// Technologie 4e (programme cycle 4, 2015 modifié 2020)
COURS["techno-4e"] = {
  label: "Technologie 4e",
  shortLabel: "Technologie",
  icon: "⚙️",
  level: "4e",
  color: "geo",
  cardClass: "geo",
  themeClass: "geo-theme",
  badgeClass: "badge-cm2-g",
  desc: "Besoins et innovation, cahier des charges, énergie, information, matériaux, programmation, réseaux",
  themes: [
    {id: "besoins", title: "Besoins, innovation et évolution des objets", content: `
      <h4>Un objet répond à un besoin</h4>
      <p>Un <strong>objet technique</strong> est fabriqué par l'être humain pour répondre à un <strong>besoin</strong>. Le besoin s'exprime par une question : « À qui rend-il service ? Sur quoi agit-il ? Dans quel but ? » (c'est le <strong>diagramme « bête à cornes »</strong>).</p>
      <p>Exemple : une trottinette électrique rend service à l'utilisateur, agit sur l'utilisateur lui-même (son déplacement), pour lui permettre de se déplacer en ville rapidement et sans effort.</p>
      <h4>Fonction d'usage et fonction d'estime</h4>
      <ul>
        <li>La <strong>fonction d'usage</strong> est ce à quoi sert l'objet (une montre sert à donner l'heure).</li>
        <li>La <strong>fonction d'estime</strong> concerne ce qui le rend agréable ou désirable : design, couleur, marque, matériaux.</li>
      </ul>
      <h4>Invention, innovation, évolution</h4>
      <ul>
        <li>Une <strong>invention</strong> est la création de quelque chose qui n'existait pas (exemple : le téléphone, inventé en 1876).</li>
        <li>Une <strong>innovation</strong> est une amélioration d'un objet existant, mise sur le marché et adoptée par les utilisateurs (exemple : l'écran tactile sur le téléphone).</li>
        <li>Une <strong>famille d'objets</strong> regroupe des objets qui ont la même fonction d'usage (tous les objets qui servent à s'éclairer). Une <strong>lignée</strong> regroupe des objets qui ont la même fonction et le même <strong>principe technique</strong> (les lampes à incandescence).</li>
      </ul>
      <p>Les objets évoluent grâce aux <strong>progrès scientifiques</strong>, aux <strong>nouveaux matériaux</strong>, aux <strong>nouvelles sources d'énergie</strong> et à l'évolution des <strong>besoins et des modes de vie</strong>. On représente souvent cette évolution sur une <strong>frise chronologique</strong>. Exemple : bougie, lampe à huile, lampe à incandescence (1879), lampe fluocompacte, lampe LED.</p>
      <h4>Le développement durable</h4>
      <p>Aujourd'hui, on cherche à concevoir des objets qui respectent les trois <strong>piliers du développement durable</strong> : <strong>environnemental</strong> (moins de pollution et de ressources), <strong>économique</strong> (coût raisonnable) et <strong>social</strong> (conditions de travail, accès pour tous). C'est l'<strong>écoconception</strong>.</p>
      <p>L'<strong>indice de réparabilité</strong> (note sur 10, affichée en magasin) indique si un appareil peut être réparé facilement. L'<strong>étiquette énergie</strong> (de A à G) indique sa consommation.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Invention et innovation ne sont pas synonymes : une innovation doit être adoptée.</li>
        <li>Famille (même fonction) et lignée (même fonction ET même principe) se confondent souvent.</li>
      </ul>
      <h4>Ce qu'on attend en contrôle</h4>
      <p>Compléter une bête à cornes, distinguer fonction d'usage et fonction d'estime, classer des objets dans une famille ou une lignée, placer des objets sur une frise chronologique et justifier une évolution par un progrès technique ou un nouveau besoin.</p>
    `},
    {id: "cahier", title: "Cahier des charges, fonctions techniques et représentations", content: `
      <h4>Le cahier des charges</h4>
      <p>Avant de concevoir un objet, on rédige un <strong>cahier des charges</strong> : un document qui précise ce que l'objet doit faire et les <strong>contraintes</strong> à respecter. Pour chaque contrainte, on donne un <strong>critère</strong> et un <strong>niveau</strong> (valeur chiffrée).</p>
      <table>
        <tr><th>Fonction ou contrainte</th><th>Critère</th><th>Niveau</th></tr>
        <tr><td>Avoir une autonomie suffisante</td><td>Distance parcourue</td><td>Au moins 25 km</td></tr>
        <tr><td>Être léger</td><td>Masse</td><td>Moins de 12 kg</td></tr>
        <tr><td>Respecter un budget</td><td>Prix</td><td>Moins de 300 euros</td></tr>
      </table>
      <p>Les contraintes peuvent être liées à la sécurité, à l'environnement, à l'esthétique, au coût, à l'ergonomie (confort d'utilisation) ou aux <strong>normes</strong> (exemple : le marquage CE).</p>
      <h4>Fonctions techniques et solutions techniques</h4>
      <p>Pour assurer sa fonction d'usage, un objet réalise plusieurs <strong>fonctions techniques</strong> (exemples : « transformer l'énergie électrique en énergie mécanique », « guider en rotation »). Chaque fonction technique est réalisée par une <strong>solution technique</strong> (un moteur, un roulement à billes). Une même fonction peut avoir plusieurs solutions.</p>
      <h4>La démarche de projet</h4>
      <ul>
        <li>Analyse du besoin et rédaction du cahier des charges.</li>
        <li>Recherche de solutions (croquis, schémas), puis choix de la meilleure.</li>
        <li><strong>Modélisation</strong> (maquette numérique, simulation) puis <strong>prototype</strong>.</li>
        <li>Tests : vérifier que le prototype respecte le cahier des charges.</li>
        <li>Communication des résultats, <strong>revues de projet</strong> pour faire le point.</li>
      </ul>
      <p>On organise le travail avec un <strong>planning</strong> (diagramme de Gantt) et on répartit les tâches dans l'équipe.</p>
      <h4>Représenter un objet</h4>
      <ul>
        <li>Le <strong>croquis</strong> : dessin à main levée, rapide.</li>
        <li>Le <strong>schéma</strong> : représentation simplifiée avec des symboles normalisés (schéma électrique, schéma cinématique).</li>
        <li>La <strong>modélisation 3D</strong> avec un logiciel de CAO (conception assistée par ordinateur) : on obtient une <strong>maquette numérique</strong>, qu'on peut faire tourner, coter, simuler, ou envoyer vers une imprimante 3D.</li>
        <li>Le <strong>dessin technique</strong> en vues (face, dessus, gauche) avec des <strong>cotes</strong> (dimensions en mm).</li>
        <li>La <strong>nomenclature</strong> liste les pièces d'un objet (repère, nombre, désignation, matière).</li>
      </ul>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Une contrainte sans niveau chiffré ne permet pas de vérifier si l'objet est réussi.</li>
        <li>Une maquette numérique n'est pas un prototype : le prototype est un objet réel.</li>
      </ul>
      <h4>Ce qu'on attend en contrôle</h4>
      <p>Lire et compléter un tableau de cahier des charges (fonction, critère, niveau), associer une fonction technique à sa solution technique, et choisir le mode de représentation adapté (croquis, schéma, modèle 3D, nomenclature).</p>
    `},
    {id: "energie", title: "L'énergie et la chaîne d'énergie", content: `
      <h4>Les formes d'énergie</h4>
      <ul>
        <li><strong>Énergie électrique</strong> (courant), <strong>mécanique</strong> (mouvement), <strong>thermique</strong> (chaleur), <strong>lumineuse</strong>, <strong>chimique</strong> (stockée dans les piles, les carburants, les aliments), <strong>nucléaire</strong>.</li>
        <li>L'énergie se mesure en <strong>joules (J)</strong> ; pour l'électricité, on utilise souvent le <strong>wattheure (Wh)</strong> ou le kilowattheure (kWh). La puissance se mesure en <strong>watts (W)</strong>.</li>
      </ul>
      <h4>Les sources d'énergie</h4>
      <ul>
        <li><strong>Renouvelables</strong> : soleil, vent, eau (hydraulique), biomasse, géothermie. Elles ne s'épuisent pas à notre échelle.</li>
        <li><strong>Non renouvelables</strong> : pétrole, gaz, charbon (énergies <strong>fossiles</strong>, qui émettent du CO<sub>2</sub>) et uranium (nucléaire).</li>
      </ul>
      <h4>La chaîne d'énergie</h4>
      <p>Dans un objet, la <strong>chaîne d'énergie</strong> regroupe les composants qui fournissent l'énergie et la transforment en action. Elle comporte quatre fonctions :</p>
      <table>
        <tr><th>Fonction</th><th>Rôle</th><th>Exemples</th></tr>
        <tr><td><strong>Alimenter</strong></td><td>Fournir l'énergie</td><td>Pile, batterie, prise secteur, panneau solaire</td></tr>
        <tr><td><strong>Distribuer</strong></td><td>Laisser passer ou non l'énergie vers l'actionneur</td><td>Interrupteur, relais, transistor, carte de commande</td></tr>
        <tr><td><strong>Convertir</strong></td><td>Transformer l'énergie</td><td>Moteur, lampe, résistance chauffante, haut-parleur</td></tr>
        <tr><td><strong>Transmettre</strong></td><td>Transmettre et adapter le mouvement</td><td>Engrenages, poulies et courroie, pignon et chaîne</td></tr>
      </table>
      <p>Exemple (portail automatique) : le secteur alimente, une carte et un relais distribuent, un moteur convertit l'énergie électrique en énergie mécanique, un système vis-écrou transmet le mouvement au portail.</p>
      <h4>Conversions et rendement</h4>
      <p>Un <strong>convertisseur</strong> transforme une forme d'énergie en une autre : un moteur (électrique vers mécanique), une lampe (électrique vers lumineuse), un panneau photovoltaïque (lumineuse vers électrique), une éolienne (mécanique vers électrique). Une partie de l'énergie est toujours « perdue », le plus souvent sous forme de <strong>chaleur</strong>. Le <strong>rendement</strong> compare l'énergie utile à l'énergie consommée ; il est toujours inférieur à 100 %.</p>
      <p>On représente ces conversions par une <strong>chaîne énergétique</strong> (diagramme avec des flèches).</p>
      <h4>Le stockage</h4>
      <p>L'énergie électrique se stocke dans une <strong>batterie</strong> (sous forme chimique) ; sa capacité s'exprime en mAh ou en Wh. Une batterie est rechargeable, une pile ne l'est pas.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>« Distribuer » ne transforme pas l'énergie : il la laisse passer ou la coupe.</li>
        <li>L'énergie ne disparaît pas, elle se transforme.</li>
      </ul>
      <h4>Ce qu'on attend en contrôle</h4>
      <p>Identifier sur un objet réel les quatre fonctions de la chaîne d'énergie (alimenter, distribuer, convertir, transmettre), nommer la forme d'énergie à l'entrée et à la sortie d'un convertisseur, et classer des sources d'énergie en renouvelables ou non.</p>
    `},
    {id: "information", title: "La chaîne d'information : capteurs, traitement, actionneurs", content: `
      <h4>Les objets qui « réagissent »</h4>
      <p>Beaucoup d'objets sont <strong>automatisés</strong> : ils réagissent seuls à leur environnement (éclairage automatique, barrière de parking, robot aspirateur). Ils possèdent une <strong>chaîne d'information</strong>, qui commande la chaîne d'énergie.</p>
      <h4>Les trois fonctions de la chaîne d'information</h4>
      <table>
        <tr><th>Fonction</th><th>Rôle</th><th>Exemples</th></tr>
        <tr><td><strong>Acquérir</strong></td><td>Prélever une information sur l'environnement ou l'utilisateur</td><td>Capteurs : bouton-poussoir, capteur de lumière, de température, détecteur de mouvement (infrarouge), capteur à ultrasons, fin de course</td></tr>
        <tr><td><strong>Traiter</strong></td><td>Analyser l'information et décider selon un programme</td><td>Microcontrôleur, carte programmable (Arduino, micro:bit)</td></tr>
        <tr><td><strong>Communiquer</strong></td><td>Envoyer un ordre ou une information</td><td>Vers l'utilisateur (écran, voyant, buzzer) ou vers la chaîne d'énergie (ordre au relais)</td></tr>
      </table>
      <p>Exemple (éclairage automatique d'un couloir) : un <strong>détecteur de présence</strong> acquiert le passage d'une personne ; le microcontrôleur traite (« si présence, allumer pendant 2 minutes ») ; il communique l'ordre au relais qui distribue l'énergie à la lampe.</p>
      <h4>Capteurs et actionneurs</h4>
      <ul>
        <li>Un <strong>capteur</strong> transforme une grandeur physique (lumière, température, distance) en un <strong>signal électrique</strong>.</li>
        <li>Un <strong>actionneur</strong> transforme l'énergie pour agir sur le système : moteur, vérin, lampe, buzzer, servomoteur.</li>
        <li>Une <strong>interface homme-machine</strong> (IHM) permet le dialogue avec l'utilisateur : boutons, écran tactile, voyants.</li>
      </ul>
      <h4>Signal logique ou analogique</h4>
      <ul>
        <li>Un signal <strong>logique</strong> (ou tout-ou-rien, binaire) n'a que <strong>deux états</strong> : 0 ou 1 (bouton appuyé ou non).</li>
        <li>Un signal <strong>analogique</strong> peut prendre une <strong>infinité de valeurs</strong> dans un intervalle (température, luminosité).</li>
        <li>Un signal <strong>numérique</strong> est une suite de nombres ; le microcontrôleur convertit le signal analogique en valeur numérique (par exemple entre 0 et 1023).</li>
      </ul>
      <h4>Le codage de l'information</h4>
      <p>L'ordinateur code tout en <strong>binaire</strong> (0 et 1). Un <strong>bit</strong> est un chiffre binaire ; un <strong>octet</strong> = 8 bits, ce qui permet 2<sup>8</sup> = 256 valeurs. 1 ko = 1 000 octets, 1 Mo = 1 000 ko, 1 Go = 1 000 Mo.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Un capteur ne décide rien : c'est le microcontrôleur qui traite.</li>
        <li>Un bouton-poussoir est un capteur logique, une photorésistance un capteur analogique.</li>
      </ul>
      <h4>Ce qu'on attend en contrôle</h4>
      <p>Placer les composants d'un système automatisé dans la chaîne d'information (acquérir, traiter, communiquer), distinguer capteur et actionneur, dire si un signal est logique ou analogique et convertir des octets en ko, Mo ou Go.</p>
    `},
    {id: "materiaux", title: "Les matériaux : familles, propriétés et impact", content: `
      <h4>Les familles de matériaux</h4>
      <table>
        <tr><th>Famille</th><th>Exemples</th></tr>
        <tr><td><strong>Métaux</strong></td><td>Acier (fer + carbone), aluminium, cuivre, zinc</td></tr>
        <tr><td><strong>Matières plastiques</strong> (organiques de synthèse)</td><td>PVC, polystyrène, PET (bouteilles), ABS, PLA (impression 3D)</td></tr>
        <tr><td><strong>Matériaux organiques naturels</strong></td><td>Bois, carton, papier, cuir, coton, laine</td></tr>
        <tr><td><strong>Céramiques et minéraux</strong></td><td>Verre, porcelaine, terre cuite, béton, pierre</td></tr>
        <tr><td><strong>Composites</strong></td><td>Assemblage de plusieurs matériaux : fibre de carbone, béton armé, contreplaqué</td></tr>
      </table>
      <h4>Les propriétés des matériaux</h4>
      <ul>
        <li><strong>Mécaniques</strong> : résistance aux efforts (traction, compression, flexion, torsion), dureté, élasticité.</li>
        <li><strong>Électriques</strong> : <strong>conducteur</strong> (métaux) ou <strong>isolant</strong> (plastique, bois, verre).</li>
        <li><strong>Thermiques</strong> : bon ou mauvais conducteur de la chaleur. Les métaux conduisent bien la chaleur ; le polystyrène expansé est un bon isolant.</li>
        <li><strong>Autres</strong> : masse volumique (légèreté), résistance à la corrosion (l'acier rouille, l'aluminium et l'acier inoxydable résistent), transparence, aspect.</li>
      </ul>
      <h4>Choisir un matériau</h4>
      <p>On choisit un matériau selon les <strong>contraintes du cahier des charges</strong> : propriétés nécessaires, <strong>coût</strong>, facilité de mise en forme, <strong>impact environnemental</strong>, possibilité de recyclage. Exemple : un cadre de vélo de course en aluminium ou en fibre de carbone pour la légèreté ; une casserole en acier inoxydable (conducteur thermique) avec un manche en bakélite (isolant).</p>
      <h4>Les procédés de mise en forme</h4>
      <ul>
        <li>Par <strong>enlèvement de matière</strong> : découpe, perçage, usinage (fraiseuse à commande numérique), découpe laser.</li>
        <li>Par <strong>déformation</strong> : pliage, emboutissage, thermoformage (plastique chauffé).</li>
        <li>Par <strong>moulage</strong> : injection de plastique, fonderie.</li>
        <li>Par <strong>ajout de matière</strong> : impression 3D (fabrication additive).</li>
      </ul>
      <h4>Cycle de vie et recyclage</h4>
      <p>Le <strong>cycle de vie</strong> d'un objet comprend : extraction des matières premières, fabrication, transport, utilisation, fin de vie (réparation, réemploi, recyclage, élimination). Chaque étape a un impact sur l'environnement. Les métaux, le verre, le papier et beaucoup de plastiques sont <strong>recyclables</strong>. Le tri sélectif est indispensable.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Tous les métaux ne sont pas attirés par un aimant : l'aluminium et le cuivre ne le sont pas.</li>
        <li>Un matériau « naturel » n'est pas toujours le meilleur choix écologique (transport, traitements).</li>
      </ul>
      <h4>Ce qu'on attend en contrôle</h4>
      <p>Classer des matériaux par famille, citer leurs propriétés, justifier le choix d'un matériau en fonction du cahier des charges et de l'environnement, et décrire les étapes du cycle de vie d'un objet.</p>
    `},
    {id: "programmation", title: "Algorithmes et programmation", content: `
      <h4>Algorithme et programme</h4>
      <p>Un <strong>algorithme</strong> est une suite d'instructions ordonnées permettant de résoudre un problème. Un <strong>programme</strong> est la traduction d'un algorithme dans un <strong>langage</strong> compréhensible par une machine. Au collège, on utilise souvent la <strong>programmation par blocs</strong> (Scratch, mBlock, MakeCode).</p>
      <p>On représente un algorithme par un <strong>texte</strong> structuré ou un <strong>logigramme</strong> (organigramme) : ovale pour début et fin, rectangle pour une action, losange pour une condition.</p>
      <h4>Les structures à connaître</h4>
      <ul>
        <li><strong>Séquence</strong> : les instructions s'exécutent l'une après l'autre, dans l'ordre.</li>
        <li><strong>Événement</strong> : le programme démarre quand quelque chose se produit (« quand le drapeau vert est cliqué », « quand le bouton A est pressé »).</li>
        <li><strong>Condition</strong> (instruction conditionnelle) : « <strong>si</strong> ... <strong>alors</strong> ... <strong>sinon</strong> ... ». Exemple : si la luminosité est inférieure à 300, alors allumer la lampe, sinon l'éteindre.</li>
        <li><strong>Boucle</strong> : répéter des instructions. « Répéter 10 fois », « répéter jusqu'à ce que ... », « répéter indéfiniment ».</li>
        <li><strong>Variable</strong> : une « boîte » nommée qui stocke une valeur pouvant changer (un score, une température, un compteur).</li>
      </ul>
      <h4>Opérateurs</h4>
      <ul>
        <li><strong>Arithmétiques</strong> : +, −, ×, ÷.</li>
        <li><strong>De comparaison</strong> : =, &lt;, &gt;.</li>
        <li><strong>Logiques</strong> : ET (les deux conditions vraies), OU (au moins une vraie), NON.</li>
      </ul>
      <h4>Exemple : barrière de parking</h4>
      <p>Répéter indéfiniment : si le capteur détecte une voiture ET que le parking n'est pas plein, alors lever la barrière, attendre 5 secondes, baisser la barrière, ajouter 1 à la variable « nombre de voitures ».</p>
      <h4>Sous-programmes</h4>
      <p>Pour un programme long, on crée des <strong>sous-programmes</strong> (blocs personnalisés ou fonctions) réutilisables, ce qui rend le programme plus lisible.</p>
      <h4>Tester et corriger</h4>
      <p>Un programme se <strong>teste</strong> étape par étape. Une erreur s'appelle un <strong>bug</strong> ; la corriger, c'est <strong>déboguer</strong>. On vérifie que le comportement obtenu correspond au cahier des charges.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Une boucle « répéter indéfiniment » ne s'arrête jamais : les instructions après elle ne s'exécutent pas.</li>
        <li>Penser à <strong>initialiser</strong> les variables (les mettre à 0 au départ).</li>
        <li>L'ordre des instructions compte.</li>
      </ul>
      <h4>Ce qu'on attend en contrôle</h4>
      <p>Lire un programme par blocs et prévoir ce qu'il fait, compléter un algorithme avec une condition ou une boucle, utiliser une variable comme compteur et repérer l'erreur dans un programme qui ne fonctionne pas.</p>
    `},
    {id: "reseaux", title: "Réseaux, données et usage responsable du numérique", content: `
      <h4>Qu'est-ce qu'un réseau ?</h4>
      <p>Un <strong>réseau informatique</strong> est un ensemble de matériels reliés qui échangent des informations. Au collège, on parle de <strong>réseau local</strong> (dans un bâtiment) ; <strong>Internet</strong> est un « réseau de réseaux » mondial.</p>
      <ul>
        <li><strong>Terminaux</strong> (clients) : ordinateurs, smartphones, imprimantes.</li>
        <li><strong>Serveur</strong> : ordinateur qui fournit un service (stocker des fichiers, héberger un site).</li>
        <li><strong>Commutateur</strong> (switch) : relie les appareils d'un même réseau local.</li>
        <li><strong>Routeur</strong> (la « box ») : relie des réseaux différents, par exemple le réseau de la maison à Internet.</li>
        <li><strong>Carte réseau</strong> : permet à un appareil de se connecter (filaire ou Wi-Fi).</li>
      </ul>
      <p>Les liaisons peuvent être <strong>filaires</strong> (câble Ethernet, fibre optique) ou <strong>sans fil</strong> (Wi-Fi, Bluetooth, 4G/5G).</p>
      <h4>Adresses et débit</h4>
      <p>Chaque appareil connecté a une <strong>adresse IP</strong> (exemple : 192.168.1.12) qui l'identifie dans le réseau, comme une adresse postale. Les informations circulent découpées en <strong>paquets</strong>. Le <strong>débit</strong> est la quantité de données transmise par seconde, en bits par seconde (Mbit/s).</p>
      <p>Internet et le <strong>Web</strong> ne sont pas la même chose : le Web (sites, pages, liens) est un service qui fonctionne grâce à Internet, comme la messagerie.</p>
      <h4>Les données et leur stockage</h4>
      <p>Les données sont enregistrées dans des <strong>fichiers</strong> dont l'<strong>extension</strong> indique le format (.jpg image, .mp3 son, .txt texte, .pdf document). On les range dans des <strong>dossiers</strong>. Elles peuvent être stockées localement (disque dur, clé USB) ou dans le <strong>cloud</strong> (serveurs distants). Les données peuvent être organisées et traitées dans un <strong>tableur</strong>.</p>
      <h4>Sécurité et cybersécurité</h4>
      <ul>
        <li>Utiliser des <strong>mots de passe</strong> longs, différents pour chaque compte, et ne jamais les partager.</li>
        <li>Se méfier de l'<strong>hameçonnage</strong> (faux messages qui demandent des informations personnelles).</li>
        <li>Faire les mises à jour, utiliser un antivirus, sauvegarder ses fichiers.</li>
        <li>Protéger ses <strong>données personnelles</strong> : elles sont protégées par la loi (RGPD) ; ce qu'on publie peut rester en ligne longtemps.</li>
        <li>Le <strong>cyberharcèlement</strong> est puni par la loi ; on peut le signaler (numéro 3018).</li>
      </ul>
      <h4>Impact environnemental du numérique</h4>
      <p>La fabrication des appareils et le fonctionnement des serveurs consomment beaucoup d'énergie et de ressources. Garder ses appareils plus longtemps et limiter le streaming réduisent cet impact.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Le routeur relie des réseaux différents ; le commutateur relie les appareils d'un même réseau.</li>
        <li>Supprimer une publication ne garantit pas qu'elle a disparu (captures, copies).</li>
      </ul>
    `}
  ],
  periods: [
    {"id":"p1","label":"Thème 1 : besoins et projet","dates":"Sep–Oct","themeIds":["besoins","cahier"]},
    {"id":"p2","label":"Thème 2 : énergie","dates":"Nov–Déc","themeIds":["energie"]},
    {"id":"p3","label":"Thème 3 : information et programmation","dates":"Jan–Mars","themeIds":["information","programmation"]},
    {"id":"p4","label":"Thème 4 : matériaux","dates":"Avr","themeIds":["materiaux"]},
    {"id":"p5","label":"Thème 5 : réseaux et numérique","dates":"Mai–Juin","themeIds":["reseaux"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["besoins","cahier","energie","information","materiaux","programmation","reseaux"]}
  ]
};
