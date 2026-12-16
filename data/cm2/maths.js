// Mathématiques CM2
COURS["maths"] = {
  label: "Mathématiques CM2",
  shortLabel: "Maths",
  icon: "🔢",
  level: "CM2",
  color: "maths",
  cardClass: "maths",
  themeClass: "maths-theme",
  badgeClass: "badge-cm2-m",
  desc: "Nombres · Calcul · Géométrie · Mesures",
  themes: [
    {id: "nombres", title: "Les grands nombres", content: `
      <h4>Les classes de nombres</h4>
      <p>En CM2, on travaille avec des nombres jusqu'aux <strong>milliards</strong>. Chaque <strong>classe</strong> contient trois rangs : unités, dizaines, centaines.</p>
      <table><tr><th>Classe</th><th>Rangs</th><th>Exemple</th></tr>
        <tr><td>Milliards</td><td>u. de milliards, d. de milliards, c. de milliards</td><td>2 000 000 000</td></tr>
        <tr><td>Millions</td><td>u. de millions, d. de millions, c. de millions</td><td>3 000 000</td></tr>
        <tr><td>Milliers</td><td>u. de mille, d. de mille, c. de mille</td><td>4 000</td></tr>
        <tr><td>Unités</td><td>unités, dizaines, centaines</td><td>567</td></tr>
      </table>
      <h4>Lire et écrire un grand nombre</h4>
      <p>On sépare les classes par une <strong>espace</strong> (jamais un point ni une virgule). On lit de gauche à droite, classe par classe.</p>
      <div class="exemple">3 456 789 → trois millions quatre cent cinquante-six mille sept cent quatre-vingt-neuf</div>
      <div class="exemple">2 045 000 000 → deux milliards quarante-cinq millions</div>
      <h4>Valeur positionnelle</h4>
      <p>La valeur d'un chiffre dépend de sa <strong>position</strong>. Le même chiffre peut valoir 5, 50, 500, 5 000, 5 000 000…</p>
      <div class="exemple">Dans 3 <u>5</u>26 : le 5 est au rang des centaines → il vaut <strong>500</strong>.<br>Dans <u>5</u> 000 000 : le 5 est au rang des millions → il vaut <strong>5 000 000</strong>.</div>
      <h4>Décomposer un grand nombre</h4>
      <div class="exemple">4 308 072 = 4 × 1 000 000 + 3 × 100 000 + 8 × 1 000 + 7 × 10 + 2</div>
      <h4>Comparer et ranger des nombres</h4>
      <p>On compare d'abord le <strong>nombre de chiffres</strong>, puis chiffre par chiffre de gauche à droite.</p>
      <div class="exemple">458 320 &lt; 1 200 000 (moins de chiffres)<br>327 450 &gt; 327 200 (même début, comparer les centaines : 4 &gt; 2)</div>
      <h4>Arrondir un grand nombre</h4>
      <ul>
        <li>Au <strong>millier</strong> : regarder les centaines (≥500 → on monte).</li>
        <li>Au <strong>million</strong> : regarder les centaines de mille (≥500 000 → on monte).</li>
      </ul>
      <div class="exemple">3 672 800 arrondi au million → centaines de mille = 6 ≥ 5 → <strong>4 000 000</strong><br>3 472 800 arrondi au million → centaines de mille = 4 &lt; 5 → <strong>3 000 000</strong></div>
      <h4>Encadrer et intercaler</h4>
      <p>Encadrer au millier : trouver le millier immédiatement inférieur et supérieur.</p>
      <div class="exemple">14 000 &lt; 14 637 &lt; 15 000 · 999 000 &lt; 999 999 &lt; 1 000 000</div>
      <div class="regle">🔑 Un milliard = 1 000 millions = 1 000 000 000. La population mondiale est d'environ 8 milliards d'habitants. La France compte environ 68 millions d'habitants.</div>`},
    {id: "fractions", title: "Fractions & nombres décimaux", content: `
      <h4>Qu'est-ce qu'une fraction ?</h4>
      <p>Une fraction <strong>a/b</strong> représente <em>a</em> parts d'un tout divisé en <em>b</em> parts égales. Le nombre du haut est le <strong>numérateur</strong>, le nombre du bas est le <strong>dénominateur</strong>.</p>
      <div class="exemple">3/4 = on prend 3 parts sur 4 → les ¾ d'une pizza</div>
      <h4>Fractions équivalentes</h4>
      <p>On peut multiplier (ou diviser) le numérateur et le dénominateur par le même nombre sans changer la valeur.</p>
      <div class="exemple">1/2 = 2/4 = 3/6 = 50/100 — toutes représentent la même quantité.</div>
      <h4>Simplifier une fraction</h4>
      <p>Diviser numérateur et dénominateur par leur diviseur commun pour obtenir la fraction la plus simple.</p>
      <div class="exemple">6/9 : les deux sont divisibles par 3 → 6÷3 / 9÷3 = <strong>2/3</strong><br>15/25 : divisibles par 5 → <strong>3/5</strong></div>
      <h4>Additionner des fractions (même dénominateur)</h4>
      <p>On additionne uniquement les numérateurs, le dénominateur ne change pas.</p>
      <div class="exemple">2/7 + 3/7 = <strong>5/7</strong> · 5/8 + 7/8 = 12/8 = <strong>3/2</strong> (= 1 et 1/2)</div>
      <h4>Fractions et nombres décimaux</h4>
      <p>Une fraction avec 10, 100 ou 1 000 au dénominateur se convertit directement en décimal.</p>
      <table><tr><th>Fraction</th><th>Décimal</th><th>Se lit</th></tr>
        <tr><td>7/10</td><td>0,7</td><td>zéro virgule sept</td></tr>
        <tr><td>25/100</td><td>0,25</td><td>zéro virgule vingt-cinq</td></tr>
        <tr><td>375/1000</td><td>0,375</td><td>zéro virgule trois cent soixante-quinze</td></tr>
        <tr><td>3/4</td><td>0,75</td><td>zéro virgule soixante-quinze</td></tr>
      </table>
      <h4>Les nombres décimaux — structure</h4>
      <p>Un nombre décimal a une <strong>partie entière</strong> (à gauche de la virgule) et une <strong>partie décimale</strong> (à droite).</p>
      <div class="exemple">Dans 3,<u>7</u>4 : le 7 est au rang des <strong>dixièmes</strong> (vaut 0,7), le 4 est au rang des <strong>centièmes</strong> (vaut 0,04).</div>
      <h4>Additionner et soustraire des décimaux</h4>
      <p>On aligne les virgules, puis on opère comme avec des entiers.</p>
      <div class="exemple">  3,75<br>+ 1,8<u>0</u><br>──────<br>  5,55</div>
      <h4>Comparer des fractions</h4>
      <ul>
        <li>Même dénominateur → comparer les numérateurs : 3/7 &lt; 5/7</li>
        <li>Même numérateur → plus grand dénominateur = plus petite fraction : 1/3 &gt; 1/5</li>
        <li>Sinon → convertir en décimal et comparer : 3/8 = 0,375 et 2/5 = 0,4 → 3/8 &lt; 2/5</li>
      </ul>
      <div class="regle">🔑 Fraction = division : 3/4 = 3 ÷ 4 = 0,75. À savoir par cœur : 1/2=0,5 · 1/4=0,25 · 3/4=0,75 · 1/5=0,2 · 1/10=0,1.</div>`},
    {id: "operations", title: "Opérations", content: `
      <h4>Addition et soustraction posées</h4>
      <p>On aligne les chiffres <strong>par rangs</strong> (unités sous unités, dizaines sous dizaines…). On commence <strong>par la droite</strong>. Retenues pour l'addition, emprunts pour la soustraction.</p>
      <div class="exemple">    48 372          73 500<br>  + 15 649        −  8 746<br>  ───────         ───────<br>    64 021          64 754</div>
      <h4>Multiplication posée (par 2 chiffres)</h4>
      <p>On multiplie par chaque chiffre du multiplicateur, en décalant d'un rang vers la gauche à chaque nouvelle ligne, puis on additionne.</p>
      <div class="exemple">347 × 25 :<br>  347 × 5 =  1 735<br>  347 × 20 = 6 940 (décaler d'un rang)<br>  ─────────────────<br>  Total  =   8 675</div>
      <div class="regle">🔑 Tables de multiplication jusqu'à 9×9 : indispensables par cœur ! Vérifier une multiplication : diviser le résultat par l'un des facteurs.</div>
      <h4>Division posée par 2 chiffres</h4>
      <p>En CM2, on apprend à diviser par un diviseur à 2 chiffres. Méthode : trouver le plus grand multiple du diviseur inférieur à la partie considérée.</p>
      <div class="exemple">784 ÷ 16 = ?<br>78 ÷ 16 → 16×4=64, 16×5=80 (trop grand) → quotient partiel : 4, reste 78−64=14<br>Descendre le 4 → 144 ÷ 16 = 9 exactement<br>Résultat : <strong>49</strong> · vérification : 49 × 16 = 784 ✓</div>
      <h4>Division posée (avec reste)</h4>
      <div class="exemple">527 ÷ 4 = <strong>131 reste 3</strong> → vérification : 131 × 4 + 3 = 524 + 3 = 527 ✓</div>
      <p>Le reste est toujours <strong>strictement inférieur</strong> au diviseur.</p>
      <h4>Opérations sur les nombres décimaux</h4>
      <ul>
        <li><strong>Addition/soustraction</strong> : aligner les virgules, compléter avec des zéros si nécessaire.</li>
        <li><strong>Multiplication</strong> : multiplier comme des entiers, puis placer la virgule (autant de décimales que dans les deux facteurs réunis).</li>
      </ul>
      <div class="exemple">3,4 × 2,5 : calculer 34 × 25 = 850, puis placer 2 décimales → <strong>8,50</strong></div>
      <h4>Priorités de calcul</h4>
      <ul>
        <li>1. Les <strong>parenthèses</strong> d'abord</li>
        <li>2. Puis <strong>× et ÷</strong> de gauche à droite</li>
        <li>3. Enfin <strong>+ et −</strong> de gauche à droite</li>
      </ul>
      <div class="exemple">3 + 2 × 4 = 3 + 8 = <strong>11</strong> (pas 20) · (3+2) × 4 = 5 × 4 = <strong>20</strong></div>
      <h4>Calcul mental — astuces de CM2</h4>
      <ul>
        <li>×9 : ×10 puis −1×. Ex : 7×9 = 70−7 = <strong>63</strong></li>
        <li>×11 : ×10 puis +1×. Ex : 8×11 = 80+8 = <strong>88</strong></li>
        <li>÷5 : ÷10 puis ×2. Ex : 340÷5 = 34×2 = <strong>68</strong></li>
        <li>×25 : ÷4 puis ×100. Ex : 48×25 = 12×100 = <strong>1 200</strong></li>
        <li>Doubler/moitié : utile pour ×2, ÷2, ×4, ×0,5…</li>
      </ul>`},
    {id: "geometrie", title: "Géométrie", content: `
      <h4>Les angles</h4>
      <p>Un angle est l'écartement entre deux demi-droites de même origine. On mesure les angles en <strong>degrés (°)</strong> avec un rapporteur.</p>
      <ul>
        <li><strong>Angle droit</strong> : 90° exactement (symbole ∟ ou petit carré)</li>
        <li><strong>Angle aigu</strong> : entre 0° et 90°</li>
        <li><strong>Angle obtus</strong> : entre 90° et 180°</li>
        <li><strong>Angle plat</strong> : 180° exactement</li>
        <li><strong>Angle rentrant</strong> : entre 180° et 360°</li>
      </ul>
      <p>La somme des angles d'un triangle est toujours <strong>180°</strong>. La somme des angles d'un quadrilatère est toujours <strong>360°</strong>.</p>
      <h4>Les figures planes</h4>
      <ul>
        <li><strong>Triangles</strong> : Équilatéral (3 côtés égaux, 3 angles de 60°), isocèle (2 côtés égaux), scalène (tous différents), rectangle (un angle droit).</li>
        <li><strong>Quadrilatères</strong> : carré (4 côtés égaux, 4 angles droits), rectangle (4 angles droits), losange (4 côtés égaux), parallélogramme (côtés opposés parallèles et égaux), trapèze (une seule paire de côtés parallèles).</li>
        <li><strong>Cercle</strong> : rayon r du centre au bord, diamètre d = 2r. Périmètre = 2 × π × r ≈ 6,28 × r.</li>
      </ul>
      <h4>Symétrie axiale</h4>
      <p>Une figure est <strong>symétrique</strong> par rapport à un axe si les deux parties se superposent par pliage. Pour construire le symétrique d'un point : la perpendiculaire à l'axe doit être à égale distance des deux côtés.</p>
      <h4>Repérage dans un quadrillage</h4>
      <p>On repère un point par ses <strong>coordonnées (abscisse, ordonnée)</strong> : d'abord les colonnes (axe horizontal), puis les lignes (axe vertical).</p>
      <div class="exemple">Le point A(3 ; 2) est à 3 cases vers la droite et 2 cases vers le haut depuis l'origine.</div>
      <h4>Aires (surfaces)</h4>
      <table><tr><th>Figure</th><th>Formule</th><th>Exemple</th></tr>
        <tr><td>Rectangle</td><td>Longueur × largeur</td><td>8×5 = 40 cm²</td></tr>
        <tr><td>Carré</td><td>côté²</td><td>6² = 36 cm²</td></tr>
        <tr><td>Triangle</td><td>(base × hauteur) ÷ 2</td><td>(8×5)÷2 = 20 cm²</td></tr>
        <tr><td>Disque</td><td>π × r² ≈ 3,14 × r²</td><td>r=4 → 50,24 cm²</td></tr>
      </table>
      <div class="regle">🔑 L'aire s'exprime en unités <em>carrées</em> : mm², cm², m², km². 1 m² = 10 000 cm² · 1 km² = 1 000 000 m². Ne pas confondre périmètre (longueur du tour) et aire (surface intérieure) !</div>
      <h4>Les solides (3D)</h4>
      <table><tr><th>Solide</th><th>Faces</th><th>Arêtes</th><th>Sommets</th></tr>
        <tr><td>Cube</td><td>6 carrées</td><td>12</td><td>8</td></tr>
        <tr><td>Pavé droit</td><td>6 rect.</td><td>12</td><td>8</td></tr>
        <tr><td>Pyramide à base carrée</td><td>5</td><td>8</td><td>5</td></tr>
        <tr><td>Prisme triangulaire</td><td>5</td><td>9</td><td>6</td></tr>
      </table>
      <p>Le <strong>patron</strong> d'un solide est le développement à plat de toutes ses faces. En le découpant et le pliant, on reconstitue le solide.</p>`},
    {id: "mesures", title: "Mesures & résolution de problèmes", content: `
      <h4>Longueurs</h4>
      <p>km → hm → dam → m → dm → cm → mm. À chaque flèche vers la droite : ×10 ; vers la gauche : ÷10.</p>
      <div class="exemple">3,5 km = 3 500 m = 350 000 cm · 75 mm = 7,5 cm = 0,075 m</div>
      <h4>Aires — conversions</h4>
      <p>À chaque rang : ×100 (car 1 m = 100 cm, donc 1 m² = 100 × 100 = 10 000 cm²).</p>
      <table><tr><th>km²</th><th>hm² (ha)</th><th>dam² (a)</th><th>m²</th><th>dm²</th><th>cm²</th><th>mm²</th></tr>
        <tr><td colspan="7" style="text-align:center">×100 à chaque rang (pas ×10 !)</td></tr>
      </table>
      <div class="exemple">1 ha (hectare) = 10 000 m² · 1 km² = 100 ha = 1 000 000 m²</div>
      <h4>Masses</h4>
      <p>t → kg → g → mg. À chaque flèche : ×1 000.</p>
      <div class="exemple">2,4 kg = 2 400 g · 500 g = 0,5 kg · 3,2 t = 3 200 kg</div>
      <h4>Contenances</h4>
      <p>kL → L → dL → cL → mL. Entre L et dL/cL/mL : ×10 à chaque rang.</p>
      <div class="exemple">2,5 L = 25 dL = 250 cL = 2 500 mL</div>
      <h4>Durées</h4>
      <ul>
        <li>1 heure = 60 minutes = 3 600 secondes</li>
        <li>1 jour = 24 heures · 1 semaine = 7 jours · 1 an = 365 jours (366 si bissextile)</li>
      </ul>
      <div class="exemple">2h 35 min + 1h 50 min = 3h 85 min = <strong>4h 25 min</strong> (car 85 min = 1h 25 min)<br>Durée entre 8h 40 et 11h 15 : jusqu'à 9h → 20 min, puis 9h à 11h → 2h, puis 15 min → total <strong>2h 35 min</strong></div>
      <h4>Vitesse, distance, durée</h4>
      <p>En CM2, on découvre la relation fondamentale :</p>
      <div class="exemple"><strong>Distance = Vitesse × Durée</strong><br>Un train roule à 200 km/h pendant 3h → Distance = 200 × 3 = <strong>600 km</strong></div>
      <h4>Échelles</h4>
      <p>Une échelle 1/50 000 signifie que 1 cm sur la carte = 50 000 cm = 500 m dans la réalité.</p>
      <div class="exemple">Sur une carte à l'échelle 1/25 000, un segment de 4 cm représente 4 × 25 000 cm = 100 000 cm = <strong>1 km</strong> dans la réalité.</div>
      <h4>Résolution de problèmes — méthode</h4>
      <ul>
        <li><strong>1.</strong> Lire attentivement et identifier ce qu'on cherche.</li>
        <li><strong>2.</strong> Relever les données utiles (ignorer les données parasites).</li>
        <li><strong>3.</strong> Choisir : + (regrouper) · − (écart) · × (répéter) · ÷ (partager/trouver un prix unitaire).</li>
        <li><strong>4.</strong> Calculer proprement en posant l'opération.</li>
        <li><strong>5.</strong> Vérifier la cohérence et écrire la réponse avec l'unité.</li>
      </ul>
      <div class="exemple"><strong>Problème à plusieurs étapes :</strong> 4 livres coûtent 7,50 € chacun. On paye avec un billet de 50 €. Combien rend-on ?<br>Étape 1 : 4 × 7,50 = 30,00 €<br>Étape 2 : 50,00 − 30,00 = <strong>20,00 €</strong></div>
      <div class="regle">🔑 Ne jamais oublier l'unité dans la réponse finale. Pour les problèmes à plusieurs étapes, bien identifier et numéroter chaque étape. Toujours se demander : « Mon résultat est-il raisonnable ? »</div>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["nombres","fractions"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["operations"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["geometrie"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["mesures"]},
    {"id":"p5","label":"Période 5 — révision","dates":"Mai–Juin","themeIds":["nombres","fractions","operations","geometrie","mesures"]}
  ]
};
