// Anglais 5e (programme de langues vivantes du collège, BO n° 22 du 29 mai 2025, applicable en 5e à la rentrée 2026 ; niveau A1+ vers A2)
COURS["anglais-5e"] = {
  label: "Anglais 5e",
  shortLabel: "Anglais",
  icon: "🇬🇧",
  level: "5e",
  color: "emc",
  cardClass: "emc",
  themeClass: "emc-theme",
  badgeClass: "badge-cm2-e",
  desc: "Présent, prétérit, futur, modaux, comparatifs, quantifieurs, se situer, donner son avis, portrait et Royaume-Uni",
  themes: [
    {id: "presents", title: "Présent simple et présent en be + -ing", content: `
      <h4>Le présent simple : les habitudes et les vérités</h4>
      <p>On l'utilise pour une <strong>habitude</strong>, une action répétée ou un fait général : <em>I go to school by bus.</em> (Je vais au collège en bus.)</p>
      <ul>
        <li>Affirmative : base verbale, avec un <strong>-s à la 3<sup>e</sup> personne du singulier</strong> (he, she, it) : <em>She plays the piano.</em> Attention : <em>he goes, she watches, it flies, he has</em>.</li>
        <li>Négative : <strong>don't / doesn't + base verbale</strong> : <em>He doesn't like fish.</em> (pas de -s après doesn't).</li>
        <li>Question : <strong>Do / Does + sujet + base verbale</strong> : <em>Does she live in London? Yes, she does.</em></li>
      </ul>
      <p>Il est souvent accompagné d'<strong>adverbes de fréquence</strong>, placés <strong>avant le verbe</strong> (mais après <em>be</em>) : <em>always</em> (toujours), <em>usually</em> (d'habitude), <em>often</em> (souvent), <em>sometimes</em> (parfois), <em>rarely</em> (rarement), <em>never</em> (jamais). <em>I often read. She is never late.</em> Pour demander : <em>How often do you play tennis? Twice a week.</em></p>
      <h4>Le présent en be + -ing : ce qui se passe en ce moment</h4>
      <p>On l'utilise pour une action <strong>en cours</strong> : <em>Look! It is raining.</em> (Regarde, il pleut.)</p>
      <ul>
        <li>Forme : <strong>am / is / are + verbe en -ing</strong>. <em>I'm reading. They're playing.</em></li>
        <li>Négative : <em>She isn't sleeping.</em> Question : <em>What are you doing?</em></li>
        <li>Orthographe : <em>swim → swimming</em> (doublement de la consonne), <em>dance → dancing</em> (le e tombe), <em>lie → lying</em>.</li>
        <li>Mots indices : <em>now, right now, at the moment, Look! Listen!</em></li>
      </ul>
      <h4>Be + -ing pour un projet proche</h4>
      <p>Le programme de 5e ajoute cet emploi : <em>I'm visiting my grandparents tomorrow.</em> (Je rends visite à mes grands-parents demain : c'est prévu.)</p>
      <h4>Comparer</h4>
      <table>
        <tr><th>Présent simple</th><th>Be + -ing</th></tr>
        <tr><td><em>He usually walks to school.</em> (habitude)</td><td><em>Today he is cycling.</em> (aujourd'hui, en ce moment)</td></tr>
      </table>
      <h4>Le gérondif après les verbes de goût</h4>
      <p>Après <em>like, love, enjoy, hate, prefer</em>, on emploie souvent le verbe en <strong>-ing</strong> : <em>I love dancing. He hates getting up early.</em></p>
      <h4>L'impératif</h4>
      <p>Base verbale sans sujet : <em>Open your books!</em> Négatif : <em>Don't run!</em> Pour proposer : <em>Let's go!</em> (Allons-y !)</p>
      <h4>Pièges</h4>
      <ul>
        <li>Les verbes d'état (<em>like, know, want, understand</em>) ne se mettent normalement pas en -ing : on dit <em>I know</em>, pas « I'm knowing ».</li>
        <li>Ne pas oublier le -s : <em>My brother watches TV every evening.</em></li>
      </ul>
    `},
    {id: "preterit", title: "Raconter au passé : le prétérit", content: `
      <h4>Quand l'utiliser ?</h4>
      <p>Le <strong>prétérit</strong> sert à raconter une action <strong>terminée</strong>, située dans le passé, souvent avec un <strong>marqueur de temps</strong> : <em>yesterday</em> (hier), <em>last week / last month / last year</em> (la semaine / le mois / l'année dernière), <em>two days ago</em> (il y a deux jours), <em>in 2020</em>, <em>when I was young</em>.</p>
      <h4>Le prétérit de be</h4>
      <ul>
        <li><strong>was</strong> avec I, he, she, it ; <strong>were</strong> avec you, we, they.</li>
        <li><em>I was at home. They were tired.</em> Négatif : <em>wasn't, weren't</em>. Question : <em>Were you happy? Yes, I was.</em></li>
        <li><em>There was / There were</em> : il y avait.</li>
      </ul>
      <h4>Les verbes réguliers : -ed</h4>
      <p>On ajoute <strong>-ed</strong> à la base verbale, à toutes les personnes : <em>play → played, watch → watched, visit → visited</em>.</p>
      <ul>
        <li>Orthographe : <em>like → liked</em> ; <em>study → studied</em> ; <em>stop → stopped</em>.</li>
        <li>Prononciation : [t] après un son sourd (<em>walked</em>), [d] (<em>played</em>), [ɪd] après t ou d (<em>wanted, decided</em>).</li>
      </ul>
      <h4>Les verbes irréguliers les plus courants</h4>
      <p>Ils ont une forme propre qu'il faut <strong>apprendre par cœur</strong> :</p>
      <table>
        <tr><th>Base</th><th>Prétérit</th><th>Sens</th></tr>
        <tr><td>go</td><td>went</td><td>aller</td></tr>
        <tr><td>have</td><td>had</td><td>avoir</td></tr>
        <tr><td>do</td><td>did</td><td>faire</td></tr>
        <tr><td>see</td><td>saw</td><td>voir</td></tr>
        <tr><td>eat</td><td>ate</td><td>manger</td></tr>
        <tr><td>buy</td><td>bought</td><td>acheter</td></tr>
        <tr><td>make</td><td>made</td><td>fabriquer, faire</td></tr>
        <tr><td>take</td><td>took</td><td>prendre</td></tr>
        <tr><td>get</td><td>got</td><td>obtenir, devenir</td></tr>
        <tr><td>come</td><td>came</td><td>venir</td></tr>
        <tr><td>meet</td><td>met</td><td>rencontrer</td></tr>
        <tr><td>swim</td><td>swam</td><td>nager</td></tr>
      </table>
      <h4>Négation et question : did</h4>
      <ul>
        <li>Négative : <strong>didn't + base verbale</strong> : <em>I didn't go to the cinema.</em> (et non « didn't went »).</li>
        <li>Question : <strong>Did + sujet + base verbale</strong> : <em>Did you see the match? Yes, I did. / No, I didn't.</em></li>
        <li>Avec un mot interrogatif : <em>Where did you go last summer? I went to Scotland.</em></li>
      </ul>
      <h4>Raconter une histoire</h4>
      <p>On enchaîne avec des <strong>connecteurs chronologiques</strong> : <em>first</em> (d'abord), <em>then</em> (ensuite), <em>after that</em> (après ça), <em>finally</em> (enfin). Exemple : <em>Last Saturday I went to the beach. First, I swam, then I ate an ice cream. It was great!</em></p>
      <h4>Pièges</h4>
      <ul>
        <li>Après <em>did / didn't</em>, le verbe reprend sa forme de base : c'est <em>did</em> qui porte le passé.</li>
        <li><em>ago</em> se place après la durée : <em>three years ago</em> (il y a trois ans).</li>
      </ul>
    `},
    {id: "futur", title: "Parler de l'avenir : will et be going to", content: `
      <h4>Will + base verbale</h4>
      <p><strong>Will</strong> (contracté en <strong>'ll</strong>) s'emploie pour une <strong>prédiction</strong>, une décision prise sur le moment ou une promesse. Il est le même à toutes les personnes.</p>
      <ul>
        <li><em>It will be sunny tomorrow.</em> (Il fera beau demain.)</li>
        <li><em>I'm thirsty. I'll get a glass of water.</em> (Décision immédiate.)</li>
        <li><em>I'll help you, I promise.</em></li>
        <li>Négative : <strong>won't</strong> (= will not) : <em>She won't come.</em></li>
        <li>Question : <em>Will you be at the party? Yes, I will.</em></li>
      </ul>
      <h4>Be going to + base verbale</h4>
      <p>On l'emploie pour une <strong>intention</strong> déjà décidée ou pour une prévision basée sur ce qu'on voit.</p>
      <ul>
        <li><em>I'm going to learn the guitar next year.</em> (J'ai décidé d'apprendre la guitare.)</li>
        <li><em>Look at the clouds! It's going to rain.</em> (Indice visible.)</li>
        <li>Négative : <em>We aren't going to travel this summer.</em> Question : <em>What are you going to do?</em></li>
      </ul>
      <h4>Rappel : be + -ing pour un rendez-vous prévu</h4>
      <p><em>I'm meeting Tom at 5.</em> (J'ai rendez-vous avec Tom à 17 h.)</p>
      <h4>Les marqueurs du futur</h4>
      <p><em>tomorrow</em> (demain), <em>next week / next year</em> (la semaine / l'année prochaine), <em>in two years</em> (dans deux ans), <em>soon</em> (bientôt), <em>later</em> (plus tard), <em>one day</em> (un jour), <em>in the future</em>.</p>
      <h4>Exprimer un souhait ou une envie</h4>
      <ul>
        <li><em>I want to</em> (je veux), <em>I would like to</em> = <em>I'd like to</em> (j'aimerais, plus poli), <em>I would love to</em> (j'adorerais), <em>I wish to</em> (je souhaite).</li>
        <li><em>When I grow up, I'd like to be a vet.</em> (Quand je serai grand, j'aimerais être vétérinaire.)</li>
      </ul>
      <h4>Comparer</h4>
      <table>
        <tr><th>Phrase</th><th>Sens</th></tr>
        <tr><td><em>People will live on Mars one day.</em></td><td>prédiction, opinion</td></tr>
        <tr><td><em>I'm going to visit Edinburgh in July.</em></td><td>projet décidé</td></tr>
        <tr><td><em>The phone is ringing. I'll answer it.</em></td><td>décision prise à l'instant</td></tr>
      </table>
      <h4>Pièges</h4>
      <ul>
        <li>Jamais de <em>to</em> après <em>will</em> : <em>I will go</em>, pas « I will to go ».</li>
        <li>Ne pas oublier <em>be</em> avec <em>going to</em> : <em>He is going to play</em>, pas « He going to play ».</li>
        <li>Pas de -s à la 3<sup>e</sup> personne après <em>will</em> : <em>She will win.</em></li>
      </ul>
      <h4>Exemple de production</h4>
      <p><em>Next summer, I'm going to visit London with my family. We're going to take the train. I think it will be amazing! I'd love to see Buckingham Palace.</em> (L'été prochain, je vais visiter Londres avec ma famille...)</p>
    `},
    {id: "modaux", title: "Les modaux : can, must, should, could", content: `
      <h4>Ce qu'il faut savoir sur les modaux</h4>
      <p>Les <strong>modaux</strong> expriment le point de vue de celui qui parle : capacité, permission, obligation, conseil. Règles communes :</p>
      <ul>
        <li>ils sont suivis de la <strong>base verbale sans to</strong> : <em>I can swim.</em></li>
        <li>ils ne prennent <strong>jamais de -s</strong> : <em>She can dance.</em></li>
        <li>négation avec <em>not</em> directement : <em>can't, mustn't, shouldn't, couldn't</em> ; question par inversion : <em>Can you help me?</em></li>
      </ul>
      <h4>Can / can't</h4>
      <ul>
        <li><strong>Capacité</strong> : <em>I can ride a horse. Penguins can't fly.</em></li>
        <li><strong>Permission</strong> : <em>Can I go to the toilet, please?</em> (Est-ce que je peux...)</li>
        <li><strong>Possibilité</strong> : <em>You can visit the museum for free.</em></li>
      </ul>
      <h4>Could / couldn't</h4>
      <ul>
        <li>Capacité dans le <strong>passé</strong> : <em>When I was five, I could swim.</em> (Je savais nager.)</li>
        <li>Demande <strong>polie</strong> : <em>Could you open the window, please?</em></li>
        <li>Suggestion : <em>We could go to the park.</em> (On pourrait aller au parc.)</li>
      </ul>
      <h4>Must / mustn't</h4>
      <ul>
        <li><strong>Must</strong> = obligation forte : <em>You must wear a helmet.</em> (Tu dois porter un casque.)</li>
        <li><strong>Mustn't</strong> = <strong>interdiction</strong> : <em>You mustn't use your phone in class.</em> (Il est interdit de...)</li>
        <li>Pour une obligation extérieure, on dit aussi <em>have to</em> : <em>I have to get up at 7.</em> Et <em>don't have to</em> = ce n'est pas obligatoire : <em>You don't have to come.</em></li>
      </ul>
      <h4>Should / shouldn't</h4>
      <p><strong>Conseil</strong> : <em>You should drink water. You shouldn't go to bed late.</em> (Tu devrais / tu ne devrais pas.)</p>
      <h4>Exemple : le règlement du collège</h4>
      <ul>
        <li><em>Pupils must be on time.</em> (obligation)</li>
        <li><em>You mustn't eat in the classroom.</em> (interdiction)</li>
        <li><em>You can use the library at lunchtime.</em> (permission)</li>
        <li><em>You should revise every evening.</em> (conseil)</li>
      </ul>
      <h4>Pièges</h4>
      <ul>
        <li><em>mustn't</em> (interdit) et <em>don't have to</em> (pas obligatoire) n'ont pas le même sens.</li>
        <li><em>can't</em> se prononce [kɑːnt] en anglais britannique, avec un a long ; <em>can</em> est souvent court et faible.</li>
        <li>On ne dit pas « I can to swim » ni « He cans ».</li>
      </ul>
      <h4>Exemple de production</h4>
      <p><em>To be healthy, you should eat fruit and vegetables. You shouldn't eat too many sweets. You must sleep nine hours a night and you can do sport with your friends.</em> (Pour être en bonne santé, tu devrais manger des fruits et légumes...)</p>
      <p>Au contrôle, on demande souvent de rédiger des règles (école, piscine, musée) ou des conseils avec ces modaux.</p>
    `},
    {id: "comparer", title: "Comparer : comparatifs, superlatifs et adjectifs", content: `
      <h4>Les adjectifs en anglais</h4>
      <p>L'adjectif est <strong>invariable</strong> (pas de pluriel, pas de féminin) et se place <strong>avant le nom</strong> : <em>a tall boy, two tall girls</em>.</p>
      <h4>Le comparatif de supériorité</h4>
      <ul>
        <li><strong>Adjectifs courts</strong> (une syllabe, ou deux syllabes finissant par -y) : <strong>adjectif + -er + than</strong>. <em>Tom is taller than Sam.</em> <em>big → bigger</em> (doublement), <em>nice → nicer</em>, <em>happy → happier</em>.</li>
        <li><strong>Adjectifs longs</strong> : <strong>more + adjectif + than</strong>. <em>This film is more interesting than the book.</em></li>
      </ul>
      <h4>Égalité et infériorité</h4>
      <ul>
        <li>Égalité : <strong>as + adjectif + as</strong> : <em>She is as clever as her brother.</em></li>
        <li>Infériorité : <strong>not as ... as</strong> ou <strong>less ... than</strong> : <em>Paris isn't as big as London.</em></li>
      </ul>
      <h4>Le superlatif</h4>
      <ul>
        <li>Adjectifs courts : <strong>the + adjectif + -est</strong> : <em>Ben Nevis is the highest mountain in the UK.</em></li>
        <li>Adjectifs longs : <strong>the most + adjectif</strong> : <em>It's the most beautiful castle in Scotland.</em></li>
        <li>On emploie <em>in</em> devant un lieu ou un groupe : <em>the best player in the team</em>.</li>
      </ul>
      <h4>Les irréguliers</h4>
      <table>
        <tr><th>Adjectif</th><th>Comparatif</th><th>Superlatif</th></tr>
        <tr><td>good (bon)</td><td>better</td><td>the best</td></tr>
        <tr><td>bad (mauvais)</td><td>worse</td><td>the worst</td></tr>
        <tr><td>far (loin)</td><td>farther / further</td><td>the farthest</td></tr>
      </table>
      <h4>Les antonymes et la dérivation</h4>
      <ul>
        <li>Antonymes : <em>tall / short, old / young, cheap / expensive, easy / difficult, noisy / quiet</em>.</li>
        <li>Préfixes qui donnent le contraire : <em>happy → unhappy, polite → impolite</em>.</li>
        <li>Suffixe -able : <em>recognise → recognisable → unrecognisable</em>.</li>
      </ul>
      <h4>Les adverbes de degré</h4>
      <p><em>very</em> (très), <em>really</em> (vraiment), <em>quite</em> (assez), <em>too</em> (trop) : <em>This bag is too heavy.</em> Avec un comparatif, on renforce avec <em>much</em> : <em>much bigger</em> (beaucoup plus grand). <em>enough</em> (assez) se place après l'adjectif : <em>He isn't old enough.</em></p>
      <h4>Pièges</h4>
      <ul>
        <li>Ne pas cumuler : « more bigger » est faux.</li>
        <li><em>than</em> (que) ne se confond pas avec <em>then</em> (ensuite).</li>
      </ul>
      <h4>Exemple de production</h4>
      <p><em>London is bigger than Edinburgh, but Edinburgh is older and quieter. In my opinion, the most beautiful city in the UK is Edinburgh.</em> (Londres est plus grande qu'Édimbourg, mais Édimbourg est plus ancienne et plus calme.)</p>
    `},
    {id: "noms-pronoms", title: "Noms, quantifieurs et pronoms", content: `
      <h4>Les pluriels</h4>
      <p>En général on ajoute <strong>-s</strong> (<em>a cat, two cats</em>), ou <strong>-es</strong> après s, sh, ch, x (<em>bus → buses, box → boxes</em>). Les noms en consonne + y : <em>city → cities</em>.</p>
      <p><strong>Pluriels irréguliers</strong> : <em>man → men, woman → women, child → children, person → people, foot → feet, tooth → teeth, mouse → mice, knife → knives, leaf → leaves, sheep → sheep, fish → fish</em>.</p>
      <h4>Articles et démonstratifs</h4>
      <ul>
        <li><em>a / an</em> (un, une) : <em>an</em> devant un son voyelle (<em>an apple, an hour</em>).</li>
        <li><em>the</em> : le, la, les (pour quelque chose de précis).</li>
        <li><strong>Pas d'article</strong> pour une généralité : <em>I like music. Dogs are friendly.</em></li>
        <li><em>this / these</em> (ce, ces : proche) ; <em>that / those</em> (ce, ces : éloigné).</li>
      </ul>
      <h4>Le génitif (cas possessif)</h4>
      <p><em>Tom's bike</em> (le vélo de Tom) ; <em>my parents' car</em> (la voiture de mes parents : l'apostrophe seule après un pluriel en -s) ; <em>the children's room</em>.</p>
      <h4>Les quantifieurs</h4>
      <ul>
        <li><strong>some</strong> : du, de la, des (phrases affirmatives) : <em>I've got some apples.</em></li>
        <li><strong>any</strong> : en question et en négation : <em>Have you got any milk? There isn't any bread.</em></li>
        <li><strong>much</strong> + indénombrable (beaucoup de : eau, argent, temps) : <em>How much water?</em></li>
        <li><strong>many</strong> + dénombrable pluriel : <em>How many brothers have you got?</em></li>
        <li><em>a lot of</em> s'emploie avec les deux. <em>a few</em> (quelques) / <em>a little</em> (un peu de).</li>
      </ul>
      <h4>Les pronoms</h4>
      <table>
        <tr><th>Sujet</th><th>Complément</th><th>Possessif (adjectif)</th><th>Pronom possessif</th><th>Réfléchi</th></tr>
        <tr><td>I</td><td>me</td><td>my</td><td>mine</td><td>myself</td></tr>
        <tr><td>you</td><td>you</td><td>your</td><td>yours</td><td>yourself</td></tr>
        <tr><td>he</td><td>him</td><td>his</td><td>his</td><td>himself</td></tr>
        <tr><td>she</td><td>her</td><td>her</td><td>hers</td><td>herself</td></tr>
        <tr><td>it</td><td>it</td><td>its</td><td>its</td><td>itself</td></tr>
        <tr><td>we</td><td>us</td><td>our</td><td>ours</td><td>ourselves</td></tr>
        <tr><td>they</td><td>them</td><td>their</td><td>theirs</td><td>themselves</td></tr>
      </table>
      <ul>
        <li><em>This is my book. It's mine.</em> (C'est le mien.)</li>
        <li>Le possessif s'accorde avec le <strong>possesseur</strong> : <em>Tom and his sister</em> ; <em>Lucy and her brother</em>.</li>
        <li>Réfléchi : <em>She hurt herself.</em> (Elle s'est fait mal.)</li>
      </ul>
      <h4>Les mots interrogatifs</h4>
      <p><em>who</em> (qui), <em>what</em> (quoi, que), <em>where</em> (où), <em>when</em> (quand), <em>why</em> (pourquoi ; réponse avec <em>because</em>), <em>which</em> (lequel, quel parmi un choix), <em>how</em> (comment), <em>how old</em> (quel âge), <em>how much</em> (combien, prix), <em>whose</em> (à qui).</p>
    `},
    {id: "situer", title: "Se situer dans l'espace et dans le temps", content: `
      <h4>Les prépositions de lieu</h4>
      <ul>
        <li><em>in</em> (dans), <em>on</em> (sur), <em>under</em> (sous), <em>above</em> (au-dessus de), <em>behind</em> (derrière), <em>in front of</em> (devant), <em>next to</em> (à côté de), <em>between</em> (entre), <em>opposite</em> (en face de), <em>near</em> (près de).</li>
        <li><em>The cat is under the table. The bank is opposite the station.</em></li>
      </ul>
      <h4>Demander et indiquer son chemin</h4>
      <ul>
        <li><em>Excuse me, where is the post office, please? How can I get to the museum?</em></li>
        <li><em>Go straight on</em> (allez tout droit), <em>turn left / turn right</em> (tournez à gauche / à droite), <em>take the first street on the left</em>, <em>it's on your right</em>, <em>at the corner</em> (au coin), <em>cross the street</em> (traversez).</li>
      </ul>
      <h4>Dire l'heure</h4>
      <ul>
        <li><em>What time is it? It's seven o'clock.</em> (7 h)</li>
        <li><em>half past seven</em> (7 h 30), <em>quarter past seven</em> (7 h 15), <em>quarter to eight</em> (7 h 45), <em>ten past three</em> (3 h 10), <em>twenty to four</em> (3 h 40).</li>
        <li><em>a.m.</em> = le matin, <em>p.m.</em> = l'après-midi et le soir : <em>3 p.m.</em> = 15 h.</li>
      </ul>
      <h4>Les prépositions de temps</h4>
      <table>
        <tr><th>Préposition</th><th>Emploi</th><th>Exemples</th></tr>
        <tr><td><strong>at</strong></td><td>heure, moment précis</td><td><em>at 8 o'clock, at night, at the weekend</em></td></tr>
        <tr><td><strong>on</strong></td><td>jour, date</td><td><em>on Monday, on 14th July, on my birthday</em></td></tr>
        <tr><td><strong>in</strong></td><td>mois, saison, année, partie de journée</td><td><em>in May, in winter, in 2027, in the morning</em></td></tr>
      </table>
      <h4>Les dates</h4>
      <p>On écrit <em>Monday, 12th March</em> et on lit <em>Monday the twelfth of March</em>. Les jours et les mois prennent une <strong>majuscule</strong>. Nombres ordinaux : <em>first (1st), second (2nd), third (3rd), fourth (4th), fifth, twelfth, twentieth, twenty-first</em>. Les années : 2027 se lit <em>twenty twenty-seven</em>.</p>
      <h4>Les saisons et la météo</h4>
      <p><em>spring</em> (printemps), <em>summer</em>, <em>autumn</em> (en américain <em>fall</em>), <em>winter</em>. <em>What's the weather like? It's sunny, cloudy, windy, rainy, snowy. It's hot / cold.</em></p>
      <h4>Les marqueurs temporels</h4>
      <ul>
        <li>Passé : <em>yesterday, last month, two days ago</em>.</li>
        <li>Présent : <em>now, today, at the moment, every day</em>.</li>
        <li>Futur : <em>tomorrow, next week, in two years</em>.</li>
      </ul>
      <h4>Piège</h4>
      <p>On dit <em>in the morning</em> mais <em>at night</em> et <em>on Monday morning</em>.</p>
      <h4>Exemple de dialogue</h4>
      <p><em>Excuse me, is there a bank near here? Yes, go straight on, take the second street on the right. The bank is next to the cinema, opposite the park.</em> (Pardon, y a-t-il une banque près d'ici ? Oui, allez tout droit, prenez la deuxième rue à droite...)</p>
    `},
    {id: "opinion-connecteurs", title: "Donner son avis et relier ses idées", content: `
      <h4>Exprimer son opinion</h4>
      <ul>
        <li><em>I think (that)...</em> (je pense que), <em>I believe...</em> (je crois que), <em>In my opinion...</em> (à mon avis), <em>For me...</em></li>
        <li><em>I agree with you.</em> (Je suis d'accord avec toi.) / <em>I disagree. I don't agree.</em> (attention : pas de « I am agree »).</li>
        <li>Demander l'avis : <em>What do you think about it? What's your opinion?</em></li>
      </ul>
      <h4>Exprimer ses goûts</h4>
      <p>Du plus positif au plus négatif : <em>I love / I really like / I like / I don't mind</em> (ça m'est égal) <em>/ I don't like / I hate</em>. <em>My favourite sport is basketball.</em> <em>I prefer reading to watching TV.</em> (Je préfère lire plutôt que regarder la télé.)</p>
      <h4>Les adjectifs pour juger</h4>
      <p>Positifs : <em>great, amazing, funny, interesting, exciting, cool, delicious</em>. Négatifs : <em>boring</em> (ennuyeux), <em>awful</em> (affreux), <em>scary</em> (effrayant), <em>disgusting</em> (dégoûtant). Attention : <em>I'm bored</em> (je m'ennuie) et <em>It's boring</em> (c'est ennuyeux).</p>
      <h4>Justifier</h4>
      <p><em>because</em> (parce que) : <em>I like English because it's useful.</em> Pour demander : <em>Why?</em></p>
      <h4>Les connecteurs</h4>
      <table>
        <tr><th>Rôle</th><th>Mots</th></tr>
        <tr><td>Ajouter</td><td><em>and, also, too</em> (en fin de phrase)</td></tr>
        <tr><td>Opposer</td><td><em>but</em> (mais), <em>however</em> (cependant), <em>whereas</em> (alors que), <em>or</em> (ou)</td></tr>
        <tr><td>Conséquence</td><td><em>so</em> (donc)</td></tr>
        <tr><td>Exemple</td><td><em>for example, like</em> (comme)</td></tr>
        <tr><td>Chronologie</td><td><em>first, then, after that, finally</em></td></tr>
      </table>
      <p>Exemple : <em>I like cities, whereas my sister prefers the countryside. However, we both love the beach, so we often go to Brighton.</em></p>
      <h4>Nuancer</h4>
      <p><em>maybe / perhaps</em> (peut-être), <em>really, so, completely, almost</em> (presque), <em>quite</em> (assez) : <em>It was really funny. The film was quite long.</em></p>
      <h4>Rapporter les paroles de quelqu'un</h4>
      <p>Discours direct : <em>Tom says: "I'm hungry."</em> Discours indirect : <em>Tom says (that) he is hungry.</em> On change le pronom (I devient he).</p>
      <h4>Exprimer une hypothèse simple</h4>
      <p><em>If it rains, we'll stay at home.</em> (S'il pleut, nous resterons à la maison.) Jamais de <em>will</em> juste après <em>if</em>.</p>
      <h4>À l'oral comme à l'écrit</h4>
      <p>Au contrôle, on attend des phrases complètes, avec au moins une opinion, une justification avec <em>because</em> et des connecteurs variés.</p>
      <h4>Exemple de production</h4>
      <p><em>In my opinion, school uniforms are a good idea because everybody looks the same. However, I think they are expensive.</em> (À mon avis, l'uniforme est une bonne idée parce que tout le monde se ressemble. Cependant, je pense qu'il coûte cher.)</p>
    `},
    {id: "portrait-quotidien", title: "Portrait, émotions et vie quotidienne", content: `
      <h4>Se décrire et décrire quelqu'un</h4>
      <ul>
        <li><em>He's tall / short / of medium height. She's slim.</em> (mince)</li>
        <li><em>She has got long curly hair.</em> (cheveux longs et bouclés) ; <em>straight</em> (raides), <em>fair / blond, dark, red hair</em> ; <em>He has got blue eyes, freckles</em> (taches de rousseur), <em>glasses</em> (lunettes), <em>a beard</em> (barbe).</li>
        <li>Ordre : taille, puis forme, puis couleur : <em>long brown hair</em>.</li>
        <li><em>What does he look like?</em> = À quoi ressemble-t-il ? (physique). <em>What is he like?</em> = Comment est-il ? (caractère).</li>
      </ul>
      <h4>Le caractère</h4>
      <p><em>kind</em> (gentil), <em>friendly</em> (sympathique), <em>funny</em> (drôle), <em>shy</em> (timide), <em>brave</em> (courageux), <em>clever</em> (intelligent), <em>lazy</em> (paresseux), <em>bossy</em> (autoritaire), <em>generous, curious, patient</em>.</p>
      <h4>Les émotions</h4>
      <p><em>I feel happy, sad, angry</em> (en colère), <em>scared</em> (effrayé), <em>excited</em> (impatient, enthousiaste), <em>worried</em> (inquiet), <em>proud</em> (fier), <em>tired</em> (fatigué), <em>nervous</em>. <em>How do you feel? I feel great!</em></p>
      <h4>La routine quotidienne</h4>
      <ul>
        <li><em>I wake up at 7, I get up, I have a shower, I get dressed, I have breakfast, I brush my teeth, I go to school.</em></li>
        <li><em>In the evening I do my homework, I have dinner and I go to bed at 9.30.</em></li>
        <li>Les repas : <em>breakfast</em> (petit-déjeuner), <em>lunch</em> (déjeuner), <em>dinner</em> (dîner).</li>
      </ul>
      <h4>La maison</h4>
      <p><em>the kitchen</em> (cuisine), <em>the living room</em> (salon), <em>the bedroom</em> (chambre), <em>the bathroom</em>, <em>the garden</em>, <em>upstairs / downstairs</em> (en haut / en bas). <em>There is a sofa in the living room. There are two bedrooms.</em></p>
      <h4>L'école et les loisirs</h4>
      <ul>
        <li>Matières : <em>Maths, English, French, History, Geography, Science, Art, Music, PE</em> (EPS). Toujours avec une majuscule.</li>
        <li>Au Royaume-Uni, les élèves portent souvent un <strong>uniforme</strong> ; on est en <em>Year 8</em> à l'âge de la 5e. La pause du midi : <em>lunch break</em>.</li>
        <li>Loisirs : <em>play football / the guitar</em> (sport : pas d'article ; instrument : <em>the</em>), <em>go swimming, go shopping, do judo, watch films, read comics, play video games</em>.</li>
      </ul>
      <h4>La famille et les amis</h4>
      <p><em>my parents, my stepfather</em> (beau-père), <em>my cousin, my best friend</em>. <em>I get on well with my brother.</em> (Je m'entends bien avec mon frère.)</p>
      <h4>Exemple de portrait</h4>
      <p><em>My best friend is called Lily. She's twelve. She's tall and she's got long red hair and green eyes. She's funny and kind, but a bit shy. She loves drawing and she plays the violin.</em></p>
    `},
    {id: "royaume-uni", title: "Le Royaume-Uni : nations, villes et traditions", content: `
      <h4>Un royaume, quatre nations</h4>
      <p>Le <strong>Royaume-Uni</strong> (<em>the United Kingdom</em>, UK) réunit quatre nations :</p>
      <table>
        <tr><th>Nation</th><th>Capitale</th><th>Symbole</th></tr>
        <tr><td>England (Angleterre)</td><td>London</td><td>la rose, croix de saint Georges</td></tr>
        <tr><td>Scotland (Écosse)</td><td>Edinburgh</td><td>le chardon, croix de saint André</td></tr>
        <tr><td>Wales (pays de Galles)</td><td>Cardiff</td><td>le poireau, la jonquille, le dragon rouge</td></tr>
        <tr><td>Northern Ireland (Irlande du Nord)</td><td>Belfast</td><td>le trèfle (shamrock)</td></tr>
      </table>
      <p><strong>Great Britain</strong> désigne l'île qui comprend l'Angleterre, l'Écosse et le pays de Galles. Le drapeau du Royaume-Uni s'appelle l'<strong>Union Jack</strong> : il combine les croix de saint Georges, saint André et saint Patrick. La capitale du Royaume-Uni est <strong>Londres</strong>.</p>
      <h4>Les institutions</h4>
      <p>Le Royaume-Uni est une <strong>monarchie constitutionnelle</strong>. Le roi <strong>Charles III</strong> règne depuis 2022, après sa mère <strong>Elizabeth II</strong> (règne de 1952 à 2022, le plus long de l'histoire britannique). Le pouvoir est exercé par le <strong>Premier ministre</strong> et le <strong>Parlement</strong> à Westminster. La monnaie est la <strong>livre sterling</strong> (£).</p>
      <h4>Londres</h4>
      <p>Lieux célèbres : <em>Big Ben</em> (la cloche de la tour du palais de Westminster), <em>Buckingham Palace</em> (résidence du roi, relève de la garde), <em>the Tower of London</em> (joyaux de la Couronne), <em>Tower Bridge</em>, <em>the London Eye</em>, la Tamise (<em>the Thames</em>), le métro appelé <em>the Tube</em>, les bus rouges à impériale (<em>double-decker</em>) et les taxis noirs (<em>black cabs</em>).</p>
      <h4>Les paysages</h4>
      <p>Les <em>Highlands</em> écossais et le lac du Loch Ness (et sa légende de Nessie), le <strong>Ben Nevis</strong>, plus haut sommet (1 345 m), les falaises blanches de Douvres, le site préhistorique de <strong>Stonehenge</strong>, les montagnes du pays de Galles (Snowdonia).</p>
      <h4>Fêtes et traditions</h4>
      <ul>
        <li><em>Bonfire Night</em> (<em>Guy Fawkes Night</em>), le <strong>5 novembre</strong> : feux de joie et feux d'artifice, en souvenir de l'échec d'un complot contre le roi et le Parlement en 1605.</li>
        <li><em>Saint Patrick's Day</em> (17 mars), <em>Burns Night</em> en Écosse (25 janvier), <em>Halloween</em> (31 octobre), <em>Christmas</em> avec le discours du souverain et le <em>Christmas pudding</em>, <em>Boxing Day</em> (26 décembre), <em>Pancake Day</em>.</li>
        <li>Le <em>tea time</em>, le <em>full English breakfast</em>, le <em>fish and chips</em>.</li>
      </ul>
      <h4>Les langues</h4>
      <p>On parle anglais partout, mais aussi le <strong>gallois</strong> (Welsh) au pays de Galles, où les panneaux sont bilingues, et le <strong>gaélique écossais</strong>. L'anglais britannique diffère parfois de l'américain : <em>flat / apartment</em>, <em>biscuit / cookie</em>, <em>holiday / vacation</em>, <em>football / soccer</em>.</p>
      <h4>Sport</h4>
      <p>Le football, le rugby, le cricket et le tennis (tournoi de <strong>Wimbledon</strong>) sont nés ou ont été codifiés au Royaume-Uni.</p>
    `}
  ],
  periods: [
    {"id":"p1","label":"Chapitre 1 : Portrait et quotidien","dates":"Sep–Oct","themeIds":["portrait-quotidien","presents"]},
    {"id":"p2","label":"Chapitre 2 : Raconter le passé","dates":"Nov–Déc","themeIds":["preterit"]},
    {"id":"p3","label":"Chapitre 3 : Lieux et rythmes","dates":"Jan","themeIds":["situer","noms-pronoms"]},
    {"id":"p4","label":"Chapitre 4 : Règles et conseils","dates":"Fév–Mars","themeIds":["modaux","comparer"]},
    {"id":"p5","label":"Chapitre 5 : Projets et opinions","dates":"Avr","themeIds":["futur","opinion-connecteurs"]},
    {"id":"p6","label":"Chapitre 6 : Le Royaume-Uni","dates":"Mai–Juin","themeIds":["royaume-uni"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["presents","preterit","futur","modaux","comparer","noms-pronoms","situer","opinion-connecteurs","portrait-quotidien","royaume-uni"]}
  ]
};
