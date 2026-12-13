// Gestionnaire du questionnaire interactif

export class QuestionnaireManager {
  constructor(config) {
    this.config = config;
    this.currentStep = 0;
    this.responses = {};
    this.listeners = {};
    this.setupQuestionnaire();
  }

  setupQuestionnaire() {
    const wrapper = document.getElementById('questionnaire-wrapper');
    if (!wrapper) {
      console.warn('Questionnaire wrapper not found');
      return;
    }

    // Créer le HTML du questionnaire
    wrapper.innerHTML = `
      <div class="questionnaire-modal">
        <div class="questionnaire-header">
          <h2>Diagnostic Prisme</h2>
          <button class="questionnaire-close" aria-label="Close questionnaire">&times;</button>
        </div>
        <div class="questionnaire-progress"></div>
        <form id="questionnaire-form">
          <div id="questionnaire-content"></div>
          <div class="questionnaire-buttons">
            <button type="button" id="prev-btn" class="btn btn-secondary" style="display:none;">Précédent</button>
            <button type="button" id="next-btn" class="btn btn-primary">Suivant</button>
          </div>
        </form>
      </div>
    `;

    this.setupEventListeners(wrapper);
    this.renderQuestion();
  }

  setupEventListeners(wrapper) {
    const closeBtn = wrapper.querySelector('.questionnaire-close');
    const nextBtn = wrapper.querySelector('#next-btn');
    const prevBtn = wrapper.querySelector('#prev-btn');
    const form = wrapper.querySelector('#questionnaire-form');

    closeBtn?.addEventListener('click', () => this.closeQuestionnaire());
    nextBtn?.addEventListener('click', (e) => this.nextStep(e));
    prevBtn?.addEventListener('click', (e) => this.prevStep(e));
    form?.addEventListener('submit', (e) => this.submitQuestionnaire(e));
  }

  renderQuestion() {
    const questions = this.config.questionnaire.questions;
    const content = document.getElementById('questionnaire-content');
    const progress = document.querySelector('.questionnaire-progress');

    if (!content || this.currentStep >= questions.length) return;

    const question = questions[this.currentStep];
    const isLastQuestion = this.currentStep === questions.length - 1;

    // Rendre la question
    content.innerHTML = `
      <div class="questionnaire-question">
        <label for="answer-field">${question.question}${question.required ? ' *' : ''}</label>
        ${this.renderInputField(question)}
      </div>
    `;

    // Mettre à jour la progression
    if (progress) {
      progress.innerHTML = questions.map((_, i) => `
        <div class="progress-dot ${i <= this.currentStep ? 'active' : ''} ${i < this.currentStep ? 'completed' : ''}"></div>
      `).join('');
    }

    // Mettre à jour les boutons
    const nextBtn = document.querySelector('#next-btn');
    const prevBtn = document.querySelector('#prev-btn');

    if (nextBtn) {
      nextBtn.textContent = isLastQuestion ? 'Envoyer' : 'Suivant';
      nextBtn.type = isLastQuestion ? 'submit' : 'button';
    }
    if (prevBtn) {
      prevBtn.style.display = this.currentStep > 0 ? 'block' : 'none';
    }
  }

  renderInputField(question) {
    const value = this.responses[question.id] || '';

    switch (question.type) {
      case 'text':
      case 'email':
      case 'number':
        return `
          <input
            type="${question.type}"
            id="answer-field"
            name="${question.id}"
            placeholder="${question.placeholder}"
            value="${value}"
            ${question.required ? 'required' : ''}
            autocomplete="off"
          />
        `;
      case 'textarea':
        return `
          <textarea
            id="answer-field"
            name="${question.id}"
            placeholder="${question.placeholder}"
            ${question.required ? 'required' : ''}
          >${value}</textarea>
        `;
      case 'select':
        return `
          <select id="answer-field" name="${question.id}" ${question.required ? 'required' : ''}>
            <option value="">Sélectionnez...</option>
            ${(question.options || []).map(opt => `
              <option value="${opt}" ${value === opt ? 'selected' : ''}>${opt}</option>
            `).join('')}
          </select>
        `;
      default:
        return '';
    }
  }

  nextStep(e) {
    e.preventDefault();

    const field = document.getElementById('answer-field');
    const question = this.config.questionnaire.questions[this.currentStep];

    if (!field) return;

    // Valider
    if (question.required && !field.value.trim()) {
      alert('Veuillez répondre à cette question.');
      return;
    }

    // Sauvegarder la réponse
    this.responses[question.id] = field.value;

    // Avancer
    if (this.currentStep < this.config.questionnaire.questions.length - 1) {
      this.currentStep++;
      this.renderQuestion();
    }
  }

  prevStep(e) {
    e.preventDefault();

    const field = document.getElementById('answer-field');
    const question = this.config.questionnaire.questions[this.currentStep];

    if (field && question) {
      this.responses[question.id] = field.value;
    }

    if (this.currentStep > 0) {
      this.currentStep--;
      this.renderQuestion();
    }
  }

  async submitQuestionnaire(e) {
    e.preventDefault();

    // Sauvegarder la dernière réponse
    const field = document.getElementById('answer-field');
    const question = this.config.questionnaire.questions[this.currentStep];

    if (field && question) {
      this.responses[question.id] = field.value;
    }

    // Valider toutes les questions requises
    for (const q of this.config.questionnaire.questions) {
      if (q.required && !this.responses[q.id]) {
        alert(`Veuillez répondre à toutes les questions requises.`);
        return;
      }
    }

    // Fermer le questionnaire
    this.closeQuestionnaire();

    // Émettre l'événement de soumission
    this.emit('submit', this.responses);
  }

  openQuestionnaire() {
    const wrapper = document.getElementById('questionnaire-wrapper');
    if (wrapper) {
      this.currentStep = 0;
      this.responses = {};
      wrapper.classList.add('active');
      this.renderQuestion();
    }
  }

  closeQuestionnaire() {
    const wrapper = document.getElementById('questionnaire-wrapper');
    if (wrapper) {
      wrapper.classList.remove('active');
      this.emit('close');
    }
  }

  on(event, callback) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
  }

  emit(event, data) {
    if (this.listeners[event]) {
      this.listeners[event].forEach(callback => callback(data));
    }
  }
}
