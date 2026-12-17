// SVT 5e (programme cycle 4, 2015 modifié 2020) : progression la plus courante en 5e
COURS["svt-5e"] = {
  label: "SVT 5e",
  shortLabel: "SVT",
  icon: "🧬",
  level: "5e",
  color: "sciences",
  cardClass: "sciences",
  themeClass: "sciences-theme",
  badgeClass: "badge-cm2-s",
  desc: "Respiration, circulation, effort physique, puberté, érosion, sédimentation, fossiles et écosystèmes",
  themes: [
    {id: "respiration-milieux", title: "La respiration des êtres vivants selon leur milieu", content: `
      <h4>Respirer, c'est quoi ?</h4>
      <p>Tous les êtres vivants (animaux et végétaux) <strong>respirent</strong>, de jour comme de nuit. Respirer, c'est <strong>prélever du dioxygène (O<sub>2</sub>)</strong> dans le milieu et <strong>rejeter du dioxyde de carbone (CO<sub>2</sub>)</strong>. Ces échanges s'appellent des <strong>échanges gazeux respiratoires</strong>.</p>
      <ul>
        <li>Dans l'<strong>air</strong>, il y a environ 21 % de dioxygène : c'est un milieu riche en O<sub>2</sub>.</li>
        <li>Dans l'<strong>eau</strong>, le dioxygène est <strong>dissous</strong> en très petite quantité (environ 30 fois moins que dans l'air). Une eau froide et agitée contient plus de dioxygène qu'une eau chaude et calme.</li>
      </ul>
      <h4>Les organes respiratoires</h4>
      <p>Chaque animal possède des organes adaptés à son milieu de vie :</p>
      <table>
        <tr><th>Organe</th><th>Milieu</th><th>Exemples</th></tr>
        <tr><td><strong>Poumons</strong></td><td>aérien</td><td>mammifères (y compris la baleine et le dauphin, qui remontent respirer à la surface), oiseaux, reptiles</td></tr>
        <tr><td><strong>Branchies</strong></td><td>aquatique</td><td>poissons, têtard, crabe, moule</td></tr>
        <tr><td><strong>Trachées</strong></td><td>aérien</td><td>insectes (l'air entre par des orifices appelés stigmates)</td></tr>
        <tr><td><strong>Peau</strong></td><td>humide</td><td>ver de terre, grenouille (en plus de ses poumons)</td></tr>
      </table>
      <p>Tous ces organes ont des points communs : une <strong>grande surface d'échange</strong>, une <strong>paroi très fine</strong> et de nombreux <strong>vaisseaux sanguins</strong>. Ces caractéristiques facilitent le passage des gaz.</p>
      <h4>Les végétaux respirent aussi</h4>
      <p>Les plantes respirent en permanence par toutes leurs cellules (gaz échangés surtout par les <strong>stomates</strong> des feuilles). Le jour, la <strong>photosynthèse</strong> (qui rejette du dioxygène) masque la respiration, mais celle-ci continue.</p>
      <h4>Mettre en évidence la respiration</h4>
      <ul>
        <li>L'<strong>eau de chaux</strong> se trouble en présence de dioxyde de carbone.</li>
        <li>Une <strong>sonde à dioxygène</strong> reliée à un ordinateur (ExAO) mesure la baisse du dioxygène dans un récipient fermé contenant un être vivant.</li>
        <li>Une expérience doit toujours comporter un <strong>témoin</strong> (même montage sans être vivant) pour être sûr que c'est bien l'être vivant qui est responsable du résultat.</li>
      </ul>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Les poissons ne respirent pas « l'eau » : ils prélèvent le dioxygène <strong>dissous</strong> dans l'eau.</li>
        <li>Les plantes ne « respirent pas seulement la nuit » : elles respirent tout le temps.</li>
        <li>Le comportement respiratoire varie : un poisson ouvre la bouche et fait circuler l'eau sur ses branchies, puis elle ressort par les ouïes.</li>
      </ul>
    `},
    {id: "respiration-humaine", title: "L'appareil respiratoire humain et les échanges gazeux", content: `
      <h4>Le trajet de l'air</h4>
      <p>L'air entre par le <strong>nez</strong> (ou la bouche), passe par le <strong>pharynx</strong>, le <strong>larynx</strong>, la <strong>trachée</strong>, puis les deux <strong>bronches</strong> qui se ramifient en <strong>bronchioles</strong> de plus en plus fines. Celles-ci se terminent par des millions de petits sacs : les <strong>alvéoles pulmonaires</strong>.</p>
      <h4>Les mouvements respiratoires</h4>
      <ul>
        <li><strong>Inspiration</strong> : le <strong>diaphragme</strong> (muscle sous les poumons) s'abaisse et les côtes se soulèvent ; la cage thoracique augmente de volume et l'air entre.</li>
        <li><strong>Expiration</strong> : le diaphragme remonte, les côtes s'abaissent, l'air sort.</li>
        <li>Au repos, on respire environ <strong>15 fois par minute</strong> (fréquence respiratoire).</li>
      </ul>
      <h4>Les échanges au niveau des alvéoles</h4>
      <p>La paroi des alvéoles est <strong>très fine</strong> (environ 0,001 mm) et entourée de nombreux <strong>capillaires sanguins</strong>. La surface totale des alvéoles est immense (environ 100 m², la taille d'un appartement).</p>
      <ul>
        <li>Le <strong>dioxygène</strong> passe de l'air des alvéoles vers le <strong>sang</strong>.</li>
        <li>Le <strong>dioxyde de carbone</strong> passe du sang vers l'air des alvéoles, puis il est rejeté à l'expiration.</li>
      </ul>
      <table>
        <tr><th>Gaz</th><th>Air inspiré</th><th>Air expiré</th></tr>
        <tr><td>Dioxygène</td><td>21 %</td><td>environ 16 %</td></tr>
        <tr><td>Dioxyde de carbone</td><td>0,04 %</td><td>environ 4 %</td></tr>
        <tr><td>Diazote</td><td>78 %</td><td>78 % (non utilisé)</td></tr>
      </table>
      <h4>Où va le dioxygène ?</h4>
      <p>Le sang transporte le dioxygène jusqu'à <strong>tous les organes</strong>. Dans les cellules, le dioxygène sert, avec les <strong>nutriments</strong> (comme le glucose), à produire l'<strong>énergie</strong> nécessaire au fonctionnement. Cette réaction produit du dioxyde de carbone, un <strong>déchet</strong> rapporté aux poumons par le sang.</p>
      <h4>Protéger son appareil respiratoire</h4>
      <ul>
        <li>Le <strong>tabac</strong> contient des goudrons (cancérigènes, ils encrassent les alvéoles), du <strong>monoxyde de carbone</strong> (il prend la place du dioxygène dans le sang) et de la <strong>nicotine</strong> (qui rend dépendant).</li>
        <li>La <strong>pollution de l'air</strong> (particules fines, ozone) irrite les bronches et peut provoquer de l'asthme.</li>
        <li>Les cils et le mucus des voies respiratoires piègent les poussières et les microbes.</li>
      </ul>
      <h4>À retenir pour le contrôle</h4>
      <p>Savoir légender un schéma de l'appareil respiratoire, expliquer pourquoi l'alvéole est adaptée aux échanges (surface, finesse, vascularisation) et comparer air inspiré et air expiré à partir d'un tableau.</p>
      <h4>Exercice type</h4>
      <p>« Explique pourquoi l'air expiré contient moins de dioxygène que l'air inspiré. » Réponse attendue : une partie du dioxygène de l'air est passée dans le sang au niveau des alvéoles ; le sang l'a transporté vers les organes qui l'utilisent pour produire de l'énergie. Il faut citer les chiffres du tableau (21 % puis 16 %) et employer les mots alvéole, sang, organes.</p>
    `},
    {id: "circulation", title: "Le cœur et la circulation sanguine", content: `
      <h4>Le sang</h4>
      <p>Le sang est formé d'un liquide, le <strong>plasma</strong>, et de cellules : les <strong>globules rouges</strong> (ils transportent le dioxygène grâce à l'hémoglobine), les <strong>globules blancs</strong> (défense contre les microbes) et les <strong>plaquettes</strong> (coagulation). Le plasma transporte les <strong>nutriments</strong>, le dioxyde de carbone et les déchets.</p>
      <h4>Le cœur, une double pompe</h4>
      <p>Le cœur est un <strong>muscle creux</strong> divisé en deux moitiés qui ne communiquent pas : le <strong>cœur droit</strong> et le <strong>cœur gauche</strong>. Chaque moitié comporte une <strong>oreillette</strong> (en haut) et un <strong>ventricule</strong> (en bas). Des <strong>valvules</strong> empêchent le sang de refluer : le sang circule toujours <strong>dans un seul sens</strong>.</p>
      <ul>
        <li>Le cœur se contracte environ <strong>70 fois par minute</strong> au repos : c'est la <strong>fréquence cardiaque</strong>, que l'on mesure en prenant le pouls.</li>
        <li>Attention : sur un schéma, le cœur est représenté vu de face, donc le cœur gauche est à <strong>droite</strong> du dessin.</li>
      </ul>
      <h4>Les vaisseaux sanguins</h4>
      <ul>
        <li><strong>Artères</strong> : elles partent du cœur vers les organes.</li>
        <li><strong>Veines</strong> : elles ramènent le sang des organes vers le cœur.</li>
        <li><strong>Capillaires</strong> : vaisseaux très fins dans les organes, où ont lieu les échanges avec les cellules.</li>
      </ul>
      <h4>Une double circulation</h4>
      <ul>
        <li><strong>Petite circulation (pulmonaire)</strong> : cœur droit, artère pulmonaire, poumons (le sang se charge en O<sub>2</sub> et perd son CO<sub>2</sub>), veines pulmonaires, cœur gauche.</li>
        <li><strong>Grande circulation (générale)</strong> : cœur gauche, aorte, organes (le sang dépose O<sub>2</sub> et nutriments, récupère CO<sub>2</sub> et déchets), veines caves, cœur droit.</li>
      </ul>
      <p>Le sang riche en dioxygène est souvent coloré en <strong>rouge</strong> sur les schémas, le sang pauvre en dioxygène en <strong>bleu</strong> (en réalité il reste rouge plus sombre).</p>
      <h4>Les organes et le sang</h4>
      <p>Les nutriments viennent de l'<strong>intestin grêle</strong> (digestion), le dioxygène des <strong>poumons</strong>. Les déchets comme l'urée sont filtrés par les <strong>reins</strong>, le CO<sub>2</sub> est rejeté par les poumons. Le sang fait donc le lien entre les organes.</p>
      <h4>Découverte historique</h4>
      <p>En <strong>1628</strong>, le médecin anglais <strong>William Harvey</strong> démontre que le sang circule en circuit fermé, poussé par le cœur.</p>
      <h4>Santé</h4>
      <p>Le tabac, la sédentarité, une alimentation trop grasse ou salée favorisent les <strong>maladies cardiovasculaires</strong> (infarctus quand une artère du cœur se bouche). L'activité physique régulière renforce le cœur.</p>
    `},
    {id: "effort", title: "L'effort physique, les besoins des muscles et la santé", content: `
      <h4>Ce qui change pendant un effort</h4>
      <p>Quand on fait un effort (course, natation...), on observe que plusieurs paramètres augmentent :</p>
      <ul>
        <li>la <strong>fréquence respiratoire</strong> (nombre de respirations par minute) et le <strong>volume d'air</strong> inspiré à chaque mouvement ;</li>
        <li>la <strong>fréquence cardiaque</strong> (nombre de battements par minute) et le volume de sang envoyé à chaque battement ;</li>
        <li>la consommation de <strong>dioxygène</strong> et la production de <strong>dioxyde de carbone</strong> ;</li>
        <li>la température du corps (d'où la transpiration).</li>
      </ul>
      <h4>Pourquoi ?</h4>
      <p>Les <strong>muscles</strong> en activité ont besoin de plus d'<strong>énergie</strong>. Pour la produire, leurs cellules consomment davantage de <strong>dioxygène</strong> et de <strong>nutriments</strong> (glucose). L'augmentation des rythmes respiratoire et cardiaque permet d'<strong>apporter plus vite</strong> ces éléments aux muscles par le sang et d'éliminer plus de CO<sub>2</sub>. Ces réglages sont commandés automatiquement par le <strong>système nerveux</strong>.</p>
      <h4>Les limites de l'effort</h4>
      <ul>
        <li>La consommation de dioxygène ne peut pas augmenter à l'infini : elle atteint un maximum appelé <strong>VO<sub>2</sub> max</strong>. Un sportif entraîné a un VO<sub>2</sub> max plus élevé.</li>
        <li>Fréquence cardiaque maximale approximative : <strong>220 moins l'âge</strong> (environ 208 battements par minute à 12 ans).</li>
        <li>Un sportif entraîné a une fréquence cardiaque de repos plus basse et récupère plus vite.</li>
      </ul>
      <h4>Lire un graphique</h4>
      <p>Au contrôle, on donne souvent une courbe de fréquence cardiaque avant, pendant et après un effort. Il faut <strong>décrire</strong> (« au repos la fréquence est de 70 battements/min, pendant l'effort elle monte à 150, puis redescend en 5 minutes ») puis <strong>expliquer</strong> en lien avec les besoins des muscles.</p>
      <h4>Une bonne hygiène de vie</h4>
      <ul>
        <li><strong>Échauffement</strong> avant l'effort, <strong>hydratation</strong> pendant, <strong>récupération</strong> et étirements après.</li>
        <li>Une <strong>alimentation équilibrée</strong> fournit l'énergie (féculents) et les matériaux (protéines) des muscles.</li>
        <li>Un <strong>sommeil</strong> suffisant (9 à 10 heures à cet âge) permet la récupération.</li>
        <li>Recommandation pour les jeunes : au moins <strong>1 heure d'activité physique par jour</strong>.</li>
      </ul>
      <h4>Le dopage</h4>
      <p>Le <strong>dopage</strong> consiste à prendre des substances interdites pour améliorer ses performances (par exemple l'<strong>EPO</strong>, qui augmente le nombre de globules rouges). C'est de la triche et c'est dangereux : problèmes cardiaques, caillots sanguins, dépendance.</p>
      <h4>Piège fréquent</h4>
      <p>Ce ne sont pas les poumons qui « fabriquent » l'énergie : l'énergie est produite <strong>dans les cellules des muscles</strong>, grâce au dioxygène et aux nutriments apportés par le sang.</p>
    `},
    {id: "puberte", title: "La puberté et la transformation du corps", content: `
      <h4>Qu'est-ce que la puberté ?</h4>
      <p>La <strong>puberté</strong> est la période pendant laquelle le corps de l'enfant se transforme pour devenir un corps d'adulte, <strong>capable de se reproduire</strong>. Elle commence en général entre <strong>10 et 14 ans</strong>, un peu plus tôt chez les filles que chez les garçons, et dure plusieurs années. Chacun a son propre rythme : c'est normal.</p>
      <h4>Les transformations</h4>
      <table>
        <tr><th>Chez les deux</th><th>Chez la fille</th><th>Chez le garçon</th></tr>
        <tr><td>Poussée de croissance, poils aux aisselles et au pubis, transpiration, acné possible, changements d'humeur</td><td>Développement des seins, élargissement du bassin, premières <strong>règles</strong></td><td>Mue de la voix, barbe, développement des muscles et des organes génitaux, premières <strong>éjaculations</strong></td></tr>
      </table>
      <p>On parle de <strong>caractères sexuels secondaires</strong> pour ces changements visibles. Les <strong>caractères sexuels primaires</strong> sont les organes reproducteurs présents dès la naissance.</p>
      <h4>Le rôle des hormones</h4>
      <p>La puberté est déclenchée par le <strong>cerveau</strong> (une glande appelée <strong>hypophyse</strong>) qui envoie des messages chimiques, les <strong>hormones</strong>, transportées par le sang vers les organes reproducteurs.</p>
      <ul>
        <li>Les <strong>testicules</strong> se mettent à fabriquer des <strong>spermatozoïdes</strong> (en continu, toute la vie) et une hormone, la <strong>testostérone</strong>.</li>
        <li>Les <strong>ovaires</strong> commencent à libérer un <strong>ovule</strong> environ tous les 28 jours (ovulation) et produisent des hormones, les <strong>œstrogènes</strong> et la <strong>progestérone</strong>.</li>
      </ul>
      <h4>Les appareils reproducteurs</h4>
      <ul>
        <li><strong>Femme</strong> : ovaires, trompes, utérus, vagin.</li>
        <li><strong>Homme</strong> : testicules, spermiductes, prostate et vésicules séminales (liquide du sperme), urètre, pénis.</li>
      </ul>
      <h4>Les règles</h4>
      <p>Chaque mois, la paroi de l'utérus s'épaissit pour accueillir un éventuel embryon. S'il n'y a pas de fécondation, cette paroi se détruit et s'écoule avec un peu de sang : ce sont les <strong>règles</strong>, qui durent 3 à 7 jours. Le cycle dure en moyenne 28 jours mais peut être irrégulier au début.</p>
      <h4>Hygiène et respect</h4>
      <ul>
        <li>Toilette quotidienne, changement régulier des protections pendant les règles.</li>
        <li>Chacun se transforme à son rythme : se moquer du corps des autres est une forme de harcèlement.</li>
        <li>Le corps de chacun lui appartient : le <strong>consentement</strong> est indispensable. En cas de problème, on peut en parler à un adulte de confiance, à l'infirmière scolaire.</li>
      </ul>
      <h4>À retenir</h4>
      <p>La puberté rend le corps capable de se reproduire grâce au fonctionnement des organes reproducteurs, sous le contrôle d'hormones commandées par le cerveau.</p>
    `},
    {id: "erosion-sedimentation", title: "Érosion, transport et sédimentation : les paysages changent", content: `
      <h4>Les paysages se modifient</h4>
      <p>Les paysages ne sont pas figés : ils sont lentement transformés par l'eau, le vent, la glace et les êtres vivants. Ces transformations se déroulent en trois étapes.</p>
      <h4>1. L'érosion</h4>
      <p>L'<strong>érosion</strong> est la <strong>dégradation des roches</strong> en morceaux plus petits.</p>
      <ul>
        <li><strong>Action de l'eau</strong> : la pluie et les rivières usent les roches ; l'eau légèrement acide dissout le <strong>calcaire</strong> (formation de grottes).</li>
        <li><strong>Gel</strong> : l'eau qui gèle dans les fissures augmente de volume et fait éclater la roche (cryoclastie).</li>
        <li><strong>Vent</strong> : il projette des grains de sable qui usent les roches.</li>
        <li><strong>Êtres vivants</strong> : les racines fissurent les roches.</li>
      </ul>
      <p>Les débris obtenus sont des <strong>sédiments</strong> : blocs, galets, graviers, sables, argiles (du plus gros au plus fin).</p>
      <h4>2. Le transport</h4>
      <p>Les sédiments sont <strong>transportés</strong> par les cours d'eau (surtout), le vent, les glaciers. Plus le courant est <strong>rapide</strong>, plus il peut transporter de <strong>gros éléments</strong>. Pendant le transport, les débris s'usent et s'arrondissent : un galet bien rond a voyagé longtemps.</p>
      <h4>3. La sédimentation</h4>
      <p>Quand le courant ralentit (plaine, embouchure, lac, mer), les sédiments se <strong>déposent</strong> : c'est la <strong>sédimentation</strong>. Les plus gros se déposent en premier, les plus fins (argiles) en dernier, loin et dans les eaux calmes. Les dépôts forment des <strong>couches horizontales</strong> superposées appelées <strong>strates</strong>.</p>
      <h4>Des sédiments aux roches sédimentaires</h4>
      <p>Avec le temps et l'empilement, les sédiments se tassent et se cimentent : ils deviennent des <strong>roches sédimentaires</strong>.</p>
      <ul>
        <li>sable → <strong>grès</strong> ; argile → <strong>argilite</strong> ; galets cimentés → <strong>conglomérat</strong> ;</li>
        <li>coquilles et squelettes calcaires → <strong>calcaire</strong> (il fait effervescence avec l'acide chlorhydrique dilué).</li>
      </ul>
      <h4>Lire des strates</h4>
      <p><strong>Principe de superposition</strong> : dans une série de couches non déformées, une couche est <strong>plus récente</strong> que celle qu'elle recouvre. La couche du bas est la plus ancienne.</p>
      <h4>L'Homme et l'érosion</h4>
      <p>La déforestation, l'agriculture intensive ou la construction de barrages modifient l'érosion. Les <strong>risques</strong> associés : glissements de terrain, recul des falaises, inondations. On aménage (plantations, enrochements) pour limiter ces risques.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Ne pas confondre érosion (destruction) et sédimentation (dépôt).</li>
        <li>Ces phénomènes sont <strong>très lents</strong> à l'échelle humaine, mais un orage ou une crue peut accélérer brutalement l'érosion.</li>
      </ul>
    `},
    {id: "fossiles", title: "Les fossiles et l'histoire de la Terre", content: `
      <h4>Qu'est-ce qu'un fossile ?</h4>
      <p>Un <strong>fossile</strong> est un <strong>reste</strong> (coquille, os, dent) ou une <strong>trace</strong> (empreinte, terrier, pas) d'un être vivant ancien, conservé dans une roche, le plus souvent une <strong>roche sédimentaire</strong>.</p>
      <h4>Comment se forme un fossile ?</h4>
      <ul>
        <li>Un être vivant meurt et est <strong>rapidement recouvert</strong> de sédiments (vase, sable), ce qui le protège des charognards et de la décomposition.</li>
        <li>Les parties molles disparaissent ; les parties dures (squelette, coquille) restent.</li>
        <li>Les sédiments deviennent une roche, et les parties dures sont peu à peu remplacées par des minéraux : c'est la <strong>fossilisation</strong>, qui dure des milliers à des millions d'années.</li>
      </ul>
      <p>La fossilisation est <strong>rare</strong> : la grande majorité des êtres vivants ne laissent aucun fossile.</p>
      <h4>Ce que nous apprennent les fossiles</h4>
      <ul>
        <li><strong>Les anciens milieux</strong> : un fossile de corail ou d'ammonite indique que la région était autrefois recouverte par la <strong>mer</strong>. On compare avec les êtres vivants actuels : c'est le <strong>principe d'actualisme</strong> (« le présent est la clé du passé »).</li>
        <li><strong>L'âge relatif des roches</strong> : certains fossiles n'ont vécu que pendant une courte période sur une grande surface ; ce sont des <strong>fossiles stratigraphiques</strong> qui permettent de dater les couches (exemple : les ammonites, les trilobites).</li>
        <li><strong>Les espèces disparues</strong> et l'histoire du vivant : les espèces changent au cours du temps.</li>
      </ul>
      <h4>Les grandes étapes de l'histoire de la Terre</h4>
      <table>
        <tr><th>Repère</th><th>Date approximative</th></tr>
        <tr><td>Formation de la Terre</td><td>4,6 milliards d'années</td></tr>
        <tr><td>Premières traces de vie (bactéries)</td><td>3,8 à 3,5 milliards d'années</td></tr>
        <tr><td>Ère primaire : trilobites, premiers poissons, sortie des eaux</td><td>541 à 252 millions d'années</td></tr>
        <tr><td>Ère secondaire : dinosaures, ammonites</td><td>252 à 66 millions d'années</td></tr>
        <tr><td>Crise biologique : disparition des dinosaures non aviens</td><td>66 millions d'années</td></tr>
        <tr><td>Ère tertiaire puis quaternaire : essor des mammifères, puis genre <em>Homo</em></td><td>66 millions d'années à aujourd'hui</td></tr>
      </table>
      <p>Les limites entre les ères correspondent à des <strong>crises biologiques</strong> : disparitions massives d'espèces (par exemple à la fin du secondaire, probablement à cause de la chute d'une météorite et d'un volcanisme intense).</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Les humains n'ont <strong>jamais vécu en même temps</strong> que les dinosaures non aviens.</li>
        <li>Les oiseaux actuels sont des descendants de dinosaures.</li>
        <li>Une roche volcanique ne contient presque jamais de fossiles.</li>
      </ul>
    `},
    {id: "ecosystemes", title: "Les écosystèmes, la biodiversité et l'action de l'Homme", content: `
      <h4>Un écosystème</h4>
      <p>Un <strong>écosystème</strong> est formé d'un <strong>milieu de vie</strong> (sol, eau, climat, lumière) et de l'ensemble des <strong>êtres vivants</strong> qui y vivent et interagissent. Exemples : une forêt, une mare, une prairie.</p>
      <ul>
        <li>Les <strong>facteurs du milieu</strong> (température, humidité, lumière) influencent la répartition des êtres vivants : certaines plantes ne poussent qu'à l'ombre, d'autres qu'en plein soleil.</li>
        <li>La <strong>biodiversité</strong> est la diversité des êtres vivants : diversité des écosystèmes, des espèces et des individus au sein d'une espèce.</li>
      </ul>
      <h4>Les relations entre êtres vivants</h4>
      <ul>
        <li><strong>Relations alimentaires</strong> : une <strong>chaîne alimentaire</strong> se lit avec des flèches qui signifient « est mangé par ». Exemple : herbe → criquet → grenouille → héron. Plusieurs chaînes reliées forment un <strong>réseau trophique</strong>.</li>
        <li>Les <strong>producteurs</strong> (végétaux chlorophylliens) fabriquent leur matière grâce à la lumière ; les <strong>consommateurs</strong> mangent d'autres êtres vivants ; les <strong>décomposeurs</strong> (champignons, bactéries, vers de terre) transforment la matière morte en sels minéraux réutilisés par les plantes.</li>
        <li><strong>Coopération</strong> : l'abeille pollinise la fleur et se nourrit de son nectar. <strong>Parasitisme</strong> : le parasite vit aux dépens d'un hôte (tique, gui). <strong>Compétition</strong> pour la lumière, la nourriture.</li>
      </ul>
      <h4>L'action de l'Homme</h4>
      <p>Les activités humaines modifient les écosystèmes :</p>
      <ul>
        <li><strong>Destruction des milieux</strong> (déforestation, bétonisation, assèchement des zones humides) : principale cause de perte de biodiversité.</li>
        <li><strong>Pollutions</strong> : pesticides, plastiques, engrais en excès qui provoquent la prolifération d'algues dans les rivières.</li>
        <li><strong>Espèces invasives</strong> introduites par l'Homme : frelon asiatique, ragondin, jussie.</li>
        <li><strong>Surexploitation</strong> : surpêche, chasse excessive.</li>
        <li><strong>Changement climatique</strong>.</li>
      </ul>
      <h4>Protéger la biodiversité</h4>
      <ul>
        <li>Créer des <strong>espaces protégés</strong> (parcs nationaux, réserves naturelles).</li>
        <li>Recréer des <strong>corridors écologiques</strong> (haies, passages à faune) pour que les animaux circulent.</li>
        <li>Limiter les pesticides, trier ses déchets, préférer des produits locaux.</li>
        <li>Les <strong>sciences participatives</strong> permettent aux citoyens de compter les oiseaux ou les papillons.</li>
      </ul>
      <h4>Méthode : un raisonnement scientifique</h4>
      <p>Pour montrer l'effet d'un facteur (par exemple la lumière sur une plante), on réalise une expérience où l'on ne fait varier <strong>qu'un seul paramètre</strong>, en comparant avec un <strong>témoin</strong>. On formule une hypothèse, on teste, on conclut.</p>
      <h4>Exercice type</h4>
      <p>On donne un réseau alimentaire de mare et on demande ce qui se passe si les grenouilles disparaissent. Raisonnement : les criquets, qui ne sont plus mangés, deviennent plus nombreux et consomment davantage de plantes ; les hérons, privés de nourriture, deviennent moins nombreux ou partent. Une modification touche donc tout l'écosystème.</p>
    `}
  ],
  periods: [
    {"id":"p1","label":"Chapitre 1 : Respirer dans son milieu","dates":"Sep–Oct","themeIds":["respiration-milieux"]},
    {"id":"p2","label":"Chapitre 2 : Respiration et circulation","dates":"Oct–Déc","themeIds":["respiration-humaine","circulation"]},
    {"id":"p3","label":"Chapitre 3 : L'effort physique","dates":"Jan","themeIds":["effort"]},
    {"id":"p4","label":"Chapitre 4 : La puberté","dates":"Fév","themeIds":["puberte"]},
    {"id":"p5","label":"Chapitre 5 : Paysages et roches","dates":"Mars–Avr","themeIds":["erosion-sedimentation","fossiles"]},
    {"id":"p6","label":"Chapitre 6 : Écosystèmes","dates":"Mai–Juin","themeIds":["ecosystemes"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["respiration-milieux","respiration-humaine","circulation","effort","puberte","erosion-sedimentation","fossiles","ecosystemes"]}
  ]
};
