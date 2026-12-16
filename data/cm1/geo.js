// Géographie CM1
COURS["geo-cm1"] = {
  label: "Géographie CM1",
  shortLabel: "Géographie",
  icon: "🗺️",
  level: "CM1",
  color: "geo",
  cardClass: "geo-cm1",
  themeClass: "geo-theme",
  badgeClass: "badge-cm1",
  desc: "Lire des cartes · Paysages · France · Europe",
  themes: [
    {id: "cartes", title: "Lire une carte", content: `
      <h4>Les éléments indispensables d'une carte</h4>
      <ul>
        <li><strong>Titre</strong> : indique ce que représente la carte (ex. « Carte physique de la France »).</li>
        <li><strong>Légende</strong> : explique les symboles, couleurs et hachures utilisés ; sans elle la carte est illisible.</li>
        <li><strong>Échelle</strong> : rapport entre la distance sur la carte et la distance réelle. Ex. : 1 cm = 10 km. Permet de calculer les vraies distances.</li>
        <li><strong>Orientation</strong> : le nord est généralement en haut ; une flèche ou une rose des vents l'indique.</li>
        <li><strong>Source/auteur</strong> : indique qui a produit la carte et quand.</li>
      </ul>
      <h4>Comment lire une échelle ?</h4>
      <ul>
        <li>Si l'échelle est 1 cm = 50 km et que deux villes sont espacées de 3 cm sur la carte, la vraie distance est 3 × 50 = <strong>150 km</strong>.</li>
        <li>Une grande échelle (1 cm = 1 km) montre peu de territoire mais avec beaucoup de détails → c'est un <em>plan</em>.</li>
        <li>Une petite échelle (1 cm = 500 km) montre une vaste zone avec peu de détails → c'est une carte du monde.</li>
      </ul>
      <h4>Les coordonnées géographiques</h4>
      <ul>
        <li><strong>Latitude</strong> : distance en degrés par rapport à l'équateur (0°). Varie de 90°N à 90°S.</li>
        <li><strong>Longitude</strong> : distance en degrés par rapport au méridien de Greenwich (0°). Varie de 180°O à 180°E.</li>
        <li>L'équateur (0°) partage la Terre en hémisphère Nord et hémisphère Sud.</li>
        <li>Le méridien de Greenwich (0°) partage la Terre en hémisphère Ouest et hémisphère Est.</li>
        <li>Paris est à environ 48°N et 2°E.</li>
      </ul>
      <h4>Différents types de cartes</h4>
      <table><tr><th>Type</th><th>Ce qu'elle montre</th><th>Exemple</th></tr>
        <tr><td>Carte physique</td><td>Relief, fleuves, mers, altitude (couleurs)</td><td>Carte de France avec montagnes en brun</td></tr>
        <tr><td>Carte politique</td><td>Frontières, capitales, régions</td><td>Carte des pays d'Europe</td></tr>
        <tr><td>Carte thématique</td><td>Un sujet précis (densité, climat, végétation)</td><td>Carte des précipitations en France</td></tr>
        <tr><td>Plan</td><td>Ville ou quartier à grande échelle</td><td>Plan du métro parisien</td></tr>
      </table>
      <h4>Les points cardinaux</h4>
      <p>Nord (N) · Sud (S) · Est (E) · Ouest (O). Les points intermédiaires : Nord-Est (NE), Nord-Ouest (NO), Sud-Est (SE), Sud-Ouest (SO).</p>
      <div class="regle">🔑 Moyen mémo-technique : « Ne Sommes Effectivement pas Orientés » = Nord · Sud · Est · Ouest dans le sens des aiguilles d'une montre.</div>`},
    {id: "paysages", title: "Les grands paysages de France et du monde", content: `
      <h4>Les 5 grands types de paysages en France</h4>
      <table><tr><th>Paysage</th><th>Caractéristiques</th><th>Exemples français</th></tr>
        <tr><td>Montagne</td><td>Altitude élevée, neige en hiver, forêts de résineux (sapins), prairies d'altitude, torrents</td><td>Alpes, Pyrénées, Vosges, Massif Central</td></tr>
        <tr><td>Plaine</td><td>Terrain plat ou peu vallonné, agriculture intensive, grandes cultures</td><td>Beauce, Bassin parisien, plaine d'Alsace</td></tr>
        <tr><td>Littoral</td><td>Côtes rocheuses (falaises) ou sableuses (plages, dunes), ports, tourisme, pêche</td><td>Bretagne, Côte d'Azur, Landes</td></tr>
        <tr><td>Méditerranéen</td><td>Garrigue, oliviers, vignes, pinèdes, chaleur sèche l'été, hivers doux</td><td>Provence, Languedoc</td></tr>
        <tr><td>Urbain</td><td>Immeubles, transports, commerces, forte densité de population</td><td>Paris, Lyon, Marseille</td></tr>
      </table>
      <h4>Les activités humaines liées aux paysages</h4>
      <ul>
        <li><strong>Montagne</strong> : ski, randonnée, élevage (vaches laitières), forêts exploitées.</li>
        <li><strong>Plaine</strong> : agriculture (blé, maïs, betterave), industries agro-alimentaires.</li>
        <li><strong>Littoral</strong> : pêche, conchyliculture (huîtres, moules), tourisme balnéaire, transport maritime.</li>
        <li><strong>Méditerranée</strong> : viticulture (vin), oléiculture (huile d'olive), tourisme estival.</li>
      </ul>
      <h4>Les grandes zones climatiques du monde</h4>
      <table><tr><th>Climat</th><th>Caractéristiques</th><th>Végétation / milieu</th><th>Localisation</th></tr>
        <tr><td>Équatorial</td><td>Chaud et humide toute l'année, +25°C</td><td>Forêt tropicale dense</td><td>Amazonie, Congo, Asie du Sud-Est</td></tr>
        <tr><td>Tropical</td><td>Saison sèche + saison des pluies</td><td>Savane (herbes hautes, arbres épars)</td><td>Afrique subsaharienne, Inde</td></tr>
        <tr><td>Désertique</td><td>Très peu de pluies, grandes amplitudes thermiques</td><td>Désert (sable, roches)</td><td>Sahara, désert d'Arabie, Gobi</td></tr>
        <tr><td>Tempéré</td><td>4 saisons, pluies régulières</td><td>Forêt de feuillus, prairies</td><td>Europe occidentale, France</td></tr>
        <tr><td>Méditerranéen</td><td>Étés chauds et secs, hivers doux et pluvieux</td><td>Garrigue, maquis</td><td>Pourtour méditerranéen</td></tr>
        <tr><td>Polaire</td><td>Très froid toute l'année, peu de précipitations</td><td>Toundra, banquise</td><td>Arctique, Antarctique</td></tr>
      </table>
      <div class="regle">🔑 Le paysage est façonné par deux types de facteurs : <em>naturels</em> (relief, climat, végétation) et <em>humains</em> (agriculture, urbanisation, industrie, tourisme).</div>`},
    {id: "france-cm1", title: "La France — repères essentiels", content: `
      <h4>Localiser la France dans le monde</h4>
      <ul>
        <li>Pays d'Europe occidentale, souvent comparé à un <strong>hexagone</strong> (6 côtés).</li>
        <li>Frontières terrestres : Belgique, Luxembourg, Allemagne, Suisse, Italie, Monaco, Espagne, Andorre.</li>
        <li>Mers et océans : mer du Nord (nord), Manche (nord-ouest), océan Atlantique (ouest), mer Méditerranée (sud).</li>
        <li>Superficie : 551 000 km² → 3e pays d'Europe (après Russie et Ukraine).</li>
      </ul>
      <h4>Le relief de la France</h4>
      <table><tr><th>Massif / Plaine</th><th>Localisation</th><th>Point culminant</th></tr>
        <tr><td>Alpes</td><td>Est (frontière italienne et suisse)</td><td>Mont Blanc : 4 808 m</td></tr>
        <tr><td>Pyrénées</td><td>Sud-Ouest (frontière espagnole)</td><td>Vignemale : 3 298 m</td></tr>
        <tr><td>Massif Central</td><td>Centre-sud</td><td>Puy de Sancy : 1 886 m</td></tr>
        <tr><td>Vosges</td><td>Nord-Est</td><td>Grand Ballon : 1 424 m</td></tr>
        <tr><td>Bassin parisien</td><td>Nord</td><td>Grande plaine</td></tr>
        <tr><td>Bassin aquitain</td><td>Sud-Ouest</td><td>Grande plaine</td></tr>
      </table>
      <h4>Les grands fleuves</h4>
      <table><tr><th>Fleuve</th><th>Longueur</th><th>Villes traversées</th><th>Débouché</th></tr>
        <tr><td>Loire</td><td>1 012 km (le plus long)</td><td>Orléans, Tours, Nantes</td><td>Atlantique</td></tr>
        <tr><td>Seine</td><td>775 km</td><td>Paris, Rouen</td><td>Manche</td></tr>
        <tr><td>Rhône</td><td>812 km (dont 522 en France)</td><td>Lyon, Avignon</td><td>Méditerranée</td></tr>
        <tr><td>Garonne</td><td>650 km</td><td>Toulouse, Bordeaux</td><td>Atlantique (Gironde)</td></tr>
        <tr><td>Rhin</td><td>1 233 km (frontière avec All.)</td><td>Strasbourg</td><td>mer du Nord</td></tr>
      </table>
      <h4>Organisation du territoire</h4>
      <ul>
        <li>La France est divisée en <strong>18 régions</strong> : 13 en métropole + 5 régions d'outre-mer (Guadeloupe, Martinique, Guyane, La Réunion, Mayotte).</li>
        <li>Les régions sont découpées en <strong>101 départements</strong> (numérotés de 01 à 976).</li>
        <li>Chaque département est divisé en communes (environ 35 000 en France).</li>
      </ul>
      <h4>Les grandes villes françaises</h4>
      <p><strong>Paris</strong> (capitale, ≈12 millions en agglomération), Marseille (Provence), Lyon (Rhône-Alpes), Toulouse (Occitanie), Nice (PACA), Nantes (Pays de la Loire), Strasbourg (Alsace), Bordeaux (Gironde), Lille (Nord), Rennes (Bretagne).</p>
      <div class="regle">🔑 La France est le pays le plus visité au monde : environ 90 millions de touristes par an grâce à sa diversité de paysages, son patrimoine et sa gastronomie.</div>`},
    {id: "europe-cm1", title: "L'Europe et les pays voisins", content: `
      <h4>Le continent européen</h4>
      <ul>
        <li>L'Europe est un continent situé dans l'hémisphère Nord, à l'ouest de l'Asie, au nord de l'Afrique.</li>
        <li>Elle est bordée par l'océan Atlantique à l'ouest, la mer Méditerranée au sud, l'océan Arctique au nord.</li>
        <li>Sa superficie est d'environ 10,5 millions de km² pour 750 millions d'habitants.</li>
      </ul>
      <h4>Les pays voisins directs de la France</h4>
      <table><tr><th>Pays</th><th>Direction</th><th>Capitale</th></tr>
        <tr><td>Belgique</td><td>Nord-Est</td><td>Bruxelles</td></tr>
        <tr><td>Luxembourg</td><td>Est</td><td>Luxembourg</td></tr>
        <tr><td>Allemagne</td><td>Est</td><td>Berlin</td></tr>
        <tr><td>Suisse</td><td>Est</td><td>Berne</td></tr>
        <tr><td>Italie</td><td>Sud-Est</td><td>Rome</td></tr>
        <tr><td>Monaco</td><td>Sud</td><td>Monaco</td></tr>
        <tr><td>Espagne</td><td>Sud-Ouest</td><td>Madrid</td></tr>
        <tr><td>Andorre</td><td>Sud-Ouest</td><td>Andorre-la-Vieille</td></tr>
        <tr><td>Royaume-Uni</td><td>Nord-Ouest (Manche)</td><td>Londres</td></tr>
      </table>
      <h4>Quelques grands pays européens</h4>
      <ul>
        <li><strong>Russie</strong> : le plus grand pays d'Europe (et du monde), capitale Moscou.</li>
        <li><strong>Allemagne</strong> : le pays le plus peuplé d'UE (≈84 millions d'hab.), capitale Berlin, très industrialisé.</li>
        <li><strong>Royaume-Uni</strong> : île à l'ouest, capitale Londres, sorti de l'UE en 2020 (Brexit).</li>
        <li><strong>Italie</strong> : péninsule en forme de botte, capitale Rome, patrimoine culturel exceptionnel.</li>
        <li><strong>Espagne</strong> : grande péninsule ibérique, capitale Madrid, fort tourisme.</li>
      </ul>
      <h4>L'Union européenne (notions de base)</h4>
      <ul>
        <li>Ensemble de <strong>27 pays</strong> qui coopèrent (économie, monnaie, lois communes).</li>
        <li>La monnaie commune est l'<strong>euro</strong> (€), utilisé dans 20 pays dont la France.</li>
        <li>Les citoyens de l'UE peuvent circuler librement entre les pays membres (espace Schengen).</li>
      </ul>
      <div class="regle">🔑 La France est au cœur de l'Europe : elle partage des frontières avec 8 pays et est fondatrice de l'Union européenne (traité de Rome, 1957).</div>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["cartes"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["paysages"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["france-cm1"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["europe-cm1"]},
    {"id":"p5","label":"Période 5 — révision","dates":"Mai–Juin","themeIds":["cartes","paysages","france-cm1","europe-cm1"]}
  ]
};
