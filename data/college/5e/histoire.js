// Histoire 5e (programme cycle 4 : BO spécial n°11 du 26 novembre 2015, modifié BO n°31 du 30 juillet 2020)
// Trois thèmes : Chrétientés et islam (VIe-XIIIe s.) ; Société, Église et pouvoir politique dans l'Occident féodal (XIe-XVe s.) ;
// Transformations de l'Europe et ouverture sur le monde aux XVIe et XVIIe s.
COURS["histoire-5e"] = {
  label: "Histoire 5e",
  shortLabel: "Histoire",
  icon: "🏰",
  level: "5e",
  color: "histoire",
  cardClass: "histoire",
  themeClass: "histoire-theme",
  badgeClass: "badge-cm2-h",
  desc: "Du Moyen Âge à Louis XIV : chrétientés et islam, société féodale, Renaissance et monarchie absolue",
  themes: [
    {id: "byzance-carolingiens", title: "Byzance et l'Europe carolingienne", content: `
      <h4>Deux héritiers de l'Empire romain</h4>
      <p>En <strong>395</strong>, l'Empire romain est partagé en deux. L'Empire romain d'<strong>Occident</strong> disparaît en <strong>476</strong> ; l'Empire romain d'<strong>Orient</strong> continue : on l'appelle l'<strong>Empire byzantin</strong>. Sa capitale est <strong>Constantinople</strong> (l'ancienne Byzance, aujourd'hui Istanbul), fondée par l'empereur Constantin en <strong>330</strong>. Après 476, deux grandes chrétientés se développent : une chrétienté grecque autour de Constantinople et une chrétienté latine autour de Rome.</p>
      <h4>L'Empire byzantin</h4>
      <ul>
        <li>L'empereur s'appelle le <strong>basileus</strong>. Il est considéré comme le représentant de Dieu sur Terre : il dirige l'État, l'armée et intervient dans les affaires de l'Église.</li>
        <li><strong>Justinien</strong> (règne 527-565) tente de reconquérir l'Occident (Italie, Afrique du Nord), fait rassembler les lois romaines (le <strong>Code Justinien</strong>) et fait construire la basilique <strong>Sainte-Sophie</strong> (achevée en 537).</li>
        <li>On y parle <strong>grec</strong>. L'art byzantin est célèbre pour ses <strong>mosaïques</strong> à fond d'or et ses <strong>icônes</strong> (images sacrées). Une querelle sur les images, l'<strong>iconoclasme</strong>, divise l'Empire aux VIIIe et IXe siècles.</li>
        <li>Les deux chrétientés s'éloignent : en <strong>1054</strong>, c'est le <strong>schisme</strong> (la séparation) entre l'Église <strong>orthodoxe</strong> (dirigée par le patriarche de Constantinople) et l'Église <strong>catholique</strong> (dirigée par le pape de Rome).</li>
        <li>Constantinople est pillée par les croisés en <strong>1204</strong>, puis prise par les <strong>Turcs ottomans en 1453</strong> : c'est la fin de l'Empire byzantin.</li>
      </ul>
      <h4>Les Carolingiens et Charlemagne</h4>
      <p>En Occident, les Francs dominent la Gaule. En <strong>751</strong>, <strong>Pépin le Bref</strong> devient roi des Francs avec le soutien du pape : c'est le début de la dynastie des <strong>Carolingiens</strong>. Son fils <strong>Charlemagne</strong> devient roi en 768. Il conquiert un vaste territoire (Lombardie en Italie, Saxe, Bavière) et impose le christianisme aux peuples vaincus.</p>
      <ul>
        <li>Le <strong>25 décembre 800</strong>, à Rome, le pape <strong>Léon III</strong> sacre Charlemagne <strong>empereur d'Occident</strong>. Il y a donc de nouveau un empereur en Occident, ce qui déplaît au basileus.</li>
        <li>Pour gouverner, Charlemagne s'appuie sur les <strong>comtes</strong> (qui gouvernent les comtés), contrôlés par les <strong>missi dominici</strong> (« envoyés du maître », qui vont toujours par deux, un laïc et un clerc). Il fait connaître ses décisions par des <strong>capitulaires</strong>. Sa résidence principale est <strong>Aix-la-Chapelle</strong>.</li>
        <li>Il favorise l'instruction des clercs : on parle de <strong>renaissance carolingienne</strong> (écoles dans les monastères, copie de manuscrits, nouvelle écriture plus lisible : la <strong>minuscule caroline</strong>).</li>
        <li>Charlemagne meurt en <strong>814</strong>. Au <strong>traité de Verdun</strong> (<strong>843</strong>), ses petits-fils se partagent l'Empire en trois royaumes. La partie ouest (Francie occidentale) deviendra la France.</li>
      </ul>
      <h4>À retenir pour le contrôle</h4>
      <ul>
        <li>Comparer les deux empires : capitale (Constantinople / Aix-la-Chapelle), langue (grec / latin), Église (orthodoxe / catholique), titre (basileus / empereur).</li>
        <li>Piège : Charlemagne n'est pas « l'inventeur de l'école », mais il a développé les écoles pour former les clercs.</li>
        <li>Piège : l'Empire byzantin ne disparaît pas en 476 mais en 1453.</li>
      </ul>
    `},
    {id: "islam", title: "De la naissance de l'islam à la prise de Bagdad par les Mongols", content: `
      <h4>La naissance de l'islam</h4>
      <p>L'islam naît en <strong>Arabie</strong> au VIIe siècle. <strong>Mahomet</strong> (Muhammad), né vers <strong>570</strong> à <strong>La Mecque</strong>, est un marchand. Vers 610, il dit recevoir des révélations de Dieu (Allah) par l'ange Gabriel. Il prêche un <strong>monothéisme</strong> (croyance en un Dieu unique). Mal accueilli à La Mecque, il part pour <strong>Médine</strong> en <strong>622</strong> : c'est l'<strong>hégire</strong>, qui marque l'an 1 du calendrier musulman. Il revient en vainqueur à La Mecque en 630 et meurt en <strong>632</strong>.</p>
      <ul>
        <li>Le livre sacré est le <strong>Coran</strong>, rédigé en arabe après la mort de Mahomet. Les musulmans suivent aussi la <strong>Sunna</strong> (paroles et actes du Prophète).</li>
        <li>Les <strong>cinq piliers</strong> de l'islam : la profession de foi (<strong>chahada</strong>), la <strong>prière</strong> cinq fois par jour tournée vers La Mecque, l'<strong>aumône</strong> aux pauvres (zakat), le <strong>jeûne</strong> du mois de <strong>ramadan</strong>, le <strong>pèlerinage</strong> à La Mecque (hajj) au moins une fois dans sa vie si on le peut.</li>
        <li>Le lieu de prière est la <strong>mosquée</strong>, avec un <strong>minaret</strong> d'où le muezzin appelle à la prière, et un <strong>mihrab</strong> (niche indiquant la direction de La Mecque).</li>
      </ul>
      <h4>Un vaste empire : les califats</h4>
      <p>Après Mahomet, les musulmans sont dirigés par des <strong>califes</strong> (successeurs du Prophète, chefs politiques et religieux). Une querelle de succession divise les musulmans entre <strong>sunnites</strong> (majoritaires) et <strong>chiites</strong> (partisans d'Ali, gendre de Mahomet).</p>
      <ul>
        <li>Les conquêtes sont très rapides : Proche-Orient, Perse, Égypte, Afrique du Nord, puis l'Espagne en <strong>711</strong>. En <strong>732</strong>, l'avancée est arrêtée près de <strong>Poitiers</strong> par Charles Martel.</li>
        <li>Les <strong>Omeyyades</strong> (661-750) gouvernent depuis <strong>Damas</strong>, puis les <strong>Abbassides</strong> (à partir de 750) depuis <strong>Bagdad</strong>, ville fondée en <strong>762</strong>. Un émirat (puis califat) omeyyade se maintient en Espagne, à <strong>Cordoue</strong>.</li>
        <li>Les chrétiens et les juifs des pays conquis sont des <strong>dhimmis</strong> (« protégés ») : ils peuvent garder leur religion en payant un impôt spécial, mais n'ont pas les mêmes droits que les musulmans.</li>
      </ul>
      <h4>Une brillante civilisation urbaine</h4>
      <p>Bagdad compte plusieurs centaines de milliers d'habitants. Le commerce y est très actif (soie, épices, papier). Les savants de la <strong>Maison de la sagesse</strong> traduisent en arabe les textes grecs et perses. Les sciences progressent : mathématiques (l'<strong>algèbre</strong>, les chiffres dits arabes venus d'Inde, avec le <strong>zéro</strong>), médecine (<strong>Avicenne</strong>, Ibn Sina), astronomie, philosophie (<strong>Averroès</strong>, Ibn Rushd, à Cordoue).</p>
      <p>En <strong>1258</strong>, les <strong>Mongols</strong> prennent et détruisent Bagdad, et tuent le dernier calife abbasside : c'est la fin de cette période.</p>
      <h4>Des mondes en contact : guerre et échanges</h4>
      <ul>
        <li><strong>Les croisades</strong> : en <strong>1095</strong>, à <strong>Clermont</strong>, le pape <strong>Urbain II</strong> appelle les chrétiens à délivrer Jérusalem. Les croisés prennent <strong>Jérusalem en 1099</strong> et fondent des États latins d'Orient. Saladin reprend Jérusalem en 1187.</li>
        <li><strong>La Reconquista</strong> : les royaumes chrétiens d'Espagne reprennent peu à peu la péninsule (Tolède en 1085) jusqu'à la prise de <strong>Grenade en 1492</strong>.</li>
        <li><strong>Les échanges</strong> : commerce en Méditerranée (marchands de <strong>Venise</strong> et Gênes), traductions de l'arabe en latin à <strong>Tolède</strong> et en Sicile, diffusion du papier et des chiffres arabes en Occident.</li>
      </ul>
      <p><strong>Piège</strong> : « islam » (avec une minuscule) désigne la religion ; « Islam » (majuscule) peut désigner la civilisation et les territoires. Les contacts ne sont pas seulement guerriers : il faut savoir citer des exemples d'échanges.</p>
    `},
    {id: "seigneurie", title: "L'ordre seigneurial : la formation et la domination des campagnes", content: `
      <h4>Une société de trois ordres</h4>
      <p>Vers l'an mil, l'évêque <strong>Adalbéron de Laon</strong> décrit une société divisée en trois <strong>ordres</strong> voulus par Dieu : <strong>ceux qui prient</strong> (le <strong>clergé</strong>), <strong>ceux qui combattent</strong> (les <strong>seigneurs</strong> et chevaliers) et <strong>ceux qui travaillent</strong> (les <strong>paysans</strong>, plus de 90 % de la population). Chacun doit rester à sa place.</p>
      <h4>La seigneurie</h4>
      <p>Après l'affaiblissement des Carolingiens, le pouvoir passe aux seigneurs locaux. La <strong>seigneurie</strong> est un territoire dominé par un seigneur depuis son <strong>château fort</strong> (d'abord une motte en bois, puis en pierre à partir du XIe siècle, avec donjon et remparts). Elle comprend :</p>
      <ul>
        <li>la <strong>réserve</strong> : les terres que le seigneur exploite directement, grâce aux <strong>corvées</strong> (travail gratuit) des paysans ;</li>
        <li>les <strong>tenures</strong> (ou manses) : des terres confiées aux paysans, qui paient en échange des redevances (le <strong>cens</strong>, en argent ou en nature, le champart).</li>
      </ul>
      <p>Le seigneur détient le <strong>droit de ban</strong> : il commande, juge et punit. Il lève la <strong>taille</strong> (impôt) et impose les <strong>banalités</strong> : les paysans doivent utiliser, en payant, son <strong>moulin</strong>, son <strong>four</strong> et son <strong>pressoir</strong>. En échange, il doit protéger les paysans. Les paysans sont des <strong>vilains</strong> (libres) ou des <strong>serfs</strong> (non libres, attachés à la terre).</p>
      <h4>Les liens de vassalité</h4>
      <p>Les seigneurs sont liés entre eux. Lors de la cérémonie de l'<strong>hommage</strong>, un <strong>vassal</strong> jure fidélité à un seigneur plus puissant, son <strong>suzerain</strong>. Il lui doit l'aide militaire et le conseil. En échange, le suzerain lui donne un <strong>fief</strong> (en général une terre) et sa protection. On devient chevalier lors de l'<strong>adoubement</strong>.</p>
      <h4>Le rôle de l'Église dans les campagnes</h4>
      <ul>
        <li>L'Église encadre la vie de la naissance (baptême) à la mort. Les paysans lui versent la <strong>dîme</strong> (environ un dixième des récoltes).</li>
        <li>Le <strong>clergé séculier</strong> vit parmi les fidèles (curés, évêques) ; le <strong>clergé régulier</strong> (moines) vit selon une règle dans les monastères. Grands ordres : <strong>Cluny</strong> (fondé en 910) et <strong>Cîteaux</strong> (1098).</li>
        <li>Elle tente de limiter la violence des chevaliers (<strong>paix de Dieu</strong>, <strong>trêve de Dieu</strong>).</li>
      </ul>
      <h4>L'essor des campagnes (XIe-XIIIe siècles)</h4>
      <p>La population augmente fortement. Les paysans réalisent de grands <strong>défrichements</strong> (forêts, marais) et de nouveaux villages apparaissent. Les progrès techniques augmentent les récoltes : <strong>charrue</strong> à versoir, collier d'épaule pour le cheval, <strong>assolement triennal</strong> (rotation des cultures sur trois ans, avec une jachère), multiplication des moulins.</p>
      <h4>Les crises du XIVe siècle</h4>
      <p>Famines, guerre de Cent Ans (1337-1453) et surtout la <strong>peste noire</strong> (<strong>1347-1352</strong>), qui tue environ un tiers de la population européenne.</p>
      <p><strong>Piège fréquent</strong> : ne pas confondre la <strong>dîme</strong> (pour l'Église) et la <strong>taille</strong> (pour le seigneur, plus tard pour le roi) ; ni le <strong>fief</strong> (donné à un vassal noble) et la <strong>tenure</strong> (confiée à un paysan).</p>
    `},
    {id: "villes", title: "L'émergence d'une nouvelle société urbaine", content: `
      <h4>L'essor des villes (XIe-XIIIe siècles)</h4>
      <p>Grâce aux progrès agricoles et à la croissance de la population, les villes se développent à partir du XIe siècle. Elles grandissent souvent au bord d'un fleuve, près d'un château ou d'une cathédrale, et s'entourent de <strong>remparts</strong>. Les nouveaux quartiers hors des murs s'appellent les <strong>faubourgs</strong>. Paris devient la plus grande ville d'Occident (environ 200 000 habitants vers 1300).</p>
      <h4>Le commerce et l'artisanat</h4>
      <ul>
        <li>Les marchands se rendent aux <strong>foires de Champagne</strong> (Troyes, Provins...), qui relient l'Italie et la Flandre. Les villes italiennes (<strong>Venise</strong>, Gênes, Florence) dominent le commerce méditerranéen, la <strong>Hanse</strong> (association de villes marchandes allemandes comme Lübeck) domine la mer du Nord et la Baltique.</li>
        <li>Pour faciliter le commerce apparaissent la <strong>lettre de change</strong> et les premières banques.</li>
        <li>Les artisans d'un même métier s'organisent en <strong>métiers</strong> (on dira plus tard <strong>corporations</strong>), avec des règles précises de fabrication, de prix et d'horaires. La hiérarchie est : <strong>apprenti</strong>, <strong>compagnon</strong>, <strong>maître</strong> (qui doit réaliser un <strong>chef-d'œuvre</strong>).</li>
      </ul>
      <h4>Les bourgeois et les libertés urbaines</h4>
      <p>Les habitants des villes s'appellent les <strong>bourgeois</strong> (habitants du bourg). Les plus riches (marchands, banquiers) veulent échapper à la domination du seigneur. Ils obtiennent, par l'argent ou parfois par la révolte, une <strong>charte de franchise</strong> qui leur accorde des libertés (lever des impôts, rendre la justice, s'administrer). La ville devient parfois une <strong>commune</strong>, gouvernée par des <strong>échevins</strong> (dans le Nord) ou des <strong>consuls</strong> (dans le Sud), avec un <strong>beffroi</strong> (tour symbole de la commune) et un hôtel de ville.</p>
      <h4>L'Église en ville</h4>
      <ul>
        <li>On construit des <strong>cathédrales</strong> (église de l'évêque) : d'abord de style <strong>roman</strong> (murs épais, voûtes en berceau, peu de fenêtres), puis <strong>gothique</strong> à partir du XIIe siècle (voûtes sur croisée d'ogives, <strong>arcs-boutants</strong>, grands <strong>vitraux</strong>, édifices très hauts). Exemples : Notre-Dame de Paris (commencée en 1163), Chartres, Reims, Amiens.</li>
        <li>Les premières <strong>universités</strong> naissent vers 1200 (Paris, Bologne, Oxford) ; l'enseignement s'y fait en latin, sous le contrôle de l'Église.</li>
        <li>Les <strong>ordres mendiants</strong> (franciscains fondés par saint François d'Assise, dominicains) s'installent en ville pour prêcher et vivre pauvrement parmi les habitants.</li>
      </ul>
      <h4>Une société inégale</h4>
      <p>À côté des riches bourgeois vivent de nombreux pauvres (journaliers, mendiants). Des <strong>hôtels-Dieu</strong> (hôpitaux tenus par l'Église) accueillent les malades et les pauvres. Les villes sont sales et souvent touchées par les incendies et les épidémies.</p>
      <p><strong>Ce qu'on attend en contrôle</strong> : décrire une ville médiévale à partir d'un document (remparts, cathédrale, marché, beffroi), expliquer qui sont les bourgeois et ce qu'est une charte de franchise, distinguer art roman et art gothique.</p>
    `},
    {id: "capetiens", title: "L'affirmation de l'État monarchique : Capétiens et Valois", content: `
      <h4>Un roi d'abord faible</h4>
      <p>En <strong>987</strong>, <strong>Hugues Capet</strong> est élu roi par les grands seigneurs : c'est le début de la dynastie des <strong>Capétiens</strong>. Le roi est d'abord peu puissant : son <strong>domaine royal</strong> (les terres qu'il contrôle directement) est petit, autour de Paris et d'Orléans. Mais il a un prestige particulier grâce au <strong>sacre</strong> à <strong>Reims</strong>, qui fait de lui un roi choisi par Dieu (on lui prête le pouvoir de guérir les écrouelles par le toucher). Il est aussi le suzerain de tous les seigneurs du royaume.</p>
      <h4>Les moyens pour renforcer le pouvoir royal</h4>
      <ul>
        <li><strong>Agrandir le domaine royal</strong> par la guerre, les mariages, les héritages et les achats.</li>
        <li><strong>Philippe Auguste</strong> (1180-1223) prend la Normandie au roi d'Angleterre et remporte la bataille de <strong>Bouvines</strong> en <strong>1214</strong> contre l'empereur germanique et ses alliés. Il crée les <strong>baillis</strong> (au nord) et les <strong>sénéchaux</strong> (au sud), agents du roi qui rendent la justice et lèvent les impôts.</li>
        <li><strong>Louis IX</strong> ou <strong>saint Louis</strong> (1226-1270) développe la <strong>justice royale</strong> (appel au roi possible ; on le représente rendant la justice sous un chêne à Vincennes), crée une monnaie royale valable dans tout le royaume, et part en croisade (il meurt devant Tunis en 1270). Il est canonisé (déclaré saint) en 1297.</li>
        <li><strong>Philippe IV le Bel</strong> (1285-1314) s'entoure de <strong>légistes</strong> (spécialistes du droit), s'oppose au pape Boniface VIII et réunit pour la première fois les <strong>États généraux</strong> en <strong>1302</strong> (représentants du clergé, de la noblesse et des villes).</li>
        <li>Le <strong>Parlement</strong> de Paris devient la cour de justice du roi.</li>
      </ul>
      <h4>Les Valois et la guerre de Cent Ans (1337-1453)</h4>
      <p>En <strong>1328</strong>, le dernier fils de Philippe le Bel meurt sans héritier mâle. La couronne passe à son cousin <strong>Philippe VI de Valois</strong>. Le roi d'Angleterre <strong>Édouard III</strong>, petit-fils de Philippe le Bel par sa mère, revendique le trône : c'est l'origine de la <strong>guerre de Cent Ans</strong>.</p>
      <ul>
        <li>Les Anglais remportent de grandes victoires (Crécy 1346, Azincourt 1415) et occupent le nord de la France.</li>
        <li><strong>Jeanne d'Arc</strong> délivre <strong>Orléans</strong> en <strong>1429</strong> et fait sacrer <strong>Charles VII</strong> à Reims la même année. Capturée, elle est jugée et brûlée à <strong>Rouen</strong> en <strong>1431</strong>.</li>
        <li>La guerre se termine en <strong>1453</strong> (bataille de Castillon) : les Anglais ne gardent que Calais.</li>
      </ul>
      <h4>Un État plus fort à la fin du Moyen Âge</h4>
      <p>La guerre a renforcé le roi : <strong>Charles VII</strong> crée une <strong>armée permanente</strong> payée par un <strong>impôt royal permanent</strong>, la <strong>taille</strong>. Le roi dispose donc d'une administration, d'une justice, d'une armée et d'impôts : ce sont les bases de l'<strong>État monarchique</strong>. Un sentiment d'appartenance au royaume commence à se développer.</p>
      <p><strong>Piège</strong> : la guerre de Cent Ans a duré 116 ans (1337-1453), avec des trêves. Les Capétiens « directs » s'arrêtent en 1328 ; les Valois sont aussi une branche de la famille capétienne.</p>
    `},
    {id: "charles-quint-soliman", title: "Le monde au temps de Charles Quint et Soliman le Magnifique", content: `
      <h4>Deux empires immenses au XVIe siècle</h4>
      <p><strong>Charles Quint</strong> (1500-1558) hérite d'un territoire immense : Espagne et ses colonies d'Amérique, Pays-Bas, possessions en Italie, terres des Habsbourg (Autriche). Il est élu <strong>empereur du Saint-Empire romain germanique en 1519</strong>. On disait que « le soleil ne se couche jamais » sur son empire. Catholique, il veut défendre l'unité chrétienne contre les protestants et contre les Ottomans.</p>
      <p><strong>Soliman le Magnifique</strong> (règne <strong>1520-1566</strong>) est le <strong>sultan</strong> de l'<strong>Empire ottoman</strong>, musulman, dont la capitale est Constantinople (Istanbul), prise en <strong>1453</strong>. Il agrandit l'empire : victoire de <strong>Mohács</strong> sur la Hongrie (<strong>1526</strong>), <strong>siège de Vienne</strong> (<strong>1529</strong>, échec). Il est surnommé « le Législateur » par les Turcs pour ses lois, et fait construire la mosquée Süleymaniye par l'architecte <strong>Sinan</strong>.</p>
      <h4>Rivalités et alliances</h4>
      <ul>
        <li>Le roi de France <strong>François Ier</strong>, encerclé par les terres de Charles Quint, est son grand rival. Il perd l'élection impériale de 1519 et est fait prisonnier à <strong>Pavie</strong> (<strong>1525</strong>).</li>
        <li>Pour lutter contre Charles Quint, François Ier conclut une <strong>alliance avec Soliman</strong> (accords de 1536, les « capitulations »), ce qui choque l'Europe chrétienne.</li>
        <li>En Méditerranée, Ottomans et Habsbourg s'affrontent. La flotte ottomane est battue à <strong>Lépante</strong> en 1571 (après la mort de Soliman).</li>
      </ul>
      <h4>Les grandes découvertes</h4>
      <p>Les Européens cherchent une route maritime vers les épices et l'or d'Asie. De nouvelles techniques les aident : <strong>caravelle</strong>, <strong>boussole</strong>, <strong>astrolabe</strong>, <strong>cartes</strong> (portulans).</p>
      <ul>
        <li><strong>Christophe Colomb</strong>, pour les rois d'Espagne, atteint l'Amérique (les Antilles) le <strong>12 octobre 1492</strong> en croyant arriver aux Indes.</li>
        <li><strong>Vasco de Gama</strong> (portugais) contourne l'Afrique et atteint l'Inde en <strong>1498</strong>.</li>
        <li>L'expédition de <strong>Magellan</strong> réalise le premier <strong>tour du monde</strong> (<strong>1519-1522</strong>) ; Magellan meurt en route, mais l'expédition confirme par l'expérience que la Terre est ronde (les savants le savaient depuis l'Antiquité) et montre son immensité.</li>
        <li>Le <strong>traité de Tordesillas</strong> (<strong>1494</strong>) partage le monde à découvrir entre l'Espagne et le Portugal.</li>
      </ul>
      <h4>La conquête de l'Amérique et ses conséquences</h4>
      <ul>
        <li>Les <strong>conquistadors</strong> détruisent les grands empires : <strong>Cortés</strong> soumet les <strong>Aztèques</strong> (Mexique, 1519-1521), <strong>Pizarro</strong> les <strong>Incas</strong> (Pérou, à partir de 1532).</li>
        <li>Les populations amérindiennes s'effondrent (guerres, travail forcé, et surtout <strong>épidémies</strong> comme la variole) : on parle de <strong>choc microbien</strong>.</li>
        <li>La <strong>controverse de Valladolid</strong> (<strong>1550-1551</strong>) oppose <strong>Bartolomé de Las Casas</strong>, défenseur des Amérindiens, et <strong>Sepúlveda</strong>, qui justifie leur domination.</li>
        <li>Pour remplacer la main-d'œuvre amérindienne, les Européens déportent des Africains réduits en esclavage : c'est le début de la <strong>traite atlantique</strong> (commerce triangulaire).</li>
        <li>Les Européens rapportent or et argent (mines de <strong>Potosí</strong>) et de nouveaux produits (maïs, pomme de terre, tomate, cacao). C'est une première <strong>mondialisation</strong> des échanges.</li>
      </ul>
      <p><strong>Piège</strong> : Colomb ne « découvre » pas un continent vide ; l'Amérique était peuplée de millions d'habitants.</p>
    `},
    {id: "humanisme-reformes", title: "Humanisme, réformes et conflits religieux", content: `
      <h4>La Renaissance et l'humanisme</h4>
      <p>Aux XVe et XVIe siècles, l'Europe connaît la <strong>Renaissance</strong>, née en <strong>Italie</strong> (Florence). Les <strong>humanistes</strong> redécouvrent les textes de l'<strong>Antiquité</strong> grecque et latine, placent l'<strong>être humain</strong> au centre de leur réflexion et ont confiance dans l'éducation et l'esprit critique. Ils relisent aussi la Bible dans ses langues d'origine.</p>
      <ul>
        <li>L'<strong>imprimerie</strong> à caractères mobiles, mise au point par <strong>Gutenberg</strong> à Mayence vers <strong>1450-1455</strong> (première Bible imprimée), permet de diffuser rapidement les idées.</li>
        <li>Humanistes célèbres : <strong>Érasme</strong> (Pays-Bas, « prince des humanistes »), <strong>Rabelais</strong> et <strong>Montaigne</strong> (France), Thomas More (Angleterre).</li>
        <li>Artistes : <strong>Léonard de Vinci</strong> (<em>La Joconde</em>), <strong>Michel-Ange</strong> (plafond de la chapelle Sixtine), Raphaël. Ils utilisent la <strong>perspective</strong> et étudient l'anatomie.</li>
        <li>Sciences : <strong>Copernic</strong> affirme en <strong>1543</strong> que la Terre tourne autour du Soleil (<strong>héliocentrisme</strong>) ; <strong>Galilée</strong> le confirme au XVIIe siècle et est condamné par l'Église en 1633.</li>
      </ul>
      <h4>La Réforme protestante</h4>
      <p>Beaucoup de chrétiens critiquent les abus de l'Église : clergé mal formé, richesse des papes, et surtout la vente des <strong>indulgences</strong> (rachat des péchés contre de l'argent).</p>
      <ul>
        <li>En <strong>1517</strong>, le moine allemand <strong>Martin Luther</strong> publie ses <strong>95 thèses</strong> à Wittenberg. Pour lui, seule la <strong>foi</strong> sauve (pas les indulgences) et seule la <strong>Bible</strong> fait autorité ; il la traduit en allemand. Il est excommunié en 1521.</li>
        <li><strong>Jean Calvin</strong>, Français réfugié à <strong>Genève</strong>, organise une autre Église réformée.</li>
        <li>Les <strong>protestants</strong> gardent deux sacrements (baptême, communion) au lieu de sept, refusent l'autorité du pape, le culte des saints et de la Vierge ; les pasteurs peuvent se marier ; le culte se fait dans la langue des fidèles, dans un <strong>temple</strong> dépouillé. En Angleterre, Henri VIII crée l'Église anglicane (1534).</li>
      </ul>
      <h4>La Réforme catholique</h4>
      <p>L'Église catholique réagit au <strong>concile de Trente</strong> (<strong>1545-1563</strong>) : elle réaffirme ses dogmes (sept sacrements, autorité du pape, culte des saints), mais améliore la formation des prêtres (séminaires). Le nouvel ordre des <strong>jésuites</strong> (fondé par Ignace de Loyola, 1540) enseigne et part en mission. Les églises sont richement décorées (art <strong>baroque</strong>).</p>
      <h4>Les guerres de Religion en France (1562-1598)</h4>
      <ul>
        <li>Huit guerres opposent catholiques et protestants (appelés <strong>huguenots</strong>).</li>
        <li>Le <strong>massacre de la Saint-Barthélemy</strong>, le <strong>24 août 1572</strong> : des milliers de protestants sont tués à Paris puis en province.</li>
        <li>Le roi <strong>Henri IV</strong>, protestant converti au catholicisme, signe l'<strong>édit de Nantes</strong> en <strong>1598</strong> : le catholicisme reste religion du royaume, mais les protestants obtiennent la <strong>liberté de conscience</strong> et une liberté de culte limitée, ainsi que des places de sûreté. C'est une forme de <strong>tolérance</strong> religieuse.</li>
      </ul>
      <p><strong>Pièges</strong> : la Réforme (protestante) et la Réforme catholique (parfois appelée Contre-Réforme) sont deux choses différentes. L'édit de Nantes n'établit pas l'égalité totale entre religions.</p>
    `},
    {id: "roi-absolu", title: "Du Prince de la Renaissance au roi absolu : François Ier, Henri IV, Louis XIV", content: `
      <h4>François Ier, un prince de la Renaissance (1515-1547)</h4>
      <ul>
        <li>Il remporte la bataille de <strong>Marignan</strong> en <strong>1515</strong> en Italie, mais est battu et fait prisonnier à <strong>Pavie</strong> (1525) par Charles Quint.</li>
        <li>C'est un <strong>mécène</strong> : il protège les artistes (il fait venir <strong>Léonard de Vinci</strong> à Amboise, où il meurt en 1519) et fait construire des châteaux de style Renaissance (<strong>Chambord</strong>, Fontainebleau).</li>
        <li>Il renforce l'État : l'<strong>ordonnance de Villers-Cotterêts</strong> (<strong>1539</strong>) impose le <strong>français</strong> (au lieu du latin) dans les actes officiels et de justice, et oblige les curés à tenir des registres des baptêmes. Il fonde le Collège des lecteurs royaux (futur Collège de France, 1530).</li>
        <li>Il décide seul après avoir pris conseil ; ses ordonnances se terminent par « car tel est notre plaisir ».</li>
      </ul>
      <h4>Henri IV, le roi qui rétablit la paix (1589-1610)</h4>
      <ul>
        <li>Premier roi de la dynastie des <strong>Bourbons</strong>, il est protestant. Il se convertit au catholicisme en 1593 pour être accepté (« Paris vaut bien une messe », phrase qu'on lui attribue) et est sacré à Chartres en 1594.</li>
        <li>Il met fin aux guerres de Religion avec l'<strong>édit de Nantes</strong> (<strong>1598</strong>).</li>
        <li>Avec son ministre <strong>Sully</strong>, il redresse l'économie et les finances (agriculture, routes).</li>
        <li>Il est assassiné par <strong>Ravaillac</strong>, un catholique fanatique, en <strong>1610</strong>.</li>
      </ul>
      <p>Sous <strong>Louis XIII</strong> (1610-1643), le cardinal de <strong>Richelieu</strong> renforce l'autorité du roi face aux nobles et aux protestants.</p>
      <h4>Louis XIV, le roi absolu (1643-1715)</h4>
      <p>Roi à 4 ans, Louis XIV vit pendant son enfance la <strong>Fronde</strong> (1648-1653), révolte des nobles et du Parlement. En <strong>1661</strong>, à la mort du cardinal <strong>Mazarin</strong>, il décide de gouverner seul, sans Premier ministre : c'est le début de son <strong>règne personnel</strong>.</p>
      <ul>
        <li><strong>Monarchie absolue de droit divin</strong> : le roi tient son pouvoir de <strong>Dieu</strong> (théorisé par l'évêque <strong>Bossuet</strong>) et concentre tous les pouvoirs : il fait les lois, rend la justice, décide de la guerre et des impôts. Il ne convoque jamais les États généraux.</li>
        <li>Il gouverne avec des ministres choisis (comme <strong>Colbert</strong>, qui développe les <strong>manufactures</strong> royales et le commerce) et des <strong>intendants</strong> envoyés dans les provinces.</li>
        <li><strong>Versailles</strong> : il fait agrandir le château et y installe la cour en <strong>1682</strong>. La vie de cour, réglée par l'<strong>étiquette</strong>, permet de surveiller et de contrôler la noblesse. Le roi y met en scène sa gloire : symbole du <strong>Soleil</strong> (« le Roi-Soleil »).</li>
        <li>Il protège les arts pour sa gloire : Molière, Racine, Lully, Le Brun, Le Nôtre ; création d'académies.</li>
        <li>Il veut l'unité religieuse : il <strong>révoque l'édit de Nantes</strong> en <strong>1685</strong> (<strong>édit de Fontainebleau</strong>). Les protestants sont persécutés (dragonnades) et beaucoup s'enfuient à l'étranger.</li>
        <li>Il mène de nombreuses <strong>guerres</strong> qui agrandissent le royaume (Flandre, Franche-Comté, Alsace) mais ruinent le pays. À sa mort en 1715, le peuple est épuisé.</li>
      </ul>
      <h4>À retenir</h4>
      <p>Du XVIe au XVIIe siècle, le pouvoir du roi se renforce : on passe d'un prince qui gouverne en s'entourant d'artistes et de conseillers à un roi <strong>absolu</strong> qui décide seul. Piège : « absolu » ne veut pas dire « tyrannique » ; le roi doit respecter les lois de Dieu et les lois fondamentales du royaume (ex. : la couronne passe à l'aîné des fils).</p>
    `},
    {id: "reperes", title: "Repères chronologiques de 5e", content: `
      <h4>Les grandes périodes</h4>
      <p>Le <strong>Moyen Âge</strong> s'étend de la fin de l'Empire romain d'Occident (<strong>476</strong>) à la fin du XVe siècle (prise de Constantinople en <strong>1453</strong> ou découverte de l'Amérique en <strong>1492</strong>). Viennent ensuite les <strong>Temps modernes</strong> (XVIe-XVIIIe siècles). Rappel : le XVe siècle correspond aux années 1401 à 1500 ; l'année 1515 est au XVIe siècle.</p>
      <h4>Les dates à connaître (repères du programme et dates utiles)</h4>
      <table>
        <tr><th>Date</th><th>Événement</th></tr>
        <tr><td>330</td><td>Fondation de Constantinople</td></tr>
        <tr><td>476</td><td>Fin de l'Empire romain d'Occident</td></tr>
        <tr><td>527-565</td><td>Règne de Justinien à Byzance</td></tr>
        <tr><td><strong>622</strong></td><td><strong>L'hégire</strong> : départ de Mahomet pour Médine, début du calendrier musulman</td></tr>
        <tr><td>632</td><td>Mort de Mahomet</td></tr>
        <tr><td>762</td><td>Fondation de Bagdad</td></tr>
        <tr><td><strong>800</strong></td><td><strong>Couronnement impérial de Charlemagne</strong> à Rome</td></tr>
        <tr><td>843</td><td>Traité de Verdun</td></tr>
        <tr><td>987</td><td>Hugues Capet roi : début des Capétiens</td></tr>
        <tr><td>1054</td><td>Schisme entre catholiques et orthodoxes</td></tr>
        <tr><td>1095-1099</td><td>Appel d'Urbain II à Clermont, première croisade, prise de Jérusalem</td></tr>
        <tr><td>XIe-XIIIe s.</td><td>Âge des <strong>églises romanes et gothiques</strong>, essor des villes</td></tr>
        <tr><td>1214</td><td>Bataille de Bouvines (Philippe Auguste)</td></tr>
        <tr><td>1226-1270</td><td>Règne de Louis IX (saint Louis)</td></tr>
        <tr><td>1258</td><td>Prise de Bagdad par les Mongols</td></tr>
        <tr><td>1337-1453</td><td>Guerre de Cent Ans</td></tr>
        <tr><td>1347-1352</td><td>Peste noire</td></tr>
        <tr><td>1429-1431</td><td>Jeanne d'Arc (Orléans, sacre de Charles VII, mort à Rouen)</td></tr>
        <tr><td>Vers 1450</td><td>Imprimerie de Gutenberg</td></tr>
        <tr><td>1453</td><td>Prise de Constantinople par les Ottomans</td></tr>
        <tr><td><strong>1492</strong></td><td><strong>Premier voyage de Christophe Colomb</strong> ; fin de la Reconquista (Grenade)</td></tr>
        <tr><td>1515</td><td>Marignan (François Ier)</td></tr>
        <tr><td>1517</td><td>Les 95 thèses de Luther : début de la Réforme</td></tr>
        <tr><td>1519-1522</td><td>Tour du monde de l'expédition Magellan</td></tr>
        <tr><td>1520-1566</td><td>Règne de Soliman le Magnifique</td></tr>
        <tr><td>1539</td><td>Ordonnance de Villers-Cotterêts</td></tr>
        <tr><td>1545-1563</td><td>Concile de Trente</td></tr>
        <tr><td>1562-1598</td><td>Guerres de Religion en France</td></tr>
        <tr><td>1572</td><td>Massacre de la Saint-Barthélemy</td></tr>
        <tr><td><strong>1598</strong></td><td><strong>Édit de Nantes</strong> (Henri IV)</td></tr>
        <tr><td>1610</td><td>Assassinat d'Henri IV</td></tr>
        <tr><td><strong>1661-1715</strong></td><td><strong>Règne personnel de Louis XIV</strong></td></tr>
        <tr><td>1682</td><td>Installation de la cour à Versailles</td></tr>
        <tr><td>1685</td><td>Révocation de l'édit de Nantes</td></tr>
      </table>
      <h4>Les personnages clés</h4>
      <ul>
        <li><strong>Justinien</strong>, <strong>Charlemagne</strong>, <strong>Mahomet</strong>, <strong>Urbain II</strong>, <strong>Hugues Capet</strong>, <strong>Philippe Auguste</strong>, <strong>saint Louis</strong>, <strong>Jeanne d'Arc</strong>.</li>
        <li><strong>Charles Quint</strong>, <strong>Soliman le Magnifique</strong>, <strong>Christophe Colomb</strong>, <strong>Magellan</strong>, <strong>Las Casas</strong>.</li>
        <li><strong>Gutenberg</strong>, <strong>Érasme</strong>, <strong>Léonard de Vinci</strong>, <strong>Luther</strong>, <strong>Calvin</strong>.</li>
        <li><strong>François Ier</strong>, <strong>Henri IV</strong>, <strong>Louis XIV</strong>, <strong>Colbert</strong>.</li>
      </ul>
      <h4>Méthode : se repérer sur une frise</h4>
      <p>Pour placer une date sur une frise, repère d'abord le siècle (on ajoute 1 au nombre des centaines : 1214 est au XIIIe siècle ; mais 1500 est au XVe siècle). Indique les <strong>périodes</strong> (durées) par une barre colorée et les <strong>événements</strong> (dates précises) par un trait. Pense à ordonner : naissance de l'islam, puis Charlemagne, puis croisades, puis guerre de Cent Ans, puis grandes découvertes, puis Réforme, puis Louis XIV.</p>
    `}
  ],
  periods: [
    {"id":"p1","label":"Thème 1 : Byzance et les Carolingiens","dates":"Sep–Oct","themeIds":["byzance-carolingiens"]},
    {"id":"p2","label":"Thème 1 : le monde musulman","dates":"Oct–Nov","themeIds":["islam"]},
    {"id":"p3","label":"Thème 2 : seigneurs, paysans et villes","dates":"Nov–Jan","themeIds":["seigneurie","villes"]},
    {"id":"p4","label":"Thème 2 : l'État monarchique","dates":"Jan–Fév","themeIds":["capetiens"]},
    {"id":"p5","label":"Thème 3 : Charles Quint, Soliman et les découvertes","dates":"Mars","themeIds":["charles-quint-soliman"]},
    {"id":"p6","label":"Thème 3 : humanisme et réformes","dates":"Avr","themeIds":["humanisme-reformes"]},
    {"id":"p7","label":"Thème 3 : vers le roi absolu","dates":"Mai–Juin","themeIds":["roi-absolu","reperes"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["byzance-carolingiens","islam","seigneurie","villes","capetiens","charles-quint-soliman","humanisme-reformes","roi-absolu","reperes"]}
  ]
};
