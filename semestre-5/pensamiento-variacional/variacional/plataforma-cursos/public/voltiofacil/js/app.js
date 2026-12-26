/* ==========================================================================
   VoltioFácil — Orquestador Principal del App Shell (Edición CONOCER)
   ========================================================================== */
(function (global) {
  'use strict';

  const App = {
    init: function () {
      const State = global.VoltioFacil.State;
      const Hints = global.VoltioFacil.Hints;

      Hints.init();
      this.bindGlobalControls();
      this.mountModules();

      State.subscribe(this.onStateChange.bind(this));
      this.syncUI(State.get());

      Hints.auditCoverage();
    },

    bindGlobalControls: function () {
      const State = global.VoltioFacil.State;
      const Hints = global.VoltioFacil.Hints;

      // Navegación entre vistas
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

      if (xrayBtn) xrayBtn.addEventListener('click', function () { State.toggleXrayMode(); });
      if (heroXrayBtn) heroXrayBtn.addEventListener('click', function () { State.toggleXrayMode(); });
      if (bannerCloseBtn) bannerCloseBtn.addEventListener('click', function () { State.setXrayMode(false); });

      // Modal Perfil del Participante (EC0019)
      const profBtn = document.getElementById('student-profile-btn');
      const profModal = document.getElementById('student-profile-modal');
      const profClose = document.getElementById('profile-modal-close');
      const profForm = document.getElementById('student-profile-form');

      const openProfile = function () {
        if (!profModal) return;
        const p = State.get().profile;
        const nEl = document.getElementById('prof-name');
        const eEl = document.getElementById('prof-email');
        const gEl = document.getElementById('prof-group');
        const lEl = document.getElementById('prof-level');
        const xEl = document.getElementById('prof-expectations');
        if (nEl) nEl.value = p.name === 'Participante' ? '' : (p.name || '');
        if (eEl) eEl.value = p.email || '';
        if (gEl) gEl.value = p.group || '';
        if (lEl) lEl.value = p.experienceLevel || 'Principiante desde cero';
        if (xEl) xEl.value = p.expectations || '';
        profModal.classList.remove('hidden');
        Hints.auditCoverage();
      };

      const closeProfile = function () {
        if (profModal) profModal.classList.add('hidden');
      };

      if (profBtn) profBtn.addEventListener('click', openProfile);
      if (profClose) profClose.addEventListener('click', closeProfile);
      if (profModal) {
        profModal.addEventListener('click', function (e) {
          if (e.target === profModal) closeProfile();
        });
      }
      if (profForm) {
        profForm.addEventListener('submit', function (e) {
          e.preventDefault();
          const nEl = document.getElementById('prof-name');
          const eEl = document.getElementById('prof-email');
          const gEl = document.getElementById('prof-group');
          const lEl = document.getElementById('prof-level');
          const xEl = document.getElementById('prof-expectations');
          State.updateProfile({
            name: (nEl && nEl.value.trim()) ? nEl.value.trim() : 'Participante',
            email: eEl ? eEl.value.trim() : '',
            group: gEl ? gEl.value.trim() : 'Electricidad Básica',
            experienceLevel: lEl ? lEl.value : 'Principiante desde cero',
            expectations: xEl ? xEl.value.trim() : ''
          });
          closeProfile();
        });
      }

      // Modal de Progreso Integral CONOCER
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
      const modalExportBtn = document.getElementById('progress-export-btn');

      if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
      if (modalOkBtn) modalOkBtn.addEventListener('click', closeModal);
      if (modalResetBtn) {
        modalResetBtn.addEventListener('click', function () {
          State.resetAllProgress();
        });
      }
      if (modalExportBtn) {
        modalExportBtn.addEventListener('click', function () {
          const json = State.exportExpedienteJson();
          const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'expediente-voltiofacil-conocer.json';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        });
      }
      if (progressModal) {
        progressModal.addEventListener('click', function (e) {
          if (e.target === progressModal) closeModal();
        });
      }

      // Auditoría QA manual en el footer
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

    mountModules: function () {
      const VF = global.VoltioFacil;
      if (VF.GuiaView) VF.GuiaView.init();
      if (VF.ConceptsView) VF.ConceptsView.init();
      if (VF.Simulator) VF.Simulator.init();
      if (VF.ChallengesView) VF.ChallengesView.init();
      if (VF.EvaluationsView) VF.EvaluationsView.init();
      if (VF.TutoringView) VF.TutoringView.init();
      if (VF.DocenteView) VF.DocenteView.init();
    },

    onStateChange: function (state, changeType) {
      this.syncUI(state);
      if (['tab', 'xray', 'perspective', 'evaluations', 'tutoring'].includes(changeType)) {
        global.VoltioFacil.Hints.auditCoverage();
      }
    },

    syncUI: function (state) {
      // 1. Vistas activas
      const views = ['guia', 'conceptos', 'comparador', 'simulador', 'evaluaciones', 'tutoria', 'docente'];
      views.forEach(function (v) {
        const panel = document.getElementById('view-' + v);
        if (panel) {
          panel.classList.toggle('hidden', state.activeTab !== v);
        }
      });

      // 2. Estado activo de pestañas
      document.querySelectorAll('.nav-tab-btn').forEach(function (btn) {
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

      // 5. Perfil y punto de confirmación EC0019
      const nameEl = document.getElementById('header-student-name');
      const dotEl = document.getElementById('header-access-dot');
      if (nameEl) nameEl.textContent = state.profile.name || 'Participante';
      if (dotEl) {
        dotEl.className = 'w-2 h-2 rounded-full shrink-0 ' + (state.tutoring.accessConfirmedAt ? 'bg-emerald-400' : 'bg-amber-400');
      }

      // 6. Progreso Integral CONOCER
      const stats = global.VoltioFacil.State.getProgressStats();
      const counter = document.getElementById('progress-counter');
      const globalBar = document.getElementById('global-progress-bar');
      if (counter) counter.textContent = stats.percent + '%';
      if (globalBar) globalBar.style.width = stats.percent + '%';

      const conceptsStat = document.getElementById('modal-concepts-stat');
      const conceptsBar = document.getElementById('modal-concepts-bar');
      const challengesStat = document.getElementById('modal-challenges-stat');
      const challengesBar = document.getElementById('modal-challenges-bar');
      const ec0019Stat = document.getElementById('modal-ec0019-stat');
      const finalStat = document.getElementById('modal-final-stat');
      const satStat = document.getElementById('modal-sat-stat');
      const gradeStat = document.getElementById('modal-grade-stat');

      if (conceptsStat) conceptsStat.textContent = stats.learned + ' / ' + stats.totalConcepts;
      if (conceptsBar) conceptsBar.style.width = Math.round((stats.learned / stats.totalConcepts) * 100) + '%';
      if (challengesStat) challengesStat.textContent = stats.solved + ' / ' + stats.totalChallenges;
      if (challengesBar) challengesBar.style.width = Math.round((stats.solved / stats.totalChallenges) * 100) + '%';
      if (ec0019Stat) ec0019Stat.textContent = (stats.accessConfirmed ? '✓ Guía' : '○ Guía') + ' · ' + (stats.diagDone ? '✓ Diag' : '○ Diag');
      if (finalStat) finalStat.textContent = stats.finalPercent + '%' + (stats.finalPassed ? ' (Aprobada)' : '');
      if (satStat) satStat.textContent = stats.satDone ? '✓ Completada' : 'Pendiente';
      if (gradeStat) gradeStat.textContent = stats.finalGrade + ' / 100';
    }
  };

  global.VoltioFacil = global.VoltioFacil || {};
  global.VoltioFacil.App = App;

  document.addEventListener('DOMContentLoaded', function () {
    App.init();
  });
})(window);
