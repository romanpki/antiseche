// Technologie 4e : programme de cycle 4 (arrêté publié au BO n° 9 du 29 février 2024, en vigueur en 4e depuis la rentrée 2025)
// https://www.education.gouv.fr/bo/2024/Hebdo9/MENE2402802A : trois thèmes (usages et interactions ; structure et fonctionnement ; création et réalisation)
COURS["techno-4e"] = {
  label: "Technologie 4e",
  shortLabel: "Technologie",
  icon: "⚙️",
  level: "4e",
  color: "geo",
  cardClass: "geo",
  themeClass: "geo-theme",
  badgeClass: "badge-cm2-g",
  desc: "Innovations, cybersécurité, expérience utilisateur, cycle de vie, énergie, information, données, réseaux, pannes, programmation, projet",
  themes: [
    {id: "besoins", title: "Besoins, innovation et évolution des objets", content: `
      <h4>Un objet répond à un besoin</h4>
      <p>Un <strong>objet technique</strong> est fabriqué par l'être humain pour répondre à un <strong>besoin</strong>. Le besoin s'exprime par une question : « À qui rend-il service ? Sur quoi agit-il ? Dans quel but ? » (c'est le <strong>diagramme « bête à cornes »</strong>).</p>
      <p>Exemple : une trottinette électrique rend service à l'utilisateur, agit sur l'utilisateur lui-même (son déplacement), pour lui permettre de se déplacer en ville rapidement et sans effort.</p>
      <h4>Fonction d'usage et fonction d'estime</h4>
      <ul>
        <li>La <strong>fonction d'usage</strong> est ce à quoi sert l'objet (une montre sert à donner l'heure).</li>
        <li>La <strong>fonction d'estime</strong> concerne ce qui le rend agréable ou désirable : design, couleur, marque, matériaux.</li>
      </ul>
      <h4>Invention, innovation, évolution</h4>
      <ul>
        <li>Une <strong>invention</strong> est la création de quelque chose qui n'existait pas (exemple : le téléphone, inventé en 1876).</li>
        <li>Une <strong>innovation</strong> est une amélioration d'un objet existant, mise sur le marché et adoptée par les utilisateurs (exemple : l'écran tactile sur le téléphone).</li>
        <li>Une <strong>famille d'objets</strong> regroupe des objets qui ont la même fonction d'usage (tous les objets qui servent à s'éclairer). Une <strong>lignée</strong> regroupe des objets qui ont la même fonction et le même <strong>principe technique</strong> (les lampes à incandescence).</li>
      </ul>
      <p>Les objets évoluent grâce aux <strong>progrès scientifiques</strong>, aux <strong>nouveaux matériaux</strong>, aux <strong>nouvelles sources d'énergie</strong> et à l'évolution des <strong>besoins et des modes de vie</strong>. On représente souvent cette évolution sur une <strong>frise chronologique</strong>. Exemple : bougie, lampe à huile, lampe à incandescence (1879), lampe fluocompacte, lampe LED.</p>
      <h4>Innovation de rupture</h4>
      <p>Une <strong>innovation de rupture</strong> change les usages et remplace souvent les solutions précédentes. Une innovation <strong>incrémentale</strong> améliore un peu un produit qui existe déjà.</p>
      <table>
        <tr><th>Évolution</th><th>Type</th><th>Pourquoi</th></tr>
        <tr><td>Du téléphone à touches au smartphone</td><td>Rupture</td><td>On navigue, on paie, on se guide avec un seul objet</td></tr>
        <tr><td>Un écran de smartphone un peu plus lumineux</td><td>Incrémentale</td><td>L'usage reste le même</td></tr>
        <tr><td>De l'argentique à la photo numérique</td><td>Rupture</td><td>On voit, on copie et on partage l'image tout de suite</td></tr>
      </table>
      <h4>De la découverte à la société</h4>
      <p>Une <strong>découverte scientifique</strong> révèle un phénomène naturel. La technologie s'en sert ensuite pour créer des objets, qui changent la vie des gens.</p>
      <table>
        <tr><th>Découverte</th><th>Développement technologique</th><th>Effet sur la société</th></tr>
        <tr><td>Ondes électromagnétiques produites par Hertz (fin des années 1880)</td><td>Radio, puis Wi-Fi et téléphone mobile</td><td>Communiquer sans fil partout</td></tr>
        <tr><td>Rayons X (Röntgen, 1895)</td><td>Appareil de radiographie</td><td>Voir une fracture sans opérer</td></tr>
      </table>
      <h4>L'exemple de l'intelligence artificielle</h4>
      <p>Une <strong>intelligence artificielle</strong> (IA) par apprentissage construit ses réponses à partir de très nombreux exemples. Elle sert à reconnaître une image, traduire un texte ou prévoir un temps de trajet.</p>
      <p>Si les exemples sont incomplets, ses réponses sont faussées : c'est un <strong>biais</strong>. Une IA entraînée surtout avec des voix d'adultes peut mal comprendre les enfants. Il faut donc vérifier ses résultats.</p>
      <h4>Le développement durable</h4>
      <p>Aujourd'hui, on cherche à concevoir des objets qui respectent les trois <strong>piliers du développement durable</strong> : <strong>environnemental</strong> (moins de pollution et de ressources), <strong>économique</strong> (coût raisonnable) et <strong>social</strong> (conditions de travail, accès pour tous). C'est l'<strong>écoconception</strong>.</p>
      <p>L'<strong>indice de réparabilité</strong> (note sur 10, affichée en magasin) indique si un appareil peut être réparé facilement. L'<strong>étiquette énergie</strong> (de A à G) indique sa consommation.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Invention et innovation ne sont pas synonymes : une innovation doit être adoptée.</li>
        <li>Famille (même fonction) et lignée (même fonction ET même principe) se confondent souvent.</li>
      </ul>
      <h4>Ce qu'on attend en contrôle</h4>
      <p>Compléter une bête à cornes, distinguer fonction d'usage et fonction d'estime, classer des objets dans une famille ou une lignée, placer des objets sur une frise chronologique justifier une évolution par un progrès technique ou un nouveau besoin, et reconnaître une innovation de rupture.</p>
    `},
    {id: "cahier", title: "Interactions, exigences et expérience utilisateur", content: `
      <h4>Le cahier des charges</h4>
      <p>Avant de concevoir un objet, on rédige un <strong>cahier des charges</strong> : un document qui précise ce que l'objet doit faire et les <strong>contraintes</strong> à respecter. Pour chaque contrainte, on donne un <strong>critère</strong> et un <strong>niveau</strong> (valeur chiffrée).</p>
      <table>
        <tr><th>Fonction ou contrainte</th><th>Critère</th><th>Niveau</th></tr>
        <tr><td>Avoir une autonomie suffisante</td><td>Distance parcourue</td><td>Au moins 25 km</td></tr>
        <tr><td>Être léger</td><td>Masse</td><td>Moins de 12 kg</td></tr>
        <tr><td>Respecter un budget</td><td>Prix</td><td>Moins de 300 euros</td></tr>
      </table>
      <p>Les contraintes peuvent être liées à la sécurité, à l'environnement, à l'esthétique, au coût, à l'ergonomie (confort d'utilisation) ou aux <strong>normes</strong> (exemple : le marquage CE).</p>
      <h4>Fonctions techniques et solutions techniques</h4>
      <p>Pour assurer sa fonction d'usage, un objet réalise plusieurs <strong>fonctions techniques</strong> (exemples : « transformer l'énergie électrique en énergie mécanique », « guider en rotation »). Chaque fonction technique est réalisée par une <strong>solution technique</strong> (un moteur, un roulement à billes). Une même fonction peut avoir plusieurs solutions.</p>
      <h4>L'objet et ses interacteurs</h4>
      <p>Un <strong>interacteur</strong> est un élément extérieur en relation avec l'objet : usager, données, autre objet, environnement. Chaque relation fait naître une exigence.</p>
      <table>
        <tr><th>Interacteur d'une trottinette électrique</th><th>Exigence</th><th>Choix de conception</th></tr>
        <tr><td>L'usager</td><td>Ergonomie</td><td>Guidon réglable, poignées souples</td></tr>
        <tr><td>Les autres usagers de la route</td><td>Sécurité</td><td>Feux, réflecteurs, sonnette</td></tr>
        <tr><td>La pluie</td><td>Fiabilité</td><td>Boîtier de batterie étanche</td></tr>
        <tr><td>La planète</td><td>Développement durable</td><td>Batterie remplaçable, cadre recyclable</td></tr>
      </table>
      <p>La <strong>fiabilité</strong> est la capacité à fonctionner sans panne pendant une durée donnée.</p>
      <h4>L'expérience utilisateur</h4>
      <p>L'<strong>expérience utilisateur</strong> est tout ce que vit une personne quand elle se sert de l'objet : ce qu'elle fait, comprend et ressent. On la décrit d'abord avec des phrases, puis avec un schéma, un graphique ou un algorithme.</p>
      <div class="exemple"><strong>Louer un vélo en libre-service</strong><br>En phrases : « J'ouvre l'application, je scanne le code du vélo, le verrou s'ouvre. »<br>En algorithme : lire le code ; si le vélo est libre, alors ouvrir le verrou, sinon afficher « vélo indisponible ».<br>Point gênant repéré : par forte lumière, le code se lit mal. Amélioration : ajouter la saisie du numéro au clavier.</div>
      <h4>Représenter un objet</h4>
      <ul>
        <li>Le <strong>croquis</strong> : dessin à main levée, rapide.</li>
        <li>Le <strong>schéma</strong> : représentation simplifiée avec des symboles normalisés (schéma électrique, schéma cinématique).</li>
        <li>La <strong>modélisation 3D</strong> avec un logiciel de CAO (conception assistée par ordinateur) : on obtient une <strong>maquette numérique</strong>, qu'on peut faire tourner, coter, simuler, ou envoyer vers une imprimante 3D.</li>
        <li>Le <strong>dessin technique</strong> en vues (face, dessus, gauche) avec des <strong>cotes</strong> (dimensions en mm).</li>
        <li>La <strong>nomenclature</strong> liste les pièces d'un objet (repère, nombre, désignation, matière).</li>
      </ul>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Une contrainte sans niveau chiffré ne permet pas de vérifier si l'objet est réussi.</li>
        <li>Une maquette numérique n'est pas un prototype : le prototype est un objet réel.</li>
      </ul>
      <h4>Ce qu'on attend en contrôle</h4>
      <p>Lire et compléter un tableau de cahier des charges (fonction, critère, niveau), associer une fonction technique à sa solution technique, et choisir le mode de représentation adapté (croquis, schéma, modèle 3D, nomenclature).</p>
    `},
    {id: "choisir", title: "Comparer des objets et analyser leur cycle de vie", content: `
      <h4>Choisir, c'est comparer</h4>
      <p>Devant plusieurs objets, on suit toujours le même ordre :</p>
      <ol>
        <li>lister les <strong>caractéristiques</strong> utiles (masse, puissance, autonomie, matériaux) ;</li>
        <li>éliminer les objets qui ne respectent pas une exigence obligatoire ;</li>
        <li>comparer ceux qui restent ;</li>
        <li>conclure en justifiant.</li>
      </ol>
      <p>Les informations viennent de la <strong>documentation technique</strong>, de l'<strong>étiquette énergie</strong> (A à G) et de l'<strong>indice de réparabilité</strong> (note sur 10).</p>
      <h4>Comparaison qualitative ou quantitative</h4>
      <ul>
        <li><strong>Qualitative</strong> : avec des mots. « Le modèle A se démonte plus facilement. »</li>
        <li><strong>Quantitative</strong> : avec des nombres. « Le modèle A consomme 20 % de moins. »</li>
      </ul>
      <div class="exemple"><strong>Deux lampes de même éclairage, 1 000 h par an</strong><br>Halogène de 50 W : 50 × 1 000 = 50 000 Wh = 50 kWh.<br>DEL de 7 W : 7 × 1 000 = 7 000 Wh = 7 kWh.<br>La DEL économise 43 kWh par an. Son <strong>efficacité énergétique</strong> est meilleure : même service, moins d'énergie.</div>
      <h4>Les étapes du cycle de vie</h4>
      <p>Extraction, traitement, fabrication, assemblage, utilisation, fin de vie. Le <strong>transport</strong> relie les étapes.</p>
      <table>
        <tr><th>Choix de conception</th><th>Étapes influencées</th><th>Effet possible</th></tr>
        <tr><td>Aluminium recyclé au lieu d'aluminium neuf</td><td>Extraction, traitement</td><td>Moins de minerai et beaucoup moins d'énergie</td></tr>
        <tr><td>Pièces vissées au lieu de collées</td><td>Assemblage, utilisation, fin de vie</td><td>Réparation et tri plus faciles</td></tr>
        <tr><td>Moteur plus économe</td><td>Utilisation</td><td>Moins d'électricité consommée</td></tr>
        <tr><td>Panneau solaire et batterie</td><td>Extraction, fabrication, utilisation, fin de vie</td><td>Énergie renouvelable à l'usage, mais batterie à produire et à recycler</td></tr>
      </table>
      <h4>Les impacts environnementaux</h4>
      <p>On regarde l'effet sur l'<strong>air</strong>, l'<strong>eau</strong>, le <strong>sol</strong> et la <strong>santé</strong>. Le <strong>bilan carbone</strong> additionne les gaz à effet de serre émis. Il s'exprime en kilogrammes d'équivalent CO<sub>2</sub> (kg CO<sub>2</sub>e).</p>
      <div class="exemple">Un objet émet 30 kg CO<sub>2</sub>e à la fabrication et 5 kg par an à l'usage. Sur 4 ans : 30 + 4 × 5 = 50 kg CO<sub>2</sub>e. (Données fictives.) La fabrication compte pour 30 ÷ 50 = 60 % du total : le garder plus longtemps est utile.</div>
      <h4>Mesurer une performance</h4>
      <p>En 4e, on choisit l'appareil de mesure adapté.</p>
      <table>
        <tr><th>Grandeur</th><th>Appareil</th><th>Unité</th></tr>
        <tr><td>Masse</td><td>Balance</td><td>g ou kg</td></tr>
        <tr><td>Durée, autonomie</td><td>Chronomètre</td><td>s, min, h</td></tr>
        <tr><td>Tension électrique</td><td>Voltmètre</td><td>V</td></tr>
        <tr><td>Petite longueur</td><td>Pied à coulisse</td><td>mm</td></tr>
      </table>
      <h4>Piège</h4>
      <p>Un objet économe à l'usage n'a pas forcément le plus faible impact total. Il faut regarder toutes les étapes.</p>
    `},
    {id: "cybersecurite", title: "Cybersécurité, propriété intellectuelle et responsabilité", content: `
      <h4>Identification et authentification</h4>
      <ul>
        <li>S'<strong>identifier</strong>, c'est dire qui l'on est : un identifiant, une adresse de courriel.</li>
        <li>S'<strong>authentifier</strong>, c'est le prouver : un mot de passe, un code reçu, une empreinte.</li>
      </ul>
      <p>La <strong>double authentification</strong> demande deux preuves différentes, par exemple le mot de passe puis un code. Un voleur qui connaît le mot de passe reste bloqué.</p>
      <h4>Les règles de base</h4>
      <table>
        <tr><th>Règle</th><th>Pourquoi</th></tr>
        <tr><td>Mot de passe long, différent pour chaque compte</td><td>Un compte piraté n'ouvre pas les autres</td></tr>
        <tr><td>Mises à jour installées</td><td>Elles corrigent des failles de sécurité</td></tr>
        <tr><td>Sauvegarde sur un autre support</td><td>On récupère ses fichiers après une panne ou une attaque</td></tr>
        <tr><td>Session fermée sur un ordinateur partagé</td><td>Personne n'agit à ta place</td></tr>
        <tr><td>Liens et pièces jointes vérifiés</td><td>On évite l'<strong>hameçonnage</strong>, un faux message qui vole des informations</td></tr>
      </table>
      <div class="exemple">« Votre colis est bloqué, payez 1,99 euro ici. » Indices d'hameçonnage : urgence, demande d'argent, adresse du site étrange. On ne clique pas et on passe par le site officiel.</div>
      <h4>Traces et données personnelles</h4>
      <p>Une <strong>donnée personnelle</strong> permet de reconnaître une personne : nom, photo, voix, adresse, position. Elle est protégée par la loi, notamment par le <strong>RGPD</strong>, le règlement européen sur les données.</p>
      <p>Chaque visite laisse des <strong>traces numériques</strong>. Un <strong>témoin de connexion</strong> (cookie) est un petit fichier déposé par un site. Il peut garder ta session ouverte, mais aussi suivre ta navigation. On peut refuser ceux qui ne sont pas nécessaires. La <strong>géolocalisation</strong> se règle application par application.</p>
      <h4>La propriété intellectuelle</h4>
      <p>Un texte, une image, une musique ou un logiciel appartient à son auteur. Avant de l'utiliser, on vérifie ses droits :</p>
      <ul>
        <li>œuvre protégée : il faut en principe l'autorisation de l'auteur ;</li>
        <li><strong>licence libre</strong> : réutilisation permise, aux conditions indiquées (souvent citer l'auteur) ;</li>
        <li>dans tous les cas : citer la source.</li>
      </ul>
      <h4>Les dérives et la responsabilité de chacun</h4>
      <table>
        <tr><th>Dérive</th><th>Exemple</th></tr>
        <tr><td><strong>Cyberviolence</strong></td><td>Insultes ou moqueries répétées dans un groupe</td></tr>
        <tr><td><strong>Atteinte à la vie privée</strong></td><td>Publier une photo de quelqu'un sans son accord</td></tr>
        <tr><td><strong>Usurpation d'identité</strong></td><td>Créer un compte au nom d'un camarade</td></tr>
        <tr><td><strong>Usage détourné</strong></td><td>Modifier une photo ou une voix pour tromper</td></tr>
      </table>
      <p>Ces actes peuvent être punis par la loi. Relayer un contenu humiliant, c'est aussi participer.</p>
      <div class="regle">Victime ou témoin : ne réponds pas, garde des captures d'écran, parle à un adulte. Le <strong>3018</strong> est le numéro national contre le cyberharcèlement.</div>
      <h4>Le stockage et les flux ont un coût</h4>
      <p>Les appareils, les réseaux et les centres de données consomment de l'énergie et des ressources. Garder son appareil plus longtemps est un geste efficace, car sa fabrication pèse lourd.</p>
      <h4>Piège</h4>
      <p>Supprimer une publication ne garantit pas sa disparition : quelqu'un a pu la copier.</p>
    `},
    {id: "energie", title: "L'énergie et la chaîne d'énergie", content: `
      <h4>Les formes d'énergie</h4>
      <ul>
        <li><strong>Électrique</strong> : transportée par le courant.</li>
        <li><strong>Cinétique</strong> : liée au mouvement (une roue qui tourne).</li>
        <li><strong>Potentielle</strong> : liée par exemple à la hauteur (l'eau d'un barrage). L'énergie <strong>mécanique</strong> regroupe l'énergie cinétique et l'énergie potentielle.</li>
        <li><strong>Thermique</strong> : chaleur. <strong>Lumineuse</strong> : lumière. <strong>Chimique</strong> : stockée dans les piles et les carburants.</li>
        <li>L'énergie se mesure en <strong>joules (J)</strong> ; pour l'électricité, on utilise souvent le <strong>wattheure (Wh)</strong> ou le kilowattheure (kWh). La puissance se mesure en <strong>watts (W)</strong>.</li>
      </ul>
      <h4>Les sources d'énergie</h4>
      <ul>
        <li><strong>Renouvelables</strong> : soleil, vent, eau (hydraulique), biomasse, géothermie. Elles ne s'épuisent pas à notre échelle.</li>
        <li><strong>Non renouvelables</strong> : pétrole, gaz, charbon (énergies <strong>fossiles</strong>, qui émettent du CO<sub>2</sub>) et uranium (nucléaire).</li>
      </ul>
      <h4>La chaîne d'énergie</h4>
      <p>Dans un objet, la <strong>chaîne d'énergie</strong> regroupe les composants qui fournissent l'énergie et la transforment en action. Elle comporte quatre fonctions :</p>
      <table>
        <tr><th>Fonction</th><th>Rôle</th><th>Exemples</th></tr>
        <tr><td><strong>Alimenter</strong></td><td>Fournir l'énergie</td><td>Pile, batterie, prise secteur, panneau solaire</td></tr>
        <tr><td><strong>Distribuer</strong></td><td>Laisser passer ou non l'énergie vers l'actionneur</td><td>Interrupteur, relais, transistor, carte de commande</td></tr>
        <tr><td><strong>Convertir</strong></td><td>Transformer l'énergie</td><td>Moteur, lampe, résistance chauffante, haut-parleur</td></tr>
        <tr><td><strong>Transmettre</strong></td><td>Transmettre et adapter le mouvement</td><td>Engrenages, poulies et courroie, pignon et chaîne</td></tr>
      </table>
      <p>Exemple (portail automatique) : le secteur alimente, une carte et un relais distribuent, un moteur convertit l'énergie électrique en énergie mécanique, un système vis-écrou transmet le mouvement au portail.</p>
      <h4>Transmettre et transformer un mouvement</h4>
      <ul>
        <li><strong>Engrenages</strong>, <strong>courroie</strong>, <strong>chaîne</strong> : ils transmettent une rotation. La vitesse peut changer.</li>
        <li><strong>Pignon et crémaillère</strong>, <strong>vis et écrou</strong> : ils transforment une rotation en translation.</li>
      </ul>
      <div class="exemple">Un pignon de 10 dents entraîne une roue de 40 dents. Quand le pignon fait 4 tours, 4 × 10 = 40 dents passent, donc la roue fait 1 tour. Si le moteur tourne à 200 tours par minute, la roue tourne à 200 ÷ 4 = 50 tours par minute. Elle tourne moins vite, mais avec plus de force.</div>
      <h4>Suivre les flux d'énergie</h4>
      <p>Un <strong>flux d'énergie</strong> est l'énergie qui passe d'un constituant au suivant. On écrit sa forme sur chaque flèche.</p>
      <p>Trottinette : batterie → (électrique) → variateur → (électrique) → moteur → (cinétique) → roue.</p>
      <h4>Conversions et rendement</h4>
      <p>Un <strong>convertisseur</strong> transforme une forme d'énergie en une autre : un moteur ou un vérin électrique (électrique vers mécanique), une lampe (électrique vers lumineuse), un radiateur (électrique vers thermique), une génératrice (mécanique vers électrique), un panneau photovoltaïque (lumineuse vers électrique), une éolienne (mécanique vers électrique). Une partie de l'énergie est toujours « perdue », le plus souvent sous forme de <strong>chaleur</strong>. Le <strong>rendement</strong> compare l'énergie utile à l'énergie consommée ; il est toujours inférieur à 100 %.</p>
      <p>On représente ces conversions par une <strong>chaîne énergétique</strong> (diagramme avec des flèches).</p>
      <h4>Le stockage</h4>
      <p>L'énergie électrique se stocke dans une <strong>batterie</strong> (sous forme chimique) ; sa capacité s'exprime en mAh ou en Wh. Une batterie est rechargeable, une pile ne l'est pas.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>« Distribuer » ne transforme pas l'énergie : il la laisse passer ou la coupe.</li>
        <li>L'énergie ne disparaît pas, elle se transforme.</li>
      </ul>
      <h4>Ce qu'on attend en contrôle</h4>
      <p>Identifier sur un objet réel les quatre fonctions de la chaîne d'énergie (alimenter, distribuer, convertir, transmettre), nommer la forme d'énergie à l'entrée et à la sortie d'un convertisseur, et classer des sources d'énergie en renouvelables ou non.</p>
    `},
    {id: "materiaux", title: "Les matériaux, leurs propriétés et les procédés", content: `
      <h4>Les familles de matériaux</h4>
      <table>
        <tr><th>Famille</th><th>Exemples</th></tr>
        <tr><td><strong>Métaux</strong></td><td>Acier (fer + carbone), aluminium, cuivre, zinc</td></tr>
        <tr><td><strong>Matières plastiques</strong> (organiques de synthèse)</td><td>PVC, polystyrène, PET (bouteilles), ABS, PLA (impression 3D)</td></tr>
        <tr><td><strong>Matériaux organiques naturels</strong></td><td>Bois, carton, papier, cuir, coton, laine</td></tr>
        <tr><td><strong>Céramiques et minéraux</strong></td><td>Verre, porcelaine, terre cuite, béton, pierre</td></tr>
        <tr><td><strong>Composites</strong></td><td>Assemblage de plusieurs matériaux : fibre de carbone, béton armé, contreplaqué</td></tr>
      </table>
      <h4>Les propriétés des matériaux</h4>
      <ul>
        <li><strong>Mécaniques</strong> : résistance aux efforts (traction, compression, flexion, torsion), dureté, élasticité.</li>
        <li><strong>Électriques</strong> : <strong>conducteur</strong> (métaux) ou <strong>isolant</strong> (plastique, bois, verre).</li>
        <li><strong>Thermiques</strong> : bon ou mauvais conducteur de la chaleur. Les métaux conduisent bien la chaleur ; le polystyrène expansé est un bon isolant.</li>
        <li><strong>Autres</strong> : masse volumique (légèreté), résistance à la corrosion (l'acier rouille, l'aluminium et l'acier inoxydable résistent), transparence, aspect.</li>
      </ul>
      <h4>Choisir un matériau</h4>
      <p>On choisit un matériau selon les <strong>contraintes du cahier des charges</strong> : propriétés nécessaires, <strong>coût</strong>, facilité de mise en forme, <strong>impact environnemental</strong>, possibilité de recyclage. Exemple : un cadre de vélo de course en aluminium ou en fibre de carbone pour la légèreté ; une casserole en acier inoxydable (conducteur thermique) avec un manche en bakélite (isolant).</p>
      <h4>Les procédés de mise en forme</h4>
      <ul>
        <li>Par <strong>enlèvement de matière</strong> : découpe, perçage, usinage (fraiseuse à commande numérique), découpe laser.</li>
        <li>Par <strong>déformation</strong> : pliage, emboutissage, thermoformage (plastique chauffé).</li>
        <li>Par <strong>moulage</strong> : injection de plastique, fonderie.</li>
        <li>Par <strong>ajout de matière</strong> : impression 3D (fabrication additive).</li>
      </ul>
      <h4>La forme révèle le procédé</h4>
      <table>
        <tr><th>Ce que l'on voit sur la pièce</th><th>Procédé probable</th></tr>
        <tr><td>Fines couches superposées</td><td>Impression 3D</td></tr>
        <tr><td>Plaque plate, contour très précis, bords parfois brunis</td><td>Découpe laser</td></tr>
        <tr><td>Coque mince aux angles arrondis</td><td>Thermoformage</td></tr>
        <tr><td>Pièce plastique complexe, fabriquée en grande série, petite trace du point d'injection</td><td>Moulage par injection</td></tr>
        <tr><td>Tôle avec une arête droite</td><td>Pliage</td></tr>
      </table>
      <h4>Comparer pour choisir</h4>
      <p>Une étagère travaille en <strong>flexion</strong>, un axe de moteur en <strong>torsion</strong>. On compare donc les matériaux sur la sollicitation réelle de la pièce, puis sur la masse, le prix, la disponibilité et la recyclabilité.</p>
      <div class="exemple">Même plaque de 2 dm<sup>3</sup> : en acier (7,8 kg/dm<sup>3</sup>), 15,6 kg ; en aluminium (2,7 kg/dm<sup>3</sup>), 5,4 kg. Pour un objet à porter, l'aluminium est plus adapté, à condition d'être assez rigide.</div>
      <h4>Cycle de vie et recyclage</h4>
      <p>Le <strong>cycle de vie</strong> d'un objet comprend : extraction des matières premières, fabrication, transport, utilisation, fin de vie (réparation, réemploi, recyclage, élimination). Chaque étape a un impact sur l'environnement. Les métaux, le verre, le papier et beaucoup de plastiques sont <strong>recyclables</strong>. Le tri sélectif est indispensable.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Tous les métaux ne sont pas attirés par un aimant : l'aluminium et le cuivre ne le sont pas.</li>
        <li>Un matériau « naturel » n'est pas toujours le meilleur choix écologique (transport, traitements).</li>
      </ul>
      <h4>Ce qu'on attend en contrôle</h4>
      <p>Classer des matériaux par famille, citer leurs propriétés, justifier le choix d'un matériau en fonction du cahier des charges et de l'environnement, et décrire les étapes du cycle de vie d'un objet.</p>
    `},
    {id: "information", title: "La chaîne d'information : capteurs, traitement, actionneurs", content: `
      <h4>Les objets qui « réagissent »</h4>
      <p>Beaucoup d'objets sont <strong>automatisés</strong> : ils réagissent seuls à leur environnement (éclairage automatique, barrière de parking, robot aspirateur). Ils possèdent une <strong>chaîne d'information</strong>, qui commande la chaîne d'énergie.</p>
      <h4>Les trois fonctions de la chaîne d'information</h4>
      <table>
        <tr><th>Fonction</th><th>Rôle</th><th>Exemples</th></tr>
        <tr><td><strong>Acquérir</strong></td><td>Prélever une information sur l'environnement ou l'utilisateur</td><td>Capteurs : bouton-poussoir, capteur de lumière, de température, détecteur de mouvement (infrarouge), capteur à ultrasons, fin de course</td></tr>
        <tr><td><strong>Traiter</strong></td><td>Analyser l'information et décider selon un programme</td><td>Microcontrôleur, carte programmable (Arduino, micro:bit)</td></tr>
        <tr><td><strong>Communiquer</strong></td><td>Envoyer un ordre ou une information</td><td>Vers l'utilisateur (écran, voyant, buzzer) ou vers la chaîne d'énergie (ordre au relais)</td></tr>
      </table>
      <p>Exemple (éclairage automatique d'un couloir) : un <strong>détecteur de présence</strong> acquiert le passage d'une personne ; le microcontrôleur traite (« si présence, allumer pendant 2 minutes ») ; il communique l'ordre au relais qui distribue l'énergie à la lampe.</p>
      <h4>Capteurs et actionneurs</h4>
      <ul>
        <li>Un <strong>capteur</strong> transforme une grandeur physique (lumière, température, distance) en un <strong>signal électrique</strong>.</li>
        <li>Un <strong>actionneur</strong> transforme l'énergie pour agir sur le système : moteur, vérin, lampe, buzzer, servomoteur.</li>
        <li>Une <strong>interface homme-machine</strong> (IHM) permet le dialogue avec l'utilisateur : boutons, écran tactile, voyants.</li>
      </ul>
      <h4>Signal logique ou analogique</h4>
      <ul>
        <li>Un signal <strong>logique</strong> (ou tout-ou-rien, binaire) n'a que <strong>deux états</strong> : 0 ou 1 (bouton appuyé ou non).</li>
        <li>Un signal <strong>analogique</strong> peut prendre une <strong>infinité de valeurs</strong> dans un intervalle (température, luminosité).</li>
        <li>Un signal <strong>numérique</strong> est une suite de nombres ; le microcontrôleur convertit le signal analogique en valeur numérique (par exemple entre 0 et 1023).</li>
      </ul>
      <h4>Décrire un objet réel</h4>
      <p>Méthode : pose la question « que fait ce composant ? », puis place-le dans la bonne fonction.</p>
      <table>
        <tr><th>Composant d'un thermostat</th><th>Fonction</th></tr>
        <tr><td>Capteur de température</td><td>Acquérir la température de la pièce</td></tr>
        <tr><td>Boutons + et −</td><td>Acquérir la consigne de l'utilisateur</td></tr>
        <tr><td>Microcontrôleur</td><td>Traiter : comparer la température et la consigne</td></tr>
        <tr><td>Écran</td><td>Communiquer avec l'utilisateur</td></tr>
        <tr><td>Liaison radio avec le chauffage</td><td>Communiquer l'ordre</td></tr>
      </table>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Un capteur ne décide rien : c'est le microcontrôleur qui traite.</li>
        <li>Un bouton-poussoir est un capteur logique, une photorésistance un capteur analogique.</li>
      </ul>
      <h4>Ce qu'on attend en contrôle</h4>
      <p>Placer les composants d'un système automatisé dans la chaîne d'information (acquérir, traiter, communiquer), distinguer capteur et actionneur, dire si un signal est logique ou analogique et décrire un objet réel avec sa chaîne d'information.</p>
    `},
    {id: "donnees", title: "Structurer et traiter des données", content: `
      <h4>Le bit et l'octet</h4>
      <p>Une machine code tout en <strong>binaire</strong>. Le <strong>bit</strong> est le plus petit élément d'information : 0 ou 1. Un <strong>octet</strong> = 8 bits, soit 2<sup>8</sup> = 256 valeurs différentes. 1 ko = 1 000 octets, 1 Mo = 1 000 ko, 1 Go = 1 000 Mo.</p>
      <h4>Ce que l'on code</h4>
      <ul>
        <li>Un <strong>booléen</strong> : faux = 0, vrai = 1. Un seul bit suffit.</li>
        <li>Un <strong>entier naturel</strong> : en base 2, les rangs valent 1, 2, 4, 8, 16... Exemple : 1101 = 8 + 4 + 0 + 1 = 13.</li>
        <li>Un <strong>mot</strong> : chaque caractère reçoit un numéro. Dans le code <strong>ASCII</strong>, A vaut 65, B vaut 66. En ASCII étendu, un caractère occupe un octet.</li>
      </ul>
      <div class="exemple">A = 65 = 64 + 1, donc 01000001 sur un octet. Le mot « ROBOT » a 5 caractères : il occupe 5 octets en ASCII étendu.</div>
      <h4>La table de données</h4>
      <p>Un objet connecté enregistre ses mesures dans une table. Chaque colonne est un <strong>descripteur</strong>, avec un <strong>type</strong> (mot, nombre, booléen). Chaque ligne est un enregistrement.</p>
      <table>
        <tr><th>Heure</th><th>Température (°C)</th><th>Chauffage</th></tr>
        <tr><td>6 h</td><td>16</td><td>vrai</td></tr>
        <tr><td>8 h</td><td>18</td><td>vrai</td></tr>
        <tr><td>10 h</td><td>20</td><td>faux</td></tr>
        <tr><td>12 h</td><td>21</td><td>faux</td></tr>
      </table>
      <p>On interprète le comportement : le chauffage marche à 16 et 18 °C, il est coupé à 20 °C et au-dessus. Le seuil est donc situé entre 18 et 20 °C.</p>
      <h4>Traiter avec un tableur</h4>
      <ul>
        <li><strong>Trier</strong> : ranger les lignes, par exemple de la plus froide à la plus chaude.</li>
        <li><strong>Filtrer</strong> : n'afficher que certaines lignes, par exemple « chauffage = vrai ».</li>
        <li><strong>Calculer</strong> : une formule commence par =. Si les températures sont dans les cellules B2 à B5, =MOYENNE(B2:B5) donne (16 + 18 + 20 + 21) ÷ 4 = 18,75.</li>
        <li><strong>Représenter</strong> : un graphique en courbe montre une évolution dans le temps.</li>
      </ul>
      <h4>De la mesure à la donnée</h4>
      <p>La donnée change de forme en chemin : le capteur donne une valeur brute, le programme la convertit, la carte la <strong>téléverse</strong> vers un serveur, le tableur la présente.</p>
      <div class="exemple">Un capteur donne un nombre de 0 à 1023 pour une humidité de 0 à 100 %. Pour la valeur 512 : 512 ÷ 1023 × 100 ≈ 50 %.</div>
      <h4>La taille des données</h4>
      <table>
        <tr><th>Donnée</th><th>Ordre de grandeur</th></tr>
        <tr><td>Page de texte brut</td><td>quelques ko</td></tr>
        <tr><td>Photo de téléphone</td><td>quelques Mo</td></tr>
        <tr><td>Chanson compressée</td><td>quelques Mo</td></tr>
        <tr><td>Film en haute définition</td><td>quelques Go</td></tr>
      </table>
      <h4>Pièges</h4>
      <ul>
        <li>« 12 » enregistré comme un mot ne se calcule pas. Il faut le type nombre.</li>
        <li>Une colonne ne contient qu'un type de donnée et une seule unité.</li>
      </ul>
    `},
    {id: "reseaux", title: "Réseau local, adresses IP et objets communicants", content: `
      <h4>Qu'est-ce qu'un réseau ?</h4>
      <p>Un <strong>réseau informatique</strong> est un ensemble de matériels reliés qui échangent des informations. Au collège, on parle de <strong>réseau local</strong> (dans un bâtiment) ; <strong>Internet</strong> est un « réseau de réseaux » mondial.</p>
      <ul>
        <li><strong>Terminaux</strong> (clients) : ordinateurs, smartphones, imprimantes.</li>
        <li><strong>Serveur</strong> : ordinateur qui fournit un service (stocker des fichiers, héberger un site).</li>
        <li><strong>Commutateur</strong> (switch) : relie les appareils d'un même réseau local.</li>
        <li><strong>Routeur</strong> (la « box ») : relie des réseaux différents, par exemple le réseau de la maison à Internet.</li>
        <li><strong>Carte réseau</strong> : permet à un appareil de se connecter (filaire ou Wi-Fi).</li>
      </ul>
      <p>Les liaisons peuvent être <strong>filaires</strong> (câble Ethernet, fibre optique) ou <strong>sans fil</strong> (Wi-Fi, Bluetooth, 4G/5G).</p>
      <h4>Adresses et débit</h4>
      <p>Chaque appareil connecté a une <strong>adresse IP</strong> (exemple : 192.168.1.12) qui l'identifie dans le réseau, comme une adresse postale. Les informations circulent découpées en <strong>paquets</strong>. Le <strong>débit</strong> est la quantité de données transmise par seconde, en bits par seconde (Mbit/s).</p>
      <p>Internet et le <strong>Web</strong> ne sont pas la même chose : le Web (sites, pages, liens) est un service qui fonctionne grâce à Internet, comme la messagerie.</p>
      <h4>Paramétrer une adresse IP fixe</h4>
      <p>Une adresse IP (version 4) est faite de <strong>quatre nombres de 0 à 255</strong>. Dans un petit réseau comme celui de la classe, les trois premiers nombres sont souvent communs et désignent le réseau. Le dernier désigne l'appareil.</p>
      <table>
        <tr><th>Appareil</th><th>Adresse</th></tr>
        <tr><td>Ordinateur 1</td><td>192.168.1.10</td></tr>
        <tr><td>Ordinateur 2</td><td>192.168.1.11</td></tr>
        <tr><td>Robot à connecter</td><td>à choisir</td></tr>
      </table>
      <p>Pour le robot, on peut choisir 192.168.1.20 : même début, dernier nombre libre. 192.168.1.10 est déjà prise. 192.168.2.20 appartient à un autre réseau. 192.168.1.300 n'existe pas.</p>
      <h4>Résoudre un problème de communication</h4>
      <p>Deux appareils ne communiquent pas ? On vérifie dans l'ordre :</p>
      <ol>
        <li>la <strong>liaison</strong> : câble branché, Wi-Fi actif ;</li>
        <li>le <strong>commutateur</strong> : allumé ;</li>
        <li>les <strong>adresses IP</strong> : même réseau, pas de doublon ;</li>
        <li>le test d'envoi : la commande <strong>ping</strong> envoie un message court et attend la réponse.</li>
      </ol>
      <p>Un logiciel de simulation permet de construire le réseau, de régler les adresses et de voir passer les messages.</p>
      <h4>Calculer une durée de transfert</h4>
      <div class="exemple">Fichier de 25 Mo, débit de 50 Mbit/s. 25 Mo = 25 × 8 = 200 Mbit. Durée : 200 ÷ 50 = 4 s.</div>
      <h4>Relier deux objets communicants</h4>
      <p>Une station météo envoie la température à un afficheur. Il faut une liaison commune (Wi-Fi ou Bluetooth), une adresse ou un identifiant pour chacun, et un message compris des deux, par exemple « T=21 ».</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Le routeur relie des réseaux différents ; le commutateur relie les appareils d'un même réseau.</li>
        <li>Mo et Mbit sont différents : 1 octet = 8 bits.</li>
      </ul>
    `},
    {id: "programmation", title: "Compléter, écrire et tester un programme", content: `
      <h4>Algorithme et programme</h4>
      <p>Un <strong>algorithme</strong> est une suite d'instructions ordonnées permettant de résoudre un problème. Un <strong>programme</strong> est la traduction d'un algorithme dans un <strong>langage</strong> compréhensible par une machine. Au collège, on utilise souvent la <strong>programmation par blocs</strong> (Scratch, mBlock, MakeCode).</p>
      <p>On représente un algorithme par un <strong>texte</strong> structuré ou un <strong>logigramme</strong> (organigramme) : ovale pour début et fin, rectangle pour une action, losange pour une condition.</p>
      <h4>Les structures à connaître</h4>
      <ul>
        <li><strong>Séquence</strong> : les instructions s'exécutent l'une après l'autre, dans l'ordre.</li>
        <li><strong>Événement</strong> : le programme démarre quand quelque chose se produit (« quand le drapeau vert est cliqué », « quand le bouton A est pressé »).</li>
        <li><strong>Condition</strong> (instruction conditionnelle) : « <strong>si</strong> ... <strong>alors</strong> ... <strong>sinon</strong> ... ». Exemple : si la luminosité est inférieure à 300, alors allumer la lampe, sinon l'éteindre.</li>
        <li><strong>Boucle</strong> : répéter des instructions. « Répéter 10 fois », « répéter jusqu'à ce que ... », « répéter indéfiniment ».</li>
        <li><strong>Variable</strong> : une « boîte » nommée qui stocke une valeur pouvant changer (un score, une température, un compteur).</li>
      </ul>
      <h4>Variables, affectation et listes</h4>
      <p>Donner une valeur à une variable s'appelle une <strong>affectation</strong> : « mettre seuil à 300 ». Une variable contient un nombre, un mot ou un booléen (vrai ou faux).</p>
      <p>Une <strong>liste</strong> range plusieurs valeurs sous un seul nom. Exemple : mesures = [18, 21, 19]. Elle a 3 éléments. « Ajouter 20 à mesures » donne [18, 21, 19, 20].</p>
      <h4>Opérateurs</h4>
      <ul>
        <li><strong>Arithmétiques</strong> : +, −, ×, ÷.</li>
        <li><strong>De comparaison</strong> : =, &lt;, &gt;.</li>
        <li><strong>Logiques</strong> : ET (les deux conditions vraies), OU (au moins une vraie), NON.</li>
      </ul>
      <h4>Exemple : barrière de parking</h4>
      <p>Répéter indéfiniment : si le capteur détecte une voiture ET que le parking n'est pas plein, alors lever la barrière, attendre 5 secondes, baisser la barrière, ajouter 1 à la variable « nombre de voitures ».</p>
      <h4>Compléter un programme : ajouter une fonctionnalité</h4>
      <p>Le panneau doit maintenant afficher « Complet » quand le parking de 50 places est plein.</p>
      <ul>
        <li>Donnée utile déjà présente : la variable « nombre de voitures ».</li>
        <li>Instruction à ajouter : si nombre de voitures = 50, alors afficher « Complet », sinon afficher « Libre ».</li>
        <li>Donnée manquante : il faut retirer 1 à la variable à chaque sortie, avec un second capteur.</li>
      </ul>
      <p>Tests à faire : 0 voiture (Libre), 49 (Libre), 50 (Complet), puis une sortie (Libre). On teste toujours autour de la valeur limite.</p>
      <h4>Sous-programmes</h4>
      <p>Pour un programme long, on crée des <strong>sous-programmes</strong> (blocs personnalisés ou fonctions) réutilisables, ce qui rend le programme plus lisible.</p>
      <h4>Tester et corriger</h4>
      <p>Un programme se <strong>teste</strong> étape par étape. Une erreur s'appelle un <strong>bug</strong> ; la corriger, c'est <strong>déboguer</strong>. On essaie d'abord dans un <strong>simulateur</strong>, puis sur l'objet réel, et on compare au cahier des charges.</p>
      <h4>Pièges fréquents</h4>
      <ul>
        <li>Une boucle « répéter indéfiniment » ne s'arrête jamais : les instructions après elle ne s'exécutent pas.</li>
        <li>Penser à <strong>initialiser</strong> les variables (les mettre à 0 au départ).</li>
        <li>L'ordre des instructions compte.</li>
      </ul>
      <h4>Ce qu'on attend en contrôle</h4>
      <p>Lire un programme par blocs et prévoir ce qu'il fait, compléter un algorithme avec une condition ou une boucle, utiliser une variable comme compteur et repérer l'erreur dans un programme qui ne fonctionne pas.</p>
    `},
    {id: "panne", title: "Trouver l'origine d'une panne et réparer", content: `
      <h4>De la panne à la cause</h4>
      <p>Un même signe peut avoir plusieurs causes. Un <strong>protocole de diagnostic</strong> est une suite de vérifications qui élimine les causes une par une, de la plus simple à la plus longue.</p>
      <h4>Suivre la chaîne</h4>
      <p>On avance le long de la chaîne d'énergie, puis de la chaîne d'information. On s'arrête au premier constituant qui ne joue pas son rôle.</p>
      <div class="exemple"><strong>Le ventilateur sur batterie ne tourne plus</strong><br>1. Batterie : on mesure 6 V, la valeur attendue. Elle est bonne.<br>2. Interrupteur fermé : 6 V à l'entrée, 0 V à la sortie.<br>Conclusion : l'interrupteur ne laisse plus passer le courant. C'est lui qu'il faut remplacer.</div>
      <h4>Les outils du diagnostic</h4>
      <table>
        <tr><th>Outil</th><th>Ce qu'il vérifie</th></tr>
        <tr><td>Voltmètre</td><td>La tension aux bornes d'une pile ou d'un moteur</td></tr>
        <tr><td>Test de continuité du multimètre, circuit hors tension</td><td>Un fil ou un interrupteur laisse passer le courant</td></tr>
        <tr><td>Petit programme de test</td><td>Un capteur ou une DEL répond bien</td></tr>
        <tr><td>Échange avec une pièce qui marche</td><td>La pièce suspecte est bien la cause</td></tr>
      </table>
      <div class="regle">On ne change qu'une chose à la fois. Sinon, on ne sait pas ce qui a réparé la panne.</div>
      <h4>Choisir la pièce de rechange</h4>
      <p>La pièce doit avoir les mêmes <strong>caractéristiques</strong> : dimensions, tension d'alimentation, puissance, branchement, type de signal pour un capteur. Un moteur prévu pour 6 V branché sur 12 V risque de griller.</p>
      <h4>Remplacer sans protocole fourni</h4>
      <ol>
        <li>Couper l'alimentation et préparer le poste de travail.</li>
        <li>Photographier le montage, repérer les fils.</li>
        <li>Démonter, ranger les vis dans l'ordre.</li>
        <li>Monter la nouvelle pièce, remonter.</li>
        <li>Vérifier les branchements, alimenter, tester.</li>
      </ol>
      <h4>Le prototypage électronique</h4>
      <p>Une <strong>plaque d'essai</strong> permet de relier des composants sans soudure, avec des fils. On teste ainsi un montage avant de le fixer. Une DEL a un sens de branchement et se protège avec une <strong>résistance</strong> placée en série.</p>
      <h4>Refaire une pièce</h4>
      <p>Si la pièce n'existe plus, on la fabrique à l'atelier. On choisit le procédé selon sa forme : découpe laser pour une plaque, impression 3D pour un volume, pliage pour une équerre.</p>
      <h4>Sécurité</h4>
      <ul>
        <li>Lunettes de protection pour percer et découper, pièce bridée, cheveux attachés.</li>
        <li>Aucune intervention sur un appareil relié au secteur (230 V).</li>
        <li>Une batterie gonflée ou chaude se signale à un adulte : on ne la démonte pas.</li>
      </ul>
      <h4>Piège</h4>
      <p>Réparer n'est fini qu'après un test complet de l'objet.</p>
    `},
    {id: "projet", title: "Le projet : ajouter une fonction et la valider", content: `
      <h4>Le but en 4e</h4>
      <p>On part d'un objet existant et on lui <strong>ajoute une fonction</strong>. Exemple : un bac à plantes devient capable de prévenir quand la terre est sèche.</p>
      <h4>Organiser le projet</h4>
      <p>L'équipe liste les tâches, estime leur durée et repère celles qui en attendent d'autres. Le <strong>diagramme de planification</strong> (ou diagramme de Gantt) montre le tout.</p>
      <table>
        <tr><th>Tâche</th><th>Durée</th><th>Après</th></tr>
        <tr><td>A. Choisir le capteur</td><td>1 séance</td><td></td></tr>
        <tr><td>B. Modifier le support 3D</td><td>2 séances</td><td>A</td></tr>
        <tr><td>C. Écrire le programme</td><td>3 séances</td><td>A</td></tr>
        <tr><td>D. Assembler et tester</td><td>1 séance</td><td>B et C</td></tr>
      </table>
      <div class="exemple">B et C se font en même temps. D attend la plus longue des deux. Durée totale : 1 + 3 + 1 = 5 séances, et non 7.</div>
      <p>Une <strong>revue de projet</strong> fait le point : avancement, problèmes, décisions.</p>
      <h4>Compléter le prototype</h4>
      <p>On compare les constituants présents avec ceux qu'il faut. Le bac possède déjà une batterie et une carte. Il manque un capteur d'humidité (acquérir) et un voyant (communiquer).</p>
      <h4>Comparer les sources d'énergie</h4>
      <table>
        <tr><th>Source</th><th>Avantage</th><th>Limite</th></tr>
        <tr><td>Secteur avec adaptateur</td><td>Toujours disponible</td><td>Il faut une prise proche</td></tr>
        <tr><td>Piles</td><td>Simples, autonomes</td><td>À remplacer et à recycler</td></tr>
        <tr><td>Panneau solaire et batterie</td><td>Énergie renouvelable</td><td>Plus cher, dépend de la lumière</td></tr>
      </table>
      <p>Pour un bac dans une cour ensoleillée et loin d'une prise, la solution solaire est la plus adaptée.</p>
      <h4>Modifier une forme</h4>
      <p>On ouvre le modèle 3D du support, on change une cote ou on ajoute un trou, puis on vérifie. Pour un capteur de 20 mm de large, on prévoit un logement un peu plus grand, par exemple 20,5 mm. Cet espace s'appelle le <strong>jeu</strong>.</p>
      <h4>Valider par un essai ou une simulation</h4>
      <p>En 4e, on <strong>propose</strong> un protocole de test pour l'objet. On paramètre aussi une simulation fournie : matériau, épaisseur, force.</p>
      <div class="exemple"><strong>Protocole : l'alerte se déclenche-t-elle au bon moment ?</strong><br>Exigence : le voyant s'allume si l'humidité est inférieure à 30 %.<br>1. Préparer trois pots : 20 %, 29 % et 40 %. 2. Mesurer chaque pot avec un appareil de référence. 3. Noter l'état du voyant. 4. Recommencer trois fois.<br>Résultat attendu : allumé, allumé, éteint.</div>
      <h4>L'écoconception</h4>
      <p>Concevoir en pensant au cycle de vie : peu de matière, pièces démontables, matériaux recyclables, faible consommation.</p>
      <h4>Piège</h4>
      <p>Un protocole sans exigence chiffrée ne permet pas de conclure.</p>
    `}
  ],
  periods: [
    {"id":"p1","label":"Thème 1 : usages et interactions","dates":"Sep–Oct","themeIds":["besoins","cahier","choisir","cybersecurite"]},
    {"id":"p2","label":"Thème 2 : énergie et matériaux","dates":"Nov–Déc","themeIds":["energie","materiaux"]},
    {"id":"p3","label":"Thème 2 : information, données, réseaux","dates":"Jan–Fév","themeIds":["information","donnees","reseaux"]},
    {"id":"p4","label":"Thème 2 : programmer et dépanner","dates":"Mars–Avr","themeIds":["programmation","panne"]},
    {"id":"p5","label":"Thème 3 : concevoir et réaliser","dates":"Mai–Juin","themeIds":["projet"]},
    {"id":"annee","label":"Révision de l'année","dates":"Tout le programme","themeIds":["besoins","cahier","choisir","cybersecurite","energie","materiaux","information","donnees","reseaux","programmation","panne","projet"]}
  ]
};
