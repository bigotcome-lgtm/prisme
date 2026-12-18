// Page d'accueil : demande de devis, FAQ, cartes qui se retournent, étapes, tuiles,
// maintenance (sans / avec) et carte de visite.
// Les réglages (questions, coordonnées, webhook Make) sont dans src/config/config.js.
(function () {
  var CONFIG = window.PRISME_CONFIG;
  var QUESTIONS = CONFIG.questionnaire.questions;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =====================================================================
     Demande de devis
     ===================================================================== */

  var wrapper = document.getElementById('questionnaire-wrapper');
  var body = document.getElementById('questionnaire-body');

  var currentQuestion = 0;
  var responses = {};
  var lastFocused = null;
  var submitted = false;   // vrai une fois les réponses envoyées : la prochaine ouverture repart de zéro
  var openedAt = 0;        // heure de la première ouverture, pour repérer les robots trop rapides
  var honeypot = '';       // champ invisible : un humain ne le remplit jamais

  // Longueurs maximales, pour éviter les envois démesurés.
  var MAX_LENGTH = { text: 200, textarea: 2000, email: 254, number: 10 };

  // Éléments de la page rendus inactifs pendant que la fenêtre est ouverte (clavier et lecteurs d'écran).
  var BACKGROUND = ['.skip-link', 'header.header', 'main', 'footer.footer'];

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function setBackgroundInert(inert) {
    BACKGROUND.forEach(function (selector) {
      var el = document.querySelector(selector);
      if (el) el.inert = inert;
    });
  }

  function openQuestionnaire(trigger) {
    // Le focus reviendra sur le bouton qui a ouvert la fenêtre (Safari ne le donne pas au clic).
    lastFocused = trigger || document.activeElement;
    // On reprend là où la personne s'était arrêtée, sauf si elle a déjà envoyé ses réponses.
    if (submitted || !openedAt) {
      currentQuestion = 0;
      responses = {};
      honeypot = '';
      submitted = false;
      openedAt = Date.now();
    }
    wrapper.classList.add('active');
    document.body.classList.add('modal-open');
    setBackgroundInert(true);
    renderQuestion();
  }

  function closeQuestionnaire() {
    // Garde la réponse en cours de saisie pour la prochaine ouverture.
    var answer = document.getElementById('answer');
    if (answer && !submitted) responses[QUESTIONS[currentQuestion].id] = answer.value.trim();
    wrapper.classList.remove('active');
    document.body.classList.remove('modal-open');
    setBackgroundInert(false);
    if (lastFocused) lastFocused.focus();
  }

  function renderQuestion(errorMessage, draftValue) {
    var q = QUESTIONS[currentQuestion];
    var isLast = currentQuestion === QUESTIONS.length - 1;
    var value = escapeHtml(draftValue !== undefined ? draftValue : (responses[q.id] || ''));
    var placeholder = escapeHtml(q.placeholder || '');
    var max = MAX_LENGTH[q.type] || 200;
    // En cas d'erreur, le champ est signalé et relié au message (lecteurs d'écran).
    var invalid = errorMessage ? ' aria-invalid="true" aria-describedby="answer-error"' : '';

    var input;
    if (q.type === 'textarea') {
      input = '<textarea id="answer" rows="4" maxlength="' + max + '" placeholder="' + placeholder + '"' + invalid + '>' + value + '</textarea>';
    } else {
      // Les nombres sont saisis en texte pour accepter la virgule (5,5).
      var type = q.type === 'number' ? 'text' : q.type;
      var extra = q.type === 'number' ? ' inputmode="decimal"' : q.type === 'email' ? ' autocomplete="email"' : '';
      input = '<input id="answer" type="' + type + '" maxlength="' + max + '" placeholder="' + placeholder + '" value="' + value + '"' + extra + invalid + '>';
    }

    var dots = QUESTIONS.map(function (_, i) {
      return '<span class="progress-dot' + (i < currentQuestion ? ' completed' : '') + (i === currentQuestion ? ' active' : '') + '"></span>';
    }).join('');

    body.innerHTML =
      '<div class="questionnaire-progress" aria-hidden="true">' + dots + '</div>' +
      '<form class="questionnaire-form" novalidate>' +
        '<p class="questionnaire-step">Question ' + (currentQuestion + 1) + ' sur ' + QUESTIONS.length + (q.required ? '' : ' (facultative)') + '</p>' +
        '<label for="answer">' + escapeHtml(q.question) + '</label>' +
        input +
        '<div class="hp-field" aria-hidden="true">' +
          '<label for="website">Ne pas remplir ce champ</label>' +
          '<input id="website" type="text" tabindex="-1" autocomplete="off" value="' + escapeHtml(honeypot) + '">' +
        '</div>' +
        '<p class="form-error" id="answer-error" role="alert">' + (errorMessage ? escapeHtml(errorMessage) : '') + '</p>' +
        (isLast ? '<p class="form-note">Vos réponses sont envoyées à Côme Bigot (Prisme) et servent uniquement à vous répondre. Vous pouvez les consulter ou les faire supprimer à tout moment\u00A0: voir la <a href="privacy.html" target="_blank" rel="noopener">politique de confidentialité</a>.</p>' : '') +
        '<div class="modal-buttons">' +
          (currentQuestion > 0 ? '<button type="button" class="btn btn-secondary" data-action="previous">Précédent</button>' : '') +
          '<button type="submit" class="btn btn-primary">' + (isLast ? 'Envoyer mes réponses' : 'Suivant') + '</button>' +
        '</div>' +
      '</form>';
    document.getElementById('answer').focus();
  }

  function validateAnswer(q, value) {
    if (q.required && !value) return 'Merci de répondre à cette question.';
    if (q.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Cette adresse e-mail ne semble pas valide.';
    if (q.type === 'number' && value) {
      var number = Number(value.replace(',', '.'));
      if (isNaN(number) || number < 0) return 'Indiquez un nombre (par exemple 5 ou 5,5).';
    }
    return '';
  }

  function nextQuestion() {
    var q = QUESTIONS[currentQuestion];
    var value = document.getElementById('answer').value.trim();
    honeypot = document.getElementById('website').value;
    var error = validateAnswer(q, value);
    if (error) {
      renderQuestion(error, value);
      return;
    }
    responses[q.id] = value;
    if (currentQuestion < QUESTIONS.length - 1) {
      currentQuestion++;
      renderQuestion();
    } else {
      submitQuestionnaire();
    }
  }

  function previousQuestion() {
    responses[QUESTIONS[currentQuestion].id] = document.getElementById('answer').value.trim();
    currentQuestion--;
    renderQuestion();
  }

  function answersAsText() {
    return QUESTIONS
      .map(function (q) { return q.question + '\n' + (responses[q.id] || '(pas de réponse)'); })
      .join('\n\n');
  }

  function submitQuestionnaire() {
    submitted = true;
    // Champ piège rempli ou questionnaire bouclé en moins de 5 secondes : c'est un robot, on n'envoie rien.
    if (honeypot || Date.now() - openedAt < 5000) {
      showSuccess();
      return;
    }
    var make = CONFIG.integrations.make;
    if (!make.enabled || !make.webhookUrl) {
      showEmailFallback();
      return;
    }

    showMessage('<p role="status">Envoi en cours…</p>');
    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, 15000);
    var data = new URLSearchParams(responses);
    data.append('sentAt', new Date().toISOString());

    fetch(make.webhookUrl, { method: 'POST', body: data, signal: controller.signal })
      .then(function (response) {
        clearTimeout(timer);
        // Make répond 200 quand il a bien reçu les réponses. Sinon (scénario coupé, quota atteint…),
        // on propose l'envoi par e-mail pour ne rien perdre.
        if (response.ok) showSuccess();
        else showEmailFallback(true);
      })
      .catch(function () {
        clearTimeout(timer);
        showEmailFallback(true);
      });
  }

  function showSuccess() {
    showMessage(
      '<h3>Merci, c’est envoyé.</h3>' +
      '<p>J’ai bien reçu vos réponses. Je vous réponds personnellement à l’adresse <strong>' + escapeHtml(responses.email) + '</strong> avec les questions utiles pour préparer votre devis.</p>' +
      '<p>Vous préférez en parler directement\u00A0? Réservez un créneau de 30 minutes.</p>' +
      '<div class="modal-buttons">' +
        '<a href="' + escapeHtml(CONFIG.contact.calendly) + '" target="_blank" rel="noopener" class="btn btn-primary">Prendre rendez-vous</a>' +
      '</div>'
    );
  }

  function showEmailFallback(failed) {
    var subject = 'Demande de devis Prisme\u00A0: ' + (responses.activity || 'site internet');
    var mailto = 'mailto:' + CONFIG.contact.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(answersAsText());
    var email = escapeHtml(CONFIG.contact.email);
    showMessage(
      '<h3>Dernière étape\u00A0: envoyez vos réponses</h3>' +
      (failed ? '<p><strong>L’envoi automatique n’a pas fonctionné. Pour ne pas perdre vos réponses, envoyez-les-moi par e-mail.</strong></p>' : '') +
      '<p>Cliquez sur le bouton ci-dessous\u00A0: votre messagerie s’ouvre avec un e-mail déjà rempli. Il ne vous reste qu’à l’envoyer. Je vous réponds personnellement pour préparer votre devis.</p>' +
      '<div class="modal-buttons modal-buttons-start">' +
        '<a href="' + escapeHtml(mailto) + '" class="btn btn-primary">Envoyer par e-mail</a>' +
        '<button type="button" class="btn btn-secondary" data-action="copy">Copier mes réponses</button>' +
      '</div>' +
      '<p class="form-note">Votre messagerie ne s’ouvre pas\u00A0? Copiez vos réponses et envoyez-les à <a href="mailto:' + email + '">' + email + '</a>.</p>'
    );
  }

  function copyAnswers(button) {
    var text = answersAsText();
    var done = function () { button.textContent = 'Réponses copiées'; };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.className = 'copy-buffer';
    document.body.appendChild(area);
    area.select();
    try { document.execCommand('copy'); done(); } catch (e) { /* ignoré */ }
    area.remove();
  }

  function showMessage(html) {
    body.innerHTML = '<div class="questionnaire-result">' + html + '</div>';
    var focusTarget = body.querySelector('h3, [role="status"], .btn');
    if (focusTarget) {
      focusTarget.setAttribute('tabindex', '-1');
      focusTarget.focus();
    }
  }

  // Boutons qui ouvrent la demande de devis (accroche et contact)
  document.querySelectorAll('[data-action="open-questionnaire"]').forEach(function (button) {
    button.addEventListener('click', function () { openQuestionnaire(button); });
  });

  // Fermeture : bouton ×, clic sur le fond, touche Échap
  wrapper.querySelector('.modal-close').addEventListener('click', closeQuestionnaire);
  // On ne ferme que si le clic commence et finit sur le fond : sélectionner du texte
  // dans un champ en relâchant la souris à côté ne ferme pas la fenêtre.
  var pressedOnBackdrop = false;
  wrapper.addEventListener('pointerdown', function (e) {
    pressedOnBackdrop = e.target === wrapper;
  });
  wrapper.addEventListener('click', function (e) {
    if (e.target === wrapper && pressedOnBackdrop) closeQuestionnaire();
    pressedOnBackdrop = false;
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && wrapper.classList.contains('active')) closeQuestionnaire();
  });

  // Le contenu de la fenêtre est recréé à chaque question : on écoute au niveau du conteneur.
  body.addEventListener('submit', function (e) {
    e.preventDefault();
    nextQuestion();
  });
  body.addEventListener('click', function (e) {
    var button = e.target.closest('[data-action]');
    if (!button) return;
    if (button.dataset.action === 'previous') previousQuestion();
    if (button.dataset.action === 'copy') copyAnswers(button);
  });

  /* =====================================================================
     FAQ : une seule réponse ouverte à la fois
     ===================================================================== */

  document.querySelectorAll('.faq-toggle').forEach(function (button) {
    button.addEventListener('click', function () {
      var item = button.closest('.faq-item');
      var willOpen = !item.classList.contains('active');
      document.querySelectorAll('.faq-item.active').forEach(function (other) {
        other.classList.remove('active');
        other.querySelector('.faq-toggle').setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('active');
        button.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* =====================================================================
     Cartes qui se retournent (problèmes, carte de visite)
     ===================================================================== */

  function toggleFlip(card) {
    card.setAttribute('aria-pressed', card.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
  }

  document.querySelectorAll('.flip-card, .biz-card').forEach(function (card) {
    card.addEventListener('click', function () { toggleFlip(card); });
  });

  // La carte de visite suit la souris
  var bizCard = document.getElementById('biz-card');
  if (bizCard && !reduceMotion && window.matchMedia('(hover: hover)').matches) {
    var bizWrap = bizCard.parentElement;
    bizWrap.addEventListener('pointermove', function (e) {
      var box = bizWrap.getBoundingClientRect();
      var x = (e.clientX - box.left) / box.width - 0.5;
      var y = (e.clientY - box.top) / box.height - 0.5;
      bizCard.style.setProperty('--tilt-x', (x * 14).toFixed(2) + 'deg');
      bizCard.style.setProperty('--tilt-y', (-y * 10).toFixed(2) + 'deg');
    });
    bizWrap.addEventListener('pointerleave', function () {
      bizCard.style.setProperty('--tilt-x', '0deg');
      bizCard.style.setProperty('--tilt-y', '0deg');
    });
  }

  /* =====================================================================
     Comment ça se passe : la ligne orange avance avec le défilement
     ===================================================================== */

  var timeline = document.getElementById('timeline');
  var steps = timeline ? Array.prototype.slice.call(timeline.querySelectorAll('li')) : [];
  var timelineTicking = false;

  function updateTimeline() {
    timelineTicking = false;
    var box = timeline.getBoundingClientRect();
    var progress = Math.min(Math.max((window.innerHeight * 0.6 - box.top) / box.height, 0), 1);
    timeline.style.setProperty('--progress', progress.toFixed(3));
    steps.forEach(function (step) {
      step.classList.toggle('is-lit', step.offsetTop <= progress * box.height + 4);
    });
  }

  function requestTimeline() {
    if (!timelineTicking) {
      timelineTicking = true;
      requestAnimationFrame(updateTimeline);
    }
  }

  if (timeline) {
    window.addEventListener('scroll', requestTimeline, { passive: true });
    window.addEventListener('resize', requestTimeline);
    updateTimeline();
  }

  /* =====================================================================
     Votre site, dans un an : sans ou avec maintenance
     ===================================================================== */

  var care = document.getElementById('care');
  var careSwitch = document.querySelector('.care-switch');
  var careButtons = careSwitch ? Array.prototype.slice.call(careSwitch.querySelectorAll('button')) : [];
  var careTouched = false;

  function placeThumb() {
    var active = careButtons.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; })[0];
    if (!active) return;
    careSwitch.style.setProperty('--thumb-x', active.offsetLeft + 'px');
    careSwitch.style.setProperty('--thumb-w', active.offsetWidth + 'px');
  }

  function setCare(state) {
    care.dataset.care = state;
    careButtons.forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.care === state ? 'true' : 'false');
    });
    careSwitch.classList.toggle('is-on', state === 'on');
    placeThumb();
  }

  if (care && careSwitch) {
    careButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        careTouched = true;
        setCare(button.dataset.care);
      });
    });
    setCare('off');
    window.addEventListener('resize', placeThumb);
    if (document.fonts) document.fonts.ready.then(placeThumb);
  }

  /* =====================================================================
     Ce qui s'anime une seule fois, quand c'est à l'écran
     ===================================================================== */

  var bento = document.getElementById('bento');
  var flipGrid = document.querySelector('.flip-grid');
  var aboutPanel = document.querySelector('.about-panel');

  function peekOnce(element) {
    element.classList.add('peek');
    setTimeout(function () { element.classList.remove('peek'); }, 2500);
  }

  if ('IntersectionObserver' in window) {
    if (bento && !reduceMotion) bento.classList.add('will-reveal');

    // Les ondes du bouton « Appeler » ne tournent que lorsque les tuiles sont à l'écran.
    if (bento) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) { bento.classList.toggle('is-playing', entry.isIntersecting); });
      }).observe(bento);
    }

    // Déclenché quand le haut de l'élément atteint les trois quarts de l'écran,
    // quelle que soit sa hauteur (même plus grand que l'écran, sur téléphone).
    var once = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        once.unobserve(entry.target);
        if (entry.target === bento) {
          bento.classList.add('is-revealed');
        } else if (entry.target === care) {
          setTimeout(function () { if (!careTouched) setCare('on'); }, 2600);
        } else {
          peekOnce(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -25% 0px' });

    [bento, flipGrid, aboutPanel, care].forEach(function (element) {
      if (element) once.observe(element);
    });
  } else if (bento) {
    bento.classList.add('is-playing');
  }
})();
