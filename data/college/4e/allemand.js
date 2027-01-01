// Allemand 4e (programme langues vivantes cycle 4, 2015 modifié 2020, niveau A2 ; LV2 3e année)
COURS["allemand-4e"] = {
  label: "Allemand 4e",
  shortLabel: "Allemand",
  icon: "🇩🇪",
  level: "4e",
  color: "emc",
  cardClass: "emc",
  themeClass: "emc-theme",
  badgeClass: "badge-cm2-e",
  desc: "Parfait, prétérit de sein et haben, weil/dass/wenn, datif, prépositions, modaux, comparatif (A2)",
  themes: [
    {id: "parfait", title: "Le parfait (Perfekt) : raconter au passé", content: `
      <h4>À quoi sert le parfait ?</h4>
      <p>Le <strong>parfait</strong> est le temps le plus utilisé à l'oral pour parler du passé. Il correspond en général au <strong>passé composé</strong> français.</p>
      <h4>Formation : auxiliaire + participe passé</h4>
      <p><strong>haben</strong> ou <strong>sein</strong> conjugué au présent, en <strong>2e position</strong>, et le <strong>participe passé</strong> (Partizip II) <strong>à la fin</strong> de la phrase.</p>
      <p><em>Ich habe gestern Fußball gespielt.</em> (J'ai joué au foot hier.)</p>
      <h4>Le participe passé</h4>
      <ul>
        <li><strong>Verbes faibles</strong> (réguliers) : <strong>ge- + radical + -t</strong>. <em>spielen → gespielt, machen → gemacht, kaufen → gekauft, hören → gehört</em>.</li>
        <li><strong>Verbes forts</strong> (irréguliers) : <strong>ge- + radical (souvent modifié) + -en</strong>. <em>sehen → gesehen, essen → gegessen, lesen → gelesen, fahren → gefahren, schreiben → geschrieben, trinken → getrunken, gehen → gegangen, kommen → gekommen</em>.</li>
        <li><strong>Verbes à particule séparable</strong> : <strong>ge</strong> se place entre la particule et le radical. <em>einkaufen → eingekauft, aufstehen → aufgestanden, fernsehen → ferngesehen</em>.</li>
        <li><strong>Pas de ge-</strong> pour les verbes en <strong>-ieren</strong> (<em>telefonieren → telefoniert</em>) et ceux à préfixe inséparable <strong>be-, ver-, er-, ent-</strong> (<em>besuchen → besucht, vergessen → vergessen, verstehen → verstanden</em>).</li>
      </ul>
      <h4>haben ou sein ?</h4>
      <p>La plupart des verbes se conjuguent avec <strong>haben</strong>. On utilise <strong>sein</strong> avec :</p>
      <ul>
        <li>les verbes de <strong>déplacement</strong> : <em>gehen, fahren, fliegen, kommen, laufen, schwimmen</em> ;</li>
        <li>les verbes de <strong>changement d'état</strong> : <em>aufstehen, einschlafen, werden</em> ;</li>
        <li><em>sein</em> et <em>bleiben</em>, ainsi que <em>passieren</em>.</li>
      </ul>
      <p><em>Wir sind nach Berlin gefahren.</em> (Nous sommes allés à Berlin.) <em>Ich bin zu Hause geblieben.</em> (Je suis resté à la maison.)</p>
      <p>Attention : l'auxiliaire ne correspond pas toujours au français : <em>Ich bin geschwommen</em> = j'ai nagé ; <em>Ich bin gewandert</em> = j'ai fait de la randonnée.</p>
      <h4>Questions et négation</h4>
      <ul>
        <li><em>Hast du den Film gesehen?</em> (As-tu vu le film ?)</li>
        <li><em>Was hast du am Wochenende gemacht?</em> (Qu'as-tu fait le week-end ?)</li>
        <li><em>Ich habe nicht geschlafen.</em> (Je n'ai pas dormi.)</li>
      </ul>
      <h4>Repères de temps</h4>
      <p><em>gestern</em> (hier), <em>vorgestern</em> (avant-hier), <em>letzte Woche</em> (la semaine dernière), <em>letztes Jahr</em> (l'année dernière), <em>vor zwei Tagen</em> (il y a deux jours), <em>am Wochenende</em> (le week-end). Si on commence par un repère, le verbe reste en 2e position : <em>Gestern <strong>habe</strong> ich Pizza gegessen.</em></p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>N'oublie pas de rejeter le participe à la fin.</li>
        <li><em>gegangen</em> (aller à pied) prend sein : <em>Ich bin ins Kino gegangen.</em></li>
      </ul>
    `},
    {id: "praeteritum", title: "Le prétérit de sein, haben et des modaux", content: `
      <h4>Pourquoi apprendre le prétérit ?</h4>
      <p>À l'oral, on raconte surtout au parfait. Mais pour <strong>sein</strong>, <strong>haben</strong> et les <strong>verbes de modalité</strong>, on préfère le <strong>prétérit</strong> (Präteritum), plus court. Il correspond souvent à l'<strong>imparfait</strong> français. On le rencontre aussi beaucoup dans les récits écrits (contes, romans).</p>
      <h4>sein → war ; haben → hatte</h4>
      <table>
        <tr><th>Personne</th><th>sein</th><th>haben</th></tr>
        <tr><td>ich</td><td>war</td><td>hatte</td></tr>
        <tr><td>du</td><td>warst</td><td>hattest</td></tr>
        <tr><td>er / sie / es</td><td>war</td><td>hatte</td></tr>
        <tr><td>wir</td><td>waren</td><td>hatten</td></tr>
        <tr><td>ihr</td><td>wart</td><td>hattet</td></tr>
        <tr><td>sie / Sie</td><td>waren</td><td>hatten</td></tr>
      </table>
      <p>Remarque : au prétérit, la 1re et la 3e personne du singulier sont <strong>identiques</strong> (ich war, er war) et sans terminaison.</p>
      <ul>
        <li><em>Das Wetter war schön.</em> (Il faisait beau.)</li>
        <li><em>Ich hatte keine Zeit.</em> (Je n'avais pas le temps.)</li>
        <li><em>Wo warst du gestern?</em> (Où étais-tu hier ?)</li>
        <li><em>Wir hatten Glück.</em> (Nous avons eu de la chance.)</li>
      </ul>
      <h4>Les verbes de modalité au prétérit</h4>
      <p>On prend le radical <strong>sans inflexion</strong> (sans tréma) et on ajoute <strong>-te</strong> :</p>
      <ul>
        <li><em>können → ich konnte</em> (je pouvais, j'ai pu)</li>
        <li><em>müssen → ich musste</em> (je devais, j'ai dû)</li>
        <li><em>dürfen → ich durfte</em> (j'avais le droit)</li>
        <li><em>wollen → ich wollte</em> (je voulais)</li>
        <li><em>sollen → ich sollte</em> (je devais, on me demandait de)</li>
        <li><em>mögen → ich mochte</em> (j'aimais bien)</li>
      </ul>
      <p>Terminaisons : <em>ich konnte, du konntest, er konnte, wir konnten, ihr konntet, sie konnten</em>.</p>
      <p><em>Als Kind konnte ich nicht schwimmen.</em> (Enfant, je ne savais pas nager.) <em>Ich musste um 6 Uhr aufstehen.</em> (J'ai dû me lever à 6 heures.)</p>
      <h4>Raconter un souvenir</h4>
      <p>On mélange naturellement les deux temps : <em>Letzten Sommer waren wir in Österreich. Wir sind in den Bergen gewandert. Es war toll, aber ich hatte Angst vor dem Gewitter.</em> (L'été dernier, nous étions en Autriche. Nous avons fait de la randonnée en montagne. C'était super, mais j'avais peur de l'orage.)</p>
      <h4>Autres prétérits fréquents à reconnaître</h4>
      <p><em>es gab</em> (il y avait, de <em>es gibt</em>), <em>ging</em> (allait), <em>kam</em> (venait), <em>sagte</em> (disait).</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Pas de tréma au prétérit des modaux : <em>konnte</em>, pas <em>könnte</em> (qui est un conditionnel : je pourrais).</li>
        <li><em>war</em> (était) ne doit pas être confondu avec <em>wahr</em> (vrai).</li>
      </ul>
      <h4>Ce qu'on attend en contrôle</h4>
      <p>Conjuguer sein et haben au prétérit à toutes les personnes, former le prétérit des modaux sans tréma, et raconter un souvenir en mélangeant prétérit (war, hatte, konnte) et parfait pour les autres verbes.</p>
    `},
    {id: "subordonnees", title: "La place du verbe et les subordonnées (weil, dass, wenn)", content: `
      <h4>Rappel : le verbe en 2e position</h4>
      <p>Dans une phrase déclarative (principale), le <strong>verbe conjugué</strong> est toujours le <strong>2e élément</strong>. Si on commence par autre chose que le sujet, le sujet passe <strong>après</strong> le verbe (inversion).</p>
      <p><em>Ich spiele heute Tennis. → Heute spiele ich Tennis.</em> (Aujourd'hui je joue au tennis.)</p>
      <p>Les éléments non conjugués (infinitif, participe, particule séparable) vont à la <strong>fin</strong> : <em>Ich stehe um 7 Uhr auf.</em></p>
      <h4>La subordonnée : verbe conjugué à la fin</h4>
      <p>Dans une <strong>subordonnée</strong>, le verbe conjugué se place <strong>en dernière position</strong>. La subordonnée est séparée par une <strong>virgule</strong>.</p>
      <ul>
        <li><strong>weil</strong> (parce que) : <em>Ich bleibe zu Hause, weil ich krank <strong>bin</strong>.</em> (Je reste à la maison parce que je suis malade.)</li>
        <li><strong>dass</strong> (que) : <em>Ich glaube, dass er morgen <strong>kommt</strong>.</em> (Je crois qu'il vient demain.)</li>
        <li><strong>wenn</strong> (si, quand) : <em>Wenn das Wetter schön <strong>ist</strong>, gehen wir schwimmen.</em> (S'il fait beau, nous allons nager.)</li>
        <li><strong>ob</strong> (si, dans une question indirecte) : <em>Ich weiß nicht, ob sie Zeit <strong>hat</strong>.</em> (Je ne sais pas si elle a le temps.)</li>
      </ul>
      <h4>Cas particuliers</h4>
      <ul>
        <li><strong>Avec un modal</strong> : l'infinitif puis le modal conjugué. <em>..., weil ich lernen <strong>muss</strong>.</em> (parce que je dois réviser)</li>
        <li><strong>Au parfait</strong> : le participe puis l'auxiliaire. <em>..., weil ich den Bus verpasst <strong>habe</strong>.</em> (parce que j'ai raté le bus)</li>
        <li><strong>Verbe à particule séparable</strong> : il se ressoude. <em>..., weil ich früh <strong>aufstehe</strong>.</em></li>
      </ul>
      <h4>Subordonnée en tête de phrase</h4>
      <p>Si la subordonnée est placée <strong>en premier</strong>, elle compte comme le 1er élément : le verbe de la principale vient <strong>juste après la virgule</strong>. On obtient deux verbes de part et d'autre de la virgule.</p>
      <p><em>Wenn ich Zeit habe, <strong>lese</strong> ich.</em> (Quand j'ai le temps, je lis.)</p>
      <h4>wenn ou als ?</h4>
      <ul>
        <li><strong>wenn</strong> : condition, ou action répétée / future (« chaque fois que »).</li>
        <li><strong>als</strong> : un fait <strong>unique dans le passé</strong>. <em>Als ich zehn war, bin ich nach Wien gefahren.</em> (Quand j'avais dix ans, je suis allé à Vienne.)</li>
      </ul>
      <h4>Coordination : pas de changement</h4>
      <p>Après <strong>und</strong> (et), <strong>aber</strong> (mais), <strong>oder</strong> (ou), <strong>denn</strong> (car), l'ordre des mots reste normal. Comparer : <em>..., denn ich <strong>bin</strong> müde</em> et <em>..., weil ich müde <strong>bin</strong></em> (car / parce que je suis fatigué).</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Ne pas oublier la virgule avant weil, dass, wenn, ob.</li>
        <li>Question <em>Warum?</em> (pourquoi), réponse avec <em>weil</em>.</li>
      </ul>
    `},
    {id: "datif", title: "Les cas : accusatif et datif", content: `
      <h4>À quoi servent les cas ?</h4>
      <p>En allemand, la <strong>fonction</strong> d'un groupe nominal se voit à la terminaison de l'<strong>article</strong> : c'est la <strong>déclinaison</strong>. On utilise quatre cas ; en 4e, on travaille surtout le <strong>nominatif</strong> (sujet), l'<strong>accusatif</strong> (complément d'objet direct) et le <strong>datif</strong> (complément d'attribution, « à qui ? »).</p>
      <h4>Le tableau des articles</h4>
      <table>
        <tr><th></th><th>Masculin</th><th>Féminin</th><th>Neutre</th><th>Pluriel</th></tr>
        <tr><td>Nominatif</td><td>der / ein</td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr>
        <tr><td>Accusatif</td><td><strong>den / einen</strong></td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr>
        <tr><td>Datif</td><td><strong>dem / einem</strong></td><td><strong>der / einer</strong></td><td><strong>dem / einem</strong></td><td><strong>den</strong> + nom en <strong>-n</strong></td></tr>
      </table>
      <p>Les possessifs (<em>mein, dein, sein, ihr, unser</em>) et <em>kein</em> se déclinent comme <em>ein</em> : <em>meinem Vater, meiner Mutter, keinen Hund</em>.</p>
      <h4>L'accusatif</h4>
      <p>Seul le <strong>masculin</strong> change : <em>Ich habe einen Bruder.</em> (J'ai un frère.) <em>Ich sehe den Hund.</em> (Je vois le chien.) Le verbe <em>haben</em> et l'expression <em>es gibt</em> (il y a) sont suivis de l'accusatif.</p>
      <h4>Le datif</h4>
      <p>Il répond souvent à la question <strong>Wem?</strong> (à qui ?).</p>
      <ul>
        <li><em>Ich schenke <strong>meiner Mutter</strong> ein Buch.</em> (J'offre un livre à ma mère.) Ici : datif (à qui ?) + accusatif (quoi ?).</li>
        <li><em>Er gibt <strong>dem Lehrer</strong> sein Heft.</em> (Il donne son cahier au professeur.)</li>
        <li>Au pluriel, le nom prend un <strong>-n</strong> : <em>mit den Kindern</em> (avec les enfants).</li>
      </ul>
      <h4>Les verbes suivis du datif</h4>
      <p><em>helfen</em> (aider), <em>danken</em> (remercier), <em>gefallen</em> (plaire), <em>gehören</em> (appartenir), <em>antworten</em> (répondre), <em>schmecken</em> (avoir bon goût).</p>
      <p><em>Ich helfe meinem Bruder.</em> (J'aide mon frère.) <em>Das Buch gehört mir.</em> (Le livre m'appartient.) <em>Der Film gefällt mir.</em> (Le film me plaît.)</p>
      <h4>Les pronoms personnels</h4>
      <table>
        <tr><th>Nominatif</th><th>ich</th><th>du</th><th>er</th><th>sie</th><th>es</th><th>wir</th><th>ihr</th><th>sie / Sie</th></tr>
        <tr><td>Accusatif</td><td>mich</td><td>dich</td><td>ihn</td><td>sie</td><td>es</td><td>uns</td><td>euch</td><td>sie / Sie</td></tr>
        <tr><td>Datif</td><td>mir</td><td>dir</td><td>ihm</td><td>ihr</td><td>ihm</td><td>uns</td><td>euch</td><td>ihnen / Ihnen</td></tr>
      </table>
      <p>Expressions utiles : <em>Wie geht es dir?</em> (Comment vas-tu ?) <em>Es geht mir gut.</em> (Je vais bien.) <em>Mir ist kalt.</em> (J'ai froid.)</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li><em>helfen</em> se construit avec le datif, alors qu'en français « aider quelqu'un » est direct.</li>
        <li><em>der</em> peut être un nominatif masculin ou un datif féminin : regarde la fonction.</li>
      </ul>
    `},
    {id: "prepositions", title: "Les prépositions : datif, accusatif et prépositions mixtes", content: `
      <h4>Prépositions toujours suivies du datif</h4>
      <p><strong>aus</strong> (de, provenance), <strong>bei</strong> (chez), <strong>mit</strong> (avec), <strong>nach</strong> (après ; vers une ville ou un pays), <strong>seit</strong> (depuis), <strong>von</strong> (de), <strong>zu</strong> (chez, vers une personne ou un lieu), <strong>gegenüber</strong> (en face de).</p>
      <ul>
        <li><em>Ich fahre mit dem Bus.</em> (Je prends le bus.)</li>
        <li><em>Er kommt aus der Schweiz.</em> (Il vient de Suisse.)</li>
        <li><em>Ich lerne seit drei Jahren Deutsch.</em> (J'apprends l'allemand depuis trois ans ; datif pluriel : Jahren.)</li>
        <li><em>Ich gehe zu meiner Oma.</em> (Je vais chez ma grand-mère.)</li>
      </ul>
      <h4>Prépositions toujours suivies de l'accusatif</h4>
      <p><strong>durch</strong> (à travers), <strong>für</strong> (pour), <strong>gegen</strong> (contre), <strong>ohne</strong> (sans), <strong>um</strong> (autour de ; à une heure précise).</p>
      <p><em>Das Geschenk ist für meinen Vater.</em> (Le cadeau est pour mon père.) <em>Wir gehen durch den Park.</em> (Nous traversons le parc.)</p>
      <h4>Les prépositions mixtes : Wo? ou Wohin?</h4>
      <p><strong>in, an, auf, über, unter, vor, hinter, neben, zwischen</strong> sont suivies :</p>
      <ul>
        <li>du <strong>datif</strong> pour un <strong>lieu où l'on est</strong> (question <strong>Wo?</strong>, où ?) : <em>Ich bin <strong>im</strong> Kino.</em> (Je suis au cinéma.) <em>Das Buch liegt auf dem Tisch.</em> (Le livre est sur la table.)</li>
        <li>de l'<strong>accusatif</strong> pour un <strong>lieu où l'on va</strong>, avec changement de lieu (question <strong>Wohin?</strong>, où vas-tu ?) : <em>Ich gehe <strong>ins</strong> Kino.</em> (Je vais au cinéma.) <em>Ich lege das Buch auf den Tisch.</em> (Je pose le livre sur la table.)</li>
      </ul>
      <p>Les verbes de position (<em>sein, liegen, stehen, hängen, wohnen</em>) appellent souvent le datif ; les verbes de mouvement (<em>gehen, fahren, legen, stellen</em>) l'accusatif.</p>
      <h4>Les contractions</h4>
      <p><strong>in + dem = im</strong>, <strong>in + das = ins</strong>, <strong>an + dem = am</strong>, <strong>an + das = ans</strong>, <strong>zu + dem = zum</strong>, <strong>zu + der = zur</strong>, <strong>bei + dem = beim</strong>, <strong>von + dem = vom</strong>.</p>
      <p><em>Ich gehe zum Arzt.</em> (Je vais chez le médecin.) <em>Sie fährt zur Schule.</em> (Elle va à l'école.)</p>
      <h4>Aller quelque part : nach, zu, in</h4>
      <ul>
        <li><strong>nach</strong> + ville ou pays sans article : <em>nach Berlin, nach Deutschland</em> ; et <em>nach Hause</em> (à la maison, avec mouvement).</li>
        <li><strong>in</strong> + pays avec article : <em>in die Schweiz, in die USA</em>.</li>
        <li><strong>zu</strong> + personne ou bâtiment : <em>zu Paul, zum Bahnhof</em>.</li>
        <li>Sans mouvement : <em>zu Hause</em> (à la maison), <em>in Berlin</em>.</li>
      </ul>
      <h4>Pièges fréquents</h4>
      <ul>
        <li><em>nach Hause</em> (on y va) et <em>zu Hause</em> (on y est) ne s'échangent pas.</li>
        <li>Après <em>mit</em>, toujours le datif, même s'il y a un mouvement.</li>
      </ul>
    `},
    {id: "modaux", title: "Les verbes de modalité", content: `
      <h4>Les six verbes de modalité</h4>
      <table>
        <tr><th>Verbe</th><th>Sens</th><th>ich / er</th><th>du</th><th>wir / sie</th></tr>
        <tr><td>können</td><td>pouvoir (capacité), savoir faire</td><td>kann</td><td>kannst</td><td>können</td></tr>
        <tr><td>müssen</td><td>devoir (obligation, nécessité)</td><td>muss</td><td>musst</td><td>müssen</td></tr>
        <tr><td>dürfen</td><td>avoir le droit, la permission</td><td>darf</td><td>darfst</td><td>dürfen</td></tr>
        <tr><td>wollen</td><td>vouloir (volonté ferme)</td><td>will</td><td>willst</td><td>wollen</td></tr>
        <tr><td>sollen</td><td>devoir (ordre, conseil d'une autre personne)</td><td>soll</td><td>sollst</td><td>sollen</td></tr>
        <tr><td>mögen / möchte</td><td>aimer bien / voudrais (souhait poli)</td><td>mag / möchte</td><td>magst / möchtest</td><td>mögen / möchten</td></tr>
      </table>
      <p>Au singulier, <strong>ich</strong> et <strong>er/sie/es</strong> ont la <strong>même forme</strong>, sans terminaison, et la voyelle change souvent (<em>können → ich kann</em>). Au pluriel, ils sont réguliers : <em>ihr könnt, ihr müsst, ihr dürft</em>.</p>
      <h4>La construction : infinitif à la fin</h4>
      <p>Le modal conjugué est en <strong>2e position</strong> et le verbe à l'<strong>infinitif</strong> va <strong>à la fin</strong> de la phrase.</p>
      <ul>
        <li><em>Ich <strong>kann</strong> sehr gut <strong>schwimmen</strong>.</em> (Je sais très bien nager.)</li>
        <li><em><strong>Darf</strong> ich das Fenster <strong>öffnen</strong>?</em> (Puis-je ouvrir la fenêtre ?)</li>
        <li><em>Wir <strong>müssen</strong> unsere Hausaufgaben <strong>machen</strong>.</em> (Nous devons faire nos devoirs.)</li>
        <li><em>Ich <strong>möchte</strong> ein Eis, bitte.</em> (Je voudrais une glace, s'il vous plaît.) Ici, pas d'infinitif : on sous-entend <em>haben</em>.</li>
        <li><em>Der Arzt sagt, ich <strong>soll</strong> mehr <strong>schlafen</strong>.</em> (Le médecin dit que je dois dormir davantage.)</li>
      </ul>
      <h4>Interdiction ou absence d'obligation</h4>
      <ul>
        <li><strong>nicht dürfen</strong> = <strong>interdiction</strong> : <em>Hier darf man nicht rauchen.</em> (Il est interdit de fumer ici.)</li>
        <li><strong>nicht müssen</strong> = <strong>pas obligé</strong> : <em>Du musst nicht kommen.</em> (Tu n'es pas obligé de venir.)</li>
      </ul>
      <p>Le pronom <strong>man</strong> (on) s'emploie beaucoup avec les modaux pour énoncer des règles : <em>Im Unterricht muss man aufpassen.</em> (En cours, on doit faire attention.)</p>
      <h4>mögen et gern</h4>
      <p><em>Ich mag Schokolade.</em> (J'aime le chocolat.) Pour une activité, on préfère <strong>gern</strong> avec le verbe : <em>Ich spiele gern Gitarre.</em> (J'aime jouer de la guitare.)</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li><em>Ich will</em> signifie « je veux », pas « je vais » (futur : <em>ich werde</em>).</li>
        <li>Pas de <em>zu</em> devant l'infinitif après un modal.</li>
        <li>Pas de -t à la 3e personne : <em>er kann</em>, jamais <em>er kannt</em>.</li>
      </ul>
      <h4>Ce qu'on attend en contrôle</h4>
      <p>Conjuguer les six verbes de modalité au présent, placer l'infinitif à la fin, choisir entre müssen, dürfen et sollen selon le sens, et traduire la différence entre nicht dürfen (interdiction) et nicht müssen (pas obligé).</p>
    `},
    {id: "comparatif", title: "Le comparatif et le superlatif", content: `
      <h4>Le comparatif de supériorité</h4>
      <p><strong>adjectif + -er + als</strong>. Il n'existe pas de mot pour « plus » devant l'adjectif : on ajoute -er, quelle que soit la longueur de l'adjectif.</p>
      <ul>
        <li><em>Mein Bruder ist klein<strong>er</strong> <strong>als</strong> ich.</em> (Mon frère est plus petit que moi.)</li>
        <li><em>Der Film ist interessant<strong>er</strong> als das Buch.</em> (Le film est plus intéressant que le livre.)</li>
      </ul>
      <p>Beaucoup d'adjectifs courts prennent un <strong>Umlaut</strong> (tréma) : <em>alt → älter, jung → jünger, groß → größer, kurz → kürzer, lang → länger, warm → wärmer, kalt → kälter, stark → stärker</em>.</p>
      <h4>Égalité et infériorité</h4>
      <ul>
        <li>Égalité : <strong>so + adjectif + wie</strong>. <em>Anna ist so groß wie Lisa.</em> (Anna est aussi grande que Lisa.)</li>
        <li>Négation : <strong>nicht so ... wie</strong>. <em>Bremen ist nicht so groß wie Berlin.</em> (Brême n'est pas aussi grande que Berlin.)</li>
        <li>Infériorité : on utilise surtout <em>nicht so ... wie</em> ; <em>weniger ... als</em> (moins ... que) existe aussi.</li>
      </ul>
      <h4>Le superlatif</h4>
      <p>Après un verbe : <strong>am + adjectif + -sten</strong>. <em>Paul läuft am schnellsten.</em> (C'est Paul qui court le plus vite.)</p>
      <p>Si l'adjectif se termine par <strong>-d, -t, -s, -ß, -z</strong>, on ajoute <strong>-esten</strong> : <em>am ältesten, am kürzesten</em>. Exception : <em>groß</em> donne <em>am größten</em>.</p>
      <p>Devant un nom : <strong>der / die / das + -ste</strong> : <em>Die Zugspitze ist der höchste Berg Deutschlands.</em> (La Zugspitze est la plus haute montagne d'Allemagne.)</p>
      <h4>Les irréguliers à connaître</h4>
      <table>
        <tr><th>Adjectif</th><th>Comparatif</th><th>Superlatif</th></tr>
        <tr><td>gut (bon, bien)</td><td>besser</td><td>am besten</td></tr>
        <tr><td>viel (beaucoup)</td><td>mehr</td><td>am meisten</td></tr>
        <tr><td>gern (volontiers)</td><td>lieber</td><td>am liebsten</td></tr>
        <tr><td>hoch (haut)</td><td>höher</td><td>am höchsten</td></tr>
        <tr><td>nah (proche)</td><td>näher</td><td>am nächsten</td></tr>
      </table>
      <h4>Exprimer ses préférences</h4>
      <p><em>Ich spiele <strong>gern</strong> Tennis, <strong>lieber</strong> Fußball und <strong>am liebsten</strong> Basketball.</em> (J'aime jouer au tennis, je préfère le foot et ce que je préfère par-dessus tout, c'est le basket.)</p>
      <p><em>Was machst du am liebsten?</em> (Qu'est-ce que tu préfères faire ?)</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>On dit <em>als</em> après un comparatif, et <em>wie</em> après <em>so</em> : ne pas les inverser.</li>
        <li>Jamais <em>mehr groß</em> : on dit <em>größer</em>.</li>
        <li>Ne pas oublier le tréma : <em>älter</em>, pas <em>alter</em>.</li>
      </ul>
      <h4>Ce qu'on attend en contrôle</h4>
      <p>Former un comparatif avec -er et als, ajouter le tréma quand il le faut, employer so ... wie pour l'égalité, former le superlatif avec am ... sten et exprimer ses préférences avec gern, lieber, am liebsten.</p>
    `},
    {id: "pays", title: "Les pays germanophones et l'amitié franco-allemande", content: `
      <h4>Où parle-t-on allemand ?</h4>
      <p>L'allemand est la <strong>langue maternelle la plus parlée de l'Union européenne</strong> (environ 100 millions de locuteurs). On le parle en :</p>
      <ul>
        <li><strong>Allemagne</strong> (Deutschland) : capitale <strong>Berlin</strong> ; environ 84 millions d'habitants ; <strong>république fédérale</strong> formée de <strong>16 Länder</strong> (Bavière, Bade-Wurtemberg, Saxe...). Le gouvernement est dirigé par le <strong>chancelier</strong> (Bundeskanzler), le Parlement s'appelle le <strong>Bundestag</strong>.</li>
        <li><strong>Autriche</strong> (Österreich) : capitale <strong>Vienne</strong> (Wien), 9 Länder.</li>
        <li><strong>Suisse</strong> (die Schweiz) : capitale fédérale <strong>Berne</strong> ; quatre langues nationales (allemand, français, italien, romanche).</li>
        <li>Au <strong>Liechtenstein</strong>, au <strong>Luxembourg</strong>, dans l'est de la <strong>Belgique</strong> et dans le nord de l'Italie (Tyrol du Sud).</li>
      </ul>
      <p>Grandes villes allemandes : Hambourg, Munich (München), Cologne (Köln), Francfort. Fleuves : le <strong>Rhin</strong>, le Danube, l'Elbe.</p>
      <h4>Repères historiques</h4>
      <ul>
        <li>Après 1945, l'Allemagne est divisée : <strong>RFA</strong> à l'ouest, <strong>RDA</strong> à l'est.</li>
        <li>Le <strong>mur de Berlin</strong> est construit en <strong>1961</strong> et tombe le <strong>9 novembre 1989</strong>.</li>
        <li>La <strong>réunification</strong> a lieu le <strong>3 octobre 1990</strong> : c'est la fête nationale allemande (Tag der Deutschen Einheit).</li>
      </ul>
      <h4>L'amitié franco-allemande</h4>
      <p>Après trois guerres (1870, 1914-1918, 1939-1945), la France et l'Allemagne se réconcilient. Le <strong>traité de l'Élysée</strong> est signé le <strong>22 janvier 1963</strong> par <strong>Charles de Gaulle</strong> et <strong>Konrad Adenauer</strong>. Le 22 janvier est la <strong>Journée franco-allemande</strong>. L'<strong>OFAJ</strong> (Office franco-allemand pour la jeunesse) organise des échanges scolaires. Le <strong>traité d'Aix-la-Chapelle</strong> (2019) renforce cette coopération.</p>
      <h4>Fêtes et traditions</h4>
      <ul>
        <li><strong>Weihnachten</strong> (Noël) : calendrier de l'Avent, marchés de Noël (Weihnachtsmarkt), le 6 décembre (Nikolaustag).</li>
        <li><strong>Ostern</strong> (Pâques), <strong>Karneval / Fasching</strong> (carnaval), l'<strong>Oktoberfest</strong> à Munich.</li>
      </ul>
      <h4>L'école en Allemagne</h4>
      <p>Les élèves vont à la <strong>Grundschule</strong> (école primaire) puis, souvent, au <strong>Gymnasium</strong>. Les notes vont de <strong>1</strong> (sehr gut, la meilleure) à <strong>6</strong> (ungenügend). Le premier jour d'école, les enfants reçoivent une <strong>Schultüte</strong> (cornet de friandises).</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>En allemand, tous les <strong>noms</strong> prennent une majuscule : <em>der Hund, die Schule</em>.</li>
        <li>Note 1 = excellente, contrairement à l'échelle française.</li>
        <li><em>die Schweiz</em> s'emploie avec l'article : <em>in der Schweiz</em> (en Suisse).</li>
      </ul>
      <h4>Ce qu'on attend en contrôle</h4>
      <p>Situer les pays germanophones et leurs capitales, connaître les grandes dates (1961, 1989, 1990, 1963) et expliquer en quelques phrases pourquoi la France et l'Allemagne sont aujourd'hui partenaires.</p>
    `}
  ],
  periods: [
    {"id":"p1","label":"Chapitre 1 : raconter au passé","dates":"Sep–Oct","themeIds":["parfait","praeteritum"]},
    {"id":"p2","label":"Chapitre 2 : expliquer et justifier","dates":"Nov–Déc","themeIds":["subordonnees"]},
    {"id":"p3","label":"Chapitre 3 : datif et prépositions","dates":"Jan–Fév","themeIds":["datif","prepositions"]},
    {"id":"p4","label":"Chapitre 4 : règles et permissions","dates":"Mars","themeIds":["modaux","pays"]},
    {"id":"p5","label":"Chapitre 5 : comparer","dates":"Avr–Juin","themeIds":["comparatif"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["parfait","praeteritum","subordonnees","datif","prepositions","modaux","comparatif","pays"]}
  ]
};
