// Extra topic-based lexical items: articles are part of the training display.
const EXTRA={
A1:`le bébé|baby;la grand-mère|grandmother;le grand-père|grandfather;la tante|aunt;l’oncle|uncle;le cousin|male cousin;la cousine|female cousin;le mari|husband;la femme|woman / wife;l’homme|man;la personne|person;la naissance|birth;le bébé|baby;la voisine|female neighbor;la copine|female friend;le copain|male friend;la nationalité|nationality;le mariage|marriage;la famille d’accueil|host family;le nom de famille|surname;le portable|mobile phone;le plafond|ceiling;le couloir|hallway;les toilettes|toilet;la salle à manger|dining room;le salon|living room;l’entrée|entrance;le toit|roof;l’escalier|staircase;le garage|garage;la cour|courtyard;la sonnette|doorbell;la poubelle|trash can;le linge|laundry;la brosse|brush;la brosse à dents|toothbrush;le dentifrice|toothpaste;le shampoing|shampoo;le peigne|comb;le rasoir|razor;le mouchoir|handkerchief;le réveil|alarm clock;la boîte|box;le panier|basket;la tasse|cup;le bol|bowl;le plateau|tray;le rideau|curtain;la nappe|tablecloth;le torchon|dish towel;le couteau|knife;la fourchette|fork;le lavabo|washbasin;la baignoire|bathtub;la couverture|blanket;la farine|flour;le miel|honey;la noix|walnut;la noisette|hazelnut;l’amande|almond;la pastèque|watermelon;le melon|melon;la cerise|cherry;l’ananas|pineapple;la mangue|mango;le kiwi|kiwi;la prune|plum;l’abricot|apricot;la framboise|raspberry;le champignon|mushroom;le haricot|bean;le petit pois|pea;le chou|cabbage;le brocoli|broccoli;le poivron|bell pepper;l’aubergine|eggplant;l’ail|garlic;la laitue|lettuce;le maïs|corn;l’huile|oil;le vinaigre|vinegar;la moutarde|mustard;la sauce|sauce;le yaourt|yogurt;le yaourt nature|plain yogurt;le steak|steak;la saucisse|sausage;la dinde|turkey;le saumon|salmon;le thon|tuna;la crevette|shrimp;le crabe|crab;la pizza|pizza;la crêpe|pancake;la tarte|tart;le bonbon|candy;la limonade|lemonade;l’eau minérale|mineral water;le chocolat chaud|hot chocolate;le goûter|afternoon snack;le serveur|waiter;la serveuse|waitress;la boulangerie|bakery;la pâtisserie|pastry shop;la boucherie|butcher shop;l’épicerie|grocery shop;le kiosque|kiosk;la librairie|bookshop;la boutique|boutique;le coiffeur|hairdresser;la coiffeuse|female hairdresser;la police|police;le pompier|firefighter;l’infirmière|nurse;le facteur|mail carrier;le dentiste|dentist;la plage|beach;la rivière|river;le lac|lake;la forêt|forest;la colline|hill;le ciel|sky;la lune|moon;l’étoile|star;le sable|sand;le champ|field;la terre|earth / soil;la grotte|cave;le papillon|butterfly;l’abeille|bee;la grenouille|frog;le serpent|snake;l’ours|bear;le renard|fox;le loup|wolf;le cerf|deer;la chèvre|goat;l’âne|donkey;le poisson rouge|goldfish;le perroquet|parrot;le pantalon court|shorts;le short|shorts;le jean|jeans;le pyjama|pajamas;le maillot de bain|swimsuit;l’écharpe|scarf;les gants|gloves;le bonnet|hat;la casquette|cap;le bouton|button;la poche|pocket;le vêtement|clothing;le parapluie|umbrella;la carte d’identité|ID card;le voyageur|traveler;la voyageuse|female traveler;le conducteur|driver;le bateau|boat;le camion|truck;la moto|motorcycle;le tramway|tram;le taxi|taxi;le feu rouge|red light;le rond-point|roundabout;la sortie|exit;le village voisin|neighboring village;la capitale|capital city;le camping|campsite;le stade|stadium;le gymnase|gym;la guitare|guitar;le piano|piano;le dessin|drawing;la peinture|painting;la danse|dance;le football|soccer;le tennis|tennis;le basket|basketball;le vélo de montagne|mountain bike;le skieur|skier;la raquette|racket;le ballon|ball;la balle|small ball;le jouet|toy;le puzzle|puzzle;la poupée|doll;le jeu de cartes|card game;la règle|ruler / rule;le sac d’école|schoolbag;les devoirs|homework;la leçon|lesson;la rentrée|start of the school year;le vestiaire|changing room;la bibliothèque municipale|public library;le tableau blanc|whiteboard;le nombre|number;le signe|sign;le point|dot / point;la virgule|comma;l’accent|accent;la majuscule|capital letter;la minuscule|lowercase letter;la lecture|reading;l’écriture|writing;le dessin animé|cartoon;la radio|radio;le volume|volume;le bruit|noise;la voix|voice;le sourire|smile;la fête|party;le drapeau|flag;la carte du monde|world map;le timbre|stamp;le paquet|package;la minute|minute;la seconde|second;la durée|duration;la météo|weather;le brouillard|fog;la glace|ice;le nuage|cloud;la chaleur|heat;le froid|cold;la lumière|light;le feu|fire;la bougie|candle;la lanterne|lantern;la fontaine|fountain;le château|castle;le roi|king;la reine|queen;le prince|prince;la princesse|princess;le magicien|magician;la magicienne|female magician;le chevalier|knight;le trésor|treasure;la clé|key;le dragon|dragon;le monstre|monster;la forêt magique|magical forest`,
A2:`un abonnement mensuel|monthly subscription;une amende|fine;un accident de travail|workplace accident;un assureur|insurer;une attestation|certificate;une adresse postale|postal address;une agence de voyages|travel agency;un bagage|luggage;une borne|terminal;un bouchon|traffic jam;une carte de transport|transit card;une carte de séjour|residence permit;une caution|deposit;un changement de train|change of train;un chauffeur|driver;un coffre|trunk;un contrôle|check;un coupon|voucher;un départ anticipé|early departure;un détour|detour;une douane|customs;une escale|stopover;un itinéraire|itinerary;une file d’attente|queue;un formulaire de demande|application form;un forfait|package / plan;un gérant|manager;une gare maritime|ferry terminal;une hôtesse|hostess;une heure de pointe|rush hour;un justificatif|supporting document;un locataire|tenant;un logement meublé|furnished accommodation;une navette|shuttle;une panne de voiture|car breakdown;un panneau|sign;un péage|toll;un permis de conduire|driving license;un reçu de paiement|payment receipt;un retard de livraison|delivery delay;un reçu fiscal|tax receipt;une route nationale|national road;un sac de voyage|travel bag;un sens interdit|no entry;une sortie de secours|emergency exit;un tarif réduit|reduced fare;un terminal|terminal;un trajet direct|direct journey;un vol|flight / theft;une zone piétonne|pedestrian zone;un accident domestique|household accident;une ambulance|ambulance;une blessure|injury;une brûlure|burn;une consultation|medical appointment;une crampe|cramp;un dentifrice|toothpaste;une douleur au dos|backache;un éternuement|sneeze;une fermeture éclair|zipper;une grippe|flu;un insecte|insect;une ordonnance médicale|medical prescription;un pansement|bandage;une piqûre|sting / injection;une pharmacie de garde|on-call pharmacy;une prise de sang|blood test;un rhume|cold;une salle d’attente|waiting room;une tension|tension / blood pressure;un thermomètre|thermometer;un vaccin|vaccine;une ampoule|light bulb / blister;une alimentation|diet / power supply;un aliment|food item;une boîte de conserve|tin of food;un buffet|buffet;un carton|cardboard box;un commerce|business;un comptoir|counter;un congélateur|freezer;une date limite|deadline / expiry date;un distributeur automatique|vending machine;une épice|spice;un kilogramme|kilogram;un litre|liter;un livreur|delivery person;une livraison à domicile|home delivery;une liste de courses|shopping list;une marque|brand;une miette|crumb;un modèle|model;un morceau|piece;un panier-repas|packed lunch;une pâtisserie|pastry;une poignée|handful / handle;un prix total|total price;un rabais|discount;une rondelle|slice;un service après-vente|after-sales service;une spécialité|specialty;un supplément|extra charge;un ticket de caisse|receipt;une tranche|slice;un tube|tube;un abonnement Internet|internet subscription;une annonce immobilière|property advertisement;un appareil photo|camera;un atelier de cuisine|cooking workshop;un avis|opinion / notice;un bouton d’arrêt|stop button;un câble|cable;une carte mémoire|memory card;un casque audio|headphones;un circuit|circuit / route;un clic|click;une clé USB|USB drive;un code postal|postal code;un compte utilisateur|user account;une connexion Wi-Fi|Wi-Fi connection;un document joint|attachment;une écoute|listening;un enregistrement|recording;une fiche|sheet / card;un formulaire en ligne|online form;un identifiant|username / identifier;un lien|link;une mise à jour|update;un mode d’emploi|user guide;une notification|notification;un ordinateur portable|laptop;une page d’accueil|homepage;une photo d’identité|ID photo;un raccourci|shortcut;une recherche d’emploi|job search;un site Internet|website;une touche|keyboard key;un téléchargement|download;un téléchargement gratuit|free download;une adresse de livraison|delivery address;un atelier|workshop;un bulletin|report / bulletin;un certificat de travail|employment certificate;un contrat de travail|employment contract;une candidature spontanée|unsolicited application;un congé|leave;une demande d’emploi|job application;une équipe de travail|work team;une fiche de paie|pay slip;une formation professionnelle|vocational training;un horaire flexible|flexible hours;une journée de travail|workday;une lettre de motivation|cover letter;un lieu de travail|workplace;une pause déjeuner|lunch break;un poste|position;une qualification|qualification;une retraite|retirement;une réunion d’équipe|team meeting;un stagiaire|intern;une semaine de vacances|week of vacation;un temps partiel|part-time job;une tenue de travail|work clothes;un voyage d’affaires|business trip;une activité sportive|sporting activity;une aire de jeux|playground;une animation|activity / animation;un aquarium|aquarium;une bande dessinée|comic book;une billetterie|ticket office;une boîte de nuit|nightclub;une chorale|choir;un concours|contest;un concert|concert;une exposition temporaire|temporary exhibition;une ferme|farm;une galerie|gallery;une randonnée|hike;un instrument|instrument;un jeu vidéo|video game;une journée portes ouvertes|open day;une location de vélo|bike rental;un parc d’attractions|amusement park;un pique-nique|picnic;une séance|session;un séjour linguistique|language stay;une sortie scolaire|school outing;un spectacle de rue|street performance;une station de ski|ski resort;un tournoi|tournament;un voyage organisé|organized tour`,
B1:`une adaptation|adaptation;une alternative|alternative;une ambition|ambition;une analyse|analysis;une approche|approach;une appréciation|assessment;une assurance maladie|health insurance;un atout|asset / strength;une augmentation|increase;une baisse|decrease;un bénéfice|benefit / profit;une capacité|capacity;une catégorie|category;une cohérence|coherence;une collaboration|collaboration;une comparaison|comparison;une compensation|compensation;une concurrence|competition;une condition|condition;une confirmation|confirmation;une confrontation|confrontation;une contribution|contribution;une convention|agreement / convention;une coopération|cooperation;une coordination|coordination;une conviction|conviction;une croissance|growth;une diminution|decrease;une distinction|distinction;une distribution|distribution;une domination|dominance;une efficacité|effectiveness;un enjeu|issue / stake;une estimation|estimate;une étude|study;une exception|exception;une exigence|requirement;une extension|extension;une facilité|ease / facility;une fiabilité|reliability;une finalité|purpose;un fonctionnement|operation;une fréquence|frequency;une garantie|guarantee;une hypothèse|hypothesis;une illustration|illustration;une implication|involvement / implication;une influence|influence;une innovation|innovation;une inspiration|inspiration;une intention|intention;une intervention|intervention;une justification|justification;une limitation|limitation;une logique|logic;une majorité|majority;une minorité|minority;une modification|change;une négociation|negotiation;une notion|concept;une observation|observation;une opération|operation;une option|option;une opposition|opposition;une organisation|organization;une orientation|direction / guidance;une perception|perception;une perspective|perspective;une pertinence|relevance;une pratique|practice;une précision|precision / detail;une préoccupation|concern;une prévention|prevention;une proposition|proposal;une protection|protection;une réaction|reaction;une réalisation|achievement;une réclamation|complaint;une reconnaissance|recognition;une réduction|reduction;une référence|reference;une réflexion|reflection;une réforme|reform;une relation professionnelle|professional relationship;une représentation|representation;une résolution|resolution;une restriction|restriction;une révision|revision;une situation|situation;une stratégie|strategy;une tendance|trend;une transformation|transformation;une transition|transition;une utilisation|use;une valeur|value;une variation|variation;un accord collectif|collective agreement;une action citoyenne|civic action;une aide sociale|social assistance;une association caritative|charity;un bénévole|volunteer;un bien commun|common good;une campagne de sensibilisation|awareness campaign;une cause sociale|social cause;un centre culturel|cultural center;un citoyen engagé|engaged citizen;une cohésion sociale|social cohesion;un conseil municipal|municipal council;une consultation publique|public consultation;une couverture sociale|social protection;un débat public|public debate;un droit fondamental|fundamental right;une élection|election;une fédération|federation;un financement|funding;une inégalité|inequality;une initiative|initiative;une intégration|integration;une loi locale|local law;une mairie|town hall;une manifestation pacifique|peaceful demonstration;un mandat|mandate;un mouvement|movement;une participation citoyenne|civic participation;un partenariat|partnership;une pétition|petition;une politique publique|public policy;une population|population;un projet collectif|collective project;une réforme sociale|social reform;une revendication|demand;un scrutin|ballot;un syndicat|trade union;un vote|vote;un bilan|assessment / balance sheet;un bienfait|benefit;un carburant|fuel;une catastrophe naturelle|natural disaster;une consommation d’énergie|energy consumption;un courant|current;un cycle|cycle;un écosystème|ecosystem;une émission de gaz|gas emission;une éolienne|wind turbine;une énergie renouvelable|renewable energy;une extinction|extinction;une forêt tropicale|tropical forest;une gestion des déchets|waste management;une inondation|flood;une isolation|insulation;une matière première|raw material;une mobilité|mobility;une nappe phréatique|water table;un panneau solaire|solar panel;une pénurie|shortage;une pollution sonore|noise pollution;une qualité de l’air|air quality;un recyclage|recycling;une sécheresse|drought;une source d’énergie|energy source;une surconsommation|overconsumption;un tri sélectif|waste sorting;une urbanisation|urbanization;un véhicule électrique|electric vehicle;un abandon scolaire|school dropout;un accompagnement|support;un accès à l’éducation|access to education;une activité professionnelle|professional activity;une alternance|work-study program;un apprentissage autonome|independent learning;une bourse d’études|scholarship;une carrière professionnelle|professional career;une certification|certification;une compétence numérique|digital skill;une concurrence professionnelle|professional competition;une création d’entreprise|business creation;un cursus|course of study;une évaluation|assessment;une expérience professionnelle|work experience;une formation continue|continuing education;un investissement|investment;une mobilité professionnelle|career mobility;une orientation scolaire|educational guidance;une pénibilité|arduousness;une période d’essai|probationary period;une reconversion|career change;une rémunération|pay;une responsabilité professionnelle|professional responsibility;une spécialisation|specialization;une validation|validation;un accès à Internet|internet access;une base de données|database;un compte rendu|report;une confidentialité|confidentiality;une désinformation|disinformation;une diffusion|dissemination;un droit d’auteur|copyright;une identité numérique|digital identity;une intelligence artificielle|artificial intelligence;une interaction|interaction;une interface|interface;une messagerie|messaging service;une modération|moderation;une opinion publique|public opinion;une plateforme|platform;une publicité ciblée|targeted advertisement;une rumeur|rumor;une sécurité informatique|computer security;une technologie|technology;un usage numérique|digital use;une animation culturelle|cultural activity;une architecture|architecture;un artisanat|craftsmanship;une collection|collection;une création artistique|artistic creation;un critique|critic;une découverte|discovery;une édition|edition;une fiction|fiction;une galerie d’art|art gallery;une identité culturelle|cultural identity;une interprétation|interpretation;une littérature|literature;un monument historique|historic monument;une narration|narration;une ouverture culturelle|cultural openness;une production artistique|artistic production;un public|audience;un réalisateur|director;une représentation théâtrale|theater performance;une transmission|transmission;une traduction|translation;une version originale|original version`
};
const FEM_ELIDED=new Set("adresse année heure école orange abeille épicerie infirmière île identité activité animation architecture adaptation association édition impression ouverture eau orange oreille herbe année église assurance arrivée annonce inscription entrée allergie ordonnance urgence habitude expérience occasion idée opinion invitation étiquette auberge enveloppe adresse électronique armoire étagère amélioration évolution enquête actualité égalité autonomie énergie espèce échéance économie offre électricité émission œuvre exposition inquiétude attitude expression naissance entrée escalier étoile abeille écharpe épicerie infirmière amande aubergine huile étoile activité animation amende attestation agence escale heure hôtesse ambulance ampoule alimentation épice écoute annonce inscription alternative ambition analyse approche appréciation assurance augmentation appréciation adaptation efficacité estimation étude exception exigence extension hypothèse illustration implication influence innovation inspiration intention intervention opposition organisation orientation observation opération option inégalité initiative intégration élection émission énergie éolienne extinction inondation isolation urbanisation activité alternance évaluation expérience identité interaction interface intelligence opinion animation architecture identité interprétation édition ouverture".split(" "));
const MASC_ELIDED=new Set("ami âge appartement étudiant arbre homme oncle ours âne ail ananas abricot escalier accent éléphant anniversaire hôtel hôpital œuf argent euro oignon arbre éléphant anniversaire anglais oncle homme ail ananas abricot âne escalier été automne hiver accueil arrêt ascenseur aller-retour examen exercice accident embouteillage écran emploi échange objectif obstacle avantage inconvénient aspect effet exemple événement organisme habitant entretien employeur employé abonnement accès utilisateur appareil apprentissage enseignement accent auditeur effort échec instrument abonnement accident accord accompagnement accès apprentissage investissement abandon enjeu atout artisanat usage ordinateur enregistrement identifiant atelier aliment emploi insecte".split(" "));
const adjectives=new Set("grand petit bon mauvais beau joli nouveau vieux jeune facile difficile chaud froid heureux triste fatigué malade cher gratuit rouge bleu vert jaune blanc noir rose gris marron violet premier dernier inquiet content déçu prêt occupé libre important nécessaire possible impossible rapide lent proche lointain propre sale vide plein seul satisfait fier confiant patient impatient curieux gentil généreux honnête responsable utile inutile efficace inefficace pratique complexe simple adapté disponible durable local mondial public privé essentiel indispensable fréquent rare récent ancien actuel futur passé positif négatif probable certain incertain suffisant insuffisant autre même".split(" "));
const pronouns=new Set("je tu nous vous ils elles qui quoi quelqu’un rien personne tout quelque chose".split(" "));
const determiners=new Set("mon ma mes ton son notre votre leur chaque".split(" "));
const conjunctions=new Set(["et","ou","mais","parce que","donc","soit","pour que","bien que","même si","tandis que","alors que","dès que"]);
const preps=new Set(["avec","sans","dans","sur","sous","devant","derrière","près de","loin de","avant","après","pendant","depuis","jusqu’à","malgré","selon","à cause de","grâce à","afin de","d’après","à propos de","au sujet de","en ce qui concerne","par rapport à","au lieu de","à l’égard de","en fonction de"]);
const fixed={
"bonjour":["Interjection","","Bonjour, comment allez-vous ?","Hello, how are you?"],"bonsoir":["Interjection","","Bonsoir, bienvenue chez nous.","Good evening, welcome to our home."],"salut":["Interjection","","Salut, tu vas bien ?","Hi, are you doing well?"],"au revoir":["Expression","","Au revoir et à demain !","Goodbye and see you tomorrow!"],"merci":["Interjection","","Merci pour votre aide !","Thank you for your help!"],"pardon":["Interjection","","Pardon, où est la gare ?","Excuse me, where is the station?"],"oui":["Adverb","","Oui, je comprends.","Yes, I understand."],"non":["Adverb","","Non, je ne sais pas.","No, I don't know."],"bienvenue":["Interjection","","Bienvenue à Belle-Rive !","Welcome to Belle-Rive!"],"s’il vous plaît":["Expression","","Un café, s’il vous plaît.","A coffee, please."],"où":["Interrogative adverb","","Où est la gare ?","Where is the station?"],"qui":["Pronoun","","Qui vient ce soir ?","Who is coming tonight?"],"quoi":["Pronoun","","Tu fais quoi ?","What are you doing?"],"quand":["Interrogative adverb","","Quand partez-vous ?","When are you leaving?"],"comment":["Interrogative adverb","","Comment allez-vous ?","How are you?"],"pourquoi":["Interrogative adverb","","Pourquoi êtes-vous ici ?","Why are you here?"],"combien":["Interrogative adverb","","Combien ça coûte ?","How much does it cost?"],"falloir":["Verb","","Il faut partir.","We have to leave."],"avoir besoin de":["Verb phrase","","J’ai besoin de temps.","I need time."],"avoir envie de":["Verb phrase","","J’ai envie de dormir.","I feel like sleeping."],"avoir l’habitude de":["Verb phrase","","J’ai l’habitude de lire le soir.","I'm used to reading in the evening."],"tenir compte de":["Verb phrase","","Il faut tenir compte du prix.","We must take the price into account."],"s’intéresser à":["Verb phrase","","Elle s’intéresse à la musique.","She's interested in music."],"s’occuper de":["Verb phrase","","Il s’occupe de son frère.","He takes care of his brother."],"faire face à":["Verb phrase","","Nous devons faire face à ce problème.","We must deal with this problem."],"mettre à disposition":["Verb phrase","","La mairie met des salles à disposition.","The town hall makes rooms available."],"faire partie de":["Verb phrase","","Elle fait partie de l’équipe.","She's part of the team."],"avoir lieu":["Verb phrase","","La fête aura lieu samedi.","The party will take place Saturday."],"valoir la peine":["Verb phrase","","Cela vaut la peine.","It's worth it."],"être responsable de":["Verb phrase","","Il est responsable du projet.","He is responsible for the project."],"être au courant":["Verb phrase","","Je suis au courant.","I'm aware."],"se méfier":["Verb phrase","","Il faut se méfier des rumeurs.","We must be wary of rumors."],"se renseigner":["Verb phrase","","Je vais me renseigner à la mairie.","I'll ask at the town hall."],"se rendre compte":["Verb phrase","","Elle se rend compte de son erreur.","She realizes her mistake."],"en colère":["Expression","","Il est en colère.","He is angry."],
"et":["Conjunction","","J’aime le thé et le café.","I like tea and coffee."],"ou":["Conjunction","","Du thé ou du café ?","Tea or coffee?"],"mais":["Conjunction","","Il pleut, mais je sors.","It's raining, but I'm going out."],"parce que":["Conjunction","","Je reste parce que je suis malade.","I'm staying because I'm ill."],"bien que":["Conjunction","","Bien qu’il pleuve, nous sortons.","Although it's raining, we're going out."],"pour que":["Conjunction","","Je répète pour que tu comprennes.","I'm repeating so that you understand."],"même si":["Conjunction","","Je viens même si je suis fatigué.","I'll come even if I'm tired."],"tandis que":["Conjunction","","Je lis tandis qu’il cuisine.","I read while he cooks."],"alors que":["Conjunction","","Elle travaille alors que je me repose.","She works while I rest."],"dès que":["Conjunction","","Appelle-moi dès que tu arrives.","Call me as soon as you arrive."],"soit":["Conjunction","","Soit tu viens, soit tu restes ici.","Either you come or you stay here."],"donc":["Conjunction","","Il est tard, donc je rentre.","It's late, so I'm going home."],
"je":["Pronoun","","Je parle français.","I speak French."],"tu":["Pronoun","","Tu habites ici ?","Do you live here?"],"nous":["Pronoun","","Nous sommes à la gare.","We are at the station."],"vous":["Pronoun","","Vous voulez du thé ?","Would you like tea?"],"ils":["Pronoun","","Ils jouent dehors.","They are playing outside."],"elles":["Pronoun","","Elles parlent français.","They speak French."],"rien":["Pronoun","","Je ne vois rien.","I don't see anything."],"personne":["Pronoun","","Il n’y a personne.","There's nobody there."],"tout":["Pronoun","","Tout va bien.","Everything is fine."],"quelqu’un":["Pronoun","","Il y a quelqu’un ?","Is anyone there?"],"quelque chose":["Pronoun","","Je cherche quelque chose.","I'm looking for something."]
};
function nounMeta(fr){
 let m=fr.match(/^(le |la |les |un |une |l[’'])/);if(!m)return null;let a=m[0],root=fr.slice(a.length),first=root.split(' ')[0],g=a==="le "||a==="un "?"m.":a==="la "||a==="une "?"f.":a==="les "?({parents:"m. pl.",pâtes:"f. pl.",yeux:"m. pl.",chaussures:"f. pl.",cheveux:"m. pl.",lunettes:"f. pl.",chaussettes:"f. pl.",toilettes:"f. pl.",gants:"m. pl.",devoirs:"m. pl."}[first]||"plural"):FEM_ELIDED.has(first)?"f.":MASC_ELIDED.has(first)?"m.":"gender not verified";
 return {a,root,g};
}
function lexicalKey(fr){return fr.toLowerCase().replace(/^(le |la |les |un |une |l[’'])/,'').trim()}
function exampleMeta(w){
 let {fr,en,l}=w;if(fixed[fr])return fixed[fr];let n=nounMeta(fr);
 if(n){let a=n.a, de=a==="le "?"du "+n.root:a==="les "?"des "+n.root:a==="la "?"de la "+n.root:a.startsWith("l")?"de "+fr:"d’"+fr;let english=en.replace(/^(a |an |the )/i,"");
 if(l==="B1")return ["Noun",n.g,"On parle "+de+" dans cet article.","This article discusses "+english+"."];
 return ["Noun",n.g,"Voici "+fr+".",(n.g.includes("pl.")?"Here are ":"Here is ")+(/^(a |an |the )/i.test(en)?en:"the "+en)+"."];
 }
 if(en.startsWith("to "))return [fr.includes(" ")?"Verb phrase":"Verb","","Il faut "+fr+".","We need "+en.split(" / ")[0]+"."];
 if(adjectives.has(fr))return ["Adjective","agreement: m./f.","",""];
 if(pronouns.has(fr))return ["Pronoun","","",""];
 if(determiners.has(fr)){let plural=["mes","chaque"].includes(fr),noun=fr==="ma"?"maison":fr==="mes"?"livres":"livre";return ["Determiner","","Voici "+fr+" "+noun+".","Here is / are "+en.split(" (")[0]+" "+(noun==="maison"?"house":noun==="livres"?"books":"book")+"."]}
 if(preps.has(fr)){return ["Preposition / phrase","","",""]}
 if(conjunctions.has(fr))return ["Conjunction","","",""];
 if(/^(January|February|March|April|May|June|July|August|September|October|November|December)$/.test(en))return ["Noun","m.","Nous partons en "+fr+".","We leave in "+en+"."];
 if(/^(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|one hundred|one thousand)$/.test(en))return ["Cardinal number","","Il y a "+fr+" "+(fr==="un"?"livre":"livres")+".",fr==="un"?"There is one book.":"There are "+en+" books."];
 return [fr.includes(" ")?"Expression / phrase":"Adverb","","",""];
}
function expandVocabulary(v){let seen=new Set();return Object.entries(v).flatMap(([l,rows])=>[...rows,...EXTRA[l].split(';').map(s=>s.split('|'))].filter(([fr,en])=>{let k=lexicalKey(fr);if(!en||seen.has(k))return false;seen.add(k);return true}).map(([fr,en])=>({fr,en,l,meta:exampleMeta({fr,en,l})})))}
const specialExamples=`ici|Je suis ici.|I am here.
là|Le sac est là.|The bag is there.
maintenant|Je pars maintenant.|I am leaving now.
aujourd’hui|Il travaille aujourd’hui.|He works today.
demain|Nous partons demain.|We are leaving tomorrow.
hier|J’étais au musée hier.|I was at the museum yesterday.
toujours|Elle est toujours à l’heure.|She is always on time.
jamais|Je ne bois jamais de café.|I never drink coffee.
souvent|Nous allons souvent au parc.|We often go to the park.
parfois|Je mange parfois dehors.|I sometimes eat out.
très|Il fait très froid.|It is very cold.
aussi|Je parle aussi anglais.|I also speak English.
bien|Elle chante bien.|She sings well.
mal|Je dors mal.|I sleep badly.
d’accord|D’accord, je viens.|Okay, I'm coming.
vite|Il marche vite.|He walks quickly.
doucement|Parlez doucement, s’il vous plaît.|Speak softly, please.
beaucoup|Merci beaucoup.|Thank you very much.
peu|Je dors peu.|I sleep little.
ensemble|On travaille ensemble.|We work together.
seul|Il mange seul.|He eats alone.
bientôt|À bientôt !|See you soon!
déjà|Elle est déjà arrivée.|She has already arrived.
encore|Il dort encore.|He is still sleeping.
enfin|Enfin, nous sommes arrivés !|At last, we have arrived!
d’abord|D’abord, lis le texte.|First, read the text.
ensuite|Ensuite, réponds aux questions.|Then answer the questions.
puis|Je mange, puis je pars.|I eat, then I leave.
environ|Il coûte environ dix euros.|It costs about ten euros.
assez|Il fait assez chaud.|It is quite warm.
trop|Il fait trop chaud.|It is too hot.
plutôt|Je préfère plutôt rester ici.|I'd rather stay here.
mieux|Elle se sent mieux.|She feels better.
moins|Il coûte moins cher.|It costs less.
plus|Je veux plus de temps.|I want more time.
presque|Il est presque midi.|It is almost noon.
pourtant|Il pleut, pourtant je sors.|It is raining, yet I am going out.
cependant|C’est utile ; cependant, c’est cher.|It is useful; however, it is expensive.
néanmoins|C’est difficile ; néanmoins, je continue.|It's difficult; nevertheless, I keep going.
en revanche|Le train est rapide ; en revanche, il coûte cher.|The train is fast; on the other hand, it is expensive.
au contraire|Je ne suis pas triste, au contraire !|I am not sad, quite the opposite!
ainsi|Nous économisons ainsi du temps.|This way we save time.
par conséquent|Il neige ; par conséquent, la route est fermée.|It is snowing; consequently, the road is closed.
en effet|En effet, vous avez raison.|Indeed, you are right.
notamment|J’aime les fruits, notamment les pommes.|I like fruit, particularly apples.
par exemple|On peut marcher, par exemple.|We can walk, for example.
en particulier|J’aime ce livre en particulier.|I like this book in particular.
de plus|De plus, le trajet est court.|Moreover, the journey is short.
en outre|En outre, le service est gratuit.|Furthermore, the service is free.
surtout|J’aime surtout les romans.|I especially like novels.
également|Elle parle également espagnol.|She also speaks Spanish.
au fur et à mesure|On apprend au fur et à mesure.|We learn as we go.
en général|En général, je me lève tôt.|In general, I get up early.
en principe|En principe, la gare ouvre à six heures.|In principle, the station opens at six.
en réalité|En réalité, le prix est différent.|In reality, the price is different.
en conclusion|En conclusion, ce projet est utile.|In conclusion, this project is useful.
à mon avis|À mon avis, il faut continuer.|In my opinion, we must continue.
davantage|J’aimerais lire davantage.|I would like to read more.
au moins|Il faut au moins deux personnes.|We need at least two people.
au maximum|Vous avez dix minutes au maximum.|You have ten minutes at most.
de temps en temps|Je cours de temps en temps.|I run from time to time.
régulièrement|Je lis régulièrement.|I read regularly.
rarement|Il voyage rarement.|He rarely travels.
progressivement|La situation s’améliore progressivement.|The situation is improving gradually.
immédiatement|Il faut partir immédiatement.|We must leave immediately.
actuellement|Je travaille actuellement à Lyon.|I am currently working in Lyon.
autrefois|Autrefois, la ville était plus petite.|In the past, the city was smaller.
récemment|J’ai déménagé récemment.|I moved recently.
dorénavant|Dorénavant, je prendrai le bus.|From now on, I will take the bus.
désormais|Désormais, le service est gratuit.|From now on, the service is free.
avec|Je viens avec mon ami.|I am coming with my friend.
sans|Je bois du café sans sucre.|I drink coffee without sugar.
dans|Le livre est dans le sac.|The book is in the bag.
sur|Le verre est sur la table.|The glass is on the table.
sous|Le chat est sous la chaise.|The cat is under the chair.
devant|Il attend devant la gare.|He is waiting in front of the station.
derrière|Le jardin est derrière la maison.|The garden is behind the house.
près de|J’habite près de la gare.|I live near the station.
loin de|Elle habite loin de la ville.|She lives far from the city.
à gauche|Tournez à gauche.|Turn left.
à droite|La porte est à droite.|The door is on the right.
avant|Je mange avant le cours.|I eat before class.
après|On se voit après le travail.|We'll see each other after work.
pendant|Il a lu pendant le trajet.|He read during the journey.
depuis|J’habite ici depuis deux ans.|I have lived here for two years.
jusqu’à|Je travaille jusqu’à cinq heures.|I work until five o’clock.
malgré|Nous sortons malgré la pluie.|We are going out despite the rain.
selon|Selon Marie, c’est une bonne idée.|According to Marie, it is a good idea.
à cause de|Le train est en retard à cause de la neige.|The train is late because of the snow.
grâce à|J’ai réussi grâce à votre aide.|I succeeded thanks to your help.
afin de|Je lis afin de progresser.|I read in order to improve.
d’après|D’après le guide, le musée est fermé.|According to the guide, the museum is closed.
à propos de|J’ai une question à propos du voyage.|I have a question about the trip.
au sujet de|Il écrit au sujet de son travail.|He writes about his work.
en ce qui concerne|En ce qui concerne le prix, je suis d’accord.|As regards the price, I agree.
par rapport à|Les prix ont baissé par rapport à hier.|Prices have fallen compared with yesterday.
au lieu de|Je marche au lieu de prendre le bus.|I walk instead of taking the bus.
à l’égard de|Elle montre du respect à l’égard de ses voisins.|She shows respect towards her neighbors.
en fonction de|Le prix varie en fonction du trajet.|The price varies depending on the journey.
allô|Allô, vous m’entendez ?|Hello, can you hear me?
autre|Je veux un autre livre.|I want another book.
même|Nous avons le même livre.|We have the same book.
chaque|Chaque jour, je lis.|Every day, I read.
notre|Voici notre maison.|Here is our house.
votre|Où est votre billet ?|Where is your ticket?
leur|C’est leur voiture.|It's their car.
grand|Le jardin est grand.|The garden is big.
petit|Le sac est petit.|The bag is small.
bon|Le gâteau est bon.|The cake is good.
mauvais|Le café est mauvais.|The coffee is bad.
beau|Le village est beau.|The village is beautiful.
joli|Le dessin est joli.|The drawing is pretty.
nouveau|C’est un nouveau livre.|It's a new book.
vieux|C’est un vieux château.|It's an old castle.
jeune|Il est jeune.|He is young.
facile|Cet exercice est facile.|This exercise is easy.
difficile|Ce problème est difficile.|This problem is difficult.
chaud|Le thé est chaud.|The tea is hot.
froid|Le lait est froid.|The milk is cold.
cher|Ce billet est cher.|This ticket is expensive.
gratuit|Le musée est gratuit.|The museum is free.
premier|C’est le premier jour.|It's the first day.
dernier|C’est le dernier train.|It's the last train.
proche|Le village est proche.|The village is nearby.
lointain|C’est un pays lointain.|It's a distant country.
propre|Le verre est propre.|The glass is clean.
sale|Le sol est sale.|The floor is dirty.
vide|Le panier est vide.|The basket is empty.
plein|Le bus est plein.|The bus is full.
rapide|Le train est rapide.|The train is fast.
lent|Le service est lent.|The service is slow.
local|C’est un produit local.|It's a local product.
mondial|C’est un problème mondial.|It's a global problem.
public|C’est un jardin public.|It's a public garden.
privé|C’est un parking privé.|It's a private parking lot.
récent|C’est un article récent.|It's a recent article.
ancien|C’est un bâtiment ancien.|It's an old building.
actuel|Voici le plan actuel.|Here is the current plan.
futur|C’est un projet futur.|It's a future project.
passé|C’est un événement passé.|It's a past event.
fréquent|Ce problème est fréquent.|This problem is frequent.
rare|Cet oiseau est rare.|This bird is rare.
probable|Ce résultat est probable.|This result is likely.
certain|Le résultat est certain.|The result is certain.
incertain|L’avenir est incertain.|The future is uncertain.
suffisant|Le budget est suffisant.|The budget is sufficient.
insuffisant|Le budget est insuffisant.|The budget is insufficient.
disponible|Ce livre est disponible.|This book is available.
adapté|Ce cours est adapté aux débutants.|This course is suitable for beginners.
responsable|Il est responsable du projet.|He is responsible for the project.
pratique|Ce sac est pratique.|This bag is practical.
essentiel|Ce document est essentiel.|This document is essential.
indispensable|Ce matériel est indispensable.|This equipment is indispensable.
durable|Ce matériau est durable.|This material is durable.
efficace|Cette méthode est efficace.|This method is effective.
inefficace|Ce système est inefficace.|This system is ineffective.
simple|Ce plan est simple.|This plan is simple.
complexe|Ce problème est complexe.|This problem is complex.
utile|Ce guide est utile.|This guide is useful.
inutile|Ce document est inutile.|This document is useless.
positif|Le résultat est positif.|The result is positive.
négatif|Le résultat est négatif.|The result is negative.`;
for(const line of specialExamples.split('\n')){const [f,a,b]=line.split('|');if(!f)continue;let m=exampleMeta({fr:f,en:"",l:"A1"});fixed[f]=[m[0],m[1],a,b]}
for(const f of "rouge bleu vert jaune blanc noir rose gris marron violet".split(" ")){let en={rouge:"red",bleu:"blue",vert:"green",jaune:"yellow",blanc:"white",noir:"black",rose:"pink",gris:"gray",marron:"brown",violet:"purple"}[f];fixed[f]=["Adjective","agreement varies","Le sac est "+f+".","The bag is "+en+"."]}
for(const f of "heureux triste fatigué malade inquiet content déçu prêt occupé libre satisfait fier confiant patient impatient curieux gentil généreux honnête".split(" ")){let en={heureux:"happy",triste:"sad",fatigué:"tired",malade:"sick",inquiet:"worried",content:"pleased",déçu:"disappointed",prêt:"ready",occupé:"busy",libre:"available",satisfait:"satisfied",fier:"proud",confiant:"confident",patient:"patient",impatient:"impatient",curieux:"curious",gentil:"kind",généreux:"generous",honnête:"honest"}[f];fixed[f]=["Adjective","agreement: m./f.","Il est "+f+".","He is "+en+"."]}
for(const f of "important nécessaire possible impossible".split(" ")){let en={important:"important",nécessaire:"necessary",possible:"possible",impossible:"impossible"}[f];fixed[f]=["Adjective","agreement: m./f.","Ce changement est "+f+".","This change is "+en+"."]}
FEM_ELIDED.add("écriture");MASC_ELIDED.add("avion");MASC_ELIDED.add("oiseau");MASC_ELIDED.add("environnement");
fixed["l’enfant"]=["Noun","m./f.","L’enfant joue dans le jardin.","The child is playing in the garden."];
fixed["l’ami"]=["Noun","m. (f. amie)","Mon ami vient demain.","My friend is coming tomorrow."];
fixed["l’étudiant"]=["Noun","m. (f. étudiante)","L’étudiant prépare son examen.","The student is preparing for his exam."];
fixed["un collègue"]=["Noun","m./f.","Un collègue me téléphone.","A coworker is calling me."];
fixed["le professeur"]=["Noun","m./f.","Le professeur explique la leçon.","The teacher explains the lesson."];
fixed["le médecin"]=["Noun","m./f.","Le médecin arrive bientôt.","The doctor is arriving soon."];
fixed["être"]=["Verb","","Je suis à la maison.","I am at home."];
fixed["avoir"]=["Verb","","J’ai une question.","I have a question."];
fixed["aller"]=["Verb","","Je vais au marché.","I am going to the market."];
fixed["faire"]=["Verb","","Je fais mes devoirs.","I do my homework."];
fixed["prendre"]=["Verb","","Je prends le train.","I take the train."];
fixed["donner"]=["Verb","","Elle donne un livre à son ami.","She gives a book to her friend."];
fixed["apprendre"]=["Verb","","J’apprends le français.","I am learning French."];
fixed["permettre"]=["Verb","","Ce pass permet d’entrer.","This pass allows entry."];
fixed["empêcher"]=["Verb","","La pluie nous empêche de sortir.","The rain prevents us from going out."];
fixed["obliger"]=["Verb","","Le règlement nous oblige à attendre.","The rules require us to wait."];
fixed["exiger"]=["Verb","","Le poste exige de l’expérience.","The job requires experience."];
fixed["suffisant"]=["Adjective","agreement: m./f.","Le budget est suffisant.","The budget is sufficient."];
