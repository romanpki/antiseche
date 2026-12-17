// Français 6e (programme de cycle 3, BO n° 16 du 17 avril 2025, en application en 6e en 2026-2027)
COURS["francais-6e"] = {
  label: "Français 6e",
  shortLabel: "Français",
  icon: "📖",
  level: "6e",
  color: "francais",
  cardClass: "francais",
  themeClass: "francais-theme",
  badgeClass: "badge-cm2-f",
  desc: "Grammaire · Conjugaison · Orthographe · Lexique · Lecture · Écriture",
  themes: [
    {id: "classes-mots", title: "Les classes de mots", content: `
      <h4>Nature (classe) et fonction</h4>
      <p>La <strong>classe grammaticale</strong> (ou nature) d'un mot ne change pas : c'est ce qu'on trouve dans le dictionnaire (nom, verbe, adjectif...). La <strong>fonction</strong> dépend du rôle du mot dans la phrase (sujet, complément...). Ne pas confondre les deux !</p>
      <h4>Les mots variables</h4>
      <ul>
        <li><strong>Nom</strong> : désigne une personne, un animal, une chose, une idée. Nom <strong>commun</strong> (une forêt) ou <strong>propre</strong> avec majuscule (Ulysse, Paris). Il a un genre et varie en nombre.</li>
        <li><strong>Déterminant</strong> : placé avant le nom, il indique son genre et son nombre. Articles <strong>définis</strong> (le, la, l', les), <strong>indéfinis</strong> (un, une, des), <strong>partitifs</strong> (du, de la) ; déterminants <strong>possessifs</strong> (mon, ta, ses, leur), <strong>démonstratifs</strong> (ce, cet, cette, ces), numéraux (deux, cent), interrogatifs et exclamatifs (quel), indéfinis (chaque, plusieurs).</li>
        <li><strong>Adjectif</strong> (qualificatif) : précise le nom et s'accorde avec lui : une mer <strong>calme</strong>, des héros <strong>courageux</strong>.</li>
        <li><strong>Pronom</strong> : remplace un nom ou un groupe nominal (son <strong>antécédent</strong>) pour éviter une répétition. Pronoms personnels (je, tu, il, nous, le, lui, leur, en, y), possessifs (le mien), démonstratifs (celui-ci, cela), relatifs (qui, que, dont, où), interrogatifs (qui ? quoi ?), indéfinis (personne, chacun).</li>
        <li><strong>Verbe</strong> : exprime une action ou un état ; il se conjugue (temps, personne). On le repère en changeant le temps de la phrase.</li>
      </ul>
      <h4>Les mots invariables</h4>
      <ul>
        <li><strong>Adverbe</strong> : modifie le sens d'un verbe, d'un adjectif ou d'un autre adverbe : <strong>vite</strong>, <strong>très</strong>, <strong>hier</strong>, <strong>ne... pas</strong>, beaucoup, lentement (beaucoup d'adverbes en -ment).</li>
        <li><strong>Préposition</strong> : introduit un complément : à, de, dans, par, pour, en, vers, avec, sans, sous, sur, chez.</li>
        <li><strong>Conjonction de coordination</strong> : relie deux mots ou deux propositions de même rôle : <strong>mais, ou, et, donc, or, ni, car</strong>.</li>
        <li><strong>Conjonction de subordination</strong> : introduit une proposition subordonnée : <strong>que, quand, si, comme, lorsque, parce que, puisque</strong>.</li>
        <li><strong>Interjection</strong> : exprime une émotion : Oh ! Hélas ! Aïe !</li>
      </ul>
      <h4>Pièges fréquents</h4>
      <ul>
        <li><strong>le, la, les</strong> : déterminants devant un nom (<em>le</em> bateau), pronoms devant un verbe (je <em>le</em> vois).</li>
        <li><strong>leur</strong> : déterminant devant un nom (<em>leurs</em> armes, s'accorde) ; pronom devant un verbe (je <em>leur</em> parle, toujours invariable).</li>
        <li>Un même mot peut changer de classe : « Le <em>manger</em> » (nom), « Il parle <em>fort</em> » (adverbe), « un homme <em>fort</em> » (adjectif).</li>
      </ul>
      <h4>Le groupe nominal</h4>
      <p>Le <strong>groupe nominal</strong> (GN) est construit autour d'un <strong>nom noyau</strong> : « le <strong>géant</strong> terrifiant de l'île ». Dans ce GN : « le » est déterminant, « terrifiant » est un adjectif <strong>épithète</strong>, « de l'île » est un <strong>complément du nom</strong> (introduit par une préposition).</p>
      <p><strong>Méthode</strong> : pour trouver la classe d'un mot, on se demande s'il varie, où il est placé et par quoi on peut le remplacer.</p>
    `},
    {id: "phrase-fonctions", title: "La phrase et les fonctions", content: `
      <h4>La phrase</h4>
      <p>Une <strong>phrase</strong> commence par une majuscule, se termine par un point et a un sens. Elle est construite selon des règles. Une phrase <strong>verbale</strong> contient un verbe conjugué ; une phrase <strong>non verbale</strong> n'en a pas (« Quelle tempête ! »).</p>
      <h4>Types et formes</h4>
      <ul>
        <li>Type <strong>déclaratif</strong> (donner une information, point), <strong>interrogatif</strong> (poser une question, ?), <strong>impératif</strong> (donner un ordre ou un conseil).</li>
        <li>Formes : <strong>affirmative</strong> ou <strong>négative</strong> (ne... pas, ne... jamais, ne... plus, ne... rien) ; forme <strong>exclamative</strong> (émotion, !).</li>
      </ul>
      <h4>Phrase simple et phrase complexe</h4>
      <p>Une <strong>proposition</strong> est organisée autour d'un verbe conjugué. On compte les verbes conjugués pour compter les propositions.</p>
      <ul>
        <li><strong>Phrase simple</strong> : un seul verbe conjugué. « Ulysse quitte Troie. »</li>
        <li><strong>Phrase complexe</strong> : plusieurs verbes conjugués, donc plusieurs propositions.</li>
        <li><strong>Juxtaposées</strong> : reliées par une virgule, un point-virgule ou deux-points. « Le vent souffle, la mer se creuse. »</li>
        <li><strong>Coordonnées</strong> : reliées par une conjonction de coordination. « Il a peur, mais il avance. »</li>
        <li><strong>Subordonnée</strong> : introduite par une conjonction de subordination ou un pronom relatif, elle dépend d'une proposition principale. « Il partira <em>quand le jour se lèvera</em>. »</li>
      </ul>
      <h4>Les fonctions autour du verbe</h4>
      <ul>
        <li><strong>Sujet</strong> : fait l'action ou dont on dit quelque chose. On le trouve avec « C'est... qui » : <em>C'est le Cyclope qui</em> dort. Il commande l'accord du verbe. Il peut être placé après le verbe (sujet inversé : « Arrive <em>le géant</em> »).</li>
        <li><strong>COD</strong> (complément d'objet direct) : complète le verbe sans préposition ; on le trouve avec « quoi ? » ou « qui ? » après le verbe : Ulysse aveugle <em>le Cyclope</em>.</li>
        <li><strong>COI</strong> (complément d'objet indirect) : introduit par une préposition (à, de) : Il pense <em>à sa patrie</em>. Il parle <em>de son voyage</em>.</li>
        <li><strong>Attribut du sujet</strong> : après un <strong>verbe d'état</strong> (être, paraître, sembler, devenir, demeurer, rester, avoir l'air), il donne une caractéristique du sujet : Le monstre semble <em>furieux</em>.</li>
        <li><strong>Compléments circonstanciels</strong> (CC) : de temps, de lieu, de manière, de cause, de but. Ils sont souvent <strong>déplaçables et supprimables</strong> : <em>Le soir</em>, les marins débarquent <em>sur l'île</em>.</li>
      </ul>
      <h4>Attribut ou COD ?</h4>
      <p>« Il devient <em>un héros</em> » : après un verbe d'état, c'est un <strong>attribut</strong> (le héros, c'est lui). « Il rencontre <em>un héros</em> » : c'est un <strong>COD</strong> (ce sont deux personnes différentes).</p>
      <h4>Dans le groupe nominal</h4>
      <ul>
        <li><strong>Épithète</strong> : adjectif directement accroché au nom : une île <em>mystérieuse</em>.</li>
        <li><strong>Complément du nom</strong> : groupe introduit par une préposition : la grotte <em>du Cyclope</em>, une épée <em>en bronze</em>.</li>
      </ul>
      <h4>Les manipulations utiles</h4>
      <p>Pour identifier une fonction, on <strong>déplace</strong> (un CC bouge), on <strong>supprime</strong> (un CC disparaît sans rendre la phrase fausse, pas un COD en général), on <strong>remplace</strong> par un pronom (COD : le, la, les ; COI : lui, leur, en, y), on <strong>encadre</strong> avec « c'est... qui » pour le sujet.</p>
    `},
    {id: "conjugaison-temps-simples", title: "Le verbe : présent, imparfait, futur, passé simple", content: `
      <h4>Radical, terminaison, groupes</h4>
      <p>Un verbe conjugué a un <strong>radical</strong> (qui porte le sens) et une <strong>terminaison</strong> (qui indique le temps et la personne). À l'infinitif, on classe les verbes en trois groupes :</p>
      <ul>
        <li><strong>1er groupe</strong> : infinitif en <strong>-er</strong> (chanter), sauf aller.</li>
        <li><strong>2e groupe</strong> : infinitif en <strong>-ir</strong> et participe présent en <strong>-issant</strong> (finir, finissant).</li>
        <li><strong>3e groupe</strong> : tous les autres (prendre, voir, venir, partir, aller...).</li>
      </ul>
      <h4>Le présent de l'indicatif</h4>
      <ul>
        <li>1er groupe : -e, -es, -e, -ons, -ez, -ent (je chante).</li>
        <li>2e groupe : -is, -is, -it, -issons, -issez, -issent (nous finissons).</li>
        <li>3e groupe : souvent -s, -s, -t (ou -d), -ons, -ez, -ent : je prends, il prend.</li>
      </ul>
      <p>Verbes irréguliers à connaître : être (suis, es, est, sommes, êtes, sont), avoir (ai, as, a, avons, avez, ont), aller (vais, vas, va, allons, allez, vont), faire (fais, fais, fait, faisons, faites, font), dire (vous <strong>dites</strong>), pouvoir (peux, peut, peuvent), vouloir (veux, veut, veulent), voir (vois, voient), venir (viens, vient, viennent), prendre (prends, prend, prenons, prennent).</p>
      <p>Variations du radical au 1er groupe : nous mange<strong>ons</strong> (garder le e), nous commen<strong>ç</strong>ons, j'appe<strong>ll</strong>e, il ach<strong>è</strong>te, je pa<strong>ie</strong>.</p>
      <h4>L'imparfait</h4>
      <p>Terminaisons pour tous les verbes : <strong>-ais, -ais, -ait, -ions, -iez, -aient</strong>, ajoutées au radical de « nous » au présent : nous finiss-ons donne je finissais. Être : j'étais.</p>
      <h4>Le futur simple</h4>
      <p>Terminaisons : <strong>-rai, -ras, -ra, -rons, -rez, -ront</strong> : je chanterai, je finirai, je prendrai. Irréguliers : je serai, j'aurai, j'irai, je ferai, je pourrai, je voudrai, je verrai, je viendrai, je dirai.</p>
      <h4>Le passé simple</h4>
      <ul>
        <li>1er groupe : <strong>-ai, -as, -a, -âmes, -âtes, -èrent</strong> (il marcha, ils marchèrent).</li>
        <li>2e groupe et beaucoup de verbes du 3e : <strong>-is, -is, -it, -îmes, -îtes, -irent</strong> (il finit, il prit, il fit, il dit, il vit).</li>
        <li>Autres verbes du 3e groupe : <strong>-us, -us, -ut, -ûmes, -ûtes, -urent</strong> (il put, il voulut ; être : il fut ; avoir : il eut).</li>
        <li>Venir : je vins, il vint, ils vinrent. Aller : il alla.</li>
      </ul>
      <p>Piège : « il chanta » (passé simple, sans s) et « il chantait » (imparfait).</p>
      <h4>Les valeurs des temps</h4>
      <p>Il ne faut pas confondre le <strong>temps chronologique</strong> (passé, présent, futur : le moment où l'action se passe) et le <strong>temps verbal</strong> (le nom de la forme : imparfait, passé simple...).</p>
      <ul>
        <li><strong>Présent</strong> : d'énonciation (ce qui se passe au moment où l'on parle), de vérité générale (« La Terre tourne autour du Soleil »), d'habitude, de narration (pour rendre un récit passé plus vivant).</li>
        <li>Dans un récit au passé : le <strong>passé simple</strong> exprime les actions principales, brèves, qui font avancer l'histoire ; l'<strong>imparfait</strong> sert aux descriptions, aux habitudes, aux actions en cours (l'arrière-plan).</li>
      </ul>
      <p>Exemple : « La nuit <em>tombait</em> (arrière-plan) quand soudain le monstre <em>surgit</em> (action brève). »</p>
    `},
    {id: "conjugaison-temps-composes", title: "Temps composés, impératif et conditionnel", content: `
      <h4>Le principe des temps composés</h4>
      <p>Un temps composé est formé de deux mots : un <strong>auxiliaire</strong> (être ou avoir) conjugué + le <strong>participe passé</strong> du verbe.</p>
      <ul>
        <li>Participes passés : chanté (1er groupe), fini (2e groupe), pris, fait, dit, venu, allé, vu, pu, voulu, été, eu.</li>
        <li>Pour trouver la dernière lettre d'un participe, on le met au féminin : pris (prise), fait (faite), dit (dite).</li>
        <li>On utilise <strong>être</strong> avec les verbes de mouvement ou de changement d'état (aller, venir, partir, arriver, entrer, sortir, naître, mourir, tomber, rester...) et avec les verbes pronominaux (se lever). Avec la plupart des autres : <strong>avoir</strong>.</li>
      </ul>
      <h4>Le passé composé</h4>
      <p>Auxiliaire au <strong>présent</strong> + participe passé : j'<strong>ai chanté</strong>, elle <strong>est partie</strong>, nous <strong>avons pris</strong>. Il exprime une action passée et terminée, souvent dans un récit à la première personne ou dans un dialogue.</p>
      <h4>Le plus-que-parfait</h4>
      <p>Auxiliaire à l'<strong>imparfait</strong> + participe passé : j'<strong>avais chanté</strong>, ils <strong>étaient venus</strong>. Il exprime une action <strong>antérieure</strong> (qui s'est passée avant) à une autre action passée.</p>
      <p>Exemple : « Quand Ulysse arriva, Pénélope <em>avait attendu</em> vingt ans. »</p>
      <h4>Comment reconnaître le temps composé</h4>
      <p><strong>Méthode</strong> : on regarde le temps de l'auxiliaire. Auxiliaire au présent : passé composé ; à l'imparfait : plus-que-parfait.</p>
      <p>Piège : « il <em>est</em> blessé » peut être un état (être + adjectif) ; « il <em>est</em> parti » est un passé composé du verbe partir.</p>
      <h4>L'impératif présent</h4>
      <p>Il sert à donner un <strong>ordre</strong>, un conseil, une interdiction. Il n'a que <strong>trois personnes</strong> et <strong>pas de sujet</strong> exprimé.</p>
      <table><tr><th>chanter</th><th>finir</th><th>prendre</th><th>être</th><th>avoir</th><th>aller</th></tr>
      <tr><td>chante</td><td>finis</td><td>prends</td><td>sois</td><td>aie</td><td>va</td></tr>
      <tr><td>chantons</td><td>finissons</td><td>prenons</td><td>soyons</td><td>ayons</td><td>allons</td></tr>
      <tr><td>chantez</td><td>finissez</td><td>prenez</td><td>soyez</td><td>ayez</td><td>allez</td></tr></table>
      <p>Piège : au 1er groupe et pour aller, pas de <strong>s</strong> à la 2e personne du singulier : « Chante ! », « Va ! » (sauf devant en et y : « Vas-y ! », « Manges-en ! »). Faire : fais, faisons, faites. Dire : dis, disons, dites.</p>
      <h4>Le conditionnel présent</h4>
      <p>Formation : radical du <strong>futur</strong> + terminaisons de l'<strong>imparfait</strong> : <strong>-rais, -rais, -rait, -rions, -riez, -raient</strong>. Je chanterais, je finirais, je serais, j'aurais, j'irais, je ferais, je pourrais, je voudrais, je viendrais.</p>
      <p>Il exprime une action soumise à une condition (« Si j'avais un bateau, je <em>partirais</em> »), un souhait, une demande polie (« Je <em>voudrais</em> un livre »), une information incertaine.</p>
      <p><strong>Piège</strong> : futur « je chanterai » (sans s) et conditionnel « je chanterais » (avec s). Pour vérifier, on remplace « je » par « nous » : nous chanterons (futur), nous chanterions (conditionnel).</p>
    `},
    {id: "orthographe-accords", title: "Orthographe : accords et homophones", content: `
      <h4>Les accords dans le groupe nominal</h4>
      <p>Dans un GN, le <strong>déterminant</strong> et l'<strong>adjectif</strong> s'accordent en genre et en nombre avec le <strong>nom</strong> : c'est la <strong>chaîne d'accords</strong>. « Des vagues immenses et sombres. »</p>
      <ul>
        <li>Pluriel en général : <strong>-s</strong>. Noms en -au, -eau, -eu : <strong>-x</strong> (des bateaux, des jeux), sauf landaus, pneus, bleus.</li>
        <li>Noms en -al : <strong>-aux</strong> (un cheval, des chevaux), sauf bals, carnavals, festivals, chacals, récitals, régals.</li>
        <li>Sept noms en -ou prennent -x : bijoux, cailloux, choux, genoux, hiboux, joujoux, poux.</li>
        <li>Noms en -ail : -s en général (des détails), mais des travaux, des coraux, des vitraux, des émaux.</li>
        <li>Un nom terminé par s, x ou z ne change pas : un repas, des repas.</li>
        <li>Féminin des adjectifs : + e (grand, grande) ; doublement de consonne (cruel, cruelle) ; -eux devient -euse ; -if devient -ive ; -er devient -ère.</li>
      </ul>
      <h4>L'accord du verbe avec son sujet</h4>
      <p>Le verbe s'accorde avec son <strong>sujet</strong>. Pièges :</p>
      <ul>
        <li>Sujet éloigné ou séparé par un pronom : « Les marins le <em>regardent</em>. » (le sujet est les marins).</li>
        <li>Sujet inversé : « Au loin <em>apparaissent</em> les côtes. »</li>
        <li>Plusieurs sujets : verbe au pluriel : « Ulysse et ses compagnons <em>naviguent</em>. »</li>
        <li>« qui » : le verbe s'accorde avec l'antécédent : « C'est moi qui <em>suis</em> ».</li>
      </ul>
      <h4>L'accord du participe passé</h4>
      <ul>
        <li>Avec <strong>être</strong> : il s'accorde avec le <strong>sujet</strong>. « Elles sont parti<strong>es</strong>. »</li>
        <li>Avec <strong>avoir</strong> : il ne s'accorde <strong>jamais avec le sujet</strong>. « Elles ont mangé. »</li>
        <li>Avec avoir, il s'accorde avec le <strong>COD s'il est placé avant</strong> le verbe : « Ces pommes, je les ai mang<strong>ées</strong>. » « La lettre que j'ai écri<strong>te</strong>. »</li>
      </ul>
      <p><strong>Méthode</strong> : quel auxiliaire ? Si être : chercher le sujet. Si avoir : chercher un COD placé avant (le, la, les, l', que).</p>
      <h4>Les homophones grammaticaux</h4>
      <p>Ils se prononcent pareil mais ne s'écrivent pas pareil. On les distingue en <strong>remplaçant</strong> :</p>
      <ul>
        <li><strong>a</strong> (verbe avoir, remplaçable par « avait ») / <strong>à</strong> (préposition).</li>
        <li><strong>et</strong> (« et puis ») / <strong>est</strong> (« était »).</li>
        <li><strong>son</strong> (« mon ») / <strong>sont</strong> (« étaient »).</li>
        <li><strong>on</strong> (« il ») / <strong>ont</strong> (« avaient »).</li>
        <li><strong>ces</strong> (« ces choses-là ») / <strong>ses</strong> (« les siens ») / <strong>c'est</strong> (« cela est ») / <strong>s'est</strong> (devant un participe : il s'est levé).</li>
        <li><strong>ou</strong> (« ou bien ») / <strong>où</strong> (lieu, temps).</li>
        <li><strong>la</strong> / <strong>l'a</strong> (« l'avait ») / <strong>là</strong> (lieu, « ici »).</li>
        <li><strong>-é</strong> / <strong>-er</strong> : on remplace par « vendu » / « vendre » : Il va mang<strong>er</strong> (vendre). Il a mang<strong>é</strong> (vendu).</li>
      </ul>
      <h4>Les mots fréquents et la dictée</h4>
      <p>Il faut écrire sans erreur les mots invariables courants : toujours, jamais, beaucoup, longtemps, maintenant, pendant, depuis, parce que, quelquefois, souvent, trop, très, déjà, ensuite, aujourd'hui. Les rectifications orthographiques de 1990 sont acceptées (ognon ou oignon, il parait ou il paraît). En dictée, on se relit plusieurs fois : une relecture pour les accords du GN, une pour les verbes, une pour les homophones.</p>
    `},
    {id: "lexique", title: "Le lexique : formation et sens des mots", content: `
      <h4>La formation des mots</h4>
      <ul>
        <li>Un <strong>mot simple</strong> ne se décompose pas : terre, mer.</li>
        <li>Un <strong>mot dérivé</strong> est formé d'un <strong>radical</strong> + un <strong>préfixe</strong> (avant) et/ou un <strong>suffixe</strong> (après) : <strong>dé</strong>-terr-<strong>er</strong>, terr-<strong>ain</strong>, <strong>im</strong>-poss-<strong>ible</strong>.</li>
        <li>Un <strong>mot composé</strong> associe plusieurs mots : un arc-en-ciel, un portefeuille, une pomme de terre.</li>
        <li>Une <strong>famille de mots</strong> regroupe les mots formés sur le même radical : terre, terrain, terrestre, enterrer, souterrain, territoire.</li>
      </ul>
      <h4>Préfixes et suffixes utiles</h4>
      <table><tr><th>Préfixe / suffixe</th><th>Sens</th><th>Exemple</th></tr>
      <tr><td>in-, im-, il-, ir-, dé-, mé-</td><td>contraire</td><td>impossible, illisible, défaire, mécontent</td></tr>
      <tr><td>re-, ré-</td><td>de nouveau</td><td>refaire, réécrire</td></tr>
      <tr><td>pré-</td><td>avant</td><td>préhistoire</td></tr>
      <tr><td>-able, -ible</td><td>qu'on peut</td><td>lavable, visible</td></tr>
      <tr><td>-eur, -ier</td><td>celui qui fait</td><td>nageur, boulanger, pâtissier</td></tr>
      <tr><td>-ette, -on</td><td>petit</td><td>maisonnette, ourson</td></tr>
      <tr><td>-ment</td><td>adverbe de manière</td><td>lentement</td></tr></table>
      <h4>Le sens des mots</h4>
      <ul>
        <li><strong>Synonymes</strong> : mots de sens proche et de <strong>même classe</strong> : effrayé, terrifié, apeuré (adjectifs). Un synonyme d'un verbe est un verbe.</li>
        <li><strong>Antonymes</strong> : mots de sens contraire : courageux / lâche ; monter / descendre.</li>
        <li><strong>Polysémie</strong> : un mot <strong>polysémique</strong> a plusieurs sens selon le contexte : une <em>feuille</em> d'arbre, une <em>feuille</em> de papier. Le dictionnaire numérote les sens.</li>
        <li><strong>Sens propre / sens figuré</strong> : « un cœur qui bat » (propre) ; « un cœur de pierre » (figuré, une personne insensible).</li>
        <li><strong>Mot générique</strong> (englobant) : un instrument ; <strong>mots spécifiques</strong> : violon, flûte, tambour.</li>
      </ul>
      <h4>Étymologie</h4>
      <p>L'<strong>étymologie</strong> est l'origine d'un mot. Beaucoup de mots français viennent du <strong>latin</strong> ou du <strong>grec</strong>.</p>
      <ul>
        <li>Du grec : <strong>géo</strong> (terre), <strong>graphie</strong> (écrire), <strong>bio</strong> (vie), <strong>logie</strong> (étude), <strong>phone</strong> (son), <strong>hydro</strong> (eau), <strong>chrono</strong> (temps), <strong>tél</strong>é (loin).</li>
        <li>Du latin : <strong>aqua</strong> (eau : aquarium), <strong>terra</strong> (terre), <strong>monstrum</strong> (prodige, ce qu'on montre : monstre, montrer).</li>
        <li>Des mots viennent de la mythologie : « panique » (le dieu Pan), « titanesque » (les Titans), « écho » (la nymphe Écho), « labyrinthe ».</li>
      </ul>
      <p>Le sens des mots évolue : « travail » désignait autrefois une souffrance.</p>
      <h4>Comprendre un mot inconnu</h4>
      <ul>
        <li>S'aider du <strong>contexte</strong> (la phrase autour).</li>
        <li>Décomposer le mot (préfixe, radical, suffixe).</li>
        <li>Vérifier dans le <strong>dictionnaire</strong> : on y trouve la classe du mot (n. m., adj., v.), les sens, des exemples, parfois l'étymologie.</li>
      </ul>
      <h4>Les registres de langue</h4>
      <p><strong>Familier</strong> (bouquin, bagnole), <strong>courant</strong> (livre, voiture), <strong>soutenu</strong> (ouvrage, automobile). À l'écrit scolaire, on emploie le registre courant ou soutenu.</p>
    `},
    {id: "lire-ecrire", title: "Lire, comprendre et écrire", content: `
      <h4>Bien lire</h4>
      <ul>
        <li>En 6e, on vise une lecture <strong>fluide</strong> d'environ 130 mots par minute en respectant les groupes de mots, la ponctuation et les liaisons.</li>
        <li>Lire à voix haute un texte de 10 à 20 lignes en regardant son auditoire et en faisant entendre les émotions des personnages.</li>
        <li>Dans l'année, on lit au moins <strong>six œuvres complètes</strong> : trois étudiées en classe et au moins trois en lecture cursive (en autonomie).</li>
      </ul>
      <h4>Comprendre un texte</h4>
      <ul>
        <li>Repérer le <strong>genre</strong> : récit (roman, conte, mythe), poésie, théâtre.</li>
        <li>Identifier les <strong>personnages</strong>, le <strong>lieu</strong>, l'<strong>époque</strong>, le <strong>narrateur</strong> (celui qui raconte : personnage, en « je », ou extérieur, en « il »). Le narrateur n'est pas l'auteur !</li>
        <li>Distinguer l'<strong>explicite</strong> (dit clairement dans le texte) et l'<strong>implicite</strong> (ce qu'on doit déduire à partir d'indices).</li>
        <li>Suivre les <strong>reprises</strong> : un personnage peut être désigné par un pronom ou un autre GN (« Ulysse... le héros... le roi d'Ithaque... il »).</li>
        <li>Repérer les <strong>connecteurs</strong> logiques et temporels : mais, donc, car, d'abord, soudain, enfin.</li>
      </ul>
      <h4>Le schéma narratif</h4>
      <p><strong>Situation initiale</strong> (le cadre, au calme) ; <strong>élément perturbateur</strong> (ce qui lance l'histoire) ; <strong>péripéties</strong> (les aventures) ; <strong>élément de résolution</strong> ; <strong>situation finale</strong>.</p>
      <h4>Répondre à une question de lecture</h4>
      <ul>
        <li>Faire une phrase complète qui reprend les mots de la question.</li>
        <li><strong>Justifier</strong> avec un indice du texte : une citation entre guillemets, avec le numéro de ligne.</li>
        <li>Expliquer en quoi cet indice prouve la réponse.</li>
      </ul>
      <h4>Lire une image</h4>
      <p>Pour une image fixe (tableau, illustration, affiche) : identifier sa nature, son auteur, sa date ; décrire les plans (premier plan, arrière-plan), les couleurs, la lumière, ce qui attire le regard ; dire l'effet produit et le lien avec le texte.</p>
      <h4>Écrire un texte</h4>
      <ul>
        <li><strong>Avant</strong> : lire la consigne, souligner les mots importants (personne, temps, type de texte, longueur), chercher des idées au <strong>brouillon</strong>, faire un plan.</li>
        <li><strong>Pendant</strong> : faire des paragraphes, garder les mêmes temps (passé simple et imparfait pour un récit au passé), éviter les répétitions grâce aux pronoms et synonymes, ponctuer, présenter un dialogue avec guillemets et tirets.</li>
        <li><strong>Après</strong> : se relire pour vérifier le sens et la <strong>cohérence</strong>, puis l'orthographe (accords, conjugaison) ; améliorer avec les remarques du professeur et des camarades.</li>
      </ul>
      <h4>Écrits variés</h4>
      <p>En 6e, on écrit des récits (suite de texte, récit d'aventure, invention de monstre ou de mythe), des poèmes, de courts dialogues de théâtre, mais aussi des écrits pour réfléchir : <strong>résumer</strong> un texte (en reprenant l'essentiel avec ses propres mots, sans détails ni dialogues), donner un <strong>avis justifié</strong> sur un livre (« J'ai aimé ce roman parce que... »), expliquer une démarche.</p>
      <p>La copie doit être lisible, soignée et sans faute.</p>
    `},
    {id: "recits-origines", title: "Créer, recréer le monde : récits des origines", content: `
      <h4>Qu'est-ce qu'un récit des origines ?</h4>
      <p>Les hommes de toutes les civilisations ont inventé des récits pour expliquer l'<strong>origine du monde</strong>, des hommes, des animaux ou de phénomènes naturels. Ces récits, d'abord transmis <strong>oralement</strong>, ont ensuite été mis par écrit.</p>
      <ul>
        <li>Un <strong>mythe</strong> est un récit très ancien qui met en scène des dieux, des héros, des créatures extraordinaires, et qui cherche à expliquer le monde.</li>
        <li>Un <strong>texte fondateur</strong> est un texte qui a joué un rôle essentiel dans une civilisation ou une religion.</li>
        <li>Un récit est <strong>étiologique</strong> quand il explique l'origine de quelque chose (du grec <em>aitia</em>, la cause) : pourquoi le soleil traverse le ciel, pourquoi tel animal a des taches.</li>
      </ul>
      <h4>La Bible : la Genèse</h4>
      <p>La <strong>Bible</strong> est le texte sacré des juifs (la Bible hébraïque) et des chrétiens. Son premier livre, la <strong>Genèse</strong> (« naissance », « origine »), raconte que Dieu crée le monde en <strong>six jours</strong> par sa parole (« Que la lumière soit ») et se repose le <strong>septième</strong>. Il crée la lumière, le ciel, la terre et les mers, les plantes, les astres, les animaux, puis l'homme et la femme, <strong>Adam et Ève</strong>, placés dans le jardin d'Éden. Ils désobéissent en mangeant le fruit de l'arbre interdit et sont chassés. La Genèse raconte aussi le <strong>Déluge</strong> (Noé et son arche) et la <strong>tour de Babel</strong> (qui explique la diversité des langues). Le Coran, texte sacré des musulmans, évoque aussi la création et Adam.</p>
      <h4>Les mythes grecs</h4>
      <ul>
        <li>Au début est le <strong>Chaos</strong> ; puis naissent <strong>Gaïa</strong> (la Terre) et <strong>Ouranos</strong> (le Ciel), parents des <strong>Titans</strong>. Le Titan <strong>Cronos</strong> prend le pouvoir ; son fils <strong>Zeus</strong> le renverse et règne sur l'Olympe. Ce récit est raconté par le poète <strong>Hésiode</strong> dans la <em>Théogonie</em> (naissance des dieux).</li>
        <li><strong>Prométhée</strong> façonne les hommes avec de l'argile et leur donne le <strong>feu</strong> volé aux dieux ; Zeus le punit en l'enchaînant sur un rocher où un aigle lui dévore le foie.</li>
        <li><strong>Pandore</strong>, la première femme, ouvre la jarre (la « boîte ») qui libère les maux sur la Terre ; seule l'<strong>espérance</strong> reste au fond.</li>
        <li>Dans les <em>Métamorphoses</em>, le poète latin <strong>Ovide</strong> raconte la création, le déluge de <strong>Deucalion et Pyrrha</strong> qui repeuplent la Terre en jetant des pierres, et de nombreuses transformations (Arachné changée en araignée, Narcisse en fleur).</li>
      </ul>
      <h4>Des récits venus du monde entier</h4>
      <p>D'autres cultures ont leurs récits de création (Mésopotamie, Égypte, peuples d'Afrique, d'Amérique, d'Océanie). On les <strong>compare</strong> : beaucoup commencent par un vide ou des eaux, séparent le ciel et la terre, racontent un déluge.</p>
      <p>Les contes étiologiques modernes jouent avec cette tradition : dans les <em>Histoires comme ça</em> (1902), <strong>Rudyard Kipling</strong> explique avec humour comment l'éléphant a eu sa trompe ou comment le léopard a eu ses taches.</p>
      <h4>Les caractéristiques à retenir</h4>
      <ul>
        <li>Récit au passé, souvent avec des <strong>répétitions</strong> et des formules (héritage de l'oral).</li>
        <li>Présence du <strong>merveilleux</strong> et d'êtres surnaturels.</li>
        <li>Une explication : « c'est depuis ce jour que... ».</li>
      </ul>
      <p>En écriture, on peut inventer un récit étiologique : « Pourquoi la girafe a-t-elle un long cou ? ».</p>
    `},
    {id: "poesie", title: "Chanter et enchanter le monde : la poésie", content: `
      <h4>Le vocabulaire du poème</h4>
      <ul>
        <li>Un <strong>vers</strong> est une ligne du poème ; il commence souvent par une majuscule.</li>
        <li>Une <strong>strophe</strong> est un groupe de vers séparé par un blanc : <strong>distique</strong> (2 vers), <strong>tercet</strong> (3), <strong>quatrain</strong> (4).</li>
        <li>Les <strong>syllabes</strong> d'un vers se comptent : l'<strong>alexandrin</strong> a 12 syllabes, le <strong>décasyllabe</strong> 10, l'<strong>octosyllabe</strong> 8. Le e muet se prononce devant une consonne, mais pas devant une voyelle ni en fin de vers.</li>
        <li>Les <strong>rimes</strong> sont des sons répétés en fin de vers : <strong>suivies</strong> (AABB), <strong>croisées</strong> (ABAB), <strong>embrassées</strong> (ABBA).</li>
        <li>Le <strong>sonnet</strong> est un poème de 14 vers : deux quatrains puis deux tercets.</li>
      </ul>
      <h4>D'autres formes de poésie</h4>
      <ul>
        <li>Le <strong>vers libre</strong> : ni rime régulière ni nombre fixe de syllabes.</li>
        <li>Le <strong>poème en prose</strong> : écrit en paragraphes, mais avec des images et un rythme poétiques.</li>
        <li>Le <strong>calligramme</strong> : les mots dessinent ce dont parle le poème (Guillaume Apollinaire).</li>
        <li>Le <strong>haïku</strong> : petit poème japonais de trois vers qui saisit un instant de la nature.</li>
      </ul>
      <h4>Les images poétiques</h4>
      <p>Le poète « enchante » le monde : il le regarde autrement et invente des <strong>images</strong>.</p>
      <ul>
        <li><strong>Comparaison</strong> : rapproche deux éléments avec un <strong>outil de comparaison</strong> (comme, tel, pareil à, semblable à, ressembler) : « La lune est <em>comme</em> une pièce d'or. »</li>
        <li><strong>Métaphore</strong> : même rapprochement <strong>sans outil</strong> : « La lune, pièce d'or du ciel. »</li>
        <li><strong>Personnification</strong> : on donne à une chose ou un animal des caractéristiques humaines : « Le vent <em>chante</em> dans les arbres. »</li>
      </ul>
      <h4>Les sons et le rythme</h4>
      <ul>
        <li><strong>Allitération</strong> : répétition d'un même son de <strong>consonne</strong> (« Pour qui sont ces serpents qui sifflent sur vos têtes ? », Racine : le son s imite le sifflement).</li>
        <li><strong>Assonance</strong> : répétition d'un même son de <strong>voyelle</strong>.</li>
        <li><strong>Anaphore</strong> : répétition d'un mot en début de vers.</li>
      </ul>
      <p>Les sonorités imitent souvent ce dont parle le poème : c'est le pouvoir d'évocation des mots.</p>
      <h4>Quelques poètes</h4>
      <p>Victor Hugo, Paul Verlaine, Arthur Rimbaud, Guillaume Apollinaire, Jacques Prévert, Maurice Carême, Robert Desnos ; poètes francophones comme Léopold Sédar Senghor (Sénégal) ou Andrée Chedid. La poésie est d'abord faite pour être <strong>dite</strong> et entendue : on l'apprend et on la récite.</p>
      <h4>Méthode : étudier un poème</h4>
      <ul>
        <li>Lire le poème à voix haute ; repérer son thème (ce dont il parle).</li>
        <li>Observer la forme : strophes, vers, rimes.</li>
        <li>Relever les images et les sons, et dire quel <strong>effet</strong> ils produisent (émotion, surprise, musique).</li>
      </ul>
      <p>En écriture : inventer un poème à la manière d'un poète, avec des comparaisons et des métaphores.</p>
    `},
    {id: "theatre-ruses", title: "Se masquer, jouer, déjouer : ruses au théâtre", content: `
      <h4>Le vocabulaire du théâtre</h4>
      <p>Une pièce de théâtre est écrite pour être <strong>jouée</strong> devant un public, sur une scène.</p>
      <ul>
        <li>Elle est divisée en <strong>actes</strong>, eux-mêmes divisés en <strong>scènes</strong> (une nouvelle scène commence quand un personnage entre ou sort).</li>
        <li>Le texte est un <strong>dialogue</strong> fait de <strong>répliques</strong> ; une longue réplique est une <strong>tirade</strong> ; un personnage seul en scène qui parle fait un <strong>monologue</strong>.</li>
        <li>Un <strong>aparté</strong> est une réplique dite pour le public, que les autres personnages sont censés ne pas entendre.</li>
        <li>Les <strong>didascalies</strong> (souvent en italique) sont les indications de l'auteur : gestes, ton, décor, entrées et sorties.</li>
      </ul>
      <h4>La comédie et la ruse</h4>
      <p>Au théâtre, la <strong>ruse</strong> (le mensonge, le déguisement, la tromperie) fait avancer l'action et fait rire. Le rusé joue un rôle, il porte un masque : il y a un écart entre l'<strong>illusion</strong> qu'il crée et la <strong>vérité</strong>. Le spectateur, qui sait la vérité, s'amuse de voir le personnage trompé.</p>
      <p>Le <strong>quiproquo</strong> est un malentendu : un personnage prend une chose ou une personne pour une autre.</p>
      <h4>Molière (1622-1673)</h4>
      <p>Jean-Baptiste Poquelin, dit <strong>Molière</strong>, est un auteur, acteur et chef de troupe du XVII<sup>e</sup> siècle, sous le règne de <strong>Louis XIV</strong>. Il s'inspire de la <strong>farce</strong> (comédie populaire avec coups de bâton) et de la commedia dell'arte italienne.</p>
      <ul>
        <li><em>Les Fourberies de Scapin</em> (1671) : le valet rusé <strong>Scapin</strong> aide deux jeunes gens, Octave et Léandre, à obtenir de l'argent de leurs pères avares, Argante et <strong>Géronte</strong>, pour vivre avec celles qu'ils aiment. Dans une scène célèbre, il fait croire à Géronte que son fils est retenu sur une galère turque ; Géronte répète sans cesse « Que diable allait-il faire dans cette galère ? ». Dans la <strong>scène du sac</strong>, Scapin cache Géronte dans un sac et le bat en faisant croire à une attaque.</li>
        <li><em>Le Médecin malgré lui</em> (1666) : <strong>Martine</strong>, battue par son mari le bûcheron <strong>Sganarelle</strong>, se venge en faisant croire qu'il est un grand médecin qui n'avoue son talent que sous les coups de bâton.</li>
      </ul>
      <h4>Les formes du comique</h4>
      <ul>
        <li><strong>Comique de gestes</strong> : coups de bâton, chutes, poursuites.</li>
        <li><strong>Comique de mots</strong> : jeux de mots, jargon, faux latin.</li>
        <li><strong>Comique de répétition</strong> : une même réplique revient (la galère).</li>
        <li><strong>Comique de situation</strong> : le trompeur trompé, le quiproquo, le personnage caché.</li>
        <li><strong>Comique de caractère</strong> : un défaut exagéré (l'avarice de Géronte).</li>
      </ul>
      <h4>Mettre en voix et en scène</h4>
      <p>Lire du théâtre, c'est imaginer la représentation : le ton, les gestes, les déplacements, les costumes, le décor. On s'entraîne à <strong>jouer</strong> une scène en respectant les didascalies et en articulant.</p>
      <p>La ruse existe aussi dans les récits : <strong>Renart</strong>, le goupil du <em>Roman de Renart</em> (Moyen Âge), trompe sans cesse le loup Ysengrin.</p>
    `},
    {id: "aventure", title: "Partir à l'aventure ! Les récits d'aventures", content: `
      <h4>Qu'est-ce qu'un récit d'aventures ?</h4>
      <p>C'est un récit où un <strong>héros</strong> quitte son quotidien pour un <strong>voyage</strong> plein de dangers et d'inconnu : mers, îles, déserts, terres lointaines. L'aventure, c'est ce qui doit « advenir », ce qui arrive d'imprévu.</p>
      <ul>
        <li>Un <strong>élan</strong> de départ : la curiosité, un défi, un naufrage, une quête (trouver un trésor, rentrer chez soi).</li>
        <li>Des <strong>péripéties</strong> nombreuses : tempêtes, combats, pièges, rencontres.</li>
        <li>Un héros qui montre du <strong>courage</strong>, de l'ingéniosité, et qui se transforme au fil de l'histoire.</li>
        <li>Du <strong>suspense</strong> : le lecteur veut connaître la suite.</li>
      </ul>
      <h4>Un récit fondateur : l'Odyssée</h4>
      <p>L'<em>Odyssée</em> est une <strong>épopée</strong> attribuée au poète grec <strong>Homère</strong> (VIII<sup>e</sup> siècle avant J.-C.). Après la <strong>guerre de Troie</strong>, le héros <strong>Ulysse</strong>, roi d'<strong>Ithaque</strong>, met <strong>dix ans</strong> à rentrer chez lui, poursuivi par la colère du dieu de la mer <strong>Poséidon</strong> et protégé par la déesse <strong>Athéna</strong>. Il affronte le Cyclope Polyphème, la magicienne <strong>Circé</strong> qui change ses compagnons en porcs, le chant des <strong>Sirènes</strong> (il se fait attacher au mât), les monstres <strong>Charybde et Scylla</strong>, la nymphe <strong>Calypso</strong> qui le retient sept ans. De retour à Ithaque, déguisé en mendiant, il retrouve son fils <strong>Télémaque</strong> et sa femme fidèle <strong>Pénélope</strong>, et chasse les prétendants. Ulysse est un héros <strong>rusé</strong> (le cheval de Troie, c'est son idée).</p>
      <h4>Des romans d'aventures</h4>
      <ul>
        <li><em>Robinson Crusoé</em> (1719), de Daniel <strong>Defoe</strong> : un naufragé survit seul sur une île déserte pendant des années ; il y rencontre Vendredi.</li>
        <li><em>L'Île au trésor</em> (1883), de Robert Louis <strong>Stevenson</strong> : le jeune <strong>Jim Hawkins</strong> part à la recherche du trésor du capitaine Flint, face au pirate <strong>Long John Silver</strong>.</li>
        <li><em>Le Tour du monde en quatre-vingts jours</em> (1872), de Jules <strong>Verne</strong> : <strong>Phileas Fogg</strong> et son domestique Passepartout parient de faire le tour du monde en 80 jours.</li>
        <li><em>Vingt mille lieues sous les mers</em> (1870), de Jules Verne : à bord du sous-marin <em>Nautilus</em> du <strong>capitaine Nemo</strong>.</li>
      </ul>
      <h4>Les outils pour analyser le récit</h4>
      <ul>
        <li>Le <strong>schéma narratif</strong> : situation initiale, élément perturbateur, péripéties, élément de résolution, situation finale.</li>
        <li>Le <strong>narrateur</strong> : interne (« je », souvent le héros raconte lui-même, comme Jim Hawkins) ou externe (« il »).</li>
        <li>Les <strong>temps</strong> : passé simple pour les actions, imparfait pour les descriptions.</li>
        <li>Les <strong>adjuvants</strong> (qui aident le héros) et les <strong>opposants</strong> (qui l'empêchent de réussir).</li>
        <li>Le <strong>suspense</strong> : fin de chapitre qui coupe l'action, phrases courtes, mots comme « soudain ».</li>
      </ul>
      <h4>En écriture</h4>
      <p>On peut raconter une aventure personnelle ou inventer une péripétie : présenter le lieu et le danger, faire agir le héros, utiliser des connecteurs de temps (soudain, alors, tout à coup), mêler action et description, et finir par un rebondissement.</p>
    `},
    {id: "monstres", title: "Rencontrer des monstres : l'autre et soi", content: `
      <h4>Qu'est-ce qu'un monstre ?</h4>
      <p>Le mot vient du latin <em>monstrum</em> : un prodige, un signe qu'on montre. Un monstre est une créature hors norme : par sa <strong>taille</strong> (géant, ogre), son <strong>corps</strong> mélangé (moitié homme, moitié animal), sa <strong>force</strong>, sa <strong>cruauté</strong>. Mais certains monstres ont une <strong>part d'humanité</strong> : ils souffrent, ils aiment, ils sont rejetés. Cette entrée remplace l'ancienne entrée « le monstre, aux limites de l'humain ».</p>
      <h4>Les monstres de la mythologie</h4>
      <ul>
        <li>Le <strong>Cyclope Polyphème</strong> (<em>Odyssée</em>, chant IX) : géant à un seul œil, fils de Poséidon, il enferme Ulysse et ses compagnons dans sa grotte et en dévore plusieurs. Ulysse lui dit s'appeler « <strong>Personne</strong> », l'enivre, puis l'aveugle avec un pieu. Quand les autres Cyclopes demandent qui l'attaque, il répond « Personne ». Les Grecs s'échappent accrochés sous le ventre des moutons.</li>
        <li>Le <strong>Minotaure</strong> : corps d'homme et tête de taureau, enfermé par le roi <strong>Minos</strong> de Crète dans le <strong>labyrinthe</strong> construit par <strong>Dédale</strong>. Il dévore des jeunes Athéniens. <strong>Thésée</strong> le tue et retrouve la sortie grâce au fil d'<strong>Ariane</strong>.</li>
        <li><strong>Méduse</strong>, une Gorgone aux cheveux de serpents, change en pierre ceux qui la regardent. <strong>Persée</strong> la décapite en regardant son reflet dans son bouclier.</li>
        <li>L'<strong>Hydre de Lerne</strong>, serpent dont les têtes repoussent, vaincue par <strong>Héraclès</strong> (Hercule) lors de ses douze travaux.</li>
      </ul>
      <h4>Les monstres des contes</h4>
      <ul>
        <li>L'<strong>ogre</strong> du <em>Petit Poucet</em> (Charles <strong>Perrault</strong>, <em>Contes</em>, 1697), que le petit héros trompe en lui volant ses bottes de sept lieues.</li>
        <li><strong>La Barbe bleue</strong> (Perrault) : un homme au visage effrayant qui cache un terrible secret.</li>
        <li><em>La Belle et la Bête</em> (version de Madame <strong>Leprince de Beaumont</strong>, 1757) : la Bête est monstrueuse à l'extérieur mais bonne à l'intérieur ; l'amour de la Belle la délivre et elle redevient un prince.</li>
      </ul>
      <h4>La visée éducative du conte</h4>
      <p>Les contes ont souvent une <strong>morale</strong> : Perrault ajoute à la fin une « moralité » en vers. <em>La Belle et la Bête</em> apprend qu'il ne faut pas juger sur l'<strong>apparence</strong>. Le monstre sert à faire peur, mais aussi à faire réfléchir le lecteur sur ses propres peurs et sur la différence.</p>
      <h4>Expérience de l'autre, expérience de soi</h4>
      <ul>
        <li>Le monstre est l'<strong>autre</strong>, le différent, celui qui fait peur ; le héros prouve sa valeur en l'affrontant.</li>
        <li>Mais le monstre peut aussi être <strong>victime</strong> : dans <em>Frankenstein</em> (1818) de Mary <strong>Shelley</strong>, la créature fabriquée par le savant devient violente parce qu'elle est rejetée par tous.</li>
        <li>Les humains peuvent eux-mêmes se conduire en monstres (cruauté, cupidité).</li>
      </ul>
      <h4>Décrire et inventer un monstre</h4>
      <p>Pour une description : utiliser des <strong>adjectifs</strong> précis (gigantesque, difforme, hideux, terrifiant), des <strong>comparaisons</strong> (« des yeux rouges comme des braises »), suivre un ordre (de la tête aux pieds), et montrer la <strong>réaction</strong> de ceux qui le voient. On peut aussi révéler la part d'humanité de son monstre : ce qu'il ressent, pourquoi il est seul.</p>
    `}
  ],
  periods: [
    {"id":"p1","label":"Chapitre 1 : Classes de mots, lire et écrire","dates":"Sep","themeIds":["classes-mots","lire-ecrire"]},
    {"id":"p2","label":"Chapitre 2 : Récits des origines","dates":"Sep–Oct","themeIds":["recits-origines"]},
    {"id":"p3","label":"Chapitre 3 : Les temps simples","dates":"Oct–Nov","themeIds":["conjugaison-temps-simples"]},
    {"id":"p4","label":"Chapitre 4 : Rencontrer des monstres","dates":"Nov–Déc","themeIds":["monstres"]},
    {"id":"p5","label":"Chapitre 5 : La phrase et les fonctions","dates":"Déc–Jan","themeIds":["phrase-fonctions"]},
    {"id":"p6","label":"Chapitre 6 : Poésie et lexique","dates":"Jan–Fév","themeIds":["poesie","lexique"]},
    {"id":"p7","label":"Chapitre 7 : Théâtre et temps composés","dates":"Mars","themeIds":["theatre-ruses","conjugaison-temps-composes"]},
    {"id":"p8","label":"Chapitre 8 : Partir à l'aventure","dates":"Avr–Mai","themeIds":["aventure"]},
    {"id":"p9","label":"Chapitre 9 : Orthographe et accords","dates":"Mai–Juin","themeIds":["orthographe-accords"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["classes-mots","phrase-fonctions","conjugaison-temps-simples","conjugaison-temps-composes","orthographe-accords","lexique","lire-ecrire","recits-origines","poesie","theatre-ruses","aventure","monstres"]}
  ]
};
