// Configuration centralisée de Prisme
export const config = {
  brand: {
    name: 'Prisme',
    slogan: 'Faites plus simple. Voyez plus loin.',
    description: 'Accompagnement des petites entreprises dans l\'intégration de l\'IA et l\'automatisation des processus'
  },

  colors: {
    primary: '#F7F6F2',      // Blanc cassé
    dark: '#142B3B',         // Bleu nuit
    accent: '#176B68',       // Vert-bleu profond
    action: '#E89A56',       // Orange chaud
    text: '#142B3B',
    textLight: '#666666',
    border: '#E8E6E0',
    background: '#FFFFFF'
  },

  contact: {
    email: 'bigotcome@gmail.com',
    phone: '07 83 50 73 63',
    calendly: 'https://calendly.com/bigotcome/rendez-vous-decouverte'
  },

  integrations: {
    make: {
      webhookUrl: process.env.MAKE_WEBHOOK_URL || null,
      enabled: false
    },
    calendly: {
      url: 'https://calendly.com/bigotcome/rendez-vous-decouverte'
    }
  },

  questionnaire: {
    enabled: true,
    questions: [
      {
        id: 'activity',
        type: 'text',
        question: 'Quelle est votre activité principale ?',
        placeholder: 'Ex: Électricité, Plomberie, Chauffage...',
        required: true
      },
      {
        id: 'painPoints',
        type: 'textarea',
        question: 'Quelles tâches vous prennent le plus de temps ou sont les plus pénibles ?',
        placeholder: 'Décrivez les tâches qui vous frustrent...',
        required: true
      },
      {
        id: 'tools',
        type: 'textarea',
        question: 'Quels outils utilisez-vous actuellement ?',
        placeholder: 'Ex: Excel, facturier, logiciel de gestion...',
        required: false
      },
      {
        id: 'timeWasted',
        type: 'number',
        question: 'Combien de temps estimez-vous perdre chaque semaine sur ces tâches ? (en heures)',
        placeholder: 'Ex: 10',
        required: true
      },
      {
        id: 'email',
        type: 'email',
        question: 'Votre adresse e-mail',
        placeholder: 'votre@email.com',
        required: true
      }
    ]
  },

  pricing: {
    enabled: false,  // À activer après configuration
    rules: {
      minPrice: null,
      maxPrice: null,
      factors: []
    }
  },

  about: {
    bio: 'Prisme accompagne les petites entreprises dans l\'intégration de l\'intelligence artificielle et l\'automatisation de leurs processus.\n\nL\'IA et l\'automatisation se développent rapidement, mais beaucoup de petites entreprises ne savent pas comment en tirer parti. Pourtant, dans la plupart des cas, des tâches répétitives et chronophages pourraient être largement simplifiées.\n\nJe crée Prisme pour aider les entrepreneurs à identifier ces opportunités, à comprendre les possibilités réelles, et à mettre en place progressivement les solutions adaptées à leur situation.'
  },

  interventionAreas: [
    {
      title: 'Conseil et diagnostic',
      description: 'Identifier vos processus, vos points de friction et vos opportunités d\'amélioration.'
    },
    {
      title: 'Automatisation des processus',
      description: 'Mettre en place des automatisations pour réduire le travail manuel et gagner du temps.'
    },
    {
      title: 'Intégration de l\'IA',
      description: 'Découvrir comment l\'intelligence artificielle peut simplifier et accélérer votre travail.'
    },
    {
      title: 'Agents IA',
      description: 'Mettre en place des solutions avancées pour des automations complexes et intelligentes.'
    }
  ],

  methodology: [
    { step: 1, title: 'Comprendre', description: 'On étudie le fonctionnement de votre entreprise et vos workflows.' },
    { step: 2, title: 'Identifier', description: 'On repère les tâches et processus qui peuvent être améliorés.' },
    { step: 3, title: 'Étudier', description: 'On analyse les solutions adaptées à votre situation.' },
    { step: 4, title: 'Mettre en place', description: 'On déploie et configure les automatisations retenues.' },
    { step: 5, title: 'Ajuster', description: 'On affine et optimise selon vos besoins réels.' }
  ]
};
