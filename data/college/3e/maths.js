// Mathématiques 3e (programme cycle 4, 2015 modifié 2018 et 2020)
COURS["maths-3e"] = {
  label: "Mathématiques 3e",
  shortLabel: "Maths",
  icon: "📐",
  level: "3e",
  color: "maths",
  cardClass: "maths",
  themeClass: "maths-theme",
  badgeClass: "badge-cm2-m",
  desc: "Arithmétique, calcul littéral, fonctions, Thalès, trigo, probabilités",
  themes: [
    {id: "arithmetique", title: "Arithmétique : diviseurs, multiples et nombres premiers", content: `
      <h4>Diviseurs et multiples</h4>
      <p>a et b sont des nombres entiers (b non nul). On dit que <strong>b est un diviseur de a</strong> (ou que <strong>a est un multiple de b</strong>, ou que a est divisible par b) s'il existe un entier k tel que <strong>a = b × k</strong>. Autrement dit, la division euclidienne de a par b tombe juste : le reste est 0.</p>
      <ul>
        <li>Exemple : 84 = 7 × 12, donc 7 est un diviseur de 84 et 84 est un multiple de 7.</li>
        <li>Contre-exemple : 50 = 7 × 7 + 1, le reste vaut 1, donc 7 ne divise pas 50.</li>
      </ul>
      <p>Rappel de la <strong>division euclidienne</strong> : a = b × q + r avec 0 ≤ r &lt; b (q est le quotient, r le reste). Exemple : 125 = 9 × 13 + 8.</p>
      <h4>Critères de divisibilité</h4>
      <ul>
        <li>par <strong>2</strong> : le chiffre des unités est pair (0, 2, 4, 6, 8) ;</li>
        <li>par <strong>3</strong> : la somme des chiffres est un multiple de 3 (ex. 471 : 4 + 7 + 1 = 12, donc oui) ;</li>
        <li>par <strong>4</strong> : le nombre formé par les deux derniers chiffres est un multiple de 4 (ex. 1 316 : 16 est multiple de 4) ;</li>
        <li>par <strong>5</strong> : le chiffre des unités est 0 ou 5 ;</li>
        <li>par <strong>9</strong> : la somme des chiffres est un multiple de 9 ;</li>
        <li>par <strong>10</strong> : le chiffre des unités est 0.</li>
      </ul>
      <h4>Nombres premiers</h4>
      <p>Un <strong>nombre premier</strong> est un entier qui possède <strong>exactement deux diviseurs</strong> : 1 et lui-même. Les nombres premiers inférieurs à 50 sont : 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.</p>
      <ul>
        <li><strong>Piège :</strong> 1 n'est pas premier (il n'a qu'un seul diviseur).</li>
        <li>2 est le seul nombre premier pair.</li>
        <li>Pour savoir si un nombre n est premier, on teste sa divisibilité par les nombres premiers 2, 3, 5, 7, 11… tant que leur carré reste inférieur ou égal à n. Exemple : 97 n'est divisible ni par 2, ni par 3, ni par 5, ni par 7, et 11² = 121 &gt; 97 : donc 97 est premier.</li>
      </ul>
      <h4>Décomposition en produit de facteurs premiers</h4>
      <p>Tout entier supérieur ou égal à 2 peut s'écrire comme un <strong>produit de nombres premiers</strong>, et cette écriture est unique (à l'ordre près des facteurs).</p>
      <p><strong>Exemple résolu :</strong> décomposer 360.</p>
      <ul>
        <li>360 = 2 × 180</li>
        <li>180 = 2 × 90, 90 = 2 × 45</li>
        <li>45 = 3 × 15, 15 = 3 × 5</li>
        <li>Donc <strong>360 = 2<sup>3</sup> × 3<sup>2</sup> × 5</strong>.</li>
      </ul>
      <p>Méthode : on divise par le plus petit nombre premier possible (2, puis 3, puis 5…) jusqu'à obtenir 1.</p>
      <h4>Applications</h4>
      <p><strong>Rendre une fraction irréductible.</strong> Une fraction est irréductible quand le numérateur et le dénominateur n'ont aucun diviseur commun autre que 1.</p>
      <p>Exemple : simplifier 84/126. On décompose : 84 = 2<sup>2</sup> × 3 × 7 et 126 = 2 × 3<sup>2</sup> × 7. Les facteurs communs sont 2 × 3 × 7 = 42. Donc 84/126 = (2 × 42)/(3 × 42) = <strong>2/3</strong>.</p>
      <p><strong>Problème de partage (plus grand diviseur commun).</strong> Un fleuriste a 84 roses et 126 tulipes. Il veut faire le plus grand nombre de bouquets identiques en utilisant toutes les fleurs. Le nombre de bouquets doit diviser 84 et 126 : c'est le plus grand diviseur commun, 42. Il fait 42 bouquets de 84 ÷ 42 = 2 roses et 126 ÷ 42 = 3 tulipes.</p>
      <p><strong>Problème de multiples communs.</strong> Deux phares s'allument ensemble ; l'un clignote toutes les 12 s, l'autre toutes les 18 s. Ils se rallument ensemble au plus petit multiple commun de 12 et 18 : les multiples de 18 sont 18, 36… et 36 est multiple de 12. Réponse : 36 s.</p>
      <h4>Au brevet</h4>
      <ul>
        <li>On demande souvent : « 2 023 est-il premier ? », « décomposer 1 386 en produit de facteurs premiers », « justifier qu'on peut faire 42 paquets ».</li>
        <li>Pour justifier qu'un nombre n'est pas premier, il suffit de donner un diviseur autre que 1 et lui-même (ex. 91 = 7 × 13).</li>
        <li>Rédige toujours une phrase de conclusion.</li>
      </ul>
    `},
    {id: "puissances", title: "Puissances, notation scientifique et racines carrées", content: `
      <h4>Puissances d'un nombre</h4>
      <p>Pour un nombre a et un entier n ≥ 1 : <strong>a<sup>n</sup> = a × a × … × a</strong> (n facteurs). On lit « a exposant n » ou « a puissance n ».</p>
      <ul>
        <li>a<sup>1</sup> = a et, pour a non nul, <strong>a<sup>0</sup> = 1</strong>.</li>
        <li><strong>a<sup>−n</sup> = 1 / a<sup>n</sup></strong> (a non nul). Exemple : 2<sup>−3</sup> = 1/2<sup>3</sup> = 1/8.</li>
        <li>Puissances de 10 : 10<sup>4</sup> = 10 000 (1 suivi de 4 zéros) ; 10<sup>−3</sup> = 0,001 (le 1 est au 3<sup>e</sup> rang après la virgule).</li>
      </ul>
      <h4>Règles de calcul</h4>
      <table>
        <tr><th>Règle</th><th>Exemple</th></tr>
        <tr><td>a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup></td><td>10<sup>3</sup> × 10<sup>5</sup> = 10<sup>8</sup></td></tr>
        <tr><td>a<sup>m</sup> / a<sup>n</sup> = a<sup>m−n</sup></td><td>10<sup>2</sup> / 10<sup>6</sup> = 10<sup>−4</sup></td></tr>
        <tr><td>(a<sup>m</sup>)<sup>n</sup> = a<sup>m×n</sup></td><td>(10<sup>2</sup>)<sup>3</sup> = 10<sup>6</sup></td></tr>
      </table>
      <p><strong>Pièges fréquents :</strong></p>
      <ul>
        <li>(−3)<sup>2</sup> = (−3) × (−3) = 9, mais −3<sup>2</sup> = −(3 × 3) = −9.</li>
        <li>2<sup>3</sup> n'est pas 2 × 3 : 2<sup>3</sup> = 8.</li>
        <li>Priorités : les puissances se calculent avant les multiplications. 5 × 2<sup>3</sup> = 5 × 8 = 40.</li>
        <li>Une puissance d'un nombre négatif est positive si l'exposant est pair, négative s'il est impair : (−2)<sup>3</sup> = −8.</li>
      </ul>
      <h4>Préfixes et puissances de 10</h4>
      <p>giga (G) = 10<sup>9</sup> ; méga (M) = 10<sup>6</sup> ; kilo (k) = 10<sup>3</sup> ; milli (m) = 10<sup>−3</sup> ; micro (µ) = 10<sup>−6</sup> ; nano (n) = 10<sup>−9</sup>. Exemple : 5 Go = 5 × 10<sup>9</sup> octets.</p>
      <h4>Notation scientifique</h4>
      <p>L'écriture scientifique d'un nombre positif est <strong>a × 10<sup>n</sup></strong> où <strong>1 ≤ a &lt; 10</strong> (un seul chiffre non nul avant la virgule) et n est un entier relatif.</p>
      <ul>
        <li>384 000 km = 3,84 × 10<sup>5</sup> km (on a déplacé la virgule de 5 rangs vers la gauche).</li>
        <li>0,000 072 = 7,2 × 10<sup>−5</sup> (virgule déplacée de 5 rangs vers la droite : exposant négatif).</li>
        <li>Piège : 25 × 10<sup>3</sup> n'est pas une écriture scientifique (25 ≥ 10). On écrit 2,5 × 10<sup>4</sup>.</li>
      </ul>
      <p><strong>Exemple résolu :</strong> calculer A = (6 × 10<sup>4</sup>) × (5 × 10<sup>−7</sup>) et donner l'écriture scientifique.</p>
      <ul>
        <li>On regroupe : A = (6 × 5) × (10<sup>4</sup> × 10<sup>−7</sup>) = 30 × 10<sup>−3</sup>.</li>
        <li>30 = 3 × 10<sup>1</sup>, donc A = 3 × 10<sup>1</sup> × 10<sup>−3</sup> = <strong>3 × 10<sup>−2</sup></strong>.</li>
      </ul>
      <p>Utilité : comparer des ordres de grandeur. La lumière parcourt environ 3 × 10<sup>8</sup> m/s ; un virus mesure environ 10<sup>−7</sup> m.</p>
      <h4>Racine carrée</h4>
      <p>La <strong>racine carrée</strong> d'un nombre positif a, notée <strong>√a</strong>, est le nombre <strong>positif</strong> dont le carré est égal à a : (√a)<sup>2</sup> = a et √a ≥ 0.</p>
      <ul>
        <li>Carrés parfaits à connaître : √0 = 0, √1 = 1, √4 = 2, √9 = 3, √16 = 4, √25 = 5, √36 = 6, √49 = 7, √64 = 8, √81 = 9, √100 = 10, √121 = 11, √144 = 12.</li>
        <li>√(−4) n'existe pas : un carré n'est jamais négatif.</li>
        <li>√2 ≈ 1,414 n'est pas un nombre décimal : on donne une valeur approchée avec la calculatrice.</li>
        <li>Pour a ≥ 0 : √(a<sup>2</sup>) = a. Exemple : √(7<sup>2</sup>) = 7.</li>
      </ul>
      <p>Usage principal : dans le théorème de Pythagore (calcul d'une longueur) et pour résoudre x<sup>2</sup> = a. Exemple : si BC<sup>2</sup> = 50, alors BC = √50 ≈ 7,1 cm (arrondi au dixième).</p>
      <p><strong>Encadrer une racine :</strong> 49 &lt; 50 &lt; 64, donc 7 &lt; √50 &lt; 8.</p>
      <h4>Au brevet</h4>
      <ul>
        <li>Donner une écriture scientifique, comparer des ordres de grandeur (astronomie, informatique, biologie).</li>
        <li>Calculer un quotient de puissances de 10 sans calculatrice en montrant les étapes.</li>
        <li>Donner une longueur « arrondie au dixième » après une racine carrée.</li>
      </ul>
    `},
    {id: "calcul-litteral", title: "Calcul littéral : développer, factoriser, identités remarquables", content: `
      <h4>Vocabulaire</h4>
      <p>Une <strong>expression littérale</strong> contient des lettres qui représentent des nombres. Une <strong>somme</strong> est le résultat d'une addition (ses termes), un <strong>produit</strong> le résultat d'une multiplication (ses facteurs). La dernière opération effectuée donne la nature de l'expression : 3(x + 2) est un produit, 3x + 6 est une somme.</p>
      <ul>
        <li><strong>Développer</strong> : transformer un produit en somme.</li>
        <li><strong>Factoriser</strong> : transformer une somme en produit.</li>
        <li><strong>Réduire</strong> : regrouper les termes de même nature (5x + 3x = 8x ; x × x = x<sup>2</sup>).</li>
      </ul>
      <h4>Distributivité</h4>
      <ul>
        <li>Simple distributivité : <strong>k(a + b) = ka + kb</strong> et k(a − b) = ka − kb.</li>
        <li>Double distributivité : <strong>(a + b)(c + d) = ac + ad + bc + bd</strong>.</li>
      </ul>
      <p><strong>Exemple résolu :</strong> développer et réduire A = (2x − 3)(x + 5).</p>
      <ul>
        <li>A = 2x × x + 2x × 5 − 3 × x − 3 × 5</li>
        <li>A = 2x<sup>2</sup> + 10x − 3x − 15</li>
        <li>A = <strong>2x<sup>2</sup> + 7x − 15</strong></li>
      </ul>
      <p><strong>Signe moins devant une parenthèse :</strong> on change tous les signes à l'intérieur. 5 − (2x − 4) = 5 − 2x + 4 = 9 − 2x. Pour B = x<sup>2</sup> − (x + 1)(x − 3), on développe d'abord le produit entre crochets : (x + 1)(x − 3) = x<sup>2</sup> − 2x − 3, puis B = x<sup>2</sup> − [x<sup>2</sup> − 2x − 3] = x<sup>2</sup> − x<sup>2</sup> + 2x + 3 = 2x + 3.</p>
      <h4>Identités remarquables</h4>
      <p>Pour tous nombres a et b :</p>
      <ul>
        <li><strong>(a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup></strong></li>
        <li><strong>(a − b)<sup>2</sup> = a<sup>2</sup> − 2ab + b<sup>2</sup></strong></li>
        <li><strong>(a + b)(a − b) = a<sup>2</sup> − b<sup>2</sup></strong></li>
      </ul>
      <p>Exemples : (x + 3)<sup>2</sup> = x<sup>2</sup> + 6x + 9 ; (2x − 5)<sup>2</sup> = 4x<sup>2</sup> − 20x + 25 ; (x + 7)(x − 7) = x<sup>2</sup> − 49.</p>
      <p><strong>Piège classique :</strong> (x + 3)<sup>2</sup> n'est pas égal à x<sup>2</sup> + 9. Il manque le double produit 6x. Vérification avec x = 1 : (1 + 3)<sup>2</sup> = 16 alors que 1 + 9 = 10.</p>
      <p>Calcul mental : 101<sup>2</sup> = (100 + 1)<sup>2</sup> = 10 000 + 200 + 1 = 10 201 ; 49 × 51 = (50 − 1)(50 + 1) = 2 500 − 1 = 2 499.</p>
      <h4>Factoriser</h4>
      <p><strong>1. Avec un facteur commun :</strong> ka + kb = k(a + b).</p>
      <ul>
        <li>6x + 15 = 3 × 2x + 3 × 5 = 3(2x + 5).</li>
        <li>x<sup>2</sup> − 4x = x × x − 4 × x = x(x − 4).</li>
        <li>Facteur commun entre parenthèses : (x + 1)(2x − 3) + (x + 1)(x + 4) = (x + 1)[(2x − 3) + (x + 4)] = (x + 1)(3x + 1).</li>
      </ul>
      <p><strong>2. Avec l'identité a<sup>2</sup> − b<sup>2</sup> = (a + b)(a − b) :</strong></p>
      <ul>
        <li>x<sup>2</sup> − 25 = x<sup>2</sup> − 5<sup>2</sup> = (x + 5)(x − 5).</li>
        <li>9x<sup>2</sup> − 16 = (3x)<sup>2</sup> − 4<sup>2</sup> = (3x + 4)(3x − 4).</li>
      </ul>
      <h4>Prouver un résultat général</h4>
      <p>Le calcul littéral sert à démontrer. <strong>Exemple :</strong> « Montrer que la somme de trois entiers consécutifs est un multiple de 3. » On note n, n + 1, n + 2 les trois entiers. Leur somme vaut n + n + 1 + n + 2 = 3n + 3 = 3(n + 1) : c'est bien un multiple de 3.</p>
      <p><strong>Programme de calcul (exercice type brevet) :</strong> « Choisir un nombre ; lui ajouter 3 ; élever au carré ; soustraire le carré du nombre de départ. » Avec x : (x + 3)<sup>2</sup> − x<sup>2</sup> = x<sup>2</sup> + 6x + 9 − x<sup>2</sup> = 6x + 9. Avec 2 : 6 × 2 + 9 = 21 (vérification : 5<sup>2</sup> − 2<sup>2</sup> = 25 − 4 = 21).</p>
      <h4>Au brevet</h4>
      <ul>
        <li>Un exemple numérique ne prouve pas qu'une propriété est toujours vraie ; un seul contre-exemple suffit pour montrer qu'elle est fausse.</li>
        <li>Pour tester une égalité, on peut remplacer x par une valeur ; pour la prouver, on développe.</li>
      </ul>
    `},
    {id: "equations", title: "Équations, équation produit nul et inéquations", content: `
      <h4>Équation : vocabulaire</h4>
      <p>Une <strong>équation</strong> est une égalité qui contient une inconnue (souvent x). Une <strong>solution</strong> est une valeur de x pour laquelle l'égalité est vraie. <strong>Résoudre</strong> l'équation, c'est trouver toutes les solutions.</p>
      <p>Tester si un nombre est solution : on remplace x dans chaque membre. Pour 3x − 1 = x + 7 et x = 4 : 3 × 4 − 1 = 11 et 4 + 7 = 11. Les deux membres sont égaux : 4 est solution.</p>
      <h4>Règles de résolution</h4>
      <ul>
        <li>On peut <strong>ajouter ou soustraire</strong> le même nombre aux deux membres.</li>
        <li>On peut <strong>multiplier ou diviser</strong> les deux membres par le même nombre <strong>non nul</strong>.</li>
      </ul>
      <p><strong>Exemple résolu :</strong> résoudre 5x − 7 = 2x + 8.</p>
      <ul>
        <li>On soustrait 2x : 3x − 7 = 8.</li>
        <li>On ajoute 7 : 3x = 15.</li>
        <li>On divise par 3 : x = 5.</li>
        <li>Vérification : 5 × 5 − 7 = 18 et 2 × 5 + 8 = 18. La solution est <strong>5</strong>.</li>
      </ul>
      <p>Avec des parenthèses : 3(x − 2) = 2x + 1 donne 3x − 6 = 2x + 1, puis x = 7.</p>
      <h4>Équation produit nul</h4>
      <p><strong>Propriété :</strong> un produit de facteurs est nul si et seulement si <strong>l'un au moins de ses facteurs est nul</strong>. Donc A × B = 0 équivaut à A = 0 ou B = 0.</p>
      <p><strong>Exemple résolu :</strong> résoudre (2x − 6)(x + 4) = 0.</p>
      <ul>
        <li>C'est un produit nul, donc 2x − 6 = 0 ou x + 4 = 0.</li>
        <li>2x = 6, donc x = 3 ; ou x = −4.</li>
        <li>L'équation a <strong>deux solutions : 3 et −4</strong>.</li>
      </ul>
      <p>Si l'équation n'a pas la forme d'un produit, on <strong>factorise</strong> d'abord. Exemple : x<sup>2</sup> − 5x = 0 devient x(x − 5) = 0 ; solutions 0 et 5. <strong>Piège :</strong> ne pas diviser par x, on perdrait la solution 0.</p>
      <h4>Équations x<sup>2</sup> = a</h4>
      <ul>
        <li>Si a &gt; 0 : deux solutions, <strong>√a et −√a</strong>. Exemple : x<sup>2</sup> = 49 donne x = 7 ou x = −7.</li>
        <li>Si a = 0 : une seule solution, 0.</li>
        <li>Si a &lt; 0 : aucune solution (un carré est toujours positif ou nul).</li>
      </ul>
      <p>Justification avec a<sup>2</sup> − b<sup>2</sup> : x<sup>2</sup> = 49 équivaut à x<sup>2</sup> − 49 = 0, soit (x − 7)(x + 7) = 0.</p>
      <h4>Mettre un problème en équation</h4>
      <p>Méthode : 1) choisir l'inconnue ; 2) écrire l'équation ; 3) la résoudre ; 4) conclure par une phrase et vérifier.</p>
      <p><strong>Exemple :</strong> « Un rectangle a un périmètre de 46 cm. Sa longueur mesure 5 cm de plus que sa largeur. Quelles sont ses dimensions ? » Soit x la largeur. La longueur vaut x + 5. Périmètre : 2(x + x + 5) = 46, soit 4x + 10 = 46, donc 4x = 36 et x = 9. Le rectangle mesure 9 cm sur 14 cm (vérification : 2 × 23 = 46).</p>
      <h4>Inéquations</h4>
      <p>Une inéquation utilise &lt;, &gt;, ≤ ou ≥. Les règles sont les mêmes que pour les équations, avec une exception importante :</p>
      <ul>
        <li><strong>Quand on multiplie ou divise par un nombre négatif, on change le sens de l'inégalité.</strong></li>
      </ul>
      <p><strong>Exemple résolu :</strong> résoudre −3x + 4 ≤ 19.</p>
      <ul>
        <li>On soustrait 4 : −3x ≤ 15.</li>
        <li>On divise par −3 (négatif) et on change le sens : x ≥ −5.</li>
        <li>Les solutions sont <strong>tous les nombres supérieurs ou égaux à −5</strong>. Sur une droite graduée, on hachure la partie à gauche de −5 et on garde −5 (crochet tourné vers les solutions).</li>
      </ul>
      <p>Exemple concret : « Un forfait coûte 12 € plus 0,5 € par SMS. Avec 30 €, combien de SMS au maximum ? » 12 + 0,5x ≤ 30, donc 0,5x ≤ 18 et x ≤ 36 : au plus 36 SMS.</p>
      <h4>Au brevet</h4>
      <ul>
        <li>Toujours vérifier la solution trouvée.</li>
        <li>Dans un problème, la solution doit avoir un sens (une longueur est positive, un nombre d'objets est entier).</li>
        <li>Un tableur peut aussi servir à chercher une solution par essais.</li>
      </ul>
    `},
    {id: "fonctions", title: "Notion de fonction : image, antécédent, représentations", content: `
      <h4>Définition</h4>
      <p>Une <strong>fonction</strong> est un processus qui, à un nombre x, associe <strong>un unique</strong> nombre noté f(x). On écrit <strong>f : x ⟼ f(x)</strong>, ce qui se lit « f est la fonction qui à x associe f(x) ».</p>
      <ul>
        <li>f(x) est l'<strong>image</strong> de x par f.</li>
        <li>x est <strong>un antécédent</strong> de f(x).</li>
        <li>Un nombre a <strong>une seule image</strong>, mais il peut avoir <strong>zéro, un ou plusieurs antécédents</strong>.</li>
      </ul>
      <p>Exemple : f(x) = x<sup>2</sup>. f(3) = 9 et f(−3) = 9 : 9 a deux antécédents (3 et −3). −4 n'a aucun antécédent.</p>
      <h4>Trois façons de définir une fonction</h4>
      <p><strong>1. Par une formule (expression algébrique).</strong> f(x) = 2x<sup>2</sup> − 3.</p>
      <ul>
        <li>Image de 4 : f(4) = 2 × 4<sup>2</sup> − 3 = 2 × 16 − 3 = 29.</li>
        <li>Image de −1 : f(−1) = 2 × (−1)<sup>2</sup> − 3 = 2 − 3 = −1.</li>
        <li>Antécédents de 5 : on résout 2x<sup>2</sup> − 3 = 5, soit x<sup>2</sup> = 4, donc x = 2 ou x = −2.</li>
      </ul>
      <p><strong>2. Par un tableau de valeurs.</strong></p>
      <table>
        <tr><th>x</th><td>−2</td><td>0</td><td>1</td><td>3</td><td>5</td></tr>
        <tr><th>g(x)</th><td>4</td><td>−1</td><td>4</td><td>0</td><td>7</td></tr>
      </table>
      <p>On lit : l'image de 3 par g est 0, g(3) = 0. Les antécédents de 4 (dans le tableau) sont −2 et 1. On ne cherche les images que sur la ligne du bas, les antécédents que sur la ligne du haut.</p>
      <p><strong>3. Par une représentation graphique (courbe).</strong> Dans un repère, la courbe de f est l'ensemble des points de coordonnées (x ; f(x)).</p>
      <ul>
        <li>Lire une <strong>image</strong> : on part de x sur l'axe des abscisses (horizontal), on monte (ou descend) jusqu'à la courbe, puis on lit l'ordonnée sur l'axe vertical.</li>
        <li>Lire des <strong>antécédents</strong> : on part de la valeur sur l'axe des ordonnées, on trace une horizontale, et on lit les abscisses de <strong>tous</strong> les points d'intersection avec la courbe.</li>
        <li>Un point A(2 ; 5) appartient à la courbe de f si et seulement si f(2) = 5.</li>
      </ul>
      <p><strong>Exemple résolu :</strong> le point B(−1 ; 3) est-il sur la courbe de h(x) = x<sup>2</sup> + 2x + 4 ? On calcule h(−1) = 1 − 2 + 4 = 3. Comme h(−1) = 3, oui, B est sur la courbe.</p>
      <h4>Notations et pièges</h4>
      <ul>
        <li>f désigne la fonction ; f(x) est un nombre. On écrit « f(3) = 7 », pas « f = 7 ».</li>
        <li>« L'image de 7 » et « l'antécédent de 7 » ne sont pas la même chose : lis bien la question.</li>
        <li>Lecture graphique = valeur approchée : on écrit « environ » ou on donne la précision permise par le quadrillage.</li>
        <li>Une courbe peut montrer qu'il y a plusieurs antécédents : ne pas en oublier.</li>
      </ul>
      <h4>Fonctions et situations concrètes</h4>
      <p>Les fonctions modélisent des grandeurs qui dépendent d'une autre : la distance de freinage en fonction de la vitesse, la température en fonction de l'heure, le prix en fonction de la quantité. Exemple : l'aire d'un carré de côté x est A(x) = x<sup>2</sup> ; A(5) = 25 cm<sup>2</sup>.</p>
      <h4>Avec un tableur</h4>
      <p>Si x est en A2, la formule de f(x) = 2x<sup>2</sup> − 3 s'écrit dans B2 : <strong>=2*A2^2-3</strong>, puis on l'étire vers le bas. Le signe « = » est obligatoire, « * » remplace × et « ^ » indique la puissance.</p>
      <h4>Au brevet</h4>
      <ul>
        <li>Calculer une image, déterminer un antécédent par le calcul, lire graphiquement, compléter un tableau, écrire la formule d'un tableur.</li>
        <li>Associer une courbe à une situation (forme de la courbe, valeurs particulières).</li>
      </ul>
    `},
    {id: "affines", title: "Fonctions linéaires, affines, proportionnalité et pourcentages", content: `
      <h4>Fonction linéaire</h4>
      <p>Une <strong>fonction linéaire</strong> est de la forme <strong>f(x) = ax</strong>, où a est un nombre fixé appelé <strong>coefficient</strong>. Elle modélise une situation de <strong>proportionnalité</strong> : a est le coefficient de proportionnalité.</p>
      <ul>
        <li>Sa représentation graphique est une <strong>droite qui passe par l'origine</strong> du repère.</li>
        <li>Exemple : le prix de x kg de pommes à 2,40 €/kg est p(x) = 2,4x.</li>
        <li>Trouver a : si f est linéaire et f(5) = 15, alors a = 15 ÷ 5 = 3, donc f(x) = 3x.</li>
      </ul>
      <h4>Fonction affine</h4>
      <p>Une <strong>fonction affine</strong> est de la forme <strong>f(x) = ax + b</strong>. Sa représentation graphique est une <strong>droite</strong>.</p>
      <ul>
        <li><strong>a</strong> est le <strong>coefficient directeur</strong> (la pente) : quand x augmente de 1, f(x) augmente de a. Si a &gt; 0 la droite « monte », si a &lt; 0 elle « descend », si a = 0 elle est horizontale (fonction constante).</li>
        <li><strong>b</strong> est l'<strong>ordonnée à l'origine</strong> : la droite coupe l'axe des ordonnées au point (0 ; b), car f(0) = b.</li>
        <li>Une fonction linéaire est une fonction affine particulière (b = 0).</li>
        <li><strong>Propriété :</strong> les accroissements sont proportionnels : a = [f(x<sub>2</sub>) − f(x<sub>1</sub>)] / (x<sub>2</sub> − x<sub>1</sub>).</li>
      </ul>
      <p><strong>Exemple résolu :</strong> f est affine, f(2) = 7 et f(5) = 16. Déterminer f.</p>
      <ul>
        <li>a = (16 − 7) / (5 − 2) = 9 / 3 = 3.</li>
        <li>f(x) = 3x + b et f(2) = 7, donc 3 × 2 + b = 7, d'où b = 1.</li>
        <li>Conclusion : <strong>f(x) = 3x + 1</strong>. Vérification : f(5) = 16.</li>
      </ul>
      <p><strong>Tracer une droite</strong> : deux points suffisent. Pour g(x) = −2x + 3 : g(0) = 3, donc A(0 ; 3) ; g(2) = −1, donc B(2 ; −1). On trace la droite (AB).</p>
      <h4>Comparer deux tarifs (exercice type)</h4>
      <p>Tarif A : 8 € la séance. Tarif B : abonnement de 30 € puis 5 € la séance. Pour x séances : A(x) = 8x (linéaire) et B(x) = 5x + 30 (affine).</p>
      <ul>
        <li>Égalité : 8x = 5x + 30, donc 3x = 30 et x = 10. Pour 10 séances, les deux tarifs coûtent 80 €.</li>
        <li>Au-delà de 10 séances, le tarif B est plus avantageux. Graphiquement, c'est l'abscisse du point d'intersection des deux droites.</li>
      </ul>
      <h4>Proportionnalité</h4>
      <ul>
        <li>Deux grandeurs sont proportionnelles si on passe de l'une à l'autre en multipliant toujours par le même nombre.</li>
        <li>Dans un tableau de proportionnalité, on utilise le <strong>produit en croix</strong> : si a/b = c/d, alors a × d = b × c. Exemple : 3 cahiers coûtent 4,50 € ; 7 cahiers coûtent 7 × 4,50 ÷ 3 = 10,50 €.</li>
        <li>Graphiquement : proportionnalité si et seulement si les points sont alignés <strong>avec l'origine</strong>.</li>
        <li>Vitesse : v = d / t. Exemple : 150 km en 1 h 30 min = 1,5 h, donc v = 100 km/h. Piège : 1 h 30 min n'est pas 1,3 h.</li>
      </ul>
      <h4>Pourcentages</h4>
      <ul>
        <li>Prendre t % d'une quantité : multiplier par t/100. 15 % de 240 € = 0,15 × 240 = 36 €.</li>
        <li><strong>Augmenter de t %</strong> revient à multiplier par <strong>1 + t/100</strong>. Augmenter de 20 % : × 1,2.</li>
        <li><strong>Diminuer de t %</strong> revient à multiplier par <strong>1 − t/100</strong>. Baisse de 30 % : × 0,7.</li>
        <li>Ces évolutions sont des fonctions linéaires : x ⟼ 1,2x.</li>
      </ul>
      <p><strong>Exemple résolu :</strong> un jean à 60 € est soldé à −25 %. Nouveau prix : 60 × 0,75 = 45 €.</p>
      <p><strong>Retrouver le prix initial :</strong> après une hausse de 10 %, un article coûte 77 €. Prix initial × 1,1 = 77, donc prix initial = 77 ÷ 1,1 = 70 €.</p>
      <p><strong>Piège :</strong> une hausse de 10 % suivie d'une baisse de 10 % ne ramène pas au prix de départ : × 1,1 × 0,9 = × 0,99, soit une baisse de 1 %.</p>
      <p><strong>Calculer un pourcentage d'évolution :</strong> un prix passe de 50 € à 58 €. Évolution = (58 − 50) ÷ 50 = 0,16, soit une hausse de 16 %.</p>
      <h4>Au brevet</h4>
      <ul>
        <li>Reconnaître linéaire / affine à partir de la formule ou du graphique.</li>
        <li>Lire a et b sur une droite, résoudre f(x) = g(x) et interpréter le point d'intersection.</li>
      </ul>
    `},
    {id: "pythagore-thales", title: "Théorème de Pythagore, théorème de Thalès et réciproques", content: `
      <h4>Théorème de Pythagore (rappel de 4e)</h4>
      <p><strong>Si</strong> un triangle ABC est rectangle en A, <strong>alors</strong> BC<sup>2</sup> = AB<sup>2</sup> + AC<sup>2</sup>. [BC] est l'<strong>hypoténuse</strong>, le côté opposé à l'angle droit et le plus long.</p>
      <p><strong>Exemple résolu :</strong> ABC rectangle en A, AB = 6 cm, AC = 8 cm. Calculer BC.</p>
      <ul>
        <li>Le triangle ABC est rectangle en A, donc d'après le théorème de Pythagore : BC<sup>2</sup> = AB<sup>2</sup> + AC<sup>2</sup>.</li>
        <li>BC<sup>2</sup> = 6<sup>2</sup> + 8<sup>2</sup> = 36 + 64 = 100.</li>
        <li>BC = √100 = <strong>10 cm</strong>.</li>
      </ul>
      <p>Calcul d'un côté de l'angle droit : si BC = 13 et AB = 5, alors AC<sup>2</sup> = 13<sup>2</sup> − 5<sup>2</sup> = 169 − 25 = 144, donc AC = 12.</p>
      <p><strong>Réciproque :</strong> si BC<sup>2</sup> = AB<sup>2</sup> + AC<sup>2</sup> ([BC] étant le plus grand côté), alors le triangle est rectangle en A. <strong>Contraposée :</strong> si l'égalité est fausse, le triangle n'est pas rectangle.</p>
      <p>Exemple : côtés 4,5 ; 6 ; 7,5. On calcule séparément : 7,5<sup>2</sup> = 56,25 et 4,5<sup>2</sup> + 6<sup>2</sup> = 20,25 + 36 = 56,25. Égalité vérifiée : le triangle est rectangle (angle droit opposé au côté de 7,5).</p>
      <h4>Théorème de Thalès</h4>
      <p><strong>Configuration :</strong> deux droites (BM) et (CN) sont sécantes en A (M sur (AB), N sur (AC)). <strong>Si</strong> les droites (MN) et (BC) sont <strong>parallèles</strong>, <strong>alors</strong> :</p>
      <p><strong>AM / AB = AN / AC = MN / BC</strong></p>
      <p>Il existe deux configurations : la configuration « triangles emboîtés » (M sur [AB]) et la configuration « papillon » (A est entre M et B : les triangles sont de part et d'autre de A). La formule est la même : on écrit en haut les longueurs d'un triangle, en bas les longueurs correspondantes de l'autre.</p>
      <p><strong>Exemple résolu :</strong> (MN) // (BC), AM = 3 cm, AB = 7,5 cm, AN = 2 cm, BC = 10 cm. Calculer AC et MN.</p>
      <ul>
        <li>Les droites (BM) et (CN) sont sécantes en A et (MN) // (BC), donc d'après le théorème de Thalès : AM/AB = AN/AC = MN/BC.</li>
        <li>On remplace : 3/7,5 = 2/AC = MN/10.</li>
        <li>AC = 2 × 7,5 ÷ 3 = <strong>5 cm</strong> (produit en croix).</li>
        <li>MN = 3 × 10 ÷ 7,5 = <strong>4 cm</strong>.</li>
      </ul>
      <p>Interprétation : le triangle AMN est une <strong>réduction</strong> du triangle ABC de rapport 3/7,5 = 0,4.</p>
      <h4>Réciproque du théorème de Thalès</h4>
      <p>Si les points A, M, B d'une part et A, N, C d'autre part sont <strong>alignés dans le même ordre</strong>, et si <strong>AM/AB = AN/AC</strong>, alors les droites (MN) et (BC) sont parallèles.</p>
      <p><strong>Exemple :</strong> AM = 4, AB = 10, AN = 6, AC = 15, points alignés dans le même ordre. On calcule séparément : AM/AB = 4/10 = 0,4 et AN/AC = 6/15 = 0,4. Les rapports sont égaux, donc (MN) // (BC).</p>
      <p>Si les rapports sont différents (par exemple 0,4 et 0,42), on conclut avec la <strong>contraposée</strong> que les droites ne sont pas parallèles.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Ne pas écrire MB/AB : les longueurs utilisées partent toutes du point A (sommet commun).</li>
        <li>Pour la réciproque, on compare seulement AM/AB et AN/AC (pas MN/BC, qu'on ne connaît pas forcément).</li>
        <li>Ne pas oublier de vérifier l'ordre des points (sinon la réciproque ne s'applique pas).</li>
        <li>Pythagore : comparer des valeurs exactes, ne pas arrondir avant la fin.</li>
      </ul>
      <h4>Rédaction attendue au brevet</h4>
      <p>Trois étapes : 1) citer les données (triangle rectangle, droites parallèles…) ; 2) nommer le théorème ; 3) écrire l'égalité et calculer, puis conclure avec l'unité. Les problèmes mélangent souvent Pythagore, Thalès et trigonométrie (échelle contre un mur, toboggan, hauteur d'un arbre avec son ombre).</p>
    `},
    {id: "trigonometrie", title: "Trigonométrie dans le triangle rectangle", content: `
      <h4>Vocabulaire</h4>
      <p>Dans un triangle ABC <strong>rectangle en A</strong>, on s'intéresse à un angle aigu, par exemple l'angle de sommet B (noté ABC avec un chapeau).</p>
      <ul>
        <li>L'<strong>hypoténuse</strong> est [BC], opposée à l'angle droit.</li>
        <li>Le <strong>côté adjacent</strong> à l'angle B est [AB] (il touche l'angle B et n'est pas l'hypoténuse).</li>
        <li>Le <strong>côté opposé</strong> à l'angle B est [AC] (il ne touche pas B).</li>
      </ul>
      <p>Attention : adjacent et opposé dépendent de l'angle choisi. Pour l'angle C, le côté adjacent est [AC] et le côté opposé est [AB].</p>
      <h4>Les trois formules</h4>
      <ul>
        <li><strong>cos(angle) = côté adjacent / hypoténuse</strong></li>
        <li><strong>sin(angle) = côté opposé / hypoténuse</strong></li>
        <li><strong>tan(angle) = côté opposé / côté adjacent</strong></li>
      </ul>
      <p>Moyen mnémotechnique : <strong>SOH CAH TOA</strong> (Sinus = Opposé/Hypoténuse, Cosinus = Adjacent/Hypoténuse, Tangente = Opposé/Adjacent), ou « CAH SOH TOA » qu'on prononce « casse-toi ».</p>
      <p>Pour un angle aigu, le cosinus et le sinus sont compris entre 0 et 1 (l'hypoténuse est le plus grand côté). La tangente peut dépasser 1.</p>
      <h4>Choisir la bonne formule</h4>
      <p>On repère l'angle, puis les deux côtés concernés : celui qu'on connaît et celui qu'on cherche. Si ce sont adjacent et hypoténuse : cosinus ; opposé et hypoténuse : sinus ; opposé et adjacent : tangente.</p>
      <h4>Exemple 1 : calculer une longueur</h4>
      <p>ABC rectangle en A, BC = 12 cm, angle B = 35°. Calculer AB arrondi au dixième.</p>
      <ul>
        <li>Pour l'angle B, [AB] est le côté adjacent et [BC] l'hypoténuse : on utilise le cosinus.</li>
        <li>cos(35°) = AB / BC, donc AB = BC × cos(35°) = 12 × cos(35°).</li>
        <li>À la calculatrice (en mode degrés) : AB ≈ <strong>9,8 cm</strong>.</li>
      </ul>
      <h4>Exemple 2 : longueur au dénominateur</h4>
      <p>DEF rectangle en D, DE = 5 cm (côté opposé à l'angle F), angle F = 40°. Calculer EF.</p>
      <ul>
        <li>Opposé et hypoténuse : sinus. sin(40°) = DE / EF = 5 / EF.</li>
        <li>Produit en croix : EF = 5 / sin(40°) ≈ <strong>7,8 cm</strong>.</li>
        <li>Piège : on divise, on ne multiplie pas, car la longueur cherchée est au dénominateur.</li>
      </ul>
      <h4>Exemple 3 : calculer un angle</h4>
      <p>Une rampe monte de 1,2 m sur une distance horizontale de 8 m. Quel angle fait-elle avec le sol ?</p>
      <ul>
        <li>Côté opposé = 1,2 m, côté adjacent = 8 m : tangente.</li>
        <li>tan(angle) = 1,2 / 8 = 0,15.</li>
        <li>On utilise la touche <strong>arctan</strong> (ou tan<sup>−1</sup>) : angle ≈ <strong>8,5°</strong>.</li>
      </ul>
      <p>De même : arccos (cos<sup>−1</sup>) si on connaît le cosinus, arcsin (sin<sup>−1</sup>) si on connaît le sinus.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>La calculatrice doit être en mode <strong>degrés</strong> (symbole D ou DEG).</li>
        <li>La trigonométrie ne s'applique que dans un <strong>triangle rectangle</strong> : il faut le justifier.</li>
        <li>Arrondir seulement le résultat final ; garder la valeur exacte (par exemple 12 × cos(35°)) dans les calculs intermédiaires.</li>
        <li>La somme des angles d'un triangle vaut 180° : dans un triangle rectangle, les deux angles aigus sont complémentaires (somme 90°). Si B = 35°, alors C = 55°.</li>
      </ul>
      <h4>Au brevet</h4>
      <p>Les situations sont concrètes : hauteur d'un bâtiment vue sous un angle, pente d'une route (en % : une pente de 10 % signifie 10 m de dénivelé pour 100 m à l'horizontale, donc tan(angle) = 0,1), angle d'une échelle avec le mur, longueur d'un câble. Rédaction type : « Dans le triangle ABC rectangle en A, cos(ABC) = AB/BC, donc… ».</p>
    `},
    {id: "transformations", title: "Transformations : symétries, translation, rotation, homothétie", content: `
      <h4>Les transformations du plan</h4>
      <p>Une transformation déplace ou modifie une figure. On étudie au collège :</p>
      <ul>
        <li>la <strong>symétrie axiale</strong> (pliage le long d'une droite, l'axe) ;</li>
        <li>la <strong>symétrie centrale</strong> (demi-tour autour d'un point, le centre) ;</li>
        <li>la <strong>translation</strong> (glissement selon une direction, un sens et une longueur ; la translation qui transforme A en B déplace chaque point « comme A va vers B ») ;</li>
        <li>la <strong>rotation</strong> (tourner autour d'un centre O d'un angle donné, dans le sens horaire ou anti-horaire) ;</li>
        <li>l'<strong>homothétie</strong> (agrandir ou réduire à partir d'un centre), nouveauté de 3e.</li>
      </ul>
      <p>Symétries, translations et rotations <strong>conservent</strong> les longueurs, les angles, les aires et l'alignement : la figure image est superposable à la figure de départ. L'homothétie conserve les angles, l'alignement et le parallélisme, mais multiplie les longueurs.</p>
      <h4>Homothétie</h4>
      <p>L'homothétie de <strong>centre O</strong> et de <strong>rapport k</strong> (k non nul) transforme un point M en un point M' tel que :</p>
      <ul>
        <li>O, M et M' sont <strong>alignés</strong> ;</li>
        <li><strong>OM' = |k| × OM</strong> (la distance est multipliée par k sans tenir compte du signe) ;</li>
        <li>si <strong>k &gt; 0</strong>, M' est du <strong>même côté</strong> que M par rapport à O ;</li>
        <li>si <strong>k &lt; 0</strong>, M' est <strong>de l'autre côté</strong> de O.</li>
      </ul>
      <p>Cas particuliers : k = 1 (rien ne bouge), k = −1 (c'est la symétrie centrale de centre O).</p>
      <p><strong>Effet sur la figure :</strong></p>
      <ul>
        <li>si |k| &gt; 1 : <strong>agrandissement</strong> ;</li>
        <li>si |k| &lt; 1 : <strong>réduction</strong> ;</li>
        <li>les longueurs sont multipliées par |k|, les angles sont conservés, une droite est transformée en une droite parallèle.</li>
      </ul>
      <p><strong>Exemple résolu :</strong> construire l'image du point A par l'homothétie de centre O et de rapport −2, sachant OA = 3 cm. On trace la demi-droite [AO) au-delà de O et on place A' de l'autre côté de O, avec OA' = 2 × 3 = 6 cm.</p>
      <p><strong>Lien avec Thalès :</strong> dans une configuration de Thalès, le triangle AMN est l'image du triangle ABC par l'homothétie de centre A et de rapport AM/AB (rapport négatif en configuration papillon).</p>
      <h4>Agrandissement et réduction</h4>
      <p>Dans un agrandissement ou une réduction de rapport k (k &gt; 0) :</p>
      <ul>
        <li>les <strong>longueurs</strong> sont multipliées par <strong>k</strong> ;</li>
        <li>les <strong>aires</strong> sont multipliées par <strong>k<sup>2</sup></strong> ;</li>
        <li>les <strong>volumes</strong> sont multipliés par <strong>k<sup>3</sup></strong> ;</li>
        <li>les angles ne changent pas.</li>
      </ul>
      <p><strong>Exemple résolu :</strong> une maquette est une réduction de rapport 1/50 d'un bâtiment.</p>
      <ul>
        <li>Une façade de 20 m mesure sur la maquette 20 ÷ 50 = 0,4 m = 40 cm.</li>
        <li>Une surface réelle de 500 m<sup>2</sup> correspond à 500 × (1/50)<sup>2</sup> = 500 ÷ 2 500 = 0,2 m<sup>2</sup>.</li>
        <li>Un volume réel de 2 500 m<sup>3</sup> correspond à 2 500 ÷ 125 000 = 0,02 m<sup>3</sup> (soit 20 L).</li>
      </ul>
      <p><strong>Piège :</strong> si on double les côtés d'un carré, son aire n'est pas doublée mais multipliée par 4 ; le volume d'un cube est multiplié par 8.</p>
      <p>Trouver le rapport : k = longueur de la nouvelle figure / longueur correspondante de la figure de départ. Si une aire est multipliée par 9, les longueurs ont été multipliées par 3.</p>
      <h4>Frises, pavages, rosaces</h4>
      <p>Un motif répété par translations forme une <strong>frise</strong> (dans une direction) ou un <strong>pavage</strong> (dans le plan). Une <strong>rosace</strong> s'obtient par rotations successives autour d'un même centre : pour un motif répété 6 fois, l'angle est 360° ÷ 6 = 60°.</p>
      <h4>Au brevet</h4>
      <ul>
        <li>Identifier la transformation qui passe d'un motif à un autre (souvent sur une figure quadrillée ou une frise réalisée avec Scratch).</li>
        <li>Calculer une longueur, une aire ou un volume après agrandissement / réduction.</li>
        <li>Reconnaître un rapport d'homothétie positif ou négatif.</li>
      </ul>
    `},
    {id: "espace", title: "Géométrie dans l'espace : solides, sphère, sections, volumes", content: `
      <h4>Formules de volume à connaître</h4>
      <table>
        <tr><th>Solide</th><th>Volume</th></tr>
        <tr><td>Pavé droit (L, l, h)</td><td>V = L × l × h</td></tr>
        <tr><td>Cube d'arête a</td><td>V = a<sup>3</sup></td></tr>
        <tr><td>Prisme droit</td><td>V = aire de la base × hauteur</td></tr>
        <tr><td>Cylindre (rayon r, hauteur h)</td><td>V = π × r<sup>2</sup> × h</td></tr>
        <tr><td>Pyramide</td><td>V = (aire de la base × hauteur) / 3</td></tr>
        <tr><td>Cône de révolution</td><td>V = (π × r<sup>2</sup> × h) / 3</td></tr>
        <tr><td>Boule de rayon r</td><td>V = (4/3) × π × r<sup>3</sup></td></tr>
      </table>
      <p>Aire d'une <strong>sphère</strong> de rayon r : <strong>A = 4 × π × r<sup>2</sup></strong>.</p>
      <p><strong>Conversions :</strong> 1 dm<sup>3</sup> = 1 L ; 1 cm<sup>3</sup> = 1 mL ; 1 m<sup>3</sup> = 1 000 L. Pour les volumes, on change d'unité de 1 000 en 1 000 (1 m<sup>3</sup> = 1 000 dm<sup>3</sup>).</p>
      <h4>Exemple résolu : volume d'un silo</h4>
      <p>Un silo est formé d'un cylindre de rayon 3 m et de hauteur 10 m surmonté d'un cône de même rayon et de hauteur 2 m.</p>
      <ul>
        <li>Cylindre : π × 3<sup>2</sup> × 10 = 90π m<sup>3</sup>.</li>
        <li>Cône : π × 3<sup>2</sup> × 2 ÷ 3 = 6π m<sup>3</sup>.</li>
        <li>Total : 96π ≈ <strong>301,6 m<sup>3</sup></strong>, soit environ 301 600 L.</li>
      </ul>
      <h4>Sphère et boule</h4>
      <ul>
        <li>La <strong>sphère</strong> de centre O et de rayon r est l'ensemble des points situés <strong>à la distance r</strong> de O (c'est la « surface », comme un ballon).</li>
        <li>La <strong>boule</strong> est l'ensemble des points situés à une distance <strong>inférieure ou égale</strong> à r (la sphère et tout l'intérieur, comme une bille pleine).</li>
        <li>Un <strong>grand cercle</strong> est un cercle de la sphère de centre O et de rayon r.</li>
      </ul>
      <p>Exemple : volume d'une balle de rayon 3,5 cm : (4/3) × π × 3,5<sup>3</sup> ≈ 179,6 cm<sup>3</sup>. Piège : le diamètre est le double du rayon ; vérifier lequel est donné.</p>
      <h4>Sections de solides par un plan</h4>
      <ul>
        <li><strong>Pavé droit</strong> coupé par un plan parallèle à une face : un <strong>rectangle</strong> identique à cette face. Coupé par un plan parallèle à une arête : un rectangle.</li>
        <li><strong>Cylindre</strong> coupé par un plan parallèle à la base : un <strong>disque</strong> de même rayon. Par un plan parallèle à l'axe : un <strong>rectangle</strong>.</li>
        <li><strong>Pyramide ou cône</strong> coupé par un plan parallèle à la base : une <strong>réduction</strong> de la base (polygone semblable ou disque plus petit). La petite pyramide obtenue est une réduction de la grande.</li>
        <li><strong>Sphère</strong> coupée par un plan : un <strong>cercle</strong>. Si le plan passe par le centre, c'est un grand cercle.</li>
      </ul>
      <p><strong>Exemple résolu (sphère) :</strong> une sphère de centre O et de rayon 5 cm est coupée par un plan situé à 3 cm de O. Le centre H de la section, O et un point M du cercle forment un triangle OHM rectangle en H. HM<sup>2</sup> = OM<sup>2</sup> − OH<sup>2</sup> = 25 − 9 = 16, donc le rayon de la section est <strong>4 cm</strong>.</p>
      <p><strong>Exemple (pyramide) :</strong> une pyramide de hauteur 12 cm et de volume 240 cm<sup>3</sup> est coupée parallèlement à la base à 4 cm du sommet. Le rapport de réduction est 4/12 = 1/3, donc le volume de la petite pyramide est 240 × (1/3)<sup>3</sup> = 240 ÷ 27 ≈ 8,9 cm<sup>3</sup>.</p>
      <h4>Se repérer dans l'espace</h4>
      <ul>
        <li>Dans un <strong>pavé droit</strong>, un point est repéré par trois coordonnées (abscisse ; ordonnée ; altitude), par exemple M(2 ; 3 ; 1).</li>
        <li>Sur la <strong>sphère terrestre</strong>, un point est repéré par sa <strong>latitude</strong> (angle par rapport à l'équateur, de 0° à 90° Nord ou Sud, lue sur un méridien) et sa <strong>longitude</strong> (angle par rapport au méridien de Greenwich, de 0° à 180° Est ou Ouest). Les <strong>parallèles</strong> sont les cercles de même latitude ; les <strong>méridiens</strong> sont des demi-grands cercles reliant les pôles. Paris est à environ 49° N et 2° E.</li>
      </ul>
      <h4>Au brevet</h4>
      <ul>
        <li>Calculer un volume composé, convertir en litres, comparer des contenances.</li>
        <li>Nature et dimensions d'une section, utilisation de Pythagore dans la sphère.</li>
        <li>Lire des coordonnées géographiques sur un globe.</li>
      </ul>
    `},
    {id: "stats-probas", title: "Statistiques et probabilités", content: `
      <h4>Statistiques : les indicateurs</h4>
      <p>Une série statistique est une liste de valeurs (notes, tailles, temps…). L'<strong>effectif</strong> d'une valeur est le nombre de fois où elle apparaît ; l'effectif total est le nombre de données. La <strong>fréquence</strong> = effectif de la valeur / effectif total (souvent en %).</p>
      <ul>
        <li><strong>Moyenne</strong> : somme des valeurs divisée par l'effectif total. Pour une série avec effectifs, c'est une <strong>moyenne pondérée</strong> : on multiplie chaque valeur par son effectif.</li>
        <li><strong>Médiane</strong> : valeur qui partage la série <strong>rangée dans l'ordre croissant</strong> en deux groupes de même effectif. Au moins la moitié des valeurs lui sont inférieures ou égales, au moins la moitié supérieures ou égales.</li>
        <li><strong>Étendue</strong> : plus grande valeur − plus petite valeur. Elle mesure la <strong>dispersion</strong>.</li>
      </ul>
      <p><strong>Exemple résolu :</strong> notes de 9 élèves : 12 ; 8 ; 15 ; 10 ; 17 ; 9 ; 14 ; 12 ; 11.</p>
      <ul>
        <li>Moyenne : (12 + 8 + 15 + 10 + 17 + 9 + 14 + 12 + 11) ÷ 9 = 108 ÷ 9 = <strong>12</strong>.</li>
        <li>Ordre croissant : 8 ; 9 ; 10 ; 11 ; <strong>12</strong> ; 12 ; 14 ; 15 ; 17. Effectif impair (9) : la médiane est la 5<sup>e</sup> valeur, <strong>12</strong>.</li>
        <li>Étendue : 17 − 8 = <strong>9</strong>.</li>
      </ul>
      <p>Effectif pair : si la série compte 10 valeurs, la médiane est la moyenne de la 5<sup>e</sup> et de la 6<sup>e</sup> valeur.</p>
      <p><strong>Moyenne pondérée (exemple) :</strong></p>
      <table>
        <tr><th>Nombre de frères et sœurs</th><td>0</td><td>1</td><td>2</td><td>3</td></tr>
        <tr><th>Effectif</th><td>4</td><td>10</td><td>5</td><td>1</td></tr>
      </table>
      <p>Moyenne = (0 × 4 + 1 × 10 + 2 × 5 + 3 × 1) ÷ 20 = 23 ÷ 20 = 1,15. Médiane : effectif 20, on prend les 10<sup>e</sup> et 11<sup>e</sup> valeurs ; les 4 premières valent 0, les suivantes jusqu'à la 14<sup>e</sup> valent 1, donc la médiane est 1.</p>
      <p><strong>Moyenne ou médiane ?</strong> La moyenne est sensible aux valeurs extrêmes, pas la médiane. Pour des salaires 1 500 ; 1 600 ; 1 700 ; 10 000 €, la moyenne (3 700 €) ne représente personne ; la médiane (1 650 €) est plus parlante.</p>
      <p>Représentations : diagramme en bâtons, histogramme (classes de valeurs), diagramme circulaire (angle = fréquence × 360°), courbe. Au tableur : =MOYENNE(A1:A20), =MEDIANE(A1:A20), =MAX(…)−MIN(…).</p>
      <h4>Probabilités : vocabulaire</h4>
      <ul>
        <li>Une <strong>expérience aléatoire</strong> a plusieurs résultats possibles (les <strong>issues</strong>) et on ne peut pas prévoir lequel se produira.</li>
        <li>Un <strong>événement</strong> est réalisé par une ou plusieurs issues. Exemple : « obtenir un nombre pair » avec un dé.</li>
        <li>La probabilité d'un événement est un nombre <strong>entre 0 et 1</strong>. 0 : événement impossible ; 1 : événement certain.</li>
        <li>La somme des probabilités de toutes les issues vaut 1.</li>
        <li><strong>Événement contraire</strong> de A (« non A ») : P(non A) = 1 − P(A).</li>
        <li>Deux événements sont <strong>incompatibles</strong> s'ils ne peuvent pas se réaliser en même temps.</li>
      </ul>
      <h4>Équiprobabilité</h4>
      <p>Quand toutes les issues ont la même chance (dé équilibré, pièce bien équilibrée, tirage au hasard), on a :</p>
      <p><strong>P(A) = nombre d'issues favorables / nombre total d'issues</strong></p>
      <p><strong>Exemple résolu :</strong> un sac contient 5 boules rouges, 3 vertes et 2 bleues. On tire une boule au hasard.</p>
      <ul>
        <li>P(rouge) = 5/10 = 1/2 ; P(verte) = 3/10 ; P(bleue) = 2/10 = 1/5.</li>
        <li>P(non rouge) = 1 − 1/2 = 1/2.</li>
        <li>Combien de boules bleues ajouter pour que P(bleue) = 1/2 ? Avec x boules ajoutées : (2 + x)/(10 + x) = 1/2, donc 4 + 2x = 10 + x et x = 6.</li>
      </ul>
      <h4>Expériences à deux épreuves</h4>
      <p>On lance deux fois une pièce. On utilise un <strong>arbre</strong> ou un <strong>tableau</strong> : issues PP, PF, FP, FF (4 issues équiprobables). P(obtenir exactement un « pile ») = 2/4 = 1/2. Avec deux dés, un tableau 6 × 6 donne 36 issues : P(somme = 7) = 6/36 = 1/6.</p>
      <h4>Fréquence et probabilité</h4>
      <p>Quand on répète une expérience un très grand nombre de fois, la <strong>fréquence</strong> observée d'un événement se rapproche de sa <strong>probabilité</strong> (on peut le simuler avec un tableur ou Scratch). Sur 10 lancers, on peut obtenir 7 « pile » ; sur 10 000, on sera proche de 50 %.</p>
      <p><strong>Piège :</strong> les lancers sont indépendants. Après 5 « pile » de suite, la probabilité d'obtenir « pile » au lancer suivant reste 1/2.</p>
    `},
    {id: "algorithmique", title: "Algorithmique et programmation avec Scratch", content: `
      <h4>Algorithme et programme</h4>
      <p>Un <strong>algorithme</strong> est une suite finie d'instructions qui permet de résoudre un problème. Un <strong>programme</strong> est un algorithme écrit dans un langage que l'ordinateur comprend. Au collège, on utilise <strong>Scratch</strong>, un langage à blocs.</p>
      <h4>Les éléments de base dans Scratch</h4>
      <ul>
        <li><strong>Événements</strong> : « quand le drapeau vert est cliqué », « quand la touche espace est pressée ». Ils déclenchent un script.</li>
        <li><strong>Mouvement</strong> : « avancer de 50 », « tourner de 90 degrés », « aller à x : 0 y : 0 », « s'orienter à 90 ». La scène est un repère : x va de −240 à 240, y de −180 à 180 ; l'orientation 90 correspond à « vers la droite », 0 à « vers le haut ».</li>
        <li><strong>Stylo</strong> : « stylo en position d'écriture », « relever le stylo », « effacer tout ».</li>
        <li><strong>Variables</strong> : « mettre longueur à 10 », « ajouter 1 à compteur ». Une variable est une « boîte » qui stocke une valeur qui peut changer.</li>
        <li><strong>Capteurs</strong> : « demander … et attendre » (la réponse est stockée dans <em>réponse</em>), « touche … pressée ? », « couleur … touchée ? ».</li>
        <li><strong>Opérateurs</strong> : +, −, ×, /, « nombre aléatoire entre 1 et 6 », comparaisons (&lt;, =, &gt;), « et », « ou », « non », « regrouper » (pour coller du texte).</li>
      </ul>
      <h4>Les structures de contrôle</h4>
      <ul>
        <li><strong>Séquence</strong> : les instructions s'exécutent dans l'ordre.</li>
        <li><strong>Boucle « répéter n fois »</strong> : répète un bloc un nombre fixé de fois.</li>
        <li><strong>Boucle « répéter jusqu'à »</strong> : répète tant que la condition n'est pas vraie.</li>
        <li><strong>Boucle « répéter indéfiniment »</strong>.</li>
        <li><strong>Instruction conditionnelle « si … alors … sinon »</strong> : exécute un bloc seulement si une condition est vraie.</li>
        <li><strong>Blocs personnalisés</strong> (« Mes blocs ») : on crée un sous-programme réutilisable, éventuellement avec un paramètre (par exemple « carré de côté longueur »).</li>
      </ul>
      <h4>Exemple 1 : tracer un polygone régulier</h4>
      <p>Script pour un <strong>hexagone</strong> de côté 60 : « stylo en position d'écriture », puis « répéter 6 fois : avancer de 60 ; tourner de 60 degrés ».</p>
      <p>Règle : pour un polygone régulier à n côtés, le lutin doit tourner de <strong>360° ÷ n</strong> à chaque sommet (c'est l'angle extérieur). Carré : 90° ; triangle équilatéral : <strong>120°</strong> (et pas 60°, piège classique) ; pentagone : 72°.</p>
      <h4>Exemple 2 : programme de calcul</h4>
      <p>Script : « demander Choisis un nombre et attendre » ; « mettre x à réponse » ; « mettre résultat à (x + 3) × (x + 3) » ; « dire résultat ».</p>
      <p>Si on choisit 4, le lutin dit 49. Si on choisit −3, il dit 0. Ce programme calcule (x + 3)<sup>2</sup>.</p>
      <h4>Exemple 3 : simulation et condition</h4>
      <p>Simuler 1 000 lancers de dé et compter les 6 :</p>
      <ul>
        <li>« mettre compteur à 0 » ;</li>
        <li>« répéter 1000 fois : mettre dé à nombre aléatoire entre 1 et 6 ; si dé = 6 alors ajouter 1 à compteur » ;</li>
        <li>« dire compteur / 1000 » : on obtient une fréquence proche de 1/6 ≈ 0,167.</li>
      </ul>
      <h4>Exemple 4 : « répéter jusqu'à »</h4>
      <p>« mettre n à 1 ; répéter jusqu'à n &gt; 100 : mettre n à n × 2 ; dire n ». Les valeurs successives sont 2, 4, 8, 16, 32, 64, 128 : le lutin dit <strong>128</strong>. Pour comprendre un script, on fait un <strong>tableau de suivi</strong> des variables étape par étape.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Après un tracé, le lutin ne revient pas forcément à sa position de départ : vérifier « aller à x : … y : … » et l'orientation.</li>
        <li>« mettre … à » remplace la valeur ; « ajouter … à » l'augmente.</li>
        <li>Une instruction placée dans la boucle est répétée ; placée après, elle n'est exécutée qu'une fois.</li>
        <li>Les déplacements « avancer de » sont en pas (pixels), pas en cm.</li>
      </ul>
      <h4>Au brevet</h4>
      <p>Un exercice porte presque toujours sur Scratch : compléter un script (valeur d'un angle, nombre de répétitions), dire quelle figure est tracée, donner le résultat affiché pour une valeur, repérer une erreur, ou relier le script à une transformation (une frise obtenue par translation de motifs, par exemple « avancer de 40 » entre deux motifs).</p>
    `}
  ],
  periods: [
    {"id":"p1","label":"Chapitre 1 : Arithmétique","dates":"Sep","themeIds":["arithmetique"]},
    {"id":"p2","label":"Chapitre 2 : Puissances et racines","dates":"Sep–Oct","themeIds":["puissances"]},
    {"id":"p3","label":"Chapitre 3 : Calcul littéral","dates":"Oct–Nov","themeIds":["calcul-litteral"]},
    {"id":"p4","label":"Chapitre 4 : Pythagore et Thalès","dates":"Nov","themeIds":["pythagore-thales"]},
    {"id":"p5","label":"Chapitre 5 : Équations","dates":"Nov–Déc","themeIds":["equations"]},
    {"id":"p6","label":"Chapitre 6 : Fonctions","dates":"Déc–Jan","themeIds":["fonctions"]},
    {"id":"p7","label":"Chapitre 7 : Trigonométrie","dates":"Jan","themeIds":["trigonometrie"]},
    {"id":"p8","label":"Chapitre 8 : Fonctions affines et pourcentages","dates":"Fév","themeIds":["affines"]},
    {"id":"p9","label":"Chapitre 9 : Transformations et homothétie","dates":"Mars","themeIds":["transformations"]},
    {"id":"p10","label":"Chapitre 10 : Statistiques et probabilités","dates":"Mars–Avr","themeIds":["stats-probas"]},
    {"id":"p11","label":"Chapitre 11 : Géométrie dans l'espace","dates":"Avr–Mai","themeIds":["espace"]},
    {"id":"p12","label":"Chapitre 12 : Algorithmique (Scratch)","dates":"Toute l'année","themeIds":["algorithmique"]},
    {"id":"brevet","label":"Révision brevet","dates":"Tout le programme","themeIds":["arithmetique","puissances","calcul-litteral","equations","fonctions","affines","pythagore-thales","trigonometrie","transformations","espace","stats-probas","algorithmique"]}
  ]
};
