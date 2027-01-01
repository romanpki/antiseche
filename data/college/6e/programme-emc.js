// EMC 6e (programme d'enseignement moral et civique publié en juin 2024, applicable en 6e à la rentrée 2026)
COURS["emc-6e"] = {
  label: "EMC 6e",
  shortLabel: "EMC",
  icon: "⚖️",
  level: "6e",
  color: "emc",
  cardClass: "emc",
  themeClass: "emc-theme",
  badgeClass: "badge-cm2-e",
  desc: "Représenter les autres, laïcité, vie privée et numérique",
  themes: [
    {id: "representer", title: "Représenter les autres : élections et démocratie représentative", content: `
      <h4>Le thème de l'année</h4>
      <p>En 6e, l'EMC a pour fil conducteur : « <strong>Apprendre à vivre dans une société démocratique</strong> ». On y étudie trois grandes questions : représenter les autres et servir l'intérêt général ; la laïcité à l'École ; le droit à la vie privée.</p>
      <h4>Qu'est-ce que représenter ?</h4>
      <p><strong>Représenter</strong> quelqu'un, c'est <strong>parler et agir en son nom</strong>, parce qu'il vous a choisi. Dans une <strong>démocratie représentative</strong>, les citoyens ne décident pas tout eux-mêmes : ils <strong>élisent</strong> des représentants qui décident pour eux pendant une durée limitée (un <strong>mandat</strong>). Si les électeurs ne sont pas satisfaits, ils peuvent en choisir d'autres à l'élection suivante.</p>
      <h4>Le vote en France</h4>
      <ul>
        <li>Le vote est <strong>universel</strong> : tous les citoyens français âgés d'au moins <strong>18 ans</strong>, hommes et femmes, peuvent voter (les femmes votent depuis 1944, pour la première fois en 1945).</li>
        <li>Il est <strong>libre</strong> (personne ne peut obliger à voter pour quelqu'un), <strong>secret</strong> (on vote seul dans l'isoloir, le bulletin dans une enveloppe) et <strong>égal</strong> (une personne = une voix).</li>
        <li>Il faut être inscrit sur les <strong>listes électorales</strong> et présenter sa carte d'électeur ou une pièce d'identité. Après le vote, l'électeur signe la liste d'émargement.</li>
        <li>Voter est un <strong>droit</strong> et un <strong>devoir civique</strong>, mais ce n'est pas obligatoire en France. L'<strong>abstention</strong>, c'est ne pas aller voter.</li>
      </ul>
      <h4>Des représentants à toutes les échelles</h4>
      <table>
        <tr><th>Échelle</th><th>Représentants élus</th></tr>
        <tr><td>Commune</td><td>Conseillers municipaux et <strong>maire</strong></td></tr>
        <tr><td>Département, région</td><td>Conseillers départementaux, conseillers régionaux</td></tr>
        <tr><td>Nation</td><td><strong>Président de la République</strong> (élu pour 5 ans), <strong>députés</strong> (Assemblée nationale), sénateurs</td></tr>
        <tr><td>Union européenne</td><td>Députés européens (Parlement européen)</td></tr>
      </table>
      <h4>Au collège : le délégué de classe</h4>
      <ul>
        <li>Chaque classe élit <strong>deux délégués</strong> (et des suppléants) en début d'année, au <strong>scrutin secret</strong>, en deux tours si nécessaire. Tout élève de la classe peut être candidat.</li>
        <li>Le délégué <strong>représente la classe</strong> : il est le porte-parole des élèves auprès des professeurs et de la direction, il participe au <strong>conseil de classe</strong> à la fin de chaque trimestre ou semestre, où il présente l'avis de la classe.</li>
        <li>Il doit être à l'écoute de tous, et pas seulement de ses amis ; il transmet les informations et aide à résoudre les problèmes. Il ne parle pas en son nom personnel mais au nom du groupe.</li>
        <li>Il n'est pas un « chef » ni un surveillant : il n'a pas de pouvoir de sanction.</li>
      </ul>
      <h4>D'autres instances où les élèves sont représentés</h4>
      <ul>
        <li>Le <strong>conseil d'administration</strong> du collège, où siègent des représentants des élèves, des parents, des personnels et des élus locaux.</li>
        <li>Le <strong>CVC</strong> (conseil de la vie collégienne) : des élèves élus proposent des projets pour améliorer la vie au collège (aménagement de la cour, clubs, actions de solidarité).</li>
        <li>Les <strong>éco-délégués</strong> (un par classe au collège), chargés des projets liés à l'environnement.</li>
        <li>Le <strong>Parlement des enfants</strong> : des élèves de CM2 rédigent des propositions de loi, examinées par des députés.</li>
        <li>Certaines villes ont un conseil municipal des jeunes.</li>
      </ul>
      <h4>Être un bon représentant</h4>
      <p>Le représentant a une <strong>responsabilité</strong> : il rend des comptes à ceux qui l'ont élu, il doit être honnête, écouter les différents avis et défendre l'intérêt du groupe. Les électeurs, eux, ont la responsabilité de bien s'informer et de choisir en conscience, pas seulement par amitié.</p>
      <h4>À retenir pour le contrôle</h4>
      <ul>
        <li>Vocabulaire : représenter, démocratie représentative, élection, mandat, suffrage universel, scrutin secret, abstention, délégué, conseil de classe.</li>
        <li>Différence : démocratie <strong>directe</strong> (les citoyens votent eux-mêmes les décisions, comme dans l'Athènes antique ou lors d'un <strong>référendum</strong>) et démocratie <strong>représentative</strong> (ils élisent des représentants).</li>
      </ul>
    `},
    {id: "interet-general", title: "Servir l'intérêt général et agir pour l'environnement", content: `
      <h4>Intérêt particulier et intérêt général</h4>
      <ul>
        <li>L'<strong>intérêt particulier</strong> (ou individuel) est ce qui est bon pour une personne ou un petit groupe.</li>
        <li>L'<strong>intérêt général</strong> est ce qui est bon pour <strong>l'ensemble de la collectivité</strong> (la classe, le collège, la commune, le pays, l'humanité).</li>
        <li>Les deux peuvent être <strong>différents</strong>, voire opposés. Exemple : un habitant n'a pas envie qu'on construise une éolienne près de chez lui (intérêt particulier), mais elle produit de l'énergie propre pour tous (intérêt général). Autre exemple : un élève voudrait que la récréation dure une heure, mais l'intérêt de la classe est aussi d'avoir le temps d'apprendre.</li>
        <li>Servir l'intérêt général demande parfois d'accepter des efforts ou des règles qui ne nous arrangent pas personnellement.</li>
      </ul>
      <h4>Penser aux générations futures</h4>
      <p>L'intérêt général ne concerne pas seulement les personnes qui vivent aujourd'hui : il faut aussi penser aux <strong>générations futures</strong> (ceux qui vivront après nous). C'est l'idée du <strong>développement durable</strong> : répondre aux besoins d'aujourd'hui sans empêcher ceux de demain de répondre aux leurs. Préserver le climat, l'eau, la biodiversité, c'est servir l'intérêt général.</p>
      <h4>Les représentants au service de l'intérêt général</h4>
      <p>Les élus (maire, députés...) doivent décider dans l'intérêt de tous, et pas seulement de leurs électeurs ou de leurs amis. Ils répondent à des <strong>besoins collectifs</strong> : écoles, routes, transports, hôpitaux, sécurité, environnement. Ces services sont financés par les <strong>impôts</strong> payés par tous. Les <strong>services publics</strong> sont au service de l'intérêt général.</p>
      <h4>Les objectifs de développement durable (ODD)</h4>
      <p>En <strong>2015</strong>, les pays membres de l'<strong>ONU</strong> ont adopté <strong>17 objectifs de développement durable</strong> à atteindre d'ici <strong>2030</strong> (lutter contre la pauvreté, la faim, pour l'éducation, l'égalité filles-garçons, l'eau potable...). En 6e, on s'intéresse notamment à :</p>
      <ul>
        <li><strong>ODD 12</strong> : consommation et production responsables (réduire le gaspillage et les déchets, recycler, réparer) ;</li>
        <li><strong>ODD 13</strong> : lutte contre les changements climatiques ;</li>
        <li><strong>ODD 14</strong> : vie aquatique (protéger les océans, les mers et leurs espèces, lutter contre la pollution plastique).</li>
      </ul>
      <h4>Agir au collège : les éco-délégués</h4>
      <ul>
        <li>Depuis 2020, chaque classe de collège élit un <strong>éco-délégué</strong>.</li>
        <li>Son rôle : proposer et mener des actions pour l'environnement avec les autres élèves et adultes : lutte contre le gaspillage alimentaire à la cantine (pesée des restes), tri des déchets, économies d'énergie et d'eau, collecte de matériel, jardin ou potager, nichoirs pour la biodiversité.</li>
        <li>Il <strong>sensibilise</strong> ses camarades et relaie leurs idées.</li>
        <li>Un collège peut obtenir le <strong>label E3D</strong> (établissement en démarche de développement durable).</li>
      </ul>
      <h4>S'engager</h4>
      <p>Chacun peut servir l'intérêt général : en participant aux élections de délégués, en s'engageant dans une association, en faisant du bénévolat, en respectant les biens communs (matériel, locaux), en ayant des gestes écocitoyens. S'<strong>engager</strong>, c'est agir volontairement pour une cause collective.</p>
      <h4>À retenir pour le contrôle</h4>
      <ul>
        <li>Savoir définir intérêt particulier et intérêt général, et donner un exemple où ils s'opposent.</li>
        <li>Vocabulaire : intérêt général, générations futures, développement durable, ODD, éco-délégué, engagement, bien commun, service public.</li>
        <li>Piège : l'intérêt général n'est pas la somme des envies de chacun, ni forcément ce que veut la majorité sur le moment.</li>
      </ul>
    `},
    {id: "laicite-principe", title: "La laïcité : liberté de conscience et égalité", content: `
      <h4>Qu'est-ce que la laïcité ?</h4>
      <p>La <strong>laïcité</strong> est un <strong>principe de la République française</strong>, inscrit dans l'article 1er de la <strong>Constitution</strong> de 1958 : « La France est une République indivisible, laïque, démocratique et sociale. »</p>
      <p>Elle repose sur plusieurs idées :</p>
      <ul>
        <li>la <strong>séparation</strong> des Églises (des religions) et de l'État : l'État ne dépend d'aucune religion et les religions ne dirigent pas l'État ;</li>
        <li>la <strong>neutralité</strong> de l'État et des services publics : l'État ne favorise ni ne défavorise aucune religion ;</li>
        <li>la <strong>liberté de conscience</strong> : chacun est libre de croire ou de ne pas croire, et de changer de religion ;</li>
        <li>l'<strong>égalité</strong> de tous les citoyens devant la loi, quelles que soient leurs convictions.</li>
      </ul>
      <h4>La liberté de conscience</h4>
      <p>La <strong>liberté de conscience</strong>, c'est la liberté d'avoir ses propres convictions : être croyant (de n'importe quelle religion), <strong>athée</strong> (ne croire en aucun dieu) ou <strong>agnostique</strong> (penser qu'on ne peut pas savoir si Dieu existe). La laïcité <strong>garantit</strong> cette liberté et protège chacun contre les pressions.</p>
      <p>Attention : la laïcité n'est <strong>pas</strong> une opinion contre les religions, ni l'athéisme. C'est un <strong>principe juridique</strong> (inscrit dans le droit) qui permet à des personnes de convictions différentes de vivre ensemble.</p>
      <h4>Les grands textes</h4>
      <ul>
        <li>La <strong>Déclaration des droits de l'homme et du citoyen</strong> (DDHC) de <strong>1789</strong> : l'article 10 dit que « nul ne doit être inquiété pour ses opinions, même religieuses, pourvu que leur manifestation ne trouble pas l'ordre public établi par la loi ». L'article 4 dit que la liberté consiste à pouvoir faire tout ce qui ne nuit pas à autrui.</li>
        <li>La <strong>loi du 9 décembre 1905</strong> de séparation des Églises et de l'État :
          <ul>
            <li>article 1er : la République <strong>assure la liberté de conscience</strong> et <strong>garantit le libre exercice des cultes</strong> (dans le respect de l'ordre public) ;</li>
            <li>article 2 : la République <strong>ne reconnaît, ne salarie ni ne subventionne aucun culte</strong> (elle ne paie pas les prêtres, pasteurs, rabbins, imams...).</li>
          </ul>
        </li>
        <li>La <strong>Constitution de 1958</strong>, article 1er : la République assure l'égalité de tous les citoyens « sans distinction d'origine, de race ou de religion » et « respecte toutes les croyances ».</li>
      </ul>
      <h4>La laïcité au quotidien</h4>
      <ul>
        <li>Dans l'espace public (la rue), chacun peut exprimer sa religion (porter un signe religieux, participer à une procession), dans le respect de la loi et de l'ordre public.</li>
        <li>Les <strong>agents des services publics</strong> (fonctionnaires, enseignants, policiers, employés de mairie) doivent être <strong>neutres</strong> : ils ne montrent pas leur religion pendant leur travail et traitent tout le monde de la même façon.</li>
        <li>Les <strong>usagers</strong> des services publics (les personnes qui viennent à la mairie, à l'hôpital...) restent libres, sauf règles particulières comme à l'école.</li>
        <li>Aucune conviction religieuse ne permet de désobéir à la loi commune.</li>
      </ul>
      <h4>Une date à retenir</h4>
      <p>Le <strong>9 décembre</strong> est la <strong>journée de la laïcité</strong>, en souvenir de la loi du 9 décembre 1905.</p>
      <h4>À retenir pour le contrôle</h4>
      <ul>
        <li>Savoir définir la laïcité et citer ses deux grands principes de la loi de 1905 (liberté de conscience, séparation).</li>
        <li>Vocabulaire : laïcité, liberté de conscience, neutralité, culte, athée, agnostique, séparation, Constitution.</li>
        <li>Piège : la laïcité n'interdit pas les religions ; elle protège la liberté de croire et de ne pas croire.</li>
      </ul>
    `},
    {id: "laicite-ecole", title: "La laïcité à l'École : comprendre les règles", content: `
      <h4>Pourquoi des règles ?</h4>
      <p>Les <strong>règles</strong> (règlement intérieur du collège, lois) ne sont pas là pour embêter : elles ont une <strong>finalité</strong>. Elles protègent chacun, permettent de vivre ensemble et d'apprendre dans de bonnes conditions. La laïcité à l'École en est un bon exemple.</p>
      <h4>Une École laïque</h4>
      <ul>
        <li>Depuis les <strong>lois Ferry</strong> (1881-1882), l'école publique est <strong>gratuite</strong>, <strong>obligatoire</strong> (aujourd'hui de 3 à 16 ans) et <strong>laïque</strong>. L'enseignement religieux n'est plus donné dans les écoles publiques.</li>
        <li>L'École accueille <strong>tous les élèves</strong>, quelles que soient leurs origines et leurs croyances, et leur donne le même enseignement.</li>
        <li>Les <strong>enseignants et personnels</strong> sont <strong>neutres</strong> : ils ne montrent pas leurs convictions religieuses ou politiques.</li>
        <li>On peut étudier les <strong>faits religieux</strong> en classe (comme en histoire en 6e : religions grecque, romaine, judaïsme, christianisme), mais comme des connaissances, sans chercher à faire croire ou à ne pas croire.</li>
      </ul>
      <h4>La loi du 15 mars 2004</h4>
      <p>Dans les écoles, collèges et lycées <strong>publics</strong>, la loi du <strong>15 mars 2004</strong> <strong>interdit aux élèves le port de signes ou de tenues par lesquels ils manifestent ostensiblement</strong> (de façon visible et voulue) une appartenance religieuse. Des signes discrets restent permis. Le but est de protéger les élèves des pressions et du <strong>prosélytisme</strong> (le fait de chercher à convaincre les autres d'adopter sa religion ou ses idées).</p>
      <h4>La Charte de la laïcité à l'École</h4>
      <p>Affichée dans tous les établissements publics depuis <strong>2013</strong>, elle compte <strong>15 articles</strong>. Elle rappelle notamment que :</p>
      <ul>
        <li>la laïcité permet l'exercice de la <strong>liberté d'expression</strong> des élèves dans le respect des valeurs de la République ;</li>
        <li>la laïcité garantit l'<strong>égalité entre les filles et les garçons</strong> ;</li>
        <li>aucun élève ne peut invoquer sa religion pour <strong>refuser un cours</strong> (par exemple l'EPS, la natation ou un cours de sciences) ou contester un enseignement ;</li>
        <li>la laïcité rejette toutes les violences et les discriminations ;</li>
        <li>les élèves doivent respecter les règles de l'école.</li>
      </ul>
      <h4>Les droits de l'enfant</h4>
      <p>La <strong>Convention internationale des droits de l'enfant</strong> (CIDE), adoptée par l'ONU le <strong>20 novembre 1989</strong> et signée par la France, protège tous les jeunes de moins de 18 ans. Plusieurs articles concernent ce thème :</p>
      <ul>
        <li>article 2 : <strong>non-discrimination</strong> (les droits s'appliquent à tous les enfants, quelle que soit leur religion) ;</li>
        <li>article 12 : droit de donner son <strong>opinion</strong> sur les questions qui le concernent ;</li>
        <li>article 13 : <strong>liberté d'expression</strong> ;</li>
        <li>article 14 : <strong>liberté de pensée, de conscience et de religion</strong> ;</li>
        <li>article 28 : <strong>droit à l'éducation</strong>.</li>
      </ul>
      <h4>Laïcité et vivre ensemble</h4>
      <p>La laïcité à l'École permet que chaque élève soit d'abord un <strong>élève</strong>, quelles que soient ses convictions et celles de sa famille. Elle favorise le respect mutuel, l'esprit critique et l'égalité. Elle n'empêche pas d'avoir une religion : elle demande de ne pas l'imposer aux autres dans l'école.</p>
      <h4>À retenir pour le contrôle</h4>
      <ul>
        <li>Dates : 1881-1882 (lois Ferry), 1905 (séparation), 15 mars 2004 (signes religieux à l'école), 2013 (Charte), 9 décembre (journée de la laïcité), 20 novembre 1989 (CIDE).</li>
        <li>Vocabulaire : règlement intérieur, signe ostensible, prosélytisme, neutralité, Charte de la laïcité, CIDE.</li>
        <li>Piège : la loi de 2004 s'applique aux élèves des établissements <strong>publics</strong>, pas aux écoles privées ni dans la rue.</li>
      </ul>
    `},
    {id: "vie-privee", title: "Le droit à la vie privée et le droit à l'image", content: `
      <h4>Avoir des droits et respecter ceux des autres</h4>
      <p>Chaque personne, enfant comme adulte, a des <strong>droits</strong> parce qu'elle est un être humain : c'est le respect de la <strong>dignité de la personne humaine</strong>. Avoir des droits implique aussi de <strong>respecter ceux des autres</strong>. Le <strong>droit au respect de la vie privée</strong> en est un exemple important.</p>
      <h4>Qu'est-ce que la vie privée ?</h4>
      <ul>
        <li>La <strong>vie privée</strong> est ce qui concerne la personne et qu'elle n'a pas à montrer à tous : sa santé, sa famille, ses amitiés et ses amours, son domicile, sa correspondance (lettres, messages), ses croyances, ses goûts.</li>
        <li>Elle s'oppose à la <strong>vie publique</strong> (ce que l'on fait devant tout le monde, ou dans une fonction officielle).</li>
        <li>L'<strong>intimité</strong> est la partie la plus personnelle de la vie privée (son corps, ses émotions, ses secrets).</li>
      </ul>
      <h4>Ce que dit la loi</h4>
      <ul>
        <li>Le <strong>Code civil</strong> (article 9) affirme : « Chacun a droit au respect de sa vie privée. »</li>
        <li>La <strong>CIDE</strong> (Convention internationale des droits de l'enfant, 1989), article <strong>16</strong> : aucun enfant ne doit faire l'objet d'<strong>immixtions arbitraires</strong> (intrusions injustifiées) dans sa vie privée, sa famille, son domicile ou sa correspondance, ni d'atteintes à son <strong>honneur</strong> et à sa <strong>réputation</strong>. La loi doit le protéger.</li>
        <li>Les articles 6 à 8 de la CIDE garantissent le droit à la vie, à un <strong>nom</strong>, à une <strong>nationalité</strong> et à la protection de son <strong>identité</strong>.</li>
        <li>Lire le journal intime ou les messages de quelqu'un sans son accord, ou révéler ses secrets, est une atteinte à sa vie privée.</li>
      </ul>
      <h4>Le droit à l'image</h4>
      <ul>
        <li>Chaque personne a un <strong>droit sur son image</strong> : on ne peut pas photographier ou filmer quelqu'un dans un lieu privé, ni <strong>diffuser ou publier</strong> sa photo ou une vidéo où on le reconnaît, <strong>sans son accord</strong>.</li>
        <li>Pour un <strong>mineur</strong>, il faut aussi l'accord de ses <strong>parents</strong> (c'est pourquoi le collège demande une autorisation pour les photos de classe ou les publications sur le site).</li>
        <li>Diffuser sans accord une image d'une personne dans un lieu privé est puni par la loi (amende, voire prison).</li>
        <li>Prendre et diffuser une photo ou une vidéo pour se moquer de quelqu'un peut aussi être du <strong>harcèlement</strong>.</li>
      </ul>
      <h4>Les limites</h4>
      <p>Le droit à la vie privée n'est pas absolu : par exemple, la justice peut ordonner une perquisition en cas d'enquête, et les parents ont un devoir de <strong>protection</strong> envers leur enfant mineur (ils peuvent surveiller ce qui le met en danger). Les personnalités publiques ont aussi droit à leur vie privée, mais leurs actions publiques peuvent être commentées.</p>
      <h4>Mes responsabilités</h4>
      <ul>
        <li>Demander l'accord avant de photographier ou de publier une photo de quelqu'un.</li>
        <li>Ne pas répéter ou publier les secrets ou informations privées d'un camarade.</li>
        <li>Protéger mes propres informations : je n'ai pas à tout dire ni tout montrer.</li>
        <li>En cas d'atteinte à ma vie privée, en parler à un adulte de confiance (parent, professeur, CPE, infirmier scolaire).</li>
      </ul>
      <h4>À retenir pour le contrôle</h4>
      <ul>
        <li>Vocabulaire : vie privée, vie publique, intimité, droit à l'image, consentement, dignité, réputation, CIDE.</li>
        <li>Savoir analyser une situation (photo publiée sans accord, message lu en cachette) et dire quel droit est atteint et que faire.</li>
        <li>Piège : une photo prise dans la rue ne donne pas le droit de la publier n'importe où : il faut l'accord de la personne si elle est reconnaissable et au centre de l'image.</li>
      </ul>
    `},
    {id: "numerique", title: "Vie privée et identité numériques : être responsable en ligne", content: `
      <h4>La vie privée existe aussi en ligne</h4>
      <p>Le droit au respect de la vie privée s'applique aussi dans l'<strong>univers numérique</strong> (Internet, réseaux sociaux, jeux en ligne, messageries). Ce que l'on publie peut être vu par beaucoup de monde, copié, partagé et rester très longtemps.</p>
      <h4>Données personnelles et traces numériques</h4>
      <ul>
        <li>Les <strong>données personnelles</strong> sont toutes les informations qui permettent d'identifier une personne : nom, adresse, numéro de téléphone, photo, voix, adresse e-mail, localisation, date de naissance, mais aussi ses goûts et ses recherches.</li>
        <li>Les <strong>traces numériques</strong> sont tout ce que l'on laisse en ligne : publications, commentaires, « j'aime », photos, historique de navigation, localisation. Beaucoup sont <strong>collectées</strong> par des entreprises, souvent pour faire de la publicité ciblée.</li>
        <li>Une information publiée est <strong>difficile à effacer</strong> : même supprimée, elle a pu être copiée (capture d'écran).</li>
      </ul>
      <h4>L'identité numérique et la réputation</h4>
      <p>L'<strong>identité numérique</strong> est l'image que l'on donne de soi sur Internet à travers son pseudo, son profil, ses publications et ce que les autres publient sur nous. Elle construit notre <strong>réputation en ligne</strong> (ce que les autres pensent de nous), qui peut nous suivre longtemps, par exemple plus tard pour un stage ou un emploi.</p>
      <h4>Ce que dit la loi</h4>
      <ul>
        <li>La <strong>CNIL</strong> (Commission nationale de l'informatique et des libertés), créée en <strong>1978</strong>, veille à la protection des données personnelles en France.</li>
        <li>Le <strong>RGPD</strong> (règlement général sur la protection des données, 2018) protège les données des habitants de l'Union européenne. Il donne notamment un <strong>droit à l'effacement</strong> (« droit à l'oubli »), renforcé pour les données publiées quand on était mineur.</li>
        <li>La plupart des réseaux sociaux sont interdits aux moins de 13 ans par leurs propres règles. La <strong>loi du 7 juillet 2023</strong> prévoit une <strong>majorité numérique à 15 ans</strong> : en dessous de cet âge, l'inscription sur un réseau social doit être autorisée par un parent. Les règles d'application évoluent encore : demande à un adulte de vérifier.</li>
      </ul>
      <h4>Les dangers et comment se protéger</h4>
      <ul>
        <li><strong>Protéger ses comptes</strong> : mot de passe solide et personnel, ne le donner à personne (même pas à son meilleur ami), compte en mode privé, ne pas accepter d'inconnus.</li>
        <li><strong>Réfléchir avant de publier</strong> : « Est-ce que j'accepterais que tout le monde voie ça, maintenant et dans dix ans ? » Ne pas publier son adresse, son collège, ses horaires.</li>
        <li>Respecter le <strong>droit à l'image</strong> des autres : ne pas publier de photo d'un camarade sans son accord.</li>
        <li>Le <strong>cyberharcèlement</strong> : messages répétés de moqueries, insultes, menaces, rumeurs, photos humiliantes en ligne. C'est un <strong>délit</strong> puni par la loi, même pour un mineur. Partager ou « liker » un message de harcèlement, c'est y participer. Le harcèlement scolaire est un délit depuis la loi du 2 mars 2022.</li>
        <li><strong>Que faire ?</strong> Ne pas répondre, faire des captures d'écran (preuves), bloquer et <strong>signaler</strong> sur la plateforme, en parler à un adulte de confiance. Numéro national gratuit : le <strong>3018</strong> (aussi en application).</li>
        <li>La <strong>désinformation</strong> : vérifier les sources avant de croire ou de partager une information (qui l'a écrite ? quand ? d'autres sites sérieux disent-ils la même chose ?).</li>
      </ul>
      <h4>Être un citoyen responsable en ligne</h4>
      <p>Les règles de la vie en société s'appliquent aussi sur Internet : l'insulte, la moquerie, la diffusion d'images sans accord, l'usurpation d'identité sont <strong>punies par la loi</strong>. L'écran ne rend pas anonyme ni irresponsable. On parle de <strong>citoyenneté numérique</strong>. Chaque année, le <strong>Safer Internet Day</strong> (journée pour un Internet plus sûr, en février) rappelle ces règles.</p>
      <h4>À retenir pour le contrôle</h4>
      <ul>
        <li>Vocabulaire : données personnelles, traces numériques, identité numérique, e-réputation, CNIL, RGPD, majorité numérique, cyberharcèlement, signaler.</li>
        <li>Savoir proposer des conseils pour protéger sa vie privée en ligne et réagir face au cyberharcèlement.</li>
        <li>Piège : « supprimer » une publication ne garantit pas qu'elle a disparu ; et être témoin passif ou partager, c'est contribuer au harcèlement.</li>
      </ul>
    `}
  ],
  periods: [
    {"id":"p1","label":"Chapitre 1 : Représenter les autres","dates":"Sep–Nov","themeIds":["representer","interet-general"]},
    {"id":"p2","label":"Chapitre 2 : La laïcité à l'École","dates":"Déc–Fév","themeIds":["laicite-principe","laicite-ecole"]},
    {"id":"p3","label":"Chapitre 3 : Le droit à la vie privée","dates":"Mar–Juin","themeIds":["vie-privee","numerique"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["representer","interet-general","laicite-principe","laicite-ecole","vie-privee","numerique"]}
  ]
};
