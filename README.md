# L'Antisèche

Site de révisions pour le primaire (CE2, CM1, CM2) et le collège : cours, QCM et questions ouvertes générés par Claude à partir du cours.

## Structure

- `index.html` : les écrans (HTML) et la liste des scripts.
- `css/base.css` : les styles communs. Un module qui a besoin de styles ajoute son propre fichier `css/<module>.css`.
- `js/core.js` : configuration (modèles, adresse du Worker), appel à Claude (`callClaude`, `claudeText`), stockage (`Store`), navigation, et les événements `App.on('question' | 'feedback' | 'ready', fn)` auxquels les modules s'accrochent.
- `js/primaire.js`, `js/college.js`, `js/historique.js` : les trois parties de l'application ; `js/app.js` démarre le tout (chargé en dernier).
- Les scripts et styles sont appelés avec `?v=AAAAMMJJ` : changer ce numéro à chaque mise en ligne pour que Safari ne garde pas une ancienne version en cache.
- `data/<niveau>/<matiere>.js` : le contenu des cours, un fichier par niveau et par matière. Chaque fichier ajoute une entrée à l'objet `COURS` (thèmes, périodes).
- Modèles Claude utilisés : constantes `MODEL_GENERATION` et `MODEL_CORRECTION` en tête de `js/core.js`.

## Accueil et liens directs

L'accueil propose Primaire ou Collège. Liens directs à mettre en favori : `…/antiseche/#primaire` et `…/antiseche/#college`.

## Collège : ajouter une leçon

Les leçons du collège ont des questions fixes, générées à partir des photos du cours : `data/college/<niveau>/<matiere>.js`, une entrée `LECONS.push({...})` par leçon. Types de questions : `qcm` (choix, bonne, explication), `vf` (vrai, attendu), `trous` (question avec `___`, reponses, explication ; plusieurs graphies acceptées avec `|`), `ouverte` (attendu, notions). Les questions écrites sont corrigées par Claude si une clé ou un code famille est saisi, sinon l'élève compare à la réponse idéale et s'auto-évalue. Les erreurs sont gardées par leçon dans le navigateur.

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
4. Renseigner l'adresse du Worker dans `PROXY_URL`, en tête de `js/core.js`.

Le Worker n'accepte que les modèles listés dans `ALLOWED_MODELS` et plafonne `max_tokens`.
