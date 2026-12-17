// Technologie 5e (programme cycle 4, 2015 modifié 2020) : progression la plus courante en 5e
COURS["techno-5e"] = {
  label: "Technologie 5e",
  shortLabel: "Technologie",
  icon: "⚙️",
  level: "5e",
  color: "geo",
  cardClass: "geo",
  themeClass: "geo-theme",
  badgeClass: "badge-cm2-g",
  desc: "Besoin et fonctions, évolution des objets, matériaux, chaînes d'énergie et d'information, représentation, programmation, données",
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
      <h4>La démarche de projet</h4>
      <p>En classe, on suit les étapes : <strong>identifier le besoin</strong>, rédiger le cahier des charges, <strong>rechercher des solutions</strong> (croquis, brainstorming), choisir la meilleure, <strong>réaliser un prototype</strong>, <strong>tester</strong> et valider par rapport au cahier des charges, puis améliorer. On travaille en équipe avec un planning.</p>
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
      <h4>Méthode au contrôle</h4>
      <p>Placer des objets sur une frise, expliquer ce qui a changé (matériau, énergie, forme) et pourquoi.</p>
      <h4>Exemple : l'éclairage</h4>
      <p>Bougie, lampe à huile, lampe à pétrole, ampoule à incandescence (Edison, 1879), lampe fluocompacte, puis lampe à DEL. À chaque étape, l'éclairage devient plus sûr, plus durable et plus économe en énergie : une DEL consomme environ 8 fois moins qu'une ampoule à incandescence pour la même lumière.</p>
    `},
    {id: "materiaux", title: "Les matériaux et leur impact sur l'environnement", content: `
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
        <li><strong>Mécaniques</strong> : dureté, résistance, élasticité, rigidité.</li>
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
        <li><strong>Convertir</strong> : un <strong>actionneur</strong> transforme l'énergie (moteur : électrique → mécanique ; lampe : électrique → lumineuse ; haut-parleur : électrique → sonore).</li>
        <li><strong>Transmettre</strong> : transmettre le mouvement jusqu'à l'élément qui agit (engrenages, poulies et courroie, pignon et chaîne, vis sans fin).</li>
      </ul>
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
      <h4>Exercice type</h4>
      <p>On donne une pièce en perspective et trois vues ; il faut retrouver laquelle est la vue de face, de dessus, de gauche. Méthode : repérer un détail visible (trou, encoche) et vérifier où il apparaît sur chaque vue. Autre question fréquente : calculer une dimension réelle avec l'échelle (sur un dessin à l'échelle 1:2, 30 mm mesurés correspondent à 60 mm réels).</p>
    `},
    {id: "programmation", title: "Algorithmes et programmation avec Scratch", content: `
      <h4>Algorithme et programme</h4>
      <ul>
        <li>Un <strong>algorithme</strong> est une suite d'<strong>instructions</strong> ordonnées qui permet de résoudre un problème (une recette de cuisine en est un).</li>
        <li>Un <strong>programme</strong> est un algorithme écrit dans un <strong>langage</strong> compréhensible par une machine. En 5e, on utilise un langage par blocs comme <strong>Scratch</strong> ou MakeCode.</li>
        <li>Un <strong>organigramme</strong> représente un algorithme avec des formes : ovale (début, fin), rectangle (action), losange (test avec deux sorties oui / non).</li>
      </ul>
      <h4>Les événements</h4>
      <p>Un programme démarre sur un <strong>événement</strong> : « quand le drapeau vert est cliqué », « quand la touche espace est pressée », « quand ce lutin est cliqué », « quand je reçois un message ». Plusieurs scripts peuvent tourner en même temps.</p>
      <h4>Les structures de base</h4>
      <ul>
        <li><strong>Séquence</strong> : les instructions s'exécutent dans l'ordre, l'une après l'autre.</li>
        <li><strong>Boucle</strong> : répéter des instructions. « Répéter 10 fois » (nombre connu), « répéter indéfiniment » ou « répéter jusqu'à ce que » (jusqu'à une condition).</li>
        <li><strong>Condition</strong> (test) : « si ... alors ... sinon ». Exemple : si le lutin touche le bord, alors rebondir.</li>
      </ul>
      <h4>Les variables</h4>
      <p>Une <strong>variable</strong> est une case mémoire qui porte un <strong>nom</strong> et contient une <strong>valeur</strong> qui peut changer : le score, le nombre de vies, le temps. On peut la « mettre à » une valeur (initialisation, au début du programme) ou l'« ajouter de » (augmenter).</p>
      <h4>Exemple : tracer un carré</h4>
      <p>Algorithme : répéter 4 fois [avancer de 100 ; tourner de 90 degrés]. Pour un triangle équilatéral, on tourne de 120 degrés à chaque fois (360 divisé par le nombre de côtés).</p>
      <h4>Exemple : un compteur de score</h4>
      <p>Quand le drapeau vert est cliqué : mettre score à 0. Répéter indéfiniment : si la pomme touche le panier, alors ajouter 1 à score.</p>
      <h4>Les coordonnées</h4>
      <p>Dans Scratch, la scène mesure 480 × 360 ; le centre est le point (0 ; 0). x va de -240 à 240 (horizontal), y de -180 à 180 (vertical).</p>
      <h4>Tester et corriger</h4>
      <p>Une erreur dans un programme s'appelle un <strong>bug</strong>. On teste le programme étape par étape pour trouver et corriger l'erreur (débogage). Erreur fréquente : oublier d'initialiser une variable ou la position du lutin au début.</p>
      <h4>Programmer un objet réel</h4>
      <p>Avec une carte comme la micro:bit, le programme lit un <strong>capteur</strong> (bouton, lumière, température) et commande un <strong>actionneur</strong> (LED, moteur, buzzer).</p>
    `},
    {id: "donnees-reseaux", title: "Les données numériques, leur stockage et les réseaux", content: `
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
      <h4>Les réseaux</h4>
      <ul>
        <li>Un <strong>réseau</strong> relie des appareils pour échanger des données. À la maison, la <strong>box</strong> relie les appareils entre eux (par câble ou Wi-Fi) et à <strong>Internet</strong>.</li>
        <li>Internet est un réseau mondial de réseaux. Le <strong>Web</strong> n'est qu'un service d'Internet (les pages consultées avec un navigateur), comme l'est la messagerie.</li>
        <li>Chaque appareil connecté a une <strong>adresse IP</strong> qui l'identifie.</li>
      </ul>
      <h4>Usages responsables</h4>
      <ul>
        <li>Choisir un <strong>mot de passe</strong> long et différent pour chaque compte, ne jamais le partager.</li>
        <li>Protéger ses <strong>données personnelles</strong> (nom, photos, adresse) : ce qui est publié peut rester en ligne.</li>
        <li>Respecter le <strong>droit d'auteur</strong> : on ne peut pas réutiliser n'importe quelle image.</li>
        <li>Réduire l'impact écologique : supprimer ses fichiers inutiles, éviter la vidéo en très haute définition quand ce n'est pas utile.</li>
      </ul>
      <h4>Exercice type</h4>
      <p>« Combien de photos de 4 Mo peut-on stocker sur une clé de 2 Go ? » 2 Go = 2 000 Mo ; 2 000 divisé par 4 = <strong>500 photos</strong>. Toujours convertir dans la même unité avant de calculer.</p>
    `}
  ],
  periods: [
    {"id":"p1","label":"Chapitre 1 : Besoin et fonctions","dates":"Sep–Oct","themeIds":["besoin-fonctions"]},
    {"id":"p2","label":"Chapitre 2 : Évolution et matériaux","dates":"Nov–Déc","themeIds":["evolution-objets","materiaux"]},
    {"id":"p3","label":"Chapitre 3 : Représenter un objet","dates":"Jan–Fév","themeIds":["representation"]},
    {"id":"p4","label":"Chapitre 4 : Systèmes automatisés","dates":"Mars","themeIds":["chaines"]},
    {"id":"p5","label":"Chapitre 5 : Programmer et stocker","dates":"Avr–Juin","themeIds":["programmation","donnees-reseaux"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["besoin-fonctions","evolution-objets","materiaux","chaines","representation","programmation","donnees-reseaux"]}
  ]
};
