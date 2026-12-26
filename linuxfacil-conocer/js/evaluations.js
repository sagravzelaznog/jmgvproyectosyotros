/* ==========================================================================
   Terminal Core >_ · LinuxFácil Lab (Edición CONOCER)
   Batería de 4 Evaluaciones por Competencias (EC0050 + EC0301 + EC0019)
   1) Diagnóstica | 2) Formativa (Terminal) | 3) Sumativa Aleatoria | 4) Satisfacción
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- 1. Banco de Reactivos: Evaluación Diagnóstica (6 reactivos) ---------- */
  const DIAGNOSTIC_QUESTIONS = [
    {
      id: 'd1',
      text: '¿Qué función principal cumple el Kernel dentro de GNU/Linux?',
      options: [
        'Dibujar íconos de colores en el fondo de pantalla.',
        'Actuar como núcleo que coordina hardware (CPU, RAM, discos) y programas.',
        'Navegar por páginas web como Chrome o Firefox.',
        'Guardar únicamente fotos y videos del usuario.'
      ],
      correct: 1,
      feedback: 'El Kernel es el "director de orquesta" y motor del sistema: traduce órdenes de las apps al hardware.'
    },
    {
      id: 'd2',
      text: 'A diferencia de Windows (que usa C:\\ y D:\\), ¿cuál es el punto de origen único de todas las carpetas en Linux?',
      options: [
        'La carpeta C:\\Linux',
        'El directorio raíz representado por una barra diagonal (/)',
        'El Escritorio del usuario',
        'La Papelera de reciclaje'
      ],
      correct: 1,
      feedback: 'En Linux todo cuelga de una sola raíz (/), como un gran edificio con una única puerta principal.'
    },
    {
      id: 'd3',
      text: '¿Qué comando sirve para saber en qué carpeta exacta estás parado dentro de la terminal?',
      options: ['pwd', 'rm', 'kill', 'chmod'],
      correct: 0,
      feedback: 'pwd (Print Working Directory) es tu GPS dentro de la terminal.'
    },
    {
      id: 'd4',
      text: 'En el prompt alumno@linuxlab:~$, ¿qué indica normalmente el símbolo de dólar ($)?',
      options: [
        'Que el sistema cobra por cada comando.',
        'Que estás trabajando con una cuenta de usuario estándar (protegida).',
        'Que la computadora no tiene conexión a internet.',
        'Que eres el superusuario root con poder ilimitado.'
      ],
      correct: 1,
      feedback: '$ identifica a un usuario estándar seguro; el superusuario root se distingue por el símbolo #.'
    },
    {
      id: 'd5',
      text: '¿Para qué se antepone la palabra sudo a un comando en Ubuntu, Debian o Kali Linux?',
      options: [
        'Para borrar toda la pantalla de la terminal.',
        'Para ejecutar temporalmente ese comando con permisos de administrador.',
        'Para cambiar el idioma del teclado.',
        'Para enviar archivos a la papelera.'
      ],
      correct: 1,
      feedback: 'sudo es la "llave maestra" temporal que te permite realizar tareas administrativas dejando registro.'
    },
    {
      id: 'd6',
      text: '¿Qué representan las letras r, w y x en los permisos de un archivo de Linux?',
      options: [
        'Rojo, Blanco y Extra.',
        'Reiniciar, Windows y Exportar.',
        'Lectura (read), Escritura (write) y Ejecución (execute).',
        'Ruta, Web y Extensión.'
      ],
      correct: 2,
      feedback: 'r (4) = leer, w (2) = escribir/modificar y x (1) = ejecutar un programa o script.'
    }
  ];

  /* ---------- 2. Banco de 16 Reactivos: Evaluación Sumativa Final (Selecciona 8 aleatorios = 100 pts) ---------- */
  // 4 de tipo "conceptual" (10 pts c/u = 40 pts) + 4 de tipo "aplicacion" (15 pts c/u = 60 pts) = 100 pts exactos
  const SUMMATIVE_BANK = [
    // --- Bloque Conceptual (10 puntos cada uno) ---
    {
      id: 's_c1', type: 'conceptual', points: 10, domain: 'Cognitivo',
      text: 'Según el estándar FHS, ¿en qué directorio almacena Linux los archivos de configuración global del sistema como passwd y sources.list?',
      options: ['/tmp', '/etc', '/bin', '/home'],
      correct: 1,
      feedback: '/etc guarda los archivos de configuración de texto del sistema (el "cuarto de planos y reglamentos").'
    },
    {
      id: 's_c2', type: 'conceptual', points: 10, domain: 'Cognitivo',
      text: '¿Qué carpeta del árbol FHS almacena principalmente las bitácoras y registros de eventos del sistema (/var/log)?',
      options: ['/var', '/bin', '/home', '/boot'],
      correct: 0,
      feedback: '/var guarda datos variables que crecen durante la operación, especialmente registros de auditoría en /var/log.'
    },
    {
      id: 's_c3', type: 'conceptual', points: 10, domain: 'Cognitivo',
      text: '¿Qué diferencia a una ruta absoluta de una ruta relativa en Linux?',
      options: [
        'La absoluta siempre inicia desde la raíz /; la relativa parte desde tu directorio actual.',
        'La absoluta solo funciona con sudo y la relativa no.',
        'La relativa solo existe en Windows.',
        'La absoluta nunca puede contener carpetas.'
      ],
      correct: 0,
      feedback: 'Ruta absoluta = dirección postal completa desde / (ej. /home/alumno/notas.txt); relativa = desde donde estás (ej. ../notas.txt).'
    },
    {
      id: 's_c4', type: 'conceptual', points: 10, domain: 'Cognitivo',
      text: 'Ubuntu, Linux Mint y Kali Linux comparten el uso de apt y dpkg porque todos pertenecen a la familia:',
      options: ['Debian', 'Windows NT', 'macOS Darwin', 'Android APK'],
      correct: 0,
      feedback: 'Las tres distribuciones derivan de Debian, por lo que comparten la estructura de paquetes .deb y el gestor apt.'
    },
    {
      id: 's_c5', type: 'conceptual', points: 10, domain: 'Cognitivo',
      text: '¿Cómo identifica Linux un archivo oculto dentro de una carpeta?',
      options: [
        'Su nombre termina en .hid',
        'Su nombre comienza con un punto (.) como .secreto_oculto',
        'Siempre está guardado en /tmp',
        'Tiene permisos 777'
      ],
      correct: 1,
      feedback: 'En GNU/Linux cualquier archivo o carpeta que inicia con punto (.) se oculta de ls simple y se ve con ls -a o ls -la.'
    },
    {
      id: 's_c6', type: 'conceptual', points: 10, domain: 'Afectivo / Ético',
      text: '¿Por qué es riesgoso usar rm sin verificar la ruta en la terminal de Linux?',
      options: [
        'Porque reinicia el monitor.',
        'Porque elimina directamente el enlace al archivo sin enviarlo a la papelera de reciclaje.',
        'Porque desinstala el navegador web.',
        'Porque cambia la contraseña de root.'
      ],
      correct: 1,
      feedback: 'Responsabilidad (EC0019) y regla de Terminal Core S02: rm borra directo sin papelera; trabaja siempre sobre copias.'
    },
    {
      id: 's_c7', type: 'conceptual', points: 10, domain: 'Cognitivo',
      text: 'En el gestor de procesos de Linux, ¿qué es el PID que muestra el comando ps aux?',
      options: [
        'La dirección IP de la tarjeta de red.',
        'El número identificador único asignado a cada proceso activo en memoria.',
        'La contraseña cifrada del usuario.',
        'El tamaño total del disco duro.'
      ],
      correct: 1,
      feedback: 'PID (Process ID) es el número de orden único de cada programa corriendo en memoria; se usa con kill <PID>.'
    },
    {
      id: 's_c8', type: 'conceptual', points: 10, domain: 'Cognitivo',
      text: '¿Qué atajo representa la virgulilla (~) cuando navegas con cd en la terminal?',
      options: [
        'La carpeta temporal /tmp',
        'La carpeta personal del usuario activo (ej. /home/alumno)',
        'El directorio raíz /',
        'El último archivo eliminado'
      ],
      correct: 1,
      feedback: '~ es el atajo instantáneo hacia tu hogar (/home/tu_usuario).'
    },

    // --- Bloque Aplicación / Casos Prácticos (15 puntos cada uno) ---
    {
      id: 's_a1', type: 'aplicacion', points: 15, domain: 'Psicomotriz',
      text: 'Necesitas ver TODOS los archivos de tu carpeta actual, incluidos los ocultos, junto con sus permisos rwx y dueños. ¿Qué comando ejecutas?',
      options: ['ls -la', 'cd -la', 'cat -a', 'pwd -l'],
      correct: 0,
      feedback: 'ls -la combina -l (formato largo con permisos y dueño) y -a (todos los archivos, incluyendo los que inician con punto).'
    },
    {
      id: 's_a2', type: 'aplicacion', points: 15, domain: 'Psicomotriz',
      text: 'Aplicando la regla segura del laboratorio, quieres hacer una fotocopia de "bienvenida.txt" llamada "respaldo.txt" sin alterar el original. ¿Cuál es el comando correcto?',
      options: [
        'rm bienvenida.txt respaldo.txt',
        'cp bienvenida.txt respaldo.txt',
        'mkdir bienvenida.txt respaldo.txt',
        'kill bienvenida.txt respaldo.txt'
      ],
      correct: 1,
      feedback: 'cp <origen> <destino> duplica el archivo manteniendo intacto el original.'
    },
    {
      id: 's_a3', type: 'aplicacion', points: 15, domain: 'Psicomotriz',
      text: 'Calcula el permiso octal para: Dueño = leer+escribir+ejecutar (rwx), Grupo = leer+ejecutar (r-x), Otros = leer+ejecutar (r-x). ¿Qué comando chmod corresponde?',
      options: [
        'chmod 644 script.sh',
        'chmod 755 script.sh',
        'chmod 700 script.sh',
        'chmod 421 script.sh'
      ],
      correct: 1,
      feedback: 'Dueño: 4+2+1 = 7 (rwx); Grupo: 4+0+1 = 5 (r-x); Otros: 4+0+1 = 5 (r-x) -> chmod 755.'
    },
    {
      id: 's_a4', type: 'aplicacion', points: 15, domain: 'Psicomotriz',
      text: 'Al ejecutar "apt update" obtienes "Permiso denegado" sobre /var/lib/dpkg/lock. ¿Cómo lo resuelves de forma segura y estándar?',
      options: [
        'Borrando /etc/apt con rm -r.',
        'Anteponiendo privilegios temporales con: sudo apt update',
        'Apagando y prendiendo la computadora.',
        'Cambiando el nombre de /bin.'
      ],
      correct: 1,
      feedback: 'Actualizar repositorios modifica archivos globales del sistema; sudo presta privilegios administrativos solo para esa orden.'
    },
    {
      id: 's_a5', type: 'aplicacion', points: 15, domain: 'Psicomotriz',
      text: 'Detectaste con "ps aux" un proceso de prueba trabado consumiendo 90% de CPU con PID 4040. ¿Qué comando lo detiene limpiamente?',
      options: ['rm 4040', 'kill 4040', 'chmod 4040', 'touch 4040'],
      correct: 1,
      feedback: 'kill <PID> envía la señal de terminación al proceso específico para liberar CPU sin afectar otros programas.'
    },
    {
      id: 's_a6', type: 'aplicacion', points: 15, domain: 'Psicomotriz',
      text: 'Estás en /home/alumno/proyectos y deseas subir un nivel a /home/alumno usando una ruta relativa. ¿Qué comando escribes?',
      options: ['cd ..', 'cd /etc', 'pwd ..', 'mkdir ..'],
      correct: 0,
      feedback: '.. representa siempre la carpeta padre inmediata; cd .. sube exactamente un nivel.'
    },
    {
      id: 's_a7', type: 'aplicacion', points: 15, domain: 'Psicomotriz',
      text: 'Quieres crear una carpeta nueva llamada "evidencia" y dentro un archivo vacío "nota.txt" sin borrar nada existente. ¿Qué secuencia es correcta?',
      options: [
        'mkdir evidencia && touch evidencia/nota.txt',
        'rm evidencia && cat evidencia/nota.txt',
        'touch evidencia && mkdir evidencia/nota.txt',
        'ls evidencia && ps evidencia/nota.txt'
      ],
      correct: 0,
      feedback: 'mkdir crea la carpeta y touch crea el archivo vacío dentro de esa ruta.'
    },
    {
      id: 's_a8', type: 'aplicacion', points: 15, domain: 'Psicomotriz',
      text: '¿Qué permiso octal protege un archivo privado para que SOLO el dueño pueda leerlo y escribirlo (rw-------), sin acceso para grupo ni otros?',
      options: ['chmod 777 archivo', 'chmod 600 archivo', 'chmod 644 archivo', 'chmod 755 archivo'],
      correct: 1,
      feedback: 'Dueño: r(4)+w(2) = 6; Grupo: 0; Otros: 0 -> chmod 600 (ideal para llaves privadas o notas confidenciales).'
    }
  ];

  /* ---------- 3. Ejes de Evaluación de Satisfacción (EC0050) ---------- */
  const SATISFACTION_ITEMS = [
    { id: 'sat_content', label: '1. Claridad de contenidos y utilidad del interruptor "Modo Linux ↔ Modo Vida Diaria"' },
    { id: 'sat_usability', label: '2. Usabilidad, diseño alto contraste y utilidad del sistema 100% Hints / Modo Rayos X' },
    { id: 'sat_materials', label: '3. Calidad práctica del Explorador FHS, Simulador de Terminal y Calculadora chmod' },
    { id: 'sat_evals', label: '4. Claridad de instrucciones, retroalimentación inmediata y justicia de las evaluaciones' },
    { id: 'sat_tutoring', label: '5. Utilidad de la Guía del Curso, recomendaciones de estudio independiente y apoyo tutorial' }
  ];

  let activeTab = 'diagnostic'; // 'diagnostic' | 'formative' | 'summative' | 'satisfaction'
  let summativeSession = {
    started: false,
    questions: [],
    timerSeconds: 900, // 15 minutos
    timerHandle: null,
    lastBreakdown: null
  };
  let diagnosticTimer = {
    seconds: 600, // 10 minutos
    handle: null,
    started: false
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffle(arr) {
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
    const m = Math.floor(Math.max(0, sec) / 60);
    const s = Math.max(0, sec) % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function stopTimers() {
    if (summativeSession.timerHandle) {
      clearInterval(summativeSession.timerHandle);
      summativeSession.timerHandle = null;
    }
    if (diagnosticTimer.handle) {
      clearInterval(diagnosticTimer.handle);
      diagnosticTimer.handle = null;
    }
  }

  function pickRandomSummative() {
    const conceptual = shuffle(SUMMATIVE_BANK.filter(function (q) { return q.type === 'conceptual'; })).slice(0, 4);
    const aplicacion = shuffle(SUMMATIVE_BANK.filter(function (q) { return q.type === 'aplicacion'; })).slice(0, 4);
    return shuffle(conceptual.concat(aplicacion));
  }

  function computeDictamen(state) {
    const diag = state.evaluations.diagnostic;
    const form = state.evaluations.formative;
    const sum = state.evaluations.summative;
    const sat = state.evaluations.satisfaction;

    const sumScore = sum.bestScore !== null ? sum.bestScore : sum.score;
    const formScore = form.score !== null ? form.score : 0;

    if (!sum.completed) {
      return {
        status: 'EN PROCESO',
        tone: 'amber',
        summary: 'Aún faltan evaluaciones clave (especialmente la Evaluación Sumativa Final) para emitir el dictamen definitivo EC0019.',
        attitudeNote: 'Perseverancia y Responsabilidad: completa tus prácticas en terminal y realiza tu evaluación sumativa cuando te sientas listo/a.'
      };
    }

    if (sumScore >= 80 && formScore >= 67) {
      return {
        status: 'COMPETENTE (ACREDITADO)',
        tone: 'emerald',
        summary: 'Demuestras dominio sólido de los conceptos fundamentales de GNU/Linux y operación segura en terminal, cumpliendo el nivel de ejecución >= 80% del Plan General.',
        attitudeNote: '¡Felicidades! Reflejaste Perseverancia, Responsabilidad y rigor técnico. Estás listo/a para avanzar al puente forense del anteproyecto Terminal Core.'
      };
    }

    return {
      status: 'EN DESARROLLO (REFORZAMIENTO SUGERIDO)',
      tone: 'sky',
      summary: 'Lograste avances importantes, pero aún requieres consolidar al menos 80/100 en la Sumativa y 4/6 retos en la Formativa.',
      attitudeNote: 'Con Tolerancia y Perseverancia (EC0019), repasa el Modo Vida Diaria en las tarjetas faltantes, practica en el Simulador y usa tu segundo intento.'
    };
  }

  /* ---------- 4. Renderizado Principal de la Vista de Evaluaciones ---------- */
  function renderView() {
    const root = document.getElementById('view-evaluaciones');
    if (!root || !window.LinuxLab || !window.LinuxLab.State) return;

    const state = window.LinuxLab.State.get();
    const ev = state.evaluations;
    const dictamen = computeDictamen(state);

    root.innerHTML = ''
      // Cabecera + Navegación de las 4 Evaluaciones
      + '<div class="surface-card rounded-2xl p-5 sm:p-6 space-y-5">'
      + '  <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">'
      + '    <div>'
      + '      <div class="text-xs font-mono-code uppercase tracking-wider text-sky-400 font-bold">Sistema de Evaluación por Competencias · EC0050 + EC0301 + EC0019</div>'
      + '      <h2 class="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2 mt-0.5">'
      + '        <span aria-hidden="true">📝</span> Batería de 4 Evaluaciones y Dictamen de Desempeño'
      + '      </h2>'
      + '      <p class="text-xs sm:text-sm text-slate-300">Cada instrumento cuenta con instrucciones normativas, cronómetro, límite de intentos, clave ponderada y retroalimentación inmediata.</p>'
      + '    </div>'
      + '    <div class="flex flex-wrap items-center gap-2">'
      + '      <button id="btn-export-dictamen-json" type="button"'
      + '        class="px-3.5 py-2 rounded-xl border border-sky-400/50 bg-sky-500/15 hover:bg-sky-500/25 text-sky-200 text-xs font-bold transition"'
      + '        data-hint-title="Exportar Resultados y Dictamen (JSON)"'
      + '        data-hint-meaning="Descarga un respaldo portable con tus 4 evaluaciones, comparativo inicial vs. final y dictamen EC0019."'
      + '        data-hint-action="Guarda tu expediente evaluativo en formato .json.">'
      + '        💾 Exportar JSON'
      + '      </button>'
      + '      <button id="btn-print-dictamen" type="button"'
      + '        class="px-3.5 py-2 rounded-xl border border-emerald-400/50 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200 text-xs font-bold transition"'
      + '        data-hint-title="Imprimir / Guardar Dictamen PDF"'
      + '        data-hint-meaning="Genera una versión editorial limpia de tu Dictamen y comparativo de evaluaciones lista para imprimir o guardar como PDF."'
      + '        data-hint-action="Abre el diálogo de impresión del navegador usando la hoja de estilos profesional.">'
      + '        🖨️ Imprimir Dictamen PDF'
      + '      </button>'
      + '    </div>'
      + '  </div>'

      // Selector de las 4 evaluaciones
      + '  <div class="grid grid-cols-2 lg:grid-cols-4 gap-2.5 pt-2 border-t border-slate-800">'
      + renderEvalTab('diagnostic', '1️⃣', 'Diagnóstica', ev.diagnostic.completed ? ('Completada (' + ev.diagnostic.score + '%)') : 'Inicial · Sin penalización', 'Identifica conocimientos previos y expectativas (EC0050).')
      + renderEvalTab('formative', '2️⃣', 'Formativa (CLI)', (ev.formative.passedMissions ? ev.formative.passedMissions.length : 0) + '/6 retos (' + (ev.formative.score || 0) + '%)', 'Evalúa desempeño práctico real verificado en la Terminal Virtual.')
      + renderEvalTab('summative', '3️⃣', 'Sumativa Final', ev.summative.bestScore !== null ? ('Mejor: ' + ev.summative.bestScore + '/100') : 'Aleatoria · 2 intentos', '8 reactivos aleatorios de un banco de 16 con clave ponderada (100 pts).')
      + renderEvalTab('satisfaction', '4️⃣', 'Satisfacción', ev.satisfaction.completed ? 'Enviada ✅' : 'Opinión del curso', 'Evalúa contenidos, usabilidad, materiales, herramientas y tutoría (EC0050).')
      + '  </div>'
      + '</div>'

      // Contenedor activo de la evaluación seleccionada
      + '<div id="eval-active-panel">'
      + (activeTab === 'diagnostic' ? renderDiagnosticPanel(state) : '')
      + (activeTab === 'formative' ? renderFormativePanel(state) : '')
      + (activeTab === 'summative' ? renderSummativePanel(state) : '')
      + (activeTab === 'satisfaction' ? renderSatisfactionPanel(state) : '')
      + '</div>'

      // Tarjeta Permanente de Dictamen y Comparativo Inicial vs Final (EC0019)
      + renderDictamenCard(state, dictamen);

    bindEvalEvents();
    if (window.LinuxLab.Hints) window.LinuxLab.Hints.audit();
  }

  function renderEvalTab(key, icon, title, subtitle, meaning) {
    const isAct = activeTab === key;
    return ''
      + '<button type="button" data-eval-tab="' + key + '"'
      + '  class="eval-tab text-left rounded-xl p-3 border transition ' + (isAct ? 'bg-emerald-500/15 border-emerald-400 text-white shadow-md' : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:border-sky-400/60') + '"'
      + '  data-hint-title="Evaluación ' + escapeHtml(title) + '"'
      + '  data-hint-meaning="' + escapeHtml(meaning) + '"'
      + '  data-hint-action="Haz clic para abrir el instrumento de Evaluación ' + escapeHtml(title) + '.">'
      + '  <div class="flex items-center gap-1.5 font-bold text-xs sm:text-sm">'
      + '    <span aria-hidden="true">' + icon + '</span><span>' + escapeHtml(title) + '</span>'
      + '  </div>'
      + '  <div class="text-[11px] font-mono-code mt-1 ' + (isAct ? 'text-emerald-300' : 'text-slate-400') + '">' + escapeHtml(subtitle) + '</div>'
      + '</button>';
  }

  /* ---------- PANEL 1: EVALUACIÓN DIAGNÓSTICA ---------- */
  function renderDiagnosticPanel(state) {
    const diag = state.evaluations.diagnostic;
    const saved = diag.answers || {};

    return ''
      + '<div class="surface-card rounded-2xl p-5 sm:p-6 space-y-5">'
      + '  <div class="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">'
      + '    <div class="space-y-1">'
      + '      <h3 class="text-lg font-bold text-white">1️⃣ Evaluación Diagnóstica (Conocimientos Previos y Expectativas)</h3>'
      + '      <p class="text-xs sm:text-sm text-slate-300"><strong>Instrucciones (EC0050):</strong> Responde con honestidad según lo que sabes hoy. No afecta tu acreditación; sirve para medir cuánto aprendiste al comparar tu resultado inicial contra tu evaluación final (EC0019).</p>'
      + '    </div>'
      + '    <div class="flex items-center gap-2 shrink-0">'
      + '      <span id="eval-timer" class="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 font-mono-code text-xs text-sky-300"'
      + '        data-hint-title="Cronómetro Sugerido (Diagnóstica)"'
      + '        data-hint-meaning="Tiempo de referencia sugerido (10 minutos) para responder tranquilamente."'
      + '        data-hint-action="Indicador de tiempo para autorregular tu ritmo.">'
      + '        ⏱️ ' + formatTimer(diagnosticTimer.seconds)
      + '      </span>'
      + '      <span id="eval-attempts" class="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 font-mono-code text-xs text-amber-300"'
      + '        data-hint-title="Intentos Registrados (Diagnóstica)"'
      + '        data-hint-meaning="Muestra cuántas veces has enviado tu diagnóstico inicial (máximo 2 registros)."'
      + '        data-hint-action="Control de confiabilidad EC0050.">'
      + '        🔁 Intentos: ' + (diag.attempts || 0) + '/2'
      + '      </span>'
      + '    </div>'
      + '  </div>'

      + '  <form id="form-diagnostic" class="space-y-4">'
      + DIAGNOSTIC_QUESTIONS.map(function (q, idx) {
          const prevVal = saved[q.id];
          return ''
            + '<fieldset class="rounded-xl bg-slate-900/80 border border-slate-800 p-4 space-y-2.5">'
            + '  <legend class="text-sm font-bold text-slate-100">' + (idx + 1) + '. ' + escapeHtml(q.text) + '</legend>'
            + '  <div class="space-y-2">'
            + q.options.map(function (opt, optIdx) {
                const checked = String(prevVal) === String(optIdx);
                let extraBorder = 'border-slate-800';
                if (diag.completed) {
                  if (optIdx === q.correct) extraBorder = 'border-emerald-500/60 bg-emerald-500/10';
                  else if (checked && optIdx !== q.correct) extraBorder = 'border-rose-500/60 bg-rose-500/10';
                }
                return ''
                  + '<label class="flex items-start gap-2.5 p-2.5 rounded-lg border ' + extraBorder + ' hover:border-sky-400/50 cursor-pointer text-xs sm:text-sm text-slate-200">'
                  + '  <input type="radio" name="' + q.id + '" value="' + optIdx + '" ' + (checked ? 'checked' : '') + ' class="mt-0.5 accent-emerald-500"'
                  + '    data-hint-title="Opción ' + (optIdx + 1) + ' — Pregunta ' + (idx + 1) + '"'
                  + '    data-hint-meaning="Selecciona la respuesta que mejor refleja tu conocimiento actual."'
                  + '    data-hint-action="Marca esta opción antes de pulsar Calificar Diagnóstico.">'
                  + '  <span>' + escapeHtml(opt) + '</span>'
                  + '</label>';
              }).join('')
            + '  </div>'
            + (diag.completed
              ? '<div class="text-xs rounded-lg bg-slate-950 border border-slate-800 p-2.5 text-sky-300"><strong>💡 Retroalimentación:</strong> ' + escapeHtml(q.feedback) + '</div>'
              : '')
            + '</fieldset>';
        }).join('')

      // Expectativa personal (EC0301 + EC0019)
      + '    <div class="rounded-xl bg-slate-900/80 border border-slate-800 p-4 space-y-2">'
      + '      <label for="diag-expectation" class="block text-sm font-bold text-amber-300">Expectativa del curso (EC0301 / EC0019):</label>'
      + '      <textarea id="diag-expectation" rows="2" placeholder="¿Qué esperas lograr al terminar este curso de Linux? (Ej. perder el miedo a la terminal, prepararme para Kali/VirtualBox...)"'
      + '        class="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white focus:border-emerald-400"'
      + '        data-hint-title="Campo: Expectativas del Participante"'
      + '        data-hint-meaning="Registra tus metas iniciales para contrastarlas con tus logros al finalizar el curso (EC0301)."'
      + '        data-hint-action="Escribe brevemente qué te gustaría aprender o dominar en Linux.">' + escapeHtml(saved.expectation || '') + '</textarea>'
      + '    </div>'

      + '    <div class="flex flex-wrap items-center justify-between gap-3 pt-2">'
      + '      <div class="text-xs text-slate-400">' + (diag.completed ? ('✅ Último resultado diagnóstico: <strong class="text-emerald-400">' + diag.score + '%</strong> (' + diag.date + ')') : 'Responde las 6 preguntas para obtener tu línea base.') + '</div>'
      + '      <button id="btn-submit-eval" type="submit" ' + ((diag.attempts || 0) >= 2 ? 'disabled' : '')
      + '        class="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 font-bold text-sm transition"'
      + '        data-hint-title="Calificar Evaluación Diagnóstica"'
      + '        data-hint-meaning="Compara tus respuestas previas con la clave, muestra retroalimentación constructiva y guarda tu puntaje inicial."'
      + '        data-hint-action="Procesa el diagnóstico y sugiere por qué módulo empezar.">'
      + '        📤 ' + ((diag.attempts || 0) >= 2 ? 'Límite de intentos alcanzado' : 'Calificar y Ver Retroalimentación')
      + '      </button>'
      + '    </div>'
      + '  </form>'
      + '</div>';
  }

  /* ---------- PANEL 2: EVALUACIÓN FORMATIVA (PRÁCTICA VERIFICADA EN TERMINAL) ---------- */
  function renderFormativePanel(state) {
    const status = window.LinuxLab.Terminal
      ? window.LinuxLab.Terminal.getMissionStatus()
      : { total: 6, completed: 0, missions: [] };
    const pct = Math.round((status.completed / Math.max(1, status.total)) * 100);
    const evF = state.evaluations.formative;

    return ''
      + '<div class="surface-card rounded-2xl p-5 sm:p-6 space-y-5">'
      + '  <div class="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">'
      + '    <div class="space-y-1">'
      + '      <h3 class="text-lg font-bold text-white">2️⃣ Evaluación Formativa (Lista de Cotejo Verificada en Terminal)</h3>'
      + '      <p class="text-xs sm:text-sm text-slate-300"><strong>Instrucciones (EC0050 / EC0301 Psicomotriz):</strong> Esta evaluación valida automáticamente los 6 retos prácticos realizados en el <strong>Simulador de Terminal Linux</strong>. Cada reto equivale a ~16.7% (criterio mínimo formativo: 4/6 retos = 67%; meta excelente: 6/6 = 100%).</p>'
      + '    </div>'
      + '    <div class="px-4 py-2 rounded-xl bg-slate-900 border border-emerald-500/40 text-center shrink-0"'
      + '      data-hint-title="Puntaje Formativo en Tiempo Real"'
      + '      data-hint-meaning="Refleja el porcentaje de retos prácticos que ya superaste en el Simulador de Terminal."'
      + '      data-hint-action="Sube automáticamente conforme completas cada reto en la consola virtual.">'
      + '      <div class="text-[11px] text-slate-400 font-mono-code">Desempeño Práctico</div>'
      + '      <div class="text-xl font-extrabold font-mono-code text-emerald-400">' + pct + '% <span class="text-xs text-slate-400">(' + status.completed + '/' + status.total + ')</span></div>'
      + '    </div>'
      + '  </div>'

      + '  <div class="space-y-2.5">'
      + status.missions.map(function (m, idx) {
          return ''
            + '<div class="rounded-xl p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ' + (m.passed ? 'bg-emerald-500/10 border-emerald-500/50' : 'bg-slate-900/80 border-slate-800') + '">'
            + '  <div class="space-y-0.5">'
            + '    <div class="text-sm font-bold ' + (m.passed ? 'text-emerald-300' : 'text-white') + '">' + (m.passed ? '✅ ' : '⬜ ') + escapeHtml(m.title) + '</div>'
            + '    <p class="text-xs text-slate-300">' + escapeHtml(m.desc) + '</p>'
            + '  </div>'
            + '  <div class="flex items-center gap-2 shrink-0">'
            + '    <span class="text-xs font-mono-code px-2.5 py-1 rounded-lg ' + (m.passed ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-950 text-amber-300') + '">' + (m.passed ? 'Acreditado' : 'Pendiente') + '</span>'
            + '    <button type="button" data-goto-terminal-mission="' + idx + '"'
            + '      class="btn-go-practice-mission px-3 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/50 text-sky-200 text-xs font-bold"'
            + '      data-hint-title="Practicar ' + escapeHtml(m.title) + '"'
            + '      data-hint-meaning="Abre el Simulador de Terminal para realizar o repetir esta evidencia práctica."'
            + '      data-hint-action="Salta a la pestaña Simulador Terminal listo para ejecutar el comando.">'
            + '      💻 Practicar'
            + '    </button>'
            + '  </div>'
            + '</div>';
        }).join('')
      + '  </div>'

      + '  <div class="rounded-xl bg-slate-950/90 border border-slate-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">'
      + '    <div class="text-xs sm:text-sm text-slate-300">'
      + '      <strong class="text-amber-300">Retroalimentación Actitudinal (EC0019):</strong> '
      + (status.completed >= 6
        ? '¡Sobresaliente! Completaste el 100% de la lista de cotejo demostrando gran Perseverancia y Responsabilidad técnica.'
        : (status.completed >= 4
          ? '¡Muy bien! Ya superaste el mínimo formativo (' + status.completed + '/6). Te animamos a completar los retos restantes para dominar el 100%.'
          : 'Llevas ' + status.completed + '/6 retos. Con Perseverancia y calma, utiliza las pistas del Simulador para completar al menos 4 retos.'))
      + '    </div>'
      + '    <button id="btn-save-formative" type="button"'
      + '      class="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm shrink-0"'
      + '      data-hint-title="Registrar Corte Formativo"'
      + '      data-hint-meaning="Guarda oficialmente tu porcentaje actual de retos prácticos como evidencia de Evaluación Formativa."'
      + '      data-hint-action="Registra fecha, puntaje y actualiza tu progreso global y dictamen.">'
      + '      ✅ Registrar Evidencia Formativa (' + (evF.attempts || 0) + ' reg.)'
      + '    </button>'
      + '  </div>'
      + '</div>';
  }

  /* ---------- PANEL 3: EVALUACIÓN SUMATIVA FINAL (ALEATORIA + PONDERADA + CRONÓMETRO) ---------- */
  function renderSummativePanel(state) {
    const sum = state.evaluations.summative;
    const attemptsUsed = sum.attempts || 0;
    const maxAttempts = 2;

    if (!summativeSession.started) {
      return ''
        + '<div class="surface-card rounded-2xl p-5 sm:p-6 space-y-5">'
        + '  <div class="border-b border-slate-800 pb-4 space-y-1">'
        + '    <h3 class="text-lg font-bold text-white">3️⃣ Evaluación Sumativa / Final (Banco Aleatorio Ponderado — EC0050 + EC0301)</h3>'
        + '    <p class="text-xs sm:text-sm text-slate-300">Instrumento oficial de cierre con validez de contenido y confiabilidad mediante selección aleatoria de reactivos.</p>'
        + '  </div>'

        + '  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs sm:text-sm">'
        + '    <div class="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5"><div class="text-slate-400 text-[11px]">Estructura y Ponderación</div><div class="font-bold text-white mt-0.5">8 reactivos aleatorios (100 pts)</div><div class="text-[11px] text-sky-300">4 Conceptuales (10 pts) + 4 Casos (15 pts)</div></div>'
        + '    <div class="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5"><div class="text-slate-400 text-[11px]">Tiempo Límite</div><div class="font-bold text-amber-300 mt-0.5">⏱️ 15 minutos</div><div class="text-[11px] text-slate-400">Envío automático al concluir tiempo</div></div>'
        + '    <div class="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5"><div class="text-slate-400 text-[11px]">Intentos Permitidos</div><div class="font-bold text-emerald-300 mt-0.5">🔁 ' + attemptsUsed + ' / ' + maxAttempts + ' usados</div><div class="text-[11px] text-slate-400">Se conserva tu calificación más alta</div></div>'
        + '    <div class="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5"><div class="text-slate-400 text-[11px]">Criterio de Competencia</div><div class="font-bold text-emerald-400 mt-0.5">Mínimo 80 / 100 pts</div><div class="text-[11px] text-slate-400">Mejor puntaje actual: ' + (sum.bestScore !== null ? sum.bestScore + '/100' : 'Sin presentar') + '</div></div>'
        + '  </div>'

        + (summativeSession.lastBreakdown ? renderSummativeReview(summativeSession.lastBreakdown) : '')

        + '  <div class="flex flex-wrap items-center justify-between gap-3 pt-2">'
        + '    <p class="text-xs text-slate-400">Cada intento genera una combinación diferente de 8 preguntas extraídas del banco de 16 reactivos CONOCER.</p>'
        + '    <button id="btn-start-summative" type="button" ' + (attemptsUsed >= maxAttempts ? 'disabled' : '')
        + '      class="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 font-bold text-sm transition"'
        + '      data-hint-title="Iniciar Evaluación Sumativa Final"'
        + '      data-hint-meaning="Genera 8 reactivos aleatorios ponderados (100 pts) y activa el cronómetro normativo de 15 minutos."'
        + '      data-hint-action="Comienza tu intento #' + (attemptsUsed + 1) + ' de la evaluación final.">'
        + '      🚀 ' + (attemptsUsed >= maxAttempts ? 'Límite de 2 intentos completado' : ('Iniciar Intento #' + (attemptsUsed + 1)))
        + '    </button>'
        + '  </div>'
        + '</div>';
    }

    // Examen Sumativo en curso
    return ''
      + '<div class="surface-card rounded-2xl p-5 sm:p-6 space-y-5">'
      + '  <div class="sticky top-[118px] z-20 rounded-xl bg-slate-950/95 border border-amber-400/50 px-4 py-3 flex flex-wrap items-center justify-between gap-2 shadow-xl">'
      + '    <div class="text-xs sm:text-sm font-bold text-white">Examen Final en Curso · Intento #' + (attemptsUsed + 1) + ' de ' + maxAttempts + '</div>'
      + '    <div class="flex items-center gap-3">'
      + '      <span id="eval-timer" class="px-3 py-1 rounded-lg bg-amber-500/15 border border-amber-400/50 font-mono-code text-sm font-bold text-amber-300"'
      + '        data-hint-title="Cronómetro Oficial (Sumativa)"'
      + '        data-hint-meaning="Tiempo restante para finalizar los 8 reactivos aleatorios (15 minutos en total)."'
      + '        data-hint-action="Si llega a 00:00 el sistema califica automáticamente tus respuestas seleccionadas.">'
      + '        ⏱️ ' + formatTimer(summativeSession.timerSeconds)
      + '      </span>'
      + '      <button id="btn-cancel-summative" type="button"'
      + '        class="px-3 py-1 rounded-lg border border-slate-700 bg-slate-900 text-xs text-slate-300 hover:text-white"'
      + '        data-hint-title="Salir sin Enviar"'
      + '        data-hint-meaning="Cancela el intento actual sin consumir un intento registrado."'
      + '        data-hint-action="Detiene el cronómetro y regresa a la pantalla de instrucciones.">'
      + '        Cancelar'
      + '      </button>'
      + '    </div>'
      + '  </div>'

      + '  <form id="form-summative" class="space-y-4">'
      + summativeSession.questions.map(function (q, idx) {
          return ''
            + '<fieldset class="rounded-xl bg-slate-900/85 border border-slate-800 p-4 space-y-2.5">'
            + '  <div class="flex items-center justify-between gap-2">'
            + '    <legend class="text-sm font-bold text-white">' + (idx + 1) + '. ' + escapeHtml(q.text) + '</legend>'
            + '    <span class="shrink-0 px-2 py-0.5 rounded bg-sky-500/15 border border-sky-400/30 font-mono-code text-[11px] text-sky-300">' + q.points + ' pts · ' + escapeHtml(q.domain) + '</span>'
            + '  </div>'
            + '  <div class="space-y-2">'
            + q.options.map(function (opt, optIdx) {
                return ''
                  + '<label class="flex items-start gap-2.5 p-2.5 rounded-lg border border-slate-800 hover:border-emerald-400/50 cursor-pointer text-xs sm:text-sm text-slate-200">'
                  + '  <input type="radio" name="' + q.id + '" value="' + optIdx + '" class="mt-0.5 accent-emerald-500"'
                  + '    data-hint-title="Opción ' + (optIdx + 1) + ' — Reactivo ' + (idx + 1) + '"'
                  + '    data-hint-meaning="Alternativa evaluable de ' + q.points + ' puntos."'
                  + '    data-hint-action="Selecciona la opción que consideres correcta.">'
                  + '  <span>' + escapeHtml(opt) + '</span>'
                  + '</label>';
              }).join('')
            + '  </div>'
            + '</fieldset>';
        }).join('')

      + '    <div class="flex justify-end pt-2">'
      + '      <button id="btn-submit-eval" type="submit"'
      + '        class="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm transition shadow-lg"'
      + '        data-hint-title="Enviar y Calificar Evaluación Final"'
      + '        data-hint-meaning="Evalúa los 8 reactivos con la clave ponderada (100 pts) y despliega retroalimentación detallada de cada pregunta."'
      + '        data-hint-action="Registra tu intento, actualiza tu Dictamen EC0019 y muestra tu calificación inmediata.">'
      + '        📤 Enviar y Calificar Examen Final'
      + '      </button>'
      + '    </div>'
      + '  </form>'
      + '</div>';
  }

  function renderSummativeReview(review) {
    return ''
      + '<div class="rounded-xl bg-slate-950 border border-slate-700 p-4 space-y-3">'
      + '  <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">'
      + '    <div class="font-bold text-sm text-white">📋 Retroalimentación del Último Intento</div>'
      + '    <div class="font-mono-code font-extrabold text-base ' + (review.score >= 80 ? 'text-emerald-400' : 'text-amber-300') + '">' + review.score + ' / 100 pts (' + (review.score >= 80 ? 'Competente ✅' : 'Requiere repaso') + ')</div>'
      + '  </div>'
      + '  <div class="space-y-2 max-h-72 overflow-y-auto pr-1">'
      + review.items.map(function (it, i) {
          return ''
            + '<div class="p-3 rounded-lg border text-xs ' + (it.ok ? 'bg-emerald-500/10 border-emerald-500/40' : 'bg-rose-500/10 border-rose-500/40') + '">'
            + '  <div class="font-bold text-slate-100">' + (it.ok ? '✅ ' : '❌ ') + (i + 1) + '. ' + escapeHtml(it.text) + ' <span class="font-mono-code text-sky-300">(' + (it.ok ? it.points : 0) + '/' + it.points + ' pts)</span></div>'
            + '  <div class="text-slate-300 mt-1"><strong>Respuesta correcta:</strong> ' + escapeHtml(it.correctText) + '</div>'
            + '  <div class="text-slate-400 mt-0.5">💡 ' + escapeHtml(it.feedback) + '</div>'
            + '</div>';
        }).join('')
      + '  </div>'
      + '</div>';
  }

  /* ---------- PANEL 4: EVALUACIÓN DE SATISFACCIÓN (EC0050) ---------- */
  function renderSatisfactionPanel(state) {
    const sat = state.evaluations.satisfaction;
    const ratings = sat.ratings || {};

    return ''
      + '<div class="surface-card rounded-2xl p-5 sm:p-6 space-y-5">'
      + '  <div class="border-b border-slate-800 pb-4 space-y-1">'
      + '    <h3 class="text-lg font-bold text-white">4️⃣ Encuesta de Satisfacción del Curso (EC0050 — Mejora Continua)</h3>'
      + '    <p class="text-xs sm:text-sm text-slate-300"><strong>Instrucciones:</strong> Califica del 1 (Muy insatisfecho) al 5 (Excelente) los 5 componentes obligatorios del curso. Tu opinión se integra al Informe Final de Tutoría (EC0019).</p>'
      + '  </div>'

      + '  <form id="form-satisfaction" class="space-y-4">'
      + SATISFACTION_ITEMS.map(function (item) {
          const val = ratings[item.id] || '';
          return ''
            + '<div class="rounded-xl bg-slate-900/80 border border-slate-800 p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">'
            + '  <div class="text-xs sm:text-sm font-semibold text-slate-200">' + escapeHtml(item.label) + '</div>'
            + '  <div class="flex items-center gap-2 shrink-0">'
            + [1, 2, 3, 4, 5].map(function (n) {
                const labels = { 1: 'Muy bajo', 2: 'Bajo', 3: 'Regular', 4: 'Bueno', 5: 'Excelente' };
                const isSel = String(val) === String(n);
                return ''
                  + '<label class="cursor-pointer">'
                  + '  <input type="radio" name="' + item.id + '" value="' + n + '" ' + (isSel ? 'checked' : '') + ' class="sr-only peer"'
                  + '    data-hint-title="Calificación ' + n + '/5 (' + labels[n] + ')"'
                  + '    data-hint-meaning="Asigna ' + n + ' de 5 puntos en la escala de satisfacción EC0050."'
                  + '    data-hint-action="Selecciona este nivel para el criterio indicado.">'
                  + '  <span class="w-9 h-9 rounded-lg border flex items-center justify-center font-mono-code font-bold text-xs transition '
                  + (isSel ? 'bg-amber-400 text-slate-950 border-amber-200' : 'bg-slate-950 text-slate-300 border-slate-700 hover:border-amber-400/60') + ' peer-checked:bg-amber-400 peer-checked:text-slate-950">' + n + '</span>'
                  + '</label>';
              }).join('')
            + '  </div>'
            + '</div>';
        }).join('')

      + '    <div class="rounded-xl bg-slate-900/80 border border-slate-800 p-4 space-y-2">'
      + '      <label for="sat-comment" class="block text-sm font-bold text-sky-300">Comentarios y sugerencias de mejora:</label>'
      + '      <textarea id="sat-comment" rows="3" placeholder="¿Qué fue lo que más te ayudó (ej. analogías, Hints, simulador) y qué mejorarías?"'
      + '        class="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white focus:border-emerald-400"'
      + '        data-hint-title="Campo: Comentarios de Satisfacción"'
      + '        data-hint-meaning="Tu retroalimentación cualitativa se incluye en el Informe Final para mejorar futuras ediciones del curso."'
      + '        data-hint-action="Escribe libremente tus observaciones o sugerencias.">' + escapeHtml(sat.comment || '') + '</textarea>'
      + '    </div>'

      + '    <div class="flex flex-wrap items-center justify-between gap-3">'
      + '      <span class="text-xs text-slate-400">' + (sat.completed ? ('✅ Encuesta enviada el ' + sat.date) : 'Califica los 5 ejes para enviar tu evaluación de satisfacción.') + '</span>'
      + '      <button id="btn-submit-eval" type="submit"'
      + '        class="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition"'
      + '        data-hint-title="Enviar Encuesta de Satisfacción"'
      + '        data-hint-meaning="Registra tu valoración sobre la calidad y usabilidad del curso (EC0050)."'
      + '        data-hint-action="Guarda tus puntajes, suma el 5% final al progreso y agradece tu participación.">'
      + '        ⭐ Guardar Evaluación de Satisfacción'
      + '      </button>'
      + '    </div>'
      + '  </form>'
      + '</div>';
  }

  /* ---------- TARJETA DE DICTAMEN Y COMPARATIVO INICIAL VS FINAL (EC0019) ---------- */
  function renderDictamenCard(state, dictamen) {
    const ev = state.evaluations;
    const diagScore = ev.diagnostic.score !== null ? ev.diagnostic.score : null;
    const sumScore = ev.summative.bestScore !== null ? ev.summative.bestScore : ev.summative.score;
    const delta = (diagScore !== null && sumScore !== null) ? (sumScore - diagScore) : null;

    const badgeColors = {
      emerald: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50',
      amber: 'bg-amber-500/20 text-amber-300 border-amber-400/50',
      sky: 'bg-sky-500/20 text-sky-300 border-sky-400/50'
    }[dictamen.tone] || 'bg-slate-800 text-slate-200 border-slate-700';

    return ''
      + '<div class="surface-card rounded-2xl p-5 sm:p-6 space-y-4">'
      + '  <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">'
      + '    <div>'
      + '      <div class="text-xs font-mono-code uppercase text-emerald-400 font-bold">Dictamen de Desempeño · EC0019</div>'
      + '      <h3 class="text-base sm:text-lg font-bold text-white">Comparativo Inicial vs. Final — ' + escapeHtml(state.profile.name) + '</h3>'
      + '    </div>'
      + '    <span class="px-3.5 py-1.5 rounded-xl border font-mono-code text-xs font-extrabold ' + badgeColors + '" '
      + '      data-hint-title="Estatus del Dictamen EC0019"'
      + '      data-hint-meaning="Resultado integrador calculado con base en tu Evaluación Formativa (>=67%) y Sumativa Final (>=80%)."'
      + '      data-hint-action="Se actualiza automáticamente y se exporta en el Panel Docente y PDF.">'
      + escapeHtml(dictamen.status)
      + '    </span>'
      + '  </div>'

      + '  <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 text-center">'
      + '    <div class="rounded-xl bg-slate-900/90 border border-slate-800 p-3"><div class="text-[11px] text-slate-400">Inicial (Diagnóstica)</div><div class="text-lg font-extrabold font-mono-code text-sky-300">' + (diagScore !== null ? diagScore + '%' : '—') + '</div></div>'
      + '    <div class="rounded-xl bg-slate-900/90 border border-slate-800 p-3"><div class="text-[11px] text-slate-400">Práctica (Formativa)</div><div class="text-lg font-extrabold font-mono-code text-emerald-300">' + (ev.formative.score !== null ? ev.formative.score + '%' : '0%') + '</div></div>'
      + '    <div class="rounded-xl bg-slate-900/90 border border-slate-800 p-3"><div class="text-[11px] text-slate-400">Final (Sumativa Mejor)</div><div class="text-lg font-extrabold font-mono-code text-amber-300">' + (sumScore !== null ? sumScore + '/100' : '—') + '</div></div>'
      + '    <div class="rounded-xl bg-slate-900/90 border border-slate-800 p-3"><div class="text-[11px] text-slate-400">Crecimiento (Δ)</div><div class="text-lg font-extrabold font-mono-code ' + (delta !== null && delta >= 0 ? 'text-emerald-400' : 'text-slate-300') + '">' + (delta !== null ? ((delta >= 0 ? '+' : '') + delta + ' pts') : '—') + '</div></div>'
      + '  </div>'

      + '  <div class="rounded-xl bg-slate-950/90 border border-slate-800 p-4 text-xs sm:text-sm space-y-1.5">'
      + '    <p class="text-slate-200"><strong>Resolución:</strong> ' + escapeHtml(dictamen.summary) + '</p>'
      + '    <p class="text-emerald-300/90"><strong>Observación Tutorial (EC0019):</strong> ' + escapeHtml(dictamen.attitudeNote) + '</p>'
      + '  </div>'
      + '</div>';
  }

  /* ---------- 5. Eventos y Calificación ---------- */
  function gradeSummativeForm() {
    const form = document.getElementById('form-summative');
    if (!form) return;
    stopTimers();

    let totalScore = 0;
    const items = summativeSession.questions.map(function (q) {
      const checked = form.querySelector('input[name="' + q.id + '"]:checked');
      const val = checked ? parseInt(checked.value, 10) : -1;
      const ok = val === q.correct;
      if (ok) totalScore += q.points;
      return {
        text: q.text,
        points: q.points,
        ok: ok,
        correctText: q.options[q.correct],
        feedback: q.feedback
      };
    });

    summativeSession.started = false;
    summativeSession.lastBreakdown = { score: totalScore, items: items };

    window.LinuxLab.State.mutate(function (s) {
      const prevBest = s.evaluations.summative.bestScore;
      s.evaluations.summative.completed = true;
      s.evaluations.summative.score = totalScore;
      s.evaluations.summative.attempts = (s.evaluations.summative.attempts || 0) + 1;
      s.evaluations.summative.bestScore = prevBest === null ? totalScore : Math.max(prevBest, totalScore);
      s.evaluations.summative.date = new Date().toLocaleString('es-MX', { dateStyle: 'short', timeStyle: 'short' });
    });

    if (window.LinuxLab.App) {
      window.LinuxLab.App.showToast(
        totalScore >= 80
          ? '🎉 ¡Competente! Obtuviste ' + totalScore + '/100 en la Evaluación Final.'
          : '📘 Calificación registrada: ' + totalScore + '/100. Revisa la retroalimentación y usa tu 2° intento.',
        totalScore >= 80 ? 'emerald' : 'amber'
      );
    }
    renderView();
  }

  function bindEvalEvents() {
    document.querySelectorAll('.eval-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        if (summativeSession.started) {
          const ok = window.confirm('Tienes la Evaluación Final en curso. ¿Deseas salir sin enviar?');
          if (!ok) return;
          stopTimers();
          summativeSession.started = false;
        }
        activeTab = tab.getAttribute('data-eval-tab') || 'diagnostic';
        renderView();
      });
    });

    const btnJson = document.getElementById('btn-export-dictamen-json');
    if (btnJson) {
      btnJson.addEventListener('click', function () {
        window.LinuxLab.State.exportJSON();
        if (window.LinuxLab.App) window.LinuxLab.App.showToast('💾 Resultados y Dictamen exportados en JSON.', 'cyan');
      });
    }

    const btnPrint = document.getElementById('btn-print-dictamen');
    if (btnPrint) {
      btnPrint.addEventListener('click', function () {
        window.print();
      });
    }

    // Form Diagnóstica
    const formDiag = document.getElementById('form-diagnostic');
    if (formDiag) {
      if (!diagnosticTimer.started && !window.LinuxLab.State.get().evaluations.diagnostic.completed) {
        diagnosticTimer.started = true;
        diagnosticTimer.handle = setInterval(function () {
          if (diagnosticTimer.seconds > 0) {
            diagnosticTimer.seconds--;
            const el = document.getElementById('eval-timer');
            if (el && activeTab === 'diagnostic') el.textContent = '⏱️ ' + formatTimer(diagnosticTimer.seconds);
          }
        }, 1000);
      }

      formDiag.addEventListener('submit', function (e) {
        e.preventDefault();
        let hits = 0;
        const answers = {};
        for (let i = 0; i < DIAGNOSTIC_QUESTIONS.length; i++) {
          const q = DIAGNOSTIC_QUESTIONS[i];
          const checked = formDiag.querySelector('input[name="' + q.id + '"]:checked');
          if (!checked) {
            if (window.LinuxLab.App) window.LinuxLab.App.showToast('⚠️ Responde la pregunta ' + (i + 1) + ' antes de enviar.', 'amber');
            return;
          }
          const val = parseInt(checked.value, 10);
          answers[q.id] = val;
          if (val === q.correct) hits++;
        }
        answers.expectation = (document.getElementById('diag-expectation').value || '').trim();
        const score = Math.round((hits / DIAGNOSTIC_QUESTIONS.length) * 100);

        stopTimers();
        window.LinuxLab.State.mutate(function (s) {
          s.evaluations.diagnostic = {
            completed: true,
            score: score,
            attempts: (s.evaluations.diagnostic.attempts || 0) + 1,
            date: new Date().toLocaleString('es-MX', { dateStyle: 'short', timeStyle: 'short' }),
            answers: answers
          };
        });
        if (window.LinuxLab.App) {
          window.LinuxLab.App.showToast('✅ Diagnóstico completado: ' + score + '%. ¡Ahora explora las lecciones en Aprende Linux!', 'emerald');
        }
        renderView();
      });
    }

    // Botones Formativa
    document.querySelectorAll('.btn-go-practice-mission').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (window.LinuxLab.App) window.LinuxLab.App.switchView('terminal');
      });
    });

    const btnSaveForm = document.getElementById('btn-save-formative');
    if (btnSaveForm) {
      btnSaveForm.addEventListener('click', function () {
        const status = window.LinuxLab.Terminal ? window.LinuxLab.Terminal.getMissionStatus() : { total: 6, completed: 0, missions: [] };
        const pct = Math.round((status.completed / Math.max(1, status.total)) * 100);
        window.LinuxLab.State.mutate(function (s) {
          s.evaluations.formative.score = pct;
          s.evaluations.formative.attempts = (s.evaluations.formative.attempts || 0) + 1;
          s.evaluations.formative.completed = status.completed >= 4;
          s.evaluations.formative.date = new Date().toLocaleString('es-MX', { dateStyle: 'short', timeStyle: 'short' });
        });
        if (window.LinuxLab.App) {
          window.LinuxLab.App.showToast('📋 Evidencia formativa registrada (' + pct + '%).', 'emerald');
        }
        renderView();
      });
    }

    // Iniciar / Cancelar / Enviar Sumativa
    const btnStartSum = document.getElementById('btn-start-summative');
    if (btnStartSum) {
      btnStartSum.addEventListener('click', function () {
        stopTimers();
        summativeSession.started = true;
        summativeSession.questions = pickRandomSummative();
        summativeSession.timerSeconds = 900;
        renderView();

        summativeSession.timerHandle = setInterval(function () {
          summativeSession.timerSeconds--;
          const el = document.getElementById('eval-timer');
          if (el) el.textContent = '⏱️ ' + formatTimer(summativeSession.timerSeconds);
          if (summativeSession.timerSeconds <= 0) {
            gradeSummativeForm();
          }
        }, 1000);
      });
    }

    const btnCancelSum = document.getElementById('btn-cancel-summative');
    if (btnCancelSum) {
      btnCancelSum.addEventListener('click', function () {
        stopTimers();
        summativeSession.started = false;
        renderView();
      });
    }

    const formSum = document.getElementById('form-summative');
    if (formSum) {
      formSum.addEventListener('submit', function (e) {
        e.preventDefault();
        gradeSummativeForm();
      });
    }

    // Form Satisfacción
    const formSat = document.getElementById('form-satisfaction');
    if (formSat) {
      formSat.addEventListener('submit', function (e) {
        e.preventDefault();
        const ratings = {};
        for (let i = 0; i < SATISFACTION_ITEMS.length; i++) {
          const it = SATISFACTION_ITEMS[i];
          const checked = formSat.querySelector('input[name="' + it.id + '"]:checked');
          if (!checked) {
            if (window.LinuxLab.App) window.LinuxLab.App.showToast('⚠️ Califica el punto ' + (i + 1) + ' antes de enviar.', 'amber');
            return;
          }
          ratings[it.id] = parseInt(checked.value, 10);
        }
        const comment = (document.getElementById('sat-comment').value || '').trim();
        window.LinuxLab.State.mutate(function (s) {
          s.evaluations.satisfaction = {
            completed: true,
            ratings: ratings,
            comment: comment,
            date: new Date().toLocaleString('es-MX', { dateStyle: 'short', timeStyle: 'short' })
          };
        });
        if (window.LinuxLab.App) {
          window.LinuxLab.App.showToast('⭐ ¡Gracias! Tu Encuesta de Satisfacción EC0050 ha sido registrada.', 'emerald');
        }
        renderView();
      });
    }
  }

  window.LinuxLab = window.LinuxLab || {};
  window.LinuxLab.Evaluations = {
    DIAGNOSTIC_QUESTIONS: DIAGNOSTIC_QUESTIONS,
    SUMMATIVE_BANK: SUMMATIVE_BANK,
    SATISFACTION_ITEMS: SATISFACTION_ITEMS,
    computeDictamen: computeDictamen,
    init: renderView,
    render: renderView
  };
})();
