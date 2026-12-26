/* ==========================================================================
   VoltioFácil — Módulo de Conceptos (Tarjetas Duales) y Comparador Cotidiano
   ========================================================================== */
(function (global) {
  'use strict';

  const ACCENT_MAP = {
    amber: {
      border: 'border-amber-400/35 hover:border-amber-400/70',
      badge: 'bg-amber-400/15 text-amber-300 border-amber-400/40',
      iconBg: 'bg-amber-400/15 border-amber-400/35 text-amber-300',
      symbolText: 'text-amber-300'
    },
    cyan: {
      border: 'border-cyan-400/35 hover:border-cyan-400/70',
      badge: 'bg-cyan-400/15 text-cyan-300 border-cyan-400/40',
      iconBg: 'bg-cyan-400/15 border-cyan-400/35 text-cyan-300',
      symbolText: 'text-cyan-300'
    },
    emerald: {
      border: 'border-emerald-400/35 hover:border-emerald-400/70',
      badge: 'bg-emerald-400/15 text-emerald-300 border-emerald-400/40',
      iconBg: 'bg-emerald-400/15 border-emerald-400/35 text-emerald-300',
      symbolText: 'text-emerald-300'
    },
    rose: {
      border: 'border-rose-400/40 hover:border-rose-400/75',
      badge: 'bg-rose-400/15 text-rose-300 border-rose-400/40',
      iconBg: 'bg-rose-400/15 border-rose-400/35 text-rose-300',
      symbolText: 'text-rose-300'
    }
  };

  function escapeAttr(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function formatInlineBold(text) {
    return escapeHtml(text).replace(/\*\*(.+?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>');
  }

  const ConceptsView = {
    expandedCompareId: 'voltaje',
    initialized: false,

    init: function () {
      if (this.initialized) return;
      this.initialized = true;

      this.renderConceptsShell();
      this.renderComparatorView();
      this.bindEvents();

      const self = this;
      global.VoltioFacil.State.subscribe(function (_state, changeType) {
        if (['perspective', 'cardMode', 'filter', 'progress', 'tab'].includes(changeType)) {
          self.renderConceptsGrid();
          self.syncFilterButtons();
        }
        if (changeType === 'search') {
          self.renderConceptsGrid();
          self.syncSearchClearButton();
        }
        if (['analogyColumn', 'perspective', 'progress', 'tab'].includes(changeType)) {
          self.renderComparatorView();
        }
      });

      // Si KaTeX termina de cargar después de DOMContentLoaded, re-renderizamos fórmulas limpiamente
      global.addEventListener('load', function () {
        self.renderConceptsGrid();
        self.renderComparatorView();
      });
    },

    renderConceptsShell: function () {
      const container = document.getElementById('view-conceptos');
      if (!container) return;

      const concepts = global.VoltioFacil.CONCEPTS || [];
      const counts = {
        all: concepts.length,
        fundamentos: concepts.filter(function (c) { return c.category === 'fundamentos'; }).length,
        circuitos: concepts.filter(function (c) { return c.category === 'circuitos'; }).length,
        seguridad: concepts.filter(function (c) { return c.category === 'seguridad'; }).length
      };

      container.innerHTML =
        '<div class="space-y-5 vf-fade-in">' +
          '<!-- Barra de Filtros, Buscador y Resumen -->' +
          '<div class="rounded-2xl bg-obsidian-900 border border-slate-800 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">' +
            '<div class="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar conceptos por categoría">' +
              '<button type="button" data-cat-filter="all" ' +
                'data-hint-title="Mostrar Todos los Conceptos (' + counts.all + ')" ' +
                'data-hint-meaning="Despliega los 10 conceptos básicos de electricidad completos sin filtrar por bloque." ' +
                'data-hint-action="Haz clic o toca para ver la ruta completa de aprendizaje." ' +
                'class="cat-filter-btn px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold border transition">⚡ Todos (' + counts.all + ')</button>' +

              '<button type="button" data-cat-filter="fundamentos" ' +
                'data-hint-title="Bloque 1: Fundamentos (' + counts.fundamentos + ')" ' +
                'data-hint-meaning="Agrupa Voltaje, Corriente, Resistencia, Potencia y Ley de Ohm: las 5 bases esenciales." ' +
                'data-hint-action="Haz clic o toca para concentrarte solo en las magnitudes fundamentales." ' +
                'class="cat-filter-btn px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold border transition">📐 Fundamentos (' + counts.fundamentos + ')</button>' +

              '<button type="button" data-cat-filter="circuitos" ' +
                'data-hint-title="Bloque 2: Circuitos (' + counts.circuitos + ')" ' +
                'data-hint-meaning="Explica cómo viaja la corriente: Circuito Abierto/Cerrado, Serie vs. Paralelo y CD vs. CA." ' +
                'data-hint-action="Haz clic o toca para ver únicamente conceptos de conexión y flujo." ' +
                'class="cat-filter-btn px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold border transition">🔀 Circuitos (' + counts.circuitos + ')</button>' +

              '<button type="button" data-cat-filter="seguridad" ' +
                'data-hint-title="Bloque 3: Seguridad Eléctrica (' + counts.seguridad + ')" ' +
                'data-hint-meaning="Cubre Cortocircuito, Fusibles/Pastillas y Puesta a Tierra para proteger tu hogar y tu cuerpo." ' +
                'data-hint-action="Haz clic o toca para estudiar cómo prevenir accidentes eléctricos." ' +
                'class="cat-filter-btn px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold border transition">🛡️ Seguridad (' + counts.seguridad + ')</button>' +
            '</div>' +

            '<div class="flex items-center gap-2 w-full lg:w-auto">' +
              '<div class="relative flex-1 lg:w-72">' +
                '<span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm" aria-hidden="true">🔎</span>' +
                '<input type="search" id="concept-search-input" placeholder="Buscar: voltaje, agua, foco, Ω..." autocomplete="off" ' +
                  'data-hint-title="Buscador Instantáneo de Conceptos" ' +
                  'data-hint-meaning="Busca por nombre eléctrico, símbolo (V, A, Ω, W), analogía de agua o aparato del hogar." ' +
                  'data-hint-action="Escribe una palabra clave como \'foco\', \'agua\' o \'ohm\' para filtrar al instante." ' +
                  'class="w-full pl-9 pr-9 py-2 rounded-xl bg-obsidian-950 border border-slate-700 focus:border-cyan-400 text-xs sm:text-sm text-white placeholder-slate-400 transition" />' +
                '<button type="button" id="concept-search-clear" ' +
                  'data-hint-title="Limpiar Búsqueda" ' +
                  'data-hint-meaning="Borra el texto del buscador para volver a mostrar todas las tarjetas de la categoría." ' +
                  'data-hint-action="Haz clic o toca para limpiar el filtro de texto." ' +
                  'class="hidden absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center justify-center">✕</button>' +
              '</div>' +

              '<button type="button" id="concepts-flip-all-btn" ' +
                'data-hint-title="Alternar Todas las Tarjetas" ' +
                'data-hint-meaning="Cambia de un solo golpe todas las tarjetas visibles entre Vista Eléctrica y Vista Analogía Cotidiana." ' +
                'data-hint-action="Haz clic o toca para voltear toda la galería a la otra perspectiva." ' +
                'class="shrink-0 px-3 py-2 rounded-xl bg-obsidian-950 border border-cyan-400/40 hover:bg-cyan-400/15 text-cyan-300 text-xs sm:text-sm font-semibold transition flex items-center gap-1.5">' +
                '<span aria-hidden="true">🔄</span>' +
                '<span class="hidden sm:inline">Voltear todas</span>' +
              '</button>' +
            '</div>' +
          '</div>' +

          '<!-- Barra de estado de resultados -->' +
          '<div class="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-400">' +
            '<div id="concepts-result-summary" class="font-medium text-slate-300"></div>' +
            '<div class="flex items-center gap-2">' +
              '<span tabindex="0" ' +
                'data-hint-title="Estructura Didáctica de 3 Capas" ' +
                'data-hint-meaning="Cada tarjeta organiza el tema en: (1) Definición simple, (2) Analogía de agua/hogar y (3) Ejemplo real en tu casa." ' +
                'data-hint-action="Usa el botón de cada tarjeta para alternar entre su capa eléctrica y su capa cotidiana." ' +
                'class="px-2.5 py-1 rounded-lg bg-obsidian-900 border border-slate-800 text-slate-300 cursor-help">' +
                '💡 Cada tarjeta tiene 3 capas: Teoría · Analogía · Hogar' +
              '</span>' +
            '</div>' +
          '</div>' +

          '<!-- Grid de Tarjetas Duales -->' +
          '<div id="concepts-grid" class="grid grid-cols-1 md:grid-cols-2 gap-5"></div>' +
        '</div>';

      this.syncFilterButtons();
      this.renderConceptsGrid();
    },

    getFilteredConcepts: function () {
      const state = global.VoltioFacil.State.get();
      const concepts = global.VoltioFacil.CONCEPTS || [];
      const q = (state.conceptSearch || '').trim().toLowerCase();

      return concepts.filter(function (c) {
        if (state.conceptCategory !== 'all' && c.category !== state.conceptCategory) {
          return false;
        }
        if (!q) return true;
        const haystack = [
          c.title,
          c.subtitle,
          c.symbol,
          c.unit,
          c.unitName,
          c.formula,
          c.definition,
          c.analogies.hydraulic.title,
          c.analogies.hydraulic.detail,
          c.analogies.mixed.title,
          c.analogies.mixed.detail,
          c.homeExample.device,
          c.homeExample.detail
        ].join(' ').toLowerCase();
        return haystack.indexOf(q) !== -1;
      });
    },

    renderConceptsGrid: function () {
      const grid = document.getElementById('concepts-grid');
      const summaryEl = document.getElementById('concepts-result-summary');
      if (!grid) return;

      const State = global.VoltioFacil.State;
      const Hints = global.VoltioFacil.Hints;
      const state = State.get();
      const items = this.getFilteredConcepts();

      if (summaryEl) {
        const learnedCount = state.learnedConcepts.length;
        summaryEl.innerHTML =
          'Mostrando <strong class="text-white">' + items.length + '</strong> de ' + (global.VoltioFacil.CONCEPTS || []).length + ' conceptos · ' +
          '<span class="text-emerald-300 font-semibold">' + learnedCount + ' marcados como entendidos</span>';
      }

      if (items.length === 0) {
        grid.innerHTML =
          '<div class="md:col-span-2 rounded-2xl bg-obsidian-900 border border-slate-800 p-8 text-center space-y-3">' +
            '<div class="text-3xl" aria-hidden="true">🔎</div>' +
            '<h3 class="text-base font-bold text-white">No encontramos conceptos con ese filtro</h3>' +
            '<p class="text-xs sm:text-sm text-slate-400">Prueba limpiar la búsqueda o cambiar la categoría a "Todos".</p>' +
            '<button type="button" id="concepts-empty-reset" ' +
              'data-hint-title="Mostrar Todos los Conceptos" ' +
              'data-hint-meaning="Restablece la búsqueda y la categoría para volver a ver los 10 conceptos." ' +
              'data-hint-action="Haz clic o toca para quitar los filtros activos." ' +
              'class="px-4 py-2 rounded-xl bg-cyan-400 text-obsidian-950 font-bold text-xs hover:bg-cyan-300 transition">Ver los 10 conceptos</button>' +
          '</div>';
        Hints.auditCoverage();
        return;
      }

      const cardsHtml = items.map(function (c) {
        const theme = ACCENT_MAP[c.accent] || ACCENT_MAP.cyan;
        const cardMode = State.getCardMode(c.id);
        const isDaily = cardMode === 'daily';
        const isLearned = state.learnedConcepts.indexOf(c.id) !== -1;
        const renderedFormula = Hints.renderFormula(c.formulaLatex, escapeHtml(c.formula));

        const bodyHtml = isDaily
          ? (
            '<!-- CAPA 2 ACTIVA: ANALOGÍA DE LA VIDA DIARIA -->' +
            '<div class="space-y-3 vf-fade-in">' +
              '<div class="p-3.5 rounded-xl bg-cyan-950/35 border border-cyan-400/35 space-y-1.5">' +
                '<div class="flex items-center justify-between gap-2 flex-wrap">' +
                  '<span tabindex="0" ' +
                    'data-hint-title="Analogía Hidráulica de ' + escapeAttr(c.title) + '" ' +
                    'data-hint-meaning="Traduce ' + escapeAttr(c.title) + ' al comportamiento del agua en tuberías para entenderlo visualmente." ' +
                    'data-hint-action="Compara esta imagen mental con el modo Hidráulico del Laboratorio." ' +
                    'class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-cyan-400/15 border border-cyan-400/40 text-cyan-200 text-[11px] font-bold cursor-help">' +
                    escapeHtml(c.analogies.hydraulic.badge) +
                  '</span>' +
                  '<span class="text-xs font-bold text-cyan-300">' + escapeHtml(c.analogies.hydraulic.short) + '</span>' +
                '</div>' +
                '<h4 class="text-sm font-bold text-white">' + escapeHtml(c.analogies.hydraulic.title) + '</h4>' +
                '<p class="text-xs sm:text-sm text-slate-200 leading-relaxed">' + escapeHtml(c.analogies.hydraulic.detail) + '</p>' +
              '</div>' +

              '<div class="p-3 rounded-xl bg-obsidian-950/90 border border-amber-400/25 space-y-1">' +
                '<div class="flex items-center gap-2">' +
                  '<span tabindex="0" ' +
                    'data-hint-title="Refuerzo Cotidiano (' + escapeAttr(c.analogies.mixed.domain) + ')" ' +
                    'data-hint-meaning="Una segunda comparación diaria fuera del agua para consolidar la intuición de ' + escapeAttr(c.title) + '." ' +
                    'data-hint-action="Relaciona ambos ejemplos para recordarlo sin memorizar de memoria." ' +
                    'class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-400/15 border border-amber-400/35 text-amber-300 text-[11px] font-bold cursor-help">' +
                    escapeHtml(c.analogies.mixed.badge) +
                  '</span>' +
                  '<span class="text-xs font-semibold text-amber-200">' + escapeHtml(c.analogies.mixed.title) + '</span>' +
                '</div>' +
                '<p class="text-xs text-slate-300 leading-relaxed">' + escapeHtml(c.analogies.mixed.detail) + '</p>' +
              '</div>' +

              '<div class="px-3 py-2 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300">' +
                '<span class="font-semibold text-amber-300">⚡ En términos eléctricos:</span> ' + formatInlineBold(c.definition) +
              '</div>' +
            '</div>'
          )
          : (
            '<!-- CAPA 1 ACTIVA: DEFINICIÓN ELÉCTRICA RIGUROSA -->' +
            '<div class="space-y-3 vf-fade-in">' +
              '<div class="p-3.5 rounded-xl bg-obsidian-950/90 border border-slate-800 space-y-2">' +
                '<div class="flex items-center gap-2">' +
                  '<span tabindex="0" ' +
                    'data-hint-title="Definición Física de ' + escapeAttr(c.title) + '" ' +
                    'data-hint-meaning="Explicación rigurosa y libre de jerga innecesaria sobre cómo funciona ' + escapeAttr(c.title) + '." ' +
                    'data-hint-action="Si quieres verlo con agua y tuberías, pulsa el botón \'Ver Analogía\' arriba a la derecha." ' +
                    'class="px-2 py-0.5 rounded-md bg-amber-400/15 border border-amber-400/35 text-amber-300 text-[11px] font-bold cursor-help">⚡ Definición Clara</span>' +
                '</div>' +
                '<p class="text-xs sm:text-sm text-slate-100 leading-relaxed">' + formatInlineBold(c.definition) + '</p>' +
              '</div>' +

              '<div class="p-3 rounded-xl bg-emerald-950/25 border border-emerald-400/25 text-xs text-emerald-100/95 leading-relaxed flex items-start gap-2">' +
                '<span tabindex="0" ' +
                  'data-hint-title="Nota Clave de Intuición" ' +
                  'data-hint-meaning="Un consejo práctico estilo divulgación Feynman para evitar confusiones comunes de principiantes." ' +
                  'data-hint-action="Léelo con calma: te servirá directamente en los Micro-Retos." ' +
                  'class="text-base leading-none shrink-0 mt-0.5 cursor-help">🧠</span>' +
                '<div><strong class="text-emerald-300">Clave para recordarlo:</strong> ' + escapeHtml(c.deepInsight) + '</div>' +
              '</div>' +

              '<div class="px-3 py-2 rounded-xl bg-cyan-950/25 border border-cyan-400/25 text-xs text-cyan-100 flex items-center justify-between gap-2">' +
                '<span><strong class="text-cyan-300">💧 Analogía rápida:</strong> ' + escapeHtml(c.analogies.hydraulic.title) + '</span>' +
              '</div>' +
            '</div>'
          );

        return (
          '<article class="rounded-2xl bg-obsidian-900 border ' + theme.border + ' p-4 sm:p-5 flex flex-col justify-between gap-4 transition shadow-lg">' +
            '<div class="space-y-3.5">' +
              '<!-- Encabezado de la Tarjeta -->' +
              '<div class="flex items-start justify-between gap-3">' +
                '<div class="flex items-start gap-3">' +
                  '<div tabindex="0" ' +
                    'data-hint-title="Concepto #' + c.order + ': ' + escapeAttr(c.title) + '" ' +
                    'data-hint-meaning="Pertenece al bloque ' + escapeAttr(c.categoryLabel) + '. ' + escapeAttr(c.subtitle) + '." ' +
                    'data-hint-action="Explora sus 3 capas: definición, analogía cotidiana y ejemplo del hogar." ' +
                    'class="w-11 h-11 rounded-2xl border ' + theme.iconBg + ' flex items-center justify-center text-xl shrink-0 cursor-help">' +
                    '<span aria-hidden="true">' + c.iconEmoji + '</span>' +
                  '</div>' +
                  '<div>' +
                    '<div class="flex items-center gap-2 flex-wrap">' +
                      '<span class="text-[11px] font-mono text-slate-400">#' + String(c.order).padStart(2, '0') + '</span>' +
                      '<span tabindex="0" ' +
                        'data-hint-title="Categoría: ' + escapeAttr(c.categoryLabel) + '" ' +
                        'data-hint-meaning="Clasificación temática dentro de tu ruta de aprendizaje de electricidad básica." ' +
                        'data-hint-action="Puedes filtrar todos los temas de este grupo en la barra superior." ' +
                        'class="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide border ' + theme.badge + ' cursor-help">' +
                        escapeHtml(c.categoryLabel) +
                      '</span>' +
                      (isLearned
                        ? '<span tabindex="0" data-hint-title="Concepto Dominado" data-hint-meaning="Ya marcaste este concepto como entendido en tu progreso." data-hint-action="Puedes repasar o desmarcarlo con el botón inferior." class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-400/20 text-emerald-300 border border-emerald-400/40 cursor-help">✓ Aprendido</span>'
                        : '') +
                    '</div>' +
                    '<h3 class="text-lg font-extrabold text-white leading-tight mt-0.5">' + escapeHtml(c.title) + '</h3>' +
                    '<p class="text-xs text-slate-400">' + escapeHtml(c.subtitle) + '</p>' +
                  '</div>' +
                '</div>' +

                '<!-- Interruptor Individual Eléctrico ↔ Vida Diaria -->' +
                '<button type="button" data-flip-card="' + c.id + '" ' +
                  'aria-pressed="' + String(isDaily) + '" ' +
                  'data-hint-title="Alternar Vista de ' + escapeAttr(c.title) + '" ' +
                  'data-hint-meaning="Cambia esta tarjeta entre su explicación eléctrica rigurosa y su analogía visual de agua, tráfico y hogar." ' +
                  'data-hint-action="Haz clic o toca para ver ' + (isDaily ? 'la definición eléctrica.' : 'la analogía de la vida diaria.') + '" ' +
                  'class="shrink-0 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 ' +
                    (isDaily
                      ? 'bg-cyan-400/20 border-cyan-400/60 text-cyan-200 hover:bg-cyan-400/30'
                      : 'bg-amber-400/15 border-amber-400/45 text-amber-300 hover:bg-amber-400/25') + '">' +
                  '<span aria-hidden="true">' + (isDaily ? '💧' : '⚡') + '</span>' +
                  '<span>' + (isDaily ? 'Ver Eléctrica' : 'Ver Analogía') + '</span>' +
                '</button>' +
              '</div>' +

              '<!-- Fila de Símbolo, Unidad y Fórmula (Cada uno con Hint propio) -->' +
              '<div class="flex flex-wrap items-center gap-2">' +
                '<span tabindex="0" ' +
                  'data-hint-title="Símbolo: ' + escapeAttr(c.symbol) + ' (' + escapeAttr(c.title) + ')" ' +
                  'data-hint-meaning="' + escapeAttr(c.symbolMeaning) + '" ' +
                  'data-hint-action="Reconoce este símbolo en fórmulas, diagramas y placas de aparatos." ' +
                  'class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-obsidian-950 border border-slate-700 hover:border-amber-400/60 text-xs cursor-help transition">' +
                  '<span class="text-slate-400">Símbolo:</span>' +
                  '<strong class="font-mono ' + theme.symbolText + '">' + escapeHtml(c.symbol) + '</strong>' +
                '</span>' +

                '<span tabindex="0" ' +
                  'data-hint-title="Unidad: ' + escapeAttr(c.unitName) + ' (' + escapeAttr(c.unit) + ')" ' +
                  'data-hint-meaning="' + escapeAttr(c.unitHint) + '" ' +
                  'data-hint-action="Busca esta unidad en las etiquetas de tus cargadores, focos y en el multímetro." ' +
                  'class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-obsidian-950 border border-slate-700 hover:border-cyan-400/60 text-xs cursor-help transition">' +
                  '<span class="text-slate-400">Unidad:</span>' +
                  '<strong class="font-mono text-cyan-300">' + escapeHtml(c.unit) + '</strong>' +
                  '<span class="text-slate-400 hidden sm:inline">(' + escapeHtml(c.unitName) + ')</span>' +
                '</span>' +

                '<span tabindex="0" ' +
                  'data-hint-title="Fórmula Clave de ' + escapeAttr(c.title) + '" ' +
                  'data-hint-meaning="' + escapeAttr(c.formulaExplanation) + '" ' +
                  'data-hint-action="Pruébala en vivo pulsando \'Probar en el Simulador\' abajo." ' +
                  'class="vf-formula-box inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-obsidian-950 border border-amber-400/30 hover:border-amber-400/70 text-xs text-amber-200 cursor-help transition">' +
                  renderedFormula +
                '</span>' +
              '</div>' +

              '<!-- Cuerpo Dual (Capa 1 o Capa 2) -->' +
              bodyHtml +

              '<!-- CAPA 3: Ejemplo Cotidiano del Hogar -->' +
              '<div tabindex="0" ' +
                'data-hint-title="Ejemplo del Hogar: ' + escapeAttr(c.homeExample.device) + '" ' +
                'data-hint-meaning="Muestra dónde aparece ' + escapeAttr(c.title) + ' en aparatos reales que usas todos los días." ' +
                'data-hint-action="Fíjate en los números reales (' + escapeAttr(c.homeExample.numbers) + ') para ganar intuición práctica." ' +
                'class="p-3 rounded-xl bg-obsidian-950 border border-slate-800 hover:border-slate-700 space-y-1 cursor-help transition">' +
                '<div class="flex items-center justify-between gap-2 flex-wrap">' +
                  '<span class="text-[11px] font-bold uppercase tracking-wider text-emerald-300">🏠 En tu hogar: ' + escapeHtml(c.homeExample.device) + '</span>' +
                  '<span class="px-2 py-0.5 rounded-md bg-slate-800 text-amber-300 font-mono text-[11px] font-semibold">' + escapeHtml(c.homeExample.numbers) + '</span>' +
                '</div>' +
                '<p class="text-xs text-slate-300 leading-relaxed">' + escapeHtml(c.homeExample.detail) + '</p>' +
              '</div>' +
            '</div>' +

            '<!-- Acciones del Pie de Tarjeta -->' +
            '<div class="pt-3 border-t border-slate-800 flex items-center justify-between gap-2 flex-wrap">' +
              '<button type="button" data-toggle-learned="' + c.id + '" ' +
                'aria-pressed="' + String(isLearned) + '" ' +
                'data-hint-title="' + (isLearned ? 'Quitar Marca de Entendido' : 'Marcar ' + escapeAttr(c.title) + ' como Entendido') + '" ' +
                'data-hint-meaning="Guarda tu avance personal en este navegador para llevar la cuenta de los 10 conceptos dominados." ' +
                'data-hint-action="Haz clic o toca para ' + (isLearned ? 'desmarcar' : 'sumar +1 a tu progreso') + '." ' +
                'class="px-3 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ' +
                  (isLearned
                    ? 'bg-emerald-400/20 border-emerald-400/60 text-emerald-200 hover:bg-emerald-400/30'
                    : 'bg-obsidian-950 border-slate-700 text-slate-300 hover:border-emerald-400/50 hover:text-emerald-300') + '">' +
                '<span aria-hidden="true">' + (isLearned ? '✓' : '○') + '</span>' +
                '<span>' + (isLearned ? 'Entendido' : 'Marcar entendido') + '</span>' +
              '</button>' +

              '<button type="button" data-open-sim-preset="' + c.id + '" ' +
                'data-hint-title="Probar ' + escapeAttr(c.title) + ' en el Laboratorio" ' +
                'data-hint-meaning="Configura automáticamente el simulador con un experimento diseñado para observar ' + escapeAttr(c.title) + ' en tiempo real." ' +
                'data-hint-action="Haz clic o toca para abrir el Laboratorio con este escenario listo." ' +
                'class="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-400/20 to-cyan-400/20 border border-cyan-400/45 hover:border-cyan-300 text-cyan-200 hover:text-white text-xs font-bold transition flex items-center gap-1.5">' +
                '<span aria-hidden="true">🧪</span>' +
                '<span>Probar en el Simulador</span>' +
              '</button>' +
            '</div>' +
          '</article>'
        );
      }).join('');

      grid.innerHTML = cardsHtml;
      Hints.auditCoverage();
    },

    syncFilterButtons: function () {
      const activeCat = global.VoltioFacil.State.get().conceptCategory;
      document.querySelectorAll('.cat-filter-btn').forEach(function (btn) {
        const isSelected = btn.getAttribute('data-cat-filter') === activeCat;
        btn.classList.toggle('bg-cyan-400/20', isSelected);
        btn.classList.toggle('border-cyan-400/60', isSelected);
        btn.classList.toggle('text-cyan-200', isSelected);
        btn.classList.toggle('bg-obsidian-950', !isSelected);
        btn.classList.toggle('border-slate-700', !isSelected);
        btn.classList.toggle('text-slate-300', !isSelected);
        btn.setAttribute('aria-pressed', String(isSelected));
      });
    },

    syncSearchClearButton: function () {
      const clearBtn = document.getElementById('concept-search-clear');
      const val = global.VoltioFacil.State.get().conceptSearch;
      if (clearBtn) {
        clearBtn.classList.toggle('hidden', !val);
      }
    },

    renderComparatorView: function () {
      const container = document.getElementById('view-comparador');
      if (!container) return;

      const State = global.VoltioFacil.State;
      const Hints = global.VoltioFacil.Hints;
      const state = State.get();
      const concepts = global.VoltioFacil.CONCEPTS || [];
      const colMode = state.analogyColumn || 'both';
      const expandedId = this.expandedCompareId;

      const quickBridges = [
        {
          id: 'voltaje',
          elec: 'Voltaje (V)',
          water: 'Presión de la bomba',
          extra: 'Rampa inclinada',
          icon: '🔋 ↔ 🚰',
          meaning: 'El voltaje empuja a los electrones exactamente como la presión de una bomba empuja el agua.'
        },
        {
          id: 'corriente',
          elec: 'Corriente (A)',
          water: 'Caudal (litros/seg)',
          extra: 'Autos por minuto',
          icon: '⚡ ↔ 🌊',
          meaning: 'La corriente mide cuánta electricidad fluye cada segundo por el cable, igual que el caudal en una manguera.'
        },
        {
          id: 'resistencia',
          elec: 'Resistencia (Ω)',
          water: 'Llave medio cerrada',
          extra: 'Cuello de botella',
          icon: '🚧 ↔ 🚰',
          meaning: 'La resistencia frena el flujo eléctrico igual que aplastar una manguera reduce el chorro.'
        },
        {
          id: 'circuito-abierto-cerrado',
          elec: 'Interruptor ON/OFF',
          water: 'Compuerta de paso',
          extra: 'Puente levadizo',
          icon: '⏻ ↔ 🚪',
          meaning: 'Si abres la trayectoria (OFF) la corriente se detiene en seco aunque la batería esté llena.'
        }
      ];

      const bridgesHtml = quickBridges.map(function (b) {
        return (
          '<button type="button" data-compare-jump="' + b.id + '" ' +
            'data-hint-title="Puente Rápido: ' + escapeAttr(b.elec) + ' = ' + escapeAttr(b.water) + '" ' +
            'data-hint-meaning="' + escapeAttr(b.meaning) + '" ' +
            'data-hint-action="Haz clic o toca para desplegar su comparación completa en la tabla inferior." ' +
            'class="text-left p-3.5 rounded-2xl bg-obsidian-950 border border-slate-800 hover:border-cyan-400/60 transition space-y-1.5">' +
            '<div class="text-xs font-mono text-amber-300 font-bold">' + escapeHtml(b.icon) + '</div>' +
            '<div class="text-sm font-extrabold text-white">' + escapeHtml(b.elec) + '</div>' +
            '<div class="text-xs text-cyan-300 font-semibold">💧 ' + escapeHtml(b.water) + '</div>' +
            '<div class="text-[11px] text-slate-400">🚗 ' + escapeHtml(b.extra) + '</div>' +
          '</button>'
        );
      }).join('');

      const rowsHtml = concepts.map(function (c) {
        const isOpen = expandedId === c.id;
        const renderedFormula = Hints.renderFormula(c.formulaLatex, escapeHtml(c.formula));
        const showWater = colMode === 'both' || colMode === 'hydraulic';
        const showMixed = colMode === 'both' || colMode === 'mixed';

        return (
          '<div id="compare-row-' + c.id + '" class="rounded-2xl bg-obsidian-900 border ' + (isOpen ? 'border-cyan-400/65 shadow-neon-cyan' : 'border-slate-800 hover:border-slate-700') + ' overflow-hidden transition">' +
            '<button type="button" data-compare-expand="' + c.id + '" ' +
              'aria-expanded="' + String(isOpen) + '" ' +
              'data-hint-title="Comparar ' + escapeAttr(c.title) + ' con la Vida Diaria" ' +
              'data-hint-meaning="Empareja ' + escapeAttr(c.title) + ' (' + escapeAttr(c.symbol) + ') con ' + escapeAttr(c.analogies.hydraulic.title) + ' y ' + escapeAttr(c.analogies.mixed.title) + '." ' +
              'data-hint-action="Haz clic o toca para ' + (isOpen ? 'ocultar' : 'expandir') + ' la explicación completa y el ejemplo del hogar." ' +
              'class="w-full text-left p-4 grid grid-cols-1 ' + (colMode === 'both' ? 'lg:grid-cols-12' : 'lg:grid-cols-9') + ' gap-3 items-center">' +

              '<!-- Columna Eléctrica -->' +
              '<div class="lg:col-span-4 flex items-center gap-3">' +
                '<span class="w-9 h-9 rounded-xl bg-obsidian-950 border border-slate-700 flex items-center justify-center text-lg shrink-0" aria-hidden="true">' + c.iconEmoji + '</span>' +
                '<div>' +
                  '<div class="flex items-center gap-2 flex-wrap">' +
                    '<span class="font-bold text-white text-sm">' + escapeHtml(c.title) + '</span>' +
                    '<span class="px-1.5 py-0.5 rounded bg-amber-400/15 text-amber-300 font-mono text-[11px] font-bold">' + escapeHtml(c.symbol) + ' · ' + escapeHtml(c.unit) + '</span>' +
                  '</div>' +
                  '<div class="text-xs text-slate-400">' + escapeHtml(c.subtitle) + '</div>' +
                '</div>' +
              '</div>' +

              (showWater
                ? (
                  '<!-- Columna Agua y Tuberías -->' +
                  '<div class="lg:col-span-4 p-2.5 rounded-xl bg-cyan-950/30 border border-cyan-400/25">' +
                    '<div class="text-[10px] font-bold uppercase tracking-wider text-cyan-300 mb-0.5">💧 Agua y Tuberías</div>' +
                    '<div class="text-xs sm:text-sm font-semibold text-cyan-100">' + escapeHtml(c.analogies.hydraulic.title) + '</div>' +
                  '</div>'
                )
                : '') +

              (showMixed
                ? (
                  '<!-- Columna Tráfico / Hogar -->' +
                  '<div class="lg:col-span-3 p-2.5 rounded-xl bg-amber-950/20 border border-amber-400/25">' +
                    '<div class="text-[10px] font-bold uppercase tracking-wider text-amber-300 mb-0.5">' + escapeHtml(c.analogies.mixed.badge) + '</div>' +
                    '<div class="text-xs sm:text-sm font-semibold text-amber-100">' + escapeHtml(c.analogies.mixed.title) + '</div>' +
                  '</div>'
                )
                : '') +

              '<div class="lg:col-span-1 flex lg:justify-end items-center">' +
                '<span class="px-2.5 py-1 rounded-lg bg-obsidian-950 border border-slate-700 text-xs text-slate-300 font-semibold">' + (isOpen ? '▲ Ocultar' : '▼ Ver más') + '</span>' +
              '</div>' +
            '</button>' +

            (isOpen
              ? (
                '<div class="px-4 pb-4 pt-3 border-t border-slate-800 bg-obsidian-950/75 space-y-3 vf-fade-in">' +
                  '<div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs leading-relaxed">' +
                    '<div class="p-3 rounded-xl bg-obsidian-900 border border-slate-800 space-y-1.5">' +
                      '<div class="font-bold text-amber-300">⚡ Definición Eléctrica</div>' +
                      '<p class="text-slate-200">' + formatInlineBold(c.definition) + '</p>' +
                      '<div tabindex="0" ' +
                        'data-hint-title="Fórmula de ' + escapeAttr(c.title) + '" ' +
                        'data-hint-meaning="' + escapeAttr(c.formulaExplanation) + '" ' +
                        'data-hint-action="Observa esta fórmula en acción dentro del Simulador." ' +
                        'class="vf-formula-box inline-block mt-1 px-2.5 py-1 rounded-lg bg-obsidian-950 border border-amber-400/30 text-amber-200 cursor-help">' + renderedFormula + '</div>' +
                    '</div>' +

                    '<div class="p-3 rounded-xl bg-obsidian-900 border border-cyan-400/25 space-y-1.5">' +
                      '<div class="font-bold text-cyan-300">💧 Detalle Hidráulico + ' + escapeHtml(c.analogies.mixed.domain) + '</div>' +
                      '<p class="text-slate-200">' + escapeHtml(c.analogies.hydraulic.detail) + '</p>' +
                      '<p class="text-slate-300 border-t border-slate-800 pt-1.5"><strong class="text-amber-200">' + escapeHtml(c.analogies.mixed.domain) + ':</strong> ' + escapeHtml(c.analogies.mixed.detail) + '</p>' +
                    '</div>' +

                    '<div class="p-3 rounded-xl bg-obsidian-900 border border-emerald-400/25 space-y-1.5">' +
                      '<div class="font-bold text-emerald-300">🏠 En tu Hogar (' + escapeHtml(c.homeExample.numbers) + ')</div>' +
                      '<p class="text-slate-200 font-semibold">' + escapeHtml(c.homeExample.device) + '</p>' +
                      '<p class="text-slate-300">' + escapeHtml(c.homeExample.detail) + '</p>' +
                    '</div>' +
                  '</div>' +

                  '<div class="flex flex-wrap items-center justify-end gap-2">' +
                    '<button type="button" data-open-sim-hydraulic="' + c.id + '" ' +
                      'data-hint-title="Simular ' + escapeAttr(c.title) + ' en Modo Agua" ' +
                      'data-hint-meaning="Abre el laboratorio directamente en vista hidráulica (bomba, tubería y gotas) preconfigurado para ' + escapeAttr(c.title) + '." ' +
                      'data-hint-action="Haz clic o toca para experimentar visualmente con agua." ' +
                      'class="px-3.5 py-2 rounded-xl bg-cyan-400/20 border border-cyan-400/55 hover:bg-cyan-400/30 text-cyan-200 text-xs font-bold transition">💧 Probar en Simulador (Modo Agua)</button>' +

                    '<button type="button" data-open-sim-preset="' + c.id + '" data-force-sim-mode="electric" ' +
                      'data-hint-title="Simular ' + escapeAttr(c.title) + ' en Modo Eléctrico" ' +
                      'data-hint-meaning="Abre el laboratorio con electrones, foco y multímetro digital listos para este concepto." ' +
                      'data-hint-action="Haz clic o toca para experimentar en modo eléctrico." ' +
                      'class="px-3.5 py-2 rounded-xl bg-amber-400/20 border border-amber-400/55 hover:bg-amber-400/30 text-amber-200 text-xs font-bold transition">⚡ Probar en Simulador (Modo Eléctrico)</button>' +
                  '</div>' +
                '</div>'
              )
              : '') +
          '</div>'
        );
      }).join('');

      container.innerHTML =
        '<div class="space-y-5 vf-fade-in">' +
          '<!-- Cabecera y Mapa Rápido de 4 Equivalencias -->' +
          '<div class="rounded-2xl bg-obsidian-900 border border-slate-800 p-4 sm:p-5 space-y-4">' +
            '<div class="flex flex-col md:flex-row md:items-center justify-between gap-3">' +
              '<div>' +
                '<h2 class="text-lg sm:text-xl font-extrabold text-white">Comparador Cotidiano: Electricidad ↔ Vida Diaria</h2>' +
                '<p class="text-xs sm:text-sm text-slate-300 mt-0.5">Traduce cada concepto eléctrico a <strong>agua y tuberías</strong>, <strong>tráfico</strong> y <strong>objetos de tu hogar</strong>. Toca cualquier fila para expandirla.</p>' +
              '</div>' +

              '<div class="flex items-center gap-1.5 bg-obsidian-950 p-1 rounded-xl border border-slate-800 self-start md:self-auto" role="group" aria-label="Elegir columnas de analogía">' +
                '<button type="button" data-analogy-col="both" ' +
                  'data-hint-title="Mostrar Todas las Analogías" ' +
                  'data-hint-meaning="Muestra simultáneamente el sistema hidráulico (agua) y el refuerzo de tráfico y hogar." ' +
                  'data-hint-action="Haz clic o toca para ver ambas columnas." ' +
                  'class="px-3 py-1.5 rounded-lg text-xs font-bold transition ' + (colMode === 'both' ? 'bg-cyan-400 text-obsidian-950' : 'text-slate-300 hover:bg-slate-800') + '">Todas</button>' +

                '<button type="button" data-analogy-col="hydraulic" ' +
                  'data-hint-title="Solo Analogía Hidráulica (Agua y Tuberías)" ' +
                  'data-hint-meaning="Enfoca la tabla en la comparación principal: bombas, presión, caudal y llaves de agua." ' +
                  'data-hint-action="Haz clic o toca para simplificar la tabla solo a agua y tuberías." ' +
                  'class="px-3 py-1.5 rounded-lg text-xs font-bold transition ' + (colMode === 'hydraulic' ? 'bg-cyan-400 text-obsidian-950' : 'text-slate-300 hover:bg-slate-800') + '">💧 Solo Agua</button>' +

                '<button type="button" data-analogy-col="mixed" ' +
                  'data-hint-title="Solo Analogías de Tráfico y Hogar" ' +
                  'data-hint-meaning="Muestra equivalencias con avenidas, autos, estufas y situaciones domésticas." ' +
                  'data-hint-action="Haz clic o toca para ver el enfoque de tráfico y hogar." ' +
                  'class="px-3 py-1.5 rounded-lg text-xs font-bold transition ' + (colMode === 'mixed' ? 'bg-amber-400 text-obsidian-950' : 'text-slate-300 hover:bg-slate-800') + '">🚗 Tráfico/Hogar</button>' +
              '</div>' +
            '</div>' +

            '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">' + bridgesHtml + '</div>' +
          '</div>' +

          '<!-- Lista Interactiva de los 10 Puentes Conceptuales -->' +
          '<div class="space-y-2.5">' + rowsHtml + '</div>' +
        '</div>';

      Hints.auditCoverage();
    },

    launchSimulatorForConcept: function (conceptId, forceViewMode) {
      const concepts = global.VoltioFacil.CONCEPTS || [];
      const found = concepts.find(function (c) { return c.id === conceptId; });
      if (!found || !found.simPreset) return;

      const State = global.VoltioFacil.State;
      const preset = found.simPreset;
      State.updateSimulator({
        voltage: preset.voltage,
        resistance: preset.resistance,
        switchOn: preset.switchOn,
        fuseBlown: false,
        viewMode: forceViewMode || preset.viewMode || 'electric',
        presetNote: preset.note
      });
      State.setTab('simulador');
      global.scrollTo({ top: 0, behavior: 'smooth' });
    },

    bindEvents: function () {
      const self = this;
      const State = global.VoltioFacil.State;

      // Delegación para filtros, tarjetas y comparador
      document.addEventListener('click', function (e) {
        const filterBtn = e.target.closest('[data-cat-filter]');
        if (filterBtn) {
          State.setConceptFilter(filterBtn.getAttribute('data-cat-filter'));
          return;
        }

        if (e.target.closest('#concept-search-clear')) {
          const input = document.getElementById('concept-search-input');
          if (input) input.value = '';
          State.setConceptSearch('');
          return;
        }

        if (e.target.closest('#concepts-empty-reset')) {
          const input = document.getElementById('concept-search-input');
          if (input) input.value = '';
          State.setConceptFilter('all');
          State.setConceptSearch('');
          return;
        }

        if (e.target.closest('#concepts-flip-all-btn')) {
          State.togglePerspective();
          return;
        }

        const flipCardBtn = e.target.closest('[data-flip-card]');
        if (flipCardBtn) {
          const id = flipCardBtn.getAttribute('data-flip-card');
          const current = State.getCardMode(id);
          State.setCardMode(id, current === 'daily' ? 'electric' : 'daily');
          return;
        }

        const learnedBtn = e.target.closest('[data-toggle-learned]');
        if (learnedBtn) {
          State.toggleConceptLearned(learnedBtn.getAttribute('data-toggle-learned'));
          return;
        }

        const simPresetBtn = e.target.closest('[data-open-sim-preset]');
        if (simPresetBtn) {
          const cid = simPresetBtn.getAttribute('data-open-sim-preset');
          const forced = simPresetBtn.getAttribute('data-force-sim-mode') || (State.getCardMode(cid) === 'daily' ? 'hydraulic' : 'electric');
          self.launchSimulatorForConcept(cid, forced);
          return;
        }

        const simHydraulicBtn = e.target.closest('[data-open-sim-hydraulic]');
        if (simHydraulicBtn) {
          self.launchSimulatorForConcept(simHydraulicBtn.getAttribute('data-open-sim-hydraulic'), 'hydraulic');
          return;
        }

        const colBtn = e.target.closest('[data-analogy-col]');
        if (colBtn) {
          State.setAnalogyColumn(colBtn.getAttribute('data-analogy-col'));
          return;
        }

        const expandBtn = e.target.closest('[data-compare-expand]');
        if (expandBtn) {
          const cid = expandBtn.getAttribute('data-compare-expand');
          self.expandedCompareId = self.expandedCompareId === cid ? null : cid;
          self.renderComparatorView();
          return;
        }

        const jumpBtn = e.target.closest('[data-compare-jump]');
        if (jumpBtn) {
          const cid = jumpBtn.getAttribute('data-compare-jump');
          self.expandedCompareId = cid;
          self.renderComparatorView();
          const row = document.getElementById('compare-row-' + cid);
          if (row) row.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });

      // Buscador en vivo sin perder el foco del input
      document.addEventListener('input', function (e) {
        if (e.target && e.target.id === 'concept-search-input') {
          State.setConceptSearch(e.target.value);
        }
      });
    }
  };

  global.VoltioFacil = global.VoltioFacil || {};
  global.VoltioFacil.ConceptsView = ConceptsView;
})(window);
