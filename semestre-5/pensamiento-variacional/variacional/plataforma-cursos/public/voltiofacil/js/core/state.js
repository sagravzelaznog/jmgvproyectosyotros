/* ==========================================================================
   VoltioFácil — Estado Global Reactivo con Persistencia Local + CONOCER
   Soporta EC0050, EC0019, EC0301 y EC0336 + sincronización con plataforma padre
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'voltiofacil_state_v2_conocer';

  function nowIso() {
    return new Date().toLocaleString('es-MX', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  const defaultState = {
    activeTab: 'guia',             // 'guia' | 'conceptos' | 'comparador' | 'simulador' | 'evaluaciones' | 'tutoria' | 'docente'
    perspectiveMode: 'electric',   // 'electric' | 'daily'
    xrayMode: false,               // Modo Rayos X / Hints táctil
    learnedConcepts: [],           // IDs de los 10 conceptos dominados
    solvedChallenges: {},          // { challengeId: true } (Evaluación Formativa / Micro-Retos)
    conceptCategory: 'all',        // 'all' | 'fundamentos' | 'circuitos' | 'seguridad'
    conceptSearch: '',
    cardModes: {},                 // Override individual por tarjeta { conceptId: 'electric' | 'daily' }
    analogyColumn: 'both',         // 'hydraulic' | 'mixed' | 'both'

    simulator: {
      voltage: 9,                  // 0 - 24 V
      resistance: 18,              // 1 - 100 Ω
      switchOn: true,
      fuseBlown: false,            // true tras 1 s de sobrecarga (>25 W)
      viewMode: 'electric',        // 'electric' | 'hydraulic'
      presetNote: 'Circuito seguro inicial (batería cuadrada de 9 V y foco estándar).'
    },

    // Perfil del Participante y Evidencias EC0019 / EC0336
    profile: {
      name: 'Participante',
      email: '',
      group: 'Electricidad Básica · Grupo A',
      experienceLevel: 'Principiante desde cero',
      expectations: ''
    },

    tutoring: {
      sessionsCount: 1,
      firstAccessAt: nowIso(),
      lastAccessAt: nowIso(),
      accessConfirmedAt: null,
      studyTipsConfirmedAt: null,
      rulesConfirmedAt: null,
      forumPosts: [],
      chatMessages: [],
      wikiEntries: [],
      blogComments: []
    },

    // 4 Evaluaciones Normativas EC0050 / EC0301
    evaluations: {
      activeSubTab: 'diagnostica', // 'diagnostica' | 'formativa' | 'final' | 'satisfaccion'
      diagnostic: {
        completed: false,
        score: 0,
        total: 5,
        answers: {},
        completedAt: null
      },
      formative: {
        attemptsUsed: 0,
        maxAttempts: 3,
        bestScore: 0,
        total: 5,
        lastCompletedAt: null
      },
      finalExam: {
        attemptsUsed: 0,
        maxAttempts: 2,
        bestScore: 0,
        bestPercent: 0,
        total: 10,
        passed: false,
        history: [],
        lastCompletedAt: null
      },
      satisfaction: {
        completed: false,
        ratings: {},
        comments: '',
        completedAt: null
      }
    },

    // Metadatos editables del Panel Docente (EC0301 / EC0019 / EC0336)
    docenteMeta: {
      designer: 'M.C. Manuel · Estudio VoltioFácil',
      instructor: 'M.C. Manuel (Tutor en Línea)',
      dates: 'Ciclo Escolar 2026 (4 semanas · 8 h)',
      groupSize: '20 a 25 participantes',
      modality: 'En línea (Autodidacta / Tutorado) y Mixto',
      tutorConclusions: 'El participante demuestra comprensión progresiva de la Ley de Ohm, circuitos básicos y seguridad eléctrica mediante simulación interactiva y evaluación estandarizada.',
      tutorRecommendations: 'Practicar en el simulador en modo Hidráulico y Eléctrico los escenarios de sobrecarga y repasar los conceptos con calificación menor a 80%.'
    }
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadPersisted() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw);
      }
      // Migración suave desde v1 si el alumno ya tenía progreso guardado
      const oldRaw = global.localStorage.getItem('voltiofacil_state_v1');
      if (oldRaw) {
        const old = JSON.parse(oldRaw);
        return {
          learnedConcepts: Array.isArray(old.learnedConcepts) ? old.learnedConcepts : [],
          solvedChallenges: old.solvedChallenges && typeof old.solvedChallenges === 'object' ? old.solvedChallenges : {},
          perspectiveMode: old.perspectiveMode === 'daily' ? 'daily' : 'electric'
        };
      }
      return {};
    } catch (_err) {
      return {};
    }
  }

  function buildInitialState() {
    const base = deepClone(defaultState);
    const saved = loadPersisted();

    if (Array.isArray(saved.learnedConcepts)) base.learnedConcepts = saved.learnedConcepts;
    if (saved.solvedChallenges && typeof saved.solvedChallenges === 'object') base.solvedChallenges = saved.solvedChallenges;
    if (saved.perspectiveMode === 'daily') base.perspectiveMode = 'daily';
    if (saved.profile && typeof saved.profile === 'object') {
      base.profile = Object.assign(base.profile, saved.profile);
    }
    if (saved.tutoring && typeof saved.tutoring === 'object') {
      base.tutoring = Object.assign(base.tutoring, saved.tutoring);
      base.tutoring.sessionsCount = (Number(saved.tutoring.sessionsCount) || 0) + 1;
      base.tutoring.lastAccessAt = nowIso();
    }
    if (saved.evaluations && typeof saved.evaluations === 'object') {
      if (saved.evaluations.diagnostic) base.evaluations.diagnostic = Object.assign(base.evaluations.diagnostic, saved.evaluations.diagnostic);
      if (saved.evaluations.formative) base.evaluations.formative = Object.assign(base.evaluations.formative, saved.evaluations.formative);
      if (saved.evaluations.finalExam) base.evaluations.finalExam = Object.assign(base.evaluations.finalExam, saved.evaluations.finalExam);
      if (saved.evaluations.satisfaction) base.evaluations.satisfaction = Object.assign(base.evaluations.satisfaction, saved.evaluations.satisfaction);
    }
    if (saved.docenteMeta && typeof saved.docenteMeta === 'object') {
      base.docenteMeta = Object.assign(base.docenteMeta, saved.docenteMeta);
    }
    return base;
  }

  let state = buildInitialState();
  const listeners = new Set();

  function persist() {
    try {
      global.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          learnedConcepts: state.learnedConcepts,
          solvedChallenges: state.solvedChallenges,
          perspectiveMode: state.perspectiveMode,
          profile: state.profile,
          tutoring: state.tutoring,
          evaluations: state.evaluations,
          docenteMeta: state.docenteMeta
        })
      );
    } catch (_err) {
      // Modo privado o sin almacenamiento disponible
    }
  }

  function syncParentProgress() {
    try {
      if (global.parent && global.parent !== global) {
        const stats = StateAPI.getProgressStats();
        global.parent.postMessage(
          { type: 'SAVE_PROGRESS', score: stats.percent, total: 100 },
          global.location.origin || '*'
        );
      }
    } catch (_err) {
      // Ignorar fuera de iframe o en file://
    }
  }

  function notify(changeType) {
    if (['progress', 'tutoring', 'evaluations'].includes(changeType)) {
      syncParentProgress();
    }
    listeners.forEach(function (fn) {
      try {
        fn(state, changeType);
      } catch (err) {
        console.error('[VoltioFácil State listener error]', err);
      }
    });
  }

  // Persistimos el nuevo conteo de sesión al abrir la app
  persist();

  const StateAPI = {
    nowIso: nowIso,

    get: function () {
      return state;
    },

    subscribe: function (listener) {
      listeners.add(listener);
      return function unsubscribe() {
        listeners.delete(listener);
      };
    },

    setTab: function (tab) {
      const valid = ['guia', 'conceptos', 'comparador', 'simulador', 'evaluaciones', 'tutoria', 'docente'];
      if (tab === 'retos') {
        state.activeTab = 'evaluaciones';
        state.evaluations.activeSubTab = 'formativa';
        notify('tab');
        return;
      }
      if (!valid.includes(tab)) return;
      state.activeTab = tab;
      notify('tab');
    },

    setEvalSubTab: function (subTab) {
      if (!['diagnostica', 'formativa', 'final', 'satisfaccion'].includes(subTab)) return;
      state.evaluations.activeSubTab = subTab;
      notify('evaluations');
    },

    togglePerspective: function (forceMode) {
      const next = forceMode || (state.perspectiveMode === 'electric' ? 'daily' : 'electric');
      state.perspectiveMode = next;
      state.cardModes = {};
      state.simulator.viewMode = next === 'daily' ? 'hydraulic' : 'electric';
      persist();
      notify('perspective');
    },

    setCardMode: function (conceptId, mode) {
      state.cardModes[conceptId] = mode;
      notify('cardMode');
    },

    getCardMode: function (conceptId) {
      return state.cardModes[conceptId] || state.perspectiveMode;
    },

    setXrayMode: function (enabled) {
      state.xrayMode = Boolean(enabled);
      notify('xray');
    },

    toggleXrayMode: function () {
      state.xrayMode = !state.xrayMode;
      notify('xray');
    },

    toggleConceptLearned: function (conceptId) {
      const idx = state.learnedConcepts.indexOf(conceptId);
      if (idx >= 0) {
        state.learnedConcepts.splice(idx, 1);
      } else {
        state.learnedConcepts.push(conceptId);
      }
      persist();
      notify('progress');
    },

    markChallengeSolved: function (challengeId) {
      state.solvedChallenges[challengeId] = true;
      const solvedNow = Object.keys(state.solvedChallenges).length;
      if (solvedNow > state.evaluations.formative.bestScore) {
        state.evaluations.formative.bestScore = solvedNow;
      }
      if (state.evaluations.formative.attemptsUsed === 0) {
        state.evaluations.formative.attemptsUsed = 1;
      }
      state.evaluations.formative.lastCompletedAt = nowIso();
      persist();
      notify('progress');
    },

    recordFormativeAttempt: function () {
      const f = state.evaluations.formative;
      if (f.attemptsUsed < f.maxAttempts) {
        f.attemptsUsed += 1;
      }
      f.lastCompletedAt = nowIso();
      persist();
      notify('evaluations');
    },

    resetChallengesProgress: function () {
      state.solvedChallenges = {};
      persist();
      notify('progress');
    },

    updateProfile: function (patch) {
      state.profile = Object.assign({}, state.profile, patch);
      persist();
      notify('profile');
    },

    confirmTutoringItem: function (field) {
      if (!['accessConfirmedAt', 'studyTipsConfirmedAt', 'rulesConfirmedAt'].includes(field)) return;
      state.tutoring[field] = nowIso();
      persist();
      notify('tutoring');
    },

    addForumPost: function (post) {
      state.tutoring.forumPosts.unshift(post);
      persist();
      notify('tutoring');
    },

    addChatMessage: function (msg) {
      state.tutoring.chatMessages.push(msg);
      persist();
      notify('tutoring');
    },

    addWikiEntry: function (entry) {
      state.tutoring.wikiEntries.unshift(entry);
      persist();
      notify('tutoring');
    },

    addBlogComment: function (comment) {
      state.tutoring.blogComments.unshift(comment);
      persist();
      notify('tutoring');
    },

    saveDiagnostic: function (score, total, answers) {
      state.evaluations.diagnostic = {
        completed: true,
        score: score,
        total: total,
        answers: answers,
        completedAt: nowIso()
      };
      persist();
      notify('evaluations');
    },

    saveFinalExamAttempt: function (score, total, detail) {
      const fe = state.evaluations.finalExam;
      const percent = Math.round((score / total) * 100);
      fe.attemptsUsed = Math.min(fe.maxAttempts, fe.attemptsUsed + 1);
      if (score >= fe.bestScore) {
        fe.bestScore = score;
        fe.bestPercent = percent;
      }
      if (percent >= 80) {
        fe.passed = true;
      }
      fe.lastCompletedAt = nowIso();
      fe.history.unshift({
        attempt: fe.attemptsUsed,
        score: score,
        total: total,
        percent: percent,
        passed: percent >= 80,
        date: fe.lastCompletedAt,
        durationSec: detail && detail.durationSec ? detail.durationSec : 0
      });
      persist();
      notify('evaluations');
    },

    saveSatisfaction: function (ratings, comments) {
      state.evaluations.satisfaction = {
        completed: true,
        ratings: ratings,
        comments: String(comments || '').trim(),
        completedAt: nowIso()
      };
      persist();
      notify('evaluations');
    },

    updateDocenteMeta: function (patch) {
      state.docenteMeta = Object.assign({}, state.docenteMeta, patch);
      persist();
      notify('docente');
    },

    resetAllProgress: function () {
      state.learnedConcepts = [];
      state.solvedChallenges = {};
      state.tutoring.accessConfirmedAt = null;
      state.tutoring.studyTipsConfirmedAt = null;
      state.tutoring.rulesConfirmedAt = null;
      state.evaluations.diagnostic = deepClone(defaultState.evaluations.diagnostic);
      state.evaluations.formative = deepClone(defaultState.evaluations.formative);
      state.evaluations.finalExam = deepClone(defaultState.evaluations.finalExam);
      state.evaluations.satisfaction = deepClone(defaultState.evaluations.satisfaction);
      persist();
      notify('progress');
    },

    setConceptFilter: function (category) {
      state.conceptCategory = category;
      notify('filter');
    },

    setConceptSearch: function (query) {
      state.conceptSearch = String(query || '');
      notify('search');
    },

    setAnalogyColumn: function (col) {
      state.analogyColumn = col;
      notify('analogyColumn');
    },

    updateSimulator: function (patch) {
      state.simulator = Object.assign({}, state.simulator, patch);
      notify('simulator');
    },

    getProgressStats: function () {
      const totalConcepts = (global.VoltioFacil && global.VoltioFacil.CONCEPTS) ? global.VoltioFacil.CONCEPTS.length : 10;
      const totalChallenges = 5;
      const learned = state.learnedConcepts.length;
      const solved = Object.keys(state.solvedChallenges).length;

      // Avance integral CONOCER (100%):
      // Confirmación EC0019 (10%) + Conceptos (25%) + Diagnóstica (10%) + Formativa/Retos (20%) + Final (25%) + Satisfacción (10%)
      const pConfirm = state.tutoring.accessConfirmedAt ? 10 : 0;
      const pConcepts = Math.round((learned / totalConcepts) * 25);
      const pDiag = state.evaluations.diagnostic.completed ? 10 : 0;
      const pForm = Math.round((solved / totalChallenges) * 20);
      const pFinal = state.evaluations.finalExam.attemptsUsed > 0
        ? Math.round((state.evaluations.finalExam.bestPercent / 100) * 25)
        : 0;
      const pSat = state.evaluations.satisfaction.completed ? 10 : 0;
      const percent = Math.min(100, pConfirm + pConcepts + pDiag + pForm + pFinal + pSat);

      // Calificación ponderada de acreditación (0 - 100)
      const gradeConcepts = (learned / totalConcepts) * 20;
      const gradeFormative = (solved / totalChallenges) * 30;
      const gradeFinal = (state.evaluations.finalExam.bestPercent / 100) * 40;
      const gradeParticipation = ((state.tutoring.accessConfirmedAt ? 5 : 0) + (state.evaluations.satisfaction.completed ? 5 : 0));
      const finalGrade = Math.round(gradeConcepts + gradeFormative + gradeFinal + gradeParticipation);

      return {
        learned: learned,
        totalConcepts: totalConcepts,
        solved: solved,
        totalChallenges: totalChallenges,
        diagDone: state.evaluations.diagnostic.completed,
        finalPassed: state.evaluations.finalExam.passed,
        finalPercent: state.evaluations.finalExam.bestPercent,
        satDone: state.evaluations.satisfaction.completed,
        accessConfirmed: Boolean(state.tutoring.accessConfirmedAt),
        totalDone: learned + solved,
        totalAll: totalConcepts + totalChallenges,
        percent: percent,
        finalGrade: finalGrade,
        accredited: finalGrade >= 80 && state.evaluations.finalExam.passed
      };
    },

    exportExpedienteJson: function () {
      return JSON.stringify({
        plataforma: 'VoltioFácil — Electricidad Básica Interactiva',
        estandaresConocer: ['EC0050 (NUGCH003.01)', 'EC0019 (NURUR005.01)', 'EC0301', 'EC0336'],
        fechaExportacion: nowIso(),
        participante: state.profile,
        progresoYDictamen: StateAPI.getProgressStats(),
        tutoriaEC0019_EC0336: state.tutoring,
        evaluacionesEC0050: state.evaluations,
        metadatosDocenteEC0301: state.docenteMeta
      }, null, 2);
    }
  };

  global.VoltioFacil = global.VoltioFacil || {};
  global.VoltioFacil.State = StateAPI;
})(window);
