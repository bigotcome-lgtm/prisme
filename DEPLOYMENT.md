# Guide de Déploiement - Prisme

## Préparation avant déploiement

### 1. Créer un compte GitHub (gratuit)
- Aller sur [github.com](https://github.com)
- Créer un compte avec votre email personnel
- Vérifier votre email

### 2. Créer un nouveau dépôt sur GitHub

1. Une fois connecté à GitHub, cliquer sur **+** (coin haut droit)
2. Sélectionner **New repository**
3. Remplir les infos :
   - **Repository name** : `prisme` (ou le nom que vous voulez)
   - **Description** : "Site de conseil en IA et automatisation"
   - **Visibility** : Public (le site sera visible publiquement)
4. Cliquer **Create repository**

### 3. Pousser le code vers GitHub

Depuis votre terminal, dans le dossier du projet :

```bash
# Initialiser git (une seule fois)
git init
git add .
git commit -m "Initial commit: Prisme website"

# Ajouter GitHub comme origin (remplacer par votre URL)
git remote add origin https://github.com/VOTRE_USERNAME/prisme.git

# Pousser le code
git branch -M main
git push -u origin main
```

**Note** : Remplacez `VOTRE_USERNAME` par votre pseudo GitHub.

### 4. Créer un compte Vercel (gratuit)

1. Aller sur [vercel.com](https://vercel.com)
2. Cliquer sur **Sign Up**
3. Sélectionner **Continue with GitHub**
4. Autoriser Vercel à accéder à votre GitHub
5. Vérifier votre email

### 5. Déployer sur Vercel

1. Sur le dashboard de Vercel, cliquer **Add New...** > **Project**
2. Sélectionner le dépôt `prisme` depuis GitHub
3. Les paramètres par défaut conviennent (Vercel détecte qu'c'est un site statique)
4. Cliquer **Deploy**

Vercel construit et déploie le site en quelques secondes.

**Votre site est maintenant EN LIGNE** sur une URL comme :
```
https://prisme-XXXXX.vercel.app
```

### 6. Configurer les variables d'environnement (optional)

Si vous avez un webhook Make, le configurer dans Vercel :

1. Aller dans les paramètres du projet Vercel
2. Section **Environment Variables**
3. Ajouter :
   - **Name** : `MAKE_WEBHOOK_URL`
   - **Value** : Votre URL complète du webhook Make
4. Sauvegarder

### 7. Connecter votre domaine personnalisé

Une fois un domaine acheté (Namecheap, GoDaddy, OVH, etc.) :

1. Aller dans les paramètres du projet Vercel
2. Section **Domains**
3. Cliquer **Add Domain**
4. Entrer votre domaine
5. Suivre les instructions pour mettre à jour les DNS chez votre registrar

**Timing** : Les changements DNS peuvent prendre 24-48h pour être effectifs.

## Après le déploiement

### Mettre le site à jour

À chaque fois que vous modifiez des fichiers :

```bash
git add .
git commit -m "Description de vos changements"
git push
```

Vercel redéploie automatiquement quelques secondes après le push.

### Monitorer le site

- Ouvrir le dashboard Vercel
- Voir l'historique des déploiements
- Consulter les logs en cas de problème

## Dépannage

### Le site ne se déploie pas
- Vérifier que tous les fichiers sont dans le dépôt GitHub
- Vérifier que le dépôt n'est pas vide
- Regarder les logs de déploiement dans Vercel

### Le questionnaire ne fonctionne pas
- Vérifier que JavaScript est activé dans le navigateur
- Ouvrir la console (F12 > Console) et chercher des erreurs
- Vérifier que le webhooks Make est configuré (si intégration active)

### L'email n'envoi pas
- Vérifier que `MAKE_WEBHOOK_URL` est rempli dans Vercel
- Vérifier que le scénario Make est actif
- Tester l'URL du webhook directement

## Maintenance régulière

- **Mettre à jour le contenu** : Modifier `src/config/config.js` et les fichiers HTML
- **Monitorer les performances** : Vérifier les Core Web Vitals dans Vercel Analytics
- **Mettre à jour les tarifs** : Modifier la configuration dans `src/config/config.js`
- **Lire les diagnostics** : Les données arrivent via Make

---

**Besoin d'aide ?** Consulter le [README.md](README.md) pour plus de détails sur la customisation.
