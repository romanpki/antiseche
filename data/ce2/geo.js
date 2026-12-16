// Géographie CE2 (questionner l'espace)
COURS["geo-ce2"] = {
  label: "Géographie CE2",
  shortLabel: "Géographie",
  icon: "🧭",
  level: "CE2",
  color: "geo",
  cardClass: "geo-ce2",
  themeClass: "geo-theme",
  badgeClass: "badge-ce2",
  desc: "Se repérer · Plans et cartes · Paysages · France et monde",
  themes: [
    {id: "reperer-ce2", title: "Se repérer dans l'espace", content: `
      <h4>Les points cardinaux</h4>
      <p>Les 4 points cardinaux sont le <strong>Nord</strong>, le <strong>Sud</strong>, l'<strong>Est</strong> et l'<strong>Ouest</strong>. Sur une carte, le Nord est en général <strong>en haut</strong>.</p>
      <div class="exemple">Astuce : le Soleil se lève à l'Est et se couche à l'Ouest.</div>
      <p>La <strong>boussole</strong> indique le Nord grâce à son aiguille aimantée. La <strong>rose des vents</strong> montre les points cardinaux sur une carte.</p>
      <h4>Le plan</h4>
      <p>Un <strong>plan</strong> représente un lieu vu <strong>de dessus</strong>, en plus petit : la classe, l'école, le quartier.</p>
      <ul>
        <li>La <strong>légende</strong> explique les couleurs et les symboles.</li>
        <li>Le <strong>titre</strong> dit ce qui est représenté.</li>
        <li>L'<strong>échelle</strong> indique de combien la réalité a été réduite.</li>
      </ul>
      <h4>Se déplacer avec un plan</h4>
      <p>Pour décrire un trajet, on utilise : tout droit, à droite, à gauche, au croisement, en face de, entre, à côté de.</p>
      <p>Un plan peut avoir un <strong>quadrillage</strong> : on repère un lieu par une lettre et un chiffre (la mairie est en C3).</p>`},
    {id: "cartes-ce2", title: "Plans, cartes et globe", content: `
      <h4>Du plus proche au plus lointain</h4>
      <p>Photo, plan, carte : plus on représente un grand espace, plus on doit réduire et simplifier.</p>
      <div class="exemple">Ma chambre → mon école → mon quartier → ma ville → ma région → la France → l'Europe → le monde</div>
      <h4>Le globe et le planisphère</h4>
      <ul>
        <li>Le <strong>globe</strong> est une maquette de la Terre, ronde comme elle.</li>
        <li>Le <strong>planisphère</strong> est une carte de toute la Terre, à plat.</li>
        <li>L'<strong>équateur</strong> est une ligne imaginaire qui partage la Terre en deux hémisphères (Nord et Sud). Les <strong>pôles</strong> Nord et Sud sont aux extrémités.</li>
      </ul>
      <h4>Les continents et les océans</h4>
      <p>La Terre est couverte surtout d'eau (environ 70 %).</p>
      <table><tr><th>6 continents</th><th>5 océans</th></tr>
        <tr><td>Europe, Asie, Afrique, Amérique, Océanie, Antarctique</td><td>Pacifique (le plus grand), Atlantique, Indien, Arctique, Austral</td></tr></table>
      <div class="exemple">La France est en Europe. Elle est bordée par l'océan Atlantique et la mer Méditerranée.</div>`},
    {id: "paysages-ce2", title: "Les paysages", content: `
      <h4>Qu'est-ce qu'un paysage ?</h4>
      <p>Un <strong>paysage</strong> est ce que l'on voit d'un lieu. Il comporte des éléments <strong>naturels</strong> (relief, eau, végétation) et des éléments construits par l'homme (maisons, routes, champs).</p>
      <h4>Les grands types de paysages</h4>
      <table><tr><th>Paysage</th><th>Ce qu'on y voit</th></tr>
        <tr><td>Ville (urbain)</td><td>Immeubles, rues, magasins, beaucoup d'habitants et de transports</td></tr>
        <tr><td>Campagne (rural)</td><td>Champs, prés, fermes, villages, peu d'habitants</td></tr>
        <tr><td>Montagne</td><td>Sommets, vallées, forêts, stations de ski, neige en hiver</td></tr>
        <tr><td>Littoral</td><td>Côte, plages, falaises, ports, stations balnéaires</td></tr></table>
      <h4>Le relief</h4>
      <ul>
        <li>Une <strong>plaine</strong> est une étendue plate et basse.</li>
        <li>Un <strong>plateau</strong> est une étendue plate en hauteur.</li>
        <li>Une <strong>montagne</strong> a des sommets élevés et des pentes fortes ; une <strong>vallée</strong> est creusée entre les montagnes, souvent par une rivière.</li>
      </ul>
      <h4>Les cours d'eau</h4>
      <p>Une <strong>rivière</strong> se jette dans une autre rivière ou un fleuve. Un <strong>fleuve</strong> se jette dans la mer ou l'océan. Le point de départ est la <strong>source</strong>, l'arrivée l'<strong>embouchure</strong>.</p>`},
    {id: "france-ce2", title: "La France et le monde", content: `
      <h4>La France</h4>
      <ul>
        <li>La capitale de la France est <strong>Paris</strong>.</li>
        <li>La France <strong>métropolitaine</strong> est en Europe ; elle a la forme d'un <strong>hexagone</strong>.</li>
        <li>La France d'<strong>outre-mer</strong> comprend des territoires loin de l'Europe : Guadeloupe, Martinique, Guyane, La Réunion, Mayotte…</li>
      </ul>
      <h4>Les grands fleuves français</h4>
      <table><tr><th>Fleuve</th><th>Se jette dans</th></tr>
        <tr><td>La Loire (le plus long)</td><td>l'océan Atlantique</td></tr>
        <tr><td>La Seine (passe à Paris)</td><td>la Manche</td></tr>
        <tr><td>Le Rhône</td><td>la mer Méditerranée</td></tr>
        <tr><td>La Garonne</td><td>l'océan Atlantique</td></tr></table>
      <h4>Les montagnes françaises</h4>
      <p>Les <strong>Alpes</strong> (avec le mont Blanc, plus haut sommet d'Europe de l'Ouest), les <strong>Pyrénées</strong>, le <strong>Massif central</strong>, le <strong>Jura</strong> et les <strong>Vosges</strong>.</p>
      <h4>Vivre ailleurs dans le monde</h4>
      <p>Selon les régions du monde, les enfants n'ont pas le même climat, la même maison, la même nourriture ni la même école. On compare par exemple un village du désert, une grande ville d'Asie et un village de l'Arctique.</p>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["reperer-ce2"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["cartes-ce2"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["paysages-ce2"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["france-ce2"]},
    {"id":"p5","label":"Période 5 — révision","dates":"Mai–Juin","themeIds":["reperer-ce2","cartes-ce2","paysages-ce2","france-ce2"]}
  ]
};
