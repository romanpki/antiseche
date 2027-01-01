// Technologie 3e : programme de cycle 4 (arrêté publié au BO n° 9 du 29 février 2024, en vigueur en 3e depuis la rentrée 2026)
// https://www.education.gouv.fr/bo/2024/Hebdo9/MENE2402802A : trois thèmes (usages et interactions ; structure et fonctionnement ; création et réalisation)
COURS["techno-3e"] = {
  label: "Technologie 3e",
  shortLabel: "Technologie",
  icon: "⚙️",
  level: "3e",
  color: "geo",
  cardClass: "geo",
  themeClass: "geo-theme",
  badgeClass: "badge-cm2-g",
  desc: "Innovation et société, IA, choix argumentés, énergie et information, données, routage, dépannage, programmation, projet",
  themes: [
    {id: "design", title: "Innovation, design et société", content: `
      <h4>Du besoin à l'objet</h4>
      <p>Un <strong>objet technique</strong> est fabriqué par l'être humain pour répondre à un <strong>besoin</strong>. Le besoin s'exprime par trois questions : <strong>à qui</strong> rend-il service ? <strong>sur quoi</strong> agit-il ? <strong>dans quel but</strong> ? (diagramme « bête à cornes »). Exemple : une trottinette électrique rend service à l'usager, agit sur l'usager lui-même, pour lui permettre de se déplacer en ville sans effort.</p>
      <h4>Le cahier des charges</h4>
      <p>Le <strong>cahier des charges</strong> traduit le besoin en exigences précises et vérifiables :</p>
      <ul>
        <li>les <strong>fonctions</strong> que l'objet doit remplir ;</li>
        <li>les <strong>contraintes</strong> à respecter : coût, sécurité, normes, encombrement, masse, autonomie, environnement, esthétique ;</li>
        <li>des <strong>critères</strong> chiffrés avec un <strong>niveau</strong> (exemple : autonomie de 25 km minimum ; masse inférieure à 15 kg).</li>
      </ul>
      <h4>Invention, innovation, évolution</h4>
      <ul>
        <li>Une <strong>invention</strong> est une idée ou un objet nouveau qui n'existait pas.</li>
        <li>Une <strong>innovation</strong> est une invention (ou une amélioration) qui est <strong>commercialisée</strong> et adoptée par les utilisateurs. Une innovation peut être <strong>de rupture</strong> (le smartphone, qui change les usages) ou <strong>incrémentale</strong> (une petite amélioration d'un produit existant).</li>
      </ul>
      <p>Les objets <strong>évoluent</strong> au fil du temps grâce aux progrès scientifiques et techniques, à l'apparition de nouveaux matériaux et de nouvelles énergies, et à l'évolution des besoins et des modes de vie. Exemple : du téléphone fixe à cadran au smartphone ; de la lampe à incandescence à la LED. On étudie souvent une <strong>frise chronologique</strong> d'une famille d'objets.</p>
      <h4>L'objet change la société</h4>
      <p>Une <strong>incidence sociétale</strong> est un effet sur la façon de vivre, de travailler, de se soigner ou de se déplacer. Elle peut être positive et négative à la fois. Exemple : la visioconférence évite des trajets, mais peut isoler et brouiller la limite entre travail et vie privée.</p>
      <h4>La société change l'objet</h4>
      <p>Une <strong>contrainte sociétale</strong> est une demande de la société qui oblige à concevoir autrement : loi, norme, santé, accessibilité, environnement.</p>
      <table>
        <tr><th>Contrainte sociétale</th><th>Effet sur la conception</th></tr>
        <tr><td>Chargeur commun USB-C demandé par l'Union européenne</td><td>Même prise sur les téléphones, tablettes et autres petits appareils</td></tr>
        <tr><td>Accessibilité</td><td>Annonces sonores et plancher bas dans les bus</td></tr>
        <tr><td>Réduction des émissions de CO<sub>2</sub></td><td>Voitures électriques, moteurs plus sobres</td></tr>
      </table>
      <h4>Rédiger un argumentaire court</h4>
      <p>Un plan simple en quatre phrases : <strong>affirmer, expliquer, donner un exemple, nuancer</strong>.</p>
      <div class="exemple">« Le vélo à assistance électrique modifie les déplacements. En effet, il réduit l'effort et permet des trajets plus longs. Par exemple, une personne qui habite à 8 km de son travail peut y aller sans voiture. Cependant, son prix est élevé et sa batterie doit être recyclée. »</div>
      <h4>Le design</h4>
      <p>Le <strong>design</strong> concerne la forme, l'aspect et l'usage d'un objet : <strong>ergonomie</strong> (adaptation à l'utilisateur, confort, facilité d'utilisation), <strong>esthétique</strong> (formes, couleurs, matières) et fonction. Le design doit tenir compte de l'<strong>accessibilité</strong> (personnes en situation de handicap) et de l'éco-conception.</p>
      <h4>Le cycle de vie et l'éco-conception</h4>
      <p>Le <strong>cycle de vie</strong> d'un objet comprend : extraction des matières premières, fabrication, transport, utilisation, fin de vie (recyclage, réutilisation ou mise en décharge). L'<strong>éco-conception</strong> cherche à réduire l'impact environnemental à chaque étape : moins de matière, matériaux recyclables, réparabilité, faible consommation d'énergie. L'<strong>obsolescence</strong> (programmée ou non) raccourcit la durée de vie et augmente les déchets.</p>
    `},
    {id: "ia-numerique", title: "Intelligence artificielle et usage raisonné du numérique", content: `
      <h4>Qu'est-ce qu'une IA ?</h4>
      <p>Une <strong>intelligence artificielle</strong> (IA) est un programme qui réalise des tâches que l'on associe à l'intelligence humaine : reconnaître, prévoir, traduire, rédiger. Beaucoup d'IA <strong>apprennent</strong> à partir de données, au lieu de suivre seulement des règles écrites à la main.</p>
      <h4>Les grands types d'apprentissage</h4>
      <table>
        <tr><th>Type</th><th>Principe</th><th>Exemple</th></tr>
        <tr><td><strong>Supervisé</strong></td><td>On donne des exemples avec la bonne réponse</td><td>Des milliers de photos marquées « chat » ou « chien » pour identifier un animal</td></tr>
        <tr><td><strong>Non supervisé</strong></td><td>On donne des données sans réponse ; l'IA forme des groupes qui se ressemblent</td><td>Regrouper des clients aux achats proches</td></tr>
        <tr><td><strong>Par renforcement</strong></td><td>L'IA essaie, reçoit une récompense ou une pénalité, et s'améliore</td><td>Un robot qui apprend à marcher</td></tr>
      </table>
      <h4>Des usages courants</h4>
      <ul>
        <li><strong>Géolocalisation</strong> : prévoir un temps de trajet selon la circulation.</li>
        <li><strong>Identification</strong> : reconnaître un visage, une plante, une plaque.</li>
        <li><strong>Calcul</strong> et prévision : estimer une consommation d'énergie.</li>
        <li><strong>Traduction</strong> et rédaction : une IA <strong>générative</strong> produit du texte, des images ou du son.</li>
      </ul>
      <h4>Les biais et les limites</h4>
      <p>Un <strong>biais</strong> est une erreur qui va toujours dans le même sens. Il vient souvent de données incomplètes ou déséquilibrées.</p>
      <div class="exemple">Une IA apprend à reconnaître des vélos avec 950 photos de jour et 50 photos de nuit. Seulement 50 ÷ 1 000 = 5 % des images montrent la nuit. Elle risque de se tromper souvent la nuit. Remède : ajouter des photos de nuit et tester ce cas à part.</div>
      <ul>
        <li>Une IA peut reproduire des inégalités présentes dans ses données.</li>
        <li>Une IA générative peut inventer une réponse fausse avec assurance : on vérifie avec une source fiable.</li>
        <li>Elle peut servir à fabriquer de fausses images ou de fausses voix.</li>
        <li>L'entraînement et l'usage consomment de l'électricité.</li>
        <li>Ce que l'on écrit peut être conservé : pas de données personnelles.</li>
      </ul>
      <h4>Un usage raisonné des objets communicants</h4>
      <p>L'<strong>identité numérique</strong> est l'ensemble des informations qui te concernent en ligne : ce que tu publies, ce que les autres publient et les traces que tu laisses.</p>
      <table>
        <tr><th>Trace ou donnée</th><th>Règle à appliquer</th></tr>
        <tr><td>Témoins de connexion (cookies)</td><td>Refuser ceux qui ne sont pas nécessaires, les effacer régulièrement</td></tr>
        <tr><td>Géolocalisation</td><td>L'autoriser seulement quand l'application en a besoin</td></tr>
        <tr><td>Objet connecté de la maison</td><td>Changer le mot de passe d'origine, faire les mises à jour</td></tr>
        <tr><td>Photos et commentaires</td><td>Demander l'accord des personnes, limiter le public</td></tr>
      </table>
      <h4>Le numérique dans la société et les métiers</h4>
      <p>Le développement du numérique est <strong>stratégique</strong> : l'énergie, les transports, les hôpitaux et les entreprises en dépendent. Les pays cherchent à maîtriser leurs réseaux, leurs données et leurs composants.</p>
      <ul>
        <li>Des métiers se développent : cybersécurité, analyse de données, maintenance de robots.</li>
        <li>D'autres se transforment : un agriculteur utilise des capteurs, un médecin s'aide d'une IA pour lire une image et garde la décision.</li>
        <li>Des risques existent : tâches supprimées, personnes éloignées du numérique, dépendance à quelques entreprises.</li>
      </ul>
      <h4>Pièges</h4>
      <ul>
        <li>Une IA ne « comprend » pas comme un humain : elle calcule à partir de ses données.</li>
        <li>Beaucoup de données ne suffisent pas : elles doivent aussi être variées et justes.</li>
      </ul>
    `},
    {id: "analyse", title: "Objets et systèmes : fonctions, contraintes et expérience utilisateur", content: `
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
      <h4>Les contraintes prises en compte</h4>
      <ul>
        <li>Une <strong>norme</strong> est un document de référence qui fixe des règles communes, par exemple de sécurité ou de dimensions.</li>
        <li>Un <strong>label</strong> ou une <strong>certification</strong> signale qu'un produit respecte des critères contrôlés. Exemple : l'Écolabel européen pour l'environnement.</li>
        <li>Le <strong>marquage CE</strong> n'est pas un label de qualité : le fabricant déclare que le produit respecte les règles européennes.</li>
        <li>Le <strong>cahier des charges</strong> ajoute les exigences du projet : forme, fonction, ergonomie, qualité, <strong>fiabilité</strong>.</li>
      </ul>
      <h4>Décrire l'expérience utilisateur</h4>
      <p>L'<strong>expérience utilisateur</strong> réunit ce que la personne fait, comprend et ressent avec l'objet. En 3e, on choisit le mode de représentation adapté au message.</p>
      <table>
        <tr><th>Ce que l'on veut montrer</th><th>Représentation adaptée</th></tr>
        <tr><td>L'ordre des gestes et les choix</td><td>Algorithme ou algorigramme</td></tr>
        <tr><td>L'objet et ses interacteurs</td><td>Schéma</td></tr>
        <tr><td>Une idée de forme</td><td>Croquis</td></tr>
        <tr><td>Les résultats d'une enquête</td><td>Graphique</td></tr>
        <tr><td>L'aspect final</td><td>Modèle 3D</td></tr>
      </table>
      <div class="exemple"><strong>Borne de recharge</strong> : présenter la carte ; si la carte est acceptée, alors brancher le câble et lancer la charge, sinon afficher « carte refusée » ; afficher le temps restant ; débrancher. L'algorithme montre un oubli : rien n'est prévu si l'utilisateur débranche trop tôt.</div>
      <h4>Les mouvements dans un mécanisme</h4>
      <p>Une pièce peut tourner (<strong>rotation</strong>, exemple : roue) ou glisser en ligne droite (<strong>translation</strong>, exemple : tiroir). Engrenages, poulies et courroie, pignon et chaîne transmettent une rotation. Le pignon et la crémaillère transforment une rotation en translation.</p>
      <h4>Au brevet</h4>
      <p>On attend de savoir identifier la fonction d'usage d'un objet, associer une solution technique à une fonction, lire un schéma ou un algorithme et justifier un choix de solution à l'aide du cahier des charges.</p>
    `},
    {id: "choisir", title: "Comparer, mesurer et argumenter un choix", content: `
      <h4>Les trois piliers du développement durable</h4>
      <ul>
        <li><strong>Environnemental</strong> : ressources, pollution, émissions de gaz à effet de serre.</li>
        <li><strong>Économique</strong> : coût d'achat, d'usage et d'entretien.</li>
        <li><strong>Social</strong> : santé, conditions de travail, accès pour tous.</li>
      </ul>
      <p>Un bon choix tient compte des trois piliers et de tout le <strong>cycle de vie</strong>, de l'extraction à la fin de vie.</p>
      <h4>Comparer deux bilans carbone</h4>
      <p>Le <strong>bilan carbone</strong> s'exprime en kg d'équivalent CO<sub>2</sub> (kg CO<sub>2</sub>e). Pour comparer des objets qui ne durent pas autant, on ramène le résultat à une année d'usage.</p>
      <table>
        <tr><th></th><th>Ordinateur neuf</th><th>Ordinateur reconditionné</th></tr>
        <tr><td>Fabrication ou remise en état</td><td>200 kg CO<sub>2</sub>e</td><td>30 kg CO<sub>2</sub>e</td></tr>
        <tr><td>Usage par an</td><td>5 kg CO<sub>2</sub>e</td><td>8 kg CO<sub>2</sub>e</td></tr>
        <tr><td>Durée d'usage</td><td>5 ans</td><td>3 ans</td></tr>
        <tr><td>Total</td><td>200 + 5 × 5 = 225</td><td>30 + 3 × 8 = 54</td></tr>
        <tr><td>Par année d'usage</td><td>225 ÷ 5 = 45</td><td>54 ÷ 3 = 18</td></tr>
      </table>
      <p>Avec ces données fictives, le reconditionné émet moins par an, même s'il consomme un peu plus à l'usage.</p>
      <h4>L'efficacité énergétique</h4>
      <p>Elle compare le service rendu et l'énergie consommée. L'étiquette énergie va de A (économe) à G.</p>
      <div class="exemple">Deux réfrigérateurs de même volume : 120 kWh et 200 kWh par an. À 0,20 euro le kWh, l'écart est de 80 × 0,20 = 16 euros par an. Le modèle économe coûte 80 euros de plus : l'écart est remboursé en 80 ÷ 16 = 5 ans. (Données fictives.)</div>
      <h4>Une grille avec des coefficients</h4>
      <p>On note chaque critère, puis on donne plus de poids aux critères importants.</p>
      <table>
        <tr><th>Critère</th><th>Coefficient</th><th>Modèle A</th><th>Modèle B</th></tr>
        <tr><td>Performance</td><td>3</td><td>8/10</td><td>6/10</td></tr>
        <tr><td>Réparabilité</td><td>2</td><td>5/10</td><td>9/10</td></tr>
        <tr><td>Coût</td><td>1</td><td>6/10</td><td>8/10</td></tr>
        <tr><td>Total sur 60</td><td></td><td>24 + 10 + 6 = 40</td><td>18 + 18 + 8 = 44</td></tr>
      </table>
      <p>Le modèle B l'emporte. Avec d'autres coefficients, le résultat pourrait changer : il faut donc les justifier.</p>
      <h4>Définir un protocole de mesure</h4>
      <p>En 3e, on écrit soi-même le protocole. Il précise la grandeur, l'appareil, les conditions, le nombre d'essais et la valeur attendue.</p>
      <div class="exemple"><strong>Autonomie d'une lampe</strong> (exigence : au moins 4 h). Batterie chargée à 100 %, pièce à 20 °C, puissance maximale. Chronométrer jusqu'à l'extinction. Trois essais : 4,1 h ; 4,3 h ; 4,2 h. Moyenne : 12,6 ÷ 3 = 4,2 h. L'exigence est respectée.</div>
      <h4>Rédiger le choix</h4>
      <p>« Je choisis le modèle B. Il est moins performant que A, mais il respecte l'exigence. Il est plus réparable et moins cher. Il durera plus longtemps, ce qui réduit les déchets. »</p>
      <h4>Piège</h4>
      <p>Un seul critère ne suffit pas. Un argument s'appuie sur une donnée précise, pas sur « il est mieux ».</p>
    `},
    {id: "chaines", title: "Chaîne d'énergie et chaîne d'information", content: `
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
      <h4>Élaborer le schéma bloc de la chaîne d'énergie</h4>
      <ol>
        <li>Dessine quatre blocs : alimenter, distribuer, convertir, transmettre.</li>
        <li>Écris le constituant réel sous chaque fonction.</li>
        <li>Relie les blocs par des flèches et note la <strong>forme d'énergie</strong> sur chacune.</li>
        <li>Ajoute l'ordre venu de la chaîne d'information vers « distribuer », puis l'action finale.</li>
      </ol>
      <table>
        <tr><th>Trottinette électrique</th><th>Constituant</th><th>Énergie en sortie</th></tr>
        <tr><td>Alimenter</td><td>Batterie</td><td>électrique</td></tr>
        <tr><td>Distribuer</td><td>Variateur commandé par la carte</td><td>électrique</td></tr>
        <tr><td>Convertir</td><td>Moteur</td><td>mécanique (cinétique)</td></tr>
        <tr><td>Transmettre</td><td>Axe de la roue</td><td>mécanique (cinétique)</td></tr>
      </table>
      <p>Si le moteur est placé directement dans la roue, il n'y a ni chaîne ni engrenage : la transmission est directe.</p>
      <h4>Énergie et rendement</h4>
      <p>Les formes d'énergie rencontrées : électrique, cinétique (mouvement), potentielle (liée par exemple à la hauteur), thermique, lumineuse, chimique. L'énergie mécanique réunit l'énergie cinétique et l'énergie potentielle. Les <strong>sources</strong> peuvent être renouvelables (solaire, éolien, hydraulique, biomasse) ou non renouvelables (pétrole, gaz, charbon, uranium). À chaque conversion, une partie de l'énergie est <strong>dissipée</strong>, souvent sous forme de chaleur. Le <strong>rendement</strong> = énergie utile / énergie absorbée, toujours inférieur à 1 (100 %). Pour réduire la consommation : composants à bon rendement (LED), mise en veille automatique, isolation, détecteurs de présence.</p>
      <p>Le <strong>stockage</strong> de l'énergie : batterie et pile (énergie chimique), réservoir d'eau en hauteur (énergie potentielle), volant d'inertie. La capacité d'une batterie s'exprime en ampères-heures (Ah) ou en wattheures (Wh).</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Le capteur appartient à la chaîne d'information, l'actionneur (moteur) à la chaîne d'énergie.</li>
        <li>Distribuer ne veut pas dire convertir : le relais ne transforme pas l'énergie, il la laisse passer ou non.</li>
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
      <h4>Flexion et torsion</h4>
      <p>Une pièce en <strong>flexion</strong> plie sous la charge (une étagère). Une pièce en <strong>torsion</strong> se tord autour de son axe (un arbre de moteur). Pour résister à la flexion, augmenter l'épaisseur est très efficace.</p>
      <h4>Mise en forme</h4>
      <p>Procédés : découpage, perçage, pliage, thermoformage et moulage (plastiques), usinage (métaux), assemblage (vissage, rivetage, collage, soudage), <strong>impression 3D</strong> (dépôt de fil fondu couche par couche), découpe laser.</p>
      <h4>Justifier le couple matériau et procédé</h4>
      <p>Matériau et procédé se choisissent ensemble, selon la forme, le nombre de pièces, la résistance et l'environnement.</p>
      <table>
        <tr><th>Situation</th><th>Choix</th><th>Justification</th></tr>
        <tr><td>Une seule pièce de forme complexe</td><td>PLA, impression 3D</td><td>Pas de moule à fabriquer, peu de chutes</td></tr>
        <tr><td>50 000 coques identiques</td><td>Plastique recyclable, moulage par injection</td><td>Le moule coûte cher, mais chaque pièce est rapide à produire</td></tr>
        <tr><td>Façade plate très précise</td><td>Contreplaqué, découpe laser</td><td>Découpe nette ; on groupe les pièces pour limiter les chutes</td></tr>
      </table>
      <h4>Impact environnemental</h4>
      <p>L'extraction, la transformation et le transport des matériaux consomment de l'énergie et des ressources. L'<strong>analyse du cycle de vie (ACV)</strong> évalue l'impact d'un produit de l'extraction à la fin de vie. Les solutions : réduire, réutiliser, réparer, <strong>recycler</strong> (aluminium, acier, verre et papier se recyclent bien), utiliser des matériaux biosourcés. Le <strong>tri sélectif</strong> facilite le recyclage. Les plastiques mettent des centaines d'années à se dégrader dans la nature.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Les plastiques sont classés dans les matériaux organiques.</li>
        <li>Un composite associe au moins deux matériaux qui ne se mélangent pas (exemple : béton armé = béton + armatures en acier).</li>
      </ul>
    `},
    {id: "donnees", title: "Données : mise en forme, stockage et transmission", content: `
      <h4>De la grandeur au fichier</h4>
      <p>Pour comprendre un objet, on suit le trajet de ses données : le capteur <strong>acquiert</strong>, le programme <strong>met en forme</strong>, la liaison <strong>transmet</strong>, le fichier <strong>stocke</strong>.</p>
      <div class="exemple"><strong>Station météo</strong> : le capteur mesure 21,4 °C. Le programme ajoute l'heure. La carte envoie « 14:00;21,4 » par Wi-Fi. Le serveur ajoute cette ligne à un fichier CSV. Le tableur trace la courbe.</div>
      <h4>Coder en binaire</h4>
      <ul>
        <li><strong>Booléen</strong> : 1 bit, 0 pour faux et 1 pour vrai.</li>
        <li><strong>Entier naturel</strong> : sur 8 bits, de 0 à 255. Exemple : 00010101 = 16 + 4 + 1 = 21.</li>
        <li><strong>Mot</strong> : un code par caractère. En <strong>ASCII étendu</strong>, un caractère occupe 1 octet. « OK » se code 79 puis 75.</li>
      </ul>
      <h4>Trois sortes de fichiers</h4>
      <table>
        <tr><th>Contenu</th><th>Mise en forme</th><th>Extensions</th></tr>
        <tr><td>Texte</td><td>Suite de caractères codés</td><td>.txt, .csv</td></tr>
        <tr><td>Image</td><td>Grille de <strong>pixels</strong>, chacun avec une couleur</td><td>.png, .jpg</td></tr>
        <tr><td>Nombres</td><td>Table de lignes et de colonnes</td><td>.csv, .ods</td></tr>
      </table>
      <div class="exemple">Image de 1 000 × 800 pixels, 3 octets par pixel (rouge, vert, bleu) : 1 000 × 800 × 3 = 2 400 000 octets = 2,4 Mo sans compression. Un fichier .jpg est plus léger, car il est compressé avec une petite perte de détails.</div>
      <h4>Calculer un volume de données</h4>
      <p>Une station enregistre 20 octets toutes les 10 minutes. Cela fait 6 mesures par heure, donc 6 × 24 = 144 par jour. Volume : 144 × 20 = 2 880 octets par jour, soit environ 2,9 ko. En un an : 2 880 × 365 = 1 051 200 octets, environ 1 Mo.</p>
      <p>Une caméra produit beaucoup plus. À 2 Mbit/s, une heure donne 2 × 3 600 = 7 200 Mbit = 900 Mo.</p>
      <h4>Traiter dans un tableur</h4>
      <ul>
        <li><strong>Trier</strong> les lignes selon une colonne.</li>
        <li><strong>Filtrer</strong> pour garder les cas utiles, par exemple température &gt; 28.</li>
        <li><strong>Calculer</strong> avec une formule : =MOYENNE(B2:B25), =MAX(B2:B25).</li>
        <li><strong>Repérer une valeur anormale</strong> : 21, 22, 85, 22. La valeur 85 fait penser à un défaut du capteur.</li>
      </ul>
      <h4>Stocker et partager</h4>
      <p>Le fichier peut rester dans l'objet, aller sur un ordinateur ou sur un serveur. On règle les <strong>droits</strong> : qui peut lire, qui peut modifier. Conserver moins de données protège mieux la vie privée et réduit le stockage.</p>
      <h4>Pièges</h4>
      <ul>
        <li>Changer l'extension d'un fichier ne change pas son contenu.</li>
        <li>Une moyenne calculée avec une valeur fausse est fausse.</li>
      </ul>
    `},
    {id: "reseaux", title: "Internet, adresses IP et routage", content: `
      <h4>Qu'est-ce qu'un réseau ?</h4>
      <p>Un <strong>réseau informatique</strong> est un ensemble de machines (ordinateurs, téléphones, imprimantes, objets connectés) reliées entre elles pour <strong>échanger des données</strong> et partager des ressources. Les liaisons peuvent être <strong>filaires</strong> (câble Ethernet RJ45, fibre optique) ou <strong>sans fil</strong> (wifi, Bluetooth, 4G/5G). On distingue le <strong>réseau local</strong> (LAN : maison, collège) et le réseau étendu (Internet, qui relie des réseaux du monde entier).</p>
      <h4>Le matériel du réseau</h4>
      <ul>
        <li>Le <strong>commutateur (switch)</strong> relie les machines d'un même réseau local et transmet les données au bon destinataire.</li>
        <li>Le <strong>routeur</strong> relie des réseaux différents entre eux et choisit le chemin des données. La <strong>box</strong> Internet joue le rôle de routeur entre le réseau de la maison et Internet.</li>
        <li>Le <strong>point d'accès wifi</strong> permet la connexion sans fil.</li>
        <li>Le <strong>serveur</strong> est un ordinateur qui fournit des services (pages web, fichiers, messagerie) ; le <strong>client</strong> est la machine qui demande le service (ton ordinateur avec son navigateur). C'est le modèle <strong>client-serveur</strong>.</li>
      </ul>
      <h4>Les adresses</h4>
      <ul>
        <li>L'<strong>adresse IP</strong> identifie une machine sur un réseau. En IPv4, elle est formée de 4 nombres de 0 à 255 séparés par des points (exemple : 192.168.1.15). Deux machines d'un même réseau local ont le même début d'adresse (partie réseau) et une fin différente.</li>
      </ul>
      <h4>Comment circulent les données</h4>
      <p>Les données sont découpées en <strong>paquets</strong>. Chaque paquet contient l'adresse IP de l'expéditeur et celle du destinataire ; les routeurs les acheminent, parfois par des chemins différents, puis ils sont rassemblés à l'arrivée. Les règles de communication s'appellent des <strong>protocoles</strong> : <strong>TCP/IP</strong> (découpage et acheminement), <strong>HTTPS</strong> (pages web, avec une connexion chiffrée).</p>
      <h4>La table de routage</h4>
      <p>Chaque routeur possède une <strong>table de routage</strong>. Elle indique, pour chaque réseau de destination, vers où envoyer le paquet.</p>
      <table>
        <tr><th>Table du routeur R1 : destination</th><th>Prochaine étape</th></tr>
        <tr><td>192.168.1.0 (collège, salle A)</td><td>livraison directe</td></tr>
        <tr><td>192.168.2.0 (collège, salle B)</td><td>routeur R2</td></tr>
        <tr><td>toute autre destination</td><td>routeur R3, vers Internet</td></tr>
      </table>
      <div class="exemple">Un ordinateur 192.168.1.15 écrit à 192.168.2.40. Le paquet arrive au routeur R1. R1 lit la destination, trouve la ligne 192.168.2.0 et transmet à R2. R2 est relié à la salle B : il livre le paquet à 192.168.2.40.<br>Chemin à représenter : ordinateur, commutateur, R1, R2, commutateur, destinataire.</div>
      <h4>Pourquoi un protocole de routage ?</h4>
      <p>Internet relie un très grand nombre de réseaux et change sans cesse. Un <strong>protocole de routage</strong> est un ensemble de règles communes. Il permet aux routeurs d'échanger leurs informations et de mettre à jour leurs tables. Si une liaison est coupée, ils trouvent un autre chemin quand il existe.</p>
      <p>Le <strong>débit</strong> est la quantité de données transmises par seconde, en bits par seconde (Mbit/s, Gbit/s). Rappel : 1 octet = 8 bits. Exemple : télécharger un fichier de 100 Mo (800 Mbit) avec un débit de 100 Mbit/s prend 800 / 100 = 8 s.</p>
      <h4>Internet et le web</h4>
      <p><strong>Internet</strong> est le réseau mondial (l'infrastructure). Le <strong>web</strong> (World Wide Web, créé en 1989) n'est qu'un des services d'Internet : l'ensemble des pages reliées par des liens hypertextes, consultées avec un navigateur, chacune repérée par une <strong>URL</strong>. Les courriels, la visioconférence ou les jeux en ligne sont d'autres services.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Internet et le web ne sont pas synonymes.</li>
        <li>Le switch relie des machines d'un même réseau, le routeur relie des réseaux.</li>
      </ul>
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
      <h4>Affectation, types et listes</h4>
      <ul>
        <li>Une <strong>affectation</strong> donne une valeur à une variable : « mettre x à 5 ».</li>
        <li>Une variable contient un <strong>nombre</strong>, un <strong>mot</strong> ou un <strong>booléen</strong> (vrai ou faux).</li>
        <li>Une <strong>liste</strong> contient plusieurs valeurs dans un ordre : mesures = [12, 15, 9]. On peut ajouter un élément, en lire un, parcourir toute la liste.</li>
      </ul>
      <h4>Structurer un programme</h4>
      <p>Un programme <strong>modulaire</strong> est découpé en sous-programmes. Chacun fait une seule tâche et porte un nom clair. On le teste seul, on le réutilise, on le corrige plus facilement. Un <strong>commentaire</strong> explique une partie du programme sans être exécuté.</p>
      <div class="exemple"><strong>Serre automatique</strong><br>Programme principal : répéter indéfiniment [ lire les capteurs ; gérer l'arrosage ; gérer le toit ; attendre 10 minutes ].<br>Sous-programme « gérer l'arrosage » : si humidité &lt; 30, alors mettre la pompe en marche 3 minutes, puis l'arrêter.</div>
      <h4>Concevoir une nouvelle fonctionnalité</h4>
      <p>On veut une alerte si la cuve est presque vide.</p>
      <ol>
        <li>Données utilisées : niveau de la cuve (capteur), seuil de 20 %.</li>
        <li>Donnée ou action produite : voyant rouge.</li>
        <li>Algorithme : si niveau &lt; 20, alors allumer le voyant, sinon l'éteindre.</li>
        <li>Programme : un sous-programme « surveiller la cuve », appelé dans la boucle.</li>
        <li>Tests : 50 % (éteint), 20 % (éteint), 19 % (allumé).</li>
      </ol>
      <h4>Des blocs au texte</h4>
      <p>En fin de 3e, on fait le lien entre les blocs et un langage textuel comme Python. La logique est la même, seule l'écriture change.</p>
      <table>
        <tr><th>Blocs</th><th>Python</th></tr>
        <tr><td>mettre x à 2</td><td>x = 2</td></tr>
        <tr><td>ajouter 1 à x</td><td>x = x + 1</td></tr>
        <tr><td>si x &gt; 10 alors afficher « stop »</td><td>if x &gt; 10:<br>&nbsp;&nbsp;&nbsp;&nbsp;print("stop")</td></tr>
        <tr><td>répéter 3 fois : mettre x à x × 2</td><td>for i in range(3):<br>&nbsp;&nbsp;&nbsp;&nbsp;x = x * 2</td></tr>
      </table>
      <p>En Python, le décalage vers la droite (<strong>indentation</strong>) montre les instructions placées dans la boucle ou dans la condition.</p>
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
    {id: "panne", title: "Diagnostiquer, dépanner et réparer", content: `
      <h4>Trois mots à distinguer</h4>
      <ul>
        <li><strong>Diagnostiquer</strong> : trouver la cause de la panne.</li>
        <li><strong>Dépanner</strong> : remettre en marche, parfois de façon provisoire.</li>
        <li><strong>Réparer</strong> : remettre l'objet en état de façon durable.</li>
      </ul>
      <h4>Formuler des hypothèses</h4>
      <p>Une <strong>hypothèse</strong> est une cause possible que l'on peut vérifier. On s'aide de la chaîne d'information et de la chaîne d'énergie.</p>
      <div class="exemple"><strong>La barrière de parking ne se lève plus.</strong> Le voyant de la carte est allumé.<br>Hypothèse 1 : le capteur ne détecte plus la voiture.<br>Hypothèse 2 : le programme compare avec une mauvaise valeur.<br>Hypothèse 3 : le relais ne laisse plus passer le courant.<br>Hypothèse 4 : le moteur est grillé.<br>Le voyant allumé permet déjà de penser que la carte est alimentée.</div>
      <h4>Proposer un protocole</h4>
      <table>
        <tr><th>Hypothèse</th><th>Test</th><th>Si le résultat est normal</th></tr>
        <tr><td>Capteur</td><td>Afficher sa valeur avec et sans voiture</td><td>La valeur change : capteur hors de cause</td></tr>
        <tr><td>Programme</td><td>Lire le seuil, le comparer aux valeurs affichées</td><td>Le seuil est entre les deux : programme hors de cause</td></tr>
        <tr><td>Relais</td><td>Commander le relais, mesurer la tension en sortie</td><td>La tension est présente : relais hors de cause</td></tr>
        <tr><td>Moteur</td><td>L'alimenter seul, à sa tension normale (12 V)</td><td>Il tourne : moteur hors de cause</td></tr>
      </table>
      <p>On commence par les tests rapides et sans démontage. On note chaque résultat.</p>
      <div class="exemple">Le capteur donne 80 cm avec une voiture et 250 cm sans. Le programme ouvre « si distance &lt; 50 ». Comme 80 n'est pas inférieur à 50, la barrière reste fermée. Remède : mettre le seuil à 150, entre 80 et 250.</div>
      <h4>Réparer ou remplacer ?</h4>
      <p>On compare le coût, la disponibilité des pièces, la facilité de démontage et l'impact environnemental. L'<strong>indice de réparabilité</strong>, sur 10, aide à prévoir dès l'achat.</p>
      <h4>Réaliser une pièce sur mesure</h4>
      <ol>
        <li>Mesurer la pièce cassée avec un <strong>pied à coulisse</strong>.</li>
        <li>La modéliser en 3D.</li>
        <li>Choisir le matériau selon l'effort, la chaleur et l'humidité.</li>
        <li>Choisir le moyen : impression 3D, découpe laser ou centre d'usinage.</li>
        <li>Fabriquer, contrôler les dimensions, ajuster, monter.</li>
      </ol>
      <p>Attention au <strong>jeu</strong> : un axe de 8 mm n'entre pas librement dans un trou de 8 mm. On prévoit un trou un peu plus grand, par exemple 8,3 mm.</p>
      <h4>Assembler</h4>
      <p>Un assemblage <strong>démontable</strong> (vis, écrou, clip) facilite la prochaine réparation. Un assemblage <strong>fixe</strong> (colle, rivet, soudure) ne se défait pas sans abîmer les pièces.</p>
      <h4>Sécurité</h4>
      <div class="regle">Couper l'alimentation avant d'intervenir. Ne jamais ouvrir un appareil branché au secteur. Porter les protections prévues. Ne pas percer ni démonter une batterie au lithium.</div>
      <h4>Au brevet</h4>
      <p>On peut te demander de trouver la cause d'une panne avec un tableau de mesures. Cite la valeur mesurée, la valeur attendue, puis conclus.</p>
    `},
    {id: "modelisation", title: "Modéliser, simuler et valider par des essais", content: `
      <h4>Pourquoi modéliser ?</h4>
      <p>Un <strong>modèle</strong> est une représentation simplifiée d'un objet ou d'un système réel. Il permet de comprendre, de concevoir et de tester <strong>avant de fabriquer</strong> : on gagne du temps, on réduit les coûts et on évite des erreurs.</p>
      <h4>Les différentes représentations</h4>
      <ul>
        <li>Le <strong>croquis</strong> : dessin à main levée pour exprimer rapidement une idée.</li>
        <li>Le <strong>schéma</strong> : représentation simplifiée avec des symboles normalisés (schéma électrique, schéma cinématique).</li>
        <li>Le <strong>dessin technique</strong> : vues de face, de dessus, de côté, avec des cotes (dimensions en mm).</li>
        <li>La <strong>maquette</strong> ou le <strong>prototype</strong> : modèle physique, souvent à échelle réduite, ou premier exemplaire pour tester.</li>
        <li>Le <strong>modèle numérique 3D</strong> réalisé avec un logiciel de <strong>CAO</strong> (conception assistée par ordinateur, par exemple SketchUp, Onshape, Tinkercad, FreeCAD).</li>
        <li>Le <strong>graphique</strong> pour des résultats et l'<strong>algorigramme</strong> pour le fonctionnement.</li>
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
      <h4>Proposer un protocole de test</h4>
      <p>Un bon protocole est assez précis pour qu'une autre équipe obtienne un résultat proche.</p>
      <table>
        <tr><th>Rubrique</th><th>Exemple : résistance d'une étagère imprimée</th></tr>
        <tr><td>Exigence à vérifier</td><td>Flèche de 3 mm au plus sous 10 N</td></tr>
        <tr><td>Grandeur et appareil</td><td>Flèche, avec un comparateur (précis au dixième de millimètre au moins)</td></tr>
        <tr><td>Paramètres fixes</td><td>Même longueur, même appui, même température</td></tr>
        <tr><td>Étapes</td><td>Mesurer sans charge, poser la charge au milieu, mesurer à nouveau</td></tr>
        <tr><td>Répétition</td><td>Trois essais, puis la moyenne</td></tr>
        <tr><td>Conclusion</td><td>Comparer la moyenne à 3 mm</td></tr>
      </table>
      <div class="exemple">Essais : 2,4 mm ; 2,6 mm ; 2,5 mm. Moyenne : 7,5 ÷ 3 = 2,5 mm. Comme 2,5 &lt; 3, la pièce est validée. La simulation donnait 2,2 mm : l'écart est de 0,3 mm.</div>
      <h4>Prototypage rapide</h4>
      <p>Une fois le modèle validé, on fabrique un <strong>prototype</strong> rapidement, par exemple avec une <strong>imprimante 3D</strong> (le fichier 3D est découpé en couches par un logiciel « trancheur ») ou une découpeuse laser. Le prototype sert à vérifier en vrai les dimensions, l'assemblage et l'ergonomie, puis on corrige le modèle si nécessaire : conception, simulation et essais forment une boucle d'amélioration.</p>
      <h4>Au brevet</h4>
      <p>On peut te demander de lire une représentation (vue 3D, schéma), de relever une valeur dans les résultats d'une simulation, de la comparer au cahier des charges, et de proposer une modification argumentée.</p>
    `},
    {id: "projet", title: "Le projet : produire un nouvel objet", content: `
      <h4>Le but en 3e</h4>
      <p>L'équipe conçoit un <strong>nouvel objet ou système</strong> à partir d'un besoin. Elle élabore elle-même l'organisation, choisit les solutions et les justifie. Le thème peut venir des objectifs de développement durable : eau, énergie, santé, ville.</p>
      <h4>Les étapes</h4>
      <ol>
        <li>Analyser le besoin et écrire les exigences avec des critères chiffrés.</li>
        <li>Chercher plusieurs solutions (croquis, schémas) et choisir avec des arguments.</li>
        <li>Modéliser et simuler.</li>
        <li>Réaliser le prototype et programmer.</li>
        <li>Tester, corriger, présenter.</li>
      </ol>
      <h4>Élaborer le planning</h4>
      <p>On liste les tâches, leur durée et leurs liens, puis on place le tout dans un <strong>diagramme de planification</strong>.</p>
      <table>
        <tr><th>Tâche</th><th>Durée (séances)</th><th>Après</th><th>Début</th><th>Fin</th></tr>
        <tr><td>A. Exigences</td><td>1</td><td></td><td>1</td><td>1</td></tr>
        <tr><td>B. Modèle 3D</td><td>2</td><td>A</td><td>2</td><td>3</td></tr>
        <tr><td>C. Programme</td><td>3</td><td>A</td><td>2</td><td>4</td></tr>
        <tr><td>D. Impression de la pièce</td><td>1</td><td>B</td><td>4</td><td>4</td></tr>
        <tr><td>E. Assemblage et tests</td><td>2</td><td>C et D</td><td>5</td><td>6</td></tr>
      </table>
      <div class="exemple">Le projet dure 6 séances. Si le programme prend 1 séance de retard, l'assemblage commence à la séance 6 et le projet finit à la séance 7.</div>
      <p>À chaque <strong>revue de projet</strong>, l'équipe compare l'avancement au planning et décide de la suite.</p>
      <h4>Choisir les constituants</h4>
      <p>Projet : une boîte à livres de quartier qui s'éclaire quand on l'ouvre la nuit.</p>
      <table>
        <tr><th>Fonction</th><th>Choix</th><th>Justification</th></tr>
        <tr><td>Alimenter</td><td>Panneau solaire et batterie</td><td>Pas de prise dans la rue</td></tr>
        <tr><td>Acquérir</td><td>Contact de porte et capteur de lumière</td><td>Détecter l'ouverture et la nuit</td></tr>
        <tr><td>Traiter</td><td>Carte programmable</td><td>Combiner les deux informations avec ET</td></tr>
        <tr><td>Convertir</td><td>DEL</td><td>Consomme peu</td></tr>
        <tr><td>Structure</td><td>Bois traité pour l'extérieur</td><td>Résistant, réparable, renouvelable</td></tr>
      </table>
      <h4>Dimensionner la source d'énergie</h4>
      <div class="exemple">DEL de 2 W allumée 30 min par nuit : 2 × 0,5 = 1 Wh. Carte en veille : 0,1 W × 24 h = 2,4 Wh. Total : 3,4 Wh par jour. Pour tenir 3 jours sans soleil : 3 × 3,4 = 10,2 Wh. Une batterie de 15 Wh convient.</div>
      <p>La carte en veille consomme plus que la lumière : on gagne beaucoup en choisissant une carte économe.</p>
      <h4>Modéliser, puis choisir le moyen de production</h4>
      <p>On modélise la forme voulue, puis on choisit : découpe laser pour une plaque, <strong>fabrication additive</strong> (impression 3D) pour un volume, <strong>centre d'usinage</strong> pour tailler une pièce dans un bloc. Les règles de sécurité s'appliquent à chaque machine.</p>
      <h4>Valider et présenter</h4>
      <p>Un tableau résume les tests : exigence, résultat mesuré, conclusion. Un échec n'est pas une faute si l'équipe explique la cause et l'amélioration prévue. Le projet peut aussi être présenté à l'oral du brevet, dans les conditions fixées par le collège.</p>
      <h4>Piège</h4>
      <p>Le planning montre les liens entre les tâches. On ne peut pas additionner toutes les durées si des tâches se font en même temps.</p>
    `}
  ],
  periods: [
    {"id":"p1","label":"Thème 1 : usages, société et choix","dates":"Sep–Oct","themeIds":["design","ia-numerique","analyse","choisir"]},
    {"id":"p2","label":"Thème 2 : énergie, information, matériaux","dates":"Nov–Déc","themeIds":["chaines","capteurs","materiaux"]},
    {"id":"p3","label":"Thème 2 : données et Internet","dates":"Jan–Fév","themeIds":["donnees","reseaux"]},
    {"id":"p4","label":"Thème 2 : programmer et dépanner","dates":"Mars–Avr","themeIds":["algorithmes","panne"]},
    {"id":"p5","label":"Thème 3 : concevoir, réaliser, valider","dates":"Mai–Juin","themeIds":["modelisation","projet"]},
    {"id":"brevet","label":"Révision brevet","dates":"Tout le programme","themeIds":["design","ia-numerique","analyse","choisir","chaines","capteurs","materiaux","donnees","reseaux","algorithmes","panne","modelisation","projet"]}
  ]
};
