# Prisme : site vitrine

Site statique (HTML, CSS, JavaScript, sans outil de construction) de Prisme, création de sites internet pour les artisans, les commerces et les indépendants.
Slogan : « Notre métier ? Faire briller le vôtre. »

## Fichiers

```
index.html                 Page d'accueil
legal.html                 Mentions légales
privacy.html               Politique de confidentialité (section #cookies)
404.html                   Page « introuvable »
favicon.svg, apple-touch-icon.png, og-image.png   Icônes et image d'aperçu des partages
robots.txt                 Consignes pour les moteurs de recherche
vercel.json                Réglages Vercel : adresses sans .html, en-têtes de sécurité, cache de la police
src/config/config.js       Réglages : coordonnées, Calendly, questions de la demande de devis, webhook Make, tarifs
src/js/theme-init.js       Mode clair / sombre et palette, appliqués avant l'affichage
src/js/site.js             Commun à toutes les pages : année, en-tête, bouton clair / sombre, menu sur téléphone
src/js/home.js             Page d'accueil : demande de devis, FAQ, cartes, étapes, animations
src/styles/theme.css       Couleurs (palettes et mode sombre), typographie, boutons
src/styles/components.css  FAQ, pied de page, fenêtre de demande de devis, pages légales, 404
src/styles/layout.css      Mise en page des sections
src/fonts/                 Police Bricolage Grotesque (licence SIL Open Font License)
```

Aucun script n'est écrit dans les pages HTML : la politique de sécurité (`Content-Security-Policy` dans `vercel.json`) n'autorise que les fichiers du site.

## Modifier le site

- **Coordonnées, questions de la demande de devis, tarifs** : `src/config/config.js`.
- **Lien Calendly** : dans `src/config/config.js` **et** dans les liens « Prendre rendez-vous » / « Réserver un rendez-vous » de `index.html` (trois endroits).
- **Textes** : directement dans `index.html`. En français, mettre `&nbsp;` avant `?`, `!`, `;` et `:`.
- **Couleurs** : `src/styles/theme.css`.
  - Palette « couleurs » (par défaut) : fond abricot `#FFF6EE`, bleu nuit `#16223F` (textes, boutons, grands panneaux), orange `#FF6A1A` (accents).
  - Palette « blanc » (l'ancienne version, gardée au cas où) : ajouter `?palette=blanc` à l'adresse du site pour la revoir, `?palette=couleurs` pour revenir. Pour la remettre par défaut, échanger les deux blocs dans `theme.css`.
  - La version blanche complète est aussi conservée dans Git : branche `version-blanche` et étiquette `version-blanche-2026-12-18`.
  - Mode sombre : bloc `[data-theme="dark"]`.

## Recevoir les demandes de devis

- **Avec Make (réglage actuel)** : le scénario « Prisme – Demande de devis du site → e-mail » reçoit les réponses et les envoie sur `bigotcome@gmail.com`. Champs envoyés : `activity`, `painPoints`, `tools`, `deadline`, `email`, `sentAt`.
- **Si Make ne répond pas** : le visiteur voit un bouton « Envoyer par e-mail » qui ouvre sa messagerie avec ses réponses déjà remplies, et peut aussi les copier.
- **Protection contre les robots** : champ piège invisible, temps minimum de 5 secondes, longueurs maximales.

## Tester en local

```bash
python3 -m http.server 4173
```

Puis ouvrir http://localhost:4173. (Ce petit serveur n'applique pas les en-têtes de `vercel.json` ni les adresses sans `.html`.)

## Mettre en ligne

Chaque `git push` sur `main` redéploie le site sur Vercel.

## Reste à faire

- Mentions légales : adresse postale de l'éditeur et numéro SIRET dès l'immatriculation.
- Une fois le nom de domaine choisi : adresse complète de l'image d'aperçu (`og:image`), adresse officielle de la page (`canonical`), `sitemap.xml`, fiche entreprise pour Google (données structurées), adresse e-mail professionnelle.
- Activer Vercel Web Analytics dans le projet Vercel (projet → Analytics → Enable).
