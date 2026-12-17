// Anglais 6e (programme de langues vivantes du collège, BO n° 22 du 29 mai 2025, applicable en 6e depuis la rentrée 2025 ; niveau A1 vers A1+/A2)
COURS["anglais-6e"] = {
  label: "Anglais 6e",
  shortLabel: "Anglais",
  icon: "🇬🇧",
  level: "6e",
  color: "emc",
  cardClass: "emc",
  themeClass: "emc-theme",
  badgeClass: "badge-cm2-e",
  desc: "Se présenter, be et have got, présent simple et be + -ing, can, monde anglophone",
  themes: [
    {id: "se-presenter", title: "Se présenter, l'alphabet et les nombres", content: `
      <h4>Saluer et se présenter</h4>
      <ul>
        <li><em>Hello! / Hi!</em> : Bonjour ! / Salut ! ; <em>Good morning</em> (le matin), <em>Good afternoon</em> (l'après-midi), <em>Good evening</em> (le soir) ; <em>Goodbye! / Bye! / See you!</em> : Au revoir ! / À plus !</li>
        <li><em>What's your name?</em> : Comment t'appelles-tu ? → <em>My name is Tom. / I'm Tom.</em></li>
        <li><em>How old are you?</em> : Quel âge as-tu ? → <em>I'm eleven (years old).</em> Attention : en anglais on <strong>est</strong> son âge, on ne l'a pas. Ne dis jamais « I have eleven ».</li>
        <li><em>Where are you from?</em> : D'où viens-tu ? → <em>I'm from France. I'm French.</em></li>
        <li><em>Where do you live?</em> : Où habites-tu ? → <em>I live in Lyon.</em></li>
        <li><em>How are you?</em> : Comment vas-tu ? → <em>I'm fine, thank you. And you?</em></li>
        <li><em>Nice to meet you!</em> : Enchanté(e) !</li>
      </ul>

      <h4>Pays et nationalités</h4>
      <p>Les noms de pays et de nationalités prennent toujours une <strong>majuscule</strong> en anglais : <em>England / English, Scotland / Scottish, Wales / Welsh, Ireland / Irish, the USA / American, Canada / Canadian, Australia / Australian, India / Indian, France / French, Spain / Spanish, Germany / German</em>. Les langues aussi : <em>I speak English.</em></p>

      <h4>L'alphabet et l'épellation</h4>
      <p>Pour épeler : <em>How do you spell it?</em> (Comment ça s'écrit ?). Lettres pièges : <strong>A</strong> se dit [eɪ] comme dans « hey », <strong>E</strong> se dit [i:] comme « i », <strong>I</strong> se dit [aɪ] comme « aïe », <strong>G</strong> [dʒi:], <strong>J</strong> [dʒeɪ], <strong>R</strong> [ɑ:], <strong>W</strong> « double-you », <strong>Y</strong> « ouaille ». Deux lettres identiques : <em>double</em> (Emma : E, double M, A).</p>

      <h4>Les nombres</h4>
      <ul>
        <li>1 à 12 : <em>one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve</em>.</li>
        <li>13 à 19 se terminent par <strong>-teen</strong> : <em>thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen</em>.</li>
        <li>Les dizaines se terminent par <strong>-ty</strong> : <em>twenty, thirty, forty</em> (sans u !), <em>fifty, sixty, seventy, eighty, ninety</em>, <em>a hundred</em> (100).</li>
        <li>Pour les nombres composés, on met un tiret : <em>twenty-one</em> (21), <em>forty-five</em> (45), <em>ninety-nine</em> (99).</li>
        <li>Prononciation : on accentue la fin dans <em>thirTEEN</em> et le début dans <em>THIRty</em>, ce qui permet de ne pas confondre 13 et 30.</li>
      </ul>
      <p>Pour les numéros de téléphone, on dit chiffre par chiffre ; 0 se dit souvent « oh ».</p>

      <h4>Consignes de classe utiles</h4>
      <p><em>Listen!</em> (Écoute), <em>Repeat!</em> (Répète), <em>Open your book.</em> (Ouvre ton livre), <em>Can I go to the toilet, please?</em>, <em>I don't understand.</em> (Je ne comprends pas), <em>Can you repeat, please?</em>, <em>How do you say « trousse » in English?</em> → <em>pencil case</em>.</p>
      <p><strong>En contrôle</strong> : savoir se présenter en quelques phrases complètes, épeler son nom, écrire des nombres en lettres.</p>
    `},
    {id: "be-have-got", title: "Les verbes be et have got, se décrire", content: `
      <h4>Le verbe be (être) au présent</h4>
      <table>
        <tr><th>Forme pleine</th><th>Forme contractée</th><th>Négation</th></tr>
        <tr><td>I am</td><td>I'm</td><td>I'm not</td></tr>
        <tr><td>you are</td><td>you're</td><td>you aren't</td></tr>
        <tr><td>he / she / it is</td><td>he's / she's / it's</td><td>he isn't</td></tr>
        <tr><td>we / you / they are</td><td>we're / you're / they're</td><td>they aren't</td></tr>
      </table>
      <ul>
        <li><strong>Question</strong> : on inverse le sujet et le verbe : <em>Are you English?</em> (Es-tu anglais ?) <em>Is she twelve?</em></li>
        <li><strong>Réponse courte</strong> : <em>Yes, I am. / No, I'm not. Yes, she is. / No, she isn't.</em> On ne contracte pas dans une réponse courte affirmative (pas de « Yes, I'm »).</li>
        <li>Emplois particuliers : l'âge (<em>I'm 11</em>), les sensations (<em>I'm hungry</em> : j'ai faim ; <em>I'm thirsty</em> : j'ai soif ; <em>I'm cold</em> : j'ai froid ; <em>I'm scared</em> : j'ai peur).</li>
      </ul>

      <h4>Have got (avoir, posséder)</h4>
      <p>En anglais britannique, on utilise <strong>have got</strong> pour la possession, la famille, l'apparence.</p>
      <ul>
        <li>Affirmation : <em>I've got a cat.</em> (J'ai un chat.) <em>She's got blue eyes.</em> (Elle a les yeux bleus.) À la 3e personne : <strong>has got</strong> ('s got).</li>
        <li>Négation : <em>I haven't got a brother. He hasn't got a bike.</em></li>
        <li>Question : <em>Have you got a pet? Yes, I have. / No, I haven't.</em> <em>Has she got a sister? Yes, she has.</em></li>
      </ul>
      <p><strong>Piège</strong> : <em>he's</em> peut vouloir dire <em>he is</em> ou <em>he has</em>. Si <em>got</em> suit, c'est <em>has</em> : <em>He's got a dog</em> = il a un chien ; <em>He's tall</em> = il est grand. En anglais américain on dit plutôt <em>I have a cat / Do you have a cat?</em></p>

      <h4>Se décrire et décrire quelqu'un</h4>
      <ul>
        <li>Apparence avec <em>be</em> : <em>tall</em> (grand), <em>short</em> (petit), <em>thin / slim</em> (mince), <em>fat</em> (gros), <em>pretty</em> (jolie), <em>young / old</em>.</li>
        <li>Avec <em>have got</em> : <em>long / short hair</em>, <em>curly hair</em> (bouclés), <em>straight hair</em> (raides), <em>blond / brown / black / red hair</em>, <em>blue / green / brown eyes</em>, <em>glasses</em> (lunettes), <em>freckles</em> (taches de rousseur).</li>
        <li>Caractère : <em>funny</em> (drôle), <em>kind</em> (gentil), <em>shy</em> (timide), <em>clever</em> (intelligent), <em>lazy</em> (paresseux), <em>bossy</em> (autoritaire), <em>friendly</em> (sympa).</li>
      </ul>
      <p><strong>Règle de l'adjectif</strong> : il se place <strong>avant le nom</strong> et ne prend <strong>jamais de -s</strong> : <em>a black cat</em> (un chat noir), <em>two black cats</em>. <em>Hair</em> est singulier : <em>Her hair is long.</em></p>
      <p>Exemple : <em>This is my best friend. Her name is Lily. She's eleven. She's tall and she's got long red hair and green eyes. She's funny and kind.</em> : Voici ma meilleure amie. Elle s'appelle Lily. Elle a onze ans. Elle est grande, elle a de longs cheveux roux et les yeux verts. Elle est drôle et gentille.</p>
    `},
    {id: "famille-possessifs", title: "La famille, les pronoms et les possessifs", content: `
      <h4>Le vocabulaire de la famille</h4>
      <ul>
        <li><em>mother / mum</em> (mère, maman), <em>father / dad</em> (père, papa), <em>parents</em> (parents : attention, ce mot ne veut pas dire « la famille » en général), <em>brother</em> (frère), <em>sister</em> (sœur), <em>son</em> (fils), <em>daughter</em> (fille de quelqu'un).</li>
        <li><em>grandmother / granny</em>, <em>grandfather / grandpa</em>, <em>grandparents</em>, <em>uncle</em> (oncle), <em>aunt</em> (tante), <em>cousin</em> (cousin ou cousine), <em>twins</em> (jumeaux).</li>
        <li><em>stepfather / stepmother</em> (beau-père, belle-mère dans une famille recomposée), <em>half-brother</em> (demi-frère), <em>an only child</em> (un enfant unique), <em>pet</em> (animal de compagnie).</li>
      </ul>

      <h4>Les pronoms personnels</h4>
      <table>
        <tr><th>Sujet</th><th>Complément</th><th>Adjectif possessif</th></tr>
        <tr><td>I (je)</td><td>me</td><td>my (mon, ma, mes)</td></tr>
        <tr><td>you (tu)</td><td>you</td><td>your (ton, ta, tes)</td></tr>
        <tr><td>he (il, garçon)</td><td>him</td><td>his (son, sa, ses : à lui)</td></tr>
        <tr><td>she (elle, fille)</td><td>her</td><td>her (son, sa, ses : à elle)</td></tr>
        <tr><td>it (il, elle : objet, animal)</td><td>it</td><td>its</td></tr>
        <tr><td>we (nous)</td><td>us</td><td>our (notre, nos)</td></tr>
        <tr><td>you (vous)</td><td>you</td><td>your (votre, vos)</td></tr>
        <tr><td>they (ils, elles)</td><td>them</td><td>their (leur, leurs)</td></tr>
      </table>
      <ul>
        <li><em>I</em> s'écrit <strong>toujours en majuscule</strong>.</li>
        <li>Le pronom complément se place après le verbe ou une préposition : <em>I love him.</em> (Je l'aime.) <em>Look at me!</em> (Regarde-moi !)</li>
      </ul>

      <h4>Le grand piège : his ou her ?</h4>
      <p>En français, « sa » ou « son » s'accorde avec l'objet possédé. En anglais, le possessif dépend du <strong>possesseur</strong> : <em>his</em> si c'est un garçon ou un homme, <em>her</em> si c'est une fille ou une femme.</p>
      <ul>
        <li><em>Tom and his sister</em> : Tom et sa sœur.</li>
        <li><em>Emma and her brother</em> : Emma et son frère.</li>
        <li>Le possessif est invariable : <em>my brother, my sisters</em>.</li>
      </ul>

      <h4>Le génitif 's (cas possessif)</h4>
      <p>Pour dire « le ... de quelqu'un », on met le <strong>possesseur d'abord</strong>, puis <strong>'s</strong>, puis l'objet possédé, <strong>sans article</strong>.</p>
      <ul>
        <li><em>Paul's dog</em> : le chien de Paul.</li>
        <li><em>my mother's car</em> : la voiture de ma mère.</li>
        <li>Après un pluriel en -s, on met seulement l'apostrophe : <em>my parents' house</em> (la maison de mes parents).</li>
        <li><em>Whose bag is it? It's Sam's.</em> : À qui est ce sac ? C'est celui de Sam.</li>
      </ul>
      <p><strong>Pièges</strong> : ne pas confondre <em>its</em> (possessif) et <em>it's</em> (= it is) ; ne pas écrire « the dog of Paul ».</p>
      <p>Exemple : <em>Have you got any brothers or sisters? Yes, I've got one sister. Her name is Chloe. My dad's name is Mark.</em> : As-tu des frères et sœurs ? Oui, j'ai une sœur. Elle s'appelle Chloe. Mon père s'appelle Mark.</p>
    `},
    {id: "pluriels-there-is", title: "Pluriels, articles, There is / There are, la maison", content: `
      <h4>Le pluriel des noms</h4>
      <ul>
        <li>Règle générale : on ajoute <strong>-s</strong> : <em>a book → two books</em>.</li>
        <li>Après s, ss, sh, ch, x : <strong>-es</strong> : <em>bus → buses, glass → glasses, box → boxes, watch → watches</em>.</li>
        <li>Consonne + y → <strong>-ies</strong> : <em>baby → babies, city → cities</em> ; mais voyelle + y → -s : <em>boy → boys, day → days</em>.</li>
        <li>Certains noms en -f / -fe → <strong>-ves</strong> : <em>knife → knives, wolf → wolves, leaf → leaves</em>.</li>
        <li><strong>Pluriels irréguliers</strong> à apprendre par cœur : <em>man → men, woman → women, child → children, person → people, foot → feet, tooth → teeth, mouse → mice, sheep → sheep, fish → fish</em>.</li>
      </ul>
      <p>Prononciation du -s : [s] (<em>books</em>), [z] (<em>dogs</em>), [ɪz] (<em>buses, boxes</em>).</p>

      <h4>Les articles et les démonstratifs</h4>
      <ul>
        <li><em>a</em> devant un son consonne (<em>a cat, a uniform</em>), <em>an</em> devant un son voyelle (<em>an apple, an hour</em>).</li>
        <li><em>the</em> : le, la, les, pour quelque chose de précis. Pas d'article pour une généralité : <em>I like cats.</em> (J'aime les chats.)</li>
        <li><em>this</em> (ce...ci, proche) → pluriel <em>these</em> ; <em>that</em> (ce...là, loin) → pluriel <em>those</em>. <em>This is my room. These are my posters.</em></li>
      </ul>

      <h4>There is / There are (il y a)</h4>
      <ul>
        <li><em>There is</em> (<em>there's</em>) + singulier : <em>There's a bed in my bedroom.</em> (Il y a un lit dans ma chambre.)</li>
        <li><em>There are</em> + pluriel : <em>There are two windows.</em> (Il y a deux fenêtres.)</li>
        <li>Négation : <em>There isn't a TV. There aren't any chairs.</em></li>
        <li>Question : <em>Is there a garden? Yes, there is. / Are there any shops? No, there aren't.</em></li>
        <li><em>How many rooms are there?</em> : Combien de pièces y a-t-il ?</li>
      </ul>

      <h4>La maison et les prépositions de lieu</h4>
      <p>Pièces : <em>kitchen</em> (cuisine), <em>living room</em> (salon), <em>bedroom</em> (chambre), <em>bathroom</em> (salle de bains), <em>toilet</em>, <em>garden</em> (jardin), <em>upstairs / downstairs</em> (en haut / en bas). Meubles : <em>bed, desk</em> (bureau), <em>chair, table, wardrobe</em> (armoire), <em>shelf</em> (étagère), <em>sofa</em>.</p>
      <ul>
        <li><em>in</em> (dans), <em>on</em> (sur), <em>under</em> (sous), <em>next to</em> (à côté de), <em>between</em> (entre), <em>in front of</em> (devant), <em>behind</em> (derrière), <em>above</em> (au-dessus de), <em>opposite</em> (en face de).</li>
        <li><em>The cat is under the bed. My lamp is on my desk, between the computer and the books.</em></li>
      </ul>
      <p><strong>Piège</strong> : ne pas confondre <em>there are</em> (il y a) et <em>they are</em> (ils sont). Et le pluriel ne touche jamais l'adjectif : <em>three big houses</em>.</p>
      <p>Culture : beaucoup de familles britanniques habitent une <em>terraced house</em> (maison mitoyenne en rangée) ou une <em>semi-detached house</em>, souvent avec un petit jardin à l'arrière.</p>
    `},
    {id: "present-simple", title: "Le présent simple et la routine quotidienne", content: `
      <h4>À quoi sert le présent simple ?</h4>
      <p>Il exprime les <strong>habitudes</strong>, la <strong>routine</strong>, les <strong>goûts</strong> et les <strong>vérités générales</strong>. Exemple : <em>I get up at 7 every day.</em> (Je me lève à 7 h tous les jours.)</p>

      <h4>Formation</h4>
      <ul>
        <li>Affirmation : base verbale pour toutes les personnes, <strong>sauf he / she / it : on ajoute -s</strong>. <em>I play, you play, he plays, she plays, we play, they play.</em></li>
        <li>Orthographe : <em>watch → watches, go → goes, do → does, wash → washes</em> ; consonne + y → -ies : <em>study → studies</em> ; mais <em>play → plays</em>. <em>Have → has</em>.</li>
        <li>Négation : <strong>don't</strong> (do not) ou <strong>doesn't</strong> (does not, avec he, she, it) + base verbale <strong>sans -s</strong> : <em>I don't like fish. She doesn't like fish.</em></li>
        <li>Question : <strong>Do / Does</strong> + sujet + base verbale : <em>Do you play tennis? Does he live in London?</em> Réponses courtes : <em>Yes, I do. / No, he doesn't.</em></li>
        <li>Questions avec mot interrogatif : <em>What time do you get up? Where does she live?</em></li>
      </ul>
      <p><strong>Pièges fréquents</strong> : oublier le -s à la 3e personne (<em>he play</em> est faux) ; mettre deux fois le -s (<em>she doesn't plays</em> est faux, le -s est déjà sur <em>does</em>).</p>

      <h4>La routine quotidienne</h4>
      <ul>
        <li><em>wake up</em> (se réveiller), <em>get up</em> (se lever), <em>have a shower</em> (prendre une douche), <em>get dressed</em> (s'habiller), <em>brush my teeth</em> (me brosser les dents), <em>have breakfast</em> (prendre le petit-déjeuner), <em>go to school</em> (aller à l'école), <em>have lunch</em> (déjeuner), <em>do my homework</em> (faire mes devoirs), <em>have dinner</em> (dîner), <em>go to bed</em> (aller au lit).</li>
        <li><em>by bus</em> (en bus), <em>by car</em>, <em>on foot</em> (à pied).</li>
      </ul>

      <h4>Les adverbes de fréquence</h4>
      <p><em>always</em> (toujours, 100 %), <em>usually</em> (d'habitude), <em>often</em> (souvent), <em>sometimes</em> (parfois), <em>rarely</em> (rarement), <em>never</em> (jamais, 0 %).</p>
      <ul>
        <li>Ils se placent <strong>avant le verbe</strong> : <em>I often play football.</em></li>
        <li>Mais <strong>après be</strong> : <em>I am never late.</em> (Je ne suis jamais en retard.)</li>
        <li>Autres expressions, en fin de phrase : <em>every day</em> (tous les jours), <em>on Mondays</em> (le lundi), <em>at the weekend</em> (le week-end), <em>once a week</em> (une fois par semaine).</li>
      </ul>

      <h4>Exprimer ses goûts</h4>
      <p><em>I love / I like / I don't like / I hate</em> + nom ou verbe en <strong>-ing</strong> : <em>I like reading. She hates swimming. I don't mind cooking</em> (ça ne me dérange pas). <em>What's your favourite sport?</em></p>
      <p>Exemple : <em>On weekdays, Jack gets up at seven. He usually has cereal for breakfast and he goes to school by bus. He never does his homework on Fridays!</em> : En semaine, Jack se lève à sept heures. D'habitude il mange des céréales au petit-déjeuner et il va à l'école en bus. Il ne fait jamais ses devoirs le vendredi !</p>
    `},
    {id: "be-ing", title: "Le présent en be + -ing", content: `
      <h4>À quoi sert be + -ing ?</h4>
      <p>Il décrit une action <strong>en train de se dérouler</strong> au moment où l'on parle, ou ce que l'on voit sur une image. Exemple : <em>Look! The baby is sleeping.</em> (Regarde ! Le bébé est en train de dormir.)</p>

      <h4>Formation</h4>
      <p><strong>be conjugué (am, is, are) + verbe + -ing</strong>.</p>
      <ul>
        <li>Affirmation : <em>I'm reading. She's playing. They're eating.</em></li>
        <li>Négation : <em>I'm not watching TV. He isn't sleeping. We aren't working.</em></li>
        <li>Question : on inverse be et le sujet : <em>Are you listening? Is it raining? What are you doing?</em> (Qu'est-ce que tu fais ?)</li>
        <li>Réponses courtes : <em>Yes, I am. / No, she isn't.</em></li>
      </ul>

      <h4>Orthographe du -ing</h4>
      <ul>
        <li>Cas général : <em>play → playing, read → reading</em>.</li>
        <li>e muet final disparaît : <em>write → writing, dance → dancing, make → making</em>.</li>
        <li>Verbe court terminé par consonne + voyelle + consonne : on <strong>double la consonne</strong> : <em>swim → swimming, run → running, sit → sitting, get → getting</em>.</li>
        <li><em>lie → lying</em> (être allongé).</li>
      </ul>

      <h4>Présent simple ou be + -ing ?</h4>
      <table>
        <tr><th>Présent simple</th><th>be + -ing</th></tr>
        <tr><td>habitude, routine</td><td>action en cours maintenant</td></tr>
        <tr><td><em>every day, usually, often, never, on Sundays</em></td><td><em>now, right now, at the moment, Look!, Listen!</em></td></tr>
        <tr><td><em>I play football on Saturdays.</em> (Je joue au foot le samedi.)</td><td><em>I'm playing football now.</em> (Je suis en train de jouer au foot.)</td></tr>
      </table>
      <p><strong>Verbes d'état</strong> : certains verbes ne se mettent presque jamais en be + -ing car ils ne décrivent pas une action : <em>like, love, hate, want, know, understand, need</em>. On dit <em>I want a sandwich now</em>, pas « I'm wanting ».</p>

      <h4>Décrire une image</h4>
      <p><em>In this picture, I can see a park. There are three children. A boy is riding a bike, two girls are playing with a dog. It's sunny.</em> : Sur cette image, je vois un parc. Il y a trois enfants. Un garçon fait du vélo, deux filles jouent avec un chien. Il fait beau.</p>
      <p>Expressions utiles : <em>in the foreground</em> (au premier plan), <em>in the background</em> (à l'arrière-plan), <em>on the left / on the right</em>.</p>

      <h4>Au téléphone ou en message</h4>
      <p><em>Where are you? I'm waiting for the bus. What are you doing? I'm doing my homework.</em> : Où es-tu ? J'attends le bus. Que fais-tu ? Je fais mes devoirs.</p>
      <p>Au niveau A1+, be + -ing sert aussi pour un projet très proche et organisé : <em>I'm visiting my granny tomorrow.</em> (Je rends visite à ma mamie demain.)</p>
      <p><strong>Pièges</strong> : ne pas oublier <em>be</em> (<em>I playing</em> est faux) ; ne pas oublier le -ing (<em>I'm play</em> est faux).</p>
    `},
    {id: "can-imperatif", title: "Can, must et l'impératif : capacités, permissions, règles", content: `
      <h4>Can / can't : la capacité</h4>
      <p><em>can</em> (pouvoir, savoir faire) est un <strong>modal</strong> : il ne change jamais (pas de -s), il est suivi de la <strong>base verbale sans to</strong>.</p>
      <ul>
        <li>Affirmation : <em>I can swim. She can play the piano.</em> (pas « she cans », pas « can to swim »)</li>
        <li>Négation : <strong>can't</strong> (cannot) : <em>He can't dance.</em></li>
        <li>Question : <em>Can you ride a horse? Yes, I can. / No, I can't.</em></li>
        <li>Prononciation : dans <em>I can swim</em>, <em>can</em> est faible [kən] ; <em>can't</em> est long et accentué [kɑ:nt].</li>
      </ul>
      <p>Pour nuancer : <em>I can swim very well. I can sing a little. I can't cook at all</em> (pas du tout).</p>

      <h4>Can : la permission et la demande polie</h4>
      <ul>
        <li><em>Can I open the window, please?</em> : Est-ce que je peux ouvrir la fenêtre, s'il te plaît ?</li>
        <li><em>Can you help me?</em> : Peux-tu m'aider ?</li>
        <li><em>You can use my pen.</em> : Tu peux utiliser mon stylo.</li>
      </ul>

      <h4>Must / mustn't : l'obligation et l'interdiction (A1+)</h4>
      <ul>
        <li><em>You must wear a uniform.</em> : Tu dois porter un uniforme.</li>
        <li><em>You mustn't run in the corridors.</em> : Tu ne dois pas courir dans les couloirs (c'est interdit).</li>
        <li>Comme <em>can</em> : pas de -s, base verbale sans to.</li>
      </ul>

      <h4>L'impératif : donner un ordre, une consigne</h4>
      <ul>
        <li>Affirmatif : la <strong>base verbale seule</strong>, sans sujet : <em>Sit down! Open your books. Listen carefully.</em></li>
        <li>Négatif : <strong>Don't</strong> + base verbale : <em>Don't talk! Don't eat in class.</em></li>
        <li>Pour proposer de faire quelque chose ensemble : <strong>Let's</strong> + base verbale : <em>Let's play!</em> (Jouons !)</li>
        <li>Ajouter <em>please</em> rend l'ordre plus poli.</li>
      </ul>

      <h4>Want to et would like to : la volonté et le souhait</h4>
      <ul>
        <li><em>I want to be a vet.</em> : Je veux être vétérinaire.</li>
        <li><em>I'd like (I would like) a glass of water, please.</em> : Je voudrais un verre d'eau. C'est plus poli que <em>I want</em>.</li>
        <li><em>Would you like some cake? Yes, please. / No, thank you.</em></li>
      </ul>

      <h4>Activités et talents</h4>
      <p><em>swim</em> (nager), <em>ride a bike</em> (faire du vélo), <em>play the guitar</em> (jouer de la guitare : avec <em>the</em> pour un instrument), <em>play football</em> (sans <em>the</em> pour un sport), <em>draw</em> (dessiner), <em>sing</em>, <em>dance</em>, <em>cook</em>, <em>skate</em>, <em>juggle</em> (jongler), <em>speak Spanish</em>.</p>
      <p>Exemple : <em>Can your brother speak English? Yes, he can, but he can't speak German.</em> : Est-ce que ton frère sait parler anglais ? Oui, mais il ne sait pas parler allemand.</p>
    `},
    {id: "heure-dates", title: "L'heure, les jours, les mois, les dates et les fêtes", content: `
      <h4>Demander et dire l'heure</h4>
      <p><em>What time is it? / What's the time?</em> : Quelle heure est-il ?</p>
      <ul>
        <li>Heure pile : <em>It's three o'clock.</em> (3 h)</li>
        <li><em>It's half past three.</em> (3 h 30 : la moitié après 3)</li>
        <li><em>It's quarter past three.</em> (3 h 15) ; <em>It's quarter to four.</em> (3 h 45 : 4 h moins le quart)</li>
        <li><em>It's ten past three</em> (3 h 10) ; <em>It's twenty to four</em> (3 h 40 : 4 h moins 20).</li>
        <li><strong>past</strong> = après (de 1 à 30 minutes) ; <strong>to</strong> = avant (de 31 à 59 minutes).</li>
        <li>On peut aussi lire les chiffres : <em>It's three fifteen</em> (3 h 15).</li>
        <li>Les Britanniques comptent souvent sur 12 heures : <em>a.m.</em> (matin, de minuit à midi) et <em>p.m.</em> (après midi). 3 p.m. = 15 h. <em>Noon</em> = midi, <em>midnight</em> = minuit.</li>
        <li><em>At what time? At 8 o'clock.</em> : À quelle heure ? À 8 h. (préposition <strong>at</strong>)</li>
      </ul>

      <h4>Les jours de la semaine</h4>
      <p><em>Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday</em>, toujours avec une <strong>majuscule</strong>. Préposition <strong>on</strong> : <em>on Monday</em> (lundi), <em>on Mondays</em> (le lundi, chaque lundi). <em>Today</em> (aujourd'hui), <em>tomorrow</em> (demain), <em>yesterday</em> (hier).</p>

      <h4>Les mois et les saisons</h4>
      <p><em>January, February, March, April, May, June, July, August, September, October, November, December</em> (majuscule aussi). Préposition <strong>in</strong> : <em>in May</em>. Saisons : <em>spring</em> (printemps), <em>summer</em> (été), <em>autumn</em> (ou <em>fall</em> en américain), <em>winter</em>.</p>

      <h4>Les nombres ordinaux et les dates</h4>
      <ul>
        <li><em>1st first, 2nd second, 3rd third</em>, puis <strong>-th</strong> : <em>4th fourth, 5th fifth, 9th ninth, 12th twelfth, 20th twentieth, 21st twenty-first, 22nd twenty-second, 31st thirty-first</em>.</li>
        <li>Écrire la date : <em>Monday, 14th December</em> (britannique) ; lire : <em>Monday the fourteenth of December</em>.</li>
        <li><em>When's your birthday? It's on the 3rd of May.</em> (préposition <strong>on</strong> devant une date précise).</li>
        <li>Les années se lisent par paires : 1990 = <em>nineteen ninety</em> ; 2026 = <em>twenty twenty-six</em>.</li>
      </ul>

      <h4>Les fêtes du monde anglophone</h4>
      <ul>
        <li><strong>Halloween</strong> (31 octobre) : <em>trick or treat</em>, citrouilles (<em>pumpkins</em>), déguisements.</li>
        <li><strong>Bonfire Night / Guy Fawkes Night</strong> (5 novembre, Royaume-Uni) : feux d'artifice.</li>
        <li><strong>Thanksgiving</strong> (4e jeudi de novembre, États-Unis) : repas en famille avec la dinde.</li>
        <li><strong>Christmas</strong> : <em>Christmas Eve</em> (24 décembre), <em>Christmas Day</em> (25 : cadeaux apportés par <em>Father Christmas / Santa Claus</em>, <em>Christmas pudding</em>, <em>crackers</em>), <em>Boxing Day</em> (26). Œuvre célèbre : <em>A Christmas Carol</em> de Charles Dickens.</li>
        <li><strong>New Year's Day</strong> (1er janvier), <strong>Saint Patrick's Day</strong> (17 mars, fête de l'Irlande, couleur verte, trèfle), <strong>Easter</strong> (Pâques), <strong>Independence Day</strong> (4 juillet, États-Unis), <strong>Diwali</strong> (fête des lumières, Inde et communautés indiennes).</li>
      </ul>
      <p><strong>Pièges</strong> : <em>half past two</em> = 2 h 30 (et non 1 h 30) ; jours et mois avec majuscule ; <em>at</em> + heure, <em>on</em> + jour ou date, <em>in</em> + mois, saison ou année.</p>
    `},
    {id: "ecole", title: "L'école et les questions", content: `
      <h4>Le vocabulaire de l'école</h4>
      <ul>
        <li>Matières (<em>school subjects</em>) : <em>English, French, maths, science, history, geography, art</em> (arts plastiques), <em>music, PE</em> (EPS), <em>technology, German, Spanish</em>.</li>
        <li>Fournitures : <em>schoolbag</em> (cartable), <em>pencil case</em> (trousse), <em>pen</em> (stylo), <em>pencil</em> (crayon), <em>rubber</em> (gomme ; <em>eraser</em> en américain), <em>ruler</em> (règle), <em>scissors</em> (ciseaux), <em>glue stick</em> (bâton de colle), <em>exercise book</em> (cahier), <em>textbook</em> (manuel).</li>
        <li>Lieux et personnes : <em>classroom</em> (salle de classe), <em>playground</em> (cour), <em>canteen</em> (cantine), <em>library</em> (CDI, bibliothèque ; attention, faux ami : librairie = <em>bookshop</em>), <em>teacher</em> (professeur), <em>headteacher</em> (principal), <em>pupil</em> (élève).</li>
        <li><em>timetable</em> (emploi du temps), <em>break</em> (récréation), <em>homework</em> (devoirs, toujours singulier : <em>a lot of homework</em>).</li>
      </ul>

      <h4>Donner son avis</h4>
      <ul>
        <li><em>What's your favourite subject? My favourite subject is art.</em></li>
        <li><em>I like maths because it's interesting.</em> Adjectifs : <em>interesting, easy</em> (facile), <em>difficult</em>, <em>boring</em> (ennuyeux), <em>fun</em> (amusant), <em>useful</em> (utile).</li>
        <li><em>I'm good at English.</em> (Je suis bon en anglais.) <em>I'm bad at music.</em></li>
      </ul>

      <h4>Les mots interrogatifs</h4>
      <table>
        <tr><th>Mot</th><th>Sens</th><th>Exemple</th></tr>
        <tr><td>What</td><td>Que, quoi, quel</td><td><em>What's your favourite colour?</em></td></tr>
        <tr><td>Who</td><td>Qui</td><td><em>Who is your English teacher?</em></td></tr>
        <tr><td>Where</td><td>Où</td><td><em>Where is the canteen?</em></td></tr>
        <tr><td>When</td><td>Quand</td><td><em>When is your birthday?</em></td></tr>
        <tr><td>Why / Because</td><td>Pourquoi / Parce que</td><td><em>Why do you like science? Because it's fun.</em></td></tr>
        <tr><td>How</td><td>Comment</td><td><em>How do you go to school?</em></td></tr>
        <tr><td>How old / How many / How much</td><td>Quel âge / Combien (dénombrable) / Combien (prix, quantité)</td><td><em>How many pupils are there? How much is it?</em></td></tr>
        <tr><td>What time</td><td>À quelle heure</td><td><em>What time does school start?</em></td></tr>
        <tr><td>Whose</td><td>À qui</td><td><em>Whose pen is this?</em></td></tr>
      </table>
      <p>Ordre de la question : <strong>mot interrogatif + auxiliaire (be, do, does, can) + sujet + verbe</strong> : <em>Where do you live?</em></p>

      <h4>L'école au Royaume-Uni et aux États-Unis</h4>
      <ul>
        <li>Au Royaume-Uni, beaucoup d'élèves portent un <strong>uniforme</strong> (<em>blazer, tie</em> : cravate, <em>jumper</em> : pull). Les cours finissent vers 15 h 30. Les classes s'appellent <em>Year 7</em> (équivalent de la 6e), <em>Year 8</em>... On déjeune souvent d'un <em>packed lunch</em> apporté de chez soi. Les élèves sont répartis en <em>houses</em> (comme à Hogwarts dans <em>Harry Potter</em>).</li>
        <li>Aux États-Unis, l'équivalent de la 6e est le <em>6th grade</em> de la <em>middle school</em> ; pas d'uniforme en général ; le bus scolaire jaune (<em>school bus</em>) est célèbre ; les élèves ont des casiers (<em>lockers</em>).</li>
      </ul>
    `},
    {id: "nourriture", title: "La nourriture et les repas", content: `
      <h4>Le vocabulaire de la nourriture</h4>
      <ul>
        <li>Fruits : <em>apple</em> (pomme), <em>banana</em>, <em>orange</em>, <em>pear</em> (poire), <em>strawberry</em> (fraise), <em>grapes</em> (raisin).</li>
        <li>Légumes : <em>carrot</em>, <em>potato</em> (pomme de terre, pluriel <em>potatoes</em>), <em>tomato</em>, <em>peas</em> (petits pois), <em>beans</em> (haricots), <em>salad</em>.</li>
        <li>Autres : <em>bread</em> (pain), <em>butter</em> (beurre), <em>cheese</em> (fromage), <em>egg</em> (œuf), <em>meat</em> (viande), <em>chicken</em> (poulet), <em>fish</em> (poisson), <em>rice</em> (riz), <em>pasta</em> (pâtes), <em>chips</em> (frites en Grande-Bretagne), <em>crisps</em> (chips en Grande-Bretagne), <em>cake</em>, <em>biscuits</em>, <em>sweets</em> (bonbons).</li>
        <li>Boissons : <em>water</em>, <em>milk</em>, <em>orange juice</em>, <em>tea</em> (thé), <em>hot chocolate</em>.</li>
      </ul>
      <p><strong>Faux amis</strong> : en anglais britannique, <em>chips</em> = frites et <em>crisps</em> = chips (en américain : <em>French fries</em> et <em>chips</em>).</p>

      <h4>Les repas</h4>
      <p><em>breakfast</em> (petit-déjeuner), <em>lunch</em> (déjeuner), <em>dinner</em> (dîner ; <em>tea</em> désigne aussi le repas du soir dans certaines familles britanniques), <em>a snack</em> (un en-cas, goûter). On dit <em>have breakfast</em>, sans article.</p>
      <p>Le <strong>full English breakfast</strong> (ou <em>fry-up</em>) : œufs, bacon, saucisses, haricots blancs à la sauce tomate (<em>baked beans</em>), tomates, champignons, toasts. Plats typiques : <em>fish and chips</em> (poisson pané et frites, Royaume-Uni), <em>Sunday roast</em> (rôti du dimanche), <em>hamburger</em> et <em>pancakes</em> (États-Unis), <em>shortbread</em> (Écosse).</p>

      <h4>Goûts et préférences</h4>
      <ul>
        <li><em>I love / like / don't like / hate</em> + nom : <em>I love pizza. I hate broccoli.</em></li>
        <li><em>Do you like carrots? Yes, I do. / No, I don't.</em></li>
        <li><em>My favourite food is spaghetti.</em> <em>It's delicious! / Yuck! It's disgusting!</em> (Beurk ! C'est dégoûtant !)</li>
        <li><em>I'm vegetarian</em> : je suis végétarien. <em>I'm allergic to nuts</em> : je suis allergique aux fruits à coque.</li>
      </ul>

      <h4>Commander, demander poliment</h4>
      <ul>
        <li><em>I'd like a cheese sandwich, please.</em> : Je voudrais un sandwich au fromage, s'il vous plaît. (<em>I'd like</em> = <em>I would like</em>)</li>
        <li><em>Would you like some juice? Yes, please. / No, thanks.</em></li>
        <li><em>Can I have some water, please?</em></li>
        <li><em>How much is it? It's two pounds fifty.</em> (£2.50). La monnaie britannique est la <strong>livre sterling</strong> (<em>pound</em>, symbole £) ; aux États-Unis c'est le <strong>dollar</strong> ($).</li>
      </ul>

      <h4>Dénombrable ou non ?</h4>
      <p>Certains noms se comptent (<em>an apple, two apples</em>), d'autres non : <em>bread, water, milk, rice, cheese</em> n'ont pas de pluriel et pas de <em>a</em>. On dit <em>some bread</em> (du pain), <em>a glass of milk</em> (un verre de lait), <em>a slice of cheese</em> (une tranche de fromage), <em>a bottle of water</em>.</p>
      <p>Exemple : <em>For breakfast, I usually have cereal with milk and an orange juice. I don't like tea.</em> : Au petit-déjeuner, je prends d'habitude des céréales avec du lait et un jus d'orange. Je n'aime pas le thé.</p>
    `},
    {id: "monde-anglophone", title: "Les pays anglophones, paysages et légendes", content: `
      <h4>Le Royaume-Uni</h4>
      <p>Le <strong>Royaume-Uni</strong> (<em>the United Kingdom, the UK</em>) réunit quatre nations : l'<strong>Angleterre</strong> (capitale Londres), l'<strong>Écosse</strong> (Édimbourg), le <strong>pays de Galles</strong> (Cardiff) et l'<strong>Irlande du Nord</strong> (Belfast). Sa capitale est <strong>Londres</strong> (<em>London</em>), sur la Tamise (<em>the Thames</em>). Le drapeau s'appelle l'<em>Union Jack</em>. Le roi actuel est <strong>Charles III</strong> (depuis 2022).</p>
      <ul>
        <li>À Londres : <em>Big Ben</em> (la cloche de la tour de Westminster), <em>Buckingham Palace</em>, <em>the London Eye</em>, <em>Tower Bridge</em>, les bus rouges à impériale (<em>double-decker</em>), les taxis noirs, le métro (<em>the Tube</em>).</li>
        <li>Les Britanniques <strong>roulent à gauche</strong>.</li>
        <li>L'<strong>Écosse</strong> : les <em>Highlands</em> (montagnes du nord, lacs appelés <em>lochs</em>, le monstre légendaire du Loch Ness), le kilt, la cornemuse (<em>bagpipes</em>).</li>
        <li>Le <strong>pays de Galles</strong> : un dragon rouge sur le drapeau ; on y parle aussi le gallois.</li>
      </ul>

      <h4>L'Irlande</h4>
      <p>La <strong>République d'Irlande</strong> (capitale <strong>Dublin</strong>) est un pays indépendant, différent de l'Irlande du Nord. Symboles : le trèfle (<em>shamrock</em>), la couleur verte, la harpe, Saint Patrick. Légende : le géant <strong>Finn McCool</strong> aurait construit la <em>Giant's Causeway</em> (la Chaussée des Géants, des milliers de colonnes de basalte en Irlande du Nord) pour traverser la mer vers l'Écosse.</p>

      <h4>Les États-Unis</h4>
      <p>Les <strong>États-Unis</strong> (<em>the USA</em>) comptent <strong>50 États</strong> ; la capitale est <strong>Washington, D.C.</strong> (et non New York, la plus grande ville). Drapeau : <em>the Stars and Stripes</em> (50 étoiles, 13 bandes). Le <strong>Mississippi</strong> est un très long fleuve qui traverse le pays du nord au sud ; il inspire les romans de Mark Twain (Tom Sawyer). Lieux connus : la statue de la Liberté, Hollywood, le Grand Canyon, les parcs nationaux (Yellowstone).</p>

      <h4>Autour du monde</h4>
      <p>L'anglais est langue officielle ou très parlée dans de nombreux pays, souvent d'anciennes colonies britanniques :</p>
      <ul>
        <li><strong>Canada</strong> (capitale Ottawa ; anglais et français), <strong>Australie</strong> (Canberra ; kangourous, koalas, l'Outback), <strong>Nouvelle-Zélande</strong> (Wellington ; peuple maori, kiwi).</li>
        <li><strong>Inde</strong> (New Delhi), <strong>Afrique du Sud</strong>, <strong>Nigeria</strong>, <strong>Kenya</strong> (capitale Nairobi : le parc national de Nairobi, avec lions et girafes près de la ville).</li>
      </ul>

      <h4>Contes, légendes et imaginaire</h4>
      <ul>
        <li>Le <strong>dragon</strong> : symbole du pays de Galles, présent dans la légende de saint Georges (patron de l'Angleterre).</li>
        <li>Sorciers et magiciens : <strong>Harry Potter</strong>, Hermione et Ron à l'école de <em>Hogwarts</em> (Poudlard), créés par la Britannique J. K. Rowling ; le roi Arthur et l'enchanteur Merlin.</li>
        <li><strong>Dr. Seuss</strong> : auteur américain d'albums pour enfants pleins de rimes (<em>The Cat in the Hat</em>, <em>How the Grinch Stole Christmas!</em>).</li>
      </ul>
      <p><strong>Pièges</strong> : Angleterre n'est pas synonyme de Royaume-Uni ; la capitale des États-Unis est Washington ; celle de l'Australie est Canberra (et non Sydney).</p>
    `}
  ],
  periods: [
    {"id":"p1","label":"Chapitre 1 : Hello!","dates":"Sep","themeIds":["se-presenter"]},
    {"id":"p2","label":"Chapitre 2 : Me and my family","dates":"Oct","themeIds":["be-have-got","famille-possessifs"]},
    {"id":"p3","label":"Chapitre 3 : Time and celebrations","dates":"Nov–Déc","themeIds":["heure-dates"]},
    {"id":"p4","label":"Chapitre 4 : At school","dates":"Jan","themeIds":["ecole","can-imperatif"]},
    {"id":"p5","label":"Chapitre 5 : My home and daily routine","dates":"Fév–Mars","themeIds":["pluriels-there-is","present-simple"]},
    {"id":"p6","label":"Chapitre 6 : Food and actions","dates":"Avr","themeIds":["nourriture","be-ing"]},
    {"id":"p7","label":"Chapitre 7 : The English-speaking world","dates":"Mai–Juin","themeIds":["monde-anglophone"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["se-presenter","be-have-got","famille-possessifs","pluriels-there-is","present-simple","be-ing","can-imperatif","heure-dates","ecole","nourriture","monde-anglophone"]}
  ]
};
