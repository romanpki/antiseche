// Géographie 6e (programme cycle 3 de 2015 modifié en 2020, en vigueur en 6e en 2026-2027)
COURS["geo-6e"] = {
  label: "Géographie 6e",
  shortLabel: "Géographie",
  icon: "🌍",
  level: "6e",
  color: "geo",
  cardClass: "geo",
  themeClass: "geo-theme",
  badgeClass: "badge-cm2-g",
  desc: "Habiter une métropole, un espace de faible densité, les littoraux, le monde",
  themes: [
    {id: "reperes-monde", title: "Se repérer sur la Terre : continents, océans, repères", content: `
      <h4>Habiter : la notion clé de l'année</h4>
      <p>Tout le programme de géographie de 6e s'appelle « <strong>Habiter le monde</strong> ». <strong>Habiter</strong>, ce n'est pas seulement avoir un logement : c'est l'ensemble des façons dont les humains <strong>occupent, aménagent et pratiquent</strong> un lieu (se loger, travailler, se déplacer, se divertir, faire ses courses...). Le géographe se demande : qui habite ici ? comment ? avec quels avantages et quelles contraintes ?</p>
      <h4>Les continents et les océans</h4>
      <ul>
        <li>Les terres émergées couvrent environ 29 % de la surface de la Terre, les océans environ 71 %.</li>
        <li><strong>Six continents</strong> (dans la façon de compter habituelle en France) : Afrique, Amérique, Antarctique, Asie, Europe, Océanie. On distingue souvent l'Amérique du Nord et l'Amérique du Sud.</li>
        <li><strong>Cinq océans</strong> : Pacifique (le plus grand), Atlantique, Indien, Arctique, Austral.</li>
      </ul>
      <h4>Les lignes imaginaires</h4>
      <ul>
        <li>L'<strong>équateur</strong> partage la Terre en deux <strong>hémisphères</strong> : Nord et Sud. C'est la latitude 0°.</li>
        <li>Les <strong>tropiques</strong> (du Cancer au nord, du Capricorne au sud) et les <strong>cercles polaires</strong> délimitent les grandes zones climatiques : zone chaude (entre les tropiques), zones tempérées, zones froides (au-delà des cercles polaires).</li>
        <li>Le <strong>méridien de Greenwich</strong> (passant près de Londres) est le méridien 0° : il sépare l'hémisphère Ouest de l'hémisphère Est.</li>
        <li>Les <strong>parallèles</strong> donnent la <strong>latitude</strong> (de 0° à 90° Nord ou Sud) ; les <strong>méridiens</strong> donnent la <strong>longitude</strong> (de 0° à 180° Est ou Ouest). Ensemble, ce sont les <strong>coordonnées géographiques</strong>. Paris : environ 49° N et 2° E.</li>
      </ul>
      <h4>Lire une carte</h4>
      <ul>
        <li>Une carte a toujours un <strong>titre</strong>, une <strong>légende</strong> (qui explique les couleurs et les symboles), une <strong>échelle</strong> et une <strong>orientation</strong> (la flèche du Nord).</li>
        <li>L'échelle indique le rapport entre une distance sur la carte et la distance réelle : « 1 cm = 10 km ». Une carte à <strong>grande échelle</strong> montre un petit espace avec beaucoup de détails (un quartier) ; une carte à <strong>petite échelle</strong> montre un grand espace (le monde).</li>
        <li>Un <strong>planisphère</strong> représente toute la Terre à plat. Comme la Terre est ronde, il la <strong>déforme</strong> toujours un peu : sur la projection de Mercator, très utilisée, le Groenland paraît aussi grand que l'Afrique alors qu'il est environ 14 fois plus petit.</li>
        <li>Les points cardinaux : Nord, Sud, Est, Ouest (et intermédiaires : Nord-Est, Sud-Ouest...).</li>
      </ul>
      <h4>Les outils du géographe</h4>
      <p>Cartes, photographies (au sol, aériennes obliques, verticales), <strong>images satellites</strong>, croquis, schémas, graphiques et statistiques, et aujourd'hui les globes virtuels (comme Géoportail). Un <strong>paysage</strong> est ce que l'on voit d'un lieu : on le décrit en distinguant les plans (premier plan, second plan, arrière-plan) et les éléments naturels et humains.</p>
      <h4>Situer la France</h4>
      <p>La France métropolitaine est en <strong>Europe de l'Ouest</strong>, dans l'hémisphère Nord, en zone tempérée, bordée par la Manche, l'océan Atlantique et la mer Méditerranée. Elle possède aussi des territoires ultramarins sur plusieurs océans (Guadeloupe, Martinique, Guyane, La Réunion, Mayotte, Nouvelle-Calédonie, Polynésie française...).</p>
      <h4>À retenir pour le contrôle</h4>
      <ul>
        <li>Savoir placer sur un planisphère les continents, les océans, l'équateur, les tropiques, le méridien de Greenwich.</li>
        <li>Piège : grande échelle = petit espace détaillé ; petite échelle = grand espace peu détaillé.</li>
        <li>Piège : la latitude se mesure par rapport à l'équateur (Nord/Sud), la longitude par rapport à Greenwich (Est/Ouest).</li>
      </ul>
    `},
    {id: "metropoles", title: "Les métropoles et leurs habitants", content: `
      <h4>Un monde de plus en plus urbain</h4>
      <p>Depuis 2007-2008, <strong>plus de la moitié de l'humanité vit en ville</strong>. Cette part continue d'augmenter, surtout en Asie et en Afrique, à cause de la croissance de la population et de l'<strong>exode rural</strong> (départ des habitants des campagnes vers les villes). On parle d'<strong>urbanisation</strong>.</p>
      <h4>Qu'est-ce qu'une métropole ?</h4>
      <ul>
        <li>Une <strong>métropole</strong> est une grande ville qui <strong>concentre</strong> beaucoup d'habitants, d'activités, de richesses et surtout des <strong>fonctions de commandement</strong> (sièges d'entreprises, gouvernement, banques, universités, grands musées...). Elle <strong>rayonne</strong> sur une région, un pays, ou le monde entier.</li>
        <li>Les plus puissantes sont des <strong>métropoles mondiales</strong> : New York, Londres, Tokyo, Paris.</li>
        <li>Une <strong>mégapole</strong> (ou mégacité) est une ville de plus de 10 millions d'habitants. Parmi les plus peuplées : Tokyo, Jakarta, Delhi, Shanghai, Dacca, Mumbai, São Paulo, Mexico, Le Caire, Lagos (les classements changent selon la façon de compter).</li>
        <li>Une <strong>agglomération</strong> est l'ensemble formé par une ville-centre et ses banlieues.</li>
      </ul>
      <h4>L'organisation d'une métropole</h4>
      <ul>
        <li>Le <strong>centre-ville</strong> (ou centre historique) : monuments, commerces, sièges du pouvoir. Dans beaucoup de métropoles, un <strong>quartier d'affaires</strong> (en anglais CBD) concentre des gratte-ciel de bureaux : La Défense à Paris, Manhattan à New York.</li>
        <li>Les <strong>banlieues</strong> : communes autour du centre, avec des grands ensembles, des quartiers pavillonnaires, des zones industrielles et commerciales.</li>
        <li>L'espace <strong>périurbain</strong> : des communes à la campagne où s'installent des habitants qui travaillent en ville (maisons individuelles avec jardin).</li>
        <li>L'<strong>étalement urbain</strong> est l'extension de la ville sur les espaces agricoles et naturels qui l'entourent.</li>
      </ul>
      <h4>Habiter une métropole au quotidien</h4>
      <ul>
        <li>Les habitants font des <strong>mobilités</strong> quotidiennes : les <strong>migrations pendulaires</strong> sont les trajets aller-retour entre domicile et travail. Embouteillages et transports en commun saturés aux heures de pointe.</li>
        <li>Les métropoles offrent emplois, services (hôpitaux, universités), loisirs et culture.</li>
        <li>Mais elles posent des problèmes : logement cher, pollution, bruit, longs trajets, <strong>inégalités</strong> entre quartiers.</li>
      </ul>
      <h4>Comparer deux métropoles</h4>
      <p><strong>Paris</strong> (pays développé) : une agglomération d'environ 11 millions d'habitants, métropole mondiale, réseau dense de métro et de RER, prix des logements élevés qui repoussent de nombreuses familles en banlieue et dans le périurbain.</p>
      <p><strong>Lagos</strong> (Nigeria) ou <strong>Mumbai</strong> (Inde), dans des pays émergents ou en développement : croissance très rapide de la population, quartiers d'affaires modernes à côté de très grands <strong>bidonvilles</strong> (quartiers informels, construits sans autorisation, avec des logements précaires, souvent sans eau courante ni égouts). Dharavi, à Mumbai, est un des plus grands bidonvilles d'Asie, mais c'est aussi un lieu de très nombreuses activités artisanales. Les transports sont saturés et l'économie informelle (petits métiers non déclarés) fait vivre beaucoup d'habitants.</p>
      <p>Dans tous les cas, on retrouve des <strong>contrastes</strong> forts entre quartiers riches et quartiers pauvres : on parle de <strong>ségrégation</strong> spatiale quand les groupes sociaux vivent séparés.</p>
      <h4>À retenir pour le contrôle</h4>
      <ul>
        <li>Vocabulaire : métropole, mégapole, agglomération, centre, banlieue, périurbain, étalement urbain, migration pendulaire, bidonville, quartier d'affaires.</li>
        <li>Savoir décrire une photographie de métropole et réaliser un croquis simple (centre, banlieue, axes de transport).</li>
        <li>Piège : métropole et mégapole ne sont pas synonymes : une métropole se définit par son pouvoir et son rayonnement, une mégapole par sa taille.</li>
      </ul>
    `},
    {id: "ville-demain", title: "La ville de demain", content: `
      <h4>Pourquoi penser la ville de demain ?</h4>
      <p>Les villes grandissent vite et consomment beaucoup d'énergie, d'eau et d'espace. Elles produisent une grande partie des gaz à effet de serre et des déchets. Il faut donc imaginer des villes plus agréables à vivre et plus respectueuses de l'environnement : c'est l'objectif de la <strong>ville durable</strong>.</p>
      <h4>Le développement durable</h4>
      <p>Le <strong>développement durable</strong> cherche à répondre aux besoins des habitants d'aujourd'hui sans empêcher les générations futures de répondre aux leurs. Il repose sur <strong>trois piliers</strong> :</p>
      <ul>
        <li><strong>environnemental</strong> : protéger la nature, réduire la pollution et les gaz à effet de serre ;</li>
        <li><strong>social</strong> : offrir à tous un logement, des services, de la sécurité, réduire les inégalités ;</li>
        <li><strong>économique</strong> : créer des emplois et des richesses.</li>
      </ul>
      <h4>Les solutions de la ville durable</h4>
      <ul>
        <li><strong>Se déplacer autrement</strong> : développer les transports en commun (métro, tramway, bus électriques), les pistes cyclables, les zones piétonnes, le covoiturage ; limiter la voiture en centre-ville.</li>
        <li><strong>Construire autrement</strong> : des bâtiments bien isolés, qui produisent leur propre énergie (panneaux solaires), avec des matériaux écologiques (bois). On construit les <strong>écoquartiers</strong>, comme le quartier <strong>Vauban à Fribourg-en-Brisgau</strong> (Allemagne), souvent cité en exemple, ou des écoquartiers en France (Lyon Confluence, Bordeaux Ginko...).</li>
        <li><strong>Limiter l'étalement urbain</strong> : construire sur d'anciennes friches plutôt que sur les champs, rendre la ville plus dense mais agréable.</li>
        <li><strong>Végétaliser</strong> : parcs, toits et murs végétalisés, arbres. Ils rafraîchissent la ville en été et luttent contre les <strong>îlots de chaleur</strong> (zones bétonnées où il fait beaucoup plus chaud qu'à la campagne). C'est aussi une façon de s'adapter au <strong>changement climatique</strong>.</li>
        <li><strong>Gérer les ressources</strong> : tri et recyclage des déchets, compost, récupération de l'eau de pluie, réseaux de chaleur.</li>
        <li><strong>La ville connectée</strong> (« smart city ») : capteurs et numérique pour régler la circulation, l'éclairage, la consommation d'énergie.</li>
        <li><strong>Vivre ensemble</strong> : mélanger les logements sociaux et les autres, jardins partagés, services de proximité. On parle parfois de la « ville du quart d'heure », où l'on trouve l'essentiel à moins de 15 minutes à pied ou à vélo.</li>
      </ul>
      <h4>Les acteurs</h4>
      <p>La ville de demain se construit avec plusieurs <strong>acteurs</strong> : les élus (le maire, la métropole), les urbanistes et architectes, les entreprises, les associations et les <strong>habitants</strong>, qui peuvent être consultés lors de réunions publiques.</p>
      <h4>Les limites et les débats</h4>
      <ul>
        <li>Les écoquartiers coûtent cher et les logements y sont parfois réservés aux plus riches.</li>
        <li>Certaines villes nouvelles « vitrines » (comme Masdar aux Émirats arabes unis) sont restées en partie vides.</li>
        <li>Dans les pays pauvres, la priorité est souvent d'abord d'apporter l'eau, l'électricité et des logements dignes aux habitants des bidonvilles.</li>
      </ul>
      <h4>À retenir pour le contrôle</h4>
      <ul>
        <li>Vocabulaire : ville durable, développement durable, écoquartier, mobilité douce, îlot de chaleur, végétalisation, acteur.</li>
        <li>Savoir donner au moins trois aménagements concrets de la ville durable et dire à quel pilier ils correspondent.</li>
        <li>On peut te demander d'imaginer ou de décrire ta « ville idéale » en justifiant tes choix.</li>
      </ul>
    `},
    {id: "faible-densite-contraintes", title: "Habiter un espace de faible densité à fortes contraintes ou de grande biodiversité", content: `
      <h4>La densité de population</h4>
      <p>La <strong>densité de population</strong> est le nombre moyen d'habitants par kilomètre carré (hab./km²). Elle se calcule ainsi : <strong>nombre d'habitants divisé par la superficie</strong>. Exemple : la France a environ 66 millions d'habitants en métropole sur environ 550 000 km², soit environ 120 hab./km². Un espace de <strong>faible densité</strong> compte peu d'habitants pour une grande surface (souvent moins de 10 hab./km²) : on parle aussi d'espace peu peuplé ou de « vide » humain.</p>
      <h4>Des espaces à fortes contraintes naturelles</h4>
      <p>Une <strong>contrainte naturelle</strong> est un élément du milieu qui rend la vie humaine difficile. Les grands espaces peu peuplés sont souvent :</p>
      <ul>
        <li>les <strong>déserts chauds</strong> (Sahara, désert d'Arabie) : manque d'eau (aridité), chaleur extrême le jour ;</li>
        <li>les <strong>déserts froids</strong> et régions polaires (Grand Nord canadien, Groenland, Sibérie) : froid intense, nuit polaire, sol gelé (pergélisol) ;</li>
        <li>les <strong>hautes montagnes</strong> (Himalaya, Andes, Alpes) : pentes, altitude, froid, isolement ;</li>
        <li>les <strong>forêts équatoriales</strong> (Amazonie, bassin du Congo) : chaleur humide, végétation très dense, difficulté à circuler.</li>
      </ul>
      <h4>Comment les sociétés s'adaptent</h4>
      <ul>
        <li>Dans le <strong>Sahara</strong>, les populations vivent dans les <strong>oasis</strong>, autour d'un point d'eau (source, puits, nappe souterraine), où l'on cultive le palmier-dattier qui protège d'autres cultures à son ombre. Des peuples comme les <strong>Touaregs</strong> ont longtemps pratiqué le <strong>nomadisme</strong> avec des troupeaux et des caravanes. Aujourd'hui, beaucoup se sont sédentarisés ; on exploite aussi le pétrole, le gaz et on développe le tourisme.</li>
        <li>Dans le <strong>Grand Nord</strong>, les <strong>Inuits</strong> vivaient de la chasse (phoque, caribou) et de la pêche. Aujourd'hui, ils vivent dans des villages modernes, avec motoneiges et avions pour le ravitaillement, mais leur mode de vie est menacé par le réchauffement climatique (fonte de la banquise).</li>
        <li>En <strong>montagne</strong>, on construit des terrasses sur les pentes, on pratique l'élevage avec transhumance, on aménage des stations de ski et des tunnels.</li>
      </ul>
      <h4>Des espaces de grande biodiversité</h4>
      <p>La <strong>biodiversité</strong> est la diversité des êtres vivants (plantes, animaux, micro-organismes). La <strong>forêt amazonienne</strong>, la plus grande forêt tropicale du monde (principalement au Brésil), abrite une part énorme des espèces de la planète. Elle est habitée depuis longtemps par des <strong>peuples autochtones</strong> (Amérindiens) qui vivent de la chasse, de la pêche, de la cueillette et de petites cultures sur brûlis, en respectant la forêt.</p>
      <h4>Des espaces convoités et menacés</h4>
      <ul>
        <li>La forêt amazonienne subit la <strong>déforestation</strong> : pour l'élevage bovin, la culture du soja, l'exploitation du bois et des mines (or), la construction de routes et de barrages.</li>
        <li>Cela menace la biodiversité, les peuples autochtones et le climat (la forêt stocke du carbone).</li>
        <li>Pour la protéger, on crée des <strong>parcs nationaux</strong> et des <strong>réserves</strong>, des territoires protégés réservés aux peuples autochtones, et on surveille la forêt par satellite. En France, la Guyane possède le Parc amazonien de Guyane.</li>
      </ul>
      <h4>À retenir pour le contrôle</h4>
      <ul>
        <li>Savoir calculer une densité et citer des exemples d'espaces de faible densité sur un planisphère.</li>
        <li>Vocabulaire : densité, contrainte naturelle, aridité, oasis, nomade, biodiversité, déforestation, peuple autochtone, aire protégée.</li>
        <li>Piège : faible densité ne veut pas dire « vide » ni « inutile » : ces espaces sont habités, exploités et souvent convoités.</li>
      </ul>
    `},
    {id: "faible-densite-agricole", title: "Habiter un espace de faible densité à vocation agricole", content: `
      <h4>Des campagnes peu peuplées</h4>
      <p>Beaucoup d'espaces de faible densité sont des <strong>espaces ruraux</strong> (des campagnes) consacrés à l'<strong>agriculture</strong>. Leur densité est faible car les exploitations sont grandes et l'agriculture, très <strong>mécanisée</strong>, emploie peu de monde.</p>
      <h4>Exemple 1 : les grandes plaines des États-Unis</h4>
      <ul>
        <li>Dans le centre des États-Unis (la <strong>Corn Belt</strong>, « ceinture du maïs », et les Grandes Plaines), les exploitations sont immenses (souvent plusieurs centaines d'hectares).</li>
        <li>Les champs sont <strong>géométriques</strong> (en damier), parfois irrigués par de grands pivots qui dessinent des cercles verts vus du ciel.</li>
        <li>L'agriculture est <strong>intensive</strong> : elle utilise beaucoup de machines (tracteurs, moissonneuses guidées par GPS), d'engrais, de pesticides, de semences sélectionnées, pour obtenir de forts rendements.</li>
        <li>C'est une <strong>agriculture commerciale</strong> : la production (maïs, soja, blé, viande) est vendue sur le marché mondial.</li>
        <li>Les fermes sont isolées ; les habitants se rendent en voiture dans de petites villes pour les services.</li>
      </ul>
      <h4>Exemple 2 : une campagne française de grande culture</h4>
      <p>La <strong>Beauce</strong>, au sud-ouest de Paris, est surnommée le « grenier à blé de la France ». Grandes parcelles sans haies (paysage d'<strong>openfield</strong>), céréales, colza, betteraves, silos pour stocker les grains. Très peu d'agriculteurs, beaucoup de machines. Des éoliennes s'y installent aussi.</p>
      <h4>Exemple 3 : agriculture et élevage extensifs</h4>
      <p>Dans d'autres espaces, l'agriculture est <strong>extensive</strong> : de grands espaces, peu de travail et de moyens par hectare, des rendements plus faibles. Exemples : les ranchs d'élevage bovin de la <strong>Pampa</strong> argentine ou de l'<strong>Outback</strong> australien, l'élevage de moutons sur de vastes prairies. Dans certains pays pauvres (Sahel), une <strong>agriculture vivrière</strong> (pour nourrir sa famille) se pratique avec peu de moyens.</p>
      <h4>Les dynamiques de ces espaces</h4>
      <ul>
        <li><strong>Exode rural</strong> : pendant longtemps, beaucoup d'habitants sont partis en ville. Certains villages se vident et perdent leurs commerces et services (on parle parfois de « déserts médicaux »).</li>
        <li>Mais certaines campagnes <strong>regagnent des habitants</strong> : des <strong>néo-ruraux</strong> (citadins qui s'installent à la campagne), des retraités, des personnes qui télétravaillent.</li>
        <li>Les campagnes ont de <strong>nouvelles fonctions</strong> : tourisme vert (randonnée, gîtes), résidences secondaires, production d'énergie (éoliennes, panneaux solaires), protection de la nature.</li>
        <li>Les agriculteurs doivent faire face à des défis : pollution des sols et de l'eau par les engrais et les pesticides, épuisement des nappes d'eau à cause de l'irrigation, sécheresses liées au changement climatique. Certains se tournent vers l'<strong>agriculture biologique</strong> ou raisonnée.</li>
      </ul>
      <h4>Comparer les « Nords » et les « Suds »</h4>
      <p>Dans les pays riches (« Nords »), l'agriculture est très mécanisée et emploie peu de personnes (moins de 3 % des actifs en France). Dans beaucoup de pays pauvres (« Suds »), une grande partie de la population travaille encore la terre, souvent à la main, sur de petites parcelles : les campagnes y sont alors plus densément peuplées.</p>
      <h4>À retenir pour le contrôle</h4>
      <ul>
        <li>Vocabulaire : espace rural, agriculture intensive / extensive, agriculture commerciale / vivrière, mécanisation, rendement, irrigation, exode rural, néo-rural, openfield.</li>
        <li>Savoir décrire un paysage agricole sur une photographie (taille des parcelles, machines, habitat dispersé).</li>
        <li>Piège : intensive ne veut pas dire « grande surface » : l'agriculture intensive cherche à produire beaucoup sur chaque hectare.</li>
      </ul>
    `},
    {id: "littoral-portuaire", title: "Habiter un littoral industrialo-portuaire", content: `
      <h4>Les littoraux, des espaces très attractifs</h4>
      <p>Un <strong>littoral</strong> est une zone de contact entre la terre et la mer. Une très grande partie de l'humanité vit près des côtes : environ <strong>40 % de la population mondiale</strong> habite à moins de 100 km de la mer. Ce mouvement de concentration des hommes et des activités sur les côtes s'appelle la <strong>littoralisation</strong>. On distingue deux grands types de littoraux aménagés : <strong>industrialo-portuaires</strong> et <strong>touristiques</strong>.</p>
      <h4>Pourquoi des ports géants ?</h4>
      <ul>
        <li>Environ <strong>80 à 90 %</strong> des marchandises échangées dans le monde voyagent par la <strong>mer</strong>. C'est le moyen de transport le moins cher pour de gros volumes.</li>
        <li>Les marchandises voyagent dans des <strong>conteneurs</strong> (grandes boîtes métalliques standardisées) sur des <strong>porte-conteneurs</strong> géants (jusqu'à 400 m de long et plus de 20 000 conteneurs), ou dans des pétroliers et des vraquiers (minerais, céréales).</li>
        <li>La mondialisation a fait exploser le trafic : les ports deviennent immenses.</li>
      </ul>
      <h4>Organisation d'un littoral industrialo-portuaire</h4>
      <ul>
        <li>Des <strong>terminaux</strong> spécialisés (conteneurs, pétrole, vrac) avec grues géantes, quais et bassins profonds.</li>
        <li>Une <strong>ZIP</strong> (zone industrialo-portuaire) : des usines s'installent au bord de l'eau pour recevoir directement les matières premières importées (raffineries de pétrole, pétrochimie, sidérurgie, centrales électriques).</li>
        <li>Des entrepôts et plateformes logistiques.</li>
        <li>Des <strong>réseaux de transport</strong> vers l'intérieur des terres (autoroutes, voies ferrées, fleuves et canaux) qui relient le port à son <strong>arrière-pays</strong> (l'espace qu'il dessert, en anglais <em>hinterland</em>).</li>
        <li>Une ville portuaire avec ses habitants, qui travaillent au port ou dans les industries.</li>
      </ul>
      <h4>Exemples</h4>
      <ul>
        <li><strong>Shanghai</strong> (Chine) : premier port à conteneurs du monde. Les plus grands ports du monde sont aujourd'hui en <strong>Asie de l'Est</strong> (Chine, Singapour, Corée du Sud), « l'atelier du monde ».</li>
        <li><strong>Rotterdam</strong> (Pays-Bas) : premier port d'Europe, à l'embouchure du Rhin, au cœur de la <strong>Northern Range</strong> (la façade maritime de la mer du Nord, du Havre à Hambourg).</li>
        <li>En France : <strong>Haropa</strong>, qui réunit Le Havre, Rouen et Paris (premier ensemble portuaire français, environ 84 millions de tonnes en 2025), <strong>Marseille-Fos</strong> (premier port français de Méditerranée, environ 74 millions de tonnes), Dunkerque.</li>
      </ul>
      <h4>Les problèmes et les défis</h4>
      <ul>
        <li><strong>Pollution</strong> : rejets des usines, fumées des navires, risques de marées noires (naufrage de l'Erika en 1999 au large de la Bretagne).</li>
        <li><strong>Risques industriels</strong> : explosions ou incendies dans les usines chimiques.</li>
        <li><strong>Destruction de milieux naturels</strong> : marais et zones humides remblayés pour agrandir les ports.</li>
        <li>Les ports cherchent à devenir plus « verts » : électrification des quais, protection de zones naturelles, carburants moins polluants.</li>
        <li>Les ports se modernisent avec l'<strong>automatisation</strong> (grues et véhicules sans conducteur), ce qui réduit le nombre d'emplois.</li>
      </ul>
      <h4>À retenir pour le contrôle</h4>
      <ul>
        <li>Vocabulaire : littoral, littoralisation, port, conteneur, porte-conteneurs, terminal, ZIP, arrière-pays, mondialisation, façade maritime.</li>
        <li>Savoir réaliser ou compléter un croquis d'un littoral industrialo-portuaire (mer, terminaux, usines, axes de transport, ville).</li>
        <li>Savoir localiser Shanghai, Rotterdam, Le Havre et Marseille.</li>
      </ul>
    `},
    {id: "littoral-touristique", title: "Habiter un littoral touristique", content: `
      <h4>Le tourisme balnéaire</h4>
      <p>Le <strong>tourisme</strong> consiste à voyager hors de chez soi pour ses loisirs, au moins une nuit. Le tourisme <strong>balnéaire</strong> (de bord de mer, pour la plage et les bains de mer) est la première forme de tourisme dans le monde. Il s'est développé au XIXe siècle pour les riches (Biarritz, Nice, Deauville), puis est devenu un tourisme de masse au XXe siècle grâce aux congés payés (1936 en France), à l'automobile et à l'avion.</p>
      <h4>Les atouts d'un littoral touristique</h4>
      <ul>
        <li>Un climat ensoleillé et chaud, la mer, les plages de sable, parfois des récifs de corail.</li>
        <li>Des paysages, un patrimoine, une culture.</li>
        <li>Une bonne <strong>accessibilité</strong> : aéroports, autoroutes, TGV.</li>
      </ul>
      <h4>L'organisation d'un littoral touristique</h4>
      <ul>
        <li>Des <strong>stations balnéaires</strong> : hôtels, résidences, campings, restaurants, commerces, casinos le long d'une promenade en front de mer.</li>
        <li>Des ports de plaisance (marinas), des parcs de loisirs, des golfs.</li>
        <li>Une forte <strong>saisonnalité</strong> : la population peut être multipliée par 5 ou 10 en été, puis les stations sont presque vides l'hiver.</li>
      </ul>
      <h4>Exemples</h4>
      <ul>
        <li>La <strong>Côte d'Azur</strong> (Nice, Cannes, Saint-Tropez) : un des littoraux les plus touristiques du monde, très urbanisé.</li>
        <li>Le littoral du <strong>Languedoc</strong> (La Grande-Motte) : aménagé par l'État dans les années 1960 avec la création de stations nouvelles (« Mission Racine »).</li>
        <li><strong>Cancún</strong> (Mexique) : station créée de toutes pièces dans les années 1970 sur une côte presque vide, avec des hôtels géants alignés sur une bande de sable ; elle accueille des millions de touristes, surtout nord-américains.</li>
        <li>Les Baléares (Espagne), la Floride, la Thaïlande, les Maldives...</li>
      </ul>
      <h4>Les effets du tourisme</h4>
      <p><strong>Effets positifs</strong> : emplois (hôtellerie, restauration, commerces), revenus pour le pays et les communes, aménagements (routes, aéroports).</p>
      <p><strong>Effets négatifs</strong> :</p>
      <ul>
        <li><strong>bétonnisation</strong> (ou artificialisation) : constructions qui recouvrent le littoral et détruisent les dunes et les milieux naturels ;</li>
        <li>consommation d'eau très importante (piscines, golfs) parfois dans des régions sèches ;</li>
        <li>pollution, déchets, embouteillages, foule (on parle de <strong>surtourisme</strong>) ;</li>
        <li>emplois souvent saisonniers et mal payés ; hausse des prix des logements pour les habitants permanents ;</li>
        <li>dans certains pays pauvres, contrastes forts entre les hôtels de luxe et les quartiers des employés.</li>
      </ul>
      <h4>Des littoraux fragiles et menacés</h4>
      <ul>
        <li><strong>Érosion</strong> : le trait de côte recule (côte aquitaine, falaises normandes).</li>
        <li><strong>Montée du niveau de la mer</strong> à cause du changement climatique, et risque de <strong>submersion marine</strong> lors des tempêtes : en 2010, la tempête <strong>Xynthia</strong> a inondé des quartiers construits trop près de la mer en Vendée et en Charente-Maritime. La tempête a fait 47 morts en France.</li>
      </ul>
      <h4>Protéger le littoral</h4>
      <p>En France, le <strong>Conservatoire du littoral</strong> (créé en 1975) achète des terrains côtiers pour les protéger de la construction. La <strong>loi Littoral</strong> (1986) limite les constructions au bord de la mer (en principe interdites dans une bande de 100 m hors zones déjà urbanisées). On parle aussi de <strong>tourisme durable</strong>.</p>
      <h4>À retenir pour le contrôle</h4>
      <ul>
        <li>Vocabulaire : tourisme balnéaire, station balnéaire, saisonnalité, bétonnisation, érosion, submersion, aménagement, tourisme durable.</li>
        <li>Savoir comparer littoral industrialo-portuaire et littoral touristique (activités, paysages, problèmes).</li>
      </ul>
    `},
    {id: "repartition-population", title: "Le monde habité : répartition de la population et dynamiques", content: `
      <h4>Combien sommes-nous ?</h4>
      <p>La Terre compte environ <strong>8,2 milliards d'habitants</strong> (2025). La population mondiale a beaucoup augmenté en deux siècles : environ 1 milliard vers 1800, 2,5 milliards en 1950, 8 milliards en 2022. Selon les prévisions de l'ONU, elle devrait atteindre un maximum d'environ 10 milliards vers les années 2080, puis légèrement baisser.</p>
      <h4>Une répartition très inégale</h4>
      <p>Les habitants ne sont pas répartis de façon régulière : ils se concentrent dans certaines régions appelées <strong>foyers de peuplement</strong>, alors que d'autres régions sont presque vides.</p>
      <ul>
        <li><strong>Trois grands foyers</strong> : l'<strong>Asie de l'Est</strong> (Chine orientale, Japon, Corée), l'<strong>Asie du Sud</strong> (Inde, Pakistan, Bangladesh) et l'<strong>Europe</strong>. Les deux foyers asiatiques regroupent à eux seuls près de la moitié de l'humanité.</li>
        <li><strong>Foyers secondaires</strong> : le Nord-Est des États-Unis, l'Asie du Sud-Est (Indonésie, notamment l'île de Java), le golfe de Guinée (Nigeria), la vallée du Nil, la région des Grands Lacs africains, le Sud-Est du Brésil, le Mexique central.</li>
        <li>Les <strong>pays les plus peuplés</strong> : l'<strong>Inde</strong> (plus de 1,4 milliard, devenue le pays le plus peuplé en 2023), la <strong>Chine</strong> (environ 1,4 milliard), puis les États-Unis, l'Indonésie, le Pakistan, le Nigeria. La France compte environ 68 millions d'habitants.</li>
      </ul>
      <h4>Les vides humains</h4>
      <p>Les espaces très peu peuplés correspondent souvent à des milieux à <strong>fortes contraintes</strong> : déserts chauds (Sahara), déserts froids et régions polaires (Sibérie, Grand Nord canadien, Antarctique, qui n'a pas d'habitants permanents), hautes montagnes, forêts équatoriales (Amazonie).</p>
      <h4>Expliquer la répartition : une approche géo-historique</h4>
      <ul>
        <li><strong>Facteurs naturels</strong> : les humains se concentrent là où le climat est favorable (tempéré ou tropical humide), dans les plaines, les vallées et deltas de grands fleuves (Gange, Yangzi Jiang, Nil) et sur les littoraux.</li>
        <li><strong>Facteurs historiques</strong> : les grands foyers sont <strong>anciens</strong>. En Asie, la culture du <strong>riz</strong> (rizières irriguées) nourrit des populations nombreuses depuis des milliers d'années. En Europe, l'agriculture ancienne puis l'industrialisation au XIXe siècle ont concentré la population.</li>
        <li><strong>Facteurs économiques</strong> : aujourd'hui, les villes, les ports et les régions riches attirent les habitants (emplois).</li>
      </ul>
      <p>La nature n'explique donc pas tout : les sociétés peuvent aménager des milieux difficiles (Pays-Bas gagnés sur la mer, villes dans le désert comme Dubaï).</p>
      <h4>Des dynamiques différentes</h4>
      <ul>
        <li>La <strong>natalité</strong> (nombre de naissances) et la <strong>mortalité</strong> (nombre de décès) déterminent l'<strong>accroissement naturel</strong> : naissances moins décès.</li>
        <li>En <strong>Afrique subsaharienne</strong>, la natalité reste élevée et la population est très jeune : la population croît vite (le Nigeria pourrait compter plus de 300 millions d'habitants en 2050).</li>
        <li>En <strong>Europe</strong>, au <strong>Japon</strong> et désormais en <strong>Chine</strong>, la natalité est faible et la population <strong>vieillit</strong> ; dans plusieurs pays (Japon, Italie, Chine), elle diminue déjà.</li>
        <li>Les <strong>migrations</strong> (déplacements de population pour s'installer ailleurs) modifient aussi la répartition : exode rural, migrations internationales pour fuir la pauvreté, les guerres ou les catastrophes.</li>
      </ul>
      <h4>À retenir pour le contrôle</h4>
      <ul>
        <li>Savoir localiser sur un planisphère les trois grands foyers et les grands vides.</li>
        <li>Vocabulaire : foyer de peuplement, densité, vide humain, natalité, mortalité, accroissement naturel, vieillissement, migration.</li>
        <li>Piège : depuis 2023, ce n'est plus la Chine mais l'Inde qui est le pays le plus peuplé.</li>
      </ul>
    `},
    {id: "formes-occupation", title: "Le monde habité : la variété des formes d'occupation de l'espace", content: `
      <h4>Des façons très différentes d'habiter la Terre</h4>
      <p>Les humains n'occupent pas l'espace de la même façon partout. Selon le milieu, l'histoire, la richesse et la culture, on trouve des <strong>formes d'occupation</strong> très variées : de la ville géante au campement nomade. Ce thème permet de faire le bilan de toute l'année.</p>
      <h4>Les espaces urbains</h4>
      <ul>
        <li>Les <strong>métropoles</strong> et mégapoles : très fortes densités (plus de 20 000 hab./km² dans certains quartiers de Mumbai ou de Dacca), constructions en hauteur, réseaux de transport.</li>
        <li>Les <strong>mégalopoles</strong> : chaînes de grandes villes reliées entre elles sur des centaines de kilomètres, comme la <strong>Mégalopolis</strong> du Nord-Est des États-Unis (de Boston à Washington, avec New York) ou la mégalopole japonaise (de Tokyo à Osaka).</li>
        <li>Les villes moyennes et petites, qui structurent les régions.</li>
      </ul>
      <h4>Les espaces ruraux</h4>
      <ul>
        <li><strong>Campagnes très densément peuplées</strong> : dans les deltas et plaines d'Asie (delta du Gange au Bangladesh, vallée du Yangzi en Chine, île de Java), les <strong>rizières</strong> irriguées nourrissent beaucoup de monde sur de petites surfaces ; les villages sont nombreux et proches.</li>
        <li>La <strong>vallée du Nil</strong> en Égypte : presque toute la population vit sur une étroite bande fertile le long du fleuve, au milieu du désert. Un exemple frappant de contraste entre plein et vide.</li>
        <li><strong>Campagnes peu peuplées</strong> : les grandes exploitations mécanisées des plaines américaines ou de la Beauce, les ranchs de la Pampa.</li>
        <li>L'habitat rural peut être <strong>groupé</strong> (village) ou <strong>dispersé</strong> (fermes isolées).</li>
      </ul>
      <h4>Les espaces faiblement occupés</h4>
      <ul>
        <li>Les oasis des déserts, les villages de montagne, les villages inuits du Grand Nord, les villages amérindiens de la forêt amazonienne.</li>
        <li>Des sites ponctuels liés aux ressources : mines, puits de pétrole, bases scientifiques en Antarctique.</li>
        <li>Les modes de vie <strong>nomades</strong> existent encore (éleveurs du Sahel, de Mongolie), mais sont en recul.</li>
      </ul>
      <h4>Les espaces littoraux</h4>
      <p>Les côtes concentrent de plus en plus d'habitants et d'activités (littoralisation) : grands ports, villes côtières, stations touristiques. Beaucoup des plus grandes villes du monde sont sur un littoral ou un grand fleuve proche de la mer (Shanghai, Tokyo, New York, Mumbai, Lagos).</p>
      <h4>Comprendre ces différences</h4>
      <ul>
        <li>Le <strong>milieu</strong> offre des ressources et des contraintes, mais les sociétés s'y adaptent grâce à leurs techniques.</li>
        <li>L'<strong>histoire</strong> compte : les foyers anciens restent peuplés.</li>
        <li>Le <strong>niveau de développement</strong> influence la façon d'habiter : une ville d'un pays riche et une ville d'un pays pauvre n'ont pas les mêmes équipements.</li>
        <li>Le <strong>changement climatique</strong> et la croissance urbaine transforment rapidement ces formes d'occupation.</li>
      </ul>
      <h4>Bilan de l'année : habiter, c'est...</h4>
      <p>Se loger, travailler, se déplacer, se divertir, s'approvisionner, dans un espace qui offre des <strong>atouts</strong> et des <strong>contraintes</strong> et que les habitants <strong>aménagent</strong>. Partout, la question du <strong>développement durable</strong> se pose : comment bien vivre aujourd'hui sans abîmer l'avenir ?</p>
      <h4>À retenir pour le contrôle</h4>
      <ul>
        <li>Savoir classer des photographies de paysages (urbain, rural dense, rural peu dense, littoral, désert...) et justifier.</li>
        <li>Vocabulaire : mégalopole, habitat groupé / dispersé, rizière, vallée, delta, plein et vide, aménagement.</li>
        <li>Piège : ne pas confondre mégapole (une très grande ville) et mégalopole (un ensemble de villes reliées).</li>
      </ul>
    `}
  ],
  periods: [
    {"id":"p1","label":"Chapitre 1 : Se repérer, habiter une métropole","dates":"Sep–Oct","themeIds":["reperes-monde","metropoles"]},
    {"id":"p2","label":"Chapitre 2 : La ville de demain","dates":"Nov","themeIds":["ville-demain"]},
    {"id":"p3","label":"Chapitre 3 : Habiter un espace de faible densité","dates":"Déc–Fév","themeIds":["faible-densite-contraintes","faible-densite-agricole"]},
    {"id":"p4","label":"Chapitre 4 : Habiter les littoraux","dates":"Mar–Avr","themeIds":["littoral-portuaire","littoral-touristique"]},
    {"id":"p5","label":"Chapitre 5 : Le monde habité","dates":"Mai–Juin","themeIds":["repartition-population","formes-occupation"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["reperes-monde","metropoles","ville-demain","faible-densite-contraintes","faible-densite-agricole","littoral-portuaire","littoral-touristique","repartition-population","formes-occupation"]}
  ]
};
