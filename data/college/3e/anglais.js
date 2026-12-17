// Anglais 3e (programme de langues vivantes du cycle 4, 2015 modifié 2018 et 2020 ; niveau A2 vers B1)
COURS["anglais-3e"] = {
  label: "Anglais 3e",
  shortLabel: "Anglais",
  icon: "🇬🇧",
  level: "3e",
  color: "emc",
  cardClass: "emc",
  themeClass: "emc-theme",
  badgeClass: "badge-cm2-e",
  desc: "Temps, modaux, passif, if-clauses, discours indirect, monde anglophone",
  themes: [
    {id: "present", title: "Le présent simple et le présent en be + -ing", content: `
      <p>En anglais, il existe <strong>deux présents</strong>. Le choix ne dépend pas du moment seulement, mais du <strong>point de vue</strong> : est-ce une habitude, une vérité générale, ou une action en cours, vue « de l'intérieur » ?</p>

      <h4>1. Le présent simple</h4>
      <p><strong>Emplois</strong> : habitudes, vérités générales, goûts, états, emplois du temps.</p>
      <ul>
        <li><em>I go to school by bus.</em> : Je vais au collège en bus (habitude).</li>
        <li><em>Water boils at 100 °C.</em> : L'eau bout à 100 °C (vérité générale).</li>
        <li><em>She likes pizza.</em> : Elle aime la pizza (goût).</li>
      </ul>
      <p><strong>Formation</strong> : base verbale, avec <strong>-s à la 3e personne du singulier</strong> (he, she, it).</p>
      <ul>
        <li>Affirmation : <em>He plays football every Saturday.</em></li>
        <li>Négation : sujet + <strong>don't / doesn't</strong> + base verbale : <em>He doesn't play tennis.</em> (pas de -s sur play !)</li>
        <li>Question : <strong>Do / Does</strong> + sujet + base verbale : <em>Does he play the guitar?</em> Réponse courte : <em>Yes, he does. / No, he doesn't.</em></li>
      </ul>
      <p><strong>Orthographe du -s</strong> : <em>watch → watches, go → goes, study → studies</em> (consonne + y devient -ies), mais <em>play → plays</em> (voyelle + y). <em>Have → has</em>.</p>
      <p><strong>Prononciation du -s</strong> : [s] après un son sourd (<em>works</em>), [z] après un son sonore (<em>plays</em>), [ɪz] après s, z, ch, sh, x (<em>watches, washes</em>).</p>
      <p><strong>Adverbes de fréquence</strong> : <em>always</em> (toujours), <em>usually</em> (d'habitude), <em>often</em> (souvent), <em>sometimes</em> (parfois), <em>rarely / seldom</em> (rarement), <em>never</em> (jamais). Ils se placent <strong>avant le verbe</strong> mais <strong>après be</strong> : <em>I often read. / I am often late.</em></p>

      <h4>2. Le présent en be + -ing (présent continu)</h4>
      <p><strong>Emplois</strong> : action <strong>en cours</strong> au moment où l'on parle, situation temporaire, description d'une image.</p>
      <ul>
        <li><em>Look! It's raining.</em> : Regarde ! Il pleut (en ce moment).</li>
        <li><em>I'm staying with my aunt this week.</em> : Je loge chez ma tante cette semaine (temporaire).</li>
        <li><em>In the picture, two boys are playing basketball.</em> : Sur l'image, deux garçons jouent au basket.</li>
      </ul>
      <p><strong>Formation</strong> : <strong>be conjugué (am, is, are) + verbe en -ing</strong>.</p>
      <ul>
        <li>Négation : <em>She isn't working today.</em></li>
        <li>Question : <em>What are you doing?</em> : Qu'est-ce que tu fais ?</li>
      </ul>
      <p><strong>Orthographe</strong> : <em>make → making</em> (e muet disparaît), <em>swim → swimming, stop → stopping</em> (consonne doublée après voyelle courte accentuée), <em>lie → lying</em>.</p>

      <h4>3. Comment choisir ?</h4>
      <table>
        <tr><th>Présent simple</th><th>Présent be + -ing</th></tr>
        <tr><td>every day, usually, always, on Mondays</td><td>now, right now, at the moment, today, look!, listen!</td></tr>
        <tr><td><em>I usually wear jeans.</em></td><td><em>Today I'm wearing a uniform.</em></td></tr>
      </table>
      <p><strong>Verbes d'état</strong> : certains verbes ne se mettent presque jamais en be + -ing car ils expriment un état et non une action : <em>like, love, hate, want, need, know, understand, believe, remember, belong, seem</em>. On dit <em>I know the answer</em> et non <em>I am knowing</em>.</p>

      <h4>Pièges fréquents</h4>
      <ul>
        <li>Oublier le -s : <em>She speak</em> est faux, il faut <em>She speaks</em>.</li>
        <li>Mettre le -s après does : <em>Does she speaks</em> est faux, il faut <em>Does she speak?</em></li>
        <li>Oublier be : <em>I watching TV</em> est faux, il faut <em>I am watching TV</em>.</li>
        <li>Le français « je mange » peut se traduire par <em>I eat</em> ou <em>I'm eating</em> selon le contexte.</li>
      </ul>
    `},
    {id: "preterit", title: "Le prétérit simple et le prétérit en be + -ing", content: `
      <p>Le <strong>prétérit</strong> sert à raconter des événements <strong>passés, terminés et datés</strong> (ou situés dans un passé coupé du présent). C'est le temps du récit en anglais.</p>

      <h4>1. Le prétérit simple</h4>
      <p><strong>Emplois</strong> : action terminée, souvent avec un repère passé : <em>yesterday, last week, last year, two days ago, in 2010, when I was a child</em>.</p>
      <ul>
        <li><em>I visited London last summer.</em> : J'ai visité Londres l'été dernier.</li>
        <li><em>Shakespeare wrote Romeo and Juliet.</em> : Shakespeare a écrit Roméo et Juliette.</li>
      </ul>
      <p><strong>Attention à la traduction</strong> : le prétérit se traduit selon le cas par le passé composé, l'imparfait ou le passé simple.</p>
      <p><strong>Formation</strong> :</p>
      <ul>
        <li><strong>Verbes réguliers</strong> : base + <strong>-ed</strong> : <em>play → played, live → lived, stop → stopped, study → studied</em>.</li>
        <li><strong>Verbes irréguliers</strong> : à apprendre par cœur : <em>go → went, see → saw, have → had, make → made, take → took, buy → bought, come → came, get → got, eat → ate, write → wrote, think → thought, find → found, leave → left, begin → began, give → gave, know → knew, tell → told, say → said, feel → felt, meet → met</em>.</li>
        <li><strong>Be</strong> : <em>was</em> (I, he, she, it) / <em>were</em> (you, we, they).</li>
        <li>Négation : <strong>didn't + base verbale</strong> : <em>We didn't go to the cinema.</em> (et non <em>didn't went</em>)</li>
        <li>Question : <strong>Did + sujet + base verbale</strong> : <em>Did you enjoy the trip? Yes, I did.</em> / <em>Where did they go?</em></li>
      </ul>
      <p><strong>Prononciation de -ed</strong> : [t] après un son sourd (<em>worked, watched</em>), [d] après un son sonore (<em>played, lived</em>), [ɪd] après t ou d (<em>wanted, needed</em>).</p>

      <h4>2. Le prétérit en be + -ing</h4>
      <p><strong>Emplois</strong> : action <strong>en cours</strong> à un moment du passé, souvent interrompue par une autre action, ou décor d'un récit.</p>
      <ul>
        <li><em>At 8 pm yesterday, I was doing my homework.</em> : Hier à 20 h, j'étais en train de faire mes devoirs.</li>
        <li><em>I was walking home when it started to rain.</em> : Je rentrais à pied quand il a commencé à pleuvoir.</li>
        <li><em>While they were sleeping, a thief broke in.</em> : Pendant qu'ils dormaient, un voleur est entré par effraction.</li>
      </ul>
      <p><strong>Formation</strong> : <strong>was / were + verbe en -ing</strong>. Négation : <em>wasn't / weren't</em>. Question : <em>What were you doing?</em></p>
      <p><strong>Astuce</strong> : <em>when</em> introduit souvent l'action courte (prétérit simple), <em>while</em> introduit l'action longue (be + -ing).</p>

      <h4>3. Parler d'une habitude passée : used to</h4>
      <p><strong>Used to + base verbale</strong> exprime une habitude ou un état passé qui n'existe plus : <em>I used to live in Lyon.</em> : J'habitais à Lyon (avant, plus maintenant). Négation : <em>I didn't use to like vegetables.</em></p>

      <h4>4. Raconter au brevet et en classe</h4>
      <ul>
        <li>Mots de liaison du récit : <em>first, then, after that, later, finally, suddenly</em> (soudain), <em>at last</em> (enfin).</li>
        <li>Pour décrire le cadre d'une histoire : prétérit be + -ing (<em>The sun was shining</em>) ; pour les événements : prétérit simple (<em>Then a dog appeared</em>).</li>
      </ul>

      <h4>Pièges fréquents</h4>
      <ul>
        <li><em>Did you went?</em> est faux : après did, on met la base verbale : <em>Did you go?</em></li>
        <li><em>Ago</em> se place après la durée : <em>three years ago</em> = il y a trois ans.</li>
        <li>Le prétérit ne s'utilise pas pour une action qui a un lien avec le présent sans date : on emploie alors le present perfect (voir chapitre suivant).</li>
      </ul>
    `},
    {id: "presperf", title: "Le present perfect (for, since, already, yet, just, ever, never)", content: `
      <p>Le <strong>present perfect</strong> établit un <strong>lien entre le passé et le présent</strong>. On s'intéresse au résultat présent, au bilan ou à une situation qui dure encore. Il n'a pas d'équivalent exact en français.</p>

      <h4>1. Formation</h4>
      <p><strong>have / has + participe passé</strong>.</p>
      <ul>
        <li>Participe passé des réguliers : base + -ed (<em>visited, played</em>).</li>
        <li>Participe passé des irréguliers : 3e colonne de la liste : <em>be → been, go → gone, see → seen, do → done, eat → eaten, write → written, take → taken, buy → bought, have → had, make → made, break → broken, lose → lost</em>.</li>
        <li>Négation : <em>I haven't finished. She hasn't called.</em></li>
        <li>Question : <em>Have you ever been to Scotland? Yes, I have. / No, I haven't.</em></li>
      </ul>

      <h4>2. Bilan et expérience : ever, never, already, yet, just</h4>
      <ul>
        <li><strong>ever</strong> (déjà, une fois dans sa vie), dans les questions : <em>Have you ever eaten sushi?</em> : As-tu déjà mangé des sushis ?</li>
        <li><strong>never</strong> (jamais) : <em>I have never flown.</em> : Je n'ai jamais pris l'avion.</li>
        <li><strong>already</strong> (déjà), avant le participe : <em>She has already finished her homework.</em></li>
        <li><strong>yet</strong>, à la fin de la phrase : dans une question « déjà ? », dans une négation « pas encore » : <em>Have you finished yet? I haven't finished yet.</em></li>
        <li><strong>just</strong> (venir de) : <em>I've just arrived.</em> : Je viens d'arriver.</li>
      </ul>
      <p>On peut compter les expériences : <em>I've been to London twice.</em> (deux fois), <em>three times</em> (trois fois).</p>

      <h4>3. Situation qui dure : for et since</h4>
      <p>Pour une action <strong>commencée dans le passé et qui dure encore</strong>, l'anglais utilise le present perfect là où le français utilise le <strong>présent</strong> : <em>I have lived here for five years.</em> : J'habite ici depuis cinq ans.</p>
      <table>
        <tr><th>for + durée</th><th>since + point de départ</th></tr>
        <tr><td>for two hours, for ten years, for a long time</td><td>since 2020, since Monday, since I was six, since 8 o'clock</td></tr>
        <tr><td><em>She has studied English for four years.</em></td><td><em>She has studied English since 2022.</em></td></tr>
      </table>
      <p>Question : <strong>How long have you...?</strong> : <em>How long have you known him?</em> : Depuis combien de temps le connais-tu ?</p>
      <p>Avec un verbe d'action qui insiste sur l'activité, on peut employer <strong>have been + -ing</strong> : <em>I've been waiting for an hour!</em> : J'attends depuis une heure !</p>

      <h4>4. Present perfect ou prétérit ?</h4>
      <table>
        <tr><th>Present perfect</th><th>Prétérit</th></tr>
        <tr><td>Pas de date précise, lien avec maintenant</td><td>Moment passé précis, terminé</td></tr>
        <tr><td><em>I have lost my keys.</em> (je ne les ai toujours pas)</td><td><em>I lost my keys yesterday.</em></td></tr>
        <tr><td><em>Have you seen this film?</em></td><td><em>When did you see it? I saw it last week.</em></td></tr>
      </table>
      <p>Avec <strong>yesterday, ago, last..., in 2015, when...?</strong> on utilise toujours le <strong>prétérit</strong>.</p>

      <h4>5. Been ou gone ?</h4>
      <ul>
        <li><em>He has been to Ireland.</em> : il y est allé et il est revenu.</li>
        <li><em>He has gone to Ireland.</em> : il y est parti et il y est encore.</li>
      </ul>

      <h4>Pièges fréquents</h4>
      <ul>
        <li><em>I live here since 2019</em> est faux : <em>I have lived here since 2019.</em></li>
        <li>Ne pas confondre for et since : <em>since three weeks</em> est faux, il faut <em>for three weeks</em>.</li>
        <li><em>I have seen him yesterday</em> est faux : <em>I saw him yesterday.</em></li>
      </ul>
    `},
    {id: "futur", title: "Exprimer le futur : will, be going to, présent en -ing", content: `
      <p>L'anglais n'a pas de temps « futur » comme le français : il utilise plusieurs <strong>formes</strong> selon la certitude, l'intention ou l'organisation.</p>

      <h4>1. Will + base verbale</h4>
      <p><strong>Emplois</strong> : prédiction, décision prise sur le moment, promesse, proposition.</p>
      <ul>
        <li><em>In 2050, people will live longer.</em> : En 2050, les gens vivront plus longtemps (prédiction).</li>
        <li><em>It's cold. I'll close the window.</em> : Il fait froid, je vais fermer la fenêtre (décision immédiate).</li>
        <li><em>I'll help you, I promise.</em> : Je t'aiderai, promis.</li>
      </ul>
      <p><strong>Formation</strong> : <em>will</em> est identique à toutes les personnes, contracté en <em>'ll</em>. Négation : <strong>won't</strong> (= will not) : <em>It won't rain tomorrow.</em> Question : <em>Will you come to my party?</em></p>
      <p>On l'emploie souvent avec <em>I think, I'm sure, probably, maybe</em> : <em>I think he'll win.</em></p>

      <h4>2. Be going to + base verbale</h4>
      <p><strong>Emplois</strong> : <strong>intention</strong> déjà décidée, ou prédiction fondée sur un <strong>indice présent</strong>.</p>
      <ul>
        <li><em>I'm going to study medicine.</em> : J'ai l'intention d'étudier la médecine.</li>
        <li><em>Look at those black clouds! It's going to rain.</em> : Regarde ces nuages noirs, il va pleuvoir (on voit l'indice).</li>
      </ul>
      <p>Négation : <em>She isn't going to accept.</em> Question : <em>What are you going to do next year?</em></p>

      <h4>3. Le présent en be + -ing pour un futur organisé</h4>
      <p>Pour un projet <strong>déjà programmé</strong> (rendez-vous, billet acheté, date fixée), avec un repère futur :</p>
      <ul>
        <li><em>We're flying to Dublin next Monday.</em> : Nous prenons l'avion pour Dublin lundi prochain.</li>
        <li><em>I'm meeting my friends tonight.</em> : Je vois mes amis ce soir.</li>
      </ul>
      <p>Le <strong>présent simple</strong> s'emploie aussi pour les horaires officiels : <em>The train leaves at 7.15.</em></p>

      <h4>4. Tableau récapitulatif</h4>
      <table>
        <tr><th>Forme</th><th>Idée</th><th>Exemple</th></tr>
        <tr><td>will</td><td>prédiction, décision immédiate, promesse</td><td><em>You'll love it.</em></td></tr>
        <tr><td>be going to</td><td>intention, indice présent</td><td><em>I'm going to work harder.</em></td></tr>
        <tr><td>be + -ing</td><td>projet organisé</td><td><em>I'm seeing the dentist on Friday.</em></td></tr>
        <tr><td>présent simple</td><td>horaire officiel</td><td><em>The film starts at 8.</em></td></tr>
      </table>

      <h4>5. Après when, as soon as, if</h4>
      <p>Dans une subordonnée de temps (<em>when, as soon as, before, after, until</em>) ou de condition (<em>if</em>), on emploie le <strong>présent</strong> et non will : <em>I'll call you when I arrive.</em> : Je t'appellerai quand j'arriverai. Le français met un futur, pas l'anglais.</p>

      <h4>6. Parler de son avenir (utile pour l'oral)</h4>
      <ul>
        <li><em>I'd like to become a nurse.</em> : J'aimerais devenir infirmier ou infirmière.</li>
        <li><em>I hope to go to a vocational high school.</em> : J'espère aller en lycée professionnel.</li>
        <li><em>In ten years, I'll probably be living abroad.</em> : Dans dix ans, je vivrai sans doute à l'étranger.</li>
      </ul>

      <h4>Pièges fréquents</h4>
      <ul>
        <li><em>I will to go</em> est faux : pas de <em>to</em> après will.</li>
        <li><em>When I will be older</em> est faux : <em>When I am older, I'll travel.</em></li>
        <li>Ne pas oublier be dans be going to : <em>I going to</em> est faux.</li>
      </ul>
    `},
    {id: "modaux", title: "Les modaux : can, could, must, have to, should, may, might", content: `
      <p>Les <strong>modaux</strong> permettent d'exprimer la capacité, la permission, l'obligation, le conseil ou la probabilité. Ils traduisent le point de vue de celui qui parle.</p>

      <h4>1. Règles communes aux modaux</h4>
      <ul>
        <li>Ils sont <strong>suivis de la base verbale sans to</strong> : <em>You must go.</em> (et non <em>must to go</em>)</li>
        <li>Ils ne prennent <strong>jamais de -s</strong> : <em>She can swim.</em></li>
        <li>Négation : on ajoute <strong>not</strong> : <em>can't / cannot, mustn't, shouldn't, couldn't, might not</em>.</li>
        <li>Question : inversion avec le sujet, sans do : <em>Can you help me? Should I stay?</em></li>
      </ul>
      <p><strong>Have to</strong> n'est pas un vrai modal : il se conjugue (<em>she has to, she had to</em>) et utilise do : <em>Do you have to wear a uniform?</em></p>

      <h4>2. Capacité : can, could, be able to</h4>
      <ul>
        <li><em>I can speak three languages.</em> : Je sais parler trois langues.</li>
        <li><em>When I was five, I could swim.</em> : À cinq ans, je savais nager (capacité passée).</li>
        <li>Au futur ou au present perfect, on emploie <strong>be able to</strong> : <em>One day I'll be able to drive.</em></li>
      </ul>

      <h4>3. Permission et interdiction</h4>
      <ul>
        <li><em>Can I go out? / Could I open the window?</em> (plus poli) / <em>May I come in?</em> (très poli).</li>
        <li><em>You can't use your phone in class.</em> : Tu n'as pas le droit d'utiliser ton téléphone.</li>
        <li><strong>mustn't</strong> = interdiction forte : <em>You mustn't smoke here.</em> : Il est interdit de fumer ici.</li>
      </ul>

      <h4>4. Obligation et absence d'obligation</h4>
      <table>
        <tr><th>Forme</th><th>Sens</th><th>Exemple</th></tr>
        <tr><td>must</td><td>obligation ressentie par celui qui parle (règle personnelle, conseil fort)</td><td><em>I must study tonight.</em></td></tr>
        <tr><td>have to</td><td>obligation extérieure (règlement, loi)</td><td><em>In the UK, pupils have to wear a uniform.</em></td></tr>
        <tr><td>mustn't</td><td>interdiction</td><td><em>You mustn't cheat.</em></td></tr>
        <tr><td>don't have to</td><td><strong>absence d'obligation</strong> (ce n'est pas la peine)</td><td><em>You don't have to come.</em> : Tu n'es pas obligé de venir.</td></tr>
      </table>
      <p><strong>Piège majeur</strong> : <em>mustn't</em> (interdit) et <em>don't have to</em> (pas obligé) n'ont pas du tout le même sens.</p>
      <p>Au passé, must n'existe pas : on dit <strong>had to</strong> : <em>Yesterday I had to wake up at 6.</em></p>

      <h4>5. Conseil : should</h4>
      <ul>
        <li><em>You should drink more water.</em> : Tu devrais boire plus d'eau.</li>
        <li><em>You shouldn't stay up so late.</em> : Tu ne devrais pas te coucher si tard.</li>
        <li>Équivalent : <em>ought to</em> ; formule de conseil : <em>If I were you, I would...</em></li>
      </ul>

      <h4>6. Probabilité : du certain au peu probable</h4>
      <ul>
        <li><strong>must</strong> : quasi-certitude (déduction) : <em>He's not answering. He must be asleep.</em> : Il doit dormir.</li>
        <li><strong>may</strong> : possible (environ une chance sur deux) : <em>It may rain this afternoon.</em> : Il se peut qu'il pleuve.</li>
        <li><strong>might / could</strong> : possible mais moins sûr : <em>She might come, I'm not sure.</em></li>
        <li><strong>can't</strong> : impossibilité logique : <em>That can't be true!</em> : Ce n'est pas possible !</li>
      </ul>

      <h4>7. Demandes polies et suggestions</h4>
      <ul>
        <li><em>Could you repeat, please?</em> : Pourriez-vous répéter ?</li>
        <li><em>Shall we go to the park?</em> : Et si on allait au parc ?</li>
        <li><em>Would you like some tea?</em> : Voulez-vous du thé ?</li>
      </ul>
    `},
    {id: "comparatifs", title: "Comparatifs et superlatifs", content: `
      <p>Pour comparer des personnes, des lieux ou des objets (très utile pour décrire des pays ou des villes), la forme dépend de la <strong>longueur de l'adjectif</strong>.</p>

      <h4>1. Adjectifs courts</h4>
      <p>Adjectifs d'<strong>une syllabe</strong>, et de deux syllabes terminés par <strong>-y</strong>.</p>
      <ul>
        <li>Comparatif de supériorité : <strong>adjectif + -er + than</strong> : <em>London is bigger than Edinburgh.</em> : Londres est plus grande qu'Édimbourg.</li>
        <li>Superlatif : <strong>the + adjectif + -est</strong> : <em>Ben Nevis is the highest mountain in the UK.</em> : Le Ben Nevis est la plus haute montagne du Royaume-Uni.</li>
      </ul>
      <p><strong>Orthographe</strong> : <em>big → bigger → the biggest</em> (consonne doublée), <em>nice → nicer</em>, <em>happy → happier → the happiest</em> (y devient i).</p>

      <h4>2. Adjectifs longs</h4>
      <p>Adjectifs de deux syllabes ou plus (sauf ceux en -y).</p>
      <ul>
        <li>Comparatif : <strong>more + adjectif + than</strong> : <em>This book is more interesting than the film.</em></li>
        <li>Superlatif : <strong>the most + adjectif</strong> : <em>It's the most beautiful city in the world.</em></li>
      </ul>

      <h4>3. Formes irrégulières à connaître</h4>
      <table>
        <tr><th>Adjectif</th><th>Comparatif</th><th>Superlatif</th></tr>
        <tr><td>good (bon)</td><td>better</td><td>the best</td></tr>
        <tr><td>bad (mauvais)</td><td>worse</td><td>the worst</td></tr>
        <tr><td>far (loin)</td><td>farther / further</td><td>the farthest / the furthest</td></tr>
        <tr><td>much / many</td><td>more</td><td>the most</td></tr>
        <tr><td>little (peu)</td><td>less</td><td>the least</td></tr>
      </table>

      <h4>4. Égalité et infériorité</h4>
      <ul>
        <li>Égalité : <strong>as + adjectif + as</strong> : <em>Tom is as tall as his father.</em> : Tom est aussi grand que son père.</li>
        <li>Négation : <em>not as / not so ... as</em> : <em>It's not as expensive as I thought.</em></li>
        <li>Infériorité : <strong>less + adjectif + than</strong> : <em>Trains are less polluting than planes.</em> ; superlatif : <em>the least expensive</em>.</li>
      </ul>

      <h4>5. Structures utiles</h4>
      <ul>
        <li>Progression : <em>It's getting hotter and hotter.</em> : Il fait de plus en plus chaud. <em>more and more expensive</em> : de plus en plus cher.</li>
        <li>Parallélisme : <em>The more you read, the better you write.</em> : Plus tu lis, mieux tu écris.</li>
        <li>Après un superlatif, « de » se traduit par <strong>in</strong> devant un lieu ou un groupe : <em>the best student in the class</em>, et par <strong>of</strong> devant une période ou un ensemble : <em>the best day of my life</em>.</li>
        <li>Superlatif + present perfect : <em>It's the best film I've ever seen.</em> : C'est le meilleur film que j'aie jamais vu.</li>
      </ul>

      <h4>6. Comparer des quantités</h4>
      <ul>
        <li><em>more people than</em> (plus de), <em>fewer cars</em> (moins de, avec un nom dénombrable), <em>less pollution</em> (moins de, avec un indénombrable).</li>
        <li><em>Australia has fewer inhabitants than France.</em> : L'Australie a moins d'habitants que la France.</li>
      </ul>

      <h4>Pièges fréquents</h4>
      <ul>
        <li><em>more bigger</em> est faux : on ne cumule pas -er et more.</li>
        <li><em>than</em> (que, comparaison) ne se confond pas avec <em>then</em> (puis, alors).</li>
        <li><em>gooder</em> n'existe pas : <em>better</em>.</li>
      </ul>
    `},
    {id: "passif", title: "La voix passive", content: `
      <p>À la <strong>voix passive</strong>, le sujet de la phrase <strong>subit l'action</strong> au lieu de la faire. On l'utilise quand l'auteur de l'action est inconnu, évident ou peu important, ou pour mettre en valeur ce qui subit l'action. Elle est très fréquente dans la presse et les textes scientifiques.</p>

      <h4>1. Formation</h4>
      <p><strong>be conjugué au temps voulu + participe passé</strong>. L'auteur de l'action (complément d'agent) est introduit par <strong>by</strong>.</p>
      <ul>
        <li>Actif : <em>Millions of people visit London every year.</em></li>
        <li>Passif : <em>London is visited by millions of people every year.</em> : Londres est visitée par des millions de personnes chaque année.</li>
      </ul>

      <h4>2. Le passif à tous les temps</h4>
      <table>
        <tr><th>Temps</th><th>Forme</th><th>Exemple</th></tr>
        <tr><td>présent simple</td><td>am / is / are + participe</td><td><em>English is spoken all over the world.</em></td></tr>
        <tr><td>prétérit</td><td>was / were + participe</td><td><em>The telephone was invented by Bell.</em></td></tr>
        <tr><td>present perfect</td><td>have / has been + participe</td><td><em>A new school has been built.</em></td></tr>
        <tr><td>be + -ing</td><td>is / are being + participe</td><td><em>The bridge is being repaired.</em></td></tr>
        <tr><td>futur</td><td>will be + participe</td><td><em>The results will be published tomorrow.</em></td></tr>
        <tr><td>modal</td><td>modal + be + participe</td><td><em>Plastic must be recycled.</em></td></tr>
      </table>

      <h4>3. Transformer une phrase active en passive</h4>
      <ul>
        <li>Le complément d'objet devient sujet.</li>
        <li>On conjugue be au temps du verbe actif.</li>
        <li>On ajoute le participe passé du verbe.</li>
        <li>L'ancien sujet devient complément d'agent avec by (on peut le supprimer s'il n'apporte rien).</li>
      </ul>
      <p>Exemple : <em>Someone stole my bike.</em> devient <em>My bike was stolen.</em> : On m'a volé mon vélo.</p>

      <h4>4. Traduire le passif</h4>
      <p>Le passif anglais se traduit souvent par <strong>« on »</strong> ou par une tournure active en français :</p>
      <ul>
        <li><em>He was told to wait.</em> : On lui a dit d'attendre.</li>
        <li><em>Breakfast is served at 8.</em> : Le petit déjeuner est servi à 8 h.</li>
        <li><em>I was born in 2012.</em> : Je suis né(e) en 2012 (born est un participe, d'où was).</li>
      </ul>

      <h4>5. Le passif avec deux compléments</h4>
      <p>Avec les verbes comme <em>give, offer, tell, show, send</em>, c'est souvent la <strong>personne</strong> qui devient sujet : <em>They gave me a present.</em> devient <em>I was given a present.</em> : On m'a offert un cadeau.</p>

      <h4>6. Exemples utiles en culture</h4>
      <ul>
        <li><em>The Statue of Liberty was given to the USA by France in 1886.</em></li>
        <li><em>Harry Potter was written by J. K. Rowling.</em></li>
        <li><em>Too many trees are cut down every day.</em> : Trop d'arbres sont abattus chaque jour.</li>
      </ul>

      <h4>Pièges fréquents</h4>
      <ul>
        <li>Oublier be : <em>The house built in 1900</em> est faux, il faut <em>The house was built in 1900</em>.</li>
        <li>Utiliser le prétérit au lieu du participe : <em>It was wrote</em> est faux, il faut <em>It was written</em>.</li>
        <li>Le temps de la phrase est porté par be, le participe ne change jamais.</li>
      </ul>
    `},
    {id: "ifclauses", title: "Le conditionnel et les if-clauses (types 0, 1 et 2)", content: `
      <p>Une phrase conditionnelle comporte deux parties : la <strong>condition</strong> introduite par <strong>if</strong> (si) et la <strong>conséquence</strong> (proposition principale). L'ordre peut être inversé ; quand if est en premier, on met une virgule.</p>

      <h4>1. Le conditionnel en anglais : would</h4>
      <p>Le conditionnel se forme avec <strong>would + base verbale</strong> (contracté en <em>'d</em>). Négation : <em>wouldn't</em>.</p>
      <ul>
        <li><em>I would like a sandwich.</em> : Je voudrais un sandwich.</li>
        <li><em>She would love to visit New York.</em> : Elle adorerait visiter New York.</li>
        <li><strong>could</strong> = pourrait, <strong>might</strong> = pourrait peut-être, <strong>should</strong> = devrait.</li>
      </ul>

      <h4>2. Type 0 : vérité générale</h4>
      <p><strong>If + présent, présent.</strong> Le résultat est toujours vrai (sciences, règles).</p>
      <ul>
        <li><em>If you heat ice, it melts.</em> : Si on chauffe de la glace, elle fond.</li>
        <li><em>If it rains, the match is cancelled.</em> : S'il pleut, le match est annulé.</li>
      </ul>
      <p>On peut remplacer if par when : <em>When you mix blue and yellow, you get green.</em></p>

      <h4>3. Type 1 : condition réelle, possible dans le futur</h4>
      <p><strong>If + présent simple, will + base verbale.</strong></p>
      <ul>
        <li><em>If you work hard, you will pass your exam.</em> : Si tu travailles dur, tu réussiras ton examen.</li>
        <li><em>If we don't protect the oceans, many species will disappear.</em> : Si nous ne protégeons pas les océans, beaucoup d'espèces disparaîtront.</li>
        <li>La principale peut aussi contenir un modal ou un impératif : <em>If you're tired, go to bed.</em></li>
      </ul>
      <p><strong>Unless</strong> = if... not (à moins que) : <em>You'll miss the bus unless you hurry.</em> : Tu vas rater le bus si tu ne te dépêches pas.</p>

      <h4>4. Type 2 : condition irréelle ou imaginaire</h4>
      <p><strong>If + prétérit, would + base verbale.</strong> La situation est imaginaire ou peu probable dans le présent ou le futur.</p>
      <ul>
        <li><em>If I had a lot of money, I would travel around the world.</em> : Si j'avais beaucoup d'argent, je ferais le tour du monde.</li>
        <li><em>If I were the president, I would ban plastic bags.</em> : Si j'étais président(e), j'interdirais les sacs plastiques.</li>
        <li><em>What would you do if you won the lottery?</em> : Que ferais-tu si tu gagnais au loto ?</li>
      </ul>
      <p><strong>Be</strong> se met souvent à la forme <strong>were</strong> à toutes les personnes : <em>If I were you, I would apologize.</em> : À ta place, je m'excuserais (formule de conseil).</p>

      <h4>5. Tableau récapitulatif</h4>
      <table>
        <tr><th>Type</th><th>Condition (if)</th><th>Conséquence</th><th>Sens</th></tr>
        <tr><td>0</td><td>présent</td><td>présent</td><td>toujours vrai</td></tr>
        <tr><td>1</td><td>présent</td><td>will + base verbale</td><td>possible, réaliste</td></tr>
        <tr><td>2</td><td>prétérit</td><td>would + base verbale</td><td>imaginaire, irréel</td></tr>
      </table>

      <h4>6. Exprimer un souhait : I wish</h4>
      <p><strong>I wish + prétérit</strong> exprime un regret sur le présent : <em>I wish I had a dog.</em> : J'aimerais avoir un chien (je n'en ai pas). <em>I wish I were taller.</em></p>

      <h4>Pièges fréquents</h4>
      <ul>
        <li><strong>Jamais de will ni de would après if</strong> : <em>If I will have time</em> et <em>If I would have time</em> sont faux.</li>
        <li>Le français « si j'avais » (imparfait) correspond au prétérit anglais : <em>if I had</em>.</li>
        <li>Ne pas confondre le type 1 (réaliste) et le type 2 (imaginaire) : <em>If it rains tomorrow</em> (possible) / <em>If I lived on Mars</em> (imaginaire).</li>
      </ul>
    `},
    {id: "discours", title: "Le discours indirect", content: `
      <p>Le <strong>discours direct</strong> reproduit les paroles exactes entre guillemets. Le <strong>discours indirect</strong> (reported speech) rapporte ces paroles dans une subordonnée, sans guillemets. Comme en français, il faut alors changer les pronoms, souvent les temps et les repères de temps et de lieu.</p>

      <h4>1. Les verbes introducteurs</h4>
      <ul>
        <li><strong>say</strong> (dire) : sans complément de personne : <em>He said (that) he was tired.</em></li>
        <li><strong>tell</strong> (dire à) : toujours suivi d'une personne : <em>He told me (that) he was tired.</em></li>
        <li>Autres : <em>ask</em> (demander), <em>answer / reply</em> (répondre), <em>explain</em> (expliquer), <em>admit</em> (avouer), <em>promise</em> (promettre), <em>warn</em> (avertir).</li>
        <li><em>That</em> est facultatif.</li>
      </ul>

      <h4>2. La concordance des temps</h4>
      <p>Si le verbe introducteur est au <strong>passé</strong> (said, told, asked), on « recule » le temps des paroles rapportées :</p>
      <table>
        <tr><th>Discours direct</th><th>Discours indirect</th></tr>
        <tr><td>présent simple : <em>"I am happy."</em></td><td>prétérit : <em>She said she was happy.</em></td></tr>
        <tr><td>présent be + -ing : <em>"I'm leaving."</em></td><td><em>He said he was leaving.</em></td></tr>
        <tr><td>prétérit ou present perfect : <em>"I saw it." / "I've seen it."</em></td><td>past perfect : <em>He said he had seen it.</em></td></tr>
        <tr><td>will : <em>"I'll call you."</em></td><td>would : <em>She said she would call me.</em></td></tr>
        <tr><td>can : <em>"I can swim."</em></td><td>could : <em>He said he could swim.</em></td></tr>
        <tr><td>must : <em>"You must stop."</em></td><td>had to : <em>He said I had to stop.</em></td></tr>
      </table>
      <p>Si le verbe introducteur est au <strong>présent</strong> (<em>He says...</em>), les temps ne changent pas : <em>He says he is hungry.</em></p>

      <h4>3. Les repères de temps et de lieu</h4>
      <ul>
        <li><em>now → then</em> (alors)</li>
        <li><em>today → that day</em> ; <em>tonight → that night</em></li>
        <li><em>yesterday → the day before / the previous day</em></li>
        <li><em>tomorrow → the next day / the following day</em></li>
        <li><em>next week → the following week</em> ; <em>last week → the week before</em></li>
        <li><em>ago → before</em> ; <em>here → there</em> ; <em>this → that</em></li>
      </ul>
      <p>Exemple : <em>"I'll come back tomorrow," she said.</em> devient <em>She said she would come back the next day.</em></p>

      <h4>4. Rapporter une question</h4>
      <p>Au discours indirect, la question perd son inversion et son auxiliaire do : on revient à l'ordre <strong>sujet + verbe</strong>, sans point d'interrogation.</p>
      <ul>
        <li>Question ouverte : <em>"Where do you live?"</em> devient <em>He asked me where I lived.</em> : Il m'a demandé où j'habitais.</li>
        <li>Question fermée (oui/non) : on utilise <strong>if</strong> ou <strong>whether</strong> : <em>"Are you ready?"</em> devient <em>She asked if I was ready.</em> : Elle m'a demandé si j'étais prêt(e).</li>
      </ul>

      <h4>5. Rapporter un ordre ou une demande</h4>
      <p><strong>tell / ask + personne + (not) to + base verbale</strong> :</p>
      <ul>
        <li><em>"Sit down!"</em> devient <em>The teacher told us to sit down.</em></li>
        <li><em>"Please don't shout."</em> devient <em>She asked them not to shout.</em></li>
      </ul>

      <h4>Pièges fréquents</h4>
      <ul>
        <li><em>He said me</em> est faux : <em>He told me</em> ou <em>He said to me</em>.</li>
        <li><em>She asked where did I live</em> est faux : <em>She asked where I lived.</em></li>
        <li>Penser à changer les pronoms : <em>"I love you," he told her</em> devient <em>He told her he loved her.</em></li>
      </ul>
    `},
    {id: "relatifs-questions", title: "Pronoms relatifs, questions et question tags", content: `
      <h4>1. Les pronoms relatifs : who, which, that, whose</h4>
      <p>Un pronom relatif introduit une <strong>proposition relative</strong> qui donne une précision sur un nom (l'antécédent).</p>
      <table>
        <tr><th>Pronom</th><th>Antécédent</th><th>Exemple</th></tr>
        <tr><td><strong>who</strong></td><td>personne</td><td><em>The girl who lives next door is Irish.</em> : La fille qui habite à côté est irlandaise.</td></tr>
        <tr><td><strong>which</strong></td><td>chose, animal</td><td><em>The book which I'm reading is great.</em> : Le livre que je lis est génial.</td></tr>
        <tr><td><strong>that</strong></td><td>personne ou chose (relative déterminative)</td><td><em>The film that we saw was scary.</em></td></tr>
        <tr><td><strong>whose</strong></td><td>possession (dont le, dont la)</td><td><em>I have a friend whose father is a pilot.</em> : J'ai un ami dont le père est pilote.</td></tr>
      </table>
      <ul>
        <li><strong>Pronom omis</strong> : quand le relatif est complément (pas sujet), on peut le supprimer : <em>The book (which / that) I'm reading.</em> C'est très fréquent à l'oral. On ne peut pas l'omettre s'il est sujet : <em>The man who called</em>.</li>
        <li><strong>Where</strong> pour un lieu : <em>the town where I was born</em> (la ville où je suis né). <strong>When</strong> pour un moment : <em>the day when we met</em>.</li>
        <li><strong>What</strong> = ce que, ce qui (sans antécédent) : <em>I don't understand what you mean.</em></li>
        <li>Relative entre virgules (simple information ajoutée) : on n'utilise <strong>pas that</strong> : <em>Barack Obama, who was born in Hawaii, was president from 2009 to 2017.</em></li>
      </ul>

      <h4>2. Poser des questions</h4>
      <p><strong>Ordre</strong> : (mot interrogatif) + <strong>auxiliaire</strong> + sujet + verbe.</p>
      <ul>
        <li>Avec be ou un modal : inversion simple : <em>Are you tired? Can she drive?</em></li>
        <li>Avec les autres verbes : <strong>do / does / did</strong> : <em>Where do you live? What did you buy?</em></li>
        <li>Avec un temps composé : l'auxiliaire passe devant : <em>Have you finished? What are you doing?</em></li>
      </ul>
      <p><strong>Mots interrogatifs</strong> : <em>what</em> (que, quoi), <em>who</em> (qui), <em>whose</em> (à qui), <em>which</em> (lequel, parmi un choix), <em>where</em> (où), <em>when</em> (quand), <em>why</em> (pourquoi, réponse <em>because</em>), <em>how</em> (comment), <em>how old</em> (quel âge), <em>how much</em> (combien, indénombrable ou prix), <em>how many</em> (combien, dénombrable), <em>how often</em> (à quelle fréquence), <em>how long</em> (combien de temps), <em>how far</em> (à quelle distance), <em>what time</em> (à quelle heure), <em>what ... like?</em> (comment est...).</p>
      <p><strong>Question sur le sujet</strong> : pas de do quand who ou what est sujet : <em>Who called you?</em> (Qui t'a appelé ?) mais <em>Who did you call?</em> (Qui as-tu appelé ?).</p>
      <p><strong>Préposition en fin de question</strong> : <em>Where are you from? What are you talking about?</em></p>

      <h4>3. Les question tags</h4>
      <p>Un <strong>question tag</strong> est une petite question ajoutée en fin de phrase, comme « n'est-ce pas ? » ou « hein ? ». Il sert à demander confirmation ou à relancer la conversation.</p>
      <p><strong>Règle</strong> : on reprend l'<strong>auxiliaire</strong> de la phrase et le <strong>sujet sous forme de pronom</strong>, et on <strong>inverse la polarité</strong> : phrase affirmative, tag négatif ; phrase négative, tag affirmatif.</p>
      <ul>
        <li><em>You're French, aren't you?</em> : Tu es français, n'est-ce pas ?</li>
        <li><em>She can't swim, can she?</em></li>
        <li><em>Tom likes rugby, doesn't he?</em> (présent simple : do / does)</li>
        <li><em>They went to Wales, didn't they?</em> (prétérit : did)</li>
        <li><em>You haven't seen my keys, have you?</em></li>
        <li><em>It will be fine, won't it?</em></li>
      </ul>
      <p><strong>Cas particuliers</strong> : <em>I am right, aren't I?</em> ; <em>Let's go, shall we?</em> ; après un impératif : <em>Open the door, will you?</em> ; après <em>never, nobody, nothing</em> (sens négatif), le tag est affirmatif : <em>He never listens, does he?</em></p>
      <p><strong>Réponses courtes</strong> : on reprend aussi l'auxiliaire : <em>Do you like it? Yes, I do. / No, I don't.</em> Pour réagir : <em>So do I</em> (moi aussi), <em>Neither do I</em> (moi non plus).</p>
    `},
    {id: "voyager", title: "Voyager : déplacements, rencontres et découvertes", content: `
      <p>Le thème du voyage permet de réutiliser beaucoup de grammaire : present perfect pour les expériences (<em>Have you ever been abroad?</em>), prétérit pour raconter un séjour, futur pour un projet, comparatifs pour comparer des lieux. Dans le programme du cycle 4, il se rattache à l'axe « Voyages et migrations ».</p>

      <h4>1. Vocabulaire des transports et du voyage</h4>
      <ul>
        <li>Moyens de transport : <em>by plane / by train / by coach</em> (car) / <em>by boat / by car / by bike</em>, mais <em>on foot</em> (à pied).</li>
        <li><em>a trip</em> (un voyage, une sortie), <em>a journey</em> (un trajet), <em>to travel</em> (voyager), <em>a flight</em> (un vol), <em>a ticket</em> (un billet), <em>a return ticket</em> (aller-retour), <em>a single ticket</em> (aller simple).</li>
        <li><em>luggage</em> (bagages, indénombrable), <em>a suitcase</em> (une valise), <em>a backpack</em> (un sac à dos), <em>a passport</em>, <em>an ID card</em>.</li>
        <li>À l'aéroport : <em>to check in</em> (s'enregistrer), <em>the boarding gate</em> (porte d'embarquement), <em>to take off</em> (décoller), <em>to land</em> (atterrir), <em>a delay</em> (un retard), <em>customs</em> (la douane).</li>
        <li>Hébergement : <em>a hotel, a youth hostel</em> (auberge de jeunesse), <em>a host family</em> (famille d'accueil), <em>a campsite</em>, <em>to book</em> (réserver).</li>
        <li>Découverte : <em>sightseeing</em> (tourisme), <em>a landmark</em> (un monument emblématique), <em>a guided tour</em>, <em>a souvenir</em>.</li>
      </ul>

      <h4>2. Phrases utiles en situation</h4>
      <ul>
        <li><em>Excuse me, how can I get to the station?</em> : Excusez-moi, comment aller à la gare ?</li>
        <li><em>Go straight on, turn left, it's on your right.</em> : Allez tout droit, tournez à gauche, c'est sur votre droite.</li>
        <li><em>How much is a ticket to Oxford?</em> : Combien coûte un billet pour Oxford ?</li>
        <li><em>Could I have a single room for two nights, please?</em></li>
        <li><em>What time does the next train leave?</em></li>
        <li><em>Can you speak more slowly, please?</em></li>
      </ul>

      <h4>3. Raconter un voyage</h4>
      <p>On utilise le <strong>prétérit</strong> et des mots de liaison : <em>Last summer, I went to Scotland with my family. First we visited Edinburgh Castle, then we took a boat on Loch Ness. It was amazing, but it rained a lot! The people were very friendly.</em></p>
      <p>Adjectifs pour donner son avis : <em>amazing, breathtaking</em> (à couper le souffle), <em>crowded</em> (bondé), <em>exhausting</em> (épuisant), <em>disappointing</em> (décevant), <em>unforgettable</em> (inoubliable).</p>

      <h4>4. Migrations et échanges</h4>
      <ul>
        <li><em>to emigrate</em> (quitter son pays), <em>to immigrate</em> (s'installer dans un pays), <em>an immigrant, a refugee</em> (un réfugié), <em>to settle</em> (s'installer).</li>
        <li><strong>Ellis Island</strong> (New York) : île où ont transité environ 12 millions d'immigrants arrivant aux États-Unis entre 1892 et 1954.</li>
        <li><strong>Les Pilgrim Fathers</strong> : colons anglais arrivés en Amérique en 1620 sur le <em>Mayflower</em>.</li>
        <li><strong>La Grande Famine en Irlande</strong> (1845-1852) : elle a poussé environ un million d'Irlandais à émigrer, surtout vers les États-Unis.</li>
        <li>Échanges scolaires et programmes comme <strong>Erasmus+</strong> : <em>a pen pal</em> (correspondant), <em>an exchange student</em>.</li>
      </ul>

      <h4>5. Pièges fréquents</h4>
      <ul>
        <li><em>Travel</em> est surtout un verbe ; « un voyage » se dit <em>a trip</em> ou <em>a journey</em>.</li>
        <li><em>luggage</em> et <em>information</em> sont indénombrables : pas de -s, pas de <em>a</em>.</li>
        <li><em>I have been to London</em> (j'y suis allé) et non <em>I have been in London</em> pour une expérience.</li>
      </ul>
    `},
    {id: "ecole-travail", title: "L'école, le monde du travail et l'orientation", content: `
      <h4>1. L'école : vocabulaire</h4>
      <ul>
        <li>Matières : <em>Maths, English, French, History, Geography, Science, Biology, Physics, Chemistry, Technology, PE</em> (EPS), <em>Art, Music, Spanish, German</em>. Les noms de langues et de matières qui viennent de noms de pays prennent une majuscule.</li>
        <li><em>a timetable</em> (emploi du temps), <em>a break</em> (récréation), <em>homework</em> (devoirs, indénombrable), <em>a test / an exam</em>, <em>to pass an exam</em> (réussir), <em>to fail</em> (échouer), <em>a mark / a grade</em> (une note), <em>a uniform</em>, <em>a headteacher</em> (chef d'établissement), <em>a pupil</em> (élève).</li>
        <li>Attention : <em>to pass an exam</em> signifie réussir, et non « passer » ; « passer un examen » se dit <em>to take / to sit an exam</em>.</li>
      </ul>

      <h4>2. Le système scolaire britannique et américain</h4>
      <table>
        <tr><th>Royaume-Uni (Angleterre)</th><th>États-Unis</th></tr>
        <tr><td><em>primary school</em> (de 5 à 11 ans), puis <em>secondary school</em> (de 11 à 16 ou 18 ans)</td><td><em>elementary school</em>, <em>middle school</em>, puis <em>high school</em> (de 14 à 18 ans)</td></tr>
        <tr><td>Uniforme presque partout</td><td>Uniforme rare dans les écoles publiques</td></tr>
        <tr><td>Examens : <strong>GCSEs</strong> vers 16 ans, puis <strong>A-levels</strong> vers 18 ans</td><td>Classes nommées <em>freshman, sophomore, junior, senior</em> ; diplôme de fin d'études : <em>high school diploma</em>, cérémonie de <em>graduation</em></td></tr>
        <tr><td>Système de <em>houses</em> dans certaines écoles</td><td>Clubs, équipes sportives, <em>prom</em> (bal de fin d'année), <em>yearbook</em></td></tr>
      </table>
      <p>Exprimer une obligation à l'école : <em>In British schools, pupils have to wear a uniform. They don't have to go to school on Saturdays. They mustn't use their phones in class.</em></p>

      <h4>3. Les métiers</h4>
      <ul>
        <li><em>a doctor, a nurse</em> (infirmier, infirmière), <em>a teacher, an engineer</em> (ingénieur), <em>a lawyer</em> (avocat), <em>a police officer, a firefighter</em> (pompier), <em>a vet</em> (vétérinaire), <em>a plumber</em> (plombier), <em>an electrician, a hairdresser</em> (coiffeur), <em>a chef / a cook</em>, <em>a farmer</em>, <em>a mechanic</em>, <em>a web developer</em>, <em>a journalist</em>.</li>
        <li>On met toujours un article : <em>She is a nurse.</em> (et non <em>She is nurse</em>).</li>
        <li>Monde du travail : <em>a job</em> (un emploi), <em>work</em> (le travail, indénombrable), <em>a salary</em> (salaire), <em>a company</em> (entreprise), <em>an internship / a work placement</em> (stage, comme le stage d'observation de 3e), <em>a CV</em> (UK) / <em>a résumé</em> (US), <em>a job interview</em> (entretien d'embauche), <em>to apply for a job</em> (postuler), <em>skills</em> (compétences), <em>to be unemployed</em> (être au chômage).</li>
      </ul>

      <h4>4. Parler de son orientation et de ses projets</h4>
      <ul>
        <li><em>I'd like to be / to become a vet because I love animals.</em></li>
        <li><em>I'm going to go to a general high school / a vocational high school.</em> : Je vais aller au lycée général / professionnel.</li>
        <li><em>I'm interested in / I'm good at / I'm keen on computers.</em> (suivi d'un nom ou d'un verbe en -ing : <em>I'm good at drawing</em>).</li>
        <li><em>My dream job would be...</em> ; <em>When I grow up, I want to...</em></li>
        <li><em>If I could choose any job, I would be a pilot.</em> (if-clause de type 2)</li>
      </ul>
      <p>Raconter son stage : <em>I did my work placement in a bakery. I had to get up early. I learnt a lot and my tutor was very kind.</em></p>

      <h4>5. Pièges fréquents</h4>
      <ul>
        <li><em>to work</em> (travailler) et <em>a job</em> (un poste) : on dit <em>I'm looking for a job</em>, pas <em>a work</em>.</li>
        <li><em>College</em> en anglais désigne l'enseignement supérieur, pas le collège français (<em>secondary school / middle school</em>).</li>
        <li><em>A professor</em> enseigne à l'université ; un professeur de collège est <em>a teacher</em>.</li>
      </ul>
    `},
    {id: "environnement", title: "L'environnement et les défis du monde actuel", content: `
      <p>L'environnement est un thème central pour débattre, argumenter et proposer des solutions. Il mobilise les modaux (obligation, conseil), le futur, les if-clauses et la voix passive.</p>

      <h4>1. Vocabulaire des problèmes</h4>
      <ul>
        <li><em>climate change / global warming</em> : changement climatique / réchauffement climatique</li>
        <li><em>pollution, to pollute, greenhouse gases</em> (gaz à effet de serre), <em>CO2 emissions</em></li>
        <li><em>waste</em> (déchets, gaspillage), <em>to waste</em> (gaspiller), <em>litter</em> (détritus), <em>plastic</em></li>
        <li><em>deforestation, to cut down trees, drought</em> (sécheresse), <em>floods</em> (inondations), <em>wildfires</em> (feux de forêt)</li>
        <li><em>endangered species</em> (espèces menacées), <em>extinction, biodiversity</em></li>
        <li><em>sea levels are rising</em> : le niveau des mers monte ; <em>the ice caps are melting</em> : les calottes glaciaires fondent</li>
      </ul>

      <h4>2. Vocabulaire des solutions</h4>
      <ul>
        <li><em>to recycle, to reuse, to reduce</em> (la règle des trois R : <em>Reduce, Reuse, Recycle</em>)</li>
        <li><em>to save energy / water</em> (économiser), <em>to turn off the lights</em> (éteindre)</li>
        <li><em>renewable energy</em> (énergie renouvelable) : <em>solar panels</em> (panneaux solaires), <em>wind turbines</em> (éoliennes)</li>
        <li><em>public transport, to cycle, to carpool</em> (faire du covoiturage), <em>electric cars</em></li>
        <li><em>to sort the rubbish</em> (trier les déchets), <em>a bin</em> (poubelle), <em>organic food</em> (bio), <em>local products</em></li>
        <li><em>to protect, to raise awareness</em> (sensibiliser), <em>a protest / a strike</em> (une manifestation / une grève), <em>an activist</em></li>
      </ul>

      <h4>3. Argumenter</h4>
      <ul>
        <li>Donner son avis : <em>In my opinion, I think that, I believe that, as far as I'm concerned</em> (en ce qui me concerne).</li>
        <li>Accord et désaccord : <em>I agree with you. I disagree. I'm not sure.</em></li>
        <li>Ajouter : <em>moreover, besides, what's more</em> (de plus). Opposer : <em>however</em> (cependant), <em>but, on the other hand</em> (d'un autre côté). Conclure : <em>to conclude, in conclusion</em>.</li>
        <li>Cause et conséquence : <em>because, because of, so, that's why</em> (c'est pourquoi), <em>as a result</em>.</li>
      </ul>

      <h4>4. Phrases modèles avec la grammaire de 3e</h4>
      <ul>
        <li>Obligation et conseil : <em>We must reduce our waste. Governments should invest in clean energy. We mustn't throw litter on the ground.</em></li>
        <li>If-clause type 1 : <em>If we don't act now, the planet will get warmer.</em></li>
        <li>If-clause type 2 : <em>If I were the mayor, I would create more cycle lanes.</em></li>
        <li>Passif : <em>Millions of tonnes of plastic are thrown into the oceans every year.</em></li>
        <li>Present perfect : <em>Temperatures have risen since the 19th century.</em></li>
        <li>Comparatifs : <em>Bikes are cleaner and cheaper than cars.</em></li>
      </ul>

      <h4>5. Repères culturels</h4>
      <ul>
        <li><strong>Greta Thunberg</strong> : militante suédoise qui a lancé en 2018 la grève de l'école pour le climat, à l'origine du mouvement <em>Fridays for Future</em>. Elle s'exprime souvent en anglais.</li>
        <li><strong>The Great Pacific Garbage Patch</strong> : immense zone de déchets plastiques flottants dans l'océan Pacifique nord, appelée « le septième continent » en français.</li>
        <li><strong>Earth Day</strong> : journée de la Terre, créée aux États-Unis le 22 avril 1970.</li>
        <li><strong>L'Accord de Paris</strong> (2015) : accord international pour limiter le réchauffement climatique bien en dessous de 2 °C.</li>
        <li>Les <strong>national parks</strong> américains (Yellowstone, premier parc national du monde en 1872) et les feux de forêt en Australie et en Californie.</li>
      </ul>
    `},
    {id: "monde-anglophone", title: "Les pays anglophones et leurs repères culturels", content: `
      <p>L'anglais est langue officielle ou langue majeure dans de nombreux pays. Le programme demande de connaître des <strong>repères géographiques, historiques et culturels</strong> du monde anglophone.</p>

      <h4>1. Le Royaume-Uni (the United Kingdom)</h4>
      <ul>
        <li>Quatre nations : <strong>England</strong> (capitale London), <strong>Scotland</strong> (Edinburgh), <strong>Wales</strong> (le pays de Galles, Cardiff), <strong>Northern Ireland</strong> (Belfast). <em>Great Britain</em> désigne l'île (Angleterre, Écosse, pays de Galles) ; le Royaume-Uni ajoute l'Irlande du Nord.</li>
        <li>Monarchie constitutionnelle : le roi <strong>Charles III</strong> règne depuis 2022 (après Elizabeth II, reine de 1952 à 2022). Le pouvoir est exercé par le <em>Prime Minister</em> et le Parlement à Westminster.</li>
        <li>Le drapeau, <em>the Union Jack</em>, combine les croix de saint Georges (Angleterre), saint André (Écosse) et saint Patrick (Irlande).</li>
        <li>Le <strong>Brexit</strong> : par référendum en 2016, les Britanniques ont voté pour quitter l'Union européenne ; la sortie a eu lieu le 31 janvier 2020.</li>
        <li>Repères : Big Ben, Buckingham Palace, la Tour de Londres, Stonehenge ; Shakespeare (1564-1616), les Beatles, Harry Potter ; fêtes : <em>Bonfire Night</em> (5 novembre), <em>Remembrance Day</em> (11 novembre, coquelicot), Noël avec les <em>crackers</em>.</li>
      </ul>

      <h4>2. L'Irlande (the Republic of Ireland)</h4>
      <ul>
        <li>Capitale : Dublin. Pays indépendant, membre de l'Union européenne, monnaie : l'euro. Deux langues officielles : l'irlandais (gaélique) et l'anglais.</li>
        <li><strong>St Patrick's Day</strong> (17 mars) : fête du saint patron, avec le trèfle (<em>shamrock</em>) et la couleur verte.</li>
      </ul>

      <h4>3. Les États-Unis (the USA)</h4>
      <ul>
        <li>50 États, capitale : Washington, D.C. ; plus grande ville : New York. République fédérale dirigée par un président élu pour 4 ans.</li>
        <li>Indépendance : <strong>4 juillet 1776</strong> (<em>Independence Day</em>). Drapeau : <em>the Stars and Stripes</em> (50 étoiles pour les États, 13 bandes pour les colonies d'origine).</li>
        <li>Fêtes : <strong>Thanksgiving</strong> (4e jeudi de novembre), <em>Halloween</em> (31 octobre).</li>
        <li>Lutte pour les droits civiques : <strong>Rosa Parks</strong> refuse en 1955 de céder sa place dans un bus à Montgomery ; <strong>Martin Luther King</strong> prononce le discours « I have a dream » en 1963 à Washington. <strong>Barack Obama</strong> devient en 2009 le premier président afro-américain.</li>
        <li>Repères : la Statue de la Liberté, le Grand Canyon, Hollywood, la Silicon Valley.</li>
      </ul>

      <h4>4. Le Canada, l'Australie, la Nouvelle-Zélande et les autres</h4>
      <ul>
        <li><strong>Canada</strong> : capitale Ottawa ; deux langues officielles, l'anglais et le français (parlé surtout au Québec). Feuille d'érable sur le drapeau.</li>
        <li><strong>Australie</strong> : capitale Canberra (et non Sydney). Peuples autochtones : les <strong>Aborigènes</strong> ; Uluru (Ayers Rock) ; faune : kangourou, koala.</li>
        <li><strong>Nouvelle-Zélande</strong> : capitale Wellington ; peuple autochtone : les <strong>Maoris</strong> ; le <em>haka</em> des All Blacks (rugby).</li>
        <li><strong>Afrique du Sud</strong> : <strong>Nelson Mandela</strong>, emprisonné 27 ans pour sa lutte contre l'apartheid, devient président en 1994.</li>
        <li><strong>Inde</strong> : l'anglais y est une langue officielle associée, héritage de la colonisation britannique ; indépendance en 1947 avec Gandhi.</li>
        <li>Le <strong>Commonwealth</strong> : association de 56 pays, pour la plupart d'anciennes colonies britanniques.</li>
      </ul>

      <h4>5. Anglais britannique et américain</h4>
      <table>
        <tr><th>Britannique</th><th>Américain</th><th>Français</th></tr>
        <tr><td>flat</td><td>apartment</td><td>appartement</td></tr>
        <tr><td>lift</td><td>elevator</td><td>ascenseur</td></tr>
        <tr><td>holiday</td><td>vacation</td><td>vacances</td></tr>
        <tr><td>underground / tube</td><td>subway</td><td>métro</td></tr>
        <tr><td>chips</td><td>French fries</td><td>frites</td></tr>
        <tr><td>crisps</td><td>chips</td><td>chips</td></tr>
        <tr><td>football</td><td>soccer</td><td>football</td></tr>
        <tr><td>colour, centre</td><td>color, center</td><td>orthographe</td></tr>
      </table>

      <h4>6. Ce qu'on attend en 3e</h4>
      <p>En fin de cycle 4, l'objectif est le <strong>niveau A2 dans toutes les activités langagières</strong>, et B1 dans certaines (selon le programme). L'élève doit comprendre un document authentique simple, raconter, décrire, donner son avis et argumenter brièvement, à l'écrit comme à l'oral. À l'oral du brevet, une partie de la présentation peut se faire en langue étrangère.</p>
    `}
  ],
  periods: [
    {"id":"p1","label":"Chapitre 1 : Les présents","dates":"Sep","themeIds":["present"]},
    {"id":"p2","label":"Chapitre 2 : Raconter au passé","dates":"Sep–Oct","themeIds":["preterit","voyager"]},
    {"id":"p3","label":"Chapitre 3 : Le present perfect","dates":"Oct–Nov","themeIds":["presperf"]},
    {"id":"p4","label":"Chapitre 4 : Questions et relatives","dates":"Nov","themeIds":["relatifs-questions","monde-anglophone"]},
    {"id":"p5","label":"Chapitre 5 : Futur et orientation","dates":"Déc–Jan","themeIds":["futur","ecole-travail"]},
    {"id":"p6","label":"Chapitre 6 : Modaux et comparaisons","dates":"Jan–Fév","themeIds":["modaux","comparatifs"]},
    {"id":"p7","label":"Chapitre 7 : Passif et environnement","dates":"Mars","themeIds":["passif","environnement"]},
    {"id":"p8","label":"Chapitre 8 : If-clauses et discours indirect","dates":"Avr–Mai","themeIds":["ifclauses","discours"]},
    {"id":"brevet","label":"Révision brevet","dates":"Tout le programme","themeIds":["present","preterit","presperf","futur","modaux","comparatifs","passif","ifclauses","discours","relatifs-questions","voyager","ecole-travail","environnement","monde-anglophone"]}
  ]
};
