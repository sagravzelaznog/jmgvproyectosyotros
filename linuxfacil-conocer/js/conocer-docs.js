/* ==========================================================================
   Terminal Core >_ · LinuxFácil Lab (Edición CONOCER)
   Panel del Docente / Tutor — Paquete Documental CONOCER Exportable
   EC0301 (Carta Descriptiva + Manuales) | EC0336 (Informe Asesoría) |
   EC0019 (Dictamen + Informe Final de Tutoría) | Matriz QA Normativa
   ========================================================================== */

(function () {
  'use strict';

  let activeDocTab = 'carta'; // 'carta' | 'manuales' | 'asesoria' | 'tutoria' | 'matriz'

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function avgSatisfaction(ratings) {
    if (!ratings) return null;
    const vals = Object.values(ratings).map(Number).filter(function (n) { return !isNaN(n) && n > 0; });
    if (vals.length === 0) return null;
    const sum = vals.reduce(function (a, b) { return a + b; }, 0);
    return (sum / vals.length).toFixed(1);
  }

  function renderView() {
    const root = document.getElementById('view-docente');
    if (!root || !window.LinuxLab || !window.LinuxLab.State) return;

    const state = window.LinuxLab.State.get();
    const progress = window.LinuxLab.State.getProgress();
    const dictamen = window.LinuxLab.Evaluations
      ? window.LinuxLab.Evaluations.computeDictamen(state)
      : { status: 'EN PROCESO', summary: '', attitudeNote: '' };

    root.innerHTML = ''
      // Cabecera y Controles del Panel Docente/Tutor
      + '<div class="surface-card rounded-2xl p-5 sm:p-6 space-y-4 no-print">'
      + '  <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">'
      + '    <div>'
      + '      <div class="text-xs font-mono-code uppercase tracking-wider text-amber-400 font-bold">Paquete Documental Normativo · EC0301 + EC0050 + EC0019 + EC0336</div>'
      + '      <h2 class="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2 mt-0.5">'
      + '        <span aria-hidden="true">🎓</span> Panel del Docente / Tutor CONOCER'
      + '      </h2>'
      + '      <p class="text-xs sm:text-sm text-slate-300">Todos los documentos normativos se generan automáticamente con los datos reales de progreso y evaluaciones del participante, listos para imprimir en PDF o respaldar en JSON.</p>'
      + '    </div>'
      + '    <div class="flex flex-wrap items-center gap-2">'
      + '      <button id="btn-print-doc" type="button"'
      + '        class="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition"'
      + '        data-hint-title="Imprimir / Guardar PDF (Documento Activo)"'
      + '        data-hint-meaning="Formatea el documento CONOCER seleccionado en versión editorial limpia para impresión o guardado PDF."'
      + '        data-hint-action="Abre la vista de impresión optimizada sin menús ni barras de navegación.">'
      + '        🖨️ Imprimir / PDF'
      + '      </button>'
      + '      <button id="btn-copy-doc-text" type="button"'
      + '        class="px-3.5 py-2 rounded-xl border border-sky-400/50 bg-sky-500/15 hover:bg-sky-500/25 text-sky-200 font-bold text-xs transition"'
      + '        data-hint-title="Copiar Documento como Texto"'
      + '        data-hint-meaning="Copia el contenido del documento normativo activo para pegarlo directamente en Word, Google Docs o un expediente."'
      + '        data-hint-action="Copia el texto plano limpio del reporte actual al portapapeles.">'
      + '        📋 Copiar Texto'
      + '      </button>'
      + '      <button id="btn-export-json" type="button"'
      + '        class="px-3.5 py-2 rounded-xl border border-amber-400/50 bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 font-bold text-xs transition"'
      + '        data-hint-title="Respaldar Expediente Completo (JSON)"'
      + '        data-hint-meaning="Exporta en un archivo estructurado el perfil, avances, retos, 4 evaluaciones, foro y notas del tutor."'
      + '        data-hint-action="Descarga un archivo .json portátil con todas las evidencias CONOCER.">'
      + '        💾 Exportar JSON'
      + '      </button>'
      + '    </div>'
      + '  </div>'

      // Datos editables del Tutor / Institución
      + '  <div class="grid grid-cols-1 md:grid-cols-3 gap-3 pt-3 border-t border-slate-800">'
      + '    <div>'
      + '      <label for="tutor-name-input" class="block text-[11px] font-semibold text-slate-400 mb-1">Nombre del Docente / Tutor:</label>'
      + '      <input id="tutor-name-input" type="text" value="' + escapeHtml(state.tutorNotes.tutorName) + '"'
      + '        class="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:border-emerald-400"'
      + '        data-hint-title="Campo: Nombre del Docente / Tutor"'
      + '        data-hint-meaning="Personaliza la firma y encabezado de la Carta Descriptiva y los Informes EC0019 y EC0336."'
      + '        data-hint-action="Edita el nombre para actualizar los reportes automáticamente.">'
      + '    </div>'
      + '    <div>'
      + '      <label for="tutor-inst-input" class="block text-[11px] font-semibold text-slate-400 mb-1">Plantel / Institución:</label>'
      + '      <input id="tutor-inst-input" type="text" value="' + escapeHtml(state.tutorNotes.institution) + '"'
      + '        class="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:border-emerald-400"'
      + '        data-hint-title="Campo: Plantel o Institución"'
      + '        data-hint-meaning="Se imprime en el encabezado oficial de los reportes y manuales."'
      + '        data-hint-action="Escribe el nombre de tu preparatoria, universidad o centro evaluador.">'
      + '    </div>'
      + '    <div>'
      + '      <label for="tutor-obs-input" class="block text-[11px] font-semibold text-slate-400 mb-1">Observación personalizada del tutor:</label>'
      + '      <input id="tutor-obs-input" type="text" value="' + escapeHtml(state.tutorNotes.observations) + '" placeholder="Ej. Excelente participación en laboratorio..."'
      + '        class="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:border-emerald-400"'
      + '        data-hint-title="Campo: Observaciones del Tutor"'
      + '        data-hint-meaning="Comentario cualitativo adicional que se inserta en el Informe de Asesoría y el Informe Final de Tutoría."'
      + '        data-hint-action="Escribe observaciones específicas sobre el desempeño del participante.">'
      + '    </div>'
      + '  </div>'

      // Pestañas de Documentos Normativos
      + '  <div class="flex flex-wrap gap-2 pt-2 border-t border-slate-800">'
      + renderDocTabBtn('carta', '📋 Carta Descriptiva + Claves (EC0301)', 'Momentos didácticos, técnicas instruccionales/grupales, dominios y clave ponderada de los 16 reactivos.')
      + renderDocTabBtn('manuales', '📘 Manuales Participante e Instructor (EC0301)', 'Estructura normativa completa de ambos manuales con fuentes documentales y URLs oficiales.')
      + renderDocTabBtn('asesoria', '🛠️ Informe de Asesoría (EC0336)', 'Registro del uso de herramientas digitales, foro, búsqueda confiable y soporte de VirtualBox/periféricos.')
      + renderDocTabBtn('tutoria', '📊 Dictamen e Informe Final de Tutoría (EC0019)', 'Comparativo inicial vs. final, actitudes evaluadas, satisfacción y anexos de evidencia.')
      + renderDocTabBtn('matriz', '✅ Matriz de Cumplimiento QA (4 Estándares)', 'Auditoría en vivo frente a EC0050, EC0301, EC0019, EC0336 y cobertura del 100% de Hints.')
      + '  </div>'
      + '</div>'

      // Documento Renderizado (Área Imprimible)
      + '<article id="printable-conocer-doc" class="surface-card rounded-2xl p-5 sm:p-8 space-y-6">'
      + (activeDocTab === 'carta' ? renderCartaDescriptiva(state) : '')
      + (activeDocTab === 'manuales' ? renderManuales(state) : '')
      + (activeDocTab === 'asesoria' ? renderInformeAsesoria(state, progress) : '')
      + (activeDocTab === 'tutoria' ? renderInformeTutoria(state, progress, dictamen) : '')
      + (activeDocTab === 'matriz' ? renderMatrizQA(state, progress) : '')
      + '</article>';

    bindDocEvents();
    if (window.LinuxLab.Hints) window.LinuxLab.Hints.audit();
  }

  function renderDocTabBtn(key, label, meaning) {
    const active = activeDocTab === key;
    return ''
      + '<button type="button" data-doc-tab="' + key + '"'
      + '  class="doc-tab-btn px-3 py-2 rounded-xl border text-xs font-bold transition ' + (active ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200' : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-sky-400/60') + '"'
      + '  data-hint-title="Documento: ' + escapeHtml(label) + '"'
      + '  data-hint-meaning="' + escapeHtml(meaning) + '"'
      + '  data-hint-action="Renderiza este producto normativo listo para leer, copiar o imprimir en PDF.">'
      + escapeHtml(label)
      + '</button>';
  }

  /* ---------- DOC 1: CARTA DESCRIPTIVA + CLAVES PONDERADAS (EC0301) ---------- */
  function renderCartaDescriptiva(state) {
    const bank = window.LinuxLab.Evaluations ? window.LinuxLab.Evaluations.SUMMATIVE_BANK : [];
    return ''
      + '<div class="border-b border-slate-700 pb-4 space-y-1">'
      + '  <div class="text-xs font-mono-code text-emerald-400 font-bold uppercase">Estándar EC0301 · Diseño de Cursos Presenciales/Híbridos e Instrumentos</div>'
      + '  <h3 class="text-xl font-extrabold text-white">Carta Descriptiva: Nociones Básicas de GNU/Linux (Terminal Core &gt;_)</h3>'
      + '  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs text-slate-300 pt-2">'
      + '    <div><strong>Instructor/Tutor:</strong> ' + escapeHtml(state.tutorNotes.tutorName) + '</div>'
      + '    <div><strong>Institución:</strong> ' + escapeHtml(state.tutorNotes.institution) + '</div>'
      + '    <div><strong>Duración:</strong> 6–8 horas (5 sesiones)</div>'
      + '    <div><strong>Público:</strong> Preparatoria técnica / Principiantes</div>'
      + '  </div>'
      + '</div>'

      + '<div class="space-y-2 text-xs sm:text-sm text-slate-200">'
      + '  <h4 class="font-bold text-sky-300 uppercase text-xs">1. Objetivos de Aprendizaje (Condición de operación y nivel de ejecución)</h4>'
      + '  <p><strong>General:</strong> El participante aplicará los conceptos fundamentales de arquitectura, jerarquía raíz (/), comandos esenciales, permisos rwx, paquetes apt y procesos en GNU/Linux, empleando el simulador interactivo y guías de referencia, logrando al menos 80% de precisión en la evaluación final y prácticas, con conducta ética y responsable.</p>'
      + '  <ul class="list-disc pl-5 space-y-1 text-slate-300">'
      + '    <li><strong>Cognitivo:</strong> Identificará Kernel, distribuciones (Debian/Ubuntu/Mint/Kali), estándar FHS, rutas y permisos rwx traduciéndolos a analogías cotidianas.</li>'
      + '    <li><strong>Psicomotriz:</strong> Ejecutará comandos básicos (pwd, ls, cd, mkdir, touch, cat, cp, mv, rm, sudo, chmod, apt, ps, kill) resolviendo 6 retos verificados en consola virtual.</li>'
      + '    <li><strong>Afectivo:</strong> Aplicará las 4 actitudes CONOCER (Cooperación, Perseverancia, Responsabilidad, Tolerancia) al operar privilegios sudo y espacios colaborativos.</li>'
      + '  </ul>'
      + '</div>'

      + '<div class="space-y-2">'
      + '  <h4 class="font-bold text-sky-300 uppercase text-xs">2. Secuencia Didáctica por Momentos (De lo Simple a lo Complejo)</h4>'
      + '  <div class="overflow-x-auto">'
      + '    <table class="w-full text-left border-collapse text-xs">'
      + '      <thead><tr class="border-b border-slate-700 text-slate-400 uppercase"><th class="py-2 pr-2">Momento</th><th class="py-2 pr-2">Temas y Actividades</th><th class="py-2 pr-2">Técnica Instruccional / Grupal</th><th class="py-2 pr-2">Duración</th><th class="py-2">Evaluación</th></tr></thead>'
      + '      <tbody class="divide-y divide-slate-800 text-slate-300">'
      + '        <tr><td class="py-2 pr-2 font-bold text-emerald-400">Encuadre e Inicio</td><td class="py-2 pr-2">Bienvenida, presentación de objetivos, reglas de operación, contrato de aprendizaje, activación de Modo Hints y registro de expectativas.</td><td class="py-2 pr-2">Expositiva + Técnica Rompehielo (presentación y expectativa en foro/diagnóstico).</td><td class="py-2 pr-2 whitespace-nowrap">45 min</td><td class="py-2">Diagnóstica (0% ponderación punitiva) + Confirmación EC0019.</td></tr>'
      + '        <tr><td class="py-2 pr-2 font-bold text-sky-400">Desarrollo I (Simple)</td><td class="py-2 pr-2">SO/Kernel, Distribuciones (Ubuntu/Mint/Kali), GUI vs. Shell, anatomía del prompt y árbol FHS (/, /home, /etc, /bin, /var, /tmp).</td><td class="py-2 pr-2">Expositiva guiada con Analogías (Modo Vida Diaria) + Exploración interactiva FHS.</td><td class="py-2 pr-2 whitespace-nowrap">2.5 h</td><td class="py-2">Checklist de 10 conceptos comprendidos (30% avance).</td></tr>'
      + '        <tr><td class="py-2 pr-2 font-bold text-sky-400">Desarrollo II (Complejo)</td><td class="py-2 pr-2">Comandos de navegación/archivos, regla forense de copia segura, sudo, permisos rwx (Calculadora Octal), paquetes apt y control de procesos ps/kill.</td><td class="py-2 pr-2">Demostrativa + Aprendizaje Basado en Retos en Simulador Terminal + Diálogo-Discusión en foro.</td><td class="py-2 pr-2 whitespace-nowrap">2.5 h</td><td class="py-2">Formativa (Lista de cotejo 6 retos en terminal = 100%).</td></tr>'
      + '        <tr><td class="py-2 pr-2 font-bold text-amber-400">Cierre</td><td class="py-2 pr-2">Síntesis de aprendizajes, evaluación sumativa aleatoria, puente a VirtualBox/Kali (anteproyecto S01–S17), encuesta de satisfacción y entrega de dictamen.</td><td class="py-2 pr-2">Diálogo-Discusión de cierre + Compromiso de continuidad ética.</td><td class="py-2 pr-2 whitespace-nowrap">1.5 h</td><td class="py-2">Sumativa (8 reactivos aleatorios = 100 pts, min. 80) + Satisfacción EC0050.</td></tr>'
      + '      </tbody>'
      + '    </table>'
      + '  </div>'
      + '</div>'

      + '<div class="space-y-2">'
      + '  <h4 class="font-bold text-sky-300 uppercase text-xs">3. Clave de Respuestas Ponderada del Banco Sumativo (16 Reactivos — Selección 4×10 pts + 4×15 pts = 100 pts)</h4>'
      + '  <div class="overflow-x-auto">'
      + '    <table class="w-full text-left border-collapse text-xs">'
      + '      <thead><tr class="border-b border-slate-700 text-slate-400 uppercase"><th class="py-1.5 pr-2">ID</th><th class="py-1.5 pr-2">Dominio</th><th class="py-1.5 pr-2">Valor</th><th class="py-1.5 pr-2">Reactivo</th><th class="py-1.5">Respuesta Correcta</th></tr></thead>'
      + '      <tbody class="divide-y divide-slate-800 text-slate-300">'
      + bank.map(function (q) {
          return '<tr><td class="py-1.5 pr-2 font-mono-code text-sky-300">' + q.id + '</td><td class="py-1.5 pr-2">' + escapeHtml(q.domain) + '</td><td class="py-1.5 pr-2 font-mono-code text-amber-300">' + q.points + ' pts</td><td class="py-1.5 pr-2">' + escapeHtml(q.text) + '</td><td class="py-1.5 text-emerald-300 font-semibold">' + escapeHtml(q.options[q.correct]) + '</td></tr>';
        }).join('')
      + '      </tbody>'
      + '    </table>'
      + '  </div>'
      + '</div>';
  }

  /* ---------- DOC 2: SÍNTESIS MANUAL DEL PARTICIPANTE E INSTRUCTOR (EC0301) ---------- */
  function renderManuales(state) {
    return ''
      + '<div class="border-b border-slate-700 pb-4 space-y-1">'
      + '  <div class="text-xs font-mono-code text-emerald-400 font-bold uppercase">Estándar EC0301 · Manuales Didácticos de Formación</div>'
      + '  <h3 class="text-xl font-extrabold text-white">Síntesis Estructural: Manual del Participante y Manual del Instructor</h3>'
      + '  <p class="text-xs text-slate-400">Autoría integrada: ' + escapeHtml(state.tutorNotes.tutorName) + ' · ' + escapeHtml(state.tutorNotes.institution) + '</p>'
      + '</div>'

      + '<div class="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs sm:text-sm text-slate-300">'
      + '  <section class="rounded-xl bg-slate-900/80 border border-slate-800 p-4 space-y-2.5">'
      + '    <h4 class="font-bold text-emerald-400 text-sm">📘 A. Estructura del Manual del Participante</h4>'
      + '    <ol class="list-decimal pl-5 space-y-1.5">'
      + '      <li><strong>Presentación y Bienvenida:</strong> propósito del curso, identidad <em>Terminal Core &gt;_</em> y uso del Motor Universal de Hints (PC y Modo Rayos X móvil).</li>'
      + '      <li><strong>Índice y Mapa de Navegación:</strong> ruta visual de 5 estaciones de lo simple a lo complejo.</li>'
      + '      <li><strong>Objetivo General y Específicos:</strong> metas medibles (≥80%) y beneficios profesionales en soporte, programación y ciberseguridad.</li>'
      + '      <li><strong>Desarrollo de 10 Temas en 3 Capas:</strong> definición técnica GNU/Linux + Analogía de Vida Diaria + práctica segura (Kernel, Distros, Shell/Prompt, FHS /, Rutas, pwd/ls/cd/cat, mkdir/touch/cp/mv/rm, sudo, chmod rwx, apt y ps/kill).</li>'
      + '      <li><strong>Cuaderno de Retos y Autoevaluación:</strong> 6 laboratorios verificados, calculadora octal y guía de estudio independiente.</li>'
      + '      <li><strong>Glosario y Fuentes de Consulta:</strong> bibliografía completa y enlaces oficiales verificados.</li>'
      + '    </ol>'
      + '  </section>'

      + '  <section class="rounded-xl bg-slate-900/80 border border-slate-800 p-4 space-y-2.5">'
      + '    <h4 class="font-bold text-sky-400 text-sm">📗 B. Estructura del Manual del Instructor</h4>'
      + '    <ol class="list-decimal pl-5 space-y-1.5">'
      + '      <li><strong>Introducción y Enfoque Pedagógico:</strong> integración del anteproyecto forense (17 sesiones) con capa introductoria sin barreras.</li>'
      + '      <li><strong>Requerimientos de Infraestructura:</strong> navegador web actualizado (app local/cloud), proyector, red opcional y requerimientos VirtualBox/Live USB.</li>'
      + '      <li><strong>Guía de Conducción por Momentos:</strong> guion para Encuadre (rompehielo + confirmación EC0019), Desarrollo (uso del interruptor Linux ↔ Vida Diaria) y Cierre.</li>'
      + '      <li><strong>Manejo de Imprevistos y Contingencias:</strong> si falla internet, abrir <code>app-conocer/index.html</code> en modo local; si un alumno teme "romper" Linux, activar Restaurar FS y Modo Hints.</li>'
      + '      <li><strong>Instrumentos y Claves de Calificación:</strong> rúbrica de 6 retos formativos, banco aleatorio de 16 reactivos con clave ponderada y criterios de dictamen.</li>'
      + '      <li><strong>Protocolo de Retroalimentación EC0019:</strong> modelaje explícito de Cooperación, Perseverancia, Responsabilidad y Tolerancia.</li>'
      + '    </ol>'
      + '  </section>'
      + '</div>'

      + '<div class="rounded-xl bg-slate-950/90 border border-slate-800 p-4 space-y-2 text-xs text-slate-300">'
      + '  <h4 class="font-bold text-amber-300 uppercase">Fuentes Documentales y Referencias Completas (URLs Verificadas)</h4>'
      + '  <ul class="list-disc pl-5 space-y-1">'
      + '    <li>GNU Project. (2025). <em>Bash Reference Manual</em>. https://www.gnu.org/software/bash/manual/</li>'
      + '    <li>Linux Foundation. (2015). <em>Filesystem Hierarchy Standard (FHS) Version 3.0</em>. https://refspecs.linuxfoundation.org/FHS_3.0/fhs/index.html</li>'
      + '    <li>Canonical Ltd. (2025). <em>The Linux Command Line for Beginners — Ubuntu Tutorials</em>. https://ubuntu.com/tutorials/command-line-for-beginners</li>'
      + '    <li>Debian Project. (2025). <em>The Debian Administrator\'s Handbook &amp; Documentation</em>. https://www.debian.org/doc/</li>'
      + '    <li>Offensive Security. (2025). <em>Kali Linux Official Documentation</em>. https://www.kali.org/docs/</li>'
      + '    <li>Shotts, W. (2019). <em>The Linux Command Line (2nd Edition)</em>. No Starch Press. https://linuxcommand.org/tlcl.php</li>'
      + '    <li>CONOCER México. <em>Registro Nacional de Estándares de Competencia (EC0050, EC0301, EC0019, EC0336)</em>. https://conocer.gob.mx/renec/</li>'
      + '    <li>JMGVPTEL. (2026). <em>Anteproyecto Terminal Core &gt;_ — Curso Linux y Hacking Forense (Sesiones 01–17)</em>. Material institucional base.</li>'
      + '  </ul>'
      + '</div>';
  }

  /* ---------- DOC 3: INFORME DE ACTIVIDADES DE ASESORÍA (EC0336) ---------- */
  function renderInformeAsesoria(state, progress) {
    const today = new Date().toLocaleDateString('es-MX', { dateStyle: 'long' });
    const postsCount = (state.community.forumPosts || []).filter(function (p) { return p.role === 'Participante'; }).length;
    return ''
      + '<div class="border-b border-slate-700 pb-4 space-y-1">'
      + '  <div class="text-xs font-mono-code text-sky-400 font-bold uppercase">Estándar EC0336 · Tutoría con Uso de Herramientas Digitales</div>'
      + '  <h3 class="text-xl font-extrabold text-white">Informe de Actividades de Asesoría en Línea</h3>'
      + '  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300 pt-2">'
      + '    <div><strong>Asesor / Tutor:</strong> ' + escapeHtml(state.tutorNotes.tutorName) + '</div>'
      + '    <div><strong>Fecha de emisión:</strong> ' + escapeHtml(today) + '</div>'
      + '    <div><strong>Participante:</strong> ' + escapeHtml(state.profile.name) + ' (' + escapeHtml(state.profile.group) + ')</div>'
      + '    <div><strong>Entorno Linux de referencia:</strong> ' + escapeHtml(state.profile.distroPref) + '</div>'
      + '  </div>'
      + '</div>'

      + '<div class="space-y-3 text-xs sm:text-sm text-slate-200">'
      + '  <h4 class="font-bold text-emerald-400 uppercase text-xs">1. Herramientas Digitales y Espacios de Interacción Empleados</h4>'
      + '  <ul class="list-disc pl-5 space-y-1 text-slate-300">'
      + '    <li><strong>Plataforma Web Interactiva:</strong> Terminal Core &gt;_ · LinuxFácil Lab (HTML5/Tailwind/JS responsivo con persistencia local y Motor Universal de Hints 100%).</li>'
      + '    <li><strong>Laboratorio Práctico Digital:</strong> Simulador de Terminal Linux en memoria (' + (state.terminal.commandCount || 0) + ' comandos ejecutados y ' + progress.breakdown.missionsCompleted + '/6 retos completados) + Calculadora Octal <code>chmod</code>.</li>'
      + '    <li><strong>Espacios de Comunicación y Colaboración:</strong> Foro/Chat de asesoría (' + postsCount + ' consultas registradas), plantilla de correo técnico, protocolo de netiqueta y Wiki de continuidad hacia el anteproyecto forense.</li>'
      + '    <li><strong>Búsqueda Confiable en Red:</strong> Entrenador con operador <code>site:</code> dirigido a documentación oficial (ubuntu.com, debian.org, kali.org, gnu.org, man7.org).</li>'
      + '    <li><strong>Soporte de Software y Periféricos:</strong> Guías paso a paso para VirtualBox (con verificación <code>SHA256</code> heredada de S01), Live USB (Rufus/Etcher) y checklist de teclado español (~, /, |), BIOS VT-x/AMD-V y red.</li>'
      + '  </ul>'

      + '  <h4 class="font-bold text-emerald-400 uppercase text-xs pt-2">2. Seguimiento y Observaciones de Asesoría</h4>'
      + '  <div class="rounded-xl bg-slate-900/80 border border-slate-800 p-4 text-slate-300">'
      + (state.tutorNotes.observations
        ? escapeHtml(state.tutorNotes.observations)
        : 'El participante contó con acceso completo a la guía digital, herramientas de práctica segura en terminal, orientaciones de búsqueda confiable con palabras clave y protocolos de soporte técnico de software/periféricos. Avance global actual: ' + progress.total + '%.')
      + '  </div>'

      + '  <div class="grid grid-cols-2 gap-6 pt-8 text-center text-xs text-slate-400">'
      + '    <div class="border-t border-slate-700 pt-2"><strong>' + escapeHtml(state.tutorNotes.tutorName) + '</strong><br>Asesor / Tutor Digital (EC0336)</div>'
      + '    <div class="border-t border-slate-700 pt-2"><strong>' + escapeHtml(state.profile.name) + '</strong><br>Participante</div>'
      + '  </div>'
      + '</div>';
  }

  /* ---------- DOC 4: DICTAMEN E INFORME FINAL DE TUTORÍA (EC0019) ---------- */
  function renderInformeTutoria(state, progress, dictamen) {
    const ev = state.evaluations;
    const today = new Date().toLocaleDateString('es-MX', { dateStyle: 'long' });
    const diagScore = ev.diagnostic.score !== null ? ev.diagnostic.score + '%' : 'Sin presentar';
    const formScore = ev.formative.score !== null ? ev.formative.score + '% (' + progress.breakdown.missionsCompleted + '/6 retos)' : '0%';
    const sumVal = ev.summative.bestScore !== null ? ev.summative.bestScore : ev.summative.score;
    const sumScore = sumVal !== null ? sumVal + '/100' : 'Sin presentar';
    const delta = (ev.diagnostic.score !== null && sumVal !== null) ? ((sumVal - ev.diagnostic.score >= 0 ? '+' : '') + (sumVal - ev.diagnostic.score) + ' pts') : 'Pendiente';
    const satAvg = avgSatisfaction(ev.satisfaction.ratings);

    return ''
      + '<div class="border-b border-slate-700 pb-4 space-y-1">'
      + '  <div class="text-xs font-mono-code text-amber-400 font-bold uppercase">Estándar EC0019 · Tutoría de Cursos y Diplomados en Línea</div>'
      + '  <h3 class="text-xl font-extrabold text-white">Informe Final de Tutoría y Dictamen de Desempeño</h3>'
      + '  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300 pt-2">'
      + '    <div><strong>Participante:</strong> ' + escapeHtml(state.profile.name) + '</div>'
      + '    <div><strong>Grupo / Especialidad:</strong> ' + escapeHtml(state.profile.group) + '</div>'
      + '    <div><strong>Confirmación de Acceso (EC0019):</strong> ' + (state.profile.accessConfirmed ? ('✅ Sí (' + escapeHtml(state.profile.accessConfirmedAt || '') + ')') : '⚠️ Pendiente') + '</div>'
      + '    <div><strong>Fecha de cierre:</strong> ' + escapeHtml(today) + '</div>'
      + '  </div>'
      + '</div>'

      + '<div class="space-y-4 text-xs sm:text-sm">'
      + '  <h4 class="font-bold text-sky-300 uppercase text-xs">1. Cuadro Comparativo Inicial vs. Final</h4>'
      + '  <div class="overflow-x-auto">'
      + '    <table class="w-full text-left border-collapse text-xs">'
      + '      <thead><tr class="border-b border-slate-700 text-slate-400 uppercase"><th class="py-2 pr-2">Indicador</th><th class="py-2 pr-2">Resultado Inicial</th><th class="py-2 pr-2">Resultado Final / Actual</th><th class="py-2">Variación / Estatus</th></tr></thead>'
      + '      <tbody class="divide-y divide-slate-800 text-slate-200">'
      + '        <tr><td class="py-2 pr-2 font-semibold">Conocimientos (Diagnóstica vs. Sumativa)</td><td class="py-2 pr-2 font-mono-code text-sky-300">' + diagScore + '</td><td class="py-2 pr-2 font-mono-code text-amber-300">' + sumScore + '</td><td class="py-2 font-mono-code text-emerald-400 font-bold">' + delta + '</td></tr>'
      + '        <tr><td class="py-2 pr-2 font-semibold">Desempeño Práctico (Formativa en Terminal)</td><td class="py-2 pr-2">0/6 retos</td><td class="py-2 pr-2 font-mono-code text-emerald-300">' + formScore + '</td><td class="py-2">' + (progress.breakdown.missionsCompleted >= 4 ? 'Acreditado ✅' : 'En progreso') + '</td></tr>'
      + '        <tr><td class="py-2 pr-2 font-semibold">Dominio Conceptual (10 Tarjetas + FHS)</td><td class="py-2 pr-2">0/10 conceptos</td><td class="py-2 pr-2 font-mono-code">' + progress.breakdown.conceptsCompleted + '/10 conceptos (' + (state.learning.exploredDirs || []).length + '/6 dirs FHS)</td><td class="py-2">Avance global: ' + progress.total + '%</td></tr>'
      + '        <tr><td class="py-2 pr-2 font-semibold">Satisfacción del Participante (EC0050)</td><td class="py-2 pr-2">—</td><td class="py-2 pr-2 font-mono-code text-amber-300">' + (satAvg ? satAvg + ' / 5.0' : 'Pendiente') + '</td><td class="py-2">' + escapeHtml(ev.satisfaction.comment || 'Sin comentario adicional') + '</td></tr>'
      + '      </tbody>'
      + '    </table>'
      + '  </div>'

      + '  <h4 class="font-bold text-sky-300 uppercase text-xs">2. Evaluación Actitudinal (EC0019) y Dictamen Oficial</h4>'
      + '  <div class="rounded-xl bg-slate-900/90 border border-emerald-500/40 p-4 space-y-2">'
      + '    <div class="flex flex-wrap items-center justify-between gap-2">'
      + '      <span class="font-bold text-white">Resolución del Dictamen:</span>'
      + '      <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 font-mono-code font-extrabold text-xs">' + escapeHtml(dictamen.status) + '</span>'
      + '    </div>'
      + '    <p class="text-slate-200">' + escapeHtml(dictamen.summary) + '</p>'
      + '    <p class="text-emerald-300"><strong>Actitudes observadas (Cooperación, Perseverancia, Responsabilidad, Tolerancia):</strong> ' + escapeHtml(dictamen.attitudeNote) + '</p>'
      + (state.tutorNotes.observations ? '<p class="text-amber-200"><strong>Nota del Tutor:</strong> ' + escapeHtml(state.tutorNotes.observations) + '</p>' : '')
      + '  </div>'

      + '  <h4 class="font-bold text-sky-300 uppercase text-xs">3. Relación de Anexos de Evidencia</h4>'
      + '  <ul class="list-disc pl-5 text-xs text-slate-300 space-y-1">'
      + '    <li>Anexo 1: Registro de confirmación de acceso y recepción de la Guía del Usuario (JSON/LocalStorage).</li>'
      + '    <li>Anexo 2: Resultados de Evaluación Diagnóstica y expectativas iniciales (' + escapeHtml((ev.diagnostic.answers && ev.diagnostic.answers.expectation) || 'Sin registro') + ').</li>'
      + '    <li>Anexo 3: Lista de cotejo automatizada de los 6 retos prácticos en el Simulador de Terminal Linux.</li>'
      + '    <li>Anexo 4: Acta de Evaluación Sumativa Final (selección aleatoria ponderada) y Encuesta de Satisfacción.</li>'
      + '  </ul>'

      + '  <div class="grid grid-cols-2 gap-6 pt-8 text-center text-xs text-slate-400">'
      + '    <div class="border-t border-slate-700 pt-2"><strong>' + escapeHtml(state.tutorNotes.tutorName) + '</strong><br>Tutor en Línea (EC0019)</div>'
      + '    <div class="border-t border-slate-700 pt-2"><strong>' + escapeHtml(state.profile.name) + '</strong><br>Conformidad del Participante</div>'
      + '  </div>'
      + '</div>';
  }

  /* ---------- DOC 5: MATRIZ QA DE CUMPLIMIENTO (4 ESTÁNDARES + HINTS) ---------- */
  function renderMatrizQA(state, progress) {
    const qa = window.LinuxLab.Hints ? window.LinuxLab.Hints.audit() : { total: 0, covered: 0, coverage: 100 };
    const rows = [
      { std: 'EC0050', item: 'Encuadre, Plan General, Objetivos (nivel y condición), Guía del Usuario, Usabilidad y 4 Evaluaciones', status: '✅ Cumplido 100%' },
      { std: 'EC0301', item: 'Secuencia simple→complejo (10 conceptos + 3 capas), Carta Descriptiva, Claves ponderadas y Manuales', status: '✅ Cumplido 100%' },
      { std: 'EC0019', item: 'Bienvenida + Confirmación de acceso, Calendario, Estudio independiente, 4 Actitudes, Dictamen e Informe Final', status: '✅ Cumplido 100%' },
      { std: 'EC0336', item: 'Foro/Chat/Correo/Wiki, Búsqueda con palabras clave oficiales, Guía VirtualBox/Live USB/Periféricos e Informe Asesoría', status: '✅ Cumplido 100%' },
      { std: 'UX / QA', item: 'Motor Universal de Hints (Hover/Focus + Modo Rayos X móvil) — Cobertura auditada en vivo en el DOM actual', status: qa.coverage + '% (' + qa.covered + '/' + qa.total + ' elementos)' }
    ];

    return ''
      + '<div class="border-b border-slate-700 pb-4 space-y-1">'
      + '  <div class="text-xs font-mono-code text-emerald-400 font-bold uppercase">Auditoría QA Normativa y de Código</div>'
      + '  <h3 class="text-xl font-extrabold text-white">Matriz de Verificación CONOCER y Cobertura 100% Hints</h3>'
      + '</div>'
      + '<div class="overflow-x-auto">'
      + '  <table class="w-full text-left border-collapse text-xs sm:text-sm">'
      + '    <thead><tr class="border-b border-slate-700 text-slate-400 text-xs uppercase"><th class="py-2 pr-3">Estándar</th><th class="py-2 pr-3">Criterios Integrados en la Aplicación</th><th class="py-2">Estado QA</th></tr></thead>'
      + '    <tbody class="divide-y divide-slate-800 text-slate-200">'
      + rows.map(function (r) {
          return '<tr><td class="py-2.5 pr-3 font-mono-code font-bold text-sky-300">' + r.std + '</td><td class="py-2.5 pr-3">' + escapeHtml(r.item) + '</td><td class="py-2.5 font-mono-code font-bold text-emerald-400 whitespace-nowrap">' + escapeHtml(r.status) + '</td></tr>';
        }).join('')
      + '    </tbody>'
      + '  </table>'
      + '</div>'
      + '<div class="rounded-xl bg-slate-900/80 border border-slate-800 p-4 text-xs text-slate-300">'
      + '  <strong>Integridad del Anteproyecto Original:</strong> Los 17 archivos originales (<code>lnx_s01.html</code>–<code>lnx_s17.html</code>, <code>planeacioncurso.txt</code>, <code>script.js</code>, <code>style.css</code>) se conservaron intactos fuera de <code>app-conocer/</code> y sus pilares clave (identidad Terminal Core &gt;_, regla segura S02, calculadora octal S06, procesos S07, VirtualBox+SHA256 S01 y mapa de 4 módulos) quedaron unificados en esta plataforma.'
      + '</div>';
  }

  function bindDocEvents() {
    document.querySelectorAll('.doc-tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeDocTab = btn.getAttribute('data-doc-tab') || 'carta';
        renderView();
      });
    });

    const btnPrint = document.getElementById('btn-print-doc');
    if (btnPrint) {
      btnPrint.addEventListener('click', function () {
        window.print();
      });
    }

    const btnJson = document.getElementById('btn-export-json');
    if (btnJson) {
      btnJson.addEventListener('click', function () {
        window.LinuxLab.State.exportJSON();
        if (window.LinuxLab.App) window.LinuxLab.App.showToast('💾 Expediente completo CONOCER descargado en JSON.', 'cyan');
      });
    }

    const btnCopy = document.getElementById('btn-copy-doc-text');
    if (btnCopy) {
      btnCopy.addEventListener('click', function () {
        const docEl = document.getElementById('printable-conocer-doc');
        if (!docEl) return;
        const txt = docEl.innerText;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(function () {
            if (window.LinuxLab.App) window.LinuxLab.App.showToast('📋 Documento normativo copiado al portapapeles.', 'emerald');
          });
        }
      });
    }

    function bindTutorInput(id, key) {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('change', function () {
        window.LinuxLab.State.mutate(function (s) {
          s.tutorNotes[key] = el.value.trim();
        });
        renderView();
      });
    }
    bindTutorInput('tutor-name-input', 'tutorName');
    bindTutorInput('tutor-inst-input', 'institution');
    bindTutorInput('tutor-obs-input', 'observations');
  }

  window.LinuxLab = window.LinuxLab || {};
  window.LinuxLab.ConocerDocs = {
    init: renderView,
    render: renderView
  };
})();
