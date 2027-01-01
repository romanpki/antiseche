// Mathématiques 6e (programme de cycle 3, BO n° 16 du 17 avril 2025, en vigueur en 6e depuis la rentrée 2025)
COURS["maths-6e"] = {
  label: "Mathématiques 6e",
  shortLabel: "Maths",
  icon: "📐",
  level: "6e",
  color: "maths",
  cardClass: "maths",
  themeClass: "maths-theme",
  badgeClass: "badge-cm2-m",
  desc: "Nombres · Fractions · Proportionnalité · Géométrie · Mesures · Données",
  themes: [
    {id: "entiers-decimaux", title: "Nombres entiers et nombres décimaux", content: `
      <h4>Les grands nombres entiers</h4>
      <p>Les chiffres sont groupés par <strong>classes</strong> de trois rangs (unités, dizaines, centaines) : classe des unités, des <strong>mille</strong>, des <strong>millions</strong>, des <strong>milliards</strong>. On sépare les classes par une espace.</p>
      <p>Un <strong>milliard</strong> = 1 000 000 000 = mille millions. Dans 3 452 000 000, le chiffre 3 est le chiffre des unités de milliards : on lit « trois milliards quatre cent cinquante-deux millions ».</p>
      <p>Attention : le <strong>chiffre</strong> des centaines de 4 587 est 5, mais le <strong>nombre</strong> de centaines est 45.</p>
      <h4>Les nombres décimaux</h4>
      <p>Après la virgule viennent les <strong>dixièmes</strong>, les <strong>centièmes</strong>, les <strong>millièmes</strong>.</p>
      <table><tr><th>centaines</th><th>dizaines</th><th>unités</th><th>,</th><th>dixièmes</th><th>centièmes</th><th>millièmes</th></tr>
      <tr><td>2</td><td>4</td><td>7</td><td>,</td><td>0</td><td>3</td><td>5</td></tr></table>
      <ul>
        <li>1 unité = 10 dixièmes = 100 centièmes = 1 000 millièmes.</li>
        <li>247,035 = 247 + 35/1000 : partie entière 247, partie décimale 0,035.</li>
        <li>Un même nombre a plusieurs écritures : 0,5 = 5/10 = 1/2 = 50 % ; 2,25 = 2 + 1/4 (nombre mixte).</li>
        <li>Un <strong>entier est aussi un décimal</strong> : 7 = 7,0 = 7,00.</li>
        <li>À connaître par cœur : 1/10 = 0,1 ; 1/100 = 0,01 ; 1/4 = 0,25 ; 1/2 = 0,5 ; 3/4 = 0,75.</li>
      </ul>
      <h4>Repérer sur une demi-droite graduée</h4>
      <p>On commence par trouver ce que vaut <strong>un petit intervalle</strong> : on divise l'écart entre deux nombres connus par le nombre de petits intervalles. Si entre 2 et 3 il y a 10 intervalles, chacun vaut 0,1.</p>
      <h4>Comparer, ranger, encadrer, intercaler</h4>
      <ul>
        <li>On compare d'abord les <strong>parties entières</strong>, puis les dixièmes, puis les centièmes...</li>
        <li><strong>Piège classique</strong> : 3,9 &gt; 3,15, car 9 dixièmes &gt; 1 dixième. On peut écrire 3,90 et 3,15 pour bien voir.</li>
        <li>Ordre <strong>croissant</strong> : du plus petit au plus grand (symbole &lt;) ; décroissant : du plus grand au plus petit (&gt;). Les symboles ≤ et ≥ veulent dire « inférieur ou égal », « supérieur ou égal ».</li>
        <li>Encadrer 4,37 à l'unité : 4 &lt; 4,37 &lt; 5 ; au dixième : 4,3 &lt; 4,37 &lt; 4,4.</li>
        <li>Entre deux décimaux, on peut toujours en <strong>intercaler</strong> un autre : entre 1,2 et 1,3 il y a 1,25.</li>
      </ul>
      <h4>Arrondir</h4>
      <p>Pour arrondir, on regarde le chiffre juste après le rang demandé : de 0 à 4 on garde, de 5 à 9 on monte.</p>
      <p><strong>Exemple résolu</strong> : arrondir 12,768 au dixième.</p>
      <ul>
        <li>Étape 1 : le chiffre des dixièmes est 7, donc 12,768 est entre 12,7 et 12,8.</li>
        <li>Étape 2 : on regarde le chiffre suivant (centièmes) : 6, qui est 5 ou plus.</li>
        <li>Étape 3 : on prend la valeur du dessus. L'arrondi au dixième est <strong>12,8</strong>.</li>
      </ul>
      <p>Certains nombres ne sont pas décimaux : 1/3 = 0,333... ne s'arrête jamais. On utilise alors une valeur arrondie : 1/3 ≈ 0,33 au centième.</p>
    `},
    {id: "operations", title: "Calculer avec les nombres décimaux", content: `
      <h4>Addition et soustraction</h4>
      <p>On pose les nombres en alignant les <strong>virgules</strong> (unités sous unités, dixièmes sous dixièmes). On peut compléter avec des zéros : 12,5 − 3,47 devient 12,50 − 3,47 = 9,03.</p>
      <h4>Multiplier par 10, 100, 1 000 ou par 0,1 ; 0,01 ; 0,001</h4>
      <ul>
        <li>× 10 : chaque chiffre prend une valeur 10 fois plus grande (la virgule « se décale » d'un rang vers la droite) : 3,45 × 10 = 34,5.</li>
        <li>× 0,1 revient à <strong>diviser par 10</strong> : 56 × 0,1 = 5,6 ; × 0,01 revient à diviser par 100 : 56 × 0,01 = 0,56.</li>
        <li>Piège : multiplier par 0,1 rend le nombre <strong>plus petit</strong>.</li>
      </ul>
      <h4>Multiplier deux décimaux</h4>
      <p><strong>Exemple résolu</strong> : calculer 3,4 × 2,15.</p>
      <ul>
        <li>Étape 1 : ordre de grandeur : 3 × 2 = 6, le résultat sera proche de 7.</li>
        <li>Étape 2 : on calcule sans les virgules : 34 × 215 = 7 310.</li>
        <li>Étape 3 : on compte les chiffres après la virgule : 1 (dans 3,4) + 2 (dans 2,15) = 3.</li>
        <li>Étape 4 : on place la virgule pour avoir 3 chiffres après : 7,310 = <strong>7,31</strong>. C'est cohérent avec l'ordre de grandeur.</li>
      </ul>
      <h4>La division euclidienne</h4>
      <p>Diviser 157 par 12 : 157 = 12 × 13 + 1. Le <strong>dividende</strong> est 157, le <strong>diviseur</strong> 12, le <strong>quotient</strong> 13 et le <strong>reste</strong> 1. Le reste est toujours <strong>plus petit que le diviseur</strong>.</p>
      <p>Si le reste vaut 0, le dividende est un <strong>multiple</strong> du diviseur, et ce nombre est un <strong>diviseur</strong> du dividende. Exemple : 36 = 4 × 9, donc 36 est un multiple de 4 et 4 est un diviseur de 36.</p>
      <p>Critères de divisibilité : un nombre est divisible par <strong>2</strong> s'il se termine par 0, 2, 4, 6 ou 8 ; par <strong>5</strong> s'il se termine par 0 ou 5 ; par <strong>10</strong> s'il se termine par 0.</p>
      <h4>La division décimale</h4>
      <p><strong>Exemple résolu</strong> : 4 amis se partagent 27,80 €. Combien chacun reçoit-il ?</p>
      <ul>
        <li>Étape 1 : on divise 27 par 4 : 6 fois, reste 3.</li>
        <li>Étape 2 : on franchit la virgule : on écrit la virgule au quotient et on abaisse le 8 : 38 dixièmes ÷ 4 = 9, reste 2.</li>
        <li>Étape 3 : on abaisse le 0 : 20 centièmes ÷ 4 = 5, reste 0.</li>
        <li>Résultat : 27,80 ÷ 4 = <strong>6,95 €</strong>. Vérification : 6,95 × 4 = 27,80.</li>
      </ul>
      <h4>Ordre des calculs</h4>
      <p>Dans un calcul sans parenthèses, on effectue d'abord les <strong>multiplications et divisions</strong>, puis les additions et soustractions : 5 + 3 × 4 = 5 + 12 = 17 (et non 32). Les calculs entre parenthèses se font en premier.</p>
      <h4>Calcul mental et vérification</h4>
      <ul>
        <li>Astuces : 25 × 4 = 100 ; 4,5 × 2 = 9 ; multiplier par 5 = multiplier par 10 puis diviser par 2.</li>
        <li>On contrôle toujours un résultat par un <strong>ordre de grandeur</strong>.</li>
        <li>La calculatrice sert quand les nombres sont trop grands, pas pour les calculs simples.</li>
      </ul>
    `},
    {id: "fractions-sens", title: "Les fractions : sens et comparaison", content: `
      <h4>Qu'est-ce qu'une fraction ?</h4>
      <p>Dans la fraction 3/4, 3 est le <strong>numérateur</strong> et 4 le <strong>dénominateur</strong> (jamais égal à 0).</p>
      <ul>
        <li><strong>Sens partage</strong> : 3/4 d'une pizza, c'est 3 parts quand on coupe la pizza en 4 parts égales.</li>
        <li><strong>Sens quotient</strong> : a/b est le nombre qui, multiplié par b, donne a. Donc 3/4 = 3 ÷ 4 = 0,75. Une fraction est le <strong>résultat exact</strong> d'une division.</li>
        <li>Une fraction peut être un entier (12/4 = 3), un décimal (7/2 = 3,5) ou un nombre non décimal (2/3 = 0,666...).</li>
        <li>Une <strong>fraction décimale</strong> a pour dénominateur 10, 100, 1 000... : 37/100 = 0,37.</li>
      </ul>
      <h4>Comparer une fraction à 1</h4>
      <p>Si le numérateur est plus petit que le dénominateur, la fraction est <strong>inférieure à 1</strong> (5/8 &lt; 1). S'il est plus grand, elle est <strong>supérieure à 1</strong> (9/4 &gt; 1). Si les deux sont égaux, elle vaut 1.</p>
      <h4>Nombres mixtes</h4>
      <p>Un nombre mixte est un entier plus une fraction inférieure à 1. 9/4 = 8/4 + 1/4 = 2 + 1/4 (on lit « deux et un quart »).</p>
      <h4>Fractions égales</h4>
      <p>On ne change pas une fraction si on <strong>multiplie (ou divise) le numérateur et le dénominateur par le même nombre</strong> non nul : 2/3 = 4/6 = 10/15.</p>
      <p><strong>Simplifier</strong>, c'est diviser en haut et en bas par un diviseur commun : 18/24 = (18 ÷ 6)/(24 ÷ 6) = 3/4.</p>
      <h4>Comparer des fractions</h4>
      <ul>
        <li><strong>Même dénominateur</strong> : la plus grande est celle qui a le plus grand numérateur (5/7 &gt; 3/7).</li>
        <li><strong>Même numérateur</strong> : la plus grande est celle qui a le plus petit dénominateur (1/3 &gt; 1/5, car un tiers de gâteau est une plus grosse part qu'un cinquième).</li>
        <li>Sinon, on met les fractions au <strong>même dénominateur</strong>.</li>
      </ul>
      <p><strong>Exemple résolu</strong> : comparer 2/3 et 5/8.</p>
      <ul>
        <li>Étape 1 : on cherche un dénominateur commun : 24 est un multiple de 3 et de 8.</li>
        <li>Étape 2 : 2/3 = (2 × 8)/(3 × 8) = 16/24 et 5/8 = (5 × 3)/(8 × 3) = 15/24.</li>
        <li>Étape 3 : 16/24 &gt; 15/24, donc <strong>2/3 &gt; 5/8</strong>.</li>
      </ul>
      <h4>Placer une fraction sur une droite graduée</h4>
      <p>Pour placer 7/3, on partage chaque unité en <strong>3 parts égales</strong>, puis on compte 7 parts depuis 0. 7/3 = 2 + 1/3 : le point est un peu après 2.</p>
      <p>Encadrer entre deux entiers : 2 &lt; 7/3 &lt; 3.</p>
      <h4>À savoir</h4>
      <p>1/2 = 2/4 = 0,5 ; 1/4 + 1/4 = 1/2 ; 3/4 = 0,75 ; 3/2 = 1,5 ; 5/2 = 2,5 ; 4/4 = 1.</p>
    `},
    {id: "fractions-calcul", title: "Calculer avec les fractions", content: `
      <h4>Additionner et soustraire avec le même dénominateur</h4>
      <p>On ajoute (ou on soustrait) les <strong>numérateurs</strong> et on <strong>garde le dénominateur</strong> : 2/7 + 3/7 = 5/7 ; 9/5 − 4/5 = 5/5 = 1.</p>
      <p><strong>Piège</strong> : on n'additionne jamais les dénominateurs ! 1/4 + 1/4 = 2/4 = 1/2, et non 2/8.</p>
      <h4>Avec des dénominateurs différents</h4>
      <p>On transforme d'abord les fractions pour qu'elles aient le <strong>même dénominateur</strong>.</p>
      <p><strong>Exemple résolu 1</strong> : calculer 1/3 + 5/6.</p>
      <ul>
        <li>Étape 1 : 6 est un multiple de 3, donc on écrit 1/3 avec le dénominateur 6 : 1/3 = 2/6.</li>
        <li>Étape 2 : 2/6 + 5/6 = 7/6.</li>
        <li>Étape 3 : on peut écrire le résultat en nombre mixte : 7/6 = 1 + 1/6.</li>
      </ul>
      <p><strong>Exemple résolu 2</strong> : calculer 3/4 − 2/3.</p>
      <ul>
        <li>Étape 1 : 4 et 3 n'ont pas de multiple simple l'un de l'autre ; on prend 4 × 3 = 12.</li>
        <li>Étape 2 : 3/4 = 9/12 et 2/3 = 8/12.</li>
        <li>Étape 3 : 9/12 − 8/12 = <strong>1/12</strong>.</li>
      </ul>
      <h4>Multiplier une fraction par un entier</h4>
      <p>On multiplie <strong>seulement le numérateur</strong> : 4 × 2/9 = 8/9. En effet 4 × 2/9 = 2/9 + 2/9 + 2/9 + 2/9.</p>
      <h4>Prendre une fraction d'une quantité</h4>
      <p>« Prendre les 2/3 de 12 », c'est multiplier 12 par 2/3.</p>
      <p><strong>Exemple résolu 3</strong> : une boîte contient 12 œufs. On en utilise les 2/3. Combien d'œufs utilise-t-on ?</p>
      <ul>
        <li>Méthode A : on partage 12 en 3 : 12 ÷ 3 = 4 (c'est 1/3), puis on prend 2 parts : 4 × 2 = <strong>8 œufs</strong>.</li>
        <li>Méthode B : 2 × 12 = 24, puis 24 ÷ 3 = 8.</li>
        <li>Méthode C : on écrit 2/3 × 12 = 24/3 = 8.</li>
      </ul>
      <h4>Résoudre un problème</h4>
      <p><strong>Exemple résolu 4</strong> : Léna a lu 1/4 de son livre lundi et 2/5 mardi. Quelle fraction du livre reste-t-il à lire ?</p>
      <ul>
        <li>Étape 1 : fraction déjà lue : 1/4 + 2/5 = 5/20 + 8/20 = 13/20.</li>
        <li>Étape 2 : le livre entier vaut 1 = 20/20.</li>
        <li>Étape 3 : il reste 20/20 − 13/20 = <strong>7/20</strong> du livre.</li>
      </ul>
      <h4>Ce qu'on attend en contrôle</h4>
      <ul>
        <li>Écrire les étapes : mise au même dénominateur, puis calcul.</li>
        <li>Simplifier le résultat quand c'est possible (6/8 = 3/4).</li>
        <li>Savoir inventer un petit problème qui se résout avec une fraction.</li>
      </ul>
    `},
    {id: "pre-algebre", title: "Résoudre des problèmes : schémas en barres et motifs", content: `
      <h4>Les étapes pour résoudre un problème</h4>
      <ul>
        <li>Lire l'énoncé et repérer la <strong>question</strong>.</li>
        <li>Représenter la situation (schéma, tableau).</li>
        <li>Choisir les opérations, calculer, puis vérifier que la réponse est <strong>vraisemblable</strong>.</li>
        <li>Rédiger une phrase réponse avec l'<strong>unité</strong>.</li>
      </ul>
      <h4>Le schéma en barres</h4>
      <p>On représente les quantités par des barres. Une quantité inconnue est une barre marquée d'un « ? ». Ce schéma aide à voir quelle opération faire.</p>
      <p><strong>Exemple résolu 1</strong> : Tom et Inès ont 54 billes en tout. Inès a 2 fois plus de billes que Tom. Combien chacun en a-t-il ?</p>
      <ul>
        <li>Étape 1 : on dessine une barre pour Tom (1 part) et deux barres de même taille pour Inès (2 parts).</li>
        <li>Étape 2 : en tout il y a 3 parts égales pour 54 billes.</li>
        <li>Étape 3 : une part = 54 ÷ 3 = 18. Tom a <strong>18 billes</strong>, Inès 18 × 2 = <strong>36 billes</strong>.</li>
        <li>Vérification : 18 + 36 = 54.</li>
      </ul>
      <p><strong>Exemple résolu 2</strong> : un pull coûte 15 € de plus qu'un tee-shirt. Les deux coûtent 41 €. Prix du tee-shirt ?</p>
      <ul>
        <li>Étape 1 : schéma : une barre « tee-shirt », une barre « pull » = « tee-shirt » + 15.</li>
        <li>Étape 2 : si on enlève les 15 € : 41 − 15 = 26 € pour deux barres égales.</li>
        <li>Étape 3 : tee-shirt = 26 ÷ 2 = <strong>13 €</strong> ; pull = 28 €.</li>
      </ul>
      <h4>Les motifs évolutifs</h4>
      <p>Un motif évolutif est une suite de figures qui grandit selon une règle. On cherche la <strong>structure</strong> pour prévoir une étape lointaine.</p>
      <p><strong>Exemple résolu 3</strong> : on construit des carrés alignés avec des allumettes. 1 carré : 4 allumettes ; 2 carrés : 7 ; 3 carrés : 10.</p>
      <ul>
        <li>Étape 1 : à chaque carré ajouté, on ajoute 3 allumettes.</li>
        <li>Étape 2 : on voit une allumette de départ, puis 3 allumettes par carré : nombre d'allumettes = 1 + 3 × nombre de carrés.</li>
        <li>Étape 3 : pour 20 carrés : 1 + 3 × 20 = <strong>61 allumettes</strong>.</li>
      </ul>
      <h4>Programmes de calcul et formules</h4>
      <p>Un <strong>programme de calcul</strong> est une suite d'instructions : « Choisir un nombre, le multiplier par 4, ajouter 3. » Avec 5 : 5 × 4 = 20, puis 20 + 3 = 23.</p>
      <p>Une <strong>formule</strong> remplace un calcul par des lettres. Périmètre d'un rectangle : P = 2 × (L + l). Si L = 7 cm et l = 3 cm, on <strong>remplace</strong> les lettres : P = 2 × (7 + 3) = 20 cm.</p>
      <h4>Égalités à trous</h4>
      <p>Dans 8 × ... = 56, on cherche le nombre manquant : 56 ÷ 8 = 7. On vérifie : 8 × 7 = 56.</p>
    `},
    {id: "proportionnalite", title: "Proportionnalité, pourcentages et échelles", content: `
      <h4>Définition</h4>
      <p>Deux grandeurs sont <strong>proportionnelles</strong> si, quand on multiplie l'une par un nombre, l'autre est multipliée par le <strong>même nombre</strong>. Exemple : le prix de pommes vendues « au kilo ».</p>
      <p>Contre-exemple : l'âge et la taille d'une personne ne sont pas proportionnels (à 20 ans on ne mesure pas 2 fois sa taille de 10 ans).</p>
      <p>Dans un tableau, on écrit toujours le <strong>nom et l'unité</strong> des grandeurs.</p>
      <table><tr><th>Masse de pommes (kg)</th><td>2</td><td>4</td><td>6</td><td>1</td></tr>
      <tr><th>Prix (€)</th><td>5</td><td>10</td><td>15</td><td>2,5</td></tr></table>
      <h4>Trois méthodes</h4>
      <ul>
        <li><strong>Linéarité multiplicative</strong> : 4 kg = 2 × 2 kg, donc le prix est 2 × 5 € = 10 €.</li>
        <li><strong>Linéarité additive</strong> : 6 kg = 2 kg + 4 kg, donc le prix est 5 € + 10 € = 15 €.</li>
        <li><strong>Retour à l'unité</strong> : 1 kg coûte 5 ÷ 2 = 2,5 € ; donc 7 kg coûtent 7 × 2,5 = 17,5 €.</li>
      </ul>
      <p><strong>Exemple résolu</strong> : 3 cahiers coûtent 4,50 €. Combien coûtent 8 cahiers ?</p>
      <ul>
        <li>Étape 1 : la situation est proportionnelle (même prix pour chaque cahier).</li>
        <li>Étape 2 : retour à l'unité : 1 cahier coûte 4,50 ÷ 3 = 1,50 €.</li>
        <li>Étape 3 : 8 cahiers coûtent 8 × 1,50 = <strong>12 €</strong>.</li>
      </ul>
      <h4>Vocabulaire</h4>
      <p>« Le double » = × 2, « le triple » = × 3, « la moitié » = ÷ 2, « le tiers » = ÷ 3, « le quart » = ÷ 4. « 4 fois plus » signifie × 4, « 4 fois moins » signifie ÷ 4.</p>
      <h4>Les pourcentages</h4>
      <p>Un pourcentage est un nombre : 30 % = 30/100 = 0,3. « 30 % des élèves » veut dire 30 élèves sur 100.</p>
      <ul>
        <li>50 % = la moitié ; 25 % = le quart ; 10 % = le dixième ; 100 % = le tout.</li>
        <li><strong>Appliquer un pourcentage</strong> : 20 % de 45 € = 45 × 20 ÷ 100 = 9 €.</li>
        <li><strong>Calculer une proportion</strong> : 6 filles sur 24 élèves, c'est 6/24 = 1/4 = 25 %.</li>
      </ul>
      <p><strong>Exemple résolu</strong> : un jeu coûte 40 €. Il est soldé à −15 %. Nouveau prix ?</p>
      <ul>
        <li>Étape 1 : 10 % de 40 € = 4 € ; 5 % = 2 € ; donc 15 % = 6 €.</li>
        <li>Étape 2 : nouveau prix = 40 − 6 = <strong>34 €</strong>.</li>
      </ul>
      <h4>Les échelles</h4>
      <p>Sur un plan, les longueurs réelles et les longueurs du plan sont proportionnelles. Une échelle de 1/1 000 (ou 1 : 1 000) signifie que 1 cm sur le plan représente 1 000 cm = 10 m en réalité.</p>
      <p><strong>Exemple résolu</strong> : sur un plan au 1/500, une cour mesure 8 cm. Longueur réelle ?</p>
      <ul>
        <li>Étape 1 : 8 × 500 = 4 000 cm.</li>
        <li>Étape 2 : 4 000 cm = <strong>40 m</strong>.</li>
      </ul>
      <p>On peut aussi lire une <strong>échelle graphique</strong> (un segment marqué « 1 km ») en mesurant avec la règle.</p>
      <p>À retenir : on ne fait pas de « produit en croix » en 6e ; on utilise les trois méthodes ci-dessus.</p>
    `},
    {id: "longueurs-perimetres", title: "Longueurs, périmètres et longueur du cercle", content: `
      <h4>Les unités de longueur</h4>
      <table><tr><th>km</th><th>hm</th><th>dam</th><th>m</th><th>dm</th><th>cm</th><th>mm</th></tr>
      <tr><td>1 000 m</td><td>100 m</td><td>10 m</td><td>1 m</td><td>0,1 m</td><td>0,01 m</td><td>0,001 m</td></tr></table>
      <p>Les préfixes ont un sens : <strong>kilo</strong> = mille, <strong>hecto</strong> = cent, <strong>déca</strong> = dix, <strong>déci</strong> = dixième, <strong>centi</strong> = centième, <strong>milli</strong> = millième. On convertit en multipliant ou divisant par 10, 100, 1 000 : 3,5 km = 3 500 m ; 245 cm = 2,45 m.</p>
      <p>Même logique pour les masses (g, kg, mg) et les contenances (L, cL, mL) : 1 kg = 1 000 g ; 1 L = 100 cL = 1 000 mL.</p>
      <h4>Le périmètre</h4>
      <p>Le <strong>périmètre</strong> d'une figure est la longueur de son <strong>contour</strong> (le tour). Il s'exprime en unité de longueur (cm, m...).</p>
      <ul>
        <li>Carré de côté c : <strong>P = 4 × c</strong>.</li>
        <li>Rectangle de longueur L et largeur l : <strong>P = 2 × (L + l)</strong> ou 2 × L + 2 × l.</li>
        <li>Polygone quelconque : on additionne les longueurs de tous les côtés.</li>
      </ul>
      <p>Toutes les longueurs doivent être dans la <strong>même unité</strong> avant de calculer.</p>
      <p><strong>Exemple résolu</strong> : rectangle de 1,2 m sur 45 cm.</p>
      <ul>
        <li>Étape 1 : même unité : 1,2 m = 120 cm.</li>
        <li>Étape 2 : P = 2 × (120 + 45) = 2 × 165 = <strong>330 cm</strong> (soit 3,3 m).</li>
      </ul>
      <h4>Le cercle et le nombre π</h4>
      <p>La longueur d'un cercle (on dit aussi le <strong>périmètre du disque</strong>) est <strong>proportionnelle à son diamètre</strong>. Le coefficient est un nombre spécial noté <strong>π</strong> (« pi »), qui vaut environ <strong>3,14</strong>. Ce n'est pas un nombre décimal : ses chiffres après la virgule ne s'arrêtent jamais.</p>
      <ul>
        <li>Longueur du cercle = <strong>π × diamètre</strong> = π × d.</li>
        <li>Comme le diamètre vaut 2 fois le rayon : longueur = <strong>2 × π × r</strong>.</li>
      </ul>
      <p><strong>Exemple résolu</strong> : roue de rayon 30 cm. Quelle distance parcourt-elle en un tour ?</p>
      <ul>
        <li>Étape 1 : diamètre = 2 × 30 = 60 cm.</li>
        <li>Étape 2 : longueur = π × 60 ≈ 3,14 × 60 = 188,4 cm.</li>
        <li>Étape 3 : la roue parcourt environ <strong>188 cm</strong> par tour (on écrit ≈ car π est arrondi).</li>
      </ul>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Confondre rayon et diamètre.</li>
        <li>Oublier l'unité dans la réponse.</li>
        <li>Pour une figure composée (rectangle + demi-cercle), ne compter que le <strong>contour extérieur</strong> : la moitié de la longueur du cercle pour un demi-cercle.</li>
      </ul>
    `},
    {id: "aires-volumes-durees", title: "Aires, volumes et durées", content: `
      <h4>L'aire</h4>
      <p>L'<strong>aire</strong> mesure la <strong>surface</strong> d'une figure (l'intérieur). Ne pas confondre avec le périmètre (le contour) : deux figures peuvent avoir le même périmètre et des aires différentes, et inversement.</p>
      <p>On peut comparer des aires sans mesurer, en découpant et recollant, ou en comptant des carreaux.</p>
      <h4>Unités d'aire</h4>
      <p>1 cm² est l'aire d'un carré de 1 cm de côté. Unités : mm², cm², dm², m², km².</p>
      <ul>
        <li>1 m² = <strong>100 dm²</strong> (car un carré de 1 m de côté contient 10 × 10 carrés de 1 dm).</li>
        <li>1 dm² = <strong>100 cm²</strong> ; 1 cm² = 100 mm².</li>
        <li>Piège : on multiplie par 100 (et pas par 10) d'une unité d'aire à la suivante.</li>
      </ul>
      <h4>Formules d'aire</h4>
      <ul>
        <li>Carré de côté c : <strong>A = c × c</strong>.</li>
        <li>Rectangle : <strong>A = L × l</strong> (longueur × largeur), les deux dans la même unité.</li>
      </ul>
      <p><strong>Exemple résolu</strong> : une chambre en forme de L est composée d'un rectangle de 4 m sur 3 m et d'un carré de 2 m de côté. Aire totale ?</p>
      <ul>
        <li>Étape 1 : aire du rectangle = 4 × 3 = 12 m².</li>
        <li>Étape 2 : aire du carré = 2 × 2 = 4 m².</li>
        <li>Étape 3 : aire totale = 12 + 4 = <strong>16 m²</strong>.</li>
      </ul>
      <h4>Les volumes</h4>
      <p>Le <strong>volume</strong> mesure la place occupée par un solide. L'unité étudiée est le <strong>cm³</strong> : le volume d'un cube de 1 cm d'arête. On trouve un volume en <strong>comptant des petits cubes</strong>.</p>
      <p><strong>Exemple résolu</strong> : un empilement de cubes de 1 cm forme 3 étages ; chaque étage compte 4 rangées de 5 cubes. Volume ?</p>
      <ul>
        <li>Étape 1 : un étage = 4 × 5 = 20 cubes.</li>
        <li>Étape 2 : 3 étages = 3 × 20 = 60 cubes, soit <strong>60 cm³</strong>.</li>
      </ul>
      <p>Attention aux cubes cachés quand on regarde un dessin en perspective.</p>
      <h4>Les durées</h4>
      <p>Les durées ne sont pas décimales : 1 h = <strong>60 min</strong> ; 1 min = <strong>60 s</strong> ; 1 jour = 24 h ; 1 an = 12 mois ≈ 365 jours ; 1 siècle = 100 ans ; 1 millénaire = 1 000 ans.</p>
      <ul>
        <li>Piège : 1,5 h = 1 h 30 min (et non 1 h 50 min) ; 0,25 h = 15 min.</li>
        <li>Ne pas confondre un <strong>horaire</strong> (moment : 14 h 35) et une <strong>durée</strong> (2 h 10 min).</li>
      </ul>
      <p><strong>Exemple résolu</strong> : un film commence à 20 h 45 et dure 1 h 50 min. À quelle heure finit-il ?</p>
      <ul>
        <li>Étape 1 : 20 h 45 + 1 h = 21 h 45.</li>
        <li>Étape 2 : 21 h 45 + 15 min = 22 h 00 ; il reste 50 − 15 = 35 min.</li>
        <li>Étape 3 : 22 h 00 + 35 min = <strong>22 h 35</strong>.</li>
      </ul>
    `},
    {id: "geometrie-bases", title: "Droites, cercles et médiatrice", content: `
      <h4>Le vocabulaire et les notations</h4>
      <ul>
        <li>Une <strong>droite</strong> (AB) est illimitée des deux côtés. Une <strong>demi-droite</strong> [AB) a une origine A. Un <strong>segment</strong> [AB] est limité par A et B.</li>
        <li>AB (sans crochets) désigne la <strong>longueur</strong> du segment, c'est la <strong>distance</strong> entre A et B.</li>
        <li>A ∈ (d) : A appartient à la droite (d) ; B ∉ (d) : B n'appartient pas à (d).</li>
        <li>Des points sont <strong>alignés</strong> s'ils sont sur une même droite.</li>
      </ul>
      <h4>Droites perpendiculaires et parallèles</h4>
      <ul>
        <li><strong>Perpendiculaires</strong> : elles se coupent en formant un angle droit. On note (d) ⊥ (d').</li>
        <li><strong>Parallèles</strong> : elles ne se coupent jamais. On note (d) // (d').</li>
        <li>Si deux droites sont perpendiculaires à une même troisième, elles sont parallèles entre elles.</li>
        <li>Le plus court chemin d'un point à une droite est le segment <strong>perpendiculaire</strong> à cette droite.</li>
      </ul>
      <h4>Le milieu d'un segment</h4>
      <p>Le <strong>milieu</strong> I de [AB] est le point de [AB] situé à la même distance de A et de B : IA = IB = AB ÷ 2. On peut le trouver par pliage, avec la règle graduée, ou au compas.</p>
      <h4>Cercle et disque</h4>
      <ul>
        <li>Le <strong>cercle</strong> de centre O et de rayon 3 cm est formé de tous les points situés <strong>exactement à 3 cm</strong> de O.</li>
        <li>Le <strong>disque</strong> est formé de tous les points situés <strong>à 3 cm ou moins</strong> de O (le cercle et son intérieur).</li>
        <li><strong>Rayon</strong> : segment qui joint le centre à un point du cercle (et sa longueur).</li>
        <li><strong>Corde</strong> : segment qui joint deux points du cercle. <strong>Diamètre</strong> : corde qui passe par le centre ; diamètre = 2 × rayon.</li>
      </ul>
      <h4>La médiatrice d'un segment</h4>
      <p>La <strong>médiatrice</strong> de [AB] est la droite <strong>perpendiculaire</strong> à [AB] qui passe par son <strong>milieu</strong>.</p>
      <p><strong>Propriété</strong> : un point est sur la médiatrice de [AB] si et seulement s'il est à <strong>égale distance</strong> de A et de B (MA = MB).</p>
      <p><strong>Exemple résolu</strong> : construire la médiatrice de [AB] avec un compas et une règle non graduée.</p>
      <ul>
        <li>Étape 1 : on ouvre le compas un peu plus que la moitié de AB.</li>
        <li>Étape 2 : pointe en A, on trace un arc au-dessus et un arc au-dessous de [AB].</li>
        <li>Étape 3 : même ouverture, pointe en B, on trace deux arcs qui coupent les premiers en M et N.</li>
        <li>Étape 4 : M et N sont à égale distance de A et B, donc la droite (MN) est la médiatrice.</li>
      </ul>
      <h4>Le cercle circonscrit à un triangle</h4>
      <p>Les trois médiatrices des côtés d'un triangle sont <strong>concourantes</strong> : elles se coupent en un même point O. Ce point est à égale distance des trois sommets, c'est le centre du <strong>cercle circonscrit</strong>, qui passe par les trois sommets du triangle.</p>
      <p>Problème type : trouver un endroit situé à la même distance de trois maisons, c'est chercher le point de rencontre des médiatrices.</p>
    `},
    {id: "angles-triangles", title: "Angles, bissectrice et triangles", content: `
      <h4>Les angles</h4>
      <p>Un angle est formé par deux demi-droites de même origine, le <strong>sommet</strong>. On note l'angle xÔy ou AÔB (le sommet au milieu). Il se mesure en <strong>degrés</strong> (°) avec un <strong>rapporteur</strong>.</p>
      <table><tr><th>Nom</th><th>Mesure</th></tr>
      <tr><td>angle nul</td><td>0°</td></tr>
      <tr><td>angle aigu</td><td>entre 0° et 90°</td></tr>
      <tr><td>angle droit</td><td>90°</td></tr>
      <tr><td>angle obtus</td><td>entre 90° et 180°</td></tr>
      <tr><td>angle plat</td><td>180°</td></tr>
      <tr><td>angle plein</td><td>360°</td></tr></table>
      <h4>Utiliser le rapporteur</h4>
      <ul>
        <li>Placer le centre du rapporteur sur le sommet.</li>
        <li>Aligner le 0 d'une graduation sur un côté.</li>
        <li>Lire sur la <strong>même graduation</strong> (celle qui part de 0) l'endroit où passe l'autre côté. Piège : lire sur la mauvaise graduation donne 180° moins la bonne mesure ; on vérifie si l'angle est aigu ou obtus.</li>
      </ul>
      <h4>Angles particuliers</h4>
      <ul>
        <li><strong>Adjacents</strong> : même sommet, un côté commun, et ils sont de part et d'autre de ce côté.</li>
        <li><strong>Opposés par le sommet</strong> : formés par deux droites sécantes, face à face ; ils ont la <strong>même mesure</strong>.</li>
        <li><strong>Supplémentaires</strong> : leur somme fait 180° ; <strong>complémentaires</strong> : leur somme fait 90°.</li>
      </ul>
      <h4>La bissectrice</h4>
      <p>La <strong>bissectrice</strong> d'un angle est la demi-droite qui le partage en <strong>deux angles de même mesure</strong>. C'est aussi l'<strong>axe de symétrie</strong> de l'angle. Pour un angle de 70°, chaque moitié mesure 35°. On la construit au rapporteur ou au compas.</p>
      <h4>Les triangles particuliers</h4>
      <ul>
        <li><strong>Isocèle</strong> : deux côtés de même longueur ; ses deux angles à la base ont la même mesure.</li>
        <li><strong>Équilatéral</strong> : trois côtés égaux ; ses trois angles mesurent 60°.</li>
        <li><strong>Rectangle</strong> : un angle droit ; ses deux autres angles sont complémentaires.</li>
      </ul>
      <h4>La somme des angles d'un triangle</h4>
      <p>Dans tout triangle, la somme des trois angles vaut <strong>180°</strong>.</p>
      <p><strong>Exemple résolu</strong> : dans le triangle ABC, l'angle en A mesure 50° et l'angle en B mesure 65°. Angle en C ?</p>
      <ul>
        <li>Étape 1 : on additionne les angles connus : 50 + 65 = 115°.</li>
        <li>Étape 2 : on enlève à 180° : 180 − 115 = <strong>65°</strong>.</li>
        <li>Remarque : B et C ont la même mesure, le triangle est donc isocèle en A.</li>
      </ul>
      <h4>Construire un triangle</h4>
      <p><strong>Exemple résolu</strong> : construire ABC avec AB = 6 cm, AC = 4 cm, BC = 5 cm.</p>
      <ul>
        <li>Étape 1 : tracer [AB] de 6 cm.</li>
        <li>Étape 2 : compas ouvert à 4 cm, pointe en A, tracer un arc.</li>
        <li>Étape 3 : compas ouvert à 5 cm, pointe en B, tracer un arc qui coupe le premier : c'est C.</li>
        <li>Étape 4 : tracer [AC] et [BC] et coder les longueurs.</li>
      </ul>
      <p>Attention : trois longueurs ne permettent pas toujours de construire un triangle. Avec 2 cm, 3 cm et 8 cm c'est impossible, car 2 + 3 est plus petit que 8 : les arcs ne se coupent pas.</p>
    `},
    {id: "symetrie-solides", title: "Symétrie axiale et solides", content: `
      <h4>Le symétrique d'un point</h4>
      <p>Le symétrique du point A par rapport à la droite (d) est le point A' tel que (d) est la <strong>médiatrice</strong> du segment [AA'].</p>
      <p>Si le point est sur l'axe, il est son propre symétrique.</p>
      <p><strong>Exemple résolu</strong> : construire A', symétrique de A par rapport à (d), à l'équerre.</p>
      <ul>
        <li>Étape 1 : avec l'équerre, tracer la perpendiculaire à (d) passant par A ; elle coupe (d) en H.</li>
        <li>Étape 2 : mesurer AH (par exemple 2,5 cm).</li>
        <li>Étape 3 : placer A' de l'autre côté de (d), sur la perpendiculaire, avec HA' = 2,5 cm.</li>
      </ul>
      <p>Au compas : on pique sur deux points M et N de (d), on prend les écartements MA puis NA, et on trace deux arcs de l'autre côté ; ils se coupent en A'.</p>
      <h4>Propriétés de la symétrie axiale</h4>
      <p>La symétrie axiale fonctionne comme un <strong>pliage</strong> le long de l'axe. Elle conserve :</p>
      <ul>
        <li>les <strong>longueurs</strong> (le symétrique d'un segment est un segment de même longueur) ;</li>
        <li>les <strong>angles</strong> (mêmes mesures) ;</li>
        <li>les <strong>aires</strong> et les périmètres ;</li>
        <li>l'<strong>alignement</strong> (le symétrique d'une droite est une droite).</li>
      </ul>
      <p>Le symétrique d'un cercle est un cercle de <strong>même rayon</strong>, dont le centre est le symétrique du centre.</p>
      <h4>Axes de symétrie d'une figure</h4>
      <p>Une droite est un axe de symétrie d'une figure si, en pliant le long de cette droite, les deux parties se superposent exactement.</p>
      <table><tr><th>Figure</th><th>Nombre d'axes</th></tr>
      <tr><td>triangle isocèle</td><td>1</td></tr>
      <tr><td>triangle équilatéral</td><td>3</td></tr>
      <tr><td>rectangle</td><td>2 (les médiatrices des côtés)</td></tr>
      <tr><td>losange</td><td>2 (les diagonales)</td></tr>
      <tr><td>carré</td><td>4</td></tr>
      <tr><td>cercle</td><td>une infinité (toutes les droites qui passent par le centre)</td></tr>
      <tr><td>segment</td><td>2 (sa médiatrice et la droite qui le porte)</td></tr></table>
      <p>Piège : les diagonales d'un rectangle ne sont <strong>pas</strong> des axes de symétrie.</p>
      <h4>Les solides</h4>
      <ul>
        <li><strong>Cube</strong> : 6 faces carrées, 12 arêtes, 8 sommets.</li>
        <li><strong>Pavé droit</strong> : 6 faces rectangulaires, 12 arêtes, 8 sommets.</li>
        <li><strong>Prisme droit</strong> : deux bases identiques (triangles par exemple) et des faces latérales rectangulaires.</li>
        <li><strong>Pyramide</strong> : une base polygonale et des faces triangulaires qui se rejoignent au sommet.</li>
        <li><strong>Cylindre</strong>, <strong>cône</strong>, <strong>boule</strong> : solides avec des surfaces courbes ; on dit « boule » pour le solide et « sphère » pour sa surface.</li>
      </ul>
      <h4>Représenter un solide</h4>
      <p>Un <strong>patron</strong> est une figure plane qui, une fois pliée, forme le solide. Un patron de cube contient 6 carrés ; il en existe 11 différents. Une croix de 6 carrés est un patron de cube, mais 6 carrés en ligne ne le sont pas.</p>
      <p>On sait aussi associer un assemblage de cubes à ses vues (de face, de dessus, de côté).</p>
    `},
    {id: "donnees-probas", title: "Données, probabilités et algorithmique", content: `
      <h4>Organiser des données</h4>
      <p>Pour une enquête (par exemple « Quel est ton sport préféré ? »), on <strong>recueille</strong> les réponses, puis on les range dans un <strong>tableau</strong> avec les effectifs (le nombre de fois où chaque réponse apparaît).</p>
      <table><tr><th>Sport</th><th>Foot</th><th>Danse</th><th>Natation</th><th>Basket</th><th>Total</th></tr>
      <tr><th>Effectif</th><td>9</td><td>6</td><td>7</td><td>3</td><td>25</td></tr></table>
      <ul>
        <li><strong>Filtrer</strong> des données, c'est ne garder que celles qui vérifient un critère (ex. : les élèves qui préfèrent un sport collectif : 9 + 3 = 12).</li>
        <li>On sait lire un <strong>diagramme en barres</strong> (la hauteur de chaque barre donne l'effectif), un <strong>diagramme circulaire</strong> (la part du disque) et une <strong>courbe</strong> (l'évolution d'une grandeur, par exemple la température heure par heure).</li>
        <li>Pour lire un graphique : regarder le titre, ce qui est sur chaque axe et les <strong>unités</strong>, la graduation.</li>
      </ul>
      <h4>Le vocabulaire des probabilités</h4>
      <ul>
        <li>Une <strong>expérience aléatoire</strong> a plusieurs résultats possibles (les <strong>issues</strong>) et on ne peut pas savoir à l'avance lequel sortira : lancer un dé, tirer une carte.</li>
        <li>Un <strong>événement</strong> est réalisé par une ou plusieurs issues : « obtenir un nombre pair » est réalisé par 2, 4, 6.</li>
        <li>Événement <strong>impossible</strong> : probabilité 0. Événement <strong>certain</strong> : probabilité 1.</li>
        <li>Une probabilité est toujours un nombre <strong>entre 0 et 1</strong>. On peut l'écrire en fraction, en décimal ou en pourcentage : 1/2 = 0,5 = 50 %.</li>
      </ul>
      <h4>Calculer une probabilité</h4>
      <p>Quand toutes les issues ont la même chance (on dit qu'elles sont <strong>équiprobables</strong>) :</p>
      <p><strong>probabilité = nombre d'issues favorables ÷ nombre total d'issues</strong>. « 3 chances sur 8 » s'écrit 3/8.</p>
      <p><strong>Exemple résolu</strong> : un sac contient 5 boules rouges, 3 bleues et 2 vertes. On tire une boule au hasard. Probabilité qu'elle soit bleue ?</p>
      <ul>
        <li>Étape 1 : nombre total de boules : 5 + 3 + 2 = 10.</li>
        <li>Étape 2 : issues favorables (boule bleue) : 3.</li>
        <li>Étape 3 : probabilité = <strong>3/10</strong> = 0,3 = 30 %.</li>
        <li>Probabilité de ne pas tirer une bleue : 7/10.</li>
      </ul>
      <h4>Expérience répétée</h4>
      <p>Si on lance une pièce 10 fois, on n'obtient pas forcément 5 « pile ». Mais si on répète l'expérience un très grand nombre de fois, la <strong>fréquence</strong> observée se rapproche de la probabilité calculée (ici 1/2).</p>
      <p><strong>Exemple</strong> : sur 200 lancers d'un dé, le 6 sort 31 fois. Fréquence : 31/200 = 0,155, proche de la probabilité 1/6 ≈ 0,167.</p>
      <p>Piège : avoir obtenu 3 fois « face » de suite ne rend pas « pile » plus probable au lancer suivant.</p>
      <h4>Algorithmique : instructions, séquences, boucles</h4>
      <p>Un <strong>algorithme</strong> est une suite d'<strong>instructions</strong> précises, dans un ordre donné (une <strong>séquence</strong>), pour accomplir une tâche. Si on change l'ordre, le résultat change. Déplacements <strong>absolus</strong> : « aller au nord » ; déplacements <strong>relatifs</strong> : « avancer, tourner à gauche ».</p>
      <p>Quand une même suite d'instructions revient plusieurs fois, on utilise une <strong>boucle</strong> « répéter », par exemple dans un logiciel de programmation par blocs comme <strong>Scratch</strong>.</p>
      <p><strong>Exemple résolu</strong> : quelle figure trace « répéter 4 fois : avancer de 50 ; tourner de 90° » ?</p>
      <ul>
        <li>Étape 1 : à chaque tour, le lutin trace un segment de 50 pas puis tourne d'un angle droit.</li>
        <li>Étape 2 : après 4 tours, il a tracé 4 segments égaux avec 4 angles droits et revient au départ.</li>
        <li>Étape 3 : c'est un <strong>carré</strong> de côté 50 pas.</li>
      </ul>
      <p>Pour un triangle équilatéral : répéter 3 fois (avancer de 50 ; tourner de 120°). Piège : on tourne de 120° et non de 60°. Pour trouver une erreur, on <strong>exécute le programme à la main</strong>, pas à pas, en notant la position et la direction.</p>
    `}
  ],
  periods: [
    {"id":"p1","label":"Chapitre 1 : Entiers et décimaux","dates":"Sep","themeIds":["entiers-decimaux"]},
    {"id":"p2","label":"Chapitre 2 : Droites, cercles, médiatrice","dates":"Sep–Oct","themeIds":["geometrie-bases"]},
    {"id":"p3","label":"Chapitre 3 : Calculer avec les décimaux","dates":"Oct–Nov","themeIds":["operations"]},
    {"id":"p4","label":"Chapitre 4 : Angles et triangles","dates":"Nov–Déc","themeIds":["angles-triangles"]},
    {"id":"p5","label":"Chapitre 5 : Les fractions","dates":"Déc–Jan","themeIds":["fractions-sens"]},
    {"id":"p6","label":"Chapitre 6 : Longueurs et périmètres","dates":"Jan","themeIds":["longueurs-perimetres"]},
    {"id":"p7","label":"Chapitre 7 : Calcul fractionnaire et problèmes","dates":"Fév","themeIds":["fractions-calcul","pre-algebre"]},
    {"id":"p8","label":"Chapitre 8 : Proportionnalité","dates":"Mars","themeIds":["proportionnalite"]},
    {"id":"p9","label":"Chapitre 9 : Symétrie et solides","dates":"Mars–Avr","themeIds":["symetrie-solides"]},
    {"id":"p10","label":"Chapitre 10 : Aires, volumes, durées","dates":"Avr–Mai","themeIds":["aires-volumes-durees"]},
    {"id":"p11","label":"Chapitre 11 : Données, probabilités, algorithmique","dates":"Mai–Juin","themeIds":["donnees-probas"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["entiers-decimaux","operations","fractions-sens","fractions-calcul","pre-algebre","proportionnalite","longueurs-perimetres","aires-volumes-durees","geometrie-bases","angles-triangles","symetrie-solides","donnees-probas"]}
  ]
};
