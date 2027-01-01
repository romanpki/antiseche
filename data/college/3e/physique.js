// Physique-Chimie 3e (programme cycle 4, 2015 modifié 2020)
COURS["physique-3e"] = {
  label: "Physique-Chimie 3e",
  shortLabel: "Physique-Chimie",
  icon: "⚗️",
  level: "3e",
  color: "sciences",
  cardClass: "sciences",
  themeClass: "sciences-theme",
  badgeClass: "badge-cm2-s",
  desc: "Atomes et ions, pH, réactions, mouvement, forces, énergie, signaux",
  themes: [
    {id: "atomes", title: "Atomes, molécules et éléments chimiques", content: `
      <h4>La matière est faite d'atomes</h4>
      <p>Toute la matière (solide, liquide ou gaz) est constituée de particules minuscules : les <strong>atomes</strong>. Un atome a une taille de l'ordre de <strong>10<sup>-10</sup> m</strong> (un dixième de milliardième de mètre).</p>
      <p>Un atome est formé :</p>
      <ul>
        <li>d'un <strong>noyau</strong> central, chargé positivement, qui contient des <strong>protons</strong> (charge +) et des <strong>neutrons</strong> (neutres). Le noyau est environ 100 000 fois plus petit que l'atome (environ 10<sup>-15</sup> m) mais il contient presque toute la masse de l'atome ;</li>
        <li>d'<strong>électrons</strong> (charge -) qui se déplacent autour du noyau dans le <strong>cortège électronique</strong>.</li>
      </ul>
      <p>Entre le noyau et les électrons, il y a du <strong>vide</strong> : on dit que la structure de l'atome est <strong>lacunaire</strong>.</p>
      <p>Un atome est <strong>électriquement neutre</strong> : il possède autant d'électrons que de protons. Le nombre de protons s'appelle le <strong>numéro atomique Z</strong>. Exemple : l'atome de carbone a Z = 6, donc 6 protons et 6 électrons.</p>
      <h4>Éléments chimiques et classification périodique</h4>
      <p>Un <strong>élément chimique</strong> est défini par son numéro atomique Z. Chaque élément a un <strong>symbole</strong> : une majuscule, parfois suivie d'une minuscule. Exemples : H (hydrogène, Z = 1), C (carbone, Z = 6), N (azote, Z = 7), O (oxygène, Z = 8), Na (sodium, Z = 11), Cl (chlore, Z = 17), Fe (fer, Z = 26), Cu (cuivre, Z = 29), Zn (zinc, Z = 30).</p>
      <p>Les éléments sont rangés par Z croissant dans la <strong>classification périodique</strong> (tableau de Mendeleïev). Les éléments d'une même colonne ont des propriétés chimiques voisines.</p>
      <p>Les éléments chimiques se <strong>conservent</strong> : la plupart des atomes présents sur Terre et dans notre corps ont été fabriqués dans les étoiles ; l'hydrogène, lui, date du début de l'Univers (on dit que nous sommes des « poussières d'étoiles »). L'Univers est surtout composé d'hydrogène et d'hélium.</p>
      <h4>Les molécules</h4>
      <p>Une <strong>molécule</strong> est un assemblage d'atomes liés entre eux. Elle est électriquement neutre. Sa <strong>formule chimique</strong> indique la nature et le nombre d'atomes (le chiffre en indice suit le symbole) :</p>
      <ul>
        <li>H<sub>2</sub>O (eau) : 2 atomes d'hydrogène et 1 atome d'oxygène ;</li>
        <li>CO<sub>2</sub> (dioxyde de carbone) : 1 atome de carbone, 2 atomes d'oxygène ;</li>
        <li>O<sub>2</sub> (dioxygène), H<sub>2</sub> (dihydrogène), N<sub>2</sub> (diazote) ;</li>
        <li>CH<sub>4</sub> (méthane), C<sub>8</sub>H<sub>18</sub> (octane, constituant de l'essence).</li>
      </ul>
      <h4>Corps purs, mélanges et masse volumique</h4>
      <p>Un <strong>corps pur</strong> ne contient qu'une seule espèce chimique ; un <strong>mélange</strong> en contient plusieurs. L'air est un mélange (environ 78 % de diazote et 21 % de dioxygène).</p>
      <p>La <strong>masse volumique</strong> caractérise une espèce : <strong>ρ = m / V</strong> (ρ en kg/m<sup>3</sup> ou g/cm<sup>3</sup>, m en kg ou g, V en m<sup>3</sup> ou cm<sup>3</sup>). Exemple : 50 cm<sup>3</sup> d'un liquide de masse 40 g ont ρ = 40 / 50 = 0,8 g/cm<sup>3</sup>. Celle de l'eau vaut <strong>1 g/cm<sup>3</sup> = 1 000 kg/m<sup>3</sup></strong> (1 L d'eau a une masse de 1 kg). Un objet moins dense que l'eau flotte.</p>
      <p>Lors d'un <strong>changement d'état</strong> (fusion, solidification, vaporisation, liquéfaction, sublimation, condensation), les molécules ne changent pas : la masse se conserve, mais le volume change. C'est une <strong>transformation physique</strong>.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Ne pas confondre atome (une seule particule, symbole) et molécule (assemblage, formule).</li>
        <li>CO (monoxyde de carbone) et Co (cobalt) sont différents : la majuscule compte.</li>
        <li>Le noyau est chargé positivement, l'atome entier est neutre.</li>
      </ul>
    `},
    {id: "ions", title: "Les ions et leurs tests d'identification", content: `
      <h4>Qu'est-ce qu'un ion ?</h4>
      <p>Un <strong>ion</strong> est un atome (ou un groupe d'atomes) qui a <strong>gagné ou perdu un ou plusieurs électrons</strong>. Il n'est donc plus électriquement neutre. Le noyau, lui, ne change pas.</p>
      <ul>
        <li>Un atome qui <strong>perd</strong> des électrons devient un <strong>ion positif (cation)</strong>. Exemple : l'atome de cuivre Cu perd 2 électrons et devient Cu<sup>2+</sup>.</li>
        <li>Un atome qui <strong>gagne</strong> des électrons devient un <strong>ion négatif (anion)</strong>. Exemple : l'atome de chlore Cl gagne 1 électron et devient Cl<sup>-</sup>.</li>
      </ul>
      <p>La charge s'écrit en exposant : 2+ signifie « 2 électrons en moins », - signifie « 1 électron en plus ». Exemple de calcul : l'ion Fe<sup>3+</sup> (Z = 26) possède 26 protons et 26 - 3 = <strong>23 électrons</strong>. L'ion Cl<sup>-</sup> (Z = 17) possède 17 protons et 18 électrons.</p>
      <p>Ions à connaître : ion hydrogène H<sup>+</sup>, et deux ions formés de plusieurs atomes (polyatomiques), ion hydroxyde HO<sup>-</sup>, ion sulfate SO<sub>4</sub><sup>2-</sup>.</p>
      <h4>Solutions ioniques</h4>
      <p>Une <strong>solution ionique</strong> contient des ions dissous. Elle est toujours électriquement neutre : il y a autant de charges + que de charges -. Exemple : l'eau salée contient des ions Na<sup>+</sup> et Cl<sup>-</sup> (chlorure de sodium). Une solution ionique <strong>conduit le courant électrique</strong> car les ions se déplacent ; l'eau pure le conduit très mal.</p>
      <h4>Tests d'identification des ions</h4>
      <p>On ajoute quelques gouttes d'un réactif à la solution et on observe la couleur du <strong>précipité</strong> (solide qui se forme).</p>
      <table>
        <tr><th>Ion testé</th><th>Réactif</th><th>Résultat</th></tr>
        <tr><td>Cuivre Cu<sup>2+</sup></td><td>Soude (hydroxyde de sodium)</td><td>Précipité <strong>bleu</strong></td></tr>
        <tr><td>Fer II Fe<sup>2+</sup></td><td>Soude</td><td>Précipité <strong>vert</strong></td></tr>
        <tr><td>Fer III Fe<sup>3+</sup></td><td>Soude</td><td>Précipité <strong>orange (rouille)</strong></td></tr>
        <tr><td>Zinc Zn<sup>2+</sup></td><td>Soude</td><td>Précipité <strong>blanc</strong></td></tr>
        <tr><td>Chlorure Cl<sup>-</sup></td><td>Nitrate d'argent</td><td>Précipité <strong>blanc qui noircit à la lumière</strong></td></tr>
        <tr><td>Hydrogène H<sup>+</sup></td><td>Papier pH ou pH-mètre</td><td>pH inférieur à 7</td></tr>
        <tr><td>Hydroxyde HO<sup>-</sup></td><td>Papier pH ou pH-mètre</td><td>pH supérieur à 7</td></tr>
      </table>
      <h4>Méthode au brevet</h4>
      <p>Pour identifier une solution inconnue : réaliser les tests dans des tubes séparés (un prélèvement par test), noter les observations, conclure ion par ion. Exemple : une solution donne un précipité bleu avec la soude et un précipité blanc noircissant avec le nitrate d'argent : elle contient des ions Cu<sup>2+</sup> et Cl<sup>-</sup> (solution de chlorure de cuivre).</p>
      <h4>Sécurité</h4>
      <p>La soude et le nitrate d'argent sont corrosifs ou irritants : <strong>blouse, lunettes et gants</strong>. On ne jette pas les produits à l'évier mais dans un bidon de récupération.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Un ion positif a <strong>perdu</strong> des électrons (et non gagné des protons).</li>
        <li>Le nombre de protons d'un ion est le même que celui de l'atome.</li>
        <li>Fe<sup>2+</sup> donne du vert, Fe<sup>3+</sup> donne de l'orange : ne pas les inverser.</li>
      </ul>
    `},
    {id: "ph", title: "Le pH, les acides et les bases", content: `
      <h4>L'échelle de pH</h4>
      <p>Le <strong>pH</strong> est un nombre sans unité, compris entre <strong>0 et 14</strong>, qui indique si une solution aqueuse est acide, neutre ou basique. On le mesure avec du <strong>papier pH</strong> (couleur comparée à une échelle) ou un <strong>pH-mètre</strong> (plus précis).</p>
      <table>
        <tr><th>pH</th><th>Nature</th><th>Ions majoritaires</th><th>Exemples</th></tr>
        <tr><td>pH &lt; 7</td><td><strong>Acide</strong></td><td>Plus d'ions H<sup>+</sup> que d'ions HO<sup>-</sup></td><td>Jus de citron (2), vinaigre (3), soda (3), acide chlorhydrique</td></tr>
        <tr><td>pH = 7</td><td><strong>Neutre</strong></td><td>Autant d'ions H<sup>+</sup> que d'ions HO<sup>-</sup></td><td>Eau pure</td></tr>
        <tr><td>pH &gt; 7</td><td><strong>Basique</strong></td><td>Plus d'ions HO<sup>-</sup> que d'ions H<sup>+</sup></td><td>Eau savonneuse, eau de Javel (12), soude, déboucheur</td></tr>
      </table>
      <p>Plus le pH est <strong>petit</strong>, plus la solution est <strong>acide</strong> (plus elle contient d'ions H<sup>+</sup>). Plus le pH est grand, plus elle est basique.</p>
      <h4>La dilution</h4>
      <p><strong>Diluer</strong>, c'est ajouter de l'eau. La concentration en ions diminue et le pH se <strong>rapproche de 7</strong> sans jamais le dépasser : un acide dilué reste acide (son pH augmente vers 7), une base diluée reste basique (son pH diminue vers 7).</p>
      <p>Règle de sécurité : on verse toujours <strong>l'acide dans l'eau</strong>, jamais l'inverse (risque de projections). Les produits acides ou basiques concentrés sont <strong>corrosifs</strong> : lunettes, gants, blouse. Pictogramme de danger : main et surface rongées.</p>
      <h4>Réaction entre un acide et une base</h4>
      <p>Quand on mélange un acide et une base, les ions H<sup>+</sup> et HO<sup>-</sup> réagissent pour former de l'eau : H<sup>+</sup> + HO<sup>-</sup> → H<sub>2</sub>O. Cette réaction dégage de la chaleur et le pH se rapproche de 7.</p>
      <h4>Réaction entre un acide et un métal</h4>
      <p>L'acide chlorhydrique (ions H<sup>+</sup> et Cl<sup>-</sup>) réagit avec certains métaux comme le <strong>fer</strong> ou le <strong>zinc</strong>. On observe :</p>
      <ul>
        <li>une <strong>effervescence</strong> (bulles de gaz) ;</li>
        <li>la disparition progressive du métal ;</li>
        <li>une élévation de température ;</li>
        <li>une augmentation du pH (les ions H<sup>+</sup> sont consommés).</li>
      </ul>
      <p>Le gaz formé est du <strong>dihydrogène H<sub>2</sub></strong>. <strong>Test</strong> : approché d'une flamme, il produit une <strong>petite détonation</strong> (« il aboie »).</p>
      <p>Avec le fer : fer + ions hydrogène → ions fer II + dihydrogène, soit <strong>Fe + 2 H<sup>+</sup> → Fe<sup>2+</sup> + H<sub>2</sub></strong>. On met en évidence les ions Fe<sup>2+</sup> formés avec la soude (précipité vert).</p>
      <p>Le cuivre, l'or et l'argent ne réagissent pas avec l'acide chlorhydrique. Conséquence pratique : il ne faut pas stocker un aliment acide (jus de fruit, soda) dans une canette métallique non protégée.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Diluer un acide ne le rend pas neutre ni basique.</li>
        <li>« Acide » signifie pH inférieur à 7, pas forcément dangereux : mais plus il est concentré, plus il est corrosif.</li>
        <li>Le gaz de la réaction acide-métal est H<sub>2</sub> (détonation), pas CO<sub>2</sub> (eau de chaux).</li>
      </ul>
    `},
    {id: "reactions", title: "Transformations chimiques et conservation de la masse", content: `
      <h4>Transformation physique ou chimique ?</h4>
      <p>Lors d'une <strong>transformation physique</strong> (changement d'état, dissolution, mélange), les espèces chimiques restent les mêmes. Lors d'une <strong>transformation chimique</strong>, des espèces disparaissent et de nouvelles espèces apparaissent.</p>
      <ul>
        <li>Les <strong>réactifs</strong> sont les espèces consommées.</li>
        <li>Les <strong>produits</strong> sont les espèces formées.</li>
      </ul>
      <p>Indices d'une transformation chimique : changement de couleur, dégagement de gaz, formation d'un précipité, variation de température, disparition d'un solide.</p>
      <h4>Interprétation à l'échelle des atomes</h4>
      <p>Au cours d'une réaction chimique, les atomes des réactifs <strong>se séparent et se réarrangent</strong> pour former les produits. <strong>Aucun atome n'apparaît ni ne disparaît</strong>. C'est pourquoi la <strong>masse totale se conserve</strong> : masse des réactifs consommés = masse des produits formés (loi de Lavoisier : « rien ne se perd, rien ne se crée, tout se transforme »).</p>
      <p>Exemple de calcul : 12 g de carbone brûlent avec 32 g de dioxygène. La masse de dioxyde de carbone formée est 12 + 32 = <strong>44 g</strong>.</p>
      <p>Attention : si un gaz s'échappe d'un récipient ouvert, la balance indique une baisse de masse, mais la masse totale se conserve quand même (le gaz est parti dans l'air). En récipient fermé, la masse ne varie pas.</p>
      <h4>L'équation de réaction</h4>
      <p>On écrit : réactifs → produits, avec les formules chimiques. L'équation doit être <strong>équilibrée</strong> : chaque type d'atome doit être présent en même nombre de chaque côté. On ajuste avec des <strong>coefficients</strong> placés devant les formules (jamais en changeant les indices).</p>
      <ul>
        <li>Combustion du carbone : <strong>C + O<sub>2</sub> → CO<sub>2</sub></strong> (1 C, 2 O de chaque côté).</li>
        <li>Combustion du méthane : <strong>CH<sub>4</sub> + 2 O<sub>2</sub> → CO<sub>2</sub> + 2 H<sub>2</sub>O</strong>. Vérification : à gauche 1 C, 4 H, 4 O ; à droite 1 C, 4 H, 2 + 2 = 4 O.</li>
        <li>Formation de l'eau : 2 H<sub>2</sub> + O<sub>2</sub> → 2 H<sub>2</sub>O.</li>
      </ul>
      <h4>Les combustions</h4>
      <p>Une combustion nécessite un <strong>combustible</strong> (bois, gaz, carbone…), un <strong>comburant</strong> (le dioxygène) et une <strong>énergie d'activation</strong> (flamme, étincelle) : c'est le <strong>triangle du feu</strong>. La combustion complète d'un composé carboné produit du <strong>CO<sub>2</sub></strong> et de l'<strong>eau</strong>. Si le dioxygène manque, elle est incomplète et peut produire du <strong>monoxyde de carbone CO</strong>, gaz toxique et inodore.</p>
      <h4>Tests des gaz et de l'eau</h4>
      <table>
        <tr><th>Espèce</th><th>Test</th><th>Résultat positif</th></tr>
        <tr><td>Dioxyde de carbone CO<sub>2</sub></td><td>Eau de chaux</td><td>L'eau de chaux se <strong>trouble</strong> (devient blanche)</td></tr>
        <tr><td>Dioxygène O<sub>2</sub></td><td>Bûchette incandescente</td><td>Elle se <strong>rallume</strong></td></tr>
        <tr><td>Dihydrogène H<sub>2</sub></td><td>Flamme</td><td>Petite <strong>détonation</strong></td></tr>
        <tr><td>Eau</td><td>Sulfate de cuivre anhydre</td><td>Il passe du <strong>blanc au bleu</strong></td></tr>
      </table>
      <h4>Enjeux</h4>
      <p>Les combustions d'énergies fossiles (pétrole, gaz, charbon) libèrent du CO<sub>2</sub>, gaz à effet de serre responsable du réchauffement climatique. La chimie permet aussi de synthétiser des espèces (médicaments, matériaux).</p>
    `},
    {id: "mouvement", title: "Mouvement et vitesse", content: `
      <h4>Décrire un mouvement</h4>
      <p>Un mouvement se décrit toujours <strong>par rapport à un objet de référence</strong>, appelé <strong>référentiel</strong>. Exemple : un passager assis dans un train est <strong>immobile</strong> par rapport au train, mais <strong>en mouvement</strong> par rapport au quai. Le mouvement est donc <strong>relatif</strong>.</p>
      <p>La <strong>trajectoire</strong> est l'ensemble des positions successives occupées par un point de l'objet :</p>
      <ul>
        <li>trajectoire <strong>rectiligne</strong> : une droite ;</li>
        <li>trajectoire <strong>circulaire</strong> : un cercle (ou arc de cercle) ;</li>
        <li>trajectoire <strong>curviligne</strong> : une courbe quelconque.</li>
      </ul>
      <p>Selon la vitesse, le mouvement est <strong>uniforme</strong> (vitesse constante), <strong>accéléré</strong> (vitesse qui augmente) ou <strong>ralenti</strong> (vitesse qui diminue). Exemple : « mouvement rectiligne uniforme ».</p>
      <h4>La chronophotographie</h4>
      <p>Une <strong>chronophotographie</strong> montre les positions d'un objet à intervalles de temps égaux. Si les points sont <strong>régulièrement espacés</strong>, le mouvement est uniforme ; si l'écart <strong>augmente</strong>, il est accéléré ; s'il <strong>diminue</strong>, il est ralenti.</p>
      <h4>Calculer une vitesse</h4>
      <p>La vitesse moyenne se calcule par : <strong>v = d / t</strong></p>
      <ul>
        <li>v : vitesse en <strong>mètres par seconde (m/s)</strong> ou en kilomètres par heure (km/h) ;</li>
        <li>d : distance parcourue en mètres (m) ou kilomètres (km) ;</li>
        <li>t : durée en secondes (s) ou heures (h).</li>
      </ul>
      <p>Formules dérivées : <strong>d = v × t</strong> et <strong>t = d / v</strong>.</p>
      <p>Exemple 1 : un coureur parcourt 100 m en 10 s : v = 100 / 10 = <strong>10 m/s</strong>.</p>
      <p>Exemple 2 : une voiture roule 2 h 30 min à 80 km/h. t = 2,5 h, d = 80 × 2,5 = <strong>200 km</strong>.</p>
      <p>Exemple 3 : combien de temps pour faire 15 km à vélo à 20 km/h ? t = 15 / 20 = 0,75 h = <strong>45 min</strong>.</p>
      <h4>Conversions</h4>
      <p>1 km/h = 1 000 m / 3 600 s. Donc :</p>
      <ul>
        <li>de km/h vers m/s : on <strong>divise par 3,6</strong>. 90 km/h = 90 / 3,6 = 25 m/s ;</li>
        <li>de m/s vers km/h : on <strong>multiplie par 3,6</strong>. 10 m/s = 36 km/h.</li>
      </ul>
      <p>Attention aux durées : 1 h 15 min = 1,25 h (et non 1,15 h) ; 1 h = 3 600 s.</p>
      <h4>Application : la sécurité routière</h4>
      <p>La <strong>distance d'arrêt</strong> est la somme de la <strong>distance de réaction</strong> (parcourue pendant le temps de réaction du conducteur, environ 1 s, à vitesse constante) et de la <strong>distance de freinage</strong>. Exemple : à 90 km/h = 25 m/s, avec 1 s de réaction, la distance de réaction est 25 × 1 = 25 m. Fatigue, alcool, téléphone augmentent le temps de réaction ; une route mouillée augmente la distance de freinage.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Toujours préciser le référentiel avant de dire qu'un objet bouge.</li>
        <li>Mettre d et t dans des unités cohérentes avant de diviser.</li>
        <li>Une vitesse constante ne veut pas dire trajectoire droite (une roue tourne à vitesse constante sur un cercle).</li>
      </ul>
    `},
    {id: "forces", title: "Interactions et forces", content: `
      <h4>Les actions mécaniques et les interactions</h4>
      <p>Un objet peut agir sur un autre : le mettre en mouvement, modifier sa vitesse ou sa trajectoire, ou le déformer. Une action est toujours <strong>réciproque</strong> : si A agit sur B, alors B agit sur A. On parle d'<strong>interaction</strong>.</p>
      <ul>
        <li><strong>Interaction de contact</strong> : les objets se touchent (main qui pousse une porte, pied qui frappe un ballon, table qui soutient un livre, frottements).</li>
        <li><strong>Interaction à distance</strong> : sans contact (attraction de la Terre sur un objet, aimant sur un clou en fer, interaction électrique entre objets chargés).</li>
      </ul>
      <h4>Le diagramme objet-interaction (DOI)</h4>
      <p>On représente l'objet étudié et les objets en interaction avec lui dans des bulles, reliés par des traits : <strong>trait plein</strong> pour une interaction de contact, <strong>trait pointillé</strong> pour une interaction à distance. Exemple : un livre posé sur une table : livre et table (contact, trait plein), livre et Terre (distance, pointillés).</p>
      <h4>Modéliser une action par une force</h4>
      <p>Une action mécanique est modélisée par une <strong>force</strong>, représentée par un <strong>vecteur</strong> (une flèche) qui a quatre caractéristiques :</p>
      <ul>
        <li>un <strong>point d'application</strong> (le point de contact, ou le centre de l'objet pour une action à distance) ;</li>
        <li>une <strong>direction</strong> (la droite qui porte la flèche : verticale, horizontale…) ;</li>
        <li>un <strong>sens</strong> (vers le haut, vers la droite…) ;</li>
        <li>une <strong>valeur</strong> (ou intensité) exprimée en <strong>newtons (N)</strong>, mesurée avec un <strong>dynamomètre</strong>. La longueur de la flèche est proportionnelle à la valeur selon une échelle (par exemple 1 cm pour 10 N).</li>
      </ul>
      <p>Notation : F<sub>A/B</sub> est la force exercée par A sur B. Dans une interaction, F<sub>A/B</sub> et F<sub>B/A</sub> ont la même direction, la même valeur et des sens opposés.</p>
      <h4>Forces et mouvement : le principe d'inertie</h4>
      <ul>
        <li>Si les forces qui s'exercent sur un objet <strong>se compensent</strong> (ou s'il n'y a aucune force), l'objet est soit <strong>immobile</strong>, soit en <strong>mouvement rectiligne uniforme</strong>.</li>
        <li>Si les forces <strong>ne se compensent pas</strong>, la vitesse ou la direction du mouvement change.</li>
      </ul>
      <p>Exemple : un livre immobile sur une table subit son poids (vers le bas) et la réaction de la table (vers le haut), de même valeur : elles se compensent. Un parachutiste qui descend à vitesse constante : son poids est compensé par la force de frottement de l'air.</p>
      <p>Pour deux forces qui se compensent : même direction, même valeur, sens opposés.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Un objet en mouvement à vitesse constante en ligne droite n'a pas besoin d'une force « qui le pousse » : les forces se compensent.</li>
        <li>L'unité de force est le newton (N), pas le kilogramme.</li>
        <li>Dans un DOI, ne pas oublier la Terre (interaction à distance).</li>
      </ul>
    `},
    {id: "poids", title: "Poids, masse et gravitation", content: `
      <h4>La gravitation universelle</h4>
      <p>Deux objets qui ont une masse s'<strong>attirent mutuellement</strong> : c'est l'<strong>interaction gravitationnelle</strong>, une interaction <strong>attractive</strong> et <strong>à distance</strong>. Elle explique la chute des objets, le mouvement de la Lune autour de la Terre, celui des planètes autour du Soleil et les marées.</p>
      <p>Sa valeur est donnée par la loi de Newton :</p>
      <p><strong>F = G × (m<sub>A</sub> × m<sub>B</sub>) / d<sup>2</sup></strong></p>
      <ul>
        <li>F : force en newtons (N) ;</li>
        <li>m<sub>A</sub> et m<sub>B</sub> : masses en kilogrammes (kg) ;</li>
        <li>d : distance entre les centres des deux objets, en mètres (m) ;</li>
        <li>G = 6,67 × 10<sup>-11</sup> N·m<sup>2</sup>/kg<sup>2</sup> : constante de gravitation universelle.</li>
      </ul>
      <p>La force est d'autant plus grande que les masses sont grandes et que la distance est petite. Si la distance est multipliée par 2, la force est divisée par 4 (2<sup>2</sup>). Entre deux objets du quotidien, elle est négligeable ; elle devient importante dès qu'un astre est en jeu.</p>
      <h4>Le poids</h4>
      <p>Le <strong>poids</strong> d'un objet est la force d'attraction gravitationnelle exercée par la Terre (ou un autre astre) sur cet objet. Caractéristiques : point d'application au <strong>centre de gravité</strong> de l'objet, direction <strong>verticale</strong>, sens <strong>vers le bas</strong> (vers le centre de la Terre), valeur P.</p>
      <p><strong>P = m × g</strong></p>
      <ul>
        <li>P : poids en newtons (N) ;</li>
        <li>m : masse en kilogrammes (kg) ;</li>
        <li>g : intensité de la pesanteur en newtons par kilogramme (N/kg). Sur Terre, <strong>g ≈ 9,8 N/kg</strong> (souvent arrondi à 10 N/kg) ; sur la Lune, <strong>g ≈ 1,6 N/kg</strong> ; sur Mars, environ 3,7 N/kg.</li>
      </ul>
      <p>Exemple : un astronaute de 80 kg a sur Terre un poids P = 80 × 9,8 = <strong>784 N</strong>. Sur la Lune : P = 80 × 1,6 = <strong>128 N</strong>. Sa masse reste 80 kg partout.</p>
      <p>Exemple inverse : un objet pèse 49 N sur Terre ; sa masse est m = P / g = 49 / 9,8 = <strong>5 kg</strong>.</p>
      <p>Le poids et la masse sont <strong>proportionnels</strong> : le graphique P en fonction de m est une droite passant par l'origine, de coefficient directeur g.</p>
      <h4>Masse et poids : ne pas confondre</h4>
      <table>
        <tr><th></th><th>Masse m</th><th>Poids P</th></tr>
        <tr><td>Définition</td><td>Quantité de matière</td><td>Force d'attraction de l'astre</td></tr>
        <tr><td>Unité</td><td>kilogramme (kg)</td><td>newton (N)</td></tr>
        <tr><td>Instrument</td><td>Balance</td><td>Dynamomètre</td></tr>
        <tr><td>Dépend du lieu ?</td><td>Non</td><td>Oui</td></tr>
      </table>
      <h4>Le système solaire</h4>
      <p>Le Soleil, étoile qui concentre 99,8 % de la masse du système solaire, attire les 8 planètes (Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune), qui tournent autour de lui sur des orbites presque circulaires. Sans gravitation, une planète partirait en ligne droite. Distance Terre-Soleil : environ 150 millions de km.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Dans la vie courante on dit « je pèse 50 kilos » : en physique, c'est une masse de 50 kg et un poids d'environ 490 N.</li>
        <li>En apesanteur dans l'ISS, l'astronaute a toujours une masse et la Terre l'attire toujours.</li>
        <li>Dans la formule de gravitation, d est au carré et doit être en mètres.</li>
      </ul>
    `},
    {id: "energie", title: "L'énergie, ses formes et ses conversions", content: `
      <h4>Les formes d'énergie</h4>
      <p>L'<strong>énergie</strong> se mesure en <strong>joules (J)</strong>. Elle existe sous plusieurs formes :</p>
      <ul>
        <li><strong>cinétique</strong> : liée au mouvement ;</li>
        <li><strong>potentielle de position</strong> : liée à l'altitude ;</li>
        <li><strong>thermique</strong> : liée à la température ;</li>
        <li><strong>électrique</strong>, <strong>chimique</strong> (dans les aliments, les combustibles, les piles), <strong>lumineuse</strong> (rayonnante), <strong>nucléaire</strong> (dans les noyaux d'uranium).</li>
      </ul>
      <h4>Sources d'énergie</h4>
      <p>Les sources <strong>renouvelables</strong> se reconstituent rapidement à l'échelle humaine : soleil, vent, eau (hydraulique), biomasse, géothermie. Les sources <strong>non renouvelables</strong> s'épuisent : pétrole, gaz, charbon (fossiles, qui émettent du CO<sub>2</sub>) et uranium (nucléaire).</p>
      <h4>Conservation et conversion</h4>
      <p>L'énergie ne se crée pas et ne disparaît pas : elle se <strong>transfère</strong> ou se <strong>convertit</strong> d'une forme à une autre. C'est la <strong>conservation de l'énergie</strong>. On la représente par une <strong>chaîne énergétique</strong> : réservoir ou source → convertisseur → énergie utile + énergie « perdue » (souvent thermique).</p>
      <p>Exemples : une lampe convertit l'énergie électrique en énergie lumineuse (utile) et thermique (perdue) ; une éolienne convertit l'énergie cinétique du vent en énergie électrique ; un moteur électrique convertit l'énergie électrique en énergie mécanique ; une pile convertit l'énergie chimique en énergie électrique.</p>
      <h4>L'énergie cinétique</h4>
      <p><strong>E<sub>c</sub> = ½ × m × v<sup>2</sup></strong></p>
      <ul>
        <li>E<sub>c</sub> en joules (J), m en kilogrammes (kg), v en <strong>mètres par seconde (m/s)</strong>.</li>
      </ul>
      <p>Exemple : une voiture de 1 000 kg roule à 72 km/h, soit 72 / 3,6 = 20 m/s. E<sub>c</sub> = 0,5 × 1 000 × 20<sup>2</sup> = 0,5 × 1 000 × 400 = <strong>200 000 J</strong> (200 kJ).</p>
      <p>Comme la vitesse est au carré, si la vitesse <strong>double</strong>, l'énergie cinétique est <strong>multipliée par 4</strong>. C'est pourquoi la distance de freinage augmente très vite avec la vitesse et les chocs sont bien plus graves : lors d'un freinage, l'énergie cinétique est convertie en énergie thermique dans les freins.</p>
      <h4>L'énergie potentielle de position</h4>
      <p><strong>E<sub>pp</sub> = m × g × h</strong> (E<sub>pp</sub> en J, m en kg, g ≈ 9,8 N/kg, h altitude en m).</p>
      <p>Exemple : un objet de 2 kg à 5 m de hauteur : E<sub>pp</sub> = 2 × 9,8 × 5 = <strong>98 J</strong>.</p>
      <h4>L'énergie mécanique</h4>
      <p><strong>E<sub>m</sub> = E<sub>c</sub> + E<sub>pp</sub></strong>. Lors d'une chute, l'altitude diminue et la vitesse augmente : l'énergie potentielle se convertit en énergie cinétique. Sans frottements, l'énergie mécanique reste constante. Avec frottements, une partie se convertit en énergie thermique. Exemples : skieur, montagnes russes, barrage hydraulique (l'eau en hauteur stocke de l'énergie potentielle).</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Convertir la vitesse en m/s avant de calculer E<sub>c</sub>.</li>
        <li>Ne pas oublier le carré et le ½.</li>
        <li>L'énergie n'est jamais « produite » ni « perdue » au sens strict : elle est convertie ; la partie non utile est dite dissipée.</li>
      </ul>
    `},
    {id: "electricite", title: "Énergie électrique, puissance et rendement", content: `
      <h4>Rappels sur les circuits</h4>
      <p>L'<strong>intensité I</strong> du courant se mesure en <strong>ampères (A)</strong> avec un ampèremètre branché <strong>en série</strong>. La <strong>tension U</strong> se mesure en <strong>volts (V)</strong> avec un voltmètre branché <strong>en dérivation</strong>.</p>
      <ul>
        <li>Circuit <strong>en série</strong> : l'intensité est la même partout ; la tension du générateur est égale à la somme des tensions des récepteurs (loi d'additivité des tensions).</li>
        <li>Circuit <strong>en dérivation</strong> : la tension est la même aux bornes de branches en parallèle ; l'intensité dans la branche principale est la somme des intensités des branches (loi des nœuds).</li>
      </ul>
      <p><strong>Loi d'Ohm</strong> pour une résistance : <strong>U = R × I</strong> (U en V, R en ohms Ω, I en A). Exemple : R = 100 Ω, I = 0,05 A, alors U = 100 × 0,05 = 5 V.</p>
      <h4>La puissance électrique</h4>
      <p>La <strong>puissance</strong> indique la quantité d'énergie convertie par seconde. Elle s'exprime en <strong>watts (W)</strong> (1 kW = 1 000 W).</p>
      <p><strong>P = U × I</strong> (P en W, U en V, I en A).</p>
      <p>Exemple : une bouilloire branchée sur le secteur (U = 230 V) est traversée par I = 8,7 A. P = 230 × 8,7 ≈ <strong>2 000 W</strong>. Inversement, une lampe de 60 W sous 230 V : I = P / U = 60 / 230 ≈ 0,26 A.</p>
      <p>La <strong>puissance nominale</strong> est inscrite sur l'appareil : c'est la puissance qu'il reçoit quand il fonctionne normalement. Sur une installation domestique, les puissances des appareils branchés en même temps s'additionnent ; si l'intensité totale est trop grande, le <strong>disjoncteur</strong> ou le <strong>fusible</strong> coupe le courant pour éviter une surchauffe des fils.</p>
      <h4>L'énergie électrique</h4>
      <p><strong>E = P × t</strong></p>
      <ul>
        <li>E en <strong>joules (J)</strong> si P est en <strong>W</strong> et t en <strong>secondes (s)</strong> ;</li>
        <li>E en <strong>kilowattheures (kWh)</strong> si P est en <strong>kW</strong> et t en <strong>heures (h)</strong>. C'est l'unité des factures d'électricité.</li>
        <li>1 kWh = 1 000 W × 3 600 s = <strong>3 600 000 J</strong> (3,6 × 10<sup>6</sup> J) ; 1 Wh = 3 600 J.</li>
      </ul>
      <p>Exemple 1 : un sèche-cheveux de 1 500 W fonctionne 10 min = 600 s. E = 1 500 × 600 = <strong>900 000 J</strong>.</p>
      <p>Exemple 2 : un radiateur de 2 kW fonctionne 5 h. E = 2 × 5 = <strong>10 kWh</strong>. Si le kWh coûte 0,25 €, le coût est 10 × 0,25 = 2,50 €.</p>
      <p>Le <strong>compteur électrique</strong> mesure l'énergie consommée en kWh.</p>
      <h4>Le rendement</h4>
      <p>Un convertisseur ne transforme jamais toute l'énergie reçue en énergie utile. Le <strong>rendement</strong> (sans unité, toujours inférieur à 1, souvent donné en %) vaut :</p>
      <p><strong>η = E<sub>utile</sub> / E<sub>reçue</sub></strong> (ou P<sub>utile</sub> / P<sub>reçue</sub>)</p>
      <p>Exemple : un moteur reçoit 500 J d'énergie électrique et fournit 400 J d'énergie mécanique. η = 400 / 500 = 0,8 = <strong>80 %</strong>. Les 100 J restants sont dissipés sous forme thermique.</p>
      <p>Une lampe LED a un bien meilleur rendement qu'une lampe à incandescence (qui chauffe beaucoup) : pour le même éclairage, elle consomme moins d'énergie.</p>
      <h4>Production de l'électricité</h4>
      <p>Dans la plupart des centrales (thermique, nucléaire, hydraulique, éolienne), un <strong>alternateur</strong> entraîné en rotation convertit l'énergie mécanique en énergie électrique. Les panneaux photovoltaïques convertissent directement l'énergie lumineuse en énergie électrique.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Ne pas confondre puissance (W) et énergie (J ou kWh).</li>
        <li>Vérifier les unités : W avec s donne des J ; kW avec h donne des kWh.</li>
        <li>Un rendement supérieur à 100 % est impossible.</li>
      </ul>
    `},
    {id: "signaux", title: "Signaux : la lumière et le son", content: `
      <h4>Des signaux pour communiquer et observer</h4>
      <p>Un <strong>signal</strong> transporte une information sans transporter de matière. Les signaux sonores et lumineux (et les ondes radio, de même nature que la lumière) servent à communiquer, à mesurer des distances (écho, sonar, radar, télémètre laser) et à observer l'Univers.</p>
      <h4>Le son</h4>
      <p>Un son est produit par un objet qui <strong>vibre</strong> (corde de guitare, membrane de haut-parleur, cordes vocales). La vibration se propage de proche en proche dans un <strong>milieu matériel</strong> (gaz, liquide, solide). <strong>Le son ne se propage pas dans le vide</strong> (pas de son dans l'espace).</p>
      <p>Vitesses de propagation : environ <strong>340 m/s dans l'air</strong>, environ <strong>1 500 m/s dans l'eau</strong>, environ 5 000 m/s dans l'acier. Le son va plus vite dans les solides et les liquides que dans l'air.</p>
      <p>La <strong>fréquence f</strong> est le nombre de vibrations par seconde, en <strong>hertz (Hz)</strong>. Elle est liée à la <strong>période T</strong> (durée d'une vibration, en s) par <strong>f = 1 / T</strong>. Exemple : T = 0,002 s, f = 1 / 0,002 = 500 Hz. Un son <strong>aigu</strong> a une fréquence élevée, un son <strong>grave</strong> une fréquence basse.</p>
      <p>L'oreille humaine perçoit les sons de <strong>20 Hz à 20 000 Hz</strong>. En dessous : <strong>infrasons</strong> (éléphants, séismes) ; au-dessus : <strong>ultrasons</strong> (chauves-souris, dauphins, échographie, sonar).</p>
      <p>Le <strong>niveau d'intensité sonore</strong> se mesure en <strong>décibels (dB)</strong> avec un sonomètre. Le seuil de danger est vers <strong>85 dB</strong>, le seuil de douleur vers 120 dB. Une exposition longue ou forte peut abîmer l'oreille de façon irréversible : se protéger (bouchons, éloignement des enceintes, limiter le volume du casque).</p>
      <h4>La lumière</h4>
      <p>La lumière se propage <strong>en ligne droite</strong> dans un milieu homogène et transparent, et elle se propage <strong>aussi dans le vide</strong> (c'est ainsi que la lumière du Soleil nous parvient). Sa vitesse dans le vide (et presque dans l'air) est :</p>
      <p><strong>c = 300 000 km/s = 3 × 10<sup>8</sup> m/s</strong></p>
      <p>La lumière blanche est un mélange de lumières colorées (arc-en-ciel). Il existe des rayonnements invisibles : infrarouges, ultraviolets, ondes radio, utilisées pour le wifi et les téléphones.</p>
      <h4>Calculs : d = v × t</h4>
      <p>Exemple 1 (orage) : on entend le tonnerre 3 s après l'éclair. La lumière arrive presque instantanément ; le son parcourt d = 340 × 3 = <strong>1 020 m</strong>. L'orage est à environ 1 km.</p>
      <p>Exemple 2 (sonar) : un bateau émet un ultrason vers le fond ; l'écho revient au bout de 0,4 s dans l'eau. Le son fait l'aller-retour : distance totale 1 500 × 0,4 = 600 m, donc profondeur = 600 / 2 = <strong>300 m</strong>.</p>
      <p>Exemple 3 : la lumière du Soleil met environ 500 s (8 min 20 s) pour arriver : d = 3 × 10<sup>8</sup> × 500 = 1,5 × 10<sup>11</sup> m = 150 millions de km.</p>
      <h4>L'année-lumière</h4>
      <p>L'<strong>année-lumière (al)</strong> est une <strong>unité de distance</strong> (et non de durée) : c'est la distance parcourue par la lumière dans le vide en une année, environ <strong>9,5 × 10<sup>15</sup> m</strong> (près de 10 000 milliards de km). L'étoile la plus proche après le Soleil est à environ 4,2 al. Quand on observe une étoile à 100 al, on la voit telle qu'elle était il y a 100 ans : <strong>regarder loin, c'est regarder dans le passé</strong>.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Pour un écho, diviser la distance par 2 (aller-retour).</li>
        <li>La lumière se propage dans le vide, pas le son.</li>
        <li>L'année-lumière mesure une distance.</li>
      </ul>
    `}
  ],
  periods: [
    {"id":"p1","label":"Chapitre 1 : atomes et ions","dates":"Sep–Oct","themeIds":["atomes","ions"]},
    {"id":"p2","label":"Chapitre 2 : pH et réactions","dates":"Nov–Déc","themeIds":["ph","reactions"]},
    {"id":"p3","label":"Chapitre 3 : mouvement et forces","dates":"Jan","themeIds":["mouvement","forces"]},
    {"id":"p4","label":"Chapitre 4 : poids et gravitation","dates":"Fév","themeIds":["poids"]},
    {"id":"p5","label":"Chapitre 5 : énergie","dates":"Mar–Avr","themeIds":["energie","electricite"]},
    {"id":"p6","label":"Chapitre 6 : signaux","dates":"Mai","themeIds":["signaux"]},
    {"id":"brevet","label":"Révision brevet","dates":"Tout le programme","themeIds":["atomes","ions","ph","reactions","mouvement","forces","poids","energie","electricite","signaux"]}
  ]
};
