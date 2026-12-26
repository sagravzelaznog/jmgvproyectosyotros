/* ==========================================================================
   VoltioFácil — Vista 1: Guía del Curso y Encuadre (EC0050 · EC0019 · EC0301)
   Bienvenida, Confirmaciones EC0019, Mapa de Navegación, Plan General,
   Objetivos, Enfoque Didáctico, Calendario, Estudio Independiente y Fuentes.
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

  const GuiaView = {
    initialized: false,

    init: function () {
      if (this.initialized) return;
      this.initialized = true;

      this.render();
      this.bindEvents();

      const self = this;
      global.VoltioFacil.State.subscribe(function (_state, changeType) {
        if (['tutoring', 'profile', 'progress', 'tab', 'evaluations'].includes(changeType)) {
          self.render();
        }
      });
    },

    render: function () {
      const container = document.getElementById('view-guia');
      if (!container) return;

      const C = global.VoltioFacil.CONOCER;
      const State = global.VoltioFacil.State;
      const state = State.get();
      const stats = State.getProgressStats();
      const plan = C.coursePlan;
      const obj = C.objectives;

      const accessOk = Boolean(state.tutoring.accessConfirmedAt);
      const studyOk = Boolean(state.tutoring.studyTipsConfirmedAt);
      const rulesOk = Boolean(state.tutoring.rulesConfirmedAt);

      const navMapCards = [
        { tab: 'conceptos', icon: '📚', title: '1. Conceptos (10 Pilares)', desc: 'Definición rigurosa + analogía de agua/hogar + ejemplo cotidiano.', badge: stats.learned + '/10' },
        { tab: 'comparador', icon: '🔄', title: '2. Comparador Cotidiano', desc: 'Contrasta electricidad vs. tuberías de agua y tráfico lado a lado.', badge: 'Dual' },
        { tab: 'simulador', icon: '🧪', title: '3. Laboratorio Ley de Ohm', desc: 'Mueve V y R, observa partículas, brillo del foco y corte del fusible a 1 s.', badge: 'En vivo' },
        { tab: 'evaluaciones', icon: '📝', title: '4. Evaluaciones CONOCER', desc: 'Diagnóstica, Formativa (5 retos), Final Aleatoria y Satisfacción.', badge: stats.finalPassed ? 'Acreditado' : '4 pruebas' },
        { tab: 'tutoria', icon: '🌐', title: '5. Tutoría y Recursos', desc: 'Foro, Chat, Wiki, Blog, buscadores confiables, software y periféricos.', badge: 'EC0336' },
        { tab: 'docente', icon: '🎓', title: '6. Panel Docente / Tutor', desc: 'Carta Descriptiva, Manuales, Clave de Respuestas e Informes PDF/JSON.', badge: 'EC0301' }
      ].map(function (item) {
        return (
          '<button type="button" data-nav-target="' + item.tab + '" ' +
            'data-hint-title="Mapa de Navegación: ' + escAttr(item.title) + '" ' +
            'data-hint-meaning="' + escAttr(item.desc) + '" ' +
            'data-hint-action="Haz clic o toca para saltar directamente a esta sección del curso." ' +
            'class="text-left p-3.5 rounded-2xl bg-obsidian-950 border border-slate-800 hover:border-cyan-400/65 transition space-y-1.5 group">' +
            '<div class="flex items-center justify-between gap-2">' +
              '<span class="text-xl" aria-hidden="true">' + item.icon + '</span>' +
              '<span class="px-2 py-0.5 rounded-md bg-slate-800 text-amber-300 font-mono text-[10px] font-bold">' + esc(item.badge) + '</span>' +
            '</div>' +
            '<div class="text-xs sm:text-sm font-extrabold text-white group-hover:text-cyan-300 transition">' + esc(item.title) + '</div>' +
            '<p class="text-[11px] sm:text-xs text-slate-400 leading-relaxed">' + esc(item.desc) + '</p>' +
          '</button>'
        );
      }).join('');

      const standardsHtml = C.standards.map(function (st) {
        return (
          '<div class="p-3.5 rounded-xl bg-obsidian-950 border border-slate-800 space-y-1.5">' +
            '<div class="flex items-center gap-2 flex-wrap">' +
              '<span class="px-2 py-0.5 rounded-md bg-amber-400/15 border border-amber-400/40 text-amber-300 font-mono text-xs font-extrabold">' + esc(st.code) + '</span>' +
              '<span class="text-[11px] font-mono text-slate-400">' + esc(st.ntcl) + '</span>' +
            '</div>' +
            '<div class="text-xs font-bold text-white leading-snug">' + esc(st.title) + '</div>' +
            '<ul class="space-y-1 text-[11px] text-slate-300 list-disc pl-4">' +
              st.elements.map(function (el) { return '<li>' + esc(el) + '</li>'; }).join('') +
            '</ul>' +
          '</div>'
        );
      }).join('');

      const particularsHtml = obj.particulars.map(function (u) {
        return (
          '<div class="p-3.5 rounded-xl bg-obsidian-950 border border-slate-800 space-y-2">' +
            '<div class="flex items-center justify-between gap-2 flex-wrap">' +
              '<span class="text-xs sm:text-sm font-extrabold text-cyan-300">' + esc(u.unit) + '</span>' +
              '<span class="px-2 py-0.5 rounded-full bg-emerald-400/10 border border-emerald-400/35 text-emerald-300 text-[10px] font-semibold">' + esc(u.level) + '</span>' +
            '</div>' +
            '<p class="text-xs text-slate-200 leading-relaxed">' + esc(u.text) + '</p>' +
            '<div class="flex flex-wrap gap-1.5">' +
              u.topics.map(function (t) {
                return '<span class="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-700 text-[11px] text-slate-300">' + esc(t) + '</span>';
              }).join('') +
            '</div>' +
          '</div>'
        );
      }).join('');

      const calendarRowsHtml = C.calendar.map(function (row) {
        return (
          '<tr class="border-t border-slate-800">' +
            '<td class="p-3 font-mono font-bold text-amber-300 whitespace-nowrap">' + esc(row.week) + '</td>' +
            '<td class="p-3 font-semibold text-cyan-300 whitespace-nowrap">' + esc(row.moment) + '</td>' +
            '<td class="p-3 text-slate-200">' + esc(row.activities) + '</td>' +
            '<td class="p-3 text-emerald-300">' + esc(row.deliverable) + '</td>' +
            '<td class="p-3 text-slate-400">' + esc(row.medium) + '</td>' +
          '</tr>'
        );
      }).join('');

      const sourcesHtml = C.sources.map(function (s, i) {
        return (
          '<li class="p-3 rounded-xl bg-obsidian-950 border border-slate-800 text-xs text-slate-300 leading-relaxed">' +
            '<strong class="text-amber-300">' + (i + 1) + '.</strong> ' +
            '<strong class="text-white">' + esc(s.author) + '</strong> (' + esc(s.year) + '). ' +
            '<em>' + esc(s.title) + '</em>. ' +
            '<span class="text-cyan-300">' + esc(s.publisherOrUrl) + '</span>. ' +
            '<span class="text-slate-400">País: ' + esc(s.country) + '.</span>' +
          '</li>'
        );
      }).join('');

      container.innerHTML =
        '<div class="space-y-6 vf-fade-in">' +

          '<!-- 1. Bienvenida y Encuadre EC0019 / EC0050 -->' +
          '<section class="rounded-2xl bg-obsidian-900 border border-slate-800 p-5 sm:p-6 space-y-5">' +
            '<div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">' +
              '<div class="space-y-2 max-w-3xl">' +
                '<div class="flex flex-wrap items-center gap-2">' +
                  '<span tabindex="0" ' +
                    'data-hint-title="Alineación Normativa CONOCER" ' +
                    'data-hint-meaning="Este curso cumple los productos, desempeños e instrumentos de los estándares EC0050, EC0019, EC0301 y EC0336." ' +
                    'data-hint-action="Explora la Guía, las 4 Evaluaciones, la Tutoría y el Panel Docente para ver cada evidencia." ' +
                    'class="px-2.5 py-0.5 rounded-full bg-emerald-400/15 border border-emerald-400/40 text-emerald-300 text-xs font-bold cursor-help">CONOCER · EC0050 · EC0019 · EC0301 · EC0336</span>' +
                  '<span tabindex="0" ' +
                    'data-hint-title="Registro de Accesos (EC0019)" ' +
                    'data-hint-meaning="Lleva el conteo automático de tus sesiones en la plataforma virtual para el Informe de Accesos por Usuario." ' +
                    'data-hint-action="Este dato se integra automáticamente en el Informe Final de Tutoría." ' +
                    'class="px-2.5 py-0.5 rounded-full bg-obsidian-950 border border-slate-700 text-slate-300 font-mono text-xs cursor-help">Accesos registrados: ' + state.tutoring.sessionsCount + '</span>' +
                '</div>' +
                '<h2 class="text-xl sm:text-2xl font-extrabold text-white">¡Bienvenido/a, <span class="text-amber-300">' + esc(state.profile.name) + '</span>! Guía Oficial del Curso VoltioFácil</h2>' +
                '<p class="text-xs sm:text-sm text-slate-300 leading-relaxed">' + esc(plan.courseName) + '. Dirigido a: ' + esc(plan.targetAudience) + ' Aquí encontrarás los objetivos, el mapa de navegación, el calendario, las técnicas de estudio independiente, las reglas de comunicación y los criterios de acreditación.</p>' +
              '</div>' +

              '<div class="flex flex-wrap items-center gap-2 shrink-0">' +
                '<button type="button" id="guia-confirm-access-btn" ' +
                  'data-hint-title="Confirmar Acceso y Recepción de Guía (EC0019 E0272)" ' +
                  'data-hint-meaning="Registra oficialmente que tu cuenta funciona, recibiste la Carta de Bienvenida, el procedimiento de la plataforma y el calendario." ' +
                  'data-hint-action="Haz clic o toca para sellar tu confirmación con fecha y hora (+10% de avance)." ' +
                  'class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold border transition flex items-center gap-2 ' +
                    (accessOk
                      ? 'bg-emerald-400/20 border-emerald-400/60 text-emerald-200'
                      : 'bg-emerald-400 text-obsidian-950 border-emerald-300 hover:bg-emerald-300 shadow-neon-emerald') + '">' +
                  '<span>' + (accessOk ? '✅ Acceso y Guía Confirmados' : '✅ Confirmar Acceso y Guía (EC0019)') + '</span>' +
                '</button>' +

                '<button type="button" id="guia-open-profile-btn" ' +
                  'data-hint-title="Registrar Datos y Expectativas del Participante (EC0019)" ' +
                  'data-hint-meaning="Permite guardar tu nombre, correo, grupo, nivel previo y expectativas para personalizar tu seguimiento y tus documentos." ' +
                  'data-hint-action="Haz clic o toca para abrir tu perfil de participante." ' +
                  'class="px-3.5 py-2.5 rounded-xl bg-obsidian-950 border border-cyan-400/45 hover:bg-cyan-400/15 text-cyan-200 text-xs sm:text-sm font-bold transition">👤 Mis Datos y Expectativas</button>' +

                '<button type="button" data-goto-eval="diagnostica" ' +
                  'data-hint-title="Iniciar Evaluación Diagnóstica (EC0050)" ' +
                  'data-hint-meaning="Evaluación breve de 5 minutos sin penalización para identificar tus conocimientos previos antes de comenzar." ' +
                  'data-hint-action="Haz clic o toca para abrir la Evaluación Diagnóstica." ' +
                  'class="px-3.5 py-2.5 rounded-xl bg-amber-400/15 border border-amber-400/50 hover:bg-amber-400/25 text-amber-200 text-xs sm:text-sm font-bold transition">🚀 Evaluación Diagnóstica</button>' +
              '</div>' +
            '</div>' +

            (accessOk
              ? '<div class="px-3.5 py-2 rounded-xl bg-emerald-950/35 border border-emerald-400/35 text-xs text-emerald-200">✅ Recepción de Carta de Bienvenida, Procedimiento de Plataforma y Calendario confirmada el <strong class="font-mono">' + esc(state.tutoring.accessConfirmedAt) + '</strong>.</div>'
              : '<div class="px-3.5 py-2 rounded-xl bg-amber-950/30 border border-amber-400/35 text-xs text-amber-200">📌 Paso 1 (EC0019): registra tu nombre en «Mis Datos» y pulsa <strong>Confirmar Acceso y Guía</strong> para dejar evidencia de inicio.</div>') +
          '</section>' +

          '<!-- 2. Mapa y Guía de Navegación (EC0050 E0146) -->' +
          '<section class="rounded-2xl bg-obsidian-900 border border-slate-800 p-5 space-y-4">' +
            '<div class="flex items-center justify-between gap-2 flex-wrap">' +
              '<div>' +
                '<h3 class="text-base sm:text-lg font-extrabold text-white">🗺️ Mapa y Guía de Navegación de la Plataforma</h3>' +
                '<p class="text-xs text-slate-400">Medio tecnológico: Aplicación web HTML5/SVG responsiva (PC, tablet y móvil) con Motor Universal de Hints.</p>' +
              '</div>' +
            '</div>' +
            '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">' + navMapCards + '</div>' +
          '</section>' +

          '<!-- 3. Objetivos Normativos (General, Particulares y Específicos) -->' +
          '<section class="rounded-2xl bg-obsidian-900 border border-slate-800 p-5 space-y-4">' +
            '<h3 class="text-base sm:text-lg font-extrabold text-white">🎯 Objetivos de Aprendizaje (EC0050 · EC0301)</h3>' +
            '<div class="p-4 rounded-xl bg-gradient-to-r from-amber-400/10 via-obsidian-950 to-cyan-400/10 border border-amber-400/35 space-y-2.5">' +
              '<div class="text-xs font-bold uppercase tracking-wider text-amber-300">Objetivo General</div>' +
              '<p class="text-xs sm:text-sm text-slate-100 leading-relaxed">' + esc(obj.general.text) + '</p>' +
              '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-2 border-t border-slate-800 text-[11px]">' +
                '<div class="p-2 rounded-lg bg-obsidian-950"><strong class="text-cyan-300">Sujeto:</strong> ' + esc(obj.general.subject) + '</div>' +
                '<div class="p-2 rounded-lg bg-obsidian-950"><strong class="text-amber-300">Conducta:</strong> ' + esc(obj.general.behavior) + '</div>' +
                '<div class="p-2 rounded-lg bg-obsidian-950"><strong class="text-emerald-300">Condición:</strong> ' + esc(obj.general.condition) + '</div>' +
                '<div class="p-2 rounded-lg bg-obsidian-950"><strong class="text-rose-300">Criterio:</strong> ' + esc(obj.general.criteria) + '</div>' +
              '</div>' +
            '</div>' +

            '<div class="grid grid-cols-1 lg:grid-cols-3 gap-3">' + particularsHtml + '</div>' +

            '<div class="p-3.5 rounded-xl bg-obsidian-950 border border-slate-800 space-y-1.5">' +
              '<div class="text-xs font-bold text-slate-200">Objetivos Específicos Clave:</div>' +
              '<ul class="list-disc pl-5 space-y-1 text-xs text-slate-300">' +
                obj.specifics.map(function (sp) { return '<li>' + esc(sp) + '</li>'; }).join('') +
              '</ul>' +
            '</div>' +
          '</section>' +

          '<!-- 4. Plan General, Requerimientos y Enfoque Didáctico (EC0050 E0145) -->' +
          '<section class="rounded-2xl bg-obsidian-900 border border-slate-800 p-5 space-y-4">' +
            '<h3 class="text-base sm:text-lg font-extrabold text-white">📋 Plan General, Infraestructura, Requerimientos y Enfoque Didáctico</h3>' +

            '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">' +
              '<div class="p-3.5 rounded-xl bg-obsidian-950 border border-slate-800 space-y-1.5">' +
                '<div class="font-bold text-amber-300">⏱️ Tiempos y Modalidad</div>' +
                '<p class="text-slate-200"><strong>Calendario:</strong> ' + esc(plan.calendarTime) + '</p>' +
                '<p class="text-slate-300"><strong>Conectividad:</strong> ' + esc(plan.connectivityAvg) + '</p>' +
                '<p class="text-slate-300"><strong>Actividades:</strong> ' + esc(plan.activityAvg) + '</p>' +
                '<p class="text-cyan-300"><strong>Modalidad:</strong> ' + esc(plan.modality) + '</p>' +
              '</div>' +

              '<div class="p-3.5 rounded-xl bg-obsidian-950 border border-slate-800 space-y-1.5">' +
                '<div class="font-bold text-cyan-300">💻 Infraestructura Tecnológica</div>' +
                '<p class="text-slate-300"><strong>Hardware:</strong> ' + esc(plan.techInfrastructure.hardware) + '</p>' +
                '<p class="text-slate-300"><strong>Software:</strong> ' + esc(plan.techInfrastructure.software) + '</p>' +
                '<p class="text-slate-300"><strong>Conexión:</strong> ' + esc(plan.techInfrastructure.connectivity) + '</p>' +
              '</div>' +

              '<div class="p-3.5 rounded-xl bg-obsidian-950 border border-slate-800 space-y-1.5">' +
                '<div class="font-bold text-emerald-300">👥 Requerimientos Humanos</div>' +
                '<p class="text-slate-300"><strong>Atención:</strong> ' + esc(plan.humanRequirements.ratio) + '</p>' +
                '<p class="text-slate-300"><strong>Respuesta tutor:</strong> ' + esc(plan.humanRequirements.responseTime) + '</p>' +
                '<p class="text-slate-300"><strong>Expertos:</strong> ' + esc(plan.humanRequirements.experts) + '</p>' +
              '</div>' +

              '<div class="p-3.5 rounded-xl bg-obsidian-950 border border-slate-800 space-y-1.5">' +
                '<div class="font-bold text-rose-300">🎓 Ingreso y Acreditación</div>' +
                '<p class="text-slate-300"><strong>Previos:</strong> ' + esc(plan.entryRequirements.knowledge) + '</p>' +
                '<p class="text-slate-300"><strong>Acreditación:</strong> ' + esc(plan.accreditation) + '</p>' +
              '</div>' +
            '</div>' +

            '<!-- Teorías de Aprendizaje y Andragogía -->' +
            '<div class="grid grid-cols-1 lg:grid-cols-2 gap-4">' +
              '<div class="p-4 rounded-xl bg-obsidian-950 border border-slate-800 space-y-2.5">' +
                '<div class="text-xs font-extrabold uppercase tracking-wider text-cyan-300">Teorías del Aprendizaje Aplicadas (EC0050 / EC0301)</div>' +
                '<p class="text-xs text-slate-300">' + esc(plan.didacticApproach.summary) + '</p>' +
                '<div class="space-y-2">' +
                  plan.didacticApproach.theories.map(function (th) {
                    return '<div class="text-xs text-slate-300"><strong class="text-amber-300">' + esc(th.name) + ':</strong> ' + esc(th.application) + '</div>';
                  }).join('') +
                '</div>' +
              '</div>' +

              '<div class="p-4 rounded-xl bg-obsidian-950 border border-slate-800 space-y-2.5">' +
                '<div class="text-xs font-extrabold uppercase tracking-wider text-emerald-300">Principios de Educación para Adultos (Andragogía)</div>' +
                '<ul class="list-disc pl-4 space-y-1.5 text-xs text-slate-300">' +
                  plan.didacticApproach.andragogy.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') +
                '</ul>' +
              '</div>' +
            '</div>' +
          '</section>' +

          '<!-- 5. Calendario de Actividades (EC0050 / EC0019) -->' +
          '<section class="rounded-2xl bg-obsidian-900 border border-slate-800 p-5 space-y-3">' +
            '<h3 class="text-base sm:text-lg font-extrabold text-white">📅 Calendario y Cronograma de Actividades</h3>' +
            '<div class="overflow-x-auto rounded-xl border border-slate-800 bg-obsidian-950">' +
              '<table class="w-full text-left text-xs">' +
                '<thead class="bg-slate-900/90 text-slate-300 uppercase text-[11px]">' +
                  '<tr><th class="p-3">Semana</th><th class="p-3">Momento</th><th class="p-3">Actividades Didácticas</th><th class="p-3">Entregable / Evidencia</th><th class="p-3">Medio Tecnológico</th></tr>' +
                '</thead>' +
                '<tbody>' + calendarRowsHtml + '</tbody>' +
              '</table>' +
            '</div>' +
          '</section>' +

          '<!-- 6. Estudio Independiente y Reglas de Comunicación con Confirmación EC0019 -->' +
          '<section class="grid grid-cols-1 lg:grid-cols-2 gap-5">' +
            '<div class="rounded-2xl bg-obsidian-900 border border-slate-800 p-5 space-y-3">' +
              '<div class="flex items-center justify-between gap-2 flex-wrap">' +
                '<h3 class="text-base font-extrabold text-white">🧠 Técnicas de Estudio Independiente (EC0019 E0273)</h3>' +
                '<button type="button" id="guia-confirm-study-btn" ' +
                  'data-hint-title="Confirmar Recepción de Técnicas de Estudio (EC0019)" ' +
                  'data-hint-meaning="Confirma al tutor que revisaste las recomendaciones para estudiar de forma autónoma en línea." ' +
                  'data-hint-action="Haz clic o toca para registrar tu acuse de recepción." ' +
                  'class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ' + (studyOk ? 'bg-emerald-400/20 border-emerald-400/60 text-emerald-200' : 'bg-cyan-400/15 border-cyan-400/50 text-cyan-200 hover:bg-cyan-400/25') + '">' +
                  (studyOk ? '✓ Confirmado (' + esc(state.tutoring.studyTipsConfirmedAt) + ')' : 'Confirmar recepción') +
                '</button>' +
              '</div>' +
              '<div class="space-y-2">' +
                C.studyTechniques.map(function (t) {
                  return '<div class="p-3 rounded-xl bg-obsidian-950 border border-slate-800 text-xs"><div class="font-bold text-amber-300">' + esc(t.title) + '</div><p class="text-slate-300 mt-0.5">' + esc(t.detail) + '</p></div>';
                }).join('') +
              '</div>' +
            '</div>' +

            '<div class="rounded-2xl bg-obsidian-900 border border-slate-800 p-5 space-y-3">' +
              '<div class="flex items-center justify-between gap-2 flex-wrap">' +
                '<h3 class="text-base font-extrabold text-white">🤝 Reglas de Comunicación y Corresponsabilidad</h3>' +
                '<button type="button" id="guia-confirm-rules-btn" ' +
                  'data-hint-title="Confirmar Compromiso de Corresponsabilidad (EC0019)" ' +
                  'data-hint-meaning="Registra que conoces los medios oficiales (Foro, Chat, Correo) y aceptas las reglas de participación activa." ' +
                  'data-hint-action="Haz clic o toca para firmar tu compromiso en este navegador." ' +
                  'class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ' + (rulesOk ? 'bg-emerald-400/20 border-emerald-400/60 text-emerald-200' : 'bg-amber-400/15 border-amber-400/50 text-amber-200 hover:bg-amber-400/25') + '">' +
                  (rulesOk ? '✓ Compromiso aceptado' : 'Aceptar compromiso') +
                '</button>' +
              '</div>' +
              '<ul class="space-y-2">' +
                C.communicationRules.map(function (r) {
                  return '<li class="p-3 rounded-xl bg-obsidian-950 border border-slate-800 text-xs text-slate-300 leading-relaxed">• ' + esc(r) + '</li>';
                }).join('') +
              '</ul>' +
            '</div>' +
          '</section>' +

          '<!-- 7. Estándares CONOCER Cubiertos y Fuentes de Consulta -->' +
          '<section class="rounded-2xl bg-obsidian-900 border border-slate-800 p-5 space-y-4">' +
            '<h3 class="text-base sm:text-lg font-extrabold text-white">🏅 Matriz de Cumplimiento CONOCER</h3>' +
            '<div class="grid grid-cols-1 md:grid-cols-2 gap-3">' + standardsHtml + '</div>' +
            '<div class="pt-3 border-t border-slate-800 space-y-2">' +
              '<h4 class="text-sm font-extrabold text-cyan-300">📚 Fuentes de Consulta Documentales y en Internet (EC0050 / EC0301)</h4>' +
              '<ul class="space-y-2">' + sourcesHtml + '</ul>' +
            '</div>' +
          '</section>' +

        '</div>';

      global.VoltioFacil.Hints.auditCoverage();
    },

    bindEvents: function () {
      const State = global.VoltioFacil.State;

      document.addEventListener('click', function (e) {
        if (e.target.closest('#guia-confirm-access-btn')) {
          const prof = State.get().profile;
          if (!prof.name || prof.name === 'Participante') {
            const modal = document.getElementById('student-profile-modal');
            if (modal) modal.classList.remove('hidden');
          }
          State.confirmTutoringItem('accessConfirmedAt');
          return;
        }
        if (e.target.closest('#guia-confirm-study-btn')) {
          State.confirmTutoringItem('studyTipsConfirmedAt');
          return;
        }
        if (e.target.closest('#guia-confirm-rules-btn')) {
          State.confirmTutoringItem('rulesConfirmedAt');
          return;
        }
        if (e.target.closest('#guia-open-profile-btn')) {
          const modal = document.getElementById('student-profile-modal');
          if (modal) modal.classList.remove('hidden');
          return;
        }
        const evalJump = e.target.closest('[data-goto-eval]');
        if (evalJump) {
          State.setEvalSubTab(evalJump.getAttribute('data-goto-eval'));
          State.setTab('evaluaciones');
          global.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    }
  };

  global.VoltioFacil = global.VoltioFacil || {};
  global.VoltioFacil.GuiaView = GuiaView;
})(window);
