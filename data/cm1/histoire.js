// Histoire CM1 (programme : arrêté du 22 avril 2026, BO n°22 du 28 mai 2026)
COURS["histoire-cm1"] = {
  label: "Histoire CM1",
  shortLabel: "Histoire",
  icon: "⚔️",
  level: "CM1",
  color: "histoire",
  cardClass: "histoire-cm1",
  themeClass: "cm1-theme",
  badgeClass: "badge-cm1",
  desc: "Moyen Âge · Rois de France · Explorations · Esclavage · 1789",
  themes: [
    {id: "reperes-moyen-age", title: "Le Moyen Âge sur la frise", content: `
      <h4>Une très longue période</h4>
      <p>Le <strong>Moyen Âge</strong> est la période de l'histoire placée entre l'Antiquité et les Temps modernes. Il dure environ mille ans.</p>
      <ul>
        <li>Il commence en <strong>476</strong> : c'est la fin de l'Empire romain d'Occident.</li>
        <li>Il se termine en <strong>1492</strong> : Christophe Colomb arrive en Amérique.</li>
      </ul>
      <div class="exemple">Combien de temps dure le Moyen Âge ? 1492 - 476 = 1 016 ans, soit un peu plus de dix siècles.</div>
      <h4>Les grandes périodes de l'histoire</h4>
      <table><tr><th>Période</th><th>Début</th><th>Fin</th></tr>
        <tr><td>Préhistoire</td><td>Premiers humains</td><td>Invention de l'écriture (entre 3500 et 3300 avant J.-C.)</td></tr>
        <tr><td>Antiquité</td><td>Invention de l'écriture</td><td>476</td></tr>
        <tr><td>Moyen Âge</td><td>476</td><td>1492</td></tr>
        <tr><td>Temps modernes</td><td>1492</td><td>1789</td></tr>
        <tr><td>Époque contemporaine</td><td>1789</td><td>Aujourd'hui</td></tr>
      </table>
      <h4>Passer de l'année au siècle</h4>
      <p>Un <strong>siècle</strong> dure 100 ans. Le I<sup>er</sup> siècle va de l'an 1 à l'an 100.</p>
      <div class="regle"><strong>Méthode.</strong> Si l'année ne se termine pas par 00, prends le nombre de centaines et ajoute 1. Si elle se termine par 00, garde le nombre de centaines.</div>
      <div class="exemple">1163 : 11 centaines, 11 + 1 = 12, donc XII<sup>e</sup> siècle.<br>1492 : 14 + 1 = 15, donc XV<sup>e</sup> siècle.<br>1200 : XII<sup>e</sup> siècle, car 1200 est la dernière année de ce siècle.</div>
      <h4>Du XI<sup>e</sup> au XIII<sup>e</sup> siècle</h4>
      <p>En CM1, tu étudies surtout les années <strong>1001 à 1300</strong>. Pendant ces trois siècles, la population augmente beaucoup en Europe de l'Ouest. Les paysans défrichent des forêts pour gagner des champs. Les villes grandissent. On construit des châteaux, des abbayes et des cathédrales.</p>
      <h4>Comment connaît-on cette époque ?</h4>
      <p>Les historiens étudient des <strong>sources</strong>, c'est-à-dire des traces du passé :</p>
      <ul>
        <li>des bâtiments : châteaux, églises, remparts ;</li>
        <li>des textes écrits à la main, surtout par des religieux ;</li>
        <li>des images : les <strong>enluminures</strong>, petites peintures qui décorent les livres ;</li>
        <li>des objets retrouvés par les archéologues : outils, poteries, monnaies.</li>
      </ul>
      <p>Il faut toujours se demander <strong>qui</strong> a fabriqué la source, <strong>quand</strong> et <strong>pourquoi</strong>. Sur Internet aussi, vérifie qui a écrit la page et compare avec un livre ou le site d'un musée.</p>
      <div class="regle"><strong>Récit historique</strong> : il raconte des faits vrais, appuyés sur des sources.<br><strong>Récit de fiction</strong> : il raconte une histoire inventée, comme un roman de chevalerie ou un film.</div>
      <p>Une nouvelle fouille ou un texte retrouvé peut changer ce que l'on sait du passé.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>L'année 1250 est au XIII<sup>e</sup> siècle, pas au XII<sup>e</sup>.</li>
        <li>Au Moyen Âge, la vie a beaucoup changé : on ne vit pas de la même façon en 500 et en 1300.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Placer le Moyen Âge (476 à 1492) sur une frise.</li>
        <li>Repérer sur cette frise les XI<sup>e</sup>, XII<sup>e</sup> et XIII<sup>e</sup> siècles.</li>
        <li>Trouver le siècle d'une année.</li>
        <li>Citer plusieurs sources utiles à l'historien et dire si l'on peut leur faire confiance.</li>
        <li>Distinguer un récit historique d'un récit de fiction.</li>
      </ul>`},
    {id: "seigneurie-chateau", title: "La seigneurie et le château", content: `
      <h4>Qu'est-ce qu'une seigneurie ?</h4>
      <p>Une <strong>seigneurie</strong> est un territoire dominé par un <strong>seigneur</strong>. Le seigneur a du pouvoir sur les terres et sur les personnes qui y vivent. C'est le cadre de vie de la plupart des gens au Moyen Âge.</p>
      <h4>Les terres de la seigneurie</h4>
      <ul>
        <li><strong>La réserve</strong> : les terres que le seigneur garde pour lui. Les paysans viennent y travailler gratuitement.</li>
        <li><strong>Les tenures</strong> : les petites parcelles confiées aux paysans. Ils les cultivent pour vivre et paient des redevances en échange.</li>
        <li>Les bois, les prés, les étangs, le village, l'église, le moulin, le four et le pressoir.</li>
      </ul>
      <h4>Les pouvoirs du seigneur</h4>
      <ul>
        <li>Il <strong>protège</strong> les habitants en cas d'attaque.</li>
        <li>Il rend la <strong>justice</strong> : il juge et fait payer des amendes.</li>
        <li>Il perçoit des <strong>impôts et des redevances</strong>, en argent ou en produits.</li>
        <li>Il oblige les paysans à utiliser son moulin, son four et son pressoir, et il les fait payer. Ces droits s'appellent les <strong>banalités</strong>.</li>
      </ul>
      <p>Un seigneur peut être un chevalier, un comte, un évêque, un abbé, une abbaye ou même le roi. Des femmes dirigent parfois une seigneurie, par exemple quand leur mari est mort ou parti à la guerre.</p>
      <h4>Le château : trois fonctions</h4>
      <table><tr><th>Fonction</th><th>Ce que cela veut dire</th></tr>
        <tr><td>Protéger</td><td>Les murs abritent le seigneur, ses soldats et les villageois en cas de danger.</td></tr>
        <tr><td>Loger</td><td>C'est le lieu de vie du seigneur, de sa famille et de ses serviteurs.</td></tr>
        <tr><td>Montrer la puissance</td><td>Grand et visible de loin, il rappelle à tous qui commande.</td></tr>
      </table>
      <h4>Du bois à la pierre</h4>
      <p>Les premiers châteaux sont souvent des tours de <strong>bois</strong> bâties sur une butte de terre, la motte. À partir du XI<sup>e</sup> siècle, et surtout au XII<sup>e</sup>, on construit de plus en plus en <strong>pierre</strong>, plus solide et moins sensible au feu.</p>
      <h4>Les mots du château fort</h4>
      <ul>
        <li><strong>Donjon</strong> : la plus haute tour, dernier refuge.</li>
        <li><strong>Remparts</strong> : les murs épais qui entourent le château.</li>
        <li><strong>Chemin de ronde</strong> : passage en haut des murs pour surveiller.</li>
        <li><strong>Fossé</strong> ou douves : creux autour des murs, parfois rempli d'eau.</li>
        <li><strong>Pont-levis</strong> : pont que l'on relève pour fermer l'entrée.</li>
        <li><strong>Meurtrière</strong> : fente étroite pour tirer à l'arc en restant à l'abri.</li>
      </ul>
      <h4>La vie des seigneurs</h4>
      <p>Le seigneur gère ses terres, s'entraîne au combat, chasse et participe à des tournois. Il offre des banquets. La dame dirige la maison, les serviteurs et l'éducation des jeunes enfants. Le château est souvent froid et sombre : on se chauffe avec de grandes cheminées.</p>
      <h4>Piège fréquent</h4>
      <p>La seigneurie n'est pas le château. Le château est un bâtiment. La seigneurie est tout le territoire.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Expliquer le mot seigneurie et décrire son fonctionnement.</li>
        <li>Donner les trois fonctions d'un château.</li>
        <li>Nommer les parties d'un château fort sur une image.</li>
      </ul>`},
    {id: "paysans-moyen-age", title: "La vie des paysannes et des paysans", content: `
      <h4>La grande majorité de la population</h4>
      <p>Au Moyen Âge, environ <strong>neuf personnes sur dix</strong> vivent à la campagne. La plupart sont des <strong>paysannes</strong> et des <strong>paysans</strong>. Certains sont libres : on les appelle les vilains. D'autres sont des <strong>serfs</strong> : ils dépendent du seigneur et ne peuvent pas quitter la seigneurie sans son accord.</p>
      <h4>La maison et les repas</h4>
      <p>La maison est petite, avec des murs de bois et de terre ou de pierre, et souvent un toit de chaume (de la paille). Toute la famille vit dans une ou deux pièces. Les animaux dorment parfois sous le même toit. On mange surtout du pain, des bouillies de céréales et des soupes de légumes. La viande est plus rare.</p>
      <h4>Le calendrier des travaux</h4>
      <table><tr><th>Saison</th><th>Principaux travaux</th></tr>
        <tr><td>Hiver</td><td>Couper du bois, réparer les outils, tuer le cochon et saler sa viande, filer la laine</td></tr>
        <tr><td>Printemps</td><td>Labourer, semer les céréales de printemps, tailler la vigne, tondre les moutons</td></tr>
        <tr><td>Été</td><td>Couper le foin, puis moissonner le blé et battre le grain</td></tr>
        <tr><td>Automne</td><td>Faire les vendanges, labourer, semer le blé d'hiver</td></tr>
      </table>
      <p>Les paysannes travaillent aux champs, surtout pendant les foins et la moisson. Elles s'occupent aussi du potager, des volailles, du lait, du feu, des repas, du fil et des vêtements. Les enfants aident très jeunes : ils gardent les bêtes ou ramassent du bois.</p>
      <h4>Les obligations des paysans</h4>
      <table><tr><th>Obligation</th><th>Envers qui ?</th><th>De quoi s'agit-il ?</th></tr>
        <tr><td><strong>Corvée</strong></td><td>Le seigneur</td><td>Travail gratuit : labourer la réserve, réparer un chemin</td></tr>
        <tr><td><strong>Cens</strong></td><td>Le seigneur</td><td>Somme d'argent payée pour la terre</td></tr>
        <tr><td><strong>Champart</strong></td><td>Le seigneur</td><td>Partie de la récolte</td></tr>
        <tr><td><strong>Banalités</strong></td><td>Le seigneur</td><td>Paiement pour utiliser le moulin, le four, le pressoir</td></tr>
        <tr><td><strong>Dîme</strong></td><td>L'Église</td><td>Environ un dixième de la récolte</td></tr>
      </table>
      <div class="exemple"><strong>Exemple.</strong> Un paysan récolte 200 gerbes de blé. Pour la dîme, il en donne environ 200 ÷ 10 = 20 à l'Église. Il doit encore donner une part au seigneur et garder du grain pour semer.</div>
      <h4>Une vie fragile</h4>
      <p>Si la récolte est mauvaise, la famille risque la faim. Les guerres et les maladies sont aussi des dangers. Mais du XI<sup>e</sup> au XIII<sup>e</sup> siècle, des progrès aident les paysans : la <strong>charrue</strong> retourne mieux le sol, le <strong>moulin</strong> à eau puis à vent écrase le grain, et on gagne de nouveaux champs sur les forêts.</p>
      <h4>Piège fréquent</h4>
      <p>Ne confonds pas la <strong>corvée</strong> (du travail pour le seigneur) et la <strong>dîme</strong> (une part de récolte pour l'Église).</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Raconter une année de travail d'une famille paysanne, saison par saison.</li>
        <li>Expliquer les mots corvée et dîme.</li>
        <li>Dire ce que les paysans doivent au seigneur et à l'Église.</li>
      </ul>`},
    {id: "villes-moyen-age", title: "La vie dans les villes du Moyen Âge", content: `
      <h4>Des villes qui grandissent</h4>
      <p>Du XI<sup>e</sup> au XIII<sup>e</sup> siècle, les villes se développent. Les campagnes produisent plus de nourriture : on peut donc nourrir plus d'habitants en ville et vendre des produits au marché. Paris devient l'une des plus grandes villes d'Europe.</p>
      <h4>À quoi ressemble une ville ?</h4>
      <ul>
        <li>Elle est entourée de <strong>remparts</strong>. On entre par des portes, fermées la nuit.</li>
        <li>Les rues sont étroites, sombres et souvent sales, car il y a peu d'égouts.</li>
        <li>Les maisons sont hautes et serrées. Beaucoup sont en bois : les incendies sont fréquents.</li>
        <li>On y trouve des églises, parfois une <strong>cathédrale</strong>, une place du marché, des halles et un hôpital.</li>
      </ul>
      <h4>Les habitants</h4>
      <ul>
        <li>Les <strong>marchands</strong> achètent et vendent. Les plus riches ont beaucoup de pouvoir.</li>
        <li>Les <strong>artisans</strong> fabriquent des objets dans leur atelier.</li>
        <li>Les domestiques, les ouvriers à la journée et les pauvres sont nombreux.</li>
        <li>Les religieux, les étudiants et les maîtres vivent aussi en ville.</li>
      </ul>
      <p>Les habitants des villes, surtout les plus riches, sont appelés les <strong>bourgeois</strong>.</p>
      <h4>L'artisanat</h4>
      <p>Les artisans d'un même métier s'installent souvent dans la même rue. Ils se regroupent dans une association, le <strong>métier</strong>, appelée plus tard corporation. Elle fixe les règles : la qualité, les horaires, la formation.</p>
      <table><tr><th>Étape</th><th>Rôle</th></tr>
        <tr><td>Apprenti ou apprentie</td><td>Jeune qui apprend le métier chez un maître</td></tr>
        <tr><td>Compagnon</td><td>Ouvrier formé et payé</td></tr>
        <tr><td>Maître</td><td>Patron de l'atelier</td></tr>
      </table>
      <p>Exemples de métiers : boulanger, forgeron, tisserand, tanneur, orfèvre. Des femmes travaillent aussi : elles filent, tissent, brodent ou tiennent une boutique.</p>
      <h4>Les marchés et les foires</h4>
      <table><tr><th></th><th>Marché</th><th>Foire</th></tr>
        <tr><td>Quand ?</td><td>Chaque semaine en général</td><td>Une ou quelques fois par an, pendant plusieurs jours ou semaines</td></tr>
        <tr><td>Qui vient ?</td><td>Les gens de la ville et des villages voisins</td><td>Des marchands venus de loin, parfois d'autres pays</td></tr>
        <tr><td>Quels produits ?</td><td>Légumes, œufs, grain, volailles, outils</td><td>Draps de laine, soie, épices, fourrures, cuir</td></tr>
      </table>
      <div class="exemple">Aux XII<sup>e</sup> et XIII<sup>e</sup> siècles, les <strong>foires de Champagne</strong>, à Troyes ou à Provins, attirent des marchands de Flandre et d'Italie.</div>
      <h4>Plus de liberté</h4>
      <p>Une ville dépend d'abord d'un seigneur. Certaines obtiennent une <strong>charte</strong>, un texte qui leur donne des droits. Les habitants peuvent alors choisir des représentants et gérer une partie de leurs affaires.</p>
      <h4>Piège fréquent</h4>
      <p>Les villes grandissent, mais la plupart des gens vivent toujours à la campagne.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Décrire une ville du Moyen Âge.</li>
        <li>Expliquer la différence entre un marché et une foire.</li>
        <li>Décrire le travail des artisans et citer plusieurs métiers.</li>
      </ul>`},
    {id: "eglise-moyen-age", title: "La paroisse et le rôle de l'Église", content: `
      <h4>Une religion très présente</h4>
      <p>Dans le royaume de France, au Moyen Âge, la plupart des habitants sont <strong>chrétiens</strong>. Il existe aussi des communautés <strong>juives</strong>, qui sont parfois persécutées et chassées. La religion chrétienne rythme toute la vie.</p>
      <div class="regle"><strong>Église</strong> avec une majuscule : l'organisation des chrétiens, dirigée par le pape.<br><strong>église</strong> avec une minuscule : le bâtiment où l'on prie.</div>
      <h4>La paroisse</h4>
      <p>La <strong>paroisse</strong> est un petit territoire, souvent un village ou un quartier, avec une église et un curé. Elle encadre la vie des habitants de la naissance à la mort :</p>
      <ul>
        <li>le <strong>baptême</strong>, peu après la naissance ;</li>
        <li>la messe du dimanche et les fêtes, comme Noël et Pâques ;</li>
        <li>le <strong>mariage</strong> ;</li>
        <li>l'enterrement, dans le cimetière près de l'église.</li>
      </ul>
      <p>Les cloches donnent l'heure et avertissent en cas de danger. Les habitants paient la <strong>dîme</strong>, environ un dixième des récoltes, pour l'Église.</p>
      <h4>Le clergé</h4>
      <p>Le <strong>clergé</strong> est l'ensemble des personnes au service de l'Église.</p>
      <table><tr><th>Qui ?</th><th>Où vivent-ils ?</th><th>Que font-ils ?</th></tr>
        <tr><td>Curés et évêques</td><td>Parmi les habitants</td><td>Ils célèbrent la messe. L'évêque dirige les paroisses de sa région, le diocèse.</td></tr>
        <tr><td>Moines et moniales (religieuses)</td><td>Dans un monastère ou une <strong>abbaye</strong></td><td>Ils prient, travaillent et copient des livres, en suivant une règle stricte.</td></tr>
      </table>
      <h4>Le rôle social de l'Église</h4>
      <p>L'Église ne s'occupe pas seulement de la prière.</p>
      <ul>
        <li><strong>Aider les pauvres</strong> : elle distribue du pain et des vêtements et accueille les voyageurs.</li>
        <li><strong>Soigner les malades</strong> : elle tient des hôpitaux, souvent appelés hôtels-Dieu.</li>
        <li><strong>Enseigner</strong> : elle dirige presque toutes les écoles. Des universités apparaissent, comme celle de Paris, vers 1200.</li>
        <li><strong>Conserver les savoirs</strong> : les moines et les moniales copient des livres à la main, car l'imprimerie n'existe pas encore en Europe.</li>
      </ul>
      <h4>Un exemple : l'abbaye de Cluny</h4>
      <p>L'<strong>abbaye de Cluny</strong>, en Bourgogne, est fondée en <strong>910</strong>. Des centaines de monastères en Europe finissent par dépendre d'elle. Au XII<sup>e</sup> siècle, son église est la plus grande de la chrétienté. Elle a été en grande partie détruite après la Révolution, mais on peut encore en visiter une partie.</p>
      <div class="exemple"><strong>Les lieux d'une abbaye.</strong> L'église pour prier ; le cloître, galerie autour d'un jardin, pour marcher et méditer ; le dortoir pour dormir ; le réfectoire pour manger ; le scriptorium pour copier les livres.</div>
      <h4>Une Église riche et puissante</h4>
      <p>L'Église reçoit la dîme et beaucoup de dons. Elle possède de nombreuses terres. Un abbé ou un évêque peut être aussi un seigneur, avec des paysans qui lui doivent des redevances.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Expliquer les mots paroisse, clergé, dîme et abbaye.</li>
        <li>Montrer comment la paroisse accompagne la vie, de la naissance à la mort.</li>
        <li>Décrire le rôle social de l'Église : aider, soigner, enseigner.</li>
      </ul>`},
    {id: "art-roman-gothique", title: "L'art roman et l'art gothique", content: `
      <h4>Deux façons de construire</h4>
      <p>Entre le XI<sup>e</sup> et le XIII<sup>e</sup> siècle, on bâtit beaucoup d'églises en pierre. Deux styles se succèdent :</p>
      <ul>
        <li>l'<strong>art roman</strong>, surtout aux XI<sup>e</sup> et XII<sup>e</sup> siècles ;</li>
        <li>l'<strong>art gothique</strong>, à partir du milieu du XII<sup>e</sup> siècle. Il naît en Île-de-France.</li>
      </ul>
      <h4>Comment les reconnaître ?</h4>
      <table><tr><th>Je regarde</th><th>Art roman</th><th>Art gothique</th></tr>
        <tr><td>Les arcs</td><td>Arrondis : arc en <strong>plein cintre</strong> (un demi-cercle)</td><td>Pointus : arc <strong>brisé</strong></td></tr>
        <tr><td>Les murs</td><td>Épais, avec des <strong>contreforts</strong></td><td>Plus minces, soutenus par des <strong>arcs-boutants</strong></td></tr>
        <tr><td>Les fenêtres</td><td>Petites et peu nombreuses</td><td>Grandes, avec des <strong>vitraux</strong> colorés</td></tr>
        <tr><td>La lumière</td><td>Intérieur plutôt sombre</td><td>Intérieur lumineux</td></tr>
        <tr><td>La hauteur</td><td>Bâtiment assez bas et massif</td><td>Bâtiment très haut, élancé</td></tr>
        <tr><td>Le plafond</td><td>Voûte en berceau, par exemple</td><td>Voûte sur croisée d'<strong>ogives</strong></td></tr>
      </table>
      <h4>Pourquoi ce changement ?</h4>
      <p>Une voûte en pierre est très lourde : elle pousse sur les murs. Dans l'art roman, il faut des murs épais avec peu d'ouvertures. Dans l'art gothique, les ogives dirigent le poids vers des piliers. À l'extérieur, les arcs-boutants retiennent la poussée. Les murs portent moins de poids : on peut y percer de grandes fenêtres.</p>
      <h4>Un exemple d'art gothique : Notre-Dame de Paris</h4>
      <ul>
        <li>C'est une <strong>cathédrale</strong>, c'est-à-dire l'église d'un évêque.</li>
        <li>Sa construction commence en <strong>1163</strong>. Elle dure près de deux siècles.</li>
        <li>Elle est célèbre pour ses deux tours, ses arcs-boutants et ses grandes <strong>rosaces</strong>, des vitraux ronds.</li>
        <li>Un incendie a détruit sa charpente et sa flèche le 15 avril 2019. Restaurée, elle a rouvert en décembre 2024.</li>
      </ul>
      <h4>Des exemples d'art roman</h4>
      <p>L'abbaye de Cluny en Bourgogne, l'abbatiale Sainte-Foy de Conques ou la basilique Saint-Sernin de Toulouse sont de style roman. Il y a peut-être une église romane ou gothique près de chez toi.</p>
      <h4>Un immense chantier</h4>
      <p>Il faut des architectes, des tailleurs de pierre, des maçons, des charpentiers, des forgerons et des maîtres verriers. Les sculptures et les vitraux racontent des scènes de la Bible à des fidèles qui, pour la plupart, ne savent pas lire.</p>
      <div class="regle"><strong>Astuce.</strong> Roman : arcs <strong>r</strong>onds. Gothique : arcs <strong>pointus</strong> et grands vitraux.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Roman ne veut pas dire romain. Les Romains vivaient dans l'Antiquité, mille ans plus tôt.</li>
        <li>Une église peut mélanger les deux styles, car les travaux duraient longtemps.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Reconnaître sur une photo un bâtiment roman ou gothique et justifier avec au moins deux indices.</li>
        <li>Expliquer les mots cathédrale, art roman, art gothique.</li>
        <li>Citer un exemple pour chaque style.</li>
      </ul>`},
    {id: "francois-ier", title: "François Ier, un roi mécène de la Renaissance", content: `
      <h4>Qui est François I<sup>er</sup> ?</h4>
      <p><strong>François I<sup>er</sup></strong> est roi de France de <strong>1515 à 1547</strong>. Il devient roi à vingt ans. La même année, il gagne la bataille de <strong>Marignan</strong>, en Italie.</p>
      <p>La France est alors une <strong>monarchie</strong> : un pays dirigé par un roi. Quand le roi meurt, son fils aîné ou son plus proche parent homme lui succède.</p>
      <h4>Qu'est-ce que la Renaissance ?</h4>
      <p>La <strong>Renaissance</strong> est un grand mouvement artistique et intellectuel. Il naît en <strong>Italie</strong> au XV<sup>e</sup> siècle, puis se répand en Europe au XVI<sup>e</sup>.</p>
      <ul>
        <li>Les artistes et les savants redécouvrent l'<strong>Antiquité</strong> grecque et romaine.</li>
        <li>Ils s'intéressent à l'être humain, au corps et à la nature.</li>
        <li>Les peintres donnent l'impression de profondeur grâce à la <strong>perspective</strong>.</li>
        <li>L'<strong>imprimerie</strong>, mise au point en Europe par Gutenberg vers 1450, fait circuler les livres et les idées.</li>
      </ul>
      <h4>Un roi mécène</h4>
      <div class="regle">Un <strong>mécène</strong> est une personne riche ou puissante qui aide les artistes et les savants : elle les paie, les loge et leur commande des œuvres.<br>Un <strong>artiste</strong> crée des œuvres : peintures, sculptures, bâtiments, musique.</div>
      <p>Pendant ses guerres en Italie, François I<sup>er</sup> admire les palais et les œuvres de la Renaissance. Il invite des artistes italiens en France.</p>
      <h4>Léonard de Vinci en France</h4>
      <ul>
        <li>En <strong>1516</strong>, le roi invite <strong>Léonard de Vinci</strong>. L'artiste a plus de soixante ans.</li>
        <li>Il le loge près du château d'Amboise, dans un manoir appelé aujourd'hui le Clos Lucé. Il lui verse une pension.</li>
        <li>Léonard apporte plusieurs tableaux, dont <strong>La Joconde</strong>. C'est pour cela qu'elle est aujourd'hui en France, au musée du Louvre.</li>
        <li>Il dessine des machines et des projets et organise des fêtes pour la cour.</li>
        <li>Il meurt à Amboise en <strong>1519</strong>.</li>
      </ul>
      <p>Léonard est peintre, mais aussi ingénieur et savant : il étudie le corps humain, l'eau et le vol des oiseaux.</p>
      <h4>Les châteaux de la Renaissance</h4>
      <p>Le roi fait construire <strong>Chambord</strong>, à partir de 1519, et transformer <strong>Fontainebleau</strong>. Ces châteaux ne servent plus à se défendre : ils montrent la richesse et le goût du roi.</p>
      <table><tr><th>Château fort</th><th>Château de la Renaissance</th></tr>
        <tr><td>Murs épais, meurtrières</td><td>Grandes fenêtres</td></tr>
        <tr><td>Bâti pour se défendre</td><td>Bâti pour le plaisir et le prestige</td></tr>
        <tr><td>Peu de décorations</td><td>Sculptures, galeries, grands escaliers, jardins</td></tr>
      </table>
      <h4>Un roi qui aide les savoirs et la langue</h4>
      <p>En 1530, il nomme des professeurs payés par le roi : c'est l'origine du Collège de France. En <strong>1539</strong>, l'ordonnance de <strong>Villers-Cotterêts</strong> impose le français, à la place du latin, dans les textes de justice. Sa sœur, <strong>Marguerite de Navarre</strong>, est écrivaine et protège aussi des artistes et des penseurs.</p>
      <h4>Pourquoi un roi aide-t-il les artistes ?</h4>
      <p>Il aime les arts, mais il veut aussi montrer sa puissance. Les belles œuvres donnent une image glorieuse du roi et répandent la Renaissance dans le royaume.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Situer le règne de François I<sup>er</sup> (1515 à 1547) sur une frise.</li>
        <li>Définir Renaissance et mécène.</li>
        <li>Expliquer, avec l'exemple de Léonard de Vinci, comment un roi fait connaître la Renaissance.</li>
      </ul>`},
    {id: "henri-iv", title: "Henri IV, un roi qui pacifie le royaume", content: `
      <h4>Des chrétiens divisés</h4>
      <p>Au début du XVI<sup>e</sup> siècle, des chrétiens critiquent l'Église : ils la trouvent trop riche et trop éloignée de la Bible. Parmi eux, il y a Martin <strong>Luther</strong> en Allemagne et Jean <strong>Calvin</strong>, un Français. Ceux qui les suivent deviennent les <strong>protestants</strong>. Les autres restent <strong>catholiques</strong>.</p>
      <table><tr><th>Catholiques</th><th>Protestants</th></tr>
        <tr><td>Obéissent au pape</td><td>Ne reconnaissent pas l'autorité du pape</td></tr>
        <tr><td>Messe dans une église, avec un prêtre</td><td>Culte dans un temple, avec un pasteur</td></tr>
        <tr><td>Prient aussi la Vierge Marie et les saints</td><td>Prient Dieu seul et donnent une place centrale à la Bible</td></tr>
      </table>
      <p>En France, les protestants sont aussi appelés huguenots.</p>
      <h4>Les guerres de religion (1562 à 1598)</h4>
      <p>Pendant plus de trente ans, catholiques et protestants français se combattent. Ce sont les <strong>guerres de religion</strong>. Des villages sont pillés et beaucoup de gens meurent.</p>
      <p>Le moment le plus terrible est le massacre de la <strong>Saint-Barthélemy</strong>, à partir du <strong>24 août 1572</strong>. À Paris, puis dans d'autres villes, des milliers de protestants sont tués.</p>
      <h4>Un roi protestant dans un royaume catholique</h4>
      <p>En <strong>1589</strong>, Henri de Navarre devient roi sous le nom d'<strong>Henri IV</strong>. Il est protestant. Beaucoup de catholiques refusent de lui obéir et Paris lui ferme ses portes.</p>
      <h4>Comment ramène-t-il la paix ?</h4>
      <ul>
        <li><strong>1593</strong> : il devient catholique pour être accepté par la majorité des Français.</li>
        <li><strong>1594</strong> : il est sacré à Chartres, puis il entre dans Paris.</li>
        <li><strong>1598</strong> : il signe l'<strong>édit de Nantes</strong>.</li>
      </ul>
      <div class="regle">Un <strong>édit</strong> est une loi décidée par le roi. L'<strong>édit de Nantes (1598)</strong> autorise les protestants à pratiquer leur religion dans certains lieux. Il leur donne les mêmes droits qu'aux catholiques pour étudier ou travailler, et des villes où se protéger. La religion catholique reste la religion du royaume.</div>
      <h4>Reconstruire le royaume</h4>
      <p>Avec son ministre <strong>Sully</strong>, Henri IV remet de l'ordre dans les finances, aide l'agriculture et fait réparer des routes et des ponts. À Paris, il fait terminer le Pont-Neuf.</p>
      <h4>La fin d'Henri IV</h4>
      <p>Le <strong>14 mai 1610</strong>, il est assassiné à Paris par François Ravaillac, un catholique qui le détestait. Son fils Louis XIII n'a que huit ans. La reine <strong>Marie de Médicis</strong> gouverne donc à sa place : elle est régente.</p>
      <p>Plus tard, en 1685, Louis XIV annule l'édit de Nantes. Beaucoup de protestants quittent alors la France.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>L'édit de Nantes ne donne pas une liberté totale : les protestants ne peuvent pas célébrer leur culte partout.</li>
        <li>Catholiques et protestants sont tous des chrétiens.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Situer le règne d'Henri IV (1589 à 1610) et l'édit de Nantes (1598) sur une frise.</li>
        <li>Expliquer ce que sont les guerres de religion.</li>
        <li>Expliquer comment Henri IV ramène la paix.</li>
      </ul>`},
    {id: "louis-xiv", title: "Louis XIV, un roi au pouvoir absolu", content: `
      <h4>Un règne très long</h4>
      <p><strong>Louis XIV</strong> règne de <strong>1643 à 1715</strong>. Il devient roi avant ses cinq ans. Sa mère, <strong>Anne d'Autriche</strong>, gouverne d'abord comme régente, avec le ministre Mazarin. Pendant son enfance, des nobles et des Parisiens se révoltent : c'est la Fronde. Louis XIV s'en souviendra.</p>
      <div class="exemple">Durée du règne : 1715 - 1643 = 72 ans. C'est le plus long de l'histoire de France.</div>
      <h4>Trois rois sur la frise</h4>
      <table><tr><th>Roi</th><th>Règne</th><th>Siècle</th><th>À retenir</th></tr>
        <tr><td>François I<sup>er</sup></td><td>1515 à 1547</td><td>XVI<sup>e</sup></td><td>Roi mécène de la Renaissance</td></tr>
        <tr><td>Henri IV</td><td>1589 à 1610</td><td>Fin du XVI<sup>e</sup>, début du XVII<sup>e</sup></td><td>Roi qui ramène la paix</td></tr>
        <tr><td>Louis XIV</td><td>1643 à 1715</td><td>XVII<sup>e</sup>, début du XVIII<sup>e</sup></td><td>Roi au pouvoir absolu</td></tr>
      </table>
      <p>Ils ne se suivent pas directement : d'autres rois ont régné entre eux, comme Louis XIII, de 1610 à 1643.</p>
      <h4>La monarchie absolue</h4>
      <p>En <strong>1661</strong>, à la mort de Mazarin, le roi décide de gouverner sans Premier ministre.</p>
      <div class="regle">Dans une <strong>monarchie absolue</strong>, le roi a tous les pouvoirs : il fait les lois, gouverne, commande l'armée et rend la justice. Il dit tenir son pouvoir de Dieu : on parle de <strong>droit divin</strong>.</div>
      <ul>
        <li>Ses ministres, comme <strong>Colbert</strong>, le conseillent, mais c'est lui qui décide.</li>
        <li>Dans les provinces, des <strong>intendants</strong> font appliquer ses ordres.</li>
        <li>Il choisit pour emblème le <strong>Soleil</strong>. On l'appelle le Roi-Soleil.</li>
        <li>Il veut une seule religion : en 1685, il supprime l'édit de Nantes.</li>
      </ul>
      <p>Le roi a quand même des limites : les coutumes, les droits des provinces et la lenteur des transports compliquent l'application de ses ordres.</p>
      <h4>Versailles, le château du pouvoir</h4>
      <p>Louis XIV transforme un petit château de chasse de son père en un immense palais. La cour et le gouvernement s'y installent en <strong>1682</strong>. Tout y montre la grandeur du roi :</p>
      <ul>
        <li>la <strong>taille</strong> du palais et ses décors dorés ;</li>
        <li>la <strong>galerie des Glaces</strong>, longue de 73 mètres, avec ses 357 miroirs et ses peintures qui racontent les victoires du roi ;</li>
        <li>la <strong>chambre du roi</strong>, placée au centre du château ;</li>
        <li>les <strong>jardins</strong> de Le Nôtre, bien alignés : même la nature semble obéir au roi ;</li>
        <li>les images du Soleil et du dieu Apollon.</li>
      </ul>
      <h4>La vie à la Cour</h4>
      <p>La <strong>Cour</strong> réunit des milliers de personnes autour du roi. Les nobles espèrent obtenir des faveurs, de l'argent ou un poste. Ils suivent des règles précises, l'<strong>étiquette</strong>. Assister au lever du roi est un honneur. Ainsi, le roi surveille les nobles et évite les révoltes.</p>
      <h4>Les femmes à la Cour de Versailles</h4>
      <ul>
        <li>La <strong>reine</strong>, Marie-Thérèse d'Autriche, doit donner un héritier au royaume et participe aux cérémonies.</li>
        <li>Les <strong>dames de la Cour</strong> servent la reine et les princesses. Elles animent les bals, les jeux et les conversations. Elles peuvent obtenir des faveurs pour leur famille.</li>
        <li>Madame de <strong>Montespan</strong>, favorite du roi, protège des artistes et des écrivains.</li>
        <li>Madame de <strong>Maintenon</strong>, que le roi épouse en secret, fonde à Saint-Cyr une école pour des jeunes filles nobles et pauvres.</li>
        <li>Madame de <strong>Sévigné</strong> raconte la Cour dans ses lettres.</li>
      </ul>
      <p>Ces femmes ont de l'influence, mais elles ne peuvent pas gouverner à la place du roi adulte.</p>
      <h4>L'envers du décor</h4>
      <p>Le palais et les guerres coûtent très cher. Le peuple paie de lourds impôts et souffre de famines, comme en 1693 et 1694.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Situer sur une frise les règnes de François I<sup>er</sup>, Henri IV et Louis XIV, dans l'ordre.</li>
        <li>Définir la monarchie absolue.</li>
        <li>Expliquer, avec des exemples, comment Versailles montre le pouvoir du roi.</li>
        <li>Décrire le rôle des femmes à la Cour.</li>
      </ul>`},
    {id: "societe-ordres", title: "La société d'ordres", content: `
      <h4>Une société divisée en trois</h4>
      <p>Avant 1789, les Français ne sont pas égaux. La société est partagée en trois groupes, les <strong>ordres</strong>. C'est la <strong>société d'ordres</strong>. Plus tard, on appellera cette organisation l'<strong>Ancien Régime</strong>.</p>
      <table><tr><th>Ordre</th><th>Qui ?</th><th>Rôle</th><th>Part de la population</th></tr>
        <tr><td><strong>Clergé</strong></td><td>Évêques, abbés, curés, moines, religieuses</td><td>Prier, enseigner, aider les pauvres</td><td>Moins de 1 personne sur 100</td></tr>
        <tr><td><strong>Noblesse</strong></td><td>Ducs, comtes, petits seigneurs et leurs familles</td><td>Combattre et servir le roi</td><td>Environ 1 ou 2 personnes sur 100</td></tr>
        <tr><td><strong>Tiers état</strong></td><td>Tous les autres : paysans, artisans, marchands, médecins, domestiques</td><td>Travailler et payer les impôts</td><td>Plus de 95 personnes sur 100</td></tr>
      </table>
      <h4>Les privilèges</h4>
      <div class="regle">Un <strong>privilège</strong> est un droit ou un avantage réservé à certaines personnes.</div>
      <p>Le clergé et la noblesse sont les deux <strong>ordres privilégiés</strong> :</p>
      <ul>
        <li>ils ne paient presque pas d'impôts, et surtout pas la <strong>taille</strong>, l'impôt le plus lourd ;</li>
        <li>le clergé reçoit la <strong>dîme</strong> ;</li>
        <li>les nobles portent l'épée, chassent sur leurs terres et reçoivent des redevances des paysans ;</li>
        <li>les postes les plus importants leur sont le plus souvent réservés.</li>
      </ul>
      <h4>Le tiers état, un ordre très varié</h4>
      <ul>
        <li>Les <strong>paysans</strong> sont de loin les plus nombreux : environ quatre Français sur cinq. Ils paient des impôts au roi, des redevances au seigneur et la dîme à l'Église.</li>
        <li>Les artisans et les ouvriers des villes vivent de leur travail.</li>
        <li>Les <strong>bourgeois</strong>, comme les marchands, les avocats ou les médecins, peuvent être très riches. Pourtant, ils n'ont pas de privilèges de noblesse.</li>
      </ul>
      <h4>Peut-on changer d'ordre ?</h4>
      <p>On naît noble ou membre du tiers état. En général, on le reste toute sa vie. Un bourgeois très riche peut parfois devenir noble en achetant certaines charges ou grâce au roi, mais c'est rare. On ne naît pas membre du clergé : on y entre en devenant religieux.</p>
      <h4>Comparer des situations</h4>
      <div class="exemple"><strong>Une duchesse</strong> est privilégiée : sa famille ne paie pas la taille.<br><strong>Une paysanne</strong> appartient au tiers état : sa famille paie la taille, la dîme et des redevances.<br><strong>Un curé de village</strong> appartient au clergé, un ordre privilégié, mais il est souvent pauvre.<br><strong>Un riche marchand</strong> appartient au tiers état, même s'il a plus d'argent que certains nobles.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Un ordre n'est pas un niveau de richesse. Il y a des nobles pauvres et des bourgeois riches.</li>
        <li>Le tiers état n'est pas un tiers de la population : c'est le troisième ordre, et il réunit presque tout le monde.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Nommer les trois ordres et dire qui en fait partie.</li>
        <li>Expliquer le mot privilège avec un exemple.</li>
        <li>Expliquer que la population est surtout composée de paysans.</li>
        <li>Lire un schéma ou une image de la société d'ordres.</li>
      </ul>`},
    {id: "grandes-explorations", title: "Les grandes explorations", content: `
      <h4>Le monde connu des Européens</h4>
      <p>Au début du XV<sup>e</sup> siècle, les Européens connaissent surtout l'Europe, le nord de l'Afrique et une partie de l'Asie. Ils ne savent pas que l'Amérique existe. Pourtant, des millions de personnes y vivent déjà.</p>
      <h4>Pourquoi partent-ils ?</h4>
      <ul>
        <li><strong>S'enrichir</strong> : ils cherchent de l'or, et une route maritime vers l'Asie pour acheter des épices et de la soie, qui coûtent très cher.</li>
        <li><strong>Étendre leur puissance</strong> : les rois veulent de nouveaux territoires.</li>
        <li><strong>Répandre la religion chrétienne</strong>.</li>
        <li><strong>Découvrir</strong> : ils sont curieux du monde.</li>
      </ul>
      <h4>Des progrès techniques pour la haute mer</h4>
      <table><tr><th>Invention</th><th>À quoi sert-elle ?</th></tr>
        <tr><td><strong>Caravelle</strong></td><td>Navire léger et solide, à plusieurs voiles, capable d'affronter l'océan</td></tr>
        <tr><td><strong>Boussole</strong></td><td>Indique le nord. Inventée en Chine, elle arrive en Europe au Moyen Âge.</td></tr>
        <tr><td><strong>Astrolabe</strong></td><td>Mesure la hauteur du Soleil ou d'une étoile pour savoir si l'on est plus au nord ou au sud</td></tr>
        <tr><td><strong>Gouvernail d'étambot</strong></td><td>Fixé à l'arrière du navire, il permet de bien se diriger</td></tr>
        <tr><td><strong>Cartes marines</strong> (portulans)</td><td>Dessinent les côtes et les ports avec plus de précision</td></tr>
      </table>
      <h4>Christophe Colomb, 1492</h4>
      <p><strong>Christophe Colomb</strong> est un navigateur né à Gênes, en Italie. Il sait que la Terre est ronde. Il veut atteindre l'Asie en partant vers l'<strong>ouest</strong>. La reine <strong>Isabelle de Castille</strong> et le roi Ferdinand, en Espagne, paient son voyage.</p>
      <p>Il part en août avec trois navires. Le <strong>12 octobre 1492</strong>, il arrive sur une île des Bahamas, en <strong>Amérique</strong>. Il se croit près des Indes : c'est pourquoi il appelle les habitants des Indiens.</p>
      <h4>Vasco de Gama</h4>
      <p>En <strong>1498</strong>, le Portugais <strong>Vasco de Gama</strong> atteint l'Inde par la mer en contournant l'Afrique.</p>
      <h4>Le premier tour du monde, 1519 à 1522</h4>
      <p><strong>Magellan</strong>, un Portugais au service de l'Espagne, part en <strong>1519</strong> avec cinq navires et environ 240 hommes. Il passe au sud de l'Amérique, puis traverse l'océan Pacifique. Il est tué aux Philippines en 1521. Son compagnon <strong>Elcano</strong> termine le voyage. En <strong>1522</strong>, un seul navire revient avec 18 hommes. Cette expédition prouve que l'on peut faire le tour de la Terre par la mer.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Colomb n'a pas découvert un continent vide : des peuples y vivaient depuis des milliers d'années.</li>
        <li>Magellan n'a pas fini le tour du monde lui-même.</li>
        <li>L'Amérique porte le nom d'un autre navigateur, Amerigo Vespucci.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Citer plusieurs inventions utiles à la navigation et dire à quoi elles servent.</li>
        <li>Donner les raisons des grands voyages.</li>
        <li>Placer 1492 et 1519 à 1522 sur une frise.</li>
        <li>Montrer le trajet de Colomb et celui de l'expédition de Magellan sur un planisphère.</li>
      </ul>`},
    {id: "empires-coloniaux", title: "Les premiers empires coloniaux", content: `
      <h4>De l'exploration à la conquête</h4>
      <p>Après 1492, des Européens s'emparent de terres en Amérique pour y prendre de l'or, de l'argent et des terres à cultiver. Ils fondent des <strong>colonies</strong>. C'est la première <strong>colonisation</strong>.</p>
      <div class="regle">Une <strong>colonie</strong> est un territoire conquis et dirigé par un pays étranger. Un <strong>empire colonial</strong> est l'ensemble des colonies d'un pays.</div>
      <h4>L'Amérique avant les Européens</h4>
      <p>De nombreux peuples <strong>amérindiens</strong> vivent sur ce continent. Certains ont bâti de grands États :</p>
      <ul>
        <li>les <strong>Aztèques</strong>, au Mexique. Leur capitale, Tenochtitlan, compte plus de 100 000 habitants ;</li>
        <li>les <strong>Incas</strong>, dans les Andes, en Amérique du Sud. Ils ont construit des milliers de kilomètres de routes.</li>
      </ul>
      <h4>Les conquêtes espagnoles</h4>
      <p>Les chefs espagnols sont appelés <strong>conquistadors</strong>.</p>
      <ul>
        <li><strong>Hernán Cortés</strong> conquiert l'Empire aztèque entre 1519 et 1521.</li>
        <li><strong>Francisco Pizarro</strong> attaque l'Empire inca à partir de 1532.</li>
      </ul>
      <p>Les Espagnols sont peu nombreux, mais ils ont des chevaux, des armes à feu et des épées d'acier. Ils s'allient avec des peuples ennemis des Aztèques et des Incas. Surtout, les maladies venues d'Europe tuent énormément d'habitants.</p>
      <h4>Les grands empires en Amérique</h4>
      <table><tr><th>Pays européen</th><th>Principaux territoires (XVI<sup>e</sup> et XVII<sup>e</sup> siècles)</th></tr>
        <tr><td><strong>Espagne</strong></td><td>Mexique, Amérique centrale, grande partie de l'ouest de l'Amérique du Sud, îles comme Cuba</td></tr>
        <tr><td><strong>Portugal</strong></td><td>Brésil</td></tr>
        <tr><td><strong>France</strong></td><td>Région de Québec, au Canada (ville fondée en 1608), Guadeloupe et Martinique (1635), Saint-Domingue, l'actuelle Haïti</td></tr>
        <tr><td><strong>Angleterre</strong></td><td>Côte est de l'Amérique du Nord, Jamaïque, Barbade</td></tr>
      </table>
      <p>En 1494, par le <strong>traité de Tordesillas</strong>, l'Espagne et le Portugal se partagent les terres nouvelles, sans demander l'avis des habitants. Le Portugal possède aussi des comptoirs, c'est-à-dire des ports de commerce, en Afrique et en Asie.</p>
      <h4>Les conséquences pour les Amérindiens</h4>
      <ul>
        <li><strong>Les maladies</strong> : la variole et la rougeole, inconnues en Amérique, font des millions de morts.</li>
        <li><strong>Les violences</strong> : guerres et massacres.</li>
        <li><strong>Le travail forcé</strong> dans les mines d'or et d'argent et dans les champs.</li>
        <li><strong>La perte des terres</strong> et la destruction des États aztèque et inca.</li>
        <li><strong>La religion et la langue imposées</strong> : beaucoup sont convertis de force au christianisme.</li>
      </ul>
      <p>La population amérindienne diminue de façon terrible. Selon les historiens, une très grande partie des habitants meurt en un siècle environ. Des Européens protestent, comme le religieux <strong>Bartolomé de Las Casas</strong>. Les Amérindiens résistent et une partie de leurs langues et de leurs cultures existe toujours.</p>
      <h4>Lire la carte des empires</h4>
      <div class="exemple"><strong>Méthode.</strong> 1. Lis le titre et la date. 2. Cherche dans la légende la couleur de chaque pays. 3. Repère l'Europe, puis l'Amérique. 4. Fais une phrase : « L'Espagne possède le Mexique. »</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Expliquer ce qu'est un empire colonial.</li>
        <li>Localiser sur une carte les empires espagnol, portugais, français et anglais.</li>
        <li>Citer au moins trois conséquences des conquêtes pour les Amérindiens.</li>
      </ul>`},
    {id: "traite-esclavage", title: "La traite et l'esclavage", content: `
      <h4>Des mots importants</h4>
      <div class="regle"><strong>Esclave</strong> : personne privée de liberté, traitée comme un objet que l'on achète et que l'on vend.<br><strong>Esclavage</strong> : le système qui réduit des personnes à cet état.<br><strong>Traite</strong> : le commerce des êtres humains.</div>
      <h4>Pourquoi cette traite ?</h4>
      <p>En Amérique, les colons veulent cultiver la <strong>canne à sucre</strong>, le tabac, le café et le coton. Ils cherchent beaucoup de travailleurs. Les Amérindiens sont morts en très grand nombre. Les Européens achètent alors des hommes, des femmes et des enfants en <strong>Afrique</strong> et les déportent en Amérique.</p>
      <p>Du début du XVI<sup>e</sup> au XIX<sup>e</sup> siècle, plus de <strong>12 millions</strong> d'Africains sont embarqués de force à travers l'océan Atlantique.</p>
      <h4>Le commerce triangulaire</h4>
      <table><tr><th>Trajet</th><th>Ce que transportent les navires</th></tr>
        <tr><td>1. Europe vers Afrique</td><td>Tissus, armes, alcool, objets en métal, échangés contre des captifs</td></tr>
        <tr><td>2. Afrique vers Amérique</td><td>Des femmes, des hommes et des enfants captifs, vendus comme esclaves</td></tr>
        <tr><td>3. Amérique vers Europe</td><td>Sucre, café, tabac, coton</td></tr>
      </table>
      <p>En France, des ports comme <strong>Nantes</strong>, Bordeaux, La Rochelle et Le Havre s'enrichissent grâce à ce commerce, surtout au XVIII<sup>e</sup> siècle.</p>
      <h4>La traversée</h4>
      <p>Les captifs sont enchaînés et entassés dans la cale du navire. Le voyage dure plusieurs semaines, parfois plusieurs mois. Ils manquent d'air, d'eau et de place. Beaucoup meurent de maladie ou de mauvais traitements. Certains se révoltent.</p>
      <h4>La vie dans une plantation</h4>
      <p>Une <strong>plantation</strong> est une grande exploitation agricole où travaillent des esclaves. On y cultive un produit destiné à être vendu en Europe.</p>
      <ul>
        <li><strong>Le travail</strong> : il dure du lever au coucher du soleil, et parfois la nuit pour fabriquer le sucre. Il est épuisant et dangereux.</li>
        <li><strong>La surveillance</strong> : un commandeur donne des ordres et frappe avec un fouet.</li>
        <li><strong>Le logement et la nourriture</strong> : des cases très simples, des repas insuffisants.</li>
        <li><strong>La famille</strong> : des parents et des enfants peuvent être séparés et vendus.</li>
        <li><strong>L'absence de droits</strong> : les esclaves ne sont pas payés et ne peuvent pas partir.</li>
      </ul>
      <h4>Le Code noir, 1685</h4>
      <p>En <strong>1685</strong>, <strong>Louis XIV</strong> signe un édit sur l'esclavage dans les colonies françaises. On l'appelle le <strong>Code noir</strong>. Il considère les esclaves comme des biens que l'on possède. Il autorise des punitions très cruelles, surtout en cas de fuite. Il oblige les maîtres à les faire baptiser dans la religion catholique.</p>
      <h4>Résister</h4>
      <p>Les esclaves résistent : ils travaillent lentement, se révoltent ou s'enfuient. Ceux qui s'enfuient sont appelés les <strong>marrons</strong>. Ils gardent aussi vivants leurs chants, leurs contes et leurs croyances.</p>
      <h4>Et après ?</h4>
      <p>La France abolit l'esclavage une première fois en 1794. Napoléon Bonaparte le rétablit en 1802. Il est aboli définitivement en <strong>1848</strong>. Depuis 2001, la loi française reconnaît la traite et l'esclavage comme un <strong>crime contre l'humanité</strong>.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Définir esclavage, traite, plantation et commerce triangulaire.</li>
        <li>Décrire les conditions de vie des esclaves dans une plantation.</li>
        <li>Placer le Code noir (1685) sur une frise et dire ce que c'est.</li>
      </ul>`},
    {id: "echanges-colonies", title: "Les échanges avec les colonies", content: `
      <h4>De nouvelles routes sur les océans</h4>
      <p>À partir du XVI<sup>e</sup> siècle, des navires relient régulièrement l'Europe, l'Afrique, l'Amérique et l'Asie. Les produits, les plantes, les animaux, mais aussi les maladies, passent d'un continent à l'autre. Le commerce se fait désormais à l'échelle du monde.</p>
      <h4>Des plantes venues d'Amérique</h4>
      <p>Les Amérindiens cultivaient depuis longtemps des plantes inconnues en Europe. Aujourd'hui, nous en mangeons presque tous les jours :</p>
      <ul>
        <li>la <strong>tomate</strong> ;</li>
        <li>la <strong>pomme de terre</strong> ;</li>
        <li>le <strong>maïs</strong> ;</li>
        <li>le <strong>haricot</strong> ;</li>
        <li>le <strong>cacao</strong>, qui sert à faire le <strong>chocolat</strong> ;</li>
        <li>la courge, le piment, l'ananas et la vanille.</li>
      </ul>
      <p>La dinde vient aussi d'Amérique, comme le <strong>tabac</strong>.</p>
      <h4>Des produits cultivés dans les colonies</h4>
      <p>D'autres denrées ne sont pas nées en Amérique. Les Européens y ont apporté la plante pour la cultiver en grande quantité.</p>
      <ul>
        <li>La <strong>canne à sucre</strong> vient de Nouvelle-Guinée, une grande île d'Océanie. Elle passe par l'Asie avant d'arriver en Amérique. Elle est cultivée par des esclaves au Brésil et dans les îles des Antilles. Le sucre est vendu en Europe.</li>
        <li>Le <strong>café</strong> vient d'Afrique. Il est planté dans les Antilles et au Brésil, surtout à partir du XVIII<sup>e</sup> siècle.</li>
      </ul>
      <h4>Le tableau des échanges</h4>
      <table><tr><th>D'Amérique vers l'Europe</th><th>D'Europe vers l'Amérique</th></tr>
        <tr><td>Or et argent</td><td>Objets en métal, armes, tissus</td></tr>
        <tr><td>Tomate, pomme de terre, maïs, haricot, cacao</td><td>Blé, vigne, canne à sucre</td></tr>
        <tr><td>Sucre, tabac, café, coton</td><td>Chevaux, vaches, moutons, cochons</td></tr>
      </table>
      <h4>Qui en profite ?</h4>
      <p>Une colonie doit enrichir le pays qui la possède, appelé la <strong>métropole</strong>. En général, elle n'a le droit de commercer qu'avec lui.</p>
      <ul>
        <li>Les rois, les marchands, les propriétaires de navires et les planteurs gagnent beaucoup d'argent.</li>
        <li>Les Amérindiens et les esclaves africains paient cette richesse de leur liberté, et souvent de leur vie.</li>
      </ul>
      <h4>Des habitudes qui changent lentement</h4>
      <p>En Europe, le sucre et le chocolat sont d'abord des produits de luxe. À la cour de France, on boit le chocolat chaud au XVII<sup>e</sup> siècle. Les Européens se méfient longtemps de la pomme de terre. Elle devient un aliment très courant en France surtout à partir de la fin du XVIII<sup>e</sup> siècle.</p>
      <div class="exemple"><strong>Cherche l'erreur.</strong> « Au Moyen Âge, une paysanne française prépare une purée de pommes de terre et une salade de tomates. » C'est impossible : ces plantes viennent d'Amérique. Elles n'arrivent en Europe qu'après 1492.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>La tomate n'est pas née en Italie, ni la pomme de terre en France.</li>
        <li>La canne à sucre est cultivée en Amérique, mais elle n'en est pas originaire.</li>
      </ul>
      <h4>Mots à savoir</h4>
      <ul>
        <li><strong>Denrée</strong> : produit qui sert à l'alimentation.</li>
        <li><strong>Métropole</strong> : pays qui possède des colonies.</li>
        <li><strong>Planteur</strong> : propriétaire d'une plantation.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Nommer au moins quatre denrées venues des colonies d'Amérique.</li>
        <li>Décrire les échanges entre l'Europe et ses colonies.</li>
        <li>Expliquer qui s'enrichit et qui souffre de ce commerce.</li>
      </ul>`},
    {id: "france-avant-1789", title: "La France à la veille de la Révolution", content: `
      <h4>Le royaume en 1789</h4>
      <p>Le roi est <strong>Louis XVI</strong>. Il règne depuis 1774 avec la reine <strong>Marie-Antoinette</strong>. Le royaume compte environ 28 millions d'habitants. C'est toujours une <strong>monarchie absolue</strong> et une <strong>société d'ordres</strong>. Mais beaucoup de gens sont mécontents.</p>
      <h4>Un contexte social : des inégalités</h4>
      <p>Le clergé et la noblesse ont des <strong>privilèges</strong>. Le <strong>tiers état</strong> paie presque tous les impôts. Les paysans donnent aussi des redevances au seigneur et la dîme à l'Église. Les bourgeois, souvent riches et instruits, trouvent injuste d'avoir moins de droits que les nobles.</p>
      <h4>Un contexte économique : la crise</h4>
      <ul>
        <li>La récolte de <strong>1788</strong> est mauvaise et l'hiver suivant est très froid.</li>
        <li>Le blé manque et le prix du <strong>pain</strong> monte beaucoup. Or le pain est l'aliment principal. Des émeutes éclatent.</li>
        <li>L'État est presque ruiné. Il a dépensé énormément, notamment pour aider les Américains dans leur guerre d'indépendance contre l'Angleterre.</li>
      </ul>
      <h4>Un contexte intellectuel : les Lumières</h4>
      <div class="regle">Les <strong>Lumières</strong> sont un mouvement d'idées du XVIII<sup>e</sup> siècle. Des philosophes veulent éclairer les esprits grâce à la raison et au savoir.</div>
      <table><tr><th>Philosophe</th><th>Une idée défendue</th></tr>
        <tr><td><strong>Montesquieu</strong></td><td>Séparer les pouvoirs, pour qu'une seule personne ne les ait pas tous</td></tr>
        <tr><td><strong>Voltaire</strong></td><td>La liberté d'expression et la tolérance religieuse</td></tr>
        <tr><td><strong>Rousseau</strong></td><td>L'égalité et la souveraineté du peuple</td></tr>
        <tr><td><strong>Diderot</strong></td><td>La diffusion du savoir à tous</td></tr>
      </table>
      <p>Diderot et d'Alembert dirigent l'<strong>Encyclopédie</strong>, un immense ouvrage publié à partir de <strong>1751</strong>. Il rassemble les connaissances de l'époque sur les sciences, les arts et les métiers. Il contient aussi des critiques du pouvoir et de l'Église. Il est plusieurs fois interdit.</p>
      <p>Des femmes participent à ce mouvement. <strong>Émilie du Châtelet</strong>, savante, traduit en français l'œuvre du physicien Newton. <strong>Madame Geoffrin</strong> reçoit à Paris des écrivains et des artistes dans son <strong>salon</strong>, où l'on discute des idées nouvelles.</p>
      <h4>Le roi convoque les États généraux</h4>
      <p>Pour trouver de l'argent, Louis XVI réunit les <strong>États généraux</strong> : une assemblée de députés des trois ordres. Elle n'avait pas été réunie depuis 1614. Au printemps 1789, les habitants écrivent leurs plaintes et leurs demandes dans les <strong>cahiers de doléances</strong>.</p>
      <div class="exemple">Ce que l'on peut lire dans ces cahiers, avec des mots d'aujourd'hui : « Que tous paient l'impôt, même les nobles », « Que l'on supprime la corvée ».</div>
      <h4>Piège fréquent</h4>
      <p>La plupart des philosophes des Lumières ne demandent pas de supprimer le roi. Ils veulent surtout limiter son pouvoir.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Décrire le royaume en 1789 : problèmes sociaux, économiques et idées nouvelles.</li>
        <li>Citer deux ou trois idées des Lumières et un ou une philosophe.</li>
        <li>Expliquer ce que sont l'Encyclopédie et les cahiers de doléances.</li>
      </ul>`},
    {id: "annee-1789", title: "Les grands événements de 1789", content: `
      <h4>Une année qui change tout</h4>
      <p>En quelques mois, l'année 1789 met fin à la <strong>monarchie absolue</strong> et à la <strong>société d'ordres</strong>. C'est le début de la <strong>Révolution française</strong>.</p>
      <div class="regle">Une <strong>révolution</strong> est un changement rapide et profond dans l'organisation d'un pays.</div>
      <h4>La frise de l'année 1789</h4>
      <table><tr><th>Date</th><th>Événement</th></tr>
        <tr><td>Mars et avril</td><td>Rédaction des cahiers de doléances</td></tr>
        <tr><td><strong>5 mai</strong></td><td>Ouverture des États généraux à Versailles</td></tr>
        <tr><td><strong>17 juin</strong></td><td>Les députés du tiers état se proclament Assemblée nationale</td></tr>
        <tr><td><strong>20 juin</strong></td><td>Serment du Jeu de paume</td></tr>
        <tr><td><strong>14 juillet</strong></td><td>Prise de la Bastille</td></tr>
        <tr><td><strong>Nuit du 4 août</strong></td><td>Abolition des privilèges</td></tr>
        <tr><td><strong>26 août</strong></td><td>Déclaration des droits de l'Homme et du Citoyen</td></tr>
        <tr><td><strong>5 et 6 octobre</strong></td><td>Marche des femmes à Versailles</td></tr>
      </table>
      <h4>Mai et juin : les députés désobéissent au roi</h4>
      <p>Aux États généraux, chaque ordre a d'habitude une voix. Le clergé et la noblesse peuvent donc toujours gagner par deux voix contre une. Le tiers état veut que chaque député compte pour une voix. Le 17 juin, ses députés se proclament <strong>Assemblée nationale</strong> : ils disent représenter la nation.</p>
      <p>Le 20 juin, réunis dans une salle de jeu de paume, ils jurent de ne pas se séparer avant d'avoir donné une <strong>constitution</strong> à la France. Une constitution est la loi la plus importante d'un pays : elle organise les pouvoirs. Le roi ne peut plus décider de tout : c'est la fin de la monarchie absolue.</p>
      <h4>14 juillet : la prise de la Bastille</h4>
      <p>Le roi rassemble des soldats autour de Paris. Les Parisiens ont peur et cherchent des armes et de la poudre. Le 14 juillet, ils attaquent la <strong>Bastille</strong>, une forteresse qui sert de prison royale. Ils s'en emparent. La Bastille était un symbole du pouvoir absolu : sa chute montre la force du peuple.</p>
      <h4>Nuit du 4 août : la fin des privilèges</h4>
      <p>Dans les campagnes, des paysans attaquent des châteaux et brûlent des papiers où sont écrites leurs redevances. C'est la Grande Peur. Pour ramener le calme, l'Assemblée vote l'<strong>abolition des privilèges</strong> dans la nuit du 4 au 5 août. La société d'ordres disparaît.</p>
      <h4>26 août : des droits pour tous</h4>
      <p>L'Assemblée adopte la <strong>Déclaration des droits de l'Homme et du Citoyen</strong>. Elle affirme la liberté et l'égalité en droits.</p>
      <h4>5 et 6 octobre : le roi quitte Versailles</h4>
      <p>Des milliers de Parisiennes marchent jusqu'à Versailles pour réclamer du pain. Le roi accepte la Déclaration. Il doit revenir vivre à Paris avec sa famille.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>En 1789, la France reste une monarchie. La République n'est proclamée qu'en septembre 1792.</li>
        <li><strong>Abolir</strong> veut dire supprimer.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Compléter une frise avec les événements de 1789.</li>
        <li>Raconter le 14 juillet et la nuit du 4 août.</li>
        <li>Expliquer pourquoi 1789 met fin à l'Ancien Régime.</li>
      </ul>`},
    {id: "ddhc-1789", title: "La Déclaration des droits de l'Homme et du Citoyen", content: `
      <h4>Un texte fondateur</h4>
      <p>La <strong>Déclaration des droits de l'Homme et du Citoyen</strong> est adoptée par l'Assemblée nationale le <strong>26 août 1789</strong>. Elle comprend une introduction et <strong>17 articles</strong>. Elle s'inspire des idées des <strong>Lumières</strong>.</p>
      <p>Elle affirme que tous les êtres humains ont des droits dès la naissance. Personne ne peut les leur enlever, pas même un roi.</p>
      <h4>Les principaux droits</h4>
      <table><tr><th>Principe</th><th>Ce que dit la Déclaration</th><th>Ce que cela change</th></tr>
        <tr><td><strong>Égalité</strong></td><td>« Les hommes naissent et demeurent libres et égaux en droits » (article 1)</td><td>Il n'y a plus d'ordres ni de privilèges de naissance</td></tr>
        <tr><td><strong>Liberté</strong></td><td>On peut faire tout ce qui ne nuit pas à autrui (article 4)</td><td>Seule la loi peut fixer des limites</td></tr>
        <tr><td><strong>Souveraineté nationale</strong></td><td>Le pouvoir vient de la nation (article 3)</td><td>Le roi ne tient plus son pouvoir de Dieu</td></tr>
        <tr><td><strong>Loi égale pour tous</strong></td><td>La loi doit être la même pour tous (article 6)</td><td>Nobles et paysans sont jugés selon les mêmes lois</td></tr>
        <tr><td><strong>Justice</strong></td><td>On ne peut pas être arrêté sans raison prévue par la loi (article 7)</td><td>Le roi ne peut plus faire emprisonner qui il veut</td></tr>
        <tr><td><strong>Liberté d'opinion et d'expression</strong></td><td>On peut penser, parler, écrire librement (articles 10 et 11)</td><td>On ne doit plus être puni pour ses idées ou sa religion</td></tr>
        <tr><td><strong>Impôt</strong></td><td>Chacun paie selon ses moyens (article 13)</td><td>Le tiers état n'est plus le seul à payer</td></tr>
      </table>
      <h4>De sujet à citoyen</h4>
      <div class="regle">Un <strong>sujet</strong> obéit au roi. Un <strong>citoyen</strong> a des droits et des devoirs et participe à la vie du pays. C'est la <strong>citoyenneté</strong>.</div>
      <p>La <strong>souveraineté nationale</strong> signifie que le pouvoir appartient à l'ensemble des citoyens, et non à une seule personne. La Déclaration sert ensuite d'introduction à la première <strong>constitution</strong> française, en 1791.</p>
      <h4>Avant et après</h4>
      <table><tr><th>Ancien Régime</th><th>Principes de 1789</th></tr>
        <tr><td>Monarchie absolue</td><td>Pouvoirs séparés, encadrés par une constitution</td></tr>
        <tr><td>Société d'ordres, privilèges</td><td>Égalité en droits</td></tr>
        <tr><td>Sujets du roi</td><td>Citoyens</td></tr>
        <tr><td>Pouvoir venu de Dieu</td><td>Pouvoir venu de la nation</td></tr>
      </table>
      <h4>Des droits encore incomplets</h4>
      <ul>
        <li>Les <strong>femmes</strong> n'ont pas le droit de vote. En France, elles l'obtiennent en 1944.</li>
        <li>Les hommes trop pauvres ne peuvent pas voter non plus en 1791.</li>
        <li>L'<strong>esclavage</strong> continue dans les colonies. Il est aboli en 1794, rétabli en 1802, puis aboli pour toujours en 1848.</li>
      </ul>
      <h4>Et aujourd'hui ?</h4>
      <p>Ce texte fait toujours partie des règles les plus importantes de la République française. Il a aussi inspiré d'autres textes dans le monde, comme la Déclaration universelle des droits de l'homme, en 1948.</p>
      <h4>Piège fréquent</h4>
      <p>« Égaux en droits » ne veut pas dire que tout le monde est pareil ou a la même richesse. Cela veut dire que la loi donne les mêmes droits à chacun.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Donner la date de la Déclaration.</li>
        <li>Citer au moins trois droits ou principes qu'elle contient.</li>
        <li>Expliquer les mots citoyen, constitution et souveraineté nationale.</li>
        <li>Comparer la société avant et après 1789.</li>
      </ul>`},
    {id: "femmes-1789", title: "Des femmes dans l'année 1789", content: `
      <h4>Des actrices de la Révolution</h4>
      <p>En 1789, les femmes n'ont pas les mêmes droits que les hommes. Aucune femme n'est députée à l'Assemblée. Pourtant, elles participent à la Révolution : elles écrivent, discutent, suivent les débats et manifestent.</p>
      <h4>Les Parisiennes marchent sur Versailles</h4>
      <p>À l'automne 1789, le pain manque encore à Paris et il coûte cher. Ce sont souvent les femmes qui font la queue devant les boulangeries.</p>
      <ul>
        <li><strong>5 octobre, le matin</strong> : des femmes se rassemblent à Paris, devant l'hôtel de ville. Il y a des marchandes des halles, des ouvrières et des mères de famille.</li>
        <li><strong>Dans la journée</strong> : plusieurs milliers de femmes marchent sous la pluie jusqu'à Versailles, à une vingtaine de kilomètres. Certaines portent des piques et traînent des canons. La garde nationale les suit quelques heures plus tard.</li>
        <li><strong>Le soir</strong> : une petite délégation rencontre <strong>Louis XVI</strong>. Il promet du blé. Il accepte aussi les décrets d'août et la Déclaration des droits de l'Homme et du Citoyen.</li>
        <li><strong>6 octobre</strong> : la foule entre dans le château. Le roi, la reine et leurs enfants doivent partir vivre à Paris, au palais des Tuileries.</li>
      </ul>
      <div class="regle"><strong>Conséquence.</strong> Le roi vit désormais à Paris, sous le regard du peuple. Versailles n'est plus le centre du pouvoir.</div>
      <h4>Une femme engagée : Olympe de Gouges</h4>
      <p><strong>Olympe de Gouges</strong> naît à Montauban en 1748. Elle s'installe à Paris et devient autrice de pièces de théâtre.</p>
      <ul>
        <li>Elle écrit une pièce contre l'<strong>esclavage</strong>. Elle est jouée à Paris à la fin de l'année <strong>1789</strong>. Les partisans de l'esclavage protestent et la pièce est vite arrêtée.</li>
        <li>Elle publie des textes et des affiches pour proposer des réformes, comme de l'aide pour les pauvres.</li>
        <li>En <strong>1791</strong>, elle écrit la <strong>Déclaration des droits de la femme et de la citoyenne</strong>. Elle y affirme que la femme naît libre et égale à l'homme en droits.</li>
        <li>Elle critique les dirigeants de la Révolution. Elle est condamnée à mort et guillotinée en 1793.</li>
      </ul>
      <h4>Une autre figure : Théroigne de Méricourt</h4>
      <p><strong>Théroigne de Méricourt</strong> vient de la région de Liège, en Belgique actuelle. En 1789, elle suit presque chaque jour les débats de l'Assemblée. Elle ouvre un salon où l'on parle de politique. Plus tard, elle demande que les femmes puissent porter les armes pour défendre la Révolution.</p>
      <h4>Après 1789</h4>
      <p>Les femmes obtiennent quelques droits, comme celui de divorcer en 1792. Mais en 1793, leurs clubs politiques sont interdits. Les Françaises doivent attendre 1944 pour avoir le droit de vote.</p>
      <h4>Raconter la vie d'une personne</h4>
      <div class="exemple"><strong>Méthode.</strong> 1. Présente-la : nom, date, métier. 2. Explique ce qui se passe à son époque. 3. Raconte ce qu'elle fait, dans l'ordre. 4. Dis pourquoi elle est importante. Utilise des mots de temps : d'abord, ensuite, enfin.</div>
      <h4>Piège fréquent</h4>
      <p>La Déclaration d'Olympe de Gouges date de 1791. Ne la confonds pas avec celle du 26 août 1789.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Raconter la marche des 5 et 6 octobre 1789 et dire ce qu'elle change.</li>
        <li>Raconter la vie et l'action d'une femme pendant cette période.</li>
        <li>Expliquer quels droits manquaient aux femmes.</li>
      </ul>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["reperes-moyen-age","seigneurie-chateau","paysans-moyen-age"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["villes-moyen-age","eglise-moyen-age","art-roman-gothique","francois-ier"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["henri-iv","louis-xiv","societe-ordres"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["grandes-explorations","empires-coloniaux","traite-esclavage","echanges-colonies"]},
    {"id":"p5","label":"Période 5","dates":"Mai–Juin","themeIds":["france-avant-1789","annee-1789","ddhc-1789","femmes-1789"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["reperes-moyen-age","seigneurie-chateau","paysans-moyen-age","villes-moyen-age","eglise-moyen-age","art-roman-gothique","francois-ier","henri-iv","louis-xiv","societe-ordres","grandes-explorations","empires-coloniaux","traite-esclavage","echanges-colonies","france-avant-1789","annee-1789","ddhc-1789","femmes-1789"]}
  ]
};
