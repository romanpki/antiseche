// Technologie 5e : programme de cycle 4 (arrêté publié au BO n° 9 du 29 février 2024, en vigueur en 5e depuis la rentrée 2024)
// https://www.education.gouv.fr/bo/2024/Hebdo9/MENE2402802A : trois thèmes (usages et interactions ; structure et fonctionnement ; création et réalisation)
COURS["techno-5e"] = {
  label: "Technologie 5e",
  shortLabel: "Technologie",
  icon: "⚙️",
  level: "5e",
  color: "geo",
  cardClass: "geo",
  themeClass: "geo-theme",
  badgeClass: "badge-cm2-g",
  desc: "Usages et évolution des objets, choix, matériaux, énergie et information, données, réseau local, réparation, programmation, mini-projet",
  themes: [
    {id: "besoin-fonctions", title: "Besoin, fonctions et cahier des charges", content: `
      <h4>Un objet répond à un besoin</h4>
      <p>Un <strong>objet technique</strong> est fabriqué par l'être humain pour répondre à un <strong>besoin</strong>. Exemple : se déplacer en ville sans polluer → la trottinette, le vélo.</p>
      <p>On exprime le besoin avec trois questions (le « bête à cornes ») :</p>
      <ul>
        <li><strong>À qui</strong> rend-il service ? (l'utilisateur)</li>
        <li><strong>Sur quoi</strong> agit-il ? (la matière d'œuvre)</li>
        <li><strong>Dans quel but</strong> ? (la fonction d'usage)</li>
      </ul>
      <h4>Les fonctions d'un objet</h4>
      <ul>
        <li>La <strong>fonction d'usage</strong> (ou fonction globale) dit à quoi sert l'objet, avec un verbe à l'infinitif : un sèche-cheveux sert à « sécher les cheveux ».</li>
        <li>Les <strong>fonctions techniques</strong> décrivent comment l'objet réalise sa fonction d'usage : produire de la chaleur, souffler de l'air, protéger l'utilisateur.</li>
        <li>Les <strong>solutions techniques</strong> sont les éléments choisis pour réaliser chaque fonction technique : résistance chauffante, ventilateur, grille.</li>
        <li>La <strong>fonction d'estime</strong> concerne l'apparence, la couleur, la marque : ce qui donne envie d'acheter.</li>
      </ul>
      <div class="regle">Une <strong>fonction technique</strong> se dit avec un verbe (freiner). Le <strong>principe technique</strong> est l'idée scientifique utilisée (le frottement). La <strong>solution technique</strong> est ce que l'on fabrique (des patins sur la jante).</div>
      <h4>Les contraintes</h4>
      <p>Un objet doit respecter des <strong>contraintes</strong> : sécurité, prix, encombrement, poids, esthétique, respect de l'environnement, normes.</p>
      <h4>Le cahier des charges</h4>
      <p>Le <strong>cahier des charges</strong> est un document qui liste ce que l'objet doit faire et les contraintes à respecter, avec des <strong>critères</strong> et des <strong>niveaux</strong> mesurables. Exemple : « Être léger » ; critère : masse ; niveau : moins de 2 kg.</p>
      <table>
        <tr><th>Fonction / contrainte</th><th>Critère</th><th>Niveau</th></tr>
        <tr><td>Éclairer le bureau</td><td>Éclairement</td><td>au moins 500 lux</td></tr>
        <tr><td>Être économique</td><td>Prix</td><td>moins de 30 euros</td></tr>
        <tr><td>Être autonome</td><td>Durée de la batterie</td><td>au moins 8 h</td></tr>
      </table>
      <h4>À savoir faire</h4>
      <ul>
        <li>Formuler une fonction avec un verbe à l'infinitif.</li>
        <li>Associer une fonction technique à une solution technique sur un objet réel.</li>
        <li>Lire un cahier des charges et vérifier si un objet le respecte.</li>
      </ul>
      <h4>Exemple complet : la lampe de bureau</h4>
      <p>Besoin : éclairer un plan de travail. Fonction d'usage : « éclairer ». Fonctions techniques : produire de la lumière (solution : DEL), orienter la lumière (bras articulé), être stable (pied lourd), être alimentée (câble et prise, ou batterie). Contraintes : ne pas éblouir, consommer peu, prix raisonnable.</p>
    `},
    {id: "evolution-objets", title: "L'évolution des objets techniques", content: `
      <h4>Les objets changent au cours du temps</h4>
      <p>Un même besoin peut être satisfait par des objets très différents selon les époques. Exemple pour « communiquer à distance » : lettre, télégraphe (XIX<sup>e</sup> siècle), téléphone fixe (inventé en <strong>1876</strong>, attribué à Graham Bell), téléphone portable (années 1980-1990), smartphone (années 2000).</p>
      <h4>Pourquoi les objets évoluent-ils ?</h4>
      <ul>
        <li><strong>Progrès scientifiques et techniques</strong> : électricité, électronique, transistors, matériaux nouveaux (plastiques, composites).</li>
        <li><strong>Nouveaux besoins</strong> des utilisateurs : mobilité, confort, rapidité.</li>
        <li><strong>Contraintes économiques</strong> : produire moins cher, en grande série.</li>
        <li><strong>Contraintes environnementales</strong> : consommer moins d'énergie, polluer moins, recycler.</li>
        <li><strong>Mode et design</strong>.</li>
      </ul>
      <h4>Innovation et invention</h4>
      <ul>
        <li>Une <strong>invention</strong> est la création de quelque chose qui n'existait pas (la machine à vapeur, l'ampoule).</li>
        <li>Une <strong>innovation</strong> est une amélioration d'un objet existant, mise sur le marché (passer de la lampe à incandescence à la lampe à DEL).</li>
      </ul>
      <h4>Comparer deux principes techniques</h4>
      <p>Pour une même fonction, il existe souvent plusieurs principes. Exemple avec la fonction « freiner un vélo » :</p>
      <table>
        <tr><th>Solution</th><th>Principe</th><th>Avantage</th><th>Inconvénient</th></tr>
        <tr><td>Patins</td><td>Frottement sur la jante</td><td>Simples, peu chers</td><td>Freinent moins bien sous la pluie</td></tr>
        <tr><td>Disque</td><td>Frottement sur un disque au centre de la roue</td><td>Efficace même sous la pluie</td><td>Plus cher, entretien plus délicat</td></tr>
      </table>
      <h4>Lignée et famille d'objets</h4>
      <ul>
        <li>Une <strong>famille d'objets</strong> regroupe des objets ayant la même fonction d'usage (tous les objets pour s'éclairer).</li>
        <li>Une <strong>lignée</strong> regroupe des objets qui utilisent le même principe technique et se succèdent dans le temps (bougie, lampe à huile, lampe à pétrole : principe de la flamme).</li>
      </ul>
      <h4>Une frise chronologique : exemple du vélo</h4>
      <ul>
        <li><strong>1817</strong> : la draisienne, sans pédales, on pousse avec les pieds.</li>
        <li><strong>1861</strong> : le vélocipède, pédales sur la roue avant.</li>
        <li><strong>1870</strong> : le grand-bi, énorme roue avant pour aller plus vite.</li>
        <li><strong>1885</strong> : la bicyclette avec transmission par <strong>chaîne</strong>, puis pneus gonflables (1888).</li>
        <li>Aujourd'hui : vélo à assistance électrique, cadres en aluminium ou carbone.</li>
      </ul>
      <h4>Le cycle de vie d'un objet</h4>
      <p>Un objet a un <strong>cycle de vie</strong> : extraction des matières premières, fabrication, transport, utilisation, fin de vie (recyclage, réemploi ou déchet). Chaque étape a un <strong>impact environnemental</strong>. L'<strong>obsolescence</strong> est le fait qu'un objet devienne dépassé ou inutilisable ; on lutte contre elle en réparant (indice de réparabilité).</p>
      <h4>Avantages et inconvénients d'une évolution</h4>
      <p>Une nouveauté n'a pas que des qualités. On examine toujours les deux côtés, pour l'utilisateur et pour la société.</p>
      <table>
        <tr><th>Évolution</th><th>Avantages</th><th>Inconvénients</th></tr>
        <tr><td>Vélo à assistance électrique</td><td>Trajets plus longs, moins d'effort</td><td>Prix, batterie à fabriquer et à recycler</td></tr>
        <tr><td>GPS du téléphone</td><td>Trouver son chemin partout</td><td>La position peut être enregistrée</td></tr>
        <tr><td>Traduction par intelligence artificielle</td><td>Rapide, nombreuses langues</td><td>Erreurs possibles : il faut vérifier</td></tr>
      </table>
      <h4>Collecter des données sur les usages</h4>
      <p>Pour savoir comment un objet est utilisé, on peut faire une petite enquête, puis <strong>trier</strong> et <strong>analyser</strong> les réponses.</p>
      <div class="exemple">Sur 25 élèves interrogés, 15 viennent à pied, 6 en bus et 4 à vélo. Part des élèves à pied : 15 ÷ 25 = 0,6, soit 60 %.</div>
      <h4>Méthode au contrôle</h4>
      <p>Placer des objets sur une frise, expliquer ce qui a changé (matériau, énergie, forme) et pourquoi.</p>
      <h4>Exemple : l'éclairage</h4>
      <p>Bougie, lampe à huile, lampe à pétrole, ampoule à incandescence (Edison, 1879), lampe fluocompacte, puis lampe à DEL. À chaque étape, l'éclairage devient plus sûr, plus durable et plus économe en énergie : une DEL consomme environ 8 fois moins qu'une ampoule à incandescence pour la même lumière.</p>
    `},
    {id: "interactions", title: "Un objet, son environnement et ses utilisateurs", content: `
      <h4>Un objet n'est jamais seul</h4>
      <p>Un <strong>système technique</strong> est un ensemble d'éléments reliés qui assurent une fonction. Dans le programme, on parle d'<strong>OST</strong> : objets et systèmes techniques.</p>
      <p>Un OST échange avec ce qui l'entoure. Chaque élément extérieur en relation avec lui s'appelle un <strong>interacteur</strong>.</p>
      <table>
        <tr><th>Type d'interacteur</th><th>Exemples pour une montre connectée</th></tr>
        <tr><td>Les usagers</td><td>La personne qui la porte</td></tr>
        <tr><td>Les données</td><td>L'heure, le nombre de pas, les messages</td></tr>
        <tr><td>Les autres objets</td><td>Le téléphone, le chargeur, les satellites GPS</td></tr>
        <tr><td>L'environnement</td><td>La pluie, la sueur, les chocs, la lumière</td></tr>
      </table>
      <h4>Faire la liste des interacteurs</h4>
      <ul>
        <li>Place l'objet au centre d'une feuille.</li>
        <li>Écris autour tout ce qui le touche, l'utilise, l'alimente ou lui envoie une information.</li>
        <li>Sur chaque flèche, écris la relation : « affiche l'heure », « résiste à l'eau ».</li>
      </ul>
      <div class="exemple">Un lampadaire solaire a pour interacteurs : le Soleil (il fournit l'énergie), les passants (ils ont besoin de lumière), le vent et la pluie (il doit leur résister), le sol (il y est fixé), les agents d'entretien (ils le réparent).</div>
      <h4>Des choix de conception à expliquer</h4>
      <p>Les interacteurs expliquent la forme et les matériaux de l'objet. On regarde trois points :</p>
      <ul>
        <li>l'<strong>ergonomie</strong> : l'objet est adapté au corps et aux gestes de l'utilisateur (poignée à la bonne taille, bouton facile à atteindre) ;</li>
        <li>la <strong>sécurité</strong> : il ne blesse pas (bords arrondis, pièces électriques isolées) ;</li>
        <li>le <strong>développement durable</strong> : il use peu de ressources et dure longtemps (batterie remplaçable, matériau recyclé).</li>
      </ul>
      <table>
        <tr><th>Détail d'une trottinette</th><th>Choix expliqué</th></tr>
        <tr><td>Guidon réglable</td><td>Ergonomie : il s'adapte à la taille de chacun</td></tr>
        <tr><td>Plateau antidérapant</td><td>Sécurité : le pied ne glisse pas sous la pluie</td></tr>
        <tr><td>Roues que l'on peut changer</td><td>Développement durable : on répare au lieu de jeter</td></tr>
      </table>
      <h4>Piège</h4>
      <p>Une pièce de l'objet n'est pas un interacteur. La pile fixée dans la montre fait partie de la montre. Le chargeur posé sur la table est un interacteur.</p>
      <h4>À savoir faire</h4>
      <p>Citer au moins quatre interacteurs d'un objet du quotidien et expliquer un choix de conception avec « car » ou « pour ».</p>
    `},
    {id: "choisir", title: "Caractériser et choisir un objet", content: `
      <h4>La carte d'identité d'un objet</h4>
      <p>Pour <strong>caractériser</strong> un objet, on repère trois choses : ses <strong>matériaux</strong>, son <strong>énergie</strong> (source et forme) et la façon dont il <strong>traite l'information</strong>.</p>
      <table>
        <tr><th>Objet</th><th>Matériaux</th><th>Énergie</th><th>Information</th></tr>
        <tr><td>Vélo</td><td>Aluminium, acier, caoutchouc</td><td>Énergie musculaire du cycliste</td><td>Aucun traitement</td></tr>
        <tr><td>Thermomètre électronique</td><td>Plastique, composants électroniques</td><td>Pile (énergie chimique, puis électrique)</td><td>Mesure puis affiche la température</td></tr>
      </table>
      <h4>Où trouver les informations ?</h4>
      <ul>
        <li>La <strong>notice</strong> ou <strong>documentation technique</strong> : dimensions, masse, puissance, consignes de sécurité, entretien.</li>
        <li>L'<strong>étiquette énergie</strong> : une lettre de A (économe) à G (gourmand).</li>
        <li>L'<strong>indice de réparabilité</strong> : une note sur 10 affichée pour certains appareils. Plus elle est haute, plus la réparation est facile.</li>
      </ul>
      <h4>Les critères de choix</h4>
      <p>On compare la <strong>qualité</strong>, l'<strong>efficacité énergétique</strong> (rendre le même service avec moins d'énergie), la <strong>durabilité</strong> (durer longtemps) et la <strong>recyclabilité</strong>. Le prix compte aussi.</p>
      <div class="exemple">On veut un ordinateur portable de moins de 2 kg, qui tient au moins 8 h.<br>Modèle A : 1,6 kg, 7 h, réparabilité 8/10. Modèle B : 1,8 kg, 9 h, réparabilité 7/10.<br>On choisit B : il respecte les deux exigences. Le modèle A ne tient pas assez longtemps. (Données fictives.)</div>
      <h4>Le cycle de vie</h4>
      <p>Les étapes sont : extraction des matières, traitement, fabrication, assemblage, utilisation, fin de vie. Le <strong>transport</strong> intervient entre les étapes.</p>
      <p>Le choix du matériau joue surtout sur l'extraction, la fabrication et la fin de vie. Le choix de l'énergie joue surtout sur l'utilisation.</p>
      <h4>Mesurer une performance</h4>
      <p>Une <strong>performance</strong> est une grandeur que l'on peut mesurer : vitesse, autonomie, distance de freinage. On suit un <strong>protocole</strong>, c'est-à-dire une liste d'étapes à respecter dans l'ordre.</p>
      <ul>
        <li>Protocole fourni : marquer 10 m au sol, lancer le robot, chronométrer, recommencer trois fois.</li>
        <li>Mesures : 19 s, 21 s et 20 s. Moyenne : (19 + 21 + 20) ÷ 3 = 20 s.</li>
        <li>Vitesse : 10 m ÷ 20 s = 0,5 m/s.</li>
      </ul>
      <div class="regle">Pour comparer deux objets, on fait les mesures dans les mêmes conditions et on garde la même unité.</div>
    `},
    {id: "materiaux", title: "Les matériaux, leurs procédés et l'environnement", content: `
      <h4>Les familles de matériaux</h4>
      <table>
        <tr><th>Famille</th><th>Exemples</th><th>Origine</th></tr>
        <tr><td><strong>Métaux</strong></td><td>acier (fer + carbone), aluminium, cuivre, zinc</td><td>minerais extraits du sol</td></tr>
        <tr><td><strong>Matières plastiques</strong> (organiques)</td><td>PVC, polystyrène, PET, polyéthylène ; mais aussi bois, papier, carton, cuir, coton</td><td>pétrole pour les plastiques ; végétal ou animal pour les autres</td></tr>
        <tr><td><strong>Céramiques</strong> (minérales)</td><td>verre, porcelaine, brique, béton, pierre</td><td>sable, argile, roches</td></tr>
        <tr><td><strong>Composites</strong></td><td>fibre de carbone, béton armé, contreplaqué</td><td>assemblage de plusieurs matériaux</td></tr>
      </table>
      <h4>Les propriétés des matériaux</h4>
      <ul>
        <li><strong>Mécaniques</strong> : dureté, résistance, élasticité, rigidité. Une pièce peut travailler en <strong>flexion</strong> (on la plie, comme une étagère chargée) ou en <strong>torsion</strong> (on la tord, comme un tournevis).</li>
        <li><strong>Électriques</strong> : conducteur (métaux) ou isolant (plastique, verre).</li>
        <li><strong>Thermiques</strong> : bon conducteur de chaleur (métaux) ou isolant thermique (laine, polystyrène).</li>
        <li><strong>Autres</strong> : masse volumique (légèreté), résistance à la corrosion (l'acier rouille, pas l'aluminium), transparence, aspect, prix.</li>
      </ul>
      <p>On <strong>choisit</strong> un matériau selon les propriétés dont l'objet a besoin : une casserole en inox (conduit la chaleur) avec un manche en plastique ou en bois (isolant, ne brûle pas la main).</p>
      <h4>Tester un matériau</h4>
      <p>On compare des matériaux avec des <strong>essais</strong> en ne changeant qu'un paramètre : rayer avec une pointe (dureté), faire passer un courant (conduction), plier, mesurer la masse d'un même volume.</p>
      <h4>Les matériaux et l'environnement</h4>
      <ul>
        <li>L'extraction des matières premières consomme de l'énergie et abîme les milieux.</li>
        <li>Certains matériaux sont <strong>recyclables</strong> : verre et aluminium (presque à l'infini), acier, papier, certains plastiques (PET des bouteilles).</li>
        <li>Les plastiques mettent des centaines d'années à se dégrader : ils polluent les océans.</li>
        <li>Les <strong>bio-sourcés</strong> (issus de végétaux) et les matériaux recyclés réduisent l'impact.</li>
      </ul>
      <h4>Le tri et le recyclage</h4>
      <p>Les logos aident à trier : le <strong>ruban de Möbius</strong> (trois flèches en boucle) indique qu'un produit est recyclable ou contient des matières recyclées ; le <strong>Triman</strong> indique qu'il faut trier le produit. Le recyclage suit les étapes : collecte, tri, broyage ou fonte, fabrication d'une nouvelle matière.</p>
      <h4>Mettre en forme un matériau</h4>
      <p>Au collège, on découvre les <strong>procédés</strong> de l'atelier :</p>
      <ul>
        <li><strong>enlever de la matière</strong> : scier, percer, découper au laser ;</li>
        <li><strong>ajouter de la matière</strong> : imprimer en 3D, couche par couche ;</li>
        <li><strong>déformer</strong> : plier, ou <strong>thermoformer</strong> un plastique ramolli par la chaleur.</li>
      </ul>
      <h4>Les 3 R</h4>
      <p><strong>Réduire</strong> (consommer moins), <strong>Réutiliser</strong> (réparer, donner), <strong>Recycler</strong>.</p>
      <h4>Exercice type</h4>
      <p>« Pourquoi les câbles électriques sont-ils en cuivre entouré de plastique ? » Le cuivre est un métal bon <strong>conducteur électrique</strong> qui laisse passer le courant ; le plastique est <strong>isolant</strong> et protège l'utilisateur des chocs électriques. On justifie toujours le choix d'un matériau par une <strong>propriété</strong> liée à la fonction de la pièce.</p>
    `},
    {id: "chaines", title: "Chaîne d'énergie et chaîne d'information", content: `
      <h4>Un système automatisé</h4>
      <p>Beaucoup d'objets fonctionnent seuls après un ordre : portail automatique, éclairage public, barrière de parking, robot aspirateur. Ce sont des <strong>systèmes automatisés</strong>. On décrit leur fonctionnement avec deux chaînes.</p>
      <h4>La chaîne d'information</h4>
      <p>Elle gère les informations, comme le cerveau. Trois fonctions :</p>
      <ul>
        <li><strong>Acquérir</strong> : un <strong>capteur</strong> détecte une information (bouton poussoir, capteur de lumière, détecteur de présence infrarouge, capteur de température, fin de course).</li>
        <li><strong>Traiter</strong> : une <strong>carte programmable</strong> ou un microcontrôleur (Arduino, micro:bit) décide quoi faire selon un programme.</li>
        <li><strong>Communiquer</strong> : envoyer des ordres aux actionneurs ou des messages à l'utilisateur (voyant, écran, son).</li>
      </ul>
      <h4>La chaîne d'énergie</h4>
      <p>Elle réalise l'action, comme les muscles. Quatre fonctions :</p>
      <ul>
        <li><strong>Alimenter</strong> : fournir l'énergie (pile, batterie, secteur, panneau solaire).</li>
        <li><strong>Distribuer</strong> : laisser passer ou non l'énergie (interrupteur, relais, carte de commande).</li>
        <li><strong>Convertir</strong> : un <strong>actionneur</strong> transforme l'énergie (moteur : électrique → mécanique ; lampe : électrique → lumineuse ; radiateur : électrique → thermique).</li>
        <li><strong>Transmettre</strong> : transmettre le mouvement jusqu'à l'élément qui agit (engrenages, poulies et courroie, pignon et chaîne, vis sans fin).</li>
      </ul>
      <h4>Les formes d'énergie à l'entrée et à la sortie</h4>
      <p>Les formes à connaître : <strong>électrique</strong>, <strong>cinétique</strong> (énergie du mouvement), <strong>potentielle</strong> (liée par exemple à la hauteur), <strong>thermique</strong> (chaleur) et <strong>lumineuse</strong>. L'énergie mécanique regroupe l'énergie cinétique et l'énergie potentielle.</p>
      <table>
        <tr><th>Composant</th><th>Entrée</th><th>Sortie utile</th></tr>
        <tr><td>Moteur électrique</td><td>électrique</td><td>cinétique (rotation)</td></tr>
        <tr><td>Lampe</td><td>électrique</td><td>lumineuse</td></tr>
        <tr><td>Radiateur électrique</td><td>électrique</td><td>thermique</td></tr>
        <tr><td>Génératrice (éolienne)</td><td>cinétique</td><td>électrique</td></tr>
      </table>
      <h4>Exemple : le portail automatique</h4>
      <ul>
        <li>Acquérir : la télécommande et le récepteur ; les détecteurs d'obstacles.</li>
        <li>Traiter : la carte électronique.</li>
        <li>Communiquer : le feu clignotant orange.</li>
        <li>Alimenter : le secteur 230 V ; Distribuer : la carte de puissance ; Convertir : le moteur ; Transmettre : le bras articulé.</li>
      </ul>
      <h4>Capteur ou actionneur ?</h4>
      <p>Un <strong>capteur</strong> fait entrer une information dans le système. Un <strong>actionneur</strong> agit sur le monde extérieur. Piège : un voyant lumineux est un composant de communication, pas un capteur.</p>
      <h4>Les transmissions de mouvement</h4>
      <p>Avec deux roues dentées, si la petite entraîne la grande, la grande tourne <strong>moins vite</strong> mais avec <strong>plus de force</strong>. Deux engrenages en contact tournent en sens inverse ; une courroie garde le même sens.</p>
      <h4>Exemple : l'éclairage automatique d'un couloir</h4>
      <p>Un <strong>détecteur de présence</strong> (acquérir) repère une personne ; la <strong>carte</strong> (traiter) décide d'allumer pendant deux minutes ; le <strong>relais</strong> (distribuer) laisse passer le courant du secteur (alimenter) ; la <strong>lampe</strong> (convertir) produit la lumière. Ici, il n'y a pas de mouvement à transmettre. Ce type de système permet d'économiser l'énergie.</p>
    `},
    {id: "donnees-reseaux", title: "Les données numériques et leur stockage", content: `
      <h4>Tout est codé en binaire</h4>
      <p>Un ordinateur ne comprend que deux états : le courant passe ou ne passe pas, noté <strong>1</strong> ou <strong>0</strong>. Un chiffre binaire s'appelle un <strong>bit</strong>. Un groupe de <strong>8 bits</strong> forme un <strong>octet</strong>. Textes, images, sons et vidéos sont transformés en suites de 0 et de 1 : on dit qu'ils sont <strong>numérisés</strong>.</p>
      <h4>Les unités</h4>
      <table>
        <tr><th>Unité</th><th>Valeur</th><th>Exemple</th></tr>
        <tr><td>octet (o)</td><td>8 bits</td><td>une lettre</td></tr>
        <tr><td>kilooctet (ko)</td><td>1 000 octets</td><td>une page de texte</td></tr>
        <tr><td>mégaoctet (Mo)</td><td>1 000 ko</td><td>une photo, une chanson (3 à 5 Mo)</td></tr>
        <tr><td>gigaoctet (Go)</td><td>1 000 Mo</td><td>un film</td></tr>
        <tr><td>téraoctet (To)</td><td>1 000 Go</td><td>un disque dur</td></tr>
      </table>
      <h4>Les fichiers et dossiers</h4>
      <p>Les données sont rangées dans des <strong>fichiers</strong>, eux-mêmes organisés dans des <strong>dossiers</strong> (arborescence). L'<strong>extension</strong> indique le type : .txt et .odt (texte), .jpg et .png (image), .mp3 (son), .mp4 (vidéo), .sb3 (Scratch). Le <strong>chemin d'accès</strong> indique où se trouve un fichier.</p>
      <h4>Les supports de stockage</h4>
      <ul>
        <li>Disque dur, SSD, clé USB, carte SD : stockage <strong>local</strong>.</li>
        <li>Le <strong>cloud</strong> (stockage en ligne) : les fichiers sont dans des <strong>serveurs</strong> situés dans des centres de données (data centers), qui consomment beaucoup d'électricité.</li>
        <li>Il faut faire des <strong>sauvegardes</strong> régulières sur un autre support.</li>
      </ul>
      <h4>Retrouver un fichier</h4>
      <p>Une bonne arborescence se lit du plus général au plus précis, avec des noms clairs.</p>
      <div class="exemple">Technologie / 5e / Projet lampe / lampe_plan_v2.odt<br>Le nom dit le projet, le contenu et la version. « document1 » ne dit rien.</div>
      <h4>Décrire des objets avec des données</h4>
      <p>Pour ranger des informations dans un tableau, on choisit des <strong>descripteurs</strong> : ce sont les titres des colonnes. Chaque ligne décrit un <strong>objet</strong>. L'ensemble des lignes forme une <strong>collection</strong>, ou liste.</p>
      <table>
        <tr><th>Nom</th><th>Masse (kg)</th><th>Électrique</th></tr>
        <tr><td>Vélo de ville</td><td>15</td><td>faux</td></tr>
        <tr><td>Vélo à assistance</td><td>24</td><td>vrai</td></tr>
      </table>
      <p>Chaque descripteur a un <strong>type</strong> : « Nom » est un mot, « Masse » est un nombre, « Électrique » est un <strong>booléen</strong> (vrai ou faux). Ces <strong>données structurées</strong> peuvent être enregistrées dans un tableur ou dans un fichier <strong>CSV</strong>, un fichier texte dont les valeurs sont séparées par des virgules ou des points-virgules.</p>
      <h4>Le rôle d'un système d'information</h4>
      <p>Un <strong>système d'information</strong> collecte, stocke, traite et partage des données entre plusieurs personnes. Exemple : l'environnement numérique du collège. Les professeurs y écrivent les devoirs, les élèves et les familles les lisent. Chacun a des <strong>droits</strong> différents : lecture seule, ou lecture et écriture.</p>
      <h4>Usages responsables</h4>
      <ul>
        <li>Choisir un <strong>mot de passe</strong> long et différent pour chaque compte, ne jamais le partager.</li>
        <li>Protéger ses <strong>données personnelles</strong> (nom, photos, adresse) : ce qui est publié peut rester en ligne.</li>
        <li>Respecter le <strong>droit d'auteur</strong> : on ne peut pas réutiliser n'importe quelle image.</li>
        <li>Réduire l'impact écologique : supprimer ses fichiers inutiles, éviter la vidéo en très haute définition quand ce n'est pas utile.</li>
      </ul>
      <h4>Exercice type</h4>
      <p>« Combien de photos de 4 Mo peut-on stocker sur une clé de 2 Go ? » 2 Go = 2 000 Mo ; 2 000 divisé par 4 = <strong>500 photos</strong>. Toujours convertir dans la même unité avant de calculer.</p>
    `},
    {id: "reseau-local", title: "Le réseau local et les objets communicants", content: `
      <h4>À quoi sert un réseau ?</h4>
      <p>Un <strong>réseau informatique</strong> relie des appareils pour échanger des données. Un <strong>réseau local</strong> couvre un lieu : une maison, un collège. <strong>Internet</strong> est le réseau mondial qui relie tous ces réseaux.</p>
      <h4>Les composants d'un réseau local</h4>
      <table>
        <tr><th>Composant</th><th>Rôle</th></tr>
        <tr><td><strong>Terminal</strong></td><td>Appareil au bout du réseau, qui envoie ou reçoit des données : ordinateur, tablette, imprimante</td></tr>
        <tr><td><strong>Carte réseau</strong></td><td>Permet à l'appareil de se connecter</td></tr>
        <tr><td><strong>Liaison</strong></td><td>Transporte les données : câble (filaire) ou ondes Wi-Fi (sans fil)</td></tr>
        <tr><td><strong>Commutateur</strong> (switch)</td><td>Relie les appareils du réseau local et envoie les données au bon destinataire</td></tr>
        <tr><td><strong>Serveur</strong></td><td>Ordinateur qui rend un service : garder les fichiers de tous</td></tr>
        <tr><td><strong>Routeur</strong></td><td>Relie le réseau local à d'autres réseaux. La box en contient un</td></tr>
      </table>
      <h4>La topologie</h4>
      <p>La <strong>topologie</strong> est la façon dont les appareils sont reliés. On la dessine avec des symboles et des traits.</p>
      <ul>
        <li>En <strong>étoile</strong> : tous les appareils sont reliés à un commutateur central. C'est courant au collège. Si un câble d'ordinateur est coupé, les autres marchent encore. Si le commutateur tombe en panne, tout s'arrête.</li>
        <li>En <strong>anneau</strong> : chaque appareil est relié à deux voisins et le tout forme une boucle.</li>
        <li>En <strong>bus</strong> : tous les appareils sont reliés à un même câble.</li>
      </ul>
      <div class="exemple">Salle de technologie : 12 ordinateurs, 1 imprimante et 1 serveur, tous reliés à un commutateur. Il y a 12 + 1 + 1 = 14 terminaux et serveurs, donc 14 câbles vers le commutateur.</div>
      <h4>L'activité débranchée</h4>
      <p>On peut jouer le réseau sans ordinateur. Chaque élève est un terminal avec un numéro. Un élève est le commutateur. Chaque message porte le numéro de l'expéditeur, celui du destinataire et un texte. Le commutateur lit le numéro et remet le papier à la bonne personne.</p>
      <p>On comprend ainsi pourquoi chaque appareil a une <strong>adresse</strong>. Sur un vrai réseau, c'est l'<strong>adresse IP</strong>, par exemple 192.168.1.12.</p>
      <h4>Relier un objet au réseau</h4>
      <p>Un <strong>objet communicant</strong> envoie ou reçoit des données. Une station météo connectée mesure la température et l'envoie par Wi-Fi à un ordinateur. Pour la connecter, on active le Wi-Fi, on choisit le bon réseau, on saisit la clé, puis on teste l'envoi d'une mesure.</p>
      <h4>Pièges</h4>
      <ul>
        <li>Wi-Fi n'est pas synonyme d'Internet : le Wi-Fi est une liaison sans fil. Un réseau local peut marcher sans Internet.</li>
        <li>Le <strong>Web</strong> n'est qu'un service d'Internet, comme la messagerie.</li>
      </ul>
    `},
    {id: "programmation", title: "Comprendre et modifier un programme", content: `
      <h4>Algorithme et programme</h4>
      <ul>
        <li>Un <strong>algorithme</strong> est une suite d'<strong>instructions</strong> ordonnées qui permet de résoudre un problème (une recette de cuisine en est un).</li>
        <li>Un <strong>programme</strong> est un algorithme écrit dans un <strong>langage</strong> compréhensible par une machine. En 5e, on utilise un langage par blocs comme <strong>Scratch</strong> ou MakeCode.</li>
        <li>Un <strong>organigramme</strong> représente un algorithme avec des formes : ovale (début, fin), rectangle (action), losange (test avec deux sorties oui / non).</li>
      </ul>
      <h4>Les événements</h4>
      <p>Un programme démarre sur un <strong>événement</strong> : « quand le drapeau vert est cliqué », « quand le bouton A est pressé », « quand la carte démarre ». Plusieurs scripts peuvent tourner en même temps.</p>
      <h4>Les structures de base</h4>
      <ul>
        <li><strong>Séquence</strong> : les instructions s'exécutent dans l'ordre, l'une après l'autre.</li>
        <li><strong>Boucle</strong> : répéter des instructions. « Répéter 10 fois » (nombre connu), « répéter indéfiniment » ou « répéter jusqu'à ce que » (jusqu'à une condition).</li>
        <li><strong>Condition</strong> (test) : « si ... alors ... sinon ». Exemple : si le bouton est appuyé, alors allumer la lampe.</li>
      </ul>
      <h4>Les variables</h4>
      <p>Une <strong>variable</strong> est une case mémoire qui porte un <strong>nom</strong> et contient une <strong>valeur</strong> qui peut changer : un score, un temps, une température. On peut la « mettre à » une valeur (initialisation, au début du programme) ou l'« ajouter de » (augmenter).</p>
      <p>Une variable peut contenir un <strong>nombre</strong> (21), un <strong>mot</strong> (« rouge ») ou un <strong>booléen</strong>, qui vaut seulement vrai ou faux.</p>
      <h4>Programmer un objet réel</h4>
      <p>Avec une carte comme la micro:bit, le programme lit une <strong>entrée</strong> (bouton, capteur de lumière ou de température) et commande une <strong>sortie</strong> (DEL, moteur, buzzer).</p>
      <h4>Lire un programme existant</h4>
      <p>Devant un programme, pose trois questions : quelles données <strong>utilise</strong>-t-il ? Quelles données ou actions <strong>produit</strong>-il ? Quand démarre-t-il ?</p>
      <div class="exemple"><strong>Programme d'une veilleuse</strong><br>Quand la carte démarre : mettre « seuil » à 50.<br>Répéter indéfiniment : si lumière &lt; seuil, alors allumer la DEL, sinon éteindre la DEL.</div>
      <ul>
        <li>Données utilisées : la lumière mesurée, le seuil.</li>
        <li>Action produite : la DEL allumée ou éteinte.</li>
        <li>En langage naturel : « La veilleuse s'allume quand il fait sombre et s'éteint quand il fait clair. »</li>
      </ul>
      <h4>Modifier un paramètre et observer</h4>
      <p>On change une seule valeur à la fois, puis on regarde l'effet. La pièce a une luminosité de 70.</p>
      <table>
        <tr><th>Seuil</th><th>Test « 70 &lt; seuil »</th><th>DEL</th></tr>
        <tr><td>50</td><td>faux</td><td>éteinte</td></tr>
        <tr><td>100</td><td>vrai</td><td>allumée</td></tr>
      </table>
      <p>Conclusion : si on augmente le seuil, la veilleuse s'allume plus tôt le soir.</p>
      <h4>Tester et corriger</h4>
      <p>Une erreur dans un programme s'appelle un <strong>bug</strong>. On teste le programme étape par étape pour trouver et corriger l'erreur (débogage). Erreur fréquente : oublier d'initialiser une variable au début.</p>
      <h4>Le programme répond-il au besoin ?</h4>
      <p>On compare ce que fait l'objet avec ce qui était demandé. Pour la veilleuse, on teste au moins deux cas : pièce claire et pièce sombre. Si un seul cas ne marche pas, le programme est à corriger.</p>
    `},
    {id: "panne", title: "Repérer une panne et réparer", content: `
      <h4>Pourquoi réparer ?</h4>
      <p>Réparer évite un déchet, économise des matières premières et coûte souvent moins cher qu'un objet neuf. Un objet <strong>fiable</strong> tombe rarement en panne. Un objet <strong>durable</strong> sert longtemps.</p>
      <h4>Repérer la pièce défectueuse</h4>
      <p>Un <strong>dysfonctionnement</strong> est un écart entre ce que l'objet fait et ce qu'il devrait faire. On commence par <strong>observer</strong>, objet débranché :</p>
      <ul>
        <li>une pièce cassée, fendue, usée ou tordue ;</li>
        <li>un fil coupé ou débranché, une vis desserrée ;</li>
        <li>une trace de brûlure, de rouille ou une pile qui a coulé.</li>
      </ul>
      <table>
        <tr><th>Ce que l'on constate</th><th>Ce que l'on voit</th><th>Pièce en cause</th></tr>
        <tr><td>Le vélo ne freine plus</td><td>Patins presque disparus</td><td>Patins de frein</td></tr>
        <tr><td>La lampe de poche est éteinte</td><td>Contacts couverts de dépôt</td><td>Contacts de la pile</td></tr>
        <tr><td>Le robot tourne en rond</td><td>Une roue ne tourne pas, fil du moteur sorti</td><td>Branchement du moteur</td></tr>
      </table>
      <h4>Suivre un protocole de réparation</h4>
      <div class="exemple"><strong>Changer les piles et les contacts d'une lampe de poche</strong><br>1. Éteindre la lampe. 2. Ouvrir le boîtier et retirer les piles. 3. Repérer le sens + et −. 4. Remplacer la pièce abîmée par la pièce fournie. 5. Remonter dans l'ordre inverse. 6. Tester. 7. Porter les piles usées dans un point de collecte.</div>
      <p>On respecte l'ordre des étapes. Prendre une photo avant de démonter aide à remonter.</p>
      <h4>La sécurité à l'atelier</h4>
      <ul>
        <li>Porter les <strong>équipements de protection</strong> demandés : lunettes, gants adaptés à la tâche. Attacher ses cheveux, enlever écharpe et bijoux.</li>
        <li>Utiliser l'outil prévu, en bon état, sur une pièce bien fixée.</li>
        <li>Couper l'alimentation avant de toucher un montage.</li>
        <li>Une machine s'utilise seulement avec l'accord du professeur.</li>
      </ul>
      <div class="regle">Jamais d'essai sur un appareil branché au secteur (230 V) : risque mortel. Une batterie gonflée ou abîmée ne s'ouvre pas et ne se perce pas.</div>
      <h4>Les outils et les procédés</h4>
      <table>
        <tr><th>Besoin</th><th>Procédé</th><th>Moyen</th></tr>
        <tr><td>Refaire une pièce en plastique</td><td>Ajout de matière</td><td>Imprimante 3D</td></tr>
        <tr><td>Découper une plaque</td><td>Enlèvement de matière</td><td>Scie, découpe laser</td></tr>
        <tr><td>Courber une plaque plastique</td><td>Pliage à chaud</td><td>Plieuse chauffante</td></tr>
        <tr><td>Assembler pour pouvoir redémonter</td><td>Assemblage démontable</td><td>Vis et écrou</td></tr>
        <tr><td>Assembler définitivement</td><td>Assemblage fixe</td><td>Colle, rivet</td></tr>
      </table>
      <h4>Piège</h4>
      <p>Un objet collé est difficile à réparer. Un objet vissé se démonte : c'est un bon point pour sa réparabilité.</p>
    `},
    {id: "representation", title: "Représenter un objet : croquis, schéma et modélisation 3D", content: `
      <h4>Pourquoi représenter ?</h4>
      <p>Avant de fabriquer un objet, il faut le <strong>représenter</strong> pour partager ses idées, vérifier les dimensions et préparer la fabrication. Chaque représentation a un usage.</p>
      <h4>Le croquis</h4>
      <p>Un <strong>croquis</strong> est un dessin rapide, à main levée, qui montre l'idée générale. Il peut être annoté (matériaux, dimensions approximatives). On l'utilise au moment de la recherche de solutions.</p>
      <h4>Le schéma</h4>
      <p>Un <strong>schéma</strong> utilise des <strong>symboles normalisés</strong> pour montrer le fonctionnement sans dessiner la forme réelle : schéma électrique (pile, lampe, interrupteur), schéma cinématique (mouvements). Tout le monde le lit de la même façon.</p>
      <h4>Le dessin technique et les vues</h4>
      <ul>
        <li>Les <strong>vues</strong> représentent l'objet vu de face, de dessus, de gauche. Elles sont alignées : la vue de dessus se place sous la vue de face en convention européenne.</li>
        <li>La <strong>perspective</strong> (cavalière ou isométrique) donne une impression de volume.</li>
        <li>On indique les <strong>cotes</strong> (dimensions) en millimètres.</li>
        <li>L'<strong>échelle</strong> indique le rapport entre le dessin et la réalité : 1:2 signifie que le dessin est deux fois plus petit ; 2:1 deux fois plus grand.</li>
      </ul>
      <h4>La modélisation 3D (CAO)</h4>
      <p>La <strong>CAO</strong> (conception assistée par ordinateur) permet de créer une <strong>maquette numérique</strong> en 3D avec un logiciel (SketchUp, Tinkercad, Onshape...). On part d'une <strong>esquisse</strong> en 2D, puis on lui donne un volume par <strong>extrusion</strong> (on « tire » la forme) ; on peut aussi creuser (enlèvement de matière), percer, arrondir.</p>
      <ul>
        <li>Avantages : modifier facilement, voir l'objet sous tous les angles, calculer la masse, tester l'assemblage, partager le fichier.</li>
        <li>Le fichier peut être envoyé à une <strong>imprimante 3D</strong> ou à une machine à découpe laser ou commande numérique pour fabriquer une pièce ou un prototype.</li>
      </ul>
      <h4>Le prototype et la maquette</h4>
      <ul>
        <li>Une <strong>maquette</strong> est une représentation simplifiée, souvent à une autre échelle, pour montrer la forme ou tester une idée.</li>
        <li>Un <strong>prototype</strong> est un premier exemplaire qui fonctionne, réalisé pour vérifier qu'il respecte le cahier des charges avant de fabriquer en série.</li>
      </ul>
      <h4>Piège</h4>
      <p>Un croquis n'a pas besoin d'être à l'échelle ; un dessin technique, si.</p>
      <h4>Fabriquer une forme avec une procédure</h4>
      <p>En 5e, la <strong>procédure</strong> est fournie. Exemple pour l'impression 3D : ouvrir le fichier, vérifier les dimensions, préparer la pièce en couches avec le logiciel, lancer l'impression, attendre le refroidissement, retirer la pièce, la mesurer.</p>
      <h4>Exercice type</h4>
      <p>Sur un dessin à l'échelle 1:2, on mesure 30 mm. La dimension réelle est 30 × 2 = <strong>60 mm</strong>. Pour reconnaître les vues, repère un détail visible (trou, encoche) et cherche où il apparaît sur chaque vue.</p>
    `},
    {id: "projet", title: "Le mini-projet : améliorer un objet et le tester", content: `
      <h4>Le but en 5e</h4>
      <p>On part d'un problème réel et on fabrique une solution qui <strong>améliore un objet existant</strong>. Exemple : la trousse se renverse, on lui ajoute un support.</p>
      <h4>Les étapes</h4>
      <ol>
        <li>Identifier le besoin et lister les exigences.</li>
        <li>Chercher des idées : croquis, remue-méninges.</li>
        <li>Choisir une solution.</li>
        <li>Fabriquer un prototype.</li>
        <li>Tester, puis améliorer.</li>
      </ol>
      <p>Une <strong>revue de projet</strong> est un moment où l'équipe s'arrête pour dire ce qui est fait, ce qui bloque et ce qui reste à faire.</p>
      <h4>Suivre un planning</h4>
      <table>
        <tr><th>Tâche</th><th>Séance 1</th><th>Séance 2</th><th>Séance 3</th><th>Séance 4</th></tr>
        <tr><td>Croquis et choix</td><td>X</td><td></td><td></td><td></td></tr>
        <tr><td>Fabrication</td><td></td><td>X</td><td>X</td><td></td></tr>
        <tr><td>Test</td><td></td><td></td><td></td><td>X</td></tr>
      </table>
      <p>Ce tableau est un <strong>diagramme de planification</strong>. Certaines tâches en attendent d'autres : on ne teste pas avant d'avoir fabriqué.</p>
      <h4>Choisir parmi des propositions</h4>
      <ul>
        <li><strong>Un matériau</strong> : pour un support de trousse, le carton est léger mais craint l'eau, le contreplaqué est rigide, l'acier est lourd. On choisit le contreplaqué.</li>
        <li><strong>Une source d'énergie</strong> : pour une lampe de vélo, une batterie convient car le vélo se déplace. Le secteur ne convient pas.</li>
      </ul>
      <h4>Assembler les constituants</h4>
      <p>Pour une lampe automatique, les constituants sont fournis : batterie, carte programmable, capteur de lumière, DEL. On relie le capteur à une entrée de la carte et la DEL à une sortie. On vérifie le montage avant d'alimenter.</p>
      <h4>Valider avec un test ou une simulation</h4>
      <p>Le <strong>protocole de test</strong> fourni dit quoi mesurer et comment. Une <strong>simulation</strong> fait l'essai sur l'ordinateur, sans casser de pièce.</p>
      <div class="exemple">Exigence : l'étagère plie de 5 mm au plus sous 2 kg.<br>Simulation : planche de 6 mm d'épaisseur, flèche de 8 mm. Planche de 10 mm, flèche de 2 mm.<br>On garde la planche de 10 mm, car 2 mm &lt; 5 mm. (Données fictives.)</div>
      <p>La <strong>flèche</strong> est la distance dont la pièce descend quand elle plie.</p>
      <div class="regle">Valider, c'est comparer le résultat mesuré avec l'exigence, puis conclure par une phrase : « L'exigence est respectée, car... »</div>
      <h4>Piège</h4>
      <p>« Ça a l'air solide » n'est pas une validation. Il faut une mesure.</p>
    `}
  ],
  periods: [
    {"id":"p1","label":"Thème 1 : usages et interactions","dates":"Sep–Oct","themeIds":["besoin-fonctions","evolution-objets","interactions","choisir"]},
    {"id":"p2","label":"Thème 2 : structure et fonctionnement","dates":"Nov–Déc","themeIds":["materiaux","chaines"]},
    {"id":"p3","label":"Thème 2 : données et réseau local","dates":"Jan–Fév","themeIds":["donnees-reseaux","reseau-local"]},
    {"id":"p4","label":"Thème 2 : programmer et réparer","dates":"Mars–Avr","themeIds":["programmation","panne"]},
    {"id":"p5","label":"Thème 3 : concevoir et réaliser","dates":"Mai–Juin","themeIds":["representation","projet"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["besoin-fonctions","evolution-objets","interactions","choisir","materiaux","chaines","donnees-reseaux","reseau-local","programmation","panne","representation","projet"]}
  ]
};
