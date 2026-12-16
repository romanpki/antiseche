// Histoire CM2
COURS["histoire"] = {
  label: "Histoire CM2",
  shortLabel: "Histoire",
  icon: "🏛️",
  level: "CM2",
  color: "histoire",
  cardClass: "histoire",
  themeClass: "histoire-theme",
  badgeClass: "badge-cm2-h",
  desc: "De la Révolution française à nos jours",
  themes: [
    {id: "revolution", title: "La Révolution française (1789)", content: `
      <h4>La société d'Ancien Régime</h4>
      <p>Avant 1789, la France est une <strong>monarchie absolue</strong>. Le roi Louis XVI gouverne seul, sans partager son pouvoir. La société est divisée en <strong>trois ordres</strong> très inégaux :</p>
      <ul>
        <li>Le <strong>Clergé</strong> (1er ordre) : hommes d'Église, exemptés d'impôts, gèrent écoles et hôpitaux. Environ 100 000 personnes.</li>
        <li>La <strong>Noblesse</strong> (2e ordre) : privilèges, peu d'impôts, hauts postes militaires. Environ 400 000 personnes.</li>
        <li>Le <strong>Tiers-État</strong> (3e ordre) : 98 % de la population (paysans, bourgeois, artisans), paient presque tous les impôts mais n'ont pas voix au chapitre. La misère y est très répandue, surtout chez les paysans.</li>
      </ul>
      <h4>Les personnages clés</h4>
      <ul>
        <li><strong>Louis XVI</strong> : roi de France, indécis et peu populaire, il sera guillotiné le 21 janvier 1793.</li>
        <li><strong>Marie-Antoinette</strong> : reine, autrichienne, très impopulaire, guillotinée en octobre 1793.</li>
        <li><strong>Robespierre</strong> : leader des Jacobins, il dirige la Terreur avant d'être guillotiné en 1794.</li>
        <li><strong>Danton</strong> : figure révolutionnaire, grande influence dans les premières années de la Révolution.</li>
        <li><strong>Mirabeau</strong> : orateur brillant du Tiers-État, partisan d'une monarchie constitutionnelle.</li>
      </ul>
      <h4>Les causes de la Révolution</h4>
      <ul>
        <li>Crise financière profonde : la France est ruinée par les guerres (notamment la guerre d'Indépendance américaine).</li>
        <li>Mauvaises récoltes en 1788 → famine et hausse du prix du pain.</li>
        <li>Idées des Lumières (Voltaire, Rousseau, Montesquieu) : liberté, égalité, droits naturels, séparation des pouvoirs.</li>
        <li>Refus du Tiers-État d'être minoritaire aux États généraux : chaque ordre avait une seule voix, donc le Tiers-État, représentant 98 % du peuple, était toujours mis en minorité.</li>
        <li>L'exemple de la Révolution américaine (1776) et de la Déclaration d'indépendance inspire les Français.</li>
      </ul>
      <h4>Les grands événements de 1789</h4>
      <ul>
        <li><strong>5 mai 1789</strong> : Réunion des États généraux à Versailles — première depuis 1614 !</li>
        <li><strong>17 juin</strong> : Le Tiers-État se proclame <strong>Assemblée nationale</strong>, refusant d'être dissous par le roi.</li>
        <li><strong>20 juin</strong> : <strong>Serment du Jeu de Paume</strong> — les députés jurent de ne pas se séparer avant d'avoir donné une constitution à la France.</li>
        <li><strong>14 juillet</strong> : Prise de la Bastille par le peuple parisien → symbole de la Révolution. La forteresse libère 7 prisonniers.</li>
        <li><strong>4 août</strong> : Abolition des privilèges de la noblesse — fin du système féodal.</li>
        <li><strong>26 août</strong> : Déclaration des droits de l'Homme et du Citoyen (DDHC) — 17 articles fondamentaux.</li>
        <li><strong>6 octobre</strong> : Marche des femmes sur Versailles — la famille royale est ramenée à Paris.</li>
      </ul>
      <h4>De la monarchie constitutionnelle à la République</h4>
      <ul>
        <li><strong>1791</strong> : Première Constitution française — la France devient une <strong>monarchie constitutionnelle</strong> : le roi règne mais le pouvoir est partagé avec l'Assemblée.</li>
        <li><strong>Juin 1791</strong> : Fuite de Varennes — Louis XVI tente de fuir à l'étranger, est arrêté et ramené à Paris. Sa popularité s'effondre.</li>
        <li><strong>20 avril 1792</strong> : La France déclare la guerre à l'Autriche. Les armées étrangères menacent Paris.</li>
        <li><strong>21 septembre 1792</strong> : Proclamation de la <strong>I<sup>re</sup> République</strong>. La monarchie est abolie.</li>
        <li><strong>21 janvier 1793</strong> : Exécution de Louis XVI à la guillotine, place de la Révolution (aujourd'hui place de la Concorde).</li>
      </ul>
      <h4>La Terreur (1793–1794)</h4>
      <p>Face aux menaces extérieures et aux révoltes intérieures, le <strong>Comité de Salut public</strong> dirigé par <strong>Robespierre</strong> instaure un régime de terreur :</p>
      <ul>
        <li>Le <strong>Tribunal révolutionnaire</strong> juge et condamne à mort des milliers de personnes (nobles, prêtres, mais aussi révolutionnaires modérés).</li>
        <li>Plus de <strong>16 000 exécutions</strong> officielles, et des dizaines de milliers de morts dans les prisons ou les guerres de Vendée.</li>
        <li><strong>27 juillet 1794 (9 Thermidor)</strong> : Robespierre est renversé et guillotiné. Fin de la Terreur.</li>
      </ul>
      <h4>Les symboles nés de la Révolution</h4>
      <ul>
        <li><strong>La Marseillaise</strong> : hymne national composé en 1792 par Rouget de Lisle.</li>
        <li><strong>Le drapeau tricolore</strong> bleu-blanc-rouge : bleu et rouge pour Paris, blanc pour la royauté, réunis.</li>
        <li><strong>Marianne</strong> : figure allégorique de la République française, symbole de liberté.</li>
        <li><strong>Liberté, Égalité, Fraternité</strong> : devise de la République, héritée des idéaux révolutionnaires.</li>
        <li><strong>Le calendrier républicain</strong> (1793–1805) : nouveau calendrier avec des mois aux noms de la nature (Vendémiaire, Brumaire, Floréal…).</li>
      </ul>
      <div class="regle">🔑 La DDHC proclame : « Les hommes naissent et demeurent libres et égaux en droits. » Elle est encore un texte fondateur de la République française. La Révolution a aboli la monarchie absolue, les privilèges et inventé les droits du citoyen.</div>`},
    {id: "napoleon", title: "Napoléon Bonaparte et l'Empire", content: `
      <h4>Qui est Napoléon ?</h4>
      <p>Napoléon Bonaparte naît en Corse le <strong>15 août 1769</strong>. Fils d'un avocat, il entre à l'école militaire à 9 ans et sort de l'École militaire de Paris à 16 ans. Officier brillant et stratège de génie, il se distingue lors des guerres révolutionnaires :</p>
      <ul>
        <li><strong>1793</strong> : Il reprend Toulon aux Anglais et est nommé général à 24 ans.</li>
        <li><strong>Campagne d'Italie (1796–97)</strong> : série de victoires éclatantes contre l'Autriche.</li>
        <li><strong>Campagne d'Égypte (1798–99)</strong> : expédition scientifique et militaire. Les savants qui l'accompagnent découvrent la Pierre de Rosette, clé pour déchiffrer les hiéroglyphes.</li>
      </ul>
      <h4>Du Consulat à l'Empire</h4>
      <ul>
        <li><strong>9 novembre 1799 (18 Brumaire)</strong> : Coup d'État — Napoléon renverse le Directoire et devient <strong>Premier Consul</strong>. Il concentre le pouvoir exécutif.</li>
        <li><strong>1802</strong> : Il se fait nommer <strong>Consul à vie</strong> par référendum.</li>
        <li><strong>2 décembre 1804</strong> : Sacre d'<strong>Empereur des Français</strong> à Notre-Dame de Paris. Il prend lui-même la couronne pour la poser sur sa tête, symbolisant qu'il ne doit son pouvoir qu'à lui-même.</li>
        <li><strong>1801</strong> : <strong>Concordat</strong> avec le pape — réconciliation de la France avec l'Église catholique après les tensions révolutionnaires.</li>
      </ul>
      <h4>Les grandes victoires militaires</h4>
      <ul>
        <li><strong>Marengo (1800)</strong> : victoire décisive contre l'Autriche en Italie.</li>
        <li><strong>Austerlitz (2 décembre 1805)</strong> : « la bataille des trois empereurs » — victoire écrasante contre la Russie et l'Autriche. Considérée comme son chef-d'œuvre militaire.</li>
        <li><strong>Iéna (1806)</strong> : défaite de la Prusse en une seule journée.</li>
        <li><strong>Wagram (1809)</strong> : victoire contre l'Autriche.</li>
        <li>À son apogée (1811), l'Empire napoléonien contrôle la majeure partie de l'Europe occidentale.</li>
      </ul>
      <h4>Les grandes réformes napoléoniennes</h4>
      <ul>
        <li><strong>Code civil</strong> (1804, dit « Code Napoléon ») : unifie les lois pour tous les Français. Encore en vigueur dans ses grandes lignes, il a influencé les codes de droit de nombreux pays.</li>
        <li>Création des <strong>lycées</strong> (1802) et du <strong>baccalauréat</strong> : système scolaire public organisé par l'État.</li>
        <li><strong>Université impériale</strong> (1808) : l'État contrôle tout l'enseignement en France.</li>
        <li>Création de la <strong>Banque de France</strong> (1800) et du <strong>franc germinal</strong> : monnaie stable.</li>
        <li>La <strong>Légion d'honneur</strong> (1802) : décoration pour récompenser les mérites civils et militaires, toujours décernée aujourd'hui.</li>
        <li><strong>Les préfets</strong> : représentants de l'État dans chaque département, assurant l'ordre et l'application des lois.</li>
        <li><strong>Code pénal</strong> (1810) : règles communes pour les crimes et délits.</li>
        <li>Grands travaux à Paris : arc de triomphe du Carrousel, fontaines, numérotation des rues.</li>
      </ul>
      <h4>L'Europe sous Napoléon</h4>
      <p>Napoléon place ses frères et maréchaux sur les trônes d'Europe :</p>
      <ul>
        <li>Joseph Bonaparte : roi de Naples puis d'Espagne.</li>
        <li>Louis Bonaparte : roi de Hollande.</li>
        <li>Jérôme Bonaparte : roi de Westphalie.</li>
        <li>Le <strong>blocus continental</strong> (1806) : Napoléon interdit à l'Europe de commercer avec l'Angleterre pour l'affaiblir économiquement. Cette mesure se retourne contre lui en mécontentant ses alliés.</li>
      </ul>
      <h4>La chute de l'Empire</h4>
      <ul>
        <li><strong>Espagne (1808–1814)</strong> : la guerre d'Espagne s'enlise, les guérillas épuisent les troupes françaises.</li>
        <li><strong>Campagne de Russie (1812)</strong> : catastrophe. Sur 600 000 soldats partis, moins de 100 000 reviennent. L'hiver russe et la tactique de la « terre brûlée » anéantissent la Grande Armée.</li>
        <li><strong>Bataille de Leipzig (octobre 1813)</strong> : « Bataille des Nations » — la coalition européenne écrase Napoléon.</li>
        <li><strong>Abdication (avril 1814)</strong> : Napoléon est exilé sur l'île d'Elbe (Méditerranée).</li>
        <li><strong>Les Cent-Jours (mars–juin 1815)</strong> : Napoléon s'évade d'Elbe, reprend le pouvoir brièvement.</li>
        <li><strong>18 juin 1815 : Waterloo</strong> (Belgique) — défaite définitive face aux Anglais (Wellington) et Prussiens (Blücher).</li>
        <li>Exil définitif à <strong>Sainte-Hélène</strong> (île de l'Atlantique Sud), où il meurt le <strong>5 mai 1821</strong>.</li>
      </ul>
      <div class="regle">🔑 L'héritage napoléonien est immense : Code civil, lycées, préfets, Légion d'honneur, Banque de France — toutes ces institutions existent encore. Napoléon a aussi propagé les idées révolutionnaires (liberté, égalité devant la loi) dans toute l'Europe.</div>`},
    {id: "republiques", title: "Les Républiques françaises", content: `
      <h4>Tableau des Républiques</h4>
      <table><tr><th>République</th><th>Dates</th><th>Faits marquants</th></tr>
        <tr><td>I<sup>re</sup></td><td>1792–1799</td><td>Naissance après la Révolution ; Terreur de Robespierre ; fin avec Napoléon.</td></tr>
        <tr><td>II<sup>e</sup></td><td>1848–1851</td><td>Abolition définitive de l'esclavage ; suffrage universel masculin ; coup d'État de Louis-Napoléon Bonaparte.</td></tr>
        <tr><td>III<sup>e</sup></td><td>1870–1940</td><td>Lois Jules Ferry (école laïque, gratuite, obligatoire 1881–82) ; Marseillaise et 14 juillet officialisés ; séparation Église-État 1905.</td></tr>
        <tr><td>IV<sup>e</sup></td><td>1946–1958</td><td>Reconstruction post-guerre ; Sécurité sociale ; instabilité gouvernementale.</td></tr>
        <tr><td>V<sup>e</sup></td><td>1958–</td><td>De Gaulle ; régime présidentiel fort ; Constitution de 1958 encore en vigueur.</td></tr>
      </table>
      <h4>La I<sup>re</sup> République (1792–1799)</h4>
      <ul>
        <li>Proclamée le <strong>21 septembre 1792</strong> après l'abolition de la monarchie.</li>
        <li>La <strong>Convention nationale</strong> gouverne la France et organise la défense contre les armées européennes coalisées.</li>
        <li>La <strong>Terreur</strong> (1793–94) : régime de violence politique dirigé par Robespierre pour « sauver » la Révolution.</li>
        <li>Le <strong>Directoire</strong> (1795–99) gouverne ensuite, mais est instable et corrompu. Napoléon y met fin en 1799.</li>
        <li>La France adopte le système métrique (mètres, kilogrammes) pendant cette période.</li>
      </ul>
      <h4>La II<sup>e</sup> République (1848–1851)</h4>
      <ul>
        <li>Née de la <strong>Révolution de 1848</strong>, qui renverse le roi Louis-Philippe.</li>
        <li><strong>Abolition définitive de l'esclavage</strong> dans les colonies françaises, grâce à Victor Schoelcher.</li>
        <li>Instauration du <strong>suffrage universel masculin</strong> : tous les hommes (et non plus seulement les plus riches) peuvent voter.</li>
        <li><strong>Louis-Napoléon Bonaparte</strong>, neveu de Napoléon I<sup>er</sup>, est élu président. Il fait un coup d'État en 1851 et devient l'<strong>Empereur Napoléon III</strong> (Second Empire).</li>
      </ul>
      <h4>La III<sup>e</sup> République (1870–1940) — la plus longue</h4>
      <p>Née après la défaite de la France face à la Prusse et la chute de Napoléon III, la III<sup>e</sup> République dure 70 ans.</p>
      <ul>
        <li><strong>La Commune de Paris (1871)</strong> : insurrection populaire de 72 jours, violemment réprimée (environ 10 000 morts).</li>
        <li><strong>Lois Jules Ferry (1881–82)</strong> : école <em>laïque, gratuite et obligatoire</em> pour tous les enfants de 6 à 13 ans. C'est une révolution éducative !</li>
        <li><strong>14 juillet 1880</strong> : devient la fête nationale officielle.</li>
        <li><strong>L'Affaire Dreyfus (1894–1906)</strong> : le capitaine Alfred Dreyfus, officier juif, est accusé à tort de trahison. L'affaire divise la France. Elle révèle l'antisémitisme et conduit à des réformes. L'écrivain Émile Zola publie son célèbre « J'accuse… ! »</li>
        <li><strong>Loi de séparation des Églises et de l'État (1905)</strong> : la France devient officiellement <strong>laïque</strong> — l'État ne finance plus aucune religion.</li>
        <li>La III<sup>e</sup> République s'effondre en <strong>juillet 1940</strong> sous le choc de la défaite militaire face à l'Allemagne nazie.</li>
      </ul>
      <h4>La IV<sup>e</sup> République (1946–1958)</h4>
      <ul>
        <li>Créée après la Libération, elle accorde le <strong>droit de vote aux femmes</strong> (voté en 1944, appliqué en 1945).</li>
        <li>Création de la <strong>Sécurité sociale</strong> : couverture maladie et retraite pour tous.</li>
        <li>Très instable : <strong>25 gouvernements en 12 ans !</strong> Le président du Conseil (Premier ministre) changeait très souvent.</li>
        <li>Enlisée dans les guerres de décolonisation (Indochine, Algérie), elle tombe en <strong>1958</strong>.</li>
        <li>De Gaulle est rappelé pour sauver la situation. Il impose une nouvelle Constitution.</li>
      </ul>
      <h4>La V<sup>e</sup> République (1958 – aujourd'hui)</h4>
      <ul>
        <li>Constitution rédigée sur mesure pour <strong>Charles de Gaulle</strong> : le <strong>président de la République</strong> a un rôle central et fort.</li>
        <li><strong>1962</strong> : le président est désormais élu au suffrage universel direct (par tous les citoyens).</li>
        <li>Les présidents successifs : de Gaulle, Pompidou, Giscard d'Estaing, Mitterrand, Chirac, Sarkozy, Hollande, Macron.</li>
        <li><strong>Mai 1968</strong> : grande crise sociale — grèves, manifestations d'étudiants et d'ouvriers. De Gaulle démissionne en 1969.</li>
        <li><strong>1981</strong> : François Mitterrand, premier président socialiste de la V<sup>e</sup> République. Abolition de la peine de mort.</li>
        <li>La durée du mandat présidentiel est passée de 7 ans (septennat) à <strong>5 ans (quinquennat)</strong> en 2000.</li>
      </ul>
      <div class="regle">🔑 La III<sup>e</sup> République installe durablement les valeurs républicaines : Liberté-Égalité-Fraternité, la Marseillaise, le 14 juillet fête nationale, l'école pour tous. La V<sup>e</sup> République, née en 1958, est la Constitution qui nous gouverne encore aujourd'hui.</div>`},
    {id: "guerres", title: "Les deux guerres mondiales", content: `
      <h4>La Première Guerre mondiale (1914–1918)</h4>
      <h4 style="font-size:0.95em;margin-top:0.5em">Les causes</h4>
      <ul>
        <li>L'Europe est divisée en deux grandes alliances rivales : la <strong>Triple-Entente</strong> (France, Russie, Royaume-Uni) et la <strong>Triple-Alliance</strong> (Allemagne, Autriche-Hongrie, Italie).</li>
        <li>Les nationalismes et les rivalités coloniales créent de fortes tensions.</li>
        <li><strong>28 juin 1914</strong> : Assassinat de l'archiduc François-Ferdinand d'Autriche à Sarajevo par un nationaliste serbe → l'engrenage des alliances déclenche la guerre en quelques semaines.</li>
      </ul>
      <h4 style="font-size:0.95em">Le déroulement</h4>
      <ul>
        <li>France, Russie, Royaume-Uni (+ leurs colonies) forment les <strong>Alliés</strong>.</li>
        <li>Allemagne, Autriche-Hongrie, Empire ottoman forment les <strong>Empires centraux</strong>.</li>
        <li>La guerre rapide prévue par l'Allemagne ne se produit pas : le front se stabilise en <strong>guerre des tranchées</strong> sur 750 km, de la mer du Nord à la Suisse.</li>
        <li>Les conditions dans les tranchées sont terribles : boue, rats, obus, gaz de combat (ypérite). Les soldats vivent des mois dans ces boyaux.</li>
        <li><strong>Bataille de la Marne (1914)</strong> : les troupes françaises stoppent l'avance allemande vers Paris.</li>
        <li><strong>Bataille de Verdun (1916)</strong> : 10 mois de combats acharnés, environ 700 000 morts des deux côtés. Symbole de l'horreur de la guerre.</li>
        <li><strong>Bataille de la Somme (1916)</strong> : 1,2 million de victimes.</li>
        <li><strong>1917</strong> : Les États-Unis entrent en guerre aux côtés des Alliés. La Russie, en pleine révolution bolchévique, signe la paix séparément.</li>
        <li><strong>11 novembre 1918</strong> : Armistice signé à Rethondes → <strong>10 millions de soldats morts</strong>, 20 millions de blessés en Europe.</li>
      </ul>
      <h4 style="font-size:0.95em">Les conséquences</h4>
      <ul>
        <li><strong>Traité de Versailles (28 juin 1919)</strong> : l'Allemagne perd ses colonies et des territoires, paye des réparations énormes. Ces conditions humiliantes alimenteront la montée du nazisme.</li>
        <li>Création de la <strong>Société des Nations (SDN)</strong> : première organisation internationale pour maintenir la paix.</li>
        <li>La France récupère l'<strong>Alsace-Lorraine</strong>, perdue en 1871.</li>
      </ul>
      <h4>La Seconde Guerre mondiale (1939–1945)</h4>
      <h4 style="font-size:0.95em;margin-top:0.5em">Le contexte et les causes</h4>
      <ul>
        <li><strong>Adolf Hitler</strong> prend le pouvoir en Allemagne en 1933. Son régime <strong>nazi</strong> prône la supériorité de la race aryenne et l'antisémitisme.</li>
        <li>La crise économique de 1929 a ruiné l'Allemagne, terrain fertile pour les idées extrémistes.</li>
        <li><strong>1er septembre 1939</strong> : Hitler envahit la Pologne. La France et le Royaume-Uni déclarent la guerre à l'Allemagne.</li>
      </ul>
      <h4 style="font-size:0.95em">La défaite et l'occupation de la France</h4>
      <ul>
        <li><strong>Mai–juin 1940</strong> : <em>Blitzkrieg</em> (« guerre éclair ») — la France est envahie en 6 semaines seulement. L'armée française est dépassée.</li>
        <li><strong>22 juin 1940</strong> : Armistice signé. La France est coupée en deux : zone occupée au nord (Allemands) et <strong>zone libre</strong> au sud.</li>
        <li>Le gouvernement du maréchal <strong>Pétain</strong> s'installe à <strong>Vichy</strong> et collabore avec les nazis : déportation des Juifs, travail forcé en Allemagne (STO), persécution des résistants.</li>
        <li>La <strong>Rafle du Vél d'Hiv (16–17 juillet 1942)</strong> : 13 000 Juifs de Paris sont arrêtés par la police française et déportés vers les camps de la mort.</li>
      </ul>
      <h4 style="font-size:0.95em">La Résistance et la Libération</h4>
      <ul>
        <li>Général <strong>de Gaulle</strong> : <em>Appel du 18 juin 1940</em> depuis Londres — il refuse la défaite et appelle les Français à continuer le combat. Il organise la <strong>France Libre</strong>.</li>
        <li>La <strong>Résistance intérieure</strong> : des hommes et des femmes risquent leur vie pour saboter l'occupant, recueillir des renseignements, cacher des Juifs, imprimer des journaux clandestins.</li>
        <li>Jean Moulin unifie les différents mouvements de résistance en 1943. Arrêté par la Gestapo, il meurt sous la torture.</li>
        <li><strong>6 juin 1944 — Débarquement de Normandie (D-Day)</strong> : 150 000 soldats alliés (Américains, Britanniques, Canadiens…) débarquent sur les plages normandes (Utah, Omaha, Gold, Juno, Sword). C'est le tournant de la guerre.</li>
        <li><strong>25 août 1944</strong> : Libération de Paris. De Gaulle descend les Champs-Élysées sous les acclamations.</li>
        <li><strong>8 mai 1945</strong> : Capitulation de l'Allemagne nazie. Fin de la guerre en Europe.</li>
        <li><strong>2 septembre 1945</strong> : Capitulation du Japon après les bombes atomiques sur Hiroshima (6 août) et Nagasaki (9 août). Fin de la Seconde Guerre mondiale.</li>
      </ul>
      <h4 style="font-size:0.95em">La Shoah — devoir de mémoire</h4>
      <ul>
        <li>Le régime nazi a organisé l'extermination systématique des Juifs d'Europe dans des <strong>camps d'extermination</strong> (Auschwitz, Treblinka, Sobibor…).</li>
        <li><strong>6 millions de Juifs</strong> ont été assassinés — soit les deux tiers des Juifs d'Europe.</li>
        <li>D'autres groupes ont aussi été persécutés et exterminés : Tsiganes (Roms), handicapés, opposants politiques, homosexuels.</li>
        <li>Les <strong>procès de Nuremberg (1945–46)</strong> jugent les responsables nazis : c'est la naissance du concept de « crime contre l'humanité ».</li>
        <li>Création de l'<strong>ONU (Organisation des Nations Unies)</strong> en 1945 pour maintenir la paix mondiale.</li>
      </ul>
      <div class="regle">🔑 La Shoah : les nazis ont organisé l'extermination systématique de 6 millions de Juifs — c'est un crime contre l'humanité. Le devoir de mémoire est fondamental pour que cela ne se reproduise jamais. Le 8 mai et le 11 novembre sont des jours fériés en France pour commémorer ces sacrifices.</div>`},
    {id: "france1945", title: "La France depuis 1945", content: `
      <h4>La reconstruction (1945–1950)</h4>
      <ul>
        <li>La France sort dévastée de la guerre : villes bombardées, infrastructures détruites, économie à genoux.</li>
        <li><strong>Droit de vote accordé aux femmes</strong> : voté en 1944, appliqué pour la première fois en 1945. Les femmes peuvent désormais voter et être élues.</li>
        <li>Création de la <strong>Sécurité sociale</strong> (1945) : chaque citoyen est couvert en cas de maladie, accident, maternité et retraite.</li>
        <li>Aide du <strong>Plan Marshall</strong> américain (1948) : les États-Unis prêtent 13 milliards de dollars pour reconstruire l'Europe et contrer l'influence soviétique.</li>
        <li>La France adhère à l'<strong>OTAN</strong> (Organisation du Traité de l'Atlantique Nord) en 1949 : alliance militaire avec les États-Unis et les démocraties occidentales face à l'URSS.</li>
      </ul>
      <h4>Les Trente Glorieuses (1945–1975)</h4>
      <p>Cette expression désigne 30 années de croissance économique exceptionnelle.</p>
      <ul>
        <li>Croissance forte : industrialisation, <strong>plein emploi</strong>, hausse des salaires, amélioration du niveau de vie.</li>
        <li>Le <strong>baby-boom</strong> : après la guerre, les naissances explosent. Les enfants nés à cette époque forment une génération nombreuse.</li>
        <li>Développement de la <strong>société de consommation</strong> : réfrigérateurs, machines à laver, télévisions, voitures deviennent accessibles aux familles ordinaires.</li>
        <li><strong>Les congés payés</strong> (acquis en 1936) sont généralisés : 3 semaines puis 4 semaines (1969) puis 5 semaines (1982).</li>
        <li><strong>Exode rural</strong> : la mécanisation de l'agriculture libère de la main-d'œuvre. Les campagnes se vident, les villes grandissent. Apparition des <strong>banlieues</strong> (HLM).</li>
        <li>L'immigration est encouragée pour fournir de la main-d'œuvre dans les usines et les chantiers.</li>
        <li>En 1973, le <strong>choc pétrolier</strong> met fin aux Trente Glorieuses : le prix du pétrole quadruple, l'économie ralentit, le chômage apparaît.</li>
      </ul>
      <h4>De Gaulle et la V<sup>e</sup> République</h4>
      <ul>
        <li>De Gaulle revient au pouvoir en 1958, la IV<sup>e</sup> République est épuisée par les guerres coloniales.</li>
        <li>Il fait adopter une nouvelle <strong>Constitution</strong> donnant un rôle fort au président.</li>
        <li>Il mène une politique d'<strong>indépendance nationale</strong> : la France se dote de la <strong>bombe atomique</strong> (1960), quitte le commandement intégré de l'OTAN (1966).</li>
        <li><strong>Mai 1968</strong> : crise sociale majeure. Les étudiants se révoltent contre la société, puis les ouvriers se mettent en grève. 10 millions de grévistes ! De Gaulle dissout l'Assemblée et gagne les élections, mais démissionne en 1969.</li>
        <li>Grandes réalisations : TGV, Airbus, énergie nucléaire civile (la France produit 70 % de son électricité grâce au nucléaire).</li>
      </ul>
      <h4>La décolonisation</h4>
      <p>Après 1945, les peuples colonisés réclament leur indépendance. La France doit lâcher son empire.</p>
      <ul>
        <li><strong>Guerre d'Indochine (1946–1954)</strong> : la France combat le mouvement indépendantiste du Viêt Minh (dirigé par Hô Chi Minh). Défaite française à <strong>Diên Biên Phu</strong> (mai 1954). Le Vietnam, le Laos et le Cambodge deviennent indépendants.</li>
        <li><strong>Guerre d'Algérie (1954–1962)</strong> : conflit douloureux — l'Algérie est une colonie de peuplement avec 1 million de colons français (les « pieds-noirs »). La guerre fait 500 000 morts. Elle se termine par les <strong>Accords d'Évian</strong> (1962) et l'indépendance de l'Algérie.</li>
        <li><strong>1960 : l'année des indépendances africaines</strong> — 17 pays africains anciennement colonisés par la France ou la Grande-Bretagne accèdent à l'indépendance en une seule année.</li>
        <li>La décolonisation amène en France de nombreux immigrants venus des anciennes colonies.</li>
      </ul>
      <h4>La construction européenne</h4>
      <p>L'idée : rendre la guerre impossible en Europe en liant les économies des pays entre eux.</p>
      <ul>
        <li><strong>1951</strong> : Communauté européenne du charbon et de l'acier (CECA) — 6 pays : France, Allemagne, Italie, Belgique, Pays-Bas, Luxembourg.</li>
        <li><strong>Traité de Rome (25 mars 1957)</strong> : création de la <strong>Communauté économique européenne (CEE)</strong>. Libre circulation des marchandises.</li>
        <li><strong>1979</strong> : première élection du <strong>Parlement européen</strong> au suffrage universel.</li>
        <li><strong>Traité de Maastricht (1992)</strong> → <strong>Union européenne</strong> : union politique et monétaire. Libre circulation des personnes (espace Schengen).</li>
        <li><strong>1er janvier 2002</strong> : les billets et pièces en <strong>euro</strong> entrent en circulation dans 12 pays. La France abandonne le franc.</li>
        <li>Aujourd'hui : <strong>27 États membres</strong>, Parlement européen à Strasbourg, Cour de justice à Luxembourg, Banque centrale européenne à Francfort.</li>
        <li><strong>2016</strong> : le Royaume-Uni vote pour quitter l'UE (<em>Brexit</em>) — il sort officiellement en 2020.</li>
      </ul>
      <h4>La France contemporaine</h4>
      <ul>
        <li><strong>1981</strong> : élection de François Mitterrand (socialiste), première alternance politique de la V<sup>e</sup> République. Abolition de la peine de mort.</li>
        <li>Développement du <strong>TGV</strong> : Paris–Lyon en 1981, réseau qui s'étend à toute la France et l'Europe.</li>
        <li>L'essor d'<strong>Internet</strong> dans les années 1990 transforme la société, l'économie et la communication.</li>
        <li>La France reste la <strong>1ère destination touristique mondiale</strong> avec environ 90 millions de visiteurs par an.</li>
        <li><strong>Réduction du temps de travail</strong> : les 35 heures instaurées par Lionel Jospin en 2000.</li>
      </ul>
      <div class="regle">🔑 La construction européenne vise à garantir la paix et la prospérité après deux guerres mondiales dévastatrices. Depuis 1945, les pays européens n'ont plus fait la guerre entre eux — c'est une réussite historique majeure. L'Union européenne a reçu le prix Nobel de la paix en 2012.</div>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["revolution"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["napoleon"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["republiques"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["guerres"]},
    {"id":"p5","label":"Période 5 — révision","dates":"Mai–Juin","themeIds":["revolution","napoleon","republiques","guerres","france1945"]}
  ]
};
