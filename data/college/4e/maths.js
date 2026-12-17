// Mathématiques 4e (programme cycle 4, 2015 modifié 2018 et 2020, repères annuels de progression de 4e)
COURS["maths-4e"] = {
  label: "Mathématiques 4e",
  shortLabel: "Maths",
  icon: "📐",
  level: "4e",
  color: "maths",
  cardClass: "maths",
  themeClass: "maths-theme",
  badgeClass: "badge-cm2-m",
  desc: "Relatifs, fractions, puissances, calcul littéral, Pythagore, Thalès, cosinus, probabilités",
  themes: [
    {id: "relatifs", title: "Nombres relatifs : les quatre opérations", content: `
      <h4>Rappels de 5e : addition et soustraction</h4>
      <p>Un <strong>nombre relatif</strong> est formé d'un signe (+ ou -) et d'une <strong>distance à zéro</strong>. Deux nombres sont <strong>opposés</strong> s'ils ont la même distance à zéro et des signes contraires (ex. 7 et -7). La somme de deux opposés vaut 0.</p>
      <ul>
        <li><strong>Addition, même signe</strong> : on garde le signe et on additionne les distances à zéro. (-4) + (-6) = -10.</li>
        <li><strong>Addition, signes contraires</strong> : on prend le signe du nombre qui a la plus grande distance à zéro et on soustrait les distances. (-9) + 5 = -4.</li>
        <li><strong>Soustraire, c'est ajouter l'opposé</strong> : 3 - (-8) = 3 + 8 = 11 ; -2 - 7 = -2 + (-7) = -9.</li>
      </ul>
      <h4>Produit de deux nombres relatifs (nouveau en 4e)</h4>
      <p>On multiplie les distances à zéro, puis on applique la <strong>règle des signes</strong> :</p>
      <table>
        <tr><th>Signes</th><th>Résultat</th><th>Exemple</th></tr>
        <tr><td>+ × +</td><td>positif</td><td>3 × 5 = 15</td></tr>
        <tr><td>- × -</td><td>positif</td><td>(-3) × (-5) = 15</td></tr>
        <tr><td>+ × -</td><td>négatif</td><td>3 × (-5) = -15</td></tr>
        <tr><td>- × +</td><td>négatif</td><td>(-3) × 5 = -15</td></tr>
      </table>
      <p>Moyen mnémotechnique : « les amis de mes amis sont mes amis, les ennemis de mes ennemis sont mes amis ».</p>
      <h4>Produit de plusieurs facteurs</h4>
      <p>On compte le nombre de <strong>facteurs négatifs</strong> : s'il est <strong>pair</strong>, le produit est positif ; s'il est <strong>impair</strong>, le produit est négatif.</p>
      <p><strong>Exemple résolu :</strong> A = (-2) × 5 × (-1) × (-3). Il y a 3 facteurs négatifs (nombre impair), donc A est négatif. Distances : 2 × 5 × 1 × 3 = 30. Donc <strong>A = -30</strong>.</p>
      <p>Conséquence : (-1)<sup>2</sup> = 1, (-1)<sup>3</sup> = -1, (-2)<sup>4</sup> = 16. Si un facteur est nul, le produit est nul.</p>
      <h4>Quotient de deux nombres relatifs</h4>
      <p>La règle des signes est <strong>la même</strong> que pour le produit. On ne divise jamais par 0.</p>
      <ul>
        <li>(-24) ÷ 6 = -4 ; (-24) ÷ (-6) = 4 ; 35 ÷ (-7) = -5.</li>
        <li>Pour une fraction : -12/4 = 12/(-4) = -(12/4) = -3, et (-12)/(-4) = 3.</li>
      </ul>
      <h4>Enchaîner les calculs : priorités</h4>
      <p>On effectue dans l'ordre : 1) les calculs entre parenthèses, 2) les puissances, 3) multiplications et divisions (de gauche à droite), 4) additions et soustractions (de gauche à droite).</p>
      <p><strong>Exemple résolu :</strong> B = -3 + 4 × (-5) - (-2) × (-6).<br>
      Étape 1 (produits) : 4 × (-5) = -20 et (-2) × (-6) = 12.<br>
      Étape 2 : B = -3 + (-20) - 12 = -3 - 20 - 12 = <strong>-35</strong>.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Ne pas confondre (-3)<sup>2</sup> = 9 et -3<sup>2</sup> = -9 (dans -3<sup>2</sup>, seul 3 est au carré).</li>
        <li>La règle des signes « moins par moins donne plus » ne vaut <strong>que pour × et ÷</strong> : -3 - 5 = -8 et non 8.</li>
        <li>Penser à mettre des parenthèses autour d'un nombre négatif après un signe d'opération : écrire 4 × (-5), pas 4 × -5.</li>
      </ul>
      <p><strong>En contrôle :</strong> calculer des produits et quotients, donner le signe d'un produit sans le calculer, appliquer les priorités, tester si un nombre est solution d'une égalité.</p>
    `},
    {id: "fractions", title: "Fractions : comparer, additionner, multiplier, diviser", content: `
      <h4>Rappels</h4>
      <p>La fraction a/b (b non nul) est le nombre qui, multiplié par b, donne a. On ne change pas une fraction en multipliant (ou divisant) numérateur et dénominateur par un même nombre non nul : 6/9 = 2/3.</p>
      <p>Une fraction est <strong>irréductible</strong> quand on ne peut plus la simplifier (numérateur et dénominateur n'ont plus de diviseur commun autre que 1). Méthode : décomposer en produit de facteurs premiers. 84/120 = (2 × 2 × 3 × 7)/(2 × 2 × 2 × 3 × 5) = 7/10.</p>
      <h4>Comparer des fractions</h4>
      <p>On les met au <strong>même dénominateur</strong>, puis on compare les numérateurs. Ex. : 5/6 et 7/9 : dénominateur commun 18, on obtient 15/18 et 14/18, donc 5/6 &gt; 7/9.</p>
      <h4>Addition et soustraction</h4>
      <p>On réduit au même dénominateur, puis on additionne (ou soustrait) les numérateurs en <strong>gardant le dénominateur</strong>.</p>
      <p><strong>Exemple résolu :</strong> 3/4 - 5/6. Multiple commun de 4 et 6 : 12. 3/4 = 9/12 et 5/6 = 10/12. Donc 3/4 - 5/6 = 9/12 - 10/12 = <strong>-1/12</strong>.</p>
      <h4>Multiplication</h4>
      <p>On multiplie les numérateurs entre eux et les dénominateurs entre eux : <strong>(a/b) × (c/d) = (a × c)/(b × d)</strong>. On simplifie <strong>avant</strong> de calculer.</p>
      <p><strong>Exemple résolu :</strong> (14/15) × (-10/21) = -(14 × 10)/(15 × 21) = -(2 × 7 × 2 × 5)/(3 × 5 × 3 × 7) = <strong>-4/9</strong>.</p>
      <p>Prendre une fraction d'une quantité, c'est multiplier : les 3/5 de 40 € = (3/5) × 40 = 24 €.</p>
      <h4>Inverse et division</h4>
      <p>Deux nombres sont <strong>inverses</strong> si leur produit vaut 1. L'inverse de a/b (a et b non nuls) est <strong>b/a</strong>. L'inverse de 4 est 1/4 ; l'inverse de -2/3 est -3/2. Le nombre 0 n'a pas d'inverse.</p>
      <p><strong>Diviser par une fraction, c'est multiplier par son inverse</strong> : (a/b) ÷ (c/d) = (a/b) × (d/c).</p>
      <p><strong>Exemple résolu :</strong> (5/8) ÷ (15/4) = (5/8) × (4/15) = (5 × 4)/(8 × 15) = 20/120 = <strong>1/6</strong>.</p>
      <h4>Calcul avec priorités</h4>
      <p><strong>Exemple résolu :</strong> C = 2/3 + 1/3 × 6/5. La multiplication est prioritaire : 1/3 × 6/5 = 6/15 = 2/5. Puis 2/3 + 2/5 = 10/15 + 6/15 = <strong>16/15</strong>.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>On n'additionne <strong>jamais</strong> les dénominateurs : 1/2 + 1/3 n'est pas 2/5, c'est 5/6.</li>
        <li>Pour multiplier, il ne faut <strong>pas</strong> mettre au même dénominateur.</li>
        <li>Ne pas confondre opposé (de 2/3 : -2/3) et inverse (de 2/3 : 3/2).</li>
        <li>Toujours donner le résultat sous forme irréductible si on le demande.</li>
      </ul>
      <p><strong>En contrôle :</strong> calculs enchaînés avec fractions et relatifs, problèmes (« fraction d'une fraction » : les 2/3 des 3/4 d'un gâteau = 2/3 × 3/4 = 1/2 du gâteau).</p>
    `},
    {id: "puissances", title: "Puissances et notation scientifique", content: `
      <h4>Définition</h4>
      <p>Pour un nombre a et un entier n ≥ 1 : <strong>a<sup>n</sup> = a × a × ... × a</strong> (n facteurs). a est la base, n l'exposant. Par convention a<sup>1</sup> = a et a<sup>0</sup> = 1 (a non nul).</p>
      <p>Exposant négatif (a non nul) : <strong>a<sup>-n</sup> = 1/a<sup>n</sup></strong>, l'inverse de a<sup>n</sup>. Ex. : 2<sup>-3</sup> = 1/2<sup>3</sup> = 1/8.</p>
      <p>Signe : (-2)<sup>3</sup> = -8 (exposant impair, résultat négatif) ; (-2)<sup>4</sup> = 16 (exposant pair, positif). Attention, -2<sup>4</sup> = -16.</p>
      <h4>Puissances de 10</h4>
      <ul>
        <li>10<sup>n</sup> = 1 suivi de n zéros : 10<sup>5</sup> = 100 000.</li>
        <li>10<sup>-n</sup> = 0,00...01 avec le 1 à la n-ième place après la virgule : 10<sup>-4</sup> = 0,0001.</li>
        <li>Multiplier par 10<sup>n</sup> décale la virgule de n rangs vers la droite ; multiplier par 10<sup>-n</sup> la décale vers la gauche.</li>
      </ul>
      <h4>Règles de calcul (même base)</h4>
      <table>
        <tr><th>Règle</th><th>Exemple</th></tr>
        <tr><td>a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup></td><td>10<sup>3</sup> × 10<sup>-5</sup> = 10<sup>-2</sup></td></tr>
        <tr><td>a<sup>m</sup> / a<sup>n</sup> = a<sup>m-n</sup></td><td>10<sup>2</sup> / 10<sup>6</sup> = 10<sup>-4</sup></td></tr>
        <tr><td>(a<sup>m</sup>)<sup>n</sup> = a<sup>m×n</sup></td><td>(10<sup>2</sup>)<sup>3</sup> = 10<sup>6</sup></td></tr>
      </table>
      <p>Piège : 10<sup>2</sup> + 10<sup>3</sup> n'est <strong>pas</strong> 10<sup>5</sup> (c'est 100 + 1 000 = 1 100). Les règles ne valent que pour × et ÷.</p>
      <h4>Préfixes</h4>
      <table>
        <tr><th>Préfixe</th><th>Symbole</th><th>Puissance</th></tr>
        <tr><td>giga</td><td>G</td><td>10<sup>9</sup></td></tr>
        <tr><td>méga</td><td>M</td><td>10<sup>6</sup></td></tr>
        <tr><td>kilo</td><td>k</td><td>10<sup>3</sup></td></tr>
        <tr><td>milli</td><td>m</td><td>10<sup>-3</sup></td></tr>
        <tr><td>micro</td><td>µ</td><td>10<sup>-6</sup></td></tr>
        <tr><td>nano</td><td>n</td><td>10<sup>-9</sup></td></tr>
      </table>
      <p>Ex. : 5 Go = 5 × 10<sup>9</sup> octets ; 3 µm = 3 × 10<sup>-6</sup> m.</p>
      <h4>Notation scientifique</h4>
      <p>Un nombre décimal positif est écrit en notation scientifique sous la forme <strong>a × 10<sup>n</sup></strong> avec <strong>1 ≤ a &lt; 10</strong> (un seul chiffre non nul avant la virgule) et n entier relatif.</p>
      <ul>
        <li>384 000 km = 3,84 × 10<sup>5</sup> km (distance Terre-Lune).</li>
        <li>0,000 052 = 5,2 × 10<sup>-5</sup>.</li>
        <li>Piège : 42 × 10<sup>3</sup> n'est pas en notation scientifique (42 ≥ 10) ; on écrit 4,2 × 10<sup>4</sup>.</li>
      </ul>
      <p><strong>Exemple résolu :</strong> D = (6 × 10<sup>8</sup> × 5 × 10<sup>-3</sup>) / (2 × 10<sup>2</sup>).<br>
      On regroupe : (6 × 5 / 2) × 10<sup>8 + (-3) - 2</sup> = 15 × 10<sup>3</sup> = 1,5 × 10 × 10<sup>3</sup> = <strong>1,5 × 10<sup>4</sup></strong>.</p>
      <p>L'ordre de grandeur sert à vérifier un résultat ou comparer des nombres très grands ou très petits (taille d'une cellule, distance des planètes).</p>
      <p><strong>En contrôle :</strong> calculer des puissances, simplifier des écritures avec les règles, passer de l'écriture décimale à la notation scientifique et inversement, convertir avec les préfixes.</p>
    `},
    {id: "calcul-litteral", title: "Calcul littéral et équations du premier degré", content: `
      <h4>Expressions littérales</h4>
      <p>Une expression littérale contient des lettres qui représentent des nombres. Conventions : 3 × x s'écrit 3x ; x × x = x<sup>2</sup> ; 1x = x. <strong>Réduire</strong>, c'est regrouper les termes de même nature : 5x + 3 - 2x + 7 = 3x + 10. On ne peut pas ajouter x et x<sup>2</sup>.</p>
      <p>Pour <strong>tester</strong> une égalité, on remplace la lettre par une valeur : si x = -2, 3x<sup>2</sup> - x = 3 × 4 + 2 = 14.</p>
      <h4>Développer : simple distributivité</h4>
      <p><strong>k(a + b) = ka + kb</strong> et <strong>k(a - b) = ka - kb</strong>.</p>
      <p>Ex. : -3(2x - 5) = -6x + 15. Attention aux signes : le facteur -3 multiplie chaque terme.</p>
      <p>Supprimer des parenthèses précédées de « - » : on change les signes de tous les termes. 7 - (2x - 4) = 7 - 2x + 4 = -2x + 11.</p>
      <h4>Double distributivité</h4>
      <p><strong>(a + b)(c + d) = ac + ad + bc + bd</strong>.</p>
      <p><strong>Exemple résolu :</strong> E = (2x + 3)(x - 4) = 2x × x + 2x × (-4) + 3 × x + 3 × (-4) = 2x<sup>2</sup> - 8x + 3x - 12 = <strong>2x<sup>2</sup> - 5x - 12</strong>.</p>
      <h4>Factoriser (facteur commun)</h4>
      <p>Factoriser, c'est transformer une somme en produit : <strong>ka + kb = k(a + b)</strong>. On repère le facteur commun.</p>
      <ul>
        <li>6x + 15 = 3 × 2x + 3 × 5 = 3(2x + 5).</li>
        <li>x<sup>2</sup> - 7x = x × x - 7 × x = x(x - 7).</li>
      </ul>
      <p>Vérification : en redéveloppant, on doit retrouver l'expression de départ.</p>
      <h4>Prouver avec le calcul littéral</h4>
      <p>Ex. : « la somme de trois entiers consécutifs est un multiple de 3 ». On note n, n + 1, n + 2 ; la somme vaut 3n + 3 = 3(n + 1), multiple de 3. Un exemple ne suffit jamais à prouver une propriété générale ; un contre-exemple suffit pour montrer qu'elle est fausse.</p>
      <h4>Équations du premier degré</h4>
      <p>Une <strong>équation</strong> est une égalité contenant une inconnue. Une <strong>solution</strong> est une valeur de l'inconnue qui rend l'égalité vraie. Résoudre, c'est trouver toutes les solutions.</p>
      <p>Règles : on peut <strong>ajouter ou soustraire</strong> un même nombre aux deux membres, et <strong>multiplier ou diviser</strong> les deux membres par un même nombre <strong>non nul</strong>.</p>
      <p><strong>Exemple résolu :</strong> 5x - 7 = 2x + 8.<br>
      On soustrait 2x : 3x - 7 = 8.<br>
      On ajoute 7 : 3x = 15.<br>
      On divise par 3 : x = 5.<br>
      Vérification : 5 × 5 - 7 = 18 et 2 × 5 + 8 = 18. La solution est <strong>5</strong>.</p>
      <p><strong>Exemple avec parenthèses :</strong> 4(x - 2) = 3 - x donne 4x - 8 = 3 - x, puis 5x = 11, donc x = 11/5 = 2,2.</p>
      <h4>Mettre un problème en équation</h4>
      <p>Méthode : 1) choisir l'inconnue (« soit x le prix d'un cahier ») ; 2) traduire l'énoncé par une équation ; 3) résoudre ; 4) vérifier et répondre par une phrase.</p>
      <p><strong>Exemple résolu :</strong> Une sœur a 3 fois l'âge de son frère ; à eux deux ils ont 48 ans. Soit x l'âge du frère : x + 3x = 48, donc 4x = 48 et x = 12. Le frère a 12 ans, sa sœur 36 ans.</p>
      <h4>Pièges</h4>
      <ul>
        <li>(x + 3)<sup>2</sup> n'est pas x<sup>2</sup> + 9 : c'est (x + 3)(x + 3) = x<sup>2</sup> + 6x + 9.</li>
        <li>Dans 3x = 15, on divise par 3 (on ne soustrait pas 3).</li>
        <li>Oublier de changer le signe du dernier terme quand on enlève des parenthèses précédées de « - ».</li>
      </ul>
    `},
    {id: "proportionnalite", title: "Proportionnalité, pourcentages et grandeurs composées", content: `
      <h4>Reconnaître la proportionnalité</h4>
      <p>Deux grandeurs sont <strong>proportionnelles</strong> si l'on passe de l'une à l'autre en multipliant toujours par le même nombre, le <strong>coefficient de proportionnalité</strong>. Dans un tableau, tous les quotients y/x sont égaux. Graphiquement, les points sont <strong>alignés avec l'origine</strong> du repère.</p>
      <p>Contre-exemple : l'âge et la taille d'une personne ne sont pas proportionnels.</p>
      <h4>Quatrième proportionnelle et produit en croix</h4>
      <p>Si a/b = c/d, alors <strong>a × d = b × c</strong> (égalité des produits en croix).</p>
      <p><strong>Exemple résolu :</strong> 6 croissants coûtent 7,20 €. Combien en coûtent 15 ? Prix = 15 × 7,20 / 6 = 108 / 6 = <strong>18 €</strong>.</p>
      <h4>Pourcentages</h4>
      <ul>
        <li>Prendre t % d'une quantité : multiplier par t/100. 15 % de 80 = 0,15 × 80 = 12.</li>
        <li>Calculer un pourcentage : part / total × 100. 9 filles sur 25 élèves : 9/25 × 100 = 36 %.</li>
      </ul>
      <h4>Augmentation et réduction : coefficient multiplicateur</h4>
      <ul>
        <li>Augmenter de t % revient à multiplier par <strong>1 + t/100</strong>. +20 % : × 1,2.</li>
        <li>Diminuer de t % revient à multiplier par <strong>1 - t/100</strong>. -30 % : × 0,7.</li>
      </ul>
      <p><strong>Exemple résolu :</strong> un jean à 45 € est soldé à -40 %. Nouveau prix : 45 × 0,6 = <strong>27 €</strong>.</p>
      <p><strong>Exemple inverse :</strong> après une hausse de 25 %, un abonnement coûte 30 €. Prix initial : 30 / 1,25 = 24 €.</p>
      <p><strong>Piège :</strong> deux évolutions successives ne s'additionnent pas. +10 % puis -10 % : × 1,1 × 0,9 = × 0,99, soit une baisse de 1 %.</p>
      <h4>Échelles, agrandissements et réductions</h4>
      <p>Sur une carte à l'échelle 1/25 000, 1 cm représente 25 000 cm = 250 m. Dans un agrandissement ou une réduction de rapport k, les longueurs sont multipliées par k, les <strong>aires par k<sup>2</sup></strong> et les <strong>volumes par k<sup>3</sup></strong>. Les angles sont conservés.</p>
      <h4>Grandeurs composées</h4>
      <ul>
        <li><strong>Vitesse</strong> : v = d / t. Une voiture parcourt 150 km en 2 h : v = 75 km/h. Durée = distance / vitesse ; distance = vitesse × durée.</li>
        <li>Conversion : 1 m/s = 3,6 km/h (car 1 h = 3 600 s). 72 km/h = 72 000 m / 3 600 s = 20 m/s.</li>
        <li>Piège des durées : 1,5 h = 1 h 30 min (et non 1 h 50 min).</li>
        <li><strong>Débit</strong> (L/min), <strong>masse volumique</strong> (g/cm<sup>3</sup>), consommation (L/100 km) sont aussi des grandeurs quotients.</li>
      </ul>
      <h4>Fonctions : une première approche</h4>
      <p>Une grandeur peut dépendre d'une autre ; on représente cette dépendance par un tableau, une formule ou un graphique. Sur un graphique, on lit l'<strong>image</strong> d'un nombre (abscisse donnée, on lit l'ordonnée) et ses <strong>antécédents</strong>. Une situation de proportionnalité se modélise par une formule du type y = a × x.</p>
      <p><strong>En contrôle :</strong> justifier qu'un tableau est (ou non) de proportionnalité, calculer une quatrième proportionnelle, appliquer un pourcentage d'évolution, calculer une vitesse moyenne.</p>
    `},
    {id: "pythagore", title: "Théorème de Pythagore et réciproque, racine carrée", content: `
      <h4>Vocabulaire</h4>
      <p>Dans un triangle rectangle, l'<strong>hypoténuse</strong> est le côté opposé à l'angle droit ; c'est le plus long côté.</p>
      <h4>Carrés et racine carrée</h4>
      <p>La <strong>racine carrée</strong> d'un nombre positif a, notée √a, est le nombre positif dont le carré vaut a. √49 = 7 car 7<sup>2</sup> = 49. Carrés parfaits à connaître : 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144. √2 ≈ 1,414 n'est pas décimal : on en donne une valeur approchée à la calculatrice.</p>
      <h4>Le théorème de Pythagore</h4>
      <p><strong>Si un triangle ABC est rectangle en A, alors BC<sup>2</sup> = AB<sup>2</sup> + AC<sup>2</sup></strong>. Le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés.</p>
      <p>Il sert à <strong>calculer une longueur</strong> dans un triangle rectangle.</p>
      <p><strong>Exemple résolu 1 (hypoténuse) :</strong> EFG rectangle en E, EF = 6 cm, EG = 8 cm. Calculer FG.<br>
      Le triangle EFG est rectangle en E, donc d'après le théorème de Pythagore : FG<sup>2</sup> = EF<sup>2</sup> + EG<sup>2</sup> = 36 + 64 = 100. Donc FG = √100 = <strong>10 cm</strong>.</p>
      <p><strong>Exemple résolu 2 (côté de l'angle droit) :</strong> RST rectangle en R, ST = 13 cm, RS = 5 cm. Calculer RT.<br>
      D'après le théorème de Pythagore : ST<sup>2</sup> = RS<sup>2</sup> + RT<sup>2</sup>, donc 169 = 25 + RT<sup>2</sup>, RT<sup>2</sup> = 144 et RT = <strong>12 cm</strong>.</p>
      <h4>La réciproque : prouver qu'un triangle est rectangle</h4>
      <p><strong>Si, dans un triangle ABC, BC<sup>2</sup> = AB<sup>2</sup> + AC<sup>2</sup>, alors le triangle est rectangle en A.</strong></p>
      <p>Méthode : on calcule <strong>séparément</strong> le carré du plus grand côté et la somme des carrés des deux autres.</p>
      <p><strong>Exemple résolu :</strong> KLM avec KL = 4,5 ; LM = 7,5 ; KM = 6. Le plus grand côté est [LM].<br>
      LM<sup>2</sup> = 56,25 et KL<sup>2</sup> + KM<sup>2</sup> = 20,25 + 36 = 56,25.<br>
      On constate que LM<sup>2</sup> = KL<sup>2</sup> + KM<sup>2</sup>, donc d'après la réciproque du théorème de Pythagore, le triangle KLM est <strong>rectangle en K</strong> (sommet opposé au plus grand côté).</p>
      <h4>Montrer qu'un triangle n'est pas rectangle</h4>
      <p>Si le carré du plus grand côté est <strong>différent</strong> de la somme des carrés des deux autres, le triangle n'est pas rectangle (c'est la contraposée du théorème). Ex. : côtés 5, 6, 8 : 64 ≠ 25 + 36 = 61, donc pas rectangle.</p>
      <h4>Pièges et rédaction</h4>
      <ul>
        <li>Bien identifier l'hypoténuse avant d'écrire l'égalité.</li>
        <li>Ne pas écrire BC = AB + AC (on additionne les <strong>carrés</strong>).</li>
        <li>Pour la réciproque, ne pas partir de l'égalité « BC<sup>2</sup> = AB<sup>2</sup> + AC<sup>2</sup> » : on calcule chaque membre séparément puis on compare.</li>
        <li>Préciser l'unité et l'arrondi demandé (au mm, au dixième).</li>
      </ul>
      <p><strong>En contrôle :</strong> calculer une longueur (diagonale d'un rectangle, hauteur d'une échelle contre un mur), démontrer qu'un triangle est ou n'est pas rectangle, problèmes de la vie courante.</p>
    `},
    {id: "thales", title: "Théorème de Thalès (triangles emboîtés)", content: `
      <h4>La configuration</h4>
      <p>On considère un triangle ABC, un point M sur le segment [AB] et un point N sur le segment [AC], tels que les droites <strong>(MN) et (BC) sont parallèles</strong>. Le petit triangle AMN est « emboîté » dans le grand triangle ABC : c'est une <strong>réduction</strong> de ABC.</p>
      <h4>Le théorème</h4>
      <p><strong>Si M appartient à [AB], N appartient à [AC] et (MN) // (BC), alors AM/AB = AN/AC = MN/BC.</strong></p>
      <p>Astuce : on écrit en haut les côtés du petit triangle, en bas les côtés correspondants du grand triangle. Les côtés correspondants partent du même sommet A ou sont parallèles.</p>
      <p>Ce rapport commun est le <strong>coefficient de réduction</strong> k (compris entre 0 et 1) : les longueurs du triangle AMN sont celles de ABC multipliées par k.</p>
      <h4>Exemple résolu</h4>
      <p>ABC est un triangle avec AB = 10 cm, AC = 8 cm, BC = 12 cm. M est sur [AB] avec AM = 4 cm ; N est sur [AC] ; (MN) // (BC). Calculer AN et MN.</p>
      <p>Les points A, M, B sont alignés, les points A, N, C sont alignés, et (MN) // (BC). D'après le théorème de Thalès :<br>
      AM/AB = AN/AC = MN/BC, soit 4/10 = AN/8 = MN/12.<br>
      AN = 8 × 4 / 10 = <strong>3,2 cm</strong> (produit en croix).<br>
      MN = 12 × 4 / 10 = <strong>4,8 cm</strong>.</p>
      <h4>Calculer une longueur « restante »</h4>
      <p>Si on demande NC : NC = AC - AN = 8 - 3,2 = 4,8 cm. Piège fréquent : écrire AM/MB au lieu de AM/AB. Les rapports se font toujours avec les longueurs depuis le sommet A.</p>
      <h4>Lien avec la proportionnalité</h4>
      <p>Les longueurs des côtés de AMN sont proportionnelles à celles de ABC. On peut présenter les données dans un tableau de proportionnalité :</p>
      <table>
        <tr><th>Triangle AMN</th><td>AM = 4</td><td>AN = ?</td><td>MN = ?</td></tr>
        <tr><th>Triangle ABC</th><td>AB = 10</td><td>AC = 8</td><td>BC = 12</td></tr>
      </table>
      <h4>Réciproque (parfois vue dès la 4e, approfondie en 3e)</h4>
      <p>Si A, M, B et A, N, C sont alignés dans le même ordre et si AM/AB = AN/AC, alors (MN) et (BC) sont parallèles. Si les rapports sont différents, les droites ne sont pas parallèles. La configuration « papillon » (triangles opposés par le sommet) est au programme de 3e.</p>
      <h4>Applications</h4>
      <ul>
        <li>Calculer la hauteur d'un arbre ou d'un bâtiment à l'aide de son ombre et d'un bâton.</li>
        <li>Problèmes de toits, de rampes, de pentes.</li>
      </ul>
      <p><strong>Rédaction attendue :</strong> 1) citer les données (alignement et parallélisme) ; 2) nommer le théorème ; 3) écrire les trois rapports égaux ; 4) remplacer par les valeurs ; 5) calculer avec le produit en croix ; 6) conclure avec l'unité.</p>
    `},
    {id: "cosinus", title: "Le cosinus d'un angle aigu", content: `
      <h4>Vocabulaire du triangle rectangle</h4>
      <p>Dans un triangle ABC rectangle en A, pour l'angle aigu en B :</p>
      <ul>
        <li>[BC] est l'<strong>hypoténuse</strong> (opposée à l'angle droit) ;</li>
        <li>[AB] est le <strong>côté adjacent</strong> à l'angle B (il forme l'angle avec l'hypoténuse) ;</li>
        <li>[AC] est le <strong>côté opposé</strong> à l'angle B.</li>
      </ul>
      <p>Attention, ces mots dépendent de l'angle choisi : pour l'angle en C, le côté adjacent est [AC].</p>
      <h4>Définition</h4>
      <p><strong>cos(angle B) = côté adjacent / hypoténuse = AB / BC</strong>.</p>
      <p>Le cosinus d'un angle aigu est un nombre <strong>compris entre 0 et 1</strong> (car l'hypoténuse est le plus long côté). Il n'a pas d'unité. Il ne dépend que de l'angle, pas de la taille du triangle.</p>
      <p>Valeurs utiles : cos 0° = 1 ; cos 60° = 0,5 ; cos 90° = 0. Plus l'angle est grand, plus son cosinus est petit.</p>
      <h4>Calculer une longueur (côté adjacent)</h4>
      <p><strong>Exemple résolu :</strong> DEF rectangle en D, EF = 9 cm, angle E = 40°. Calculer DE.<br>
      Dans le triangle DEF rectangle en D : cos(E) = DE / EF, donc cos 40° = DE / 9.<br>
      DE = 9 × cos 40° ≈ <strong>6,9 cm</strong> (arrondi au mm).</p>
      <h4>Calculer l'hypoténuse</h4>
      <p><strong>Exemple résolu :</strong> RST rectangle en R, RS = 5 cm, angle S = 35°. Calculer ST.<br>
      cos(S) = RS / ST, donc cos 35° = 5 / ST et ST = 5 / cos 35° ≈ <strong>6,1 cm</strong>.</p>
      <h4>Calculer un angle</h4>
      <p>On utilise la touche <strong>Arccos</strong> (ou cos<sup>-1</sup>, ou « acs ») de la calculatrice.</p>
      <p><strong>Exemple résolu :</strong> ABC rectangle en A, AB = 4 cm, BC = 7 cm. cos(B) = 4/7 ≈ 0,571, donc angle B = Arccos(4/7) ≈ <strong>55°</strong>. On peut en déduire l'angle C = 90° - 55° = 35° (la somme des angles d'un triangle vaut 180°).</p>
      <h4>Pièges</h4>
      <ul>
        <li>La calculatrice doit être en mode <strong>degrés</strong> (D ou DEG).</li>
        <li>Le cosinus ne s'utilise que dans un <strong>triangle rectangle</strong>, et pour un angle <strong>aigu</strong> (pas l'angle droit).</li>
        <li>Ne pas confondre côté adjacent et côté opposé : faire un schéma codé.</li>
        <li>Si la valeur trouvée d'un cosinus est supérieure à 1, il y a une erreur.</li>
        <li>Garder la valeur exacte (cos 40° ou 4/7) dans les calculs et n'arrondir qu'à la fin.</li>
      </ul>
      <p><strong>Rédaction :</strong> « Dans le triangle ... rectangle en ..., cos(...) = adjacent / hypoténuse », puis remplacer et calculer. Sinus et tangente sont étudiés en 3e.</p>
    `},
    {id: "transformations", title: "Translations et rotations", content: `
      <h4>Rappel : les symétries</h4>
      <p>La <strong>symétrie axiale</strong> (pliage le long d'une droite) et la <strong>symétrie centrale</strong> (demi-tour autour d'un point) ont été vues en 6e et 5e. Elles conservent les longueurs, les angles, les aires et l'alignement.</p>
      <h4>La translation : un glissement</h4>
      <p>La translation qui transforme A en B fait <strong>glisser</strong> une figure sans la tourner : chaque point se déplace selon la même <strong>direction</strong> (celle de la droite (AB)), le même <strong>sens</strong> (de A vers B) et la même <strong>longueur</strong> (AB).</p>
      <p>Si M' est l'image de M par la translation qui transforme A en B, alors <strong>ABM'M est un parallélogramme</strong> (éventuellement aplati). On construit M' en traçant ce parallélogramme, ou en reportant le déplacement sur un quadrillage (ex. « 3 carreaux à droite, 2 vers le haut »).</p>
      <p>Piège : l'ordre des lettres compte. Le parallélogramme est ABM'M (et non ABMM').</p>
      <h4>La rotation : un tour autour d'un point</h4>
      <p>Une rotation est définie par un <strong>centre</strong> O, un <strong>angle</strong> et un <strong>sens</strong> (horaire, celui des aiguilles d'une montre, ou anti-horaire). L'image M' d'un point M vérifie : <strong>OM' = OM</strong> et l'angle MOM' est égal à l'angle de la rotation.</p>
      <p>Construction de l'image de M par la rotation de centre O, d'angle 60° dans le sens anti-horaire : tracer [OM], placer le rapporteur en O, mesurer 60° dans le bon sens, tracer la demi-droite, reporter au compas la longueur OM.</p>
      <p>Cas particulier : la rotation d'angle 180° est la symétrie centrale de centre O.</p>
      <h4>Propriétés communes</h4>
      <p>Translations et rotations (comme les symétries) <strong>conservent</strong> : les longueurs, les angles, les aires, le parallélisme et l'alignement. L'image d'une droite est une droite, l'image d'un cercle est un cercle de même rayon. Une figure et son image sont <strong>superposables</strong>.</p>
      <h4>Reconnaître une transformation</h4>
      <table>
        <tr><th>Transformation</th><th>Mouvement</th><th>Définie par</th></tr>
        <tr><td>Symétrie axiale</td><td>retournement</td><td>un axe</td></tr>
        <tr><td>Symétrie centrale</td><td>demi-tour</td><td>un centre</td></tr>
        <tr><td>Translation</td><td>glissement</td><td>un point et son image (direction, sens, longueur)</td></tr>
        <tr><td>Rotation</td><td>tourner</td><td>un centre, un angle, un sens</td></tr>
      </table>
      <h4>Frises et pavages</h4>
      <p>Une <strong>frise</strong> est obtenue en répétant un motif par une translation dans une seule direction. Un <strong>pavage</strong> recouvre le plan sans trou ni chevauchement, avec des translations dans deux directions (ou des rotations, comme dans les rosaces et certains motifs d'art). On retrouve ces transformations dans l'art (motifs de l'Alhambra, œuvres d'Escher) et dans les programmes Scratch.</p>
      <p><strong>En contrôle :</strong> construire l'image d'une figure, identifier la transformation qui passe d'une figure à une autre, utiliser la conservation des longueurs et des angles pour justifier.</p>
    `},
    {id: "espace", title: "Pyramides, cônes et volumes", content: `
      <h4>La pyramide</h4>
      <p>Une <strong>pyramide</strong> est un solide formé d'une <strong>base</strong> (un polygone) et de <strong>faces latérales triangulaires</strong> qui se rejoignent en un point, le <strong>sommet</strong>. La <strong>hauteur</strong> est la distance entre le sommet et le plan de la base (segment perpendiculaire à la base).</p>
      <p>Une pyramide <strong>régulière</strong> a pour base un polygone régulier (carré, triangle équilatéral...) et ses faces latérales sont des triangles isocèles identiques. Ex. : la pyramide de Khéops (base carrée). Une pyramide à base carrée a 5 faces, 8 arêtes, 5 sommets.</p>
      <h4>Le cône de révolution</h4>
      <p>Un <strong>cône de révolution</strong> est obtenu en faisant tourner un triangle rectangle autour d'un des côtés de l'angle droit. Il a une base en forme de <strong>disque</strong>, un sommet, une hauteur (qui relie le sommet au centre de la base) et une <strong>génératrice</strong> (segment du sommet au bord du disque). Hauteur, rayon et génératrice forment un triangle rectangle : génératrice<sup>2</sup> = hauteur<sup>2</sup> + rayon<sup>2</sup> (Pythagore).</p>
      <h4>Formules de volume</h4>
      <table>
        <tr><th>Solide</th><th>Volume</th></tr>
        <tr><td>Pavé droit</td><td>L × l × h</td></tr>
        <tr><td>Prisme droit, cylindre</td><td>aire de la base × hauteur</td></tr>
        <tr><td>Pyramide, cône</td><td><strong>(aire de la base × hauteur) / 3</strong></td></tr>
        <tr><td>Cône de rayon r</td><td>(π × r<sup>2</sup> × h) / 3</td></tr>
        <tr><td>Boule de rayon r</td><td>(4/3) × π × r<sup>3</sup></td></tr>
      </table>
      <p>Une pyramide a un volume égal au tiers de celui du prisme de même base et même hauteur.</p>
      <h4>Exemples résolus</h4>
      <p><strong>Pyramide :</strong> base carrée de côté 6 cm, hauteur 10 cm. Aire de la base = 36 cm<sup>2</sup>. V = 36 × 10 / 3 = <strong>120 cm<sup>3</sup></strong>.</p>
      <p><strong>Cône :</strong> rayon 3 cm, hauteur 8 cm. V = π × 9 × 8 / 3 = 24π ≈ <strong>75,4 cm<sup>3</sup></strong>.</p>
      <h4>Unités et conversions</h4>
      <p>1 m<sup>3</sup> = 1 000 dm<sup>3</sup> ; 1 dm<sup>3</sup> = 1 000 cm<sup>3</sup> ; <strong>1 L = 1 dm<sup>3</sup></strong> ; 1 mL = 1 cm<sup>3</sup>. Ex. : 120 cm<sup>3</sup> = 0,12 L.</p>
      <h4>Représenter</h4>
      <ul>
        <li><strong>Perspective cavalière</strong> : les faces de face sont en vraie grandeur, les arêtes cachées sont en pointillés, les fuyantes sont parallèles.</li>
        <li><strong>Patron</strong> d'une pyramide : la base et les triangles latéraux reliés. Patron d'un cône : un disque et une portion de disque (secteur).</li>
        <li><strong>Repérage dans un pavé droit</strong> : un point est repéré par trois coordonnées (abscisse, ordonnée, altitude).</li>
      </ul>
      <h4>Agrandissement, réduction</h4>
      <p>Si on réduit un solide de rapport k, son volume est multiplié par k<sup>3</sup>. Ex. : une pyramide réduite de moitié (k = 0,5) a un volume 8 fois plus petit.</p>
      <p><strong>Pièges :</strong> oublier de diviser par 3 ; confondre hauteur et longueur d'une arête latérale ; utiliser le diamètre au lieu du rayon.</p>
    `},
    {id: "stats-probas", title: "Statistiques et probabilités", content: `
      <h4>Statistiques : vocabulaire</h4>
      <p>On étudie un <strong>caractère</strong> (note, taille...) sur une <strong>population</strong>. L'<strong>effectif</strong> d'une valeur est le nombre de fois où elle apparaît ; l'effectif total est le nombre de données. La <strong>fréquence</strong> = effectif / effectif total (entre 0 et 1, ou en %).</p>
      <h4>Moyenne, médiane, étendue</h4>
      <ul>
        <li><strong>Moyenne</strong> : somme des valeurs / effectif total. Moyenne pondérée : on multiplie chaque valeur par son effectif (ou coefficient).</li>
        <li><strong>Médiane</strong> : valeur qui partage la série <strong>rangée dans l'ordre croissant</strong> en deux groupes de même effectif. Au moins la moitié des valeurs lui sont inférieures ou égales.</li>
        <li><strong>Étendue</strong> : plus grande valeur - plus petite valeur. Elle mesure la dispersion.</li>
      </ul>
      <p><strong>Exemple résolu :</strong> notes : 12 ; 8 ; 15 ; 10 ; 17 ; 9 ; 14.<br>
      Rangées : 8 ; 9 ; 10 ; 12 ; 14 ; 15 ; 17 (7 valeurs).<br>
      Moyenne = 85 / 7 ≈ 12,1. Médiane : la 4e valeur, <strong>12</strong>. Étendue = 17 - 8 = <strong>9</strong>.</p>
      <p>Si l'effectif est pair (ex. 8 valeurs), la médiane est la moyenne des 4e et 5e valeurs. La médiane est moins sensible aux valeurs extrêmes que la moyenne.</p>
      <h4>Représentations</h4>
      <p>Diagramme en bâtons, <strong>diagramme circulaire</strong> (angle = fréquence × 360°), histogramme pour des classes de même amplitude, courbes. Ex. : 25 % des élèves correspondent à un angle de 0,25 × 360 = 90°.</p>
      <h4>Probabilités : vocabulaire</h4>
      <ul>
        <li><strong>Expérience aléatoire</strong> : on connaît les résultats possibles mais on ne peut pas prévoir lequel sortira (lancer un dé).</li>
        <li><strong>Issue</strong> : un résultat possible (obtenir 4).</li>
        <li><strong>Événement</strong> : ensemble d'issues (« obtenir un nombre pair » = {2 ; 4 ; 6}).</li>
        <li>Événement <strong>certain</strong> (probabilité 1), <strong>impossible</strong> (probabilité 0).</li>
        <li><strong>Événement contraire</strong> de A, noté « non A » : il se réalise quand A ne se réalise pas. P(non A) = 1 - P(A).</li>
        <li>Deux événements sont <strong>incompatibles</strong> s'ils ne peuvent pas se réaliser en même temps.</li>
      </ul>
      <h4>Calculer une probabilité</h4>
      <p>Une probabilité est un nombre <strong>entre 0 et 1</strong>. En situation d'<strong>équiprobabilité</strong> (toutes les issues ont la même chance) : <strong>P(A) = nombre d'issues favorables / nombre d'issues possibles</strong>.</p>
      <p><strong>Exemple résolu :</strong> un sac contient 5 boules rouges, 3 vertes, 2 bleues. On tire une boule au hasard. P(rouge) = 5/10 = 1/2 ; P(verte) = 3/10 ; P(non bleue) = 1 - 2/10 = 8/10 = 4/5. La somme des probabilités de toutes les issues vaut 1.</p>
      <h4>Fréquence et probabilité</h4>
      <p>Quand on répète une expérience un grand nombre de fois (simulation au tableur ou avec Scratch), la <strong>fréquence</strong> d'apparition d'un événement se rapproche de sa <strong>probabilité</strong>. Sur 10 lancers, on peut obtenir 4 fois « pile » ; sur 10 000, on sera proche de 50 %.</p>
      <p><strong>Pièges :</strong> une probabilité ne peut pas valoir 1,2 ou -0,3 ; ne pas oublier de ranger la série avant de chercher la médiane ; un dé truqué n'est pas équiprobable.</p>
    `},
    {id: "algorithmique", title: "Algorithmique et programmation (Scratch)", content: `
      <h4>Algorithme et programme</h4>
      <p>Un <strong>algorithme</strong> est une suite finie d'instructions qui permet de résoudre un problème. Un <strong>programme</strong> est un algorithme écrit dans un langage compris par l'ordinateur. Au collège, on utilise <strong>Scratch</strong>, un langage par blocs : un <strong>lutin</strong> exécute des <strong>scripts</strong>.</p>
      <h4>Les briques essentielles</h4>
      <ul>
        <li><strong>Événement</strong> : déclenche un script (« quand le drapeau vert est cliqué », « quand la touche espace est pressée », « quand je reçois message »).</li>
        <li><strong>Séquence</strong> : les instructions s'exécutent dans l'ordre, de haut en bas.</li>
        <li><strong>Boucle « répéter n fois »</strong> : répète un bloc un nombre connu de fois.</li>
        <li><strong>Boucle « répéter jusqu'à »</strong> : répète tant qu'une condition n'est pas vraie. <strong>« Répéter indéfiniment »</strong> : boucle sans fin (pour un jeu).</li>
        <li><strong>Instruction conditionnelle</strong> : « si ... alors ... sinon ... ».</li>
        <li><strong>Variable</strong> : case mémoire qui porte un nom et contient une valeur qui peut changer (score, compteur). Blocs « mettre ... à » et « ajouter ... à ».</li>
        <li><strong>Bloc personnalisé</strong> (« Créer un bloc ») : un sous-programme réutilisable, par exemple « carré » avec un paramètre « côté ».</li>
      </ul>
      <h4>Tracer des figures</h4>
      <p>Avec le stylo : « avancer de 100 », « tourner de 90 degrés ». Pour tracer un polygone régulier à n côtés, on répète n fois : avancer, puis tourner de <strong>360/n degrés</strong>.</p>
      <p><strong>Exemple résolu :</strong> triangle équilatéral : répéter 3 fois [avancer de 80 ; tourner de 120 degrés]. Piège : tourner de 60° (l'angle intérieur) ne ferme pas le triangle ; il faut tourner de l'angle extérieur 120°.</p>
      <p>Hexagone : répéter 6 fois [avancer ; tourner de 60°]. Carré : 4 fois, 90°.</p>
      <h4>Programmes de calcul</h4>
      <p><strong>Exemple résolu :</strong> le script demande un nombre, met x à la réponse, puis met résultat à (x + 3) × 2 - 6 et dit le résultat. Avec 5 : (5 + 3) × 2 - 6 = 10. Avec x quelconque : 2x + 6 - 6 = 2x. Le programme renvoie toujours le <strong>double</strong> du nombre choisi (lien avec le calcul littéral).</p>
      <h4>Coordonnées dans Scratch</h4>
      <p>La scène est un repère : x va de -240 à 240, y de -180 à 180, le centre est (0 ; 0). « aller à x : ... y : ... » place le lutin ; « s'orienter à 90 » le tourne vers la droite (0 : vers le haut).</p>
      <h4>Tests et capteurs</h4>
      <p>Conditions utiles : « touche ... pressée ? », « couleur ... touchée ? », « x position &gt; 200 ». Exemple de jeu : si le lutin touche la couleur rouge, alors ajouter 1 à score et dire « Bravo ».</p>
      <h4>Lire et corriger un script</h4>
      <p>En contrôle (et au brevet), on demande souvent : ce que dessine ou affiche un script, la valeur finale d'une variable, de compléter un script ou d'en corriger une erreur (mauvais angle, boucle mal placée, variable non initialisée). Astuce : exécuter le script « à la main » en notant la valeur des variables à chaque étape.</p>
    `}
  ],
  periods: [
    {"id":"p1","label":"Chapitre 1 : Nombres relatifs","dates":"Sep","themeIds":["relatifs"]},
    {"id":"p2","label":"Chapitre 2 : Pythagore","dates":"Sep–Oct","themeIds":["pythagore"]},
    {"id":"p3","label":"Chapitre 3 : Fractions","dates":"Oct–Nov","themeIds":["fractions"]},
    {"id":"p4","label":"Chapitre 4 : Calcul littéral et équations","dates":"Nov–Déc","themeIds":["calcul-litteral"]},
    {"id":"p5","label":"Chapitre 5 : Puissances","dates":"Déc–Jan","themeIds":["puissances"]},
    {"id":"p6","label":"Chapitre 6 : Proportionnalité et Thalès","dates":"Jan–Fév","themeIds":["proportionnalite","thales"]},
    {"id":"p7","label":"Chapitre 7 : Statistiques et probabilités","dates":"Mars","themeIds":["stats-probas"]},
    {"id":"p8","label":"Chapitre 8 : Cosinus","dates":"Mars–Avr","themeIds":["cosinus"]},
    {"id":"p9","label":"Chapitre 9 : Translations et rotations","dates":"Avr–Mai","themeIds":["transformations"]},
    {"id":"p10","label":"Chapitre 10 : Pyramides et cônes","dates":"Mai–Juin","themeIds":["espace"]},
    {"id":"p11","label":"Chapitre 11 : Algorithmique (Scratch)","dates":"Toute l'année","themeIds":["algorithmique"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["relatifs","fractions","puissances","calcul-litteral","proportionnalite","pythagore","thales","cosinus","transformations","espace","stats-probas","algorithmique"]}
  ]
};
