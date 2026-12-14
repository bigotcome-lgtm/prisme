# Prisme : site vitrine

Site statique (HTML, CSS, JavaScript, sans build) de Prisme, automatisation et IA pour les PME.
Slogan : « Notre métier ? Faire briller le vôtre. »

## Fichiers

```
index.html            Page d'accueil (contenu + logique du diagnostic, du FAQ et du bandeau cookies)
legal.html            Mentions légales
privacy.html          Politique de confidentialité (section #cookies)
favicon.svg           Icône du site
src/config/config.js  Réglages : coordonnées, Calendly, questions du diagnostic, webhook Make, tarifs
src/styles/theme.css  Couleurs, typographie, boutons
src/styles/components.css  Mise en forme des sections
vercel.json           Réglages Vercel
```

## Modifier le site

- **Coordonnées, questions du diagnostic, tarifs** : `src/config/config.js`.
- **Lien Calendly** : dans `src/config/config.js` **et** dans les attributs `href` de `index.html`.
- **Textes** : directement dans `index.html`.
- **Couleurs** : `src/styles/theme.css`. Règle 60-30-10 :
  - 60 % blanc et gris très clair (fonds) ;
  - 30 % vert forêt `#0F3D3A` (titres, pied de page, bandeau d'appel) ;
  - 10 % orange `#C2570C`, réservé aux boutons d'action principaux.

## Recevoir les réponses du diagnostic

- **Sans webhook** : à la fin du diagnostic, le visiteur clique sur « Envoyer par e-mail ». Sa messagerie s'ouvre avec ses réponses déjà remplies, adressées à `bigotcome@gmail.com`. Il peut aussi copier ses réponses.
- **Avec Make (réglage actuel, scénario « Prisme – Diagnostic du site → e-mail »)** : créez un scénario Make qui commence par un webhook personnalisé et vous envoie un e-mail. Collez l'URL du webhook dans `integrations.make.webhookUrl` et passez `enabled` à `true`. Les réponses arrivent alors directement, sans action du visiteur. Champs envoyés : `activity`, `painPoints`, `tools`, `timeWasted`, `email`, `sentAt`.

## Tester en local

```bash
python3 -m http.server 4173
```

Puis ouvrir http://localhost:4173.

## Mettre en ligne

Chaque `git push` sur `main` redéploie le site sur Vercel, une fois le dépôt GitHub importé dans Vercel.
