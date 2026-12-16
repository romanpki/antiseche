// Histoire CE2 (questionner le temps)
COURS["histoire-ce2"] = {
  label: "Histoire CE2",
  shortLabel: "Histoire",
  icon: "⏳",
  level: "CE2",
  color: "histoire",
  cardClass: "histoire-ce2",
  themeClass: "histoire-theme",
  badgeClass: "badge-ce2",
  desc: "Se repérer dans le temps · Grandes périodes · Modes de vie",
  themes: [
    {id: "reperes-ce2", title: "Se repérer dans le temps", content: `
      <h4>Les unités de temps</h4>
      <table><tr><th>Unité</th><th>Durée</th></tr>
        <tr><td>Une semaine</td><td>7 jours</td></tr>
        <tr><td>Un mois</td><td>28 à 31 jours</td></tr>
        <tr><td>Une année</td><td>12 mois, 365 jours (366 tous les 4 ans)</td></tr>
        <tr><td>Une décennie</td><td>10 ans</td></tr>
        <tr><td>Un siècle</td><td>100 ans</td></tr>
        <tr><td>Un millénaire</td><td>1 000 ans</td></tr></table>
      <h4>Le calendrier</h4>
      <p>Les 12 mois : janvier, février, mars, avril, mai, juin, juillet, août, septembre, octobre, novembre, décembre. Les 4 saisons : printemps, été, automne, hiver.</p>
      <h4>Les siècles</h4>
      <p>On écrit les siècles en <strong>chiffres romains</strong> : I = 1, V = 5, X = 10, L = 50, C = 100, M = 1 000.</p>
      <div class="exemple">Le XXIᵉ siècle (21ᵉ) va de 2001 à 2100 : c'est notre siècle.<br>L'année 1789 est au XVIIIᵉ siècle (18ᵉ).</div>
      <p>Astuce : pour trouver le siècle d'une année, on prend les chiffres des centaines et des milliers, puis on ajoute 1 (1789 → 17 + 1 = 18ᵉ siècle).</p>
      <h4>Avant et après Jésus-Christ</h4>
      <p>Notre calendrier compte les années à partir de la naissance de Jésus-Christ (an 1). Les dates d'avant sont notées <strong>av. J.-C.</strong></p>`},
    {id: "frise-ce2", title: "La frise et les grandes périodes", content: `
      <h4>La frise chronologique</h4>
      <p>Une <strong>frise chronologique</strong> représente le temps qui passe, de gauche (le plus ancien) à droite (le plus récent). Chaque intervalle représente la même durée.</p>
      <h4>Les grandes périodes de l'histoire</h4>
      <table><tr><th>Période</th><th>Début</th><th>Repères</th></tr>
        <tr><td>Préhistoire</td><td>Apparition des premiers humains</td><td>Feu, outils en pierre, peintures de Lascaux, premiers villages et agriculture</td></tr>
        <tr><td>Antiquité</td><td>Invention de l'écriture (vers 3 300 av. J.-C.)</td><td>Égyptiens et pyramides, Gaulois, Romains, Jules César contre Vercingétorix</td></tr>
        <tr><td>Moyen Âge</td><td>476 (fin de l'Empire romain d'Occident)</td><td>Châteaux forts, chevaliers, Charlemagne, cathédrales</td></tr>
        <tr><td>Temps modernes</td><td>1492 (Christophe Colomb en Amérique)</td><td>Grandes découvertes, rois, Louis XIV et Versailles</td></tr>
        <tr><td>Époque contemporaine</td><td>1789 (Révolution française)</td><td>Industrie, deux guerres mondiales, voitures, avions, Internet</td></tr></table>
      <div class="exemple">L'écriture marque la fin de la Préhistoire : c'est grâce aux écrits qu'on connaît mieux l'Antiquité.</div>
      <h4>Les traces du passé</h4>
      <p>Pour connaître le passé, on étudie des <strong>traces</strong> : objets, bâtiments, écrits, photos, tableaux, témoignages. Les <strong>archéologues</strong> fouillent le sol, les <strong>historiens</strong> étudient les documents.</p>`},
    {id: "modes-vie-ce2", title: "L'évolution des modes de vie", content: `
      <h4>Comparer hier et aujourd'hui</h4>
      <table><tr><th>Thème</th><th>Autrefois (vers 1900)</th><th>Aujourd'hui</th></tr>
        <tr><td>L'école</td><td>Encre et plume, tableau noir, blouse, garçons et filles souvent séparés</td><td>Stylo, tableau numérique, classes mixtes</td></tr>
        <tr><td>La maison</td><td>Pas d'électricité partout, eau au puits ou à la pompe, chauffage au bois</td><td>Électricité, eau courante, chauffage central</td></tr>
        <tr><td>Les transports</td><td>Cheval, charrette, train à vapeur, vélo</td><td>Voiture, TGV, avion, métro</td></tr>
        <tr><td>La communication</td><td>Lettres, télégramme</td><td>Téléphone portable, Internet, visio</td></tr>
        <tr><td>Les loisirs</td><td>Jeux de billes, cerceau, lecture</td><td>Télévision, jeux vidéo, sport en club</td></tr></table>
      <h4>Les grandes inventions</h4>
      <ul>
        <li>L'<strong>imprimerie</strong> (Gutenberg, vers 1450) permet de copier vite les livres.</li>
        <li>La <strong>machine à vapeur</strong> (XVIIIᵉ–XIXᵉ siècles) fait rouler les trains et tourner les usines.</li>
        <li>L'<strong>électricité</strong> et l'<strong>ampoule</strong> (fin du XIXᵉ siècle) changent la vie quotidienne.</li>
        <li>L'<strong>automobile</strong>, l'<strong>avion</strong> (début du XXᵉ siècle), puis l'<strong>ordinateur</strong> et <strong>Internet</strong>.</li>
      </ul>
      <p>Certaines choses changent vite (la technologie), d'autres restent (manger, se loger, apprendre, jouer).</p>`},
    {id: "generations-ce2", title: "Les générations et l'histoire familiale", content: `
      <h4>Les générations</h4>
      <p>Une <strong>génération</strong> regroupe les personnes nées à peu près à la même époque. Il y a environ <strong>25 à 30 ans</strong> entre deux générations.</p>
      <div class="exemple">Moi → mes parents → mes grands-parents → mes arrière-grands-parents</div>
      <h4>L'arbre généalogique</h4>
      <p>Un <strong>arbre généalogique</strong> montre les membres d'une famille et leurs liens. On place les plus anciens en haut (ou en bas, selon l'arbre) et chaque ligne correspond à une génération.</p>
      <ul>
        <li>Le frère ou la sœur de mon parent : mon <strong>oncle</strong>, ma <strong>tante</strong>.</li>
        <li>Les enfants de mon oncle ou de ma tante : mes <strong>cousins</strong>, mes <strong>cousines</strong>.</li>
      </ul>
      <h4>Témoignages et mémoire</h4>
      <p>Les grands-parents peuvent <strong>témoigner</strong> de leur enfance : c'est une source pour l'histoire récente. Les photos de famille, les lettres et les objets anciens sont aussi des traces.</p>
      <h4>Ma propre histoire</h4>
      <p>On peut construire une <strong>frise de sa vie</strong> : naissance, premiers pas, entrée à l'école maternelle, au CP, au CE2…</p>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["reperes-ce2"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["generations-ce2"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["frise-ce2"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["modes-vie-ce2"]},
    {"id":"p5","label":"Période 5 — révision","dates":"Mai–Juin","themeIds":["reperes-ce2","frise-ce2","modes-vie-ce2","generations-ce2"]}
  ]
};
