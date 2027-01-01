// SVT 3e (programme cycle 4, 2015 modifié 2020) : brevet 2027, épreuve de sciences
COURS["svt-3e"] = {
  label: "SVT 3e",
  shortLabel: "SVT",
  icon: "🧬",
  level: "3e",
  color: "sciences",
  cardClass: "sciences",
  themeClass: "sciences-theme",
  badgeClass: "badge-cm2-s",
  desc: "Génétique, évolution, immunité, corps humain, Terre, climat et méthode du brevet",
  themes: [
    {id: "adn-genes", title: "ADN, gènes, allèles et chromosomes", content: `
      <h4>Où se trouve l'information génétique ?</h4>
      <p>Tous les êtres vivants sont formés de <strong>cellules</strong>. Chez l'être humain, chaque cellule (sauf les globules rouges, qui n'ont pas de noyau) possède un <strong>noyau</strong> qui contient l'<strong>information génétique</strong>. Cette information est portée par les <strong>chromosomes</strong>.</p>
      <ul>
        <li>Un <strong>chromosome</strong> est formé d'une longue molécule d'<strong>ADN</strong> (acide désoxyribonucléique) très enroulée.</li>
        <li>L'ADN a la forme d'une <strong>double hélice</strong> (une échelle torsadée). Il est universel : on le retrouve chez tous les êtres vivants, ce qui est un argument en faveur d'une origine commune.</li>
        <li>Un <strong>gène</strong> est une <strong>portion d'ADN</strong> située à un endroit précis d'un chromosome. Il détermine un <strong>caractère héréditaire</strong> (par exemple le groupe sanguin, la couleur des yeux, la capacité à rouler la langue).</li>
        <li>Un gène peut exister en plusieurs versions appelées <strong>allèles</strong>. Exemple : le gène du groupe sanguin a trois allèles principaux, A, B et O.</li>
      </ul>
      <h4>Le caryotype</h4>
      <p>Le <strong>caryotype</strong> est la photographie des chromosomes d'une cellule, rangés par paires et par taille décroissante. Le caryotype humain normal compte <strong>46 chromosomes</strong>, soit <strong>23 paires</strong> :</p>
      <ul>
        <li><strong>22 paires d'autosomes</strong>, identiques chez la femme et chez l'homme ;</li>
        <li><strong>1 paire de chromosomes sexuels</strong> : <strong>XX</strong> chez la femme, <strong>XY</strong> chez l'homme.</li>
      </ul>
      <p>Dans chaque paire, un chromosome vient du père et l'autre de la mère. Les deux chromosomes d'une paire portent les <strong>mêmes gènes</strong> aux mêmes endroits, mais pas forcément les <strong>mêmes allèles</strong>.</p>
      <p>Une anomalie du nombre de chromosomes peut avoir des conséquences : la <strong>trisomie 21</strong> correspond à la présence de 3 chromosomes 21 au lieu de 2 (47 chromosomes au total).</p>
      <h4>Génotype, phénotype et environnement</h4>
      <ul>
        <li>Le <strong>génotype</strong> est l'ensemble des allèles d'un individu ; le <strong>phénotype</strong> est l'ensemble de ses caractères observables.</li>
        <li>Un allèle <strong>dominant</strong> s'exprime même s'il n'est présent qu'en un seul exemplaire ; un allèle <strong>récessif</strong> ne s'exprime que s'il est présent sur les deux chromosomes de la paire. Exemple : l'allèle O est récessif, une personne A//O est de groupe A.</li>
        <li>Certains caractères dépendent aussi de l'<strong>environnement</strong> (alimentation, soleil, activité physique) : la couleur de peau varie avec le bronzage, la taille dépend aussi de la nutrition.</li>
      </ul>
      <h4>Les mutations</h4>
      <p>Une <strong>mutation</strong> est une modification de la séquence de l'ADN. Elle peut être spontanée (erreur lors de la copie de l'ADN) ou favorisée par des agents <strong>mutagènes</strong> (rayons UV, rayons X, certaines substances comme celles de la fumée de tabac). Les mutations créent de <strong>nouveaux allèles</strong> : elles sont à l'origine de la diversité génétique. Une mutation dans une cellule reproductrice peut être transmise aux descendants.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Ne pas confondre <strong>gène</strong> (le caractère, par exemple « groupe sanguin ») et <strong>allèle</strong> (la version, par exemple « A »).</li>
        <li>Chromosome, gène et ADN ne sont pas au même niveau : ADN (molécule) dans chromosome, gène = morceau d'ADN.</li>
        <li>Toutes nos cellules (sauf les cellules reproductrices) ont les mêmes chromosomes et les mêmes gènes : ce n'est pas l'information qui change d'une cellule à l'autre, ce sont les gènes qui s'expriment.</li>
      </ul>
    `},
    {id: "mitose-meiose", title: "Mitose, méiose, fécondation et diversité des individus", content: `
      <h4>La mitose : fabriquer des cellules identiques</h4>
      <p>Pour grandir, se renouveler ou cicatriser, l'organisme fabrique de nouvelles cellules par <strong>division cellulaire</strong>. La <strong>mitose</strong> est la division d'une cellule « mère » en <strong>deux cellules « filles » identiques</strong> entre elles et à la cellule mère.</p>
      <ul>
        <li>Avant la mitose, chaque chromosome est <strong>dupliqué</strong> (l'ADN est copié) : le chromosome est alors formé de deux <strong>chromatides</strong> identiques.</li>
        <li>Pendant la mitose, les chromosomes se condensent et deviennent visibles au microscope, puis les deux chromatides de chaque chromosome se séparent et partent chacune vers une cellule fille.</li>
        <li>Résultat : chaque cellule fille reçoit <strong>46 chromosomes</strong> et la même information génétique. La mitose <strong>conserve</strong> l'information génétique.</li>
      </ul>
      <h4>La méiose : fabriquer les cellules reproductrices</h4>
      <p>Les <strong>cellules reproductrices</strong> (ou <strong>gamètes</strong>) sont les <strong>spermatozoïdes</strong> (produits dans les testicules) et les <strong>ovules</strong> (produits dans les ovaires). Elles sont fabriquées par une division particulière, la <strong>méiose</strong>.</p>
      <ul>
        <li>Les gamètes ne contiennent que <strong>23 chromosomes</strong> : <strong>un seul chromosome de chaque paire</strong>.</li>
        <li>La répartition des chromosomes de chaque paire se fait <strong>au hasard</strong> : un individu peut donc produire un nombre immense de gamètes tous génétiquement différents (plus de 8 millions de combinaisons possibles chez l'humain, rien qu'avec les 23 paires).</li>
        <li>Un ovule contient toujours un chromosome X ; un spermatozoïde contient soit un X, soit un Y. C'est donc le spermatozoïde qui détermine le sexe génétique de l'enfant.</li>
      </ul>
      <h4>La fécondation : rétablir les paires</h4>
      <p>La <strong>fécondation</strong> est la rencontre et la fusion d'un spermatozoïde et d'un ovule. Elle donne une <strong>cellule-œuf</strong> à <strong>46 chromosomes</strong> (23 du père + 23 de la mère). La cellule-œuf se divise ensuite par mitoses successives pour former l'embryon : toutes les cellules de l'enfant ont donc la même information génétique que la cellule-œuf.</p>
      <h4>Pourquoi chaque individu est unique</h4>
      <ul>
        <li>La <strong>méiose</strong> produit des gamètes différents (hasard de la répartition des chromosomes).</li>
        <li>La <strong>fécondation</strong> réunit au hasard un gamète parmi des millions possibles chez le père et un chez la mère.</li>
        <li>Les <strong>mutations</strong> créent de nouveaux allèles.</li>
      </ul>
      <p>Résultat : chaque individu possède une combinaison d'allèles <strong>unique</strong> (sauf les <strong>vrais jumeaux</strong>, issus d'une même cellule-œuf qui s'est séparée en deux). Les frères et sœurs se ressemblent car ils partagent une partie de leurs allèles, mais ils sont différents.</p>
      <h4>Tableau à retenir</h4>
      <table>
        <tr><th></th><th>Mitose</th><th>Méiose</th></tr>
        <tr><td>Où ?</td><td>Toutes les cellules du corps</td><td>Testicules et ovaires</td></tr>
        <tr><td>Rôle</td><td>Croissance, renouvellement, réparation</td><td>Fabrication des gamètes</td></tr>
        <tr><td>Chromosomes des cellules produites</td><td>46 (23 paires)</td><td>23 (un par paire)</td></tr>
        <tr><td>Information génétique</td><td>Identique</td><td>Différente d'un gamète à l'autre</td></tr>
      </table>
      <h4>Au brevet</h4>
      <p>On te demande souvent d'expliquer, à partir de schémas de chromosomes ou d'un arbre généalogique, pourquoi deux enfants des mêmes parents sont différents, ou de compter les chromosomes à chaque étape. Pense à citer les trois mots-clés : <strong>méiose, fécondation, hasard</strong>.</p>
    `},
    {id: "evolution", title: "Biodiversité, parenté et évolution des êtres vivants", content: `
      <h4>La biodiversité à plusieurs échelles</h4>
      <p>La <strong>biodiversité</strong> est la diversité du vivant. Elle se mesure à trois niveaux :</p>
      <ul>
        <li>la diversité des <strong>écosystèmes</strong> (forêt, mare, récif corallien...) ;</li>
        <li>la diversité des <strong>espèces</strong> ;</li>
        <li>la diversité <strong>génétique</strong> au sein d'une espèce (des individus aux allèles différents).</li>
      </ul>
      <p>Une <strong>espèce</strong> est un ensemble d'individus qui se ressemblent et qui peuvent se reproduire entre eux en donnant une descendance <strong>fertile</strong>.</p>
      <h4>Les liens de parenté</h4>
      <p>Pour classer les êtres vivants, on compare les <strong>attributs</strong> (caractères) qu'ils partagent : squelette interne, quatre membres, poils, plumes, mamelles... Plus deux espèces partagent d'attributs, plus elles sont <strong>proches parentes</strong>, c'est-à-dire plus leur <strong>ancêtre commun</strong> est récent. On représente ces liens par un <strong>arbre de parenté</strong> (arbre phylogénétique). On peut aussi comparer des molécules (ADN, protéines) : moins il y a de différences, plus la parenté est étroite.</p>
      <p>Exemple : l'être humain et le chimpanzé ont un ancêtre commun ; l'humain <strong>ne descend pas</strong> du chimpanzé (piège classique).</p>
      <h4>Les mécanismes de l'évolution</h4>
      <p>Les espèces changent au cours du temps : c'est l'<strong>évolution</strong>. Elle s'explique par :</p>
      <ul>
        <li>les <strong>mutations</strong>, qui créent au hasard de nouveaux allèles et donc une diversité entre individus ;</li>
        <li>la <strong>sélection naturelle</strong> (théorie de <strong>Charles Darwin</strong>, 1859, « L'Origine des espèces ») : dans un milieu donné, les individus porteurs de caractères avantageux survivent mieux et ont plus de descendants. Leurs allèles deviennent plus fréquents dans la population ;</li>
        <li>la <strong>dérive génétique</strong> : le hasard (par exemple une catastrophe qui tue des individus au hasard) peut aussi modifier la fréquence des allèles, surtout dans les petites populations.</li>
      </ul>
      <p>Exemples classiques : la phalène du bouleau en Angleterre (forme sombre avantagée quand les troncs étaient noircis par la pollution), les <strong>bactéries résistantes aux antibiotiques</strong>, les insectes résistants aux insecticides.</p>
      <h4>Les traces du passé</h4>
      <ul>
        <li>Les <strong>fossiles</strong> montrent que des espèces ont existé puis ont disparu, et que d'autres sont apparues.</li>
        <li>L'histoire de la vie a connu des <strong>crises biologiques</strong> (extinctions massives). La plus connue est celle de la fin du Crétacé, il y a <strong>66 millions d'années</strong>, qui a vu disparaître les dinosaures non aviens (une météorite et un volcanisme intense sont les causes avancées).</li>
        <li>Les premières traces de vie datent d'environ 3,5 à 3,8 milliards d'années ; l'espèce humaine actuelle (<em>Homo sapiens</em>) d'environ 300 000 ans.</li>
      </ul>
      <h4>La biodiversité actuelle menacée</h4>
      <p>Les scientifiques parlent d'une <strong>sixième crise</strong> de la biodiversité, causée par les activités humaines : destruction des habitats, surexploitation (pêche, chasse), pollution, <strong>espèces exotiques envahissantes</strong> (frelon asiatique, par exemple), changement climatique. Des solutions existent : aires protégées, corridors écologiques (trames vertes et bleues), réglementation de la pêche, réintroduction d'espèces.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Ce n'est pas l'individu qui « s'adapte » en se transformant : ce sont les individus déjà porteurs d'un caractère avantageux qui sont sélectionnés.</li>
        <li>Les mutations ne se produisent pas « pour » s'adapter : elles apparaissent au hasard.</li>
      </ul>
    `},
    {id: "immunite", title: "Micro-organismes, immunité, vaccination et antibiotiques", content: `
      <h4>Le monde microbien</h4>
      <p>Les <strong>micro-organismes</strong> (ou microbes) sont des êtres vivants visibles seulement au microscope : <strong>bactéries</strong>, champignons microscopiques (levures...), et les <strong>virus</strong> (qui ne peuvent se multiplier qu'à l'intérieur d'une cellule). La plupart sont inoffensifs ou utiles : notre <strong>microbiote</strong> intestinal aide à la digestion, des micro-organismes servent à fabriquer le pain, le yaourt, le fromage. Certains sont <strong>pathogènes</strong> : ils provoquent des maladies.</p>
      <h4>Contamination et infection</h4>
      <ul>
        <li>La <strong>contamination</strong> est l'entrée de micro-organismes dans l'organisme, en franchissant les <strong>barrières naturelles</strong> (peau, muqueuses, larmes, mucus, acidité de l'estomac). Elle se fait par une plaie, par voie respiratoire, digestive, sexuelle ou sanguine.</li>
        <li>L'<strong>infection</strong> correspond à la <strong>multiplication</strong> des micro-organismes dans l'organisme. Les bactéries se multiplient très vite (une division toutes les 20 minutes environ dans de bonnes conditions).</li>
      </ul>
      <h4>Les réactions immunitaires</h4>
      <p>Le <strong>système immunitaire</strong> repose sur les <strong>globules blancs</strong> (ou leucocytes), présents dans le sang et la lymphe, et produits dans la moelle osseuse.</p>
      <ul>
        <li><strong>Réaction rapide (innée)</strong> : en quelques heures, c'est la <strong>réaction inflammatoire</strong> (rougeur, chaleur, gonflement, douleur). Des <strong>phagocytes</strong> réalisent la <strong>phagocytose</strong> : ils englobent et digèrent les micro-organismes. Elle est <strong>non spécifique</strong> (elle agit contre tous les microbes).</li>
        <li><strong>Réaction lente (adaptative)</strong> : en quelques jours, elle est <strong>spécifique</strong> d'un microbe précis, reconnu grâce à ses <strong>antigènes</strong>.
          <ul>
            <li>Les <strong>lymphocytes B</strong> produisent des <strong>anticorps</strong> qui se fixent sur l'antigène et neutralisent le microbe, ce qui facilite sa phagocytose.</li>
            <li>Les <strong>lymphocytes T</strong> détruisent les <strong>cellules infectées</strong> par un virus.</li>
          </ul>
        </li>
        <li>Après une première rencontre, il reste des <strong>lymphocytes mémoire</strong> : lors d'un deuxième contact avec le même microbe, la réponse est <strong>plus rapide et plus forte</strong>. C'est la <strong>mémoire immunitaire</strong>.</li>
      </ul>
      <p>Une personne est dite <strong>séropositive</strong> pour un microbe quand on trouve dans son sang des anticorps contre ce microbe (exemple : test du VIH). Le <strong>VIH</strong> détruit certains lymphocytes, ce qui affaiblit le système immunitaire (stade sida).</p>
      <h4>Se protéger et se soigner</h4>
      <ul>
        <li><strong>Hygiène</strong> : lavage des mains, cuisson et conservation des aliments au froid, préservatif. L'<strong>asepsie</strong> empêche les microbes d'arriver (matériel stérilisé) ; l'<strong>antisepsie</strong> détruit les microbes présents sur une plaie (désinfectant).</li>
        <li><strong>Vaccination</strong> (Louis <strong>Pasteur</strong>, vaccin contre la rage en 1885, après les travaux de Jenner sur la variole en 1796) : on injecte un microbe tué ou atténué, un fragment de microbe ou un ARN messager. L'organisme fabrique des <strong>lymphocytes mémoire</strong> sans tomber malade. Elle est <strong>préventive</strong>. Plus une population est vaccinée, plus la circulation du microbe diminue (protection collective).</li>
        <li><strong>Antibiotiques</strong> (Alexander <strong>Fleming</strong>, découverte de la pénicilline en 1928) : ils détruisent les <strong>bactéries</strong> ou bloquent leur multiplication. Ils sont <strong>inefficaces contre les virus</strong>. Leur usage excessif sélectionne des <strong>bactéries résistantes</strong> : « les antibiotiques, c'est pas automatique ».</li>
      </ul>
      <h4>Au brevet</h4>
      <p>Les graphiques classiques montrent la quantité d'anticorps en fonction du temps après une 1re et une 2e injection : la 2e réponse est plus rapide et plus importante, ce qui prouve la mémoire immunitaire. Ne confonds pas <strong>vaccin</strong> (prévenir) et <strong>antibiotique</strong> (soigner une infection bactérienne).</p>
    `},
    {id: "systeme-nerveux", title: "Système nerveux, comportements responsables et santé", content: `
      <h4>L'organisation du système nerveux</h4>
      <ul>
        <li>Les <strong>organes des sens</strong> contiennent des <strong>récepteurs sensoriels</strong> qui captent une stimulation (lumière, son, chaleur, contact).</li>
        <li>Les <strong>nerfs sensitifs</strong> conduisent le <strong>message nerveux</strong> jusqu'aux <strong>centres nerveux</strong> : l'<strong>encéphale</strong> (dont le cerveau) et la <strong>moelle épinière</strong>.</li>
        <li>Les centres nerveux analysent l'information et élaborent une réponse, envoyée par des <strong>nerfs moteurs</strong> aux <strong>muscles</strong> (organes effecteurs).</li>
      </ul>
      <p>Schéma à savoir : stimulus → récepteur → nerf sensitif → centre nerveux → nerf moteur → muscle → mouvement.</p>
      <h4>Neurones et synapses</h4>
      <ul>
        <li>Le système nerveux est formé de cellules spécialisées, les <strong>neurones</strong> (corps cellulaire, dendrites, un long prolongement appelé axone).</li>
        <li>Le message nerveux est <strong>électrique</strong> le long d'un neurone.</li>
        <li>Entre deux neurones se trouve une zone de contact, la <strong>synapse</strong>. Le message y devient <strong>chimique</strong> : le neurone libère une substance, le <strong>neurotransmetteur</strong>, qui active le neurone suivant.</li>
        <li>Le cerveau est organisé en <strong>aires spécialisées</strong> (aire visuelle à l'arrière, aire motrice, aire du langage...). L'imagerie cérébrale (IRM) permet de les observer.</li>
      </ul>
      <h4>Perturbations du système nerveux</h4>
      <ul>
        <li>Les <strong>drogues</strong> (cannabis, cocaïne, héroïne), l'<strong>alcool</strong>, le <strong>tabac</strong> (nicotine) agissent au niveau des <strong>synapses</strong> : elles imitent, bloquent ou augmentent l'effet des neurotransmetteurs. Elles peuvent entraîner une <strong>dépendance</strong> (addiction) car elles activent le « circuit de la récompense ».</li>
        <li>L'<strong>alcool</strong> ralentit la transmission des messages nerveux : le temps de réaction augmente, d'où le danger au volant. En France, la limite est de 0,5 g d'alcool par litre de sang (0,2 g/L pour les jeunes conducteurs).</li>
        <li>Le <strong>sommeil</strong> est indispensable (mémorisation, récupération). Un adolescent a besoin de 8 à 10 h de sommeil. La lumière bleue des <strong>écrans</strong> le soir retarde l'endormissement.</li>
        <li>Le <strong>bruit</strong> : au-delà d'environ 85 décibels, une exposition prolongée peut abîmer définitivement les cellules de l'oreille interne (acouphènes, surdité). Il faut limiter le volume des écouteurs.</li>
      </ul>
      <h4>L'effort physique</h4>
      <p>Pendant un effort, les muscles consomment davantage de <strong>dioxygène</strong> et de <strong>glucose</strong> et rejettent plus de <strong>dioxyde de carbone</strong>. Le système nerveux commande l'augmentation de la <strong>fréquence cardiaque</strong> et de la <strong>fréquence respiratoire</strong> pour mieux approvisionner les muscles. La consommation de dioxygène a une limite (<strong>VO<sub>2</sub> max</strong>), qui augmente avec l'entraînement. Une activité physique régulière, un échauffement, une bonne hydratation et le refus du <strong>dopage</strong> sont des comportements responsables.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Le message nerveux n'est pas « électrique partout » : il est chimique au niveau de la synapse.</li>
        <li>C'est le cerveau qui « voit » et « entend » : l'œil et l'oreille ne font que capter.</li>
      </ul>
    `},
    {id: "nutrition", title: "Nutrition, digestion et fonctionnement des organes", content: `
      <h4>Les besoins des organes</h4>
      <p>Tous les organes ont besoin en permanence de <strong>nutriments</strong> (dont le <strong>glucose</strong>) et de <strong>dioxygène</strong>. Grâce à la <strong>respiration cellulaire</strong>, ils libèrent l'<strong>énergie</strong> nécessaire à leur fonctionnement :</p>
      <p><strong>glucose + dioxygène → dioxyde de carbone + eau + énergie</strong></p>
      <p>Ils rejettent des <strong>déchets</strong> : le dioxyde de carbone (éliminé par les poumons) et l'urée (éliminée par les reins dans l'urine).</p>
      <h4>La digestion</h4>
      <ul>
        <li>Les <strong>aliments</strong> sont transformés en <strong>nutriments</strong> dans le <strong>tube digestif</strong> (bouche, œsophage, estomac, intestin grêle, gros intestin) grâce à une action <strong>mécanique</strong> (mastication, brassage) et une action <strong>chimique</strong>.</li>
        <li>L'action chimique est réalisée par des <strong>enzymes digestives</strong> contenues dans les sucs digestifs (salive, suc gastrique, suc pancréatique, suc intestinal). Exemple : l'<strong>amylase</strong> de la salive transforme l'<strong>amidon</strong> en sucres plus simples, puis en glucose dans l'intestin.</li>
        <li>Une enzyme est <strong>spécifique</strong> (elle agit sur un seul type d'aliment) et fonctionne mieux à <strong>37 °C</strong>, la température du corps.</li>
        <li>Nutriments obtenus : glucose (à partir des glucides), <strong>acides aminés</strong> (à partir des protéines), acides gras et glycérol (à partir des lipides). L'eau, les sels minéraux et les vitamines passent sans être digérés.</li>
      </ul>
      <h4>L'absorption intestinale et la circulation</h4>
      <p>Les nutriments traversent la paroi de l'<strong>intestin grêle</strong> et passent dans le <strong>sang</strong> : c'est l'<strong>absorption intestinale</strong>. Elle est très efficace grâce à une <strong>très grande surface d'échange</strong> (environ 200 à 300 m<sup>2</sup>, grâce aux replis et aux <strong>villosités</strong>), une paroi fine et un réseau dense de capillaires sanguins. Les aliments non digérés (fibres) forment les excréments.</p>
      <p>Le <strong>sang</strong>, mis en mouvement par le <strong>cœur</strong>, distribue nutriments et dioxygène à tous les organes et récupère leurs déchets. Le dioxygène entre dans le sang au niveau des <strong>alvéoles pulmonaires</strong>, autre grande surface d'échange (environ 100 m<sup>2</sup>).</p>
      <h4>Le microbiote</h4>
      <p>L'intestin abrite des milliards de bactéries utiles : le <strong>microbiote intestinal</strong>. Il participe à la digestion des fibres, produit certaines vitamines et protège contre des microbes pathogènes. Une alimentation variée et riche en fibres le favorise.</p>
      <h4>Une alimentation équilibrée</h4>
      <ul>
        <li>Les besoins dépendent de l'âge, du sexe et de l'<strong>activité physique</strong>.</li>
        <li>Il faut varier les aliments (fruits et légumes, féculents, produits laitiers, protéines) et limiter les produits trop gras, trop salés, trop sucrés.</li>
        <li>Un apport supérieur aux dépenses entraîne un stockage (surpoids, obésité, risque de diabète de type 2 et de maladies cardiovasculaires).</li>
      </ul>
      <h4>Au brevet</h4>
      <p>Expériences classiques : tubes à essai contenant de l'amidon + salive à 37 °C, avec un <strong>tube témoin</strong> sans salive. L'<strong>eau iodée</strong> colore l'amidon en bleu-noir : si la couleur disparaît, l'amidon a été digéré. Le témoin permet de prouver que c'est bien la salive qui est responsable du résultat.</p>
    `},
    {id: "reproduction", title: "Puberté, reproduction et sexualité responsable", content: `
      <h4>La puberté</h4>
      <p>La <strong>puberté</strong> est la période (vers 10 à 16 ans) pendant laquelle les organes reproducteurs deviennent <strong>fonctionnels</strong>. Elle s'accompagne de transformations physiques (caractères sexuels secondaires) et psychologiques.</p>
      <ul>
        <li>Elle est déclenchée par le <strong>cerveau</strong> (hypothalamus et <strong>hypophyse</strong>), qui envoie des <strong>hormones</strong> aux <strong>glandes reproductrices</strong>.</li>
        <li>Une <strong>hormone</strong> est une substance chimique fabriquée par une glande, transportée par le <strong>sang</strong>, et qui agit sur des organes cibles.</li>
        <li>Chez le garçon, les <strong>testicules</strong> produisent la <strong>testostérone</strong> et, <strong>en continu</strong> à partir de la puberté, des <strong>spermatozoïdes</strong>.</li>
        <li>Chez la fille, les <strong>ovaires</strong> produisent les <strong>œstrogènes</strong> et la <strong>progestérone</strong>, et libèrent un <strong>ovule</strong> de façon <strong>cyclique</strong>.</li>
      </ul>
      <h4>Le cycle féminin</h4>
      <ul>
        <li>Un cycle dure environ <strong>28 jours</strong> (souvent entre 21 et 35 jours). Il commence le premier jour des <strong>règles</strong>.</li>
        <li>Vers le <strong>14e jour</strong> (pour un cycle de 28 jours) a lieu l'<strong>ovulation</strong> : un ovaire libère un ovule.</li>
        <li>La paroi de l'<strong>utérus</strong> (muqueuse utérine) s'épaissit pour pouvoir accueillir un embryon. S'il n'y a pas de fécondation, elle se détruit : ce sont les règles.</li>
        <li>Les ovaires et l'utérus fonctionnent de façon synchronisée grâce aux hormones.</li>
      </ul>
      <h4>De la fécondation à la naissance</h4>
      <ul>
        <li>Lors d'un rapport sexuel, les spermatozoïdes déposés dans le vagin remontent jusqu'aux <strong>trompes</strong>, où peut avoir lieu la <strong>fécondation</strong>.</li>
        <li>La cellule-œuf se divise et l'embryon s'implante dans la muqueuse utérine environ une semaine plus tard : c'est la <strong>nidation</strong>, début de la grossesse.</li>
        <li>L'embryon (puis le <strong>fœtus</strong> à partir du 3e mois) reçoit nutriments et dioxygène de la mère grâce au <strong>placenta</strong> et au cordon ombilical. Certaines substances (alcool, tabac, médicaments, certains virus) traversent aussi le placenta, d'où la nécessité de les éviter pendant la grossesse.</li>
        <li>La grossesse dure environ <strong>9 mois</strong>.</li>
      </ul>
      <h4>Maîtriser sa procréation</h4>
      <ul>
        <li><strong>Contraception</strong> : la <strong>pilule</strong> (hormones qui bloquent l'ovulation), le <strong>préservatif</strong> masculin ou féminin (empêche la rencontre des gamètes), le <strong>stérilet</strong> ou DIU (empêche la nidation et/ou agit sur les spermatozoïdes), l'implant. La <strong>contraception d'urgence</strong> (« pilule du lendemain ») se prend le plus tôt possible après un rapport à risque ; depuis 2023, elle est gratuite en pharmacie, sans ordonnance, pour toutes.</li>
        <li><strong>PMA</strong> (procréation médicalement assistée), pour les couples qui ont des difficultés à avoir un enfant et, depuis 2021, pour les couples de femmes et les femmes seules : insémination artificielle, <strong>fécondation in vitro</strong> (FIV, fécondation en laboratoire puis transfert de l'embryon dans l'utérus).</li>
      </ul>
      <h4>Les IST</h4>
      <p>Les <strong>infections sexuellement transmissibles</strong> (VIH, chlamydia, papillomavirus HPV, herpès, syphilis...) se transmettent lors des rapports sexuels. Le <strong>préservatif est le seul moyen de contraception qui protège aussi des IST</strong>. Il existe un vaccin contre les papillomavirus, proposé au collège. Le dépistage permet de se faire soigner tôt.</p>
      <p>La sexualité implique le <strong>respect</strong> de l'autre et le <strong>consentement</strong> mutuel.</p>
    `},
    {id: "tectonique", title: "La Terre, une planète active : tectonique, séismes et volcans", content: `
      <h4>La structure du globe</h4>
      <p>De la surface vers le centre : la <strong>croûte</strong> (continentale ou océanique), le <strong>manteau</strong>, puis le <strong>noyau</strong>. La partie superficielle rigide (croûte + haut du manteau, environ 100 km d'épaisseur) est la <strong>lithosphère</strong>. Elle repose sur l'<strong>asthénosphère</strong>, partie du manteau plus déformable.</p>
      <h4>Les plaques lithosphériques</h4>
      <p>La lithosphère est découpée en une douzaine de grandes <strong>plaques</strong> qui se déplacent de <strong>quelques centimètres par an</strong> (mesures par <strong>GPS</strong>). Les séismes et volcans sont surtout concentrés aux <strong>limites des plaques</strong>. Le moteur de ces mouvements est la chaleur interne de la Terre (mouvements de convection dans le manteau).</p>
      <ul>
        <li><strong>Divergence</strong> : au niveau des <strong>dorsales océaniques</strong> (exemple : dorsale médio-atlantique, Islande), les plaques s'écartent ; du magma remonte et forme une nouvelle lithosphère océanique. Volcanisme plutôt effusif.</li>
        <li><strong>Convergence</strong> : les plaques se rapprochent.
          <ul>
            <li><strong>Subduction</strong> : la lithosphère océanique, plus dense, plonge sous une autre plaque (exemple : Japon, Andes, Antilles). Séismes fréquents et forts, volcanisme explosif.</li>
            <li><strong>Collision</strong> : deux continents se rencontrent et forment une chaîne de montagnes (Himalaya, Alpes).</li>
          </ul>
        </li>
        <li><strong>Coulissage</strong> : les plaques glissent l'une contre l'autre (faille de San Andreas en Californie). Nombreux séismes.</li>
      </ul>
      <p>L'idée de <strong>dérive des continents</strong> a été proposée par <strong>Alfred Wegener</strong> en 1912 (arguments : forme des côtes Afrique/Amérique du Sud, fossiles identiques des deux côtés de l'Atlantique) ; la théorie de la tectonique des plaques a été établie dans les années 1960.</p>
      <h4>Les séismes</h4>
      <ul>
        <li>Un <strong>séisme</strong> est dû à une rupture brutale des roches en profondeur, le long d'une <strong>faille</strong>, lorsque les contraintes accumulées sont trop fortes.</li>
        <li>Le point de rupture est le <strong>foyer</strong> ; le point de la surface situé à la verticale est l'<strong>épicentre</strong>. L'énergie se propage sous forme d'<strong>ondes sismiques</strong>, enregistrées par des <strong>sismographes</strong> (sismogrammes).</li>
        <li>La <strong>magnitude</strong> (échelle de Richter) mesure l'<strong>énergie libérée</strong> : une seule valeur par séisme. Un degré de plus correspond à environ 30 fois plus d'énergie.</li>
        <li>L'<strong>intensité</strong> (échelle EMS-98, de I à XII) mesure les <strong>dégâts</strong> en un lieu : elle diminue en général en s'éloignant de l'épicentre.</li>
        <li>Un séisme sous la mer peut provoquer un <strong>tsunami</strong> (Japon 2011).</li>
      </ul>
      <h4>Les volcans</h4>
      <table>
        <tr><th></th><th>Éruption effusive</th><th>Éruption explosive</th></tr>
        <tr><td>Magma</td><td>Fluide, pauvre en gaz</td><td>Visqueux, riche en gaz</td></tr>
        <tr><td>Manifestation</td><td>Coulées de lave</td><td>Explosions, nuées ardentes, cendres</td></tr>
        <tr><td>Exemples</td><td>Piton de la Fournaise (La Réunion), Hawaï</td><td>Montagne Pelée (Martinique, 1902), Vésuve</td></tr>
      </table>
      <h4>Les risques naturels</h4>
      <p>Le <strong>risque</strong> est la combinaison d'un <strong>aléa</strong> (probabilité qu'un phénomène se produise) et des <strong>enjeux</strong> (populations, bâtiments, activités exposés). Sans enjeux (désert), il n'y a pas de risque. On ne peut pas empêcher un séisme ni une éruption, mais on peut réduire le risque :</p>
      <ul>
        <li><strong>Prévision</strong> : surveillance des volcans (sismographes, inclinomètres, analyse des gaz) ; les séismes restent impossibles à prévoir précisément.</li>
        <li><strong>Prévention</strong> : constructions <strong>parasismiques</strong>, plans d'évacuation, information et exercices, cartes des zones à risque (PPR), alerte.</li>
      </ul>
      <p>Autres risques étudiés au collège : inondations, cyclones, mouvements de terrain.</p>
    `},
    {id: "climat", title: "Météo, climat et changement climatique", content: `
      <h4>Météo et climat : ne pas confondre</h4>
      <ul>
        <li>La <strong>météorologie</strong> décrit le temps qu'il fait à un endroit sur une <strong>courte durée</strong> (heures, jours) : température, précipitations, vent, pression.</li>
        <li>Le <strong>climat</strong> correspond aux <strong>moyennes</strong> de ces paramètres sur une <strong>longue période</strong> (au moins <strong>30 ans</strong>) dans une région.</li>
        <li>Un hiver froid ne prouve donc pas que le réchauffement climatique n'existe pas (piège fréquent).</li>
      </ul>
      <p>Les grandes zones climatiques (chaude, tempérées, froides) s'expliquent par l'inégale répartition de l'énergie solaire selon la latitude. Les mouvements de l'atmosphère et des océans (courants) redistribuent la chaleur.</p>
      <h4>L'effet de serre</h4>
      <p>Le Soleil chauffe la surface de la Terre, qui réémet de l'énergie sous forme de rayonnement infrarouge. Certains gaz de l'atmosphère, les <strong>gaz à effet de serre</strong> (vapeur d'eau, <strong>dioxyde de carbone CO<sub>2</sub></strong>, <strong>méthane CH<sub>4</sub></strong>, protoxyde d'azote), retiennent une partie de ce rayonnement. Cet <strong>effet de serre naturel</strong> est indispensable : sans lui, la température moyenne serait d'environ -18 °C au lieu de +15 °C.</p>
      <h4>Le réchauffement climatique actuel</h4>
      <ul>
        <li>Depuis la révolution industrielle (vers 1850), les activités humaines rejettent beaucoup de gaz à effet de serre : combustion des énergies <strong>fossiles</strong> (charbon, pétrole, gaz) pour les transports, l'industrie, le chauffage ; <strong>déforestation</strong> ; élevage et rizières (méthane).</li>
        <li>La concentration de CO<sub>2</sub> est passée d'environ <strong>280 ppm</strong> avant l'ère industrielle à plus de <strong>420 ppm</strong> aujourd'hui.</li>
        <li>Cet <strong>effet de serre additionnel</strong> provoque un réchauffement : la température moyenne mondiale a augmenté de plus de <strong>1,2 °C</strong> depuis la fin du XIX<sup>e</sup> siècle.</li>
        <li>Conséquences : fonte des glaciers et de la banquise, <strong>élévation du niveau de la mer</strong> (dilatation de l'eau et fonte des glaces continentales), canicules et sécheresses plus fréquentes, pluies intenses, <strong>acidification des océans</strong> (blanchissement des coraux), déplacement d'espèces, risques pour l'agriculture et la santé.</li>
      </ul>
      <p>Le <strong>GIEC</strong> (Groupe d'experts intergouvernemental sur l'évolution du climat, créé en 1988) rassemble les travaux des scientifiques. L'<strong>Accord de Paris</strong> (COP21, 2015) vise à limiter le réchauffement « nettement en dessous de 2 °C », si possible à 1,5 °C.</p>
      <h4>Les climats du passé</h4>
      <p>Le climat a toujours varié (glaciations : le dernier maximum glaciaire date d'environ 20 000 ans). On reconstitue les climats anciens grâce aux bulles d'air piégées dans les <strong>carottes de glace</strong>, aux pollens fossiles, aux sédiments. Ce qui est nouveau aujourd'hui, c'est la <strong>rapidité</strong> du réchauffement et sa cause humaine.</p>
      <h4>Agir</h4>
      <ul>
        <li><strong>Atténuation</strong> (réduire les émissions) : énergies renouvelables, sobriété, isolation des logements, transports en commun, vélo, réduction du gaspillage, reforestation (les forêts et les océans sont des <strong>puits de carbone</strong>).</li>
        <li><strong>Adaptation</strong> (vivre avec les changements) : végétaliser les villes, gérer l'eau, adapter les cultures, protéger les côtes.</li>
      </ul>
    `},
    {id: "ressources", title: "Ressources, écosystèmes et activités humaines", content: `
      <h4>Les ressources naturelles</h4>
      <ul>
        <li>Une ressource est <strong>renouvelable</strong> si elle se reconstitue à l'échelle d'une vie humaine (eau, bois, poissons, énergie solaire et éolienne), à condition de ne pas l'exploiter plus vite qu'elle ne se renouvelle.</li>
        <li>Une ressource est <strong>non renouvelable</strong> si sa formation a demandé des millions d'années : <strong>pétrole, charbon, gaz naturel</strong> (énergies fossiles, issues de la transformation de matière organique enfouie), minerais, sable.</li>
      </ul>
      <h4>L'eau et les sols</h4>
      <ul>
        <li>L'eau douce ne représente qu'environ <strong>2,5 %</strong> de l'eau de la planète, et une faible part est facilement accessible. Elle suit un <strong>cycle</strong> (évaporation, condensation, précipitations, infiltration, ruissellement). Les nappes souterraines peuvent être polluées par les nitrates et les pesticides.</li>
        <li>Le <strong>sol</strong> est une ressource fragile : il se forme très lentement (environ 1 cm en 100 à 1000 ans) à partir de l'altération de la roche et de la décomposition de la matière organique par les <strong>décomposeurs</strong> (vers de terre, champignons, bactéries). Il peut être détruit par l'érosion, le bétonnage (artificialisation) ou la pollution.</li>
      </ul>
      <h4>Les écosystèmes</h4>
      <p>Un <strong>écosystème</strong> est formé d'un milieu de vie (<strong>biotope</strong>) et des êtres vivants qui y vivent (<strong>biocénose</strong>), en interaction. Les êtres vivants sont reliés par des <strong>réseaux trophiques</strong> (qui mange qui) : producteurs (végétaux chlorophylliens), consommateurs, décomposeurs. La matière circule et se recycle.</p>
      <p>Les écosystèmes rendent des <strong>services</strong> aux humains : pollinisation des cultures par les insectes, purification de l'eau, protection contre les crues, stockage du carbone, nourriture, médicaments.</p>
      <h4>Les impacts des activités humaines</h4>
      <ul>
        <li><strong>Agriculture intensive</strong> : engrais et pesticides (pollution, déclin des pollinisateurs), monocultures, irrigation excessive.</li>
        <li><strong>Déforestation</strong> (Amazonie, Indonésie) : perte de biodiversité, émissions de CO<sub>2</sub>.</li>
        <li><strong>Surpêche</strong> : effondrement de certains stocks de poissons.</li>
        <li><strong>Pollutions</strong> : plastiques dans les océans, pollution de l'air (particules fines), eutrophisation des rivières.</li>
        <li><strong>Urbanisation</strong> : fragmentation des habitats.</li>
      </ul>
      <h4>Des solutions pour un développement durable</h4>
      <ul>
        <li>Agriculture raisonnée ou biologique, agroforesterie, lutte biologique (coccinelles contre les pucerons).</li>
        <li>Pêche durable (quotas, tailles minimales), aires marines protégées.</li>
        <li>Recyclage, réduction des déchets, économie d'eau, énergies renouvelables.</li>
        <li>Préserver les haies, les zones humides, les corridors écologiques.</li>
      </ul>
      <p>Chacun peut agir à son échelle : trier ses déchets, éviter le gaspillage alimentaire, limiter sa consommation d'eau et d'énergie, préférer les produits locaux et de saison.</p>
      <p>Le <strong>développement durable</strong> cherche à répondre aux besoins actuels sans compromettre ceux des générations futures, en conciliant environnement, économie et société.</p>
      <h4>Au brevet</h4>
      <p>Les sujets présentent souvent un problème local (un lac pollué, une population d'abeilles en déclin) : il faut identifier la cause à partir des documents, puis proposer une solution argumentée en lien avec la cause.</p>
    `},
    {id: "methode-brevet", title: "Méthode : réussir l'exercice de SVT du brevet", content: `
      <h4>L'épreuve de sciences</h4>
      <p>L'épreuve écrite de sciences du brevet (règles applicables à partir de la session 2027) dure <strong>1 heure</strong> et porte sur <strong>deux disciplines parmi trois</strong> (physique-chimie, SVT, technologie). Le choix des deux disciplines est <strong>annoncé deux mois avant l'examen</strong>. On compte environ <strong>30 minutes</strong> par discipline (temps indicatif, tu répartis ton temps librement) et les deux disciplines sont traitées sur <strong>une seule copie</strong>. L'épreuve est notée sur <strong>20</strong> (coefficient 2) : <strong>10 points par discipline</strong>, dont 1 point de <strong>maîtrise de la langue</strong> (orthographe, syntaxe, vocabulaire, présentation).</p>
      <p>Les exercices sont indépendants et s'appuient sur des <strong>documents</strong> (textes, graphiques, tableaux, schémas, photos), souvent liés à la vie courante. Certaines questions sont <strong>ouvertes</strong> et demandent de prendre des initiatives. Il ne s'agit pas de réciter le cours, mais de l'utiliser pour <strong>raisonner</strong> et exploiter des données. Une démarche non aboutie rapporte quand même des points : écris toujours tes pistes.</p>
      <h4>Lire un graphique</h4>
      <ul>
        <li><strong>Présenter</strong> : titre, ce qui est en abscisse (souvent le temps) et en ordonnée, avec les <strong>unités</strong>.</li>
        <li><strong>Décrire</strong> l'évolution par étapes : « de 0 à 10 jours, la quantité d'anticorps augmente de 0 à 50 unités arbitraires, puis... ». Utilise les verbes : augmente, diminue, reste stable, atteint un maximum.</li>
        <li><strong>Citer des valeurs chiffrées</strong> lues sur le graphique, avec les unités. Une description sans chiffres est incomplète.</li>
        <li><strong>Comparer</strong> deux courbes si nécessaire (« la courbe B est toujours au-dessus de la courbe A »).</li>
        <li><strong>Interpréter</strong> : expliquer ce que cela signifie grâce au cours (« donc la seconde réponse immunitaire est plus rapide »).</li>
      </ul>
      <h4>Lire un tableau</h4>
      <p>Repère ce qui varie et ce qui reste fixe, compare les lignes ou les colonnes deux à deux, calcule si besoin une différence, un pourcentage ou une moyenne. Pour un pourcentage : (partie / total) × 100.</p>
      <h4>Exploiter une expérience</h4>
      <ul>
        <li>Identifier l'<strong>hypothèse</strong> testée et le <strong>seul paramètre</strong> qui varie entre les montages.</li>
        <li>Repérer l'<strong>expérience témoin</strong> : identique sauf pour le paramètre testé. Elle sert de référence et permet de conclure.</li>
        <li>Conclure : l'hypothèse est validée ou invalidée.</li>
      </ul>
      <h4>Rédiger un raisonnement</h4>
      <p>Utilise la démarche <strong>« Je vois que... (document) / Or je sais que... (cours) / Donc... (conclusion) »</strong>. Cite toujours le document utilisé (« d'après le document 2... »). Quand on te demande de mettre en relation plusieurs documents, utilise-les tous.</p>
      <h4>Les consignes</h4>
      <table>
        <tr><th>Verbe</th><th>Ce qu'on attend</th></tr>
        <tr><td>Relever, identifier</td><td>Extraire une information du document, sans explication</td></tr>
        <tr><td>Décrire</td><td>Dire ce qu'on observe, avec des valeurs</td></tr>
        <tr><td>Comparer</td><td>Points communs et différences</td></tr>
        <tr><td>Expliquer</td><td>Donner la cause, avec le cours et les documents</td></tr>
        <tr><td>Argumenter, justifier</td><td>Défendre une réponse avec des arguments tirés des documents</td></tr>
        <tr><td>Proposer une démarche</td><td>Imaginer une expérience avec un témoin</td></tr>
      </table>
      <h4>Réaliser un schéma ou un graphique</h4>
      <ul>
        <li>Schéma : au crayon, traits à la règle, légendes alignées, <strong>titre</strong>.</li>
        <li>Graphique : axes orientés, grandeurs et <strong>unités</strong>, échelle régulière, points précis, titre.</li>
      </ul>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Paraphraser le document sans conclure.</li>
        <li>Oublier les unités ou confondre corrélation et cause.</li>
        <li>Répondre par le cours seul sans utiliser les documents, ou l'inverse.</li>
        <li>Ne pas lire toute la question (souvent deux consignes dans une phrase).</li>
      </ul>
    `}
  ],
  periods: [
    {"id":"p1","label":"Chapitre 1 : ADN et chromosomes","dates":"Sep","themeIds":["adn-genes"]},
    {"id":"p2","label":"Chapitre 2 : Divisions et diversité","dates":"Oct","themeIds":["mitose-meiose"]},
    {"id":"p3","label":"Chapitre 3 : Évolution et biodiversité","dates":"Nov","themeIds":["evolution"]},
    {"id":"p4","label":"Chapitre 4 : Immunité","dates":"Nov–Déc","themeIds":["immunite"]},
    {"id":"p5","label":"Chapitre 5 : Système nerveux","dates":"Jan","themeIds":["systeme-nerveux"]},
    {"id":"p6","label":"Chapitre 6 : Nutrition et reproduction","dates":"Fév–Mars","themeIds":["nutrition","reproduction"]},
    {"id":"p7","label":"Chapitre 7 : Terre active et risques","dates":"Mars–Avr","themeIds":["tectonique"]},
    {"id":"p8","label":"Chapitre 8 : Climat et ressources","dates":"Avr–Mai","themeIds":["climat","ressources"]},
    {"id":"methode","label":"Méthode brevet","dates":"Toute l'année","themeIds":["methode-brevet"]},
    {"id":"brevet","label":"Révision brevet","dates":"Tout le programme","themeIds":["adn-genes","mitose-meiose","evolution","immunite","systeme-nerveux","nutrition","reproduction","tectonique","climat","ressources","methode-brevet"]}
  ]
};
