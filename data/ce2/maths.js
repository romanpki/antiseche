// Mathématiques CE2 (programme : cycle 2, BO n°41 du 31 octobre 2024)
COURS["maths-ce2"] = {
  label: "Mathématiques CE2",
  shortLabel: "Maths",
  icon: "🔢",
  level: "CE2",
  color: "maths",
  cardClass: "maths-ce2",
  themeClass: "maths-theme",
  badgeClass: "badge-ce2",
  desc: "Nombres · Calcul · Fractions · Mesures · Géométrie",
  themes: [
    {id: "nombres-ce2", title: "Les nombres jusqu'à 10 000", content: `
      <h4>Les chiffres et leur place</h4>
      <p>On écrit tous les nombres avec dix <strong>chiffres</strong> : 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. La <strong>place</strong> du chiffre donne sa <strong>valeur</strong>.</p>
      <table><tr><th>Milliers</th><th>Centaines</th><th>Dizaines</th><th>Unités</th></tr>
        <tr><td>4</td><td>6</td><td>3</td><td>5</td></tr></table>
      <div class="exemple">Dans 4 635, le 4 vaut 4 000, le 6 vaut 600, le 3 vaut 30 et le 5 vaut 5.</div>
      <div class="regle">10 unités = 1 dizaine<br>10 dizaines = 1 centaine = 100<br>10 centaines = 1 millier = 1 000<br>10 milliers = 10 000</div>
      <p>Avec le matériel, 4 635 c'est 4 gros cubes de mille, 6 plaques de cent, 3 barres de dix et 5 petits cubes.</p>
      <h4>Plusieurs écritures du même nombre</h4>
      <div class="exemple">4 635 = 4 milliers + 6 centaines + 3 dizaines + 5 unités<br>4 635 = 4 000 + 600 + 30 + 5<br>4 635 = (4 × 1 000) + (6 × 100) + (3 × 10) + (5 × 1)<br>4 635 = 46 centaines + 3 dizaines + 5 unités<br>4 635 = 463 dizaines + 5 unités<br>4 635 = 3 dizaines + 46 centaines + 5 unités : l'ordre ne change rien.<br>4 635 = 4 635 unités</div>
      <h4>Chiffre des centaines ou nombre de centaines ?</h4>
      <p>Dans 4 635, le <strong>chiffre</strong> des centaines est <strong>6</strong>. Mais le <strong>nombre</strong> de centaines est <strong>46</strong>, car 4 milliers = 40 centaines.</p>
      <h4>Faire des échanges</h4>
      <p>Quand on a 10 ou plus d'une même sorte, on échange : 10 dizaines contre 1 centaine, 10 centaines contre 1 millier.</p>
      <div class="exemple">2 milliers + 32 centaines + 8 dizaines + 17 unités<br>= 2 000 + 3 200 + 80 + 17<br>= 5 297</div>
      <h4>Écrire les nombres en lettres</h4>
      <ul>
        <li>On met des traits d'union entre les mots : <em>quatre-mille-six-cent-trente-cinq</em>.</li>
        <li><strong>mille</strong> ne prend jamais de s : deux-mille, dix-mille.</li>
        <li><strong>cent</strong> prend un s s'il y en a plusieurs et si rien ne suit : trois-cents, mais trois-cent-deux.</li>
        <li><strong>vingt</strong> prend un s dans quatre-vingts, mais pas dans quatre-vingt-un.</li>
      </ul>
      <h4>Problème résolu</h4>
      <div class="exemple">Une usine a besoin de 1 235 filtres. On les vend par lots de 100. Combien de lots faut-il ?<br>Dans 1 235, il y a 12 centaines. 12 lots font 1 200 filtres : il en manque 35.<br>Il faut donc <strong>13 lots</strong>.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Le <strong>zéro</strong> garde la place : trois-mille-quarante s'écrit 3 040, pas 340.</li>
        <li>On laisse un petit espace après les milliers : 7 205.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Lire, écrire et décomposer les nombres jusqu'à 10 000.</li>
        <li>Compter une grande collection avec des paquets de 10, de 100 et de 1 000.</li>
        <li>Trouver le nombre de dizaines ou de centaines.</li>
      </ul>`},
    {id: "comparer-ce2", title: "La comparaison et la demi-droite graduée", content: `
      <h4>Les signes</h4>
      <ul>
        <li><strong>=</strong> veut dire « est égal à ».</li>
        <li><strong>&lt;</strong> veut dire « est plus petit que » ou « est <strong>inférieur à</strong> » : 3 &lt; 8.</li>
        <li><strong>&gt;</strong> veut dire « est plus grand que » ou « est <strong>supérieur à</strong> » : 8 &gt; 3.</li>
      </ul>
      <p>Le côté ouvert du signe est toujours vers le plus grand nombre.</p>
      <h4>Comparer deux nombres</h4>
      <div class="regle">1. Je compte les chiffres. Le nombre qui a le plus de chiffres est le plus grand.<br>2. S'il y en a autant, je compare les chiffres un par un, en partant de la <strong>gauche</strong>.</div>
      <div class="exemple">987 &lt; 1 002 : 3 chiffres contre 4 chiffres.<br>6 243 &gt; 6 239 : mêmes milliers, mêmes centaines, puis 4 dizaines contre 3 dizaines.</div>
      <h4>Ranger des nombres</h4>
      <ul>
        <li><strong>Ordre croissant</strong> : du plus petit au plus grand.</li>
        <li><strong>Ordre décroissant</strong> : du plus grand au plus petit.</li>
      </ul>
      <div class="exemple">6 234 ; 6 243 ; 6 239 ; 6 300 ; 5 229<br>Ordre croissant : 5 229 &lt; 6 234 &lt; 6 239 &lt; 6 243 &lt; 6 300</div>
      <h4>Encadrer et intercaler</h4>
      <p><strong>Encadrer</strong>, c'est trouver un nombre juste avant et un nombre juste après.</p>
      <table><tr><th>Encadrer 2 648</th><th>Réponse</th></tr>
        <tr><td>à l'unité</td><td>2 647 &lt; 2 648 &lt; 2 649</td></tr>
        <tr><td>à la dizaine</td><td>2 640 &lt; 2 648 &lt; 2 650</td></tr>
        <tr><td>à la centaine</td><td>2 600 &lt; 2 648 &lt; 2 700</td></tr>
        <tr><td>au millier</td><td>2 000 &lt; 2 648 &lt; 3 000</td></tr></table>
      <p><strong>Intercaler</strong>, c'est placer un nombre entre deux autres. Entre 3 500 et 3 600, on peut placer 3 540. On dit : 3 540 est <strong>compris entre</strong> 3 500 et 3 600.</p>
      <h4>La suite des nombres</h4>
      <div class="exemple">De 1 en 1 : 2 391, 2 392, 2 393, <strong>2 394, 2 395</strong>, 2 396<br>De 10 en 10 : 3 980, 3 990, 4 000, 4 010<br>De 100 en 100 : 4 800, 4 900, 5 000, 5 100</div>
      <h4>La demi-droite graduée</h4>
      <p>Elle commence à 0 : c'est l'<strong>origine</strong>. Elle porte des traits réguliers : les <strong>graduations</strong>. Le nombre écrit sous un point donne sa <strong>distance</strong> à l'origine : le point 30 est à 30 unités de 0.</p>
      <p>Méthode : 1. Je lis deux nombres écrits. 2. Je compte les <strong>espaces</strong> entre eux. 3. Je trouve de combien on avance : de 1, 10, 100 ou 1 000. 4. Je place mon nombre.</p>
      <div class="exemple">Entre 4 000 et 5 000, il y a 10 espaces. On avance de 100 en 100. Le 3e trait après 4 000 est 4 300.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Compte les espaces, pas les traits.</li>
        <li>Juste après 3 999, il y a 4 000. Juste avant 7 000, il y a 6 999.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Comparer et ranger jusqu'à cinq nombres.</li>
        <li>Encadrer, intercaler et placer un nombre sur une demi-droite graduée.</li>
        <li>Trouver le nombre écrit sous un point.</li>
      </ul>`},
    {id: "addition-soustraction-ce2", title: "L'addition et la soustraction", content: `
      <h4>Les mots à savoir</h4>
      <ul>
        <li>Le résultat d'une addition est la <strong>somme</strong>. Le résultat d'une soustraction est la <strong>différence</strong>.</li>
        <li>Les nombres que l'on ajoute ou que l'on soustrait sont les <strong>termes</strong>.</li>
      </ul>
      <div class="exemple">12 + 25 = 37 : 37 est la somme de 12 et 25.<br>12 et 25 sont les termes de l'addition.<br>60 − 37 = 23 : 23 est la différence entre 60 et 37.<br>60 et 37 sont les termes de la soustraction.</div>
      <h4>Calculer de tête</h4>
      <p>Tu dois connaître par cœur les <strong>tables d'addition</strong>, dans les deux sens : 4 + ? = 12, c'est 8. But en fin d'année : 15 réponses en 1 minute.</p>
      <table><tr><th>Pour…</th><th>Je fais…</th><th>Exemple</th></tr>
        <tr><td>ajouter des dizaines</td><td>je compte les dizaines</td><td>746 + 80 = 826</td></tr>
        <tr><td>enlever des centaines</td><td>je compte les centaines</td><td>765 − 200 = 565</td></tr>
        <tr><td>ajouter 9</td><td>+ 10 puis − 1</td><td>47 + 9 = 57 − 1 = 56</td></tr>
        <tr><td>ajouter 8</td><td>+ 10 puis − 2</td><td>47 + 8 = 57 − 2 = 55</td></tr>
        <tr><td>ajouter 19 ou 29</td><td>+ 20 ou + 30, puis − 1</td><td>54 + 29 = 84 − 1 = 83</td></tr>
        <tr><td>ajouter 38</td><td>+ 40 puis − 2</td><td>125 + 38 = 165 − 2 = 163</td></tr>
        <tr><td>soustraire 9</td><td>− 10 puis + 1</td><td>62 − 9 = 52 + 1 = 53</td></tr>
        <tr><td>soustraire 29</td><td>− 30 puis + 1</td><td>75 − 29 = 45 + 1 = 46</td></tr></table>
      <p>La même idée marche pour ajouter 18, 28 ou 39, et pour soustraire 19 ou 39.</p>
      <p>Pour enlever un petit nombre, passe par la dizaine : 523 − 7, c'est 523 − 3 = 520, puis 520 − 4 = 516.</p>
      <h4>Poser une addition</h4>
      <p>J'aligne les unités sous les unités, les dizaines sous les dizaines… Je commence par la <strong>droite</strong>. Je n'oublie pas les <strong>retenues</strong>.</p>
      <div class="exemple">2 586 + 1 747<br>Unités : 6 + 7 = 13. J'écris 3, je retiens 1.<br>Dizaines : 8 + 4 + 1 = 13. J'écris 3, je retiens 1.<br>Centaines : 5 + 7 + 1 = 13. J'écris 3, je retiens 1.<br>Milliers : 2 + 1 + 1 = 4.<br>Somme : <strong>4 333</strong></div>
      <h4>Poser une soustraction</h4>
      <p>J'écris le plus grand nombre en haut. Si c'est impossible, j'échange 1 dizaine contre 10 unités.</p>
      <div class="exemple">532 − 178<br>Unités : 2 − 8, impossible. Je prends 1 dizaine : 12 − 8 = 4. Il reste 2 dizaines.<br>Dizaines : 2 − 7, impossible. Je prends 1 centaine : 12 − 7 = 5. Il reste 4 centaines.<br>Centaines : 4 − 1 = 3.<br>Différence : <strong>354</strong><br>Je vérifie : 354 + 178 = 532.</div>
      <p>Il existe une autre technique, avec des retenues. Garde celle de ta classe.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Mal aligner les chiffres.</li>
        <li>Faire 8 − 2 à la place de 2 − 8 : on ne change pas le sens de la soustraction.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Poser et calculer jusqu'à 10 000.</li>
        <li>Ajouter ou soustraire de tête un nombre proche d'une dizaine.</li>
        <li>Vérifier une soustraction avec une addition.</li>
      </ul>`},
    {id: "tables-ce2", title: "Les tables de multiplication et les calculs à retenir", content: `
      <h4>Le sens de la multiplication</h4>
      <p>Multiplier, c'est ajouter plusieurs fois le même nombre : 4 × 5 = 5 + 5 + 5 + 5 = 20.</p>
      <div class="regle">Le résultat d'une multiplication est le <strong>produit</strong>. Les nombres que l'on multiplie sont les <strong>facteurs</strong>. On peut changer l'ordre des facteurs : 4 × 5 = 5 × 4.</div>
      <h4>Les tables</h4>
      <table><tr><th>×</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th></tr>
        <tr><th>2</th><td>4</td><td>6</td><td>8</td><td>10</td><td>12</td><td>14</td><td>16</td><td>18</td></tr>
        <tr><th>3</th><td>6</td><td>9</td><td>12</td><td>15</td><td>18</td><td>21</td><td>24</td><td>27</td></tr>
        <tr><th>4</th><td>8</td><td>12</td><td>16</td><td>20</td><td>24</td><td>28</td><td>32</td><td>36</td></tr>
        <tr><th>5</th><td>10</td><td>15</td><td>20</td><td>25</td><td>30</td><td>35</td><td>40</td><td>45</td></tr>
        <tr><th>6</th><td>12</td><td>18</td><td>24</td><td>30</td><td>36</td><td>42</td><td>48</td><td>54</td></tr>
        <tr><th>7</th><td>14</td><td>21</td><td>28</td><td>35</td><td>42</td><td>49</td><td>56</td><td>63</td></tr>
        <tr><th>8</th><td>16</td><td>24</td><td>32</td><td>40</td><td>48</td><td>56</td><td>64</td><td>72</td></tr>
        <tr><th>9</th><td>18</td><td>27</td><td>36</td><td>45</td><td>54</td><td>63</td><td>72</td><td>81</td></tr></table>
      <p>Multiplier par 1 ne change rien : 7 × 1 = 7. Multiplier par 0 donne 0 : 7 × 0 = 0. Multiplier par 10 : 7 × 10 = 70.</p>
      <h4>Dans les deux sens</h4>
      <p>Tu dois aussi savoir répondre à <em>7 × ? = 42</em>. C'est 6, car 7 × 6 = 42. But en fin d'année : 12 réponses en 1 minute.</p>
      <h4>Les multiples</h4>
      <div class="regle">Un <strong>multiple</strong> de 5 est un résultat de la table de 5 : 5, 10, 15, 20… La table continue après 10 × 5.<br>Les nombres <strong>pairs</strong> (0, 2, 4, 6, 8, 10…) sont des multiples de 2. Les nombres <strong>impairs</strong> (1, 3, 5, 7…) ne sont pas des multiples de 2.</div>
      <div class="exemple">3 × 25 = 75. Donc 75 est un multiple de 25. C'est aussi un multiple de 3.</div>
      <h4>Les doubles et les moitiés</h4>
      <p>Le <strong>double</strong>, c'est 2 fois. La <strong>moitié</strong>, c'est partager en 2 parts égales.</p>
      <table><tr><th>Nombre</th><td>11</td><td>12</td><td>13</td><td>14</td><td>15</td><td>16</td><td>17</td><td>18</td><td>19</td></tr>
        <tr><th>Double</th><td>22</td><td>24</td><td>26</td><td>28</td><td>30</td><td>32</td><td>34</td><td>36</td><td>38</td></tr>
        <tr><th>Nombre</th><td>20</td><td>25</td><td>30</td><td>35</td><td>40</td><td>45</td><td>50</td><td>60</td><td>75</td></tr>
        <tr><th>Double</th><td>40</td><td>50</td><td>60</td><td>70</td><td>80</td><td>90</td><td>100</td><td>120</td><td>150</td></tr>
        <tr><th>Nombre</th><td>100</td><td>150</td><td>200</td><td>250</td><td>300</td><td>400</td><td>500</td><td>600</td></tr>
        <tr><th>Double</th><td>200</td><td>300</td><td>400</td><td>500</td><td>600</td><td>800</td><td>1 000</td><td>1 200</td></tr></table>
      <p>Lis le tableau à l'envers pour les moitiés : la moitié de 38 est 19, la moitié de 90 est 45, la moitié de 1 000 est 500.</p>
      <h4>Deux listes à savoir</h4>
      <ul>
        <li>Avec 25 : 1 × 25 = 25 ; 2 × 25 = 50 ; 3 × 25 = 75 ; 4 × 25 = 100.</li>
        <li>Pour faire 60 : 1 × 60 ; 2 × 30 ; 3 × 20 ; 4 × 15 ; 5 × 12 ; 6 × 10.</li>
      </ul>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Ne confonds pas 7 × 8 = 56 et 6 × 9 = 54.</li>
        <li>Si tu as oublié 6 × 7, pars de 5 × 7 = 35 et ajoute 7 : 42.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Réciter les tables vite et sans erreur, dans les deux sens.</li>
        <li>Donner les doubles et les moitiés du tableau.</li>
      </ul>`},
    {id: "multiplication-mentale-ce2", title: "La multiplication de tête", content: `
      <h4>Multiplier par 10 ou par 100</h4>
      <div class="regle">Multiplier par <strong>10</strong> : chaque chiffre avance d'<strong>un rang</strong> vers la gauche. Il vaut 10 fois plus : les unités deviennent des dizaines, les dizaines des centaines, les centaines des milliers.<br>Multiplier par <strong>100</strong> : chaque chiffre avance de <strong>deux rangs</strong>. Les unités deviennent des centaines.</div>
      <div class="exemple">23 × 10 = 230 : 23 unités deviennent 23 dizaines.<br>23 × 100 = 2 300 : 23 unités deviennent 23 centaines.<br>724 × 10 = 7 240</div>
      <p>On écrit alors un ou deux zéros pour remplir les places vides à droite.</p>
      <h4>Multiplier par 4</h4>
      <p>Je prends le <strong>double</strong>, puis encore le <strong>double</strong>.</p>
      <div class="exemple">4 × 37 : double de 37 = 74 ; double de 74 = <strong>148</strong>.</div>
      <h4>Multiplier par 8</h4>
      <p>Je prends le double <strong>trois fois</strong>.</p>
      <div class="exemple">8 × 27 : 54, puis 108, puis <strong>216</strong>.</div>
      <h4>Multiplier par 20, 30, 40…</h4>
      <p>Je coupe la dizaine : 40 = 4 × 10. Je multiplie par 4, puis par 10.</p>
      <div class="exemple">9 × 40 = 9 × 4 × 10 = 36 × 10 = <strong>360</strong><br>6 × 70 = 6 × 7 × 10 = 42 × 10 = <strong>420</strong></div>
      <h4>Couper un nombre en deux</h4>
      <p>Pour multiplier un grand nombre par un petit, je coupe le grand nombre en <strong>dizaines</strong> et <strong>unités</strong>.</p>
      <div class="exemple">23 × 7 : je coupe 23 en 20 + 3.<br>« 23 fois 7, c'est 20 fois 7 plus 3 fois 7. »<br>20 × 7 = 140 et 3 × 7 = 21.<br>140 + 21 = <strong>161</strong><br>7 × 23 donne le même résultat.</div>
      <div class="exemple">6 × 45 : je coupe 45 en 40 + 5.<br>6 × 40 = 240 et 6 × 5 = 30.<br>240 + 30 = <strong>270</strong></div>
      <p>Imagine 23 rangées de 7 carreaux. Tu comptes 20 rangées, puis les 3 autres. Tu as bien compté tous les carreaux.</p>
      <h4>Quelle méthode choisir ?</h4>
      <table><tr><th>Calcul</th><th>Méthode rapide</th></tr>
        <tr><td>52 × 10</td><td>Les chiffres avancent d'un rang : 520</td></tr>
        <tr><td>4 × 45</td><td>Double du double : 90, puis 180</td></tr>
        <tr><td>7 × 80</td><td>7 × 8 = 56, puis × 10 : 560</td></tr>
        <tr><td>12 × 6</td><td>10 × 6 + 2 × 6 = 60 + 12 = 72</td></tr></table>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Pour 23 × 7, il faut multiplier les dizaines <strong>et</strong> les unités par 7. 20 × 7 + 3 est faux.</li>
        <li>Multiplier par 4, ce n'est pas ajouter 4.</li>
        <li>5 × 40 = 200 : 5 × 4 = 20, puis 20 × 10 = 200. Il y a bien deux zéros.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Multiplier un nombre par 10 ou par 100.</li>
        <li>Multiplier par 4, par 8 et par un nombre entier de dizaines.</li>
        <li>Calculer un produit en coupant un nombre. Tu peux noter les étapes.</li>
        <li>But en fin d'année : 15 calculs de tête justes en 3 minutes.</li>
      </ul>`},
    {id: "multiplication-posee-ce2", title: "La multiplication posée", content: `
      <h4>Quand poser une multiplication ?</h4>
      <p>Je cherche d'abord à calculer de tête. Si c'est trop long, je pose l'opération. J'écris en dessous le nombre qui a <strong>le moins de chiffres</strong> : 16 × 548 et 548 × 16 donnent le même produit, mais on pose 548 au-dessus de 16.</p>
      <h4>Multiplier par un nombre à un chiffre</h4>
      <div class="regle">Je multiplie chaque chiffre du nombre du haut. Je commence par les <strong>unités</strong>. J'ajoute les retenues <strong>après</strong> avoir multiplié.</div>
      <div class="exemple">124 × 3<br>Unités : 3 × 4 = 12. J'écris 2, je retiens 1.<br>Dizaines : 3 × 2 = 6, plus 1 = 7. J'écris 7.<br>Centaines : 3 × 1 = 3. J'écris 3.<br>Produit : <strong>372</strong></div>
      <h4>Multiplier par un nombre à deux chiffres</h4>
      <p>Je coupe le petit nombre en dizaines et unités. Je fais <strong>deux</strong> multiplications, puis j'additionne.</p>
      <div class="exemple">548 × 16, avec 16 = 10 + 6<br>1re ligne : 548 × 6 = 3 288<br>2e ligne : 548 × 10 = 5 480<br>Addition : 3 288 + 5 480 = <strong>8 768</strong></div>
      <div class="exemple">47 × 23, avec 23 = 20 + 3<br>1re ligne : 47 × 3 = 141<br>2e ligne : 47 × 20 = 940<br>Addition : 141 + 940 = <strong>1 081</strong></div>
      <h4>Les étapes à suivre</h4>
      <ul>
        <li>J'écris le grand nombre en haut et le petit en bas. J'aligne les unités.</li>
        <li>Je multiplie par le chiffre des <strong>unités</strong> : c'est la première ligne.</li>
        <li>J'écris un <strong>0</strong> à droite de la deuxième ligne, car je multiplie par des <strong>dizaines</strong>.</li>
        <li>Je multiplie par le chiffre des dizaines.</li>
        <li>J'additionne les deux lignes.</li>
      </ul>
      <h4>Vérifier que le résultat est possible</h4>
      <p>Je remplace les nombres par des nombres proches et faciles.</p>
      <div class="exemple">47 × 23 : 47 est proche de 50 et 23 est proche de 20.<br>50 × 20 = 1 000. Le résultat 1 081 est possible. Un résultat comme 235 serait faux.</div>
      <h4>Problème résolu</h4>
      <div class="exemple">Une salle a 24 rangées de 35 sièges. Combien y a-t-il de sièges ?<br>35 × 4 = 140 et 35 × 20 = 700. 140 + 700 = 840.<br>Il y a <strong>840 sièges</strong>.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Oublier le 0 de la deuxième ligne.</li>
        <li>Oublier une retenue, ou la multiplier : on l'ajoute après.</li>
        <li>Mélanger les retenues des deux lignes. Barre celles de la première ligne quand tu as fini.</li>
        <li>S'il y a un zéro en haut : 3 × 0 = 0, mais on ajoute quand même la retenue. 205 × 3 = 615.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Poser la multiplication d'un nombre à 2 ou 3 chiffres par un nombre à 1 ou 2 chiffres.</li>
        <li>Vérifier que ton résultat est possible.</li>
      </ul>`},
    {id: "division-ce2", title: "Le sens de la division", content: `
      <h4>À quoi sert la division ?</h4>
      <p>On divise pour faire des <strong>parts égales</strong>. Le signe est <strong>÷</strong>. On lit « divisé par ».</p>
      <h4>Chercher la valeur d'une part</h4>
      <p>Je connais le nombre de parts. Je cherche <strong>combien il y a dans chaque part</strong>.</p>
      <div class="exemple">24 billes sont partagées entre 4 enfants. Combien de billes chacun a-t-il ?<br>24 ÷ 4 = 6, car 4 × 6 = 24. Chaque enfant a <strong>6 billes</strong>.</div>
      <h4>Chercher le nombre de parts</h4>
      <p>Je connais la taille d'une part. Je cherche <strong>combien de parts je peux faire</strong>.</p>
      <div class="exemple">On range 30 œufs dans des boîtes de 6. Combien de boîtes faut-il ?<br>30 ÷ 6 = 5, car 5 × 6 = 30. Il faut <strong>5 boîtes</strong>.</div>
      <h4>Division et multiplication</h4>
      <div class="regle">La division est l'opération <strong>inverse</strong> de la multiplication. Une multiplication donne deux divisions.</div>
      <div class="exemple">7 × 13 = 91, donc 91 ÷ 7 = 13 et 91 ÷ 13 = 7.<br>6 × 8 = 48, donc 48 ÷ 6 = 8 et 48 ÷ 8 = 6.</div>
      <h4>Méthode</h4>
      <p>Pour calculer 42 ÷ 7 : 1. Je me demande « 7 fois combien font 42 ? ». 2. Je cherche dans la table de 7. 3. Je trouve 7 × 6 = 42. 4. J'écris 42 ÷ 7 = 6.</p>
      <h4>Diviser de tête</h4>
      <ul>
        <li>Diviser par 2, c'est prendre la <strong>moitié</strong> : 80 ÷ 2 = 40.</li>
        <li>Diviser par 4, c'est prendre la moitié de la moitié : 100 ÷ 4 : 50, puis 25.</li>
        <li>Avec des dizaines : 120 ÷ 4, c'est 12 dizaines ÷ 4 = 3 dizaines = 30.</li>
      </ul>
      <h4>Quand il en reste</h4>
      <p>Parfois, le partage ne tombe pas juste. Ce qui n'est pas partagé est le <strong>reste</strong>.</p>
      <div class="exemple">17 bonbons par sachets de 5. 3 × 5 = 15 et 4 × 5 = 20, c'est trop.<br>On fait <strong>3 sachets</strong> et il reste <strong>2 bonbons</strong>, car 17 = 3 × 5 + 2.</div>
      <p>Le reste est toujours plus petit que le nombre par lequel on divise : ici, 2 &lt; 5.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>On ne peut pas changer l'ordre : 24 ÷ 4 n'est pas pareil que 4 ÷ 24.</li>
        <li>Les parts doivent être <strong>égales</strong>.</li>
        <li>Relis la question : on cherche le nombre de parts, ou ce qu'il y a dans une part ?</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Reconnaître une situation de division et utiliser le signe ÷.</li>
        <li>Trouver le résultat avec les tables.</li>
        <li>Écrire les deux divisions qui vont avec une multiplication.</li>
      </ul>`},
    {id: "problemes-additifs-ce2", title: "Les problèmes d'addition et de soustraction", content: `
      <h4>La méthode en 4 étapes</h4>
      <ul>
        <li><strong>1. Je comprends.</strong> Je lis tout. Je raconte l'histoire avec mes mots. Je repère la question.</li>
        <li><strong>2. Je modélise.</strong> Je fais un schéma et je choisis l'opération.</li>
        <li><strong>3. Je calcule.</strong></li>
        <li><strong>4. Je réponds.</strong> J'écris une phrase avec l'unité. Je me demande : est-ce possible ? Une partie ne peut pas être plus grande que le tout.</li>
      </ul>
      <h4>Des parties et un tout</h4>
      <div class="regle">Je cherche le <strong>tout</strong> : j'<strong>additionne</strong> les parties.<br>Je cherche une <strong>partie</strong> : je <strong>soustrais</strong> du tout la partie connue.</div>
      <table><tr><th>Le tout</th><th>Partie 1</th><th>Partie 2</th></tr>
        <tr><td>1 450 livres</td><td>980 romans</td><td>? BD</td></tr></table>
      <div class="exemple">Une bibliothèque a 1 450 livres : 980 romans et des BD. Combien a-t-elle de BD ?<br>Je cherche une partie : 1 450 − 980 = 470. Elle a <strong>470 BD</strong>.</div>
      <h4>Avant et après</h4>
      <p>Il y a un début, un changement et une fin. Une droite avec un saut peut t'aider.</p>
      <div class="exemple">Il y avait des voyageurs dans un train. 45 descendent. Il en reste 120. Combien y en avait-il au début ?<br>Avant, il y en avait plus : 120 + 45 = 165. Il y avait <strong>165 voyageurs</strong>.</div>
      <h4>Comparer</h4>
      <p>« De plus » et « de moins » parlent de l'<strong>écart</strong> entre deux nombres.</p>
      <div class="exemple">Une tour mesure 324 m. Une autre mesure 210 m. Combien la première a-t-elle de mètres de plus ?<br>324 − 210 = 114. Elle a <strong>114 m de plus</strong>.</div>
      <h4>Des problèmes en deux étapes</h4>
      <div class="exemple">Une classe a 83 livres. On en apporte 18, puis on en prête 27.<br>83 + 18 = 101, puis 101 − 27 = <strong>74 livres</strong>.</div>
      <div class="exemple">Le panier rouge contient 188 billes. Le panier bleu en contient 75 de plus. Combien y a-t-il de billes en tout ?<br>Étape 1, le panier bleu : 188 + 75 = 263.<br>Étape 2, les deux paniers : 188 + 263 = 451.<br>Il y a <strong>451 billes</strong> en tout.</div>
      <h4>Avec des prix et des fractions</h4>
      <div class="exemple">Un cahier coûte 2,50 € et un stylo 1,20 €. En tout : 2,50 € + 1,20 € = <strong>3,70 €</strong>.</div>
      <div class="exemple">Je peins 3/8 d'un mur en bleu et 2/8 en vert. En tout : 3/8 + 2/8 = <strong>5/8</strong> du mur. Il reste 8/8 − 5/8 = <strong>3/8</strong>.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Le mot « plus » ne veut pas toujours dire addition. <em>J'ai 12 billes, c'est 5 de plus que toi</em> : tu as 12 − 5 = 7 billes.</li>
        <li>Un nombre de l'énoncé peut être inutile.</li>
        <li>Dans un problème à deux étapes, relis la question avant de répondre.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Faire un schéma et choisir entre + et −.</li>
        <li>Résoudre un problème en une ou deux étapes.</li>
        <li>Vérifier que la réponse est possible.</li>
      </ul>`},
    {id: "problemes-multiplicatifs-ce2", title: "Les problèmes de multiplication et de division", content: `
      <h4>Reconnaître des parts égales</h4>
      <p>Raconte l'histoire : y a-t-il plusieurs fois la <strong>même quantité</strong> ? Dessine une barre coupée en parts égales.</p>
      <table><tr><th>Je cherche…</th><th>Opération</th><th>Exemple</th></tr>
        <tr><td>le tout</td><td>×</td><td>4 sacs de 9 bonbons : 4 × 9 = 36 bonbons</td></tr>
        <tr><td>la valeur d'une part</td><td>÷</td><td>6 livres pareils coûtent 72 € : 72 ÷ 6 = 12 € le livre</td></tr>
        <tr><td>le nombre de parts</td><td>÷</td><td>35 élèves en équipes de 5 : 35 ÷ 5 = 7 équipes</td></tr></table>
      <h4>Fois plus, fois moins</h4>
      <div class="regle">« 4 <strong>fois</strong> plus » : je <strong>multiplie</strong> par 4. « 4 <strong>de</strong> plus » : j'<strong>ajoute</strong> 4.<br>« 4 <strong>fois</strong> moins » : je <strong>divise</strong> par 4. « 4 <strong>de</strong> moins » : je <strong>soustrais</strong> 4.</div>
      <div class="exemple">Un casque coûte 32 €. Une trottinette coûte 4 fois plus cher.<br>4 × 32 = 128. La trottinette coûte <strong>128 €</strong>.</div>
      <div class="exemple">Une corde mesure 40 m. Une ficelle est 5 fois moins longue.<br>40 ÷ 5 = 8. La ficelle mesure <strong>8 m</strong>.</div>
      <h4>Compter toutes les possibilités</h4>
      <p>Avec <strong>deux</strong> sortes d'objets, je fais un <strong>tableau</strong>.</p>
      <table><tr><th></th><th>T-shirt bleu</th><th>T-shirt vert</th><th>T-shirt rouge</th></tr>
        <tr><th>Pantalon</th><td>tenue 1</td><td>tenue 2</td><td>tenue 3</td></tr>
        <tr><th>Short</th><td>tenue 4</td><td>tenue 5</td><td>tenue 6</td></tr></table>
      <p>2 bas et 3 T-shirts : 2 × 3 = <strong>6 tenues</strong>. De même, 3 pantalons et 7 T-shirts donnent 3 × 7 = <strong>21 tenues</strong>.</p>
      <p>Avec <strong>trois</strong> sortes d'objets, je fais un <strong>arbre</strong> : chaque choix ouvre de nouvelles branches.</p>
      <div class="exemple">2 chapeaux, 3 T-shirts et 2 pantalons.<br>De chaque chapeau partent 3 branches, une par T-shirt : 2 × 3 = 6. De chaque T-shirt partent 2 branches, une par pantalon : 6 × 2 = <strong>12 costumes</strong>.</div>
      <h4>Plusieurs étapes, plusieurs opérations</h4>
      <div class="exemple">On achète 7 litres d'huile à 2 € le litre. On paie avec 20 €. Combien rend-on ?<br>Étape 1 : 7 × 2 = 14 €. Étape 2 : 20 − 14 = 6 €.<br>On rend <strong>6 €</strong>.</div>
      <div class="exemple">Un restaurant a 4 tables de 6 places et 7 tables de 4 places. Combien y a-t-il de places ?<br>4 × 6 = 24. 7 × 4 = 28. 24 + 28 = 52.<br>Il y a <strong>52 places</strong>.</div>
      <h4>Partager une somme d'argent</h4>
      <div class="exemple">3 enfants se partagent 9,60 €. 9 € ÷ 3 = 3 € et 60 centimes ÷ 3 = 20 centimes. Chacun a <strong>3,20 €</strong>.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Confondre « fois plus » et « de plus ».</li>
        <li>S'arrêter après la première étape.</li>
        <li>Oublier l'unité dans la réponse : €, m, places…</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Choisir entre × et ÷ avec un schéma.</li>
        <li>Résoudre un problème en deux ou trois étapes.</li>
        <li>Trouver toutes les possibilités avec un tableau ou un arbre.</li>
      </ul>`},
    {id: "fractions-ce2", title: "Les fractions et les fractions égales", content: `
      <h4>Qu'est-ce qu'une fraction ?</h4>
      <p>Je partage une <strong>unité</strong> (une tarte, une bande) en <strong>parts égales</strong>. J'en prends quelques-unes. La fraction dit combien.</p>
      <div class="regle">Dans <strong>3/4</strong> : le nombre du <strong>bas</strong>, 4, dit en combien de parts égales on a partagé. C'est le <strong>dénominateur</strong>. Le nombre du <strong>haut</strong>, 3, dit combien de parts on prend. C'est le <strong>numérateur</strong>.</div>
      <p>Ici, on écrit 3/4. Sur ton cahier, tu écris le 3 au-dessus du trait et le 4 en dessous. Au CE2, le nombre du bas va jusqu'à 12 et la fraction ne dépasse pas 1.</p>
      <h4>Lire les fractions</h4>
      <table><tr><th>Fraction</th><th>Lecture</th><th>Fraction</th><th>Lecture</th></tr>
        <tr><td>1/2</td><td>un demi</td><td>1/6</td><td>un sixième</td></tr>
        <tr><td>1/3</td><td>un tiers</td><td>5/8</td><td>cinq huitièmes</td></tr>
        <tr><td>3/4</td><td>trois quarts</td><td>3/10</td><td>trois dixièmes</td></tr>
        <tr><td>2/5</td><td>deux cinquièmes</td><td>7/12</td><td>sept douzièmes</td></tr></table>
      <h4>L'unité entière</h4>
      <p>Si je prends toutes les parts, j'ai l'unité entière : 2/2 = 1 ; 4/4 = 1 ; 10/10 = 1.</p>
      <h4>Des fractions égales</h4>
      <p>Deux fractions différentes peuvent représenter la <strong>même quantité</strong>.</p>
      <div class="exemple">Je coupe une tarte en 2 et je prends 1 part : 1/2. Je coupe la même tarte en 4 et je prends 2 parts : 2/4. J'ai autant de tarte. Donc 1/2 = 2/4.</div>
      <ul>
        <li>1/2 = 2/4 = 3/6 = 4/8 = 5/10 = 6/12</li>
        <li>1/3 = 2/6 = 3/9 = 4/12 et 2/3 = 4/6 = 6/9 = 8/12</li>
        <li>1/4 = 2/8 = 3/12 et 3/4 = 6/8 = 9/12</li>
        <li>1/5 = 2/10 ; 2/5 = 4/10 ; 3/5 = 6/10 ; 4/5 = 8/10</li>
      </ul>
      <h4>Expliquer pourquoi c'est égal</h4>
      <div class="regle">Si je fais des parts <strong>2 fois plus petites</strong> et si j'en prends <strong>2 fois plus</strong>, alors je prends la <strong>même quantité</strong>.</div>
      <div class="exemple">3/4 = 6/8. Je plie une bande en 4 et je colorie 3 parts. Je coupe chaque part en 2 : la bande a 8 parts et 6 sont coloriées. La partie coloriée n'a pas changé.</div>
      <h4>Trouver le nombre manquant</h4>
      <div class="exemple">?/8 = 1/2. En tout, il y a 8 parts. La moitié de 8 parts, c'est 4 parts. Donc <strong>4/8</strong> = 1/2.</div>
      <div class="exemple">Parmi 1/3, 2/4, 3/4, 2/6 et 3/6, lesquelles sont égales à 1/2 ? Le nombre du haut doit être la moitié du nombre du bas : <strong>2/4 et 3/6</strong>.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Les parts doivent être <strong>égales</strong>. Un gâteau coupé en 3 morceaux différents ne donne pas des tiers.</li>
        <li>1/4 se lit « un quart », pas « un quatrième ».</li>
        <li>La moitié d'une petite pizza n'est pas égale à la moitié d'une grande : il faut la même unité.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Lire, écrire et représenter une fraction.</li>
        <li>Trouver des fractions égales et expliquer avec un dessin.</li>
        <li>Trouver le nombre du haut qui manque.</li>
      </ul>`},
    {id: "mesure-fractions-ce2", title: "La mesure des longueurs avec des fractions", content: `
      <h4>Pourquoi des fractions ?</h4>
      <p>Je mesure un segment avec une bande. Cette bande est mon <strong>unité</strong>. Parfois, la longueur ne tombe pas juste : il y a 2 bandes et un petit bout. Les nombres entiers ne suffisent plus. J'utilise des <strong>fractions d'unité</strong>.</p>
      <h4>Fabriquer une règle en quarts</h4>
      <p>Je prends une bande qui mesure 1 unité. Je la plie en 2, puis encore en 2. J'ai <strong>4 parts égales</strong>. Chaque part mesure 1/4 d'unité.</p>
      <table><tr><th>Début</th><th>1er pli</th><th>2e pli</th><th>3e pli</th><th>Fin</th></tr>
        <tr><td>0</td><td>1/4</td><td>2/4</td><td>3/4</td><td>1</td></tr></table>
      <h4>Fabriquer une règle en dixièmes</h4>
      <p>Sur un quadrillage, je trace une unité de <strong>10 carreaux</strong>. Chaque carreau mesure 1/10 d'unité. J'écris 0, 1/10, 2/10, 3/10… jusqu'à 9/10, puis 1.</p>
      <h4>Mesurer</h4>
      <div class="regle">1. Je place le 0 au début du segment.<br>2. Je compte les unités entières.<br>3. Je compte les parts d'unité qui restent.</div>
      <div class="exemple">Le segment finit sur 3/4 : sa longueur est <strong>trois quarts d'unité</strong>.<br>2 unités entières et 1 part d'un quart : sa longueur est <strong>2 unités + 1/4 d'unité</strong>.<br>Le segment finit entre deux traits : sa longueur est <strong>comprise entre 7/10 et 8/10</strong> d'unité.</div>
      <h4>Tracer avec des fractions égales</h4>
      <p>J'ai une règle en dixièmes. Je cherche la fraction égale en dixièmes.</p>
      <table><tr><th>Longueur à tracer</th><th>Je transforme</th><th>Je trace</th></tr>
        <tr><td>1/2 unité</td><td>1/2 = 5/10</td><td>5 parts</td></tr>
        <tr><td>1 unité + 1/5</td><td>1/5 = 2/10</td><td>1 unité et 2 parts</td></tr>
        <tr><td>2 unités + 3/5</td><td>3/5 = 6/10</td><td>2 unités et 6 parts</td></tr></table>
      <h4>Ranger les fractions sur la règle</h4>
      <p>De 0 vers 1, les fractions sont dans l'<strong>ordre croissant</strong> : 1/10, puis 2/10, puis 3/10… Deux fractions <strong>égales</strong> sont sur le <strong>même trait</strong> : 1/2 et 5/10, ou 2/2 et 1.</p>
      <div class="exemple">Ranger 7/10, 1/2 et 1/5.<br>1/2 = 5/10 et 1/5 = 2/10.<br>2/10 &lt; 5/10 &lt; 7/10, donc 1/5 &lt; 1/2 &lt; 7/10.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Je compte les <strong>espaces</strong>, pas les traits. 4 espaces entre 0 et 1 : ce sont des quarts.</li>
        <li>Les parts doivent être égales : je plie bien bord à bord.</li>
        <li>Si l'unité change, la longueur de 1/4 d'unité change aussi.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Fabriquer une règle graduée en quarts ou en dixièmes d'unité.</li>
        <li>Mesurer et tracer une longueur avec des fractions d'unité.</li>
        <li>Placer et ranger des fractions entre 0 et 1.</li>
      </ul>`},
    {id: "calcul-fractions-ce2", title: "La comparaison et le calcul de fractions", content: `
      <h4>Comparer : les parts ont la même taille</h4>
      <div class="regle">Si le nombre du <strong>bas</strong> est le même, la plus grande fraction est celle qui a le plus grand nombre en <strong>haut</strong>.</div>
      <div class="exemple">5/12 &lt; 7/12 : ce sont des douzièmes. 5 parts, c'est moins que 7 parts.</div>
      <h4>Comparer : on prend autant de parts</h4>
      <div class="regle">Si le nombre du <strong>haut</strong> est le même, la plus grande fraction est celle qui a le plus <strong>petit</strong> nombre en bas. Plus on coupe, plus les parts sont petites.</div>
      <div class="exemple">1/3 &gt; 1/4 : un tiers de tarte est plus gros qu'un quart.<br>5/12 &lt; 5/8 : un douzième est plus petit qu'un huitième.</div>
      <h4>Comparer : les parts sont différentes</h4>
      <p>Je transforme une fraction pour avoir des parts de <strong>même taille</strong>. Je m'aide d'un dessin.</p>
      <div class="exemple">Comparer 7/12 et 5/6.<br>1/6 = 2/12, donc 5/6 = 10/12.<br>7/12 &lt; 10/12, donc 7/12 &lt; 5/6.</div>
      <h4>Comparer à 1/2</h4>
      <p>La moitié aide souvent : 3/8 &lt; 1/2, car 1/2 = 4/8. Et 5/8 &gt; 1/2. Donc 3/8 &lt; 5/8.</p>
      <h4>Additionner et soustraire des parts de même taille</h4>
      <div class="regle">J'ajoute ou je soustrais les nombres du <strong>haut</strong>. Le nombre du <strong>bas</strong> ne change pas.</div>
      <div class="exemple">1/4 + 2/4 = 3/4 (un quart + deux quarts = trois quarts)<br>7/10 − 4/10 = 3/10<br>1 − 2/5 = 5/5 − 2/5 = 3/5</div>
      <h4>Additionner et soustraire des parts différentes</h4>
      <p>Je cherche d'abord une fraction égale, pour avoir la même taille de parts.</p>
      <div class="exemple">1/2 + 1/4 : je sais que 1/2 = 2/4. Donc 2/4 + 1/4 = <strong>3/4</strong>.<br>5/8 − 1/4 : je sais que 1/4 = 2/8. Donc 5/8 − 2/8 = <strong>3/8</strong>.<br>1/3 + 1/6 : je sais que 1/3 = 2/6. Donc 2/6 + 1/6 = 3/6 = <strong>1/2</strong>.</div>
      <h4>Problèmes résolus</h4>
      <div class="exemple">Trois enfants mangent un gâteau : l'un 1/10, l'autre 3/10, le dernier 2/10. Ils ont mangé 6/10. Il reste 10/10 − 6/10 = <strong>4/10</strong> du gâteau.</div>
      <div class="exemple">Une bouteille est pleine. On boit 1/2 de la bouteille, puis 3/10. Combien en reste-t-il ?<br>1/2 = 5/10. On a bu 5/10 + 3/10 = 8/10.<br>Il reste 10/10 − 8/10 = <strong>2/10</strong> de la bouteille. C'est aussi 1/5.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>1/4 + 2/4 ne fait pas 3/8 : on n'additionne jamais les nombres du bas.</li>
        <li>1/8 n'est pas plus grand que 1/4. Avec 8 parts, chaque part est plus petite.</li>
        <li>On compare toujours des parts de la même unité.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Comparer deux fractions plus petites que 1.</li>
        <li>Additionner et soustraire des fractions, en t'aidant d'un dessin si les parts sont différentes.</li>
      </ul>`},
    {id: "longueurs-ce2", title: "Les longueurs et le périmètre", content: `
      <h4>Les unités de longueur</h4>
      <table><tr><th>Unité</th><th>Relation</th><th>Exemple</th></tr>
        <tr><td>kilomètre (km)</td><td>1 km = 1 000 m</td><td>la distance entre deux villes</td></tr>
        <tr><td>mètre (m)</td><td>1 m = 10 dm = 100 cm = 1 000 mm</td><td>la longueur de la classe</td></tr>
        <tr><td>décimètre (dm)</td><td>1 dm = 10 cm</td><td>un paquet de mouchoirs</td></tr>
        <tr><td>centimètre (cm)</td><td>1 cm = 10 mm</td><td>la largeur d'un doigt</td></tr>
        <tr><td>millimètre (mm)</td><td>10 mm = 1 cm</td><td>l'épaisseur d'une pièce de monnaie : environ 2 mm</td></tr></table>
      <h4>Convertir</h4>
      <p>Convertir, c'est changer d'unité. Je pars toujours de la relation que je connais.</p>
      <div class="exemple">6 cm = 6 × 10 mm = 60 mm<br>3 cm + 4 mm = 30 mm + 4 mm = 34 mm<br>16 m = 160 dm = 1 600 cm<br>6 km = 6 000 m<br>215 cm = 200 cm + 15 cm = 2 m + 1 dm + 5 cm<br>5 km + 750 m = 5 000 m + 750 m = 5 750 m</div>
      <h4>Mesurer et tracer</h4>
      <ul>
        <li>Je place le <strong>0</strong> de la règle au début du segment.</li>
        <li>Je lis le nombre à l'autre bout. Les petits traits sont des millimètres.</li>
        <li>Un segment de 72 mm mesure 7 cm et 2 mm.</li>
      </ul>
      <h4>Estimer</h4>
      <p>Avant de mesurer, imagine une réponse. Choisis l'unité qui va bien : km pour une route, mm pour une épaisseur. Une porte mesure environ 2 m de haut. Un crayon neuf mesure un peu moins de 20 cm. En marchant, on fait 1 km en 15 minutes environ. Retiens aussi la distance entre chez toi et une ville proche : elle t'aide à estimer les autres.</p>
      <h4>Le périmètre</h4>
      <div class="regle">Le <strong>périmètre</strong> est la longueur du <strong>contour</strong> d'une figure. Pour le trouver, j'additionne la longueur de tous les côtés.</div>
      <div class="exemple">Un triangle a des côtés de 3 cm, 4 cm et 6 cm.<br>Périmètre : 3 + 4 + 6 = <strong>13 cm</strong>.</div>
      <p>Dans un rectangle, les côtés opposés sont égaux. Il suffit de mesurer deux côtés. Dans un carré, un seul suffit.</p>
      <div class="exemple">Rectangle de 7 cm sur 3 cm : 7 + 3 + 7 + 3 = <strong>20 cm</strong>.<br>Carré de côté 6 cm : 6 + 6 + 6 + 6 = <strong>24 cm</strong>.</div>
      <h4>Comparer des périmètres sans règle graduée</h4>
      <p>Avec le <strong>compas</strong>, je reporte tous les côtés bout à bout sur une droite. J'obtiens un segment aussi long que le périmètre. Le segment le plus long montre le plus grand périmètre.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Avant d'additionner, il faut la <strong>même unité</strong>.</li>
        <li>Commencer à mesurer au 1 au lieu du 0.</li>
        <li>Une figure plus « grosse » n'a pas toujours un plus grand périmètre.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Choisir la bonne unité et convertir.</li>
        <li>Mesurer et tracer un segment au millimètre près.</li>
        <li>Calculer le périmètre d'un polygone.</li>
      </ul>`},
    {id: "masses-contenances-ce2", title: "Les masses et les contenances", content: `
      <h4>Les masses</h4>
      <p>La <strong>masse</strong> dit si un objet est lourd ou léger. On la mesure avec une <strong>balance</strong>.</p>
      <table><tr><th>Unité</th><th>Relation</th><th>Exemple</th></tr>
        <tr><td>gramme (g)</td><td></td><td>un trombone : environ 1 g</td></tr>
        <tr><td>kilogramme (kg)</td><td>1 kg = 1 000 g</td><td>un litre d'eau : 1 kg</td></tr>
        <tr><td>tonne (t)</td><td>1 t = 1 000 kg</td><td>une petite voiture : environ 1 t</td></tr></table>
      <div class="exemple">3 kg = 3 000 g<br>5 462 g = 5 kg + 462 g<br>2 t = 2 000 kg<br>5 350 kg = 5 t + 350 kg</div>
      <h4>Comparer des masses</h4>
      <p>Sur une balance à deux plateaux (balance Roberval), le plateau le plus <strong>bas</strong> porte l'objet le plus <strong>lourd</strong>. Si les plateaux sont au même niveau, les masses sont égales.</p>
      <div class="exemple">Ranger 2 kg, 1 850 g et 2 kg + 30 g.<br>Je mets tout en grammes : 2 000 g, 1 850 g, 2 030 g.<br>Du plus léger au plus lourd : 1 850 g, 2 kg, 2 kg + 30 g.</div>
      <h4>Estimer une masse</h4>
      <p>Une feuille de papier : environ 5 g. Une pomme : environ 150 g. Un gros dictionnaire : environ 2 kg. Un seau de 10 litres d'eau : environ 10 kg.</p>
      <h4>Les contenances</h4>
      <p>La <strong>contenance</strong> est la quantité de liquide qu'un récipient peut contenir.</p>
      <div class="regle">On utilise le <strong>litre</strong> (L), le <strong>décilitre</strong> (dL) et le <strong>centilitre</strong> (cL).<br>1 L = 10 dL = 100 cL<br>1 dL = 10 cL</div>
      <div class="exemple">3 L = 300 cL<br>780 cL = 700 cL + 80 cL = 7 L + 80 cL<br>25 dL = 2 L + 5 dL<br>La moitié d'une bouteille de 1 L, c'est 50 cL.</div>
      <h4>Comparer des contenances</h4>
      <ul>
        <li>En <strong>versant</strong> : je remplis un récipient et je le vide dans l'autre. S'il déborde, le premier contient plus.</li>
        <li>En <strong>comptant</strong> combien de verres identiques remplissent chaque récipient.</li>
        <li>En <strong>mesurant</strong> avec un verre gradué.</li>
      </ul>
      <h4>Estimer une contenance</h4>
      <p>Un verre : environ 20 cL. Une bouteille d'eau : souvent 1 L ou 1 L et demi. Un arrosoir ou un seau : environ 10 L.</p>
      <h4>Problème résolu</h4>
      <div class="exemple">Combien de verres de 20 cL peut-on remplir avec 1 L de jus ?<br>1 L = 100 cL et 5 × 20 = 100. On remplit <strong>5 verres</strong>.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Un objet gros n'est pas toujours lourd : un ballon est plus léger qu'une petite boule de pétanque.</li>
        <li>Un récipient haut et fin peut contenir moins qu'un récipient large et bas.</li>
        <li>Mets les mesures dans la même unité avant de comparer.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Choisir la bonne unité : g, kg, t, L, dL ou cL.</li>
        <li>Convertir, comparer et estimer.</li>
        <li>Résoudre un problème de masse ou de contenance.</li>
      </ul>`},
    {id: "monnaie-ce2", title: "La monnaie et l'écriture à virgule", content: `
      <h4>Les euros et les centimes</h4>
      <div class="regle">1 euro = 100 centimes</div>
      <ul>
        <li>Les pièces : 1, 2, 5, 10, 20 et 50 centimes, puis 1 € et 2 €.</li>
        <li>Les billets : 5 €, 10 €, 20 €, 50 €, 100 € et 200 €. Il reste aussi quelques billets de 500 €, mais on n'en fabrique plus.</li>
      </ul>
      <p>On échange par dix : 10 pièces de 1 centime = 10 centimes ; 10 pièces de 10 centimes = 1 € ; 10 pièces de 1 € = 10 € ; 10 billets de 10 € = 100 € ; 10 billets de 100 € = 1 000 €.</p>
      <h4>Écrire un prix avec une virgule</h4>
      <p>La virgule sépare les <strong>euros</strong> et les <strong>centimes</strong>. Le chiffre juste avant la virgule est celui des <strong>unités</strong> d'euro. Dans un prix, on écrit <strong>deux chiffres</strong> après la virgule.</p>
      <table><tr><th>Prix</th><th>Ce que cela veut dire</th></tr>
        <tr><td>2,17 €</td><td>2 € et 17 centimes</td></tr>
        <tr><td>3,50 €</td><td>3 € et 50 centimes</td></tr>
        <tr><td>12,05 €</td><td>12 € et 5 centimes</td></tr>
        <tr><td>0,20 €</td><td>20 centimes</td></tr>
        <tr><td>17,00 €</td><td>17 €</td></tr></table>
      <div class="exemple">345 centimes = 300 centimes + 45 centimes = 3 € + 45 centimes = 3,45 €</div>
      <h4>Comparer des sommes</h4>
      <p>Je compare d'abord les euros. S'ils sont égaux, je compare les centimes : 4,90 € &lt; 5,10 € et 4,90 € &gt; 4,09 €.</p>
      <p>Plus de pièces ne veut pas dire plus d'argent ! 50 pièces de 10 centimes font 5 €. 3 pièces de 2 € font 6 €.</p>
      <h4>Additionner et soustraire des prix</h4>
      <p>Je pose l'opération comme d'habitude. J'aligne les <strong>virgules</strong> l'une sous l'autre.</p>
      <div class="exemple">4,56 € + 15,30 € = <strong>19,86 €</strong><br>43,45 € + 68 centimes = 43,45 + 0,68 = <strong>44,13 €</strong><br>143 € + 3,67 € + 54 centimes = 143,00 + 3,67 + 0,54 = <strong>147,21 €</strong></div>
      <div class="exemple">143,45 € − 68 € : j'écris 68,00 €.<br>143,45 − 68,00 = <strong>75,45 €</strong><br>74,36 € − 12,50 € : 36 − 50 centimes, impossible. J'échange 1 € contre 100 centimes : 136 − 50 = 86 centimes et 73 − 12 = 61 €. Reste <strong>61,86 €</strong>.</div>
      <h4>Payer et rendre la monnaie</h4>
      <div class="exemple">Payer 3,70 € sans pièce de 1 € : 2 € + 50 c + 50 c + 50 c + 20 c.</div>
      <p>Pour rendre, j'avance du prix jusqu'à la somme donnée, par petits bonds.</p>
      <div class="exemple">Un achat coûte 3,68 €. Je paie avec 5 €.<br>De 3,68 € à 4 € : 32 centimes. De 4 € à 5 € : 1 €.<br>On me rend <strong>1,32 €</strong>.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>3 € et 5 centimes s'écrit <strong>3,05 €</strong>, pas 3,5 €.</li>
        <li>3,50 € se lit « trois euros cinquante ».</li>
        <li>Dès qu'il y a 100 centimes, on les échange contre 1 €.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Passer des centimes à l'écriture à virgule, et le contraire.</li>
        <li>Additionner et soustraire des prix.</li>
        <li>Payer et rendre la monnaie.</li>
      </ul>`},
    {id: "durees-ce2", title: "L'heure et les durées", content: `
      <h4>Lire l'heure</h4>
      <ul>
        <li>La <strong>petite</strong> aiguille montre les <strong>heures</strong>.</li>
        <li>La <strong>grande</strong> aiguille montre les <strong>minutes</strong>. Entre deux nombres de l'horloge, il y a <strong>5 minutes</strong>.</li>
      </ul>
      <table><tr><th>Grande aiguille sur…</th><th>Minutes</th><th>On dit aussi</th></tr>
        <tr><td>12</td><td>0</td><td>heure pile</td></tr>
        <tr><td>3</td><td>15</td><td>et quart</td></tr>
        <tr><td>6</td><td>30</td><td>et demie</td></tr>
        <tr><td>9</td><td>45</td><td>moins le quart</td></tr></table>
      <div class="exemple">Petite aiguille un peu après le 5, grande aiguille sur le 3 : il est 5 h 15, cinq heures et quart.<br>Petite aiguille entre le 2 et le 3, grande aiguille sur le 6 : il est 2 h 30.<br>Petite aiguille presque sur le 8, grande aiguille sur le 9 : il est 7 h 45, huit heures moins le quart.<br>Grande aiguille sur le 8 : 8 × 5 = 40 minutes. 3 h 40, c'est quatre heures moins vingt.<br>Grande aiguille 3 petits traits après le 3 : 15 + 3 = 18 minutes, comme dans 6 h 18.</div>
      <h4>Le matin et l'après-midi</h4>
      <p>Une journée dure 24 heures. L'après-midi, on ajoute 12 : 1 heure de l'après-midi = <strong>13 h</strong> ; 8 heures du soir = <strong>20 h</strong>. À 15 h 42, la petite aiguille est entre le 3 et le 4. 12 h, c'est midi. 0 h, c'est minuit.</p>
      <h4>Les unités de durée</h4>
      <div class="regle">1 heure = <strong>60 minutes</strong><br>une demi-heure = 30 minutes<br>un quart d'heure = 15 minutes<br>trois quarts d'heure = 45 minutes</div>
      <h4>Convertir et comparer</h4>
      <div class="exemple">2 h 20 min = 60 min + 60 min + 20 min = 140 min<br>130 min = 120 min + 10 min = 2 h 10 min</div>
      <h4>Calculer une durée</h4>
      <p>J'avance par bonds sur une <strong>ligne du temps</strong>, d'heure entière en heure entière.</p>
      <div class="exemple">De 8 h 40 à 10 h 15 :<br>de 8 h 40 à 9 h : 20 min ; de 9 h à 10 h : 1 h ; de 10 h à 10 h 15 : 15 min.<br>En tout : <strong>1 h 35 min</strong>.</div>
      <div class="exemple">De 8 h 30 à 8 h 50 : 20 min. De 15 h 40 à 16 h 05 : 20 + 5 = 25 min. La <strong>deuxième</strong> durée est la plus longue.</div>
      <h4>Trouver l'heure de fin</h4>
      <div class="exemple">Un train part à 7 h 10. Il roule 1 h 30, puis encore 40 min.<br>7 h 10 + 1 h 30 = 8 h 40.<br>8 h 40 + 20 min = 9 h, puis + 20 min = 9 h 20.<br>Il arrive à <strong>9 h 20</strong>.</div>
      <h4>Trouver l'heure de début</h4>
      <div class="exemple">Un film finit à 16 h 30. Il a duré 2 h. Je recule de 2 h : il a commencé à <strong>14 h 30</strong>.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Une heure fait 60 minutes, pas 100. 50 min + 20 min = 70 min = 1 h 10 min.</li>
        <li>L'<strong>heure</strong> dit un moment : 9 h 20. La <strong>durée</strong> dit combien de temps passe : 1 h 30 min.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Lire l'heure et placer les aiguilles.</li>
        <li>Calculer une durée dans une même journée.</li>
        <li>Résoudre un problème de durée en une ou deux étapes.</li>
      </ul>`},
    {id: "geometrie-ce2", title: "Les figures planes", content: `
      <h4>Le vocabulaire</h4>
      <ul>
        <li>Une <strong>droite</strong> est un trait droit qui ne s'arrête jamais. Un <strong>point</strong> se marque avec une croix.</li>
        <li>Un <strong>segment</strong> est un morceau de droite entre deux points. Son <strong>milieu</strong> le coupe en deux parties égales.</li>
        <li>Un <strong>polygone</strong> est une figure fermée, tracée à la règle. Il a des <strong>côtés</strong>, des <strong>sommets</strong> (les coins) et des <strong>angles</strong>.</li>
        <li>Une <strong>diagonale</strong> relie deux sommets qui ne se suivent pas.</li>
      </ul>
      <p>3 côtés : <strong>triangle</strong>. 4 côtés et 4 sommets : <strong>quadrilatère</strong>. 5 côtés : <strong>pentagone</strong>. 6 côtés : <strong>hexagone</strong>.</p>
      <h4>Les angles</h4>
      <p>L'<strong>angle droit</strong> est celui du coin d'une feuille. On le vérifie avec l'<strong>équerre</strong>. Un angle plus fermé est <strong>aigu</strong>. Un angle plus ouvert est <strong>obtus</strong>.</p>
      <h4>Les figures à connaître</h4>
      <table><tr><th>Figure</th><th>Côtés</th><th>Angles</th></tr>
        <tr><td>Carré</td><td>4 côtés égaux</td><td>4 angles droits</td></tr>
        <tr><td>Rectangle</td><td>les côtés opposés sont égaux</td><td>4 angles droits</td></tr>
        <tr><td>Losange</td><td>4 côtés égaux</td><td>pas forcément droits</td></tr>
        <tr><td>Triangle</td><td>3 côtés</td><td>3 angles</td></tr>
        <tr><td>Triangle rectangle</td><td>3 côtés</td><td>1 angle droit</td></tr></table>
      <p>Le grand côté du rectangle est sa <strong>longueur</strong>, le petit est sa <strong>largeur</strong>. Un carré est un rectangle particulier et un losange particulier.</p>
      <div class="exemple">Je justifie : « Ce n'est pas un carré, car un de ses angles n'est pas droit. Or un carré a 4 angles droits. »</div>
      <h4>Le cercle</h4>
      <div class="regle">Tous les points du <strong>cercle</strong> sont à la même distance du <strong>centre</strong>. Cette distance est le <strong>rayon</strong>. Le <strong>diamètre</strong> traverse le cercle en passant par le centre : il vaut 2 rayons.</div>
      <p>Le cercle est la ligne. Le <strong>disque</strong> est la ligne et tout l'intérieur.</p>
      <h4>Le codage</h4>
      <p>Un <strong>petit carré</strong> dans un coin indique un angle droit. Un <strong>même petit trait</strong> sur plusieurs côtés indique qu'ils ont la même longueur.</p>
      <h4>Construire une figure</h4>
      <p>Sur un quadrillage, je compte les carreaux et je suis les lignes. Sur papier uni, je prends mes outils.</p>
      <div class="exemple">Un rectangle de 7 cm sur 3 cm :<br>1. Je trace un segment de 7 cm à la règle.<br>2. À chaque bout, je trace un angle droit avec l'équerre.<br>3. Je mesure 3 cm sur ces deux côtés.<br>4. Je relie. Je vérifie que le dernier côté mesure 7 cm.</div>
      <div class="exemple">Un cercle de rayon 4 cm : j'ouvre le compas de 4 cm sur la règle. Je pique la pointe au centre, par exemple sur un sommet d'un carré. Je tourne.</div>
      <p>Triangle rectangle : je trace l'angle droit avec l'équerre, je mesure ses deux côtés (10 cm et 4 cm), puis je relie.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Un carré tourné sur sa pointe reste un carré.</li>
        <li>Un cercle de 4 cm de rayon a un diamètre de 8 cm.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Reconnaître, nommer et décrire ces figures.</li>
        <li>Les construire avec la règle, l'équerre et le compas.</li>
        <li>Lire et utiliser les codages.</li>
      </ul>`},
    {id: "solides-ce2", title: "Les solides", content: `
      <h4>Qu'est-ce qu'un solide ?</h4>
      <p>Un <strong>solide</strong> est un objet en volume. On peut le prendre dans la main. Un carré est plat : c'est une figure plane. Un cube est un solide.</p>
      <h4>Les solides à connaître</h4>
      <table><tr><th>Solide</th><th>Objet qui lui ressemble</th></tr>
        <tr><td>Cube</td><td>un dé</td></tr>
        <tr><td>Pavé (ou pavé droit)</td><td>une boîte à chaussures</td></tr>
        <tr><td>Pyramide</td><td>les pyramides d'Égypte</td></tr>
        <tr><td>Boule</td><td>une bille</td></tr>
        <tr><td>Cylindre</td><td>une boîte de conserve</td></tr>
        <tr><td>Cône</td><td>un cornet de glace</td></tr></table>
      <p>La boule, le cylindre et le cône ont une partie <strong>arrondie</strong> : ils peuvent rouler. Le cube, le pavé et la pyramide ont seulement des faces <strong>plates</strong>.</p>
      <h4>Faces, arêtes, sommets</h4>
      <div class="regle">Une <strong>face</strong> est une surface plate du solide.<br>Une <strong>arête</strong> est le bord entre deux faces.<br>Un <strong>sommet</strong> est une pointe, là où des arêtes se rejoignent.</div>
      <table><tr><th>Solide</th><th>Faces</th><th>Arêtes</th><th>Sommets</th></tr>
        <tr><td>Cube</td><td>6 carrés</td><td>12</td><td>8</td></tr>
        <tr><td>Pavé</td><td>6 rectangles (parfois, 2 sont des carrés)</td><td>12</td><td>8</td></tr>
        <tr><td>Pyramide à base carrée</td><td>1 carré et 4 triangles : 5 faces</td><td>8</td><td>5</td></tr>
        <tr><td>Pyramide à base triangulaire</td><td>4 triangles</td><td>6</td><td>4</td></tr></table>
      <p>Dans une pyramide, la <strong>base</strong> est un polygone qui a 3 côtés ou plus. Les autres faces sont des triangles. Ils ont un sommet en commun.</p>
      <div class="exemple">Je justifie : « C'est un pavé, car il a 6 faces et ce sont des rectangles. Il a 8 sommets et 12 arêtes. »</div>
      <h4>Construire un solide</h4>
      <p>J'assemble ses <strong>faces</strong>, ou des tiges pour les <strong>arêtes</strong> : il faut 12 tiges de même longueur pour un cube, et 8 boules pour les sommets.</p>
      <h4>Le patron du cube</h4>
      <p>Un <strong>patron</strong> est un dessin à plat. On le découpe, on le plie et on obtient le solide.</p>
      <p>Pour savoir si un dessin est un patron de cube, je vérifie :</p>
      <ul>
        <li>Y a-t-il <strong>6 faces</strong> ?</li>
        <li>Sont-elles toutes des <strong>carrés</strong> de même taille ?</li>
        <li>Quand je plie, est-ce que deux faces se posent <strong>l'une sur l'autre</strong> ? Si oui, ce n'est pas un patron.</li>
      </ul>
      <div class="exemple">4 carrés en ligne, un carré au-dessus et un carré en dessous : c'est un patron de cube.<br>6 carrés tous en ligne : ce n'est pas un patron. Des faces se superposent.</div>
      <h4>Un solide dessiné en perspective</h4>
      <p>Sur le dessin, on ne voit pas toutes les faces, ni toutes les arêtes, ni tous les sommets. D'un cube, on voit souvent 3 faces. Les arêtes cachées sont parfois en <strong>pointillés</strong>.</p>
      <h4>Devinette résolue</h4>
      <div class="exemple">J'ai 5 faces. Une seule est un carré. Les autres sont des triangles. Qui suis-je ?<br>Réponse : une <strong>pyramide à base carrée</strong>.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Ne dis pas « carré » pour un cube.</li>
        <li>Pour compter les 12 arêtes : 4 en haut, 4 en bas, 4 debout.</li>
        <li>Un cube est un pavé particulier : toutes ses faces sont des carrés.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Nommer et décrire les solides.</li>
        <li>Compter les faces, les arêtes et les sommets.</li>
        <li>Reconnaître et utiliser un patron de cube.</li>
      </ul>`},
    {id: "symetrie-reperage-ce2", title: "La symétrie", content: `
      <h4>L'axe de symétrie</h4>
      <div class="regle">Une droite est un <strong>axe de symétrie</strong> si, quand on plie la figure le long de cette droite, les deux moitiés se posent <strong>exactement</strong> l'une sur l'autre.</div>
      <p>Pour vérifier, plie la figure ou utilise du papier calque.</p>
      <table><tr><th>Figure</th><th>Nombre d'axes de symétrie</th></tr>
        <tr><td>un cœur, un pique, un trèfle, un cerf-volant</td><td>1</td></tr>
        <tr><td>un rectangle qui n'est pas un carré</td><td>2</td></tr>
        <tr><td>un losange qui n'est pas un carré</td><td>2 (ses diagonales), comme le carreau des cartes</td></tr>
        <tr><td>un carré</td><td>4</td></tr>
        <tr><td>les lettres A, E, M, T</td><td>1</td></tr>
        <tr><td>la lettre H</td><td>2</td></tr>
        <tr><td>les lettres F, N, S</td><td>0</td></tr>
        <tr><td>le panneau « danger » (triangle avec un point d'exclamation)</td><td>1</td></tr>
        <tr><td>le panneau « sens interdit » (disque avec une barre)</td><td>2</td></tr></table>
      <p>Je trace l'axe à la règle. Il peut être vertical, horizontal ou penché.</p>
      <h4>Compléter une figure par symétrie</h4>
      <p>Sur un quadrillage, je travaille point par point :</p>
      <ul>
        <li>1. Je choisis un sommet de la figure.</li>
        <li>2. Je compte les carreaux entre ce sommet et l'axe.</li>
        <li>3. Je compte <strong>autant de carreaux</strong> de l'autre côté, sur la même ligne. Je marque le point.</li>
        <li>4. Je recommence pour chaque sommet.</li>
        <li>5. Je relie les points à la règle, dans le même ordre.</li>
      </ul>
      <div class="exemple">L'axe est vertical. Un point est à 3 carreaux à gauche de l'axe. Son symétrique est à <strong>3 carreaux à droite</strong> de l'axe, à la même hauteur.<br>Un point sur l'axe ne bouge pas.</div>
      <p>L'axe peut aussi être <strong>horizontal</strong> : je compte alors les carreaux vers le haut ou vers le bas. Le point reste dans la même colonne. Sur une feuille <strong>pointée</strong>, je compte les points.</p>
      <h4>Avec un pliage</h4>
      <p>Je plie la feuille sur l'axe. Je repasse la figure par transparence, ou je pique ses sommets avec une pointe. J'ouvre : les deux moitiés sont symétriques.</p>
      <h4>Exemple résolu</h4>
      <div class="exemple">L'axe est vertical. La moitié d'un toit part d'un point A sur l'axe. Elle descend jusqu'au point B, à 4 carreaux à gauche et 2 carreaux plus bas.<br>A ne bouge pas. Le symétrique de B est à 4 carreaux à droite de l'axe, 2 carreaux plus bas que A.<br>Je relie A à ce point : le toit est complet.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>La diagonale d'un rectangle n'est <strong>pas</strong> un axe de symétrie (sauf si c'est un carré). Plie une feuille pour voir !</li>
        <li>La figure symétrique est <strong>retournée</strong>, comme dans un miroir. On ne la fait pas glisser.</li>
        <li>Ne t'arrête pas au premier axe trouvé : il peut y en avoir plusieurs.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Trouver et tracer un ou plusieurs axes de symétrie.</li>
        <li>Vérifier un axe par pliage ou avec du papier calque.</li>
        <li>Compléter une figure pour la rendre symétrique.</li>
      </ul>`},
    {id: "donnees-ce2", title: "Les tableaux et les diagrammes en barres", content: `
      <h4>Recueillir des données</h4>
      <p>Des <strong>données</strong> sont des informations que l'on range. Exemple : on demande aux élèves « Quel est ton fruit préféré ? ». Pour chaque réponse, on trace un petit trait. Puis on compte. La réponse peut être un mot (un fruit) ou un nombre (ton âge, ton nombre de frères et sœurs).</p>
      <h4>Le tableau simple</h4>
      <table><tr><th>Fruit préféré</th><th>orange</th><th>fraise</th><th>banane</th><th>kiwi</th></tr>
        <tr><th>Nombre d'élèves</th><td>5</td><td>9</td><td>7</td><td>3</td></tr></table>
      <div class="exemple">Quel fruit est le plus choisi ? La fraise (9).<br>Combien d'élèves ont répondu ? 5 + 9 + 7 + 3 = <strong>24 élèves</strong>.<br>Combien d'élèves de plus préfèrent la banane à l'orange ? 7 − 5 = <strong>2 élèves</strong>.</div>
      <h4>Le tableau à double entrée</h4>
      <p>Il croise <strong>deux informations</strong>. Ici : fille ou garçon, et le moyen de venir à l'école.</p>
      <table><tr><th></th><th>à pied</th><th>à vélo</th><th>en voiture</th><th>Total</th></tr>
        <tr><th>Filles</th><td>6</td><td>3</td><td>4</td><td>13</td></tr>
        <tr><th>Garçons</th><td>5</td><td>4</td><td>3</td><td>12</td></tr>
        <tr><th>Total</th><td>11</td><td>7</td><td>7</td><td>25</td></tr></table>
      <div class="regle">Pour lire une case : je suis la <strong>ligne</strong> avec un doigt, la <strong>colonne</strong> avec un autre. La réponse est là où ils se <strong>croisent</strong>.</div>
      <div class="exemple">Combien de garçons viennent à vélo ? Ligne « Garçons », colonne « à vélo » : <strong>4</strong>.<br>Combien d'élèves viennent à pied ? 6 + 5 = <strong>11</strong>.</div>
      <p>Pour <strong>compléter</strong> une case vide, j'utilise les totaux. Si 47 élèves viennent à vélo, dont 18 garçons, il y a 47 − 18 = 29 filles.</p>
      <h4>Le diagramme en barres</h4>
      <p>Un <strong>diagramme en barres</strong> montre les nombres avec des barres. Plus la barre est haute, plus le nombre est grand. La barre la plus haute montre la réponse la plus <strong>fréquente</strong>.</p>
      <ul>
        <li>En bas, on lit les réponses : orange, fraise, banane, kiwi.</li>
        <li>Sur le côté, on lit les nombres sur un axe gradué.</li>
      </ul>
      <p>Pour <strong>lire</strong> : je pars du haut de la barre et je vais tout droit jusqu'à l'axe.</p>
      <p>Pour <strong>construire</strong> : 1. Je trace les deux axes. 2. Je gradue l'axe vertical régulièrement. Je choisis une <strong>échelle</strong> adaptée : de 1 en 1 pour de petits nombres, de 10 en 10 ou de 20 en 20 pour de grands nombres. 3. J'écris les réponses en bas. 4. Je trace des barres de même largeur, à la bonne hauteur. 5. Je donne un titre.</p>
      <h4>Problème résolu</h4>
      <div class="exemple">175 élèves habitent dans quatre villages. 60 habitent au village A, 45 au village B et 30 au village C. Quelle est la hauteur de la barre du village D ?<br>60 + 45 + 30 = 135. 175 − 135 = 40.<br>La barre du village D monte jusqu'à <strong>40</strong>.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Confondre la ligne et la colonne.</li>
        <li>Lire un axe trop vite : regarde de combien on avance à chaque trait.</li>
        <li>Compter deux fois : n'ajoute pas les totaux aux autres nombres.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Lire et compléter un tableau à double entrée.</li>
        <li>Lire et construire un diagramme en barres.</li>
        <li>Résoudre un problème avec ces données.</li>
      </ul>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["nombres-ce2","comparer-ce2","addition-soustraction-ce2","fractions-ce2"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["problemes-additifs-ce2","tables-ce2","monnaie-ce2","geometrie-ce2"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["multiplication-mentale-ce2","mesure-fractions-ce2","longueurs-ce2","division-ce2"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["multiplication-posee-ce2","problemes-multiplicatifs-ce2","calcul-fractions-ce2","durees-ce2"]},
    {"id":"p5","label":"Période 5","dates":"Mai–Juin","themeIds":["masses-contenances-ce2","solides-ce2","symetrie-reperage-ce2","donnees-ce2"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["nombres-ce2","comparer-ce2","addition-soustraction-ce2","fractions-ce2","problemes-additifs-ce2","tables-ce2","monnaie-ce2","geometrie-ce2","multiplication-mentale-ce2","mesure-fractions-ce2","longueurs-ce2","division-ce2","multiplication-posee-ce2","problemes-multiplicatifs-ce2","calcul-fractions-ce2","durees-ce2","masses-contenances-ce2","solides-ce2","symetrie-reperage-ce2","donnees-ce2"]}
  ]
};
