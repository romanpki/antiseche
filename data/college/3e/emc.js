// EMC 3e (nouveau programme publié en juin 2024, applicable en 3e à la rentrée 2026) : brevet 2027
// Thème de l'année : « Faire vivre la démocratie »
COURS["emc-3e"] = {
  label: "EMC 3e",
  shortLabel: "EMC",
  icon: "⚖️",
  level: "3e",
  color: "emc",
  cardClass: "emc",
  themeClass: "emc-theme",
  badgeClass: "badge-cm2-e",
  desc: "Faire vivre la démocratie : règles, opinion, engagement",
  themes: [
    {id: "constitution", title: "La Constitution, norme fondamentale de la démocratie", content: `
      <h4>Le programme de 3e : « Faire vivre la démocratie »</h4>
      <p>En 3e, l'EMC étudie la démocratie en trois parties : les <strong>règles</strong> du jeu démocratique (Constitution, institutions, Europe), puis ses <strong>acteurs</strong> : l'<strong>opinion</strong> et l'<strong>engagement collectif</strong>. La démocratie est présentée comme un idéal à faire vivre, auquel chaque citoyen peut participer.</p>
      <h4>Qu'est-ce qu'une Constitution ?</h4>
      <p>La <strong>Constitution</strong> est le texte juridique le plus important d'un État : c'est la <strong>norme fondamentale</strong>. Elle organise les pouvoirs publics et garantit les droits et libertés. La Constitution actuelle de la France est celle de la <strong>Ve République</strong>, adoptée par <strong>référendum le 28 septembre 1958</strong> et promulguée le <strong>4 octobre 1958</strong>.</p>
      <ul>
        <li><strong>Article 1er</strong> : « La France est une République indivisible, laïque, démocratique et sociale. » Elle assure l'égalité devant la loi de tous les citoyens sans distinction d'origine, de race ou de religion.</li>
        <li><strong>Article 2</strong> : la devise « Liberté, Égalité, Fraternité », l'hymne (<em>La Marseillaise</em>), le drapeau tricolore, la langue (le français) et le principe : « gouvernement du peuple, par le peuple et pour le peuple ».</li>
        <li><strong>Article 3</strong> : la <strong>souveraineté nationale</strong> appartient au peuple, qui l'exerce par ses représentants et par le référendum. Le suffrage est universel, égal et secret.</li>
      </ul>
      <h4>Le bloc de constitutionnalité</h4>
      <p>Le <strong>Préambule</strong> de la Constitution renvoie à d'autres textes qui ont la même valeur :</p>
      <ul>
        <li>la <strong>Déclaration des droits de l'homme et du citoyen de 1789</strong> (libertés, égalité, propriété ; son article 16 dit qu'une société sans séparation des pouvoirs n'a pas de Constitution) ;</li>
        <li>le <strong>Préambule de la Constitution de 1946</strong> (droits sociaux : droit de grève, droit syndical, égalité femmes-hommes, droit à la santé) ;</li>
        <li>la <strong>Charte de l'environnement de 2004</strong> (droit de vivre dans un environnement équilibré, principe de précaution).</li>
      </ul>
      <h4>La hiérarchie des normes</h4>
      <p>Les règles de droit sont classées : une norme doit respecter celles qui sont au-dessus d'elle. En haut, la <strong>Constitution</strong> ; puis les <strong>traités internationaux</strong> et le droit européen ; puis les <strong>lois</strong> votées par le Parlement ; puis les <strong>règlements</strong> (décrets, arrêtés) pris par le gouvernement ou les autorités locales.</p>
      <h4>Le Conseil constitutionnel, gardien de la Constitution</h4>
      <ul>
        <li>Il compte <strong>9 membres</strong> nommés pour 9 ans (3 par le président de la République, 3 par le président de l'Assemblée nationale, 3 par le président du Sénat).</li>
        <li>Il vérifie que les lois respectent la Constitution et peut les censurer. En <strong>1971</strong>, il décide de contrôler aussi le respect des droits et libertés (décision sur la liberté d'association). Depuis <strong>1974</strong>, 60 députés ou 60 sénateurs peuvent le saisir.</li>
        <li>Depuis la réforme de <strong>2008</strong> (appliquée en 2010), tout justiciable peut, lors d'un procès, poser une <strong>QPC</strong> (<strong>question prioritaire de constitutionnalité</strong>) : il conteste une loi déjà en vigueur qui porterait atteinte à ses droits. Si le Conseil lui donne raison, la loi est abrogée.</li>
      </ul>
      <h4>L'État de droit</h4>
      <p>Dans un <strong>État de droit</strong>, tout le monde, y compris l'État et les gouvernants, doit respecter le droit, et des juges indépendants peuvent le vérifier. C'est le contraire d'un pouvoir arbitraire.</p>
      <p><strong>Piège fréquent :</strong> le Conseil constitutionnel ne juge pas les personnes ; il juge la conformité des lois à la Constitution.</p>
    `},
    {id: "pouvoirs", title: "La séparation des pouvoirs et le parcours d'une loi", content: `
      <h4>Le principe de séparation des pouvoirs</h4>
      <p>Théorisée par <strong>Montesquieu</strong> (<em>De l'esprit des lois</em>, 1748), la <strong>séparation des pouvoirs</strong> confie les trois pouvoirs à des institutions différentes, pour éviter qu'une seule personne ait tous les pouvoirs et protéger les libertés.</p>
      <table>
        <tr><th>Pouvoir</th><th>Rôle</th><th>Qui l'exerce ?</th></tr>
        <tr><td><strong>Législatif</strong></td><td>Voter les lois, le budget, contrôler le gouvernement</td><td>Le <strong>Parlement</strong> : Assemblée nationale (577 députés élus pour 5 ans au suffrage universel direct) et Sénat (348 sénateurs élus pour 6 ans au suffrage indirect)</td></tr>
        <tr><td><strong>Exécutif</strong></td><td>Appliquer les lois, diriger le pays</td><td>Le <strong>président de la République</strong> (élu pour 5 ans au suffrage universel direct) et le <strong>gouvernement</strong> (Premier ministre et ministres)</td></tr>
        <tr><td><strong>Judiciaire</strong></td><td>Faire respecter les lois, juger</td><td>Les <strong>juges</strong> et tribunaux, indépendants</td></tr>
      </table>
      <h4>Le rôle du président de la République</h4>
      <p>Il veille au respect de la Constitution, nomme le Premier ministre, promulgue les lois, est chef des armées, peut dissoudre l'Assemblée nationale (article 12), soumettre un projet de loi au référendum (article 11) et disposer de pouvoirs exceptionnels en cas de crise grave (article 16).</p>
      <h4>Le Parlement contrôle le gouvernement</h4>
      <ul>
        <li>Questions au gouvernement (séances publiques chaque semaine).</li>
        <li><strong>Commissions d'enquête</strong> parlementaires, qui auditionnent des responsables.</li>
        <li><strong>Motion de censure</strong> : l'Assemblée nationale peut renverser le gouvernement à la majorité absolue de ses membres (article 49). L'<strong>article 49 alinéa 3</strong> permet au gouvernement de faire adopter un texte sans vote, sauf si une motion de censure est votée.</li>
      </ul>
      <h4>Le parcours d'une loi</h4>
      <ul>
        <li><strong>1. L'initiative</strong> : un <strong>projet de loi</strong> vient du gouvernement ; une <strong>proposition de loi</strong> vient d'un parlementaire.</li>
        <li><strong>2. L'examen</strong> en commission, puis en séance publique dans chaque assemblée ; les parlementaires peuvent déposer des <strong>amendements</strong> (modifications).</li>
        <li><strong>3. La navette parlementaire</strong> : le texte passe de l'Assemblée au Sénat jusqu'à ce que les deux votent le même texte. En cas de désaccord, une commission mixte paritaire cherche un compromis ; l'Assemblée nationale peut avoir le dernier mot.</li>
        <li><strong>4. Le contrôle</strong> éventuel du Conseil constitutionnel.</li>
        <li><strong>5. La promulgation</strong> par le président de la République et la publication au <strong>Journal officiel</strong>. La loi entre alors en vigueur.</li>
      </ul>
      <h4>L'indépendance de la justice</h4>
      <p>Les juges ne reçoivent pas d'ordre du gouvernement pour juger. Les magistrats du siège sont inamovibles. Le Conseil supérieur de la magistrature participe à leur nomination et à leur discipline. La QPC montre qu'un juge peut protéger les droits d'un citoyen face à la loi elle-même.</p>
      <p><strong>Au brevet :</strong> savoir identifier qui fait quoi dans une situation concrète (qui vote une loi ? qui l'applique ? qui juge ?).</p>
    `},
    {id: "laicite", title: "Les évolutions de la Constitution et la laïcité de l'État", content: `
      <h4>Comment réviser la Constitution ?</h4>
      <p>L'<strong>article 89</strong> prévoit la procédure : un projet de révision (venu du président sur proposition du Premier ministre) ou une proposition (venue des parlementaires) est voté dans les mêmes termes par l'Assemblée et le Sénat, puis adopté soit par <strong>référendum</strong>, soit par le <strong>Congrès</strong> (les deux assemblées réunies à Versailles) à la majorité des <strong>3/5</strong>. La Constitution de 1958 a été révisée plus de vingt fois.</p>
      <h4>Les grandes évolutions depuis 1958</h4>
      <ul>
        <li><strong>1962</strong> : élection du <strong>président au suffrage universel direct</strong> (référendum, article 11).</li>
        <li><strong>1971 et 1974</strong> : le Conseil constitutionnel protège les libertés et peut être saisi par 60 députés ou sénateurs.</li>
        <li><strong>1999</strong> : la loi favorise l'égal accès des femmes et des hommes aux mandats électoraux : c'est la <strong>parité</strong> (lois de 2000 ensuite).</li>
        <li><strong>2000</strong> : le <strong>quinquennat</strong> (mandat présidentiel de 5 ans au lieu de 7), adopté par référendum.</li>
        <li><strong>2003</strong> : la République a une « organisation <strong>décentralisée</strong> » (plus de pouvoirs aux collectivités territoriales).</li>
        <li><strong>2005</strong> : intégration de la <strong>Charte de l'environnement</strong> (adoptée en 2004).</li>
        <li><strong>2008</strong> : grande réforme : limitation à <strong>deux mandats présidentiels consécutifs</strong>, création de la <strong>QPC</strong> et du <strong>Défenseur des droits</strong>, renforcement du Parlement, encadrement de l'article 49.3.</li>
        <li><strong>2024</strong> : le <strong>8 mars 2024</strong>, la Constitution inscrit « la liberté garantie à la femme » de recourir à l'<strong>IVG</strong> (article 34). C'est le prolongement de la <strong>loi Veil de 1975</strong>.</li>
      </ul>
      <h4>La laïcité de l'État</h4>
      <p>La <strong>laïcité</strong> est un principe de la République (article 1er de la Constitution). Elle repose sur la <strong>loi du 9 décembre 1905</strong> de séparation des Églises et de l'État :</p>
      <ul>
        <li>la République <strong>assure la liberté de conscience</strong> et garantit le libre exercice des cultes (dans les limites de l'ordre public) ;</li>
        <li>elle <strong>ne reconnaît, ne salarie ni ne subventionne aucun culte</strong> ;</li>
        <li>l'État est <strong>neutre</strong> : les agents publics ne montrent pas leurs convictions religieuses dans leur travail ; tous les citoyens sont égaux quelle que soit leur religion, ou s'ils n'en ont pas.</li>
      </ul>
      <p>L'<strong>autorité politique</strong> est indépendante des autorités religieuses : aucun texte constitutionnel ne fonde le pouvoir sur une religion ; la souveraineté vient du peuple (article 3). Les religions peuvent participer au débat public (donner leur avis sur une loi), mais dans les limites de la loi. À l'école, la <strong>loi de 2004</strong> interdit aux élèves de porter des signes religieux ostensibles.</p>
      <p><strong>Piège fréquent :</strong> la laïcité n'est pas l'interdiction des religions. Elle protège la liberté de croire ou de ne pas croire et impose la neutralité à l'État, pas aux citoyens dans la rue.</p>
    `},
    {id: "europe", title: "La démocratie française dans l'Europe", content: `
      <h4>Deux organisations à ne pas confondre</h4>
      <table>
        <tr><th></th><th>Conseil de l'Europe</th><th>Union européenne</th></tr>
        <tr><td>Création</td><td>1949</td><td>CEE en 1957, UE en 1992</td></tr>
        <tr><td>Membres</td><td>46 États (dont la Turquie, l'Ukraine, le Royaume-Uni)</td><td>27 États</td></tr>
        <tr><td>But</td><td>Défendre les droits de l'homme, la démocratie et l'État de droit</td><td>Union économique et politique, avec des lois communes</td></tr>
        <tr><td>Textes et juridictions</td><td><strong>Convention européenne des droits de l'homme</strong> (1950) ; <strong>Cour européenne des droits de l'homme</strong> à Strasbourg</td><td>Traités (Maastricht, Lisbonne) ; <strong>Charte des droits fondamentaux</strong> (2000) ; Cour de justice de l'UE à Luxembourg</td></tr>
      </table>
      <p>Un citoyen français qui estime que ses droits n'ont pas été respectés peut, après avoir épuisé les recours en France, saisir la Cour européenne des droits de l'homme. La France a été plusieurs fois condamnée (conditions de détention dans les prisons, par exemple).</p>
      <h4>Les institutions de l'Union européenne</h4>
      <ul>
        <li><strong>La Commission européenne</strong> (Bruxelles) : un commissaire par État (27) ; elle <strong>propose</strong> les lois et veille à l'application des traités. Elle défend l'intérêt de l'Union.</li>
        <li><strong>Le Parlement européen</strong> (Strasbourg) : 720 députés élus en 2024 pour 5 ans au suffrage universel direct par les citoyens européens (81 pour la France). Il <strong>vote les lois</strong> et le budget avec le Conseil.</li>
        <li><strong>Le Conseil de l'Union européenne</strong> (Bruxelles) : réunit les <strong>ministres</strong> des États selon le sujet ; il <strong>vote les lois</strong> avec le Parlement.</li>
        <li><strong>Le Conseil européen</strong> : réunit les <strong>chefs d'État ou de gouvernement</strong> ; il fixe les grandes orientations.</li>
        <li><strong>La Cour de justice de l'UE</strong> (Luxembourg) fait respecter le droit européen ; la <strong>Banque centrale européenne</strong> (Francfort) gère l'euro.</li>
      </ul>
      <p>Les lois européennes sont des <strong>règlements</strong> (applicables directement) ou des <strong>directives</strong> (objectif à atteindre, que chaque État transpose dans sa loi). Exemple : une directive de 2000 harmonise les règles sur le chocolat.</p>
      <h4>Souveraineté nationale et supranationalité</h4>
      <p>Les États membres ont accepté de <strong>partager une partie de leur souveraineté</strong> : dans certains domaines (commerce, concurrence, monnaie pour la zone euro), les décisions sont <strong>supranationales</strong> (prises au-dessus des États) et le droit européen s'impose au droit national. Dans d'autres (défense, éducation, impôts, politique étrangère), les États décident eux-mêmes ou à l'unanimité : c'est la logique <strong>intergouvernementale</strong>.</p>
      <h4>La citoyenneté européenne</h4>
      <p>Créée par le traité de <strong>Maastricht (1992)</strong>, elle s'ajoute à la citoyenneté nationale. Droits : circuler et s'installer librement dans l'UE ; <strong>voter et être élu aux élections municipales et européennes</strong> dans le pays où l'on réside ; protection consulaire de n'importe quel État de l'UE à l'étranger ; pétition au Parlement européen ; <strong>initiative citoyenne européenne</strong> (1 million de signatures dans au moins 7 pays pour demander une loi à la Commission).</p>
      <p><strong>Piège fréquent :</strong> la Cour européenne des droits de l'homme (Strasbourg) dépend du Conseil de l'Europe, pas de l'UE.</p>
    `},
    {id: "opinion", title: "L'opinion publique, les médias et les sondages", content: `
      <h4>L'opinion publique</h4>
      <p>L'<strong>opinion publique</strong> est l'ensemble des avis partagés par une partie importante de la population sur une question. En démocratie, elle joue un rôle essentiel : les gouvernants doivent en tenir compte, car ils sont élus et peuvent être sanctionnés aux élections. Elle s'exprime par le vote, les manifestations, les pétitions, les <strong>médias</strong>, les <strong>réseaux sociaux</strong>.</p>
      <h4>La démocratie délibérative</h4>
      <p>Dans une <strong>démocratie délibérative</strong>, les décisions sont précédées d'un <strong>débat argumenté</strong> entre citoyens. Exemples : débats publics avant un grand aménagement, conventions citoyennes de citoyens tirés au sort (Convention citoyenne pour le climat en 2019-2020, sur la fin de vie en 2022-2023), consultations en ligne, conseils de quartier. Délibérer suppose d'écouter, d'argumenter et d'accepter le compromis.</p>
      <h4>Le rôle des médias</h4>
      <ul>
        <li>La <strong>liberté de la presse</strong> est garantie (DDHC article 11, loi de 1881). Les journalistes informent, enquêtent et contrôlent les pouvoirs : on dit que la presse est un « <strong>contre-pouvoir</strong> ».</li>
        <li>Ils doivent respecter une <strong>déontologie</strong> : vérifier les faits, citer leurs sources, distinguer information et opinion. Ils protègent le <strong>secret des sources</strong>.</li>
        <li>L'<strong>Arcom</strong> régule l'audiovisuel et le numérique (pluralisme, protection des mineurs).</li>
        <li>Le <strong>pluralisme</strong> (diversité des médias et des opinions) est indispensable à la démocratie.</li>
      </ul>
      <h4>Les sondages d'opinion</h4>
      <p>Un <strong>sondage</strong> interroge un <strong>échantillon</strong> de personnes (souvent environ 1 000) pour connaître l'opinion de toute une population.</p>
      <ul>
        <li>L'échantillon doit être <strong>représentatif</strong> : on utilise la méthode des <strong>quotas</strong> (même proportion d'hommes, de femmes, d'âges, de professions, de régions que dans la population).</li>
        <li>Il existe toujours une <strong>marge d'erreur</strong> (environ 3 points pour 1 000 personnes) : un sondage donne une <strong>tendance</strong>, pas une certitude. Une avance de 2 points n'est donc pas significative.</li>
        <li>Pour lire un sondage : qui l'a commandé ? quel institut ? quelle date ? combien de personnes ? quelle question exacte ? La formulation de la question peut influencer les réponses.</li>
        <li>La <strong>loi du 19 juillet 1977</strong> encadre les sondages électoraux ; une <strong>Commission des sondages</strong> les contrôle. Il est interdit d'en publier la <strong>veille et le jour du scrutin</strong>.</li>
      </ul>
      <p>Les sondages informent mais peuvent aussi influencer les électeurs (vote « utile »), d'où leur encadrement.</p>
      <h4>Croyance, opinion, savoir</h4>
      <p>Une <strong>croyance</strong> relève de la conviction personnelle ; une <strong>opinion</strong> est un avis qui peut se discuter ; un <strong>savoir</strong> repose sur des faits vérifiés et des preuves. L'esprit critique consiste à les distinguer.</p>
    `},
    {id: "desinformation", title: "Information, désinformation et complotisme", content: `
      <h4>L'information, un enjeu démocratique</h4>
      <p>Pour voter et débattre, les citoyens ont besoin d'une <strong>information fiable</strong>. Avec le <strong>numérique</strong>, chacun peut publier et partager : c'est une chance (accès au savoir, liberté d'expression) mais aussi un risque (rumeurs, manipulations).</p>
      <h4>Les mots à connaître</h4>
      <ul>
        <li><strong>Désinformation</strong> : diffusion volontaire d'une information fausse ou trompeuse pour manipuler.</li>
        <li><strong>Mésinformation</strong> : partage d'une fausse information sans savoir qu'elle est fausse.</li>
        <li><strong>Infox</strong> (<em>fake news</em>) : fausse nouvelle présentée comme vraie.</li>
        <li><strong>Hypertrucage</strong> (<em>deepfake</em>) : image, vidéo ou voix fabriquée ou modifiée par l'<strong>intelligence artificielle</strong> pour faire dire ou faire faire à quelqu'un ce qu'il n'a jamais dit ou fait.</li>
        <li><strong>Bulle de filtres</strong> : les <strong>algorithmes</strong> des réseaux sociaux nous montrent surtout des contenus qui confirment nos goûts et opinions, ce qui enferme et polarise.</li>
      </ul>
      <h4>Le complotisme</h4>
      <p>Le <strong>complotisme</strong> (ou conspirationnisme) explique les événements par l'action cachée d'un petit groupe tout-puissant qui manipulerait le monde. Ses mécanismes : refus du hasard, « à qui profite le crime ? », accumulation d'arguments douteux (le « mille-feuille argumentatif »), rejet de toute preuve contraire, méfiance envers les experts et les médias. Il est souvent lié au <strong>racisme</strong> et à l'<strong>antisémitisme</strong> : de nombreuses théories du complot désignent les Juifs comme coupables imaginaires, comme le faux <em>Protocoles des Sages de Sion</em> au début du XXe siècle. Le complotisme fragilise la confiance dans la démocratie.</p>
      <h4>Les ingérences étrangères</h4>
      <p>Des États mènent des <strong>opérations de déstabilisation</strong> : faux comptes, faux sites imitant des médias, campagnes coordonnées sur les réseaux pendant les élections. En France, le service <strong>Viginum</strong> (créé en 2021) détecte ces ingérences numériques étrangères.</p>
      <h4>Ce que dit la loi</h4>
      <ul>
        <li>La <strong>loi du 22 décembre 2018</strong> relative à la lutte contre la <strong>manipulation de l'information</strong> : pendant les trois mois avant une élection nationale, un juge peut ordonner en urgence (48 heures) le retrait d'une fausse information diffusée massivement ; les plateformes doivent être transparentes sur les contenus sponsorisés ; l'Arcom peut suspendre une chaîne contrôlée par un État étranger qui diffuse de fausses informations.</li>
        <li>La diffamation, l'injure, la provocation à la haine sont punies par la loi, y compris en ligne. Au niveau européen, le règlement sur les services numériques (DSA) impose des obligations aux grandes plateformes.</li>
      </ul>
      <h4>Les bons réflexes</h4>
      <ul>
        <li>Identifier la <strong>source</strong> : qui parle ? un média reconnu ? un compte anonyme ?</li>
        <li>Vérifier la <strong>date</strong> et le contexte d'une image (recherche d'image inversée).</li>
        <li><strong>Croiser</strong> les sources ; consulter des sites de <strong>vérification</strong> (<em>fact-checking</em>).</li>
        <li>Se méfier des titres choquants et des émotions fortes ; ne pas partager avant d'avoir vérifié.</li>
      </ul>
      <p><strong>Au brevet :</strong> savoir expliquer pourquoi la désinformation menace la démocratie et proposer des moyens de s'en protéger.</p>
    `},
    {id: "alerte", title: "Les lanceurs d'alerte", content: `
      <h4>Définition</h4>
      <p>Un <strong>lanceur d'alerte</strong> est une personne qui signale ou révèle, <strong>sans contrepartie financière</strong> et <strong>de bonne foi</strong>, des informations sur un crime, un délit, une menace ou un préjudice pour l'<strong>intérêt général</strong> (santé, environnement, fraude, corruption…). Il prend souvent des <strong>risques</strong> : licenciement, procès, menaces, isolement. Son action sert à informer les citoyens et à faire changer les choses.</p>
      <h4>Des exemples</h4>
      <ul>
        <li><strong>Irène Frachon</strong>, médecin pneumologue à Brest, révèle à partir de 2007 les dangers du <strong>Mediator</strong>, un médicament responsable de graves maladies du cœur et de centaines de morts. Le médicament est retiré en <strong>2009</strong> ; le laboratoire est ensuite condamné par la justice.</li>
        <li><strong>Chelsea Manning</strong>, analyste de l'armée américaine, transmet en 2010 au site <strong>WikiLeaks</strong> des documents secrets sur les guerres d'Irak et d'Afghanistan, révélant des bavures. Condamnée à 35 ans de prison, elle voit sa peine réduite et est libérée en 2017.</li>
        <li><strong>Edward Snowden</strong> révèle en 2013 la surveillance massive des communications par l'agence américaine NSA.</li>
        <li>Des lanceurs d'alerte révèlent aussi des <strong>affaires financières</strong> (fraude fiscale, comptes cachés dans des paradis fiscaux).</li>
      </ul>
      <h4>Les mobilisations sur les réseaux sociaux</h4>
      <p>Le mouvement <strong>#MeToo</strong> (2017) montre que les réseaux sociaux permettent à de nombreuses personnes, surtout des femmes, de dénoncer les violences sexuelles et le harcèlement, et d'alerter l'opinion. Cela a fait évoluer les mentalités et les lois. Mais les réseaux peuvent aussi diffuser de fausses accusations : la <strong>présomption d'innocence</strong> reste un principe fondamental.</p>
      <h4>La protection par la loi</h4>
      <ul>
        <li>La <strong>loi Sapin II</strong> du <strong>9 décembre 2016</strong> donne une définition légale du lanceur d'alerte et le protège contre les représailles.</li>
        <li>La <strong>loi du 21 mars 2022</strong> (loi Waserman) renforce cette protection : le lanceur d'alerte peut s'adresser directement aux autorités sans passer d'abord par son employeur, les personnes qui l'aident (« facilitateurs ») sont aussi protégées, et il est soutenu par le <strong>Défenseur des droits</strong>.</li>
        <li>Une <strong>directive européenne de 2019</strong> protège aussi les lanceurs d'alerte dans toute l'UE.</li>
      </ul>
      <h4>Les limites</h4>
      <p>Le lanceur d'alerte doit agir de bonne foi et pour l'intérêt général ; certaines informations restent protégées (secret de la défense nationale, secret médical, secret des relations entre un avocat et son client). Un lanceur d'alerte n'est pas un délateur qui agit par vengeance ou intérêt personnel.</p>
      <p><strong>Au brevet :</strong> savoir montrer qu'un lanceur d'alerte est un acteur de la démocratie qui alerte l'opinion, et pourquoi la loi doit le protéger.</p>
    `},
    {id: "elections", title: "Élections et référendum", content: `
      <h4>Le droit de vote</h4>
      <ul>
        <li>Pour voter en France, il faut être <strong>français</strong>, avoir <strong>18 ans</strong>, jouir de ses droits civiques et être <strong>inscrit sur les listes électorales</strong> (inscription automatique à 18 ans pour les jeunes recensés à 16 ans). Les citoyens européens résidant en France peuvent voter aux municipales et aux européennes.</li>
        <li>Le suffrage est <strong>universel</strong> (tous les citoyens), <strong>égal</strong> (une personne, une voix), <strong>secret</strong> (isoloir) et <strong>libre</strong>.</li>
        <li>Le vote <strong>n'est pas obligatoire</strong> en France, mais c'est un <strong>devoir civique</strong> et une forme d'engagement. L'<strong>abstention</strong> (ne pas voter) est souvent forte, surtout chez les jeunes. Les <strong>votes blancs</strong> sont comptés à part depuis 2014 mais ne sont pas des suffrages exprimés.</li>
      </ul>
      <h4>Les différentes élections</h4>
      <table>
        <tr><th>Élection</th><th>Qui élit-on ?</th><th>Durée</th></tr>
        <tr><td>Présidentielle</td><td>Le président de la République (suffrage universel direct, 2 tours)</td><td>5 ans</td></tr>
        <tr><td>Législatives</td><td>Les 577 députés</td><td>5 ans</td></tr>
        <tr><td>Sénatoriales</td><td>Les sénateurs, par des grands électeurs (élus locaux) : suffrage indirect ; renouvellement par moitié tous les 3 ans</td><td>6 ans</td></tr>
        <tr><td>Municipales</td><td>Le conseil municipal, qui élit le maire</td><td>6 ans</td></tr>
        <tr><td>Départementales</td><td>Les conseillers départementaux (en binôme femme-homme)</td><td>6 ans</td></tr>
        <tr><td>Régionales</td><td>Les conseillers régionaux</td><td>6 ans</td></tr>
        <tr><td>Européennes</td><td>Les députés européens (81 pour la France en 2024)</td><td>5 ans</td></tr>
      </table>
      <h4>La campagne électorale</h4>
      <p>La campagne est un moment de <strong>débat</strong> : programmes, meetings, débats télévisés, tracts, affiches. Elle est très encadrée pour garantir l'<strong>égalité</strong> entre candidats : plafond des dépenses de campagne, interdiction des dons d'entreprises, temps de parole contrôlé par l'<strong>Arcom</strong>, panneaux d'affichage officiels, période de silence (pas de propagande ni de sondages la veille et le jour du vote). Les délibérations des conseils municipaux sont <strong>publiques</strong>.</p>
      <h4>Le référendum</h4>
      <p>Le <strong>référendum</strong> permet aux citoyens de répondre directement par oui ou par non à une question : c'est une forme de <strong>démocratie directe</strong>, alors que les élections relèvent de la <strong>démocratie représentative</strong>.</p>
      <ul>
        <li>Article 11 (projet de loi) et article 89 (révision de la Constitution).</li>
        <li>Exemples : 1958 (Constitution), 1962 (élection du président au suffrage universel), 1969 (rejeté, de Gaulle démissionne), 1992 (Maastricht, « oui »), 2000 (quinquennat), 2005 (traité constitutionnel européen, « non » à environ 55 %).</li>
        <li>Depuis 2008, le <strong>référendum d'initiative partagée</strong> (RIP) peut être lancé par 1/5 des parlementaires soutenus par 1/10 des électeurs inscrits. Le référendum n'a lieu que si le Parlement n'examine pas la proposition dans le délai prévu.</li>
        <li>Il existe aussi des référendums locaux.</li>
      </ul>
      <p><strong>Piège fréquent :</strong> en France, on n'élit pas directement le Premier ministre ni les sénateurs ni le maire.</p>
    `},
    {id: "engagement", title: "L'engagement collectif et la citoyenneté active", content: `
      <h4>La citoyenneté active</h4>
      <p>Être un <strong>citoyen actif</strong>, ce n'est pas seulement voter : c'est s'engager pour les autres et pour l'intérêt général, de façon individuelle ou <strong>collective</strong>. L'engagement repose sur la <strong>responsabilité</strong> de chacun.</p>
      <h4>Les formes traditionnelles d'engagement</h4>
      <ul>
        <li><strong>Engagement politique</strong> : adhérer à un <strong>parti politique</strong>, militer, être candidat et exercer un <strong>mandat</strong> (conseiller municipal, maire, député…). Les partis « concourent à l'expression du suffrage » (article 4 de la Constitution).</li>
        <li><strong>Engagement syndical</strong> : les <strong>syndicats</strong> défendent les intérêts des salariés (autorisés depuis la loi de <strong>1884</strong>). Le droit syndical et le <strong>droit de grève</strong> sont garantis par le Préambule de 1946.</li>
        <li><strong>Engagement associatif</strong> : la <strong>loi de 1901</strong> permet de créer librement une association. Environ un Français sur cinq est bénévole (sport, culture, solidarité, environnement).</li>
        <li><strong>Engagement humanitaire</strong> : ONG (organisations non gouvernementales) comme Médecins sans frontières, la Croix-Rouge, les Restos du cœur.</li>
        <li><strong>Démocratie scolaire</strong> : élire et être <strong>délégué de classe</strong>, siéger au <strong>CVC</strong> (conseil de la vie collégienne), au conseil d'administration ; projets solidaires ou écologiques (éco-délégués).</li>
      </ul>
      <h4>S'engager dans les institutions</h4>
      <p>Servir l'intérêt général dans l'<strong>armée</strong>, la <strong>police</strong>, la gendarmerie, la <strong>justice</strong>, l'<strong>éducation</strong>, chez les sapeurs-pompiers (souvent volontaires), la <strong>réserve</strong> militaire ou citoyenne. Pour les jeunes : le recensement à 16 ans et la <strong>Journée défense et citoyenneté</strong> (obligatoires), le <strong>service civique</strong> (volontaire, de 16 à 25 ans), les cadets de la défense.</p>
      <h4>La liberté de manifester</h4>
      <p>La <strong>manifestation</strong> permet d'exprimer collectivement une opinion et de faire <strong>pression</strong> sur les gouvernants. C'est une liberté protégée, découlant de la liberté d'expression. Elle doit être <strong>déclarée à l'avance</strong> (en mairie ou en préfecture) et peut être interdite en cas de risque grave de trouble à l'ordre public. La violence et les dégradations sont punies.</p>
      <h4>Des engagements pour de nouvelles causes</h4>
      <ul>
        <li><strong>Transition écologique</strong> : marches pour le climat, associations de protection de la nature, éco-gestes collectifs. La <strong>Charte de l'environnement</strong> (2004) donne à chacun le devoir de participer à la préservation de l'environnement.</li>
        <li><strong>Cause animale</strong> : depuis 2015, le Code civil reconnaît les animaux comme des « êtres vivants doués de sensibilité » ; une loi de 2021 renforce la lutte contre la maltraitance animale. Des associations ont contribué à ces changements.</li>
        <li><strong>Pétitions</strong> en ligne, financement participatif, bénévolat ponctuel.</li>
      </ul>
      <p><strong>Au brevet :</strong> savoir donner plusieurs formes d'engagement avec des exemples, et expliquer en quoi elles font vivre la démocratie.</p>
    `},
    {id: "synthese", title: "Synthèse : de la mobilisation à la loi, et méthode du brevet", content: `
      <h4>Suivre une loi de son origine à son application : la loi Veil</h4>
      <ul>
        <li><strong>Situation d'origine</strong> : avant 1975, l'avortement est un délit ; des femmes meurent d'avortements clandestins.</li>
        <li><strong>Mobilisation de l'opinion</strong> : le <strong>Manifeste des 343</strong> (1971) ; le <strong>procès de Bobigny</strong> (1972), où l'avocate <strong>Gisèle Halimi</strong> défend une jeune fille ayant avorté après un viol ; mobilisation des associations féministes.</li>
        <li><strong>Débat parlementaire</strong> : en novembre 1974, la ministre de la Santé <strong>Simone Veil</strong> défend le projet de loi devant une Assemblée presque entièrement masculine, sous les insultes. Le texte est voté.</li>
        <li><strong>Contrôle</strong> : le Conseil constitutionnel, saisi par des parlementaires, valide la loi.</li>
        <li><strong>Promulgation</strong> : loi du <strong>17 janvier 1975</strong> sur l'IVG, d'abord pour 5 ans, rendue définitive en 1979, puis améliorée (remboursement en 1982, délais allongés ensuite).</li>
        <li><strong>Constitutionnalisation</strong> : le <strong>4 mars 2024</strong>, le Parlement réuni en <strong>Congrès</strong> à Versailles vote à une très large majorité l'inscription dans la Constitution (article 34) de la « liberté garantie à la femme » de recourir à l'IVG ; la révision est promulguée le <strong>8 mars 2024</strong>. La France est le premier pays au monde à le faire.</li>
      </ul>
      <p>Autre exemple : la loi du <strong>17 mai 2013</strong> ouvrant le <strong>mariage aux couples de même sexe</strong> (« mariage pour tous ») : grands débats, manifestations pour et contre, validation par le Conseil constitutionnel.</p>
      <p>Ces exemples montrent toute la chaîne démocratique : <strong>opinion</strong>, <strong>engagement</strong> (associations, manifestations), <strong>institutions</strong> (gouvernement, Parlement, Conseil constitutionnel), <strong>droit</strong>.</p>
      <h4>Les notions clés de l'année</h4>
      <p>Constitution, État de droit, hiérarchie des normes, séparation des pouvoirs, souveraineté nationale, laïcité, institutions européennes, citoyenneté européenne, opinion publique, démocratie délibérative, sondage, information, désinformation, complotisme, lanceur d'alerte, élection, référendum, abstention, citoyenneté active, engagement, manifestation.</p>
      <h4>L'exercice d'EMC au brevet</h4>
      <p>Au brevet 2027, l'EMC fait partie de l'épreuve écrite d'histoire-géographie-EMC (2 heures), mais elle est notée à part. L'exercice part d'une <strong>situation pratique</strong> (un ou plusieurs documents : article de presse, extrait de loi, affiche, témoignage) et pose une <strong>problématique</strong>.</p>
      <ul>
        <li><strong>Comprendre la situation</strong> : qui ? quoi ? quel problème ? quelles valeurs ou quels droits sont en jeu ?</li>
        <li><strong>Mobiliser ses connaissances</strong> : citer les notions, les textes (Constitution, DDHC, lois) et les institutions précises.</li>
        <li><strong>Argumenter</strong> : donner son avis de façon nuancée, justifié par des arguments et des exemples, en respectant les valeurs de la République.</li>
        <li>Parfois, une <strong>production</strong> est demandée : rédiger un texte pour expliquer à quelqu'un, préparer un discours de délégué, une affiche… Respecter la consigne (destinataire, forme).</li>
      </ul>
      <p><strong>Conseil :</strong> toujours relier la situation à une notion du cours et à un texte de référence (« selon l'article 1er de la Constitution… »).</p>
    `}
  ],
  periods: [
    {"id":"p1","label":"Partie 1 : la Constitution","dates":"Sep–Oct","themeIds":["constitution","pouvoirs"]},
    {"id":"p2","label":"Partie 1 : évolutions et laïcité","dates":"Nov","themeIds":["laicite"]},
    {"id":"p3","label":"Partie 1 : la démocratie dans l'Europe","dates":"Déc","themeIds":["europe"]},
    {"id":"p4","label":"Partie 2 : l'opinion et les médias","dates":"Jan–Fév","themeIds":["opinion","desinformation"]},
    {"id":"p5","label":"Partie 2 : les lanceurs d'alerte","dates":"Mars","themeIds":["alerte"]},
    {"id":"p6","label":"Partie 3 : élections et référendum","dates":"Avr","themeIds":["elections"]},
    {"id":"p7","label":"Partie 3 : l'engagement collectif","dates":"Mai","themeIds":["engagement","synthese"]},
    {"id":"brevet","label":"Révision brevet","dates":"Tout le programme","themeIds":["constitution","pouvoirs","laicite","europe","opinion","desinformation","alerte","elections","engagement","synthese"]}
  ]
};
