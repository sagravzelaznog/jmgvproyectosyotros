/* ==========================================================================
   VoltioFácil — Estado Global Reactivo con Persistencia Local
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'voltiofacil_state_v1';

  const defaultState = {
    activeTab: 'conceptos',        // 'conceptos' | 'comparador' | 'simulador' | 'retos'
    perspectiveMode: 'electric',   // 'electric' | 'daily'
    xrayMode: false,               // Modo Rayos X / Hints táctil
    learnedConcepts: [],           // Array de IDs de conceptos marcados como entendidos
    solvedChallenges: {},          // { challengeId: true }
    conceptCategory: 'all',        // 'all' | 'fundamentos' | 'circuitos' | 'seguridad'
    conceptSearch: '',
    cardModes: {},                 // Override individual por tarjeta { conceptId: 'electric' | 'daily' }
    analogyColumn: 'both',         // 'hydraulic' | 'mixed' | 'both'
    simulator: {
      voltage: 9,                  // 0 - 24 V
      resistance: 18,              // 1 - 100 Ω
      switchOn: true,
      fuseBlown: false,            // true cuando el fusible abre el circuito tras 1 s de sobrecarga
      viewMode: 'electric',        // 'electric' | 'hydraulic'
      presetNote: 'Circuito seguro inicial (batería cuadrada de 9 V y foco estándar).'
    }
  };

  function loadPersisted() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return {
        learnedConcepts: Array.isArray(parsed.learnedConcepts) ? parsed.learnedConcepts : [],
        solvedChallenges: parsed.solvedChallenges && typeof parsed.solvedChallenges === 'object' ? parsed.solvedChallenges : {},
        perspectiveMode: parsed.perspectiveMode === 'daily' ? 'daily' : 'electric'
      };
    } catch (_err) {
      return {};
    }
  }

  let state = Object.assign({}, defaultState, loadPersisted(), {
    simulator: Object.assign({}, defaultState.simulator)
  });

  const listeners = new Set();

  function persist() {
    try {
      global.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          learnedConcepts: state.learnedConcepts,
          solvedChallenges: state.solvedChallenges,
          perspectiveMode: state.perspectiveMode
        })
      );
    } catch (_err) {
      // Modo privado o sin almacenamiento disponible; continuar sin error
    }
  }

  function syncParentProgress() {
    try {
      if (global.parent && global.parent !== global) {
        const stats = StateAPI.getProgressStats();
        global.parent.postMessage(
          { type: 'SAVE_PROGRESS', score: stats.totalDone, total: stats.totalAll },
          global.location.origin || '*'
        );
      }
    } catch (_err) {
      // Ignorar si corre fuera de iframe o en file://
    }
  }

  function notify(changeType) {
    if (changeType === 'progress') {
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

  const StateAPI = {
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
      if (!['conceptos', 'comparador', 'simulador', 'retos'].includes(tab)) return;
      state.activeTab = tab;
      notify('tab');
    },

    togglePerspective: function (forceMode) {
      const next = forceMode || (state.perspectiveMode === 'electric' ? 'daily' : 'electric');
      state.perspectiveMode = next;
      state.cardModes = {}; // Sincroniza todas las tarjetas con la perspectiva global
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
      persist();
      notify('progress');
    },

    resetChallengesProgress: function () {
      state.solvedChallenges = {};
      persist();
      notify('progress');
    },

    resetAllProgress: function () {
      state.learnedConcepts = [];
      state.solvedChallenges = {};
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
      return {
        learned: learned,
        totalConcepts: totalConcepts,
        solved: solved,
        totalChallenges: totalChallenges,
        totalDone: learned + solved,
        totalAll: totalConcepts + totalChallenges
      };
    }
  };

  global.VoltioFacil = global.VoltioFacil || {};
  global.VoltioFacil.State = StateAPI;
})(window);
