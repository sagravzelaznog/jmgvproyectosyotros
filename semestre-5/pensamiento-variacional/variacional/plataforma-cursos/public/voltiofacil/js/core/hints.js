/* ==========================================================================
   VoltioFácil — Motor Universal de Hints (Dual: Desktop Hover/Focus + Mobile/Rayos X)
   Garantiza 100% de elementos explicados sin salirse de pantalla ni disparar clics erróneos.
   ========================================================================== */
(function (global) {
  'use strict';

  const HintsEngine = {
    backdropEl: null,
    tooltipEl: null,
    titleEl: null,
    meaningEl: null,
    actionEl: null,

    sheetEl: null,
    sheetTitleEl: null,
    sheetMeaningEl: null,
    sheetActionEl: null,
    sheetExecBtn: null,

    activeTarget: null,
    inspectedTarget: null,
    bypassClickOnce: null,
    hideTimer: null,
    initialized: false,

    init: function () {
      if (this.initialized) return;
      this.initialized = true;

      this.backdropEl = document.getElementById('vf-hint-backdrop');
      this.tooltipEl = document.getElementById('vf-hint-tooltip');
      this.titleEl = document.getElementById('vf-hint-title');
      this.meaningEl = document.getElementById('vf-hint-meaning');
      this.actionEl = document.getElementById('vf-hint-action');

      this.sheetEl = document.getElementById('vf-hint-sheet');
      this.sheetTitleEl = document.getElementById('vf-sheet-title');
      this.sheetMeaningEl = document.getElementById('vf-sheet-meaning');
      this.sheetActionEl = document.getElementById('vf-sheet-action');
      this.sheetExecBtn = document.getElementById('vf-sheet-execute');

      this.bindEvents();
    },

    findHintTarget: function (node) {
      if (!node || typeof node.closest !== 'function') return null;
      return node.closest('[data-hint-title]');
    },

    extractHintData: function (el) {
      if (!el) return null;
      return {
        title: el.getAttribute('data-hint-title') || 'Elemento interactivo',
        meaning: el.getAttribute('data-hint-meaning') || 'Componente informativo de VoltioFácil.',
        action: el.getAttribute('data-hint-action') || 'Interactúa con este control para explorar.'
      };
    },

    isXrayActive: function () {
      return Boolean(global.VoltioFacil && global.VoltioFacil.State && global.VoltioFacil.State.get().xrayMode);
    },

    isInteractiveElement: function (el) {
      if (!el) return false;
      const tag = el.tagName.toLowerCase();
      if (['button', 'a', 'input', 'select', 'textarea'].includes(tag)) return true;
      if (el.getAttribute('role') === 'button' || el.hasAttribute('data-clickable')) return true;
      return false;
    },

    showTooltip: function (target) {
      if (!this.tooltipEl || !target) return;
      if (this.isXrayActive()) {
        this.hideTooltip(true);
        return;
      } // En Modo Rayos X usamos el Inspector Táctil para evitar ruido doble

      clearTimeout(this.hideTimer);
      this.activeTarget = target;

      const data = this.extractHintData(target);
      this.titleEl.textContent = data.title;
      this.meaningEl.textContent = data.meaning;
      this.actionEl.textContent = data.action;

      this.tooltipEl.setAttribute('aria-hidden', 'false');
      this.tooltipEl.classList.add('is-visible');
      if (this.backdropEl) {
        this.backdropEl.classList.add('is-tooltip-active');
      }
      this.positionTooltip(target);
    },

    hideTooltip: function (immediate) {
      if (!this.tooltipEl) return;
      const self = this;
      clearTimeout(this.hideTimer);

      const doHide = function () {
        self.activeTarget = null;
        self.tooltipEl.classList.remove('is-visible');
        self.tooltipEl.setAttribute('aria-hidden', 'true');
        if (self.backdropEl) {
          self.backdropEl.classList.remove('is-tooltip-active');
        }
      };

      if (immediate) {
        doHide();
      } else {
        this.hideTimer = setTimeout(doHide, 65);
      }
    },

    positionTooltip: function (target) {
      if (!this.tooltipEl || !target) return;

      const margin = 12;
      const gap = 10;
      const vw = global.innerWidth;
      const vh = global.innerHeight;

      const targetRect = target.getBoundingClientRect();
      const tipRect = this.tooltipEl.getBoundingClientRect();

      // Prioridad vertical: debajo si cabe, si no arriba, si no ajustado al viewport
      let top = targetRect.bottom + gap;
      if (top + tipRect.height + margin > vh) {
        const aboveTop = targetRect.top - tipRect.height - gap;
        if (aboveTop >= margin) {
          top = aboveTop;
        } else {
          top = Math.max(margin, vh - tipRect.height - margin);
        }
      }

      // Centrado horizontal respecto al elemento, protegido contra bordes izquierdo y derecho
      let left = targetRect.left + (targetRect.width / 2) - (tipRect.width / 2);
      if (left < margin) {
        left = margin;
      } else if (left + tipRect.width + margin > vw) {
        left = Math.max(margin, vw - tipRect.width - margin);
      }

      this.tooltipEl.style.top = Math.round(top) + 'px';
      this.tooltipEl.style.left = Math.round(left) + 'px';
    },

    openSheet: function (target) {
      if (!this.sheetEl || !target) return;

      this.clearInspectedHighlight();
      this.inspectedTarget = target;
      target.classList.add('vf-xray-selected');

      const data = this.extractHintData(target);
      this.sheetTitleEl.textContent = data.title;
      this.sheetMeaningEl.textContent = data.meaning;
      this.sheetActionEl.textContent = data.action;

      if (this.isInteractiveElement(target)) {
        this.sheetExecBtn.classList.remove('hidden');
      } else {
        this.sheetExecBtn.classList.add('hidden');
      }

      this.sheetEl.classList.remove('hidden');
      this.sheetEl.setAttribute('aria-hidden', 'false');
      if (this.backdropEl) {
        this.backdropEl.classList.remove('is-tooltip-active');
        this.backdropEl.classList.add('is-sheet-active');
      }
    },

    closeSheet: function () {
      if (!this.sheetEl) return;
      this.clearInspectedHighlight();
      this.inspectedTarget = null;
      this.sheetEl.classList.add('hidden');
      this.sheetEl.setAttribute('aria-hidden', 'true');
      if (this.backdropEl) {
        this.backdropEl.classList.remove('is-sheet-active');
      }
    },

    clearInspectedHighlight: function () {
      if (this.inspectedTarget) {
        this.inspectedTarget.classList.remove('vf-xray-selected');
      }
    },

    executeInspected: function () {
      const target = this.inspectedTarget;
      if (!target) return;
      this.closeSheet();

      // Permitimos que el clic sintético atraviese el interceptor una única vez
      this.bypassClickOnce = target;
      if (target.tagName.toLowerCase() === 'input' && target.type === 'text') {
        target.focus();
      } else if (target.tagName.toLowerCase() === 'input' && target.type === 'range') {
        target.focus();
      } else {
        target.click();
      }
    },

    bindEvents: function () {
      const self = this;

      // Desktop Hover (solo dispositivos con puntero fino)
      document.addEventListener('mouseover', function (e) {
        if (global.matchMedia && global.matchMedia('(hover: none)').matches) return;
        const target = self.findHintTarget(e.target);
        if (target) {
          self.showTooltip(target);
        } else if (self.activeTarget) {
          self.hideTooltip(false);
        }
      });

      document.addEventListener('mouseout', function (e) {
        if (!self.activeTarget) return;
        const related = self.findHintTarget(e.relatedTarget);
        if (related !== self.activeTarget) {
          self.hideTooltip(false);
        }
      });

      // Accesibilidad con teclado (Tab / Focus)
      document.addEventListener('focusin', function (e) {
        const target = self.findHintTarget(e.target);
        if (target) {
          self.showTooltip(target);
        }
      });

      document.addEventListener('focusout', function () {
        self.hideTooltip(true);
      });

      // Recalcular posición si el usuario hace scroll o redimensiona
      const reposition = function () {
        if (self.activeTarget) {
          self.positionTooltip(self.activeTarget);
        }
      };
      global.addEventListener('scroll', reposition, { passive: true });
      global.addEventListener('resize', reposition, { passive: true });

      // Interceptor en fase de CAPTURA para Modo Rayos X (evita activar controles por error)
      document.addEventListener('click', function (e) {
        if (!self.isXrayActive()) return;

        const target = self.findHintTarget(e.target);
        if (!target) return;

        // Permitir clics en botones marcados para salir o controlar el propio Inspector
        if (target.getAttribute('data-xray-bypass') === 'true') return;

        // Permitir la ejecución explícita solicitada desde "Ejecutar acción"
        if (self.bypassClickOnce && (self.bypassClickOnce === target || self.bypassClickOnce.contains(target))) {
          self.bypassClickOnce = null;
          return;
        }

        e.preventDefault();
        e.stopPropagation();
        self.openSheet(target);
      }, true);

      // Bloquear deslizamiento accidental de ranges en Modo Rayos X
      document.addEventListener('pointerdown', function (e) {
        if (!self.isXrayActive()) return;
        const rangeInput = e.target && e.target.closest && e.target.closest('input[type="range"][data-hint-title]');
        if (rangeInput && rangeInput.getAttribute('data-xray-bypass') !== 'true') {
          e.preventDefault();
          self.openSheet(rangeInput);
        }
      }, true);

      // Controles del Inspector Sheet
      const closeBtn = document.getElementById('vf-sheet-close');
      const okBtn = document.getElementById('vf-sheet-ok');
      if (closeBtn) closeBtn.addEventListener('click', function () { self.closeSheet(); });
      if (okBtn) okBtn.addEventListener('click', function () { self.closeSheet(); });
      if (this.sheetExecBtn) {
        this.sheetExecBtn.addEventListener('click', function () { self.executeInspected(); });
      }
      if (this.backdropEl) {
        this.backdropEl.addEventListener('click', function () { self.closeSheet(); });
      }

      // Teclas rápidas: Esc cierra Inspector / sale de Rayos X; H alterna Modo Rayos X (fuera de inputs)
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          self.hideTooltip(true);
          if (self.sheetEl && !self.sheetEl.classList.contains('hidden')) {
            self.closeSheet();
          } else if (self.isXrayActive()) {
            global.VoltioFacil.State.setXrayMode(false);
          }
        } else if ((e.key === 'h' || e.key === 'H') && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
          global.VoltioFacil.State.toggleXrayMode();
        }
      });
    },

    /**
     * Auditoría QA en tiempo real: verifica que 100% de elementos interactivos
     * tengan data-hint-title, data-hint-meaning y data-hint-action completos.
     */
    auditCoverage: function () {
      const selector = 'button, a[href], input, select, textarea, [role="button"], [data-sim-component]';
      const nodes = Array.prototype.slice.call(document.querySelectorAll(selector));
      const missing = [];

      nodes.forEach(function (el) {
        const hasTitle = Boolean((el.getAttribute('data-hint-title') || '').trim());
        const hasMeaning = Boolean((el.getAttribute('data-hint-meaning') || '').trim());
        const hasAction = Boolean((el.getAttribute('data-hint-action') || '').trim());
        if (!hasTitle || !hasMeaning || !hasAction) {
          missing.push(el);
        }
      });

      const total = nodes.length;
      const covered = total - missing.length;
      const percent = total === 0 ? 100 : Math.round((covered / total) * 100);

      const badgeText = document.getElementById('qa-audit-text');
      if (badgeText) {
        badgeText.textContent = 'QA Hints: ' + covered + '/' + total + ' (' + percent + '%)';
      }

      if (missing.length > 0) {
        console.warn('[VoltioFácil QA] Elementos sin hint completo detectados:', missing);
      }

      return { total: total, covered: covered, missing: missing, percent: percent };
    },

    /**
     * Utilidad para renderizar fórmulas con KaTeX si está disponible, o HTML limpio como respaldo.
     */
    renderFormula: function (latex, fallbackText) {
      if (global.katex && typeof global.katex.renderToString === 'function') {
        try {
          return global.katex.renderToString(latex, {
            throwOnError: false,
            displayMode: false
          });
        } catch (_err) {
          return fallbackText;
        }
      }
      return fallbackText;
    }
  };

  global.VoltioFacil = global.VoltioFacil || {};
  global.VoltioFacil.Hints = HintsEngine;
})(window);
