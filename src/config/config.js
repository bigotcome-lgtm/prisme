// Configuration centralisée d’Ambrisme
// Ce fichier est chargé directement par index.html (pas besoin de build).
// Modifiez ici : coordonnées, lien Calendly, questions de la demande de devis, webhook Make, tarifs.

window.AMBRISME_CONFIG = {
  brand: {
    name: 'Ambrisme',
    slogan: 'Notre métier\u00A0? Faire briller le vôtre.'
  },

  contact: {
    email: 'contact.ambrisme@gmail.com',
    phone: '07 83 50 73 63',
    phoneLink: '+33783507363',
    // Le lien Calendly apparaît aussi dans index.html (attribut href des boutons) : modifiez les deux.
    calendly: 'https://calendly.com/bigotcome/rendez-vous-decouverte'
  },

  integrations: {
    make: {
      // Scénario Make « Ambrisme – Demande de devis du site → e-mail » : il envoie les réponses sur contact.ambrisme@gmail.com.
      // Si ce scénario est désactivé dans Make, repassez enabled à false : le visiteur enverra
      // alors ses réponses depuis sa propre messagerie.
      webhookUrl: 'https://hook.eu1.make.com/vbtu7whe7i1bta4lodx489d84fvyfjt9',
      enabled: true
    }
  },

  questionnaire: {
    enabled: true,
    questions: [
      {
        id: 'activity',
        type: 'text',
        question: 'Quelle est votre activité, et où\u00A0?',
        placeholder: 'Ex.\u00A0: plombier à Nîmes, salon de coiffure à Alès…',
        required: true
      },
      {
        id: 'painPoints',
        type: 'textarea',
        question: 'Qu’attendez-vous de votre site\u00A0?',
        placeholder: 'Ex.\u00A0: recevoir des demandes de devis, montrer mes réalisations, prendre des rendez-vous…',
        required: true
      },
      {
        id: 'tools',
        type: 'textarea',
        question: 'Êtes-vous déjà présent en ligne\u00A0? Si oui, où\u00A0?',
        placeholder: 'Ex.\u00A0: une page Facebook, une fiche Google, un ancien site (indiquez son adresse)…',
        required: false
      },
      {
        id: 'deadline',
        type: 'text',
        question: 'Pour quand aimeriez-vous que le site soit en ligne\u00A0?',
        placeholder: 'Ex.\u00A0: dans un mois, avant l’été, pas pressé…',
        required: false
      },
      {
        id: 'contact',
        question: 'Comment puis-je vous joindre\u00A0?',
        required: true,
        // Un téléphone ou une adresse e-mail suffit (vérifié dans src/js/home.js et dans le filtre du scénario Make).
        fields: [
          { id: 'name', type: 'text', label: 'Votre nom (facultatif)', autocomplete: 'name' },
          { id: 'phone', type: 'tel', label: 'Votre téléphone', autocomplete: 'tel', placeholder: '06…' },
          { id: 'email', type: 'email', label: 'ou votre adresse e-mail', autocomplete: 'email', placeholder: 'vous@entreprise.fr' }
        ]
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
