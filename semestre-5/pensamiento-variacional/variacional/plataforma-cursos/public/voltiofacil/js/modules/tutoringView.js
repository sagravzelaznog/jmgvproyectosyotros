/* ==========================================================================
   VoltioFácil — Vista Tutoría, Colaboración y Recursos Digitales (EC0019 · EC0336)
   Foro de Discusión, Chat de Asesoría con respuestas automáticas del tutor,
   Wiki Colaborativa, Blog, Motores de Búsqueda/Correo y Software/Periféricos.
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

  function generateTutorAutoReply(text) {
    const q = String(text || '').toLowerCase();
    if (q.indexOf('ohm') !== -1 || q.indexOf('volt') !== -1 || q.indexOf('corriente') !== -1 || q.indexOf('amper') !== -1) {
      return 'Excelente duda. Recuerda la Ley de Ohm: I = V / R. Si subes el Voltaje (presión de la bomba) sube la corriente; si subes la Resistencia (cierras la llave), la corriente baja. Compruébalo en la pestaña Laboratorio.';
    }
    if (q.indexOf('fusible') !== -1 || q.indexOf('corto') !== -1 || q.indexOf('sobrecarga') !== -1 || q.indexOf('pastilla') !== -1) {
      return '¡Muy bien observado! Cuando P = V · I supera los 25 W durante 1 segundo, el fusible abre el circuito para proteger el cableado. Antes de pulsar "Restablecer Fusible", baja el Voltaje o sube la Resistencia.';
    }
    if (q.indexOf('tierra') !== -1 || q.indexOf('pata') !== -1) {
      return 'La Puesta a Tierra (⏚, tercera pata redonda) nunca debe cortarse: crea una ruta de bajísima resistencia al suelo para desviar corrientes de fuga lejos de tu cuerpo.';
    }
    if (q.indexOf('pdf') !== -1 || q.indexOf('imprim') !== -1 || q.indexOf('correo') !== -1 || q.indexOf('perifer') !== -1) {
      return 'Para entregar tus evidencias, abre el Panel Docente → Informes y usa "Exportar Expediente JSON" o "Imprimir / Guardar PDF". Si tienes dudas con impresora o correo, revisa la sub-pestaña Software y Periféricos.';
    }
    return '¡Gracias por escribir! Recibí tu comentario y quedó registrado en el Informe de Actividades de Asesoría (EC0336). Te sugiero complementar tu consulta probando el concepto en el Simulador (Modo Eléctrico y Modo Agua) y confirmarme si quedó claro.';
  }

  const TutoringView = {
    activeSubTab: 'foro', // 'foro' | 'chat' | 'wiki' | 'blog' | 'busqueda' | 'software'
    initialized: false,

    init: function () {
      if (this.initialized) return;
      this.initialized = true;

      this.render();
      this.bindEvents();

      const self = this;
      global.VoltioFacil.State.subscribe(function (_state, changeType) {
        if (['tutoring', 'profile', 'tab'].includes(changeType)) {
          self.render();
        }
      });
    },

    render: function () {
      const container = document.getElementById('view-tutoria');
      if (!container) return;

      const State = global.VoltioFacil.State;
      const C = global.VoltioFacil.CONOCER;
      const state = State.get();
      const sub = this.activeSubTab;

      const tabs = [
        { id: 'foro', icon: '💬', label: 'Foro', meaning: 'Espacio de discusión grupal para debatir temas del curso con retroalimentación del tutor (EC0336).' },
        { id: 'chat', icon: '⚡', label: 'Chat Asesoría', meaning: 'Canal de mensajería directa para resolver dudas rápidas y registrar evidencia en el Informe de Asesoría.' },
        { id: 'wiki', icon: '📖', label: 'Wiki Glosario', meaning: 'Glosario colaborativo editable por participantes sobre términos eléctricos y de la plataforma.' },
        { id: 'blog', icon: '📰', label: 'Blog Eléctrico', meaning: 'Artículos cronológicos breves sobre seguridad y ahorro de energía en casa con caja de comentarios.' },
        { id: 'busqueda', icon: '🔎', label: 'Búsqueda y Correo', meaning: 'Orientación para usar motores de búsqueda confiables, palabras clave y envío de adjuntos por correo.' },
        { id: 'software', icon: '🖥️', label: 'Software y Periféricos', meaning: 'Guía de procesador de textos, hojas de cálculo, presentaciones, multimedia y manejo de periféricos.' }
      ];

      const tabsHtml = tabs.map(function (t) {
        const active = sub === t.id;
        return (
          '<button type="button" data-tut-tab="' + t.id + '" ' +
            'data-hint-title="Herramienta EC0336: ' + escAttr(t.label) + '" ' +
            'data-hint-meaning="' + escAttr(t.meaning) + '" ' +
            'data-hint-action="Haz clic o toca para abrir esta herramienta de colaboración o asesoría." ' +
            'class="px-3 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ' +
              (active ? 'bg-cyan-400 text-obsidian-950 border-cyan-300 shadow-neon-cyan' : 'bg-obsidian-950 border-slate-700 text-slate-300 hover:border-cyan-400/50') + '">' +
            '<span aria-hidden="true">' + t.icon + '</span><span>' + esc(t.label) + '</span>' +
          '</button>'
        );
      }).join('');

      let bodyHtml = '';

      if (sub === 'foro') {
        const allPosts = state.tutoring.forumPosts.concat(C.initialForumPosts);
        bodyHtml =
          '<div class="space-y-4 vf-fade-in">' +
            '<form id="tut-forum-form" class="p-4 rounded-2xl bg-obsidian-950 border border-slate-800 space-y-3">' +
              '<div class="text-xs font-extrabold uppercase tracking-wider text-cyan-300">Publicar nueva aportación en el Foro de Discusión</div>' +
              '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' +
                '<input type="text" id="tut-forum-topic" required placeholder="Tema (ej. Mi ejemplo de circuito en paralelo)" ' +
                  'data-hint-title="Título de tu Aportación en el Foro" ' +
                  'data-hint-meaning="Resume el tema o duda eléctrica que vas a compartir con el grupo y el tutor." ' +
                  'data-hint-action="Escribe un título breve y claro." ' +
                  'class="px-3 py-2 rounded-xl bg-obsidian-900 border border-slate-700 text-xs sm:text-sm text-white placeholder-slate-400" />' +
                '<div class="text-[11px] text-slate-400 flex items-center">Publicando como: <strong class="text-amber-300 ml-1">' + esc(state.profile.name) + '</strong></div>' +
              '</div>' +
              '<textarea id="tut-forum-body" rows="3" required placeholder="Comparte tu reflexión, analogía o duda sobre Voltaje, Ley de Ohm o Seguridad..." ' +
                'data-hint-title="Mensaje del Foro de Discusión" ' +
                'data-hint-meaning="Cuerpo de tu participación académica. El tutor responderá y quedará registrado como evidencia EC0336." ' +
                'data-hint-action="Redacta tu aporte respetando las reglas de netiqueta y pulsa Publicar." ' +
                'class="w-full px-3 py-2 rounded-xl bg-obsidian-900 border border-slate-700 text-xs sm:text-sm text-white placeholder-slate-400"></textarea>' +
              '<div class="flex justify-end">' +
                '<button type="submit" ' +
                  'data-hint-title="Publicar en el Foro de Discusión" ' +
                  'data-hint-meaning="Guarda tu aportación, genera retroalimentación inmediata del tutor y la suma al Informe de Asesoría." ' +
                  'data-hint-action="Haz clic o toca para enviar tu participación al foro." ' +
                  'class="px-4 py-2 rounded-xl bg-emerald-400 text-obsidian-950 hover:bg-emerald-300 text-xs font-extrabold transition">Publicar en Foro</button>' +
              '</div>' +
            '</form>' +

            '<div class="space-y-3">' +
              allPosts.map(function (p) {
                return (
                  '<article class="p-4 rounded-2xl bg-obsidian-950 border border-slate-800 space-y-2.5">' +
                    '<div class="flex items-center justify-between gap-2 flex-wrap">' +
                      '<div><span class="text-sm font-bold text-white">' + esc(p.topic) + '</span> <span class="text-xs text-amber-300">· ' + esc(p.author) + '</span></div>' +
                      '<span class="text-[11px] font-mono text-slate-400">' + esc(p.date) + '</span>' +
                    '</div>' +
                    '<p class="text-xs sm:text-sm text-slate-200 leading-relaxed">' + esc(p.body) + '</p>' +
                    (p.tutorReply
                      ? '<div class="p-3 rounded-xl bg-cyan-950/35 border border-cyan-400/30 text-xs text-cyan-100"><strong class="text-cyan-300">🎓 Retroalimentación del Tutor (EC0019/EC0336):</strong> ' + esc(p.tutorReply) + '</div>'
                      : '') +
                  '</article>'
                );
              }).join('') +
            '</div>' +
          '</div>';
      } else if (sub === 'chat') {
        const msgs = state.tutoring.chatMessages;
        bodyHtml =
          '<div class="space-y-4 vf-fade-in">' +
            '<div class="p-4 rounded-2xl bg-obsidian-950 border border-slate-800 space-y-3 max-h-80 overflow-y-auto">' +
              '<div class="p-3 rounded-xl bg-cyan-950/40 border border-cyan-400/30 text-xs text-cyan-100">' +
                '<div class="font-bold text-cyan-300 mb-0.5">🎓 Tutor en Línea (EC0336) · Bienvenida al Chat</div>' +
                'Hola ' + esc(state.profile.name) + ', escribe cualquier duda sobre Ley de Ohm, el fusible de 1 s, puesta a tierra, PDF o periféricos y te orientaré al instante.' +
              '</div>' +
              msgs.map(function (m) {
                const isTutor = m.sender === 'tutor';
                return (
                  '<div class="p-3 rounded-xl border text-xs ' + (isTutor ? 'bg-cyan-950/35 border-cyan-400/30 text-cyan-100' : 'bg-obsidian-900 border-amber-400/30 text-slate-100 ml-6') + '">' +
                    '<div class="flex justify-between gap-2 mb-0.5">' +
                      '<strong class="' + (isTutor ? 'text-cyan-300' : 'text-amber-300') + '">' + (isTutor ? '🎓 Tutor' : '👤 ' + esc(m.author)) + '</strong>' +
                      '<span class="font-mono text-[10px] text-slate-400">' + esc(m.date) + '</span>' +
                    '</div>' +
                    '<p class="leading-relaxed">' + esc(m.text) + '</p>' +
                  '</div>'
                );
              }).join('') +
            '</div>' +

            '<form id="tut-chat-form" class="flex flex-col sm:flex-row gap-2">' +
              '<input type="text" id="tut-chat-input" required placeholder="Escribe tu duda rápida (ej. ¿por qué salta el fusible? o ¿cómo calculo Ohm?)..." ' +
                'data-hint-title="Mensaje del Chat de Asesoría" ' +
                'data-hint-meaning="Permite enviar preguntas rápidas al tutor; las respuestas quedan documentadas en el Informe de Asesoría EC0336." ' +
                'data-hint-action="Escribe tu pregunta y pulsa Enviar." ' +
                'class="flex-1 px-3.5 py-2.5 rounded-xl bg-obsidian-950 border border-slate-700 text-xs sm:text-sm text-white placeholder-slate-400" />' +
              '<button type="submit" ' +
                'data-hint-title="Enviar Consulta al Chat" ' +
                'data-hint-meaning="Registra tu consulta y recibe orientación inmediata del tutor en línea." ' +
                'data-hint-action="Haz clic o toca para enviar tu mensaje." ' +
                'class="px-5 py-2.5 rounded-xl bg-cyan-400 text-obsidian-950 hover:bg-cyan-300 text-xs sm:text-sm font-extrabold transition">Enviar</button>' +
            '</form>' +
          '</div>';
      } else if (sub === 'wiki') {
        const entries = state.tutoring.wikiEntries.concat(C.initialWikiEntries);
        bodyHtml =
          '<div class="space-y-4 vf-fade-in">' +
            '<form id="tut-wiki-form" class="p-4 rounded-2xl bg-obsidian-950 border border-slate-800 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">' +
              '<div class="sm:col-span-4 space-y-1">' +
                '<label for="tut-wiki-term" class="text-[11px] font-bold text-amber-300">Término eléctrico o TIC</label>' +
                '<input type="text" id="tut-wiki-term" required placeholder="Ej. Multímetro digital" ' +
                  'data-hint-title="Término para la Wiki Colaborativa" ' +
                  'data-hint-meaning="Concepto eléctrico o digital que deseas agregar al glosario colectivo del curso (EC0336)." ' +
                  'data-hint-action="Escribe el nombre del término." ' +
                  'class="w-full px-3 py-2 rounded-xl bg-obsidian-900 border border-slate-700 text-xs text-white" />' +
              '</div>' +
              '<div class="sm:col-span-6 space-y-1">' +
                '<label for="tut-wiki-def" class="text-[11px] font-bold text-cyan-300">Definición con tus propias palabras</label>' +
                '<input type="text" id="tut-wiki-def" required placeholder="Instrumento que mide V, A y Ω en un circuito..." ' +
                  'data-hint-title="Definición para la Wiki" ' +
                  'data-hint-meaning="Explicación sencilla y precisa que ayuda a otros principiantes a entender el término." ' +
                  'data-hint-action="Redacta tu explicación y pulsa Agregar a la Wiki." ' +
                  'class="w-full px-3 py-2 rounded-xl bg-obsidian-900 border border-slate-700 text-xs text-white" />' +
              '</div>' +
              '<div class="sm:col-span-2">' +
                '<button type="submit" ' +
                  'data-hint-title="Guardar Aporte en la Wiki (EC0336)" ' +
                  'data-hint-meaning="Agrega tu definición colaborativa al glosario del curso y la guarda en este navegador." ' +
                  'data-hint-action="Haz clic o toca para publicar el término." ' +
                  'class="w-full px-3 py-2 rounded-xl bg-emerald-400 text-obsidian-950 hover:bg-emerald-300 text-xs font-extrabold transition">+ Agregar</button>' +
              '</div>' +
            '</form>' +

            '<div class="grid grid-cols-1 md:grid-cols-2 gap-3">' +
              entries.map(function (w) {
                return (
                  '<div class="p-3.5 rounded-xl bg-obsidian-950 border border-slate-800 space-y-1">' +
                    '<div class="flex items-center justify-between gap-2">' +
                      '<strong class="text-sm text-amber-300">' + esc(w.term) + '</strong>' +
                      '<span class="text-[10px] font-mono text-slate-400">por ' + esc(w.author) + '</span>' +
                    '</div>' +
                    '<p class="text-xs text-slate-300 leading-relaxed">' + esc(w.definition) + '</p>' +
                  '</div>'
                );
              }).join('') +
            '</div>' +
          '</div>';
      } else if (sub === 'blog') {
        bodyHtml =
          '<div class="space-y-4 vf-fade-in">' +
            '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
              C.blogArticles.map(function (a) {
                return (
                  '<article class="p-4 rounded-2xl bg-obsidian-950 border border-slate-800 space-y-2">' +
                    '<div class="text-[11px] font-mono text-cyan-300">' + esc(a.date) + '</div>' +
                    '<h4 class="text-sm sm:text-base font-extrabold text-white">' + esc(a.title) + '</h4>' +
                    '<p class="text-xs sm:text-sm text-slate-300 leading-relaxed">' + esc(a.summary) + '</p>' +
                  '</article>'
                );
              }).join('') +
            '</div>' +

            '<form id="tut-blog-form" class="p-4 rounded-2xl bg-obsidian-950 border border-slate-800 flex flex-col sm:flex-row gap-2">' +
              '<input type="text" id="tut-blog-input" required placeholder="Deja tu comentario sobre los artículos del Blog..." ' +
                'data-hint-title="Comentario en el Blog del Curso" ' +
                'data-hint-meaning="Comparte cómo aplicas estos consejos de ahorro y seguridad eléctrica en tu casa." ' +
                'data-hint-action="Escribe tu comentario y pulsa Comentar." ' +
                'class="flex-1 px-3.5 py-2 rounded-xl bg-obsidian-900 border border-slate-700 text-xs sm:text-sm text-white" />' +
              '<button type="submit" ' +
                'data-hint-title="Publicar Comentario en el Blog (EC0336)" ' +
                'data-hint-meaning="Registra tu participación colaborativa en el Blog educativo." ' +
                'data-hint-action="Haz clic o toca para publicar tu comentario." ' +
                'class="px-4 py-2 rounded-xl bg-amber-400 text-obsidian-950 hover:bg-amber-300 text-xs font-extrabold transition">Comentar</button>' +
            '</form>' +

            (state.tutoring.blogComments.length > 0
              ? '<div class="space-y-2">' + state.tutoring.blogComments.map(function (cm) {
                  return '<div class="p-3 rounded-xl bg-obsidian-950 border border-slate-800 text-xs"><strong class="text-amber-300">' + esc(cm.author) + '</strong> <span class="text-slate-500 font-mono">(' + esc(cm.date) + ')</span>: <span class="text-slate-200">' + esc(cm.text) + '</span></div>';
                }).join('') + '</div>'
              : '') +
          '</div>';
      } else if (sub === 'busqueda') {
        const g = C.searchAndEmailGuide;
        bodyHtml =
          '<div class="grid grid-cols-1 lg:grid-cols-2 gap-4 vf-fade-in">' +
            '<div class="p-4 rounded-2xl bg-obsidian-950 border border-slate-800 space-y-3">' +
              '<h4 class="text-sm font-extrabold text-cyan-300">🔎 Motores de Búsqueda Confiables y Palabras Clave (EC0336 E1132)</h4>' +
              '<div class="space-y-2">' +
                g.engines.map(function (en) {
                  return '<div class="p-2.5 rounded-xl bg-obsidian-900 border border-slate-800 text-xs"><strong class="text-white">' + esc(en.name) + ':</strong> <span class="text-slate-300">' + esc(en.tip) + '</span></div>';
                }).join('') +
              '</div>' +
              '<div class="space-y-1.5 pt-2 border-t border-slate-800">' +
                '<div class="text-xs font-bold text-amber-300">Ejemplos de palabras clave efectivas:</div>' +
                g.keywords.map(function (kw) {
                  return '<code class="block p-2 rounded-lg bg-slate-900 text-emerald-300 text-xs font-mono">' + esc(kw) + '</code>';
                }).join('') +
              '</div>' +
            '</div>' +

            '<div class="p-4 rounded-2xl bg-obsidian-950 border border-slate-800 space-y-3">' +
              '<h4 class="text-sm font-extrabold text-amber-300">📧 Uso de Administradores de Correo y Adjuntos (EC0336 E1132)</h4>' +
              '<ul class="space-y-2 text-xs text-slate-300">' +
                g.emailTips.map(function (tip) {
                  return '<li class="p-2.5 rounded-xl bg-obsidian-900 border border-slate-800">• ' + esc(tip) + '</li>';
                }).join('') +
              '</ul>' +
              '<div class="p-3 rounded-xl bg-emerald-950/30 border border-emerald-400/30 text-xs text-emerald-200">' +
                '💡 Herramientas comunes en cualquier administrador de correo (Gmail, Outlook, Yahoo): <strong>Redactar, Para/CC, Asunto, Adjuntar archivo (📎), Enviados y Correo no deseado (Spam)</strong>.' +
              '</div>' +
            '</div>' +
          '</div>';
      } else if (sub === 'software') {
        const sp = C.softwareAndPeripherals;
        bodyHtml =
          '<div class="grid grid-cols-1 lg:grid-cols-2 gap-4 vf-fade-in">' +
            '<div class="p-4 rounded-2xl bg-obsidian-950 border border-slate-800 space-y-2.5">' +
              '<h4 class="text-sm font-extrabold text-cyan-300">💻 Guía de Software de Apoyo al Curso (EC0336 E1133)</h4>' +
              sp.software.map(function (s) {
                return '<div class="p-3 rounded-xl bg-obsidian-900 border border-slate-800 text-xs"><div class="font-bold text-amber-300">' + esc(s.name) + '</div><p class="text-slate-300 mt-0.5">' + esc(s.use) + '</p></div>';
              }).join('') +
            '</div>' +

            '<div class="p-4 rounded-2xl bg-obsidian-950 border border-slate-800 space-y-2.5">' +
              '<h4 class="text-sm font-extrabold text-emerald-300">🖱️ Instalación y Manejo de Periféricos (EC0336 E1133)</h4>' +
              sp.peripherals.map(function (p) {
                return '<div class="p-3 rounded-xl bg-obsidian-900 border border-slate-800 text-xs"><div class="font-bold text-white">' + esc(p.name) + '</div><p class="text-slate-300 mt-0.5">' + esc(p.tip) + '</p></div>';
              }).join('') +
            '</div>' +
          '</div>';
      }

      container.innerHTML =
        '<div class="space-y-5 vf-fade-in">' +
          '<div class="rounded-2xl bg-obsidian-900 border border-slate-800 p-4 sm:p-5 space-y-4">' +
            '<div>' +
              '<span class="px-2.5 py-0.5 rounded-full bg-cyan-400/15 border border-cyan-400/40 text-cyan-300 text-xs font-bold">EC0019 · EC0336 · Tutoría y Colaboración en Línea</span>' +
              '<h2 class="text-lg sm:text-xl font-extrabold text-white mt-1.5">Espacios de Tutoría, Comunicación y Recursos Digitales</h2>' +
              '<p class="text-xs sm:text-sm text-slate-300 mt-0.5">Toda tu actividad en Foro, Chat, Wiki y Blog se guarda automáticamente como evidencia en el <strong>Informe de Actividades de Asesoría</strong> del Panel Docente.</p>' +
            '</div>' +
            '<div class="flex flex-wrap gap-2">' + tabsHtml + '</div>' +
          '</div>' +

          '<div class="rounded-2xl bg-obsidian-900 border border-slate-800 p-4 sm:p-5">' +
            bodyHtml +
          '</div>' +
        '</div>';

      global.VoltioFacil.Hints.auditCoverage();
    },

    bindEvents: function () {
      const self = this;
      const State = global.VoltioFacil.State;

      document.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-tut-tab]');
        if (btn) {
          self.activeSubTab = btn.getAttribute('data-tut-tab');
          self.render();
        }
      });

      document.addEventListener('submit', function (e) {
        if (!e.target) return;
        const prof = State.get().profile;
        const author = prof.name || 'Participante';

        if (e.target.id === 'tut-forum-form') {
          e.preventDefault();
          const topicEl = document.getElementById('tut-forum-topic');
          const bodyEl = document.getElementById('tut-forum-body');
          if (!topicEl || !bodyEl || !topicEl.value.trim() || !bodyEl.value.trim()) return;
          const bodyText = bodyEl.value.trim();
          State.addForumPost({
            id: 'fp-' + Date.now(),
            author: author,
            role: 'Participante',
            topic: topicEl.value.trim(),
            date: State.nowIso(),
            body: bodyText,
            tutorReply: generateTutorAutoReply(topicEl.value + ' ' + bodyText)
          });
          return;
        }

        if (e.target.id === 'tut-chat-form') {
          e.preventDefault();
          const inp = document.getElementById('tut-chat-input');
          if (!inp || !inp.value.trim()) return;
          const text = inp.value.trim();
          State.addChatMessage({ sender: 'user', author: author, text: text, date: State.nowIso() });
          State.addChatMessage({ sender: 'tutor', author: 'Tutor EC0336', text: generateTutorAutoReply(text), date: State.nowIso() });
          return;
        }

        if (e.target.id === 'tut-wiki-form') {
          e.preventDefault();
          const termEl = document.getElementById('tut-wiki-term');
          const defEl = document.getElementById('tut-wiki-def');
          if (!termEl || !defEl || !termEl.value.trim() || !defEl.value.trim()) return;
          State.addWikiEntry({
            id: 'wk-' + Date.now(),
            term: termEl.value.trim(),
            definition: defEl.value.trim(),
            author: author
          });
          return;
        }

        if (e.target.id === 'tut-blog-form') {
          e.preventDefault();
          const inp = document.getElementById('tut-blog-input');
          if (!inp || !inp.value.trim()) return;
          State.addBlogComment({
            id: 'bc-' + Date.now(),
            author: author,
            text: inp.value.trim(),
            date: State.nowIso()
          });
        }
      });
    }
  };

  global.VoltioFacil = global.VoltioFacil || {};
  global.VoltioFacil.TutoringView = TutoringView;
})(window);
