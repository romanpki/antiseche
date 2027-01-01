// Mathématiques CM1 (programme : BO n°16 du 17 avril 2025)
COURS["maths-cm1"] = {
  label: "Mathématiques CM1",
  shortLabel: "Maths",
  icon: "🔢",
  level: "CM1",
  color: "maths",
  cardClass: "maths-cm1",
  themeClass: "maths-theme",
  badgeClass: "badge-cm1",
  desc: "Nombres et calculs · Problèmes · Mesures · Géométrie · Données",
  themes: [
    {id: "numeration-cm1", title: "Compter et comparer jusqu'à 9 999", content: `
      <p>En début d'année, tu consolides les nombres de 4 chiffres au plus. Les nombres de 5 et 6 chiffres arrivent au milieu de l'année.</p>
      <h4>Compter une grande collection</h4>
      <p>Compter un par un est long et on se trompe. Je m'organise : 1) je fais des paquets de 10 ; 2) avec 10 paquets de 10, je fais une centaine ; 3) avec 10 centaines, je fais un millier ; 4) je compte ce qui reste seul.</p>
      <div class="exemple">2 caisses de 1 000 bouchons, 13 sachets de 100, 4 tubes de 10 et 6 bouchons seuls.<br>13 centaines = 1 millier et 3 centaines.<br>2 000 + 1 300 + 40 + 6 = <strong>3 346 bouchons</strong>.</div>
      <p>Pour comparer deux collections, je les organise de la même façon : d'abord les milliers, puis les centaines, les dizaines et les unités.</p>
      <p>Dans l'autre sens, pour préparer 1 250 jetons, je peux prendre 1 millier, 2 centaines et 5 dizaines, ou bien 12 centaines et 5 dizaines, ou encore 125 dizaines.</p>
      <h4>Les échanges entre les unités</h4>
      <ul>
        <li>1 dizaine = 10 unités</li>
        <li>1 centaine = 10 dizaines = 100 unités</li>
        <li>1 millier = 10 centaines = 100 dizaines = 1 000 unités</li>
      </ul>
      <p>Avec le matériel : un petit cube vaut 1, une barre vaut 10, une plaque vaut 100, un gros cube vaut 1 000.</p>
      <h4>Plusieurs écritures pour un même nombre</h4>
      <div class="exemple">5 083 = 5 000 + 80 + 3<br>5 083 = (5 × 1 000) + (8 × 10) + (3 × 1)<br>5 083 = 50 centaines + 83 unités = 508 dizaines + 3 unités<br>En lettres : cinq-mille-quatre-vingt-trois.</div>
      <p>La place du chiffre compte : dans 5 083, le 8 vaut 80 ; dans 5 803, le 8 vaut 800.</p>
      <h4>Les mots pour comparer</h4>
      <table><tr><th>Je dis</th><th>J'écris</th></tr>
        <tr><td>2 400 est <strong>égal à</strong> 24 centaines</td><td>2 400 = 24 × 100</td></tr>
        <tr><td>3 120 est <strong>supérieur à</strong> 3 102</td><td>3 120 &gt; 3 102</td></tr>
        <tr><td>987 est <strong>inférieur à</strong> 1 003</td><td>987 &lt; 1 003</td></tr>
        <tr><td>4 560 est <strong>compris entre</strong> 4 500 et 4 600</td><td>4 500 &lt; 4 560 &lt; 4 600</td></tr>
      </table>
      <p>Pour comparer 3 120 et 3 102 : mêmes milliers, mêmes centaines, mais 2 dizaines sont plus que 0 dizaine. Donc 3 120 &gt; 3 102.</p>
      <h4>Ranger</h4>
      <p>Dans l'ordre <strong>croissant</strong>, du plus petit au plus grand : 989 &lt; 1 089 &lt; 1 098 &lt; 1 908. Dans l'ordre <strong>décroissant</strong>, du plus grand au plus petit : 1 908 &gt; 1 098 &gt; 1 089 &gt; 989.</p>
      <h4>Se repérer sur une demi-droite graduée</h4>
      <div class="exemple">Entre 3 000 et 4 000, il y a 10 intervalles : chacun vaut 100. La sixième graduation après 3 000 est <strong>3 600</strong>.<br>Le nombre 3 650 se place au milieu entre 3 600 et 3 700.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Oublier le zéro : quatre-mille-vingt-cinq s'écrit 4 025, et non 425.</li>
        <li>Après 2 999 vient 3 000, et non 2 1000.</li>
        <li>Écrire 13 au rang des centaines : 13 centaines, c'est 1 millier et 3 centaines.</li>
      </ul>
      <div class="regle">🔑 Avec 10 éléments d'un rang, je fabrique 1 élément du rang juste à gauche.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Compter une collection en faisant des groupements, et préparer une collection demandée.</li>
        <li>Passer d'une écriture d'un nombre à une autre.</li>
        <li>Utiliser « égal à », « supérieur à », « inférieur à », « compris entre … et … ».</li>
        <li>Ranger des nombres et les placer sur une demi-droite graduée.</li>
      </ul>`},
    {id: "nombres-cm1", title: "Les nombres entiers jusqu'à 999 999", content: `
      <p>Tu connais déjà les nombres de 4 chiffres. Voici deux nouveaux rangs : les dizaines de mille et les centaines de mille. Les nombres ont maintenant jusqu'à 6 chiffres.</p>
      <h4>Chiffre ou nombre ?</h4>
      <p>Il y a dix <strong>chiffres</strong>, de 0 à 9. Ils servent à écrire tous les <strong>nombres</strong>, comme les lettres servent à écrire les mots.</p>
      <h4>Classes et rangs</h4>
      <table><tr><th colspan="3">Classe des mille</th><th colspan="3">Classe des unités</th></tr>
        <tr><td>centaines de mille</td><td>dizaines de mille</td><td>unités de mille</td><td>centaines</td><td>dizaines</td><td>unités</td></tr>
        <tr><td>3</td><td>4</td><td>7</td><td>2</td><td>5</td><td>8</td></tr>
      </table>
      <p>Ce nombre est 347 258. À chaque rang vers la gauche, la valeur est <strong>10 fois plus grande</strong>.</p>
      <ul>
        <li>1 dizaine = 10 unités ; 1 centaine = 10 dizaines = 100 unités</li>
        <li>1 millier = 10 centaines = 100 dizaines = 1 000 unités</li>
        <li>1 dizaine de mille = 10 milliers ; 1 centaine de mille = 100 milliers</li>
      </ul>
      <h4>Lire et écrire</h4>
      <p>Je sépare les chiffres par paquets de trois en partant de la droite. Je lis le premier paquet, je dis « mille », puis je lis le second.</p>
      <div class="exemple">347 258 : trois-cent-quarante-sept-mille-deux-cent-cinquante-huit.<br>60 045 : soixante-mille-quarante-cinq. Le zéro garde la place des centaines vides.</div>
      <p>« Mille » ne prend jamais de -s. « Cent » et « vingt » prennent un -s quand ils sont multipliés et terminent le nombre : deux-cents, quatre-vingts ; mais deux-cent-un, quatre-vingt-trois.</p>
      <h4>Décomposer</h4>
      <div class="exemple">58 306 = 50 000 + 8 000 + 300 + 6<br>58 306 = (5 × 10 000) + (8 × 1 000) + (3 × 100) + (6 × 1)</div>
      <h4>Chiffre des … et nombre de …</h4>
      <p>Dans 4 732, le <strong>chiffre des</strong> centaines est 7. Mais le <strong>nombre de</strong> centaines est 47, car 4 732 = 47 centaines + 32 unités. Pour trouver un nombre de centaines, je cache les chiffres à droite des centaines.</p>
      <h4>Comparer et ranger</h4>
      <ul>
        <li>Le nombre qui a le plus de chiffres est le plus grand : 12 004 &gt; 9 998.</li>
        <li>S'ils ont autant de chiffres, je compare chiffre par chiffre à partir de la gauche : 83 420 &lt; 83 502, car 4 centaines &lt; 5 centaines.</li>
      </ul>
      <p>Le signe &lt; veut dire « est inférieur à » (plus petit), le signe &gt; veut dire « est supérieur à » (plus grand), le signe = veut dire « est égal à ». L'ordre <strong>croissant</strong> va du plus petit au plus grand, l'ordre <strong>décroissant</strong> du plus grand au plus petit.</p>
      <h4>Encadrer, intercaler</h4>
      <p><strong>Encadrer</strong>, c'est placer un nombre entre deux autres : 27 384 est <strong>compris entre</strong> 27 000 et 28 000. <strong>Intercaler</strong>, c'est trouver un nombre entre deux autres.</p>
      <div class="exemple">Au millier : 27 000 &lt; 27 384 &lt; 28 000. À la centaine : 27 300 &lt; 27 384 &lt; 27 400.<br>Entre 5 998 et 6 002, je peux intercaler 6 000.</div>
      <h4>Placer sur une demi-droite graduée</h4>
      <p>1) Je lis deux nombres repères. 2) Je calcule l'écart. 3) Je compte les intervalles entre eux. 4) Je divise pour trouver la valeur d'une graduation.</p>
      <div class="exemple">Entre 20 000 et 30 000, il y a 10 intervalles. 10 000 ÷ 10 = 1 000. La quatrième graduation après 20 000 est 24 000.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Oublier un zéro : douze-mille-sept s'écrit 12 007.</li>
        <li>Compter les traits au lieu des intervalles.</li>
      </ul>
      <div class="regle">🔑 La valeur d'un chiffre dépend de sa place dans le nombre.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Lire, écrire et décomposer les nombres jusqu'à 999 999.</li>
        <li>Comparer, ranger, encadrer et intercaler.</li>
        <li>Placer et lire un nombre sur une demi-droite graduée.</li>
      </ul>`},
    {id: "calcul-mental-cm1", title: "Calcul mental et calcul en ligne", content: `
      <h4>À savoir par cœur</h4>
      <ul>
        <li>Les <strong>tables d'addition</strong> et de <strong>multiplication</strong>, dans tous les sens : 7 × 6 = 42, donc 42 = 7 × … (6) et 42 ÷ 7 = 6.</li>
        <li>Les <strong>doubles</strong> : 2 × 15 = 30 ; 2 × 35 = 70 ; 2 × 75 = 150 ; 2 × 450 = 900.</li>
        <li>Les <strong>moitiés</strong> : la moitié de 38 est 19 ; de 70, 35 ; de 150, 75 ; de 700, 350.</li>
        <li>Les <strong>multiples de 25</strong> : 1 × 25 = 25 ; 2 × 25 = 50 ; 3 × 25 = 75 ; 4 × 25 = 100.</li>
        <li>Les façons d'obtenir <strong>60</strong> : 1 × 60 ; 2 × 30 ; 3 × 20 ; 4 × 15 ; 5 × 12 ; 6 × 10. C'est utile pour les heures et les minutes.</li>
        <li>Des <strong>fractions</strong> : 1/2 + 1/2 = 1 ; 1/4 + 1/4 = 1/2 ; 1/2 − 1/4 = 1/4 ; 1/2 = 2/4 ; 4/4 = 1 ; 10/10 = 1 ; 100/100 = 1 ; 1/10 = 10/100.</li>
        <li>Des <strong>écritures à virgule</strong> : 1/10 = 0,1 ; 1/100 = 0,01 ; 1/2 = 0,5 ; 1/4 = 0,25 ; 3/4 = 0,75.</li>
      </ul>
      <h4>Les tables les plus difficiles</h4>
      <table><tr><th>×</th><th>6</th><th>7</th><th>8</th><th>9</th></tr>
        <tr><td><strong>6</strong></td><td>36</td><td>42</td><td>48</td><td>54</td></tr>
        <tr><td><strong>7</strong></td><td>42</td><td>49</td><td>56</td><td>63</td></tr>
        <tr><td><strong>8</strong></td><td>48</td><td>56</td><td>64</td><td>72</td></tr>
        <tr><td><strong>9</strong></td><td>54</td><td>63</td><td>72</td><td>81</td></tr>
      </table>
      <h4>Multiplier par 10, 100, 1 000</h4>
      <p>Chaque chiffre prend une valeur 10, 100 ou 1 000 fois plus grande : il se décale de 1, 2 ou 3 rangs vers la gauche.</p>
      <div class="exemple">36 × 10 = 360 ; 36 × 100 = 3 600 ; 36 × 1 000 = 36 000<br>72,41 × 10 = 724,1</div>
      <p>Pour <strong>diviser par 10</strong>, chaque chiffre se décale d'un rang vers la droite : 45 ÷ 10 = 4,5 et 32,7 ÷ 10 = 3,27.</p>
      <h4>Ajouter ou soustraire astucieusement</h4>
      <ul>
        <li><strong>Ajouter 9, 19, 29, 39</strong> : j'ajoute la dizaine suivante, puis j'enlève 1. 46 + 29 = 46 + 30 − 1 = 75.</li>
        <li><strong>Ajouter 8, 18, 28, 38</strong> : j'ajoute la dizaine suivante, puis j'enlève 2. 57 + 38 = 57 + 40 − 2 = 95.</li>
        <li><strong>Soustraire 9, 19, 29, 39</strong> : j'enlève la dizaine suivante, puis je rajoute 1. 83 − 19 = 83 − 20 + 1 = 64.</li>
        <li><strong>Soustraire 8, 18, 28, 38</strong> : j'enlève la dizaine suivante, puis je rajoute 2. 91 − 28 = 91 − 30 + 2 = 63.</li>
        <li><strong>Ajouter ou soustraire au bon rang</strong>, quand il n'y a pas de retenue : un seul chiffre change. 1 462 + 300 = 1 762 ; 6,2 + 3 = 9,2 ; 4,45 + 0,3 (3 dixièmes) = 4,75 ; 4,45 + 0,03 (3 centièmes) = 4,48 ; 52,7 − 20 = 32,7 ; 8,69 − 0,5 = 8,19 ; 8,69 − 0,05 = 8,64.</li>
<li><strong>Avec une fraction décimale</strong> : je pense au rang. 0,62 + 5/100 (5 centièmes) = 0,67 ; 3,8 − 2/10 (2 dixièmes) = 3,6.</li>
      </ul>
      <h4>Multiplier astucieusement</h4>
      <ul>
        <li><strong>Par 4</strong> : je double deux fois. 4 × 35 : 70, puis 140.</li>
        <li><strong>Par 8</strong> : je double trois fois. 8 × 27 : 54, 108, puis 216.</li>
        <li><strong>Par 5</strong> : je multiplie par 10, puis je prends la moitié. 5 × 36 : 360, puis 180.</li>
        <li><strong>Par des dizaines ou des centaines</strong> : 9 × 400 = 9 × 4 × 100 = 3 600.</li>
        <li><strong>En décomposant</strong> : 21 × 35 = (20 × 35) + (1 × 35) = 700 + 35 = 735 ; 7 × 102 = 700 + 14 = 714.</li>
      </ul>
      <h4>Regrouper pour aller plus vite</h4>
      <p>Dans une addition, ou dans une multiplication, je peux changer l'ordre : 37 + 48 + 3 = 40 + 48 = 88 ; 2 × 17 × 5 = 10 × 17 = 170. C'est impossible avec une soustraction : 9 − 4 n'est pas égal à 4 − 9.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>« Ajouter un zéro » pour multiplier par 10 ne marche pas avec un nombre à virgule : 2,5 × 10 = 25, et non 2,50.</li>
        <li>Pour enlever 19, j'enlève 20 puis je <strong>rajoute</strong> 1.</li>
      </ul>
      <div class="regle">🔑 Avant de calculer, je regarde les nombres et je choisis la méthode la plus simple.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Réciter les tables dans tous les sens, sans hésiter.</li>
        <li>Choisir et expliquer une procédure de calcul mental.</li>
      </ul>`},
    {id: "addition-soustraction-cm1", title: "Additions, soustractions et ordre de grandeur", content: `
      <h4>Le vocabulaire</h4>
      <ul>
        <li>Le résultat d'une addition est une <strong>somme</strong>. Les nombres ajoutés sont les <strong>termes</strong>.</li>
        <li>Le résultat d'une soustraction est une <strong>différence</strong>.</li>
      </ul>
      <h4>Estimer avant de calculer</h4>
      <p>L'<strong>ordre de grandeur</strong> est un résultat approché, facile à trouver de tête. Je remplace chaque nombre par un nombre rond proche.</p>
      <div class="exemple">212 + 298 + 496 : environ 200 + 300 + 500 = 1 000. Le calcul exact donne 1 006.<br>1 494 − 203 : environ 1 500 − 200 = 1 300. Le calcul exact donne 1 291.</div>
      <p>Si mon résultat est très loin de l'estimation, je me suis trompé.</p>
      <h4>Poser une addition</h4>
      <p>1) J'aligne les unités sous les unités, les dizaines sous les dizaines… 2) Je commence par la droite. 3) Quand une colonne fait 10 ou plus, j'écris les unités et je retiens le chiffre des dizaines au rang suivant.</p>
      <div class="exemple">4 738 + 2 895<br>Unités : 8 + 5 = 13, j'écris 3, je retiens 1.<br>Dizaines : 3 + 9 + 1 = 13, j'écris 3, je retiens 1.<br>Centaines : 7 + 8 + 1 = 16, j'écris 6, je retiens 1.<br>Milliers : 4 + 2 + 1 = 7.<br>Résultat : <strong>7 633</strong></div>
      <h4>Avec des nombres décimaux</h4>
      <p>J'aligne les <strong>virgules</strong>. Un nombre entier a une virgule invisible à droite des unités : 234 = 234,00. J'ajoute des zéros pour avoir autant de chiffres après la virgule.</p>
      <div class="exemple">56,75 + 234 + 0,8 devient 56,75 + 234,00 + 0,80 = <strong>291,55</strong></div>
      <h4>Poser une soustraction</h4>
      <p>J'écris le plus grand nombre en haut et j'aligne les rangs. Si le chiffre du haut est trop petit, j'ajoute 10 à ce chiffre, et j'ajoute 1 au chiffre du bas du rang suivant. Le résultat ne change pas, car on ajoute autant aux deux nombres.</p>
      <div class="exemple">6 402 − 1 758<br>Unités : 12 − 8 = 4, je retiens 1.<br>Dizaines : 10 − (5 + 1) = 4, je retiens 1.<br>Centaines : 14 − (7 + 1) = 6, je retiens 1.<br>Milliers : 6 − (1 + 1) = 4.<br>Résultat : <strong>4 644</strong></div>
      <p>Avec des décimaux, je complète par des zéros : 34,5 − 2,58 devient 34,50 − 2,58 = <strong>31,92</strong>.</p>
      <p>Si ta classe utilise la méthode qui « casse » une dizaine, garde-la : le résultat est le même.</p>
      <h4>Vérifier</h4>
      <p>Pour vérifier une soustraction, je fais une addition : 4 644 + 1 758 = 6 402. C'est juste.</p>
      <h4>Calculer avec des parenthèses</h4>
      <p>On calcule d'abord ce qui est <strong>entre parenthèses</strong>.</p>
      <div class="exemple">20 − (8 + 5) = 20 − 13 = 7<br>(20 − 8) + 5 = 12 + 5 = 17<br>3 × (4 + 6) = 3 × 10 = 30</div>
      <p>Les mêmes nombres peuvent donner des résultats différents : les parenthèses comptent.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Aligner les nombres à droite quand il y a des virgules. Il faut aligner les virgules.</li>
        <li>Oublier une retenue, ou l'ajouter deux fois.</li>
        <li>Dans une soustraction, enlever le petit chiffre du grand sans regarder lequel est en haut.</li>
      </ul>
      <div class="regle">🔑 J'estime, j'aligne les rangs, je calcule de droite à gauche, je vérifie.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Donner un ordre de grandeur et juger un résultat.</li>
        <li>Poser additions et soustractions d'entiers et de décimaux.</li>
        <li>Calculer une expression avec des parenthèses.</li>
      </ul>`},
    {id: "multiplication-cm1", title: "La multiplication posée", content: `
      <h4>Le sens de la multiplication</h4>
      <p>Multiplier, c'est ajouter plusieurs fois le même nombre : 4 × 25 = 25 + 25 + 25 + 25 = 100. Le résultat est un <strong>produit</strong>. Les nombres multipliés sont les <strong>facteurs</strong>.</p>
      <p>On peut changer l'ordre : 6 × 8 = 8 × 6 = 48.</p>
      <h4>Estimer le résultat</h4>
      <div class="exemple">52 × 37 : environ 50 × 40 = 2 000. Le résultat exact est 1 924. C'est cohérent.</div>
      <h4>Multiplier par un nombre à un chiffre</h4>
      <p>Je multiplie chaque chiffre en partant de la droite, sans oublier les retenues.</p>
      <div class="exemple">347 × 6<br>6 × 7 = 42 : j'écris 2, je retiens 4.<br>6 × 4 = 24, et 4 font 28 : j'écris 8, je retiens 2.<br>6 × 3 = 18, et 2 font 20 : j'écris 20.<br>Résultat : <strong>2 082</strong></div>
      <h4>Multiplier par un nombre à deux chiffres</h4>
      <p>Je décompose le second nombre : 23 = 20 + 3. Je fais une ligne pour les unités, une ligne pour les dizaines, puis j'additionne.</p>
      <div class="exemple">34 × 23<br>Première ligne : 34 × 3 = 102<br>Deuxième ligne : 34 × 20 = 680<br>Somme : 102 + 680 = <strong>782</strong></div>
      <p>Sur la deuxième ligne, j'écris d'abord un <strong>0</strong> dans la colonne des unités, car je multiplie par des dizaines.</p>
      <h4>Multiplier par un nombre à trois chiffres</h4>
      <p>C'est la même méthode. La ligne des centaines commence par deux zéros.</p>
      <div class="exemple">876 × 208<br>876 × 8 = 7 008<br>876 × 200 = 175 200<br>Somme : <strong>182 208</strong><br>Il n'y a pas de dizaines dans 208 : la ligne des dizaines est nulle, on peut la sauter.</div>
      <h4>Multiplier un nombre décimal par un entier plus petit que 10</h4>
      <p>1) Je calcule sans m'occuper de la virgule. 2) Je place la virgule : il y a autant de chiffres après la virgule dans le résultat que dans le nombre décimal. 3) Je vérifie avec un ordre de grandeur.</p>
      <div class="exemple">7 × 46,55<br>7 × 4 655 = 32 585. Il y a deux chiffres après la virgule : <strong>325,85</strong>.<br>Estimation : 7 × 50 = 350. C'est cohérent.</div>
      <div class="exemple">8 × 17,3<br>8 × 173 = 1 384. Un chiffre après la virgule : <strong>138,4</strong>.</div>
      <p>Pourquoi ça marche ? 17,3, c'est 173 dixièmes. Donc 8 × 17,3, c'est 1 384 dixièmes, soit 138,4.</p>
      <h4>Décomposer pour comprendre</h4>
      <p>On peut découper un rectangle de 34 lignes et 23 colonnes en deux rectangles : 34 × 20 et 34 × 3. Le nombre total de cases ne change pas. C'est cette idée qui sert quand on pose la multiplication.</p>
      <h4>Un problème résolu</h4>
      <div class="exemple">Une école achète 28 calculatrices à 14 € l'une. Combien paie-t-elle ?<br>28 × 14 = (28 × 4) + (28 × 10) = 112 + 280 = 392.<br>L'école paie <strong>392 €</strong>.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Oublier le zéro de la deuxième ligne.</li>
        <li>Mélanger les retenues de la première et de la deuxième ligne : barre-les quand tu as fini une ligne.</li>
        <li>Oublier un zéro dans le facteur : 208 n'est pas 28.</li>
        <li>Oublier la virgule à la fin du calcul.</li>
      </ul>
      <div class="regle">🔑 Une ligne par rang, un zéro pour les dizaines, deux zéros pour les centaines, puis j'additionne.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Poser une multiplication de deux nombres entiers.</li>
        <li>Multiplier un nombre décimal par un entier plus petit que 10.</li>
        <li>Vérifier avec un ordre de grandeur.</li>
      </ul>`},
    {id: "division-cm1", title: "Multiples, diviseurs et division euclidienne", content: `
      <h4>Multiples et diviseurs</h4>
      <p>42 = 6 × 7. On peut dire :</p>
      <ul>
        <li>42 est un <strong>multiple</strong> de 6 et un multiple de 7 ;</li>
        <li>6 et 7 sont des <strong>diviseurs</strong> de 42.</li>
      </ul>
      <p>Un nombre est multiple d'un autre s'il est dans sa table, même prolongée. Les multiples de 7 sont 0, 7, 14, 21, 28… Ils n'ont pas de fin.</p>
      <h4>Reconnaître les multiples de 2, 5 et 10</h4>
      <table><tr><th>Multiple de</th><th>Le chiffre des unités est</th><th>Exemples</th></tr>
        <tr><td>2 (nombre pair)</td><td>0, 2, 4, 6 ou 8</td><td>38 ; 1 250</td></tr>
        <tr><td>5</td><td>0 ou 5</td><td>75 ; 340</td></tr>
        <tr><td>10</td><td>0</td><td>90 ; 4 310</td></tr>
      </table>
      <p>Un nombre qui n'est pas pair est <strong>impair</strong> : il finit par 1, 3, 5, 7 ou 9. Pour les autres nombres (3, 4, 6, 7, 8, 9), je fais la division : si le reste est 0, c'est un multiple.</p>
      <div class="exemple">96 est-il un multiple de 8 ? 96 = 80 + 16 = (10 × 8) + (2 × 8) = 12 × 8. Oui.<br>58 est-il un multiple de 7 ? 7 × 8 = 56 et 7 × 9 = 63. Non.</div>
      <h4>La division euclidienne</h4>
      <p>Diviser, c'est chercher <strong>combien dans chaque part</strong> (partage) ou <strong>combien de paquets</strong> (groupement).</p>
      <p>Dans 74 ÷ 6, on cherche combien de fois 6 dans 74 : 12 fois, et il reste 2.</p>
      <ul>
        <li><strong>Dividende</strong> : 74, le nombre à diviser.</li>
        <li><strong>Diviseur</strong> : 6.</li>
        <li><strong>Quotient</strong> : 12.</li>
        <li><strong>Reste</strong> : 2. Il est toujours <strong>plus petit que le diviseur</strong>.</li>
      </ul>
      <div class="regle">🔑 Dividende = (diviseur × quotient) + reste, avec reste &lt; diviseur. Ici : 74 = (6 × 12) + 2.</div>
      <h4>Poser la division : 9 456 ÷ 7</h4>
      <ul>
        <li>Milliers : en 9, combien de fois 7 ? 1 fois. 9 − 7 = 2.</li>
        <li>J'abaisse 4 : en 24, combien de fois 7 ? 3 fois (21). 24 − 21 = 3.</li>
        <li>J'abaisse 5 : en 35, combien de fois 7 ? 5 fois. 35 − 35 = 0.</li>
        <li>J'abaisse 6 : en 6, combien de fois 7 ? 0 fois. J'écris <strong>0</strong> au quotient. Reste 6.</li>
      </ul>
      <p>Quotient : <strong>1 350</strong>. Reste : <strong>6</strong>. Vérification : 7 × 1 350 + 6 = 9 450 + 6 = 9 456.</p>
      <h4>Estimer le quotient</h4>
      <p>Je cherche un nombre proche, facile à diviser. 597 ÷ 2 : environ 600 ÷ 2 = 300. Je peux aussi compter les chiffres du quotient : dans 9 456 ÷ 7, je commence par les milliers, donc le quotient a 4 chiffres.</p>
      <h4>Que faire du reste ?</h4>
      <p>La réponse dépend de la question.</p>
      <div class="exemple">On range 2 458 œufs dans des boîtes de 6. 2 458 = (409 × 6) + 4.<br>Combien de boîtes <strong>pleines</strong> ? 409. Combien d'œufs restent ? 4.<br>Combien de boîtes pour <strong>tout ranger</strong> ? 410, car il faut une boîte de plus pour les 4 œufs.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Un reste plus grand que le diviseur : le quotient est trop petit, recommence.</li>
        <li>Oublier un zéro au quotient : 1 350 n'est pas 135.</li>
        <li>Confondre : 5 est un diviseur de 20, et 20 est un multiple de 5.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Dire si un nombre est multiple ou diviseur d'un autre (jusqu'à 10).</li>
        <li>Poser une division par un nombre à un chiffre et la vérifier.</li>
        <li>Interpréter le reste dans un problème.</li>
      </ul>`},
    {id: "fractions-cm1", title: "Comprendre et placer les fractions", content: `
      <h4>Qu'est-ce qu'une fraction ?</h4>
      <p>On partage une unité en <strong>parts égales</strong>. La fraction dit combien de parts on prend.</p>
      <div class="exemple">3/4 (trois quarts) : l'unité est partagée en 4 parts égales, on en prend 3.</div>
      <ul>
        <li>Le nombre du bas est le <strong>dénominateur</strong> : en combien de parts égales on partage l'unité.</li>
        <li>Le nombre du haut est le <strong>numérateur</strong> : combien de parts on prend.</li>
      </ul>
      <p>Une fraction est un <strong>nombre</strong> : on peut la placer sur une droite, la comparer, l'additionner. Elle se glisse entre les nombres entiers.</p>
      <p>Elle sert aussi à <strong>mesurer</strong> quand les entiers ne suffisent pas.</p>
      <div class="exemple">Je mesure un ruban avec une bande unité pliée en 4. Le ruban a la longueur d'une bande entière et de 3 quarts de bande. Il mesure 1 + 3/4, c'est-à-dire <strong>7/4</strong> de la bande unité.</div>
      <h4>Lire une fraction</h4>
      <p>1/2 : un demi ; 1/3 : un tiers ; 1/4 : un quart. Ensuite, on ajoute « ième » : 1/5, un cinquième ; 3/8, trois huitièmes ; 7/10, sept dixièmes ; 5/12, cinq douzièmes ; 9/100, neuf centièmes.</p>
      <h4>Une fraction et la fraction unité</h4>
      <p>7/4, c'est 7 fois un quart : 7/4 = 7 × 1/4 = 1/4 + 1/4 + 1/4 + 1/4 + 1/4 + 1/4 + 1/4.</p>
      <h4>Plus petite, égale ou plus grande que 1</h4>
      <ul>
        <li>Numérateur plus petit que le dénominateur : fraction <strong>plus petite que 1</strong>. 3/4 &lt; 1</li>
        <li>Numérateur égal au dénominateur : fraction <strong>égale à 1</strong>. 4/4 = 1</li>
        <li>Numérateur plus grand que le dénominateur : fraction <strong>plus grande que 1</strong>. 7/4 &gt; 1</li>
      </ul>
      <h4>Écrire avec un entier et une fraction plus petite que 1</h4>
      <p>Je cherche combien d'unités entières il y a dans la fraction, avec une division.</p>
      <div class="exemple">21/8 : en 21, il y a 2 fois 8 (16), et il reste 5. Donc 21/8 = 2 + 5/8.<br>7/4 : en 7, il y a 1 fois 4, et il reste 3. Donc 7/4 = 1 + 3/4.</div>
      <p>Dans l'autre sens, je transforme l'entier en fraction.</p>
      <div class="exemple">2 + 2/3 : une unité = 3/3, donc 2 = 6/3. 2 + 2/3 = 6/3 + 2/3 = <strong>8/3</strong>.</div>
      <h4>Encadrer entre deux entiers qui se suivent</h4>
      <p>21/8 = 2 + 5/8, donc 2 &lt; 21/8 &lt; 3. De même, 16/3 = 5 + 1/3, donc 5 &lt; 16/3 &lt; 6.</p>
      <h4>Placer sur une demi-droite graduée</h4>
      <p>1) Je partage chaque unité en autant de parts égales que le dénominateur. 2) Je compte les parts à partir de 0.</p>
      <div class="exemple">Pour 7/2 : chaque unité est partagée en 2. J'avance de 7 demis. J'arrive au milieu entre 3 et 4, car 7/2 = 3 + 1/2.</div>
      <p>Sur une droite partagée en dixièmes, 37/10 = 3 + 7/10 : je vais à 3, puis j'avance de 7 petites graduations.</p>
      <h4>Des fractions égales</h4>
      <p>Une même quantité peut s'écrire de plusieurs façons. Si je multiplie le numérateur et le dénominateur par le même nombre, la fraction reste égale.</p>
      <div class="exemple">1/2 = 2/4 = 4/8 ; 3/4 = 6/8 ; 3/2 = 6/4 ; 1/10 = 10/100</div>
<div class="exemple">Trouver le nombre manquant : ?/6 = 5/3.<br>6, c'est 2 fois 3. Je multiplie aussi le numérateur par 2 : 2 × 5 = 10. Donc <strong>10/6 = 5/3</strong>.<br>?/12 = 3/4 : 12, c'est 3 fois 4, et 3 × 3 = 9. Donc <strong>9/12 = 3/4</strong>.</div>
      <p>Imagine une tarte : une moitié, c'est autant que deux quarts.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Les parts doivent être <strong>égales</strong>. Une figure coupée en 4 morceaux différents ne montre pas des quarts.</li>
        <li>Inverser haut et bas : 4/3 est plus grand que 1, 3/4 est plus petit que 1.</li>
        <li>Compter les traits au lieu des intervalles sur la droite.</li>
      </ul>
      <div class="regle">🔑 En bas : en combien de parts on partage l'unité. En haut : combien de parts on prend.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Lire, écrire et représenter une fraction, même plus grande que 1.</li>
        <li>L'écrire comme un entier plus une fraction, et inversement.</li>
        <li>L'encadrer entre deux entiers et la placer sur une droite.</li>
      </ul>`},
    {id: "fractions-calcul-cm1", title: "Comparer et calculer avec des fractions", content: `
      <p>En CM1, les dénominateurs ne dépassent pas 20, sauf pour les fractions décimales comme 7/100.</p>
      <h4>Comparer : même dénominateur</h4>
      <p>Les parts ont la même taille. La plus grande fraction est celle qui a le plus grand numérateur : 5/8 &gt; 3/8.</p>
      <h4>Comparer : même numérateur</h4>
      <p>On prend le même nombre de parts. Plus le dénominateur est grand, plus les parts sont <strong>petites</strong>.</p>
      <div class="exemple">5/12 et 5/8 : un douzième est plus petit qu'un huitième. Donc 5/12 &lt; 5/8.</div>
      <h4>Comparer : dénominateurs différents</h4>
      <p>Si un dénominateur est un multiple de l'autre, je transforme une fraction pour avoir le <strong>même dénominateur</strong>.</p>
      <div class="exemple">7/4 et 19/12 : 12 = 3 × 4, donc 7/4 = 21/12. Comme 21/12 &gt; 19/12, on a 7/4 &gt; 19/12.</div>
      <p>On peut aussi comparer à 1 : 4/5 &lt; 1 et 9/8 &gt; 1, donc 4/5 &lt; 9/8.</p>
      <h4>Additionner et soustraire : même dénominateur</h4>
      <p>J'ajoute ou je soustrais les <strong>numérateurs</strong>. Le dénominateur ne change pas.</p>
      <div class="exemple">2/7 + 3/7 = 5/7 (deux septièmes plus trois septièmes font cinq septièmes)<br>9/10 − 4/10 = 5/10 = 1/2</div>
      <h4>Additionner et soustraire : dénominateurs différents</h4>
      <p>1) J'écris les deux fractions avec le même dénominateur. 2) Je calcule avec les numérateurs.</p>
      <div class="exemple">3/2 + 7/4 : 3/2 = 6/4. Donc 6/4 + 7/4 = <strong>13/4</strong> = 3 + 1/4.<br>5/6 − 1/12 : 5/6 = 10/12. Donc 10/12 − 1/12 = <strong>9/12</strong> = 3/4.<br>11/4 − 7/20 : 11/4 = 55/20. Donc 55/20 − 7/20 = <strong>48/20</strong>.</div>
      <h4>Ajouter un entier</h4>
      <p>Je transforme l'entier en fraction : 1 − 3/8 = 8/8 − 3/8 = 5/8.</p>
      <h4>Prendre une fraction d'une quantité</h4>
      <p>Prendre <strong>un tiers</strong>, c'est partager en 3 parts égales et prendre une part. Pour 1/3, je divise par 3 ; pour 1/4, je divise par 4.</p>
      <div class="exemple">1/3 de 12 œufs : 12 ÷ 3 = <strong>4 œufs</strong>.<br>1/10 de 500 g : 500 ÷ 10 = <strong>50 g</strong>.<br>1/5 de 60 kg : 60 ÷ 5 = <strong>12 kg</strong>.</div>
      <div class="exemple">1/4 de 100 m : 100 ÷ 4 = <strong>25 m</strong>.<br>1/2 de 30 élèves : 30 ÷ 2 = <strong>15 élèves</strong>.</div>
      <p>En CM1, on prend une seule part : 1/2, 1/3, 1/4, 1/5, 1/10… En CM2, tu apprendras à en prendre plusieurs, comme 2/3 ou 3/4 d'une quantité.</p>
      <h4>Un problème résolu</h4>
      <div class="exemple">Une bouteille contient 1 litre de jus. On verse 1/4 de litre, puis 3/8 de litre. Quelle fraction reste-t-il ?<br>Versé : 1/4 + 3/8 = 2/8 + 3/8 = 5/8.<br>Reste : 8/8 − 5/8 = 3/8. Il reste <strong>3/8 de litre</strong>.</div>
<div class="exemple">Un ruban rouge mesure 52/10 cm. Un ruban bleu mesure 4 + 9/10 cm. Lequel est le plus long, et de combien ?<br>4 = 40/10, donc 4 + 9/10 = 49/10.<br>52/10 &gt; 49/10 : le ruban <strong>rouge</strong> est le plus long.<br>Écart : 52/10 − 49/10 = <strong>3/10 de cm</strong>.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Ne jamais additionner les dénominateurs : 1/4 + 1/4 = 2/4, et non 2/8.</li>
        <li>Croire que 1/8 est plus grand que 1/4 parce que 8 &gt; 4. C'est l'inverse : les parts sont plus petites.</li>
        <li>Une fraction d'une quantité dépend de la quantité : la moitié d'un petit gâteau n'est pas la moitié d'un grand.</li>
      </ul>
      <div class="regle">🔑 Pour comparer, ajouter ou soustraire : je mets d'abord au même dénominateur. Ensuite, je travaille sur les numérateurs.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Comparer deux fractions et expliquer ta méthode.</li>
        <li>Additionner et soustraire des fractions.</li>
        <li>Calculer un demi, un tiers, un quart, un dixième… d'une quantité ou d'une mesure.</li>
      </ul>`},
    {id: "decimaux-cm1", title: "Fractions décimales et nombres décimaux", content: `
      <h4>Les fractions décimales</h4>
      <p>Une <strong>fraction décimale</strong> a pour dénominateur 10, 100, 1 000… En CM1, on va jusqu'aux centièmes.</p>
      <ul>
        <li>Je partage l'unité en 10 : chaque part est un <strong>dixième</strong>, 1/10.</li>
        <li>Je partage un dixième en 10 : chaque part est un <strong>centième</strong>, 1/100.</li>
      </ul>
      <p>À retenir : 1 = 10/10 = 100/100 et 1/10 = 10/100.</p>
      <h4>L'écriture à virgule</h4>
      <p>La virgule se place juste après le chiffre des unités.</p>
      <table><tr><th>Dizaines</th><th>Unités</th><th>,</th><th>Dixièmes</th><th>Centièmes</th></tr>
        <tr><td>1</td><td>7</td><td>,</td><td>4</td><td>8</td></tr>
      </table>
      <div class="exemple">17,48 = 10 + 7 + 4/10 + 8/100 = 17 + 48/100 = 1748/100<br>On lit « dix-sept virgule quarante-huit » ou « dix-sept unités et quarante-huit centièmes ».</div>
      <h4>Passer d'une écriture à l'autre</h4>
      <div class="exemple">417/100 : 400/100 font 4 unités, il reste 17/100. Donc 417/100 = 4 + 17/100 = <strong>4,17</strong>.<br>Je peux décomposer encore : 17/100 = 1/10 + 7/100. Donc 417/100 = 4 + 1/10 + 7/100.<br>26/10 = 2 + 6/10 = <strong>2,6</strong>.<br>5/100 = <strong>0,05</strong> : zéro dixième et cinq centièmes.</div>
      <h4>Les zéros utiles et inutiles</h4>
      <p>2,6 = 2,60, car 6 dixièmes = 60 centièmes. Un zéro tout à droite après la virgule ne change rien. Mais 2,06 est différent de 2,6.</p>
      <h4>Partie entière et arrondi à l'unité</h4>
      <p>La <strong>partie entière</strong> est le nombre d'unités entières : celle de 135,78 est 135.</p>
      <p>Pour <strong>arrondir à l'entier</strong>, je regarde le chiffre des dixièmes : 0, 1, 2, 3, 4, je garde la partie entière ; 5, 6, 7, 8, 9, je prends l'entier suivant.</p>
      <div class="exemple">5,78 s'arrondit à 6 ; 3,5 s'arrondit à 4 ; 12,39 s'arrondit à 12.</div>
      <h4>Comparer</h4>
      <p>1) Je compare les parties entières. 2) Si elles sont égales, je compare les dixièmes. 3) S'ils sont égaux, je compare les centièmes.</p>
      <div class="exemple">4,52 et 4,7 : même partie entière ; 5 dixièmes &lt; 7 dixièmes. Donc 4,52 &lt; 4,7.<br>On peut aussi écrire 4,7 = 4,70 et voir que 52 centièmes &lt; 70 centièmes.</div>
      <h4>Comparer et ranger des fractions décimales</h4>
      <p>J'écris tout en centièmes, car 1/10 = 10/100.</p>
      <div class="exemple">3/10 et 27/100 : 3/10 = 30/100, et 30/100 &gt; 27/100. Donc 3/10 &gt; 27/100.<br>Ordre croissant : 27/100 &lt; 3/10 &lt; 105/100 &lt; 12/10 (soit 27, 30, 105 et 120 centièmes).<br>Encadrer entre deux entiers : 417/100 = 4 + 17/100, donc 4 &lt; 417/100 &lt; 5.<br>Intercaler entre 3/10 et 4/10 : 35/100 convient, car 30/100 &lt; 35/100 &lt; 40/100.</div>
      <h4>Encadrer et intercaler</h4>
      <p>Entre deux entiers : 17 &lt; 17,48 &lt; 18. Entre deux nombres décimaux, on peut toujours en trouver un autre : entre 2,9 et 3, il y a 2,95 ; entre 1,9 et 2, il y a 1,91.</p>
      <h4>Placer sur une demi-droite graduée</h4>
      <p>Entre 2 et 3, je partage en 10 : chaque graduation vaut 0,1. Le nombre 2,8 est à la 8e graduation après 2. La fraction décimale 28/10 se place au même endroit, car 28/10 = 2 + 8/10 = 2,8. Pour placer 2,83, je partage encore l'espace entre 2,8 et 2,9 en 10 centièmes.</p>
      <h4>Dans la vie</h4>
      <p>1 € = 100 centimes, donc 7,05 € = 7 € et 5 centimes. 1 m = 100 cm, donc 1,61 m = 1 m et 61 cm.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Le nombre qui a le plus de chiffres n'est pas toujours le plus grand : 4,52 a plus de chiffres que 4,7, mais il est plus petit.</li>
        <li>Après 3,9, en avançant de 0,1, vient 4, et non 3,10.</li>
        <li>Ne confonds pas <strong>dizaine</strong> et <strong>dixième</strong>, <strong>centaine</strong> et <strong>centième</strong>.</li>
      </ul>
      <div class="regle">🔑 Après la virgule : d'abord les dixièmes, puis les centièmes. Chaque rang est 10 fois plus petit que celui de gauche.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Passer de la fraction décimale à l'écriture à virgule, et inversement.</li>
        <li>Donner la partie entière et l'arrondi à l'entier.</li>
        <li>Comparer, ranger, encadrer, intercaler et placer des décimaux.</li>
      </ul>`},
    {id: "problemes-cm1", title: "Résoudre des problèmes", content: `
      <h4>La méthode en quatre étapes</h4>
      <ul>
        <li><strong>1. Comprendre</strong> : je lis deux fois et je raconte l'histoire avec mes mots. Qu'est-ce que je sais ? Qu'est-ce que je cherche ?</li>
        <li><strong>2. Modéliser</strong> : je fais un schéma en barres et je choisis l'opération.</li>
        <li><strong>3. Calculer</strong> : de tête, en ligne ou en posant.</li>
        <li><strong>4. Répondre</strong> : j'écris une phrase avec l'unité et je me demande si c'est possible.</li>
      </ul>
      <p>Questions à se poser à la fin : « J'ai trouvé plus de jetons rouges que de jetons en tout, est-ce possible ? » Non ! « Une voiture de 4,5 m de long, est-ce possible ? » Oui. « 800 km entre Paris et New York ? » Non, c'est presque 6 000 km.</p>
      <h4>Problèmes d'addition et de soustraction</h4>
      <p><strong>Parties et tout.</strong> Tout = partie 1 + partie 2. Si je cherche une partie, je soustrais.</p>
      <div class="exemple">Un panier de fruits pèse 6 kg. Il contient 3,4 kg de pommes et des poires. Masse des poires : 6 − 3,4 = <strong>2,6 kg</strong>.</div>
      <p><strong>Comparaison.</strong> On connaît l'écart : « de plus », « de moins ».</p>
      <div class="exemple">Alix mesure 1,61 m. C'est 13 cm de plus que Bruno. Bruno est plus petit : 161 − 13 = 148. Bruno mesure <strong>1,48 m</strong>.</div>
      <p>Attention : l'énoncé dit « de plus », et pourtant on soustrait. Le schéma évite ce piège.</p>
      <h4>Problèmes de multiplication et de division</h4>
      <ul>
        <li><strong>Le tout</strong> : 8 boîtes de 24 craies. 8 × 24 = 192 craies.</li>
        <li><strong>La valeur d'une part</strong> : 75 billes pour 5 enfants. 75 ÷ 5 = 15 billes chacun.</li>
        <li><strong>Le nombre de parts</strong> : 75 billes en sachets de 3. 75 ÷ 3 = 25 sachets.</li>
      </ul>
      <p><strong>Comparaison : « fois plus », « fois moins ».</strong></p>
      <div class="exemple">Un livre coûte 7 €. Un jeu coûte 4 fois plus. Le jeu coûte 4 × 7 = <strong>28 €</strong>.<br>Un ruban mesure 60 cm. C'est 3 fois plus qu'un fil. Le fil mesure 60 ÷ 3 = <strong>20 cm</strong>.</div>
      <p>« 4 de plus », c'est + 4. « 4 fois plus », c'est × 4.</p>
      <h4>Problèmes à plusieurs étapes</h4>
      <p>Je cherche la question cachée : ce qu'il faut trouver d'abord.</p>
      <div class="exemple">Léo a 25,60 €. Lucie a 7,55 € de plus. Combien ont-ils ensemble ?<br>Étape 1, Lucie : 25,60 + 7,55 = 33,15 €.<br>Étape 2, ensemble : 25,60 + 33,15 = <strong>58,75 €</strong>.</div>
      <div class="exemple">On achète 3 pains de 210 g et 2 bouteilles de 1,6 kg. Quelle masse porte-t-on ?<br>Pains : 3 × 210 = 630 g. Bouteilles : 2 × 1,6 = 3,2 kg = 3 200 g.<br>Total : 630 + 3 200 = <strong>3 830 g</strong>, soit 3,83 kg.</div>
      <h4>Compter toutes les possibilités</h4>
      <p>Je fais une liste organisée, un tableau ou un arbre, pour n'oublier personne.</p>
      <div class="exemple">6 tee-shirts et 3 pantalons : combien de tenues ? Chaque tee-shirt va avec 3 pantalons. 6 × 3 = <strong>18 tenues</strong>.</div>
<p>Avec deux dés à 4 faces, quels totaux peut-on obtenir ? Je fais un tableau d'addition.</p><table><tr><th>+</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td><strong>1</strong></td><td>2</td><td>3</td><td>4</td><td>5</td></tr><tr><td><strong>2</strong></td><td>3</td><td>4</td><td>5</td><td>6</td></tr><tr><td><strong>3</strong></td><td>4</td><td>5</td><td>6</td><td>7</td></tr><tr><td><strong>4</strong></td><td>5</td><td>6</td><td>7</td><td>8</td></tr></table><p>Les totaux possibles vont de 2 à 8 : il y en a <strong>7</strong>.</p><div class="exemple">Je choisis 2 boules de glace parmi vanille, fraise et citron. Je peux prendre deux fois le même parfum. « Vanille et fraise » ou « fraise et vanille », c'est pareil.<br>Avec vanille : vanille-vanille, vanille-fraise, vanille-citron.<br>Sans vanille : fraise-fraise, fraise-citron. Il reste citron-citron.<br>3 + 2 + 1 = <strong>6 choix</strong>.</div>
      <h4>Chercher la meilleure solution</h4>
      <p>Je cherche le plus grand ou le plus petit nombre possible en respectant toutes les conditions.</p>
      <div class="exemple">Un bracelet demande 1 fil, 5 perles blanches et 3 perles rouges. J'ai 10 fils, 48 perles blanches et 25 rouges. Combien de bracelets au plus ?<br>Fils : 10. Blanches : 48 ÷ 5, donc 9. Rouges : 25 ÷ 3, donc 8.<br>Ce qui manque en premier décide : <strong>8 bracelets</strong>.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Choisir l'opération à cause d'un seul mot de l'énoncé.</li>
        <li>Mélanger les unités : tout mettre en g, ou tout en kg.</li>
        <li>S'arrêter avant la dernière étape.</li>
      </ul>
      <div class="regle">🔑 Un schéma en barres montre ce que je connais et ce que je cherche.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Résoudre des problèmes en une, deux ou trois étapes.</li>
        <li>Représenter un problème par un schéma et vérifier que la réponse est possible.</li>
      </ul>`},
    {id: "algebre-cm1", title: "Nombres inconnus, programmes de calcul et suites", content: `
      <h4>Le signe égal</h4>
      <p>Le signe <strong>=</strong> veut dire que les deux côtés ont la <strong>même valeur</strong>, comme une balance en équilibre. Il ne veut pas dire « écris le résultat ».</p>
      <div class="exemple">144 + 7 = 142 + 9, car 151 = 151.</div>
      <h4>Trouver le nombre manquant</h4>
      <p>Je calcule le côté que je connais, puis je cherche ce qui manque.</p>
      <ul>
        <li>347 = 20 + … : 347 − 20 = <strong>327</strong>.</li>
        <li>748 + … = 1 200 : 1 200 − 748 = <strong>452</strong>.</li>
        <li>178 − … = 6 × 8 : 6 × 8 = 48, et 178 − 48 = <strong>130</strong>.</li>
        <li>24 × 5 = … × 10 : 24 × 5 = 120, et 120 = <strong>12</strong> × 10.</li>
        <li>28 − 18 = … × 5 : 10 = <strong>2</strong> × 5.</li>
      </ul>
      <p>On peut aussi raisonner sans calculer. 142 − 14 = … − 17 : on enlève 3 de plus à droite, donc il faut partir de 3 de plus : <strong>145</strong>.</p>
      <h4>Un symbole pour un nombre inconnu</h4>
      <p>On peut remplacer un nombre qu'on ne connaît pas par une lettre ou un dessin. Le même symbole cache toujours le même nombre.</p>
      <div class="exemple">3 × (2 + N) = 27. Combien vaut N ?<br>3 × 9 = 27, donc 2 + N = 9. Alors <strong>N = 7</strong>.</div>
      <div class="exemple">2 paires de ciseaux et 3 stylos coûtent 20 €. Avec C pour une paire de ciseaux et S pour un stylo, j'écris : C + C + S + S + S = 20.<br>Si un stylo coûte 2 €, les 3 stylos coûtent 6 €. Il reste 14 € pour 2 paires : <strong>C = 7</strong>.</div>
      <div class="exemple">Un tee-shirt coûte 12 €, la livraison coûte 5 €. Pour N tee-shirts, le prix est (N × 12) + 5. Pour 4 tee-shirts : (4 × 12) + 5 = <strong>53 €</strong>.</div>
      <h4>Avec un schéma en barres</h4>
      <div class="exemple">Je pense à un nombre. Son triple plus 7 donne 100. Quel est ce nombre ?<br>Je dessine 3 barres égales et un morceau de 7. Le tout mesure 100.<br>Les 3 barres : 100 − 7 = 93. Une barre : 93 ÷ 3 = <strong>31</strong>.</div>
      <h4>Deux inconnues</h4>
      <div class="exemple">2 stylos et 1 cahier coûtent 7 €. 2 stylos et 3 cahiers coûtent 13 €.<br>Entre les deux achats, il y a 2 cahiers de plus et 6 € de plus. Un cahier coûte 3 €.<br>Alors 2 stylos coûtent 7 − 3 = 4 €, et un stylo coûte <strong>2 €</strong>.</div>
      <h4>Exécuter un programme de calcul</h4>
      <p>Un <strong>programme de calcul</strong> est une liste d'instructions à suivre dans l'ordre.</p>
      <div class="exemple">Choisis un nombre. Ajoute 2. Multiplie le résultat par 4.<br>Avec 5 : 5 + 2 = 7, puis 7 × 4 = <strong>28</strong>.</div>
      <p>L'ordre compte : si je multiplie avant d'ajouter, j'obtiens (5 × 4) + 2 = 22.</p>
      <p>On peut aussi confier le programme à une machine, avec des blocs (comme dans Scratch) ou avec un <strong>tableur</strong>. C'est pratique pour vérifier, ou pour trouver un nombre très loin dans une suite.</p>
      <h4>Continuer une suite de nombres</h4>
      <p>Je regarde comment passer d'un nombre au suivant, j'écris la <strong>règle</strong>, puis je vérifie sur toute la suite.</p>
      <table><tr><th>Suite</th><th>Règle</th><th>Nombre suivant</th></tr>
        <tr><td>3 ; 7 ; 11 ; 15</td><td>ajouter 4</td><td>19</td></tr>
        <tr><td>4 ; 12 ; 36 ; 108</td><td>multiplier par 3</td><td>324</td></tr>
        <tr><td>80 ; 85 ; 83 ; 88 ; 86</td><td>ajouter 5, puis enlever 2</td><td>91</td></tr>
        <tr><td>1 ; 2 ; 6 ; 7 ; 11 ; 12</td><td>ajouter 1, puis ajouter 4</td><td>16</td></tr>
      </table>
      <h4>Suites de motifs</h4>
      <p>Un motif peut grandir à chaque étape. Je fais un tableau : numéro de l'étape et nombre d'éléments.</p>
      <div class="exemple">Étape 1 : 4 carrés. Étape 2 : 7 carrés. Étape 3 : 10 carrés. On ajoute 3 carrés à chaque fois.<br>Étape 4 : 13 carrés. Étape 5 : <strong>16 carrés</strong>.</div>
      <p>Parfois, l'augmentation change : 1, 3, 6, 10. On ajoute 2, puis 3, puis 4. Ensuite, on ajoute 5 : 15.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Écrire le résultat dans le trou sans regarder l'autre côté : dans 8 + 4 = … + 5, la réponse est 7, pas 12.</li>
        <li>Trouver une règle avec deux nombres seulement. Vérifie avec tous les autres.</li>
      </ul>
      <div class="regle">🔑 Les deux côtés du signe égal valent toujours autant. Je remplace le trou par ma réponse pour vérifier.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Compléter une égalité à trou et trouver la valeur d'un symbole.</li>
        <li>Exécuter un programme de calcul.</li>
        <li>Trouver la règle d'une suite et la poursuivre.</li>
      </ul>`},
    {id: "mesures-cm1", title: "Longueurs, masses et contenances", content: `
      <h4>Le sens des préfixes</h4>
      <table><tr><th>kilo</th><th>hecto</th><th>déca</th><th>unité</th><th>déci</th><th>centi</th><th>milli</th></tr>
        <tr><td>1 000 fois</td><td>100 fois</td><td>10 fois</td><td>1</td><td>un dixième</td><td>un centième</td><td>un millième</td></tr>
        <tr><td>km</td><td>hm</td><td>dam</td><td>m</td><td>dm</td><td>cm</td><td>mm</td></tr>
        <tr><td>kg</td><td>hg</td><td>dag</td><td>g</td><td>dg</td><td>cg</td><td>mg</td></tr>
        <tr><td></td><td>hL</td><td>daL</td><td>L</td><td>dL</td><td>cL</td><td>mL</td></tr>
      </table>
      <p>Chaque unité vaut 10 fois celle qui est juste à sa droite. Pour les masses lourdes, il y a aussi la <strong>tonne</strong> (t).</p>
      <h4>Les relations à savoir par cœur</h4>
      <ul>
        <li><strong>Longueurs</strong> : 1 km = 1 000 m ; 1 m = 10 dm = 100 cm = 1 000 mm ; 1 dm = 10 cm ; 1 cm = 10 mm.</li>
        <li><strong>Masses</strong> : 1 t = 1 000 kg ; 1 kg = 1 000 g = 10 hg ; 1 g = 1 000 mg.</li>
        <li><strong>Contenances</strong> : 1 hL = 100 L ; 1 L = 10 dL = 100 cL = 1 000 mL ; 1 cL = 10 mL.</li>
      </ul>
      <h4>Changer d'unité en raisonnant</h4>
      <p>Je pars toujours d'une relation que je connais.</p>
      <div class="exemple">3,5 m en cm : 1 m = 100 cm. 3 m = 300 cm et 0,5 m = 50 cm. Donc 3,5 m = <strong>350 cm</strong>.<br>1 600 m en km : 1 000 m = 1 km et 600 m = 0,6 km. Donc <strong>1,6 km</strong>.<br>6,2 t en kg : 6 000 kg + 200 kg = <strong>6 200 kg</strong>.<br>23 dL en L : 20 dL = 2 L et 3 dL = 0,3 L. Donc <strong>2,3 L</strong>.<br>6,4 L en cL : 600 cL + 40 cL = <strong>640 cL</strong>.</div>
<p>Certaines unités sont plus rares : 1 dam = 10 m ; 1 dag = 10 g ; 1 g = 100 cg. La méthode ne change pas.</p><div class="exemple">5,3 m + 0,62 dam : 0,62 dam = 6,2 m. 5,3 + 6,2 = <strong>11,5 m</strong>.<br>8 g + 7 cg : 800 cg + 7 cg = 807 cg = <strong>8,07 g</strong>.<br>Ranger 45 m ; 62,5 cm ; 0,3 km ; 3,1 dam. En mètres : 45 ; 0,625 ; 300 ; 31.<br>Donc <strong>62,5 cm &lt; 3,1 dam &lt; 45 m &lt; 0,3 km</strong>.</div>
      <p>Avec des fractions : 1/2 km = 500 m ; 3/4 m = 75 cm ; 1/4 kg = 250 g ; 1/2 t = 500 kg ; 1/2 L = 50 cL.</p>
      <h4>Choisir la bonne unité</h4>
      <table><tr><th>Je mesure</th><th>Unité</th></tr>
        <tr><td>la distance entre deux villes</td><td>km</td></tr>
        <tr><td>la hauteur d'une porte</td><td>m</td></tr>
        <tr><td>la longueur d'un crayon</td><td>cm</td></tr>
        <tr><td>l'épaisseur d'une pièce de monnaie</td><td>mm</td></tr>
        <tr><td>la masse d'un camion</td><td>t</td></tr>
        <tr><td>la masse d'un enfant</td><td>kg</td></tr>
        <tr><td>la masse d'une lettre</td><td>g</td></tr>
        <tr><td>une cuillère de sirop</td><td>mL</td></tr>
        <tr><td>un arrosoir</td><td>L</td></tr>
      </table>
      <h4>Des repères pour estimer</h4>
      <ul>
        <li>Longueurs : une porte fait environ 2 m de haut ; une règle d'écolier mesure souvent 20 ou 30 cm ; de Paris à Lyon, il y a environ 400 km en ligne droite ; du nord au sud, la France métropolitaine mesure environ 1 000 km.</li>
        <li>Masses : un litre d'eau pèse 1 kg ; une petite voiture pèse environ 1 t ; un trombone pèse à peu près 1 g.</li>
        <li>Contenances : un verre contient environ 20 cL ; une grande bouteille d'eau 1,5 L ; une cuillère à café environ 5 mL.</li>
      </ul>
      <h4>Mesurer</h4>
      <p>J'utilise une règle graduée ou un mètre pour les longueurs, une balance pour les masses, un verre gradué pour les contenances. Sur une règle, je place le <strong>0</strong> au début de l'objet, pas le bord de la règle.</p>
      <h4>Comparer et calculer</h4>
      <p>Avant de comparer ou de calculer, je mets tout dans la <strong>même unité</strong>.</p>
      <div class="exemple">Qui est le plus long : 2,15 m ou 208 cm ? 2,15 m = 215 cm. Donc 2,15 m &gt; 208 cm.<br>Le plus lourd : 0,8 kg ou 750 g ? 0,8 kg = 800 g. Donc 0,8 kg &gt; 750 g.<br>Qui contient le plus : 3 dL ou 33 cL ? 3 dL = 30 cL. Donc 3 dL &lt; 33 cL.<br>Un sac pèse 1,2 kg. J'ajoute 350 g. 1 200 + 350 = <strong>1 550 g</strong>, soit 1,55 kg.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Le plus grand nombre n'est pas toujours la plus grande mesure : 80 cm &lt; 2 m.</li>
        <li>Une boîte grosse n'est pas forcément lourde : taille et masse sont deux choses différentes.</li>
        <li>Une réponse sans unité est incomplète.</li>
      </ul>
      <div class="regle">🔑 Kilo = 1 000, centi = un centième, milli = un millième. Ces mots aident à retrouver les relations.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Choisir une unité, estimer et mesurer.</li>
        <li>Changer d'unité à partir d'une relation connue.</li>
        <li>Comparer des mesures et résoudre des problèmes.</li>
      </ul>`},
    {id: "perimetre-aire-cm1", title: "Périmètre et aire", content: `
      <h4>Deux mesures différentes</h4>
      <ul>
        <li>Le <strong>périmètre</strong> est la <strong>longueur du contour</strong> d'une figure. Il se mesure en mm, cm, m, km. Exemple : la longueur de la clôture autour d'un jardin.</li>
        <li>L'<strong>aire</strong> est la <strong>mesure de la surface</strong>, l'intérieur de la figure. Exemple : la place que prend l'herbe dans le jardin.</li>
      </ul>
      <h4>Calculer un périmètre</h4>
      <p>Pour un polygone : 1) je mesure chaque côté avec la règle graduée ; 2) je mets tout dans la même unité ; 3) j'additionne <strong>tous</strong> les côtés.</p>
      <div class="exemple">Un triangle a des côtés de 3 cm, 4,5 cm et 6 cm.<br>Périmètre : 3 + 4,5 + 6 = <strong>13,5 cm</strong>.</div>
      <p>Quand des côtés sont égaux, je peux aller plus vite :</p>
      <ul>
        <li><strong>Carré</strong> : 4 côtés égaux. Côté de 5 cm : 4 × 5 = 20 cm.</li>
        <li><strong>Losange</strong> : 4 côtés égaux aussi. Même calcul.</li>
        <li><strong>Rectangle</strong> : 2 longueurs et 2 largeurs. Pour 8 cm et 3 cm : (2 × 8) + (2 × 3) = 16 + 6 = 22 cm, ou 2 × (8 + 3) = 22 cm.</li>
        <li><strong>Triangle équilatéral</strong> : 3 côtés égaux. Côté de 7 cm : 3 × 7 = 21 cm.</li>
      </ul>
      <h4>Retrouver un côté</h4>
      <div class="exemple">Un carré a un périmètre de 36 cm. Un côté mesure 36 ÷ 4 = <strong>9 cm</strong>.<br>Un rectangle a un périmètre de 30 cm et une longueur de 9 cm. Les deux longueurs font 18 cm. Il reste 30 − 18 = 12 cm pour les deux largeurs. Une largeur mesure <strong>6 cm</strong>.</div>
      <h4>Comparer des aires sans mesurer</h4>
      <ul>
        <li><strong>Superposer</strong> : si une figure entre entièrement dans une autre, son aire est plus petite.</li>
        <li><strong>Découper et recoller</strong> : si je déplace des morceaux sans rien perdre, l'aire ne change pas. Un carré coupé en deux triangles peut former un grand triangle de même aire.</li>
      </ul>
      <h4>Mesurer une aire</h4>
      <p>Je choisis une <strong>unité d'aire</strong>, par exemple un carreau du quadrillage, et je compte combien il en faut pour recouvrir la figure. Deux demi-carreaux font un carreau.</p>
      <div class="exemple">Une figure contient 10 carreaux entiers et 4 demi-carreaux. 4 demis font 2 carreaux. Aire : 10 + 2 = <strong>12 carreaux</strong>.</div>
      <p>Si le bord est courbe, j'<strong>encadre</strong> : je compte les carreaux entièrement dedans, puis tous ceux que la figure touche. Par exemple, l'aire est entre 18 et 36 carreaux.</p>
      <h4>Le centimètre carré</h4>
      <p>Le <strong>centimètre carré</strong>, noté <strong>cm²</strong>, est l'aire d'un carré de 1 cm de côté. Il permet à tout le monde de comparer avec la même unité.</p>
      <div class="exemple">Un rectangle de 5 cm sur 3 cm contient 3 rangées de 5 carrés de 1 cm². 3 × 5 = 15. Son aire est <strong>15 cm²</strong>.</div>
      <p>La forme ne compte pas : une figure de 6 cm² n'est pas forcément un rectangle.</p>
      <h4>Même aire, périmètres différents</h4>
      <table><tr><th>Rectangle</th><th>Aire</th><th>Périmètre</th></tr>
        <tr><td>4 cm sur 3 cm</td><td>12 cm²</td><td>14 cm</td></tr>
        <tr><td>6 cm sur 2 cm</td><td>12 cm²</td><td>16 cm</td></tr>
        <tr><td>12 cm sur 1 cm</td><td>12 cm²</td><td>26 cm</td></tr>
      </table>
      <p>Deux figures peuvent donc avoir la même aire sans avoir le même périmètre. Deux figures peuvent aussi avoir le même périmètre sans avoir la même aire.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Oublier les côtés dont la longueur n'est pas écrite : un rectangle a 4 côtés, même si on n'en donne que 2.</li>
        <li>Compter les carreaux à l'intérieur pour un périmètre. Le périmètre suit le bord.</li>
        <li>Écrire cm pour une aire : il faut cm².</li>
      </ul>
      <div class="regle">🔑 Périmètre : je fais le tour (cm). Aire : je recouvre (cm²).</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Calculer le périmètre d'un polygone avec une règle graduée.</li>
        <li>Retrouver la longueur d'un côté.</li>
        <li>Comparer des aires et les mesurer en carreaux ou en cm².</li>
      </ul>`},
    {id: "durees-cm1", title: "Lire l'heure et calculer des durées", content: `
      <h4>Les unités de temps</h4>
      <ul>
        <li>1 heure (h) = <strong>60 minutes</strong> (min)</li>
        <li>1/2 h = 30 min ; 1/4 h = 15 min ; 3/4 h = 45 min</li>
        <li>1 jour = 24 heures</li>
      </ul>
      <p>Attention : on compte par <strong>60</strong>, pas par 100.</p>
      <h4>Lire une horloge à aiguilles</h4>
      <p>La <strong>petite aiguille</strong> montre les heures. La <strong>grande aiguille</strong> montre les minutes.</p>
      <ul>
        <li>1. Je regarde la petite aiguille : quelle heure vient-elle de dépasser ?</li>
        <li>2. Je regarde la grande aiguille : d'un nombre au suivant, il y a 5 minutes. Sur le 4, c'est 4 × 5 = 20 minutes.</li>
      </ul>
      <div class="exemple">La petite aiguille est entre 8 et 9. La grande est sur le 8 : 8 × 5 = 40. Il est <strong>8 h 40</strong>, ou neuf heures moins vingt.</div>
      <table><tr><th>Grande aiguille sur</th><th>On dit</th><th>Minutes</th></tr>
        <tr><td>3</td><td>et quart</td><td>15</td></tr>
        <tr><td>6</td><td>et demie</td><td>30</td></tr>
        <tr><td>9</td><td>moins le quart</td><td>45</td></tr>
      </table>
      <p>L'après-midi, j'ajoute 12 : 3 heures de l'après-midi = 15 h ; 8 heures du soir = 20 h. Midi = 12 h, minuit = 0 h.</p>
      <h4>Placer les aiguilles</h4>
      <p>Pour 10 h 30, la grande aiguille est sur le 6. La petite est <strong>entre</strong> 10 et 11, au milieu. Elle avance un peu toute l'heure.</p>
      <h4>Instant ou durée ?</h4>
      <p>« Il est 9 h 15 » indique un <strong>instant</strong>. « Le trajet dure 2 h 15 min » indique une <strong>durée</strong>, le temps qui passe entre deux instants.</p>
      <h4>Changer d'unité</h4>
      <div class="exemple">135 min en heures : 120 min = 2 h, reste 15 min. Donc 2 h 15 min.<br>1 h 34 min en minutes : 60 + 34 = 94 min.</div>
      <h4>Calculer une durée : la méthode des sauts</h4>
      <p>Je dessine une ligne du temps et j'avance par étapes faciles, en passant par les heures justes.</p>
      <div class="exemple">De 8 h 52 à 11 h 37<br>8 h 52 à 9 h : 8 min<br>9 h à 11 h : 2 h<br>11 h à 11 h 37 : 37 min<br>Total : 2 h + 8 min + 37 min = <strong>2 h 45 min</strong></div>
      <h4>Trouver l'heure de fin</h4>
      <div class="exemple">Un train part à 7 h 43. Il roule 1 h 34 min, puis encore 52 min. À quelle heure arrive-t-il ?<br>Durée : 1 h 34 min + 52 min = 1 h 86 min = 2 h 26 min.<br>7 h 43 + 2 h 26 min = 9 h 69 min = <strong>10 h 09</strong>.</div>
      <p>Quand les minutes atteignent 60 ou plus, j'enlève 60 minutes et j'ajoute 1 heure.</p>
      <h4>Trouver l'heure de début</h4>
      <p>Je recule dans le temps.</p>
      <div class="exemple">Une coureuse arrive à 12 h 10 après 1 h 17 min de course. Quand est-elle partie ?<br>12 h 10 moins 1 h : 11 h 10. Moins 10 min : 11 h. Encore moins 7 min : <strong>10 h 53</strong>.</div>
      <h4>Comparer des durées</h4>
      <p>Je mets tout dans la même unité : 1 h 20 min = 80 min, donc 1 h 20 min est plus long que 75 min.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Poser une addition d'heures comme un nombre décimal : 1 h 50 + 0 h 20 ne fait pas 1 h 70, mais 2 h 10.</li>
        <li>1,5 h n'est pas 1 h 5 min : c'est une heure et demie, soit 1 h 30 min.</li>
        <li>Lire l'heure suivante : à 8 h 55, la petite aiguille est presque sur le 9, mais il est encore 8 heures passées.</li>
      </ul>
      <div class="regle">🔑 60 minutes font 1 heure. Pour une durée, j'avance par sauts jusqu'aux heures justes.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Lire l'heure et placer les aiguilles.</li>
        <li>Calculer une durée, une heure de départ ou d'arrivée.</li>
        <li>Résoudre un problème de durées en une ou deux étapes.</li>
      </ul>`},
    {id: "droites-angles-cm1", title: "Droites, segments et angles", content: `
      <h4>Le vocabulaire et les notations</h4>
      <table><tr><th>Objet</th><th>Ce que c'est</th><th>Notation</th></tr>
        <tr><td><strong>Point</strong></td><td>un endroit précis, marqué par une petite croix</td><td>A, B, C</td></tr>
        <tr><td><strong>Segment</strong></td><td>un trait droit entre deux extrémités ; on peut le mesurer</td><td>[AB]</td></tr>
        <tr><td><strong>Longueur</strong></td><td>la mesure du segment [AB]</td><td>AB = 5 cm</td></tr>
        <tr><td><strong>Droite</strong></td><td>un trait droit qui ne s'arrête jamais</td><td>(AB) ou (d)</td></tr>
        <tr><td><strong>Demi-droite</strong></td><td>elle part d'un point et continue sans fin d'un seul côté</td><td>[AB)</td></tr>
      </table>
      <p>Tu n'as pas à retenir les parenthèses et les crochets par cœur : l'énoncé dira toujours « le segment [AB] » ou « la droite (AB) ».</p>
      <ul>
        <li>Des points <strong>alignés</strong> sont sur une même droite.</li>
        <li>Le <strong>milieu</strong> d'un segment est le point du segment situé à égale distance des deux extrémités.</li>
        <li>Sur une figure, des segments de même longueur portent la même petite marque. Un petit carré indique un angle droit.</li>
      </ul>
      <h4>Droites perpendiculaires</h4>
      <p>Deux droites <strong>perpendiculaires</strong> se coupent en formant un <strong>angle droit</strong>. On vérifie avec l'équerre.</p>
      <p>Pour tracer la perpendiculaire à (d) passant par A : 1) je pose un côté de l'angle droit de l'équerre sur (d) ; 2) je fais glisser l'équerre jusqu'à A ; 3) je trace le long de l'autre côté ; 4) je prolonge à la règle et je marque l'angle droit.</p>
      <h4>Droites parallèles</h4>
      <p>Deux droites <strong>parallèles</strong> ne se coupent jamais, même si on les prolonge. Leur écart est toujours le même. Comme les rails d'une voie de train bien droite.</p>
      <p>Pour vérifier : je trace une perpendiculaire à la première droite. Si elle est aussi perpendiculaire à la seconde, les deux droites sont parallèles. Je peux aussi mesurer l'écart à deux endroits, avec l'équerre.</p>
      <p>Pour tracer une parallèle à (d) passant par A : je trace la perpendiculaire à (d) qui passe par A, puis la perpendiculaire à cette nouvelle droite passant par A.</p>
      <p>Deux droites qui se coupent sans angle droit sont seulement <strong>sécantes</strong>. Les perpendiculaires sont des sécantes particulières.</p>
      <h4>Qu'est-ce qu'un angle ?</h4>
      <p>Un <strong>angle</strong> est l'ouverture entre deux demi-droites qui partent du même point. Ce point est le <strong>sommet</strong>. Les demi-droites sont les <strong>côtés</strong> de l'angle.</p>
      <p>On peut nommer un angle avec trois lettres : dans l'angle ABC, le sommet est la lettre du <strong>milieu</strong>, B. On écrit un chapeau au-dessus des lettres. S'il n'y a pas de doute, la lettre du sommet suffit : l'angle B.</p>
      <h4>Trois sortes d'angles</h4>
      <ul>
        <li>L'<strong>angle droit</strong> : celui du coin d'une feuille ou de l'équerre.</li>
        <li>L'<strong>angle aigu</strong> : plus petit qu'un angle droit, plus fermé.</li>
        <li>L'<strong>angle obtus</strong> : plus grand qu'un angle droit, plus ouvert.</li>
      </ul>
      <h4>Comparer des angles</h4>
      <p>1) Je compare à l'œil. 2) J'utilise l'équerre pour voir s'ils sont aigus, droits ou obtus. 3) Si je ne suis pas sûr, je fabrique un <strong>gabarit</strong> : je reproduis un angle sur un papier calque ou sur du carton, puis je le pose sur l'autre, sommet sur sommet et un côté sur un côté.</p>
      <div class="exemple">Deux angles ont été dessinés, l'un avec des côtés de 2 cm, l'autre avec des côtés de 10 cm. Si l'ouverture est la même, les angles sont <strong>égaux</strong>.</div>
      <p>En CM2, tu apprendras qu'un angle droit mesure 90 degrés. Le rapporteur, l'instrument qui mesure les angles, s'apprend au collège.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Croire que des côtés plus longs font un angle plus grand. Seule l'<strong>ouverture</strong> compte.</li>
        <li>Croire que deux droites ne se coupent pas parce que le dessin s'arrête. Il faut les prolonger.</li>
        <li>Confondre [AB] (le segment) et AB (sa longueur).</li>
      </ul>
      <div class="regle">🔑 Perpendiculaires : un angle droit. Parallèles : toujours le même écart.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Utiliser les mots et les codes de la géométrie (angle droit, longueurs égales).</li>
        <li>Reconnaître et tracer des droites perpendiculaires et parallèles.</li>
        <li>Nommer un angle, le classer (aigu, droit, obtus) et comparer deux angles.</li>
      </ul>`},
    {id: "figures-symetrie-cm1", title: "Figures planes, cercle et symétrie", content: `
      <h4>Les polygones</h4>
      <p>Un <strong>polygone</strong> est une figure fermée, tracée avec des segments. Il a des <strong>côtés</strong>, des <strong>sommets</strong> et des angles. Une <strong>diagonale</strong> relie deux sommets qui ne se suivent pas. On nomme un polygone avec ses sommets dans l'ordre : le rectangle ABCD.</p>
      <h4>Les triangles : 3 côtés</h4>
      <table><tr><th>Triangle</th><th>Propriété</th></tr>
        <tr><td><strong>Rectangle</strong></td><td>un angle droit</td></tr>
        <tr><td><strong>Isocèle</strong></td><td>deux côtés égaux et deux angles égaux</td></tr>
        <tr><td><strong>Équilatéral</strong></td><td>trois côtés égaux et trois angles égaux</td></tr>
      </table>
      <h4>Les quadrilatères : 4 côtés</h4>
      <table><tr><th>Figure</th><th>Côtés</th><th>Angles</th></tr>
        <tr><td><strong>Rectangle</strong></td><td>côtés opposés parallèles et de même longueur</td><td>4 angles droits</td></tr>
        <tr><td><strong>Losange</strong></td><td>4 côtés égaux, côtés opposés parallèles</td><td>angles opposés égaux</td></tr>
        <tr><td><strong>Carré</strong></td><td>4 côtés égaux, côtés opposés parallèles</td><td>4 angles droits</td></tr>
      </table>
      <p>Le carré est à la fois un rectangle particulier et un losange particulier.</p>
      <h4>Le cercle et le disque</h4>
      <ul>
        <li>Le <strong>cercle</strong> est l'ensemble des points situés à la <strong>même distance</strong> d'un point, le <strong>centre</strong>.</li>
        <li>Le <strong>disque</strong> est le cercle avec tout son intérieur : tous les points dont la distance au centre est plus petite ou égale au rayon.</li>
        <li>Le <strong>rayon</strong> relie le centre à un point du cercle.</li>
        <li>Le <strong>diamètre</strong> relie deux points du cercle en passant par le centre. Diamètre = 2 × rayon.</li>
      </ul>
      <div class="exemple">Cercle de diamètre 9 cm : le rayon est 9 ÷ 2 = 4,5 cm. J'écarte le compas de 4,5 cm.</div>
      <h4>Construire une figure</h4>
      <p>1) Je fais un dessin à main levée avec les mesures. 2) Je choisis mes instruments : règle graduée pour les longueurs, équerre pour les angles droits, compas pour les cercles et pour reporter une longueur. 3) Je trace finement. 4) Je vérifie.</p>
      <div class="exemple">Rectangle ABCD, AB = 6 cm et BC = 4 cm : je trace [AB] de 6 cm. Avec l'équerre, je trace un angle droit en A et un autre en B. Je mesure 4 cm sur chaque côté, du même côté de [AB]. Je relie C et D.</div>
      <div class="exemple">Triangle de côtés 6 cm, 5 cm et 4 cm : je trace [AB] de 6 cm. Je trace un arc de cercle de centre A et de rayon 5 cm, puis un arc de centre B et de rayon 4 cm. Ils se coupent en C.</div>
      <p>Triangle rectangle : je commence par l'angle droit avec l'équerre, puis je mesure les deux côtés de cet angle et je relie.</p>
      <p>Un <strong>programme de construction</strong> donne les étapes dans l'ordre, avec les mots exacts. On doit pouvoir faire la figure sans la voir.</p>
      <div class="exemple">« Trace un rectangle ABCD tel que AB = 6 cm et BC = 4 cm. Marque le milieu I du côté [AB]. Trace le cercle de centre A qui passe par I. »<br>I est à 3 cm de A, donc le rayon du cercle est <strong>3 cm</strong>.</div>
      <h4>Axe de symétrie</h4>
      <p>Une droite est un <strong>axe de symétrie</strong> si, en pliant la figure le long de cette droite, les deux parties se superposent exactement.</p>
      <ul>
        <li>Carré : 4 axes. Rectangle : 2 axes. Losange : 2 axes (ses diagonales).</li>
        <li>Triangle isocèle : 1 axe. Triangle équilatéral : 3 axes.</li>
      </ul>
      <p>Ces nombres valent pour un rectangle et un losange qui ne sont pas des carrés, et pour un triangle isocèle qui n'est pas équilatéral.</p>
      <h4>Construire le symétrique sur un quadrillage</h4>
      <p>L'axe est horizontal ou vertical. Pour chaque sommet : 1) je compte les carreaux jusqu'à l'axe, tout droit ; 2) je compte autant de carreaux de l'autre côté ; 3) je marque le point. Je relie ensuite les points dans le même ordre.</p>
      <div class="exemple">Un point est à 3 carreaux à gauche d'un axe vertical. Son symétrique est à 3 carreaux à droite, sur la même ligne. Un point sur l'axe ne bouge pas.</div>
      <p>La figure symétrique a les mêmes longueurs, les mêmes angles et la même aire. Elle est retournée, comme dans un miroir.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>La diagonale d'un rectangle n'est pas un axe de symétrie. Essaie en pliant une feuille.</li>
        <li>Un carré posé sur la pointe reste un carré.</li>
        <li>Confondre rayon et diamètre.</li>
      </ul>
      <div class="regle">🔑 On ne reconnaît pas une figure à l'œil : on vérifie ses propriétés avec les instruments.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Nommer et décrire les figures de la leçon ; construire un carré, un rectangle, un triangle, un cercle et des figures composées.</li>
        <li>Suivre un programme de construction.</li>
        <li>Trouver un axe de symétrie et compléter une figure.</li>
      </ul>`},
    {id: "solides-espace-cm1", title: "Solides, patrons et déplacements", content: `
      <h4>Les mots des solides</h4>
      <ul>
        <li>Une <strong>face</strong> est une surface plane du solide.</li>
        <li>Une <strong>arête</strong> est le segment où deux faces se touchent.</li>
        <li>Un <strong>sommet</strong> est un coin, où les arêtes se rejoignent.</li>
      </ul>
      <p>Un solide dont toutes les faces sont des polygones est un <strong>polyèdre</strong> : cube, pavé, prisme, pyramide. Le cylindre, le cône et la boule n'en sont pas.</p>
      <h4>Les solides à connaître</h4>
      <table><tr><th>Solide</th><th>Faces</th><th>Objet</th></tr>
        <tr><td><strong>Cube</strong></td><td>6 carrés identiques ; 12 arêtes ; 8 sommets</td><td>dé</td></tr>
        <tr><td><strong>Pavé</strong> (ou pavé droit)</td><td>6 rectangles (parfois deux sont des carrés) ; 12 arêtes ; 8 sommets</td><td>boîte à chaussures</td></tr>
        <tr><td><strong>Prisme droit</strong></td><td>2 bases identiques et parallèles ; les autres faces sont des rectangles</td><td>tente à deux pans</td></tr>
        <tr><td><strong>Pyramide</strong></td><td>1 base (un polygone) ; les autres faces sont des triangles qui se rejoignent en un sommet</td><td>pyramide d'Égypte</td></tr>
        <tr><td><strong>Cylindre</strong></td><td>2 disques identiques et une surface courbe</td><td>boîte de conserve</td></tr>
        <tr><td><strong>Cône</strong></td><td>1 disque et une surface courbe qui finit en pointe</td><td>cornet de glace</td></tr>
        <tr><td><strong>Boule</strong></td><td>aucune face plane</td><td>bille</td></tr>
      </table>
      <div class="exemple">Un prisme droit à base triangulaire a 2 triangles et 3 rectangles : 5 faces.<br>Une pyramide à base carrée a 1 carré et 4 triangles : 5 faces, 8 arêtes, 5 sommets.</div>
      <p>Le cube est un pavé particulier : toutes ses faces sont carrées.</p>
      <p>Pour justifier, je parle des faces : « C'est une pyramide, car elle a une base et toutes ses autres faces sont des triangles qui ont un sommet commun. »</p>
      <h4>Voir un solide dessiné</h4>
      <p>Sur un dessin en perspective, les arêtes qu'on ne voit pas sont en <strong>pointillés</strong>. Certaines faces semblent penchées, mais ce sont de vrais carrés ou de vrais rectangles.</p>
      <h4>Le patron du cube</h4>
      <p>Un <strong>patron</strong> est une figure plane en un seul morceau. En la pliant, on obtient le solide, sans trou ni faces superposées.</p>
      <p>Pour vérifier un patron de cube : 1) je compte <strong>6 carrés</strong> égaux ; 2) je plie dans ma tête, ou pour de vrai, à partir d'un carré qui sert de fond ; 3) je vérifie que deux carrés ne tombent pas au même endroit.</p>
      <div class="exemple">Une ligne de 4 carrés avec un carré en haut et un carré en bas : c'est un patron du cube.<br>Une ligne de 6 carrés : ce n'est pas un patron. En pliant, des faces se superposent et il manque deux côtés.</div>
      <p>Pour <strong>construire</strong> le patron d'un cube de 3 cm d'arête : 1) je trace un rectangle de 12 cm sur 3 cm et je le partage en 4 carrés de 3 cm de côté ; 2) je trace un carré de 3 cm au-dessus d'un des carrés, et un autre au-dessous ; 3) je découpe et je plie pour vérifier.</p>
      <p>Dans une ligne de 4 carrés, le 1er et le 3e sont des faces <strong>opposées</strong>, le 2e et le 4e aussi.</p>
      <h4>Compter des cubes empilés</h4>
      <p>Je compte étage par étage, sans oublier les cubes <strong>cachés</strong> qui soutiennent les autres.</p>
      <div class="exemple">En bas : 3 rangées de 4 cubes, soit 12. Au-dessus : 5 cubes. Total : <strong>17 cubes</strong>.<br>Pour remplir une boîte de 4 × 3 × 2 cubes, il en faut 24. Il manque 24 − 17 = <strong>7 cubes</strong>.</div>
      <h4>Se déplacer et coder un déplacement</h4>
      <p>Les instructions : avancer, reculer, tourner d'un <strong>quart de tour</strong> à gauche ou à droite, faire <strong>demi-tour</strong> (deux quarts de tour).</p>
      <p>On peut les remplacer par un code, à condition d'écrire une légende. Par exemple : A = avancer d'une case, D = tourner d'un quart de tour à droite, G = tourner d'un quart de tour à gauche.</p>
      <div class="exemple">Un robot regarde vers le haut de la feuille. Programme : A A D A.<br>Il monte de 2 cases, tourne vers la droite, puis avance d'une case à droite. Il arrive 2 cases plus haut et 1 case plus à droite.</div>
      <p>Dans un quartier ou une ville, j'utilise des repères : « Sors de l'école, tourne à gauche, longe le parc, prends la deuxième rue à droite. »</p>
      <p>Pour suivre un plan, je me mets à la place de celui qui se déplace : sa droite et sa gauche changent quand il tourne.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Tourner ne fait pas avancer : on reste sur la même case.</li>
        <li>Si le robot descend la feuille, sa droite est à ma gauche.</li>
        <li>Confondre cube (solide) et carré (figure plane), boule et disque.</li>
      </ul>
      <div class="regle">🔑 Pour décrire un solide : la forme et le nombre de ses faces, puis les arêtes et les sommets.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Reconnaître, nommer et décrire les solides.</li>
        <li>Construire un solide ; reconnaître et construire un patron de cube.</li>
        <li>Suivre et écrire une suite d'instructions de déplacement.</li>
        <li>Compter les cubes d'un assemblage.</li>
      </ul>`},
    {id: "proportionnalite-cm1", title: "La proportionnalité", content: `
      <h4>Reconnaître une situation de proportionnalité</h4>
      <p>Deux grandeurs sont <strong>proportionnelles</strong> quand, si l'une est multipliée par 2, l'autre est aussi multipliée par 2 ; si l'une est multipliée par 3, l'autre aussi, et ainsi de suite.</p>
      <ul>
        <li><strong>Oui</strong> : le prix et le nombre de croissants, si chaque croissant coûte toujours le même prix.</li>
        <li><strong>Oui</strong> : la masse de farine et le nombre de gâteaux, avec la même recette.</li>
        <li><strong>Non</strong> : l'âge et la taille. À 10 ans, on n'est pas deux fois plus grand qu'à 5 ans.</li>
        <li><strong>Non</strong> : un lot en promotion. 1 stylo à 2 €, mais 3 stylos à 5 €. Le prix n'est pas 3 fois plus grand.</li>
      </ul>
      <p>La question à se poser : « Si j'en prends deux fois plus, est-ce que l'autre nombre double forcément ? »</p>
      <h4>La méthode : combien de fois plus, combien de fois moins ?</h4>
      <p>Je cherche combien de fois plus, ou combien de fois moins, et je fais pareil pour l'autre grandeur.</p>
      <div class="exemple">5 manuels identiques pèsent 2 kg. Combien pèsent 15 manuels ?<br>15, c'est 3 fois 5. Donc la masse est 3 fois plus grande : 3 × 2 = <strong>6 kg</strong>.</div>
      <div class="exemple">400 g de cerises coûtent 7 €. Combien coûtent 200 g ?<br>200 g, c'est la moitié de 400 g. Le prix est la moitié de 7 €, soit <strong>3,50 €</strong>.</div>
      <div class="exemple">Une pile de 400 feuilles a une épaisseur de 40 mm. Quelle est l'épaisseur de 100 feuilles ?<br>100 feuilles, c'est 4 fois moins. L'épaisseur est 4 fois plus petite : 40 ÷ 4 = <strong>10 mm</strong>.</div>
      <h4>Pas besoin du prix d'un seul</h4>
      <div class="exemple">4 petits pains coûtent 7 €. Combien coûtent 12 petits pains ?<br>12, c'est 3 fois 4. Je paie donc 3 fois plus : 3 × 7 = <strong>21 €</strong>.</div>
      <p>Chercher le prix d'un seul pain serait plus long : 7 ÷ 4 ne tombe pas sur un nombre entier. Je regarde d'abord le lien entre les deux quantités.</p>
      <h4>En deux étapes</h4>
      <p>Parfois, le lien n'est pas direct. Je passe par une quantité facile.</p>
      <div class="exemple">400 g de cerises coûtent 7 €. Combien coûte 1 kg ?<br>200 g, c'est 2 fois moins que 400 g : 7 ÷ 2 = 3,50 €.<br>1 kg = 1 000 g, c'est 5 fois plus que 200 g : 5 × 3,50 = <strong>17,50 €</strong>.</div>
<div class="exemple">10 trombones mis bout à bout mesurent 30 cm. Combien en faut-il pour 300 m ?<br>Je mets dans la même unité : 300 m = 30 000 cm.<br>30 000 cm, c'est 1 000 fois 30 cm. Il faut donc 1 000 fois plus de trombones : 1 000 × 10 = <strong>10 000 trombones</strong>.</div>
      <h4>Comment rédiger</h4>
      <p>En CM1, j'explique avec des phrases, sans tableau :</p>
      <ul>
        <li>1. J'écris ce que je sais : « 5 manuels pèsent 2 kg ».</li>
        <li>2. Je cherche le lien : « 15 manuels, c'est 3 fois plus ».</li>
        <li>3. Je conclus : « donc ils pèsent 3 fois plus, 6 kg ».</li>
        <li>4. Je vérifie : plus de manuels, plus lourd. C'est logique.</li>
      </ul>
      <h4>Un problème à ta portée</h4>
      <div class="exemple">Une recette pour 4 personnes demande 6 œufs et 200 g de sucre. Que faut-il pour 12 personnes, et pour 2 personnes ?<br>12 personnes, c'est 3 fois plus : 3 × 6 = <strong>18 œufs</strong> et 3 × 200 = <strong>600 g</strong> de sucre.<br>2 personnes, c'est 2 fois moins : 6 ÷ 2 = <strong>3 œufs</strong> et 200 ÷ 2 = <strong>100 g</strong> de sucre.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li><strong>Ajouter au lieu de multiplier</strong>. 5 manuels pèsent 2 kg. Pour 10 manuels, on ne dit pas « 5 de plus, donc 2 + 5 = 7 kg ». On dit « 2 fois plus, donc 4 kg ».</li>
        <li>Utiliser la méthode quand ce n'est pas proportionnel : si 1 chemise sèche en 2 heures au soleil, 3 chemises étendues ensemble sèchent aussi en 2 heures.</li>
        <li>Oublier de mettre les masses dans la même unité.</li>
      </ul>
      <div class="regle">🔑 Ce que je fais à une grandeur (fois 2, moitié, fois 3…), je le fais à l'autre.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Dire si une situation est proportionnelle et expliquer pourquoi.</li>
        <li>Résoudre un problème en cherchant « combien de fois plus » ou « combien de fois moins ».</li>
        <li>Rédiger ton raisonnement avec des phrases.</li>
      </ul>`},
    {id: "donnees-probabilites-cm1", title: "Tableaux et graphiques", content: `
      <h4>Recueillir des données</h4>
      <p>Une <strong>donnée</strong> est une information recueillie par une enquête, une mesure ou une observation. Elle peut être :</p>
      <ul>
        <li>un mot ou une catégorie : la couleur préférée, le moyen de transport ;</li>
        <li>un nombre : le nombre de frères et sœurs, la hauteur d'une plante.</li>
      </ul>
      <p>Je note les réponses, je les compte, puis je les range dans un tableau.</p>
      <h4>Lire un tableau à double entrée</h4>
      <p>Chaque case est au croisement d'une <strong>ligne</strong> et d'une <strong>colonne</strong>.</p>
      <table><tr><th>Transport</th><th>CM1</th><th>CM2</th><th>Total</th></tr>
        <tr><td>À pied</td><td>12</td><td>9</td><td>21</td></tr>
        <tr><td>En voiture</td><td>8</td><td>10</td><td>18</td></tr>
        <tr><td>À vélo</td><td>5</td><td>6</td><td>11</td></tr>
        <tr><td>Total</td><td>25</td><td>25</td><td>50</td></tr>
      </table>
      <div class="exemple">Combien d'élèves de CM2 viennent à vélo ? Ligne « À vélo », colonne « CM2 » : <strong>6</strong>.<br>Combien d'élèves ne viennent pas à pied ? 50 − 21 = <strong>29</strong>.</div>
      <h4>Le diagramme en barres</h4>
      <p>Chaque catégorie a une barre. La <strong>hauteur</strong> de la barre donne le nombre. Pour le lire, je regarde le titre, puis l'échelle de l'axe : une graduation peut valoir 1, 2, 5 ou 10.</p>
      <p>Pour le construire : 1) je trace deux axes ; 2) je choisis une échelle adaptée, toujours régulière ; 3) je trace des barres de même largeur ; 4) j'écris le titre et le nom des axes.</p>
      <h4>Les points et la courbe</h4>
      <p>Une <strong>courbe</strong> montre comment une mesure change, souvent avec le temps. Pour placer un point, je pars de la valeur sur l'axe horizontal, je monte tout droit, et je m'arrête en face de la valeur sur l'axe vertical.</p>
      <div class="exemple">Hauteur d'une plante : jour 0, 2 cm ; jour 5, 4 cm ; jour 10, 9 cm.<br>La courbe monte : la plante grandit. Entre le jour 5 et le jour 10, elle a pris 9 − 4 = <strong>5 cm</strong>.</div>
      <p>Quand il y a deux courbes, la <strong>légende</strong> dit à quoi correspond chacune.</p>
<div class="exemple">Pluie tombée dans deux villes (nombres inventés). Ville A : janvier 50 mm, février 40 mm, mars 45 mm. Ville B : janvier 70 mm, février 40 mm, mars 30 mm.<br>En janvier, la courbe de B est au-dessus : 70 − 50 = <strong>20 mm de plus</strong>.<br>En février, les courbes se touchent : il a plu autant. En mars, c'est la courbe de A qui est au-dessus.</div>
      <h4>Résoudre un problème avec des données</h4>
      <div class="exemple">Une association compte les nids d'hirondelles d'un village (nombres inventés) : 40 nids la première année, 36 la deuxième, 30 la troisième, 24 la quatrième.<br>Combien de nids ont disparu en tout ? 40 − 24 = <strong>16</strong>.<br>Entre quelles années la baisse est-elle la plus faible ? De 40 à 36 : 4. De 36 à 30 : 6. De 30 à 24 : 6. C'est entre la <strong>première et la deuxième</strong> année.</div>
      <div class="exemple">Avec le tableau des transports : combien d'élèves de CM1 et de CM2 viennent à pied ou à vélo ?<br>Étape 1, à pied : 12 + 9 = 21. Étape 2, à vélo : 5 + 6 = 11. Étape 3 : 21 + 11 = <strong>32 élèves</strong>.</div>
<div class="exemple">« Plus de la moitié des CM2 viennent à pied ou à vélo. » Est-ce vrai ?<br>Je regarde seulement les CM2 : 9 + 6 = 15 élèves sur 25. La moitié de 25 est 12,5. 15 &gt; 12,5 : c'est <strong>vrai</strong>.<br>« Plus de la moitié des élèves viennent à pied. » Cette fois, je regarde tous les élèves : 21 sur 50. La moitié de 50 est 25. 21 &lt; 25 : c'est <strong>faux</strong>.</div>
      <p>Je note toujours d'où viennent les nombres : quelle ligne, quelle barre, quel point.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Lire la hauteur d'une barre sans regarder l'échelle.</li>
        <li>Confondre la ligne et la colonne dans un tableau à double entrée.</li>
        <li>Choisir une échelle trop petite : si le plus grand nombre est 50, une graduation de 5 ou 10 est plus pratique que de 1.</li>
        <li>Confondre « quelle est la valeur ? » et « de combien a-t-elle augmenté ? ». Pour une augmentation, je soustrais.</li>
      </ul>
      <div class="regle">🔑 Devant un graphique : le titre, les axes, l'échelle, la légende, puis la question.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Recueillir des données et les présenter dans un tableau, un diagramme en barres ou avec des points dans un repère.</li>
        <li>Lire un tableau simple ou à double entrée, un diagramme en barres, une courbe.</li>
        <li>Résoudre un problème en une ou plusieurs étapes à partir de ces données.</li>
      </ul>`},
    {id: "probabilites-cm1", title: "Le hasard et les probabilités", content: `
      <h4>Une expérience aléatoire</h4>
      <p>Une <strong>expérience aléatoire</strong> dépend du hasard : on connaît les résultats possibles, mais on ne peut pas dire à l'avance lequel va arriver.</p>
      <ul>
        <li><strong>Oui</strong> : lancer un dé, lancer une pièce, tirer une bille dans un sac sans regarder, tirer une carte dans un jeu mélangé.</li>
        <li><strong>Non</strong> : lâcher une pierre et regarder si elle tombe, calculer 3 × 4. Le résultat est connu d'avance.</li>
      </ul>
      <h4>Les issues</h4>
      <p>Chaque résultat possible est une <strong>issue</strong>. Je fais la liste de toutes les issues, sans en oublier.</p>
      <table><tr><th>Expérience</th><th>Issues possibles</th></tr>
        <tr><td>Lancer une pièce</td><td>pile, face : 2 issues</td></tr>
        <tr><td>Lancer un dé à 6 faces</td><td>1, 2, 3, 4, 5, 6 : 6 issues</td></tr>
        <tr><td>Regarder la famille d'une carte tirée au hasard</td><td>cœur, carreau, trèfle, pique : 4 issues</td></tr>
        <tr><td>Tirer une boule dans une urne qui contient des boules rouges, vertes et jaunes, et regarder sa couleur</td><td>rouge, vert, jaune : 3 issues</td></tr>
      </table>
      <p>Une <strong>urne</strong> est une boîte ou un sac opaque : on tire sans voir.</p>
      <p>Un <strong>évènement</strong> est quelque chose qui peut arriver ou non. Il peut regrouper plusieurs issues : « obtenir un nombre pair » avec un dé, c'est obtenir 2, 4 ou 6.</p>
      <h4>Les mots, de « impossible » à « certain »</h4>
      <table><tr><th>Mot</th><th>Exemple avec un dé à 6 faces</th></tr>
        <tr><td><strong>Impossible</strong> : cela n'arrivera pas</td><td>obtenir 7</td></tr>
        <tr><td><strong>Peu probable</strong> : moins d'une chance sur deux</td><td>obtenir 2</td></tr>
        <tr><td><strong>Une chance sur deux</strong></td><td>obtenir un nombre pair (2, 4, 6)</td></tr>
        <tr><td><strong>Probable</strong> : plus d'une chance sur deux</td><td>obtenir un nombre plus petit que 6</td></tr>
        <tr><td><strong>Certain</strong> : cela arrivera toujours</td><td>obtenir un nombre plus petit que 7</td></tr>
      </table>
      <p>Un évènement <strong>possible</strong> peut se réaliser. Tout ce qui n'est pas impossible est possible.</p>
<p>On peut placer les évènements sur un <strong>segment</strong>. À gauche : impossible. Au milieu : une chance sur deux. À droite : certain.</p><div class="exemple">Avec un dé, de gauche à droite : « obtenir 7 » (tout à gauche) ; « obtenir 1 » (entre la gauche et le milieu) ; « obtenir un nombre pair » (au milieu) ; « obtenir moins de 6 » (entre le milieu et la droite) ; « obtenir moins de 7 » (tout à droite).</div>
      <p><strong>Une chance sur deux</strong> veut dire : il y a autant de chances que cela arrive que de chances que cela n'arrive pas.</p>
      <h4>Comparer des évènements</h4>
      <p>Quand les issues ont toutes la même chance, je compte celles qui conviennent.</p>
      <div class="exemple">Avec un dé, qu'est-ce qui est le plus probable : « obtenir 5 » ou « obtenir plus de 2 » ?<br>« Obtenir 5 » : 1 issue. « Obtenir plus de 2 » : 3, 4, 5, 6, soit 4 issues. Le second est <strong>plus probable</strong>.</div>
      <div class="exemple">Un jeu de 32 cartes a 16 cartes rouges et 16 cartes noires. Tirer une rouge : <strong>une chance sur deux</strong>.<br>Un jeu de 52 cartes a 13 cœurs et 39 autres cartes. Tirer un cœur est <strong>peu probable</strong>.</div>
      <h4>Les mêmes chances : l'équiprobabilité</h4>
      <p>Avec un dé bien équilibré, chaque face a autant de chances de sortir : c'est une situation d'<strong>équiprobabilité</strong>. C'est vrai aussi pour pile et face. Mais ce n'est pas toujours le cas.</p>
      <div class="exemple">Un sac contient 5 billes noires et 1 bille blanche. Il y a 2 couleurs possibles, mais pas une chance sur deux pour chacune. Tirer une noire est <strong>plus probable</strong>, car il y a plus de billes noires.<br>Pour avoir une chance sur deux, il faut autant de noires que de blanches, par exemple 3 et 3.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Croire que « deux issues » veut toujours dire « une chance sur deux ».</li>
        <li>Croire que « peu probable » veut dire « impossible ». Gagner à une grande loterie est très peu probable, mais possible.</li>
        <li>Croire que « probable » veut dire « certain » : l'évènement peut ne pas se réaliser.</li>
      </ul>
      <div class="regle">🔑 Devant le hasard : je liste toutes les issues, je regarde si elles ont les mêmes chances, puis je compare.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Reconnaître une expérience aléatoire et donner toutes ses issues.</li>
        <li>Utiliser les mots impossible, possible, certain, probable, peu probable, une chance sur deux.</li>
        <li>Comparer deux évènements.</li>
        <li>Reconnaître une situation d'équiprobabilité.</li>
      </ul>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["numeration-cm1","calcul-mental-cm1","fractions-cm1","problemes-cm1"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["decimaux-cm1","addition-soustraction-cm1","droites-angles-cm1","figures-symetrie-cm1"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["nombres-cm1","multiplication-cm1","fractions-calcul-cm1","mesures-cm1"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["division-cm1","algebre-cm1","perimetre-aire-cm1","durees-cm1"]},
    {"id":"p5","label":"Période 5","dates":"Mai–Juin","themeIds":["solides-espace-cm1","proportionnalite-cm1","donnees-probabilites-cm1","probabilites-cm1"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["numeration-cm1","nombres-cm1","calcul-mental-cm1","addition-soustraction-cm1","multiplication-cm1","division-cm1","fractions-cm1","fractions-calcul-cm1","decimaux-cm1","problemes-cm1","algebre-cm1","mesures-cm1","perimetre-aire-cm1","durees-cm1","droites-angles-cm1","figures-symetrie-cm1","solides-espace-cm1","proportionnalite-cm1","donnees-probabilites-cm1","probabilites-cm1"]}
  ]
};
