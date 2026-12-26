/* ==========================================================================
   Terminal Core >_ · LinuxFácil Lab (Edición CONOCER)
   Orquestador Principal (App Shell, Navegación, Perfil EC0019 y Modales)
   ========================================================================== */

(function () {
  'use strict';

  const VIEW_IDS = ['guia', 'aprende', 'terminal', 'evaluaciones', 'comunidad', 'docente'];

  function showToast(message, tone) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const colors = {
      emerald: 'border-emerald-500/60 bg-slate-900/95 text-emerald-300',
      cyan: 'border-sky-500/60 bg-slate-900/95 text-sky-300',
      amber: 'border-amber-500/60 bg-slate-900/95 text-amber-300'
    };

    const toast = document.createElement('div');
    toast.className = 'px-4 py-3 rounded-xl border shadow-xl text-sm font-medium flex items-center gap-2 transition-all ' + (colors[tone] || colors.emerald);
    toast.innerHTML = '<span>' + message + '</span>';
    container.appendChild(toast);

    setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      setTimeout(function () {
        toast.remove();
      }, 250);
    }, 3200);
  }

  function switchView(viewId) {
    if (VIEW_IDS.indexOf(viewId) === -1) viewId = 'guia';

    VIEW_IDS.forEach(function (id) {
      const section = document.getElementById('view-' + id);
      if (section) {
        section.classList.toggle('hidden', id !== viewId);
      }
    });

    document.querySelectorAll('.nav-tab').forEach(function (tab) {
      const isCurrent = tab.getAttribute('data-view') === viewId;
      tab.classList.toggle('is-active', isCurrent);
      tab.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
    });

    window.LinuxLab.State.setActiveView(viewId);
    if (viewId === 'evaluaciones' && window.LinuxLab.Evaluations) {
      window.LinuxLab.Evaluations.render();
    }
    if (viewId === 'comunidad' && window.LinuxLab.Community) {
      window.LinuxLab.Community.render();
    }
    if (viewId === 'docente' && window.LinuxLab.ConocerDocs) {
      window.LinuxLab.ConocerDocs.render();
    }
    if (window.LinuxLab.Hints) {
      window.LinuxLab.Hints.hideAll();
      window.LinuxLab.Hints.audit();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    if (window.LinuxLab.Hints) window.LinuxLab.Hints.audit();
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
  }

  function renderState(state, progress) {
    // 1. Nombre del participante en barra superior y tarjeta de bienvenida
    const headerName = document.getElementById('header-student-name');
    if (headerName) {
      headerName.textContent = state.profile.name || 'Invitado';
    }

    const welcomeName = document.getElementById('welcome-student-name');
    if (welcomeName) {
      welcomeName.textContent = state.profile.name || 'Participante';
    }

    // 2. Barra y pastilla de progreso global
    const pctText = document.getElementById('global-progress-text');
    const barFill = document.getElementById('global-progress-bar');
    if (pctText) pctText.textContent = progress.total + '%';
    if (barFill) barFill.style.width = progress.total + '%';

    // 3. Desglose en modal de progreso
    const bdAccess = document.getElementById('bd-access');
    const bdConcepts = document.getElementById('bd-concepts');
    const bdMissions = document.getElementById('bd-missions');
    const bdEvals = document.getElementById('bd-evals');

    if (bdAccess) {
      bdAccess.textContent = progress.breakdown.accessConfirmed ? 'Confirmado (10%)' : 'Pendiente (0/10%)';
      bdAccess.className = progress.breakdown.accessConfirmed ? 'text-emerald-400 font-semibold' : 'text-amber-400 font-semibold';
    }
    if (bdConcepts) {
      bdConcepts.textContent = progress.breakdown.conceptsCompleted + ' / ' + progress.breakdown.conceptsTotal;
    }
    if (bdMissions) {
      bdMissions.textContent = progress.breakdown.missionsCompleted + ' / ' + progress.breakdown.missionsTotal;
    }
    if (bdEvals) {
      const evalCount =
        (progress.breakdown.diagnosticDone ? 1 : 0) +
        (progress.breakdown.formativeDone ? 1 : 0) +
        (progress.breakdown.summativeDone ? 1 : 0) +
        (progress.breakdown.satisfactionDone ? 1 : 0);
      bdEvals.textContent = evalCount + ' / 4 completadas';
    }

    // 4. Confirmación de Acceso y Recepción de Guía (EC0019)
    const btnConfirm = document.getElementById('btn-confirm-access');
    const confirmStatus = document.getElementById('confirm-access-status');
    const accessDot = document.getElementById('header-access-dot');

    if (state.profile.accessConfirmed) {
      if (btnConfirm) {
        btnConfirm.innerHTML = '<span>✅</span> <span>Acceso y Guía Confirmados</span>';
        btnConfirm.classList.remove('bg-emerald-500', 'hover:bg-emerald-400', 'text-slate-950');
        btnConfirm.classList.add('bg-emerald-500/20', 'text-emerald-300', 'border', 'border-emerald-400/50');
      }
      if (confirmStatus) {
        confirmStatus.textContent = 'Registro EC0019 guardado el ' + (state.profile.accessConfirmedAt || 'hoy') + ' para ' + state.profile.name + '.';
        confirmStatus.className = 'text-xs text-emerald-400 mt-2';
      }
      if (accessDot) {
        accessDot.className = 'w-2 h-2 rounded-full bg-emerald-400';
      }
    } else {
      if (btnConfirm) {
        btnConfirm.innerHTML = '<span>✅</span> <span>Confirmar Acceso y Recepción de Guía</span>';
        btnConfirm.classList.add('bg-emerald-500', 'hover:bg-emerald-400', 'text-slate-950');
        btnConfirm.classList.remove('bg-emerald-500/20', 'text-emerald-300', 'border', 'border-emerald-400/50');
      }
      if (confirmStatus) {
        confirmStatus.textContent = 'Paso obligatorio EC0019: confirma que leíste los objetivos, calendario y guía de navegación.';
        confirmStatus.className = 'text-xs text-amber-300 mt-2';
      }
      if (accessDot) {
        accessDot.className = 'w-2 h-2 rounded-full bg-amber-400';
      }
    }

    // 5. Sincronizar checkboxes de hábitos de estudio independiente
    Object.keys(state.studyHabits).forEach(function (habitKey) {
      const cb = document.getElementById(habitKey);
      if (cb) cb.checked = Boolean(state.studyHabits[habitKey]);
    });

    // 6. Rellenar inputs del modal de perfil
    const inputName = document.getElementById('input-profile-name');
    const inputGroup = document.getElementById('input-profile-group');
    const inputEmail = document.getElementById('input-profile-email');
    const inputDistro = document.getElementById('input-profile-distro');
    if (inputName && document.activeElement !== inputName) inputName.value = state.profile.name || '';
    if (inputGroup && document.activeElement !== inputGroup) inputGroup.value = state.profile.group || '';
    if (inputEmail && document.activeElement !== inputEmail) inputEmail.value = state.profile.email || '';
    if (inputDistro && document.activeElement !== inputDistro) inputDistro.value = state.profile.distroPref || 'Ubuntu / Kali Linux (Familia Debian)';
  }

  function bindEvents() {
    // Logo regresa a Bienvenida / Guía
    const brandLogo = document.getElementById('brand-logo');
    if (brandLogo) {
      brandLogo.addEventListener('click', function () {
        switchView('guia');
      });
    }

    // Navegación principal por pestañas
    document.querySelectorAll('.nav-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        const target = tab.getAttribute('data-view');
        switchView(target);
      });
    });

    // Botones de salto directo (Mapa de navegación, CTA diagnóstica, etc.)
    document.querySelectorAll('[data-goto-view]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const target = btn.getAttribute('data-goto-view');
        switchView(target);
      });
    });

    // Confirmar acceso EC0019
    const btnConfirm = document.getElementById('btn-confirm-access');
    if (btnConfirm) {
      btnConfirm.addEventListener('click', function () {
        const state = window.LinuxLab.State.get();
        if (!state.profile.name || state.profile.name === 'Participante Invitado') {
          openModal('modal-profile');
          showToast('✍️ Registra tu nombre para firmar tu confirmación de acceso EC0019.', 'cyan');
          return;
        }
        window.LinuxLab.State.confirmAccess();
        showToast('✅ Acceso y recepción de guía confirmados (evidencia EC0019 guardada).', 'emerald');
      });
    }

    // Desplegable de Calendario y de Estudio Independiente
    const btnToggleCal = document.getElementById('btn-toggle-calendar');
    const calPanel = document.getElementById('calendar-panel');
    if (btnToggleCal && calPanel) {
      btnToggleCal.addEventListener('click', function () {
        const isHidden = calPanel.classList.toggle('hidden');
        btnToggleCal.setAttribute('aria-expanded', String(!isHidden));
        btnToggleCal.querySelector('.toggle-chevron').textContent = isHidden ? '▼' : '▲';
      });
    }

    const btnStudyTips = document.getElementById('btn-study-tips');
    const studyPanel = document.getElementById('study-tips-panel');
    if (btnStudyTips && studyPanel) {
      btnStudyTips.addEventListener('click', function () {
        const isHidden = studyPanel.classList.toggle('hidden');
        btnStudyTips.setAttribute('aria-expanded', String(!isHidden));
        btnStudyTips.querySelector('.toggle-chevron').textContent = isHidden ? '▼' : '▲';
      });
    }

    // Checkboxes de Estudio Independiente
    document.querySelectorAll('.study-habit-check').forEach(function (cb) {
      cb.addEventListener('change', function () {
        window.LinuxLab.State.toggleStudyHabit(cb.id, cb.checked);
        if (cb.checked) {
          showToast('🌱 Hábito de estudio autónomo registrado (Perseverancia y Responsabilidad).', 'emerald');
        }
      });
    });

    // Abrir modales desde barra superior
    const studentBadge = document.getElementById('student-badge');
    if (studentBadge) {
      studentBadge.addEventListener('click', function () {
        openModal('modal-profile');
      });
    }

    const progressPill = document.getElementById('global-progress-pill');
    if (progressPill) {
      progressPill.addEventListener('click', function () {
        openModal('modal-progress');
      });
    }

    const btnQuickHelp = document.getElementById('btn-quick-help');
    if (btnQuickHelp) {
      btnQuickHelp.addEventListener('click', function () {
        openModal('modal-help');
      });
    }

    // Cerrar modales
    document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        closeModal(btn.getAttribute('data-close-modal'));
      });
    });

    // Cerrar modal al hacer clic en el fondo oscuro
    document.querySelectorAll('.app-modal-backdrop').forEach(function (backdrop) {
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) {
          closeModal(backdrop.id);
        }
      });
    });

    // Guardar perfil del participante
    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
      profileForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = (document.getElementById('input-profile-name').value || '').trim() || 'Participante Invitado';
        const group = (document.getElementById('input-profile-group').value || '').trim() || 'Preparatoria Técnica · Informática';
        const email = (document.getElementById('input-profile-email').value || '').trim();
        const distroPref = document.getElementById('input-profile-distro').value;

        window.LinuxLab.State.updateProfile({
          name: name,
          group: group,
          email: email,
          distroPref: distroPref
        });
        window.LinuxLab.State.confirmAccess();
        closeModal('modal-profile');
        showToast('👤 Perfil guardado y acceso EC0019 confirmado para ' + name + '.', 'emerald');
      });
    }

    // Exportar JSON desde progreso / guía
    document.querySelectorAll('.btn-export-state-json').forEach(function (btn) {
      btn.addEventListener('click', function () {
        window.LinuxLab.State.exportJSON();
        showToast('💾 Expediente de evidencias exportado en formato JSON.', 'cyan');
      });
    });

    // Reiniciar progreso local
    const btnReset = document.getElementById('btn-reset-progress');
    if (btnReset) {
      btnReset.addEventListener('click', function () {
        const ok = window.confirm('¿Seguro que deseas reiniciar todo tu progreso local en este navegador? Esta acción borrará tus avances y evaluaciones guardadas.');
        if (ok) {
          window.LinuxLab.State.resetAll();
          if (window.LinuxLab.Concepts) window.LinuxLab.Concepts.render();
          if (window.LinuxLab.Terminal) window.LinuxLab.Terminal.init();
          if (window.LinuxLab.Evaluations) window.LinuxLab.Evaluations.render();
          if (window.LinuxLab.Community) window.LinuxLab.Community.render();
          if (window.LinuxLab.ConocerDocs) window.LinuxLab.ConocerDocs.render();
          switchView('guia');
          showToast('🔄 Progreso reiniciado correctamente.', 'amber');
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    bindEvents();
    window.LinuxLab.State.subscribe(renderState);

    if (window.LinuxLab.Concepts) window.LinuxLab.Concepts.init();
    if (window.LinuxLab.Terminal) window.LinuxLab.Terminal.init();
    if (window.LinuxLab.Evaluations) window.LinuxLab.Evaluations.init();
    if (window.LinuxLab.Community) window.LinuxLab.Community.init();
    if (window.LinuxLab.ConocerDocs) window.LinuxLab.ConocerDocs.init();

    const initial = window.LinuxLab.State.get();
    renderState(initial, window.LinuxLab.State.getProgress());
    switchView(initial.ui.activeView || 'guia');

    if (window.LinuxLab.Hints) {
      window.LinuxLab.Hints.init();
    }
  });

  window.LinuxLab = window.LinuxLab || {};
  window.LinuxLab.App = {
    switchView: switchView,
    showToast: showToast,
    openModal: openModal,
    closeModal: closeModal
  };
})();
