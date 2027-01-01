// Français CM2 (programme : BO n°16 du 17 avril 2025)
COURS["francais"] = {
  label: "Français CM2",
  shortLabel: "Français",
  icon: "✍️",
  level: "CM2",
  color: "francais",
  cardClass: "francais",
  themeClass: "francais-theme",
  badgeClass: "badge-cm2-f",
  desc: "Grammaire · Conjugaison · Orthographe et vocabulaire · Littérature · Écriture",
  themes: [
    {id: "phrases", title: "Types et formes de phrases", content: `
<h4>Reconnaître une phrase</h4>
<p>Une <strong>phrase</strong> est une suite de mots qui a un sens. À l'écrit, elle commence par une majuscule et se termine par un point (. ? ! …). Une <strong>phrase verbale</strong> contient au moins un verbe conjugué. Une <strong>phrase non verbale</strong> n'en contient pas : <em>Quel orage !</em></p>
<h4>Les trois types de phrases</h4>
<p>Le type dépend de ce que l'on veut faire en parlant.</p>
<table><tr><th>Type</th><th>À quoi il sert</th><th>Exemple</th></tr>
<tr><td>Déclaratif</td><td>donner une information, raconter</td><td>Le bateau quitte le port.</td></tr>
<tr><td>Interrogatif</td><td>poser une question</td><td>Le bateau quitte-t-il le port ?</td></tr>
<tr><td>Impératif</td><td>donner un ordre, un conseil, une consigne</td><td>Quittez le port avant la nuit.</td></tr></table>
<p>Dans une phrase impérative, le verbe est souvent à l'impératif et son sujet n'est pas écrit. On peut aussi donner une consigne avec l'infinitif : <em>Mélanger la farine et le sucre.</em></p>
<h4>Trois façons de poser une question</h4>
<ul><li>Avec l'intonation (à l'oral, familier) : <em>Tu viens demain ?</em></li>
<li>Avec « est-ce que » (courant) : <em>Est-ce que tu viens demain ?</em></li>
<li>En inversant le sujet (soutenu) : <em>Viens-tu demain ?</em></li></ul>
<p>On ajoute un <strong>-t-</strong> entre deux voyelles : <em>Mange-t-elle ?</em> Une <strong>question fermée</strong> attend oui ou non. Une <strong>question ouverte</strong> commence par un mot interrogatif : qui, que, où, quand, comment, pourquoi, combien, quel.</p>
<p>Quand le sujet est un <strong>groupe nominal</strong>, on le garde devant le verbe et on ajoute un pronom après : <em>La voisine reviendra-<strong>t-elle</strong> demain ?</em> À un temps composé, le pronom se place juste après l'<strong>auxiliaire</strong> : <em>Le train est-<strong>il</strong> parti ? Tes amis ont-<strong>ils</strong> mangé ?</em></p><p>Après certains mots interrogatifs, le groupe nominal peut passer après le verbe : <em>Où dort <strong>le chien</strong> ? Quand est arrivée <strong>la lettre</strong> ?</em> C'est un sujet inversé : le verbe s'accorde avec lui.</p>
<h4>Les formes de phrases</h4>
<p>La forme s'ajoute au type.</p>
<ul><li>La <strong>forme négative</strong> s'oppose à la forme affirmative. La négation a deux mots : ne… pas, ne… plus, ne… jamais, ne… rien, ne… personne.</li>
<li>La <strong>forme exclamative</strong> exprime une émotion forte : joie, surprise, colère. Elle se termine par un point d'exclamation : <em>Comme ce château est grand !</em></li></ul>
<div class="exemple">La même idée, transformée :<br>Déclarative affirmative : Tu fermes la porte.<br>Déclarative négative : Tu ne fermes pas la porte.<br>Interrogative : Fermes-tu la porte ?<br>Impérative : Ferme la porte.<br>Impérative négative : Ne ferme pas la porte.<br>Déclarative exclamative : Tu fermes enfin la porte !</div>
<h4>La place de la négation</h4>
<ul><li>À un temps simple, elle entoure le verbe : <em>Il <strong>ne</strong> court <strong>plus</strong>.</em></li>
<li>À un temps composé, elle entoure l'auxiliaire : <em>Il <strong>n'</strong>a <strong>jamais</strong> couru.</em></li>
<li>Devant une voyelle ou un h muet, « ne » devient « n' ».</li></ul>
<div class="regle">🔑 Pièges fréquents :<br>1. À l'écrit, n'oublie jamais le « ne » : <em>Je <strong>ne</strong> sais pas</em>.<br>2. Après « on », le n' ne s'entend pas : <em>On <strong>n'</strong>a pas fini</em>. Remplace « on » par « il » pour vérifier : <em>Il n'a pas fini</em>.<br>3. L'exclamation est une forme, pas un type. Une phrase peut être impérative et exclamative : <em>Cours plus vite !</em></div>
<h4>L'effet dans un texte</h4>
<p>Les questions font réfléchir ou créent du suspense. Les exclamations montrent les sentiments d'un personnage. Les phrases impératives donnent du rythme à un dialogue ou guident le lecteur d'une recette.</p>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Donner le type et la forme d'une phrase.</li><li>Transformer une phrase d'un type ou d'une forme à l'autre.</li><li>Placer la négation à un temps simple et à un temps composé.</li></ul>`},
    {id: "groupes-phrase", title: "Groupes de la phrase simple", content: `
<h4>Les grands groupes</h4>
<p>Une phrase simple se découpe en groupes de mots. Chaque groupe a un rôle, appelé <strong>fonction</strong>.</p>
<ul><li>Le <strong>groupe sujet</strong> (GS) : de qui ou de quoi on parle.</li>
<li>Le <strong>groupe verbal</strong> (GV) : ce que l'on dit du sujet. Il contient le verbe et ses compléments.</li>
<li>Le <strong>groupe circonstanciel</strong> (complément circonstanciel, CC) : où, quand, pourquoi cela se passe. Il est souvent facultatif.</li></ul>
<div class="exemple"><strong>Ce matin,</strong> (CC de temps) <strong>les pompiers</strong> (groupe sujet) <strong>éteignent un incendie</strong> (groupe verbal) <strong>dans la forêt</strong> (CC de lieu).</div>
<h4>Trouver le verbe</h4>
<p>Le verbe change quand on change le temps ou la personne. Il est entouré par la négation : <em>Les pompiers <strong>n'</strong>éteignent <strong>pas</strong> un incendie.</em></p>
<h4>Trouver le sujet</h4>
<p>On l'encadre avec <strong>« C'est… qui »</strong> ou « Ce sont… qui » : <em>Ce sont les pompiers qui éteignent un incendie.</em> Le sujet commande l'accord du verbe. Il peut être :</p>
<ul><li>un groupe nominal : <em><strong>Le vieux phare</strong> brille.</em></li>
<li>un nom propre : <em><strong>Paris</strong> s'éveille.</em></li>
<li>un pronom : <em><strong>Nous</strong> partons.</em></li>
<li>plusieurs noms : <em><strong>Le chien et le chat</strong> dorment.</em></li></ul>
<p>Le <strong>sujet inversé</strong> est placé après le verbe : <em>Au loin brille <strong>un phare</strong>. Où vont <strong>ces enfants</strong> ?</em> « C'est un phare qui brille » : « un phare » est bien le sujet.</p>
<h4>Les compléments circonstanciels</h4>
<table><tr><th>CC</th><th>Question</th><th>Exemple</th></tr>
<tr><td>de temps</td><td>quand ? depuis quand ? combien de temps ?</td><td>Il neige <strong>depuis hier</strong>.</td></tr>
<tr><td>de lieu</td><td>où ? d'où ? par où ?</td><td>Il neige <strong>sur les sommets</strong>.</td></tr>
<tr><td>de cause</td><td>pourquoi ? à cause de quoi ?</td><td>La route est fermée <strong>à cause de la neige</strong>.</td></tr></table>
<p>Un CC peut être un groupe avec préposition (<em>dans la cour</em>), un groupe nominal (<em>la nuit</em>) ou un adverbe (<em>ici, demain</em>).</p>
<h4>Les manipulations pour analyser</h4>
<ul><li><strong>Supprimer</strong> (effacement) : si la phrase reste correcte, c'est souvent un CC.</li>
<li><strong>Déplacer</strong> : un CC peut souvent passer au début de la phrase.</li>
<li><strong>Remplacer</strong> (substitution) : un sujet se remplace par il, elle, ils, elles.</li>
<li><strong>Encadrer</strong> : « C'est… qui » pour le sujet, « ne… pas » pour le verbe.</li>
<li><strong>Ajouter</strong> (addition) : on enrichit la phrase avec un nouveau groupe.</li></ul>
<div class="exemple">Analyse : « À midi, le facteur apporte un colis. »<br>Verbe : apporte (le facteur <em>n'</em>apporte <em>pas</em>).<br>Sujet : le facteur (<em>c'est</em> le facteur <em>qui</em> apporte).<br>« À midi » se déplace et se supprime : CC de temps.<br>« un colis » ne se supprime pas bien et ne se déplace pas : complément d'objet, dans le groupe verbal.</div>
<div class="regle">🔑 Piège : la même suite de mots peut avoir deux fonctions. <em><strong>La nuit</strong> tombe</em> (sujet) mais <em>Il travaille <strong>la nuit</strong></em> (CC de temps). Fais toujours les tests.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Repérer le verbe, le sujet (même inversé) et les groupes circonstanciels.</li><li>Distinguer les CC de temps, de lieu et de cause.</li><li>Utiliser les cinq manipulations.</li></ul>`},
    {id: "objet-attribut", title: "COD, COI et attribut du sujet", content: `
<h4>Le complément d'objet</h4>
<p>Le <strong>complément d'objet</strong> (CO) complète le verbe. Il fait partie du groupe verbal. En général, on ne peut ni le supprimer ni le déplacer. On peut le remplacer par un pronom.</p>
<h4>COD ou COI ?</h4>
<table><tr><th></th><th>COD</th><th>COI</th></tr>
<tr><td>Nom complet</td><td>complément d'objet direct</td><td>complément d'objet indirect</td></tr>
<tr><td>Construction</td><td>directement après le verbe, sans préposition</td><td>avec une préposition, surtout à ou de</td></tr>
<tr><td>Question</td><td>qui ? quoi ?</td><td>à qui ? à quoi ? de qui ? de quoi ?</td></tr>
<tr><td>Pronoms</td><td>le, la, l', les</td><td>lui, leur, en, y</td></tr>
<tr><td>Exemple</td><td>Elle range <strong>ses livres</strong>. Elle <strong>les</strong> range.</td><td>Elle parle <strong>à sa voisine</strong>. Elle <strong>lui</strong> parle.</td></tr></table>
<p>Un verbe peut avoir les deux : <em>Il offre <strong>un bouquet</strong> (COD) <strong>à sa tante</strong> (COI).</em></p>
<div class="regle">🔑 Attention : <strong>au</strong> = à + le, <strong>aux</strong> = à + les, <strong>du</strong> = de + le, <strong>des</strong> = de + les. Dans « Il joue au ballon », la préposition « à » est cachée dans « au » : c'est un COI. Mais dans « Il mange du pain », « du » est un simple déterminant : « du pain » est un COD (il mange quoi ?).</div>
<h4>L'attribut du sujet</h4>
<p>L'<strong>attribut du sujet</strong> dit comment est le sujet ou qui il est. Il est relié au sujet par un <strong>verbe d'état</strong> : être, paraître, sembler, devenir, rester, demeurer, avoir l'air.</p>
<div class="exemple">La mer est <strong>calme</strong>. (adjectif)<br>Son frère deviendra <strong>menuisier</strong>. (nom)<br>Cette tour reste <strong>le plus haut bâtiment</strong>. (groupe nominal)</div>
<p>L'attribut <strong>s'accorde avec le sujet</strong> quand c'est un adjectif : <em>Les vagues semblent <strong>hautes</strong>.</em></p>
<h4>Attribut ou COD ?</h4>
<table><tr><th>COD</th><th>Attribut du sujet</th></tr>
<tr><td>Après un verbe d'action</td><td>Après un verbe d'état</td></tr>
<tr><td>Désigne autre chose que le sujet</td><td>Désigne ou décrit le sujet lui-même</td></tr>
<tr><td>Ne peut pas être un adjectif seul</td><td>Peut être un adjectif</td></tr></table>
<div class="exemple">« La fillette rencontre <strong>une danseuse</strong>. » Deux personnes : COD.<br>« La fillette devient <strong>une danseuse</strong>. » Une seule personne, verbe d'état : attribut.</div>
<h4>Méthode pas à pas</h4>
<ul><li>1. Je trouve le verbe et le sujet.</li>
<li>2. Le verbe est-il un verbe d'état ? Si le groupe décrit le sujet, c'est un attribut.</li>
<li>3. Sinon, je cherche une préposition (à, de) après le verbe. Sans préposition : COD. Avec préposition : COI.</li>
<li>4. Je vérifie en remplaçant par un pronom.</li></ul>
<div class="exemple">« Le guide raconte une légende aux visiteurs. »<br>Il raconte quoi ? Une légende : COD (il <em>la</em> raconte).<br>Il raconte à qui ? Aux visiteurs : COI (il <em>leur</em> raconte une légende).</div>
<h4>Piège : COI ou complément circonstanciel ?</h4>
<p><em>Je pense <strong>à mon voyage</strong></em> : impossible de supprimer sans changer le sens du verbe, c'est un COI. <em>Je dors <strong>à la maison</strong></em> : je peux supprimer et la question est « où ? », c'est un CC de lieu.</p>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Distinguer COD et COI.</li><li>Distinguer COD et attribut du sujet.</li><li>Remplacer un complément d'objet par le bon pronom.</li><li>Accorder un attribut avec le sujet.</li></ul>`},
    {id: "classes-mots", title: "Classes de mots", content: `
<h4>Nature et fonction</h4>
<p>La <strong>nature</strong> (ou classe grammaticale) est la carte d'identité du mot. On la trouve dans le dictionnaire. La <strong>fonction</strong> est le rôle du mot ou du groupe dans une phrase précise. Elle change d'une phrase à l'autre.</p>
<div class="exemple">« <strong>Le voilier</strong> avance. » et « J'admire <strong>le voilier</strong>. »<br>Nature : un groupe nominal dans les deux cas.<br>Fonction : sujet dans la première phrase, COD dans la seconde.</div>
<p>Un <strong>groupe</strong> aussi a une nature. C'est son premier mot ou son mot principal qui la donne :</p>
<table><tr><th>Nature du groupe</th><th>Exemple</th><th>Fonctions possibles</th></tr>
<tr><td>groupe nominal</td><td>le voilier blanc</td><td>sujet, COD, attribut, CC</td></tr>
<tr><td>groupe nominal prépositionnel (commence par une préposition)</td><td>dans le port, à sa voisine, de bois</td><td>CC, COI, complément du nom</td></tr></table>
<p>Un mot seul peut remplir une fonction : un pronom peut être sujet, un adverbe peut être CC, un adjectif peut être épithète ou attribut.</p>
<h4>Les classes variables</h4>
<table><tr><th>Classe</th><th>Rôle</th><th>Exemples</th></tr>
<tr><td>Nom commun, nom propre</td><td>désigne un être, une chose, une idée, un lieu</td><td>rivière, courage, Lyon</td></tr>
<tr><td>Déterminant</td><td>se place devant le nom</td><td>le, un, mon, cette</td></tr>
<tr><td>Adjectif</td><td>précise le nom</td><td>vif, légère, rouges</td></tr>
<tr><td>Pronom</td><td>remplace un nom ou désigne une personne</td><td>je, elle, les, lui</td></tr>
<tr><td>Verbe</td><td>exprime une action ou un état</td><td>courir, devenir</td></tr></table>
<h4>Les déterminants à connaître</h4>
<ul><li>Articles définis : le, la, l', les (et au, aux, du, des quand ils sont contractés).</li>
<li>Articles indéfinis : un, une, des.</li>
<li>Déterminants possessifs : mon, ton, son, ma, ta, sa, mes, tes, ses, notre, votre, leur, nos, vos, leurs.</li>
<li>Déterminants démonstratifs : ce, cet, cette, ces.</li></ul>
<h4>Les classes invariables</h4>
<p>Ces mots ne changent jamais d'orthographe.</p>
<table><tr><th>Classe</th><th>Rôle</th><th>Exemples</th></tr>
<tr><td>Adverbe</td><td>modifie un verbe, un adjectif ou un autre adverbe</td><td>hier, très, doucement, souvent, ici</td></tr>
<tr><td>Préposition</td><td>introduit un groupe de mots</td><td>à, de, dans, par, pour, en, vers, avec, sans, sous, sur, chez</td></tr>
<tr><td>Conjonction de coordination</td><td>relie deux mots, groupes ou phrases de même niveau</td><td>mais, ou, et, donc, or, ni, car</td></tr>
<tr><td>Conjonction de subordination</td><td>relie une partie de phrase à une autre dont elle dépend</td><td>que, quand, lorsque, si, comme, puisque, parce que</td></tr></table>
<div class="exemple">« Le chat dort <strong>sur</strong> le mur <strong>et</strong> ronronne <strong>quand</strong> le soleil brille. »<br>sur : préposition. et : conjonction de coordination. quand : conjonction de subordination.</div>
<h4>Distinguer préposition et conjonction de subordination</h4>
<p>Après une préposition, on trouve un nom, un pronom ou un infinitif : <em>pour <strong>toi</strong>, sans <strong>parler</strong></em>. Après une conjonction de subordination, on trouve un sujet et un verbe conjugué : <em>parce qu'<strong>il pleut</strong></em>.</p>
<div class="regle">🔑 Pièges fréquents :<br>1. <strong>le, la, les</strong> sont des articles devant un nom (<em>les fleurs</em>), mais des pronoms devant un verbe (<em>je les cueille</em>).<br>2. <strong>leur</strong> devant un nom est un déterminant (<em>leurs vélos</em>). Devant un verbe, c'est un pronom invariable (<em>je leur parle</em>).<br>3. Un même mot peut changer de classe : <em>le <strong>rire</strong></em> (nom), <em>il aime <strong>rire</strong></em> (verbe).</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Donner la classe d'un mot dans une phrase.</li><li>Ne pas confondre nature et fonction.</li><li>Reconnaître les prépositions, les conjonctions et les adverbes fréquents.</li></ul>`},
    {id: "pronoms", title: "Pronoms personnels", content: `
<h4>À quoi sert un pronom ?</h4>
<p>Un <strong>pronom personnel</strong> désigne la personne qui parle (je, nous), celle à qui on parle (tu, vous) ou celle dont on parle (il, elle, ils, elles). À la troisième personne, il remplace un groupe nominal et évite une <strong>répétition</strong>.</p>
<div class="exemple">L'exploratrice ouvre la carte. <strong>Elle la</strong> pose sur le rocher.<br>Elle = l'exploratrice (sujet). la = la carte (COD).</div>
<h4>Les formes selon la fonction</h4>
<table><tr><th>Personne</th><th>Sujet</th><th>COD</th><th>COI</th></tr>
<tr><td>1re du singulier</td><td>je</td><td>me, moi</td><td>me, moi</td></tr>
<tr><td>2e du singulier</td><td>tu</td><td>te, toi</td><td>te, toi</td></tr>
<tr><td>3e du singulier</td><td>il, elle, on</td><td>le, la, l', se</td><td>lui, se</td></tr>
<tr><td>1re du pluriel</td><td>nous</td><td>nous</td><td>nous</td></tr>
<tr><td>2e du pluriel</td><td>vous</td><td>vous</td><td>vous</td></tr>
<tr><td>3e du pluriel</td><td>ils, elles</td><td>les, se</td><td>leur, se</td></tr></table>
<p><strong>En</strong> et <strong>y</strong> remplacent des groupes introduits par de et à : <em>Il parle de son voyage : il <strong>en</strong> parle. Elle pense à la fête : elle <strong>y</strong> pense.</em></p>
<h4>La place du pronom complément</h4>
<ul><li>Le plus souvent, il est placé <strong>avant le verbe</strong> : <em>Je <strong>la</strong> regarde.</em></li>
<li>À un temps composé, il est avant l'auxiliaire : <em>Je <strong>l'</strong>ai regardée.</em></li>
<li>Dans un ordre affirmatif, il est après le verbe, avec un trait d'union : <em>Regarde-<strong>la</strong> ! Parle-<strong>lui</strong> !</em></li></ul>
<h4>Remplacer un groupe par un pronom</h4>
<ul><li>1. Je cherche la fonction du groupe : sujet, COD ou COI.</li>
<li>2. Je cherche son genre et son nombre.</li>
<li>3. Je choisis le pronom et je le place bien.</li></ul>
<div class="exemple">« Le capitaine écrit <strong>à ses marins</strong>. » COI, pluriel : Le capitaine <strong>leur</strong> écrit.<br>« Le capitaine écrit <strong>la lettre</strong>. » COD, féminin singulier : Le capitaine <strong>l'</strong>écrit.<br>« <strong>Ma cousine et moi</strong> partons. » Sujet : <strong>Nous</strong> partons.</div>
<h4>Savoir qui est désigné</h4>
<p>Quand tu lis, demande-toi toujours quel nom le pronom remplace. Regarde le genre, le nombre et le sens.</p>
<div class="exemple">« Le renard guettait les poules. <strong>Elles</strong> ne <strong>le</strong> voyaient pas. » Elles = les poules. le = le renard.</div>
<p>Quand tu écris, vérifie que ton lecteur ne peut pas se tromper. « Le boulanger parle au facteur. Il est content. » Qui est content ? Il vaut mieux répéter le nom ou utiliser un autre mot.</p>
<div class="regle">🔑 Pièges fréquents :<br>1. « leur » pronom ne prend jamais de s : <em>je <strong>leur</strong> donne</em>.<br>2. Le verbe s'accorde avec le sujet, pas avec le pronom complément : <em>Je les <strong>regarde</strong></em>, <em>Il nous <strong>parle</strong></em>.<br>3. Le verbe s'écrit à la 3e personne du singulier avec « on » : <em>On <strong>part</strong></em>.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Reconnaître un pronom personnel sujet et un pronom complément.</li><li>Dire quel groupe il remplace.</li><li>Remplacer un groupe nominal par le bon pronom, à la bonne place.</li></ul>`},
    {id: "groupe-nominal", title: "Groupe nominal et accords", content: `
<h4>Le nom noyau</h4>
<p>Le <strong>groupe nominal</strong> (GN) est organisé autour d'un nom, le <strong>nom noyau</strong>. Le GN minimal est formé d'un déterminant et d'un nom : <em>une maison</em>. Un nom propre peut être seul : <em>Marseille</em>.</p>
<h4>Les expansions du nom</h4>
<p>On enrichit le nom avec des <strong>expansions</strong>. Elles sont facultatives et donnent des précisions.</p>
<ul><li>L'<strong>épithète</strong> est un adjectif placé juste à côté du nom : <em>une <strong>petite</strong> maison <strong>blanche</strong></em>.</li>
<li>Le <strong>complément du nom</strong> est un <strong>groupe nominal prépositionnel</strong> : il est introduit par une préposition (de, à, en, sans, pour…) : <em>une maison <strong>de pêcheur</strong>, une tarte <strong>aux pommes</strong>, une bague <strong>en or</strong></em>.</li></ul>
<div class="exemple">« les vieux volets bleus de la maison »<br>Nom noyau : volets. Épithètes : vieux, bleus. Complément du nom : de la maison.</div>
<h4>Épithète ou attribut ?</h4>
<p>L'épithète est <strong>dans le groupe nominal</strong>. L'attribut du sujet est <strong>séparé du nom par un verbe d'état</strong>.</p>
<div class="exemple">« Le ciel <strong>gris</strong> annonce la pluie. » gris : épithète.<br>« Le ciel est <strong>gris</strong>. » gris : attribut du sujet.</div>
<h4>La chaîne d'accords</h4>
<p>Le nom noyau donne son <strong>genre</strong> (masculin ou féminin) et son <strong>nombre</strong> (singulier ou pluriel) au déterminant et aux adjectifs.</p>
<div class="exemple">un jardin secret → <strong>des</strong> jardin<strong>s</strong> secret<strong>s</strong><br>une cour secr<strong>ète</strong> → <strong>des</strong> cour<strong>s</strong> secr<strong>ètes</strong></div>
<h4>Le pluriel des noms et des adjectifs</h4>
<ul><li>Règle générale : on ajoute <strong>-s</strong>. Les mots en -s, -x, -z ne changent pas : <em>un prix, des prix</em>.</li>
<li>Mots en -eau, -au, -eu : <strong>-x</strong> (<em>des bateaux, des cheveux</em>), sauf bleu, pneu, landau : <em>des pneus bleus</em>.</li>
<li>Noms en -al : <strong>-aux</strong> (<em>des journaux</em>), sauf bal, carnaval, chacal, festival, récital, régal : <em>des festivals</em>.</li>
<li>Noms en -ail : -s (<em>des portails</em>), sauf travail, vitrail, corail, émail, bail : <em>des travaux</em>.</li>
<li>Noms en -ou : -s (<em>des trous</em>), sauf bijou, caillou, chou, genou, hibou, joujou, pou : <em>des genoux</em>.</li></ul>
<h4>Le féminin des adjectifs</h4>
<p>On ajoute souvent <strong>-e</strong> : <em>grand, grande</em>. Parfois la fin change : <em>heureux, heureuse ; vif, vive ; léger, légère ; gentil, gentille ; blanc, blanche ; beau, belle ; vieux, vieille</em>.</p>
<div class="regle">🔑 Pièges fréquents :<br>1. Le complément du nom ne s'accorde pas avec le nom noyau : <em>des <strong>robes</strong> de <strong>soie</strong></em>.<br>2. L'adjectif peut être loin du nom ou séparé par un autre mot : <em>des fleurs très <strong>parfumées</strong></em>.<br>3. Un adjectif qui qualifie un nom masculin et un nom féminin se met au masculin pluriel : <em>un pull et une veste <strong>verts</strong></em>.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Trouver le nom noyau et ses expansions.</li><li>Distinguer épithète, complément du nom et attribut.</li><li>Accorder tout un groupe nominal.</li><li>Enrichir ou réduire un groupe nominal.</li></ul>`},
    {id: "phrase-complexe", title: "Phrase simple et phrase complexe", content: `
<h4>Compter les verbes conjugués</h4>
<ul><li>Une <strong>phrase simple</strong> contient un seul verbe conjugué.</li>
<li>Une <strong>phrase complexe</strong> contient au moins deux verbes conjugués.</li></ul>
<div class="exemple">Le vent <strong>souffle</strong> sur la plaine. (un verbe conjugué : phrase simple)<br>Le vent <strong>souffle</strong> et les feuilles <strong>tombent</strong>. (deux verbes conjugués : phrase complexe)</div>
<p>La longueur ne compte pas ! <em>Au milieu de la nuit, un étrange bruit métallique réveille tous les habitants du village.</em> Cette phrase est longue, mais elle n'a qu'un verbe conjugué : réveille. C'est une phrase simple. <em>Je sais que tu dors.</em> Cette phrase est courte, mais complexe.</p>
<h4>Bien repérer les verbes conjugués</h4>
<ul><li>Un verbe à l'<strong>infinitif</strong> n'est pas conjugué : <em>Je <strong>veux</strong> partir demain.</em> Un seul verbe conjugué : phrase simple.</li>
<li>Un <strong>temps composé</strong> compte pour un seul verbe : <em>Elle <strong>a fermé</strong> la porte.</em> Phrase simple.</li>
<li>Un <strong>participe passé</strong> employé comme adjectif ne compte pas : <em>Les volets fermés grincent.</em> Un seul verbe conjugué : grincent.</li></ul>
<p>Pour vérifier qu'un verbe est conjugué, change le temps de la phrase. Le verbe conjugué change de forme, l'infinitif ne bouge pas : <em>Je <strong>voulais</strong> partir.</em></p>
<h4>Comment les parties sont reliées</h4>
<p>Dans une phrase complexe, chaque verbe conjugué a autour de lui son sujet et ses compléments. Ces parties peuvent être reliées :</p>
<ul><li>par une virgule, un point-virgule ou deux-points : <em>La porte grince, le chien aboie.</em></li>
<li>par une <strong>conjonction de coordination</strong> (mais, ou, et, donc, or, ni, car) : <em>La porte grince, <strong>mais</strong> personne n'entre.</em></li>
<li>par une <strong>conjonction de subordination</strong> (que, quand, lorsque, si, comme, puisque, parce que) : <em>Le chien aboie <strong>parce que</strong> la porte grince.</em></li></ul>
<p>En sixième, tu apprendras à nommer ces parties : ce sont des <strong>propositions</strong>.</p>
<h4>Méthode pas à pas</h4>
<ul><li>1. Je souligne tous les verbes.</li>
<li>2. Je garde seulement ceux qui sont conjugués.</li>
<li>3. Je les compte : un seul, phrase simple ; deux ou plus, phrase complexe.</li>
<li>4. Je cherche le sujet de chaque verbe.</li>
<li>5. J'entoure le mot ou le signe qui relie les parties.</li></ul>
<div class="exemple">« Quand la cloche sonne, les élèves rangent leurs affaires et sortent dans la cour. »<br>Verbes conjugués : sonne, rangent, sortent. Il y en a trois : phrase complexe.<br>Sujets : la cloche (sonne), les élèves (rangent et sortent).<br>Mots qui relient : quand, et.</div>
<h4>Écrire avec des phrases complexes</h4>
<p>Relier deux phrases simples montre le lien entre les idées.</p>
<div class="exemple">Il fait nuit. Nous allumons la lampe.<br>→ <em>Comme</em> il fait nuit, nous allumons la lampe. (cause)<br>→ Nous allumons la lampe <em>quand</em> il fait nuit. (temps)<br>→ Il fait nuit, <em>donc</em> nous allumons la lampe. (conséquence)</div>
<div class="regle">🔑 Piège : le mot « et » ne suffit pas pour dire que la phrase est complexe. <em>Le lion <strong>et</strong> la lionne dorment</em> n'a qu'un verbe conjugué. C'est une phrase simple, avec deux noms sujets.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Repérer tous les verbes conjugués d'une phrase.</li><li>Dire si la phrase est simple ou complexe et le justifier.</li><li>Relier deux phrases simples pour en faire une phrase complexe.</li></ul>`},
    {id: "temps-simples", title: "Présent, imparfait, futur", content: `
<h4>Les groupes de verbes</h4>
<ul><li><strong>1er groupe</strong> : infinitif en -er (sauf aller). Exemple : chanter.</li>
<li><strong>2e groupe</strong> : infinitif en -ir, avec « nous …issons ». Exemple : finir, nous finissons.</li>
<li><strong>3e groupe</strong> : tous les autres verbes. Exemples : aller, faire, dire, venir, pouvoir, voir, vouloir, prendre.</li></ul>
<p>Un verbe conjugué a un <strong>radical</strong> et une <strong>terminaison</strong>. La terminaison porte la marque du temps et la marque de la personne : <em>nous chant-<strong>i</strong>-<strong>ons</strong></em> (i : imparfait ; ons : nous).</p>
<h4>Le présent</h4>
<table><tr><th>Verbe</th><th>je</th><th>tu</th><th>il, elle</th><th>nous</th><th>vous</th><th>ils, elles</th></tr>
<tr><td>être</td><td>suis</td><td>es</td><td>est</td><td>sommes</td><td>êtes</td><td>sont</td></tr>
<tr><td>avoir</td><td>ai</td><td>as</td><td>a</td><td>avons</td><td>avez</td><td>ont</td></tr>
<tr><td>chanter</td><td>chante</td><td>chantes</td><td>chante</td><td>chantons</td><td>chantez</td><td>chantent</td></tr>
<tr><td>finir</td><td>finis</td><td>finis</td><td>finit</td><td>finissons</td><td>finissez</td><td>finissent</td></tr>
<tr><td>aller</td><td>vais</td><td>vas</td><td>va</td><td>allons</td><td>allez</td><td>vont</td></tr>
<tr><td>faire</td><td>fais</td><td>fais</td><td>fait</td><td>faisons</td><td>faites</td><td>font</td></tr>
<tr><td>dire</td><td>dis</td><td>dis</td><td>dit</td><td>disons</td><td>dites</td><td>disent</td></tr>
<tr><td>venir</td><td>viens</td><td>viens</td><td>vient</td><td>venons</td><td>venez</td><td>viennent</td></tr>
<tr><td>pouvoir</td><td>peux</td><td>peux</td><td>peut</td><td>pouvons</td><td>pouvez</td><td>peuvent</td></tr>
<tr><td>vouloir</td><td>veux</td><td>veux</td><td>veut</td><td>voulons</td><td>voulez</td><td>veulent</td></tr>
<tr><td>voir</td><td>vois</td><td>vois</td><td>voit</td><td>voyons</td><td>voyez</td><td>voient</td></tr>
<tr><td>prendre</td><td>prends</td><td>prends</td><td>prend</td><td>prenons</td><td>prenez</td><td>prennent</td></tr></table>
<h4>L'imparfait</h4>
<p>Radical de « nous » au présent + <strong>-ais, -ais, -ait, -ions, -iez, -aient</strong>. <em>Nous prenons : je prenais, nous prenions.</em> Seule exception : <strong>être</strong> (j'étais).</p>
<div class="exemple">je finissais, tu allais, il faisait, nous disions, vous veniez, ils voyaient, je pouvais, je voulais, j'avais</div>
<h4>Le futur</h4>
<p>Souvent l'infinitif + <strong>-ai, -as, -a, -ons, -ez, -ont</strong> : <em>je chanterai, tu finiras, il dira, nous prendrons</em>. Certains radicaux changent :</p>
<ul><li>être : je serai. avoir : j'aurai. aller : j'irai. faire : je ferai.</li>
<li>venir : je viendrai. pouvoir : je pourrai. voir : je verrai. vouloir : je voudrai.</li></ul>
<h4>Marque de temps et marque de personne</h4>
<table><tr><th>Temps</th><th>Marque de temps</th><th>Exemple découpé</th></tr>
<tr><td>présent</td><td>aucune</td><td>nous chant-ons</td></tr>
<tr><td>imparfait</td><td>-ai- ou -i-</td><td>tu chant-ai-s, vous chant-i-ez</td></tr>
<tr><td>futur</td><td>-r-</td><td>tu chante-r-as, nous fini-r-ons</td></tr></table>
<h4>Les verbes du 1er groupe dont le radical change</h4>
<table><tr><th>Verbes</th><th>Règle</th><th>Exemples</th></tr>
<tr><td>en -cer</td><td>ç devant a et o</td><td>nous lançons, il lançait</td></tr>
<tr><td>en -ger</td><td>ge devant a et o</td><td>nous nageons, il nageait</td></tr>
<tr><td>en -yer</td><td>y devient i devant un e muet</td><td>il essuie, il essuiera, nous essuyons</td></tr>
<tr><td>en -eler, -eter</td><td>è, ou double consonne pour appeler, jeter et leur famille</td><td>il gèle, il achète, il appelle, il jette</td></tr>
<tr><td>e ou é dans l'avant-dernière syllabe</td><td>è devant une syllabe muette</td><td>lever : il lève ; espérer : il espère</td></tr></table>
<p>Pour les verbes en -ayer, les deux formes sont correctes : <em>il paie, il paye</em>. Au futur, <em>il espérera</em> et <em>il espèrera</em> sont admis.</p>
<h4>Les verbes du 3e groupe dont le radical change</h4>
<table><tr><th>Verbe</th><th>Radicaux au présent</th><th>Radical du futur</th></tr>
<tr><td>venir</td><td>vien- (je viens), ven- (nous venons), vienn- (ils viennent)</td><td>viend-</td></tr>
<tr><td>prendre</td><td>prend- (je prends), pren- (nous prenons), prenn- (ils prennent)</td><td>prend-</td></tr>
<tr><td>pouvoir</td><td>peu- (je peux), pouv- (nous pouvons), peuv- (ils peuvent)</td><td>pour-</td></tr>
<tr><td>vouloir</td><td>veu- (je veux), voul- (nous voulons), veul- (ils veulent)</td><td>voud-</td></tr>
<tr><td>voir</td><td>voi- (je vois), voy- (nous voyons)</td><td>ver-</td></tr></table>
<div class="regle">🔑 Pièges fréquents :<br>1. N'oublie pas le e des verbes en -er au futur : <em>je cri<strong>e</strong>rai, il jou<strong>e</strong>ra</em>.<br>2. À l'imparfait, « crier » a deux i avec nous et vous : <em>nous cr<strong>ii</strong>ons</em>. Le premier i vient du radical, le second de la terminaison.<br>3. « je » + futur = -rai. Essaie avec « nous » : <em>nous chanterons</em>, donc <em>je chanterai</em>.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Conjuguer ces verbes aux trois temps, à toutes les personnes.</li><li>Séparer le radical et la terminaison.</li><li>Écrire les verbes dont le radical change.</li></ul>`},
    {id: "temps-composes", title: "Passé composé et plus-que-parfait", content: `
<h4>Un verbe en deux parties</h4>
<p>Un <strong>temps composé</strong> est formé de deux mots : un <strong>auxiliaire</strong> (être ou avoir) conjugué, puis le <strong>participe passé</strong> du verbe.</p>
<ul><li><strong>Passé composé</strong> = auxiliaire au <strong>présent</strong> + participe passé : <em>j'<strong>ai</strong> chanté</em>.</li>
<li><strong>Plus-que-parfait</strong> = auxiliaire à l'<strong>imparfait</strong> + participe passé : <em>j'<strong>avais</strong> chanté</em>.</li></ul>
<h4>Deux modèles à connaître</h4>
<table><tr><th></th><th>Passé composé de finir</th><th>Plus-que-parfait de finir</th><th>Passé composé d'aller</th><th>Plus-que-parfait d'aller</th></tr>
<tr><td>je</td><td>ai fini</td><td>avais fini</td><td>suis allé(e)</td><td>étais allé(e)</td></tr>
<tr><td>tu</td><td>as fini</td><td>avais fini</td><td>es allé(e)</td><td>étais allé(e)</td></tr>
<tr><td>il, elle</td><td>a fini</td><td>avait fini</td><td>est allé, est allée</td><td>était allé, était allée</td></tr>
<tr><td>nous</td><td>avons fini</td><td>avions fini</td><td>sommes allé(e)s</td><td>étions allé(e)s</td></tr>
<tr><td>vous</td><td>avez fini</td><td>aviez fini</td><td>êtes allé(e)s</td><td>étiez allé(e)s</td></tr>
<tr><td>ils, elles</td><td>ont fini</td><td>avaient fini</td><td>sont allés, sont allées</td><td>étaient allés, étaient allées</td></tr></table>
<h4>Les participes passés</h4>
<ul><li>1er groupe : <strong>-é</strong> (<em>chanté</em>). 2e groupe : <strong>-i</strong> (<em>fini</em>).</li>
<li>être : été. avoir : eu. aller : allé. faire : fait. dire : dit.</li>
<li>venir : venu. pouvoir : pu. voir : vu. vouloir : voulu. prendre : pris.</li></ul>
<p>Pour trouver la lettre muette finale, mets le participe au féminin : <em>prise, donc pris ; faite, donc fait ; finie, donc fini</em>.</p>
<h4>Être ou avoir ?</h4>
<ul><li>La plupart des verbes prennent <strong>avoir</strong>, y compris être (<em>j'ai été</em>) et avoir (<em>j'ai eu</em>).</li>
<li>Prennent <strong>être</strong> : aller, venir, arriver, partir, entrer, rester, tomber, naître, mourir, devenir, revenir.</li>
<li>Prennent aussi <strong>être</strong> tous les verbes avec « se » : <em>elle s'est levée</em>.</li>
<li>Certains verbes changent selon le sens : <em>il <strong>est</strong> monté au grenier, il <strong>a</strong> monté la valise</em>.</li></ul>
<h4>Tous les verbes à savoir au plus-que-parfait</h4>
<table><tr><th>Verbe</th><th>je, j'</th><th>ils, elles</th></tr>
<tr><td>être</td><td>avais été</td><td>avaient été</td></tr>
<tr><td>avoir</td><td>avais eu</td><td>avaient eu</td></tr>
<tr><td>chanter</td><td>avais chanté</td><td>avaient chanté</td></tr>
<tr><td>faire</td><td>avais fait</td><td>avaient fait</td></tr>
<tr><td>dire</td><td>avais dit</td><td>avaient dit</td></tr>
<tr><td>venir</td><td>étais venu(e)</td><td>étaient venus, étaient venues</td></tr>
<tr><td>pouvoir</td><td>avais pu</td><td>avaient pu</td></tr>
<tr><td>voir</td><td>avais vu</td><td>avaient vu</td></tr>
<tr><td>vouloir</td><td>avais voulu</td><td>avaient voulu</td></tr>
<tr><td>prendre</td><td>avais pris</td><td>avaient pris</td></tr></table>
<h4>Quand utiliser le plus-que-parfait ?</h4>
<p>Il exprime une action passée qui a eu lieu <strong>avant une autre action passée</strong>.</p>
<div class="exemple">« Quand nous sommes arrivés, le train <strong>était parti</strong>. »<br>D'abord le train part, ensuite nous arrivons.</div>
<h4>Négation et adverbes</h4>
<p>La négation entoure l'auxiliaire : <em>Je <strong>n'</strong>ai <strong>pas</strong> vu. Ils <strong>n'</strong>étaient <strong>jamais</strong> venus.</em> Dans une question avec inversion : <em>As-tu compris ?</em></p>
<div class="regle">🔑 Pièges fréquents :<br>1. « J'ai mangé » est <strong>un seul verbe</strong> : manger au passé composé. Ce n'est pas le verbe avoir au présent.<br>2. « Il est grand » n'est pas un passé composé : grand est un adjectif. C'est le verbe être au présent.<br>3. Écris le participe passé en -é, pas l'infinitif : <em>j'ai mang<strong>é</strong></em>. Remplace par un verbe du 3e groupe : <em>j'ai <strong>pris</strong></em>, et non « prendre ».</div>
<div class="exemple">Méthode : mettre « ils (prendre) » au plus-que-parfait.<br>1. Prendre se conjugue avec avoir. 2. Avoir à l'imparfait avec ils : avaient. 3. Participe passé : pris. Réponse : <strong>ils avaient pris</strong>.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Reconnaître un temps composé et donner l'infinitif du verbe.</li><li>Conjuguer être, avoir et les verbes des trois groupes étudiés à ces deux temps.</li><li>Placer la négation.</li></ul>`},
    {id: "passe-simple", title: "Passé simple", content: `
<h4>À quoi sert le passé simple ?</h4>
<p>Le <strong>passé simple</strong> est le temps des récits écrits : contes, romans, récits historiques. Il raconte les actions qui font avancer l'histoire. À l'oral, on utilise plutôt le passé composé.</p>
<div class="exemple">La nuit tombait. Soudain, un cavalier <strong>surgit</strong>, <strong>sauta</strong> à terre et <strong>frappa</strong> à la porte.</div>
<h4>Trois grands modèles</h4>
<table><tr><th></th><th>1er groupe : chanter</th><th>2e groupe : finir</th><th>Type en u : vouloir</th></tr>
<tr><td>je</td><td>chant<strong>ai</strong></td><td>fin<strong>is</strong></td><td>voul<strong>us</strong></td></tr>
<tr><td>tu</td><td>chant<strong>as</strong></td><td>fin<strong>is</strong></td><td>voul<strong>us</strong></td></tr>
<tr><td>il, elle</td><td>chant<strong>a</strong></td><td>fin<strong>it</strong></td><td>voul<strong>ut</strong></td></tr>
<tr><td>nous</td><td>chant<strong>âmes</strong></td><td>fin<strong>îmes</strong></td><td>voul<strong>ûmes</strong></td></tr>
<tr><td>vous</td><td>chant<strong>âtes</strong></td><td>fin<strong>îtes</strong></td><td>voul<strong>ûtes</strong></td></tr>
<tr><td>ils, elles</td><td>chant<strong>èrent</strong></td><td>fin<strong>irent</strong></td><td>voul<strong>urent</strong></td></tr></table>
<h4>Les verbes à savoir par cœur</h4>
<table><tr><th>Verbe</th><th>je</th><th>tu</th><th>il, elle</th><th>nous</th><th>vous</th><th>ils, elles</th></tr>
<tr><td>être</td><td>fus</td><td>fus</td><td>fut</td><td>fûmes</td><td>fûtes</td><td>furent</td></tr>
<tr><td>avoir</td><td>eus</td><td>eus</td><td>eut</td><td>eûmes</td><td>eûtes</td><td>eurent</td></tr>
<tr><td>aller</td><td>allai</td><td>allas</td><td>alla</td><td>allâmes</td><td>allâtes</td><td>allèrent</td></tr>
<tr><td>faire</td><td>fis</td><td>fis</td><td>fit</td><td>fîmes</td><td>fîtes</td><td>firent</td></tr>
<tr><td>dire</td><td>dis</td><td>dis</td><td>dit</td><td>dîmes</td><td>dîtes</td><td>dirent</td></tr>
<tr><td>voir</td><td>vis</td><td>vis</td><td>vit</td><td>vîmes</td><td>vîtes</td><td>virent</td></tr>
<tr><td>prendre</td><td>pris</td><td>pris</td><td>prit</td><td>prîmes</td><td>prîtes</td><td>prirent</td></tr>
<tr><td>venir</td><td>vins</td><td>vins</td><td>vint</td><td>vînmes</td><td>vîntes</td><td>vinrent</td></tr>
<tr><td>pouvoir</td><td>pus</td><td>pus</td><td>put</td><td>pûmes</td><td>pûtes</td><td>purent</td></tr></table>
<p>Commence par les formes les plus utiles, avec « il » et « ils » : ce sont celles que tu rencontres le plus dans les récits.</p>
<h4>Méthode pas à pas</h4>
<ul><li>1. Je cherche le groupe du verbe.</li>
<li>2. Je choisis la famille de terminaisons : en a (verbes en -er), en i, en u ou en in (venir, tenir).</li>
<li>3. J'ajoute la terminaison de la personne.</li></ul>
<div class="exemple">« Les marins (voir) une île et (pousser) un cri. »<br>voir, 3e groupe en i : ils <strong>virent</strong>. pousser, 1er groupe : ils <strong>poussèrent</strong>.</div>
<div class="regle">🔑 Pièges fréquents :<br>1. Pas de t avec « il » au 1er groupe : <em>il chanta</em>.<br>2. « Nous » et « vous » prennent un accent circonflexe : <em>nous chantâmes, vous finîtes</em>.<br>3. « je chantai » (passé simple) et « je chantais » (imparfait) se ressemblent. Remplace « je » par « il » : <em>il chanta</em> ou <em>il chantait</em>.<br>4. Au 2e groupe, « il finit » s'écrit pareil au présent et au passé simple. Le contexte te renseigne.<br>5. Les verbes en -cer et -ger gardent leur son : <em>il lan<strong>ç</strong>a, il man<strong>ge</strong>a</em>, mais <em>ils lancèrent, ils mangèrent</em>.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Reconnaître un verbe au passé simple et retrouver son infinitif.</li><li>Conjuguer être, avoir, les verbes des 1er et 2e groupes et les verbes du tableau.</li><li>Écrire un court récit au passé simple et à l'imparfait.</li></ul>`},
    {id: "valeurs-temps", title: "Choisir les temps dans un récit", content: `
<h4>Pourquoi choisir ?</h4>
<p>Quand tu racontes une histoire au passé, tu emploies plusieurs temps. Bien les choisir rend ton texte <strong>cohérent</strong> : le lecteur comprend ce qui se passe, et dans quel ordre. Cette leçon t'aide à utiliser les temps appris au CM1 et au CM2. Tu étudieras les « valeurs des temps » en sixième.</p>
<h4>Trois temps pour raconter au passé</h4>
<table><tr><th>Temps</th><th>Ce qu'il raconte</th><th>Exemple</th></tr>
<tr><td>imparfait</td><td>le décor, une description, une habitude, une action qui dure</td><td>La mer était calme. Chaque soir, le gardien allumait le phare.</td></tr>
<tr><td>passé simple</td><td>une action qui fait avancer l'histoire</td><td>Tout à coup, la lampe s'éteignit.</td></tr>
<tr><td>plus-que-parfait</td><td>une action qui a eu lieu avant une autre action passée</td><td>Le gardien avait oublié l'huile.</td></tr></table>
<div class="exemple">« Il <strong>pleuvait</strong> (décor). Une vieille femme <strong>marchait</strong> (action qui dure) sur le chemin. Soudain, elle <strong>trouva</strong> (action nouvelle) une bourse que quelqu'un <strong>avait perdue</strong> (action d'avant). »</div>
<p>Image utile : l'imparfait peint le décor, le passé simple fait avancer l'histoire, le plus-que-parfait revient en arrière.</p>
<h4>Et le passé composé ?</h4>
<p>À l'oral, et dans beaucoup de textes d'aujourd'hui, il remplace le passé simple : <em>Soudain, la lampe s'est éteinte.</em> Choisis l'un ou l'autre pour raconter, et garde-le.</p>
<h4>Dans un dialogue</h4>
<p>Quand un personnage parle, il emploie les temps de la conversation : présent, passé composé, futur.</p>
<div class="exemple">Le gardien cria : « Qui est là ? J'ai entendu un bruit ! »</div>
<h4>Méthode : imparfait ou passé simple ?</h4>
<ul><li>1. Est-ce le décor, une habitude, une action en cours ? J'écris l'imparfait.</li>
<li>2. Est-ce une action nouvelle qui fait avancer l'histoire ? J'écris le passé simple.</li>
<li>3. Je cherche des indices. « Chaque jour, souvent, d'habitude » appellent l'imparfait. « Soudain, tout à coup » appellent souvent le passé simple.</li></ul>
<div class="exemple">« Les villageois (dormir) quand la cloche (sonner). »<br>dormir : action en cours, imparfait. sonner : action nouvelle, passé simple.<br>Réponse : Les villageois <strong>dormaient</strong> quand la cloche <strong>sonna</strong>.</div>
<h4>Méthode : quand employer le plus-que-parfait ?</h4>
<p>Je range les actions dans l'ordre où elles se sont passées. Celle qui s'est passée avant les autres se met au plus-que-parfait.</p>
<div class="exemple">« Elle ouvrit le coffre que son grand-père (cacher). »<br>Ordre : d'abord le grand-père cache le coffre, ensuite elle l'ouvre.<br>Réponse : le coffre que son grand-père <strong>avait caché</strong>.</div>
<h4>Écrire un petit récit</h4>
<div class="exemple">La forêt <strong>dormait</strong>. Un renard <strong>cherchait</strong> son repas. Il n'<strong>avait</strong> rien <strong>mangé</strong> depuis la veille. Soudain, une branche <strong>craqua</strong>. Le renard <strong>leva</strong> la tête et <strong>disparut</strong> dans les fougères.</div>
<div class="regle">🔑 Pièges fréquents :<br>1. Ne passe pas du passé au présent sans raison.<br>2. Ne mélange pas passé simple et passé composé pour raconter, sauf dans les dialogues.<br>3. Une suite d'actions ne se raconte pas à l'imparfait : <em>il entra, s'assit et parla</em>.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Repérer les temps d'un récit au passé et retrouver les infinitifs.</li><li>Choisir entre imparfait, passé simple et plus-que-parfait.</li><li>Écrire un court récit en gardant les mêmes temps.</li></ul>`},
    {id: "accord-sujet", title: "Accord du verbe et de l'attribut", content: `
<h4>La règle principale</h4>
<p>Le verbe s'accorde avec son <strong>sujet</strong>, en personne (1re, 2e, 3e) et en nombre (singulier, pluriel). À un temps composé, c'est l'auxiliaire qui s'accorde : <em>Les invités <strong>ont</strong> dansé.</em></p>
<h4>Méthode pas à pas</h4>
<ul><li>1. Je trouve le verbe conjugué.</li>
<li>2. Je trouve le sujet avec « C'est… qui » ou « Qui est-ce qui… ? ».</li>
<li>3. Je remplace le sujet par un pronom : il, elle, ils, elles, nous, vous.</li>
<li>4. J'écris la terminaison qui va avec ce pronom.</li></ul>
<div class="exemple">« Les rameurs de cette vieille barque (chanter). »<br>Qui est-ce qui chante ? Les rameurs, donc ils. Réponse : Les rameurs de cette vieille barque <strong>chantent</strong>.</div>
<h4>Les cas à connaître</h4>
<table><tr><th>Cas</th><th>Règle</th><th>Exemple</th></tr>
<tr><td>Sujet éloigné du verbe</td><td>le nom noyau commande</td><td>Le <strong>panier</strong> de cerises <strong>est</strong> plein.</td></tr>
<tr><td>Sujet inversé</td><td>le sujet est après le verbe</td><td>Dans le ciel <strong>volent</strong> des <strong>cigognes</strong>.</td></tr>
<tr><td>Plusieurs noms sujets</td><td>verbe au pluriel</td><td>Le loup et le renard <strong>discutent</strong>.</td></tr>
<tr><td>Un sujet, plusieurs verbes</td><td>chaque verbe s'accorde</td><td>Les enfants <strong>courent</strong> et <strong>rient</strong>.</td></tr>
<tr><td>Pronom entre le sujet et le verbe</td><td>ce n'est pas le sujet</td><td>La maîtresse <strong>les</strong> <strong>félicite</strong>.</td></tr>
<tr><td>on, chacun, tout le monde</td><td>3e personne du singulier</td><td>Tout le monde <strong>applaudit</strong>.</td></tr></table>
<h4>Quand les personnes sont différentes</h4>
<ul><li>toi et moi = nous : <em>Ma sœur et moi <strong>partons</strong>.</em></li>
<li>toi et lui, toi et elle = vous : <em>Ton frère et toi <strong>partez</strong>.</em></li>
<li>lui et elle = ils : <em>Ton frère et ta sœur <strong>partent</strong>.</em></li></ul>
<h4>Le sujet « qui »</h4>
<p>Quand le sujet est « qui », cherche le nom ou le pronom qu'il remplace : <em>Les enfants <strong>qui jouent</strong> dehors. C'est moi <strong>qui ai</strong> gagné. C'est toi <strong>qui as</strong> raison.</em></p>
<h4>L'accord de l'attribut du sujet</h4>
<p>L'adjectif attribut s'accorde en <strong>genre</strong> et en <strong>nombre</strong> avec le sujet.</p>
<div class="exemple">Les nuits sont <strong>fraîches</strong>. (les nuits : féminin pluriel)<br>Cette histoire paraît <strong>vraie</strong>. (cette histoire : féminin singulier)<br>Le lac et la rivière restent <strong>gelés</strong>. (masculin + féminin : masculin pluriel)</div>
<p>Avec un pronom sujet, cherche qui parle. Une fille écrit : <em>Je suis <strong>contente</strong>.</em> Un groupe de filles écrit : <em>Nous sommes <strong>contentes</strong>.</em></p>
<h4>S'entraîner sur une phrase complète</h4>
<div class="exemple">« Derrière la colline (apparaître, présent) deux cavaliers ; ils (sembler) (fatigué). »<br>Sujet inversé : deux cavaliers, donc ils <strong>apparaissent</strong>.<br>ils <strong>semblent</strong>. L'attribut est au masculin pluriel : <strong>fatigués</strong>.</div>
<div class="regle">🔑 Pièges fréquents :<br>1. Ne mets jamais un s à un verbe parce que le sujet est au pluriel. Le pluriel « ils » s'écrit <strong>-nt</strong> : <em>elles marchent</em>.<br>2. Le mot juste avant le verbe n'est pas toujours le sujet : <em>Il <strong>nous</strong> regard<strong>e</strong>.</em><br>3. « La plupart des oiseaux » se pense au pluriel : <em>La plupart des oiseaux <strong>migrent</strong>.</em></div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Trouver le sujet, même inversé ou éloigné.</li><li>Accorder le verbe dans tous ces cas.</li><li>Accorder l'adjectif attribut avec le sujet.</li></ul>`},
    {id: "participe-passe", title: "Accord du participe passé", content: `
<h4>Première question : quel auxiliaire ?</h4>
<p>Pour accorder un participe passé, regarde d'abord l'auxiliaire. Est-ce <strong>être</strong> ou <strong>avoir</strong> ?</p>
<h4>Avec être : accord avec le sujet</h4>
<p>Le participe passé employé avec <strong>être</strong> s'accorde en genre et en nombre avec le <strong>sujet</strong>.</p>
<table><tr><th>Sujet</th><th>Terminaison ajoutée</th><th>Exemple</th></tr>
<tr><td>masculin singulier</td><td>rien</td><td>Le train est arrivé.</td></tr>
<tr><td>féminin singulier</td><td>-e</td><td>La lettre est arrivé<strong>e</strong>.</td></tr>
<tr><td>masculin pluriel</td><td>-s</td><td>Les bateaux sont arrivé<strong>s</strong>.</td></tr>
<tr><td>féminin pluriel</td><td>-es</td><td>Les hirondelles sont arrivé<strong>es</strong>.</td></tr></table>
<p>La règle est la même au plus-que-parfait : <em>Les hirondelles étaient parti<strong>es</strong>.</em> Si le sujet mélange masculin et féminin, on écrit le masculin pluriel : <em>Ma tante et mon oncle sont venu<strong>s</strong>.</em></p>
<p>Avec les verbes en « se », l'accord se fait souvent avec le sujet (<em>elle s'est levée</em>), mais pas toujours (<em>elles se sont parlé</em>). Tu étudieras ces cas plus tard.</p>
<h4>Avec avoir : jamais avec le sujet</h4>
<p>Le participe passé employé avec <strong>avoir</strong> ne s'accorde <strong>jamais avec le sujet</strong> : <em>Elles ont chanté.</em></p>
<p>Il s'accorde avec le <strong>COD</strong>, mais seulement si le COD est <strong>placé avant</strong> le verbe.</p>
<ul><li>COD après le verbe : pas d'accord. <em>J'ai cueilli <strong>les cerises</strong>.</em></li>
<li>Pas de COD : pas d'accord. <em>Elles ont dormi.</em></li>
<li>COD avant le verbe : accord. <em><strong>Les cerises</strong> que j'ai cueilli<strong>es</strong>. Je <strong>les</strong> ai cueilli<strong>es</strong>.</em></li></ul>
<h4>Méthode pas à pas avec avoir</h4>
<ul><li>1. Je pose la question après le verbe : « J'ai cueilli quoi ? » Je trouve le COD.</li>
<li>2. Le COD est-il avant ou après le verbe ?</li>
<li>3. S'il est après : je n'accorde pas. S'il est avant : j'accorde avec lui.</li></ul>
<div class="exemple">« Les photos que nous avons (prendre) sont floues. »<br>Nous avons pris quoi ? « que », qui remplace « les photos ». Il est avant le verbe. Féminin pluriel : <strong>prises</strong>.<br><br>« Nous avons (prendre) des photos. »<br>Nous avons pris quoi ? des photos. C'est après le verbe. Pas d'accord : <strong>pris</strong>.</div>
<h4>Les COD placés avant le verbe</h4>
<p>Ce sont souvent de petits mots :</p>
<ul><li>les pronoms le, la, l', les : <em>Cette chanson, je <strong>l'</strong>ai appris<strong>e</strong>.</em></li>
<li>le mot <strong>que</strong> : <em>Les gâteaux <strong>que</strong> tu as fait<strong>s</strong>.</em></li>
<li>un groupe interrogatif : <em><strong>Quelles villes</strong> avez-vous visité<strong>es</strong> ?</em></li></ul>
<h4>Écrire la fin du participe passé</h4>
<p>Attention à ne pas confondre le participe en <strong>-é</strong>, l'infinitif en <strong>-er</strong> et l'imparfait en <strong>-ait</strong>. Remplace par un verbe du 3e groupe comme « vendre » :</p>
<ul><li>on entend « vendu » : j'écris -é. <em>Il a ramass<strong>é</strong> (vendu).</em></li>
<li>on entend « vendre » : j'écris -er. <em>Il va ramass<strong>er</strong> (vendre).</em></li>
<li>on entend « vendait » : j'écris -ait. <em>Il ramass<strong>ait</strong> (vendait).</em></li></ul>
<div class="regle">🔑 Pièges fréquents :<br>1. « Elle a mangé » : pas de e, car l'auxiliaire est avoir.<br>2. « Je leur ai parlé » : « leur » est un COI, donc pas d'accord.<br>3. « La maison est construite » : avec être, on accorde avec le sujet.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Accorder un participe passé employé avec être.</li><li>Ne pas accorder avec le sujet quand l'auxiliaire est avoir.</li><li>Accorder avec le COD placé avant le verbe.</li></ul>`},
    {id: "homophones", title: "Homophones grammaticaux", content: `
<h4>Qu'est-ce qu'un homophone ?</h4>
<p>Des <strong>homophones</strong> sont des mots qui se prononcent pareil mais qui s'écrivent différemment. Pour choisir, on cherche la classe du mot et on fait un test : on <strong>remplace</strong> le mot par un autre.</p>
<h4>Homophones avec être ou avoir</h4>
<table><tr><th>Mots</th><th>Test</th><th>Exemple</th></tr>
<tr><td>a / à</td><td>a (avoir) devient « avait »</td><td>Il <strong>a</strong> froid <strong>à</strong> Lille.</td></tr>
<tr><td>on / ont</td><td>ont (avoir) devient « avaient » ; on devient « il »</td><td><strong>On</strong> dit qu'ils <strong>ont</strong> gagné.</td></tr>
<tr><td>est / et</td><td>est (être) devient « était » ; et devient « et puis »</td><td>Il <strong>est</strong> grand <strong>et</strong> mince.</td></tr>
<tr><td>son / sont</td><td>sont (être) devient « étaient » ; son devient « mon »</td><td><strong>Son</strong> sac et ses clés <strong>sont</strong> là.</td></tr>
<tr><td>ma / m'a</td><td>m'a devient « m'avait » ; ma devient « ta »</td><td><strong>Ma</strong> voisine <strong>m'a</strong> aidé.</td></tr>
<tr><td>la / là / l'a</td><td>l'a devient « l'avait » ; là devient « ici »</td><td><strong>La</strong> clé ? Il <strong>l'a</strong> posée <strong>là</strong>.</td></tr></table>
<h4>Homophones avec ce, se, ces, ses</h4>
<ul><li><strong>ce</strong> : déterminant devant un nom (<em>ce vélo</em>), ou pronom (<em>ce que je dis, ce sont</em>).</li>
<li><strong>se</strong> : devant un verbe. On peut dire « me » : <em>Il <strong>se</strong> lave, je me lave.</em></li>
<li><strong>ces</strong> : pour montrer. Au singulier : ce, cet, cette. <em><strong>Ces</strong> montagnes, là-bas.</em></li>
<li><strong>ses</strong> : pour dire à qui. Au singulier : son, sa. <em>Il range <strong>ses</strong> affaires (les siennes).</em></li>
<li><strong>c'est</strong> : devient « c'était ». <em><strong>C'est</strong> tard.</em></li>
<li><strong>s'est</strong> : devient « s'était ». <em>Elle <strong>s'est</strong> levée.</em></li></ul>
<h4>Autres homophones fréquents</h4>
<table><tr><th>Mots</th><th>Test</th><th>Exemple</th></tr>
<tr><td>ou / où</td><td>ou devient « ou bien » ; où indique un lieu</td><td><strong>Où</strong> vas-tu, à gauche <strong>ou</strong> à droite ?</td></tr>
<tr><td>mes / mais</td><td>mes devient « tes » ; mais devient « pourtant »</td><td><strong>Mes</strong> bottes sont vieilles <strong>mais</strong> solides.</td></tr>
<tr><td>leur / leurs</td><td>devant un verbe, leur devient « lui » et reste invariable ; devant un nom, il s'accorde</td><td>Je <strong>leur</strong> rends <strong>leurs</strong> livres.</td></tr>
<tr><td>peu / peut / peux</td><td>peut devient « pouvait » ; peux va avec je ou tu ; peu s'oppose à beaucoup</td><td>Il <strong>peut</strong> manger un <strong>peu</strong>.</td></tr>
<tr><td>sans / s'en</td><td>sans s'oppose à avec ; s'en devient « m'en »</td><td>Il <strong>s'en</strong> va <strong>sans</strong> bruit.</td></tr>
<tr><td>quel(s), quelle(s) / qu'elle(s)</td><td>qu'elle devient « qu'il »</td><td><strong>Quelle</strong> chance <strong>qu'elle</strong> soit là !</td></tr>
<tr><td>quand / quant / qu'en</td><td>quand devient « lorsque » ; quant est suivi de à ; qu'en = que + en</td><td><strong>Quand</strong> pars-tu ? <strong>Qu'en</strong> dis-tu ? <strong>Quant</strong> à moi, je reste.</td></tr></table>
<h4>Le cas de « tout »</h4>
<p>Dans un groupe nominal, il s'accorde avec le nom : <em>tout le jour, toute la nuit, tous les jours, toutes les nuits</em>.</p>
<div class="exemple">« Il (a/à) perdu (ses/ces) gants ; il ne (se/ce) souvient plus (où/ou). »<br>Il avait perdu : <strong>a</strong>. Les siens : <strong>ses</strong>. Je me souviens : <strong>se</strong>. Un lieu : <strong>où</strong>.</div>
<div class="regle">🔑 Ne choisis jamais au hasard. À la relecture, fais le test de remplacement pour chaque homophone.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Connaître le test de chaque série.</li><li>Choisir le bon mot et expliquer ton choix.</li><li>Relire une dictée en vérifiant les homophones.</li></ul>`},
    {id: "orthographe-lexicale", title: "Orthographe des mots", content: `
<h4>Trois appuis pour bien écrire un mot</h4>
<ul><li>Les <strong>régularités</strong> : beaucoup de mots suivent une règle.</li>
<li>La <strong>famille de mots</strong> : un mot aide à écrire les autres.</li>
<li>La <strong>mémoire</strong> : on apprend par cœur les mots fréquents et irréguliers.</li></ul>
<h4>Les lettres s, c et g</h4>
<ul><li>Entre deux voyelles, le son [s] s'écrit <strong>ss</strong> : <em>poisson</em>. Un seul s donne le son [z] : <em>poison</em>.</li>
<li><strong>c</strong> fait [s] devant e, i, y. Devant a, o, u, il faut une cédille : <em>ceci, façade, leçon, reçu</em>.</li>
<li><strong>g</strong> fait [j] devant e, i, y. Devant a, o, on ajoute un e : <em>pigeon, orangeade</em>.</li>
<li>Pour garder le son [g] devant e, i, on ajoute un u : <em>guitare, guérir</em>.</li></ul>
<h4>La lettre m devant m, b, p</h4>
<p>Devant m, b et p, on écrit m à la place de n : <em>emmener, jambe, tempête, impossible</em>. Quelques exceptions : <em>bonbon, bonbonne, bonbonnière, embonpoint, néanmoins</em>.</p>
<h4>Les accents</h4>
<ul><li>On ne met pas d'accent sur un e devant une double consonne : <em>terre, belle</em>.</li>
<li>L'accent circonflexe rappelle souvent un ancien s : <em>forêt (forestier), hôpital (hospitalier), fête (festin)</em>.</li></ul>
<h4>Trouver une lettre muette</h4>
<p>Cherche un mot de la même famille ou mets le mot au féminin.</p>
<div class="exemple">ran<strong>g</strong> : ranger. do<strong>s</strong> : dossier. plom<strong>b</strong> : plombier. lour<strong>d</strong> : lourde. cham<strong>p</strong> : champêtre. fusi<strong>l</strong> : fusiller. lai<strong>t</strong> : laitier.</div>
<p>Certains mots ont une lettre muette sans explication : <em>toujours, temps, corps, longtemps, printemps</em>. Apprends-les.</p>
<h4>La fin des noms</h4>
<table><tr><th>Son final</th><th>Règle</th><th>Exemples et exceptions</th></tr>
<tr><td>[é], noms féminins</td><td>souvent -ée</td><td>une journée, une idée ; mais une clé</td></tr>
<tr><td>[té], noms féminins</td><td>souvent -té sans e, surtout pour une qualité</td><td>la beauté, la liberté ; mais la dictée, la montée, la jetée, la portée, la pâtée</td></tr>
<tr><td>[eur]</td><td>-eur sans e</td><td>la peur, le bonheur ; mais le beurre, l'heure, la demeure</td></tr>
<tr><td>[oir]</td><td>masculin -oir, féminin -oire</td><td>un miroir, une histoire ; mais un laboratoire, un territoire</td></tr>
<tr><td>[sion]</td><td>-tion, -sion, -ssion</td><td>une addition, une version, une émission</td></tr>
<tr><td>[ail], [eil], [euil]</td><td>masculin -l, féminin -lle</td><td>un réveil, une abeille ; un écureuil, une feuille ; mais un portefeuille</td></tr></table>
<h4>Les adverbes en -ment</h4>
<ul><li>On part souvent du féminin : <em>lente, lentement ; douce, doucement</em>.</li>
<li>Adjectif en -ant : <strong>-amment</strong>. <em>bruyant, bruyamment</em>.</li>
<li>Adjectif en -ent : souvent <strong>-emment</strong>. <em>prudent, prudemment</em> (mais <em>lent, lentement</em>). Les fins -amment et -emment se prononcent pareil.</li></ul>
<h4>Mots invariables à connaître</h4>
<p>ailleurs, alors, après, assez, aujourd'hui, auprès, aussi, aussitôt, autant, autrefois, avant, beaucoup, bientôt, cependant, certes, chez, davantage, dedans, dehors, depuis, dès, désormais, dessous, dessus, devant, durant, enfin, ensuite, entre, envers, guère, hélas, hier, jamais, jusque, loin, longtemps, lorsque, maintenant, malgré, mieux, moins, parfois, parmi, pendant, plusieurs, plutôt, pourtant, presque, puis, puisque, quelquefois, sans, sauf, selon, soudain, souvent, surtout, tant, tard, tôt, toujours, à travers, très, trop, vers, voici, voilà, volontiers.</p>
<div class="regle">🔑 Pour apprendre un mot : je le lis, je repère la difficulté, je l'épelle, je le cache, je l'écris, je vérifie. Je recommence le lendemain.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Utiliser une règle ou un mot de la même famille.</li><li>Écrire sans erreur les mots fréquents et invariables.</li></ul>`},
    {id: "formation-mots", title: "Formation des mots", content: `
<h4>Les morceaux d'un mot</h4>
<p>Beaucoup de mots sont construits à partir d'un <strong>radical</strong>, qui porte le sens principal. On ajoute devant un <strong>préfixe</strong>, derrière un <strong>suffixe</strong>.</p>
<div class="exemple">in + cass + able = incassable<br>préfixe in- (contraire) + radical cass (casser) + suffixe -able (qu'on peut) : « qu'on ne peut pas casser ».</div>
<p>Un mot construit ainsi est un <strong>mot dérivé</strong>. Les mots qui ont le même radical et un lien de sens forment une <strong>famille de mots</strong> : <em>terre, terrain, terrestre, enterrer, atterrir, souterrain</em>. Le radical peut changer un peu : <em>fleur, floral ; mer, marin</em>.</p>
<h4>Les préfixes</h4>
<table><tr><th>Préfixe</th><th>Sens</th><th>Exemples</th></tr>
<tr><td>in-, im-, il-, ir-</td><td>contraire</td><td>inutile, impossible, illisible, irréel</td></tr>
<tr><td>dé-, dés-, mal-, mé-</td><td>contraire, séparation</td><td>défaire, désobéir, malheureux, méconnu</td></tr>
<tr><td>re-, ré-, r-</td><td>à nouveau</td><td>refaire, réécrire, rouvrir</td></tr>
<tr><td>pré-</td><td>avant</td><td>préhistoire, prévoir</td></tr>
<tr><td>sur-, sous-</td><td>au-dessus, au-dessous</td><td>surnaturel, sous-marin</td></tr>
<tr><td>anti-</td><td>contre</td><td>antivol</td></tr>
<tr><td>inter-</td><td>entre</td><td>international</td></tr>
<tr><td>bi-, tri-</td><td>deux, trois</td><td>bicolore, triangle</td></tr></table>
<h4>Les suffixes</h4>
<p>Le suffixe change souvent la classe du mot.</p>
<table><tr><th>Suffixe</th><th>Ce qu'il forme</th><th>Exemples</th></tr>
<tr><td>-tion, -age, -ment, -ure</td><td>nom d'action ou de résultat</td><td>construction, jardinage, rangement, blessure</td></tr>
<tr><td>-eur, -euse, -ier, -ière, -iste</td><td>nom de personne, de métier</td><td>danseuse, pompier, dentiste</td></tr>
<tr><td>-té, -esse, -eur</td><td>nom de qualité</td><td>bonté, souplesse, douceur</td></tr>
<tr><td>-able, -ible</td><td>adjectif : qu'on peut</td><td>lavable, lisible</td></tr>
<tr><td>-eux, -al, -ique</td><td>adjectif</td><td>courageux, régional, magique</td></tr>
<tr><td>-ment</td><td>adverbe de manière</td><td>calmement</td></tr>
<tr><td>-ette, -eau, -on</td><td>diminutif : plus petit</td><td>maisonnette, renardeau, ourson</td></tr></table>
<h4>Mots composés et éléments des mots savants</h4>
<ul><li>Un <strong>mot composé</strong> assemble deux mots : <em>porte-clés, arc-en-ciel, pomme de terre</em>.</li>
<li>Certains <strong>éléments</strong> reviennent dans beaucoup de mots des sciences, de la géographie ou de l'histoire. Les connaître aide à comprendre un mot inconnu.</li></ul>
<table><tr><th>Élément</th><th>Sens</th><th>Exemples</th></tr>
<tr><td>bio</td><td>vie</td><td>biologie, biographie</td></tr>
<tr><td>graph</td><td>écrire</td><td>orthographe, graphique</td></tr>
<tr><td>télé</td><td>loin</td><td>téléphone, télescope</td></tr>
<tr><td>phon</td><td>son, voix</td><td>phonétique</td></tr>
<tr><td>hydr</td><td>eau</td><td>hydraulique, hydrater</td></tr>
<tr><td>-vore</td><td>qui mange</td><td>carnivore, herbivore</td></tr>
<tr><td>poly</td><td>plusieurs</td><td>polygone</td></tr></table>
<p>Pour trouver le sens d'un élément, je <strong>compare</strong> des mots qui se ressemblent.</p><div class="exemple"><em>herbivore</em> (qui mange de l'herbe) et <em>herbicide</em> (qui tue les mauvaises herbes) : herbi- veut dire « herbe ».<br><em>herbicide</em> et <em>insecticide</em> (qui tue les insectes) : <strong>-cide</strong> veut dire « qui tue ». Il s'écrit toujours avec un c.</div>
<h4>Comprendre un mot inconnu</h4>
<ul><li>1. Je relis la phrase et celles d'à côté : le contexte donne des indices.</li>
<li>2. Je découpe le mot : préfixe, radical, suffixe.</li>
<li>3. Je pense à un mot de la même famille.</li>
<li>4. Je propose un sens, je le teste dans la phrase, puis je vérifie dans le dictionnaire.</li></ul>
<div class="exemple">« Cette encre est <strong>indélébile</strong> : même après trois lavages, la tache reste. » Le contexte explique : qui ne peut pas s'effacer. Le préfixe in- annonce un contraire.</div>
<div class="regle">🔑 Pièges : toutes les premières lettres ne sont pas des préfixes. Dans <em>regarder</em>, on ne « garde » pas à nouveau ; dans <em>image</em>, il n'y a pas de contraire. Vérifie que le mot qui reste existe et que le sens est logique. Et <em>terrible</em> n'est pas de la famille de <em>terre</em>.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Découper un mot dérivé et expliquer son sens.</li><li>Réunir une famille de mots.</li><li>Deviner le sens d'un mot avec le contexte et sa construction.</li></ul>`},
    {id: "sens-mots", title: "Sens des mots et dictionnaire", content: `
<h4>La polysémie</h4>
<p>Un mot <strong>polysémique</strong> a plusieurs sens. C'est le cas de la plupart des mots courants. Le <strong>contexte</strong> indique le bon sens.</p>
<div class="exemple">« racine »<br>En sciences : la partie d'une plante qui est souvent dans la terre.<br>En français : la partie ancienne d'un mot, qui porte son sens.<br>Chez le dentiste : la partie de la dent cachée dans la gencive.</div>
<p>Dans chaque matière, un mot peut avoir un sens spécial : <em>sommet</em> (d'une montagne, d'un triangle), <em>milieu</em> (d'un segment, milieu naturel), <em>produit</em> (résultat d'une multiplication, objet fabriqué), <em>accord</em> (en grammaire, en musique).</p>
<h4>Un verbe, plusieurs constructions</h4><p>Le sens d'un verbe peut changer avec la <strong>préposition</strong> qui le suit.</p><div class="exemple"><em>tenir un sac</em> : l'avoir dans la main.<br><em>tenir à son vélo</em> : y être attaché.<br><em>tenir de sa mère</em> : lui ressembler.<br><em>tenir dans une boîte</em> : pouvoir y entrer.</div><p>Quand tu apprends un verbe, note-le avec sa préposition et une phrase.</p>
<h4>Sens propre et sens figuré</h4>
<ul><li>Le <strong>sens propre</strong> est le sens premier, concret : <em>dévorer une proie</em>.</li>
<li>Le <strong>sens figuré</strong> est une image : <em>dévorer un livre</em> (le lire très vite).</li></ul>
<p>Des expressions entières ont un sens figuré : <em>avoir la tête dans les nuages</em> (être distrait), <em>donner sa langue au chat</em> (renoncer à deviner), <em>mettre la main à la pâte</em> (participer au travail).</p>
<h4>Les relations entre les mots</h4>
<table><tr><th>Relation</th><th>Définition</th><th>Exemples</th></tr>
<tr><td>Synonymes</td><td>sens proche, même classe</td><td>courageux, brave, vaillant</td></tr>
<tr><td>Antonymes</td><td>sens contraire, même classe</td><td>généreux, avare ; possible, impossible</td></tr>
<tr><td>Homonymes</td><td>même prononciation, sens différents</td><td>vert, verre, vers, ver ; mer, mère, maire</td></tr>
<tr><td>Mot générique (hyperonyme) et mots particuliers (hyponymes)</td><td>une étiquette qui regroupe</td><td>outil : marteau, scie, tournevis</td></tr>
<tr><td>Champ lexical</td><td>mots qui parlent du même thème</td><td>la mer : vague, marée, voile, naviguer, salé</td></tr></table>
<p>Deux synonymes ne sont pas toujours interchangeables. Le sens peut être plus ou moins fort : <em>content, heureux, ravi</em>. Et le synonyme dépend du contexte : une boisson <em>fraîche</em> est froide, mais une nouvelle <em>fraîche</em> est récente.</p>
<h4>Les registres de langue</h4>
<ul><li><strong>Familier</strong> : avec des amis. <em>un bouquin, la bouffe</em>.</li>
<li><strong>Courant</strong> : dans la vie de tous les jours. <em>un livre, la nourriture</em>.</li>
<li><strong>Soutenu</strong> : dans une lettre officielle, un texte littéraire. <em>un ouvrage, un mets</em>.</li></ul>
<h4>Quelques images littéraires</h4>
<ul><li><strong>Comparaison</strong>, avec « comme » ou « tel » : <em>La lune brille comme une pièce d'argent.</em></li>
<li><strong>Métaphore</strong>, sans mot de comparaison : <em>La lune est une pièce d'argent.</em></li>
<li><strong>Personnification</strong> : <em>La lune nous sourit.</em></li></ul>
<h4>Se servir du dictionnaire</h4>
<ul><li>1. Je cherche la forme de base : infinitif pour un verbe, masculin singulier pour un adjectif.</li>
<li>2. Je suis l'ordre alphabétique et je m'aide des mots repères en haut des pages.</li>
<li>3. Je lis toutes les définitions, qui sont numérotées, et je choisis celle qui va avec ma phrase.</li></ul>
<p>Un article donne l'orthographe, la classe (n. m. = nom masculin, n. f. = nom féminin, v. = verbe, adj. = adjectif, adv. = adverbe), les sens, des exemples, parfois des synonymes, des contraires et l'origine du mot.</p>
<div class="regle">🔑 Quand tu apprends un mot nouveau, note-le en réseau : sa définition, sa famille, un synonyme, un contraire, une phrase. Puis réutilise-le à l'oral et à l'écrit. C'est ainsi qu'on le retient.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Trouver le bon sens d'un mot selon le contexte ou la matière.</li><li>Donner un synonyme précis et un antonyme.</li><li>Utiliser un dictionnaire rapidement.</li></ul>`},
    {id: "lecture", title: "Comprendre un texte", content: `
<h4>Trouver l'essentiel</h4>
<p>Comprendre un texte, c'est se faire un film dans la tête. Pour un récit, réponds à ces questions : <strong>Qui</strong> sont les personnages ? <strong>Où</strong> et <strong>quand</strong> cela se passe-t-il ? <strong>Que</strong> veut le personnage ? Quel <strong>problème</strong> rencontre-t-il ? <strong>Comment</strong> l'histoire finit-elle ?</p>
<h4>Explicite et implicite</h4>
<ul><li>Une information <strong>explicite</strong> est écrite dans le texte. On peut la souligner.</li>
<li>Une information <strong>implicite</strong> n'est pas écrite. Il faut la deviner avec des indices et avec ce que l'on sait déjà. Cela s'appelle faire une <strong>inférence</strong>.</li></ul>
<div class="exemple">« La fermière rentra, posa son parapluie trempé et se frotta les mains près du poêle. »<br>Explicite : elle a un parapluie.<br>Implicite : il pleut (parapluie trempé) et il fait froid (elle se réchauffe les mains).</div>
<h4>Suivre les personnages et les liens</h4>
<p>Cherche qui se cache derrière les pronoms et les autres mots : <em>le roi, il, ce vieil homme, le souverain</em> peuvent désigner la même personne. Repère aussi les mots de liaison : <em>d'abord, ensuite, enfin</em> (ordre), <em>car, parce que</em> (cause), <em>donc</em> (conséquence), <em>mais, pourtant</em> (opposition).</p>
<h4>Suivre le temps du récit</h4><p>L'histoire n'est pas toujours racontée dans l'ordre. Je repère les indices : dates, mots de temps (<em>la veille, trois ans plus tard</em>) et temps des verbes.</p><ul><li><strong>Retour en arrière</strong> : le récit raconte ce qui s'est passé avant. Il explique souvent un secret ou un caractère.</li><li><strong>Saut en avant</strong> : le récit passe vite sur une période où il ne se passe rien d'important.</li></ul><div class="exemple">« Sami fixait la vieille boussole. Son grand-père la lui avait donnée l'été d'avant. Deux jours plus tard, il embarqua. »<br>Dans l'ordre : 1. le grand-père donne la boussole ; 2. Sami la regarde ; 3. il embarque.<br>« l'été d'avant » et « avait donnée » montrent un retour en arrière. « Deux jours plus tard » montre un saut en avant.</div>
<h4>Restituer l'essentiel : exemple</h4>
<div class="exemple">Texte : « Le vieux pêcheur remonta son filet, vide encore. Il soupira, compta ses pièces, puis décrocha du mur la montre de son père et partit vers la ville. »<br>L'essentiel : un pêcheur pauvre, qui ne prend plus de poisson, part sans doute vendre la montre de son père.<br>C'est écrit : le filet est vide, il compte ses pièces. C'est à deviner : il manque d'argent et il va vendre la montre, même si cela le rend triste (il soupire).</div>
<p>Pour un texte long, je travaille paragraphe par paragraphe : je choisis deux ou trois <strong>mots-clés</strong>, puis j'invente un <strong>titre court</strong>.</p><div class="exemple">Paragraphe : « L'hiver, la marmotte dort dans son terrier. Son cœur bat très lentement. Elle vit sur ses réserves de graisse. »<br>Mots-clés : marmotte, hiver, dort, réserves. Titre : <strong>L'hibernation de la marmotte</strong>.<br>« Son cœur » ne convient pas comme titre : c'est un détail.</div>
<h4>Les grands genres littéraires</h4>
<table><tr><th>Genre</th><th>Comment le reconnaître</th></tr>
<tr><td>Conte</td><td>récit dans un temps lointain (« Il était une fois »), héros, épreuves, souvent de la magie</td></tr>
<tr><td>Fable</td><td>court récit, souvent en vers, avec des animaux qui parlent et une morale</td></tr>
<tr><td>Roman</td><td>long récit imaginaire en chapitres : aventures, policier, historique, science-fiction</td></tr>
<tr><td>Nouvelle</td><td>récit court, peu de personnages, fin souvent surprenante</td></tr>
<tr><td>Mythe, légende</td><td>récit très ancien avec des dieux, des héros, des êtres fabuleux</td></tr>
<tr><td>Poésie</td><td>vers, strophes, rimes parfois, images, jeu sur les sons</td></tr>
<tr><td>Théâtre</td><td>dialogues à jouer : actes, scènes, nom du personnage devant chaque réplique, didascalies (indications de jeu)</td></tr>
<tr><td>Bande dessinée</td><td>planches, cases, bulles</td></tr>
<tr><td>Documentaire</td><td>textes qui expliquent le monde réel</td></tr></table>
<h4>Lire un document composite</h4>
<p>Un <strong>document composite</strong> mélange plusieurs éléments : titre, sous-titres, texte, photo, légende, carte, schéma, tableau, graphique, encadré.</p>
<ul><li>1. Je regarde le document en entier et je nomme chaque élément.</li>
<li>2. Je lis le titre pour trouver le sujet.</li>
<li>3. Je lis la question, puis je cherche dans quel élément se trouve la réponse.</li>
<li>4. Je réunis les informations de plusieurs éléments.</li></ul>
<h4>Comparer deux documents</h4>
<p>Cherche ce qu'ils ont en commun, puis ce que chacun apporte en plus.</p>
<div class="exemple">Document 1, un récit : « Le berger conduisit ses bêtes vers les hauteurs dès les premiers jours de juin. »<br>Document 2, un texte documentaire : « En été, l'herbe des vallées sèche, mais celle des montagnes reste verte. »<br>Question : pourquoi le berger monte-t-il ? Réponse en réunissant les deux : pour que ses bêtes trouvent de l'herbe verte en été.</div>
<h4>Répondre à une question sur un texte</h4>
<p>Fais une phrase complète, reprends les mots de la question, et <strong>justifie</strong> : « Je le sais car le texte dit que… ». Tu peux aussi donner ton avis, en l'expliquant, et relier le texte à un autre livre, à un film ou à ce que tu as vécu.</p>
<h4>Lire à voix haute</h4>
<p>Je prépare : je marque les pauses aux signes de ponctuation et entre les groupes de mots, et je repère les <strong>liaisons</strong> (<em>les‿oiseaux, ils‿arrivent</em>). Je change ma voix pour les dialogues, je varie le rythme et le volume. Objectif en fin d'année : environ 120 mots par minute.</p>
<div class="regle">🔑 Pièges : ne réponds pas de mémoire, retourne dans le texte. N'invente pas : une inférence s'appuie toujours sur un indice.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Raconter l'essentiel d'un texte.</li><li>Trouver une information explicite et une information implicite.</li><li>Reconnaître un genre et dire pourquoi.</li><li>Combiner les informations de plusieurs documents.</li></ul>`},
    {id: "ecriture", title: "Écrire et améliorer un texte", content: `
<h4>Les quatre étapes</h4>
<ul><li>1. <strong>Préparer</strong> : je lis la consigne, je souligne les mots importants, je note mes idées au brouillon et je les mets en ordre.</li>
<li>2. <strong>Écrire</strong> un premier jet.</li>
<li>3. <strong>Relire et améliorer</strong>, avec les conseils d'un adulte ou d'un camarade.</li>
<li>4. <strong>Recopier</strong> proprement.</li></ul>
<h4>Un texte cohérent</h4>
<p>Un texte est <strong>cohérent</strong> quand les idées s'enchaînent sans se contredire.</p>
<ul><li>Une idée principale par <strong>paragraphe</strong>. On va à la ligne pour une nouvelle idée.</li>
<li>Des <strong>mots de liaison</strong> : d'abord, puis, ensuite, enfin ; car, parce que ; donc, c'est pourquoi ; mais, cependant ; par exemple.</li>
<li>Des <strong>reprises</strong> pour éviter les répétitions : <em>le lion, il, le fauve, cet animal</em>.</li>
<li>Les pronoms <strong>celui-ci, celle-ci, ceux-ci, celles-ci</strong> reprennent le dernier nom cité : <em>Le chat guette la souris. <strong>Celle-ci</strong> se cache.</em> Celle-ci = la souris.</li>
<li>Les mêmes temps du début à la fin.</li></ul>
<h4>La ponctuation</h4>
<table><tr><th>Signe</th><th>Rôle</th></tr>
<tr><td>.</td><td>termine une phrase</td></tr>
<tr><td>,</td><td>sépare des mots, ou un complément placé au début</td></tr>
<tr><td>:</td><td>annonce une liste, une explication ou des paroles</td></tr>
<tr><td>« »</td><td>encadrent des paroles</td></tr>
<tr><td>…</td><td>phrase ou liste inachevée</td></tr></table>
<p>La virgule a d'autres rôles utiles :</p><ul><li>elle détache la personne à qui l'on parle : <em><strong>Lina,</strong> viens voir !</em></li><li>elle détache l'<strong>incise</strong>, la petite partie qui dit qui parle. Le sujet y est après le verbe : <em>Il est tard<strong>,</strong> dit-elle.</em></li><li>elle relie deux phrases courtes sans mot de liaison : <em>La pluie tombe<strong>,</strong> le vent souffle.</em></li></ul>
<h4>Raconter, décrire, faire parler</h4>
<ul><li><strong>Raconter</strong> : situation de départ, problème, actions, solution, situation finale.</li>
<li><strong>Décrire</strong> : je choisis un ordre (de haut en bas, du plus près au plus loin). J'utilise des adjectifs, des compléments du nom et les cinq sens.</li>
<li><strong>Faire parler</strong> : deux-points, guillemets, un tiret et une nouvelle ligne quand la personne qui parle change, et un verbe de parole précis : <em>murmurer, répondre, s'écrier, demander</em>.</li></ul>
<div class="exemple">Le capitaine pointa l'horizon et s'écria :<br>« Terre !<br>– Où donc ? demanda le mousse.<br>– Là-bas, derrière la brume. »</div>
<h4>Imaginer une suite enrichie</h4>
<p>Je garde les personnages, le narrateur et les temps du texte. J'ajoute un court passage de <strong>description</strong> ou de <strong>dialogue</strong>, sans oublier de faire avancer l'histoire.</p>
<div class="exemple">Début donné : « Zoé poussa la porte du grenier. »<br>Suite : « Une odeur de poussière flottait entre les malles grises. Soudain, une petite voix murmura :<br>– Enfin, tu es venue !<br>Zoé recula d'un pas. »</div>
<h4>Expliquer et donner son avis</h4>
<p>Pour donner ton avis, suis ce plan : je dis ce que je pense, je donne une raison, je l'appuie sur un exemple ou un document, je nuance.</p>
<div class="exemple">« <strong>À mon avis</strong>, le loup du conte n'est pas vraiment méchant. <strong>En effet</strong>, le texte dit qu'il n'a rien mangé depuis dix jours. <strong>Cependant</strong>, il ment aux chevreaux. <strong>C'est pourquoi</strong> on se méfie de lui. »</div>
<p>Pour décrire une expérience de sciences, écris dans l'ordre : la question, le matériel, les étapes, ce que l'on observe, la conclusion.</p>
<h4>Résumer une leçon</h4>
<ul><li>1. Je cherche les mots-clés.</li><li>2. Je barre les détails et les exemples.</li><li>3. Je redis l'essentiel avec mes mots, en quelques phrases, ou dans un schéma avec des flèches.</li></ul>
<h4>La grille de relecture</h4>
<ul><li>Ai-je respecté la consigne ? Comprend-on tout ?</li>
<li>Y a-t-il une majuscule et un point à chaque phrase ?</li>
<li>Le verbe est-il accordé avec son sujet ?</li>
<li>Les groupes nominaux sont-ils accordés ?</li>
<li>Les participes passés et les homophones sont-ils justes ?</li></ul>
<div class="regle">🔑 Améliorer un texte, c'est : <strong>ajouter</strong> une précision, <strong>supprimer</strong> une répétition, <strong>remplacer</strong> un mot vague (faire, dire, chose, il y a), <strong>déplacer</strong> un groupe. Relis plusieurs fois, en cherchant une seule sorte d'erreur à la fois.</div>
<div class="exemple">Avant : « Il y a une maison. La maison est grande. Il y a un chat. »<br>Après : « Au bout du chemin se dresse une grande maison. Un chat roux dort sur le seuil. »</div>
<p>Pour copier vite et sans faute, lis un groupe de mots entier, retiens-le, écris-le sans regarder, puis vérifie.</p>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Utiliser un brouillon.</li><li>Écrire une description, un dialogue, une explication, un avis.</li><li>Résumer une leçon.</li><li>Corriger et enrichir ton texte.</li></ul>`},
    {id: "culture-litteraire", title: "Personnages, mondes et valeurs", content: `
<h4>Lire en se posant des questions</h4>
<p>Au cours moyen, les lectures suivent de grands thèmes : les héros, le merveilleux et l'étrange, les autres vies, la morale, la poésie, la découverte de soi. Au CM2, tu compares les œuvres et tu justifies ton avis.</p>
<h4>Qu'est-ce qui fait un héros ?</h4>
<p>Le mot « héros » a deux sens : le <strong>personnage principal</strong> d'une histoire, et une personne <strong>admirée</strong> pour son courage. Un personnage principal peut donc n'avoir rien d'extraordinaire.</p>
<table><tr><th>Œuvre</th><th>Personnage</th><th>Force</th><th>Fragilité</th></tr>
<tr><td>L'Odyssée, épopée attribuée à Homère (Antiquité)</td><td>Ulysse</td><td>ruse, persévérance</td><td>orgueil</td></tr>
<tr><td>Le Roman de Renart (Moyen Âge)</td><td>Renart, le goupil</td><td>intelligence, parole habile</td><td>il ment et trompe</td></tr>
<tr><td>Les Misérables, roman de Victor Hugo (1862)</td><td>Cosette</td><td>douceur, patience</td><td>enfant pauvre et maltraitée</td></tr></table>
<p>Une <strong>épopée</strong> est un long récit ancien, souvent en vers, qui raconte les exploits d'un héros.</p>
<div class="exemple">Prisonnier du Cyclope Polyphème, Ulysse lui dit qu'il s'appelle « Personne ». Blessé, le Cyclope crie que « Personne » lui fait du mal : aucun voisin ne vient l'aider. Ulysse gagne par la ruse, pas par la force. Mais ensuite, par orgueil, il crie son vrai nom, et il en sera puni.</div>
<h4>Merveilleux ou étrange ?</h4>
<ul><li>Dans le <strong>merveilleux</strong>, la magie fait partie du monde du récit. Personne ne s'en étonne. C'est le monde des contes.</li>
<li>Dans l'<strong>étrange</strong>, un événement inexplicable trouble un monde ordinaire. Le personnage et le lecteur hésitent : rêve, erreur ou mystère ?</li></ul>
<p>Repère les mots qui créent le doute ou la peur : <em>il lui sembla que, peut-être, une ombre, un murmure</em>.</p>
<h4>Entrer dans une autre vie</h4>
<p>Tu peux <strong>t'identifier</strong> à un personnage, ou prendre tes distances. Demande-toi : qu'aurais-je fait à sa place, à son époque ? Ressentir ce que vit un autre, c'est l'<strong>empathie</strong>.</p>
<h4>Comprendre et discuter la morale</h4>
<p>La morale est parfois <strong>explicite</strong> (écrite), parfois <strong>implicite</strong> (à trouver). Les récits interrogent des valeurs : justice, liberté, tolérance, respect des différences, protection de l'environnement.</p>
<ul><li>1. Que fait le personnage, et pourquoi ?</li>
<li>2. Quelles sont les conséquences, pour lui et pour les autres ?</li>
<li>3. Quelle valeur est respectée ou oubliée ?</li>
<li>4. Suis-je d'accord ? Je justifie.</li></ul>
<div class="exemple">Dans « La Cigale et la Fourmi » de La Fontaine, la fourmi refuse d'aider la cigale affamée. On peut y voir un conseil : il faut être prévoyant. On peut aussi penser que la fourmi manque de générosité. Les deux avis se défendent avec le texte.</div>
<h4>Se construire au contact des autres</h4>
<p>Un personnage évolue au fil des rencontres, des conflits et des choix. Dans <em>La Belle et la Bête</em>, conte de Jeanne-Marie Leprince de Beaumont, Belle apprend à voir la bonté derrière une apparence effrayante.</p>
<h4>Relier les œuvres</h4>
<p>Compare avec un autre livre, un film, un tableau : même thème ? même type de héros ? même fin ?</p>
<p>Un <strong>carnet de lecture</strong> aide à s'en souvenir. Pour chaque livre, je note le titre, l'auteur, une phrase que j'aime, ce que j'ai ressenti, mon avis sur un personnage et un lien avec une autre œuvre.</p>
<div class="exemple">« Ulysse et Renart sont tous deux rusés. Mais Ulysse ruse pour sauver ses compagnons et rentrer chez lui, alors que Renart ruse souvent pour voler de la nourriture. »</div>
<div class="regle">🔑 Pièges fréquents :<br>1. Ne juge pas un personnage sans citer une de ses actions.<br>2. Ne confonds pas le résumé (ce qui arrive) et l'interprétation (ce que cela veut dire).<br>3. Merveilleux ne veut pas dire ici « très beau », mais « où la magie est normale ».</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Expliquer les forces, les fragilités et les motivations d'un personnage.</li><li>Distinguer merveilleux et étrange.</li><li>Discuter une morale avec des preuves.</li><li>Comparer deux œuvres.</li></ul>`},
    {id: "poesie", title: "Poésie : sons, images, émotions", content: `
<h4>La forme d'un poème</h4>
<ul><li>Un <strong>vers</strong> est une ligne. Une <strong>strophe</strong> est un groupe de vers : deux vers forment un <strong>distique</strong>, trois un <strong>tercet</strong>, quatre un <strong>quatrain</strong>.</li>
<li>Les <strong>rimes</strong> sont suivies (AABB), croisées (ABAB) ou embrassées (ABBA).</li>
<li>Un poème en <strong>vers libres</strong> n'a ni rimes obligatoires ni longueur régulière.</li></ul>
<h4>Compter les syllabes</h4>
<p>On compte les syllabes que l'on prononce. Le <strong>e</strong> final ne compte pas en fin de vers, ni devant une voyelle. Un vers de 8 syllabes est un <strong>octosyllabe</strong>, de 12 un <strong>alexandrin</strong>.</p>
<div class="exemple">« Demain, dès l'aube, à l'heure où blanchit la campagne » (Victor Hugo)<br>De / main / dès / l'au / b(e) à / l'heu / r(e) où / blan / chit / la / cam / pagn(e) : 12 syllabes, c'est un alexandrin.</div>
<h4>Les sons</h4>
<ul><li>Répéter une consonne : <em>Le <strong>s</strong>erpent <strong>s</strong>iffle <strong>s</strong>ur le <strong>s</strong>able <strong>s</strong>ec.</em> On croit entendre l'animal.</li>
<li>Répéter une voyelle : <em>La l<strong>ou</strong>rde r<strong>ou</strong>e t<strong>ou</strong>rne.</em> Le vers paraît lent.</li></ul>
<h4>Les images</h4>
<table><tr><th>Image</th><th>Définition</th><th>Exemple</th></tr>
<tr><td>Comparaison</td><td>rapproche deux choses avec comme, tel, pareil à</td><td>La mer est comme un miroir.</td></tr>
<tr><td>Métaphore</td><td>rapproche sans mot de comparaison</td><td>La mer est un miroir.</td></tr>
<tr><td>Personnification</td><td>donne à une chose des actions humaines</td><td>La mer chuchote.</td></tr></table>
<div class="exemple">« Il pleure dans mon cœur<br>Comme il pleut sur la ville » (Paul Verlaine)<br>Le poète compare sa tristesse à la pluie. Il joue sur deux mots qui se ressemblent : pleure et pleut. « Il pleure » est construit comme « il pleut », ce qui est inhabituel.</div>
<h4>S'écarter de la règle</h4>
<p>Le poète peut changer l'ordre des mots, supprimer la ponctuation, inventer un mot, donner un sens nouveau à un mot connu. Cet <strong>écart</strong> est voulu. Pour l'expliquer, dis ce qu'on attendait, ce que le poète a écrit, et l'effet.</p>
<div class="exemple">« Le silence grignote la nuit. » On attend « la souris grignote le pain ». Ici, le silence devient un petit animal : on sent le temps passer doucement.</div>
<h4>Des poèmes de toutes les époques</h4>
<p>La poésie traverse les siècles : Louise Labé au XVIe siècle, Jean de La Fontaine au XVIIe, Marceline Desbordes-Valmore, Victor Hugo et Paul Verlaine au XIXe, et les poètes d'aujourd'hui. Les sujets reviennent : l'amour, la nature, le temps, l'absence.</p>
<h4>Parler d'un poème</h4>
<ul><li>1. Ce que je ressens : <em>calme, tristesse, surprise, joie</em>.</li>
<li>2. Les mots ou les sons qui me le font ressentir.</li>
<li>3. L'image qui me plaît le plus, et pourquoi.</li></ul>
<h4>Écrire à son tour</h4>
<p>Choisis une contrainte : commencer chaque vers par le même mot, finir par une rime, ou transformer un objet en personne. Écris, lis à voix haute, puis améliore les sons.</p>
<div class="regle">🔑 Pièges fréquents :<br>1. Une strophe n'est pas un paragraphe : ses lignes sont des vers.<br>2. « Comme » peut introduire une cause : <em>Comme il pleut, je rentre.</em> Ce n'est pas une comparaison.<br>3. Nommer une image ne suffit pas : explique son effet.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Décrire la forme d'un poème.</li><li>Reconnaître comparaison, métaphore et personnification.</li><li>Dire ton émotion en t'appuyant sur les mots.</li><li>Écrire un court poème en jouant avec la langue.</li></ul>`},
    {id: "vocabulaire-matieres", title: "Vocabulaire des matières", content: `
<h4>Le mot précis</h4>
<p>Chaque matière a son vocabulaire. Employer le mot juste rend tes réponses plus claires. Ces listes sont des exemples à compléter avec les mots de ta classe.</p>
<table><tr><th>Matière</th><th>Mot</th><th>Sens</th></tr>
<tr><td>Mathématiques</td><td>quotient</td><td>résultat d'une division</td></tr>
<tr><td>Mathématiques</td><td>aire</td><td>mesure d'une surface</td></tr>
<tr><td>Sciences</td><td>conducteur</td><td>qui laisse passer le courant électrique ou la chaleur</td></tr>
<tr><td>Sciences</td><td>fermentation</td><td>transformation d'un aliment par des êtres microscopiques</td></tr>
<tr><td>Histoire</td><td>république</td><td>État où le pouvoir n'appartient pas à un roi et où le chef de l'État ne l'est pas par héritage</td></tr>
<tr><td>Histoire</td><td>armistice</td><td>accord qui arrête les combats</td></tr>
<tr><td>Géographie</td><td>agglomération</td><td>ville et ses banlieues</td></tr>
<tr><td>Enseignement moral et civique</td><td>laïcité</td><td>principe qui garantit la liberté de croire ou de ne pas croire, avec un État neutre envers les religions</td></tr>
<tr><td>Arts</td><td>nature morte</td><td>image qui représente des objets, des fruits ou des fleurs</td></tr></table>
<h4>Un mot, plusieurs matières</h4>
<table><tr><th>Mot</th><th>Un sens</th><th>Un autre sens</th></tr>
<tr><td>révolution</td><td>histoire : changement brutal de pouvoir</td><td>astronomie : tour complet d'un astre autour d'un autre</td></tr>
<tr><td>solution</td><td>mathématiques : réponse d'un problème</td><td>sciences : liquide où une matière est dissoute</td></tr>
<tr><td>cellule</td><td>sciences : très petit élément qui forme les êtres vivants</td><td>petite pièce d'une prison ; case d'un tableur</td></tr>
<tr><td>base</td><td>géométrie : côté ou face choisis pour calculer</td><td>lieu où s'installent des soldats ou des savants</td></tr></table>
<h4>Quand le mot ne désigne plus la chose</h4>
<p>Dans une image, une expression ou un poème, le mot ne désigne plus l'objet concret. Il garde seulement une idée.</p>
<div class="exemple">« Il a un cœur de pierre. » On ne parle ni d'un organe ni d'un caillou. Le cœur représente les sentiments, la pierre représente la dureté : il est insensible.<br>« Une pluie de critiques » : il n'y a pas d'eau, mais l'idée d'une grande quantité qui tombe.</div>
<p>Les jeux de mots utilisent deux sens à la fois : <em>« Le boulanger est dans le pétrin. »</em> Le pétrin sert à pétrir la pâte, et « être dans le pétrin » veut dire avoir des ennuis.</p>
<h4>Les expressions toutes faites</h4>
<p>Certains groupes de mots forment une seule unité de sens : <em>une poule mouillée</em> (une personne peureuse), <em>sur un pied d'égalité</em> (à égalité), <em>donner son feu vert à</em> (autoriser). On les apprend en entier, avec leur préposition.</p>
<h4>Organiser les mots en réseau</h4>
<ul><li>Du général au particulier : <em>siège</em> est l'<strong>hyperonyme</strong> (mot générique) ; <em>tabouret, banc, chaise</em> sont ses <strong>hyponymes</strong> (mots particuliers).</li>
<li>En emboîtant : <em>animal, mammifère, félin, chat</em>.</li>
<li>Par degré : <em>murmurer, parler, crier, hurler</em>.</li>
<li>Par opposition : <em>solide, fragile</em>.</li>
<li>Par famille : <em>république, républicain</em>.</li></ul>
<h4>Choisir son dictionnaire</h4>
<table><tr><th>Dictionnaire</th><th>Ce que j'y trouve</th></tr>
<tr><td>de langue</td><td>sens, orthographe, classe, exemples</td></tr>
<tr><td>des synonymes</td><td>mots de sens proche, contraires</td></tr>
<tr><td>encyclopédique</td><td>personnes, lieux, événements, explications</td></tr>
<tr><td>bilingue</td><td>traduction dans une autre langue</td></tr></table>
<p>Ils existent sur papier et en ligne. Avant de l'ouvrir, essaie de deviner le sens, puis vérifie.</p>
<div class="regle">🔑 Pièges fréquents :<br>1. Un mot courant peut avoir un sens spécial dans une leçon.<br>2. Ne traduis pas une expression mot à mot.<br>3. Un synonyme trouvé dans le dictionnaire doit être essayé dans ta phrase.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Employer le mot précis d'une matière.</li><li>Donner deux sens d'un mot et choisir le bon.</li><li>Expliquer une expression imagée ou un jeu de mots.</li><li>Choisir et utiliser un dictionnaire.</li></ul>`},
    {id: "ecrire-apprendre", title: "Écrire pour comparer et apprendre", content: `
<h4>Écrire pour comparer deux documents</h4>
<p>Méthode : 1) je note la nature et la source de chaque document ; 2) je choisis des points de comparaison ; 3) je remplis un tableau ; 4) j'écris les ressemblances, puis les différences.</p>
<div class="exemple">Document 1, témoignage inventé : « Dans mon village, en 1900, nous allions chercher l'eau au puits avant l'école. »<br>Document 2, texte documentaire : « Vers 1900, beaucoup de villages n'avaient pas l'eau courante. Les habitants utilisaient des puits et des fontaines. »</div>
<table><tr><th>Point comparé</th><th>Document 1</th><th>Document 2</th></tr>
<tr><td>Nature</td><td>témoignage</td><td>texte documentaire</td></tr>
<tr><td>Sujet</td><td>l'eau dans un village</td><td>l'eau dans les villages</td></tr>
<tr><td>Ce qu'il apporte</td><td>les enfants aidaient</td><td>c'était courant ; il y avait aussi des fontaines</td></tr></table>
<div class="exemple">Texte obtenu : « Les deux documents parlent de l'eau vers 1900. <strong>Tous les deux</strong> disent qu'on utilisait des puits. Le premier raconte la vie d'un enfant, <strong>alors que</strong> le second donne une information générale. »</div>
<p>Mots utiles : <em>tous les deux, de même, comme</em> (ressemblance) ; <em>alors que, tandis que, au contraire, en revanche</em> (différence).</p>
<h4>Expliquer un point de vue avec plusieurs documents</h4>
<ul><li>1. Je donne mon idée.</li><li>2. Je l'appuie sur le premier document : <em>D'après le document 1, …</em></li><li>3. Je complète avec le second : <em>Le document 2 confirme que …</em></li><li>4. Je nuance ou je conclus.</li></ul>
<div class="exemple">« Je pense que la vie quotidienne demandait beaucoup d'efforts. D'après le document 1, les enfants portaient l'eau avant l'école. Le document 2 confirme que beaucoup de villages n'avaient pas l'eau courante. Cependant, ces documents ne parlent pas des grandes villes. »</div>
<h4>Résumer une leçon en schéma</h4>
<p>Un schéma montre les liens entre les idées. Je mets le mot principal au centre ou en haut, j'écris des mots-clés, et je trace des flèches qui ont un sens : cause, étape, partie.</p>
<div class="exemple">Leçon sur les temps composés :<br>temps composé → auxiliaire + participe passé<br>auxiliaire au présent → passé composé<br>auxiliaire à l'imparfait → plus-que-parfait</div>
<p>Vérification : en regardant seulement le schéma, suis-je capable de raconter la leçon ?</p>
<h4>Écrire les étapes d'une expérience</h4>
<div class="exemple"><strong>Question</strong> : le sel disparaît-il dans l'eau ?<br><strong>Matériel</strong> : un verre d'eau, du sel, une cuillère.<br><strong>Étapes</strong> : d'abord, nous avons versé une cuillère de sel ; ensuite, nous avons mélangé.<br><strong>Observation</strong> : on ne voit plus le sel, mais l'eau est salée.<br><strong>Conclusion</strong> : le sel n'a pas disparu, il s'est dissous.</div>
<h4>Écrire pour appliquer une règle</h4>
<p>Une ou deux phrases suffisent. <em>Consigne : emploie un plus-que-parfait et un sujet inversé.</em> Réponse possible : <em>Sur la table attendaient les gâteaux que Lina avait préparés.</em></p>
<h4>Écouter, parler, débattre</h4>
<ul><li>J'écoute avec un but : repérer qui parle, de quoi, et les idées principales.</li>
<li>Je reconnais ce que fait celui qui parle : il <strong>raconte</strong>, <strong>décrit</strong>, <strong>explique</strong> ou <strong>argumente</strong> (cherche à convaincre).</li>
<li>J'adapte mes mots à la personne : on ne parle pas pareil à un ami et à un public.</li>
<li>Dans un débat, je demande la parole, je reprends l'idée de l'autre, puis je réponds : <em>Je suis d'accord avec … mais …</em></li></ul>
<p>Pour <strong>préparer un exposé</strong>, j'écris seulement des phrases clés et des mots de liaison. Je parle en regardant le public, et j'ajoute une ou deux phrases qui ne sont pas sur ma feuille.</p><p>Pour <strong>progresser</strong>, je m'enregistre, puis je m'écoute avec trois questions : m'entend-on bien ? mon plan est-il clair ? mes phrases sont-elles complètes ? Je choisis un point à améliorer.</p><p>Je sais aussi expliquer ma méthode et mes erreurs : <em>J'ai d'abord cherché le sujet. Je me suis trompé parce que j'ai accordé avec le nom le plus proche.</em></p>
<div class="regle">🔑 Pièges fréquents :<br>1. Comparer, ce n'est pas résumer un document puis l'autre : il faut les relier.<br>2. Un schéma ne contient pas de longues phrases.<br>3. Sépare ce que tu observes de ce que tu conclus.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Comparer deux documents par écrit.</li><li>Défendre un point de vue avec plusieurs documents.</li><li>Résumer une leçon en phrases ou en schéma.</li><li>Raconter une expérience dans l'ordre.</li></ul>`},
    {id: "dictees", title: "Mots des dictées et conjugaison", content: `
<h4>Mots à orthographier : liste complète de l'année</h4>
<p>Ces mots sont extraits des <strong>35 semaines de préparation aux dictées</strong>. Ils sont à connaître par cœur.</p>
<h4 style="font-size:0.9em;color:var(--francais-color);margin-top:0.8em">A</h4>
<p>afin · ainsi · allée · alors · amnésie · anonyme · apparemment · après · araignée · argent · atmosphère · attaque · attrapeur · auteur · autorisation · avant · avec · année</p>
<h4 style="font-size:0.9em;color:var(--francais-color)">B</h4>
<p>baguette · balai · ballon · banque · barreaux · bientôt · bizarre · blessures · briquet · brio · bureau</p>
<h4 style="font-size:0.9em;color:var(--francais-color)">C</h4>
<p>cadeau · capacité · capitaine · carte · cendres · certain · chambre · chapeau · chat · chaudron · chaussette · cheminée · château · cicatrice · cinquante · complot · compartiment · concierge · conscience · consigne · corps · couloir · courrier · cousin · coupable · cours · croc · créature</p>
<h4 style="font-size:0.9em;color:var(--francais-color)">D</h4>
<p>décision · dedans · dent · désagréable · désespoir · désormais · dessert · deuxième · dîner · directeur · divination · dortoir · douzième · dragon · duel · durée</p>
<h4 style="font-size:0.9em;color:var(--francais-color)">E</h4>
<p>éboulement · éclair · échiquier · égocentrique · élève · encapuchonné · énorme · ensorcelé · ensorceler · épée · épreuve · équipe · escalier · espoir · étrange · événement · examen · existence · expert</p>
<h4 style="font-size:0.9em;color:var(--francais-color)">F</h4>
<p>famille · fantôme · fenêtres · fête · feu · fièrement · finalement · flot · fondateur · forêt · forme · front · furieux</p>
<h4 style="font-size:0.9em;color:var(--francais-color)">G – H</h4>
<p>gardien · géant · gigantesque · gloire · grimoire · héritier · hibou · hippogriffe · histoire</p>
<h4 style="font-size:0.9em;color:var(--francais-color)">I – J</h4>
<p>image · incantation · infirmerie · innocent · intime · invisibilité · joie · jour · journal · jumelle</p>
<h4 style="font-size:0.9em;color:var(--francais-color)">L</h4>
<p>lampadaire · larmes · légende · lendemain · lettre · librairie · libre · lors · loup-garou · lune</p>
<h4 style="font-size:0.9em;color:var(--francais-color)">M</h4>
<p>maison · maître · mains · match · matière · milieu · ministre · miette · miroir · moitié · monstrueux · mort · mystérieux</p>
<h4 style="font-size:0.9em;color:var(--francais-color)">O</h4>
<p>obstacle · occupant · oncle · onzième · os · œuf</p>
<h4 style="font-size:0.9em;color:var(--francais-color)">P</h4>
<p>papier · parent · parrain · partisan · passage · patron · pauvreté · pendant · peur · phénix · philosophale · piège · pièce · plante · pleine · plutôt · poche · portrait · position · poste · potion · pouvoir · première · presse · presque · prison · protection · punition · pétrifié</p>
<h4 style="font-size:0.9em;color:var(--francais-color)">Q – R</h4>
<p>quiconque · quelqu'un · rat · regard · règne · retard · rideau · robe</p>
<h4 style="font-size:0.9em;color:var(--francais-color)">S</h4>
<p>sang · sans · secret · seigneur · semaine · serpent · serviteur · seulement · silhouette · sœur · sort · sorcellerie · sorcier · sortilège · souvent · souvenir</p>
<h4 style="font-size:0.9em;color:var(--francais-color)">T</h4>
<p>télévision · ténèbres · temps · terrain · terreur · thé · toilettes · train · traître · transformation · transe · trappe · treize · trio · troll · turban</p>
<h4 style="font-size:0.9em;color:var(--francais-color)">V</h4>
<p>vacances · vérité · village · visage · visite · voie · voiture · voix · volant</p>
<h4>Verbes à conjuguer : au présent de l'indicatif</h4>
<p>Acquérir · aller · annoncer · apprendre · arriver · acheter · conduire · confisquer · découvrir · devenir · devoir · disposer · disparaître · emmener · enseigner · étreindre · être · expliquer · faire · hésiter · lancer · mener · pardonner · partager · produire · rattraper · recevoir · reconnaître · remarquer · répartir · rechercher · s'enfuir · sélectionner · sembler · tomber · transformer · voler</p>
<div class="exemple"><strong>Exemples de conjugaison au présent :</strong><br>
Être : je suis · tu es · il est · nous sommes · vous êtes · ils sont<br>
Avoir : j'ai · tu as · il a · nous avons · vous avez · ils ont<br>
Aller : je vais · tu vas · il va · nous allons · vous allez · ils vont<br>
Faire : je fais · tu fais · il fait · nous faisons · vous faites · ils font<br>
Recevoir : je reçois · tu reçois · il reçoit · nous recevons · vous recevez · ils reçoivent<br>
Disparaître : je disparais · tu disparais · il disparaît · nous disparaissons · vous disparaissez · ils disparaissent</div>
<h4>Verbes à conjuguer : au futur simple</h4>
<p>Ajouter · aller · apprendre · chercher · demander · devoir · découvrir · devenir · enfermer · essayer · être · faire · finir · garder · imaginer · oublier · passer · permettre · préparer · prévenir · recevoir · refuser · regarder · remporter · révéler · se rendre · sembler · souhaiter · suffire · trouver · voir</p>
<div class="exemple"><strong>Rappel, formation du futur :</strong> infinitif + terminaisons -ai, -as, -a, -ons, -ez, -ont (on enlève le e final des verbes en -re : prendre, je prendrai)<br>
Être : je serai · tu seras · il sera · nous serons · vous serez · ils seront<br>
Avoir : j'aurai · tu auras · il aura · nous aurons · vous aurez · ils auront<br>
Faire : je ferai · Aller : j'irai · Voir : je verrai · Pouvoir : je pourrai · Venir : je viendrai</div>
<h4>Verbes à conjuguer : à l'imparfait</h4>
<p>Annoncer · attaquer · casser · chercher · décider · déclarer · dédicacer · découvrir · écrire · entendre · enrouler · essayer · être · faire · finir · fixer · menacer · montrer · parler · penser · prendre · recevoir · répondre · s'écraser · se bloquer · se moquer · se prendre · se tromper · sembler · travailler · trouver · voir · voler</p>
<div class="exemple"><strong>Rappel, formation de l'imparfait :</strong> radical du présent (nous) + terminaisons -ais, -ais, -ait, -ions, -iez, -aient<br>
Être : j'étais · tu étais · il était · nous étions · vous étiez · ils étaient<br>
Avoir : j'avais · tu avais · il avait · nous avions · vous aviez · ils avaient<br>
Prendre : je prenais · Voir : je voyais · Écrire : j'écrivais · Faire : je faisais</div>
<h4>Verbes à conjuguer : au passé composé</h4>
<p>Appréhender · apprendre · assommer · avoir · cautionner · comprendre · confisquer · convaincre · créer · décider · déchirer · découvrir · devenir · disparaître · emmener · entendre · envoyer · être · expliquer · faire · finir · gagner · insulter · interpeller · montrer · parler · parvenir · passer · pénétrer · perdre · prendre · présenter · profiter · poursuivre · quitter · raisonner · recevoir · récupérer · refuser · remonter · remporter · rencontrer · respecter · réussir · retrouver · se rebeller · se rendre · se retrouver · s'évanouir · s'infiltrer · sortir · suivre · traîner · utiliser · venir</p>
<div class="exemple"><strong>Rappel, passé composé :</strong> auxiliaire avoir ou être au présent + participe passé<br>
Avec AVOIR : j'ai pris · tu as fini · il a fait · nous avons reçu · vous avez vu · ils ont compris<br>
Avec ÊTRE (aller, venir, devenir, parvenir, sortir… et tous les verbes avec « se ») : je suis allé(e) · elle est venue · ils se sont retrouvés · elles se sont évanouies<br>
⚠ Avec être, le participe passé s'accorde avec le sujet (certains verbes avec « se » font exception).</div>
<h4>Verbes à conjuguer : au passé simple</h4>
<p>Donner · expliquer · faire · lancer · parvenir · plonger · récupérer · rendre · réussir · se rendre · se retourner · séparer · tenter · trouver</p>
<div class="exemple"><strong>Rappel, terminaisons du passé simple :</strong><br>
1er groupe (-er) : il donna, ils donnèrent<br>
2e groupe (-ir) : il finit, ils finirent<br>
3e groupe irréguliers : il fit (faire) · il prit (prendre) · il vint (venir) · il put (pouvoir) · il fut (être) · il eut (avoir)</div>
<div class="regle">🔑 Pour les dictées : relire en vérifiant 1) les accords dans le groupe nominal 2) l'accord sujet-verbe 3) les homophones (a/à, son/sont…) 4) les lettres muettes et les doubles consonnes. Pour la conjugaison : identifier le groupe du verbe, puis appliquer les terminaisons du temps demandé.</div>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["phrases","groupes-phrase","classes-mots","temps-simples","culture-litteraire"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["objet-attribut","pronoms","temps-composes","orthographe-lexicale","vocabulaire-matieres"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["groupe-nominal","accord-sujet","passe-simple","formation-mots","ecrire-apprendre"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["participe-passe","phrase-complexe","sens-mots","homophones","poesie"]},
    {"id":"p5","label":"Période 5","dates":"Mai–Juin","themeIds":["valeurs-temps","lecture","ecriture","dictees"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["phrases","groupes-phrase","objet-attribut","classes-mots","pronoms","groupe-nominal","phrase-complexe","temps-simples","temps-composes","passe-simple","valeurs-temps","accord-sujet","participe-passe","homophones","orthographe-lexicale","formation-mots","sens-mots","vocabulaire-matieres","lecture","culture-litteraire","poesie","ecriture","ecrire-apprendre","dictees"]}
  ]
};
