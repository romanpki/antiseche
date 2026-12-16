// EMC CM2
COURS["emc"] = {
  label: "EMC CM2",
  shortLabel: "EMC",
  icon: "🤝",
  level: "CM2",
  color: "emc",
  cardClass: "emc",
  themeClass: "emc-theme",
  badgeClass: "badge-cm2-e",
  desc: "Citoyenneté · Droits · Démocratie · Institutions",
  themes: [
    {id: "citoyennete", title: "La citoyenneté française", content: `
      <h4>Qu'est-ce qu'un citoyen ?</h4>
      <p>Un <strong>citoyen</strong> est une personne reconnue comme membre à part entière d'une communauté politique (la nation). Il possède des <strong>droits</strong> (ce qu'il peut faire, recevoir, exiger) et des <strong>devoirs</strong> (ce qu'il doit faire ou ne pas faire).</p>
      <h4>Acquérir la nationalité française</h4>
      <table><tr><th>Mode d'acquisition</th><th>Conditions</th></tr>
        <tr><td>Droit du sang</td><td>Au moins un parent est de nationalité française</td></tr>
        <tr><td>Droit du sol</td><td>Né en France de parents étrangers — conditions d'âge et de résidence</td></tr>
        <tr><td>Naturalisation</td><td>5 ans de résidence légale, niveau de français B1, intégration républicaine</td></tr>
        <tr><td>Mariage</td><td>Mariage avec un(e) Français(e) — délai d'attente</td></tr>
      </table>
      <h4>Les droits du citoyen français</h4>
      <ul>
        <li><strong>Droit de vote</strong> : à partir de 18 ans pour toutes les élections.</li>
        <li><strong>Libertés fondamentales</strong> : liberté d'expression, de presse, de réunion, de religion, d'aller et venir.</li>
        <li><strong>Droits économiques et sociaux</strong> : droit à l'éducation, à la santé (sécurité sociale), au travail, au logement.</li>
        <li><strong>Accès à la justice</strong> : tout citoyen peut saisir la justice pour faire respecter ses droits.</li>
        <li><strong>Droit d'éligibilité</strong> : tout citoyen majeur peut se présenter à des élections.</li>
      </ul>
      <h4>Les devoirs du citoyen</h4>
      <ul>
        <li>Respecter les lois de la République.</li>
        <li>Voter (devoir civique, fortement encouragé car l'abstention affaiblit la démocratie).</li>
        <li>Payer ses impôts (ils financent les services publics : écoles, hôpitaux, routes…).</li>
        <li>Respecter les autres, l'espace public, l'environnement.</li>
        <li>Défendre la patrie si nécessaire (service national).</li>
      </ul>
      <h4>Les services publics financés par l'impôt</h4>
      <p>Éducation nationale (école gratuite), santé (hôpitaux publics, remboursements), sécurité (police, pompiers), justice, transports (routes, voies ferrées), culture (bibliothèques, musées nationaux).</p>
      <div class="regle">🔑 En France, la citoyenneté repose sur les valeurs de la République : <strong>Liberté</strong> (droits individuels), <strong>Égalité</strong> (même loi pour tous), <strong>Fraternité</strong> (solidarité nationale). Ces valeurs sont inscrites sur tous les bâtiments officiels.</div>`},
    {id: "democratie", title: "La démocratie et les institutions", content: `
      <h4>Qu'est-ce que la démocratie ?</h4>
      <p>Du grec <em>demos</em> (peuple) + <em>kratos</em> (pouvoir). Dans une démocratie, le pouvoir appartient au peuple, qui l'exerce en élisant des représentants. La France est une démocratie représentative.</p>
      <h4>La Ve République (depuis 1958)</h4>
      <p>La Constitution du 4 octobre 1958, rédigée sous le Général de Gaulle, est la loi fondamentale de la France. Elle organise les pouvoirs et les droits des citoyens.</p>
      <h4>La séparation des pouvoirs</h4>
      <table><tr><th>Pouvoir</th><th>Qui l'exerce</th><th>Rôle</th></tr>
        <tr><td>Exécutif</td><td>Président de la République + Premier ministre + Gouvernement</td><td>Appliquer les lois, gouverner au quotidien</td></tr>
        <tr><td>Législatif</td><td>Assemblée nationale + Sénat (Parlement)</td><td>Voter les lois et le budget</td></tr>
        <tr><td>Judiciaire</td><td>Juges et tribunaux (indépendants)</td><td>Faire respecter les lois, rendre la justice</td></tr>
      </table>
      <h4>Les principales institutions</h4>
      <table><tr><th>Institution</th><th>Représentants / élection</th><th>Rôle principal</th></tr>
        <tr><td>Président de la République</td><td>Élu au suffrage universel direct (2 tours), mandat de 5 ans</td><td>Chef de l'État, chef des armées, représente la France</td></tr>
        <tr><td>Premier ministre</td><td>Nommé par le Président (chef du parti majoritaire à l'AN)</td><td>Dirige le gouvernement, gère la politique intérieure</td></tr>
        <tr><td>Assemblée nationale</td><td>577 députés élus au suffrage universel direct, 5 ans</td><td>Vote les lois, peut renverser le gouvernement</td></tr>
        <tr><td>Sénat</td><td>348 sénateurs élus par les grands électeurs (élus locaux)</td><td>Examine et amende les lois, représente les territoires</td></tr>
        <tr><td>Conseil constitutionnel</td><td>9 membres nommés (3 par le Président, 3 par l'AN, 3 par le Sénat)</td><td>Vérifie la conformité des lois à la Constitution</td></tr>
      </table>
      <h4>Les élections en France</h4>
      <ul>
        <li><strong>Présidentielle</strong> : tous les 5 ans (scrutin à 2 tours).</li>
        <li><strong>Législatives</strong> : tous les 5 ans (élection des 577 députés à l'Assemblée nationale).</li>
        <li><strong>Sénatoriales</strong> : tous les 6 ans (sénateurs élus par les grands électeurs).</li>
        <li><strong>Municipales</strong> : tous les 6 ans (élection du maire et du conseil municipal).</li>
        <li><strong>Européennes</strong> : tous les 5 ans (élection des députés européens).</li>
      </ul>
      <h4>Le vote — comment ça marche ?</h4>
      <ul>
        <li>Droit de vote à partir de <strong>18 ans</strong>, après inscription sur les listes électorales.</li>
        <li>Vote <strong>secret</strong> : personne ne peut savoir pour qui on a voté.</li>
        <li><strong>Suffrage universel direct</strong> : chaque citoyen vote directement pour le candidat de son choix.</li>
      </ul>
      <div class="regle">🔑 La <strong>séparation des pouvoirs</strong> est fondamentale : elle empêche qu'une seule personne ou institution concentre tous les pouvoirs, ce qui conduirait à la dictature.</div>`},
    {id: "droits-enfants", title: "Les droits de l'enfant", content: `
      <h4>La Convention internationale des droits de l'enfant (CIDE)</h4>
      <ul>
        <li>Adoptée par l'ONU le <strong>20 novembre 1989</strong>, après 10 ans de négociations.</li>
        <li>Ratifiée par <strong>196 pays</strong> → le traité le plus universellement ratifié de l'histoire.</li>
        <li>La France l'a ratifiée en 1990. Elle s'applique à tout enfant de moins de 18 ans.</li>
      </ul>
      <h4>Les 4 principes fondamentaux de la CIDE</h4>
      <ul>
        <li><strong>Non-discrimination</strong> (art. 2) : tous les enfants ont les mêmes droits, sans distinction d'origine, de sexe, de religion ou de handicap.</li>
        <li><strong>Intérêt supérieur de l'enfant</strong> (art. 3) : dans toute décision qui concerne un enfant, son bien-être passe en premier.</li>
        <li><strong>Droit à la vie, à la survie et au développement</strong> (art. 6) : les États doivent assurer la survie et le développement de chaque enfant.</li>
        <li><strong>Droit de participation</strong> (art. 12) : l'enfant a le droit d'exprimer son opinion et d'être entendu.</li>
      </ul>
      <h4>Les droits reconnus par la CIDE</h4>
      <table><tr><th>Catégorie</th><th>Droits</th></tr>
        <tr><td>Survie</td><td>Alimentation, eau propre, logement, soins médicaux</td></tr>
        <tr><td>Développement</td><td>Éducation, jeu, loisirs, culture, langue maternelle</td></tr>
        <tr><td>Protection</td><td>Contre la violence, l'exploitation, les travaux forcés, la guerre</td></tr>
        <tr><td>Participation</td><td>Liberté d'expression, d'association, d'information</td></tr>
        <tr><td>Identité</td><td>Nom, nationalité, vie de famille</td></tr>
      </table>
      <h4>La réalité dans le monde</h4>
      <ul>
        <li>≈ 300 millions d'enfants dans le monde souffrent de malnutrition.</li>
        <li>≈ 160 millions d'enfants sont contraints de travailler (travail des enfants).</li>
        <li>Des millions d'enfants n'ont pas accès à l'éducation (conflits, pauvreté, discrimination).</li>
        <li>L'<strong>UNICEF</strong> (Fonds des Nations Unies pour l'Enfance) travaille à faire respecter ces droits partout dans le monde.</li>
      </ul>
      <div class="regle">🔑 Le <strong>20 novembre</strong> est la Journée internationale des droits de l'enfant. C'est l'anniversaire de l'adoption de la CIDE en 1989. En France, des activités de sensibilisation ont lieu dans toutes les écoles.</div>`},
    {id: "regles-vie", title: "Règles de vie, laïcité et solidarité", content: `
      <h4>Pourquoi des règles ?</h4>
      <p>Les règles permettent de <strong>vivre ensemble pacifiquement</strong> en protégeant les droits de chacun. Sans règles, les plus forts imposeraient leur volonté aux plus faibles. Les règles sont l'expression de notre volonté de vivre ensemble équitablement.</p>
      <h4>Les règles à différentes échelles</h4>
      <table><tr><th>Niveau</th><th>Type de règle</th><th>Exemple</th></tr>
        <tr><td>École</td><td>Règlement intérieur</td><td>Interdiction du téléphone, respect des horaires</td></tr>
        <tr><td>Commune</td><td>Arrêtés municipaux</td><td>Interdiction de faire du bruit la nuit</td></tr>
        <tr><td>Département / Région</td><td>Délibérations locales</td><td>Plan de circulation, budgets scolaires</td></tr>
        <tr><td>France</td><td>Lois votées par le Parlement</td><td>Code de la route, Code pénal</td></tr>
        <tr><td>Union européenne</td><td>Règlements et directives UE</td><td>Normes de sécurité alimentaire</td></tr>
        <tr><td>Monde</td><td>Droit international, traités</td><td>Convention des droits de l'enfant, Accords de Paris</td></tr>
      </table>
      <h4>La laïcité</h4>
      <ul>
        <li>La <strong>loi de séparation des Églises et de l'État</strong> (9 décembre 1905) : l'État ne reconnaît, ne salarie et ne subventionne aucun culte.</li>
        <li>La laïcité repose sur 3 principes : <strong>liberté de conscience</strong> (croire ou ne pas croire), <strong>neutralité</strong> de l'État et des services publics, <strong>égalité</strong> de tous devant la loi quelle que soit la religion.</li>
        <li>À l'école publique : les signes religieux ostensibles (voile, kippa, grande croix) sont interdits pour les élèves (loi 2004).</li>
        <li>La laïcité <strong>protège</strong> toutes les religions en empêchant qu'une seule s'impose aux autres et en protégeant les non-croyants.</li>
      </ul>
      <h4>La solidarité nationale</h4>
      <ul>
        <li>La solidarité, c'est s'entraider collectivement, y compris avec des personnes qu'on ne connaît pas.</li>
        <li><strong>Sécurité sociale</strong> (1945) : chaque Français contribue selon ses moyens et reçoit selon ses besoins (retraite, maladie, chômage).</li>
        <li><strong>Impôts progressifs</strong> : ceux qui gagnent plus contribuent davantage au financement des services publics.</li>
        <li><strong>Associations humanitaires</strong> : Croix-Rouge, Secours populaire, Restos du Cœur…</li>
      </ul>
      <h4>L'engagement citoyen</h4>
      <ul>
        <li>Voter est un acte citoyen fondamental.</li>
        <li>S'engager dans une association (sportive, culturelle, humanitaire).</li>
        <li>Participer à la vie de l'école (délégués, projets collectifs).</li>
        <li>Respecter l'environnement et les espaces publics.</li>
      </ul>
      <div class="regle">🔑 La laïcité n'est pas contre les religions ; elle garantit à chacun de pratiquer (ou non) sa foi en privé, sans que l'espace public ne soit dominé par une religion particulière. Elle est un pilier de la vie en commun dans une société diverse.</div>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["citoyennete"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["democratie"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["droits-enfants"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["regles-vie"]},
    {"id":"p5","label":"Période 5 — révision","dates":"Mai–Juin","themeIds":["citoyennete","democratie","droits-enfants","regles-vie"]}
  ]
};
