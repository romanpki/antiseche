// Physique-Chimie 5e (programme cycle 4, 2015 modifié 2020) : progression la plus courante en 5e
COURS["physique-5e"] = {
  label: "Physique-Chimie 5e",
  shortLabel: "Physique-Chimie",
  icon: "⚗️",
  level: "5e",
  color: "sciences",
  cardClass: "sciences",
  themeClass: "sciences-theme",
  badgeClass: "badge-cm2-s",
  desc: "Mélanges et corps purs, solutions, changements d'état, circuits électriques, lumière, mouvement et énergie",
  themes: [
    {id: "melanges", title: "Corps purs, mélanges et techniques de séparation", content: `
      <h4>Corps pur ou mélange ?</h4>
      <ul>
        <li>Un <strong>corps pur</strong> est constitué d'une <strong>seule espèce chimique</strong> (eau distillée, sel pur, dioxygène).</li>
        <li>Un <strong>mélange</strong> contient <strong>plusieurs espèces chimiques</strong> (eau du robinet, air, jus d'orange, eau salée).</li>
      </ul>
      <p>Piège : une eau limpide n'est pas forcément pure. L'eau minérale contient des sels minéraux dissous (voir l'étiquette) : c'est un mélange.</p>
      <h4>Mélange homogène ou hétérogène ?</h4>
      <ul>
        <li><strong>Homogène</strong> : on ne distingue <strong>qu'une seule phase</strong> à l'œil nu (eau sucrée, sirop dilué, air).</li>
        <li><strong>Hétérogène</strong> : on distingue <strong>au moins deux constituants</strong> (eau boueuse, eau et huile, jus d'orange avec pulpe).</li>
      </ul>
      <h4>Séparer les constituants</h4>
      <table>
        <tr><th>Technique</th><th>Principe</th><th>Exemple</th></tr>
        <tr><td><strong>Décantation</strong></td><td>On laisse reposer : les particules solides plus lourdes tombent au fond</td><td>eau boueuse</td></tr>
        <tr><td><strong>Filtration</strong></td><td>Un filtre retient les particules solides ; le liquide qui passe est le <strong>filtrat</strong></td><td>eau boueuse, café</td></tr>
        <tr><td><strong>Ampoule à décanter</strong></td><td>Sépare deux liquides non miscibles</td><td>eau et huile</td></tr>
        <tr><td><strong>Évaporation</strong></td><td>On chauffe pour faire disparaître l'eau ; le solide dissous reste</td><td>récupérer le sel de l'eau de mer</td></tr>
        <tr><td><strong>Distillation</strong></td><td>On chauffe, la vapeur est refroidie et redevient liquide : le <strong>distillat</strong> est pur</td><td>obtenir de l'eau pure, parfums</td></tr>
        <tr><td><strong>Chromatographie</strong></td><td>Sépare les colorants d'un mélange qui migrent plus ou moins loin sur un papier</td><td>encres, colorants alimentaires</td></tr>
      </table>
      <p>Une filtration ne permet pas de séparer un solide <strong>dissous</strong> (le sel passe à travers le filtre).</p>
      <h4>Identifier l'eau</h4>
      <p>Le <strong>sulfate de cuivre anhydre</strong> (poudre blanche) devient <strong>bleu</strong> en présence d'eau. C'est le test de l'eau.</p>
      <h4>Reconnaître un corps pur</h4>
      <p>Un corps pur a des <strong>températures de changement d'état fixes</strong> : l'eau pure bout à 100 °C et gèle à 0 °C (à pression normale). Un mélange, lui, change d'état sur une plage de températures. On peut aussi utiliser la <strong>masse volumique</strong> pour identifier une espèce.</p>
      <h4>Les gaz de l'air</h4>
      <p>L'air est un mélange : environ <strong>78 % de diazote</strong>, <strong>21 % de dioxygène</strong> et 1 % d'autres gaz (argon, dioxyde de carbone, vapeur d'eau).</p>
      <h4>Exercice type</h4>
      <p>« Comment obtenir de l'eau limpide à partir d'eau boueuse ? » On laisse d'abord <strong>décanter</strong>, puis on <strong>filtre</strong> le liquide. L'eau obtenue est limpide mais <strong>pas pure</strong> : elle contient encore des espèces dissoutes. Pour obtenir de l'eau pure, il faudrait une <strong>distillation</strong>. Toujours nommer le matériel : bécher, entonnoir, papier filtre, erlenmeyer.</p>
    `},
    {id: "solutions", title: "Les solutions : dissolution, miscibilité et saturation", content: `
      <h4>Le vocabulaire de la dissolution</h4>
      <p>Quand on met du sucre dans de l'eau et qu'il disparaît, il se <strong>dissout</strong>.</p>
      <ul>
        <li>Le <strong>soluté</strong> : l'espèce qui se dissout (le sucre).</li>
        <li>Le <strong>solvant</strong> : le liquide qui dissout (l'eau).</li>
        <li>La <strong>solution</strong> : le mélange homogène obtenu (l'eau sucrée). Quand le solvant est l'eau, on parle de <strong>solution aqueuse</strong>.</li>
      </ul>
      <p>Une espèce qui se dissout dans l'eau est <strong>soluble</strong> (sel, sucre) ; sinon elle est <strong>insoluble</strong> (sable, huile).</p>
      <h4>Saturation et solubilité</h4>
      <p>On ne peut pas dissoudre une quantité illimitée de soluté. Quand le soluté ne se dissout plus et se dépose au fond, la solution est <strong>saturée</strong>. La <strong>solubilité</strong> est la masse maximale de soluté que l'on peut dissoudre dans 1 litre de solvant.</p>
      <ul>
        <li>Sel dans l'eau à 20 °C : environ <strong>360 g/L</strong>. Sucre : environ <strong>2 000 g/L</strong>.</li>
        <li>La solubilité augmente en général avec la <strong>température</strong> (le sucre se dissout mieux dans le thé chaud).</li>
      </ul>
      <h4>Conservation de la masse</h4>
      <p>Lors d'une dissolution, la <strong>masse se conserve</strong> : masse de la solution = masse du solvant + masse du soluté. Exemple : 200 g d'eau + 10 g de sel donnent 210 g d'eau salée. Le sel ne « disparaît » pas : il est toujours là, mais dispersé en particules invisibles.</p>
      <p>En revanche, le <strong>volume</strong> ne s'additionne pas forcément.</p>
      <h4>Miscibilité</h4>
      <ul>
        <li>Deux liquides sont <strong>miscibles</strong> s'ils forment un mélange homogène (eau et sirop, eau et alcool).</li>
        <li>Ils sont <strong>non miscibles</strong> s'ils forment deux couches (eau et huile). Le liquide le moins dense (l'huile) se place au-dessus.</li>
      </ul>
      <h4>Les gaz aussi se dissolvent</h4>
      <p>Les boissons gazeuses contiennent du <strong>dioxyde de carbone dissous</strong>. Quand on ouvre la bouteille, une partie du gaz s'échappe sous forme de bulles. On le met en évidence avec l'<strong>eau de chaux</strong> qui se trouble. Les poissons respirent le dioxygène dissous dans l'eau.</p>
      <h4>Le modèle particulaire</h4>
      <p>On modélise la matière par des <strong>particules</strong> (molécules) très petites. Lors d'une dissolution, les particules de soluté se dispersent entre les particules de solvant : elles ne disparaissent pas, ce qui explique la conservation de la masse.</p>
      <h4>Méthode : écrire un calcul</h4>
      <p>Pour une concentration en masse simple : on a dissous 5 g de sel dans 0,25 L d'eau. Pour 1 L on aurait 5 × 4 = 20 g : la solution contient 20 g/L. Toujours écrire l'<strong>unité</strong>.</p>
    `},
    {id: "changements-etat", title: "Les changements d'état de la matière", content: `
      <h4>Les trois états</h4>
      <table>
        <tr><th>État</th><th>Forme</th><th>Volume</th><th>Particules</th></tr>
        <tr><td><strong>Solide</strong></td><td>propre</td><td>propre</td><td>serrées, ordonnées, presque immobiles</td></tr>
        <tr><td><strong>Liquide</strong></td><td>celle du récipient, surface libre plane et horizontale</td><td>propre</td><td>serrées, désordonnées, mobiles</td></tr>
        <tr><td><strong>Gaz</strong></td><td>occupe tout l'espace</td><td>variable, compressible</td><td>éloignées, très agitées</td></tr>
      </table>
      <h4>Le nom des changements d'état</h4>
      <ul>
        <li>Solide → liquide : <strong>fusion</strong> ; liquide → solide : <strong>solidification</strong>.</li>
        <li>Liquide → gaz : <strong>vaporisation</strong> (ébullition ou évaporation) ; gaz → liquide : <strong>liquéfaction</strong> (souvent appelée condensation dans la vie courante).</li>
        <li>Solide → gaz : <strong>sublimation</strong> ; gaz → solide : <strong>condensation</strong> (givre).</li>
      </ul>
      <h4>La température pendant un changement d'état</h4>
      <p>Pour un <strong>corps pur</strong>, la température reste <strong>constante</strong> pendant tout le changement d'état : sur le graphique température en fonction du temps, on observe un <strong>palier</strong>.</p>
      <ul>
        <li>Eau pure : fusion et solidification à <strong>0 °C</strong>, ébullition à <strong>100 °C</strong> (au niveau de la mer).</li>
        <li>Pour un <strong>mélange</strong> (eau salée), il n'y a pas de palier net : la température varie pendant le changement d'état. L'eau salée gèle en dessous de 0 °C, c'est pourquoi on sale les routes.</li>
      </ul>
      <h4>Masse et volume</h4>
      <ul>
        <li>Lors d'un changement d'état, la <strong>masse se conserve</strong> : 100 g de glace donnent 100 g d'eau liquide.</li>
        <li>Le <strong>volume change</strong> : l'eau est une exception, son volume <strong>augmente</strong> quand elle gèle (une bouteille pleine éclate au congélateur, la glace flotte).</li>
      </ul>
      <h4>Masse volumique</h4>
      <p>La <strong>masse volumique</strong> est la masse d'un litre (ou d'un cm³) de matière : ρ = m / V. Eau liquide : <strong>1 kg/L</strong> (1 g/cm³) ; glace : 0,92 kg/L. Un objet moins dense que l'eau flotte.</p>
      <h4>Le cycle de l'eau</h4>
      <p>L'eau des océans s'<strong>évapore</strong> sous l'effet du Soleil, la vapeur se <strong>liquéfie</strong> en gouttelettes dans les nuages, puis retombe en <strong>précipitations</strong> (pluie, neige), ruisselle ou s'infiltre et rejoint les océans.</p>
      <h4>Pièges</h4>
      <ul>
        <li>La vapeur d'eau est <strong>invisible</strong> : la « fumée » au-dessus d'une casserole est faite de fines gouttelettes liquides.</li>
        <li>L'évaporation se fait à toute température (le linge sèche), l'ébullition à une température précise avec des bulles.</li>
        <li>Fondre (changement d'état) et se dissoudre (dans un solvant) sont deux choses différentes.</li>
      </ul>
      <h4>Exercice type</h4>
      <p>On donne la courbe de refroidissement d'un liquide : la température baisse, reste à 0 °C pendant 5 minutes, puis baisse encore. On conclut : le palier montre une solidification à température constante, donc il s'agit d'un <strong>corps pur</strong>, et la température du palier (0 °C) permet de l'identifier : c'est de l'<strong>eau</strong>.</p>
    `},
    {id: "circuits", title: "Les circuits électriques : série, dérivation et sécurité", content: `
      <h4>Un circuit électrique</h4>
      <p>Un circuit comporte au moins un <strong>générateur</strong> (pile, alimentation), des <strong>récepteurs</strong> (lampe, moteur, DEL) et des <strong>fils de connexion</strong>, en une <strong>boucle fermée</strong>. Un <strong>interrupteur</strong> ouvert coupe le circuit : plus rien ne fonctionne.</p>
      <h4>Les symboles normalisés</h4>
      <ul>
        <li>Pile : un trait long (borne +) et un trait court (borne -).</li>
        <li>Lampe : un cercle avec une croix. Moteur : un cercle avec un M.</li>
        <li>DEL (diode électroluminescente) : un triangle et une barre, avec deux flèches sortantes. Elle ne laisse passer le courant que dans <strong>un seul sens</strong> (sens passant).</li>
        <li>Interrupteur : ouvert (trait relevé) ou fermé.</li>
      </ul>
      <p>Le <strong>sens conventionnel du courant</strong> : à l'extérieur du générateur, de la borne <strong>+</strong> vers la borne <strong>-</strong>.</p>
      <h4>Circuit en série</h4>
      <p>Tous les dipôles sont dans <strong>une seule boucle</strong>.</p>
      <ul>
        <li>Si une lampe grille ou est dévissée, <strong>tout s'éteint</strong>.</li>
        <li>Plus on ajoute de lampes, plus elles brillent <strong>faiblement</strong>.</li>
        <li>L'ordre des dipôles n'a pas d'importance.</li>
      </ul>
      <h4>Circuit en dérivation (parallèle)</h4>
      <p>Il y a <strong>plusieurs boucles</strong> ; les points de départ des branches sont des <strong>nœuds</strong>.</p>
      <ul>
        <li>Si une lampe grille, les autres <strong>continuent de fonctionner</strong>.</li>
        <li>Chaque lampe brille normalement.</li>
        <li>C'est le montage des installations électriques de la maison.</li>
      </ul>
      <h4>Conducteurs et isolants</h4>
      <p>Les <strong>métaux</strong> (cuivre, fer, aluminium) et le graphite sont <strong>conducteurs</strong> ; le plastique, le verre, le bois sec, l'air sont <strong>isolants</strong>. L'eau du robinet conduit un peu l'électricité, et le corps humain aussi.</p>
      <h4>Le court-circuit</h4>
      <p>Un dipôle est <strong>court-circuité</strong> quand ses deux bornes sont reliées par un fil : le courant passe par le fil et le dipôle ne fonctionne plus. Si c'est le <strong>générateur</strong> qui est court-circuité, le courant devient très intense : la pile s'use, les fils chauffent, risque d'<strong>incendie</strong>. Les <strong>fusibles</strong> et disjoncteurs coupent le circuit dans ce cas.</p>
      <h4>Sécurité</h4>
      <ul>
        <li>La tension du secteur (<strong>230 V</strong>) est <strong>dangereuse</strong> : risque d'électrisation et d'électrocution (mortelle).</li>
        <li>Ne jamais toucher un appareil avec les mains mouillées, ne pas introduire d'objet dans une prise, ne pas surcharger une multiprise.</li>
      </ul>
      <h4>Exercice type</h4>
      <p>On demande de schématiser un circuit avec une pile, un interrupteur et deux lampes en dérivation, puis de prévoir ce qui se passe si on dévisse une lampe. Il faut utiliser la règle, les symboles normalisés, placer l'interrupteur dans la branche principale et répondre : l'autre lampe reste allumée, car elle est dans une boucle fermée avec la pile.</p>
    `},
    {id: "lumiere", title: "La lumière : sources, propagation et vitesse", content: `
      <h4>Sources et objets diffusants</h4>
      <ul>
        <li>Une <strong>source primaire</strong> produit sa propre lumière : Soleil, étoiles, lampe allumée, flamme.</li>
        <li>Un <strong>objet diffusant</strong> (source secondaire) renvoie dans toutes les directions une partie de la lumière qu'il reçoit : la Lune, une table, un mur.</li>
      </ul>
      <p>Pour <strong>voir un objet</strong>, il faut que de la lumière venant de cet objet entre dans notre <strong>œil</strong>. L'œil reçoit la lumière, il n'en émet pas.</p>
      <h4>Propagation rectiligne</h4>
      <p>Dans un milieu <strong>transparent et homogène</strong> (air, eau, verre), la lumière se propage <strong>en ligne droite</strong>. On la représente par un <strong>rayon lumineux</strong> : une droite avec une <strong>flèche</strong> qui indique le sens de propagation. Un ensemble de rayons forme un faisceau.</p>
      <h4>Ombres</h4>
      <ul>
        <li>Un objet <strong>opaque</strong> arrête la lumière. La partie non éclairée de l'objet est son <strong>ombre propre</strong>. La zone sombre derrière lui, sur un écran, est son <strong>ombre portée</strong>.</li>
        <li>Le <strong>cône d'ombre</strong> est la zone de l'espace qui ne reçoit pas de lumière de la source.</li>
        <li>Plus l'objet est proche de la source, plus son ombre portée est grande.</li>
      </ul>
      <h4>Phases de la Lune et éclipses</h4>
      <p>La Lune est éclairée par le Soleil : une moitié est toujours éclairée. Selon sa position autour de la Terre, nous voyons une partie plus ou moins grande de cette moitié : ce sont les <strong>phases</strong> (nouvelle lune, premier quartier, pleine lune, dernier quartier ; cycle de 29,5 jours). Une <strong>éclipse de Soleil</strong> a lieu quand la Lune passe entre le Soleil et la Terre ; une <strong>éclipse de Lune</strong> quand la Lune entre dans l'ombre de la Terre.</p>
      <h4>La vitesse de la lumière</h4>
      <ul>
        <li>Dans le vide (et presque dans l'air), la lumière va à environ <strong>300 000 km/s</strong>, soit 3 × 10<sup>8</sup> m/s. C'est la vitesse la plus grande qui existe.</li>
        <li>Elle met environ <strong>8 minutes</strong> pour venir du Soleil et 1,3 seconde depuis la Lune.</li>
        <li>L'<strong>année-lumière</strong> (a.l.) est une <strong>distance</strong> (pas une durée) : la distance parcourue par la lumière en un an, environ 9 500 milliards de km.</li>
      </ul>
      <h4>Lumière et son</h4>
      <p>Pendant un orage, on voit l'éclair avant d'entendre le tonnerre car le son est beaucoup plus lent (environ <strong>340 m/s</strong> dans l'air). Le son a besoin d'un milieu matériel pour se propager, la lumière non.</p>
      <h4>Sécurité</h4>
      <p>Ne jamais regarder le Soleil directement, même avec des lunettes de soleil, ni pointer un laser vers les yeux.</p>
    `},
    {id: "mouvement", title: "Décrire un mouvement et calculer une vitesse", content: `
      <h4>Le référentiel</h4>
      <p>Un mouvement se décrit toujours <strong>par rapport à un objet de référence</strong>, appelé <strong>référentiel</strong>. Exemple : dans un train qui roule, un passager assis est <strong>immobile par rapport au train</strong> mais <strong>en mouvement par rapport au quai</strong>. Le mouvement est donc <strong>relatif</strong>.</p>
      <h4>La trajectoire</h4>
      <p>La <strong>trajectoire</strong> est l'ensemble des positions occupées par un point de l'objet au cours du mouvement.</p>
      <ul>
        <li><strong>Rectiligne</strong> : une droite (une voiture sur une route droite).</li>
        <li><strong>Circulaire</strong> : un cercle (la valve d'une roue par rapport au vélo, la Terre autour du Soleil approximativement).</li>
        <li><strong>Curviligne</strong> : une courbe quelconque (un ballon lancé).</li>
      </ul>
      <h4>La vitesse</h4>
      <p>La vitesse indique la distance parcourue par unité de temps :</p>
      <p><strong>v = d / t</strong> (vitesse = distance divisée par durée).</p>
      <ul>
        <li>d en mètres (m) et t en secondes (s) → v en <strong>m/s</strong>.</li>
        <li>d en kilomètres (km) et t en heures (h) → v en <strong>km/h</strong>.</li>
        <li>Pour passer de m/s à km/h, on multiplie par <strong>3,6</strong> (10 m/s = 36 km/h). Pour passer de km/h à m/s, on divise par 3,6.</li>
        <li>On peut aussi trouver d = v × t et t = d / v.</li>
      </ul>
      <p>Exemple : un cycliste parcourt 30 km en 2 h. v = 30 / 2 = <strong>15 km/h</strong>.</p>
      <h4>Nature du mouvement</h4>
      <ul>
        <li><strong>Uniforme</strong> : la vitesse reste constante. Sur une chronophotographie (positions prises à intervalles de temps égaux), les points sont <strong>régulièrement espacés</strong>.</li>
        <li><strong>Accéléré</strong> : la vitesse augmente, les points s'<strong>écartent</strong>.</li>
        <li><strong>Ralenti</strong> (décéléré) : la vitesse diminue, les points se <strong>rapprochent</strong>.</li>
      </ul>
      <p>On décrit un mouvement avec deux mots : « rectiligne uniforme », « circulaire accéléré »...</p>
      <h4>Vitesse et sécurité routière</h4>
      <p>La <strong>distance d'arrêt</strong> = distance parcourue pendant le temps de réaction + distance de freinage. Elle augmente beaucoup avec la vitesse (la distance de freinage est multipliée par 4 quand la vitesse double), et aussi sur route mouillée ou si le conducteur est fatigué, a bu ou téléphone.</p>
      <h4>Pièges</h4>
      <ul>
        <li>Toujours préciser le référentiel quand on dit qu'un objet bouge ou non.</li>
        <li>Vérifier les unités avant de calculer (convertir les minutes en heures : 30 min = 0,5 h).</li>
      </ul>
    `},
    {id: "energie", title: "L'énergie : formes, sources et conversions", content: `
      <h4>Qu'est-ce que l'énergie ?</h4>
      <p>L'<strong>énergie</strong> est ce qui permet de produire un mouvement, de chauffer, d'éclairer, de faire fonctionner un appareil. Elle se mesure en <strong>joules (J)</strong> ; on utilise aussi le <strong>kilowattheure (kWh)</strong> sur les factures d'électricité.</p>
      <h4>Les formes d'énergie</h4>
      <ul>
        <li><strong>Énergie cinétique</strong> : liée au mouvement (voiture qui roule, vent, eau qui coule).</li>
        <li><strong>Énergie de position</strong> (potentielle) : liée à l'altitude (eau retenue par un barrage).</li>
        <li><strong>Énergie thermique</strong> : liée à la température (chaleur).</li>
        <li><strong>Énergie lumineuse</strong> (rayonnante) : transportée par la lumière.</li>
        <li><strong>Énergie électrique</strong> : transportée par le courant.</li>
        <li><strong>Énergie chimique</strong> : stockée dans les aliments, les carburants, les piles.</li>
        <li><strong>Énergie nucléaire</strong> : stockée dans le noyau des atomes (uranium).</li>
      </ul>
      <h4>Les sources d'énergie</h4>
      <table>
        <tr><th>Renouvelables</th><th>Non renouvelables</th></tr>
        <tr><td>Soleil, vent, eau (hydraulique), biomasse (bois), géothermie, marées</td><td>Pétrole, charbon, gaz naturel (énergies <strong>fossiles</strong>), uranium</td></tr>
      </table>
      <p>Une source renouvelable se reconstitue rapidement à l'échelle humaine. Les énergies fossiles ont mis des millions d'années à se former et leur combustion rejette du <strong>dioxyde de carbone</strong>, un gaz à effet de serre responsable du réchauffement climatique.</p>
      <h4>Conversions d'énergie</h4>
      <p>Un appareil <strong>convertit</strong> une forme d'énergie en une ou plusieurs autres. On le représente par une <strong>chaîne énergétique</strong> : le convertisseur est dans un rectangle, les énergies sur les flèches.</p>
      <ul>
        <li>Lampe : énergie électrique → énergie lumineuse + énergie thermique (perdue).</li>
        <li>Moteur électrique : électrique → cinétique (mouvement) + thermique.</li>
        <li>Panneau solaire photovoltaïque : lumineuse → électrique.</li>
        <li>Éolienne : cinétique du vent → électrique.</li>
        <li>Pile : chimique → électrique.</li>
        <li>Corps humain : chimique (aliments) → cinétique + thermique.</li>
      </ul>
      <h4>Conservation de l'énergie</h4>
      <p>L'énergie ne se crée pas et ne disparaît pas : elle se <strong>transforme</strong>. Une partie est souvent « perdue » sous forme de chaleur non utile. Une lampe à DEL chauffe moins qu'une lampe à incandescence : elle gaspille moins d'énergie.</p>
      <h4>Économiser l'énergie</h4>
      <p>Éteindre les appareils en veille, isoler les maisons, préférer les transports en commun et le vélo, choisir des appareils de bonne classe énergétique.</p>
      <h4>Exercice type</h4>
      <p>« Réalise la chaîne énergétique d'un sèche-cheveux. » Le réservoir ou la source est le secteur ; on dessine : énergie électrique → [sèche-cheveux] → énergie thermique (air chaud, utile) + énergie cinétique (le ventilateur fait bouger l'air). Il faut écrire le nom de chaque forme d'énergie sur une flèche et le convertisseur dans un rectangle.</p>
    `}
  ],
  periods: [
    {"id":"p1","label":"Chapitre 1 : Mélanges et corps purs","dates":"Sep–Oct","themeIds":["melanges","solutions"]},
    {"id":"p2","label":"Chapitre 2 : Changements d'état","dates":"Nov–Déc","themeIds":["changements-etat"]},
    {"id":"p3","label":"Chapitre 3 : Circuits électriques","dates":"Jan–Fév","themeIds":["circuits"]},
    {"id":"p4","label":"Chapitre 4 : La lumière","dates":"Mars","themeIds":["lumiere"]},
    {"id":"p5","label":"Chapitre 5 : Mouvement et énergie","dates":"Avr–Juin","themeIds":["mouvement","energie"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["melanges","solutions","changements-etat","circuits","lumiere","mouvement","energie"]}
  ]
};
