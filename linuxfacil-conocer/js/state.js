/* ==========================================================================
   Terminal Core >_ · LinuxFácil Lab (Edición CONOCER)
   Gestor de Estado Local (localStorage) — EC0050 / EC0019 / EC0301 / EC0336
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'terminal_core_linux_conocer_v1';

  const DEFAULT_STATE = {
    version: '1.0.0',
    profile: {
      name: 'Participante Invitado',
      group: 'Preparatoria Técnica · Informática',
      email: '',
      distroPref: 'Ubuntu / Kali Linux (Familia Debian)',
      accessConfirmed: false,
      accessConfirmedAt: null
    },
    ui: {
      activeView: 'guia',
      dualMode: 'linux', // 'linux' | 'daily'
      hintXrayMode: false
    },
    studyHabits: {
      habit_schedule: false,
      habit_practice: false,
      habit_notes: false,
      habit_docs: false
    },
    learning: {
      completedConcepts: [], // IDs de los 10 conceptos (Estado 2)
      exploredDirs: []       // Directorios FHS explorados (Estado 2)
    },
    terminal: {
      completedMissions: [], // IDs de retos prácticos (Estado 2)
      commandCount: 0
    },
    evaluations: {
      diagnostic: { completed: false, score: null, attempts: 0, date: null, answers: {} },
      formative: { completed: false, score: null, attempts: 0, date: null, passedMissions: [] },
      summative: { completed: false, score: null, attempts: 0, bestScore: null, date: null },
      satisfaction: { completed: false, ratings: {}, comment: '', date: null }
    },
    community: {
      forumPosts: []
    },
    tutorNotes: {
      tutorName: 'Mtro. / Tutor CONOCER (JMGVPTEL)',
      institution: 'Especialidad de Informática, Programación y Tecnología',
      observations: ''
    }
  };

  function deepMerge(target, source) {
    const output = Object.assign({}, target);
    if (!source || typeof source !== 'object') return output;
    Object.keys(source).forEach(function (key) {
      if (
        source[key] &&
        typeof source[key] === 'object' &&
        !Array.isArray(source[key]) &&
        target[key] &&
        typeof target[key] === 'object' &&
        !Array.isArray(target[key])
      ) {
        output[key] = deepMerge(target[key], source[key]);
      } else {
        output[key] = source[key];
      }
    });
    return output;
  }

  let currentState = loadState();
  const listeners = [];

  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return deepMerge({}, DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return deepMerge(DEFAULT_STATE, parsed);
    } catch (err) {
      console.warn('[State] No se pudo leer localStorage, usando estado base:', err);
      return deepMerge({}, DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(currentState));
    } catch (err) {
      console.warn('[State] Error guardando en localStorage:', err);
    }
    notify();
  }

  function notify() {
    const progress = calculateProgress();
    listeners.forEach(function (fn) {
      try {
        fn(currentState, progress);
      } catch (e) {
        console.error('[State] Error en suscriptor:', e);
      }
    });
  }

  function calculateProgress() {
    // Ponderación integral alineada a EC0050 + EC0019 + EC0301:
    // 1) Bienvenida y Confirmación EC0019 (10%)
    // 2) Conceptos Linux comprendidos (10 conceptos -> 30%)
    // 3) Retos de Terminal / Evaluación Formativa (6 retos -> 25%)
    // 4) Evaluaciones (Diagnóstica 10%, Sumativa 20%, Satisfacción 5% -> 35%)
    const confirmPct = currentState.profile.accessConfirmed ? 10 : 0;

    const conceptsCount = Math.min(currentState.learning.completedConcepts.length, 10);
    const conceptsPct = (conceptsCount / 10) * 30;

    const missionsCount = Math.min(currentState.terminal.completedMissions.length, 6);
    const missionsPct = (missionsCount / 6) * 25;

    const diagPct = currentState.evaluations.diagnostic.completed ? 10 : 0;
    const sumPct = currentState.evaluations.summative.completed ? 20 : 0;
    const satPct = currentState.evaluations.satisfaction.completed ? 5 : 0;

    const total = Math.round(confirmPct + conceptsPct + missionsPct + diagPct + sumPct + satPct);

    return {
      total: Math.min(100, total),
      breakdown: {
        accessConfirmed: currentState.profile.accessConfirmed,
        conceptsCompleted: conceptsCount,
        conceptsTotal: 10,
        missionsCompleted: missionsCount,
        missionsTotal: 6,
        diagnosticDone: currentState.evaluations.diagnostic.completed,
        formativeDone: currentState.evaluations.formative.completed,
        summativeDone: currentState.evaluations.summative.completed,
        satisfactionDone: currentState.evaluations.satisfaction.completed
      }
    };
  }

  window.LinuxLab = window.LinuxLab || {};
  window.LinuxLab.State = {
    get: function () {
      return currentState;
    },
    getProgress: calculateProgress,
    subscribe: function (fn) {
      if (typeof fn === 'function') listeners.push(fn);
    },
    updateProfile: function (patch) {
      currentState.profile = Object.assign({}, currentState.profile, patch);
      saveState();
    },
    confirmAccess: function () {
      currentState.profile.accessConfirmed = true;
      currentState.profile.accessConfirmedAt = new Date().toLocaleString('es-MX', {
        dateStyle: 'medium',
        timeStyle: 'short'
      });
      saveState();
    },
    setActiveView: function (viewId) {
      currentState.ui.activeView = viewId;
      saveState();
    },
    setXrayMode: function (enabled) {
      currentState.ui.hintXrayMode = Boolean(enabled);
      saveState();
    },
    toggleStudyHabit: function (habitKey, checked) {
      currentState.studyHabits[habitKey] = Boolean(checked);
      saveState();
    },
    mutate: function (mutatorFn) {
      mutatorFn(currentState);
      saveState();
    },
    exportJSON: function () {
      const payload = {
        exportedAt: new Date().toISOString(),
        app: 'Terminal Core >_ · LinuxFácil Lab (Edición CONOCER)',
        standards: ['EC0050', 'EC0301', 'EC0019', 'EC0336'],
        progress: calculateProgress(),
        state: currentState
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const safeName = (currentState.profile.name || 'participante').replace(/[^a-zA-Z0-9_-]/g, '_');
      a.href = url;
      a.download = 'evidencia_linux_conocer_' + safeName + '.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    },
    resetAll: function () {
      currentState = deepMerge({}, DEFAULT_STATE);
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch (err) {
        console.warn('[State] Error limpiando localStorage:', err);
      }
      notify();
    }
  };
})();
