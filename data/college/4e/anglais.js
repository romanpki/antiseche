// Anglais 4e (programme langues vivantes cycle 4, 2015 modifié 2020, niveau A2)
COURS["anglais-4e"] = {
  label: "Anglais 4e",
  shortLabel: "Anglais",
  icon: "🇬🇧",
  level: "4e",
  color: "emc",
  cardClass: "emc",
  themeClass: "emc-theme",
  badgeClass: "badge-cm2-e",
  desc: "Prétérit, present perfect, futur, modaux, comparatifs, questions et monde anglophone (A2)",
  themes: [
    {id: "preterit", title: "Le prétérit simple et le prétérit en be + -ing", content: `
      <h4>Le prétérit simple : une action terminée</h4>
      <p>Le <strong>prétérit</strong> (simple past) sert à raconter une action <strong>passée et terminée</strong>, coupée du présent, souvent avec une date ou un repère : <strong>yesterday</strong> (hier), <strong>last week</strong> (la semaine dernière), <strong>two days ago</strong> (il y a deux jours), <strong>in 2020</strong>.</p>
      <ul>
        <li><strong>Verbes réguliers</strong> : base verbale + <strong>-ed</strong>. <em>I played football yesterday.</em> (J'ai joué au foot hier.)</li>
        <li>Orthographe : <em>like → liked</em> ; <em>stop → stopped</em> (consonne doublée) ; <em>study → studied</em>.</li>
        <li><strong>Verbes irréguliers</strong> : à apprendre par cœur. <em>go → went, see → saw, have → had, make → made, take → took, buy → bought, eat → ate, come → came, get → got, write → wrote</em>.</li>
      </ul>
      <p>La forme est la <strong>même à toutes les personnes</strong> : <em>I went, she went, they went</em>.</p>
      <h4>Négation et question : l'auxiliaire did</h4>
      <ul>
        <li>Négation : <strong>didn't + base verbale</strong>. <em>She didn't go to school.</em> (Elle n'est pas allée à l'école.)</li>
        <li>Question : <strong>Did + sujet + base verbale ?</strong> <em>Did you see the film?</em> (As-tu vu le film ?) Réponse courte : <em>Yes, I did. / No, I didn't.</em></li>
        <li>Avec un mot interrogatif : <em>Where did they go?</em> (Où sont-ils allés ?)</li>
      </ul>
      <p><strong>Attention</strong> : après did, le verbe revient à la base. On écrit <em>Did he go?</em> et jamais <em>Did he went?</em></p>
      <h4>Le verbe be au prétérit</h4>
      <p><strong>was</strong> (I, he, she, it) et <strong>were</strong> (you, we, they). Pas de did : <em>Was it cold? It wasn't cold.</em> (Il faisait froid ? Il ne faisait pas froid.)</p>
      <h4>Le prétérit en be + -ing</h4>
      <p>Il se forme avec <strong>was / were + verbe en -ing</strong>. Il décrit une action <strong>en cours</strong> à un moment du passé, souvent interrompue par une autre action au prétérit simple.</p>
      <p><em>I was watching TV when the phone rang.</em> (Je regardais la télé quand le téléphone a sonné.)</p>
      <p><em>What were you doing at 8 o'clock?</em> (Que faisais-tu à 8 heures ?)</p>
      <h4>Traduire en français</h4>
      <ul>
        <li>Prétérit simple : souvent <strong>passé composé</strong> (j'ai joué) ou passé simple.</li>
        <li>Prétérit en be + -ing : souvent <strong>imparfait</strong> (je regardais).</li>
      </ul>
      <h4>Pièges fréquents</h4>
      <ul>
        <li><em>ago</em> se place après la durée : <em>three years ago</em> (il y a trois ans).</li>
        <li>Ne pas ajouter -ed à un verbe irrégulier : <em>went</em>, pas <em>goed</em>.</li>
      </ul>
    `},
    {id: "presperf", title: "Le present perfect simple", content: `
      <h4>Formation</h4>
      <p><strong>have / has + participe passé</strong>. Le participe passé des verbes réguliers se termine en <strong>-ed</strong> ; celui des irréguliers est dans la 3e colonne de la liste : <em>go, went, <strong>gone</strong> ; see, saw, <strong>seen</strong> ; eat, ate, <strong>eaten</strong> ; do, did, <strong>done</strong> ; be, was, <strong>been</strong></em>.</p>
      <ul>
        <li><em>I have finished my homework.</em> (J'ai fini mes devoirs.) Forme contractée : <em>I've finished</em>.</li>
        <li><em>She has visited London.</em> (Elle a visité Londres.) Contraction : <em>she's visited</em>.</li>
        <li>Négation : <em>I haven't seen him.</em> / <em>He hasn't called.</em></li>
        <li>Question : <em>Have you ever been to Scotland?</em> (Es-tu déjà allé en Écosse ?)</li>
      </ul>
      <h4>Emplois : un lien entre passé et présent</h4>
      <p>Le present perfect parle d'une action passée qui a un <strong>lien avec le présent</strong> : on s'intéresse au <strong>résultat</strong> ou à l'<strong>expérience</strong>, pas à la date.</p>
      <ul>
        <li><strong>Bilan, expérience</strong> : <em>I have never eaten sushi.</em> (Je n'ai jamais mangé de sushis.)</li>
        <li><strong>Résultat visible maintenant</strong> : <em>Oh no, I've lost my keys!</em> (Oh non, j'ai perdu mes clés ! Je ne les ai toujours pas.)</li>
        <li><strong>Action qui dure encore</strong>, avec for / since : <em>I have lived here for five years.</em> (J'habite ici depuis cinq ans.)</li>
      </ul>
      <h4>Les mots qui l'accompagnent</h4>
      <ul>
        <li><strong>ever</strong> (déjà, dans les questions), <strong>never</strong> (jamais).</li>
        <li><strong>just</strong> (venir de) : <em>He has just arrived.</em> (Il vient d'arriver.)</li>
        <li><strong>already</strong> (déjà) : <em>I've already done it.</em></li>
        <li><strong>yet</strong> (en fin de phrase, négations et questions) : <em>Have you finished yet?</em> (As-tu déjà fini ?) <em>Not yet.</em> (Pas encore.)</li>
        <li><strong>for</strong> + durée : <em>for two hours, for ten years</em>. <strong>since</strong> + point de départ : <em>since 2022, since Monday, since I was a child</em>.</li>
      </ul>
      <h4>Present perfect ou prétérit ?</h4>
      <table>
        <tr><th>Present perfect</th><th>Prétérit</th></tr>
        <tr><td>Pas de date précise, lien avec maintenant</td><td>Moment passé précis et terminé</td></tr>
        <tr><td><em>I have seen this film.</em></td><td><em>I saw this film last Sunday.</em></td></tr>
      </table>
      <p>Règle d'or : avec <strong>yesterday, ago, last, in 2019</strong>, on utilise le <strong>prétérit</strong>, jamais le present perfect.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>« J'habite ici depuis 3 ans » se traduit par un present perfect (<em>I have lived</em>), pas par un présent.</li>
        <li><em>has</em> à la 3e personne du singulier (he, she, it).</li>
        <li><em>been</em> et <em>gone</em> : <em>He has gone to Paris</em> (il y est encore) ; <em>He has been to Paris</em> (il y est allé et il est revenu).</li>
      </ul>
    `},
    {id: "futur", title: "Exprimer le futur : will, be going to, présent en be + -ing", content: `
      <h4>Will + base verbale</h4>
      <p><strong>will</strong> est un modal : il est suivi de la <strong>base verbale</strong> et ne prend jamais de -s. Forme contractée : <strong>'ll</strong> ; négation : <strong>won't</strong> (will not).</p>
      <ul>
        <li><strong>Prédiction</strong>, supposition : <em>It will rain tomorrow.</em> (Il pleuvra demain.) <em>I think she'll win.</em></li>
        <li><strong>Décision prise au moment où l'on parle</strong> : <em>The phone is ringing. I'll answer it!</em> (Je vais répondre !)</li>
        <li><strong>Promesse</strong>, offre : <em>I won't tell anyone.</em> (Je ne le dirai à personne.)</li>
      </ul>
      <p>Question : <em>Will you come to my party?</em> (Viendras-tu à ma fête ?) Réponse : <em>Yes, I will. / No, I won't.</em></p>
      <h4>Be going to + base verbale</h4>
      <p>Formation : <strong>am / is / are + going to + base verbale</strong>.</p>
      <ul>
        <li><strong>Intention, projet déjà décidé</strong> : <em>I'm going to visit my grandparents this summer.</em> (Je vais rendre visite à mes grands-parents cet été.)</li>
        <li><strong>Prédiction fondée sur un indice présent</strong> : <em>Look at those clouds! It's going to rain.</em> (Regarde ces nuages, il va pleuvoir.)</li>
      </ul>
      <p>Négation : <em>She isn't going to come.</em> Question : <em>Are you going to play?</em></p>
      <h4>Le présent en be + -ing pour le futur</h4>
      <p>On l'utilise pour un <strong>projet organisé</strong>, souvent avec un moment précis : <em>We're leaving at 7 tomorrow.</em> (Nous partons à 7 heures demain.) <em>I'm meeting Tom on Saturday.</em> (Je vois Tom samedi : c'est prévu.)</p>
      <h4>Repères de temps futurs</h4>
      <p><strong>tomorrow</strong> (demain), <strong>next week / next year</strong> (la semaine / l'année prochaine), <strong>in two days</strong> (dans deux jours), <strong>soon</strong> (bientôt), <strong>one day</strong> (un jour), <strong>later</strong> (plus tard).</p>
      <h4>Résumé pour choisir</h4>
      <table>
        <tr><th>Situation</th><th>Forme</th></tr>
        <tr><td>Je décide maintenant, je prédis sans preuve</td><td>will</td></tr>
        <tr><td>J'avais déjà l'intention, je vois un indice</td><td>be going to</td></tr>
        <tr><td>C'est organisé, programmé</td><td>présent en be + -ing</td></tr>
      </table>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Jamais de <em>to</em> après will : <em>I will go</em>, pas <em>I will to go</em>.</li>
        <li>Après <em>when</em> au sens futur, on utilise le présent : <em>I'll call you when I arrive.</em> (Je t'appellerai quand j'arriverai.)</li>
        <li><em>won't</em> est la négation de will, à ne pas confondre avec <em>want</em> (vouloir).</li>
      </ul>
      <h4>Ce qu'on attend en contrôle</h4>
      <p>Choisir entre will, be going to et le présent en be + -ing selon la situation, conjuguer à la forme affirmative, négative et interrogative, et traduire des phrases simples en français ou en anglais.</p>
    `},
    {id: "modaux", title: "Les modaux : can, could, must, have to, should, may, might", content: `
      <h4>Règles communes des modaux</h4>
      <ul>
        <li>Ils sont suivis de la <strong>base verbale sans to</strong> : <em>I can swim</em>.</li>
        <li>Ils ne prennent <strong>pas de -s</strong> à la 3e personne : <em>She must go</em>.</li>
        <li>Pas de do / does pour la négation et la question : <em>I can't</em> ; <em>Can you help me?</em></li>
      </ul>
      <h4>La capacité et la permission</h4>
      <ul>
        <li><strong>can</strong> : capacité (<em>He can play the guitar.</em> Il sait jouer de la guitare) ou permission (<em>Can I go out?</em> Je peux sortir ?). Négation : <strong>can't / cannot</strong>.</li>
        <li><strong>could</strong> : capacité dans le passé (<em>I could read when I was five.</em> Je savais lire à cinq ans) ou demande polie (<em>Could you open the window, please?</em> Pourriez-vous ouvrir la fenêtre ?).</li>
        <li><strong>be able to</strong> remplace can aux autres temps : <em>I will be able to drive.</em> (Je pourrai conduire.)</li>
        <li><strong>may</strong> : permission très polie (<em>May I come in?</em> Puis-je entrer ?).</li>
      </ul>
      <h4>L'obligation et l'interdiction</h4>
      <ul>
        <li><strong>must</strong> : obligation forte, souvent décidée par celui qui parle (<em>I must study tonight.</em> Je dois réviser ce soir).</li>
        <li><strong>have to</strong> : obligation venant de l'extérieur, d'un règlement (<em>We have to wear a uniform.</em> Nous devons porter un uniforme). Il se conjugue : <em>she has to, he had to</em> (passé), <em>do you have to?</em></li>
        <li><strong>mustn't</strong> = <strong>interdiction</strong> : <em>You mustn't smoke here.</em> (Tu ne dois pas fumer ici.)</li>
        <li><strong>don't have to</strong> = <strong>absence d'obligation</strong> : <em>You don't have to come.</em> (Tu n'es pas obligé de venir.)</li>
      </ul>
      <h4>Le conseil</h4>
      <p><strong>should</strong> (et sa négation <strong>shouldn't</strong>) : <em>You should sleep more.</em> (Tu devrais dormir davantage.) <em>You shouldn't eat so much sugar.</em></p>
      <h4>La probabilité</h4>
      <ul>
        <li><strong>may / might</strong> : c'est possible, peut-être. <em>It might rain this afternoon.</em> (Il se peut qu'il pleuve cet après-midi.) Might exprime un doute un peu plus fort.</li>
        <li><strong>must</strong> : quasi-certitude. <em>He must be tired.</em> (Il doit être fatigué.)</li>
        <li><strong>can't</strong> : quasi-impossibilité. <em>It can't be true!</em> (Ça ne peut pas être vrai !)</li>
      </ul>
      <h4>Pièges fréquents</h4>
      <ul>
        <li><em>mustn't</em> et <em>don't have to</em> n'ont pas le même sens : interdiction contre absence d'obligation.</li>
        <li>Must n'a pas de passé : on utilise <em>had to</em>.</li>
      </ul>
    `},
    {id: "comparatifs", title: "Comparatifs et superlatifs", content: `
      <h4>Adjectifs courts (une syllabe, ou deux syllabes finissant par -y)</h4>
      <ul>
        <li><strong>Comparatif de supériorité</strong> : adjectif + <strong>-er + than</strong>. <em>Tom is taller than Sam.</em> (Tom est plus grand que Sam.)</li>
        <li><strong>Superlatif</strong> : <strong>the</strong> + adjectif + <strong>-est</strong>. <em>He is the tallest boy in the class.</em> (C'est le garçon le plus grand de la classe.)</li>
      </ul>
      <p>Orthographe : <em>big → bigger → the biggest</em> (consonne doublée) ; <em>nice → nicer → the nicest</em> ; <em>happy → happier → the happiest</em> (y devient i) ; <em>easy → easier</em>.</p>
      <h4>Adjectifs longs (deux syllabes ou plus)</h4>
      <ul>
        <li>Comparatif : <strong>more + adjectif + than</strong>. <em>This book is more interesting than the film.</em> (Ce livre est plus intéressant que le film.)</li>
        <li>Superlatif : <strong>the most + adjectif</strong>. <em>It's the most beautiful city in the world.</em></li>
      </ul>
      <h4>Les irréguliers à connaître</h4>
      <table>
        <tr><th>Adjectif</th><th>Comparatif</th><th>Superlatif</th></tr>
        <tr><td>good (bon)</td><td>better</td><td>the best</td></tr>
        <tr><td>bad (mauvais)</td><td>worse</td><td>the worst</td></tr>
        <tr><td>far (loin)</td><td>farther / further</td><td>the farthest / furthest</td></tr>
      </table>
      <h4>Égalité et infériorité</h4>
      <ul>
        <li><strong>Égalité</strong> : <strong>as + adjectif + as</strong>. <em>She is as clever as her brother.</em> (Elle est aussi intelligente que son frère.)</li>
        <li>Négation : <strong>not as ... as</strong>. <em>London is not as big as Tokyo.</em> (Londres n'est pas aussi grande que Tokyo.)</li>
        <li><strong>Infériorité</strong> : <strong>less + adjectif + than</strong>. <em>This exercise is less difficult than the first one.</em> (Cet exercice est moins difficile que le premier.)</li>
      </ul>
      <h4>Autres tournures utiles</h4>
      <ul>
        <li>Après un superlatif, on dit <strong>in</strong> devant un lieu ou un groupe : <em>the best player in the team</em> (le meilleur joueur de l'équipe).</li>
        <li><strong>The ...er, the ...er</strong> : <em>The more you read, the better you write.</em> (Plus tu lis, mieux tu écris.)</li>
        <li><strong>...er and ...er</strong> : <em>It's getting colder and colder.</em> (Il fait de plus en plus froid.)</li>
      </ul>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>On ne cumule pas : <em>more bigger</em> est faux, on dit <em>bigger</em>.</li>
        <li>Ne confonds pas <em>than</em> (que, dans une comparaison) et <em>then</em> (ensuite).</li>
        <li>Pas de <em>the</em> au comparatif : <em>She is taller than me</em>.</li>
      </ul>
      <h4>Ce qu'on attend en contrôle</h4>
      <p>Former le comparatif et le superlatif d'adjectifs courts et longs, ne pas oublier les irréguliers (better, worse), comparer deux villes ou deux personnes à l'écrit et utiliser as ... as pour l'égalité.</p>
    `},
    {id: "questions", title: "Poser des questions et relier des phrases", content: `
      <h4>Les questions fermées (réponse oui ou non)</h4>
      <p>On place l'<strong>auxiliaire avant le sujet</strong> :</p>
      <ul>
        <li>Avec be : <em>Are you ready?</em> (Es-tu prêt ?)</li>
        <li>Au présent simple : <strong>Do / Does</strong> : <em>Does she like music?</em> (Aime-t-elle la musique ?)</li>
        <li>Au prétérit : <strong>Did</strong> : <em>Did you enjoy the trip?</em></li>
        <li>Avec un modal ou have : <em>Can you swim? Have you finished?</em></li>
      </ul>
      <p>On répond par une <strong>réponse courte</strong> qui reprend l'auxiliaire : <em>Yes, she does. / No, I can't.</em></p>
      <h4>Les questions ouvertes : les mots interrogatifs</h4>
      <table>
        <tr><th>Mot</th><th>Sens</th><th>Exemple</th></tr>
        <tr><td>What</td><td>Que, quoi, quel</td><td><em>What did you eat?</em></td></tr>
        <tr><td>Who</td><td>Qui</td><td><em>Who is your best friend?</em></td></tr>
        <tr><td>Where</td><td>Où</td><td><em>Where do you live?</em></td></tr>
        <tr><td>When</td><td>Quand</td><td><em>When is your birthday?</em></td></tr>
        <tr><td>Why</td><td>Pourquoi (réponse : because)</td><td><em>Why are you late?</em></td></tr>
        <tr><td>How</td><td>Comment</td><td><em>How do you go to school?</em></td></tr>
        <tr><td>Whose</td><td>À qui</td><td><em>Whose bag is this?</em></td></tr>
        <tr><td>Which</td><td>Lequel (choix limité)</td><td><em>Which colour do you prefer?</em></td></tr>
      </table>
      <p>Avec <strong>How</strong> : <em>How old</em> (quel âge), <em>How much</em> (combien, indénombrable ou prix), <em>How many</em> (combien, dénombrable), <em>How often</em> (à quelle fréquence), <em>How long</em> (combien de temps).</p>
      <p>Ordre à retenir : <strong>mot interrogatif + auxiliaire + sujet + verbe</strong>. <em>Where did you go last summer?</em></p>
      <h4>Les pronoms relatifs</h4>
      <ul>
        <li><strong>who</strong> pour une personne : <em>The girl who lives next door is Irish.</em> (La fille qui habite à côté est irlandaise.)</li>
        <li><strong>which</strong> pour une chose ou un animal : <em>The film which I saw was great.</em></li>
        <li><strong>that</strong> pour une personne ou une chose (plus familier).</li>
        <li><strong>whose</strong> (dont, possession) : <em>the boy whose father is a pilot</em> (le garçon dont le père est pilote).</li>
      </ul>
      <h4>Les mots de liaison</h4>
      <p><strong>and</strong> (et), <strong>but</strong> (mais), <strong>because</strong> (parce que), <strong>so</strong> (donc), <strong>then</strong> (puis), <strong>first ... finally</strong> (d'abord ... enfin), <strong>however</strong> (cependant).</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Quand <em>who</em> est sujet, pas d'auxiliaire : <em>Who called you?</em> (Qui t'a appelé ?), mais <em>Who did you call?</em> (Qui as-tu appelé ?).</li>
        <li><em>How much</em> pour l'argent : <em>How much is it?</em> (Combien ça coûte ?)</li>
      </ul>
      <h4>Ce qu'on attend en contrôle</h4>
      <p>Poser la question qui correspond à une réponse donnée (le mot souligné), choisir le bon mot interrogatif, construire une phrase avec who ou which, et relier ses idées avec because, but et so dans un petit texte.</p>
    `},
    {id: "rencontres", title: "Voyages, rencontres et vie quotidienne : vocabulaire et expression", content: `
      <h4>Les axes culturels du cycle 4</h4>
      <p>Au cycle 4, on étudie la langue à travers des thèmes : <strong>langages</strong>, <strong>école et société</strong>, <strong>voyages et migrations</strong>, <strong>rencontres avec d'autres cultures</strong>. En 4e, on vise le niveau <strong>A2</strong> du Cadre européen : comprendre et produire des phrases simples sur des sujets familiers, raconter un événement passé, exprimer son avis.</p>
      <h4>Se présenter et parler de soi</h4>
      <ul>
        <li><em>I'm thirteen. I live in ... I've got a brother.</em> (J'ai treize ans. J'habite à ... J'ai un frère.)</li>
        <li>Goûts : <em>I love / I enjoy / I'm fond of + verbe en -ing</em> (j'adore) ; <em>I can't stand</em> (je ne supporte pas). <em>I enjoy reading.</em></li>
        <li>Fréquence : <em>always, usually, often, sometimes, never</em> (placés avant le verbe : <em>I often go swimming</em>).</li>
      </ul>
      <h4>Voyager</h4>
      <ul>
        <li>Transports : <em>by plane, by train, by bus, by car</em>, mais <strong>on foot</strong> (à pied).</li>
        <li>Mots utiles : <em>luggage</em> (bagages), <em>a ticket</em> (un billet), <em>a passport</em>, <em>to book</em> (réserver), <em>abroad</em> (à l'étranger), <em>a trip / a journey</em> (un voyage).</li>
        <li>Demander son chemin : <em>Excuse me, how can I get to the station?</em> Réponse : <em>Go straight on, turn left, it's on your right, next to the bank.</em></li>
        <li>Au magasin ou au restaurant : <em>Can I have ...? I'd like ... How much is it?</em></li>
      </ul>
      <h4>Exprimer son opinion</h4>
      <ul>
        <li><em>I think that ... / In my opinion ... / I agree / I disagree</em> (je suis d'accord, pas d'accord). Attention : <em>I agree</em>, jamais <em>I am agree</em>.</li>
        <li>Justifier : <em>because ...</em> ; nuancer : <em>but ..., however ...</em></li>
      </ul>
      <h4>Raconter une expérience</h4>
      <p>On raconte au <strong>prétérit</strong> avec des mots de liaison : <em>Last summer, I went to Ireland with my family. First, we visited Dublin. Then we took a bus to the west coast. It was amazing, but it rained a lot!</em> (L'été dernier, je suis allé en Irlande avec ma famille. D'abord, nous avons visité Dublin. Ensuite nous avons pris un bus jusqu'à la côte ouest. C'était incroyable, mais il a beaucoup plu !)</p>
      <h4>Écrire un message ou une lettre</h4>
      <ul>
        <li>Début : <em>Dear Sarah, / Hi Tom,</em>. Fin : <em>Best wishes, / Love, / See you soon,</em>.</li>
        <li>Donner des nouvelles, poser des questions à son correspondant, proposer : <em>Would you like to come ...?</em></li>
      </ul>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>On dit <em>go to London</em>, mais <em>go home</em> (sans to) : <em>I went home.</em> (Je suis rentré à la maison.)</li>
        <li><em>luggage</em> et <em>information</em> sont indénombrables : pas de -s.</li>
      </ul>
    `},
    {id: "monde-anglophone", title: "Le monde anglophone : repères culturels", content: `
      <h4>L'anglais dans le monde</h4>
      <p>L'anglais est la langue officielle ou l'une des langues officielles de plus de 50 pays. Elle est parlée par plus d'un milliard de personnes (langue maternelle ou seconde). Cette diffusion s'explique par l'histoire de l'<strong>Empire britannique</strong> puis par l'influence des <strong>États-Unis</strong>.</p>
      <h4>Le Royaume-Uni (United Kingdom)</h4>
      <ul>
        <li>Quatre nations : l'<strong>Angleterre</strong> (capitale Londres), l'<strong>Écosse</strong> (Édimbourg), le <strong>pays de Galles</strong> (Cardiff), l'<strong>Irlande du Nord</strong> (Belfast).</li>
        <li>C'est une <strong>monarchie constitutionnelle</strong> : le roi <strong>Charles III</strong> règne depuis 2022, le pouvoir est exercé par le Premier ministre et le Parlement (Westminster).</li>
        <li>Le drapeau : l'<strong>Union Jack</strong>. Monnaie : la livre sterling (<em>pound</em>).</li>
        <li>Repères : Big Ben, Buckingham Palace, le métro (<em>the Tube</em>), les bus rouges à impériale ; on roule à gauche.</li>
      </ul>
      <h4>L'Irlande</h4>
      <p>La république d'Irlande (capitale <strong>Dublin</strong>) est indépendante du Royaume-Uni et membre de l'Union européenne. Langues : anglais et irlandais (gaélique). Fête nationale : la <strong>Saint Patrick</strong>, le 17 mars.</p>
      <h4>Les États-Unis (USA)</h4>
      <ul>
        <li><strong>50 États</strong> ; capitale <strong>Washington, D.C.</strong> ; ville la plus peuplée : New York.</li>
        <li>République fédérale dirigée par un <strong>président</strong> élu pour 4 ans ; la Maison-Blanche (<em>the White House</em>).</li>
        <li>Le drapeau : <em>the Stars and Stripes</em> (50 étoiles, 13 bandes). Fête nationale : <strong>Independence Day</strong>, le 4 juillet (indépendance de 1776).</li>
        <li>Fêtes : <strong>Thanksgiving</strong> (4e jeudi de novembre), <strong>Halloween</strong> (31 octobre).</li>
      </ul>
      <h4>Autres pays anglophones</h4>
      <p>Le <strong>Canada</strong> (bilingue anglais-français, capitale Ottawa), l'<strong>Australie</strong> (capitale Canberra), la <strong>Nouvelle-Zélande</strong>, l'<strong>Inde</strong>, l'<strong>Afrique du Sud</strong>, le Nigeria... Beaucoup font partie du <strong>Commonwealth</strong>.</p>
      <h4>Anglais britannique et américain</h4>
      <table>
        <tr><th>Britannique</th><th>Américain</th><th>Français</th></tr>
        <tr><td>flat</td><td>apartment</td><td>appartement</td></tr>
        <tr><td>holiday</td><td>vacation</td><td>vacances</td></tr>
        <tr><td>biscuit</td><td>cookie</td><td>biscuit</td></tr>
        <tr><td>football</td><td>soccer</td><td>football</td></tr>
        <tr><td>colour</td><td>color</td><td>couleur</td></tr>
      </table>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Royaume-Uni et Grande-Bretagne ne sont pas synonymes : la Grande-Bretagne est l'île (Angleterre, Écosse, pays de Galles), sans l'Irlande du Nord.</li>
        <li>New York n'est pas la capitale des États-Unis.</li>
      </ul>
      <h4>Ce qu'on attend en contrôle</h4>
      <p>Situer les pays anglophones sur une carte, citer leurs capitales et quelques symboles (drapeaux, fêtes, monuments), distinguer Royaume-Uni et Grande-Bretagne, et reconnaître des mots britanniques et américains.</p>
    `}
  ],
  periods: [
    {"id":"p1","label":"Chapitre 1 : raconter au passé","dates":"Sep–Oct","themeIds":["preterit","rencontres"]},
    {"id":"p2","label":"Chapitre 2 : present perfect","dates":"Nov–Déc","themeIds":["presperf"]},
    {"id":"p3","label":"Chapitre 3 : questions et monde anglophone","dates":"Jan","themeIds":["questions","monde-anglophone"]},
    {"id":"p4","label":"Chapitre 4 : comparer","dates":"Fév–Mars","themeIds":["comparatifs"]},
    {"id":"p5","label":"Chapitre 5 : futur et modaux","dates":"Avr–Juin","themeIds":["futur","modaux"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["preterit","presperf","futur","modaux","comparatifs","questions","rencontres","monde-anglophone"]}
  ]
};
