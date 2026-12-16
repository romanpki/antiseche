// Mathématiques CM1
COURS["maths-cm1"] = {
  label: "Mathématiques CM1",
  shortLabel: "Maths",
  icon: "🔢",
  level: "CM1",
  color: "maths",
  cardClass: "maths-cm1",
  themeClass: "maths-theme",
  badgeClass: "badge-cm1",
  desc: "Nombres · Opérations · Géométrie · Mesures",
  themes: [
    {id: "nombres-cm1", title: "Les nombres jusqu'au million", content: `
      <h4>Les classes de nombres</h4>
      <p>En CM1, on travaille avec des nombres jusqu'au <strong>million</strong>. Chaque <strong>classe</strong> contient trois rangs : unités, dizaines, centaines.</p>
      <table><tr><th>Classe</th><th>Rangs</th><th>Exemple</th></tr>
        <tr><td>Millions</td><td>u. de millions, d. de millions, c. de millions</td><td>1 000 000</td></tr>
        <tr><td>Milliers</td><td>u. de mille, d. de mille, c. de mille</td><td>47 000</td></tr>
        <tr><td>Unités</td><td>unités, dizaines, centaines</td><td>382</td></tr>
      </table>
      <h4>Lire et écrire un nombre</h4>
      <p>On regroupe les chiffres par <strong>tranches de 3</strong> en partant de la droite, séparées par une espace. On lit de gauche à droite, classe par classe.</p>
      <div class="exemple">245 638 → deux cent quarante-cinq mille six cent trente-huit</div>
      <div class="exemple">1 004 050 → un million quatre mille cinquante</div>
      <h4>Valeur positionnelle</h4>
      <p>La <strong>valeur</strong> d'un chiffre dépend de sa <strong>position</strong> dans le nombre.</p>
      <div class="exemple">Dans 4 <u>7</u>2 : le 7 est au rang des dizaines → il vaut <strong>70</strong>.<br>Dans <u>4</u>72 : le 4 est au rang des centaines → il vaut <strong>400</strong>.</div>
      <h4>Décomposer un nombre</h4>
      <p>On peut écrire un nombre comme une somme de valeurs positionnelles.</p>
      <div class="exemple">3 527 = 3 000 + 500 + 20 + 7 = 3 × 1 000 + 5 × 100 + 2 × 10 + 7 × 1</div>
      <h4>Comparer et ranger</h4>
      <p>On compare chiffre par chiffre <strong>de gauche à droite</strong>. Un nombre avec plus de chiffres est toujours le plus grand.</p>
      <div class="exemple">83 420 &lt; 83 502 (les dizaines de mille et les mille sont égaux : comparer les centaines → 4 &lt; 5)</div>
      <h4>Arrondir un nombre</h4>
      <ul>
        <li>Arrondir à la <strong>dizaine</strong> : regarder les unités → ≥ 5 : on monte, &lt; 5 : on reste.</li>
        <li>Arrondir à la <strong>centaine</strong> : regarder les dizaines.</li>
        <li>Arrondir au <strong>millier</strong> : regarder les centaines.</li>
      </ul>
      <div class="exemple">3 472 arrondi au millier → regarder les centaines : 4 &lt; 5 → <strong>3 000</strong><br>3 672 arrondi au millier → regarder les centaines : 6 ≥ 5 → <strong>4 000</strong></div>
      <h4>Encadrer un nombre</h4>
      <p>Encadrer au millier le plus proche = trouver le millier juste en dessous et le millier juste au-dessus.</p>
      <div class="exemple">7 000 &lt; 7 384 &lt; 8 000</div>
      <div class="regle">🔑 Pour bien lire un grand nombre : couper en tranches de 3 depuis la droite, puis lire chaque tranche suivie de son nom de classe (million, mille, puis rien pour les unités).</div>`},
    {id: "operations-cm1", title: "Les quatre opérations", content: `
      <h4>Addition posée</h4>
      <p>On aligne les chiffres par rangs. On additionne de droite à gauche. Quand la somme dépasse 9, on <strong>retient</strong> le chiffre des dizaines.</p>
      <div class="exemple">  4 738<br>+ 2 895<br>──────<br>  7 633 (on a retenu 1 aux dizaines, 1 aux centaines)</div>
      <h4>Soustraction posée</h4>
      <p>On soustrait de droite à gauche. Si le chiffre du dessous est plus grand, on <strong>emprunte</strong> au rang suivant.</p>
      <div class="exemple">  6 402<br>− 1 758<br>──────<br>  4 644</div>
      <h4>Multiplication posée</h4>
      <p>En CM1, on apprend à multiplier par un nombre à <strong>1 chiffre</strong>, puis par un nombre à <strong>2 chiffres</strong>.</p>
      <div class="exemple"><strong>× 1 chiffre :</strong> 347 × 6 = 2 082<br><strong>× 2 chiffres :</strong> 34 × 23 → d'abord 34×3=102, puis 34×20=680, total = <strong>782</strong></div>
      <div class="regle">🔑 Tables de multiplication de 1 à 9 : à connaître par cœur ! Ce sont les fondations de tout calcul.</div>
      <h4>Tables de multiplication — quelques repères</h4>
      <table><tr><th>×</th><th>3</th><th>4</th><th>6</th><th>7</th><th>8</th><th>9</th></tr>
        <tr><td><strong>6</strong></td><td>18</td><td>24</td><td>36</td><td>42</td><td>48</td><td>54</td></tr>
        <tr><td><strong>7</strong></td><td>21</td><td>28</td><td>42</td><td>49</td><td>56</td><td>63</td></tr>
        <tr><td><strong>8</strong></td><td>24</td><td>32</td><td>48</td><td>56</td><td>64</td><td>72</td></tr>
        <tr><td><strong>9</strong></td><td>27</td><td>36</td><td>54</td><td>63</td><td>72</td><td>81</td></tr>
      </table>
      <h4>Division euclidienne</h4>
      <p>La division <strong>a ÷ b = q reste r</strong> permet de partager en parts égales. Le reste est toujours <strong>strictement inférieur</strong> au diviseur.</p>
      <div class="exemple">74 ÷ 6 = 12 reste 2 → vérification : 12 × 6 + 2 = 72 + 2 = 74 ✓</div>
      <ul>
        <li><strong>a</strong> = dividende (ce qu'on partage)</li>
        <li><strong>b</strong> = diviseur (le nombre de parts)</li>
        <li><strong>q</strong> = quotient (combien dans chaque part)</li>
        <li><strong>r</strong> = reste (ce qu'il reste)</li>
      </ul>
      <h4>Calcul mental — astuces</h4>
      <ul>
        <li>×2 : doubler. ×4 : doubler deux fois. ×8 : doubler trois fois.</li>
        <li>×9 : multiplier par 10 et soustraire le nombre. Ex : 7×9 = 70−7 = <strong>63</strong></li>
        <li>×5 : multiplier par 10 et diviser par 2. Ex : 14×5 = 140÷2 = <strong>70</strong></li>
        <li>Complément à 100 : 100 − 37 → je cherche ce qui manque à 37 pour faire 100 : 63.</li>
      </ul>
      <div class="regle">🔑 Vérifier une division : quotient × diviseur + reste = dividende. Toujours vérifier son calcul !</div>`},
    {id: "fractions-cm1", title: "Fractions et premiers décimaux", content: `
      <h4>Qu'est-ce qu'une fraction ?</h4>
      <p>Une fraction représente une <strong>partie d'un tout</strong> découpé en parts égales.</p>
      <ul>
        <li>Le nombre du <strong>bas</strong> = <strong>dénominateur</strong> : le nombre total de parts.</li>
        <li>Le nombre du <strong>haut</strong> = <strong>numérateur</strong> : le nombre de parts qu'on prend.</li>
      </ul>
      <div class="exemple">3/4 : le tout est divisé en 4 parts égales, on en prend 3.</div>
      <h4>Les fractions usuelles</h4>
      <table><tr><th>Fraction</th><th>Se lit</th><th>Exemple concret</th></tr>
        <tr><td>1/2</td><td>un demi</td><td>La moitié d'une pizza</td></tr>
        <tr><td>1/4</td><td>un quart</td><td>Une heure = 4 quarts d'heure</td></tr>
        <tr><td>3/4</td><td>trois quarts</td><td>Trois parts d'un gâteau coupé en 4</td></tr>
        <tr><td>1/3</td><td>un tiers</td><td>Un tiers d'une bouteille</td></tr>
        <tr><td>2/3</td><td>deux tiers</td><td>Deux parts sur trois</td></tr>
      </table>
      <h4>Fraction d'une quantité</h4>
      <p>Pour calculer 1/b d'une quantité, on <strong>divise par b</strong>. Pour a/b, on divise par b puis multiplie par a.</p>
      <div class="exemple">1/4 de 20 = 20 ÷ 4 = <strong>5</strong><br>3/4 de 20 = (20 ÷ 4) × 3 = 5 × 3 = <strong>15</strong></div>
      <h4>Fractions et nombres entiers</h4>
      <p>Quand le numérateur est égal au dénominateur, la fraction vaut 1 entier. Quand le numérateur est plus grand, la fraction est supérieure à 1.</p>
      <div class="exemple">4/4 = 1 · 8/4 = 2 · 6/4 = 1 et 2/4 = 1 et demi</div>
      <h4>Introduction aux nombres décimaux</h4>
      <p>Un nombre décimal a une partie entière et une partie décimale séparées par une <strong>virgule</strong>.</p>
      <table><tr><th>Fraction</th><th>Décimal</th><th>Se lit</th></tr>
        <tr><td>1/10</td><td>0,1</td><td>zéro virgule un (un dixième)</td></tr>
        <tr><td>3/10</td><td>0,3</td><td>zéro virgule trois</td></tr>
        <tr><td>1/100</td><td>0,01</td><td>zéro virgule zéro un (un centième)</td></tr>
        <tr><td>25/100</td><td>0,25</td><td>zéro virgule vingt-cinq</td></tr>
      </table>
      <h4>Placer les décimaux sur une droite graduée</h4>
      <p>Entre 0 et 1, on peut placer les dixièmes : 0,1 · 0,2 · 0,3 · … · 0,9. Entre 3 et 4 : 3,1 · 3,2 · … · 3,9.</p>
      <h4>Comparer des décimaux</h4>
      <ul>
        <li>On compare d'abord la <strong>partie entière</strong> : 3,7 &gt; 2,9</li>
        <li>Si elle est égale, on compare les <strong>dixièmes</strong> : 2,5 &lt; 2,8</li>
        <li>Si égaux, on compare les <strong>centièmes</strong> : 2,53 &lt; 2,57</li>
      </ul>
      <div class="regle">🔑 0,5 = 1/2 · 0,25 = 1/4 · 0,75 = 3/4. Ces équivalences sont à connaître par cœur ! La virgule sépare les entiers (à gauche) des parties décimales (à droite).</div>`},
    {id: "geometrie-cm1", title: "Géométrie", content: `
      <h4>Points, droites et segments</h4>
      <ul>
        <li>Un <strong>point</strong> est noté par une lettre majuscule : A, B, C…</li>
        <li>Un <strong>segment</strong> [AB] a deux extrémités et une longueur mesurable.</li>
        <li>Une <strong>droite</strong> n'a pas de début ni de fin (elle se prolonge indéfiniment).</li>
        <li>Une <strong>demi-droite</strong> a un début (origine) mais pas de fin.</li>
      </ul>
      <h4>Droites particulières</h4>
      <ul>
        <li><strong>Droites perpendiculaires</strong> : qui se croisent en formant un angle droit (90°). On vérifie avec l'équerre.</li>
        <li><strong>Droites parallèles</strong> : qui ne se croisent jamais, toujours à la même distance. On utilise l'équerre et la règle pour les tracer.</li>
      </ul>
      <h4>Les angles</h4>
      <ul>
        <li><strong>Angle droit</strong> : 90° exactement → se repère avec l'équerre (petit carré).</li>
        <li><strong>Angle aigu</strong> : plus petit qu'un angle droit (entre 0° et 90°).</li>
        <li><strong>Angle obtus</strong> : plus grand qu'un angle droit (entre 90° et 180°).</li>
        <li><strong>Angle plat</strong> : 180° exactement.</li>
      </ul>
      <h4>Les figures planes</h4>
      <ul>
        <li><strong>Triangles</strong> : 3 côtés, 3 angles. La somme des angles = toujours 180°.
          <ul>
            <li>Équilatéral : 3 côtés égaux, 3 angles égaux de 60°.</li>
            <li>Isocèle : 2 côtés égaux, 2 angles égaux.</li>
            <li>Rectangle : possède un angle droit.</li>
          </ul>
        </li>
        <li><strong>Quadrilatères</strong> : 4 côtés, 4 angles.
          <ul>
            <li>Carré : 4 côtés égaux, 4 angles droits.</li>
            <li>Rectangle : 4 angles droits, côtés opposés égaux.</li>
            <li>Losange : 4 côtés égaux, angles opposés égaux.</li>
            <li>Parallélogramme : côtés opposés parallèles et égaux.</li>
          </ul>
        </li>
        <li><strong>Cercle</strong> : le <em>rayon</em> (r) va du centre au bord ; le <em>diamètre</em> (d = 2r) traverse le cercle en passant par le centre.</li>
      </ul>
      <h4>Symétrie axiale</h4>
      <p>Une figure est <strong>symétrique par rapport à un axe</strong> si, en la pliant le long de l'axe, les deux moitiés se superposent exactement.</p>
      <ul>
        <li>Le carré a 4 axes de symétrie, le rectangle en a 2, le cercle en a une infinité.</li>
        <li>La lettre A a 1 axe de symétrie, H en a 2.</li>
      </ul>
      <h4>Le périmètre</h4>
      <p>Le <strong>périmètre</strong> est la longueur du contour d'une figure. On l'obtient en additionnant tous les côtés.</p>
      <table><tr><th>Figure</th><th>Formule</th><th>Exemple</th></tr>
        <tr><td>Carré</td><td>4 × côté</td><td>côté=5 cm → P = 20 cm</td></tr>
        <tr><td>Rectangle</td><td>2 × (longueur + largeur)</td><td>L=8, l=3 → P = 22 cm</td></tr>
        <tr><td>Triangle</td><td>côté1 + côté2 + côté3</td><td>3+4+5 = 12 cm</td></tr>
        <tr><td>Cercle</td><td>≈ 2 × 3,14 × r</td><td>r=5 → P ≈ 31,4 cm</td></tr>
      </table>
      <div class="regle">🔑 Pour tracer une figure géométrique précise : utiliser la règle pour mesurer, l'équerre pour les angles droits, le compas pour les cercles et les longueurs égales.</div>`},
    {id: "mesures-cm1", title: "Mesures et résolution de problèmes", content: `
      <h4>Les longueurs</h4>
      <p>L'unité de base est le <strong>mètre (m)</strong>. Les autres unités sont des multiples ou sous-multiples.</p>
      <table><tr><th>km</th><th>hm</th><th>dam</th><th>m</th><th>dm</th><th>cm</th><th>mm</th></tr>
        <tr><td>×1000</td><td>×10</td><td>×10</td><td>—</td><td>÷10</td><td>÷10</td><td>÷10</td></tr>
      </table>
      <div class="exemple">2 km = 2 000 m · 350 cm = 3,5 m = 3 m 50 cm · 45 mm = 4,5 cm</div>
      <h4>Les masses</h4>
      <p>L'unité de base est le <strong>kilogramme (kg)</strong>.</p>
      <ul>
        <li>1 tonne (t) = 1 000 kg</li>
        <li>1 kg = 1 000 g</li>
        <li>1 g = 1 000 mg</li>
      </ul>
      <div class="exemple">3,5 kg = 3 500 g · 750 g = 0,75 kg · 2 t = 2 000 kg</div>
      <h4>Les capacités (contenances)</h4>
      <p>L'unité de base est le <strong>litre (L)</strong>.</p>
      <ul>
        <li>1 L = 10 dL = 100 cL = 1 000 mL</li>
      </ul>
      <div class="exemple">1,5 L = 150 cL = 1 500 mL · 25 cL = 0,25 L</div>
      <h4>Les durées</h4>
      <ul>
        <li>1 heure = <strong>60 minutes</strong> = 3 600 secondes</li>
        <li>1 journée = <strong>24 heures</strong></li>
        <li>1 semaine = <strong>7 jours</strong> (lundi au dimanche)</li>
        <li>1 mois = 28, 29, 30 ou 31 jours selon les mois</li>
        <li>1 an = <strong>365 jours</strong> (366 les années bissextiles, tous les 4 ans)</li>
      </ul>
      <div class="exemple">1h 45 min + 35 min = 1h 80 min = <strong>2h 20 min</strong> (car 80 min = 1h 20 min)</div>
      <h4>Calculer avec les durées</h4>
      <div class="exemple">Un film commence à 14h 35 et dure 1h 50 min. Il finit à :<br>14h 35 + 1h 50 = 15h 85 = <strong>16h 25</strong></div>
      <h4>Lire l'heure</h4>
      <ul>
        <li>Montre analogique : aiguille courte = heures, aiguille longue = minutes.</li>
        <li>Notation digitale : 14:30 = 14 h 30 = 2 h 30 de l'après-midi.</li>
        <li>Convertir : 15h = 3h de l'après-midi · 20h = 8h du soir.</li>
      </ul>
      <h4>Résoudre un problème — méthode en 5 étapes</h4>
      <ul>
        <li><strong>1. Je lis</strong> : je lis attentivement tout l'énoncé.</li>
        <li><strong>2. Je comprends</strong> : qu'est-ce qu'on me demande de trouver ?</li>
        <li><strong>3. Je choisis</strong> : quelle opération ? + (regrouper) · − (écart) · × (répéter) · ÷ (partager)</li>
        <li><strong>4. Je calcule</strong> : je pose mon opération et je calcule.</li>
        <li><strong>5. Je vérifie et je rédige</strong> : est-ce que le résultat est cohérent ? J'écris ma réponse avec l'unité.</li>
      </ul>
      <div class="exemple"><strong>Problème :</strong> Une bibliothèque a 1 248 livres. Elle en achète 356 de plus. Combien en a-t-elle maintenant ?<br>Opération : 1 248 + 356 = 1 604<br><em>La bibliothèque a maintenant 1 604 livres.</em></div>
      <div class="regle">🔑 Ne jamais oublier l'unité dans la réponse ! Une réponse sans unité est incomplète. Toujours vérifier si le résultat est logique (on ne peut pas avoir plus de livres après une soustraction).</div>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["nombres-cm1"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["operations-cm1"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["fractions-cm1"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["geometrie-cm1"]},
    {"id":"p5","label":"Période 5 — révision","dates":"Mai–Juin","themeIds":["nombres-cm1","operations-cm1","fractions-cm1","geometrie-cm1","mesures-cm1"]}
  ]
};
