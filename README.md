# [BOT] KTR — Site officiel

Site vitrine statique pour GitHub Pages. Aucun framework ni installation npm requis.

## Contenu

- `index.html` : page complète
- `style.css` : design responsive, animations décoratives et thème sombre
- `script.js` : menu mobile, recherche/filtrage des commandes, copie et progression de lecture
- `assets/ktr-mark.svg` : icône vectorielle locale
- `404.html` : page d'erreur GitHub Pages

## Déploiement GitHub Pages

1. Décompresser l'archive.
2. Envoyer le contenu du dossier à la racine du dépôt `KTR13K14/site-du-bot`.
3. Remplacer les anciens `index.html`, `style.css` et `script.js`.
4. Ne pas supprimer le fichier `CNAME` existant si un domaine personnalisé est configuré.
5. Dans Settings → Pages, conserver la source de publication actuelle (branche `main`, dossier `/root` ou `/`).
6. Après le déploiement, recharger le site avec `Ctrl + F5`.

## Configuration

Le lien d'invitation Discord est généré dans `script.js` avec l'identifiant d'application `1551628175421870091`. Pour le changer, modifier `BOT_CLIENT_ID` dans ce fichier.

Le lien guns.lol est `https://guns.lol/ktr13k144` et se trouve dans la section « Liens » ainsi que dans le pied de page.

Aucun token Discord, secret ou clé API n'est utilisé par ce site. Les permissions d'invitation sont limitées aux besoins courants de lecture/écriture de messages et de connexion/parole en vocal ; ajuste-les dans le Developer Portal si le bot exige d'autres permissions.
