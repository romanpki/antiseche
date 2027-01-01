// Géographie CE2 (programme : « Questionner l'espace et le temps » et « Explorer les organisations du monde », cycle 2, BO n°31 du 30 juillet 2020)
COURS["geo-ce2"] = {
  label: "Géographie CE2",
  shortLabel: "Géographie",
  icon: "🧭",
  level: "CE2",
  color: "geo",
  cardClass: "geo-ce2",
  themeClass: "geo-theme",
  badgeClass: "badge-ce2",
  desc: "Plans et cartes · Terre et planètes · France · Paysages · Ville",
  themes: [
    {id: "reperer-ce2", title: "Se repérer dans l'espace", content: `
      <h4>Dire où se trouve quelque chose</h4>
      <p>Pour situer un objet ou une personne, on utilise des mots de <strong>position</strong> : devant, derrière, à gauche, à droite, au-dessus, en dessous, sur, sous, entre, à côté, près, loin, en face.</p>
      <div class="exemple">La bibliothèque est en face de la mairie, entre la poste et l'école.</div>
      <h4>Le piège de la gauche et de la droite</h4>
      <p>La gauche et la droite dépendent de la personne. Si quelqu'un est en face de toi, sa droite est du côté de ta gauche.</p>
      <h4>Décrire un trajet</h4>
      <p>On utilise des mots de <strong>déplacement</strong> : avancer, reculer, tourner à droite, tourner à gauche, monter, descendre, aller tout droit, traverser, longer, faire demi-tour.</p>
      <p>On donne aussi des <strong>repères</strong> : un feu, une place, une statue.</p>
      <div class="exemple">Sors de l'école. Tourne à gauche. Va tout droit jusqu'au feu. Traverse la rue. La boulangerie est à droite.</div>
      <h4>Les points cardinaux</h4>
      <p>Il y a 4 points cardinaux : le <strong>nord</strong>, le <strong>sud</strong>, l'<strong>est</strong> et l'<strong>ouest</strong>. Ils ne changent pas quand tu te tournes.</p>
      <div class="regle">Si je regarde vers le nord, le sud est dans mon dos, l'est à ma droite et l'ouest à ma gauche.</div>
      <ul><li>Le Soleil se lève du côté de l'<strong>est</strong>.</li><li>Il se couche du côté de l'<strong>ouest</strong>.</li><li>À midi, en France métropolitaine, il est vers le <strong>sud</strong>.</li></ul>
      <h4>La boussole et la rose des vents</h4>
      <p>L'aiguille aimantée de la <strong>boussole</strong> indique le nord. La <strong>rose des vents</strong> est un dessin qui montre les points cardinaux sur une carte. Le téléphone et le GPS aident aussi à se repérer.</p>
      <h4>Décrire une photo de paysage</h4>
      <p>Le <strong>premier plan</strong> est ce qui est le plus près. Le <strong>second plan</strong> est derrière. L'<strong>arrière-plan</strong> est le plus loin.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Situer un objet avec le bon mot.</li><li>Décrire un trajet étape par étape.</li><li>Retrouver les 4 points cardinaux.</li><li>Nommer les plans d'une photo.</li></ul>`},
    {id: "plans-ce2", title: "La maquette, le plan et la carte", content: `
      <h4>Plusieurs façons de représenter un lieu</h4>
      <ul><li>La <strong>maquette</strong> est un modèle réduit, en volume.</li><li>La <strong>photo oblique</strong> est prise d'en haut, mais de biais. On voit les toits et les façades.</li><li>La <strong>photo verticale</strong> est prise juste au-dessus. On voit surtout les toits.</li><li>Le <strong>plan</strong> est un dessin vu de dessus d'un petit espace : une classe, un quartier.</li><li>La <strong>carte</strong> montre un espace plus grand : une région, un pays, le monde.</li><li>La <strong>carte topographique</strong> montre en détail un lieu et son relief : collines, rivières, routes, villages.</li></ul>
      <h4>Les 4 éléments à chercher</h4>
      <table><tr><th>Élément</th><th>À quoi il sert</th></tr>
        <tr><td>Le titre</td><td>dire ce qui est représenté</td></tr>
        <tr><td>La légende</td><td>expliquer les couleurs et les symboles</td></tr>
        <tr><td>L'orientation</td><td>indiquer le nord, souvent par une flèche</td></tr>
        <tr><td>L'échelle</td><td>dire combien on a réduit la réalité</td></tr></table>
      <p>Souvent, le bleu représente l'eau et le vert les forêts ou les parcs. Mais il faut toujours vérifier dans la légende.</p>
      <h4>Utiliser l'échelle</h4>
      <div class="exemple">Sur un plan, 1 cm représente 100 m.<br>Entre l'école et le stade, je mesure 4 cm.<br>4 × 100 = 400. Le stade est à 400 m de l'école, en ligne droite.</div>
      <h4>Utiliser un quadrillage</h4>
      <p>Un plan est parfois découpé en cases. Chaque case a une lettre et un nombre.</p>
      <div class="exemple">La mairie est en C3 : je cherche la colonne C, puis la ligne 3. La mairie est dans la case où elles se croisent.</div>
      <h4>Dessiner un plan</h4>
      <p><strong>1.</strong> J'imagine le lieu vu du dessus.<br><strong>2.</strong> Je dessine le contour.<br><strong>3.</strong> Je place les éléments fixes : portes, murs, bâtiments.<br><strong>4.</strong> Je choisis des couleurs et des symboles simples.<br><strong>5.</strong> J'écris la légende et le titre.</p>
      <p>Pour le plan de l'école, je place par exemple la cour, les classes, la cantine, le préau et le portail. Je peux ensuite dessiner mon quartier, puis un lieu découvert pendant une sortie.</p>
      <h4>Le piège</h4>
      <p>Sur un plan, on ne dessine pas une table avec ses quatre pieds. Vue de dessus, on voit seulement un rectangle.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Reconnaître une maquette, une photo, un plan et une carte.</li><li>Lire le titre, la légende, l'orientation et l'échelle.</li><li>Trouver un lieu dans un quadrillage.</li><li>Dessiner le plan de ta classe ou de ton école.</li></ul>`},
    {id: "cartes-ce2", title: "Le globe, les continents et les océans", content: `
      <h4>Représenter toute la Terre</h4>
      <ul><li>Le <strong>globe</strong> est une maquette de la Terre. Il est rond comme elle.</li><li>Le <strong>planisphère</strong> est une carte du monde entier, à plat.</li><li>Une carte numérique s'affiche sur un écran. On peut zoomer.</li></ul>
      <p>Sur un globe, on ne voit qu'un côté de la Terre. Sur un planisphère, on voit tout, mais les formes sont un peu déformées.</p>
      <h4>Les lignes et les points à connaître</h4>
      <p>L'<strong>équateur</strong> est une ligne imaginaire. Il partage la Terre en deux moitiés : l'<strong>hémisphère Nord</strong> et l'<strong>hémisphère Sud</strong>. Le <strong>pôle Nord</strong> et le <strong>pôle Sud</strong> sont aux deux bouts de la Terre.</p>
      <h4>Les 6 continents</h4>
      <p>Un <strong>continent</strong> est une très grande étendue de terre : l'<strong>Afrique</strong>, l'<strong>Amérique</strong>, l'<strong>Antarctique</strong>, l'<strong>Asie</strong>, l'<strong>Europe</strong> et l'<strong>Océanie</strong>. L'Asie est le plus grand. Certains livres comptent deux Amériques : ils trouvent alors 7 continents.</p>
      <h4>Les 5 océans</h4>
      <p>Un <strong>océan</strong> est une immense étendue d'eau salée : l'océan <strong>Pacifique</strong> (le plus grand), <strong>Atlantique</strong>, <strong>Indien</strong>, <strong>Austral</strong> et <strong>Arctique</strong>. Une <strong>mer</strong> est plus petite, comme la mer Méditerranée, la mer du Nord ou la mer Rouge.</p>
      <p>L'eau couvre environ 7 dixièmes de la Terre. Vue de l'espace, la Terre paraît bleue.</p>
      <h4>Des pays sur chaque continent</h4>
      <table><tr><th>Continent</th><th>Exemples de pays</th></tr>
        <tr><td>Europe</td><td>France, Espagne, Allemagne</td></tr>
        <tr><td>Afrique</td><td>Sénégal, Égypte, Kenya</td></tr>
        <tr><td>Amérique</td><td>Canada, États-Unis, Brésil</td></tr>
        <tr><td>Asie</td><td>Chine, Inde, Japon</td></tr>
        <tr><td>Océanie</td><td>Australie, Nouvelle-Zélande</td></tr>
        <tr><td>Antarctique</td><td>aucun pays, mais des bases scientifiques</td></tr></table>
      <h4>Du plus petit au plus grand espace</h4>
      <div class="exemple">Mon quartier, ma commune, ma région, la France, l'Europe, le monde.</div>
      <h4>Situer un lieu</h4>
      <p><strong>1.</strong> Je cherche son continent.<br><strong>2.</strong> Je regarde l'océan ou la mer la plus proche.<br><strong>3.</strong> Je dis s'il est au nord ou au sud de l'équateur.</p>
      <div class="exemple">La France métropolitaine est en Europe, dans l'hémisphère Nord, au bord de l'océan Atlantique.</div>
      <p>Sur un écran, je tape le nom du lieu. Puis je <strong>dézoome</strong> : je vois la région, le pays, enfin le continent.</p>
      <h4>Les pièges</h4>
      <p>L'<strong>Arctique</strong> est un océan autour du pôle Nord. L'<strong>Antarctique</strong> est un continent autour du pôle Sud. L'Afrique est un continent et non un pays : elle compte 54 pays.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Distinguer globe et planisphère.</li><li>Montrer l'équateur et les pôles.</li><li>Nommer et placer les continents et les océans.</li><li>Situer un pays sur une carte.</li></ul>`},
    {id: "terre-univers-ce2", title: "La Terre, le Soleil et la Lune", content: `
      <h4>La Terre dans l'univers</h4>
      <p>L'<strong>univers</strong> contient un nombre immense d'<strong>astres</strong>. Un astre est un objet du ciel : étoile, planète, lune.</p>
      <ul><li>Le <strong>Soleil</strong> est une <strong>étoile</strong>. Il produit de la lumière et de la chaleur.</li><li>La <strong>Terre</strong> est une <strong>planète</strong>. Elle tourne autour du Soleil.</li><li>La <strong>Lune</strong> est un <strong>satellite</strong> : elle tourne autour de la Terre.</li></ul>
      <h4>Le système solaire</h4>
      <p>Huit planètes tournent autour du Soleil. De la plus proche à la plus lointaine : Mercure, Vénus, <strong>Terre</strong>, Mars, Jupiter, Saturne, Uranus, Neptune. La Terre est la 3<sup>e</sup>.</p>
      <h4>Le jour et la nuit</h4>
      <p>La Terre tourne <strong>sur elle-même</strong> en 24 heures environ. Le Soleil éclaire une seule moitié de la Terre à la fois. Du côté éclairé, il fait jour. De l'autre côté, il fait nuit.</p>
      <div class="exemple">Quand il est midi en France, il fait nuit en Nouvelle-Zélande.</div>
      <h4>L'année et les saisons</h4>
      <p>La Terre fait le tour du Soleil en <strong>un an</strong>. Elle est <strong>penchée</strong>. Selon le moment de l'année, l'hémisphère Nord reçoit plus ou moins de lumière et de chaleur. C'est ce qui crée les saisons.</p>
      <p>Quand c'est l'été en France, c'est l'hiver en Australie.</p>
      <h4>Les formes de la Lune</h4>
      <p>La Lune ne fabrique pas de lumière. Le Soleil l'éclaire. Nous voyons une partie éclairée qui change : <strong>nouvelle lune</strong>, croissant, <strong>premier quartier</strong>, <strong>pleine lune</strong>, dernier quartier. Tout recommence au bout d'environ 29 jours et demi : c'est une <strong>lunaison</strong>.</p>
      <h4>Refaire le jour, la nuit et la lunaison</h4>
      <p>Prends une lampe : c'est le Soleil. Prends une balle avec une gommette : c'est la Terre. Éclaire la balle et fais-la tourner sur elle-même. La gommette passe du jour à la nuit.</p>
      <p>Pour la Lune, tiens une petite balle blanche à bout de bras, un peu plus haut que ta tête, et tourne lentement sur toi-même. La lampe reste à la même place. Ta tête est la Terre, la balle est la Lune. Tu vois un croissant, une moitié, puis toute la face éclairée. Pour les saisons, garde la balle penchée toujours du même côté et fais-lui faire le tour de la lampe.</p>
      <p>Ne regarde jamais le Soleil en face : il peut brûler tes yeux.</p>
      <h4>Les pièges</h4>
      <ul><li>Le Soleil semble bouger dans le ciel. En fait, c'est la Terre qui tourne.</li><li>On croit parfois qu'en été la Terre est plus près du Soleil. C'est faux. S'il fait plus chaud, c'est parce que la Terre est penchée.</li></ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Dire ce qu'est une étoile, une planète, un satellite.</li><li>Expliquer le jour et la nuit.</li><li>Placer la Terre parmi les planètes.</li><li>Reconnaître la pleine lune et un croissant.</li></ul>`},
    {id: "france-ce2", title: "La France et ses voisins", content: `
      <h4>Où est la France ?</h4>
      <p>La France <strong>métropolitaine</strong> est en Europe. Sa forme ressemble à un <strong>hexagone</strong>, une figure à 6 côtés. L'île de la <strong>Corse</strong> en fait partie. La capitale est <strong>Paris</strong>.</p>
      <h4>Les mers et les voisins</h4>
      <p>La France est bordée par la <strong>mer du Nord</strong>, la <strong>Manche</strong>, l'<strong>océan Atlantique</strong> et la <strong>mer Méditerranée</strong>.</p>
      <p>Ses voisins en Europe sont la Belgique, le Luxembourg, l'Allemagne, la Suisse, l'Italie, Monaco, l'Espagne et Andorre.</p>
      <h4>La France d'outre-mer</h4>
      <p>La France a aussi des territoires loin de l'Europe. Cinq d'entre eux sont des départements et régions d'outre-mer : la <strong>Guadeloupe</strong>, la <strong>Martinique</strong>, la <strong>Guyane</strong>, <strong>La Réunion</strong> et <strong>Mayotte</strong>. Il y en a d'autres, comme la Polynésie française et la Nouvelle-Calédonie.</p>
      <h4>Les régions et les communes</h4>
      <p>La France est découpée en <strong>18 régions</strong> : 13 en métropole et 5 outre-mer. Une région contient un ou plusieurs départements. Chaque département contient des <strong>communes</strong>, c'est-à-dire des villes et des villages.</p>
      <h4>Les montagnes</h4>
      <ul><li>Hautes montagnes : les <strong>Alpes</strong> et les <strong>Pyrénées</strong>. Le mont Blanc, dans les Alpes, atteint environ 4 800 m.</li><li>Montagnes moins hautes : le <strong>Massif central</strong>, le <strong>Jura</strong> et les <strong>Vosges</strong>.</li></ul>
      <h4>Les fleuves</h4>
      <table><tr><th>Fleuve</th><th>Il se jette dans</th></tr>
        <tr><td>la Loire (le plus long)</td><td>l'océan Atlantique</td></tr>
        <tr><td>la Seine (elle passe à Paris)</td><td>la Manche</td></tr>
        <tr><td>la Garonne</td><td>l'océan Atlantique</td></tr>
        <tr><td>le Rhône</td><td>la mer Méditerranée</td></tr>
        <tr><td>le Rhin (frontière avec l'Allemagne)</td><td>la mer du Nord, aux Pays-Bas</td></tr></table>
      <h4>Les grandes villes</h4>
      <table><tr><th>Commune</th><th>Habitants (environ, en 2022)</th></tr>
        <tr><td>Paris</td><td>2 100 000</td></tr>
        <tr><td>Marseille</td><td>880 000</td></tr>
        <tr><td>Lyon</td><td>520 000</td></tr>
        <tr><td>Toulouse</td><td>510 000</td></tr>
        <tr><td>Nice</td><td>350 000</td></tr></table>
      <p>Une <strong>carte thématique</strong> parle d'un seul sujet, par exemple les villes. Chaque ville est un rond. Plus le rond est gros, plus la ville est peuplée. La légende donne la taille des ronds.</p>
      <div class="exemple">Sur cette carte, le rond de Paris est bien plus gros que celui de Nice. Marseille est au sud-est, au bord de la mer Méditerranée.</div>
      <h4>Le piège</h4>
      <p>Un <strong>fleuve</strong> se jette dans la mer. Une <strong>rivière</strong> se jette dans un autre cours d'eau.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Montrer la France sur une carte d'Europe et du monde.</li><li>Placer Paris, les mers et les montagnes.</li><li>Nommer ta commune et ta région.</li><li>Lire une carte des villes.</li><li>Comparer la population de grandes villes dans un tableau.</li></ul>`},
    {id: "paysages-ce2", title: "Les paysages de France", content: `
      <h4>Qu'est-ce qu'un paysage ?</h4>
      <p>Un <strong>paysage</strong> est ce que l'on voit d'un lieu. On y trouve des éléments <strong>naturels</strong> (relief, eau, plantes) et des éléments <strong>construits par les humains</strong> (maisons, routes, ponts).</p>
      <h4>Quatre grands paysages</h4>
      <table><tr><th>Paysage</th><th>Ce que l'on voit</th><th>Ce que l'on y fait</th></tr>
        <tr><td>La ville (paysage urbain)</td><td>immeubles, rues, magasins, parcs</td><td>travailler, acheter, se cultiver</td></tr>
        <tr><td>La campagne (paysage rural)</td><td>champs, prés, villages, fermes</td><td>cultiver, élever des animaux, habiter</td></tr>
        <tr><td>La montagne</td><td>sommets, pentes, vallées, forêts</td><td>élever des animaux, skier, marcher</td></tr>
        <tr><td>Le littoral (bord de mer)</td><td>plages, falaises, ports</td><td>pêcher, se baigner, transporter</td></tr></table>
      <h4>Des lieux de vie en France</h4>
      <ul><li><strong>Lyon</strong> est une grande ville, au bord du Rhône et de la Saône.</li><li>La <strong>Beauce</strong>, au sud-ouest de Paris, est une campagne plate avec d'immenses champs de céréales.</li><li><strong>Chamonix</strong> est une ville des Alpes, au pied du mont Blanc.</li><li><strong>Étretat</strong>, sur la Manche, est connu pour ses hautes falaises blanches.</li><li>Outre-mer, la <strong>Guyane</strong> est presque toute couverte par la forêt tropicale. <strong>La Réunion</strong> est une île avec un volcan actif.</li></ul>
      <p>Un <strong>massif montagneux</strong> est un ensemble de montagnes.</p>
      <h4>Les mots du relief</h4>
      <ul><li><strong>Plaine</strong> : grande étendue plate et basse.</li><li><strong>Plateau</strong> : étendue plate en hauteur, coupée par des vallées.</li><li><strong>Colline</strong> : petite hauteur arrondie.</li><li><strong>Montagne</strong> : relief élevé aux pentes fortes.</li><li><strong>Vallée</strong> : creux où coule un cours d'eau.</li></ul>
      <p>Un fleuve naît à sa <strong>source</strong> et finit à son <strong>embouchure</strong>.</p>
      <h4>Les paysages changent</h4>
      <p>On peut comparer une photo ancienne et une photo d'aujourd'hui du même lieu.</p>
      <div class="exemple">Il y a cent ans, un petit port de pêche. Aujourd'hui, des hôtels, une grande route et un port de plaisance.</div>
      <p>Les humains changent le paysage en construisant. La nature le change aussi : la mer use les falaises et les glaciers fondent parce que le climat se réchauffe.</p>
      <h4>Méthode pour décrire un paysage</h4>
      <p><strong>1.</strong> Je dis de quel lieu et de quel type de document il s'agit.<br><strong>2.</strong> Je décris du premier plan à l'arrière-plan.<br><strong>3.</strong> Je sépare ce qui est naturel et ce qui est construit.<br><strong>4.</strong> Je nomme le type de paysage.</p>
      <h4>Le piège</h4>
      <p>Un champ de blé n'est pas un paysage tout à fait naturel. Ce sont des humains qui l'ont labouré et semé.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Reconnaître les quatre grands paysages.</li><li>Utiliser les mots du relief.</li><li>Décrire une photo avec la méthode.</li><li>Dire ce qui a changé entre deux photos.</li></ul>`},
    {id: "paysages-monde-ce2", title: "Les paysages et les climats du monde", content: `
      <h4>La météo et le climat</h4>
      <p>La <strong>météo</strong> dit le temps qu'il fait aujourd'hui ou demain. Le <strong>climat</strong> est le temps qu'il fait d'habitude dans une région, année après année.</p>
      <div class="exemple">« Il pleut ce matin » parle de la météo. « Il pleut très peu au Sahara » parle du climat.</div>
      <h4>Chaud ou froid ?</h4>
      <p>Près de l'<strong>équateur</strong>, il fait chaud toute l'année. Près des <strong>pôles</strong>, il fait très froid. Entre les deux, le climat est souvent <strong>tempéré</strong>, avec quatre saisons. C'est le cas de la France métropolitaine.</p>
      <p>En montagne, plus on monte, plus il fait froid.</p>
      <h4>Quelques grands paysages</h4>
      <table><tr><th>Paysage</th><th>Climat</th><th>Ce que l'on voit</th><th>Exemple</th></tr>
        <tr><td>Désert chaud</td><td>très sec, chaud le jour</td><td>sable, cailloux, rares oasis</td><td>Sahara, en Afrique</td></tr>
        <tr><td>Forêt tropicale humide</td><td>chaud, pluies toute l'année</td><td>arbres immenses, lianes, grands fleuves</td><td>Amazonie, en Amérique du Sud</td></tr>
        <tr><td>Savane</td><td>chaud, des mois secs et des mois de pluie</td><td>hautes herbes, arbres isolés</td><td>Kenya, en Afrique</td></tr>
        <tr><td>Région polaire</td><td>très froid</td><td>glace, neige, presque pas d'arbres</td><td>Groenland, Antarctique</td></tr>
        <tr><td>Très haute montagne</td><td>froid, neige</td><td>rochers, glaciers</td><td>Himalaya, en Asie</td></tr></table>
      <p>Une <strong>oasis</strong> est un endroit du désert où il y a de l'eau. On peut y cultiver et y habiter. La <strong>banquise</strong> est de l'eau de mer gelée qui flotte.</p>
      <p>Les très grandes villes sont aussi des paysages de la planète. À <strong>Tokyo</strong>, au Japon, ou à <strong>New York</strong>, aux États-Unis, on voit de hautes tours, des ponts et de larges avenues, tout près de la mer.</p>
      <h4>Et les humains ?</h4>
      <p>Les humains sont très nombreux dans les plaines et près des côtes. Ils sont peu nombreux dans les déserts, les régions polaires et les hautes montagnes.</p>
      <h4>Le piège</h4>
      <p>Un désert n'est pas toujours chaud ni couvert de sable. C'est un lieu où il tombe très peu d'eau. L'Antarctique est un désert froid.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Distinguer météo et climat.</li><li>Reconnaître un désert, une forêt tropicale, une savane et une région polaire.</li><li>Situer ces paysages sur un planisphère.</li><li>Expliquer oasis et banquise.</li></ul>`},
    {id: "ville-ce2", title: "L'organisation de la ville", content: `
      <h4>Partir de l'école</h4>
      <p>Ton école est déjà un espace organisé. On apprend dans la classe, on joue dans la cour, on mange à la cantine. Dans un parc, il y a des allées pour marcher, des jeux et des pelouses. Chaque endroit a son rôle.</p>
      <div class="exemple">Sur le chemin de l'école, je note : des maisons (habiter), une boulangerie (acheter), la mairie (organiser la vie publique), un square (se détendre). Je choisis une couleur pour chaque rôle. Cela fait ma légende.</div>
      <h4>Un espace organisé</h4>
      <p>Dans une ville, les bâtiments ne sont pas placés au hasard. Chaque quartier a une ou plusieurs <strong>fonctions</strong>. Une fonction, c'est ce à quoi il sert.</p>
      <table><tr><th>Fonction</th><th>À quoi elle sert</th><th>Exemples</th></tr>
        <tr><td>Résidentielle</td><td>habiter</td><td>maisons, immeubles</td></tr>
        <tr><td>Commerciale</td><td>acheter et vendre</td><td>boutiques, marché, centre commercial</td></tr>
        <tr><td>Industrielle</td><td>fabriquer</td><td>usines, entrepôts</td></tr>
        <tr><td>Administrative</td><td>organiser la vie publique</td><td>mairie, préfecture, tribunal</td></tr>
        <tr><td>Loisirs et culture</td><td>se détendre, apprendre</td><td>stade, parc, cinéma, musée</td></tr></table>
      <h4>Du centre aux environs</h4>
      <ul><li>Le <strong>centre-ville</strong> est souvent la partie la plus ancienne. Il a des rues étroites, des monuments et beaucoup de commerces.</li><li>La <strong>banlieue</strong> entoure la grande ville. On y trouve des immeubles, des maisons et des entreprises.</li><li>La <strong>zone industrielle</strong> ou commerciale est souvent au bord de la ville, près des grandes routes. Il y a plus de place pour les camions.</li><li>Le <strong>centre commercial</strong> regroupe beaucoup de magasins et un grand parking.</li></ul>
      <h4>Se déplacer</h4>
      <p>Les rues, les avenues, les boulevards, les voies ferrées et les pistes cyclables relient les quartiers. Ce sont des <strong>axes de circulation</strong>. Les <strong>transports en commun</strong> sont le bus, le tramway, le métro et le train.</p>
      <h4>Et au village ?</h4>
      <p>Un village est plus petit. On y trouve souvent une mairie, une église, des maisons et parfois une école ou un commerce. Pour aller à l'hôpital ou au cinéma, il faut souvent aller en ville.</p>
      <h4>Lire une photo aérienne</h4>
      <p><strong>1.</strong> Je repère les grandes routes et l'eau.<br><strong>2.</strong> Je cherche les formes : petites maisons, grands immeubles, grands hangars.<br><strong>3.</strong> J'entoure chaque zone d'une couleur.<br><strong>4.</strong> J'écris la légende : habiter, acheter, fabriquer, se détendre.</p>
      <h4>Le piège</h4>
      <p>Un quartier peut avoir plusieurs fonctions. Au centre-ville, il y a souvent un magasin en bas et des logements au-dessus.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Donner la fonction d'un bâtiment ou d'un quartier.</li><li>Comparer centre-ville, banlieue et village.</li><li>Faire la légende d'une photo aérienne.</li><li>Citer des transports en commun.</li></ul>`},
    {id: "acteurs-ville-ce2", title: "Les acteurs de la ville et l'environnement", content: `
      <h4>Qui fait vivre la ville ou le village ?</h4>
      <p>Les <strong>acteurs</strong> sont les personnes et les groupes qui font vivre un lieu.</p>
      <table><tr><th>Acteur</th><th>Son rôle</th></tr>
        <tr><td>La municipalité (le maire et le conseil municipal)</td><td>s'occuper des écoles publiques, des rues, des parcs</td></tr>
        <tr><td>Les habitants</td><td>vivre ici, voter, donner leur avis, prendre soin des lieux</td></tr>
        <tr><td>Les commerçants et les artisans</td><td>vendre, réparer, fabriquer</td></tr>
        <tr><td>Les entreprises</td><td>donner du travail, produire</td></tr>
        <tr><td>Les associations</td><td>proposer du sport, de la musique, de l'aide</td></tr></table>
      <h4>Des actions pour l'environnement</h4>
      <ul>
        <li><strong>Les déchets</strong> : la commune organise leur ramassage, souvent avec des communes voisines. Les habitants les trient. Les commerçants peuvent utiliser moins d'emballages.</li>
        <li><strong>La nature en ville</strong> : on plante des arbres, on crée des parcs et des jardins partagés. Les arbres font de l'ombre et abritent des oiseaux.</li>
        <li><strong>Les déplacements</strong> : on construit des pistes cyclables et des lignes de tramway.</li>
        <li><strong>La qualité de l'air</strong> : les voitures, le chauffage et certaines usines polluent l'air. Marcher, rouler à vélo et prendre le bus polluent moins.</li>
      </ul>
      <h4>Que deviennent les déchets ?</h4>
      <p><strong>1.</strong> Les habitants et les commerçants trient.<br><strong>2.</strong> Les agents de collecte ramassent les bacs avec un camion.<br><strong>3.</strong> Les emballages et les papiers vont dans un <strong>centre de tri</strong>.<br><strong>4.</strong> Des usines en font de nouveaux objets : c'est le <strong>recyclage</strong>.<br><strong>5.</strong> Ce qui n'est pas trié est souvent brûlé ou enterré.</p>
      <p>Les gros objets et les produits dangereux vont à la <strong>déchetterie</strong>.</p>
      <h4>Un projet, pas à pas</h4>
      <div class="exemple">Une place est remplie de voitures. Les habitants demandent des arbres. Les commerçants veulent que les clients puissent venir. Le conseil municipal écoute, puis vote. On garde quelques places de stationnement et on plante vingt arbres.</div>
      <p>Tout le monde n'a pas le même avis. Il faut discuter et trouver une solution utile au plus grand nombre.</p>
      <h4>Mener l'enquête près de chez toi</h4>
      <p><strong>1.</strong> J'observe un lieu : rue, place ou parc.<br><strong>2.</strong> Je note ce qui va bien et ce qui gêne.<br><strong>3.</strong> J'interroge un habitant, un commerçant ou un élu.<br><strong>4.</strong> Je propose une amélioration.</p>
      <h4>Le piège</h4>
      <p>Le maire ne décide pas de tout tout seul. Les grandes décisions sont votées par le <strong>conseil municipal</strong>.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Citer trois acteurs et leur rôle.</li><li>Donner deux exemples d'actions pour l'environnement.</li><li>Expliquer pourquoi le bus ou le vélo protège l'air.</li><li>Raconter le trajet d'un déchet trié.</li></ul>`},
    {id: "vivre-monde-ce2", title: "Vivre ailleurs dans le monde", content: `
      <h4>S'adapter à son milieu</h4>
      <p>Tous les humains ont les mêmes besoins : manger, boire, se loger, s'habiller, se déplacer, apprendre. Mais ils y répondent de façons différentes. Cela dépend du climat, du relief, des richesses et des habitudes de chacun.</p>
      <h4>Trois façons de vivre</h4>
      <table><tr><th></th><th>Une oasis du Sahara</th><th>Un village du Groenland</th><th>Une grande ville du Japon</th></tr>
        <tr><td>Climat</td><td>très sec et chaud</td><td>très froid</td><td>quatre saisons</td></tr>
        <tr><td>Maison</td><td>murs épais en terre, petites fenêtres</td><td>maison en bois colorée, bien isolée</td><td>immeuble ou petite maison</td></tr>
        <tr><td>Nourriture</td><td>dattes, céréales, légumes, lait</td><td>poisson, phoque, aliments du magasin</td><td>riz, poisson, légumes, nouilles</td></tr>
        <tr><td>Vêtements</td><td>amples, pour se protéger du soleil</td><td>très chauds et imperméables</td><td>comme en France</td></tr>
        <tr><td>Déplacements</td><td>voiture, camion, parfois dromadaire</td><td>motoneige, bateau, parfois traîneau</td><td>métro et train</td></tr>
        <tr><td>Coutume</td><td>offrir le thé aux invités</td><td>inviter ses proches autour d'un café et de gâteaux pour un anniversaire</td><td>enlever ses chaussures en entrant dans la maison</td></tr></table>
      <p>Une <strong>coutume</strong> est une habitude partagée par un groupe de personnes.</p>
      <h4>Expliquer un lien avec le milieu</h4>
      <p>Cherche toujours <strong>pourquoi</strong>. Utilise le mot « parce que ».</p>
      <div class="exemple">Dans l'oasis, les murs sont épais parce qu'ils gardent la fraîcheur.<br>Dans les régions où il pleut beaucoup, des maisons sont sur <strong>pilotis</strong> (de grands poteaux) parce que l'eau peut monter.<br>En montagne, les toits sont souvent en pente parce que la neige et la pluie doivent glisser.<br>Dans certaines montagnes d'Asie, on cultive le riz sur des <strong>terrasses</strong>, comme de grandes marches, parce que la pente est trop forte.<br>Au bord de la mer, on mange souvent du poisson parce qu'on peut le pêcher tout près.</div>
      <h4>Les humains agissent sur leur milieu</h4>
      <p>Ils arrosent des champs, construisent des routes et coupent parfois trop d'arbres. Leur façon de vivre change l'environnement. Le réchauffement du climat change aussi leur vie : au Groenland, la banquise fond davantage.</p>
      <h4>Aller à l'école dans le monde</h4>
      <p>Certains enfants vont à l'école en bateau, en bus ou après une longue marche. Dans beaucoup de pays, ils portent un uniforme. Partout, l'éducation est un droit, mais des millions d'enfants ne vont pas encore à l'école.</p>
      <h4>Le piège</h4>
      <p>Il ne faut pas croire que tous les habitants d'un pays vivent pareil. Au Groenland, on n'habite pas dans des igloos. Et en Afrique, il y a de très grandes villes modernes.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Comparer deux modes de vie avec des critères.</li><li>Relier la maison, l'habit ou le repas au climat.</li><li>Situer les lieux étudiés sur un planisphère.</li><li>Parler des autres avec respect, sans idée toute faite.</li></ul>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["reperer-ce2","plans-ce2"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["cartes-ce2","terre-univers-ce2"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["france-ce2","paysages-ce2"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["ville-ce2","acteurs-ville-ce2"]},
    {"id":"p5","label":"Période 5","dates":"Mai–Juin","themeIds":["paysages-monde-ce2","vivre-monde-ce2"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["reperer-ce2","plans-ce2","cartes-ce2","terre-univers-ce2","france-ce2","paysages-ce2","paysages-monde-ce2","ville-ce2","acteurs-ville-ce2","vivre-monde-ce2"]}
  ]
};
