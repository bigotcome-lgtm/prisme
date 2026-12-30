# Ambrisme : site vitrine

Site statique (HTML, CSS, JavaScript, sans outil de construction) d’Ambrisme, création de sites internet pour les artisans, les commerces et les indépendants.
Slogan : « Notre métier ? Faire briller le vôtre. »

## Fichiers

```
index.html                 Page d'accueil
site-internet-artisan.html, site-internet-commerce-restaurant.html   Pages par métier, pour Google
legal.html                 Mentions légales
privacy.html               Politique de confidentialité (section #cookies)
404.html                   Page « introuvable »
favicon.svg, apple-touch-icon.png, og-image.png   Icônes et image d'aperçu des partages
robots.txt                 Consignes pour les moteurs de recherche
exemples/                  Trois sites d'exemple (garage, plombier, restaurant), entreprises imaginaires, non indexés
src/exemples/              Styles et script de ces exemples
src/images/exemples/       Leurs captures d'écran, utilisées sur l'accueil
outils/domaine.py          Inscrit le nom de domaine dans le site (à lancer une fois le domaine acheté)
_headers                   Mêmes réglages de sécurité que vercel.json, pour Cloudflare Pages ou Netlify
vercel.json                Réglages Vercel : adresses sans .html, en-têtes de sécurité, cache de la police
src/config/config.js       Réglages : coordonnées, Calendly, questions de la demande de devis, webhook Make, tarifs
src/js/theme-init.js       Mode clair / sombre et palette, appliqués avant l'affichage
src/js/site.js             Commun à toutes les pages : année, en-tête, bouton clair / sombre, menu sur téléphone
src/js/home.js             Page d'accueil : demande de devis, FAQ, cartes, étapes, animations
src/styles/theme.css       Couleurs (palettes et mode sombre), typographie, boutons
src/styles/components.css  FAQ, pied de page, fenêtre de demande de devis, pages légales, 404
src/styles/layout.css      Mise en page des sections
src/styles/accueil.css     Accroche, section « Exemples », barre d'action sur téléphone
src/styles/metiers.css     Mise en page des deux pages par métier
src/fonts/                 Polices Bricolage Grotesque (site), Archivo et Hubot Sans (exemples), licence SIL Open Font License
```

Aucun script n'est écrit dans les pages HTML : la politique de sécurité (`Content-Security-Policy` dans `vercel.json`) n'autorise que les fichiers du site.

## Modifier le site

- **Coordonnées, questions de la demande de devis, tarifs** : `src/config/config.js`.
- **Lien Calendly** : dans `src/config/config.js` **et** dans le lien « Réserver un appel » de `index.html` (section Contact).
- **Téléphone** : dans `src/config/config.js` **et** dans `index.html`, `legal.html` (chercher `83 50` et `+33783507363`).
- **Exemples** : ajouter `?apercu` à l'adresse d'un exemple masque son bandeau, pour refaire une capture.
- **Textes** : directement dans `index.html`. En français, mettre `&nbsp;` avant `?`, `!`, `;` et `:`.
- **Couleurs** : `src/styles/theme.css`.
  - Palette « couleurs » (par défaut) : fond abricot `#FFF6EE`, bleu nuit `#16223F` (textes, boutons, grands panneaux), orange `#FF6A1A` (accents).
  - Palette « blanc » (l'ancienne version, gardée au cas où) : ajouter `?palette=blanc` à l'adresse du site pour la revoir, `?palette=couleurs` pour revenir. Pour la remettre par défaut, échanger les deux blocs dans `theme.css`.
  - La version blanche complète est aussi conservée dans Git : branche `version-blanche` et étiquette `version-blanche-2026-12-18`.
  - Mode sombre : bloc `[data-theme="dark"]`.

## Recevoir les demandes de devis

- **Avec Make (réglage actuel)** : le scénario « Ambrisme – Demande de devis du site → e-mail » reçoit les réponses et les envoie sur `contact.ambrisme@gmail.com`. Champs envoyés : `activity`, `painPoints`, `tools`, `deadline`, `name`, `phone`, `email`, `offer`, `sentAt`. Il faut un téléphone **ou** une adresse e-mail : la règle est vérifiée dans `home.js` et dans le filtre du scénario Make.
- **Si Make ne répond pas** : le visiteur voit un bouton « Envoyer par e-mail » qui ouvre sa messagerie avec ses réponses déjà remplies, et peut aussi les copier.
- **Protection contre les robots** : champ piège invisible, temps minimum de 5 secondes, longueurs maximales.

## Tester en local

```bash
python3 -m http.server 4173
```

Puis ouvrir http://localhost:4173. (Ce petit serveur n'applique pas les en-têtes de `vercel.json` ni les adresses sans `.html`.)

## Mettre en ligne

Chaque `git push` sur `main` redéploie le site sur Vercel.

## Référencement

- L'adresse officielle inscrite dans les pages doit être celle où le site est vraiment en ligne. Avant l'achat d'ambrisme.fr, lancer par exemple `python3 outils/domaine.py ambrisme.pages.dev`, puis de nouveau avec `ambrisme.fr` après l'achat.
- `sitemap.xml` ne contient que les pages à montrer : les pages légales et les exemples sont en `noindex`.
- Nouvelle page : l'ajouter dans `PAGES` (`outils/domaine.py`), relancer l'outil, et la relier depuis l'accueil.
- Après la mise en ligne : Google Search Console (envoyer `sitemap.xml`), puis fiche Google Business.

## Reste à faire

- Mentions légales : numéro SIRET dès l'immatriculation.
- Une fois le nom de domaine acheté : `python3 outils/domaine.py www.mon-domaine.fr` remplit les adresses officielles (`canonical`), l'image de partage, la fiche entreprise pour Google, `robots.txt` et `sitemap.xml`. Prévoir aussi une adresse e-mail à ce domaine.
- Hébergement : l'offre gratuite de Vercel est réservée à un usage non commercial. Passer à Vercel Pro ou à Cloudflare Pages (le fichier `_headers` est prêt). En cas de changement, mettre à jour l'hébergeur dans `legal.html` et `privacy.html`, et retirer les deux scripts Vercel Analytics de chaque page.
- Activer Vercel Web Analytics dans le projet Vercel (projet → Analytics → Enable).
