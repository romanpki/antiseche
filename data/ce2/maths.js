// Mathématiques CE2
COURS["maths-ce2"] = {
  label: "Mathématiques CE2",
  shortLabel: "Maths",
  icon: "🔢",
  level: "CE2",
  color: "maths",
  cardClass: "maths-ce2",
  themeClass: "maths-theme",
  badgeClass: "badge-ce2",
  desc: "Nombres · Calcul · Géométrie · Mesures",
  themes: [
    {id: "nombres-ce2", title: "Les nombres jusqu'à 10 000", content: `
      <h4>Unités, dizaines, centaines, milliers</h4>
      <p>Un nombre s'écrit avec des <strong>chiffres</strong> (0 à 9). La place du chiffre donne sa <strong>valeur</strong>.</p>
      <table><tr><th>Milliers</th><th>Centaines</th><th>Dizaines</th><th>Unités</th></tr>
        <tr><td>4</td><td>3</td><td>0</td><td>7</td></tr></table>
      <div class="exemple">4 307 = 4 milliers + 3 centaines + 0 dizaine + 7 unités = 4 000 + 300 + 7</div>
      <ul>
        <li>10 unités = 1 dizaine ; 10 dizaines = 1 centaine ; 10 centaines = <strong>1 millier</strong>.</li>
        <li>Dans 4 307, il y a <strong>43 centaines</strong> (le nombre de centaines) mais le <strong>chiffre</strong> des centaines est 3.</li>
      </ul>
      <h4>Lire et écrire les nombres en lettres</h4>
      <ul>
        <li>On met des traits d'union entre tous les mots : <em>deux-mille-trois-cent-sept</em> (orthographe recommandée).</li>
        <li><strong>Mille</strong> est invariable : deux-mille.</li>
        <li><strong>Cent</strong> prend un s quand il est multiplié et termine le nombre : trois-cents, mais trois-cent-deux.</li>
        <li><strong>Vingt</strong> suit la même règle : quatre-vingts, mais quatre-vingt-un.</li>
      </ul>
      <h4>Comparer et ranger</h4>
      <p>On compare d'abord le <strong>nombre de chiffres</strong>, puis les chiffres un par un en partant de la gauche.</p>
      <div class="exemple">987 &lt; 1 002 (3 chiffres contre 4)<br>5 431 &gt; 5 413 (même milliers et centaines, puis 3 dizaines &gt; 1 dizaine)</div>
      <p><strong>Ordre croissant</strong> : du plus petit au plus grand. <strong>Ordre décroissant</strong> : du plus grand au plus petit.</p>
      <h4>Encadrer et placer sur une droite graduée</h4>
      <div class="exemple">À la centaine : 2 600 &lt; 2 648 &lt; 2 700<br>Au millier : 2 000 &lt; 2 648 &lt; 3 000</div>
      <p>Sur une droite graduée, on regarde de combien on avance à chaque graduation (de 1 en 1, de 10 en 10, de 100 en 100…).</p>`},
    {id: "calcul-ce2", title: "Le calcul", content: `
      <h4>Les tables</h4>
      <p>En fin de CE2, on connaît par cœur les <strong>tables d'addition</strong> et les <strong>tables de multiplication de 2 à 9</strong>.</p>
      <div class="exemple">7 × 8 = 56 · 6 × 9 = 54 · 4 × 7 = 28</div>
      <h4>Addition et soustraction posées</h4>
      <ul>
        <li>On aligne les chiffres : unités sous unités, dizaines sous dizaines…</li>
        <li>On calcule de droite à gauche, sans oublier les <strong>retenues</strong>.</li>
        <li>Pour vérifier une soustraction, on fait l'addition inverse : 532 − 178 = 354 car 354 + 178 = 532.</li>
      </ul>
      <h4>La multiplication</h4>
      <p>Multiplier, c'est additionner plusieurs fois le même nombre : 4 × 5 = 5 + 5 + 5 + 5 = 20. L'ordre ne change pas le résultat : 4 × 5 = 5 × 4.</p>
      <ul>
        <li>Multiplier par 10 : on ajoute un zéro (23 × 10 = 230). Par 100 : deux zéros (23 × 100 = 2 300).</li>
        <li>Multiplication posée par un nombre à un chiffre : 124 × 3 → 4 × 3 = 12, je pose 2, je retiens 1 ; 2 × 3 = 6, + 1 = 7 ; 1 × 3 = 3 → <strong>372</strong>.</li>
      </ul>
      <h4>La division : partager et grouper</h4>
      <p>Diviser, c'est chercher <strong>combien de parts</strong> ou <strong>combien dans chaque part</strong>.</p>
      <div class="exemple">24 billes partagées entre 4 enfants : 24 : 4 = 6 billes chacun, car 4 × 6 = 24.<br>17 bonbons par paquets de 5 : 3 paquets (15 bonbons) et il en <strong>reste 2</strong>.</div>
      <h4>Calcul mental : quelques astuces</h4>
      <ul>
        <li>Ajouter 9 : on ajoute 10 puis on enlève 1 (47 + 9 = 57 − 1 = 56).</li>
        <li>Les compléments à 100 : 65 + 35 = 100.</li>
        <li>Les doubles et moitiés : double de 35 = 70 ; moitié de 80 = 40.</li>
      </ul>
      <h4>Résoudre un problème</h4>
      <p>Je lis l'énoncé, je repère la <strong>question</strong>, je cherche les données utiles, je choisis l'opération, je calcule et j'écris une <strong>phrase réponse</strong>.</p>`},
    {id: "fractions-ce2", title: "Fractions et premiers nombres à virgule", content: `
      <h4>Qu'est-ce qu'une fraction ?</h4>
      <p>Une fraction décrit une <strong>partie d'une unité</strong> partagée en parts égales.</p>
      <div class="exemple">3/4 : l'unité est partagée en <strong>4 parts égales</strong> (le dénominateur) et on en prend <strong>3</strong> (le numérateur). On lit « trois quarts ».</div>
      <ul>
        <li>1/2 = un demi · 1/3 = un tiers · 1/4 = un quart · 1/5 = un cinquième · 1/10 = un dixième.</li>
        <li>2/2, 4/4, 10/10 = <strong>1 unité entière</strong>.</li>
      </ul>
      <h4>Fractions et longueurs</h4>
      <p>On peut mesurer une longueur avec une fraction d'une bande-unité et placer des fractions sur une règle graduée.</p>
      <div class="exemple">Si l'unité est partagée en 4, la 3ᵉ graduation correspond à 3/4. La 4ᵉ correspond à 4/4 = 1.</div>
      <h4>Comparer et ajouter des fractions</h4>
      <ul>
        <li>Avec le même dénominateur, la plus grande fraction a le plus grand numérateur : 3/5 &gt; 2/5.</li>
        <li>On ajoute des parts de même taille : 1/4 + 2/4 = 3/4.</li>
        <li>1/2 = 2/4 : deux quarts font un demi.</li>
      </ul>
      <h4>Les nombres à virgule avec la monnaie</h4>
      <p>1 euro = 100 centimes. La virgule sépare les <strong>euros</strong> des <strong>centimes</strong>.</p>
      <div class="exemple">3,50 € = 3 euros et 50 centimes · 0,20 € = 20 centimes · 12,05 € = 12 euros et 5 centimes</div>
      <p>Pour comparer des prix, on compare d'abord les euros, puis les centimes : 4,90 € &lt; 5,10 €.</p>`},
    {id: "grandeurs-ce2", title: "Grandeurs et mesures", content: `
      <h4>Les longueurs</h4>
      <table><tr><th>Unité</th><th>Équivalence</th><th>Pour mesurer…</th></tr>
        <tr><td>kilomètre (km)</td><td>1 km = 1 000 m</td><td>une distance entre deux villes</td></tr>
        <tr><td>mètre (m)</td><td>1 m = 100 cm</td><td>la longueur d'une classe</td></tr>
        <tr><td>centimètre (cm)</td><td>1 cm = 10 mm</td><td>un crayon</td></tr>
        <tr><td>millimètre (mm)</td><td>—</td><td>l'épaisseur d'une pièce</td></tr></table>
      <p>Pour mesurer avec une règle, on place le <strong>zéro</strong> au début de l'objet.</p>
      <h4>Les masses</h4>
      <p>1 kilogramme (kg) = <strong>1 000 grammes</strong> (g). On pèse avec une balance.</p>
      <div class="exemple">Une pomme ≈ 150 g · un paquet de sucre = 1 kg</div>
      <h4>Les contenances</h4>
      <p>On mesure ce que contient un récipient en <strong>litres</strong> (L). 1 L = 100 cL.</p>
      <h4>Les durées</h4>
      <ul>
        <li>1 heure (h) = <strong>60 minutes</strong> ; 1 minute = 60 secondes ; 1 jour = 24 h.</li>
        <li>1 semaine = 7 jours ; 1 année = 12 mois = 365 jours (366 les années bissextiles).</li>
        <li>Lire l'heure : la petite aiguille indique les heures, la grande les minutes.</li>
      </ul>
      <div class="exemple">Le film commence à 14 h 30 et dure 1 h 15 : il finit à 15 h 45.</div>
      <h4>La monnaie</h4>
      <p>On compose une somme avec des billets et des pièces, et on calcule ce qu'on rend : je paie 10 € un objet de 7,50 €, on me rend 2,50 €.</p>`},
    {id: "geometrie-ce2", title: "Géométrie", content: `
      <h4>Le vocabulaire</h4>
      <ul>
        <li>Un <strong>segment</strong> est un morceau de droite limité par deux points.</li>
        <li>Deux droites <strong>perpendiculaires</strong> se coupent en formant un <strong>angle droit</strong>, qu'on vérifie avec l'équerre.</li>
        <li>Un <strong>sommet</strong> est un « coin » d'une figure ; un <strong>côté</strong> est un segment qui la borde.</li>
      </ul>
      <h4>Les figures planes</h4>
      <table><tr><th>Figure</th><th>Propriétés</th></tr>
        <tr><td>Carré</td><td>4 côtés de même longueur, 4 angles droits</td></tr>
        <tr><td>Rectangle</td><td>4 angles droits, côtés opposés de même longueur</td></tr>
        <tr><td>Losange</td><td>4 côtés de même longueur</td></tr>
        <tr><td>Triangle</td><td>3 côtés ; triangle rectangle : un angle droit</td></tr>
        <tr><td>Cercle</td><td>Tous ses points sont à la même distance du <strong>centre</strong> : c'est le <strong>rayon</strong>. On le trace au compas.</td></tr></table>
      <div class="exemple">Un carré est un rectangle particulier, et aussi un losange particulier.</div>
      <h4>Les solides</h4>
      <table><tr><th>Solide</th><th>Faces</th><th>Arêtes</th><th>Sommets</th></tr>
        <tr><td>Cube</td><td>6 carrés</td><td>12</td><td>8</td></tr>
        <tr><td>Pavé droit</td><td>6 rectangles (ou carrés)</td><td>12</td><td>8</td></tr></table>
      <p>On connaît aussi la pyramide, le cylindre, le cône et la boule.</p>
      <h4>La symétrie</h4>
      <p>Une figure est <strong>symétrique</strong> si, pliée le long d'une droite (l'<strong>axe de symétrie</strong>), les deux moitiés se superposent exactement. Un papillon, un cœur ou la lettre A ont un axe de symétrie.</p>
      <h4>Se repérer sur un quadrillage</h4>
      <p>On repère une case avec une lettre et un chiffre (comme à la bataille navale) : B4 = colonne B, ligne 4.</p>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["nombres-ce2"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["calcul-ce2"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["geometrie-ce2"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["fractions-ce2","grandeurs-ce2"]},
    {"id":"p5","label":"Période 5 — révision","dates":"Mai–Juin","themeIds":["nombres-ce2","calcul-ce2","fractions-ce2","grandeurs-ce2","geometrie-ce2"]}
  ]
};
