// Allemand 3e, LV2 débutée en 5e (programme de langues vivantes du cycle 4, 2015 modifié 2018 et 2020 ; niveau visé A2)
COURS["allemand-3e"] = {
  label: "Allemand 3e",
  shortLabel: "Allemand",
  icon: "🇩🇪",
  level: "3e",
  color: "emc",
  cardClass: "emc",
  themeClass: "emc-theme",
  badgeClass: "badge-cm2-e",
  desc: "Cas, prépositions, parfait, prétérit, subordonnées, futur, pays germanophones",
  themes: [
    {id: "cas", title: "Les cas : nominatif, accusatif, datif et déclinaison de l'article", content: `
      <p>En allemand, la <strong>fonction</strong> d'un groupe nominal dans la phrase se voit à la terminaison de l'article : c'est le <strong>cas</strong>. En 3e, on maîtrise trois cas.</p>

      <h4>1. À quoi sert chaque cas ?</h4>
      <ul>
        <li><strong>Nominatif</strong> : le <strong>sujet</strong> (et l'attribut après <em>sein</em>, <em>werden</em>). <em>Der Hund schläft.</em> : Le chien dort.</li>
        <li><strong>Accusatif</strong> : le <strong>complément d'objet direct</strong> (COD), après <em>es gibt</em> et après certaines prépositions. <em>Ich sehe den Hund.</em> : Je vois le chien.</li>
        <li><strong>Datif</strong> : le <strong>complément d'objet indirect</strong> (COI, souvent une personne : « à qui ? ») et après certaines prépositions. <em>Ich gebe dem Hund einen Knochen.</em> : Je donne un os au chien.</li>
      </ul>

      <h4>2. Tableau de l'article défini</h4>
      <table>
        <tr><th></th><th>Masculin</th><th>Féminin</th><th>Neutre</th><th>Pluriel</th></tr>
        <tr><td>Nominatif</td><td>der</td><td>die</td><td>das</td><td>die</td></tr>
        <tr><td>Accusatif</td><td><strong>den</strong></td><td>die</td><td>das</td><td>die</td></tr>
        <tr><td>Datif</td><td><strong>dem</strong></td><td><strong>der</strong></td><td><strong>dem</strong></td><td><strong>den</strong> (+ n au nom)</td></tr>
      </table>
      <p>Seul le <strong>masculin change à l'accusatif</strong> (der → den). Au datif, tout change.</p>

      <h4>3. Article indéfini, négatif et possessifs</h4>
      <table>
        <tr><th></th><th>Masculin</th><th>Féminin</th><th>Neutre</th><th>Pluriel</th></tr>
        <tr><td>Nominatif</td><td>ein</td><td>eine</td><td>ein</td><td>keine</td></tr>
        <tr><td>Accusatif</td><td><strong>einen</strong></td><td>eine</td><td>ein</td><td>keine</td></tr>
        <tr><td>Datif</td><td><strong>einem</strong></td><td><strong>einer</strong></td><td><strong>einem</strong></td><td><strong>keinen</strong></td></tr>
      </table>
      <p><strong>kein</strong> (négation d'un nom : « pas de ») et les <strong>possessifs</strong> (<em>mein, dein, sein, ihr, unser, euer, ihr, Ihr</em>) se déclinent comme <em>ein</em> : <em>Ich habe keinen Bruder.</em> (Je n'ai pas de frère.) <em>Ich spiele mit meiner Schwester.</em> (Je joue avec ma sœur.)</p>

      <h4>4. Les pronoms personnels</h4>
      <table>
        <tr><th>Nominatif</th><td>ich</td><td>du</td><td>er</td><td>sie</td><td>es</td><td>wir</td><td>ihr</td><td>sie / Sie</td></tr>
        <tr><th>Accusatif</th><td>mich</td><td>dich</td><td>ihn</td><td>sie</td><td>es</td><td>uns</td><td>euch</td><td>sie / Sie</td></tr>
        <tr><th>Datif</th><td>mir</td><td>dir</td><td>ihm</td><td>ihr</td><td>ihm</td><td>uns</td><td>euch</td><td>ihnen / Ihnen</td></tr>
      </table>
      <p><em>Ich besuche ihn.</em> : Je lui rends visite (accusatif en allemand !). <em>Ich helfe dir.</em> : Je t'aide (<em>helfen</em> se construit avec le datif). Autres verbes + datif à connaître : <em>danken</em> (remercier), <em>gefallen</em> (plaire), <em>gehören</em> (appartenir). <em>Das Buch gefällt mir.</em> : Le livre me plaît.</p>

      <h4>5. Méthode et pièges</h4>
      <ul>
        <li>Pour trouver le cas, pose la question : <strong>wer?</strong> (qui ? sujet, nominatif), <strong>wen? / was?</strong> (qui ? quoi ? COD, accusatif), <strong>wem?</strong> (à qui ? datif).</li>
        <li>Apprends toujours un nom <strong>avec son article et son pluriel</strong> : <em>der Tisch, die Tische</em>.</li>
        <li><strong>Es gibt + accusatif</strong> : <em>Es gibt einen Park.</em> (Il y a un parc.)</li>
        <li>Au <strong>datif pluriel</strong>, le nom prend un <strong>-n</strong> : <em>mit den Freunden</em>, <em>mit den Kindern</em>.</li>
        <li>L'ordre des mots est libre grâce aux cas : <em>Den Film finde ich toll.</em> : Le film, je le trouve génial (le verbe reste en 2e position).</li>
      </ul>
    `},

    {id: "prepositions", title: "Les prépositions : accusatif, datif et prépositions mixtes", content: `
      <p>En allemand, chaque préposition impose un <strong>cas</strong> au groupe nominal qui la suit. Il faut donc apprendre les prépositions par groupes.</p>

      <h4>1. Prépositions toujours suivies de l'accusatif</h4>
      <p><strong>durch</strong> (à travers), <strong>für</strong> (pour), <strong>gegen</strong> (contre), <strong>ohne</strong> (sans), <strong>um</strong> (autour de, à + heure). Moyen mnémotechnique : « DOGFU » (durch, ohne, gegen, für, um).</p>
      <ul>
        <li><em>Das Geschenk ist für meinen Vater.</em> : Le cadeau est pour mon père.</li>
        <li><em>Wir laufen durch den Wald.</em> : Nous courons à travers la forêt.</li>
        <li><em>Der Unterricht beginnt um acht Uhr.</em> : Le cours commence à huit heures.</li>
      </ul>

      <h4>2. Prépositions toujours suivies du datif</h4>
      <p><strong>aus</strong> (de, origine), <strong>bei</strong> (chez, près de), <strong>mit</strong> (avec, en + moyen de transport), <strong>nach</strong> (après, vers + ville ou pays), <strong>seit</strong> (depuis), <strong>von</strong> (de), <strong>zu</strong> (chez, vers une personne ou un lieu), <strong>gegenüber</strong> (en face de).</p>
      <ul>
        <li><em>Ich fahre mit dem Bus zur Schule.</em> : Je vais au collège en bus.</li>
        <li><em>Ich lerne seit drei Jahren Deutsch.</em> : J'apprends l'allemand depuis trois ans (présent en allemand, comme en français).</li>
        <li><em>Sie kommt aus der Schweiz.</em> : Elle vient de Suisse.</li>
        <li><em>Ich wohne bei meiner Tante.</em> : J'habite chez ma tante.</li>
      </ul>

      <h4>3. Les prépositions mixtes (spatiales)</h4>
      <p><strong>an</strong> (contre, au bord de), <strong>auf</strong> (sur), <strong>hinter</strong> (derrière), <strong>in</strong> (dans), <strong>neben</strong> (à côté de), <strong>über</strong> (au-dessus de), <strong>unter</strong> (sous), <strong>vor</strong> (devant, il y a), <strong>zwischen</strong> (entre).</p>
      <table>
        <tr><th>Question</th><th>Sens</th><th>Cas</th><th>Exemple</th></tr>
        <tr><td><strong>Wo?</strong> (où ?)</td><td>localisation, pas de changement de lieu</td><td><strong>datif</strong></td><td><em>Ich bin im Kino.</em> : Je suis au cinéma.</td></tr>
        <tr><td><strong>Wohin?</strong> (où ? vers où ?)</td><td>déplacement vers un lieu</td><td><strong>accusatif</strong></td><td><em>Ich gehe ins Kino.</em> : Je vais au cinéma.</td></tr>
      </table>
      <p>Les verbes de position vont par paires : <em>liegen</em> (être couché, posé) + datif / <em>legen</em> (poser à plat) + accusatif ; <em>stehen</em> (être debout) / <em>stellen</em> (mettre debout). <em>Das Buch liegt auf dem Tisch. Ich lege das Buch auf den Tisch.</em></p>
      <p>Avec le temps, <em>vor</em> veut dire « il y a » et prend le datif : <em>vor zwei Jahren</em> (il y a deux ans).</p>

      <h4>4. Les contractions</h4>
      <ul>
        <li><strong>zum</strong> = zu dem, <strong>zur</strong> = zu der, <strong>beim</strong> = bei dem, <strong>vom</strong> = von dem</li>
        <li><strong>im</strong> = in dem, <strong>ins</strong> = in das, <strong>am</strong> = an dem, <strong>ans</strong> = an das</li>
      </ul>

      <h4>5. Pièges fréquents</h4>
      <ul>
        <li>Aller dans une ville ou un pays sans article : <strong>nach</strong> (<em>nach Berlin, nach Deutschland</em>). Pays avec article : <strong>in</strong> + accusatif (<em>in die Schweiz, in die Türkei, in die USA</em>).</li>
        <li>Aller chez quelqu'un : <strong>zu</strong> (<em>Ich gehe zu meiner Oma</em>). Être chez quelqu'un : <strong>bei</strong> (<em>Ich bin bei meiner Oma</em>).</li>
        <li><strong>nach Hause</strong> (direction : rentrer à la maison) / <strong>zu Hause</strong> (position : être à la maison).</li>
        <li>« En bus, en train » : <em>mit dem Bus, mit dem Zug</em> ; mais « à pied » : <em>zu Fuß</em>.</li>
      </ul>
    `},

    {id: "perfekt", title: "Le parfait (Perfekt) : raconter au passé", content: `
      <p>Le <strong>parfait</strong> est le temps du passé le plus utilisé à l'oral et dans les récits personnels (lettre, message, blog). Il correspond souvent au <strong>passé composé</strong> français.</p>

      <h4>1. Formation</h4>
      <p><strong>Auxiliaire haben ou sein conjugué au présent</strong> (2e position) + <strong>participe passé à la fin</strong> de la phrase (la « parenthèse » ou construction en pince).</p>
      <ul>
        <li><em>Ich habe gestern Fußball gespielt.</em> : J'ai joué au foot hier.</li>
        <li><em>Wir sind nach Wien gefahren.</em> : Nous sommes allés à Vienne (en véhicule).</li>
      </ul>

      <h4>2. Haben ou sein ?</h4>
      <ul>
        <li>La plupart des verbes se conjuguent avec <strong>haben</strong>, y compris tous les verbes qui ont un COD.</li>
        <li><strong>sein</strong> s'emploie avec les verbes qui indiquent un <strong>déplacement</strong> (<em>gehen, fahren, fliegen, kommen, laufen, reisen</em>) ou un <strong>changement d'état</strong> (<em>aufstehen, einschlafen, werden, sterben</em>), et avec <strong>sein</strong>, <strong>bleiben</strong>, <strong>passieren</strong>.</li>
        <li>Exemples : <em>Ich bin um 7 Uhr aufgestanden.</em> (Je me suis levé à 7 h.) <em>Wir sind zu Hause geblieben.</em> (Nous sommes restés à la maison.) <em>Was ist passiert?</em> (Que s'est-il passé ?)</li>
      </ul>
      <p>Piège : en français, on dit « je suis resté » et « j'ai été » ; en allemand, c'est <em>ich bin geblieben</em> et <em>ich bin gewesen</em> (sein se conjugue avec sein).</p>

      <h4>3. Participes des verbes réguliers (faibles)</h4>
      <p><strong>ge- + radical + -t</strong> : <em>machen → gemacht, spielen → gespielt, kaufen → gekauft, wohnen → gewohnt</em>. Si le radical finit par -t ou -d : <strong>-et</strong> (<em>arbeiten → gearbeitet, reden → geredet</em>).</p>

      <h4>4. Participes des verbes irréguliers (forts)</h4>
      <p><strong>ge- + radical (souvent modifié) + -en</strong>. Ils s'apprennent par cœur :</p>
      <table>
        <tr><th>Infinitif</th><th>Participe</th><th>Infinitif</th><th>Participe</th></tr>
        <tr><td>sehen (voir)</td><td>gesehen</td><td>gehen (aller)</td><td>(ist) gegangen</td></tr>
        <tr><td>essen (manger)</td><td>gegessen</td><td>fahren (aller en véhicule)</td><td>(ist) gefahren</td></tr>
        <tr><td>trinken (boire)</td><td>getrunken</td><td>kommen (venir)</td><td>(ist) gekommen</td></tr>
        <tr><td>schreiben (écrire)</td><td>geschrieben</td><td>fliegen (voler, prendre l'avion)</td><td>(ist) geflogen</td></tr>
        <tr><td>lesen (lire)</td><td>gelesen</td><td>sein (être)</td><td>(ist) gewesen</td></tr>
        <tr><td>finden (trouver)</td><td>gefunden</td><td>bleiben (rester)</td><td>(ist) geblieben</td></tr>
        <tr><td>nehmen (prendre)</td><td>genommen</td><td>schlafen (dormir)</td><td>geschlafen</td></tr>
        <tr><td>sprechen (parler)</td><td>gesprochen</td><td>helfen (aider)</td><td>geholfen</td></tr>
      </table>
      <p>Verbes <strong>mixtes</strong> (radical modifié mais terminaison -t) : <em>bringen → gebracht, denken → gedacht, wissen → gewusst, kennen → gekannt</em>.</p>

      <h4>5. Cas particuliers du participe</h4>
      <ul>
        <li><strong>Verbes à particule séparable</strong> : <em>ge</em> se place entre la particule et le radical : <em>einkaufen → eingekauft, aufstehen → aufgestanden, fernsehen → ferngesehen</em>.</li>
        <li><strong>Pas de ge-</strong> pour les verbes à préfixe inséparable (<em>be-, ver-, er-, ent-, emp-, ge-, zer-</em>) : <em>besuchen → besucht, vergessen → vergessen, bekommen → bekommen</em> ; et pour les verbes en <strong>-ieren</strong> : <em>telefonieren → telefoniert, fotografieren → fotografiert</em>.</li>
      </ul>

      <h4>6. Raconter ses vacances</h4>
      <p><em>Letzten Sommer bin ich mit meiner Familie nach Österreich gefahren. Wir sind in den Bergen gewandert und haben viel Kuchen gegessen. Es hat mir sehr gut gefallen!</em> : L'été dernier, je suis allé(e) en Autriche avec ma famille. Nous avons randonné dans les montagnes et nous avons mangé beaucoup de gâteaux. Ça m'a beaucoup plu !</p>
      <p>Mots utiles : <em>gestern</em> (hier), <em>letzte Woche</em> (la semaine dernière), <em>letztes Jahr</em> (l'année dernière), <em>vor zwei Tagen</em> (il y a deux jours), <em>zuerst, dann, danach, am Ende</em> (d'abord, ensuite, après, à la fin). Après ces mots placés en tête, l'auxiliaire reste en 2e position : <em>Dann haben wir gegessen.</em></p>
    `},

    {id: "praeteritum", title: "Le prétérit de sein, haben et des verbes de modalité", content: `
      <p>Le <strong>prétérit</strong> (<em>Präteritum</em>) est le temps du récit écrit (contes, romans, articles). Mais même à l'oral, on utilise surtout le prétérit (et non le parfait) pour <strong>sein</strong>, <strong>haben</strong>, <strong>es gibt</strong> et les <strong>verbes de modalité</strong>. Il se traduit par l'imparfait ou le passé composé selon le contexte.</p>

      <h4>1. sein et haben au prétérit</h4>
      <table>
        <tr><th></th><th>sein (être)</th><th>haben (avoir)</th></tr>
        <tr><td>ich</td><td>war</td><td>hatte</td></tr>
        <tr><td>du</td><td>warst</td><td>hattest</td></tr>
        <tr><td>er / sie / es</td><td>war</td><td>hatte</td></tr>
        <tr><td>wir</td><td>waren</td><td>hatten</td></tr>
        <tr><td>ihr</td><td>wart</td><td>hattet</td></tr>
        <tr><td>sie / Sie</td><td>waren</td><td>hatten</td></tr>
      </table>
      <ul>
        <li><em>Das Wetter war schön.</em> : Il faisait beau.</li>
        <li><em>Ich hatte keine Zeit.</em> : Je n'avais pas le temps.</li>
        <li><em>Wo warst du gestern?</em> : Où étais-tu hier ?</li>
      </ul>
      <p>Attention : au prétérit, la 1re et la 3e personne du singulier sont <strong>identiques</strong> et sans terminaison -t : <em>ich war, er war</em>.</p>
      <p>« Il y avait » : <strong>es gab</strong> + accusatif (prétérit de <em>es gibt</em>) : <em>Es gab einen großen Markt.</em> : Il y avait un grand marché.</p>

      <h4>2. Les verbes de modalité au prétérit</h4>
      <p>Règle : radical <strong>sans Umlaut</strong> + <strong>-te</strong> + terminaisons du prétérit.</p>
      <table>
        <tr><th>Infinitif</th><th>Sens</th><th>ich / er</th><th>wir / sie</th></tr>
        <tr><td>können</td><td>pouvoir (capacité)</td><td>konnte</td><td>konnten</td></tr>
        <tr><td>müssen</td><td>devoir (obligation)</td><td>musste</td><td>mussten</td></tr>
        <tr><td>dürfen</td><td>avoir le droit</td><td>durfte</td><td>durften</td></tr>
        <tr><td>wollen</td><td>vouloir</td><td>wollte</td><td>wollten</td></tr>
        <tr><td>sollen</td><td>devoir (conseil, ordre d'autrui)</td><td>sollte</td><td>sollten</td></tr>
        <tr><td>mögen</td><td>aimer</td><td>mochte</td><td>mochten</td></tr>
      </table>
      <p>Terminaisons complètes (exemple <em>können</em>) : <em>ich konnte, du konntest, er konnte, wir konnten, ihr konntet, sie konnten</em>.</p>
      <p>Comme au présent, le verbe de modalité est en 2e position et l'<strong>infinitif à la fin</strong> :</p>
      <ul>
        <li><em>Als Kind konnte ich nicht schwimmen.</em> : Enfant, je ne savais pas nager.</li>
        <li><em>Wir mussten früh aufstehen.</em> : Nous avons dû nous lever tôt.</li>
        <li><em>Ich durfte nicht ausgehen.</em> : Je n'avais pas le droit de sortir.</li>
        <li><em>Sie wollte Tierärztin werden.</em> : Elle voulait devenir vétérinaire.</li>
      </ul>

      <h4>3. Pièges fréquents</h4>
      <ul>
        <li>Ne pas confondre <strong>musste</strong> (prétérit, « devait ») et <strong>müsste</strong> (subjonctif II, « devrait ») : l'Umlaut change le sens.</li>
        <li><em>mögen</em> → <em>mochte</em> (le g devient ch).</li>
        <li>Ne pas confondre <em>war</em> (était, de <em>sein</em>) et <em>wurde</em> (devint, de <em>werden</em>).</li>
        <li>Dans un même récit, on mélange naturellement parfait et prétérit : <em>Wir sind nach Berlin gefahren. Es war toll, aber wir hatten nur zwei Tage.</em> : Nous sommes allés à Berlin. C'était génial, mais nous n'avions que deux jours.</li>
      </ul>

      <h4>4. Reconnaître le prétérit des autres verbes (compréhension)</h4>
      <p>Dans un texte, tu rencontreras d'autres prétérits. Il suffit de les <strong>reconnaître</strong> : verbes réguliers en <strong>-te</strong> (<em>spielte, wohnte, machte</em>) ; verbes irréguliers avec changement de voyelle (<em>ging</em> de gehen, <em>kam</em> de kommen, <em>sah</em> de sehen, <em>fuhr</em> de fahren, <em>aß</em> de essen). <em>Es war einmal...</em> : Il était une fois...</p>
    `},

    {id: "subordonnees", title: "Les subordonnées (weil, dass, wenn, ob, als) et la place du verbe", content: `
      <p>La <strong>place du verbe</strong> est la règle d'or de l'allemand. Dans une proposition principale, le verbe conjugué est en <strong>2e position</strong>. Dans une <strong>subordonnée</strong>, il passe à la <strong>dernière position</strong>.</p>

      <h4>1. Les principales conjonctions de subordination</h4>
      <ul>
        <li><strong>weil</strong> (parce que) : <em>Ich bleibe zu Hause, weil ich krank bin.</em> : Je reste à la maison parce que je suis malade.</li>
        <li><strong>dass</strong> (que) : <em>Ich finde, dass Deutsch interessant ist.</em> : Je trouve que l'allemand est intéressant.</li>
        <li><strong>wenn</strong> (si, condition ; quand, pour un fait répété ou futur) : <em>Wenn es regnet, lese ich.</em> : Quand (s')il pleut, je lis.</li>
        <li><strong>ob</strong> (si, dans une question indirecte) : <em>Ich weiß nicht, ob er kommt.</em> : Je ne sais pas s'il vient.</li>
        <li><strong>als</strong> (quand, lorsque, pour un fait <strong>unique dans le passé</strong>) : <em>Als ich zehn war, wohnte ich in Lyon.</em> : Quand j'avais dix ans, j'habitais à Lyon.</li>
      </ul>

      <h4>2. Wenn, als ou ob ?</h4>
      <table>
        <tr><th>Conjonction</th><th>Quand l'utiliser</th></tr>
        <tr><td>als</td><td>« quand » + passé, une seule fois ou une période unique (<em>als ich klein war</em>)</td></tr>
        <tr><td>wenn</td><td>« quand » au présent ou au futur, ou « chaque fois que » au passé ; « si » de condition</td></tr>
        <tr><td>ob</td><td>« si » après <em>wissen, fragen</em> : question indirecte (on peut répondre oui ou non)</td></tr>
      </table>
      <p>Astuce : si « si » peut être remplacé par « est-ce que », c'est <strong>ob</strong>.</p>

      <h4>3. Où se place le verbe dans la subordonnée ?</h4>
      <ul>
        <li>Verbe simple : à la fin. <em>..., weil ich müde bin.</em></li>
        <li>Verbe à particule séparable : la particule se <strong>recolle</strong> au verbe. <em>..., weil ich früh aufstehe.</em></li>
        <li>Verbe de modalité : l'infinitif puis le modal conjugué. <em>..., weil ich lernen muss.</em></li>
        <li>Parfait : participe puis auxiliaire. <em>..., weil ich den Bus verpasst habe.</em> (parce que j'ai raté le bus)</li>
        <li>Futur : infinitif puis <em>werden</em> conjugué. <em>..., dass es morgen regnen wird.</em></li>
      </ul>
      <p>La subordonnée est <strong>toujours séparée par une virgule</strong>.</p>

      <h4>4. Subordonnée en tête de phrase : l'inversion</h4>
      <p>Si la phrase commence par la subordonnée, celle-ci occupe la 1re place : le <strong>verbe de la principale vient juste après la virgule</strong>, puis le sujet.</p>
      <ul>
        <li><em>Wenn ich Zeit habe, <strong>spiele</strong> ich Gitarre.</em> : Quand j'ai le temps, je joue de la guitare.</li>
        <li><em>Als wir in Berlin waren, <strong>haben</strong> wir das Brandenburger Tor besucht.</em> : Quand nous étions à Berlin, nous avons visité la porte de Brandebourg.</li>
      </ul>
      <p>On retient le schéma « verbe, verbe » de part et d'autre de la virgule.</p>

      <h4>5. Piège : weil ou denn ?</h4>
      <p><strong>denn</strong> veut aussi dire « car », mais c'est une conjonction de <strong>coordination</strong> : le verbe reste en 2e position. <em>Ich bleibe zu Hause, denn ich bin krank.</em> Avec <strong>weil</strong>, le verbe va à la fin : <em>..., weil ich krank bin.</em> Même chose pour <strong>aber</strong> (mais), <strong>und</strong> (et), <strong>oder</strong> (ou) : pas de changement de place.</p>
      <p>Pour répondre à <strong>Warum?</strong> (Pourquoi ?), on peut commencer directement par <em>Weil...</em> : <em>Warum lernst du Deutsch? Weil ich später in Deutschland arbeiten möchte.</em></p>
    `},

    {id: "comparatif", title: "Le comparatif et le superlatif", content: `
      <p>Pour comparer des personnes, des villes ou des pays, l'allemand ajoute des <strong>terminaisons à l'adjectif</strong>, comme le <em>-er / -est</em> anglais.</p>

      <h4>1. Le comparatif de supériorité</h4>
      <p><strong>Adjectif + -er + als</strong> : <em>Berlin ist größer als Hamburg.</em> : Berlin est plus grand que Hambourg. <em>Mein Bruder ist älter als ich.</em> : Mon frère est plus âgé que moi.</p>
      <p>On ne dit <strong>jamais</strong> « mehr schön » : on dit <em>schöner</em>.</p>

      <h4>2. Le comparatif d'égalité et d'infériorité</h4>
      <ul>
        <li>Égalité : <strong>so + adjectif + wie</strong> : <em>Anna ist so groß wie Paul.</em> : Anna est aussi grande que Paul.</li>
        <li>Infériorité : <strong>nicht so + adjectif + wie</strong> : <em>Der Film ist nicht so spannend wie das Buch.</em> : Le film n'est pas aussi passionnant que le livre.</li>
      </ul>
      <p>Piège : <strong>als</strong> après un comparatif (-er), <strong>wie</strong> après <em>so</em>.</p>

      <h4>3. Le superlatif</h4>
      <ul>
        <li>Après le verbe (attribut) : <strong>am + adjectif + -sten</strong> : <em>Im Winter ist es hier am kältesten.</em> : C'est en hiver qu'il fait le plus froid ici. <em>Lisa läuft am schnellsten.</em> : C'est Lisa qui court le plus vite.</li>
        <li>Devant un nom (épithète) : <strong>der / die / das + adjectif + -ste</strong> : <em>Die Zugspitze ist der höchste Berg Deutschlands.</em> : La Zugspitze est la plus haute montagne d'Allemagne.</li>
        <li>Après -t, -d, -s, -ß, -z, -sch on ajoute <strong>-e-</strong> : <em>alt → am ältesten, heiß → am heißesten</em>. Exception : <em>groß → am größten</em>.</li>
      </ul>

      <h4>4. L'Umlaut des adjectifs courts</h4>
      <p>Beaucoup d'adjectifs d'une syllabe en a, o, u prennent un <strong>Umlaut</strong> :</p>
      <table>
        <tr><th>Adjectif</th><th>Comparatif</th><th>Superlatif</th></tr>
        <tr><td>alt (vieux)</td><td>älter</td><td>am ältesten</td></tr>
        <tr><td>jung (jeune)</td><td>jünger</td><td>am jüngsten</td></tr>
        <tr><td>groß (grand)</td><td>größer</td><td>am größten</td></tr>
        <tr><td>kalt (froid)</td><td>kälter</td><td>am kältesten</td></tr>
        <tr><td>warm (chaud)</td><td>wärmer</td><td>am wärmsten</td></tr>
        <tr><td>lang (long)</td><td>länger</td><td>am längsten</td></tr>
      </table>
      <p>Sans Umlaut : <em>klein → kleiner, schnell → schneller, schön → schöner, billig → billiger</em>.</p>

      <h4>5. Les irréguliers à connaître par cœur</h4>
      <table>
        <tr><th>Base</th><th>Comparatif</th><th>Superlatif</th></tr>
        <tr><td>gut (bon, bien)</td><td>besser</td><td>am besten</td></tr>
        <tr><td>viel (beaucoup)</td><td>mehr</td><td>am meisten</td></tr>
        <tr><td>gern (volontiers)</td><td>lieber</td><td>am liebsten</td></tr>
        <tr><td>hoch (haut)</td><td>höher</td><td>am höchsten</td></tr>
        <tr><td>nah (proche)</td><td>näher</td><td>am nächsten</td></tr>
      </table>
      <p><strong>gern / lieber / am liebsten</strong> sert à exprimer ses préférences : <em>Ich spiele gern Fußball, ich spiele lieber Tennis, aber am liebsten schwimme ich.</em> : J'aime jouer au foot, je préfère jouer au tennis, mais ce que je préfère par-dessus tout, c'est nager.</p>

      <h4>6. Comparatif devant un nom</h4>
      <p>Le comparatif placé devant un nom prend aussi la terminaison de l'adjectif épithète : <em>Ich möchte ein größeres Zimmer.</em> : Je voudrais une chambre plus grande. <em>Wir wohnen in einer kleineren Stadt.</em> : Nous habitons dans une ville plus petite.</p>
    `},

    {id: "futur", title: "Le futur avec werden et parler de ses projets (Pläne, Ferien, Berufe)", content: `
      <p>En 3e, on parle de son <strong>avenir</strong> : orientation, stage d'observation, métier rêvé, vacances. Il existe plusieurs façons d'exprimer le futur en allemand.</p>

      <h4>1. Le futur avec werden</h4>
      <p><strong>werden conjugué au présent</strong> (2e position) + <strong>infinitif à la fin</strong>.</p>
      <table>
        <tr><td>ich werde</td><td>du wirst</td><td>er / sie / es wird</td></tr>
        <tr><td>wir werden</td><td>ihr werdet</td><td>sie / Sie werden</td></tr>
      </table>
      <ul>
        <li><em>Ich werde nächstes Jahr aufs Gymnasium gehen.</em> : J'irai au lycée l'année prochaine.</li>
        <li><em>Es wird morgen regnen.</em> : Il pleuvra demain.</li>
        <li>Dans une subordonnée : <em>Ich hoffe, dass ich die Prüfung bestehen werde.</em> : J'espère que je réussirai l'examen.</li>
      </ul>

      <h4>2. Le présent à valeur de futur</h4>
      <p>Très souvent, l'allemand utilise le <strong>présent + un marqueur de temps</strong> : <em>Morgen fahre ich nach München.</em> : Demain, je vais à Munich. Marqueurs : <em>morgen</em> (demain), <em>übermorgen</em> (après-demain), <em>nächste Woche</em> (la semaine prochaine), <em>nächsten Sommer</em> (l'été prochain), <em>später</em> (plus tard), <em>in zehn Jahren</em> (dans dix ans).</p>

      <h4>3. Exprimer un souhait, une intention</h4>
      <ul>
        <li><strong>ich möchte</strong> + infinitif (je voudrais) : <em>Ich möchte Krankenpflegerin werden.</em> : Je voudrais devenir infirmière.</li>
        <li><strong>ich will</strong> + infinitif (je veux) : <em>Ich will in Deutschland studieren.</em></li>
        <li><strong>ich habe vor, ... zu</strong> + infinitif (j'ai l'intention de) : <em>Ich habe vor, ein Praktikum zu machen.</em></li>
        <li><strong>mein Traum ist es, ... zu</strong> + infinitif : <em>Mein Traum ist es, um die Welt zu reisen.</em></li>
      </ul>
      <p><strong>Piège majeur</strong> : <em>ich will</em> veut dire « je veux », pas « je vais » ! Le futur, c'est <em>ich werde</em>. Et <em>werden</em> seul veut dire « devenir » : <em>Ich werde Arzt.</em> : Je deviens / deviendrai médecin.</p>

      <h4>4. Les métiers (Berufe)</h4>
      <p>Le féminin se forme souvent avec <strong>-in</strong> (parfois avec Umlaut). On ne met <strong>pas d'article</strong> pour dire son métier : <em>Sie ist Ingenieurin.</em></p>
      <ul>
        <li>der Arzt / die Ärztin (médecin) ; der Tierarzt / die Tierärztin (vétérinaire)</li>
        <li>der Lehrer / die Lehrerin (professeur) ; der Koch / die Köchin (cuisinier)</li>
        <li>der Ingenieur / die Ingenieurin ; der Informatiker / die Informatikerin</li>
        <li>der Krankenpfleger / die Krankenpflegerin (infirmier) ; der Polizist / die Polizistin</li>
        <li>der Mechaniker / die Mechanikerin ; der Verkäufer / die Verkäuferin (vendeur)</li>
      </ul>
      <p>Justifier : <em>Ich möchte Tierärztin werden, weil ich Tiere liebe.</em> Le <strong>stage de 3e</strong> : <em>das Praktikum</em>. <em>Ich habe mein Praktikum in einer Bäckerei gemacht.</em> : J'ai fait mon stage dans une boulangerie.</p>

      <h4>5. Les vacances (Ferien)</h4>
      <ul>
        <li><em>In den Sommerferien werde ich nach Österreich fahren.</em> : Pendant les vacances d'été, j'irai en Autriche.</li>
        <li><em>Wir werden am Meer / in den Bergen / auf dem Land Urlaub machen.</em> : Nous passerons nos vacances à la mer / à la montagne / à la campagne.</li>
        <li><em>Ich werde bei meiner Brieffreundin in Leipzig wohnen.</em> : Je logerai chez ma correspondante à Leipzig.</li>
      </ul>
      <p>Rappel : <em>die Ferien</em> (vacances scolaires) est toujours au pluriel ; <em>der Urlaub</em> désigne les congés, le séjour de vacances.</p>
    `},

    {id: "quotidien", title: "Décrire sa ville, son quotidien et donner son opinion", content: `
      <p>À l'oral comme à l'écrit, on attend en 3e (niveau A2) que tu saches <strong>te présenter</strong>, décrire ton environnement et ta journée, et <strong>justifier une opinion</strong> avec des phrases reliées.</p>

      <h4>1. Décrire sa ville ou son village</h4>
      <ul>
        <li><em>Ich wohne in einer Großstadt / in einer Kleinstadt / in einem Dorf / auf dem Land.</em> : J'habite dans une grande ville / une petite ville / un village / à la campagne.</li>
        <li><em>Meine Stadt liegt im Süden von Frankreich, in der Nähe von Lyon.</em> : Ma ville se trouve dans le sud de la France, près de Lyon.</li>
        <li><strong>Es gibt + accusatif</strong> : <em>Es gibt einen Bahnhof, ein Kino, eine Bibliothek und viele Geschäfte.</em> : Il y a une gare, un cinéma, une bibliothèque et beaucoup de magasins.</li>
        <li>Négation : <em>Es gibt kein Schwimmbad.</em> : Il n'y a pas de piscine.</li>
      </ul>
      <p>Vocabulaire : <em>das Rathaus</em> (mairie), <em>der Marktplatz</em> (place du marché), <em>die Kirche</em> (église), <em>das Einkaufszentrum</em> (centre commercial), <em>der Park</em>, <em>das Stadion</em>.</p>

      <h4>2. Raconter son quotidien</h4>
      <ul>
        <li>L'heure : <em>um sieben Uhr</em> (à 7 h), <em>um Viertel nach sieben</em> (7 h 15), <em>um Viertel vor acht</em> (7 h 45), <em>um halb acht</em> (<strong>7 h 30</strong> : « la moitié avant huit » ; piège fréquent !).</li>
        <li><strong>Verbes à particule séparable</strong> : la particule va à la fin. <em>Ich stehe um halb sieben auf.</em> (aufstehen : se lever) <em>Ich sehe abends fern.</em> (fernsehen : regarder la télé)</li>
        <li><strong>Verbes pronominaux</strong> : <em>Ich ziehe mich an.</em> (Je m'habille.) <em>Ich dusche mich.</em> <em>Ich interessiere mich für Musik.</em> (Je m'intéresse à la musique.)</li>
        <li>Transport : <em>Ich fahre mit dem Rad / mit dem Bus zur Schule. Ich gehe zu Fuß.</em></li>
        <li>Fréquence : <em>immer</em> (toujours), <em>oft</em> (souvent), <em>manchmal</em> (parfois), <em>nie</em> (jamais), <em>jeden Tag</em> (chaque jour), <em>am Wochenende</em> (le week-end), <em>montags</em> (le lundi).</li>
      </ul>
      <p>Rappel : si la phrase commence par un complément, le verbe reste en 2e position et le sujet passe après : <em>Am Mittwochnachmittag spiele ich Handball.</em></p>

      <h4>3. Donner son opinion</h4>
      <ul>
        <li><em>Ich finde, dass meine Stadt zu klein ist.</em> : Je trouve que ma ville est trop petite (verbe à la fin après dass).</li>
        <li><em>Ich finde das Leben auf dem Land langweilig / toll.</em> : Je trouve la vie à la campagne ennuyeuse / géniale.</li>
        <li><em>Meiner Meinung nach ist das Leben in der Stadt praktischer.</em> : À mon avis, la vie en ville est plus pratique (inversion : le verbe vient juste après).</li>
        <li><em>Ich glaube / Ich denke, dass...</em> : Je crois / Je pense que...</li>
        <li><em>Ich bin dafür / dagegen.</em> : Je suis pour / contre.</li>
        <li><em>Einerseits... andererseits...</em> : D'un côté... de l'autre... <em>Einerseits gibt es viele Geschäfte, andererseits ist es sehr laut.</em></li>
        <li><em>Das stimmt. / Das stimmt nicht.</em> : C'est vrai / faux. <em>Ich bin einverstanden.</em> : Je suis d'accord.</li>
      </ul>

      <h4>4. Exprimer ses goûts</h4>
      <p><strong>gern</strong> + verbe : <em>Ich lese gern.</em> (J'aime lire.) <strong>nicht gern</strong> : <em>Ich koche nicht gern.</em> <strong>mögen</strong> + nom (accusatif) : <em>Ich mag den Winter nicht.</em> <strong>gefallen</strong> + datif : <em>Meine Stadt gefällt mir.</em> (Ma ville me plaît.)</p>

      <h4>5. Conseils pour une bonne production</h4>
      <p>Varie les débuts de phrase, relie les idées (<em>und, aber, denn, weil, dass</em>), ajoute un temps du passé et un projet futur, et justifie chaque opinion par une raison.</p>
    `},

    {id: "culture", title: "Repères culturels sur les pays germanophones", content: `
      <p>Le programme de langues vivantes demande aussi de connaître la <strong>culture</strong> des pays où l'on parle la langue. L'allemand est la langue maternelle la plus parlée de l'Union européenne (environ 100 millions de locuteurs natifs).</p>

      <h4>1. Les pays germanophones (die deutschsprachigen Länder)</h4>
      <table>
        <tr><th>Pays</th><th>Capitale</th><th>À retenir</th></tr>
        <tr><td>Allemagne (Deutschland)</td><td>Berlin</td><td>Environ 84 millions d'habitants ; État fédéral de <strong>16 Länder</strong> (Bavière, Saxe, etc.)</td></tr>
        <tr><td>Autriche (Österreich)</td><td>Vienne (Wien)</td><td>9 Länder ; pays de Mozart (né à Salzbourg)</td></tr>
        <tr><td>Suisse (die Schweiz)</td><td>Berne (Bern), ville fédérale</td><td><strong>4 langues nationales</strong> : allemand, français, italien, romanche ; l'allemand est la plus parlée</td></tr>
        <tr><td>Liechtenstein</td><td>Vaduz</td><td>petite principauté entre Suisse et Autriche</td></tr>
      </table>
      <p>L'allemand est aussi langue officielle au <strong>Luxembourg</strong> et en <strong>Belgique</strong> (Communauté germanophone, autour d'Eupen), et parlé dans le nord de l'Italie (Tyrol du Sud).</p>
      <p>Grandes villes d'Allemagne : Berlin, Hambourg, Munich (München), Cologne (Köln), Francfort (Frankfurt). Fleuves : le <strong>Rhin</strong> (der Rhein), le <strong>Danube</strong> (die Donau), l'Elbe.</p>

      <h4>2. Repères historiques</h4>
      <ul>
        <li><strong>1949</strong> : deux États allemands, la RFA (à l'ouest, démocratie) et la RDA (à l'est, régime communiste).</li>
        <li><strong>1961</strong> : construction du <strong>mur de Berlin</strong> ; <strong>9 novembre 1989</strong> : chute du mur.</li>
        <li><strong>3 octobre 1990</strong> : <strong>réunification</strong> ; c'est la fête nationale, le <em>Tag der Deutschen Einheit</em>.</li>
        <li><strong>22 janvier 1963</strong> : <strong>traité de l'Élysée</strong>, traité d'amitié franco-allemand signé par Charles de Gaulle et Konrad Adenauer. Il crée l'<strong>OFAJ</strong> (Office franco-allemand pour la Jeunesse), qui finance échanges et séjours. Le 22 janvier est la <strong>Journée franco-allemande</strong>.</li>
        <li>Symboles de Berlin : la <strong>porte de Brandebourg</strong> (das Brandenburger Tor), le Reichstag (le Parlement, Bundestag).</li>
      </ul>

      <h4>3. Fêtes et traditions</h4>
      <ul>
        <li><strong>Weihnachten</strong> (Noël) : calendrier de l'Avent (<em>der Adventskalender</em>), marchés de Noël (<em>der Weihnachtsmarkt</em>), on ouvre les cadeaux le soir du 24 décembre (<em>Heiligabend</em>).</li>
        <li><strong>Karneval / Fasching</strong> : carnaval, très fêté à Cologne, Mayence et en Bavière.</li>
        <li><strong>Ostern</strong> (Pâques) : œufs décorés, lapin de Pâques (<em>der Osterhase</em>).</li>
        <li>L'<strong>Oktoberfest</strong> à Munich : grande fête populaire qui commence fin septembre.</li>
      </ul>

      <h4>4. L'école en Allemagne</h4>
      <ul>
        <li><em>die Grundschule</em> (école primaire, en général 4 ans), puis plusieurs types d'écoles secondaires selon les Länder, dont le <em>Gymnasium</em>, qui mène à l'<strong>Abitur</strong> (équivalent du bac).</li>
        <li>Les <strong>notes</strong> vont de <strong>1 (sehr gut, la meilleure) à 6</strong> (ungenügend) : l'inverse de ce qu'on pourrait croire !</li>
        <li>Au premier jour d'école, les enfants reçoivent une <strong>Schultüte</strong> (cornet rempli de bonbons et de fournitures).</li>
      </ul>

      <h4>5. Quelques grandes figures</h4>
      <p>Musique : Bach, Beethoven, Mozart (autrichien). Littérature : Goethe, Schiller, les frères Grimm (contes). Sciences : Albert Einstein. Mots allemands passés en français : <em>le kitsch, le leitmotiv, le bretzel</em>.</p>

      <h4>6. Et le brevet ?</h4>
      <p>Le brevet n'a pas d'épreuve écrite de langue vivante, mais lors de l'<strong>oral</strong>, tu peux présenter une partie de ton projet <strong>en langue étrangère</strong>. Les langues vivantes comptent aussi dans le contrôle continu. En fin de 3e, l'objectif visé pour une LV2 est le <strong>niveau A2</strong> du Cadre européen : comprendre des textes et messages simples, raconter, décrire, donner son avis avec des phrases reliées.</p>
    `}
  ],
  periods: [
    {"id":"p1","label":"Chapitre 1 : Les cas et les prépositions","dates":"Sep–Oct","themeIds":["cas","prepositions"]},
    {"id":"p2","label":"Chapitre 2 : Raconter au passé","dates":"Nov–Déc","themeIds":["perfekt","praeteritum"]},
    {"id":"p3","label":"Chapitre 3 : Subordonnées et opinion","dates":"Jan–Fév","themeIds":["subordonnees","quotidien"]},
    {"id":"p4","label":"Chapitre 4 : Comparer et se projeter","dates":"Mars–Avr","themeIds":["comparatif","futur"]},
    {"id":"p5","label":"Chapitre 5 : Les pays germanophones","dates":"Mai","themeIds":["culture"]},
    {"id":"brevet","label":"Révision brevet","dates":"Tout le programme","themeIds":["cas","prepositions","perfekt","praeteritum","subordonnees","comparatif","futur","quotidien","culture"]}
  ]
};
