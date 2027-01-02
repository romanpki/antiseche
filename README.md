# L'Antisèche

Site de révisions pour le primaire (CE2, CM1, CM2) et le collège : cours, QCM et questions ouvertes générés par Claude à partir du cours.

## Structure

- `index.html` : les écrans (HTML) et la liste des scripts.
- `css/base.css` : les styles communs. Un module qui a besoin de styles ajoute son propre fichier `css/<module>.css`.
- `js/core.js` : configuration (modèles, adresse du Worker), appel à Claude (`callClaude`, `claudeText`), stockage (`Store`), navigation, et les événements `App.on('question' | 'feedback' | 'ready', fn)` auxquels les modules s'accrochent.
- `js/primaire.js`, `js/college.js`, `js/historique.js` : les trois parties de l'application ; `js/app.js` démarre le tout (chargé en dernier).
- `js/photo.js` (+ `css/photo.css`) : « 📷 Nouvelle leçon » sur les écrans Primaire et Collège (CE2 à 3e), pour créer une leçon à partir de photos du cahier (voir plus bas).
- Les scripts et styles sont appelés avec `?v=AAAAMMJJ` : changer ce numéro à chaque mise en ligne pour que Safari ne garde pas une ancienne version en cache.
- `data/<niveau>/<matiere>.js` : le contenu des cours, un fichier par niveau et par matière. Chaque fichier ajoute une entrée à l'objet `COURS` (thèmes, périodes).
- Modèles Claude utilisés : constantes `MODEL_GENERATION` et `MODEL_CORRECTION` en tête de `js/core.js`.

## Accueil et liens directs

L'accueil propose une entrée par classe, du CE2 à la 3e. Liens directs à mettre en favori : `…/antiseche/#cm1` (ou `#ce2`, `#cm2`, `#6e`, `#5e`, `#4e`, `#3e`), `…/antiseche/#primaire` et `…/antiseche/#college`.

## Collège : ajouter une leçon

Les leçons du cahier ont des questions fixes, générées à partir des photos du cours : `data/college/<niveau>/<matiere>.js`, une entrée `LECONS.push({...})` par leçon. Types de questions : `qcm` (choix, bonne, explication), `vf` (vrai, attendu), `trous` (question avec `___`, reponses, explication ; plusieurs graphies acceptées avec `|`), `ouverte` (attendu, notions). Les questions écrites sont corrigées par Claude si une clé ou un code famille est saisi, sinon l'élève compare à la réponse idéale et s'auto-évalue. Les erreurs sont gardées par leçon dans le navigateur.

Au primaire, une leçon a `niveau` (« CM1 »), `matiere` (`histoire`, `maths`…) et, au choix, `chapitre` : elle apparaît sur la carte de la matière et dans le chapitre du cours. Exemple : `data/cm1/lecons-histoire.js`. Une question peut montrer un dessin sans sa légende avec `dessin`. Les dessins sont dans `data/<classe>/illustrations-<matière>.js`, hors du texte des cours ; la boîte à outils et le format sont décrits dans `data/illustrations-outils.js`. Fond de carte : Natural Earth (domaine public).

## Primaire : ajouter une matière

1. Créer `data/<niveau>/<matiere>.js` sur le modèle d'un fichier existant.
2. L'ajouter dans la liste des `<script src="data/...">` de `index.html`.
3. L'ajouter dans `HOME_GROUPS` pour qu'elle apparaisse sur l'accueil.

## Deux façons d'utiliser le site

- **Clé personnelle** : chaque visiteur saisit sa propre clé API Anthropic (⚙️). Elle reste dans son navigateur et les appels partent directement chez Anthropic.
- **Code famille** : on saisit un code à la place de la clé. Les appels passent par la fonction `worker/worker.js` (Cloudflare Worker), qui vérifie le code et utilise une clé gardée côté serveur. Une saisie qui ne commence pas par `sk-ant-` est traitée comme un code famille.

### Activer le mode famille

1. Créer une clé API dédiée dans un workspace séparé de la Console Anthropic, avec un plafond de dépense.
2. Créer un Worker dans le tableau de bord Cloudflare et y coller `worker/worker.js`.
3. Dans le Worker (Settings > Variables and Secrets) : `ANTHROPIC_API_KEY` et `FAMILY_CODE` en secrets, `ALLOWED_ORIGIN` = `https://romanpki.github.io`.
   Facultatif : `EXTRA_CODES` (secret) pour d'autres codes nommés, au format `nom:code,nom2:code2`. Chaque code a ses plafonds du jour (200 appels, 10 photos) et son compteur de consommation, visible dans l'écran Suivi (le code famille voit tous les codes, les autres seulement le leur) et sa propre bibliothèque de leçons. `MEME_FAMILLE` (texte, facultatif) : noms de `EXTRA_CODES` qui partagent les leçons du code famille, séparés par des virgules.
4. Renseigner l'adresse du Worker dans `PROXY_URL`, en tête de `js/core.js`.

Le Worker n'accepte que les modèles listés dans `ALLOWED_MODELS` et plafonne `max_tokens`.

### Leçons créées depuis une photo

Sur les écrans Primaire et Collège, « 📷 Nouvelle leçon » (visible avec une clé ou un code) : l'enfant choisit la matière, le niveau et 1 à 10 photos de son cahier. Les photos sont réduites dans le navigateur (1 600 px, JPEG), envoyées une seule fois à Claude, puis oubliées. La leçon obtenue est marquée « à vérifier » et peut être supprimée (🗑).

- Code famille : les leçons sont communes aux appareils qui utilisent le même code (et aux noms de `MEME_FAMILLE`), gardées dans le Worker (stockage KV, voir ci-dessous) avec une copie sur l'appareil. Elles ne vont jamais dans ce dépôt public.
- Clé personnelle : les leçons restent dans le navigateur de l'appareil.

### Activer le stockage des leçons (mode famille)

Sans cette étape, le mode famille marche comme avant et les leçons créées sont gardées sur l'appareil seulement. Étapes dans le tableau de bord Cloudflare (libellés vérifiés le 16/12/2026 sur https://developers.cloudflare.com/kv/get-started/) :

1. Ouvrir la page **Workers KV**, choisir **Create instance**, donner un nom (par exemple `antiseche-lecons`), puis **Create**.
2. Ouvrir **Workers & Pages**, choisir le Worker `antiseche`, onglet **Bindings**, **Add binding**, puis **KV namespace** > **Add binding**.
3. **Variable name** : `LESSONS` (exactement), choisir l'espace créé à l'étape 1, puis **Add binding**.
4. Ouvrir le code du Worker (**Edit code**), y recopier tout `worker/worker.js`, puis **Deploy**.
5. Vérifier : ouvrir `https://antiseche.romanp-github.workers.dev/version` doit afficher `{"version":"2027-01-02"}`.

Avec le stockage, le Worker applique aussi des plafonds journaliers (heure UTC) : 200 appels par jour, dont 10 avec photos, et 20 essais de code faux par adresse IP. Ces compteurs sont approximatifs (KV n'écrit pas instantanément partout). Le plafond de dépense de la clé dans la Console Anthropic reste la vraie limite. L'offre gratuite de KV (1 000 écritures par jour, une écriture par seconde sur une même clé, voir https://developers.cloudflare.com/kv/platform/limits/) suffit pour cet usage.
