# [BOT] KTR — Site officiel

Site statique en HTML, CSS et JavaScript, prêt pour GitHub Pages.

## Fichiers

- `index.html` : structure de la page
- `styles.css` : design responsive, animations et effets visuels
- `script.js` : liens Discord, menu mobile, recherche/filtres, FAQ et copie des commandes
- `assets/ktr-mark.svg` : icône vectorielle du site

## Aperçu local

Ouvre simplement `index.html` dans ton navigateur. Aucune installation ni compilation n'est nécessaire.

## Publication sur GitHub Pages

1. Décompresse l'archive.
2. Envoie le contenu du dossier à la racine du dépôt `KTR13K14/site-du-bot`.
3. Dans GitHub, vérifie que Pages publie bien la branche et le dossier contenant `index.html` (généralement `main` / `root`).
4. Garde ton fichier `CNAME` s'il existe déjà et si tu utilises un domaine personnalisé.

## Configuration Discord

Les liens d'invitation et du serveur sont configurés dans `script.js` avec l'application `1551628175421870091` et le serveur `1547964026854580235`. Pour changer ces destinations, modifie `BOT_CLIENT_ID` et `SERVER_ID` au début du fichier.

Le site ne contient aucun token de bot ni aucune clé API.
