// Français CM2
COURS["francais"] = {
  label: "Français CM2",
  shortLabel: "Français",
  icon: "✍️",
  level: "CM2",
  color: "francais",
  cardClass: "francais",
  themeClass: "francais-theme",
  badgeClass: "badge-cm2-f",
  desc: "Grammaire · Conjugaison · Orthographe · Vocabulaire",
  themes: [
    {id: "grammaire", title: "Grammaire", content: `
      <h4>Les classes de mots</h4>
      <table><tr><th>Classe</th><th>Rôle</th><th>Exemples</th></tr>
        <tr><td>Nom</td><td>désigne un être, une chose</td><td>chien, liberté, Paris</td></tr>
        <tr><td>Déterminant</td><td>précède le nom</td><td>le, un, mon, ce, trois, tout</td></tr>
        <tr><td>Adjectif qualificatif</td><td>qualifie le nom</td><td>grand, rouge, rapide</td></tr>
        <tr><td>Verbe</td><td>exprime une action ou un état</td><td>courir, être, aimer</td></tr>
        <tr><td>Pronom</td><td>remplace un nom</td><td>il, elle, nous, qui, celui, en, y</td></tr>
        <tr><td>Adverbe</td><td>modifie verbe, adj. ou adverbe</td><td>vite, très, jamais, ici, hier</td></tr>
        <tr><td>Préposition</td><td>relie des mots</td><td>de, à, dans, avec, pour, sans</td></tr>
        <tr><td>Conjonction de coordination</td><td>relie mots ou propositions</td><td>mais, ou, et, donc, or, ni, car</td></tr>
        <tr><td>Conjonction de subordination</td><td>introduit une proposition subordonnée</td><td>que, parce que, quand, si, lorsque</td></tr>
      </table>
      <h4>La phrase — analyse complète</h4>
      <ul>
        <li>Le <strong>sujet</strong> (GN ou pronom) fait l'action → commande l'accord du verbe. Peut être inversé (dans les questions).</li>
        <li>Le <strong>verbe</strong> est le noyau de la phrase. Il peut être à la voix active ou passive.</li>
        <li><strong>COD</strong> : répond à « Verbe quoi / qui ? » sans préposition. Se déplace difficilement. Peut être pronominalisé (le, la, les).</li>
        <li><strong>COI</strong> : répond à « Verbe à quoi / de quoi ? » avec préposition (à, de…). Se pronominalisé en lui, leur, y, en.</li>
        <li><strong>Attribut du sujet</strong> : relié au sujet par un verbe d'état (être, paraître, sembler, devenir…). <em>Il est médecin.</em></li>
        <li><strong>CC</strong> : lieu (où ?), temps (quand ?), manière (comment ?), cause (pourquoi ?), but (pour quoi faire ?).</li>
      </ul>
      <div class="exemple">Le chat (sujet) mange (verbe) une souris (COD) rapidement (CC manière) dans la cuisine (CC lieu).<br>La porte (sujet) <em>a été ouverte</em> (voix passive) par le vent (complément d'agent).</div>
      <h4>Propositions principale et subordonnée</h4>
      <ul>
        <li>Une phrase complexe contient plusieurs verbes conjugués → plusieurs <strong>propositions</strong>.</li>
        <li>La <strong>proposition principale</strong> est indépendante (elle a du sens seule).</li>
        <li>La <strong>proposition subordonnée</strong> dépend de la principale (introduite par une conjonction de subordination).</li>
      </ul>
      <div class="exemple">« Je pense <em>[principale]</em> que tu as raison <em>[subordonnée conjonctive]</em>. »<br>« L'enfant qui joue <em>[subordonnée relative]</em> est mon frère <em>[principale]</em>. »</div>
      <h4>Types et formes de phrases</h4>
      <ul>
        <li><strong>Types</strong> : déclarative · interrogative · impérative · exclamative.</li>
        <li><strong>Formes</strong> : affirmative ↔ négative (ne…pas, ne…jamais, ne…rien, ne…plus) ; active ↔ passive.</li>
        <li><strong>Discours direct</strong> (guillemets + deux-points) ↔ <strong>discours indirect</strong> (que + subordonnée).</li>
      </ul>
      <div class="exemple">Direct : Il dit : « Je viendrai demain. » → Indirect : Il dit qu'il viendrait le lendemain.</div>
      <div class="regle">🔑 Pour analyser une phrase complexe : 1) Compter les verbes conjugués = nombre de propositions. 2) Identifier la principale. 3) Identifier la/les subordonnées et leur type (relative, conjonctive). 4) Analyser chaque proposition.</div>`},
    {id: "conjugaison", title: "Conjugaison", content: `
      <h4>Les temps principaux à maîtriser en CM2</h4>
      <table><tr><th>Temps</th><th>Usage</th><th>aller</th><th>finir</th><th>prendre</th></tr>
        <tr><td><strong>Présent</strong></td><td>maintenant, habitude, vérité</td><td>je vais</td><td>je finis</td><td>je prends</td></tr>
        <tr><td><strong>Imparfait</strong></td><td>description passée, durée</td><td>j'allais</td><td>je finissais</td><td>je prenais</td></tr>
        <tr><td><strong>Passé simple</strong></td><td>action ponctuelle passée (récit écrit)</td><td>j'allai</td><td>je finis</td><td>je pris</td></tr>
        <tr><td><strong>Futur simple</strong></td><td>action à venir</td><td>j'irai</td><td>je finirai</td><td>je prendrai</td></tr>
        <tr><td><strong>Passé composé</strong></td><td>action passée terminée (oral/écrit)</td><td>je suis allé(e)</td><td>j'ai fini</td><td>j'ai pris</td></tr>
        <tr><td><strong>Plus-que-parfait</strong></td><td>avant une autre action passée</td><td>j'étais allé(e)</td><td>j'avais fini</td><td>j'avais pris</td></tr>
        <tr><td><strong>Conditionnel présent</strong></td><td>hypothèse, politesse, souhait</td><td>j'irais</td><td>je finirais</td><td>je prendrais</td></tr>
      </table>
      <h4>Verbes irréguliers — à connaître par cœur</h4>
      <table><tr><th>Infinitif</th><th>Présent (je/tu/il/nous/vous/ils)</th><th>Futur (je)</th><th>Passé simple (il)</th></tr>
        <tr><td><strong>être</strong></td><td>suis/es/est/sommes/êtes/sont</td><td>serai</td><td>fut</td></tr>
        <tr><td><strong>avoir</strong></td><td>ai/as/a/avons/avez/ont</td><td>aurai</td><td>eut</td></tr>
        <tr><td><strong>aller</strong></td><td>vais/vas/va/allons/allez/vont</td><td>irai</td><td>alla</td></tr>
        <tr><td><strong>faire</strong></td><td>fais/fais/fait/faisons/faites/font</td><td>ferai</td><td>fit</td></tr>
        <tr><td><strong>venir</strong></td><td>viens/viens/vient/venons/venez/viennent</td><td>viendrai</td><td>vint</td></tr>
        <tr><td><strong>pouvoir</strong></td><td>peux/peux/peut/pouvons/pouvez/peuvent</td><td>pourrai</td><td>put</td></tr>
        <tr><td><strong>vouloir</strong></td><td>veux/veux/veut/voulons/voulez/veulent</td><td>voudrai</td><td>voulut</td></tr>
        <tr><td><strong>voir</strong></td><td>vois/vois/voit/voyons/voyez/voient</td><td>verrai</td><td>vit</td></tr>
      </table>
      <h4>Le passé simple — terminaisons</h4>
      <ul>
        <li><strong>1er groupe (-er)</strong> : -ai, -as, -a, -âmes, -âtes, -èrent. Ex : il chanta, ils chantèrent.</li>
        <li><strong>2e groupe (-ir)</strong> : -is, -is, -it, -îmes, -îtes, -irent. Ex : il finit, ils finirent.</li>
        <li><strong>Irréguliers</strong> : il fut, il eut, il vint, il prit, il dit, il fit, il put, il voulut.</li>
      </ul>
      <h4>Le conditionnel — formation et usages</h4>
      <p>Conditionnel = futur simple sur le même radical + terminaisons de l'imparfait (-ais, -ais, -ait, -ions, -iez, -aient).</p>
      <div class="exemple"><strong>Hypothèse</strong> : Si j'avais de l'argent, <em>j'achèterais</em> ce livre.<br><strong>Politesse</strong> : <em>Pourriez</em>-vous m'aider ?<br><strong>Futur du passé</strong> : Il savait qu'il <em>réussirait</em>.</div>
      <h4>Les groupes de verbes</h4>
      <ul>
        <li><strong>1er groupe</strong> (90 % des verbes) : infinitif en -er (sauf aller). Très réguliers.</li>
        <li><strong>2e groupe</strong> : infinitif en -ir, participe présent en -<em>issant</em>. Ex : finir (finissant), grandir, choisir.</li>
        <li><strong>3e groupe</strong> : tous les autres — irréguliers. Infinitifs en -re, -oir, et certains -ir (partir, venir…).</li>
      </ul>
      <div class="regle">🔑 Accord sujet-verbe : le verbe s'accorde toujours avec son sujet, même si un groupe de mots s'interpose. « Les livres de la bibliothèque sont rangés. » → sont s'accorde avec livres. Le plus-que-parfait exprime une action qui s'est passée AVANT une autre action passée.</div>`},
    {id: "orthographe", title: "Orthographe", content: `
      <h4>Accord dans le groupe nominal</h4>
      <p>Le nom donne son genre et son nombre au déterminant et à l'adjectif. Attention aux adjectifs épithètes éloignés du nom !</p>
      <div class="exemple">une belle maison rouge → des belles maisons rouges · un vieux château médiéval → de vieux châteaux médiévaux</div>
      <h4>Accord du participe passé</h4>
      <ul>
        <li>Avec <strong>être</strong> : s'accorde en genre et en nombre avec le sujet. <em>Elle est partie. Ils sont partis. Elles sont arrivées.</em></li>
        <li>Avec <strong>avoir</strong> : s'accorde avec le COD uniquement s'il est <em>placé avant le verbe</em>.</li>
      </ul>
      <div class="exemple">J'ai entendu une chanson. (COD après → pas d'accord)<br>La chanson que j'ai entend<strong>ue</strong>. (COD « que » avant → accord féminin singulier)<br>Les films que nous avons regard<strong>és</strong>. (COD « que » avant → accord masculin pluriel)</div>
      <h4>Homophones grammaticaux — tableau complet CM2</h4>
      <table><tr><th>Homophones</th><th>Distinction</th><th>Astuce</th></tr>
        <tr><td><strong>a / à</strong></td><td>a = avoir · à = préposition</td><td>Remplacer par « avait »</td></tr>
        <tr><td><strong>on / ont</strong></td><td>on = pronom · ont = avoir</td><td>Remplacer par « avaient »</td></tr>
        <tr><td><strong>son / sont</strong></td><td>son = déterminant · sont = être</td><td>Remplacer par « étaient »</td></tr>
        <tr><td><strong>ce / se</strong></td><td>ce = déterminant/pronom · se = réfléchi</td><td>se précède toujours un verbe réfléchi</td></tr>
        <tr><td><strong>mes / mais</strong></td><td>mes = déterminant · mais = conjonction</td><td>Remplacer par « cependant »</td></tr>
        <tr><td><strong>leur / leurs</strong></td><td>leur pronom = invariable · leurs déterm. = variable</td><td>Remplacer par « lui » → si possible, c'est pronom</td></tr>
        <tr><td><strong>peut / peu / peut-être</strong></td><td>peut = verbe · peu = adverbe · peut-être = doute</td><td>peut → « pouvait » ; peu → « un peu »</td></tr>
        <tr><td><strong>quand / qu'en / quant à</strong></td><td>quand = temps · qu'en = que + en · quant à = pour ce qui est de</td><td>quand → « lorsque »</td></tr>
        <tr><td><strong>tout / tous / toute / toutes</strong></td><td>variable selon nature et fonction</td><td>adverbe → invariable : elles sont tout étonnées</td></tr>
      </table>
      <h4>Règles d'orthographe lexicale</h4>
      <ul>
        <li>Noms féminins en [é] s'écrivent <strong>-ée</strong> : une journée, une arrivée, une pensée (sauf : une clé, une dictée, une fée).</li>
        <li>Verbes en -<strong>ger</strong> : garder le -e devant a et o → nous mangeons, il nageait.</li>
        <li>Verbes en -<strong>cer</strong> : cédille devant a et o → nous commençons, il avançait.</li>
        <li>Noms en <strong>-tion, -sion</strong> sont féminins : une solution, une révision.</li>
        <li>Mots invariables à connaître : alors, après, aussi, avec, beaucoup, car, cependant, donc, enfin, ensuite, hier, jamais, parce que, peut-être, puis, soudain, toujours, très.</li>
      </ul>
      <h4>Les accords particuliers</h4>
      <ul>
        <li>Plusieurs sujets au singulier → verbe au <strong>pluriel</strong> : <em>Le chat et le chien dorment.</em></li>
        <li>Sujet collectif + complément pluriel → accord selon le sens : <em>Une foule de gens criait / criaient.</em></li>
        <li><strong>Tout</strong> adverbe (= complètement) est invariable : <em>elles sont tout heureuses</em> (sauf devant fém. commen. par consonne : <em>elles sont toutes petites</em>).</li>
      </ul>
      <div class="regle">🔑 Méthode de relecture : 1) Identifier tous les noms et vérifier l'accord des déterminants et adjectifs. 2) Identifier tous les verbes et vérifier l'accord avec le sujet. 3) Vérifier les homophones en utilisant les remplacements. 4) Vérifier les participes passés.</div>`},
    {id: "vocabulaire", title: "Vocabulaire", content: `
      <h4>Formation des mots — préfixes et suffixes</h4>
      <table><tr><th>Préfixe</th><th>Sens</th><th>Exemples</th></tr>
        <tr><td>in- / im- / il- / ir-</td><td>contraire</td><td>inutile, impossible, illégal, irréel</td></tr>
        <tr><td>re- / ré-</td><td>à nouveau, en arrière</td><td>refaire, réécrire, revenir</td></tr>
        <tr><td>anti-</td><td>contre</td><td>antibiotique, antivol, antiracisme</td></tr>
        <tr><td>pré-</td><td>avant</td><td>préhistoire, prévoir, préfixe</td></tr>
        <tr><td>télé-</td><td>à distance</td><td>téléphone, télévision, télescope</td></tr>
        <tr><td>micro-</td><td>petit</td><td>microphone, microscope, microbe</td></tr>
        <tr><td>bi- / tri-</td><td>deux / trois</td><td>bicyclette, tricolore, triangle</td></tr>
      </table>
      <table><tr><th>Suffixe</th><th>Sens / Classe</th><th>Exemples</th></tr>
        <tr><td>-eur / -euse</td><td>personne qui fait</td><td>chanteur, coureur, coiffeuse</td></tr>
        <tr><td>-tion / -sion</td><td>action, résultat (nom fém.)</td><td>construction, révision, décision</td></tr>
        <tr><td>-ment</td><td>adverbe de manière</td><td>rapidement, lentement, vraiment</td></tr>
        <tr><td>-able / -ible</td><td>qui peut être fait</td><td>mangeable, lisible, visible</td></tr>
        <tr><td>-iste</td><td>partisan, professionnel</td><td>pianiste, journaliste, optimiste</td></tr>
        <tr><td>-ique</td><td>adjectif lié à</td><td>électrique, historique, logique</td></tr>
      </table>
      <h4>Relations entre les mots</h4>
      <ul>
        <li><strong>Synonymes</strong> : sens proche. → La précision du synonyme dépend du contexte ! <em>Joyeux, heureux, gai, ravi, enchanté, radieux</em> ne sont pas tous interchangeables.</li>
        <li><strong>Antonymes</strong> : sens contraire. → Grand ↔ petit · rapide ↔ lent · sombre ↔ lumineux · courage ↔ lâcheté.</li>
        <li><strong>Homonymes</strong> : même son, sens différent. → verre/vers/ver/vert · sot/seau/saut/sceau · porc/port/pore.</li>
        <li><strong>Polysémie</strong> : un seul mot avec plusieurs sens. → <em>vol</em> (vol d'avion / vol à main armée / vol de mouettes).</li>
      </ul>
      <h4>Sens propre et sens figuré</h4>
      <p>De nombreuses expressions ont un sens figuré (imagé, non littéral) différent du sens propre.</p>
      <div class="exemple">« Il a la tête dans les nuages » → sens figuré : il est distrait, rêveur.<br>« Casser les pieds » → ennuyer. · « Se faire la belle » → s'évader. · « Il pleut des cordes » → pluie très forte.</div>
      <h4>Le champ lexical</h4>
      <p>Ensemble de mots se rapportant à un même thème.</p>
      <div class="exemple">Champ lexical de la mer : vague, marée, plage, sable, coquillage, phare, voilier, marin, tempête, horizons.</div>
      <h4>Les figures de style</h4>
      <ul>
        <li><strong>Comparaison</strong> : rapproche deux éléments avec « comme », « tel que »… <em>Il court comme le vent.</em></li>
        <li><strong>Métaphore</strong> : comparaison sans outil comparatif. <em>Il est un lion sur le terrain.</em></li>
        <li><strong>Personnification</strong> : attribuer des caractéristiques humaines à une chose. <em>Le soleil sourit.</em></li>
        <li><strong>Hyperbole</strong> : exagération pour accentuer l'effet. <em>Je suis mort de fatigue.</em></li>
      </ul>
      <h4>Registres de langue</h4>
      <table><tr><th>Registre</th><th>Contexte</th><th>Exemple</th></tr>
        <tr><td>Soutenu</td><td>écrit formel, littéraire</td><td>« Je vous serais reconnaissant de… »</td></tr>
        <tr><td>Courant</td><td>usage quotidien normal</td><td>« Est-ce que vous pouvez m'aider ? »</td></tr>
        <tr><td>Familier</td><td>amis, famille, oral décontracté</td><td>« T'as un crayon ? »</td></tr>
      </table>
      <div class="regle">🔑 Enrichir son vocabulaire permet d'écrire et de parler avec précision et nuance. Un mot précis vaut mieux que trois mots vagues. Lire régulièrement est le meilleur moyen d'augmenter son vocabulaire naturellement.</div>`},
    {id: "dictees", title: "Mots des dictées & conjugaison", content: `
      <h4>Mots à orthographier — liste complète de l'année</h4>
      <p>Ces mots sont extraits des <strong>35 semaines de préparation aux dictées</strong>. Ils sont à connaître par cœur.</p>

      <h4 style="font-size:0.9em;color:var(--francais-color);margin-top:0.8em">A</h4>
      <p>afin · ainsi · allée · alors · amnésie · anonyme · apparemment · après · araignée · argent · atmosphère · attaque · attrapeur · auteur · autorisation · avant · avec · année</p>

      <h4 style="font-size:0.9em;color:var(--francais-color)">B</h4>
      <p>baguette · balai · ballon · banque · barreaux · bientôt · bizarre · blessures · briquet · brio · bureau</p>

      <h4 style="font-size:0.9em;color:var(--francais-color)">C</h4>
      <p>cadeau · capacité · capitaine · carte · cendres · certain · chambre · chapeau · chat · chaudron · chaussette · cheminée · château · cicatrice · cinquante · complot · compartiment · concierge · conscience · consigne · corps · couloir · courrier · cousin · coupable · cours · croc · créature</p>

      <h4 style="font-size:0.9em;color:var(--francais-color)">D</h4>
      <p>décision · dedans · dent · désagréable · désespoir · désormais · dessert · deuxième · dîner · directeur · divination · dortoir · douzième · dragon · duel · durée</p>

      <h4 style="font-size:0.9em;color:var(--francais-color)">E</h4>
      <p>éboulement · éclair · échiquier · égocentrique · élève · encapuchonné · énorme · ensorcelé · ensorceler · épée · épreuve · équipe · escalier · espoir · étrange · événement · examen · existence · expert</p>

      <h4 style="font-size:0.9em;color:var(--francais-color)">F</h4>
      <p>famille · fantôme · fenêtres · fête · feu · fièrement · finalement · flot · fondateur · forêt · forme · front · furieux</p>

      <h4 style="font-size:0.9em;color:var(--francais-color)">G – H</h4>
      <p>gardien · géant · gigantesque · gloire · grimoire · héritier · hibou · hippogriffe · histoire</p>

      <h4 style="font-size:0.9em;color:var(--francais-color)">I – J</h4>
      <p>image · incantation · infirmerie · innocent · intime · invisibilité · joie · jour · journal · jumelle</p>

      <h4 style="font-size:0.9em;color:var(--francais-color)">L</h4>
      <p>lampadaire · larmes · légende · lendemain · lettre · librairie · libre · lors · loup-garou · lune</p>

      <h4 style="font-size:0.9em;color:var(--francais-color)">M</h4>
      <p>maison · maître · mains · match · matière · milieu · ministre · miette · miroir · moitié · monstrueux · mort · mystérieux</p>

      <h4 style="font-size:0.9em;color:var(--francais-color)">O</h4>
      <p>obstacle · occupant · oncle · onzième · os · œuf</p>

      <h4 style="font-size:0.9em;color:var(--francais-color)">P</h4>
      <p>papier · parent · parrain · partisan · passage · patron · pauvreté · pendant · peur · phénix · philosophale · piège · pièce · plante · pleine · plutôt · poche · portrait · position · poste · potion · pouvoir · première · presse · presque · prison · protection · punition · pétrifié</p>

      <h4 style="font-size:0.9em;color:var(--francais-color)">Q – R</h4>
      <p>quiconque · quelqu'un · rat · regard · règne · retard · rideau · robe</p>

      <h4 style="font-size:0.9em;color:var(--francais-color)">S</h4>
      <p>sang · sans · secret · seigneur · semaine · serpent · serviteur · seulement · silhouette · sœur · sort · sorcellerie · sorcier · sortilège · souvent · souvenir</p>

      <h4 style="font-size:0.9em;color:var(--francais-color)">T</h4>
      <p>télévision · ténèbres · temps · terrain · terreur · thé · toilettes · train · traître · transformation · transe · trappe · treize · trio · troll · turban</p>

      <h4 style="font-size:0.9em;color:var(--francais-color)">V</h4>
      <p>vacances · vérité · village · visage · visite · voie · voiture · voix · volant</p>

      <h4>Verbes à conjuguer — Au présent de l'indicatif</h4>
      <p>Acquérir · aller · annoncer · apprendre · arriver · acheter · conduire · confisquer · découvrir · devenir · devoir · disposer · disparaître · emmener · enseigner · étreindre · être · expliquer · faire · hésiter · lancer · mener · pardonner · partager · produire · rattraper · recevoir · reconnaître · remarquer · répartir · rechercher · s'enfuir · sélectionner · sembler · tomber · transformer · voler</p>
      <div class="exemple"><strong>Exemples de conjugaison au présent :</strong><br>
      Être : je suis · tu es · il est · nous sommes · vous êtes · ils sont<br>
      Avoir : j'ai · tu as · il a · nous avons · vous avez · ils ont<br>
      Aller : je vais · tu vas · il va · nous allons · vous allez · ils vont<br>
      Faire : je fais · tu fais · il fait · nous faisons · vous faites · ils font<br>
      Recevoir : je reçois · tu reçois · il reçoit · nous recevons · vous recevez · ils reçoivent<br>
      Disparaître : je disparais · tu disparais · il disparaît · nous disparaissons · vous disparaissez · ils disparaissent</div>

      <h4>Verbes à conjuguer — Au futur simple</h4>
      <p>Ajouter · aller · apprendre · chercher · demander · devoir · découvrir · devenir · enfermer · essayer · être · faire · finir · garder · imaginer · oublier · passer · permettre · préparer · prévenir · recevoir · refuser · regarder · remporter · révéler · se rendre · sembler · souhaiter · suffire · trouver · voir</p>
      <div class="exemple"><strong>Rappel — formation du futur :</strong> infinitif + terminaisons -ai, -as, -a, -ons, -ez, -ont<br>
      Être : je serai · tu seras · il sera · nous serons · vous serez · ils seront<br>
      Avoir : j'aurai · tu auras · il aura · nous aurons · vous aurez · ils auront<br>
      Faire : je ferai · Aller : j'irai · Voir : je verrai · Pouvoir : je pourrai · Venir : je viendrai</div>

      <h4>Verbes à conjuguer — À l'imparfait</h4>
      <p>Annoncer · attaquer · casser · chercher · décider · déclarer · dédicacer · découvrir · écrire · entendre · enrouler · essayer · être · faire · finir · fixer · menacer · montrer · parler · penser · prendre · recevoir · répondre · s'écraser · se bloquer · se moquer · se prendre · se tromper · sembler · travailler · trouver · voir · voler</p>
      <div class="exemple"><strong>Rappel — formation de l'imparfait :</strong> radical du présent (nous) + terminaisons -ais, -ais, -ait, -ions, -iez, -aient<br>
      Être : j'étais · tu étais · il était · nous étions · vous étiez · ils étaient<br>
      Avoir : j'avais · tu avais · il avait · nous avions · vous aviez · ils avaient<br>
      Prendre : je prenais · Voir : je voyais · Écrire : j'écrivais · Faire : je faisais</div>

      <h4>Verbes à conjuguer — Au passé composé</h4>
      <p>Appréhender · apprendre · assommer · avoir · cautionner · comprendre · confisquer · convaincre · créer · décider · déchirer · découvrir · devenir · disparaître · emmener · entendre · envoyer · être · expliquer · faire · finir · gagner · insulter · interpeller · montrer · parler · parvenir · passer · pénétrer · perdre · prendre · présenter · profiter · poursuivre · quitter · raisonner · recevoir · récupérer · refuser · remonter · remporter · rencontrer · respecter · réussir · retrouver · se rebeller · se rendre · se retrouver · s'évanouir · s'infiltrer · sortir · suivre · traîner · utiliser · venir</p>
      <div class="exemple"><strong>Rappel — passé composé :</strong> auxiliaire avoir ou être au présent + participe passé<br>
      Avec AVOIR : j'ai pris · tu as fini · il a fait · nous avons reçu · vous avez vu · ils ont compris<br>
      Avec ÊTRE (verbes de mouvement + pronominaux) : je suis allé(e) · elle est venue · ils se sont retrouvés · elles se sont évanouies<br>
      ⚠ Avec être, le participe passé s'accorde avec le sujet.</div>

      <h4>Verbes à conjuguer — Au passé simple</h4>
      <p>Donner · expliquer · faire · lancer · parvenir · plonger · récupérer · rendre · réussir · se rendre · se retourner · séparer · tenter · trouver</p>
      <div class="exemple"><strong>Rappel — terminaisons du passé simple :</strong><br>
      1er groupe (-er) : il donna, ils donnèrent<br>
      2e groupe (-ir) : il finit, ils finirent<br>
      3e groupe irréguliers : il fit (faire) · il prit (prendre) · il vint (venir) · il put (pouvoir) · il fut (être) · il eut (avoir)</div>

      <div class="regle">🔑 Pour les dictées : relire en vérifiant 1) les accords dans le groupe nominal 2) l'accord sujet-verbe 3) les homophones (a/à, son/sont…) 4) les lettres muettes et les doubles consonnes. Pour la conjugaison : identifier le groupe du verbe, puis appliquer les terminaisons du temps demandé.</div>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["grammaire"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["conjugaison"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["orthographe"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["vocabulaire"]},
    {"id":"p5","label":"Période 5 — révision","dates":"Mai–Juin","themeIds":["grammaire","conjugaison","orthographe","vocabulaire","dictees"]}
  ]
};
