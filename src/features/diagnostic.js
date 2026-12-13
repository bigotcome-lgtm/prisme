// Moteur de diagnostic - génère des recommandations basées sur les réponses

export class DiagnosticEngine {
  constructor(config) {
    this.config = config;
  }

  generateDiagnostic(responses) {
    const timeWasted = parseInt(responses.timeWasted) || 0;
    const painPoints = responses.painPoints || '';
    const tools = responses.tools || '';
    const activity = responses.activity || '';

    const diagnostic = {
      summary: this.generateSummary(responses),
      opportunities: this.generateOpportunities(responses),
      automationPotential: this.assessAutomationPotential(painPoints, timeWasted),
      aiPotential: this.assessAIPotential(painPoints, activity),
      nextSteps: this.generateNextSteps(responses)
    };

    return diagnostic;
  }

  generateSummary(responses) {
    const timeWasted = parseInt(responses.timeWasted) || 0;

    let summaryText = `Votre entreprise perd <strong>${timeWasted} heures par semaine</strong> sur des tâches répétitives et chronophages. `;

    if (timeWasted > 20) {
      summaryText += `C'est un <strong>impact très significatif</strong> sur votre productivité et votre rentabilité. `;
    } else if (timeWasted > 10) {
      summaryText += `C'est un <strong>impact important</strong> sur votre rentabilité. `;
    } else {
      summaryText += `Même quelques heures par semaine représentent une <strong>opportunité réelle</strong> d'optimisation. `;
    }

    summaryText += `Avec les bonnes automatisations et l'IA, vous pourriez <strong>retrouver significativement du temps</strong> pour vous concentrer sur ce qui génère réellement de la valeur.`;

    return summaryText;
  }

  generateOpportunities(responses) {
    const opportunities = [];
    const painPoints = (responses.painPoints || '').toLowerCase();
    const tools = (responses.tools || '').toLowerCase();

    // Détecter les opportunités d'automatisation
    const automationKeywords = ['email', 'factur', 'devis', 'administratif', 'formulaire', 'données', 'saisie', 'copier', 'taper'];
    const aiKeywords = ['réponse', 'rédaction', 'traitement', 'analyse', 'proposition', 'conseil'];

    automationKeywords.forEach(keyword => {
      if (painPoints.includes(keyword)) {
        opportunities.push(`Automatiser la gestion des ${keyword}s`);
      }
    });

    aiKeywords.forEach(keyword => {
      if (painPoints.includes(keyword)) {
        opportunities.push(`Utiliser l'IA pour ${keyword}`);
      }
    });

    // Opportunités générales
    if (responses.timeWasted > 15) {
      opportunities.push('Mettre en place un système de workflow automatisé');
    }

    if (tools.length < 10 && responses.timeWasted > 5) {
      opportunities.push('Intégrer les outils existants pour réduire les saisies manuelles');
    }

    // Ajouter des opportunités par défaut si aucune n'a été détectée
    if (opportunities.length === 0) {
      opportunities.push('Automatiser les processus de gestion administrative');
      opportunities.push('Mettre en place des outils de suivi des projets');
    }

    return opportunities.slice(0, 4); // Limiter à 4
  }

  assessAutomationPotential(painPoints, timeWasted) {
    let potential = {
      level: 'moyen',
      percentage: 50,
      description: ''
    };

    const timeNum = parseInt(timeWasted) || 0;

    if (timeNum > 20) {
      potential.percentage = 85;
      potential.level = 'très élevé';
      potential.description = 'Automatisation peut libérer la majorité du temps perdu.';
    } else if (timeNum > 10) {
      potential.percentage = 70;
      potential.level = 'élevé';
      potential.description = 'Automatisation peut libérer 50-70% du temps perdu.';
    } else if (timeNum > 5) {
      potential.percentage = 60;
      potential.level = 'moyen à élevé';
      potential.description = 'Automatisation peut libérer 30-50% du temps perdu.';
    } else {
      potential.percentage = 40;
      potential.level = 'moyen';
      potential.description = 'Automatisation peut optimiser certains processus.';
    }

    return potential;
  }

  assessAIPotential(painPoints, activity) {
    let potential = {
      level: 'moyen',
      percentage: 50,
      description: ''
    };

    const painLower = (painPoints || '').toLowerCase();
    const activityLower = (activity || '').toLowerCase();

    // Déterminer le potentiel d'IA
    const aiOpportunitiesDetected = painLower.match(/rédact|analys|proposi|conseil|génér|intell|traitement|décis/g) || [];

    if (aiOpportunitiesDetected.length >= 3) {
      potential.percentage = 75;
      potential.level = 'très élevé';
      potential.description = 'L\'IA peut augmenter significativement votre efficacité et créativité.';
    } else if (aiOpportunitiesDetected.length >= 1) {
      potential.percentage = 60;
      potential.level = 'élevé';
      potential.description = 'L\'IA peut améliorer plusieurs aspects de votre activité.';
    } else {
      potential.percentage = 40;
      potential.level = 'moyen';
      potential.description = 'L\'IA peut être utile pour certaines tâches spécifiques.';
    }

    return potential;
  }

  generateNextSteps(responses) {
    const timeWasted = parseInt(responses.timeWasted) || 0;

    const steps = [
      'Approfondir votre diagnostic avec Prisme',
      'Identifier les 2-3 processus prioritaires à optimiser'
    ];

    if (timeWasted > 15) {
      steps.push('Mettre en place rapidement un premier pilote d\'automatisation');
    }

    steps.push('Évaluer les gains réels et ajuster progressivement');
    steps.push('Exploiter les apprentissages pour d\'autres processus');

    return steps;
  }

  formatDiagnosticHTML(diagnostic) {
    const automationBar = this.createProgressBar(diagnostic.automationPotential.percentage);
    const aiBar = this.createProgressBar(diagnostic.aiPotential.percentage);

    return `
      <div class="diagnostic-section">
        <h3>Synthèse</h3>
        <p>${diagnostic.summary}</p>
      </div>

      <div class="diagnostic-section">
        <h3>Potentiel d'automatisation</h3>
        <div>${automationBar}</div>
        <p><strong>${diagnostic.automationPotential.level}</strong> (${diagnostic.automationPotential.percentage}%)</p>
        <p>${diagnostic.automationPotential.description}</p>
      </div>

      <div class="diagnostic-section">
        <h3>Potentiel d'IA</h3>
        <div>${aiBar}</div>
        <p><strong>${diagnostic.aiPotential.level}</strong> (${diagnostic.aiPotential.percentage}%)</p>
        <p>${diagnostic.aiPotential.description}</p>
      </div>

      <div class="diagnostic-section">
        <h3>Opportunités identifiées</h3>
        <ul>
          ${diagnostic.opportunities.map(opp => `<li>${opp}</li>`).join('')}
        </ul>
      </div>

      <div class="diagnostic-section">
        <h3>Prochaines étapes</h3>
        <ul>
          ${diagnostic.nextSteps.map((step, i) => `<li>${i + 1}. ${step}</li>`).join('')}
        </ul>
      </div>

      <div class="diagnostic-section" style="border: none; margin-top: 2rem; padding-top: 2rem; border-top: 1px solid var(--color-border);">
        <p style="text-align: center; color: var(--color-text-light); font-size: 0.875rem;">
          Ce diagnostic est basé sur vos réponses. Pour un accompagnement personnalisé,
          <a href="#" onclick="window.prismeApp.openCalendlyPanel(); return false;">prenez un rendez-vous</a>.
        </p>
      </div>
    `;
  }

  createProgressBar(percentage) {
    return `
      <div style="
        width: 100%;
        height: 8px;
        background: var(--color-border);
        border-radius: 4px;
        overflow: hidden;
        margin-bottom: 0.5rem;
      ">
        <div style="
          width: ${percentage}%;
          height: 100%;
          background: linear-gradient(90deg, var(--color-accent), var(--color-action));
          transition: width 0.6s ease-out;
        "></div>
      </div>
    `;
  }
}
