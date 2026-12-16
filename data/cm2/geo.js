// Géographie CM2
COURS["geo"] = {
  label: "Géographie CM2",
  shortLabel: "Géographie",
  icon: "🌍",
  level: "CM2",
  color: "geo",
  cardClass: "geo",
  themeClass: "geo-theme",
  badgeClass: "badge-cm2-g",
  desc: "France · Europe · Monde · Développement durable",
  themes: [
    {id: "france-geo", title: "La France — territoire et population", content: `
      <h4>Le territoire français</h4>
      <ul>
        <li>La France métropolitaine est en Europe occidentale, en forme d'<strong>hexagone</strong>. Elle est bordée par la mer du Nord, la Manche, l'Atlantique et la Méditerranée.</li>
        <li>Frontières terrestres : Belgique, Luxembourg, Allemagne, Suisse, Italie, Monaco, Espagne, Andorre (8 pays).</li>
        <li>Superficie métropolitaine : 551 000 km² → 3e pays d'Europe (après Russie et Ukraine).</li>
      </ul>
      <h4>La France d'Outre-Mer</h4>
      <table><tr><th>Territoire</th><th>Localisation</th><th>Statut</th></tr>
        <tr><td>Guadeloupe</td><td>Antilles (mer des Caraïbes)</td><td>Département et région (DROM)</td></tr>
        <tr><td>Martinique</td><td>Antilles (mer des Caraïbes)</td><td>Département et région (DROM)</td></tr>
        <tr><td>Guyane</td><td>Amérique du Sud</td><td>Département et région (DROM)</td></tr>
        <tr><td>La Réunion</td><td>Océan Indien</td><td>Département et région (DROM)</td></tr>
        <tr><td>Mayotte</td><td>Océan Indien</td><td>Département (DROM)</td></tr>
        <tr><td>Polynésie française</td><td>Océan Pacifique</td><td>Collectivité d'outre-mer (COM)</td></tr>
        <tr><td>Nouvelle-Calédonie</td><td>Océan Pacifique</td><td>Collectivité spéciale</td></tr>
      </table>
      <h4>Le relief et les fleuves</h4>
      <ul>
        <li>Massifs montagneux : <strong>Alpes</strong> (mont Blanc : 4 808 m), <strong>Pyrénées</strong>, Massif Central (Puy de Sancy : 1 886 m), Vosges, Jura, Ardennes.</li>
        <li>Grandes plaines : Bassin parisien (Beauce, Brie), Bassin aquitain, plaine d'Alsace.</li>
        <li>Grands fleuves : Loire (1 012 km), Rhône (522 km en France), Seine (775 km), Garonne, Rhin.</li>
      </ul>
      <h4>La population française</h4>
      <ul>
        <li>≈ <strong>68 millions</strong> d'habitants (2024) → 2e pays le plus peuplé d'UE après l'Allemagne.</li>
        <li>Répartition inégale : forte densité en Île-de-France (1 200 hab./km²), littoraux, vallées fluviales ; faible dans le Massif Central et les Alpes.</li>
        <li><strong>Paris</strong> : capitale et métropole mondiale, ≈ 2,1 millions d'hab. intra-muros, 12 millions en agglomération.</li>
        <li>Exode rural : depuis le XIXe siècle, déplacement de la population des campagnes vers les villes. Aujourd'hui, 80 % des Français vivent en ville.</li>
      </ul>
      <h4>L'agriculture et l'économie françaises</h4>
      <ul>
        <li>La France est le <strong>1er pays agricole de l'UE</strong> : céréales (blé, maïs), betterave, vignes (2e producteur mondial de vin), élevage bovin.</li>
        <li>Industries clés : aéronautique (Airbus à Toulouse), automobile (Renault, PSA), énergie nucléaire (75 % de l'électricité).</li>
        <li>Services et tourisme : 1er pays touristique du monde (≈ 90 millions de visiteurs/an).</li>
      </ul>
      <div class="regle">🔑 Grâce à ses territoires d'outre-mer répartis sur tous les océans, la France possède la <strong>2e plus grande zone économique exclusive (ZEE) du monde</strong> : 11 millions de km².</div>`},
    {id: "europe", title: "L'Europe et l'Union européenne", content: `
      <h4>Le continent européen</h4>
      <ul>
        <li>L'Europe s'étend de l'Atlantique (à l'ouest) à l'Oural (à l'est, frontière avec l'Asie). Superficie : 10,5 millions de km².</li>
        <li>≈ <strong>750 millions d'habitants</strong>. Continent très urbanisé (75 % de citadins).</li>
        <li>Grands ensembles régionaux : Europe du Nord (Scandinavie, pays baltes), Europe de l'Ouest (France, Allemagne, Benelux), Europe du Sud (péninsules ibérique, italienne, balkanique), Europe de l'Est (Pologne, Hongrie, Roumanie…).</li>
      </ul>
      <h4>Repères physiques</h4>
      <ul>
        <li>Principales chaînes : Alpes (mont Blanc : 4 808 m), Pyrénées, Carpates, Scandinavie.</li>
        <li>Grands fleuves : Danube (2 860 km, traverse 10 pays), Rhin, Volga (le plus long d'Europe).</li>
        <li>Mers : Méditerranée, mer du Nord, mer Baltique, mer Noire.</li>
      </ul>
      <h4>L'Union européenne (UE)</h4>
      <table><tr><th>Aspect</th><th>Détail</th></tr>
        <tr><td>Création</td><td>Traité de Rome (1957) entre 6 pays fondateurs (France, Allemagne, Italie, Belgique, Pays-Bas, Luxembourg)</td></tr>
        <tr><td>Membres actuels</td><td>27 États membres (après le Brexit du Royaume-Uni en 2020)</td></tr>
        <tr><td>Population</td><td>≈ 450 millions d'habitants</td></tr>
        <tr><td>Monnaie</td><td>Euro (€) dans 20 pays</td></tr>
        <tr><td>Parlement européen</td><td>Strasbourg (France)</td></tr>
        <tr><td>Commission européenne</td><td>Bruxelles (Belgique)</td></tr>
        <tr><td>Cour de justice</td><td>Luxembourg</td></tr>
      </table>
      <h4>Ce que permet l'UE au quotidien</h4>
      <ul>
        <li><strong>Espace Schengen</strong> : libre circulation des personnes entre 27 pays sans passeport.</li>
        <li><strong>Marché unique</strong> : libre circulation des marchandises et des services.</li>
        <li><strong>Erasmus</strong> : programme permettant aux étudiants d'étudier dans un autre pays de l'UE.</li>
        <li>Pas de frais de douane entre pays membres.</li>
      </ul>
      <h4>Diversité et défis européens</h4>
      <ul>
        <li>24 langues officielles, des dizaines de cultures et cuisines différentes.</li>
        <li>Points communs : démocratie, droits humains, état de droit, économie de marché.</li>
        <li>Défis actuels : changement climatique, migrations, inégalités régionales, sécurité.</li>
      </ul>
      <div class="regle">🔑 L'UE a été fondée pour garantir la paix en Europe après deux guerres mondiales dévastatrices (1914–1918 et 1939–1945). Elle a reçu le <strong>Prix Nobel de la Paix</strong> en 2012.</div>`},
    {id: "monde", title: "Le monde — continents, océans et inégalités", content: `
      <h4>Les 7 continents et 5 océans</h4>
      <table><tr><th>Continent</th><th>Superficie</th><th>Population</th><th>Pays le plus peuplé</th></tr>
        <tr><td>Asie</td><td>44 millions km²</td><td>4,7 milliards (60 % de l'humanité)</td><td>Inde / Chine (≈1,4 md chacun)</td></tr>
        <tr><td>Afrique</td><td>30 millions km²</td><td>1,4 milliard</td><td>Nigeria (225 millions)</td></tr>
        <tr><td>Amérique du Nord</td><td>24 millions km²</td><td>590 millions</td><td>États-Unis (335 millions)</td></tr>
        <tr><td>Amérique du Sud</td><td>18 millions km²</td><td>440 millions</td><td>Brésil (215 millions)</td></tr>
        <tr><td>Antarctique</td><td>14 millions km²</td><td>0 (chercheurs)</td><td>–</td></tr>
        <tr><td>Europe</td><td>10 millions km²</td><td>750 millions</td><td>Russie (146 millions)</td></tr>
        <tr><td>Océanie</td><td>9 millions km²</td><td>44 millions</td><td>Australie (26 millions)</td></tr>
      </table>
      <p>Les <strong>5 océans</strong> (du plus grand au plus petit) : Pacifique · Atlantique · Indien · Antarctique · Arctique.</p>
      <h4>Les grandes métropoles mondiales</h4>
      <p>Tokyo (37 millions), Delhi (33 millions), Shanghai (27 millions), São Paulo (22 millions), Mexico City (22 millions), Le Caire, Mumbai, Pékin, Osaka, New York.</p>
      <h4>Inégalités mondiales</h4>
      <ul>
        <li><strong>Pays riches (Nord)</strong> : Europe occidentale, Amérique du Nord, Australie, Japon — IDH élevé, accès à l'eau, l'éducation, la santé.</li>
        <li><strong>Pays émergents</strong> : Chine, Inde, Brésil, Mexique — croissance économique rapide mais fortes inégalités internes.</li>
        <li><strong>Pays pauvres (Sud)</strong> : Afrique subsaharienne, certains pays d'Asie — accès limité aux ressources essentielles.</li>
        <li><strong>IDH</strong> (Indice de Développement Humain) : mesure l'espérance de vie, l'éducation et le revenu. Échelle de 0 à 1.</li>
      </ul>
      <h4>Les religions dans le monde</h4>
      <ul>
        <li>Christianisme : ≈ 2,4 milliards (Europe, Amériques, Afrique).</li>
        <li>Islam : ≈ 1,9 milliard (Moyen-Orient, Afrique du Nord, Asie du Sud-Est).</li>
        <li>Hindouisme : ≈ 1,2 milliard (Inde surtout).</li>
        <li>Bouddhisme : ≈ 500 millions (Asie du Sud-Est, Chine, Japon).</li>
      </ul>
      <div class="regle">🔑 La population mondiale a atteint <strong>8 milliards</strong> en novembre 2022. Elle devrait atteindre 9,7 milliards en 2050, surtout grâce à la croissance en Afrique.</div>`},
    {id: "dev-durable", title: "Développement durable et enjeux environnementaux", content: `
      <h4>Qu'est-ce que le développement durable ?</h4>
      <p>Un mode de développement qui répond aux besoins d'aujourd'hui <strong>sans compromettre</strong> la capacité des générations futures à répondre aux leurs (définition du rapport Brundtland, 1987). Il repose sur <strong>trois piliers</strong> :</p>
      <ul>
        <li><strong>Environnemental</strong> : protéger la nature, réduire la pollution, économiser les ressources.</li>
        <li><strong>Économique</strong> : assurer la prospérité et l'emploi de manière durable.</li>
        <li><strong>Social</strong> : garantir l'équité, la santé et l'éducation pour tous.</li>
      </ul>
      <h4>Le changement climatique</h4>
      <ul>
        <li>Depuis l'ère industrielle (XIXe siècle), la combustion des énergies fossiles (charbon, pétrole, gaz) libère du CO₂ dans l'atmosphère.</li>
        <li>Effet de serre renforcé → hausse de la température moyenne mondiale : +1,1°C depuis 1850, risque de +2 à +4°C d'ici 2100.</li>
        <li>Conséquences : montée des mers, sécheresses, canicules, fonte des glaciers, tempêtes plus intenses.</li>
        <li><strong>Accords de Paris (2015)</strong> : 195 pays s'engagent à limiter le réchauffement à +1,5°C.</li>
      </ul>
      <h4>Les grands défis environnementaux</h4>
      <table><tr><th>Défi</th><th>Causes principales</th><th>Conséquences</th></tr>
        <tr><td>Changement climatique</td><td>Énergies fossiles, déforestation</td><td>Sécheresses, montée des eaux, migrations climatiques</td></tr>
        <tr><td>Perte de biodiversité</td><td>Destruction des habitats, pesticides, pollution</td><td>Extinction d'espèces (6e extinction de masse)</td></tr>
        <tr><td>Eau potable</td><td>Surexploitation, pollution</td><td>2 milliards de personnes sans eau propre</td></tr>
        <tr><td>Déchets plastiques</td><td>Surconsommation, mauvaise gestion</td><td>Continents de plastique dans les océans</td></tr>
        <tr><td>Déforestation</td><td>Agriculture, élevage, exploitation forestière</td><td>Désertification, perte de biodiversité, CO₂ relâché</td></tr>
      </table>
      <h4>Les solutions et actions</h4>
      <ul>
        <li><strong>Énergies renouvelables</strong> : solaire, éolien, hydraulique, géothermie — non polluantes et inépuisables.</li>
        <li><strong>Règle des 3R</strong> : Réduire (sa consommation), Réutiliser (donner, réparer), Recycler (trier ses déchets).</li>
        <li><strong>Mobilités douces</strong> : vélo, marche, covoiturage, transports en commun → moins de CO₂.</li>
        <li><strong>Alimentation durable</strong> : produits locaux, de saison, moins de viande.</li>
        <li><strong>Agriculture biologique</strong> : sans pesticides, respectueuse des sols et de la biodiversité.</li>
      </ul>
      <h4>Les 17 ODD de l'ONU (Agenda 2030)</h4>
      <p>En 2015, l'ONU a fixé <strong>17 Objectifs de Développement Durable</strong> à atteindre d'ici 2030, parmi lesquels : fin de la pauvreté, faim zéro, eau propre, énergie verte, villes durables, lutte contre le changement climatique.</p>
      <div class="regle">🔑 Le développement durable concerne <em>tout le monde</em> : les États (lois, accords internationaux), les entreprises (production responsable) et les individus (gestes quotidiens). Chaque action compte.</div>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["france-geo"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["europe"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["monde"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["dev-durable"]},
    {"id":"p5","label":"Période 5 — révision","dates":"Mai–Juin","themeIds":["france-geo","europe","monde","dev-durable"]}
  ]
};
