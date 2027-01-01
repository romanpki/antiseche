// Mathématiques CM2 (programme : BO n°16 du 17 avril 2025)
COURS["maths"] = {
  label: "Mathématiques CM2",
  shortLabel: "Maths",
  icon: "🔢",
  level: "CM2",
  color: "maths",
  cardClass: "maths",
  themeClass: "maths-theme",
  badgeClass: "badge-cm2-m",
  desc: "Nombres · Calcul et problèmes · Mesures · Géométrie · Données et probabilités",
  themes: [
    {id: "grands-nombres", title: "Nombres entiers jusqu'à 999 999 999", content: `
<p>En début d'année, tu revois les nombres jusqu'à 999 999. Ensuite, tu découvres trois nouveaux rangs : les millions, les dizaines de millions et les centaines de millions.</p>
<h4>Classes et rangs</h4>
<p>On écrit tous les nombres avec dix <strong>chiffres</strong>, de 0 à 9. Les rangs sont regroupés par trois dans des <strong>classes</strong>.</p>
<table><tr><th colspan="3">Millions</th><th colspan="3">Mille</th><th colspan="3">Unités simples</th></tr>
<tr><td>centaines</td><td>dizaines</td><td>unités</td><td>centaines</td><td>dizaines</td><td>unités</td><td>centaines</td><td>dizaines</td><td>unités</td></tr>
<tr><td></td><td>5</td><td>2</td><td>0</td><td>4</td><td>7</td><td>3</td><td>0</td><td>6</td></tr></table>
<p>Ce nombre s'écrit <strong>52 047 306</strong>. On laisse une espace entre les classes. On lit classe par classe : cinquante-deux <strong>millions</strong> quarante-sept <strong>mille</strong> trois cent six.</p>
<h4>Les liens entre les unités</h4>
<p>Chaque unité vaut <strong>10 fois</strong> celle qui est juste à sa droite.</p>
<ul><li>1 millier = 10 centaines = 1 000 unités.</li>
<li>1 centaine de mille = 10 dizaines de mille = 100 000.</li>
<li>1 million = 10 centaines de mille = 1 000 milliers = 1 000 000.</li>
<li>1 dizaine de millions = 10 millions. 1 centaine de millions = 100 millions.</li></ul>
<h4>Chiffre ou nombre ?</h4>
<p>Dans 845 210, le <strong>chiffre</strong> des milliers est 5. Mais le <strong>nombre</strong> de milliers est 845, car 845 210 = 845 × 1 000 + 210.</p>
<div class="exemple">On range 7 456 300 vis dans des boîtes de 100, puis les boîtes dans des cartons de 100. Combien de cartons sont pleins ?<br>Un carton contient 100 × 100 = 10 000 vis. Je cherche donc le nombre de dizaines de mille.<br>7 456 300 = (745 × 10 000) + 6 300.<br>Il y a <strong>745 cartons pleins</strong>. Il reste 6 300 vis, soit 63 boîtes.</div>
<p>La valeur d'un chiffre dépend de son rang : dans 3 421, le 4 vaut 400. Dans 4 321 000, le 4 vaut 4 000 000.</p>
<h4>Décomposer</h4>
<div class="exemple">4 308 072 = (4 × 1 000 000) + (3 × 100 000) + (8 × 1 000) + (7 × 10) + 2<br>4 308 072 = 4 000 000 + 300 000 + 8 000 + 70 + 2</div>
<h4>Écrire en lettres</h4>
<ul><li><strong>mille</strong> est invariable : <em>trois mille</em>.</li>
<li><strong>million</strong> prend un s au pluriel : <em>deux millions</em>.</li>
<li><strong>vingt</strong> et <strong>cent</strong> prennent un s s'ils sont multipliés et terminent le nombre : <em>quatre-vingts, trois cents</em>, mais <em>quatre-vingt-deux, trois cent six</em>. Devant million, on garde le s : <em>deux cents millions</em>.</li>
<li>On peut aussi mettre des traits d'union entre tous les mots : <em>trois-cent-six</em>. Les deux écritures sont acceptées.</li></ul>
<h4>Comparer et ranger</h4>
<p>Le signe &lt; veut dire « est plus petit que », &gt; veut dire « est plus grand que ».</p>
<ul><li>1. Le nombre qui a le plus de chiffres est le plus grand : 1 200 000 &gt; 958 320.</li>
<li>2. S'ils ont autant de chiffres, je compare chiffre par chiffre en partant de la gauche : 327 450 &gt; 327 200, car 4 centaines &gt; 2 centaines.</li></ul>
<p>Ordre <strong>croissant</strong> : du plus petit au plus grand. Ordre <strong>décroissant</strong> : du plus grand au plus petit.</p>
<h4>Encadrer, intercaler, arrondir</h4>
<div class="exemple">Encadrer 14 637 au millier : 14 000 &lt; 14 637 &lt; 15 000.<br>Encadrer 7 999 à l'unité : 7 998 &lt; 7 999 &lt; 8 000.<br>Intercaler un nombre entre 52 000 et 53 000 : 52 480 convient.<br>Arrondir 14 637 au millier : il est plus près de 15 000.</div>
<h4>La demi-droite graduée</h4>
<p>Une <strong>demi-droite graduée</strong> a une origine (0) et des graduations régulières. Cherche d'abord la valeur d'un intervalle.</p>
<div class="exemple">Entre 200 000 et 300 000, il y a 10 intervalles égaux. Un intervalle vaut 100 000 ÷ 10 = 10 000. Le 4e trait après 200 000 est donc 240 000.</div>
<div class="regle">🔑 Pièges fréquents :<br>1. N'oublie pas les zéros : « trois millions quarante mille cinq » s'écrit 3 040 005.<br>2. Après la classe la plus à gauche, chaque classe a toujours trois chiffres.<br>3. Après 999 999 vient 1 000 000. Après 1 099 999 vient 1 100 000.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Lire, écrire et décomposer un nombre jusqu'à 999 999 999.</li><li>Distinguer le chiffre des milliers et le nombre de milliers.</li><li>Comparer, ranger, encadrer, intercaler.</li><li>Placer un nombre sur une demi-droite graduée.</li></ul>`},
    {id: "multiples-diviseurs", title: "Multiples et diviseurs", content: `
<h4>Les mots à savoir</h4>
<p>24 = 6 × 4. On peut dire :</p>
<ul><li>24 est un <strong>multiple</strong> de 6, et aussi un multiple de 4 ;</li>
<li>6 est un <strong>diviseur</strong> de 24, et 4 aussi ;</li>
<li>24 est <strong>divisible</strong> par 6 : la division de 24 par 6 tombe juste, le reste est 0.</li></ul>
<p>Les multiples de 7 sont les résultats de la table de 7, prolongée sans fin : 0, 7, 14, 21, 28… Un nombre a une infinité de multiples, mais un nombre limité de diviseurs (sauf 0).</p>
<h4>Les critères de divisibilité</h4>
<table><tr><th>Divisible par</th><th>Quand ?</th><th>Exemples</th></tr>
<tr><td>2</td><td>le chiffre des unités est 0, 2, 4, 6 ou 8 (nombre pair)</td><td>138, 5 470</td></tr>
<tr><td>5</td><td>le chiffre des unités est 0 ou 5</td><td>85, 1 230</td></tr>
<tr><td>10</td><td>le chiffre des unités est 0</td><td>90, 4 700</td></tr></table>
<p>Un nombre divisible par 10 est aussi divisible par 2 et par 5.</p>
<h4>Savoir si un nombre est multiple d'un autre</h4>
<div class="exemple">84 est-il un multiple de 7 ?<br>84 = 70 + 14 = (10 × 7) + (2 × 7) = 12 × 7. Oui.<br>50 est-il un multiple de 8 ?<br>6 × 8 = 48 et 7 × 8 = 56. 50 est entre les deux. Non.</div>
<h4>Trouver tous les diviseurs d'un nombre</h4>
<p>On cherche toutes les multiplications qui donnent ce nombre, dans l'ordre, en commençant par 1. On s'arrête quand les facteurs se répètent.</p>
<div class="exemple">Diviseurs de 30 :<br>1 × 30 ; 2 × 15 ; 3 × 10 ; (4 : non) ; 5 × 6 ; ensuite 6 × 5, déjà trouvé : j'arrête.<br>Les diviseurs de 30 sont <strong>1, 2, 3, 5, 6, 10, 15 et 30</strong>.</div>
<p>Pour un nombre plus grand : 72 = 1 × 72 = 2 × 36 = 3 × 24 = 4 × 18 = 6 × 12 = 8 × 9. Les diviseurs de 72 sont donc 1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36 et 72.</p>
<h4>Diviseurs communs à deux nombres</h4>
<p>Un <strong>diviseur commun</strong> divise les deux nombres.</p>
<div class="exemple">Diviseurs de 12 : <strong>1, 2, 3</strong>, 4, <strong>6</strong>, 12.<br>Diviseurs de 18 : <strong>1, 2, 3, 6</strong>, 9, 18.<br>Diviseurs communs à 12 et 18 : 1, 2, 3 et 6.</div>
<p>À quoi cela sert ? Avec 12 pommes et 18 poires, on peut faire 1, 2, 3 ou 6 paniers identiques sans reste. Avec 6 paniers : 2 pommes et 3 poires dans chacun.</p>
<h4>Multiples communs à deux nombres</h4>
<p>Un <strong>multiple commun</strong> est dans les deux tables.</p>
<div class="exemple">Multiples de 4 : 4, 8, <strong>12</strong>, 16, 20, <strong>24</strong>, 28, 32, <strong>36</strong>…<br>Multiples de 6 : 6, <strong>12</strong>, 18, <strong>24</strong>, 30, <strong>36</strong>…<br>Multiples communs (sauf 0) : 12, 24, 36…</div>
<p>Problème : un phare s'allume toutes les 4 secondes, un autre toutes les 6 secondes. Ils s'allument ensemble maintenant. Ils s'allumeront de nouveau ensemble dans <strong>12 secondes</strong>.</p>
<div class="regle">🔑 Pièges fréquents :<br>1. Ne confonds pas : un diviseur est plus petit ou égal au nombre ; un multiple (sauf 0) est plus grand ou égal.<br>2. N'oublie pas 1 et le nombre lui-même dans la liste des diviseurs.<br>3. Un nombre qui finit par 3, 6 ou 9 n'est pas forcément un multiple de 3 : 13, 16 et 19 n'en sont pas.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Dire si un nombre est multiple ou diviseur d'un autre (jusqu'à 10).</li><li>Trouver des diviseurs d'un nombre jusqu'à 100, et tous les diviseurs d'un nombre jusqu'à 30.</li><li>Trouver les diviseurs communs et des multiples communs à deux petits nombres.</li></ul>`},
    {id: "fractions-sens", title: "Comprendre les fractions", content: `
<h4>Lire une fraction</h4>
<p>Dans 5/8, le nombre du bas, le <strong>dénominateur</strong>, dit en combien de parts égales on partage l'unité. Le nombre du haut, le <strong>numérateur</strong>, dit combien de parts on prend.</p>
<p>En CM2, les dénominateurs vont jusqu'à 60, et on utilise aussi 100 et 1 000 pour les fractions décimales.</p>
<p>5/8 se lit « cinq huitièmes ». C'est 5 fois 1/8. On dit un demi (1/2), un tiers (1/3), un quart (1/4), un cinquième (1/5).</p>
<h4>Plusieurs façons de voir 3/4</h4>
<ul><li><strong>Une partie d'un tout</strong> : je partage une tarte en 4 parts égales et j'en prends 3.</li>
<li><strong>Une mesure</strong> : une bande mesure trois quarts de l'unité de longueur.</li>
<li><strong>Un point</strong> sur une demi-droite graduée, entre 0 et 1.</li>
<li><strong>Un opérateur</strong> : prendre les 3/4 de 100 m.</li></ul>
<h4>Comparer une fraction à 1</h4>
<ul><li>Numérateur plus petit que le dénominateur : fraction plus petite que 1. Exemple : 3/4.</li>
<li>Numérateur égal au dénominateur : la fraction vaut 1. Exemple : 4/4 = 1.</li>
<li>Numérateur plus grand que le dénominateur : fraction plus grande que 1. Exemple : 7/4.</li></ul>
<h4>Décomposer une fraction plus grande que 1</h4>
<p>On cherche combien d'unités entières elle contient.</p>
<div class="exemple">17/5 : une unité, c'est 5/5. Dans 17, il y a 3 fois 5, et il reste 2.<br>17/5 = 15/5 + 2/5 = <strong>3 + 2/5</strong></div>
<h4>Faire le chemin inverse</h4>
<div class="exemple">4 + 3/7 : 4 unités, c'est 4 × 7 = 28 septièmes.<br>4 + 3/7 = 28/7 + 3/7 = <strong>31/7</strong></div>
<h4>Encadrer entre deux entiers qui se suivent</h4>
<div class="exemple">23/6 : 23 = 3 × 6 + 5, donc 23/6 = 3 + 5/6.<br>23/6 est plus grand que 3 et plus petit que 4 : <strong>3 &lt; 23/6 &lt; 4</strong></div>
<h4>Placer une fraction sur une demi-droite graduée</h4>
<ul><li>1. Je regarde le dénominateur : il dit en combien de parts partager chaque unité.</li>
<li>2. J'écris la fraction avec un entier et une fraction plus petite que 1.</li>
<li>3. Je pars de l'entier et je compte les parts.</li></ul>
<div class="exemple">9/4 = 2 + 1/4. Chaque unité est partagée en 4. Je me place sur 2, puis j'avance d'une part. 9/4 est entre 2 et 3.</div>
<p>Pour repérer un point par une fraction, je fais l'inverse : je compte le nombre de parts dans une unité, puis le nombre de parts depuis 0.</p>
<h4>Des fractions égales</h4>
<p>Deux fractions différentes peuvent désigner le même nombre. Si on coupe chaque part en 2, il y a deux fois plus de parts, mais elles sont deux fois plus petites.</p>
<div class="exemple">1/2 = 2/4 = 4/8 = 5/10. 1/3 = 2/6. 3/4 = 6/8. 2/5 = 4/10.</div>
<p>La règle : on ne change pas un nombre si on <strong>multiplie le numérateur et le dénominateur par le même nombre</strong> (différent de 0).</p>
<p>On peut aussi <strong>diviser</strong> le numérateur et le dénominateur par le même nombre : 12/18 = 4/6, car on a divisé par 3.</p><div class="exemple">Trouver le nombre manquant : 24/? = 8/5.<br>De 8 à 24, on multiplie par 3. Je fais pareil en bas : 5 × 3 = 15. Donc <strong>24/15 = 8/5</strong>.<br><br>Lesquelles sont égales à 3/4 : 15/20, 12/9, 30/40 ?<br>15/20 : on a multiplié par 5, oui. 30/40 : on a multiplié par 10, oui. 12/9 est plus grand que 1, non.</div>
<div class="regle">🔑 Pièges fréquents :<br>1. Les parts doivent être <strong>égales</strong>. Une figure coupée en 3 morceaux différents ne montre pas des tiers.<br>2. Plus le dénominateur est grand, plus la part est petite : 1/8 &lt; 1/4.<br>3. Sur la demi-droite, compte les <strong>intervalles</strong>, pas les traits.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Lire, écrire et représenter une fraction.</li><li>Passer de 17/5 à 3 + 2/5, et de 4 + 3/7 à 31/7.</li><li>Encadrer une fraction entre deux entiers.</li><li>Placer et repérer une fraction sur une demi-droite graduée.</li></ul>`},
    {id: "fractions-calcul", title: "Comparer et calculer avec des fractions", content: `
<h4>Comparer deux fractions</h4>
<ul><li><strong>Même dénominateur</strong> : les parts ont la même taille. La plus grande a le plus grand numérateur. 3/7 &lt; 5/7.</li>
<li><strong>Même numérateur</strong> : il y a autant de parts. La plus grande a le plus petit dénominateur. 3/5 &gt; 3/8.</li>
<li><strong>Un dénominateur est multiple de l'autre</strong> : je transforme une fraction pour avoir le même dénominateur.</li>
<li><strong>Avec un repère</strong> : je compare à 1/2 ou à 1. 3/8 est plus petit que 1/2 (4/8), et 4/6 est plus grand que 1/2 (3/6). Donc 3/8 &lt; 4/6.</li></ul>
<div class="exemple">Comparer 5/6 et 2/3.<br>6 est un multiple de 3 : 2/3 = 4/6. Or 5/6 &gt; 4/6. Donc <strong>5/6 &gt; 2/3</strong>.<br><br>Comparer 7/4 et 5/6 : 7/4 &gt; 1 et 5/6 &lt; 1. Donc <strong>7/4 &gt; 5/6</strong>.</div>
<p>Parfois, aucun dénominateur n'est multiple de l'autre. Je cherche alors un <strong>multiple commun</strong> aux deux dénominateurs.</p><div class="exemple">Comparer 5/4 et 13/10.<br>20 est un multiple de 4 et de 10. 5/4 = 25/20 et 13/10 = 26/20.<br>25/20 &lt; 26/20, donc <strong>5/4 &lt; 13/10</strong>.<br><br>Comparer 9/2 et 14/3.<br>6 est un multiple de 2 et de 3. 9/2 = 27/6 et 14/3 = 28/6. Donc <strong>9/2 &lt; 14/3</strong>.</div>
<h4>Additionner et soustraire : même dénominateur</h4>
<p>On additionne ou on soustrait les <strong>numérateurs</strong>. Le dénominateur ne change pas, car c'est la taille des parts.</p>
<div class="exemple">2/7 + 3/7 = 5/7 (2 septièmes + 3 septièmes = 5 septièmes)<br>9/5 − 2/5 = 7/5<br>17/60 + 20/60 = 37/60</div>
<h4>Additionner et soustraire : dénominateurs différents</h4>
<ul><li>1. Je regarde si un dénominateur est multiple de l'autre.</li>
<li>2. J'écris les deux fractions avec le même dénominateur.</li>
<li>3. Je calcule avec les numérateurs.</li></ul>
<div class="exemple">3/4 + 1/2 : 4 = 2 × 2, donc 1/2 = 2/4.<br>3/4 + 2/4 = <strong>5/4</strong>, c'est-à-dire 1 + 1/4.<br><br>13/8 − 1/2 : 1/2 = 4/8. 13/8 − 4/8 = <strong>9/8</strong>.<br><br>2 + 1/3 : 2 = 6/3. 6/3 + 1/3 = <strong>7/3</strong>.</div>
<h4>Multiplier une fraction par un entier</h4>
<p>5 × 3/7, c'est 3/7 répété 5 fois : 3/7 + 3/7 + 3/7 + 3/7 + 3/7. On multiplie seulement le numérateur.</p>
<div class="exemple">5 × 3/7 = (5 × 3)/7 = <strong>15/7</strong><br>4 × 2/3 = <strong>8/3</strong> = 2 + 2/3</div>
<h4>Prendre une fraction d'une quantité</h4>
<p>On <strong>divise</strong> par le dénominateur pour trouver une part. On <strong>multiplie</strong> par le numérateur pour prendre plusieurs parts.</p>
<div class="exemple">Les 2/3 de 12 € : un tiers de 12 €, c'est 12 ÷ 3 = 4 €. Deux tiers : 2 × 4 = <strong>8 €</strong>.<br>Les 3/4 de 100 m : un quart, c'est 100 ÷ 4 = 25 m. Trois quarts : 3 × 25 = <strong>75 m</strong>.</div>
<h4>Un problème résolu</h4>
<div class="exemple">Un réservoir contient 60 L. On utilise 1/4 de l'eau le matin et 3/8 l'après-midi. Quelle fraction reste-t-il ? Combien de litres ?<br>Utilisé : 1/4 + 3/8 = 2/8 + 3/8 = 5/8.<br>Reste : 8/8 − 5/8 = <strong>3/8</strong>.<br>Un huitième de 60 L = 7,5 L. Trois huitièmes : 3 × 7,5 = <strong>22,5 L</strong>.</div>
<div class="regle">🔑 Pièges fréquents :<br>1. N'additionne <strong>jamais</strong> les dénominateurs : 3/4 + 1/2 n'est pas égal à 4/6. D'ailleurs 4/6 est plus petit que 3/4, c'est impossible !<br>2. Dans 5 × 3/7, ne multiplie pas le dénominateur.<br>3. Vérifie avec un ordre de grandeur : 3/4 + 1/2 doit être plus grand que 1.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Comparer deux fractions en choisissant la bonne méthode.</li><li>Additionner et soustraire deux fractions.</li><li>Multiplier une fraction par un nombre entier.</li><li>Calculer une fraction d'une quantité.</li></ul>`},
    {id: "decimaux-ecriture", title: "Fractions décimales et nombres décimaux", content: `
<h4>Dixièmes, centièmes, millièmes</h4>
<p>Une <strong>fraction décimale</strong> a pour dénominateur 10, 100 ou 1 000 (ou 10 000…).</p>
<ul><li>L'unité partagée en 10 : des <strong>dixièmes</strong>. 1 = 10/10.</li>
<li>Un dixième partagé en 10 : des <strong>centièmes</strong>. 1/10 = 10/100 et 1 = 100/100.</li>
<li>Un centième partagé en 10 : des <strong>millièmes</strong>. 1/100 = 10/1 000 et 1 = 1 000/1 000.</li></ul>
<p>Sur une règle, en prenant le mètre pour unité : 1 dm = 1/10 m, 1 cm = 1/100 m, 1 mm = 1/1 000 m.</p>
<h4>L'écriture à virgule</h4>
<p>Un <strong>nombre décimal</strong> peut s'écrire avec une virgule. À gauche : la <strong>partie entière</strong>. À droite : les dixièmes, les centièmes, les millièmes.</p>
<table><tr><th>Dizaines</th><th>Unités</th><th></th><th>Dixièmes</th><th>Centièmes</th><th>Millièmes</th></tr>
<tr><td>3</td><td>5</td><td>,</td><td>7</td><td>8</td><td>0</td></tr>
<tr><td></td><td>4</td><td>,</td><td>3</td><td>7</td><td>5</td></tr></table>
<p>4,375 se lit « quatre virgule trois cent soixante-quinze » ou « quatre unités et trois cent soixante-quinze millièmes ». La deuxième lecture aide à comprendre.</p>
<h4>Passer de la fraction à la virgule</h4>
<div class="exemple">7/10 = 0,7. 7/100 = 0,07. 7/1 000 = 0,007.<br>37/1 000 = 0,037.<br>35 + 7/10 + 8/100 = 35,78.</div>
<h4>Décomposer une fraction décimale</h4>
<div class="exemple">2 046/1 000 = 2 000/1 000 + 46/1 000 = <strong>2 + 46/1 000</strong> = 2,046.<br>2 375/1 000 = <strong>2 + 3/10 + 7/100 + 5/1 000</strong> = 2,375.<br>3 407/1 000 = <strong>3 + 4/10 + 7/1 000</strong> = 3,407. Il n'y a pas de centième seul : on écrit 0 au rang des centièmes.</div>
<h4>De la virgule à la fraction</h4>
<p>Je regarde le rang du dernier chiffre. C'est lui qui donne le dénominateur.</p>
<div class="exemple">5,2 : dernier chiffre aux dixièmes. 5,2 = 52/10.<br>1,35 : dernier chiffre aux centièmes. 1,35 = 135/100.<br>0,048 : dernier chiffre aux millièmes. 0,048 = 48/1 000.</div>
<h4>La valeur d'un chiffre</h4>
<p>Dans 24,635 : 6 est le chiffre des dixièmes, 3 celui des centièmes, 5 celui des millièmes. Le 3 vaut 3/100, c'est-à-dire 0,03.</p>
<h4>Les zéros utiles et inutiles</h4>
<ul><li>À la fin de la partie décimale, un zéro ne change rien : 4,5 = 4,50 = 4,500. En effet, 5/10 = 50/100.</li>
<li>Entre la virgule et un autre chiffre, le zéro est indispensable : 4,05 est différent de 4,5.</li>
<li>Un entier est aussi un décimal : 7 = 7,0.</li></ul>
<h4>Égalités à connaître par cœur</h4>
<table><tr><th>Fraction</th><th>Décimal</th></tr>
<tr><td>1/2 = 5/10</td><td>0,5</td></tr><tr><td>1/4 = 25/100</td><td>0,25</td></tr><tr><td>3/4 = 75/100</td><td>0,75</td></tr>
<tr><td>1/5 = 2/10</td><td>0,2</td></tr><tr><td>1/10</td><td>0,1</td></tr><tr><td>1/100</td><td>0,01</td></tr><tr><td>1/1 000</td><td>0,001</td></tr></table>
<p>Pour une fraction plus grande que 1, je sors d'abord les unités : 3/2 = 1 + 1/2 = <strong>1,5</strong> ; 5/2 = 2 + 1/2 = <strong>2,5</strong> ; 7/4 = 1 + 3/4 = <strong>1,75</strong>.</p>
<div class="regle">🔑 Pièges fréquents :<br>1. Dixième n'est pas dizaine, centième n'est pas centaine.<br>2. 1/4 ne s'écrit pas 1,4 : la barre de fraction n'est pas une virgule.<br>3. 3 + 7/100 s'écrit 3,07 et non 3,7.<br>4. La virgule sépare seulement les unités et les dixièmes. Le chiffre des unités est juste à sa gauche.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Dire combien de millièmes il y a dans un centième, un dixième, une unité.</li><li>Passer d'une fraction décimale à une écriture à virgule, et inversement.</li><li>Décomposer un nombre décimal.</li><li>Donner la valeur d'un chiffre.</li></ul>`},
    {id: "decimaux-comparer", title: "Comparer et placer des décimaux", content: `
<h4>Comparer deux nombres décimaux</h4>
<ul><li>1. Je compare les <strong>parties entières</strong>. Si elles sont différentes, c'est fini : 8,2 &gt; 7,95.</li>
<li>2. Si elles sont égales, je compare les <strong>dixièmes</strong>.</li>
<li>3. S'ils sont égaux, je compare les <strong>centièmes</strong>, puis les <strong>millièmes</strong>.</li></ul>
<div class="exemple">3,09 et 3,1 : même partie entière. Dixièmes : 0 &lt; 1. Donc <strong>3,09 &lt; 3,1</strong>.<br>5,47 et 5,463 : mêmes unités, mêmes dixièmes. Centièmes : 7 &gt; 6. Donc <strong>5,47 &gt; 5,463</strong>.</div>
<p>Autre méthode : écrire autant de chiffres après la virgule. 5,47 = 5,470, et 470 millièmes &gt; 463 millièmes.</p>
<h4>Comparer des fractions décimales</h4>
<p>On les écrit avec le même dénominateur, ou avec une virgule.</p>
<div class="exemple">7/10 et 65/100 : 7/10 = 70/100. Donc <strong>7/10 &gt; 65/100</strong>.<br>123/100 et 1 231/1 000 : 1,23 et 1,231. Donc <strong>123/100 &lt; 1 231/1 000</strong>.<br>Encadrer 2 046/1 000 entre deux entiers : 2 &lt; 2 046/1 000 &lt; 3, car 2 046/1 000 = 2 + 46/1 000.<br>Intercaler entre 7/10 et 8/10 : 75/100 convient, car 70/100 &lt; 75/100 &lt; 80/100.</div>
<h4>Ranger</h4>
<div class="exemple">Ranger dans l'ordre croissant 2,5 ; 2,05 ; 2,15 ; 2,501.<br>J'écris : 2,500 ; 2,050 ; 2,150 ; 2,501.<br>Réponse : <strong>2,05 &lt; 2,15 &lt; 2,5 &lt; 2,501</strong>.<br><br>Ranger dans l'ordre décroissant 7/10 ; 65/100 ; 1 205/1 000 ; 12/10.<br>En millièmes : 700 ; 650 ; 1 205 ; 1 200.<br>Réponse : <strong>1 205/1 000 &gt; 12/10 &gt; 7/10 &gt; 65/100</strong>.</div>
<h4>Encadrer</h4>
<ul><li>À l'unité : 7 &lt; 7,68 &lt; 8.</li>
<li>Au dixième : 7,6 &lt; 7,68 &lt; 7,7.</li>
<li>Au centième : 4,12 &lt; 4,125 &lt; 4,13.</li></ul>
<h4>Intercaler</h4>
<p>Entre deux nombres décimaux différents, on peut <strong>toujours</strong> en placer un autre.</p>
<div class="exemple">Entre 3,4 et 3,5 : j'écris 3,40 et 3,50. Je peux choisir 3,41 ; 3,45 ; 3,49…<br>Entre 3,41 et 3,42 : j'écris 3,410 et 3,420. Je peux choisir 3,415.</div>
<h4>Placer sur une demi-droite graduée</h4>
<p>Entre 1 et 2, 10 intervalles égaux sont des dixièmes. Si on partage chaque dixième en 10, on obtient des centièmes, puis des millièmes.</p>
<div class="exemple">4,125 est entre 4,1 et 4,2. Plus précisément, entre 4,12 et 4,13, juste au milieu.<br>Une fraction décimale se place de la même façon : 1 231/1 000 = 1 + 231/1 000 = 1,231. Ce point est entre 1,2 et 1,3, un peu après 1,23.</div>
<h4>Partie entière et arrondi à l'unité</h4>
<p>La <strong>partie entière</strong> est le nombre d'unités complètes : celle de 7,6 est 7. L'<strong>arrondi à l'unité</strong> est le nombre entier le plus proche.</p>
<ul><li>Si le chiffre des dixièmes est 0, 1, 2, 3 ou 4 : on garde la partie entière. 12,38 s'arrondit à 12.</li>
<li>Si c'est 5, 6, 7, 8 ou 9 : on ajoute 1. 7,6 s'arrondit à 8. 19,52 s'arrondit à 20.</li></ul>
<p>Le signe <strong>≈</strong> se lit « est environ égal à » : 7,6 ≈ 8.</p>
<h4>Dans la vie</h4>
<div class="exemple">Au saut en longueur, trois essais mesurent 3,4 m, 3,38 m et 3,405 m.<br>3,400 ; 3,380 ; 3,405. Le meilleur essai est <strong>3,405 m</strong>.</div>
<div class="regle">🔑 Le grand piège : le nombre qui a le plus de chiffres n'est <strong>pas</strong> toujours le plus grand !<br>2,4 &gt; 2,378, car 4 dixièmes &gt; 3 dixièmes.<br>Ne lis pas « 378 est plus grand que 4 ». Compare rang par rang, en partant de la gauche.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Comparer et ranger des décimaux et des fractions décimales.</li><li>Encadrer un décimal et en intercaler un entre deux autres.</li><li>Placer et lire un décimal sur une demi-droite graduée.</li><li>Donner la partie entière et l'arrondi à l'unité.</li></ul>`},
    {id: "calcul-mental", title: "Calcul mental", content: `
<h4>À savoir par cœur</h4>
<ul><li>Les tables d'addition et de multiplication, dans les deux sens : 7 × 8 = 56, donc 56 ÷ 8 = 7.</li>
<li>Des produits utiles : 2 × 50 = 100 ; 4 × 25 = 100 ; 2 × 25 = 50 ; 3 × 25 = 75 ; 4 × 15 = 60.</li>
<li>La moitié des nombres impairs : 1 → 0,5 ; 3 → 1,5 ; 5 → 2,5 ; 7 → 3,5 ; 9 → 4,5 ; 11 → 5,5 ; 13 → 6,5 ; 15 → 7,5.</li>
<li>1/2 = 0,5 ; 1/4 = 0,25 ; 3/4 = 0,75 ; 1/5 = 0,2 ; 1/10 = 0,1 ; 1/100 = 0,01 ; 1/1 000 = 0,001.</li>
<li>1/4 + 1/4 = 1/2 ; 1/2 + 1/4 = 3/4 ; 1 − 1/4 = 3/4 ; 1/10 = 10/100 ; 1/100 = 10/1 000.</li></ul>
<h4>Ajouter ou soustraire 8, 9, 18, 19… 98, 99</h4>
<p>On passe par la dizaine ou la centaine juste au-dessus, puis on corrige.</p>
<div class="exemple">346 + 29 = 346 + 30 − 1 = <strong>375</strong><br>512 − 98 = 512 − 100 + 2 = <strong>414</strong><br>673 − 19 = 673 − 20 + 1 = <strong>654</strong></div>
<h4>Ajouter et soustraire avec des décimaux</h4>
<ul><li>Un entier et un décimal : la partie après la virgule ne change pas. 3,4 + 2 = 5,4. 3,7 + 8 = 11,7. 12,6 − 5 = 7,6.</li>
<li>Deux décimaux : unités avec unités, dixièmes avec dixièmes. 3,6 + 2,7 = 5 unités + 13 dixièmes = 5 + 1,3 = 6,3.</li></ul>
<p>Quand on ajoute des dixièmes, des millièmes ou des milliers, je repère d'abord le <strong>rang</strong> qui change.</p><div class="exemple">0,568 − 4/1 000 = <strong>0,564</strong> (8 millièmes − 4 millièmes)<br>0,286 + 6/1 000 : 6 + 6 = 12 millièmes, soit 1 centième et 2 millièmes. Résultat : <strong>0,292</strong>.<br>3,65 + 0,7 : 6 + 7 = 13 dixièmes, soit 1 unité et 3 dixièmes. Résultat : <strong>4,35</strong>.<br>38 640 + 5 000 : 38 milliers + 5 milliers = 43 milliers. Résultat : <strong>43 640</strong>.</div>
<h4>Multiplier et diviser par 10, 100, 1 000</h4>
<p>Quand on multiplie par 10, chaque chiffre prend une valeur 10 fois plus grande : il avance d'un rang vers la gauche. Par 100 : deux rangs. Par 1 000 : trois rangs. Pour diviser, c'est l'inverse.</p>
<table><tr><th>Nombre</th><th>× 10</th><th>× 100</th><th>÷ 10</th><th>÷ 100</th></tr>
<tr><td>4,7</td><td>47</td><td>470</td><td>0,47</td><td>0,047</td></tr>
<tr><td>36</td><td>360</td><td>3 600</td><td>3,6</td><td>0,36</td></tr></table>
<p>2,5 × 1 000 = 2 500. 48 ÷ 1 000 = 0,048.</p>
<h4>Multiplier des dizaines et des centaines</h4>
<div class="exemple">30 × 400 = 3 × 4 × 10 × 100 = 12 × 1 000 = <strong>12 000</strong><br>6 000 × 70 = 42 × 10 000 = <strong>420 000</strong></div>
<h4>Multiplier par 5 et par 50</h4>
<p>5 est la moitié de 10. 50 est la moitié de 100. On multiplie par 10 ou 100, puis on prend la moitié.</p>
<div class="exemple">4,8 × 5 : 4,8 × 10 = 48, la moitié est <strong>24</strong>.<br>3,2 × 50 : 3,2 × 100 = 320, la moitié est <strong>160</strong>.</div>
<h4>Diviser par 4 et par 8</h4>
<p>Diviser par 4, c'est prendre la moitié deux fois. Diviser par 8, c'est prendre la moitié trois fois.</p>
<div class="exemple">92 ÷ 4 : 46, puis <strong>23</strong>.<br>120 ÷ 8 : 60, 30, puis <strong>15</strong>.<br>30 ÷ 4 : 15, puis <strong>7,5</strong>.</div>
<h4>Double et moitié d'un décimal</h4>
<p>Double de 3,6 : 6 + 1,2 = 7,2. Moitié de 8,4 : 4,2. Moitié de 5,2 : 2,5 + 0,1 = 2,6.</p>
<h4>La distributivité</h4>
<p>On découpe un facteur pour calculer plus facilement.</p>
<div class="exemple">7 × 23 = (7 × 20) + (7 × 3) = 140 + 21 = <strong>161</strong><br>12 × 45 = (10 × 45) + (2 × 45) = 450 + 90 = <strong>540</strong><br>6 × 17 + 6 × 3 = 6 × (17 + 3) = 6 × 20 = <strong>120</strong></div>
<div class="regle">🔑 Pièges fréquents :<br>1. 4,75 × 10 n'est pas 4,750 : ajouter un zéro après la virgule ne change rien.<br>2. Pour soustraire 9, on enlève 10 puis on <strong>ajoute</strong> 1.<br>3. 3,6 + 2,7 n'est pas 5,13 : 13 dixièmes font 1 unité et 3 dixièmes.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Répondre vite sur les tables et les moitiés.</li><li>Choisir la procédure la plus rapide.</li><li>Expliquer ton calcul.</li></ul>`},
    {id: "operations", title: "Les quatre opérations", content: `
<h4>Estimer avant de calculer</h4>
<p>Un <strong>ordre de grandeur</strong> est un résultat approché, trouvé avec des nombres simples. Il permet de repérer une erreur.</p>
<div class="exemple">48 372 + 15 649 : environ 48 000 + 16 000 = 64 000. Le résultat exact est <strong>64 021</strong>.<br>19,8 × 4 : environ 20 × 4 = 80. Le résultat exact est <strong>79,2</strong>.</div>
<div class="exemple">2 308 − 795 : environ 2 300 − 800 = <strong>1 500</strong>.<br>47 × 2 106,5 : environ 50 × 2 000 = <strong>100 000</strong>. Le résultat est donc proche de 100 000, pas de 10 000 ni de 1 000 000.<br>41 385 ÷ 7 : je cherche un nombre proche qui est dans la table de 7. 42 000 ÷ 7 = <strong>6 000</strong>.</div>
<h4>Additionner et soustraire</h4>
<p>On aligne les unités sous les unités, donc les <strong>virgules</strong> l'une sous l'autre. On complète avec des zéros si besoin.</p>
<table><tr><th>Addition</th><th>Soustraction</th></tr>
<tr><td>13,75<br>+ 8,60<br><strong>= 22,35</strong></td><td>20,00<br>− 6,35<br><strong>= 13,65</strong></td></tr></table>
<p>Une <strong>somme</strong> est le résultat d'une addition. Une <strong>différence</strong> est le résultat d'une soustraction. On vérifie une soustraction avec une addition : 13,65 + 6,35 = 20.</p>
<h4>Multiplier</h4>
<p>Le résultat est un <strong>produit</strong>. Les nombres multipliés sont des <strong>facteurs</strong>.</p>
<div class="exemple">347 × 25 :<br>347 × 5 = 1 735<br>347 × 20 = 6 940<br>1 735 + 6 940 = <strong>8 675</strong></div>
<p>Pour multiplier un <strong>décimal par un entier</strong> : je calcule sans la virgule, puis je replace la virgule.</p>
<div class="exemple">4,37 × 6 : c'est 437 centièmes × 6 = 2 622 centièmes = <strong>26,22</strong>.<br>Contrôle : 4 × 6 = 24, le résultat est possible.<br><br>3,25 × 14 : 325 × 4 = 1 300 et 325 × 10 = 3 250. En tout, 4 550 centièmes = <strong>45,50</strong>, soit 45,5.<br>Contrôle : 3 × 14 = 42, le résultat est possible.</div>
<div class="exemple">45,6 × 307 : je calcule 456 × 307.<br>456 × 7 = 3 192 et 456 × 300 = 136 800. Il n'y a pas de dizaines dans 307 : je saute cette ligne.<br>3 192 + 136 800 = 139 992 dixièmes = <strong>13 999,2</strong>.<br>Contrôle : 45 × 300 = 13 500, le résultat est possible.</div>
<h4>Diviser avec un reste</h4>
<p>527 ÷ 4 : le <strong>dividende</strong> est 527, le <strong>diviseur</strong> est 4, le <strong>quotient</strong> est 131 et le <strong>reste</strong> est 3.</p>
<p>527 = (4 × 131) + 3. Le reste est toujours <strong>plus petit que le diviseur</strong>.</p>
<h4>La division décimale</h4>
<p>On peut continuer la division après la virgule.</p>
<ul><li>1. Je partage les centaines, les dizaines, puis les unités.</li>
<li>2. S'il reste des unités, j'écris la <strong>virgule au quotient</strong>.</li>
<li>3. Je change le reste en dixièmes (j'abaisse un zéro), puis en centièmes.</li></ul>
<div class="exemple">527 ÷ 4 :<br>527 unités : quotient 131, reste 3 unités.<br>3 unités = 30 dixièmes. 30 ÷ 4 : 7 dixièmes, reste 2 dixièmes.<br>2 dixièmes = 20 centièmes. 20 ÷ 4 : 5 centièmes, reste 0.<br>527 ÷ 4 = <strong>131,75</strong></div>
<p>Si le <strong>dividende est décimal</strong>, j'écris la virgule au quotient au moment où j'abaisse le chiffre des dixièmes.</p>
<div class="exemple">17,4 ÷ 3 :<br>17 unités : quotient 5, reste 2 unités.<br>2 unités et 4 dixièmes = 24 dixièmes. 24 ÷ 3 = 8 dixièmes.<br>17,4 ÷ 3 = <strong>5,8</strong>. Vérification : 5,8 × 3 = 17,4.<br><br>2,7 ÷ 6 :<br>2 unités : 0 fois 6, j'écris 0, puis la virgule.<br>27 dixièmes : 4 dixièmes, reste 3 dixièmes.<br>30 centièmes : 5 centièmes, reste 0.<br>2,7 ÷ 6 = <strong>0,45</strong>.</div>
<p>Parfois la division ne s'arrête jamais : 10 ÷ 3 = 3,333… On donne alors un résultat approché.</p>
<h4>Les parenthèses</h4>
<p>On calcule d'abord ce qui est entre <strong>parenthèses</strong>.</p>
<div class="exemple">(3 + 2) × 4 = 5 × 4 = <strong>20</strong><br>3 + (2 × 4) = 3 + 8 = <strong>11</strong><br>(15 − 7) × (2 + 4) = 8 × 6 = <strong>48</strong><br>20 − (3 × (2 + 4)) = 20 − (3 × 6) = 20 − 18 = <strong>2</strong></div>
<p>S'il y a des parenthèses dans des parenthèses, je commence par celles de l'intérieur.</p>
<div class="regle">🔑 Pièges fréquents :<br>1. N'aligne pas les nombres par la droite mais par la virgule : 12,5 + 3,25 = 12,50 + 3,25 = 15,75.<br>2. Dans une multiplication par des dizaines, n'oublie pas le zéro de la deuxième ligne.<br>3. Dans une division, n'oublie pas d'écrire 0 au quotient quand il le faut : 824 ÷ 8 = 103, pas 13.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Estimer un résultat.</li><li>Poser les additions, soustractions et multiplications, avec des entiers et un décimal.</li><li>Poser une division avec un quotient décimal (diviseur à un chiffre).</li><li>Calculer avec des parenthèses.</li></ul>`},
    {id: "problemes", title: "Résoudre des problèmes", content: `
<h4>Les quatre étapes</h4>
<ul><li>1. <strong>Comprendre</strong> : je lis, je redis l'histoire avec mes mots, je cherche la question et les données utiles.</li>
<li>2. <strong>Modéliser</strong> : je fais un schéma et je choisis les opérations.</li>
<li>3. <strong>Calculer</strong>.</li>
<li>4. <strong>Répondre</strong> : j'écris une phrase avec l'unité et je vérifie que le résultat est possible. « 800 km entre Paris et New York ? » Impossible : il y a un océan entre les deux villes.</li></ul>
<h4>Le schéma en barres</h4>
<p>On dessine une grande barre pour le <strong>tout</strong> et des petites barres dessous pour les <strong>parties</strong>.</p>
<ul><li>Je cherche le tout, avec des parties différentes : addition.</li>
<li>Je cherche une partie : soustraction.</li>
<li>Je cherche le tout, avec des parties égales : multiplication.</li>
<li>Je cherche la valeur d'une partie égale, ou le nombre de parties : division.</li></ul>
<h4>Problèmes additifs</h4>
<div class="exemple">Un village compte 2 450 habitants. 185 personnes partent et 97 arrivent. Combien y a-t-il d'habitants maintenant ?<br>2 450 − 185 = 2 265, puis 2 265 + 97 = <strong>2 362 habitants</strong>.</div>
<h4>Problèmes de parties égales</h4>
<div class="exemple">6 cahiers identiques coûtent 13,80 €. Quel est le prix d'un cahier ?<br>13,80 ÷ 6 = <strong>2,30 €</strong>.<br><br>On range 130 œufs dans des boîtes de 6. Combien de boîtes faut-il ?<br>130 = (6 × 21) + 4. Il reste 4 œufs, il faut une boîte de plus : <strong>22 boîtes</strong>.</div>
<h4>Problèmes de comparaison</h4>
<p>« <strong>De plus</strong> » ou « <strong>de moins</strong> » : on ajoute ou on enlève. « <strong>Fois plus</strong> » ou « <strong>fois moins</strong> » : on multiplie ou on divise.</p>
<div class="exemple">Une corde rouge mesure 4,5 m. Une corde bleue est 3 fois plus longue.<br>Corde bleue : 3 × 4,5 = <strong>13,5 m</strong>.<br><br>Un chêne mesure 24 m. Il est 4 fois plus haut qu'un pommier.<br>Le pommier est 4 fois moins haut : 24 ÷ 4 = <strong>6 m</strong>.<br>Dessin : une barre pour le pommier, quatre barres égales pour le chêne.</div>
<h4>Connaître le total et la comparaison</h4>
<div class="exemple">Deux sacs contiennent 60 billes. Le grand en contient 4 fois plus que le petit. Combien dans chacun ?<br>Petit sac : 1 part. Grand sac : 4 parts. En tout : 5 parts.<br>Une part : 60 ÷ 5 = 12. Petit sac : <strong>12 billes</strong>. Grand sac : 4 × 12 = <strong>48 billes</strong>.</div>
<p>Avec « <strong>de plus</strong> », la méthode change : j'enlève d'abord l'écart pour obtenir deux barres égales.</p><div class="exemple">Deux classes ont récolté 52,60 € en tout. Le CM2 a récolté 6,40 € de plus que le CM1. Combien a récolté chaque classe ?<br>Sans l'écart : 52,60 − 6,40 = 46,20 €. Une barre : 46,20 ÷ 2 = 23,10 €.<br>CM1 : <strong>23,10 €</strong>. CM2 : 23,10 + 6,40 = <strong>29,50 €</strong>. Vérification : 23,10 + 29,50 = 52,60.</div><h4>Remonter une histoire</h4><div class="exemple">Inès reçoit 30 €, puis dépense 12,50 €. Il lui reste 41,20 €. Combien avait-elle au début ?<br>Je pars de la fin et je fais les opérations inverses.<br>Avant la dépense : 41,20 + 12,50 = 53,70 €. Avant le cadeau : 53,70 − 30 = <strong>23,70 €</strong>.</div>
<h4>Problèmes à plusieurs étapes</h4>
<div class="exemple">Un club achète 4 ballons à 17,50 € et 3 filets identiques. Il paie 115 €. Quel est le prix d'un filet ?<br>Étape 1, les ballons : 4 × 17,50 = 70 €.<br>Étape 2, les filets : 115 − 70 = 45 €.<br>Étape 3, un filet : 45 ÷ 3 = <strong>15 €</strong>.</div>
<p>Si tu es bloqué, pose-toi la question cachée : « De quoi ai-je besoin avant de répondre ? »</p>
<div class="regle">🔑 Pièges fréquents :<br>1. Un mot ne suffit pas à choisir l'opération. « Il a 12 billes, c'est 3 de <strong>plus</strong> que sa sœur » : sa sœur en a 12 − 3 = 9.<br>2. Certaines données ne servent à rien.<br>3. Avec un reste, réfléchis : faut-il ajouter une boîte ou arrêter là ?<br>4. Un prix de cahier à 230 € est impossible : vérifie toujours.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Reformuler un problème et le représenter par un schéma.</li><li>Distinguer « de plus » et « fois plus ».</li><li>Trouver les étapes d'un problème.</li><li>Écrire une réponse avec l'unité.</li></ul>`},
    {id: "denombrement", title: "Dénombrement et optimisation", content: `
<h4>Dénombrer, c'est compter toutes les possibilités</h4>
<p>Dans un <strong>problème de dénombrement</strong>, on cherche combien il y a de façons de faire quelque chose. Il faut trouver <strong>toutes</strong> les possibilités, sans en oublier et sans en compter une deux fois. Le secret : être bien organisé.</p>
<h4>Outil 1 : la liste ordonnée</h4>
<div class="exemple">Combien de nombres à deux chiffres peut-on écrire avec les chiffres 1, 2 et 3, si on a le droit de répéter un chiffre ?<br>Ils commencent par 1 : 11, 12, 13. Par 2 : 21, 22, 23. Par 3 : 31, 32, 33.<br>Il y en a 3 × 3 = <strong>9</strong>.</div>
<h4>Outil 2 : le tableau à double entrée</h4>
<p>On choisit un tee-shirt (blanc, bleu ou vert) et un short (noir ou gris).</p>
<table><tr><th></th><th>short noir</th><th>short gris</th></tr>
<tr><td>blanc</td><td>blanc, noir</td><td>blanc, gris</td></tr>
<tr><td>bleu</td><td>bleu, noir</td><td>bleu, gris</td></tr>
<tr><td>vert</td><td>vert, noir</td><td>vert, gris</td></tr></table>
<p>Il y a 3 lignes et 2 colonnes : 3 × 2 = <strong>6 tenues</strong>.</p>
<h4>Outil 3 : l'arbre</h4>
<p>L'arbre est pratique quand il y a plusieurs choix à la suite. Chaque choix fait partir de nouvelles branches.</p>
<div class="exemple">Un menu propose 2 entrées, 3 plats et 2 desserts.<br>De chaque entrée partent 3 branches (les plats) : 2 × 3 = 6.<br>De chaque plat partent 2 branches (les desserts) : 6 × 2 = <strong>12 menus</strong>.</div>
<h4>Quand l'ordre ne compte pas</h4>
<div class="exemple">4 équipes A, B, C et D se rencontrent toutes une fois. Combien de matchs ?<br>A contre B, C, D : 3 matchs. B contre C, D : 2 matchs. C contre D : 1 match.<br>3 + 2 + 1 = <strong>6 matchs</strong>. On ne compte pas « B contre A » : c'est le même match que « A contre B ».</div>
<h4>Optimiser, c'est chercher la meilleure solution</h4>
<p>Dans un <strong>problème d'optimisation</strong>, on cherche le plus grand, le plus petit, le moins cher ou le plus court. On essaie plusieurs solutions, avec ordre, puis on compare.</p>
<div class="exemple">On achète exactement 20 stylos. Un paquet de 8 coûte 10 €, un paquet de 4 coûte 6 €.<br>0 paquet de 8 et 5 paquets de 4 : 5 × 6 = 30 €.<br>1 paquet de 8 et 3 paquets de 4 : 10 + 18 = 28 €.<br>2 paquets de 8 et 1 paquet de 4 : 20 + 6 = <strong>26 €</strong>.<br>La solution la moins chère est 2 paquets de 8 et 1 paquet de 4.</div>
<p>Parfois, on demande <strong>toutes</strong> les solutions. J'essaie tous les cas dans l'ordre et je m'arrête quand le nombre devient trop grand.</p><div class="exemple">On range 50 œufs dans des boîtes de 8 et des boîtes de 6, toutes pleines. Quelles sont les solutions ?<br>0 boîte de 8 : il reste 50, pas un multiple de 6. 1 boîte : il reste 42 = 7 × 6, oui.<br>2 boîtes : il reste 34, non. 3 boîtes : il reste 26, non.<br>4 boîtes : il reste 18 = 3 × 6, oui. 5 boîtes : il reste 10, non. 6 boîtes : il reste 2, non. 7 boîtes : 56, c'est trop.<br>Il y a <strong>2 solutions</strong> : 1 boîte de 8 et 7 de 6, ou 4 boîtes de 8 et 3 de 6.</div>
<div class="exemple">Avec 20 m de grillage, on fait un enclos rectangulaire dont les côtés mesurent un nombre entier de mètres. Lequel a la plus grande aire ?<br>Longueur + largeur = 10 m.<br>9 et 1 : 9 m². 8 et 2 : 16 m². 7 et 3 : 21 m². 6 et 4 : 24 m². 5 et 5 : <strong>25 m²</strong>.<br>Le meilleur enclos est un carré de 5 m de côté.</div>
<p>Quand il faut <strong>plusieurs matériaux</strong>, je calcule ce que permet chacun. Celui qui manque en premier décide.</p><div class="exemple">Pour un nichoir, il faut un morceau de planche de 80 cm, 8 vis et 2 charnières. On a 5 planches de 2 m, 70 vis et 18 charnières. Combien de nichoirs au plus ?<br>Planches : dans 200 cm, on coupe 2 morceaux de 80 cm (il reste 40 cm inutiles). 5 × 2 = 10 nichoirs.<br>Vis : 70 = (8 × 8) + 6, donc 8 nichoirs.<br>Charnières : 18 ÷ 2 = 9 nichoirs.<br>On peut fabriquer <strong>8 nichoirs</strong> : ce sont les vis qui manquent en premier.</div>
<h4>Essayer, organiser, vérifier</h4>
<ul><li>1. Je commence par un exemple, pour bien comprendre.</li>
<li>2. Je choisis un outil : liste, tableau ou arbre.</li>
<li>3. Je suis un ordre et je ne saute aucune étape.</li>
<li>4. Je vérifie que j'ai tout trouvé et qu'il n'y a pas de double.</li></ul>
<div class="regle">🔑 Pièges fréquents :<br>1. Écrire des possibilités au hasard : on en oublie presque toujours.<br>2. Additionner au lieu de multiplier : 3 tee-shirts et 2 shorts font 6 tenues, pas 5.<br>3. Choisir la première solution trouvée sans comparer avec les autres.<br>4. Oublier une règle de l'énoncé, par exemple « exactement 20 » ou « sans répéter un chiffre ».</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Trouver toutes les possibilités avec une liste, un tableau ou un arbre.</li><li>Utiliser la multiplication pour compter.</li><li>Comparer plusieurs solutions et choisir la meilleure en l'expliquant.</li></ul>`},
    {id: "problemes-algorithmes", title: "Problèmes d'algorithmes", content: `
<h4>Qu'est-ce qu'un algorithme ?</h4>
<p>Un <strong>algorithme</strong> est une suite d'étapes précises, à suivre dans l'ordre, qui permet d'arriver à coup sûr au résultat. Une recette ressemble à un algorithme. Tu en connais déjà : poser une addition, poser une division.</p>
<p>Dans ces problèmes, on ne cherche pas seulement une réponse. On cherche une <strong>méthode</strong> que l'on peut expliquer, et qui marcherait encore avec d'autres nombres.</p>
<h4>Trouver le chemin le plus court</h4>
<p>Voici les routes entre quatre villages A, B, C et D.</p>
<table><tr><th>Route</th><th>Longueur</th></tr>
<tr><td>A à B</td><td>4 km</td></tr><tr><td>A à C</td><td>2 km</td></tr><tr><td>C à B</td><td>1 km</td></tr><tr><td>B à D</td><td>5 km</td></tr><tr><td>C à D</td><td>8 km</td></tr></table>
<div class="exemple">Quel est le plus court chemin de A à D ? Je liste tous les chemins sans repasser par un village.<br>A, B, D : 4 + 5 = 9 km.<br>A, C, D : 2 + 8 = 10 km.<br>A, C, B, D : 2 + 1 + 5 = 8 km.<br>A, B, C, D : 4 + 1 + 8 = 13 km.<br>Le plus court est <strong>A, C, B, D : 8 km</strong>.</div>
<p>Surprise : le chemin qui traverse le plus de villages peut être le plus court. Il faut calculer, pas deviner.</p>
<h4>Payer avec le moins de pièces possible</h4>
<div class="exemple">Je dois rendre 68 centimes avec des pièces de 50, 20, 10, 5, 2 et 1 centime.<br>Méthode : à chaque étape, je prends la plus grosse pièce qui ne dépasse pas ce qui reste.<br>68 : je prends 50, il reste 18. Je prends 10, il reste 8. Je prends 5, il reste 3. Je prends 2, il reste 1. Je prends 1, il reste 0.<br>Il faut <strong>5 pièces</strong>.</div>
<p>Cette méthode s'écrit en trois instructions : 1) prendre la plus grosse pièce possible ; 2) calculer le reste ; 3) recommencer jusqu'à 0.</p>
<h4>Trouver un nombre caché</h4>
<div class="exemple">Je pense à un nombre de 1 à 15. Tu proposes, je réponds « plus grand », « plus petit » ou « gagné ».<br>Méthode : proposer chaque fois le nombre du <strong>milieu</strong>.<br>Je propose 8. « Plus grand » : il reste de 9 à 15. Je propose 12. « Plus petit » : il reste 9, 10, 11. Je propose 10. « Plus grand » : c'est <strong>11</strong>.</div>
<p>Avec cette méthode, 4 propositions suffisent toujours pour un nombre de 1 à 15. Si je propose 1, puis 2, puis 3, cela peut en demander 15.</p>
<h4>Traverser une rivière</h4>
<div class="exemple">Une fermière doit faire passer un loup, une chèvre et un chou. Sa barque ne porte qu'elle et un seul des trois. Sans elle, le loup mange la chèvre, et la chèvre mange le chou.<br>1. Elle passe la chèvre. 2. Elle revient seule. 3. Elle passe le loup. 4. Elle revient <strong>avec la chèvre</strong>. 5. Elle passe le chou. 6. Elle revient seule. 7. Elle passe la chèvre.<br>Il faut <strong>7 traversées</strong>.</div>
<p>À chaque étape, je vérifie la règle sur les deux rives. Parfois, il faut revenir en arrière pour avancer.</p>
<h4>Ma façon de faire</h4>
<ul><li>1. Je note les règles à respecter.</li>
<li>2. J'essaie avec un exemple simple, un dessin ou des jetons.</li>
<li>3. J'écris les étapes numérotées.</li>
<li>4. Je teste mes étapes, puis je les fais suivre par quelqu'un d'autre.</li>
<li>5. Je cherche si on peut faire mieux, avec moins d'étapes.</li></ul>
<div class="regle">🔑 Pièges fréquents :<br>1. S'arrêter à la première solution : elle n'est pas toujours la meilleure.<br>2. Écrire une étape trop vague, comme « faire passer tout le monde ».<br>3. Oublier de vérifier une règle au milieu de la méthode.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Chercher une solution étape par étape, en respectant des règles.</li><li>Écrire une méthode claire que quelqu'un d'autre peut suivre.</li><li>Comparer deux méthodes et dire laquelle est la plus rapide ou la plus courte.</li></ul>`},
    {id: "algebre", title: "Nombres inconnus, suites et programmes", content: `
<h4>Le signe égal</h4>
<p>Le signe <strong>=</strong> veut dire que les deux côtés ont la même valeur. C'est comme une balance en équilibre. Il ne veut pas seulement dire « voici le résultat ». 6 × 8 = 50 − 2 est une égalité juste : chaque côté vaut 48.</p>
<h4>Trouver le nombre manquant</h4>
<div class="exemple">178 − ? = 6 × 8<br>Je calcule le côté connu : 6 × 8 = 48. Je cherche 178 − ? = 48. Donc ? = 178 − 48 = <strong>130</strong>.<br>Vérification : 178 − 130 = 48.</div>
<p>Pour trouver un nombre caché, on fait souvent l'<strong>opération inverse</strong> :</p>
<ul><li>? + 27 = 90 : ? = 90 − 27 = 63.</li>
<li>? × 7 = 91 : ? = 91 ÷ 7 = 13.</li>
<li>? ÷ 4 = 15 : ? = 15 × 4 = 60.</li></ul>
<p>Avec <strong>deux opérations</strong>, je cherche d'abord la valeur de la parenthèse, puis le nombre.</p><div class="exemple">(3 × ?) + 4 = 31 : la parenthèse vaut 31 − 4 = 27. Donc ? = 27 ÷ 3 = <strong>9</strong>.<br>20 = 12 + (? ÷ 6) : la parenthèse vaut 20 − 12 = 8. Donc ? = 8 × 6 = <strong>48</strong>.<br>(2 × ?) + 6 = 13 : la parenthèse vaut 7. Donc ? = 7 ÷ 2 = <strong>3,5</strong>. Le nombre cherché peut être décimal.</div>
<h4>Problèmes avec des nombres inconnus</h4>
<p>On peut dessiner chaque objet dont on ne connaît pas le prix avec un <strong>symbole</strong> ou une barre.</p>
<div class="exemple">2 paires de ciseaux et 3 stylos coûtent 20 €. 2 paires de ciseaux et 5 stylos coûtent 24 €.<br>Je compare : il y a 2 stylos de plus et 4 € de plus. Un stylo coûte 4 ÷ 2 = <strong>2 €</strong>.<br>3 stylos coûtent 6 €. Les 2 paires de ciseaux coûtent 20 − 6 = 14 €. Une paire coûte <strong>7 €</strong>.</div>
<div class="exemple">Une boîte contient 140 jetons. Il y a 3 fois plus de rouges que de jaunes, et 15 bleus de plus que de jaunes.<br>Jaunes : 1 barre. Rouges : 3 barres. Bleus : 1 barre et 15 jetons. En tout : 5 barres et 15 jetons.<br>5 barres : 140 − 15 = 125. Une barre : 125 ÷ 5 = 25.<br><strong>25 jaunes, 75 rouges, 40 bleus</strong>. Vérification : 25 + 75 + 40 = 140.</div>
<h4>Une règle qui marche toujours</h4>
<p>Un site vend des tee-shirts à 12 € l'un, avec 5 € de livraison. Le prix total est : (<strong>nombre de tee-shirts</strong> × 12) + 5. Pour 4 tee-shirts : (4 × 12) + 5 = 53 €. On peut écrire N à la place du nombre de tee-shirts.</p>
<h4>Les suites de nombres</h4>
<p>Dans une <strong>suite</strong>, chaque nombre suit une règle. Pour la trouver, regarde comment on passe d'un nombre au suivant.</p>
<ul><li>5 ; 12 ; 19 ; 26… Règle : + 7. Le suivant est 33.</li>
<li>3 ; 6 ; 12 ; 24… Règle : × 2. Le suivant est 48.</li>
<li>7 ; 15 ; 31 ; 63… Règle : × 2 puis + 1. Le suivant est 127.</li></ul>
<div class="exemple">4 ; 9 ; 14 ; 19… Quel est le 50e nombre ?<br>Du 1er au 2e, on ajoute 5 une fois. Du 1er au 3e, deux fois. Du 1er au 50e, 49 fois.<br>4 + (49 × 5) = 4 + 245 = <strong>249</strong>.</div>
<h4>Les suites de motifs</h4>
<div class="exemple">On construit une rangée de carrés avec des allumettes. Deux carrés voisins ont un côté en commun.<br>1 carré : 4 allumettes. 2 carrés : 7. 3 carrés : 10.<br>Chaque nouveau carré ajoute 3 allumettes. La première allumette est toute seule.<br>Nombre d'allumettes = 1 + (3 × nombre de carrés).<br>Pour 20 carrés : 1 + (3 × 20) = <strong>61 allumettes</strong>.</div>
<p>Cette règle évite de dessiner les 20 carrés !</p>
<div class="exemple">Autre motif, avec des petits carrés rangés en lignes :<br>étape 1 : 1 ; étape 2 : 1 + 2 + 1 = 4 ; étape 3 : 1 + 2 + 3 + 2 + 1 = 9 ; étape 4 : 16.<br>Je remarque : 4 = 2 × 2, 9 = 3 × 3, 16 = 4 × 4. Le nombre de carrés est <strong>étape × étape</strong>. À l'étape 10 : 10 × 10 = <strong>100 carrés</strong>.</div>
<h4>Les programmes de calcul</h4>
<p>Un <strong>programme de calcul</strong> est une liste d'instructions à suivre dans l'ordre.</p>
<div class="exemple">Choisir un nombre. Ajouter 2. Multiplier par 4. Retirer 3.<br>Avec 5 : 5 + 2 = 7 ; 7 × 4 = 28 ; 28 − 3 = <strong>25</strong>.<br><br>Quel nombre de départ donne 37 ? Je remonte avec les opérations inverses :<br>37 + 3 = 40 ; 40 ÷ 4 = 10 ; 10 − 2 = <strong>8</strong>.</div>
<p>Je peux aussi <strong>écrire</strong> un programme de calcul à partir d'un calcul.</p>
<div class="exemple">Calcul : (6 + 5) × 3. Programme : Choisir un nombre. Ajouter 5. Multiplier le résultat par 3. Écrire le nombre obtenu.<br>Avec 6, j'obtiens 33. Avec 10, j'obtiens 45.</div>
<p>On peut coder un programme avec des blocs (comme dans Scratch) ou dans un <strong>tableur</strong>, pour vérifier ou pour aller loin dans une suite.</p>
<div class="regle">🔑 Pièges fréquents :<br>1. N'écris pas « 5 + 2 = 7 × 4 = 28 » : c'est faux, car 5 + 2 n'est pas égal à 28. Écris un calcul par ligne.<br>2. Vérifie une règle sur <strong>tous</strong> les nombres de la suite : 2 ; 4 ; 8 ne fait pas + 2 à chaque fois.<br>3. Dans un motif, multiplier l'étape par deux ne double pas toujours le nombre d'éléments : 2 carrés demandent 7 allumettes, mais 4 carrés en demandent 13.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Compléter une égalité à trous.</li><li>Résoudre un problème avec un ou deux nombres inconnus.</li><li>Trouver la règle d'une suite et la continuer.</li><li>Calculer le nombre d'éléments d'un motif à une étape éloignée.</li><li>Exécuter et écrire un programme de calcul.</li></ul>`},
    {id: "aires", title: "Aires et périmètres", content: `
<h4>Ne pas confondre</h4>
<ul><li>Le <strong>périmètre</strong> est la longueur du tour de la figure. Il se mesure en cm, en m…</li>
<li>L'<strong>aire</strong> est la mesure de la surface, à l'intérieur. Elle se mesure en cm², en m²…</li></ul>
<p>On calcule un périmètre pour poser une clôture. On calcule une aire pour peindre un mur ou semer une pelouse.</p>
<h4>Le périmètre</h4>
<p>On additionne les longueurs de tous les côtés, avec la même unité.</p>
<div class="exemple">Triangle de côtés 5 cm, 7 cm et 4,5 cm : 5 + 7 + 4,5 = <strong>16,5 cm</strong>.<br>Carré de côté 6 cm : 4 × 6 = <strong>24 cm</strong>.<br>Rectangle de 8 cm sur 5 cm : 2 × (8 + 5) = <strong>26 cm</strong>.</div>
<h4>Comparer des aires sans calculer</h4>
<ul><li>Par <strong>superposition</strong> : je pose une figure sur l'autre.</li>
<li>Par <strong>découpage et recollement</strong> : si je découpe une figure et que je recolle tous les morceaux sans trou ni superposition, l'aire ne change pas.</li>
<li>En <strong>comptant</strong> combien de fois une même surface recouvre la figure.</li></ul>
<p>Si le bord est courbe, j'<strong>encadre</strong> l'aire. Je compte les carreaux entièrement dans la figure, puis tous ceux qu'elle touche.</p><div class="exemple">14 carreaux sont entièrement dans la tache. Elle touche 26 carreaux en tout.<br>Son aire est comprise entre <strong>14 et 26 carreaux</strong>. Deux demi-carreaux comptent pour un carreau.</div>
<h4>Les unités d'aire</h4>
<p>1 <strong>cm²</strong> est l'aire d'un carré de 1 cm de côté. 1 <strong>dm²</strong> est l'aire d'un carré de 1 dm de côté. 1 <strong>m²</strong> est l'aire d'un carré de 1 m de côté.</p>
<p>Dans un carré de 1 dm de côté, on range 10 lignes de 10 petits carrés de 1 cm² : il y en a 100.</p>
<table><tr><th>Égalité</th><th>Pourquoi ?</th></tr>
<tr><td>1 dm² = 100 cm²</td><td>10 × 10 = 100</td></tr>
<tr><td>1 m² = 100 dm²</td><td>10 × 10 = 100</td></tr>
<tr><td>1 m² = 10 000 cm²</td><td>100 × 100 = 10 000</td></tr></table>
<div class="exemple">3 m² = 3 × 100 dm² = <strong>300 dm²</strong><br>2,5 dm² = 2,5 × 100 cm² = <strong>250 cm²</strong><br>700 cm² = 700 ÷ 100 dm² = <strong>7 dm²</strong></div>
<h4>L'aire d'un rectangle et d'un carré</h4>
<p>Un rectangle de 8 cm sur 5 cm contient 5 lignes de 8 carrés de 1 cm².</p>
<ul><li>Aire du rectangle = <strong>Longueur × largeur</strong>. 8 × 5 = 40 cm².</li>
<li>Aire du carré = <strong>côté × côté</strong>. 6 × 6 = 36 cm².</li></ul>
<h4>L'aire d'une figure composée</h4>
<p>On la découpe en rectangles, ou on la complète et on enlève ce qui est en trop.</p>
<div class="exemple">Un terrain rectangulaire de 12 m sur 9 m contient un bassin carré de 3 m de côté.<br>Terrain : 12 × 9 = 108 m². Bassin : 3 × 3 = 9 m².<br>Aire du terrain sans le bassin : 108 − 9 = <strong>99 m²</strong>.<br><br>Un triangle rectangle est la moitié d'un rectangle. Si le rectangle mesure 6 cm sur 4 cm, l'aire du triangle est 24 ÷ 2 = <strong>12 cm²</strong>.</div>
<h4>Même périmètre, aires différentes</h4>
<p>Rectangle de 7 cm sur 1 cm : périmètre 16 cm, aire 7 cm². Carré de 4 cm de côté : périmètre 16 cm, aire 16 cm². Le périmètre est le même, mais pas l'aire !</p>
<div class="exemple">Une plus grande aire ne veut pas dire un plus grand périmètre.<br>Carré de 5 cm de côté : aire 25 cm², périmètre 20 cm.<br>Rectangle de 10 cm sur 2 cm : aire 20 cm², périmètre 24 cm.<br>Le carré a la plus grande aire, mais le <strong>plus petit périmètre</strong>.</div>
<div class="regle">🔑 Pièges fréquents :<br>1. 1 m² ne vaut <strong>pas</strong> 100 cm², mais 10 000 cm².<br>2. Avant de multiplier, mets les deux longueurs dans la même unité : 2 m sur 50 cm, c'est 200 cm sur 50 cm, soit 10 000 cm².<br>3. Si on double les côtés d'un carré, le périmètre double, mais l'aire est multipliée par 4.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Distinguer aire et périmètre.</li><li>Comparer des aires par découpage ou avec une unité.</li><li>Convertir des cm², dm² et m².</li><li>Calculer l'aire d'un carré, d'un rectangle et d'une figure composée.</li></ul>`},
    {id: "mesures-durees", title: "Mesures et durées", content: `
<h4>Longueurs, masses, contenances</h4>
<table><tr><th>Grandeur</th><th>Égalités à savoir</th></tr>
<tr><td>Longueur</td><td>1 km = 1 000 m ; 1 m = 10 dm = 100 cm = 1 000 mm ; 1 cm = 10 mm</td></tr>
<tr><td>Masse</td><td>1 t = 1 000 kg ; 1 kg = 1 000 g ; 1 g = 1 000 mg</td></tr>
<tr><td>Contenance</td><td>1 hL = 100 L ; 1 L = 10 dL = 100 cL = 1 000 mL</td></tr></table>
<p>Les préfixes aident : kilo = 1 000 ; déci = 1/10 ; centi = 1/100 ; milli = 1/1 000.</p>
<h4>Convertir</h4>
<p>Je pars d'une égalité connue. Vers une unité plus petite, je multiplie. Vers une unité plus grande, je divise.</p>
<div class="exemple">3,5 m : 1 m = 100 cm, donc 3,5 × 100 = <strong>350 cm</strong>.<br>2,4 kg : 2,4 × 1 000 = <strong>2 400 g</strong>.<br>75 cL : 75 ÷ 100 = <strong>0,75 L</strong>.</div>
<h4>Estimer</h4>
<p>Retiens des repères : une porte mesure environ 2 m de haut, un litre d'eau pèse environ 1 kg, un grain de riz pèse moins d'un gramme. Un long film dure environ 2 h. De Paris à Marseille, il y a environ 660 km en ligne droite. Une piscine de 25 m contient plusieurs centaines de milliers de litres d'eau. Un résultat de 15 kg pour une pomme est impossible.</p>
<h4>Lire l'heure</h4>
<p>La petite aiguille indique les heures, la grande les minutes, la trotteuse les <strong>secondes</strong>. Entre deux nombres du cadran, la grande aiguille met 5 minutes et la trotteuse 5 secondes. L'après-midi, on ajoute 12 : 4 h devient 16 h.</p>
<div class="exemple">Petite aiguille un peu après le 9, grande aiguille juste après le 4, trotteuse sur le 6 : il est <strong>9 h 20 min 30 s</strong>. Le soir, il est 21 h 20 min 30 s.</div>
<p>À 9 h 30, la petite aiguille est au milieu, entre le 9 et le 10.</p>
<p>Pour <strong>placer</strong> les aiguilles sur 2 h 35 min 10 s : la trotteuse sur le 2 (10 s), la grande aiguille juste après le 7 (35 min), la petite entre le 2 et le 3, un peu après le milieu.</p>
<h4>Les unités de durée</h4>
<ul><li>1 min = 60 s ; 1 h = 60 min = 3 600 s ; 1 jour = 24 h ; 1 semaine = 7 jours.</li>
<li>1 année = 12 mois = 365 jours, ou 366 si elle est bissextile. 1 siècle = 100 ans. 1 millénaire = 1 000 ans.</li>
<li>Un quart d'heure = 15 min. Une demi-heure = 30 min. Trois quarts d'heure = 45 min.</li></ul>
<div class="exemple">200 s : 200 = (3 × 60) + 20, donc <strong>3 min 20 s</strong>.<br>2 h 15 min = 120 + 15 = <strong>135 min</strong>.</div>
<h4>Calculer une durée</h4>
<p>J'avance par étapes, jusqu'à l'heure ronde.</p>
<div class="exemple">De 8 h 40 à 11 h 15 :<br>8 h 40 → 9 h : 20 min. 9 h → 11 h : 2 h. 11 h → 11 h 15 : 15 min.<br>Total : <strong>2 h 35 min</strong>.</div>
<div class="exemple">Avec des secondes, de 10 h 12 min 45 s à 10 h 15 min 20 s :<br>jusqu'à 10 h 13 min : 15 s. Jusqu'à 10 h 15 min : 2 min. Puis 20 s.<br>Total : <strong>2 min 35 s</strong>.</div>
<p>Pour <strong>comparer</strong> des durées, j'utilise la même unité : 2 min 35 s = 155 s, donc c'est plus long que 150 s.</p>
<h4>Ajouter des durées</h4>
<div class="exemple">Un film commence à 14 h 50 et dure 1 h 35 min.<br>14 h 50 + 1 h 35 min = 15 h 85 min. Or 85 min = 1 h 25 min.<br>Il finit à <strong>16 h 25</strong>.</div>
<h4>Trouver l'heure de départ</h4>
<div class="exemple">Un trajet de 45 min se termine à 10 h 20. Je recule de 20 min : 10 h. Puis de 25 min : <strong>9 h 35</strong>.</div>
<h4>Avec des heures, des minutes et des secondes</h4><div class="exemple">Durée de 9 h 47 min 35 s à 12 h 21 min 10 s :<br>jusqu'à 9 h 48 min : 25 s. Jusqu'à 10 h : 12 min. Jusqu'à 12 h : 2 h. Puis 21 min 10 s.<br>Total : 2 h, 12 + 21 = 33 min, 25 + 10 = 35 s, soit <strong>2 h 33 min 35 s</strong>.<br><br>Une course de 1 h 12 min 45 s finit à 11 h 05 min 20 s. Quand a-t-elle commencé ?<br>Je recule de 1 h : 10 h 05 min 20 s. De 12 min : 9 h 53 min 20 s. De 45 s : <strong>9 h 52 min 35 s</strong>.<br><br>1 h 25 min en secondes : 60 + 25 = 85 min, puis 85 × 60 = <strong>5 100 s</strong>.</div>
<div class="regle">🔑 Pièges fréquents :<br>1. Les durées ne vont pas de 100 en 100 mais de <strong>60 en 60</strong>.<br>2. 1,5 h n'est pas 1 h 50 min ni 1 h 5 min : c'est une heure et demie, soit 1 h 30 min.<br>3. Additionne toujours des mesures qui ont la même unité : 2 m + 35 cm = 2,35 m.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Choisir la bonne unité et convertir.</li><li>Lire et placer les aiguilles, avec les secondes.</li><li>Comparer des durées, calculer une durée, une heure de début ou de fin.</li><li>Résoudre un problème de durées en plusieurs étapes.</li></ul>`},
    {id: "angles", title: "Angles", content: `
<h4>Qu'est-ce qu'un angle ?</h4>
<p>Un <strong>angle</strong> est l'ouverture entre deux demi-droites qui partent du même point. Ce point est le <strong>sommet</strong> de l'angle. Les deux demi-droites sont les <strong>côtés</strong>.</p>
<h4>Nommer un angle</h4>
<p>On nomme un angle avec trois lettres, surmontées d'un chapeau. La lettre du <strong>sommet est toujours au milieu</strong>. L'angle BAC a pour sommet A et pour côtés les demi-droites qui partent de A et passent par B et par C. On peut aussi dire « l'angle CAB » : c'est le même.</p>
<h4>Droit, aigu, obtus</h4>
<p>On mesure un angle en <strong>degrés</strong> (symbole °). Un angle droit mesure <strong>90°</strong>.</p>
<table><tr><th>Angle</th><th>Description</th><th>Mesure</th></tr>
<tr><td>aigu</td><td>plus petit qu'un angle droit</td><td>moins de 90°</td></tr>
<tr><td>droit</td><td>comme le coin d'une équerre</td><td>90°</td></tr>
<tr><td>obtus</td><td>plus grand qu'un angle droit</td><td>plus de 90°</td></tr></table>
<p>Sur une figure, un angle droit se marque avec un petit carré. On le vérifie avec l'<strong>équerre</strong>.</p>
<h4>Comparer deux angles</h4>
<ul><li>À l'œil, quand la différence est grande.</li>
<li>Avec l'équerre : un angle aigu est toujours plus petit qu'un angle obtus.</li>
<li>Avec un <strong>gabarit</strong> ou du papier calque : je reproduis le premier angle, puis je le pose sur le second. Je place sommet sur sommet et côté sur côté. Le plus ouvert est le plus grand.</li></ul>
<h4>Construire la somme de deux angles</h4>
<ul><li>1. Je trace une demi-droite de sommet O.</li>
<li>2. Avec le gabarit du premier angle, je trace le deuxième côté.</li>
<li>3. Je pose le gabarit du second angle contre ce côté, avec le même sommet O, à l'extérieur du premier.</li>
<li>4. L'angle formé par les deux côtés extérieurs est la <strong>somme</strong>.</li></ul>
<p>Pour construire le <strong>double</strong> ou le <strong>triple</strong> d'un angle, je reporte deux ou trois fois le même gabarit, côte à côte. Le triple d'un angle de 30° est un angle droit, car 3 × 30 = 90.</p>
<h4>Construire la moitié d'un angle</h4>
<p>Je découpe l'angle, puis je le <strong>plie</strong> pour que ses deux côtés se superposent. Le pli passe par le sommet et partage l'angle en deux angles égaux.</p>
<h4>Calculer des mesures</h4>
<div class="exemple">La moitié d'un angle droit : 90 ÷ 2 = <strong>45°</strong>.<br>Le tiers d'un angle droit : 90 ÷ 3 = <strong>30°</strong>.<br>Les deux tiers d'un angle droit : 2 × 30 = <strong>60°</strong>.<br>Un angle droit et un angle de 45° côte à côte : 90 + 45 = <strong>135°</strong>, c'est un angle obtus.<br>On partage un angle droit en deux angles. L'un mesure 35°. L'autre mesure 90 − 35 = <strong>55°</strong>.</div>
<p>Avec les aiguilles d'une horloge : à 3 h, l'angle est droit. À 1 h, il mesure 30°, car trois angles comme lui forment un angle droit.</p>
<div class="regle">🔑 Pièges fréquents :<br>1. La <strong>longueur des côtés ne compte pas</strong>. Si je prolonge les traits, l'angle ne change pas. Seule l'ouverture compte.<br>2. Un angle droit peut être penché : vérifie avec l'équerre, pas à l'œil.<br>3. Dans le nom de l'angle, la lettre du milieu est le sommet.<br>4. Tu apprendras au collège à te servir du rapporteur. En CM2, tu utilises l'équerre, les gabarits et les pliages.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Nommer un angle, son sommet et ses côtés.</li><li>Dire si un angle est aigu, droit ou obtus.</li><li>Comparer deux angles avec un gabarit.</li><li>Construire la somme de deux angles, un multiple d'un angle et la moitié d'un angle.</li><li>Savoir qu'un angle droit mesure 90°.</li></ul>`},
    {id: "figures-planes", title: "Droites et figures planes", content: `
<h4>Le vocabulaire et les notations</h4>
<table><tr><th>Objet</th><th>Notation</th><th>Explication</th></tr>
<tr><td>droite</td><td>(AB)</td><td>passe par A et B, sans fin des deux côtés</td></tr>
<tr><td>segment</td><td>[AB]</td><td>partie de la droite entre A et B</td></tr>
<tr><td>demi-droite</td><td>[AB)</td><td>part de A, passe par B, sans fin</td></tr>
<tr><td>longueur</td><td>AB</td><td>un nombre avec une unité : AB = 5 cm</td></tr></table>
<p>Des points <strong>alignés</strong> sont sur une même droite. Le <strong>milieu</strong> d'un segment le partage en deux segments de même longueur.</p>
<p>Tu n'as pas à retenir ces notations par cœur : l'énoncé dira toujours « le segment [AB] » ou « la droite (AB) ».</p>
<h4>Perpendiculaires et parallèles</h4>
<ul><li>Deux droites <strong>perpendiculaires</strong> se coupent en formant un angle droit. On vérifie avec l'équerre.</li>
<li>Deux droites <strong>parallèles</strong> ne se coupent jamais, même si on les prolonge. Leur écart reste le même partout.</li></ul>
<p>Ces signes remplacent des mots :</p><table><tr><th>J'écris</th><th>Je lis</th></tr><tr><td>(AB) ⊥ (CD)</td><td>la droite (AB) est perpendiculaire à la droite (CD)</td></tr><tr><td>(AB) // (EF)</td><td>la droite (AB) est parallèle à la droite (EF)</td></tr><tr><td>M ∈ [AB]</td><td>le point M appartient au segment [AB]</td></tr><tr><td>N ∉ [AB]</td><td>le point N n'appartient pas au segment [AB]</td></tr></table>
<h4>Les polygones</h4>
<p>Un <strong>polygone</strong> est une figure fermée tracée avec des segments. On le nomme en suivant ses sommets dans l'ordre. Triangle : 3 côtés. Quadrilatère : 4. Pentagone : 5. Hexagone : 6. Une <strong>diagonale</strong> relie deux sommets qui ne se suivent pas.</p>
<h4>Les triangles</h4>
<ul><li><strong>Triangle rectangle</strong> : il a un angle droit.</li>
<li><strong>Triangle isocèle</strong> : il a deux côtés de même longueur et deux angles égaux.</li>
<li><strong>Triangle équilatéral</strong> : il a trois côtés de même longueur et trois angles égaux.</li></ul>
<p>Un triangle peut être à la fois rectangle et isocèle : c'est la moitié d'un carré coupé par une diagonale.</p>
<h4>Les quadrilatères</h4>
<table><tr><th>Figure</th><th>Côtés</th><th>Angles</th></tr>
<tr><td>Trapèze</td><td>deux côtés opposés parallèles, appelés bases</td><td>pas toujours d'angle droit</td></tr>
<tr><td>Trapèze rectangle</td><td>deux côtés opposés parallèles, et un côté perpendiculaire à ces deux côtés</td><td>au moins deux angles droits</td></tr>
<tr><td>Losange</td><td>4 côtés de même longueur, côtés opposés parallèles</td><td>angles opposés égaux</td></tr>
<tr><td>Rectangle</td><td>côtés opposés parallèles et de même longueur</td><td>4 angles droits</td></tr>
<tr><td>Carré</td><td>4 côtés de même longueur, côtés opposés parallèles</td><td>4 angles droits</td></tr></table>
<p>Un carré est un rectangle particulier. C'est aussi un losange particulier.</p>
<h4>Le cercle et le disque</h4>
<p>Le <strong>cercle</strong> de centre O et de rayon 3 cm est formé de tous les points situés <strong>exactement à 3 cm</strong> de O. Le <strong>disque</strong> est formé de tous les points situés à <strong>3 cm ou moins</strong> de O : c'est la surface remplie.</p>
<ul><li><strong>Rayon</strong> : segment du centre au cercle.</li>
<li><strong>Diamètre</strong> : segment qui relie deux points du cercle en passant par le centre. Il vaut 2 fois le rayon.</li></ul>
<div class="exemple">Une chèvre est attachée à un piquet par une laisse de 4 m. Elle peut brouter tout le disque de rayon 4 m. Son diamètre est 2 × 4 = 8 m.</div>
<div class="regle">🔑 Pièges fréquents :<br>1. Un carré posé sur la pointe reste un carré : ses propriétés ne changent pas quand on le tourne.<br>2. Ne te fie pas à tes yeux. Utilise la règle, l'équerre, le compas, ou les codages (petits traits pour les longueurs égales, petit carré pour l'angle droit).<br>3. Le compas s'écarte du <strong>rayon</strong>, pas du diamètre.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Reconnaître des droites parallèles et perpendiculaires.</li><li>Nommer une figure et citer ses propriétés.</li><li>Décrire un cercle et un disque avec les distances au centre.</li></ul>`},
    {id: "constructions", title: "Constructions et symétrie", content: `
<h4>À chaque instrument son rôle</h4>
<table><tr><th>Instrument</th><th>Il sert à</th></tr>
<tr><td>règle</td><td>tracer des droites, vérifier un alignement</td></tr>
<tr><td>règle graduée</td><td>mesurer une longueur</td></tr>
<tr><td>équerre</td><td>tracer et vérifier un angle droit</td></tr>
<tr><td>compas</td><td>tracer un cercle, reporter une longueur</td></tr></table>
<h4>Perpendiculaire et parallèle</h4>
<p>Pour tracer la <strong>perpendiculaire</strong> à une droite passant par un point A : je pose un côté de l'angle droit de l'équerre sur la droite, je fais glisser l'équerre jusqu'à A, je trace, puis je prolonge à la règle.</p>
<p>Pour tracer une <strong>parallèle</strong> passant par A : je trace d'abord une perpendiculaire à la droite passant par A, puis une perpendiculaire à cette nouvelle droite, en A.</p>
<h4>Construire un rectangle de 6 cm sur 4 cm</h4>
<ul><li>1. Je trace un segment [AB] de 6 cm.</li>
<li>2. En A, je trace une perpendiculaire à [AB]. Je place D à 4 cm de A.</li>
<li>3. En B, je trace une perpendiculaire du même côté. Je place C à 4 cm de B.</li>
<li>4. Je trace [DC]. Je vérifie : DC = 6 cm.</li></ul>
<h4>Construire un triangle avec le compas</h4>
<div class="exemple">Triangle de côtés AB = 6 cm, AC = 5 cm et BC = 4 cm :<br>1. Je trace [AB] de 6 cm.<br>2. J'ouvre le compas de 5 cm et je trace un arc de centre A.<br>3. J'ouvre le compas de 4 cm et je trace un arc de centre B.<br>4. Les deux arcs se coupent en C. Je trace [AC] et [BC].</div>
<p>Pour un triangle équilatéral de 5 cm, le compas garde la même ouverture : 5 cm. Pour un triangle rectangle, je commence par l'angle droit, avec l'équerre.</p>
<div class="exemple">Triangle EFG rectangle en E, avec EF = 6 cm et FG = 9 cm :<br>1. Je trace [EF] de 6 cm.<br>2. En E, je trace la perpendiculaire à [EF].<br>3. J'ouvre le compas de 9 cm et je trace un arc de centre F. Il coupe la perpendiculaire en G.<br>4. Je trace [FG].<br><br>Losange ABCD de 7 cm de côté, avec la diagonale AC = 6 cm :<br>1. Je trace [AC] de 6 cm.<br>2. Avec le compas ouvert de 7 cm, je trace un arc de centre A et un arc de centre C, des deux côtés de [AC].<br>3. Les arcs se coupent en B et en D. Je relie A, B, C et D.</div>
<h4>Écrire un programme de construction</h4>
<p>Un <strong>programme de construction</strong> donne les étapes dans l'ordre, avec des mots précis. Un camarade doit pouvoir faire la figure sans la voir.</p>
<div class="exemple">1. Tracer un carré ABCD de 4 cm de côté.<br>2. Tracer les diagonales [AC] et [BD]. Appeler O leur point d'intersection.<br>3. Tracer le cercle de centre O passant par A.<br>Résultat : le cercle passe aussi par B, C et D.</div>
<h4>Reproduire une figure complexe</h4>
<p>Je fais d'abord un <strong>dessin à main levée</strong>. Je cherche les figures simples qui la composent, les points alignés, les milieux et les centres. Je trace légèrement les lignes qui aident, puis je les gomme.</p>
<h4>La symétrie axiale</h4>
<p>Deux figures sont <strong>symétriques</strong> par rapport à une droite si elles se superposent quand on plie le long de cette droite, appelée <strong>axe de symétrie</strong>.</p>
<ul><li>Le symétrique d'une figure a la <strong>même forme et les mêmes longueurs</strong>.</li>
<li>Un point et son symétrique sont à la <strong>même distance de l'axe</strong>, de chaque côté.</li>
<li>Un point sur l'axe ne bouge pas.</li></ul>
<p>Sur quadrillage, avec un axe <strong>vertical ou horizontal</strong> : je compte les carreaux d'un sommet jusqu'à l'axe, puis j'en compte autant de l'autre côté, sur la même ligne.</p>
<p>Avec un axe en <strong>diagonale</strong> : je traverse les carreaux par leur autre diagonale. Un trajet horizontal devient vertical : 3 carreaux à droite de l'axe deviennent 3 carreaux au-dessus ou au-dessous. Je relie ensuite les points dans le même ordre.</p>
<p>Axes de symétrie : un carré en a 4, un rectangle 2, un losange 2, un triangle équilatéral 3, un triangle isocèle 1, un cercle une infinité. Ces nombres valent pour un rectangle et un losange qui ne sont pas des carrés, et pour un triangle isocèle qui n'est pas équilatéral.</p>
<div class="regle">🔑 Pièges fréquents :<br>1. Le symétrique n'est pas la figure glissée : elle est retournée, comme dans un miroir.<br>2. Les diagonales d'un rectangle ne sont pas des axes de symétrie (sauf si c'est un carré).<br>3. Un crayon bien taillé évite les erreurs de mesure.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Construire un carré, un rectangle, un triangle, un cercle et une figure composée.</li><li>Suivre et écrire un programme de construction.</li><li>Compléter une figure par symétrie sur un quadrillage.</li></ul>`},
    {id: "solides-deplacements", title: "Solides et déplacements", content: `
<h4>Décrire un solide</h4>
<p>Un solide occupe une place dans l'espace. Une <strong>face</strong> est une surface plane. Une <strong>arête</strong> est le segment où deux faces se rejoignent. Un <strong>sommet</strong> est un point où des arêtes se rejoignent.</p>
<table><tr><th>Solide</th><th>Faces</th><th>Arêtes</th><th>Sommets</th></tr>
<tr><td>Cube</td><td>6 carrés identiques</td><td>12</td><td>8</td></tr>
<tr><td>Pavé (ou pavé droit)</td><td>6 rectangles, identiques deux à deux</td><td>12</td><td>8</td></tr>
<tr><td>Pyramide à base carrée</td><td>1 carré et 4 triangles</td><td>8</td><td>5</td></tr>
<tr><td>Prisme droit à base triangulaire</td><td>2 triangles et 3 rectangles</td><td>9</td><td>6</td></tr></table>
<ul><li>Une <strong>pyramide</strong> a une base, et des faces triangulaires qui se rejoignent en un sommet.</li>
<li>Un <strong>prisme droit</strong> a deux bases parallèles et identiques, reliées par des rectangles. Le pavé est un prisme particulier, et le cube est un pavé particulier.</li>
<li>La <strong>boule</strong>, le <strong>cylindre</strong> et le <strong>cône</strong> ont une surface courbe : ils peuvent rouler.</li></ul>
<p>Sur un dessin en <strong>perspective</strong>, certaines faces, arêtes et sommets sont cachés. Les arêtes cachées sont parfois tracées en pointillés : compte-les aussi.</p>
<p>Pour justifier, je parle des faces : « C'est un prisme droit, car il a deux triangles identiques et parallèles, et ses autres faces sont des rectangles. »</p>
<h4>Le patron d'un cube</h4>
<p>Un <strong>patron</strong> est un dessin à plat qui donne le solide quand on le découpe et qu'on le plie. Chaque face doit y être une seule fois, et les faces ne doivent pas se recouvrir.</p>
<div class="exemple">Un patron connu du cube a la forme d'une croix : 4 carrés en ligne, et un carré de chaque côté de la ligne. Il existe <strong>11 patrons différents</strong> du cube.<br>Six carrés alignés ne forment pas un patron : en pliant, des faces se recouvrent.</div>
<p>Pour vérifier : je choisis une face « sol », je plie dans ma tête, et je cherche la face du dessus. Dans une ligne de carrés, deux faces opposées sont séparées par un seul carré.</p>
<p>Pour <strong>construire</strong> un patron de cube de 2 cm d'arête : je trace 4 carrés de 2 cm en ligne (un rectangle de 8 cm sur 2 cm), puis un carré de 2 cm de chaque côté de la ligne. Je découpe et je plie pour contrôler.</p>
<h4>Le patron d'un pavé droit</h4>
<p>Il a 6 rectangles, identiques deux à deux. Les côtés qui se touchent après pliage doivent avoir la même longueur.</p>
<div class="exemple">Un pavé de 5 cm, 3 cm et 2 cm : 2 rectangles de 5 cm sur 3 cm, 2 de 5 cm sur 2 cm et 2 de 3 cm sur 2 cm. S'il manque une de ces paires, ce n'est pas le bon patron.</div>
<h4>Les assemblages de cubes</h4>
<p>Pour compter les cubes d'un empilement, je compte étage par étage. Je n'oublie pas les cubes <strong>cachés</strong> sous les autres.</p>
<div class="exemple">Un assemblage a 6 cubes en bas, 3 au milieu et 1 en haut : 6 + 3 + 1 = <strong>10 cubes</strong>.<br>Pour former un grand cube de 3 cubes de côté, il en faut 3 × 3 × 3 = 27. Il manque donc 27 − 10 = <strong>17 cubes</strong>.</div>
<h4>Les vues d'un assemblage</h4><p>Une <strong>vue</strong> est ce que l'on voit en regardant d'un seul côté, sans relief. Chaque cube visible devient un carré.</p><div class="exemple">Je pose 3 cubes en ligne, de gauche à droite. J'ajoute 1 cube sur celui de gauche, et 1 cube devant celui de droite. Il y a 5 cubes.<br><strong>Vue de face</strong> : 3 carrés en ligne, et 1 carré au-dessus de celui de gauche.<br><strong>Vue de dessus</strong> : 3 carrés en ligne, et 1 carré devant celui de droite.<br><strong>Vue de droite</strong> : 2 carrés côte à côte, et 1 carré au-dessus de celui de droite.<br><strong>Vue de gauche</strong> : 2 carrés côte à côte, et 1 carré au-dessus de celui de gauche.</div><p>La vue de gauche et la vue de droite sont retournées l'une par rapport à l'autre, comme dans un miroir.</p>
<h4>Se déplacer et coder un déplacement</h4>
<p>Sur un plan de quartier, on se repère avec les noms de rues, les bâtiments ou les cases d'un quadrillage. On décrit un trajet avec des mots précis : avancer, tourner à gauche, tourner à droite, traverser, longer, faire demi-tour.</p>
<div class="exemple">Un robot est tourné vers le nord (le haut du quadrillage).<br>Programme : avancer de 3 cases ; pivoter d'un quart de tour à droite ; avancer de 2 cases ; pivoter d'un quart de tour à droite ; avancer de 1 case.<br>À la fin, il est 2 cases à droite et 2 cases au-dessus du départ (3 − 1 = 2). Il regarde vers le sud.</div>
<div class="exemple">En ville : « Sors de la gare. Tourne à droite et longe la place. Traverse au deuxième feu. Prends la première rue à gauche. La bibliothèque est au bout de la rue. »</div>
<p>Pour vérifier un programme, je le suis instruction par instruction et je note à chaque fois ma position et ma direction.</p>
<div class="regle">🔑 Pièges fréquents :<br>1. « Droite » et « gauche » se pensent <strong>du point de vue de celui qui se déplace</strong>. Tourne la feuille si tu en as besoin.<br>2. « Pivoter à droite » ne fait pas avancer : on tourne sur place.<br>3. Une face n'est pas un côté, un cube n'est pas un carré : le carré est plat.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Nommer et décrire un solide.</li><li>Reconnaître un patron de cube ou de pavé, construire un patron de cube.</li><li>Compter les cubes d'un assemblage.</li><li>Suivre, écrire et corriger un programme de déplacement.</li></ul>`},
    {id: "donnees", title: "Tableaux et graphiques", content: `
<h4>Recueillir et organiser des données</h4>
<p>Une <strong>donnée</strong> est une information : un nombre (une taille, une température) ou un mot (une couleur, un sport préféré). On peut la trouver dans un texte, une enquête, une mesure. On range les données dans un <strong>tableau</strong> pour les lire facilement.</p>
<h4>Lire un tableau à double entrée</h4>
<p>Nombre de livres empruntés dans une bibliothèque :</p>
<table><tr><th></th><th>Romans</th><th>BD</th><th>Documentaires</th><th>Total</th></tr>
<tr><td>Mardi</td><td>24</td><td>36</td><td>15</td><td>75</td></tr>
<tr><td>Mercredi</td><td>40</td><td>62</td><td>28</td><td>130</td></tr>
<tr><td>Total</td><td>64</td><td>98</td><td>43</td><td>205</td></tr></table>
<p>Pour lire une case, je croise la ligne et la colonne. Mercredi, on a emprunté 62 BD. Le total général se vérifie deux fois : 75 + 130 = 205 et 64 + 98 + 43 = 205.</p>
<h4>Quel graphique choisir ?</h4>
<table><tr><th>Représentation</th><th>À quoi elle sert</th></tr>
<tr><td>Diagramme en barres</td><td>comparer des quantités : la barre la plus haute montre la plus grande</td></tr>
<tr><td>Diagramme circulaire</td><td>montrer les parts d'un tout : le disque entier est le total</td></tr>
<tr><td>Courbe</td><td>montrer une évolution, souvent dans le temps</td></tr>
<tr><td>Ensemble de points dans un repère</td><td>placer des données dans un repère, un point pour chacune</td></tr></table>
<h4>Lire un graphique</h4>
<ul><li>1. Je lis le <strong>titre</strong>.</li>
<li>2. Je lis ce qui est écrit sur les deux <strong>axes</strong>, avec les unités.</li>
<li>3. Je cherche la <strong>valeur d'une graduation</strong>.</li>
<li>4. Je pars de l'axe horizontal, je monte jusqu'à la courbe ou au sommet de la barre, puis je lis sur l'axe vertical.</li></ul>
<div class="exemple">Températures relevées un jour : 8 h, 6 °C ; 11 h, 12 °C ; 14 h, 17 °C ; 17 h, 14 °C ; 20 h, 9 °C.<br>Sur la courbe, la ligne monte de 8 h à 14 h : il fait de plus en plus chaud. Puis elle descend.<br>Parmi les relevés, le plus chaud est à 14 h. Écart avec 8 h : 17 − 6 = <strong>11 °C</strong>.</div>
<h4>Lire un diagramme circulaire</h4>
<p>Plus le secteur est grand, plus la part est grande. Un demi-disque représente la moitié, un quart de disque représente un quart.</p>
<div class="exemple">On interroge 120 personnes sur leur façon de venir au stade. La moitié vient à pied, un quart à vélo, le reste en bus.<br>À pied : 120 ÷ 2 = 60. À vélo : 120 ÷ 4 = 30. En bus : 120 − 60 − 30 = <strong>30</strong>.</div>
<h4>Construire un diagramme en barres</h4>
<ul><li>1. Je trace deux axes et j'écris ce qu'ils représentent.</li>
<li>2. Je choisis une graduation régulière, adaptée au plus grand nombre.</li>
<li>3. Je trace des barres de même largeur, avec le même écart.</li>
<li>4. J'ajoute un titre.</li></ul>
<h4>Placer un point dans un repère</h4>
<p>Un point est repéré par deux nombres : d'abord celui de l'axe horizontal, ensuite celui de l'axe vertical. Pour « 11 h, 12 °C », j'avance jusqu'à 11 puis je monte jusqu'à 12.</p>
<h4>Résoudre un problème avec des données</h4>
<div class="exemple">Avec le tableau de la bibliothèque : combien de romans de plus le mercredi que le mardi ? 40 − 24 = <strong>16 romans</strong>.<br>Chaque BD pèse environ 500 g. Quelle masse de BD a été empruntée le mercredi ? 62 × 500 = 31 000 g = <strong>31 kg</strong>.</div>
<div class="regle">🔑 Pièges fréquents :<br>1. Une graduation ne vaut pas toujours 1. Regarde deux nombres écrits et compte les intervalles.<br>2. Un axe qui ne commence pas à 0 peut faire croire à une énorme différence.<br>3. Un diagramme circulaire montre des parts, pas une évolution.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Ranger des données dans un tableau.</li><li>Lire un tableau, un diagramme en barres, un diagramme circulaire, une courbe.</li><li>Construire un diagramme en barres et un ensemble de points dans un repère.</li><li>Résoudre un problème en une ou deux étapes avec ces données.</li></ul>`},
    {id: "probabilites", title: "Probabilités", content: `
<h4>Le hasard et les mots pour en parler</h4>
<p>Une <strong>expérience aléatoire</strong> est une expérience dont on ne peut pas prévoir le résultat : lancer un dé, tirer une bille sans regarder. Chaque résultat possible est une <strong>issue</strong>. Un <strong>évènement</strong> est ce que l'on attend : il peut être réalisé par une ou plusieurs issues.</p>
<p>Un évènement peut être <strong>impossible</strong>, <strong>peu probable</strong>, <strong>probable</strong> ou <strong>certain</strong>.</p>
<div class="exemple">Je lance un dé à 6 faces. Issues possibles : 1, 2, 3, 4, 5, 6.<br>Évènement « obtenir un nombre pair » : les issues 2, 4 et 6 le réalisent.<br>« Obtenir 7 » est impossible. « Obtenir moins de 10 » est certain.</div>
<h4>Dire une probabilité : « a chances sur b »</h4>
<p>Quand toutes les issues ont la même chance d'arriver, on parle d'<strong>équiprobabilité</strong>. C'est le cas d'un dé bien équilibré.</p>
<ul><li>1. Je compte <strong>toutes</strong> les issues possibles : c'est b.</li>
<li>2. Je compte les issues qui réalisent l'évènement : c'est a.</li>
<li>3. Je dis : « il y a <strong>a chances sur b</strong> ».</li></ul>
<div class="exemple">Nombre pair avec un dé : <strong>3 chances sur 6</strong>, c'est-à-dire 1 chance sur 2.<br>Un sac contient 1 bille noire et 3 billes blanches. Tirer une noire : <strong>1 chance sur 4</strong>. Tirer une blanche : <strong>3 chances sur 4</strong>.</div>
<h4>Comparer des probabilités</h4>
<p>Avec le même nombre d'issues, c'est facile : 3 chances sur 4, c'est mieux que 1 chance sur 4. Sinon, je compare à <strong>une chance sur deux</strong>.</p>
<div class="exemple">Sac A : 2 billes gagnantes sur 5. Sac B : 2 billes gagnantes sur 3.<br>2 sur 5, c'est moins d'une chance sur deux. 2 sur 3, c'est plus d'une chance sur deux.<br>Je choisis le <strong>sac B</strong>.</div>
<p>Attention, ce n'est pas le nombre de billes gagnantes qui compte seul : un sac avec 3 gagnantes sur 4 est meilleur qu'un sac avec 10 gagnantes sur 100.</p>
<h4>Deux épreuves à la suite : l'arbre</h4>
<p>On lance une pièce deux fois. Après le premier lancer (pile ou face), deux nouvelles branches partent à chaque fois.</p>
<div class="exemple">pile puis pile<br>pile puis face<br>face puis pile<br>face puis face<br>Il y a 2 × 2 = <strong>4 issues</strong>, qui ont la même chance.<br>Deux fois pile : 1 chance sur 4. Au moins une fois face : 3 chances sur 4. Une fois pile et une fois face : 2 chances sur 4.</div>
<h4>Deux épreuves : le tableau</h4>
<p>Sac 1 : une bille rouge, une bille bleue, une bille verte. Sac 2 : une bille noire, une bille bleue. Je tire une bille dans chaque sac.</p>
<table><tr><th></th><th>rouge</th><th>bleue</th><th>verte</th></tr>
<tr><td><strong>noire</strong></td><td>rouge, noire</td><td>bleue, noire</td><td>verte, noire</td></tr>
<tr><td><strong>bleue</strong></td><td>rouge, bleue</td><td>bleue, bleue</td><td>verte, bleue</td></tr></table>
<p>Il y a 6 issues. Deux billes bleues : <strong>1 chance sur 6</strong>. Exactement une bille bleue : 3 chances sur 6, c'est-à-dire 1 chance sur 2.</p>
<h4>Le dé n'a pas de mémoire</h4>
<p>Quand on recommence la même expérience, le résultat d'avant ne change rien. On dit que les lancers sont <strong>indépendants</strong>. Si j'ai obtenu trois fois 6 de suite, j'ai toujours 1 chance sur 6 d'obtenir 6 au lancer suivant.</p>
<div class="regle">🔑 Pièges fréquents :<br>1. « 1 chance sur 6 » ne veut pas dire que je gagne exactement une fois tous les 6 lancers.<br>2. « Pile puis face » et « face puis pile » sont deux issues différentes.<br>3. Avec deux résultats possibles, on n'a pas toujours 1 chance sur 2 : dans le sac à 1 noire et 3 blanches, la blanche est plus probable.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Donner toutes les issues d'une expérience.</li><li>Dire une probabilité sous la forme « a chances sur b » et comparer.</li><li>Utiliser un arbre ou un tableau pour deux épreuves.</li><li>Expliquer que le hasard n'a pas de mémoire.</li></ul>`},
    {id: "proportionnalite", title: "Proportionnalité", content: `
<h4>Reconnaître la proportionnalité</h4>
<p>Deux grandeurs sont <strong>proportionnelles</strong> quand elles évoluent ensemble de la même façon : si l'une est 2 fois plus grande, l'autre est aussi 2 fois plus grande ; si l'une est 3 fois plus petite, l'autre aussi.</p>
<div class="exemple">Proportionnel : la masse de pommes et le prix payé, quand le prix au kilo est toujours le même.<br>Pas proportionnel : l'âge et la taille d'un enfant. À 10 ans, on n'est pas 2 fois plus grand qu'à 5 ans.<br>Pas proportionnel : une promotion « 3 € l'un, 5 € les deux », car 2 × 3 = 6 et non 5.</div>
<p>Pose-toi la question : « Si je double l'une, est-ce que l'autre double forcément ? »</p>
<h4>Méthode 1 : multiplier ou diviser</h4>
<p>Je cherche combien de fois plus ou combien de fois moins.</p>
<div class="exemple">Pour 6 personnes, il faut 5 œufs. Combien pour 12 personnes ?<br>12 personnes, c'est 2 fois plus que 6 personnes. Il faut donc 2 fois plus d'œufs : 2 × 5 = <strong>10 œufs</strong>.</div>
<h4>Méthode 2 : additionner ou soustraire</h4>
<p>Je réunis deux quantités que je connais déjà.</p>
<div class="exemple">4 écharpes identiques coûtent 52 €, et 9 écharpes coûtent 117 €. Combien coûtent 13 écharpes ?<br>13 = 4 + 9. Le prix est donc 52 + 117 = <strong>169 €</strong>.</div>
<h4>Combiner les deux méthodes</h4>
<div class="exemple">10 pots de crème coûtent 22 €. Combien coûtent 15 pots ?<br>5 pots, c'est 2 fois moins que 10 pots : 22 ÷ 2 = 11 €.<br>15 pots, c'est 10 pots et 5 pots : 22 + 11 = <strong>33 €</strong>.</div>
<div class="exemple">Une voiture consomme 16 L de carburant pour 200 km. Combien pour 250 km ?<br>50 km, c'est 4 fois moins que 200 km : 16 ÷ 4 = 4 L.<br>250 km, c'est 200 km et 50 km : 16 + 4 = <strong>20 L</strong>.</div>
<h4>Passer par une étape intermédiaire</h4>
<div class="exemple">6 cubes identiques pèsent 16 kg. Combien pèsent 15 cubes ?<br>3 cubes, c'est 2 fois moins que 6 : 16 ÷ 2 = 8 kg.<br>15 cubes, c'est 5 fois plus que 3 cubes : 5 × 8 = <strong>40 kg</strong>.</div>
<div class="exemple">4 stylos coûtent 6 €. Combien coûtent 14 stylos ?<br>2 stylos, c'est 2 fois moins que 4 : 6 ÷ 2 = 3 €.<br>14 stylos, c'est 7 fois plus que 2 : 7 × 3 = <strong>21 €</strong>.</div>
<h4>Passer par l'unité</h4><p>Si je ne vois pas de lien simple entre les deux quantités, je cherche la valeur d'<strong>un seul</strong> objet.</p><div class="exemple">3 boîtes identiques empilées ont une hauteur de 36 cm. Quelle est la hauteur de 7 boîtes ?<br>1 boîte, c'est 3 fois moins : 36 ÷ 3 = 12 cm.<br>7 boîtes, c'est 7 fois plus qu'une boîte : 7 × 12 = <strong>84 cm</strong>.</div>
<p>Tu n'as pas besoin de tableau : des phrases et des calculs suffisent.</p>
<h4>Bien rédiger</h4>
<p>Écris ton raisonnement avec des phrases courtes : « 15 pots, c'est… », « donc le prix est… ». Précise toujours de quoi tu parles : des pots, des euros, des litres.</p>
<h4>Méthode pas à pas</h4>
<ul><li>1. Je vérifie que la situation est proportionnelle.</li>
<li>2. J'écris ce que je sais : 10 pots → 22 €.</li>
<li>3. Je cherche un lien entre la quantité connue et la quantité demandée : double, moitié, somme, différence.</li>
<li>4. Je fais la même chose sur l'autre grandeur.</li>
<li>5. Je vérifie : pour plus de pots, je dois payer plus.</li></ul>
<div class="regle">🔑 Pièges fréquents :<br>1. N'ajoute pas le même nombre aux deux grandeurs. Pour passer de 6 à 12 personnes, on ajoute 6 personnes, mais on n'ajoute pas 6 œufs !<br>2. Tous les problèmes ne sont pas proportionnels. Si 3 musiciens jouent un morceau en 4 minutes, 6 musiciens le jouent aussi en 4 minutes.<br>3. Un prix avec des frais fixes n'est pas proportionnel : avec 5 € de livraison, 2 tee-shirts ne coûtent pas le double d'un seul.</div>
<h4>Ce que tu dois savoir faire</h4>
<ul><li>Dire si une situation est proportionnelle et l'expliquer.</li><li>Résoudre un problème en multipliant, en divisant ou en additionnant.</li><li>Enchaîner plusieurs étapes et rédiger ton raisonnement.</li></ul>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["fractions-sens","decimaux-ecriture","calcul-mental","figures-planes"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["decimaux-comparer","operations","problemes","probabilites"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["grands-nombres","multiples-diviseurs","fractions-calcul","aires"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["proportionnalite","constructions","angles","donnees"]},
    {"id":"p5","label":"Période 5","dates":"Mai–Juin","themeIds":["denombrement","problemes-algorithmes","algebre","solides-deplacements","mesures-durees"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["grands-nombres","multiples-diviseurs","fractions-sens","fractions-calcul","decimaux-ecriture","decimaux-comparer","calcul-mental","operations","problemes","denombrement","problemes-algorithmes","algebre","aires","mesures-durees","angles","figures-planes","constructions","solides-deplacements","donnees","probabilites","proportionnalite"]}
  ]
};
