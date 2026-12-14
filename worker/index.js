/* Polyglotte : serveur de rappels quotidiens (Cloudflare Worker, offre gratuite).
   Il garde les abonnements aux notifications et envoie le rappel à l'heure choisie.
   Les clés VAPID sont créées automatiquement au premier appel : rien à configurer. */
import { DurableObject } from "cloudflare:workers";

const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Content-Type" };
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...CORS, "Content-Type": "application/json" } });
const b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const enc = s => b64u(new TextEncoder().encode(s));
const hub = env => env.HUB.get(env.HUB.idFromName("main"));

export default {
  async fetch(req, env) {
    if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
    return hub(env).fetch(req);
  },
  async scheduled(ev, env, ctx) { ctx.waitUntil(hub(env).tick()); }
};

function local(now, tz) {
  let p;
  try { p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(now).map(x => [x.type, x.value])); }
  catch (e) { return local(now, "Europe/Paris"); }
  return { date: `${p.year}-${p.month}-${p.day}`, mins: (+p.hour % 24) * 60 + +p.minute };
}

export class Hub extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec("CREATE TABLE IF NOT EXISTS sync (code TEXT PRIMARY KEY, data TEXT, ts INTEGER)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS subs (endpoint TEXT PRIMARY KEY, at INTEGER, tz TEXT, last TEXT, done TEXT, created INTEGER)");
  }
  async keys() {
    let k = await this.ctx.storage.get("vapid");
    if (!k) {
      const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
      k = { priv: await crypto.subtle.exportKey("jwk", kp.privateKey), pub: b64u(await crypto.subtle.exportKey("raw", kp.publicKey)) };
      await this.ctx.storage.put("vapid", k);
    }
    return k;
  }
  async fetch(req) {
    const u = new URL(req.url);
    if (u.pathname === "/key") return json({ key: (await this.keys()).pub });
    if (req.method !== "POST") return json({ ok: true, service: "polyglotte-push" });
    let b; try { b = await req.json(); } catch (e) { return json({ error: "json" }, 400); }
    if (u.pathname === "/sync/get" || u.pathname === "/sync/put") {
      const code = String(b.code || "");
      if (!/^[A-Z2-9]{16}$/.test(code)) return json({ error: "code" }, 400);
      if (u.pathname === "/sync/get") { const r = this.sql.exec("SELECT data, ts FROM sync WHERE code = ?", code).toArray()[0]; return json(r ? { ok: true, data: r.data, ts: r.ts } : { ok: true, data: null, ts: 0 }); }
      const data = String(b.data || ""), ts = +b.ts || Date.now();
      if (!data || data.length > 1500000) return json({ error: "size" }, 413);
      const exists = this.sql.exec("SELECT 1 FROM sync WHERE code = ?", code).toArray().length;
      if (!exists && this.sql.exec("SELECT COUNT(*) AS n FROM sync").one().n >= 200) return json({ error: "full" }, 429);
      this.sql.exec("INSERT INTO sync (code, data, ts) VALUES (?, ?, ?) ON CONFLICT(code) DO UPDATE SET data = excluded.data, ts = excluded.ts", code, data, ts);
      return json({ ok: true });
    }
    const ep = String(b.endpoint || "");
    if (!/^https:\/\/[^\s]+$/.test(ep) || ep.length > 1000) return json({ error: "endpoint" }, 400);
    if (u.pathname === "/subscribe") {
      const at = Math.max(0, Math.min(1439, parseInt(b.at, 10) || 1140)), tz = String(b.tz || "Europe/Paris").slice(0, 60);
      const n = this.sql.exec("SELECT COUNT(*) AS n FROM subs").one().n;
      if (n >= 50 && !this.sql.exec("SELECT 1 FROM subs WHERE endpoint = ?", ep).toArray().length) return json({ error: "full" }, 429);
      this.sql.exec("INSERT INTO subs (endpoint, at, tz, last, done, created) VALUES (?, ?, ?, '', '', ?) ON CONFLICT(endpoint) DO UPDATE SET at = excluded.at, tz = excluded.tz", ep, at, tz, Date.now());
      return json({ ok: true });
    }
    if (u.pathname === "/unsubscribe") { this.sql.exec("DELETE FROM subs WHERE endpoint = ?", ep); return json({ ok: true }); }
    if (u.pathname === "/done") { this.sql.exec("UPDATE subs SET done = ? WHERE endpoint = ?", String(b.day || "").slice(0, 10), ep); return json({ ok: true }); }
    if (u.pathname === "/test") {
      if (!this.sql.exec("SELECT 1 FROM subs WHERE endpoint = ?", ep).toArray().length) return json({ error: "unknown" }, 404);
      return json({ ok: true, status: await this.push(ep) });
    }
    return json({ error: "route" }, 404);
  }
  async tick() {
    const now = new Date();
    for (const r of this.sql.exec("SELECT * FROM subs").toArray()) {
      const { date, mins } = local(now, r.tz);
      if (mins < r.at || mins >= r.at + 40 || r.last === date || r.done === date) continue;
      const st = await this.push(r.endpoint);
      if (st === 404 || st === 410) this.sql.exec("DELETE FROM subs WHERE endpoint = ?", r.endpoint);
      else this.sql.exec("UPDATE subs SET last = ? WHERE endpoint = ?", date, r.endpoint);
    }
  }
  async push(endpoint) {
    const k = await this.keys();
    const key = await crypto.subtle.importKey("jwk", k.priv, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
    const head = enc(JSON.stringify({ typ: "JWT", alg: "ES256" }));
    const body = enc(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: "https://alx-trn.github.io/polyglotte/" }));
    const sig = b64u(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, new TextEncoder().encode(head + "." + body)));
    try {
      const res = await fetch(endpoint, { method: "POST", headers: { TTL: "43200", Urgency: "normal", Authorization: `vapid t=${head}.${body}.${sig}, k=${k.pub}`, "Content-Length": "0" } });
      return res.status;
    } catch (e) { return 0; }
  }
}
