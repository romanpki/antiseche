// Allemand 6e (programme de langues vivantes du collège, BO n° 22 du 29 mai 2025, applicable en 6e depuis la rentrée 2025 ; débutant bilangue ou LV1, niveau A1 vers A1+)
COURS["allemand-6e"] = {
  label: "Allemand 6e",
  shortLabel: "Allemand",
  icon: "🇩🇪",
  level: "6e",
  color: "emc",
  cardClass: "emc",
  themeClass: "emc-theme",
  badgeClass: "badge-cm2-e",
  desc: "Se présenter, famille, sein et haben, place du verbe, école, loisirs, pays germanophones",
  themes: [
    {id: "se-presenter", title: "Se présenter et bien prononcer", content: `
      <h4>Saluer</h4>
      <ul>
        <li><em>Hallo!</em> (Salut, bonjour), <em>Guten Morgen!</em> (Bonjour, le matin), <em>Guten Tag!</em> (Bonjour, dans la journée), <em>Guten Abend!</em> (Bonsoir), <em>Gute Nacht!</em> (Bonne nuit).</li>
        <li><em>Tschüs!</em> (Salut, au revoir), <em>Auf Wiedersehen!</em> (Au revoir, poli), <em>Bis morgen!</em> (À demain).</li>
        <li>En Autriche et dans le sud de l'Allemagne on dit souvent <em>Grüß Gott!</em> ; en Suisse <em>Grüezi!</em> ; entre amis en Autriche <em>Servus!</em></li>
      </ul>

      <h4>Se présenter</h4>
      <ul>
        <li><em>Wie heißt du?</em> : Comment t'appelles-tu ? → <em>Ich heiße Léa.</em> ou <em>Ich bin Léa.</em> ou <em>Mein Name ist Léa.</em></li>
        <li><em>Wie alt bist du?</em> : Quel âge as-tu ? → <em>Ich bin elf (Jahre alt).</em> Comme en anglais, on <strong>est</strong> son âge (verbe <em>sein</em>).</li>
        <li><em>Woher kommst du?</em> : D'où viens-tu ? → <em>Ich komme aus Frankreich.</em></li>
        <li><em>Wo wohnst du?</em> : Où habites-tu ? → <em>Ich wohne in Lille.</em></li>
        <li><em>Wie geht's?</em> : Comment ça va ? → <em>Gut, danke! Und dir?</em> (Bien, merci ! Et toi ?) ; <em>Super! / Es geht. / Nicht so gut. / Schlecht.</em></li>
        <li><em>Wer ist das?</em> : Qui est-ce ? → <em>Das ist mein Freund Paul.</em></li>
        <li><em>Danke!</em> (Merci), <em>Bitte!</em> (S'il te plaît, ou De rien).</li>
      </ul>
      <p><strong>du ou Sie ?</strong> On dit <em>du</em> (tu) à un camarade, un enfant, un membre de la famille ; <em>Sie</em> (vous de politesse, avec majuscule) à un adulte qu'on ne connaît pas ou à un professeur : <em>Wie heißen Sie?</em></p>

      <h4>Les règles de prononciation à connaître</h4>
      <ul>
        <li><strong>u</strong> se dit « ou » : <em>gut</em> ; <strong>ü</strong> se dit « u » : <em>fünf</em> ; <strong>ö</strong> se dit « eu » : <em>schön</em> ; <strong>ä</strong> se dit « è » : <em>Mädchen</em>. Les deux points s'appellent l'<em>Umlaut</em> (inflexion).</li>
        <li><strong>ei</strong> se dit « aï » : <em>drei, heißen</em> ; <strong>ie</strong> se dit « i » long : <em>vier, wie</em> ; <strong>eu / äu</strong> se disent « oï » : <em>neun, Deutsch</em> ; <strong>au</strong> se dit « aou » : <em>Haus</em>.</li>
        <li><strong>w</strong> se dit « v » : <em>wo, Wien</em> ; <strong>v</strong> se dit souvent « f » : <em>Vater, vier</em> ; <strong>z</strong> se dit « ts » : <em>zehn, Zoo</em> ; <strong>j</strong> se dit « y » : <em>ja</em>.</li>
        <li><strong>h</strong> en début de mot est <strong>expiré</strong> (on souffle) : <em>Hallo, Hund</em>. Après une voyelle, il est muet et allonge la voyelle : <em>wohnen</em>.</li>
        <li><strong>ch</strong> a deux sons : « r » raclé au fond de la gorge après a, o, u, au (<em>acht, Buch</em>), et un son chuinté doux après e, i, ä, ö, ü et consonnes (<em>ich, Mädchen</em>). <strong>sch</strong> se dit « ch » : <em>Schule</em>.</li>
        <li><strong>st</strong> et <strong>sp</strong> en début de mot se disent « cht » et « chp » : <em>Stadt, Sport</em>.</li>
        <li><strong>ß</strong> (<em>Eszett</em>) se dit « ss » : <em>heißen, Straße</em>.</li>
        <li>Le <strong>-e</strong> final se prononce (« e » léger) : <em>Schule, Tante</em>. Le <strong>-r</strong> final s'entend comme un « a » léger : <em>Vater</em>. <strong>-ig</strong> en fin de mot se dit comme <em>ich</em> : <em>zwanzig</em>.</li>
        <li>L'<strong>accent tonique</strong> est en général sur la <strong>première syllabe</strong> : <em>VAter, MUTter</em>.</li>
      </ul>
      <p><strong>L'alphabet</strong> : <em>Wie schreibt man das?</em> (Comment ça s'écrit ?). Lettres pièges : A [a], E [é], I [i], J [yot], V [faou], W [vé], Y [upsilonn], Z [tsèt].</p>
      <p><strong>Majuscule</strong> : en allemand, <strong>tous les noms communs</strong> prennent une majuscule : <em>der Hund, die Schule, das Buch</em>.</p>
    `},
    {id: "nombres", title: "Les nombres et l'âge", content: `
      <h4>De 0 à 12</h4>
      <p><em>null</em> (0), <em>eins</em> (1), <em>zwei</em> (2), <em>drei</em> (3), <em>vier</em> (4), <em>fünf</em> (5), <em>sechs</em> (6), <em>sieben</em> (7), <em>acht</em> (8), <em>neun</em> (9), <em>zehn</em> (10), <em>elf</em> (11), <em>zwölf</em> (12).</p>

      <h4>De 13 à 19 : unité + zehn</h4>
      <p><em>dreizehn, vierzehn, fünfzehn, sechzehn, siebzehn, achtzehn, neunzehn</em>.</p>
      <p><strong>Pièges d'orthographe</strong> : <em>sechzehn</em> (16, sans s) et <em>siebzehn</em> (17, sans en). Même chose pour <em>sechzig</em> (60) et <em>siebzig</em> (70).</p>

      <h4>Les dizaines : -zig</h4>
      <p><em>zwanzig</em> (20), <em>dreißig</em> (30, avec ß et non z !), <em>vierzig</em> (40), <em>fünfzig</em> (50), <em>sechzig</em> (60), <em>siebzig</em> (70), <em>achtzig</em> (80), <em>neunzig</em> (90), <em>hundert</em> (100).</p>

      <h4>Les nombres composés : à l'envers !</h4>
      <p>En allemand, on dit <strong>l'unité d'abord</strong>, puis <em>und</em>, puis la dizaine, en <strong>un seul mot</strong> :</p>
      <ul>
        <li>21 = <em>einundzwanzig</em> (« un et vingt ») ; attention, <em>eins</em> perd son s : <em>ein</em>und...</li>
        <li>34 = <em>vierunddreißig</em> ; 57 = <em>siebenundfünfzig</em> ; 99 = <em>neunundneunzig</em>.</li>
        <li>Quand on écrit un nombre dicté, il faut donc écrire le chiffre des unités en premier : en entendant « fünfundvierzig », on note 45 (et non 54).</li>
      </ul>

      <h4>Utiliser les nombres</h4>
      <ul>
        <li>L'âge : <em>Wie alt bist du? Ich bin zwölf.</em> <em>Wie alt ist dein Bruder? Er ist acht.</em></li>
        <li>Le téléphone : <em>Wie ist deine Telefonnummer?</em> On dit souvent les chiffres deux par deux ; on dit parfois <em>zwo</em> au lieu de <em>zwei</em> pour éviter la confusion avec <em>drei</em>.</li>
        <li>Calculer : <em>Zwei plus drei ist fünf.</em> (2 + 3 = 5) <em>Zehn minus vier ist sechs.</em> <em>Drei mal vier ist zwölf.</em> (3 × 4 = 12)</li>
        <li>Les prix : <em>Was kostet das? Das kostet drei Euro fünfzig.</em> (3,50 €). L'Allemagne et l'Autriche utilisent l'euro ; la Suisse utilise le <strong>franc suisse</strong>.</li>
        <li>Combien ? : <em>Wie viele Geschwister hast du?</em> (Combien de frères et sœurs as-tu ?)</li>
      </ul>

      <h4>Les ordinaux (A1+)</h4>
      <p>Pour les dates et le rang : <em>der erste</em> (1er), <em>der zweite</em> (2e), <em>der dritte</em> (3e, irrégulier), <em>der vierte</em>, <em>der siebte</em> (irrégulier) ; jusqu'à 19 on ajoute <strong>-te</strong>, à partir de 20 on ajoute <strong>-ste</strong> : <em>der zwanzigste</em>. À l'écrit, on met un <strong>point</strong> après le chiffre : <em>der 3. Mai</em> = le 3 mai.</p>

      <h4>Les années</h4>
      <p>Jusqu'en 1999, on lit par centaines : 1756 = <em>siebzehnhundertsechsundfünfzig</em> (« dix-sept cent cinquante-six ») ; à partir de 2000 : 2026 = <em>zweitausendsechsundzwanzig</em>.</p>
      <p><strong>En contrôle</strong> : écrire des nombres en lettres sans oublier l'inversion, éviter les pièges <em>sechzehn, siebzehn, dreißig</em>, comprendre un nombre dicté.</p>
    `},
    {id: "sein-haben-verbes", title: "Conjuguer sein, haben et les verbes au présent", content: `
      <h4>Les pronoms personnels sujets</h4>
      <p><em>ich</em> (je), <em>du</em> (tu), <em>er</em> (il), <em>sie</em> (elle), <em>es</em> (neutre : il ou elle, pour un nom neutre comme <em>das Kind</em>), <em>wir</em> (nous), <em>ihr</em> (vous, plusieurs personnes que l'on tutoie), <em>sie</em> (ils, elles), <em>Sie</em> (vous de politesse).</p>
      <p><strong>Piège</strong> : <em>sie</em> peut signifier « elle » (verbe au singulier : <em>sie ist</em>) ou « ils, elles » (verbe au pluriel : <em>sie sind</em>). C'est la conjugaison qui permet de savoir.</p>

      <h4>sein (être) et haben (avoir)</h4>
      <table>
        <tr><th>Pronom</th><th>sein</th><th>haben</th></tr>
        <tr><td>ich</td><td>bin</td><td>habe</td></tr>
        <tr><td>du</td><td>bist</td><td>hast</td></tr>
        <tr><td>er / sie / es</td><td>ist</td><td>hat</td></tr>
        <tr><td>wir</td><td>sind</td><td>haben</td></tr>
        <tr><td>ihr</td><td>seid</td><td>habt</td></tr>
        <tr><td>sie / Sie</td><td>sind</td><td>haben</td></tr>
      </table>
      <p>Exemples : <em>Ich bin müde.</em> (Je suis fatigué.) <em>Wir sind Freunde.</em> (Nous sommes amis.) <em>Hast du einen Bruder?</em> (As-tu un frère ?) <em>Sie hat eine Katze.</em> (Elle a un chat.)</p>
      <p><strong>Pièges</strong> : <em>ihr seid</em> (vous êtes) s'écrit avec un d, à ne pas confondre avec <em>seit</em> (depuis) ; <em>du hast</em> et <em>er hat</em> perdent le b.</p>

      <h4>Les verbes réguliers au présent</h4>
      <p>On enlève <strong>-en</strong> de l'infinitif pour obtenir le radical, puis on ajoute les terminaisons <strong>-e, -st, -t, -en, -t, -en</strong>.</p>
      <table>
        <tr><th>wohnen (habiter)</th><th>spielen (jouer)</th></tr>
        <tr><td>ich wohne</td><td>ich spiele</td></tr>
        <tr><td>du wohnst</td><td>du spielst</td></tr>
        <tr><td>er / sie / es wohnt</td><td>er / sie / es spielt</td></tr>
        <tr><td>wir wohnen</td><td>wir spielen</td></tr>
        <tr><td>ihr wohnt</td><td>ihr spielt</td></tr>
        <tr><td>sie / Sie wohnen</td><td>sie / Sie spielen</td></tr>
      </table>
      <ul>
        <li>Autres verbes réguliers : <em>kommen</em> (venir), <em>machen</em> (faire), <em>hören</em> (écouter), <em>lernen</em> (apprendre), <em>tanzen</em> (danser), <em>malen</em> (peindre), <em>schwimmen</em> (nager).</li>
        <li>Radical en -t ou -d : on ajoute un <strong>e</strong> : <em>arbeiten → du arbeitest, er arbeitet</em>.</li>
        <li>Radical en -s, -ß, -z : <em>heißen → du heißt</em> (pas de s en plus) ; <em>tanzen → du tanzt</em>.</li>
      </ul>

      <h4>Quelques verbes forts (le radical change avec du et er/sie/es)</h4>
      <ul>
        <li><em>fahren</em> (aller en véhicule) : <em>ich fahre, du fährst, er fährt</em>.</li>
        <li><em>lesen</em> (lire) : <em>ich lese, du liest, er liest</em>.</li>
        <li><em>sprechen</em> (parler) : <em>ich spreche, du sprichst, er spricht</em>.</li>
        <li><em>essen</em> (manger) : <em>ich esse, du isst, er isst</em>.</li>
        <li><em>sehen</em> (voir) : <em>ich sehe, du siehst, er sieht</em>.</li>
      </ul>

      <h4>mögen et möchte</h4>
      <ul>
        <li><em>mögen</em> (aimer bien) : <em>ich mag, du magst, er mag, wir mögen, ihr mögt, sie mögen</em>. <em>Ich mag Pizza.</em> <em>Er mag keine Tomaten.</em> (Il n'aime pas les tomates.)</li>
        <li><em>möchte</em> (je voudrais, poli) : <em>ich möchte, du möchtest, er möchte</em>. <em>Ich möchte ein Eis, bitte.</em> (Je voudrais une glace, s'il vous plaît.)</li>
        <li>Attention : avec <em>ich mag</em> et <em>er mag</em>, pas de terminaison -e ni -t.</li>
      </ul>
      <p><strong>Au passé (à reconnaître)</strong> : <em>ich war</em> (j'étais), <em>ich hatte</em> (j'avais) ; dans les contes : <em>Es war einmal...</em> (Il était une fois...).</p>
    `},
    {id: "famille", title: "La famille, le génitif saxon et les possessifs", content: `
      <h4>Le vocabulaire de la famille</h4>
      <ul>
        <li><em>die Familie</em> (la famille), <em>die Eltern</em> (les parents, toujours pluriel), <em>der Vater / der Papa</em>, <em>die Mutter / die Mama</em>.</li>
        <li><em>der Bruder</em> (pluriel <em>die Brüder</em>), <em>die Schwester</em> (pluriel <em>die Schwestern</em>), <em>die Geschwister</em> (les frères et sœurs).</li>
        <li><em>der Sohn</em> (le fils), <em>die Tochter</em> (la fille de quelqu'un), <em>das Kind</em> (l'enfant, pluriel <em>die Kinder</em>), <em>das Baby</em>.</li>
        <li><em>die Großeltern</em> : <em>der Großvater / der Opa</em>, <em>die Großmutter / die Oma</em>.</li>
        <li><em>der Onkel</em>, <em>die Tante</em>, <em>der Cousin</em>, <em>die Cousine</em>, <em>die Zwillinge</em> (les jumeaux).</li>
        <li>Familles recomposées : <em>die Patchworkfamilie</em>, <em>der Stiefvater</em> (beau-père), <em>die Stiefmutter</em>, <em>der Halbbruder</em> (demi-frère : <em>halb</em> = demi), <em>die Halbschwester</em>. <em>das Einzelkind</em> : l'enfant unique. <em>das Familienmitglied</em> : le membre de la famille.</li>
      </ul>
      <p>Le genre suit souvent le sexe de la personne : <em>der</em> pour les hommes, <em>die</em> pour les femmes. Exception : <em>das Mädchen</em> (la fille, la jeune fille) est neutre, comme tous les mots en <strong>-chen</strong>.</p>

      <h4>Les déterminants possessifs</h4>
      <table>
        <tr><th>Possesseur</th><th>masculin / neutre</th><th>féminin / pluriel</th></tr>
        <tr><td>ich</td><td>mein (mon)</td><td>meine (ma, mes)</td></tr>
        <tr><td>du</td><td>dein (ton)</td><td>deine (ta, tes)</td></tr>
        <tr><td>er / es</td><td>sein (son, à lui)</td><td>seine (sa, ses, à lui)</td></tr>
        <tr><td>sie (elle)</td><td>ihr (son, à elle)</td><td>ihre (sa, ses, à elle)</td></tr>
        <tr><td>wir</td><td>unser (notre)</td><td>unsere (notre, nos)</td></tr>
        <tr><td>ihr</td><td>euer (votre)</td><td>eure (votre, vos)</td></tr>
        <tr><td>sie (ils) / Sie</td><td>ihr / Ihr (leur, votre)</td><td>ihre / Ihre</td></tr>
      </table>
      <ul>
        <li>On ajoute <strong>-e</strong> devant un nom <strong>féminin</strong> ou <strong>pluriel</strong> : <em>mein Vater, meine Mutter, meine Eltern</em> ; <em>mein Kind</em> (neutre, sans -e).</li>
        <li><strong>Grand piège</strong> : comme en anglais, le choix dépend du <strong>possesseur</strong>. <em>Tim und seine Schwester</em> : Tim et sa sœur. <em>Lisa und ihr Bruder</em> : Lisa et son frère. Puis la terminaison s'accorde avec le nom possédé.</li>
      </ul>

      <h4>Le génitif saxon</h4>
      <p>Pour dire « le frère de Paul », on place le <strong>nom du possesseur</strong> en premier, avec un <strong>-s collé, sans apostrophe</strong>, puis le nom possédé <strong>sans article</strong> :</p>
      <ul>
        <li><em>Pauls Bruder</em> : le frère de Paul.</li>
        <li><em>Annas Katze</em> : le chat d'Anna.</li>
        <li><em>Opas Auto</em> : la voiture de papi.</li>
        <li>Si le nom se termine déjà par <strong>s, ß, x ou z</strong>, on met seulement une apostrophe : <em>Max' Schwester</em>, <em>Hans' Hund</em>.</li>
      </ul>
      <p><strong>Piège</strong> : ne pas écrire <em>Paul's Bruder</em> comme en anglais.</p>

      <h4>Présenter sa famille</h4>
      <p><em>Das ist meine Familie. Mein Vater heißt Marc, er ist 42 Jahre alt. Meine Mutter heißt Julie. Ich habe einen Bruder und eine Schwester. Mein Bruder heißt Hugo und meine Schwester heißt Emma. Hugos Hund heißt Rex.</em> : Voici ma famille. Mon père s'appelle Marc, il a 42 ans. Ma mère s'appelle Julie. J'ai un frère et une sœur. Mon frère s'appelle Hugo et ma sœur s'appelle Emma. Le chien de Hugo s'appelle Rex.</p>
      <p><em>Hast du Geschwister? Nein, ich habe keine Geschwister, ich bin Einzelkind.</em> : As-tu des frères et sœurs ? Non, je n'en ai pas, je suis enfant unique.</p>
    `},
    {id: "articles-pluriel", title: "Les articles der, die, das, ein, kein et le pluriel", content: `
      <h4>Trois genres</h4>
      <p>Chaque nom allemand a un genre : <strong>masculin</strong> (<em>der</em>), <strong>féminin</strong> (<em>die</em>) ou <strong>neutre</strong> (<em>das</em>). Le genre n'est pas toujours le même qu'en français : <em>die Sonne</em> (le soleil, féminin), <em>der Mond</em> (la lune, masculin), <em>das Buch</em> (le livre, neutre). Il faut donc <strong>apprendre chaque nom avec son article</strong>.</p>
      <p>Astuces : les mots en <strong>-chen</strong> et <strong>-lein</strong> sont neutres (<em>das Mädchen, das Brötchen</em>) ; les mots en <strong>-ung</strong>, <strong>-ei</strong>, <strong>-in</strong> sont féminins (<em>die Zeitung</em>) ; les jours, mois et saisons sont masculins.</p>

      <h4>Articles définis et indéfinis (au nominatif, sujet)</h4>
      <table>
        <tr><th></th><th>masculin</th><th>féminin</th><th>neutre</th><th>pluriel</th></tr>
        <tr><td>défini (le, la, les)</td><td>der</td><td>die</td><td>das</td><td>die</td></tr>
        <tr><td>indéfini (un, une)</td><td>ein</td><td>eine</td><td>ein</td><td>Ø (pas d'article)</td></tr>
        <tr><td>négatif (pas de)</td><td>kein</td><td>keine</td><td>kein</td><td>keine</td></tr>
      </table>
      <ul>
        <li>Au pluriel, l'article défini est <strong>toujours die</strong>, quel que soit le genre : <em>der Hund → die Hunde</em>, <em>das Buch → die Bücher</em>.</li>
        <li>Il n'y a pas d'article indéfini au pluriel : <em>Ich habe Freunde.</em> (J'ai des amis.)</li>
      </ul>

      <h4>Le complément de haben : ein devient einen au masculin</h4>
      <p>Après <em>haben</em> (et d'autres verbes), le nom est complément d'objet (accusatif). Seul le <strong>masculin change</strong> : <em>ein → einen</em>, <em>kein → keinen</em>, <em>der → den</em>.</p>
      <ul>
        <li><em>Ich habe einen Bruder.</em> (masculin) ; <em>Ich habe eine Schwester.</em> (féminin, inchangé) ; <em>Ich habe ein Pferd.</em> (neutre, inchangé).</li>
        <li><em>Ich habe keinen Hund.</em> (Je n'ai pas de chien.)</li>
      </ul>

      <h4>kein ou nicht ?</h4>
      <ul>
        <li><strong>kein</strong> nie un nom qui serait précédé de <em>ein</em> ou sans article : <em>Das ist kein Hund, das ist eine Katze.</em> <em>Ich habe keine Geschwister.</em> <em>Ich habe keine Zeit.</em> (Je n'ai pas le temps.)</li>
        <li><strong>nicht</strong> nie un verbe, un adjectif, ou un nom avec article défini ou possessif : <em>Ich spiele nicht.</em> <em>Er ist nicht groß.</em> <em>Das ist nicht mein Buch.</em></li>
      </ul>
      <p><strong>Piège</strong> : « Ich habe nicht einen Hund » est incorrect ; on dit <em>Ich habe keinen Hund</em>.</p>

      <h4>Le pluriel des noms</h4>
      <p>Il existe plusieurs façons de former le pluriel ; on l'apprend avec le nom :</p>
      <ul>
        <li><strong>-e</strong> (souvent avec Umlaut) : <em>der Hund → die Hunde</em>, <em>der Freund → die Freunde</em>, <em>die Maus → die Mäuse</em>.</li>
        <li><strong>-er</strong> (avec Umlaut si possible) : <em>das Kind → die Kinder</em>, <em>das Buch → die Bücher</em>, <em>das Haus → die Häuser</em>.</li>
        <li><strong>-n / -en</strong> (la plupart des féminins) : <em>die Katze → die Katzen</em>, <em>die Schwester → die Schwestern</em>, <em>die Frau → die Frauen</em>.</li>
        <li><strong>-s</strong> (mots étrangers, mots en voyelle) : <em>das Auto → die Autos</em>, <em>der Opa → die Opas</em>, <em>das Hobby → die Hobbys</em>.</li>
        <li><strong>Ø</strong> (aucun changement, parfois Umlaut) : <em>das Mädchen → die Mädchen</em>, <em>der Lehrer → die Lehrer</em>, <em>der Bruder → die Brüder</em>, <em>der Vater → die Väter</em>.</li>
      </ul>
      <p>Dans un dictionnaire, on trouve par exemple : <em>Hund, der, -e</em> (pluriel : <em>Hunde</em>) ou <em>Buch, das, ¨-er</em> (pluriel : <em>Bücher</em>).</p>
      <p><strong>Féminin des noms de personne</strong> : on ajoute <strong>-in</strong> : <em>der Lehrer → die Lehrerin</em> (professeure), <em>der Freund → die Freundin</em>, <em>der Schweizer → die Schweizerin</em>.</p>
    `},
    {id: "place-verbe", title: "La place du verbe et les questions", content: `
      <h4>La règle d'or : le verbe conjugué en 2e position</h4>
      <p>Dans une phrase déclarative, le <strong>verbe conjugué</strong> est toujours le <strong>2e élément</strong> (pas forcément le 2e mot !). Si la phrase ne commence pas par le sujet, le sujet passe <strong>juste après le verbe</strong> : c'est l'<strong>inversion</strong>.</p>
      <ul>
        <li><em>Ich spiele heute Fußball.</em> (Je joue au foot aujourd'hui.)</li>
        <li><em>Heute spiele ich Fußball.</em> (Aujourd'hui, je joue au foot.) et non « Heute ich spiele ».</li>
        <li><em>Am Samstag fahre ich nach Berlin.</em> (Samedi, je vais à Berlin.)</li>
        <li><em>Mein kleiner Bruder hat einen Hund.</em> : « Mein kleiner Bruder » forme un seul élément ; le verbe <em>hat</em> est donc bien en 2e position.</li>
      </ul>

      <h4>Les questions</h4>
      <ul>
        <li><strong>Question fermée</strong> (réponse oui ou non) : le <strong>verbe en 1re position</strong>. <em>Wohnst du in Paris? Ja, ich wohne in Paris. / Nein, ich wohne in Lyon.</em> <em>Hast du ein Haustier?</em></li>
        <li><strong>Question ouverte</strong> (avec mot interrogatif, les <em>W-Fragen</em>) : <strong>mot interrogatif + verbe + sujet</strong>. <em>Wo wohnst du?</em></li>
      </ul>
      <table>
        <tr><th>Mot interrogatif</th><th>Sens</th><th>Exemple</th></tr>
        <tr><td>wer</td><td>qui</td><td><em>Wer ist das?</em></td></tr>
        <tr><td>was</td><td>que, quoi</td><td><em>Was machst du?</em></td></tr>
        <tr><td>wo</td><td>où (sans mouvement)</td><td><em>Wo wohnst du?</em></td></tr>
        <tr><td>woher</td><td>d'où</td><td><em>Woher kommst du?</em></td></tr>
        <tr><td>wann</td><td>quand</td><td><em>Wann hast du Geburtstag?</em></td></tr>
        <tr><td>wie</td><td>comment</td><td><em>Wie heißt du?</em></td></tr>
        <tr><td>wie viel / wie viele</td><td>combien</td><td><em>Wie viele Geschwister hast du?</em></td></tr>
        <tr><td>warum</td><td>pourquoi</td><td><em>Warum magst du Mathe?</em></td></tr>
      </table>
      <p><strong>Piège</strong> : <em>wer</em> veut dire « qui » (et non « où ») ; <em>wo</em> veut dire « où ».</p>

      <h4>Le verbe en fin de phrase</h4>
      <ul>
        <li>Avec un <strong>modal</strong> (<em>können, möchte, müssen, wollen</em>), le modal est en 2e position et l'<strong>infinitif va à la fin</strong> : <em>Ich kann gut schwimmen.</em> (Je sais bien nager.) <em>Ich möchte ins Kino gehen.</em></li>
        <li>Les <strong>verbes à particule séparable</strong> : la particule part <strong>à la fin</strong>. <em>aufstehen</em> (se lever) : <em>Ich stehe um 7 Uhr auf.</em> <em>fernsehen</em> (regarder la télé) : <em>Er sieht am Abend fern.</em> <em>einkaufen</em> (faire les courses) : <em>Wir kaufen am Samstag ein.</em></li>
      </ul>

      <h4>Les connecteurs</h4>
      <ul>
        <li><em>und</em> (et), <em>aber</em> (mais), <em>oder</em> (ou), <em>denn</em> (car) <strong>ne comptent pas</strong> comme un élément : l'ordre ne change pas. <em>Ich spiele Tennis, aber ich spiele nicht gut.</em></li>
        <li><em>dann</em> (ensuite), <em>später</em> (plus tard), <em>also</em> (donc) <strong>comptent</strong> comme un élément : inversion. <em>Dann esse ich.</em> (Ensuite je mange.)</li>
        <li>Modalisateurs : <em>vielleicht</em> (peut-être), <em>sicher</em> (sûrement), <em>leider</em> (malheureusement), <em>zum Glück</em> (heureusement), <em>zum Beispiel</em> (par exemple).</li>
      </ul>

      <h4>L'impératif (à reconnaître)</h4>
      <p>Les consignes de classe : <em>Hör zu!</em> (Écoute !), <em>Komm!</em> (Viens !), <em>Lies!</em> (Lis !), <em>Schreib!</em> (Écris !), <em>Sei leise!</em> (Sois silencieux !), <em>Öffnet die Bücher!</em> (Ouvrez les livres !). Le verbe est en 1re position.</p>
    `},
    {id: "ecole", title: "L'école et les matières", content: `
      <h4>Les fournitures scolaires (die Schulsachen)</h4>
      <ul>
        <li><em>die Schultasche</em> ou <em>der Schulranzen</em> (le cartable), <em>das Mäppchen</em> (la trousse), <em>das Heft</em> (le cahier), <em>das Buch</em> (le livre), <em>der Kuli</em> (le stylo bille), <em>der Füller</em> (le stylo plume), <em>der Bleistift</em> (le crayon à papier), <em>der Radiergummi</em> (la gomme), <em>das Lineal</em> (la règle), <em>die Schere</em> (les ciseaux), <em>der Kleber</em> (la colle), <em>der Spitzer</em> (le taille-crayon), <em>der Taschenrechner</em> (la calculatrice).</li>
        <li><em>Was hast du in deinem Mäppchen? Ich habe einen Kuli, einen Bleistift und eine Schere.</em> (attention à <em>einen</em> au masculin après <em>haben</em>).</li>
      </ul>

      <h4>Les matières (die Fächer)</h4>
      <p><em>Deutsch</em> (allemand), <em>Englisch</em>, <em>Französisch</em>, <em>Mathe</em> (maths), <em>Bio</em> (SVT), <em>Physik</em>, <em>Erdkunde</em> (géographie), <em>Geschichte</em> (histoire), <em>Kunst</em> (arts plastiques), <em>Musik</em>, <em>Sport</em> (EPS), <em>Technik</em> (technologie).</p>
      <ul>
        <li><em>Was ist dein Lieblingsfach?</em> (Quelle est ta matière préférée ?) <em>Mein Lieblingsfach ist Sport.</em> <em>Lieblings-</em> + nom = ... préféré : <em>mein Lieblingstier</em> (mon animal préféré).</li>
        <li><em>Wie findest du Mathe?</em> (Comment trouves-tu les maths ?) <em>Ich finde Mathe toll / super / interessant / leicht</em> (facile) / <em>schwer</em> (difficile) / <em>langweilig</em> (ennuyeux) / <em>doof</em> (nul).</li>
        <li><em>Ich habe Deutsch gern.</em> / <em>Ich mag Musik.</em> / <em>Ich mag Bio nicht.</em></li>
      </ul>

      <h4>L'emploi du temps (der Stundenplan)</h4>
      <ul>
        <li><em>Was hast du am Montag?</em> (Qu'as-tu le lundi ?) <em>Am Montag habe ich Mathe, Deutsch und Sport.</em> Remarque l'inversion : <em>Am Montag</em> (1er élément) + <em>habe</em> (verbe) + <em>ich</em>.</li>
        <li><em>die Stunde</em> (l'heure de cours), <em>die Pause</em> (la récréation), <em>die Hausaufgaben</em> (les devoirs), <em>die Klasse</em> (la classe), <em>der Lehrer / die Lehrerin</em> (le, la professeur), <em>der Schüler / die Schülerin</em> (l'élève), <em>die Mensa</em> (la cantine).</li>
      </ul>

      <h4>L'école en Allemagne</h4>
      <ul>
        <li>Les enfants vont 4 ans à la <strong>Grundschule</strong> (école primaire), de 6 à 10 ans environ, puis entrent dans une école secondaire : le <strong>Gymnasium</strong> (jusqu'à l'<em>Abitur</em>, l'équivalent du bac), la <em>Realschule</em> ou la <em>Gesamtschule</em> selon les Länder.</li>
        <li>Le jour de leur entrée à l'école, les enfants reçoivent une <strong>Schultüte</strong> : un grand cornet en carton rempli de bonbons et de fournitures.</li>
        <li>Les cours commencent tôt (vers 8 h) et finissent souvent vers <strong>13 h</strong> ; de plus en plus d'écoles proposent l'après-midi (<em>Ganztagsschule</em>).</li>
        <li><strong>Les notes vont de 1 à 6</strong> : <strong>1 est la meilleure note</strong> (<em>sehr gut</em>), 6 la pire (<em>ungenügend</em>). Une « 1 » en Allemagne est donc une excellente note !</li>
        <li>Les dates des vacances changent selon le <em>Land</em> (la région).</li>
      </ul>
      <p>Exemple : <em>Ich bin in der Klasse 6b. Mein Lieblingsfach ist Kunst, denn ich male gern. Mathe finde ich schwer.</em> : Je suis en 6e B. Ma matière préférée est les arts plastiques car j'aime peindre. Je trouve les maths difficiles.</p>
    `},
    {id: "loisirs", title: "Les loisirs et les goûts", content: `
      <h4>Les activités</h4>
      <ul>
        <li>Avec <em>spielen</em> (jouer) : <em>Fußball, Tennis, Basketball, Handball</em> (sport très populaire en Allemagne), <em>Computerspiele</em> (jeux vidéo), <em>Karten</em> (aux cartes), <em>Gitarre, Klavier</em> (piano), <em>Geige</em> (violon). Pas d'article : <em>Ich spiele Gitarre.</em></li>
        <li>Autres verbes : <em>schwimmen</em> (nager), <em>tanzen</em> (danser), <em>lesen</em> (lire), <em>malen</em> (peindre), <em>zeichnen</em> (dessiner), <em>singen</em> (chanter), <em>reiten</em> (faire du cheval), <em>Rad fahren</em> (faire du vélo), <em>Musik hören</em> (écouter de la musique), <em>Freunde treffen</em> (retrouver des amis), <em>fernsehen</em> (regarder la télévision), <em>kochen</em> (cuisiner), <em>Ski fahren</em>.</li>
        <li><em>das Hobby</em> (pluriel <em>die Hobbys</em>) : <em>Was sind deine Hobbys?</em></li>
      </ul>

      <h4>Exprimer ses goûts avec gern</h4>
      <p><em>gern</em> (volontiers) se place <strong>après le verbe</strong> pour dire qu'on aime faire quelque chose :</p>
      <ul>
        <li><em>Was machst du gern?</em> (Qu'est-ce que tu aimes faire ?) → <em>Ich schwimme gern.</em> (J'aime nager.)</li>
        <li><em>Ich spiele nicht gern Tennis.</em> (Je n'aime pas jouer au tennis.)</li>
        <li><em>Ich lese lieber.</em> (Je préfère lire.) <em>Am liebsten tanze ich.</em> (Ce que je préfère, c'est danser.) : <em>gern → lieber → am liebsten</em>.</li>
        <li>Avec un nom, on peut utiliser <em>mögen</em> : <em>Ich mag Musik.</em> <em>Magst du Sport?</em></li>
      </ul>
      <p><strong>Piège</strong> : il n'y a pas de verbe « aimer faire » ; on conjugue le verbe de l'activité et on ajoute <em>gern</em>. Pas « Ich mag schwimmen », mais <em>Ich schwimme gern</em>.</p>

      <h4>Dire ce qu'on sait faire : können</h4>
      <p><em>können</em> (pouvoir, savoir) : <em>ich kann, du kannst, er kann, wir können, ihr könnt, sie können</em>. L'infinitif va à la fin : <em>Ich kann gut schwimmen.</em> (Je sais bien nager.) <em>Kannst du Gitarre spielen?</em> <em>Ich kann nicht tanzen.</em></p>
      <p>Autres modaux (A1) : <em>müssen</em> (devoir : <em>ich muss</em>), <em>wollen</em> (vouloir : <em>ich will</em>). <em>Ich muss meine Hausaufgaben machen.</em> (Je dois faire mes devoirs.)</p>

      <h4>La fréquence et le moment</h4>
      <ul>
        <li><em>immer</em> (toujours), <em>oft</em> (souvent), <em>manchmal</em> (parfois), <em>selten</em> (rarement), <em>nie</em> (jamais).</li>
        <li><em>am Wochenende</em> (le week-end), <em>am Mittwoch</em> (mercredi), <em>mittwochs</em> (le mercredi, chaque mercredi), <em>nach der Schule</em> (après l'école), <em>am Abend</em> (le soir).</li>
        <li>Avec l'inversion : <em>Am Wochenende spiele ich oft Fußball.</em></li>
      </ul>

      <h4>Les jeux et la culture</h4>
      <p><em>Mensch ärgere dich nicht!</em> (« Ne t'énerve pas ! ») est un jeu de société allemand très célèbre, proche des petits chevaux. Les figurines <strong>Playmobil</strong> sont fabriquées en Allemagne (depuis 1974). Les bonbons <strong>Haribo</strong> viennent de Bonn (le nom vient de <em>HAns RIegel BOnn</em>).</p>
      <p>Exemple : <em>Ich heiße Jonas. Ich spiele gern Fußball und ich fahre oft Rad. Ich lese nicht gern, aber ich kann gut zeichnen.</em> : Je m'appelle Jonas. J'aime jouer au foot et je fais souvent du vélo. Je n'aime pas lire, mais je sais bien dessiner.</p>
    `},
    {id: "animaux", title: "Les animaux, les couleurs et la description", content: `
      <h4>Les animaux domestiques (die Haustiere)</h4>
      <table>
        <tr><th>Singulier</th><th>Pluriel</th><th>Sens</th></tr>
        <tr><td>der Hund</td><td>die Hunde</td><td>le chien</td></tr>
        <tr><td>die Katze</td><td>die Katzen</td><td>le chat</td></tr>
        <tr><td>das Pferd</td><td>die Pferde</td><td>le cheval</td></tr>
        <tr><td>das Kaninchen</td><td>die Kaninchen</td><td>le lapin</td></tr>
        <tr><td>das Meerschweinchen</td><td>die Meerschweinchen</td><td>le cochon d'Inde</td></tr>
        <tr><td>der Hamster</td><td>die Hamster</td><td>le hamster</td></tr>
        <tr><td>die Maus</td><td>die Mäuse</td><td>la souris</td></tr>
        <tr><td>der Vogel</td><td>die Vögel</td><td>l'oiseau</td></tr>
        <tr><td>der Fisch</td><td>die Fische</td><td>le poisson</td></tr>
        <tr><td>die Schildkröte</td><td>die Schildkröten</td><td>la tortue</td></tr>
      </table>
      <p>Animaux sauvages et de la ferme : <em>der Löwe</em> (lion), <em>der Elefant</em>, <em>der Bär</em> (ours), <em>der Wolf</em>, <em>der Fuchs</em> (renard), <em>die Kuh</em> (vache), <em>das Schwein</em> (cochon), <em>der Esel</em> (âne), <em>der Hahn</em> (coq).</p>

      <h4>Parler de son animal</h4>
      <ul>
        <li><em>Hast du ein Haustier?</em> (As-tu un animal ?) → <em>Ja, ich habe einen Hund.</em> (masculin : <em>einen</em>) / <em>eine Katze</em> / <em>ein Kaninchen</em> → <em>Nein, ich habe kein Haustier.</em></li>
        <li><em>Wie heißt dein Hund? Er heißt Bello.</em> Pour un animal, on reprend le pronom selon le <strong>genre du mot</strong> : <em>die Katze → sie</em>, <em>der Hund → er</em>, <em>das Pferd → es</em>.</li>
        <li><em>Wie alt ist sie? Sie ist drei Jahre alt.</em></li>
        <li><em>Mein Lieblingstier ist der Delfin.</em> (Mon animal préféré est le dauphin.)</li>
      </ul>

      <h4>Les couleurs</h4>
      <p><em>rot</em> (rouge), <em>blau</em> (bleu), <em>grün</em> (vert), <em>gelb</em> (jaune), <em>schwarz</em> (noir), <em>weiß</em> (blanc), <em>braun</em> (marron), <em>grau</em> (gris), <em>orange</em>, <em>rosa</em> (rose), <em>lila</em> (violet), <em>bunt</em> (multicolore). <em>Welche Farbe hat dein Hamster? Er ist braun und weiß.</em> Le drapeau allemand est <em>schwarz-rot-gold</em> (noir, rouge, or).</p>

      <h4>Décrire : l'adjectif attribut</h4>
      <p>Après <em>sein</em>, l'adjectif est <strong>invariable</strong> (il ne s'accorde pas) : <em>Der Hund ist klein. Die Katze ist klein. Die Katzen sind klein.</em></p>
      <ul>
        <li><em>groß</em> (grand), <em>klein</em> (petit), <em>dick</em> (gros), <em>dünn</em> (maigre), <em>alt</em> (vieux), <em>jung</em> (jeune), <em>süß</em> (mignon), <em>lustig</em> (drôle), <em>frech</em> (insolent, coquin), <em>faul</em> (paresseux), <em>lieb</em> (gentil), <em>schnell</em> (rapide), <em>langsam</em> (lent).</li>
        <li>Intensifs : <em>sehr</em> (très), <em>so</em> (si), <em>total, echt</em> (vraiment, familier) : <em>Mein Hund ist total süß!</em></li>
        <li>Placé <strong>devant le nom</strong>, l'adjectif prend une terminaison : <em>ein kleiner Hund, eine schwarze Katze</em> (à reconnaître en 6e).</li>
      </ul>
      <p>Le corps : <em>der Kopf</em> (tête), <em>die Augen</em> (yeux), <em>die Ohren</em> (oreilles), <em>der Schwanz</em> (queue), <em>die Beine</em> (pattes, jambes). <em>Mein Kaninchen hat lange Ohren.</em></p>

      <h4>Un conte avec des animaux</h4>
      <p>Les <strong>Musiciens de Brême</strong> (<em>Die Bremer Stadtmusikanten</em>), conte des frères <strong>Grimm</strong> : un âne, un chien, un chat et un coq, devenus trop vieux, s'enfuient pour devenir musiciens à Brême. Une statue des quatre animaux, montés les uns sur les autres, se trouve à Brême, dans le nord de l'Allemagne.</p>
      <p>Exemple : <em>Ich habe eine Katze. Sie heißt Mimi. Sie ist schwarz und sehr süß, aber auch ein bisschen frech.</em> : J'ai un chat. Il s'appelle Mimi. Il est noir et très mignon, mais aussi un peu coquin.</p>
    `},
    {id: "heure-jours", title: "L'heure, les jours, les mois et l'anniversaire", content: `
      <h4>Demander l'heure</h4>
      <p><em>Wie spät ist es?</em> ou <em>Wie viel Uhr ist es?</em> : Quelle heure est-il ?</p>
      <ul>
        <li><em>Es ist drei Uhr.</em> : Il est trois heures. (<em>die Uhr</em> = la montre, l'horloge ; <em>die Stunde</em> = la durée d'une heure)</li>
        <li><em>Es ist zehn nach drei.</em> : 3 h 10 (<strong>nach</strong> = après).</li>
        <li><em>Es ist Viertel nach drei.</em> : 3 h 15.</li>
        <li><em>Es ist halb vier.</em> : <strong>3 h 30</strong> ! On dit « la moitié vers quatre ». C'est le piège le plus fréquent : <em>halb vier</em> ne veut pas dire 4 h 30.</li>
        <li><em>Es ist Viertel vor vier.</em> : 3 h 45 (<strong>vor</strong> = avant).</li>
        <li><em>Es ist zwanzig vor vier.</em> : 3 h 40.</li>
        <li>Heure officielle (gares, radio) : <em>Es ist fünfzehn Uhr dreißig.</em> (15 h 30), écrit <em>15.30 Uhr</em>.</li>
        <li><em>Um wie viel Uhr?</em> (À quelle heure ?) → <em>Um acht Uhr.</em> (préposition <strong>um</strong>) <em>Die Schule beginnt um Viertel vor acht.</em></li>
        <li>Moments de la journée : <em>am Morgen</em> (le matin), <em>am Mittag</em> (à midi), <em>am Nachmittag</em> (l'après-midi), <em>am Abend</em> (le soir), <em>in der Nacht</em> (la nuit).</li>
      </ul>

      <h4>Les jours de la semaine (die Wochentage)</h4>
      <p><em>Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag</em> (ou <em>Sonnabend</em> dans le nord), <em>Sonntag</em>. Tous masculins (<em>der Montag</em>). Préposition <strong>am</strong> : <em>am Montag</em> (lundi). Habitude : <em>montags</em> (le lundi, sans majuscule). <em>heute</em> (aujourd'hui), <em>morgen</em> (demain), <em>gestern</em> (hier). <em>das Wochenende</em> (le week-end).</p>
      <p>Astuce : <em>Mittwoch</em> = « milieu de la semaine » ; <em>Sonntag</em> = « jour du soleil ».</p>

      <h4>Les mois et les saisons</h4>
      <ul>
        <li><em>Januar</em> (en Autriche <em>Jänner</em>), <em>Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember</em>. Préposition <strong>im</strong> : <em>im Mai</em> (en mai).</li>
        <li>Saisons : <em>der Frühling</em> (printemps), <em>der Sommer</em> (été), <em>der Herbst</em> (automne), <em>der Winter</em>. <em>im Sommer</em> (en été).</li>
      </ul>

      <h4>L'anniversaire</h4>
      <ul>
        <li><em>Wann hast du Geburtstag?</em> (Quand est ton anniversaire ?) → <em>Ich habe am 3. Mai Geburtstag.</em> On lit <em>am dritten Mai</em>. Ou simplement : <em>Im Mai.</em></li>
        <li>On souhaite : <em>Alles Gute zum Geburtstag!</em> ou <em>Herzlichen Glückwunsch!</em> (Joyeux anniversaire !)</li>
        <li><em>Ich mache eine Party.</em> (Je fais une fête.) <em>der Kuchen</em> (le gâteau), <em>die Kerzen</em> (les bougies), <em>das Geschenk</em> (le cadeau).</li>
        <li><strong>Superstition</strong> : en Allemagne, on ne souhaite <strong>jamais</strong> un anniversaire en avance, cela porte malheur.</li>
      </ul>

      <h4>Les fêtes de fin d'année</h4>
      <p>En décembre, on prépare l'<strong>Avent</strong> (<em>der Advent</em>) : la couronne de l'Avent (<em>der Adventskranz</em>) porte <strong>quatre bougies</strong>, une allumée chaque dimanche avant Noël ; on ouvre le calendrier de l'Avent (<em>der Adventskalender</em>). Le <strong>6 décembre</strong>, saint Nicolas (<em>Nikolaus</em>) remplit les chaussures des enfants. On se promène au marché de Noël (<em>der Weihnachtsmarkt</em>) et on mange du pain d'épices (<em>Lebkuchen</em>), du <em>Christstollen</em> (gâteau aux fruits secs) ou des <em>Aachener Printen</em>. Les cadeaux sont souvent ouverts le soir du <strong>24 décembre</strong> (<em>Heiligabend</em>). <em>Frohe Weihnachten!</em> : Joyeux Noël !</p>
    `},
    {id: "pays-germanophones", title: "Les pays germanophones et leur culture", content: `
      <h4>Où parle-t-on allemand ?</h4>
      <p>L'allemand est la langue maternelle d'environ <strong>100 millions</strong> de personnes, la plus parlée de l'Union européenne en langue maternelle. Les <strong>pays germanophones</strong> sont :</p>
      <ul>
        <li><strong>l'Allemagne</strong> (<em>Deutschland</em>), capitale <strong>Berlin</strong>, environ 84 millions d'habitants. Elle est divisée en <strong>16 Länder</strong> (régions comme la Bavière, <em>Bayern</em>, capitale Munich). Grandes villes : Hambourg, Munich (<em>München</em>), Cologne (<em>Köln</em>), Francfort.</li>
        <li><strong>l'Autriche</strong> (<em>Österreich</em>), capitale <strong>Vienne</strong> (<em>Wien</em>).</li>
        <li><strong>la Suisse</strong> (<em>die Schweiz</em>), capitale fédérale <strong>Berne</strong>, avec <strong>quatre langues nationales</strong> : allemand (la plus parlée), français, italien et romanche.</li>
        <li><strong>le Liechtenstein</strong> (capitale Vaduz), petit pays entre la Suisse et l'Autriche.</li>
        <li>L'allemand est aussi l'une des langues officielles du <strong>Luxembourg</strong> et de la <strong>Belgique</strong> (dans l'est du pays), et il est parlé dans le Tyrol du Sud (Italie).</li>
      </ul>

      <h4>Pays et nationalités</h4>
      <ul>
        <li><em>Woher kommst du?</em> → <em>Ich komme aus Deutschland / aus Österreich / aus Frankreich.</em> Mais certains pays ont un article : <em>aus der Schweiz</em>, <em>in der Schweiz</em>.</li>
        <li>Nationalités : <em>der Deutsche / die Deutsche</em>, <em>der Österreicher / die Österreicherin</em>, <em>der Schweizer / die Schweizerin</em>, <em>der Franzose / die Französin</em>. Le féminin se forme souvent avec <strong>-in</strong>.</li>
      </ul>

      <h4>Paysages</h4>
      <ul>
        <li>Les <strong>Alpes</strong> (<em>die Alpen</em>) au sud : le plus haut sommet d'Allemagne est la <strong>Zugspitze</strong> (2 962 m) ; en Suisse, le célèbre <strong>Cervin</strong> (<em>das Matterhorn</em>, 4 478 m), en forme de pyramide.</li>
        <li>Le <strong>Rhin</strong> (<em>der Rhein</em>) naît dans les Alpes suisses, forme une partie de la frontière entre la France et l'Allemagne et se jette dans la mer du Nord ; il est bordé de châteaux et de vignes. Autre grand fleuve : le <strong>Danube</strong> (<em>die Donau</em>), qui traverse Vienne.</li>
        <li>Au nord, deux mers : la <strong>mer du Nord</strong> (<em>die Nordsee</em>) et la <strong>mer Baltique</strong> (<em>die Ostsee</em>, « mer de l'Est »).</li>
      </ul>

      <h4>Personnages et symboles</h4>
      <ul>
        <li><strong>Mozart</strong> (Wolfgang Amadeus), compositeur autrichien né à <strong>Salzbourg</strong> en <strong>1756</strong> ; enfant prodige, il jouait du piano et composait très jeune.</li>
        <li><strong>Beethoven</strong>, né à Bonn : sa <em>Neuvième Symphonie</em> contient l'<em>Ode à la joie</em> (<em>An die Freude</em>, poème de Schiller), aujourd'hui <strong>hymne de l'Union européenne</strong>.</li>
        <li>Les <strong>Habsbourg</strong> : grande famille qui a régné sur l'Autriche pendant des siècles (l'impératrice Sissi).</li>
        <li>L'<strong>Ampelmann</strong> : le petit bonhomme à chapeau des feux piétons, né en Allemagne de l'Est, devenu un symbole de Berlin.</li>
        <li>Les <strong>frères Grimm</strong> (Jacob et Wilhelm) ont recueilli des contes : <em>Hänsel und Gretel</em>, <em>Rotkäppchen</em> (le Petit Chaperon rouge), <em>Schneewittchen</em> (Blanche-Neige). Légende de Cologne : les <em>Heinzelmännchen</em>, petits lutins qui faisaient le travail des habitants pendant la nuit.</li>
      </ul>

      <h4>Spécialités</h4>
      <p>En Allemagne : les saucisses (<em>die Wurst</em>, comme la <em>Currywurst</em> de Berlin), le <em>Brezel</em> (bretzel), les <em>Brötchen</em> (petits pains) du petit-déjeuner. En Autriche : le <em>Wiener Schnitzel</em> (escalope panée) et la <em>Sachertorte</em> (gâteau au chocolat). En Suisse : le chocolat, la fondue, les montres.</p>
      <p><strong>Pièges</strong> : la capitale de la Suisse est Berne (et non Zurich ou Genève) ; <em>die Ostsee</em> est la mer Baltique ; on dit <em>in der Schweiz</em> mais <em>in Deutschland</em>.</p>
    `}
  ],
  periods: [
    {"id":"p1","label":"Chapitre 1 : Hallo!","dates":"Sep","themeIds":["se-presenter","nombres"]},
    {"id":"p2","label":"Chapitre 2 : Meine Familie","dates":"Oct–Nov","themeIds":["sein-haben-verbes","famille"]},
    {"id":"p3","label":"Chapitre 3 : Ein, kein et pluriel","dates":"Nov–Déc","themeIds":["articles-pluriel","heure-jours"]},
    {"id":"p4","label":"Chapitre 4 : In der Schule","dates":"Jan–Fév","themeIds":["ecole","place-verbe"]},
    {"id":"p5","label":"Chapitre 5 : Hobbys","dates":"Mars","themeIds":["loisirs"]},
    {"id":"p6","label":"Chapitre 6 : Tiere","dates":"Avr","themeIds":["animaux"]},
    {"id":"p7","label":"Chapitre 7 : Die deutschsprachigen Länder","dates":"Mai–Juin","themeIds":["pays-germanophones"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["se-presenter","nombres","sein-haben-verbes","famille","articles-pluriel","place-verbe","ecole","loisirs","animaux","heure-jours","pays-germanophones"]}
  ]
};
