// Allemand 5e (programme de langues vivantes du collège, BO n° 22 du 29 mai 2025, applicable en 5e à la rentrée 2026 ; 2e année, niveau A1+ vers A2)
COURS["allemand-5e"] = {
  label: "Allemand 5e",
  shortLabel: "Allemand",
  icon: "🇩🇪",
  level: "5e",
  color: "emc",
  cardClass: "emc",
  themeClass: "emc-theme",
  badgeClass: "badge-cm2-e",
  desc: "Présent, accusatif, verbes de modalité, place du verbe, prépositions, prétérit de sein et haben, quotidien, école, loisirs, Allemagne",
  themes: [
    {id: "present", title: "Le présent : verbes réguliers, forts et à particule", content: `
      <h4>Rappel : les terminaisons</h4>
      <p>On enlève <strong>-en</strong> à l'infinitif (<em>spielen</em> → <em>spiel-</em>) et on ajoute :</p>
      <table>
        <tr><th>Pronom</th><th>spielen (jouer)</th><th>sein (être)</th><th>haben (avoir)</th></tr>
        <tr><td>ich</td><td>spiele</td><td>bin</td><td>habe</td></tr>
        <tr><td>du</td><td>spielst</td><td>bist</td><td>hast</td></tr>
        <tr><td>er / sie / es</td><td>spielt</td><td>ist</td><td>hat</td></tr>
        <tr><td>wir</td><td>spielen</td><td>sind</td><td>haben</td></tr>
        <tr><td>ihr</td><td>spielt</td><td>seid</td><td>habt</td></tr>
        <tr><td>sie / Sie</td><td>spielen</td><td>sind</td><td>haben</td></tr>
      </table>
      <p>Si le radical finit par -t ou -d, on ajoute un e : <em>du arbeitest, er findet</em>. Si le radical finit par s, ß ou z : <em>du heißt, du tanzt</em>.</p>
      <h4>Les verbes forts : la voyelle change</h4>
      <p>Certains verbes changent de voyelle <strong>seulement avec du et er/sie/es</strong> :</p>
      <ul>
        <li><strong>a → ä</strong> : <em>fahren</em> (aller en véhicule) → <em>du fährst, er fährt</em> ; <em>schlafen</em> (dormir) → <em>er schläft</em> ; <em>laufen</em> → <em>er läuft</em>.</li>
        <li><strong>e → i</strong> : <em>essen</em> (manger) → <em>du isst, er isst</em> ; <em>sprechen</em> (parler) → <em>er spricht</em> ; <em>geben</em> → <em>er gibt</em> ; <em>helfen</em> → <em>er hilft</em>.</li>
        <li><strong>e → ie</strong> : <em>lesen</em> (lire) → <em>er liest</em> ; <em>sehen</em> (voir) → <em>er sieht</em>.</li>
        <li>Irrégulier : <em>nehmen</em> (prendre) → <em>du nimmst, er nimmt</em>.</li>
      </ul>
      <h4>Les verbes à particule séparable</h4>
      <p>Certains verbes ont une particule (<em>auf, an, ein, mit, fern, aus</em>...) qui se <strong>sépare</strong> au présent et va à la <strong>fin de la phrase</strong>. La particule est <strong>accentuée</strong> à l'oral.</p>
      <ul>
        <li><em>aufstehen</em> (se lever) : <em>Ich stehe um 7 Uhr auf.</em> (Je me lève à 7 h.)</li>
        <li><em>fernsehen</em> (regarder la télé) : <em>Er sieht am Abend fern.</em></li>
        <li><em>einkaufen</em> (faire les courses), <em>anrufen</em> (téléphoner), <em>mitkommen</em> (venir avec), <em>einladen</em> (inviter).</li>
      </ul>
      <h4>Les verbes pronominaux</h4>
      <p><em>sich waschen</em> (se laver) : <em>ich wasche mich, du wäschst dich, er wäscht sich</em>.</p>
      <h4>Prononciation (programme de 5e)</h4>
      <ul>
        <li>Voyelle <strong>brève</strong> devant une consonne double : <em>Kasse, Sonne, kommen</em>.</li>
        <li>Voyelle <strong>longue</strong> devant ß ou h : <em>Fuß, fahren, gehen</em>.</li>
        <li>b, d, g en fin de mot se prononcent p, t, k : <em>halb, Hund, Tag</em>.</li>
      </ul>
      <h4>Pièges</h4>
      <ul>
        <li>Le changement de voyelle ne concerne pas <em>ich</em> : <em>ich fahre</em>, mais <em>du fährst</em>.</li>
        <li>Ne pas oublier la particule en fin de phrase.</li>
      </ul>
      <h4>Exemple</h4>
      <p><em>Mein Bruder liest gern Comics, aber ich sehe lieber fern.</em> (Mon frère aime lire des BD, mais je préfère regarder la télé.)</p>
    `},
    {id: "accusatif", title: "L'accusatif : le complément d'objet", content: `
      <h4>Les cas en allemand</h4>
      <p>En allemand, la terminaison de l'article change selon la <strong>fonction</strong> du nom dans la phrase : c'est le <strong>cas</strong>.</p>
      <ul>
        <li><strong>Nominatif</strong> : le <strong>sujet</strong> (et l'attribut après <em>sein</em>). <em>Der Hund schläft.</em></li>
        <li><strong>Accusatif</strong> : le <strong>complément d'objet direct</strong> (COD), qui répond à « quoi ? qui ? ». <em>Ich sehe den Hund.</em></li>
      </ul>
      <h4>Seul le masculin change !</h4>
      <table>
        <tr><th></th><th>Masculin</th><th>Féminin</th><th>Neutre</th><th>Pluriel</th></tr>
        <tr><td>Nominatif</td><td>der / ein / kein / mein</td><td>die / eine / keine / meine</td><td>das / ein / kein / mein</td><td>die / - / keine / meine</td></tr>
        <tr><td>Accusatif</td><td><strong>den / einen / keinen / meinen</strong></td><td>die / eine / keine / meine</td><td>das / ein / kein / mein</td><td>die / - / keine / meine</td></tr>
      </table>
      <ul>
        <li><em>Ich habe einen Bruder.</em> (J'ai un frère.)</li>
        <li><em>Sie hat keinen Hund.</em> (Elle n'a pas de chien.)</li>
        <li><em>Ich mag den Film.</em> (J'aime le film.)</li>
        <li><em>Wir besuchen unseren Opa.</em> (Nous rendons visite à notre papi.)</li>
      </ul>
      <h4>Les verbes suivis de l'accusatif</h4>
      <p><em>haben</em> (avoir), <em>es gibt</em> (il y a), <em>sehen</em>, <em>essen</em>, <em>trinken</em>, <em>kaufen</em> (acheter), <em>mögen</em> (aimer), <em>brauchen</em> (avoir besoin de), <em>suchen</em> (chercher), <em>besuchen</em>, <em>lesen</em>.</p>
      <p><em>Es gibt einen Park in der Stadt.</em> (Il y a un parc dans la ville.)</p>
      <h4>Les pronoms personnels à l'accusatif</h4>
      <table>
        <tr><th>Nominatif</th><th>ich</th><th>du</th><th>er</th><th>sie</th><th>es</th><th>wir</th><th>ihr</th><th>sie / Sie</th></tr>
        <tr><td>Accusatif</td><td>mich</td><td>dich</td><td>ihn</td><td>sie</td><td>es</td><td>uns</td><td>euch</td><td>sie / Sie</td></tr>
      </table>
      <p><em>Ich liebe dich.</em> (Je t'aime.) <em>Der Rock? Ich finde ihn toll.</em> (La jupe ? Je la trouve super : der Rock est masculin, donc <em>ihn</em>.)</p>
      <h4>Les questions</h4>
      <ul>
        <li><em>Wer?</em> (qui, sujet) → <em>Wen?</em> (qui, COD) : <em>Wen besuchst du?</em> (À qui rends-tu visite ?)</li>
        <li><em>Was?</em> (quoi) ne change pas.</li>
      </ul>
      <h4>Méthode pour ne pas se tromper</h4>
      <ul>
        <li>1. Trouver le verbe. 2. Trouver le sujet (nominatif). 3. Le COD est à l'accusatif.</li>
        <li>4. Regarder le genre du nom : s'il est masculin, mettre <strong>-en</strong> à l'article.</li>
      </ul>
      <h4>Pièges</h4>
      <ul>
        <li>Après <em>sein</em>, pas d'accusatif : <em>Das ist der Lehrer.</em> (nominatif)</li>
        <li><em>kein</em> remplace <em>ein</em> dans la négation : on ne dit pas « nicht einen ».</li>
        <li>Le datif (<em>mit dem Bus</em>) s'emploie en 5e par imitation, sans tableau à apprendre.</li>
      </ul>
    `},
    {id: "modaux", title: "Les verbes de modalité", content: `
      <h4>Les six verbes de modalité</h4>
      <table>
        <tr><th>Verbe</th><th>Sens</th><th>ich / er</th><th>du</th><th>wir / sie</th></tr>
        <tr><td><strong>können</strong></td><td>pouvoir (être capable), savoir faire</td><td>kann</td><td>kannst</td><td>können</td></tr>
        <tr><td><strong>müssen</strong></td><td>devoir (obligation)</td><td>muss</td><td>musst</td><td>müssen</td></tr>
        <tr><td><strong>dürfen</strong></td><td>avoir le droit de</td><td>darf</td><td>darfst</td><td>dürfen</td></tr>
        <tr><td><strong>wollen</strong></td><td>vouloir</td><td>will</td><td>willst</td><td>wollen</td></tr>
        <tr><td><strong>sollen</strong></td><td>devoir (on me demande de)</td><td>soll</td><td>sollst</td><td>sollen</td></tr>
        <tr><td><strong>mögen</strong></td><td>aimer bien</td><td>mag</td><td>magst</td><td>mögen</td></tr>
      </table>
      <p>Particularité : à <em>ich</em> et <em>er/sie/es</em>, la forme est <strong>identique</strong> et <strong>sans terminaison</strong> : <em>ich kann, er kann</em>. Avec <em>ihr</em> : <em>ihr könnt, ihr müsst, ihr dürft, ihr wollt</em>.</p>
      <h4>Möchten : la forme polie</h4>
      <p><em>ich möchte, du möchtest, er möchte, wir möchten</em> = je voudrais, j'aimerais. <em>Ich möchte ein Eis, bitte.</em> (Je voudrais une glace, s'il vous plaît.)</p>
      <h4>La construction : l'infinitif à la fin</h4>
      <p>Le verbe de modalité est conjugué en <strong>2<sup>e</sup> position</strong> et l'autre verbe est à l'<strong>infinitif à la fin</strong> de la phrase (sans <em>zu</em>).</p>
      <ul>
        <li><em>Ich kann gut schwimmen.</em> (Je sais bien nager.)</li>
        <li><em>Du musst deine Hausaufgaben machen.</em> (Tu dois faire tes devoirs.)</li>
        <li><em>Wir dürfen im Unterricht nicht essen.</em> (Nous n'avons pas le droit de manger en cours.)</li>
        <li><em>Willst du ins Kino gehen?</em> (Veux-tu aller au cinéma ?)</li>
        <li>Avec un verbe à particule : <em>Ich muss um 6 Uhr aufstehen.</em> (la particule reste collée à l'infinitif).</li>
      </ul>
      <h4>Le règlement intérieur</h4>
      <ul>
        <li><em>Man muss pünktlich sein.</em> (On doit être à l'heure.)</li>
        <li><em>Man darf das Handy nicht benutzen.</em> (On n'a pas le droit d'utiliser le portable.)</li>
        <li><em>Man darf in der Pause Ball spielen.</em> (On peut jouer au ballon à la récréation.)</li>
      </ul>
      <h4>Mögen ou möchten ?</h4>
      <p><em>Ich mag Pizza.</em> = J'aime la pizza (en général). <em>Ich möchte eine Pizza.</em> = Je voudrais une pizza (maintenant).</p>
      <h4>Pièges</h4>
      <ul>
        <li>Faux ami : <em>ich will</em> veut dire « je veux », pas un futur.</li>
        <li><em>nicht müssen</em> = ne pas être obligé ; l'interdiction se dit <em>nicht dürfen</em>.</li>
        <li>Pas de -t à la 3<sup>e</sup> personne : <em>er kann</em> (pas « er kannt »).</li>
      </ul>
      <h4>Exemple de production</h4>
      <p><em>Am Samstag will ich ins Kino gehen, aber ich muss zuerst mein Zimmer aufräumen. Darf ich danach zu Lisa gehen?</em> (Samedi je veux aller au cinéma, mais je dois d'abord ranger ma chambre. Ai-je le droit d'aller chez Lisa après ?)</p>
    `},
    {id: "place-verbe", title: "La place du verbe dans la phrase", content: `
      <h4>Règle d'or : le verbe conjugué en 2<sup>e</sup> position</h4>
      <p>Dans une phrase déclarative, le <strong>verbe conjugué</strong> est toujours le <strong>2<sup>e</sup> élément</strong>. Le premier élément peut être le sujet, un complément de temps, de lieu...</p>
      <ul>
        <li><em>Ich spiele am Samstag Fußball.</em></li>
        <li><em>Am Samstag spiele ich Fußball.</em> (le sujet passe <strong>après</strong> le verbe : c'est l'<strong>inversion</strong>).</li>
        <li><em>Heute gehe ich ins Kino.</em> (Aujourd'hui je vais au cinéma.)</li>
      </ul>
      <p>Les mots <em>und, aber, oder, denn</em> (et, mais, ou, car) ne comptent pas : <em>Ich bin müde, aber ich gehe mit.</em></p>
      <h4>Le groupe verbal : l'infinitif ou la particule à la fin</h4>
      <ul>
        <li>Verbe de modalité : <em>Ich kann heute nicht kommen.</em></li>
        <li>Particule : <em>Der Film fängt um 8 Uhr an.</em></li>
        <li>Futur avec <em>werden</em> (vu parfois en 5e) : <em>Ich werde Arzt werden.</em></li>
      </ul>
      <h4>Les questions</h4>
      <ul>
        <li><strong>Question globale</strong> (réponse oui / non) : le verbe en <strong>1<sup>re</sup> position</strong>. <em>Hast du Geschwister? Ja. / Nein.</em> Si la question est négative, on répond <em>Doch!</em> pour dire « si ».</li>
        <li><strong>Question avec mot interrogatif</strong> (W-Fragen) : mot interrogatif, puis verbe. <em>Wo wohnst du?</em></li>
      </ul>
      <p>Mots interrogatifs : <em>wer</em> (qui), <em>was</em> (quoi), <em>wo</em> (où), <em>wohin</em> (où, avec déplacement), <em>woher</em> (d'où), <em>wann</em> (quand), <em>wie</em> (comment), <em>warum</em> (pourquoi), <em>wie viel</em> (combien), <em>wie alt</em> (quel âge), <em>um wie viel Uhr</em> (à quelle heure).</p>
      <h4>La subordonnée : le verbe à la fin</h4>
      <p>Après <strong>weil</strong> (parce que), <strong>dass</strong> (que), <strong>wenn</strong> (quand, si), le verbe conjugué va à la <strong>fin de la subordonnée</strong>, après une virgule.</p>
      <ul>
        <li><em>Ich mag Mathe, weil der Lehrer nett ist.</em> (J'aime les maths parce que le prof est sympa.)</li>
        <li><em>Ich glaube, dass er krank ist.</em></li>
        <li><em>Ich bleibe zu Hause, wenn es regnet.</em></li>
      </ul>
      <h4>La négation</h4>
      <ul>
        <li><strong>kein</strong> devant un nom avec <em>ein</em> ou sans article : <em>Ich habe keine Zeit.</em></li>
        <li><strong>nicht</strong> dans les autres cas, souvent en fin de phrase ou devant l'élément nié : <em>Ich schwimme nicht gern.</em></li>
      </ul>
      <h4>Méthode</h4>
      <p>Pour construire une phrase : repérer le verbe conjugué, le placer en 2<sup>e</sup> position, mettre l'infinitif ou la particule à la fin, et vérifier l'inversion si la phrase ne commence pas par le sujet.</p>
      <h4>Exemple</h4>
      <p><em>Nach der Schule gehe ich nach Hause, weil ich müde bin.</em> (Après l'école, je rentre à la maison parce que je suis fatigué.)</p>
    `},
    {id: "prepositions", title: "Les prépositions : situer dans l'espace et le temps", content: `
      <h4>Où ? ou Où vas-tu ?</h4>
      <ul>
        <li><strong>Wo?</strong> (où, sans déplacement) : <em>Wo bist du? Ich bin in der Schule / im Park / zu Hause.</em></li>
        <li><strong>Wohin?</strong> (où, avec déplacement) : <em>Wohin gehst du? Ich gehe in die Schule / ins Kino / nach Hause.</em></li>
        <li><strong>Woher?</strong> (d'où) : <em>Ich komme aus Frankreich.</em></li>
      </ul>
      <p>Retenir : <em>im</em> = in dem (masculin, neutre : localisation) ; <em>ins</em> = in das (neutre : direction). <em>Ich bin im Kino. Ich gehe ins Kino.</em> Ces formes sont apprises comme des expressions en 5e.</p>
      <h4>Aller quelque part</h4>
      <ul>
        <li><strong>nach</strong> + ville ou pays sans article : <em>Ich fahre nach Berlin, nach Deutschland.</em> Et <em>nach Hause</em> (à la maison, direction).</li>
        <li><strong>zu</strong> + personne ou lieu : <em>Ich gehe zu Oma, zum Bahnhof, zur Schule.</em></li>
        <li><strong>in</strong> + lieu fermé : <em>in die Stadt, ins Schwimmbad.</em></li>
        <li><em>zu Hause</em> = à la maison (sans déplacement).</li>
      </ul>
      <h4>Les prépositions + accusatif</h4>
      <p>Elles sont <strong>toujours</strong> suivies de l'accusatif : <strong>für</strong> (pour), <strong>durch</strong> (à travers), <strong>gegen</strong> (contre), <strong>ohne</strong> (sans), <strong>um</strong> (autour de, à + heure). Moyen mnémotechnique : FUDGO (für, um, durch, gegen, ohne).</p>
      <ul>
        <li><em>Das Geschenk ist für meinen Vater.</em></li>
        <li><em>Wir spielen gegen den FC Bayern.</em></li>
      </ul>
      <h4>Les moyens de transport</h4>
      <p><em>mit dem Bus, mit dem Rad, mit dem Zug, mit der U-Bahn</em> (avec + datif, appris tel quel) ; mais <em>zu Fuß</em> (à pied).</p>
      <h4>Situer dans le temps</h4>
      <table>
        <tr><th>Préposition</th><th>Emploi</th><th>Exemple</th></tr>
        <tr><td><strong>um</strong></td><td>heure</td><td><em>um 8 Uhr</em></td></tr>
        <tr><td><strong>am</strong></td><td>jour, partie de journée</td><td><em>am Montag, am Morgen, am Wochenende</em></td></tr>
        <tr><td><strong>im</strong></td><td>mois, saison</td><td><em>im Mai, im Winter</em></td></tr>
        <tr><td><strong>in der</strong></td><td>pause, semaine</td><td><em>in der Pause</em></td></tr>
      </table>
      <p>Attention : <em>in der Nacht</em> (la nuit) et pas d'article pour l'année : <em>2027</em> ou <em>im Jahr 2027</em>.</p>
      <h4>Les adverbes de lieu</h4>
      <p><em>hier</em> (ici), <em>da / dort</em> (là), <em>links</em> (à gauche), <em>rechts</em> (à droite), <em>geradeaus</em> (tout droit), <em>oben</em> (en haut), <em>unten</em> (en bas). <em>Wo ist der Bahnhof? Gehen Sie geradeaus und dann links.</em></p>
      <h4>Pièges</h4>
      <ul>
        <li><em>nach Hause</em> (j'y vais) et <em>zu Hause</em> (j'y suis) ne s'échangent pas.</li>
        <li>On dit <em>in die Schweiz</em> et <em>in die Türkei</em> : ces pays ont un article.</li>
      </ul>
      <h4>Exemple de production</h4>
      <p><em>Am Mittwoch fahre ich mit dem Rad ins Schwimmbad. Danach gehe ich zu meiner Freundin.</em> (Mercredi je vais à la piscine à vélo. Ensuite je vais chez mon amie.)</p>
    `},
    {id: "preterit", title: "Raconter au passé : le prétérit de sein et haben", content: `
      <h4>Pourquoi le prétérit ?</h4>
      <p>Pour parler d'un moment passé, l'allemand utilise souvent le <strong>prétérit</strong> pour les verbes <strong>sein</strong> (être) et <strong>haben</strong> (avoir). Il correspond en français à l'imparfait ou au passé composé : <em>Ich war krank.</em> (J'étais malade / J'ai été malade.)</p>
      <h4>La conjugaison</h4>
      <table>
        <tr><th>Pronom</th><th>sein → war</th><th>haben → hatte</th></tr>
        <tr><td>ich</td><td>war</td><td>hatte</td></tr>
        <tr><td>du</td><td>warst</td><td>hattest</td></tr>
        <tr><td>er / sie / es</td><td>war</td><td>hatte</td></tr>
        <tr><td>wir</td><td>waren</td><td>hatten</td></tr>
        <tr><td>ihr</td><td>wart</td><td>hattet</td></tr>
        <tr><td>sie / Sie</td><td>waren</td><td>hatten</td></tr>
      </table>
      <p>Comme pour les verbes de modalité, <em>ich</em> et <em>er/sie/es</em> ont la <strong>même forme</strong>, sans terminaison.</p>
      <h4>Exemples</h4>
      <ul>
        <li><em>Gestern war ich im Kino.</em> (Hier, j'étais au cinéma.) Le verbe reste en 2<sup>e</sup> position, donc inversion.</li>
        <li><em>Letztes Jahr hatte ich einen Hund.</em> (L'année dernière, j'avais un chien.) Le COD masculin est à l'accusatif.</li>
        <li><em>Wo warst du am Wochenende?</em> (Où étais-tu le week-end dernier ?)</li>
        <li><em>Die Ferien waren super!</em> (Les vacances étaient super !)</li>
        <li><em>Wir hatten keine Zeit.</em> (Nous n'avions pas le temps.)</li>
        <li><em>Es war einmal...</em> (Il était une fois...) : formule des contes.</li>
      </ul>
      <h4>Les marqueurs du passé</h4>
      <p><em>gestern</em> (hier), <em>vorgestern</em> (avant-hier), <em>letzte Woche</em> (la semaine dernière), <em>letztes Jahr</em> (l'année dernière), <em>letzten Sommer</em> (l'été dernier), <em>früher</em> (autrefois), <em>vor zwei Jahren</em> (il y a deux ans), <em>als Kind</em> (quand j'étais enfant).</p>
      <h4>Raconter ses vacances</h4>
      <p><em>Letzten Sommer war ich in Österreich. Das Wetter war schön und das Hotel war toll. Ich hatte viel Spaß!</em> (L'été dernier, j'étais en Autriche. Il faisait beau et l'hôtel était génial. Je me suis bien amusé !)</p>
      <h4>Pour aller plus loin</h4>
      <p>Pour les autres verbes, on utilise surtout le <strong>parfait</strong> à l'oral (<em>Ich habe Fußball gespielt.</em>), étudié plus en détail ensuite. En 5e, il peut être rencontré dans quelques expressions.</p>
      <h4>Pièges</h4>
      <ul>
        <li><em>war</em> (était) et <em>wahr</em> (vrai) se prononcent pareil.</li>
        <li>Ne pas ajouter de -t à <em>er war</em>, ni confondre <em>hatte</em> (prétérit) et <em>hat</em> (présent).</li>
      </ul>
      <h4>Exercice type</h4>
      <p>Mettre au prétérit : <em>Ich bin müde.</em> → <em>Ich war müde.</em> ; <em>Wir haben Hunger.</em> → <em>Wir hatten Hunger.</em> ; <em>Bist du in Berlin?</em> → <em>Warst du in Berlin?</em> Ajouter un marqueur comme <em>gestern</em> en tête oblige à inverser : <em>Gestern hatten wir Hunger.</em></p>
    `},
    {id: "heure-quotidien", title: "L'heure, la journée et les rythmes de vie", content: `
      <h4>Demander l'heure</h4>
      <p><em>Wie spät ist es?</em> ou <em>Wie viel Uhr ist es?</em> (Quelle heure est-il ?) Pour un horaire : <em>Um wie viel Uhr?</em> (À quelle heure ?)</p>
      <h4>L'heure officielle</h4>
      <p>On dit l'heure puis <em>Uhr</em>, puis les minutes : <em>Es ist 14 Uhr 30</em> (vierzehn Uhr dreißig).</p>
      <h4>L'heure courante</h4>
      <ul>
        <li><em>Es ist acht Uhr.</em> (8 h)</li>
        <li><em>Viertel nach acht</em> (8 h 15) ; <em>Viertel vor neun</em> (8 h 45).</li>
        <li><em>zehn nach acht</em> (8 h 10) ; <em>zwanzig vor neun</em> (8 h 40).</li>
        <li><strong>Piège</strong> : <em>halb neun</em> = <strong>8 h 30</strong> (la moitié vers neuf heures), et non 9 h 30 !</li>
      </ul>
      <h4>Les moments de la journée</h4>
      <p><em>der Morgen</em> (le matin), <em>der Vormittag</em> (la matinée), <em>der Mittag</em> (midi), <em>der Nachmittag</em> (l'après-midi), <em>der Abend</em> (le soir), <em>die Nacht</em> (la nuit). Pour l'habitude : <em>morgens, mittags, nachmittags, abends</em> (le matin, chaque matin...).</p>
      <h4>Ma journée</h4>
      <ul>
        <li><em>Ich wache um halb sieben auf.</em> (Je me réveille à 6 h 30.)</li>
        <li><em>Ich stehe auf, ich dusche, ich frühstücke.</em> (Je me lève, je me douche, je prends le petit-déjeuner.)</li>
        <li><em>Ich fahre mit dem Bus zur Schule.</em></li>
        <li><em>Ich esse in der Kantine zu Mittag.</em></li>
        <li><em>Abends mache ich meine Hausaufgaben und ich sehe fern.</em></li>
        <li><em>Um 21 Uhr gehe ich ins Bett.</em></li>
      </ul>
      <h4>Les repas en Allemagne</h4>
      <p><em>das Frühstück</em> (petit-déjeuner, souvent copieux avec pain, charcuterie, fromage), <em>das Mittagessen</em> (repas chaud de midi), <em>das Abendessen</em> ou <em>das Abendbrot</em> (souvent froid : pain, fromage). <em>Guten Appetit!</em></p>
      <h4>Les jours, les mois et les saisons</h4>
      <ul>
        <li><em>Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag</em> (tous masculins : <em>am Montag</em>).</li>
        <li>Saisons : <em>der Frühling</em> (printemps), <em>der Sommer</em>, <em>der Herbst</em> (automne), <em>der Winter</em> ; <em>im Winter</em>.</li>
        <li>Météo : <em>Es regnet</em> (il pleut), <em>es schneit</em> (il neige), <em>die Sonne scheint</em>, <em>es ist kalt / warm</em>.</li>
      </ul>
      <h4>Fréquence</h4>
      <p><em>immer</em> (toujours), <em>oft</em> (souvent), <em>manchmal</em> (parfois), <em>selten</em> (rarement), <em>nie</em> (jamais), <em>jeden Tag</em> (chaque jour, accusatif).</p>
      <h4>Exercice type</h4>
      <p>Écrire l'heure en lettres : 7 h 15 = <em>Viertel nach sieben</em> ; 9 h 30 = <em>halb zehn</em> ; 18 h 45 = <em>Viertel vor sieben</em> (heure courante) ou <em>achtzehn Uhr fünfundvierzig</em> (heure officielle). Puis décrire sa journée avec au moins cinq verbes, dont un verbe à particule (<em>aufstehen, fernsehen</em>).</p>
    `},
    {id: "ecole-loisirs", title: "L'école et les loisirs", content: `
      <h4>Les matières</h4>
      <p><em>Deutsch, Englisch, Französisch, Mathe, Geschichte</em> (histoire), <em>Erdkunde</em> (géographie), <em>Bio, Physik, Chemie, Kunst</em> (arts plastiques), <em>Musik, Sport, Technik</em>. Les noms sont <strong>toujours avec une majuscule</strong> en allemand.</p>
      <h4>Parler de son emploi du temps</h4>
      <ul>
        <li><em>Was hast du am Montag? Am Montag habe ich Mathe und Deutsch.</em></li>
        <li><em>Mein Lieblingsfach ist Sport.</em> (Ma matière préférée est le sport.)</li>
        <li><em>Ich finde Bio interessant / langweilig / schwer / leicht.</em> (intéressant, ennuyeux, difficile, facile)</li>
        <li><em>der Stundenplan</em> (emploi du temps), <em>die Pause</em> (récréation), <em>die Note</em> (note), <em>die Hausaufgaben</em> (devoirs).</li>
      </ul>
      <h4>L'école en Allemagne</h4>
      <ul>
        <li>Les cours commencent tôt (vers 7 h 45 ou 8 h) et se terminent souvent vers 13 h ou 14 h, même si de plus en plus d'écoles ont des journées complètes (Ganztagsschule).</li>
        <li>Les notes vont de <strong>1</strong> (sehr gut, la meilleure) à <strong>6</strong> (ungenügend).</li>
        <li>Pour le premier jour d'école, les enfants reçoivent une <strong>Schultüte</strong>, un grand cornet rempli de bonbons et de fournitures.</li>
        <li>Après l'école primaire (Grundschule, 4 ans), les élèves vont au Gymnasium, à la Realschule ou à la Gesamtschule.</li>
      </ul>
      <h4>Les fournitures</h4>
      <p><em>der Kuli</em> (stylo), <em>der Bleistift</em> (crayon), <em>das Heft</em> (cahier), <em>das Buch</em>, <em>der Radiergummi</em> (gomme), <em>das Lineal</em> (règle), <em>die Schere</em> (ciseaux). <em>Ich brauche einen Kuli.</em> (accusatif)</p>
      <h4>Les loisirs</h4>
      <ul>
        <li><em>Was machst du in deiner Freizeit?</em> (Que fais-tu pendant ton temps libre ?)</li>
        <li><em>Ich spiele Fußball / Basketball / Gitarre / Klavier</em> (piano).</li>
        <li><em>Ich schwimme, ich lese, ich tanze, ich fahre Rad, ich reite</em> (je fais du cheval), <em>ich gehe ins Kino, ich treffe Freunde</em>.</li>
        <li>On est souvent membre d'un club : <em>der Verein</em>. <em>Ich bin im Fußballverein.</em></li>
      </ul>
      <h4>Gern, lieber, am liebsten</h4>
      <ul>
        <li><em>Ich spiele gern Tennis.</em> (J'aime jouer au tennis.)</li>
        <li><em>Ich spiele lieber Fußball.</em> (Je préfère jouer au foot.)</li>
        <li><em>Am liebsten schwimme ich.</em> (Ce que je préfère, c'est nager.)</li>
        <li><em>Ich spiele nicht gern Volleyball.</em> (Je n'aime pas jouer au volley.)</li>
      </ul>
      <h4>Donner son avis et justifier</h4>
      <p><em>Ich finde das toll / super / blöd</em> (nul). <em>Ich mag Musik, weil sie entspannend ist.</em> (verbe à la fin après <em>weil</em>). Proposer : <em>Kommst du mit? Hast du Lust?</em> (Tu as envie ?) Réponse : <em>Ja, gern! / Nein, leider nicht.</em></p>
    `},
    {id: "portrait", title: "Portrait : physique, caractère, famille et amis", content: `
      <h4>Décrire le physique</h4>
      <ul>
        <li><em>Er ist groß / klein / schlank</em> (mince) / <em>sportlich</em>.</li>
        <li><em>Sie hat lange, blonde Haare.</em> (cheveux longs et blonds ; <em>die Haare</em> est pluriel) ; <em>kurze, braune, schwarze, rote, lockige</em> (bouclés) <em>Haare</em>.</li>
        <li><em>Er hat blaue / grüne / braune Augen.</em> (yeux)</li>
        <li><em>Sie trägt eine Brille.</em> (Elle porte des lunettes.) <em>Er hat einen Bart.</em> (barbe : accusatif masculin)</li>
      </ul>
      <h4>Le caractère et les émotions</h4>
      <p><em>nett</em> (gentil, sympa), <em>lustig</em> (drôle), <em>freundlich</em> (aimable), <em>schüchtern</em> (timide), <em>frech</em> (insolent), <em>faul</em> (paresseux), <em>fleißig</em> (travailleur), <em>hilfsbereit</em> (serviable), <em>neugierig</em> (curieux), <em>mutig</em> (courageux). Émotions : <em>Ich bin froh / traurig / wütend / müde.</em> (content, triste, furieux, fatigué) ; <em>Ich habe Angst.</em> (J'ai peur.)</p>
      <p>L'adjectif après <em>sein</em> est invariable : <em>Meine Schwester ist nett.</em> Devant le nom, il prend une terminaison, utilisée en 5e par imitation : <em>ein netter Junge</em>.</p>
      <h4>La famille</h4>
      <p><em>der Vater, die Mutter, die Eltern</em> (parents), <em>der Bruder, die Schwester, die Geschwister</em> (frères et sœurs), <em>der Opa, die Oma, die Großeltern</em>, <em>der Onkel, die Tante, der Cousin, die Cousine</em>, <em>der Stiefvater</em> (beau-père), <em>der Halbbruder</em> (demi-frère), <em>das Einzelkind</em> (enfant unique).</p>
      <h4>Les possessifs</h4>
      <table>
        <tr><th>Pronom</th><th>Possessif</th><th>Exemple</th></tr>
        <tr><td>ich</td><td>mein</td><td><em>mein Vater, meine Mutter</em></td></tr>
        <tr><td>du</td><td>dein</td><td><em>dein Bruder</em></td></tr>
        <tr><td>er / es</td><td>sein</td><td><em>sein Hund</em> (son chien, à lui)</td></tr>
        <tr><td>sie</td><td>ihr</td><td><em>ihr Hund</em> (son chien, à elle)</td></tr>
        <tr><td>wir</td><td>unser</td><td><em>unsere Schule</em></td></tr>
        <tr><td>ihr</td><td>euer</td><td><em>eure Klasse</em></td></tr>
        <tr><td>sie (pluriel)</td><td>ihr</td><td><em>ihre Eltern</em></td></tr>
      </table>
      <p>Les possessifs se déclinent comme <em>ein</em> : <em>Ich besuche meinen Opa.</em> (accusatif masculin). Le génitif saxon : <em>Annas Bruder</em> (le frère d'Anna), sans apostrophe.</p>
      <h4>Les données chiffrées</h4>
      <ul>
        <li><em>Wie alt bist du? Ich bin zwölf (Jahre alt).</em></li>
        <li><em>Wann hast du Geburtstag? Am 3. (dritten) Mai.</em></li>
        <li><em>Wie groß bist du? Ich bin 1,55 m groß.</em> (ein Meter fünfundfünfzig : les dizaines après les unités)</li>
      </ul>
      <h4>Exemple de portrait</h4>
      <p><em>Das ist mein Freund Paul. Er ist zwölf Jahre alt und wohnt in Hamburg. Er ist groß und hat kurze, braune Haare. Er ist lustig und sehr sportlich. Am liebsten spielt er Handball.</em></p>
      <h4>Piège</h4>
      <p><em>sein</em> (son, à lui) ou <em>ihr</em> (son, à elle) : en allemand, le possessif dépend du <strong>possesseur</strong> (contrairement au français) : <em>Lena und ihr Bruder</em>, <em>Max und seine Schwester</em>.</p>
    `},
    {id: "allemagne", title: "16 nuances d'Allemagne : Länder, villes et traditions", content: `
      <h4>Un État fédéral</h4>
      <p>L'<strong>Allemagne</strong> (<em>Deutschland</em>, la République fédérale d'Allemagne) compte environ <strong>83 millions d'habitants</strong>. C'est un <strong>État fédéral</strong> composé de <strong>16 Länder</strong> (États régionaux), chacun avec son gouvernement, sa capitale et ses traditions. La capitale fédérale est <strong>Berlin</strong>. Le drapeau est <strong>noir, rouge, or</strong>. La monnaie est l'euro.</p>
      <h4>Quelques Länder et leurs capitales</h4>
      <table>
        <tr><th>Land</th><th>Capitale</th><th>À retenir</th></tr>
        <tr><td>Bayern (Bavière)</td><td>München (Munich)</td><td>le plus grand, Alpes, château de Neuschwanstein, Oktoberfest</td></tr>
        <tr><td>Baden-Württemberg</td><td>Stuttgart</td><td>automobile, Forêt-Noire</td></tr>
        <tr><td>Nordrhein-Westfalen</td><td>Düsseldorf</td><td>le plus peuplé, Cologne et sa cathédrale</td></tr>
        <tr><td>Hessen</td><td>Wiesbaden</td><td>Francfort, la Banque centrale européenne</td></tr>
        <tr><td>Niedersachsen</td><td>Hannover</td><td>mer du Nord</td></tr>
        <tr><td>Sachsen</td><td>Dresden</td><td>architecture baroque</td></tr>
        <tr><td>Schleswig-Holstein</td><td>Kiel</td><td>entre mer du Nord et mer Baltique</td></tr>
      </table>
      <p>Trois Länder sont des <strong>villes-États</strong> : <strong>Berlin</strong>, <strong>Hamburg</strong> (grand port sur l'Elbe) et <strong>Bremen</strong> (Brême, les « Musiciens de Brême » des frères Grimm). Les autres : Brandenburg (Potsdam), Mecklenburg-Vorpommern (Schwerin), Rheinland-Pfalz (Mainz), Saarland (Saarbrücken), Sachsen-Anhalt (Magdeburg), Thüringen (Erfurt).</p>
      <h4>Paysages</h4>
      <p>Au nord, des plaines et les côtes de la <strong>mer du Nord</strong> (Nordsee) et de la <strong>mer Baltique</strong> (Ostsee) ; au sud, les <strong>Alpes</strong> avec la <strong>Zugspitze</strong> (2 962 m), plus haut sommet. Grands fleuves : le <strong>Rhin</strong> (Rhein), l'<strong>Elbe</strong>, le <strong>Danube</strong> (Donau).</p>
      <h4>Repères d'histoire</h4>
      <p>De 1949 à 1990, l'Allemagne était divisée en deux États (RFA à l'ouest, RDA à l'est). Le <strong>mur de Berlin</strong>, construit en 1961, est tombé le <strong>9 novembre 1989</strong>. La <strong>réunification</strong> a eu lieu le <strong>3 octobre 1990</strong> : c'est la fête nationale (<em>Tag der Deutschen Einheit</em>). La porte de Brandebourg (<em>das Brandenburger Tor</em>) en est le symbole.</p>
      <h4>Traditions</h4>
      <ul>
        <li><strong>Weihnachten</strong> (Noël) : calendrier de l'Avent, <em>Weihnachtsmarkt</em> (marché de Noël), le 6 décembre <em>Nikolaustag</em>, les cadeaux le 24 au soir.</li>
        <li><strong>Karneval / Fasching</strong> en février, surtout à Cologne et Mayence.</li>
        <li><strong>Ostern</strong> (Pâques), avec le lapin de Pâques (<em>der Osterhase</em>).</li>
        <li>Spécialités : <em>Brezel</em>, <em>Currywurst</em> (Berlin), <em>Schwarzwälder Kirschtorte</em>, <em>Lebkuchen</em>.</li>
      </ul>
      <h4>Les autres pays germanophones</h4>
      <p>L'allemand est aussi parlé en <strong>Autriche</strong> (Wien / Vienne), en <strong>Suisse</strong> (avec le français, l'italien et le romanche ; capitale fédérale Berne), au <strong>Liechtenstein</strong>, au <strong>Luxembourg</strong> et dans une partie de la <strong>Belgique</strong>. Environ 100 millions de personnes l'ont pour langue maternelle : c'est la langue la plus parlée de l'Union européenne.</p>
    `}
  ],
  periods: [
    {"id":"p1","label":"Chapitre 1 : Wieder da!","dates":"Sep–Oct","themeIds":["present","portrait"]},
    {"id":"p2","label":"Chapitre 2 : Mein Alltag","dates":"Oct–Nov","themeIds":["heure-quotidien","accusatif"]},
    {"id":"p3","label":"Chapitre 3 : Schule und Freizeit","dates":"Déc–Jan","themeIds":["ecole-loisirs","place-verbe"]},
    {"id":"p4","label":"Chapitre 4 : Was darf man?","dates":"Fév–Mars","themeIds":["modaux"]},
    {"id":"p5","label":"Chapitre 5 : Unterwegs","dates":"Mars–Avr","themeIds":["prepositions","preterit"]},
    {"id":"p6","label":"Chapitre 6 : 16 nuances d'Allemagne","dates":"Mai–Juin","themeIds":["allemagne"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["present","accusatif","modaux","place-verbe","prepositions","preterit","heure-quotidien","ecole-loisirs","portrait","allemagne"]}
  ]
};
