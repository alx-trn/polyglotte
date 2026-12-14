/* Jeux de rôle à embranchements. Chaque nœud : [réplique, traduction, choix] ou fin : [réplique, traduction, note 1-3, bilan].
   Choix : [texte, traduction, nœud suivant, points 0-2, conseil si pas parfait]. Le départ est toujours le nœud "s". */
window.ROLES = {
en: [
{id:"rpe1", lv:"A1-A2", t:"Problème à l'hôtel", sub:"Votre réservation a disparu", who:"Réceptionniste", n:{
 s:["Good evening, welcome to the Bayview Hotel. How can I help you?","Bonsoir, bienvenue au Bayview Hotel. Que puis-je faire pour vous ?",[
  ["Good evening. I have a reservation under the name Martin.","Bonsoir. J'ai une réservation au nom de Martin.","a",2],
  ["Hello, I have reserved a room for me.","Bonjour, j'ai réservé une chambre pour moi.","a",1,"Compréhensible, mais on dit plutôt « I have a reservation » ou « I booked a room »."],
  ["Give me my key, please.","Donnez-moi ma clé, s'il vous plaît.","a",0,"Trop direct : présentez-vous d'abord et parlez de votre réservation."]]],
 a:["Let me check… I'm sorry, I can't find any reservation under Martin.","Je vérifie… Désolé, je ne trouve aucune réservation au nom de Martin.",[
  ["Could you check again? I booked it online last week, and I have the confirmation email.","Pourriez-vous revérifier ? J'ai réservé en ligne la semaine dernière et j'ai l'e-mail de confirmation.","b",2],
  ["Maybe it is with my first name, Léa?","Peut-être avec mon prénom, Léa ?","b",1,"Bonne idée ! Plus naturel : « Could you try my first name, Léa? »"],
  ["That's impossible! Your hotel is a disaster!","C'est impossible ! Votre hôtel est une catastrophe !","x",0,"S'énerver ferme la discussion. Apportez plutôt une preuve : « I have the confirmation email »."]]],
 b:["Ah, I see it now. But it's for tomorrow night, not tonight.","Ah, je la vois. Mais elle est pour demain soir, pas ce soir.",[
  ["Oh no, I must have made a mistake. Do you have any rooms available tonight?","Oh non, j'ai dû me tromper. Avez-vous des chambres libres ce soir ?","c",2],
  ["Could you change it to tonight, please?","Pourriez-vous la passer à ce soir, s'il vous plaît ?","c",2],
  ["Tomorrow? No, no, it's for today!","Demain ? Non, non, c'est pour aujourd'hui !","x",0,"Insister sans solution bloque tout. Demandez une alternative : « Do you have any rooms available tonight? »"]]],
 c:["We have one double room left, but it's forty euros more per night.","Il nous reste une chambre double, mais c'est 40 euros de plus par nuit.",[
  ["Is there any chance you could give me a discount, since it's your last room?","Y aurait-il moyen d'avoir une réduction, vu que c'est votre dernière chambre ?","d",2],
  ["OK, I'll take it.","D'accord, je la prends.","e2",1,"Correct, mais vous auriez pu négocier poliment : « Is there any chance of a discount? »"],
  ["Forty more? You are crazy.","40 de plus ? Vous êtes fou.","e1",0,"Très impoli ! Pour négocier : « That's a bit expensive for me. Is there anything you can do? »"]]],
 d:["Well… I can't change the price, but I can offer you breakfast for free. How does that sound?","Eh bien… je ne peux pas changer le prix, mais je peux vous offrir le petit-déjeuner. Qu'en dites-vous ?",[
  ["That sounds great, thank you so much for your help!","Ça me paraît très bien, merci beaucoup pour votre aide !","e3",2],
  ["Perfect, that's very kind of you.","Parfait, c'est très gentil de votre part.","e3",2],
  ["Breakfast? I don't eat breakfast.","Le petit-déjeuner ? Je ne prends pas de petit-déjeuner.","e2",1,"Un peu sec. Pour refuser poliment : « That's kind, but I don't usually have breakfast. »"]]],
 x:["I understand you're upset, but shouting won't help. What would you like me to do?","Je comprends que vous soyez contrarié, mais crier ne servira à rien. Que voulez-vous que je fasse ?",[
  ["You're right, I'm sorry. I'm just very tired. Do you have any rooms tonight?","Vous avez raison, pardon. Je suis juste très fatigué. Avez-vous des chambres ce soir ?","c",2],
  ["I want to speak to the manager.","Je veux parler au directeur.","e1",1,"Parfois utile, mais ici le réceptionniste pouvait vous aider. Excusez-vous d'abord : « Sorry, I'm just tired. »"],
  ["Find me a room!","Trouvez-moi une chambre !","e1",0,"Un ordre sec ne marche pas. Excusez-vous et demandez : « Could you help me find a room? »"]]],
 e3:["Here's your key: room 214. Breakfast is from seven to ten. Enjoy your stay!","Voici votre clé : chambre 214. Le petit-déjeuner est de 7 h à 10 h. Bon séjour !",3,"Chambre obtenue et petit-déjeuner offert : votre politesse a payé."],
 e2:["Here's your key: room 214. Have a good night.","Voici votre clé : chambre 214. Bonne nuit.",2,"Vous avez une chambre, mais un geste commercial était possible en demandant poliment."],
 e1:["I'm afraid I can't help you. There's another hotel across the street.","Je crains de ne pas pouvoir vous aider. Il y a un autre hôtel en face.",1,"Vous dormez ailleurs ! Restez calme et proposez des solutions : c'est ce qui marche."]}},

{id:"rpe2", lv:"A1-A2", t:"Au restaurant", sub:"Une allergie et une erreur de plat", who:"Serveur", n:{
 s:["Hi there! Are you ready to order?","Bonjour ! Vous êtes prêt à commander ?",[
  ["Yes, please. Before I order, I should mention that I'm allergic to nuts.","Oui. Avant de commander, je dois préciser que je suis allergique aux fruits à coque.","a",2],
  ["Yes. I am allergic of nuts.","Oui. Je suis allergique de noix.","a",1,"On dit « allergic TO nuts », pas « of »."],
  ["Not yet, give me two minutes.","Pas encore, laissez-moi deux minutes.","w",1,"Correct ! Plus poli : « Could I have a couple more minutes? »"]]],
 w:["No problem, take your time. … So, what can I get you?","Pas de souci, prenez votre temps. … Alors, qu'est-ce que je vous sers ?",[
  ["I'd like the chicken curry, but I'm allergic to nuts. Is it safe for me?","Je voudrais le curry de poulet, mais je suis allergique aux fruits à coque. Est-ce sans risque pour moi ?","b",2],
  ["The chicken curry.","Le curry de poulet.","c",0,"Vous avez oublié de parler de votre allergie ! Toujours le dire avant de commander."]]],
 a:["Thanks for telling me. What would you like?","Merci de me le dire. Que désirez-vous ?",[
  ["Is the chicken curry safe for me, or does it contain nuts?","Le curry de poulet est-il sans risque pour moi, ou contient-il des fruits à coque ?","b",2],
  ["What do you recommend without nuts?","Que me conseillez-vous sans fruits à coque ?","b",2],
  ["I take the curry.","Je prends le curry.","b",1,"« I take » sonne étrange. Au restaurant : « I'll have the curry » ou « I'd like the curry »."]]],
 b:["Good question! The curry has cashews in it. But the grilled salmon is completely nut-free.","Bonne question ! Le curry contient des noix de cajou. Mais le saumon grillé est totalement sans fruits à coque.",[
  ["Great, I'll have the salmon then, with a side salad, please.","Parfait, je prendrai le saumon alors, avec une salade, s'il vous plaît.","d",2],
  ["OK, salmon.","D'accord, saumon.","d",1,"Compréhensible mais très sec. Ajoutez « I'll have… » et « please »."]]],
 c:["Here's your chicken curry. Enjoy!","Voici votre curry de poulet. Bon appétit !",[
  ["Sorry, I forgot to say: I'm allergic to nuts. Does this contain any?","Pardon, j'ai oublié de dire : je suis allergique aux fruits à coque. Est-ce qu'il y en a dedans ?","f",2],
  ["Thanks! (you start eating)","Merci ! (vous commencez à manger)","e1",0,"Dangereux ! Il fallait demander : « Does this contain nuts? »"]]],
 f:["Oh! Yes, it has cashews. Let me take it back and bring you something safe.","Oh ! Oui, il y a des noix de cajou. Je le reprends et je vous apporte quelque chose sans risque.",[
  ["Thank you, that's very kind. The grilled salmon would be perfect.","Merci, c'est très gentil. Le saumon grillé serait parfait.","e2",2],
  ["Yes, and quickly please.","Oui, et vite s'il vous plaît.","e2",1,"Compréhensible, mais un peu pressant : « Thank you, that's very kind » passe mieux."]]],
 d:["Here you are: grilled salmon with a side salad. … How is everything?","Et voilà : saumon grillé avec salade. … Tout se passe bien ?",[
  ["It's delicious, thank you! Could we have the bill when you have a moment?","C'est délicieux, merci ! Pourrions-nous avoir l'addition quand vous aurez un moment ?","e3",2],
  ["Very good. The addition, please.","Très bon. L'addition, s'il vous plaît.","e3",1,"Faux ami ! « Addition » = une somme. L'addition se dit « the bill » (ou « the check » aux États-Unis)."]]],
 e3:["Of course, here's the bill. Thanks for coming, and have a lovely evening!","Bien sûr, voici l'addition. Merci d'être venu, et bonne soirée !",3,"Repas sans risque et service parfait : vous avez parlé de votre allergie au bon moment."],
 e2:["Here's your salmon. Sorry again for the mix-up. Dessert is on us!","Voici votre saumon. Encore désolé pour la confusion. Le dessert est offert !",2,"Bien rattrapé ! La prochaine fois, signalez l'allergie avant de commander."],
 e1:["… Are you OK? You don't look well. Should I call someone?","… Ça va ? Vous n'avez pas l'air bien. Je dois appeler quelqu'un ?",1,"Aïe ! Signalez toujours une allergie avant de commander : « I'm allergic to… »."]}},

{id:"rpe3", lv:"B1", t:"Entretien d'embauche", sub:"Convaincre en anglais", who:"Recruteuse", n:{
 s:["Thanks for coming in today. So, tell me a little about yourself.","Merci d'être venu aujourd'hui. Alors, parlez-moi un peu de vous.",[
  ["Sure. I've been working in marketing for five years, mainly on digital campaigns, and I'm looking for a role with more international scope.","Bien sûr. Je travaille dans le marketing depuis cinq ans, surtout sur des campagnes digitales, et je cherche un poste plus international.","a",2],
  ["I work in marketing since five years.","Je travaille dans le marketing depuis cinq ans.","a",1,"Erreur classique : « depuis » + durée = present perfect : « I've been working… for five years »."],
  ["Well, I was born in Lyon, I have two cats, and I love pizza.","Eh bien, je suis né à Lyon, j'ai deux chats et j'adore la pizza.","x",0,"Trop personnel : en entretien, parlez de votre parcours professionnel."]]],
 x:["Ha, nice! But I meant your professional background.","Ha, sympa ! Mais je pensais à votre parcours professionnel.",[
  ["Of course, sorry! I've been working in marketing for five years, mostly on digital campaigns.","Bien sûr, pardon ! Je travaille dans le marketing depuis cinq ans, surtout sur des campagnes digitales.","a",2],
  ["Ah. I do marketing.","Ah. Je fais du marketing.","a",1,"Trop court : développez avec votre expérience et vos réussites."]]],
 a:["Interesting. Why do you want to work for us?","Intéressant. Pourquoi voulez-vous travailler chez nous ?",[
  ["I really admire your sustainable approach, and I think my experience in e-commerce could help you grow in Europe.","J'admire votre approche durable, et je pense que mon expérience en e-commerce pourrait vous aider à vous développer en Europe.","b",2],
  ["Because the salary is better.","Parce que le salaire est meilleur.","b",0,"Honnête mais maladroit ! Parlez de l'entreprise et de ce que vous lui apporterez."],
  ["Because I like your company very much.","Parce que j'aime beaucoup votre entreprise.","b",1,"Trop vague : citez une raison précise et ce que vous pouvez apporter."]]],
 b:["What would you say is your biggest weakness?","Quel serait votre plus grand défaut ?",[
  ["I sometimes take on too much at once, so I've started using a strict planning system to prioritise better.","J'ai parfois tendance à trop en prendre à la fois, alors j'ai mis en place un planning strict pour mieux prioriser.","c",2],
  ["I'm a perfectionist.","Je suis perfectionniste.","c",1,"Réponse très attendue. Mieux : un vrai défaut + ce que vous faites pour progresser."],
  ["I don't have any weaknesses.","Je n'ai aucun défaut.","e1",0,"Cela paraît arrogant. Montrez que vous savez vous remettre en question."]]],
 c:["Can you give me an example of a problem you solved at work?","Pouvez-vous me donner un exemple de problème que vous avez résolu au travail ?",[
  ["Last year, our main campaign was failing. I analysed the data, changed the target audience, and sales went up by 30% in two months.","L'an dernier, notre principale campagne échouait. J'ai analysé les données, changé la cible, et les ventes ont augmenté de 30 % en deux mois.","d",2],
  ["Yes, I have solved many problems in my last job.","Oui, j'ai résolu beaucoup de problèmes dans mon dernier poste.","d",1,"Trop général : donnez une situation précise, ce que vous avez fait et le résultat."]]],
 d:["Great. Do you have any questions for me?","Très bien. Avez-vous des questions pour moi ?",[
  ["Yes: what would a typical day look like, and how do you measure success in this role?","Oui : à quoi ressemblerait une journée type, et comment mesurez-vous la réussite dans ce poste ?","e3",2],
  ["How many holidays do I get?","Combien de vacances j'ai ?","e2",1,"Question légitime, mais à garder pour plus tard. Posez d'abord une question sur le poste."],
  ["No, I think everything is clear.","Non, je pense que tout est clair.","e2",1,"Ne pas avoir de question peut sembler montrer peu d'intérêt. Préparez-en toujours une ou deux."]]],
 e3:["Excellent questions. I'll be honest, you're one of our strongest candidates. We'll be in touch very soon.","Excellentes questions. Pour être honnête, vous êtes l'un de nos meilleurs candidats. Nous vous recontactons très vite.",3,"Entretien réussi : réponses précises, exemples concrets, questions pertinentes."],
 e2:["Thank you for your time. We'll let you know our decision next week.","Merci pour votre temps. Nous vous donnerons notre réponse la semaine prochaine.",2,"Entretien correct, mais quelques réponses pouvaient être plus percutantes."],
 e1:["Thanks. We'll be in touch.","Merci. Nous vous recontacterons.",1,"Entretien difficile. Revoyez les réponses types et préparez des exemples concrets."]}},

{id:"rpe4", lv:"B1", t:"Visite d'appartement", sub:"Poser les bonnes questions et négocier", who:"Propriétaire", n:{
 s:["Hi, come on in! So this is the flat. What do you think so far?","Bonjour, entrez ! Voici l'appartement. Qu'en pensez-vous pour l'instant ?",[
  ["It's lovely and bright! Could I ask a few questions about it?","Il est beau et lumineux ! Puis-je vous poser quelques questions ?","a",2],
  ["It's small.","Il est petit.","a",0,"Commencer par une critique refroidit le propriétaire. Commencez par un point positif."],
  ["It's nice. How much is the rent?","Il est bien. Combien est le loyer ?","b",1,"Plus naturel : « How much is the rent? » est correct, mais posez d'abord des questions sur le logement."]]],
 a:["Of course, go ahead.","Bien sûr, allez-y.",[
  ["Are the bills included in the rent, or do I pay them separately?","Les charges sont-elles comprises dans le loyer, ou je les paie à part ?","b",2],
  ["Is the heating electric or gas? And how old are the windows?","Le chauffage est électrique ou au gaz ? Et les fenêtres datent de quand ?","b",2],
  ["Is it calm here?","C'est calme ici ?","b",1,"Compréhensible ; « quiet » est plus naturel que « calm » pour un lieu : « Is it quiet here? »"]]],
 b:["The rent is 950 a month, bills not included. I need a deposit of two months.","Le loyer est de 950 par mois, charges non comprises. Je demande deux mois de caution.",[
  ["That's a little over my budget. Would you consider 900 if I sign a one-year lease?","C'est un peu au-dessus de mon budget. Accepteriez-vous 900 si je signe un bail d'un an ?","c",2],
  ["That's too expensive. 800 or nothing.","C'est trop cher. 800 ou rien.","x",0,"Un ultimatum braque l'autre. Proposez un échange : « Would you consider… if I… ? »"],
  ["OK, no problem.","D'accord, pas de problème.","e2",1,"Vous acceptez sans négocier. Essayez : « Would you consider a slightly lower rent? »"]]],
 x:["Then I'm afraid it's not for you. I have three other visits today.","Alors je crains que ce ne soit pas pour vous. J'ai trois autres visites aujourd'hui.",[
  ["I'm sorry, that came out wrong. I really like the flat. Is there any flexibility at all?","Pardon, je me suis mal exprimé. J'aime vraiment l'appartement. Y a-t-il une petite marge ?","c",2],
  ["Fine, goodbye.","Très bien, au revoir.","e1",0,"Vous partez sans rien. Excusez-vous et reformulez : il y avait encore une chance."]]],
 c:["Hmm… I could do 920 for a one-year lease. And the deposit stays at two months.","Hmm… je peux faire 920 pour un bail d'un an. Et la caution reste de deux mois.",[
  ["That sounds fair. Could you send me the contract so I can read it carefully?","Ça me semble juste. Pourriez-vous m'envoyer le contrat pour que je le lise attentivement ?","e3",2],
  ["Deal! When can I move in?","Marché conclu ! Quand puis-je emménager ?","e3",2],
  ["920? Hmm. I need to think.","920 ? Hmm. Je dois réfléchir.","e2",1,"Pourquoi pas, mais précisez quand vous répondrez : « Can I get back to you by Friday? »"]]],
 e3:["Wonderful. I'll email you the contract tonight. Welcome to your new home!","Parfait. Je vous envoie le contrat ce soir par e-mail. Bienvenue chez vous !",3,"Appartement obtenu, 30 de moins par mois : négociation réussie."],
 e2:["OK. Let me know soon, other people are interested.","D'accord. Dites-moi vite, d'autres personnes sont intéressées.",2,"L'appartement est encore possible, mais vous auriez pu obtenir mieux."],
 e1:["Goodbye, and good luck with your search.","Au revoir, et bonne chance dans vos recherches.",1,"Vous avez perdu l'appartement. Pour négocier : proposer, justifier, rester aimable."]}},

{id:"rpe5", lv:"B1", t:"Retour en magasin", sub:"Un téléphone qui ne marche plus", who:"Vendeur", n:{
 s:["Hello, how can I help you today?","Bonjour, que puis-je faire pour vous ?",[
  ["Hi. I bought this phone here two weeks ago, and the screen has stopped working.","Bonjour. J'ai acheté ce téléphone ici il y a deux semaines, et l'écran ne marche plus.","a",2],
  ["I bought this phone there is two weeks and it doesn't work.","J'ai acheté ce téléphone il y a deux semaines et il ne marche pas.","a",1,"« Il y a deux semaines » = « two weeks ago », placé après la durée."],
  ["This phone is rubbish. I want my money back.","Ce téléphone est nul. Je veux être remboursé.","x",0,"Trop agressif dès le départ. Décrivez d'abord le problème calmement."]]],
 x:["I'm sorry to hear that. What exactly is wrong with it?","Désolé de l'apprendre. Qu'est-ce qui ne va pas exactement ?",[
  ["Sorry, I'm a bit frustrated. The screen stopped working after two weeks.","Pardon, je suis un peu agacé. L'écran a cessé de fonctionner après deux semaines.","a",2],
  ["Everything!","Tout !","a",0,"Pas assez précis : le vendeur a besoin de détails pour vous aider."]]],
 a:["I see. Do you have the receipt?","Je vois. Vous avez le ticket de caisse ?",[
  ["Yes, here it is. It's still under warranty, isn't it?","Oui, le voici. Il est encore sous garantie, n'est-ce pas ?","b",2],
  ["Yes, here is the ticket.","Oui, voici le ticket.","b",1,"Faux ami : « ticket » = billet. Le ticket de caisse se dit « receipt »."],
  ["No, I threw it away.","Non, je l'ai jeté.","y",1,"Pas de chance ! Proposez une autre preuve : un relevé bancaire, par exemple."]]],
 y:["Without a receipt, it's difficult. Do you have any other proof of purchase?","Sans ticket, c'est difficile. Avez-vous une autre preuve d'achat ?",[
  ["I paid by card, so I can show you my bank statement on my phone… well, on my partner's phone.","J'ai payé par carte, je peux donc vous montrer mon relevé bancaire sur mon téléphone… enfin, sur celui de mon conjoint.","b",2],
  ["No. But you must believe me.","Non. Mais vous devez me croire.","e1",0,"« You must » sonne comme un ordre. Et sans preuve, cherchez une solution : relevé bancaire, e-mail…"]]],
 b:["Right. We can either repair it, which takes about ten days, or give you store credit.","Bien. Nous pouvons soit le réparer, ce qui prend une dizaine de jours, soit vous faire un avoir.",[
  ["I'd rather have a replacement, since it's only two weeks old. Would that be possible?","Je préférerais un échange, vu qu'il n'a que deux semaines. Ce serait possible ?","c",2],
  ["OK, repair it.","D'accord, réparez-le.","e2",1,"Correct, mais un téléphone de deux semaines peut souvent être échangé : demandez-le poliment."],
  ["Ten days? No way!","Dix jours ? Hors de question !","c",1,"Compréhensible, mais proposez votre solution : « I'd rather have a replacement. »"]]],
 c:["Let me ask my manager… Good news: we can replace it with a new one right now.","Je demande à mon responsable… Bonne nouvelle : nous pouvons l'échanger contre un neuf tout de suite.",[
  ["That's brilliant, thank you so much for sorting this out!","Génial, merci beaucoup d'avoir réglé ça !","e3",2],
  ["Finally.","Enfin.","e3",1,"Un peu froid ! Un « Thank you for your help » laisse une bonne impression."]]],
 e3:["Here's your new phone. Have a great day!","Voici votre nouveau téléphone. Bonne journée !",3,"Téléphone neuf obtenu sans attendre : clair, précis et poli."],
 e2:["We'll call you when it's repaired. Sorry for the inconvenience.","Nous vous appellerons quand il sera réparé. Désolé pour le désagrément.",2,"Problème réglé, mais vous auriez pu obtenir un échange immédiat."],
 e1:["I'm sorry, without proof I can't do anything.","Désolé, sans preuve je ne peux rien faire.",1,"Pas de solution cette fois. Gardez vos tickets, et proposez d'autres preuves d'achat."]}},

{id:"rpe6", lv:"B2", t:"Désaccord en réunion", sub:"Défendre son idée sans froisser", who:"Collègue (Mark)", n:{
 s:["I think we should cancel the marketing campaign. It's too expensive and it won't work.","Je pense qu'on devrait annuler la campagne marketing. Elle coûte trop cher et ça ne marchera pas.",[
  ["I see where you're coming from, Mark, but I'd like to look at the numbers before we decide.","Je comprends ton point de vue, Mark, mais j'aimerais regarder les chiffres avant de décider.","a",2],
  ["You're wrong. It will work.","Tu as tort. Ça va marcher.","x",0,"Contredire de front crée un conflit. Commencez par reconnaître son point de vue."],
  ["I'm not agree with you.","Je ne suis pas d'accord avec toi.","a",1,"Erreur fréquente : « I don't agree » ou « I disagree », jamais « I'm not agree »."]]],
 x:["Well, that's just your opinion. Do you have any evidence?","Eh bien, ce n'est que ton avis. Tu as des preuves ?",[
  ["Fair point, I should have explained. Let me show you the figures from our pilot test.","C'est juste, j'aurais dû expliquer. Laisse-moi te montrer les chiffres de notre test pilote.","a",2],
  ["I don't need evidence, I know I'm right.","Je n'ai pas besoin de preuves, je sais que j'ai raison.","e1",0,"Sans arguments, impossible de convaincre. Appuyez-vous sur des faits."]]],
 a:["Go on, then. What do the numbers say?","Vas-y, alors. Que disent les chiffres ?",[
  ["In the pilot, every euro we spent brought back three. Admittedly, the cost is high, but the return is even higher.","Pendant le test, chaque euro dépensé en a rapporté trois. Certes, le coût est élevé, mais le retour l'est encore plus.","b",2],
  ["The numbers are good. Very good.","Les chiffres sont bons. Très bons.","b",1,"Trop vague : citez un chiffre précis, c'est ce qui convainc."]]],
 b:["OK, but the pilot was small. What if it doesn't scale?","D'accord, mais le test était petit. Et si ça ne marche pas à grande échelle ?",[
  ["That's a valid concern. What if we ran it in two regions first and reviewed the results after a month?","C'est une inquiétude légitime. Et si on la lançait d'abord dans deux régions, avec un bilan au bout d'un mois ?","c",2],
  ["It will scale, trust me.","Ça marchera à grande échelle, fais-moi confiance.","c",1,"« Trust me » ne rassure pas. Proposez un compromis qui limite le risque."],
  ["Why are you always so negative?","Pourquoi tu es toujours si négatif ?","x",0,"Attaque personnelle ! Restez sur le sujet : répondez à son inquiétude."]]],
 c:["Hmm, a smaller launch… That could work. But who would manage it?","Hmm, un lancement plus petit… Ça pourrait marcher. Mais qui le gérerait ?",[
  ["I'd be happy to take it on, and I'd value your input on the budget, since that's your area.","Je m'en chargerais volontiers, et j'aimerais ton avis sur le budget, puisque c'est ton domaine.","e3",2],
  ["Me, of course.","Moi, bien sûr.","e2",1,"Bonne initiative, mais associer Mark le transforme en allié."]]],
 e3:["Deal. Let's propose it together to the director on Monday.","Marché conclu. Proposons-le ensemble à la directrice lundi.",3,"Excellent : vous avez convaincu Mark et vous en avez fait un allié."],
 e2:["Fine. We'll see how it goes.","Bon. On verra bien.",2,"Votre idée passe, mais Mark reste méfiant. Impliquez davantage les autres."],
 e1:["Let's just ask the director to decide. This is going nowhere.","Demandons à la directrice de trancher. On n'avance pas.",1,"Discussion bloquée. Reconnaître l'avis de l'autre et apporter des faits débloque tout."]}}
],
es: [
{id:"rps1", lv:"A1-A2", t:"Maleta perdida", sub:"Votre valise n'est pas arrivée", who:"Agente del aeropuerto", n:{
 s:["Buenas tardes. ¿En qué puedo ayudarle?","Bonjour. En quoi puis-je vous aider ?",[
  ["Buenas tardes. Mi maleta no ha llegado. Vengo del vuelo de París.","Bonjour. Ma valise n'est pas arrivée. J'arrive du vol de Paris.","a",2],
  ["Hola, mi valija no está.","Salut, ma valise n'est pas là.","a",1,"Compréhensible (« valija » se dit en Amérique latine), mais précisez le vol : « Vengo del vuelo de París »."],
  ["¡Han perdido mi maleta! ¡Es increíble!","Vous avez perdu ma valise ! C'est incroyable !","x",0,"S'énerver n'aide pas. Expliquez calmement : « Mi maleta no ha llegado »."]]],
 x:["Entiendo que esté molesto. Vamos a buscarla juntos. ¿De qué vuelo viene?","Je comprends que vous soyez contrarié. Nous allons la chercher ensemble. De quel vol venez-vous ?",[
  ["Perdone, estoy un poco nervioso. Vengo del vuelo de París.","Pardon, je suis un peu nerveux. J'arrive du vol de Paris.","a",2],
  ["De París. Rápido, por favor.","De Paris. Vite, s'il vous plaît.","a",1,"Un peu pressant. « Perdone » adoucit tout de suite le ton."],
  ["¡No quiero buscar nada, quiero mi maleta ahora!","Je ne veux rien chercher, je veux ma valise maintenant !","e1",0,"Exiger l'impossible bloque tout. Coopérez : donnez le vol et décrivez la valise."]]],
 a:["¿Me puede describir la maleta?","Pouvez-vous me décrire la valise ?",[
  ["Es una maleta grande, azul, con ruedas y una cinta roja en el asa.","C'est une grande valise bleue, à roulettes, avec un ruban rouge sur la poignée.","b",2],
  ["Es azul y grande.","Elle est bleue et grande.","b",1,"Correct, mais plus de détails aident à la retrouver : ruedas, cinta, marca…"],
  ["Es una maleta azul grande con ruedas.","C'est une valise bleue grande à roulettes.","b",1,"Ordre plus naturel : « una maleta grande y azul » ou « una maleta azul, grande »."]]],
 b:["Gracias. Está en Madrid, llegará mañana por la tarde. ¿Dónde se aloja?","Merci. Elle est à Madrid, elle arrivera demain après-midi. Où logez-vous ?",[
  ["En el hotel Sol, en la calle Mayor, 12. ¿Me la pueden llevar allí?","À l'hôtel Sol, au 12 calle Mayor. Pouvez-vous me l'apporter là-bas ?","c",2],
  ["Estoy en el hotel Sol.","Je suis à l'hôtel Sol.","c",1,"Pour un lieu provisoire, « estoy » est juste ! Ajoutez l'adresse pour la livraison."],
  ["Soy en el hotel Sol.","Je suis à l'hôtel Sol.","c",0,"Pour la localisation, on utilise « estar » : « Estoy en el hotel Sol »."]]],
 c:["Perfecto, se la llevamos al hotel. ¿Necesita algo más?","Parfait, nous vous l'apportons à l'hôtel. Avez-vous besoin d'autre chose ?",[
  ["Sí: no tengo ropa ni cepillo de dientes. ¿La aerolínea cubre esos gastos?","Oui : je n'ai ni vêtements ni brosse à dents. La compagnie couvre-t-elle ces frais ?","d",2],
  ["No, gracias. Muy amable.","Non, merci. Très aimable.","e2",1,"Poli ! Mais vous aviez droit à un remboursement des achats de première nécessité : demandez-le."]]],
 d:["Sí, guarde los recibos y le devolvemos hasta cien euros.","Oui, gardez les tickets et nous vous remboursons jusqu'à cent euros.",[
  ["¡Estupendo! Muchas gracias por su ayuda.","Super ! Merci beaucoup pour votre aide.","e3",2],
  ["Vale, gracias.","D'accord, merci.","e3",2]]],
 e3:["De nada. Aquí tiene su número de expediente. ¡Que disfrute de su estancia!","De rien. Voici votre numéro de dossier. Bon séjour !",3,"Valise livrée à l'hôtel et achats remboursés : parfait."],
 e2:["Aquí tiene su número de expediente. Buenas tardes.","Voici votre numéro de dossier. Bonne fin de journée.",2,"Valise retrouvée, mais pensez à demander vos droits (frais de première nécessité)."],
 e1:["Lo siento, no puedo hacer más.","Désolé, je ne peux pas faire plus.",1,"Situation mal engagée. Calme et précision font avancer les choses."]}},

{id:"rps2", lv:"A1-A2", t:"En el restaurante", sub:"Commander et régler un souci", who:"Camarero", n:{
 s:["¡Hola! ¿Qué le pongo?","Bonjour ! Qu'est-ce que je vous sers ?",[
  ["Hola. ¿Qué me recomienda? Es la primera vez que vengo.","Bonjour. Que me conseillez-vous ? C'est la première fois que je viens.","a",2],
  ["Quiero una paella.","Je veux une paella.","b",1,"« Quiero » est correct mais un peu direct. « Me pone una paella, por favor » ou « Quería… » est plus courtois."],
  ["Una paella, rápido.","Une paella, vite.","b",0,"Trop sec. Ajoutez « por favor » et une formule comme « ¿Me pone…? »."]]],
 a:["Pues el menú del día está muy bien: de primero, gazpacho, y de segundo, paella o merluza.","Eh bien, le menu du jour est très bien : en entrée, gaspacho, et en plat, paella ou merlu.",[
  ["Perfecto, tomaré el menú del día con la merluza, por favor.","Parfait, je prendrai le menu du jour avec le merlu, s'il vous plaît.","b",2],
  ["Vale, el menú con paella.","D'accord, le menu avec la paella.","b",2],
  ["Yo tomo el menú del día.","Je prends le menu du jour.","b",1,"Correct ! Le futur « tomaré » ou « voy a tomar » est encore plus naturel pour commander."]]],
 b:["¿Y para beber?","Et comme boisson ?",[
  ["Una jarra de agua del grifo, por favor.","Une carafe d'eau du robinet, s'il vous plaît.","c",2],
  ["Un vaso de vino tinto, por favor.","Un verre de vin rouge, s'il vous plaît.","c",2],
  ["Una agua.","Une eau.","c",1,"« Agua » est féminin, mais on dit « un agua » (devant un a tonique). Mieux : « Un agua, por favor »."]]],
 c:["Aquí tiene. … ¿Qué tal todo?","Voilà. … Tout va bien ?",[
  ["Todo muy rico, pero perdone, creo que el plato está un poco frío.","Tout est très bon, mais pardon, je crois que le plat est un peu froid.","d",2],
  ["El plato está frío. No me gusta.","Le plat est froid. Je n'aime pas.","d",1,"Compréhensible, mais adoucissez : « Perdone, creo que está un poco frío »."],
  ["¡Esto está asqueroso!","C'est dégoûtant !","e1",0,"Très blessant ! Signalez le problème avec tact : « Perdone, creo que está un poco frío »."],
  ["Bien, bien. (vous mangez froid sans rien dire)","Bien, bien. (vous mangez froid sans rien dire)","e2",1,"Vous aviez le droit de le signaler poliment ! « Perdone, está un poco frío »."]]],
 d:["¡Uy, perdone! Se lo caliento ahora mismo.","Oh, pardon ! Je vous le réchauffe tout de suite.",[
  ["Muchas gracias, muy amable.","Merci beaucoup, très aimable.","f",2],
  ["Vale.","D'accord.","f",1,"Correct, mais un « gracias » fait toujours plaisir."]]],
 f:["Aquí lo tiene, bien caliente. ¿Le apetece algo de postre o un café?","Le voici, bien chaud. Vous voulez un dessert ou un café ?",[
  ["Un cortado, por favor. Y la cuenta cuando pueda.","Un cortado, s'il vous plaît. Et l'addition quand vous pourrez.","e3",2],
  ["No, la nota.","Non, l'addition.","e3",1,"« La nota » se comprend en Espagne, mais « la cuenta, por favor » est la formule standard."]]],
 e3:["Aquí tiene. El café va por cuenta de la casa por lo del plato. ¡Hasta pronto!","Voici. Le café est offert pour le souci du plat. À bientôt !",3,"Repas parfait : poli, précis, et un café offert en prime."],
 e2:["Son veinticinco euros. ¡Gracias!","Ça fait vingt-cinq euros. Merci !",2,"Repas correct, mais signaler poliment un problème est normal et bien accueilli."],
 e1:["…","…",1,"Le serveur vous évite. La politesse change tout au restaurant."]}},

{id:"rps3", lv:"B1", t:"En el médico", sub:"Expliquer ses symptômes", who:"Médica", n:{
 s:["Buenos días. Siéntese. ¿Qué le pasa?","Bonjour. Asseyez-vous. Qu'est-ce qui vous arrive ?",[
  ["Desde hace tres días me duele mucho la garganta y tengo fiebre.","Depuis trois jours, j'ai très mal à la gorge et de la fièvre.","a",2],
  ["Tengo mal a la garganta.","J'ai mal à la gorge.","a",1,"Calque du français ! On dit « me duele la garganta » (la gorge me fait mal)."],
  ["Estoy enfermo.","Je suis malade.","x",1,"Correct mais trop vague : la médecin a besoin de symptômes précis."]]],
 x:["Ya… ¿Y qué síntomas tiene exactamente?","D'accord… Et quels symptômes avez-vous exactement ?",[
  ["Me duele la garganta, tengo fiebre y estoy muy cansado.","J'ai mal à la gorge, j'ai de la fièvre et je suis très fatigué.","a",2],
  ["Soy cansado y caliente.","Je suis fatigué et chaud.","a",0,"Attention : « estar cansado » (état), et la fièvre : « tengo fiebre »."],
  ["No sé… todo, me encuentro mal.","Je ne sais pas… tout, je me sens mal.","e1",0,"Trop vague : apprenez « me duele… », « tengo fiebre », « estoy cansado »."]]],
 a:["¿Cuánta fiebre tiene? ¿Ha tomado algo?","Combien de fièvre avez-vous ? Avez-vous pris quelque chose ?",[
  ["Anoche tenía treinta y nueve. He tomado paracetamol, pero no me ha bajado mucho.","Hier soir, j'avais trente-neuf. J'ai pris du paracétamol, mais elle n'a pas beaucoup baissé.","b",2],
  ["Treinta y nueve. Tomé un paracetamol.","Trente-neuf. J'ai pris un paracétamol.","b",2],
  ["No sé. No he tomado nada.","Je ne sais pas. Je n'ai rien pris.","b",1,"Correct ! Prenez votre température avant la consultation, c'est utile."]]],
 b:["¿Es usted alérgico a algún medicamento?","Êtes-vous allergique à un médicament ?",[
  ["Sí, soy alérgico a la penicilina.","Oui, je suis allergique à la pénicilline.","c",2],
  ["No, a ninguno que yo sepa.","Non, à aucun à ma connaissance.","c",2],
  ["Sí, estoy alérgico a la penicilina.","Oui, je suis allergique à la pénicilline.","c",1,"Allergie = caractéristique durable : « soy alérgico »."]]],
 c:["Vale, es una amigdalitis. Le receto un tratamiento para siete días. Tómelo cada ocho horas.","Bon, c'est une angine. Je vous prescris un traitement de sept jours. Prenez-le toutes les huit heures.",[
  ["¿Tengo que tomarlo con comida? ¿Y puedo ir a trabajar mañana?","Dois-je le prendre en mangeant ? Et puis-je aller travailler demain ?","d",2],
  ["Vale, gracias.","D'accord, merci.","e2",1,"N'hésitez pas à poser des questions sur le traitement : c'est votre santé."]]],
 d:["Sí, mejor con comida. Y no, quédese en casa dos días. Le hago un justificante.","Oui, plutôt en mangeant. Et non, restez chez vous deux jours. Je vous fais un certificat.",[
  ["Perfecto, muchas gracias, doctora.","Parfait, merci beaucoup, docteure.","e3",2],
  ["Gracias, doctor.","Merci, docteur.","e3",1,"La médecin est une femme : « doctora »."]]],
 e3:["De nada. Si en tres días no mejora, vuelva a verme. ¡Que se mejore!","De rien. Si ça ne va pas mieux dans trois jours, revenez me voir. Bon rétablissement !",3,"Consultation parfaite : symptômes précis, bonnes questions, traitement bien compris."],
 e2:["Que se mejore.","Bon rétablissement.",2,"Traitement obtenu, mais posez davantage de questions pour bien le suivre."],
 e1:["Vuelva cuando sepa decirme qué le pasa.","Revenez quand vous pourrez me dire ce qui ne va pas.",1,"Consultation ratée. Apprenez « me duele… » et « tengo fiebre »."]}},

{id:"rps4", lv:"B1", t:"Alquilar un piso", sub:"Visiter et négocier le loyer", who:"Casero", n:{
 s:["Pase, pase. Este es el piso. ¿Qué le parece?","Entrez, entrez. Voici l'appartement. Qu'en pensez-vous ?",[
  ["Me encanta, tiene mucha luz. ¿Le puedo hacer algunas preguntas?","Il me plaît beaucoup, il est très lumineux. Puis-je vous poser quelques questions ?","a",2],
  ["Es pequeño, ¿no?","Il est petit, non ?","a",0,"Commencer par une critique refroidit le propriétaire. Commencez par un point positif."],
  ["Está bien. ¿Cuánto cuesta?","Il est bien. Combien il coûte ?","b",1,"Pour une location : « ¿Cuánto es el alquiler? ». Et posez d'abord des questions sur le logement."]]],
 a:["Claro, pregunte lo que quiera.","Bien sûr, demandez ce que vous voulez.",[
  ["¿Los gastos de comunidad están incluidos en el alquiler?","Les charges de copropriété sont-elles comprises dans le loyer ?","b",2],
  ["¿Hay calefacción y aire acondicionado?","Y a-t-il le chauffage et la climatisation ?","b",2],
  ["¿Es tranquilo el barrio?","Le quartier est-il calme ?","b",2]]],
 b:["Son ochocientos al mes, gastos aparte. Pido dos meses de fianza.","C'est huit cents par mois, charges en plus. Je demande deux mois de caution.",[
  ["Se me va un poco del presupuesto. ¿Aceptaría setecientos cincuenta si firmo por un año?","Ça dépasse un peu mon budget. Accepteriez-vous sept cent cinquante si je signe pour un an ?","c",2],
  ["Es demasiado caro. Setecientos o nada.","C'est trop cher. Sept cents ou rien.","x",0,"Un ultimatum braque l'autre. Proposez un échange : « ¿Aceptaría… si…? »"],
  ["Vale, de acuerdo.","D'accord.","e2",1,"Vous acceptez sans négocier. Essayez : « ¿Habría alguna posibilidad de bajarlo un poco? »"]]],
 x:["Pues entonces no es para usted. Hoy tengo cuatro visitas más.","Alors ce n'est pas pour vous. J'ai encore quatre visites aujourd'hui.",[
  ["Perdone, me he expresado mal. El piso me gusta mucho. ¿Habría algo de margen?","Pardon, je me suis mal exprimé. L'appartement me plaît beaucoup. Y aurait-il une petite marge ?","c",2],
  ["Pues adiós.","Eh bien, au revoir.","e1",0,"Vous partez sans rien. Excusez-vous et reformulez : il restait une chance."]]],
 c:["Mmm… Le dejo en setecientos setenta si firma por un año.","Mmm… Je vous le laisse à sept cent soixante-dix si vous signez pour un an.",[
  ["Me parece justo. ¿Me puede enviar el contrato para leerlo con calma?","Ça me paraît juste. Pouvez-vous m'envoyer le contrat pour que je le lise tranquillement ?","e3",2],
  ["¡Trato hecho! ¿Cuándo puedo entrar a vivir?","Marché conclu ! Quand puis-je emménager ?","e3",2],
  ["Lo tengo que pensar.","Je dois y réfléchir.","e2",1,"Pourquoi pas, mais dites quand vous répondrez : « Le digo algo el viernes »."]]],
 e3:["Estupendo. Esta noche le mando el contrato. ¡Bienvenido a su nuevo hogar!","Super. Je vous envoie le contrat ce soir. Bienvenue chez vous !",3,"Appartement obtenu, trente de moins par mois : négociation réussie."],
 e2:["Vale, pero dígame algo pronto, hay más gente interesada.","D'accord, mais répondez-moi vite, d'autres personnes sont intéressées.",2,"L'appartement est encore possible, mais vous pouviez obtenir mieux."],
 e1:["Adiós, y suerte con la búsqueda.","Au revoir, et bonne chance pour vos recherches.",1,"Appartement perdu. Pour négocier : proposer, justifier, rester aimable."]}},

{id:"rps5", lv:"B1", t:"Entrevista de trabajo", sub:"Convaincre en espagnol", who:"Entrevistadora", n:{
 s:["Gracias por venir. Para empezar, háblame un poco de ti.","Merci d'être venu. Pour commencer, parle-moi un peu de toi.",[
  ["Claro. Llevo cinco años trabajando en atención al cliente y me gustaría dar el salto a un puesto de coordinación.","Bien sûr. Je travaille dans le service client depuis cinq ans et j'aimerais passer à un poste de coordination.","a",2],
  ["Trabajo en atención al cliente desde cinco años.","Je travaille dans le service client depuis cinq ans.","a",1,"Avec une durée : « desde hace cinco años » ou « llevo cinco años trabajando »."],
  ["Pues nací en Burdeos, tengo un perro y me encanta el fútbol.","Eh bien, je suis né à Bordeaux, j'ai un chien et j'adore le foot.","x",0,"Trop personnel : parlez de votre parcours professionnel."]]],
 x:["¡Qué bien! Pero me refería a tu experiencia profesional.","Très bien ! Mais je pensais à ton expérience professionnelle.",[
  ["¡Perdona! Llevo cinco años en atención al cliente, sobre todo en el sector turístico.","Pardon ! Je suis dans le service client depuis cinq ans, surtout dans le tourisme.","a",2],
  ["Ah. Trabajo con clientes.","Ah. Je travaille avec des clients.","a",1,"Trop court : développez avec votre expérience et vos réussites."]]],
 a:["¿Y por qué quieres trabajar con nosotros?","Et pourquoi veux-tu travailler avec nous ?",[
  ["Porque admiro cómo cuidáis a vuestros clientes, y creo que puedo aportar mi experiencia con equipos internacionales.","Parce que j'admire votre façon de soigner vos clients, et je pense pouvoir apporter mon expérience avec des équipes internationales.","b",2],
  ["Porque pagáis mejor.","Parce que vous payez mieux.","e1",0,"Honnête mais maladroit ! Parlez de l'entreprise et de ce que vous pouvez apporter."],
  ["Porque me gusta mucho la empresa.","Parce que l'entreprise me plaît beaucoup.","b",1,"Trop vague : donnez une raison précise."]]],
 b:["Cuéntame una situación difícil que hayas resuelto.","Raconte-moi une situation difficile que tu as résolue.",[
  ["Una vez, un cliente muy enfadado amenazó con irse. Lo escuché, le ofrecí una solución a medida y al final renovó su contrato.","Une fois, un client très mécontent a menacé de partir. Je l'ai écouté, je lui ai proposé une solution sur mesure et il a finalement renouvelé son contrat.","c",2],
  ["He resuelto muchos problemas.","J'ai résolu beaucoup de problèmes.","c",1,"Trop général : une situation précise, votre action et le résultat."],
  ["Una vez, un cliente estaba muy enfadado y lo he calmado.","Une fois, un client était très en colère et je l'ai calmé.","c",1,"Récit au passé : passé simple pour l'action ponctuelle : « lo calmé »."]]],
 c:["Muy bien. ¿Tienes alguna pregunta para nosotros?","Très bien. As-tu des questions pour nous ?",[
  ["Sí: ¿cómo es un día normal en el puesto y qué esperáis de la persona en los primeros meses?","Oui : comment se passe une journée type et qu'attendez-vous de la personne les premiers mois ?","e3",2],
  ["¿Cuántas vacaciones tengo?","Combien de vacances j'ai ?","e2",1,"Question légitime, mais posez d'abord une question sur le poste."],
  ["No, ninguna.","Non, aucune.","e2",1,"Ne pas avoir de question peut sembler montrer peu d'intérêt."]]],
 e3:["Muy buenas preguntas. Te soy sincera: eres de los candidatos que más nos han gustado. Te llamamos pronto.","Très bonnes questions. Je vais être franche : tu fais partie des candidats qui nous ont le plus plu. On t'appelle bientôt.",3,"Entretien réussi : réponses précises, exemple concret, bonnes questions."],
 e2:["Gracias por tu tiempo. Te diremos algo la semana que viene.","Merci pour ton temps. On te donne une réponse la semaine prochaine.",2,"Entretien correct, mais certaines réponses pouvaient être plus percutantes."],
 e1:["Gracias. Ya te diremos algo.","Merci. On te tiendra au courant.",1,"Entretien difficile. Préparez des exemples concrets."]}},

{id:"rps6", lv:"B2", t:"El vecino ruidoso", sub:"Régler un conflit avec tact", who:"Vecino (Javier)", n:{
 s:["¿Sí? ¿Qué pasa?","Oui ? Qu'est-ce qu'il y a ?",[
  ["Hola, Javier. Perdona que te moleste. Quería comentarte algo sobre el ruido por las noches.","Salut Javier. Désolé de te déranger. Je voulais te parler du bruit le soir.","a",2],
  ["¡Tu música no me deja dormir! ¡Ya basta!","Ta musique m'empêche de dormir ! Ça suffit !","x",0,"Attaquer d'entrée provoque une réaction défensive. Commencez par « Perdona que te moleste »."],
  ["Hola. Hay mucho ruido en tu piso.","Salut. Il y a beaucoup de bruit dans ton appartement.","a",1,"Correct, mais un peu brusque. Une formule d'introduction adoucit : « Quería comentarte algo »."]]],
 x:["¡Oye, tranquilo! No me hables así, que tampoco es para tanto.","Hé, du calme ! Ne me parle pas comme ça, ce n'est pas si grave.",[
  ["Tienes razón, perdona. Es que llevo varias noches sin dormir. ¿Podemos hablarlo?","Tu as raison, pardon. C'est que je ne dors plus depuis plusieurs nuits. On peut en parler ?","a",2],
  ["Sí que es para tanto. Voy a llamar a la policía.","Si, c'est grave. Je vais appeler la police.","e1",0,"Menacer tout de suite envenime le conflit. Excusez-vous et proposez d'en parler."]]],
 a:["Ah… ¿el ruido? Bueno, es que a veces vienen amigos a cenar.","Ah… le bruit ? Bon, c'est que parfois des amis viennent dîner.",[
  ["Lo entiendo perfectamente. El problema es que me levanto a las seis para trabajar, y la música suele durar hasta la una.","Je comprends tout à fait. Le problème, c'est que je me lève à six heures pour travailler, et la musique dure souvent jusqu'à une heure.","b",2],
  ["Ya, pero es todas las noches.","Oui, mais c'est tous les soirs.","b",1,"Exagérer affaiblit l'argument. Soyez précis : jours, heures, conséquences."]]],
 b:["Vaya, no sabía que se oía tanto. ¿Y qué propones?","Ah, je ne savais pas qu'on entendait autant. Et tu proposes quoi ?",[
  ["¿Qué te parece si los días de diario bajáis la música a partir de las once? Los fines de semana no me importa.","Que dirais-tu de baisser la musique après onze heures en semaine ? Le week-end, ça ne me dérange pas.","c",2],
  ["Que no pongas música nunca más.","Que tu ne mettes plus jamais de musique.","c",0,"Demande excessive : un compromis a beaucoup plus de chances d'être accepté."],
  ["Que bajes la música, por favor.","Que tu baisses la musique, s'il te plaît.","c",1,"Bien, avec le subjonctif ! Mais précisez quand : ça évite les malentendus."]]],
 c:["Me parece razonable. Y si alguna vez se nos va de las manos, ¿me mandas un mensaje?","Ça me paraît raisonnable. Et si un jour ça dérape, tu m'envoies un message ?",[
  ["¡Claro! Te dejo mi número. Y si algún día quieres, pásate a tomar algo.","Bien sûr ! Je te laisse mon numéro. Et si un jour tu veux, passe boire un verre.","e3",2],
  ["Vale.","D'accord.","e2",1,"Correct, mais finir sur une note chaleureuse renforce le bon voisinage."]]],
 e3:["¡Hecho! Gracias por decírmelo así, de buen rollo. Hasta luego, vecino.","Ça marche ! Merci de me l'avoir dit comme ça, sympathiquement. À plus, voisin.",3,"Conflit réglé, et vous y avez gagné un voisin sympathique."],
 e2:["Vale, lo intentaremos. Hasta luego.","D'accord, on va essayer. À plus.",2,"Le problème devrait s'améliorer, mais la relation reste un peu froide."],
 e1:["Haz lo que quieras.","Fais ce que tu veux.",1,"Le conflit s'envenime. Ton calme et compromis donnent de bien meilleurs résultats."]}}
]};
