# Prisme - Site Web

Site vitrine pour accompagnement des petites entreprises dans l'IA et l'automatisation.

**Slogan:** "Faites plus simple. Voyez plus loin."

## 📋 Structure du projet

```
prisme/
├── index.html                 # Page principale
├── src/
│   ├── config/
│   │   └── config.js         # Configuration centralisée
│   ├── styles/
│   │   ├── theme.css         # Design system
│   │   └── components.css    # Composants
│   ├── features/
│   │   ├── questionnaire.js  # Questionnaire interactif
│   │   ├── diagnostic.js     # Moteur de diagnostic
│   │   └── make-integration.js # Intégration Make
│   └── app.js                # Logique principale
├── public/                   # Assets statiques
├── .env.example             # Variables d'environnement (exemple)
├── vercel.json              # Configuration Vercel
└── README.md                # Ce fichier
```

## 🎨 Customisation du branding

### Modifier le nom et le slogan

Ouvrir `src/config/config.js` :

```javascript
brand: {
  name: 'Prisme',           // ← Modifier ici
  slogan: 'Faites plus simple. Voyez plus loin.',  // ← Modifier ici
  description: '...'
}
```

### Modifier les couleurs

Ouvrir `src/config/config.js` :

```javascript
colors: {
  primary: '#F7F6F2',      // Blanc cassé - Modifier ici
  dark: '#142B3B',         // Bleu nuit - Modifier ici
  accent: '#176B68',       // Vert-bleu profond - Modifier ici
  action: '#E89A56',       // Orange chaud - Modifier ici
  // ...
}
```

Les couleurs sont utilisées partout automatiquement.

### Modifier les coordonnées

Ouvrir `src/config/config.js` :

```javascript
contact: {
  email: 'bigotcome@gmail.com',           // ← Modifier ici
  phone: '07 83 50 73 63',                // ← Modifier ici
  calendly: 'https://calendly.com/...'   // ← Modifier ici
}
```

### Modifier le lien Calendly

Deux emplacements :

1. **Configuration** : `src/config/config.js`
   ```javascript
   contact: {
     calendly: 'https://calendly.com/votre-url'
   }
   ```

2. **HTML** : À la fin du fichier `index.html`, dans la section "Calendly Panel" :
   ```html
   <a href="https://calendly.com/votre-url" target="_blank">
   ```

### Modifier la section "À propos"

Ouvrir `src/config/config.js` :

```javascript
about: {
  bio: 'Votre texte ici...'
}
```

### Modifier les domaines d'intervention

Ouvrir `src/config/config.js` :

```javascript
interventionAreas: [
  {
    title: 'Votre titre',
    description: 'Votre description'
  },
  // ...
]
```

## 📧 Coordonnées de contact

Ces informations sont centralisées dans `src/config/config.js` :

```javascript
contact: {
  email: 'bigotcome@gmail.com',
  phone: '07 83 50 73 63',
  calendly: 'https://calendly.com/bigotcome/rendez-vous-decouverte'
}
```

## ❓ Questions du questionnaire

Modifier `src/config/config.js`, section `questionnaire.questions` :

```javascript
questions: [
  {
    id: 'unique_id',
    type: 'text' | 'email' | 'number' | 'textarea',
    question: 'La question à poser',
    placeholder: 'Exemple de réponse',
    required: true | false
  },
  // ...
]
```

## 🧮 Module de tarification (désactivé par défaut)

Le module tarifaire n'apparaît pas tant qu'il n'est pas configuré.

**Activation :**

Ouvrir `src/config/config.js` :

```javascript
pricing: {
  enabled: true,  // ← Passer à true
  rules: {
    minPrice: 500,
    maxPrice: 5000,
    factors: [
      {
        name: 'complexité',
        values: ['simple', 'moyen', 'complexe'],
        multipliers: [1, 1.3, 1.7]
      }
    ]
  }
}
```

**Tant que `enabled` est `false`, aucun prix n'apparaît nulle part.**

## 🔗 Intégration Make

### Configuration du webhook

1. Créer un scénario Make avec un webhook
2. Copier l'URL du webhook Make
3. Ouvrir `src/config/config.js` et modifier :

```javascript
integrations: {
  make: {
    webhookUrl: 'https://hook.make.com/votre-url',
    enabled: true  // ← Activer l'envoi
  }
}
```

### Données envoyées à Make

Quand un prospect remplit le questionnaire, Make reçoit :

```javascript
{
  email: "prospect@email.com",
  activity: "Électricité",
  painPoints: "...",
  tools: "...",
  timeWasted: "10",
  diagnostic: { /* diagnostic complet */ },
  timestamp: "2024-01-15T14:30:00Z"
}
```

### Double envoi automatique

Depuis Make, vous devez configurer :

1. **Email au prospect** : Son diagnostic personnalisé
2. **Email à vous** : Les coordonnées du prospect + ses réponses + diagnostic

## 📱 Responsive et accessibilité

Le site fonctionne sur :
- ✅ Smartphone
- ✅ Tablette
- ✅ Ordinateur

Navigation au clavier : Tab, Entrée, Échap fonctionnent correctement.

## 🚀 Déploiement sur Vercel

### Première déploiement

1. Créer un compte GitHub (gratuit)
2. Pousser le code du projet vers GitHub
3. Aller sur [vercel.com](https://vercel.com)
4. Connecter votre compte GitHub
5. Importer le dépôt (Vercel détecte le projet automatiquement)
6. Lancer le déploiement (clic sur "Deploy")

### Après chaque modification

```bash
# Pousser vos changements vers GitHub
git add .
git commit -m "Mise à jour du site"
git push

# Vercel redéploie automatiquement
```

## 🔐 Variables d'environnement sur Vercel

1. Aller dans les paramètres du projet Vercel
2. Section "Environment Variables"
3. Ajouter `MAKE_WEBHOOK_URL` avec l'URL complète du webhook Make
4. Sauvegarder

Le site lira cette variable automatiquement.

## 📊 SEO

Le site inclut :
- ✅ Titres de pages
- ✅ Méta-descriptions
- ✅ Open Graph (réseaux sociaux)
- ✅ Structure H1-H2-H3 correcte
- ✅ Sitemap (généré automatiquement par Vercel)

Pour améliorer le SEO :
- Ajouter du contenu pertinent
- Créer des backlinks
- Mettre à jour régulièrement

## 🎓 Diagnostic personnalisé

Le questionnaire génère automatiquement un diagnostic avec :

- Résumé de la situation
- Potentiel d'automatisation (%)
- Potentiel d'IA (%)
- Opportunités identifiées
- Prochaines étapes

**L'algorithme de diagnostic** est dans `src/features/diagnostic.js`. Il analyse les réponses et génère des recommandations basées sur :
- Temps perdu chaque semaine
- Nature des tâches pénibles
- Outils utilisés
- Type d'activité

## ✉️ Emails automatiques

Deux emails sont envoyés après le diagnostic :

1. **Au prospect** : Son diagnostic + call-to-action réservation
2. **À vous** : Les coordonnées du prospect + diagnostic complet

Configurez ces emails dans le scénario Make.

## 🛠️ Fonctionnalités principales

| Fonctionnalité | Statut | Config |
|---|---|---|
| Page d'accueil complète | ✅ | index.html |
| Questionnaire interactif | ✅ | src/config/config.js |
| Diagnostic automatique | ✅ | src/features/diagnostic.js |
| Intégration Make | ✅ Optionnelle | src/config/config.js |
| Calendly | ✅ | Lien cliquable |
| Responsive mobile | ✅ | src/styles/theme.css |
| Accessibilité | ✅ | Navigation au clavier |
| SEO | ✅ | index.html |
| Tarification | ⏸️ Désactivée | src/config/config.js |

## 📝 Mentions légales et RGPD

Ajouter du contenu dans les sections légales (pied de page) :

- Mentions légales
- Politique de confidentialité
- Conditions d'utilisation

**Données collectées :**
- Email (pour diagnostic)
- Activité, tâches, outils, temps perdu (questionnaire)

**Conformité RGPD :**
- Les données ne sont utilisées que pour générer le diagnostic
- Pas de suivi externe
- Les données sont stockées dans Make pendant X jours (à configurer)

## 🐛 Dépannage

### Le questionnaire ne s'ouvre pas
- Vérifier que JavaScript est activé
- Vérifier la console du navigateur (F12 → Console)

### Les emails ne sont pas envoyés
- Vérifier que `MAKE_WEBHOOK_URL` est rempli
- Vérifier que `integrations.make.enabled` est à `true`
- Tester le webhook Make directement

### Les couleurs ne changent pas
- Vérifier la syntaxe de la couleur hex
- Vider le cache du navigateur (Ctrl+Shift+R)
- Recharger la page

### Le site n'est pas à jour après un push
- Attendre 1-2 minutes que Vercel redéploie
- Rafraîchir la page (Ctrl+Shift+R)
- Vérifier que le code est bien commité et poussé

## 📞 Support

Pour toute question sur le site, consultez les commentaires dans les fichiers JavaScript ou modifiez directement la configuration dans `src/config/config.js`.

---

**Site créé avec ❤️ pour Prisme**
