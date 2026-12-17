// Français 3e (programme du cycle 4, 2015 modifié 2018 et 2020 ; brevet 2027)
COURS["francais-3e"] = {
  label: "Français 3e",
  shortLabel: "Français",
  icon: "📖",
  level: "3e",
  color: "francais",
  cardClass: "francais",
  themeClass: "francais-theme",
  badgeClass: "badge-cm2-f",
  desc: "Grammaire, figures de style, questionnements de 3e, méthode du brevet",
  themes: [
    {id: "classes-fonctions", title: "Classes et fonctions des mots", content: `
      <h4>Classe ou fonction : deux questions différentes</h4>
      <p>La <strong>classe</strong> (ou nature) d'un mot dit <em>ce qu'il est</em> : elle ne change pas, on la trouve dans le dictionnaire. La <strong>fonction</strong> dit <em>le rôle qu'il joue</em> dans une phrase précise : elle change selon la phrase. Dans « Le <strong>chat</strong> dort » et « J'adore ce <strong>chat</strong> », « chat » est toujours un nom, mais il est d'abord sujet, puis COD.</p>
      <h4>Les classes de mots</h4>
      <p><strong>Classes variables</strong> (le mot change de forme) :</p>
      <ul>
        <li><strong>Nom</strong> : commun (table) ou propre (Paris).</li>
        <li><strong>Déterminant</strong> : article défini (le, la, les), indéfini (un, une, des), partitif (du, de la), démonstratif (ce, cette), possessif (mon, leur), interrogatif ou exclamatif (quel), indéfini (chaque, aucun, plusieurs), numéral (trois).</li>
        <li><strong>Adjectif qualificatif</strong> : il qualifie un nom (un ciel <em>gris</em>).</li>
        <li><strong>Pronom</strong> : il remplace ou désigne : personnel (je, le, lui, en, y), possessif (le mien), démonstratif (celui-ci, cela), relatif (qui, que, dont, où, lequel), interrogatif (qui ?, lequel ?), indéfini (personne, chacun, rien).</li>
        <li><strong>Verbe</strong> : il se conjugue.</li>
      </ul>
      <p><strong>Classes invariables</strong> :</p>
      <ul>
        <li><strong>Adverbe</strong> : il modifie un verbe, un adjectif, un autre adverbe ou une phrase (vite, très, hier, heureusement).</li>
        <li><strong>Préposition</strong> : à, de, pour, par, avec, sans, dans, en, chez, sur...</li>
        <li><strong>Conjonction de coordination</strong> : mais, ou, et, donc, or, ni, car.</li>
        <li><strong>Conjonction de subordination</strong> : que, quand, comme, si, puisque, lorsque, quoique, et les locutions (parce que, bien que, afin que, pour que...).</li>
        <li><strong>Interjection</strong> : hélas ! oh !</li>
      </ul>
      <p><strong>Piège</strong> : « que » peut être pronom relatif (le livre <em>que</em> je lis : il a un antécédent), conjonction de subordination (je crois <em>que</em> tu as raison : pas d'antécédent), pronom interrogatif (<em>Que</em> veux-tu ?) ou adverbe exclamatif (<em>Que</em> c'est beau !). « Le, la, les » sont déterminants devant un nom et pronoms devant un verbe (je <em>la</em> vois).</p>
      <h4>Les fonctions autour du verbe</h4>
      <ul>
        <li><strong>Sujet</strong> : répond à « qui est-ce qui ? / qu'est-ce qui ? » + verbe ; on peut l'encadrer par « c'est... qui ». Il peut être inversé (« Au loin brillait <em>la mer</em> »).</li>
        <li><strong>COD</strong> (complément d'objet direct) : sans préposition, répond à « quoi ? / qui ? » après le verbe.</li>
        <li><strong>COI</strong> (complément d'objet indirect) : introduit par une préposition (parler <em>à son frère</em>, se souvenir <em>de l'été</em>).</li>
        <li><strong>COS</strong> (complément d'objet second) : deuxième complément d'un verbe qui a déjà un COD (donner un livre <em>à Léa</em>).</li>
        <li><strong>Attribut du sujet</strong> : après un verbe d'état (être, paraître, sembler, devenir, demeurer, rester, avoir l'air), il dit une caractéristique du sujet (Elle semble <em>fatiguée</em>). Il existe aussi l'<strong>attribut du COD</strong> (On l'a élu <em>délégué</em>).</li>
        <li><strong>Complément d'agent</strong> : dans une phrase passive, introduit par « par » ou « de ».</li>
      </ul>
      <h4>Les compléments de phrase (circonstanciels)</h4>
      <p>Ils sont <strong>supprimables et déplaçables</strong> : temps, lieu, cause, conséquence, but, manière, moyen, comparaison, opposition, condition. Exemple : « <em>Chaque matin</em>, il court <em>dans le parc</em> <em>pour garder la forme</em>. » (temps, lieu, but).</p>
      <h4>Les fonctions dans le groupe nominal</h4>
      <ul>
        <li><strong>Épithète</strong> : adjectif collé au nom (un <em>vieux</em> livre).</li>
        <li><strong>Épithète détachée</strong> (ou apposée) : séparée par une virgule (<em>Épuisé</em>, il s'assit).</li>
        <li><strong>Apposition</strong> : nom ou GN détaché qui désigne la même réalité (Paris, <em>capitale de la France</em>).</li>
        <li><strong>Complément du nom</strong> : souvent introduit par une préposition (une tasse <em>de thé</em>).</li>
        <li><strong>Complément de l'adjectif</strong> : fier <em>de son fils</em>.</li>
        <li><strong>Proposition subordonnée relative</strong> : complément de l'antécédent.</li>
      </ul>
      <h4>Au brevet</h4>
      <p>On demande souvent : « Donnez la classe et la fonction du mot souligné » ou « Relevez un complément circonstanciel et précisez sa nuance ». Répondez toujours avec les deux informations et justifiez (exemple : « "fatigué" est un adjectif qualificatif, attribut du sujet "elle", car il suit le verbe d'état "sembler" »).</p>
    `},
    {id: "phrase-complexe", title: "La phrase complexe : relatives, conjonctives, circonstancielles", content: `
      <h4>Phrase simple et phrase complexe</h4>
      <p>Une <strong>proposition</strong> est un ensemble organisé autour d'un verbe conjugué. Une phrase <strong>simple</strong> a un seul verbe conjugué ; une phrase <strong>complexe</strong> en a plusieurs. Pour compter les propositions, comptez les verbes conjugués.</p>
      <ul>
        <li><strong>Juxtaposition</strong> : propositions séparées par une virgule, un point-virgule ou deux-points (Il pleut, je reste).</li>
        <li><strong>Coordination</strong> : liées par une conjonction de coordination ou un adverbe de liaison (Il pleut, <em>donc</em> je reste).</li>
        <li><strong>Subordination</strong> : une proposition <strong>subordonnée</strong> dépend d'une proposition <strong>principale</strong> ; elle est introduite par un mot subordonnant (Je reste <em>parce qu'il pleut</em>).</li>
      </ul>
      <h4>1. La subordonnée relative</h4>
      <p>Introduite par un <strong>pronom relatif</strong> : qui, que, quoi, dont, où, lequel (et ses formes : auquel, duquel, laquelle...). Elle complète un nom ou un pronom appelé <strong>antécédent</strong>. Sa fonction : <strong>complément de l'antécédent</strong>.</p>
      <ul>
        <li>« Le roman <em>que je lis</em> est passionnant » : antécédent « roman », « que » est COD de « lis ».</li>
        <li>« La ville <em>où je suis né</em> » : « où » est complément de lieu.</li>
        <li>« L'ami <em>dont je te parle</em> » : « dont » remplace « de l'ami » (COI de « parle »).</li>
      </ul>
      <p>On distingue la relative <strong>déterminative</strong> (indispensable au sens, sans virgule) et la relative <strong>explicative</strong> (entre virgules, supprimable : « Mon frère, <em>qui habite à Lyon</em>, vient demain »).</p>
      <h4>2. La subordonnée conjonctive complétive</h4>
      <p>Introduite par la conjonction <strong>« que »</strong> (sans antécédent). Elle est le plus souvent <strong>COD du verbe</strong> de la principale : « Je pense <em>que tu as raison</em> » (on peut la remplacer par « cela »). Elle peut aussi être sujet (<em>Qu'il vienne</em> me ferait plaisir) ou attribut.</p>
      <p>Mode : <strong>indicatif</strong> après un verbe de certitude ou de parole (je sais, je dis que...) ; <strong>subjonctif</strong> après un verbe de volonté, de sentiment, de doute (je veux, je crains, je doute que...).</p>
      <p><strong>L'interrogative indirecte</strong> est aussi une subordonnée complétive, introduite par si, qui, ce que, où, quand, comment, pourquoi : « Je me demande <em>s'il viendra</em> » (COD de « demande »).</p>
      <h4>3. La subordonnée conjonctive circonstancielle</h4>
      <p>Introduite par une conjonction ou locution conjonctive de subordination (sauf « que » seul). Elle est <strong>complément circonstanciel</strong> (complément de phrase) : souvent déplaçable et supprimable.</p>
      <table>
        <tr><th>Circonstance</th><th>Mots introducteurs</th><th>Mode</th></tr>
        <tr><td>Temps</td><td>quand, lorsque, pendant que, dès que, après que / avant que, jusqu'à ce que</td><td>indicatif (subjonctif après « avant que », « jusqu'à ce que »)</td></tr>
        <tr><td>Cause</td><td>parce que, puisque, comme, étant donné que, vu que</td><td>indicatif</td></tr>
        <tr><td>Conséquence</td><td>si bien que, de sorte que, si... que, tellement... que</td><td>indicatif</td></tr>
        <tr><td>But</td><td>pour que, afin que, de peur que</td><td>subjonctif</td></tr>
        <tr><td>Opposition / concession</td><td>bien que, quoique, alors que, même si, tandis que</td><td>subjonctif (bien que, quoique) ; indicatif (alors que, même si)</td></tr>
        <tr><td>Condition / hypothèse</td><td>si, à condition que, pourvu que, au cas où</td><td>indicatif après « si » ; subjonctif après « à condition que » ; conditionnel après « au cas où »</td></tr>
        <tr><td>Comparaison</td><td>comme, ainsi que, de même que, plus... que</td><td>indicatif</td></tr>
      </table>
      <p><strong>Pièges</strong> : « après que » se construit avec l'indicatif (après qu'il <em>est</em> parti) ; « avant que » avec le subjonctif. Après « si » de condition, jamais de conditionnel : « Si j'<em>avais</em> le temps, je viendrais » (et non « si j'aurais »). « Comme » peut exprimer la cause (Comme il pleuvait, je suis resté), le temps (Comme il sortait, le téléphone sonna) ou la comparaison.</p>
      <h4>Méthode pour identifier une subordonnée</h4>
      <ul>
        <li>Le mot introducteur a-t-il un antécédent ? Oui : relative (pronom relatif).</li>
        <li>Non, et c'est « que » après un verbe : conjonctive complétive (COD).</li>
        <li>Mot interrogatif après un verbe comme « demander », « savoir », « ignorer » : interrogative indirecte.</li>
        <li>Conjonction exprimant une circonstance : circonstancielle, dont on précise la nuance.</li>
      </ul>
      <p>Au brevet : « Quelle est la nature (classe) de la proposition soulignée ? Quelle est sa fonction ? » Réponse type : « C'est une proposition subordonnée conjonctive circonstancielle de cause introduite par "parce que" ; elle est complément circonstanciel de cause du verbe "partir". »</p>
    `},
    {id: "verbe-modes-temps-voix", title: "Le verbe : modes, temps, valeurs et voix", content: `
      <h4>Les modes</h4>
      <ul>
        <li><strong>Modes personnels</strong> (ils se conjuguent selon les personnes) : <strong>indicatif</strong> (action réelle, située dans le temps), <strong>subjonctif</strong> (action envisagée, souhaitée, redoutée, douteuse : il faut que tu <em>viennes</em>), <strong>conditionnel</strong> (souvent rattaché à l'indicatif aujourd'hui), <strong>impératif</strong> (ordre, conseil, sans sujet exprimé : <em>Viens</em> !).</li>
        <li><strong>Modes impersonnels</strong> : <strong>infinitif</strong> (chanter), <strong>participe</strong> présent (chantant) et passé (chanté), <strong>gérondif</strong> (en chantant).</li>
      </ul>
      <h4>Les temps de l'indicatif et leurs valeurs</h4>
      <ul>
        <li><strong>Présent</strong> : d'énonciation (ce qui se passe au moment où l'on parle) ; d'habitude (Je me lève à 7 h) ; de vérité générale (La Terre tourne autour du Soleil) ; de narration ou historique (dans un récit au passé, pour rendre l'action vivante) ; futur ou passé proche (J'arrive ! Il sort d'ici).</li>
        <li><strong>Imparfait</strong> : arrière-plan du récit (description, circonstances), action en cours de déroulement, habitude dans le passé (Chaque été, nous <em>allions</em> à la mer).</li>
        <li><strong>Passé simple</strong> : premier plan du récit, actions ponctuelles, brèves, achevées, qui font avancer l'histoire. Couple clé : « Je <em>lisais</em> (arrière-plan) quand le téléphone <em>sonna</em> (premier plan) ».</li>
        <li><strong>Passé composé</strong> : action passée achevée liée au présent ; il remplace le passé simple à l'oral et dans les récits écrits à la première personne (journal, témoignage).</li>
        <li><strong>Plus-que-parfait</strong> : action antérieure à une autre action passée (Il <em>avait</em> déjà <em>mangé</em> quand je suis arrivé).</li>
        <li><strong>Passé antérieur</strong> : action antérieure à une action au passé simple, souvent après « quand, dès que, lorsque » (Dès qu'il <em>eut fini</em>, il sortit).</li>
        <li><strong>Futur simple</strong> : action à venir, ordre atténué (Tu <em>feras</em> tes devoirs), prédiction.</li>
        <li><strong>Futur antérieur</strong> : action future antérieure à une autre action future (Quand tu <em>auras fini</em>, tu sortiras).</li>
      </ul>
      <h4>Le conditionnel et ses valeurs</h4>
      <ul>
        <li><strong>Futur dans le passé</strong> : Il disait qu'il <em>viendrait</em>.</li>
        <li><strong>Hypothèse, irréel</strong> : Si j'étais riche, je <em>voyagerais</em> (irréel du présent) ; si j'avais su, je <em>serais venu</em> (conditionnel passé : irréel du passé).</li>
        <li><strong>Politesse</strong> : <em>Pourriez</em>-vous m'aider ?</li>
        <li><strong>Information non vérifiée</strong> : L'accident <em>aurait fait</em> deux blessés.</li>
        <li><strong>Souhait, imaginaire</strong> : J'<em>aimerais</em> partir ; On <em>serait</em> des pirates.</li>
      </ul>
      <p><strong>Piège d'orthographe</strong> : futur « je chanterai » (sans s) / conditionnel « je chanterais ». Astuce : remplacez par « nous » : nous chanterons (futur) / nous chanterions (conditionnel).</p>
      <h4>Le subjonctif</h4>
      <p>Il s'emploie après les verbes de volonté, d'ordre, de souhait, de crainte, de doute (je veux que, je crains que, il faut que), après certaines conjonctions (pour que, bien que, avant que, afin que, à condition que), et seul pour un souhait ou un ordre à la 3e personne (Qu'il <em>entre</em> !).</p>
      <h4>Voix active et voix passive</h4>
      <p>À la <strong>voix active</strong>, le sujet fait l'action : « Le chat <em>attrape</em> la souris. » À la <strong>voix passive</strong>, le sujet subit l'action : « La souris <em>est attrapée</em> par le chat. »</p>
      <ul>
        <li>Transformation : le <strong>COD</strong> de l'actif devient <strong>sujet</strong> du passif ; le sujet de l'actif devient <strong>complément d'agent</strong> (introduit par « par » ou « de »).</li>
        <li>Construction : auxiliaire <strong>être</strong> conjugué au <strong>temps du verbe actif</strong> + participe passé accordé avec le sujet. « Le chat <em>a attrapé</em> la souris » (passé composé) devient « La souris <em>a été attrapée</em> par le chat » (« être » au passé composé).</li>
        <li>Seuls les verbes ayant un COD peuvent passer au passif.</li>
        <li>Le complément d'agent peut être absent : « Le musée a été fermé. » Si le sujet actif est « on », il disparaît au passif : « On a volé le tableau » devient « Le tableau a été volé ».</li>
        <li><strong>Effets</strong> : mettre en valeur celui qui subit, cacher l'auteur d'une action (dans un texte qui dénonce, ou pour rester vague), présenter un fait de façon objective.</li>
      </ul>
      <p><strong>Piège</strong> : « Il est parti » n'est pas un passif : c'est le passé composé actif de « partir », verbe qui se conjugue avec « être ». Test : on ne peut pas ajouter de complément d'agent.</p>
    `},
    {id: "discours-rapporte", title: "Le discours rapporté : direct, indirect, indirect libre", content: `
      <h4>Les trois façons de rapporter des paroles</h4>
      <ul>
        <li><strong>Discours direct</strong> : les paroles sont citées telles quelles, avec deux-points, guillemets ou tirets de dialogue, et souvent un verbe de parole (dit-il, s'écria-t-elle). Il garde l'énonciation du personnage (je, tu, ici, maintenant, présent). Effet : vivacité, réalisme, théâtralité.</li>
        <li><strong>Discours indirect</strong> : les paroles sont intégrées au récit dans une subordonnée introduite par un verbe de parole (dire que, demander si, ordonner de...). Plus de guillemets, et les marques de personne, de temps et de lieu sont transformées. Effet : le narrateur résume, garde le contrôle, rythme plus rapide.</li>
        <li><strong>Discours indirect libre</strong> : mélange des deux, sans verbe introducteur ni subordination, mais avec les transformations de personnes et de temps du discours indirect. « Il soupira. Demain, il partirait, il ne reverrait plus jamais cette maison ! » Effet : on entend la voix ou les pensées du personnage à travers le récit.</li>
        <li><strong>Discours narrativisé</strong> : les paroles sont seulement mentionnées (Il lui raconta ses vacances).</li>
      </ul>
      <h4>Passer du direct à l'indirect : les transformations</h4>
      <p><strong>1. Ponctuation et construction</strong> : on supprime les deux-points et les guillemets ; on ajoute un verbe introducteur et un subordonnant.</p>
      <ul>
        <li>Phrase déclarative : <em>que</em> (Il dit : « Je suis fatigué. » devient Il dit <em>qu'il</em> est fatigué).</li>
        <li>Question totale (réponse oui/non) : <em>si</em> (« Viens-tu ? » devient Il demande <em>si</em> je viens).</li>
        <li>Question partielle : <em>qui, ce que, ce qui, où, quand, comment, pourquoi</em> (« Que fais-tu ? » devient Il demande <em>ce que</em> je fais). Attention : plus d'inversion du sujet ni de point d'interrogation.</li>
        <li>Phrase injonctive (ordre) : <em>de</em> + infinitif (« Sors ! » devient Il m'ordonne <em>de sortir</em>).</li>
      </ul>
      <p><strong>2. Les pronoms et déterminants</strong> changent selon le point de vue : je devient il/elle, mon devient son, nous devient ils, etc.</p>
      <p><strong>3. Les temps (concordance)</strong> : si le verbe introducteur est au passé, les temps reculent :</p>
      <table>
        <tr><th>Discours direct</th><th>Discours indirect (verbe introducteur au passé)</th></tr>
        <tr><td>Présent : « Je pars »</td><td>Imparfait : il dit qu'il partait</td></tr>
        <tr><td>Passé composé : « J'ai fini »</td><td>Plus-que-parfait : qu'il avait fini</td></tr>
        <tr><td>Futur : « Je viendrai »</td><td>Conditionnel présent : qu'il viendrait</td></tr>
        <tr><td>Futur antérieur : « J'aurai fini »</td><td>Conditionnel passé : qu'il aurait fini</td></tr>
        <tr><td>Imparfait, plus-que-parfait, conditionnel</td><td>Inchangés</td></tr>
        <tr><td>Impératif : « Sors ! »</td><td>de + infinitif</td></tr>
      </table>
      <p>Si le verbe introducteur est au présent ou au futur, les temps ne changent pas.</p>
      <p><strong>4. Les indicateurs de temps et de lieu</strong> :</p>
      <ul>
        <li>aujourd'hui devient ce jour-là ; hier devient la veille ; demain devient le lendemain ;</li>
        <li>maintenant devient alors / à ce moment-là ; ici devient là ; ce soir devient ce soir-là ; la semaine prochaine devient la semaine suivante ; il y a deux jours devient deux jours plus tôt.</li>
      </ul>
      <h4>Exemple complet</h4>
      <p>Direct : Elle déclara : « Demain, je partirai d'ici avec mon frère. »<br>Indirect : Elle déclara <em>que le lendemain elle partirait de là avec son frère</em>.</p>
      <h4>Les verbes introducteurs</h4>
      <p>Varier les verbes de parole enrichit une rédaction et donne des indications sur le ton : affirmer, murmurer, hurler, répliquer, rétorquer, balbutier, supplier, ordonner, s'exclamer, avouer, objecter, ricaner.</p>
      <p><strong>Au brevet</strong>, la réécriture demande souvent de passer un passage au discours indirect : n'oubliez aucune transformation (pronoms, temps, indicateurs, ponctuation, subordonnant) et recopiez le reste sans faute.</p>
    `},
    {id: "orthographe-accords-homophones", title: "Orthographe : accords du participe passé et homophones", content: `
      <h4>Le participe passé employé seul</h4>
      <p>Il s'accorde comme un adjectif avec le nom auquel il se rapporte : « des feuilles <em>tombées</em> », « <em>Arrivées</em> en retard, elles s'excusèrent ».</p>
      <h4>Avec l'auxiliaire être</h4>
      <p>Le participe passé s'accorde en genre et en nombre avec le <strong>sujet</strong> : « Elles sont <em>parties</em> », « Les maisons ont été <em>détruites</em> » (passif). Verbes de mouvement et de changement d'état conjugués avec être : aller, venir, partir, arriver, entrer, sortir, naître, mourir, devenir, rester, tomber...</p>
      <h4>Avec l'auxiliaire avoir</h4>
      <p>Il ne s'accorde <strong>jamais avec le sujet</strong>. Il s'accorde avec le <strong>COD seulement si celui-ci est placé avant le verbe</strong>.</p>
      <ul>
        <li>« Elle a <em>mangé</em> des pommes » : COD après, pas d'accord.</li>
        <li>« Les pommes qu'elle a <em>mangées</em> » : COD « qu' » (mis pour « les pommes ») placé avant, accord au féminin pluriel.</li>
        <li>« Ces lettres, je les ai <em>lues</em> » : COD « les » avant.</li>
        <li>« Quelles robes as-tu <em>choisies</em> ? » : COD avant dans l'interrogation.</li>
      </ul>
      <p>Méthode : 1) repérer l'auxiliaire ; 2) avec avoir, chercher le COD (qui ? quoi ?) ; 3) se demander s'il est avant ; 4) chercher ce que représente le pronom (antécédent de « que », nom repris par « les »).</p>
      <p><strong>Pièges</strong> : avec « en » COD, pas d'accord (Des fraises, j'en ai <em>mangé</em>). Pas d'accord si le verbe n'a pas de COD (Les heures qu'il a <em>dormi</em> : « qu' » est complément de durée).</p>
      <h4>Les verbes pronominaux (se laver, s'enfuir...)</h4>
      <p>Ils se conjuguent avec « être », mais la règle est particulière :</p>
      <ul>
        <li>Verbes essentiellement pronominaux (qui n'existent qu'à la forme pronominale : s'enfuir, se souvenir, s'évanouir, s'absenter) : accord avec le sujet (Elles se sont <em>enfuies</em>).</li>
        <li>Autres verbes : on remplace « être » par « avoir » et on applique la règle d'avoir. « Elle s'est <em>lavée</em> » (elle a lavé qui ? se = elle, COD avant : accord). « Elle s'est <em>lavé</em> les mains » (COD « les mains » après : pas d'accord). « Ils se sont <em>parlé</em> » (parler à : « se » est COI, pas d'accord).</li>
      </ul>
      <h4>Infinitif ou participe passé en -é ?</h4>
      <p>Remplacez par un verbe du 3e groupe (prendre / pris) : « Il va <em>manger</em> » (il va prendre) ; « Il a <em>mangé</em> » (il a pris). Après une préposition, on met l'infinitif (pour chanter, sans parler).</p>
      <h4>Les principaux homophones grammaticaux</h4>
      <table>
        <tr><th>Homophones</th><th>Astuce</th></tr>
        <tr><td>a / à</td><td>« a » = verbe avoir (remplaçable par « avait »)</td></tr>
        <tr><td>et / est</td><td>« est » = être (« était »)</td></tr>
        <tr><td>son / sont</td><td>« sont » = être (« étaient »)</td></tr>
        <tr><td>on / ont</td><td>« ont » = avoir (« avaient ») ; « on » = « il »</td></tr>
        <tr><td>ou / où</td><td>« ou » = « ou bien » ; « où » = lieu ou temps</td></tr>
        <tr><td>ce / se</td><td>« se » devant un verbe pronominal (se laver) ; « ce » devant un nom ou = « cela »</td></tr>
        <tr><td>ces / ses / c'est / s'est / sait</td><td>ces = démonstratif (ceux-là) ; ses = possessif (les siens) ; c'est = cela est ; s'est = verbe pronominal au passé ; sait = savoir</td></tr>
        <tr><td>leur / leurs</td><td>« leur » devant un verbe = pronom, toujours invariable (je leur parle) ; devant un nom pluriel = « leurs »</td></tr>
        <tr><td>quel(s) / quelle(s) / qu'elle(s)</td><td>« qu'elle » = « qu'il » au masculin</td></tr>
        <tr><td>quand / quant / qu'en</td><td>quand = lorsque ; quant à = en ce qui concerne ; qu'en = que + en</td></tr>
        <tr><td>sans / s'en / c'en / sent</td><td>sans = contraire de avec ; s'en = verbe pronominal + en (il s'en va)</td></tr>
        <tr><td>peu / peut / peux</td><td>peut, peux = pouvoir (« pouvait ») ; peu = pas beaucoup</td></tr>
        <tr><td>ni / n'y</td><td>n'y = ne + y (il n'y va pas)</td></tr>
        <tr><td>la / l'a / là</td><td>l'a = l'avait ; là = ici / là-bas</td></tr>
        <tr><td>dans / d'en</td><td>dans = préposition de lieu ; d'en = de + en (il vient d'en parler)</td></tr>
        <tr><td>quelque / quel que</td><td>quel que + verbe être, accordé (quelle que soit la raison)</td></tr>
      </table>
      <h4>Autres accords à surveiller</h4>
      <ul>
        <li>Accord sujet-verbe quand le sujet est loin ou inversé (« Que <em>disent</em> les journaux ? »), ou quand c'est « qui » : le verbe s'accorde avec l'antécédent (« C'est moi qui <em>suis</em> »).</li>
        <li>Adjectifs de couleur : invariables s'ils viennent d'un nom (des yeux marron, orange) ou sont composés (des robes bleu clair).</li>
        <li>« Tout » adverbe (= tout à fait) est invariable, sauf devant un adjectif féminin commençant par une consonne : elles sont <em>toutes</em> petites, elles sont <em>tout</em> émues.</li>
      </ul>
    `},
    {id: "vocabulaire-figures", title: "Vocabulaire, registres et figures de style", content: `
      <h4>La formation des mots</h4>
      <ul>
        <li><strong>Radical</strong> + <strong>préfixe</strong> (avant) et/ou <strong>suffixe</strong> (après) : in-croy-able. Une <strong>famille de mots</strong> partage le même radical (terre, terrain, enterrer, territoire).</li>
        <li>Préfixes utiles : in-/im-/dé- (contraire), re- (répétition), pré- (avant), anti- (contre), télé- (loin), auto- (soi-même), bio- (vie).</li>
        <li>Suffixes : -able (possibilité), -ment (adverbe de manière), -ité, -isme, -logie (science de), -cide (qui tue).</li>
        <li><strong>Étymologie</strong> : beaucoup de mots viennent du latin (aqua, l'eau : aquatique) ou du grec (graphein, écrire : autobiographie ; chronos, le temps : chronologie).</li>
      </ul>
      <h4>Sens des mots</h4>
      <ul>
        <li><strong>Sens propre</strong> (premier, concret) / <strong>sens figuré</strong> (imagé) : une <em>tempête</em> de neige / une <em>tempête</em> d'applaudissements.</li>
        <li><strong>Dénotation</strong> (sens objectif) / <strong>connotation</strong> (ce que le mot évoque en plus) : « rouge » connote le sang, la passion, le danger.</li>
        <li><strong>Mélioratif</strong> (valorisant) / <strong>péjoratif</strong> (dévalorisant) : « demeure » / « taudis ».</li>
        <li><strong>Synonymes</strong>, <strong>antonymes</strong>, <strong>homonymes</strong>, <strong>polysémie</strong> (un mot a plusieurs sens), <strong>champ lexical</strong> (mots qui se rapportent à un même thème).</li>
        <li><strong>Niveaux de langue</strong> : familier (bagnole), courant (voiture), soutenu (automobile, véhicule).</li>
      </ul>
      <h4>Les figures de style</h4>
      <p><strong>Figures d'analogie (rapprochement)</strong> :</p>
      <ul>
        <li><strong>Comparaison</strong> : rapproche deux éléments avec un outil (comme, tel, pareil à, ressembler à) : « La Terre est bleue <em>comme</em> une orange » (Éluard).</li>
        <li><strong>Métaphore</strong> : même rapprochement sans outil de comparaison : « Ma jeunesse ne fut qu'un ténébreux orage » (Baudelaire). <strong>Métaphore filée</strong> : prolongée sur plusieurs lignes.</li>
        <li><strong>Personnification</strong> : prêter des traits humains à une chose ou un animal. <strong>Allégorie</strong> : représenter une idée abstraite par une figure concrète (la Mort avec sa faux, Marianne pour la République).</li>
      </ul>
      <p><strong>Figures d'opposition</strong> :</p>
      <ul>
        <li><strong>Antithèse</strong> : rapproche deux termes opposés (« Je vis, je meurs »).</li>
        <li><strong>Oxymore</strong> : deux termes contradictoires accolés (« Cette obscure clarté qui tombe des étoiles », Corneille).</li>
        <li><strong>Chiasme</strong> : structure en miroir ABBA (« Il faut manger pour vivre et non pas vivre pour manger »).</li>
      </ul>
      <p><strong>Figures d'insistance ou d'atténuation</strong> :</p>
      <ul>
        <li><strong>Hyperbole</strong> : exagération (mourir de rire, « un cri à réveiller les morts »).</li>
        <li><strong>Anaphore</strong> : répétition d'un mot en début de vers ou de phrase (« Liberté » chez Éluard : « Sur mes cahiers d'écolier... »).</li>
        <li><strong>Gradation</strong> : énumération de termes d'intensité croissante ou décroissante (« Va, cours, vole, et nous venge », Corneille).</li>
        <li><strong>Accumulation / énumération</strong> : suite de termes, effet d'abondance.</li>
        <li><strong>Litote</strong> : dire moins pour suggérer plus (« Va, je ne te hais point », Corneille, pour « je t'aime »).</li>
        <li><strong>Euphémisme</strong> : atténuer une réalité dure (« il nous a quittés » pour « il est mort »).</li>
        <li><strong>Périphrase</strong> : désigner par une expression plus longue (« la Ville Lumière » pour Paris).</li>
        <li><strong>Ironie</strong> : dire le contraire de ce qu'on pense pour se moquer ou dénoncer.</li>
      </ul>
      <p><strong>Figures de sonorité</strong> : <strong>allitération</strong> (répétition de consonnes : « Pour qui sont ces serpents qui sifflent sur vos têtes ? », Racine) ; <strong>assonance</strong> (répétition de voyelles).</p>
      <h4>Les registres (tonalités)</h4>
      <p>Lyrique (expression des sentiments personnels), pathétique (susciter la pitié), tragique (fatalité, mort inévitable), comique, satirique (critique moqueuse de la société), ironique, polémique (attaque vive), épique (exploits, grandeur), fantastique (hésitation entre rationnel et surnaturel), réaliste.</p>
      <h4>Au brevet</h4>
      <p>Ne vous contentez jamais de nommer une figure : <strong>citez</strong>-la, <strong>nommez</strong>-la, puis <strong>expliquez son effet</strong>. Exemple : « La comparaison "rapide comme l'éclair" souligne la vitesse extraordinaire du personnage et rend la scène spectaculaire. »</p>
    `},
    {id: "se-raconter", title: "Se raconter, se représenter : l'écriture de soi", content: `
      <h4>L'enjeu du questionnement</h4>
      <p>Comprendre pourquoi et comment on écrit sur soi (se connaître, témoigner, se justifier, garder une trace, partager) et percevoir les difficultés de l'exercice : mémoire qui trahit, sincérité, regard de l'adulte sur l'enfant qu'il était, image que l'on donne de soi.</p>
      <h4>Les genres de l'écriture de soi</h4>
      <ul>
        <li><strong>Autobiographie</strong> : récit rétrospectif en prose qu'une personne réelle fait de sa propre existence, en mettant l'accent sur sa vie individuelle et l'histoire de sa personnalité (définition de Philippe Lejeune, <em>Le Pacte autobiographique</em>, 1975). Condition : <strong>auteur = narrateur = personnage principal</strong>.</li>
        <li><strong>Pacte autobiographique</strong> : engagement de l'auteur à dire la vérité, souvent au début du livre.</li>
        <li><strong>Mémoires</strong> : récit de sa vie lié aux événements historiques dont l'auteur a été témoin ou acteur (Chateaubriand, <em>Mémoires d'outre-tombe</em> ; de Gaulle, <em>Mémoires de guerre</em>).</li>
        <li><strong>Journal intime</strong> : écrit au jour le jour, daté, au présent et au passé composé, souvent pas destiné à être publié (Anne Frank, <em>Journal</em>, écrit de 1942 à 1944 pendant qu'elle se cache à Amsterdam).</li>
        <li><strong>Roman autobiographique</strong> : roman inspiré de la vie de l'auteur mais avec un personnage qui porte un autre nom ; pas de pacte de vérité (Jules Vallès, <em>L'Enfant</em>, 1879 ; Marcel Pagnol, <em>La Gloire de mon père</em>, 1957, est lui une autobiographie romancée).</li>
        <li><strong>Autoportrait</strong> : description de soi, en peinture ou en mots (Montaigne : « Je suis moi-même la matière de mon livre », <em>Essais</em>, 1580).</li>
        <li><strong>Correspondance</strong>, <strong>récit de témoignage</strong>, <strong>autofiction</strong> (mélange revendiqué de réel et de fiction).</li>
      </ul>
      <h4>Œuvres et auteurs souvent étudiés</h4>
      <ul>
        <li>Jean-Jacques Rousseau, <em>Les Confessions</em> (publiées après sa mort, 1782 et 1789) : texte fondateur de l'autobiographie moderne ; épisode du ruban volé, du peigne cassé ; volonté de se montrer « dans toute la vérité de la nature ».</li>
        <li>Jean-Paul Sartre, <em>Les Mots</em> (1964) : enfance, découverte de la lecture et de l'écriture, regard ironique sur l'enfant.</li>
        <li>Nathalie Sarraute, <em>Enfance</em> (1983) : dialogue entre deux voix de l'auteure, qui doute de ses souvenirs.</li>
        <li>Georges Perec, <em>W ou le souvenir d'enfance</em> (1975) : enfance marquée par la disparition de sa mère, déportée.</li>
        <li>Romain Gary, <em>La Promesse de l'aube</em> (1960) : hommage à une mère.</li>
        <li>Primo Levi, <em>Si c'est un homme</em> (1947) : témoignage de la déportation à Auschwitz.</li>
        <li>Annie Ernaux (prix Nobel 2022), <em>La Place</em> (1983) : récit sur son père et le passage d'un milieu social à un autre.</li>
        <li>Autoportraits peints : Rembrandt, Van Gogh, Frida Kahlo ; photographie et selfie aujourd'hui.</li>
      </ul>
      <h4>Les procédés de l'écriture de soi</h4>
      <ul>
        <li><strong>Première personne</strong> et <strong>double énonciation</strong> : le « je » narrateur (adulte, qui écrit) et le « je » personnage (enfant, qui vit). On repère le présent d'énonciation et les commentaires de l'adulte (« je comprends aujourd'hui que... »).</li>
        <li>Temps du passé (passé simple ou passé composé, imparfait) et présent d'énonciation.</li>
        <li>Modalisation (peut-être, il me semble, je crois) qui traduit l'incertitude du souvenir.</li>
        <li>Registre lyrique (émotions), humour ou autodérision.</li>
        <li>Souvenirs sensoriels (madeleine de Proust dans <em>Du côté de chez Swann</em>, 1913, qui fait resurgir le passé).</li>
      </ul>
      <h4>Pourquoi écrire sur soi ?</h4>
      <p>Se connaître et se comprendre ; se justifier face aux autres (Rousseau) ; témoigner pour que l'on n'oublie pas (Levi, Perec) ; rendre hommage à un proche ; partager une expérience universelle (l'enfance, le deuil) ; laisser une trace. Limites : la mémoire est sélective, on peut embellir ou se donner le beau rôle, certaines choses sont difficiles à dire.</p>
      <h4>Au brevet</h4>
      <p>Sujet d'imagination fréquent : « Racontez un souvenir marquant à la première personne en exprimant vos sentiments et le regard que vous portez aujourd'hui sur cet événement. » Sujet de réflexion possible : « Pourquoi écrire sur soi ? » ou « Faut-il tout dire de soi ? ».</p>
    `},
    {id: "denoncer-travers", title: "Dénoncer les travers de la société", content: `
      <h4>L'enjeu du questionnement</h4>
      <p>Découvrir des textes et des images qui critiquent les défauts de la société (injustice, intolérance, abus de pouvoir, hypocrisie, inégalités, esclavage, peine de mort...) et comprendre les <strong>moyens de la dénonciation</strong> : la satire, l'ironie, la caricature, l'argumentation, le récit.</p>
      <h4>Les formes de la dénonciation</h4>
      <ul>
        <li><strong>Apologue</strong> : court récit qui illustre une leçon morale (fable, conte philosophique). Il plaît et instruit à la fois.</li>
        <li><strong>Fable</strong> : Jean de La Fontaine, <em>Fables</em> (1668-1694) : « Les Animaux malades de la peste » (« Selon que vous serez puissant ou misérable, / Les jugements de cour vous rendront blanc ou noir »), « Le Loup et l'Agneau » (« La raison du plus fort est toujours la meilleure »).</li>
        <li><strong>Conte philosophique</strong> : Voltaire, <em>Candide ou l'Optimisme</em> (1759) : critique de l'optimisme naïf, de la guerre, de l'intolérance, de l'esclavage (chapitre du « nègre de Surinam »). Voltaire, philosophe des <strong>Lumières</strong> (XVIIIe siècle), combat aussi le fanatisme dans le <em>Traité sur la tolérance</em> (1763).</li>
        <li><strong>Portrait satirique</strong> : Jean de La Bruyère, <em>Les Caractères</em> (1688) : portraits de types humains ridicules (Giton le riche, Phédon le pauvre).</li>
        <li><strong>Roman épistolaire</strong> : Montesquieu, <em>Lettres persanes</em> (1721) : deux Persans découvrent la France et en révèlent les absurdités par leur regard étranger.</li>
        <li><strong>Théâtre</strong> : Molière, comédies de mœurs (<em>Tartuffe</em>, 1664-1669, contre l'hypocrisie religieuse ; <em>Le Malade imaginaire</em>, 1673, contre les médecins). Devise attribuée à la comédie : « corriger les mœurs par le rire ».</li>
        <li><strong>Roman réaliste et naturaliste</strong> (XIXe siècle) : Victor Hugo, <em>Les Misérables</em> (1862), <em>Claude Gueux</em> (1834) et <em>Le Dernier Jour d'un condamné</em> (1829) contre la misère et la peine de mort ; Émile Zola, <em>Germinal</em> (1885) sur la condition des mineurs ; Maupassant, nouvelles sur la cruauté sociale.</li>
        <li><strong>Article polémique</strong> : Zola, « J'accuse... ! », lettre ouverte au président de la République publiée dans <em>L'Aurore</em> le 13 janvier 1898, pendant l'affaire Dreyfus.</li>
        <li><strong>Roman du XXe siècle</strong> : George Orwell, <em>La Ferme des animaux</em> (1945), fable contre le totalitarisme.</li>
        <li><strong>Image</strong> : caricatures de Daumier (XIXe siècle), dessins de presse (Plantu), affiches, photographies ; cinéma : Charlie Chaplin, <em>Les Temps modernes</em> (1936), contre le travail à la chaîne.</li>
      </ul>
      <h4>Les procédés à connaître</h4>
      <ul>
        <li><strong>Satire</strong> : critique moqueuse qui ridiculise.</li>
        <li><strong>Ironie</strong> : faire entendre le contraire de ce que l'on dit (antiphrase) ; le lecteur doit comprendre la vraie pensée de l'auteur. Exemple : Voltaire décrit une bataille comme une « boucherie héroïque ».</li>
        <li><strong>Caricature</strong> : exagérer les traits pour faire rire et critiquer.</li>
        <li><strong>Regard naïf</strong> ou étranger (Candide, les Persans) qui révèle l'absurdité de ce qui paraît normal.</li>
        <li><strong>Registre polémique</strong> : attaque directe, phrases exclamatives, questions rhétoriques, vocabulaire péjoratif, apostrophes.</li>
        <li><strong>Registre pathétique</strong> : émouvoir le lecteur par la souffrance des victimes.</li>
      </ul>
      <h4>Argumenter</h4>
      <ul>
        <li><strong>Thèse</strong> : l'opinion défendue. <strong>Argument</strong> : la raison qui la justifie. <strong>Exemple</strong> : le fait concret qui illustre l'argument.</li>
        <li><strong>Convaincre</strong> s'adresse à la raison (arguments logiques) ; <strong>persuader</strong> s'adresse aux émotions.</li>
        <li><strong>Connecteurs logiques</strong> : d'abord, ensuite, enfin ; car, en effet (cause) ; donc, ainsi (conséquence) ; mais, cependant, pourtant (opposition) ; de plus, en outre (addition) ; par exemple.</li>
        <li><strong>Thèse adverse</strong> : celle qu'on combat ; on peut la réfuter ou faire une concession (« certes... mais... »).</li>
      </ul>
      <h4>Au brevet</h4>
      <p>Questions fréquentes : « Quel défaut est dénoncé ? Par quels procédés ? », « Relevez une marque d'ironie ». Sujet de réflexion possible : « Le rire est-il une arme efficace pour dénoncer ? » (arguments : le rire plaît et touche un large public, contourne la censure, ridiculise le puissant ; limites : on peut rire sans réfléchir, certains sujets graves demandent l'émotion ou le témoignage direct).</p>
    `},
    {id: "visions-poetiques", title: "Visions poétiques du monde", content: `
      <h4>L'enjeu du questionnement</h4>
      <p>Comprendre que la poésie propose une <strong>manière singulière de voir et de dire le monde</strong> : elle transforme le réel par les images, les sons, le rythme ; elle exprime des émotions et invite le lecteur à regarder autrement les choses les plus ordinaires.</p>
      <h4>La versification (poésie classique)</h4>
      <ul>
        <li><strong>Vers</strong> : ligne de poème ; on compte les <strong>syllabes</strong>. Alexandrin (12 syllabes, souvent coupé en deux hémistiches de 6 par la césure), décasyllabe (10), octosyllabe (8).</li>
        <li>Le <strong>e muet</strong> se prononce devant une consonne, pas devant une voyelle (élision) ni en fin de vers. <strong>Diérèse</strong> : prononcer en deux syllabes deux voyelles voisines (li-on) ; <strong>synérèse</strong> : en une seule.</li>
        <li><strong>Strophes</strong> : distique (2 vers), tercet (3), quatrain (4), quintil (5), sizain (6).</li>
        <li><strong>Rimes</strong> : plates ou suivies (AABB), croisées (ABAB), embrassées (ABBA). Rimes masculines (sans e final) et féminines (terminées par e muet). Richesse : pauvre (1 son), suffisante (2), riche (3 ou plus).</li>
        <li><strong>Enjambement</strong> : la phrase déborde sur le vers suivant ; <strong>rejet</strong> : petit élément rejeté au début du vers suivant (mis en valeur) ; <strong>contre-rejet</strong> : petit élément placé en fin de vers, annonçant la suite.</li>
        <li><strong>Sonnet</strong> : 14 vers, deux quatrains puis deux tercets ; le dernier vers (la « chute ») est souvent frappant. Exemple : Rimbaud, « Le Dormeur du val » (1870), qui révèle à la fin que le soldat est mort (« Il a deux trous rouges au côté droit »).</li>
      </ul>
      <h4>La libération des formes</h4>
      <ul>
        <li><strong>Poème en prose</strong> : sans vers ni rimes, mais travail du rythme et des images (Aloysius Bertrand, <em>Gaspard de la nuit</em>, 1842 ; Baudelaire, <em>Le Spleen de Paris</em>, 1869).</li>
        <li><strong>Vers libre</strong> : vers de longueur variable, sans rimes régulières (Apollinaire, Prévert, Éluard).</li>
        <li><strong>Calligramme</strong> : poème dont les mots dessinent ce dont il parle (Apollinaire, <em>Calligrammes</em>, 1918). Apollinaire supprime aussi la ponctuation dans <em>Alcools</em> (1913).</li>
      </ul>
      <h4>Mouvements et poètes à connaître</h4>
      <ul>
        <li><strong>Romantisme</strong> (début XIXe) : lyrisme, nature, mélancolie, amour, mort (Lamartine, « Le Lac », 1820 ; Victor Hugo, <em>Les Contemplations</em>, 1856, dont « Demain, dès l'aube... » pour sa fille Léopoldine).</li>
        <li><strong>Charles Baudelaire</strong>, <em>Les Fleurs du mal</em> (1857) : tension entre spleen (ennui, angoisse) et idéal ; le poète transforme la laideur en beauté (« Tu m'as donné ta boue et j'en ai fait de l'or ») ; « Correspondances » : les sensations se répondent (synesthésie).</li>
        <li><strong>Rimbaud</strong> et <strong>Verlaine</strong> : Rimbaud veut se faire « voyant » ; Verlaine privilégie la musicalité (« De la musique avant toute chose », « Art poétique »).</li>
        <li><strong>Surréalisme</strong> (années 1920, André Breton, <em>Manifeste du surréalisme</em>, 1924) : libérer l'imagination, le rêve, l'inconscient ; écriture automatique ; images surprenantes. Paul Éluard (« La Terre est bleue comme une orange »), Robert Desnos.</li>
        <li><strong>Jacques Prévert</strong>, <em>Paroles</em> (1946) : langage simple, humour, inventaires, regard tendre sur le quotidien.</li>
        <li><strong>Francis Ponge</strong>, <em>Le Parti pris des choses</em> (1942) : poèmes en prose sur des objets ordinaires (le cageot, l'huître, le pain) pour les voir neufs.</li>
        <li><strong>Négritude</strong> : Aimé Césaire, <em>Cahier d'un retour au pays natal</em> (1939), Léopold Sédar Senghor : poésie qui revendique l'identité et la culture noires.</li>
      </ul>
      <h4>Lire un poème : méthode</h4>
      <ul>
        <li>Observer la forme (type de vers, strophes, rimes, ou prose).</li>
        <li>Repérer le thème et l'énonciation (qui parle ? à qui ? « je » lyrique).</li>
        <li>Analyser les <strong>images</strong> (comparaisons, métaphores, personnifications) et les <strong>sonorités</strong> (allitérations, assonances, rythme, rejets).</li>
        <li>Se demander quelle vision du monde est proposée : émerveillement, révolte, mélancolie, humour, engagement.</li>
      </ul>
      <h4>Au brevet</h4>
      <p>Questions fréquentes : identifier une figure de style et son effet, analyser une rime ou un rejet, expliquer comment le poète transforme un objet ordinaire. Sujet d'imagination possible : écrire un poème en prose ou un texte poétique décrivant un lieu ou un objet avec des images. Sujet de réflexion possible : « La poésie peut-elle changer notre regard sur le monde ? ».</p>
    `},
    {id: "agir-cite", title: "Agir dans la cité : individu et pouvoir", content: `
      <h4>L'enjeu du questionnement</h4>
      <p>Découvrir des œuvres (surtout du <strong>XXe siècle</strong>) qui montrent l'individu face au pouvoir, à l'histoire et à la guerre : comment réagir face à l'oppression ? Faut-il obéir, résister, témoigner, s'engager ? Ce questionnement se relie au programme d'histoire de 3e (guerres mondiales, régimes totalitaires, Résistance).</p>
      <h4>Témoigner de la guerre</h4>
      <ul>
        <li><strong>Première Guerre mondiale</strong> : Henri Barbusse, <em>Le Feu</em> (1916, prix Goncourt), journal d'une escouade dans les tranchées ; Roland Dorgelès, <em>Les Croix de bois</em> (1919) ; Erich Maria Remarque, <em>À l'ouest rien de nouveau</em> (1929), vu du côté allemand ; Apollinaire, poèmes de guerre ; tableaux d'Otto Dix.</li>
        <li><strong>Seconde Guerre mondiale et Shoah</strong> : Primo Levi, <em>Si c'est un homme</em> (1947) ; Elie Wiesel, <em>La Nuit</em> (1958) ; Charlotte Delbo, <em>Aucun de nous ne reviendra</em> ; Anne Frank, <em>Journal</em>.</li>
        <li>Image : Pablo Picasso, <em>Guernica</em> (1937), contre le bombardement de cette ville espagnole pendant la guerre d'Espagne.</li>
      </ul>
      <h4>Résister et s'engager</h4>
      <ul>
        <li><strong>Poésie de la Résistance</strong> (1940-1944) : publiée souvent clandestinement, sous pseudonyme (éditions de Minuit). Paul Éluard, « Liberté » (1942), parachuté par les avions alliés au-dessus de la France ; Louis Aragon, « La Rose et le Réséda » et « L'Affiche rouge » (1955, hommage au groupe Manouchian) ; Robert Desnos, mort en déportation en 1945 ; René Char, <em>Feuillets d'Hypnos</em>.</li>
        <li>Vercors, <em>Le Silence de la mer</em> (1942) : un oncle et sa nièce résistent à un officier allemand logé chez eux par le silence.</li>
        <li>Victor Hugo, <em>Les Châtiments</em> (1853), écrit en exil contre Napoléon III : modèle de l'écrivain engagé.</li>
        <li>Albert Camus, <em>La Peste</em> (1947) : roman allégorique (la peste peut représenter le nazisme), sur la solidarité face au mal.</li>
      </ul>
      <h4>L'individu face au pouvoir au théâtre</h4>
      <ul>
        <li>Jean Anouilh, <em>Antigone</em> (1944) : réécriture de la tragédie de Sophocle (Ve siècle av. J.-C.). Antigone veut enterrer son frère Polynice malgré l'interdiction du roi Créon ; elle choisit de mourir plutôt que de renoncer. Créon incarne la raison d'État et le compromis, Antigone le refus absolu. Pièce jouée à Paris sous l'Occupation, lue comme une réflexion sur la résistance et le pouvoir.</li>
        <li>Eugène Ionesco, <em>Rhinocéros</em> (1959) : les habitants d'une ville se transforment un à un en rhinocéros (image de la contagion des idéologies totalitaires) ; seul Bérenger résiste.</li>
        <li>Notions de théâtre : <strong>tragédie</strong> (héros pris dans un destin fatal, fin malheureuse), <strong>double énonciation</strong> (les personnages se parlent, mais l'auteur s'adresse aussi au public), réplique, tirade, monologue, didascalie, aparté, stichomythie (échange de répliques très courtes).</li>
      </ul>
      <h4>Les totalitarismes vus par la fiction</h4>
      <p>George Orwell, <em>1984</em> (1949) : un État totalitaire (Big Brother) surveille tout et contrôle même la langue (la « novlangue ») ; <em>La Ferme des animaux</em> (1945). Ces œuvres montrent la propagande, la surveillance, la manipulation.</p>
      <h4>Notions clés</h4>
      <ul>
        <li><strong>Engagement</strong> : mettre son écriture au service d'une cause (Sartre parle de « littérature engagée »).</li>
        <li><strong>Témoignage</strong> : récit de celui qui a vécu les faits, pour transmettre et faire mémoire.</li>
        <li><strong>Désobéissance</strong> et <strong>conscience individuelle</strong> face à la loi injuste.</li>
        <li>Procédés : registre pathétique, épique, polémique ; questions rhétoriques ; apostrophes au lecteur ; anaphores.</li>
      </ul>
      <h4>Au brevet</h4>
      <p>Les textes de guerre et de résistance sont très fréquents. Sujet de réflexion possible : « La littérature peut-elle aider à lutter contre l'injustice ? » ou « Pourquoi lire des témoignages de guerre aujourd'hui ? » (devoir de mémoire, comprendre l'histoire de l'intérieur, émotion plus forte qu'un manuel, vigilance face aux dérives). Sujet d'imagination possible : écrire la suite d'un récit en adoptant le point de vue d'un personnage qui doit choisir entre obéir et résister.</p>
    `},
    {id: "progres-reves-scientifiques", title: "Progrès et rêves scientifiques", content: `
      <h4>L'enjeu du questionnement</h4>
      <p>Découvrir comment la littérature et les arts imaginent les progrès des sciences et des techniques, entre <strong>enthousiasme</strong> (rêve de conquête, d'exploration, d'amélioration de la vie) et <strong>inquiétude</strong> (dangers des machines, perte de liberté, apprenti sorcier). Réfléchir à la place de l'homme face à la science.</p>
      <h4>Les genres</h4>
      <ul>
        <li><strong>Science-fiction</strong> : récit qui imagine des sciences et techniques futures ou possibles (voyages dans l'espace ou le temps, robots, extraterrestres).</li>
        <li><strong>Roman d'anticipation</strong> : imagine l'avenir de nos sociétés à partir du présent.</li>
        <li><strong>Utopie</strong> : société idéale imaginaire (Thomas More, <em>Utopia</em>, 1516 ; le mot signifie « nulle part » en grec).</li>
        <li><strong>Dystopie</strong> (ou contre-utopie) : société qui semble parfaite mais qui est en réalité oppressive, souvent grâce à la technique.</li>
      </ul>
      <h4>Œuvres et auteurs à connaître</h4>
      <ul>
        <li>François Rabelais, <em>Pantagruel</em> (1532) : « science sans conscience n'est que ruine de l'âme » (la connaissance doit s'accompagner de morale).</li>
        <li>Mary Shelley, <em>Frankenstein ou le Prométhée moderne</em> (1818) : un savant crée une créature vivante qu'il rejette ; elle devient meurtrière. Mythe du savant qui dépasse les limites. Attention : Frankenstein est le nom du savant, pas de la créature.</li>
        <li>Jules Verne (XIXe siècle), « Voyages extraordinaires » : <em>De la Terre à la Lune</em> (1865), <em>Vingt mille lieues sous les mers</em> (1869-1870, le capitaine Nemo et le sous-marin Nautilus), <em>Le Tour du monde en quatre-vingts jours</em> (1872). Confiance dans le progrès, souci de vraisemblance scientifique.</li>
        <li>H. G. Wells, <em>La Machine à explorer le temps</em> (1895), <em>La Guerre des mondes</em> (1898).</li>
        <li>Villiers de l'Isle-Adam, <em>L'Ève future</em> (1886) : une femme artificielle (le mot « andréide »).</li>
        <li>Aldous Huxley, <em>Le Meilleur des mondes</em> (1932) : humains fabriqués en laboratoire et conditionnés selon leur classe sociale ; bonheur artificiel par une drogue (le soma).</li>
        <li>René Barjavel, <em>Ravage</em> (1943) : la panne d'électricité fait s'effondrer une société trop dépendante des machines.</li>
        <li>Isaac Asimov : nouvelles de robots et les <strong>trois lois de la robotique</strong> (un robot ne peut blesser un humain ; il doit obéir aux humains sauf si cela contredit la première loi ; il doit protéger son existence si cela ne contredit pas les deux premières).</li>
        <li>George Orwell, <em>1984</em> (1949) : surveillance permanente par des « télécrans ».</li>
        <li>Ray Bradbury, <em>Fahrenheit 451</em> (1953) : les pompiers brûlent les livres (451 degrés Fahrenheit, température à laquelle le papier s'enflamme).</li>
        <li>Pierre Boulle, <em>La Planète des singes</em> (1963).</li>
        <li>Cinéma : Fritz Lang, <em>Metropolis</em> (1927) ; Chaplin, <em>Les Temps modernes</em> (1936) ; Stanley Kubrick, <em>2001, l'Odyssée de l'espace</em> (1968).</li>
      </ul>
      <h4>Les grands thèmes</h4>
      <ul>
        <li>Le rêve d'exploration (espace, fonds marins, temps).</li>
        <li>La créature qui échappe à son créateur (mythe de Prométhée, Frankenstein, robots, intelligence artificielle).</li>
        <li>La déshumanisation : l'homme réduit à une machine, le travail à la chaîne.</li>
        <li>Le contrôle des individus : surveillance, manipulation génétique, bonheur imposé.</li>
        <li>Les enjeux d'aujourd'hui : écologie, clonage, réseaux sociaux, IA, transhumanisme.</li>
      </ul>
      <h4>Procédés</h4>
      <p>Vocabulaire scientifique et technique (parfois inventé : <strong>néologismes</strong>), description détaillée pour rendre vraisemblable, effet d'étrangeté, ironie ou registre fantastique, point de vue d'un personnage qui découvre un monde inconnu.</p>
      <h4>Au brevet</h4>
      <p>Sujet de réflexion type : « Le progrès scientifique est-il toujours un progrès pour l'humanité ? » Plan possible : 1) oui, il améliore la vie (médecine, communication, connaissances) ; 2) mais il comporte des dangers (armes, pollution, surveillance, dépendance) ; 3) tout dépend de l'usage et de la conscience morale (Rabelais). Sujet d'imagination : raconter une journée dans le futur, ou la découverte d'une invention, en exprimant enthousiasme ou inquiétude.</p>
    `},
    {id: "methode-brevet", title: "Méthode du brevet de français", content: `
      <h4>L'épreuve (définie pour le brevet à partir de la session 2027)</h4>
      <p>Durée totale <strong>3 heures</strong>, notée sur 100 points ramenés à 20, coefficient 2. Le sujet s'appuie sur un <strong>texte littéraire</strong>, parfois accompagné d'une <strong>image</strong> (tableau, photographie, affiche, dessin) en lien avec le texte. Au brevet, les épreuves finales comptent pour 60 % de la note et le contrôle continu pour 40 %.</p>
      <table>
        <tr><th>Partie</th><th>Durée</th><th>Points</th></tr>
        <tr><td>1. Travail sur le texte et l'image : grammaire et compétences linguistiques (dont la réécriture), compréhension et interprétation</td><td>1 h 10</td><td>50</td></tr>
        <tr><td>2. Dictée (environ 600 signes, en lien avec le texte)</td><td>20 min</td><td>10</td></tr>
        <tr><td>3. Rédaction : au choix, sujet d'imagination ou sujet de réflexion</td><td>1 h 30</td><td>40</td></tr>
      </table>
      <p>Le <strong>dictionnaire</strong> (de langue française, ou bilingue) n'est autorisé que pour la rédaction.</p>
      <h4>Les questions de compréhension et d'interprétation</h4>
      <ul>
        <li>Lisez le texte deux fois, avec le paratexte (titre, auteur, date, chapeau introductif) : il donne souvent le contexte.</li>
        <li>Certaines questions demandent une réponse courte, d'autres une <strong>réponse construite</strong> (un paragraphe), dont une au moins fait appel à votre avis personnel.</li>
        <li>Rédigez des phrases complètes qui reprennent la question. Méthode <strong>« affirmer, citer, analyser »</strong> : je donne ma réponse, je la prouve par une citation entre guillemets (avec la ligne), j'explique ce que la citation montre (procédé, effet).</li>
        <li>Pour l'image : décrire (plans, couleurs, composition, lumière), puis interpréter et relier au texte.</li>
        <li>Le questionnaire ne donne pas de plan de lecture : c'est à vous de faire les liens entre les questions.</li>
      </ul>
      <h4>Les questions de grammaire</h4>
      <p>Classe et fonction d'un mot, nature et fonction d'une proposition, temps et valeur d'un verbe, voix passive, formation d'un mot, figure de style, discours rapporté. Justifiez toujours.</p>
      <h4>La réécriture</h4>
      <p>On demande de modifier un court extrait (changer de personne, de nombre, de genre, de temps, de discours) ; le sujet annonce le nombre de modifications attendues (souvent 5 ou 10 formes). Méthode :</p>
      <ul>
        <li>Soulignez dans l'extrait tous les mots touchés par la consigne (sujets, verbes, pronoms, déterminants possessifs, adjectifs et participes à accorder).</li>
        <li>Faites attention aux chaînes d'accord : passer « il » à « elles » change le verbe, les participes passés avec être, les adjectifs attributs, « son » en « leur(s) ».</li>
        <li>Recopiez le reste sans aucune faute : les erreurs de copie sont aussi sanctionnées.</li>
        <li>Relisez mot par mot en comparant avec l'original.</li>
      </ul>
      <h4>La dictée</h4>
      <p>Écoutez la première lecture sans écrire. Écrivez lisiblement. À la relecture, vérifiez une chose à la fois : accords sujet-verbe, accords dans le groupe nominal, participes passés (être / avoir + COD placé avant), homophones (a/à, et/est, ce/se, leur/leurs), terminaisons -é/-er/-ez/-ait, futur/conditionnel, majuscules et ponctuation.</p>
      <h4>La rédaction : sujet d'imagination</h4>
      <ul>
        <li>Respectez toutes les <strong>contraintes</strong> : type de texte (récit, suite de texte, lettre, dialogue, journal), point de vue et personne (je / il), temps du récit (passé simple et imparfait, ou présent), lien avec le texte (personnages, époque, cohérence), longueur minimale indiquée.</li>
        <li>Faites un brouillon rapide : idées, plan, fin. Ne rédigez pas tout au brouillon.</li>
        <li>Enrichissez : descriptions, sentiments, dialogue bien ponctué, figures de style, vocabulaire précis, verbes de parole variés.</li>
        <li>Allez à la ligne à chaque nouvelle étape et sautez des lignes entre les parties.</li>
      </ul>
      <h4>La rédaction : sujet de réflexion</h4>
      <ul>
        <li>Analysez la question (mots-clés, forme : question fermée « faut-il... ? » ou ouverte « pourquoi... ? »).</li>
        <li><strong>Introduction</strong> : amorce (lien avec le texte ou l'actualité), reprise de la question, annonce du plan.</li>
        <li><strong>Développement</strong> : deux ou trois parties ; chaque paragraphe contient un <strong>argument</strong>, une explication et un <strong>exemple</strong> précis (texte étudié en classe, livre lu, film, fait historique ou d'actualité, expérience).</li>
        <li><strong>Conclusion</strong> : bilan qui répond clairement à la question, et ouverture.</li>
        <li>Utilisez des <strong>connecteurs logiques</strong> (tout d'abord, de plus, en effet, cependant, ainsi, enfin) et évitez le « je » trop familier ; un avis nuancé est valorisé.</li>
      </ul>
      <h4>La rédaction est évaluée sur</h4>
      <p>Le respect du sujet et des consignes, la cohérence et l'organisation, la richesse du vocabulaire et des phrases, la correction de la langue (orthographe, syntaxe, ponctuation). Gardez 10 minutes pour relire.</p>
      <h4>Gestion du temps</h4>
      <p>Ne passez pas plus de temps que prévu sur une question bloquante : notez son numéro et revenez-y à la fin. Numérotez vos réponses comme dans le sujet.</p>
    `}
  ],
  periods: [
    {"id":"p1","label":"Chapitre 1 : Se raconter, se représenter","dates":"Sep–Oct","themeIds":["se-raconter","classes-fonctions"]},
    {"id":"p2","label":"Chapitre 2 : Visions poétiques du monde","dates":"Oct–Nov","themeIds":["visions-poetiques","vocabulaire-figures"]},
    {"id":"p3","label":"Chapitre 3 : Dénoncer les travers de la société","dates":"Nov–Déc","themeIds":["denoncer-travers","phrase-complexe"]},
    {"id":"p4","label":"Chapitre 4 : Agir dans la cité","dates":"Jan–Fév","themeIds":["agir-cite","verbe-modes-temps-voix"]},
    {"id":"p5","label":"Chapitre 5 : Progrès et rêves scientifiques","dates":"Mar–Avr","themeIds":["progres-reves-scientifiques","discours-rapporte"]},
    {"id":"p6","label":"Chapitre 6 : Orthographe et méthode du brevet","dates":"Mai–Juin","themeIds":["orthographe-accords-homophones","methode-brevet"]},
    {"id":"brevet","label":"Révision brevet","dates":"Tout le programme","themeIds":["classes-fonctions","phrase-complexe","verbe-modes-temps-voix","discours-rapporte","orthographe-accords-homophones","vocabulaire-figures","se-raconter","denoncer-travers","visions-poetiques","agir-cite","progres-reves-scientifiques","methode-brevet"]}
  ]
};
