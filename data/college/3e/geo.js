// Géographie 3e (programme cycle 4, 2015 modifié 2020) : brevet 2027
COURS["geo-3e"] = {
  label: "Géographie 3e",
  shortLabel: "Géo",
  icon: "🌍",
  level: "3e",
  color: "geo",
  cardClass: "geo",
  themeClass: "geo-theme",
  badgeClass: "badge-cm2-g",
  desc: "Territoires de la France, aménagement, France et Union européenne",
  themes: [
    {id: "urbain", title: "Les aires urbaines, une nouvelle géographie d'une France mondialisée", content: `
      <h4>Une France très urbaine</h4>
      <p>La France compte environ <strong>68 millions d'habitants</strong>. Environ <strong>8 Français sur 10</strong> vivent en ville, et plus de 9 sur 10 vivent sous l'influence d'une ville. On mesure cette influence avec l'<strong>aire urbaine</strong>, que l'INSEE appelle depuis 2020 <strong>aire d'attraction d'une ville</strong> : c'est l'ensemble formé par un <strong>pôle</strong> (la ville-centre et sa banlieue, avec beaucoup d'emplois) et sa <strong>couronne</strong> (communes dont une partie importante des actifs vient travailler dans le pôle).</p>
      <h4>Le vocabulaire de la ville</h4>
      <ul>
        <li><strong>Ville-centre</strong> : cœur historique, commerces, administrations, quartiers d'affaires.</li>
        <li><strong>Banlieue</strong> : communes urbanisées autour de la ville-centre, sans coupure (grands ensembles, zones pavillonnaires, zones d'activités).</li>
        <li><strong>Espace périurbain</strong> : communes rurales de la couronne où les habitants, venus de la ville, vivent souvent en maison individuelle mais travaillent dans le pôle.</li>
        <li><strong>Périurbanisation</strong> : extension de la ville sur les campagnes voisines. Elle provoque l'<strong>étalement urbain</strong> (consommation de terres agricoles, artificialisation des sols).</li>
        <li><strong>Mobilités pendulaires</strong> : allers-retours quotidiens domicile-travail, souvent en voiture (embouteillages, pollution).</li>
        <li><strong>Gentrification</strong> : arrivée de populations aisées dans des quartiers populaires rénovés, ce qui fait monter les prix.</li>
      </ul>
      <h4>Pourquoi la ville s'étale-t-elle ?</h4>
      <p>Désir de vivre dans une maison avec jardin, prix des logements moins élevés loin du centre, généralisation de l'automobile et des routes. Mais cela pose des problèmes : temps de transport, dépendance à la voiture, pollution, disparition de terres agricoles. Les villes cherchent des solutions durables : tramways, pistes cyclables, écoquartiers, densification.</p>
      <h4>La métropolisation</h4>
      <ul>
        <li>La <strong>métropolisation</strong> est la concentration des populations, des activités et des pouvoirs de commandement (sièges sociaux, universités, centres de recherche) dans les plus grandes villes : les <strong>métropoles</strong>.</li>
        <li><strong>Paris</strong> est de loin la première aire (plus de 13 millions d'habitants) : c'est une <strong>ville mondiale</strong> (quartier d'affaires de La Défense, tourisme, aéroport de Roissy, sièges d'organisations internationales comme l'UNESCO et l'OCDE).</li>
        <li>Ensuite : Lyon, Marseille-Aix, Lille, Toulouse, Bordeaux, Nantes… Les métropoles du <strong>Sud et de l'Ouest</strong> attirent beaucoup (soleil, littoral, emplois qualifiés).</li>
        <li>Les grandes villes sont reliées au monde : aéroports, LGV (lignes à grande vitesse), ports, réseaux numériques. C'est la <strong>mondialisation</strong>.</li>
      </ul>
      <h4>Des inégalités dans la ville</h4>
      <p>Quartiers riches et quartiers pauvres se côtoient. Certains quartiers de grands ensembles cumulent chômage et difficultés : ils sont classés <strong>quartiers prioritaires de la politique de la ville</strong> et font l'objet de rénovations urbaines.</p>
      <p><strong>Au brevet :</strong> savoir décrire un croquis d'aire urbaine (pôle, couronne périurbaine, axes de transport, mobilités) et expliquer la métropolisation avec un exemple.</p>
    `},
    {id: "productifs", title: "Les espaces productifs et leurs évolutions", content: `
      <h4>Qu'est-ce qu'un espace productif ?</h4>
      <p>Un <strong>espace productif</strong> est un espace aménagé et organisé pour produire des richesses : produits agricoles, industriels, ou services. Les trois secteurs : <strong>primaire</strong> (agriculture, pêche, mines), <strong>secondaire</strong> (industrie, construction), <strong>tertiaire</strong> (services : commerce, transport, tourisme, santé, éducation). Aujourd'hui, environ <strong>3 emplois sur 4</strong> sont dans le tertiaire : c'est la <strong>tertiarisation</strong>.</p>
      <h4>Les espaces agricoles</h4>
      <ul>
        <li>La France est le <strong>premier producteur agricole de l'Union européenne</strong>, alors que les agriculteurs représentent moins de 2 % des actifs.</li>
        <li>Agriculture <strong>productiviste</strong> : grandes exploitations mécanisées, céréales du <strong>Bassin parisien</strong> (Beauce), élevage intensif en <strong>Bretagne</strong>. Elle est liée à l'industrie agroalimentaire et exporte beaucoup.</li>
        <li>Agricultures de qualité : <strong>vignobles</strong> (Champagne, Bordelais, Bourgogne), produits sous label (AOP).</li>
        <li>Enjeux : pollution des sols et de l'eau, revenus faibles des agriculteurs, concurrence mondiale. Développement de l'<strong>agriculture biologique</strong> et des circuits courts. La PAC (politique agricole commune) de l'UE aide les agriculteurs.</li>
      </ul>
      <h4>Les espaces industriels</h4>
      <ul>
        <li>Les anciennes régions industrielles (charbon, sidérurgie, textile) du Nord et de l'Est ont connu la <strong>désindustrialisation</strong> à partir des années 1970 : fermetures d'usines, chômage, friches.</li>
        <li>L'industrie s'est déplacée vers les <strong>littoraux</strong> (zones industrialo-portuaires de <strong>Dunkerque</strong>, du Havre, de <strong>Fos-sur-Mer</strong> près de Marseille) et vers les métropoles du Sud et de l'Ouest.</li>
        <li>Industries de pointe : aéronautique à <strong>Toulouse</strong> (Airbus), technopôles comme <strong>Sophia Antipolis</strong> près de Nice, pôles de compétitivité qui associent entreprises, universités et laboratoires.</li>
        <li>On parle aujourd'hui de <strong>réindustrialisation</strong> (relocalisations, usines de batteries dans les Hauts-de-France).</li>
      </ul>
      <h4>Les espaces de services et du tourisme</h4>
      <ul>
        <li>Les services les plus qualifiés (finance, recherche, sièges sociaux) se concentrent dans les <strong>métropoles</strong>, surtout à Paris.</li>
        <li>La France est la <strong>première destination touristique mondiale</strong> (environ 100 millions de touristes internationaux par an). Espaces touristiques : Paris, littoraux (Côte d'Azur), montagnes (stations de ski des Alpes), patrimoine.</li>
      </ul>
      <h4>Des espaces productifs ouverts sur le monde</h4>
      <p>Les espaces productifs sont de plus en plus liés à la <strong>mondialisation</strong> : exportations, firmes multinationales, investissements étrangers, concurrence. Les espaces bien reliés (axes de transport, ports, aéroports) et innovants sont les plus dynamiques.</p>
      <h4>Un exemple : la zone industrialo-portuaire de Dunkerque</h4>
      <p>Une <strong>ZIP</strong> associe un grand port et des industries qui transforment les matières premières importées par la mer (sidérurgie, chimie, énergie). Dunkerque, troisième port français, accueille une grande aciérie, un terminal méthanier et, depuis les années 2020, des usines de batteries électriques (« vallée de la batterie »). C'est un exemple d'espace productif qui se transforme pour s'adapter à la transition énergétique.</p>
      <p><strong>Au brevet :</strong> savoir décrire l'évolution d'un espace productif à partir d'un exemple (une zone industrialo-portuaire, un technopôle, un espace agricole) : acteurs, activités, liens avec le monde.</p>
    `},
    {id: "faibledensite", title: "Les espaces de faible densité et leurs atouts", content: `
      <h4>Définition</h4>
      <p>La <strong>densité de population</strong> est le nombre d'habitants par km² (population ÷ superficie). La moyenne française est d'environ 105 hab./km². On parle d'<strong>espace de faible densité</strong> en dessous d'environ <strong>30 hab./km²</strong>. Ces espaces couvrent une grande partie du territoire mais n'abritent qu'une petite part de la population.</p>
      <h4>Où sont-ils ?</h4>
      <ul>
        <li>La « <strong>diagonale des faibles densités</strong> » traverse la France du nord-est (Meuse, Ardennes) au sud-ouest (Landes), en passant par le Massif central.</li>
        <li>Les <strong>montagnes</strong> : Alpes, Pyrénées, Massif central, Jura, Vosges.</li>
        <li>En outre-mer : l'intérieur de la <strong>Guyane</strong> (forêt amazonienne).</li>
      </ul>
      <h4>Des difficultés</h4>
      <ul>
        <li>Population <strong>vieillissante</strong>, départ des jeunes (exode rural ancien).</li>
        <li><strong>Enclavement</strong> : routes moins nombreuses, transports en commun rares, couverture internet et téléphone parfois mauvaise (« zones blanches »).</li>
        <li>Fermeture de services publics et de commerces (écoles, bureaux de poste, médecins : on parle de <strong>déserts médicaux</strong>).</li>
      </ul>
      <h4>Des atouts</h4>
      <ul>
        <li><strong>Agriculture</strong> de qualité (fromages AOP, élevage), sylviculture (forêt des Landes).</li>
        <li><strong>Tourisme vert</strong> et de montagne : randonnée, sports d'hiver, patrimoine ; <strong>résidences secondaires</strong>.</li>
        <li><strong>Espaces naturels protégés</strong> : parcs nationaux (Cévennes, Vanoise, Écrins…) et parcs naturels régionaux, qui préservent la nature tout en soutenant l'économie locale.</li>
        <li>Arrivée de <strong>néo-ruraux</strong> (urbains qui s'installent à la campagne) et de retraités ; développement du <strong>télétravail</strong> grâce au numérique.</li>
        <li>Énergies renouvelables : éoliennes, centrales solaires, barrages hydroélectriques.</li>
      </ul>
      <h4>Des espaces qui changent</h4>
      <p>Certains espaces ruraux, proches des villes ou attractifs (littoral, sud), gagnent des habitants : on parle de <strong>renouveau rural</strong>. D'autres, très isolés, continuent de se vider. Les acteurs (État, régions, communautés de communes, Union européenne) mènent des projets : maisons de santé, espaces France Services, couverture numérique.</p>
      <h4>Un exemple : un village de montagne</h4>
      <p>Dans une vallée des Alpes ou des Pyrénées, la population a longtemps diminué. Aujourd'hui, la station de ski, la randonnée l'été, les produits locaux (fromage, miel) et l'accueil de télétravailleurs font revivre certains villages. Mais le réchauffement climatique menace l'enneigement : les stations doivent se diversifier (tourisme « quatre saisons »). Les habitants ont besoin de services : l'école, le médecin, la connexion internet restent des enjeux majeurs.</p>
      <h4>Calculer une densité</h4>
      <p>Exemple : un département de 6 000 km² avec 120 000 habitants a une densité de 120 000 ÷ 6 000 = <strong>20 hab./km²</strong> : c'est un espace de faible densité. À comparer avec Paris intra-muros, plus de 20 000 hab./km².</p>
      <p><strong>Piège fréquent :</strong> faible densité ne veut pas dire « vide » ni « sans avenir ». Au brevet, on attend une vision nuancée : difficultés ET atouts, avec un exemple localisé.</p>
    `},
    {id: "amenager", title: "Aménager pour répondre aux inégalités entre territoires", content: `
      <h4>Qu'est-ce qu'aménager ?</h4>
      <p><strong>Aménager le territoire</strong>, c'est organiser et équiper l'espace (routes, voies ferrées, écoles, hôpitaux, réseaux numériques…) pour améliorer la vie des habitants et réduire les <strong>inégalités</strong> entre territoires. L'aménagement doit aujourd'hui être <strong>durable</strong> : respecter l'environnement, être économiquement efficace et socialement juste.</p>
      <h4>Des inégalités à toutes les échelles</h4>
      <ul>
        <li><strong>Échelle nationale</strong> : opposition entre les métropoles dynamiques (Paris, Lyon, Toulouse…) et des territoires en difficulté (anciennes régions industrielles, espaces ruraux isolés).</li>
        <li><strong>Échelle régionale</strong> : différences entre une métropole et les petites villes de sa région.</li>
        <li><strong>Échelle locale</strong> : dans une même ville, entre quartiers riches et quartiers prioritaires.</li>
        <li>Les territoires d'<strong>outre-mer</strong> sont en moyenne plus pauvres que la métropole.</li>
      </ul>
      <h4>Les acteurs de l'aménagement</h4>
      <ul>
        <li><strong>L'État</strong> : grands projets nationaux (LGV, autoroutes). La <strong>DATAR</strong>, créée en 1963, organisait l'aménagement ; elle a été remplacée en 2020 par l'<strong>ANCT</strong> (Agence nationale de la cohésion des territoires).</li>
        <li><strong>Les collectivités territoriales</strong> : <strong>régions</strong> (13 en métropole depuis 2016, 18 en tout ; transports régionaux, lycées), <strong>départements</strong> (collèges, routes, aides sociales), <strong>communes</strong> et <strong>intercommunalités</strong> (urbanisme, écoles primaires). La <strong>décentralisation</strong> (depuis 1982) leur a donné plus de pouvoirs.</li>
        <li><strong>L'Union européenne</strong> : fonds européens comme le <strong>FEDER</strong> (Fonds européen de développement régional).</li>
        <li><strong>Les entreprises</strong> (SNCF, opérateurs télécoms) et les <strong>citoyens/associations</strong> (consultations, débats publics, parfois oppositions).</li>
      </ul>
      <h4>Des exemples d'aménagements</h4>
      <ul>
        <li>Lignes à grande vitesse (LGV) et désenclavement des territoires.</li>
        <li>Plan de déploiement de la <strong>fibre optique</strong> et de la téléphonie mobile.</li>
        <li>Programmes « Action cœur de ville » et « Petites villes de demain » pour revitaliser les centres des villes moyennes.</li>
        <li>Rénovation urbaine des quartiers prioritaires.</li>
        <li>Espaces <strong>France Services</strong> qui regroupent des services publics dans les territoires ruraux.</li>
      </ul>
      <h4>Des aménagements parfois contestés</h4>
      <p>Certains projets provoquent des <strong>conflits d'usage</strong> et des oppositions (protection de la nature, coût, nuisances) : projets d'aéroport, de bassines agricoles, d'éoliennes, d'autoroutes. L'aménagement est donc aussi un <strong>débat démocratique</strong>.</p>
      <h4>Un exemple à connaître : désenclaver un territoire</h4>
      <p>Quand une ligne à grande vitesse arrive dans une métropole (par exemple Bordeaux, reliée à Paris en un peu plus de 2 heures depuis 2017), la ville devient plus attractive : nouveaux habitants, entreprises, quartier d'affaires autour de la gare. Mais les villes qui ne sont pas desservies peuvent se sentir oubliées : l'aménagement peut aussi <strong>renforcer</strong> certaines inégalités. C'est pourquoi les régions financent les TER (trains régionaux) et les petites lignes.</p>
      <h4>Les mots-clés</h4>
      <p><strong>Inégalités territoriales</strong> : écarts de richesse, d'emplois, d'équipements entre territoires. <strong>Enclavement</strong> : difficulté d'accès à un territoire. <strong>Attractivité</strong> : capacité à attirer habitants, entreprises, touristes. <strong>Cohésion territoriale</strong> : objectif de solidarité entre territoires.</p>
      <p><strong>Au brevet :</strong> savoir citer les acteurs à différentes échelles et un exemple précis d'aménagement en expliquant son objectif (réduire une inégalité, désenclaver, rendre attractif).</p>
    `},
    {id: "outremer", title: "Les territoires ultramarins français : une problématique spécifique", content: `
      <h4>Une France présente sur tous les océans</h4>
      <p>Les <strong>territoires ultramarins</strong> sont les territoires français situés hors d'Europe, héritage de l'empire colonial. Ils comptent environ <strong>2,7 millions d'habitants</strong>.</p>
      <ul>
        <li>Les 5 <strong>DROM</strong> (départements et régions d'outre-mer) : <strong>Guadeloupe</strong> et <strong>Martinique</strong> (Antilles, océan Atlantique), <strong>Guyane</strong> (Amérique du Sud), <strong>La Réunion</strong> et <strong>Mayotte</strong> (océan Indien, Mayotte est département depuis 2011). Ils ont le même statut que les départements de métropole.</li>
        <li>Les <strong>COM</strong> (collectivités d'outre-mer) avec plus d'autonomie : Polynésie française, Saint-Pierre-et-Miquelon, Wallis-et-Futuna, Saint-Martin, Saint-Barthélemy.</li>
        <li>La <strong>Nouvelle-Calédonie</strong> a un statut particulier ; les Terres australes et antarctiques françaises (TAAF) n'ont pas d'habitants permanents.</li>
      </ul>
      <h4>Des contraintes spécifiques</h4>
      <ul>
        <li><strong>Éloignement</strong> de la métropole (plus de 7 000 km pour les Antilles, plus de 9 000 km pour La Réunion) et <strong>insularité</strong> (sauf la Guyane) : coût des transports, produits importés chers (« vie chère »).</li>
        <li><strong>Risques naturels</strong> forts : cyclones, volcans (Piton de la Fournaise, montagne Pelée, Soufrière), séismes, tsunamis.</li>
        <li>Difficultés économiques et sociales : <strong>chômage</strong> élevé (surtout chez les jeunes), niveau de vie plus faible, retard d'équipements (eau, hôpitaux), forte immigration irrégulière à Mayotte et en Guyane. Mayotte est le département le plus pauvre de France ; elle a été dévastée par le cyclone Chido en décembre 2024.</li>
        <li>Économie dépendante de la métropole et des transferts de l'État.</li>
      </ul>
      <h4>Des atouts</h4>
      <ul>
        <li>Grâce à eux, la France possède la <strong>deuxième ZEE</strong> (zone économique exclusive) du monde, environ 10 millions de km², dont plus de 90 % autour des outre-mer. Une ZEE s'étend jusqu'à 200 milles marins des côtes : l'État y exploite les ressources (pêche, énergie, minerais).</li>
        <li><strong>Biodiversité</strong> exceptionnelle (forêt amazonienne, récifs coralliens, lagon de Nouvelle-Calédonie classé à l'UNESCO).</li>
        <li><strong>Tourisme</strong> ; centre spatial de <strong>Kourou</strong> en Guyane (fusées Ariane) ; nickel en Nouvelle-Calédonie.</li>
        <li>Présence <strong>géostratégique</strong> de la France dans tous les océans (bases militaires).</li>
      </ul>
      <h4>Des aménagements adaptés</h4>
      <p>L'État et l'UE aident ces territoires : les DROM et Saint-Martin sont des <strong>RUP</strong> (régions ultrapériphériques) de l'Union européenne, qui reçoivent des aides spécifiques. Exemples : route du Littoral à La Réunion, aéroports, ports, lutte contre la vie chère, construction de logements et d'écoles.</p>
      <h4>Les mots-clés</h4>
      <p><strong>Insularité</strong> : situation d'un territoire entouré par la mer. <strong>Ultrapériphérie</strong> : très grand éloignement par rapport au continent européen. <strong>Continuité territoriale</strong> : aides de l'État pour réduire le coût des transports entre outre-mer et métropole.</p>
      <p><strong>Au brevet :</strong> savoir localiser les DROM sur un planisphère et expliquer qu'ils cumulent contraintes et atouts.</p>
    `},
    {id: "ue", title: "L'Union européenne, un nouveau territoire de référence et d'appartenance", content: `
      <h4>Un territoire en construction</h4>
      <ul>
        <li>L'<strong>Union européenne</strong> compte <strong>27 États membres</strong> depuis le départ du Royaume-Uni (Brexit, 2020), environ <strong>450 millions d'habitants</strong> et plus de 4 millions de km².</li>
        <li>Elle s'est construite par <strong>élargissements</strong> successifs depuis l'Europe des 6 (1957). Des pays sont candidats (Ukraine, Moldavie, pays des Balkans…).</li>
        <li>Ses frontières sont discutées : où s'arrête l'Europe ?</li>
      </ul>
      <h4>Des espaces emboîtés</h4>
      <ul>
        <li><strong>L'espace Schengen</strong> : <strong>libre circulation des personnes</strong> sans contrôle aux frontières intérieures. Il comprend la plupart des États de l'UE (pas l'Irlande ni Chypre) et quelques pays non membres (Suisse, Norvège, Islande, Liechtenstein). Les contrôles sont renforcés aux <strong>frontières extérieures</strong> (agence <strong>Frontex</strong>).</li>
        <li><strong>La zone euro</strong> : les pays qui utilisent l'<strong>euro</strong> (21 pays en 2026). Elle est gérée par la Banque centrale européenne (Francfort).</li>
        <li>Un <strong>marché unique</strong> : libre circulation des marchandises, des capitaux, des services et des personnes.</li>
      </ul>
      <h4>Un territoire de référence</h4>
      <p>L'UE est un territoire de référence car elle fixe des règles pour ses membres (normes, environnement, concurrence) et mène des politiques communes :</p>
      <ul>
        <li>la <strong>PAC</strong> (politique agricole commune) ;</li>
        <li>la <strong>politique régionale</strong> (FEDER) qui aide les régions en retard de développement à rattraper les autres (<strong>cohésion</strong>) ;</li>
        <li>des programmes comme <strong>Erasmus+</strong> pour les échanges d'étudiants et d'élèves.</li>
      </ul>
      <h4>Un territoire d'appartenance</h4>
      <p>Depuis le traité de Maastricht (1992), tout Français est aussi <strong>citoyen européen</strong> : droit de circuler et de s'installer dans un autre pays de l'UE, de voter et d'être élu aux élections <strong>municipales</strong> et <strong>européennes</strong> dans le pays où l'on réside. Symboles communs : drapeau aux douze étoiles, hymne (<em>Ode à la joie</em>), devise « Unie dans la diversité », Journée de l'Europe le 9 mai.</p>
      <h4>Un territoire inégal</h4>
      <ul>
        <li>Le cœur économique est la <strong>mégalopole européenne</strong> (ou dorsale), qui s'étend de Londres à Milan en passant par le Benelux et la vallée du Rhin : forte densité, grandes métropoles, ports (Rotterdam, premier port d'Europe), sièges des institutions (Bruxelles, Strasbourg, Luxembourg, Francfort).</li>
        <li>Les <strong>périphéries</strong> (Est, Sud, régions ultrapériphériques) sont en moyenne moins riches, même si l'écart se réduit (Pologne).</li>
      </ul>
      <p><strong>Les frontières de l'UE</strong> : les frontières intérieures sont devenues des espaces de passage et de coopération (régions transfrontalières, comme l'Eurométropole Lille-Kortrijk-Tournai) ; les frontières extérieures sont des lieux de contrôle, parfois de drames migratoires (Méditerranée).</p>
      <p><strong>Au brevet :</strong> savoir localiser les pays de l'UE et leurs capitales sur une carte, distinguer UE, espace Schengen et zone euro (ce ne sont pas les mêmes pays).</p>
    `},
    {id: "francemonde", title: "La France et l'Europe dans le monde", content: `
      <h4>La France, une puissance mondiale moyenne</h4>
      <p>Une <strong>puissance</strong> est un État capable d'influencer les autres dans les domaines économique, militaire, diplomatique et culturel. La France est une puissance qui compte, sans être une superpuissance comme les États-Unis ou la Chine.</p>
      <ul>
        <li><strong>Économique</strong> : l'une des dix premières économies du monde (vers le 7e rang), grandes firmes multinationales (TotalEnergies, LVMH, Airbus avec ses partenaires européens), luxe, aéronautique, agroalimentaire.</li>
        <li><strong>Diplomatique</strong> : <strong>membre permanent du Conseil de sécurité de l'ONU</strong> (avec droit de veto), membre du G7 et du G20, réseau d'ambassades parmi les plus importants du monde.</li>
        <li><strong>Militaire</strong> : possède l'<strong>arme nucléaire</strong>, armée capable d'intervenir loin (opérations extérieures), bases dans le monde, ZEE immense grâce aux outre-mer.</li>
        <li><strong>Culturelle</strong> (« <em>soft power</em> ») : langue française parlée par plus de 300 millions de personnes, <strong>Francophonie</strong> (OIF), première destination touristique mondiale, gastronomie, mode, cinéma, patrimoine, Jeux olympiques de Paris 2024.</li>
      </ul>
      <h4>Des limites</h4>
      <p>Poids démographique modeste, dette publique élevée, déficit commercial, influence en recul en Afrique. Seule, la France pèse moins qu'avec ses partenaires européens.</p>
      <h4>L'Union européenne, une puissance incomplète</h4>
      <ul>
        <li><strong>Puissance économique et commerciale</strong> : l'UE est l'un des tout premiers ensembles commerciaux du monde ; grand marché de 450 millions de consommateurs ; l'euro est la deuxième monnaie mondiale.</li>
        <li><strong>Puissance normative</strong> : elle impose ses normes (protection des données avec le RGPD, normes environnementales, chargeur universel) aux entreprises du monde entier qui veulent vendre en Europe.</li>
        <li><strong>Premier donateur d'aide au développement</strong> du monde ; engagée dans la lutte contre le réchauffement climatique (Pacte vert).</li>
        <li><strong>Limites</strong> : pas de véritable armée commune, défense largement assurée par l'<strong>OTAN</strong> (donc les États-Unis), divisions entre États sur la politique étrangère, dépendance énergétique (révélée par la guerre en Ukraine). La guerre en Ukraine pousse toutefois les Européens à renforcer leur défense.</li>
      </ul>
      <h4>La France et l'Europe dans la mondialisation</h4>
      <p>Elles sont des <strong>pôles majeurs</strong> de la mondialisation : échanges de marchandises (ports du Havre, de Marseille, de Rotterdam), d'informations, de touristes, d'étudiants. Paris est une ville mondiale. Elles attirent aussi des <strong>migrants</strong>, ce qui suscite des débats.</p>
      <p><strong>Piège fréquent :</strong> la France n'est pas une « superpuissance ». On la qualifie de puissance moyenne d'influence mondiale : elle est présente partout (outre-mer, ONU, langue), mais ses moyens restent limités.</p>
      <p><strong>Au brevet :</strong> savoir donner des exemples de chaque type de puissance, et montrer que la France et l'UE ont une influence réelle mais limitée.</p>
    `},
    {id: "reperesgeo", title: "Repères géographiques et méthode du brevet", content: `
      <h4>Les repères à savoir localiser en France</h4>
      <ul>
        <li><strong>Les grandes aires urbaines</strong> : Paris, Lyon, Marseille, Lille, Toulouse, Bordeaux, Nice, Nantes, Strasbourg, Montpellier, Rennes, Grenoble.</li>
        <li><strong>Les fleuves</strong> : Seine, Loire, Garonne, Rhône (et le Rhin à la frontière).</li>
        <li><strong>Les massifs</strong> : Alpes (mont Blanc, 4 806 m environ), Pyrénées, Massif central, Jura, Vosges.</li>
        <li><strong>Les mers et océans</strong> : Manche, mer du Nord, océan Atlantique, mer Méditerranée.</li>
        <li>Les grands ports (Le Havre, Marseille-Fos, Dunkerque), les grands aéroports (Roissy-Charles-de-Gaulle).</li>
        <li><strong>Les régions</strong> métropolitaines (13 dont la Corse) et les <strong>5 DROM</strong> : Guadeloupe, Martinique, Guyane, La Réunion, Mayotte.</li>
      </ul>
      <h4>Les repères en Europe et dans le monde</h4>
      <ul>
        <li>Les 27 pays de l'UE et leurs capitales, les villes sièges des institutions : <strong>Bruxelles</strong> (Commission, Conseil), <strong>Strasbourg</strong> (Parlement européen), <strong>Luxembourg</strong> (Cour de justice), <strong>Francfort</strong> (BCE).</li>
        <li>La mégalopole européenne.</li>
        <li>Sur un planisphère : les continents, les océans, les territoires ultramarins français.</li>
      </ul>
      <h4>Les notions clés à maîtriser</h4>
      <p>Aire urbaine (aire d'attraction), périurbanisation, étalement urbain, métropolisation, mobilités pendulaires, espace productif, tertiarisation, désindustrialisation, technopôle, zone industrialo-portuaire, densité, faible densité, aménagement, acteurs, inégalités, DROM, ZEE, Schengen, zone euro, mégalopole, puissance, mondialisation.</p>
      <h4>Méthode : les exercices de géographie au brevet</h4>
      <ul>
        <li><strong>Analyser un document</strong> (carte, photographie, texte, graphique) : présenter le document, prélever des informations, les expliquer avec ses connaissances. Pour un paysage : distinguer premier plan, second plan, arrière-plan.</li>
        <li><strong>Lire une carte</strong> : titre, légende, échelle, orientation. Une carte n'est jamais neutre : elle fait des choix.</li>
        <li><strong>Compléter un croquis ou un schéma</strong> : légende organisée en parties, figurés de surface (couleurs pour des zones), ponctuels (points, symboles pour des villes) et linéaires (flèches et traits pour des axes et des flux).</li>
        <li><strong>Développement construit</strong> : répondre à une question en une vingtaine de lignes, avec une introduction, des paragraphes illustrés d'exemples localisés (noms de villes, régions) et une conclusion.</li>
        <li>Toujours changer d'<strong>échelle</strong> : locale, régionale, nationale, européenne, mondiale.</li>
      </ul>
      <h4>Exemple de légende organisée (croquis d'une aire urbaine)</h4>
      <ul>
        <li><strong>1. Une ville qui s'étend</strong> : pôle urbain (aplat de couleur foncée), couronne périurbaine (couleur plus claire), front d'urbanisation (flèches vers l'extérieur).</li>
        <li><strong>2. Des activités</strong> : centre d'affaires (symbole), zones commerciales et industrielles (figurés ponctuels ou hachures).</li>
        <li><strong>3. Une ville connectée</strong> : autoroutes et voies ferrées (traits), aéroport, gare TGV, mobilités pendulaires (flèches).</li>
      </ul>
      <p><strong>Conseil :</strong> un exemple précis et localisé (« la zone industrialo-portuaire de Dunkerque ») rapporte plus de points qu'une généralité. Soigner le croquis : couleurs nettes, figurés identiques à la légende, titre.</p>
    `}
  ],
  periods: [
    {"id":"p1","label":"Thème 1 : les aires urbaines","dates":"Sep–Oct","themeIds":["urbain"]},
    {"id":"p2","label":"Thème 1 : espaces productifs","dates":"Nov","themeIds":["productifs"]},
    {"id":"p3","label":"Thème 1 : faible densité","dates":"Déc","themeIds":["faibledensite"]},
    {"id":"p4","label":"Thème 2 : aménager le territoire","dates":"Jan–Fév","themeIds":["amenager","outremer"]},
    {"id":"p5","label":"Thème 3 : l'Union européenne","dates":"Mars–Avr","themeIds":["ue"]},
    {"id":"p6","label":"Thème 3 : la France et l'Europe dans le monde","dates":"Avr–Mai","themeIds":["francemonde"]},
    {"id":"p7","label":"Repères et méthode","dates":"Toute l'année","themeIds":["reperesgeo"]},
    {"id":"brevet","label":"Révision brevet","dates":"Tout le programme","themeIds":["urbain","productifs","faibledensite","amenager","outremer","ue","francemonde","reperesgeo"]}
  ]
};
