// Technologie 3e (programme cycle 4, 2015 modifié 2020)
COURS["techno-3e"] = {
  label: "Technologie 3e",
  shortLabel: "Technologie",
  icon: "⚙️",
  level: "3e",
  color: "geo",
  cardClass: "geo",
  themeClass: "geo-theme",
  badgeClass: "badge-cm2-g",
  desc: "Projet, chaînes d'énergie et d'information, matériaux, programmation, réseaux",
  themes: [
    {id: "design", title: "Design, innovation et démarche de projet", content: `
      <h4>Du besoin à l'objet</h4>
      <p>Un <strong>objet technique</strong> est fabriqué par l'être humain pour répondre à un <strong>besoin</strong>. Le besoin s'exprime par trois questions : <strong>à qui</strong> rend-il service ? <strong>sur quoi</strong> agit-il ? <strong>dans quel but</strong> ? (diagramme « bête à cornes »). Exemple : une trottinette électrique rend service à l'usager, agit sur l'usager lui-même, pour lui permettre de se déplacer en ville sans effort.</p>
      <h4>Le cahier des charges</h4>
      <p>Le <strong>cahier des charges</strong> traduit le besoin en exigences précises et vérifiables :</p>
      <ul>
        <li>les <strong>fonctions</strong> que l'objet doit remplir ;</li>
        <li>les <strong>contraintes</strong> à respecter : coût, sécurité, normes, encombrement, masse, autonomie, environnement, esthétique ;</li>
        <li>des <strong>critères</strong> chiffrés avec un <strong>niveau</strong> (exemple : autonomie de 25 km minimum ; masse inférieure à 15 kg).</li>
      </ul>
      <p>En 3e, on représente souvent les exigences avec un <strong>diagramme des exigences</strong> (langage SysML).</p>
      <h4>Invention, innovation, évolution</h4>
      <ul>
        <li>Une <strong>invention</strong> est une idée ou un objet nouveau qui n'existait pas.</li>
        <li>Une <strong>innovation</strong> est une invention (ou une amélioration) qui est <strong>commercialisée</strong> et adoptée par les utilisateurs. Une innovation peut être <strong>de rupture</strong> (le smartphone, qui change les usages) ou <strong>incrémentale</strong> (une petite amélioration d'un produit existant).</li>
      </ul>
      <p>Les objets <strong>évoluent</strong> au fil du temps grâce aux progrès scientifiques et techniques, à l'apparition de nouveaux matériaux et de nouvelles énergies, et à l'évolution des besoins et des modes de vie. Exemple : du téléphone fixe à cadran au smartphone ; de la lampe à incandescence à la LED. On étudie souvent une <strong>frise chronologique</strong> d'une famille d'objets.</p>
      <h4>Le design</h4>
      <p>Le <strong>design</strong> concerne la forme, l'aspect et l'usage d'un objet : <strong>ergonomie</strong> (adaptation à l'utilisateur, confort, facilité d'utilisation), <strong>esthétique</strong> (formes, couleurs, matières) et fonction. Le design doit tenir compte de l'<strong>accessibilité</strong> (personnes en situation de handicap) et de l'éco-conception.</p>
      <h4>La démarche de projet</h4>
      <p>Pour concevoir un objet en équipe, on suit des étapes :</p>
      <ul>
        <li>analyse du besoin et rédaction du cahier des charges ;</li>
        <li>recherche de solutions (<strong>croquis</strong>, remue-méninges, carte mentale) puis choix argumenté ;</li>
        <li>modélisation (CAO) et simulation ;</li>
        <li>réalisation d'un <strong>prototype</strong> ;</li>
        <li>tests et validation par rapport au cahier des charges ;</li>
        <li>présentation du projet (fiche, diaporama, oral).</li>
      </ul>
      <p>On organise le travail avec un <strong>planning</strong> (répartition des tâches, délais). En 3e, le projet peut servir de support à l'oral du brevet.</p>
      <h4>Le cycle de vie et l'éco-conception</h4>
      <p>Le <strong>cycle de vie</strong> d'un objet comprend : extraction des matières premières, fabrication, transport, utilisation, fin de vie (recyclage, réutilisation ou mise en décharge). L'<strong>éco-conception</strong> cherche à réduire l'impact environnemental à chaque étape : moins de matière, matériaux recyclables, réparabilité, faible consommation d'énergie. L'<strong>obsolescence</strong> (programmée ou non) raccourcit la durée de vie et augmente les déchets.</p>
    `},
    {id: "analyse", title: "Objets et systèmes techniques : fonctions et structure", content: `
      <h4>Fonctions d'un objet</h4>
      <ul>
        <li>La <strong>fonction d'usage</strong> dit à quoi sert l'objet, en une phrase simple. Exemple : un sèche-cheveux sert à sécher les cheveux.</li>
        <li>La <strong>fonction d'estime</strong> concerne ce qui plaît à l'utilisateur : couleur, forme, marque, image.</li>
        <li>Les <strong>fonctions techniques</strong> sont les actions internes nécessaires pour assurer la fonction d'usage. Exemple : produire de la chaleur, créer un flux d'air, se brancher sur le secteur.</li>
      </ul>
      <p>Chaque fonction technique est réalisée par une <strong>solution technique</strong>. Exemple : produire de la chaleur, solution technique : résistance chauffante ; créer un flux d'air : moteur et hélice. Pour une même fonction, plusieurs solutions sont possibles ; on choisit selon le cahier des charges (coût, efficacité, sécurité).</p>
      <h4>Objet technique et système</h4>
      <p>Un <strong>système</strong> est un ensemble d'éléments qui interagissent pour remplir une ou plusieurs fonctions. Un <strong>système automatisé</strong> fonctionne sans intervention humaine permanente : il reçoit des informations, les traite et agit (portail automatique, éclairage public, serre automatique, robot aspirateur). Un <strong>système pluritechnique</strong> fait appel à plusieurs domaines : mécanique, électronique, informatique.</p>
      <h4>Les flux</h4>
      <p>Un système échange avec son environnement trois types de <strong>flux</strong> :</p>
      <ul>
        <li><strong>flux de matière</strong> (eau, air, objets transportés) ;</li>
        <li><strong>flux d'énergie</strong> (électrique, mécanique, thermique) ;</li>
        <li><strong>flux d'information</strong> (signal d'un bouton, mesure d'un capteur, message).</li>
      </ul>
      <h4>Représenter un système</h4>
      <p>On utilise plusieurs diagrammes (inspirés du langage <strong>SysML</strong>) :</p>
      <ul>
        <li>le <strong>diagramme des exigences</strong> : ce que le système doit faire et respecter ;</li>
        <li>le <strong>diagramme de cas d'utilisation</strong> : qui utilise le système et pour quoi faire ;</li>
        <li>le <strong>diagramme de blocs</strong> : les éléments (blocs) qui composent le système et leurs liens ;</li>
        <li>le <strong>diagramme d'états</strong> : les différents états du système (ouvert, fermé, en marche, en veille) et ce qui fait passer de l'un à l'autre.</li>
      </ul>
      <p>On décrit aussi un objet par un <strong>schéma</strong>, un <strong>croquis</strong>, une <strong>vue éclatée</strong> ou une <strong>nomenclature</strong> (liste des pièces avec repère, nombre, désignation, matière).</p>
      <h4>Les liaisons mécaniques</h4>
      <p>Les pièces d'un objet sont reliées par des <strong>liaisons</strong> : <strong>encastrement</strong> (aucun mouvement possible, exemple : pièces collées, soudées, vissées), <strong>pivot</strong> (rotation autour d'un axe, exemple : roue, charnière), <strong>glissière</strong> (translation, exemple : tiroir). Pour transmettre et transformer un mouvement on utilise engrenages, poulies et courroie, pignon et chaîne, pignon-crémaillère (rotation en translation), bielle-manivelle.</p>
      <h4>Au brevet</h4>
      <p>On attend de savoir identifier la fonction d'usage d'un objet, associer une solution technique à une fonction, lire un diagramme et justifier un choix de solution à l'aide du cahier des charges.</p>
    `},
    {id: "chaines", title: "Chaîne d'information et chaîne d'énergie", content: `
      <h4>Deux chaînes dans un système automatisé</h4>
      <p>On décrit le fonctionnement d'un système automatisé par deux chaînes : la <strong>chaîne d'information</strong>, qui décide, et la <strong>chaîne d'énergie</strong>, qui agit. Elles sont reliées : la chaîne d'information envoie des <strong>ordres</strong> à la chaîne d'énergie.</p>
      <h4>La chaîne d'information</h4>
      <table>
        <tr><th>Fonction</th><th>Rôle</th><th>Exemples de composants</th></tr>
        <tr><td><strong>Acquérir</strong></td><td>Prélever des informations sur l'environnement ou l'utilisateur</td><td>Capteurs (température, luminosité, présence infrarouge, fin de course), bouton-poussoir, clavier, télécommande</td></tr>
        <tr><td><strong>Traiter</strong></td><td>Analyser les informations et décider selon un programme</td><td>Microcontrôleur, carte programmable (Arduino, micro:bit), ordinateur</td></tr>
        <tr><td><strong>Communiquer</strong></td><td>Transmettre les ordres à la chaîne d'énergie et informer l'utilisateur</td><td>Voyant, LED, écran, haut-parleur, signal radio, wifi</td></tr>
      </table>
      <h4>La chaîne d'énergie</h4>
      <table>
        <tr><th>Fonction</th><th>Rôle</th><th>Exemples de composants</th></tr>
        <tr><td><strong>Alimenter</strong></td><td>Fournir l'énergie au système</td><td>Pile, batterie, secteur 230 V, panneau solaire</td></tr>
        <tr><td><strong>Distribuer</strong></td><td>Laisser passer ou non l'énergie selon les ordres reçus</td><td>Interrupteur, relais, transistor, carte de commande moteur</td></tr>
        <tr><td><strong>Convertir</strong></td><td>Transformer l'énergie en une autre forme</td><td>Moteur (électrique vers mécanique), lampe (électrique vers lumineuse), résistance chauffante</td></tr>
        <tr><td><strong>Transmettre</strong></td><td>Transmettre (et adapter) le mouvement jusqu'à l'élément qui agit</td><td>Engrenages, réducteur, poulies et courroie, pignon-crémaillère</td></tr>
      </table>
      <p>Le résultat est l'<strong>action</strong> sur la matière d'œuvre (ouvrir un portail, chauffer une pièce, déplacer un objet).</p>
      <h4>Exemple complet : le portail automatique</h4>
      <ul>
        <li>Acquérir : la télécommande envoie un signal reçu par un récepteur ; des capteurs de fin de course détectent le portail ouvert ou fermé ; une cellule photoélectrique détecte un obstacle.</li>
        <li>Traiter : la carte électronique décide d'ouvrir ou de fermer.</li>
        <li>Communiquer : elle envoie l'ordre au moteur et allume un feu clignotant orange.</li>
        <li>Alimenter : réseau électrique 230 V (ou panneau solaire et batterie).</li>
        <li>Distribuer : relais ou carte de commande du moteur.</li>
        <li>Convertir : moteur électrique (énergie électrique en énergie mécanique de rotation).</li>
        <li>Transmettre : réducteur et bras articulé ou pignon-crémaillère.</li>
      </ul>
      <h4>Énergie et rendement</h4>
      <p>Les formes d'énergie rencontrées : électrique, mécanique, thermique, lumineuse, chimique. Les <strong>sources</strong> peuvent être renouvelables (solaire, éolien, hydraulique, biomasse) ou non renouvelables (pétrole, gaz, charbon, uranium). À chaque conversion, une partie de l'énergie est <strong>dissipée</strong>, souvent sous forme de chaleur. Le <strong>rendement</strong> = énergie utile / énergie absorbée, toujours inférieur à 1 (100 %). Pour réduire la consommation : composants à bon rendement (LED), mise en veille automatique, isolation, détecteurs de présence.</p>
      <p>Le <strong>stockage</strong> de l'énergie : batterie et pile (énergie chimique), réservoir d'eau en hauteur (énergie potentielle), volant d'inertie. La capacité d'une batterie s'exprime en ampères-heures (Ah) ou en wattheures (Wh).</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Le capteur appartient à la chaîne d'information, l'actionneur (moteur) à la chaîne d'énergie.</li>
        <li>Distribuer ne veut pas dire convertir : le relais ne transforme pas l'énergie, il la laisse passer ou non.</li>
      </ul>
    `},
    {id: "materiaux", title: "Les matériaux : familles, propriétés et choix", content: `
      <h4>Les familles de matériaux</h4>
      <table>
        <tr><th>Famille</th><th>Exemples</th><th>Origine</th></tr>
        <tr><td><strong>Métaux</strong></td><td>Acier (fer + carbone), aluminium, cuivre, zinc</td><td>Minerais extraits du sol</td></tr>
        <tr><td><strong>Matériaux organiques</strong></td><td>Bois, papier, carton, cuir, coton, matières plastiques (PVC, PET, ABS, PLA)</td><td>Végétale, animale ou pétrole (plastiques)</td></tr>
        <tr><td><strong>Céramiques et minéraux</strong></td><td>Verre, porcelaine, béton, brique, pierre</td><td>Minérale (sable, argile, calcaire)</td></tr>
        <tr><td><strong>Composites</strong></td><td>Fibre de carbone, fibre de verre, béton armé, contreplaqué</td><td>Assemblage de plusieurs matériaux pour combiner leurs qualités</td></tr>
      </table>
      <p>Le PLA, plastique souvent utilisé dans les imprimantes 3D du collège, est issu de l'amidon de maïs (biosourcé).</p>
      <h4>Les propriétés des matériaux</h4>
      <ul>
        <li><strong>Mécaniques</strong> : dureté (résistance aux rayures), élasticité (reprendre sa forme), rigidité, résistance à la traction ou à la flexion, fragilité (le verre casse sans se déformer).</li>
        <li><strong>Électriques</strong> : <strong>conducteur</strong> (métaux, surtout le cuivre) ou <strong>isolant</strong> (plastiques, verre, bois sec, céramique).</li>
        <li><strong>Thermiques</strong> : bon conducteur de chaleur (métaux) ou isolant thermique (laine de verre, polystyrène, bois).</li>
        <li><strong>Masse volumique</strong> ρ = m / V : légèreté. Aluminium : 2,7 g/cm<sup>3</sup> ; acier : 7,8 g/cm<sup>3</sup> ; bois : 0,5 à 0,9 g/cm<sup>3</sup>.</li>
        <li><strong>Résistance à la corrosion</strong> : l'acier rouille, l'aluminium et l'acier inoxydable résistent.</li>
        <li><strong>Aspect</strong>, <strong>coût</strong>, facilité de mise en forme, recyclabilité.</li>
      </ul>
      <h4>Choisir un matériau</h4>
      <p>Le choix dépend du <strong>cahier des charges</strong> : on compare les propriétés utiles et on justifie. Exemples :</p>
      <ul>
        <li>fils électriques : âme en <strong>cuivre</strong> (excellent conducteur), gaine en <strong>plastique</strong> (isolant) ;</li>
        <li>cadre de vélo de course : <strong>aluminium</strong> ou <strong>fibre de carbone</strong> (légers et rigides) ;</li>
        <li>casserole : corps en <strong>métal</strong> (conduit la chaleur), poignée en <strong>bakélite</strong> ou bois (isolant thermique) ;</li>
        <li>fenêtre : <strong>double vitrage</strong> (transparent et isolant grâce à la lame d'air ou de gaz).</li>
      </ul>
      <h4>Mise en forme</h4>
      <p>Procédés : découpage, perçage, pliage, thermoformage et moulage (plastiques), usinage (métaux), assemblage (vissage, rivetage, collage, soudage), <strong>impression 3D</strong> (dépôt de fil fondu couche par couche), découpe laser.</p>
      <h4>Impact environnemental</h4>
      <p>L'extraction, la transformation et le transport des matériaux consomment de l'énergie et des ressources. L'<strong>analyse du cycle de vie (ACV)</strong> évalue l'impact d'un produit de l'extraction à la fin de vie. Les solutions : réduire, réutiliser, réparer, <strong>recycler</strong> (aluminium, acier, verre et papier se recyclent bien), utiliser des matériaux biosourcés. Le <strong>tri sélectif</strong> facilite le recyclage. Les plastiques mettent des centaines d'années à se dégrader dans la nature.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Les plastiques sont classés dans les matériaux organiques.</li>
        <li>Un composite associe au moins deux matériaux qui ne se mélangent pas (exemple : béton armé = béton + armatures en acier).</li>
      </ul>
    `},
    {id: "modelisation", title: "Modélisation et simulation", content: `
      <h4>Pourquoi modéliser ?</h4>
      <p>Un <strong>modèle</strong> est une représentation simplifiée d'un objet ou d'un système réel. Il permet de comprendre, de concevoir et de tester <strong>avant de fabriquer</strong> : on gagne du temps, on réduit les coûts et on évite des erreurs.</p>
      <h4>Les différentes représentations</h4>
      <ul>
        <li>Le <strong>croquis</strong> : dessin à main levée pour exprimer rapidement une idée.</li>
        <li>Le <strong>schéma</strong> : représentation simplifiée avec des symboles normalisés (schéma électrique, schéma cinématique).</li>
        <li>Le <strong>dessin technique</strong> : vues de face, de dessus, de côté, avec des cotes (dimensions en mm).</li>
        <li>La <strong>maquette</strong> ou le <strong>prototype</strong> : modèle physique, souvent à échelle réduite, ou premier exemplaire pour tester.</li>
        <li>Le <strong>modèle numérique 3D</strong> réalisé avec un logiciel de <strong>CAO</strong> (conception assistée par ordinateur, par exemple SketchUp, Onshape, Tinkercad, FreeCAD).</li>
        <li>Les <strong>diagrammes SysML</strong> (exigences, blocs, états) et les <strong>algorigrammes</strong> pour le fonctionnement.</li>
      </ul>
      <h4>La CAO</h4>
      <p>Avec un logiciel de CAO, on dessine les pièces en volume, on les assemble et on obtient automatiquement des informations : dimensions, volume, masse (si l'on indique le matériau), vues en plan, éclatés. Le fichier peut être envoyé directement à une machine de fabrication (imprimante 3D, découpeuse laser, fraiseuse à commande numérique) : c'est la <strong>FAO</strong> (fabrication assistée par ordinateur).</p>
      <h4>La simulation</h4>
      <p>Une <strong>simulation</strong> utilise un modèle numérique pour prévoir le comportement du système dans différentes conditions. Exemples :</p>
      <ul>
        <li>simuler la <strong>résistance d'une pièce</strong> soumise à des efforts (zones de contraintes en rouge) ;</li>
        <li>simuler le <strong>comportement thermique</strong> d'une maison selon l'isolation ;</li>
        <li>simuler un <strong>programme</strong> sur une carte virtuelle avant de le téléverser ;</li>
        <li>simuler un <strong>mouvement</strong> (mécanisme, trajectoire d'un robot).</li>
      </ul>
      <h4>Écart entre modèle et réalité</h4>
      <p>Un modèle étant simplifié, les résultats de la simulation peuvent différer de ceux mesurés sur l'objet réel. Il faut donc <strong>comparer les résultats simulés et les mesures</strong>, puis expliquer l'<strong>écart</strong> : hypothèses simplificatrices (frottements négligés, matériau idéal), imprécision des mesures, défauts de fabrication. On peut alors améliorer le modèle ou modifier la conception. Exemple : la simulation prévoit une autonomie de 30 km, les essais donnent 26 km car le modèle ignorait le vent et le poids du sac.</p>
      <h4>Prototypage rapide</h4>
      <p>Une fois le modèle validé, on fabrique un <strong>prototype</strong> rapidement, par exemple avec une <strong>imprimante 3D</strong> (le fichier 3D est découpé en couches par un logiciel « trancheur ») ou une découpeuse laser. Le prototype sert à vérifier en vrai les dimensions, l'assemblage et l'ergonomie, puis on corrige le modèle si nécessaire : conception, simulation et essais forment une boucle d'amélioration.</p>
      <h4>Au brevet</h4>
      <p>On peut te demander de lire une représentation (vue 3D, schéma), de relever une valeur dans les résultats d'une simulation, de la comparer au cahier des charges, et de proposer une modification argumentée.</p>
    `},
    {id: "algorithmes", title: "Algorithmes et programmation", content: `
      <h4>Algorithme et programme</h4>
      <p>Un <strong>algorithme</strong> est une suite finie et ordonnée d'instructions qui permet de résoudre un problème ou de réaliser une tâche. Il peut s'écrire en langage courant ou sous forme d'<strong>algorigramme</strong> (organigramme). Un <strong>programme</strong> est la traduction d'un algorithme dans un <strong>langage de programmation</strong> compréhensible par une machine : par blocs (Scratch, mBlock, MakeCode) ou en texte (Python).</p>
      <h4>Les symboles de l'algorigramme</h4>
      <ul>
        <li><strong>Ovale</strong> (ou rectangle arrondi) : début et fin.</li>
        <li><strong>Rectangle</strong> : action ou instruction (allumer la LED, avancer).</li>
        <li><strong>Losange</strong> : test ou condition, avec deux sorties oui / non.</li>
        <li><strong>Parallélogramme</strong> : entrée ou sortie de données (lire un capteur, afficher).</li>
        <li>Des flèches relient les symboles dans l'ordre d'exécution.</li>
      </ul>
      <h4>Les structures de base</h4>
      <ul>
        <li><strong>Séquence</strong> : instructions exécutées les unes après les autres.</li>
        <li><strong>Structure conditionnelle</strong> : « si … alors … sinon … ». Exemple : si la luminosité est inférieure à 300, alors allumer la lampe, sinon l'éteindre.</li>
        <li><strong>Boucles</strong> : « répéter 10 fois » (nombre connu), « répéter jusqu'à ce que … » (condition d'arrêt), « répéter indéfiniment » (pour les systèmes qui surveillent en permanence).</li>
        <li><strong>Variables</strong> : une variable est une case mémoire qui porte un nom et contient une valeur qui peut changer (un score, une température, un compteur). Instructions : « mettre score à 0 », « ajouter 1 à score ».</li>
        <li><strong>Événements</strong> : déclencher une action quand quelque chose se produit (« quand le drapeau vert est cliqué », « quand on appuie sur le bouton A »).</li>
        <li><strong>Sous-programmes</strong> (blocs personnalisés, fonctions) : regrouper des instructions réutilisées.</li>
        <li><strong>Opérateurs</strong> : mathématiques (+, -, ×, /), comparaison (&lt;, &gt;, =), logiques (et, ou, non).</li>
      </ul>
      <h4>Exemple : éclairage automatique d'un couloir</h4>
      <p>Répéter indéfiniment : si le capteur de présence détecte quelqu'un <strong>et</strong> que la luminosité est faible, alors allumer la lampe, attendre 30 secondes ; sinon éteindre la lampe.</p>
      <h4>Lire et corriger un programme</h4>
      <p>Au brevet, on demande souvent de <strong>compléter</strong> un programme ou un algorigramme, de dire ce que fait un programme pour des valeurs données, ou de trouver une erreur (<strong>bogue</strong>). Méthode : suivre le programme pas à pas en notant la valeur des variables à chaque étape. Exemple : « mettre x à 2 ; répéter 3 fois : mettre x à x × 2 » donne x = 4, puis 8, puis <strong>16</strong>.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Ne pas confondre « répéter jusqu'à » (s'arrête quand la condition devient vraie) et « si » (test fait une seule fois).</li>
        <li>Sans boucle « répéter indéfiniment », un système ne vérifie son capteur qu'une fois.</li>
        <li>Penser à initialiser les variables au début du programme.</li>
      </ul>
    `},
    {id: "capteurs", title: "Capteurs, actionneurs et cartes programmables", content: `
      <h4>Les capteurs</h4>
      <p>Un <strong>capteur</strong> prélève une information sur une grandeur physique (lumière, température, distance, présence, mouvement, humidité) et la transforme en <strong>signal électrique</strong> utilisable par la carte programmable. Il appartient à la fonction <strong>acquérir</strong> de la chaîne d'information.</p>
      <ul>
        <li>Capteur <strong>logique</strong> (ou tout-ou-rien, numérique) : il ne donne que deux valeurs, 0 ou 1 (vrai / faux). Exemples : bouton-poussoir, interrupteur de fin de course, détecteur de présence infrarouge (PIR), interrupteur à lame souple (ILS) commandé par un aimant.</li>
        <li>Capteur <strong>analogique</strong> : il donne une valeur qui varie de façon continue, convertie par la carte en nombre (par exemple de 0 à 1023 sur Arduino, de 0 à 255 pour la luminosité sur micro:bit). Exemples : capteur de luminosité (photorésistance), capteur de température, potentiomètre, capteur d'humidité.</li>
        <li>Capteur à ultrasons : il mesure une <strong>distance</strong> grâce à l'écho d'un ultrason (temps aller-retour).</li>
      </ul>
      <h4>Les actionneurs</h4>
      <p>Un <strong>actionneur</strong> transforme l'énergie reçue en une <strong>action</strong> sur le système ou l'environnement. Il fait partie de la chaîne d'énergie (fonction convertir).</p>
      <ul>
        <li>Moteur à courant continu (rotation), servomoteur (rotation d'un angle précis), moteur pas à pas ;</li>
        <li>vérin (translation), électroaimant ;</li>
        <li>lampe, LED (lumière), buzzer et haut-parleur (son), résistance chauffante (chaleur).</li>
      </ul>
      <p>Les composants qui informent l'utilisateur (LED, afficheur, écran) sont parfois classés dans la fonction communiquer.</p>
      <h4>Les interfaces et cartes programmables</h4>
      <p>Une <strong>carte programmable</strong> (Arduino, micro:bit, carte du robot mBot) contient un <strong>microcontrôleur</strong> : un petit ordinateur qui exécute le programme. Elle possède des <strong>entrées</strong> (où l'on branche les capteurs) et des <strong>sorties</strong> (où l'on branche les actionneurs, souvent via une <strong>interface de puissance</strong> comme un relais ou une carte moteur, car la carte ne peut pas fournir assez de courant). On écrit le programme sur l'ordinateur, puis on le <strong>téléverse</strong> dans la carte.</p>
      <h4>Exemple : serre automatique</h4>
      <ul>
        <li>Capteur de température (analogique) : si la température dépasse 28 °C, le programme commande l'ouverture du toit par un servomoteur.</li>
        <li>Capteur d'humidité du sol : si le sol est trop sec, une pompe d'arrosage est mise en marche.</li>
        <li>Capteur de luminosité : si la luminosité est faible, des LED horticoles s'allument.</li>
      </ul>
      <h4>Objets connectés</h4>
      <p>Un <strong>objet connecté</strong> possède des capteurs et une liaison de communication (wifi, Bluetooth, réseau mobile) qui lui permet d'envoyer ses données et de recevoir des ordres à distance (montre connectée, thermostat, enceinte). Avantages : confort, économies d'énergie, suivi à distance. Limites : consommation d'énergie, sécurité et protection des données personnelles.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Un capteur ne décide rien : c'est le programme qui traite l'information.</li>
        <li>Un bouton-poussoir est un capteur logique (deux états), une photorésistance est un capteur analogique.</li>
      </ul>
    `},
    {id: "reseaux", title: "Réseaux informatiques et Internet", content: `
      <h4>Qu'est-ce qu'un réseau ?</h4>
      <p>Un <strong>réseau informatique</strong> est un ensemble de machines (ordinateurs, téléphones, imprimantes, objets connectés) reliées entre elles pour <strong>échanger des données</strong> et partager des ressources. Les liaisons peuvent être <strong>filaires</strong> (câble Ethernet RJ45, fibre optique) ou <strong>sans fil</strong> (wifi, Bluetooth, 4G/5G). On distingue le <strong>réseau local</strong> (LAN : maison, collège) et le réseau étendu (Internet, qui relie des réseaux du monde entier).</p>
      <h4>Le matériel du réseau</h4>
      <ul>
        <li>Le <strong>commutateur (switch)</strong> relie les machines d'un même réseau local et transmet les données au bon destinataire.</li>
        <li>Le <strong>routeur</strong> relie des réseaux différents entre eux et choisit le chemin des données. La <strong>box</strong> internet joue le rôle de routeur entre le réseau de la maison et Internet.</li>
        <li>Le <strong>point d'accès wifi</strong> permet la connexion sans fil.</li>
        <li>Le <strong>serveur</strong> est un ordinateur qui fournit des services (pages web, fichiers, messagerie) ; le <strong>client</strong> est la machine qui demande le service (ton ordinateur avec son navigateur). C'est le modèle <strong>client-serveur</strong>.</li>
      </ul>
      <h4>Les adresses</h4>
      <ul>
        <li>L'<strong>adresse IP</strong> identifie une machine sur un réseau. En IPv4, elle est formée de 4 nombres de 0 à 255 séparés par des points (exemple : 192.168.1.15). Deux machines d'un même réseau local ont le même début d'adresse (partie réseau) et une fin différente.</li>
        <li>L'<strong>adresse MAC</strong> est l'identifiant physique unique de la carte réseau (exemple : 3C:22:FB:7A:10:4E).</li>
        <li>Le <strong>DNS</strong> traduit un nom de domaine (exemple : education.gouv.fr) en adresse IP, comme un annuaire.</li>
      </ul>
      <h4>Comment circulent les données</h4>
      <p>Les données sont découpées en <strong>paquets</strong>. Chaque paquet contient l'adresse IP de l'expéditeur et celle du destinataire ; les routeurs les acheminent, parfois par des chemins différents, puis ils sont rassemblés à l'arrivée. Les règles de communication s'appellent des <strong>protocoles</strong> : <strong>TCP/IP</strong> (découpage et acheminement), <strong>HTTP/HTTPS</strong> (pages web, le S indiquant une connexion chiffrée), SMTP (envoi de courriels).</p>
      <p>Le <strong>débit</strong> est la quantité de données transmises par seconde, en bits par seconde (Mbit/s, Gbit/s). Rappel : 1 octet = 8 bits. Exemple : télécharger un fichier de 100 Mo (800 Mbit) avec un débit de 100 Mbit/s prend 800 / 100 = 8 s.</p>
      <h4>Internet et le web</h4>
      <p><strong>Internet</strong> est le réseau mondial (l'infrastructure). Le <strong>web</strong> (World Wide Web, créé en 1989) n'est qu'un des services d'Internet : l'ensemble des pages reliées par des liens hypertextes, consultées avec un navigateur, chacune repérée par une <strong>URL</strong>. Les courriels, la visioconférence ou les jeux en ligne sont d'autres services.</p>
      <h4>Usages responsables et sécurité</h4>
      <ul>
        <li>Mots de passe robustes et différents, mises à jour, antivirus, pare-feu.</li>
        <li>Méfiance face à l'<strong>hameçonnage</strong> (faux messages qui demandent des informations).</li>
        <li>Protection des <strong>données personnelles</strong> (RGPD), droit à l'image, traces numériques.</li>
        <li>Impact environnemental du numérique : centres de données, fabrication des appareils. Allonger la durée de vie des équipements est le geste le plus efficace.</li>
      </ul>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Internet et le web ne sont pas synonymes.</li>
        <li>Le switch relie des machines d'un même réseau, le routeur relie des réseaux.</li>
      </ul>
    `}
  ],
  periods: [
    {"id":"p1","label":"Thème 1 : design et projet","dates":"Sep–Oct","themeIds":["design","analyse"]},
    {"id":"p2","label":"Thème 2 : chaînes d'énergie et d'information","dates":"Nov–Déc","themeIds":["chaines"]},
    {"id":"p3","label":"Thème 3 : matériaux et modélisation","dates":"Jan–Fév","themeIds":["materiaux","modelisation"]},
    {"id":"p4","label":"Thème 4 : programmation","dates":"Mar–Avr","themeIds":["algorithmes","capteurs"]},
    {"id":"p5","label":"Thème 5 : réseaux et Internet","dates":"Mai","themeIds":["reseaux"]},
    {"id":"brevet","label":"Révision brevet","dates":"Tout le programme","themeIds":["design","analyse","chaines","materiaux","modelisation","algorithmes","capteurs","reseaux"]}
  ]
};
