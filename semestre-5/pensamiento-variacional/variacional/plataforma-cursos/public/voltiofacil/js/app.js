/* ==========================================================================
   VoltioFácil — Orquestador Principal del App Shell
   ========================================================================== */
(function (global) {
  'use strict';

  const App = {
    init: function () {
      const State = global.VoltioFacil.State;
      const Hints = global.VoltioFacil.Hints;

      Hints.init();
      this.bindGlobalControls();
      this.mountAvailableModules();

      State.subscribe(this.onStateChange.bind(this));
      this.syncUI(State.get());

      // Auditoría QA inicial de cobertura 100% de hints
      Hints.auditCoverage();
    },

    bindGlobalControls: function () {
      const State = global.VoltioFacil.State;
      const Hints = global.VoltioFacil.Hints;

      // Navegación (logo, tabs escritorio, tabs móvil y CTA del hero)
      document.addEventListener('click', function (e) {
        const navBtn = e.target.closest('[data-nav-target]');
        if (!navBtn) return;
        const targetTab = navBtn.getAttribute('data-nav-target');
        if (targetTab) {
          State.setTab(targetTab);
          global.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });

      // Selector Global: Modo Eléctrico ↔ Modo Vida Diaria
      const modeBtn = document.getElementById('global-mode-toggle');
      if (modeBtn) {
        modeBtn.addEventListener('click', function () {
          State.togglePerspective();
        });
      }

      // Botones Modo Rayos X / Hints
      const xrayBtn = document.getElementById('xray-hints-toggle');
      const heroXrayBtn = document.getElementById('hero-try-xray');
      const bannerCloseBtn = document.getElementById('xray-banner-close');

      if (xrayBtn) {
        xrayBtn.addEventListener('click', function () {
          State.toggleXrayMode();
        });
      }
      if (heroXrayBtn) {
        heroXrayBtn.addEventListener('click', function () {
          State.toggleXrayMode();
        });
      }
      if (bannerCloseBtn) {
        bannerCloseBtn.addEventListener('click', function () {
          State.setXrayMode(false);
        });
      }

      // Modal de Progreso
      const progressPill = document.getElementById('progress-pill');
      const progressModal = document.getElementById('progress-modal');
      const closeModal = function () {
        if (progressModal) progressModal.classList.add('hidden');
      };

      if (progressPill && progressModal) {
        progressPill.addEventListener('click', function () {
          progressModal.classList.remove('hidden');
          Hints.auditCoverage();
        });
      }

      const modalCloseBtn = document.getElementById('progress-modal-close');
      const modalOkBtn = document.getElementById('progress-ok-btn');
      const modalResetBtn = document.getElementById('progress-reset-btn');

      if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
      if (modalOkBtn) modalOkBtn.addEventListener('click', closeModal);
      if (modalResetBtn) {
        modalResetBtn.addEventListener('click', function () {
          State.resetAllProgress();
        });
      }
      if (progressModal) {
        progressModal.addEventListener('click', function (e) {
          if (e.target === progressModal) closeModal();
        });
      }

      // Botón QA Audit manual en el footer
      const qaBadge = document.getElementById('qa-audit-badge');
      if (qaBadge) {
        qaBadge.addEventListener('click', function () {
          const report = Hints.auditCoverage();
          qaBadge.classList.add('ring-2', 'ring-emerald-400');
          setTimeout(function () {
            qaBadge.classList.remove('ring-2', 'ring-emerald-400');
          }, 500);
          if (report.missing.length === 0) {
            const textEl = document.getElementById('qa-audit-text');
            if (textEl) textEl.textContent = 'QA Hints: ' + report.covered + '/' + report.total + ' (100% OK)';
          }
        });
      }
    },

    mountAvailableModules: function () {
      const VF = global.VoltioFacil;

      // Si los módulos de Estado 2 y Estado 3 ya existen, se inicializan; si no, se muestra el banco de pruebas del Estado 1
      if (VF.ConceptsView && typeof VF.ConceptsView.init === 'function') {
        VF.ConceptsView.init();
      } else {
        this.renderStage1Status('view-conceptos', 'Conceptos', 'Diccionario de 10 conceptos eléctricos y analogías cargado en memoria y listo para renderizar tarjetas duales en el Estado 2.');
        this.renderStage1Status('view-comparador', 'Comparador Cotidiano', 'Equivalencias hidráulicas, de tráfico y del hogar listas para desplegarse en el Estado 2.');
      }

      if (VF.Simulator && typeof VF.Simulator.init === 'function') {
        VF.Simulator.init();
      } else {
        this.renderStage1Status('view-simulador', 'Laboratorio de Ley de Ohm', 'El motor de estado y los presets del simulador están listos para el laboratorio SVG animado en el Estado 3.');
      }

      if (VF.ChallengesView && typeof VF.ChallengesView.init === 'function') {
        VF.ChallengesView.init();
      } else {
        this.renderStage1Status('view-retos', 'Micro-Retos Prácticos', 'El rastreador de progreso y puntuación está conectado para los 5 micro-retos interactivos del Estado 3.');
      }
    },

    renderStage1Status: function (containerId, title, summary) {
      const el = document.getElementById(containerId);
      if (!el) return;

      const concepts = global.VoltioFacil.CONCEPTS || [];
      const chipsHtml = concepts.map(function (c) {
        return (
          '<span tabindex="0" ' +
            'data-hint-title="' + c.title + ' (' + c.symbol + ' · ' + c.unit + ')" ' +
            'data-hint-meaning="' + c.definition.replace(/"/g, '&quot;') + '" ' +
            'data-hint-action="Analogía rápida: ' + c.analogies.hydraulic.title.replace(/"/g, '&quot;') + '." ' +
            'class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-obsidian-950 border border-slate-700 hover:border-cyan-400/60 text-xs font-medium text-slate-200 cursor-help transition">' +
            '<span aria-hidden="true">' + c.iconEmoji + '</span>' +
            '<span>' + c.title + '</span>' +
            '<span class="font-mono text-amber-300">' + c.symbol + '</span>' +
          '</span>'
        );
      }).join('');

      el.innerHTML =
        '<div class="rounded-2xl bg-obsidian-900 border border-slate-800 p-6 space-y-5 vf-fade-in">' +
          '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">' +
            '<div>' +
              '<span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-400/15 border border-emerald-400/40 text-emerald-300 text-xs font-bold mb-2">Estado 1 Activo — App Shell + Motor Universal de Hints</span>' +
              '<h2 class="text-xl font-bold text-white">' + title + '</h2>' +
              '<p class="text-sm text-slate-300 mt-1">' + summary + '</p>' +
            '</div>' +
          '</div>' +
          '<div>' +
            '<p class="text-xs uppercase tracking-wider font-bold text-cyan-300 mb-3">Prueba en vivo el Motor Universal de Hints sobre los 10 conceptos cargados:</p>' +
            '<div class="flex flex-wrap gap-2">' + chipsHtml + '</div>' +
          '</div>' +
        '</div>';
    },

    onStateChange: function (state, changeType) {
      this.syncUI(state);
      if (changeType === 'tab' || changeType === 'xray' || changeType === 'perspective') {
        global.VoltioFacil.Hints.auditCoverage();
      }
    },

    syncUI: function (state) {
      // 1. Vistas activas
      const views = ['conceptos', 'comparador', 'simulador', 'retos'];
      views.forEach(function (v) {
        const panel = document.getElementById('view-' + v);
        if (panel) {
          panel.classList.toggle('hidden', state.activeTab !== v);
        }
      });

      // 2. Estado activo de pestañas desktop y móvil
      document.querySelectorAll('.nav-tab-btn, .mob-nav-btn').forEach(function (btn) {
        const target = btn.getAttribute('data-nav-target');
        const active = target === state.activeTab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-current', active ? 'page' : 'false');
      });

      // 3. Perspectiva global (Eléctrico ↔ Vida Diaria)
      const isDaily = state.perspectiveMode === 'daily';
      const modeBtn = document.getElementById('global-mode-toggle');
      const modeIcon = document.getElementById('global-mode-icon');
      const modeLabel = document.getElementById('global-mode-label');
      const modeShort = document.getElementById('global-mode-short');
      const heroBadge = document.getElementById('hero-perspective-badge');

      if (modeBtn) {
        modeBtn.classList.toggle('is-daily', isDaily);
        modeBtn.setAttribute('aria-pressed', String(isDaily));
      }
      if (modeIcon) modeIcon.textContent = isDaily ? '💧' : '⚡';
      if (modeLabel) modeLabel.textContent = isDaily ? 'Modo Vida Diaria' : 'Modo Eléctrico';
      if (modeShort) modeShort.textContent = isDaily ? 'Cotidiano' : 'Eléctrico';
      if (heroBadge) {
        heroBadge.textContent = isDaily ? '💧 Perspectiva Vida Diaria Activa' : '⚡ Perspectiva Eléctrica Activa';
      }

      // 4. Modo Rayos X / Hints
      document.body.classList.toggle('xray-hints-active', state.xrayMode);
      const xrayToggle = document.getElementById('xray-hints-toggle');
      const xrayBanner = document.getElementById('xray-banner');
      if (xrayToggle) {
        xrayToggle.classList.toggle('is-active', state.xrayMode);
        xrayToggle.setAttribute('aria-pressed', String(state.xrayMode));
      }
      if (xrayBanner) {
        xrayBanner.classList.toggle('hidden', !state.xrayMode);
      }
      if (!state.xrayMode && global.VoltioFacil.Hints) {
        global.VoltioFacil.Hints.closeSheet();
      }

      // 5. Progreso
      const stats = global.VoltioFacil.State.getProgressStats();
      const counter = document.getElementById('progress-counter');
      const conceptsStat = document.getElementById('modal-concepts-stat');
      const conceptsBar = document.getElementById('modal-concepts-bar');
      const challengesStat = document.getElementById('modal-challenges-stat');
      const challengesBar = document.getElementById('modal-challenges-bar');

      if (counter) counter.textContent = stats.totalDone + '/' + stats.totalAll;
      if (conceptsStat) conceptsStat.textContent = stats.learned + ' / ' + stats.totalConcepts;
      if (conceptsBar) conceptsBar.style.width = Math.round((stats.learned / stats.totalConcepts) * 100) + '%';
      if (challengesStat) challengesStat.textContent = stats.solved + ' / ' + stats.totalChallenges;
      if (challengesBar) challengesBar.style.width = Math.round((stats.solved / stats.totalChallenges) * 100) + '%';
    }
  };

  global.VoltioFacil = global.VoltioFacil || {};
  global.VoltioFacil.App = App;

  document.addEventListener('DOMContentLoaded', function () {
    App.init();
  });
})(window);
