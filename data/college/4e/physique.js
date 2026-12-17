// Physique-Chimie 4e (programme cycle 4, 2015 modifié 2020)
COURS["physique-4e"] = {
  label: "Physique-Chimie 4e",
  shortLabel: "Physique-Chimie",
  icon: "⚗️",
  level: "4e",
  color: "sciences",
  cardClass: "sciences",
  themeClass: "sciences-theme",
  badgeClass: "badge-cm2-s",
  desc: "Air et molécules, atomes, combustions, réactions, circuits, loi d'Ohm, lumière, vitesse",
  themes: [
    {id: "air", title: "L'air qui nous entoure : composition, mélanges et corps purs", content: `
      <h4>La composition de l'air</h4>
      <p>L'air est un <strong>mélange</strong> de plusieurs gaz. Dans l'air sec, il y a environ :</p>
      <ul>
        <li><strong>78 % de diazote</strong> (formule N<sub>2</sub>), soit environ 4/5 du volume ;</li>
        <li><strong>21 % de dioxygène</strong> (formule O<sub>2</sub>), soit environ 1/5 du volume ;</li>
        <li><strong>1 % d'autres gaz</strong> : argon, dioxyde de carbone (CO<sub>2</sub>, environ 0,04 %), vapeur d'eau en quantité variable.</li>
      </ul>
      <p>Le dioxygène est indispensable à la <strong>respiration</strong> et aux <strong>combustions</strong>. Le diazote ne réagit presque pas.</p>
      <h4>Corps pur et mélange</h4>
      <ul>
        <li>Un <strong>corps pur</strong> est formé d'une seule espèce chimique (exemple : l'eau distillée, le dioxygène).</li>
        <li>Un <strong>mélange</strong> contient plusieurs espèces chimiques (exemple : l'air, l'eau salée, l'eau du robinet).</li>
        <li>Un mélange est <strong>homogène</strong> si on ne distingue pas ses constituants à l'œil nu (eau sucrée, air), <strong>hétérogène</strong> si on les distingue (eau et huile).</li>
      </ul>
      <h4>Propriétés des gaz</h4>
      <p>Un gaz occupe <strong>tout le volume</strong> qui lui est offert : il est <strong>expansible</strong>. On peut le comprimer : il est <strong>compressible</strong>. Quand on comprime un gaz, sa <strong>pression</strong> augmente. La pression se mesure avec un <strong>manomètre</strong> ; son unité légale est le <strong>pascal (Pa)</strong>. On utilise souvent l'hectopascal (1 hPa = 100 Pa) ou le bar (1 bar = 100 000 Pa). La pression atmosphérique au niveau de la mer vaut environ <strong>1 013 hPa</strong>.</p>
      <h4>L'air a une masse</h4>
      <p>Un ballon gonflé avec de l'air comprimé est plus lourd que le même ballon dégonflé : l'air a une masse. <strong>1 litre d'air pèse environ 1,2 g</strong> dans les conditions habituelles.</p>
      <p>La <strong>masse volumique</strong> d'une substance est la masse d'un volume unité : <strong>ρ = m / V</strong> (ρ se lit « rhô »). Exemple : l'eau a une masse volumique de 1 g/mL, soit 1 000 g/L ou 1 kg/L. L'air : environ 1,2 g/L.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>L'air n'est pas « du dioxygène » : il contient surtout du diazote.</li>
        <li>Masse et volume sont différents : un gaz comprimé garde la même masse mais occupe un volume plus petit.</li>
        <li>Pour calculer une masse volumique, vérifie que les unités sont cohérentes (g et L, ou kg et m<sup>3</sup>).</li>
      </ul>
    `},
    {id: "molecules", title: "Molécules et atomes : le modèle particulaire", content: `
      <h4>Le modèle moléculaire</h4>
      <p>La matière est formée de minuscules particules invisibles même au microscope optique. Pour beaucoup de substances, ces particules sont des <strong>molécules</strong>.</p>
      <ul>
        <li>Une <strong>molécule</strong> est un assemblage d'<strong>atomes</strong> liés entre eux.</li>
        <li>Un <strong>atome</strong> est la plus petite particule d'un élément chimique ; il est représenté par un <strong>symbole</strong> : H (hydrogène), C (carbone), O (oxygène), N (azote).</li>
      </ul>
      <h4>Les formules chimiques</h4>
      <p>La <strong>formule</strong> d'une molécule indique la nature et le nombre de ses atomes. Le chiffre en <strong>indice</strong> (en bas à droite) donne le nombre d'atomes de l'élément qui le précède.</p>
      <table>
        <tr><th>Molécule</th><th>Formule</th><th>Composition</th></tr>
        <tr><td>Eau</td><td>H<sub>2</sub>O</td><td>2 atomes H, 1 atome O</td></tr>
        <tr><td>Dioxygène</td><td>O<sub>2</sub></td><td>2 atomes O</td></tr>
        <tr><td>Diazote</td><td>N<sub>2</sub></td><td>2 atomes N</td></tr>
        <tr><td>Dioxyde de carbone</td><td>CO<sub>2</sub></td><td>1 atome C, 2 atomes O</td></tr>
        <tr><td>Méthane</td><td>CH<sub>4</sub></td><td>1 atome C, 4 atomes H</td></tr>
      </table>
      <p>Dans les modèles moléculaires (boules), on utilise des couleurs conventionnelles : <strong>blanc</strong> pour l'hydrogène, <strong>noir</strong> pour le carbone, <strong>rouge</strong> pour l'oxygène, <strong>bleu</strong> pour l'azote.</p>
      <h4>Les états de la matière expliqués par les molécules</h4>
      <ul>
        <li><strong>Solide</strong> : molécules rapprochées, ordonnées (ou non) et liées ; forme propre.</li>
        <li><strong>Liquide</strong> : molécules rapprochées mais désordonnées, elles glissent les unes sur les autres ; pas de forme propre.</li>
        <li><strong>Gaz</strong> : molécules très éloignées, désordonnées, en mouvement rapide ; d'où la compressibilité.</li>
      </ul>
      <p>Lors d'un <strong>changement d'état</strong> (fusion, vaporisation, solidification...), les molécules restent <strong>les mêmes</strong> : seule leur disposition change. La masse se conserve, mais le volume peut varier. C'est une <strong>transformation physique</strong>.</p>
      <h4>Corps pur simple ou composé</h4>
      <p>Un corps pur <strong>simple</strong> est formé d'un seul type d'atome (O<sub>2</sub>, N<sub>2</sub>, le fer Fe). Un corps pur <strong>composé</strong> contient plusieurs types d'atomes (H<sub>2</sub>O, CO<sub>2</sub>).</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Ne confonds pas O (un atome d'oxygène) et O<sub>2</sub> (une molécule de dioxygène).</li>
        <li>Dans 2 H<sub>2</sub>O, le 2 devant compte les <strong>molécules</strong> (2 molécules d'eau, donc 4 H et 2 O au total).</li>
        <li>Lors d'un changement d'état, aucune nouvelle molécule n'apparaît.</li>
      </ul>
      <h4>Ce qu'on attend en contrôle</h4>
      <p>Savoir lire une formule (nature et nombre d'atomes), dessiner ou reconnaître un modèle moléculaire avec les bonnes couleurs, distinguer atome et molécule, et expliquer un changement d'état avec le modèle particulaire (les molécules ne changent pas, seule leur disposition change).</p>
    `},
    {id: "combustions", title: "Les combustions", content: `
      <h4>Qu'est-ce qu'une combustion ?</h4>
      <p>Une <strong>combustion</strong> est une <strong>transformation chimique</strong> au cours de laquelle un <strong>combustible</strong> réagit avec un <strong>comburant</strong> (le plus souvent le <strong>dioxygène</strong> de l'air). Elle libère de l'énergie (chaleur, lumière).</p>
      <p>Le <strong>triangle du feu</strong> : pour qu'un feu existe, il faut trois éléments : un <strong>combustible</strong>, un <strong>comburant</strong> et une <strong>source de chaleur</strong> (énergie d'activation). Pour éteindre un feu, on supprime l'un des trois.</p>
      <h4>Combustion du carbone</h4>
      <p>Le charbon de bois est surtout formé de carbone C. Il brûle dans le dioxygène et forme du <strong>dioxyde de carbone</strong>.</p>
      <p><strong>Bilan</strong> : carbone + dioxygène → dioxyde de carbone. <strong>Équation</strong> : C + O<sub>2</sub> → CO<sub>2</sub>.</p>
      <h4>Combustion du méthane (gaz de ville)</h4>
      <p><strong>Bilan</strong> : méthane + dioxygène → dioxyde de carbone + eau.</p>
      <p><strong>Équation</strong> : CH<sub>4</sub> + 2 O<sub>2</sub> → CO<sub>2</sub> + 2 H<sub>2</sub>O.</p>
      <p>On observe de la <strong>buée</strong> (eau) sur un verre froid placé au-dessus de la flamme.</p>
      <h4>Tests d'identification à connaître</h4>
      <table>
        <tr><th>Espèce</th><th>Test</th><th>Résultat positif</th></tr>
        <tr><td>Dioxyde de carbone</td><td>Eau de chaux</td><td>L'eau de chaux se <strong>trouble</strong></td></tr>
        <tr><td>Eau</td><td>Sulfate de cuivre anhydre (blanc)</td><td>Il devient <strong>bleu</strong></td></tr>
        <tr><td>Dioxygène</td><td>Bûchette incandescente</td><td>Elle se <strong>rallume</strong></td></tr>
      </table>
      <h4>Combustion complète ou incomplète</h4>
      <ul>
        <li><strong>Complète</strong> (assez de dioxygène) : flamme <strong>bleue</strong>, produits CO<sub>2</sub> et H<sub>2</sub>O.</li>
        <li><strong>Incomplète</strong> (manque de dioxygène) : flamme <strong>jaune</strong>, formation de <strong>carbone</strong> (suie, noir de fumée) et de <strong>monoxyde de carbone CO</strong>.</li>
      </ul>
      <p>Le <strong>monoxyde de carbone</strong> est un gaz <strong>incolore, inodore et très toxique</strong> : il prend la place du dioxygène dans le sang. Il faut aérer les pièces, faire vérifier les chaudières et installer un détecteur.</p>
      <h4>Combustions et environnement</h4>
      <p>La combustion des combustibles fossiles (pétrole, charbon, gaz) rejette du CO<sub>2</sub>, un <strong>gaz à effet de serre</strong> qui participe au réchauffement climatique.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Le comburant n'est pas le combustible : le dioxygène ne brûle pas, il permet de brûler.</li>
        <li>L'eau de chaux détecte le CO<sub>2</sub>, pas le dioxygène.</li>
      </ul>
      <h4>Ce qu'on attend en contrôle</h4>
      <p>Nommer les réactifs et les produits d'une combustion, écrire le bilan en mots puis l'équation, citer le test de chaque produit, expliquer le danger du monoxyde de carbone et dire comment éteindre un feu à l'aide du triangle du feu.</p>
    `},
    {id: "reactions", title: "Transformation chimique, atomes et équation de réaction", content: `
      <h4>Transformation physique ou chimique ?</h4>
      <ul>
        <li>Dans une <strong>transformation physique</strong> (changement d'état, dissolution), les molécules restent les mêmes.</li>
        <li>Dans une <strong>transformation chimique</strong>, des espèces disparaissent (les <strong>réactifs</strong>) et de nouvelles espèces apparaissent (les <strong>produits</strong>).</li>
      </ul>
      <p>Indices d'une transformation chimique : changement de couleur, dégagement de gaz, apparition d'un solide, variation de température.</p>
      <h4>Ce qui se passe à l'échelle des atomes</h4>
      <p>Au cours d'une transformation chimique, les molécules des réactifs se <strong>cassent</strong> et les atomes se <strong>réarrangent</strong> pour former les molécules des produits. Les atomes ne sont <strong>ni créés ni détruits</strong> : on retrouve les mêmes atomes, en même nombre, avant et après.</p>
      <h4>La conservation de la masse</h4>
      <p>Puisque les atomes sont conservés, <strong>la masse totale se conserve</strong> : la masse des réactifs qui ont réagi est égale à la masse des produits formés (loi de <strong>Lavoisier</strong> : « Rien ne se perd, rien ne se crée, tout se transforme »).</p>
      <p>Exemple : si 12 g de carbone brûlent avec 32 g de dioxygène, il se forme 12 + 32 = <strong>44 g</strong> de dioxyde de carbone.</p>
      <h4>Écrire une équation de réaction</h4>
      <ul>
        <li>On écrit le <strong>bilan en mots</strong> : réactifs → produits.</li>
        <li>On remplace les noms par les <strong>formules</strong>.</li>
        <li>On <strong>ajuste</strong> avec des nombres (coefficients) devant les formules pour qu'il y ait autant d'atomes de chaque sorte à gauche et à droite.</li>
      </ul>
      <p>Exemple : H<sub>2</sub> + O<sub>2</sub> → H<sub>2</sub>O n'est pas ajustée (2 O à gauche, 1 O à droite). Équation ajustée : <strong>2 H<sub>2</sub> + O<sub>2</sub> → 2 H<sub>2</sub>O</strong> (4 H et 2 O de chaque côté).</p>
      <p>Autre exemple : combustion du butane : 2 C<sub>4</sub>H<sub>10</sub> + 13 O<sub>2</sub> → 8 CO<sub>2</sub> + 10 H<sub>2</sub>O.</p>
      <h4>Méthode pour vérifier un ajustement</h4>
      <p>Compte chaque type d'atome : coefficient × indice. Dans 3 CO<sub>2</sub>, il y a 3 atomes C et 3 × 2 = 6 atomes O.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>On n'ajuste <strong>jamais</strong> en changeant les indices d'une formule (H<sub>2</sub>O ne devient pas H<sub>2</sub>O<sub>2</sub>, qui est une autre espèce).</li>
        <li>La masse se conserve, mais pas forcément le volume ni le nombre de molécules.</li>
        <li>Si un gaz s'échappe d'un récipient ouvert, la balance indique une masse plus faible : la masse n'a pas disparu, elle est partie dans l'air.</li>
      </ul>
    `},
    {id: "circuits", title: "Circuits électriques : intensité et tension", content: `
      <h4>Rappels sur les circuits</h4>
      <p>Un circuit électrique comporte un <strong>générateur</strong> (pile), des <strong>récepteurs</strong> (lampe, moteur, résistance), des fils et souvent un interrupteur. Le courant circule si la boucle est <strong>fermée</strong>. Par convention, il sort par la borne <strong>+</strong> du générateur.</p>
      <ul>
        <li><strong>Circuit en série</strong> : une seule boucle ; si une lampe grille, tout s'éteint.</li>
        <li><strong>Circuit en dérivation</strong> (parallèle) : plusieurs boucles ; chaque branche fonctionne indépendamment (c'est le cas dans une maison).</li>
      </ul>
      <h4>L'intensité du courant</h4>
      <p>L'<strong>intensité</strong> (notée <strong>I</strong>) mesure le débit du courant. Unité : l'<strong>ampère (A)</strong> ; 1 A = 1 000 mA. Elle se mesure avec un <strong>ampèremètre</strong> branché <strong>en série</strong> (le courant entre par la borne A ou mA et sort par COM).</p>
      <ul>
        <li><strong>Loi d'unicité</strong> : dans un circuit en série, l'intensité est la <strong>même partout</strong>.</li>
        <li><strong>Loi d'additivité</strong> (loi des nœuds) : en dérivation, l'intensité dans la branche principale est égale à la <strong>somme</strong> des intensités des branches dérivées : I = I<sub>1</sub> + I<sub>2</sub>.</li>
      </ul>
      <h4>La tension électrique</h4>
      <p>La <strong>tension</strong> (notée <strong>U</strong>) existe entre deux points d'un circuit. Unité : le <strong>volt (V)</strong>. Elle se mesure avec un <strong>voltmètre</strong> branché <strong>en dérivation</strong> (aux bornes du dipôle, borne V et borne COM).</p>
      <ul>
        <li><strong>En série</strong> : la tension aux bornes du générateur est égale à la <strong>somme</strong> des tensions aux bornes des récepteurs : U<sub>G</sub> = U<sub>1</sub> + U<sub>2</sub> (loi d'additivité).</li>
        <li><strong>En dérivation</strong> : la tension est la <strong>même</strong> aux bornes de toutes les branches (loi d'égalité).</li>
        <li>La tension aux bornes d'un fil ou d'un interrupteur fermé est nulle (0 V) ; aux bornes d'un interrupteur ouvert, elle est égale à celle du générateur.</li>
      </ul>
      <h4>Exemple</h4>
      <p>Une pile de 9 V alimente deux lampes en série. Si U<sub>1</sub> = 5,5 V, alors U<sub>2</sub> = 9 − 5,5 = <strong>3,5 V</strong>. Si deux lampes sont en dérivation avec I<sub>1</sub> = 0,2 A et I<sub>2</sub> = 0,3 A, la pile débite I = <strong>0,5 A</strong>.</p>
      <h4>Lecture d'un multimètre</h4>
      <p>On choisit d'abord le <strong>calibre le plus grand</strong>, puis on le diminue pour plus de précision, sans descendre sous la valeur mesurée. Une valeur négative signifie que les bornes sont inversées.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Ampèremètre en <strong>série</strong>, voltmètre en <strong>dérivation</strong> : ne les inverse pas.</li>
        <li>Tension et intensité ne suivent pas les mêmes lois : en série, I est la même mais les U s'additionnent ; en dérivation, c'est l'inverse.</li>
      </ul>
    `},
    {id: "ohm", title: "La résistance et la loi d'Ohm", content: `
      <h4>La résistance électrique</h4>
      <p>Une <strong>résistance</strong> (ou conducteur ohmique) est un dipôle qui s'oppose plus ou moins au passage du courant. Sa valeur se note <strong>R</strong> et s'exprime en <strong>ohms (Ω)</strong> ; 1 kΩ = 1 000 Ω. On la mesure avec un <strong>ohmmètre</strong> (multimètre en position Ω), le dipôle étant <strong>retiré du circuit</strong>.</p>
      <p>Dans un circuit en série, plus la résistance est grande, plus l'intensité du courant est <strong>faible</strong>. Une résistance placée en série avec une DEL la <strong>protège</strong> en limitant l'intensité.</p>
      <p>La valeur d'une résistance peut se lire grâce à des <strong>anneaux de couleur</strong> (code des couleurs).</p>
      <h4>La loi d'Ohm</h4>
      <p>On fait varier la tension U aux bornes d'une résistance et on mesure l'intensité I. Le graphique U en fonction de I est une <strong>droite qui passe par l'origine</strong> : U et I sont <strong>proportionnelles</strong>. Le coefficient de proportionnalité est la résistance R.</p>
      <p><strong>Loi d'Ohm : U = R × I</strong>, avec U en volts (V), R en ohms (Ω), I en ampères (A).</p>
      <p>On en déduit : <strong>R = U / I</strong> et <strong>I = U / R</strong>.</p>
      <h4>Exemples de calcul</h4>
      <ul>
        <li>R = 100 Ω, I = 0,05 A : U = 100 × 0,05 = <strong>5 V</strong>.</li>
        <li>U = 6 V, R = 200 Ω : I = 6 / 200 = <strong>0,03 A</strong>, soit 30 mA.</li>
        <li>U = 4,5 V, I = 15 mA = 0,015 A : R = 4,5 / 0,015 = <strong>300 Ω</strong>.</li>
      </ul>
      <h4>Exploiter un graphique</h4>
      <p>Pour trouver R à partir de la droite, on choisit un point de la droite, on lit U et I, puis on calcule R = U / I. Plus la droite est « pentue » (U en ordonnée), plus R est grande.</p>
      <h4>Effet Joule et sécurité</h4>
      <p>Un conducteur traversé par un courant <strong>chauffe</strong> : c'est l'<strong>effet Joule</strong>. Il est utile (radiateur, grille-pain, fusible) mais peut être dangereux : un <strong>court-circuit</strong> (les bornes du générateur reliées par un fil sans récepteur) fait passer un courant très intense qui peut provoquer un incendie. Le <strong>fusible</strong> fond et ouvre le circuit si l'intensité devient trop grande.</p>
      <p>Une lampe ne suit pas la loi d'Ohm : sa caractéristique n'est pas une droite. Ce n'est pas un conducteur ohmique.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Convertis toujours les mA en A (et les kΩ en Ω) avant d'appliquer la loi.</li>
        <li>La loi d'Ohm s'applique aux <strong>résistances</strong>, pas à tous les dipôles.</li>
      </ul>
    `},
    {id: "lumiere", title: "La lumière : propagation, couleurs et lentilles", content: `
      <h4>Sources et propagation</h4>
      <p>Une <strong>source primaire</strong> produit sa propre lumière (Soleil, lampe, flamme). Un <strong>objet diffusant</strong> (source secondaire) renvoie la lumière qu'il reçoit (Lune, table). Pour voir un objet, il faut que de la lumière venant de lui entre dans l'œil.</p>
      <p>Dans un milieu <strong>transparent et homogène</strong> (air, eau, vide), la lumière se propage <strong>en ligne droite</strong>. On la représente par un <strong>rayon lumineux</strong> : une droite fléchée dans le sens de propagation.</p>
      <h4>La vitesse de la lumière</h4>
      <p>Dans le vide (et presque dans l'air), la lumière se propage à environ <strong>300 000 km/s</strong>, soit 3 × 10<sup>8</sup> m/s. Elle met environ 8 minutes pour venir du Soleil. Elle peut se propager dans le vide, contrairement au son.</p>
      <p>L'<strong>année-lumière</strong> (a.l.) est une <strong>distance</strong> : celle parcourue par la lumière en un an, environ 9 500 milliards de km.</p>
      <h4>Lumière blanche et couleurs</h4>
      <p>La lumière blanche est un <strong>mélange</strong> de lumières colorées. Un <strong>prisme</strong> la décompose : on obtient un <strong>spectre continu</strong> (du rouge au violet, comme l'arc-en-ciel).</p>
      <ul>
        <li><strong>Synthèse additive</strong> (écrans) : les trois couleurs primaires sont <strong>rouge, vert, bleu</strong>. Rouge + vert = jaune ; rouge + bleu = magenta ; vert + bleu = cyan ; les trois ensemble = blanc.</li>
        <li>Un <strong>filtre</strong> coloré laisse passer sa propre couleur et absorbe les autres.</li>
        <li>Un objet éclairé en lumière blanche paraît de la couleur qu'il <strong>diffuse</strong> ; il absorbe les autres. Un objet blanc diffuse tout ; un objet noir absorbe tout.</li>
      </ul>
      <h4>Les lentilles</h4>
      <ul>
        <li>Une <strong>lentille convergente</strong> (à bords minces) fait converger les rayons. Les rayons parallèles à l'axe se croisent au <strong>foyer F</strong>. La distance entre le centre de la lentille et F est la <strong>distance focale</strong> f.</li>
        <li>Une <strong>lentille divergente</strong> (à bords épais) écarte les rayons.</li>
        <li>Une lentille convergente peut donner une <strong>image</strong> d'un objet sur un écran ; cette image est souvent <strong>renversée</strong>.</li>
      </ul>
      <p>L'<strong>œil</strong> fonctionne comme un appareil photo : le <strong>cristallin</strong> joue le rôle d'une lentille convergente et l'image se forme sur la <strong>rétine</strong>.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>L'année-lumière n'est pas une durée.</li>
        <li>On ne « voit » pas un rayon de lumière ; on voit les objets qui envoient de la lumière dans l'œil.</li>
        <li>Les couleurs primaires de la lumière (RVB) ne sont pas celles de la peinture.</li>
      </ul>
    `},
    {id: "vitesse", title: "Mouvement, vitesse et signaux (son et lumière)", content: `
      <h4>Décrire un mouvement</h4>
      <p>Un mouvement se décrit toujours par rapport à un <strong>référentiel</strong> (objet de référence). Un passager assis dans un train est <strong>immobile</strong> par rapport au train mais <strong>en mouvement</strong> par rapport au quai.</p>
      <ul>
        <li><strong>Trajectoire</strong> : ensemble des positions occupées. Elle peut être <strong>rectiligne</strong> (droite), <strong>circulaire</strong> ou <strong>curviligne</strong>.</li>
        <li>Mouvement <strong>uniforme</strong> : la vitesse reste constante. <strong>Accéléré</strong> : elle augmente. <strong>Ralenti</strong> : elle diminue.</li>
      </ul>
      <p>Sur une <strong>chronophotographie</strong> (positions à intervalles de temps égaux) : points régulièrement espacés = uniforme ; écarts qui augmentent = accéléré ; écarts qui diminuent = ralenti.</p>
      <h4>La vitesse moyenne</h4>
      <p><strong>v = d / t</strong> : v la vitesse, d la distance parcourue, t la durée. On en déduit d = v × t et t = d / v.</p>
      <ul>
        <li>Unité légale : le <strong>mètre par seconde (m/s)</strong>. Unité courante : le <strong>km/h</strong>.</li>
        <li>Conversion : <strong>1 m/s = 3,6 km/h</strong>. Pour passer de m/s en km/h, on multiplie par 3,6 ; de km/h en m/s, on divise par 3,6.</li>
      </ul>
      <p>Exemple : un cycliste parcourt 30 km en 1 h 30 min = 1,5 h : v = 30 / 1,5 = <strong>20 km/h</strong>, soit environ 5,6 m/s.</p>
      <h4>Le son, un signal qui se propage</h4>
      <p>Un son est produit par un objet qui <strong>vibre</strong>. Il a besoin d'un <strong>milieu matériel</strong> (air, eau, solide) pour se propager : il <strong>ne se propage pas dans le vide</strong>.</p>
      <ul>
        <li>Vitesse du son dans l'air : environ <strong>340 m/s</strong> ; dans l'eau : environ 1 500 m/s ; dans l'acier : environ 5 000 m/s.</li>
        <li>La <strong>fréquence</strong> (en hertz, Hz) indique le nombre de vibrations par seconde. L'oreille humaine perçoit de 20 Hz à 20 000 Hz. En dessous : <strong>infrasons</strong> ; au-dessus : <strong>ultrasons</strong>.</li>
        <li>Un son aigu a une fréquence élevée ; un son grave, une fréquence basse.</li>
        <li>Le niveau sonore se mesure en <strong>décibels (dB)</strong> avec un sonomètre. Au-delà de 85 dB, l'audition peut être abîmée.</li>
      </ul>
      <h4>Application : l'orage</h4>
      <p>On voit l'éclair presque instantanément, mais le tonnerre arrive plus tard. Si on compte 3 s entre les deux, l'orage est à environ d = 340 × 3 = <strong>1 020 m</strong>.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Convertis les durées en heures décimales : 1 h 30 = 1,5 h, pas 1,3 h.</li>
        <li>La lumière est environ un million de fois plus rapide que le son.</li>
      </ul>
    `}
  ],
  periods: [
    {"id":"p1","label":"Chapitre 1 : air et molécules","dates":"Sep–Oct","themeIds":["air","molecules"]},
    {"id":"p2","label":"Chapitre 2 : combustions et réactions","dates":"Nov–Déc","themeIds":["combustions","reactions"]},
    {"id":"p3","label":"Chapitre 3 : électricité","dates":"Jan–Mars","themeIds":["circuits","ohm"]},
    {"id":"p4","label":"Chapitre 4 : lumière","dates":"Mars–Avr","themeIds":["lumiere"]},
    {"id":"p5","label":"Chapitre 5 : mouvement et signaux","dates":"Mai–Juin","themeIds":["vitesse"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["air","molecules","combustions","reactions","circuits","ohm","lumiere","vitesse"]}
  ]
};
