// Français CE2 (programme : cycle 2, BO n°41 du 31 octobre 2024)
COURS["francais-ce2"] = {
  label: "Français CE2",
  shortLabel: "Français",
  icon: "📖",
  level: "CE2",
  color: "francais",
  cardClass: "francais-ce2",
  themeClass: "francais-theme",
  badgeClass: "badge-ce2",
  desc: "Grammaire · Conjugaison · Orthographe · Vocabulaire · Textes",
  themes: [
    {id: "phrase-ce2", title: "La phrase, la ponctuation et le dialogue", content: `
      <h4>Qu'est-ce qu'une phrase ?</h4>
      <div class="regle">Une phrase est une suite de mots <strong>dans l'ordre</strong> qui a du <strong>sens</strong>. Elle commence par une <strong>majuscule</strong>. Elle finit par un <strong>point</strong> : <strong>.</strong> ou <strong>?</strong> ou <strong>!</strong></div>
      <div class="exemple">Le chat dort sur le lit. → C'est une phrase.<br>chat le lit sur dort → Ce n'est pas une phrase : les mots sont en désordre.</div>
      <h4>Les trois types de phrases</h4>
      <table><tr><th>Type</th><th>À quoi sert-elle ?</th><th>Exemple</th></tr>
        <tr><td>Déclarative</td><td>Elle raconte ou elle informe.</td><td>Tu fermes la porte.</td></tr>
        <tr><td>Interrogative</td><td>Elle pose une question. Elle finit par « ? ».</td><td>Est-ce que tu fermes la porte ?</td></tr>
        <tr><td>Impérative</td><td>Elle donne un ordre ou un conseil. On n'écrit pas le sujet.</td><td>Ferme la porte.</td></tr></table>
      <p>On peut poser la même question de trois façons : <em>Tu viens ? Est-ce que tu viens ? Viens-tu ?</em></p>
      <h4>La forme négative</h4>
      <p>Une phrase peut être <strong>affirmative</strong> ou <strong>négative</strong>. La phrase négative dit « non ». On met <strong>deux mots</strong> autour du verbe : <strong>ne… pas</strong>, <strong>ne… plus</strong>, <strong>ne… jamais</strong>, <strong>ne… rien</strong>.</p>
      <div class="exemple">Il mange. → Il <strong>ne</strong> mange <strong>pas</strong>.<br>Ferme la porte. → <strong>Ne</strong> ferme <strong>pas</strong> la porte.<br>Elle arrive. → Elle <strong>n'</strong>arrive <strong>jamais</strong>.<br>Est-ce que tu viens ? → Est-ce que tu <strong>ne</strong> viens <strong>pas</strong> ?</div>
      <p>Les trois types de phrases peuvent donc être à la forme négative : la déclarative, l'interrogative et l'impérative.</p>
      <p>Devant une voyelle, <em>ne</em> devient <em>n'</em>. À l'oral, on oublie souvent le « ne ». À l'écrit, il est obligatoire.</p>
      <h4>La forme exclamative</h4>
      <p>La phrase exclamative montre une <strong>émotion</strong> : la joie, la surprise, la colère. Elle finit par « ! ».</p>
      <div class="exemple">Ce gâteau est bon. → Comme ce gâteau est bon ! Que ce gâteau est bon !</div>
      <h4>Le dialogue</h4>
      <p>Dans un texte, on peut écrire les <strong>paroles exactes</strong> d'un personnage. C'est le <strong>discours direct</strong>. Cherche ces indices :</p>
      <ul>
        <li>les <strong>deux-points</strong> ( : ) annoncent les paroles ;</li>
        <li>les <strong>guillemets</strong> ( « » ) entourent les paroles ;</li>
        <li>un <strong>tiret</strong> montre qu'un autre personnage parle ;</li>
        <li>un verbe de parole : <em>dire, demander, répondre, crier</em>.</li>
      </ul>
      <div class="exemple">Le loup demande : « Où vas-tu ? »<br>Ici, le loup parle. Ses paroles sont : Où vas-tu ?</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Une ligne n'est pas une phrase. Une phrase peut tenir sur deux lignes.</li>
        <li>Une phrase impérative peut finir par un point ou par un point d'exclamation.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Reconnaître et écrire les trois types de phrases.</li>
        <li>Mettre une phrase à la forme négative ou exclamative.</li>
        <li>Trouver les paroles d'un personnage dans un texte.</li>
      </ul>`},
    {id: "sujet-verbe-ce2", title: "Le sujet, le verbe et les compléments", content: `
      <h4>Les parties de la phrase simple</h4>
      <p>Une phrase simple a deux grandes parties :</p>
      <ul>
        <li>le <strong>groupe sujet</strong> : de qui ou de quoi on parle ;</li>
        <li>le <strong>groupe verbal</strong> : le <strong>verbe</strong> et ses <strong>compléments</strong>.</li>
      </ul>
      <table><tr><th>Groupe sujet</th><th>Verbe</th><th>Complément</th></tr>
        <tr><td>Les enfants</td><td>mangent</td><td>une pomme.</td></tr>
        <tr><td>Mon petit chat</td><td>dort</td><td>sur le canapé.</td></tr>
        <tr><td>Elle</td><td>parle</td><td>à sa voisine.</td></tr></table>
      <h4>Trouver le verbe</h4>
      <div class="regle">Le verbe dit ce que l'on <strong>fait</strong> ou comment on <strong>est</strong>. Il <strong>change</strong> quand on change le temps ou la personne.</div>
      <p>Méthode : ajoute <em>hier</em>, <em>aujourd'hui</em> ou <em>demain</em>. Le mot qui change est le verbe. Tu peux aussi mettre la phrase à la forme négative : <em>ne</em> et <em>pas</em> entourent le verbe.</p>
      <div class="exemple">Aujourd'hui, le chien <strong>saute</strong>. Hier, le chien <strong>sautait</strong>. Demain, le chien <strong>sautera</strong>.<br>Le chien ne <strong>saute</strong> pas. → Le verbe est « saute ».</div>
      <h4>Trouver le sujet</h4>
      <p>Trouve d'abord le verbe. Pose ensuite la question « <strong>Qui est-ce qui</strong> + verbe ? » ou « <strong>Qu'est-ce qui</strong> + verbe ? ». Vérifie avec « <strong>C'est… qui</strong> ».</p>
      <div class="exemple">Les enfants jouent dehors. Qui est-ce qui joue ? Ce sont <strong>les enfants</strong> qui jouent. → Le sujet est « les enfants ».</div>
      <h4>Le sujet peut être…</h4>
      <ul>
        <li>un nom propre : <strong>Paris</strong> brille la nuit ;</li>
        <li>un groupe nominal : <strong>La petite souris</strong> court ;</li>
        <li>un pronom personnel : <strong>Elle</strong> court.</li>
      </ul>
      <h4>Les compléments</h4>
      <p>Les compléments apportent des informations. Ils disent par exemple <strong>quoi, qui, où, quand, comment</strong>. Au CE2, tu dois les repérer. Tu n'as pas besoin de leur donner un nom précis. Tu l'apprendras plus tard.</p>
      <div class="exemple">Le facteur apporte <strong>une lettre</strong> <strong>le matin</strong>.</div>
      <h4>Jouer avec la phrase</h4>
      <ul>
        <li><strong>Remplacer</strong> : La petite souris court. → Elle court. Et dans l'autre sens : Ils jouent. → Les enfants jouent.</li>
        <li><strong>Déplacer</strong> : Je lis le soir. → Le soir, je lis.</li>
        <li><strong>Supprimer</strong> : Je lis le soir. → Je lis.</li>
        <li><strong>Ajouter</strong> : Je lis. → Je lis un livre.</li>
      </ul>
      <p>On ne peut pas supprimer le sujet ni le verbe dans ces phrases.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Le sujet n'est pas toujours le premier mot : <em>Ce matin, <strong>les oiseaux</strong> chantent.</em></li>
        <li>Le sujet n'est pas toujours une personne : <em><strong>La pluie</strong> tombe.</em></li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Trouver le verbe et le groupe sujet.</li>
        <li>Repérer les compléments.</li>
        <li>Remplacer un groupe sujet par un pronom, et faire le contraire.</li>
      </ul>`},
    {id: "classes-mots-ce2", title: "Les classes de mots", content: `
      <h4>Ranger les mots par classe</h4>
      <p>On range les mots dans des familles appelées <strong>classes de mots</strong>.</p>
      <table><tr><th>Classe</th><th>À quoi sert le mot ?</th><th>Exemples</th></tr>
        <tr><td><strong>Nom commun</strong></td><td>Il nomme une personne, un animal, une chose, une idée ou un sentiment.</td><td>fille, chien, table, peur</td></tr>
        <tr><td><strong>Nom propre</strong></td><td>Il nomme un être ou un lieu unique. Il a une majuscule.</td><td>Paris, la France, Médor</td></tr>
        <tr><td><strong>Déterminant</strong></td><td>Il se place devant le nom.</td><td>le, une, des, mon, cette, trois</td></tr>
        <tr><td><strong>Adjectif</strong></td><td>Il dit comment est le nom.</td><td>grand, rouge, joyeux</td></tr>
        <tr><td><strong>Verbe</strong></td><td>Il dit ce que l'on fait ou comment on est. Il se conjugue.</td><td>chanter, être, prendre</td></tr>
        <tr><td><strong>Pronom personnel sujet</strong></td><td>Il est sujet du verbe.</td><td>je, tu, il, elle, on, nous, vous, ils, elles</td></tr>
        <tr><td><strong>Adverbe</strong></td><td>Il précise souvent un verbe ou un adjectif.</td><td>vite, bien, très, demain</td></tr></table>
      <div class="exemple">Elle range très vite sa grande chambre.<br>Elle : pronom · range : verbe · très, vite : adverbes · sa : déterminant · grande : adjectif · chambre : nom commun</div>
      <h4>Quelques déterminants</h4>
      <ul>
        <li>Les articles : le, la, l', les, un, une, des.</li>
        <li>Pour dire à qui c'est : mon, ta, ses, notre, votre, leurs.</li>
        <li>Pour montrer : ce, cet, cette, ces.</li>
      </ul>
      <h4>Mots variables et mots invariables</h4>
      <div class="regle">Un mot <strong>variable</strong> peut changer d'écriture : nom, déterminant, adjectif, verbe, pronom personnel. Un mot <strong>invariable</strong> s'écrit toujours pareil. L'<strong>adverbe</strong> est invariable.</div>
      <div class="exemple">Je m'amuse <strong>bien</strong>. Nous nous amusons <strong>bien</strong>.<br>Le verbe change. « bien » ne change pas.</div>
      <h4>Les adverbes à connaître</h4>
      <p><em>très, si, bien, assez, trop, vite, toujours, jamais, souvent, hier, aujourd'hui, demain, ici, beaucoup, maintenant</em>.</p>
      <p>Beaucoup d'adverbes finissent par <strong>-ment</strong>. Souvent, on part de l'adjectif au féminin : lente → lentement ; douce → doucement ; joyeuse → joyeusement. Quelques-uns sont différents : vrai → vraiment ; gentil → gentiment.</p>
      <h4>Les classes aident à écrire</h4>
      <div class="exemple">Les enfants jouent souvent.<br>« enfants » est un nom au pluriel : il prend un s. « jouent » est un verbe : il finit par -ent. « souvent » est un adverbe : il ne change jamais.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Un même mot peut changer de classe : <em>une <strong>ferme</strong></em> (nom), <em>il <strong>ferme</strong> la porte</em> (verbe).</li>
        <li>Un adverbe ne prend jamais de « s » du pluriel. Le « s » de <em>toujours</em> est toujours là.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Donner la classe d'un mot dans une phrase.</li>
        <li>Dire si un mot est variable ou invariable.</li>
        <li>Écrire sans erreur les adverbes fréquents.</li>
      </ul>`},
    {id: "groupe-nominal-ce2", title: "Les accords dans le groupe nominal", content: `
      <h4>Le groupe nominal</h4>
      <p>Le groupe nominal (GN) contient un <strong>nom</strong> et son <strong>déterminant</strong>. On peut ajouter un ou plusieurs <strong>adjectifs</strong> : <em>une petite maison blanche</em>.</p>
      <h4>Genre et nombre</h4>
      <ul>
        <li>Le <strong>genre</strong> : <strong>masculin</strong> (un) ou <strong>féminin</strong> (une).</li>
        <li>Le <strong>nombre</strong> : <strong>singulier</strong> (un seul) ou <strong>pluriel</strong> (plusieurs).</li>
      </ul>
      <div class="regle">Dans le GN, le nom commande. Le déterminant et l'adjectif prennent le <strong>même genre</strong> et le <strong>même nombre</strong> que lui. C'est la <strong>chaîne d'accords</strong>.</div>
      <div class="exemple">le petit chat noir → la petite chatte noire → les petits chats noirs → les petites chattes noires</div>
      <h4>Le pluriel</h4>
      <table><tr><th>Le mot finit par…</th><th>Au pluriel</th><th>Exemples</th></tr>
        <tr><td>en général</td><td>+ s</td><td>un livre, des livres ; bleu, bleus</td></tr>
        <tr><td>-eau, -au, -eu (noms)</td><td>+ x</td><td>un bateau, des bateaux ; un jeu, des jeux</td></tr>
        <tr><td>-al</td><td>-aux</td><td>un cheval, des chevaux ; un journal, des journaux</td></tr>
        <tr><td>-s, -x, -z</td><td>rien ne change</td><td>une souris, des souris ; un nez, des nez</td></tr></table>
      <p>Quelques noms en -ou prennent un x : <em>bijoux, cailloux, choux, genoux, hiboux, joujoux, poux</em>. Les autres prennent un s : <em>des clous</em>. Exceptions à retenir : <em>des pneus, des bals, des yeux</em> (un œil).</p>
      <h4>Le féminin</h4>
      <table><tr><th>Ce qui change</th><th>Exemples</th></tr>
        <tr><td>On ajoute un e</td><td>grand, grande ; joli, jolie ; un ami, une amie</td></tr>
        <tr><td>-er devient -ère</td><td>léger, légère ; un boulanger, une boulangère</td></tr>
        <tr><td>-eux devient -euse</td><td>joyeux, joyeuse</td></tr>
        <tr><td>-eur devient souvent -euse</td><td>un danseur, une danseuse ; un coiffeur, une coiffeuse</td></tr>
        <tr><td>-teur devient souvent -trice</td><td>un lecteur, une lectrice ; un acteur, une actrice</td></tr>
        <tr><td>-f devient -ve</td><td>neuf, neuve</td></tr>
        <tr><td>On double la consonne</td><td>gentil, gentille ; bon, bonne ; un chien, une chienne</td></tr>
        <tr><td>Le mot change</td><td>beau, belle ; nouveau, nouvelle ; blanc, blanche</td></tr></table>
      <p>Un adjectif qui finit déjà par « e » ne change pas : <em>un pull rouge, une robe rouge</em>.</p>
      <h4>Méthode</h4>
      <p>1. Je cherche le nom. 2. Je trouve son genre et son nombre. 3. J'accorde le déterminant. 4. J'accorde tous les adjectifs.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>On n'entend pas toujours l'accord : <em>la jolie fleur, les jolies fleurs</em>.</li>
        <li>L'adjectif peut être loin du nom ou avant lui : <em>de longues nuits froides</em>.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Mettre un GN au pluriel ou au féminin.</li>
        <li>Expliquer chaque accord avec les mots genre et nombre.</li>
      </ul>`},
    {id: "verbe-accord-ce2", title: "Le verbe : infinitif, temps et accord", content: `
      <h4>L'infinitif</h4>
      <p>L'<strong>infinitif</strong> est le nom du verbe. C'est lui que l'on trouve dans le dictionnaire. Pour le trouver, dis « <strong>il faut…</strong> » ou « je vais… ».</p>
      <div class="exemple">Nous chantons. → Il faut <strong>chanter</strong>.<br>Tu prends. → Il faut <strong>prendre</strong>.<br>Ils font. → Il faut <strong>faire</strong>.</div>
      <p>Le verbe peut être à n'importe quel temps. L'infinitif reste le même.</p>
      <div class="exemple">il ira → <strong>aller</strong> · j'ai vu → <strong>voir</strong> · nous faisions → <strong>faire</strong> · ils veulent → <strong>vouloir</strong> · tu joueras → <strong>jouer</strong></div>
      <h4>Les groupes de verbes</h4>
      <ul>
        <li><strong>1er groupe</strong> : les verbes en <strong>-er</strong>, comme <em>jouer, parler, manger</em>. Attention : <em>aller</em> n'en fait pas partie.</li>
        <li><strong>3e groupe</strong> : des verbes irréguliers, comme <em>faire, aller, dire, venir, pouvoir, voir, vouloir, prendre</em>.</li>
        <li><strong>être</strong> et <strong>avoir</strong> sont à part.</li>
      </ul>
      <h4>Le radical et la terminaison</h4>
      <div class="regle">Un verbe conjugué a un <strong>radical</strong> (le début) et une <strong>terminaison</strong> (la fin). La terminaison change avec la personne et le temps.</div>
      <div class="exemple">nous chant<strong>ons</strong> : radical chant-, terminaison -ons<br>ils chant<strong>aient</strong> : radical chant-, terminaison -aient<br>nous pren<strong>ons</strong> : radical pren-, terminaison -ons<br>ils voul<strong>aient</strong> : radical voul-, terminaison -aient</div>
      <p>Pour les verbes du 1er groupe, le radical reste presque toujours le même. Pour les verbes irréguliers, il peut changer : <em>je <strong>veu</strong>x, nous <strong>voul</strong>ons</em>.</p>
      <h4>Passé, présent, futur</h4>
      <table><tr><th>Passé</th><th>Présent</th><th>Futur</th></tr>
        <tr><td>Hier, je jouais. Hier, j'ai joué.</td><td>Aujourd'hui, je joue.</td><td>Demain, je jouerai.</td></tr></table>
      <h4>Les personnes</h4>
      <table><tr><th></th><th>Singulier</th><th>Pluriel</th></tr>
        <tr><td>1re personne</td><td>je</td><td>nous</td></tr>
        <tr><td>2e personne</td><td>tu</td><td>vous</td></tr>
        <tr><td>3e personne</td><td>il, elle, on</td><td>ils, elles</td></tr></table>
      <h4>L'accord du verbe avec le sujet</h4>
      <div class="regle">Le verbe s'accorde avec son <strong>sujet</strong>.</div>
      <p>Méthode : 1. Je cherche le verbe. 2. Je cherche le sujet avec « C'est… qui ». 3. Je remplace le sujet par un pronom. 4. J'écris la bonne terminaison.</p>
      <div class="exemple">Les enfants (jouer) au ballon. → Ils jouent. → Les enfants jou<strong>ent</strong> au ballon.<br>Le chien et le chat (venir). → Ils viennent. → Le chien et le chat vienn<strong>ent</strong>.</div>
      <h4>Changer la personne ou le temps</h4>
      <p>Quand la personne ou le temps change, le verbe change aussi.</p>
      <div class="exemple">Je joue au ballon. → Les enfants <strong>jouent</strong> au ballon. → Nous <strong>avons joué</strong> au ballon. → Demain, tu <strong>joueras</strong> au ballon.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Le pluriel du nom est souvent -s. Le pluriel du verbe est <strong>-nt</strong>.</li>
        <li><em>on</em> se conjugue comme <em>il</em> : on joue.</li>
        <li>On écrit <em>toi et moi, nous jouons</em>.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Donner l'infinitif d'un verbe conjugué.</li>
        <li>Séparer le radical et la terminaison.</li>
        <li>Accorder le verbe avec son sujet.</li>
      </ul>`},
    {id: "present-ce2", title: "Le présent", content: `
      <h4>À quoi sert le présent ?</h4>
      <p>Le présent dit ce qui se passe <strong>maintenant</strong> : <em>Je lis.</em> Il dit aussi ce qui est toujours vrai : <em>La Terre tourne.</em></p>
      <h4>Les verbes du 1er groupe (-er)</h4>
      <div class="regle">Terminaisons : <strong>-e, -es, -e, -ons, -ez, -ent</strong>.</div>
      <div class="exemple">je joue · tu joues · il joue · nous jouons · vous jouez · elles jouent</div>
      <p>Quelques verbes changent un peu avec <em>nous</em> : manger → nous mang<strong>e</strong>ons ; lancer → nous lan<strong>ç</strong>ons. Tu les étudieras au CM1.</p>
      <h4>Les verbes à savoir par cœur</h4>
      <table><tr><th></th><th>être</th><th>avoir</th><th>aller</th><th>faire</th><th>dire</th></tr>
        <tr><td>je, j'</td><td>suis</td><td>ai</td><td>vais</td><td>fais</td><td>dis</td></tr>
        <tr><td>tu</td><td>es</td><td>as</td><td>vas</td><td>fais</td><td>dis</td></tr>
        <tr><td>il, elle, on</td><td>est</td><td>a</td><td>va</td><td>fait</td><td>dit</td></tr>
        <tr><td>nous</td><td>sommes</td><td>avons</td><td>allons</td><td>faisons</td><td>disons</td></tr>
        <tr><td>vous</td><td>êtes</td><td>avez</td><td>allez</td><td>faites</td><td>dites</td></tr>
        <tr><td>ils, elles</td><td>sont</td><td>ont</td><td>vont</td><td>font</td><td>disent</td></tr></table>
      <table><tr><th></th><th>venir</th><th>voir</th><th>prendre</th><th>pouvoir</th><th>vouloir</th></tr>
        <tr><td>je</td><td>viens</td><td>vois</td><td>prends</td><td>peux</td><td>veux</td></tr>
        <tr><td>tu</td><td>viens</td><td>vois</td><td>prends</td><td>peux</td><td>veux</td></tr>
        <tr><td>il, elle, on</td><td>vient</td><td>voit</td><td>prend</td><td>peut</td><td>veut</td></tr>
        <tr><td>nous</td><td>venons</td><td>voyons</td><td>prenons</td><td>pouvons</td><td>voulons</td></tr>
        <tr><td>vous</td><td>venez</td><td>voyez</td><td>prenez</td><td>pouvez</td><td>voulez</td></tr>
        <tr><td>ils, elles</td><td>viennent</td><td>voient</td><td>prennent</td><td>peuvent</td><td>veulent</td></tr></table>
      <h4>Astuces pour retenir</h4>
      <ul>
        <li>Avec <strong>tu</strong>, le verbe finit par <strong>-s</strong>. Dans ces tableaux, seuls <em>pouvoir</em> et <em>vouloir</em> prennent un <strong>-x</strong> : <em>je peux, tu peux, je veux, tu veux</em>.</li>
        <li>Avec <strong>nous</strong>, il finit par <strong>-ons</strong>, sauf <em>nous sommes</em>.</li>
        <li>Avec <strong>vous</strong>, il finit par <strong>-ez</strong>, sauf <em>vous êtes, vous faites, vous dites</em>.</li>
        <li>Avec <strong>ils</strong> et <strong>elles</strong>, il finit par <strong>-nt</strong>.</li>
      </ul>
      <h4>Pièges fréquents</h4>
      <ul>
        <li><em>il joue, tu joues, ils jouent</em> : on entend la même chose, mais on n'écrit pas la même chose.</li>
        <li><em>il prend</em> finit par un d, sans t.</li>
        <li>On ne dit pas « vous disez » ni « vous faisez ».</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Réciter et écrire ces verbes au présent.</li>
        <li>Conjuguer n'importe quel verbe régulier en -er.</li>
        <li>Transposer : <em>La petite fille veut jouer. Les petites filles veulent jouer.</em></li>
      </ul>`},
    {id: "futur-ce2", title: "Le futur", content: `
      <h4>À quoi sert le futur ?</h4>
      <p>Le futur dit ce qui se passera <strong>plus tard</strong> : <em>Demain, je jouerai.</em> On le trouve avec des mots comme <em>demain, bientôt, plus tard, la semaine prochaine</em>.</p>
      <h4>Les terminaisons</h4>
      <div class="regle">Au futur, tous les verbes ont les mêmes terminaisons : <strong>-ai, -as, -a, -ons, -ez, -ont</strong>. Juste avant, on trouve toujours la lettre <strong>r</strong>.</div>
      <h4>Les verbes du 1er groupe</h4>
      <p>On écrit l'<strong>infinitif entier</strong>, puis la terminaison.</p>
      <div class="exemple">jouer : je jouer<strong>ai</strong> · tu jouer<strong>as</strong> · il jouer<strong>a</strong> · nous jouer<strong>ons</strong> · vous jouer<strong>ez</strong> · elles jouer<strong>ont</strong></div>
      <p>On n'entend pas toujours le « e » de l'infinitif. Il faut quand même l'écrire : <em>je jou<strong>e</strong>rai, tu cri<strong>e</strong>ras, il oubli<strong>e</strong>ra</em>.</p>
      <h4>Les verbes à savoir par cœur</h4>
      <p>Leur radical change souvent. Apprends la forme avec « je ». Les autres personnes suivent.</p>
      <table><tr><th></th><th>être</th><th>avoir</th><th>aller</th><th>faire</th><th>dire</th></tr>
        <tr><td>je, j'</td><td>serai</td><td>aurai</td><td>irai</td><td>ferai</td><td>dirai</td></tr>
        <tr><td>tu</td><td>seras</td><td>auras</td><td>iras</td><td>feras</td><td>diras</td></tr>
        <tr><td>il, elle, on</td><td>sera</td><td>aura</td><td>ira</td><td>fera</td><td>dira</td></tr>
        <tr><td>nous</td><td>serons</td><td>aurons</td><td>irons</td><td>ferons</td><td>dirons</td></tr>
        <tr><td>vous</td><td>serez</td><td>aurez</td><td>irez</td><td>ferez</td><td>direz</td></tr>
        <tr><td>ils, elles</td><td>seront</td><td>auront</td><td>iront</td><td>feront</td><td>diront</td></tr></table>
      <table><tr><th></th><th>venir</th><th>voir</th><th>prendre</th><th>pouvoir</th><th>vouloir</th></tr>
        <tr><td>je</td><td>viendrai</td><td>verrai</td><td>prendrai</td><td>pourrai</td><td>voudrai</td></tr>
        <tr><td>tu</td><td>viendras</td><td>verras</td><td>prendras</td><td>pourras</td><td>voudras</td></tr>
        <tr><td>il, elle, on</td><td>viendra</td><td>verra</td><td>prendra</td><td>pourra</td><td>voudra</td></tr>
        <tr><td>nous</td><td>viendrons</td><td>verrons</td><td>prendrons</td><td>pourrons</td><td>voudrons</td></tr>
        <tr><td>vous</td><td>viendrez</td><td>verrez</td><td>prendrez</td><td>pourrez</td><td>voudrez</td></tr>
        <tr><td>ils, elles</td><td>viendront</td><td>verront</td><td>prendront</td><td>pourront</td><td>voudront</td></tr></table>
      <h4>Pièges fréquents</h4>
      <ul>
        <li><em>verrai</em> et <em>pourrai</em> ont <strong>deux r</strong>.</li>
        <li><em>prendre</em> et <em>dire</em> perdent le « e » final : <em>je prendrai, je dirai</em>.</li>
        <li><em>nous jouons</em> est au présent. <em>nous jouerons</em> est au futur.</li>
        <li><em>il sera</em> n'a pas de t. <em>tu seras</em> a un s.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Reconnaître un verbe au futur.</li>
        <li>Conjuguer au futur les verbes en -er et les dix verbes des tableaux.</li>
        <li>Mettre une phrase au futur : <em>Il va au parc. Demain, il ira au parc.</em></li>
      </ul>`},
    {id: "imparfait-ce2", title: "L'imparfait", content: `
      <h4>À quoi sert l'imparfait ?</h4>
      <p>L'imparfait est un temps du <strong>passé</strong>. Il sert à :</p>
      <ul>
        <li><strong>décrire</strong> : <em>La forêt était sombre.</em></li>
        <li>dire une <strong>habitude</strong> : <em>Chaque été, nous allions à la mer.</em></li>
        <li>dire une action qui <strong>durait</strong> : <em>Il dormait.</em></li>
      </ul>
      <h4>Les terminaisons</h4>
      <div class="regle">Tous les verbes ont les mêmes terminaisons : <strong>-ais, -ais, -ait, -ions, -iez, -aient</strong>.</div>
      <div class="exemple">jouer : je jou<strong>ais</strong> · tu jou<strong>ais</strong> · il jou<strong>ait</strong> · nous jou<strong>ions</strong> · vous jou<strong>iez</strong> · elles jou<strong>aient</strong></div>
      <h4>Trouver le radical</h4>
      <p>1. Dis le verbe au présent avec <strong>nous</strong>. 2. Enlève <strong>-ons</strong>. 3. Ajoute la terminaison de l'imparfait.</p>
      <div class="exemple">nous prenons → pren- → je prenais<br>nous faisons → fais- → tu faisais<br>nous voyons → voy- → il voyait</div>
      <p>Une seule exception : <strong>être</strong> → ét- → j'étais.</p>
      <h4>Les verbes à savoir</h4>
      <table><tr><th></th><th>être</th><th>avoir</th><th>aller</th><th>faire</th><th>dire</th></tr>
        <tr><td>je, j'</td><td>étais</td><td>avais</td><td>allais</td><td>faisais</td><td>disais</td></tr>
        <tr><td>tu</td><td>étais</td><td>avais</td><td>allais</td><td>faisais</td><td>disais</td></tr>
        <tr><td>il, elle, on</td><td>était</td><td>avait</td><td>allait</td><td>faisait</td><td>disait</td></tr>
        <tr><td>nous</td><td>étions</td><td>avions</td><td>allions</td><td>faisions</td><td>disions</td></tr>
        <tr><td>vous</td><td>étiez</td><td>aviez</td><td>alliez</td><td>faisiez</td><td>disiez</td></tr>
        <tr><td>ils, elles</td><td>étaient</td><td>avaient</td><td>allaient</td><td>faisaient</td><td>disaient</td></tr></table>
      <table><tr><th></th><th>venir</th><th>voir</th><th>prendre</th><th>pouvoir</th><th>vouloir</th></tr>
        <tr><td>je</td><td>venais</td><td>voyais</td><td>prenais</td><td>pouvais</td><td>voulais</td></tr>
        <tr><td>tu</td><td>venais</td><td>voyais</td><td>prenais</td><td>pouvais</td><td>voulais</td></tr>
        <tr><td>il, elle, on</td><td>venait</td><td>voyait</td><td>prenait</td><td>pouvait</td><td>voulait</td></tr>
        <tr><td>nous</td><td>venions</td><td>voyions</td><td>prenions</td><td>pouvions</td><td>voulions</td></tr>
        <tr><td>vous</td><td>veniez</td><td>voyiez</td><td>preniez</td><td>pouviez</td><td>vouliez</td></tr>
        <tr><td>ils, elles</td><td>venaient</td><td>voyaient</td><td>prenaient</td><td>pouvaient</td><td>voulaient</td></tr></table>
      <h4>Pièges fréquents</h4>
      <ul>
        <li><em>-ais, -ait, -aient</em> font le même son. Cherche le sujet pour bien écrire.</li>
        <li>Avec <em>nous</em> et <em>vous</em>, n'oublie pas le « i » : <em>nous jou<strong>i</strong>ons, nous voy<strong>i</strong>ons</em>.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Reconnaître un verbe à l'imparfait.</li>
        <li>Conjuguer les verbes en -er et les dix verbes des tableaux.</li>
        <li>Mettre une phrase à l'imparfait : <em>Il fait froid. Hier, il faisait froid.</em></li>
      </ul>`},
    {id: "passe-compose-ce2", title: "Le passé composé", content: `
      <h4>À quoi sert le passé composé ?</h4>
      <p>Le passé composé raconte une action <strong>passée et terminée</strong> : <em>Hier, j'ai joué au ballon.</em></p>
      <h4>Comment le former ?</h4>
      <div class="regle">Passé composé = <strong>avoir</strong> ou <strong>être</strong> au présent + <strong>participe passé</strong> du verbe.</div>
      <p><em>avoir</em> et <em>être</em> s'appellent ici des <strong>auxiliaires</strong>. Ils aident à conjuguer.</p>
      <table><tr><th></th><th>jouer (avec avoir)</th><th>aller (avec être)</th></tr>
        <tr><td>je, j'</td><td>ai joué</td><td>suis allé(e)</td></tr>
        <tr><td>tu</td><td>as joué</td><td>es allé(e)</td></tr>
        <tr><td>il, elle</td><td>a joué</td><td>il est allé, elle est allée</td></tr>
        <tr><td>nous</td><td>avons joué</td><td>sommes allé(e)s</td></tr>
        <tr><td>vous</td><td>avez joué</td><td>êtes allé(e)s</td></tr>
        <tr><td>ils, elles</td><td>ont joué</td><td>ils sont allés, elles sont allées</td></tr></table>
      <h4>Les participes passés à savoir</h4>
      <p>Pour les verbes en -er, le participe passé finit par <strong>-é</strong> : <em>joué, mangé, parlé</em>. Pour les autres, apprends-les.</p>
      <table><tr><th>Verbe</th><th>Passé composé</th><th>Verbe</th><th>Passé composé</th></tr>
        <tr><td>être</td><td>j'ai été</td><td>venir</td><td>je suis venu(e)</td></tr>
        <tr><td>avoir</td><td>j'ai eu</td><td>voir</td><td>j'ai vu</td></tr>
        <tr><td>faire</td><td>j'ai fait</td><td>prendre</td><td>j'ai pris</td></tr>
        <tr><td>dire</td><td>j'ai dit</td><td>pouvoir</td><td>j'ai pu</td></tr>
        <tr><td>aller</td><td>je suis allé(e)</td><td>vouloir</td><td>j'ai voulu</td></tr></table>
      <h4>Avoir ou être ?</h4>
      <p>La plupart des verbes se conjuguent avec <strong>avoir</strong>. Quelques verbes se conjuguent avec <strong>être</strong> : <em>aller, venir, arriver, partir, tomber, rester…</em></p>
      <h4>L'accord avec être</h4>
      <p>Avec <strong>être</strong>, le participe passé s'accorde avec le <strong>sujet</strong>, comme un adjectif. Tu t'entraîneras encore au CM1.</p>
      <div class="exemple">Il est venu. Elle est venu<strong>e</strong>. Ils sont venu<strong>s</strong>. Elles sont venu<strong>es</strong>.</div>
      <p>Avec <strong>avoir</strong>, il ne s'accorde pas avec le sujet : <em>Elles ont joué.</em></p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Le verbe est en <strong>deux mots</strong>. Ne regarde pas seulement le premier : <em>j'ai joué</em>, c'est le verbe jouer.</li>
        <li><em>j'ai joué</em> finit par -é. <em>Il faut jouer</em> finit par -er. Astuce : remplace par <em>prendre</em>. « J'ai pris » → -é. « Il faut prendre » → -er.</li>
        <li><em>Il est grand</em> n'est pas un passé composé : <em>grand</em> est un adjectif.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Reconnaître un verbe au passé composé et donner son infinitif.</li>
        <li>Conjuguer au passé composé les verbes en -er et les dix verbes du tableau.</li>
        <li>Transformer : <em>Je prends le bus. Hier, j'ai pris le bus.</em></li>
      </ul>`},
    {id: "homophones-ce2", title: "Les homophones", content: `
      <h4>Qu'est-ce qu'un homophone ?</h4>
      <div class="regle">Des homophones sont des mots qui se <strong>prononcent pareil</strong> mais qui s'<strong>écrivent autrement</strong>. Ils n'ont pas le même sens.</div>
      <p>Pour choisir, <strong>remplace</strong> le mot par un autre et écoute si la phrase est correcte.</p>
      <h4>Les homophones à connaître</h4>
      <table><tr><th>Mots</th><th>Comment choisir ?</th><th>Exemples</th></tr>
        <tr><td><strong>a</strong></td><td>Verbe avoir. On peut dire « avait ».</td><td>Il a un vélo. (Il avait un vélo.)</td></tr>
        <tr><td><strong>à</strong></td><td>On ne peut pas dire « avait ».</td><td>Il va à l'école.</td></tr>
        <tr><td><strong>est</strong></td><td>Verbe être. On peut dire « était ».</td><td>Le ciel est gris. (Le ciel était gris.)</td></tr>
        <tr><td><strong>et</strong></td><td>On peut dire « et puis ».</td><td>Une pomme et une poire.</td></tr>
        <tr><td><strong>sont</strong></td><td>Verbe être. On peut dire « étaient ».</td><td>Elles sont là. (Elles étaient là.)</td></tr>
        <tr><td><strong>son</strong></td><td>On peut dire « mon ».</td><td>Son chat dort. (Mon chat dort.)</td></tr>
        <tr><td><strong>ont</strong></td><td>Verbe avoir. On peut dire « avaient ».</td><td>Ils ont faim. (Ils avaient faim.)</td></tr>
        <tr><td><strong>on</strong></td><td>On peut dire « il ».</td><td>On joue. (Il joue.)</td></tr>
        <tr><td><strong>ou</strong></td><td>On peut dire « ou bien ».</td><td>Du lait ou de l'eau ?</td></tr>
        <tr><td><strong>où</strong></td><td>Il indique un lieu.</td><td>Où vas-tu ?</td></tr>
        <tr><td><strong>ses</strong></td><td>Ce sont les siens. Au singulier : son, sa.</td><td>Elle range ses livres.</td></tr>
        <tr><td><strong>ces</strong></td><td>On montre. Au singulier : ce, cet, cette.</td><td>Regarde ces étoiles !</td></tr></table>
      <h4>Exemple résolu</h4>
      <div class="exemple">Ils (on / ont) un chien (et / est) un chat.<br>« Ils avaient un chien » : c'est correct, j'écris <strong>ont</strong>.<br>« un chien était un chat » : c'est faux. « un chien et puis un chat » : c'est correct, j'écris <strong>et</strong>.<br>Réponse : Ils <strong>ont</strong> un chien <strong>et</strong> un chat.</div>
      <h4>D'autres homophones</h4>
      <p>Des noms aussi peuvent se prononcer pareil. Le sens de la phrase t'aide :</p>
      <ul>
        <li>la <strong>mer</strong> (l'eau salée), la <strong>mère</strong> (la maman), le <strong>maire</strong> (de la ville) ;</li>
        <li>un <strong>verre</strong> (pour boire), un <strong>ver</strong> (de terre), <strong>vert</strong> (la couleur), <strong>vers</strong> (en direction de).</li>
      </ul>
      <h4>Pièges fréquents</h4>
      <ul>
        <li><em>à</em> et <em>où</em> ont un accent grave. <em>a</em> et <em>ou</em> n'en ont pas.</li>
        <li><em>on n'a pas</em> : à l'écrit, n'oublie pas le <em>n'</em> de la négation.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Choisir le bon homophone dans une phrase.</li>
        <li>Expliquer ton choix en remplaçant le mot.</li>
      </ul>`},
    {id: "sons-lettres-ce2", title: "Les sons, les accents et les lettres muettes", content: `
      <h4>Un son, plusieurs écritures</h4>
      <p>Un même son peut s'écrire de plusieurs façons. Il faut <strong>mémoriser</strong> les mots.</p>
      <table><tr><th>Son</th><th>Écritures</th></tr>
        <tr><td>o</td><td>o (moto), ô (hôpital), au (jaune), eau (bateau)</td></tr>
        <tr><td>é</td><td>é (été), er (jouer), ez (nez), es (les)</td></tr>
        <tr><td>è</td><td>è (mère), ê (tête), ai (maison), ei (neige), et (jouet), e devant deux consonnes (terre)</td></tr>
        <tr><td>an</td><td>an (orange), en (vent), am (jambe), em (temps)</td></tr>
        <tr><td>s</td><td>s (sac), ss (poisson), c (cinéma), ç (garçon), sc (piscine), t (attention)</td></tr>
        <tr><td>k</td><td>c (café), qu (quatre), k (kilo), ch (chorale)</td></tr>
        <tr><td>in</td><td>in (lapin), ain (pain), ein (peinture), im (timbre)</td></tr></table>
      <h4>La règle de m, b, p</h4>
      <div class="regle">Devant <strong>m, b, p</strong>, on écrit <strong>m</strong> à la place de n.</div>
      <div class="exemple">la ja<strong>m</strong>be, le te<strong>m</strong>ps, e<strong>m</strong>mener, i<strong>m</strong>possible. Quelques exceptions : un bo<strong>n</strong>bon, une bo<strong>n</strong>bonne, l'embo<strong>n</strong>point, néa<strong>n</strong>moins.</div>
      <h4>Les lettres s, c et g</h4>
      <ul>
        <li><strong>s</strong> entre deux voyelles fait « z » : <em>poison, rose</em>. Pour entendre « s », on écrit <strong>ss</strong> : <em>poisson, tasse</em>.</li>
        <li><strong>c</strong> fait « s » devant e, i, y : <em>cerise, citron</em>. Devant a, o, u, il fait « k » : <em>café</em>. Pour entendre « s » devant a, o, u, on met une <strong>cédille</strong> : <em>leçon, reçu</em>.</li>
        <li><strong>g</strong> fait « j » devant e, i, y : <em>genou, girafe</em>. Devant a, o, u, il fait « gu » : <em>gare</em>. Pour entendre « j » devant a ou o, on écrit <strong>ge</strong> : <em>un pigeon</em>. Pour entendre « gu » devant e ou i, on écrit <strong>gu</strong> : <em>une guitare</em>.</li>
      </ul>
      <h4>Les accents</h4>
      <ul>
        <li>accent <strong>aigu</strong> : é (école) ;</li>
        <li>accent <strong>grave</strong> : è, à, ù (père, là, où) ;</li>
        <li>accent <strong>circonflexe</strong> : ê, â, ô… (forêt, château) ;</li>
        <li>le <strong>tréma</strong> : ë, ï. Il sépare deux sons (Noël, maïs).</li>
      </ul>
      <p>On ne met pas d'accent sur un « e » placé devant une consonne double : <em>belle, lunettes</em>.</p>
      <h4>Les lettres muettes</h4>
      <p>Une lettre <strong>muette</strong> s'écrit mais ne s'entend pas. Pour la trouver à la fin d'un mot, cherche le <strong>féminin</strong> ou un mot de la <strong>même famille</strong>.</p>
      <div class="exemple">grand → grande · petit → petite · un chant → chanter · le bord → border · le dos → un dossier</div>
      <p>À la fin d'un verbe, <strong>-ent</strong> est muet : <em>ils jouent</em>.</p>
      <h4>Pour mémoriser un mot</h4>
      <p>1. Je le lis. 2. Je repère sa difficulté. 3. Je ferme les yeux et je l'épelle. 4. Je l'écris. 5. Je vérifie.</p>
      <h4>Mots à savoir écrire</h4>
      <p>Range ensemble les mots qui se ressemblent : <em>tôt, bientôt, aussitôt, plutôt</em>.</p>
      <p><em>toujours, beaucoup, longtemps, pendant, avant, après, dehors, dedans, parce que, comme, mais, donc, chez, sans, plusieurs, monsieur, femme, temps, corps</em>.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Appliquer la règle de m, b, p et les règles de s, c, g.</li>
        <li>Mettre les bons accents.</li>
        <li>Trouver une lettre muette avec un mot de la même famille.</li>
      </ul>`},
    {id: "sens-mots-ce2", title: "Le dictionnaire et le sens des mots", content: `
      <h4>L'ordre alphabétique</h4>
      <p>Dans le dictionnaire, les mots sont rangés dans l'<strong>ordre alphabétique</strong>. Si la première lettre est la même, regarde la deuxième. Si elle est pareille aussi, regarde la troisième.</p>
      <div class="exemple">bague, balle, banc, bateau, bol<br>ba-g, ba-l, ba-n, ba-t : on compare la troisième lettre. Puis vient bo.</div>
      <p>En haut des pages, des <strong>mots repères</strong> indiquent souvent le premier et le dernier mot.</p>
      <h4>Chercher un mot</h4>
      <ul>
        <li>Cherche un verbe à l'<strong>infinitif</strong> : pour <em>nous prenons</em>, cherche <em>prendre</em>.</li>
        <li>Cherche un nom au <strong>singulier</strong> : pour <em>des chevaux</em>, cherche <em>cheval</em>.</li>
        <li>Cherche un adjectif au <strong>masculin singulier</strong> : pour <em>heureuses</em>, cherche <em>heureux</em>.</li>
      </ul>
      <p>L'article du dictionnaire donne la classe du mot (n. = nom, adj. = adjectif, v. = verbe, adv. = adverbe), le genre (m. ou f.), le ou les sens, et des exemples.</p>
      <h4>Un mot, plusieurs sens</h4>
      <div class="regle">Beaucoup de mots ont <strong>plusieurs sens</strong>. Les autres mots de la phrase aident à choisir le bon sens : c'est le <strong>contexte</strong>.</div>
      <div class="exemple">une <strong>feuille</strong> d'arbre / une <strong>feuille</strong> de papier<br>une <strong>pièce</strong> de monnaie / une <strong>pièce</strong> de la maison / une <strong>pièce</strong> de théâtre</div>
      <h4>Sens propre et sens figuré</h4>
      <ul>
        <li>Le <strong>sens propre</strong> est le sens premier, concret.</li>
        <li>Le <strong>sens figuré</strong> est un sens en image.</li>
      </ul>
      <p>Il y a un <strong>lien</strong> entre les deux sens. L'eau qui inonde entre partout. Le soleil qui inonde la pièce entre partout aussi.</p>
      <table><tr><th>Sens propre</th><th>Sens figuré</th></tr>
        <tr><td>Je souffle mes bougies.</td><td>Je souffle une réponse. (Je la dis tout bas.)</td></tr>
        <tr><td>L'eau inonde la cave.</td><td>Le soleil inonde la pièce. (Il y a beaucoup de lumière.)</td></tr>
        <tr><td>La soupe est froide.</td><td>Il a une voix froide. (Elle n'est pas aimable.)</td></tr></table>
      <h4>Les expressions</h4>
      <p>Une expression a un sens figuré. On ne la comprend pas mot à mot.</p>
      <ul>
        <li><em>avoir un chat dans la gorge</em> : être enroué ;</li>
        <li><em>donner sa langue au chat</em> : ne pas trouver la réponse ;</li>
        <li><em>avoir la tête dans les nuages</em> : être distrait.</li>
      </ul>
      <h4>Comprendre un mot inconnu</h4>
      <p>1. Je lis la phrase entière. 2. Je cherche un morceau connu dans le mot. 3. J'imagine un sens possible. 4. Je vérifie dans le dictionnaire.</p>
      <h4>Piège fréquent</h4>
      <p>Ne t'arrête pas au premier sens de l'article. Essaie chaque sens dans ta phrase.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Ranger des mots dans l'ordre alphabétique.</li>
        <li>Trouver dans le dictionnaire le sens qui convient.</li>
        <li>Dire si un mot est au sens propre ou au sens figuré.</li>
      </ul>`},
    {id: "familles-mots-ce2", title: "Les familles de mots, préfixes et suffixes", content: `
      <h4>La famille de mots</h4>
      <div class="regle">Des mots de la même famille ont une partie commune, le <strong>radical</strong>, et un <strong>lien de sens</strong>.</div>
      <div class="exemple">dent : dentiste, dentaire, dentifrice, édenté<br>port : portuaire, aéroport</div>
      <p>Le radical peut changer un peu : <em>mer, marin, maritime</em> ; <em>fleur, fleuriste, floral</em>.</p>
      <h4>Le préfixe</h4>
      <p>Un <strong>préfixe</strong> se place <strong>avant</strong> le radical. Il change le sens du mot.</p>
      <table><tr><th>Préfixe</th><th>Sens</th><th>Exemples</th></tr>
        <tr><td>re-, ré-</td><td>encore, de nouveau</td><td>refaire, réécrire</td></tr>
        <tr><td>dé-, dés-</td><td>le contraire</td><td>décoller, désobéir</td></tr>
        <tr><td>in-, im-, il-, ir-</td><td>le contraire</td><td>invisible, immobile, illisible, irréel</td></tr>
        <tr><td>mal-</td><td>le contraire, mal</td><td>malheureux, malhabile</td></tr>
        <tr><td>pré-</td><td>avant</td><td>prévoir, préhistoire</td></tr>
        <tr><td>multi-</td><td>plusieurs</td><td>multicolore</td></tr>
        <tr><td>anti-</td><td>contre</td><td>antivol</td></tr>
        <tr><td>para-</td><td>qui protège de</td><td>parapluie, parasol</td></tr></table>
      <h4>Le suffixe</h4>
      <p>Un <strong>suffixe</strong> se place <strong>après</strong> le radical. Il change souvent la <strong>classe</strong> du mot.</p>
      <table><tr><th>Suffixe</th><th>Ce qu'il fabrique</th><th>Exemples</th></tr>
        <tr><td>-eur, -euse, -ier, -ière</td><td>un métier, celui qui fait</td><td>danseur, danseuse, jardinier</td></tr>
        <tr><td>-ette</td><td>une petite chose</td><td>maisonnette, fillette</td></tr>
        <tr><td>-able, -ible</td><td>un adjectif : « on peut le faire »</td><td>lavable, lisible</td></tr>
        <tr><td>-ment</td><td>un adverbe</td><td>lentement, doucement</td></tr>
        <tr><td>-tion, -age</td><td>un nom d'action</td><td>observation, lavage</td></tr></table>
      <h4>Fabriquer des mots : la dérivation</h4>
      <p>Avec un radical, on fabrique un nom, un verbe ou un adjectif.</p>
      <table><tr><th>Verbe</th><th>Nom</th><th>Adjectif</th></tr>
        <tr><td>observer</td><td>une observation</td><td>observable</td></tr>
        <tr><td>laver</td><td>un lavage</td><td>lavable</td></tr></table>
      <h4>Exemple résolu</h4>
      <div class="exemple">déforestation = dé- + forest + -ation.<br>« forest » rappelle la forêt. « dé- » dit ici que l'on enlève.<br>La déforestation, c'est le fait de détruire la forêt.</div>
      <div class="exemple">Cette chauve-souris est <strong>frugivore</strong> : elle mange des mangues et des bananes.<br>« frugi- » ressemble à fruit. « -vore » veut dire « qui mange ». La phrase parle de fruits.<br>Un animal frugivore mange des fruits. Un animal carnivore mange de la viande.</div>
      <h4>Écrire grâce à la famille</h4>
      <p>Un mot connu t'aide à en écrire un autre : <em>beau</em> aide à écrire <em>beauté</em> ; <em>lait</em> aide à écrire <em>laitage</em> ; <em>dent</em> aide à écrire <em>dentiste</em>. Les préfixes et les suffixes s'écrivent toujours de la même façon : <em>fillette, maisonnette</em> finissent par <strong>-ette</strong>.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Il faut un lien de sens. <em>Merci</em> n'est pas de la famille de <em>mer</em>.</li>
        <li>Le début d'un mot n'est pas toujours un préfixe : dans <em>image</em>, « im » n'est pas un préfixe.</li>
        <li>Le sens d'un mot peut changer avec le temps : <em>chaussette</em> vient de <em>chausse</em>, mais une chaussette n'est pas une petite chaussure.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Regrouper les mots d'une famille et trouver l'intrus.</li>
        <li>Repérer le radical, le préfixe et le suffixe.</li>
        <li>Comprendre un mot nouveau grâce à ses morceaux.</li>
      </ul>`},
    {id: "relations-mots-ce2", title: "Synonymes, contraires et niveaux de langue", content: `
      <h4>Les synonymes</h4>
      <div class="regle">Des <strong>synonymes</strong> ont un sens <strong>proche</strong> et sont de la même classe : content et joyeux ; une maison et une habitation ; finir et terminer.</div>
      <p>Ils servent à éviter les répétitions et à être plus précis.</p>
      <h4>Du plus faible au plus fort</h4>
      <p>Deux synonymes n'ont pas toujours la même force. On peut les ranger par <strong>intensité</strong>.</p>
      <div class="exemple">la crainte, puis la peur, puis l'épouvante<br>tiède, puis chaud, puis brûlant<br>content, puis heureux, puis fou de joie</div>
      <h4>Les contraires</h4>
      <p>Des <strong>contraires</strong> ont un sens <strong>opposé</strong> : grand et petit ; monter et descendre ; lentement et vite. On dit aussi <strong>antonymes</strong>.</p>
      <p>On fabrique parfois un contraire avec un préfixe : <em>possible, impossible ; faire, défaire ; adroit, maladroit</em>.</p>
      <h4>Du général au précis</h4>
      <p>Un mot <strong>générique</strong> est un mot-étiquette. Il regroupe d'autres mots, plus précis, appelés mots <strong>spécifiques</strong>.</p>
      <table><tr><th>Mot générique</th><th>Mot plus précis</th><th>Mots encore plus précis</th></tr>
        <tr><td>animal</td><td>chien</td><td>caniche, labrador</td></tr>
        <tr><td>aliment</td><td>fruit</td><td>pomme, poire, cerise</td></tr>
        <tr><td>objet</td><td>outil</td><td>marteau, scie, tournevis</td></tr></table>
      <h4>Éviter les répétitions</h4>
      <div class="exemple">Le lion avance. <strong>Le félin</strong> a faim. <strong>Il</strong> guette une gazelle. <strong>Le roi de la savane</strong> bondit. <strong>Le carnivore</strong> attrape sa proie.<br>Le félin, il, le roi de la savane, le carnivore : on parle toujours du lion.</div>
      <p>On peut aussi changer de formule : <em>poser une question, demander, interroger quelqu'un</em>.</p>
      <h4>Les niveaux de langue</h4>
      <p>On ne parle pas pareil à tout le monde. On choisit ses mots selon la situation.</p>
      <table><tr><th>Familier (avec ses copains)</th><th>Courant (en classe)</th><th>Soutenu (dans certains livres)</th></tr>
        <tr><td>un bouquin</td><td>un livre</td><td>un ouvrage</td></tr>
        <tr><td>une bagnole</td><td>une voiture</td><td>une automobile</td></tr>
        <tr><td>bouffer</td><td>manger</td><td>se restaurer</td></tr></table>
      <p>À l'école, à l'écrit, on utilise le niveau <strong>courant</strong>. Avec un adulte que tu ne connais pas, évite les mots familiers.</p>
      <div class="exemple">La même idée, trois façons de la dire :<br>familier : T'as vu ma bagnole ?<br>courant : Est-ce que tu as vu ma voiture ?<br>soutenu : Avez-vous vu mon automobile ?</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Un synonyme ou un contraire dépend du sens de la phrase : une lumière <em>douce</em> est le contraire d'une lumière <em>vive</em>, mais une peau <em>douce</em> est le contraire d'une peau <em>rugueuse</em>.</li>
        <li>Un nom n'est pas le synonyme d'un verbe.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Trouver un synonyme, un contraire, un mot générique.</li>
        <li>Ranger des synonymes par intensité.</li>
        <li>Reconnaître le niveau de langue d'un mot.</li>
      </ul>`},
    {id: "comprendre-texte-ce2", title: "La compréhension d'un texte", content: `
      <h4>Comprendre une histoire</h4>
      <p>Pose-toi ces questions : <strong>Qui ? Où ? Quand ? Que se passe-t-il ? Pourquoi ? Comment cela finit-il ?</strong></p>
      <p>Cherche aussi ce que les personnages <strong>ressentent</strong>, ce qu'ils <strong>veulent</strong> et <strong>pourquoi</strong> ils agissent ainsi.</p>
      <h4>De qui parle-t-on ?</h4>
      <p>Un personnage peut être nommé de plusieurs façons. Ce sont des <strong>reprises</strong>.</p>
      <div class="exemple">Un renard arrive. <strong>Il</strong> a faim. <strong>L'animal</strong> voit une poule et <strong>la</strong> suit.<br>Il, l'animal = le renard. la = la poule.</div>
      <h4>Lire entre les lignes</h4>
      <div class="regle">Le texte ne dit pas tout. Parfois, tu dois <strong>deviner avec des indices</strong>. On dit faire une <strong>inférence</strong>.</div>
      <div class="exemple">« L'enfant enfila ses bottes et prit son parapluie. »<br>Question : Quel temps fait-il ?<br>Indices : bottes, parapluie. Je sais qu'ils servent quand il pleut.<br>Réponse : Il pleut sûrement.</div>
      <h4>Quand tu ne comprends pas</h4>
      <ul>
        <li>Relis la phrase, puis le paragraphe. Continue un peu : la suite aide parfois.</li>
        <li>Cherche le sens du mot avec le contexte, avec ses morceaux (préfixe, suffixe) ou dans le dictionnaire.</li>
        <li>Vérifie qui est « il », « elle », « lui ». Choisis la réponse qui a du sens.</li>
        <li>Cherche des informations sur le sujet du texte.</li>
      </ul>
      <h4>Répondre à une question</h4>
      <p>1. Je lis la question. 2. Je retourne dans le texte. 3. Je souligne la preuve. 4. J'écris une phrase complète.</p>
      <h4>Exemple résolu</h4>
      <div class="exemple">Ce matin-là, le petit mousse se leva avant tout le monde. Il enfila son bonnet et ses gants. Sur le pont, il trouva le vieux capitaine. L'homme ne dormait plus depuis trois jours. Il regardait la mer sans parler. Soudain, un oiseau se posa sur le mât. « La terre est proche ! » cria le marin. Il dansait presque.</div>
      <ul>
        <li>Qui est « l'homme » et « le marin » ? C'est le capitaine.</li>
        <li>Quel temps fait-il ? Il fait froid. Indices : le bonnet, les gants.</li>
        <li>Que ressent le capitaine ? D'abord, il est inquiet : il ne dort plus. Ensuite, il est joyeux : il danse presque.</li>
        <li>Pourquoi l'oiseau est-il important ? Il montre que la terre n'est pas loin.</li>
        <li>Quel titre ? « L'oiseau sur le mât ».</li>
      </ul>
      <h4>Résumer et donner un titre</h4>
      <p>Pour résumer, garde seulement les événements importants, dans l'ordre. Un bon titre dit de quoi parle le texte, sans tout raconter. Dans un texte long, les <strong>paragraphes</strong> et les titres de <strong>chapitres</strong> t'aident.</p>
      <h4>Piège fréquent</h4>
      <p>Réponds avec le texte, pas avec ton avis.</p>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Lire seul et comprendre un texte d'une vingtaine de lignes.</li>
        <li>Dire qui fait quoi, où, quand et pourquoi.</li>
        <li>Trouver une information cachée et donner tes indices.</li>
      </ul>`},
    {id: "ecrire-texte-ce2", title: "L'écriture d'un texte", content: `
      <h4>Avant d'écrire</h4>
      <p>Pose-toi trois questions : <strong>Pour qui</strong> j'écris ? <strong>Quel texte</strong> ? <strong>Pour dire quoi</strong> ? Puis note tes idées sur un <strong>brouillon</strong> et mets-les dans l'ordre.</p>
      <h4>Écrire un récit d'une dizaine de lignes</h4>
      <ul>
        <li><strong>Le début</strong> : qui, où, quand.</li>
        <li><strong>Le problème</strong> : il se passe quelque chose.</li>
        <li><strong>Les actions</strong> : ce que font les personnages.</li>
        <li><strong>La fin</strong> : comment cela se termine.</li>
      </ul>
      <h4>Les connecteurs</h4>
      <p>Les <strong>connecteurs</strong> relient les idées.</p>
      <table><tr><th>Pour dire…</th><th>Mots utiles</th></tr>
        <tr><td>l'ordre, le temps</td><td>d'abord, ensuite, puis, soudain, pendant, enfin</td></tr>
        <tr><td>la cause</td><td>parce que, car</td></tr>
        <tr><td>la conséquence</td><td>donc, alors, par conséquent</td></tr>
        <tr><td>l'opposition</td><td>mais, pourtant</td></tr></table>
      <div class="exemple">Un matin, une petite tortue sort de sa maison. <strong>D'abord</strong>, elle mange une salade. <strong>Soudain</strong>, il pleut très fort. Elle a peur, <strong>mais</strong> elle porte son abri sur son dos. <strong>Alors</strong>, elle rentre la tête et elle attend. <strong>Enfin</strong>, le soleil revient.</div>
      <h4>Écrire un dialogue</h4>
      <p>J'écris un verbe de parole, deux-points, puis j'ouvre les guillemets. Je vais à la ligne quand un autre personnage parle.</p>
      <div class="exemple">La souris demande : « As-tu vu mon fromage ?<br>– Non, répond le chat. Cherche dans la cuisine. »</div>
      <h4>D'autres textes</h4>
      <ul>
        <li>Un <strong>message</strong> ou une <strong>lettre</strong> : la date, un bonjour, le message, une formule pour finir, la signature.</li>
        <li>Un <strong>texte documentaire</strong> : des informations vraies, rangées par idée.</li>
        <li>Un <strong>poème</strong> : des vers, des images, parfois des rimes.</li>
      </ul>
      <h4>Écrire un message ou une émotion</h4>
      <div class="exemple">Samedi 5 juin<br>Chère mamie,<br>Je suis très heureux. J'ai appris à nager ! Au début, j'avais peur de l'eau. Maintenant, je plonge.<br>À bientôt.<br>Ton petit-fils</div>
      <p>La lettre dit à qui on écrit, ce qui se passe et ce que l'on ressent.</p>
      <h4>Écrire en sciences ou en maths</h4>
      <ul>
        <li>Une <strong>question</strong> : Pourquoi le glaçon fond-il ?</li>
        <li>Une <strong>hypothèse</strong> est une réponse possible. On doit la vérifier : Je pense que le glaçon fond parce qu'il fait chaud.</li>
        <li>Une <strong>réponse</strong> est une phrase complète : Il reste 12 billes.</li>
      </ul>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Trop de « et puis » : change de connecteur ou fais une nouvelle phrase.</li>
        <li>Trop de répétitions : utilise un pronom ou un synonyme.</li>
        <li>Mélanger les temps : si tu racontes au présent, continue au présent.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Écrire un texte d'une dizaine de lignes qui a du sens.</li>
        <li>Utiliser des connecteurs et éviter les répétitions.</li>
        <li>Écrire un récit, un dialogue, un poème, un message, une question ou une hypothèse.</li>
      </ul>`},
    {id: "types-textes-ce2", title: "Les types et les genres de textes", content: `
      <h4>À quoi sert ce texte ?</h4>
      <div class="regle">Un texte <strong>narratif</strong> raconte une histoire. Un texte <strong>informatif</strong> donne des informations vraies. Un texte <strong>prescriptif</strong> dit ce qu'il faut faire.</div>
      <table><tr><th>Type</th><th>Exemples</th><th>Comment le reconnaître ?</th></tr>
        <tr><td>Narratif</td><td>conte, roman, fable</td><td>Des personnages, des lieux, des événements</td></tr>
        <tr><td>Informatif</td><td>documentaire, article</td><td>Un titre, des sous-titres, des photos avec une légende</td></tr>
        <tr><td>Prescriptif</td><td>recette, règle du jeu, notice</td><td>Une liste de matériel, des étapes, des verbes comme « mélangez »</td></tr></table>
      <h4>Un sujet, trois textes</h4>
      <div class="exemple">Narratif : Un soir, un petit hérisson perdit son chemin dans le jardin.<br>Informatif : Le hérisson est un mammifère. Son dos est couvert de piquants.<br>Prescriptif : Pour aider un hérisson, posez un tas de feuilles au fond du jardin.</div>
      <h4>Les genres de récits</h4>
      <ul>
        <li>Le <strong>conte</strong> : il commence souvent par « Il était une fois ». On y trouve de la magie.</li>
        <li>La <strong>fable</strong> : une petite histoire, souvent avec des animaux. Elle donne une leçon, la <strong>morale</strong>.</li>
        <li>Le récit <strong>policier</strong> : il y a un mystère, des indices et un enquêteur.</li>
        <li>Le récit d'<strong>aventure</strong> : le héros affronte des dangers, souvent pendant un voyage.</li>
      </ul>
      <h4>Le poème</h4>
      <p>Une ligne d'un poème est un <strong>vers</strong>. Un groupe de vers est une <strong>strophe</strong>. Deux vers <strong>riment</strong> quand ils finissent par le même son. Un poème n'a pas toujours de rimes.</p>
      <div class="exemple">La pluie danse sur le toit,<br>Elle chante rien que pour moi.<br>Le vent frappe à la fenêtre,<br>Il veut entrer, peut-être.<br>Cette strophe a quatre vers. « toit » rime avec « moi ». « fenêtre » rime avec « peut-être ».</div>
      <h4>Le théâtre</h4>
      <p>Une pièce de théâtre est écrite pour être <strong>jouée</strong>. Le nom du personnage est écrit avant ses paroles. Ses paroles sont une <strong>réplique</strong>. Les indications entre parenthèses ne se disent pas : elles aident à jouer.</p>
      <div class="exemple">LE ROI (en colère) : Qui a mangé mon gâteau ?<br>LA REINE : Ce n'est pas moi !</div>
      <h4>Lire un documentaire</h4>
      <p>1. Je lis le titre : il donne le sujet. 2. Je regarde les sous-titres : ils annoncent chaque partie. 3. Je regarde les images et les légendes. 4. Je lis le bon paragraphe. 5. Je dis ce que j'ai appris.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Un animal qui parle n'est pas dans un documentaire : c'est un récit.</li>
        <li>Une recette donne des informations, mais elle sert surtout à faire : elle est prescriptive.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Dire si un texte est narratif, informatif ou prescriptif.</li>
        <li>Reconnaître un conte, une fable, un récit policier, un récit d'aventure, un poème, une pièce de théâtre.</li>
        <li>Utiliser les titres, les sous-titres et les paragraphes.</li>
      </ul>`},
    {id: "culture-litteraire-ce2", title: "Les personnages et les grands auteurs", content: `
      <h4>Les personnages-types</h4>
      <div class="regle">Un <strong>personnage-type</strong> revient dans beaucoup d'histoires. Il a presque toujours le même caractère.</div>
      <table><tr><th>Personnage</th><th>Son caractère ou son rôle</th></tr>
        <tr><td>Le loup</td><td>Il est méchant et il a faim.</td></tr>
        <tr><td>Le renard</td><td>Il est rusé.</td></tr>
        <tr><td>L'ogre</td><td>Il est très grand et il mange les enfants.</td></tr>
        <tr><td>La fée</td><td>Elle aide souvent le héros avec sa magie.</td></tr>
        <tr><td>La sorcière</td><td>Elle jette de mauvais sorts.</td></tr>
        <tr><td>Le détective</td><td>Il cherche des indices et il trouve le coupable.</td></tr></table>
      <p>Parfois, un auteur s'amuse à tout changer : un loup gentil, une princesse courageuse qui sauve le prince.</p>
      <h4>Des auteurs et des histoires à connaître</h4>
      <table><tr><th>Auteur</th><th>Histoires</th></tr>
        <tr><td>Charles Perrault</td><td>Le Petit Chaperon rouge, Le Chat botté, Cendrillon</td></tr>
        <tr><td>Les frères Grimm</td><td>Blanche-Neige, Hansel et Gretel</td></tr>
        <tr><td>Hans Christian Andersen</td><td>La Petite Sirène, Le Vilain Petit Canard</td></tr>
        <tr><td>Marie-Catherine d'Aulnoy</td><td>L'Oiseau bleu, La Chatte blanche</td></tr>
        <tr><td>Jeanne-Marie Leprince de Beaumont</td><td>La Belle et la Bête</td></tr>
        <tr><td>Jean de La Fontaine</td><td>Des fables : Le Corbeau et le Renard, Le Lièvre et la Tortue</td></tr>
        <tr><td>Charles Dickens</td><td>Un chant de Noël</td></tr>
        <tr><td>Lewis Carroll</td><td>Alice au pays des merveilles</td></tr></table>
      <h4>La mythologie</h4>
      <p>La <strong>mythologie</strong> raconte des histoires très anciennes de dieux, de héros et de monstres. Chez les Grecs, <strong>Thésée</strong> combat le Minotaure dans le labyrinthe. <strong>Ulysse</strong> échappe au Cyclope grâce à une ruse.</p>
      <h4>Relier deux lectures</h4>
      <p>Compare les personnages, les lieux, les problèmes et les fins.</p>
      <div class="exemple">Le Petit Chaperon rouge existe chez Perrault et chez les frères Grimm. Chez Perrault, le loup mange la petite fille et l'histoire s'arrête. Chez les Grimm, un chasseur la sauve.<br>Même personnage, deux fins différentes.</div>
      <h4>Le carnet de lecteur</h4>
      <p>Après une lecture, note : le titre, l'auteur, les personnages, un court résumé, ton avis avec « parce que ».</p>
      <div class="exemple">J'ai aimé Le Lièvre et la Tortue parce que la tortue est lente, mais elle gagne la course.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>L'<strong>auteur</strong> écrit le livre. Le <strong>personnage</strong> vit dans l'histoire.</li>
        <li>« J'ai aimé » ne suffit pas : explique pourquoi.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Décrire un personnage-type et donner un exemple.</li>
        <li>Citer des histoires et leurs auteurs.</li>
        <li>Comparer deux histoires et donner ton avis.</li>
      </ul>`},
    {id: "mots-themes-ce2", title: "Les mots par thème", content: `
      <h4>Le champ lexical</h4>
      <div class="regle">Les mots qui parlent du même thème forment un <strong>champ lexical</strong>. On y trouve des noms, des verbes, des adjectifs et des expressions.</div>
      <h4>La forêt</h4>
      <ul>
        <li>une forêt <strong>dense</strong> ou <strong>épaisse</strong> : les arbres sont très serrés ;</li>
        <li>une forêt <strong>impénétrable</strong> : on ne peut pas y entrer ;</li>
        <li>la <strong>lisière</strong> : le bord de la forêt ;</li>
        <li><strong>défricher</strong> : enlever les arbres et les buissons pour cultiver ;</li>
        <li><strong>s'enfoncer</strong> dans la forêt : aller loin à l'intérieur.</li>
      </ul>
      <h4>Le caractère d'un personnage</h4>
      <table><tr><th>Mot</th><th>Sens</th></tr>
        <tr><td>irritable</td><td>qui se fâche vite</td></tr>
        <tr><td>placide</td><td>calme, qui ne s'énerve pas</td></tr>
        <tr><td>débonnaire</td><td>gentil, trop gentil parfois</td></tr>
        <tr><td>ambitieux</td><td>qui veut beaucoup réussir</td></tr>
        <tr><td>rusé</td><td>malin, habile pour tromper</td></tr></table>
      <h4>Les émotions</h4>
      <ul>
        <li>La peur : <em>avoir une peur bleue</em> (avoir très peur), <em>prendre ses jambes à son cou</em> (s'enfuir), <em>être pétrifié</em> (ne plus pouvoir bouger).</li>
        <li>La joie : <em>être ravi, sauter de joie, être aux anges</em> (être très heureux).</li>
        <li>La colère : <em>être furieux, voir rouge</em> (se mettre en colère).</li>
      </ul>
      <h4>La cuisine</h4>
      <p>Noms : <em>un ingrédient, une pincée de sel, un saladier</em>. Verbes : <em>éplucher</em> (enlever la peau), <em>mélanger, verser, mijoter</em> (cuire doucement).</p>
      <h4>Les mots des matières</h4>
      <p>En maths : <em>la somme</em> (résultat d'une addition), <em>la différence</em> (résultat d'une soustraction). En sciences : <em>observer, une expérience, une hypothèse</em>. En géographie : <em>un plan, une légende, un quartier</em>.</p>
      <h4>Le jeu des dix mots</h4>
      <p>Pars d'un mot. Trouve vite dix mots du même thème, de plusieurs classes.</p>
      <div class="exemple">forêt → arbre, lisière, sentier (noms) ; planter, défricher, s'enfoncer (verbes) ; dense, sombre, profond (adjectifs) ; silencieusement (adverbe)</div>
      <h4>Ton répertoire</h4>
      <p>Note chaque mot nouveau dans un carnet, par thème. Écris son sens et une phrase. Réutilise-le ensuite dans un texte.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Un champ lexical n'est pas une famille de mots. <em>forêt</em> et <em>arbre</em> ont le même thème, mais pas le même radical.</li>
        <li><em>Avoir une peur bleue</em> ne parle pas de la couleur : c'est le sens figuré.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Ranger des mots par thème ou par classe.</li>
        <li>Décrire un personnage avec des mots précis.</li>
        <li>Utiliser les mots appris dans tes phrases.</li>
      </ul>`},
    {id: "relire-copier-ce2", title: "La copie, la dictée et la relecture", content: `
      <h4>Bien copier</h4>
      <div class="regle">Copie par <strong>groupes de mots</strong>, pas lettre par lettre. Tu vas plus vite et tu fais moins d'erreurs.</div>
      <p>1. Je lis tout le texte. 2. Je lis un groupe de mots. 3. Je repère les difficultés : accents, lettres doubles, lettres muettes. 4. Je garde le groupe en tête et je l'écris. 5. Je vérifie avec le modèle.</p>
      <div class="exemple">Le petit renard / traverse la forêt / avant la nuit.<br>Je copie en trois fois.</div>
      <p>Respecte la <strong>mise en page</strong> : le titre, les retours à la ligne, les tirets, les lignes sautées. À la fin, cherche les mots oubliés. À la fin de l'année, tu dois copier une dizaine de lignes sans erreur.</p>
      <h4>Réussir une dictée</h4>
      <p>Écoute toute la phrase et pense à son sens. Écris. Puis réfléchis à chaque mot : est-ce un nom, un verbe, un adjectif, un adverbe ?</p>
      <div class="exemple">Les petites filles joyeuses chantent toujours.<br>filles : nom féminin pluriel, donc -s.<br>petites, joyeuses : adjectifs accordés avec « filles », donc féminin pluriel, -es.<br>chantent : verbe. Le sujet est « les petites filles joyeuses », donc « elles », donc -ent.<br>toujours : adverbe invariable. Son s est toujours là.</div>
      <h4>Écrire un mot inconnu</h4>
      <ul>
        <li>Cherche un mot de la même famille : <em>beau</em> aide à écrire <em>beauté</em>.</li>
        <li>Cherche un mot qui se ressemble : <em>maison, raison, saison</em>.</li>
        <li>Découpe le mot : <em>in + visible, re + faire</em>.</li>
        <li>Vérifie dans le dictionnaire, ton cahier ou les affichages.</li>
      </ul>
      <h4>Relire son texte : un contrôle à la fois</h4>
      <ul>
        <li><strong>Le sens</strong> : rien ne manque, tout est dans l'ordre.</li>
        <li><strong>Les phrases</strong> : majuscules et points.</li>
        <li><strong>Les verbes</strong> : je cherche le sujet de chaque verbe, puis j'accorde.</li>
        <li><strong>Les groupes nominaux</strong> : je vérifie le genre et le nombre.</li>
        <li><strong>Les mots</strong> : je vérifie les accents, les homophones et les mots difficiles.</li>
      </ul>
      <h4>Transformer une phrase</h4>
      <p>Change un seul élément. Puis corrige tout ce qui doit changer avec lui.</p>
      <div class="exemple">La petite fille veut boire un chocolat.<br>Au masculin pluriel : Les petits garçons veulent boire un chocolat.<br>Avec « je », au passé composé : J'ai voulu boire un chocolat.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Tout relire en une seule fois : on oublie des erreurs.</li>
        <li>Mettre -ent à un nom ou -s à un verbe avec « ils » : <em>les amis arrivent</em>.</li>
      </ul>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Copier sans erreur et respecter la mise en page.</li>
        <li>Expliquer pourquoi tu écris un mot ainsi.</li>
        <li>Relire et corriger ton texte avec méthode.</li>
      </ul>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["phrase-ce2","sujet-verbe-ce2","classes-mots-ce2","types-textes-ce2"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["verbe-accord-ce2","present-ce2","groupe-nominal-ce2","sens-mots-ce2"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["futur-ce2","homophones-ce2","familles-mots-ce2","mots-themes-ce2"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["imparfait-ce2","sons-lettres-ce2","comprendre-texte-ce2","culture-litteraire-ce2"]},
    {"id":"p5","label":"Période 5","dates":"Mai–Juin","themeIds":["passe-compose-ce2","relations-mots-ce2","ecrire-texte-ce2","relire-copier-ce2"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["phrase-ce2","sujet-verbe-ce2","classes-mots-ce2","types-textes-ce2","verbe-accord-ce2","present-ce2","groupe-nominal-ce2","sens-mots-ce2","futur-ce2","homophones-ce2","familles-mots-ce2","mots-themes-ce2","imparfait-ce2","sons-lettres-ce2","comprendre-texte-ce2","culture-litteraire-ce2","passe-compose-ce2","relations-mots-ce2","ecrire-texte-ce2","relire-copier-ce2"]}
  ]
};
