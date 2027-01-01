// Histoire CE2 (programme : « Questionner l'espace et le temps », cycle 2, BO n°31 du 30 juillet 2020)
COURS["histoire-ce2"] = {
  label: "Histoire CE2",
  shortLabel: "Histoire",
  icon: "⏳",
  level: "CE2",
  color: "histoire",
  cardClass: "histoire-ce2",
  themeClass: "histoire-theme",
  badgeClass: "badge-ce2",
  desc: "Calendrier et durées · Frise · Grandes périodes · Modes de vie · Images du monde",
  themes: [
    {id: "calendrier-ce2", title: "Les jours, les mois et les saisons", content: `
      <h4>Des rythmes qui recommencent</h4>
      <p>Le jour et la nuit reviennent sans arrêt. Les semaines, les mois et les saisons aussi. On dit que ce sont des <strong>rythmes cycliques</strong> : quand le cycle est fini, il recommence.</p>
      <h4>La journée et la semaine</h4>
      <p>Un jour complet dure <strong>24 heures</strong>. Il commence à minuit. Il comprend la nuit, le matin, l'après-midi et la soirée. Midi, c'est 12 heures.</p>
      <p>Une semaine a <strong>7 jours</strong> : lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche.</p>
      <p>Après dimanche, lundi revient. On peut dessiner les jours sur une roue : la <strong>roue des jours</strong>. Elle tourne sans fin.</p>
      <p>L'<strong>emploi du temps</strong> montre l'ordre des moments d'une journée, avec leurs heures.</p>
      <div class="exemple">8 h 30 : français. 10 h : récréation. 10 h 15 : maths. 11 h 30 : déjeuner. La récréation vient après le français et avant les maths.</div>
      <h4>Les 12 mois</h4>
      <table><tr><th>Durée</th><th>Mois</th></tr>
        <tr><td>31 jours</td><td>janvier, mars, mai, juillet, août, octobre, décembre</td></tr>
        <tr><td>30 jours</td><td>avril, juin, septembre, novembre</td></tr>
        <tr><td>28 ou 29 jours</td><td>février</td></tr></table>
      <p>Une année a <strong>12 mois</strong> et <strong>365 jours</strong>. Presque tous les 4 ans, elle a 366 jours : c'est une <strong>année bissextile</strong>. Février a alors 29 jours.</p>
      <h4>Les 4 saisons en France métropolitaine</h4>
      <table><tr><th>Saison</th><th>Début</th><th>Ce que l'on remarque</th></tr>
        <tr><td>Printemps</td><td>vers le 20 mars</td><td>les bourgeons s'ouvrent, les jours allongent</td></tr>
        <tr><td>Été</td><td>vers le 21 juin</td><td>les journées sont longues et chaudes</td></tr>
        <tr><td>Automne</td><td>vers le 22 septembre</td><td>beaucoup de feuilles tombent, les jours raccourcissent</td></tr>
        <tr><td>Hiver</td><td>vers le 21 décembre</td><td>les journées sont courtes et froides</td></tr></table>
      <h4>Lire et écrire une date</h4>
      <p>Une date donne le jour, le mois et l'année. On peut l'écrire en lettres ou en chiffres.</p>
      <div class="exemple">Le 14 juillet 2026 s'écrit aussi 14/07/2026. Juillet est le 7<sup>e</sup> mois de l'année.</div>
      <h4>Des événements qui reviennent</h4>
      <p>Un événement <strong>quotidien</strong> revient chaque jour (le petit déjeuner). Un événement <strong>hebdomadaire</strong> revient chaque semaine (le marché du samedi). Un événement <strong>mensuel</strong> revient chaque mois. Un événement <strong>annuel</strong> revient chaque année (ton anniversaire).</p>
      <h4>Le piège</h4>
      <p>Les saisons ne commencent pas le 1<sup>er</sup> janvier. L'hiver commence en décembre et se termine en mars de l'année suivante.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Dire dans l'ordre les jours, les mois et les saisons.</li><li>Trouver une date sur un calendrier.</li><li>Écrire une date en chiffres.</li><li>Dire si un événement est quotidien, hebdomadaire, mensuel ou annuel.</li><li>Lire un emploi du temps.</li></ul>`},
    {id: "durees-ce2", title: "L'heure et les durées", content: `
      <h4>Mesurer le temps</h4>
      <p>Autrefois, on utilisait le <strong>cadran solaire</strong> (l'ombre tourne avec le Soleil) et le <strong>sablier</strong> (le sable coule). Aujourd'hui, on utilise l'horloge, la montre, le réveil et le <strong>chronomètre</strong>.</p>
      <h4>Lire l'heure à aiguilles</h4>
      <ul><li>La <strong>petite aiguille</strong> montre les heures. Elle fait un tour en 12 heures.</li><li>La <strong>grande aiguille</strong> montre les minutes. Elle fait un tour en 60 minutes.</li><li>D'un nombre au suivant, la grande aiguille avance de 5 minutes.</li></ul>
      <div class="exemple">La petite aiguille est entre 3 et 4. La grande est sur le 6. Il est 3 h 30 le matin, ou 15 h 30 l'après-midi.</div>
      <p>À partir de 1 heure de l'après-midi, on ajoute 12 : 2 heures de l'après-midi, c'est 14 heures (2 + 12 = 14).</p>
      <p>Sur une montre à <strong>affichage digital</strong>, on lit directement les nombres : 14:05 veut dire 14 heures et 5 minutes.</p>
      <h4>Les unités de durée</h4>
      <table><tr><th>Unité</th><th>Elle vaut</th></tr>
        <tr><td>1 minute</td><td>60 secondes</td></tr>
        <tr><td>1 heure</td><td>60 minutes</td></tr>
        <tr><td>1 jour</td><td>24 heures</td></tr>
        <tr><td>1 semaine</td><td>7 jours</td></tr>
        <tr><td>1 mois</td><td>28, 29, 30 ou 31 jours</td></tr>
        <tr><td>1 année</td><td>12 mois, ou 365 jours (366 si elle est bissextile)</td></tr>
        <tr><td>1 siècle</td><td>100 ans</td></tr>
        <tr><td>1 millénaire</td><td>1 000 ans, ou 10 siècles</td></tr></table>
      <h4>Calculer une durée</h4>
      <p>Une heure dit <strong>quand</strong>. Une durée dit <strong>combien de temps</strong>. Pour la trouver, avance par petits bonds.</p>
      <div class="exemple">Un film commence à 14 h 40 et finit à 16 h 10.<br>De 14 h 40 à 15 h : 20 minutes.<br>De 15 h à 16 h : 1 heure.<br>De 16 h à 16 h 10 : 10 minutes.<br>Le film dure 1 h 30 min.</div>
      <h4>Estimer une durée</h4>
      <p>Se brosser les dents prend 2 minutes. Une récréation dure environ un quart d'heure. Une nuit de sommeil dure plusieurs heures. Une durée peut sembler longue quand on s'ennuie : il faut la mesurer pour savoir.</p>
      <h4>Le piège</h4>
      <p>Dans une heure, il y a 60 minutes et non 100. Une demi-heure dure donc 30 minutes, et un quart d'heure 15 minutes.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Lire l'heure sur une horloge à aiguilles et sur un écran.</li><li>Choisir le bon instrument pour mesurer une durée.</li><li>Comparer des durées et les ranger.</li><li>Calculer une durée avec des bonds.</li></ul>`},
    {id: "reperes-ce2", title: "Les siècles et les millénaires", content: `
      <h4>De grandes unités de temps</h4>
      <p>Pour raconter l'histoire, les jours et les mois sont trop petits. On compte avec de plus grandes unités.</p>
      <table><tr><th>Unité</th><th>Durée</th></tr>
        <tr><td>Une décennie</td><td>10 ans</td></tr>
        <tr><td>Un siècle</td><td>100 ans, donc 10 décennies</td></tr>
        <tr><td>Un millénaire</td><td>1 000 ans, donc 10 siècles</td></tr></table>
      <h4>Les chiffres romains</h4>
      <p>On écrit souvent les siècles en <strong>chiffres romains</strong> : I = 1, V = 5, X = 10.</p>
      <ul><li>Un petit chiffre placé <strong>après</strong> s'ajoute : VI = 5 + 1 = 6.</li><li>Un petit chiffre placé <strong>avant</strong> se retire : IX = 10 − 1 = 9.</li></ul>
      <div class="exemple">XV = 15 ; XVIII = 18 ; XIX = 19 ; XX = 20 ; XXI = 21.</div>
      <h4>Trouver le siècle d'une année</h4>
      <p>Le 1<sup>er</sup> siècle va de l'an 1 à l'an 100. Le 2<sup>e</sup> siècle va de 101 à 200. Nous vivons au <strong>XXI<sup>e</sup> siècle</strong> : il va de 2001 à 2100.</p>
      <div class="regle">Je cache les deux derniers chiffres de l'année, puis j'ajoute 1.</div>
      <div class="exemple">1789 : je cache 89, il reste 17. 17 + 1 = 18. C'est le XVIII<sup>e</sup> siècle.<br>1492 : 14 + 1 = 15. C'est le XV<sup>e</sup> siècle.<br>800 est un cas spécial : c'est le VIII<sup>e</sup> siècle.</div>
      <h4>Le piège des années en 00</h4>
      <p>Si l'année finit par 00, on n'ajoute pas 1. L'an 1900 est la dernière année du XIX<sup>e</sup> siècle. Le XX<sup>e</sup> siècle commence en 1901.</p>
      <h4>Avant et après Jésus-Christ</h4>
      <p>Notre calendrier compte les années à partir d'un point de départ : la date donnée à la naissance de Jésus-Christ. Pour les années d'avant, on écrit <strong>av. J.-C.</strong> Il n'y a pas d'année zéro.</p>
      <p>Avant Jésus-Christ, on compte à l'envers. Plus le nombre est grand, plus la date est ancienne.</p>
      <div class="exemple">300 av. J.-C. est plus ancien que 52 av. J.-C.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Donner la durée d'une décennie, d'un siècle et d'un millénaire.</li><li>Lire les chiffres romains jusqu'à XXI.</li><li>Trouver le siècle d'une année.</li><li>Ranger des dates, même avant Jésus-Christ.</li></ul>`},
    {id: "generations-ce2", title: "Les générations et la mémoire familiale", content: `
      <h4>Le temps ne revient pas en arrière</h4>
      <p>Les jours de la semaine recommencent. Mais un jour passé ne revient jamais. Tu ne seras plus jamais un bébé. On dit que le temps est <strong>irréversible</strong>.</p>
      <p>L'<strong>éphéméride</strong> est un calendrier dont on arrache une feuille chaque jour. La feuille arrachée ne revient pas : le temps passé non plus.</p>
      <h4>Les générations</h4>
      <p>Une <strong>génération</strong> regroupe des personnes nées à peu près à la même époque. Entre deux générations d'une famille, il y a souvent <strong>25 à 30 ans</strong>.</p>
      <div class="exemple">Moi, puis mes parents, puis mes grands-parents, puis mes arrière-grands-parents : cela fait 4 générations.</div>
      <p>En un siècle, il y a donc 3 ou 4 générations.</p>
      <h4>L'arbre généalogique</h4>
      <p>Un <strong>arbre généalogique</strong> montre les membres d'une famille et leurs liens. Chaque ligne correspond à une génération. Les <strong>ancêtres</strong> sont les personnes de la famille qui ont vécu avant nous. Les <strong>descendants</strong> viennent après.</p>
      <ul><li>Le frère de mon père ou de ma mère est mon <strong>oncle</strong>.</li><li>La sœur de mon père ou de ma mère est ma <strong>tante</strong>.</li><li>Leurs enfants sont mes <strong>cousins</strong> et mes <strong>cousines</strong>.</li></ul>
      <p>Toutes les familles sont différentes : familles recomposées, adoptives, avec un parent, avec deux mamans ou deux papas.</p>
      <h4>La mémoire familiale</h4>
      <p>Les personnes âgées peuvent raconter leur enfance. C'est un <strong>témoignage</strong>. Les photos, les lettres et les objets anciens aident aussi à connaître le passé.</p>
      <div class="exemple">Questions à poser : comment allais-tu à l'école ? À quoi jouais-tu ? Y avait-il un téléphone chez toi ?</div>
      <p>Attention : on peut oublier ou se tromper. On compare donc plusieurs témoignages et des documents.</p>
      <h4>La frise de ma vie</h4>
      <p>Trace une ligne. Place une marque par année, toujours à la même distance. Écris ensuite les événements : ma naissance, mes premiers pas, mon entrée à l'école, mon CP, mon CE2.</p>
      <p>On peut agrandir la frise. Une marque peut valoir 10 ans. On y place alors la naissance des parents et des grands-parents. On ajoute aussi des événements de l'école, de la ville, du pays ou du monde.</p>
      <div class="exemple">Frise d'une famille : 1955, naissance de la grand-mère ; 1969, des humains marchent sur la Lune ; 1985, naissance du père ; 2002, arrivée des pièces et des billets en euros ; 2018, naissance de l'enfant. En 1969, la grand-mère avait 14 ans : 1969 − 1955 = 14.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Expliquer le mot génération.</li><li>Lire un arbre généalogique simple.</li><li>Poser des questions à un témoin.</li><li>Placer des événements de ta vie dans l'ordre.</li></ul>`},
    {id: "frise-ce2", title: "La frise et les traces du passé", content: `
      <h4>Situer des événements</h4>
      <ul><li><strong>Avant</strong> : l'événement est plus ancien. Il est <strong>antérieur</strong>.</li><li><strong>Après</strong> : l'événement est plus récent. Il est <strong>postérieur</strong>.</li><li><strong>En même temps</strong> : les événements sont <strong>simultanés</strong>.</li><li><strong>L'un après l'autre</strong> : les événements se <strong>succèdent</strong>.</li><li><strong>Sans s'arrêter</strong> : une chose dure, elle <strong>continue</strong>.</li></ul>
      <p>Mots utiles : d'abord, ensuite, puis, enfin, autrefois, pendant, depuis, au fil du temps, il y a longtemps.</p>
      <div class="regle">Pour savoir il y a combien d'années, je soustrais : année de départ − année de l'événement.</div>
      <div class="exemple">La tour Eiffel est terminée en 1889. En 2025, c'était il y a 136 ans, car 2025 − 1889 = 136.</div>
      <h4>L'ordre du temps dans un récit</h4>
      <p>Un récit ne raconte pas toujours les faits dans l'ordre. Je cherche les dates et les petits mots de temps.</p>
      <div class="exemple">« Le soir, la fillette retrouve enfin son chat. Il s'était enfui le matin. Pendant qu'elle le cherchait, il dormait au grenier. »<br>Dans l'ordre : le chat s'enfuit ; la fillette le cherche pendant qu'il dort ; elle le retrouve. Chercher et dormir sont simultanés.</div>
      <h4>La frise chronologique</h4>
      <p>Une <strong>frise chronologique</strong> est une ligne du temps. On la lit de gauche, le plus ancien, à droite, le plus récent. Les <strong>dates</strong> sont des points. Les <strong>périodes</strong> sont des morceaux de la ligne.</p>
      <div class="regle">Sur une frise, une même longueur représente toujours une même durée.</div>
      <div class="exemple">Si 1 cm représente 100 ans, alors 5 cm représentent 500 ans.</div>
      <h4>Les grandes périodes</h4>
      <table><tr><th>Période</th><th>Début</th></tr>
        <tr><td>Préhistoire</td><td>les premiers humains, il y a environ 3 millions d'années</td></tr>
        <tr><td>Antiquité</td><td>l'invention de l'écriture, vers 3300 av. J.-C.</td></tr>
        <tr><td>Moyen Âge</td><td>476, la fin de l'Empire romain d'Occident</td></tr>
        <tr><td>Temps modernes</td><td>1492, Christophe Colomb arrive en Amérique</td></tr>
        <tr><td>Époque contemporaine</td><td>1789, la Révolution française</td></tr></table>
      <p>Chaque période s'arrête quand la suivante commence. Nous vivons à l'époque contemporaine. La Préhistoire est de loin la plus longue.</p>
      <h4>Les traces du passé</h4>
      <p>Comment connaît-on le passé ? Grâce à des <strong>traces</strong> : outils, os, monuments, pièces, tableaux, lettres, photos, films.</p>
      <ul><li>L'<strong>archéologue</strong> fouille le sol avec soin.</li><li>L'<strong>historien</strong> ou l'<strong>historienne</strong> étudie et compare les documents.</li></ul>
      <p>Près de chez toi, une église, un château, un vieux moulin ou un monument aux morts sont aussi des traces.</p>
      <h4>Le piège</h4>
      <p>Les dinosaures et les humains n'ont jamais vécu ensemble. Les grands dinosaures ont disparu il y a environ 66 millions d'années, bien avant les premiers humains.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Lire une frise et y placer une date.</li><li>Dire les cinq périodes dans l'ordre.</li><li>Dire si un événement est avant, après ou en même temps qu'un autre.</li><li>Citer des traces du passé.</li><li>Remettre dans l'ordre les événements d'un récit.</li></ul>`},
    {id: "prehistoire-ce2", title: "La Préhistoire", content: `
      <h4>Une très longue période</h4>
      <p>La <strong>Préhistoire</strong> commence avec les premiers humains, en Afrique, il y a environ 3 millions d'années. Elle se termine avec l'invention de l'<strong>écriture</strong>, vers 3300 av. J.-C. On la connaît grâce aux os, aux outils et aux peintures.</p>
      <h4>Le Paléolithique : chasser et se déplacer</h4>
      <p>Les humains sont <strong>nomades</strong> : ils se déplacent pour trouver à manger.</p>
      <ul><li><strong>Manger</strong> : ils chassent, pêchent et cueillent des fruits.</li><li><strong>Se loger</strong> : ils vivent sous des tentes, dans des huttes ou à l'entrée des grottes.</li><li><strong>S'habiller</strong> : ils cousent des peaux d'animaux avec des aiguilles en os.</li><li><strong>Fabriquer</strong> : ils taillent des outils en <strong>silex</strong>, une pierre dure.</li></ul>
      <p>Ils apprennent à maîtriser le <strong>feu</strong>, il y a environ 400 000 ans. Le feu chauffe, éclaire, cuit les aliments et éloigne les animaux.</p>
      <p>Ils peignent aussi sur les parois. Dans la grotte de <strong>Lascaux</strong>, en Dordogne, on voit des chevaux, des taureaux et des cerfs. Ces peintures ont environ 20 000 ans.</p>
      <h4>Le Néolithique : cultiver et s'installer</h4>
      <p>Il y a environ 10 000 ans, au Proche-Orient, des humains commencent à cultiver des plantes et à élever des animaux. Ils deviennent <strong>sédentaires</strong> : ils restent au même endroit. Ils construisent des villages. Ce mode de vie arrive plus tard en France, il y a près de 8 000 ans.</p>
      <p>Ils polissent la pierre, fabriquent des poteries et tissent des vêtements. Ils dressent de grandes pierres, comme les <strong>menhirs</strong> de Carnac, en Bretagne.</p>
      <h4>Comparer</h4>
      <table><tr><th></th><th>Paléolithique</th><th>Néolithique</th></tr>
        <tr><td>Nourriture</td><td>chasse, pêche, cueillette</td><td>agriculture, élevage, et encore un peu de chasse</td></tr>
        <tr><td>Habitat</td><td>tentes, huttes, abris</td><td>maisons dans un village</td></tr>
        <tr><td>Outils</td><td>pierre taillée</td><td>pierre polie, poterie</td></tr></table>
      <h4>Le piège</h4>
      <p>Les humains n'habitaient pas au fond des grottes. C'était trop sombre et trop humide. Ils y allaient surtout pour peindre.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Dire quand commence et quand finit la Préhistoire.</li><li>Expliquer nomade et sédentaire.</li><li>Décrire la vie d'un chasseur et celle d'un agriculteur.</li></ul>`},
    {id: "antiquite-ce2", title: "L'Antiquité", content: `
      <h4>Le temps de l'écriture</h4>
      <p>L'<strong>Antiquité</strong> commence avec l'écriture, vers 3300 av. J.-C., en Mésopotamie (l'Irak d'aujourd'hui). Elle finit en <strong>476</strong> ap. J.-C.</p>
      <p>En <strong>Égypte</strong>, les <strong>pharaons</strong> gouvernent. Ils font construire des pyramides, qui sont leurs tombeaux. Les Égyptiens écrivent avec des <strong>hiéroglyphes</strong>. En <strong>Grèce</strong>, les habitants d'Athènes inventent une première forme de démocratie. Mais les femmes et les esclaves ne votent pas.</p>
      <h4>Les Gaulois</h4>
      <p>La <strong>Gaule</strong> couvrait à peu près la France actuelle. Les Gaulois formaient de nombreux peuples. Ils étaient surtout des paysans et de très bons artisans : ils travaillaient le fer et le bois. Leurs maisons étaient en bois et en terre, avec un toit de chaume.</p>
      <h4>La conquête romaine</h4>
      <p>Le général romain <strong>Jules César</strong> veut conquérir la Gaule. Le chef gaulois <strong>Vercingétorix</strong> unit plusieurs peuples contre lui. En <strong>52 av. J.-C.</strong>, il est battu à <strong>Alésia</strong>. La Gaule devient romaine.</p>
      <h4>La vie gallo-romaine</h4>
      <p>Les Gaulois et les Romains mélangent leurs façons de vivre. On dit qu'ils sont <strong>gallo-romains</strong>.</p>
      <ul><li><strong>Se loger</strong> : des villes avec des thermes (bains publics), un théâtre, un amphithéâtre et un forum (la grande place).</li><li><strong>Se déplacer</strong> : de longues routes, pavées surtout près des villes, à pied, à cheval ou en chariot.</li><li><strong>Avoir de l'eau</strong> : des <strong>aqueducs</strong>. Le <strong>pont du Gard</strong> en est un.</li><li><strong>S'habiller</strong> : une tunique, et la toge pour les citoyens romains.</li><li><strong>Croire</strong> : on prie beaucoup de dieux, comme Jupiter. Le christianisme se répand plus tard.</li></ul>
      <p>Des <strong>esclaves</strong> travaillent dans les maisons et les champs. Un esclave appartient à un maître. Il n'est pas libre.</p>
      <h4>Le piège</h4>
      <p>Les Gaulois n'étaient pas des sauvages vivant seulement dans la forêt. Ils cultivaient des champs et avaient des villes fortifiées.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Dire ce qui marque le début et la fin de l'Antiquité.</li><li>Raconter Alésia avec la date et les deux chefs.</li><li>Citer des constructions gallo-romaines.</li></ul>`},
    {id: "moyen-age-ce2", title: "Le Moyen Âge", content: `
      <h4>Mille ans d'histoire</h4>
      <p>Le <strong>Moyen Âge</strong> va de <strong>476</strong> à <strong>1492</strong>. Il dure environ 1 000 ans.</p>
      <h4>Trois personnages</h4>
      <ul><li><strong>Clovis</strong> est roi des Francs. Il est baptisé à Reims vers l'an 500. Il devient chrétien.</li><li><strong>Charlemagne</strong> gouverne un immense territoire en Europe. Il devient empereur en <strong>800</strong>.</li><li><strong>Jeanne d'Arc</strong> vit pendant la guerre de Cent Ans, entre la France et l'Angleterre. En 1429, elle aide à libérer Orléans. Elle est prise, jugée et brûlée à Rouen en 1431.</li></ul>
      <h4>Les seigneurs et les paysans</h4>
      <p>Le <strong>seigneur</strong> possède des terres. Il vit dans un <strong>château fort</strong>, avec un donjon, des remparts, des tours et un pont-levis. Il protège les habitants et les commande. La <strong>dame</strong> dirige le château quand il est absent.</p>
      <p>Les <strong>chevaliers</strong> combattent à cheval avec une épée, une lance, un bouclier et une cotte de mailles ou une armure.</p>
      <p>La plupart des gens sont <strong>paysans</strong> et <strong>paysannes</strong>. Ils cultivent les terres du seigneur et lui donnent une partie des récoltes. Ils mangent surtout du pain, des soupes et des légumes. Leur maison n'a souvent qu'une pièce.</p>
      <h4>Les villes et l'Église</h4>
      <p>En ville, les <strong>artisans</strong> et les marchands ont des boutiques. Les rues sont étroites. La religion chrétienne tient une grande place. On construit des églises et de très hautes <strong>cathédrales</strong>, comme Notre-Dame de Paris. Les moines et les moniales copient des livres à la main. Des juifs et des musulmans vivent aussi en Europe.</p>
      <h4>Une nouveauté</h4>
      <p>Vers <strong>1450</strong>, Gutenberg met au point l'<strong>imprimerie</strong> en Europe. On peut alors fabriquer des livres bien plus vite.</p>
      <h4>Le piège</h4>
      <p>Au Moyen Âge, il n'y a pas de pommes de terre, de tomates ni de chocolat en France. Ces aliments viennent d'Amérique et arrivent plus tard.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Situer le Moyen Âge sur une frise.</li><li>Dire qui sont Clovis, Charlemagne et Jeanne d'Arc.</li><li>Comparer la vie d'un seigneur et d'une paysanne.</li><li>Nommer les parties d'un château fort.</li></ul>`},
    {id: "temps-modernes-ce2", title: "Les Temps modernes", content: `
      <h4>De 1492 à 1789</h4>
      <p>Les <strong>Temps modernes</strong> durent environ 300 ans. Ils vont de l'arrivée de Christophe Colomb en Amérique à la Révolution française.</p>
      <h4>Les grands voyages</h4>
      <p>En <strong>1492</strong>, <strong>Christophe Colomb</strong> traverse l'océan Atlantique sur des bateaux à voiles. Il cherche l'Asie. Il arrive en Amérique, où vivent déjà des peuples.</p>
      <h4>L'image du monde change</h4>
      <p>Dès l'Antiquité, des savants grecs comprennent que la Terre est ronde. Au Moyen Âge, les cartes faites en Europe montrent trois continents : l'Europe, l'Asie et l'Afrique. Après 1492, les Européens ajoutent l'Amérique. Leurs cartes du monde deviennent peu à peu plus complètes.</p>
      <h4>La conquête de l'Amérique</h4>
      <p>Les Européens s'emparent de beaucoup de terres en Amérique. De nombreux habitants meurent de la guerre, du travail forcé et des maladies.</p>
      <h4>L'esclavage</h4>
      <p>Des Européens achètent des femmes, des hommes et des enfants en Afrique. Ils les emmènent de force en Amérique. Là, ces personnes sont <strong>esclaves</strong> : elles travaillent sans être libres ni payées. C'est un crime contre l'humanité. La France abolit définitivement l'esclavage en 1848.</p>
      <h4>La Renaissance</h4>
      <p>Au XVI<sup>e</sup> siècle, les arts et les sciences changent beaucoup. Le roi <strong>François I<sup>er</sup></strong> fait construire le château de Chambord. Il invite en France <strong>Léonard de Vinci</strong>, peintre et inventeur italien.</p>
      <h4>Louis XIV</h4>
      <p><strong>Louis XIV</strong>, le Roi-Soleil, règne de 1643 à 1715. Il veut décider seul : on parle de <strong>monarchie absolue</strong>. Il agrandit le château de <strong>Versailles</strong> et y installe sa cour en 1682. Les nobles y assistent à des fêtes, des bals et des spectacles.</p>
      <h4>La vie de tous les jours</h4>
      <ul><li><strong>Les paysans</strong> sont les plus nombreux. Ils paient des impôts. Quand la récolte est mauvaise, ils ont faim.</li><li><strong>Les artisans</strong> travaillent dans des ateliers.</li><li><strong>Se déplacer</strong> : à pied, à cheval, en carrosse ou en bateau. Les voyages durent des jours.</li><li><strong>S'éclairer</strong> : avec des bougies ou des lampes à huile.</li></ul>
      <h4>Le piège</h4>
      <p>Christophe Colomb n'a pas trouvé un pays vide. Des millions de personnes vivaient déjà en Amérique.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Donner les dates du début et de la fin.</li><li>Dire qui sont Colomb, Léonard de Vinci et Louis XIV.</li><li>Comparer la vie à Versailles et celle des paysans.</li><li>Expliquer le mot esclave.</li></ul>`},
    {id: "representations-monde-ce2", title: "Les images du monde à travers le temps", content: `
      <h4>Qu'est-ce qu'une représentation du monde ?</h4>
      <p>C'est l'image que des personnes se font de la Terre et du ciel. Une carte, un globe ou un dessin la montre. Cette image change quand on voyage et quand on fait des découvertes.</p>
      <h4>Des images du monde, époque par époque</h4>
      <table><tr><th>Époque</th><th>Comment on imagine le monde</th></tr>
        <tr><td>Antiquité, Babylone (Irak d'aujourd'hui)</td><td>une tablette d'argile montre la Terre comme un disque entouré d'eau ; Babylone est presque au centre</td></tr>
        <tr><td>Antiquité, Grèce</td><td>des savants comprennent que la Terre est ronde comme une boule ; la plupart la croient immobile, au centre de tout</td></tr>
        <tr><td>Moyen Âge, Europe</td><td>des cartes rondes montrent trois continents : Asie, Europe, Afrique ; Jérusalem est souvent au centre et l'est est en haut</td></tr>
        <tr><td>Moyen Âge, 1154</td><td>le savant arabe Al-Idrisi dessine une grande carte du monde connu ; le sud est en haut</td></tr>
        <tr><td>Temps modernes, 1507</td><td>une carte porte pour la première fois le nom « America »</td></tr>
        <tr><td>Aujourd'hui</td><td>les satellites photographient toute la Terre</td></tr></table>
      <h4>La Terre tourne !</h4>
      <p>Longtemps, presque tout le monde pense que le Soleil tourne autour de la Terre. En <strong>1543</strong>, le savant <strong>Copernic</strong> publie une autre idée : c'est la Terre qui tourne autour du Soleil. Vers 1610, <strong>Galilée</strong> observe le ciel avec une lunette. Il défend cette idée, mais l'Église le condamne en 1633. Aujourd'hui, on sait que la Terre tourne bien autour du Soleil.</p>
      <h4>Voir la Terre de loin</h4>
      <p>En <strong>1972</strong>, des astronautes photographient la Terre entière depuis l'espace. On y voit une boule bleue, avec des nuages blancs.</p>
      <h4>Méthode pour comparer deux cartes</h4>
      <p><strong>1.</strong> Je cherche la date et le lieu de chaque carte.<br><strong>2.</strong> Je regarde ce qui est au centre et ce qui est en haut.<br><strong>3.</strong> Je cherche les continents qui manquent.<br><strong>4.</strong> J'explique pourquoi.</p>
      <div class="exemple">Sur une carte européenne de 1300, l'Amérique manque. C'est normal : ceux qui dessinaient ces cartes ne la connaissaient pas.</div>
      <h4>Le piège</h4>
      <p>On dit parfois qu'au Moyen Âge, tout le monde croyait la Terre plate. C'est faux. Les savants savaient qu'elle est ronde.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Comparer une carte ancienne et une carte d'aujourd'hui.</li><li>Dire pourquoi l'Amérique manque sur les cartes européennes d'avant 1492.</li><li>Expliquer l'idée de Copernic.</li><li>Ranger des images du monde de la plus ancienne à la plus récente.</li></ul>`},
    {id: "xixe-siecle-ce2", title: "La Révolution et le XIXe siècle", content: `
      <h4>La Révolution française</h4>
      <p>En <strong>1789</strong>, beaucoup de Français ont faim et paient trop d'impôts. Ils trouvent la société injuste. Le <strong>14 juillet 1789</strong>, des Parisiens prennent la <strong>Bastille</strong>, une prison du roi.</p>
      <p>En août 1789, la <strong>Déclaration des droits de l'homme et du citoyen</strong> dit que les hommes naissent libres et égaux en droits. Mais les femmes n'ont pas encore les mêmes droits. En <strong>1792</strong>, la France devient une <strong>république</strong> : il n'y a plus de roi. Plus tard, <strong>Napoléon</strong> Bonaparte devient empereur, en 1804.</p>
      <h4>Le temps des usines</h4>
      <p>Au XIX<sup>e</sup> siècle, la <strong>machine à vapeur</strong> change la vie. Elle brûle du charbon. Elle fait tourner les usines et rouler les trains. Des gens quittent la campagne pour travailler en ville.</p>
      <p>Les <strong>ouvriers</strong> et les <strong>ouvrières</strong> ont de longues journées, souvent plus de 12 heures. Leurs logements sont petits. Des enfants travaillent aussi dans les mines et les usines. Des lois finissent par les protéger.</p>
      <h4>L'école pour tous</h4>
      <p>En 1881 et 1882, les lois de <strong>Jules Ferry</strong> rendent l'école publique gratuite, puis l'instruction obligatoire de 6 à 13 ans. Les filles et les garçons sont le plus souvent séparés.</p>
      <h4>Des inventions et des découvertes</h4>
      <table><tr><th>Date</th><th>Nouveauté</th></tr>
        <tr><td>1876</td><td>le téléphone, présenté par Graham Bell</td></tr>
        <tr><td>1879</td><td>une ampoule qui dure, mise au point par Thomas Edison</td></tr>
        <tr><td>1885</td><td>le vaccin contre la rage de Louis Pasteur</td></tr>
        <tr><td>1889</td><td>la tour Eiffel</td></tr></table>
      <p>L'écrivain <strong>Victor Hugo</strong> défend les pauvres dans ses livres. La savante <strong>Marie Curie</strong>, née en 1867, étudie la radioactivité. Elle reçoit deux prix Nobel, en 1903 et en 1911.</p>
      <h4>Le piège</h4>
      <p>Le XIX<sup>e</sup> siècle, ce sont les années 1801 à 1900. Ce ne sont pas les années 1900.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Dire ce qui se passe le 14 juillet 1789.</li><li>Expliquer le rôle de la machine à vapeur.</li><li>Décrire la vie d'une ouvrière.</li><li>Citer deux inventions et un personnage.</li></ul>`},
    {id: "xxe-siecle-ce2", title: "Le XXe siècle et aujourd'hui", content: `
      <h4>Deux guerres mondiales</h4>
      <p>La <strong>Première Guerre mondiale</strong> dure de <strong>1914 à 1918</strong>. Les soldats vivent dans des <strong>tranchées</strong>, de longs fossés creusés dans la terre. Ils ont froid et peur. Des millions d'entre eux meurent. À l'arrière, beaucoup de femmes travaillent dans les usines et les champs. L'arrêt des combats est signé le <strong>11 novembre 1918</strong>.</p>
      <p>La <strong>Seconde Guerre mondiale</strong> dure de <strong>1939 à 1945</strong>. L'Allemagne est dirigée par Adolf Hitler et les nazis. Elle occupe la France. Les nazis assassinent environ 6 millions de Juifs, des adultes et des enfants : c'est la <strong>Shoah</strong>. Ils tuent aussi beaucoup de Tsiganes et d'autres victimes.</p>
      <p>Des femmes et des hommes luttent en secret : ce sont les <strong>résistants</strong>. Le général <strong>de Gaulle</strong> appelle à continuer le combat le 18 juin 1940. En Europe, la guerre finit le <strong>8 mai 1945</strong>.</p>
      <h4>Plus de droits</h4>
      <ul><li>En <strong>1936</strong>, les salariés obtiennent deux semaines de congés payés.</li><li>En <strong>1944</strong>, les Françaises obtiennent le droit de vote. Elles votent pour la première fois en 1945.</li><li>En 1945, la Sécurité sociale est créée. Elle aide à payer les soins.</li></ul>
      <h4>La vie quotidienne change vite</h4>
      <p>Après 1950, le réfrigérateur, la machine à laver, la télévision et la voiture arrivent dans la plupart des maisons. L'eau courante et la salle de bains aussi.</p>
      <p>En juillet <strong>1969</strong>, des humains marchent sur la Lune pour la première fois. À partir des années 1990, <strong>Internet</strong> et le téléphone portable se répandent. Depuis 2002, on paie en <strong>euros</strong>, en pièces et en billets.</p>
      <h4>Se souvenir</h4>
      <p>Chaque année, le 11 novembre et le 8 mai sont des <strong>commémorations</strong>. On se rassemble souvent devant le monument aux morts pour se souvenir.</p>
      <h4>Le piège</h4>
      <p>Il ne faut pas mélanger les deux guerres. Les tranchées font penser à 1914-1918. La Résistance fait penser à 1939-1945.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Donner les dates des deux guerres mondiales.</li><li>Dire ce que l'on commémore le 11 novembre et le 8 mai.</li><li>Dire quand les Françaises ont obtenu le droit de vote.</li><li>Citer des objets arrivés au XX<sup>e</sup> siècle.</li></ul>`},
    {id: "modes-vie-ce2", title: "L'évolution des modes de vie", content: `
      <h4>Qu'est-ce qu'un mode de vie ?</h4>
      <p>Le <strong>mode de vie</strong>, c'est la façon de vivre : manger, se loger, s'habiller, travailler, se déplacer, apprendre et jouer. Il change avec les époques.</p>
      <h4>Comparer les époques</h4>
      <table><tr><th>Époque</th><th>Manger</th><th>Se loger</th><th>Se déplacer</th></tr>
        <tr><td>Préhistoire (Paléolithique)</td><td>gibier, poisson, baies</td><td>tente, hutte, abri</td><td>à pied</td></tr>
        <tr><td>Antiquité</td><td>pain, bouillie, olives</td><td>maison en bois ou en pierre</td><td>à pied, en chariot, en bateau</td></tr>
        <tr><td>Moyen Âge</td><td>pain, soupe, légumes</td><td>chaumière ou château</td><td>à pied, à cheval</td></tr>
        <tr><td>Temps modernes</td><td>pain, soupe ; peu à peu des aliments d'Amérique</td><td>chaumière, maison de ville, palais</td><td>à pied, à cheval, en carrosse, en bateau à voiles</td></tr>
        <tr><td>XIX<sup>e</sup> siècle</td><td>pain, pommes de terre</td><td>ferme, petit logement ouvrier</td><td>à pied, en voiture à cheval, en train à vapeur</td></tr>
        <tr><td>Aujourd'hui</td><td>aliments du monde entier</td><td>maison ou immeuble avec eau et électricité</td><td>voiture, métro, TGV, avion</td></tr></table>
      <h4>Les outils et les vêtements</h4>
      <p>Les outils ont d'abord été en pierre, puis en métal. Ensuite sont venues les machines à vapeur, puis les machines électriques et les ordinateurs. Les vêtements étaient d'abord en peau. Dans l'Antiquité, on porte une tunique. Au Moyen Âge, on porte de longues robes ou des tuniques en laine et en lin, tissés à la main. Au XIX<sup>e</sup> siècle, les usines fabriquent beaucoup de tissu de coton. Aujourd'hui, ils viennent surtout des usines.</p>
      <h4>La guerre</h4>
      <p>Dans l'Antiquité, les soldats romains, les <strong>légionnaires</strong>, ont un casque, un bouclier, un glaive (une épée courte) et un javelot. Au Moyen Âge, on se bat à l'épée et à l'arc. Le canon apparaît à la fin de cette période. Au XX<sup>e</sup> siècle, les mitrailleuses, les chars et les avions font beaucoup plus de victimes, même parmi les civils.</p>
      <h4>L'école, il y a cent ans et aujourd'hui</h4>
      <p>Vers 1900, on écrit à la plume et à l'encre. Un poêle chauffe la classe. Aujourd'hui, on utilise des stylos et parfois un écran. Filles et garçons apprennent ensemble.</p>
      <h4>Méthode pour comparer</h4>
      <p><strong>1.</strong> Je choisis un critère : par exemple, se loger.<br><strong>2.</strong> Je décris chaque époque avec ce critère.<br><strong>3.</strong> Je dis ce qui est pareil et ce qui a changé.</p>
      <div class="exemple">Au Moyen Âge et aujourd'hui, on a besoin de se chauffer. Avant, on faisait un feu de bois. Maintenant, on utilise souvent un radiateur.</div>
      <h4>Le lien avec l'environnement</h4>
      <p>On vit avec ce que l'on trouve autour de soi. Près d'une forêt, on construit en bois. Près d'une carrière, on construit en pierre. Près de la mer, on mange du poisson. Aujourd'hui, les camions, les trains et les bateaux apportent des produits de très loin.</p>
      <h4>Le piège</h4>
      <p>À une même époque, tout le monde ne vit pas de la même façon. Un roi et un paysan n'ont ni la même maison ni les mêmes repas.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Ranger des objets du plus ancien au plus récent.</li><li>Comparer deux époques avec un critère.</li><li>Dire ce qui a changé et ce qui est resté.</li><li>Comparer aussi les vêtements, les outils et la guerre.</li></ul>`},
    {id: "personnages-ce2", title: "Des vies de femmes et d'hommes", content: `
      <h4>Célèbres ou inconnus</h4>
      <p>L'histoire parle des rois et des reines. Elle parle aussi des gens ordinaires : paysannes, artisans, ouvrières, soldats. Tous ont fait l'histoire.</p>
      <h4>Des personnages célèbres</h4>
      <table><tr><th>Personnage</th><th>Époque</th><th>Pourquoi on s'en souvient</th></tr>
        <tr><td>Cléopâtre</td><td>Antiquité</td><td>dernière reine d'Égypte</td></tr>
        <tr><td>Aliénor d'Aquitaine</td><td>Moyen Âge, XII<sup>e</sup> siècle</td><td>reine de France, puis reine d'Angleterre</td></tr>
        <tr><td>Molière</td><td>Temps modernes, XVII<sup>e</sup> siècle</td><td>auteur et acteur de théâtre</td></tr>
        <tr><td>Mozart</td><td>Temps modernes, XVIII<sup>e</sup> siècle</td><td>musicien autrichien, il compose dès l'enfance</td></tr>
        <tr><td>Marie Curie</td><td>époque contemporaine</td><td>savante, deux prix Nobel</td></tr>
        <tr><td>Joséphine Baker</td><td>époque contemporaine, XX<sup>e</sup> siècle</td><td>artiste et résistante</td></tr></table>
      <h4>Comment vivaient-ils ?</h4>
      <table><tr><th>Qui ?</th><th>Maison</th><th>Journée</th></tr>
        <tr><td>Une puissante : Aliénor d'Aquitaine</td><td>palais et châteaux</td><td>elle voyage à cheval, gouverne ses terres et reçoit des poètes</td></tr>
        <tr><td>Un écrivain : Victor Hugo</td><td>appartement à Paris, puis maison sur l'île de Guernesey</td><td>il écrit debout, à la plume</td></tr>
        <tr><td>Une savante : Marie Curie</td><td>logement à Paris ou près de Paris</td><td>elle fait des expériences dans un hangar froid</td></tr>
        <tr><td>Un musicien : Mozart</td><td>logements en ville, à Salzbourg puis à Vienne</td><td>il compose, donne des leçons et des concerts ; enfant, il voyage en voiture à cheval</td></tr></table>
      <h4>Quatre vies ordinaires</h4>
      <ul>
        <li><strong>Une paysanne du Moyen Âge</strong> travaille aux champs, s'occupe des poules, file la laine et cuit la soupe. Elle porte une longue robe de laine.</li>
        <li><strong>Un artisan du XVII<sup>e</sup> siècle</strong>, un menuisier par exemple, fabrique des meubles à la main. Un jeune <strong>apprenti</strong> apprend le métier avec lui.</li>
        <li><strong>Une ouvrière vers 1880</strong> travaille debout dans une usine de tissu. Le bruit est très fort. Elle est moins payée qu'un homme.</li>
        <li><strong>Un soldat de 1916</strong> vit dans la boue d'une tranchée. Il porte un casque. Il attend les lettres de sa famille.</li>
      </ul>
      <h4>Faire la carte d'identité d'un personnage</h4>
      <p><strong>1.</strong> Son nom et son métier.<br><strong>2.</strong> Son époque et son pays.<br><strong>3.</strong> Sa vie : repas, maison, vêtements, outils.<br><strong>4.</strong> Ce qu'il ou elle a fait d'important.</p>
      <h4>Les femmes dans l'histoire</h4>
      <p>Pendant longtemps, les femmes ont eu moins de droits que les hommes. On a aussi moins parlé d'elles dans les livres. Pourtant, elles ont toujours travaillé, créé, soigné et parfois gouverné.</p>
      <h4>Le piège</h4>
      <p>Deux personnages célèbres n'ont pas forcément vécu en même temps. Vérifie toujours leur époque sur la frise.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul><li>Placer un personnage dans sa période.</li><li>Dire pourquoi il est connu.</li><li>Raconter la journée d'une personne ordinaire.</li><li>Comparer deux vies avec les mêmes critères.</li></ul>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["calendrier-ce2","durees-ce2","generations-ce2"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["reperes-ce2","frise-ce2","prehistoire-ce2"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["antiquite-ce2","moyen-age-ce2"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["temps-modernes-ce2","representations-monde-ce2","xixe-siecle-ce2"]},
    {"id":"p5","label":"Période 5","dates":"Mai–Juin","themeIds":["xxe-siecle-ce2","modes-vie-ce2","personnages-ce2"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["calendrier-ce2","durees-ce2","reperes-ce2","generations-ce2","frise-ce2","prehistoire-ce2","antiquite-ce2","moyen-age-ce2","temps-modernes-ce2","representations-monde-ce2","xixe-siecle-ce2","xxe-siecle-ce2","modes-vie-ce2","personnages-ce2"]}
  ]
};
