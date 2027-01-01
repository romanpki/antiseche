// Géographie 5e (programme cycle 4 : BO spécial n°11 du 26 novembre 2015, modifié BO n°31 du 30 juillet 2020)
// Trois thèmes : la question démographique et l'inégal développement ; des ressources limitées, à gérer et à renouveler ;
// prévenir les risques, s'adapter au changement global.
COURS["geo-5e"] = {
  label: "Géographie 5e",
  shortLabel: "Géographie",
  icon: "🌍",
  level: "5e",
  color: "geo",
  cardClass: "geo",
  themeClass: "geo-theme",
  badgeClass: "badge-cm2-g",
  desc: "Population, développement, ressources et risques : le développement durable à l'échelle du monde",
  themes: [
    {id: "demographie", title: "La croissance démographique et ses effets", content: `
      <h4>Une population mondiale qui a explosé</h4>
      <p>La population mondiale était d'environ <strong>1 milliard</strong> d'habitants vers <strong>1800</strong>, <strong>2,5 milliards</strong> en <strong>1950</strong>. Elle a dépassé <strong>8 milliards</strong> en <strong>novembre 2022</strong> (selon l'ONU) et dépasse 8,2 milliards aujourd'hui. Selon les projections de l'ONU, elle devrait continuer à croître plus lentement et atteindre un maximum d'environ <strong>10 milliards</strong> dans la seconde moitié du XXIe siècle.</p>
      <h4>Le vocabulaire à maîtriser</h4>
      <ul>
        <li><strong>Taux de natalité</strong> : nombre de naissances pour 1 000 habitants en un an.</li>
        <li><strong>Taux de mortalité</strong> : nombre de décès pour 1 000 habitants en un an.</li>
        <li><strong>Accroissement naturel</strong> = naissances moins décès (ou taux de natalité moins taux de mortalité).</li>
        <li><strong>Indice de fécondité</strong> : nombre moyen d'enfants par femme. Il faut environ <strong>2,1</strong> enfants par femme pour que la population se renouvelle (seuil de renouvellement des générations). La moyenne mondiale est d'environ 2,2.</li>
        <li><strong>Espérance de vie</strong> : nombre moyen d'années qu'un nouveau-né peut espérer vivre (environ 73 ans dans le monde).</li>
      </ul>
      <h4>La transition démographique</h4>
      <p>C'est le passage d'un régime où natalité et mortalité sont toutes deux <strong>élevées</strong> à un régime où elles sont toutes deux <strong>faibles</strong>. D'abord la <strong>mortalité baisse</strong> (progrès de la médecine, de l'hygiène, de l'alimentation) alors que la natalité reste forte : la population augmente très vite. Puis la <strong>natalité baisse</strong> à son tour (scolarisation des filles, travail des femmes, urbanisation, contraception) : la croissance ralentit. L'Europe a fait sa transition aux XIXe et XXe siècles ; beaucoup de pays d'Afrique subsaharienne sont encore au milieu de la transition.</p>
      <h4>Des situations très différentes</h4>
      <ul>
        <li><strong>Asie</strong> : environ 60 % de l'humanité. L'<strong>Inde</strong> est devenue le pays le plus peuplé du monde en <strong>2023</strong> (plus de 1,4 milliard), devant la <strong>Chine</strong>, qui a mené de 1979 à 2015 la <strong>politique de l'enfant unique</strong> et dont la population diminue désormais.</li>
        <li><strong>Afrique subsaharienne</strong> : la croissance la plus rapide, population très <strong>jeune</strong>, fécondité élevée (environ 6 enfants par femme au Niger). Le <strong>Nigeria</strong> compte plus de 220 millions d'habitants.</li>
        <li><strong>Europe, Japon, Corée du Sud</strong> : fécondité faible, <strong>vieillissement</strong> de la population, parfois baisse du nombre d'habitants (Japon, Italie). En France, l'indice de fécondité est d'environ 1,6 à 1,7.</li>
      </ul>
      <h4>Les effets de la croissance démographique</h4>
      <ul>
        <li>Besoins accrus en <strong>nourriture</strong>, en <strong>eau</strong>, en <strong>énergie</strong>, en <strong>logements</strong>, en écoles, en emplois et en soins.</li>
        <li><strong>Urbanisation</strong> rapide : plus de la moitié de l'humanité vit en ville ; croissance des <strong>bidonvilles</strong> (habitat précaire) dans les pays pauvres.</li>
        <li>Pressions sur l'<strong>environnement</strong> (déforestation, pollution).</li>
        <li>Une population jeune est une chance (main-d'œuvre, dynamisme) si elle est formée et trouve des emplois ; sinon, chômage et migrations. Une population âgée pose la question du financement des retraites et de la dépendance.</li>
      </ul>
      <h4>Méthode et pièges</h4>
      <p>Savoir lire une <strong>pyramide des âges</strong> : base large = population jeune (forte natalité) ; base étroite et sommet large = population vieillissante. Piège : une forte croissance démographique ne vient pas d'une hausse des naissances mais surtout de la <strong>baisse de la mortalité</strong>. Ne pas confondre <strong>densité</strong> (habitants par km²) et nombre total d'habitants.</p>
    `},
    {id: "richesse-pauvrete", title: "Répartition de la richesse et de la pauvreté dans le monde", content: `
      <h4>Mesurer la richesse et le développement</h4>
      <ul>
        <li>Le <strong>PIB</strong> (produit intérieur brut) mesure la richesse produite par un pays en un an. Le <strong>PIB par habitant</strong> permet de comparer le niveau de richesse moyen.</li>
        <li>L'<strong>IDH</strong> (indice de développement humain), créé par l'ONU (PNUD) en 1990, va de <strong>0 à 1</strong>. Il combine trois critères : la <strong>santé</strong> (espérance de vie), l'<strong>éducation</strong> (durée de scolarisation) et le <strong>niveau de vie</strong> (revenu par habitant). La Suisse, la Norvège ou l'Islande dépassent 0,95 ; la France est autour de 0,92 ; certains pays d'Afrique subsaharienne (Soudan du Sud, Somalie, Niger, Tchad) sont autour de 0,4.</li>
        <li>Le <strong>développement</strong> est l'amélioration des conditions de vie d'une population (santé, éducation, revenus, accès aux services). Le <strong>développement durable</strong> cherche à répondre aux besoins d'aujourd'hui sans compromettre ceux des générations futures (définition du rapport Brundtland, 1987) ; il repose sur trois piliers : économique, social, environnemental.</li>
      </ul>
      <h4>Un monde très inégal</h4>
      <ul>
        <li>Les <strong>pays riches</strong> (Amérique du Nord, Europe de l'Ouest, Japon, Australie...) concentrent une grande part de la richesse mondiale.</li>
        <li>Les <strong>pays émergents</strong> (Chine, Inde, Brésil, Afrique du Sud...) connaissent une forte croissance économique, mais restent marqués par de fortes inégalités.</li>
        <li>Les <strong>pays les moins avancés</strong> (PMA), surtout en Afrique subsaharienne, ainsi qu'Haïti, l'Afghanistan ou le Yémen, cumulent pauvreté, faible accès à l'école et aux soins, instabilité politique ou guerres.</li>
      </ul>
      <p>On parlait autrefois de « Nord » riche et de « Sud » pauvre, mais cette opposition est trop simple : les situations sont très variées et changent.</p>
      <h4>La pauvreté</h4>
      <p>La Banque mondiale définit l'<strong>extrême pauvreté</strong> par un revenu inférieur à un seuil d'environ <strong>2 à 3 dollars par jour</strong> et par personne (le seuil a été relevé à 3 dollars en 2025). Environ <strong>700 à 800 millions</strong> de personnes vivent dans l'extrême pauvreté, majoritairement en <strong>Afrique subsaharienne</strong>. Ce nombre a fortement baissé depuis 1990, surtout grâce à la croissance de la Chine et de l'Inde.</p>
      <h4>Des inégalités à toutes les échelles</h4>
      <ul>
        <li><strong>Entre pays</strong> : par exemple, entre les États-Unis et le Mexique, ou entre l'Union européenne et l'Afrique.</li>
        <li><strong>À l'intérieur d'un pays</strong> : entre régions dynamiques et régions en retard, entre villes et campagnes.</li>
        <li><strong>À l'intérieur d'une ville</strong> : à Rio de Janeiro, Mumbai ou Le Cap, des quartiers aisés (parfois des quartiers fermés et sécurisés) côtoient des <strong>bidonvilles</strong> (favelas au Brésil).</li>
        <li>Même dans les pays riches existe de la pauvreté (en France, environ 14 à 15 % de la population vit sous le seuil de pauvreté monétaire).</li>
      </ul>
      <h4>Réduire les inégalités</h4>
      <p>L'ONU a fixé en 2015 les <strong>17 Objectifs de développement durable</strong> (ODD) à atteindre d'ici <strong>2030</strong>, dont « pas de pauvreté » et « faim zéro ». Les moyens : aide au développement, accès à l'éducation (surtout des filles), à la santé, au microcrédit, commerce équitable, action des ONG.</p>
      <p><strong>Pièges</strong> : un PIB élevé ne veut pas dire que tous les habitants sont riches (il faut regarder la répartition). Croissance (augmentation de la richesse) et développement (amélioration des conditions de vie) ne sont pas synonymes.</p>
    `},
    {id: "energie-eau", title: "L'énergie et l'eau : des ressources à ménager et à mieux utiliser", content: `
      <h4>Qu'est-ce qu'une ressource ?</h4>
      <p>Une <strong>ressource</strong> est un élément que les sociétés utilisent pour répondre à leurs besoins. Une ressource <strong>non renouvelable</strong> existe en quantité limitée et ne se renouvelle pas à l'échelle humaine : le pétrole, le charbon et le gaz ont mis des millions d'années à se former, et l'uranium ne se reforme pas. Une ressource <strong>renouvelable</strong> se reconstitue rapidement (soleil, vent, eau des rivières, biomasse) si on ne la surexploite pas.</p>
      <h4>L'énergie : des besoins croissants</h4>
      <ul>
        <li>Les <strong>énergies fossiles</strong> (<strong>pétrole</strong>, <strong>charbon</strong>, <strong>gaz naturel</strong>) fournissent encore environ <strong>80 %</strong> de l'énergie consommée dans le monde. Leur combustion rejette du <strong>CO<sub>2</sub></strong>, principal gaz à effet de serre responsable du réchauffement climatique.</li>
        <li>Les grands producteurs de pétrole sont les États-Unis, l'Arabie saoudite et la Russie ; la Chine est le premier consommateur d'énergie et le premier producteur et consommateur de charbon.</li>
        <li>Le <strong>nucléaire</strong> ne rejette presque pas de CO<sub>2</sub>, mais produit des déchets radioactifs et présente des risques d'accident. En France, il fournit environ deux tiers de l'électricité.</li>
        <li>Les <strong>énergies renouvelables</strong> (hydraulique, éolien, solaire, géothermie, biomasse) progressent vite, mais sont parfois intermittentes (pas de soleil la nuit, vent irrégulier).</li>
        <li>L'accès est <strong>inégal</strong> : environ <strong>700 millions</strong> de personnes n'ont pas l'électricité, surtout en Afrique subsaharienne, alors qu'un Américain consomme en moyenne bien plus d'énergie qu'un Africain.</li>
      </ul>
      <p>La <strong>transition énergétique</strong> consiste à passer des énergies fossiles à des énergies peu émettrices de CO<sub>2</sub>, et à faire des <strong>économies d'énergie</strong> (isolation des logements, transports en commun, sobriété).</p>
      <h4>L'eau : une ressource vitale et inégalement répartie</h4>
      <ul>
        <li>Environ <strong>97 %</strong> de l'eau de la planète est <strong>salée</strong>. L'eau douce ne représente qu'environ 3 %, et la plus grande partie est gelée (glaciers, calottes) ou souterraine.</li>
        <li>L'<strong>agriculture</strong> (irrigation) utilise environ <strong>70 %</strong> de l'eau prélevée dans le monde, l'industrie environ 20 %, les usages domestiques environ 10 %.</li>
        <li>Environ <strong>2 milliards</strong> de personnes n'ont pas accès à une eau potable gérée en toute sécurité. Le manque d'eau ou l'eau polluée provoque des maladies (choléra, diarrhées).</li>
        <li>Le <strong>stress hydrique</strong> désigne une situation où la demande en eau dépasse les ressources disponibles (Moyen-Orient, Afrique du Nord, Inde du Nord).</li>
        <li>L'eau peut provoquer des <strong>tensions</strong> entre pays qui partagent un fleuve : sur le <strong>Nil</strong>, le grand barrage de la Renaissance construit par l'<strong>Éthiopie</strong> inquiète l'Égypte et le Soudan, en aval.</li>
      </ul>
      <h4>Mieux gérer l'eau</h4>
      <p>Solutions : <strong>irrigation au goutte-à-goutte</strong>, réparation des fuites, recyclage des eaux usées, <strong>dessalement</strong> de l'eau de mer (coûteux en énergie, utilisé par exemple en Arabie saoudite ou en Israël), barrages et transferts d'eau, protection des nappes contre la pollution, et économies au quotidien.</p>
      <p><strong>Ce qu'on attend en contrôle</strong> : distinguer ressources renouvelables et non renouvelables, expliquer pourquoi l'accès à l'eau et à l'énergie est inégal, proposer des solutions de gestion durable avec un exemple localisé.</p>
    `},
    {id: "alimentation", title: "L'alimentation : comment nourrir une humanité en croissance ?", content: `
      <h4>Une production suffisante mais mal répartie</h4>
      <p>La production agricole mondiale a augmenté plus vite que la population depuis 1950 : il y a aujourd'hui assez de nourriture pour nourrir toute l'humanité. Pourtant, selon la FAO (Organisation des Nations unies pour l'alimentation et l'agriculture, siège à Rome), environ <strong>700 millions</strong> de personnes souffrent de la <strong>faim</strong> (sous-alimentation), surtout en Afrique subsaharienne et en Asie du Sud.</p>
      <h4>Le vocabulaire</h4>
      <ul>
        <li><strong>Sous-alimentation</strong> : on ne mange pas assez de calories (quantité insuffisante).</li>
        <li><strong>Malnutrition</strong> : alimentation mal équilibrée (manque de protéines, de vitamines...) ; elle comprend aussi la <strong>suralimentation</strong> qui entraîne l'<strong>obésité</strong>, en forte hausse dans le monde.</li>
        <li><strong>Sécurité alimentaire</strong> : situation où chacun a accès, en permanence, à une nourriture suffisante, saine et nutritive.</li>
        <li><strong>Famine</strong> : manque extrême de nourriture qui provoque de nombreux morts, souvent liée à une guerre ou à une catastrophe.</li>
      </ul>
      <h4>Les causes de la faim</h4>
      <ul>
        <li>La <strong>pauvreté</strong> : on ne peut pas acheter de la nourriture même quand elle existe.</li>
        <li>Les <strong>guerres</strong> et l'instabilité (Soudan, Yémen, Gaza, Sahel...).</li>
        <li>Les aléas <strong>climatiques</strong> (sécheresses, inondations), aggravés par le changement climatique.</li>
        <li>Le manque d'infrastructures (routes, stockage) et des pertes après récolte.</li>
        <li>Le <strong>gaspillage</strong> : environ un tiers de la nourriture produite est perdue ou gaspillée.</li>
      </ul>
      <h4>Deux grands types d'agriculture</h4>
      <ul>
        <li>L'<strong>agriculture vivrière</strong> : les paysans produisent d'abord pour nourrir leur famille, avec peu de moyens. Elle fait vivre des centaines de millions de petits paysans.</li>
        <li>L'<strong>agriculture productiviste</strong> (ou intensive, commerciale) : elle cherche les plus hauts rendements grâce aux machines, engrais, pesticides et à l'irrigation, et vend sur les marchés mondiaux (Brésil, États-Unis, France). Elle produit beaucoup mais pollue les sols et l'eau, réduit la biodiversité et consomme beaucoup d'énergie.</li>
      </ul>
      <h4>Les solutions pour nourrir 10 milliards d'humains</h4>
      <ul>
        <li><strong>Augmenter la production</strong> : la <strong>révolution verte</strong> (Inde et Asie, années 1960-1970 : semences sélectionnées, engrais, irrigation) a permis à l'Inde de devenir autosuffisante en céréales, mais avec des dégâts environnementaux.</li>
        <li><strong>Étendre les surfaces cultivées</strong> : cela entraîne souvent la <strong>déforestation</strong> (Amazonie pour le soja et l'élevage, Indonésie pour l'huile de palme) et parfois l'<strong>accaparement des terres</strong> de pays pauvres par des investisseurs étrangers.</li>
        <li><strong>Produire autrement</strong> : agriculture <strong>durable</strong>, <strong>agroécologie</strong>, agriculture biologique, circuits courts.</li>
        <li><strong>Mieux répartir et moins gaspiller</strong> : aide alimentaire d'urgence (Programme alimentaire mondial), réduction du gaspillage, aide aux petits paysans, changement des habitudes alimentaires (moins de viande dans les pays riches).</li>
      </ul>
      <p><strong>Piège</strong> : la faim n'est pas d'abord un problème de quantité produite dans le monde, mais d'<strong>accès</strong> à la nourriture (pauvreté, guerres). Ne pas confondre sous-alimentation et malnutrition.</p>
    `},
    {id: "changement-global", title: "Le changement global et ses principaux effets géographiques", content: `
      <h4>Qu'est-ce que le changement global ?</h4>
      <p>Le <strong>changement global</strong> désigne l'ensemble des transformations de l'environnement de la planète causées en grande partie par les activités humaines : <strong>réchauffement climatique</strong>, perte de <strong>biodiversité</strong>, pollutions, déforestation, épuisement de certaines ressources.</p>
      <h4>Le réchauffement climatique</h4>
      <ul>
        <li>La température moyenne de la Terre a augmenté d'environ <strong>1,2 à 1,3 °C</strong> depuis l'époque préindustrielle (fin du XIXe siècle). Les dernières années sont les plus chaudes jamais mesurées.</li>
        <li>Cause principale : l'augmentation de l'<strong>effet de serre</strong> due aux <strong>gaz à effet de serre</strong> rejetés par les activités humaines (<strong>CO<sub>2</sub></strong> des énergies fossiles et de la déforestation, <strong>méthane</strong> de l'élevage et des rizières).</li>
        <li>Le <strong>GIEC</strong> (Groupe d'experts intergouvernemental sur l'évolution du climat), créé en 1988, rassemble les travaux des scientifiques du monde entier.</li>
        <li>L'<strong>accord de Paris</strong> (COP21, <strong>2015</strong>) engage presque tous les pays à limiter le réchauffement <strong>nettement en dessous de 2 °C</strong>, si possible à <strong>1,5 °C</strong>.</li>
      </ul>
      <h4>Des effets différents selon les régions</h4>
      <ul>
        <li><strong>Hausse du niveau des mers</strong> (fonte des glaciers et des calottes, dilatation de l'eau) : menace pour les <strong>littoraux</strong> bas et les deltas (Bangladesh, delta du Mékong, Pays-Bas) et pour les petits États insulaires du Pacifique (<strong>Tuvalu</strong>, Kiribati), qui risquent de disparaître. Érosion des côtes en France (côte aquitaine).</li>
        <li><strong>Régions polaires et montagnes</strong> : fonte de la banquise arctique, du pergélisol et des glaciers (Alpes). L'ouverture de nouvelles routes maritimes dans l'Arctique est aussi une opportunité économique.</li>
        <li><strong>Régions sèches</strong> (Sahel, pourtour méditerranéen) : sécheresses plus longues, désertification, incendies, baisse des récoltes.</li>
        <li><strong>Événements extrêmes</strong> plus fréquents ou plus intenses : canicules, cyclones, pluies diluviennes, inondations.</li>
        <li><strong>Biodiversité</strong> : des espèces migrent ou disparaissent ; les récifs coralliens blanchissent.</li>
        <li>Des populations sont obligées de partir : on parle de <strong>migrants environnementaux</strong> (ou « réfugiés climatiques »).</li>
      </ul>
      <p>Les pays et populations les plus <strong>pauvres</strong> sont souvent les plus touchés alors qu'ils ont le moins contribué aux émissions : c'est une question de <strong>justice climatique</strong>.</p>
      <h4>Deux réponses complémentaires</h4>
      <ul>
        <li><strong>L'atténuation</strong> : réduire les émissions de gaz à effet de serre (énergies renouvelables, sobriété, transports moins polluants, reboisement).</li>
        <li><strong>L'adaptation</strong> : s'organiser pour vivre avec les changements inévitables (digues, recul des constructions sur les littoraux, végétalisation des villes contre les canicules, cultures résistantes à la sécheresse, gestion de l'eau).</li>
      </ul>
      <p><strong>Pièges</strong> : ne pas confondre <strong>météo</strong> (temps qu'il fait un jour donné) et <strong>climat</strong> (moyenne sur au moins 30 ans) ; un hiver froid ne contredit pas le réchauffement. Ne pas confondre l'effet de serre (phénomène naturel, indispensable à la vie) et son renforcement par l'homme. Le « trou dans la couche d'ozone » est un autre problème.</p>
    `},
    {id: "risques", title: "Prévenir les risques industriels et technologiques", content: `
      <h4>Le vocabulaire du risque</h4>
      <ul>
        <li>Un <strong>aléa</strong> est un phénomène qui peut se produire et causer des dégâts (explosion, fuite toxique, inondation...).</li>
        <li>Les <strong>enjeux</strong> sont les personnes, les biens et l'environnement exposés.</li>
        <li>La <strong>vulnérabilité</strong> mesure à quel point une société est fragile face à un aléa (densité de population, qualité des constructions, préparation, richesse).</li>
        <li>Un <strong>risque</strong> naît de la rencontre entre un aléa et des enjeux vulnérables : <strong>risque = aléa × vulnérabilité</strong>. Une explosion dans un désert vide n'est pas un risque majeur ; près d'une ville, si.</li>
        <li>Une <strong>catastrophe</strong> est la réalisation du risque, avec de lourds dégâts.</li>
      </ul>
      <h4>Les risques industriels et technologiques</h4>
      <p>Ils sont liés aux activités humaines : usines chimiques, raffineries, centrales nucléaires, barrages, transport de matières dangereuses. Ils sont souvent situés près des villes, car les usines y trouvent main-d'œuvre et moyens de transport, et les villes se sont étendues autour des usines.</p>
      <h4>Des catastrophes célèbres</h4>
      <table>
        <tr><th>Lieu et date</th><th>Ce qui s'est passé</th></tr>
        <tr><td><strong>Seveso</strong> (Italie), 1976</td><td>Nuage toxique de dioxine échappé d'une usine chimique. A donné son nom aux directives européennes « Seveso » sur les sites dangereux.</td></tr>
        <tr><td><strong>Bhopal</strong> (Inde), 1984</td><td>Fuite de gaz toxique dans une usine de pesticides : des milliers de morts, la pire catastrophe industrielle de l'histoire. Montre la grande vulnérabilité des quartiers pauvres construits près des usines.</td></tr>
        <tr><td><strong>Tchernobyl</strong> (Ukraine, alors URSS), 26 avril 1986</td><td>Explosion d'un réacteur nucléaire ; zone d'exclusion encore inhabitée aujourd'hui.</td></tr>
        <tr><td><strong>Toulouse, usine AZF</strong>, 21 septembre 2001</td><td>Explosion d'un stock de nitrate d'ammonium : 31 morts, des milliers de blessés, quartiers dévastés.</td></tr>
        <tr><td><strong>Fukushima</strong> (Japon), 11 mars 2011</td><td>Un séisme et un tsunami provoquent un accident nucléaire : exemple de catastrophe à la fois naturelle et technologique.</td></tr>
        <tr><td><strong>Rouen, Lubrizol</strong>, 26 septembre 2019</td><td>Incendie d'une usine chimique classée Seveso, important panache de fumée sur l'agglomération.</td></tr>
      </table>
      <h4>Prévenir et se protéger en France</h4>
      <ul>
        <li>Les sites les plus dangereux sont classés <strong>Seveso</strong> (environ 1 300 en France) et très surveillés par l'État.</li>
        <li>Le <strong>PPRT</strong> (plan de prévention des risques technologiques) limite les constructions autour des sites dangereux. Il a été créé par une loi de 2003, après la catastrophe d'AZF.</li>
        <li>La commune informe la population (document <strong>DICRIM</strong>) et prépare un <strong>plan communal de sauvegarde</strong>. Le <strong>plan ORSEC</strong> organise les secours sous l'autorité du <strong>préfet</strong>.</li>
        <li><strong>Alerter</strong> : les sirènes sont testées le premier mercredi de chaque mois à midi ; le dispositif <strong>FR-Alert</strong> envoie des messages sur les téléphones portables.</li>
        <li><strong>Bons réflexes</strong> en cas d'alerte de nuage toxique : se mettre à l'abri dans un bâtiment, fermer portes et fenêtres, ne pas aller chercher les enfants à l'école (l'école les protège), écouter la radio, ne pas encombrer les lignes téléphoniques.</li>
        <li>Au collège, le <strong>PPMS</strong> (plan particulier de mise en sûreté) prévoit la conduite à tenir.</li>
      </ul>
      <p><strong>Pièges</strong> : un pays riche est en général moins vulnérable qu'un pays pauvre face au même aléa (meilleure prévention, secours plus rapides), mais le risque zéro n'existe pas. Bien distinguer <strong>prévention</strong> (avant : réglementation, information, exercices) et <strong>gestion de crise</strong> (pendant : alerte, secours).</p>
    `}
  ],
  periods: [
    {"id":"p1","label":"Thème 1 : la croissance démographique","dates":"Sep–Oct","themeIds":["demographie"]},
    {"id":"p2","label":"Thème 1 : richesse et pauvreté","dates":"Nov–Déc","themeIds":["richesse-pauvrete"]},
    {"id":"p3","label":"Thème 2 : l'énergie et l'eau","dates":"Jan–Fév","themeIds":["energie-eau"]},
    {"id":"p4","label":"Thème 2 : l'alimentation","dates":"Mars","themeIds":["alimentation"]},
    {"id":"p5","label":"Thème 3 : changement global et risques","dates":"Avr–Juin","themeIds":["changement-global","risques"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["demographie","richesse-pauvrete","energie-eau","alimentation","changement-global","risques"]}
  ]
};
