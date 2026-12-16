// Sciences CE2 (questionner le vivant, la matière et les objets)
COURS["sciences-ce2"] = {
  label: "Sciences CE2",
  shortLabel: "Sciences",
  icon: "🐞",
  level: "CE2",
  color: "sciences",
  cardClass: "sciences-ce2",
  themeClass: "sciences-theme",
  badgeClass: "badge-ce2",
  desc: "Vivant · Corps et santé · Matière · Électricité",
  themes: [
    {id: "vivant-ce2", title: "Le monde du vivant", content: `
      <h4>Vivant ou non vivant ?</h4>
      <p>Un être vivant <strong>naît</strong>, <strong>se nourrit</strong>, <strong>grandit</strong>, <strong>se reproduit</strong> et <strong>meurt</strong>. Les animaux et les végétaux sont vivants ; un caillou ou une chaise ne le sont pas.</p>
      <h4>Le cycle de vie</h4>
      <div class="exemple">Papillon : œuf → chenille → chrysalide → papillon adulte<br>Grenouille : œuf → têtard → grenouille<br>Plante : graine → germination → plante → fleur → fruit avec des graines</div>
      <p>Quand l'animal change beaucoup de forme en grandissant, on parle de <strong>métamorphose</strong>.</p>
      <h4>Les besoins des végétaux</h4>
      <p>Une plante a besoin d'<strong>eau</strong>, de <strong>lumière</strong>, d'<strong>air</strong> et de <strong>sels minéraux</strong> pris dans le sol par ses racines.</p>
      <h4>Le régime alimentaire des animaux</h4>
      <table><tr><th>Régime</th><th>Mange…</th><th>Exemple</th></tr>
        <tr><td>Herbivore</td><td>des végétaux</td><td>lapin, vache</td></tr>
        <tr><td>Carnivore</td><td>d'autres animaux</td><td>lion, renard</td></tr>
        <tr><td>Omnivore</td><td>des végétaux et des animaux</td><td>ours, humain, hérisson</td></tr></table>
      <h4>La chaîne alimentaire</h4>
      <p>Une <strong>chaîne alimentaire</strong> montre « qui est mangé par qui ». La flèche se lit « est mangé par ».</p>
      <div class="exemple">salade → escargot → hérisson → renard</div>
      <p>Une chaîne alimentaire commence toujours par un <strong>végétal</strong>.</p>`},
    {id: "corps-ce2", title: "Le corps humain et la santé", content: `
      <h4>Le squelette et les muscles</h4>
      <ul>
        <li>Le <strong>squelette</strong> est formé de plus de 200 <strong>os</strong>. Il soutient et protège le corps (le crâne protège le cerveau, les côtes protègent le cœur et les poumons).</li>
        <li>Les <strong>articulations</strong> relient les os et permettent de bouger (genou, coude, épaule).</li>
        <li>Les <strong>muscles</strong>, attachés aux os, se contractent pour faire bouger le corps.</li>
      </ul>
      <h4>Bien manger</h4>
      <p>Une <strong>alimentation équilibrée</strong> associe chaque jour des aliments de différentes familles :</p>
      <ul>
        <li>fruits et légumes (vitamines) ;</li>
        <li>féculents : pain, pâtes, riz (énergie) ;</li>
        <li>produits laitiers (calcium pour les os) ;</li>
        <li>viande, poisson, œufs (protéines pour les muscles) ;</li>
        <li>l'eau est la seule boisson indispensable ; on limite le sucre, le gras et le sel.</li>
      </ul>
      <h4>Prendre soin de soi</h4>
      <ul>
        <li>Le <strong>sommeil</strong> : un enfant de 8 ans a besoin d'environ 10 heures de sommeil.</li>
        <li>L'<strong>hygiène</strong> : se laver les mains, se brosser les dents 2 fois par jour pendant 2 minutes.</li>
        <li>L'<strong>activité physique</strong> chaque jour, et limiter le temps d'écran.</li>
      </ul>
      <h4>Les dents</h4>
      <p>Vers 6 ans, les <strong>dents de lait</strong> tombent et sont remplacées par les <strong>dents définitives</strong>. Incisives (couper), canines (déchirer), molaires (broyer).</p>`},
    {id: "matiere-ce2", title: "La matière et l'eau", content: `
      <h4>Les trois états de l'eau</h4>
      <table><tr><th>État</th><th>Exemple</th><th>Propriété</th></tr>
        <tr><td>Solide</td><td>glace, neige</td><td>garde sa forme</td></tr>
        <tr><td>Liquide</td><td>eau du robinet, pluie</td><td>coule, prend la forme du récipient, surface plane et horizontale</td></tr>
        <tr><td>Gazeux</td><td>vapeur d'eau (invisible)</td><td>occupe tout l'espace</td></tr></table>
      <h4>Les changements d'état</h4>
      <ul>
        <li><strong>Fusion</strong> : solide → liquide (la glace fond à 0 °C).</li>
        <li><strong>Solidification</strong> : liquide → solide (l'eau gèle à 0 °C).</li>
        <li><strong>Évaporation</strong> : liquide → gaz (le linge sèche ; l'eau bout à 100 °C).</li>
        <li><strong>Condensation</strong> : gaz → liquide (buée sur une vitre froide).</li>
      </ul>
      <p>On mesure la température avec un <strong>thermomètre</strong>, en degrés Celsius (°C).</p>
      <h4>Le cycle de l'eau</h4>
      <div class="exemple">Le soleil fait évaporer l'eau des mers → la vapeur monte et se condense en nuages → il pleut ou il neige → l'eau ruisselle dans les rivières → elle retourne à la mer.</div>
      <h4>L'air est de la matière</h4>
      <p>L'air est invisible, mais il existe : il gonfle un ballon, il fait tourner une éolienne, il résiste quand on court avec un parapluie ouvert.</p>`},
    {id: "objets-ce2", title: "Les objets et l'électricité", content: `
      <h4>Le circuit électrique</h4>
      <p>Pour qu'une ampoule s'allume, il faut un <strong>circuit fermé</strong> : la pile, les fils et l'ampoule forment une boucle sans interruption.</p>
      <ul>
        <li>La <strong>pile</strong> a deux bornes : + et −.</li>
        <li>Un <strong>interrupteur</strong> ouvre (éteint) ou ferme (allume) le circuit.</li>
        <li>Si le circuit est <strong>ouvert</strong> à un endroit, le courant ne passe plus.</li>
      </ul>
      <h4>Conducteurs et isolants</h4>
      <table><tr><th>Conducteurs (laissent passer le courant)</th><th>Isolants (ne le laissent pas passer)</th></tr>
        <tr><td>métaux : fer, cuivre, aluminium</td><td>plastique, bois, verre, caoutchouc, papier</td></tr></table>
      <p>Les fils électriques sont en <strong>cuivre</strong> (conducteur) entouré de <strong>plastique</strong> (isolant).</p>
      <h4>Les dangers de l'électricité</h4>
      <ul>
        <li>Le courant des prises (230 volts) est <strong>dangereux</strong> : il peut électrocuter.</li>
        <li>Ne jamais mettre un objet dans une prise, ne jamais toucher un appareil électrique avec les mains mouillées.</li>
        <li>Les piles de classe (4,5 V) ne sont pas dangereuses.</li>
      </ul>
      <h4>Des objets techniques</h4>
      <p>Un objet technique est fabriqué par l'homme pour répondre à un <strong>besoin</strong> : la lampe de poche pour éclairer, le vélo pour se déplacer. On peut le démonter pour comprendre son fonctionnement.</p>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["vivant-ce2"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["corps-ce2"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["matiere-ce2"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["objets-ce2"]},
    {"id":"p5","label":"Période 5 — révision","dates":"Mai–Juin","themeIds":["vivant-ce2","corps-ce2","matiere-ce2","objets-ce2"]}
  ]
};
