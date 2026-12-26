/* ==========================================================================
   Terminal Core >_ · LinuxFácil Lab (Edición CONOCER)
   Motor Universal de Hints (Desktop Hover/Focus + Móvil Modo Rayos X)
   Garantiza 100% de elementos explicados con:
   data-hint-title | data-hint-meaning | data-hint-action
   ========================================================================== */

(function () {
  'use strict';

  const VIEWPORT_MARGIN = 12;

  let hintCard = null;
  let cardTitle = null;
  let cardMeaning = null;
  let cardAction = null;

  let touchDrawer = null;
  let drawerTitle = null;
  let drawerMeaning = null;
  let drawerAction = null;
  let drawerExecBtn = null;
  let drawerCloseBtn = null;

  let xrayBtn = null;
  let xrayBanner = null;
  let xrayActive = false;

  let activeTarget = null;
  let pendingExecutionEl = null;
  let bypassNextClickEl = null;

  function findHintHost(node) {
    if (!node || node.nodeType !== 1) return null;
    return node.closest('[data-hint-title]');
  }

  function readHintData(el) {
    return {
      title: el.getAttribute('data-hint-title') || 'Elemento interactivo',
      meaning: el.getAttribute('data-hint-meaning') || 'Componente de la interfaz de aprendizaje Linux.',
      action: el.getAttribute('data-hint-action') || 'Interactúa para activar su función.'
    };
  }

  /* ---------- 1. Tarjeta flotante inteligente (Escritorio Hover / Focus) ---------- */
  function positionCard(targetEl) {
    if (!hintCard || !targetEl) return;

    const rect = targetEl.getBoundingClientRect();
    // Asegurar medición real antes de posicionar
    hintCard.style.left = '0px';
    hintCard.style.top = '0px';
    const cardRect = hintCard.getBoundingClientRect();

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Preferir debajo del elemento; si no cabe, colocar arriba
    let top = rect.bottom + 10;
    if (top + cardRect.height + VIEWPORT_MARGIN > vh) {
      top = rect.top - cardRect.height - 10;
    }
    // Si tampoco cabe arriba (pantalla muy baja), ajustar dentro del viewport
    if (top < VIEWPORT_MARGIN) {
      top = Math.max(VIEWPORT_MARGIN, vh - cardRect.height - VIEWPORT_MARGIN);
    }

    // Centrar horizontalmente respecto al elemento y acotar a los bordes
    let left = rect.left + (rect.width / 2) - (cardRect.width / 2);
    if (left < VIEWPORT_MARGIN) {
      left = VIEWPORT_MARGIN;
    } else if (left + cardRect.width + VIEWPORT_MARGIN > vw) {
      left = vw - cardRect.width - VIEWPORT_MARGIN;
    }

    hintCard.style.left = Math.round(left) + 'px';
    hintCard.style.top = Math.round(top) + 'px';
  }

  function showDesktopHint(targetEl) {
    if (xrayActive || !hintCard || !targetEl) return;
    if (targetEl.closest('#hint-touch-drawer')) return;

    const data = readHintData(targetEl);
    activeTarget = targetEl;

    cardTitle.textContent = data.title;
    cardMeaning.textContent = data.meaning;
    cardAction.textContent = data.action;

    hintCard.classList.add('is-visible');
    hintCard.setAttribute('aria-hidden', 'false');
    positionCard(targetEl);
  }

  function hideDesktopHint() {
    if (!hintCard) return;
    activeTarget = null;
    hintCard.classList.remove('is-visible');
    hintCard.setAttribute('aria-hidden', 'true');
  }

  /* ---------- 2. Modo Hints / Rayos X (Móvil / Tablet / Exploración Segura) ---------- */
  function clearInspectedHighlight() {
    document.querySelectorAll('.hint-inspected').forEach(function (el) {
      el.classList.remove('hint-inspected');
    });
  }

  function openTouchDrawer(targetEl) {
    if (!touchDrawer || !targetEl) return;
    clearInspectedHighlight();
    targetEl.classList.add('hint-inspected');
    pendingExecutionEl = targetEl;

    const data = readHintData(targetEl);
    drawerTitle.textContent = data.title;
    drawerMeaning.textContent = data.meaning;
    drawerAction.textContent = data.action;

    // Mostrar botón "Ejecutar acción ahora" solo si el elemento es realmente accionable
    const tag = targetEl.tagName.toLowerCase();
    const isActionable =
      tag === 'button' ||
      tag === 'a' ||
      tag === 'input' ||
      tag === 'select' ||
      tag === 'textarea' ||
      targetEl.getAttribute('role') === 'tab' ||
      targetEl.getAttribute('role') === 'button' ||
      targetEl.hasAttribute('data-actionable');

    if (drawerExecBtn) {
      drawerExecBtn.classList.toggle('hidden', !isActionable);
    }

    touchDrawer.classList.add('is-open');
    touchDrawer.setAttribute('aria-hidden', 'false');
  }

  function closeTouchDrawer() {
    if (!touchDrawer) return;
    clearInspectedHighlight();
    pendingExecutionEl = null;
    touchDrawer.classList.remove('is-open');
    touchDrawer.setAttribute('aria-hidden', 'true');
  }

  function setXrayMode(enabled) {
    xrayActive = Boolean(enabled);
    document.body.classList.toggle('hint-xray-active', xrayActive);

    if (xrayBtn) {
      xrayBtn.classList.toggle('xray-on', xrayActive);
      xrayBtn.setAttribute('aria-pressed', xrayActive ? 'true' : 'false');
      const label = xrayBtn.querySelector('.xray-label');
      if (label) {
        label.textContent = xrayActive ? 'Rayos X: ACTIVO' : 'Modo Hints';
      }
    }

    if (xrayBanner) {
      xrayBanner.classList.toggle('hidden', !xrayActive);
    }

    if (xrayActive) {
      hideDesktopHint();
    } else {
      closeTouchDrawer();
    }

    if (window.LinuxLab && window.LinuxLab.State) {
      window.LinuxLab.State.setXrayMode(xrayActive);
    }
  }

  function executePendingElement() {
    if (!pendingExecutionEl) return;
    const target = pendingExecutionEl;
    closeTouchDrawer();

    // Permitir que el siguiente clic programático pase sin ser interceptado
    bypassNextClickEl = target;
    const tag = target.tagName.toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') {
      target.focus();
      if (target.type === 'checkbox' || target.type === 'radio') {
        target.click();
      }
    } else {
      target.click();
    }
    setTimeout(function () {
      bypassNextClickEl = null;
    }, 60);
  }

  /* ---------- 3. Auditoría QA automática (Verifica 100% elementos con Hint) ---------- */
  function auditHints() {
    const selector = 'button, a, [role="tab"], [role="button"], input:not([type="hidden"]), select, textarea, [data-hint-title]';
    const all = Array.from(document.querySelectorAll(selector)).filter(function (el) {
      // Excluir los propios controles internos del visor de hints
      return !el.closest('#universal-hint-card') && !el.closest('#hint-touch-drawer');
    });

    const missing = [];
    all.forEach(function (el) {
      const t = el.getAttribute('data-hint-title');
      const m = el.getAttribute('data-hint-meaning');
      const a = el.getAttribute('data-hint-action');
      if (!t || !m || !a) {
        missing.push(el);
      }
    });

    const total = all.length;
    const covered = total - missing.length;
    const coverage = total === 0 ? 100 : Math.round((covered / total) * 100);

    const badge = document.getElementById('qa-hint-coverage');
    if (badge) {
      badge.textContent = coverage + '% Hints (' + covered + '/' + total + ')';
      badge.className = coverage === 100
        ? 'text-emerald-400 font-semibold'
        : 'text-amber-400 font-semibold';
    }

    if (missing.length > 0) {
      console.warn('[Hints QA] Elementos sin hint completo:', missing);
    }
    return { total: total, covered: covered, coverage: coverage, missing: missing };
  }

  /* ---------- 4. Inicialización y Delegación Global de Eventos ---------- */
  function init() {
    hintCard = document.getElementById('universal-hint-card');
    cardTitle = document.getElementById('hint-card-title');
    cardMeaning = document.getElementById('hint-card-meaning');
    cardAction = document.getElementById('hint-card-action');

    touchDrawer = document.getElementById('hint-touch-drawer');
    drawerTitle = document.getElementById('drawer-hint-title');
    drawerMeaning = document.getElementById('drawer-hint-meaning');
    drawerAction = document.getElementById('drawer-hint-action');
    drawerExecBtn = document.getElementById('btn-drawer-execute');
    drawerCloseBtn = document.getElementById('btn-drawer-close');

    xrayBtn = document.getElementById('btn-hint-mode');
    xrayBanner = document.getElementById('xray-banner');

    // Botón global Modo Hints / Rayos X
    if (xrayBtn) {
      xrayBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        setXrayMode(!xrayActive);
      });
    }

    const bannerExitBtn = document.getElementById('btn-exit-xray');
    if (bannerExitBtn) {
      bannerExitBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        setXrayMode(false);
      });
    }

    if (drawerExecBtn) {
      drawerExecBtn.addEventListener('click', function () {
        executePendingElement();
      });
    }

    if (drawerCloseBtn) {
      drawerCloseBtn.addEventListener('click', function () {
        closeTouchDrawer();
      });
    }

    // Delegación para Hover en escritorio
    document.addEventListener('mouseover', function (e) {
      if (xrayActive) return;
      const host = findHintHost(e.target);
      if (host && host !== activeTarget) {
        showDesktopHint(host);
      } else if (!host && activeTarget) {
        hideDesktopHint();
      }
    });

    document.addEventListener('mouseout', function (e) {
      if (xrayActive || !activeTarget) return;
      const related = findHintHost(e.relatedTarget);
      if (!related) {
        hideDesktopHint();
      }
    });

    // Delegación para Focus por teclado (Accesibilidad EC0050)
    document.addEventListener('focusin', function (e) {
      if (xrayActive) return;
      const host = findHintHost(e.target);
      if (host) {
        showDesktopHint(host);
      }
    });

    document.addEventListener('focusout', function () {
      if (xrayActive) return;
      hideDesktopHint();
    });

    // Intercepción en fase de captura cuando el Modo Hints / Rayos X está ACTIVO
    document.addEventListener('click', function (e) {
      if (!xrayActive) return;

      // Dejar pasar clics en el botón de desactivar Rayos X, en el banner de salida y en el propio drawer
      if (
        e.target.closest('#btn-hint-mode') ||
        e.target.closest('#btn-exit-xray') ||
        e.target.closest('#hint-touch-drawer')
      ) {
        return;
      }

      const host = findHintHost(e.target);
      if (!host) {
        closeTouchDrawer();
        return;
      }

      // Permitir el clic explícito disparado por "Ejecutar acción ahora"
      if (bypassNextClickEl && (host === bypassNextClickEl || bypassNextClickEl.contains(e.target))) {
        return;
      }

      e.preventDefault();
      e.stopPropagation();
      openTouchDrawer(host);
    }, true);

    // Recalcular posición al hacer scroll o redimensionar
    window.addEventListener('scroll', function () {
      if (activeTarget && !xrayActive) positionCard(activeTarget);
    }, true);

    window.addEventListener('resize', function () {
      if (activeTarget && !xrayActive) positionCard(activeTarget);
    });

    // Atajos de teclado: Escape cierra hints, Alt+H alterna Rayos X
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        hideDesktopHint();
        closeTouchDrawer();
      } else if (e.altKey && (e.key === 'h' || e.key === 'H')) {
        e.preventDefault();
        setXrayMode(!xrayActive);
      }
    });

    // Restaurar preferencia guardada de Rayos X
    if (window.LinuxLab && window.LinuxLab.State) {
      const saved = window.LinuxLab.State.get().ui.hintXrayMode;
      if (saved) setXrayMode(true);
    }

    // Ejecutar auditoría QA inicial
    auditHints();
  }

  window.LinuxLab = window.LinuxLab || {};
  window.LinuxLab.Hints = {
    init: init,
    setXrayMode: setXrayMode,
    audit: auditHints,
    hideAll: function () {
      hideDesktopHint();
      closeTouchDrawer();
    }
  };
})();
