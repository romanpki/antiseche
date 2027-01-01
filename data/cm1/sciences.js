// Sciences et technologie CM1 (programme : arrêté du 5 juin 2026, BO n°24 du 11 juin 2026)
COURS["sciences-cm1"] = {
  label: "Sciences CM1",
  shortLabel: "Sciences",
  icon: "🌱",
  level: "CM1",
  color: "sciences",
  cardClass: "sciences-cm1",
  themeClass: "sciences-theme",
  badgeClass: "badge-cm1",
  desc: "Matière · Lumière · Vivant · Cerveau et puberté · Objets techniques",
  themes: [
    {id: "demarche-scientifique", title: "La démarche scientifique", content: `
      <h4>Comment travaille un scientifique ?</h4>
      <p>Une ou un scientifique se pose des questions sur le monde et cherche des réponses que l'on peut vérifier. En classe, tu fais la même chose : tu suis une <strong>démarche scientifique</strong>.</p>
      <h4>Les étapes</h4>
      <table><tr><th>Étape</th><th>Ce que je fais</th><th>Exemple</th></tr>
        <tr><td><strong>1. Observer</strong></td><td>Je remarque quelque chose</td><td>Une plante placée dans un placard jaunit</td></tr>
        <tr><td><strong>2. Questionner</strong></td><td>Je pose une question précise</td><td>Une plante a-t-elle besoin de lumière ?</td></tr>
        <tr><td><strong>3. Faire une hypothèse</strong></td><td>Je propose une réponse possible</td><td>Je pense que oui</td></tr>
        <tr><td><strong>4. Expérimenter</strong></td><td>Je fais un test pour vérifier</td><td>Une plante à la lumière, une autre dans le noir</td></tr>
        <tr><td><strong>5. Noter les résultats</strong></td><td>J'écris ou je dessine ce que je constate</td><td>Dans le noir, les feuilles sont jaunes</td></tr>
        <tr><td><strong>6. Conclure</strong></td><td>Je dis si l'hypothèse est juste</td><td>Cette plante verte a besoin de lumière</td></tr>
      </table>
      <div class="regle">Une <strong>hypothèse</strong> est une réponse possible, pas encore vérifiée. Une hypothèse fausse n'est pas une faute : elle permet aussi d'apprendre.</div>
      <h4>Une expérience juste</h4>
      <p>Pour savoir ce qui agit vraiment, on ne change qu'<strong>une seule chose à la fois</strong>. L'expérience qui sert de comparaison s'appelle le <strong>témoin</strong>.</p>
      <div class="exemple"><strong>Mauvaise expérience.</strong> Plante A : lumière et eau. Plante B : noir et pas d'eau. Si B meurt, on ne sait pas si c'est à cause du noir ou du manque d'eau.<br><strong>Bonne expérience.</strong> Plante A : lumière et eau. Plante B : noir et eau. Seule la lumière change.</div>
      <h4>Mesurer et recommencer</h4>
      <ul>
        <li>Une mesure a toujours une <strong>unité</strong> : 25 g, 12 cm, 18 °C.</li>
        <li>On refait l'expérience, ou on compare avec d'autres groupes. Si les résultats se ressemblent, ils sont plus sûrs. On dit que l'expérience est <strong>reproductible</strong>.</li>
        <li>Deux mesures de la même chose sont rarement tout à fait égales : c'est la <strong>variabilité</strong> des mesures. C'est normal.</li>
        <li>Je range mes mesures dans un tableau ou un graphique pour mieux les comparer.</li>
        <li>Si les résultats sont très différents, on cherche pourquoi et on améliore la méthode.</li>
      </ul>
      <h4>D'autres façons de chercher</h4>
      <p>On ne peut pas toujours faire une expérience. On peut aussi observer, classer, fabriquer un <strong>modèle</strong> (une maquette, par exemple), mener une enquête ou lire des documents.</p>
      <h4>Faire un schéma scientifique</h4>
      <ul>
        <li>Je dessine au crayon, simplement, sans décoration.</li>
        <li>J'écris un <strong>titre</strong>.</li>
        <li>J'ajoute des <strong>légendes</strong> avec des traits à la règle.</li>
      </ul>
      <h4>Les faits d'abord</h4>
      <p>Un <strong>fait</strong> peut être vérifié. Une <strong>opinion</strong> est ce que quelqu'un pense. En sciences, si une idée est contredite par des faits vérifiés, il faut changer d'idée.</p>
      <p>Une information lue ou entendue peut être fausse. Je me demande : qui l'a écrite ? à quelle date ? avec quelles preuves ? Puis je compare avec une autre <strong>source</strong> sérieuse : un livre, un musée, un site scientifique.</p>
      <p>Les sciences sont faites pour tout le monde, filles et garçons. <strong>Marie Curie</strong> a étudié la radioactivité et a reçu deux prix Nobel, en 1903 et en 1911. <strong>Françoise Barré-Sinoussi</strong> a reçu le prix Nobel de médecine en 2008 pour la découverte du virus du sida.</p>
      <h4>La sécurité</h4>
      <p>Je ne goûte pas un produit, je ne mélange rien sans l'accord de l'adulte et je me lave les mains après les manipulations.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Citer les étapes de la démarche dans l'ordre.</li>
        <li>Écrire une hypothèse et imaginer une expérience où une seule chose change.</li>
        <li>Faire un schéma avec un titre et des légendes.</li>
      </ul>`},
    {id: "masse", title: "La masse : comparer et mesurer", content: `
      <h4>Qu'est-ce que la masse ?</h4>
      <div class="regle">La <strong>masse</strong> d'un objet indique la quantité de matière qu'il contient. On la mesure avec une <strong>balance</strong>. On l'exprime en <strong>grammes (g)</strong> ou en <strong>kilogrammes (kg)</strong>. 1 kg = 1 000 g.</div>
      <p>Un gros objet n'a pas toujours une grande masse. Un ballon de plage est plus gros qu'une boule de pétanque, mais sa masse est bien plus petite.</p>
      <h4>Comparer deux masses sans nombre</h4>
      <table><tr><th>Dispositif</th><th>Comment ça marche ?</th></tr>
        <tr><td><strong>Balance à plateaux</strong></td><td>On pose un objet dans chaque plateau. Le plateau qui descend porte l'objet de plus grande masse.</td></tr>
        <tr><td><strong>Balance à fléau</strong></td><td>Une barre, le fléau, pivote en son milieu. Elle penche du côté de la plus grande masse.</td></tr>
        <tr><td><strong>Poulie et cordelette</strong></td><td>On accroche un objet à chaque bout de la corde passée sur une poulie. L'objet de plus grande masse descend.</td></tr>
        <tr><td><strong>Balance romaine</strong></td><td>On déplace un poids le long d'une barre graduée jusqu'à l'équilibre.</td></tr>
      </table>
      <p>Si les plateaux restent au même niveau, les deux masses sont <strong>égales</strong>. Pour être sûr du résultat, on le vérifie avec un deuxième dispositif.</p>
      <h4>Mesurer une masse avec des masses marquées</h4>
      <div class="exemple">Sur une balance à plateaux, une pomme est en équilibre avec les masses 100 g, 50 g et 10 g. Sa masse est 100 + 50 + 10 = <strong>160 g</strong>.</div>
      <h4>Utiliser une balance électronique</h4>
      <p>1. Je pose la balance sur une table plate et je l'allume.<br>2. Je vérifie qu'elle affiche 0.<br>3. Je pose l'objet au milieu, sans m'appuyer.<br>4. Je lis le nombre et j'écris l'unité.</p>
      <h4>Mesurer la masse d'un liquide ou de grains</h4>
      <p>On ne peut pas verser de l'eau sur une balance : il faut un récipient. Mais la masse du récipient ne doit pas compter. Il y a deux méthodes.</p>
      <div class="regle"><strong>Méthode 1 : la tare.</strong> Je pose le récipient vide. J'appuie sur la touche <strong>tare</strong> : la balance revient à 0. Je verse le liquide. Le nombre affiché est la masse du liquide seul.</div>
      <div class="regle"><strong>Méthode 2 : la soustraction.</strong> Je pèse le récipient vide, puis le récipient plein. Masse du contenu = masse du récipient plein - masse du récipient vide.</div>
      <div class="exemple">Un bol vide a une masse de 180 g. Rempli de riz, il a une masse de 430 g.<br>Masse du riz : 430 - 180 = <strong>250 g</strong>.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Ne confonds pas <strong>masse</strong> (en grammes) et <strong>volume</strong> (la place occupée, en litres par exemple).</li>
        <li>N'oublie jamais l'unité. « 250 » tout seul ne veut rien dire.</li>
        <li>Avant une comparaison, vérifie que la balance est en équilibre à vide.</li>
        <li>La masse d'un objet ne change pas quand on le change de forme, comme une boule de pâte à modeler que l'on aplatit sans rien enlever.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Comparer les masses de deux objets avec un dispositif simple et vérifier avec un autre.</li>
        <li>Mesurer la masse d'un solide ou d'un liquide avec une balance.</li>
        <li>Utiliser la tare ou la soustraction pour trouver la masse du contenu d'un récipient.</li>
      </ul>`},
    {id: "melanges-separation", title: "Les mélanges et leur séparation", content: `
      <h4>Qu'est-ce qu'un mélange ?</h4>
      <div class="regle">Un <strong>mélange</strong> contient au moins deux <strong>constituants</strong>, c'est-à-dire deux matières différentes.</div>
      <ul>
        <li><strong>Mélange hétérogène</strong> : je distingue au moins deux constituants à l'œil nu. Exemples : eau et sable, eau et huile, salade de fruits.</li>
        <li><strong>Mélange homogène</strong> : je ne distingue pas les constituants à l'œil nu. Exemples : eau salée, eau sucrée, sirop dans l'eau bien mélangé.</li>
      </ul>
      <p>Un mélange peut réunir deux solides, comme du riz et des lentilles, ou un solide et un liquide, comme de l'eau et de la terre.</p>
      <h4>Trois techniques de séparation</h4>
      <table><tr><th>Technique</th><th>Principe</th><th>Matériel</th><th>Exemple</th></tr>
        <tr><td><strong>Tamisage</strong></td><td>Les petits grains passent par les trous, les gros restent</td><td>Tamis, passoire</td><td>Séparer du gravier et du sable</td></tr>
        <tr><td><strong>Décantation</strong></td><td>On laisse reposer : les solides plus lourds que l'eau tombent au fond</td><td>Bouteille, bocal</td><td>Eau et terre</td></tr>
        <tr><td><strong>Filtration</strong></td><td>Le liquide traverse le filtre, les solides sont retenus</td><td>Filtre à café, tissu, papier absorbant, entonnoir</td><td>Eau et marc de café</td></tr>
      </table>
      <h4>Le tamisage, du plus large au plus fin</h4>
      <p>Pour trier des cailloux, du gravier et du sable, on utilise plusieurs tamis. On commence par celui qui a les <strong>plus grands trous</strong>.</p>
      <div class="exemple">Tamis 1, grands trous : il retient les cailloux.<br>Tamis 2, trous moyens : il retient le gravier.<br>Le sable passe partout et se retrouve en bas.<br>Si l'on commençait par le tamis le plus fin, les cailloux et le gravier resteraient ensemble dessus : ils ne seraient pas séparés.</div>
      <h4>Nettoyer de l'eau boueuse</h4>
      <p>1. <strong>Décantation</strong> : je laisse la bouteille immobile pendant plusieurs heures. La terre se dépose au fond. L'eau du dessus devient plus claire.<br>2. Je récupère cette eau en la versant doucement. Je peux aussi faire percer un trou dans la bouteille, <strong>juste au-dessus du dépôt</strong>. Trop bas, la terre sortirait ; trop haut, il resterait beaucoup d'eau dans la bouteille.<br>3. <strong>Filtration</strong> : je verse l'eau dans un filtre. Il retient de petits grains qui restaient.</p>
      <p>Plus les trous du filtre sont petits, plus l'eau obtenue est claire. Un papier filtre retient plus de grains qu'un tissu aux mailles larges.</p>
      <h4>Séparer pour protéger la planète</h4>
      <p>On trie aussi les déchets : le verre, le papier et les emballages sont séparés pour être recyclés. Dans une station d'épuration, on tamise, on décante et on filtre les eaux usées, puis d'autres traitements les nettoient avant leur retour à la rivière. L'eau est précieuse : en classe, je réutilise l'eau claire de mes expériences pour arroser.</p>
      <h4>Schématiser l'expérience</h4>
      <p>Mon schéma montre le matériel, le mélange de départ, le filtre et ce que j'obtiens. J'écris un titre et des légendes : entonnoir, filtre, solide retenu, liquide filtré.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Une eau claire n'est <strong>pas forcément potable</strong>. Elle peut contenir des microbes ou des produits dissous, invisibles. Ne la bois jamais.</li>
        <li>La filtration ne sépare pas le sel de l'eau salée : le sel est dissous et passe à travers le filtre.</li>
        <li>Décanter demande du temps et de ne pas bouger le récipient.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Dire si un mélange est homogène ou hétérogène.</li>
        <li>Choisir la bonne technique de séparation et expliquer ce choix.</li>
        <li>Ranger des tamis dans le bon ordre.</li>
        <li>Schématiser une décantation ou une filtration.</li>
      </ul>`},
    {id: "dissolution-saturation", title: "La dissolution et la saturation", content: `
      <h4>Que se passe-t-il quand on met du sel dans l'eau ?</h4>
      <p>Je verse une cuillère de sel dans un verre d'eau et je remue. Je ne vois plus le sel. Il n'a pourtant pas disparu : l'eau est salée. Le sel s'est <strong>dissous</strong>.</p>
      <div class="regle">La <strong>dissolution</strong> se produit quand un solide se mélange si bien à un liquide qu'on ne le voit plus. On obtient un mélange homogène. Un solide qui se dissout dans l'eau est <strong>soluble</strong> dans l'eau.</div>
      <h4>Trier des solides</h4>
      <table><tr><th>Solide mis dans l'eau</th><th>Ce que l'on observe</th><th>Conclusion</th></tr>
        <tr><td>Sel</td><td>On ne le voit plus</td><td>Soluble</td></tr>
        <tr><td>Sucre</td><td>On ne le voit plus</td><td>Soluble</td></tr>
        <tr><td>Colorant alimentaire en poudre</td><td>L'eau est colorée, sans grains</td><td>Soluble</td></tr>
        <tr><td>Sable</td><td>Les grains tombent au fond</td><td>Non soluble</td></tr>
        <tr><td>Café moulu</td><td>L'eau devient brune, mais des grains restent</td><td>Seule une partie se dissout</td></tr>
      </table>
      <h4>Vérifier avec un filtre</h4>
      <p>Je verse chaque mélange dans un filtre :</p>
      <ul>
        <li>le sable reste dans le filtre : il n'était pas dissous ;</li>
        <li>le sel passe avec l'eau, et rien ne reste dans le filtre : il était dissous.</li>
      </ul>
      <div class="regle">Si l'eau filtrée est claire et que rien ne reste dans le filtre, le solide est dissous : il est passé à travers avec l'eau.</div>
      <h4>La saturation</h4>
      <p>J'ajoute du sel, cuillère après cuillère, dans la même eau. Au bout d'un moment, le sel ne se dissout plus, même si je remue longtemps. Il reste au fond. L'eau est <strong>saturée</strong> en sel.</p>
      <div class="regle">La <strong>saturation</strong> est atteinte quand le liquide ne peut plus dissoudre davantage de solide.</div>
      <h4>Trouver la quantité maximale</h4>
      <p>1. Je mesure 100 mL d'eau.<br>2. J'ajoute une cuillère <strong>rase</strong> de sel. Je remue jusqu'à ce qu'il soit dissous.<br>3. Je recommence et je compte les cuillères.<br>4. Je m'arrête quand des grains restent au fond malgré l'agitation.<br>5. La quantité maximale est celle dissoute juste avant.</p>
      <div class="exemple">Une cuillère rase contient 5 g de sel. Dans 100 mL d'eau, 7 cuillères se dissolvent, mais pas la huitième en entier. J'ai donc dissous au moins 7 × 5 = <strong>35 g</strong>. Les scientifiques mesurent environ 36 g pour 100 mL d'eau à 20 °C.</div>
      <p>Cette quantité dépend du solide : dans la même eau, on peut dissoudre beaucoup plus de sucre que de sel. Elle dépend aussi du volume d'eau : avec plus d'eau, on peut dissoudre plus de sel. C'est pour cela que l'on garde toujours le même volume d'eau pendant l'expérience.</p>
      <h4>Comparer avec les autres groupes</h4>
      <p>Si les résultats sont différents, on cherche pourquoi : cuillères plus ou moins pleines, volume d'eau différent, agitation trop courte. On améliore la méthode : cuillère rase ou, mieux, balance pour peser le sel.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li><strong>Dissoudre</strong> n'est pas <strong>fondre</strong>. Un glaçon fond : il passe de solide à liquide à cause de la chaleur. Le sucre se dissout dans l'eau.</li>
        <li>Invisible ne veut pas dire disparu.</li>
        <li>On ne goûte jamais un mélange en sciences sans l'accord de l'adulte.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Trier des solides solubles et non solubles dans l'eau.</li>
        <li>Expliquer pourquoi un solide dissous traverse le filtre.</li>
        <li>Chercher la quantité maximale de solide que l'on peut dissoudre dans un volume d'eau.</li>
      </ul>`},
    {id: "distance-duree", title: "Le mouvement : distance et durée", content: `
      <h4>Décrire un déplacement</h4>
      <p>Un objet qui se déplace part d'un endroit et arrive à un autre.</p>
      <ul>
        <li>Le <strong>point de départ</strong> est l'endroit où se trouve l'objet au début.</li>
        <li>Le <strong>point d'arrivée</strong> est l'endroit où il se trouve à la fin.</li>
      </ul>
      <p>Pour bien mesurer, il faut choisir un <strong>repère</strong> sur l'objet et garder toujours le même. Par exemple, pour une petite voiture, je choisis l'avant des roues avant.</p>
      <h4>Mesurer une distance</h4>
      <div class="regle">La <strong>distance parcourue</strong> est la longueur du chemin suivi par l'objet. On la mesure en centimètres, en mètres ou en kilomètres.</div>
      <table><tr><th>Outil</th><th>Quand l'utiliser ?</th></tr>
        <tr><td>Règle</td><td>Petites distances en ligne droite</td></tr>
        <tr><td>Mètre ruban</td><td>Distances de plusieurs mètres</td></tr>
        <tr><td>Gabarit (bande de papier ou baguette de longueur connue)</td><td>On le reporte plusieurs fois bout à bout</td></tr>
        <tr><td>Ficelle</td><td>Chemin courbe : on suit le chemin, puis on mesure la ficelle tendue</td></tr>
      </table>
      <div class="exemple">Un gabarit mesure 20 cm. Je le reporte 7 fois entre le départ et l'arrivée. Distance : 7 × 20 = 140 cm, soit <strong>1 m 40 cm</strong>.</div>
      <h4>Mesurer une durée</h4>
      <div class="regle">Un <strong>instant</strong> est un moment précis, par exemple 10 h 15. Une <strong>durée</strong> est le temps qui s'écoule entre deux instants. On la mesure en secondes, en minutes ou en heures.</div>
      <p>On utilise un <strong>chronomètre</strong>. On le déclenche à l'instant du départ et on l'arrête à l'instant de l'arrivée.</p>
      <div class="exemple">Une élève part à 10 h 15 et arrive à 10 h 22. La durée du trajet est de <strong>7 minutes</strong>, car 22 - 15 = 7.</div>
      <h4>Une expérience : la petite voiture</h4>
      <p>1. Je trace une ligne de départ en bas d'une petite pente.<br>2. Je lâche la voiture du haut de la pente, sans la pousser.<br>3. Je déclenche le chronomètre quand elle passe la ligne.<br>4. Je l'arrête quand la voiture s'immobilise et je marque le point d'arrivée.<br>5. Je mesure la distance et je note la durée.<br>6. Je recommence plusieurs fois.</p>
      <table><tr><th>Essai</th><th>Distance</th><th>Durée</th></tr>
        <tr><td>1</td><td>150 cm</td><td>3 s</td></tr>
        <tr><td>2</td><td>156 cm</td><td>3 s</td></tr>
        <tr><td>3</td><td>147 cm</td><td>3 s</td></tr>
      </table>
      <p>Les résultats sont proches, mais pas identiques. C'est normal : une mesure n'est jamais parfaite. On appuie un peu trop tôt ou trop tard, ou bien la voiture dévie.</p>
      <h4>En sport aussi</h4>
      <p>Pour une course de 50 m, la distance est la même pour tout le monde, mais la durée change. Pour une course de 6 minutes, la durée est la même et c'est la distance qui change.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Place le <strong>zéro</strong> de la règle, et pas le bord, sur le point de départ.</li>
        <li>« 10 h 15 » est un instant. « 15 minutes » est une durée.</li>
        <li>1 minute = 60 secondes : 1 min 20 s font 80 s, et non 120 s.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Repérer le départ et l'arrivée d'un déplacement.</li>
        <li>Mesurer une distance avec un mètre ou un gabarit.</li>
        <li>Mesurer une durée avec un chronomètre et la distinguer d'un instant.</li>
      </ul>`},
    {id: "lumiere-ombres", title: "La lumière et les ombres", content: `
      <h4>La source de lumière</h4>
      <p>Une <strong>source de lumière</strong> produit de la lumière : le Soleil, une lampe allumée, une flamme. Pour voir un objet, il faut que de la lumière venant de lui arrive dans nos yeux.</p>
      <h4>Trois sortes de matériaux</h4>
      <table><tr><th>Matériau</th><th>Que fait la lumière ?</th><th>Ce que l'on voit à travers</th><th>Exemples</th></tr>
        <tr><td><strong>Transparent</strong></td><td>Elle passe presque entièrement</td><td>On voit nettement</td><td>Vitre, eau claire</td></tr>
        <tr><td><strong>Translucide</strong></td><td>Elle passe en partie</td><td>On voit flou</td><td>Papier calque, verre dépoli</td></tr>
        <tr><td><strong>Opaque</strong></td><td>Elle ne passe pas</td><td>On ne voit rien</td><td>Carton, bois, métal</td></tr>
      </table>
      <div class="exemple"><strong>Le test.</strong> Je place le matériau devant un texte éclairé. Je lis facilement : transparent. Je devine de la lumière, mais je ne peux pas lire : translucide. Je ne vois rien : opaque.</div>
      <h4>Comment se forme une ombre ?</h4>
      <div class="regle">Une <strong>ombre</strong> est une zone qui reçoit moins de lumière, parce qu'un objet opaque bloque la lumière d'une source.</div>
      <p>Il faut donc trois choses : une <strong>source</strong>, un <strong>objet opaque</strong> et une surface, l'<strong>écran</strong>. L'objet est <strong>entre</strong> la source et l'écran. L'ombre est <strong>à l'opposé de</strong> la source.</p>
      <ul>
        <li><strong>Ombre propre</strong> : la partie de l'objet qui n'est pas éclairée, du côté opposé à la source.</li>
        <li><strong>Ombre portée</strong> : l'ombre que l'objet forme sur le sol, un mur ou un écran.</li>
      </ul>
      <div class="exemple">J'éclaire une balle par la gauche. Sa moitié droite est sombre : c'est l'ombre propre. Sur la table, à droite de la balle, il y a une tache sombre : c'est l'ombre portée.</div>
      <h4>Changer la taille de l'ombre</h4>
      <p>On éclaire un objet avec une lampe. On déplace un seul élément à la fois.</p>
      <table><tr><th>Je déplace</th><th>Résultat</th></tr>
        <tr><td>L'objet vers la lampe</td><td>L'ombre grandit</td></tr>
        <tr><td>L'objet vers l'écran</td><td>L'ombre rétrécit</td></tr>
        <tr><td>La lampe vers l'objet</td><td>L'ombre grandit</td></tr>
        <tr><td>La lampe loin de l'objet</td><td>L'ombre rétrécit</td></tr>
        <tr><td>L'écran loin de l'objet</td><td>L'ombre grandit</td></tr>
      </table>
      <div class="regle"><strong>Astuce.</strong> Plus l'objet est proche de la lampe, plus son ombre est grande.</div>
      <h4>Changer la position ou la forme</h4>
      <p>Si je déplace la lampe vers la gauche, l'ombre se déplace vers la droite. Si je tourne l'objet, l'ombre peut changer de forme : l'ombre d'une boîte de conserve peut être un rectangle ou un disque.</p>
      <h4>Schématiser une ombre</h4>
      <p>1. Je dessine la source, l'objet et l'écran.<br>2. Je trace à la règle deux traits qui partent de la source et touchent les bords de l'objet.<br>3. Je les prolonge jusqu'à l'écran : l'ombre portée est entre les deux.<br>4. J'écris les légendes.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>L'ombre n'est pas un reflet : elle n'a pas les détails de l'objet.</li>
        <li>L'ombre n'est pas du même côté que la source.</li>
        <li>Ne regarde jamais le Soleil en face, ni un laser.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Classer des matériaux en transparents, translucides et opaques, et expliquer ton choix.</li>
        <li>Distinguer ombre propre et ombre portée sur un schéma.</li>
        <li>Prévoir comment change une ombre quand on déplace la source, l'objet ou l'écran.</li>
      </ul>`},
    {id: "soleil-lune", title: "L'ombre du bâton et les phases de la Lune", content: `
      <h4>L'ombre d'un bâton pendant la journée</h4>
      <p>On plante un bâton bien droit dans la cour, un jour de soleil. Toutes les heures, on trace son ombre à la craie.</p>
      <table><tr><th>Moment (en France hexagonale)</th><th>Position du Soleil</th><th>Ombre du bâton</th></tr>
        <tr><td>Matin</td><td>Vers l'est, bas dans le ciel</td><td>Longue, vers l'ouest</td></tr>
        <tr><td>Milieu de la journée</td><td>Au sud, au plus haut</td><td>La plus courte, vers le nord</td></tr>
        <tr><td>Soir</td><td>Vers l'ouest, bas dans le ciel</td><td>Longue, vers l'est</td></tr>
      </table>
      <div class="regle">Plus le Soleil est bas dans le ciel, plus l'ombre est longue. L'ombre est toujours à l'opposé du Soleil.</div>
      <p>Autrefois, on utilisait cette ombre pour lire l'heure : c'est le principe du <strong>cadran solaire</strong>.</p>
      <h4>Un déplacement apparent</h4>
      <p><strong>Du point de vue de la cour de récréation</strong>, nous voyons le Soleil se déplacer dans le ciel. On parle de déplacement <strong>apparent</strong>, car c'est en réalité la <strong>Terre</strong> qui tourne sur elle-même, en un jour environ.</p>
      <h4>Pourquoi voit-on la Lune ?</h4>
      <p>La Lune ne produit pas de lumière. Elle est éclairée par le <strong>Soleil</strong>. Une moitié de la Lune est donc toujours éclairée. Comme la Lune tourne autour de la Terre, nous voyons une partie plus ou moins grande de cette moitié.</p>
      <div class="regle">Les différentes formes visibles de la Lune s'appellent les <strong>phases de la Lune</strong>. Une <strong>lunaison</strong> est la durée entre deux nouvelles lunes : environ <strong>29 jours et demi</strong>.</div>
      <h4>Les phases dans l'ordre</h4>
      <p>Voici ce que l'on voit depuis la France hexagonale.</p>
      <table><tr><th>Phase</th><th>Ce que l'on voit</th></tr>
        <tr><td>1. <strong>Nouvelle lune</strong></td><td>La Lune n'est pas visible</td></tr>
        <tr><td>2. <strong>Premier croissant</strong></td><td>Fin croissant éclairé à droite</td></tr>
        <tr><td>3. <strong>Premier quartier</strong></td><td>Moitié droite éclairée</td></tr>
        <tr><td>4. <strong>Lune gibbeuse croissante</strong></td><td>Presque toute la Lune</td></tr>
        <tr><td>5. <strong>Pleine lune</strong></td><td>Disque entier</td></tr>
        <tr><td>6. <strong>Lune gibbeuse décroissante</strong></td><td>La partie éclairée diminue</td></tr>
        <tr><td>7. <strong>Dernier quartier</strong></td><td>Moitié gauche éclairée</td></tr>
        <tr><td>8. <strong>Dernier croissant</strong></td><td>Fin croissant éclairé à gauche</td></tr>
      </table>
      <p>Puis le cycle recommence. Il y a à peu près une semaine entre la nouvelle lune et le premier quartier, puis entre le premier quartier et la pleine lune.</p>
      <div class="exemple"><strong>Astuce.</strong> Ajoute un trait droit à gauche du premier croissant ou du premier quartier : tu obtiens un <strong>p</strong>, comme <strong>p</strong>remier. Ajoute-le à droite du dernier : tu obtiens un <strong>d</strong>, comme <strong>d</strong>ernier.</div>
      <h4>Observer la Lune pendant deux lunaisons</h4>
      <p>1. Je prépare un tableau avec les dates, sur deux mois environ.<br>2. À chaque observation, je dessine la partie éclairée.<br>3. Je note le nom de la phase.<br>4. Je compare les deux mois : les formes reviennent dans le même ordre. C'est un <strong>cycle</strong>.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Les phases ne viennent pas de l'ombre de la Terre. Cette ombre n'explique que les éclipses de Lune, qui sont plus rares.</li>
        <li>La Lune est parfois visible en plein jour.</li>
        <li>La Lune ne change pas de forme : elle reste une boule.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Décrire l'ombre d'un bâton du matin au soir et la relier à la position du Soleil.</li>
        <li>Nommer, dessiner et ranger les phases de la Lune.</li>
        <li>Expliquer ce qu'est une lunaison.</li>
      </ul>`},
    {id: "especes-classification", title: "Les espèces et la classification", content: `
      <h4>Qu'est-ce qu'une espèce ?</h4>
      <div class="regle">Une <strong>espèce</strong> est un ensemble d'individus capables de se reproduire entre eux et d'avoir des petits qui pourront, eux aussi, se reproduire. On dit que ces individus sont <strong>interféconds</strong>. Un <strong>individu</strong> est un seul être vivant.</div>
      <div class="exemple">Un caniche et un labrador sont très différents. Pourtant, ils peuvent avoir des petits ensemble. Ils sont de la même espèce : le chien.<br>Un chien et un chat ne peuvent pas avoir de petits ensemble. Ce sont deux espèces différentes.</div>
      <h4>Trier, ranger, classer</h4>
      <ul>
        <li><strong>Trier</strong> : séparer selon un critère, par exemple ceux qui volent et ceux qui ne volent pas.</li>
        <li><strong>Ranger</strong> : mettre dans un ordre, par exemple du plus petit au plus grand.</li>
        <li><strong>Classer</strong> : réunir ceux qui <strong>possèdent</strong> les mêmes attributs.</li>
      </ul>
      <p>Un <strong>attribut</strong> est un élément du corps que l'on peut observer : des poils, des plumes, quatre membres, un squelette.</p>
      <h4>Construire des groupes emboîtés</h4>
      <p>Prenons cinq espèces et cherchons ce qu'elles ont.</p>
      <table><tr><th></th><th>Squelette avec vertèbres</th><th>Quatre membres</th><th>Poils et mamelles</th><th>Plumes</th></tr>
        <tr><td>Truite</td><td>oui</td><td>non</td><td>non</td><td>non</td></tr>
        <tr><td>Grenouille</td><td>oui</td><td>oui</td><td>non</td><td>non</td></tr>
        <tr><td>Merle</td><td>oui</td><td>oui (deux pattes et deux ailes)</td><td>non</td><td>oui</td></tr>
        <tr><td>Chat</td><td>oui</td><td>oui</td><td>oui</td><td>non</td></tr>
        <tr><td>Chauve-souris</td><td>oui</td><td>oui (deux pattes et deux ailes)</td><td>oui</td><td>non</td></tr>
      </table>
      <p>On dessine des boîtes placées les unes dans les autres :</p>
      <ul>
        <li><strong>Grande boîte</strong>, squelette avec vertèbres : les cinq espèces. Ce sont des <strong>vertébrés</strong>.</li>
        <li><strong>Boîte à l'intérieur</strong>, quatre membres : grenouille, merle, chat, chauve-souris.</li>
        <li><strong>Boîte encore plus petite</strong>, poils et mamelles : chat, chauve-souris. Ce sont des <strong>mammifères</strong>.</li>
      </ul>
      <h4>Qui est plus proche de qui ?</h4>
      <div class="regle">Plus deux espèces partagent de boîtes, plus elles sont proches parentes.</div>
      <p>La chauve-souris est donc plus proche du chat que du merle, même si elle vole. Elle a des poils et des mamelles, comme le chat. Les espèces qui partagent un attribut l'ont reçu d'un ancêtre commun.</p>
      <h4>Identifier une espèce avec une clé</h4>
      <p>Une <strong>clé de détermination</strong> est une suite de questions. Chaque réponse mène à la question suivante, jusqu'au nom de l'être vivant.</p>
      <div class="exemple"><strong>Mini-clé des petites bêtes.</strong><br>1. A-t-elle des pattes ? Non : ver de terre, limace ou escargot. Oui : va en 2.<br>2. A-t-elle six pattes ? Oui : c'est un insecte. Non : va en 3.<br>3. A-t-elle huit pattes ? Oui : c'est une araignée ou une espèce proche. Non : va en 4.<br>4. A-t-elle quatorze pattes ? Oui : c'est un cloporte. Non : c'est peut-être un mille-pattes.</div>
      <p>J'observe d'abord moi-même. Ensuite, une application peut proposer des noms à partir d'une photo grâce à l'intelligence artificielle. Elle donne plusieurs réponses, de la plus probable à la moins probable. Elle n'est donc pas certaine et peut se tromper : je compare avec ma clé.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>On ne classe pas avec ce qu'un animal n'a pas, ni avec ce qu'il mange, ni avec l'endroit où il vit.</li>
        <li>Une clé sert à trouver un nom. Une classification montre des liens de parenté.</li>
        <li>Le dauphin n'est pas un poisson : il a des mamelles et respire avec des poumons. C'est un mammifère.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Définir une espèce.</li>
        <li>Classer quatre à six espèces en groupes emboîtés et dire lesquelles sont les plus proches.</li>
        <li>Utiliser une clé de détermination.</li>
      </ul>`},
    {id: "reproduction-animaux", title: "La reproduction et le développement des animaux", content: `
      <h4>De la fécondation à la naissance</h4>
      <p>Chez la plupart des animaux, il faut un mâle et une femelle pour avoir des petits. C'est la <strong>reproduction sexuée</strong>.</p>
      <ul>
        <li>Le mâle produit des <strong>spermatozoïdes</strong>.</li>
        <li>La femelle produit des <strong>ovules</strong>.</li>
      </ul>
      <div class="regle">La <strong>fécondation</strong> est la rencontre d'un spermatozoïde et d'un ovule. Ils s'unissent et forment un <strong>œuf fécondé</strong>, aussi appelé cellule-œuf : c'est le début d'un nouvel être vivant.</div>
      <h4>Les étapes du développement</h4>
      <p>1. <strong>Fécondation</strong> : formation de l'œuf fécondé.<br>2. <strong>Développement de l'embryon</strong> : il grandit et ses organes se forment. Cela se passe dans l'œuf pondu ou dans le corps de la femelle, dans ses <strong>voies génitales</strong> (ses organes de la reproduction).<br>3. <strong>Éclosion</strong> (il sort de l'œuf) ou <strong>naissance</strong> (il sort du ventre de la mère). C'est une <strong>larve</strong>, comme le têtard, ou un <strong>jeune</strong>, comme le poussin.</p>
      <h4>Fécondation externe ou interne</h4>
      <table><tr><th></th><th>Fécondation externe</th><th>Fécondation interne</th></tr>
        <tr><td>Où ?</td><td>À l'extérieur du corps, le plus souvent dans l'eau</td><td>Dans le corps de la femelle, après un accouplement</td></tr>
        <tr><td>Exemples</td><td>Truite, grenouille, oursin</td><td>Poule, lézard, papillon, chat, dauphin</td></tr>
      </table>
      <p>Chez la truite, la femelle pond des ovules dans l'eau et le mâle les arrose de spermatozoïdes. L'eau permet aux spermatozoïdes de nager.</p>
      <h4>Ovipare ou vivipare</h4>
      <table><tr><th></th><th>Ovipare</th><th>Vivipare</th></tr>
        <tr><td>Définition</td><td>La femelle <strong>pond des œufs</strong></td><td>Le petit se développe <strong>dans le ventre de la mère</strong></td></tr>
        <tr><td>Nourriture de l'embryon</td><td>Les réserves de l'œuf</td><td>Apportée par la mère</td></tr>
        <tr><td>Fin du développement</td><td>Éclosion</td><td>Naissance</td></tr>
        <tr><td>Exemples</td><td>Poule, truite, grenouille, tortue, papillon</td><td>Chat, vache, baleine, être humain</td></tr>
      </table>
      <h4>Relier les deux idées</h4>
      <div class="regle">Si la fécondation est <strong>externe</strong>, l'animal est <strong>ovipare</strong>. Si elle est <strong>interne</strong>, l'animal peut être <strong>ovipare</strong>, comme la poule, ou <strong>vivipare</strong>, comme le chat.</div>
      <p>Un animal vivipare a toujours une fécondation interne, puisque le petit grandit dans la mère.</p>
      <h4>Deux exemples</h4>
      <div class="exemple"><strong>La poule, ovipare.</strong> Le coq s'accouple avec la poule : la fécondation est interne. La poule pond l'œuf et le garde au chaud : elle le couve. L'embryon se nourrit du jaune et du blanc. Après environ <strong>21 jours</strong>, le poussin casse la coquille.</div>
      <div class="exemple"><strong>La chatte, vivipare.</strong> Après l'accouplement, les petits se développent dans son ventre pendant environ <strong>deux mois</strong> : c'est la gestation. Ils reçoivent leur nourriture de la mère. Après la naissance, elle les allaite.</div>
      <h4>Après l'éclosion</h4>
      <p>Certains jeunes ressemblent à leurs parents, comme le poussin. D'autres sont très différents : le têtard devient grenouille et la chenille devient papillon. Cette transformation s'appelle la <strong>métamorphose</strong>.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Les œufs que l'on achète pour manger ne sont en général pas fécondés : aucun poussin ne peut y naître.</li>
        <li>Presque tous les mammifères sont vivipares, mais pas tous : l'ornithorynque pond des œufs.</li>
        <li>Ovipare ne veut pas dire fécondation externe.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Décrire dans l'ordre les étapes, de la fécondation à la naissance ou à l'éclosion.</li>
        <li>Distinguer un animal ovipare et un animal vivipare.</li>
        <li>Relier le type de fécondation au mode de reproduction.</li>
      </ul>`},
    {id: "ecosystemes", title: "Les écosystèmes", content: `
      <h4>Qu'est-ce qu'un écosystème ?</h4>
      <div class="regle">Un <strong>écosystème</strong> est un ensemble formé par des <strong>êtres vivants</strong>, leur <strong>milieu de vie</strong> et toutes les <strong>relations</strong> entre eux.</div>
      <p>Une forêt, une mare, une haie, une plage ou un vieux mur sont des écosystèmes. Ils peuvent être immenses ou tout petits.</p>
      <h4>Décrire le milieu</h4>
      <table><tr><th>Caractéristique</th><th>Question</th><th>Instrument ou moyen</th></tr>
        <tr><td><strong>Altitude</strong></td><td>À quelle hauteur au-dessus de la mer ?</td><td>Carte, altimètre</td></tr>
        <tr><td><strong>Latitude</strong></td><td>Près de l'équateur ou près d'un pôle ?</td><td>Carte, globe</td></tr>
        <tr><td><strong>Température</strong></td><td>Fait-il chaud ou froid ?</td><td>Thermomètre</td></tr>
        <tr><td><strong>Humidité</strong></td><td>L'air et le sol sont-ils humides ?</td><td>Hygromètre</td></tr>
        <tr><td><strong>Pluviométrie</strong></td><td>Combien de pluie tombe-t-il ?</td><td>Pluviomètre</td></tr>
        <tr><td><strong>Luminosité</strong></td><td>Y a-t-il beaucoup de lumière ?</td><td>Luxmètre</td></tr>
      </table>
      <h4>Décrire les êtres vivants</h4>
      <p>La <strong>biodiversité</strong> est la variété des êtres vivants. Pour la décrire, on fait un relevé : on note les animaux, les plantes et les champignons observés, et leur nombre.</p>
      <h4>Chaque être vivant a ses besoins</h4>
      <p>On trouve un être vivant là où le milieu lui convient.</p>
      <div class="exemple"><strong>Sous une pierre</strong> : il fait sombre et humide. On y trouve des cloportes, car ils se dessèchent vite à l'air sec.<br><strong>Sur un mur au soleil</strong> : il fait chaud et sec. On y voit des lézards, qui ont besoin de chaleur pour être actifs.<br><strong>En haute montagne</strong> : il fait froid et il y a du vent. Les plantes y sont petites et proches du sol.</div>
      <p>Un écosystème n'est pas figé. Si le milieu change, les êtres vivants présents changent aussi. Quand une mare s'assèche, les têtards ne peuvent plus y vivre.</p>
      <h4>Les relations entre espèces</h4>
      <table><tr><th>Relation</th><th>Définition</th><th>Exemple</th></tr>
        <tr><td><strong>Prédation</strong></td><td>Un animal, le prédateur, en capture un autre, la proie, pour le manger</td><td>La coccinelle mange des pucerons</td></tr>
        <tr><td><strong>Coopération</strong></td><td>Les deux espèces en tirent un avantage</td><td>L'abeille prend le nectar et transporte le pollen de la fleur, ce qui aide la plante à se reproduire</td></tr>
      </table>
      <p>Autre coopération : des fourmis protègent des pucerons contre les coccinelles. En échange, elles boivent le liquide sucré qu'ils rejettent.</p>
      <h4>Étudier un écosystème proche</h4>
      <p>1. Je choisis un lieu : une haie, un coin de pelouse, une mare.<br>2. Je mesure la température et j'observe la lumière et l'humidité.<br>3. Je note les êtres vivants, sans les abîmer.<br>4. Je compare avec un autre lieu et je cherche ce qui explique les différences.</p>
      <div class="exemple">Haie : 17 °C, ombre, sol humide : cloportes, escargots, araignées, merle. Cour goudronnée : 24 °C, soleil, sol sec : quelques fourmis. La haie offre de l'abri et de la nourriture : sa biodiversité est plus grande.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Un écosystème ne comprend pas que des animaux : il y a aussi les plantes, les champignons, le sol, l'eau et l'air.</li>
        <li>Une ville contient aussi des écosystèmes, comme un parc ou une berge.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Définir un écosystème.</li>
        <li>Décrire le milieu et la biodiversité d'un lieu proche.</li>
        <li>Expliquer pourquoi une espèce vit à cet endroit.</li>
        <li>Distinguer prédation et coopération.</li>
      </ul>`},
    {id: "reseaux-alimentaires", title: "Les réseaux alimentaires", content: `
      <h4>Manger pour vivre et grandir</h4>
      <p>Les animaux mangent d'autres êtres vivants : des plantes, des animaux, des champignons ou leurs restes. Avec cette nourriture, ils fabriquent leur propre corps : muscles, os, poils. C'est pour cela qu'ils <strong>grandissent</strong> et que leur <strong>masse augmente</strong>.</p>
      <p>En grandissant, l'animal <strong>produit de la matière</strong>. On le vérifie en mesurant sa longueur ou sa masse.</p>
      <div class="exemple"><strong>Une jeune chenille.</strong> Elle mange des feuilles chaque jour.<br>Jour 1 : 2 cm. Jour 5 : 3 cm. Jour 10 : 5 cm. Elle a grandi de 5 - 2 = <strong>3 cm</strong>. Sans feuilles, elle cesse de grandir et finit par mourir.</div>
      <h4>Les régimes alimentaires</h4>
      <ul>
        <li><strong>Végétarien</strong> (ou herbivore) : il mange des végétaux. Exemples : lapin, chenille.</li>
        <li><strong>Carnivore</strong> : il mange des animaux. Exemples : buse, chouette, araignée.</li>
        <li><strong>Omnivore</strong> : il mange des végétaux et des animaux. Exemples : sanglier, être humain.</li>
      </ul>
      <h4>La chaîne alimentaire</h4>
      <div class="regle">Une <strong>chaîne alimentaire</strong> est une suite d'êtres vivants où chacun est mangé par le suivant. La <strong>flèche</strong> va de l'être vivant mangé vers celui qui le mange. Elle veut dire « est mangé par ». Elle montre le <strong>transfert de matière</strong> : la matière passe du mangé au mangeur.</div>
      <div class="exemple">feuille de chêne → chenille → mésange → épervier</div>
      <p>Le premier maillon est presque toujours un <strong>végétal</strong>.</p>
      <h4>Le réseau alimentaire</h4>
      <p>Un animal mange en général plusieurs espèces. Les chaînes se croisent donc et forment un <strong>réseau alimentaire</strong>.</p>
      <div class="exemple"><strong>Un petit réseau de campagne.</strong><br>herbe → lapin → renard<br>herbe → campagnol → renard<br>campagnol → chouette<br>graines → campagnol</div>
      <h4>Dessiner un réseau : la méthode</h4>
      <p>1. J'écris les végétaux en bas.<br>2. J'écris au-dessus les animaux qui les mangent, puis leurs prédateurs.<br>3. Je relie avec des flèches, toujours du mangé vers le mangeur.<br>4. Je relis chaque flèche : « l'herbe est mangée par le lapin ».</p>
      <h4>Et si un maillon change ?</h4>
      <p>Dans un réseau, tout est lié. Une forte baisse ou une forte hausse d'une espèce agit sur les autres.</p>
      <div class="exemple"><strong>Dans le réseau ci-dessus</strong>, les campagnols disparaissent. Les chouettes ont moins à manger et leur nombre baisse. Les renards mangent plus de lapins, et il peut y avoir moins de lapins.</div>
      <h4>Quand l'être humain agit</h4>
      <ul>
        <li><strong>La surpêche</strong> : on pêche trop de poissons, trop vite. Ils n'ont plus le temps de se reproduire. Leurs prédateurs manquent de nourriture et leurs proies peuvent devenir plus nombreuses.</li>
        <li><strong>Les espèces invasives</strong> : une espèce venue d'ailleurs se multiplie et nuit aux espèces locales. Le frelon asiatique, arrivé en France vers 2004, attaque les abeilles. Il y a alors moins d'insectes pour polliniser les fleurs.</li>
      </ul>
      <p>L'être humain peut aussi agir pour protéger. Si l'on pêche moins, les poissons peuvent redevenir plus nombreux. Mais si le milieu a été trop abîmé, il ne se rétablit pas toujours.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Le sens de la flèche : carotte → lapin, et jamais l'inverse. La flèche suit la nourriture.</li>
        <li>Si un prédateur disparaît, ce n'est pas forcément une bonne nouvelle : ses proies peuvent devenir trop nombreuses et manger trop de plantes.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Écrire une chaîne et un réseau avec des flèches dans le bon sens.</li>
        <li>Expliquer le lien entre nourriture et croissance.</li>
        <li>Prévoir ce qui peut arriver quand le nombre d'une espèce change beaucoup.</li>
      </ul>`},
    {id: "besoins-vegetaux", title: "Les besoins des végétaux", content: `
      <h4>Une plante se nourrit, mais ne mange pas</h4>
      <p>Une plante est un être vivant. Elle naît, grandit, se reproduit et meurt. Elle ne mange pas d'autres êtres vivants. De quoi a-t-elle besoin pour grandir ?</p>
      <div class="regle">Pour bien grandir, une plante verte a besoin d'<strong>eau</strong>, de <strong>lumière</strong>, d'<strong>air</strong> (elle y prend un gaz, le dioxyde de carbone) et de <strong>sels minéraux</strong>, présents dans le sol. Il lui faut aussi une <strong>température</strong> qui lui convient.</div>
      <h4>Chercher avec des expériences</h4>
      <p>J'écris mon hypothèse et ce que je devrais observer : « <strong>Si</strong> la plante a besoin de lumière, <strong>alors</strong> elle poussera mal dans le noir. » Cette conséquence peut être vérifiée.</p>
      <p>Pour savoir si un élément est nécessaire, on compare deux plantes semblables. On ne change qu'<strong>une seule condition</strong>. La plante qui a tout s'appelle le <strong>témoin</strong>.</p>
      <table><tr><th>Pot</th><th>Eau</th><th>Lumière</th><th>Terreau</th><th>Résultat après deux à trois semaines</th></tr>
        <tr><td>A (témoin)</td><td>oui</td><td>oui</td><td>oui</td><td>Plante verte, bien développée</td></tr>
        <tr><td>B</td><td>non</td><td>oui</td><td>oui</td><td>Plante fanée</td></tr>
        <tr><td>C</td><td>oui</td><td>non</td><td>oui</td><td>Plante pâle, tige longue et fragile</td></tr>
        <tr><td>D</td><td>oui</td><td>oui</td><td>non (coton)</td><td>La plante pousse au début, puis moins bien</td></tr>
      </table>
      <h4>Comment conclure ?</h4>
      <ul>
        <li>Je compare A et B : seule l'eau change. La plante a besoin d'eau.</li>
        <li>Je compare A et C : seule la lumière change. La plante a besoin de lumière.</li>
        <li>Je compare A et D : seul le sol change. La plante a besoin de sels minéraux pour continuer à bien grandir.</li>
      </ul>
      <div class="exemple"><strong>Rédiger une conclusion.</strong> « Mon hypothèse était : la plante a besoin de lumière. Dans le noir, elle est devenue pâle et fragile. Mon hypothèse est donc validée. »</div>
      <p>On peut comparer B et C, mais on ne peut pas en tirer de conclusion, car deux conditions changent : l'eau et la lumière.</p>
      <h4>Une fabrique de matière</h4>
      <p>Grâce à la lumière, la plante verte fabrique sa propre matière avec de l'eau, des sels minéraux et du dioxyde de carbone. La matière qui forme le corps des êtres vivants s'appelle la <strong>matière organique</strong>. La plante construit ainsi ses feuilles, sa tige, ses racines et ses fruits. C'est pourquoi les végétaux sont au début des chaînes alimentaires : ils nourrissent les animaux.</p>
      <h4>Le rôle des organes</h4>
      <ul>
        <li>Les <strong>racines</strong> fixent la plante et absorbent l'eau et les sels minéraux.</li>
        <li>La <strong>tige</strong> porte les feuilles et transporte l'eau.</li>
        <li>Les <strong>feuilles</strong> captent la lumière et prennent le dioxyde de carbone de l'air.</li>
      </ul>
      <h4>Mesurer la croissance</h4>
      <div class="exemple">Je mesure le témoin chaque semaine. Semaine 1 : 4 cm. Semaine 2 : 9 cm. Semaine 3 : 15 cm. En deux semaines, il a grandi de 15 - 4 = <strong>11 cm</strong>.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Une <strong>graine</strong> peut germer dans le noir : elle utilise ses réserves. C'est ensuite que la jeune plante a besoin de lumière.</li>
        <li>La terre n'est pas la nourriture de la plante : elle lui fournit de l'eau et des sels minéraux.</li>
        <li>Trop d'eau peut aussi tuer une plante, car ses racines manquent d'air.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Nommer les besoins d'une plante verte.</li>
        <li>Imaginer une expérience avec un témoin et une seule condition changée.</li>
        <li>Lire des résultats et écrire une conclusion.</li>
      </ul>`},
    {id: "meteorologie", title: "Les mesures météorologiques", content: `
      <h4>Qu'est-ce que la météorologie ?</h4>
      <div class="regle">La <strong>météorologie</strong> étudie le temps qu'il fait : la température, la pluie, le vent, les nuages, à un endroit et à un moment précis.</div>
      <p>Elle sert à prévoir le temps pour s'habiller, cultiver, naviguer, voler en avion et prévenir des dangers comme les tempêtes.</p>
      <h4>Les instruments de mesure</h4>
      <p>Un instrument qui détecte et mesure est un <strong>capteur</strong>. Il peut être électronique.</p>
      <table><tr><th>Instrument</th><th>Ce qu'il mesure</th><th>Unité</th></tr>
        <tr><td><strong>Thermomètre</strong></td><td>La température de l'air</td><td>Degré Celsius (°C)</td></tr>
        <tr><td><strong>Pluviomètre</strong></td><td>La quantité de pluie tombée</td><td>Millimètre (mm)</td></tr>
        <tr><td><strong>Anémomètre</strong></td><td>La vitesse du vent</td><td>Kilomètre par heure (km/h)</td></tr>
        <tr><td><strong>Girouette</strong></td><td>La direction du vent</td><td>Nord, sud, est, ouest</td></tr>
      </table>
      <p>On nomme le vent selon l'endroit d'où il <strong>vient</strong>. Un vent du nord vient du nord et souffle vers le sud.</p>
      <h4>Faire de bonnes mesures</h4>
      <ul>
        <li>Je place le thermomètre <strong>à l'ombre</strong>, à l'abri et loin d'un mur chaud.</li>
        <li>Je pose le pluviomètre dans un endroit dégagé, sans arbre ni toit au-dessus. Je le vide après chaque lecture.</li>
        <li>Je mesure <strong>chaque jour d'école à la même heure</strong>, pour pouvoir comparer.</li>
        <li>J'écris la date, l'heure, la mesure et l'unité.</li>
      </ul>
      <h4>Présenter les mesures</h4>
      <table><tr><th>Jour</th><th>Température à 10 h</th><th>Pluie</th></tr>
        <tr><td>Lundi</td><td>12 °C</td><td>0 mm</td></tr>
        <tr><td>Mardi</td><td>10 °C</td><td>6 mm</td></tr>
        <tr><td>Jeudi</td><td>9 °C</td><td>11 mm</td></tr>
        <tr><td>Vendredi</td><td>13 °C</td><td>0 mm</td></tr>
      </table>
      <div class="exemple"><strong>Je lis le tableau.</strong> Le jour le plus chaud est vendredi, avec 13 °C. Le plus froid est jeudi, avec 9 °C. L'écart est de 13 - 9 = <strong>4 °C</strong>. Pendant ces quatre jours, il est tombé en tout 0 + 6 + 11 + 0 = <strong>17 mm</strong> de pluie. Il n'y a pas de mesure le mercredi, car il n'y avait pas école.</div>
      <p>On peut ensuite faire un graphique : une <strong>courbe</strong> pour la température et des <strong>barres</strong> pour la pluie. On écrit un titre et les unités sur les axes.</p>
      <h4>Le temps change</h4>
      <ul>
        <li><strong>Dans la journée</strong> : il fait souvent plus frais au lever du jour et plus chaud l'après-midi.</li>
        <li><strong>Dans la semaine et dans le mois</strong> : pluie, soleil et vent se succèdent.</li>
        <li><strong>Selon la saison</strong> : en France hexagonale, il fait plus froid en hiver et plus chaud en été.</li>
      </ul>
      <div class="exemple"><strong>Comparer deux mois</strong> (exemple de relevés). Moyenne de janvier : 5 °C. Moyenne de juillet : 21 °C. Différence : 21 - 5 = <strong>16 °C</strong>. La température varie donc avec la saison.</div>
      <p>Ailleurs, les saisons peuvent être différentes. En Guadeloupe ou à La Réunion, par exemple, on distingue surtout une saison sèche et une saison des pluies.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Un thermomètre en plein soleil affiche une température trop élevée.</li>
        <li>Un pluviomètre indique une hauteur d'eau. 1 mm de pluie correspond à 1 litre d'eau sur 1 mètre carré.</li>
        <li>L'anémomètre donne la vitesse du vent, la girouette sa direction.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Nommer l'instrument et l'unité pour chaque mesure.</li>
        <li>Noter des mesures régulières dans un tableau ou un graphique.</li>
        <li>Décrire comment le temps varie dans la journée, la semaine, le mois et la saison.</li>
      </ul>`},
    {id: "cerveau-perception", title: "Le cerveau et la perception", content: `
      <h4>Où est le cerveau ?</h4>
      <p>Le <strong>cerveau</strong> est un organe situé dans la tête. Il est protégé par les os du <strong>crâne</strong>. Chez l'adulte, il a une masse d'environ <strong>1,4 kg</strong>. Il reçoit et envoie des messages par les <strong>nerfs</strong> et la moelle épinière, qui passe dans la colonne vertébrale.</p>
      <h4>À quoi sert-il ?</h4>
      <table><tr><th>Fonction</th><th>Exemple</th></tr>
        <tr><td><strong>Perception</strong></td><td>Reconnaître un visage, une odeur, une musique</td></tr>
        <tr><td><strong>Commande des mouvements</strong></td><td>Lever la main, courir, écrire</td></tr>
        <tr><td><strong>Langage</strong></td><td>Comprendre et prononcer des mots</td></tr>
        <tr><td><strong>Apprentissage et mémoire</strong></td><td>Retenir une poésie, apprendre à nager</td></tr>
        <tr><td><strong>Émotions</strong></td><td>Ressentir de la joie, de la peur, de la colère</td></tr>
        <tr><td><strong>Rêves</strong></td><td>Ils se produisent pendant le sommeil</td></tr>
      </table>
      <p>Certaines zones du cerveau sont plus <strong>spécialisées</strong>. Les scientifiques les observent grâce à l'<strong>imagerie médicale</strong>, comme l'IRM.</p>
      <ul>
        <li>À l'<strong>arrière</strong> : la vision.</li>
        <li>Sur les <strong>côtés</strong>, près des oreilles : l'audition.</li>
        <li>Une bande <strong>en haut</strong>, d'un côté à l'autre : la commande des mouvements. Juste derrière : le toucher.</li>
        <li>Chez la plupart des gens, surtout à <strong>gauche</strong> : le langage.</li>
        <li><strong>À l'intérieur</strong> : des zones importantes pour la mémoire et les émotions.</li>
      </ul>
      <p>Mais ces zones travaillent toujours ensemble.</p>
      <h4>De l'organe des sens au cerveau</h4>
      <div class="regle">Les <strong>organes des sens</strong> captent des informations. Les nerfs les transmettent. Le <strong>cerveau</strong> les interprète : c'est la <strong>perception</strong>.</div>
      <p>Les cinq sens les plus connus sont la vue (yeux), l'ouïe (oreilles), l'odorat (nez), le goût (langue) et le toucher (peau).</p>
      <div class="exemple"><strong>J'attrape un ballon.</strong> 1. Mes yeux captent l'image du ballon. 2. Un nerf envoie un message au cerveau. 3. Le cerveau reconnaît le ballon et décide. 4. Il envoie un ordre aux muscles. 5. Mes mains se ferment sur le ballon.</div>
      <h4>Le cerveau peut se tromper</h4>
      <p>Une <strong>illusion</strong> est une perception différente de la réalité. Le cerveau va vite : il devine à partir de ce qu'il connaît déjà.</p>
      <ul>
        <li><strong>Illusion de longueur</strong> : on dessine deux traits de même longueur. L'un se termine par des pointes de flèche normales, l'autre par des pointes retournées, ouvertes vers l'extérieur. Le trait aux pointes retournées paraît plus long. En mesurant à la règle, on voit qu'ils sont égaux.</li>
        <li><strong>Illusion de température</strong> : je plonge une main dans l'eau froide et l'autre dans l'eau chaude, puis les deux dans l'eau tiède. La même eau semble chaude à une main et fraîche à l'autre.</li>
      </ul>
      <div class="regle">Pour savoir ce qui est vrai, il ne suffit pas de voir ou de sentir. Il faut <strong>mesurer</strong>, vérifier et comparer avec les autres.</div>
      <p>Deux personnes peuvent percevoir différemment la même chose. Ce n'est ni un mensonge ni une faute.</p>
      <h4>Protéger son cerveau</h4>
      <ul>
        <li>Porter un casque à vélo ou à ski.</li>
        <li>Dormir assez : à ton âge, il faut environ 9 à 11 heures par nuit.</li>
        <li>Bien manger, bouger et limiter le temps d'écran.</li>
      </ul>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Ce ne sont pas les yeux tout seuls qui voient : sans le cerveau, les messages des yeux n'auraient pas de sens.</li>
        <li>Il est faux de dire que l'on n'utilise que 10 % de son cerveau. On l'utilise en entier.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Situer le cerveau et citer ses grandes fonctions.</li>
        <li>Expliquer le trajet entre un organe des sens, le cerveau et un muscle.</li>
        <li>Expliquer pourquoi une perception peut être différente de la réalité.</li>
      </ul>`},
    {id: "attention-memoire", title: "L'attention et la mémoire", content: `
      <h4>Qu'est-ce que l'attention ?</h4>
      <div class="regle">L'<strong>attention</strong> permet de se concentrer sur une chose et de laisser les autres de côté.</div>
      <p>L'attention est comme une lampe de poche : elle éclaire bien ce que l'on vise, mais le reste est dans l'ombre. On ne peut pas faire très attention à deux choses difficiles en même temps.</p>
      <div class="exemple">Je fais un exercice de maths et la télévision est allumée. Mon attention va sans cesse de l'un à l'autre. Je mets plus de temps et je fais plus d'erreurs.</div>
      <h4>Mieux se concentrer</h4>
      <ul>
        <li>Je range ma table et j'éloigne les écrans.</li>
        <li>Je me demande : « Quel est mon but ? » Une seule tâche à la fois.</li>
        <li>Je découpe un long travail en petites étapes.</li>
        <li>Je fais une courte pause entre deux tâches.</li>
        <li>Si je suis distrait, je le remarque, puis je reviens calmement à mon travail.</li>
      </ul>
      <h4>Deux sortes de mémoire</h4>
      <table><tr><th></th><th>Mémoire à court terme</th><th>Mémoire à long terme</th></tr>
        <tr><td>Durée</td><td>Moins d'une minute, en général</td><td>Des jours, des années, parfois toute la vie</td></tr>
        <tr><td>Quantité</td><td>Peu d'éléments à la fois</td><td>Très grande</td></tr>
        <tr><td>Exemple</td><td>Retenir un numéro juste le temps de l'écrire</td><td>Savoir faire du vélo, réciter les tables</td></tr>
      </table>
      <p>Pour passer dans la mémoire à long terme, une information doit être comprise, reliée à ce que l'on sait déjà et <strong>revue plusieurs fois</strong>.</p>
      <h4>Des stratégies pour mémoriser</h4>
      <ul>
        <li><strong>Comprendre</strong> d'abord : on retient mal ce que l'on ne comprend pas.</li>
        <li><strong>Se tester</strong> : je ferme le cahier et j'essaie de retrouver la leçon. C'est plus efficace que relire.</li>
        <li><strong>Espacer</strong> : je révise un peu plusieurs jours, plutôt que beaucoup en une seule fois.</li>
        <li><strong>Regrouper</strong> : je range les informations par familles.</li>
        <li><strong>Associer</strong> : j'invente une image, une histoire ou une phrase.</li>
        <li><strong>Expliquer</strong> la leçon à quelqu'un.</li>
      </ul>
      <div class="exemple"><strong>Regrouper.</strong> Le numéro 0612345678 est difficile à retenir. Découpé en 06 12 34 56 78, il est plus facile : il n'y a plus que cinq groupes.</div>
      <div class="exemple"><strong>Un plan de révision.</strong> Contrôle vendredi. Lundi : je lis et je comprends la leçon. Mardi : je me teste. Mercredi : je revois ce que j'avais oublié. Jeudi : je me teste encore une fois.</div>
      <h4>Le rôle du sommeil</h4>
      <p>Pendant que tu dors, ton cerveau travaille encore. Il renforce les souvenirs de la journée. Bien dormir aide donc à apprendre.</p>
      <h4>Faire une expérience en classe</h4>
      <p>1. On montre 12 mots pendant une minute.<br>2. Un groupe les lit dans le désordre. Un autre les lit rangés en trois familles : animaux, fruits, outils.<br>3. On cache les mots et chacun écrit ceux dont il se souvient.<br>4. On compare les résultats des deux groupes.</p>
      <p>En général, les mots rangés en familles sont mieux retenus.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Relire dix fois donne l'impression de savoir. Seul un test montre ce que tu sais vraiment.</li>
        <li>Oublier est normal. C'est en retrouvant une information que l'on renforce sa mémoire.</li>
        <li>La mémoire s'entraîne : personne n'est « nul » pour toujours.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Expliquer la différence entre mémoire à court terme et mémoire à long terme.</li>
        <li>Citer des moyens de mieux se concentrer.</li>
        <li>Choisir une stratégie pour apprendre une leçon.</li>
      </ul>`},
    {id: "puberte", title: "La puberté", content: `
      <h4>Qu'est-ce que la puberté ?</h4>
      <div class="regle">La <strong>puberté</strong> est la période où le corps d'un enfant se transforme peu à peu en corps d'adulte. À la fin, le corps devient capable de se reproduire.</div>
      <p>La puberté dure plusieurs années. Elle est déclenchée par des messages que le cerveau envoie au corps. Tout le monde la vit : c'est naturel.</p>
      <h4>Les changements du corps</h4>
      <table><tr><th>Chez tous</th><th>Surtout chez les filles</th><th>Surtout chez les garçons</th></tr>
        <tr><td>La taille et la masse augmentent vite</td><td>Les seins se développent</td><td>Les testicules et le pénis grandissent</td></tr>
        <tr><td>Des poils poussent sous les bras et autour du sexe</td><td>Les hanches s'élargissent</td><td>Les épaules s'élargissent</td></tr>
        <tr><td>On transpire plus, des boutons peuvent apparaître</td><td>La vulve se développe</td><td>Une barbe et une moustache commencent à pousser</td></tr>
        <tr><td>La voix change un peu</td><td></td><td>La voix devient nettement plus grave</td></tr>
      </table>
      <p>Les <strong>organes génitaux externes</strong> sont les parties visibles : la <strong>vulve</strong> chez les filles, le <strong>pénis</strong> et les <strong>testicules</strong>, dans une peau appelée scrotum, chez les garçons.</p>
      <h4>Chacun son rythme</h4>
      <ul>
        <li>Chez les filles, la puberté commence le plus souvent entre <strong>8 et 13 ans</strong>.</li>
        <li>Chez les garçons, elle commence le plus souvent entre <strong>9 et 14 ans</strong>.</li>
      </ul>
      <p>Dans une même classe, certains ont commencé leur puberté et d'autres non. Les deux sont <strong>normaux</strong>. Les changements n'arrivent pas tous en même temps et ne sont pas identiques chez tout le monde.</p>
      <h4>Lire une courbe de croissance</h4>
      <p>Une <strong>courbe de croissance</strong> montre la taille selon l'âge. Il en existe aussi pour la masse. L'âge est sur l'axe horizontal et la taille sur l'axe vertical. Quand la courbe monte plus fort, la personne grandit plus vite.</p>
      <table><tr><th>Âge</th><th>Taille de l'enfant A</th><th>Taille de l'enfant B</th></tr>
        <tr><td>9 ans</td><td>133 cm</td><td>133 cm</td></tr>
        <tr><td>10 ans</td><td>138 cm</td><td>138 cm</td></tr>
        <tr><td>11 ans</td><td>145 cm</td><td>143 cm</td></tr>
        <tr><td>12 ans</td><td>153 cm</td><td>148 cm</td></tr>
        <tr><td>13 ans</td><td>158 cm</td><td>154 cm</td></tr>
        <tr><td>14 ans</td><td>161 cm</td><td>162 cm</td></tr>
      </table>
      <div class="exemple"><strong>Je calcule.</strong> Entre 11 et 12 ans, A grandit de 153 - 145 = <strong>8 cm</strong>. B grandit de 148 - 143 = <strong>5 cm</strong>. Entre 13 et 14 ans, A grandit de 3 cm et B de <strong>8 cm</strong>. La phase de croissance rapide arrive donc plus tôt chez A que chez B. Les deux grandissent normalement.</div>
      <h4>Prendre soin de soi et des autres</h4>
      <ul>
        <li>On se lave tous les jours et on change de vêtements.</li>
        <li>On dort assez et on mange de façon équilibrée, car le corps grandit vite.</li>
        <li>On ne se moque jamais du corps de quelqu'un.</li>
        <li>Ton corps t'appartient. Personne n'a le droit de toucher tes parties intimes ou de te mettre mal à l'aise. Si cela arrive, parles-en à un adulte de confiance ou appelle le <strong>119</strong>, gratuit, jour et nuit.</li>
        <li>Tu peux poser tes questions à tes parents, à l'infirmière ou l'infirmier de l'école, ou à un médecin.</li>
      </ul>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Commencer plus tard n'est pas un retard inquiétant dans la plupart des cas. En cas de doute, un médecin peut répondre.</li>
        <li>La puberté ne se fait pas en un jour : elle dure plusieurs années.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Décrire les principaux changements du corps à la puberté.</li>
        <li>Lire une courbe ou un tableau de croissance et repérer la période de croissance rapide.</li>
        <li>Expliquer que la puberté n'arrive pas au même âge pour tous.</li>
      </ul>`},
    {id: "evolution-objets", title: "Les objets techniques et nos besoins", content: `
      <h4>Qu'est-ce qu'un objet technique ?</h4>
      <div class="regle">Un <strong>objet technique</strong> est un objet fabriqué ou transformé par l'être humain pour répondre à un <strong>besoin</strong>. Un besoin est ce qui est nécessaire ou utile : boire, se déplacer, s'habiller, communiquer.</div>
      <p>Un stylo, un vélo, une gourde et un téléphone sont des objets techniques. Un caillou trouvé par terre ou un arbre sauvage n'en sont pas.</p>
      <h4>Un même besoin, plusieurs réponses</h4>
      <p>Le choix de l'objet dépend du <strong>contexte</strong>, c'est-à-dire de la situation.</p>
      <table><tr><th>Besoin : boire</th><th>Contexte</th><th>Pourquoi cet objet ?</th></tr>
        <tr><td>Verre et carafe</td><td>À table</td><td>Stables, faciles à laver, on se sert à plusieurs</td></tr>
        <tr><td>Gourde</td><td>À l'école, en promenade</td><td>Se ferme et se réutilise</td></tr>
        <tr><td>Poche à eau avec tuyau</td><td>Pendant une randonnée ou une course</td><td>On boit sans s'arrêter</td></tr>
        <tr><td>Perfusion</td><td>À l'hôpital</td><td>Apporte de l'eau à un malade qui ne peut pas boire</td></tr>
      </table>
      <p>Autre exemple, se déplacer en ville : de bonnes chaussures pour une promenade, un vélo ou des rollers pour faire du sport, un bus, un tramway ou une voiture pour un trajet plus long, un camion pour livrer des marchandises. On compare la distance, le prix, le temps, la place et la pollution.</p>
      <h4>Les objets évoluent</h4>
      <p>Au cours du temps, les objets changent. Les raisons peuvent être :</p>
      <ul>
        <li><strong>historiques</strong> : une époque, une guerre, une découverte ;</li>
        <li><strong>géographiques</strong> : le climat, le relief ;</li>
        <li><strong>économiques</strong> : le prix, la fabrication en grande quantité ;</li>
        <li><strong>culturelles</strong> : la mode, les habitudes ;</li>
        <li><strong>technologiques</strong> : de nouvelles énergies ou de nouveaux matériaux ;</li>
        <li><strong>liées au développement durable</strong> : moins polluer, réparer, recycler.</li>
      </ul>
      <h4>Exemple 1 : le train</h4>
      <table><tr><th>Époque</th><th>Train</th><th>Ce qui change</th></tr>
        <tr><td>À partir du début du XIX<sup>e</sup> siècle</td><td>Locomotive à vapeur</td><td>On brûle du charbon. C'est plus rapide que le cheval, mais très polluant.</td></tr>
        <tr><td>XX<sup>e</sup> siècle</td><td>Trains électriques et diesels</td><td>Plus puissants, moins de fumée pour les trains électriques</td></tr>
        <tr><td>Depuis 1981 en France</td><td>TGV</td><td>Très rapide : forme allongée et voies spéciales</td></tr>
        <tr><td>Aujourd'hui</td><td>Trains à batterie ou à hydrogène, en cours d'essai ou de mise en service</td><td>Rouler sans diesel là où la ligne n'est pas électrifiée</td></tr>
      </table>
      <p>Les <strong>usages</strong> changent aussi. Les premiers chemins de fer servaient surtout à transporter du charbon. Ensuite, le train a transporté de plus en plus de voyageurs : pour le travail, puis pour les vacances. Aujourd'hui, on le choisit aussi parce qu'un train électrique pollue beaucoup moins qu'un avion ou qu'une voiture à essence.</p>
      <h4>Exemple 2 : les textiles</h4>
      <p>À la préhistoire, on porte des peaux d'animaux, puis on apprend à tisser des fibres. Longtemps, on utilise des matières <strong>naturelles</strong>, selon le lieu : la laine des moutons protège du froid, le lin et le coton sont agréables quand il fait chaud, la soie vient d'abord de Chine. Au XX<sup>e</sup> siècle apparaissent des matières <strong>synthétiques</strong>, fabriquées à partir du pétrole, comme le nylon et le polyester. Elles sont solides, légères et sèchent vite. Mais, au lavage, elles perdent de minuscules fibres de plastique qui polluent l'eau. Aujourd'hui, on cherche à recycler les tissus et à garder ses vêtements plus longtemps.</p>
      <h4>Comparer deux objets : la méthode</h4>
      <p>1. Quel besoin ont-ils en commun ?<br>2. À quelle époque et dans quel lieu sont-ils utilisés ?<br>3. Quels matériaux et quelle énergie utilisent-ils ?<br>4. Quels sont les avantages et les inconvénients de chacun ?</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Nouveau ne veut pas dire meilleur pour tout. Une gourde en métal dure plus longtemps qu'une bouteille jetable.</li>
        <li>L'objet n'est pas le besoin. Le besoin est « boire », l'objet est « la gourde ».</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Dire à quel besoin répond un objet.</li>
        <li>Comparer plusieurs objets qui répondent au même besoin.</li>
        <li>Décrire l'évolution d'un objet et en donner des raisons.</li>
      </ul>`},
    {id: "fonctionnement-objets", title: "Le fonctionnement d'un objet technique", content: `
      <h4>À quoi sert-il ? De quoi est-il fait ?</h4>
      <p>Pour comprendre un objet, on se pose trois questions :</p>
      <ul>
        <li>À quoi sert-il ? C'est sa <strong>fonction d'usage</strong>.</li>
        <li>De quoi est-il fait ? Ce sont ses <strong>composants</strong> et ses <strong>matériaux</strong>.</li>
        <li>Comment fonctionne-t-il ? Chaque partie a un rôle, appelé <strong>fonction technique</strong>.</li>
      </ul>
      <div class="regle">Une <strong>fonction technique</strong> est une action que l'objet doit assurer, par exemple protéger ou guider. Une <strong>solution technologique</strong> est le moyen choisi pour y arriver : une pièce, une forme ou un matériau.</div>
      <h4>Exemple 1 : le stylo à bille</h4>
      <p>Fonction d'usage : écrire.</p>
      <table><tr><th>Fonction technique</th><th>Solution technologique</th></tr>
        <tr><td>Contenir l'encre</td><td>La cartouche, un tube fin en plastique</td></tr>
        <tr><td>Déposer l'encre sur le papier</td><td>La bille de métal, qui roule à la pointe</td></tr>
        <tr><td>Tenir le stylo en main</td><td>Le corps, long et léger, parfois à six côtés pour ne pas rouler</td></tr>
        <tr><td>Protéger la pointe et éviter les taches</td><td>Le capuchon, ou bouchon</td></tr>
        <tr><td>Accrocher le stylo à une feuille ou à une poche</td><td>L'agrafe, la partie allongée du capuchon</td></tr>
      </table>
      <p>Comment fonctionne-t-il ? Quand je fais glisser le stylo, la bille tourne. Elle prend de l'encre dans la cartouche et la dépose sur la feuille.</p>
      <h4>Exemple 2 : le casque de vélo</h4>
      <p>Fonction d'usage : protéger la tête.</p>
      <table><tr><th>Fonction technique</th><th>Solution technologique</th></tr>
        <tr><td>Absorber le choc</td><td>Une mousse épaisse, le polystyrène, qui s'écrase à la place de la tête</td></tr>
        <tr><td>Résister aux frottements</td><td>Une coque lisse en plastique dur</td></tr>
        <tr><td>Rester bien en place</td><td>Une sangle avec une boucle et une molette de réglage</td></tr>
        <tr><td>Laisser passer l'air</td><td>Des ouvertures</td></tr>
        <tr><td>Être visible</td><td>Une couleur vive, des bandes réfléchissantes</td></tr>
      </table>
      <h4>Le choix des matériaux</h4>
      <ul>
        <li><strong>Métal</strong> : solide et résistant.</li>
        <li><strong>Plastique</strong> : léger, facile à mouler, mais souvent polluant.</li>
        <li><strong>Bois</strong> : naturel, assez solide.</li>
        <li><strong>Verre</strong> : transparent, mais fragile.</li>
        <li><strong>Caoutchouc</strong> : souple, il adhère bien.</li>
      </ul>
      <p>On choisit un matériau pour ses qualités. Un pneu en verre casserait et une vitre en bois ne laisserait pas passer la lumière.</p>
      <h4>Les sous-ensembles</h4>
      <p>Un <strong>sous-ensemble</strong> est un groupe de pièces qui assurent ensemble une fonction.</p>
      <div class="exemple"><strong>Le vélo.</strong> Transmission : pédales, plateau, chaîne, pignons. Freinage : leviers, câbles, patins ou disques. Direction : guidon, fourche, roue avant. Éclairage : feux et réflecteurs.</div>
      <h4>Faire un croquis légendé</h4>
      <div class="regle">Un <strong>croquis à main levée</strong> est un dessin simple, fait sans règle, pour montrer les parties d'un objet.</div>
      <p>1. J'observe l'objet, et je le démonte si c'est permis et sans danger.<br>2. Je dessine la forme générale, assez grande.<br>3. J'ajoute les pièces importantes, sans décoration.<br>4. J'écris les légendes et un titre.<br>5. J'ajoute des flèches pour montrer les mouvements.</p>
      <p>Ensuite, j'explique le fonctionnement dans l'ordre : « D'abord…, ensuite…, enfin… »</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Ne confonds pas la fonction de tout l'objet (écrire) avec la fonction d'une pièce (contenir l'encre).</li>
        <li>Une forme n'est pas toujours une décoration : elle a souvent un rôle.</li>
        <li>Ne démonte jamais un appareil électrique.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Associer chaque pièce, forme ou matériau à sa fonction.</li>
        <li>Identifier les sous-ensembles d'un objet.</li>
        <li>Dessiner un croquis légendé et décrire le fonctionnement.</li>
      </ul>`},
    {id: "programmation", title: "La programmation d'un objet", content: `
      <h4>Qu'est-ce qu'un programme ?</h4>
      <div class="regle">Un <strong>programme</strong> est une suite d'<strong>instructions</strong> écrites dans un langage que la machine comprend. La machine les exécute dans l'ordre. La suite d'étapes, avant d'être écrite pour la machine, s'appelle un <strong>algorithme</strong>.</div>
      <p>Une <strong>instruction</strong> est un ordre simple et précis : avancer, tourner, attendre. Un robot ne réfléchit pas : il fait exactement ce qui est écrit.</p>
      <p>Des programmes se trouvent dans les robots, les ascenseurs, les feux de circulation, les machines à laver et les jeux vidéo.</p>
      <h4>Programmer avec des blocs</h4>
      <p>À l'école, on utilise souvent des <strong>blocs</strong> que l'on emboîte. Chaque bloc a un effet que l'on peut observer.</p>
      <table><tr><th>Bloc</th><th>Effet sur le robot ou le personnage</th></tr>
        <tr><td>Au départ</td><td>Le programme commence</td></tr>
        <tr><td>Avancer de 1 case</td><td>Il va une case plus loin, dans la direction où il regarde</td></tr>
        <tr><td>Tourner à droite</td><td>Il pivote sur place d'un quart de tour vers sa droite</td></tr>
        <tr><td>Tourner à gauche</td><td>Il pivote sur place d'un quart de tour vers sa gauche</td></tr>
        <tr><td>Attendre 2 secondes</td><td>Il s'arrête pendant 2 secondes</td></tr>
        <tr><td>Émettre un son</td><td>On entend un son</td></tr>
      </table>
      <h4>Traduire un programme en phrases</h4>
      <p>Le <strong>langage naturel</strong> est celui que tu parles. Traduire un programme permet de vérifier qu'on l'a compris.</p>
      <div class="exemple"><strong>Programme</strong><br>Au départ<br>Avancer de 2 cases<br>Tourner à droite<br>Avancer de 1 case<br>Émettre un son<br><strong>Traduction</strong><br>« Quand on le démarre, le robot avance de deux cases. Il tourne d'un quart de tour vers sa droite, avance d'une case, puis fait un son. »</div>
      <h4>Suivre le robot sur un quadrillage</h4>
      <div class="exemple">Le robot est dans la colonne A, ligne 1. Il regarde vers le haut, là où les numéros de ligne augmentent. Les colonnes A, B et C vont de gauche à droite. Avec le programme ci-dessus, il avance de A1 à A3. Il tourne à droite : il regarde vers la colonne B. Il avance d'une case : il arrive en <strong>B3</strong>.</div>
      <h4>Comparer deux programmes</h4>
      <p>Plusieurs programmes peuvent donner le même résultat. Le plus efficace peut être le plus rapide ou celui qui utilise le moins d'instructions.</p>
      <p>Un robot en A1 regarde vers le haut. Il doit aller en C3, et il y a un obstacle en B2. Un déplacement d'une case dure 1 seconde et un quart de tour dure 1 seconde.</p>
      <table><tr><th>Programme 1</th><th>Programme 2</th></tr>
        <tr><td>Avancer de 2 cases (A3)<br>Tourner à droite<br>Avancer de 2 cases (C3)</td><td>Avancer de 1 case (A2)<br>Avancer de 1 case (A3)<br>Tourner à droite<br>Avancer de 1 case (B3)<br>Attendre 2 secondes<br>Avancer de 1 case (C3)</td></tr>
        <tr><td>Durée : 2 + 1 + 2 = <strong>5 secondes</strong></td><td>Durée : 1 + 1 + 1 + 1 + 2 + 1 = <strong>7 secondes</strong></td></tr>
      </table>
      <p>Les deux programmes évitent l'obstacle et arrivent en C3. Le programme 1 est le plus efficace : il est plus rapide et plus court.</p>
      <h4>Tester et corriger</h4>
      <p>1. Je prévois ce que le robot va faire.<br>2. Je lance le programme et j'observe.<br>3. Si le résultat n'est pas bon, je cherche l'instruction qui pose problème. Une erreur dans un programme s'appelle un <strong>bug</strong>.<br>4. Je corrige et je recommence.</p>
      <h4>Utiliser le numérique avec prudence</h4>
      <p>Je demande l'accord d'un adulte avant d'installer une application. Je ne donne ni mon nom, ni mon adresse, ni mes mots de passe. Je limite mon temps d'écran. Si quelque chose me gêne, j'en parle.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>« Tourner à droite » ne fait pas avancer : le robot pivote sur place.</li>
        <li>La droite du robot n'est pas toujours la tienne. Mets-toi à sa place.</li>
        <li>L'ordre compte : avancer puis tourner ne mène pas au même endroit que tourner puis avancer.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Expliquer avec tes mots ce que fait un programme simple.</li>
        <li>Associer chaque instruction à son effet.</li>
        <li>Utiliser un programme pour faire agir un robot ou un personnage.</li>
        <li>Comparer deux programmes et trouver le plus efficace.</li>
      </ul>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["demarche-scientifique","especes-classification","meteorologie","masse"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["melanges-separation","dissolution-saturation","cerveau-perception","attention-memoire"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["lumiere-ombres","soleil-lune","evolution-objets","fonctionnement-objets"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["ecosystemes","besoins-vegetaux","reseaux-alimentaires"]},
    {"id":"p5","label":"Période 5","dates":"Mai–Juin","themeIds":["reproduction-animaux","puberte","distance-duree","programmation"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["demarche-scientifique","masse","melanges-separation","dissolution-saturation","distance-duree","lumiere-ombres","soleil-lune","especes-classification","reproduction-animaux","ecosystemes","reseaux-alimentaires","besoins-vegetaux","meteorologie","cerveau-perception","attention-memoire","puberte","evolution-objets","fonctionnement-objets","programmation"]}
  ]
};
