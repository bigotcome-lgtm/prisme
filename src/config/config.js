// Configuration centralisée de Prisme
// Ce fichier est chargé directement par index.html (pas besoin de build).
// Modifiez ici : coordonnées, lien Calendly, questions du diagnostic, webhook Make, tarifs.

window.PRISME_CONFIG = {
  brand: {
    name: 'Prisme',
    slogan: 'Notre métier ? Faire briller le vôtre.'
  },

  contact: {
    email: 'bigotcome@gmail.com',
    phone: '07 83 50 73 63',
    phoneLink: '+33783507363',
    // Le lien Calendly apparaît aussi dans index.html (attribut href des boutons) : modifiez les deux.
    calendly: 'https://calendly.com/bigotcome/rendez-vous-decouverte'
  },

  integrations: {
    make: {
      // Collez ici l'URL du webhook Make (https://hook.eu1.make.com/...) puis passez enabled à true.
      // Tant que ce n'est pas fait, le visiteur envoie ses réponses depuis sa propre messagerie.
      // Scénario Make « Prisme – Diagnostic du site → e-mail » (il envoie les réponses sur bigotcome@gmail.com).
      // Ne passer enabled à true que lorsque ce scénario est ACTIF dans Make.
      webhookUrl: 'https://hook.eu1.make.com/vbtu7whe7i1bta4lodx489d84fvyfjt9',
      enabled: false
    }
  },

  questionnaire: {
    enabled: true,
    questions: [
      {
        id: 'activity',
        type: 'text',
        question: 'Quelle est votre activité ?',
        placeholder: 'Ex. : électricité, agence immobilière, cabinet comptable…',
        required: true
      },
      {
        id: 'painPoints',
        type: 'textarea',
        question: 'Quelles tâches vous prennent le plus de temps ou vous pèsent le plus ?',
        placeholder: 'Ex. : relancer les devis, ressaisir les commandes, répondre aux mêmes e-mails…',
        required: true
      },
      {
        id: 'tools',
        type: 'textarea',
        question: 'Quels outils utilisez-vous aujourd’hui ?',
        placeholder: 'Ex. : Excel, Gmail, logiciel de facturation…',
        required: false
      },
      {
        id: 'timeWasted',
        type: 'number',
        question: 'Combien d’heures par semaine estimez-vous perdre sur ces tâches ?',
        placeholder: 'Ex. : 5',
        required: true
      },
      {
        id: 'email',
        type: 'email',
        question: 'À quelle adresse e-mail puis-je vous répondre ?',
        placeholder: 'vous@entreprise.fr',
        required: true
      }
    ]
  },

  pricing: {
    enabled: false, // Laisser à false tant que les tarifs ne sont pas fixés.
    rules: {
      minPrice: null,
      maxPrice: null,
      factors: []
    }
  }
};
