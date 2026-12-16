// Sciences CM1
COURS["sciences-cm1"] = {
  label: "Sciences CM1",
  shortLabel: "Sciences",
  icon: "🌱",
  level: "CM1",
  color: "sciences",
  cardClass: "sciences-cm1",
  themeClass: "sciences-theme",
  badgeClass: "badge-cm1",
  desc: "Vivant · Matière · Corps · Lumière",
  themes: [
    {id: "vivant-cm1", title: "Le monde vivant", content: `
      <h4>Qu'est-ce que le vivant ?</h4>
      <p>Un être vivant <strong>naît, se nourrit, respire, grandit, se reproduit et meurt</strong>. Une pierre ne fait rien de tout ça : elle n'est pas vivante.</p>
      <h4>Les grands groupes du vivant</h4>
      <table><tr><th>Groupe</th><th>Caractéristiques</th><th>Exemples</th></tr>
        <tr><td>Animaux</td><td>Se déplacent, se nourrissent d'autres êtres vivants</td><td>Lion, grenouille, papillon, baleine</td></tr>
        <tr><td>Végétaux</td><td>Fabriquent leur nourriture grâce à la lumière</td><td>Chêne, rose, algue, blé</td></tr>
        <tr><td>Champignons</td><td>Ni animal ni végétal ; absorbent la matière organique</td><td>Champignon de Paris, moisissure</td></tr>
        <tr><td>Micro-organismes</td><td>Invisibles à l'œil nu</td><td>Bactéries, levures, virus</td></tr>
      </table>
      <h4>Classer les animaux vertébrés</h4>
      <table><tr><th>Classe</th><th>Caractéristiques</th><th>Exemples</th></tr>
        <tr><td>Mammifères</td><td>Poils, vivipares, allaitent leurs petits</td><td>Chat, dauphin, humain, chauve-souris</td></tr>
        <tr><td>Oiseaux</td><td>Plumes, bec, ovipares, ailes</td><td>Aigle, pingouin, colibri</td></tr>
        <tr><td>Reptiles</td><td>Écailles, ovipares (en général), sang froid</td><td>Lézard, tortue, crocodile</td></tr>
        <tr><td>Amphibiens</td><td>Peau nue humide, vie aquatique (larve) puis terrestre</td><td>Grenouille, salamandre, triton</td></tr>
        <tr><td>Poissons</td><td>Écailles, branchies, nageoires</td><td>Truite, requin, carpe</td></tr>
      </table>
      <h4>La reproduction animale</h4>
      <ul>
        <li><strong>Ovipare</strong> : l'animal pond des œufs (oiseaux, reptiles, poissons, amphibiens, insectes).</li>
        <li><strong>Vivipare</strong> : le petit se développe dans le ventre de la mère (mammifères, quelques reptiles).</li>
        <li><strong>Ovovivipare</strong> : l'œuf se développe dans le corps de la mère sans placenta (requin, vipère).</li>
      </ul>
      <h4>La croissance et la vie d'une plante</h4>
      <ul>
        <li>Une plante à fleurs comprend : <strong>racines</strong> (ancrent et absorbent l'eau), <strong>tige</strong> (transporte l'eau et les nutriments), <strong>feuilles</strong> (photosynthèse), <strong>fleurs</strong> (reproduction), <strong>fruits/graines</strong>.</li>
        <li>La graine germe si elle dispose d'eau, de chaleur et d'air (pas besoin de lumière pour germer).</li>
        <li><strong>Photosynthèse</strong> : lumière + eau + CO₂ → sucre (énergie) + oxygène (rejeté dans l'air).</li>
      </ul>
      <h4>Les chaînes alimentaires</h4>
      <p>Producteurs (végétaux) → Consommateurs primaires (herbivores) → Consommateurs secondaires (carnivores) → Décomposeurs (bactéries, champignons qui recyclent la matière).</p>
      <div class="exemple">Salade → limace → hérisson → renard → décomposeurs</div>
      <div class="regle">🔑 Les plantes sont à la base de toutes les chaînes alimentaires. Elles captent l'énergie solaire et produisent l'oxygène que tous les êtres vivants respirent.</div>`},
    {id: "matiere-cm1", title: "La matière — états et transformations", content: `
      <h4>Les trois états de la matière</h4>
      <table><tr><th>État</th><th>Forme</th><th>Volume</th><th>Exemples</th></tr>
        <tr><td>Solide</td><td>Propre (ne change pas)</td><td>Fixe</td><td>Glace, bois, métal, sel</td></tr>
        <tr><td>Liquide</td><td>Prend la forme du récipient</td><td>Fixe</td><td>Eau, jus, huile, mercure</td></tr>
        <tr><td>Gaz</td><td>Occupe tout l'espace</td><td>Variable (expansible)</td><td>Air, vapeur d'eau, CO₂</td></tr>
      </table>
      <h4>Les changements d'état de l'eau</h4>
      <table><tr><th>Changement d'état</th><th>Sens</th><th>Température (eau)</th></tr>
        <tr><td>Fusion</td><td>Solide → Liquide</td><td>0°C</td></tr>
        <tr><td>Solidification (congélation)</td><td>Liquide → Solide</td><td>0°C</td></tr>
        <tr><td>Vaporisation (ébullition)</td><td>Liquide → Gaz</td><td>100°C</td></tr>
        <tr><td>Condensation (liquéfaction)</td><td>Gaz → Liquide</td><td>&lt; 100°C</td></tr>
        <tr><td>Évaporation</td><td>Liquide → Gaz (lent, en surface)</td><td>À toute température</td></tr>
      </table>
      <h4>L'air est de la matière</h4>
      <ul>
        <li>L'air est un mélange de gaz : environ 78 % d'azote, 21 % d'oxygène, 1 % d'autres gaz (dont CO₂).</li>
        <li>L'air a une masse : on peut le peser. Un ballon gonflé pèse plus qu'un ballon vide.</li>
        <li>L'air prend de la place (volume). Preuve : on ne peut pas enfoncer un verre retourné dans l'eau sans que l'air en sorte.</li>
      </ul>
      <h4>Mélanges et séparations</h4>
      <ul>
        <li><strong>Mélange homogène</strong> (solution) : eau + sucre → sucrée. On ne voit pas les composants séparément.</li>
        <li><strong>Mélange hétérogène</strong> : eau + huile → on distingue deux couches.</li>
        <li><strong>Filtration</strong> : sépare un solide d'un liquide (ex : sable de l'eau avec un filtre).</li>
        <li><strong>Décantation</strong> : laisser reposer → le solide lourd tombe au fond.</li>
        <li><strong>Évaporation</strong> : sépare un sel dissous en évaporant l'eau → le sel reste.</li>
      </ul>
      <div class="regle">🔑 Conservation de la masse : quand on mélange deux substances (ex. sel + eau), la masse totale est égale à la somme des masses de départ. La matière ne disparaît jamais, elle se transforme.</div>`},
    {id: "corps-cm1", title: "Mon corps et ma santé", content: `
      <h4>Les cinq sens</h4>
      <table><tr><th>Sens</th><th>Organe</th><th>Ce qu'il perçoit</th></tr>
        <tr><td>Vue</td><td>Yeux</td><td>Lumière, couleurs, formes, mouvements</td></tr>
        <tr><td>Ouïe</td><td>Oreilles</td><td>Sons, volumes, hauteurs de note</td></tr>
        <tr><td>Odorat</td><td>Nez (cellules olfactives)</td><td>Milliers d'odeurs différentes</td></tr>
        <tr><td>Goût</td><td>Langue (papilles)</td><td>Sucré, salé, acide, amer, umami</td></tr>
        <tr><td>Toucher</td><td>Peau (tout le corps)</td><td>Chaud, froid, douleur, pression, texture</td></tr>
      </table>
      <h4>Le squelette</h4>
      <ul>
        <li>Le squelette humain adulte comprend <strong>206 os</strong>. Il soutient le corps, protège les organes vitaux (cage thoracique → cœur et poumons ; crâne → cerveau) et permet les mouvements.</li>
        <li>Principaux os : crâne, vertèbres (colonne vertébrale), côtes, sternum, humérus (bras), radius/cubitus (avant-bras), fémur (cuisse), tibia/péroné (jambe).</li>
        <li>Les <strong>articulations</strong> permettent les mouvements : genou, hanche, épaule, coude, cheville, poignet.</li>
      </ul>
      <h4>Les muscles</h4>
      <ul>
        <li>Le corps possède plus de <strong>600 muscles</strong>. Ils sont attachés aux os par des <strong>tendons</strong>.</li>
        <li>Quand un muscle se contracte (se raccourcit), il tire sur l'os et produit le mouvement. Les muscles fonctionnent en paires antagonistes : quand l'un se contracte, l'autre se relâche.</li>
        <li>Exemple : biceps (avant-bras se lève) / triceps (avant-bras s'abaisse).</li>
      </ul>
      <h4>L'alimentation équilibrée</h4>
      <table><tr><th>Famille d'aliments</th><th>Rôle</th><th>Exemples</th></tr>
        <tr><td>Fruits et légumes</td><td>Vitamines, minéraux, fibres</td><td>Pomme, brocoli, carotte</td></tr>
        <tr><td>Féculents</td><td>Énergie (glucides lents)</td><td>Pain, pâtes, riz, pommes de terre</td></tr>
        <tr><td>Protéines</td><td>Construction des muscles et tissus</td><td>Viande, poisson, œufs, légumineuses</td></tr>
        <tr><td>Produits laitiers</td><td>Calcium (os et dents)</td><td>Lait, yaourt, fromage</td></tr>
        <tr><td>Matières grasses</td><td>Énergie, vitamines liposolubles</td><td>Huile d'olive, beurre (avec modération)</td></tr>
      </table>
      <h4>Hygiène et santé</h4>
      <ul>
        <li>Se laver les mains (30 secondes au savon) : 1re protection contre les microbes.</li>
        <li>Activité physique : au moins 60 minutes par jour.</li>
        <li>Sommeil : 10 à 11 heures par nuit en CM1.</li>
        <li>Dents : se brosser 2 fois par jour, 2 minutes.</li>
        <li>Soleil : se protéger avec de la crème solaire et un chapeau.</li>
      </ul>
      <div class="regle">🔑 Les microbes (bactéries, virus) sont omniprésents. Les vaccins entraînent le système immunitaire à les reconnaître et à les combattre avant qu'ils ne causent de maladie.</div>`},
    {id: "lumiere-cm1", title: "Lumière et ombres", content: `
      <h4>La lumière</h4>
      <ul>
        <li>La lumière se déplace <strong>en ligne droite</strong> (propagation rectiligne).</li>
        <li>Elle se propage à très grande vitesse : 300 000 km/s dans le vide.</li>
        <li><strong>Sources lumineuses</strong> : sources primaires (émettent leur propre lumière) = Soleil, bougie, lampe, étoile. Sources secondaires (réfléchissent la lumière) = Lune, miroir.</li>
      </ul>
      <h4>Transparence et opacité</h4>
      <table><tr><th>Type de matériau</th><th>Comportement face à la lumière</th><th>Exemples</th></tr>
        <tr><td>Transparent</td><td>Laisse passer toute la lumière</td><td>Verre clair, eau pure, air</td></tr>
        <tr><td>Translucide</td><td>Laisse passer la lumière en la diffusant</td><td>Verre dépoli, papier calque, tissu fin</td></tr>
        <tr><td>Opaque</td><td>Bloque complètement la lumière</td><td>Bois, métal, carton, pierre</td></tr>
      </table>
      <h4>La formation des ombres</h4>
      <ul>
        <li>Une ombre se forme quand un objet <strong>opaque</strong> bloque la lumière.</li>
        <li>L'ombre est dans la direction opposée à la source lumineuse.</li>
        <li>La taille de l'ombre dépend : de la distance entre l'objet et la source, et de la distance entre l'objet et l'écran.</li>
        <li>Plus l'objet est proche de la source → ombre plus grande. Plus loin → ombre plus petite.</li>
      </ul>
      <h4>Le Soleil et les ombres au cours de la journée</h4>
      <ul>
        <li>Le matin : Soleil à l'est → ombre longue vers l'ouest.</li>
        <li>Midi : Soleil au sud (France) → ombre courte, vers le nord.</li>
        <li>Soir : Soleil à l'ouest → ombre longue vers l'est.</li>
        <li>Le <strong>cadran solaire</strong> (gnomon) utilise l'ombre du Soleil pour indiquer l'heure.</li>
      </ul>
      <h4>La décomposition de la lumière blanche</h4>
      <ul>
        <li>La lumière blanche est composée de toutes les couleurs de l'arc-en-ciel.</li>
        <li>Un <strong>prisme</strong> ou des gouttes d'eau (arc-en-ciel) décomposent la lumière blanche en : rouge, orangé, jaune, vert, bleu, indigo, violet.</li>
      </ul>
      <div class="regle">🔑 La lumière du Soleil met environ <strong>8 minutes</strong> pour arriver jusqu'à la Terre (soit 150 millions de km à 300 000 km/s). La lumière des étoiles lointaines met des années à nous parvenir : on voit les étoiles telles qu'elles étaient dans le passé.</div>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["vivant-cm1"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["matiere-cm1"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["corps-cm1"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["lumiere-cm1"]},
    {"id":"p5","label":"Période 5 — révision","dates":"Mai–Juin","themeIds":["vivant-cm1","matiere-cm1","corps-cm1","lumiere-cm1"]}
  ]
};
