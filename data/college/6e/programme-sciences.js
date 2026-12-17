// Sciences et technologie 6e (programme du cycle 3, 2015 modifié 2020, toujours applicable en 6e en 2026-2027)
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
    {id: "etats-matiere", title: "Les états de la matière et les changements d'état", content: `
      <h4>Les trois états de la matière</h4>
      <p>Toute la matière qui nous entoure (eau, air, roche, bois...) se présente sous trois <strong>états physiques</strong> :</p>
      <ul>
        <li><strong>Solide</strong> : il a une <strong>forme propre</strong> (il garde sa forme) et un volume propre. Exemples : un glaçon, un caillou. Attention : le sable ou le sucre en poudre sont des solides, même s'ils « coulent » : chaque grain garde sa forme.</li>
        <li><strong>Liquide</strong> : il n'a <strong>pas de forme propre</strong>, il prend la forme du récipient. Sa <strong>surface libre est plane et horizontale</strong> au repos. Exemples : l'eau, l'huile, le lait.</li>
        <li><strong>Gaz</strong> : il n'a ni forme propre ni volume propre, il <strong>occupe tout l'espace disponible</strong>. Il est souvent invisible. Il est <strong>compressible</strong> (on peut le comprimer, comme l'air dans une seringue bouchée) et expansible. Exemples : l'air, la vapeur d'eau.</li>
      </ul>
      <p><strong>Piège</strong> : la « fumée » blanche au-dessus d'une casserole n'est pas de la vapeur d'eau (invisible) mais de minuscules <strong>gouttelettes d'eau liquide</strong>. Les nuages et la buée aussi.</p>

      <h4>Les changements d'état</h4>
      <table>
        <tr><th>Passage</th><th>Nom</th><th>Exemple</th></tr>
        <tr><td>solide → liquide</td><td><strong>fusion</strong></td><td>le glaçon fond</td></tr>
        <tr><td>liquide → solide</td><td><strong>solidification</strong></td><td>l'eau gèle au congélateur</td></tr>
        <tr><td>liquide → gaz</td><td><strong>vaporisation</strong> (évaporation lente ou ébullition)</td><td>le linge sèche, l'eau bout</td></tr>
        <tr><td>gaz → liquide</td><td><strong>liquéfaction</strong> (ou condensation liquide)</td><td>la buée sur un miroir</td></tr>
      </table>
      <p>Ne pas confondre <strong>fusion</strong> (un solide devient liquide par la chaleur) et <strong>dissolution</strong> (le sucre « disparaît » dans l'eau mais il est toujours là, mélangé).</p>

      <h4>Températures et conservation</h4>
      <ul>
        <li>L'eau pure gèle (et la glace fond) à <strong>0 °C</strong>. Elle bout à <strong>100 °C</strong> (au niveau de la mer).</li>
        <li><strong>Pendant un changement d'état d'un corps pur, la température reste constante</strong> : sur un graphique température en fonction du temps, on voit un <strong>palier</strong> (une partie horizontale).</li>
        <li>Lors d'un changement d'état, <strong>la masse se conserve</strong> : 100 g de glace donnent 100 g d'eau liquide.</li>
        <li>En revanche <strong>le volume change</strong> : l'eau qui gèle augmente de volume (une bouteille pleine oubliée au congélateur peut éclater).</li>
      </ul>

      <h4>Le cycle de l'eau</h4>
      <p>L'eau des océans s'<strong>évapore</strong> grâce à l'énergie du Soleil, la vapeur se <strong>condense</strong> en altitude en gouttelettes (nuages), qui retombent en <strong>précipitations</strong> (pluie, neige), puis l'eau ruisselle, s'infiltre et rejoint les rivières et la mer. L'eau change d'état sans disparaître.</p>
      <p><strong>En contrôle</strong> : savoir nommer les changements d'état, lire un palier sur un graphique, expliquer que la masse se conserve mais pas le volume.</p>
    `},
    {id: "masse-volume-melanges", title: "Masse, volume et mélanges", content: `
      <h4>Mesurer une masse</h4>
      <p>La <strong>masse</strong> indique la quantité de matière. Elle se mesure avec une <strong>balance</strong>. Unité : le <strong>kilogramme (kg)</strong> ; on utilise aussi le gramme : <strong>1 kg = 1 000 g</strong>. Pense à faire la <strong>tare</strong> (mettre la balance à zéro avec le récipient vide).</p>

      <h4>Mesurer un volume</h4>
      <p>Le <strong>volume</strong> est la place occupée. Pour un liquide, on utilise une <strong>éprouvette graduée</strong> posée à plat ; on lit en plaçant l'œil à hauteur du bas du <strong>ménisque</strong> (la surface courbée du liquide).</p>
      <ul>
        <li>Unités : <strong>1 L = 1 000 mL</strong> ; <strong>1 L = 1 dm<sup>3</sup></strong> ; <strong>1 mL = 1 cm<sup>3</sup></strong>.</li>
        <li>Volume d'un solide de forme irrégulière (un caillou) : on le plonge dans l'eau d'une éprouvette. Volume du caillou = volume final moins volume initial. Exemple : 70 mL moins 50 mL = 20 mL = 20 cm<sup>3</sup>.</li>
        <li>Volume d'un gaz : on peut le recueillir par <strong>déplacement d'eau</strong> dans une éprouvette retournée remplie d'eau.</li>
      </ul>
      <p><strong>Repère utile</strong> : 1 L d'eau a une masse de <strong>1 kg</strong>. Mais 1 L d'huile pèse moins (environ 0,9 kg) : elle flotte sur l'eau. Masse et volume sont deux grandeurs différentes.</p>

      <h4>L'air est de la matière</h4>
      <p>L'air est un <strong>gaz</strong> qui a une masse (environ <strong>1,2 g par litre</strong>) : un ballon gonflé est un peu plus lourd que dégonflé. L'air est un <strong>mélange</strong> : environ <strong>78 % de diazote</strong>, <strong>21 % de dioxygène</strong> (indispensable à la respiration et aux combustions) et 1 % d'autres gaz (dont le dioxyde de carbone).</p>

      <h4>Les mélanges</h4>
      <ul>
        <li><strong>Mélange homogène</strong> : on ne distingue pas ses constituants à l'œil nu (eau sucrée, eau salée, air).</li>
        <li><strong>Mélange hétérogène</strong> : on distingue au moins deux constituants (eau boueuse, eau + huile, jus d'orange avec pulpe).</li>
        <li>Un solide <strong>soluble</strong> se dissout dans l'eau (sel, sucre) ; un solide <strong>insoluble</strong> ne se dissout pas (sable). Au-delà d'une certaine quantité, le liquide est <strong>saturé</strong> : le solide ne se dissout plus.</li>
        <li>Deux liquides <strong>miscibles</strong> se mélangent (eau et sirop) ; <strong>non miscibles</strong>, ils forment deux couches (eau et huile : l'huile au-dessus).</li>
        <li>Lors d'une dissolution, <strong>la masse se conserve</strong> : 200 g d'eau + 10 g de sel = 210 g d'eau salée.</li>
      </ul>

      <h4>Séparer les constituants</h4>
      <ul>
        <li><strong>Décantation</strong> : on laisse reposer, les particules lourdes tombent au fond.</li>
        <li><strong>Filtration</strong> : un filtre retient les particules solides ; le liquide obtenu est le <strong>filtrat</strong>. La filtration ne retire pas le sel dissous.</li>
        <li><strong>Évaporation</strong> : on chauffe ou on laisse l'eau s'évaporer ; le sel reste (comme dans les marais salants).</li>
      </ul>
      <p><strong>Piège</strong> : une eau limpide (transparente) n'est pas forcément pure ni potable : elle peut contenir des substances dissoutes ou des microbes.</p>
    `},
    {id: "mouvement", title: "Décrire un mouvement et sa vitesse", content: `
      <h4>Le mouvement dépend de l'observateur</h4>
      <p>Un objet est <strong>en mouvement</strong> si sa position change au cours du temps <strong>par rapport à un objet de référence</strong> (l'observateur). Sinon il est <strong>immobile</strong> par rapport à lui.</p>
      <p>Exemple : un voyageur assis dans un train est <strong>immobile par rapport au train</strong> (et à son siège) mais <strong>en mouvement par rapport au quai</strong>. Il faut donc toujours préciser « par rapport à quoi ».</p>

      <h4>La trajectoire</h4>
      <p>La <strong>trajectoire</strong> est la ligne formée par toutes les positions successives d'un point de l'objet.</p>
      <ul>
        <li><strong>Rectiligne</strong> : une ligne droite (une bille qui roule tout droit, un ascenseur).</li>
        <li><strong>Circulaire</strong> : un cercle ou un arc de cercle (la valve d'une roue de vélo par rapport au cadre, une nacelle de grande roue).</li>
        <li><strong>Curviligne</strong> : une courbe quelconque (un ballon lancé, une voiture dans un virage).</li>
      </ul>

      <h4>La vitesse</h4>
      <p>La <strong>vitesse moyenne</strong> se calcule avec la formule :</p>
      <p><strong>v = d ÷ t</strong> (vitesse = distance parcourue divisée par la durée du parcours).</p>
      <ul>
        <li>Unités : <strong>km/h</strong> (kilomètres par heure) ou <strong>m/s</strong> (mètres par seconde).</li>
        <li>Exemple : une voiture parcourt 150 km en 2 h : v = 150 ÷ 2 = <strong>75 km/h</strong>.</li>
        <li>Exemple : un coureur parcourt 100 m en 20 s : v = 100 ÷ 20 = <strong>5 m/s</strong>.</li>
        <li>On peut aussi trouver la distance : d = v × t. À 4 km/h pendant 3 h, un marcheur parcourt 12 km.</li>
        <li>Repères : 1 m/s = 3,6 km/h ; marcheur environ 5 km/h ; son dans l'air environ 340 m/s ; lumière 300 000 km/s.</li>
      </ul>

      <h4>Les types de mouvement selon la vitesse</h4>
      <ul>
        <li><strong>Mouvement uniforme</strong> : la vitesse reste constante.</li>
        <li><strong>Mouvement accéléré</strong> : la vitesse augmente (une voiture qui démarre, un objet qui tombe).</li>
        <li><strong>Mouvement ralenti</strong> (ou décéléré) : la vitesse diminue (un vélo qui freine).</li>
      </ul>
      <p>Sur une <strong>chronophotographie</strong> (positions photographiées à intervalles de temps égaux) : points <strong>régulièrement espacés</strong> = uniforme ; points de <strong>plus en plus espacés</strong> = accéléré ; de <strong>plus en plus serrés</strong> = ralenti.</p>
      <p><strong>Pièges</strong> : ne pas oublier l'observateur ; vérifier les unités avant de calculer (convertir les minutes en heures : 30 min = 0,5 h).</p>
    `},
    {id: "energie-signaux", title: "L'énergie, l'électricité et les signaux", content: `
      <h4>Qu'est-ce que l'énergie ?</h4>
      <p>L'<strong>énergie</strong> est ce qui permet de produire un mouvement, de chauffer, d'éclairer, de faire fonctionner un appareil. Elle ne se crée pas à partir de rien : elle est fournie par une <strong>source</strong> puis <strong>convertie</strong> (transformée) d'une forme à une autre.</p>
      <ul>
        <li>Formes d'énergie : <strong>énergie de mouvement</strong>, <strong>thermique</strong> (chaleur), <strong>électrique</strong>, <strong>lumineuse</strong>, <strong>chimique</strong> (dans les aliments, les piles, le carburant).</li>
        <li>Exemples de conversions : une lampe convertit l'énergie électrique en énergie lumineuse (et un peu de chaleur) ; un panneau solaire convertit l'énergie lumineuse en énergie électrique ; une éolienne convertit l'énergie de mouvement du vent en électricité ; notre corps convertit l'énergie chimique des aliments en mouvement et en chaleur.</li>
      </ul>

      <h4>Sources renouvelables ou non</h4>
      <ul>
        <li><strong>Renouvelables</strong> (se renouvellent rapidement à l'échelle humaine) : Soleil, vent, eau qui coule (barrages), biomasse (bois), géothermie (chaleur de la Terre).</li>
        <li><strong>Non renouvelables</strong> (stocks limités, formés en millions d'années) : pétrole, charbon, gaz naturel (énergies <strong>fossiles</strong>), uranium (nucléaire). Brûler les énergies fossiles rejette du dioxyde de carbone qui contribue au réchauffement climatique.</li>
      </ul>

      <h4>Le circuit électrique simple</h4>
      <ul>
        <li>Un circuit comporte un <strong>générateur</strong> (pile), des <strong>récepteurs</strong> (lampe, moteur, DEL), des <strong>fils de connexion</strong> et souvent un <strong>interrupteur</strong>.</li>
        <li>Le courant circule seulement si le circuit est <strong>fermé</strong> (une boucle complète sans coupure). Interrupteur ouvert = circuit ouvert = lampe éteinte.</li>
        <li><strong>Conducteurs</strong> : laissent passer le courant (métaux : cuivre, fer, aluminium ; mine de crayon). <strong>Isolants</strong> : ne le laissent pas passer (plastique, bois sec, verre, caoutchouc).</li>
        <li>Une DEL ne s'allume que dans un sens. Un <strong>court-circuit</strong> (fil reliant directement les deux bornes de la pile) est dangereux : la pile chauffe.</li>
        <li><strong>Sécurité</strong> : ne jamais jouer avec le courant du secteur (230 V), mortel. Les expériences se font avec des piles.</li>
      </ul>

      <h4>Les signaux et l'information</h4>
      <p>Un <strong>signal</strong> transporte une <strong>information</strong> d'un émetteur vers un récepteur.</p>
      <ul>
        <li>Signal <strong>lumineux</strong> : feu tricolore, phare, voyant d'un appareil.</li>
        <li>Signal <strong>sonore</strong> : sonnerie, sirène, sifflet. Le son a besoin d'un milieu matériel (air, eau) : il ne se propage pas dans le vide.</li>
        <li>Signal <strong>électrique</strong> : dans les câbles du téléphone, de l'ordinateur.</li>
      </ul>
      <p><strong>En contrôle</strong> : faire une chaîne d'énergie (source → convertisseur → forme utile), classer les sources, dire si une lampe s'allume dans un schéma.</p>
    `},
    {id: "classification-cellule", title: "La diversité du vivant, la classification et la cellule", content: `
      <h4>Vivant ou non vivant ?</h4>
      <p>Un <strong>être vivant</strong> naît, se nourrit, respire, grandit (se développe), se reproduit et meurt. Il est fait de <strong>cellules</strong>. Une pierre ou un objet ne sont pas vivants. Un objet en bois est fait de matière d'origine vivante, mais il n'est plus vivant.</p>

      <h4>La biodiversité</h4>
      <p>La <strong>biodiversité</strong> est la diversité des êtres vivants : diversité des espèces, mais aussi des individus d'une même espèce (couleur des yeux, taille...) et des milieux. Une <strong>espèce</strong> est un ensemble d'êtres vivants qui se ressemblent et peuvent se reproduire entre eux en ayant des descendants fertiles.</p>

      <h4>Classer les êtres vivants</h4>
      <p>Les scientifiques classent les êtres vivants selon les <strong>caractères (attributs) qu'ils possèdent en commun</strong>, et non selon ce qu'ils n'ont pas, leur milieu de vie ou leur alimentation.</p>
      <ul>
        <li>Exemples d'attributs : <strong>squelette interne</strong> (vertébrés), <strong>4 membres</strong>, <strong>poils</strong>, <strong>plumes</strong>, <strong>mamelles</strong>, <strong>6 pattes articulées</strong> (insectes), <strong>coquille</strong>, <strong>chlorophylle</strong>.</li>
        <li>On forme des <strong>groupes emboîtés</strong> (comme des boîtes dans des boîtes). Exemple : le chat a des poils et des mamelles (groupe des mammifères), qui est dans le groupe des animaux à 4 membres, qui est dans le groupe des vertébrés (squelette interne).</li>
        <li>La chauve-souris a des poils et des mamelles : c'est un <strong>mammifère</strong>, pas un oiseau. La baleine et le dauphin sont aussi des mammifères, pas des poissons.</li>
        <li>Plus deux espèces partagent d'attributs, plus elles sont <strong>proches parentes</strong> : elles ont un ancêtre commun récent.</li>
      </ul>
      <p><strong>Pièges</strong> : « vit dans l'eau », « vole » ou « mange de la viande » ne sont pas des critères de classification. On ne fait pas de groupe des « invertébrés » (on ne classe pas sur une absence).</p>

      <h4>La cellule, unité du vivant</h4>
      <p>Tous les êtres vivants sont constitués d'une ou de plusieurs <strong>cellules</strong>, visibles au <strong>microscope</strong>. Certains n'ont qu'une cellule (bactéries, levures) : ce sont des êtres <strong>unicellulaires</strong>. Les autres sont <strong>pluricellulaires</strong> (notre corps a des milliers de milliards de cellules).</p>
      <ul>
        <li>Une cellule animale comporte une <strong>membrane</strong> (enveloppe), du <strong>cytoplasme</strong> (contenu) et en général un <strong>noyau</strong>.</li>
        <li>Une cellule végétale a en plus une <strong>paroi</strong> rigide autour de la membrane, et souvent des <strong>chloroplastes</strong> verts (qui contiennent la chlorophylle).</li>
      </ul>
      <p><strong>Utiliser le microscope</strong> : commencer par le plus faible grossissement ; grossissement total = grossissement de l'oculaire × grossissement de l'objectif (10 × 40 = 400). Le dessin d'observation se fait au crayon, avec un titre, des légendes et le grossissement.</p>
    `},
    {id: "nutrition", title: "La nutrition des végétaux et des animaux", content: `
      <h4>Les besoins des végétaux verts</h4>
      <p>Une plante verte fabrique elle-même sa matière : c'est un <strong>producteur</strong> (on dit aussi producteur primaire). Pour cela elle a besoin de :</p>
      <ul>
        <li><strong>eau</strong> et <strong>sels minéraux</strong>, puisés dans le sol par les <strong>racines</strong> ;</li>
        <li><strong>dioxyde de carbone</strong> (CO<sub>2</sub>), un gaz de l'air, qui entre par les feuilles ;</li>
        <li><strong>lumière</strong>, captée par la chlorophylle des feuilles.</li>
      </ul>
      <p>Grâce à la lumière, la plante transforme ces éléments en <strong>matière organique</strong> (sucres, amidon) et rejette du <strong>dioxygène</strong>. Ce n'est pas le sol qui « nourrit » la plante : il fournit seulement l'eau et les sels minéraux. Une plante à l'obscurité finit par jaunir et mourir.</p>

      <h4>Les besoins des animaux</h4>
      <p>Les animaux ne peuvent pas fabriquer leur matière à partir de matière minérale : ils doivent <strong>manger d'autres êtres vivants</strong> (ou leurs produits). Ce sont des <strong>consommateurs</strong>.</p>
      <ul>
        <li><strong>Régime alimentaire</strong> : herbivore (végétaux : lapin, vache), carnivore (animaux : renard, chouette), omnivore (les deux : sanglier, humain). Certains changent de régime selon la saison ou l'âge (le têtard est herbivore, la grenouille carnivore).</li>
        <li>Les animaux ont aussi besoin d'<strong>eau</strong> et de <strong>dioxygène</strong> (respiration).</li>
      </ul>

      <h4>Les chaînes et réseaux alimentaires</h4>
      <p>Une <strong>chaîne alimentaire</strong> montre « qui est mangé par qui ». La flèche se lit « <strong>est mangé par</strong> » : elle part de l'aliment vers le mangeur.</p>
      <p>Exemple : herbe → criquet → grenouille → héron.</p>
      <ul>
        <li>Une chaîne commence <strong>toujours par un végétal</strong> (producteur).</li>
        <li>Plusieurs chaînes reliées forment un <strong>réseau alimentaire</strong>.</li>
        <li>Les <strong>décomposeurs</strong> (vers de terre, champignons, bactéries) transforment les restes et les cadavres en <strong>matière minérale</strong> que les plantes réutilisent : la matière <strong>circule</strong> dans l'écosystème.</li>
      </ul>
      <p><strong>Piège</strong> : ne pas inverser la flèche. « Herbe → lapin » veut dire que l'herbe est mangée par le lapin.</p>

      <h4>Matière organique et matière minérale</h4>
      <ul>
        <li><strong>Matière minérale</strong> : eau, sels minéraux, CO<sub>2</sub>, roches.</li>
        <li><strong>Matière organique</strong> : produite par les êtres vivants (feuilles, bois, viande, sucre).</li>
      </ul>
      <p><strong>En contrôle</strong> : citer les besoins d'une plante, interpréter une expérience (une plante privée de lumière ou d'eau), construire une chaîne alimentaire avec le bon sens des flèches, expliquer le rôle des décomposeurs.</p>
    `},
    {id: "alimentation-humaine", title: "L'alimentation humaine et les micro-organismes", content: `
      <h4>D'où viennent nos aliments ?</h4>
      <ul>
        <li>Origine <strong>végétale</strong> : fruits, légumes, céréales (pain, pâtes), huile d'olive, sucre (betterave, canne).</li>
        <li>Origine <strong>animale</strong> : viande, poisson, œufs, lait, fromage, beurre, miel.</li>
        <li>Origine <strong>minérale</strong> : eau, sel.</li>
      </ul>
      <p>Les aliments que nous mangeons sont souvent <strong>transformés</strong> : le pain vient du blé (farine + eau + levure), le fromage et le yaourt viennent du lait.</p>

      <h4>Le rôle des micro-organismes</h4>
      <p>Les <strong>micro-organismes</strong> sont des êtres vivants microscopiques (bactéries, levures, moisissures). Certains sont <strong>utiles</strong> pour fabriquer des aliments :</p>
      <ul>
        <li>les <strong>bactéries lactiques</strong> transforment le lait en <strong>yaourt</strong> (le lait devient plus épais et acide) ;</li>
        <li>la <strong>levure</strong> fait gonfler la pâte à pain (elle produit un gaz, le dioxyde de carbone) ;</li>
        <li>des moisissures sont utilisées pour certains fromages (roquefort).</li>
      </ul>
      <p>Ces transformations s'appellent des <strong>fermentations</strong>. Les micro-organismes ont besoin d'une température douce (environ 37 à 45 °C pour le yaourt) : à la chaleur excessive ils meurent, au froid ils agissent très lentement.</p>

      <h4>Conserver les aliments</h4>
      <p>D'autres micro-organismes <strong>abîment les aliments</strong> ou rendent malade. Pour conserver, on les empêche de se développer :</p>
      <ul>
        <li><strong>par le froid</strong> : réfrigérateur (environ 4 °C, ralentit leur développement), congélateur (-18 °C, les bloque mais ne les tue pas) ;</li>
        <li><strong>par la chaleur</strong> : pasteurisation (lait), stérilisation (conserves en boîte) ;</li>
        <li><strong>en retirant l'eau</strong> : séchage, déshydratation (fruits secs, pâtes) ;</li>
        <li><strong>avec du sel ou du sucre</strong> : salaison (jambon), confiture ;</li>
        <li><strong>sans air</strong> : emballage sous vide, conserve.</li>
      </ul>
      <p>Il faut respecter la <strong>date limite de consommation</strong> et la chaîne du froid (ne pas recongeler un aliment décongelé). Se laver les mains avant de cuisiner limite les microbes.</p>

      <h4>Une alimentation équilibrée</h4>
      <p>Le corps a besoin d'aliments variés : ils fournissent l'<strong>énergie</strong> (sucres, graisses), les <strong>matériaux</strong> pour grandir (protéines : viande, œufs, légumineuses, laitages) et des <strong>vitamines et sels minéraux</strong> (fruits et légumes, calcium du lait). Les besoins dépendent de l'âge et de l'activité. Il faut boire de l'eau et limiter le sucre, le sel et le gras.</p>
      <p><strong>Piège</strong> : tous les microbes ne sont pas dangereux ; le congélateur ne tue pas les micro-organismes.</p>
    `},
    {id: "developpement-reproduction", title: "Le développement et la reproduction des êtres vivants", content: `
      <h4>Le développement des animaux</h4>
      <ul>
        <li><strong>Développement direct</strong> : le jeune ressemble à l'adulte en plus petit (chat, humain). Il grandit progressivement.</li>
        <li><strong>Développement avec métamorphose</strong> : le jeune (la <strong>larve</strong>) ne ressemble pas à l'adulte. Exemples : têtard → grenouille ; chenille → chrysalide → papillon. La métamorphose est un changement brutal de forme.</li>
        <li>Certains animaux à squelette externe (insectes, crabes) grandissent par <strong>mues</strong> successives : ils changent d'enveloppe.</li>
      </ul>

      <h4>La reproduction sexuée des animaux</h4>
      <p>Elle fait intervenir un mâle et une femelle. Le mâle produit des <strong>spermatozoïdes</strong>, la femelle des <strong>ovules</strong> : ce sont les <strong>cellules reproductrices</strong>. Leur union s'appelle la <strong>fécondation</strong> ; elle donne une <strong>cellule-œuf</strong> qui se développe en nouvel individu.</p>
      <ul>
        <li>Fécondation <strong>externe</strong> (dans l'eau, hors du corps : poissons, grenouilles) ou <strong>interne</strong> (dans le corps de la femelle : mammifères, oiseaux, reptiles).</li>
        <li>Animaux <strong>ovipares</strong> : ils pondent des œufs (poule, tortue). <strong>Vivipares</strong> : le petit se développe dans le ventre de la mère et naît (chienne, femme).</li>
      </ul>

      <h4>La reproduction des plantes à fleurs</h4>
      <ul>
        <li>La <strong>fleur</strong> contient les organes reproducteurs : les <strong>étamines</strong> produisent le <strong>pollen</strong> (cellules mâles), le <strong>pistil</strong> contient les <strong>ovules</strong>.</li>
        <li>La <strong>pollinisation</strong> est le transport du pollen jusqu'au pistil, par le <strong>vent</strong> ou par les <strong>insectes</strong> (abeilles).</li>
        <li>Après la fécondation, le pistil devient le <strong>fruit</strong> et les ovules deviennent les <strong>graines</strong>.</li>
        <li>La graine germe (<strong>germination</strong>) si elle a de l'eau, de l'air et une température favorable ; elle donne une nouvelle plante.</li>
        <li>Les graines sont dispersées par le vent (pissenlit), les animaux (fruits mangés, graines accrochées aux poils) ou l'eau.</li>
      </ul>
      <p><strong>Piège</strong> : pour un scientifique, la tomate, la courgette ou la noisette sont des fruits (ils contiennent des graines).</p>

      <h4>La reproduction asexuée (végétative)</h4>
      <p>Une plante peut aussi donner un nouvel individu à partir d'un morceau d'elle-même, sans fleur ni graine : <strong>bouturage</strong> (une tige plantée fait des racines), <strong>stolons</strong> (fraisier), <strong>tubercules</strong> (pomme de terre), bulbes. Les nouveaux individus sont identiques à la plante mère.</p>

      <h4>La puberté chez l'être humain</h4>
      <p>La <strong>puberté</strong> (entre 9 et 15 ans environ, chacun à son rythme) est la période où le corps change et où les organes reproducteurs commencent à fonctionner : poussée de croissance, apparition de poils, mue de la voix chez les garçons, développement des seins et début des règles chez les filles, début de la production de spermatozoïdes chez les garçons. Ces changements sont commandés par des <strong>hormones</strong>.</p>
    `},
    {id: "terre-systeme-solaire", title: "La Terre dans le système solaire", content: `
      <h4>Le système solaire</h4>
      <p>Le <strong>Soleil</strong> est une <strong>étoile</strong> : il produit sa propre lumière. Autour de lui tournent <strong>8 planètes</strong>, dans l'ordre : Mercure, Vénus, <strong>Terre</strong>, Mars (planètes rocheuses ou telluriques), puis Jupiter, Saturne, Uranus, Neptune (planètes gazeuses, géantes). Moyen mnémotechnique : « Me Voici Toute Mignonne, Je Suis Une Nébuleuse ».</p>
      <p>Les planètes ne produisent pas de lumière : elles <strong>réfléchissent</strong> celle du Soleil. La <strong>Lune</strong> est le <strong>satellite naturel</strong> de la Terre : elle tourne autour de la Terre en environ <strong>27 jours</strong> (un cycle des phases dure environ 29,5 jours).</p>
      <p>La Terre est la seule planète connue où l'on trouve de l'<strong>eau liquide</strong> en abondance et la <strong>vie</strong> : sa distance au Soleil lui donne une température ni trop chaude ni trop froide, et elle possède une atmosphère.</p>

      <h4>La rotation : le jour et la nuit</h4>
      <p>La Terre tourne sur elle-même autour d'un <strong>axe</strong> passant par les pôles, d'ouest en est, en <strong>24 heures</strong> environ : c'est la <strong>rotation</strong>. La moitié tournée vers le Soleil est éclairée (jour), l'autre est dans l'ombre (nuit). C'est pour cela que le Soleil semble se lever à l'<strong>est</strong> et se coucher à l'<strong>ouest</strong>.</p>
      <p><strong>Piège</strong> : ce n'est pas le Soleil qui tourne autour de la Terre ; c'est la rotation de la Terre qui crée ce mouvement apparent.</p>

      <h4>La révolution : l'année et les saisons</h4>
      <ul>
        <li>La Terre tourne autour du Soleil en <strong>365 jours et 6 heures</strong> environ : c'est la <strong>révolution</strong> (une année). Les 6 heures en trop expliquent l'<strong>année bissextile</strong> (366 jours tous les 4 ans).</li>
        <li>L'axe de rotation de la Terre est <strong>incliné</strong> (environ 23°) et garde toujours la même direction. Selon la position sur l'orbite, un hémisphère reçoit les rayons du Soleil plus directement et plus longtemps : c'est l'<strong>été</strong> ; l'autre reçoit moins d'énergie : c'est l'<strong>hiver</strong>.</li>
        <li>Les saisons sont donc <strong>inversées</strong> entre l'hémisphère nord et l'hémisphère sud (Noël en été en Australie).</li>
        <li>Solstices (vers le 21 juin et le 21 décembre) : jour le plus long ou le plus court. Équinoxes (vers le 21 mars et le 23 septembre) : jour et nuit de durée égale.</li>
      </ul>
      <p><strong>Piège très fréquent</strong> : les saisons ne sont <strong>pas</strong> dues à la distance Terre-Soleil (la Terre est même un peu plus proche du Soleil en janvier).</p>

      <h4>Les saisons et les êtres vivants</h4>
      <p>Les êtres vivants s'adaptent aux saisons : certains arbres perdent leurs feuilles en automne, des oiseaux <strong>migrent</strong> vers des régions plus chaudes (hirondelles), certains mammifères <strong>hibernent</strong> (marmotte, hérisson), des plantes passent l'hiver sous forme de graines ou de bulbes.</p>
    `},
    {id: "terre-environnement", title: "Une planète active, les milieux et l'action humaine", content: `
      <h4>Les phénomènes géologiques</h4>
      <p>La Terre est une planète <strong>active</strong>. Sa surface est découpée en grandes <strong>plaques</strong> qui bougent très lentement (quelques centimètres par an).</p>
      <ul>
        <li><strong>Volcans</strong> : du <strong>magma</strong> (roche fondue venue des profondeurs) monte et sort en surface sous forme de <strong>lave</strong>, de gaz et de cendres. Volcans <strong>effusifs</strong> (lave fluide qui coule, comme à La Réunion) ou <strong>explosifs</strong> (lave visqueuse, explosions, nuées ardentes, comme la Montagne Pelée en Martinique en 1902).</li>
        <li><strong>Séismes</strong> (tremblements de terre) : des roches se cassent brusquement en profondeur ; le point de départ est le <strong>foyer</strong>, le point en surface au-dessus est l'<strong>épicentre</strong>. Ils peuvent provoquer des <strong>tsunamis</strong> s'ils ont lieu sous la mer.</li>
        <li>Les volcans et les séismes se trouvent surtout <strong>aux limites des plaques</strong>.</li>
      </ul>

      <h4>Risques et prévention</h4>
      <p>Un <strong>risque naturel</strong> existe quand un phénomène dangereux (aléa) peut toucher des populations ou des biens (enjeux). Exemples : séismes, éruptions, inondations, tempêtes, cyclones. On ne peut pas les empêcher mais on peut <strong>réduire leurs effets</strong> : surveillance (sismomètres, stations météo), constructions adaptées (normes parasismiques), plans d'évacuation, consignes (en cas de séisme, se mettre sous une table solide, loin des fenêtres).</p>

      <h4>Le paysage et les milieux de vie</h4>
      <ul>
        <li>Un paysage est façonné par l'<strong>érosion</strong> (l'eau, le vent, le gel usent les roches), le transport et le dépôt de sédiments, et par l'action humaine.</li>
        <li>Un <strong>écosystème</strong> est formé d'un <strong>milieu de vie</strong> (sol, eau, climat) et des <strong>êtres vivants</strong> qui y vivent et interagissent (forêt, mare, haie).</li>
        <li>La répartition des êtres vivants dépend des conditions du milieu : lumière, humidité, température. Exemple : les mousses dans les endroits humides et ombragés.</li>
      </ul>

      <h4>L'être humain et l'environnement</h4>
      <p>Les humains utilisent des <strong>ressources</strong> : eau, sol, roches, bois, énergies. Leurs activités modifient les milieux :</p>
      <ul>
        <li>effets négatifs : pollution de l'eau et de l'air, déforestation, bétonnage, surpêche, espèces envahissantes, réchauffement climatique, déchets plastiques ; ils réduisent la <strong>biodiversité</strong> ;</li>
        <li>actions positives : parcs naturels et réserves, replantation de haies, tri et recyclage des déchets, économies d'eau et d'énergie, transports moins polluants.</li>
      </ul>
      <p><strong>En contrôle</strong> : savoir légender un volcan (chambre magmatique, cheminée, cratère, coulée de lave), distinguer foyer et épicentre, expliquer un risque et une mesure de prévention, donner un exemple d'impact humain et une solution.</p>
    `},
    {id: "objets-techniques", title: "Matériaux et objets techniques", content: `
      <h4>Qu'est-ce qu'un objet technique ?</h4>
      <p>Un <strong>objet technique</strong> est fabriqué par l'être humain pour répondre à un <strong>besoin</strong>. Sa <strong>fonction d'usage</strong> dit « à quoi il sert ». Exemple : un vélo sert à se déplacer ; une lampe torche sert à éclairer.</p>
      <ul>
        <li>Les <strong>fonctions techniques</strong> sont les solutions qui permettent d'assurer la fonction d'usage : sur un vélo, les freins permettent de ralentir, la chaîne transmet le mouvement des pédales à la roue.</li>
        <li>Un objet peut avoir des <strong>fonctions d'estime</strong> (couleur, forme, marque : ce qui plaît).</li>
      </ul>

      <h4>L'évolution des objets</h4>
      <p>Les objets évoluent au cours du temps grâce aux <strong>progrès techniques</strong>, aux nouveaux matériaux, aux nouvelles sources d'énergie et aux besoins de la société. Exemple : la draisienne (1817, sans pédales) → le vélocipède avec pédales sur la roue avant → la bicyclette à chaîne → le vélo électrique. On peut classer des objets sur une <strong>frise chronologique</strong>.</p>

      <h4>Les familles de matériaux</h4>
      <table>
        <tr><th>Famille</th><th>Exemples</th><th>Propriétés</th></tr>
        <tr><td>Métaux</td><td>fer, acier, aluminium, cuivre</td><td>solides, conducteurs d'électricité et de chaleur</td></tr>
        <tr><td>Matières plastiques</td><td>PVC, polystyrène, PET</td><td>légers, isolants, faciles à mouler, fabriqués à partir du pétrole</td></tr>
        <tr><td>Bois et dérivés</td><td>chêne, pin, contreplaqué, carton</td><td>renouvelables, isolants</td></tr>
        <tr><td>Verre et céramiques</td><td>verre, porcelaine, terre cuite</td><td>durs, fragiles, résistent à la chaleur</td></tr>
        <tr><td>Matériaux organiques et textiles</td><td>coton, laine, cuir</td><td>souples, d'origine animale ou végétale</td></tr>
      </table>
      <p>On choisit un matériau selon ses <strong>propriétés</strong> (dureté, masse, résistance, conductivité, transparence), son <strong>coût</strong> et son <strong>impact sur l'environnement</strong>. Exemple : une casserole en métal (conduit la chaleur) avec un manche en plastique ou en bois (isolant, pour ne pas se brûler).</p>

      <h4>Environnement et recyclage</h4>
      <p>Fabriquer un objet consomme des <strong>matières premières</strong> et de l'énergie. En fin de vie, on peut <strong>réparer</strong>, <strong>réutiliser</strong> ou <strong>recycler</strong> (verre, aluminium, papier, certains plastiques). Le tri des déchets permet le recyclage.</p>

      <h4>Fonctionnement, information et programmation</h4>
      <ul>
        <li>Un objet automatique suit une <strong>chaîne d'information</strong> : <strong>capteur</strong> (acquérir : détecteur de mouvement) → <strong>traitement</strong> (une carte programmée décide) → <strong>action</strong> (une lampe s'allume).</li>
        <li>Un <strong>algorithme</strong> est une suite d'instructions précises pour résoudre un problème. Un <strong>programme</strong> est un algorithme écrit dans un langage compris par une machine (par exemple avec des blocs dans Scratch : « si ... alors ... sinon », « répéter 10 fois »).</li>
        <li>Pour représenter un objet : croquis, schéma, dessin en <strong>modélisation 3D</strong> sur ordinateur.</li>
      </ul>
    `}
  ],
  periods: [
    {"id":"p1","label":"Chapitre 1 : Le vivant et sa classification","dates":"Sep–Oct","themeIds":["classification-cellule"]},
    {"id":"p2","label":"Chapitre 2 : États de la matière","dates":"Oct–Nov","themeIds":["etats-matiere","masse-volume-melanges"]},
    {"id":"p3","label":"Chapitre 3 : Se nourrir","dates":"Nov–Déc","themeIds":["nutrition","alimentation-humaine"]},
    {"id":"p4","label":"Chapitre 4 : Mouvement et énergie","dates":"Jan–Fév","themeIds":["mouvement","energie-signaux"]},
    {"id":"p5","label":"Chapitre 5 : Objets techniques","dates":"Fév–Mars","themeIds":["objets-techniques"]},
    {"id":"p6","label":"Chapitre 6 : Développement et reproduction","dates":"Mars–Avr","themeIds":["developpement-reproduction"]},
    {"id":"p7","label":"Chapitre 7 : La planète Terre","dates":"Mai–Juin","themeIds":["terre-systeme-solaire","terre-environnement"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["etats-matiere","masse-volume-melanges","mouvement","energie-signaux","classification-cellule","nutrition","alimentation-humaine","developpement-reproduction","terre-systeme-solaire","terre-environnement","objets-techniques"]}
  ]
};
