// Sciences et technologie 6e : programme du cycle 3 modifié (arrêté publié au BO n° 25 du 22 juin 2023),
// applicable en 6e depuis la rentrée 2023. Ce cours suit les « connaissances et compétences attendues en fin de sixième »
// des quatre thèmes : matière, mouvement, énergie, information ; le vivant ; les objets techniques ; la Terre.
// Les acquis du cours moyen sont rappelés seulement quand ils servent à comprendre.
COURS["sciences-6e"] = {
  label: "Sciences et technologie 6e",
  shortLabel: "Sciences et techno",
  icon: "🔬",
  level: "6e",
  color: "sciences",
  cardClass: "sciences",
  themeClass: "sciences-theme",
  badgeClass: "badge-cm2-s",
  desc: "Matière, mouvement, énergie, vivant, objets techniques, planète Terre",
  themes: [
    {id: "etats-matiere", title: "Les changements d'état et la température", content: `
      <h4>Rappel : les trois états de la matière</h4>
      <ul>
        <li><strong>Solide</strong> : il a une <strong>forme propre</strong> et un <strong>volume propre</strong>. Le sable est un solide : chaque grain garde sa forme.</li>
        <li><strong>Liquide</strong> : il a un volume propre mais <strong>pas de forme propre</strong>. Il prend la forme du récipient et sa surface au repos est plane et horizontale.</li>
        <li><strong>Gaz</strong> : il n'a ni forme propre ni volume propre. Il <strong>occupe tout l'espace disponible</strong>.</li>
      </ul>
      <p><strong>Piège</strong> : la « fumée » blanche au-dessus d'une casserole n'est pas de la vapeur d'eau, qui est invisible. Ce sont de minuscules <strong>gouttelettes d'eau liquide</strong>, comme dans un nuage.</p>

      <h4>Les changements d'état</h4>
      <table>
        <tr><th>Passage</th><th>Nom</th><th>Exemple</th></tr>
        <tr><td>solide → liquide</td><td><strong>fusion</strong></td><td>le glaçon fond</td></tr>
        <tr><td>liquide → solide</td><td><strong>solidification</strong></td><td>l'eau gèle au congélateur</td></tr>
        <tr><td>liquide → gaz</td><td><strong>vaporisation</strong> (évaporation lente ou ébullition)</td><td>le linge sèche, l'eau bout</td></tr>
        <tr><td>gaz → liquide</td><td><strong>liquéfaction</strong> (ou condensation liquide)</td><td>la buée sur un miroir</td></tr>
      </table>
      <p>Un changement d'état est <strong>réversible</strong> : l'eau gelée peut fondre, puis geler à nouveau.</p>
      <p>Ne confonds pas <strong>fusion</strong> (un solide devient liquide quand il est assez chauffé) et <strong>dissolution</strong> (le sucre se mélange à l'eau et ne se voit plus).</p>

      <h4>Mesurer une température de changement d'état</h4>
      <p>La température se mesure avec un <strong>thermomètre</strong>, en <strong>degrés Celsius (°C)</strong>. Pour relever son évolution :</p>
      <ol>
        <li>on place le thermomètre <strong>dans</strong> le corps étudié, sans toucher le fond ni les parois ;</li>
        <li>on note la température à intervalles de temps réguliers, par exemple toutes les minutes ;</li>
        <li>on range les mesures dans un <strong>tableau</strong>, puis on trace un <strong>graphique</strong> : le temps en bas, la température sur le côté.</li>
      </ol>
      <p>Deux groupes n'obtiennent pas toujours exactement la même valeur. C'est normal : une mesure varie un peu. On recommence pour vérifier que le résultat est <strong>reproductible</strong>.</p>

      <h4>Lire un palier de température</h4>
      <p>On chauffe de la glace pilée. Exemple de mesures simplifiées :</p>
      <table>
        <tr><th>Temps (min)</th><td>0</td><td>2</td><td>4</td><td>6</td><td>8</td><td>10</td><td>12</td></tr>
        <tr><th>Température (°C)</th><td>-10</td><td>-5</td><td>0</td><td>0</td><td>0</td><td>5</td><td>10</td></tr>
        <tr><th>État</th><td>solide</td><td>solide</td><td colspan="3">solide + liquide</td><td>liquide</td><td>liquide</td></tr>
      </table>
      <div class="regle">Pendant le changement d'état d'un corps pur, la température reste constante. Sur le graphique, on voit une partie horizontale : un palier.</div>
      <ul>
        <li>Ici, le palier va de 4 à 8 minutes : la fusion dure <strong>4 minutes</strong>, à <strong>0 °C</strong>.</li>
        <li>Quand l'eau pure refroidit, elle se solidifie aussi à <strong>0 °C</strong> : il y a un palier à la même température.</li>
        <li>Au niveau de la mer, l'eau pure bout à <strong>100 °C</strong> : la température ne monte plus, même si on continue à chauffer.</li>
        <li>L'eau salée commence à geler <strong>en dessous de 0 °C</strong>, et sa température ne reste pas constante pendant qu'elle gèle : ce n'est pas un corps pur.</li>
      </ul>

      <h4>Masse et volume pendant un changement d'état</h4>
      <ul>
        <li><strong>La masse se conserve</strong> : 100 g de glace donnent 100 g d'eau liquide.</li>
        <li><strong>Le volume change</strong> : l'eau qui gèle prend plus de place. Une bouteille pleine oubliée au congélateur peut éclater.</li>
      </ul>
      <p><strong>En contrôle</strong> : nommer un changement d'état, tracer ou lire un graphique de température, trouver le palier, dire quel changement d'état il montre.</p>
    `},
    {id: "materiaux-proprietes", title: "Comparer et trier les matériaux", content: `
      <h4>Les grandes familles de matériaux</h4>
      <p>Un <strong>matériau</strong> est une matière utilisée pour fabriquer un objet. Certains sont disponibles dans la nature (bois, pierre, laine). D'autres sont fabriqués ou transformés par l'être humain (verre, acier, plastique).</p>
      <table>
        <tr><th>Famille</th><th>Exemples</th></tr>
        <tr><td>Métaux</td><td>fer, acier, aluminium, cuivre</td></tr>
        <tr><td>Matières plastiques</td><td>PET des bouteilles, polystyrène, PVC</td></tr>
        <tr><td>Verres et céramiques</td><td>verre, porcelaine, terre cuite</td></tr>
        <tr><td>Matériaux d'origine végétale ou animale</td><td>bois, papier, carton, coton, laine, cuir</td></tr>
      </table>

      <h4>Conduire ou non l'électricité</h4>
      <p>On place l'échantillon dans un circuit avec une pile et une lampe.</p>
      <ul>
        <li>La lampe s'allume : le matériau est un <strong>conducteur électrique</strong>. Tous les métaux en sont. Le graphite d'une mine de crayon aussi.</li>
        <li>La lampe reste éteinte : le matériau est un <strong>isolant électrique</strong>. Exemples : plastique, verre, bois sec, caoutchouc.</li>
      </ul>

      <h4>Conduire ou non la chaleur</h4>
      <p>On plonge dans l'eau chaude une cuillère en métal, une en bois et une en plastique. Après quelques minutes, seul le manche en métal est chaud.</p>
      <ul>
        <li>Un <strong>conducteur thermique</strong> laisse bien passer la chaleur : les métaux.</li>
        <li>Un <strong>isolant thermique</strong> la laisse mal passer : bois, plastique, laine, polystyrène, air immobile.</li>
      </ul>
      <div class="exemple">Une casserole a un fond en métal, pour chauffer les aliments, et un manche en bois ou en plastique, pour ne pas se brûler.</div>
      <p><strong>Piège</strong> : un pull ne produit pas de chaleur. Il ralentit la perte de chaleur de ton corps. Entouré de laine, un glaçon fond moins vite.</p>

      <h4>Être attiré ou non par un aimant</h4>
      <p>Un aimant attire le <strong>fer</strong> et la plupart des <strong>aciers</strong>. Il n'attire ni l'aluminium, ni le cuivre, ni le plastique, ni le verre.</p>
      <p><strong>Piège</strong> : tous les métaux ne sont pas attirés par un aimant.</p>

      <h4>Trier grâce aux propriétés</h4>
      <table>
        <tr><th>Matériau</th><th>Conduit l'électricité</th><th>Conduit bien la chaleur</th><th>Attiré par un aimant</th></tr>
        <tr><td>Fer, acier ordinaire</td><td>oui</td><td>oui</td><td><strong>oui</strong></td></tr>
        <tr><td>Aluminium</td><td>oui</td><td>oui</td><td>non</td></tr>
        <tr><td>Cuivre</td><td>oui</td><td>oui</td><td>non</td></tr>
        <tr><td>Verre</td><td>non</td><td>non</td><td>non</td></tr>
        <tr><td>Plastique</td><td>non</td><td>non</td><td>non</td></tr>
        <tr><td>Bois sec</td><td>non</td><td>non</td><td>non</td></tr>
      </table>
      <p>Dans un centre de tri, un gros aimant sépare les boîtes en acier du reste. Les déchets triés peuvent ensuite être <strong>recyclés</strong>.</p>

      <h4>Combien de temps un déchet reste-t-il dans la nature ?</h4>
      <p>Certains matériaux sont décomposés par des êtres vivants. D'autres restent très longtemps. Voici des <strong>ordres de grandeur</strong> souvent donnés :</p>
      <table>
        <tr><th>Déchet</th><th>Durée dans la nature</th></tr>
        <tr><td>Papier, carton</td><td>quelques mois</td></tr>
        <tr><td>Canette en métal</td><td>des dizaines à des centaines d'années</td></tr>
        <tr><td>Sac ou bouteille en plastique</td><td>des centaines d'années</td></tr>
        <tr><td>Bouteille en verre</td><td>des milliers d'années</td></tr>
      </table>
      <p>Les valeurs changent d'une source à l'autre. La durée dépend du matériau, de son épaisseur et du lieu (sol humide, mer, soleil). Quand tu cherches une valeur, compare plusieurs sources et note leur nom.</p>
      <p><strong>Conséquences</strong> : des animaux avalent des déchets ou restent coincés dedans. Le plastique se casse en morceaux minuscules, les <strong>microplastiques</strong>, qui se dispersent dans l'eau et les sols. Solutions : produire moins de déchets, réutiliser, trier, recycler.</p>
      <p><strong>En contrôle</strong> : proposer une expérience pour comparer deux matériaux, lire un tableau de propriétés, choisir un matériau et justifier.</p>
    `},
    {id: "masse-volume-melanges", title: "Masse, volume et mélanges", content: `
      <h4>Mesurer une masse et convertir</h4>
      <p>La <strong>masse</strong> se mesure avec une <strong>balance</strong>. L'unité de référence est le <strong>kilogramme (kg)</strong>. Pense à faire la <strong>tare</strong> : on remet la balance à zéro avec le récipient vide dessus.</p>
      <ul>
        <li><strong>1 kg = 1 000 g</strong> ; <strong>1 g = 1 000 mg</strong> ; <strong>1 t = 1 000 kg</strong>.</li>
        <li>Exemples : 2,5 kg = 2 500 g ; 350 g = 0,35 kg ; 0,4 g = 400 mg.</li>
      </ul>

      <h4>Mesurer un volume et convertir</h4>
      <p>Le <strong>volume</strong> est la place occupée. Pour un liquide, on utilise une <strong>éprouvette graduée</strong> posée à plat. On lit à hauteur du bas du <strong>ménisque</strong> (la surface courbée du liquide).</p>
      <ul>
        <li><strong>1 L = 1 000 mL = 100 cL</strong> ; <strong>1 L = 1 dm<sup>3</sup></strong> ; <strong>1 mL = 1 cm<sup>3</sup></strong> ; 1 m<sup>3</sup> = 1 000 L.</li>
        <li>Exemples : 0,75 L = 750 mL ; 33 cL = 330 mL ; 250 cm<sup>3</sup> = 250 mL.</li>
        <li>Volume d'un caillou : on le plonge dans l'eau. Volume du caillou = volume final moins volume initial. Exemple : 70 mL - 50 mL = 20 mL = 20 cm<sup>3</sup>.</li>
      </ul>

      <h4>Mesurer le volume d'un gaz</h4>
      <p>On utilise le <strong>déplacement d'eau</strong> :</p>
      <ol>
        <li>on remplit d'eau une éprouvette graduée, puis on la retourne dans une cuve pleine d'eau ;</li>
        <li>on fait arriver le gaz sous l'éprouvette par un tuyau ;</li>
        <li>le gaz monte et chasse l'eau : on lit le volume de gaz sur les graduations.</li>
      </ol>
      <div class="exemple">L'éprouvette était pleine d'eau. Le gaz occupe maintenant l'espace entre 0 et 60 mL : on a recueilli 60 mL de gaz.</div>

      <h4>Même volume, masses différentes</h4>
      <p>Des corps différents qui ont le <strong>même volume</strong> n'ont pas forcément la <strong>même masse</strong>.</p>
      <table>
        <tr><th>10 cm<sup>3</sup> de...</th><th>Masse environ</th></tr>
        <tr><td>huile</td><td>9 g</td></tr>
        <tr><td>eau</td><td>10 g</td></tr>
        <tr><td>aluminium</td><td>27 g</td></tr>
        <tr><td>fer</td><td>79 g</td></tr>
      </table>
      <p>C'est vrai aussi dans l'autre sens : pour une <strong>même masse</strong>, les volumes sont différents. 100 g d'aluminium occupent environ 37 cm<sup>3</sup>, mais 100 g de fer seulement 13 cm<sup>3</sup> environ.</p>

      <h4>Masse et volume sont proportionnels</h4>
      <div class="regle">Pour un même corps homogène, la masse est proportionnelle au volume : si le volume double, la masse double.</div>
      <table>
        <tr><th>Volume d'huile (mL)</th><td>100</td><td>200</td><td>300</td><td>500</td></tr>
        <tr><th>Masse (g)</th><td>92</td><td>184</td><td>276</td><td>460</td></tr>
      </table>
      <div class="exemple">Quelle est la masse de 250 mL de cette huile ? 100 mL ont une masse de 92 g. 250 mL, c'est 2,5 fois plus : 92 × 2,5 = 230 g.</div>
      <p><strong>Repère</strong> : 1 L d'eau a une masse de 1 kg environ.</p>

      <h4>Deux liquides qui ne se mélangent pas</h4>
      <ul>
        <li>Deux liquides <strong>miscibles</strong> se mélangent (eau et sirop).</li>
        <li>Deux liquides <strong>non miscibles</strong> forment deux couches (eau et huile).</li>
      </ul>
      <p>Quel liquide va au-dessus ? On compare la masse d'un <strong>même volume</strong> de chacun. 100 mL d'eau : 100 g. 100 mL d'huile : 92 g.</p>
      <div class="regle">Le liquide le plus léger pour un même volume se place au-dessus.</div>
      <p><strong>Piège</strong> : il faut comparer le même volume. Un litre d'huile est plus lourd qu'un verre d'eau, et pourtant l'huile flotte sur l'eau.</p>

      <h4>Séparer les constituants d'un mélange</h4>
      <ul>
        <li><strong>Décantation</strong> : on laisse reposer, les particules lourdes tombent au fond.</li>
        <li><strong>Filtration</strong> : un filtre retient les particules solides. Le liquide obtenu est le <strong>filtrat</strong>. Le filtre ne retient pas le sel dissous.</li>
        <li><strong>Évaporation</strong> : l'eau s'en va, le sel reste, comme dans les marais salants.</li>
        <li><strong>Ampoule à décanter</strong> : elle sépare deux liquides non miscibles. On attend que les deux couches se forment. On retire le bouchon, on ouvre le robinet, la couche du bas s'écoule. On ferme juste avant que l'autre couche passe.</li>
      </ul>
      <p>Les marais salants récupèrent le sel. Pour obtenir de l'<strong>eau douce</strong> à partir de l'eau de mer, il faut une usine de dessalement, qui consomme beaucoup d'énergie. L'eau potable est donc une ressource à préserver.</p>

      <h4>Dissolution et saturation</h4>
      <p>Le sel est <strong>soluble</strong> dans l'eau : il se dissout. On obtient un mélange <strong>homogène</strong>, où l'on ne distingue plus les constituants. Au contraire, l'eau et le sable forment un mélange <strong>hétérogène</strong>. La masse se conserve : 200 g d'eau + 10 g de sel = 210 g d'eau salée.</p>
      <p>Mais on ne peut pas dissoudre autant de sel que l'on veut. Quand le solide ajouté ne se dissout plus, la solution est <strong>saturée</strong>.</p>
      <ul>
        <li>À 20 °C, on peut dissoudre environ <strong>36 g de sel dans 100 mL d'eau</strong>, donc environ 360 g dans 1 L.</li>
        <li>Le sucre est beaucoup plus soluble : environ 200 g dans 100 mL d'eau à 20 °C.</li>
      </ul>
      <div class="exemple">On verse 50 g de sel dans 100 mL d'eau à 20 °C. Il s'en dissout environ 36 g. Il reste 50 - 36 = 14 g de sel au fond.</div>
      <p><strong>En contrôle</strong> : convertir, lire une éprouvette, compléter un tableau de proportionnalité, prévoir quel liquide est au-dessus, calculer la masse de solide non dissous.</p>
    `},
    {id: "air-transformations-chimiques", title: "L'air, les transformations chimiques et la sécurité", content: `
      <h4>L'air est un mélange de gaz</h4>
      <p>L'air a une masse : environ <strong>1,2 g par litre</strong>. Un ballon bien gonflé est un peu plus lourd que le même ballon dégonflé.</p>
      <table>
        <tr><th>Gaz de l'air sec</th><th>Part du volume</th></tr>
        <tr><td><strong>Diazote</strong></td><td>environ 78 %</td></tr>
        <tr><td><strong>Dioxygène</strong> (nécessaire à la respiration et aux combustions)</td><td>environ 21 %</td></tr>
        <tr><td><strong>Autres gaz</strong> : argon surtout, dioxyde de carbone (environ 0,04 %)...</td><td>environ 1 %</td></tr>
      </table>
      <p>L'air contient aussi de la <strong>vapeur d'eau</strong>, en quantité variable.</p>

      <h4>Les gaz à effet de serre</h4>
      <p>La Terre, chauffée par le Soleil, perd une partie de cette chaleur vers l'espace. Certains gaz de l'air en retiennent une partie. C'est l'<strong>effet de serre</strong>.</p>
      <ul>
        <li>Principaux gaz à effet de serre : <strong>vapeur d'eau</strong>, <strong>dioxyde de carbone (CO<sub>2</sub>)</strong>, <strong>méthane</strong>, protoxyde d'azote.</li>
        <li>L'effet de serre est <strong>naturel</strong> et utile : sans lui, la Terre serait glacée. Le problème vient des gaz ajoutés par les activités humaines.</li>
      </ul>
      <p><strong>Piège</strong> : le diazote et le dioxygène, les deux gaz les plus abondants, ne sont pas des gaz à effet de serre.</p>

      <h4>Reconnaître une transformation chimique</h4>
      <p>Lors de certains mélanges, des substances disparaissent et de <strong>nouvelles substances</strong> se forment. C'est une <strong>transformation chimique</strong>. Des indices peuvent la révéler :</p>
      <table>
        <tr><th>Mélange</th><th>Ce que l'on observe</th><th>Indice</th></tr>
        <tr><td>vinaigre + bicarbonate de sodium</td><td>des bulles : du dioxyde de carbone se forme</td><td>production d'un gaz</td></tr>
        <tr><td>jus de chou rouge + vinaigre</td><td>le jus violet devient rose</td><td>changement de couleur</td></tr>
        <tr><td>eau de chaux + dioxyde de carbone</td><td>l'eau de chaux se trouble</td><td>apparition d'un solide</td></tr>
      </table>
      <div class="regle">Changement d'état, dissolution : la substance reste la même. Transformation chimique : une nouvelle substance se forme.</div>
      <p><strong>Pièges</strong> : l'eau qui bout fait des bulles, mais c'est un changement d'état. Un sirop colore l'eau, mais c'est un simple mélange. Un indice ne suffit donc pas toujours : il faut se demander si une nouvelle substance est apparue.</p>

      <h4>Les produits ménagers : se protéger</h4>
      <ul>
        <li>Lire l'étiquette avant d'utiliser le produit et respecter la dose.</li>
        <li><strong>Ne jamais mélanger</strong> deux produits. L'eau de Javel mélangée à un produit acide (détartrant, vinaigre) dégage un gaz toxique, le dichlore.</li>
        <li>Garder le produit dans son emballage d'origine, hors de portée des jeunes enfants. Ne jamais le verser dans une bouteille de boisson.</li>
        <li>Porter des gants si l'étiquette le demande et aérer la pièce.</li>
        <li>En cas d'accident : prévenir un adulte et appeler le <strong>15</strong> ou le <strong>112</strong>.</li>
      </ul>

      <h4>Les produits ménagers et l'environnement</h4>
      <p>Un produit versé dans l'évier part avec les eaux usées. Certaines substances ne sont pas toutes retirées par les stations d'épuration et peuvent nuire aux êtres vivants des rivières. Il ne faut donc rien jeter dans la nature, utiliser la juste dose et apporter les restes de produits dangereux à la <strong>déchetterie</strong>.</p>

      <h4>Les pictogrammes de sécurité</h4>
      <p>Un pictogramme est un losange blanc bordé de rouge. On le voit au laboratoire et sur les produits de la maison. Le <strong>danger</strong> est ce que le produit peut provoquer. Le <strong>risque</strong> dépend aussi de la façon dont on l'utilise : avec des gants et des lunettes, le risque diminue.</p>
      <table>
        <tr><th>Dessin</th><th>Danger</th><th>Exemple de précaution</th></tr>
        <tr><td>flamme</td><td>inflammable : peut prendre feu</td><td>tenir loin d'une flamme</td></tr>
        <tr><td>flamme sur un cercle</td><td>comburant : aggrave un incendie</td><td>tenir loin des produits inflammables</td></tr>
        <tr><td>bombe qui éclate</td><td>explosif</td><td>éviter les chocs et la chaleur</td></tr>
        <tr><td>bouteille de gaz</td><td>gaz sous pression</td><td>ne pas chauffer</td></tr>
        <tr><td>produit qui attaque une main et une surface</td><td>corrosif : ronge la peau ou les métaux</td><td>porter des gants et des lunettes</td></tr>
        <tr><td>tête de mort</td><td>toxique : empoisonne, même à petite dose</td><td>ne pas avaler, toucher ni respirer</td></tr>
        <tr><td>point d'exclamation</td><td>nocif ou irritant</td><td>éviter le contact avec la peau et les yeux</td></tr>
        <tr><td>buste avec une étoile</td><td>dangers graves pour la santé à long terme</td><td>suivre toutes les consignes de l'étiquette</td></tr>
        <tr><td>arbre et poisson morts</td><td>dangereux pour l'environnement</td><td>ne pas jeter à l'évier</td></tr>
      </table>
      <p><strong>En contrôle</strong> : citer les deux gaz principaux de l'air et deux gaz à effet de serre, justifier qu'une transformation est chimique, associer un pictogramme à son danger.</p>
    `},
    {id: "mouvement", title: "Décrire un mouvement et calculer une vitesse", content: `
      <h4>Le mouvement dépend de l'observateur</h4>
      <p>Un objet est <strong>en mouvement</strong> si sa position change au cours du temps <strong>par rapport à</strong> un observateur. Sinon, il est <strong>immobile</strong> par rapport à lui.</p>
      <p>Exemple : un voyageur assis dans un train est <strong>immobile par rapport à son siège</strong> mais <strong>en mouvement par rapport au quai</strong>. Il faut toujours préciser le point de vue.</p>

      <h4>La trajectoire</h4>
      <p>La <strong>trajectoire</strong> est la ligne formée par toutes les positions d'un point de l'objet.</p>
      <ul>
        <li><strong>Rectiligne</strong> : une ligne droite (une cabine d'ascenseur par rapport à l'immeuble).</li>
        <li><strong>Circulaire</strong> : un cercle ou un arc de cercle (la valve d'une roue de vélo par rapport au cadre).</li>
        <li><strong>Curviligne</strong> : une courbe quelconque (un ballon lancé).</li>
      </ul>

      <h4>Calculer une vitesse</h4>
      <p>Quand la vitesse ne change pas pendant le déplacement, le mouvement est <strong>uniforme</strong>. On calcule alors :</p>
      <div class="regle">vitesse = distance parcourue ÷ durée du déplacement</div>
      <ul>
        <li>Distance en kilomètres et durée en heures : vitesse en <strong>km/h</strong>.</li>
        <li>Distance en mètres et durée en secondes : vitesse en <strong>m/s</strong>.</li>
      </ul>
      <div class="exemple">Un train roule à vitesse constante. Il parcourt 240 km en 2 h par rapport au sol. Vitesse : 240 ÷ 2 = 120 km/h. Il parcourt 120 km chaque heure.</div>
      <div class="exemple">Un robot avance régulièrement de 90 cm en 6 s. Vitesse : 90 ÷ 6 = 15 cm/s.</div>
      <p>La <strong>durée</strong> est le temps écoulé entre deux instants. Départ à 10 h 15 et arrivée à 10 h 45 : la durée est de 30 min.</p>

      <h4>Vitesse constante ou variable</h4>
      <ul>
        <li><strong>Vitesse constante</strong> : elle garde la même valeur. Exemple : un escalier mécanique en marche normale.</li>
        <li><strong>Vitesse variable</strong> : elle augmente (une voiture qui démarre, une balle qui tombe) ou elle diminue (un vélo qui freine).</li>
      </ul>
      <p>On peut photographier l'objet à intervalles de temps égaux. Des positions <strong>régulièrement espacées</strong> montrent une vitesse constante. Des positions de <strong>plus en plus espacées</strong> montrent une vitesse qui augmente. Des positions de <strong>plus en plus serrées</strong> montrent une vitesse qui diminue.</p>

      <h4>Convertir des distances et des durées</h4>
      <ul>
        <li>Distances : 1 km = 1 000 m ; 1 m = 100 cm. Exemple : 1,5 km = 1 500 m.</li>
        <li>Durées : 1 min = 60 s ; 1 h = 60 min = 3 600 s ; 1 jour = 24 h.</li>
        <li><strong>Piège</strong> : 1 h 30 min = 1,5 h, et non 1,3 h. 30 min est une demi-heure, donc 0,5 h.</li>
      </ul>
      <div class="exemple">Un cycliste parcourt 1,5 km en 5 min à vitesse constante. 1,5 km = 1 500 m et 5 min = 300 s. Vitesse : 1 500 ÷ 300 = 5 m/s.</div>

      <h4>Le mouvement des planètes autour du Soleil</h4>
      <p>Du point de vue du Soleil (point de vue <strong>héliocentrique</strong>), les planètes tournent autour de lui. C'est leur <strong>révolution</strong>. Plus une planète est loin du Soleil, plus sa révolution est longue.</p>
      <table>
        <tr><th>Planète</th><th>Durée d'une révolution</th></tr>
        <tr><td>Mercure</td><td>88 jours</td></tr>
        <tr><td>Vénus</td><td>225 jours</td></tr>
        <tr><td><strong>Terre</strong></td><td><strong>365 jours et 6 heures environ : une année</strong></td></tr>
        <tr><td>Mars</td><td>687 jours</td></tr>
        <tr><td>Jupiter</td><td>4 333 jours, soit près de 12 ans</td></tr>
      </table>
      <div class="exemple">Convertir la révolution de Jupiter en années : 4 333 ÷ 365 ≈ 11,9 ans. Convertir l'année terrestre en heures : 365 × 24 + 6 = 8 766 h.</div>
      <ul>
        <li><strong>Une année</strong> : la durée d'une <strong>révolution</strong> de la Terre autour du Soleil.</li>
        <li><strong>Un jour (24 h)</strong> : il est lié à la <strong>rotation</strong> de la Terre sur elle-même, autour de l'axe des pôles.</li>
      </ul>
      <p>Les 6 heures en trop font presque un jour tous les 4 ans : c'est pourquoi il existe des années <strong>bissextiles</strong> de 366 jours.</p>
      <p><strong>En contrôle</strong> : préciser « par rapport à », calculer une vitesse avec la bonne unité, convertir, ne pas confondre rotation et révolution.</p>
    `},
    {id: "energie-signaux", title: "L'énergie : formes, conversions et ressources", content: `
      <h4>Les formes d'énergie</h4>
      <p>L'<strong>énergie</strong> permet de mettre en mouvement, de chauffer, d'éclairer, de faire fonctionner un appareil. Elle existe sous plusieurs formes :</p>
      <table>
        <tr><th>Forme</th><th>Où la trouve-t-on ?</th></tr>
        <tr><td><strong>énergie de pesanteur</strong></td><td>un objet en hauteur : l'eau retenue par un barrage</td></tr>
        <tr><td><strong>énergie cinétique</strong></td><td>un objet en mouvement : le vent, un vélo qui roule</td></tr>
        <tr><td><strong>énergie chimique</strong></td><td>les aliments, le bois, l'essence, une pile</td></tr>
        <tr><td><strong>énergie thermique</strong></td><td>un corps chaud : un radiateur, l'eau d'une bouilloire</td></tr>
        <tr><td><strong>énergie nucléaire</strong></td><td>l'uranium d'une centrale, le cœur du Soleil</td></tr>
        <tr><td><strong>énergie électrique</strong></td><td>fournie à un appareil branché</td></tr>
        <tr><td><strong>énergie lumineuse</strong></td><td>transportée par la lumière du Soleil ou d'une lampe</td></tr>
      </table>
      <p>Les cinq premières peuvent être <strong>stockées</strong>. L'énergie électrique et l'énergie lumineuse correspondent à des <strong>transferts</strong> : elles passent d'un objet à un autre. Une batterie stocke donc de l'énergie chimique, pas de l'énergie électrique.</p>

      <h4>Convertir l'énergie</h4>
      <p>Un <strong>convertisseur</strong> reçoit une forme d'énergie et en fournit une autre.</p>
      <ul>
        <li>Une balle tombe : son énergie de pesanteur est convertie en énergie cinétique.</li>
        <li>Un moteur électrique convertit l'énergie électrique en énergie cinétique.</li>
        <li>Un panneau photovoltaïque convertit l'énergie lumineuse en énergie électrique.</li>
        <li>Une voiture à essence convertit l'énergie chimique de l'essence en énergie cinétique, et aussi en énergie thermique : le moteur chauffe.</li>
      </ul>

      <h4>Représenter une chaîne énergétique</h4>
      <p>On dessine les objets dans des cases. Sur chaque flèche, on écrit la forme d'énergie reçue ou fournie.</p>
      <div class="exemple">Ventilateur à pile : pile → (énergie électrique) → moteur → (énergie cinétique) → hélice. La pile convertit son énergie chimique en énergie électrique. Le moteur chauffe un peu : il fournit aussi de l'énergie thermique.</div>
      <div class="exemple">Barrage : l'eau en hauteur a de l'énergie de pesanteur. En descendant, elle prend de l'énergie cinétique. Elle fait tourner une turbine, reliée à un alternateur, qui fournit de l'énergie électrique.</div>
      <p>À réaliser en classe : un petit moulin à eau, un moteur alimenté par une pile, ou un moteur alimenté par une cellule photovoltaïque.</p>

      <h4>Ressources renouvelables ou non</h4>
      <p>Une ressource est <strong>renouvelable</strong> si elle se reconstitue assez vite à l'échelle d'une vie humaine. Sinon, elle est <strong>non renouvelable</strong>.</p>
      <ul>
        <li><strong>Renouvelables</strong> : Soleil, vent, eau en mouvement, chaleur de la Terre (géothermie), bois si l'on replante autant qu'on coupe.</li>
        <li><strong>Non renouvelables</strong> : pétrole, charbon et gaz naturel, formés en millions d'années (ressources <strong>fossiles</strong>), et uranium.</li>
        <li><strong>Cas du dihydrogène</strong> : ce gaz est surtout fabriqué. Il faut regarder comment : aujourd'hui, il vient le plus souvent du gaz naturel. On peut aussi l'obtenir à partir d'eau et d'électricité.</li>
      </ul>

      <h4>Conséquences sur l'environnement</h4>
      <table>
        <tr><th>Ressource</th><th>Utilisations</th><th>Conséquences</th></tr>
        <tr><td>Pétrole, charbon, gaz</td><td>transports, chauffage, électricité</td><td>leur combustion émet beaucoup de CO<sub>2</sub>, un gaz à effet de serre, et pollue l'air</td></tr>
        <tr><td>Uranium</td><td>électricité</td><td>très peu de CO<sub>2</sub>, mais des déchets radioactifs à surveiller très longtemps</td></tr>
        <tr><td>Soleil, vent</td><td>électricité, chauffage de l'eau</td><td>pas de CO<sub>2</sub> pendant le fonctionnement ; il faut fabriquer et recycler les appareils ; la production varie avec la météo</td></tr>
        <tr><td>Eau (barrages)</td><td>électricité</td><td>pas de combustion, mais la vallée est inondée et la rivière modifiée</td></tr>
        <tr><td>Bois</td><td>chauffage</td><td>émet du CO<sub>2</sub> et des fumées ; les arbres replantés reprennent du CO<sub>2</sub> en grandissant</td></tr>
      </table>
      <p>Aucune ressource n'est sans effet. La première solution est d'<strong>économiser l'énergie</strong> : isoler les bâtiments, prendre les transports en commun, éteindre les appareils.</p>
      <p><strong>Esprit critique</strong> : qui a écrit l'information ? à quelle date ? dans quel but ? Une autre source fiable dit-elle la même chose ?</p>
      <p><strong>En contrôle</strong> : nommer une forme d'énergie, dessiner une chaîne énergétique, classer des ressources et donner une conséquence pour l'environnement.</p>
    `},
    {id: "electricite-signaux", title: "Les circuits électriques et la transmission de l'information", content: `
      <h4>Le circuit à une boucle</h4>
      <ul>
        <li>Un circuit comporte un <strong>générateur</strong> (pile), un ou des <strong>récepteurs</strong> (lampe, moteur), des <strong>fils</strong> et souvent un <strong>interrupteur</strong>.</li>
        <li>Le courant circule seulement si le circuit est <strong>fermé</strong> : une boucle complète, sans coupure. Interrupteur ouvert = circuit ouvert = lampe éteinte.</li>
      </ul>

      <h4>Schématiser un circuit</h4>
      <p>Un schéma utilise des <strong>symboles normalisés</strong>, les mêmes pour tout le monde. Les fils se tracent à la règle et forment un rectangle. Une lampe se dessine par un cercle barré d'une croix, un moteur par un cercle avec la lettre M, une pile par deux traits de longueurs différentes.</p>

      <h4>Changer l'ordre des composants</h4>
      <p>Expérience : on monte en une boucle une pile, un interrupteur, une lampe et un moteur. Puis on échange la place de la lampe et du moteur. La lampe brille autant et le moteur tourne aussi vite.</p>
      <div class="regle">Dans un circuit à une boucle, on peut intervertir les composants : le fonctionnement ne change pas.</div>
      <p><strong>Piège</strong> : le courant ne « s'use » pas en traversant une lampe. Il est le même partout dans la boucle. Ce qui diminue, c'est la réserve d'énergie chimique de la pile.</p>

      <h4>Un circuit avec un convertisseur d'énergie</h4>
      <ul>
        <li><strong>Moteur</strong> : il convertit l'énergie électrique en énergie cinétique. Si l'on inverse les branchements de la pile, il tourne dans l'autre sens.</li>
        <li><strong>Cellule photovoltaïque</strong> : elle joue le rôle du générateur. Éclairée, elle fait tourner un petit moteur. Dans l'ombre, le moteur s'arrête.</li>
      </ul>

      <h4>Un circuit avec un capteur</h4>
      <p>Un <strong>capteur</strong> réagit à une grandeur de son environnement : la température, l'éclairement, le mouvement.</p>
      <table>
        <tr><th>Capteur</th><th>Il réagit à</th><th>Exemple</th></tr>
        <tr><td>capteur de température</td><td>la température</td><td>chauffage qui démarre quand il fait froid</td></tr>
        <tr><td>capteur d'éclairement</td><td>la lumière reçue</td><td>lampadaire qui s'allume le soir</td></tr>
        <tr><td>capteur de mouvement</td><td>le passage d'une personne</td><td>lumière d'un couloir, porte automatique</td></tr>
      </table>

      <h4>La sécurité électrique</h4>
      <ul>
        <li>Les expériences se font <strong>avec des piles</strong>, jamais avec les prises de la maison (230 V), dont le courant peut tuer.</li>
        <li>Ne jamais relier directement les deux bornes d'une pile par un fil : ce <strong>court-circuit</strong> fait chauffer la pile et les fils. Il y a un risque de brûlure ou d'incendie.</li>
        <li>Ne jamais toucher un appareil branché avec les mains mouillées, ni utiliser un fil abîmé.</li>
        <li>Ne rien introduire dans une prise et ne pas surcharger une multiprise.</li>
        <li>En cas d'accident : ne pas toucher la personne, faire couper le courant par un adulte et appeler le <strong>15</strong>, le <strong>18</strong> ou le <strong>112</strong>.</li>
      </ul>

      <h4>Les signaux et l'information</h4>
      <p>Un <strong>signal</strong> transporte une <strong>information</strong> d'un <strong>émetteur</strong> vers un <strong>récepteur</strong>.</p>
      <table>
        <tr><th>Signal</th><th>Applications</th></tr>
        <tr><td><strong>lumineux</strong></td><td>feu de signalisation, phare en mer, voyant de charge, fibre optique des câbles sous-marins</td></tr>
        <tr><td><strong>sonore</strong></td><td>sonnerie du collège, alarme incendie, bip d'un radar de recul</td></tr>
        <tr><td><strong>électrique</strong></td><td>signal envoyé par un capteur, câble entre un ordinateur et une imprimante</td></tr>
        <tr><td><strong>radio</strong></td><td>Wi-Fi, téléphone portable, radio</td></tr>
      </table>
      <p>Il faut connaître le <strong>code</strong> pour comprendre : un feu rouge veut dire « arrête-toi » parce que tout le monde a appris cette règle.</p>
      <p>Une information peut changer de signal en route. Quand tu parles au téléphone, le microphone transforme le signal sonore en signal électrique. Le haut-parleur de l'autre téléphone fait l'inverse.</p>
      <p><strong>En contrôle</strong> : schématiser un circuit, expliquer pourquoi l'ordre ne change rien, citer le rôle d'un capteur, trouver l'émetteur, le signal et l'information.</p>
    `},
    {id: "classification-cellule", title: "La cellule et la classification du vivant", content: `
      <h4>La cellule, unité du vivant</h4>
      <p>Tous les êtres vivants sont constitués d'une ou de plusieurs <strong>cellules</strong>. La cellule est leur <strong>unité de structure</strong> commune. Presque toutes sont trop petites pour être vues à l'œil nu : il faut un <strong>microscope</strong>.</p>
      <ul>
        <li><strong>Unicellulaire</strong> : formé d'une seule cellule (bactérie, levure, paramécie).</li>
        <li><strong>Pluricellulaire</strong> : formé de nombreuses cellules (chêne, chat, être humain).</li>
      </ul>
      <p>Une cellule animale comporte une <strong>membrane</strong> (enveloppe), du <strong>cytoplasme</strong> (contenu) et en général un <strong>noyau</strong>. Une cellule végétale a en plus une <strong>paroi</strong> rigide et souvent des <strong>chloroplastes</strong> verts, qui contiennent la chlorophylle.</p>
      <p>Les bactéries sont bien plus petites que nos cellules et elles n'ont <strong>pas de noyau</strong>.</p>

      <h4>Observer et dessiner au microscope</h4>
      <ol>
        <li><strong>Préparer</strong> : déposer un fragment très fin (peau d'oignon, feuille de mousse, goutte d'eau de mare) dans une goutte d'eau sur une <strong>lame</strong>, puis le recouvrir d'une <strong>lamelle</strong>. Un colorant peut rendre le noyau plus visible.</li>
        <li><strong>Observer</strong> : commencer par le plus faible grossissement, puis augmenter.</li>
        <li><strong>Calculer</strong> : grossissement total = grossissement de l'oculaire × grossissement de l'objectif. Exemple : 10 × 40 = 400.</li>
        <li><strong>Dessiner</strong> : au crayon, ce que l'on voit vraiment, avec un titre, des légendes et le grossissement.</li>
      </ol>

      <h4>À chaque classification son objectif</h4>
      <p>On peut ranger les êtres vivants de plusieurs façons. Tout dépend de ce que l'on cherche.</p>
      <table>
        <tr><th>Classification</th><th>Exemples de groupes</th><th>Objectif</th></tr>
        <tr><td><strong>utilitaire</strong></td><td>champignons comestibles ou toxiques ; légumes ou fruits de la cuisine</td><td>utiliser, se nourrir, éviter un danger</td></tr>
        <tr><td><strong>écologique</strong></td><td>espèces de la mare ou de la forêt ; producteurs, consommateurs, décomposeurs</td><td>comprendre la vie dans un milieu</td></tr>
        <tr><td><strong>phylogénétique</strong> (scientifique)</td><td>vertébrés, mammifères, insectes</td><td>montrer les liens de parenté</td></tr>
      </table>
      <div class="exemple">La baleine et la truite sont ensemble dans un classement écologique : elles vivent dans l'eau. Dans la classification scientifique, la baleine est plus proche du chat : tous deux sont des mammifères.</div>

      <h4>Classer pour montrer la parenté</h4>
      <p>La classification scientifique utilise les <strong>attributs que les êtres vivants possèdent</strong>. On ne se sert pas de ce qu'ils n'ont pas, ni de leur milieu, ni de leur alimentation.</p>
      <ul>
        <li>Exemples d'attributs : squelette interne, <strong>4 membres</strong>, <strong>poils</strong>, <strong>plumes</strong>, <strong>6 pattes articulées</strong> (insectes), <strong>8 pattes articulées</strong> (araignées).</li>
        <li>On forme des <strong>groupes emboîtés</strong>. Le chat a des poils : il est dans les mammifères, qui sont dans les animaux à 4 membres, qui sont dans les vertébrés.</li>
        <li>Plus deux espèces partagent d'attributs, plus elles sont <strong>proches parentes</strong>.</li>
        <li>Les scientifiques s'appuient sur de grandes <strong>bases de données numériques</strong>, qui rassemblent les attributs de très nombreuses espèces.</li>
      </ul>
      <p><strong>Pièges</strong> : « vole » n'est pas un bon critère. La chauve-souris a des poils et allaite ses petits : c'est un mammifère, pas un oiseau. On ne fait pas non plus de groupe des « invertébrés », car on ne classe pas sur une absence.</p>

      <h4>Lire un arbre de parenté</h4>
      <p>Un <strong>arbre de parenté</strong> montre les mêmes informations que les groupes emboîtés.</p>
      <ul>
        <li>Au bout des branches : les espèces étudiées.</li>
        <li>À chaque embranchement (<strong>nœud</strong>) : un <strong>ancêtre commun</strong> des espèces placées après lui.</li>
        <li>Sur les branches : l'attribut apparu chez l'ancêtre et transmis à ses descendants.</li>
      </ul>
      <div class="regle">Deux espèces sont d'autant plus proches que leur dernier ancêtre commun est récent.</div>
      <div class="exemple">Le chat et la chauve-souris ont un ancêtre commun qui avait des poils. La grenouille ne descend pas de cet ancêtre. Le chat est donc plus proche de la chauve-souris que de la grenouille.</div>
      <p><strong>Piège</strong> : l'arbre ne dit pas que le chat descend de la grenouille. Il dit qu'ils ont un ancêtre commun.</p>
      <p><strong>En contrôle</strong> : légender une cellule, calculer un grossissement, reconnaître le type de classification, compléter des groupes emboîtés, lire un arbre.</p>
    `},
    {id: "biodiversite-passee", title: "La biodiversité actuelle et passée", content: `
      <h4>La diversité au sein d'une espèce</h4>
      <p>La <strong>biodiversité</strong> est la diversité des êtres vivants : celle des milieux, celle des espèces et celle des individus d'une même espèce. Cette dernière s'appelle la <strong>diversité intraspécifique</strong>.</p>
      <div class="exemple">L'escargot des haies a une coquille jaune, rose ou brune, avec 0 à 5 bandes sombres. Tous ces escargots appartiennent à la même espèce.</div>
      <ul>
        <li>Une <strong>espèce</strong> regroupe des êtres vivants qui se ressemblent et qui peuvent se reproduire entre eux en ayant des descendants <strong>fertiles</strong>.</li>
        <li>La ressemblance ne suffit pas. Le mâle et la femelle du canard colvert ont des plumages très différents, et pourtant c'est la même espèce.</li>
        <li>Les chiens ont des tailles et des pelages très variés : ils forment une seule espèce.</li>
        <li>Le cheval et l'âne se ressemblent, mais leur petit, le mulet, est presque toujours stérile : ce sont deux espèces.</li>
      </ul>
      <p>Il faut donc choisir avec soin les attributs utilisés : la couleur ou la taille varient souvent d'un individu à l'autre.</p>

      <h4>Utiliser une clé de détermination</h4>
      <p>Une <strong>clé de détermination</strong> est une suite de questions. Chaque réponse conduit à la question suivante, jusqu'au <strong>nom</strong> de l'être vivant. Elle sert pour une espèce actuelle ou pour un fossile.</p>
      <div class="exemple">Un petit animal du sol n'a pas de pattes. A-t-il une coquille ? Oui : c'est un escargot. Non, et son corps est formé d'anneaux : c'est un ver de terre. Un animal qui a 14 pattes est un cloporte.</div>
      <p><strong>Piège</strong> : une clé sert à <strong>nommer</strong>. Elle ne montre pas les liens de parenté.</p>

      <h4>Les fossiles racontent le passé</h4>
      <p>Un <strong>fossile</strong> est le reste ou la trace d'un être vivant ancien, conservé dans une roche : coquille, os, dent, empreinte de feuille ou de pas.</p>
      <p>Avec les fossiles et les roches d'un lieu, on reconstitue un <strong>paléoenvironnement</strong> : le milieu de vie qui existait là autrefois.</p>
      <div class="exemple">Dans des calcaires de la région parisienne vieux d'environ 45 millions d'années, on trouve des coquillages marins et des dents de requins. À cette époque, une mer chaude et peu profonde recouvrait la région.</div>
      <table>
        <tr><th>Région parisienne</th><th>Il y a 45 millions d'années</th><th>Aujourd'hui</th></tr>
        <tr><td>Milieu</td><td>mer chaude peu profonde</td><td>terre ferme, climat tempéré</td></tr>
        <tr><td>Êtres vivants</td><td>coquillages marins, requins</td><td>chênes, renards, mésanges</td></tr>
      </table>
      <div class="regle">La biodiversité change au cours du temps : des espèces apparaissent, d'autres disparaissent.</div>

      <h4>L'échelle des temps</h4>
      <p>L'histoire de la Terre se compte en millions et en milliards d'années. Celle de l'être humain est toute petite à côté.</p>
      <table>
        <tr><th>Événement</th><th>Date approximative</th></tr>
        <tr><td>Formation de la Terre</td><td>il y a 4,6 milliards d'années</td></tr>
        <tr><td>Plus anciennes traces de vie bien établies</td><td>il y a environ 3,5 milliards d'années</td></tr>
        <tr><td>Premiers dinosaures</td><td>il y a environ 230 millions d'années</td></tr>
        <tr><td>Disparition des dinosaures, sauf les oiseaux</td><td>il y a 66 millions d'années</td></tr>
        <tr><td>Premiers <em>Homo sapiens</em> connus</td><td>il y a environ 300 000 ans</td></tr>
      </table>
      <p><strong>Piège</strong> : les êtres humains n'ont jamais vécu avec les grands dinosaures. Plus de 60 millions d'années les séparent.</p>

      <h4>Les grandes crises biologiques</h4>
      <p>Une <strong>crise biologique</strong> est une période où de très nombreuses espèces disparaissent, dans le monde entier, en un temps court à l'échelle de la Terre. Les scientifiques en reconnaissent cinq grandes depuis 500 millions d'années.</p>
      <ul>
        <li><strong>Il y a environ 252 millions d'années</strong> : la plus grave. La très grande majorité des espèces marines disparaît.</li>
        <li><strong>Il y a 66 millions d'années</strong> : environ trois quarts des espèces disparaissent, dont les ammonites et les dinosaures, sauf les oiseaux. Un énorme astéroïde a frappé la Terre à cette époque. Il y avait aussi de très grandes éruptions volcaniques.</li>
      </ul>
      <p>Comment le sait-on ? Certains fossiles sont abondants dans une couche de roche et absents de toutes les couches plus récentes.</p>
      <p>Après une crise, les groupes survivants se diversifient. Les mammifères se sont beaucoup diversifiés après la disparition des grands dinosaures.</p>
      <p><strong>En contrôle</strong> : expliquer la diversité dans une espèce, suivre une clé, comparer un milieu ancien et actuel, placer une crise sur une échelle des temps.</p>
    `},
    {id: "nutrition", title: "Les végétaux, les chaînes alimentaires et le sol", content: `
      <h4>Les besoins des végétaux verts</h4>
      <p>Pour grandir, une plante verte a besoin de :</p>
      <ul>
        <li><strong>eau</strong> et <strong>sels minéraux</strong>, puisés dans le sol par les <strong>racines</strong> ;</li>
        <li><strong>dioxyde de carbone</strong> (CO<sub>2</sub>), un gaz de l'air, qui entre par les feuilles ;</li>
        <li><strong>lumière</strong>, captée par la chlorophylle des feuilles.</li>
      </ul>
      <p>À la lumière, la plante fabrique sa propre <strong>matière organique</strong> et rejette du <strong>dioxygène</strong>.</p>

      <h4>Prouver les besoins par l'expérience</h4>
      <p>Pour tester un besoin, on compare deux plantes : un <strong>témoin</strong> qui reçoit tout, et une plante à qui il manque <strong>un seul</strong> élément.</p>
      <table>
        <tr><th>Plante</th><th>Lumière</th><th>Eau</th><th>Sels minéraux</th><th>CO<sub>2</sub></th><th>Résultat</th></tr>
        <tr><td>Témoin</td><td>oui</td><td>oui</td><td>oui</td><td>oui</td><td>grandit bien</td></tr>
        <tr><td>A</td><td><strong>non</strong></td><td>oui</td><td>oui</td><td>oui</td><td>jaunit, ne produit plus de matière</td></tr>
        <tr><td>B</td><td>oui</td><td><strong>non</strong></td><td>oui</td><td>oui</td><td>se fane</td></tr>
        <tr><td>C</td><td>oui</td><td>oui</td><td><strong>non</strong></td><td>oui</td><td>grandit peu</td></tr>
        <tr><td>D</td><td>oui</td><td>oui</td><td>oui</td><td><strong>non</strong></td><td>ne produit plus de matière</td></tr>
      </table>
      <div class="regle">On ne change qu'un seul facteur à la fois. Sinon, on ne sait pas lequel a agi.</div>

      <h4>Les végétaux, producteurs primaires</h4>
      <ul>
        <li><strong>Matière minérale</strong> : eau, sels minéraux, CO<sub>2</sub>, roches.</li>
        <li><strong>Matière organique</strong> : celle qui constitue les êtres vivants ou qui vient d'eux (feuilles, bois, viande, sucre).</li>
      </ul>
      <p>Les végétaux verts fabriquent leur matière organique à partir de matière minérale et de lumière. C'est la <strong>production primaire</strong>. On les appelle des <strong>producteurs primaires</strong>.</p>
      <p>Les animaux ne savent pas le faire. Ils doivent manger d'autres êtres vivants : ce sont des <strong>consommateurs</strong>.</p>
      <p><strong>Piège</strong> : la plante ne « mange » pas la terre. Le sol lui fournit surtout de l'eau et des sels minéraux.</p>

      <h4>Les chaînes et réseaux alimentaires</h4>
      <p>Dans une <strong>chaîne alimentaire</strong>, la flèche se lit « <strong>est mangé par</strong> ».</p>
      <div class="exemple">herbe → criquet → grenouille → héron</div>
      <ul>
        <li>Le premier maillon est un producteur primaire : sans végétaux, pas de nourriture pour les herbivores, donc pas de nourriture pour les carnivores.</li>
        <li>Plusieurs chaînes reliées forment un <strong>réseau alimentaire</strong> (ou réseau trophique).</li>
        <li>Si une espèce disparaît, d'autres espèces du réseau sont touchées.</li>
      </ul>

      <h4>Que deviennent les feuilles mortes ?</h4>
      <p>Chaque automne, des feuilles tombent dans la forêt. Pourtant elles ne s'entassent pas d'année en année : elles sont <strong>décomposées</strong>.</p>
      <ol>
        <li>Les petits animaux du sol (vers de terre, cloportes, mille-pattes) mangent les feuilles et les réduisent en morceaux.</li>
        <li>Les <strong>microorganismes</strong>, bactéries et champignons microscopiques, transforment la matière organique restante.</li>
        <li>Il se forme de la <strong>matière minérale</strong> : sels minéraux, eau et CO<sub>2</sub>.</li>
      </ol>
      <div class="exemple">Expérience : on place les mêmes morceaux de feuilles sur un sol vivant et sur un sol chauffé pour tuer les êtres vivants. Après plusieurs semaines, les feuilles sont abîmées sur le premier et presque intactes sur le second. Ce sont donc les êtres vivants du sol qui décomposent.</div>

      <h4>Le cycle de la matière</h4>
      <p>Les sels minéraux libérés sont de nouveau absorbés par les racines. Le CO<sub>2</sub> est de nouveau utilisé par les feuilles. La matière passe ainsi du minéral à l'organique, puis de l'organique au minéral. Les <strong>décomposeurs</strong> ont un rôle clé : sans eux, les restes s'accumuleraient et les plantes manqueraient de sels minéraux.</p>
      <p>Le compost du jardin fonctionne de la même façon.</p>
      <p><strong>En contrôle</strong> : proposer une expérience avec un témoin, justifier la place des végétaux au début de la chaîne, orienter les flèches, expliquer le rôle des microorganismes du sol.</p>
    `},
    {id: "alimentation-humaine", title: "L'alimentation humaine et les microorganismes", content: `
      <h4>Des aliments pour rester en bonne santé</h4>
      <p>Les aliments apportent de la matière et de l'énergie.</p>
      <table>
        <tr><th>Constituants</th><th>Rôle principal</th><th>Aliments riches</th></tr>
        <tr><td><strong>glucides</strong> (sucres, amidon)</td><td>énergie</td><td>pain, pâtes, riz, fruits</td></tr>
        <tr><td><strong>lipides</strong> (graisses)</td><td>réserve d'énergie</td><td>huile, beurre, noix</td></tr>
        <tr><td><strong>protéines</strong></td><td>construire et réparer le corps</td><td>viande, poisson, œufs, lentilles</td></tr>
        <tr><td><strong>vitamines, minéraux, fibres, eau</strong></td><td>bon fonctionnement du corps</td><td>fruits, légumes, eau ; laitages pour le calcium</td></tr>
      </table>
      <p>Les <strong>besoins</strong> varient avec l'âge, la croissance et l'activité physique. Il faut que les <strong>apports</strong> correspondent aux besoins. Des apports trop élevés pendant longtemps augmentent le risque de maladies. Des apports trop faibles gênent la croissance.</p>
      <div class="exemple">Lire une étiquette : un soda contient 10,6 g de sucres pour 100 mL. Une canette de 330 mL en contient 3,3 fois plus : 10,6 × 3,3 ≈ 35 g, soit environ 6 morceaux de sucre de 6 g.</div>
      <p><strong>Comportements favorables à la santé</strong> : manger varié, au moins 5 portions de fruits et légumes par jour, boire de l'eau, limiter les produits trop gras, trop salés ou trop sucrés, bouger chaque jour, bien dormir.</p>

      <h4>Des aliments différents selon les cultures</h4>
      <p>L'alimentation dépend de ce que l'on peut cultiver ou élever, mais aussi de l'histoire, des traditions, des religions et des goûts.</p>
      <ul>
        <li>Le <strong>riz</strong> est à la base de nombreux repas en Asie, le <strong>maïs</strong> au Mexique (tortillas), le <strong>blé</strong> en Europe et au Maghreb (pain, semoule).</li>
        <li>On peut trouver des protéines dans la viande et le poisson, mais aussi dans le soja, les lentilles ou les pois chiches.</li>
      </ul>
      <p>Un même aliment peut être produit de plusieurs façons : en plein champ ou sous serre chauffée, en élevage en plein air ou en bâtiment, avec ou sans pesticides de synthèse. Le <strong>mode de production</strong> change le prix, le goût et les effets sur l'environnement.</p>
      <div class="exemple">Une tomate cultivée en plein champ en été demande beaucoup moins d'énergie qu'une tomate cultivée en hiver sous une serre chauffée.</div>

      <h4>Des microorganismes utiles : la fermentation</h4>
      <p>Les <strong>microorganismes</strong> sont des êtres vivants microscopiques : bactéries, levures, moisissures. Certains transforment des aliments en agissant sur leurs sucres. C'est une <strong>fermentation</strong>.</p>
      <ul>
        <li>Les <strong>bactéries lactiques</strong> transforment le lait en <strong>yaourt</strong> : elles produisent de l'acide lactique, et le lait devient acide et épais.</li>
        <li>Les <strong>levures</strong> font lever la pâte à <strong>pain</strong> : elles produisent du dioxyde de carbone, dont les bulles gonflent la pâte.</li>
      </ul>

      <h4>Trouver les paramètres qui influencent la fermentation</h4>
      <p>On prépare plusieurs pots de lait et on change un seul paramètre à la fois. On les compare après quelques heures.</p>
      <table>
        <tr><th>Pot</th><th>Ferments</th><th>Température</th><th>Résultat</th></tr>
        <tr><td>1</td><td>oui</td><td>43 °C</td><td>yaourt ferme</td></tr>
        <tr><td>2</td><td><strong>non</strong></td><td>43 °C</td><td>le lait reste liquide</td></tr>
        <tr><td>3</td><td>oui</td><td><strong>4 °C</strong></td><td>le lait reste liquide : les bactéries sont presque inactives</td></tr>
        <tr><td>4</td><td>oui, mais chauffés à <strong>90 °C</strong> avant</td><td>43 °C</td><td>le lait reste liquide : les bactéries sont mortes</td></tr>
      </table>
      <p>Paramètres d'influence : la <strong>présence</strong> de bactéries vivantes, la <strong>température</strong> (environ 37 à 45 °C pour le yaourt) et la <strong>durée</strong>.</p>
      <p>Un <strong>capteur</strong> relié à un ordinateur suit la transformation. Un capteur de <strong>pH</strong> mesure l'acidité : plus le pH est bas, plus le produit est acide. Exemple de mesures simplifiées :</p>
      <table>
        <tr><th>Durée (h)</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td></tr>
        <tr><th>pH</th><td>6,6</td><td>6,3</td><td>5,7</td><td>5,0</td><td>4,6</td></tr>
      </table>
      <p>Le pH baisse : le lait devient de plus en plus acide, donc les bactéries sont actives.</p>

      <h4>Conserver les aliments</h4>
      <p>D'autres microorganismes abîment les aliments ou rendent malade. Pour limiter ce risque, on les <strong>détruit</strong> ou on <strong>ralentit</strong> leur multiplication.</p>
      <table>
        <tr><th>Procédé</th><th>Exemple</th><th>Effet sur les microorganismes</th></tr>
        <tr><td><strong>Réfrigération</strong> (environ 4 °C)</td><td>viande, laitages</td><td>multiplication ralentie</td></tr>
        <tr><td><strong>Congélation</strong> (-18 °C)</td><td>légumes surgelés</td><td>multiplication bloquée, mais ils ne sont pas tous tués</td></tr>
        <tr><td><strong>Pasteurisation</strong> (moins de 100 °C)</td><td>lait frais</td><td>beaucoup sont détruits ; à garder au froid</td></tr>
        <tr><td><strong>Stérilisation</strong> (plus de 100 °C)</td><td>boîtes de conserve</td><td>détruits ; longue conservation tant que la boîte est fermée</td></tr>
        <tr><td><strong>Salaison</strong></td><td>jambon cru, morue</td><td>le sel les prive d'eau</td></tr>
        <tr><td><strong>Séchage</strong></td><td>fruits secs, pâtes</td><td>ils manquent d'eau</td></tr>
      </table>
      <ul>
        <li>Respecter la <strong>date limite de consommation</strong> (DLC) et la <strong>chaîne du froid</strong>.</li>
        <li>Ne pas recongeler un aliment décongelé. Se laver les mains avant de cuisiner.</li>
      </ul>
      <p><strong>Pièges</strong> : tous les microorganismes ne sont pas dangereux ; le congélateur ne stérilise pas.</p>
      <p><strong>En contrôle</strong> : lire une étiquette, trouver le paramètre testé dans une expérience, relier un procédé de conservation à son effet.</p>
    `},
    {id: "developpement-reproduction", title: "De la fleur au fruit : la pollinisation", content: `
      <h4>Rappel : le cycle de vie</h4>
      <p>Un être vivant naît, grandit, se reproduit, vieillit et meurt. Pour une plante à fleurs : <strong>graine → plantule → plante fleurie → fruit contenant des graines</strong>. Les nouvelles graines peuvent germer à leur tour : c'est un <strong>cycle de vie</strong>.</p>

      <h4>Les organes reproducteurs de la fleur</h4>
      <ul>
        <li>Les <strong>étamines</strong> sont les organes mâles : elles produisent les grains de <strong>pollen</strong>.</li>
        <li>Le <strong>pistil</strong> est l'organe femelle : il contient un ou plusieurs <strong>ovules</strong>.</li>
        <li>Les <strong>pétales</strong> colorés et le <strong>nectar</strong> sucré attirent des insectes.</li>
      </ul>

      <h4>La pollinisation, puis le fruit</h4>
      <ol>
        <li><strong>Pollinisation</strong> : le pollen est transporté des étamines jusqu'au pistil d'une fleur de la même espèce. Le transport se fait par les animaux, surtout des insectes, ou par le vent.</li>
        <li><strong>Fécondation</strong> : le contenu d'un grain de pollen s'unit à un ovule.</li>
        <li><strong>Transformation</strong> : les pétales fanent. Le pistil devient le <strong>fruit</strong>. Chaque ovule fécondé devient une <strong>graine</strong>.</li>
      </ol>
      <div class="regle">Pistil → fruit. Ovule fécondé → graine.</div>
      <p><strong>Piège</strong> : pour un scientifique, la tomate, la courgette et la gousse de haricot sont des fruits, car elles contiennent des graines.</p>

      <h4>Prouver le rôle de la pollinisation</h4>
      <p>On compare des fleurs de cerisier d'un même arbre :</p>
      <table>
        <tr><th>Fleurs</th><th>Résultat</th></tr>
        <tr><td>laissées libres, visitées par les abeilles</td><td>beaucoup donnent des cerises</td></tr>
        <tr><td>enfermées dans un sac à mailles très fines avant l'ouverture</td><td>presque aucune cerise</td></tr>
        <tr><td>enfermées, mais pollen d'un autre cerisier compatible déposé au pinceau</td><td>des cerises se forment</td></tr>
      </table>
      <p>Conclusion : sans transport de pollen, la fleur ne se transforme pas en fruit.</p>

      <h4>Une coopération entre deux espèces</h4>
      <p>L'abeille trouve dans la fleur du <strong>nectar</strong> et du <strong>pollen</strong> pour se nourrir. En passant de fleur en fleur, elle transporte du pollen et permet à la plante de se reproduire. Les deux espèces y gagnent : cette interaction s'appelle le <strong>mutualisme</strong>.</p>
      <p>Autres pollinisateurs : abeilles sauvages, bourdons, papillons, mouches, et dans certains pays des oiseaux ou des chauves-souris.</p>

      <h4>Moins de pollinisateurs, moins de récoltes</h4>
      <ul>
        <li><strong>Cultures qui dépendent beaucoup des insectes</strong> : pommier, cerisier, courgette, melon, amandier.</li>
        <li><strong>Cultures qui n'en dépendent pas</strong> : blé et maïs. Le maïs est pollinisé par le vent. Le blé se féconde en général dans sa propre fleur.</li>
      </ul>
      <p>Dans le monde, plus des trois quarts des grands types de cultures alimentaires dépendent au moins en partie des animaux pollinisateurs. Si les pollinisateurs deviennent rares, les fruits sont moins nombreux, plus petits ou déformés.</p>

      <h4>L'effet des pesticides</h4>
      <p>Les <strong>pesticides</strong> sont des produits utilisés contre des êtres vivants jugés nuisibles aux cultures : insectes, champignons, mauvaises herbes.</p>
      <ul>
        <li>Certains <strong>insecticides</strong> tuent aussi les abeilles, ou les désorientent : elles ne retrouvent plus leur ruche.</li>
        <li>Les <strong>herbicides</strong> suppriment des fleurs sauvages : les insectes ont moins de nourriture.</li>
        <li>D'autres causes s'ajoutent : disparition des haies et des prairies fleuries, parasites, changement climatique.</li>
      </ul>
      <p><strong>Pour agir</strong> : réduire les pesticides, planter des haies, semer des fleurs, utiliser des insectes utiles comme la coccinelle, qui mange les pucerons. En 2018, l'Union européenne a interdit d'utiliser en plein champ trois insecticides dangereux pour les abeilles, de la famille des néonicotinoïdes.</p>
      <p><strong>En contrôle</strong> : légender une fleur, associer pistil et fruit, ovule et graine, interpréter l'expérience des sacs, expliquer le mutualisme, relier pesticides, pollinisateurs et récoltes.</p>
    `},
    {id: "reproduction-humaine", title: "La puberté et la reproduction humaine", content: `
      <h4>Les organes reproducteurs</h4>
      <table>
        <tr><th>Appareil féminin</th><th>Fonction</th></tr>
        <tr><td><strong>ovaires</strong></td><td>produisent les ovules</td></tr>
        <tr><td><strong>trompes</strong></td><td>conduisent l'ovule vers l'utérus ; lieu de la fécondation</td></tr>
        <tr><td><strong>utérus</strong></td><td>accueille le futur bébé pendant la grossesse</td></tr>
        <tr><td><strong>vagin</strong></td><td>relie l'utérus à l'extérieur ; reçoit les spermatozoïdes ; passage du bébé à la naissance</td></tr>
        <tr><td><strong>vulve</strong></td><td>partie externe, qui entoure et protège l'entrée du vagin</td></tr>
      </table>
      <table>
        <tr><th>Appareil masculin</th><th>Fonction</th></tr>
        <tr><td><strong>testicules</strong></td><td>produisent les spermatozoïdes</td></tr>
        <tr><td><strong>canaux déférents</strong></td><td>conduisent les spermatozoïdes</td></tr>
        <tr><td><strong>prostate et vésicules séminales</strong></td><td>fabriquent un liquide qui, avec les spermatozoïdes, forme le <strong>sperme</strong></td></tr>
        <tr><td><strong>pénis</strong></td><td>permet de déposer le sperme dans le vagin</td></tr>
      </table>

      <h4>La puberté : le corps se transforme</h4>
      <p>La <strong>puberté</strong> est le passage de l'enfance à l'adolescence. Elle commence en général entre 8 et 13 ans chez les filles et entre 9 et 14 ans chez les garçons. <strong>Chacun a son rythme</strong>.</p>
      <table>
        <tr><th>Modifications</th><th>Exemples</th></tr>
        <tr><td><strong>morphologiques</strong> (la forme du corps)</td><td>croissance rapide, poils au pubis et aux aisselles ; seins et hanches qui se développent chez les filles ; testicules et pénis qui grandissent, épaules qui s'élargissent chez les garçons</td></tr>
        <tr><td><strong>physiologiques</strong> (le fonctionnement)</td><td>premières règles chez les filles, premières éjaculations chez les garçons, voix qui change, transpiration, acné</td></tr>
        <tr><td><strong>comportementales</strong> (la façon d'être)</td><td>besoin d'indépendance, émotions plus fortes, sentiments amoureux, place importante des amis</td></tr>
      </table>
      <p>Ces changements sont déclenchés par des substances transportées par le sang, les <strong>hormones</strong>. À la puberté, le corps devient <strong>capable de se reproduire</strong>.</p>
      <p>Les <strong>règles</strong> sont un écoulement de sang par le vagin. Elles viennent de la paroi de l'utérus, qui s'était épaissie et se détache en partie quand il n'y a pas de grossesse. Elles reviennent environ une fois par mois, souvent de façon irrégulière au début.</p>

      <h4>La fécondation</h4>
      <ul>
        <li>Les <strong>ovules</strong> et les <strong>spermatozoïdes</strong> sont les cellules reproductrices.</li>
        <li>À partir de la puberté, un ovaire libère en général un ovule par cycle, environ une fois par mois.</li>
        <li>Lors d'un rapport sexuel, des spermatozoïdes peuvent être déposés dans le vagin. Ils remontent vers les trompes.</li>
        <li>Un seul spermatozoïde s'unit à l'ovule : c'est la <strong>fécondation</strong>. Elle a lieu dans le corps de la femme : elle est <strong>interne</strong>.</li>
        <li>On obtient une <strong>cellule-œuf</strong>, première cellule du futur bébé.</li>
      </ul>

      <h4>La grossesse : un développement vivipare</h4>
      <p>La cellule-œuf se divise et devient un <strong>embryon</strong>, qui s'installe dans la paroi de l'utérus. Après environ deux mois, on l'appelle <strong>fœtus</strong>. La naissance a lieu environ <strong>9 mois</strong> après la fécondation.</p>
      <p>L'être humain est <strong>vivipare</strong> : il se développe dans le ventre de sa mère, qui apporte ce dont il a besoin. Les échanges se font par le <strong>placenta</strong>, relié au fœtus par le <strong>cordon ombilical</strong>.</p>
      <table>
        <tr><th>De la mère vers le fœtus</th><th>Du fœtus vers la mère</th></tr>
        <tr><td>dioxygène, eau, nutriments</td><td>dioxyde de carbone, déchets</td></tr>
      </table>
      <p><strong>Piège</strong> : le sang de la mère et celui du fœtus ne se mélangent pas. Mais l'alcool et des substances de la fumée de tabac traversent le placenta. Ils sont dangereux pour le fœtus.</p>

      <h4>Reproduction et sexualité : deux notions différentes</h4>
      <p>La <strong>reproduction</strong> est la fonction biologique qui permet de donner naissance à un nouvel être humain. La <strong>sexualité</strong> est plus large. Elle a plusieurs dimensions :</p>
      <ul>
        <li><strong>biologique</strong> : le corps, la puberté, la reproduction ;</li>
        <li><strong>psychologique et émotionnelle</strong> : les sentiments, l'amour, le désir, la confiance, le respect de soi et de l'autre ;</li>
        <li><strong>juridique et sociale</strong> : les lois qui protègent, l'égalité entre les personnes, les règles de la vie en société.</li>
      </ul>
      <p>La sexualité adulte n'a pas toujours pour but d'avoir un enfant. Et un enfant peut aussi naître grâce à une aide médicale.</p>
      <div class="regle">Ton corps t'appartient. Personne n'a le droit de le toucher sans ton accord. La loi protège tous les enfants et les adolescents.</div>
      <p>Si quelqu'un ne respecte pas cette règle, ou si une situation te met mal à l'aise, ce n'est jamais ta faute. Parles-en à un adulte de confiance, à l'infirmière ou à l'infirmier du collège, ou appelle le <strong>119</strong> : c'est gratuit et ouvert jour et nuit.</p>
      <p><strong>En contrôle</strong> : associer chaque organe à sa fonction, classer les changements de la puberté, décrire la fécondation, expliquer le rôle du placenta, distinguer reproduction et sexualité.</p>
    `},
    {id: "objets-techniques", title: "Matériaux et objets techniques", content: `
      <h4>Besoin, fonctions, solutions</h4>
      <p>Un <strong>objet technique</strong> est fabriqué par l'être humain pour répondre à un <strong>besoin</strong> : se déplacer, se chauffer, s'éclairer, communiquer. Un caillou est un objet naturel.</p>
      <ul>
        <li>Une <strong>fonction technique</strong> est une action que l'objet doit réaliser pour répondre au besoin.</li>
        <li>Une <strong>solution technologique</strong> est le moyen choisi pour réaliser cette fonction.</li>
      </ul>
      <table>
        <tr><th>Vélo : fonction technique</th><th>Solution technologique</th></tr>
        <tr><td>ralentir</td><td>des freins</td></tr>
        <tr><td>transmettre le mouvement à la roue</td><td>une chaîne et des pignons</td></tr>
        <tr><td>être vu la nuit</td><td>des feux et des catadioptres</td></tr>
      </table>

      <h4>L'évolution des objets</h4>
      <p>Les objets changent avec les besoins, les matériaux, les énergies disponibles et les idées nouvelles. Exemple : la draisienne (1817, sans pédales), le vélocipède avec des pédales sur la roue avant, la bicyclette à chaîne, puis le vélo à assistance électrique.</p>

      <h4>Choisir un matériau</h4>
      <p>On choisit selon les <strong>propriétés</strong> (conduire ou isoler, résister, être léger, imperméable), le <strong>coût</strong> et l'<strong>effet sur l'environnement</strong>. Ce que l'objet doit obligatoirement respecter s'appelle une <strong>contrainte</strong>.</p>
      <ul>
        <li>Fil électrique : du cuivre, conducteur, entouré de plastique, isolant.</li>
        <li>Mur d'une maison : une couche d'isolant thermique, pour dépenser moins d'énergie en chauffage.</li>
        <li>Gourde de randonnée : légère, étanche et solide.</li>
      </ul>

      <h4>Le cycle de vie d'un objet</h4>
      <p>Un objet a des effets sur l'environnement à chaque étape : <strong>extraction des matières premières → fabrication → transport → utilisation → fin de vie</strong>.</p>
      <p>Pour les réduire, on peut choisir un matériau recyclé, produire plus près, concevoir un objet réparable, le garder longtemps, puis le recycler.</p>
      <div class="exemple">Une gourde en acier demande plus d'énergie à fabriquer qu'une bouteille en plastique. Elle devient plus intéressante si on l'utilise très souvent et longtemps.</div>

      <h4>Mener un projet</h4>
      <p>La <strong>démarche technologique</strong> suit plusieurs étapes : définir le besoin et les contraintes, chercher plusieurs solutions avec des croquis, les comparer, en choisir une et justifier, réaliser une <strong>maquette</strong>, la tester, puis l'améliorer. En groupe, on se répartit les tâches et on respecte la sécurité.</p>
      <p>Un <strong>croquis</strong> montre ce que l'on voit. Un <strong>schéma</strong> explique comment l'objet fonctionne.</p>

      <h4>Les objets programmables</h4>
      <ul>
        <li>La <strong>chaîne d'information</strong> : un <strong>capteur</strong> détecte, puis une <strong>carte programmée</strong> traite l'information et donne un ordre.</li>
        <li>La <strong>chaîne d'action</strong> : un <strong>actionneur</strong> agit (moteur d'un robot) ou une lampe s'allume.</li>
      </ul>
      <p>Un <strong>algorithme</strong> est une suite d'instructions précises. Un <strong>programme</strong> est un algorithme écrit dans un langage que la machine comprend, par exemple avec des blocs.</p>
      <div class="exemple">Robot : répéter indéfiniment [ si un obstacle est détecté, alors tourner à droite, sinon avancer ].</div>
      <p>On teste le programme, on observe le robot, puis on corrige si le comportement n'est pas celui attendu.</p>
      <p><strong>En contrôle</strong> : distinguer besoin, fonction et solution, justifier un choix de matériau, trouver le capteur et l'actionneur, expliquer un programme simple avec des phrases.</p>
    `},
    {id: "terre-systeme-solaire", title: "Jour, nuit, saisons : la Terre et le Soleil", content: `
      <h4>La Terre dans le système solaire</h4>
      <p>Le <strong>Soleil</strong> est une <strong>étoile</strong> : il produit sa propre lumière. Autour de lui tournent <strong>8 planètes</strong>, de la plus proche à la plus éloignée : Mercure, Vénus, <strong>Terre</strong>, Mars, Jupiter, Saturne, Uranus, Neptune. La Lune tourne autour de la Terre.</p>

      <h4>Rappel : les ombres</h4>
      <p>Un objet <strong>opaque</strong> arrête la lumière. Le côté de l'objet qui n'est pas éclairé est l'<strong>ombre propre</strong>. La zone sombre qui se forme derrière lui, sur le sol ou un mur, est l'<strong>ombre portée</strong>. L'ombre est toujours du côté opposé à la source de lumière.</p>

      <h4>La rotation : le jour et la nuit</h4>
      <p>La Terre est opaque et le Soleil n'en éclaire qu'une <strong>moitié</strong> à la fois. Dans la moitié éclairée, il fait jour. L'autre moitié est dans l'ombre propre de la Terre : il y fait nuit.</p>
      <p>La Terre tourne sur elle-même, autour de l'<strong>axe des pôles</strong>, en 24 heures environ. Un observateur passe donc de la partie éclairée à la partie sombre, puis revient : le jour et la nuit alternent.</p>
      <div class="exemple">Modèle à faire : une lampe pour le Soleil, une boule pour la Terre, une gommette pour l'observateur. On fait tourner la boule sur elle-même sans bouger la lampe. La gommette entre dans la lumière, puis dans l'ombre.</div>
      <p>La Terre tourne d'ouest en est. Vu du sol, le Soleil semble donc se lever vers l'<strong>est</strong> et se coucher vers l'<strong>ouest</strong>.</p>
      <p><strong>Piège</strong> : le jour et la nuit ne viennent pas d'un déplacement du Soleil autour de la Terre.</p>

      <h4>Au fil des saisons, le Soleil et l'ombre changent</h4>
      <p>Un observateur en France remarque deux changements au cours de l'année : la <strong>hauteur du Soleil</strong> dans le ciel et la <strong>durée du jour</strong>.</p>
      <table>
        <tr><th>À Paris</th><th>Vers le 21 juin</th><th>Vers le 21 mars et le 23 septembre</th><th>Vers le 21 décembre</th></tr>
        <tr><td>Durée du jour, environ</td><td>16 h</td><td>12 h</td><td>8 h</td></tr>
        <tr><td>Soleil au milieu de la journée</td><td>haut</td><td>hauteur moyenne</td><td>bas</td></tr>
        <tr><td>Ombre d'un bâton de 1 m à ce moment</td><td>environ 0,5 m</td><td>environ 1,1 m</td><td>environ 3 m</td></tr>
        <tr><td>Nom du jour</td><td>solstice d'été</td><td>équinoxes</td><td>solstice d'hiver</td></tr>
      </table>
      <div class="regle">En été, le Soleil monte haut et le jour est long : le sol reçoit beaucoup d'énergie. En hiver, le Soleil reste bas et le jour est court : le sol en reçoit moins.</div>

      <h4>La révolution : pourquoi il y a des saisons</h4>
      <ul>
        <li>La Terre tourne autour du Soleil en une année : c'est la <strong>révolution</strong>.</li>
        <li>Son axe est <strong>incliné</strong> d'environ 23° et garde toujours la même direction.</li>
        <li>En juin, l'hémisphère Nord est penché vers le Soleil : c'est l'été chez nous. En décembre, c'est l'hémisphère Sud : c'est l'hiver en France et l'été en Australie.</li>
      </ul>
      <p><strong>Piège très fréquent</strong> : les saisons ne viennent pas de la distance entre la Terre et le Soleil. La Terre est même un peu plus proche du Soleil début janvier.</p>

      <h4>Pourquoi la vie est possible sur Terre</h4>
      <table>
        <tr><th>Planète</th><th>Distance au Soleil (millions de km)</th><th>Température moyenne en surface</th><th>Atmosphère</th></tr>
        <tr><td>Vénus</td><td>108</td><td>environ 460 °C</td><td>très épaisse, surtout du CO<sub>2</sub></td></tr>
        <tr><td><strong>Terre</strong></td><td><strong>150</strong></td><td><strong>environ 15 °C</strong></td><td><strong>diazote et dioxygène</strong></td></tr>
        <tr><td>Mars</td><td>228</td><td>environ -60 °C</td><td>très fine, surtout du CO<sub>2</sub></td></tr>
      </table>
      <ul>
        <li><strong>Une distance au Soleil favorable</strong> : la Terre n'est ni trop proche ni trop éloignée.</li>
        <li><strong>Une atmosphère</strong> : son effet de serre naturel garde une température douce. Elle contient du dioxygène et arrête une partie des rayons dangereux du Soleil.</li>
        <li><strong>De l'eau liquide</strong> : avec ces températures, l'eau reste liquide sur une grande partie de la planète. Tous les êtres vivants connus en ont besoin.</li>
      </ul>
      <p>La Terre est aujourd'hui la seule planète où l'on connaît la vie.</p>
      <p><strong>En contrôle</strong> : schématiser le jour et la nuit, relier saison, hauteur du Soleil et durée du jour, citer trois conditions qui permettent la vie.</p>
    `},
    {id: "rechauffement-climatique", title: "Le réchauffement climatique", content: `
      <h4>Météo ou climat ?</h4>
      <ul>
        <li>La <strong>météorologie</strong> étudie le temps qu'il fait, dans un <strong>lieu</strong>, pendant une <strong>courte durée</strong> (heures, jours).</li>
        <li>Le <strong>climat</strong> décrit les conditions habituelles d'une <strong>grande région</strong>, calculées sur une <strong>longue durée</strong> (30 ans en général).</li>
      </ul>
      <p><strong>Piège</strong> : une semaine très froide ne prouve pas que le climat ne se réchauffe pas. C'est de la météo.</p>

      <h4>Les faits observés</h4>
      <p>On compare avec la <strong>période préindustrielle</strong> (1850 à 1900), avant l'utilisation massive du charbon, du pétrole et du gaz.</p>
      <ul>
        <li>La température moyenne à la surface de la Terre a augmenté d'environ <strong>1,1 °C</strong> (moyenne des années 2011 à 2020).</li>
        <li>Presque partout dans le monde, les <strong>glaciers</strong> reculent.</li>
        <li>Le <strong>niveau moyen des mers</strong> est monté d'environ <strong>20 cm</strong> entre 1901 et 2018 : l'eau plus chaude prend plus de place et la glace des continents fond.</li>
        <li>Les <strong>vagues de chaleur</strong> sont plus fréquentes et plus fortes.</li>
      </ul>
      <p>Un seul degré de plus en moyenne, c'est beaucoup : il faut une énorme quantité d'énergie pour réchauffer toute la planète.</p>

      <h4>La cause : plus de gaz à effet de serre</h4>
      <table>
        <tr><th>Dioxyde de carbone dans l'air</th><th>Pour 1 million de litres d'air</th></tr>
        <tr><td>Avant l'ère industrielle</td><td>environ 280 L</td></tr>
        <tr><td>Dans les années 2020</td><td>plus de 410 L</td></tr>
      </table>
      <p>Plus il y a de gaz à effet de serre, plus l'atmosphère retient de chaleur. Ce surplus vient des <strong>activités humaines</strong> :</p>
      <ul>
        <li>combustion du <strong>charbon</strong>, du <strong>pétrole</strong> et du <strong>gaz</strong> (transports, chauffage, électricité, usines) : CO<sub>2</sub> ;</li>
        <li><strong>déforestation</strong> : CO<sub>2</sub> ;</li>
        <li><strong>élevage</strong> des vaches et des moutons, rizières, décharges : méthane.</li>
      </ul>

      <h4>Construire une argumentation</h4>
      <p>Une argumentation scientifique relie des <strong>données</strong> à une <strong>conclusion</strong> :</p>
      <ol>
        <li><strong>Constat</strong> : la température moyenne augmente et les glaciers fondent.</li>
        <li><strong>Donnée</strong> : sur la même période, le CO<sub>2</sub> de l'air a beaucoup augmenté.</li>
        <li><strong>Lien</strong> : le CO<sub>2</sub> est un gaz à effet de serre. Il retient de la chaleur.</li>
        <li><strong>Origine</strong> : ce CO<sub>2</sub> en plus vient surtout de la combustion des ressources fossiles.</li>
        <li><strong>Conclusion</strong> : les activités humaines sont responsables du réchauffement récent.</li>
      </ol>
      <p>Deux courbes qui montent ensemble ne suffisent pas : il faut aussi expliquer le mécanisme. Cette conclusion est celle du <strong>GIEC</strong>, un groupe international qui fait le bilan de milliers d'études scientifiques.</p>

      <h4>Des conséquences pour les êtres vivants</h4>
      <ul>
        <li>Des espèces se déplacent vers le nord ou vers les sommets. En France, la <strong>chenille processionnaire du pin</strong> s'étend vers le nord et en altitude, car les hivers sont moins froids.</li>
        <li>Des <strong>coraux</strong> blanchissent et peuvent mourir quand l'eau devient trop chaude.</li>
        <li>La <strong>banquise</strong> arctique recule : l'ours polaire, qui y chasse les phoques, perd son territoire de chasse.</li>
        <li>Des plantes fleurissent plus tôt au printemps.</li>
      </ul>

      <h4>Agir : atténuer et s'adapter</h4>
      <table>
        <tr><th>Atténuer : émettre moins de gaz à effet de serre</th><th>S'adapter : limiter les dégâts</th></tr>
        <tr><td>marcher, pédaler, prendre le train ou le bus</td><td>planter des arbres en ville pour l'ombre et la fraîcheur</td></tr>
        <tr><td>isoler les logements</td><td>choisir des cultures qui résistent à la sécheresse</td></tr>
        <tr><td>remplacer le charbon, le pétrole et le gaz</td><td>protéger ou déplacer des constructions du littoral</td></tr>
        <tr><td>moins gaspiller, manger moins de viande</td><td>prévoir des plans pour les fortes chaleurs</td></tr>
        <tr><td>protéger les forêts</td><td>économiser et mieux partager l'eau</td></tr>
      </table>
      <div class="regle">Atténuer, c'est agir sur la cause. S'adapter, c'est agir sur les conséquences.</div>
      <p><strong>En contrôle</strong> : distinguer météo et climat, lire un graphique de température, construire une argumentation, classer des actions entre atténuation et adaptation.</p>
    `},
    {id: "terre-environnement", title: "Les écosystèmes et l'action humaine", content: `
      <h4>Lire un paysage</h4>
      <p>Lors d'une sortie, on observe un paysage et on classe ce que l'on voit :</p>
      <table>
        <tr><th>Composantes</th><th>Exemples</th></tr>
        <tr><td><strong>biologiques</strong> (les êtres vivants)</td><td>arbres, herbes, oiseaux, insectes</td></tr>
        <tr><td><strong>géologiques</strong> (roches, relief, eau)</td><td>falaise, colline, sable, rivière</td></tr>
        <tr><td><strong>anthropiques</strong> (dues à l'être humain)</td><td>route, maison, champ, barrage</td></tr>
      </table>
      <p>Ces composantes sont liées. Une rivière creuse une vallée. Sur ses bords humides poussent des saules. Les humains y construisent un pont ou un moulin.</p>

      <h4>Comparer deux écosystèmes</h4>
      <p>Un <strong>écosystème</strong> est formé d'un <strong>milieu de vie</strong>, des <strong>êtres vivants</strong> qui l'habitent (le <strong>peuplement</strong>) et de toutes leurs relations.</p>
      <table>
        <tr><th></th><th>La mare (aquatique)</th><th>La forêt de chênes (terrestre)</th></tr>
        <tr><td>Milieu</td><td>eau douce, lumière surtout près de la surface</td><td>air et sol, sous-bois ombragé et humide</td></tr>
        <tr><td>Végétaux</td><td>nénuphar, algues, roseau</td><td>chêne, fougère, mousse</td></tr>
        <tr><td>Animaux</td><td>grenouille, libellule, gerris</td><td>écureuil, geai, cerf</td></tr>
        <tr><td>Un lien entre milieu et peuplement</td><td>le têtard respire dans l'eau avec des branchies</td><td>les feuilles mortes abritent les cloportes</td></tr>
      </table>
      <div class="regle">Le peuplement dépend du milieu : lumière, température, humidité, nourriture.</div>

      <h4>Un peuplement qui change avec les saisons</h4>
      <p>En hiver, la température baisse, le jour raccourcit et la nourriture se fait rare. Les êtres vivants ont des <strong>adaptations</strong> pour passer la mauvaise saison :</p>
      <table>
        <tr><th>Stratégie</th><th>Exemples</th></tr>
        <tr><td><strong>migrer</strong> : partir vers une région où trouver à manger</td><td>hirondelle, cigogne</td></tr>
        <tr><td><strong>hiberner</strong> : vivre au ralenti, avec une température du corps très basse</td><td>marmotte, hérisson</td></tr>
        <tr><td><strong>rester actif</strong> : faire des réserves, avoir un pelage plus épais</td><td>écureuil, renard</td></tr>
        <tr><td><strong>perdre ses feuilles</strong> et garder des bourgeons protégés</td><td>chêne, hêtre</td></tr>
        <tr><td><strong>survivre sous une autre forme</strong></td><td>coquelicot en graines, jonquille en bulbe, beaucoup d'insectes en œufs ou en larves</td></tr>
      </table>
      <p>Dans d'autres régions, la mauvaise saison est la saison sèche.</p>

      <h4>Après une perturbation naturelle</h4>
      <p>Une tempête renverse des arbres : on parle de <strong>chablis</strong>. Un incendie, une crue ou une sécheresse perturbent aussi un écosystème. Exemple d'évolution après un chablis :</p>
      <ol>
        <li><strong>Juste après</strong> : la lumière arrive jusqu'au sol. Les troncs morts nourrissent des insectes et des champignons.</li>
        <li><strong>Les premières années</strong> : des herbes et des fleurs s'installent, avec de nouveaux insectes.</li>
        <li><strong>Ensuite</strong> : arbustes et jeunes arbres poussent.</li>
        <li><strong>Après des dizaines d'années</strong> : une forêt peut s'être reformée.</li>
      </ol>
      <p>La capacité d'un écosystème à se rétablir s'appelle la <strong>résilience</strong>. Elle a des limites : si les incendies sont trop fréquents, la forêt n'a pas le temps de repousser.</p>

      <h4>Exploiter les ressources avec mesure</h4>
      <p>Les humains utilisent des ressources : eau, bois, poissons, sol, roches. Si l'on prélève plus vite qu'elles ne se renouvellent, elles s'épuisent.</p>
      <div class="exemple">Une forêt produit 100 m<sup>3</sup> de bois par an. Si l'on en coupe 80 m<sup>3</sup> par an, la réserve de bois augmente. Si l'on en coupe 150 m<sup>3</sup> par an, elle diminue de 50 m<sup>3</sup> chaque année.</div>
      <p>Une <strong>exploitation raisonnée</strong> répond aux besoins d'aujourd'hui sans empêcher les générations futures de répondre aux leurs : c'est l'idée du <strong>développement durable</strong>.</p>
      <ul>
        <li><strong>Pêche</strong> : quotas (quantité maximale autorisée), taille minimale des poissons, zones protégées.</li>
        <li><strong>Forêt</strong> : couper une partie des arbres seulement et laisser la forêt se renouveler.</li>
        <li><strong>Eau</strong> : réparer les fuites, arroser le soir, réutiliser l'eau de pluie.</li>
      </ul>

      <h4>Fabriquer un objet pour aider la biodiversité</h4>
      <p>On part des <strong>besoins de l'espèce</strong> (se nourrir, s'abriter, se reproduire), puis on conçoit l'objet.</p>
      <table>
        <tr><th>Ce dont la mésange a besoin</th><th>Choix pour le nichoir</th></tr>
        <tr><td>une cavité que les oiseaux plus gros ne peuvent pas prendre</td><td>trou d'environ 28 mm pour la mésange bleue, 32 mm pour la mésange charbonnière</td></tr>
        <tr><td>être à l'abri des chats</td><td>nichoir en hauteur, sans perchoir devant le trou</td></tr>
        <tr><td>garder ses petits au sec et au chaud</td><td>bois épais non traité, toit en pente, trou à l'abri du vent et de la pluie</td></tr>
      </table>
      <p>Un <strong>hôtel à insectes</strong> offre des tiges creuses aux abeilles solitaires. Une <strong>mangeoire</strong> aide les oiseaux en hiver : il faut la nettoyer souvent pour éviter les maladies.</p>

      <h4>S'engager dans un projet</h4>
      <p>Au collège, on peut trier les déchets, lutter contre le gaspillage à la cantine, planter une haie ou participer à des <strong>sciences participatives</strong>. Avec <strong>Vigie-Nature École</strong>, des classes comptent des oiseaux, des escargots ou des pollinisateurs et envoient leurs données aux chercheurs.</p>
      <p>Les actions humaines peuvent dégrader un écosystème (pollution, destruction des haies, surpêche) ou le restaurer (réserves naturelles, replantation, nettoyage d'une rivière).</p>
      <p><strong>En contrôle</strong> : classer les composantes d'un paysage, comparer deux écosystèmes, expliquer une adaptation à l'hiver, décrire l'évolution après une perturbation, justifier un choix de nichoir.</p>
    `}
  ],
  periods: [
    {"id":"p1","label":"Chapitre 1 : La cellule, la classification, la biodiversité","dates":"Sep–Oct","themeIds":["classification-cellule","biodiversite-passee"]},
    {"id":"p2","label":"Chapitre 2 : La matière et les mélanges","dates":"Oct–Nov","themeIds":["etats-matiere","materiaux-proprietes","masse-volume-melanges","air-transformations-chimiques"]},
    {"id":"p3","label":"Chapitre 3 : Se nourrir et produire","dates":"Nov–Déc","themeIds":["nutrition","alimentation-humaine"]},
    {"id":"p4","label":"Chapitre 4 : Mouvement, énergie et signaux","dates":"Jan–Fév","themeIds":["mouvement","energie-signaux","electricite-signaux"]},
    {"id":"p5","label":"Chapitre 5 : Objets techniques","dates":"Fév–Mars","themeIds":["objets-techniques"]},
    {"id":"p6","label":"Chapitre 6 : Pollinisation et reproduction","dates":"Mars–Avr","themeIds":["developpement-reproduction","reproduction-humaine"]},
    {"id":"p7","label":"Chapitre 7 : La Terre, le climat et les écosystèmes","dates":"Mai–Juin","themeIds":["terre-systeme-solaire","rechauffement-climatique","terre-environnement"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["etats-matiere","materiaux-proprietes","masse-volume-melanges","air-transformations-chimiques","mouvement","energie-signaux","electricite-signaux","classification-cellule","biodiversite-passee","nutrition","alimentation-humaine","developpement-reproduction","reproduction-humaine","objets-techniques","terre-systeme-solaire","rechauffement-climatique","terre-environnement"]}
  ]
};
