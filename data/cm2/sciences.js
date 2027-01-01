// Sciences et technologie CM2 (programme de cycle 3 : BO n°25 du 22 juin 2023, encore en vigueur en CM2 en 2026-2027)
COURS["sciences"] = {
  label: "Sciences CM2",
  shortLabel: "Sciences",
  icon: "🔬",
  level: "CM2",
  color: "sciences",
  cardClass: "sciences",
  themeClass: "sciences-theme",
  badgeClass: "badge-cm2-s",
  desc: "Matière · Énergie et circuits · Objets techniques · Vivant · Terre et ciel",
  themes: [
    {id: "demarche-scientifique", title: "La démarche scientifique", content: `
      <h4>Chercher comme un scientifique</h4>
      <p>Une démarche scientifique part d'une question et cherche une réponse que l'on peut <strong>vérifier</strong>.</p>
      <ul>
        <li><strong>1. Poser une question</strong> précise. Exemple : l'eau s'évapore-t-elle plus vite dans une assiette ou dans un verre ?</li>
        <li><strong>2. Proposer une hypothèse</strong> : une réponse possible, avec une raison. « Je pense que c'est l'assiette, car la surface de l'eau est plus grande. »</li>
        <li><strong>3. Écrire un protocole</strong> : la liste du matériel et des étapes, dans l'ordre.</li>
        <li><strong>4. Expérimenter et mesurer</strong>.</li>
        <li><strong>5. Interpréter</strong> : dire ce que les résultats montrent.</li>
        <li><strong>6. Conclure et communiquer</strong> : répondre à la question et dire si l'hypothèse est validée.</li>
      </ul>
      <div class="exemple"><strong>Protocole.</strong> Je verse 50 mL d'eau dans une assiette et 50 mL dans un verre étroit. Je les place côte à côte, à la même température. Le lendemain, je mesure l'eau qui reste : 20 mL dans l'assiette et 44 mL dans le verre. L'assiette a perdu 50 - 20 = 30 mL et le verre 50 - 44 = 6 mL. L'hypothèse est validée.</div>
      <div class="regle">On ne change qu'<strong>une seule chose à la fois</strong>. Ici, seul le récipient change. La quantité d'eau, le lieu et la durée sont les mêmes.</div>
      <h4>Des mesures sûres</h4>
      <p>Si je mesure trois fois la même chose, je trouve souvent des nombres un peu différents : c'est la <strong>variabilité</strong> des mesures. Je recommence donc plusieurs fois et je compare avec d'autres groupes. Si les résultats se ressemblent, l'expérience est <strong>reproductible</strong>.</p>
      <h4>Montrer ses résultats</h4>
      <table><tr><th>Forme</th><th>Utilité</th></tr>
        <tr><td>Croquis ou dessin d'observation</td><td>Montrer ce que l'on voit</td></tr>
        <tr><td>Schéma</td><td>Expliquer simplement, avec des légendes et des flèches</td></tr>
        <tr><td>Tableau</td><td>Ranger des mesures</td></tr>
        <tr><td>Graphique</td><td>Voir une évolution ou comparer</td></tr>
        <tr><td>Modèle ou maquette</td><td>Représenter ce qui est trop grand, trop petit ou trop lent</td></tr>
      </table>
      <p>Un <strong>modèle</strong> simplifie la réalité. Une lampe peut représenter le Soleil, mais elle n'est pas le Soleil.</p>
      <h4>Savoir, croyance ou opinion ?</h4>
      <ul>
        <li>Un <strong>savoir scientifique</strong> repose sur des faits vérifiés par plusieurs personnes. « L'eau pure gèle à 0 °C. »</li>
        <li>Une <strong>opinion</strong> est ce que pense une personne. « L'hiver est la plus belle saison. »</li>
        <li>Une <strong>croyance</strong> est une idée que l'on tient pour vraie sans preuve scientifique. « Ce caillou porte chance. »</li>
      </ul>
      <p>Un savoir se construit avec le temps. Autrefois, la plupart des savants européens pensaient que le Soleil tournait autour de la Terre. En <strong>1543</strong>, Nicolas <strong>Copernic</strong> publie l'idée contraire. À partir de <strong>1609</strong>, <strong>Galilée</strong> observe le ciel avec une lunette et apporte des arguments. Peu à peu, les preuves convainquent.</p>
      <h4>Vérifier une information</h4>
      <p>1. Qui écrit ? Est-ce une personne qui connaît le sujet ? 2. De quand date l'information ? 3. Donne-t-elle des preuves ? 4. Une autre source sérieuse dit-elle la même chose ?</p>
      <div class="regle">Le piège : deux choses qui arrivent en même temps n'ont pas forcément de lien. Et « tout le monde le dit » n'est pas une preuve.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Écrire une question, une hypothèse et un protocole.</li><li>Conclure à partir de mesures.</li><li>Distinguer un savoir scientifique d'une croyance ou d'une opinion.</li><li>Vérifier une source d'information.</li></ul>`},
    {id: "materiaux", title: "Les matériaux et leurs propriétés", content: `
      <h4>Matière et matériaux</h4>
      <p>La <strong>matière</strong>, c'est tout ce qui a une masse et occupe de la place : une pierre, l'eau, l'air, ton corps. Un <strong>matériau</strong> est une matière que l'on utilise pour fabriquer des objets.</p>
      <h4>Naturel ou fabriqué ?</h4>
      <table><tr><th>Matériaux naturels</th><th>Matériaux fabriqués par l'être humain</th></tr>
        <tr><td>On les trouve dans la nature : bois, pierre, argile, sable, laine, coton</td><td>On les obtient en transformant d'autres matières : verre, papier, plastique, acier, béton, porcelaine</td></tr>
      </table>
      <div class="exemple">Le verre est surtout fabriqué avec du sable chauffé très fort. Le papier est fabriqué avec des fibres de bois. L'acier est fabriqué à partir de minerai de fer.</div>
      <h4>Les familles de matériaux</h4>
      <ul>
        <li><strong>Métaux</strong> : fer, acier, cuivre, aluminium.</li>
        <li><strong>Matières plastiques</strong> : la plupart viennent du pétrole.</li>
        <li><strong>Matériaux d'origine végétale ou animale</strong> : bois, coton, cuir, laine.</li>
        <li><strong>Verres et céramiques</strong> : vitre, brique, assiette.</li>
      </ul>
      <h4>Les propriétés</h4>
      <p>Une <strong>propriété</strong> décrit comment un matériau se comporte. On la découvre par des tests.</p>
      <table><tr><th>Propriété</th><th>Question</th><th>Exemples</th></tr>
        <tr><td>Conduction électrique</td><td>Laisse-t-il passer le courant ?</td><td>Conducteurs : métaux. Isolants : plastique, verre, bois sec.</td></tr>
        <tr><td>Conduction thermique</td><td>Laisse-t-il passer facilement la chaleur ?</td><td>Bon conducteur : cuivre. Isolants : laine, liège, air immobile.</td></tr>
        <tr><td>Magnétisme</td><td>Est-il attiré par un aimant ?</td><td>Oui : fer et beaucoup d'aciers. Non : cuivre, aluminium, bois.</td></tr>
        <tr><td>Imperméabilité</td><td>Empêche-t-il l'eau de passer ?</td><td>Oui : verre, plastique. Non : coton, papier ordinaire.</td></tr>
        <tr><td>Transparence</td><td>Voit-on nettement à travers ?</td><td>Oui : vitre. Non : carton.</td></tr>
        <tr><td>Flottaison</td><td>Le matériau plein flotte-t-il sur l'eau ?</td><td>Oui : beaucoup de bois, liège. Non : pierre, fer.</td></tr>
      </table>
      <h4>Faire un test juste</h4>
      <p>Question : quel tissu absorbe le plus d'eau ?</p>
      <p>1. Je coupe des morceaux de <strong>même taille</strong>. 2. Je les trempe dans la <strong>même quantité d'eau</strong> pendant la <strong>même durée</strong>. 3. Je mesure l'eau qui reste. 4. Je compare et je conclus. Seul le matériau change : sinon, on ne saurait pas quelle est la cause du résultat.</p>
      <h4>Choisir un matériau</h4>
      <p>On choisit selon l'usage. Une casserole a un fond en métal, qui conduit la chaleur, et souvent un manche en plastique ou en bois, qui évite de se brûler. Un fil électrique contient du cuivre entouré de plastique.</p>
      <div class="regle">Le piège : tous les métaux ne sont pas attirés par un aimant. Le cuivre et l'aluminium ne sont pas attirés. Et une couverture ne fabrique pas de chaleur : elle ralentit sa perte.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Classer des matériaux : naturels ou fabriqués.</li><li>Proposer un test pour comparer une propriété.</li><li>Choisir un matériau et justifier.</li></ul>`},
    {id: "etats-eau", title: "Les états de la matière et l'eau", content: `
      <h4>Trois états</h4>
      <table><tr><th>État</th><th>Forme</th><th>Volume</th><th>Exemple</th></tr>
        <tr><td><strong>Solide</strong></td><td>Forme propre : il garde sa forme</td><td>Propre</td><td>Glaçon, pierre</td></tr>
        <tr><td><strong>Liquide</strong></td><td>Pas de forme propre : il prend celle du récipient</td><td>Propre</td><td>Eau, huile</td></tr>
        <tr><td><strong>Gaz</strong></td><td>Pas de forme propre</td><td>Pas de volume propre : il occupe toute la place disponible</td><td>Air, vapeur d'eau</td></tr>
      </table>
      <p>Au repos, la surface d'un liquide est plane et <strong>horizontale</strong>, même si le verre est penché. Le sable coule, mais chaque grain garde sa forme : le sable est un solide en grains.</p>
      <h4>Les changements d'état</h4>
      <table><tr><th>Passage</th><th>Nom</th><th>Il faut</th></tr>
        <tr><td>Solide → liquide</td><td><strong>Fusion</strong></td><td>Chauffer</td></tr>
        <tr><td>Liquide → solide</td><td><strong>Solidification</strong></td><td>Refroidir</td></tr>
        <tr><td>Liquide → gaz</td><td><strong>Vaporisation</strong></td><td>Chauffer</td></tr>
        <tr><td>Gaz → liquide</td><td><strong>Liquéfaction</strong>, souvent appelée condensation</td><td>Refroidir</td></tr>
      </table>
      <p>La vaporisation peut se faire de deux façons. L'<strong>évaporation</strong> est lente, à la surface, comme du linge qui sèche. L'<strong>ébullition</strong> est rapide, avec des bulles dans tout le liquide.</p>
      <p>Ces changements sont <strong>réversibles</strong> : on peut revenir à l'état de départ. L'eau gèle, puis la glace fond.</p>
      <h4>Mesurer la température</h4>
      <p>On utilise un thermomètre, en degrés Celsius (°C). Dans les conditions habituelles, l'eau pure :</p>
      <ul>
        <li>fond et gèle à <strong>0 °C</strong> ;</li>
        <li>bout à <strong>100 °C</strong> au niveau de la mer. En haute montagne, elle bout à une température plus basse.</li>
      </ul>
      <div class="exemple"><strong>Vérifier que c'est réversible.</strong> Je place 50 mL d'eau au congélateur dans un gobelet en plastique. Le lendemain, c'est un bloc de glace : solidification. Je le laisse à l'air de la classe : il fond et je retrouve environ 50 mL d'eau liquide : fusion.</div>
      <h4>Masse et volume quand l'eau gèle</h4>
      <p>Quand l'eau gèle, sa <strong>masse</strong> ne change pas, mais son <strong>volume</strong> augmente. Une bouteille pleine placée au congélateur peut donc casser.</p>
      <h4>L'eau dans la nature</h4>
      <ul>
        <li>Solide : neige, glace, grêle, givre.</li>
        <li>Liquide : mers, rivières, pluie, gouttelettes des nuages et du brouillard.</li>
        <li>Gaz : vapeur d'eau dans l'air. Elle est <strong>invisible</strong>.</li>
      </ul>
      <p>Le <strong>cycle de l'eau</strong> : l'eau des mers et des sols s'évapore → la vapeur se refroidit en altitude et forme des nuages → l'eau tombe en pluie ou en neige → elle ruisselle ou s'infiltre → elle retourne à la mer.</p>
      <div class="regle">Le piège : le nuage blanc au-dessus d'une casserole n'est pas de la vapeur. Ce sont de minuscules gouttes d'eau liquide. La vapeur d'eau ne se voit pas.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Reconnaître les trois états.</li><li>Nommer un changement d'état dans une situation.</li><li>Expliquer qu'un changement d'état est réversible.</li><li>Donner l'état de l'eau dans un glacier, un lac ou un brouillard.</li></ul>`},
    {id: "masse-volume", title: "Mesurer la masse et le volume", content: `
      <h4>Deux grandeurs différentes</h4>
      <ul>
        <li>La <strong>masse</strong> se mesure avec une balance, en grammes ou en kilogrammes. Elle dépend de la quantité de matière.</li>
        <li>Le <strong>volume</strong> est la place occupée. Il se mesure en litres ou en centimètres cubes.</li>
      </ul>
      <p>Deux objets de même volume peuvent avoir des masses différentes. Une bille d'acier est plus lourde qu'une bille de bois de la même taille.</p>
      <h4>Comparer deux masses sans les mesurer</h4>
      <ul>
        <li><strong>Balance à plateaux</strong> ou <strong>balance à fléau</strong> : un objet de chaque côté. Le côté qui descend porte la plus grande masse.</li>
        <li><strong>Poulie et cordelette</strong> : j'accroche un objet à chaque bout de la corde. Celui qui a la plus grande masse descend.</li>
        <li><strong>Balance romaine</strong> : je déplace un poids le long d'une barre graduée jusqu'à l'équilibre.</li>
      </ul>
      <p>Si l'ensemble reste en équilibre, les deux masses sont égales.</p>
      <h4>Les unités de masse</h4>
      <table><tr><th>Unité</th><th>Égalité</th></tr>
        <tr><td>tonne (t)</td><td>1 t = 1 000 kg</td></tr>
        <tr><td>quintal (q)</td><td>1 q = 100 kg</td></tr>
        <tr><td>kilogramme (kg)</td><td>1 kg = 1 000 g</td></tr>
        <tr><td>gramme (g)</td><td>1 g = 1 000 mg</td></tr>
        <tr><td>milligramme (mg)</td><td>0,001 g</td></tr>
      </table>
      <div class="exemple">2,5 kg = 2 500 g, car 2,5 × 1 000 = 2 500. Et 3 t = 3 000 kg.</div>
      <h4>Les unités de volume</h4>
      <p>1 L = 1 000 mL. De plus, 1 mL = 1 cm<sup>3</sup> et 1 L = 1 dm<sup>3</sup>.</p>
      <h4>Mesurer la masse d'un liquide</h4>
      <p>On ne peut pas poser un liquide seul sur une balance. Il faut tenir compte du récipient.</p>
      <div class="exemple"><strong>Méthode 1, avec un calcul.</strong> Récipient vide : 120 g. Récipient avec de l'eau : 370 g. Masse de l'eau : 370 - 120 = 250 g.<br><strong>Méthode 2, avec la tare.</strong> Je pose le récipient vide, j'appuie sur « tare », l'écran indique 0 g. Je verse l'eau : l'écran indique directement 250 g.</div>
      <h4>Mesurer le volume d'un liquide</h4>
      <p>1. Je choisis une <strong>éprouvette graduée</strong>. 2. Je la pose sur une table bien plate. 3. Je verse le liquide. 4. Je mets mon œil à la hauteur de la surface. 5. Je lis la graduation au <strong>bas</strong> du petit creux formé par l'eau. 6. J'écris l'unité.</p>
      <p>Avant de lire, je cherche la valeur d'une graduation. S'il y a 10 intervalles entre 0 et 50 mL, un intervalle vaut 50 ÷ 10 = 5 mL.</p>
      <h4>Mesurer le volume d'un solide</h4>
      <p>Pour un petit objet de forme compliquée, on utilise le <strong>déplacement d'eau</strong>. L'objet doit être entièrement plongé, et il ne doit pas absorber l'eau.</p>
      <div class="exemple">Dans l'éprouvette, il y a 60 mL d'eau. Je plonge un caillou : le niveau monte à 85 mL. Volume du caillou : 85 - 60 = 25 mL, donc 25 cm<sup>3</sup>.</div>
      <h4>Changer de forme</h4>
      <p>Si tu écrases une boule de pâte à modeler, sa forme change, mais sa masse reste la même tant qu'aucun morceau ne se perd. Son volume reste aussi le même.</p>
      <div class="regle">Le piège : « plus grand » ne veut pas dire « plus lourd ». Un gros ballon de plage peut avoir une masse plus petite qu'une petite pierre.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Comparer deux masses avec un dispositif simple.</li><li>Mesurer une masse, avec ou sans tare.</li><li>Lire une éprouvette graduée.</li><li>Calculer le volume d'un solide plongé dans l'eau.</li><li>Convertir des unités de masse.</li></ul>`},
    {id: "melanges", title: "Les mélanges et les dissolutions", content: `
      <h4>Qu'est-ce qu'un mélange ?</h4>
      <p>Un <strong>mélange</strong> contient au moins deux constituants. Un <strong>constituant</strong> est une des matières du mélange.</p>
      <table><tr><th>Mélange hétérogène</th><th>Mélange homogène</th></tr>
        <tr><td>On distingue plusieurs constituants à l'œil nu.</td><td>On ne distingue pas les constituants à l'œil nu.</td></tr>
        <tr><td>Eau et sable, eau et huile, salade de fruits</td><td>Eau salée, eau sucrée, sirop bien mélangé à l'eau</td></tr>
      </table>
      <p>L'eau minérale paraît pure, mais c'est un mélange : elle contient des sels minéraux dissous. L'air est un mélange de gaz.</p>
      <h4>Dissoudre n'est pas fondre</h4>
      <p>Quand on mélange un peu de sel dans l'eau, il se <strong>dissout</strong>. On ne le voit plus, mais il est toujours là : l'eau est salée. Le sel est <strong>soluble</strong> dans l'eau. Le sable n'y est pas soluble.</p>
      <ul>
        <li><strong>Dissolution</strong> : il faut deux matières, par exemple le sucre et l'eau.</li>
        <li><strong>Fusion</strong> : une seule matière passe de solide à liquide quand on la chauffe, comme un glaçon.</li>
      </ul>
      <h4>La masse se conserve</h4>
      <div class="exemple">J'ai 200 g d'eau et 15 g de sel. Après dissolution, sans rien renverser, le mélange a une masse de 200 + 15 = <strong>215 g</strong>. Le sel n'a donc pas disparu.<br>C'est vrai aussi pour un solide qui ne se dissout pas : 200 g d'eau et 50 g de sable donnent un mélange de 200 + 50 = <strong>250 g</strong>.</div>
      <h4>Séparer les constituants</h4>
      <table><tr><th>Technique</th><th>Principe</th><th>Exemple</th></tr>
        <tr><td><strong>Tamisage</strong></td><td>Un tamis retient les plus gros grains.</td><td>Gravier et sable</td></tr>
        <tr><td><strong>Décantation</strong></td><td>On laisse reposer. Les éléments lourds tombent au fond.</td><td>Eau boueuse</td></tr>
        <tr><td><strong>Filtration</strong></td><td>Un filtre retient les petits morceaux solides.</td><td>Eau et terre fine, café</td></tr>
        <tr><td><strong>Évaporation</strong></td><td>L'eau part dans l'air, le solide dissous reste.</td><td>Récupérer le sel de l'eau salée</td></tr>
      </table>
      <p>Dans les <strong>marais salants</strong>, le soleil et le vent font évaporer l'eau de mer. On récolte ensuite le sel.</p>
      <p>L'eau douce potable est rare dans certaines régions du monde. On peut enlever le sel de l'eau de mer : c'est la <strong>désalinisation</strong>. Mais cela demande beaucoup d'énergie. Il vaut donc mieux ne pas gaspiller l'eau.</p>
      <h4>Résoudre un problème de séparation</h4>
      <div class="exemple">Comment séparer un mélange d'eau, de sel, de sable fin et de graviers ?<br>1. Tamiser : je retire les graviers.<br>2. Laisser décanter, puis filtrer : je retire le sable.<br>3. Laisser évaporer l'eau : il reste le sel.</div>
      <p>Si je veux aussi récupérer l'eau, je dois capturer la vapeur et la refroidir.</p>
      <h4>Une eau claire est-elle potable ?</h4>
      <p>Non, pas forcément. Le filtre de la classe laisse passer les substances dissoutes et des microbes. L'eau du robinet est traitée et contrôlée. On ne boit <strong>jamais</strong> le produit d'une expérience.</p>
      <h4>Des mélanges dangereux</h4>
      <p>On ne mélange jamais des <strong>produits ménagers</strong>. Par exemple, l'eau de Javel mélangée à un produit acide, comme un détartrant, dégage un gaz toxique.</p>
      <div class="regle">Le piège : on ne peut pas séparer le sel dissous avec un simple filtre à café. Il traverse le papier avec l'eau. Il faut faire évaporer l'eau.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Distinguer mélange homogène et hétérogène.</li><li>Choisir la bonne technique de séparation.</li><li>Calculer la masse d'un mélange après dissolution.</li></ul>`},
    {id: "mouvement", title: "Décrire un mouvement", content: `
      <h4>Par rapport à quoi ?</h4>
      <p>Un objet est en <strong>mouvement</strong> quand sa position change par rapport à un autre objet ou à un observateur. Il faut donc toujours préciser le <strong>point de vue</strong> : « par rapport à… ».</p>
      <div class="exemple">Je suis assis dans un train qui roule. Par rapport à mon siège, je suis <strong>immobile</strong>. Par rapport au quai, je suis <strong>en mouvement</strong>. Les deux réponses sont justes.</div>
      <p>Autre exemple : nous ne sentons pas la Terre bouger. Pourtant, par rapport au Soleil, elle se déplace.</p>
      <p>De même, <strong>du point de vue de la cour de récréation</strong>, le Soleil décrit une courbe dans le ciel.</p>
      <h4>La trajectoire</h4>
      <p>La <strong>trajectoire</strong> est la ligne formée par les positions successives d'un point de l'objet.</p>
      <table><tr><th>Mouvement</th><th>Trajectoire</th><th>Exemples</th></tr>
        <tr><td><strong>Rectiligne</strong></td><td>Une ligne droite</td><td>Cabine d'ascenseur, train sur une voie droite par rapport au quai</td></tr>
        <tr><td><strong>Circulaire</strong></td><td>Un cercle ou un arc de cercle</td><td>Nacelle de grande roue, point coloré sur une toupie par rapport à l'axe de rotation</td></tr>
      </table>
      <p>D'autres trajectoires sont courbes sans être circulaires, comme celle d'un ballon lancé vers un panier.</p>
      <p>Pour étudier un mouvement, on peut prendre des photos à intervalles réguliers, puis marquer la position de l'objet sur chaque image.</p>
      <h4>Mesurer une distance</h4>
      <p>On utilise une règle, un mètre ruban ou un décamètre. On place le zéro au point de départ et on écrit l'unité.</p>
      <p>1 km = 1 000 m ; 1 m = 100 cm ; 1 cm = 10 mm.</p>
      <div class="exemple">1,2 km = 1 200 m. Et 350 cm = 3,5 m.</div>
      <h4>Mesurer une durée</h4>
      <p>Un <strong>instant</strong> est un moment précis, comme 10 h 15. Une <strong>durée</strong> est le temps écoulé entre deux instants. On la mesure avec un chronomètre ou on la calcule.</p>
      <p>1 h = 60 min ; 1 min = 60 s ; donc 1 h = 3 600 s. Un jour dure 24 h.</p>
      <div class="exemple">Un train part à 9 h 45 et arrive à 11 h 20. De 9 h 45 à 10 h : 15 min. De 10 h à 11 h : 1 h. De 11 h à 11 h 20 : 20 min. Durée totale : 1 h 35 min.</div>
      <div class="exemple">2 min 15 s = 2 × 60 + 15 = 135 s.</div>
      <h4>Comparer deux mouvements</h4>
      <p>Pour une même distance, l'objet qui met le moins de temps est le plus rapide. Si deux coureurs courent pendant la même durée, celui qui parcourt la plus grande distance est le plus rapide. Pour comparer, il faut donc garder une des deux mesures identique.</p>
      <h4>Mener une mesure fiable</h4>
      <p>1. Je marque un départ et une arrivée. 2. Je mesure la distance. 3. Je déclenche le chronomètre au départ. 4. Je l'arrête à l'arrivée. 5. Je recommence plusieurs fois, car je peux réagir trop tôt ou trop tard. 6. Je note les résultats dans un tableau.</p>
      <div class="regle">Le piège : 1 h 30 min n'est pas égal à 1,30 h. Une demi-heure est la moitié d'une heure, donc 1 h 30 min = 1,5 h.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Dire si un objet bouge en précisant le point de vue.</li><li>Reconnaître un mouvement rectiligne ou circulaire.</li><li>Mesurer et convertir des distances et des durées.</li></ul>`},
    {id: "energie", title: "Les formes et les conversions d'énergie", content: `
      <h4>À quoi sert l'énergie ?</h4>
      <p>Il faut de l'<strong>énergie</strong> pour mettre un objet en mouvement, le soulever, l'éclairer ou le chauffer. On ne la voit pas directement, mais on observe ses effets.</p>
      <h4>Trois formes à reconnaître</h4>
      <table><tr><th>Forme</th><th>Liée à…</th><th>Exemples</th></tr>
        <tr><td>Énergie <strong>cinétique</strong></td><td>un mouvement</td><td>Vent, eau qui coule, vélo qui roule</td></tr>
        <tr><td>Énergie de <strong>pesanteur</strong></td><td>l'altitude : un objet en hauteur peut tomber</td><td>Eau retenue derrière un barrage, skieur en haut d'une piste</td></tr>
        <tr><td>Énergie <strong>électrique</strong></td><td>l'électricité</td><td>Courant qui fait tourner un moteur</td></tr>
      </table>
      <p>Plus un objet va vite, plus son énergie cinétique est grande. Plus il est haut, plus son énergie de pesanteur est grande. Il existe aussi d'autres formes, comme l'énergie lumineuse et l'énergie thermique, liée à la chaleur.</p>
      <p>Le <strong>Soleil</strong> envoie de l'énergie à la Terre par sa lumière. Sans elle, il ferait beaucoup trop froid et les plantes vertes ne pousseraient pas.</p>
      <h4>Passer d'une forme à une autre</h4>
      <p>Une <strong>conversion</strong> d'énergie est le passage d'une forme à une autre. L'objet qui la réalise est un <strong>convertisseur</strong>.</p>
      <div class="exemple"><strong>Le toboggan</strong> : en haut, j'ai de l'énergie de pesanteur. Quand je descends, elle est convertie en énergie cinétique. Une partie devient aussi de la chaleur à cause du frottement.</div>
      <h4>La centrale hydroélectrique</h4>
      <p>1. L'eau est stockée en hauteur derrière le barrage : énergie de pesanteur.</p>
      <p>2. Elle descend dans un tuyau : énergie cinétique.</p>
      <p>3. Elle fait tourner une <strong>turbine</strong>, une roue avec des pales.</p>
      <p>4. La turbine entraîne un <strong>alternateur</strong>, qui produit de l'énergie électrique.</p>
      <h4>L'éolienne</h4>
      <p>Le vent possède de l'énergie cinétique. Il pousse les pales. Elles entraînent un <strong>générateur</strong> qui produit de l'énergie électrique. Sans vent suffisant, l'éolienne ne produit pas d'électricité.</p>
      <h4>Fabriquer un dispositif</h4>
      <div class="exemple">Matériel : un bouchon, des pales en plastique, un axe, une ficelle et une petite charge. Je fixe les pales autour du bouchon et je fais couler de l'eau dessus. La roue tourne, enroule la ficelle et soulève la charge. L'énergie cinétique de l'eau met la roue en mouvement, puis la charge gagne de l'énergie de pesanteur.</div>
      <p>Pour améliorer la machine, je change <strong>une seule chose à la fois</strong> : la hauteur de chute, le nombre de pales ou leur taille.</p>
      <h4>D'autres exemples</h4>
      <ul>
        <li>Un ventilateur : énergie électrique → énergie cinétique.</li>
        <li>Une lampe : énergie électrique → lumière et chaleur.</li>
        <li>Une dynamo de vélo : énergie cinétique → énergie électrique.</li>
        <li>Un ascenseur qui monte : énergie électrique → énergie de pesanteur et énergie cinétique.</li>
      </ul>
      <div class="regle">Une machine ne crée pas d'énergie à partir de rien. Elle convertit celle qu'elle reçoit. Une éolienne et un ventilateur font le contraire l'un de l'autre.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Identifier l'énergie de pesanteur, cinétique ou électrique.</li><li>Expliquer le fonctionnement d'une centrale hydroélectrique et d'une éolienne.</li><li>Décrire la conversion réalisée par un objet.</li></ul>`},
    {id: "circuits", title: "Le circuit électrique à une boucle", content: `
      <h4>Le matériel</h4>
      <table><tr><th>Élément</th><th>Rôle</th></tr>
        <tr><td><strong>Pile</strong></td><td>C'est le <strong>générateur</strong>. Elle fournit l'énergie électrique. Elle a deux bornes : + et -.</td></tr>
        <tr><td><strong>Lampe</strong></td><td>C'est un <strong>récepteur</strong>. Elle reçoit l'énergie électrique et éclaire.</td></tr>
        <tr><td><strong>Interrupteur</strong></td><td>Il ouvre ou ferme le circuit.</td></tr>
        <tr><td><strong>Fils</strong></td><td>Ils relient les éléments. Ils sont en métal entouré de plastique.</td></tr>
      </table>
      <p>Une lampe à filament possède aussi deux bornes : le <strong>culot</strong>, la partie métallique sur le côté, et le <strong>plot</strong>, le point métallique en dessous.</p>
      <h4>La règle du circuit fermé</h4>
      <p>Pour que la lampe brille, les éléments doivent former une <strong>boucle fermée</strong>. Le courant part de la pile, traverse tout le circuit et revient à la pile. Par convention, on le dessine de la borne + vers la borne -, à l'extérieur de la pile.</p>
      <ul>
        <li>Interrupteur <strong>fermé</strong> : le courant circule, la lampe brille.</li>
        <li>Interrupteur <strong>ouvert</strong> : la boucle est coupée, la lampe est éteinte.</li>
      </ul>
      <div class="exemple">Je construis : borne + de la pile → fil → interrupteur → fil → lampe → fil → borne - de la pile. Je ferme l'interrupteur : la lampe s'allume.</div>
      <h4>Avec deux lampes</h4>
      <p>Si l'on place deux lampes l'une après l'autre dans la même boucle, le même courant les traverse. Avec la même pile, elles brillent moins qu'une lampe seule. Si l'on dévisse une lampe, la boucle est ouverte : l'autre s'éteint aussi.</p>
      <p>Le courant ne s'use pas dans la lampe : il est le même dans toute la boucle. C'est la pile qui s'épuise, car elle fournit de l'énergie.</p>
      <p>Les fils sont en métal, car les métaux laissent passer le courant. Le plastique qui les entoure ne le laisse pas passer : il nous protège. Le corps humain et l'eau du robinet peuvent conduire l'électricité : c'est dangereux.</p>
      <h4>Chercher une panne</h4>
      <p>1. L'interrupteur est-il fermé ? 2. Les contacts sont-ils bien faits ? 3. La lampe est-elle vissée et en bon état ? 4. La pile est-elle usée ? Je change un seul élément à la fois.</p>
      <h4>Dessiner le circuit</h4>
      <p>En CM2, on peut dessiner les objets ou faire un schéma simple avec des noms. On trace les fils proprement, et on vérifie que la boucle est fermée. Les symboles officiels seront appris en sixième.</p>
      <h4>La sécurité</h4>
      <ul>
        <li>En classe, on utilise seulement des piles adaptées. <strong>Jamais</strong> d'expérience avec une prise de courant.</li>
        <li>On ne touche pas un fil abîmé. On n'utilise pas d'appareil électrique avec les mains mouillées ou dans le bain.</li>
        <li>On ne met aucun objet dans une prise.</li>
        <li>On ne relie pas directement les deux bornes d'une pile avec un fil : c'est un <strong>court-circuit</strong>. La pile et le fil peuvent chauffer fortement.</li>
        <li>Si une personne est électrisée, on ne la touche pas. On fait couper le courant par un adulte et on appelle le 15 ou le 112.</li>
      </ul>
      <div class="regle">Le piège du vocabulaire : un circuit « ouvert » ne laisse pas passer le courant. C'est le contraire d'une porte ouverte, qui laisse passer les personnes !</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Nommer le générateur, le récepteur et l'interrupteur.</li><li>Dire si une lampe s'allume dans un circuit dessiné.</li><li>Citer quatre règles de sécurité.</li></ul>`},
    {id: "objets-techniques", title: "Besoins, fonctions et objets techniques", content: `
      <h4>Objet naturel ou objet technique ?</h4>
      <p>Un <strong>objet technique</strong> est fabriqué ou transformé par l'être humain pour répondre à un <strong>besoin</strong>. Un galet est un objet naturel. Un marteau est un objet technique.</p>
      <p>Un même objet peut être utilisé autrement que prévu : un pot de confiture peut servir de pot à crayons. C'est un <strong>détournement d'usage</strong>.</p>
      <h4>Du besoin à la solution</h4>
      <ul>
        <li>Le <strong>besoin</strong> : ce qui est nécessaire ou utile à une personne. Exemple : se déplacer.</li>
        <li>La <strong>fonction d'usage</strong> : à quoi sert l'objet. Un vélo sert à déplacer une personne.</li>
        <li>Une <strong>fonction technique</strong> : une action réalisée par une partie de l'objet. Exemple : freiner.</li>
        <li>La <strong>solution technique</strong> : le moyen choisi. Exemple : des patins qui serrent la jante ou un frein à disque.</li>
      </ul>
      <div class="exemple"><strong>Étude d'un vélo</strong><table><tr><th>Fonction technique</th><th>Solution</th></tr>
        <tr><td>Transmettre le mouvement</td><td>Pédales, plateaux et chaîne</td></tr>
        <tr><td>Diriger</td><td>Guidon et fourche</td></tr>
        <tr><td>Freiner</td><td>Poignées, câbles et freins</td></tr>
        <tr><td>Supporter</td><td>Cadre et selle</td></tr>
        <tr><td>Être vu la nuit</td><td>Lampes et catadioptres</td></tr>
      </table></div>
      <p>Les pièces sont regroupées en <strong>sous-ensembles</strong> : direction, transmission, freinage, éclairage.</p>
      <h4>Les matériaux et leurs propriétés</h4>
      <table><tr><th>Partie</th><th>Matériau possible</th><th>Pourquoi ?</th></tr>
        <tr><td>Cadre</td><td>Aluminium ou acier</td><td>Solide ; l'aluminium est aussi léger</td></tr>
        <tr><td>Pneu</td><td>Caoutchouc</td><td>Souple, il adhère au sol</td></tr>
        <tr><td>Poignée</td><td>Plastique ou caoutchouc</td><td>Agréable, ne glisse pas</td></tr>
        <tr><td>Chaîne</td><td>Acier</td><td>Très résistante</td></tr>
      </table>
      <h4>Croquis et schéma d'une lampe de bureau</h4>
      <p>Le <strong>croquis</strong>, à main levée, montre ce que l'on observe : pied, bras, abat-jour, ampoule, interrupteur, cordon. Le <strong>schéma</strong> explique le fonctionnement avec des mots et des flèches :</p>
      <div class="exemple">prise → cordon (transporter l'énergie électrique) → interrupteur (allumer ou éteindre) → ampoule (éclairer)</div>
      <h4>L'énergie utilisée</h4>
      <p>Un objet peut utiliser la force humaine, l'eau, le vent, le soleil, une pile, une batterie ou le courant du secteur. On choisit selon l'usage : une lampe de randonnée doit fonctionner loin d'une prise.</p>
      <div class="regle">Ne confonds pas fonction et solution. « Freiner » est une fonction technique. « Un câble et des patins » sont une solution.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Associer un objet au besoin auquel il répond.</li><li>Repérer fonctions, sous-ensembles et solutions.</li><li>Expliquer le choix d'un matériau.</li><li>Décrire un objet par un croquis et son fonctionnement par un schéma.</li></ul>`},
    {id: "evolution-objets", title: "L'évolution des objets techniques", content: `
      <h4>Des besoins qui restent, des réponses qui changent</h4>
      <p>Les grands besoins des êtres humains changent peu : se loger, se chauffer, s'alimenter, se soigner, communiquer, se déplacer. Mais les objets qui y répondent évoluent beaucoup. De nouvelles attentes apparaissent aussi : aller plus vite, être plus en sécurité, moins polluer.</p>
      <h4>Pourquoi un objet évolue-t-il ?</h4>
      <table><tr><th>Contexte</th><th>Question à se poser</th></tr>
        <tr><td><strong>Historique</strong></td><td>À quelle époque est-il utilisé ?</td></tr>
        <tr><td><strong>Géographique</strong></td><td>Dans quel lieu, avec quel climat, quel relief ?</td></tr>
        <tr><td><strong>Économique</strong></td><td>Combien coûte-t-il ? Peut-on en fabriquer beaucoup ?</td></tr>
        <tr><td><strong>Culturel</strong></td><td>Quelles sont les habitudes et les goûts ?</td></tr>
        <tr><td><strong>Technologique</strong></td><td>Quels matériaux et quelles énergies connaît-on ?</td></tr>
      </table>
      <div class="regle">Une <strong>invention</strong> est une chose nouvelle que personne n'avait faite avant. Une <strong>innovation</strong> est une nouveauté réellement utilisée, qui améliore un objet ou un service.</div>
      <h4>L'exemple du train</h4>
      <table><tr><th>Époque</th><th>Matériel</th><th>Usages</th></tr>
        <tr><td>XIX<sup>e</sup> siècle</td><td>Locomotive à vapeur, qui brûle du charbon</td><td>D'abord transporter du charbon, puis des voyageurs et des marchandises</td></tr>
        <tr><td>XX<sup>e</sup> siècle</td><td>Locomotives électriques et diesels</td><td>Aller au travail, partir en vacances</td></tr>
        <tr><td>Depuis 1981 en France</td><td>TGV, à forme allongée, sur des lignes spéciales</td><td>Relier vite les grandes villes</td></tr>
        <tr><td>Aujourd'hui</td><td>Trains plus économes ; premiers trains à batterie ; essais de trains à hydrogène</td><td>Voyager en polluant moins</td></tr>
      </table>
      <p>D'autres objets ont suivi le même chemin. Pour <strong>s'éclairer</strong> : torche, bougie, lampe à huile, lampe à gaz, ampoule à filament, lampe LED. La LED consomme beaucoup moins d'électricité que l'ampoule à filament. Pour <strong>communiquer</strong> : lettre, télégraphe, téléphone fixe, téléphone mobile.</p>
      <h4>Un même besoin en ville et à la campagne</h4>
      <div class="exemple"><strong>Se déplacer.</strong><br>En ville, les trajets sont souvent courts et les habitants nombreux : marche, vélo, bus, tramway ou métro.<br>À la campagne, les distances sont plus longues et les transports en commun plus rares : voiture, covoiturage, car scolaire ou vélo électrique.<br>Aucune réponse n'est la meilleure partout : elle dépend du lieu.</div>
      <h4>Détourner un objet</h4>
      <p>Un objet peut servir à autre chose que son usage prévu. Un vieux pneu devient une balançoire, une palette en bois devient un banc. Ce <strong>détournement d'usage</strong> évite parfois un déchet. Mais il faut vérifier que le nouvel usage est sans danger.</p>
      <h4>Réfléchir avant de fabriquer</h4>
      <p>Une <strong>réflexion éthique</strong> consiste à se demander si ce que l'on fait est bien et juste.</p>
      <ul>
        <li>L'objet est-il vraiment utile ? Peut-il être dangereux ?</li>
        <li>Les personnes qui le fabriquent sont-elles bien traitées ?</li>
        <li>Les personnes handicapées peuvent-elles l'utiliser ?</li>
        <li>Respecte-t-il la vie privée, s'il a une caméra ou un micro ?</li>
        <li>Abîme-t-il la nature ? Peut-on le réparer ?</li>
      </ul>
      <div class="regle">Le piège : « plus récent » ne veut pas dire « meilleur pour tout ». Une voiture va plus vite qu'un vélo, mais elle pollue plus et prend plus de place.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Décrire l'évolution d'un objet et en donner des raisons.</li><li>Comparer des réponses au même besoin dans deux lieux différents.</li><li>Donner un exemple de détournement d'usage.</li><li>Justifier un choix responsable.</li></ul>`},
    {id: "conception", title: "Concevoir et fabriquer un objet", content: `
      <h4>La démarche technologique</h4>
      <p>Concevoir, c'est imaginer et préparer un objet avant de le fabriquer. On suit plusieurs étapes :</p>
      <ul>
        <li><strong>1. Comprendre le problème</strong> et le besoin.</li>
        <li><strong>2. Lister les contraintes.</strong> Une <strong>contrainte</strong> est une règle à respecter : taille, masse, prix, sécurité, imperméabilité, autonomie, matériaux.</li>
        <li><strong>3. Chercher plusieurs idées</strong> et les dessiner.</li>
        <li><strong>4. Comparer</strong> et choisir.</li>
        <li><strong>5. Fabriquer</strong> une maquette ou un prototype.</li>
        <li><strong>6. Tester</strong>.</li>
        <li><strong>7. Améliorer</strong> et présenter.</li>
      </ul>
      <p>Une <strong>maquette</strong> représente un objet, souvent en plus petit. Un <strong>prototype</strong> est un premier modèle qui permet de tester le fonctionnement.</p>
      <h4>Dessiner son idée</h4>
      <table><tr><th>Croquis</th><th>Schéma de fonctionnement</th></tr>
        <tr><td>Dessin rapide, à main levée</td><td>Dessin simplifié</td></tr>
        <tr><td>Il montre la forme et les parties de l'objet</td><td>Il montre comment l'objet marche, avec des flèches</td></tr>
      </table>
      <p>Un bon croquis a un titre, des légendes et parfois des dimensions. Les traits de légende ne se croisent pas.</p>
      <h4>Un exemple complet</h4>
      <div class="exemple"><strong>Problème</strong> : arroser une plante pendant 5 jours d'absence.<br><strong>Contraintes</strong> : pas de prise électrique, matériel récupéré, pas d'inondation.<br><strong>Idée A</strong> : bouteille renversée avec un petit trou. <strong>Idée B</strong> : réserve d'eau et ficelle de coton jusqu'à la terre.<br><strong>Test</strong> : on pèse l'eau qui reste chaque jour. L'idée A se vide en 1 jour. L'idée B dure 6 jours.<br><strong>Choix</strong> : l'idée B, car 6 jours est plus long que 5 jours.<br><strong>Amélioration</strong> : couvrir la réserve pour limiter l'évaporation.</div>
      <h4>Tenir compte du lieu et de l'énergie disponible</h4>
      <div class="exemple"><strong>Chauffer un refuge de haute montagne</strong> : il est souvent loin des réseaux. On utilise le bois apporté, le soleil grâce à des panneaux, et surtout une très bonne isolation.<br><strong>Chauffer un appartement en ville</strong> : on peut se raccorder à l'électricité, au gaz ou à un réseau de chaleur partagé par plusieurs immeubles.</div>
      <p>On choisit aussi le matériau selon ses propriétés : du plastique pour une pièce imperméable, de l'aluminium pour une pièce légère, de la laine ou du liège pour garder la chaleur.</p>
      <h4>Travailler en équipe</h4>
      <p>On fait la liste du matériel, on ordonne les tâches et on partage les rôles. On vérifie les mesures avant de couper. On porte une protection si nécessaire et on range les outils. Pour les outils coupants ou chauds, on demande l'aide d'un adulte.</p>
      <h4>Le cycle de vie d'un objet</h4>
      <p>L'objet a des effets sur l'environnement à toutes les étapes :</p>
      <p><strong>extraction</strong> des matières premières → <strong>fabrication</strong> → <strong>transport</strong> → <strong>utilisation</strong> → <strong>fin de vie</strong> (réemploi, recyclage ou déchet).</p>
      <p>Pour faire un choix raisonné, on peut :</p>
      <ul>
        <li>utiliser moins de matière ou une matière recyclée ;</li>
        <li>fabriquer un objet solide, démontable et réparable ;</li>
        <li>éviter les transports inutiles ;</li>
        <li>réduire l'énergie utilisée ;</li>
        <li>prévoir le tri des matériaux.</li>
      </ul>
      <div class="exemple">Une gourde en métal demande plus d'énergie à fabriquer qu'une bouteille en plastique jetable. Elle devient intéressante si on l'utilise très longtemps.</div>
      <div class="regle">Un test doit répondre aux contraintes du départ. Un bel objet qui ne répond pas au problème n'est pas une bonne solution. Un essai raté est utile si on comprend pourquoi.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Faire la liste des contraintes.</li><li>Dessiner un croquis légendé.</li><li>Comparer deux solutions avec des critères.</li><li>Nommer les étapes du cycle de vie d'un objet.</li></ul>`},
    {id: "signaux-programmation", title: "Les objets programmables", content: `
      <h4>L'objet programmable</h4>
      <p>Un <strong>objet programmable</strong> suit des instructions enregistrées dans un <strong>programme</strong> : robot, feu de circulation, machine à laver, portail automatique. Certains objets sont <strong>connectés</strong> : ils s'échangent des informations par un réseau. Un chauffage connecté s'adapte ainsi à la température dehors et à la présence des habitants.</p>
      <ul>
        <li>Un <strong>capteur</strong> détecte ou mesure quelque chose : lumière, température, obstacle, mouvement.</li>
        <li>L'<strong>unité de commande</strong> traite les informations grâce au programme.</li>
        <li>Un <strong>actionneur</strong> agit : moteur, lampe, haut-parleur.</li>
      </ul>
      <p>La <strong>chaîne d'information</strong> capte, traite et transmet les informations. La <strong>chaîne d'action</strong> utilise l'énergie pour réaliser l'action.</p>
      <div class="exemple"><strong>Éclairage automatique d'une rue</strong> : le capteur détecte qu'il fait nuit et qu'une personne passe → le boîtier traite l'information → il envoie un ordre → la lampe s'allume.</div>
      <table><tr><th>Dans un robot</th><th>Élément</th><th>Rôle</th></tr>
        <tr><td>Capteur</td><td>Détecteur d'obstacle, mesure du niveau de la batterie</td><td>Informer</td></tr>
        <tr><td>Unité de commande</td><td>Carte électronique avec le programme</td><td>Traiter et donner l'ordre</td></tr>
        <tr><td>Actionneur</td><td>Moteurs électriques des roues, lampe</td><td>Agir</td></tr>
      </table>
      <h4>Algorithme et programme</h4>
      <p>Un <strong>algorithme</strong> est une suite d'instructions précises, dans le bon ordre, pour obtenir un résultat. Un programme est un algorithme écrit dans un langage que la machine comprend. En classe, on assemble souvent des <strong>blocs</strong>.</p>
      <ul>
        <li><strong>Séquence</strong> : les instructions se suivent.</li>
        <li><strong>Boucle</strong> : on répète des instructions.</li>
        <li><strong>Condition</strong> : si… alors… sinon…</li>
      </ul>
      <div class="exemple"><strong>Tracer un carré avec un robot</strong><br>Répéter 4 fois :<br>avancer de 20 cm<br>tourner à droite d'un angle droit.<br>Longueur totale : 4 × 20 = 80 cm.</div>
      <div class="exemple"><strong>Commander la lampe</strong><br>Répéter sans arrêt :<br>s'il fait nuit et si une personne est détectée, alors allumer la lampe pendant 1 minute ;<br>sinon, éteindre la lampe.</div>
      <h4>Traduire un programme en langage naturel</h4>
      <p>Le <strong>langage naturel</strong> est celui que l'on parle. Traduire aide à vérifier que l'on a compris.</p>
      <div class="exemple"><strong>Programme</strong><br>Répéter sans arrêt :<br>si obstacle détecté, alors arrêter les moteurs et tourner à gauche ;<br>sinon, avancer.<br><strong>Traduction</strong> : « Le robot avance tant que la voie est libre. Dès qu'il détecte un obstacle, il s'arrête, tourne à gauche, puis recommence. »</div>
      <h4>Comparer deux programmes</h4>
      <p>Un robot met 2 s pour avancer d'une case et 1 s pour tourner. Deux trajets évitent l'obstacle :</p>
      <table><tr><th>Trajet</th><th>Instructions</th><th>Durée</th></tr>
        <tr><td>A</td><td>Avancer 6 fois, tourner 1 fois</td><td>6 × 2 + 1 × 1 = 13 s</td></tr>
        <tr><td>B</td><td>Avancer 6 fois, tourner 4 fois</td><td>6 × 2 + 4 × 1 = 16 s</td></tr>
      </table>
      <p>Le trajet A est le plus rapide.</p>
      <h4>Corriger une erreur</h4>
      <p>Une erreur de programme s'appelle un <strong>bug</strong>. 1. Je dis ce que l'objet devait faire. 2. J'observe ce qu'il fait. 3. Je lis les instructions une par une. 4. Je modifie une chose. 5. Je teste à nouveau.</p>
      <div class="regle">Le piège : un capteur ne décide pas et n'agit pas tout seul. Il informe. C'est le programme qui décide, puis l'actionneur agit.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Repérer la chaîne d'information et la chaîne d'action.</li><li>Distinguer capteur et actionneur.</li><li>Traduire un programme simple avec tes mots.</li><li>Écrire, comparer et corriger un programme simple.</li></ul>`},
    {id: "organisation-classification", title: "Organisation et classification du vivant", content: `
      <h4>Reconnaître un être vivant</h4>
      <p>Un être vivant naît, se nourrit, grandit, peut se reproduire et meurt. Il fait des échanges avec son milieu. Animaux, végétaux et champignons sont des êtres vivants. Un robot bouge, mais il n'est pas vivant.</p>
      <h4>De l'organisme à l'organe</h4>
      <ul>
        <li>Un <strong>organisme</strong> est un être vivant entier : un chat, un tournesol.</li>
        <li>Un <strong>appareil</strong> est un groupe d'organes qui participent à une même fonction : l'appareil digestif.</li>
        <li>Un <strong>organe</strong> est une partie qui a un rôle : l'estomac, une feuille.</li>
      </ul>
      <table><tr><th>Organisme</th><th>Appareil ou ensemble</th><th>Organes</th></tr>
        <tr><td>Chat</td><td>Appareil digestif : digérer</td><td>Bouche, œsophage, estomac, intestins</td></tr>
        <tr><td>Chat</td><td>Appareil respiratoire : respirer</td><td>Trachée, poumons</td></tr>
        <tr><td>Plante à fleurs</td><td>Ensemble racinaire : puiser l'eau et les sels minéraux</td><td>Racines</td></tr>
        <tr><td>Plante à fleurs</td><td>Partie aérienne : porter les feuilles, capter la lumière, se reproduire</td><td>Tige, feuilles, fleurs</td></tr>
      </table>
      <p>Les organes travaillent ensemble. Si la racine est abîmée, les feuilles manquent d'eau.</p>
      <h4>Trier, ranger ou classer ?</h4>
      <ul>
        <li><strong>Trier</strong> : séparer selon une question, comme « vole ou ne vole pas ? ».</li>
        <li><strong>Ranger</strong> : mettre dans un ordre, comme du plus petit au plus grand.</li>
        <li><strong>Classer</strong> : regrouper les êtres vivants selon ce qu'ils <strong>ont</strong> en commun.</li>
      </ul>
      <p>Une caractéristique que l'on observe est un <strong>attribut</strong> : poils, plumes, quatre membres… On ne classe pas selon ce que l'animal fait, l'endroit où il vit ou ce qu'il n'a pas.</p>
      <h4>Construire des groupes emboîtés</h4>
      <table><tr><th>Animal</th><th>Squelette interne</th><th>4 membres</th><th>Poils et mamelles</th><th>Plumes</th></tr>
        <tr><td>Truite</td><td>oui</td><td>non</td><td>non</td><td>non</td></tr>
        <tr><td>Grenouille</td><td>oui</td><td>oui</td><td>non</td><td>non</td></tr>
        <tr><td>Merle</td><td>oui</td><td>oui</td><td>non</td><td>oui</td></tr>
        <tr><td>Chat</td><td>oui</td><td>oui</td><td>oui</td><td>non</td></tr>
        <tr><td>Chauve-souris</td><td>oui</td><td>oui</td><td>oui</td><td>non</td></tr>
      </table>
      <div class="exemple">Grande boîte, les <strong>vertébrés</strong> (squelette interne) : les cinq animaux.<br>À l'intérieur, la boîte « quatre membres », les <strong>tétrapodes</strong> : grenouille, merle, chat, chauve-souris.<br>À l'intérieur encore, la boîte des <strong>mammifères</strong> : chat et chauve-souris. Et, à part, la boîte des <strong>oiseaux</strong> : merle.</div>
      <p>Les ailes du merle et de la chauve-souris sont des membres avant. Plus deux espèces partagent d'attributs hérités, plus leur <strong>lien de parenté</strong> est proche. Elles ont alors un ancêtre commun plus récent. Le chat est donc plus proche de la chauve-souris que du merle.</p>
      <h4>Un autre groupe : les arthropodes</h4>
      <p>Ils ont un squelette externe et des pattes articulées. Les <strong>insectes</strong> ont 6 pattes et 2 antennes. Les <strong>araignées</strong> ont 8 pattes : ce ne sont pas des insectes.</p>
      <h4>Trouver le nom d'une espèce</h4>
      <p>Une <strong>clé de détermination</strong> est une suite de questions. Chaque réponse mène à la question suivante, puis au nom de l'être vivant.</p>
      <div class="exemple">A-t-il six pattes ? Oui : c'est un insecte. Non : a-t-il huit pattes ? Oui : c'est une araignée ou un animal proche.</div>
      <div class="regle">Le piège : la baleine vit dans l'eau, mais ce n'est pas un poisson. Elle allaite ses petits : c'est un mammifère. La chauve-souris vole, mais ce n'est pas un oiseau.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Distinguer organisme, appareil et organe.</li><li>Remplir un tableau d'attributs.</li><li>Faire des groupes emboîtés et trouver les espèces les plus proches.</li><li>Utiliser une clé de détermination.</li></ul>`},
    {id: "fossiles-temps", title: "Les fossiles et l'histoire de la vie", content: `
      <h4>Qu'est-ce qu'un fossile ?</h4>
      <div class="regle">Un <strong>fossile</strong> est un reste ou une trace d'un être vivant très ancien, conservé dans une roche : une coquille, un os, une dent, l'empreinte d'une feuille ou d'un pas.</div>
      <p>Le plus souvent, l'être vivant mort est vite recouvert par de la boue ou du sable. Les parties molles disparaissent en général. Les parties dures peuvent se conserver pendant que la boue devient lentement de la roche.</p>
      <h4>Ce que les fossiles nous apprennent</h4>
      <ul>
        <li>Des espèces ont <strong>disparu</strong> : on ne trouve plus aucun trilobite vivant.</li>
        <li>D'autres sont <strong>apparues</strong> plus tard : on ne trouve aucun être humain dans les roches du temps des dinosaures.</li>
        <li>Les milieux ont changé : des coquilles marines dans la roche d'une montagne montrent qu'il y avait là une mer.</li>
      </ul>
      <p>La <strong>biodiversité</strong>, c'est-à-dire la variété des êtres vivants, a donc changé au cours de l'histoire de la Terre. Elle change encore.</p>
      <h4>Quelques repères</h4>
      <table><tr><th>Il y a environ…</th><th>Espèce ou événement</th></tr>
        <tr><td>4,5 milliards d'années</td><td>Formation de la Terre</td></tr>
        <tr><td>Plus de 3 milliards d'années</td><td>Premières traces de vie connues, dans l'eau</td></tr>
        <tr><td>520 millions d'années</td><td>Premiers trilobites, des animaux marins. Ils disparaissent il y a 252 millions d'années.</td></tr>
        <tr><td>230 millions d'années</td><td>Premiers dinosaures</td></tr>
        <tr><td>66 millions d'années</td><td>Disparition de nombreuses espèces, dont les ammonites et tous les dinosaures, sauf les oiseaux</td></tr>
        <tr><td>300 000 ans</td><td>Plus anciens fossiles connus de notre espèce, <em>Homo sapiens</em></td></tr>
        <tr><td>4 000 ans</td><td>Derniers mammouths laineux</td></tr>
      </table>
      <h4>Deux échelles de temps</h4>
      <ul>
        <li>L'échelle des <strong>temps géologiques</strong> se compte en millions et en milliards d'années. C'est le temps long de la Terre.</li>
        <li>L'échelle de l'<strong>histoire de l'être humain</strong> se compte en milliers d'années. L'écriture a environ 5 000 ans.</li>
      </ul>
      <h4>Construire une frise à l'échelle</h4>
      <div class="exemple">Je choisis : <strong>1 mm représente 1 million d'années</strong>. Aujourd'hui est à droite.<br>Disparition des dinosaures : 66 mm, soit 6,6 cm avant le bord droit.<br>Premiers dinosaures : 230 mm, soit 23 cm.<br>Premiers trilobites : 520 mm, soit 52 cm.<br>Formation de la Terre : 4 500 mm, soit 4,5 m.<br><em>Homo sapiens</em> : 0,3 mm, l'épaisseur d'un trait de crayon !</div>
      <p>Méthode : 1. Je choisis l'échelle. 2. Je calcule chaque distance. 3. Je place le plus ancien à gauche et le plus récent à droite. 4. J'écris les noms et les dates.</p>
      <h4>Un savoir fondé sur des preuves</h4>
      <p>Les scientifiques ne devinent pas. Ils comparent les fossiles, étudient les roches et mesurent leur âge. Dire que les espèces n'ont jamais changé est contredit par les fossiles : c'est une croyance, pas un savoir scientifique.</p>
      <div class="regle">Le piège : les êtres humains n'ont jamais rencontré de tyrannosaures. Plus de 60 millions d'années les séparent. Les mammouths laineux, eux, ont bien vécu en même temps que des êtres humains.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Expliquer ce qu'est un fossile et ce qu'il nous apprend.</li><li>Distinguer le temps de la Terre et celui de l'histoire humaine.</li><li>Placer des espèces actuelles et fossiles sur une échelle des temps.</li></ul>`},
    {id: "cycles-vie", title: "Le cycle de vie des plantes et des animaux", content: `
      <h4>Qu'est-ce qu'un cycle de vie ?</h4>
      <p>Un être vivant naît, grandit, devient adulte, peut se reproduire, vieillit et meurt. Ses petits recommencent les mêmes étapes : c'est un <strong>cycle de vie</strong>. L'individu meurt, mais l'espèce continue grâce à la <strong>reproduction</strong>.</p>
      <h4>Une plante à fleurs : le haricot</h4>
      <p><strong>graine</strong> → <strong>germination</strong> → <strong>plantule</strong> (jeune plante) → plante adulte → <strong>fleur</strong> → <strong>fruit</strong> → nouvelles graines</p>
      <ul>
        <li>Dans la graine se trouvent une plante minuscule, l'embryon, et des réserves de nourriture.</li>
        <li>Pour <strong>germer</strong>, la graine a besoin d'eau, d'air et d'une température convenable. La graine de haricot n'a pas besoin de lumière pour germer.</li>
        <li>La racine sort en premier, puis la tige et les feuilles.</li>
        <li>La plante verte a ensuite besoin de lumière pour bien grandir.</li>
      </ul>
      <p>La fleur sert à la reproduction. Une partie de la fleur se transforme en <strong>fruit</strong>, qui contient les graines. Tu étudieras cette transformation en sixième.</p>
      <div class="exemple">La tomate vient d'une fleur et contient des graines : pour les scientifiques, c'est un fruit.</div>
      <p>Les formes de la plante au cours de sa vie sont donc : <strong>graine, plantule, plante fleurie</strong>. Après avoir produit ses graines, le haricot vieillit, sèche et meurt. Un arbre, lui, peut fleurir chaque année pendant très longtemps.</p>
      <h4>Les animaux</h4>
      <table><tr><th>Animal</th><th>Étapes</th><th>Développement</th></tr>
        <tr><td>Poule</td><td>Œuf fécondé → embryon → poussin → adulte</td><td><strong>Direct</strong> : le jeune ressemble à l'adulte</td></tr>
        <tr><td>Chat</td><td>Embryon dans le ventre de la mère → chaton → adulte</td><td>Direct</td></tr>
        <tr><td>Papillon</td><td>Œuf → chenille (larve) → chrysalide → papillon adulte</td><td><strong>Indirect</strong> : la larve est très différente de l'adulte</td></tr>
        <tr><td>Grenouille</td><td>Œuf → têtard (larve) → grenouille adulte</td><td>Indirect</td></tr>
      </table>
      <p>La transformation d'une larve en adulte s'appelle la <strong>métamorphose</strong>.</p>
      <h4>La reproduction sexuée</h4>
      <p>Chez beaucoup d'animaux, il faut un mâle et une femelle. Un <strong>spermatozoïde</strong> du mâle s'unit à un <strong>ovule</strong> de la femelle : c'est la <strong>fécondation</strong>. L'œuf fécondé donne un embryon.</p>
      <ul>
        <li>Un animal <strong>ovipare</strong> pond des œufs : poule, grenouille, papillon.</li>
        <li>Un animal <strong>vivipare</strong> se développe dans le corps de sa mère, qui le nourrit : chat, être humain.</li>
      </ul>
      <h4>Suivre une culture ou un élevage</h4>
      <p>1. Je note la date. 2. Je mesure toujours de la même façon. 3. Je dessine et je légende. 4. Je prends soin des êtres vivants : eau, nourriture, calme. 5. Je compare les dates.</p>
      <div class="exemple">Un haricot mesure 4 cm le lundi et 11 cm le lundi suivant. Il a grandi de 11 - 4 = 7 cm en 7 jours, donc en moyenne de 1 cm par jour.</div>
      <div class="regle">Le piège : tous les œufs ne donnent pas un petit. L'œuf doit être fécondé et se développer dans de bonnes conditions.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Remettre les étapes d'un cycle dans l'ordre.</li><li>Nommer les formes d'une plante ou d'un animal à chaque étape.</li><li>Distinguer développement direct et indirect.</li></ul>`},
    {id: "puberte", title: "La puberté et la reproduction humaine", content: `
      <h4>Les étapes de la vie</h4>
      <p>Un être humain passe par plusieurs étapes : bébé, enfant, adolescent, adulte, personne âgée. La <strong>puberté</strong> est le moment où le corps d'un enfant commence à devenir celui d'un adulte. Il devient peu à peu capable de se reproduire. Cela ne veut pas dire que l'on est prêt à être parent.</p>
      <h4>À quel âge ?</h4>
      <p>La puberté commence souvent entre <strong>8 et 13 ans</strong> chez les filles et entre <strong>9 et 14 ans</strong> chez les garçons. Elle dure plusieurs années. Chacun a son rythme. En cas de question, on peut parler à un parent, à l'infirmière scolaire ou à un médecin.</p>
      <h4>Les changements du corps</h4>
      <table><tr><th>Chez les filles</th><th>Chez les deux</th><th>Chez les garçons</th></tr>
        <tr><td>Les seins se développent.</td><td>La taille augmente vite.</td><td>Les testicules, puis le pénis grandissent.</td></tr>
        <tr><td>Les hanches s'élargissent souvent.</td><td>Des poils poussent sous les bras et autour des organes génitaux.</td><td>La voix devient plus grave.</td></tr>
        <tr><td>Les <strong>règles</strong> apparaissent.</td><td>On transpire davantage, et des boutons peuvent apparaître.</td><td>La barbe commence à pousser.</td></tr>
        <tr><td>Les ovaires libèrent des ovules.</td><td>Les émotions peuvent changer.</td><td>Les testicules produisent des spermatozoïdes. Des éjaculations deviennent possibles.</td></tr>
      </table>
      <p>Ces changements sont provoqués par des substances fabriquées par le corps, les <strong>hormones</strong>.</p>
      <h4>Les organes reproducteurs</h4>
      <ul>
        <li><strong>Chez la femme</strong> : deux ovaires, deux trompes, l'utérus, le vagin et la vulve, qui est la partie extérieure.</li>
        <li><strong>Chez l'homme</strong> : deux testicules, des conduits qui transportent les spermatozoïdes, et le pénis.</li>
      </ul>
      <h4>Comprendre les règles</h4>
      <p>Environ une fois par mois, l'utérus se prépare à accueillir un futur bébé. S'il n'y a pas de grossesse, une partie de la paroi interne se détache et s'écoule avec un peu de sang par le vagin. Ce sont les <strong>règles</strong>. C'est naturel. Au début, elles sont souvent irrégulières. On utilise par exemple une serviette hygiénique ou une culotte menstruelle. En cas de forte douleur, il faut en parler à un adulte.</p>
      <h4>Le lien entre puberté et reproduction</h4>
      <p>Avant la puberté, le corps ne peut pas se reproduire. Après, les ovaires libèrent des <strong>ovules</strong> et les testicules produisent des <strong>spermatozoïdes</strong>. Si un spermatozoïde rencontre un ovule dans le corps de la femme, il peut y avoir <strong>fécondation</strong>. Le futur bébé se développe ensuite dans l'utérus pendant environ <strong>9 mois</strong>.</p>
      <h4>Respect et intimité</h4>
      <ul>
        <li>Ton corps t'appartient. Personne n'a le droit de toucher tes parties intimes ou de te forcer à toucher celles d'un autre. Un soin médical se fait avec une explication et dans le respect.</li>
        <li>On ne se moque pas du corps d'une personne.</li>
        <li>Tu peux dire non et demander de l'aide à un adulte de confiance.</li>
        <li>Si un enfant est en danger ou subit une violence, on peut appeler le <strong>119</strong>. L'appel est gratuit, jour et nuit. L'enfant n'est jamais coupable.</li>
      </ul>
      <p>L'hygiène est importante : se laver chaque jour, changer de sous-vêtements et de chaussettes.</p>
      <div class="regle">Il n'y a pas d'âge « normal » unique. Être en avance ou en retard sur ses amis est fréquent. Comparer son corps à des images retouchées n'aide pas.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Citer les changements de la puberté.</li><li>Nommer les organes reproducteurs avec les bons mots.</li><li>Expliquer le lien entre puberté et reproduction.</li></ul>`},
    {id: "nutrition", title: "Alimentation, digestion et santé", content: `
      <h4>Pourquoi mangeons-nous ?</h4>
      <p>Les aliments apportent de la <strong>matière</strong> pour grandir et réparer le corps. Ils apportent aussi de l'<strong>énergie</strong> pour bouger, garder une température stable et faire fonctionner les organes.</p>
      <div class="exemple">À la naissance, un bébé a une masse de 3,5 kg. À un an, elle est de 9,5 kg. Il a donc gagné 9,5 - 3,5 = <strong>6 kg</strong>. Cette matière vient de sa nourriture : le lait, puis d'autres aliments. Tous les êtres vivants ont besoin de matière pour grandir.</div>
      <h4>Des besoins qui changent</h4>
      <p>Les besoins dépendent de l'âge, de la croissance, de la taille et de l'activité physique. Un adolescent qui grandit et fait du sport a généralement besoin de plus d'énergie qu'un adulte peu actif.</p>
      <div class="exemple">Lire un tableau : un même enfant dépense environ 80 kilocalories en une heure assis et 400 en une heure de course. L'activité augmente donc ses besoins. (Nombres simplifiés pour l'exercice.)</div>
      <h4>Les groupes d'aliments</h4>
      <table><tr><th>Groupe</th><th>Intérêt principal</th><th>Repère</th></tr>
        <tr><td>Fruits et légumes</td><td>Vitamines, fibres, eau</td><td>Au moins 5 portions par jour</td></tr>
        <tr><td>Pain, céréales, pommes de terre, légumes secs</td><td>Énergie, fibres</td><td>Chaque jour, souvent complets</td></tr>
        <tr><td>Produits laitiers</td><td>Calcium pour les os</td><td>Chaque jour</td></tr>
        <tr><td>Viande, poisson, œufs</td><td>Protéines pour construire le corps</td><td>En quantité modérée</td></tr>
        <tr><td>Matières grasses</td><td>Énergie, certaines graisses utiles</td><td>Un peu</td></tr>
        <tr><td>Produits très sucrés ou salés</td><td>Plaisir, mais peu nécessaires</td><td>De temps en temps</td></tr>
        <tr><td><strong>Eau</strong></td><td>Indispensable</td><td>À volonté</td></tr>
      </table>
      <p>Les légumes secs, comme les lentilles, apportent aussi des protéines. Aucun aliment ne contient tout : il faut varier.</p>
      <h4>Le trajet des aliments</h4>
      <p><strong>bouche</strong> → <strong>œsophage</strong> → <strong>estomac</strong> → <strong>intestin grêle</strong> → <strong>gros intestin</strong> → anus</p>
      <ul>
        <li>Dans la bouche, les <strong>dents</strong> coupent (incisives), déchirent (canines) et écrasent (molaires). La salive commence la transformation.</li>
        <li>L'estomac mélange les aliments avec des sucs digestifs. On obtient une bouillie.</li>
        <li>Dans l'intestin grêle, la digestion se termine. Les <strong>nutriments</strong>, de très petites substances utiles, passent dans le sang.</li>
        <li>Dans le gros intestin, une partie de l'eau est récupérée. Ce qui n'est pas digéré forme les excréments.</li>
      </ul>
      <p>Le foie et le pancréas aident la digestion, mais les aliments ne passent pas dedans.</p>
      <h4>Le sang approvisionne les organes</h4>
      <p>Le <strong>cœur</strong> est un muscle qui pousse le sang dans des vaisseaux. Le sang transporte les nutriments venus de l'intestin et l'<strong>oxygène</strong> venu des poumons. Il les apporte aux muscles, au cerveau et aux autres organes. Il emporte aussi des déchets. Pendant un effort, le cœur bat plus vite et on respire plus vite, car les muscles ont besoin de plus d'oxygène et de nutriments.</p>
      <h4>Prendre soin de sa santé</h4>
      <ul>
        <li>Se laver les mains avant de manger et après être allé aux toilettes.</li>
        <li>Se brosser les dents <strong>deux fois par jour</strong> pendant deux minutes.</li>
        <li>Laver les fruits, respecter les dates de consommation et garder les produits frais au réfrigérateur.</li>
        <li>Bouger chaque jour, dormir assez et limiter le temps devant les écrans.</li>
      </ul>
      <div class="regle">Ne confonds pas <strong>aliment</strong> et <strong>nutriment</strong>. Le pain est un aliment. Après la digestion, il donne des nutriments assez petits pour passer dans le sang.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Expliquer pourquoi les besoins varient.</li><li>Placer les organes digestifs dans l'ordre.</li><li>Expliquer le rôle du sang.</li><li>Citer trois règles d'hygiène.</li></ul>`},
    {id: "production-aliments", title: "La production des aliments", content: `
      <h4>D'où viennent nos aliments ?</h4>
      <p>Presque tous nos aliments viennent d'<strong>êtres vivants</strong>. L'agriculture fournit des végétaux. L'élevage et la pêche fournissent des produits d'origine animale. Le sel et l'eau ne viennent pas d'êtres vivants.</p>
      <table><tr><th>Aliment</th><th>Origine</th><th>Étapes de production</th></tr>
        <tr><td>Farine</td><td>Blé (végétal)</td><td>Cultiver, récolter, moudre les grains</td></tr>
        <tr><td>Huile de tournesol</td><td>Graines (végétal)</td><td>Récolter, presser, filtrer</td></tr>
        <tr><td>Sucre</td><td>Betterave ou canne à sucre (végétal)</td><td>Extraire le jus sucré, le nettoyer, faire évaporer l'eau</td></tr>
        <tr><td>Fromage</td><td>Lait (animal)</td><td>Faire cailler le lait, égoutter, souvent laisser mûrir</td></tr>
        <tr><td>Compote</td><td>Pommes (végétal)</td><td>Éplucher, cuire, écraser</td></tr>
      </table>
      <p>Une <strong>transformation alimentaire</strong> change une matière de départ, appelée matière première, en un aliment différent.</p>
      <h4>Des aides minuscules</h4>
      <p>Certaines transformations se font grâce à des <strong>micro-organismes</strong>, des êtres vivants trop petits pour être vus à l'œil nu. Certains sont utiles, d'autres peuvent rendre malade.</p>
      <h4>Le pain et les levures</h4>
      <p>blé → farine → pâte → pain</p>
      <p>1. Je mélange farine, eau, sel et <strong>levure de boulanger</strong>. 2. Je pétris. 3. Je laisse reposer au tiède : la pâte lève. 4. Un adulte la fait cuire.</p>
      <p>La levure est un champignon minuscule, donc un être vivant. Elle se nourrit dans la pâte et produit un gaz. Les bulles de gaz font gonfler la pâte.</p>
      <div class="exemple"><strong>Expérience.</strong> Je prépare deux boules de pâte identiques, l'une avec de la levure de boulanger, l'autre sans. Je les laisse une heure dans un endroit tiède. Seule la pâte avec levure a bien gonflé : ce sont donc les levures qui la font lever.</div>
      <h4>Le yaourt et les ferments lactiques</h4>
      <p>1. On chauffe le lait, puis on le laisse tiédir. 2. On ajoute des <strong>ferments lactiques</strong>, des bactéries utiles. Un yaourt nature du commerce en contient. 3. On garde le mélange au chaud pendant plusieurs heures, sans le bouger. 4. On place les pots au réfrigérateur.</p>
      <p>Les bactéries transforment une partie du sucre du lait en acide. Le lait devient plus épais et un peu acide : c'est du yaourt.</p>
      <div class="regle">L'origine de la transformation est <strong>biologique</strong>, c'est-à-dire due à des êtres vivants : la <strong>levure</strong> pour le pain, les <strong>ferments lactiques</strong> pour le yaourt.</div>
      <h4>Des métiers</h4>
      <p>L'agriculteur ou l'agricultrice cultive ou élève. Le meunier fabrique la farine. La boulangère prépare et cuit le pain. Le fromager transforme le lait. Pour enquêter, je prépare mes questions : d'où vient la matière première ? Quelles sont les étapes ? Comment garde-t-on tout propre ?</p>
      <h4>Cuisiner proprement</h4>
      <p>Je me lave les mains, j'utilise des ustensiles propres et je garde les produits frais au froid. Je ne goûte pas sans l'accord de l'adulte.</p>
      <div class="regle">Le piège : tous les microbes ne sont pas mauvais. Sans levures ni bactéries utiles, pas de pain levé ni de yaourt.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Dire si un aliment a une origine végétale ou animale.</li><li>Mettre dans l'ordre les étapes de fabrication d'un aliment.</li><li>Expliquer le rôle des levures et des ferments lactiques.</li></ul>`},
    {id: "ombres", title: "La lumière et les ombres", content: `
      <h4>D'où vient la lumière ?</h4>
      <p>Une <strong>source de lumière</strong> produit sa propre lumière : le Soleil, une flamme, une lampe allumée, une étoile. D'autres objets sont visibles parce qu'ils renvoient la lumière reçue : un livre, un mur, la Lune.</p>
      <p>Pour voir un objet, il faut que de la lumière venant de cet objet entre dans l'œil. Dans le noir complet, on ne voit donc rien.</p>
      <h4>Trois sortes d'objets</h4>
      <table><tr><th>Objet</th><th>La lumière…</th><th>Voit-on à travers ?</th><th>Exemple</th></tr>
        <tr><td><strong>Transparent</strong></td><td>passe très bien</td><td>Oui, nettement</td><td>Vitre propre, eau claire</td></tr>
        <tr><td><strong>Translucide</strong></td><td>passe en partie</td><td>On ne distingue pas bien les détails</td><td>Papier calque, verre dépoli</td></tr>
        <tr><td><strong>Opaque</strong></td><td>ne passe pas</td><td>Non</td><td>Carton, mur, corps humain</td></tr>
      </table>
      <p>Pour tester, je place l'objet entre une lampe et un écran blanc. J'observe la lumière qui arrive sur l'écran.</p>
      <h4>Comment se forme une ombre ?</h4>
      <p>Il faut trois éléments : une <strong>source</strong>, un <strong>objet opaque</strong> et une surface, appelée <strong>écran</strong>. La lumière se déplace en ligne droite. L'objet l'arrête. Derrière lui se forme une zone qui reçoit moins de lumière.</p>
      <ul>
        <li>L'<strong>ombre propre</strong> est la partie de l'objet qui n'est pas éclairée par la source.</li>
        <li>L'<strong>ombre portée</strong> est l'ombre qui se forme sur le sol, le mur ou l'écran.</li>
      </ul>
      <div class="exemple">J'éclaire une balle depuis la gauche. Le côté droit de la balle est dans l'ombre propre. Son ombre portée apparaît sur un écran placé à droite.</div>
      <h4>La place et la taille de l'ombre</h4>
      <ul>
        <li>L'ombre portée est toujours du côté <strong>opposé</strong> à la source.</li>
        <li>Si la lampe se rapproche de l'objet, l'ombre sur l'écran <strong>grandit</strong>.</li>
        <li>Si l'objet se rapproche de l'écran, l'ombre devient plus <strong>petite</strong> et plus nette.</li>
        <li>Si l'objet tourne, la forme de l'ombre peut changer. L'ombre d'un cylindre peut ressembler à un rectangle ou à un disque.</li>
      </ul>
      <h4>Les ombres au soleil</h4>
      <p>Le Soleil semble se déplacer dans le ciel parce que la Terre tourne sur elle-même. En France métropolitaine :</p>
      <table><tr><th>Moment</th><th>Position du Soleil</th><th>Ombre d'un bâton</th></tr>
        <tr><td>Matin</td><td>Vers l'est, bas</td><td>Longue, vers l'ouest</td></tr>
        <tr><td>Milieu de la journée solaire</td><td>Vers le sud, au plus haut</td><td>La plus courte, vers le nord</td></tr>
        <tr><td>Soir</td><td>Vers l'ouest, bas</td><td>Longue, vers l'est</td></tr>
      </table>
      <p>Le <strong>cadran solaire</strong> utilise cette ombre pour indiquer l'heure solaire.</p>
      <h4>Résoudre un problème d'ombre</h4>
      <p>1. Je place la source sur mon schéma. 2. Je trace à la règle deux droites qui partent de la source et touchent les bords de l'objet. 3. Je les prolonge jusqu'à l'écran. 4. Entre ces droites, derrière l'objet, je colorie l'ombre.</p>
      <div class="regle">Ne regarde jamais le Soleil directement, même avec des lunettes de soleil : il peut abîmer gravement tes yeux. Une ombre n'est pas un reflet : elle ne montre pas les détails du visage.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Classer des objets : transparents, translucides, opaques.</li><li>Distinguer ombre propre et ombre portée.</li><li>Prévoir la position et la taille d'une ombre.</li></ul>`},
    {id: "systeme-solaire", title: "La Terre, la Lune et le système solaire", content: `
      <h4>Notre place dans l'espace</h4>
      <p>Le <strong>système solaire</strong> est formé du Soleil et des objets qui tournent autour de lui. Le <strong>Soleil</strong> est une <strong>étoile</strong> : il produit sa lumière. Les <strong>planètes</strong> renvoient la lumière du Soleil.</p>
      <p>Il y a <strong>huit planètes</strong>. De la plus proche à la plus éloignée du Soleil :</p>
      <p><strong>Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune.</strong></p>
      <table><tr><th>Groupe</th><th>Planètes</th><th>Caractéristique</th></tr>
        <tr><td>Rocheuses</td><td>Mercure, Vénus, Terre, Mars</td><td>Plus petites, avec une surface solide</td></tr>
        <tr><td>Géantes</td><td>Jupiter, Saturne, Uranus, Neptune</td><td>Très grandes, sans surface solide comme celle de la Terre</td></tr>
      </table>
      <p>La Terre est la <strong>troisième</strong> planète. Jupiter est la plus grande. Pluton est une planète naine. La Terre est à environ 150 millions de kilomètres du Soleil.</p>
      <h4>Les mouvements de la Terre</h4>
      <ul>
        <li>Elle tourne sur elle-même en environ <strong>24 heures</strong> : c'est la <strong>rotation</strong>. Un côté est éclairé, c'est le jour. L'autre est dans l'ombre, c'est la nuit.</li>
        <li>Elle tourne autour du Soleil en environ <strong>365 jours et un quart</strong> : c'est la <strong>révolution</strong>.</li>
      </ul>
      <p>Tu étudieras plus en détail ces mouvements et les saisons en sixième.</p>
      <h4>La Lune</h4>
      <p>La <strong>Lune</strong> est le <strong>satellite naturel</strong> de la Terre : elle tourne autour d'elle. Elle ne produit pas de lumière. Nous voyons la partie éclairée par le Soleil.</p>
      <p>La moitié de la Lune est toujours éclairée, sauf pendant une éclipse de Lune. Mais, depuis la Terre, nous ne voyons pas toujours toute cette moitié. L'aspect de la Lune change : ce sont les <strong>phases</strong>.</p>
      <h4>Les phases dans l'ordre</h4>
      <table><tr><th>Phase</th><th>Ce que l'on voit en France métropolitaine</th></tr>
        <tr><td>Nouvelle lune</td><td>La face tournée vers nous est dans l'ombre : on ne la voit pas.</td></tr>
        <tr><td>Premier croissant</td><td>Un croissant éclairé à droite</td></tr>
        <tr><td><strong>Premier quartier</strong></td><td>La moitié droite est éclairée.</td></tr>
        <tr><td>Lune gibbeuse croissante</td><td>Plus de la moitié est éclairée.</td></tr>
        <tr><td><strong>Pleine lune</strong></td><td>Le disque entier est éclairé.</td></tr>
        <tr><td>Lune gibbeuse décroissante</td><td>La partie éclairée diminue.</td></tr>
        <tr><td><strong>Dernier quartier</strong></td><td>La moitié gauche est éclairée.</td></tr>
        <tr><td>Dernier croissant</td><td>Un croissant éclairé à gauche</td></tr>
      </table>
      <p>Il faut environ <strong>29 jours et demi</strong> pour retrouver la même phase.</p>
      <div class="exemple">Astuce dans l'hémisphère Nord : trace une barre le long du bord plat de la demi-lune et prolonge-la. Si la partie éclairée est à droite de la barre, tu formes un « p » : c'est le <strong>p</strong>remier quartier. Si elle est à gauche de la barre, tu formes un « d » : c'est le <strong>d</strong>ernier quartier.</div>
      <h4>Observer la Lune</h4>
      <p>Pendant un mois, note la date et l'heure, puis dessine la forme éclairée. Compare ensuite avec un calendrier lunaire. Pour modéliser, une lampe représente le Soleil, une balle la Lune et ta tête la Terre. Tourne sur toi-même avec la balle un peu au-dessus de ta tête.</p>
      <div class="regle">Le piège : les phases de la Lune ne sont pas causées par l'ombre de la Terre. L'ombre de la Terre sur la Lune provoque une éclipse de Lune, un événement plus rare.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Nommer les huit planètes dans l'ordre et placer la Terre.</li><li>Distinguer étoile, planète et satellite.</li><li>Nommer et dessiner les principales phases de la Lune.</li></ul>`},
    {id: "meteo-climat", title: "La météo et le climat", content: `
      <h4>Deux notions différentes</h4>
      <table><tr><th>Météorologie</th><th>Climat</th></tr>
        <tr><td>Étudie et prévoit le <strong>temps qu'il fait</strong></td><td>Décrit les conditions <strong>habituelles</strong> d'une région</td></tr>
        <tr><td>Dans un lieu, à un moment ou pour quelques jours</td><td>Sur une longue période, en général 30 ans</td></tr>
        <tr><td>« Demain matin, il pleuvra à Brest. »</td><td>« Les étés sont chauds et secs près de la Méditerranée. »</td></tr>
      </table>
      <p>Une journée froide ne suffit pas pour décrire un climat. De même, une seule journée chaude ne prouve pas un changement de climat. Il faut beaucoup de mesures, sur de nombreuses années.</p>
      <h4>Mesurer le temps qu'il fait</h4>
      <table><tr><th>Grandeur</th><th>Instrument</th><th>Unité</th></tr>
        <tr><td>Température de l'air</td><td><strong>Thermomètre</strong></td><td>degré Celsius (°C)</td></tr>
        <tr><td>Quantité de pluie</td><td><strong>Pluviomètre</strong></td><td>millimètre (mm)</td></tr>
        <tr><td>Vitesse du vent</td><td><strong>Anémomètre</strong></td><td>kilomètre par heure (km/h)</td></tr>
        <tr><td>Direction du vent</td><td>Girouette</td><td>Point cardinal</td></tr>
        <tr><td>Pression de l'air</td><td>Baromètre</td><td>hectopascal (hPa)</td></tr>
      </table>
      <p>Un vent du nord <strong>vient</strong> du nord. 1 mm de pluie correspond à 1 litre d'eau sur 1 mètre carré. Des capteurs électroniques, des satellites et des radars font aussi des mesures.</p>
      <h4>Faire de bonnes mesures</h4>
      <ul>
        <li>Placer le thermomètre à l'ombre, dans un endroit aéré, loin d'un mur chaud.</li>
        <li>Placer le pluviomètre dans un endroit dégagé, loin d'un toit ou d'un arbre.</li>
        <li>Mesurer chaque jour à la même heure.</li>
        <li>Noter la date, l'heure, la valeur et l'unité.</li>
      </ul>
      <h4>Exploiter un tableau</h4>
      <div class="exemple"><table><tr><th>Jour</th><th>Température à 10 h</th><th>Pluie</th></tr>
        <tr><td>Lundi</td><td>12 °C</td><td>0 mm</td></tr>
        <tr><td>Mardi</td><td>10 °C</td><td>6 mm</td></tr>
        <tr><td>Mercredi</td><td>9 °C</td><td>11 mm</td></tr>
        <tr><td>Jeudi</td><td>13 °C</td><td>0 mm</td></tr>
        <tr><td>Vendredi</td><td>16 °C</td><td>1 mm</td></tr>
      </table>
      Jour le plus chaud : vendredi. Pluie totale : 0 + 6 + 11 + 0 + 1 = 18 mm. Température moyenne : (12 + 10 + 9 + 13 + 16) ÷ 5 = 60 ÷ 5 = 12 °C.</div>
      <p>On peut représenter les températures par une courbe et la pluie par des barres. N'oublie pas le titre, le nom des axes et les unités.</p>
      <h4>Quelques climats de France</h4>
      <ul>
        <li><strong>Océanique</strong>, à l'ouest : hivers doux, étés frais, pluie fréquente.</li>
        <li><strong>Méditerranéen</strong>, au sud-est : hivers doux, étés chauds et secs.</li>
        <li><strong>Plus continental</strong>, à l'est : hivers froids, étés chauds.</li>
        <li><strong>De montagne</strong> : il fait plus froid en altitude, et la neige est fréquente en hiver.</li>
        <li><strong>Tropical</strong>, par exemple aux Antilles et à La Réunion : il fait chaud toute l'année, avec une saison plus humide.</li>
      </ul>
      <p>Les scientifiques observent un réchauffement du climat mondial causé par les activités humaines. Tu étudieras ses causes en détail en sixième.</p>
      <div class="regle">Pour ne pas te tromper : la météo t'aide à choisir ton manteau demain. Le climat aide à savoir quels vêtements on porte d'habitude dans une région.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Dire si une phrase parle de météo ou de climat.</li><li>Associer un instrument à ce qu'il mesure.</li><li>Relever, calculer et représenter des mesures.</li></ul>`},
    {id: "terre-active", title: "La Terre active, ses ressources et ses risques", content: `
      <h4>Une planète qui bouge</h4>
      <p>La Terre change sans cesse. Certains phénomènes viennent de l'intérieur de la planète : c'est l'<strong>activité interne</strong>. D'autres ont lieu dans l'air, dans l'eau et à la surface : c'est l'<strong>activité externe</strong>.</p>
      <table><tr><th>Activité interne</th><th>Activité externe</th></tr>
        <tr><td>Séismes, volcans, sources chaudes</td><td>Vents, cyclones, courants marins, pluie, érosion</td></tr>
      </table>
      <h4>Les volcans</h4>
      <p>Un <strong>volcan</strong> se forme quand du <strong>magma</strong>, une roche fondue mélangée à des gaz, remonte vers la surface. Arrivé dehors et débarrassé d'une partie de ses gaz, il s'appelle <strong>lave</strong>.</p>
      <ul>
        <li>Certaines éruptions ont surtout des coulées de lave, comme souvent au Piton de la Fournaise, à La Réunion.</li>
        <li>D'autres sont explosives : elles projettent des cendres, des gaz et des roches. La montagne Pelée, en Martinique, a détruit Saint-Pierre en 1902.</li>
      </ul>
      <h4>Les séismes</h4>
      <p>Un <strong>séisme</strong>, ou tremblement de terre, est une secousse du sol. Il se produit quand des roches cassent ou glissent brusquement en profondeur. Un <strong>sismographe</strong> enregistre les vibrations. Un séisme sous la mer peut provoquer un <strong>tsunami</strong>, une série de grandes vagues.</p>
      <h4>L'activité externe</h4>
      <p>Le <strong>vent</strong> est de l'air qui se déplace. Les <strong>courants marins</strong> déplacent l'eau des océans. L'<strong>érosion</strong> use les roches : l'eau, le gel et le vent arrachent et transportent des morceaux. Une falaise peut ainsi reculer.</p>
      <h4>Aléa et risque</h4>
      <p>Un phénomène naturel dangereux est un <strong>aléa</strong>. Il y a un <strong>risque</strong> quand il peut toucher des personnes, des maisons ou des routes. Un fort séisme dans un désert sans habitants présente moins de risque qu'un séisme près d'une ville.</p>
      <h4>Un exemple de prévention : les séismes</h4>
      <p>On ne sait pas prévoir la date exacte d'un séisme. On peut limiter ses conséquences :</p>
      <ul>
        <li><strong>Avant</strong> : connaître les zones à risque, construire des bâtiments <strong>parasismiques</strong>, fixer les meubles, s'entraîner.</li>
        <li><strong>Pendant</strong> : se mettre sous une table solide ou contre un mur porteur, loin des fenêtres, et protéger sa tête. Dehors, s'éloigner des bâtiments.</li>
        <li><strong>Après</strong> : sortir calmement quand les secousses s'arrêtent, ne pas prendre l'ascenseur, écouter les secours et s'attendre à des répliques.</li>
      </ul>
      <p>En France, les Antilles sont dans la zone où le risque sismique est le plus fort. Il existe aussi dans les Alpes et les Pyrénées. À l'école, des exercices préparent les élèves.</p>
      <p>Pour une tempête, par exemple, Météo-France utilise des cartes de <strong>vigilance</strong> : vert, jaune, orange, rouge. Le rouge demande une prudence absolue. Aux Antilles et à La Réunion, une couleur s'ajoute pour les cyclones les plus dangereux : le violet. Chacun doit alors rester à l'abri.</p>
      <p>Chaque école a un plan pour se protéger des dangers majeurs : le <strong>PPMS</strong>, plan particulier de mise en sûreté. C'est pour cela que tu fais des exercices.</p>
      <h4>Des dangers, mais aussi des avantages</h4>
      <p>Pourquoi vivre près d'un volcan ? Les sols volcaniques sont souvent fertiles, la chaleur du sous-sol peut servir et les paysages attirent des visiteurs. Il faut donc comparer les <strong>bénéfices</strong> et les <strong>risques</strong>, et bien se préparer.</p>
      <h4>Les ressources du sous-sol</h4>
      <p>Une <strong>ressource naturelle</strong> est une richesse de la nature utilisée par les humains.</p>
      <table><tr><th>Ressource</th><th>Utilisation</th></tr>
        <tr><td>Argile</td><td>Briques, tuiles, poterie</td></tr>
        <tr><td>Calcaire</td><td>Pierres de construction, ciment</td></tr>
        <tr><td>Sable</td><td>Béton, verre</td></tr>
        <tr><td>Granite</td><td>Pavés, bâtiments</td></tr>
        <tr><td>Chaleur du sous-sol, la <strong>géothermie</strong></td><td>Chauffage, électricité dans certaines régions volcaniques</td></tr>
      </table>
      <p>Extraire ces matériaux peut abîmer des paysages et des milieux. Il faut donc éviter le gaspillage.</p>
      <div class="regle">Le piège : un volcan n'est pas une montagne qui brûle. La « fumée » est surtout un mélange de gaz et de cendres, et la lave est de la roche fondue.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Classer un phénomène : interne ou externe.</li><li>Expliquer un risque naturel et donner des mesures de prévention.</li><li>Associer une ressource à son utilisation.</li></ul>`},
    {id: "ecosystemes", title: "Les écosystèmes et les chaînes alimentaires", content: `
      <h4>Qu'est-ce qu'un écosystème ?</h4>
      <p>Un <strong>écosystème</strong> est formé d'un <strong>milieu de vie</strong>, des <strong>êtres vivants</strong> qui l'occupent et de toutes leurs <strong>relations</strong>. Une mare, une forêt, une haie ou une dune sont des écosystèmes.</p>
      <div class="exemple"><strong>La mare</strong><br>Milieu : eau, vase, lumière, température.<br>Êtres vivants : algues, nénuphars, têtards, libellules, grenouilles, hérons, bactéries.<br>Relations : le héron mange la grenouille ; la grenouille pond dans l'eau.</div>
      <h4>Le milieu influence la répartition</h4>
      <p>Les conditions non vivantes du milieu s'appellent les <strong>facteurs abiotiques</strong> : la lumière, la température, l'humidité, le vent et le type de sol. Elles expliquent en partie où vivent les espèces.</p>
      <table><tr><th>Mesure</th><th>Pied d'un mur au soleil</th><th>Sous une haie</th></tr>
        <tr><td>Température</td><td>27 °C</td><td>19 °C</td></tr>
        <tr><td>Sol</td><td>Sec</td><td>Humide</td></tr>
        <tr><td>Cloportes trouvés</td><td>1</td><td>14</td></tr>
      </table>
      <p>Dans cet exemple, les cloportes sont plus nombreux là où il fait frais et humide. Pour savoir quelle condition compte le plus, on fait une expérience en changeant un seul facteur.</p>
      <h4>Les relations entre espèces</h4>
      <ul>
        <li><strong>Prédation</strong> : un animal, le prédateur, mange une proie. Le renard mange un campagnol.</li>
        <li><strong>Coopération</strong> : deux espèces s'apportent un avantage. L'abeille prend du nectar et transporte du pollen.</li>
        <li><strong>Parasitisme</strong> : une espèce vit aux dépens d'une autre. La tique se nourrit du sang d'un animal.</li>
        <li><strong>Compétition</strong> : des êtres vivants ont besoin de la même chose. Deux arbres proches cherchent la lumière.</li>
      </ul>
      <h4>La chaîne alimentaire</h4>
      <p>La flèche veut dire « <strong>est mangé par</strong> » :</p>
      <p><strong>feuille de chêne → chenille → mésange → épervier</strong></p>
      <ul>
        <li>Le végétal vert est le <strong>producteur</strong>. Il a une place à part : il ne mange pas d'autres êtres vivants. Il a besoin de lumière et d'eau, notamment, pour fabriquer sa matière. Il est à la <strong>base</strong> des chaînes.</li>
        <li>Les animaux sont des <strong>consommateurs</strong>. Ils fabriquent leur matière à partir de leur nourriture, qui vient d'autres êtres vivants. Une chenille qui mange des feuilles grossit ; sans feuilles, elle ne grandit plus.</li>
      </ul>
      <p>Un animal mange souvent plusieurs espèces. Plusieurs chaînes reliées forment un <strong>réseau alimentaire</strong>.</p>
      <div class="exemple"><strong>Un réseau autour d'un chêne</strong><br>feuille de chêne → chenille → mésange → épervier<br>gland → mulot → chouette<br>gland → geai → épervier<br>L'épervier appartient à deux chaînes : elles sont reliées. Toutes commencent par un végétal.</div>
      <h4>De quoi une plante verte a-t-elle besoin ?</h4>
      <table><tr><th>Pot</th><th>Lumière</th><th>Eau</th><th>Résultat après deux semaines</th></tr>
        <tr><td>A (témoin)</td><td>oui</td><td>oui</td><td>Plante verte qui grandit</td></tr>
        <tr><td>B</td><td>non</td><td>oui</td><td>Plante pâle et fragile</td></tr>
        <tr><td>C</td><td>oui</td><td>non</td><td>Plante fanée</td></tr>
      </table>
      <p>On compare toujours au <strong>témoin</strong>. A et B montrent le rôle de la lumière. A et C montrent le rôle de l'eau.</p>
      <h4>Et si une espèce disparaît ?</h4>
      <p>Dans notre exemple, s'il y a beaucoup moins de mésanges, les chenilles peuvent devenir plus nombreuses et manger davantage de feuilles. L'épervier perd une partie de sa nourriture. Mais un vrai réseau est plus compliqué : l'épervier mange aussi d'autres oiseaux.</p>
      <div class="regle">Attention au sens des flèches : on écrit herbe → lapin → renard. La flèche va de celui qui est mangé vers celui qui mange. Une chaîne commence en général par un végétal.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Décrire un écosystème.</li><li>Relier la présence d'une espèce aux conditions du milieu.</li><li>Écrire des chaînes alimentaires et les relier en réseau.</li><li>Interpréter une expérience sur les besoins des végétaux.</li></ul>`},
    {id: "actions-humaines", title: "Les actions humaines et l'environnement", content: `
      <h4>Un milieu qui change</h4>
      <p>Un écosystème n'est jamais figé. Après une petite perturbation, il peut souvent se rétablir : c'est la <strong>résilience</strong>. Mais il y a des limites. Si un milieu est trop abîmé ou l'est trop souvent, il ne redevient pas comme avant.</p>
      <h4>Les actions humaines</h4>
      <table><tr><th>Conséquences négatives</th><th>Conséquences positives</th></tr>
        <tr><td>Détruire une haie : moins d'abris et de nourriture</td><td>Planter une haie d'espèces locales</td></tr>
        <tr><td>Jeter des déchets : animaux blessés, eau polluée</td><td>Nettoyer et trier, et surtout éviter de jeter</td></tr>
        <tr><td>Utiliser certains pesticides : insectes utiles touchés</td><td>Réduire les produits, favoriser les prédateurs naturels</td></tr>
        <tr><td>Goudronner un sol : l'eau ne s'infiltre plus</td><td>Recréer un sol perméable et un jardin</td></tr>
        <tr><td>Introduire une espèce envahissante</td><td>Surveiller et ne pas relâcher d'animaux exotiques</td></tr>
        <tr><td>Trop pêcher ou trop chasser</td><td>Créer des réserves, fixer des règles</td></tr>
      </table>
      <p>Une même action peut avoir plusieurs effets. Un barrage produit de l'électricité, mais il peut gêner la circulation des poissons. On peut alors construire une <strong>passe à poissons</strong>.</p>
      <h4>La biodiversité</h4>
      <p>La <strong>biodiversité</strong> est la variété des êtres vivants et des milieux. Un milieu riche en espèces offre de nombreux liens. Nous en avons besoin : les plantes nous nourrissent, des insectes pollinisent les cultures et les forêts protègent les sols.</p>
      <h4>Enquêter près de l'école</h4>
      <p>1. Je choisis deux petites zones de même taille, comme une pelouse rase et une bande d'herbes hautes. 2. Je compte les espèces pendant la même durée. 3. Je note la date et la météo. 4. Je compare. 5. Je propose une action.</p>
      <div class="exemple">Dans 1 m² de pelouse rase, je compte 4 espèces. Dans 1 m² d'herbes hautes, j'en compte 11. La différence est 11 - 4 = 7 espèces. Pour être plus sûr, je recommence à plusieurs endroits.</div>
      <h4>Le développement durable</h4>
      <div class="regle">Le <strong>développement durable</strong> cherche à répondre à nos besoins sans empêcher ceux qui vivront plus tard de répondre aux leurs.</div>
      <table><tr><th>Thème</th><th>Exemple d'action</th></tr>
        <tr><td>Alimentation responsable</td><td>Manger des produits locaux et de saison, éviter le gaspillage à la cantine</td></tr>
        <tr><td>Eau</td><td>Réparer une fuite, récupérer l'eau de pluie pour arroser</td></tr>
        <tr><td>Énergie</td><td>Éteindre les lumières, aller à l'école à pied ou à vélo</td></tr>
        <tr><td>Déchets</td><td>Réduire, réutiliser, puis recycler</td></tr>
        <tr><td>Bio-inspiration</td><td>Imiter la nature pour inventer : la bande qui s'accroche et se décroche imite les crochets du fruit de la bardane</td></tr>
      </table>
      <h4>Agir avec la classe</h4>
      <ul>
        <li>Laisser un coin d'herbes hautes et planter des fleurs locales.</li>
        <li>Installer un abri à insectes bien conçu ou un nichoir.</li>
        <li>Fabriquer un compost.</li>
        <li>Demander à la commune de protéger un vieil arbre.</li>
        <li>Observer sans arracher ni déranger.</li>
      </ul>
      <p>On mesure avant et après l'action. Ainsi, on sait si elle est vraiment utile.</p>
      <div class="regle">Le piège : l'être humain n'est pas « en dehors » de la nature. Il fait partie des écosystèmes et il en dépend. Ses actions peuvent abîmer un milieu, mais aussi le protéger ou le restaurer.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Donner une action humaine positive et une négative avec leurs effets.</li><li>Proposer un projet et mesurer son résultat.</li></ul>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["demarche-scientifique","materiaux","etats-eau","masse-volume","melanges"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["nutrition","production-aliments","ombres","systeme-solaire","meteo-climat"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["mouvement","energie","circuits","terre-active"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["objets-techniques","evolution-objets","conception","signaux-programmation","organisation-classification"]},
    {"id":"p5","label":"Période 5","dates":"Mai–Juin","themeIds":["fossiles-temps","cycles-vie","puberte","ecosystemes","actions-humaines"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["demarche-scientifique","materiaux","etats-eau","masse-volume","melanges","mouvement","energie","circuits","objets-techniques","evolution-objets","conception","signaux-programmation","organisation-classification","fossiles-temps","cycles-vie","puberte","nutrition","production-aliments","ombres","systeme-solaire","meteo-climat","terre-active","ecosystemes","actions-humaines"]}
  ]
};
