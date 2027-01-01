// Français CM1 (programme : BO n°16 du 17 avril 2025)
COURS["francais-cm1"] = {
  label: "Français CM1",
  shortLabel: "Français",
  icon: "📝",
  level: "CM1",
  color: "francais",
  cardClass: "francais-cm1",
  themeClass: "francais-theme",
  badgeClass: "badge-cm1",
  desc: "Grammaire · Conjugaison · Orthographe et vocabulaire · Littérature · Écriture",
  themes: [
    {id: "phrases-cm1", title: "Types et formes de phrases", content: `
      <h4>La phrase</h4>
      <p>Une phrase est une suite de mots qui a un sens. Elle commence par une <strong>majuscule</strong> et finit par un <strong>point</strong> (. ? ! …). Une <strong>phrase simple</strong> contient un seul verbe conjugué.</p>
      <h4>Les trois types de phrases</h4>
      <p>Le type dépend de ce que veut faire celui qui parle. Une phrase a toujours un type, et un seul.</p>
      <table><tr><th>Type</th><th>À quoi il sert</th><th>Exemple</th></tr>
        <tr><td><strong>Déclarative</strong></td><td>donner une information, raconter</td><td>Le train arrive à midi.</td></tr>
        <tr><td><strong>Interrogative</strong></td><td>poser une question</td><td>Le train arrive-t-il à midi ?</td></tr>
        <tr><td><strong>Impérative</strong> (ou injonctive)</td><td>donner un ordre, un conseil, une consigne</td><td>Prends le train de midi.</td></tr>
      </table>
      <h4>Les formes : négative et exclamative</h4>
      <p>Une forme s'ajoute au type.</p>
      <ul>
        <li><strong>Forme négative</strong> (le contraire de la forme affirmative) : le verbe est encadré par deux mots : ne … pas, ne … plus, ne … jamais, ne … rien. Devant une voyelle ou un h muet, « ne » devient <strong>n'</strong>. <em>Il n'écoute jamais.</em></li>
        <li><strong>Forme exclamative</strong> : elle montre une émotion (joie, surprise, colère). Elle finit par un point d'exclamation. <em>Comme ce gâteau est bon ! Quelle belle journée !</em></li>
      </ul>
      <div class="exemple">« Ne cours pas dans le couloir ! » : type impératif, formes négative et exclamative.</div>
      <h4>L'effet dans un texte</h4>
      <ul>
        <li>Une <strong>déclarative</strong> informe ou fait avancer l'histoire.</li>
        <li>Une <strong>interrogative</strong> fait réfléchir le lecteur ou crée du suspense : <em>Qui a ouvert la porte ?</em></li>
        <li>Une <strong>impérative</strong> guide le lecteur (recette, règle du jeu) ou montre qu'un personnage commande.</li>
        <li>La forme <strong>exclamative</strong> fait sentir l'émotion d'un personnage. La forme <strong>négative</strong> refuse, interdit ou dit ce qui manque.</li>
      </ul>
      <h4>Quatre façons de poser une question</h4>
      <ul>
        <li><strong>Inversion du sujet</strong> : Comprenez-vous ? Le verbe et le pronom sont reliés par un trait d'union.</li>
        <li><strong>Est-ce que</strong> : Est-ce que vous comprenez ?</li>
        <li><strong>Intonation montante</strong>, surtout à l'oral : Vous comprenez ?</li>
        <li><strong>Mot interrogatif</strong> (qui, que, où, quand, comment, pourquoi, combien) : Où allez-vous ?</li>
      </ul>
      <p>Le point d'interrogation est toujours obligatoire à l'écrit. Quand le verbe finit par une voyelle et que le pronom est il, elle ou on, on ajoute un <strong>-t-</strong> : <em>Mange-t-il des fruits ?</em></p>
      <p>Au passé composé, c'est l'auxiliaire qui passe devant le pronom : <em>Avez-vous compris ?</em></p>
      <h4>Transformer une phrase</h4>
      <p>Méthode : 1) je cherche le verbe conjugué ; 2) je change l'ordre des mots ou j'ajoute les mots utiles ; 3) je vérifie la ponctuation.</p>
      <div class="exemple">Départ : Tu fermes la porte.<br>Interrogative : Fermes-tu la porte ?<br>Impérative : Ferme la porte.<br>Négative : Tu ne fermes pas la porte.<br>Exclamative : Comme tu fermes bien la porte !</div>
      <p>Dans la phrase impérative, le sujet n'est pas écrit. Quand on parle à une seule personne, les verbes en -er n'ont pas de -s : <em>Tu chantes. Chante !</em></p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>À l'oral, on oublie souvent « ne ». À l'écrit, il faut les deux mots : <em>Je <strong>ne</strong> sais <strong>pas</strong>.</em></li>
        <li>Après une négation, « un, une, des » deviennent souvent « de » : <em>J'ai un chat. Je n'ai pas de chat.</em></li>
        <li>L'exclamative est une <strong>forme</strong>, pas un quatrième type.</li>
      </ul>
      <div class="regle">🔑 Une phrase a un seul type : déclaratif, interrogatif ou impératif. Elle peut en plus être à la forme négative, à la forme exclamative, ou aux deux.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Reconnaître le type et la forme d'une phrase, et dire l'effet produit.</li>
        <li>Passer d'un type ou d'une forme à l'autre, à l'oral et à l'écrit.</li>
        <li>Poser la même question de plusieurs façons.</li>
      </ul>`},
    {id: "classes-cm1", title: "Classes de mots : nature et fonction", content: `
      <h4>Nature et fonction : deux choses différentes</h4>
      <ul>
        <li>La <strong>nature</strong> (ou classe grammaticale) dit <strong>ce qu'est</strong> le mot. Le dictionnaire la donne. En général, elle ne change pas d'une phrase à l'autre.</li>
        <li>La <strong>fonction</strong> dit <strong>le rôle</strong> du mot ou du groupe dans la phrase. Elle peut changer.</li>
      </ul>
      <div class="exemple">Le chat dort. « Le chat » est un groupe nominal (nature), sujet de « dort » (fonction).<br>Je caresse le chat. « Le chat » est encore un groupe nominal, mais il est maintenant complément d'objet direct (fonction).</div>
      <h4>Les mots variables</h4>
      <p>Leur écriture change selon le genre, le nombre, la personne ou le temps.</p>
      <table><tr><th>Classe</th><th>À quoi la reconnaître</th><th>Varie en</th><th>Exemples</th></tr>
        <tr><td><strong>Nom</strong></td><td>nomme une personne, un animal, une chose, une idée</td><td>nombre, parfois genre</td><td>fille, chien, Lyon, courage</td></tr>
        <tr><td><strong>Déterminant</strong></td><td>placé avant le nom</td><td>genre et nombre</td><td>le, une, mes, cette</td></tr>
        <tr><td><strong>Adjectif</strong></td><td>dit comment est le nom</td><td>genre et nombre</td><td>petit, rouge, calme</td></tr>
        <tr><td><strong>Pronom personnel</strong></td><td>désigne celui qui parle ou remplace un groupe nominal</td><td>personne, nombre, parfois genre</td><td>je, elle, les, lui</td></tr>
        <tr><td><strong>Verbe</strong></td><td>dit une action ou un état ; se conjugue</td><td>personne, nombre et temps</td><td>courir, être</td></tr>
      </table>
      <h4>Les déterminants à connaître</h4>
      <ul>
        <li><strong>Articles définis</strong> : le, la, l', les. Ils désignent quelque chose de précis : <em>la clé de la maison</em>.</li>
        <li><strong>Articles indéfinis</strong> : un, une, des. On ne sait pas précisément lequel : <em>une clé</em>.</li>
        <li><strong>Déterminants possessifs</strong> : mon, ton, son, ma, ta, sa, mes, tes, ses, notre, votre, leur, nos, vos, leurs. Ils disent à qui c'est.</li>
        <li><strong>Déterminants démonstratifs</strong> : ce, cet, cette, ces. Ils montrent : <em>ce livre, cet arbre</em>.</li>
      </ul>
      <p>Devant un nom féminin qui commence par une voyelle ou un h muet, on dit mon, ton, son : <em>mon amie, son histoire</em>. Devant un nom masculin de ce type, on écrit cet : <em>cet homme</em>.</p>
      <h4>Les mots invariables</h4>
      <p>Ils s'écrivent toujours de la même façon.</p>
      <ul>
        <li><strong>Conjonctions de coordination</strong> : mais, ou, et, donc, or, ni, car. Elles relient deux mots ou deux groupes qui ont le même rôle. <em>Une pomme <strong>et</strong> une poire.</em></li>
        <li><strong>Adverbes</strong>. Ils précisent souvent le verbe ou l'adjectif : <ul>
          <li>temps : hier, aujourd'hui, demain, souvent, toujours, jamais ;</li>
          <li>lieu : ici, là, dehors, loin, partout ;</li>
          <li>manière : bien, mal, vite, doucement, lentement ;</li>
          <li>quantité : très, trop, peu, beaucoup, assez ;</li>
          <li>négation : ne … pas, ne … plus.</li></ul></li>
      </ul>
      <h4>Trouver la classe d'un mot : méthode</h4>
      <p>1) Le mot se conjugue-t-il ? C'est un verbe. 2) Puis-je mettre « un » ou « une » devant ? C'est un nom. 3) Puis-je le remplacer par un mot dont je connais la classe ? Il est de la même classe.</p>
      <div class="exemple">Cette jeune fille court très vite.<br>Cette : déterminant démonstratif. jeune : adjectif. fille : nom. court : verbe. très, vite : adverbes.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Un même mot peut avoir deux natures : <em>La <strong>ferme</strong> est grande</em> (nom). <em>Je <strong>ferme</strong> la porte</em> (verbe).</li>
        <li>« Leur » devant un nom est un déterminant ; devant un verbe, c'est un pronom invariable : <em>leurs livres ; je leur parle</em>.</li>
        <li>Un adverbe ne prend jamais de -s du pluriel : <em>Ils courent vite.</em></li>
      </ul>
      <div class="regle">🔑 Nature : qu'est-ce que c'est ? Fonction : à quoi ça sert dans cette phrase ?</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Nommer la classe d'un mot et dire s'il est variable ou invariable.</li>
        <li>Classer les déterminants ; reconnaître conjonctions de coordination et adverbes.</li>
        <li>Ne pas confondre nature et fonction.</li>
      </ul>`},
    {id: "sujet-verbe-cm1", title: "Le verbe, le sujet et leur accord", content: `
      <h4>Trouver le verbe conjugué</h4>
      <p>Le verbe est le mot qui <strong>change</strong> quand on change le temps ou la personne. Trois manipulations pour le trouver :</p>
      <ul>
        <li>changer le temps : <em>Léna <strong>joue</strong>. Hier, Léna <strong>jouait</strong>.</em></li>
        <li>changer la personne : <em>Nous <strong>jouons</strong>.</em></li>
        <li>encadrer par la négation : <em>Léna <strong>ne</strong> joue <strong>pas</strong>.</em></li>
      </ul>
      <p>On le nomme par son <strong>infinitif</strong> : jouait vient de « jouer ».</p>
      <h4>Trouver le groupe sujet</h4>
      <p>Le <strong>sujet</strong> dit de qui ou de quoi on parle. C'est lui qui commande l'accord du verbe. On ne peut pas le supprimer. Pour le trouver, on l'encadre avec <strong>« c'est … qui »</strong> (ou « ce sont … qui »).</p>
      <div class="exemple">Les joueurs de l'équipe rangent le matériel.<br><strong>Ce sont</strong> les joueurs de l'équipe <strong>qui</strong> rangent le matériel. Le sujet est « les joueurs de l'équipe ».</div>
      <h4>Les différents sujets</h4>
      <ul>
        <li>un <strong>pronom personnel</strong> : je, tu, il, elle, on, nous, vous, ils, elles. <em>Vous chantez.</em></li>
        <li>un <strong>nom propre</strong> : <em>Paris brille la nuit.</em></li>
        <li>un <strong>groupe nominal</strong> : <em>Le petit chien aboie.</em></li>
        <li><strong>plusieurs noms</strong> ou groupes reliés par « et » ou par une virgule : <em>Le lion, le tigre et la panthère chassent.</em></li>
      </ul>
      <h4>L'accord du verbe</h4>
      <p>Le verbe s'accorde avec son sujet en <strong>personne</strong> et en <strong>nombre</strong>. Méthode :</p>
      <ul>
        <li>1. Je repère le verbe conjugué.</li>
        <li>2. Je trouve le sujet avec « c'est … qui ».</li>
        <li>3. Dans un groupe, je cherche le <strong>nom noyau</strong> : c'est le mot principal, celui qu'on ne peut pas enlever.</li>
        <li>4. Je remplace le sujet par un pronom : il, elle, ils, elles, nous, vous.</li>
        <li>5. J'écris la terminaison du verbe.</li>
      </ul>
      <div class="exemple">Les fleurs du jardin (sentir) bon. Nom noyau : « fleurs », pluriel. Elles sentent bon. On écrit : Les fleurs du jardin <strong>sentent</strong> bon.</div>
      <h4>Plusieurs sujets</h4>
      <table><tr><th>Sujets</th><th>Pronom</th><th>Exemple</th></tr>
        <tr><td>deux noms au singulier</td><td>ils ou elles</td><td>Mon frère et ma sœur jouent.</td></tr>
        <tr><td>… et moi</td><td>nous</td><td>Nina et moi jouons.</td></tr>
        <tr><td>… et toi</td><td>vous</td><td>Nina et toi jouez.</td></tr>
      </table>
      <h4>Transformer une phrase : toute la chaîne change</h4>
      <p>Quand tu changes le sujet, vérifie le verbe, puis les mots qui s'accordent avec le sujet. Avec l'auxiliaire être, le participe passé s'accorde aussi.</p>
      <div class="exemple">La petite fille joue. Les petite<strong>s</strong> fille<strong>s</strong> joue<strong>nt</strong>.<br>Mon voisin est arrivé. Me<strong>s</strong> voisine<strong>s</strong> <strong>sont</strong> arrivé<strong>es</strong>.<br>Je change le temps : Les petites filles <strong>jouaient</strong>. Les petites filles <strong>joueront</strong>. Le sujet ne change pas, la personne non plus.</div>
      <h4>Les marques de personne</h4>
      <p>Elles se répètent à presque tous les temps : <strong>-s</strong> avec tu, <strong>-ons</strong> avec nous, <strong>-ez</strong> avec vous, <strong>-nt</strong> avec ils et elles. Attention à tu peux, tu veux (-x) et à vous êtes, vous faites, vous dites.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Le pluriel du nom et celui du verbe ne se marquent pas pareil : <em>une élève, des élève<strong>s</strong></em> (nom) ; <em>il élève, elles élève<strong>nt</strong></em> (verbe).</li>
        <li>Le nom le plus proche du verbe n'est pas toujours le noyau : <em>Le chien de mes voisins aboi<strong>e</strong>.</em></li>
        <li>Un pronom peut se glisser entre le sujet et le verbe : <em>Il les regard<strong>e</strong>.</em> Le sujet est « il ».</li>
        <li>« On » et « tout le monde » demandent le singulier : <em>On part. Tout le monde rit.</em></li>
      </ul>
      <div class="regle">🔑 Je cherche « qui commande le verbe ? » avec « c'est … qui », puis je remplace par un pronom. La terminaison suit.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Identifier le verbe conjugué et donner son infinitif.</li>
        <li>Délimiter le groupe sujet et trouver son nom noyau.</li>
        <li>Accorder le verbe et expliquer ton accord.</li>
      </ul>`},
    {id: "groupe-nominal-cm1", title: "Le groupe nominal et l'adjectif épithète", content: `
      <h4>Qu'est-ce qu'un groupe nominal ?</h4>
      <p>Un <strong>groupe nominal</strong> (GN) est un groupe de mots organisé autour d'un <strong>nom</strong>. Ce nom principal s'appelle le <strong>nom noyau</strong>.</p>
      <p>Le GN minimal contient deux mots : <strong>déterminant + nom</strong> (le chat, une maison, mes amis).</p>
      <h4>Nom commun et nom propre</h4>
      <ul>
        <li>Le <strong>nom commun</strong> désigne un être ou une chose en général. Il a presque toujours un déterminant : <em>un fleuve, la joie</em>.</li>
        <li>Le <strong>nom propre</strong> désigne un être ou un lieu unique. Il prend une majuscule : <em>la Loire, Marseille</em>. Il peut former un groupe à lui seul.</li>
      </ul>
      <h4>Les trois constructions à reconnaître</h4>
      <table><tr><th>Construction</th><th>Exemples</th></tr>
        <tr><td>déterminant + nom</td><td>un vélo ; ces nuages</td></tr>
        <tr><td>déterminant + nom + adjectif</td><td>un vélo rouge ; ces nuages gris</td></tr>
        <tr><td>déterminant + adjectif + nom</td><td>un vieux vélo ; ces gros nuages</td></tr>
      </table>
      <p>On peut aussi mettre un adjectif de chaque côté : <em>un vieux vélo rouge</em>.</p>
      <h4>L'adjectif épithète</h4>
      <p>L'adjectif précise comment est le nom : sa couleur, sa taille, sa forme, son caractère. Quand il est <strong>dans le groupe nominal</strong>, à côté du nom, sa <strong>fonction</strong> est <strong>épithète</strong> du nom.</p>
      <div class="exemple">Un renard rusé traverse la forêt sombre.<br>« rusé » : adjectif (nature), épithète du nom « renard » (fonction).<br>« sombre » : adjectif (nature), épithète du nom « forêt » (fonction).</div>
      <p>L'adjectif épithète peut être supprimé. La phrase reste correcte, mais elle est moins précise : <em>Un renard traverse la forêt.</em></p>
      <h4>Trouver le nom noyau : méthode</h4>
      <ul>
        <li>1. Je repère le groupe nominal avec son déterminant.</li>
        <li>2. J'enlève les mots qu'on peut supprimer (les adjectifs).</li>
        <li>3. Le nom qui reste avec son déterminant est le noyau.</li>
      </ul>
      <div class="exemple">« cette immense tour grise » : j'enlève « immense » et « grise ». Il reste « cette tour ». Le nom noyau est <strong>tour</strong>.</div>
      <p>Le nom noyau donne son genre et son nombre à tout le groupe. « Tour » est féminin singulier : on écrit donc « cette » et « grise ».</p>
      <h4>À quoi sert un groupe nominal ?</h4>
      <p>Le GN peut avoir plusieurs fonctions dans la phrase : sujet, complément d'objet ou groupe circonstanciel.</p>
      <div class="exemple"><strong>Le petit garçon</strong> mange <strong>une tarte tiède</strong>.<br>« Le petit garçon » est sujet. « Une tarte tiède » est complément d'objet direct.</div>
      <h4>Enrichir un groupe nominal</h4>
      <p>Pour rendre un texte plus précis, ajoute un adjectif bien choisi. <em>Un château</em> peut devenir <em>un château abandonné</em> ou <em>un somptueux château</em>. Le lecteur n'imagine pas la même chose.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>La place de l'adjectif peut changer le sens : <em>un grand homme</em> (un homme célèbre), <em>un homme grand</em> (de haute taille).</li>
        <li>Certains mots peuvent être nom ou adjectif : <em>un <strong>petit</strong> chat</em> (adjectif) ; <em>le <strong>petit</strong> dort</em> (nom).</li>
        <li>« Les » et « la » devant un verbe ne sont pas des déterminants : dans <em>je la vois</em>, « la » est un pronom.</li>
      </ul>
      <div class="regle">🔑 GN = déterminant + nom noyau, avec ou sans adjectif. L'adjectif placé dans le GN est épithète du nom.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Repérer les groupes nominaux d'une phrase simple.</li>
        <li>Nommer chaque élément du groupe et trouver le nom noyau.</li>
        <li>Reconnaître un adjectif épithète et enrichir un GN.</li>
      </ul>`},
    {id: "accord-gn-cm1", title: "Les accords dans le groupe nominal", content: `
      <h4>La chaîne d'accords</h4>
      <p>Dans un groupe nominal, le <strong>nom noyau</strong> commande. Le déterminant et l'adjectif prennent son <strong>genre</strong> (masculin ou féminin) et son <strong>nombre</strong> (singulier ou pluriel).</p>
      <div class="exemple">le petit ours brun ; la petite ourse brune<br>les petits ours bruns ; les petites ourses brunes</div>
      <p>Méthode : 1) je trouve le nom noyau ; 2) je dis son genre et son nombre ; 3) je trace une flèche du nom vers le déterminant et vers chaque adjectif ; 4) j'écris les marques.</p>
      <h4>Le féminin des adjectifs et des noms</h4>
      <p>En général, on ajoute un <strong>-e</strong> : <em>grand, grande ; un ami, une amie</em>. Si le mot finit déjà par -e, il ne change pas : <em>calme, rouge</em>.</p>
      <table><tr><th>Changement</th><th>Masculin</th><th>Féminin</th></tr>
        <tr><td>consonne doublée</td><td>bon, gros, gentil, chien</td><td>bonne, grosse, gentille, chienne</td></tr>
        <tr><td>-er donne -ère</td><td>léger, boulanger</td><td>légère, boulangère</td></tr>
        <tr><td>-eux donne -euse</td><td>heureux</td><td>heureuse</td></tr>
        <tr><td>-f donne -ve</td><td>neuf, sportif</td><td>neuve, sportive</td></tr>
        <tr><td>-eur donne -euse</td><td>danseur, menteur</td><td>danseuse, menteuse</td></tr>
        <tr><td>-teur donne souvent -trice</td><td>agriculteur, directeur</td><td>agricultrice, directrice</td></tr>
        <tr><td>à apprendre</td><td>beau, nouveau, vieux, blanc, doux, sec, long</td><td>belle, nouvelle, vieille, blanche, douce, sèche, longue</td></tr>
      </table>
      <h4>Le pluriel</h4>
      <p>En général, on ajoute un <strong>-s</strong> : <em>un chat noir, des chats noirs</em>.</p>
      <ul>
        <li>Mots en <strong>-s, -x, -z</strong> : ils ne changent pas. <em>une souris, des souris ; un nez, des nez ; un homme heureux, des hommes heureux</em>.</li>
        <li>Mots en <strong>-eau, -au, -eu</strong> : on ajoute <strong>-x</strong>. <em>des gâteaux, des tuyaux, des jeux, de beaux livres</em>. Exceptions : des pneus, des yeux bleus.</li>
        <li>Mots en <strong>-al</strong> : <strong>-aux</strong>. <em>un journal régional, des journaux régionaux</em>. Exceptions : des bals, des carnavals, des festivals.</li>
        <li>Mots en <strong>-ou</strong> : -s. Sept exceptions en -x : bijoux, cailloux, choux, genoux, hiboux, joujoux, poux.</li>
        <li>Mots en <strong>-ail</strong> : -s (des détails). Mais un travail, des travaux ; un vitrail, des vitraux.</li>
      </ul>
      <h4>Les variations des déterminants</h4>
      <table><tr><th>Masculin singulier</th><th>Féminin singulier</th><th>Pluriel</th></tr>
        <tr><td>le, l'</td><td>la, l'</td><td>les</td></tr>
        <tr><td>un</td><td>une</td><td>des</td></tr>
        <tr><td>mon, ton, son</td><td>ma, ta, sa</td><td>mes, tes, ses</td></tr>
        <tr><td>ce, cet</td><td>cette</td><td>ces</td></tr>
        <tr><td>notre, votre, leur</td><td>notre, votre, leur</td><td>nos, vos, leurs</td></tr>
      </table>
      <h4>Transformer un groupe dans une phrase</h4>
      <p>Si le groupe est sujet, le verbe change aussi.</p>
      <div class="exemple">Du singulier au pluriel : Un cheval noir galope. De<strong>s</strong> chev<strong>aux</strong> noir<strong>s</strong> galope<strong>nt</strong>.<br>Du masculin au féminin : Le nouveau directeur parle. L<strong>a</strong> nouve<strong>lle</strong> direct<strong>rice</strong> parle.</div>
      <p>Je justifie : « noirs » prend un -s, car il s'accorde avec « chevaux », nom masculin pluriel.</p>
      <h4>Exemple résolu</h4>
      <div class="exemple">Accorde : (ce) (vieux) maisons (blanc).<br>Nom noyau : « maisons », féminin pluriel. Réponse : <strong>ces vieilles maisons blanches</strong>.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>L'accord ne s'entend pas toujours : <em>des amis fidèles</em>. Il faut y penser en relisant.</li>
        <li>L'adjectif placé avant le nom s'accorde aussi : <em>de <strong>jolies</strong> fleurs</em>.</li>
        <li>« Plusieurs », « quatre », « dix » annoncent un pluriel, mais « quatre » ne prend jamais de -s : <em>quatre grands arbres</em>.</li>
        <li>Ne mets pas -nt à un nom ou à un adjectif : -nt est la marque du verbe.</li>
      </ul>
      <div class="regle">🔑 Le nom noyau donne son genre et son nombre au déterminant et à tous les adjectifs du groupe.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Accorder tous les mots d'un groupe nominal et justifier chaque marque.</li>
        <li>Former le féminin et le pluriel des noms et des adjectifs courants.</li>
        <li>Choisir le bon déterminant.</li>
      </ul>`},
    {id: "complements-cm1", title: "Les compléments : COD, COI et groupes circonstanciels", content: `
      <h4>Deux sortes de compléments</h4>
      <p>Autour du sujet et du verbe, une phrase peut avoir des compléments.</p>
      <table><tr><th></th><th>Complément d'objet</th><th>Groupe circonstanciel</th></tr>
        <tr><td>Rôle</td><td>complète le verbe</td><td>précise où, quand, comment, pourquoi…</td></tr>
        <tr><td>Peut-on le supprimer ?</td><td>non, en général</td><td>oui</td></tr>
        <tr><td>Peut-on le déplacer ?</td><td>non</td><td>oui, souvent en début de phrase</td></tr>
        <tr><td>Peut-on le remplacer par un pronom ?</td><td>oui : le, la, les, lui, leur…</td><td>pas avec ces pronoms</td></tr>
      </table>
      <div class="exemple">Chaque matin, le facteur distribue le courrier.<br>« Chaque matin » : je peux le supprimer et le déplacer (Le facteur distribue le courrier chaque matin). C'est un <strong>groupe circonstanciel</strong>.<br>« le courrier » : je ne peux ni le supprimer ni le déplacer. Je peux dire « il <strong>le</strong> distribue ». C'est un <strong>complément d'objet</strong>.</div>
      <p>En CM1, tu dois reconnaître un groupe circonstanciel. Tu n'as pas besoin de dire si c'est un complément de temps, de lieu ou de cause : tu l'apprendras en CM2.</p>
      <h4>Le complément d'objet direct (COD)</h4>
      <p>Il est relié <strong>directement</strong> au verbe, sans petit mot entre les deux. Il répond souvent à la question « verbe + qui ? » ou « verbe + quoi ? ».</p>
      <div class="exemple">La fillette dessine un château. Elle dessine quoi ? « un château » : COD du verbe « dessiner ».<br>Je remplace par un pronom : elle <strong>le</strong> dessine.</div>
      <h4>Le complément d'objet indirect (COI)</h4>
      <p>Il est relié au verbe par un petit mot : <strong>à</strong> (au, aux) ou <strong>de</strong> (du, des, d'). Il répond à « à qui ? à quoi ? de qui ? de quoi ? ».</p>
      <div class="exemple">Le maître parle aux élèves. Il parle à qui ? « aux élèves » : COI du verbe « parler ». Il <strong>leur</strong> parle.<br>Je me souviens de ce voyage. Je me souviens de quoi ? « de ce voyage » : COI.</div>
      <h4>Les cinq manipulations</h4>
      <ul>
        <li><strong>Supprimer</strong> (suppression ou effacement) : la phrase reste-t-elle correcte ?</li>
        <li><strong>Déplacer</strong> (déplacement) : le groupe peut-il changer de place ?</li>
        <li><strong>Remplacer</strong> (remplacement ou substitution) : par quel pronom ?</li>
        <li><strong>Ajouter</strong> (ajout ou addition) : je complète la phrase avec un groupe circonstanciel.</li>
        <li><strong>Encadrer</strong> (encadrement) : « c'est … qui » montre le sujet ; « c'est … que » montre un complément.</li>
      </ul>
      <p>Ces manipulations servent aussi à améliorer un texte : <em>Le lion rugit. La nuit, le vieux lion rugit dans la savane.</em></p>
      <h4>Analyser une phrase : méthode</h4>
      <p>1) Je souligne le verbe conjugué. 2) Je cherche le sujet avec « c'est … qui ». 3) J'essaie de déplacer et de supprimer les autres groupes : ceux qui bougent sont circonstanciels. 4) Je regarde ce qui reste : sans petit mot, c'est un COD ; avec à ou de, c'est un COI.</p>
      <div class="exemple">Dans le parc, les enfants lancent un ballon.<br>Verbe : lancent. Sujet : les enfants. Groupe circonstanciel : dans le parc. COD : un ballon.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>« Des » n'annonce pas toujours un COI : <em>Je mange des cerises</em>. On mange quoi ? « des cerises » est COD.</li>
        <li>La question « quoi ? » ne suffit pas. Vérifie avec un pronom et avec le déplacement.</li>
        <li>« À » peut aussi commencer un groupe circonstanciel : <em>À midi, nous mangeons.</em> On peut le déplacer et le supprimer.</li>
      </ul>
      <div class="regle">🔑 Circonstanciel : je peux le supprimer et le déplacer. COD : relié directement au verbe. COI : relié au verbe par à ou de.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Distinguer complément d'objet et groupe circonstanciel grâce aux manipulations.</li>
        <li>Distinguer COD et COI dans une phrase simple.</li>
        <li>Enrichir une phrase avec un groupe circonstanciel.</li>
      </ul>`},
    {id: "pronoms-cm1", title: "Les pronoms personnels", content: `
      <h4>À quoi sert un pronom personnel ?</h4>
      <ul>
        <li>À désigner celui qui parle (<strong>je, nous</strong>) ou celui à qui l'on parle (<strong>tu, vous</strong>).</li>
        <li>À <strong>remplacer un groupe nominal</strong> déjà nommé, pour éviter de le répéter (<strong>il, elle, ils, elles, le, la, les, lui, leur</strong>).</li>
      </ul>
      <div class="exemple">La tortue avance. La tortue cherche de l'eau.<br>La tortue avance. <strong>Elle</strong> cherche de l'eau.</div>
      <h4>Pronoms sujets et pronoms compléments</h4>
      <table><tr><th>Personne</th><th>Sujet</th><th>Complément</th></tr>
        <tr><td>1re du singulier</td><td>je, j'</td><td>me, m'</td></tr>
        <tr><td>2e du singulier</td><td>tu</td><td>te, t'</td></tr>
        <tr><td>3e du singulier</td><td>il, elle, on</td><td>le, la, l', lui</td></tr>
        <tr><td>1re du pluriel</td><td>nous</td><td>nous</td></tr>
        <tr><td>2e du pluriel</td><td>vous</td><td>vous</td></tr>
        <tr><td>3e du pluriel</td><td>ils, elles</td><td>les, leur</td></tr>
      </table>
      <p>Le pronom <strong>sujet</strong> commande l'accord du verbe. Le pronom <strong>complément</strong> se place en général <strong>juste avant le verbe</strong>, mais il ne commande pas son accord.</p>
      <div class="exemple">Le chien garde les moutons. Il <strong>les</strong> garde.<br>« Il » est sujet : le verbe reste au singulier. « les » est complément.</div>
      <h4>Remplacer un groupe sujet</h4>
      <p>Je regarde le genre et le nombre du nom noyau.</p>
      <ul>
        <li>Mes cousines arrivent : féminin pluriel, donc <strong>elles</strong> arrivent.</li>
        <li>Le bateau et la barque flottent : s'il y a au moins un masculin, on met <strong>ils</strong>.</li>
      </ul>
      <h4>Remplacer un complément d'objet</h4>
      <table><tr><th>Groupe remplacé</th><th>Pronom</th><th>Exemple</th></tr>
        <tr><td>COD masculin singulier</td><td>le ou l'</td><td>Je lis ce livre. Je le lis.</td></tr>
        <tr><td>COD féminin singulier</td><td>la ou l'</td><td>J'écoute la radio. Je l'écoute.</td></tr>
        <tr><td>COD pluriel</td><td>les</td><td>Il range ses jouets. Il les range.</td></tr>
        <tr><td>COI avec « à », une personne</td><td>lui</td><td>Je réponds à Nora. Je lui réponds.</td></tr>
        <tr><td>COI avec « à », plusieurs personnes</td><td>leur</td><td>Je réponds à mes amis. Je leur réponds.</td></tr>
      </table>
      <p>Méthode : 1) je repère le complément ; 2) je regarde s'il est direct ou introduit par « à » ; 3) je choisis le pronom ; 4) je le place devant le verbe.</p>
      <h4>Pronom ou déterminant ?</h4>
      <p>Le, la, l', les, leur existent dans les deux classes. Regarde le mot qui suit.</p>
      <ul>
        <li>Devant un <strong>nom</strong> (ou un adjectif suivi d'un nom) : déterminant. <em>La porte grince.</em></li>
        <li>Devant un <strong>verbe</strong> : pronom. <em>Je la ferme.</em></li>
      </ul>
      <h4>Savoir de qui on parle</h4>
      <p>Quand tu lis, demande-toi toujours qui se cache derrière « il », « elle » ou « les ». Quand tu écris, vérifie que ton lecteur peut le deviner.</p>
      <div class="exemple">Le loup suit la chèvre. Elle l'entend et se sauve.<br>« Elle » = la chèvre. « l' » = le loup.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li><em>Il les mange<strong>nt</strong></em> est faux : le sujet est « il ». On écrit <em>Il les mange</em>.</li>
        <li>Le pronom « leur » ne prend jamais de -s : <em>Je leur parle.</em></li>
        <li>« On » se conjugue comme « il » : <em>On chante.</em></li>
        <li>Trop de pronoms embrouille le lecteur : <em>Tom parle à Sam. Il est fâché.</em> Qui est fâché ? Mieux vaut répéter le nom.</li>
      </ul>
      <div class="regle">🔑 Pronom sujet : il commande le verbe. Pronom complément : il est devant le verbe, mais ne le commande pas.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Distinguer pronom sujet et pronom complément.</li>
        <li>Remplacer un groupe nominal sujet ou objet par le bon pronom.</li>
        <li>Retrouver le mot remplacé par un pronom.</li>
      </ul>`},
    {id: "present-cm1", title: "Le présent de l'indicatif", content: `
      <h4>Quand l'utiliser ?</h4>
      <ul>
        <li>Pour une action qui se passe maintenant : <em>Il pleut.</em></li>
        <li>Pour une habitude : <em>Chaque mardi, je vais à la piscine.</em></li>
        <li>Pour une vérité générale : <em>La Terre tourne autour du Soleil.</em></li>
      </ul>
      <h4>Radical et terminaison</h4>
      <p>Un verbe conjugué a deux parties : le <strong>radical</strong>, qui porte le sens, et la <strong>terminaison</strong>, qui indique la personne et le temps. <em>nous chant-ons</em> : radical chant-, terminaison -ons.</p>
      <h4>Les groupes de verbes</h4>
      <ul>
        <li><strong>1er groupe</strong> : infinitif en -er (sauf aller).</li>
        <li><strong>2e groupe</strong> : infinitif en -ir, avec « nous … -issons » : finir, grandir, choisir, réussir.</li>
        <li><strong>3e groupe</strong> : tous les autres, souvent irréguliers.</li>
      </ul>
      <h4>Être, avoir, 1er et 2e groupes</h4>
      <table><tr><th></th><th>être</th><th>avoir</th><th>chanter</th><th>finir</th></tr>
        <tr><td>je, j'</td><td>suis</td><td>ai</td><td>chante</td><td>finis</td></tr>
        <tr><td>tu</td><td>es</td><td>as</td><td>chantes</td><td>finis</td></tr>
        <tr><td>il, elle, on</td><td>est</td><td>a</td><td>chante</td><td>finit</td></tr>
        <tr><td>nous</td><td>sommes</td><td>avons</td><td>chantons</td><td>finissons</td></tr>
        <tr><td>vous</td><td>êtes</td><td>avez</td><td>chantez</td><td>finissez</td></tr>
        <tr><td>ils, elles</td><td>sont</td><td>ont</td><td>chantent</td><td>finissent</td></tr>
      </table>
      <h4>Les huit verbes irréguliers à savoir</h4>
      <table><tr><th></th><th>faire</th><th>aller</th><th>dire</th><th>venir</th></tr>
        <tr><td>je</td><td>fais</td><td>vais</td><td>dis</td><td>viens</td></tr>
        <tr><td>tu</td><td>fais</td><td>vas</td><td>dis</td><td>viens</td></tr>
        <tr><td>il, elle, on</td><td>fait</td><td>va</td><td>dit</td><td>vient</td></tr>
        <tr><td>nous</td><td>faisons</td><td>allons</td><td>disons</td><td>venons</td></tr>
        <tr><td>vous</td><td>faites</td><td>allez</td><td>dites</td><td>venez</td></tr>
        <tr><td>ils, elles</td><td>font</td><td>vont</td><td>disent</td><td>viennent</td></tr>
      </table>
      <table><tr><th></th><th>pouvoir</th><th>voir</th><th>vouloir</th><th>prendre</th></tr>
        <tr><td>je</td><td>peux</td><td>vois</td><td>veux</td><td>prends</td></tr>
        <tr><td>tu</td><td>peux</td><td>vois</td><td>veux</td><td>prends</td></tr>
        <tr><td>il, elle, on</td><td>peut</td><td>voit</td><td>veut</td><td>prend</td></tr>
        <tr><td>nous</td><td>pouvons</td><td>voyons</td><td>voulons</td><td>prenons</td></tr>
        <tr><td>vous</td><td>pouvez</td><td>voyez</td><td>voulez</td><td>prenez</td></tr>
        <tr><td>ils, elles</td><td>peuvent</td><td>voient</td><td>veulent</td><td>prennent</td></tr>
      </table>
      <h4>Les marques de personne au présent</h4>
      <table><tr><th></th><th>je</th><th>tu</th><th>il, elle, on</th><th>nous</th><th>vous</th><th>ils, elles</th></tr>
        <tr><td>1er groupe</td><td>-e</td><td>-es</td><td>-e</td><td>-ons</td><td>-ez</td><td>-ent</td></tr>
        <tr><td>2e groupe et souvent 3e groupe</td><td>-s</td><td>-s</td><td>-t</td><td>-ons</td><td>-ez</td><td>-ent</td></tr>
      </table>
      <p>À part : je peux, je veux (-x) ; il prend (rien après le d) ; il va ; ils font, ils vont. Le présent n'a pas de marque de temps, alors que l'imparfait a -ai- ou -i- et le futur a -r-.</p>
      <h4>Les verbes en -er dont le radical change</h4>
      <ul>
        <li><strong>-cer</strong> : ç devant o, pour garder le son [s]. <em>nous lançons</em>.</li>
        <li><strong>-ger</strong> : on ajoute e devant o. <em>nous mangeons</em>.</li>
        <li><strong>-yer</strong> : y devient i devant un e muet. <em>j'envoie, ils nettoient, nous nettoyons</em>. Avec -ayer, deux écritures sont permises : je paie ou je paye.</li>
        <li><strong>-eler, -eter</strong> : appeler, jeter et leur famille doublent la consonne : <em>j'appelle, il jette, nous appelons</em>. Les autres prennent le plus souvent un accent grave : <em>je gèle, elle achète</em>.</li>
        <li><strong>e ou é dans l'avant-dernière syllabe de l'infinitif</strong> : il devient è quand la syllabe suivante est muette. <em>lever : je lève, nous levons ; espérer : j'espère, nous espérons</em>.</li>
      </ul>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Verbes en -er : pas de -s avec je (<em>je joue</em>), pas de -t avec il (<em>il joue</em>).</li>
        <li>Vous faites, vous dites, vous êtes : pas de -ez.</li>
        <li>Je peux, je veux : -x avec je et tu.</li>
      </ul>
      <div class="regle">🔑 Verbes en -er : -e, -es, -e, -ons, -ez, -ent. Verbes du 2e groupe : -is, -is, -it, -issons, -issez, -issent.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Réciter et écrire ces verbes au présent à toutes les personnes.</li>
        <li>Séparer radical et terminaison, retrouver l'infinitif.</li>
      </ul>`},
    {id: "imparfait-cm1", title: "L'imparfait", content: `
      <h4>Quand l'utiliser ?</h4>
      <p>L'imparfait est un temps du <strong>passé</strong>. Il sert à :</p>
      <ul>
        <li><strong>décrire</strong> un décor, une personne : <em>Le ciel était gris. Elle portait un manteau.</em></li>
        <li>raconter une <strong>habitude</strong> passée : <em>Chaque été, nous allions à la mer.</em></li>
        <li>parler d'une action <strong>qui durait</strong> : <em>Je lisais quand le téléphone a sonné.</em></li>
      </ul>
      <p>Mots indices : autrefois, avant, à cette époque, tous les jours, pendant que.</p>
      <h4>Comment le former ?</h4>
      <p>Méthode : 1) je conjugue le verbe au présent avec « nous » ; 2) j'enlève -ons, il reste le radical ; 3) j'ajoute la terminaison de l'imparfait.</p>
      <div class="exemple">finir : nous finissons. Radical : finiss-. Je finissais.<br>prendre : nous prenons. Radical : pren-. Je prenais.</div>
      <p>Une seule exception : <strong>être</strong>. Son radical est <strong>ét-</strong> : j'étais.</p>
      <h4>Les terminaisons</h4>
      <p>Elles sont les mêmes pour <strong>tous</strong> les verbes. On y voit deux marques : la <strong>marque de temps</strong> (-ai- ou -i-) puis la <strong>marque de personne</strong>.</p>
      <table><tr><th>Personne</th><th>Marque de temps</th><th>Marque de personne</th><th>chanter</th></tr>
        <tr><td>je</td><td>ai</td><td>s</td><td>chantais</td></tr>
        <tr><td>tu</td><td>ai</td><td>s</td><td>chantais</td></tr>
        <tr><td>il, elle, on</td><td>ai</td><td>t</td><td>chantait</td></tr>
        <tr><td>nous</td><td>i</td><td>ons</td><td>chantions</td></tr>
        <tr><td>vous</td><td>i</td><td>ez</td><td>chantiez</td></tr>
        <tr><td>ils, elles</td><td>ai</td><td>ent</td><td>chantaient</td></tr>
      </table>
      <h4>Les verbes à connaître</h4>
      <table><tr><th>Infinitif</th><th>je, j'</th><th>nous</th><th>ils, elles</th></tr>
        <tr><td>être</td><td>étais</td><td>étions</td><td>étaient</td></tr>
        <tr><td>avoir</td><td>avais</td><td>avions</td><td>avaient</td></tr>
        <tr><td>finir</td><td>finissais</td><td>finissions</td><td>finissaient</td></tr>
        <tr><td>faire</td><td>faisais</td><td>faisions</td><td>faisaient</td></tr>
        <tr><td>aller</td><td>allais</td><td>allions</td><td>allaient</td></tr>
        <tr><td>dire</td><td>disais</td><td>disions</td><td>disaient</td></tr>
        <tr><td>venir</td><td>venais</td><td>venions</td><td>venaient</td></tr>
        <tr><td>pouvoir</td><td>pouvais</td><td>pouvions</td><td>pouvaient</td></tr>
        <tr><td>voir</td><td>voyais</td><td>voyions</td><td>voyaient</td></tr>
        <tr><td>vouloir</td><td>voulais</td><td>voulions</td><td>voulaient</td></tr>
        <tr><td>prendre</td><td>prenais</td><td>prenions</td><td>prenaient</td></tr>
      </table>
      <h4>Verbes en -cer, -ger et -yer</h4>
      <ul>
        <li><strong>-cer</strong> : ç devant a. <em>je lançais, ils lançaient</em>, mais <em>nous lancions</em>.</li>
        <li><strong>-ger</strong> : e devant a. <em>je mangeais, elle mangeait</em>, mais <em>nous mangions</em>.</li>
        <li><strong>-yer</strong> : on garde y, et on ajoute i avec nous et vous. <em>je nettoyais, nous nettoyions, vous nettoyiez</em>.</li>
      </ul>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Chantais, chantait, chantaient se prononcent pareil. Cherche le sujet pour choisir.</li>
        <li>N'oublie pas le -i- avec nous et vous : <em>nous jouons</em> (présent), <em>nous jouions</em> (imparfait).</li>
        <li>Nous criions, vous criiez : deux i, l'un pour le radical cri-, l'autre pour l'imparfait.</li>
        <li>Ne confonds pas <em>il chantait</em> et l'infinitif <em>chanter</em>. Si tu peux remplacer par « vendre », écris -er.</li>
      </ul>
      <h4>Exemple résolu</h4>
      <div class="exemple">Autrefois, les villageois (faire) leur pain et nous (aller) au marché.<br>Nous faisons, radical fais- : ils <strong>faisaient</strong>. Nous allons, radical all- : nous <strong>allions</strong>.</div>
      <div class="regle">🔑 Imparfait = radical de « nous » au présent + -ais, -ais, -ait, -ions, -iez, -aient. Exception : être, j'étais.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Conjuguer à l'imparfait tous les verbes du tableau.</li>
        <li>Montrer la marque de temps et la marque de personne.</li>
        <li>Expliquer pourquoi l'auteur emploie l'imparfait.</li>
      </ul>`},
    {id: "futur-cm1", title: "Le futur simple", content: `
      <h4>Quand l'utiliser ?</h4>
      <p>Le futur simple raconte ce qui <strong>se passera plus tard</strong>. Mots indices : demain, bientôt, l'année prochaine, dans dix ans. <em>Demain, nous visiterons le musée.</em></p>
      <p>Il peut aussi servir à donner une consigne : <em>Tu rangeras ta chambre.</em></p>
      <h4>Les terminaisons</h4>
      <p>Elles sont les mêmes pour <strong>tous</strong> les verbes. La <strong>marque de temps</strong> est toujours <strong>-r-</strong>. Ensuite vient la marque de personne : -ai, -as, -a, -ons, -ez, -ont. Elle ressemble au verbe avoir au présent.</p>
      <table><tr><th>Personne</th><th>chanter</th><th>finir</th><th>être</th><th>avoir</th></tr>
        <tr><td>je, j'</td><td>chanterai</td><td>finirai</td><td>serai</td><td>aurai</td></tr>
        <tr><td>tu</td><td>chanteras</td><td>finiras</td><td>seras</td><td>auras</td></tr>
        <tr><td>il, elle, on</td><td>chantera</td><td>finira</td><td>sera</td><td>aura</td></tr>
        <tr><td>nous</td><td>chanterons</td><td>finirons</td><td>serons</td><td>aurons</td></tr>
        <tr><td>vous</td><td>chanterez</td><td>finirez</td><td>serez</td><td>aurez</td></tr>
        <tr><td>ils, elles</td><td>chanteront</td><td>finiront</td><td>seront</td><td>auront</td></tr>
      </table>
      <h4>Comment le former ?</h4>
      <p><strong>1er et 2e groupes</strong> : j'écris l'infinitif en entier, puis j'ajoute -ai, -as, -a, -ons, -ez, -ont. <em>jouer : je jouerai ; grandir : elle grandira</em>.</p>
      <p><strong>Verbes irréguliers</strong> : il faut apprendre le radical. Ensuite, les terminaisons ne changent jamais.</p>
      <table><tr><th>Infinitif</th><th>je, j'</th><th>nous</th><th>ils, elles</th></tr>
        <tr><td>faire</td><td>ferai</td><td>ferons</td><td>feront</td></tr>
        <tr><td>aller</td><td>irai</td><td>irons</td><td>iront</td></tr>
        <tr><td>dire</td><td>dirai</td><td>dirons</td><td>diront</td></tr>
        <tr><td>venir</td><td>viendrai</td><td>viendrons</td><td>viendront</td></tr>
        <tr><td>pouvoir</td><td>pourrai</td><td>pourrons</td><td>pourront</td></tr>
        <tr><td>voir</td><td>verrai</td><td>verrons</td><td>verront</td></tr>
        <tr><td>vouloir</td><td>voudrai</td><td>voudrons</td><td>voudront</td></tr>
        <tr><td>prendre</td><td>prendrai</td><td>prendrons</td><td>prendront</td></tr>
      </table>
      <h4>Verbes en -yer, -eler, -eter</h4>
      <ul>
        <li><strong>-yer</strong> : y devient i. <em>nettoyer : je nettoierai ; essuyer : tu essuieras</em>. Attention : envoyer donne j'<strong>enverrai</strong>.</li>
        <li><strong>appeler, jeter</strong> : la consonne est doublée partout. <em>j'appellerai, nous jetterons</em>.</li>
        <li><strong>espérer</strong> : deux écritures sont admises, <em>j'espérerai</em> ou <em>j'espèrerai</em>.</li>
        <li><strong>geler, acheter, lever</strong> : accent grave. <em>il gèlera, nous achèterons, je lèverai</em>.</li>
        <li><strong>-cer et -ger</strong> : rien ne change. <em>je lancerai, nous mangerons</em>.</li>
      </ul>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>On n'entend pas toujours le <strong>e</strong> des verbes en -er : <em>je jou<strong>e</strong>rai, tu cri<strong>e</strong>ras, il oubli<strong>e</strong>ra</em>. Pense à l'infinitif.</li>
        <li>N'ajoute pas de e aux autres verbes : <em>je finirai, il dira</em>.</li>
        <li>Deux r pour voir et pouvoir : <em>je verrai, je pourrai</em>.</li>
        <li><em>Nous chanterons</em> finit par -ons ; <em>ils chanteront</em> finit par -ont. Regarde le sujet.</li>
        <li><em>Je vais chanter</em> parle aussi de l'avenir, mais ce n'est pas le futur simple : c'est « aller » au présent suivi d'un infinitif.</li>
      </ul>
      <h4>Exemple résolu</h4>
      <div class="exemple">L'an prochain, tu (apprendre) le judo et tes amis (venir) te voir.<br>apprendre se conjugue comme prendre, radical apprend- : tu <strong>apprendras</strong>.<br>Sujet « tes amis » = ils, radical viend- : ils <strong>viendront</strong>.</div>
      <h4>Repérer un futur</h4>
      <p>Vérifie deux indices : le <strong>-r-</strong> juste avant la marque de personne, et le sens (plus tard). <em>Nous préparons</em> a un r, mais il appartient au radical prépar- : c'est un présent. Le futur est <em>nous préparerons</em>.</p>
      <div class="regle">🔑 Futur = radical + r + -ai, -as, -a, -ons, -ez, -ont. Pour les verbes en -er et du 2e groupe, pars de l'infinitif entier.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Conjuguer au futur tous ces verbes.</li>
        <li>Montrer la marque de temps -r- et la marque de personne.</li>
        <li>Transformer au futur une phrase écrite au présent.</li>
      </ul>`},
    {id: "passe-compose-cm1", title: "Le passé composé", content: `
      <h4>Quand l'utiliser ?</h4>
      <p>Le passé composé raconte une action <strong>passée et terminée</strong>. On l'emploie beaucoup à l'oral. <em>Hier, j'ai perdu mon écharpe.</em></p>
      <h4>Comment est-il composé ?</h4>
      <p>Il est formé de <strong>deux mots</strong> : l'<strong>auxiliaire</strong> avoir ou être au présent, puis le <strong>participe passé</strong> du verbe.</p>
      <div class="exemple">Nous avons chanté. Auxiliaire : avons (avoir). Participe passé : chanté. Infinitif du verbe : <strong>chanter</strong>.</div>
      <p>Attention : dans « nous avons chanté », le verbe est chanter, pas avoir.</p>
      <table><tr><th>Avec avoir</th><th>Avec être</th></tr>
        <tr><td>j'ai fini</td><td>je suis allé(e)</td></tr>
        <tr><td>tu as fini</td><td>tu es allé(e)</td></tr>
        <tr><td>il, elle a fini</td><td>il est allé, elle est allée</td></tr>
        <tr><td>nous avons fini</td><td>nous sommes allé(e)s</td></tr>
        <tr><td>vous avez fini</td><td>vous êtes allé(e)s</td></tr>
        <tr><td>ils, elles ont fini</td><td>ils sont allés, elles sont allées</td></tr>
      </table>
      <h4>Avoir ou être ?</h4>
      <ul>
        <li>La plupart des verbes utilisent <strong>avoir</strong>, même être et avoir : <em>j'ai été, j'ai eu</em>.</li>
        <li>Quelques verbes utilisent <strong>être</strong> : aller, venir, arriver, partir, entrer, sortir, naître, mourir, rester, tomber, devenir, revenir.</li>
        <li>Les verbes avec « se » utilisent aussi être : <em>il s'est levé</em>.</li>
      </ul>
      <h4>Les participes passés à savoir</h4>
      <table><tr><th>Infinitif</th><th>Participe</th><th>Infinitif</th><th>Participe</th></tr>
        <tr><td>être</td><td>été</td><td>dire</td><td>dit</td></tr>
        <tr><td>avoir</td><td>eu</td><td>venir</td><td>venu</td></tr>
        <tr><td>verbes en -er</td><td>-é : chanté</td><td>pouvoir</td><td>pu</td></tr>
        <tr><td>2e groupe</td><td>-i : fini</td><td>voir</td><td>vu</td></tr>
        <tr><td>faire</td><td>fait</td><td>vouloir</td><td>voulu</td></tr>
        <tr><td>aller</td><td>allé</td><td>prendre</td><td>pris</td></tr>
      </table>
      <p>Pour trouver la lettre finale muette, mets le participe au féminin : <em>une leçon apprise, donc appris ; une chose dite, donc dit</em>.</p>
      <h4>L'accord avec être</h4>
      <p>Avec l'auxiliaire <strong>être</strong>, le participe passé s'accorde en genre et en nombre avec le <strong>sujet</strong>, comme un adjectif.</p>
      <ul>
        <li>Masculin pluriel : <em>Les garçons sont partis.</em></li>
        <li>Féminin singulier : <em>Ma tante est venue.</em></li>
        <li>Féminin pluriel : <em>Les filles sont tombées.</em></li>
      </ul>
      <p>Avec l'auxiliaire <strong>avoir</strong>, il ne s'accorde pas avec le sujet : <em>Elles ont chanté.</em></p>
      <h4>La négation au passé composé</h4>
      <p>Les deux mots de la négation <strong>encadrent l'auxiliaire</strong>, pas le participe passé.</p>
      <div class="exemple">J'ai vu un cerf. Je <strong>n'</strong>ai <strong>pas</strong> vu de cerf.<br>Elle est <strong>venue</strong>. Elle <strong>n'</strong>est <strong>jamais</strong> venue.</div>
      <h4>Exemple résolu</h4>
      <div class="exemple">Hier, mes sœurs (aller) au marché et elles (prendre) des pommes.<br>aller : auxiliaire être, sujet féminin pluriel : elles <strong>sont allées</strong>.<br>prendre : auxiliaire avoir : elles <strong>ont pris</strong>.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Ne confonds pas le participe <em>mangé</em> et l'infinitif <em>manger</em>. Remplace par « vendre » ou « vendu » : <em>j'ai vendu</em>, donc j'ai mang<strong>é</strong>.</li>
        <li>« Elle est contente » n'est pas un passé composé : « contente » est un adjectif. C'est le verbe être au présent.</li>
        <li>« J'ai un chien » : ici, avoir est un verbe seul, au présent.</li>
      </ul>
      <div class="regle">🔑 Passé composé = avoir ou être au présent + participe passé. Avec être, le participe s'accorde avec le sujet.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Reconnaître un passé composé et retrouver l'infinitif.</li>
        <li>Conjuguer les verbes du tableau avec le bon auxiliaire.</li>
        <li>Placer la négation et accorder le participe avec être.</li>
      </ul>`},
    {id: "formation-mots-cm1", title: "La formation des mots", content: `
      <h4>Les mots se construisent</h4>
      <p>Beaucoup de mots sont formés à partir d'un autre. On les appelle des <strong>mots dérivés</strong>. Ils ont jusqu'à trois parties :</p>
      <ul>
        <li>le <strong>radical</strong> : la partie centrale, qui porte le sens principal ;</li>
        <li>le <strong>préfixe</strong> : placé <strong>avant</strong> le radical ;</li>
        <li>le <strong>suffixe</strong> : placé <strong>après</strong> le radical.</li>
      </ul>
      <div class="exemple">em + barqu + er : embarquer, monter dans une barque ou un bateau.<br>in + lav + able : inlavable, qu'on ne peut pas laver.</div>
      <h4>Les préfixes courants</h4>
      <table><tr><th>Préfixe</th><th>Sens</th><th>Exemples</th></tr>
        <tr><td>in-, im-, il-, ir-</td><td>contraire</td><td>invisible, impossible, illisible, irréel</td></tr>
        <tr><td>dé-, dés-</td><td>contraire, action inverse</td><td>démonter, désordre</td></tr>
        <tr><td>mal-</td><td>contraire ou mal fait</td><td>malheureux, maladroit</td></tr>
        <tr><td>re-, ré-</td><td>à nouveau</td><td>refaire, réapparaître</td></tr>
        <tr><td>pré-</td><td>avant</td><td>prévoir, préhistoire</td></tr>
        <tr><td>sur-, sous-</td><td>au-dessus, trop ; au-dessous</td><td>surcharger, sous-marin</td></tr>
        <tr><td>para-</td><td>qui protège de</td><td>parapluie, parasol</td></tr>
        <tr><td>bio-</td><td>vie</td><td>biologie, biodégradable</td></tr>
        <tr><td>télé-</td><td>à distance</td><td>téléphone, télescope</td></tr>
      </table>
      <p>Le préfixe change le <strong>sens</strong>, mais en général pas la classe du mot : <em>faire</em> et <em>refaire</em> sont deux verbes.</p>
      <h4>Les suffixes courants</h4>
      <table><tr><th>Suffixe</th><th>Ce qu'il fabrique</th><th>Exemples</th></tr>
        <tr><td>-eur, -euse, -trice</td><td>celui ou celle qui fait</td><td>coureur, danseuse, agricultrice</td></tr>
        <tr><td>-ier, -ière</td><td>un métier, un arbre</td><td>jardinier, pommier</td></tr>
        <tr><td>-ette, -et</td><td>plus petit</td><td>maisonnette, fillette, jardinet</td></tr>
        <tr><td>-tion, -age, -ment</td><td>nom d'action</td><td>invention, arrosage, rangement</td></tr>
        <tr><td>-eur, -esse, -té</td><td>nom d'une qualité</td><td>laideur, gentillesse, beauté</td></tr>
        <tr><td>-able, -ible</td><td>adjectif : qu'on peut</td><td>lavable, lisible</td></tr>
        <tr><td>-eux, -euse</td><td>adjectif : qui a, plein de</td><td>laiteux, hasardeux</td></tr>
        <tr><td>-ment</td><td>adverbe : de manière</td><td>lentement, doucement</td></tr>
      </table>
      <p>Le suffixe change souvent la <strong>classe</strong> du mot : <em>lent</em> (adjectif), <em>lentement</em> (adverbe), <em>lenteur</em> (nom).</p>
      <h4>Les familles de mots</h4>
      <p>Les mots qui ont le même radical <strong>et</strong> un lien de sens forment une famille.</p>
      <div class="exemple">lait : laitier, laiteux, laitage, allaiter<br>hasard : hasarder, hasardeux<br>terre : terrain, enterrer, souterrain, terrestre</div>
      <p>Le radical peut changer un peu : <em>mer, marin ; fleur, floral ; nuit, nocturne</em>.</p>
      <h4>Les mots composés</h4>
      <p>On peut aussi fabriquer un mot en assemblant deux mots : <em>un porte-clé, un chou-fleur, une pomme de terre</em>.</p>
      <h4>Deviner un mot inconnu : méthode</h4>
      <p>1) Je cherche le radical. 2) J'enlève le préfixe et le suffixe. 3) Je réunis les sens. 4) Je vérifie avec la phrase, puis avec le dictionnaire.</p>
      <div class="exemple">« Ce tissu est indéchirable. » in- (contraire) + déchir (déchirer) + -able (qu'on peut) : qu'on ne peut pas déchirer.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Un début de mot n'est pas toujours un préfixe : dans <em>renard</em> ou <em>image</em>, il n'y a pas « à nouveau » ni « contraire ».</li>
        <li>Se ressembler ne suffit pas : <em>mare</em> et <em>marin</em> ne sont pas de la même famille.</li>
      </ul>
      <div class="regle">🔑 Préfixe devant, radical au centre, suffixe derrière. La famille aide à comprendre et à bien écrire.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Découper un mot en préfixe, radical et suffixe.</li>
        <li>Construire une famille de mots.</li>
        <li>Deviner un mot inconnu grâce à sa formation.</li>
      </ul>`},
    {id: "sens-mots-cm1", title: "Le sens des mots", content: `
      <h4>Un mot, plusieurs sens : la polysémie</h4>
      <p>Un mot qui a plusieurs sens est <strong>polysémique</strong>. C'est la phrase, donc le <strong>contexte</strong>, qui dit quel sens choisir.</p>
      <div class="exemple">Le mot « vue » :<br>avoir une bonne vue : bien voir.<br>une belle vue sur la mer : un paysage.<br>un point de vue : une opinion.<br>à perte de vue : très loin.</div>
      <p>Le sens change aussi selon la matière. Un <strong>sommet</strong> est le haut d'une montagne en géographie, et un coin d'une figure en géométrie. Une <strong>opération</strong> est un calcul en maths, et un acte du chirurgien à l'hôpital.</p>
      <h4>Sens propre et sens figuré</h4>
      <ul>
        <li><strong>Sens propre</strong> : le sens premier, concret. <em>La rivière coule.</em></li>
        <li><strong>Sens figuré</strong> : un sens imagé. <em>Les jours coulent doucement.</em></li>
      </ul>
      <p>Les expressions utilisent le sens figuré : <em>avoir un chat dans la gorge</em> (être enroué), <em>donner sa langue au chat</em> (renoncer à deviner).</p>
      <h4>Synonymes</h4>
      <p>Deux <strong>synonymes</strong> ont un sens proche et la <strong>même classe grammaticale</strong> : beau et joli (adjectifs), finir et terminer (verbes). Ils servent à éviter les répétitions et à être plus précis.</p>
      <p>Leur force peut être différente : <em>content, heureux, ravi, fou de joie</em> vont du plus faible au plus fort.</p>
      <h4>Antonymes</h4>
      <p>Deux <strong>antonymes</strong> ont des sens contraires et la même classe : <em>chaud et froid, monter et descendre, toujours et jamais</em>. On en fabrique aussi avec un préfixe : <em>utile, inutile ; brancher, débrancher</em>.</p>
      <p>Le contexte compte encore. Le contraire d'un texte <em>difficile</em> est un texte <em>facile</em>. Le contraire d'un air <em>frais</em> est un air <em>chaud</em>, mais celui d'un pain <em>frais</em> est un pain <em>rassis</em>.</p>
      <h4>Homonymes</h4>
      <p>Deux <strong>homonymes</strong> se prononcent pareil, mais ils ont un sens différent et souvent une écriture différente.</p>
      <ul>
        <li>un conte (une histoire), un comte (un noble, avec la comtesse), un compte (un calcul) ;</li>
        <li>la mer, la mère, le maire ;</li>
        <li>un verre, un ver, vert, vers.</li>
      </ul>
      <h4>Regrouper des mots par thème</h4>
      <p>Les mots qui parlent d'un même sujet forment un <strong>champ lexical</strong>. Pour la mer : vague, marin, bateau, sel, naviguer, tempête. Ces mots peuvent être de classes différentes.</p>
      <h4>Chercher dans le dictionnaire</h4>
      <ul>
        <li>1. Je cherche le mot au singulier, au masculin, ou le verbe à l'infinitif.</li>
        <li>2. J'utilise l'ordre alphabétique : si la première lettre est la même, je compare la deuxième, puis la troisième. Les mots repères en haut de page aident.</li>
        <li>3. Je lis l'article : classe du mot, genre, sens numérotés, exemples.</li>
        <li>4. Je choisis le sens qui va avec ma phrase.</li>
      </ul>
      <h4>Comprendre un mot inconnu sans dictionnaire</h4>
      <p>Je lis la phrase avant et la phrase après, je regarde la formation du mot, je propose un synonyme et je vérifie que la phrase garde son sens.</p>
      <div class="exemple">« Le sol était aride : rien ne poussait, il n'avait pas plu depuis des mois. » Aride veut dire très sec.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Un synonyme ne convient pas partout : on dit <em>un gros rhume</em>, pas <em>un volumineux rhume</em>.</li>
        <li><em>Rapide</em> et <em>vite</em> ne sont pas synonymes : l'un est adjectif, l'autre adverbe.</li>
      </ul>
      <div class="regle">🔑 Synonyme : sens proche. Antonyme : sens contraire. Homonyme : même son, autre sens. Polysémie : un mot, plusieurs sens.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Trouver le bon sens d'un mot dans une phrase et l'expliquer avec tes mots.</li>
        <li>Donner synonymes et antonymes de la même classe.</li>
        <li>Réemployer les mots appris quand tu parles et quand tu écris.</li>
      </ul>`},
    {id: "orthographe-mots-cm1", title: "Homophones et orthographe des mots", content: `
      <h4>Les homophones grammaticaux</h4>
      <p>Ces petits mots se prononcent pareil mais n'ont pas la même nature. Pour choisir, on <strong>remplace</strong>.</p>
      <table><tr><th>Mot</th><th>Ce que c'est</th><th>Test</th><th>Exemple</th></tr>
        <tr><td><strong>a</strong></td><td>verbe avoir</td><td>avait</td><td>Il a faim.</td></tr>
        <tr><td><strong>à</strong></td><td>mot invariable</td><td>« avait » ne va pas</td><td>Il va à Nice.</td></tr>
        <tr><td><strong>est</strong></td><td>verbe être</td><td>était</td><td>Elle est grande.</td></tr>
        <tr><td><strong>et</strong></td><td>conjonction</td><td>et puis</td><td>du pain et du sel</td></tr>
        <tr><td><strong>on</strong></td><td>pronom sujet</td><td>il</td><td>On rentre.</td></tr>
        <tr><td><strong>ont</strong></td><td>verbe avoir</td><td>avaient</td><td>Ils ont froid.</td></tr>
        <tr><td><strong>son</strong></td><td>déterminant</td><td>mon</td><td>son sac</td></tr>
        <tr><td><strong>sont</strong></td><td>verbe être</td><td>étaient</td><td>Ils sont là.</td></tr>
        <tr><td><strong>ou</strong></td><td>conjonction</td><td>ou bien</td><td>thé ou café</td></tr>
        <tr><td><strong>où</strong></td><td>lieu ou question</td><td>« ou bien » ne va pas</td><td>Où vas-tu ?</td></tr>
        <tr><td><strong>ces</strong></td><td>déterminant démonstratif</td><td>ce, cette</td><td>ces arbres-là</td></tr>
        <tr><td><strong>ses</strong></td><td>déterminant possessif</td><td>son, sa</td><td>ses clés à lui</td></tr>
      </table>
      <div class="exemple">Mes cousins (on/ont) perdu (son/sont) ballon. Ils <strong>avaient</strong> perdu : <strong>ont</strong>. <strong>Mon</strong> ballon : <strong>son</strong>.</div>
      <h4>Verbe en -er ou participe en -é ?</h4>
      <p>Je remplace par un verbe du 3e groupe : si je dis « vendre », j'écris <strong>-er</strong> ; si je dis « vendu », j'écris <strong>-é</strong>. <em>Je veux jouer (vendre). J'ai joué (vendu).</em></p>
      <h4>Des lettres qui changent de son</h4>
      <ul>
        <li><strong>m devant m, b, p</strong> : <em>emmener, tambour, lampe</em>. Quelques exceptions : bonbon, bonbonne, embonpoint, néanmoins.</li>
        <li><strong>c et g</strong> : devant a, o, u, on écrit ç pour le son [s] (garçon) et ge pour le son [j] (pigeon). Devant e et i, on écrit gu pour le son [g] (guitare).</li>
        <li><strong>s entre deux voyelles</strong> se prononce [z] : <em>poison</em>. Pour le son [s], on double : <em>poisson</em>.</li>
      </ul>
      <h4>Trouver une lettre muette</h4>
      <p>Cherche un mot de la même famille ou le féminin.</p>
      <ul>
        <li>laid, comme laideur ; progrès, comme progresser ; dent, comme dentiste.</li>
        <li>hasard, comme hasarder ; gris, comme grise ; grand, comme grande.</li>
      </ul>
      <p>La famille garde souvent la même écriture : <em>terre, terrain, enterrer</em> s'écrivent tous avec deux r.</p>
      <h4>Mots invariables à savoir par cœur</h4>
      <p>alors, après, assez, aujourd'hui, aussi, aussitôt, autour, avant, avec, beaucoup, bientôt, chez, comme, dans, dehors, déjà, depuis, dès, enfin, ensuite, hier, ici, jamais, longtemps, lorsque, maintenant, mais, mieux, moins, parce que, parfois, pendant, plusieurs, pourtant, presque, quand, sans, soudain, souvent, sous, surtout, toujours, très, trop, vers, voici.</p>
      <h4>Mots difficiles, où l'on n'entend pas tout</h4>
      <p>un oignon, des œufs, second, une femme, un monsieur, sept, un automne, un rythme, un dictionnaire.</p>
      <h4>Apprendre un mot : méthode</h4>
      <p>1) Je le lis et je repère la difficulté. 2) Je ferme les yeux et je l'épelle. 3) Je l'écris sans modèle. 4) Je compare. 5) Je recommence le lendemain.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Pas d'accent devant une consonne double : <em>belle, terre, effort</em>.</li>
        <li>Pas d'accent sur « a » dans <em>il a mangé</em>.</li>
      </ul>
      <div class="regle">🔑 Un doute ? Je remplace (homophone), je cherche la famille (lettre muette) ou j'ouvre le dictionnaire.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Choisir le bon homophone et justifier par un remplacement.</li>
        <li>Écrire sans erreur les mots fréquents et les mots invariables.</li>
        <li>Utiliser la famille d'un mot pour bien l'écrire.</li>
      </ul>`},
    {id: "lecture-cm1", title: "Lire et comprendre un texte", content: `
      <h4>Avant de lire</h4>
      <p>Je regarde le titre, l'auteur, la source (le livre ou le site d'où vient le texte), la mise en page et les images. Je fais une hypothèse : de quoi va-t-on parler ?</p>
      <h4>Reconnaître les genres</h4>
      <table><tr><th>Genre</th><th>Indices</th></tr>
        <tr><td><strong>Récit</strong> (roman, nouvelle)</td><td>paragraphes, un narrateur, des personnages, des actions</td></tr>
        <tr><td><strong>Conte</strong></td><td>« Il était une fois », du merveilleux, des épreuves, souvent une fin heureuse</td></tr>
        <tr><td><strong>Fable</strong></td><td>récit court, souvent en vers, avec des animaux qui parlent et une morale</td></tr>
        <tr><td><strong>Poème</strong></td><td>des vers (les lignes), des strophes (les paquets de vers), souvent des rimes</td></tr>
        <tr><td><strong>Théâtre</strong></td><td>le nom du personnage avant chaque réplique, des didascalies (indications de jeu)</td></tr>
        <tr><td><strong>Documentaire</strong></td><td>informations vraies, sous-titres, schémas, photos, légendes</td></tr>
      </table>
      <h4>Comprendre un récit</h4>
      <p>Je me pose ces questions :</p>
      <ul>
        <li><strong>Qui raconte ?</strong> Le narrateur. Il dit « je » s'il est dans l'histoire, « il » ou « elle » s'il est en dehors. Ce n'est pas forcément l'auteur, la personne qui a écrit le livre.</li>
        <li><strong>Qui ?</strong> Le personnage principal et les autres.</li>
        <li><strong>Où ? Quand ?</strong> Le lieu et le moment.</li>
        <li><strong>Quoi ? Pourquoi ?</strong> Les actions, et ce que veulent les personnages.</li>
      </ul>
      <p>Pour raconter l'histoire, je donne : le début, le problème, les actions, la fin. Un bon titre résume l'histoire ou son thème.</p>
      <h4>Explicite et implicite</h4>
      <ul>
        <li><strong>Explicite</strong> : c'est écrit dans le texte. Je peux le souligner.</li>
        <li><strong>Implicite</strong> : ce n'est pas écrit, mais des indices permettent de le deviner. J'ajoute ce que je sais déjà.</li>
      </ul>
      <div class="exemple">« Nour secoua son parapluie et posa ses bottes trempées dans l'entrée. »<br>Explicite : Nour pose ses bottes dans l'entrée.<br>Implicite : il pleut dehors. Indices : le parapluie, les bottes trempées.</div>
      <h4>Quand je ne comprends plus</h4>
      <p>1) Je m'arrête et je relis la phrase. 2) Je cherche qui fait quoi. 3) J'imagine la scène dans ma tête. 4) Je devine le mot inconnu avec le contexte. 5) Je redis le passage avec mes mots. 6) Je vérifie mon hypothèse de départ et j'en fais une autre pour la suite.</p>
      <h4>Suivre les personnages</h4>
      <p>Un personnage peut être désigné de plusieurs façons : <em>le renard, il, l'animal, ce rusé voleur</em>. Je cherche toujours de qui on parle.</p>
      <h4>Répondre à une question</h4>
      <p>1) Je lis la question et je repère le mot important. 2) Je relis le passage utile. 3) Je réponds par une phrase complète. 4) Je prouve ma réponse avec une phrase du texte entre guillemets.</p>
      <h4>Lire un document pour apprendre</h4>
      <p>Je donne d'abord sa <strong>nature</strong> (texte, carte, tableau, graphique, photo, affiche) et sa <strong>source</strong> (auteur, titre, date). Un document <strong>composite</strong> mélange plusieurs éléments : je lis les titres et les légendes, puis je relie le texte et l'image. Le <strong>sommaire</strong> m'aide à trouver la bonne page.</p>
      <h4>Lire à voix haute</h4>
      <p>Je prépare ma lecture : je repère les mots difficiles, je marque une pause courte à la virgule et longue au point. Ma voix monte à la question et change pour les dialogues. Objectif en fin d'année : environ 110 mots par minute.</p>
      <h4>Garder une trace</h4>
      <p>Je note le titre, l'auteur, ce que j'ai aimé, un passage marquant, et un lien avec un autre livre ou avec ma vie.</p>
      <div class="regle">🔑 Une réponse se prouve : soit avec les mots du texte, soit avec des indices que je peux montrer.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Distinguer théâtre, poème et récit.</li>
        <li>Trouver une information écrite et une information à deviner.</li>
        <li>Présenter un document et donner ton avis sur une lecture.</li>
      </ul>`},
    {id: "ecriture-cm1", title: "Écrire et améliorer un texte", content: `
      <h4>Les étapes</h4>
      <ul>
        <li><strong>1. Préparer</strong> : pour qui et pour quoi j'écris ? Raconter, expliquer, donner mon avis ? Je note mes idées en liste.</li>
        <li><strong>2. Organiser</strong> : je range mes idées dans l'ordre. Une idée principale par paragraphe.</li>
        <li><strong>3. Écrire au brouillon</strong> : j'écris une ligne sur deux pour pouvoir corriger.</li>
        <li><strong>4. Améliorer</strong> : je relis, j'ajoute, j'enlève, je déplace, je remplace.</li>
        <li><strong>5. Recopier</strong> au propre, avec une écriture lisible.</li>
      </ul>
      <h4>Plusieurs sortes d'écrits</h4>
      <ul>
        <li><strong>Raconter</strong> : qui, où, quand, puis un problème, des actions et une fin.</li>
        <li><strong>Imaginer la suite</strong> : je garde les mêmes personnages, les mêmes temps et le même narrateur.</li>
        <li><strong>Expliquer</strong> : je donne les étapes ou les causes, avec des mots précis.</li>
<li><strong>Écrire une notice</strong> : je donne le matériel, puis une action par phrase, dans l'ordre. <em>D'abord, plie la feuille en deux. Ensuite, ouvre-la. Enfin, rabats les deux coins du haut sur le pli.</em></li><li><strong>Raconter une sortie</strong> : je suis l'ordre de la journée, avec des mots de temps. <em>Le matin, nous avons visité le moulin. Après le repas, nous avons fait du pain.</em></li>
        <li><strong>Donner son avis</strong> : je dis ce que je pense, puis pourquoi. <em>Je pense que … parce que …</em></li>
        <li><strong>Résumer une leçon</strong> : je garde l'essentiel, avec mes mots.</li>
      </ul>
      <h4>Un texte cohérent</h4>
      <p>Dans un texte <strong>cohérent</strong>, les phrases s'enchaînent sans se contredire.</p>
      <ul>
        <li><strong>Les petits mots qui relient</strong>. Temps : d'abord, ensuite, puis, soudain, enfin. Cause : car, parce que. Conséquence : donc, alors. Opposition : mais, pourtant.</li>
        <li><strong>Les reprises</strong> : pour ne pas répéter un nom, j'utilise un pronom ou un autre groupe nominal. Le lecteur doit toujours savoir de qui je parle.</li>
        <li><strong>Le temps des verbes</strong> : je ne passe pas du présent au passé sans raison.</li>
      </ul>
      <div class="exemple">Avant : Le dragon sort. Le dragon a faim. Le dragon voit un village.<br>Après : <strong>Un matin</strong>, le dragon sort de sa grotte. <strong>Il</strong> a faim. <strong>Soudain</strong>, <strong>la grosse bête</strong> voit un village.</div>
      <h4>La ponctuation</h4>
      <table><tr><th>Signe</th><th>Rôle</th></tr>
        <tr><td>.</td><td>termine une phrase</td></tr>
        <tr><td>?</td><td>termine une question</td></tr>
        <tr><td>!</td><td>montre une émotion ou un ordre</td></tr>
        <tr><td>…</td><td>laisse la phrase en suspens</td></tr>
        <tr><td>,</td><td>sépare les éléments d'une liste, ou un groupe placé en début de phrase</td></tr>
        <tr><td>:</td><td>annonce une liste, une explication ou des paroles</td></tr>
        <tr><td>« »</td><td>encadrent des paroles ou une citation</td></tr>
      </table>
      <p>Dans une liste, on met « et » avant le dernier élément : <em>J'emporte une lampe, une carte et une gourde.</em></p>
<p>La virgule permet aussi de répéter un mot pour <strong>insister</strong> : <em>Il marche, marche, marche sans s'arrêter.</em> Le lecteur sent que c'est long.</p>
      <div class="exemple">Le gardien demanda : « Avez-vous un billet ? »</div>
      <p>Dans un dialogue, on va à la ligne et on met un tiret quand une autre personne parle.</p>
      <h4>Relire : cinq passages</h4>
      <ul>
        <li>Le sens : ai-je bien répondu à la consigne ?</li>
        <li>Les phrases : majuscule et point partout ?</li>
        <li>Les verbes : accordés avec leur sujet ?</li>
        <li>Les groupes nominaux : accordés ?</li>
        <li>Les mots : homophones, mots à vérifier dans le dictionnaire ?</li>
      </ul>
      <h4>Copier sans erreur</h4>
      <p>Je lis un groupe de mots, je le garde en tête, je l'écris sans regarder, puis je compare. Je copie des groupes de mots, pas des lettres une à une.</p>
      <h4>Parler devant les autres</h4>
      <p>Je prépare quelques mots-clés, je regarde mon public, je parle assez fort et sans me presser. Dans un débat, je demande la parole, j'écoute, et je réponds à l'idée, pas à la personne.</p>
<p>Quand j'<strong>écoute</strong>, je retiens qui parle et les idées importantes, puis je les redis avec mes mots : <em>Elle dit que …</em></p><p>Pour <strong>expliquer un document</strong>, je commence par : <em>Ce tableau montre que …</em> Pour <strong>expliquer une erreur</strong> : <em>Je me suis trompé parce que …</em></p><p>Pour <strong>m'améliorer</strong>, je m'enregistre et je m'écoute : est-ce que je parle assez fort ? est-ce que j'articule ? est-ce que je vais trop vite ? Je choisis un seul point à travailler.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Écrire « et puis » partout : varie les mots de liaison.</li>
        <li>Utiliser toujours faire, dire, il y a : cherche un verbe plus précis.</li>
      </ul>
      <div class="regle">🔑 Un bon texte se construit en plusieurs fois : je prépare, j'écris, je relis, j'améliore.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Écrire un texte court et cohérent à partir d'un brouillon.</li>
        <li>Choisir la bonne ponctuation.</li>
        <li>Améliorer ton texte à partir de conseils.</li>
      </ul>`},
    {id: "culture-litteraire-cm1", title: "Héros, merveilleux et morale", content: `
      <h4>Pourquoi lire des histoires ?</h4>
      <p>Au CM1 et au CM2, tes lectures tournent autour de grands thèmes : les héros, le merveilleux et l'étrange, les autres vies, la morale, la poésie, et la découverte de soi. Chaque livre te pose une question.</p>
      <h4>Héroïnes et héros</h4>
      <p>Le <strong>héros</strong> ou l'<strong>héroïne</strong> est le personnage principal. Ce n'est pas toujours quelqu'un de très fort. Il peut être petit, rusé, peureux ou se tromper.</p>
      <ul>
        <li>Ses <strong>qualités</strong> : courage, ruse, générosité, patience.</li>
        <li>Ses <strong>faiblesses</strong> : peur, orgueil, colère.</li>
        <li>Ses <strong>motivations</strong> : ce qui le pousse à agir (sauver quelqu'un, rentrer chez lui, être libre).</li>
      </ul>
      <div class="exemple">Dans le conte de Charles Perrault, le Petit Poucet est le plus petit de ses frères et on ne l'écoute pas. Pourtant, c'est lui qui les sauve, grâce à sa ruse. Sa faiblesse : il est petit. Sa motivation : sauver sa famille.</div>
      <h4>Le merveilleux et l'étrange</h4>
      <table><tr><th></th><th>Merveilleux</th><th>Étrange</th></tr>
        <tr><td>Ce qui se passe</td><td>de la magie : fées, ogres, animaux qui parlent</td><td>un fait bizarre, difficile à expliquer</td></tr>
        <tr><td>Réaction</td><td>les personnages trouvent cela normal</td><td>les personnages sont inquiets ou doutent</td></tr>
        <tr><td>Exemple</td><td>La fée changea la citrouille en carrosse.</td><td>Chaque nuit, l'horloge cassée sonnait treize coups.</td></tr>
      </table>
      <p>Ces histoires parlent de la peur, du rêve et de la curiosité. Demande-toi : qu'est-ce que je ressens, et quels mots me font ressentir cela ?</p>
      <h4>Vivre d'autres vies</h4>
      <p>Un récit te met à la place d'un enfant d'un autre pays ou d'une autre époque. <strong>S'identifier</strong> à un personnage, c'est se sentir proche de lui. On peut aussi ne pas être d'accord avec lui. Comprendre ce qu'un autre ressent s'appelle l'<strong>empathie</strong>.</p>
      <h4>La morale</h4>
      <p>La <strong>morale</strong> est la leçon que l'on tire d'une histoire. Dans une fable, elle est parfois écrite au début ou à la fin, et parfois à deviner.</p>
      <div class="exemple">Dans « Le Lièvre et la Tortue », Jean de La Fontaine écrit : « Rien ne sert de courir ; il faut partir à point. » Le lièvre, trop sûr de lui, part trop tard et perd la course. Leçon : mieux vaut s'y prendre à temps que compter sur sa facilité.</div>
      <p>Tu as le droit de discuter une morale : le personnage a-t-il été juste ? Quelles sont les conséquences de son acte pour les autres ? Les histoires parlent souvent de justice, de liberté, de tolérance, de respect des différences et de protection de la nature.</p>
      <h4>Se découvrir avec les autres</h4>
      <p>Au fil du récit, un personnage <strong>change</strong> grâce à ses rencontres et à ses épreuves. Compare-le au début et à la fin.</p>
      <div class="exemple">Début : Malo n'ose parler à personne. Milieu : il aide une voisine à retrouver son chien. Fin : il invite ses voisins à une fête. Ce qui a changé : il a pris confiance en lui.</div>
      <h4>Méthode : présenter un personnage</h4>
      <p>1) Je dis qui il est. 2) Je donne une qualité et une faiblesse. 3) Je dis ce qu'il veut. 4) Je prouve avec une action du texte. 5) Je donne mon avis.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Le héros n'est pas toujours parfait ni toujours gentil.</li>
        <li>La morale n'est pas le résumé : c'est la leçon.</li>
      </ul>
      <div class="regle">🔑 Devant un personnage, demande-toi : que veut-il ? que fait-il ? a-t-il raison ? a-t-il changé ?</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Décrire un héros avec ses qualités, ses faiblesses et ses motivations.</li>
        <li>Reconnaître le merveilleux et l'étrange.</li>
        <li>Expliquer une morale et donner ton avis.</li>
        <li>Relier un livre à un autre livre ou à ta vie.</li>
      </ul>`},
    {id: "poesie-cm1", title: "La poésie", content: `
      <h4>À quoi reconnaît-on un poème ?</h4>
      <ul>
        <li>Un <strong>vers</strong> est une ligne du poème.</li>
        <li>Une <strong>strophe</strong> est un groupe de vers, séparé des autres par une ligne blanche. Une strophe de quatre vers est un <strong>quatrain</strong>.</li>
        <li>Une <strong>rime</strong> est le même son à la fin de deux vers.</li>
        <li>Un <strong>recueil</strong> est un livre qui réunit des poèmes.</li>
      </ul>
      <p>Attention : certains poèmes n'ont pas de rimes. Ce qui compte surtout, ce sont les images, les sons et l'émotion.</p>
      <h4>Un exemple</h4>
      <div class="exemple">Le vent se promène au jardin,<br>Il feuillette un livre d'images,<br>Il ébouriffe le vieux pin<br>Et fait danser tous les feuillages.</div>
      <p>C'est un quatrain. « Jardin » rime avec « pin », et « images » rime avec « feuillages ». Les rimes alternent : on dit qu'elles sont <strong>croisées</strong>. Le vent agit comme une personne : il se promène et feuillette un livre.</p>
      <h4>Les sortes de rimes</h4>
      <table><tr><th>Rimes</th><th>Ordre des sons</th></tr>
        <tr><td>suivies</td><td>A A B B</td></tr>
        <tr><td>croisées</td><td>A B A B</td></tr>
        <tr><td>embrassées</td><td>A B B A</td></tr>
      </table>
      <h4>Le poète joue avec les mots</h4>
      <ul>
        <li><strong>Avec les images</strong> : il compare deux choses. <em>La lune ronde comme une assiette.</em></li>
        <li><strong>Avec les sons</strong> : il répète un son. <em>Le serpent siffle sous les saules.</em></li>
        <li><strong>Avec la forme</strong> : il dessine avec les lignes du texte. C'est un <strong>calligramme</strong>.</li>
        <li><strong>Avec les règles</strong> : il invente des mots, change l'ordre des mots ou supprime la ponctuation. Ce n'est pas une faute, c'est un choix.</li>
      </ul>
      <div class="exemple">« Il neigeotte des plumettes. » Les mots « neigeotte » et « plumettes » sont inventés. On les comprend grâce à neige et à plume, et au suffixe -ette, qui veut dire « petit ».</div>
      <h4>Dire ce que l'on ressent</h4>
      <p>Il n'y a pas une seule bonne réponse, mais il faut s'appuyer sur les mots du poème.</p>
      <div class="exemple">« Ce poème me paraît joyeux, parce que le vent <em>se promène</em> et <em>fait danser</em> les feuilles. »</div>
      <h4>Écrire un poème : méthode</h4>
      <ul>
        <li>1. Je choisis un sujet simple : la pluie, un objet, une couleur.</li>
        <li>2. Je note des mots : ce que je vois, entends, sens, ressens.</li>
        <li>3. Je fais des images avec « comme ».</li>
        <li>4. J'écris un vers par ligne. Je peux répéter le même début : <em>J'aime … J'aime …</em></li>
        <li>5. Je lis à voix haute et je change les mots qui sonnent mal.</li>
      </ul>
      <h4>Apprendre et réciter</h4>
      <p>J'apprends strophe par strophe. Je cherche d'abord le sens, puis je répète. Quand je récite, je fais des pauses et je mets le ton.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Un vers n'est pas forcément une phrase : la phrase peut continuer à la ligne suivante.</li>
        <li>Une rime s'entend. Deux mots peuvent rimer sans s'écrire pareil : <em>pain, matin</em>.</li>
        <li>Une fable est souvent en vers, mais elle raconte aussi une histoire.</li>
      </ul>
      <div class="regle">🔑 Vers = ligne. Strophe = groupe de vers. Rime = même son en fin de vers. Un poème se reconnaît aussi à ses images et à ses jeux sur les mots.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Compter les vers et les strophes, trouver les rimes.</li>
        <li>Repérer une image ou un mot inventé, et dire l'effet produit.</li>
        <li>Écrire quelques vers sur un sujet simple.</li>
      </ul>`},
    {id: "vocabulaire-matieres-cm1", title: "Les mots des matières", content: `
      <h4>Chaque matière a ses mots</h4>
      <p>Pour bien comprendre une leçon, il faut connaître ses mots précis. Les listes ci-dessous sont des exemples : complète-les avec les mots de ta classe.</p>
      <table><tr><th>Matière</th><th>Mot</th><th>Sens</th></tr>
        <tr><td>Mathématiques</td><td>dénominateur</td><td>nombre du bas d'une fraction</td></tr>
        <tr><td>Mathématiques</td><td>perpendiculaires</td><td>se dit de deux droites qui se coupent à angle droit</td></tr>
        <tr><td>Sciences</td><td>espèce</td><td>groupe d'êtres vivants qui se ressemblent et peuvent avoir ensemble des petits, eux-mêmes capables d'en avoir</td></tr>
        <tr><td>Sciences</td><td>hypothèse</td><td>réponse possible, que l'on va vérifier</td></tr>
        <tr><td>Histoire</td><td>siècle</td><td>durée de cent ans</td></tr>
        <tr><td>Histoire</td><td>vestige</td><td>reste d'une construction ou d'un objet ancien</td></tr>
        <tr><td>Géographie</td><td>relief</td><td>formes du terrain : plaines, plateaux, montagnes</td></tr>
        <tr><td>Géographie</td><td>littoral</td><td>zone où la terre rencontre la mer</td></tr>
        <tr><td>Enseignement moral et civique</td><td>droit</td><td>ce que la loi permet ou garantit à chacun</td></tr>
        <tr><td>Arts</td><td>portrait</td><td>image qui représente une personne</td></tr>
      </table>
      <h4>Le même mot dans deux matières</h4>
      <p>Un mot <strong>polysémique</strong> a plusieurs sens. Cherche toujours dans quelle matière tu es.</p>
      <table><tr><th>Mot</th><th>Un sens</th><th>Un autre sens</th></tr>
        <tr><td>échelle</td><td>géographie : rapport entre une distance sur la carte et la distance réelle</td><td>objet pour grimper</td></tr>
        <tr><td>volume</td><td>mathématiques : place occupée dans l'espace</td><td>musique : force du son</td></tr>
        <tr><td>bouche</td><td>corps : on mange avec</td><td>géographie, au pluriel : endroit où un fleuve se jette dans la mer</td></tr>
        <tr><td>courant</td><td>sciences : courant électrique</td><td>eau qui avance dans une rivière</td></tr>
        <tr><td>sujet</td><td>grammaire : il commande le verbe</td><td>thème dont on parle</td></tr>
      </table>
      <h4>Ranger les mots pour les retenir</h4>
      <p>Un mot se retient mieux avec d'autres mots. On peut faire des <strong>boîtes</strong> : un mot <strong>générique</strong> sur l'étiquette, des mots <strong>particuliers</strong> dedans. Le mot générique s'appelle aussi un <strong>hyperonyme</strong>, et les mots particuliers des <strong>hyponymes</strong>.</p>
      <div class="exemple">siège : tabouret, banc, chaise, fauteuil.<br>cours d'eau : ruisseau, rivière, fleuve, torrent.</div>
      <p>On peut aussi ranger du plus faible au plus fort, c'est une <strong>gradation</strong> : <em>tiède, chaud, brûlant</em>.</p>
      <h4>Des expressions qui forment un tout</h4>
      <p>Plusieurs mots ensemble ont parfois un seul sens. Il ne faut pas les comprendre mot à mot.</p>
      <ul>
        <li><em>une poule mouillée</em> : une personne peureuse ;</li>
        <li><em>sur un pied d'égalité</em> : de façon égale, sans avantage ;</li>
        <li><em>donner son feu vert</em> : donner l'autorisation.</li>
      </ul>
      <h4>Méthode : apprendre un mot nouveau</h4>
      <p>1) Je note la phrase où je l'ai rencontré. 2) J'écris son sens avec mes mots. 3) J'ajoute sa classe, sa famille, un synonyme ou un contraire. 4) Je l'emploie dans une phrase à moi. 5) Je le relis une semaine plus tard.</p>
      <div class="exemple">vestige, nom masculin. Phrase lue : « On a trouvé des vestiges romains. » Synonyme : reste. Ma phrase : « Ce mur est le vestige d'un château. »</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Connaître un sens d'un mot ne suffit pas : vérifie qu'il va avec la phrase.</li>
        <li>Évite « truc », « chose » et « machin » : cherche le mot précis.</li>
      </ul>
      <div class="regle">🔑 Un mot nouveau : je le comprends dans sa phrase, je le range avec d'autres, je le réemploie.</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Expliquer un mot d'une leçon avec tes mots.</li>
        <li>Choisir le bon sens d'un mot selon la matière.</li>
        <li>Trouver le mot générique d'une liste.</li>
        <li>Réemployer les mots appris, à l'oral et à l'écrit.</li>
      </ul>`},
    {id: "ecrire-apprendre-cm1", title: "Écrire pour apprendre", content: `
      <h4>À quoi sert d'écrire en classe ?</h4>
      <p>On n'écrit pas seulement des histoires. On écrit aussi pour <strong>trier</strong>, <strong>réfléchir</strong>, <strong>comprendre</strong> et <strong>retenir</strong>, dans toutes les matières.</p>
      <h4>Repérer et trier des informations</h4>
      <p>Méthode : 1) je lis la question ; 2) je souligne seulement ce qui y répond ; 3) je range dans une liste ou un tableau ; 4) j'écris des mots-clés, pas des phrases entières.</p>
      <div class="exemple">Texte : « Le hérisson vit dans les haies et les jardins. Tout le monde le trouve mignon. Il mange des insectes et des vers de terre. Il dort pendant l'hiver. »<br>Question : Comment vit le hérisson ?<br>Lieu : haies, jardins. Nourriture : insectes, vers de terre. Hiver : il dort.<br>« Tout le monde le trouve mignon » ne répond pas à la question : je ne le garde pas.</div>
      <h4>Écrire une hypothèse</h4>
      <p>Une <strong>hypothèse</strong> est une réponse possible, avant de vérifier. <em>Je pense que le glaçon fondra plus vite au soleil, parce qu'il y fait plus chaud.</em> Après l'expérience ou la lecture, j'écris si elle était juste.</p>
      <h4>Expliquer un point de vue</h4>
      <p>Un <strong>point de vue</strong> est ce que l'on pense. Il faut l'expliquer, en trois temps :</p>
      <ul>
        <li>1. mon idée : <em>Je pense que …</em></li>
        <li>2. ma raison : <em>parce que …</em></li>
        <li>3. un exemple : <em>Par exemple, …</em></li>
      </ul>
      <div class="exemple">Je pense que la cour a besoin d'arbres, parce qu'ils donnent de l'ombre. Par exemple, en juin, il n'y a aucun coin frais pour jouer.</div>
      <h4>Redire l'essentiel d'une leçon</h4>
      <p><strong>Reformuler</strong>, c'est redire avec ses mots, sans changer le sens.</p>
      <ul>
        <li>1. Je relis la leçon et je cache la feuille.</li>
        <li>2. Je dis à voix haute ce que j'ai compris.</li>
        <li>3. J'écris deux ou trois phrases avec les mots importants.</li>
        <li>4. Je compare avec la leçon et avec un camarade : ai-je oublié quelque chose ?</li>
      </ul>
      <div class="exemple">Leçon : « Le nom noyau donne son genre et son nombre au déterminant et à l'adjectif. »<br>Reformulation : « Dans un groupe nominal, c'est le nom qui commande. Les autres mots s'accordent avec lui. »</div>
      <h4>Écrire pour s'entraîner</h4>
      <p>Une ou deux phrases suffisent pour utiliser une règle ou un mot nouveau.</p>
      <ul>
        <li>Avec une règle : <em>J'écris une phrase avec un sujet au pluriel et un adjectif épithète.</em> Les vieux volets claquent.</li>
        <li>Avec un mot : <em>J'emploie « vestige ».</em> Ce mur est un vestige du château.</li>
        <li>En transformant : je réécris la phrase à la forme négative ou au futur.</li>
      </ul>
      <h4>Améliorer une phrase avec les manipulations</h4>
      <div class="exemple">Départ : Le chien aboie.<br>J'ajoute : Le <strong>gros</strong> chien aboie <strong>dans la cour</strong>.<br>Je déplace : <strong>Dans la cour</strong>, le gros chien aboie.<br>Je remplace : Dans la cour, le gros chien <strong>grogne</strong>.</div>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Tout souligner, c'est ne rien trier.</li>
        <li>Recopier n'est pas reformuler.</li>
        <li>« C'est bien » ou « c'est nul » ne suffit pas : dis pourquoi.</li>
      </ul>
      <div class="regle">🔑 J'écris pour trier (mots-clés), pour expliquer (idée, raison, exemple), pour retenir (avec mes mots).</div>
      <h4>Ce que tu dois savoir faire</h4>
      <ul>
        <li>Choisir et ranger les informations utiles d'un texte.</li>
        <li>Écrire une hypothèse et un point de vue expliqué.</li>
        <li>Redire l'essentiel d'une leçon avec tes mots.</li>
        <li>Écrire une phrase qui applique une règle.</li>
      </ul>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["phrases-cm1","classes-cm1","present-cm1","lecture-cm1"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["sujet-verbe-cm1","groupe-nominal-cm1","imparfait-cm1","formation-mots-cm1"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["accord-gn-cm1","futur-cm1","sens-mots-cm1","culture-litteraire-cm1"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["complements-cm1","passe-compose-cm1","ecriture-cm1","ecrire-apprendre-cm1"]},
    {"id":"p5","label":"Période 5","dates":"Mai–Juin","themeIds":["pronoms-cm1","orthographe-mots-cm1","vocabulaire-matieres-cm1","poesie-cm1"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["phrases-cm1","classes-cm1","sujet-verbe-cm1","groupe-nominal-cm1","accord-gn-cm1","complements-cm1","pronoms-cm1","present-cm1","imparfait-cm1","futur-cm1","passe-compose-cm1","formation-mots-cm1","sens-mots-cm1","vocabulaire-matieres-cm1","orthographe-mots-cm1","lecture-cm1","culture-litteraire-cm1","poesie-cm1","ecriture-cm1","ecrire-apprendre-cm1"]}
  ]
};
