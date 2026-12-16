# L'Antisèche

Site de révisions pour le primaire (CE2, CM1, CM2) et le collège : cours, QCM et questions ouvertes générés par Claude à partir du cours.

## Structure

- `index.html` : l'application (écrans, quiz, historique).
- `data/<niveau>/<matiere>.js` : le contenu des cours, un fichier par niveau et par matière. Chaque fichier ajoute une entrée à l'objet `COURS` (thèmes, périodes).
- Modèles Claude utilisés : constantes `MODEL_GENERATION` et `MODEL_CORRECTION` en tête du script de `index.html`.

## Ajouter une matière

1. Créer `data/<niveau>/<matiere>.js` sur le modèle d'un fichier existant.
2. L'ajouter dans la liste des `<script src="data/...">` de `index.html`.
3. L'ajouter dans `HOME_GROUPS` pour qu'elle apparaisse sur l'accueil.
