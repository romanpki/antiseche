// Sciences CM2
COURS["sciences"] = {
  label: "Sciences CM2",
  shortLabel: "Sciences",
  icon: "🔬",
  level: "CM2",
  color: "sciences",
  cardClass: "sciences",
  themeClass: "sciences-theme",
  badgeClass: "badge-cm2-s",
  desc: "Corps humain · Matière · Vivant · Électricité",
  themes: [
    {id: "corps", title: "Le corps humain", content: `
      <h4>Les grands systèmes du corps</h4>
      <table><tr><th>Système</th><th>Organes principaux</th><th>Rôle</th></tr>
        <tr><td>Digestif</td><td>Bouche, œsophage, estomac, intestin grêle, gros intestin</td><td>Digérer les aliments, absorber les nutriments</td></tr>
        <tr><td>Respiratoire</td><td>Nez, trachée, bronches, poumons (alvéoles)</td><td>Apporter l'O₂ au sang, rejeter le CO₂</td></tr>
        <tr><td>Circulatoire</td><td>Cœur, artères, veines, capillaires</td><td>Transporter le sang (O₂, nutriments) dans tout le corps</td></tr>
        <tr><td>Nerveux</td><td>Cerveau, cervelet, moelle épinière, nerfs</td><td>Contrôler les mouvements, les sens, la pensée</td></tr>
        <tr><td>Osseux / musculaire</td><td>206 os, 600+ muscles, tendons, articulations</td><td>Soutenir, protéger les organes, permettre les mouvements</td></tr>
        <tr><td>Immunitaire</td><td>Globules blancs, ganglions, rate</td><td>Défendre le corps contre les microbes</td></tr>
      </table>
      <h4>La digestion en détail</h4>
      <ul>
        <li><strong>Bouche</strong> : mastication (dents) + salive (amylase) → début de la digestion des glucides.</li>
        <li><strong>Estomac</strong> : suc gastrique (acide chlorhydrique + enzymes) → digestion des protéines, 2–4 heures.</li>
        <li><strong>Intestin grêle</strong> (~6 m) : digestion finale + absorption des nutriments dans le sang via les villosités.</li>
        <li><strong>Gros intestin</strong> : absorption de l'eau → formation des selles. Durée totale : 24 à 72 h.</li>
      </ul>
      <h4>La respiration et les échanges gazeux</h4>
      <ul>
        <li>Inspiration : diaphragme se contracte → poumons se dilatent → l'air entre.</li>
        <li>Dans les <strong>alvéoles pulmonaires</strong> : l'O₂ passe dans le sang ; le CO₂ sort du sang.</li>
        <li>Expiration : diaphragme se relâche → l'air (chargé en CO₂) sort.</li>
        <li>Au repos : environ 15 respirations par minute. À l'effort : 40 à 60.</li>
      </ul>
      <h4>La circulation sanguine</h4>
      <ul>
        <li>Le <strong>cœur</strong> est une pompe musculaire de la taille d'un poing. Il bat ≈ 70 fois/min au repos (100 000 fois/jour !).</li>
        <li><strong>Artères</strong> : transportent le sang riche en O₂ (rouge vif) du cœur vers les organes.</li>
        <li><strong>Veines</strong> : ramènent le sang appauvri en O₂ (rouge sombre) vers le cœur et les poumons.</li>
        <li>La <strong>pression artérielle</strong> mesure la force du sang sur les parois des artères.</li>
      </ul>
      <h4>Le système nerveux</h4>
      <ul>
        <li>Le <strong>cerveau</strong> (1,4 kg chez l'adulte) traite les informations, gère les émotions, la mémoire, le langage.</li>
        <li>Le <strong>cervelet</strong> coordonne les mouvements et l'équilibre.</li>
        <li>Les nerfs transmettent les messages à 100 m/s.</li>
      </ul>
      <div class="regle">🔑 Tous les systèmes du corps sont interdépendants. Exemple : la respiration apporte l'O₂ au sang (circulatoire) qui l'apporte aux muscles (musculaire) pour que tu puisses bouger (nerveux). Tout est connecté.</div>`},
    {id: "matiere", title: "La matière — propriétés et transformations", content: `
      <h4>Les trois états de la matière</h4>
      <table><tr><th>État</th><th>Forme</th><th>Volume</th><th>Compressibilité</th></tr>
        <tr><td>Solide</td><td>Propre (fixe)</td><td>Fixe</td><td>Incompressible</td></tr>
        <tr><td>Liquide</td><td>Prend la forme du récipient</td><td>Fixe</td><td>Incompressible</td></tr>
        <tr><td>Gaz</td><td>Occupe tout l'espace disponible</td><td>Variable</td><td>Compressible</td></tr>
      </table>
      <h4>Les changements d'état de l'eau</h4>
      <table><tr><th>Changement</th><th>Sens</th><th>Température</th></tr>
        <tr><td>Fusion</td><td>Solide → Liquide</td><td>0°C</td></tr>
        <tr><td>Solidification</td><td>Liquide → Solide</td><td>0°C</td></tr>
        <tr><td>Vaporisation (ébullition)</td><td>Liquide → Gaz</td><td>100°C</td></tr>
        <tr><td>Évaporation</td><td>Liquide → Gaz (surface, lent)</td><td>Toute température</td></tr>
        <tr><td>Condensation</td><td>Gaz → Liquide</td><td>&lt; 100°C</td></tr>
        <tr><td>Sublimation</td><td>Solide → Gaz directement</td><td>Ex. CO₂ solide (neige carbonique)</td></tr>
      </table>
      <h4>Mélanges, solutions et séparations</h4>
      <ul>
        <li><strong>Solution (mélange homogène)</strong> : soluté + solvant → un seul aspect. Ex : eau + sel, eau + sucre.</li>
        <li><strong>Mélange hétérogène</strong> : on distingue les composants. Ex : eau + sable, eau + huile.</li>
        <li><strong>Saturation</strong> : au-delà d'une certaine dose, le soluté ne se dissout plus (sol saturé).</li>
        <li><strong>Filtration</strong> : sépare un solide d'un liquide (filtre, entonnoir + papier).</li>
        <li><strong>Décantation</strong> : laisser reposer pour que le solide lourd se dépose.</li>
        <li><strong>Évaporation</strong> : on chauffe pour éliminer le solvant et récupérer le soluté.</li>
        <li><strong>Distillation</strong> : sépare deux liquides miscibles par ébullition puis condensation.</li>
      </ul>
      <h4>Corps purs et mélanges</h4>
      <ul>
        <li><strong>Corps pur</strong> : une seule substance (ex. eau distillée H₂O, or pur). Température d'ébullition et de fusion fixes.</li>
        <li><strong>Mélange</strong> : plusieurs substances (ex. eau du robinet = eau + minéraux + chlore). Pas de température fixe.</li>
      </ul>
      <div class="regle">🔑 Conservation de la masse : lors d'un changement d'état ou d'un mélange, la masse totale reste constante. 200 g de glace → 200 g d'eau → 200 g de vapeur. La matière se transforme mais ne disparaît pas.</div>`},
    {id: "vivant", title: "Le monde du vivant et les écosystèmes", content: `
      <h4>Caractéristiques du vivant</h4>
      <p>Tout être vivant <strong>naît, se nourrit, respire, grandit, se reproduit et meurt</strong>. Ces 6 critères distinguent le vivant (animal, plante, champignon, bactérie) du non-vivant (pierre, plastique).</p>
      <h4>La classification du vivant</h4>
      <table><tr><th>Groupe</th><th>Sous-groupes</th><th>Caractéristiques clés</th></tr>
        <tr><td>Animaux vertébrés</td><td>Mammifères, oiseaux, reptiles, amphibiens, poissons</td><td>Colonne vertébrale</td></tr>
        <tr><td>Animaux invertébrés</td><td>Insectes, araignées, mollusques, vers, crustacés</td><td>Pas de squelette interne</td></tr>
        <tr><td>Végétaux</td><td>Algues, mousses, fougères, plantes à fleurs</td><td>Photosynthèse, chlorophylle</td></tr>
        <tr><td>Champignons</td><td>Levures, moisissures, champignons</td><td>Absorbent la matière organique</td></tr>
        <tr><td>Micro-organismes</td><td>Bactéries, virus, protistes</td><td>Invisibles à l'œil nu</td></tr>
      </table>
      <h4>La reproduction des végétaux à fleurs</h4>
      <ul>
        <li>La fleur contient : <strong>étamines</strong> (organes mâles, produisent le pollen) et <strong>pistil</strong> (organe femelle, contient l'ovule).</li>
        <li><strong>Pollinisation</strong> : transport du pollen vers le pistil (par insectes = entomophile, par le vent = anémophile).</li>
        <li><strong>Fécondation</strong> : le pollen féconde l'ovule → graine. La paroi de l'ovaire forme le fruit.</li>
        <li>Dispersion des graines : vent (pissenlit), animaux (baies, crochets), eau, éjection.</li>
      </ul>
      <h4>Les réseaux alimentaires et les écosystèmes</h4>
      <ul>
        <li><strong>Producteurs</strong> : végétaux (fabriquent de la matière organique grâce à la photosynthèse).</li>
        <li><strong>Consommateurs primaires</strong> : herbivores (mangent les plantes).</li>
        <li><strong>Consommateurs secondaires</strong> : carnivores 1 (mangent les herbivores).</li>
        <li><strong>Consommateurs tertiaires</strong> : grands prédateurs.</li>
        <li><strong>Décomposeurs</strong> : bactéries et champignons (recyclent la matière morte).</li>
      </ul>
      <div class="exemple">Feuilles → chenille → mésange → épervier → décomposeurs → sels minéraux → feuilles</div>
      <h4>La biodiversité</h4>
      <ul>
        <li>La biodiversité désigne la diversité des espèces vivantes, de leurs milieux et de leurs gènes.</li>
        <li>La France métropolitaine compte ≈ 40 000 espèces animales et ≈ 7 500 espèces végétales.</li>
        <li>Menaces : destruction des habitats, pesticides, pollution, espèces invasives, changement climatique.</li>
      </ul>
      <div class="regle">🔑 Un écosystème en bonne santé est résilient : si une espèce disparaît, d'autres peuvent compenser. Mais si trop d'espèces s'effondrent, c'est tout l'écosystème qui s'écroule.</div>`},
    {id: "electricite", title: "Électricité, circuits et énergie", content: `
      <h4>Le circuit électrique simple</h4>
      <ul>
        <li>Un circuit électrique doit être <strong>fermé</strong> (sans interruption) pour que le courant circule.</li>
        <li>Composants d'un circuit : <strong>générateur</strong> (pile, batterie, panneau solaire) → <strong>conducteurs</strong> (fils) → <strong>récepteur</strong> (lampe, moteur, buzzer) → <strong>interrupteur</strong> (ouvre ou ferme le circuit).</li>
        <li><strong>Court-circuit</strong> : le courant passe sans traverser de récepteur → danger (surchauffe, incendie). À éviter absolument.</li>
      </ul>
      <h4>Circuits en série et en dérivation</h4>
      <table><tr><th>Type</th><th>Comment</th><th>Conséquence</th></tr>
        <tr><td>En série</td><td>Composants branchés à la suite</td><td>Si une lampe grille → tout s'éteint. Toutes les lampes ont la même intensité.</td></tr>
        <tr><td>En dérivation (parallèle)</td><td>Plusieurs branches indépendantes</td><td>Si une lampe grille → les autres restent allumées. Chaque branche est indépendante.</td></tr>
      </table>
      <h4>Conducteurs et isolants électriques</h4>
      <ul>
        <li><strong>Conducteurs</strong> : laissent circuler le courant électrique. Ex : cuivre, aluminium, fer, eau salée, graphite.</li>
        <li><strong>Isolants</strong> : bloquent le courant. Ex : plastique, caoutchouc, verre, bois sec, air.</li>
        <li>Les fils électriques sont en cuivre (conducteur) entouré de plastique (isolant, pour protéger).</li>
      </ul>
      <h4>La sécurité électrique</h4>
      <ul>
        <li>Ne jamais toucher une prise ou un fil dénudé les mains mouillées.</li>
        <li>Ne rien introduire dans une prise.</li>
        <li>Débrancher les appareils avant de les réparer.</li>
        <li>Les fusibles et disjoncteurs protègent les circuits de la surcharge.</li>
      </ul>
      <h4>Les sources d'énergie électrique</h4>
      <table><tr><th>Source</th><th>Principe</th><th>Renouvelable ?</th></tr>
        <tr><td>Éolienne</td><td>Vent → turbine → alternateur</td><td>Oui</td></tr>
        <tr><td>Solaire photovoltaïque</td><td>Lumière solaire → cellules → courant</td><td>Oui</td></tr>
        <tr><td>Hydraulique</td><td>Chute d'eau → turbine</td><td>Oui</td></tr>
        <tr><td>Nucléaire</td><td>Fission de l'uranium → chaleur → vapeur → turbine</td><td>Non (uranium fini)</td></tr>
        <tr><td>Thermique (fossile)</td><td>Combustion charbon/gaz/pétrole → chaleur → turbine</td><td>Non + polluant</td></tr>
      </table>
      <div class="regle">🔑 En France, l'électricité provient à ≈ 70 % du nucléaire, ≈ 13 % de l'hydraulique et ≈ 10 % de l'éolien. La transition énergétique vise à développer massivement les énergies renouvelables d'ici 2050.</div>`}
  ],
  periods: [
    {"id":"p1","label":"Période 1","dates":"Sep–Oct","themeIds":["corps"]},
    {"id":"p2","label":"Période 2","dates":"Nov–Déc","themeIds":["matiere"]},
    {"id":"p3","label":"Période 3","dates":"Jan–Fév","themeIds":["vivant"]},
    {"id":"p4","label":"Période 4","dates":"Mar–Avr","themeIds":["electricite"]},
    {"id":"p5","label":"Période 5 — révision","dates":"Mai–Juin","themeIds":["corps","matiere","vivant","electricite"]}
  ]
};
