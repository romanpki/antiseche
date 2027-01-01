// Histoire CM2 (programme de cycle 3 : BO n°31 du 30 juillet 2020, encore en vigueur en CM2 en 2026-2027)
COURS["histoire"] = {
  label: "Histoire CM2",
  shortLabel: "Histoire",
  icon: "🏛️",
  level: "CM2",
  color: "histoire",
  cardClass: "histoire",
  themeClass: "histoire-theme",
  badgeClass: "badge-cm2-h",
  desc: "Temps de la République · Âge industriel · Guerres mondiales · Union européenne",
  themes: [
    {id: "methode-historien", title: "La frise, les sources et le récit historique", content: `
      <h4>Se repérer dans le temps</h4>
      <p>L'<strong>histoire</strong> étudie le passé des femmes et des hommes. Pour situer un fait, on utilise une <strong>frise chronologique</strong> : une ligne qui va du plus ancien, à gauche, au plus récent, à droite.</p>
      <ul>
        <li>Une <strong>décennie</strong> dure 10 ans, un <strong>siècle</strong> 100 ans, un <strong>millénaire</strong> 1 000 ans.</li>
        <li>Une frise a une <strong>échelle</strong>. Sur une frise de toute l'histoire, 1 cm peut représenter un siècle. Sur une frise de la guerre de 1914-1918, 1 cm peut représenter un mois.</li>
      </ul>
      <table><tr><th>Grande période</th><th>Début et fin</th></tr>
        <tr><td>Préhistoire</td><td>Des premiers humains à l'invention de l'écriture (vers 3300 avant J.-C.)</td></tr>
        <tr><td>Antiquité</td><td>Jusqu'à la fin de l'Empire romain d'Occident (476)</td></tr>
        <tr><td>Moyen Âge</td><td>De 476 à 1492</td></tr>
        <tr><td>Temps modernes</td><td>De 1492 à 1789</td></tr>
        <tr><td><strong>Époque contemporaine</strong></td><td>De 1789 à aujourd'hui : c'est le programme de CM2</td></tr>
      </table>
      <p>Ces dates ont été choisies par les historiens pour se repérer. Les changements réels sont souvent lents.</p>
      <h4>Trouver le siècle d'une année</h4>
      <div class="exemple">1892 : je prends le nombre de centaines, 18, et j'ajoute 1. 18 + 1 = 19, donc 1892 est au XIX<sup>e</sup> siècle. 1914 : 19 + 1 = 20, donc XX<sup>e</sup> siècle. Exception : une année qui finit par 00 termine le siècle. 1900 est la dernière année du XIX<sup>e</sup> siècle, et 2000 la dernière du XX<sup>e</sup>.</div>
      <h4>Les sources de l'historien</h4>
      <p>Une <strong>source</strong> est une trace du passé qui donne des informations : un texte de loi, une lettre, un journal, une photographie, une affiche, un objet, un bâtiment, un témoignage.</p>
      <p>Pour étudier un document :</p>
      <ul>
        <li>1. J'identifie le document : sa nature, son auteur, sa date, son sujet, son public.</li>
        <li>2. Je cherche le sens général, puis les informations utiles pour répondre à la question.</li>
        <li>3. Je cherche le <strong>point de vue</strong> de l'auteur : que veut-il faire croire ou ressentir ? Que ne dit-il pas ?</li>
        <li>4. Je compare avec une autre source.</li>
      </ul>
      <div class="exemple">Une affiche de 1916 montre un soldat souriant et demande de l'argent pour la guerre. Elle ne prouve pas que les soldats étaient heureux. Son message caché est : « Tout va bien, aidez-nous à gagner. » C'est de la <strong>propagande</strong>. Une lettre de soldat peut raconter autre chose.</div>
      <h4>Histoire ou fiction ?</h4>
      <p>Un <strong>récit historique</strong> raconte des faits vérifiés avec des sources. Il donne des dates, des lieux, et explique les causes et les conséquences. Une <strong>fiction</strong> (roman, film, bande dessinée) peut inventer des personnages et des dialogues, même quand l'époque est vraie.</p>
      <p>Le récit des historiens peut changer, car on découvre de nouvelles sources et on pose de nouvelles questions.</p>
      <div class="regle">Un document ne dit pas toujours toute la vérité. Je me demande toujours : qui parle, quand, à qui et pourquoi ?</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Ranger des faits dans l'ordre et trouver leur siècle.</li><li>Nommer les grandes périodes.</li><li>Présenter un document et dire son point de vue.</li><li>Distinguer un récit historique et une fiction.</li></ul>`},
    {id: "regimes", title: "De la Révolution à la République (1789-1870)", content: `
      <h4>L'idée principale</h4>
      <p>La République ne s'est pas installée d'un coup. Entre 1789 et 1870, la France change plusieurs fois de <strong>régime politique</strong>, c'est-à-dire de manière d'être gouvernée. Ces changements se font souvent dans la violence.</p>
      <h4>Les mots à savoir</h4>
      <ul>
        <li><strong>Monarchie</strong> : un roi est à la tête du pays. Il transmet le pouvoir à son héritier.</li>
        <li><strong>Empire</strong> : un empereur est à la tête du pays.</li>
        <li><strong>République</strong> : il n'y a ni roi ni empereur. Les dirigeants sont choisis par les citoyens, directement ou par leurs représentants.</li>
        <li><strong>Coup d'État</strong> : prise du pouvoir par la force, sans respecter les lois.</li>
        <li><strong>Suffrage</strong> : droit de vote. Le suffrage <em>censitaire</em> réserve le vote aux plus riches. Le suffrage <em>universel</em> le donne à tous les citoyens.</li>
      </ul>
      <h4>Les régimes qui se succèdent</h4>
      <table><tr><th>Dates</th><th>Régime</th><th>À retenir</th></tr>
        <tr><td>1789-1792</td><td>Fin de la monarchie absolue, puis monarchie constitutionnelle</td><td>Prise de la Bastille le 14 juillet 1789, Déclaration des droits de l'homme et du citoyen le 26 août 1789</td></tr>
        <tr><td>1792-1804</td><td>I<sup>re</sup> République</td><td>Monarchie abolie le 21 septembre 1792, Terreur (1793-1794), coup d'État de Bonaparte en 1799</td></tr>
        <tr><td>1804-1815</td><td>Premier Empire</td><td>Napoléon I<sup>er</sup>, Code civil (1804), défaite de Waterloo (1815)</td></tr>
        <tr><td>1815-1848</td><td>Retour des rois</td><td>Restauration, puis monarchie de Juillet après la révolution de 1830</td></tr>
        <tr><td>1848-1852</td><td>II<sup>e</sup> République</td><td>Suffrage universel masculin, abolition de l'esclavage</td></tr>
        <tr><td>1852-1870</td><td>Second Empire</td><td>Napoléon III, défaite contre la Prusse</td></tr>
        <tr><td>1870-1940</td><td>III<sup>e</sup> République</td><td>La République s'installe durablement</td></tr>
      </table>
      <p>Après la défaite de Napoléon en 1814, un roi était déjà revenu. Napoléon a repris le pouvoir pendant les Cent-Jours, en 1815, avant Waterloo.</p>
      <h4>Trois dates de lutte</h4>
      <ul>
        <li><strong>Juillet 1830</strong> : le roi Charles X limite les libertés. Les Parisiens se révoltent pendant trois jours, les « Trois Glorieuses ». Louis-Philippe devient roi. Le peintre Delacroix évoque cette révolution dans <em>La Liberté guidant le peuple</em>.</li>
        <li><strong>Février 1848</strong> : une nouvelle révolution chasse Louis-Philippe. La II<sup>e</sup> République donne le droit de vote à tous les hommes. Le décret du <strong>27 avril 1848</strong>, préparé par Victor Schœlcher, abolit définitivement l'esclavage dans les colonies. Les personnes esclaves avaient aussi lutté pour leur liberté.</li>
        <li><strong>4 septembre 1870</strong> : l'empereur Napoléon III vient d'être battu et capturé par les Prussiens à Sedan. La République est proclamée à Paris. En 1871, la France perd l'Alsace et une partie de la Lorraine.</li>
      </ul>
      <p>Au printemps 1871, des Parisiens se révoltent contre le gouvernement : c'est la <strong>Commune de Paris</strong>. L'armée l'écrase dans le sang.</p>
      <div class="regle">Attention au piège : Napoléon I<sup>er</sup> et Napoléon III sont deux personnes différentes. Napoléon III est le neveu de Napoléon I<sup>er</sup>. Il a été président de la II<sup>e</sup> République avant de faire un coup d'État le 2 décembre 1851.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Placer les régimes sur une frise.</li><li>Expliquer la différence entre monarchie, empire et république.</li><li>Dire ce qui se passe en 1792, 1830, 1848 et 1870.</li></ul>`},
    {id: "centenaire", title: "1892 : la République fête ses cent ans", content: `
      <h4>Pourquoi 1892 ?</h4>
      <p>La I<sup>re</sup> République est née en <strong>septembre 1792</strong>. Cent ans plus tard, le <strong>22 septembre 1892</strong>, la III<sup>e</sup> République célèbre cet anniversaire. Un centième anniversaire s'appelle un <strong>centenaire</strong>.</p>
      <p>En 1892, la République existe de nouveau depuis 22 ans seulement (1870). Elle a encore des adversaires : certains Français voudraient le retour d'un roi ou d'un empereur. La fête sert à montrer que la République est solide et à la faire aimer.</p>
      <h4>Comment fait-on la fête ?</h4>
      <ul>
        <li>À Paris, une cérémonie officielle a lieu au <strong>Panthéon</strong>, le monument où reposent des personnes honorées par la nation.</li>
        <li>Un défilé parcourt les rues, avec des chars décorés qui rappellent la Révolution.</li>
        <li>Les bâtiments sont décorés de drapeaux tricolores. On chante La Marseillaise.</li>
        <li>Dans les communes de France, il y a des banquets, des discours, des bals et des illuminations.</li>
      </ul>
      <h4>Les symboles républicains</h4>
      <p>Un <strong>symbole</strong> est un objet, une image ou un chant qui représente une idée. Beaucoup de Français ne savent pas encore bien lire : les symboles leur parlent directement.</p>
      <table><tr><th>Symbole</th><th>Origine</th><th>Sous la III<sup>e</sup> République</th></tr>
        <tr><td>Drapeau tricolore</td><td>Cocarde de 1789 : bleu et rouge de Paris, blanc du roi</td><td>Il flotte sur les bâtiments publics</td></tr>
        <tr><td>La Marseillaise</td><td>Chant écrit en 1792 par Rouget de Lisle</td><td>Hymne national en 1879</td></tr>
        <tr><td>14 juillet</td><td>Prise de la Bastille (1789) et fête de la Fédération (1790)</td><td>Fête nationale à partir de <strong>1880</strong></td></tr>
        <tr><td>Marianne</td><td>Femme coiffée d'un bonnet phrygien, signe de liberté</td><td>Son buste entre dans beaucoup de mairies</td></tr>
        <tr><td>Liberté, Égalité, Fraternité</td><td>Mots de la Révolution, devise en 1848</td><td>Inscrite sur les bâtiments publics</td></tr>
      </table>
      <p>On construit aussi des mairies et des écoles, et on élève des statues de la République sur les places. Une grande statue se trouve place de la République, à Paris.</p>
      <h4>Qui gouverne ?</h4>
      <p>Sous la III<sup>e</sup> République, les hommes votent pour élire les <strong>députés</strong>. Les députés et les sénateurs votent les lois. Ils élisent aussi le président de la République. En 1892, le président est <strong>Sadi Carnot</strong>. Les femmes ne votent pas encore.</p>
      <div class="exemple">Méthode pour étudier une image de fête républicaine : 1. Je lis le titre, l'auteur et la date. 2. Je décris les personnages, le lieu et le décor. 3. Je repère les symboles. 4. J'explique le message : ici, montrer un peuple uni autour de la République.</div>
      <div class="regle">Ne confonds pas : le 14 juillet rappelle 1789 et 1790. Le 22 septembre 1892 célèbre la naissance de la République en 1792.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Expliquer ce que fêtent les Français en 1892.</li><li>Nommer cinq symboles de la République et dire d'où ils viennent.</li><li>Décrire une image de cérémonie républicaine.</li></ul>`},
    {id: "ecole-ferry", title: "L'école primaire de Jules Ferry", content: `
      <h4>Avant Jules Ferry</h4>
      <p>Des écoles existent déjà. Depuis la loi Guizot de 1833, chaque commune de plus de 500 habitants doit avoir une école de garçons. Mais l'école est souvent payante et elle n'est pas obligatoire. Beaucoup d'enfants travaillent aux champs, à l'atelier ou à l'usine. Les filles sont moins souvent scolarisées que les garçons.</p>
      <h4>Les grandes lois scolaires</h4>
      <p><strong>Jules Ferry</strong> est ministre de l'Instruction publique. Il fait voter deux lois très importantes :</p>
      <table><tr><th>Date</th><th>L'école publique devient…</th><th>Ce que cela veut dire</th></tr>
        <tr><td>1881</td><td><strong>gratuite</strong></td><td>Les familles ne paient plus pour l'école primaire publique.</td></tr>
        <tr><td>1882</td><td><strong>obligatoire</strong></td><td>Tous les enfants, filles et garçons, doivent recevoir une instruction de 6 à 13 ans.</td></tr>
        <tr><td>1882</td><td><strong>laïque</strong></td><td>On n'y enseigne plus la religion. L'instruction morale et civique prend sa place.</td></tr>
      </table>
      <div class="exemple">Pour retenir : G.O.L. = Gratuite, Obligatoire, Laïque.</div>
      <h4>Pourquoi ces lois ?</h4>
      <ul>
        <li>Former des <strong>citoyens</strong> capables de lire, de s'informer et de voter.</li>
        <li>Faire aimer la République et la patrie.</li>
        <li>Donner à tous une langue commune : le français. Beaucoup d'enfants parlent à la maison breton, occitan, basque, corse ou d'autres langues. À l'école, elles sont souvent interdites.</li>
      </ul>
      <h4>Une école en 1900</h4>
      <ul>
        <li><strong>Les bâtiments</strong> : de nombreuses écoles neuves sont construites, souvent à côté de la mairie. Il y a fréquemment une entrée pour les filles et une pour les garçons.</li>
        <li><strong>La classe</strong> : pupitres en bois, encriers, plumes, tableau noir, poêle, cartes de France au mur. Sur les cartes, l'Alsace et la Lorraine perdues sont parfois colorées en violet, couleur du deuil.</li>
        <li><strong>Les maîtres</strong> : instituteurs et institutrices sont formés dans les écoles normales. On les surnomme plus tard les « hussards noirs de la République ».</li>
        <li><strong>Les programmes</strong> : morale et instruction civique, lecture, écriture, calcul, histoire et géographie de la France, sciences, gymnastique. Les filles apprennent la couture et les travaux du ménage.</li>
        <li><strong>L'examen</strong> : les meilleurs élèves passent le <strong>certificat d'études primaires</strong>.</li>
      </ul>
      <h4>Des progrès et des limites</h4>
      <p>Vers 1900, presque tous les jeunes savent lire et écrire. Mais certains enfants manquent encore l'école pour aider aux moissons. Filles et garçons sont séparés et n'apprennent pas tout à fait la même chose. Le collège et le lycée restent surtout réservés aux familles aisées. Dans les colonies, très peu d'enfants colonisés vont à l'école.</p>
      <div class="regle">Attention : Jules Ferry n'a pas inventé l'école. Il a rendu l'école primaire publique gratuite et laïque, et l'instruction obligatoire.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Citer et expliquer les trois mots : gratuite, obligatoire, laïque.</li><li>Comparer une classe de 1900 et la tienne (bâtiment, matériel, matières, élèves).</li><li>Expliquer pourquoi la République a besoin de l'école.</li></ul>`},
    {id: "libertes", title: "La conquête des libertés et la laïcité", content: `
      <h4>L'idée principale</h4>
      <p>Une <strong>liberté</strong> est la possibilité d'agir, de penser ou de s'exprimer dans le respect de la loi et des autres. Les libertés d'aujourd'hui n'ont pas toujours existé. Des femmes et des hommes se sont battus pour les obtenir.</p>
      <h4>Les grandes lois de liberté</h4>
      <table><tr><th>Date</th><th>Loi</th><th>Ce qu'elle permet</th></tr>
        <tr><td>1789</td><td>Déclaration des droits de l'homme et du citoyen</td><td>Elle affirme que les hommes naissent libres et égaux en droits.</td></tr>
        <tr><td>1881</td><td>Liberté de la presse</td><td>Publier un journal sans demander l'autorisation à l'État.</td></tr>
        <tr><td>1881</td><td>Liberté de réunion</td><td>Se réunir pour discuter, même de politique.</td></tr>
        <tr><td>1884</td><td>Liberté syndicale</td><td>Créer un syndicat pour défendre les travailleurs.</td></tr>
        <tr><td>1901</td><td>Liberté d'association</td><td>Fonder une association (sport, culture, aide…).</td></tr>
        <tr><td><strong>1905</strong></td><td>Séparation des Églises et de l'État</td><td>Croire ou ne pas croire ; l'État est neutre.</td></tr>
      </table>
      <h4>La loi de 1905</h4>
      <p>Avant 1905, l'État payait les prêtres, les pasteurs et les rabbins. La loi du <strong>9 décembre 1905</strong> change cela :</p>
      <ul>
        <li>La République garantit la <strong>liberté de conscience</strong> : chacun peut croire, ne pas croire ou changer de religion.</li>
        <li>Elle garantit aussi la <strong>liberté de culte</strong> : chacun peut pratiquer sa religion, si cela ne trouble pas l'ordre public.</li>
        <li>L'État ne reconnaît, ne paie et ne finance aucune religion.</li>
      </ul>
      <p>C'est la <strong>laïcité</strong>. À l'époque, la loi provoque de fortes disputes. Aujourd'hui, elle est une des bases de la vie en commun. Pour des raisons historiques, l'Alsace et la Moselle, allemandes en 1905, ont gardé des règles particulières.</p>
      <h4>Un exemple de combat : l'affaire Dreyfus</h4>
      <p>En <strong>1894</strong>, le capitaine Alfred <strong>Dreyfus</strong> est condamné pour espionnage. Il est innocent. Il est accusé à tort, dans un climat d'<strong>antisémitisme</strong>, c'est-à-dire de haine contre les Juifs. En 1898, l'écrivain Émile <strong>Zola</strong> prend sa défense dans un journal avec un article célèbre : « J'accuse… ! ». La France se divise. Dreyfus est reconnu innocent en <strong>1906</strong>. Cette affaire montre l'importance d'une presse libre et d'une justice juste.</p>
      <h4>Des libertés avec des limites</h4>
      <p>Être libre ne veut pas dire faire tout ce que l'on veut. La loi interdit par exemple l'injure, le mensonge qui salit une personne et les paroles racistes ou antisémites.</p>
      <p>Les libertés peuvent aussi disparaître. Entre 1940 et 1944, le régime de Vichy supprime les élections libres, contrôle la presse et interdit les syndicats indépendants. Il faut donc toujours les protéger.</p>
      <div class="regle">Une liberté s'arrête là où elle nuit aux autres. C'est la loi, votée par les représentants des citoyens, qui fixe les limites.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Citer trois libertés et la date d'une loi.</li><li>Expliquer la loi de 1905 avec tes mots.</li><li>Raconter l'affaire Dreyfus en quelques phrases.</li></ul>`},
    {id: "vote-femmes", title: "Le droit de vote et les droits des femmes", content: `
      <h4>Une longue conquête</h4>
      <p>Aujourd'hui, toutes les citoyennes et tous les citoyens français peuvent voter à partir de 18 ans. Il a fallu plus de 150 ans pour y arriver.</p>
      <table><tr><th>Date</th><th>Qui peut voter ?</th></tr>
        <tr><td>1791</td><td>Les hommes qui paient assez d'impôts : c'est le suffrage censitaire.</td></tr>
        <tr><td><strong>1848</strong></td><td>Tous les hommes de 21 ans et plus : c'est le suffrage universel <strong>masculin</strong>.</td></tr>
        <tr><td><strong>1944</strong></td><td>Les femmes obtiennent le droit de voter et d'être élues.</td></tr>
        <tr><td><strong>1945</strong></td><td>Les femmes votent pour la première fois, aux élections municipales du 29 avril.</td></tr>
        <tr><td>1974</td><td>L'âge de la majorité et du vote passe de 21 à 18 ans.</td></tr>
      </table>
      <p>Dans les colonies, la plupart des habitants colonisés n'ont pas eu les mêmes droits politiques que les citoyens français avant les années 1940 et 1950.</p>
      <h4>Les femmes luttent pour leurs droits</h4>
      <ul>
        <li><strong>Olympe de Gouges</strong> écrit en 1791 une <em>Déclaration des droits de la femme et de la citoyenne</em>.</li>
        <li><strong>Hubertine Auclert</strong> réclame le droit de vote à la fin du XIX<sup>e</sup> siècle. Les femmes qui demandent ce droit s'appellent des <strong>suffragistes</strong> ou des suffragettes.</li>
        <li><strong>Louise Weiss</strong> organise des actions dans les années 1930.</li>
        <li>Pendant les deux guerres mondiales, les femmes jouent un rôle immense : usines, champs, hôpitaux, Résistance.</li>
      </ul>
      <h4>L'égalité avance aussi après 1944</h4>
      <ul>
        <li><strong>1946</strong> : la Constitution affirme que la loi garantit à la femme, dans tous les domaines, des droits égaux à ceux de l'homme.</li>
        <li><strong>1965</strong> : une femme mariée peut travailler et ouvrir un compte en banque sans l'accord de son mari.</li>
        <li><strong>1972</strong> : une loi prévoit l'égalité de salaire entre femmes et hommes pour un même travail.</li>
        <li><strong>1975</strong> : toutes les écoles publiques doivent accueillir ensemble filles et garçons. C'est la mixité.</li>
        <li><strong>2000</strong> : une loi favorise la <strong>parité</strong>, c'est-à-dire autant de femmes que d'hommes parmi les candidats.</li>
      </ul>
      <p>La loi dit l'égalité, mais elle n'est pas complètement réalisée. En moyenne, les femmes gagnent encore moins que les hommes. On continue donc d'agir.</p>
      <h4>Des droits, mais aussi des devoirs</h4>
      <p>Le citoyen a des <strong>droits</strong> : voter, être élu, s'exprimer, s'associer. Il a aussi des <strong>devoirs</strong> : respecter la loi et les autres, payer ses impôts, participer à la défense du pays si nécessaire. Voter est un droit et un <strong>devoir civique</strong> : en France, ce n'est pas une obligation punie par la loi.</p>
      <div class="regle">Le piège : 1848 n'est pas le suffrage universel complet. La moitié des adultes, les femmes, reste exclue. Il faut attendre 1944, et le premier vote a lieu en 1945.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Comparer le vote en 1791, en 1848 et en 1945.</li><li>Expliquer « suffrage universel » et « parité ».</li><li>Montrer, avec deux exemples, que les droits des femmes sont une conquête.</li></ul>`},
    {id: "colonisation", title: "La République et les colonies", content: `
      <h4>Qu'est-ce que coloniser ?</h4>
      <p>Une <strong>colonie</strong> est un territoire dominé par un autre pays, souvent lointain. Ce pays s'appelle la <strong>métropole</strong>. Coloniser, c'est prendre le contrôle d'un territoire et de ses habitants, le plus souvent par la force.</p>
      <p>La France avait déjà des colonies avant la Révolution, par exemple la Guadeloupe, la Martinique et La Réunion. Au XIX<sup>e</sup> siècle commence une <strong>nouvelle colonisation</strong>, surtout en Afrique et en Asie.</p>
      <h4>Quelques repères</h4>
      <ul>
        <li><strong>1830</strong> : début de la conquête de l'Algérie.</li>
        <li><strong>À partir de 1880</strong> : la III<sup>e</sup> République conquiert de vastes territoires : Tunisie, Afrique de l'Ouest, Afrique centrale, Madagascar, Indochine (en Asie).</li>
        <li><strong>1912</strong> : le Maroc passe en partie sous le contrôle de la France.</li>
        <li>Au début du XX<sup>e</sup> siècle, la France possède le deuxième empire colonial du monde, après celui du Royaume-Uni.</li>
      </ul>
      <h4>Pourquoi la France colonise-t-elle ?</h4>
      <ul>
        <li><strong>Raisons économiques</strong> : obtenir des matières premières (caoutchouc, coton, arachide, minerais) et vendre les produits des usines françaises.</li>
        <li><strong>Raisons politiques</strong> : être plus puissant que les pays rivaux, comme le Royaume-Uni et l'Allemagne.</li>
        <li><strong>Une idée fausse</strong> : des Européens se croyaient supérieurs. Ils disaient vouloir « civiliser » les autres peuples. Cette idée raciste servait à justifier la domination.</li>
      </ul>
      <p>Jules Ferry défend la colonisation. D'autres, comme Georges <strong>Clemenceau</strong>, le critiquent à l'Assemblée en 1885.</p>
      <h4>La vie dans les colonies</h4>
      <ul>
        <li>Des peuples résistent. Les guerres de conquête font de nombreux morts.</li>
        <li>Des terres sont prises aux habitants et données à des colons.</li>
        <li>Les habitants colonisés n'ont pas les mêmes droits que les citoyens français. Ils peuvent recevoir des punitions spéciales et être obligés de travailler.</li>
        <li>Des routes, des ports, des chemins de fer, quelques écoles et hôpitaux sont construits. Ils servent d'abord aux intérêts de la métropole, et des ouvriers forcés meurent sur certains chantiers.</li>
      </ul>
      <div class="exemple">Un paradoxe : la République proclame « Liberté, Égalité, Fraternité », mais elle refuse l'égalité aux peuples colonisés.</div>
      <h4>La fin des colonies</h4>
      <p>Après la Seconde Guerre mondiale, les peuples colonisés obtiennent leur indépendance : c'est la <strong>décolonisation</strong>. La plupart des colonies françaises d'Afrique deviennent indépendantes en 1960. L'Algérie devient indépendante en <strong>1962</strong>, après une guerre longue et très violente commencée en 1954. L'Indochine avait aussi connu une guerre, de 1946 à 1954.</p>
      <p>Cette histoire explique une partie des liens actuels entre la France et de nombreux pays, et l'histoire de nombreuses familles françaises.</p>
      <div class="regle">Ne confonds pas colonisation et esclavage. L'esclavage a été aboli en 1848 dans les colonies françaises. Mais des habitants colonisés ont encore subi le travail forcé, aboli en 1946.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Définir colonie et métropole.</li><li>Situer sur une carte l'Algérie, l'Afrique de l'Ouest, Madagascar et l'Indochine.</li><li>Expliquer deux raisons de la colonisation et deux conséquences pour les habitants.</li></ul>`},
    {id: "ve-republique", title: "La République depuis 1940", content: `
      <h4>La République interrompue</h4>
      <p>En <strong>juillet 1940</strong>, après la défaite contre l'Allemagne nazie, la III<sup>e</sup> République disparaît. Le maréchal Pétain dirige un régime autoritaire, l'<strong>État français</strong>, installé à Vichy. La devise devient « Travail, Famille, Patrie ». Les libertés sont supprimées. La République est rétablie à la Libération, en 1944.</p>
      <h4>La IV<sup>e</sup> République (1946-1958)</h4>
      <ul>
        <li>Les femmes et les hommes votent.</li>
        <li>De nouveaux <strong>droits sociaux</strong> protègent les habitants. La <strong>Sécurité sociale</strong>, créée en 1945, aide à payer les soins et les retraites.</li>
        <li>Le pays se reconstruit et se modernise.</li>
        <li>Les gouvernements changent très souvent. La guerre d'Algérie provoque une grave crise en 1958.</li>
      </ul>
      <h4>La V<sup>e</sup> République (depuis 1958)</h4>
      <p>Le général <strong>de Gaulle</strong> revient au pouvoir. Une nouvelle <strong>Constitution</strong> est approuvée par référendum en <strong>1958</strong>. C'est encore la nôtre. Une Constitution est le texte qui fixe les règles de fonctionnement de l'État.</p>
      <ul>
        <li>Le président de la République a un rôle important.</li>
        <li>Depuis une réforme de <strong>1962</strong>, il est élu directement par les citoyens.</li>
        <li>Son mandat dure <strong>5 ans</strong> (7 ans avant la réforme de 2000).</li>
        <li>Le Parlement (Assemblée nationale et Sénat) vote les lois.</li>
      </ul>
      <p>Un <strong>référendum</strong> est un vote où les citoyens répondent par oui ou par non à une question.</p>
      <h4>Des droits toujours en discussion</h4>
      <table><tr><th>Date</th><th>Changement</th></tr>
        <tr><td>1968</td><td>En mai, étudiants et ouvriers manifestent et font grève. Ils demandent plus de libertés et de meilleurs salaires.</td></tr>
        <tr><td>1974</td><td>La majorité passe à 18 ans.</td></tr>
        <tr><td>1981</td><td>La peine de mort est abolie. Le ministre Robert Badinter défend cette loi.</td></tr>
        <tr><td>2005</td><td>Une loi renforce les droits des personnes handicapées, notamment à l'école.</td></tr>
        <tr><td>2013</td><td>Le mariage est ouvert aux couples de même sexe.</td></tr>
      </table>
      <p>La Constitution peut être modifiée. Les citoyens peuvent proposer, débattre, manifester et voter pour faire changer les lois.</p>
      <h4>Les cinq Républiques</h4>
      <table><tr><th>République</th><th>Dates</th></tr>
        <tr><td>I<sup>re</sup></td><td>1792-1804</td></tr>
        <tr><td>II<sup>e</sup></td><td>1848-1852</td></tr>
        <tr><td>III<sup>e</sup></td><td>1870-1940</td></tr>
        <tr><td>IV<sup>e</sup></td><td>1946-1958</td></tr>
        <tr><td>V<sup>e</sup></td><td>depuis 1958</td></tr>
      </table>
      <div class="regle">La plus longue des cinq Républiques est, pour l'instant, la III<sup>e</sup> : 70 ans (1940 - 1870 = 70).</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Placer les cinq Républiques sur une frise.</li><li>Dire pourquoi la République disparaît entre 1940 et 1944.</li><li>Expliquer les mots Constitution et référendum.</li><li>Donner un exemple de droit obtenu sous la V<sup>e</sup> République.</li></ul>`},
    {id: "democratie-droits-devoirs", title: "La démocratie, des droits et des devoirs", content: `
      <h4>République et démocratie</h4>
      <p>Dans une <strong>démocratie</strong>, le pouvoir vient du peuple. Les citoyens choisissent leurs dirigeants par des élections libres, et la loi protège les libertés de chacun.</p>
      <p>Les deux mots ne veulent pas dire la même chose. Le Royaume-Uni a un roi, et c'est une démocratie. Au contraire, certaines républiques dans le monde sont des dictatures. La France d'aujourd'hui est à la fois une république et une démocratie.</p>
      <h4>Une démocratie construite peu à peu</h4>
      <p>La France a connu cinq Républiques. La démocratie y a progressé par étapes, et elle a parfois reculé.</p>
      <table><tr><th>Date</th><th>Étape</th></tr>
        <tr><td>1789</td><td>La Déclaration des droits de l'homme et du citoyen affirme la liberté et l'égalité en droits.</td></tr>
        <tr><td>1848</td><td>Tous les citoyens hommes peuvent voter.</td></tr>
        <tr><td>1881</td><td>La presse est libre.</td></tr>
        <tr><td>1905</td><td>L'État est séparé des Églises.</td></tr>
        <tr><td>1940-1944</td><td>Recul : le régime de Vichy supprime les libertés.</td></tr>
        <tr><td>1944</td><td>Les femmes obtiennent le droit de vote.</td></tr>
        <tr><td>1974</td><td>On peut voter dès 18 ans.</td></tr>
      </table>
      <h4>Des droits</h4>
      <ul>
        <li>Des <strong>libertés</strong> : s'exprimer, se réunir, croire ou ne pas croire, circuler.</li>
        <li>Des <strong>droits politiques</strong> : voter, se présenter à une élection.</li>
        <li>Des <strong>droits sociaux</strong> : aller à l'école, être soigné, faire grève, se syndiquer.</li>
      </ul>
      <h4>Des devoirs</h4>
      <p>Un <strong>devoir</strong> est ce que l'on doit faire pour que la vie en commun soit possible.</p>
      <table><tr><th>Devoir</th><th>Pourquoi ?</th></tr>
        <tr><td>Respecter la loi et les autres</td><td>Pour que les droits de chacun soient protégés</td></tr>
        <tr><td>Payer ses impôts</td><td>Pour financer les écoles, les hôpitaux, les routes, la police</td></tr>
        <tr><td>Voter (devoir civique)</td><td>Pour participer aux choix du pays. En France, on n'est pas puni si l'on ne vote pas.</td></tr>
        <tr><td>Porter secours à une personne en danger</td><td>Pour protéger la vie : un adulte doit au moins appeler les secours</td></tr>
        <tr><td>Être juré si l'on est tiré au sort</td><td>Pour juger, avec des juges, les crimes les plus graves</td></tr>
        <tr><td>Participer à la défense du pays si nécessaire</td><td>Pour protéger la nation</td></tr>
      </table>
      <p>Un enfant a aussi des droits et des devoirs : il a le droit d'être instruit et protégé, et il doit respecter les règles de l'école.</p>
      <h4>Des droits toujours questionnés</h4>
      <p>Une démocratie continue de discuter. Voici des questions d'aujourd'hui :</p>
      <ul>
        <li>Jusqu'où va la liberté d'expression sur les réseaux sociaux ?</li>
        <li>Comment obtenir une vraie égalité entre les femmes et les hommes ?</li>
        <li>Faut-il pouvoir voter à 16 ans, comme en Autriche ?</li>
        <li>Comment donner envie de voter à ceux qui s'abstiennent ? <strong>S'abstenir</strong>, c'est ne pas aller voter.</li>
      </ul>
      <p>Les citoyens en débattent, et leurs représentants peuvent changer la loi.</p>
      <div class="exemple">Un même sujet, un droit et un devoir : j'ai le droit de donner mon avis, et j'ai le devoir de ne pas insulter les autres.</div>
      <div class="regle">Ne confonds pas un droit et un devoir. Un droit, c'est ce que la loi me permet ou me garantit. Un devoir, c'est ce que je dois faire.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Définir démocratie.</li><li>Citer trois droits et trois devoirs du citoyen.</li><li>Montrer, avec deux dates, que les droits ont été conquis peu à peu.</li><li>Donner un exemple de droit encore discuté aujourd'hui.</li></ul>`},
    {id: "energies-machines", title: "Énergies et machines de l'âge industriel", content: `
      <h4>L'âge industriel, c'est quoi ?</h4>
      <p>Avant, on fabriquait surtout les objets à la main, à la maison ou dans un petit atelier. Avec l'<strong>industrialisation</strong>, on produit en grande quantité avec des machines, dans des usines. Ce changement commence en Angleterre à la fin du XVIII<sup>e</sup> siècle. Il se développe en France surtout <strong>après 1830</strong>. Il dure très longtemps et transforme peu à peu tout le pays.</p>
      <p>L'industrialisation touche tous les secteurs : le textile, les métaux, les mines, les transports, la chimie, l'alimentation (sucre, conserves), le commerce et l'agriculture.</p>
      <h4>Le charbon et la vapeur</h4>
      <p>Avant les machines, on utilisait la force des humains, des animaux, du vent et de l'eau. Au XIX<sup>e</sup> siècle, le <strong>charbon</strong>, aussi appelé <em>houille</em>, devient la grande source d'énergie.</p>
      <div class="exemple">Fonctionnement de la machine à vapeur : on brûle du charbon → l'eau chauffe → elle se transforme en vapeur → la vapeur pousse un piston → le mouvement fait tourner des roues ou des machines.</div>
      <p>L'Écossais <strong>James Watt</strong> améliore beaucoup la machine à vapeur à partir de 1769. Elle fait fonctionner :</p>
      <ul>
        <li>les pompes et les ascenseurs des mines ;</li>
        <li>les métiers à tisser et les machines à filer dans le textile ;</li>
        <li>les marteaux-pilons et les souffleries de la <strong>métallurgie</strong>, l'industrie des métaux ;</li>
        <li>les locomotives et les bateaux.</li>
      </ul>
      <h4>Le chemin de fer</h4>
      <p>La première ligne française ouvre en <strong>1827</strong> près de Saint-Étienne. Elle transporte du charbon, d'abord avec des chevaux. Le réseau s'étend surtout après 1840. Le train transporte vite et loin les marchandises, les voyageurs, le courrier et les journaux. Il demande beaucoup de fer et de charbon : il fait donc travailler les mines et les usines.</p>
      <h4>Le pétrole et l'électricité</h4>
      <p>À la fin du XIX<sup>e</sup> siècle, de nouvelles énergies arrivent :</p>
      <ul>
        <li>L'<strong>électricité</strong> éclaire les villes et fait tourner des moteurs, des tramways et le métro. L'ampoule d'Edison date de 1879.</li>
        <li>Le <strong>pétrole</strong> sert d'abord à l'éclairage. Il donne ensuite l'essence des moteurs d'automobiles et d'avions.</li>
      </ul>
      <p>Au XX<sup>e</sup> siècle, le pétrole prend peu à peu la première place.</p>
      <table><tr><th>Période</th><th>Énergies principales</th><th>Exemples</th></tr>
        <tr><td>Avant 1800</td><td>Muscles, eau, vent, bois</td><td>Moulin, charrette</td></tr>
        <tr><td>XIX<sup>e</sup> siècle</td><td>Charbon</td><td>Locomotive à vapeur</td></tr>
        <tr><td>XX<sup>e</sup> siècle</td><td>Électricité, pétrole</td><td>Métro, automobile</td></tr>
      </table>
      <h4>Les conséquences sur l'environnement</h4>
      <p>Les cheminées rejettent des fumées noires. Des rivières sont polluées. Les mines creusent le sol et laissent des collines de déchets, les <strong>terrils</strong>. Le charbon et le pétrole rejettent aussi du dioxyde de carbone, un gaz qui contribue au réchauffement climatique.</p>
      <div class="regle">Attention : une énergie ne remplace pas une autre en un jour. Le charbon est encore très utilisé quand le pétrole se développe.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Expliquer le principe de la machine à vapeur.</li><li>Dire à quoi servent le charbon, puis le pétrole.</li><li>Expliquer pourquoi le train change la vie des Français.</li></ul>`},
    {id: "travail", title: "Le travail à la mine, à l'usine et au grand magasin", content: `
      <h4>La mine</h4>
      <p>Les mineurs extraient le charbon sous terre, par exemple dans le Nord, le Pas-de-Calais, en Lorraine ou autour de Saint-Étienne.</p>
      <ul>
        <li>Ils descendent dans un puits et creusent des <strong>galeries</strong>.</li>
        <li>Le travail est dur : chaleur, bruit, poussière, obscurité.</li>
        <li>Il est dangereux : éboulements, inondations, maladies des poumons et <strong>coups de grisou</strong>. Le grisou est un gaz qui peut exploser.</li>
        <li>En <strong>1906</strong>, la catastrophe de <strong>Courrières</strong>, dans le Pas-de-Calais, tue plus de 1 000 mineurs.</li>
        <li>Les familles vivent souvent dans des <strong>corons</strong>, des rangées de maisons construites par la compagnie minière.</li>
      </ul>
      <h4>L'usine et l'atelier</h4>
      <p>Dans un <strong>atelier</strong>, quelques ouvriers ou artisans travaillent souvent à la main. À Lyon, les <strong>canuts</strong> tissent la soie dans leur atelier. Ils se révoltent en 1831 et en 1834 pour être mieux payés. Dans une <strong>usine</strong>, des centaines d'ouvriers travaillent avec des machines. Chacun fait une petite partie du travail : c'est la <strong>division du travail</strong>.</p>
      <ul>
        <li>Les journées durent souvent 12 heures ou plus au milieu du XIX<sup>e</sup> siècle.</li>
        <li>Les salaires sont faibles. Les femmes sont payées moins que les hommes, et les enfants encore moins.</li>
        <li>Le règlement est sévère : un retard peut coûter une amende.</li>
        <li>Au début du XX<sup>e</sup> siècle apparaît le <strong>travail à la chaîne</strong> : l'objet avance, et chaque ouvrier répète le même geste.</li>
      </ul>
      <p>Une grande usine célèbre est celle de la famille Schneider, au <strong>Creusot</strong>, qui fabrique des locomotives et de l'acier.</p>
      <h4>Le grand magasin</h4>
      <p>L'usine produit beaucoup : il faut vendre beaucoup. À Paris, <strong>Le Bon Marché</strong> se transforme en grand magasin à partir de 1852. D'autres suivent dans les grandes villes.</p>
      <ul>
        <li>On y trouve de nombreux rayons, des vitrines, des prix affichés et l'entrée libre.</li>
        <li>De nombreuses vendeuses et de nombreux vendeurs y travaillent. Leurs journées sont longues et surveillées.</li>
        <li>Les clients sont surtout des <strong>bourgeois</strong>, des personnes assez riches.</li>
      </ul>
      <h4>Lutter pour de meilleures conditions</h4>
      <p>Les ouvriers s'organisent. Ils font <strong>grève</strong> : ils arrêtent le travail pour obtenir quelque chose. Peu à peu, des lois les protègent :</p>
      <table><tr><th>Date</th><th>Progrès</th></tr>
        <tr><td>1841</td><td>Travail interdit avant 8 ans dans les grandes fabriques</td></tr>
        <tr><td>1864</td><td>La grève n'est plus un délit</td></tr>
        <tr><td>1874</td><td>Travail interdit avant 12 ans, avec des exceptions</td></tr>
        <tr><td>1884</td><td>Les syndicats sont autorisés</td></tr>
        <tr><td>1906</td><td>Un jour de repos par semaine</td></tr>
        <tr><td>1919</td><td>Journée de 8 heures</td></tr>
        <tr><td>1936</td><td>Semaine de 40 heures et deux semaines de congés payés (Front populaire)</td></tr>
      </table>
      <div class="exemple">Calcul : une journée de 12 heures, 6 jours par semaine, fait 72 heures de travail. En 1936, la loi fixe 40 heures.</div>
      <div class="regle">Un <strong>syndicat</strong> est une association de travailleurs qui défend leurs droits. Un patron est le propriétaire ou le dirigeant de l'entreprise.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Décrire le travail d'un mineur et ses dangers.</li><li>Comparer un atelier, une usine et un grand magasin.</li><li>Citer trois progrès obtenus par les travailleurs.</li></ul>`},
    {id: "ville-industrielle", title: "La ville industrielle", content: `
      <h4>Des villes qui grandissent vite</h4>
      <p>Au XIX<sup>e</sup> siècle, des usines s'installent près des mines, des rivières, des gares et des villes. Elles ont besoin de bras. Des paysans quittent leur village pour y travailler. Ce départ des campagnes vers les villes s'appelle l'<strong>exode rural</strong>. Des travailleurs arrivent aussi de l'étranger, par exemple de Belgique et d'Italie.</p>
      <p>Lille, Roubaix, Saint-Étienne, Mulhouse, Lyon ou Paris grandissent beaucoup. Vers <strong>1931</strong>, pour la première fois, environ la moitié des Français vivent en ville. Ensuite, les citadins deviennent les plus nombreux.</p>
      <h4>Des quartiers très différents</h4>
      <table><tr><th>Quartiers ouvriers</th><th>Quartiers bourgeois</th></tr>
        <tr><td>Près des usines, souvent en périphérie ou en banlieue</td><td>Dans les beaux quartiers, loin des fumées</td></tr>
        <tr><td>Logements petits, sombres, trop remplis</td><td>Grands appartements ou maisons avec plusieurs pièces</td></tr>
        <tr><td>Eau à la fontaine, toilettes partagées</td><td>Peu à peu : eau courante, gaz, électricité</td></tr>
        <tr><td>Maladies fréquentes, comme la tuberculose et le choléra</td><td>Domestiques, loisirs, théâtre</td></tr>
      </table>
      <p>Certains patrons construisent des logements pour leurs ouvriers : ce sont les <strong>cités ouvrières</strong>. À Guise, dans l'Aisne, Jean-Baptiste Godin bâtit à partir de 1859 le <strong>Familistère</strong>, avec des logements clairs, une école et un théâtre.</p>
      <h4>La ville se transforme</h4>
      <p>Sous Napoléon III, le préfet <strong>Haussmann</strong> dirige de grands travaux à Paris, entre 1853 et 1870 :</p>
      <ul>
        <li>de larges avenues remplacent de nombreuses rues étroites ;</li>
        <li>on crée des égouts, des conduites d'eau et des parcs ;</li>
        <li>on construit des immeubles en pierre, des gares et des marchés ;</li>
        <li>des habitants pauvres doivent partir, car les loyers deviennent trop chers.</li>
      </ul>
      <p>D'autres villes font aussi de grands travaux. L'architecture utilise le fer et le verre : gares, halles, grands magasins. La <strong>tour Eiffel</strong> est construite pour l'Exposition universelle de <strong>1889</strong>. Le métro de Paris ouvre en 1900.</p>
      <h4>Lire un paysage de ville industrielle</h4>
      <div class="exemple">Sur une gravure, cherche : 1. les hautes cheminées et leur fumée ; 2. les grands bâtiments des usines ; 3. la voie ferrée ou le canal ; 4. les maisons ouvrières serrées ; 5. ce qui manque, par exemple les arbres.</div>
      <p>La pollution salit l'air, les murs et les rivières. Elle est mauvaise pour la santé.</p>
      <h4>Que reste-t-il aujourd'hui ?</h4>
      <p>Beaucoup d'usines et de mines ont fermé. On transforme parfois les anciens bâtiments en musées, en logements ou en bureaux. Le bassin minier du Nord et du Pas-de-Calais est inscrit au patrimoine mondial de l'UNESCO depuis 2012.</p>
      <div class="regle">Le piège : l'exode rural n'est pas un départ à l'étranger. C'est un déplacement des campagnes vers les villes.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Expliquer pourquoi les villes grandissent.</li><li>Comparer un quartier ouvrier et un quartier bourgeois.</li><li>Repérer sur une image les éléments d'une ville industrielle.</li></ul>`},
    {id: "monde-rural", title: "Le monde rural à l'âge industriel", content: `
      <h4>Une France de paysans</h4>
      <p>Le mot <strong>rural</strong> veut dire « de la campagne ». Vers 1850, environ trois Français sur quatre vivent à la campagne. Beaucoup sont paysans. Certains possèdent leur terre, d'autres la louent ou travaillent pour un propriétaire.</p>
      <h4>La vie au village</h4>
      <ul>
        <li>On mange surtout ce que la ferme produit : pain, soupe, légumes, lait, un peu de viande.</li>
        <li>Toute la famille travaille, y compris les enfants.</li>
        <li>On s'éclaire à la bougie ou à la lampe à huile, puis au pétrole. L'électricité arrive lentement, surtout au XX<sup>e</sup> siècle.</li>
        <li>Le village compte de nombreux artisans : forgeron, sabotier, meunier, charron (qui fabrique des roues).</li>
        <li>L'hiver, des paysans travaillent aussi chez eux pour des marchands, par exemple au tissage.</li>
      </ul>
      <h4>L'industrie change la campagne</h4>
      <table><tr><th>Avant</th><th>Changements progressifs</th></tr>
        <tr><td>Faucille et faux pour couper le blé</td><td>Faucheuse et moissonneuse tirées par des chevaux</td></tr>
        <tr><td>Fléau pour séparer les grains de l'épi</td><td>Batteuse, souvent actionnée par la vapeur</td></tr>
        <tr><td>Araire ou charrue simple</td><td>Charrue en métal plus efficace</td></tr>
        <tr><td>Fumier des animaux</td><td>Engrais chimiques en plus</td></tr>
        <tr><td>Chemins de terre</td><td>Routes, canaux et chemin de fer</td></tr>
      </table>
      <p>Avec le <strong>train</strong>, les paysans vendent plus loin leur lait, leurs fruits, leur vin ou leurs animaux. Des régions se spécialisent. Le Languedoc, par exemple, produit surtout du vin. Les journaux, les objets fabriqués en usine et les idées nouvelles arrivent aussi plus vite.</p>
      <h4>Des difficultés</h4>
      <ul>
        <li>Les machines coûtent cher. Les petits paysans ne peuvent pas toutes les acheter.</li>
        <li>Il faut moins de bras pour les mêmes travaux.</li>
        <li>Les artisans ruraux souffrent de la concurrence des usines.</li>
        <li>À partir des années 1860, un minuscule insecte, le <strong>phylloxéra</strong>, détruit une grande partie des vignes.</li>
        <li>Le blé venu d'Amérique fait baisser les prix.</li>
      </ul>
      <p>Des familles partent donc vers les villes : c'est l'<strong>exode rural</strong>. Il continue au XX<sup>e</sup> siècle. Après 1945, le tracteur devient courant et le nombre de paysans baisse très vite.</p>
      <h4>Un changement lent et inégal</h4>
      <p>Toutes les campagnes ne changent pas au même rythme. Les grandes fermes des plaines du Nord et du Bassin parisien s'équipent plus tôt. Dans beaucoup de montagnes et de petites fermes, on travaille encore à la main au début du XX<sup>e</sup> siècle.</p>
      <div class="exemple">Chaîne de causes : machine à battre → moins d'ouvriers agricoles nécessaires → départ vers la ville → usines qui embauchent → villes qui grandissent.</div>
      <div class="regle">Attention : au XIX<sup>e</sup> siècle, la France industrielle reste encore un pays très rural. Les villes ne deviennent majoritaires que vers 1931.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Décrire la vie dans un village du XIX<sup>e</sup> siècle.</li><li>Citer trois machines ou techniques nouvelles.</li><li>Expliquer le lien entre machines, train et exode rural.</li></ul>`},
    {id: "premiere-guerre", title: "La Première Guerre mondiale (1914-1918)", content: `
      <h4>Pourquoi la guerre éclate-t-elle ?</h4>
      <p>En 1914, les grands pays d'Europe sont rivaux. Ils veulent des territoires et des colonies, et ils ont de grandes armées. Ils ont formé deux groupes d'alliés :</p>
      <ul>
        <li>la <strong>Triple-Entente</strong> : France, Royaume-Uni, Russie ;</li>
        <li>la <strong>Triple-Alliance</strong> : Allemagne, Autriche-Hongrie, Italie. L'Italie changera de camp en 1915.</li>
      </ul>
      <p>Le <strong>28 juin 1914</strong>, l'archiduc François-Ferdinand, héritier d'Autriche-Hongrie, est assassiné à <strong>Sarajevo</strong>. Par le jeu des alliances, presque toute l'Europe entre en guerre en quelques semaines.</p>
      <h4>Les grandes étapes</h4>
      <table><tr><th>Date</th><th>Événement</th></tr>
        <tr><td>Août 1914</td><td>Début de la guerre. Les Allemands entrent en Belgique et en France.</td></tr>
        <tr><td>Septembre 1914</td><td>Bataille de la Marne : l'avancée allemande vers Paris est arrêtée.</td></tr>
        <tr><td>1915-1917</td><td>Guerre de tranchées. Le front bouge très peu.</td></tr>
        <tr><td><strong>1916</strong></td><td><strong>Bataille de Verdun</strong>, de février à décembre : environ 300 000 soldats français et allemands morts ou disparus. Bataille de la Somme.</td></tr>
        <tr><td>1917</td><td>Les États-Unis entrent en guerre avec la France et ses alliés. Une révolution éclate en Russie, qui quitte la guerre l'année suivante.</td></tr>
        <tr><td><strong>11 novembre 1918</strong></td><td>Armistice signé près de Rethondes, dans l'Oise : les combats s'arrêtent.</td></tr>
      </table>
      <h4>Une guerre mondiale</h4>
      <p>On se bat surtout en Europe, mais aussi au Proche-Orient, en Afrique et sur les mers. Des soldats et des travailleurs viennent des colonies, notamment d'Afrique du Nord, d'Afrique de l'Ouest, d'Indochine et des Antilles.</p>
      <h4>La vie des soldats</h4>
      <p>Les soldats français sont surnommés les <strong>poilus</strong>. Ils vivent dans des <strong>tranchées</strong>, de longs fossés creusés dans la terre. Ils supportent la boue, le froid, les rats, les poux, la faim et la peur. Les armes sont terribles : obus, mitrailleuses, gaz toxiques, puis chars et avions.</p>
      <h4>À l'arrière</h4>
      <p>L'<strong>arrière</strong>, c'est la zone loin des combats. Les femmes remplacent les hommes dans les champs, les transports et les usines. Celles qui fabriquent des obus sont les <strong>munitionnettes</strong>. Les familles attendent les lettres. La nourriture et le charbon manquent. On parle de <strong>guerre totale</strong>, car tout le pays participe à la guerre.</p>
      <h4>Le bilan</h4>
      <ul>
        <li>Environ <strong>10 millions</strong> de soldats morts dans le monde, dont environ <strong>1,4 million</strong> pour la France.</li>
        <li>Des millions de blessés, de veuves et d'orphelins. Les blessés du visage sont appelés les « gueules cassées ».</li>
        <li>Le nord et l'est de la France sont en ruines.</li>
        <li>Le <strong>traité de Versailles</strong> (28 juin 1919) punit l'Allemagne. La France retrouve l'Alsace et la Moselle.</li>
      </ul>
      <div class="regle">Un <strong>armistice</strong> arrête les combats. Un <strong>traité de paix</strong> met fin officiellement à la guerre. L'armistice est signé en 1918, le traité avec l'Allemagne en 1919.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Situer la guerre sur une frise et Verdun sur une carte.</li><li>Décrire la vie dans une tranchée.</li><li>Expliquer le rôle des femmes et des soldats des colonies.</li></ul>`},
    {id: "seconde-guerre", title: "La Seconde Guerre mondiale (1939-1945)", content: `
      <h4>Pourquoi une nouvelle guerre ?</h4>
      <p>Après 1918, beaucoup d'Allemands trouvent le traité de Versailles humiliant. À partir de 1929, une grave crise économique provoque le chômage. <strong>Adolf Hitler</strong>, chef du parti nazi, arrive au pouvoir en Allemagne en <strong>1933</strong>. Il installe une <strong>dictature</strong> : il supprime les libertés et fait enfermer ses opposants.</p>
      <p>Le <strong>nazisme</strong> est une idéologie raciste et antisémite. Il affirme à tort que certains humains seraient supérieurs à d'autres. Hitler veut agrandir l'Allemagne par la force.</p>
      <h4>Deux camps</h4>
      <table><tr><th>L'Axe</th><th>Les Alliés</th></tr>
        <tr><td>Allemagne nazie, Italie de Mussolini, Japon</td><td>Royaume-Uni, France libre, puis URSS et États-Unis à partir de 1941</td></tr></table>
      <p>L'<strong>URSS</strong> était un grand État autour de la Russie. Elle avait signé un accord avec Hitler en 1939, mais il l'attaque en 1941.</p>
      <h4>Les grandes étapes</h4>
      <table><tr><th>Date</th><th>Événement</th></tr>
        <tr><td><strong>1<sup>er</sup> septembre 1939</strong></td><td>L'Allemagne envahit la Pologne. Le 3 septembre, le Royaume-Uni et la France lui déclarent la guerre.</td></tr>
        <tr><td>Mai-juin 1940</td><td>La France est envahie et battue. Des millions de civils fuient sur les routes : c'est l'exode.</td></tr>
        <tr><td>22 juin 1940</td><td>La France signe l'armistice avec l'Allemagne.</td></tr>
        <tr><td>Décembre 1941</td><td>Le Japon attaque Pearl Harbor. Les États-Unis entrent en guerre.</td></tr>
        <tr><td>Début 1943</td><td>L'armée allemande est battue à Stalingrad, en URSS.</td></tr>
        <tr><td><strong>6 juin 1944</strong></td><td>Les Alliés débarquent en Normandie.</td></tr>
        <tr><td>15 août 1944</td><td>Débarquement en Provence, avec de nombreux soldats venus d'Afrique.</td></tr>
        <tr><td>25 août 1944</td><td>Libération de Paris.</td></tr>
        <tr><td><strong>8 mai 1945</strong></td><td>Victoire des Alliés : l'Allemagne nazie a capitulé. La guerre est finie en Europe.</td></tr>
        <tr><td>Août 1945</td><td>Les États-Unis lancent deux bombes atomiques sur Hiroshima et Nagasaki.</td></tr>
        <tr><td>2 septembre 1945</td><td>Le Japon signe sa capitulation. La guerre est terminée dans le monde.</td></tr>
      </table>
      <h4>Pourquoi est-elle mondiale ?</h4>
      <p>On se bat en Europe, en Afrique du Nord, en Asie, dans l'océan Pacifique et sur l'Atlantique. Le Japon avait déjà envahi une partie de la Chine à partir de 1937. Des soldats des colonies françaises et britanniques participent aux combats.</p>
      <h4>Une guerre contre les civils aussi</h4>
      <p>Un <strong>civil</strong> est une personne qui n'est pas militaire. Pendant cette guerre, les civils sont bombardés, affamés, déplacés et massacrés. En France, le village d'<strong>Oradour-sur-Glane</strong> est détruit le 10 juin 1944 par des soldats nazis, et 643 personnes y sont tuées.</p>
      <h4>Le bilan</h4>
      <ul>
        <li>Plus de <strong>50 millions de morts</strong>, en majorité des civils. C'est la guerre la plus meurtrière de l'histoire.</li>
        <li>Six millions de Juifs assassinés par les nazis et leurs complices.</li>
        <li>Des villes entières détruites, comme Le Havre, Caen ou Dresde.</li>
        <li>En 1945, l'<strong>Organisation des Nations unies</strong> (ONU) est créée pour défendre la paix.</li>
      </ul>
      <div class="regle">Ne confonds pas les deux dates : le 11 novembre (1918) rappelle la fin des combats de la Première Guerre mondiale. Le 8 mai (1945) rappelle la victoire sur l'Allemagne nazie.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Placer 1939, 1940, 1944 et 1945 sur une frise.</li><li>Citer des pays de l'Axe et des pays alliés.</li><li>Expliquer pourquoi cette guerre est mondiale.</li></ul>`},
    {id: "occupation-resistance", title: "La France occupée, la collaboration et la Résistance", content: `
      <h4>La France coupée en deux</h4>
      <p>Après l'armistice du 22 juin 1940, les Allemands <strong>occupent</strong> le nord et l'ouest de la France. Le sud forme la « zone libre ». La limite entre les deux est la <strong>ligne de démarcation</strong>. L'Alsace et la Moselle sont annexées par l'Allemagne. En novembre 1942, les Allemands occupent aussi la zone sud.</p>
      <h4>La vie sous l'Occupation</h4>
      <ul>
        <li>La nourriture manque. On utilise des <strong>tickets de rationnement</strong> pour acheter une quantité limitée de pain, de viande ou de sucre.</li>
        <li>Il y a un couvre-feu : on n'a pas le droit de sortir la nuit.</li>
        <li>Les journaux et la radio officielle sont contrôlés.</li>
        <li>Les arrestations font peur.</li>
      </ul>
      <h4>Vichy et la collaboration</h4>
      <p>Le maréchal <strong>Pétain</strong> dirige l'État français depuis la ville de <strong>Vichy</strong>. En octobre 1940, il rencontre Hitler et choisit la <strong>collaboration</strong>, c'est-à-dire l'aide à l'occupant.</p>
      <ul>
        <li>Le régime livre à l'Allemagne des produits, de la nourriture et de l'argent.</li>
        <li>Il adopte lui-même des lois contre les Juifs dès octobre 1940.</li>
        <li>Sa police arrête des Juifs et des résistants.</li>
        <li>Le <strong>STO</strong> (Service du travail obligatoire) envoie des jeunes travailler en Allemagne à partir de 1943.</li>
        <li>La <strong>Milice</strong>, créée en 1943, combat les résistants avec les Allemands.</li>
      </ul>
      <h4>La France libre</h4>
      <p>Le <strong>18 juin 1940</strong>, depuis Londres, le général <strong>de Gaulle</strong> appelle à la radio à continuer le combat. Des femmes et des hommes le rejoignent. Des territoires des colonies françaises d'Afrique se rallient. Les soldats de la <strong>France libre</strong> se battent avec les Alliés, par exemple en Afrique à <strong>Bir Hakeim</strong> en 1942. En juillet 1942, la France libre prend le nom de <strong>France combattante</strong> : ce nom réunit ceux qui combattent hors de France et les résistants de l'intérieur qui suivent de Gaulle.</p>
      <h4>La Résistance intérieure</h4>
      <p>En France, des personnes agissent en secret. Résister, c'est risquer la prison, la torture, la déportation ou la mort.</p>
      <ul>
        <li>Écrire et distribuer des tracts et des journaux interdits.</li>
        <li>Transmettre des renseignements aux Alliés.</li>
        <li>Cacher des Juifs ou des aviateurs, fabriquer de faux papiers.</li>
        <li>Saboter des voies ferrées ou des usines.</li>
        <li>Combattre dans un <strong>maquis</strong>, un groupe armé caché dans les forêts ou les montagnes.</li>
      </ul>
      <p><strong>Jean Moulin</strong> est envoyé par de Gaulle pour unir les mouvements. Il crée le <strong>Conseil national de la Résistance</strong> en mai 1943. Arrêté en juin, il meurt après avoir été torturé. Parmi les résistantes, on peut citer <strong>Lucie Aubrac</strong>, <strong>Germaine Tillion</strong> et <strong>Geneviève de Gaulle-Anthonioz</strong>. Des étrangers résistent aussi, comme <strong>Missak Manouchian</strong>, fusillé en 1944.</p>
      <div class="regle">Attention : tous les Français n'ont pas résisté et tous n'ont pas collaboré. Beaucoup ont surtout cherché à vivre malgré la faim et la peur.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Définir occupation, collaboration et résistance.</li><li>Dire qui sont Pétain, de Gaulle et Jean Moulin.</li><li>Donner trois exemples d'actions de la Résistance.</li></ul>`},
    {id: "genocide", title: "Le génocide des Juifs et les persécutions nazies", content: `
      <h4>Comprendre les mots</h4>
      <ul>
        <li><strong>Antisémitisme</strong> : haine envers les Juifs.</li>
        <li><strong>Persécuter</strong> : faire souffrir des personnes, encore et encore, à cause de ce qu'elles sont ou de ce qu'elles pensent.</li>
        <li><strong>Déporter</strong> : emmener de force des personnes dans un lieu lointain, ici un camp.</li>
        <li><strong>Génocide</strong> : crime qui veut détruire tout ou partie d'un groupe humain.</li>
        <li><strong>Shoah</strong> : mot hébreu qui veut dire « catastrophe ». Il désigne le génocide des Juifs par les nazis.</li>
      </ul>
      <h4>Les étapes du crime</h4>
      <p>Les nazis accusent faussement les Juifs d'être responsables des malheurs de l'Allemagne.</p>
      <ul>
        <li><strong>À partir de 1933</strong>, en Allemagne, les Juifs perdent peu à peu leurs droits et leur travail. En novembre 1938, leurs magasins et leurs synagogues sont attaqués.</li>
        <li><strong>Pendant la guerre</strong>, en Europe de l'Est, des Juifs sont enfermés dans des quartiers fermés, les <strong>ghettos</strong>. Beaucoup y meurent de faim et de maladie.</li>
        <li><strong>À partir de 1941</strong>, des groupes armés nazis fusillent des familles entières en Pologne et en URSS.</li>
        <li><strong>À partir de la fin de 1941</strong>, les nazis font fonctionner des <strong>centres de mise à mort</strong>. Parmi eux : Treblinka (à partir de 1942) et <strong>Auschwitz-Birkenau</strong>, en Pologne occupée. Des Juifs de toute l'Europe y sont déportés en train. La plupart sont assassinés dès leur arrivée, dans des chambres à gaz.</li>
      </ul>
      <p>Environ <strong>6 millions</strong> de Juifs, dont plus d'un million d'enfants, ont été assassinés.</p>
      <h4>En France</h4>
      <p>Le régime de Vichy exclut les Juifs de nombreux métiers dès octobre 1940. En juin 1942, les Juifs de la zone occupée doivent porter une étoile jaune. Les <strong>16 et 17 juillet 1942</strong>, la police française arrête environ 13 000 Juifs à Paris et dans sa banlieue, dont plus de 4 000 enfants. C'est la <strong>rafle du Vélodrome d'Hiver</strong>, ou Vél' d'Hiv.</p>
      <p>Au total, environ <strong>76 000</strong> Juifs sont déportés de France, dont plus de 11 000 enfants. Très peu reviennent.</p>
      <h4>D'autres victimes</h4>
      <p>Les nazis ont aussi commis un génocide contre les <strong>Tsiganes</strong> (Roms et Sinti) : environ 200 000 personnes ont été tuées, mais le nombre exact n'est pas connu. Ils ont assassiné des personnes handicapées. Ils ont persécuté des opposants politiques, des résistants, des homosexuels, des Témoins de Jéhovah, des Polonais et des prisonniers de guerre soviétiques.</p>
      <p>Les <strong>camps de concentration</strong>, comme Buchenwald ou Ravensbrück, servaient à enfermer et à faire travailler les prisonniers jusqu'à l'épuisement.</p>
      <h4>Des personnes qui ont aidé</h4>
      <p>Des familles, des religieux, des enseignants et des villages entiers, comme <strong>Le Chambon-sur-Lignon</strong>, ont caché des Juifs. Ceux qui ont sauvé des Juifs au risque de leur vie peuvent recevoir le titre de <strong>Juste parmi les nations</strong>. En France, environ trois Juifs sur quatre ont survécu.</p>
      <h4>Se souvenir</h4>
      <p>En 1945-1946, au procès de <strong>Nuremberg</strong>, des chefs nazis sont jugés, notamment pour <strong>crimes contre l'humanité</strong>. En 1995, le président Jacques Chirac reconnaît la responsabilité de la France dans la rafle du Vél' d'Hiv. Le <strong>27 janvier</strong>, on pense aux victimes : c'est le jour où le camp d'Auschwitz a été libéré en 1945.</p>
      <div class="regle">Les victimes n'avaient rien fait de mal. Les nazis voulaient les tuer parce qu'elles étaient nées juives ou tsiganes. Si cette leçon te rend triste ou t'inquiète, parles-en à un adulte de confiance.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Définir antisémitisme et génocide.</li><li>Expliquer ce qu'est la rafle du Vél' d'Hiv et qui arrête les victimes.</li><li>Dire pourquoi il faut connaître cette histoire.</li></ul>`},
    {id: "memoire", title: "Les traces et la mémoire des deux guerres", content: `
      <h4>Des traces près de chez toi</h4>
      <p>Une <strong>trace</strong> est un objet, un texte, un bâtiment ou un paysage laissé par le passé. Les deux guerres mondiales ont laissé des traces dans presque toutes les communes.</p>
      <table><tr><th>Trace</th><th>Ce qu'elle apprend</th></tr>
        <tr><td>Monument aux morts</td><td>Noms des habitants tués. La plupart ont été construits dans les années 1920.</td></tr>
        <tr><td>Plaque commémorative</td><td>Lieu où un résistant a été tué, où des Juifs ont été arrêtés, où un enfant déporté allait à l'école.</td></tr>
        <tr><td>Nom de rue</td><td>Hommage à une personne ou à une date : rue Jean-Moulin, place du 8-Mai-1945.</td></tr>
        <tr><td>Cimetière militaire</td><td>Tombes de soldats de plusieurs pays et de plusieurs religions.</td></tr>
        <tr><td>Paysage</td><td>Trous d'obus, blockhaus. Près de Verdun, des villages détruits, comme Fleury-devant-Douaumont, n'ont jamais été rebâtis.</td></tr>
        <tr><td>Ville reconstruite</td><td>Reims, en grande partie rebâtie après 1918. Le centre du Havre, rebâti en béton après les bombardements de 1944.</td></tr>
      </table>
      <h4>Des lieux de mémoire</h4>
      <p>Un <strong>lieu de mémoire</strong> aide à se souvenir et à comprendre.</p>
      <ul>
        <li><strong>L'ossuaire de Douaumont</strong>, près de Verdun : il abrite les restes d'environ 130 000 soldats français et allemands non identifiés.</li>
        <li><strong>La tombe du Soldat inconnu</strong>, sous l'Arc de triomphe à Paris : un soldat non identifié y représente depuis 1920 tous les morts de la guerre. Une flamme y est ravivée chaque soir depuis 1923.</li>
        <li><strong>Les plages du Débarquement</strong> et les cimetières de Normandie.</li>
        <li><strong>Oradour-sur-Glane</strong>, en Haute-Vienne : les ruines du village ont été conservées.</li>
        <li><strong>Le Mémorial de la Shoah</strong>, à Paris, et la <strong>Maison d'Izieu</strong>, dans l'Ain. À Izieu, 44 enfants juifs ont été arrêtés le 6 avril 1944.</li>
        <li><strong>Le Mont-Valérien</strong>, près de Paris, où des résistants et des otages ont été fusillés.</li>
      </ul>
      <h4>Les jours de commémoration</h4>
      <p><strong>Commémorer</strong>, c'est se souvenir ensemble, au cours d'une cérémonie.</p>
      <ul>
        <li><strong>27 janvier</strong> : mémoire du génocide des Juifs.</li>
        <li><strong>Dernier dimanche d'avril</strong> : souvenir des victimes de la déportation.</li>
        <li><strong>8 mai</strong> : victoire de 1945 sur l'Allemagne nazie (jour férié).</li>
        <li><strong>27 mai</strong> : journée de la Résistance.</li>
        <li><strong>18 juin</strong> : appel du général de Gaulle.</li>
        <li><strong>16 juillet</strong>, ou le dimanche qui suit : souvenir de la rafle du Vél' d'Hiv et hommage aux Justes de France.</li>
        <li><strong>11 novembre</strong> : armistice de 1918 et hommage à tous les morts pour la France (jour férié).</li>
      </ul>
      <p>Lors d'une cérémonie, on dépose une gerbe de fleurs, on lit des textes, on fait une minute de silence et on chante La Marseillaise.</p>
      <div class="exemple">Enquête sur un monument aux morts : 1. Où est-il placé ? 2. Que représente la statue : un soldat, une veuve, un coq ? 3. Quelles dates et quels noms lis-tu ? 4. Combien de noms pour 1914-1918 et pour 1939-1945 ? 5. Plusieurs noms identiques ? Ce sont peut-être des frères ou des cousins. À vérifier dans les archives.</div>
      <div class="regle">Un <strong>témoignage</strong> raconte ce qu'une personne a vécu. Il est précieux, mais l'historien le compare à d'autres documents pour vérifier.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Reconnaître et décrire une trace de guerre près de chez toi.</li><li>Associer le 8 mai et le 11 novembre à la bonne guerre.</li><li>Expliquer à quoi sert une commémoration.</li></ul>`},
    {id: "construction-europe", title: "La construction de l'Union européenne", content: `
      <h4>Unir d'anciens ennemis</h4>
      <p>En 1945, l'Europe est en ruines. La France et l'Allemagne se sont combattues en 1870, en 1914 et en 1939. Des responsables politiques ont une idée : si les pays travaillent ensemble, une nouvelle guerre entre eux deviendra presque impossible.</p>
      <p>Le <strong>9 mai 1950</strong>, le ministre français <strong>Robert Schuman</strong> propose de mettre en commun le charbon et l'acier, deux produits utiles pour fabriquer des armes. Il s'appuie sur une idée de <strong>Jean Monnet</strong>.</p>
      <h4>Les grandes étapes</h4>
      <table><tr><th>Date</th><th>Étape</th></tr>
        <tr><td><strong>1951</strong></td><td>Six pays créent la <strong>CECA</strong>, la Communauté européenne du charbon et de l'acier : France, Allemagne de l'Ouest, Italie, Belgique, Pays-Bas, Luxembourg.</td></tr>
        <tr><td><strong>1957</strong></td><td>Les six signent le <strong>traité de Rome</strong>. Il crée la Communauté économique européenne (CEE), un grand marché commun.</td></tr>
        <tr><td>1963</td><td>La France et l'Allemagne de l'Ouest signent un traité d'amitié, le traité de l'Élysée.</td></tr>
        <tr><td>1973-1995</td><td>De nouveaux pays entrent : on passe de 6 à 15 membres.</td></tr>
        <tr><td>1979</td><td>Les citoyens élisent pour la première fois les députés européens.</td></tr>
        <tr><td>1989-1990</td><td>Le mur de Berlin tombe. L'Allemagne, coupée en deux depuis la guerre, est réunie.</td></tr>
        <tr><td><strong>1992</strong></td><td>Le <strong>traité de Maastricht</strong> crée l'<strong>Union européenne</strong> (UE) et prépare la monnaie unique.</td></tr>
        <tr><td>2002</td><td>Les pièces et les billets en <strong>euro</strong> remplacent le franc.</td></tr>
        <tr><td>2004</td><td>Dix pays entrent, dont plusieurs pays d'Europe de l'Est.</td></tr>
        <tr><td>2020</td><td>Le Royaume-Uni quitte l'UE : c'est le Brexit. L'UE compte <strong>27</strong> pays.</td></tr>
      </table>
      <h4>Ce que fait l'Union européenne</h4>
      <ul>
        <li>Les personnes peuvent voyager, étudier et travailler facilement dans un autre pays membre.</li>
        <li>Les marchandises circulent sans droits de douane entre les pays membres.</li>
        <li>La majorité des pays membres utilisent l'euro, mais pas tous.</li>
        <li>L'UE vote des règles communes, par exemple sur la sécurité des jouets ou l'environnement.</li>
        <li>Elle aide des régions, des agriculteurs et des étudiants (programme Erasmus+).</li>
      </ul>
      <h4>Les institutions et les symboles</h4>
      <ul>
        <li>Le <strong>Parlement européen</strong> siège à <strong>Strasbourg</strong> et travaille aussi à <strong>Bruxelles</strong>.</li>
        <li>La <strong>Commission européenne</strong>, à Bruxelles, propose les lois européennes.</li>
        <li>Le drapeau bleu porte 12 étoiles dorées. Le nombre 12 représente quelque chose de complet. Ce n'est pas le nombre de pays. Le cercle représente l'entente entre les peuples.</li>
        <li>L'hymne vient de l'<em>Ode à la joie</em>, de Beethoven.</li>
        <li>La Journée de l'Europe est le <strong>9 mai</strong>.</li>
      </ul>
      <p>En 2012, l'UE a reçu le prix Nobel de la paix. Elle n'a pourtant pas supprimé toutes les guerres d'Europe : il y en a eu en ex-Yougoslavie dans les années 1990, et la Russie a envahi l'Ukraine en 2022. Ces pays n'étaient pas membres de l'UE.</p>
      <div class="regle">Attention : l'Europe est un continent d'environ 45 à 50 pays. L'Union européenne est un groupe de 27 pays. La Suisse et la Norvège sont en Europe, mais pas dans l'UE.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Expliquer pourquoi des pays ennemis se sont unis.</li><li>Placer 1951, 1957, 1992 et 2002 sur une frise.</li><li>Nommer les six pays fondateurs.</li></ul>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["methode-historien","regimes","centenaire","ecole-ferry"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["colonisation","libertes","vote-femmes","ve-republique"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["democratie-droits-devoirs","energies-machines","travail","ville-industrielle"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["monde-rural","premiere-guerre","seconde-guerre","occupation-resistance"]},
    {"id":"p5","label":"Période 5","dates":"Mai–Juin","themeIds":["genocide","memoire","construction-europe"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["methode-historien","regimes","centenaire","ecole-ferry","colonisation","libertes","vote-femmes","ve-republique","democratie-droits-devoirs","energies-machines","travail","ville-industrielle","monde-rural","premiere-guerre","seconde-guerre","occupation-resistance","genocide","memoire","construction-europe"]}
  ]
};
