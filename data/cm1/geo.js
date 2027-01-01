// Géographie CM1 (programme : arrêté du 22 avril 2026, BO n°22 du 28 mai 2026)
COURS["geo-cm1"] = {
  label: "Géographie CM1",
  shortLabel: "Géographie",
  icon: "🗺️",
  level: "CM1",
  color: "geo",
  cardClass: "geo-cm1",
  themeClass: "geo-theme",
  badgeClass: "badge-cm1",
  desc: "Planisphère · Se nourrir · Inégalités · Se déplacer · Internet",
  themes: [
    {id: "planisphere-aires", title: "Le planisphère et les grandes régions du monde", content: `
      <h4>Le planisphère</h4>
      <p>Un <strong>planisphère</strong> est une carte plate qui représente toute la Terre. Le <strong>globe</strong> est une boule : il montre mieux la vraie forme de la Terre, mais on ne voit qu'une moitié à la fois.</p>
      <h4>Les repères sur la Terre</h4>
      <ul>
        <li>L'<strong>équateur</strong> est la ligne imaginaire qui partage la Terre en deux : hémisphère Nord et hémisphère Sud.</li>
        <li>Les deux <strong>pôles</strong> sont les points le plus au nord et le plus au sud.</li>
        <li>Les points cardinaux sont le nord, le sud, l'est et l'ouest. Sur la plupart des cartes, le nord est en haut.</li>
      </ul>
      <h4>Les continents et les océans</h4>
      <p>On compte souvent six continents : <strong>Afrique, Amérique, Antarctique, Asie, Europe, Océanie</strong>.</p>
      <p>Il y a cinq océans : <strong>Pacifique</strong> (le plus grand), <strong>Atlantique</strong>, <strong>Indien</strong>, <strong>Arctique</strong> (au nord) et <strong>Austral</strong> (au sud).</p>
      <h4>Les aires régionales</h4>
      <div class="regle">Une <strong>aire régionale</strong> est une grande partie du monde qui regroupe plusieurs pays voisins ayant des points communs.</div>
      <table><tr><th>Continent</th><th>Aire régionale</th><th>Où ?</th><th>Exemples de pays</th></tr>
        <tr><td>Afrique</td><td><strong>Maghreb</strong></td><td>Nord-ouest de l'Afrique, près de la Méditerranée</td><td>Maroc, Algérie, Tunisie</td></tr>
        <tr><td>Afrique</td><td><strong>Afrique subsaharienne</strong></td><td>Au sud du désert du Sahara</td><td>Sénégal, Nigeria, Kenya, Madagascar</td></tr>
        <tr><td>Amérique</td><td><strong>Amérique du Nord</strong></td><td>Entre l'Arctique et l'Amérique centrale</td><td>Canada, États-Unis, Mexique</td></tr>
        <tr><td>Amérique</td><td><strong>Amérique du Sud</strong></td><td>Entre le Pacifique et l'Atlantique, en grande partie dans l'hémisphère Sud</td><td>Brésil, Argentine, Pérou</td></tr>
        <tr><td>Asie</td><td><strong>Asie de l'Est</strong></td><td>Au bord de l'océan Pacifique</td><td>Chine, Japon, Corée du Sud</td></tr>
        <tr><td>Asie</td><td><strong>Asie du Sud-Est</strong></td><td>Entre l'océan Indien et l'océan Pacifique</td><td>Vietnam, Thaïlande, Indonésie</td></tr>
        <tr><td>Europe</td><td><strong>Europe</strong></td><td>À l'ouest de l'Asie, au nord de l'Afrique</td><td>France, Allemagne, Pologne</td></tr>
        <tr><td>Océanie</td><td><strong>Océanie</strong></td><td>Dans le Pacifique, au sud-est de l'Asie</td><td>Australie, Nouvelle-Zélande, Fidji</td></tr>
      </table>
      <h4>De grands repères naturels et humains</h4>
      <ul>
        <li><strong>Montagnes</strong> : l'Himalaya en Asie, les Andes en Amérique du Sud, les Alpes en Europe.</li>
        <li><strong>Déserts et forêts</strong> : le Sahara en Afrique, la forêt d'Amazonie en Amérique du Sud.</li>
        <li><strong>Population</strong> : la Terre compte plus de 8 milliards d'habitants. Ils sont très nombreux en Asie et en Europe. Il y en a très peu dans les déserts, les hautes montagnes et les régions très froides.</li>
      </ul>
      <h4>Et la France ?</h4>
      <p>La France hexagonale est en Europe. Des territoires français se trouvent aussi ailleurs : la <strong>Guadeloupe</strong> et la <strong>Martinique</strong> en Amérique, dans la mer des Caraïbes, la <strong>Guyane</strong> en Amérique du Sud, <strong>La Réunion</strong> et <strong>Mayotte</strong> dans l'océan Indien, la <strong>Polynésie française</strong> et la <strong>Nouvelle-Calédonie</strong> en Océanie.</p>
      <h4>Lire une carte</h4>
      <div class="exemple"><strong>Méthode TOLE.</strong> <strong>T</strong>itre : quel est le sujet ? <strong>O</strong>rientation : où est le nord ? <strong>L</strong>égende : que veulent dire les couleurs et les signes ? <strong>É</strong>chelle : quelle est la taille réelle ?<br>Ensuite, je fais une phrase : « En Asie de l'Est, je vois… »</div>
      <h4>Réaliser une carte simple</h4>
      <div class="exemple"><strong>Méthode.</strong> 1. Prends un fond de carte. 2. Choisis une couleur par aire régionale et colorie proprement. 3. Écris les noms bien à l'horizontale. 4. Fais la légende : une case par couleur. 5. Ajoute un titre et le nord.</div>
      <p>Pour comprendre un lieu, pose-toi quatre questions : où ? qui ? comment ? pourquoi ici et pas ailleurs ?</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>L'Afrique est un continent, pas un pays. Elle compte plus de 50 pays.</li>
        <li>Sur un planisphère, l'Europe peut être au centre, mais ce n'est qu'un choix de dessin.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Placer les continents, les océans et l'équateur.</li>
        <li>Localiser et nommer les aires régionales du tableau.</li>
        <li>Lire une carte avec son titre et sa légende.</li>
        <li>Compléter un fond de carte avec une légende.</li>
      </ul>`},
    {id: "pratiques-alimentaires", title: "Les façons de se nourrir dans le monde", content: `
      <h4>Tout le monde mange, mais pas de la même façon</h4>
      <p>Les <strong>pratiques alimentaires</strong> sont les habitudes liées aux repas : ce que l'on mange, comment on le prépare, quand, avec qui et avec quoi.</p>
      <h4>Des aliments de base différents</h4>
      <p>Un <strong>aliment de base</strong> est un aliment que l'on mange très souvent et qui donne beaucoup d'énergie. Il dépend en partie de ce qui pousse sur place.</p>
      <table><tr><th>Aliment de base</th><th>Où en mange-t-on beaucoup ?</th><th>Exemples de plats</th></tr>
        <tr><td><strong>Riz</strong></td><td>Asie de l'Est, Asie du Sud-Est, Inde, Madagascar</td><td>Bol de riz avec légumes ou poisson</td></tr>
        <tr><td><strong>Blé</strong></td><td>Europe, Maghreb, Amérique du Nord</td><td>Pain, pâtes, couscous</td></tr>
        <tr><td><strong>Maïs</strong></td><td>Mexique, Afrique de l'Est et du Sud</td><td>Tortillas, bouillie épaisse</td></tr>
        <tr><td><strong>Manioc, mil, igname</strong></td><td>Afrique subsaharienne</td><td>Pâte, galette ou semoule accompagnée d'une sauce</td></tr>
        <tr><td><strong>Pomme de terre</strong></td><td>Andes, Europe</td><td>Soupe, purée</td></tr>
      </table>
      <h4>Pourquoi ces différences ?</h4>
      <ul>
        <li><strong>Le climat et le sol</strong> : le riz a besoin de chaleur et de beaucoup d'eau. Le mil supporte la sécheresse.</li>
        <li><strong>La richesse</strong> : une famille aisée peut acheter des aliments variés. Une famille pauvre mange surtout l'aliment de base.</li>
        <li><strong>La culture et la religion</strong> : par exemple, beaucoup de musulmans et de juifs ne mangent pas de porc. Beaucoup d'hindous ne mangent pas de bœuf.</li>
        <li><strong>Les choix personnels</strong> : certaines personnes sont végétariennes, elles ne mangent pas de viande.</li>
      </ul>
      <h4>Différentes façons de manger</h4>
      <ul>
        <li>Avec une fourchette et un couteau, avec des <strong>baguettes</strong> en Asie de l'Est, ou avec la main droite dans certains pays d'Afrique et d'Asie.</li>
        <li>Chacun dans son assiette, ou tous ensemble autour d'un grand plat.</li>
        <li>À la maison, à la cantine, au restaurant ou dans la rue, près d'un marché.</li>
      </ul>
      <h4>Des habitudes qui voyagent</h4>
      <p>Les plats circulent avec les personnes. En France, on mange du couscous, des pizzas ou des sushis. Dans beaucoup de grandes villes du monde, on trouve les mêmes sodas et les mêmes restaurants rapides. Pourtant, chaque région garde ses spécialités.</p>
      <div class="exemple"><strong>Comparer deux repas.</strong> Repas A : riz, légumes sautés, poisson, thé, mangé avec des baguettes. Repas B : pain, fromage, salade, eau, mangé avec une fourchette.<br>Point commun : chaque repas contient une céréale, le riz ou le blé. Différences : les produits, les ustensiles, la boisson.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Dans un même pays, tout le monde ne mange pas la même chose. Cela change entre ville et campagne, riches et pauvres.</li>
        <li>Une habitude différente de la tienne n'est ni bizarre ni meilleure : elle a une histoire.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Citer plusieurs aliments de base et les régions où on les mange.</li>
        <li>Décrire les habitudes de repas de deux pays.</li>
        <li>Expliquer pourquoi on ne mange pas la même chose partout.</li>
      </ul>`},
    {id: "nourriture-riches-pauvres", title: "Trop, assez ou pas assez à manger", content: `
      <h4>La ration alimentaire</h4>
      <p>La <strong>ration alimentaire</strong> est la quantité de nourriture qu'une personne mange en une journée. Elle doit donner assez d'énergie et être variée.</p>
      <div class="regle"><strong>Sous-nutrition</strong> : ne pas manger assez pour couvrir les besoins de son corps.<br><strong>Malnutrition</strong> : mal se nourrir. On ne mange pas assez, ou on mange trop, ou il manque des aliments utiles, comme les fruits et les légumes.</div>
      <p>La sous-nutrition est donc une forme de malnutrition. Une personne qui mange beaucoup trop gras et trop sucré souffre aussi de malnutrition.</p>
      <h4>La faim dans le monde</h4>
      <p>En 2025, selon les Nations unies, environ <strong>645 millions</strong> de personnes souffrent de la faim. C'est à peu près <strong>1 personne sur 13</strong>. L'Afrique est le continent le plus touché : environ 1 habitant sur 5.</p>
      <h4>Comparer des pays</h4>
      <div class="regle">Un <strong>pays riche</strong> a un niveau de vie moyen élevé. Un <strong>pays en développement</strong> a un niveau de vie moyen plus faible : une partie des habitants n'a pas assez de nourriture, d'eau potable, de soins ou d'écoles.</div>
      <table><tr><th>Pays</th><th>Continent</th><th>Situation</th></tr>
        <tr><td><strong>États-Unis</strong></td><td>Amérique</td><td>Ration très riche, souvent avec beaucoup de viande, de sucre et de produits transformés. Le surpoids est fréquent.</td></tr>
        <tr><td><strong>France</strong></td><td>Europe</td><td>Ration riche et variée, avec beaucoup de produits laitiers et de viande.</td></tr>
        <tr><td><strong>Madagascar</strong></td><td>Afrique</td><td>Ration souvent insuffisante : beaucoup de riz ou de manioc, peu de viande et de lait.</td></tr>
        <tr><td><strong>Haïti</strong></td><td>Amérique</td><td>Une grande partie des habitants ne mange pas assez.</td></tr>
      </table>
      <p><strong>À retenir</strong> : États-Unis et France ont une ration très riche, sur deux continents différents. Madagascar et Haïti ont une ration insuffisante, aussi sur deux continents différents.</p>
      <h4>Pays riche, pays en développement : les différences</h4>
      <table><tr><th></th><th>Pays riche</th><th>Pays en développement</th></tr>
        <tr><td>Quantité</td><td>Suffisante, parfois trop grande</td><td>Parfois insuffisante</td></tr>
        <tr><td>Variété</td><td>Large choix toute l'année</td><td>Surtout un aliment de base</td></tr>
        <tr><td>Où trouve-t-on la nourriture ?</td><td>Supermarché, marché, cantine</td><td>Marché, et souvent le champ de la famille</td></tr>
        <tr><td>Part du budget</td><td>Une petite partie de l'argent de la famille</td><td>Souvent la moitié ou plus</td></tr>
      </table>
      <h4>Pourquoi des personnes ont-elles faim ?</h4>
      <p>La Terre produit assez de nourriture pour tous ses habitants. Mais elle est mal répartie.</p>
      <ul>
        <li><strong>La pauvreté</strong> : la famille ne peut pas acheter assez.</li>
        <li><strong>La guerre</strong> : les champs sont détruits, les camions ne passent plus.</li>
        <li><strong>Le climat</strong> : sécheresse, inondation, cyclone.</li>
        <li><strong>Le gaspillage</strong> : dans le monde, une grande quantité d'aliments est perdue ou jetée.</li>
      </ul>
      <h4>Des solutions</h4>
      <p>On peut apporter une aide d'urgence, aider les paysans à mieux produire, distribuer des repas dans les écoles et moins gaspiller.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Il y a aussi des personnes pauvres qui mangent mal dans les pays riches, et des personnes riches dans les pays en développement.</li>
        <li>Malnutrition ne veut pas toujours dire manque de nourriture.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Expliquer la différence entre sous-nutrition et malnutrition.</li>
        <li>Comparer l'alimentation dans un pays riche et dans un pays en développement.</li>
        <li>Localiser deux pays où la ration est très riche et deux où elle est insuffisante.</li>
      </ul>`},
    {id: "production-aliments", title: "D'où viennent nos aliments ?", content: `
      <h4>Du champ à l'assiette</h4>
      <p>Presque tous nos aliments viennent de l'agriculture, de l'élevage ou de la pêche.</p>
      <div class="regle"><strong>Produit agricole</strong> : produit qui vient directement d'une culture ou d'un élevage. Exemples : blé, lait, pomme, œuf.<br><strong>Produit alimentaire transformé</strong> : produit fabriqué à partir d'un ou de plusieurs produits agricoles. Exemples : pain, yaourt, compote, biscuit.</div>
      <table><tr><th>Produit agricole</th><th>Produit transformé</th></tr>
        <tr><td>Blé</td><td>Farine, pain, pâtes</td></tr>
        <tr><td>Lait</td><td>Yaourt, beurre, fromage</td></tr>
        <tr><td>Cacao</td><td>Chocolat</td></tr>
        <tr><td>Tomate</td><td>Sauce, ketchup</td></tr>
        <tr><td>Betterave ou canne à sucre</td><td>Sucre</td></tr>
      </table>
      <h4>La chaîne de production</h4>
      <p>La <strong>chaîne de production</strong> est la suite des étapes qui mènent un aliment jusqu'à toi.</p>
      <div class="exemple"><strong>Le yaourt.</strong> 1. Des vaches sont élevées et traites à la ferme. 2. Un camion réfrigéré transporte le lait à la laiterie. 3. Le lait est chauffé, puis on ajoute des ferments : il devient du yaourt. 4. Le yaourt est mis en pot. 5. Un camion le livre au magasin. 6. Tu l'achètes et tu le manges.</div>
      <div class="exemple"><strong>La banane.</strong> 1. Elle est cultivée dans une plantation, en Martinique ou en Équateur, par exemple. 2. Elle est cueillie verte, lavée et mise en carton. 3. Un bateau réfrigéré la transporte jusqu'à un port d'Europe. 4. Elle mûrit dans un entrepôt. 5. Un camion la livre au magasin. Elle n'est pas transformée : elle reste un produit agricole.</div>
      <div class="exemple"><strong>Le biscuit.</strong> 1. Un agriculteur récolte le blé. 2. Le moulin le transforme en farine. 3. À l'usine, on mélange la farine avec du sucre, du beurre et des œufs, puis on cuit la pâte. 4. Les biscuits sont emballés. 5. Un camion les livre au magasin.</div>
      <p>Tu peux dessiner cette chaîne sous forme de <strong>schéma</strong> : une case par étape, reliée à la suivante par une flèche.</p>
      <h4>D'où viennent les aliments que tu manges ?</h4>
      <table><tr><th>Aliment</th><th>Provenance fréquente en France</th></tr>
        <tr><td>Lait, blé, pommes, pommes de terre</td><td>France</td></tr>
        <tr><td>Oranges</td><td>Espagne, Maroc</td></tr>
        <tr><td>Bananes</td><td>Antilles françaises, Amérique du Sud, Afrique de l'Ouest</td></tr>
        <tr><td>Cacao</td><td>Côte d'Ivoire, Ghana</td></tr>
        <tr><td>Café</td><td>Brésil, Vietnam</td></tr>
        <tr><td>Riz</td><td>Asie, Italie, Camargue (sud de la France)</td></tr>
      </table>
      <h4>Lire une étiquette</h4>
      <ul>
        <li>Cherche le mot <strong>origine</strong> : il indique le pays de production. Il est obligatoire pour les fruits et légumes frais.</li>
        <li>Lis la liste des <strong>ingrédients</strong> : le premier est celui qui est présent en plus grande quantité.</li>
        <li>« Fabriqué en France » indique le lieu de fabrication. Les ingrédients peuvent venir d'ailleurs.</li>
      </ul>
      <h4>Produits proches ou lointains</h4>
      <p>Un aliment <strong>local</strong> est produit près de chez toi. Un aliment <strong>importé</strong> vient d'un autre pays. Un fruit <strong>de saison</strong> est cueilli au moment où il mûrit dans la région. Les longs transports et les serres chauffées demandent de l'énergie et polluent.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Une pomme lavée et emballée n'est pas un produit transformé. Une compote, si.</li>
        <li>Le magasin ne produit pas les aliments : il les vend.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Trier des produits agricoles et des produits transformés.</li>
        <li>Décrire dans l'ordre la chaîne de production d'un aliment, avec des phrases ou un schéma.</li>
        <li>Trouver la provenance d'un aliment et la montrer sur un planisphère.</li>
      </ul>`},
    {id: "inegalites-monde", title: "Les inégalités dans le monde", content: `
      <h4>Qu'est-ce qu'une inégalité ?</h4>
      <div class="regle">Une <strong>inégalité</strong> est une différence qui donne à certaines personnes plus d'avantages qu'à d'autres. Le <strong>niveau de vie</strong> est ce qu'une personne peut acheter et les services qu'elle peut utiliser.</div>
      <p>Avoir les yeux bleus ou marron est une différence. Pouvoir se soigner ou ne pas pouvoir se soigner est une inégalité.</p>
      <h4>Comment les voit-on ?</h4>
      <p>Les inégalités se remarquent dans la vie de tous les jours :</p>
      <table><tr><th>Dans la vie</th><th>Niveau de vie élevé</th><th>Niveau de vie faible</th></tr>
        <tr><td>Logement</td><td>Maison ou appartement solide, avec eau et électricité</td><td>Habitat fragile, parfois sans eau courante ni électricité</td></tr>
        <tr><td>Nourriture</td><td>Suffisante et variée</td><td>Parfois insuffisante</td></tr>
        <tr><td>Eau</td><td>Au robinet</td><td>Au puits, à la borne ou à la rivière</td></tr>
        <tr><td>Santé</td><td>Médecins et hôpitaux proches</td><td>Soins éloignés ou trop chers</td></tr>
        <tr><td>École</td><td>Longues études possibles</td><td>Certains enfants doivent travailler</td></tr>
        <tr><td>Transport, Internet</td><td>Faciles d'accès</td><td>Rares ou chers</td></tr>
      </table>
      <h4>Des inégalités entre les régions du monde</h4>
      <ul>
        <li>En <strong>Amérique du Nord</strong> (Canada, États-Unis), en <strong>Europe</strong>, au Japon ou en Australie, le niveau de vie moyen est élevé.</li>
        <li>En <strong>Afrique subsaharienne</strong>, beaucoup de pays ont un niveau de vie moyen faible.</li>
        <li>En <strong>Asie de l'Est</strong>, en <strong>Asie du Sud-Est</strong>, en <strong>Amérique du Sud</strong> et au <strong>Maghreb</strong>, les situations sont variées. Le niveau de vie a beaucoup augmenté dans certains pays, comme la Chine.</li>
      </ul>
      <h4>Des inégalités dans un même pays</h4>
      <p>Une moyenne ne dit pas tout. Dans le même pays, et parfois dans la même ville, il y a des riches et des pauvres.</p>
      <div class="exemple">À <strong>Rio de Janeiro</strong>, au Brésil, des quartiers pauvres, les <strong>favelas</strong>, se trouvent tout près d'immeubles de luxe. En France aussi, certaines personnes vivent dans la rue ou dans un logement en mauvais état.</div>
      <h4>Décrire une photo de paysage</h4>
      <div class="exemple"><strong>Méthode.</strong> 1. Je dis où et quand la photo est prise. 2. Je décris ce que je vois au premier plan, puis au fond. 3. Je cherche des indices : routes, maisons, fils électriques, végétation. 4. J'explique : « Cette photo montre une inégalité, car… »</div>
      <h4>Réduire les inégalités</h4>
      <p>Les États construisent des écoles, des routes et des hôpitaux. Des organisations comme l'<strong>UNICEF</strong>, qui défend les droits des enfants, et des associations aident les populations. Les habitants agissent aussi eux-mêmes.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Un pays en développement n'est pas un pays où tout le monde est pauvre. On y trouve de grandes villes modernes.</li>
        <li>L'Afrique n'est pas partout pareille : le Maroc, le Nigeria et le Kenya sont très différents.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Définir le mot inégalité et donner des exemples.</li>
        <li>Repérer des signes d'inégalité sur des photos ou dans un tableau.</li>
        <li>Localiser et nommer les grandes aires régionales sur un planisphère.</li>
      </ul>`},
    {id: "acces-eau", title: "L'inégal accès à l'eau", content: `
      <h4>L'eau, indispensable à la vie</h4>
      <p>On a besoin d'eau pour boire, cuisiner, se laver, cultiver et fabriquer des objets. L'eau <strong>potable</strong> est une eau que l'on peut boire sans danger.</p>
      <p>La Terre est couverte d'eau à plus de 70 %, mais presque toute cette eau est <strong>salée</strong>. L'eau <strong>douce</strong> représente moins de 3 % du total, et une grande partie est gelée.</p>
      <h4>Un accès très inégal</h4>
      <ul>
        <li>En 2024, environ <strong>1 personne sur 4</strong> dans le monde n'a pas chez elle une eau potable sûre et disponible quand il le faut. Cela fait plus de 2 milliards de personnes.</li>
        <li>Plus de 100 millions de personnes boivent directement l'eau d'une rivière, d'un lac ou d'une mare.</li>
        <li>L'<strong>Afrique subsaharienne</strong> est une des régions où l'accès est le plus difficile.</li>
        <li>En Europe et en Amérique du Nord, presque tout le monde a l'eau courante.</li>
      </ul>
      <h4>Deux journées différentes</h4>
      <table><tr><th></th><th>Enfant d'une ville de France</th><th>Enfant d'un village sans eau courante</th></tr>
        <tr><td>Où est l'eau ?</td><td>Au robinet</td><td>À un puits, parfois loin de la maison</td></tr>
        <tr><td>Temps nécessaire</td><td>Quelques secondes</td><td>Parfois plus de 30 minutes par trajet</td></tr>
        <tr><td>Qualité</td><td>Contrôlée</td><td>Pas toujours potable</td></tr>
        <tr><td>Conséquence</td><td>Plus de temps pour l'école et le jeu</td><td>Fatigue, moins de temps pour l'école</td></tr>
      </table>
      <p>Dans beaucoup de pays, ce sont surtout les femmes et les filles qui vont chercher l'eau.</p>
      <h4>Pourquoi cet accès est-il inégal ?</h4>
      <ul>
        <li><strong>Le climat</strong> : les régions sèches, comme le Sahara, reçoivent peu de pluie.</li>
        <li><strong>L'argent</strong> : il faut payer des puits, des pompes, des tuyaux et des usines de traitement.</li>
        <li><strong>La pollution</strong> : une eau sale doit être nettoyée avant d'être bue.</li>
        <li><strong>Les guerres</strong>, qui détruisent les installations.</li>
      </ul>
      <p>Un pays peut avoir beaucoup d'eau et manquer d'eau potable. C'est le cas de la République démocratique du Congo, où coule un fleuve immense. À l'inverse, un pays riche et sec peut produire de l'eau potable avec l'eau de mer.</p>
      <h4>Les conséquences</h4>
      <p>Une eau sale transmet des maladies, comme le <strong>choléra</strong>, et des diarrhées dangereuses pour les jeunes enfants. Le manque de toilettes propres aggrave le problème.</p>
      <h4>En France aussi</h4>
      <p>À <strong>Mayotte</strong> et en <strong>Guadeloupe</strong>, des habitants subissent des coupures d'eau. Des personnes sans logement ont du mal à se laver et à boire.</p>
      <h4>Des solutions</h4>
      <p>On peut creuser des puits, réparer les fuites, construire des réseaux, traiter l'eau et éviter de la gaspiller.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Eau douce ne veut pas dire eau potable : l'eau d'une rivière est douce, mais elle peut rendre malade.</li>
        <li>Une eau transparente n'est pas forcément potable.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Expliquer les mots eau douce et eau potable.</li>
        <li>Décrire l'inégal accès à l'eau dans le monde avec un exemple.</li>
        <li>Donner des causes et des conséquences de cette inégalité.</li>
      </ul>`},
    {id: "sante-education", title: "L'inégal accès à la santé et à l'école", content: `
      <h4>Se soigner : un accès inégal</h4>
      <p>Pour être en bonne santé, il faut des médecins, des infirmiers et infirmières, des hôpitaux, des médicaments et des <strong>vaccins</strong>. Il faut aussi de l'eau propre et une bonne nourriture.</p>
      <table><tr><th></th><th>Pays riche, comme la France</th><th>Pays pauvre</th></tr>
        <tr><td>Médecins</td><td>Nombreux, mais mal répartis</td><td>Très peu nombreux</td></tr>
        <tr><td>Hôpital</td><td>Assez proche en général</td><td>Parfois à plusieurs heures de route ou de marche</td></tr>
        <tr><td>Paiement</td><td>La Sécurité sociale rembourse une grande partie des soins</td><td>Les familles paient souvent elles-mêmes</td></tr>
        <tr><td>Vaccins</td><td>Presque tous les enfants sont vaccinés</td><td>Certains enfants ne reçoivent aucun vaccin</td></tr>
      </table>
      <div class="regle">L'<strong>espérance de vie</strong> est le nombre moyen d'années que peut vivre une personne née aujourd'hui, si les conditions de vie ne changent pas.</div>
      <div class="exemple">L'espérance de vie est d'environ <strong>83 ans</strong> en France et au-dessous de <strong>60 ans</strong> dans certains pays d'Afrique subsaharienne. C'est une différence de plus de 20 ans.</div>
      <p>En France, il y a aussi des inégalités : dans certaines campagnes et certains quartiers, il manque des médecins. On parle de <strong>déserts médicaux</strong>.</p>
      <h4>Aller à l'école : un accès inégal</h4>
      <p>L'éducation est un <strong>droit de l'enfant</strong>. Pourtant, selon l'UNESCO, environ <strong>273 millions</strong> d'enfants et de jeunes ne vont pas à l'école dans le monde (chiffre publié en 2026). C'est à peu près 1 sur 6. Beaucoup vivent en Afrique subsaharienne.</p>
      <h4>Pourquoi des enfants ne vont-ils pas à l'école ?</h4>
      <ul>
        <li><strong>La pauvreté</strong> : l'enfant doit travailler pour aider sa famille, ou l'école coûte trop cher.</li>
        <li><strong>La distance</strong> : l'école est trop loin.</li>
        <li><strong>La guerre</strong> : les écoles sont détruites ou les familles ont fui.</li>
        <li><strong>Les inégalités entre filles et garçons</strong> : dans certains pays, des filles quittent l'école très tôt. En Afghanistan, depuis 2021, les filles n'ont plus le droit d'aller au collège ni au lycée.</li>
        <li><strong>Le handicap</strong> : l'école n'est pas toujours adaptée.</li>
      </ul>
      <h4>Des classes différentes</h4>
      <p>Aller à l'école ne suffit pas : il faut pouvoir y apprendre. Dans certains pays, une classe peut compter plus de 60 élèves, avec peu de livres et parfois sans électricité.</p>
      <h4>Tout est lié</h4>
      <div class="exemple">Une fille va chercher l'eau chaque matin. Elle arrive en retard à l'école. L'eau n'est pas potable : elle tombe malade et manque la classe. L'accès à l'eau, à la santé et à l'école sont liés.</div>
      <p>À l'inverse, une personne qui a étudié trouve plus facilement un travail et protège mieux la santé de ses enfants.</p>
      <h4>Des progrès</h4>
      <p>Depuis le début du XX<sup>e</sup> siècle, l'espérance de vie a beaucoup augmenté partout dans le monde. Les vaccins ont sauvé des millions d'enfants. Beaucoup plus d'enfants vont à l'école qu'autrefois.</p>
      <h4>Piège fréquent</h4>
      <p>L'espérance de vie est une moyenne. Dans un pays où elle est de 60 ans, certaines personnes vivent jusqu'à 90 ans.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Décrire l'inégal accès à la santé ou à l'éducation.</li>
        <li>Donner plusieurs raisons qui empêchent des enfants d'aller à l'école.</li>
        <li>Comparer deux pays à l'aide d'un tableau.</li>
      </ul>`},
    {id: "deplacements-quotidiens", title: "Nos déplacements de chaque jour", content: `
      <h4>Pourquoi se déplace-t-on ?</h4>
      <p>On se déplace pour aller à l'école, au travail, faire des courses, pratiquer un sport, voir sa famille ou partir en vacances. Un <strong>mode de déplacement</strong> est la façon de se déplacer : à pied, à vélo, en voiture, en bus, en train.</p>
      <h4>Le moment change le déplacement</h4>
      <table><tr><th>Quand ?</th><th>Exemples de trajets</th><th>Distance fréquente</th><th>Modes fréquents</th></tr>
        <tr><td><strong>Chaque jour</strong></td><td>École, boulangerie</td><td>Courte : de quelques centaines de mètres à quelques kilomètres</td><td>Marche, vélo, trottinette, voiture, bus, car scolaire</td></tr>
        <tr><td><strong>Chaque semaine</strong></td><td>Sport, supermarché, grands-parents proches</td><td>Quelques kilomètres ou dizaines de kilomètres</td><td>Voiture, bus, métro, vélo</td></tr>
        <tr><td><strong>Quelques fois par an</strong></td><td>Vacances, famille éloignée</td><td>Longue : des centaines ou des milliers de kilomètres</td><td>Train, voiture, avion, bateau</td></tr>
      </table>
      <div class="regle">En général, plus la distance est longue, plus on choisit un mode de transport rapide.</div>
      <h4>La marche, le premier des déplacements</h4>
      <p>Presque tout le monde marche un peu chaque jour. Certaines personnes se déplacent en fauteuil roulant. La <strong>marche</strong> est gratuite, bonne pour la santé et non polluante. Même quand on prend le bus ou le train, on marche au début et à la fin du trajet.</p>
      <h4>Comment choisir ?</h4>
      <ul>
        <li><strong>La distance</strong> : 500 mètres se font facilement à pied.</li>
        <li><strong>Le temps</strong> : en ville, le vélo est parfois plus rapide que la voiture.</li>
        <li><strong>Le prix</strong> : carburant, billet, abonnement.</li>
        <li><strong>L'endroit</strong> : il y a des métros dans quelques grandes villes, mais peu de transports en commun dans beaucoup de campagnes.</li>
        <li><strong>La santé et l'environnement</strong> : marcher et pédaler ne polluent pas l'air.</li>
      </ul>
      <h4>Ailleurs dans le monde</h4>
      <ul>
        <li>Aux <strong>Pays-Bas</strong>, beaucoup d'enfants vont à l'école à vélo.</li>
        <li>À <strong>Tokyo</strong>, au Japon, des millions de personnes prennent le train et le métro.</li>
        <li>Au <strong>Vietnam</strong>, les motos et les scooters sont très nombreux.</li>
        <li>Dans des campagnes d'<strong>Afrique subsaharienne</strong>, des enfants marchent plusieurs kilomètres pour aller à l'école.</li>
        <li>En <strong>Guyane</strong>, certains élèves prennent une pirogue sur le fleuve.</li>
      </ul>
      <h4>Faire une enquête dans la classe</h4>
      <div class="exemple">Dans une classe de 25 élèves, 11 viennent à pied, 8 en voiture, 4 en bus et 2 à vélo. Vérification : 11 + 8 + 4 + 2 = 25. Le mode le plus utilisé est la marche. 13 élèves viennent sans moteur : 11 + 2 = 13.</div>
      <p>On peut présenter ces résultats dans un tableau ou un graphique en barres, puis tracer un trajet sur un plan du quartier.</p>
      <h4>Piège fréquent</h4>
      <p>N'oublie pas la marche quand on te demande de citer des modes de déplacement.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Décrire tes déplacements de la journée, de la semaine et de l'année.</li>
        <li>Associer un mode de déplacement à une distance.</li>
        <li>Comparer les déplacements d'ici et d'ailleurs.</li>
      </ul>`},
    {id: "transports-distances", title: "Les transports, les infrastructures et les distances", content: `
      <h4>Transport et infrastructure</h4>
      <div class="regle">Un <strong>moyen de transport</strong> déplace des personnes ou des marchandises. Une <strong>infrastructure</strong> est une construction qui permet au transport de fonctionner.</div>
      <table><tr><th>Transport</th><th>Lieu de départ ou d'arrivée</th><th>Voie utilisée</th></tr>
        <tr><td><strong>Avion</strong></td><td>Aéroport</td><td>Pistes, couloirs aériens</td></tr>
        <tr><td><strong>Bateau</strong></td><td>Port</td><td>Mer, fleuve, canal</td></tr>
        <tr><td><strong>Train</strong></td><td>Gare</td><td>Voie ferrée</td></tr>
        <tr><td><strong>Métro</strong></td><td>Station</td><td>Rails, souvent souterrains</td></tr>
        <tr><td><strong>Voiture</strong></td><td>Parking, garage</td><td>Route, autoroute, pont, tunnel</td></tr>
        <tr><td><strong>Vélo</strong></td><td>Parking à vélos</td><td>Voie cyclable, route</td></tr>
        <tr><td><strong>Marche</strong></td><td>Partout</td><td>Trottoir, passage piéton, chemin</td></tr>
      </table>
      <h4>Deux façons de mesurer une distance</h4>
      <ul>
        <li><strong>La distance kilométrique</strong> : la longueur du trajet, en mètres ou en kilomètres.</li>
        <li><strong>La distance en temps</strong>, ou distance-temps : la durée du trajet, en minutes ou en heures.</li>
      </ul>
      <p>La distance en kilomètres ne change pas quand on garde la même route. La distance-temps change selon le transport, les arrêts et les embouteillages.</p>
      <div class="exemple"><strong>Paris et Marseille.</strong> Par la route, il y a environ 775 km, soit à peu près 7 h 30 en voiture sans longue pause. En TGV, le trajet dure un peu plus de 3 heures. Le train rapproche donc les deux villes en temps.</div>
      <div class="exemple"><strong>Aller à l'école.</strong> L'école est à 1 km. À pied, à 4 km par heure, il faut 15 minutes, car 60 ÷ 4 = 15. À vélo, à 12 km par heure, il faut 5 minutes, car 60 ÷ 12 = 5. La distance est la même, mais pas le temps.</div>
      <h4>Quel transport pour quelle distance ?</h4>
      <table><tr><th>Distance</th><th>Transports adaptés</th></tr>
        <tr><td>Moins de 2 km</td><td>Marche, vélo</td></tr>
        <tr><td>De 2 à 20 km environ</td><td>Vélo, bus, métro, tramway, voiture</td></tr>
        <tr><td>De 20 à 800 km environ</td><td>Train, car, voiture</td></tr>
        <tr><td>Plus loin, ou au-delà des océans</td><td>Avion, train, bateau</td></tr>
      </table>
      <h4>Un monde inégalement équipé</h4>
      <p>L'Europe, l'Amérique du Nord et l'Asie de l'Est ont beaucoup d'aéroports, d'autoroutes ou de trains rapides. Dans certaines régions, les routes sont rares ou de mauvaise qualité. Un trajet de 100 km peut alors prendre une journée.</p>
      <h4>Les transports et l'environnement</h4>
      <p>L'avion et la voiture à essence rejettent beaucoup de gaz qui réchauffent la planète. Ces gaz produits par les activités humaines causent le <strong>dérèglement climatique</strong>. Le train électrique en rejette beaucoup moins en France. La marche et le vélo n'en rejettent pas pendant le trajet.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Le transport est le véhicule ou la façon de bouger. L'infrastructure est la construction.</li>
        <li>« Trois heures » n'est pas une distance kilométrique, mais une distance-temps.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Associer chaque transport à son infrastructure.</li>
        <li>Distinguer distance en kilomètres et distance-temps.</li>
        <li>Choisir un transport selon la distance et expliquer ce choix.</li>
      </ul>`},
    {id: "usages-internet", title: "Les usages d'Internet", content: `
      <h4>Qu'est-ce qu'Internet ?</h4>
      <div class="regle"><strong>Internet</strong> est un immense <strong>réseau</strong> qui relie des ordinateurs, des téléphones et d'autres appareils dans le monde entier. Un réseau est un ensemble d'éléments reliés entre eux.</div>
      <p>Internet se développe à partir des années 1970. Le grand public l'utilise surtout depuis les années 1990.</p>
      <h4>À quoi sert Internet ?</h4>
      <table><tr><th>Usage</th><th>Exemples</th></tr>
        <tr><td><strong>Communiquer</strong></td><td>Messages, courriels, appels en vidéo</td></tr>
        <tr><td><strong>S'informer</strong></td><td>Lire l'actualité, regarder la météo, chercher un itinéraire</td></tr>
        <tr><td><strong>Apprendre</strong></td><td>Encyclopédie en ligne, exercices, espace numérique de l'école</td></tr>
        <tr><td><strong>Se divertir</strong></td><td>Vidéos, musique, jeux en ligne</td></tr>
        <tr><td><strong>Acheter et vendre</strong></td><td>Billet de train, vêtements, livres</td></tr>
        <tr><td><strong>Travailler</strong></td><td>Réunion à distance, documents partagés</td></tr>
        <tr><td><strong>Faire des démarches</strong></td><td>Prendre un rendez-vous chez le médecin, remplir un dossier</td></tr>
      </table>
      <h4>Communiquer avec le monde entier</h4>
      <p>Autrefois, une lettre mettait des jours ou des semaines pour aller sur un autre continent. Aujourd'hui, un message arrive en moins d'une seconde ou presque. Les lieux éloignés semblent plus proches.</p>
      <div class="exemple">Une famille vit à Lyon et une grand-mère vit à La Réunion, à environ 9 000 km. Elles se parlent en vidéo. Il faut seulement penser au <strong>décalage horaire</strong> : quand il est midi à Lyon en hiver, il est 15 heures à La Réunion.</div>
      <h4>Des usages différents selon les personnes</h4>
      <ul>
        <li><strong>L'âge</strong> : un enfant joue ou apprend, un adulte travaille ou fait des démarches, et certaines personnes âgées l'utilisent peu.</li>
        <li><strong>Le lieu</strong> : dans beaucoup de pays d'Afrique, on va surtout sur Internet avec un téléphone. On s'en sert aussi pour envoyer de l'argent.</li>
        <li><strong>Le métier</strong> : une agricultrice regarde la météo et le prix du blé, un médecin donne une consultation à distance.</li>
      </ul>
      <h4>Faire l'enquête dans la classe</h4>
      <div class="exemple"><strong>Méthode.</strong> 1. Choisis une question : « Pour quoi as-tu utilisé Internet cette semaine ? » 2. Prépare une liste d'usages. 3. Compte les réponses. 4. Présente-les dans un tableau. 5. Écris une phrase de conclusion.</div>
      <h4>Rester prudent</h4>
      <ul>
        <li>Ne donne pas ton nom, ton adresse, ton école ou tes mots de passe.</li>
        <li>Vérifie une information avant de la croire : qui l'a écrite ? quand ?</li>
        <li>Limite ton temps d'écran et parle à un adulte si quelque chose te gêne.</li>
      </ul>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Internet n'est pas le <strong>Web</strong>. Internet est le réseau. Le Web est l'ensemble des sites que l'on visite grâce à ce réseau.</li>
        <li>Le wifi n'est pas Internet : c'est une liaison sans fil entre ton appareil et la box.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Définir Internet et réseau.</li>
        <li>Citer et classer plusieurs usages d'Internet.</li>
        <li>Montrer que les usages changent selon les personnes et les lieux.</li>
      </ul>`},
    {id: "reseau-internet", title: "Les câbles et les satellites d'Internet", content: `
      <h4>Internet n'est pas dans les nuages</h4>
      <p>On dit parfois que nos photos sont « dans le nuage ». En réalité, Internet repose sur des objets bien réels : des câbles, des antennes, des satellites et de grands bâtiments remplis d'ordinateurs, les <strong>centres de données</strong>.</p>
      <h4>Le trajet d'un message</h4>
      <div class="exemple">Tu envoies une photo de Paris à New York.<br>1. Elle part de ton appareil par wifi jusqu'à la box, ou par une antenne de téléphone.<br>2. Elle suit des câbles sous terre jusqu'à la côte.<br>3. Elle traverse l'océan Atlantique dans un câble sous-marin.<br>4. Elle arrive sur la côte américaine, puis suit d'autres câbles.<br>5. Elle s'affiche sur l'appareil de ton amie. Tout cela prend très peu de temps.</div>
      <h4>Les câbles</h4>
      <ul>
        <li>Les <strong>câbles terrestres</strong>, ou câbles continentaux, traversent les continents, souvent sous le sol, le long des routes et des voies ferrées.</li>
        <li>Les <strong>câbles sous-marins</strong> sont posés au fond des mers par des navires spéciaux, les câbliers. Ils relient entre elles les aires régionales du monde et les îles.</li>
      </ul>
      <p>Ces câbles contiennent des <strong>fibres optiques</strong>. Ce sont des fils de verre très fins dans lesquels l'information voyage sous forme de lumière. Il existe des centaines de câbles sous-marins. Presque toutes les communications entre continents passent par eux.</p>
      <h4>Les satellites</h4>
      <div class="regle">Un <strong>satellite</strong> de communication est un appareil qui tourne autour de la Terre et transmet des signaux.</div>
      <p>Les satellites sont utiles là où les câbles n'arrivent pas : déserts, montagnes, petites îles, bateaux, avions. Ils servent aussi quand une catastrophe détruit le réseau.</p>
      <table><tr><th></th><th>Câble</th><th>Satellite</th></tr>
        <tr><td>Où ?</td><td>Sous la mer ou sous la terre</td><td>Dans l'espace</td></tr>
        <tr><td>Point fort</td><td>Transporte d'énormes quantités d'informations</td><td>Atteint des lieux isolés</td></tr>
        <tr><td>Point faible</td><td>Peut être abîmé par une ancre, un filet ou un séisme</td><td>Transporte moins d'informations, coûte souvent plus cher</td></tr>
      </table>
      <h4>Où sont concentrés les câbles sous-marins ?</h4>
      <ul>
        <li>Dans l'<strong>Atlantique Nord</strong>, entre l'Europe et l'Amérique du Nord.</li>
        <li>Dans le <strong>Pacifique</strong>, entre l'Amérique du Nord et l'Asie de l'Est.</li>
        <li>Entre l'<strong>Europe et l'Asie</strong>, par la Méditerranée, la mer Rouge et l'océan Indien.</li>
        <li>Autour de l'<strong>Asie du Sud-Est</strong>, près de Singapour.</li>
      </ul>
      <p>En France, <strong>Marseille</strong> est un grand point d'arrivée de câbles venus d'Afrique et d'Asie.</p>
      <h4>Des régions plus ou moins bien reliées</h4>
      <p>L'<strong>Europe</strong>, l'Amérique du Nord et l'Asie de l'Est sont très bien reliées. Plusieurs pays d'<strong>Afrique subsaharienne</strong> et de petites îles d'<strong>Océanie</strong> ont peu de câbles. Si un seul câble relie une île et qu'il casse, toute l'île peut être coupée du réseau. C'est arrivé aux îles Tonga en 2022, après l'éruption d'un volcan.</p>
      <h4>Piège fréquent</h4>
      <p>On croit souvent qu'Internet passe surtout par les satellites. C'est faux : entre les continents, il passe surtout par les câbles sous-marins.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Expliquer le rôle des câbles terrestres, des câbles sous-marins et des satellites.</li>
        <li>Lire une carte des câbles et repérer les principales concentrations.</li>
        <li>Nommer une aire régionale très bien reliée et une aire faiblement reliée.</li>
      </ul>`},
    {id: "inegalites-internet", title: "L'inégal accès à Internet", content: `
      <h4>Tout le monde n'est pas connecté</h4>
      <p>En 2026, environ <strong>3 personnes sur 4</strong> utilisent Internet dans le monde, soit un peu plus de 6 milliards de personnes. Environ 2 milliards de personnes ne l'utilisent pas.</p>
      <div class="regle">La <strong>fracture numérique</strong> est l'inégalité entre les personnes qui ont accès à Internet, et savent s'en servir, et les autres.</div>
      <h4>À l'échelle du monde</h4>
      <p>Le <strong>taux d'accès</strong> indique combien d'habitants sur 100 utilisent Internet.</p>
      <table><tr><th>Région du monde</th><th>Habitants sur 100 qui utilisent Internet (2026, environ)</th></tr>
        <tr><td>Europe, Amérique</td><td>Environ 90</td></tr>
        <tr><td>Asie et Pacifique</td><td>80</td></tr>
        <tr><td>États arabes</td><td>74</td></tr>
        <tr><td>Afrique</td><td>42</td></tr>
      </table>
      <p>Ces groupes de pays sont ceux d'une organisation des Nations unies. L'écart dépend beaucoup de la richesse : environ 93 habitants sur 100 sont connectés dans les pays riches, contre 32 sur 100 dans les pays les plus pauvres.</p>
      <p>Une carte du taux d'accès donne un chiffre <strong>par pays</strong>. Au Danemark ou en Corée du Sud, presque tout le monde utilise Internet. Le Tchad et le Burundi, en Afrique subsaharienne, sont parmi les pays les moins connectés.</p>
      <h4>Pourquoi ces inégalités ?</h4>
      <ul>
        <li><strong>Le manque de réseau</strong> : pas de câble ni d'antenne à proximité.</li>
        <li><strong>Le prix</strong> : l'appareil et l'abonnement coûtent trop cher.</li>
        <li><strong>L'électricité</strong> : sans elle, on ne peut pas recharger un téléphone.</li>
        <li><strong>L'apprentissage</strong> : il faut savoir lire et utiliser un appareil.</li>
      </ul>
      <h4>À l'échelle de la France</h4>
      <p>La <strong>5G</strong> est un réseau de téléphone mobile rapide, lancé en France à la fin de l'année 2020. Il fonctionne grâce à des antennes. Sur une carte de son déploiement, on remarque :</p>
      <ul>
        <li>les <strong>grandes villes</strong> et leurs banlieues ont beaucoup d'antennes et ont été équipées tôt ;</li>
        <li>les <strong>campagnes peu peuplées</strong> et les <strong>montagnes</strong> en ont moins, et le réseau y est souvent moins rapide ;</li>
        <li>en <strong>outre-mer</strong>, l'équipement est différent selon les territoires : une grande partie de la Guyane, couverte de forêt, est mal reliée.</li>
      </ul>
      <p>Les entreprises installent d'abord des antennes là où il y a beaucoup de clients. L'État leur impose aussi d'équiper des zones rurales. La carte change chaque année : regarde toujours sa date.</p>
      <h4>Lire une carte du taux d'accès</h4>
      <div class="exemple"><strong>Méthode.</strong> 1. Lis le titre et la date. 2. Observe la légende : en général, une couleur foncée veut dire un taux élevé. 3. Trouve une région très connectée, puis une région peu connectée. 4. Écris : « En Europe, le taux d'accès est élevé. En Afrique subsaharienne, il est plus faible. »</div>
      <h4>Les conséquences</h4>
      <p>Sans Internet, il est plus difficile de faire ses devoirs, de chercher un emploi, de prendre un rendez-vous ou de remplir des papiers. Pour aider, on ouvre des lieux où des personnes prêtent des ordinateurs et expliquent comment s'en servir.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Une moyenne cache des différences : dans un pays peu connecté, les grandes villes le sont souvent mieux.</li>
        <li>Avoir du réseau ne suffit pas : il faut aussi un appareil et savoir l'utiliser.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Décrire les inégalités d'accès à Internet dans le monde à partir d'une carte.</li>
        <li>Décrire les différences d'accès en France avec la carte de la 5G.</li>
        <li>Donner des raisons de ces inégalités.</li>
      </ul>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["planisphere-aires","pratiques-alimentaires"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["nourriture-riches-pauvres","production-aliments"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["inegalites-monde","acces-eau","sante-education"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["deplacements-quotidiens","transports-distances"]},
    {"id":"p5","label":"Période 5","dates":"Mai–Juin","themeIds":["usages-internet","reseau-internet","inegalites-internet"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["planisphere-aires","pratiques-alimentaires","nourriture-riches-pauvres","production-aliments","inegalites-monde","acces-eau","sante-education","deplacements-quotidiens","transports-distances","usages-internet","reseau-internet","inegalites-internet"]}
  ]
};
