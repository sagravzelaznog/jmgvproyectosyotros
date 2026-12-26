/* ==========================================================================
   VoltioFácil — Panel Docente / Tutor CONOCER (EC0301 · EC0019 · EC0336)
   Carta Descriptiva, Manual del Participante, Manual del Instructor,
   Instrumentos con Clave de Respuestas, e Informes de Tutoría y Asesoría.
   Imprimible a PDF y exportable a Expediente JSON con 100% Hints.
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

  const DocenteView = {
    activeDocTab: 'carta', // 'carta' | 'manual_part' | 'manual_inst' | 'claves' | 'informes'
    initialized: false,

    init: function () {
      if (this.initialized) return;
      this.initialized = true;

      this.render();
      this.bindEvents();

      const self = this;
      global.VoltioFacil.State.subscribe(function (_state, changeType) {
        if (['progress', 'tutoring', 'evaluations', 'profile', 'tab'].includes(changeType)) {
          self.render();
        }
      });
    },

    renderCartaDescriptiva: function () {
      const C = global.VoltioFacil.CONOCER;
      const state = global.VoltioFacil.State.get();
      const m = state.docenteMeta;

      return (
        '<div class="space-y-4 vf-print-section vf-fade-in">' +
          '<div class="border-b border-slate-700 pb-3">' +
            '<div class="text-xs font-mono text-amber-300 font-bold">EC0301 (E1023) · FORMATO DE CARTA DESCRIPTIVA</div>' +
            '<h3 class="text-lg font-extrabold text-white mt-0.5">' + esc(C.coursePlan.courseName) + '</h3>' +
            '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs text-slate-300 mt-2">' +
              '<div><strong>Diseñador:</strong> ' + esc(m.designer) + '</div>' +
              '<div><strong>Instructor / Tutor:</strong> ' + esc(m.instructor) + '</div>' +
              '<div><strong>Fechas:</strong> ' + esc(m.dates) + '</div>' +
              '<div><strong>Participantes:</strong> ' + esc(m.groupSize) + '</div>' +
              '<div><strong>Modalidad:</strong> ' + esc(m.modality) + '</div>' +
              '<div><strong>Requisitos de ingreso:</strong> ' + esc(C.coursePlan.entryRequirements.knowledge) + '</div>' +
            '</div>' +
          '</div>' +

          '<div class="p-3.5 rounded-xl bg-obsidian-950 border border-slate-800 text-xs space-y-1">' +
            '<div><strong class="text-amber-300">Objetivo General:</strong> ' + esc(C.objectives.general.text) + '</div>' +
            '<div><strong class="text-cyan-300">Estrategia de Evaluación (3 momentos):</strong> Diagnóstica (0%), Formativa (30% · 5 retos), Sumativa Final aleatoria (40% · ≥80%), Dominio de 10 conceptos (20%) y Encuadre/Satisfacción (10%).</div>' +
          '</div>' +

          '<div class="overflow-x-auto rounded-xl border border-slate-800 bg-obsidian-950">' +
            '<table class="w-full text-left text-xs">' +
              '<thead class="bg-slate-900 text-slate-300 text-[11px] uppercase">' +
                '<tr>' +
                  '<th class="p-3">Momento / Tiempo</th>' +
                  '<th class="p-3">Objetivo y Temas</th>' +
                  '<th class="p-3">Técnica Instruccional y Grupal</th>' +
                  '<th class="p-3">Actividades de Instrucción-Aprendizaje</th>' +
                  '<th class="p-3">Evaluación y Materiales</th>' +
                '</tr>' +
              '</thead>' +
              '<tbody>' +
                C.cartaDescriptiva.map(function (r) {
                  return (
                    '<tr class="border-t border-slate-800 align-top">' +
                      '<td class="p-3 whitespace-nowrap"><div class="font-bold text-amber-300">' + esc(r.moment) + '</div><div class="font-mono text-slate-400">' + esc(r.duration) + '</div></td>' +
                      '<td class="p-3"><div class="font-semibold text-white mb-1">' + esc(r.objective) + '</div><div class="text-slate-300">' + esc(r.topics) + '</div></td>' +
                      '<td class="p-3"><div class="text-cyan-300 font-semibold">Instr.: ' + esc(r.instTech) + '</div><div class="text-emerald-300 mt-1">Grupal: ' + esc(r.groupTech) + '</div></td>' +
                      '<td class="p-3 text-slate-200">' + esc(r.activities) + '</td>' +
                      '<td class="p-3"><div class="text-amber-200 font-semibold">' + esc(r.evaluation) + '</div><div class="text-slate-400 mt-1">' + esc(r.materials) + '</div></td>' +
                    '</tr>'
                  );
                }).join('') +
              '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>'
      );
    },

    renderManualParticipante: function () {
      const C = global.VoltioFacil.CONOCER;
      const concepts = global.VoltioFacil.CONCEPTS || [];
      const m = global.VoltioFacil.State.get().docenteMeta;

      return (
        '<div class="space-y-5 vf-print-section vf-fade-in text-xs sm:text-sm">' +
          '<div class="p-4 rounded-xl bg-obsidian-950 border border-amber-400/40 space-y-1.5">' +
            '<div class="text-xs font-mono text-amber-300 font-bold">EC0301 (E1025) · MANUAL DEL PARTICIPANTE</div>' +
            '<h3 class="text-lg font-extrabold text-white">' + esc(C.coursePlan.courseName) + '</h3>' +
            '<p class="text-xs text-slate-300"><strong>Diseñador del curso:</strong> ' + esc(m.designer) + ' · <strong>Modalidad:</strong> ' + esc(m.modality) + '</p>' +
          '</div>' +

          '<div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">' +
            '<div class="p-3.5 rounded-xl bg-obsidian-950 border border-slate-800 space-y-1.5">' +
              '<h4 class="font-bold text-cyan-300">1. Presentación y Recomendaciones de Uso</h4>' +
              '<p class="text-slate-300"><strong>Bienvenida:</strong> Te damos la bienvenida a VoltioFácil. Este manual te acompaña de lo más simple a lo complejo sin asumir conocimientos previos.</p>' +
              '<p class="text-slate-300"><strong>Cómo usarlo:</strong> Lee cada tema en orden, alterna entre vista eléctrica y analogía de agua, comprueba las fórmulas en el Simulador y realiza la autoevaluación de cierre.</p>' +
              '<p class="text-slate-300"><strong>Organización:</strong> Índice → Introducción → Objetivos → 3 Unidades (10 temas con actividades, síntesis y evaluación) → Fuentes de consulta.</p>' +
            '</div>' +
            '<div class="p-3.5 rounded-xl bg-obsidian-950 border border-slate-800 space-y-1.5">' +
              '<h4 class="font-bold text-emerald-300">2. Introducción, Beneficio y Enfoque Didáctico</h4>' +
              '<p class="text-slate-300"><strong>Resumen y beneficio:</strong> Comprenderás cómo funciona la electricidad en tu casa, leerás especificaciones (V, A, Ω, W) con seguridad y sabrás prevenir sobrecargas y cortocircuitos.</p>' +
              '<p class="text-slate-300"><strong>Enfoque didáctico:</strong> ' + esc(C.coursePlan.didacticApproach.summary) + '</p>' +
              '<p class="text-slate-300"><strong>Objetivo General:</strong> ' + esc(C.objectives.general.text) + '</p>' +
            '</div>' +
          '</div>' +

          '<div class="p-3.5 rounded-xl bg-obsidian-950 border border-slate-800 text-xs space-y-1">' +
            '<h4 class="font-bold text-amber-300">3. Índice Temático Secuencial (De lo Simple a lo Complejo)</h4>' +
            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-1 text-slate-300">' +
              concepts.map(function (c) {
                return '<div>' + c.order + '. ' + esc(c.title) + ' (' + esc(c.symbol) + ' · ' + esc(c.unit) + ') — <span class="text-slate-400">' + esc(c.categoryLabel) + '</span></div>';
              }).join('') +
            '</div>' +
          '</div>' +

          '<div class="space-y-2.5">' +
            '<h4 class="text-sm font-extrabold text-white">4. Desarrollo de los 10 Temas, Actividades, Síntesis y Evaluación</h4>' +
            concepts.map(function (c) {
              return (
                '<div class="p-3.5 rounded-xl bg-obsidian-950 border border-slate-800 text-xs space-y-1.5">' +
                  '<div class="font-extrabold text-cyan-300">Tema ' + c.order + ': ' + esc(c.title) + ' (' + esc(c.symbol) + ' · ' + esc(c.unitName) + ')</div>' +
                  '<p class="text-slate-200"><strong>Concepto:</strong> ' + esc(c.definition.replace(/\*\*/g, '')) + '</p>' +
                  '<p class="text-slate-300"><strong>Analogía cotidiana:</strong> ' + esc(c.analogies.hydraulic.title) + ' — ' + esc(c.analogies.hydraulic.detail) + '</p>' +
                  '<p class="text-emerald-200"><strong>Actividad práctica y síntesis:</strong> ' + esc(c.simPreset.note) + ' <em>Síntesis:</em> ' + esc(c.deepInsight) + '</p>' +
                  '<p class="text-amber-200"><strong>Evaluación del tema:</strong> Identifica un aparato de tu hogar (' + esc(c.homeExample.device) + ') y verifica su magnitud (' + esc(c.homeExample.numbers) + ') o responde el reactivo correspondiente en Evaluaciones.</p>' +
                '</div>'
              );
            }).join('') +
          '</div>' +

          '<div class="p-3.5 rounded-xl bg-obsidian-950 border border-slate-800 text-xs space-y-1">' +
            '<h4 class="font-bold text-cyan-300">5. Fuentes de Información Documental y de Internet</h4>' +
            C.sources.map(function (s, i) {
              return '<div class="text-slate-300">' + (i + 1) + '. ' + esc(s.author) + ' (' + esc(s.year) + '). <em>' + esc(s.title) + '</em>. ' + esc(s.publisherOrUrl) + '. ' + esc(s.country) + '.</div>';
            }).join('') +
          '</div>' +
        '</div>'
      );
    },

    renderManualInstructor: function () {
      const C = global.VoltioFacil.CONOCER;
      const m = global.VoltioFacil.State.get().docenteMeta;

      return (
        '<div class="space-y-4 vf-print-section vf-fade-in text-xs">' +
          '<div class="p-4 rounded-xl bg-obsidian-950 border border-cyan-400/40 space-y-1.5">' +
            '<div class="text-xs font-mono text-cyan-300 font-bold">EC0301 (E1025) · MANUAL DEL INSTRUCTOR / TUTOR</div>' +
            '<h3 class="text-lg font-extrabold text-white">' + esc(C.coursePlan.courseName) + '</h3>' +
            '<p class="text-slate-300"><strong>Diseñador:</strong> ' + esc(m.designer) + ' · <strong>Instructor/Tutor:</strong> ' + esc(m.instructor) + ' · <strong>Modalidad:</strong> ' + esc(m.modality) + '</p>' +
          '</div>' +

          '<div class="grid grid-cols-1 md:grid-cols-2 gap-3">' +
            '<div class="p-3.5 rounded-xl bg-obsidian-950 border border-slate-800 space-y-1.5">' +
              '<h4 class="font-bold text-amber-300">1. Introducción y Propósito del Manual</h4>' +
              '<p class="text-slate-300"><strong>Propósito:</strong> Proporcionar al instructor/tutor la guía completa de conducción, requerimientos de infraestructura, carta descriptiva, sugerencias didácticas, instrumentos y claves de respuesta.</p>' +
              '<p class="text-slate-300"><strong>Estructura:</strong> Índice → Introducción → Requerimientos del lugar y equipo → Carta Descriptiva → Sugerencias por unidad → Instrumentos y Clave → Fuentes.</p>' +
              '<p class="text-slate-300"><strong>Modalidades cubiertas:</strong> Presencial grupal (aula/laboratorio), En línea (tutorado/autodidacta) y Mixto.</p>' +
            '</div>' +

            '<div class="p-3.5 rounded-xl bg-obsidian-950 border border-slate-800 space-y-1.5">' +
              '<h4 class="font-bold text-emerald-300">2. Requerimientos del Lugar, Material y Equipo</h4>' +
              '<p class="text-slate-300"><strong>Lugar de capacitación (presencial/mixto):</strong> Aula iluminada y ventilada para 20–25 personas con mesas de trabajo, contactos con puesta a tierra y acceso Wi-Fi.</p>' +
              '<p class="text-slate-300"><strong>Equipo necesario:</strong> Computadora/proyector para el instructor, dispositivos con navegador para participantes y (opcional en presencial) multímetro digital y pila AA de demostración.</p>' +
              '<p class="text-slate-300"><strong>Material de apoyo y uso:</strong> Proyectar VoltioFácil en Modo Hints al inicio del encuadre, usar el Modo Hidráulico antes de mostrar fórmulas y demostrar en vivo el corte del fusible tras 1 s de sobrecarga.</p>' +
            '</div>' +
          '</div>' +

          '<div class="p-4 rounded-xl bg-obsidian-950 border border-slate-800 space-y-2.5">' +
            '<h4 class="font-bold text-cyan-300 text-sm">3. Sugerencias Didácticas, Apoyos y Evaluación por Unidad</h4>' +
            C.objectives.particulars.map(function (u, i) {
              const tips = [
                'Inicia proyectando el Comparador Cotidiano (manguera de agua). Pide a 2 participantes predecir qué pasa en el Simulador al duplicar V o R antes de mover los sliders.',
                'Usa el apagador del aula y una serie navideña como ejemplo vivo. En el simulador, abre el interruptor a OFF y pide comprobar que V se mantiene pero I cae a 0.00 A.',
                'Activa el preset Sobrecarga (20 V, 3 Ω) para que el grupo vea el calentamiento de 1 segundo y el disparo automático del fusible. Invítalos a restablecerlo primero SIN corregir V/R y luego corrigiendo V/R.'
              ];
              return (
                '<div class="p-3 rounded-xl bg-obsidian-900 border border-slate-800 space-y-1">' +
                  '<div class="font-bold text-white">' + esc(u.unit) + '</div>' +
                  '<div class="text-slate-300"><strong>Sugerencia de conducción y apoyo:</strong> ' + esc(tips[i]) + '</div>' +
                  '<div class="text-emerald-300"><strong>Evaluación y tiempo:</strong> Verificación formativa concurrente (10 min · Micro-Retos) y reactivos sumativos en Evaluación Final.</div>' +
                '</div>'
              );
            }).join('') +
          '</div>' +

          '<div class="p-3.5 rounded-xl bg-obsidian-950 border border-slate-800 space-y-1">' +
            '<h4 class="font-bold text-amber-300">4. Integración Documental</h4>' +
            '<p class="text-slate-300">Este Manual del Instructor se complementa con la pestaña <strong>Carta Descriptiva</strong> y la pestaña <strong>Claves de Respuestas</strong> de este mismo panel (incluyendo los 4 instrumentos: Diagnóstica, Formativa, Final y Satisfacción).</p>' +
          '</div>' +
        '</div>'
      );
    },

    renderClavesRespuestas: function () {
      const C = global.VoltioFacil.CONOCER;
      const challenges = global.VoltioFacil.CHALLENGES || [];

      return (
        '<div class="space-y-4 vf-print-section vf-fade-in text-xs">' +
          '<div class="p-4 rounded-xl bg-obsidian-950 border border-emerald-400/40 space-y-1.5">' +
            '<div class="text-xs font-mono text-emerald-300 font-bold">EC0301 (E1024) · EC0050 (E0147) · CLAVE DE RESPUESTAS PARA EL EVALUADOR</div>' +
            '<p class="text-slate-300"><strong>Indicaciones para el evaluador:</strong> Verificar que el participante concluya dentro del tiempo asignado (5 min diagnóstica, 10 min formativa, 15 min final), asegurar condiciones técnicas estables y emitir retroalimentación oportuna.</p>' +
            '<p class="text-slate-300"><strong>Validez y Confiabilidad:</strong> Todos los reactivos corresponden directamente a los objetivos de las 3 unidades (validez de contenido) y producen resultados consistentes gracias a su calificación objetiva automatizada y banco aleatorio (confiabilidad).</p>' +
          '</div>' +

          '<div class="p-4 rounded-xl bg-obsidian-950 border border-slate-800 space-y-2">' +
            '<h4 class="font-bold text-cyan-300 text-sm">A. Clave Evaluación Diagnóstica (5 reactivos · 20 pts c/u = 100 pts referenciales, sin peso punitivo)</h4>' +
            '<div class="space-y-1.5">' +
              C.diagnosticQuestions.map(function (q, i) {
                const okOpt = q.options.find(function (o) { return o.id === q.correct; });
                return '<div class="p-2 rounded-lg bg-obsidian-900 border border-slate-800"><strong class="text-amber-300">#' + (i + 1) + ' (' + esc(q.topic) + '):</strong> Clave <strong class="text-emerald-300">' + q.correct.toUpperCase() + '</strong> — ' + esc(okOpt ? okOpt.text : '') + '</div>';
              }).join('') +
            '</div>' +
          '</div>' +

          '<div class="p-4 rounded-xl bg-obsidian-950 border border-slate-800 space-y-2">' +
            '<h4 class="font-bold text-amber-300 text-sm">B. Clave Evaluación Formativa — 5 Micro-Retos (20 pts c/u = 100 pts · Peso 30% en acreditación)</h4>' +
            '<div class="space-y-1.5">' +
              challenges.map(function (ch) {
                const okOpt = ch.options.find(function (o) { return o.correct; });
                return '<div class="p-2 rounded-lg bg-obsidian-900 border border-slate-800"><strong class="text-amber-300">Reto ' + ch.number + ' (' + esc(ch.tag) + '):</strong> Clave <strong class="text-emerald-300">' + (okOpt ? okOpt.id.toUpperCase() : '') + '</strong> — ' + esc(okOpt ? okOpt.label : '') + '</div>';
              }).join('') +
            '</div>' +
          '</div>' +

          '<div class="p-4 rounded-xl bg-obsidian-950 border border-slate-800 space-y-2">' +
            '<h4 class="font-bold text-emerald-300 text-sm">C. Clave Evaluación Final Sumativa — Banco Aleatorio de 12 Reactivos (Se aplican 10 · 10 pts c/u = 100 pts · Mínimo 80 pts)</h4>' +
            '<div class="space-y-1.5">' +
              C.finalQuestionBank.map(function (q, i) {
                const okOpt = q.options.find(function (o) { return o.id === q.correct; });
                return '<div class="p-2 rounded-lg bg-obsidian-900 border border-slate-800"><strong class="text-cyan-300">Banco #' + (i + 1) + ' (' + esc(q.unit) + ' · ' + q.weight + ' pts):</strong> Clave <strong class="text-emerald-300">' + q.correct.toUpperCase() + '</strong> — ' + esc(okOpt ? okOpt.text : '') + '</div>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>'
      );
    },

    renderInformesTutoria: function () {
      const State = global.VoltioFacil.State;
      const state = State.get();
      const stats = State.getProgressStats();
      const t = state.tutoring;
      const ev = state.evaluations;
      const m = state.docenteMeta;

      const diagPct = ev.diagnostic.completed ? Math.round((ev.diagnostic.score / ev.diagnostic.total) * 100) : 0;
      const satVals = Object.values(ev.satisfaction.ratings || {}).filter(Boolean);
      const satAvg = satVals.length ? (satVals.reduce(function (a, b) { return a + b; }, 0) / satVals.length).toFixed(1) : 'Pendiente';

      return (
        '<div class="space-y-4 vf-print-section vf-fade-in text-xs">' +
          '<!-- DICTAMEN DE EVALUACIÓN EC0019 E0274 -->' +
          '<div class="p-4 rounded-2xl border space-y-2 ' + (stats.accredited ? 'bg-emerald-950/35 border-emerald-400/65' : 'bg-amber-950/25 border-amber-400/50') + '">' +
            '<div class="flex flex-wrap items-center justify-between gap-2">' +
              '<div class="font-mono font-bold text-amber-300">EC0019 (E0274) · DICTAMEN DE EVALUACIÓN E INFORME FINAL DE TUTORÍA</div>' +
              '<span class="px-2.5 py-1 rounded-full font-extrabold ' + (stats.accredited ? 'bg-emerald-400 text-obsidian-950' : 'bg-amber-400/20 text-amber-300 border border-amber-400/50') + '">' +
                (stats.accredited ? 'DICTAMEN: COMPETENTE / ACREDITADO' : 'EN PROCESO (' + stats.finalGrade + '/100)') +
              '</span>' +
            '</div>' +
            '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-1 text-slate-200">' +
              '<div><strong>Participante:</strong> ' + esc(state.profile.name) + '</div>' +
              '<div><strong>Grupo:</strong> ' + esc(state.profile.group) + '</div>' +
              '<div><strong>Tutor:</strong> ' + esc(m.instructor) + '</div>' +
              '<div><strong>Calificación Global:</strong> <span class="font-mono font-bold text-emerald-300">' + stats.finalGrade + ' / 100</span></div>' +
            '</div>' +
          '</div>' +

          '<!-- INFORME DE ACCESOS Y COMPARATIVO INICIAL VS FINAL -->' +
          '<div class="grid grid-cols-1 md:grid-cols-2 gap-3">' +
            '<div class="p-4 rounded-xl bg-obsidian-950 border border-slate-800 space-y-1.5">' +
              '<h4 class="font-bold text-cyan-300">1. Informe de Accesos y Confirmaciones (EC0019 E0272–E0273)</h4>' +
              '<div>• <strong>Sesiones registradas:</strong> ' + t.sessionsCount + ' (Primer acceso: ' + esc(t.firstAccessAt) + ' · Último: ' + esc(t.lastAccessAt) + ')</div>' +
              '<div>• <strong>Confirmación de cuenta, bienvenida y guía:</strong> ' + (t.accessConfirmedAt ? '✅ ' + esc(t.accessConfirmedAt) : '⏳ Pendiente') + '</div>' +
              '<div>• <strong>Confirmación de técnicas de estudio independiente:</strong> ' + (t.studyTipsConfirmedAt ? '✅ ' + esc(t.studyTipsConfirmedAt) : '⏳ Pendiente') + '</div>' +
              '<div>• <strong>Compromiso de reglas de comunicación:</strong> ' + (t.rulesConfirmedAt ? '✅ ' + esc(t.rulesConfirmedAt) : '⏳ Pendiente') + '</div>' +
              '<div>• <strong>Expectativas registradas:</strong> ' + esc(state.profile.expectations || 'Sin comentarios adicionales') + '</div>' +
            '</div>' +

            '<div class="p-4 rounded-xl bg-obsidian-950 border border-slate-800 space-y-1.5">' +
              '<h4 class="font-bold text-amber-300">2. Comparativo de Participación y Desempeño (Inicial vs. Final)</h4>' +
              '<div>• <strong>Evaluación Diagnóstica (Inicial):</strong> ' + (ev.diagnostic.completed ? ev.diagnostic.score + '/' + ev.diagnostic.total + ' (' + diagPct + '%)' : 'Pendiente') + '</div>' +
              '<div>• <strong>Dominio de Conceptos (10 pilares):</strong> ' + stats.learned + ' / ' + stats.totalConcepts + '</div>' +
              '<div>• <strong>Evaluación Formativa (5 Micro-Retos):</strong> ' + stats.solved + ' / ' + stats.totalChallenges + ' (Intentos: ' + ev.formative.attemptsUsed + '/' + ev.formative.maxAttempts + ')</div>' +
              '<div>• <strong>Evaluación Final Sumativa (Aleatoria):</strong> ' + ev.finalExam.bestScore + '/10 (' + ev.finalExam.bestPercent + '%) · Intentos: ' + ev.finalExam.attemptsUsed + '/' + ev.finalExam.maxAttempts + '</div>' +
              '<div>• <strong>Satisfacción del Curso:</strong> ' + (ev.satisfaction.completed ? satAvg + ' / 5.0' : 'Pendiente') + '</div>' +
            '</div>' +
          '</div>' +

          '<!-- CONCLUSIONES Y RECOMENDACIONES DEL TUTOR -->' +
          '<div class="p-4 rounded-xl bg-obsidian-950 border border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-3">' +
            '<div class="space-y-1">' +
              '<label for="doc-conclusions" class="font-bold text-emerald-300">3. Conclusiones del Tutor (EC0019 E0274):</label>' +
              '<textarea id="doc-conclusions" rows="3" ' +
                'data-hint-title="Conclusiones del Informe Final de Tutoría" ' +
                'data-hint-meaning="Registra las conclusiones emitidas por el tutor sobre el desempeño del participante o grupo." ' +
                'data-hint-action="Puedes editar este texto antes de imprimir PDF o exportar JSON." ' +
                'class="w-full p-2.5 rounded-xl bg-obsidian-900 border border-slate-700 text-xs text-white">' + esc(m.tutorConclusions) + '</textarea>' +
            '</div>' +
            '<div class="space-y-1">' +
              '<label for="doc-recommendations" class="font-bold text-cyan-300">4. Recomendaciones del Tutor (EC0019 E0274):</label>' +
              '<textarea id="doc-recommendations" rows="3" ' +
                'data-hint-title="Recomendaciones del Informe Final de Tutoría" ' +
                'data-hint-meaning="Orientaciones concretas de reforzamiento o continuidad para el participante." ' +
                'data-hint-action="Edita libremente antes de generar tu informe impreso." ' +
                'class="w-full p-2.5 rounded-xl bg-obsidian-900 border border-slate-700 text-xs text-white">' + esc(m.tutorRecommendations) + '</textarea>' +
            '</div>' +
          '</div>' +

          '<!-- INFORME DE ACTIVIDADES DE ASESORÍA EC0336 E1133 -->' +
          '<div class="p-4 rounded-xl bg-obsidian-950 border border-cyan-400/35 space-y-2.5">' +
            '<div class="font-mono font-bold text-cyan-300">EC0336 (E1133) · INFORME DE ACTIVIDADES DE ASESORÍA (FORO, CHAT Y WIKI)</div>' +
            '<div class="grid grid-cols-1 sm:grid-cols-3 gap-2">' +
              '<div class="p-2.5 rounded-lg bg-obsidian-900 border border-slate-800"><strong>Aportaciones en Foro:</strong> ' + t.forumPosts.length + '</div>' +
              '<div class="p-2.5 rounded-lg bg-obsidian-900 border border-slate-800"><strong>Mensajes en Chat (Asesoría):</strong> ' + t.chatMessages.length + '</div>' +
              '<div class="p-2.5 rounded-lg bg-obsidian-900 border border-slate-800"><strong>Aportes en Wiki / Blog:</strong> ' + (t.wikiEntries.length + t.blogComments.length) + '</div>' +
            '</div>' +
            '<div class="space-y-1.5">' +
              '<div class="font-bold text-slate-300">Registro de evidencias de comunicación y retroalimentación:</div>' +
              (t.forumPosts.length === 0 && t.chatMessages.length === 0
                ? '<p class="text-slate-400 italic">Aún no hay mensajes propios registrados. Participa en la pestaña «Tutoría» (Foro o Chat) para que se anexen aquí automáticamente.</p>'
                : (
                  t.forumPosts.map(function (fp) {
                    return '<div class="p-2 rounded-lg bg-obsidian-900 border border-slate-800"><strong class="text-amber-300">[Foro · ' + esc(fp.date) + ']</strong> ' + esc(fp.topic) + ': ' + esc(fp.body) + '<div class="text-cyan-300 mt-0.5">↳ Respuesta Tutor: ' + esc(fp.tutorReply) + '</div></div>';
                  }).join('') +
                  t.chatMessages.map(function (cm) {
                    return '<div class="p-2 rounded-lg bg-obsidian-900 border border-slate-800"><strong class="' + (cm.sender === 'tutor' ? 'text-cyan-300' : 'text-amber-300') + '">[Chat · ' + esc(cm.date) + ' · ' + esc(cm.author) + ']</strong> ' + esc(cm.text) + '</div>';
                  }).join('')
                )) +
            '</div>' +
          '</div>' +
        '</div>'
      );
    },

    render: function () {
      const container = document.getElementById('view-docente');
      if (!container) return;

      const m = global.VoltioFacil.State.get().docenteMeta;
      const sub = this.activeDocTab;

      const docTabs = [
        { id: 'carta', icon: '📋', label: 'Carta Descriptiva (EC0301)', meaning: 'Diseño instruccional completo con momentos, técnicas instruccionales y grupales, tiempos y evaluación.' },
        { id: 'manual_part', icon: '📘', label: 'Manual Participante', meaning: 'Manual completo del alumno con bienvenida, objetivos, 10 temas, actividades, síntesis y fuentes.' },
        { id: 'manual_inst', icon: '📙', label: 'Manual Instructor', meaning: 'Guía del facilitador con requerimientos del aula/equipo, sugerencias por unidad y conducción.' },
        { id: 'claves', icon: '🗝️', label: 'Claves de Respuestas', meaning: 'Respuestas correctas, ponderación por reactivo y puntajes esperados de las evaluaciones.' },
        { id: 'informes', icon: '📊', label: 'Informes y Dictamen (EC0019/EC0336)', meaning: 'Informe Final de Tutoría, Informe de Actividades de Asesoría y Dictamen oficial en tiempo real.' }
      ];

      let docHtml = '';
      if (sub === 'carta') docHtml = this.renderCartaDescriptiva();
      else if (sub === 'manual_part') docHtml = this.renderManualParticipante();
      else if (sub === 'manual_inst') docHtml = this.renderManualInstructor();
      else if (sub === 'claves') docHtml = this.renderClavesRespuestas();
      else docHtml = this.renderInformesTutoria();

      container.innerHTML =
        '<div class="space-y-5 vf-fade-in">' +
          '<div class="no-print rounded-2xl bg-obsidian-900 border border-slate-800 p-4 sm:p-5 space-y-4">' +
            '<div class="flex flex-col md:flex-row md:items-center justify-between gap-3">' +
              '<div>' +
                '<span class="px-2.5 py-0.5 rounded-full bg-emerald-400/15 border border-emerald-400/40 text-emerald-300 text-xs font-bold">EC0301 · EC0019 · EC0336 · Paquete Documental Oficial</span>' +
                '<h2 class="text-lg sm:text-xl font-extrabold text-white mt-1.5">Panel Docente / Tutor y Generador de Evidencias</h2>' +
              '</div>' +

              '<div class="flex flex-wrap gap-2">' +
                '<button type="button" id="doc-print-btn" ' +
                  'data-hint-title="Imprimir o Guardar Documento como PDF" ' +
                  'data-hint-meaning="Abre el diálogo de impresión con formato limpio para guardar la Carta Descriptiva, Manuales o Informes en PDF." ' +
                  'data-hint-action="Haz clic o toca para imprimir o exportar a PDF la pestaña documental activa." ' +
                  'class="px-3.5 py-2 rounded-xl bg-amber-400 text-obsidian-950 hover:bg-amber-300 text-xs font-extrabold transition shadow-neon-amber">🖨️ Imprimir / PDF</button>' +

                '<button type="button" id="doc-export-json-btn" ' +
                  'data-hint-title="Exportar Expediente Completo en JSON" ' +
                  'data-hint-meaning="Descarga un archivo .json con datos del participante, accesos, confirmaciones EC0019, foro/chat EC0336, evaluaciones y dictamen." ' +
                  'data-hint-action="Haz clic o toca para descargar tu respaldo digital de evidencias." ' +
                  'class="px-3.5 py-2 rounded-xl bg-cyan-400/20 border border-cyan-400/55 hover:bg-cyan-400/30 text-cyan-200 text-xs font-extrabold transition">💾 Exportar Expediente JSON</button>' +
              '</div>' +
            '</div>' +

            '<!-- Campos editables de Encabezado Normativo EC0301 -->' +
            '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 p-3 rounded-xl bg-obsidian-950 border border-slate-800">' +
              '<div><label for="doc-meta-designer" class="block text-[10px] uppercase font-bold text-slate-400 mb-1">Diseñador del curso</label><input type="text" id="doc-meta-designer" value="' + escAttr(m.designer) + '" data-hint-title="Campo: Diseñador del Curso (EC0301)" data-hint-meaning="Nombre de la persona que diseñó el curso para Carta Descriptiva y Manuales." data-hint-action="Edita este texto para personalizar tus documentos." class="w-full px-2.5 py-1.5 rounded-lg bg-obsidian-900 border border-slate-700 text-xs text-white" /></div>' +
              '<div><label for="doc-meta-instructor" class="block text-[10px] uppercase font-bold text-slate-400 mb-1">Instructor / Tutor</label><input type="text" id="doc-meta-instructor" value="' + escAttr(m.instructor) + '" data-hint-title="Campo: Nombre del Instructor o Tutor" data-hint-meaning="Aparece en Instrumentos de Evaluación, Manual del Instructor e Informes." data-hint-action="Edita este nombre según quien imparta el curso." class="w-full px-2.5 py-1.5 rounded-lg bg-obsidian-900 border border-slate-700 text-xs text-white" /></div>' +
              '<div><label for="doc-meta-dates" class="block text-[10px] uppercase font-bold text-slate-400 mb-1">Fechas de impartición</label><input type="text" id="doc-meta-dates" value="' + escAttr(m.dates) + '" data-hint-title="Campo: Fechas de Impartición (EC0301)" data-hint-meaning="Periodo calendario registrado en la Carta Descriptiva." data-hint-action="Modifica las fechas según tu grupo o semestre." class="w-full px-2.5 py-1.5 rounded-lg bg-obsidian-900 border border-slate-700 text-xs text-white" /></div>' +
              '<div><label for="doc-meta-group" class="block text-[10px] uppercase font-bold text-slate-400 mb-1">No. Participantes</label><input type="text" id="doc-meta-group" value="' + escAttr(m.groupSize) + '" data-hint-title="Campo: Número de Participantes (EC0301 / EC0050)" data-hint-meaning="Tamaño del grupo atendido por tutor (recomendado 20–25)." data-hint-action="Ajusta el número de alumnos de tu grupo." class="w-full px-2.5 py-1.5 rounded-lg bg-obsidian-900 border border-slate-700 text-xs text-white" /></div>' +
            '</div>' +

            '<div class="flex flex-wrap gap-2">' +
              docTabs.map(function (dt) {
                const active = sub === dt.id;
                return (
                  '<button type="button" data-doc-tab="' + dt.id + '" ' +
                    'data-hint-title="Documento CONOCER: ' + escAttr(dt.label) + '" ' +
                    'data-hint-meaning="' + escAttr(dt.meaning) + '" ' +
                    'data-hint-action="Haz clic o toca para abrir este documento normativo." ' +
                    'class="px-3 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ' +
                      (active ? 'bg-emerald-400 text-obsidian-950 border-emerald-300 shadow-neon-emerald' : 'bg-obsidian-950 border-slate-700 text-slate-300 hover:border-emerald-400/50') + '">' +
                    '<span aria-hidden="true">' + dt.icon + '</span><span>' + esc(dt.label) + '</span>' +
                  '</button>'
                );
              }).join('') +
            '</div>' +
          '</div>' +

          '<div class="rounded-2xl bg-obsidian-900 border border-slate-800 p-4 sm:p-6">' +
            docHtml +
          '</div>' +
        '</div>';

      global.VoltioFacil.Hints.auditCoverage();
    },

    bindEvents: function () {
      const self = this;
      const State = global.VoltioFacil.State;

      document.addEventListener('click', function (e) {
        const tabBtn = e.target.closest('[data-doc-tab]');
        if (tabBtn) {
          self.activeDocTab = tabBtn.getAttribute('data-doc-tab');
          self.render();
          return;
        }
        if (e.target.closest('#doc-print-btn')) {
          global.print();
          return;
        }
        if (e.target.closest('#doc-export-json-btn')) {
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
        }
      });

      document.addEventListener('change', function (e) {
        if (!e.target) return;
        const map = {
          'doc-meta-designer': 'designer',
          'doc-meta-instructor': 'instructor',
          'doc-meta-dates': 'dates',
          'doc-meta-group': 'groupSize',
          'doc-conclusions': 'tutorConclusions',
          'doc-recommendations': 'tutorRecommendations'
        };
        const field = map[e.target.id];
        if (field) {
          const patch = {};
          patch[field] = e.target.value;
          State.updateDocenteMeta(patch);
        }
      });
    }
  };

  global.VoltioFacil = global.VoltioFacil || {};
  global.VoltioFacil.DocenteView = DocenteView;
})(window);
