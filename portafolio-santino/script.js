/* =========================================================
   SANTINO VALENZUELA — script.js
   Lógica del "juego": HUD dinámico, logros al avanzar,
   diálogo tipo RPG, mapa de mundo, barras XP/HP animadas,
   menú móvil y formulario de guardado.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  const levels = Array.from(document.querySelectorAll('.level'));

  /* ---------- MENÚ MÓVIL ---------- */
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');

  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('open'));
  });

  /* ---------- DIÁLOGO TIPO RPG EN EL HERO ---------- */
  const dialogueLines = [
    'Presioná START para conocer la historia de este personaje...',
    'Técnico en Informática. Barbero. Un solo jugador, dos oficios.',
    'Desliza hacia abajo para avanzar de nivel ▾'
  ];
  const dialogueEl = document.getElementById('dialogueText');
  let lineIndex = 0, charIndex = 0;

  function typeDialogue() {
    const line = dialogueLines[lineIndex];
    if (charIndex <= line.length) {
      dialogueEl.textContent = line.slice(0, charIndex);
      charIndex++;
      setTimeout(typeDialogue, 32);
    } else {
      setTimeout(() => {
        lineIndex = (lineIndex + 1) % dialogueLines.length;
        charIndex = 0;
        typeDialogue();
      }, 2200);
    }
  }
  typeDialogue();

  /* ---------- LOGROS (ACHIEVEMENT TOAST) ---------- */
  const achievements = {
    'inicio': '¡Comenzaste la partida!',
    'sobre-mi': 'Descubriste el perfil del personaje.',
    'cv': 'Revelaste el mapa de progreso.',
    'habilidades': 'Abriste el inventario completo.',
    'proyectos': 'Entraste a la arena de jefes.',
    'jefe-final': '¡Encontraste al Guardián del CV!',
    'contacto': '¡Llegaste al punto de guardado!'
  };
  const seenAchievements = new Set();
  const toast = document.getElementById('achievementToast');
  const toastText = document.getElementById('achievementText');
  let toastTimer = null;

  function fireAchievement(id) {
    if (seenAchievements.has(id) || !achievements[id]) return;
    seenAchievements.add(id);
    toastText.textContent = achievements[id];
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  }

  /* ---------- CONTADOR DE MONEDAS ---------- */
  let coins = 0;
  const coinValueEl = document.getElementById('coinValue');
  function addCoins(amount) {
    coins += amount;
    coinValueEl.textContent = String(coins).padStart(3, '0');
  }

  /* ---------- HUD: MUNDO ACTUAL + PROGRESO + NAV ACTIVO + LOGROS ---------- */
  const worldValueEl = document.getElementById('worldValue');
  const navLinks = document.querySelectorAll('.nav-link');
  const worldNodes = document.querySelectorAll('.world-node');

  const levelObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        const world = entry.target.getAttribute('data-world');
        worldValueEl.textContent = world;

        navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
        worldNodes.forEach(node => node.classList.toggle('active', node.getAttribute('data-target') === `#${id}`));

        if (!seenAchievements.has(id)) {
          fireAchievement(id);
          addCoins(50);
        }
      }
    });
  }, { threshold: 0.4 });

  levels.forEach(level => levelObserver.observe(level));

  /* ---------- BARRA DE PROGRESO GENERAL ---------- */
  const progressFill = document.getElementById('hudProgressFill');
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressFill.style.width = pct + '%';
  });

  /* ---------- MAPA DE MUNDO: CLICK PARA NAVEGAR ---------- */
  worldNodes.forEach(node => {
    node.addEventListener('click', () => {
      const target = document.querySelector(node.getAttribute('data-target'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ---------- SCROLL REVEAL GENERAL ---------- */
  const revealTargets = document.querySelectorAll(
    '.about-grid > *, .quest-col, .item-slot, .soft-chip, .boss-card, .contact-info, .contact-form, .lang-panel, .interest-panel'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealTargets.forEach(el => revealObserver.observe(el));

  /* ---------- BARRAS DE ESTADÍSTICAS DEL PERSONAJE ---------- */
  document.querySelectorAll('.stat-fill').forEach(fill => {
    const level = fill.closest('[data-level]')?.getAttribute('data-level') || fill.parentElement.parentElement.querySelector('[data-level]')?.getAttribute('data-level');
  });
  document.querySelectorAll('.stat-list li').forEach(li => {
    const fill = li.querySelector('.stat-fill');
    const level = fill.getAttribute('data-level');
    setTimeout(() => { fill.style.width = level + '%'; }, 500);
  });

  /* ---------- BARRAS XP (HABILIDADES) ---------- */
  const xpBars = document.querySelectorAll('.xp-bar');
  const xpObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const level = bar.getAttribute('data-level');
        bar.querySelector('.xp-fill').style.width = level + '%';
        xpObserver.unobserve(bar);
      }
    });
  }, { threshold: 0.4 });
  xpBars.forEach(bar => xpObserver.observe(bar));

  /* ---------- BARRAS HP (PROYECTOS/JEFES) ---------- */
  const hpFills = document.querySelectorAll('.hp-fill');
  const hpObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        fill.style.width = fill.getAttribute('data-hp') + '%';
        hpObserver.unobserve(fill);
      }
    });
  }, { threshold: 0.4 });
  hpFills.forEach(fill => hpObserver.observe(fill));

  /* ---------- BOTÓN VOLVER ARRIBA ---------- */
  const toTop = document.getElementById('toTop');
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- FORMULARIO DE "GUARDADO" ---------- */
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');

  const validators = {
    name: v => v.trim().length >= 2 || 'Ingresá tu nombre completo.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Ingresá un email válido.',
    message: v => v.trim().length >= 10 || 'Contame un poco más (mínimo 10 caracteres).'
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    Object.keys(validators).forEach(field => {
      const input = form.elements[field];
      const row = input.closest('.form-row');
      const errorEl = form.querySelector(`.error-msg[data-for="${field}"]`);
      const result = validators[field](input.value);

      if (result !== true) {
        row.classList.add('error');
        errorEl.textContent = result;
        valid = false;
      } else {
        row.classList.remove('error');
        errorEl.textContent = '';
      }
    });

    if (valid) {
      successMsg.classList.add('show');
      addCoins(100);
      form.reset();
      setTimeout(() => successMsg.classList.remove('show'), 5000);
    } else {
      successMsg.classList.remove('show');
    }
  });

  /* ---------- PELEA DE JEFE FINAL: QUIZ INTERACTIVO ---------- */
  const quizQuestions = [
    {
      question: '¿Cuánto tiempo de experiencia tiene Santino como barbero?',
      options: ['6 meses', '1 año', '3 años'],
      correct: 1
    },
    {
      question: '¿En qué colegio cursa su secundaria técnica?',
      options: ['Colegio Técnico Doctor Ernesto Guevara', 'Instituto San Martín', 'Escuela Técnica N°1'],
      correct: 0
    },
    {
      question: '¿Cuál de estas NO es un área de interés de Santino?',
      options: ['Criptomonedas', 'Astronomía', 'Marca de ropa propia'],
      correct: 1
    },
    {
      question: '¿Qué nivel de inglés tiene Santino?',
      options: ['Nativo', 'Avanzado', 'Básico'],
      correct: 2
    },
    {
      question: '¿Cuál es la orientación técnica en la que se está formando?',
      options: ['Técnico Electromecánico', 'Técnico en Informática Profesional y Personal', 'Técnico Químico'],
      correct: 1
    }
  ];

  let quizIndex = 0;
  let bossHp = 100;
  const hpPerHit = 100 / quizQuestions.length;

  const bossHpFill = document.getElementById('bossHpFill');
  const bossHpLabel = document.getElementById('bossHpLabel');
  const quizCounter = document.getElementById('quizCounter');
  const quizQuestionEl = document.getElementById('quizQuestion');
  const quizOptionsEl = document.getElementById('quizOptions');
  const quizFeedbackEl = document.getElementById('quizFeedback');
  const quizNextBtn = document.getElementById('quizNext');
  const quizPanel = document.getElementById('quizPanel');
  const quizVictory = document.getElementById('quizVictory');
  const victoryDesc = document.getElementById('victoryDesc');
  const quizRestartBtn = document.getElementById('quizRestart');

  function renderQuestion() {
    const q = quizQuestions[quizIndex];
    quizCounter.textContent = `PREGUNTA ${quizIndex + 1}/${quizQuestions.length}`;
    quizQuestionEl.textContent = q.question;
    quizFeedbackEl.textContent = '';
    quizFeedbackEl.className = 'quiz-feedback';
    quizNextBtn.style.display = 'none';
    quizOptionsEl.innerHTML = '';

    q.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-option';
      btn.type = 'button';
      btn.textContent = opt;
      btn.addEventListener('click', () => handleAnswer(i, btn));
      quizOptionsEl.appendChild(btn);
    });
  }

  function handleAnswer(selected, btnEl) {
    const q = quizQuestions[quizIndex];
    const allBtns = quizOptionsEl.querySelectorAll('.quiz-option');
    allBtns.forEach(b => b.disabled = true);

    if (selected === q.correct) {
      btnEl.classList.add('correct');
      quizFeedbackEl.textContent = '¡GOLPE CRÍTICO! Respuesta correcta.';
      quizFeedbackEl.classList.add('is-correct');
      bossHp = Math.max(0, bossHp - hpPerHit);
      addCoins(20);
    } else {
      btnEl.classList.add('wrong');
      allBtns[q.correct].classList.add('correct');
      quizFeedbackEl.textContent = 'El jefe esquivó el ataque. Respuesta correcta resaltada.';
      quizFeedbackEl.classList.add('is-wrong');
    }

    bossHpFill.style.width = bossHp + '%';
    bossHpLabel.textContent = `HP ${Math.round(bossHp)}%`;

    if (bossHp <= 0) {
      setTimeout(showVictory, 900);
    } else {
      quizNextBtn.style.display = 'inline-flex';
    }
  }

  function showVictory() {
    quizPanel.style.display = 'none';
    quizVictory.style.display = 'block';
    victoryDesc.textContent = '¡Demostraste que conocés bien a este personaje! El Guardián del CV cae derrotado.';
    addCoins(250);
  }

  function resetQuiz() {
    quizIndex = 0;
    bossHp = 100;
    bossHpFill.style.width = '100%';
    bossHpLabel.textContent = 'HP 100%';
    quizPanel.style.display = 'block';
    quizVictory.style.display = 'none';
    renderQuestion();
  }

  quizNextBtn.addEventListener('click', () => {
    quizIndex++;
    if (quizIndex < quizQuestions.length) {
      renderQuestion();
    } else {
      showVictory();
    }
  });

  quizRestartBtn.addEventListener('click', resetQuiz);

  if (document.getElementById('bossFight')) renderQuestion();

});
