// Français CM1
COURS["francais-cm1"] = {
  label: "Français CM1",
  shortLabel: "Français",
  icon: "📝",
  level: "CM1",
  color: "francais",
  cardClass: "francais-cm1",
  themeClass: "francais-theme",
  badgeClass: "badge-cm1",
  desc: "Grammaire · Conjugaison · Orthographe",
  themes: [
    {id: "gram-cm1", title: "Grammaire de base", content: `
      <h4>La phrase</h4>
      <p>Une phrase commence par une <strong>majuscule</strong> et se termine par un <strong>point</strong> (. ? ! …). Elle contient toujours un <strong>verbe conjugué</strong>.</p>
      <ul>
        <li>Phrase <strong>déclarative</strong> : énonce un fait. → point simple. <em>Le soleil se lève à l'est.</em></li>
        <li>Phrase <strong>interrogative</strong> : pose une question. → point d'interrogation. <em>Où vas-tu ?</em></li>
        <li>Phrase <strong>impérative</strong> : donne un ordre. → point ou exclamation. <em>Ferme la porte !</em></li>
        <li>Phrase <strong>exclamative</strong> : exprime un sentiment fort. → point d'exclamation. <em>Comme il fait beau !</em></li>
        <li>Forme <strong>affirmative</strong> ↔ forme <strong>négative</strong> (ne…pas, ne…jamais, ne…rien).</li>
      </ul>
      <h4>Le sujet et le verbe</h4>
      <ul>
        <li>Le <strong>sujet</strong> désigne qui fait ou subit l'action. On le trouve en posant « <em>Qui est-ce qui</em> + verbe ? »</li>
        <li>Le <strong>verbe</strong> exprime l'action ou l'état. Il s'accorde toujours avec le sujet.</li>
        <li>Le sujet peut être un groupe nominal (GN) ou un pronom (je, tu, il, elle, nous, vous, ils, elles).</li>
      </ul>
      <div class="exemple">Les oiseaux chantent → Qui est-ce qui chante ? <strong>Les oiseaux</strong> = sujet (GN pluriel → chantent au pluriel).</div>
      <h4>Les compléments du verbe</h4>
      <ul>
        <li><strong>COD</strong> (complément d'objet direct) : répond à « Verbe + quoi/qui ? » sans préposition. On ne peut pas le supprimer. <em>Je mange une pomme. → quoi ? une pomme.</em></li>
        <li><strong>COI</strong> (complément d'objet indirect) : répond à « Verbe + à quoi / de quoi ? » avec préposition. <em>Je pense à mes vacances.</em></li>
        <li><strong>CC de lieu</strong> : répond à « où ? ». <em>Il habite à Paris.</em></li>
        <li><strong>CC de temps</strong> : répond à « quand ? ». <em>Elle part demain.</em></li>
        <li><strong>CC de manière</strong> : répond à « comment ? ». <em>Il court rapidement.</em></li>
      </ul>
      <h4>La nature des mots (classes grammaticales)</h4>
      <table><tr><th>Classe</th><th>Rôle</th><th>Exemples</th></tr>
        <tr><td><strong>Nom</strong></td><td>personne, animal, chose, idée</td><td>chat, liberté, Paris</td></tr>
        <tr><td><strong>Déterminant</strong></td><td>introduit le nom</td><td>le, un, mon, ce, trois</td></tr>
        <tr><td><strong>Adjectif qualificatif</strong></td><td>précise le nom</td><td>grand, rouge, doux</td></tr>
        <tr><td><strong>Verbe</strong></td><td>action ou état</td><td>courir, être, aimer</td></tr>
        <tr><td><strong>Pronom</strong></td><td>remplace un nom</td><td>il, elle, nous, qui</td></tr>
        <tr><td><strong>Adverbe</strong></td><td>modifie verbe ou adjectif</td><td>vite, très, jamais</td></tr>
        <tr><td><strong>Préposition</strong></td><td>relie des groupes</td><td>de, à, dans, avec</td></tr>
      </table>
      <h4>Le groupe nominal (GN)</h4>
      <p>Le GN minimal = <strong>déterminant + nom</strong>. On peut l'enrichir avec des adjectifs.</p>
      <div class="exemple">le chien → le gros chien noir → le gros chien noir de mon voisin</div>
      <div class="regle">🔑 Pour analyser une phrase : 1) Trouver le verbe conjugué. 2) Chercher le sujet (qui fait l'action ?). 3) Identifier les compléments (quoi ? où ? quand ? comment ?). La fonction d'un mot répond à « à quoi sert-il dans la phrase ? »</div>`},
    {id: "conj-cm1", title: "Conjugaison CM1", content: `
      <h4>Les temps étudiés en CM1</h4>
      <table><tr><th>Temps</th><th>Quand l'utiliser ?</th><th>Indices</th></tr>
        <tr><td><strong>Présent</strong></td><td>maintenant, habitude, vérité générale</td><td>aujourd'hui, maintenant, toujours</td></tr>
        <tr><td><strong>Imparfait</strong></td><td>description passée, action qui durait</td><td>autrefois, avant, quand j'étais petit</td></tr>
        <tr><td><strong>Passé composé</strong></td><td>action passée terminée (oral / écrit courant)</td><td>hier, la semaine dernière, déjà</td></tr>
        <tr><td><strong>Futur simple</strong></td><td>action à venir</td><td>demain, dans 10 ans, bientôt</td></tr>
      </table>
      <h4>Terminaisons du présent</h4>
      <table><tr><th>Pronom</th><th>1er groupe (-er) : chanter</th><th>être</th><th>avoir</th></tr>
        <tr><td>je / j'</td><td>chant<strong>e</strong></td><td>suis</td><td>ai</td></tr>
        <tr><td>tu</td><td>chant<strong>es</strong></td><td>es</td><td>as</td></tr>
        <tr><td>il / elle</td><td>chant<strong>e</strong></td><td>est</td><td>a</td></tr>
        <tr><td>nous</td><td>chant<strong>ons</strong></td><td>sommes</td><td>avons</td></tr>
        <tr><td>vous</td><td>chant<strong>ez</strong></td><td>êtes</td><td>avez</td></tr>
        <tr><td>ils / elles</td><td>chant<strong>ent</strong></td><td>sont</td><td>ont</td></tr>
      </table>
      <h4>Terminaisons de l'imparfait</h4>
      <p>L'imparfait se forme sur le radical de <strong>nous</strong> au présent, + les terminaisons : <em>-ais, -ais, -ait, -ions, -iez, -aient</em>.</p>
      <div class="exemple">chanter → nous chant<u>ons</u> → radical : chant- → je chantais, tu chantais, il chantait, nous chantions, vous chantiez, ils chantaient</div>
      <h4>Terminaisons du futur simple — 1er groupe</h4>
      <p>Futur = infinitif + terminaisons : <em>-ai, -as, -a, -ons, -ez, -ont</em>.</p>
      <div class="exemple">chanter → je chanterai · tu chanteras · il chantera · nous chanterons · vous chanterez · ils chanteront</div>
      <h4>Le passé composé</h4>
      <p>Passé composé = <strong>auxiliaire (être ou avoir) au présent</strong> + <strong>participe passé</strong>.</p>
      <ul>
        <li>La plupart des verbes → auxiliaire <strong>avoir</strong> : j'ai mangé, tu as couru, il a fini.</li>
        <li>Verbes de mouvement et réfléchis → auxiliaire <strong>être</strong> : je suis parti(e), elle est venue, ils sont restés.</li>
        <li>Avec être : le participe passé s'accorde avec le <strong>sujet</strong>. Ex : Elles sont <em>parties</em> (féminin pluriel).</li>
      </ul>
      <div class="exemple">Liste des verbes avec ÊTRE : aller/venir · partir/arriver · entrer/sortir · monter/descendre · naître/mourir · rester · tomber + tous les verbes pronominaux (se laver, se lever…)</div>
      <h4>Les groupes de verbes</h4>
      <ul>
        <li><strong>1er groupe</strong> : infinitif en <em>-er</em> (sauf aller). Très réguliers. Ex : chanter, manger, jouer.</li>
        <li><strong>2e groupe</strong> : infinitif en <em>-ir</em>, participe présent en <em>-issant</em>. Ex : finir (finissant), grandir.</li>
        <li><strong>3e groupe</strong> : tous les autres, irréguliers. Ex : être, avoir, aller, faire, venir, prendre, voir.</li>
      </ul>
      <div class="regle">🔑 Être et avoir sont les verbes les plus utilisés : auxiliaires pour les temps composés, ils sont aussi irréguliers. Les apprendre par cœur à tous les temps est indispensable !</div>`},
    {id: "ortho-cm1", title: "Orthographe CM1", content: `
      <h4>Les accords dans le groupe nominal</h4>
      <p>Le déterminant et l'adjectif s'accordent en <strong>genre</strong> (masculin/féminin) et en <strong>nombre</strong> (singulier/pluriel) avec le nom.</p>
      <div class="exemple">un grand chien blanc → des grands chiens blancs · une petite fille rousse → de petites filles rousses</div>
      <h4>L'accord sujet-verbe</h4>
      <p>Le verbe s'accorde toujours avec son sujet, même si un complément s'interpose.</p>
      <div class="exemple">Les enfants de la classe <strong>partent</strong>. → qui part ? les enfants → pluriel → partent.<br>Mon frère et ma sœur <strong>jouent</strong> ensemble. → deux sujets → pluriel.</div>
      <h4>Formation du féminin des adjectifs</h4>
      <table><tr><th>Règle</th><th>Masculin</th><th>Féminin</th></tr>
        <tr><td>Général : + e</td><td>grand, petit, fort</td><td>grande, petite, forte</td></tr>
        <tr><td>-eux → -euse</td><td>heureux, sérieux</td><td>heureuse, sérieuse</td></tr>
        <tr><td>-er → -ère</td><td>léger, premier</td><td>légère, première</td></tr>
        <tr><td>-eur → -eure</td><td>meilleur, majeur</td><td>meilleure, majeure</td></tr>
        <tr><td>Doublons + e</td><td>bon, gros, bas</td><td>bonne, grosse, basse</td></tr>
        <tr><td>Irréguliers</td><td>beau, vieux, nouveau</td><td>belle, vieille, nouvelle</td></tr>
      </table>
      <h4>Formation du pluriel</h4>
      <ul>
        <li>Règle générale : ajouter <strong>-s</strong>. Ex : chat → chats, maison → maisons.</li>
        <li><em>-eau, -au</em> → <em>-eaux, -aux</em> : gâteau → gâteaux, tuyau → tuyaux.</li>
        <li><em>-al</em> → <em>-aux</em> : cheval → chevaux, journal → journaux (exceptions : bal → bals, carnaval → carnavals, festival → festivals).</li>
        <li>Noms terminés par <em>-s, -x, -z</em> : <strong>invariables</strong>. bois → bois, voix → voix, nez → nez.</li>
      </ul>
      <h4>Homophones grammaticaux — méthode de remplacement</h4>
      <table><tr><th>Homophone</th><th>Nature</th><th>Remplacement pour vérifier</th></tr>
        <tr><td><strong>a</strong></td><td>verbe avoir (3e sg)</td><td>remplacer par « avait » → si ça marche, c'est <em>a</em></td></tr>
        <tr><td><strong>à</strong></td><td>préposition</td><td>si « avait » ne marche pas → <em>à</em></td></tr>
        <tr><td><strong>est</strong></td><td>verbe être (3e sg)</td><td>remplacer par « était » → si ça marche, c'est <em>est</em></td></tr>
        <tr><td><strong>et</strong></td><td>conjonction</td><td>remplacer par « et puis »</td></tr>
        <tr><td><strong>ou</strong></td><td>conjonction (choix)</td><td>remplacer par « ou bien »</td></tr>
        <tr><td><strong>où</strong></td><td>lieu / interrogation</td><td>remplacer par « là où »</td></tr>
        <tr><td><strong>on</strong></td><td>pronom sujet</td><td>remplacer par « il »</td></tr>
        <tr><td><strong>ont</strong></td><td>verbe avoir (3e pl)</td><td>remplacer par « avaient »</td></tr>
      </table>
      <h4>La ponctuation</h4>
      <ul>
        <li>Le <strong>point</strong> (.) : fin de phrase déclarative ou impérative.</li>
        <li>La <strong>virgule</strong> (,) : séparation dans une liste, après un CC en début de phrase.</li>
        <li>Le <strong>point d'interrogation</strong> (?) et le <strong>point d'exclamation</strong> (!) : fin de phrase.</li>
        <li>Les <strong>guillemets</strong> (« ») : discours direct, citation.</li>
        <li>Les <strong>deux-points</strong> (:) : annoncent une liste, une explication, un dialogue.</li>
      </ul>
      <div class="regle">🔑 Avant d'écrire un mot : 1) Quelle est sa nature ? (nom, verbe, adjectif ?) 2) Avec quoi s'accorde-t-il ? 3) Appliquer la règle. La relecture est indispensable : lire chaque groupe de mots séparément pour vérifier les accords.</div>`},
    {id: "vocab-cm1", title: "Vocabulaire CM1", content: `
      <h4>Formation des mots</h4>
      <ul>
        <li><strong>Préfixe</strong> : élément placé <em>avant</em> le radical qui modifie le sens.
          <ul>
            <li><em>in- / im-</em> = contraire : possible → impossible, utile → inutile, poli → impoli.</li>
            <li><em>re-</em> = à nouveau : faire → refaire, lire → relire, voir → revoir.</li>
            <li><em>dé-</em> = contraire / séparation : faire → défaire, couvrir → découvrir.</li>
            <li><em>pré-</em> = avant : histoire → préhistoire, voir → prévoir.</li>
          </ul>
        </li>
        <li><strong>Suffixe</strong> : élément placé <em>après</em> le radical.
          <ul>
            <li><em>-eur/-euse</em> : chanter → chanteur/chanteuse, courir → coureur.</li>
            <li><em>-tion/-sion</em> : construire → construction, décider → décision.</li>
            <li><em>-ment</em> : rapide → rapidement, lent → lentement (adverbes).</li>
            <li><em>-able/-ible</em> : manger → mangeable, lire → lisible.</li>
          </ul>
        </li>
        <li><strong>Radical</strong> : la partie centrale qui porte le sens de base.
          <div class="exemple">Famille de PORT : porter, porteur, transport, importer, exporter, rapport, apporter.</div>
        </li>
      </ul>
      <h4>Les relations entre les mots</h4>
      <ul>
        <li><strong>Synonymes</strong> : mots de sens proche. → joyeux = heureux, gai, content, ravi.</li>
        <li><strong>Antonymes</strong> : mots de sens contraire. → grand ↔ petit · rapide ↔ lent · sombre ↔ lumineux.</li>
        <li><strong>Homonymes</strong> : même prononciation, sens différent. → verre / vers / vert / ver · coin / coing.</li>
        <li><strong>Familles de mots</strong> : mots qui partagent le même radical.
          <div class="exemple">Famille de TERRE : terrain, enterrer, atterrir, souterrain, terrasse, territoire, parterre.</div>
        </li>
      </ul>
      <h4>Sens propre et sens figuré</h4>
      <ul>
        <li><strong>Sens propre</strong> : sens habituel, concret. → « Il court vite. »</li>
        <li><strong>Sens figuré</strong> : sens imagé, non littéral. → « Le temps file. » (le temps passe vite)</li>
      </ul>
      <div class="exemple">« Il a du cœur » (sens figuré = il est généreux) · « La tête de la liste » (le premier) · « Casser les pieds » (ennuyer)</div>
      <h4>Utiliser le dictionnaire</h4>
      <ul>
        <li>Les mots sont classés par <strong>ordre alphabétique</strong>. Si les premières lettres sont identiques, on compare la 2e, puis la 3e lettre…</li>
        <li>Une entrée de dictionnaire donne : la nature du mot, le genre (pour les noms), la définition, des exemples d'emploi, parfois l'étymologie.</li>
        <li>Un même mot peut avoir plusieurs <strong>définitions</strong> (sens multiples) selon le contexte.</li>
      </ul>
      <div class="regle">🔑 Connaître les préfixes et suffixes permet de deviner le sens d'un mot inconnu. Ex : « télé- » vient du grec et signifie « à distance » → téléphone (parler à distance), télescope (voir à distance), télévision.</div>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["gram-cm1"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["conj-cm1"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["ortho-cm1"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["vocab-cm1"]},
    {"id":"p5","label":"Période 5 — révision","dates":"Mai–Juin","themeIds":["gram-cm1","conj-cm1","ortho-cm1","vocab-cm1"]}
  ]
};
