// Géographie CM2 (programme de cycle 3 : BO n°31 du 30 juillet 2020, encore en vigueur en CM2 en 2026-2027)
COURS["geo"] = {
  label: "Géographie CM2",
  shortLabel: "Géographie",
  icon: "🌍",
  level: "CM2",
  color: "geo",
  cardClass: "geo",
  themeClass: "geo-theme",
  badgeClass: "badge-cm2-g",
  desc: "Se déplacer · Communiquer grâce à l'Internet · Mieux habiter · Repères et cartes",
  themes: [
    {id: "habiter-geographe", title: "Habiter un lieu et raisonner en géographe", content: `
      <h4>Habiter, c'est plus que se loger</h4>
      <p>En géographie, <strong>habiter</strong> un lieu, ce n'est pas seulement y avoir sa maison. C'est l'utiliser : y travailler, y faire des achats, y apprendre, y avoir des loisirs, s'y déplacer. On dit que l'on <strong>pratique</strong> un lieu.</p>
      <p>Pour pratiquer un lieu, il faut :</p>
      <ul>
        <li>pouvoir y <strong>accéder</strong> : route, bus, trottoir, rampe ;</li>
        <li>pouvoir le <strong>parcourir</strong> ;</li>
        <li>connaître ses <strong>fonctions</strong>, c'est-à-dire à quoi il sert : logement, commerce, travail, loisirs, école ;</li>
        <li>le <strong>partager</strong> avec d'autres personnes.</li>
      </ul>
      <div class="exemple">Une place de village : le matin, c'est un marché ; à midi, des élèves la traversent ; le soir, des habitants y jouent aux boules. Un même lieu a plusieurs fonctions et plusieurs usagers.</div>
      <p>Habiter change selon les personnes et les lieux. On n'habite pas de la même manière une grande ville, une île ou un village de montagne.</p>
      <h4>La démarche du géographe</h4>
      <ul>
        <li>1. Je pose une <strong>question</strong> : où ? qui ? comment ? pourquoi là ?</li>
        <li>2. Je propose une <strong>hypothèse</strong>, une réponse possible à vérifier.</li>
        <li>3. Je <strong>vérifie</strong> avec des documents : cartes, photographies, témoignages, chiffres.</li>
        <li>4. Je <strong>justifie</strong> ma réponse avec des preuves.</li>
        <li>5. Je <strong>compare</strong> avec d'autres lieux et je change d'échelle.</li>
      </ul>
      <div class="exemple">Question : pourquoi y a-t-il un bouchon chaque matin près de l'école ? Hypothèse : beaucoup d'élèves viennent en voiture. Vérification : on compte les voitures pendant une semaine et on observe le plan des bus. Réponse justifiée : 60 élèves sur 100 arrivent en voiture, car un quartier n'a pas de bus. (Exemple inventé.)</div>
      <h4>Les outils numériques</h4>
      <ul>
        <li>Une <strong>carte numérique</strong> permet de zoomer : on passe du monde à la rue. L'échelle change à chaque zoom.</li>
        <li>Un <strong>système d'information géographique</strong> (SIG) superpose des couches : routes, rivières, bâtiments, photos aériennes. En France, le site <strong>Géoportail</strong> permet de le faire.</li>
        <li>Le <strong>GPS</strong> utilise des satellites pour calculer une position.</li>
      </ul>
      <p>Sur une ressource numérique, je note toujours le nom du site, l'auteur et la date. Une carte peut être ancienne ou incomplète.</p>
      <h4>Lire un paysage</h4>
      <p>Un <strong>paysage</strong> est ce que l'on voit d'un lieu. Je décris le premier plan, puis le deuxième plan et l'arrière-plan. Je distingue ce qui vient de la nature (relief, rivière, végétation) et ce qui a été aménagé par les humains (route, pont, immeuble). Une photographie montre le choix de son auteur : il y a aussi ce que l'on ne voit pas.</p>
      <div class="regle">Une hypothèse n'est pas une réponse. Elle devient une réponse seulement si des documents la confirment.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Expliquer le mot habiter avec des exemples de ta vie.</li><li>Trouver les fonctions et les usagers d'un lieu.</li><li>Poser une question, faire une hypothèse et la vérifier.</li><li>Utiliser une carte numérique et citer sa source.</li></ul>`},
    {id: "cartes-echelles", title: "Cartes, plans et échelles", content: `
      <h4>Plusieurs images d'un même lieu</h4>
      <ul>
        <li>Un <strong>plan</strong> représente un petit espace avec beaucoup de détails : une école, un quartier, une ville.</li>
        <li>Une <strong>carte</strong> représente un espace plus grand : une région, un pays, le monde.</li>
        <li>Une <strong>photographie aérienne</strong> est prise du ciel. Une image <strong>satellite</strong> est prise depuis l'espace.</li>
        <li>Un <strong>croquis</strong> est un dessin simplifié : on garde seulement l'essentiel.</li>
      </ul>
      <h4>Lire une carte : le T.O.L.E.</h4>
      <table><tr><th>Lettre</th><th>Élément</th><th>À quoi il sert</th></tr>
        <tr><td>T</td><td>Titre</td><td>Il dit le sujet, le lieu et parfois la date.</td></tr>
        <tr><td>O</td><td>Orientation</td><td>Une flèche montre le nord.</td></tr>
        <tr><td>L</td><td>Légende</td><td>Elle explique les couleurs et les symboles.</td></tr>
        <tr><td>E</td><td>Échelle</td><td>Elle permet de calculer les distances réelles.</td></tr>
      </table>
      <p>Les quatre points cardinaux sont le nord, le sud, l'est et l'ouest. Le plus souvent, le nord est en haut. L'est est alors à droite et l'ouest à gauche.</p>
      <h4>Calculer une distance</h4>
      <div class="exemple">Sur un plan, 1 cm représente 500 m. L'école et la gare sont à 4 cm l'une de l'autre. Je calcule : 4 × 500 = 2 000. La distance réelle est 2 000 m, soit 2 km à vol d'oiseau.</div>
      <p>« À vol d'oiseau » veut dire en ligne droite. Le trajet par les rues est souvent plus long.</p>
      <h4>Distance et temps</h4>
      <p>Pour se déplacer, la durée compte autant que la distance. Une ville lointaine reliée par un train rapide peut être plus vite atteinte qu'un village proche sans transport. On parle de <strong>distance-temps</strong>.</p>
      <h4>Changer d'échelle</h4>
      <p>En géographie, on regarde le même sujet à plusieurs niveaux :</p>
      <ul>
        <li>le quartier, puis la <strong>commune</strong> (la ville ou le village dirigé par un maire) ;</li>
        <li>l'<strong>intercommunalité</strong> ou la <strong>métropole</strong> : des communes qui travaillent ensemble ;</li>
        <li>le département, puis la région ;</li>
        <li>le pays ;</li>
        <li>l'Europe, puis le monde.</li>
      </ul>
      <p>Exemple : ton trajet vers l'école se lit sur un plan du quartier. Un voyage de Paris à Madrid se lit sur une carte d'Europe.</p>
      <h4>Faire un croquis de paysage</h4>
      <p>1. Je trace un cadre. 2. Je repère les grandes zones : ville, champs, forêt, mer. 3. Je dessine leurs contours sans les petits détails. 4. Je choisis une couleur par zone. 5. J'ajoute un titre et une légende.</p>
      <div class="regle">Ne compare jamais deux distances sur deux cartes sans regarder leurs échelles. Un même centimètre peut représenter 500 m sur un plan et 500 km sur une carte.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Trouver le titre, l'orientation, la légende et l'échelle.</li><li>Calculer une distance réelle.</li><li>Choisir entre un plan et une carte selon la question.</li></ul>`},
    {id: "reperes-france-monde", title: "Repères : France, Europe et monde", content: `
      <h4>La France en Europe</h4>
      <p>La partie européenne de la France est appelée <strong>France métropolitaine</strong>. Elle a presque la forme d'un hexagone. Elle touche la mer du Nord, la Manche, l'océan Atlantique et la mer Méditerranée.</p>
      <p>Ses voisins terrestres sont la Belgique, le Luxembourg, l'Allemagne, la Suisse, l'Italie, Monaco, l'Espagne et Andorre.</p>
      <h4>La France d'outre-mer</h4>
      <p>La France possède aussi des territoires sur d'autres continents. Cinq sont des départements et régions d'outre-mer :</p>
      <table><tr><th>Territoire</th><th>Où ?</th></tr>
        <tr><td>Guadeloupe</td><td>Antilles, mer des Caraïbes</td></tr>
        <tr><td>Martinique</td><td>Antilles, mer des Caraïbes</td></tr>
        <tr><td>Guyane</td><td>Amérique du Sud, à côté du Brésil et du Suriname</td></tr>
        <tr><td>La Réunion</td><td>Océan Indien</td></tr>
        <tr><td>Mayotte</td><td>Océan Indien</td></tr>
      </table>
      <p>D'autres territoires ont un statut différent, comme la Polynésie française et la Nouvelle-Calédonie, dans l'océan Pacifique.</p>
      <h4>Les régions</h4>
      <p>Depuis 2016, la France compte <strong>18 régions</strong> : 13 en France métropolitaine et 5 outre-mer.</p>
      <p>En métropole : Hauts-de-France, Normandie, Île-de-France, Grand Est, Bretagne, Pays de la Loire, Centre-Val de Loire, Bourgogne-Franche-Comté, Nouvelle-Aquitaine, Auvergne-Rhône-Alpes, Occitanie, Provence-Alpes-Côte d'Azur et Corse.</p>
      <h4>Des villes et des fleuves à placer</h4>
      <ul>
        <li><strong>Grandes villes</strong> : Paris (capitale), Lyon, Marseille, Toulouse, Bordeaux, Nantes, Lille, Strasbourg, Nice, Rennes.</li>
        <li><strong>Fleuves</strong> : la Seine, la Loire, la Garonne, le Rhône et le Rhin.</li>
        <li><strong>Montagnes</strong> : Alpes, Pyrénées, Massif central, Jura, Vosges.</li>
      </ul>
      <p>La France compte environ 69 millions d'habitants en 2026. La majorité vit en ville ou près d'une ville.</p>
      <h4>Le monde</h4>
      <p>La Terre a cinq océans : Pacifique, Atlantique, Indien, Austral (autour de l'Antarctique) et Arctique. À l'école, on distingue souvent six continents : Afrique, Amérique, Antarctique, Asie, Europe et Océanie. Parfois, on compte l'Amérique du Nord et l'Amérique du Sud séparément : il y en a alors sept.</p>
      <p>La population mondiale dépasse <strong>8 milliards</strong> d'habitants. Selon l'ONU, en 2025, 45 habitants sur 100 vivent dans une grande ville. Beaucoup d'autres vivent dans une petite ville. L'Asie est le continent le plus peuplé. L'Inde et la Chine sont les deux pays les plus peuplés.</p>
      <ul>
        <li><strong>Très grandes villes d'Asie</strong> : Tokyo, Delhi, Shanghai, Jakarta.</li>
        <li><strong>D'Afrique</strong> : Le Caire, Lagos, Kinshasa.</li>
        <li><strong>D'Amérique</strong> : New York, Mexico, São Paulo.</li>
        <li><strong>D'Europe</strong> : Londres, Paris, Istanbul (à cheval sur l'Europe et l'Asie).</li>
      </ul>
      <h4>Se repérer sur un planisphère</h4>
      <p>Un <strong>planisphère</strong> est une carte du monde à plat. L'<strong>équateur</strong> est une ligne imaginaire qui sépare l'hémisphère Nord et l'hémisphère Sud. Les <strong>tropiques</strong> et les <strong>cercles polaires</strong> sont d'autres repères.</p>
      <div class="regle">Une <strong>métropole</strong> est une très grande ville qui attire des habitants, des entreprises et des transports. Ne confonds pas ce mot avec « la métropole », employé parfois pour parler de la France d'Europe.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Placer les villes et les fleuves principaux.</li><li>Situer ta région sur une carte de France.</li><li>Situer les cinq départements et régions d'outre-mer.</li><li>Nommer les continents et les océans.</li></ul>`},
    {id: "deplacements-quotidiens", title: "Les déplacements quotidiens en France", content: `
      <h4>Se déplacer chaque jour</h4>
      <p>Une <strong>mobilité</strong> est un déplacement d'un lieu à un autre. Les <strong>mobilités quotidiennes</strong> ont lieu presque chaque jour : aller à l'école, au travail, faire des courses, pratiquer un sport, voir des amis.</p>
      <p>Les trajets entre le domicile et le travail sont les <strong>déplacements domicile-travail</strong>, aussi appelés <em>migrations pendulaires</em>. Comme un pendule, on part le matin et on revient le soir.</p>
      <h4>Les modes de transport</h4>
      <table><tr><th>Mode</th><th>Avantages</th><th>Limites</th></tr>
        <tr><td>Marche</td><td>Gratuite, bonne pour la santé, ne pollue pas</td><td>Adaptée aux petites distances</td></tr>
        <tr><td>Vélo, trottinette</td><td>Rapides en ville, peu de place</td><td>Besoin de pistes sûres</td></tr>
        <tr><td>Bus, tramway, métro</td><td>Transportent beaucoup de personnes</td><td>Horaires, lignes qui ne vont pas partout</td></tr>
        <tr><td>Train régional (TER, RER)</td><td>Évite les bouchons</td><td>Il faut une gare proche</td></tr>
        <tr><td>Voiture</td><td>Va presque partout, utile pour porter des charges</td><td>Coût, embouteillages, pollution</td></tr>
      </table>
      <p>En France, la voiture est le moyen le plus utilisé pour aller travailler : environ sept personnes sur dix la prennent.</p>
      <h4>Le choix dépend du lieu</h4>
      <ul>
        <li><strong>Au centre d'une grande ville</strong> : les transports en commun sont nombreux. Beaucoup de trajets se font à pied ou à vélo.</li>
        <li><strong>En banlieue</strong> : on utilise le RER, le train, le bus ou la voiture.</li>
        <li><strong>Dans une commune périurbaine</strong>, autour de la ville : les maisons sont loin des emplois, et la voiture est souvent nécessaire.</li>
        <li><strong>À la campagne ou en montagne</strong> : il y a peu de bus. Sans voiture, il est plus difficile de se soigner, d'étudier ou de travailler.</li>
      </ul>
      <p>Le choix dépend aussi de l'âge, de l'argent, de la santé et du handicap. Un trottoir abaissé, un ascenseur ou une annonce sonore aident tout le monde à circuler.</p>
      <h4>Les aménagements</h4>
      <p>Un <strong>aménagement</strong> est une transformation d'un lieu par les humains. Pour se déplacer, on construit des routes, des rocades (routes qui contournent une ville), des gares, des voies de bus et des pistes cyclables. Un <strong>parking relais</strong> permet de laisser sa voiture et de prendre le tramway ou le métro. Un lieu où l'on change de moyen de transport est un <strong>pôle d'échanges</strong>.</p>
      <div class="exemple">Exemple inventé : une infirmière habite un village à 25 km de l'hôpital. Elle roule 10 minutes jusqu'à une gare, puis prend un train pendant 20 minutes et marche 5 minutes. Durée totale : 10 + 20 + 5 = 35 minutes, sans compter l'attente. Elle utilise trois modes : c'est un trajet <strong>intermodal</strong>.</div>
      <div class="regle">Ne confonds pas un <strong>mode</strong> de transport (le train) et un <strong>réseau</strong> de transport (l'ensemble des lignes et des gares reliées entre elles).</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Décrire ton trajet avec les lieux, les modes et la durée.</li><li>Comparer les déplacements en ville et à la campagne.</li><li>Expliquer pourquoi tout le monde n'a pas les mêmes choix.</li></ul>`},
    {id: "deplacements-ailleurs", title: "Se déplacer au quotidien ailleurs dans le monde", content: `
      <h4>Pourquoi comparer ?</h4>
      <p>Partout, les habitants vont à l'école, au travail et au marché. Mais leurs moyens de transport dépendent de la taille de la ville, du relief, des revenus et des choix des responsables. Voici deux exemples.</p>
      <h4>Mexico, une ville immense</h4>
      <p>Mexico est la capitale du <strong>Mexique</strong>, en Amérique. Avec sa banlieue, elle compte plus de 20 millions d'habitants. La ville est entourée de montagnes.</p>
      <ul>
        <li>De nombreux habitants vivent loin du centre et des emplois. Certains passent plusieurs heures par jour dans les transports.</li>
        <li>Le <strong>métro</strong>, très fréquenté, transporte des millions de voyageurs chaque jour.</li>
        <li>Des <strong>minibus</strong> privés desservent les quartiers où les autres transports sont rares.</li>
        <li>Des bus rapides roulent sur des voies réservées.</li>
        <li>Des <strong>télécabines urbaines</strong> relient des quartiers construits sur les pentes au reste du réseau.</li>
        <li>Les embouteillages et la pollution de l'air sont de grands problèmes. Les voitures les plus polluantes n'ont pas le droit de rouler certains jours.</li>
      </ul>
      <p>Les symboles des stations de métro sont des dessins simples. Ils aident tous les voyageurs, même ceux qui ne lisent pas l'espagnol.</p>
      <h4>Les Pays-Bas, le pays du vélo</h4>
      <p>Les Pays-Bas sont un petit pays d'Europe, très plat et très peuplé. Le vélo y est un transport de tous les jours.</p>
      <ul>
        <li>Il y a plus de vélos que d'habitants.</li>
        <li>Les pistes cyclables sont nombreuses et souvent séparées des voitures.</li>
        <li>De grands parkings à vélos se trouvent près des gares. On combine facilement vélo et train.</li>
        <li>Beaucoup d'enfants vont à l'école à vélo.</li>
      </ul>
      <p>Ce n'est pas seulement grâce au terrain plat. Depuis les années 1970, des habitants et des communes ont choisi de donner plus de place au vélo.</p>
      <h4>Comparer</h4>
      <table><tr><th>Question</th><th>Mexico</th><th>Pays-Bas</th></tr>
        <tr><td>Espace</td><td>Ville gigantesque entourée de montagnes</td><td>Villes proches, terrain plat</td></tr>
        <tr><td>Transports typiques</td><td>Métro, minibus, télécabine, voiture</td><td>Vélo, train, tramway, voiture</td></tr>
        <tr><td>Difficultés</td><td>Distances, foule, pollution</td><td>Parkings à vélos pleins, routes chargées</td></tr>
        <tr><td>Solutions</td><td>Voies de bus, télécabines</td><td>Pistes séparées, parkings aux gares</td></tr>
      </table>
      <h4>Et dans d'autres lieux ?</h4>
      <p>Dans certaines régions rurales d'Afrique ou d'Asie, des enfants marchent longtemps pour aller à l'école, car il n'y a ni bus ni route goudronnée. À Venise, en Italie, on prend un bateau-bus. Il ne faut pas généraliser : dans un même pays, les habitants n'ont pas tous la même vie.</p>
      <div class="regle">Pour comparer deux lieux, pose les mêmes questions aux deux : Où ? Qui se déplace ? Pourquoi ? Comment ? Combien de temps ? Avec quelles difficultés ?</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Situer Mexico et les Pays-Bas sur un planisphère.</li><li>Comparer leurs transports avec ceux de ta commune.</li><li>Expliquer l'effet du relief, de la distance et des aménagements.</li></ul>`},
    {id: "ville-en-ville", title: "Se déplacer de ville en ville", content: `
      <h4>Des villes reliées par des réseaux</h4>
      <p>On voyage d'une ville à une autre pour le travail, les études, les vacances, la famille ou les soins. Un <strong>réseau de transport</strong> est formé de <strong>lignes</strong> (routes, voies ferrées, lignes aériennes) et de <strong>nœuds</strong> (gares, ports, aéroports, échangeurs).</p>
      <h4>Différents types de mobilités</h4>
      <table><tr><th>Mobilité</th><th>Exemple</th></tr>
        <tr><td>Quotidienne</td><td>Aller à l'école ou au travail</td></tr>
        <tr><td>Professionnelle</td><td>Partir deux jours dans une autre ville pour une réunion</td></tr>
        <tr><td>Touristique</td><td>Passer une semaine de vacances à la mer</td></tr>
        <tr><td>Résidentielle</td><td>Déménager dans une autre commune</td></tr>
        <tr><td>Migration internationale</td><td>S'installer dans un autre pays pour travailler, étudier, rejoindre sa famille ou fuir un danger</td></tr>
      </table>
      <h4>En France</h4>
      <ul>
        <li>Les <strong>autoroutes</strong> relient les grandes villes.</li>
        <li>Le <strong>TGV</strong> (train à grande vitesse) roule à environ 300 km/h sur des lignes spéciales. La première ligne, entre Paris et Lyon, a ouvert en <strong>1981</strong>. Le trajet dure aujourd'hui environ 2 heures.</li>
        <li>Beaucoup de lignes rapides partent de Paris. Le réseau a la forme d'une étoile. Aller d'une région à une autre sans passer par Paris peut être plus long.</li>
        <li>L'avion relie le continent à la Corse et à l'outre-mer. On va aussi en Corse en bateau.</li>
      </ul>
      <h4>En Europe</h4>
      <ul>
        <li>Le <strong>tunnel sous la Manche</strong>, ouvert en 1994, relie la France et l'Angleterre. Il mesure environ 50 km.</li>
        <li>Des trains rapides relient par exemple Paris à Londres, Bruxelles, Amsterdam ou Barcelone.</li>
        <li>Dans l'<strong>espace Schengen</strong>, on passe normalement les frontières sans contrôle systématique. Mais plusieurs pays ont remis des contrôles pour un temps. Il faut tout de même avoir une pièce d'identité.</li>
      </ul>
      <h4>Dans le monde</h4>
      <p>L'avion permet de changer de continent en quelques heures. Les très grands aéroports sont des <strong>hubs</strong> : les voyageurs y changent d'avion. Exemples : Paris-Charles-de-Gaulle, Londres, Dubaï, Atlanta. Les marchandises voyagent surtout par la mer, sur de grands navires à conteneurs. En France, Le Havre et Marseille-Fos sont de grands ports.</p>
      <h4>Comparer des trajets</h4>
      <div class="exemple">Paris-Lyon, environ 460 km par la route. En voiture : environ 4 h 30 sans bouchon. En TGV : environ 2 h de gare à gare. En avion : environ 1 h de vol, mais il faut ajouter le trajet vers l'aéroport, les contrôles et l'attente. Pour comparer, on compte la durée <strong>de porte à porte</strong>.</div>
      <h4>Des villes bien reliées, d'autres moins</h4>
      <p>Une ville proche d'une gare TGV, d'une autoroute ou d'un aéroport est plus <strong>accessible</strong>. Elle attire plus facilement des touristes et des entreprises. Une petite ville éloignée peut se sentir <strong>enclavée</strong>, c'est-à-dire mal reliée aux autres.</p>
      <p>Une nouvelle ligne fait gagner du temps. Mais elle coûte cher, utilise des terres agricoles et peut faire du bruit ou couper un milieu naturel. Avant de construire, on demande donc l'avis des habitants.</p>
      <div class="regle">Le plus rapide n'est pas toujours le meilleur choix. Pour décider, on compare la durée, le prix, le confort et la pollution.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Lire une carte de réseau : lignes, nœuds, légende.</li><li>Décrire un itinéraire entre deux villes.</li><li>Comparer deux moyens de transport avec plusieurs critères.</li></ul>`},
    {id: "transports-durables", title: "Transports et développement durable", content: `
      <h4>Le développement durable</h4>
      <p>Le <strong>développement durable</strong> cherche à répondre aux besoins d'aujourd'hui sans empêcher les générations futures de répondre aux leurs. Il relie trois domaines : l'<strong>environnement</strong>, la <strong>société</strong> (la vie des personnes) et l'<strong>économie</strong> (les emplois, les coûts).</p>
      <h4>Les problèmes causés par les transports</h4>
      <ul>
        <li><strong>La pollution de l'air</strong> : des véhicules rejettent des gaz et des particules qui abîment la santé.</li>
        <li><strong>Le réchauffement climatique</strong> : l'essence, le gazole et le kérosène des avions viennent du pétrole. Ils rejettent du dioxyde de carbone (CO<sub>2</sub>). En France, les transports sont le premier secteur pour les rejets de gaz à effet de serre : environ un tiers.</li>
        <li><strong>Le bruit</strong>, les accidents et les embouteillages.</li>
        <li><strong>L'espace occupé</strong> par les routes et les parkings.</li>
      </ul>
      <h4>Des solutions</h4>
      <table><tr><th>Solution</th><th>Comment elle aide</th></tr>
        <tr><td>Marche et vélo</td><td>Pas de gaz rejeté pendant le trajet, et bon pour la santé</td></tr>
        <tr><td>Transports en commun</td><td>Un seul véhicule pour beaucoup de voyageurs</td></tr>
        <tr><td>Covoiturage</td><td>Plusieurs personnes partagent une voiture pour un même trajet</td></tr>
        <tr><td>Autopartage</td><td>Plusieurs personnes utilisent une même voiture à des moments différents</td></tr>
        <tr><td>Voiture électrique</td><td>Pas de gaz d'échappement, moins de CO<sub>2</sub> au total en France</td></tr>
        <tr><td>Ville plus proche</td><td>Écoles, magasins et emplois plus près des logements : moins de longs trajets</td></tr>
        <tr><td>Télétravail</td><td>Certaines personnes travaillent chez elles quelques jours</td></tr>
      </table>
      <p>La voiture électrique n'est pas parfaite. Sa batterie demande des métaux et de l'énergie pour être fabriquée. Il faut aussi la <strong>recycler</strong>. Elle prend autant de place qu'une autre voiture.</p>
      <h4>De nouvelles formes de mobilités</h4>
      <p>Vélos à assistance électrique, trottinettes électriques, vélos en <strong>libre-service</strong> (on les loue pour un trajet), covoiturage et autopartage se développent. Ils posent des questions : la sécurité, le partage de la rue avec les piétons, le stationnement et le prix. En France, il faut avoir au moins 14 ans pour conduire une trottinette électrique.</p>
      <h4>Recycler les véhicules</h4>
      <p>Une voiture trop vieille va dans un centre spécialisé. On retire les liquides dangereux, puis on récupère des pièces et on recycle les métaux. Les pneus usés peuvent servir à fabriquer des sols d'aires de jeux. Les métaux des batteries peuvent aussi être récupérés.</p>
      <h4>Calculer l'effet du covoiturage</h4>
      <div class="exemple">Quatre voisins vont au même endroit. S'ils prennent chacun leur voiture, il y a 4 voitures. S'ils covoiturent, il y a 1 voiture. On enlève 4 - 1 = 3 voitures de la route.</div>
      <h4>Qui agit ?</h4>
      <ul>
        <li><strong>Les habitants</strong> choisissent leur moyen de transport, quand c'est possible.</li>
        <li><strong>Les communes et les métropoles</strong> créent des lignes de bus et des pistes cyclables.</li>
        <li><strong>Les régions</strong> organisent les trains régionaux.</li>
        <li><strong>L'État et l'Union européenne</strong> fixent des règles.</li>
        <li><strong>Les entreprises</strong> inventent des véhicules moins polluants et organisent les livraisons.</li>
      </ul>
      <p>Les solutions doivent être justes. Une famille de la campagne sans bus ne peut pas abandonner sa voiture aussi facilement qu'une famille du centre-ville.</p>
      <div class="regle">Pour une même distance, un voyageur en train rejette en France beaucoup moins de CO<sub>2</sub> qu'un voyageur seul en voiture à essence ou en avion.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Définir développement durable et covoiturage.</li><li>Expliquer deux problèmes causés par les transports.</li><li>Proposer une solution adaptée à un lieu et donner sa limite.</li></ul>`},
    {id: "reseau-internet", title: "L'Internet, un monde de réseaux", content: `
      <h4>Internet, c'est quoi ?</h4>
      <p><strong>Internet</strong> est un immense réseau qui relie des réseaux et des appareils dans le monde entier : ordinateurs, téléphones, tablettes, objets connectés. Il est né de recherches menées aux États-Unis à partir de la fin des années 1960.</p>
      <p>Le <strong>Web</strong> est un service qui utilise Internet. Ce sont les pages et les sites reliés par des liens. Il a été inventé vers 1989-1990 par Tim Berners-Lee, au CERN, près de Genève. Le courrier électronique, les appels vidéo et les jeux en ligne sont d'autres services qui passent par Internet.</p>
      <h4>Un réseau bien réel</h4>
      <p>On dit que les données sont « dans le nuage ». En réalité, elles passent par des objets et des bâtiments :</p>
      <table><tr><th>Élément</th><th>Rôle</th></tr>
        <tr><td>Box et routeurs</td><td>Ils dirigent les données vers la bonne destination.</td></tr>
        <tr><td>Câbles en fibre optique</td><td>Ils transportent très vite les données sous forme de lumière.</td></tr>
        <tr><td><strong>Câbles sous-marins</strong></td><td>Posés au fond des mers, ils relient les continents. Presque tous les échanges entre continents passent par eux.</td></tr>
        <tr><td>Antennes</td><td>Elles relient les téléphones sans fil.</td></tr>
        <tr><td>Satellites</td><td>Ils aident à connecter des lieux isolés.</td></tr>
        <tr><td><strong>Centres de données</strong></td><td>De grands bâtiments remplis d'ordinateurs, les <strong>serveurs</strong>, qui gardent et envoient les informations.</td></tr>
      </table>
      <div class="exemple">Trajet d'un message de Marseille à New York : téléphone → antenne ou box → câbles terrestres → câble sous-marin dans l'Atlantique → centre de données → réseau américain → ordinateur de la personne. Tout cela prend moins d'une seconde.</div>
      <h4>Où se trouvent les équipements ?</h4>
      <p>Les câbles et les centres de données sont plus nombreux en Amérique du Nord, en Europe et en Asie de l'Est. En France, <strong>Marseille</strong> est un point important : de nombreux câbles de la Méditerranée y arrivent. La région parisienne possède beaucoup de centres de données.</p>
      <p>Un câble peut être abîmé par une ancre de bateau ou un tremblement de terre. Une région peut alors avoir une connexion plus lente ou coupée.</p>
      <h4>Internet et l'environnement</h4>
      <ul>
        <li>Les centres de données consomment beaucoup d'électricité. Certains utilisent aussi beaucoup d'eau pour refroidir les machines.</li>
        <li>Fabriquer un téléphone demande de l'énergie et de nombreux métaux.</li>
        <li>Les appareils jetés deviennent des déchets électroniques.</li>
      </ul>
      <p>Pour réduire ces effets, on peut garder ses appareils plus longtemps, les réparer, les recycler, et éviter de laisser tourner des vidéos que l'on ne regarde pas.</p>
      <div class="regle">Le piège : Internet et le Web ne sont pas la même chose. Internet est le réseau. Le Web est un des services qui l'utilisent.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Expliquer pourquoi Internet est un réseau matériel.</li><li>Décrire le trajet d'un message.</li><li>Lire une carte des câbles sous-marins.</li></ul>`},
    {id: "habitant-connecte", title: "Un habitant connecté au monde", content: `
      <h4>Internet dans la vie quotidienne</h4>
      <table><tr><th>Domaine</th><th>Exemples d'usages</th></tr>
        <tr><td>Communiquer</td><td>Message, appel vidéo avec une famille lointaine</td></tr>
        <tr><td>S'informer, apprendre</td><td>Journal en ligne, encyclopédie, cours, cahier de textes</td></tr>
        <tr><td>Acheter et vendre</td><td>Commande livrée à la maison ou en point relais</td></tr>
        <tr><td>Se déplacer</td><td>Carte numérique, horaires, billet de train</td></tr>
        <tr><td>Travailler</td><td>Télétravail, réunion à distance</td></tr>
        <tr><td>Se soigner</td><td>Rendez-vous, consultation vidéo</td></tr>
        <tr><td>Faire des démarches</td><td>Impôts, inscription, carte d'identité</td></tr>
        <tr><td>Se distraire</td><td>Musique, films, jeux</td></tr>
      </table>
      <h4>Un nouveau rapport à l'espace et au temps</h4>
      <ul>
        <li><strong>L'immédiateté</strong> : un message arrive presque aussitôt, même à l'autre bout du monde.</li>
        <li><strong>La proximité</strong> : on peut se sentir proche d'une personne qui vit très loin.</li>
        <li>La distance ne disparaît pas complètement : un colis commandé voyage toujours en camion, en bateau ou en avion.</li>
        <li>Les <strong>fuseaux horaires</strong> comptent encore. Quand il est 15 h à Paris en hiver, il est 9 h à New York et 23 h à Tokyo.</li>
      </ul>
      <div class="exemple">En hiver, Tokyo a 8 heures d'avance sur Paris. Si tu appelles un cousin à Tokyo à 16 h, heure de Paris, il est 16 + 8 = 24, donc minuit chez lui !</div>
      <h4>Des avantages et des difficultés</h4>
      <p>Internet fait gagner du temps, aide à créer et à partager. Il peut aussi remplacer des guichets ou des magasins de proximité. Il peut prendre trop de temps, gêner le sommeil et isoler certaines personnes.</p>
      <h4>Internet et la citoyenneté</h4>
      <p>Avec Internet, un citoyen peut s'informer, donner son avis, signer une pétition ou répondre à une consultation de sa commune. Mais de fausses informations circulent très vite et peuvent influencer des électeurs. Les personnes sans connexion participent moins facilement.</p>
      <h4>Être un citoyen responsable en ligne</h4>
      <ul>
        <li><strong>Protéger ses informations</strong> : on ne donne pas à un inconnu son nom, son adresse, son école, ses photos ou ses mots de passe.</li>
        <li><strong>Laisser peu de traces</strong> : les sites enregistrent des informations sur nos visites. Une image publiée peut être copiée et rester longtemps en ligne.</li>
        <li><strong>Respecter les autres</strong> : on demande l'accord d'une personne avant de publier sa photo. Pour un enfant, il faut aussi l'accord écrit de ses parents. Les insultes et le harcèlement sont interdits par la loi, aussi sur Internet.</li>
        <li><strong>Vérifier</strong> : une information peut être fausse ou ancienne.</li>
        <li><strong>Demander de l'aide</strong> : en cas de message inquiétant, on garde une preuve, on ne répond pas et on parle à un adulte.</li>
      </ul>
      <h4>Chercher une information : la méthode</h4>
      <p>1. Je choisis des mots-clés précis. 2. Je regarde l'adresse et l'auteur du site. 3. Je vérifie la date. 4. Je compare avec une autre source fiable. 5. J'écris l'idée avec mes mots et je note la source.</p>
      <div class="regle">Le premier résultat d'un moteur de recherche n'est pas toujours le meilleur. Il peut s'agir d'une publicité.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Classer les usages d'Internet.</li><li>Expliquer les mots immédiateté et fuseau horaire.</li><li>Citer quatre règles pour utiliser Internet en sécurité.</li></ul>`},
    {id: "inegalites-internet", title: "Des habitants inégalement connectés", content: `
      <h4>La fracture numérique</h4>
      <p>La <strong>fracture numérique</strong> est l'inégalité entre les personnes qui peuvent utiliser facilement Internet et celles qui ne le peuvent pas. En 2026, environ <strong>trois habitants du monde sur quatre</strong> utilisent Internet. Environ un sur quatre ne l'utilise pas : cela fait environ 2 milliards de personnes.</p>
      <h4>Des inégalités dans le monde</h4>
      <ul>
        <li>En Europe et en Amérique du Nord, la grande majorité des habitants sont connectés.</li>
        <li>En <strong>Afrique</strong>, moins de la moitié des habitants utilisent Internet. La situation change beaucoup d'un pays à l'autre.</li>
        <li>Dans le monde, les citadins sont plus souvent connectés que les habitants des campagnes.</li>
        <li>Les jeunes sont souvent plus connectés que les personnes âgées.</li>
        <li>Dans certains pays, les filles et les femmes ont moins accès à Internet que les hommes.</li>
      </ul>
      <h4>Pourquoi ces différences ?</h4>
      <table><tr><th>Cause</th><th>Exemple</th></tr>
        <tr><td>Équipement du territoire</td><td>Pas d'antenne, pas de câble ou pas d'électricité</td></tr>
        <tr><td>Argent</td><td>Téléphone ou abonnement trop cher</td></tr>
        <tr><td>Connaissances</td><td>Difficulté à lire ou à utiliser un ordinateur</td></tr>
        <tr><td>Langue</td><td>Peu de pages dans la langue parlée</td></tr>
        <tr><td>Choix politiques</td><td>Des gouvernements coupent ou contrôlent Internet, et bloquent des sites</td></tr>
      </table>
      <h4>Et en France ?</h4>
      <p>La plupart des foyers ont Internet et la fibre se développe. Pourtant, des inégalités restent :</p>
      <ul>
        <li>Dans une <strong>zone blanche</strong>, le téléphone mobile ne capte pas. Ce sont souvent des zones de montagne ou de campagne.</li>
        <li>Certaines communes d'outre-mer, par exemple dans l'intérieur de la Guyane, sont difficiles à relier.</li>
        <li>Certaines familles partagent un seul téléphone pour plusieurs enfants.</li>
        <li>Des personnes ont du mal à utiliser les outils numériques : on parle d'<strong>illectronisme</strong>.</li>
      </ul>
      <p>Être mal connecté rend plus difficile une inscription, une recherche d'emploi, une démarche ou un devoir scolaire.</p>
      <h4>Des solutions</h4>
      <ul>
        <li>Installer des câbles, des antennes et parfois des satellites.</li>
        <li>Prêter ou vendre à bas prix du matériel réparé.</li>
        <li>Ouvrir des lieux où l'on peut se connecter et se faire aider : bibliothèques, maisons France services.</li>
        <li>Former les habitants.</li>
        <li>Garder des guichets et un accueil par téléphone.</li>
      </ul>
      <div class="exemple">Lire une carte : si un pays est en couleur foncée avec la légende « plus de 90 % », cela veut dire que plus de 90 habitants sur 100 utilisent Internet. Cela ne dit pas qu'ils ont tous une connexion rapide.</div>
      <div class="regle">Avoir un téléphone ne suffit pas toujours. Pour être vraiment connecté, il faut un appareil, un réseau, de quoi payer et savoir s'en servir.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Définir fracture numérique et zone blanche.</li><li>Lire une carte de l'accès à Internet.</li><li>Donner trois causes d'inégalité et deux solutions.</li></ul>`},
    {id: "nature-en-ville", title: "La place de la nature en ville", content: `
      <h4>Mieux habiter</h4>
      <p><strong>Habiter</strong> un lieu, ce n'est pas seulement y avoir un logement. C'est aussi s'y déplacer, y travailler, y apprendre, s'y détendre et y rencontrer des personnes. <strong>Mieux habiter</strong>, c'est rendre ces lieux plus agréables, plus sains, plus justes et plus respectueux de l'environnement.</p>
      <h4>Où trouve-t-on la nature en ville ?</h4>
      <ul>
        <li>les parcs, les jardins publics et les squares ;</li>
        <li>les arbres des rues et des cours d'école ;</li>
        <li>les berges d'une rivière ou d'un canal ;</li>
        <li>les toits et les murs végétalisés ;</li>
        <li>les <strong>jardins partagés</strong>, cultivés ensemble par des habitants ;</li>
        <li>les friches, des terrains abandonnés où les plantes poussent librement.</li>
      </ul>
      <h4>À quoi sert-elle ?</h4>
      <table><tr><th>Bienfait</th><th>Explication</th></tr>
        <tr><td>Rafraîchir</td><td>Les arbres font de l'ombre et rejettent de la vapeur d'eau. Le béton et le goudron gardent la chaleur : ils créent un <strong>îlot de chaleur</strong>.</td></tr>
        <tr><td>Absorber la pluie</td><td>L'eau entre dans la terre, mais coule sur le goudron. Un sol végétal limite donc les inondations.</td></tr>
        <tr><td>Accueillir des animaux</td><td>Oiseaux, hérissons et insectes trouvent nourriture et abris : c'est bon pour la <strong>biodiversité</strong>.</td></tr>
        <tr><td>Aider la santé</td><td>On marche, on joue, on se repose au calme.</td></tr>
        <tr><td>Créer des liens</td><td>Les habitants se rencontrent.</td></tr>
      </table>
      <h4>Relier les espaces verts</h4>
      <p>Un petit parc isolé ne suffit pas à toutes les espèces. Un <strong>corridor écologique</strong> est un passage de nature, comme une haie, une rangée d'arbres ou une berge. Il permet aux animaux et aux plantes de circuler. L'ensemble forme une <strong>trame verte</strong>. Avec les rivières et les mares, on parle de trame verte et bleue.</p>
      <h4>Des exemples d'aménagements</h4>
      <ul>
        <li>À <strong>Lyon</strong>, des parkings le long du Rhône ont été remplacés par des promenades, des jardins et des pistes cyclables dans les années 2000.</li>
        <li>À <strong>Paris</strong>, une ancienne voie ferrée est devenue une longue promenade plantée, la Coulée verte.</li>
        <li>Dans beaucoup d'écoles, on remplace une partie du goudron par de la terre, des arbres et des copeaux.</li>
      </ul>
      <p>Les <strong>circulations douces</strong> sont les déplacements sans moteur, comme la marche et le vélo. On les installe souvent près des espaces verts.</p>
      <h4>Agir à plusieurs échelles</h4>
      <ul>
        <li><strong>Quartier</strong> : un jardin partagé, une rue plantée d'arbres.</li>
        <li><strong>Commune</strong> : un nouveau parc, des cours d'école plus vertes.</li>
        <li><strong>Métropole</strong> : des pistes cyclables et des berges qui relient plusieurs communes.</li>
        <li><strong>Région</strong> : des corridors protégés entre les villes et les forêts, des parcs naturels régionaux.</li>
      </ul>
      <h4>Des choix à discuter</h4>
      <p>La place est limitée. Sur un même terrain, certains veulent un parc, d'autres des logements, des commerces ou un parking. Le conseil municipal décide, souvent après avoir consulté les habitants. Un parc doit aussi être entretenu : arrosage, propreté, sécurité. Et il doit être accessible à tous les quartiers.</p>
      <div class="exemple">Comparer avant et après : avant, je vois des voitures et du goudron ; après, je vois des arbres, des bancs et des piétons. Je cherche ensuite qui gagne et qui peut être gêné par le changement.</div>
      <div class="regle">Une pelouse rase n'abrite que peu d'espèces. Une haie variée, des herbes hautes et des fleurs accueillent davantage d'animaux.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Citer trois lieux de nature en ville et trois bienfaits.</li><li>Expliquer îlot de chaleur et corridor écologique.</li><li>Proposer un aménagement pour ton quartier.</li></ul>`},
    {id: "recycler", title: "Réduire, trier et recycler les déchets", content: `
      <h4>Que deviennent nos déchets ?</h4>
      <p>Un <strong>déchet</strong> est un objet ou une matière dont on se débarrasse. En France, les communes collectent plus de 500 kg de déchets par habitant et par an, si l'on compte aussi la déchèterie. Après la collecte, il y a plusieurs chemins :</p>
      <ul>
        <li>le <strong>recyclage</strong> : la matière sert à fabriquer de nouveaux objets ;</li>
        <li>le <strong>compostage</strong> ou la production de biogaz pour les restes de nourriture et les végétaux ;</li>
        <li>l'<strong>incinération</strong> : on brûle les déchets, parfois pour produire de la chaleur ou de l'électricité ;</li>
        <li>l'<strong>enfouissement</strong> : on les met dans une décharge contrôlée.</li>
      </ul>
      <h4>Bien trier</h4>
      <table><tr><th>Déchet</th><th>Où le mettre en général ?</th></tr>
        <tr><td>Emballages en carton, en plastique et en métal, papiers</td><td>Bac de tri, souvent à couvercle jaune</td></tr>
        <tr><td>Bouteilles, pots et bocaux en verre</td><td>Conteneur à verre</td></tr>
        <tr><td>Épluchures, restes de repas</td><td>Composteur ou bac à biodéchets</td></tr>
        <tr><td>Piles, ampoules, appareils électriques</td><td>Magasin ou déchèterie</td></tr>
        <tr><td>Vêtements</td><td>Borne spéciale ou association</td></tr>
        <tr><td>Meubles, gravats, peinture</td><td>Déchèterie</td></tr>
        <tr><td>Le reste</td><td>Poubelle ordinaire</td></tr>
      </table>
      <p>Les couleurs peuvent changer selon la commune : on lit toujours les consignes locales.</p>
      <h4>Le voyage d'une bouteille en verre</h4>
      <div class="exemple">Je la dépose dans le conteneur → un camion la transporte → on enlève les bouchons et les objets étrangers → on casse le verre en petits morceaux → on le fait fondre dans un four → on fabrique une nouvelle bouteille.</div>
      <p>Le verre peut être recyclé de très nombreuses fois. Une fibre de papier, elle, s'abîme un peu à chaque recyclage. Tous les plastiques ne se recyclent pas facilement.</p>
      <h4>Recycler, c'est plus que trier</h4>
      <p>Le tri ne suffit pas : il faut des centres de tri, des usines et des acheteurs pour la matière recyclée. Le recyclage consomme aussi de l'eau et de l'énergie. Le déchet le moins polluant est donc celui que l'on ne produit pas. On agit dans cet ordre :</p>
      <ul>
        <li><strong>Réduire</strong> : acheter seulement le nécessaire, choisir peu d'emballages, éviter de gaspiller la nourriture.</li>
        <li><strong>Réutiliser et réparer</strong> : donner, vendre d'occasion, recoudre, utiliser une gourde.</li>
        <li><strong>Recycler</strong> : trier ce qui ne peut plus servir.</li>
      </ul>
      <p>Dans une <strong>ressourcerie</strong> ou une recyclerie, des objets sont récupérés, réparés et revendus à petit prix. Cela crée aussi des emplois. Un bâtiment ou un terrain peut également avoir une deuxième vie : une ancienne usine peut devenir une école ou un centre culturel.</p>
      <h4>Qui agit ?</h4>
      <p>Les habitants trient. La commune ou l'intercommunalité organise la collecte. Les entreprises choisissent leurs emballages. L'État et l'Union européenne fixent des règles.</p>
      <div class="regle">Le verre de table cassé et la vaisselle ne vont pas dans le conteneur à verre : ils ne fondent pas comme les bouteilles.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Trier des déchets courants.</li><li>Expliquer les étapes du recyclage du verre.</li><li>Classer des gestes : réduire, réutiliser, recycler.</li></ul>`},
    {id: "ecoquartier", title: "Habiter un écoquartier", content: `
      <h4>Qu'est-ce qu'un écoquartier ?</h4>
      <p>Un <strong>écoquartier</strong> est un quartier construit ou rénové pour respecter l'environnement et offrir une bonne qualité de vie à des habitants différents. Il suit les trois domaines du développement durable : environnement, société, économie.</p>
      <h4>Ses caractéristiques</h4>
      <table><tr><th>Sujet</th><th>Ce qu'on peut trouver</th></tr>
        <tr><td>Énergie</td><td>Murs bien isolés, grandes fenêtres au sud, panneaux solaires, chauffage partagé</td></tr>
        <tr><td>Eau</td><td>Récupération de la pluie, bassins et fossés plantés</td></tr>
        <tr><td>Nature</td><td>Parc, toits végétalisés, jardins partagés</td></tr>
        <tr><td>Déplacements</td><td>Tramway ou bus proches, pistes cyclables, peu de voitures</td></tr>
        <tr><td>Déchets</td><td>Tri, compost collectif</td></tr>
        <tr><td>Vie sociale</td><td>Logements pour des familles aux revenus différents : c'est la <strong>mixité sociale</strong></td></tr>
        <tr><td>Activités</td><td>École, commerces, bureaux et lieux de loisirs proches</td></tr>
      </table>
      <p>Une bonne <strong>isolation</strong> garde la chaleur en hiver et la fraîcheur en été. On utilise donc moins d'énergie. Construire sur une ancienne zone d'usines évite de prendre de nouvelles terres agricoles.</p>
      <h4>Des exemples</h4>
      <ul>
        <li>Le quartier <strong>De Bonne</strong>, à Grenoble, a été construit sur une ancienne caserne militaire.</li>
        <li>Le quartier <strong>Clichy-Batignolles</strong>, à Paris, est organisé autour d'un grand parc, sur d'anciens terrains ferroviaires.</li>
        <li>Le quartier <strong>Vauban</strong>, à Fribourg, en Allemagne, limite fortement la place des voitures.</li>
      </ul>
      <p>En France, l'État donne un <strong>label</strong> « ÉcoQuartier » à des projets qui suivent ses critères. Un label est une marque qui garantit certaines qualités.</p>
      <h4>Qui décide et qui participe ?</h4>
      <p>Les <strong>acteurs</strong> sont les personnes et les groupes qui agissent sur un territoire : les élus de la commune ou de la métropole, les architectes, les urbanistes, les entreprises, les associations et les habitants. Ils n'ont pas toujours le même avis. On organise des réunions pour en discuter.</p>
      <h4>Des limites</h4>
      <ul>
        <li>Construire du neuf consomme des matériaux et de l'énergie. Rénover l'ancien est souvent une bonne solution.</li>
        <li>Certains logements peuvent être chers.</li>
        <li>Les habitants doivent aussi changer leurs habitudes. Un immeuble économe ne suffit pas si l'on laisse les fenêtres ouvertes avec le chauffage.</li>
        <li>Tous les quartiers ont besoin d'être améliorés, pas seulement les nouveaux.</li>
      </ul>
      <h4>Imaginer l'avenir d'un quartier</h4>
      <p>L'avenir n'est pas écrit d'avance. Un <strong>scénario</strong> est une histoire possible du futur, construite à partir de ce que l'on observe aujourd'hui. Pour un même quartier en 2050, on peut en comparer deux :</p>
      <ul>
        <li><strong>Si rien ne change</strong> : plus de voitures, plus de goudron, des étés très chauds.</li>
        <li><strong>Si l'on agit</strong> : plus d'arbres, des logements rénovés, des bus et des vélos.</li>
      </ul>
      <p>Comparer des scénarios aide les habitants et les élus à choisir.</p>
      <div class="exemple">Étudier un écoquartier : 1. Je le situe dans la ville. 2. J'observe le plan : bâtiments, parc, transports. 3. Je cherche ce qui concerne l'eau, l'énergie et les déchets. 4. Je lis l'avis d'un habitant. 5. Je donne les points forts et les limites.</div>
      <div class="regle">Quelques arbres ne suffisent pas à faire un écoquartier. Il faut aussi penser à l'énergie, à l'eau, aux transports, aux déchets et à la vie des habitants.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Définir écoquartier et mixité sociale.</li><li>Repérer sur un plan au moins quatre caractéristiques.</li><li>Imaginer trois améliorations pour ton quartier et dire qui peut agir.</li></ul>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["habiter-geographe","cartes-echelles","reperes-france-monde","deplacements-quotidiens"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["deplacements-ailleurs","ville-en-ville","transports-durables"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["reseau-internet","habitant-connecte","inegalites-internet"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["nature-en-ville","recycler"]},
    {"id":"p5","label":"Période 5","dates":"Mai–Juin","themeIds":["ecoquartier"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["habiter-geographe","cartes-echelles","reperes-france-monde","deplacements-quotidiens","deplacements-ailleurs","ville-en-ville","transports-durables","reseau-internet","habitant-connecte","inegalites-internet","nature-en-ville","recycler","ecoquartier"]}
  ]
};
