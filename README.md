# KTR BOT — test fermeture automatique 1h

Ce dossier contient une version de test du site KTR BOT et un workflow GitHub Actions.

## Test sur GitHub Pages

1. Remplace les fichiers du dépôt `site-du-bot` par ceux de ce dossier (ou ajoute uniquement `.github/workflows/test-maintenance-1h.yml` et `maintenance.html`).
2. Va dans **Actions** → **TEST - fermer le site 1h puis le restaurer**.
3. Clique **Run workflow**.
4. Le workflow remplace `index.html` par la page de maintenance.
5. Il attend 3600 secondes.
6. Il remet automatiquement l'ancien `index.html` et pousse le changement.

## Important

GitHub Pages est un hébergement statique : le workflow ne coupe pas le serveur GitHub lui-même. Il remplace temporairement la page par une page de maintenance, puis restaure le site après 1 heure.

Le workflow utilise uniquement `GITHUB_TOKEN` fourni automatiquement par GitHub Actions : aucun token personnel n'est à mettre dans le code.
