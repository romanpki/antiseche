// Histoire 4e (programme cycle 4, 2015 modifié 2020)
// Thème 1 : Le XVIIIe siècle. Expansions, Lumières et révolutions
// Thème 2 : L'Europe et le monde au XIXe siècle
// Thème 3 : Société, culture et politique dans la France du XIXe siècle
COURS["histoire-4e"] = {
  label: "Histoire 4e",
  shortLabel: "Histoire",
  icon: "🏛️",
  level: "4e",
  color: "histoire",
  cardClass: "histoire",
  themeClass: "histoire-theme",
  badgeClass: "badge-cm2-h",
  desc: "XVIIIe siècle, Révolution et Empire, industrialisation, colonisation, France du XIXe siècle",
  themes: [
    {id: "negoce", title: "Bourgeoisies marchandes et négoce international au XVIIIe siècle", content: `
      <h4>Un commerce devenu mondial</h4>
      <p>Au XVIIIe siècle, l'Europe domine les échanges mondiaux. Les grandes puissances maritimes (<strong>Royaume-Uni</strong>, <strong>France</strong>, <strong>Provinces-Unies</strong> (Pays-Bas), Espagne, Portugal) possèdent des <strong>colonies</strong> en Amérique, des comptoirs en Afrique et en Asie. Le <strong>négoce</strong> désigne le commerce de gros, à longue distance, pratiqué par les <strong>négociants</strong>.</p>
      <ul>
        <li>Depuis l'Asie arrivent les épices, le thé, la soie, les cotonnades indiennes (les « indiennes ») et la porcelaine de Chine.</li>
        <li>Depuis l'Amérique arrivent les produits coloniaux : <strong>sucre</strong>, café, cacao, tabac, coton, indigo.</li>
        <li>Les Européens vendent des produits manufacturés, des armes, de l'alcool, des tissus.</li>
      </ul>
      <p>Les échanges sont organisés par de grandes <strong>compagnies de commerce</strong> qui ont un <strong>monopole</strong> accordé par le roi : la Compagnie anglaise des Indes orientales, la Compagnie néerlandaise des Indes orientales (VOC), la Compagnie française des Indes (installée à <strong>Lorient</strong>).</p>
      <h4>Les ports atlantiques en plein essor</h4>
      <p>En France, les ports de la façade atlantique s'enrichissent : <strong>Bordeaux</strong> (premier port français, grâce au commerce avec les Antilles), <strong>Nantes</strong> (premier port négrier français), La Rochelle, Le Havre, Saint-Malo. En Angleterre, <strong>Londres</strong>, <strong>Liverpool</strong> et Bristol. Les villes portuaires s'embellissent : quais, hôtels particuliers des négociants (place de la Bourse à Bordeaux, île Feydeau à Nantes), entrepôts, raffineries de sucre.</p>
      <h4>La bourgeoisie marchande</h4>
      <p>La <strong>bourgeoisie</strong> est le groupe social des habitants des villes qui vivent de leur travail et de leurs biens sans être nobles : négociants, armateurs (propriétaires de navires), banquiers, manufacturiers. Au XVIIIe siècle, la <strong>bourgeoisie marchande</strong> s'enrichit énormément grâce au grand commerce. Elle investit dans les navires, les plantations, la terre, achète parfois des charges qui anoblissent.</p>
      <p>Mais dans la société d'ordres (clergé, noblesse, tiers état), les bourgeois restent dans le <strong>tiers état</strong> : ils sont riches et instruits mais n'ont pas les privilèges de la noblesse. Cette frustration explique en partie leur intérêt pour les idées des <strong>Lumières</strong> et leur rôle dans la Révolution de 1789.</p>
      <h4>Une rivalité entre puissances</h4>
      <p>Le commerce provoque des guerres entre puissances coloniales, surtout entre la France et le Royaume-Uni. Lors de la <strong>guerre de Sept Ans (1756-1763)</strong>, la France perd la plus grande partie de ses possessions en Amérique du Nord (le Canada, la <strong>Nouvelle-France</strong>) et en Inde au <strong>traité de Paris de 1763</strong>. Elle garde ses îles à sucre des Antilles (Saint-Domingue, Martinique, Guadeloupe), jugées plus rentables. Le Royaume-Uni devient la première puissance maritime et commerciale.</p>
      <h4>À retenir pour le contrôle</h4>
      <ul>
        <li>Savoir définir : négoce, négociant, bourgeoisie, compagnie de commerce, monopole, colonie, produits coloniaux.</li>
        <li>Savoir localiser les grands ports atlantiques et les grandes routes commerciales.</li>
        <li>Piège : la bourgeoisie n'est pas un ordre, elle fait partie du tiers état.</li>
        <li>Piège : Bordeaux est le premier port de commerce, Nantes le premier port négrier.</li>
      </ul>
    `},
    {id: "traites", title: "Traites négrières et esclavage au XVIIIe siècle", content: `
      <h4>Les traites négrières</h4>
      <p>Une <strong>traite négrière</strong> est le commerce d'êtres humains africains réduits en esclavage. Il en existe plusieurs : la <strong>traite atlantique</strong> (vers l'Amérique, organisée par les Européens), mais aussi la <strong>traite orientale</strong> (vers l'Afrique du Nord, le Moyen-Orient et l'océan Indien) et la <strong>traite intra-africaine</strong>. La traite atlantique, du XVIe au XIXe siècle, a déporté environ <strong>12 à 13 millions</strong> d'Africains ; elle atteint son maximum au XVIIIe siècle.</p>
      <h4>Le commerce triangulaire</h4>
      <p>Le <strong>commerce triangulaire</strong> relie trois continents :</p>
      <ul>
        <li><strong>1. Europe vers Afrique</strong> : un navire négrier part d'un port (Nantes, Liverpool…) chargé de tissus, armes, alcool, objets en métal, cauris.</li>
        <li><strong>2. Afrique vers Amérique</strong> : sur les côtes africaines (golfe de Guinée), ces marchandises sont échangées contre des captifs fournis par des marchands et des souverains africains. Les captifs traversent l'Atlantique : c'est le « <strong>passage du milieu</strong> », qui dure environ deux mois. Entassés à fond de cale, enchaînés, beaucoup meurent (environ 10 à 15 %).</li>
        <li><strong>3. Amérique vers Europe</strong> : aux Antilles ou au Brésil, les esclaves sont vendus aux planteurs ; le navire revient chargé de sucre, café, coton, tabac.</li>
      </ul>
      <h4>L'esclavage dans les plantations</h4>
      <p>Un <strong>esclave</strong> est une personne privée de liberté, considérée comme un bien qui appartient à un maître, qui peut la vendre. Dans les colonies, les esclaves travaillent dans les <strong>plantations</strong> (« habitations ») de canne à sucre, de café ou de coton, sous la surveillance de commandeurs, souvent plus de 15 heures par jour. L'espérance de vie y est très faible.</p>
      <p>En France, le <strong>Code noir</strong> (1685, sous Louis XIV) fixe les règles de l'esclavage dans les colonies : l'esclave y est défini comme un « bien meuble ». Il autorise des châtiments très durs (fouet, mutilation, mort en cas de fuite répétée).</p>
      <p>La colonie la plus riche du monde est <strong>Saint-Domingue</strong> (aujourd'hui Haïti), qui produit une grande partie du sucre et du café consommés en Europe et compte environ 500 000 esclaves vers 1789.</p>
      <h4>Les résistances des esclaves</h4>
      <ul>
        <li>Résistances quotidiennes : travail ralenti, sabotage, conservation des cultures africaines.</li>
        <li><strong>Marronnage</strong> : fuite des esclaves (les « marrons ») qui se réfugient dans les montagnes ou les forêts.</li>
        <li><strong>Révoltes</strong> : la plus importante est celle de Saint-Domingue en <strong>août 1791</strong>, menée ensuite par <strong>Toussaint Louverture</strong>. Elle conduit à l'indépendance d'<strong>Haïti en 1804</strong>, première république noire.</li>
      </ul>
      <h4>Vers les abolitions</h4>
      <p>Des philosophes des Lumières (Montesquieu, Condorcet) et la <strong>Société des amis des Noirs</strong> (fondée en 1788) critiquent l'esclavage. La Convention abolit l'esclavage le <strong>4 février 1794</strong>, mais <strong>Napoléon Bonaparte le rétablit en 1802</strong>. L'abolition définitive en France date du <strong>27 avril 1848</strong> (décret porté par <strong>Victor Schœlcher</strong>). Le Royaume-Uni abolit la traite en 1807 et l'esclavage en 1833. Depuis la <strong>loi Taubira de 2001</strong>, la France reconnaît la traite et l'esclavage comme des <strong>crimes contre l'humanité</strong>.</p>
      <h4>À retenir pour le contrôle</h4>
      <ul>
        <li>Savoir décrire et dessiner le schéma du commerce triangulaire (trois étapes, marchandises).</li>
        <li>Dates clés : 1685 (Code noir), 1791 (révolte de Saint-Domingue), 1794 (1re abolition), 1802 (rétablissement), 1804 (Haïti), 1848 (abolition définitive).</li>
        <li>Piège : ne pas confondre la traite (le commerce) et l'esclavage (la condition de la personne).</li>
      </ul>
    `},
    {id: "lumieres", title: "L'Europe des Lumières", content: `
      <h4>Qui sont les Lumières ?</h4>
      <p>Les <strong>Lumières</strong> sont un mouvement intellectuel européen du XVIIIe siècle. Ses penseurs, les <strong>philosophes</strong>, veulent « éclairer » les hommes par la <strong>raison</strong>, combattre l'ignorance, la superstition et l'injustice. Ils croient au <strong>progrès</strong> et au bonheur.</p>
      <h4>Les grands philosophes et leurs idées</h4>
      <ul>
        <li><strong>Montesquieu</strong>, <em>De l'esprit des lois</em> (1748) : il propose la <strong>séparation des pouvoirs</strong> (législatif, exécutif, judiciaire) pour éviter le despotisme ; il admire la monarchie parlementaire anglaise.</li>
        <li><strong>Voltaire</strong> : il défend la <strong>tolérance religieuse</strong> et la liberté d'expression ; il combat le fanatisme (affaire Calas, 1762 : il fait réhabiliter un protestant injustement exécuté). Il écrit le <em>Traité sur la tolérance</em> (1763) et <em>Candide</em>.</li>
        <li><strong>Rousseau</strong>, <em>Du contrat social</em> (1762) : le pouvoir appartient au peuple, c'est la <strong>souveraineté populaire</strong> ; les hommes naissent libres et égaux.</li>
        <li><strong>Diderot et d'Alembert</strong> dirigent l'<strong>Encyclopédie</strong> (1751-1772), qui rassemble les connaissances de l'époque (sciences, techniques, métiers) et diffuse les idées nouvelles. Elle est censurée à plusieurs reprises.</li>
      </ul>
      <p>Les Lumières critiquent l'<strong>absolutisme</strong> (pouvoir sans limite du roi), les <strong>privilèges</strong> de la noblesse et du clergé, l'intolérance de l'Église, l'arbitraire de la justice (lettres de cachet, torture), et l'esclavage. Ils défendent la <strong>liberté</strong>, l'<strong>égalité</strong> en droits, la tolérance.</p>
      <h4>La circulation des idées</h4>
      <p>Les idées circulent dans toute l'Europe malgré la <strong>censure</strong> : livres imprimés parfois à l'étranger (Pays-Bas, Suisse), journaux, correspondances entre savants, <strong>salons</strong> (réunions chez des femmes cultivées comme Madame Geoffrin), <strong>cafés</strong> (le Procope à Paris), académies, loges maçonniques. Le français est la langue des élites européennes. Les sciences progressent aussi (Buffon en histoire naturelle, Lavoisier en chimie).</p>
      <h4>Le despotisme éclairé</h4>
      <p>Certains souverains s'intéressent aux idées des philosophes : on parle de <strong>despotisme éclairé</strong>. Ils modernisent leur État, encouragent les arts et l'éducation, mais <strong>gardent un pouvoir absolu</strong>.</p>
      <ul>
        <li><strong>Frédéric II</strong>, roi de Prusse, accueille Voltaire à sa cour.</li>
        <li><strong>Catherine II</strong>, impératrice de Russie, correspond avec Voltaire et invite Diderot.</li>
        <li>Joseph II d'Autriche accorde la tolérance religieuse (1781).</li>
      </ul>
      <h4>La contestation de l'absolutisme</h4>
      <p>En France, sous Louis XV et Louis XVI, la monarchie absolue est de plus en plus critiquée. En Amérique, les <strong>treize colonies anglaises</strong> se révoltent contre le roi d'Angleterre : la <strong>Déclaration d'indépendance des États-Unis</strong> (<strong>4 juillet 1776</strong>, rédigée par Thomas Jefferson) s'inspire des Lumières (droits naturels : vie, liberté, recherche du bonheur). Avec l'aide de la France (La Fayette), les insurgés gagnent la guerre ; la <strong>Constitution américaine de 1787</strong> applique la séparation des pouvoirs. Cette révolution montre aux Européens que les idées des Lumières peuvent s'appliquer.</p>
      <h4>À retenir pour le contrôle</h4>
      <ul>
        <li>Associer chaque philosophe à son idée principale (Montesquieu : séparation des pouvoirs ; Voltaire : tolérance ; Rousseau : souveraineté du peuple ; Diderot : Encyclopédie).</li>
        <li>Piège : le despotisme éclairé n'est pas une démocratie, le souverain garde tous les pouvoirs.</li>
        <li>Savoir expliquer comment les idées circulent malgré la censure.</li>
      </ul>
    `},
    {id: "revolution", title: "La Révolution française (1789-1799)", content: `
      <h4>Les causes de la Révolution</h4>
      <ul>
        <li><strong>Crise financière</strong> : le royaume est endetté (guerres, dont la guerre d'indépendance américaine).</li>
        <li><strong>Crise sociale</strong> : le tiers état (plus de 95 % de la population) paie les impôts alors que la noblesse et le clergé ont des privilèges ; mauvaises récoltes et pain cher en 1788-1789.</li>
        <li><strong>Crise politique</strong> : les idées des Lumières remettent en cause la monarchie absolue de droit divin.</li>
      </ul>
      <p>Louis XVI convoque les <strong>États généraux</strong> le <strong>5 mai 1789</strong> à Versailles. Les Français rédigent des <strong>cahiers de doléances</strong>.</p>
      <h4>1789 : la fin de l'Ancien Régime</h4>
      <ul>
        <li><strong>17 juin</strong> : les députés du tiers état se proclament <strong>Assemblée nationale</strong> ; le <strong>20 juin</strong>, <strong>serment du Jeu de paume</strong> : ils jurent de donner une Constitution à la France.</li>
        <li><strong>14 juillet 1789</strong> : prise de la <strong>Bastille</strong> par le peuple de Paris.</li>
        <li>Nuit du <strong>4 août 1789</strong> : <strong>abolition des privilèges</strong>.</li>
        <li><strong>26 août 1789</strong> : <strong>Déclaration des droits de l'homme et du citoyen</strong> (DDHC). Article 1 : « Les hommes naissent et demeurent libres et égaux en droits. » Elle affirme la souveraineté de la nation, la liberté, l'égalité devant la loi et l'impôt, la propriété.</li>
      </ul>
      <h4>La monarchie constitutionnelle (1791-1792)</h4>
      <p>La <strong>Constitution de 1791</strong>, adoptée en septembre, établit une monarchie constitutionnelle : le roi garde le pouvoir exécutif, une Assemblée vote les lois (séparation des pouvoirs). Seuls les hommes payant un impôt votent (suffrage censitaire). Mais Louis XVI a déjà perdu la confiance d'une partie du peuple : en juin 1791, il a tenté de fuir (<strong>fuite à Varennes</strong>). La France entre en guerre contre l'Autriche en avril 1792.</p>
      <h4>La Première République</h4>
      <ul>
        <li><strong>10 août 1792</strong> : prise des Tuileries, le roi est suspendu.</li>
        <li><strong>21-22 septembre 1792</strong> : la <strong>Convention</strong>, élue au suffrage universel masculin, abolit la monarchie et proclame la <strong>République</strong>.</li>
        <li><strong>21 janvier 1793</strong> : <strong>exécution de Louis XVI</strong>.</li>
        <li><strong>1793-1794</strong> : face aux guerres extérieures et intérieures (Vendée), les Montagnards de <strong>Robespierre</strong> instaurent la <strong>Terreur</strong> : suspension des libertés, Comité de salut public, tribunal révolutionnaire, milliers d'exécutions. Robespierre est guillotiné en <strong>juillet 1794</strong>.</li>
        <li><strong>1795-1799</strong> : le <strong>Directoire</strong>, régime instable.</li>
      </ul>
      <h4>Une société révolutionnée</h4>
      <p>La Révolution transforme durablement la France : fin de la société d'ordres, égalité devant la loi, <strong>départements</strong> (1790), état civil confié aux mairies et mariage civil, divorce autorisé (1792), système métrique, abolition de l'esclavage (1794). La <strong>citoyenneté</strong> naît : participation au vote, à la vie politique (clubs, journaux), sentiment national (« Vive la nation ! », bataille de <strong>Valmy</strong>, 20 septembre 1792). Mais les femmes restent exclues des droits politiques malgré <strong>Olympe de Gouges</strong> (Déclaration des droits de la femme et de la citoyenne, 1791), guillotinée en 1793.</p>
      <h4>À retenir pour le contrôle</h4>
      <ul>
        <li>Frise : 1789 (États généraux, Bastille, 4 août, DDHC), 1791 (Constitution), 1792 (République), 1793 (mort du roi), 1793-1794 (Terreur), 1799 (coup d'État de Bonaparte).</li>
        <li>Piège : la République n'est pas proclamée en 1789 mais en 1792.</li>
        <li>Savoir expliquer en quoi la Révolution fait passer du sujet au citoyen.</li>
      </ul>
    `},
    {id: "empire", title: "Napoléon et l'Empire : la Révolution en Europe", content: `
      <h4>Bonaparte prend le pouvoir</h4>
      <p><strong>Napoléon Bonaparte</strong>, général devenu célèbre par ses victoires en Italie, prend le pouvoir par le <strong>coup d'État du 18 brumaire</strong> (<strong>9 novembre 1799</strong>). Il dirige le <strong>Consulat</strong> comme Premier consul, puis Consul à vie (1802). Le <strong>2 décembre 1804</strong>, il se fait sacrer <strong>empereur des Français</strong> à Notre-Dame de Paris, en présence du pape : c'est le <strong>Premier Empire</strong>.</p>
      <h4>Conserver et consolider des acquis de la Révolution</h4>
      <p>Napoléon veut réconcilier les Français et stabiliser le pays. Il crée des institutions qui durent encore :</p>
      <ul>
        <li>Les <strong>préfets</strong> (1800) dans chaque département, nommés par le pouvoir central.</li>
        <li>La <strong>Banque de France</strong> (1800) et le <strong>franc germinal</strong> (1803).</li>
        <li>Le <strong>Concordat</strong> (1801) avec le pape : le catholicisme est reconnu comme religion de la majorité des Français, l'État paie les prêtres.</li>
        <li>Le <strong>Code civil</strong> (<strong>1804</strong>) : il garantit l'égalité devant la loi, la propriété, la liberté de conscience, la fin des privilèges. Mais il place la femme mariée sous l'autorité de son mari.</li>
        <li>Les <strong>lycées</strong> (1802) pour former les élites, la <strong>Légion d'honneur</strong> (1802) pour récompenser le mérite.</li>
      </ul>
      <h4>Un pouvoir autoritaire</h4>
      <p>Mais Napoléon gouverne de façon <strong>autoritaire</strong> : <strong>censure</strong> de la presse, police surveillant les opposants, plébiscites contrôlés, assemblées sans vrai pouvoir. Il <strong>rétablit l'esclavage en 1802</strong> dans les colonies. Il crée une noblesse d'Empire. La liberté politique recule par rapport à la Révolution.</p>
      <h4>L'Europe napoléonienne</h4>
      <p>Napoléon mène des guerres contre les monarchies européennes coalisées. Victoires célèbres : <strong>Austerlitz</strong> (2 décembre 1805), Iéna (1806), Wagram (1809). Défaite navale de <strong>Trafalgar</strong> (1805) face aux Britanniques. Vers 1811, l'Empire domine la plus grande partie de l'Europe : départements annexés, États vassaux confiés à des membres de sa famille, alliés forcés.</p>
      <p>Dans les pays conquis, Napoléon diffuse certains principes révolutionnaires : <strong>Code civil</strong>, abolition des privilèges et du servage, égalité devant la loi. Mais les occupations, les réquisitions et la conscription provoquent des résistances et l'éveil du <strong>sentiment national</strong> (en Espagne dès 1808, en Allemagne).</p>
      <h4>La chute</h4>
      <p>La <strong>campagne de Russie (1812)</strong> est un désastre (retraite pendant l'hiver, la Grande Armée est détruite). Battu à Leipzig (1813), Napoléon abdique en 1814 et est exilé sur l'île d'Elbe. Il revient pour les <strong>Cent-Jours</strong> mais est définitivement vaincu à <strong>Waterloo</strong> (<strong>18 juin 1815</strong>), puis exilé à Sainte-Hélène où il meurt en 1821. Le <strong>congrès de Vienne</strong> (1815) redessine l'Europe et restaure les monarchies ; en France, c'est le retour des Bourbons (<strong>Restauration</strong>, Louis XVIII).</p>
      <h4>À retenir pour le contrôle</h4>
      <ul>
        <li>Dates : 1799 (18 brumaire), 1801 (Concordat), 1804 (Code civil, sacre), 1805 (Austerlitz), 1812 (Russie), 1815 (Waterloo).</li>
        <li>Savoir faire le bilan : ce que Napoléon conserve de la Révolution (égalité civile, fin des privilèges) et ce qu'il supprime (libertés politiques, abolition de l'esclavage).</li>
      </ul>
    `},
    {id: "industrie", title: "L'Europe de la « révolution industrielle »", content: `
      <h4>Qu'est-ce que l'industrialisation ?</h4>
      <p>L'<strong>industrialisation</strong> est le passage d'une économie surtout agricole et artisanale à une économie dominée par l'<strong>industrie</strong>, qui produit en grande quantité grâce aux machines. On parle de « révolution industrielle » car les changements sont profonds, mais ils se font progressivement, sur tout le XIXe siècle. Elle commence au <strong>Royaume-Uni</strong> à la fin du XVIIIe siècle, puis gagne la Belgique, la France, l'Allemagne, et les États-Unis.</p>
      <h4>Les innovations techniques</h4>
      <ul>
        <li><strong>Première industrialisation</strong> (à partir de la fin du XVIIIe siècle) : la <strong>machine à vapeur</strong> perfectionnée par <strong>James Watt</strong> (1769), alimentée au <strong>charbon</strong>. Elle actionne les métiers à tisser (industrie <strong>textile</strong>), la <strong>sidérurgie</strong> (fer, fonte, acier), et surtout le <strong>chemin de fer</strong> (première ligne voyageurs en Angleterre en 1830, Stephenson) et les bateaux à vapeur.</li>
        <li><strong>Seconde industrialisation</strong> (fin XIXe siècle) : nouvelles énergies (<strong>électricité</strong>, <strong>pétrole</strong>), moteur à explosion, automobile, chimie, téléphone.</li>
      </ul>
      <h4>Un nouveau système économique : le capitalisme</h4>
      <p>Pour construire usines et chemins de fer, il faut beaucoup de <strong>capitaux</strong> (argent investi). Le <strong>capitalisme</strong> est un système économique fondé sur la propriété privée des moyens de production et la recherche du profit. Les banques se développent, les <strong>sociétés anonymes</strong> vendent des actions en <strong>Bourse</strong>. De grandes entreprises et des dynasties de patrons apparaissent (en France, les <strong>Schneider</strong> au Creusot, en Allemagne Krupp). Le travail se fait désormais en <strong>usine</strong>, avec une division du travail.</p>
      <h4>Des sociétés transformées</h4>
      <ul>
        <li><strong>Exode rural</strong> : des paysans quittent les campagnes pour les villes industrielles. L'<strong>urbanisation</strong> progresse : villes-champignons, quartiers ouvriers insalubres.</li>
        <li>La <strong>bourgeoisie</strong> (patrons, banquiers, ingénieurs) s'enrichit et domine la société ; elle habite les beaux quartiers.</li>
        <li>Une nouvelle classe sociale naît : le <strong>monde ouvrier</strong> (le prolétariat). Conditions très dures : journées de 12 à 15 heures, salaires faibles, accidents, aucune protection sociale, <strong>travail des enfants</strong>, logements surpeuplés. Le paternalisme de certains patrons (logements, écoles, cités ouvrières) sert aussi à contrôler les ouvriers.</li>
      </ul>
      <h4>Le mouvement ouvrier et les idées nouvelles</h4>
      <p>Les ouvriers s'organisent pour défendre leurs droits : <strong>grèves</strong>, sociétés d'entraide, puis <strong>syndicats</strong> (autorisés en France en <strong>1884</strong>, loi Waldeck-Rousseau ; la CGT est fondée en 1895). Le droit de grève est reconnu en France en <strong>1864</strong>. Le <strong>socialisme</strong> propose une société plus égalitaire ; <strong>Karl Marx</strong> (<em>Manifeste du parti communiste</em>, 1848) appelle à la lutte des classes. Des lois limitent peu à peu le travail des enfants (en France, 1841 : interdit avant 8 ans ; 1874, 1892). Le <strong>1er mai</strong> devient une journée de revendication (journée de 8 heures).</p>
      <h4>À retenir pour le contrôle</h4>
      <ul>
        <li>Définitions : industrialisation, capitalisme, exode rural, bourgeoisie, ouvrier, syndicat, grève, socialisme.</li>
        <li>Savoir décrire les conditions de vie ouvrières à partir d'un document (texte d'enquête, gravure, photographie).</li>
        <li>Piège : l'industrialisation commence au Royaume-Uni, pas en France.</li>
      </ul>
    `},
    {id: "colonies", title: "Conquêtes et sociétés coloniales", content: `
      <h4>Une nouvelle expansion coloniale</h4>
      <p>Au XIXe siècle, les puissances européennes se partagent une grande partie du monde, surtout l'<strong>Afrique</strong> et l'<strong>Asie</strong>. Vers 1914, les deux principaux empires sont l'<strong>Empire britannique</strong> (le plus vaste : Inde, Égypte, Afrique australe, Canada, Australie…) et l'<strong>Empire français</strong> (Afrique du Nord et de l'Ouest, Madagascar, Indochine). La <strong>conférence de Berlin</strong> (<strong>1884-1885</strong>) fixe les règles du partage de l'Afrique entre Européens, sans aucun Africain.</p>
      <h4>Pourquoi coloniser ?</h4>
      <ul>
        <li><strong>Raisons économiques</strong> : trouver des matières premières et des débouchés pour l'industrie.</li>
        <li><strong>Raisons politiques et stratégiques</strong> : puissance et prestige, rivalité entre États, escales pour la flotte. Pour la France, c'est aussi une revanche après la défaite contre l'Allemagne (1870-1871).</li>
        <li><strong>Raisons idéologiques</strong> : les Européens se croient supérieurs ; ils prétendent avoir une « <strong>mission civilisatrice</strong> ». <strong>Jules Ferry</strong> déclare en 1885 que les « races supérieures » ont un devoir envers les « races inférieures ». <strong>Georges Clemenceau</strong> lui répond en dénonçant cette idée. Les missionnaires veulent diffuser le christianisme.</li>
        <li>L'exploration (Livingstone, Brazza) fait connaître l'intérieur des continents.</li>
      </ul>
      <h4>La conquête de l'Algérie, un exemple</h4>
      <p>La France commence la conquête de l'<strong>Algérie en 1830</strong> (prise d'Alger). L'émir <strong>Abd el-Kader</strong> résiste jusqu'en 1847. La conquête est très violente (razzias, « enfumades »). L'Algérie devient une <strong>colonie de peuplement</strong> : de nombreux Européens s'y installent (les colons). Elle est divisée en départements français, mais les Algériens musulmans n'ont pas les mêmes droits que les Français : le <strong>code de l'indigénat</strong> (1881) leur impose des sanctions spéciales.</p>
      <h4>Les sociétés coloniales</h4>
      <p>Une <strong>colonie</strong> est un territoire dominé et administré par une puissance étrangère, la métropole. La <strong>société coloniale</strong> est inégalitaire :</p>
      <ul>
        <li>Les <strong>colons</strong> européens dominent : ils ont la citoyenneté, les meilleures terres, les postes de pouvoir.</li>
        <li>Les <strong>colonisés</strong> (appelés « indigènes ») sont des sujets sans droits politiques ; ils subissent le <strong>travail forcé</strong>, l'impôt, l'expropriation des terres. L'accès à l'école est très limité.</li>
        <li>L'<strong>économie coloniale</strong> est tournée vers la métropole : cultures d'exportation (arachide, café, cacao, coton), mines, ports et chemins de fer pour exporter.</li>
      </ul>
      <p>La colonisation apporte quelques équipements (routes, hôpitaux, vaccination), mais d'abord au service des colonisateurs. Les colonisés résistent : révoltes (Samory Touré en Afrique de l'Ouest), puis premières revendications politiques au XXe siècle. En métropole, la propagande valorise l'empire (expositions coloniales, « zoos humains », manuels scolaires).</p>
      <h4>À retenir pour le contrôle</h4>
      <ul>
        <li>Définitions : colonie, colonisation, métropole, colon, colonisé, indigénat, empire colonial.</li>
        <li>Dates : 1830 (début de la conquête de l'Algérie), 1884-1885 (conférence de Berlin).</li>
        <li>Savoir localiser les empires britannique et français sur une carte vers 1914.</li>
        <li>Piège : la « mission civilisatrice » est une justification des colonisateurs, pas une réalité à reprendre sans recul.</li>
      </ul>
    `},
    {id: "voter", title: "Une difficile conquête : voter de 1815 à 1870", content: `
      <h4>Des régimes qui se succèdent</h4>
      <p>Entre 1815 et 1870, la France connaît plusieurs régimes politiques. La question centrale est : <strong>qui a le droit de voter ?</strong></p>
      <table>
        <tr><th>Régime</th><th>Dates</th><th>Vote</th></tr>
        <tr><td>Restauration (Louis XVIII, Charles X)</td><td>1815-1830</td><td>Suffrage censitaire très restreint (environ 100 000 électeurs)</td></tr>
        <tr><td>Monarchie de Juillet (Louis-Philippe)</td><td>1830-1848</td><td>Suffrage censitaire élargi (environ 250 000 électeurs)</td></tr>
        <tr><td>Deuxième République</td><td>1848-1852</td><td>Suffrage universel masculin (environ 9 millions d'électeurs)</td></tr>
        <tr><td>Second Empire (Napoléon III)</td><td>1852-1870</td><td>Suffrage universel masculin encadré, plébiscites</td></tr>
      </table>
      <h4>Le suffrage censitaire (1815-1848)</h4>
      <p>Sous les monarchies constitutionnelles, seuls les hommes qui paient un impôt élevé (le <strong>cens</strong>) peuvent voter : c'est le <strong>suffrage censitaire</strong>. Les dirigeants pensent que seuls les riches et instruits sont capables de bien voter. En 1830, les « <strong>Trois Glorieuses</strong> » (27-29 juillet) renversent Charles X, qui voulait limiter les libertés. Sous Louis-Philippe, le ministre <strong>Guizot</strong> refuse d'élargir le vote et aurait répondu « Enrichissez-vous ».</p>
      <h4>1848 : le suffrage universel masculin</h4>
      <p>La <strong>révolution de février 1848</strong> renverse Louis-Philippe. La <strong>Deuxième République</strong> est proclamée. Le gouvernement provisoire (avec le poète <strong>Lamartine</strong>) prend de grandes décisions :</p>
      <ul>
        <li><strong>suffrage universel masculin</strong> (5 mars 1848) : tous les hommes de plus de 21 ans peuvent voter ;</li>
        <li><strong>abolition de l'esclavage</strong> (27 avril 1848, Victor Schœlcher) ;</li>
        <li>liberté de la presse et de réunion, abolition de la peine de mort pour raisons politiques.</li>
      </ul>
      <p>Les premières élections au suffrage universel ont lieu en <strong>avril 1848</strong>. Mais les <strong>femmes restent exclues</strong> du vote. En décembre 1848, <strong>Louis-Napoléon Bonaparte</strong>, neveu de Napoléon, est élu <strong>premier président de la République</strong> au suffrage universel masculin.</p>
      <h4>Le Second Empire (1852-1870)</h4>
      <p>Ne pouvant pas se représenter, Louis-Napoléon Bonaparte fait un <strong>coup d'État le 2 décembre 1851</strong>. Un an plus tard, il devient l'empereur <strong>Napoléon III</strong>. Il garde le suffrage universel masculin mais le contrôle : <strong>candidats officiels</strong> soutenus par les préfets, découpage des circonscriptions, presse surveillée. Il utilise les <strong>plébiscites</strong> (vote où le peuple répond oui ou non à une question posée par le chef). Les opposants républicains sont emprisonnés ou exilés, comme <strong>Victor Hugo</strong>. L'Empire se libéralise un peu après 1860. Il s'effondre après la défaite de <strong>Sedan</strong> contre la Prusse (<strong>2 septembre 1870</strong>) ; la République est proclamée le <strong>4 septembre 1870</strong>.</p>
      <h4>Apprendre à voter</h4>
      <p>Voter s'apprend : au début, beaucoup d'électeurs ruraux suivent l'avis du notable, du maire ou du curé ; le vote se fait souvent en public, l'isoloir n'existe pas encore (il arrive en 1913). La politisation progresse grâce à l'école, aux journaux, aux élections répétées.</p>
      <h4>À retenir pour le contrôle</h4>
      <ul>
        <li>Différence entre suffrage censitaire, suffrage universel masculin et suffrage universel (avec les femmes, seulement en 1944).</li>
        <li>Dates : 1830, février 1848, décembre 1848, 2 décembre 1851, 1852, 4 septembre 1870.</li>
        <li>Piège : en 1848, le suffrage est « universel » mais seulement pour les hommes.</li>
      </ul>
    `},
    {id: "republique3", title: "La Troisième République", content: `
      <h4>Une République fragile à ses débuts</h4>
      <p>La République est proclamée le <strong>4 septembre 1870</strong> par Léon Gambetta, après la défaite de Napoléon III. La guerre contre la Prusse est perdue : la France doit céder l'<strong>Alsace et une partie de la Lorraine</strong> à l'Allemagne (1871). À Paris, la <strong>Commune</strong> (mars-mai 1871) est un soulèvement populaire écrasé par le gouvernement de Versailles lors de la « Semaine sanglante » (des milliers de morts).</p>
      <p>L'Assemblée élue en 1871 est en majorité monarchiste. Mais les monarchistes sont divisés. En <strong>1875</strong>, les <strong>lois constitutionnelles</strong> organisent le régime : un Parlement (Chambre des députés élue au suffrage universel masculin et Sénat) qui vote les lois et élit le président de la République. Les républicains deviennent majoritaires à la fin des années 1870 (élection de Jules Grévy en 1879).</p>
      <h4>Enraciner la République</h4>
      <p>Les républicains installent des <strong>symboles</strong> toujours actuels : la <strong>Marseillaise</strong> hymne national (1879), le <strong>14 juillet</strong> fête nationale (1880), la devise « Liberté, Égalité, Fraternité » sur les bâtiments publics, la figure de <strong>Marianne</strong> dans les mairies, le drapeau tricolore.</p>
      <p>Ils votent de grandes <strong>lois sur les libertés</strong> :</p>
      <ul>
        <li><strong>1881</strong> : liberté de la presse et liberté de réunion ;</li>
        <li><strong>1884</strong> : liberté syndicale ; élection des maires par les conseils municipaux ;</li>
        <li><strong>1901</strong> : liberté d'association.</li>
      </ul>
      <h4>L'école de Jules Ferry</h4>
      <p>Les <strong>lois Ferry</strong> de <strong>1881-1882</strong> rendent l'école primaire <strong>gratuite</strong> (1881), <strong>obligatoire</strong> de 6 à 13 ans et <strong>laïque</strong> (1882) pour les filles et les garçons. Les instituteurs (les « hussards noirs de la République ») enseignent la lecture, le calcul, l'histoire de France, la morale civique, et le patriotisme. L'école doit former des citoyens et diffuser les valeurs républicaines dans les campagnes.</p>
      <h4>La laïcité</h4>
      <p>La <strong>laïcité</strong> sépare l'État et les religions. La <strong>loi du 9 décembre 1905</strong> de <strong>séparation des Églises et de l'État</strong> affirme : « La République assure la liberté de conscience » et « ne reconnaît, ne salarie ni ne subventionne aucun culte ». Elle met fin au Concordat de 1801. Elle est d'abord mal acceptée par l'Église catholique.</p>
      <h4>Des crises surmontées</h4>
      <ul>
        <li><strong>La crise boulangiste</strong> (1886-1889) : le général Boulanger, populaire, menace de prendre le pouvoir.</li>
        <li><strong>L'affaire Dreyfus</strong> (1894-1906) : le capitaine <strong>Alfred Dreyfus</strong>, officier juif, est accusé à tort de trahison et condamné au bagne. L'<strong>antisémitisme</strong> joue un grand rôle. L'écrivain <strong>Émile Zola</strong> prend sa défense dans l'article « <strong>J'accuse… !</strong> » (1898). La France se divise entre dreyfusards et antidreyfusards. Dreyfus est réhabilité en <strong>1906</strong>. L'affaire renforce la défense des droits de l'homme (création de la Ligue des droits de l'homme, 1898).</li>
      </ul>
      <h4>À retenir pour le contrôle</h4>
      <ul>
        <li>Dates : 1870, 1875, 1879-1880 (symboles), 1881-1882 (lois Ferry), 1894-1906 (affaire Dreyfus), 1905 (laïcité).</li>
        <li>Savoir expliquer comment la République s'enracine : symboles, libertés, école, laïcité.</li>
        <li>Piège : sous la IIIe République, les femmes ne votent toujours pas.</li>
      </ul>
    `},
    {id: "femmes", title: "Conditions féminines dans une société en mutation", content: `
      <h4>Des femmes sans droits politiques et soumises au mari</h4>
      <p>Au XIXe siècle, la société considère que la place des femmes est au foyer : s'occuper de la maison et des enfants. Le <strong>Code civil de 1804</strong> fait de la femme mariée une <strong>mineure juridique</strong> : elle doit <strong>obéissance à son mari</strong>, ne peut pas travailler, ouvrir un compte ou gérer ses biens sans son autorisation. Le <strong>divorce</strong>, autorisé en 1792, est supprimé en 1816, puis rétabli en <strong>1884</strong> (loi Naquet). Les femmes ne votent pas et ne peuvent pas être élues.</p>
      <h4>Des conditions différentes selon les milieux</h4>
      <ul>
        <li><strong>Les femmes de la bourgeoisie</strong> ne travaillent pas en général : elles dirigent les domestiques, reçoivent, font des œuvres de charité. Leur éducation les prépare au mariage.</li>
        <li><strong>Les paysannes</strong> travaillent aux champs et à la ferme en plus des tâches ménagères.</li>
        <li><strong>Les ouvrières</strong> travaillent dans les usines, surtout le textile, avec des salaires environ deux fois plus faibles que ceux des hommes. Beaucoup de jeunes femmes sont <strong>domestiques</strong> en ville.</li>
      </ul>
      <h4>Des progrès lents</h4>
      <ul>
        <li><strong>L'instruction</strong> : la loi Falloux (1850) puis la loi Duruy (1867) imposent des écoles de filles dans les communes ; la <strong>loi Camille Sée (1880)</strong> crée l'enseignement secondaire public pour les filles ; les lois Ferry (1881-1882) concernent filles et garçons. Quelques femmes accèdent à l'université : <strong>Julie-Victoire Daubié</strong>, première bachelière (1861) ; Madeleine Brès, première femme docteure en médecine (1875).</li>
        <li><strong>Le travail</strong> : de nouveaux métiers féminins apparaissent à la fin du siècle (institutrices, employées de bureau, de poste, des grands magasins, infirmières, téléphonistes). La loi de <strong>1907</strong> permet aux femmes mariées de disposer librement de leur salaire.</li>
        <li><strong>Des femmes célèbres</strong> : <strong>Marie Curie</strong>, prix Nobel de physique (1903) et de chimie (1911) ; l'écrivaine George Sand.</li>
      </ul>
      <h4>Les combats féministes</h4>
      <p>Des femmes militent pour l'égalité des droits :</p>
      <ul>
        <li>En 1849, <strong>Jeanne Deroin</strong> tente de se présenter aux élections législatives, alors que c'est interdit aux femmes.</li>
        <li><strong>Louise Michel</strong>, institutrice, participe à la Commune de Paris (1871) et défend l'égalité.</li>
        <li><strong>Hubertine Auclert</strong> réclame le droit de vote des femmes, refuse de payer ses impôts (« pas de taxation sans représentation »), fonde le journal <em>La Citoyenne</em> (1881).</li>
        <li>Au Royaume-Uni, les <strong>suffragettes</strong> mènent des actions spectaculaires au début du XXe siècle.</li>
      </ul>
      <p>Ces combats aboutissent lentement : en France, les femmes n'obtiennent le <strong>droit de vote qu'en 1944</strong> (premier vote en 1945), bien après la Nouvelle-Zélande (1893) ou le Royaume-Uni (1918-1928).</p>
      <h4>À retenir pour le contrôle</h4>
      <ul>
        <li>Savoir expliquer que les conditions féminines varient selon le milieu social.</li>
        <li>Savoir citer au moins deux femmes qui ont lutté pour leurs droits et ce qu'elles réclamaient.</li>
        <li>Piège : le titre parle de « conditions » au pluriel car il n'y a pas une seule condition féminine.</li>
      </ul>
    `},
    {id: "reperes", title: "Repères chronologiques de 4e et méthodes", content: `
      <h4>Les repères à connaître par cœur</h4>
      <table>
        <tr><th>Date</th><th>Événement</th></tr>
        <tr><td>1685</td><td>Code noir</td></tr>
        <tr><td>1751-1772</td><td>Publication de l'Encyclopédie (Diderot et d'Alembert)</td></tr>
        <tr><td>1756-1763</td><td>Guerre de Sept Ans, perte de la Nouvelle-France (traité de Paris, 1763)</td></tr>
        <tr><td>4 juillet 1776</td><td>Déclaration d'indépendance des États-Unis</td></tr>
        <tr><td>1789</td><td>Début de la Révolution française : 14 juillet (Bastille), 4 août (abolition des privilèges), 26 août (DDHC)</td></tr>
        <tr><td>1791</td><td>Révolte des esclaves à Saint-Domingue ; Constitution de 1791</td></tr>
        <tr><td>21-22 septembre 1792</td><td>Proclamation de la République</td></tr>
        <tr><td>21 janvier 1793</td><td>Exécution de Louis XVI</td></tr>
        <tr><td>1793-1794</td><td>La Terreur</td></tr>
        <tr><td>1794</td><td>Première abolition de l'esclavage</td></tr>
        <tr><td>1799</td><td>Coup d'État de Bonaparte (18 brumaire)</td></tr>
        <tr><td>1802</td><td>Rétablissement de l'esclavage</td></tr>
        <tr><td>1804</td><td>Code civil ; sacre de Napoléon Ier ; indépendance d'Haïti</td></tr>
        <tr><td>1815</td><td>Waterloo ; congrès de Vienne</td></tr>
        <tr><td>1830</td><td>Révolution des Trois Glorieuses ; début de la conquête de l'Algérie</td></tr>
        <tr><td>1848</td><td>Deuxième République, suffrage universel masculin, abolition définitive de l'esclavage</td></tr>
        <tr><td>1852-1870</td><td>Second Empire (Napoléon III)</td></tr>
        <tr><td>4 septembre 1870</td><td>Proclamation de la Troisième République</td></tr>
        <tr><td>1871</td><td>Commune de Paris</td></tr>
        <tr><td>1881-1882</td><td>Lois Ferry sur l'école</td></tr>
        <tr><td>1884-1885</td><td>Conférence de Berlin</td></tr>
        <tr><td>1894-1906</td><td>Affaire Dreyfus</td></tr>
        <tr><td>1905</td><td>Loi de séparation des Églises et de l'État</td></tr>
      </table>
      <h4>Les grands personnages</h4>
      <ul>
        <li><strong>XVIIIe siècle</strong> : Montesquieu, Voltaire, Rousseau, Diderot, Frédéric II, Catherine II, Louis XVI, Toussaint Louverture.</li>
        <li><strong>Révolution et Empire</strong> : Robespierre, Olympe de Gouges, La Fayette, Napoléon Bonaparte.</li>
        <li><strong>XIXe siècle</strong> : James Watt, Karl Marx, Victor Schœlcher, Lamartine, Napoléon III, Victor Hugo, Gambetta, Jules Ferry, Abd el-Kader, Dreyfus, Zola, Louise Michel, Hubertine Auclert, Marie Curie.</li>
      </ul>
      <h4>Méthodes attendues en 4e</h4>
      <ul>
        <li><strong>Analyser un document</strong> : présenter (nature, auteur, date, contexte), relever les informations, les expliquer avec ses connaissances, garder un esprit critique (point de vue de l'auteur, propagande ?).</li>
        <li><strong>Construire une frise chronologique</strong> : échelle régulière, périodes (régimes) et événements datés.</li>
        <li><strong>Rédiger un développement construit</strong> : une introduction qui présente le sujet, des paragraphes organisés (avec dates, acteurs, notions), une courte conclusion. Utiliser des connecteurs (d'abord, ensuite, cependant, ainsi).</li>
        <li><strong>Raconter</strong> un événement (ex. : la prise de la Bastille) ou <strong>décrire</strong> une situation (ex. : les conditions de travail des ouvriers).</li>
      </ul>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Siècle : le XVIIIe siècle va de 1701 à 1800, le XIXe de 1801 à 1900.</li>
        <li>Ne pas confondre Napoléon Ier (Premier Empire, 1804-1815) et Napoléon III (Second Empire, 1852-1870), son neveu.</li>
        <li>Ne pas confondre les Républiques : Ire (1792), IIe (1848), IIIe (1870).</li>
      </ul>
    `}
  ],
  periods: [
    {"id":"p1","label":"Chapitre 1 : négoce, traites et esclavage","dates":"Sep–Oct","themeIds":["negoce","traites"]},
    {"id":"p2","label":"Chapitre 2 : l'Europe des Lumières","dates":"Oct–Nov","themeIds":["lumieres"]},
    {"id":"p3","label":"Chapitre 3 : Révolution et Empire","dates":"Nov–Déc","themeIds":["revolution","empire"]},
    {"id":"p4","label":"Chapitre 4 : la révolution industrielle","dates":"Jan","themeIds":["industrie"]},
    {"id":"p5","label":"Chapitre 5 : conquêtes et sociétés coloniales","dates":"Fév","themeIds":["colonies"]},
    {"id":"p6","label":"Chapitre 6 : voter de 1815 à 1870","dates":"Mars","themeIds":["voter"]},
    {"id":"p7","label":"Chapitre 7 : la IIIe République","dates":"Avr","themeIds":["republique3"]},
    {"id":"p8","label":"Chapitre 8 : conditions féminines","dates":"Mai–Juin","themeIds":["femmes","reperes"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["negoce","traites","lumieres","revolution","empire","industrie","colonies","voter","republique3","femmes","reperes"]}
  ]
};
