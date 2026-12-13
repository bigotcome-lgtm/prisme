// Application principale - Prisme
import { config } from './config/config.js';
import { QuestionnaireManager } from './features/questionnaire.js';
import { DiagnosticEngine } from './features/diagnostic.js';
import { MakeIntegration } from './features/make-integration.js';

class PrismeApp {
  constructor() {
    this.config = config;
    this.questionnaireManager = new QuestionnaireManager(this.config);
    this.diagnosticEngine = new DiagnosticEngine(this.config);
    this.makeIntegration = new MakeIntegration(this.config);
    this.responses = {};
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.setupNavigation();
    this.updateHeaderOnScroll();
  }

  setupEventListeners() {
    // Bouton démarrer questionnaire
    const startQuestBtn = document.getElementById('start-questionnaire');
    if (startQuestBtn) {
      startQuestBtn.addEventListener('click', () => this.questionnaireManager.openQuestionnaire());
    }

    // Bouton réserver (Calendly)
    const bookBtn = document.getElementById('book-meeting');
    if (bookBtn) {
      bookBtn.addEventListener('click', () => this.openCalendlyPanel());
    }

    // Fermeture des modales avec Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.questionnaireManager.closeQuestionnaire();
        this.closeDiagnosticModal();
        this.closeCalendlyPanel();
      }
    });

    // Questionnaire callbacks
    this.questionnaireManager.on('submit', (responses) => this.handleQuestionnaireSubmit(responses));
    this.questionnaireManager.on('close', () => console.log('Questionnaire closed'));
  }

  setupNavigation() {
    // Navigation lisse vers les sections
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
          e.preventDefault();
          const element = document.querySelector(href);
          element.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  updateHeaderOnScroll() {
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header?.classList.add('scrolled');
      } else {
        header?.classList.remove('scrolled');
      }
    });
  }

  async handleQuestionnaireSubmit(responses) {
    this.responses = responses;

    // Générer le diagnostic
    const diagnostic = this.diagnosticEngine.generateDiagnostic(responses);

    // Afficher le diagnostic
    this.showDiagnosticModal(diagnostic);

    // Envoyer à Make
    if (this.config.integrations.make.enabled && this.config.integrations.make.webhookUrl) {
      try {
        await this.makeIntegration.sendData({
          responses,
          diagnostic,
          timestamp: new Date().toISOString()
        });
        console.log('Data sent to Make successfully');
      } catch (error) {
        console.error('Error sending to Make:', error);
      }
    }
  }

  showDiagnosticModal(diagnostic) {
    const modal = document.getElementById('diagnostic-modal');
    if (!modal) return;

    // Remplir le contenu du diagnostic
    const content = this.diagnosticEngine.formatDiagnosticHTML(diagnostic);
    const contentArea = modal.querySelector('.diagnostic-content');
    if (contentArea) {
      contentArea.innerHTML = content;
    }

    // Afficher la modale
    modal.classList.add('active');

    // Setup fermeture
    const closeBtn = modal.querySelector('.diagnostic-close');
    const overlay = document.querySelector('[data-overlay="diagnostic"]');

    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.closeDiagnosticModal());
    }
    if (overlay) {
      overlay.addEventListener('click', () => this.closeDiagnosticModal());
    }
  }

  closeDiagnosticModal() {
    const modal = document.getElementById('diagnostic-modal');
    if (modal) {
      modal.classList.remove('active');
    }
  }

  openCalendlyPanel() {
    const panel = document.querySelector('.calendly-panel');
    const overlay = document.querySelector('.calendly-overlay');

    if (panel && overlay) {
      panel.classList.add('active');
      overlay.classList.add('active');
    }
  }

  closeCalendlyPanel() {
    const panel = document.querySelector('.calendly-panel');
    const overlay = document.querySelector('.calendly-overlay');

    if (panel && overlay) {
      panel.classList.remove('active');
      overlay.classList.remove('active');
    }
  }
}

// Initialiser l'app quand le DOM est prêt
document.addEventListener('DOMContentLoaded', () => {
  window.prismeApp = new PrismeApp();
});

export { PrismeApp };
