// Histoire CM1
COURS["histoire-cm1"] = {
  label: "Histoire CM1",
  shortLabel: "Histoire",
  icon: "⚔️",
  level: "CM1",
  color: "histoire",
  cardClass: "histoire-cm1",
  themeClass: "cm1-theme",
  badgeClass: "badge-cm1",
  desc: "De la Préhistoire au Moyen Âge",
  themes: [
    {id: "prehistoire", title: "La Préhistoire", content: `
      <h4>Quand commence la Préhistoire ?</h4>
      <p>La Préhistoire commence avec l'apparition des premiers hommes (il y a environ <strong>3 millions d'années</strong>) et se termine avec l'invention de l'écriture (<strong>vers 3 300 av. J.-C.</strong>). Elle représente 99 % de l'histoire humaine.</p>
      <h4>L'évolution humaine</h4>
      <ul>
        <li><strong>Homo habilis</strong> (il y a ≈ 2,5 millions d'années) : premiers outils taillés, debout.</li>
        <li><strong>Homo erectus</strong> (il y a ≈ 1,8 million d'années) : maîtrise du feu, première sortie d'Afrique.</li>
        <li><strong>Homo neanderthalensis</strong> (il y a ≈ 400 000 ans) : enterrait ses morts, vivait en Europe.</li>
        <li><strong>Homo sapiens</strong> (il y a ≈ 300 000 ans) : notre ancêtre direct, langage élaboré, art.</li>
      </ul>
      <h4>Le Paléolithique — âge de la pierre taillée</h4>
      <ul>
        <li>Hommes <strong>nomades</strong> : ils se déplacent en suivant les troupeaux et les saisons.</li>
        <li>Chasseurs-cueilleurs : chasse au mammouth, au renne, au bison, cueillette de baies, racines, champignons.</li>
        <li>Outils taillés dans le <strong>silex</strong> : couteaux, grattoirs, pointes de flèche, harpons en os.</li>
        <li>Maîtrise du <strong>feu</strong> : cuisson des aliments, chaleur, protection contre les prédateurs, lumière.</li>
        <li>Habitat : grottes, huttes de branches, tentes de peaux de bêtes.</li>
        <li><strong>Art rupestre</strong> : peintures sur les parois des grottes représentant des animaux (bisons, chevaux, mammouths), des mains et des symboles.</li>
      </ul>
      <div class="exemple">Grotte de Lascaux (Dordogne) : plus de 1 500 peintures et gravures, vieilles d'environ 17 000 ans, découvertes en 1940. Grotte Chauvet (Ardèche) : ≈ 36 000 ans — les plus anciennes connues en France.</div>
      <h4>Le Néolithique — la révolution agricole (≈ 8 000 av. J.-C.)</h4>
      <ul>
        <li>Les hommes deviennent <strong>sédentaires</strong> : ils s'installent dans des villages permanents.</li>
        <li><strong>Agriculture</strong> : culture du blé, de l'orge, des lentilles. On sème, on récolte, on stocke.</li>
        <li><strong>Élevage</strong> : moutons, chèvres, bœufs, porcs. On ne chasse plus uniquement.</li>
        <li><strong>Poterie</strong> : fabrication de récipients en argile cuite pour stocker la nourriture et l'eau.</li>
        <li><strong>Tissage</strong> : on file la laine et le lin pour faire des vêtements.</li>
        <li><strong>Mégalithes</strong> : constructions en grandes pierres — dolmens (tombes collectives), menhirs (pierres dressées), cromlechs (cercles de pierres comme Stonehenge). Alignements de Carnac (Bretagne) : 4 000 menhirs sur 4 km.</li>
      </ul>
      <h4>L'Âge des métaux</h4>
      <ul>
        <li><strong>Âge du cuivre puis du bronze</strong> (≈ 3 000 av. J.-C.) : alliage cuivre + étain → outils et armes plus solides.</li>
        <li><strong>Âge du fer</strong> (≈ 800 av. J.-C.) : le fer est plus solide et abondant. Haches, épées, charrues en fer.</li>
        <li>Le commerce se développe : on échange du métal, de la céramique, du sel entre régions éloignées.</li>
      </ul>
      <div class="regle">🔑 Le Néolithique est une révolution : passer de cueillir à cultiver change tout — alimentation plus stable, villages permanents, division du travail, début des sociétés organisées. La Préhistoire n'a pas laissé d'écrits : on la connaît uniquement grâce aux objets et squelettes retrouvés par les archéologues.</div>`},
    {id: "gaulois", title: "Les Gaulois & la conquête romaine", content: `
      <h4>Qui sont les Gaulois ?</h4>
      <p>Les Gaulois sont des peuples <strong>celtes</strong> installés en Gaule à partir du VIII<sup>e</sup> siècle av. J.-C. La Gaule correspond à peu près à la France, la Belgique et le nord de l'Italie actuels. Ils sont organisés en <strong>tribus rivales</strong> : les Arvernes (Auvergne), les Éduens (Bourgogne), les Parisii (région de Paris), les Vénètes (Bretagne)…</p>
      <h4>La société gauloise</h4>
      <ul>
        <li><strong>Les druides</strong> : caste des prêtres-savants. Ils connaissent la médecine, le droit, l'astronomie. Ils transmettent leur savoir oralement (pas par écrit). Ils forment des jeunes pendant jusqu'à 20 ans.</li>
        <li><strong>Les guerriers</strong> : noblesse militaire avec chevaux, épées de fer, boucliers. Le courage au combat est la valeur suprême.</li>
        <li><strong>Le peuple</strong> : agriculteurs, artisans (excellents forgerons, chaudronniers, orfèvres), marchands.</li>
      </ul>
      <h4>La vie quotidienne gauloise</h4>
      <ul>
        <li><strong>L'oppidum</strong> : ville fortifiée sur une hauteur (Gergovie, Bibracte). Centre commercial et artisanal.</li>
        <li>Maisons rondes en bois et torchis, toits de chaume.</li>
        <li>Nourriture : bouillie de céréales, viande de porc et de sanglier, poisson, cervoise (bière d'orge), miel.</li>
        <li>Vêtements : braies (pantalons), tuniques de laine aux couleurs vives, torques (colliers d'or) pour les nobles.</li>
        <li>Commerce actif avec les Grecs de Marseille (Massalia) et les Romains : vin, céramiques contre or, fourrures, esclaves.</li>
      </ul>
      <h4>La conquête romaine (58–51 av. J.-C.)</h4>
      <ul>
        <li><strong>Jules César</strong>, général romain ambitieux, conquiert la Gaule en 7 campagnes militaires. Il en fait le récit dans la <em>Guerre des Gaules</em>.</li>
        <li>Les Gaulois résistent mais leurs tribus manquent d'unité.</li>
        <li><strong>Vercingétorix</strong>, jeune chef arverne (≈ 25 ans), réussit à unifier les tribus gauloises et adopte la tactique de la <em>terre brûlée</em> : détruire les vivres pour affamer les Romains.</li>
        <li>Victoire gauloise à <strong>Gergovie (52 av. J.-C.)</strong> → premier revers de César.</li>
        <li><strong>Siège d'Alésia (52 av. J.-C.)</strong> : César construit une double enceinte de fortifications (contrevallation et circonvallation) autour d'Alésia, piégeant Vercingétorix. Après l'échec d'une armée de secours gauloise de 250 000 hommes, Vercingétorix se rend. Il sera exécuté à Rome 6 ans plus tard.</li>
        <li>La Gaule devient la province romaine de <em>Gallia</em>.</li>
      </ul>
      <h4>La Gaule romaine — la romanisation (Ier–IVe siècle)</h4>
      <ul>
        <li>Villes nouvelles avec <strong>forum</strong> (place publique), <strong>thermes</strong> (bains publics), amphithéâtres, temples, aqueducs.</li>
        <li>Monuments encore visibles : Pont du Gard (aqueduc, 49 m de haut), arènes de Nîmes, théâtre d'Orange.</li>
        <li>Réseau de <strong>routes pavées</strong> (plus de 80 000 km dans l'empire) facilitant le commerce et les déplacements militaires.</li>
        <li>Le <strong>latin</strong> se diffuse peu à peu, mélangé au gaulois → donnera le français plusieurs siècles plus tard.</li>
        <li>La religion gauloise se mélange à la religion romaine. Puis le <strong>christianisme</strong> se répand en Gaule dès le Ier siècle.</li>
        <li>Développement de <em>Lugdunum</em> (Lyon), capitale des Gaules, et de <em>Lutetia</em> (Paris).</li>
      </ul>
      <div class="regle">🔑 Les Gaulois ne disparaissent pas : ils s'intègrent progressivement à la culture romaine → naissance de la civilisation gallo-romaine. Le français vient principalement du latin, héritage de cette romanisation.</div>`},
    {id: "moyen-age-debut", title: "Le début du Moyen Âge", content: `
      <h4>La chute de l'Empire romain d'Occident (476)</h4>
      <ul>
        <li><strong>476 ap. J.-C.</strong> : Le dernier empereur romain d'Occident, Romulus Augustule, est déposé → début conventionnel du Moyen Âge.</li>
        <li>L'empire est affaibli depuis des décennies par les crises économiques, les guerres civiles et les invasions.</li>
        <li>Des peuples germaniques (appelés « <strong>Barbares</strong> » par les Romains, c'est-à-dire « étrangers ») s'installent en Gaule : <strong>Francs</strong> (nord), Wisigoths (sud-ouest), Burgondes (Bourgogne).</li>
        <li>Les <strong>Vikings</strong> (Normands) mèneront des raids dévastateurs en France aux IX<sup>e</sup>–X<sup>e</sup> siècles, remontant les fleuves jusqu'à Paris.</li>
      </ul>
      <h4>Clovis et le royaume franc (481–511)</h4>
      <ul>
        <li><strong>481</strong> : Clovis devient roi des Francs à 15 ans. Il est déjà un guerrier redoutable.</li>
        <li>Il unifie progressivement la Gaule en battant les Romains (Soissons, 486), les Alamans (Tolbiac, 496), les Wisigoths (Vouillé, 507).</li>
        <li><strong>496 — Baptême de Clovis à Reims</strong> par saint Rémi : il se convertit au <strong>christianisme catholique</strong>, le seul des rois germaniques à choisir la foi de Rome (les autres sont ariens). Alliance précieuse avec l'Église.</li>
        <li>Clovis fonde la <strong>dynastie mérovingienne</strong> (du nom de son ancêtre légendaire, Mérovée). Paris devient sa capitale.</li>
        <li>Après lui, les Mérovingiens s'affaiblissent — les maires du palais prennent le pouvoir réel.</li>
      </ul>
      <h4>Les Carolingiens — Charles Martel et Pépin le Bref</h4>
      <ul>
        <li><strong>Charles Martel</strong> (715–741), maire du palais, arrête l'invasion arabe à la <strong>bataille de Poitiers (732)</strong>. Il est considéré comme le sauveur de l'Europe chrétienne.</li>
        <li><strong>Pépin le Bref</strong> (751) : premier roi carolingien, sacré par le pape. Il offre des terres au pape → naissance des États pontificaux.</li>
      </ul>
      <h4>Charlemagne (768–814)</h4>
      <ul>
        <li>Fils de Pépin le Bref, il règne sur un immense empire couvrant la France, l'Allemagne, l'Italie du nord, une partie de l'Espagne.</li>
        <li><strong>25 décembre 800</strong> : Couronné <em>Empereur d'Occident</em> par le pape Léon III à Rome dans la basilique Saint-Pierre.</li>
        <li>Réformes importantes : monnaie unifiée (le denier d'argent), poids et mesures communs, cartulaires pour l'administration.</li>
        <li><strong>Éducation</strong> : il crée l'<em>école palatine</em> (à la cour) et ordonne d'ouvrir des écoles dans chaque cathédrale et monastère. Il s'entoure d'intellectuels (Alcuin).</li>
        <li>Il fait copier les manuscrits latins pour préserver le savoir antique : <em>la Renaissance carolingienne</em>.</li>
        <li><strong>843 — Traité de Verdun</strong> : ses trois petits-fils se partagent l'empire → naissance de la <strong>Francie occidentale</strong> (future France) et de la <strong>Francie orientale</strong> (future Allemagne).</li>
      </ul>
      <div class="regle">🔑 Le Moyen Âge dure du V<sup>e</sup> au XV<sup>e</sup> siècle (476 → 1492). Clovis donne à la France sa première unité religieuse. Charlemagne jette les bases de l'éducation et de l'administration. Le partage de 843 crée les frontières de l'Europe médiévale.</div>`},
    {id: "feodalite", title: "La société féodale et l'Église", content: `
      <h4>La pyramide féodale</h4>
      <p>La société médiévale est rigidement organisée en <strong>trois ordres</strong>, considérés comme voulus par Dieu :</p>
      <ul>
        <li><strong>Ceux qui prient</strong> (<em>oratores</em>) : le clergé — pape, évêques, prêtres, moines. Environ 1 % de la population, mais très puissants.</li>
        <li><strong>Ceux qui combattent</strong> (<em>bellatores</em>) : la noblesse — rois, seigneurs, chevaliers. Environ 5 % de la population.</li>
        <li><strong>Ceux qui travaillent</strong> (<em>laboratores</em>) : le peuple — paysans (environ <strong>90 % de la population</strong>), artisans, marchands.</li>
      </ul>
      <h4>Le système féodal — liens de vassalité</h4>
      <ul>
        <li>Le roi concède des terres (<strong>fiefs</strong>) à des seigneurs en échange de leur <strong>hommage</strong> (serment de fidélité) et de leur service militaire.</li>
        <li>Le seigneur qui reçoit un fief devient <strong>vassal</strong> de son suzerain. Un même seigneur peut être suzerain pour certains et vassal pour d'autres.</li>
        <li>Les paysans (<strong>serfs</strong> : attachés à la terre comme esclaves, ou <strong>vilains</strong> : libres mais soumis) cultivent la terre et doivent au seigneur les <strong>corvées</strong> (travail gratuit), des taxes (cens, champart, taille) et le <strong>ban</strong> (usage obligatoire du moulin, du four, du pressoir du seigneur).</li>
      </ul>
      <h4>Le château fort</h4>
      <ul>
        <li>Résidence du seigneur et lieu de refuge pour la population lors des attaques.</li>
        <li>Évolue du donjon en bois (X<sup>e</sup> s.) au château de pierre avec douves, pont-levis, créneaux, meurtrières (XII<sup>e</sup>–XIV<sup>e</sup> s.).</li>
        <li>La garnison de chevaliers défend le territoire. En échange, les paysans payent leur protection.</li>
      </ul>
      <h4>Le chevalier médiéval</h4>
      <ul>
        <li><strong>L'adoubement</strong> : cérémonie d'entrée dans la chevalerie (vers 20 ans). On reçoit l'épée, l'écu et les éperons d'or.</li>
        <li>Armure complète : haubert de mailles puis armure de plaques d'acier (très lourde : 25–30 kg).</li>
        <li><strong>Le code de chevalerie</strong> : bravoure, loyauté envers le suzerain, protection des faibles, respect de l'Église.</li>
        <li>Les <strong>tournois</strong> : combats simulés pour s'entraîner et se faire remarquer.</li>
      </ul>
      <h4>Le rôle de l'Église</h4>
      <ul>
        <li><strong>Omniprésente</strong> dans la vie quotidienne : baptême, mariage, mort, calendrier liturgique rythme l'année (Noël, Pâques, fêtes des saints).</li>
        <li>Elle construit les <strong>cathédrales romanes</strong> (murs épais, petites fenêtres, voûtes en plein cintre) puis <strong>gothiques</strong> (arcs boutants, grandes rosaces, vitraux colorés — Notre-Dame de Paris, Chartres, Reims).</li>
        <li>Elle tient les registres (naissances, mariages, décès), enseigne dans les écoles monastiques et universitaires.</li>
        <li>Les <strong>moines</strong> dans les monastères copient les manuscrits antiques, soignent les malades (herboristerie), cultivent et fabriquent de la bière et du vin.</li>
        <li>Les <strong>Croisades</strong> (1095–1291) : expéditions armées en Terre Sainte organisées par le pape pour reprendre Jérusalem aux musulmans. 7 croisades principales. Échanges commerciaux et culturels entre Orient et Occident.</li>
      </ul>
      <div class="regle">🔑 La féodalité est un système de liens personnels fondé sur la fidélité, le service et la protection. Chaque seigneur est vassal d'un plus puissant, jusqu'au roi. L'Église est la seule institution présente dans tout l'Occident médiéval — elle dépasse les frontières des royaumes.</div>`},
    {id: "fin-moyen-age", title: "La fin du Moyen Âge", content: `
      <h4>La Peste Noire (1347–1351)</h4>
      <ul>
        <li>La <strong>peste bubonique</strong> arrive d'Asie via les ports méditerranéens. Elle se transmet par les puces des rats.</li>
        <li>En 4 ans, elle tue entre <strong>un tiers et la moitié</strong> de la population européenne (25 millions de morts).</li>
        <li>Elle provoque des crises économiques, sociales et religieuses profondes : manque de main-d'œuvre, révoltes paysannes (<em>Jacqueries</em> en France, 1358).</li>
        <li>La peur de la mort devient omniprésente dans l'art : thème des <em>danses macabres</em>.</li>
      </ul>
      <h4>La Guerre de Cent Ans (1337–1453)</h4>
      <p>Ce n'est pas une seule guerre mais une série de conflits entre la France et l'Angleterre, souvent interrompus par des trêves.</p>
      <ul>
        <li><strong>Cause</strong> : le roi d'Angleterre, Édouard III, revendique la couronne de France. Les deux royaumes s'affrontent pour le contrôle de la Guyenne (Aquitaine).</li>
        <li><strong>Défaites françaises</strong> : Crécy (1346), Poitiers (1356 — le roi Jean II est capturé !), Azincourt (1415).</li>
        <li>Le roi anglais Henri V épouse la fille du roi de France et obtient la couronne de France par le <strong>traité de Troyes (1420)</strong>. Paris est occupée.</li>
        <li>Le dauphin Charles n'a plus qu'un petit territoire autour de Bourges.</li>
      </ul>
      <h4>Jeanne d'Arc (1412–1431)</h4>
      <ul>
        <li>Jeune paysanne de Domrémy (Lorraine), née dans une famille modeste. Elle dit entendre les voix de saints (Michel, Catherine, Marguerite) lui ordonnant de « bouter les Anglais hors de France ».</li>
        <li>Elle convainc le dauphin <strong>Charles VII</strong> à Chinon (1429) et obtient une armée.</li>
        <li><strong>8 mai 1429</strong> : Elle délivre Orléans assiégée par les Anglais depuis 7 mois. C'est un tournant militaire et moral décisif.</li>
        <li><strong>Juillet 1429</strong> : Charles VII est sacré roi à Reims — Jeanne est à ses côtés.</li>
        <li>Capturée par les <strong>Bourguignons</strong> (alliés des Anglais) en 1430, vendue aux Anglais. Jugée par un tribunal ecclésiastique pro-anglais pour hérésie.</li>
        <li><strong>30 mai 1431</strong> : Brûlée vive sur la place du Vieux-Marché à Rouen. Elle a 19 ans.</li>
        <li>Réhabilitée par un nouveau procès en 1456. Béatifiée en 1909, <strong>canonisée en 1920</strong>. Fête nationale : 2e dimanche de mai.</li>
      </ul>
      <h4>La fin de la guerre et l'ouverture des Temps Modernes</h4>
      <ul>
        <li>Après Jeanne d'Arc, la France reprend progressivement ses territoires. Les Anglais sont définitivement chassés de France en <strong>1453</strong> (sauf Calais, jusqu'en 1558).</li>
        <li><strong>L'imprimerie de Gutenberg</strong> (vers 1450) : la Bible peut être reproduite en masse. Le savoir circule plus vite et plus loin. Les livres ne sont plus réservés aux monastères.</li>
        <li><strong>1453</strong> : Chute de Constantinople (Empire byzantin) face aux Ottomans → des savants grecs fuient en Occident avec leurs manuscrits.</li>
        <li><strong>1492</strong> : Christophe Colomb, financé par la reine d'Espagne Isabelle la Catholique, atteint l'Amérique. C'est la fin du Moyen Âge et le début des <strong>Temps Modernes</strong>.</li>
        <li>La <strong>Renaissance</strong> : retour aux textes antiques, développement des arts (Léonard de Vinci, Michel-Ange), sciences, explorations.</li>
      </ul>
      <div class="regle">🔑 Jeanne d'Arc est le symbole national du courage, de la foi et de l'amour de la patrie. La Guerre de Cent Ans forge le sentiment national français : pour la première fois, des gens de toute la France se battent pour « la France » et non pour leur seigneur.</div>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["prehistoire","gaulois"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["moyen-age-debut"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["feodalite"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["fin-moyen-age"]},
    {"id":"p5","label":"Période 5 — révision","dates":"Mai–Juin","themeIds":["prehistoire","gaulois","moyen-age-debut","feodalite","fin-moyen-age"]}
  ]
};
