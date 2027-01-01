// Mathématiques 5e (nouveau programme de cycle 4 : arrêté du 18 février 2026, BO n° 10 du 5 mars 2026, en vigueur en 5e à la rentrée 2026)
COURS["maths-5e"] = {
  label: "Mathématiques 5e",
  shortLabel: "Maths",
  icon: "📐",
  level: "5e",
  color: "maths",
  cardClass: "maths",
  themeClass: "maths-theme",
  badgeClass: "badge-cm2-m",
  desc: "Priorités · Relatifs · Fractions · Puissances · Calcul littéral · Proportionnalité · Triangles · Parallélogrammes · Volumes · Données",
  themes: [
    {id: "operations", title: "Opérations, priorités et divisibilité", content: `
      <h4>Le vocabulaire des calculs</h4>
      <ul>
        <li>Le résultat d'une addition est une <strong>somme</strong> ; les nombres additionnés sont les <strong>termes</strong>.</li>
        <li>Le résultat d'une soustraction est une <strong>différence</strong> (ses nombres sont aussi des termes).</li>
        <li>Le résultat d'une multiplication est un <strong>produit</strong> ; les nombres multipliés sont les <strong>facteurs</strong>.</li>
        <li>Le résultat d'une division est un <strong>quotient</strong> (dividende ÷ diviseur).</li>
      </ul>
      <p>On nomme une expression d'après la <strong>dernière opération effectuée</strong>. Exemple : 3 + 4 × 5 est une <strong>somme</strong> (on calcule d'abord 4 × 5, puis on ajoute) ; (3 + 4) × 5 est un <strong>produit</strong>.</p>
      <h4>Les règles de priorité</h4>
      <ul>
        <li>1. On effectue d'abord les calculs <strong>entre parenthèses</strong> (en commençant par les plus intérieures).</li>
        <li>2. Puis les <strong>multiplications et divisions</strong>, de gauche à droite.</li>
        <li>3. Enfin les <strong>additions et soustractions</strong>, de gauche à droite.</li>
      </ul>
      <p><strong>Exemple résolu</strong> : calculer A = 18 − 3 × (7 − 2) + 12 ÷ 4.</p>
      <ul>
        <li>Étape 1 (parenthèses) : 7 − 2 = 5, donc A = 18 − 3 × 5 + 12 ÷ 4.</li>
        <li>Étape 2 (multiplications et divisions) : 3 × 5 = 15 et 12 ÷ 4 = 3, donc A = 18 − 15 + 3.</li>
        <li>Étape 3 (de gauche à droite) : 18 − 15 = 3, puis 3 + 3 = 6. Donc <strong>A = 6</strong>.</li>
      </ul>
      <p><strong>Piège fréquent</strong> : 20 − 5 + 3 vaut 18 (et non 12) car on calcule de gauche à droite : 20 − 5 = 15, puis 15 + 3 = 18. De même, 24 ÷ 4 × 2 = 6 × 2 = 12.</p>
      <h4>Traduire un problème par une seule expression</h4>
      <p>Exemple : « J'achète 3 cahiers à 2,50 € et un stylo à 1,20 €. Je paie avec un billet de 10 €. » Monnaie rendue : <strong>10 − (3 × 2,5 + 1,2)</strong> = 10 − (7,5 + 1,2) = 10 − 8,7 = <strong>1,30 €</strong>. Les parenthèses sont indispensables : sans elles, on soustrairait seulement 7,5 puis on ajouterait 1,2.</p>
      <h4>Diviser par un nombre décimal</h4>
      <p>On ne garde pas de virgule au diviseur : on multiplie le dividende et le diviseur par 10, 100… (le quotient ne change pas).</p>
      <p><strong>Exemple</strong> : 7,2 ÷ 0,3. On multiplie les deux par 10 : 72 ÷ 3 = <strong>24</strong>. Vérification : 24 × 0,3 = 7,2.</p>
      <p>À retenir : diviser par 0,5 revient à multiplier par 2 ; diviser par un nombre plus petit que 1 donne un résultat <strong>plus grand</strong>.</p>
      <h4>Distributivité simple sur les nombres</h4>
      <p>k × (a + b) = k × a + k × b. Utile pour calculer de tête : 7 × 102 = 7 × 100 + 7 × 2 = 700 + 14 = 714 ; 6 × 99 = 6 × 100 − 6 × 1 = 594 ; 13 × 7 + 13 × 3 = 13 × (7 + 3) = 130.</p>
      <h4>Division euclidienne, multiples et diviseurs</h4>
      <p>Diviser 47 par 6 : 47 = 6 × 7 + 5. Le <strong>quotient</strong> est 7 et le <strong>reste</strong> est 5 ; le reste est toujours <strong>plus petit que le diviseur</strong>.</p>
      <p>Si le reste est 0, par exemple 42 = 6 × 7, on dit que 42 est un <strong>multiple</strong> de 6, que 6 est un <strong>diviseur</strong> de 42, et que 42 est <strong>divisible</strong> par 6.</p>
      <h4>Critères de divisibilité</h4>
      <ul>
        <li>par <strong>2</strong> : le chiffre des unités est 0, 2, 4, 6 ou 8 ;</li>
        <li>par <strong>5</strong> : le chiffre des unités est 0 ou 5 ;</li>
        <li>par <strong>10</strong> : le chiffre des unités est 0 ;</li>
        <li>par <strong>3</strong> : la <strong>somme des chiffres</strong> est un multiple de 3 ;</li>
        <li>par <strong>9</strong> : la <strong>somme des chiffres</strong> est un multiple de 9.</li>
      </ul>
      <p><strong>Exemple</strong> : 5 238 → 5 + 2 + 3 + 8 = 18. 18 est un multiple de 3 et de 9, donc 5 238 est divisible par 3 et par 9. Il est pair, donc divisible par 2, mais pas par 5 (il ne finit pas par 0 ou 5).</p>
      <p><strong>Piège</strong> : un nombre divisible par 3 n'est pas forcément divisible par 9 (exemple : 12). Mais tout nombre divisible par 9 est divisible par 3.</p>
      <h4>Pour aller plus loin : les nombres premiers</h4>
      <p>Un nombre <strong>premier</strong> a exactement deux diviseurs : 1 et lui-même (2, 3, 5, 7, 11, 13, 17, 19, 23, 29…). 1 n'est pas premier. Le <strong>crible d'Ératosthène</strong> permet de les trouver en barrant les multiples.</p>
      <h4>En contrôle</h4>
      <ul>
        <li>Écrire chaque étape d'un calcul avec priorités sur une nouvelle ligne.</li>
        <li>Dire si une expression est une somme, une différence, un produit ou un quotient.</li>
        <li>Vérifier la vraisemblance d'un résultat par un ordre de grandeur (ex. 19,8 × 5,1 ≈ 20 × 5 = 100).</li>
      </ul>
    `},
    {id: "relatifs", title: "Les nombres relatifs : repérage, comparaison, addition et soustraction", content: `
      <h4>Définitions</h4>
      <p>Un <strong>nombre relatif</strong> est formé d'un <strong>signe</strong> (+ ou −) et d'une <strong>distance à zéro</strong> (aussi appelée <strong>valeur absolue</strong>). Exemples : −7 a pour distance à zéro 7 ; +4,5 (qu'on écrit aussi 4,5) a pour distance à zéro 4,5.</p>
      <ul>
        <li>Les nombres <strong>positifs</strong> sont supérieurs ou égaux à 0 ; les nombres <strong>strictement positifs</strong> sont supérieurs à 0.</li>
        <li>Les nombres <strong>négatifs</strong> sont inférieurs ou égaux à 0 ; les nombres <strong>strictement négatifs</strong> sont inférieurs à 0.</li>
        <li><strong>0</strong> est à la fois positif et négatif (mais ni strictement positif, ni strictement négatif).</li>
        <li>Deux nombres <strong>opposés</strong> ont la même distance à zéro et des signes contraires : l'opposé de 3,2 est −3,2 ; l'opposé de −8 est 8.</li>
      </ul>
      <p>On les utilise pour des grandeurs « sous zéro » : températures (−5 °C), altitudes sous le niveau de la mer (environ −430 m pour la mer Morte), dates avant notre ère (−52 pour Alésia), étages en sous-sol (−2).</p>
      <h4>Se repérer sur une droite graduée</h4>
      <p>Sur une droite graduée, chaque point est repéré par un nombre relatif appelé son <strong>abscisse</strong>. Les positifs sont à droite de l'origine O (abscisse 0), les négatifs à gauche. Deux nombres opposés sont <strong>symétriques par rapport à l'origine</strong>.</p>
      <h4>Comparer deux nombres relatifs</h4>
      <ul>
        <li>Un nombre négatif est toujours plus petit qu'un nombre positif : −12 &lt; 3.</li>
        <li>Entre deux positifs, le plus petit est celui qui a la plus petite distance à zéro : 2,5 &lt; 4.</li>
        <li>Entre deux <strong>négatifs</strong>, le plus petit est celui qui a la <strong>plus grande</strong> distance à zéro : −7 &lt; −3 (il fait plus froid à −7 °C qu'à −3 °C).</li>
      </ul>
      <p><strong>Exemple</strong> : ranger dans l'ordre croissant −2 ; 5 ; −6,5 ; 0 ; −2,1. Réponse : −6,5 &lt; −2,1 &lt; −2 &lt; 0 &lt; 5.</p>
      <h4>Additionner deux nombres relatifs</h4>
      <ul>
        <li><strong>Même signe</strong> : on garde le signe et on additionne les distances à zéro. (−3) + (−5) = −8.</li>
        <li><strong>Signes contraires</strong> : on prend le signe du nombre qui a la plus grande distance à zéro et on soustrait les distances à zéro. (−9) + 4 = −5 ; 7 + (−2) = 5.</li>
        <li>La somme de deux opposés est nulle : (−6) + 6 = 0.</li>
      </ul>
      <p>Image utile : un gain de 4 € suivi d'une perte de 9 € fait une perte de 5 €.</p>
      <h4>Soustraire un nombre relatif</h4>
      <p>Règle : <strong>soustraire un nombre revient à ajouter son opposé</strong>.</p>
      <p><strong>Exemple résolu</strong> : calculer 3 − (−8).</p>
      <ul>
        <li>Étape 1 : on remplace « − (−8) » par « + 8 » (l'opposé de −8 est 8).</li>
        <li>Étape 2 : 3 + 8 = <strong>11</strong>.</li>
      </ul>
      <p>Autres exemples : (−4) − 6 = (−4) + (−6) = −10 ; (−2) − (−7) = (−2) + 7 = 5.</p>
      <p><strong>Application</strong> : à 6 h il fait −3 °C, à 14 h il fait 5 °C. L'écart est 5 − (−3) = 5 + 3 = <strong>8 °C</strong>.</p>
      <h4>Enchaîner des additions et soustractions</h4>
      <p><strong>Exemple résolu</strong> : A = −5 + 8 − (−3) − 10.</p>
      <ul>
        <li>Étape 1 : on transforme les soustractions en additions : A = (−5) + 8 + 3 + (−10).</li>
        <li>Étape 2 : on regroupe les positifs : 8 + 3 = 11 ; les négatifs : (−5) + (−10) = −15.</li>
        <li>Étape 3 : A = 11 + (−15) = <strong>−4</strong>.</li>
      </ul>
      <h4>Écriture simplifiée et parenthèses</h4>
      <p>On peut supprimer les parenthèses autour d'un nombre et les signes d'addition inutiles : (+5) + (−3) − (+2) s'écrit 5 − 3 − 2. Les parenthèses sont <strong>nécessaires</strong> quand deux signes se suivent : on n'écrit pas 4 + −3 mais 4 + (−3).</p>
      <p><strong>Pièges fréquents</strong> :</p>
      <ul>
        <li>−3 − 4 vaut −7 (et non 1 ni −1).</li>
        <li>« Moins par moins donne plus » est une règle de la <strong>multiplication</strong> (vue en 4e) : pour l'addition, (−2) + (−3) = −5, pas +5.</li>
        <li>−10 est plus petit que −1, même si 10 est plus grand que 1.</li>
      </ul>
      <h4>Un peu d'histoire</h4>
      <p>Le mathématicien indien <strong>Brahmagupta</strong> (en 628) donne déjà des règles de calcul avec les « dettes » et les « biens ». En Europe, les nombres négatifs sont longtemps rejetés et ne sont pleinement acceptés qu'au XIX<sup>e</sup> siècle.</p>
    `},
    {id: "fractions", title: "Les fractions : comparer, additionner, soustraire", content: `
      <h4>Rappels</h4>
      <p>Dans la fraction a/b, a est le <strong>numérateur</strong> et b le <strong>dénominateur</strong> (b ≠ 0). a/b est aussi le <strong>quotient</strong> de a par b : c'est le nombre qui multiplié par b donne a (3/4 × 4 = 3). 3/4 = 0,75.</p>
      <p>Valeurs à connaître : 1/2 = 0,5 ; 1/4 = 0,25 ; 3/4 = 0,75 ; 1/5 = 0,2 ; 1/10 = 0,1 ; 1/3 ≈ 0,333.</p>
      <h4>Fractions égales</h4>
      <p>On ne change pas une fraction en <strong>multipliant ou divisant</strong> son numérateur et son dénominateur par un <strong>même nombre non nul</strong> : 2/3 = 8/12 (×4) ; 15/20 = 3/4 (÷5).</p>
      <p><strong>Simplifier</strong> une fraction, c'est diviser numérateur et dénominateur par un diviseur commun : 18/24 = 3/4 (÷6). On peut s'aider des critères de divisibilité.</p>
      <p><strong>Piège</strong> : on ne peut pas ajouter le même nombre en haut et en bas : 2/3 n'est pas égal à 3/4.</p>
      <h4>Comparer des fractions</h4>
      <ul>
        <li><strong>Même dénominateur</strong> : la plus grande est celle qui a le plus grand numérateur : 7/9 &gt; 5/9.</li>
        <li><strong>Comparer à 1</strong> : si le numérateur est plus grand que le dénominateur, la fraction est plus grande que 1 (7/5 &gt; 1 &gt; 4/5).</li>
        <li><strong>Dénominateurs différents</strong> : on réduit au <strong>même dénominateur</strong>, puis on compare les numérateurs.</li>
      </ul>
      <p><strong>Exemple résolu</strong> : comparer 5/6 et 7/9.</p>
      <ul>
        <li>Étape 1 : on cherche un multiple commun à 6 et 9 : 18.</li>
        <li>Étape 2 : 5/6 = 15/18 (×3) et 7/9 = 14/18 (×2).</li>
        <li>Étape 3 : 15 &gt; 14 donc <strong>5/6 &gt; 7/9</strong>.</li>
      </ul>
      <h4>Écrire une fraction comme entier + fraction</h4>
      <p>17/5 = 15/5 + 2/5 = <strong>3 + 2/5</strong> (car 17 = 5 × 3 + 2). Donc 17/5 est compris entre 3 et 4, ce qui aide à la placer sur une droite graduée.</p>
      <h4>Additionner et soustraire des fractions</h4>
      <p><strong>Même dénominateur</strong> : on additionne (ou on soustrait) les numérateurs et on <strong>garde</strong> le dénominateur : 2/7 + 3/7 = 5/7 ; 9/11 − 4/11 = 5/11.</p>
      <p><strong>Piège classique</strong> : 1/2 + 1/3 n'est pas égal à 2/5. On n'additionne jamais les dénominateurs.</p>
      <p><strong>Dénominateurs différents</strong> : on réduit d'abord au même dénominateur.</p>
      <p><strong>Exemple résolu 1</strong> : 2/3 + 5/12.</p>
      <ul>
        <li>Étape 1 : 12 est un multiple de 3 (3 × 4 = 12), donc on écrit 2/3 = 8/12.</li>
        <li>Étape 2 : 8/12 + 5/12 = 13/12.</li>
      </ul>
      <p><strong>Exemple résolu 2</strong> (dénominateurs quelconques) : 3/4 − 1/6.</p>
      <ul>
        <li>Étape 1 : multiple commun de 4 et 6 : 12 (on peut toujours prendre le produit 4 × 6 = 24, mais 12 est plus simple).</li>
        <li>Étape 2 : 3/4 = 9/12 et 1/6 = 2/12.</li>
        <li>Étape 3 : 9/12 − 2/12 = <strong>7/12</strong>.</li>
      </ul>
      <p><strong>Avec un entier</strong> : 2 + 3/5 = 10/5 + 3/5 = 13/5.</p>
      <h4>Prendre une fraction d'une quantité</h4>
      <p>Prendre les 3/4 de 20 : 20 ÷ 4 × 3 = 15 (ou 3/4 × 20 = 15). Prendre 10 % d'un nombre, c'est le diviser par 10 ; 50 %, c'est en prendre la moitié ; 1 %, c'est le diviser par 100.</p>
      <p>Un même nombre peut s'écrire de plusieurs façons : 1,2 = 6/5 = 12/10 = 120 %.</p>
      <h4>Problème type</h4>
      <p>Léa lit un livre. Lundi elle en lit 1/4, mardi 2/5. Quelle fraction du livre a-t-elle lue ? Que lui reste-t-il ?</p>
      <ul>
        <li>Lu : 1/4 + 2/5 = 5/20 + 8/20 = <strong>13/20</strong>.</li>
        <li>Le livre entier correspond à 20/20. Reste : 20/20 − 13/20 = <strong>7/20</strong>.</li>
      </ul>
      <h4>En contrôle</h4>
      <ul>
        <li>Toujours montrer l'étape de mise au même dénominateur.</li>
        <li>Simplifier le résultat final quand c'est possible.</li>
        <li>Vérifier l'ordre de grandeur : 1/4 + 2/5 est un peu plus grand que 1/2 (13/20), et plus petit que 1.</li>
      </ul>
    `},
    {id: "puissances", title: "Carrés, cubes et puissances", content: `
      <h4>Notation puissance</h4>
      <p>Quand on multiplie un nombre par lui-même plusieurs fois, on utilise une <strong>puissance</strong> : a × a × a × a s'écrit <strong>a<sup>4</sup></strong> et se lit « a puissance 4 ». Le petit nombre en haut est l'<strong>exposant</strong> : il indique le <strong>nombre de facteurs</strong>.</p>
      <ul>
        <li>a<sup>2</sup> = a × a se lit « a au <strong>carré</strong> » (c'est l'aire d'un carré de côté a).</li>
        <li>a<sup>3</sup> = a × a × a se lit « a au <strong>cube</strong> » (c'est le volume d'un cube d'arête a).</li>
        <li>Par convention, a<sup>1</sup> = a.</li>
      </ul>
      <p><strong>Piège n° 1</strong> : 5<sup>2</sup> = 5 × 5 = 25, et non 5 × 2 = 10. De même 2<sup>3</sup> = 8 et non 6.</p>
      <h4>Les carrés à connaître par cœur (de 0 à 12)</h4>
      <table>
        <tr><th>n</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td><td>12</td></tr>
        <tr><th>n<sup>2</sup></th><td>0</td><td>1</td><td>4</td><td>9</td><td>16</td><td>25</td><td>36</td><td>49</td><td>64</td><td>81</td><td>100</td><td>121</td><td>144</td></tr>
      </table>
      <p>Et le cube de 10 : <strong>10<sup>3</sup> = 1 000</strong> (d'où 1 m<sup>3</sup> = 1 000 dm<sup>3</sup>). Aussi : 2<sup>3</sup> = 8, 3<sup>3</sup> = 27.</p>
      <h4>Puissances de 2 et de 3</h4>
      <table>
        <tr><th>exposant</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td></tr>
        <tr><th>2<sup>n</sup></th><td>2</td><td>4</td><td>8</td><td>16</td><td>32</td><td>64</td><td>128</td><td>256</td><td>512</td><td>1 024</td></tr>
        <tr><th>3<sup>n</sup></th><td>3</td><td>9</td><td>27</td><td>81</td><td>243</td><td></td><td></td><td></td><td></td><td></td></tr>
      </table>
      <p><strong>Exemple résolu</strong> : écrire 64 comme une puissance de 2. On divise par 2 jusqu'à obtenir 1 : 64 → 32 → 16 → 8 → 4 → 2 → 1. On a divisé 6 fois, donc <strong>64 = 2<sup>6</sup></strong>.</p>
      <p>Exemple : 81 = 3 × 3 × 3 × 3 = 3<sup>4</sup> (mais aussi 81 = 9<sup>2</sup>).</p>
      <h4>Priorités avec les puissances</h4>
      <p>La puissance se calcule <strong>avant</strong> les multiplications, divisions, additions et soustractions (mais après les parenthèses).</p>
      <p><strong>Exemple résolu</strong> : B = 3 + 2 × 4<sup>2</sup>.</p>
      <ul>
        <li>Étape 1 (puissance) : 4<sup>2</sup> = 16, donc B = 3 + 2 × 16.</li>
        <li>Étape 2 (multiplication) : 2 × 16 = 32, donc B = 3 + 32.</li>
        <li>Étape 3 : B = <strong>35</strong>.</li>
      </ul>
      <p><strong>Exemple résolu</strong> : C = (2 + 3)<sup>2</sup> − 2<sup>3</sup>.</p>
      <ul>
        <li>Étape 1 (parenthèses) : 2 + 3 = 5, donc C = 5<sup>2</sup> − 2<sup>3</sup>.</li>
        <li>Étape 2 (puissances) : 25 − 8.</li>
        <li>Étape 3 : C = <strong>17</strong>.</li>
      </ul>
      <p><strong>Piège n° 2</strong> : 2 × 3<sup>2</sup> = 2 × 9 = 18, alors que (2 × 3)<sup>2</sup> = 6<sup>2</sup> = 36. Et (2 + 3)<sup>2</sup> = 25 n'est pas égal à 2<sup>2</sup> + 3<sup>2</sup> = 13.</p>
      <h4>Puissances dans une expression littérale</h4>
      <p>Calculer x<sup>2</sup> + 3x pour x = 5 : on remplace x par 5 : 5<sup>2</sup> + 3 × 5 = 25 + 15 = <strong>40</strong>.</p>
      <p>Calculer l'aire d'un carré de côté c = 7 cm : A = c<sup>2</sup> = 49 cm<sup>2</sup>. Volume d'un cube d'arête 3 cm : V = 3<sup>3</sup> = 27 cm<sup>3</sup>.</p>
      <h4>Lien avec les unités</h4>
      <p>Les unités d'aire portent un « 2 » (cm<sup>2</sup>) et les unités de volume un « 3 » (cm<sup>3</sup>) : 1 m = 10 dm, donc 1 m<sup>2</sup> = 10<sup>2</sup> dm<sup>2</sup> = 100 dm<sup>2</sup> et 1 m<sup>3</sup> = 10<sup>3</sup> dm<sup>3</sup> = 1 000 dm<sup>3</sup>.</p>
      <h4>En contrôle</h4>
      <ul>
        <li>Réciter les carrés de 0 à 12 sans calculatrice.</li>
        <li>Traduire une écriture avec exposant en produit (et inversement).</li>
        <li>Respecter l'ordre : parenthèses, puissances, × et ÷, puis + et −.</li>
      </ul>
    `},
    {id: "calcul-litteral", title: "Calcul littéral : formules, distributivité et équations simples", content: `
      <h4>Des lettres pour représenter des nombres</h4>
      <p>En calcul littéral, une lettre remplace un nombre quelconque ou inconnu. Conventions d'écriture : on peut <strong>supprimer le signe ×</strong> devant une lettre ou une parenthèse : 3 × x = <strong>3x</strong> ; a × b = ab ; 4 × (x + 1) = 4(x + 1). On écrit 1x = x et x × x = x<sup>2</sup>.</p>
      <h4>Produire une formule</h4>
      <ul>
        <li>Le <strong>double</strong> de n : 2n ; le <strong>triple</strong> : 3n ; la moitié : n ÷ 2.</li>
        <li>Le <strong>carré</strong> de n : n<sup>2</sup>.</li>
        <li>Le <strong>successeur</strong> (nombre suivant) de n : n + 1 ; le <strong>prédécesseur</strong> : n − 1.</li>
        <li>Périmètre d'un rectangle de longueur L et largeur l : P = 2L + 2l = 2(L + l) ; aire : A = L × l.</li>
        <li>Périmètre d'un carré de côté c : 4c ; aire : c<sup>2</sup>.</li>
      </ul>
      <p><strong>Motifs évolutifs</strong> : si une figure n°1 a 4 allumettes, la n°2 en a 7, la n°3 en a 10 (on ajoute 3 à chaque étape), alors la figure n° n en a <strong>3n + 1</strong>. Vérification : n = 3 donne 3 × 3 + 1 = 10.</p>
      <h4>Calculer une expression par substitution</h4>
      <p><strong>Exemple résolu</strong> : calculer A = 5x − 2 pour x = 3, puis pour x = 1,5.</p>
      <ul>
        <li>On remplace x par 3 et on rétablit le signe × : A = 5 × 3 − 2 = 15 − 2 = <strong>13</strong>.</li>
        <li>Pour x = 1,5 : A = 5 × 1,5 − 2 = 7,5 − 2 = <strong>5,5</strong>.</li>
      </ul>
      <h4>Tester une égalité</h4>
      <p>Une égalité est vraie pour une valeur si les deux membres donnent le même résultat. Tester 3x + 4 = 5x − 2 pour x = 3 : à gauche 3 × 3 + 4 = 13 ; à droite 5 × 3 − 2 = 13. Égaux : l'égalité est <strong>vraie</strong> pour x = 3. Pour x = 0 : 4 et −2, elle est <strong>fausse</strong>.</p>
      <h4>Somme ou produit ?</h4>
      <p>On regarde la <strong>dernière opération</strong> : 3(x + 2) est un <strong>produit</strong> ; 3x + 2 est une <strong>somme</strong> ; 2x<sup>2</sup> − 7 est une différence.</p>
      <h4>Distributivité : développer et factoriser</h4>
      <p>Pour tous nombres k, a et b : <strong>k(a + b) = ka + kb</strong> et <strong>k(a − b) = ka − kb</strong>.</p>
      <ul>
        <li><strong>Développer</strong>, c'est transformer un produit en somme : 4(x + 3) = 4x + 12 ; 5(2a − 1) = 10a − 5.</li>
        <li><strong>Factoriser</strong>, c'est transformer une somme en produit : 6x + 6 × 7 = 6(x + 7) ; 3y − 12 = 3(y − 4).</li>
      </ul>
      <h4>Réduire une expression</h4>
      <p>On regroupe les termes « de même nature » : 3x + 5x = (3 + 5)x = 8x ; 7a − 2a = 5a ; 2,5x + 1 + 0,5x + 4 = 3x + 5.</p>
      <p><strong>Exemple résolu</strong> : développer puis réduire B = 2(3x + 4) + 5x − 1.</p>
      <ul>
        <li>Étape 1 (développer) : 2(3x + 4) = 6x + 8, donc B = 6x + 8 + 5x − 1.</li>
        <li>Étape 2 (regrouper) : 6x + 5x = 11x et 8 − 1 = 7.</li>
        <li>Résultat : <strong>B = 11x + 7</strong>.</li>
      </ul>
      <p><strong>Pièges</strong> : 3x + 2 ne se réduit pas en 5x ; 2(x + 5) n'est pas égal à 2x + 5 (on multiplie aussi le 5).</p>
      <h4>Prouver ou réfuter avec le calcul littéral</h4>
      <p><strong>Prouver</strong> une propriété générale : « La somme de trois entiers consécutifs est un multiple de 3. » Si n est le premier, la somme est n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1) : c'est bien un multiple de 3, pour tout n. Des exemples ne suffisent pas à prouver.</p>
      <p><strong>Réfuter</strong> : un seul <strong>contre-exemple</strong> suffit. « Pour tout x, x<sup>2</sup> est plus grand que x » est faux : pour x = 0,5, x<sup>2</sup> = 0,25 &lt; 0,5. Un tableur ou un algorithme aide à formuler des conjectures.</p>
      <h4>Résoudre des problèmes « à trou » : x + b = c et ax = c</h4>
      <p>Ici la lettre est une <strong>inconnue</strong>. On utilise l'<strong>opération inverse</strong>.</p>
      <ul>
        <li>x + 7 = 19 : on soustrait 7, x = 19 − 7 = <strong>12</strong>.</li>
        <li>x − 4 = 9 : on ajoute 4, x = 13.</li>
        <li>5x = 35 : on divise par 5, x = 35 ÷ 5 = <strong>7</strong>.</li>
        <li>3x = 10 : x = 10/3 (le quotient peut être une fraction).</li>
      </ul>
      <p><strong>Exemple résolu (problème)</strong> : « 4 cahiers identiques coûtent 9,20 €. Prix d'un cahier ? »</p>
      <ul>
        <li>Étape 1 : on note p le prix d'un cahier ; on traduit : 4p = 9,2.</li>
        <li>Étape 2 : on divise par 4 : p = 9,2 ÷ 4 = 2,3.</li>
        <li>Étape 3 : on vérifie (4 × 2,3 = 9,2) et on conclut : un cahier coûte <strong>2,30 €</strong>.</li>
      </ul>
      <h4>Un peu d'histoire</h4>
      <p>Le savant <strong>al-Khwarizmi</strong> (IX<sup>e</sup> siècle, Bagdad) a écrit un traité sur « al-jabr » (le mot a donné « algèbre ») ; son nom a donné le mot « algorithme ».</p>
    `},
    {id: "proportionnalite", title: "Proportionnalité et pourcentages", content: `
      <h4>Reconnaître une situation de proportionnalité</h4>
      <p>Deux grandeurs sont <strong>proportionnelles</strong> si l'on passe de l'une à l'autre en <strong>multipliant toujours par le même nombre</strong>, appelé <strong>coefficient de proportionnalité</strong>.</p>
      <ul>
        <li>Proportionnel : le prix payé et la masse de tomates (au même prix au kilo) ; la quantité d'ingrédients et le nombre de personnes ; la distance sur la carte et la distance réelle.</li>
        <li>Non proportionnel : la taille d'un enfant et son âge ; le prix d'un taxi avec prise en charge ; l'aire d'un carré et la longueur de son côté.</li>
      </ul>
      <h4>Tableau de proportionnalité</h4>
      <table>
        <tr><th>Masse (kg)</th><td>2</td><td>3</td><td>5</td></tr>
        <tr><th>Prix (€)</th><td>5</td><td>7,5</td><td>12,5</td></tr>
      </table>
      <p>On vérifie : 5 ÷ 2 = 2,5 ; 7,5 ÷ 3 = 2,5 ; 12,5 ÷ 5 = 2,5. Tous les quotients sont égaux : c'est un tableau de proportionnalité, de coefficient <strong>2,5</strong> (le prix d'un kilo : 2,50 €).</p>
      <p>Si un seul quotient est différent, le tableau n'est <strong>pas</strong> de proportionnalité.</p>
      <h4>Les méthodes pour calculer une quatrième proportionnelle</h4>
      <p><strong>Exemple résolu</strong> : une recette pour 4 personnes demande 300 g de farine. Combien pour 6 personnes ?</p>
      <ul>
        <li><strong>Linéarité (additive)</strong> : 6 = 4 + 2, et pour 2 personnes il faut la moitié : 150 g. Donc 300 + 150 = <strong>450 g</strong>.</li>
        <li><strong>Retour à l'unité</strong> : pour 1 personne : 300 ÷ 4 = 75 g ; pour 6 : 75 × 6 = 450 g.</li>
        <li><strong>Coefficient</strong> : on passe des personnes aux grammes en multipliant par 75 ; 6 × 75 = 450 g.</li>
        <li><strong>Linéarité (multiplicative)</strong> : pour 8 personnes (2 fois plus), il faut 2 fois plus : 600 g.</li>
      </ul>
      <h4>Représentation graphique</h4>
      <p>Une situation de proportionnalité se représente par des points <strong>alignés avec l'origine</strong> du repère. Inversement, si les points sont alignés <strong>et</strong> que la droite passe par l'origine, il y a proportionnalité.</p>
      <p><strong>Piège</strong> : des points alignés sur une droite qui ne passe pas par l'origine ne traduisent <strong>pas</strong> une proportionnalité (exemple : un abonnement de 10 € plus 2 € par séance).</p>
      <h4>Pourcentages</h4>
      <p>Un pourcentage est une proportion sur 100 : 35 % signifie 35 sur 100, soit 35/100 = 0,35.</p>
      <p><strong>Appliquer un pourcentage</strong> : 20 % de 45 € = 45 × 20/100 = 45 × 0,2 = <strong>9 €</strong>.</p>
      <p>Raccourcis : 50 % = la moitié ; 25 % = le quart ; 10 % = diviser par 10 ; 1 % = diviser par 100 ; 75 % = les trois quarts.</p>
      <p><strong>Exemple résolu (calculer un pourcentage)</strong> : dans une classe de 25 élèves, 9 font du sport en club. Quel pourcentage ?</p>
      <ul>
        <li>Étape 1 : proportion = 9/25.</li>
        <li>Étape 2 : on se ramène à 100 : 9/25 = 36/100 (×4).</li>
        <li>Réponse : <strong>36 %</strong>.</li>
      </ul>
      <p><strong>Exemple (réduction)</strong> : un jean à 60 € est soldé à −30 %. Réduction : 60 × 0,3 = 18 €. Nouveau prix : 60 − 18 = <strong>42 €</strong>.</p>
      <h4>Échelles</h4>
      <p>Sur une carte à l'échelle <strong>1/25 000</strong>, 1 cm représente 25 000 cm = 250 m dans la réalité. 4 cm représentent donc 1 000 m = 1 km. La distance réelle et la distance sur la carte sont proportionnelles.</p>
      <h4>Partage proportionnel</h4>
      <p>Partager 45 bonbons entre Tom et Inès dans le ratio 2 : 3 (Tom a 2 parts quand Inès en a 3) : il y a 5 parts, 45 ÷ 5 = 9 par part ; Tom reçoit 18, Inès 27.</p>
      <h4>En contrôle</h4>
      <ul>
        <li>Justifier qu'un tableau est (ou n'est pas) de proportionnalité en calculant les quotients.</li>
        <li>Nommer la méthode utilisée et écrire les calculs.</li>
        <li>Toujours écrire l'unité dans la réponse.</li>
      </ul>
    `},
    {id: "reperage-fonctions", title: "Repérage, tableaux et graphiques : « en fonction de »", content: `
      <h4>Repérer un point sur une droite graduée</h4>
      <p>Une droite graduée a une <strong>origine</strong> (le point d'abscisse 0), un sens et une unité. Chaque point est repéré par un nombre, son <strong>abscisse</strong>, qui peut être négatif. On note A(−2,5) le point A d'abscisse −2,5.</p>
      <p>Astuce : pour lire une graduation, on cherche d'abord <strong>la valeur d'un petit intervalle</strong> (si 5 intervalles séparent 0 et 1, chacun vaut 0,2).</p>
      <h4>Repérer un point dans le plan</h4>
      <p>Un <strong>repère orthogonal</strong> est formé de deux droites graduées perpendiculaires qui se coupent à l'origine O : l'<strong>axe des abscisses</strong> (horizontal) et l'<strong>axe des ordonnées</strong> (vertical).</p>
      <p>Un point est repéré par ses <strong>coordonnées</strong> : (abscisse ; ordonnée). On note B(3 ; −2).</p>
      <p><strong>Exemple résolu</strong> : placer B(3 ; −2).</p>
      <ul>
        <li>Étape 1 : on part de l'origine et on avance de 3 unités vers la <strong>droite</strong> (abscisse 3).</li>
        <li>Étape 2 : on descend de 2 unités (ordonnée −2).</li>
      </ul>
      <p><strong>Piège</strong> : on donne toujours l'abscisse <strong>en premier</strong> : (3 ; −2) et (−2 ; 3) sont deux points différents. L'origine a pour coordonnées (0 ; 0). Un point de l'axe des abscisses a une ordonnée nulle.</p>
      <h4>L'expression « en fonction de »</h4>
      <p>Quand une grandeur dépend d'une autre, on dit qu'elle varie <strong>en fonction de</strong> cette autre. Exemples : le prix à payer en fonction du nombre de places de cinéma ; la température en fonction de l'heure ; l'aire d'un carré en fonction de la longueur du côté.</p>
      <h4>Tableau de valeurs à partir d'une formule</h4>
      <p>Une salle d'escalade fait payer 8 € l'inscription plus 5 € par séance. Le prix P en fonction du nombre de séances n est <strong>P = 5n + 8</strong>.</p>
      <table>
        <tr><th>n (séances)</th><td>0</td><td>1</td><td>2</td><td>4</td><td>10</td></tr>
        <tr><th>P (€)</th><td>8</td><td>13</td><td>18</td><td>28</td><td>58</td></tr>
      </table>
      <p>Calcul pour n = 4 : P = 5 × 4 + 8 = 20 + 8 = 28. Ce tableau n'est <strong>pas</strong> de proportionnalité (pour 2 séances on ne paie pas le double de 1 séance).</p>
      <h4>Représenter graphiquement</h4>
      <p>On place les points (n ; P) dans un repère : (0 ; 8), (1 ; 13), (2 ; 18)… On met en abscisse la grandeur dont l'autre dépend (ici le nombre de séances) et en ordonnée la grandeur calculée (le prix).</p>
      <p>Un <strong>graphique cartésien</strong> peut être un <strong>nuage de points</strong> (valeurs isolées) ou une <strong>courbe</strong> (grandeur qui varie de façon continue, comme une température au cours d'une journée).</p>
      <h4>Lire et interpréter un graphique</h4>
      <p>Exemple : une courbe donne la température d'une ville en fonction de l'heure.</p>
      <ul>
        <li>Lire la température à 14 h : on part de 14 sur l'axe horizontal, on monte jusqu'à la courbe, puis on lit la valeur sur l'axe vertical.</li>
        <li>Trouver à quelle(s) heure(s) il fait 10 °C : on part de 10 sur l'axe vertical, on va horizontalement jusqu'à la courbe, puis on descend lire l'heure (il peut y avoir plusieurs réponses).</li>
        <li>Repérer quand la température augmente, diminue, est maximale.</li>
      </ul>
      <p>Toujours lire les <strong>titres des axes et les unités</strong> avant de répondre.</p>
      <h4>Produire une formule simple</h4>
      <p>Un taxi demande 3 € de prise en charge puis 1,50 € par km. Le prix en fonction de la distance d (en km) est P = 1,5d + 3. Un forfait de cinéma à 6 € la place : P = 6n.</p>
      <h4>Reconnaître la proportionnalité sur un graphique</h4>
      <p>Une situation est de proportionnalité si et seulement si sa représentation est formée de <strong>points alignés avec l'origine</strong>. P = 6n donne des points sur une droite passant par l'origine (proportionnel). P = 5n + 8 donne des points alignés mais la droite passe par (0 ; 8) : <strong>pas</strong> proportionnel.</p>
      <h4>En contrôle</h4>
      <ul>
        <li>Placer et lire des points de coordonnées relatives (y compris décimales).</li>
        <li>Compléter un tableau de valeurs à partir d'une formule.</li>
        <li>Faire des lectures graphiques en laissant les traits de construction en pointillés.</li>
      </ul>
    `},
    {id: "symetrie-angles", title: "Symétrie centrale et angles (droites parallèles)", content: `
      <h4>Rappel : la symétrie axiale (6e)</h4>
      <p>Deux figures sont symétriques par rapport à une droite (d) si elles se superposent par <strong>pliage</strong> le long de (d). Le symétrique d'un point A est le point A' tel que (d) soit la <strong>médiatrice</strong> du segment [AA'].</p>
      <h4>La symétrie centrale (le demi-tour)</h4>
      <p>Deux figures sont <strong>symétriques par rapport à un point O</strong> si elles se superposent en faisant un <strong>demi-tour</strong> autour de O. O est le <strong>centre de symétrie</strong>.</p>
      <p>Définition : A' est le symétrique de A par rapport à O si <strong>O est le milieu du segment [AA']</strong>. Le symétrique de O est O lui-même.</p>
      <p><strong>Méthode de construction</strong> du symétrique A' de A par rapport à O :</p>
      <ul>
        <li>Étape 1 : tracer la demi-droite [AO).</li>
        <li>Étape 2 : avec le compas, reporter la longueur OA de l'autre côté de O.</li>
        <li>Étape 3 : placer A' sur la demi-droite tel que OA' = OA et coder les longueurs égales.</li>
      </ul>
      <p>Sur quadrillage, on compte les carreaux : si on va de A à O en faisant « 3 à droite, 2 en haut », on refait le même trajet depuis O pour arriver en A'.</p>
      <h4>Propriétés de la symétrie centrale</h4>
      <p>La symétrie centrale <strong>conserve</strong> :</p>
      <ul>
        <li>les <strong>longueurs</strong> (le symétrique d'un segment est un segment de même longueur) ;</li>
        <li>les <strong>angles</strong> (mesures) ;</li>
        <li>les <strong>aires</strong> et les <strong>périmètres</strong> ;</li>
        <li>l'<strong>alignement</strong> (le symétrique d'une droite est une droite).</li>
      </ul>
      <p>Particularité : le symétrique d'une droite est une droite <strong>parallèle</strong> à la première. Le symétrique d'un cercle de centre C est un cercle de même rayon, de centre C' (symétrique de C).</p>
      <p><strong>Différence avec la symétrie axiale</strong> : la symétrie centrale fait tourner la figure d'un demi-tour (la figure n'est pas « retournée » comme dans un miroir).</p>
      <p>Une figure a un <strong>centre de symétrie</strong> si elle est sa propre symétrique par rapport à ce point : le parallélogramme (centre = intersection des diagonales), le cercle (son centre), le rectangle, la lettre S, la lettre N. On retrouve ces symétries dans les frises, pavages et rosaces.</p>
      <h4>Angles : rappels</h4>
      <ul>
        <li>Angle <strong>aigu</strong> : entre 0° et 90° ; <strong>droit</strong> : 90° ; <strong>obtus</strong> : entre 90° et 180° ; <strong>plat</strong> : 180° ; <strong>nul</strong> : 0° ; plein : 360°.</li>
        <li>Deux angles <strong>adjacents</strong> ont le même sommet, un côté commun et sont situés de part et d'autre de ce côté.</li>
        <li>Deux angles <strong>supplémentaires</strong> ont une somme de 180° ; <strong>complémentaires</strong> : 90°.</li>
        <li>Deux angles <strong>opposés par le sommet</strong> (formés par deux droites sécantes) ont la <strong>même mesure</strong>.</li>
        <li>Équerres usuelles : 45°-45°-90° ou 30°-60°-90°.</li>
      </ul>
      <h4>Angles alternes-internes et correspondants</h4>
      <p>Deux droites (d) et (d') sont coupées par une troisième droite appelée <strong>sécante</strong> (Δ). Cela forme 8 angles.</p>
      <ul>
        <li>Deux angles <strong>alternes-internes</strong> sont situés <strong>de part et d'autre</strong> de la sécante et <strong>entre</strong> les deux droites (forme de « Z »).</li>
        <li>Deux angles <strong>correspondants</strong> sont situés <strong>du même côté</strong> de la sécante, l'un entre les droites, l'autre à l'extérieur, « à la même place » à chaque intersection (forme de « F »).</li>
      </ul>
      <h4>Les propriétés à connaître</h4>
      <ul>
        <li>Si deux droites parallèles sont coupées par une sécante, alors les angles alternes-internes (et les angles correspondants) sont <strong>de même mesure</strong>.</li>
        <li>Réciproquement : si deux droites coupées par une sécante forment des angles alternes-internes (ou correspondants) <strong>de même mesure</strong>, alors ces droites sont <strong>parallèles</strong>.</li>
      </ul>
      <p><strong>Exemple résolu</strong> : (d) et (d') sont coupées par (Δ). Un angle alterne-interne mesure 62° d'un côté et 62° de l'autre. Les droites sont-elles parallèles ?</p>
      <ul>
        <li>On sait que les angles sont alternes-internes et ont la même mesure (62°).</li>
        <li>Or, si deux droites coupées par une sécante forment deux angles alternes-internes de même mesure, alors elles sont parallèles.</li>
        <li>Donc <strong>(d) // (d')</strong>.</li>
      </ul>
      <p>Si les angles mesuraient 62° et 64°, on conclurait que les droites <strong>ne sont pas</strong> parallèles (contraposée).</p>
      <p><strong>Rédaction attendue</strong> : « On sait que… Or (propriété)… Donc… ». Ces propriétés remontent aux <strong>Éléments d'Euclide</strong> (Livre I).</p>
    `},
    {id: "triangles", title: "Triangles : angles, constructions, droites remarquables et aire", content: `
      <h4>La somme des angles d'un triangle</h4>
      <p><strong>Propriété</strong> : dans un triangle, la somme des mesures des trois angles est égale à <strong>180°</strong>.</p>
      <p><strong>Preuve</strong> : dans le triangle ABC, on trace la droite passant par A parallèle à (BC). Les angles alternes-internes formés avec les sécantes (AB) et (AC) sont égaux aux angles B et C. Ces deux angles et l'angle A forment ensemble un <strong>angle plat</strong>, donc A + B + C = 180°.</p>
      <p><strong>Exemple résolu</strong> : dans ABC, l'angle A mesure 48° et l'angle B mesure 75°. Mesure de l'angle C ?</p>
      <ul>
        <li>Étape 1 : la somme des angles vaut 180°.</li>
        <li>Étape 2 : C = 180° − (48° + 75°) = 180° − 123°.</li>
        <li>Résultat : C = <strong>57°</strong>.</li>
      </ul>
      <h4>Triangles particuliers</h4>
      <ul>
        <li><strong>Isocèle</strong> : deux côtés égaux ; ses deux <strong>angles à la base</strong> sont égaux. Si l'angle au sommet mesure 40°, chaque angle à la base mesure (180 − 40) ÷ 2 = 70°.</li>
        <li><strong>Équilatéral</strong> : trois côtés égaux, trois angles de <strong>60°</strong>.</li>
        <li><strong>Rectangle</strong> : un angle droit ; les deux autres angles sont aigus et ont une somme de 90°.</li>
        <li>Un triangle rectangle isocèle a des angles de 90°, 45° et 45°.</li>
      </ul>
      <h4>Construire un triangle</h4>
      <ul>
        <li>Trois longueurs : règle et compas (on trace un côté, puis deux arcs de cercle).</li>
        <li>Une longueur et deux angles adjacents : règle et rapporteur.</li>
        <li>Deux longueurs et l'angle compris entre elles : règle et rapporteur puis report de longueur.</li>
      </ul>
      <p><strong>Inégalité triangulaire</strong> : un triangle n'est constructible que si la plus grande longueur est <strong>strictement inférieure</strong> à la somme des deux autres. 3 cm, 4 cm, 8 cm : 8 &gt; 3 + 4 = 7, impossible. Si 7 = 3 + 4, les points sont <strong>alignés</strong> (triangle « aplati »). On fait toujours un <strong>schéma à main levée</strong> codé avant de construire.</p>
      <h4>Médiatrices et cercle circonscrit</h4>
      <p>La <strong>médiatrice</strong> d'un segment est la droite perpendiculaire à ce segment qui passe par son milieu. Tout point de la médiatrice est à <strong>égale distance</strong> des extrémités du segment.</p>
      <p>Les trois médiatrices d'un triangle sont <strong>concourantes</strong> (elles se coupent en un même point) : ce point est le centre du <strong>cercle circonscrit</strong>, le cercle qui passe par les trois sommets.</p>
      <p>Dans un triangle rectangle, ce centre est le <strong>milieu de l'hypoténuse</strong>. Dans un triangle équilatéral, médiatrices, hauteurs et médianes sont confondues.</p>
      <h4>Hauteurs</h4>
      <p>Une <strong>hauteur</strong> est une droite qui passe par un sommet et qui est <strong>perpendiculaire au côté opposé</strong> (ou à son prolongement). Les trois hauteurs sont concourantes en un point appelé <strong>orthocentre</strong>.</p>
      <p><strong>Piège</strong> : dans un triangle obtus, certaines hauteurs sont à l'extérieur du triangle (il faut prolonger le côté). Dans un triangle rectangle, deux des hauteurs sont les côtés de l'angle droit.</p>
      <h4>Médianes</h4>
      <p>Une <strong>médiane</strong> est le segment (ou la droite) qui joint un sommet au <strong>milieu du côté opposé</strong>. Les trois médianes sont concourantes (au centre de gravité).</p>
      <p><strong>Propriété</strong> : une médiane partage le triangle en <strong>deux triangles de même aire</strong>. Preuve : les deux petits triangles ont des bases égales (les deux moitiés du côté) et la même hauteur (issue du sommet commun).</p>
      <p><strong>Piège</strong> : ne pas confondre hauteur (perpendiculaire), médiatrice (perpendiculaire au milieu) et médiane (vers le milieu, pas forcément perpendiculaire).</p>
      <h4>Aire d'un triangle</h4>
      <p><strong>A = (base × hauteur) ÷ 2</strong>, où la hauteur est celle relative à la base choisie.</p>
      <p><strong>Exemple résolu</strong> : triangle de base 8 cm et de hauteur associée 5 cm.</p>
      <ul>
        <li>A = 8 × 5 ÷ 2 = 40 ÷ 2 = <strong>20 cm<sup>2</sup></strong>.</li>
      </ul>
      <p>Pour un triangle rectangle, on prend les deux côtés de l'angle droit : côtés 6 cm et 4 cm → A = 6 × 4 ÷ 2 = 12 cm<sup>2</sup>.</p>
      <h4>En contrôle</h4>
      <ul>
        <li>Calculer un angle manquant en citant la propriété des 180°.</li>
        <li>Construire avec les instruments en laissant les traits de construction.</li>
        <li>Tracer et nommer correctement hauteurs, médianes, médiatrices.</li>
      </ul>
    `},
    {id: "parallelogrammes", title: "Parallélogrammes, aires et conversions", content: `
      <h4>Définition</h4>
      <p>Un <strong>parallélogramme</strong> est un quadrilatère dont les <strong>côtés opposés sont parallèles deux à deux</strong>. ABCD est un parallélogramme si (AB) // (DC) et (AD) // (BC). On nomme les sommets dans l'ordre en tournant.</p>
      <h4>Propriétés du parallélogramme</h4>
      <p>Si un quadrilatère est un parallélogramme, alors :</p>
      <ul>
        <li>ses côtés opposés ont la <strong>même longueur</strong> ;</li>
        <li>ses <strong>diagonales se coupent en leur milieu</strong> ;</li>
        <li>il a un <strong>centre de symétrie</strong> : le point d'intersection des diagonales ;</li>
        <li>ses angles opposés ont la même mesure (et deux angles consécutifs sont supplémentaires).</li>
      </ul>
      <h4>Reconnaître un parallélogramme</h4>
      <p>Un quadrilatère (non croisé) est un parallélogramme si l'une de ces conditions est vérifiée :</p>
      <ul>
        <li>ses côtés opposés sont parallèles deux à deux (définition) ;</li>
        <li>ses <strong>diagonales ont le même milieu</strong> ;</li>
        <li>ses côtés opposés ont la même longueur deux à deux ;</li>
        <li>deux côtés opposés sont parallèles <strong>et</strong> de même longueur.</li>
      </ul>
      <p><strong>Exemple résolu</strong> : les diagonales [AC] et [BD] du quadrilatère ABCD se coupent en O, avec OA = OC = 3 cm et OB = OD = 5 cm. Nature de ABCD ?</p>
      <ul>
        <li>On sait que O est le milieu de [AC] et le milieu de [BD].</li>
        <li>Or, si les diagonales d'un quadrilatère ont le même milieu, alors c'est un parallélogramme.</li>
        <li>Donc <strong>ABCD est un parallélogramme</strong>.</li>
      </ul>
      <h4>Construire un parallélogramme</h4>
      <ul>
        <li>Avec le <strong>compas</strong> (côtés opposés de même longueur) : pour placer D connaissant A, B, C, on trace un arc de centre A de rayon BC et un arc de centre C de rayon AB.</li>
        <li>Avec les <strong>diagonales</strong> : on place le milieu O de [AC], puis D symétrique de B par rapport à O.</li>
        <li>Avec les <strong>parallèles</strong> : règle et équerre.</li>
      </ul>
      <h4>Les parallélogrammes particuliers</h4>
      <table>
        <tr><th>Figure</th><th>Définition</th><th>Propriétés des diagonales</th></tr>
        <tr><td><strong>Rectangle</strong></td><td>parallélogramme avec un angle droit (donc 4)</td><td>même milieu et <strong>même longueur</strong></td></tr>
        <tr><td><strong>Losange</strong></td><td>parallélogramme avec deux côtés consécutifs égaux (donc 4 côtés égaux)</td><td>même milieu et <strong>perpendiculaires</strong></td></tr>
        <tr><td><strong>Carré</strong></td><td>à la fois rectangle et losange</td><td>même milieu, même longueur, perpendiculaires</td></tr>
      </table>
      <p>Un carré est un rectangle particulier et un losange particulier. Un <strong>trapèze</strong> n'a qu'une seule paire de côtés parallèles : ce n'est pas un parallélogramme en général.</p>
      <p><strong>Piège</strong> : un quadrilatère dont les diagonales sont perpendiculaires n'est pas forcément un losange (il faut aussi qu'elles aient le même milieu).</p>
      <h4>Aire d'un parallélogramme</h4>
      <p><strong>A = base × hauteur</strong> (la hauteur est perpendiculaire à la base, ce n'est pas la longueur du côté penché).</p>
      <p><strong>Exemple résolu</strong> : parallélogramme de base 7 cm, côté oblique 4 cm, hauteur associée 3 cm. A = 7 × 3 = <strong>21 cm<sup>2</sup></strong> (et non 7 × 4).</p>
      <p>Rappels : rectangle A = L × l ; carré A = c × c ; triangle A = b × h ÷ 2 ; losange A = (d × D) ÷ 2 avec les diagonales.</p>
      <h4>Aire d'une figure complexe</h4>
      <p>On <strong>découpe</strong> la figure en figures simples dont on additionne les aires, ou on <strong>soustrait</strong> l'aire d'une partie enlevée. Exemple : une maison = un rectangle 6 cm × 4 cm (24 cm<sup>2</sup>) surmonté d'un triangle de base 6 cm et hauteur 2 cm (6 cm<sup>2</sup>) : aire totale 30 cm<sup>2</sup>.</p>
      <h4>Conversions</h4>
      <p><strong>Longueurs</strong> : km, hm, dam, m, dm, cm, mm ; on multiplie ou divise par <strong>10</strong> à chaque rang. 3,5 km = 3 500 m ; 42 mm = 4,2 cm.</p>
      <p><strong>Aires</strong> : km<sup>2</sup>, hm<sup>2</sup> (= hectare ha), dam<sup>2</sup> (= are a), m<sup>2</sup>, dm<sup>2</sup>, cm<sup>2</sup>, mm<sup>2</sup> ; on multiplie ou divise par <strong>100</strong> à chaque rang (deux colonnes par unité dans le tableau). 1 m<sup>2</sup> = 100 dm<sup>2</sup> = 10 000 cm<sup>2</sup> ; 2,5 m<sup>2</sup> = 25 000 cm<sup>2</sup> ; 1 ha = 10 000 m<sup>2</sup>.</p>
      <p><strong>Piège</strong> : 1 m<sup>2</sup> n'est pas égal à 100 cm<sup>2</sup> mais à 10 000 cm<sup>2</sup>. Avant de calculer une aire, on met toutes les longueurs dans la <strong>même unité</strong>.</p>
    `},
    {id: "espace", title: "Solides : perspective, patrons, volumes, disque et cylindre", content: `
      <h4>Les solides étudiés</h4>
      <ul>
        <li><strong>Pavé droit</strong> (parallélépipède rectangle) : 6 faces rectangulaires, 12 arêtes, 8 sommets.</li>
        <li><strong>Cube</strong> : pavé droit dont les 6 faces sont des carrés identiques.</li>
        <li><strong>Prisme droit</strong> : deux <strong>bases</strong> superposables et parallèles (triangles, pentagones…) reliées par des <strong>faces latérales rectangulaires</strong>. Un prisme à base triangulaire a 5 faces, 9 arêtes, 6 sommets.</li>
        <li><strong>Cylindre de révolution</strong> : deux bases qui sont des <strong>disques</strong> de même rayon, et une surface latérale courbe. Sa <strong>hauteur</strong> est la distance entre les deux bases.</li>
      </ul>
      <h4>La perspective cavalière</h4>
      <p>Pour représenter un solide sur une feuille :</p>
      <ul>
        <li>la face avant est dessinée en <strong>vraie grandeur</strong> ;</li>
        <li>les arêtes <strong>parallèles</strong> dans la réalité restent <strong>parallèles</strong> sur le dessin ;</li>
        <li>les fuyantes sont tracées en oblique (souvent à 45°) et <strong>réduites</strong> (souvent de moitié) ;</li>
        <li>les arêtes <strong>cachées</strong> sont en <strong>pointillés</strong>.</li>
      </ul>
      <p>Les bases d'un cylindre en perspective se dessinent comme des <strong>ovales</strong>.</p>
      <h4>Les patrons</h4>
      <p>Un <strong>patron</strong> est une figure plane qui, une fois pliée, permet de fabriquer le solide sans superposition.</p>
      <ul>
        <li>Patron d'un cube : 6 carrés (il existe 11 patrons différents du cube).</li>
        <li>Patron d'un prisme droit : les 2 bases et un rectangle (ou plusieurs) pour les faces latérales.</li>
        <li>Patron d'un cylindre : 2 disques et un <strong>rectangle</strong> dont une dimension est la hauteur et l'autre est le <strong>périmètre du disque</strong> (2 × π × r).</li>
      </ul>
      <p>Pour vérifier un patron : les arêtes qui se rejoignent au pliage doivent avoir la <strong>même longueur</strong>.</p>
      <h4>Aire et périmètre du disque</h4>
      <p>Pour un cercle de rayon r (diamètre d = 2r) : <strong>périmètre P = 2 × π × r = π × d</strong> ; <strong>aire du disque A = π × r × r = π × r<sup>2</sup></strong>. π ≈ 3,14.</p>
      <p><strong>Exemple résolu</strong> : aire d'un disque de diamètre 10 cm.</p>
      <ul>
        <li>Étape 1 : le rayon est la moitié du diamètre : r = 5 cm.</li>
        <li>Étape 2 : A = π × 5<sup>2</sup> = 25π cm<sup>2</sup> (valeur exacte).</li>
        <li>Étape 3 : A ≈ 25 × 3,14 = <strong>78,5 cm<sup>2</sup></strong> (valeur approchée).</li>
      </ul>
      <p><strong>Piège</strong> : on utilise le <strong>rayon</strong> dans la formule de l'aire, pas le diamètre. Et π × r<sup>2</sup> n'est pas (π × r)<sup>2</sup>.</p>
      <h4>Volumes</h4>
      <ul>
        <li>Cube d'arête c : <strong>V = c × c × c = c<sup>3</sup></strong>.</li>
        <li>Pavé droit : <strong>V = L × l × h</strong>.</li>
        <li>Prisme droit et cylindre : <strong>V = aire de la base × hauteur</strong>.</li>
        <li>Cylindre de rayon r et hauteur h : <strong>V = π × r<sup>2</sup> × h</strong>.</li>
      </ul>
      <p><strong>Exemple résolu (prisme)</strong> : prisme droit dont la base est un triangle rectangle de côtés de l'angle droit 3 cm et 4 cm, et de hauteur 10 cm.</p>
      <ul>
        <li>Étape 1 : aire de la base = 3 × 4 ÷ 2 = 6 cm<sup>2</sup>.</li>
        <li>Étape 2 : V = 6 × 10 = <strong>60 cm<sup>3</sup></strong>.</li>
      </ul>
      <p><strong>Exemple résolu (cylindre)</strong> : canette de rayon 3 cm et hauteur 12 cm. V = π × 3<sup>2</sup> × 12 = 108π ≈ <strong>339 cm<sup>3</sup></strong>, soit environ 33,9 cL.</p>
      <p><strong>Piège</strong> : la hauteur d'un prisme est la distance entre ses deux bases (elle n'est pas forcément « verticale » sur le dessin).</p>
      <h4>Unités de volume et de contenance</h4>
      <p>Pour les volumes, on multiplie ou divise par <strong>1 000</strong> à chaque rang : 1 m<sup>3</sup> = 1 000 dm<sup>3</sup> ; 1 dm<sup>3</sup> = 1 000 cm<sup>3</sup>.</p>
      <p>Correspondances à connaître : <strong>1 dm<sup>3</sup> = 1 L</strong> ; <strong>1 cm<sup>3</sup> = 1 mL</strong> ; 1 m<sup>3</sup> = 1 000 L. Contenances : L, dL, cL, mL (×10 à chaque rang).</p>
      <p>Exemple : un aquarium pavé de 50 cm × 30 cm × 40 cm a un volume de 60 000 cm<sup>3</sup> = 60 dm<sup>3</sup> = <strong>60 L</strong>.</p>
      <h4>Vues et assemblages de cubes</h4>
      <p>On sait reconnaître la vue de dessus, de face ou de côté d'un empilement de cubes, et compter les cubes (y compris ceux qui sont cachés).</p>
    `},
    {id: "donnees-probas-algo", title: "Statistiques, probabilités et programmation par blocs", content: `
      <h4>Organiser des données</h4>
      <p>Dans une série statistique, on étudie un <strong>caractère</strong> (la pointure, le sport préféré…). L'<strong>effectif</strong> d'une valeur est le nombre de fois où elle apparaît ; l'<strong>effectif total</strong> est le nombre total de données.</p>
      <p>La <strong>fréquence</strong> d'une valeur = effectif de la valeur ÷ effectif total. Elle s'écrit en fraction, en décimal ou en pourcentage, et est comprise entre 0 et 1 (la somme des fréquences fait 1, soit 100 %).</p>
      <table>
        <tr><th>Sport</th><td>Foot</td><td>Danse</td><td>Natation</td><td>Total</td></tr>
        <tr><th>Effectif</th><td>10</td><td>6</td><td>4</td><td>20</td></tr>
        <tr><th>Fréquence</th><td>10/20 = 0,5 = 50 %</td><td>6/20 = 0,3 = 30 %</td><td>4/20 = 0,2 = 20 %</td><td>1 = 100 %</td></tr>
      </table>
      <h4>Représenter des données</h4>
      <ul>
        <li><strong>Diagramme en bâtons (ou en barres)</strong> : la hauteur est proportionnelle à l'effectif.</li>
        <li><strong>Diagramme circulaire</strong> : l'angle est proportionnel à l'effectif. Angle = fréquence × 360°. Ici : foot 0,5 × 360 = 180°, danse 0,3 × 360 = 108°, natation 0,2 × 360 = 72°. Utile pour montrer une <strong>répartition</strong>.</li>
        <li><strong>Graphique cartésien</strong> : pour une évolution dans le temps (températures par mois).</li>
      </ul>
      <p>On peut utiliser un <strong>tableur</strong>. On choisit la représentation adaptée et on n'oublie ni titre ni légende.</p>
      <h4>La moyenne</h4>
      <p>Moyenne = <strong>somme de toutes les valeurs ÷ effectif total</strong>.</p>
      <p><strong>Exemple résolu</strong> : notes 12 ; 8 ; 15 ; 11 ; 14.</p>
      <ul>
        <li>Étape 1 : somme = 12 + 8 + 15 + 11 + 14 = 60.</li>
        <li>Étape 2 : 5 notes, donc moyenne = 60 ÷ 5 = <strong>12</strong>.</li>
      </ul>
      <p>Avec des effectifs : 3 élèves ont 10 et 2 élèves ont 15 : moyenne = (3 × 10 + 2 × 15) ÷ 5 = 60 ÷ 5 = 12. <strong>Piège</strong> : ne pas faire (10 + 15) ÷ 2 = 12,5. La moyenne est toujours comprise entre la plus petite et la plus grande valeur.</p>
      <h4>Probabilités : le vocabulaire</h4>
      <ul>
        <li><strong>Expérience aléatoire</strong> : on connaît les résultats possibles mais on ne peut pas prévoir lequel se produira (lancer un dé).</li>
        <li><strong>Issue</strong> : un résultat possible (obtenir 4).</li>
        <li><strong>Événement</strong> : une condition réalisée par certaines issues (« obtenir un nombre pair » est réalisé par 2, 4, 6).</li>
        <li>Événement <strong>certain</strong> : probabilité 1 ; <strong>impossible</strong> : probabilité 0. Une probabilité est toujours <strong>entre 0 et 1</strong>.</li>
      </ul>
      <h4>Calculer une probabilité (cas d'équiprobabilité)</h4>
      <p>Quand toutes les issues ont la même chance (dé équilibré, pièce bien équilibrée, boules indiscernables au toucher), la probabilité d'un événement = <strong>nombre d'issues favorables ÷ nombre d'issues possibles</strong>.</p>
      <p><strong>Exemple résolu</strong> : une urne contient 3 boules rouges, 5 vertes et 2 bleues. On tire une boule au hasard. Probabilité de tirer une verte ?</p>
      <ul>
        <li>Étape 1 : issues possibles : 3 + 5 + 2 = 10 boules.</li>
        <li>Étape 2 : issues favorables : 5 vertes.</li>
        <li>Étape 3 : p = 5/10 = 1/2 = 0,5 = <strong>50 %</strong> (« une chance sur deux »).</li>
      </ul>
      <p>Dé à 6 faces : P(obtenir 6) = 1/6 ; P(nombre pair) = 3/6 = 1/2 ; P(obtenir 7) = 0. « Une chance sur quatre » correspond à 1/4 = 25 %.</p>
      <h4>Expérimenter</h4>
      <p>En répétant une expérience (100 lancers de dé), on note les effectifs et les <strong>fréquences</strong> d'apparition dans un tableau. Plus on répète, plus la fréquence se rapproche de la probabilité. Le hasard n'a pas de mémoire : après trois « pile », la pièce a toujours une chance sur deux de tomber sur « face ».</p>
      <h4>Pensée informatique : programmer par blocs</h4>
      <ul>
        <li>Un programme est une <strong>suite d'instructions</strong> exécutées dans l'ordre. On repère les <strong>entrées</strong> (données fournies, par exemple « demander un nombre ») et les <strong>sorties</strong> (résultat affiché).</li>
        <li>Une formule peut s'écrire avec des blocs opérateurs imbriqués : le bloc « (réponse × 3) + 2 » calcule 3x + 2.</li>
        <li>Une <strong>boucle</strong> « répéter n fois » refait la même séquence un nombre fixé de fois.</li>
      </ul>
      <p><strong>Exemple</strong> : « répéter 4 fois : avancer de 50 ; tourner de 90° » trace un <strong>carré</strong> de côté 50. Pour un triangle équilatéral : répéter 3 fois, avancer, tourner de <strong>120°</strong> (l'angle extérieur, pas 60°). Pour un hexagone régulier : répéter 6 fois, tourner de 60°.</p>
      <p>On s'entraîne à <strong>prévoir</strong> le résultat d'un programme avant de l'exécuter, puis à modifier ses paramètres (longueur, angle, nombre de répétitions).</p>
    `}
  ],
  periods: [
    {"id":"p1","label":"Chapitre 1 : Opérations et priorités","dates":"Sep","themeIds":["operations"]},
    {"id":"p2","label":"Chapitre 2 : Nombres relatifs","dates":"Sep–Oct","themeIds":["relatifs"]},
    {"id":"p3","label":"Chapitre 3 : Symétrie centrale et angles","dates":"Oct–Nov","themeIds":["symetrie-angles"]},
    {"id":"p4","label":"Chapitre 4 : Fractions","dates":"Nov","themeIds":["fractions"]},
    {"id":"p5","label":"Chapitre 5 : Triangles","dates":"Nov–Déc","themeIds":["triangles"]},
    {"id":"p6","label":"Chapitre 6 : Puissances et calcul littéral","dates":"Jan–Fév","themeIds":["puissances","calcul-litteral"]},
    {"id":"p7","label":"Chapitre 7 : Proportionnalité","dates":"Fév–Mars","themeIds":["proportionnalite"]},
    {"id":"p8","label":"Chapitre 8 : Parallélogrammes","dates":"Mars","themeIds":["parallelogrammes"]},
    {"id":"p9","label":"Chapitre 9 : Repérage et fonctions","dates":"Avr","themeIds":["reperage-fonctions"]},
    {"id":"p10","label":"Chapitre 10 : Solides et volumes","dates":"Avr–Mai","themeIds":["espace"]},
    {"id":"p11","label":"Chapitre 11 : Données, probabilités, programmation","dates":"Mai–Juin","themeIds":["donnees-probas-algo"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["operations","relatifs","fractions","puissances","calcul-litteral","proportionnalite","reperage-fonctions","symetrie-angles","triangles","parallelogrammes","espace","donnees-probas-algo"]}
  ]
};
