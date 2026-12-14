/* Conjugaison : moteur espagnol (verbes réguliers, à diphtongue et irréguliers) et verbes irréguliers anglais. */
(function () {
  const P = ["yo", "tú", "él / ella / usted", "nosotros", "vosotros", "ellos / ellas / ustedes"];
  const T = [["pres", "Présent"], ["indef", "Passé simple (indefinido)"], ["imperf", "Imparfait"], ["fut", "Futur"], ["cond", "Conditionnel"], ["subj", "Subjonctif présent"]];
  const END = {
    pres: { ar: ["o", "as", "a", "amos", "áis", "an"], er: ["o", "es", "e", "emos", "éis", "en"], ir: ["o", "es", "e", "imos", "ís", "en"] },
    indef: { ar: ["é", "aste", "ó", "amos", "asteis", "aron"], er: ["í", "iste", "ió", "imos", "isteis", "ieron"], ir: ["í", "iste", "ió", "imos", "isteis", "ieron"] },
    imperf: { ar: ["aba", "abas", "aba", "ábamos", "abais", "aban"], er: ["ía", "ías", "ía", "íamos", "íais", "ían"], ir: ["ía", "ías", "ía", "íamos", "íais", "ían"] },
    subj: { ar: ["e", "es", "e", "emos", "éis", "en"], er: ["a", "as", "a", "amos", "áis", "an"], ir: ["a", "as", "a", "amos", "áis", "an"] }
  };
  const FUT = ["é", "ás", "á", "emos", "éis", "án"], COND = ["ía", "ías", "ía", "íamos", "íais", "ían"];
  const SER_IR = ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"];
  // [infinitif, traduction, options]
  const V = [
    ["ser", "être", { full: { pres: ["soy", "eres", "es", "somos", "sois", "son"], indef: SER_IR, imperf: ["era", "eras", "era", "éramos", "erais", "eran"], subj: ["sea", "seas", "sea", "seamos", "seáis", "sean"] } }],
    ["estar", "être (état, lieu)", { pret: "estuv", full: { pres: ["estoy", "estás", "está", "estamos", "estáis", "están"], subj: ["esté", "estés", "esté", "estemos", "estéis", "estén"] } }],
    ["ir", "aller", { full: { pres: ["voy", "vas", "va", "vamos", "vais", "van"], indef: SER_IR, imperf: ["iba", "ibas", "iba", "íbamos", "ibais", "iban"], subj: ["vaya", "vayas", "vaya", "vayamos", "vayáis", "vayan"] } }],
    ["tener", "avoir", { st: "ie", yo: "tengo", pret: "tuv", fut: "tendr" }],
    ["hacer", "faire", { yo: "hago", pret: "hic", fut: "har" }],
    ["poder", "pouvoir", { st: "ue", pret: "pud", fut: "podr" }],
    ["querer", "vouloir, aimer", { st: "ie", pret: "quis", fut: "querr" }],
    ["decir", "dire", { st: "i", yo: "digo", pret: "dij", fut: "dir" }],
    ["venir", "venir", { st: "ie", yo: "vengo", pret: "vin", fut: "vendr" }],
    ["saber", "savoir", { yo: "sé", pret: "sup", fut: "sabr", full: { subj: ["sepa", "sepas", "sepa", "sepamos", "sepáis", "sepan"] } }],
    ["poner", "mettre", { yo: "pongo", pret: "pus", fut: "pondr" }],
    ["salir", "sortir", { yo: "salgo", fut: "saldr" }],
    ["dar", "donner", { full: { pres: ["doy", "das", "da", "damos", "dais", "dan"], indef: ["di", "diste", "dio", "dimos", "disteis", "dieron"], subj: ["dé", "des", "dé", "demos", "deis", "den"] } }],
    ["ver", "voir", { yo: "veo", full: { pres: ["veo", "ves", "ve", "vemos", "veis", "ven"], indef: ["vi", "viste", "vio", "vimos", "visteis", "vieron"], imperf: ["veía", "veías", "veía", "veíamos", "veíais", "veían"] } }],
    ["traer", "apporter", { yo: "traigo", pret: "traj" }],
    ["conocer", "connaître", { yo: "conozco" }],
    ["hablar", "parler", {}], ["trabajar", "travailler", {}], ["comer", "manger", {}], ["vivir", "vivre, habiter", {}],
    ["aprender", "apprendre", {}], ["escribir", "écrire", {}], ["llegar", "arriver", {}], ["buscar", "chercher", {}],
    ["pensar", "penser", { st: "ie" }], ["empezar", "commencer", { st: "ie" }], ["sentir", "ressentir", { st: "ie" }],
    ["volver", "revenir", { st: "ue" }], ["encontrar", "trouver", { st: "ue" }], ["dormir", "dormir", { st: "ue" }],
    ["jugar", "jouer", { st: "u" }], ["pedir", "demander", { st: "i" }], ["seguir", "suivre, continuer", { st: "i", yo: "sigo" }],
    ["leer", "lire", { full: { indef: ["leí", "leíste", "leyó", "leímos", "leísteis", "leyeron"] } }]
  ];
  const swapLast = (s, a, b) => { const i = s.lastIndexOf(a); return i < 0 ? s : s.slice(0, i) + b + s.slice(i + a.length); };
  const boot = (stem, st) => st === "ie" ? swapLast(stem, "e", "ie") : st === "ue" ? swapLast(stem, "o", "ue") : st === "i" ? swapLast(stem, "e", "i") : st === "u" ? swapLast(stem, "u", "ue") : stem;
  const narrow = stem => swapLast(swapLast(stem, "o", "u"), "e", "i"); // dormir → durm, sentir → sint (une seule voyelle change)
  const narrowOne = (stem, st) => st === "ue" ? swapLast(stem, "o", "u") : swapLast(stem, "e", "i");
  const spell = (stem, end, g) => { if (g !== "ar" || !/^[eé]/.test(end)) return stem + end; return stem.replace(/c$/, "qu").replace(/g$/, "gu").replace(/z$/, "c") + end; };
  function conj(v, t) {
    const [inf, , o] = v;
    if (o.full && o.full[t]) return o.full[t].slice();
    const g = inf.slice(-2), stem = inf.slice(0, -2), st = o.st;
    if (t === "fut") return FUT.map(e => (o.fut || inf) + e);
    if (t === "cond") return COND.map(e => (o.fut || inf) + e);
    if (t === "imperf") return END.imperf[g].map(e => stem + e);
    if (t === "pres") return END.pres[g].map((e, i) => i === 0 && o.yo ? o.yo : ([0, 1, 2, 5].includes(i) ? boot(stem, st) : stem) + e);
    if (t === "indef") {
      if (o.pret) { const j = /j$/.test(o.pret); return ["e", "iste", "o", "imos", "isteis", j ? "eron" : "ieron"].map((e, i) => o.pret === "hic" && i === 2 ? "hizo" : o.pret + e); }
      return END.indef[g].map((e, i) => { let s = stem; if (g === "ir" && st && (i === 2 || i === 5)) s = narrowOne(stem, st); return spell(s, e, g); });
    }
    if (t === "subj") {
      if (o.yo) { const ys = o.yo.replace(/o$/, ""); return END.subj[g].map(e => ys + e); }
      return END.subj[g].map((e, i) => { let s = [0, 1, 2, 5].includes(i) ? boot(stem, st) : stem; if (g === "ir" && st && (i === 3 || i === 4)) s = narrowOne(stem, st); return spell(s, e, g); });
    }
    return [];
  }
  const EN = [
    ["be", "was / were", "been", "être"], ["have", "had", "had", "avoir"], ["do", "did", "done", "faire"], ["go", "went", "gone", "aller"], ["get", "got", "got|gotten", "obtenir, devenir"],
    ["make", "made", "made", "fabriquer, faire"], ["say", "said", "said", "dire"], ["see", "saw", "seen", "voir"], ["come", "came", "come", "venir"], ["take", "took", "taken", "prendre"],
    ["know", "knew", "known", "savoir, connaître"], ["think", "thought", "thought", "penser"], ["give", "gave", "given", "donner"], ["find", "found", "found", "trouver"], ["tell", "told", "told", "dire, raconter"],
    ["become", "became", "become", "devenir"], ["leave", "left", "left", "partir, laisser"], ["feel", "felt", "felt", "ressentir"], ["bring", "brought", "brought", "apporter"], ["begin", "began", "begun", "commencer"],
    ["keep", "kept", "kept", "garder"], ["hold", "held", "held", "tenir"], ["write", "wrote", "written", "écrire"], ["stand", "stood", "stood", "être debout"], ["hear", "heard", "heard", "entendre"],
    ["let", "let", "let", "laisser"], ["mean", "meant", "meant", "signifier"], ["meet", "met", "met", "rencontrer"], ["run", "ran", "run", "courir"], ["pay", "paid", "paid", "payer"],
    ["sit", "sat", "sat", "s'asseoir"], ["speak", "spoke", "spoken", "parler"], ["lose", "lost", "lost", "perdre"], ["buy", "bought", "bought", "acheter"], ["send", "sent", "sent", "envoyer"],
    ["build", "built", "built", "construire"], ["understand", "understood", "understood", "comprendre"], ["spend", "spent", "spent", "dépenser, passer (temps)"], ["grow", "grew", "grown", "grandir, cultiver"], ["win", "won", "won", "gagner"],
    ["teach", "taught", "taught", "enseigner"], ["catch", "caught", "caught", "attraper"], ["eat", "ate", "eaten", "manger"], ["drink", "drank", "drunk", "boire"], ["drive", "drove", "driven", "conduire"],
    ["fly", "flew", "flown", "voler (avion)"], ["forget", "forgot", "forgotten", "oublier"], ["choose", "chose", "chosen", "choisir"], ["break", "broke", "broken", "casser"], ["wear", "wore", "worn", "porter (vêtement)"],
    ["sleep", "slept", "slept", "dormir"], ["sell", "sold", "sold", "vendre"], ["read", "read", "read", "lire"], ["swim", "swam", "swum", "nager"], ["sing", "sang", "sung", "chanter"],
    ["fall", "fell", "fallen", "tomber"], ["steal", "stole", "stolen", "voler (dérober)"], ["throw", "threw", "thrown", "jeter"], ["hide", "hid", "hidden", "cacher"], ["lend", "lent", "lent", "prêter"],
    ["fight", "fought", "fought", "se battre"], ["shut", "shut", "shut", "fermer"], ["cost", "cost", "cost", "coûter"], ["hurt", "hurt", "hurt", "blesser, faire mal"], ["learn", "learnt|learned", "learnt|learned", "apprendre"],
    ["ride", "rode", "ridden", "monter (vélo, cheval)"], ["rise", "rose", "risen", "se lever, augmenter"], ["shake", "shook", "shaken", "secouer"], ["wake", "woke", "woken", "réveiller"], ["lie", "lay", "lain", "être allongé"]
  ];
  window.CONJ = { persons: P, tenses: T, verbs: V, conj, en: EN };
})();
