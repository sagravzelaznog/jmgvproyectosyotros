/* ==========================================================================
   VoltioFácil — Módulo de 5 Micro-Retos Prácticos con Retroalimentación Instantánea
   ========================================================================== */
(function (global) {
  'use strict';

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

  const ChallengesView = {
    currentIndex: 0,
    answers: {},        // { challengeId: optionId }
    revealedHints: {},  // { challengeId: true }
    initialized: false,

    init: function () {
      if (this.initialized) return;
      this.initialized = true;

      this.render();
      this.bindEvents();

      const self = this;
      global.VoltioFacil.State.subscribe(function (_state, changeType) {
        if (['progress', 'tab'].includes(changeType)) {
          self.render();
        }
      });
    },

    render: function () {
      const container = document.getElementById('view-retos');
      if (!container) return;

      const challenges = global.VoltioFacil.CHALLENGES || [];
      if (challenges.length === 0) return;

      const State = global.VoltioFacil.State;
      const solvedMap = State.get().solvedChallenges || {};
      const solvedCount = Object.keys(solvedMap).length;
      const current = challenges[this.currentIndex] || challenges[0];
      const chosenId = this.answers[current.id] || null;
      const chosenOption = chosenId ? current.options.find(function (o) { return o.id === chosenId; }) : null;
      const showHint = Boolean(this.revealedHints[current.id]);
      const allSolved = solvedCount === challenges.length;

      const stepsHtml = challenges.map(function (ch, idx) {
        const isCurrent = idx === this.currentIndex;
        const isSolved = Boolean(solvedMap[ch.id]);
        const hasAttempt = Boolean(this.answers[ch.id]);

        let cls = 'bg-obsidian-950 border-slate-700 text-slate-300 hover:border-cyan-400/60';
        if (isSolved) {
          cls = 'bg-emerald-400/20 border-emerald-400/60 text-emerald-200';
        } else if (hasAttempt) {
          cls = 'bg-rose-400/15 border-rose-400/50 text-rose-200';
        }
        if (isCurrent) {
          cls += ' ring-2 ring-cyan-400';
        }

        return (
          '<button type="button" data-quiz-jump="' + idx + '" ' +
            'data-hint-title="Ir al Reto ' + ch.number + ': ' + escapeAttr(ch.tag) + '" ' +
            'data-hint-meaning="Estado: ' + (isSolved ? 'Resuelto correctamente.' : 'Pendiente por dominar.') + '" ' +
            'data-hint-action="Haz clic o toca para saltar directamente a este micro-reto." ' +
            'class="px-3 py-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 ' + cls + '">' +
            '<span>' + (isSolved ? '✓' : ch.number) + '</span>' +
            '<span class="hidden sm:inline">' + escapeHtml(ch.tag.split('·')[0].trim()) + '</span>' +
          '</button>'
        );
      }, this).join('');

      const optionsHtml = current.options.map(function (opt) {
        const isSelected = chosenId === opt.id;
        let btnStyle = 'bg-obsidian-950 border-slate-700 hover:border-cyan-400/70 text-slate-100';
        let badgeStyle = 'bg-slate-800 text-amber-300 border-slate-600';

        if (chosenId) {
          if (opt.correct) {
            btnStyle = 'bg-emerald-950/45 border-emerald-400/75 text-emerald-100';
            badgeStyle = 'bg-emerald-400 text-obsidian-950 border-emerald-300';
          } else if (isSelected && !opt.correct) {
            btnStyle = 'bg-rose-950/45 border-rose-400/75 text-rose-100';
            badgeStyle = 'bg-rose-400 text-obsidian-950 border-rose-300';
          } else {
            btnStyle = 'bg-obsidian-950/60 border-slate-800 text-slate-400';
          }
        }

        return (
          '<button type="button" data-quiz-option="' + opt.id + '" ' +
            'data-hint-title="Opción ' + opt.id.toUpperCase() + ' del Reto ' + current.number + '" ' +
            'data-hint-meaning="Posible explicación física para el escenario cotidiano planteado." ' +
            'data-hint-action="Haz clic o toca para elegir esta respuesta y comprobarla al instante." ' +
            'class="w-full text-left p-3.5 sm:p-4 rounded-2xl border transition flex items-start gap-3 ' + btnStyle + '">' +
            '<span class="w-7 h-7 rounded-lg border font-mono text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5 ' + badgeStyle + '">' +
              (chosenId && opt.correct ? '✓' : (isSelected && !opt.correct ? '✕' : opt.id.toUpperCase())) +
            '</span>' +
            '<span class="text-xs sm:text-sm leading-relaxed font-medium">' + escapeHtml(opt.label) + '</span>' +
          '</button>'
        );
      }).join('');

      const feedbackHtml = chosenOption
        ? (
          '<div class="rounded-2xl p-4 border space-y-3 vf-fade-in ' +
            (chosenOption.correct ? 'bg-emerald-950/35 border-emerald-400/60' : 'bg-rose-950/35 border-rose-400/60') + '">' +
            '<div class="flex items-start gap-2.5">' +
              '<span class="text-xl shrink-0" aria-hidden="true">' + (chosenOption.correct ? '🎉' : '🧭') + '</span>' +
              '<div class="space-y-1">' +
                '<div class="text-sm font-extrabold ' + (chosenOption.correct ? 'text-emerald-300' : 'text-rose-300') + '">' +
                  (chosenOption.correct ? '¡Respuesta correcta!' : 'Aún no — revisa esta pista física:') +
                '</div>' +
                '<p class="text-xs sm:text-sm text-slate-100 leading-relaxed">' + escapeHtml(chosenOption.feedback) + '</p>' +
              '</div>' +
            '</div>' +

            '<div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">' +
              '<button type="button" id="quiz-open-sim" ' +
                'data-hint-title="Comprobar Este Reto en el Simulador" ' +
                'data-hint-meaning="Carga exactamente los números de este caso en el laboratorio interactivo para verlo con tus propios ojos." ' +
                'data-hint-action="Haz clic o toca para abrir el Laboratorio con este escenario." ' +
                'class="px-3.5 py-2 rounded-xl bg-amber-400/15 border border-amber-400/45 hover:bg-amber-400/25 text-amber-200 text-xs font-bold transition">🧪 Verlo en el Simulador</button>' +

              '<div class="flex items-center gap-2">' +
                (!chosenOption.correct
                  ? '<button type="button" id="quiz-retry-current" ' +
                      'data-hint-title="Intentar Este Reto de Nuevo" ' +
                      'data-hint-meaning="Limpia tu selección en esta pregunta para volver a responder." ' +
                      'data-hint-action="Haz clic o toca para elegir otra opción." ' +
                      'class="px-3.5 py-2 rounded-xl bg-obsidian-900 border border-slate-600 hover:border-cyan-400 text-slate-200 text-xs font-bold transition">↺ Reintentar pregunta</button>'
                  : '') +

                (this.currentIndex < challenges.length - 1
                  ? '<button type="button" id="quiz-next-btn" ' +
                      'data-hint-title="Avanzar al Siguiente Micro-Reto" ' +
                      'data-hint-meaning="Pasa al reto #' + (current.number + 1) + ' de ' + challenges.length + '." ' +
                      'data-hint-action="Haz clic o toca para continuar." ' +
                      'class="px-4 py-2 rounded-xl bg-cyan-400 text-obsidian-950 hover:bg-cyan-300 text-xs font-extrabold transition">Siguiente Reto →</button>'
                  : '') +
              '</div>' +
            '</div>' +
          '</div>'
        )
        : '';

      const trophyBannerHtml = allSolved
        ? (
          '<div class="rounded-2xl bg-gradient-to-r from-emerald-500/20 via-cyan-500/20 to-amber-400/20 border border-emerald-400/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 vf-fade-in">' +
            '<div class="flex items-center gap-3">' +
              '<span class="text-3xl" aria-hidden="true">🏆</span>' +
              '<div>' +
                '<div class="text-sm sm:text-base font-extrabold text-white">¡5 de 5 Micro-Retos Dominados!</div>' +
                '<div class="text-xs text-emerald-200">Ya entiendes las bases esenciales de la electricidad cotidiana, la Ley de Ohm y la seguridad en el hogar.</div>' +
              '</div>' +
            '</div>' +
            '<button type="button" id="quiz-restart-all-banner" ' +
              'data-hint-title="Volver a Practicar los 5 Retos" ' +
              'data-hint-meaning="Reinicia el marcador de retos para repetir la práctica cuando gustes." ' +
              'data-hint-action="Haz clic o toca para comenzar una nueva ronda." ' +
              'class="px-3.5 py-2 rounded-xl bg-obsidian-950 border border-emerald-400/50 text-emerald-200 hover:bg-emerald-400/15 text-xs font-bold transition shrink-0">↺ Practicar de nuevo</button>' +
          '</div>'
        )
        : '';

      container.innerHTML =
        '<div class="space-y-5 vf-fade-in">' +
          trophyBannerHtml +

          '<!-- Encabezado y Marcador de Micro-Retos -->' +
          '<div class="rounded-2xl bg-obsidian-900 border border-slate-800 p-4 sm:p-5 space-y-4">' +
            '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">' +
              '<div>' +
                '<h2 class="text-lg sm:text-xl font-extrabold text-white">Micro-Retos Prácticos del Hogar</h2>' +
                '<p class="text-xs sm:text-sm text-slate-300 mt-0.5">Aplica tu intuición eléctrica en 5 escenarios reales con pista cotidiana y verificación al instante.</p>' +
              '</div>' +

              '<div class="flex items-center gap-2">' +
                '<span id="quiz-score-badge" tabindex="0" ' +
                  'data-hint-title="Marcador de Aciertos en Micro-Retos" ' +
                  'data-hint-meaning="Muestra cuántos de los 5 escenarios cotidianos has resuelto correctamente." ' +
                  'data-hint-action="Al completar los 5 retos desbloqueas el trofeo de dominio básico." ' +
                  'class="px-3 py-1.5 rounded-xl bg-emerald-400/15 border border-emerald-400/45 text-emerald-300 font-mono text-xs sm:text-sm font-extrabold cursor-help">⭐ Aciertos: ' + solvedCount + '/' + challenges.length + '</span>' +

                '<button type="button" id="quiz-restart-btn" ' +
                  'data-hint-title="Reiniciar Todos los Micro-Retos" ' +
                  'data-hint-meaning="Borra las respuestas elegidas en los 5 retos para volver a practicar desde el Reto 1." ' +
                  'data-hint-action="Haz clic o toca para reiniciar los 5 desafíos." ' +
                  'class="px-3 py-1.5 rounded-xl bg-obsidian-950 border border-slate-700 hover:border-rose-400/60 text-slate-300 hover:text-rose-200 text-xs font-bold transition">↺ Reiniciar</button>' +
              '</div>' +
            '</div>' +

            '<!-- Selector rápido de Retos 1 a 5 -->' +
            '<div class="flex flex-wrap items-center gap-2">' + stepsHtml + '</div>' +
          '</div>' +

          '<!-- Tarjeta del Reto Activo -->' +
          '<article class="rounded-2xl bg-obsidian-900 border border-slate-800 p-5 sm:p-6 space-y-5 shadow-xl">' +
            '<div class="flex items-start justify-between gap-3 flex-wrap">' +
              '<div class="flex items-center gap-3">' +
                '<span class="w-11 h-11 rounded-2xl bg-amber-400/15 border border-amber-400/40 flex items-center justify-center text-2xl shrink-0" aria-hidden="true">' + current.emoji + '</span>' +
                '<div>' +
                  '<div class="text-xs font-mono font-bold text-cyan-300">RETO ' + current.number + ' DE ' + challenges.length + ' · ' + escapeHtml(current.tag) + '</div>' +
                  '<h3 class="text-base sm:text-lg font-extrabold text-white mt-0.5 leading-snug">' + escapeHtml(current.scenario) + '</h3>' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<!-- Botón de Pista Cotidiana -->' +
            '<div class="space-y-2">' +
              '<button type="button" id="quiz-hint-btn" ' +
                'aria-expanded="' + String(showHint) + '" ' +
                'data-hint-title="Pista Basada en Analogía Cotidiana" ' +
                'data-hint-meaning="Muestra una ayuda intuitiva con agua, tráfico o el hogar sin regalarte directamente la respuesta." ' +
                'data-hint-action="Haz clic o toca si quieres un empujón antes de elegir tu respuesta." ' +
                'class="px-3.5 py-2 rounded-xl bg-cyan-400/10 border border-cyan-400/40 hover:bg-cyan-400/20 text-cyan-200 text-xs font-bold transition inline-flex items-center gap-2">' +
                '<span aria-hidden="true">💡</span>' +
                '<span>' + (showHint ? 'Ocultar pista cotidiana' : 'Ver pista cotidiana (Agua / Hogar)') + '</span>' +
              '</button>' +

              (showHint
                ? '<div class="p-3.5 rounded-xl bg-cyan-950/35 border border-cyan-400/35 text-xs sm:text-sm text-cyan-100 leading-relaxed vf-fade-in">' + escapeHtml(current.hintAnalogy) + '</div>'
                : '') +
            '</div>' +

            '<!-- Opciones de Respuesta -->' +
            '<div class="space-y-2.5">' + optionsHtml + '</div>' +

            '<!-- Retroalimentación Inmediata -->' +
            feedbackHtml +

            '<!-- Navegación Anterior / Siguiente -->' +
            '<div class="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">' +
              '<button type="button" id="quiz-prev-btn" aria-disabled="' + String(this.currentIndex === 0) + '" ' +
                'data-hint-title="Reto Anterior" ' +
                'data-hint-meaning="Regresa al micro-reto previo para repasarlo." ' +
                'data-hint-action="' + (this.currentIndex === 0 ? 'Ya estás en el primer reto.' : 'Haz clic o toca para retroceder un reto.') + '" ' +
                'class="px-3.5 py-2 rounded-xl bg-obsidian-950 border border-slate-700 text-xs font-bold transition ' + (this.currentIndex === 0 ? 'opacity-40 cursor-not-allowed text-slate-500' : 'text-slate-200 hover:border-cyan-400/60') + '">← Anterior</button>' +

              '<button type="button" id="quiz-next-footer-btn" aria-disabled="' + String(this.currentIndex >= challenges.length - 1) + '" ' +
                'data-hint-title="Siguiente Reto" ' +
                'data-hint-meaning="Avanza al próximo escenario cotidiano de electricidad." ' +
                'data-hint-action="' + (this.currentIndex >= challenges.length - 1 ? 'Ya estás en el último reto.' : 'Haz clic o toca para pasar al siguiente reto.') + '" ' +
                'class="px-3.5 py-2 rounded-xl bg-obsidian-950 border border-slate-700 text-xs font-bold transition ' + (this.currentIndex >= challenges.length - 1 ? 'opacity-40 cursor-not-allowed text-slate-500' : 'text-slate-200 hover:border-cyan-400/60') + '">Siguiente →</button>' +
            '</div>' +
          '</article>' +
        '</div>';

      global.VoltioFacil.Hints.auditCoverage();
    },

    bindEvents: function () {
      const self = this;
      const State = global.VoltioFacil.State;

      document.addEventListener('click', function (e) {
        const challenges = global.VoltioFacil.CHALLENGES || [];
        const current = challenges[self.currentIndex];
        if (!current) return;

        const jumpBtn = e.target.closest('[data-quiz-jump]');
        if (jumpBtn) {
          self.currentIndex = parseInt(jumpBtn.getAttribute('data-quiz-jump'), 10) || 0;
          self.render();
          return;
        }

        if (e.target.closest('#quiz-hint-btn')) {
          self.revealedHints[current.id] = !self.revealedHints[current.id];
          self.render();
          return;
        }

        const optBtn = e.target.closest('[data-quiz-option]');
        if (optBtn) {
          const optId = optBtn.getAttribute('data-quiz-option');
          self.answers[current.id] = optId;
          const opt = current.options.find(function (o) { return o.id === optId; });
          if (opt && opt.correct) {
            State.markChallengeSolved(current.id);
          } else {
            self.render();
          }
          return;
        }

        if (e.target.closest('#quiz-retry-current')) {
          delete self.answers[current.id];
          self.render();
          return;
        }

        if (e.target.closest('#quiz-next-btn') || e.target.closest('#quiz-next-footer-btn')) {
          if (self.currentIndex < challenges.length - 1) {
            self.currentIndex += 1;
            self.render();
          }
          return;
        }

        if (e.target.closest('#quiz-prev-btn')) {
          if (self.currentIndex > 0) {
            self.currentIndex -= 1;
            self.render();
          }
          return;
        }

        if (e.target.closest('#quiz-restart-btn') || e.target.closest('#quiz-restart-all-banner')) {
          self.answers = {};
          self.revealedHints = {};
          self.currentIndex = 0;
          State.recordFormativeAttempt();
          State.resetChallengesProgress();
          self.render();
          return;
        }

        if (e.target.closest('#quiz-open-sim')) {
          if (current.simPreset) {
            State.updateSimulator(Object.assign({ fuseBlown: false }, current.simPreset));
            State.setTab('simulador');
            global.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }
      });
    }
  };

  global.VoltioFacil = global.VoltioFacil || {};
  global.VoltioFacil.ChallengesView = ChallengesView;
})(window);
