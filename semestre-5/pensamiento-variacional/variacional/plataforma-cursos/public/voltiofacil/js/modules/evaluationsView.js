/* ==========================================================================
   VoltioFácil — Centro de Evaluaciones CONOCER (EC0050 E0147 · EC0301 E1024)
   1) Diagnóstica (5 min)
   2) Formativa (5 Micro-Retos Prácticos, 10 min, 3 intentos)
   3) Final Sumativa Aleatoria (10 de 12 reactivos mezclados, 15 min, 2 intentos + Dictamen)
   4) Evaluación de Satisfacción del Curso (6 dimensiones + comentarios)
   ========================================================================== */
(function (global) {
  'use strict';

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function escAttr(str) {
    return esc(str).replace(/"/g, '&quot;');
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function formatTimer(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  }

  const EvaluationsView = {
    initialized: false,
    diagDraft: {},
    satDraft: {},
    satCommentDraft: '',

    // Sesión activa del examen final aleatorio
    finalSession: null, // { questions, answers, remainingSec, startedAt, submitted, result }
    timerId: null,

    init: function () {
      if (this.initialized) return;
      this.initialized = true;

      const savedSat = global.VoltioFacil.State.get().evaluations.satisfaction;
      if (savedSat && savedSat.ratings) {
        this.satDraft = Object.assign({}, savedSat.ratings);
        this.satCommentDraft = savedSat.comments || '';
      }

      this.render();
      this.bindEvents();

      const self = this;
      global.VoltioFacil.State.subscribe(function (_state, changeType) {
        if (['evaluations', 'progress', 'profile', 'tab'].includes(changeType)) {
          self.render();
        }
      });
    },

    stopTimer: function () {
      if (this.timerId) {
        clearInterval(this.timerId);
        this.timerId = null;
      }
    },

    startFinalExamSession: function () {
      const C = global.VoltioFacil.CONOCER;
      const picked = shuffleArray(C.finalQuestionBank).slice(0, 10).map(function (q) {
        return Object.assign({}, q, {
          options: shuffleArray(q.options)
        });
      });

      this.stopTimer();
      this.finalSession = {
        questions: picked,
        answers: {},
        remainingSec: 15 * 60,
        startedAt: Date.now(),
        submitted: false,
        result: null
      };

      const self = this;
      this.timerId = setInterval(function () {
        if (!self.finalSession || self.finalSession.submitted) {
          self.stopTimer();
          return;
        }
        self.finalSession.remainingSec -= 1;
        const badge = document.getElementById('eval-final-timer');
        if (badge) badge.textContent = '⏱️ ' + formatTimer(self.finalSession.remainingSec);
        if (self.finalSession.remainingSec <= 0) {
          self.submitFinalExam();
        }
      }, 1000);

      this.render();
    },

    submitFinalExam: function () {
      if (!this.finalSession || this.finalSession.submitted) return;
      this.stopTimer();

      const qs = this.finalSession.questions;
      const ans = this.finalSession.answers;
      let score = 0;
      qs.forEach(function (q) {
        if (ans[q.id] === q.correct) score += 1;
      });
      const durationSec = Math.round((Date.now() - this.finalSession.startedAt) / 1000);
      const percent = Math.round((score / qs.length) * 100);

      this.finalSession.submitted = true;
      this.finalSession.result = {
        score: score,
        total: qs.length,
        percent: percent,
        passed: percent >= 80,
        durationSec: durationSec
      };

      global.VoltioFacil.State.saveFinalExamAttempt(score, qs.length, { durationSec: durationSec });
      this.render();
    },

    renderInstrumentHeader: function (title, badge, timeText, attemptsText, instructions) {
      const state = global.VoltioFacil.State.get();
      return (
        '<div class="p-4 rounded-2xl bg-obsidian-950 border border-slate-800 space-y-3">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<div>' +
              '<span class="px-2 py-0.5 rounded-md bg-cyan-400/15 border border-cyan-400/40 text-cyan-300 text-[11px] font-bold">' + esc(badge) + '</span>' +
              '<h3 class="text-base sm:text-lg font-extrabold text-white mt-1">' + esc(title) + '</h3>' +
            '</div>' +
            '<div class="flex flex-wrap gap-2 text-[11px] font-mono">' +
              '<span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-amber-300">⏱️ ' + esc(timeText) + '</span>' +
              '<span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-emerald-300">🔁 ' + esc(attemptsText) + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] text-slate-300 border-t border-slate-800 pt-2.5">' +
            '<div><strong class="text-slate-400">Curso:</strong> VoltioFácil (Electricidad Básica)</div>' +
            '<div><strong class="text-slate-400">Participante:</strong> <span class="text-amber-300">' + esc(state.profile.name) + '</span></div>' +
            '<div><strong class="text-slate-400">Tutor / Medio:</strong> ' + esc(state.docenteMeta.instructor) + ' · Web interactiva</div>' +
          '</div>' +
          '<p class="text-xs text-slate-300 leading-relaxed bg-obsidian-900/90 p-2.5 rounded-xl border border-slate-800"><strong class="text-cyan-300">Instrucciones:</strong> ' + esc(instructions) + '</p>' +
        '</div>'
      );
    },

    renderDiagnosticTab: function () {
      const C = global.VoltioFacil.CONOCER;
      const diag = global.VoltioFacil.State.get().evaluations.diagnostic;
      const self = this;

      const qsHtml = C.diagnosticQuestions.map(function (q, idx) {
        const chosen = diag.completed ? diag.answers[q.id] : self.diagDraft[q.id];
        return (
          '<div class="p-4 rounded-2xl bg-obsidian-950 border border-slate-800 space-y-2.5">' +
            '<div class="text-xs font-mono text-amber-300 font-bold">Reactivo ' + (idx + 1) + ' de ' + C.diagnosticQuestions.length + ' · ' + esc(q.topic) + '</div>' +
            '<div class="text-sm font-bold text-white">' + esc(q.text) + '</div>' +
            '<div class="space-y-1.5">' +
              q.options.map(function (opt) {
                const isSelected = chosen === opt.id;
                let cls = 'bg-obsidian-900 border-slate-700 hover:border-cyan-400/60 text-slate-200';
                if (diag.completed) {
                  if (opt.id === q.correct) cls = 'bg-emerald-950/45 border-emerald-400/70 text-emerald-100';
                  else if (isSelected) cls = 'bg-rose-950/45 border-rose-400/70 text-rose-100';
                } else if (isSelected) {
                  cls = 'bg-cyan-400/20 border-cyan-400 text-white';
                }
                return (
                  '<button type="button" data-diag-q="' + q.id + '" data-diag-opt="' + opt.id + '" ' +
                    'data-hint-title="Opción ' + opt.id.toUpperCase() + ' · Diagnóstico #' + (idx + 1) + '" ' +
                    'data-hint-meaning="Selecciona esta respuesta para medir tu punto de partida en ' + escAttr(q.topic) + '." ' +
                    'data-hint-action="Haz clic o toca para elegir esta opción." ' +
                    'class="w-full text-left px-3 py-2.5 rounded-xl border text-xs sm:text-sm transition flex items-start gap-2.5 ' + cls + '">' +
                    '<span class="font-mono font-bold text-amber-300">' + opt.id.toUpperCase() + ')</span>' +
                    '<span>' + esc(opt.text) + '</span>' +
                  '</button>'
                );
              }).join('') +
            '</div>' +
            (diag.completed
              ? '<div class="p-2.5 rounded-xl bg-cyan-950/30 border border-cyan-400/30 text-xs text-cyan-100"><strong>Retroalimentación:</strong> ' + esc(q.feedback) + '</div>'
              : '') +
          '</div>'
        );
      }).join('');

      return (
        '<div class="space-y-4 vf-fade-in">' +
          this.renderInstrumentHeader(
            'Evaluación Diagnóstica (Conocimientos Previos)',
            'EC0050 E0147 · Sin penalización',
            'Tiempo estimado: 5 min',
            'Diagnóstico inicial',
            'Responde los 5 reactivos según lo que ya sabes hoy. No afecta negativamente tu calificación: sirve para orientar tu ruta y entregar retroalimentación inmediata al finalizar.'
          ) +
          (diag.completed
            ? '<div class="p-4 rounded-2xl bg-emerald-950/35 border border-emerald-400/50 flex flex-wrap items-center justify-between gap-3">' +
                '<div class="text-xs sm:text-sm text-emerald-100"><strong>✅ Diagnóstico completado el ' + esc(diag.completedAt) + ':</strong> obtuviste <strong class="font-mono text-amber-300">' + diag.score + '/' + diag.total + '</strong> aciertos iniciales.</div>' +
                '<button type="button" id="eval-diag-redo" ' +
                  'data-hint-title="Repetir Evaluación Diagnóstica" ' +
                  'data-hint-meaning="Permite volver a contestar el diagnóstico inicial para repasar." ' +
                  'data-hint-action="Haz clic o toca para limpiar tus respuestas diagnósticas." ' +
                  'class="px-3 py-1.5 rounded-xl bg-obsidian-950 border border-slate-700 hover:border-cyan-400 text-xs font-bold text-slate-200">↺ Contestar de nuevo</button>' +
              '</div>'
            : '') +
          '<div class="space-y-3">' + qsHtml + '</div>' +
          (!diag.completed
            ? '<div class="flex justify-end">' +
                '<button type="button" id="eval-diag-submit" ' +
                  'data-hint-title="Finalizar Evaluación Diagnóstica" ' +
                  'data-hint-meaning="Registra tu línea base inicial y muestra la retroalimentación inmediata de los 5 reactivos." ' +
                  'data-hint-action="Haz clic o toca cuando hayas respondido los 5 reactivos." ' +
                  'class="px-5 py-2.5 rounded-xl bg-emerald-400 text-obsidian-950 hover:bg-emerald-300 text-xs sm:text-sm font-extrabold transition shadow-neon-emerald">Enviar Diagnóstico y Ver Retroalimentación</button>' +
              '</div>'
            : '') +
        '</div>'
      );
    },

    renderFormativeTab: function () {
      const f = global.VoltioFacil.State.get().evaluations.formative;
      const stats = global.VoltioFacil.State.getProgressStats();
      return (
        '<div class="space-y-4 vf-fade-in">' +
          this.renderInstrumentHeader(
            'Evaluación Formativa por Unidades (5 Micro-Retos Prácticos)',
            'EC0050 E0147 · Valor 30% en acreditación',
            'Tiempo recomendado: 10 min',
            'Intentos usados: ' + Math.max(f.attemptsUsed, stats.solved > 0 ? 1 : 0) + ' / ' + f.maxAttempts,
            'Resuelve los 5 escenarios cotidianos (Unidades 1, 2 y 3). Recibirás retroalimentación inmediata en cada opción, pistas de agua/hogar y enlace directo para comprobarlo en el Simulador.'
          ) +
          '<div id="view-retos"></div>' +
        '</div>'
      );
    },

    renderFinalTab: function () {
      const state = global.VoltioFacil.State.get();
      const fe = state.evaluations.finalExam;
      const stats = global.VoltioFacil.State.getProgressStats();
      const sess = this.finalSession;
      const remainingAttempts = Math.max(0, fe.maxAttempts - fe.attemptsUsed);

      let contentHtml = '';

      if (!sess) {
        const historyHtml = fe.history.length > 0
          ? '<div class="space-y-2 pt-2 border-t border-slate-800">' +
              '<div class="text-xs font-bold text-slate-300">Historial de intentos registrados:</div>' +
              fe.history.map(function (h) {
                return '<div class="p-2.5 rounded-xl bg-obsidian-900 border border-slate-800 flex items-center justify-between text-xs">' +
                  '<span>Intento #' + h.attempt + ' · <span class="font-mono text-slate-400">' + esc(h.date) + '</span></span>' +
                  '<span class="font-mono font-extrabold ' + (h.passed ? 'text-emerald-300' : 'text-amber-300') + '">' + h.score + '/' + h.total + ' (' + h.percent + '%) · ' + (h.passed ? 'ACREDITADO' : 'NO ACREDITADO') + '</span>' +
                '</div>';
              }).join('') +
            '</div>'
          : '';

        contentHtml =
          '<div class="p-5 rounded-2xl bg-obsidian-950 border border-slate-800 space-y-4">' +
            '<div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">' +
              '<div class="p-3 rounded-xl bg-obsidian-900 border border-slate-800"><div class="text-slate-400">Banco aleatorio</div><div class="text-sm font-extrabold text-white mt-0.5">10 reactivos de 12 (mezclados)</div></div>' +
              '<div class="p-3 rounded-xl bg-obsidian-900 border border-slate-800"><div class="text-slate-400">Mejor calificación</div><div class="text-sm font-mono font-extrabold text-amber-300 mt-0.5">' + fe.bestPercent + '% (' + fe.bestScore + '/10)</div></div>' +
              '<div class="p-3 rounded-xl bg-obsidian-900 border border-slate-800"><div class="text-slate-400">Dictamen actual (EC0019)</div><div class="text-sm font-extrabold mt-0.5 ' + (fe.passed ? 'text-emerald-300' : 'text-cyan-300') + '">' + (fe.passed ? 'COMPETENTE (≥80%)' : 'PENDIENTE DE ACREDITACIÓN') + '</div></div>' +
            '</div>' +

            historyHtml +

            '<div class="flex flex-wrap items-center justify-between gap-3 pt-2">' +
              '<span class="text-xs text-slate-400">Intentos disponibles: <strong class="text-white font-mono">' + remainingAttempts + ' de ' + fe.maxAttempts + '</strong> · Calificación mínima aprobatoria: <strong class="text-emerald-300">80%</strong>.</span>' +
              '<div class="flex items-center gap-2">' +
                (remainingAttempts > 0
                  ? '<button type="button" id="eval-final-start" ' +
                      'data-hint-title="Iniciar Evaluación Final Aleatoria (EC0050)" ' +
                      'data-hint-meaning="Genera un examen de 10 reactivos aleatorios (10 pts cada uno) con cronómetro de 15 minutos y retroalimentación al entregar." ' +
                      'data-hint-action="Haz clic o toca cuando estés listo para iniciar tu intento." ' +
                      'class="px-5 py-2.5 rounded-xl bg-amber-400 text-obsidian-950 hover:bg-amber-300 text-xs sm:text-sm font-extrabold transition shadow-neon-amber">🚀 Iniciar Evaluación Final (15 min)</button>'
                  : '<button type="button" id="eval-final-unlock" ' +
                      'data-hint-title="Solicitar Intento Extra de Práctica" ' +
                      'data-hint-meaning="Ya utilizaste los 2 intentos reglamentarios; puedes habilitar un intento de reforzamiento para seguir practicando." ' +
                      'data-hint-action="Haz clic o toca para generar un examen de práctica aleatorio." ' +
                      'class="px-4 py-2 rounded-xl bg-cyan-400/20 border border-cyan-400/50 text-cyan-200 hover:bg-cyan-400/30 text-xs font-bold transition">🔁 Práctica Aleatoria Adicional</button>') +
              '</div>' +
            '</div>' +
          '</div>';
      } else {
        const res = sess.result;
        const qsHtml = sess.questions.map(function (q, idx) {
          const chosen = sess.answers[q.id];
          return (
            '<div class="p-4 rounded-2xl bg-obsidian-950 border border-slate-800 space-y-2.5">' +
              '<div class="flex items-center justify-between text-xs font-mono">' +
                '<span class="text-cyan-300 font-bold">Pregunta ' + (idx + 1) + ' / ' + sess.questions.length + ' · ' + esc(q.unit) + '</span>' +
                '<span class="text-amber-300">Valor: ' + q.weight + ' pts</span>' +
              '</div>' +
              '<div class="text-sm font-bold text-white">' + esc(q.text) + '</div>' +
              '<div class="space-y-1.5">' +
                q.options.map(function (opt, oIdx) {
                  const letter = ['A', 'B', 'C'][oIdx] || opt.id.toUpperCase();
                  const isSelected = chosen === opt.id;
                  let cls = 'bg-obsidian-900 border-slate-700 hover:border-cyan-400/60 text-slate-200';
                  if (sess.submitted) {
                    if (opt.id === q.correct) cls = 'bg-emerald-950/45 border-emerald-400/75 text-emerald-100';
                    else if (isSelected) cls = 'bg-rose-950/45 border-rose-400/75 text-rose-100';
                  } else if (isSelected) {
                    cls = 'bg-amber-400/20 border-amber-400 text-white';
                  }
                  return (
                    '<button type="button" data-final-q="' + q.id + '" data-final-opt="' + opt.id + '" ' +
                      'data-hint-title="Opción ' + letter + ' · Pregunta ' + (idx + 1) + '" ' +
                      'data-hint-meaning="Respuesta candidata de la evaluación final sumativa (' + q.weight + ' puntos)." ' +
                      'data-hint-action="' + (sess.submitted ? 'Evaluación ya entregada; revisa la retroalimentación.' : 'Haz clic o toca para seleccionar esta respuesta.') + '" ' +
                      'class="w-full text-left px-3 py-2.5 rounded-xl border text-xs sm:text-sm transition flex items-start gap-2.5 ' + cls + '">' +
                      '<span class="font-mono font-bold text-amber-300">' + letter + ')</span>' +
                      '<span>' + esc(opt.text) + '</span>' +
                    '</button>'
                  );
                }).join('') +
              '</div>' +
              (sess.submitted
                ? '<div class="p-2.5 rounded-xl bg-cyan-950/35 border border-cyan-400/30 text-xs text-cyan-100"><strong>Retroalimentación y respuesta esperada:</strong> ' + esc(q.feedback) + '</div>'
                : '') +
            '</div>'
          );
        }).join('');

        contentHtml =
          '<div class="space-y-4">' +
            '<div class="sticky top-16 z-20 p-3.5 rounded-2xl bg-obsidian-900 border border-cyan-400/50 flex flex-wrap items-center justify-between gap-3 shadow-xl">' +
              '<div class="flex items-center gap-3">' +
                '<span id="eval-final-timer" class="px-3 py-1 rounded-xl bg-obsidian-950 border border-amber-400/50 font-mono text-sm font-extrabold text-amber-300">⏱️ ' + formatTimer(sess.remainingSec) + '</span>' +
                '<span class="text-xs text-slate-300">Respondidas: <strong class="text-white font-mono">' + Object.keys(sess.answers).length + '/' + sess.questions.length + '</strong></span>' +
              '</div>' +
              (!sess.submitted
                ? '<button type="button" id="eval-final-submit" ' +
                    'data-hint-title="Entregar Evaluación Final" ' +
                    'data-hint-meaning="Califica tus 10 reactivos, registra el intento y emite tu Dictamen de Evaluación CONOCER." ' +
                    'data-hint-action="Haz clic o toca para finalizar y ver tu calificación." ' +
                    'class="px-4 py-2 rounded-xl bg-emerald-400 text-obsidian-950 hover:bg-emerald-300 text-xs font-extrabold transition">Entregar Evaluación Final</button>'
                : '<button type="button" id="eval-final-close" ' +
                    'data-hint-title="Volver al Resumen de Evaluación Final" ' +
                    'data-hint-meaning="Regresa a la portada del examen final para ver tu historial y dictamen." ' +
                    'data-hint-action="Haz clic o toca para cerrar esta revisión." ' +
                    'class="px-4 py-2 rounded-xl bg-cyan-400 text-obsidian-950 hover:bg-cyan-300 text-xs font-extrabold transition">Ver Resumen y Dictamen</button>') +
            '</div>' +

            (res
              ? '<div class="p-4 rounded-2xl border space-y-2 ' + (res.passed ? 'bg-emerald-950/40 border-emerald-400/65' : 'bg-amber-950/35 border-amber-400/60') + '">' +
                  '<div class="text-base font-extrabold ' + (res.passed ? 'text-emerald-300' : 'text-amber-300') + '">' +
                    (res.passed ? '🏆 DICTAMEN: COMPETENTE / ACREDITADO' : '🧭 DICTAMEN: TODAVÍA NO COMPETENTE (Requiere ≥ 80%)') +
                  '</div>' +
                  '<p class="text-xs sm:text-sm text-slate-100">Calificación obtenida: <strong class="font-mono">' + res.score + '/' + res.total + ' (' + res.percent + '%)</strong> · Calificación global ponderada del curso: <strong class="font-mono text-cyan-300">' + stats.finalGrade + '/100</strong>.</p>' +
                '</div>'
              : '') +

            '<div class="space-y-3">' + qsHtml + '</div>' +
          '</div>';
      }

      return (
        '<div class="space-y-4 vf-fade-in">' +
          this.renderInstrumentHeader(
            'Evaluación Final Sumativa con Combinación Aleatoria',
            'EC0050 E0147 · Valor 40% · Acreditación ≥ 80%',
            'Tiempo límite: 15 min',
            'Intentos permitidos: ' + fe.maxAttempts + ' (usados: ' + fe.attemptsUsed + ')',
            'Evalúa las 3 unidades y los 10 conceptos del curso. En cada intento se seleccionan 10 reactivos al azar del banco de 12 con opciones mezcladas. Al finalizar recibirás retroalimentación completa y Dictamen.'
          ) +
          contentHtml +
        '</div>'
      );
    },

    renderSatisfactionTab: function () {
      const C = global.VoltioFacil.CONOCER;
      const sat = global.VoltioFacil.State.get().evaluations.satisfaction;
      const self = this;

      const itemsHtml = C.satisfactionItems.map(function (item, idx) {
        const val = self.satDraft[item.id] || (sat.ratings && sat.ratings[item.id]) || 0;
        return (
          '<div class="p-4 rounded-2xl bg-obsidian-950 border border-slate-800 space-y-2.5">' +
            '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">' +
              '<div>' +
                '<div class="text-xs font-bold text-cyan-300">' + (idx + 1) + '. ' + esc(item.dimension) + '</div>' +
                '<p class="text-xs sm:text-sm text-slate-200 mt-0.5">' + esc(item.prompt) + '</p>' +
              '</div>' +
              '<div class="flex items-center gap-1.5 shrink-0" role="group" aria-label="Escala 1 a 5 para ' + escAttr(item.dimension) + '">' +
                [1, 2, 3, 4, 5].map(function (n) {
                  const labels = ['', 'Muy insatisfecho', 'Insatisfecho', 'Regular', 'Satisfecho', 'Muy satisfecho'];
                  const active = val === n;
                  return (
                    '<button type="button" data-sat-id="' + item.id + '" data-sat-val="' + n + '" ' +
                      'data-hint-title="Calificación ' + n + ' / 5 (' + labels[n] + ')" ' +
                      'data-hint-meaning="Evalúa la dimensión: ' + escAttr(item.dimension) + '." ' +
                      'data-hint-action="Haz clic o toca para asignar ' + n + ' de 5 puntos." ' +
                      'class="w-9 h-9 rounded-xl border font-mono text-xs font-extrabold transition ' +
                        (active ? 'bg-amber-400 text-obsidian-950 border-amber-300 shadow-neon-amber' : 'bg-obsidian-900 border-slate-700 text-slate-300 hover:border-cyan-400') + '">' + n + '</button>'
                  );
                }).join('') +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      const vals = Object.values(sat.ratings || {}).filter(Boolean);
      const avg = vals.length > 0 ? (vals.reduce(function (a, b) { return a + b; }, 0) / vals.length).toFixed(1) : null;

      return (
        '<div class="space-y-4 vf-fade-in">' +
          this.renderInstrumentHeader(
            'Evaluación de Satisfacción del Curso (EC0050 · EC0301)',
            'EC0050 E0147 · EC0301 E1024',
            'Tiempo estimado: 3 min',
            'Escala 1 a 5',
            'Califica del 1 (Muy insatisfecho) al 5 (Muy satisfecho) las características del evento, objetivos/contenido, usabilidad, comunicación, materiales didácticos y desempeño del tutor, y agrega tus comentarios.'
          ) +
          (sat.completed
            ? '<div class="p-3.5 rounded-2xl bg-emerald-950/35 border border-emerald-400/50 text-xs sm:text-sm text-emerald-100">✅ Encuesta de satisfacción registrada el <strong class="font-mono">' + esc(sat.completedAt) + '</strong> · Promedio de satisfacción: <strong class="font-mono text-amber-300">' + (avg || '5.0') + ' / 5.0</strong>.</div>'
            : '') +
          '<div class="space-y-2.5">' + itemsHtml + '</div>' +
          '<div class="p-4 rounded-2xl bg-obsidian-950 border border-slate-800 space-y-2">' +
            '<label for="eval-sat-comments" class="text-xs font-bold text-amber-300">Comentarios, sugerencias de mejora y observaciones generales:</label>' +
            '<textarea id="eval-sat-comments" rows="3" placeholder="¿Qué fue lo que más te gustó de VoltioFácil? ¿Qué mejorarías?" ' +
              'data-hint-title="Comentarios de Satisfacción del Curso" ' +
              'data-hint-meaning="Espacio normativo EC0050/EC0301 para registrar tus sugerencias abiertas sobre el curso y el tutor." ' +
              'data-hint-action="Escribe tus observaciones y pulsa Guardar Evaluación de Satisfacción." ' +
              'class="w-full px-3 py-2 rounded-xl bg-obsidian-900 border border-slate-700 text-xs sm:text-sm text-white placeholder-slate-400">' + esc(this.satCommentDraft) + '</textarea>' +
            '<div class="flex justify-end pt-1">' +
              '<button type="button" id="eval-sat-submit" ' +
                'data-hint-title="Guardar Evaluación de Satisfacción" ' +
                'data-hint-meaning="Registra tu encuesta de satisfacción en tu expediente CONOCER (+10% de progreso de cierre)." ' +
                'data-hint-action="Haz clic o toca para guardar tus calificaciones y comentarios." ' +
                'class="px-5 py-2.5 rounded-xl bg-emerald-400 text-obsidian-950 hover:bg-emerald-300 text-xs sm:text-sm font-extrabold transition shadow-neon-emerald">Guardar Evaluación de Satisfacción</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    },

    render: function () {
      const container = document.getElementById('view-evaluaciones');
      if (!container) return;

      const State = global.VoltioFacil.State;
      const state = State.get();
      const stats = State.getProgressStats();
      const sub = state.evaluations.activeSubTab || 'diagnostica';

      const subTabs = [
        { id: 'diagnostica', icon: '🩺', label: '1. Diagnóstica', done: stats.diagDone, meaning: 'Cuestionario inicial de 5 reactivos para identificar saberes previos (EC0050).' },
        { id: 'formativa', icon: '🏆', label: '2. Formativa (5 Retos)', done: stats.solved === 5, meaning: '5 Micro-Retos prácticos por unidad con pistas cotidianas, 3 intentos y simulador.' },
        { id: 'final', icon: '🎓', label: '3. Final Aleatoria', done: stats.finalPassed, meaning: 'Examen sumativo de 10 reactivos aleatorios, cronómetro 15 min, 2 intentos y Dictamen.' },
        { id: 'satisfaccion', icon: '⭐', label: '4. Satisfacción', done: stats.satDone, meaning: 'Encuesta de calidad en 6 dimensiones normativas y comentarios (EC0050/EC0301).' }
      ];

      const tabsHtml = subTabs.map(function (t) {
        const active = sub === t.id;
        return (
          '<button type="button" data-eval-subtab="' + t.id + '" ' +
            'data-hint-title="Evaluación CONOCER: ' + escAttr(t.label) + '" ' +
            'data-hint-meaning="' + escAttr(t.meaning) + '" ' +
            'data-hint-action="Haz clic o toca para abrir este instrumento de evaluación." ' +
            'class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition flex items-center gap-2 ' +
              (active ? 'bg-cyan-400 text-obsidian-950 border-cyan-300 shadow-neon-cyan' : 'bg-obsidian-950 border-slate-700 text-slate-300 hover:border-cyan-400/50') + '">' +
            '<span aria-hidden="true">' + t.icon + '</span>' +
            '<span>' + esc(t.label) + '</span>' +
            (t.done ? '<span class="px-1.5 py-0.5 rounded bg-emerald-400/20 text-emerald-300 text-[10px]">✓</span>' : '') +
          '</button>'
        );
      }).join('');

      let inner = '';
      if (sub === 'diagnostica') inner = this.renderDiagnosticTab();
      else if (sub === 'formativa') inner = this.renderFormativeTab();
      else if (sub === 'final') inner = this.renderFinalTab();
      else inner = this.renderSatisfactionTab();

      container.innerHTML =
        '<div class="space-y-5 vf-fade-in">' +
          '<div class="rounded-2xl bg-obsidian-900 border border-slate-800 p-4 sm:p-5 space-y-4">' +
            '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">' +
              '<div>' +
                '<span class="px-2.5 py-0.5 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs font-bold">EC0050 E0147 · EC0301 E1024 · 4 Instrumentos Obligatorios</span>' +
                '<h2 class="text-lg sm:text-xl font-extrabold text-white mt-1.5">Centro de Evaluaciones y Acreditación</h2>' +
              '</div>' +
              '<div tabindex="0" ' +
                'data-hint-title="Calificación Global Ponderada" ' +
                'data-hint-meaning="20% Conceptos + 30% Formativa + 40% Final + 10% Encuadre/Satisfacción. Se acredita con ≥ 80/100 y Final aprobada." ' +
                'data-hint-action="Consulta tu Dictamen detallado en el Panel Docente." ' +
                'class="px-3.5 py-2 rounded-xl bg-obsidian-950 border border-emerald-400/40 font-mono text-xs sm:text-sm font-extrabold text-emerald-300 cursor-help">' +
                'Calificación global: ' + stats.finalGrade + '/100' +
              '</div>' +
            '</div>' +
            '<div class="flex flex-wrap gap-2">' + tabsHtml + '</div>' +
          '</div>' +

          '<div class="rounded-2xl bg-obsidian-900 border border-slate-800 p-4 sm:p-5">' +
            inner +
          '</div>' +
        '</div>';

      // Si estamos en Formativa, montamos la vista de los 5 Micro-Retos dentro de #view-retos
      if (sub === 'formativa' && global.VoltioFacil.ChallengesView) {
        global.VoltioFacil.ChallengesView.render();
      }

      global.VoltioFacil.Hints.auditCoverage();
    },

    bindEvents: function () {
      const self = this;
      const State = global.VoltioFacil.State;
      const C = global.VoltioFacil.CONOCER;

      document.addEventListener('click', function (e) {
        const subBtn = e.target.closest('[data-eval-subtab]');
        if (subBtn) {
          State.setEvalSubTab(subBtn.getAttribute('data-eval-subtab'));
          return;
        }

        // Diagnóstica
        const diagOpt = e.target.closest('[data-diag-q]');
        if (diagOpt && !State.get().evaluations.diagnostic.completed) {
          self.diagDraft[diagOpt.getAttribute('data-diag-q')] = diagOpt.getAttribute('data-diag-opt');
          self.render();
          return;
        }
        if (e.target.closest('#eval-diag-submit')) {
          let score = 0;
          C.diagnosticQuestions.forEach(function (q) {
            if (self.diagDraft[q.id] === q.correct) score += 1;
          });
          State.saveDiagnostic(score, C.diagnosticQuestions.length, Object.assign({}, self.diagDraft));
          return;
        }
        if (e.target.closest('#eval-diag-redo')) {
          self.diagDraft = {};
          const st = State.get();
          st.evaluations.diagnostic.completed = false;
          self.render();
          return;
        }

        // Final Aleatoria
        if (e.target.closest('#eval-final-start') || e.target.closest('#eval-final-unlock')) {
          self.startFinalExamSession();
          return;
        }
        const finalOpt = e.target.closest('[data-final-q]');
        if (finalOpt && self.finalSession && !self.finalSession.submitted) {
          self.finalSession.answers[finalOpt.getAttribute('data-final-q')] = finalOpt.getAttribute('data-final-opt');
          self.render();
          return;
        }
        if (e.target.closest('#eval-final-submit')) {
          self.submitFinalExam();
          return;
        }
        if (e.target.closest('#eval-final-close')) {
          self.finalSession = null;
          self.render();
          return;
        }

        // Satisfacción
        const satBtn = e.target.closest('[data-sat-id]');
        if (satBtn) {
          self.satDraft[satBtn.getAttribute('data-sat-id')] = parseInt(satBtn.getAttribute('data-sat-val'), 10);
          self.render();
          return;
        }
        if (e.target.closest('#eval-sat-submit')) {
          const ta = document.getElementById('eval-sat-comments');
          self.satCommentDraft = ta ? ta.value : self.satCommentDraft;
          // Asegurar valor por defecto 5 en dimensiones no tocadas si el usuario envía rápido, o guardar lo elegido
          const ratings = {};
          C.satisfactionItems.forEach(function (it) {
            ratings[it.id] = self.satDraft[it.id] || 5;
          });
          self.satDraft = ratings;
          State.saveSatisfaction(ratings, self.satCommentDraft);
        }
      });

      document.addEventListener('input', function (e) {
        if (e.target && e.target.id === 'eval-sat-comments') {
          self.satCommentDraft = e.target.value;
        }
      });
    }
  };

  global.VoltioFacil = global.VoltioFacil || {};
  global.VoltioFacil.EvaluationsView = EvaluationsView;
})(window);
