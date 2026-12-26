/* ==========================================================================
   Terminal Core >_ · LinuxFácil Lab (Edición CONOCER)
   Módulos de Aprendizaje Dual (Modo Linux ↔ Modo Vida Diaria) y Árbol FHS
   Secuencia estricta de lo simple a lo complejo (EC0301 + EC0050)
   ========================================================================== */

(function () {
  'use strict';

  const CONCEPTS = [
    {
      id: 'c01_kernel',
      order: 1,
      level: 1,
      levelLabel: 'Nivel 1 · Fundamentos',
      icon: '⚙️',
      title: 'Sistema Operativo y Kernel Linux',
      commandPreview: 'uname -a',
      missionLink: 0,
      linuxDef: 'El sistema operativo coordina todo el equipo. Su corazón es el Kernel Linux: una capa de software privilegiada que administra la CPU, la memoria RAM, los discos y la red para que tus programas funcionen sin estorbarse.',
      linuxExample: 'uname -a  # Muestra el nombre del kernel (Linux), versión y arquitectura.',
      dailyTitle: 'Motor de auto + Director de orquesta',
      dailyAnalogy: 'Imagina una orquesta sinfónica: los instrumentos son tu hardware (teclado, pantalla, disco) y las partituras son tus apps. El Kernel es el director que marca el ritmo y reparte turnos para que nadie suene encima de otro.',
      bridgeNote: 'Base para entender procesos en memoria (Sesión 07) y discos/bloques (Sesión 13) del anteproyecto Terminal Core.'
    },
    {
      id: 'c02_distros',
      order: 2,
      level: 1,
      levelLabel: 'Nivel 1 · Fundamentos',
      icon: '🐧',
      title: 'Distribuciones GNU/Linux',
      commandPreview: 'cat /etc/os-release',
      missionLink: 0,
      linuxDef: 'Una distribución ("distro") empaqueta el Kernel Linux junto con utilidades GNU, un escritorio gráfico y un gestor de software. Ubuntu, Linux Mint y Kali Linux pertenecen a la familia Debian y comparten los mismos comandos base y apt.',
      linuxExample: 'cat /etc/os-release  # Revela exactamente qué distribución y versión usas.',
      dailyTitle: 'Un mismo chasis en distintos modelos',
      dailyAnalogy: 'Todas las distros de la familia Debian comparten el mismo motor confiable, pero se equipan distinto: Ubuntu y Linux Mint son como un auto urbano cómodo para aprender; Kali Linux es una camioneta equipada como laboratorio móvil forense.',
      bridgeNote: 'Conecta directamente con VirtualBox + Kali Linux de la Sesión 01 del anteproyecto.'
    },
    {
      id: 'c03_shell_prompt',
      order: 3,
      level: 1,
      levelLabel: 'Nivel 1 · Fundamentos',
      icon: '💻',
      title: 'Escritorio (GUI) vs. Terminal / Shell y Prompt',
      commandPreview: 'help',
      missionLink: 0,
      linuxDef: 'La interfaz gráfica (GUI) funciona con ventanas y clics; la Terminal abre un Shell (intérprete como bash o zsh) donde das órdenes de texto precisas. El prompt alumno@linuxlab:~$ muestra usuario, equipo, carpeta actual y nivel ($ estándar, # root).',
      linuxExample: 'echo "Hola desde el Shell Linux"  # El shell interpreta y ejecuta tu orden al instante.',
      dailyTitle: 'Menú ilustrado vs. hablar directo con el chef',
      dailyAnalogy: 'El escritorio gráfico es señalar fotos en un menú: fácil, pero limitado. El Shell es hablar directo con el traductor de la cocina: puedes pedir combinaciones exactas, rápidas y automatizables en una sola línea.',
      bridgeNote: 'Prepara el terreno para distinguir Bash/Zsh (Sesión 01) y automatizar scripts (Sesión 17).'
    },
    {
      id: 'c04_fhs',
      order: 4,
      level: 2,
      levelLabel: 'Nivel 2 · Territorio',
      icon: '🌳',
      title: 'Sistema de Archivos Raíz (/) y Estándar FHS',
      commandPreview: 'ls /',
      missionLink: 0,
      linuxDef: 'A diferencia de Windows (C:, D:), en Linux todo existe dentro de un único árbol que nace en la raíz /. El estándar FHS define el rol de cada carpeta: /home (usuarios), /etc (configuración), /bin (comandos), /var (logs) y /tmp (temporales).',
      linuxExample: 'ls /  # Lista las carpetas principales que cuelgan directamente de la raíz.',
      dailyTitle: 'Un gran edificio con pisos especializados',
      dailyAnalogy: 'La raíz / es el lobby principal del edificio: /home son los departamentos personales, /etc el cuarto de reglamentos y planos, /bin el taller de herramientas, /var la bitácora de vigilancia y /tmp un pizarrón borrable.',
      bridgeNote: 'Domina el FHS requerido en el Módulo 1 (Sesión 01) y auditoría de /var/log (Sesión 16).'
    },
    {
      id: 'c05_paths',
      order: 5,
      level: 2,
      levelLabel: 'Nivel 2 · Territorio',
      icon: '🧭',
      title: 'Rutas Absolutas y Relativas',
      commandPreview: 'pwd',
      missionLink: 0,
      linuxDef: 'Una ruta absoluta empieza siempre desde la raíz / (ej. /home/alumno/notas.txt). Una ruta relativa parte de tu carpeta actual usando . (aquí), .. (subir un nivel) y ~ (atajo a tu carpeta personal).',
      linuxExample: 'cd /etc && cd ~  # Viaja por ruta absoluta a /etc y vuelve a tu hogar con ~.',
      dailyTitle: 'Dirección postal completa vs. "dos puertas a la derecha"',
      dailyAnalogy: 'Dar la ruta absoluta es escribir calle, número y código postal completos: funciona desde cualquier lugar. La ruta relativa es decir "sube una escalera (..)" o "abre el cajón de aquí (.)": más corta cuando sabes dónde estás.',
      bridgeNote: 'Imprescindible para no perderte ni modificar archivos equivocados al administrar sistemas.'
    },
    {
      id: 'c06_nav_read',
      order: 6,
      level: 3,
      levelLabel: 'Nivel 3 · Navegación',
      icon: '🔦',
      title: 'Explorar y Leer: pwd, ls, cd y cat',
      commandPreview: 'ls -la',
      missionLink: 0,
      linuxDef: 'pwd imprime tu ubicación actual; ls muestra el contenido (con -l detalla permisos y con -a revela archivos ocultos que inician con punto); cd cambia de directorio y cat despliega el texto de un archivo sin ejecutarlo.',
      linuxExample: 'pwd ; ls -la ; cat bienvenida.txt',
      dailyTitle: 'GPS, linterna de rayos UV, pasos y lupa',
      dailyAnalogy: 'pwd es tu GPS ("¿dónde estoy?"), ls -la enciende la luz para ver hasta objetos escondidos detrás del mueble (archivos con punto), cd son tus pasos a otra sala y cat abre un cuaderno para leerlo sin rayarlo.',
      bridgeNote: 'Enlace directo con Sesiones 01 y 03 (lectura pasiva sin contaminar evidencia).'
    },
    {
      id: 'c07_files_crud',
      order: 7,
      level: 3,
      levelLabel: 'Nivel 3 · Navegación',
      icon: '📂',
      title: 'Manipulación Segura: mkdir, touch, cp, mv y rm',
      commandPreview: 'mkdir practica',
      missionLink: 1,
      linuxDef: 'mkdir crea carpetas, touch crea archivos vacíos, cp duplica archivos, mv mueve o renombra y rm elimina de forma directa (sin papelera de reciclaje). Regla de oro del anteproyecto: haz siempre copias antes de editar o probar.',
      linuxExample: 'mkdir practica && touch practica/mi_nota.txt && cp bienvenida.txt respaldo.txt',
      dailyTitle: 'Organizador de oficina y trituradora sin retorno',
      dailyAnalogy: 'mkdir arma una caja nueva, touch coloca una hoja en blanco, cp saca una fotocopia de seguridad, mv cambia la hoja de caja o le cambia la etiqueta y rm la mete a la trituradora: úsalo siempre con responsabilidad.',
      bridgeNote: 'Integra directamente la Sesión 02 de Terminal Core ("Manipulación Segura en el Sandbox").'
    },
    {
      id: 'c08_users_sudo',
      order: 8,
      level: 4,
      levelLabel: 'Nivel 4 · Seguridad',
      icon: '🗝️',
      title: 'Usuarios y Superusuario (whoami, sudo y root)',
      commandPreview: 'sudo apt update',
      missionLink: 4,
      linuxDef: 'Linux es multiusuario por diseño: tu cuenta estándar ($) protege al sistema de accidentes. Para tareas administrativas (instalar paquetes o leer logs protegidos) antepones sudo, que presta privilegios de root (#) solo para ese comando y deja registro.',
      linuxExample: 'whoami ; sudo cat /var/log/auth.log',
      dailyTitle: 'Credencial personal vs. llave maestra con bitácora',
      dailyAnalogy: 'Tu credencial de empleado abre tu oficina y te evita romper cables del edificio por error. Cuando necesitas entrar al cuarto de máquinas, pides prestada la llave maestra (sudo) solo un minuto y firmas el registro de entrada.',
      bridgeNote: 'Conecta con Sesión 05 (Identidad, /etc/passwd y Escalada de Privilegios).'
    },
    {
      id: 'c09_perms_rwx',
      order: 9,
      level: 4,
      levelLabel: 'Nivel 4 · Seguridad',
      icon: '🔐',
      title: 'Permisos rwx y Calculadora Octal (chmod)',
      commandPreview: 'chmod 755 proyectos/script.sh',
      missionLink: 3,
      linuxDef: 'Cada archivo asigna 3 permisos —Lectura r (4), Escritura w (2) y Ejecución x (1)— a 3 grupos: Dueño (u), Grupo (g) y Otros (o). Con chmod puedes dar permisos en forma simbólica (chmod +x) u octal (chmod 755).',
      linuxExample: 'ls -l proyectos/script.sh ; chmod 755 proyectos/script.sh',
      dailyTitle: 'Tres llaves por habitación para 3 tipos de personas',
      dailyAnalogy: 'Cada archivo es una habitación con 3 llaves distintas: mirar adentro (r=4), escribir en el pizarrón (w=2) y encender la máquina (x=1). Tú decides qué llaves tiene el dueño, su equipo de trabajo y cualquier visitante.',
      bridgeNote: 'Integra la Calculadora Octal interactiva de la Sesión 06 del anteproyecto.'
    },
    {
      id: 'c10_apt_processes',
      order: 10,
      level: 5,
      levelLabel: 'Nivel 5 · Operación',
      icon: '📦',
      title: 'Gestor de Paquetes (apt), Procesos (ps/kill) y Puente Forense',
      commandPreview: 'ps aux',
      missionLink: 5,
      linuxDef: 'En Debian/Ubuntu/Mint/Kali, apt instala software desde repositorios oficiales firmados (sudo apt update && sudo apt install). Además, cada programa vivo es un proceso con un número PID que puedes ver con ps aux y detener con kill <PID>.',
      linuxExample: 'sudo apt update ; ps aux ; kill 4040',
      dailyTitle: 'Tienda oficial verificada + Tablero de hornillas en cocina',
      dailyAnalogy: 'apt es una ferretería oficial donde cada herramienta viene sellada y sin virus (no descargas instaladores dudosos). ps aux es mirar qué hornillas están prendidas con su número de orden (PID), y kill apaga una hornilla que se quedó trabada.',
      bridgeNote: 'Conecta Sesiones 07 y 08 y abre la puerta a Redes (S09–S12), Hashes/Logs (S13–S16) y Bash Scripting (S17).'
    }
  ];

  const FHS_DIRS = [
    {
      path: '/',
      icon: '📁',
      label: '/ (Raíz)',
      color: 'emerald',
      meaning: 'Directorio raíz único desde donde nace toda la jerarquía de archivos en GNU/Linux.',
      action: 'Inspecciona el rol del directorio / y sus carpetas hijas.',
      techDesc: 'Es el punto de montaje principal del sistema operativo. No existen letras de unidad (C:, D:); incluso los discos USB y particiones se montan como carpetas debajo de /.',
      dailyDesc: 'Es el edificio completo y su puerta de entrada principal: todas las oficinas, bodegas y departamentos viven adentro de esta única dirección.',
      samples: ['/home', '/etc', '/bin', '/var', '/tmp'],
      tryCmd: 'ls /'
    },
    {
      path: '/home',
      icon: '🏠',
      label: '/home',
      color: 'sky',
      meaning: 'Contiene las carpetas personales de cada usuario estándar (abreviada como ~).',
      action: 'Muestra tus archivos personales y cómo navegar rápido con cd ~.',
      techDesc: 'Cada usuario tiene su propio subdirectorio (ej. /home/alumno) donde posee permisos completos para crear proyectos, documentos y scripts sin afectar al resto del sistema.',
      dailyDesc: 'Son los departamentos privados del edificio: dentro de tu casa ordenas tus muebles y libretas como quieras, sin entrar al departamento del vecino.',
      samples: ['bienvenida.txt', 'notas.txt', '.secreto_oculto', 'proyectos/script.sh'],
      tryCmd: 'cd ~ && ls -la'
    },
    {
      path: '/etc',
      icon: '⚙️',
      label: '/etc',
      color: 'amber',
      meaning: 'Guarda los archivos de configuración global del sistema, usuarios y servicios.',
      action: 'Explora archivos clave como /etc/os-release y /etc/passwd.',
      techDesc: 'Solo contiene archivos de configuración de texto plano (nunca binarios ejecutables). Modificar archivos aquí requiere privilegios de administrador con sudo.',
      dailyDesc: 'Es la oficina de administración con los planos eléctricos, la lista de inquilinos (/etc/passwd) y las reglas de convivencia del edificio.',
      samples: ['os-release', 'passwd', 'apt/sources.list'],
      tryCmd: 'ls /etc'
    },
    {
      path: '/bin',
      icon: '🧰',
      label: '/bin',
      color: 'emerald',
      meaning: 'Almacena los comandos binarios esenciales disponibles para todos los usuarios.',
      action: 'Descubre dónde viven programas básicos como ls, cat, cp y mkdir.',
      techDesc: 'Contiene los ejecutables fundamentales necesarios incluso en modo de recuperación del sistema. Hoy en distros modernas suele enlazarse a /usr/bin.',
      dailyDesc: 'Es la caja de herramientas comunitaria del taller: martillo, desarmador y cinta métrica (ls, cp, mv, cat) siempre listos para usar.',
      samples: ['ls', 'cat', 'mkdir', 'cp', 'bash'],
      tryCmd: 'ls /bin'
    },
    {
      path: '/var',
      icon: '📜',
      label: '/var',
      color: 'sky',
      meaning: 'Aloja datos variables que crecen durante la operación, especialmente registros (/var/log).',
      action: 'Conoce dónde registra Linux los inicios de sesión y eventos del sistema.',
      techDesc: 'Aquí viven las colas de impresión, bases de datos locales y los logs de auditoría (/var/log/auth.log y /var/log/syslog), esenciales en soporte e informática forense.',
      dailyDesc: 'Es la caseta de vigilancia donde se anota en una bitácora cada visita, entrada con llave maestra y evento importante del día.',
      samples: ['log/auth.log', 'log/syslog'],
      tryCmd: 'ls /var/log'
    },
    {
      path: '/tmp',
      icon: '⏳',
      label: '/tmp',
      color: 'amber',
      meaning: 'Espacio temporal compartido cuyos archivos se eliminan al reiniciar el equipo.',
      action: 'Aprende para qué sirve /tmp y por qué no guardar tareas definitivas aquí.',
      techDesc: 'Cualquier usuario o programa puede crear archivos temporales en /tmp. Al reiniciar el sistema, su contenido se purga para liberar espacio.',
      dailyDesc: 'Es el pizarrón de trabajo en la sala común: sirve para apuntar cálculos rápidos, pero al final del día el equipo de limpieza lo borra todo.',
      samples: ['borrador.tmp'],
      tryCmd: 'ls /tmp'
    }
  ];

  let selectedLevel = 'all';
  let selectedFhsPath = '/';

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderView() {
    const root = document.getElementById('view-aprende');
    if (!root || !window.LinuxLab || !window.LinuxLab.State) return;

    const state = window.LinuxLab.State.get();
    const isDaily = state.ui.dualMode === 'daily';
    const completed = state.learning.completedConcepts || [];
    const explored = state.learning.exploredDirs || [];

    const filtered = selectedLevel === 'all'
      ? CONCEPTS
      : CONCEPTS.filter(function (c) { return String(c.level) === String(selectedLevel); });

    const activeDir = FHS_DIRS.find(function (d) { return d.path === selectedFhsPath; }) || FHS_DIRS[0];

    root.innerHTML = ''
      // 1. Cabecera + Interruptor Global Modo Linux ↔ Modo Vida Diaria
      + '<div class="surface-card rounded-2xl p-5 sm:p-6 space-y-5">'
      + '  <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">'
      + '    <div class="space-y-1">'
      + '      <div class="text-xs font-mono-code uppercase tracking-wider text-emerald-400 font-bold">Pedagogía de 3 Capas · EC0301 (De lo Simple a lo Complejo)</div>'
      + '      <h2 class="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2">'
      + '        <span aria-hidden="true">🐧</span> Aprende Linux: Teoría Clara + Vida Diaria + Árbol FHS'
      + '      </h2>'
      + '      <p class="text-xs sm:text-sm text-slate-300">Cambia en cualquier momento entre la definición técnica de GNU/Linux y su analogía cotidiana. Marca cada tarjeta al comprenderla.</p>'
      + '    </div>'
      + '    <div class="flex flex-wrap items-center gap-3">'
      + '      <button id="toggle-dual-mode" type="button"'
      + '        class="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border font-bold text-xs sm:text-sm transition shadow-lg ' + (isDaily ? 'bg-amber-400 text-slate-950 border-amber-200' : 'bg-emerald-500/15 text-emerald-300 border-emerald-400/60 hover:bg-emerald-500/25') + '"'
      + '        data-hint-title="Interruptor Modo Linux ↔ Modo Vida Diaria"'
      + '        data-hint-meaning="Alterna todas las lecciones entre explicación técnica rigurosa de GNU/Linux y analogías cotidianas fáciles de recordar."'
      + '        data-hint-action="Haz clic para cambiar instantáneamente el modo visual de las 10 tarjetas y el explorador FHS.">'
      + '        <span aria-hidden="true">' + (isDaily ? '🏠' : '🐧') + '</span>'
      + '        <span>' + (isDaily ? 'Modo Vida Diaria ACTIVO → Ver Modo Linux' : 'Modo Linux ACTIVO → Ver Vida Diaria') + '</span>'
      + '      </button>'
      + '      <span class="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono-code text-sky-300"'
      + '        data-hint-title="Contador de Conceptos Comprendidos"'
      + '        data-hint-meaning="Indica cuántas de las 10 tarjetas esenciales has marcado como comprendidas (aporta hasta 30% al avance global)."'
      + '        data-hint-action="Marca las casillas de cada tarjeta conforme domines cada concepto.">'
      + '        Avance: <strong>' + completed.length + '/10</strong>'
      + '      </span>'
      + '    </div>'
      + '  </div>'

      // Filtros de nivel progresivo
      + '  <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800">'
      + renderLevelFilterBtn('all', '📚 Todos (10)', 'Muestra la ruta completa de los 10 conceptos ordenados de lo simple a lo complejo.')
      + renderLevelFilterBtn('1', '1️⃣ Fundamentos', 'Filtra los conceptos base: Sistema Operativo/Kernel, Distribuciones y Shell vs. Escritorio.')
      + renderLevelFilterBtn('2', '2️⃣ Territorio /', 'Filtra el Sistema de Archivos Raíz (FHS) y Rutas Absolutas/Relativas.')
      + renderLevelFilterBtn('3', '3️⃣ Navegación', 'Filtra comandos esenciales de exploración (pwd, ls, cd, cat) y manipulación (mkdir, touch, cp, mv, rm).')
      + renderLevelFilterBtn('4', '4️⃣ Seguridad', 'Filtra usuarios, superusuario sudo y permisos rwx con chmod.')
      + renderLevelFilterBtn('5', '5️⃣ Operación', 'Filtra gestor de paquetes apt, procesos ps/kill y el puente hacia el anteproyecto forense.')
      + '  </div>'
      + '</div>'

      // 2. Anatomía Interactiva del Prompt Linux (Mini-Banner Didáctico)
      + '<div class="surface-card rounded-2xl p-4 sm:p-5 space-y-2.5">'
      + '  <div class="flex flex-wrap items-center justify-between gap-2">'
      + '    <h3 class="text-sm sm:text-base font-bold text-white flex items-center gap-2">'
      + '      <span aria-hidden="true">🔎</span> Anatomía del Prompt Linux (Pasa el cursor o usa Modo Hints en cada fragmento)'
      + '    </h3>'
      + '    <span class="text-[11px] font-mono-code text-slate-400">Cada pieza tiene significado propio</span>'
      + '  </div>'
      + '  <div class="rounded-xl bg-slate-950 border border-slate-800 px-4 py-3 font-mono-code text-base sm:text-lg flex flex-wrap items-center gap-1 select-none">'
      + '    <span tabindex="0" class="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 cursor-help"'
      + '      data-hint-title="Prompt: Usuario (alumno)"'
      + '      data-hint-meaning="Indica con qué cuenta de usuario estás trabajando ahora mismo. En Kali aparece kali; en tu PC aparecerá tu nombre."'
      + '      data-hint-action="Elemento informativo: confirma tu identidad con el comando whoami.">alumno</span>'
      + '    <span tabindex="0" class="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 cursor-help"'
      + '      data-hint-title="Prompt: Símbolo @ (en)"'
      + '      data-hint-meaning="Separa tu nombre de usuario del nombre de la computadora; se lee literalmente como usuario EN equipo."'
      + '      data-hint-action="Ayuda a distinguir si estás en tu máquina local o conectado por SSH a un servidor remoto.">@</span>'
      + '    <span tabindex="0" class="px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-400 border border-sky-500/30 cursor-help"'
      + '      data-hint-title="Prompt: Equipo / Hostname (linuxlab)"'
      + '      data-hint-meaning="Nombre del equipo o servidor donde vive esta terminal."'
      + '      data-hint-action="Útil en redes y laboratorios VirtualBox para no confundir tu PC con una máquina virtual.">linuxlab</span>'
      + '    <span class="text-slate-500">:</span>'
      + '    <span tabindex="0" class="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 cursor-help"'
      + '      data-hint-title="Prompt: Carpeta Actual (~)"'
      + '      data-hint-meaning="El símbolo ~ (virgulilla) es el atajo de tu carpeta personal /home/alumno. Cambia cuando navegas con cd."'
      + '      data-hint-action="Usa pwd en la terminal para ver la ruta completa de esta carpeta.">~</span>'
      + '    <span tabindex="0" class="px-1.5 py-0.5 rounded bg-purple-500/15 text-purple-300 border border-purple-500/30 cursor-help"'
      + '      data-hint-title="Prompt: Privilegio ($ estándar vs # root)"'
      + '      data-hint-meaning="$ significa usuario estándar seguro; si vieras #, serías superusuario root con poder total sobre el sistema."'
      + '      data-hint-action="Mantente en $ para trabajar seguro y usa sudo solo cuando sea necesario.">$</span>'
      + '    <span class="text-slate-400 text-xs sm:text-sm ml-2 font-sans">← ¡Inspecciona cada color!</span>'
      + '  </div>'
      + '</div>'

      // 3. Rejilla de Tarjetas Interactivas de los 10 Conceptos
      + '<div class="grid grid-cols-1 md:grid-cols-2 gap-5">'
      + filtered.map(function (c) { return renderConceptCard(c, isDaily, completed.indexOf(c.id) !== -1); }).join('')
      + '</div>'

      // 4. Explorador Visual del Árbol de Directorios FHS (/, /home, /etc, /bin, /var, /tmp)
      + '<div class="surface-card rounded-2xl p-5 sm:p-6 space-y-5">'
      + '  <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">'
      + '    <div>'
      + '      <h3 class="text-lg sm:text-xl font-bold text-white flex items-center gap-2">'
      + '        <span aria-hidden="true">🌳</span> Explorador Visual del Árbol de Directorios (FHS)'
      + '      </h3>'
      + '      <p class="text-xs sm:text-sm text-slate-400">Haz clic en cualquier carpeta para conocer su función técnica, analogía cotidiana y archivos típicos.</p>'
      + '    </div>'
      + '    <span class="px-3 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono-code text-emerald-300"'
      + '      data-hint-title="Carpetas FHS Exploradas"'
      + '      data-hint-meaning="Lleva la cuenta de cuántos directorios principales del estándar FHS has inspeccionado."'
      + '      data-hint-action="Haz clic en las 6 carpetas del árbol para explorar el mapa completo de Linux.">'
      + '      Exploradas: ' + explored.length + '/6'
      + '    </span>'
      + '  </div>'

      + '  <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">'
      // Árbol interactivo izquierdo
      + '    <div class="lg:col-span-5 space-y-2">'
      + FHS_DIRS.map(function (dir) {
          const isSelected = dir.path === activeDir.path;
          const isVisited = explored.indexOf(dir.path) !== -1;
          const indentClass = dir.path === '/' ? '' : 'ml-5 sm:ml-7';
          return ''
            + '<button type="button" data-fhs-dir="' + escapeHtml(dir.path) + '"'
            + '  class="fhs-node w-full text-left flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border transition ' + indentClass + ' '
            + (isSelected ? 'bg-emerald-500/15 border-emerald-400 text-white shadow-md' : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:border-sky-400/60') + '"'
            + '  data-hint-title="Carpeta ' + escapeHtml(dir.label) + '"'
            + '  data-hint-meaning="' + escapeHtml(dir.meaning) + '"'
            + '  data-hint-action="' + escapeHtml(dir.action) + '">'
            + '  <span class="flex items-center gap-2 font-mono-code font-bold text-sm">'
            + '    <span aria-hidden="true">' + dir.icon + '</span>'
            + '    <span>' + escapeHtml(dir.label) + '</span>'
            + '  </span>'
            + '  <span class="text-[11px] font-sans ' + (isVisited ? 'text-emerald-400' : 'text-slate-500') + '">' + (isVisited ? '✓ Explorada' : 'Ver detalle →') + '</span>'
            + '</button>';
        }).join('')
      + '    </div>'

      // Panel de detalle derecho
      + '    <div class="lg:col-span-7 rounded-2xl bg-slate-950/90 border border-slate-800 p-5 space-y-4">'
      + '      <div class="flex flex-wrap items-center justify-between gap-2">'
      + '        <div class="flex items-center gap-2">'
      + '          <span class="text-2xl" aria-hidden="true">' + activeDir.icon + '</span>'
      + '          <div>'
      + '            <h4 class="font-mono-code text-lg font-bold text-emerald-400">' + escapeHtml(activeDir.label) + '</h4>'
      + '            <p class="text-xs text-slate-400">' + escapeHtml(activeDir.meaning) + '</p>'
      + '          </div>'
      + '        </div>'
      + '        <button type="button" data-try-cmd="' + escapeHtml(activeDir.tryCmd) + '"'
      + '          class="btn-send-cmd-term px-3.5 py-2 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/50 text-sky-200 text-xs font-bold transition"'
      + '          data-hint-title="Explorar ' + escapeHtml(activeDir.path) + ' en Terminal"'
      + '          data-hint-meaning="Abre el Simulador de Terminal y ejecuta automáticamente ' + escapeHtml(activeDir.tryCmd) + ' para ver esta carpeta en vivo."'
      + '          data-hint-action="Cambia a la pestaña Simulador Terminal y lista el contenido real de ' + escapeHtml(activeDir.path) + '.">'
      + '          💻 Abrir en Terminal (' + escapeHtml(activeDir.tryCmd) + ')'
      + '        </button>'
      + '      </div>'

      + '      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">'
      + '        <div class="rounded-xl p-3.5 border ' + (!isDaily ? 'bg-emerald-500/10 border-emerald-500/40' : 'bg-slate-900/70 border-slate-800') + '">'
      + '          <div class="text-[11px] font-mono-code uppercase text-emerald-400 font-bold mb-1">🐧 En Modo Linux</div>'
      + '          <p class="text-xs sm:text-sm text-slate-200 leading-relaxed">' + escapeHtml(activeDir.techDesc) + '</p>'
      + '        </div>'
      + '        <div class="rounded-xl p-3.5 border ' + (isDaily ? 'bg-amber-500/10 border-amber-400/50' : 'bg-slate-900/70 border-slate-800') + '">'
      + '          <div class="text-[11px] font-mono-code uppercase text-amber-300 font-bold mb-1">🏠 En Modo Vida Diaria</div>'
      + '          <p class="text-xs sm:text-sm text-slate-200 leading-relaxed">' + escapeHtml(activeDir.dailyDesc) + '</p>'
      + '        </div>'
      + '      </div>'

      + '      <div>'
      + '        <div class="text-xs font-semibold text-slate-400 mb-2">Contenido típico dentro de <code class="font-mono-code text-sky-300">' + escapeHtml(activeDir.path) + '</code>:</div>'
      + '        <div class="flex flex-wrap gap-2">'
      + activeDir.samples.map(function (item) {
          return '<span class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 font-mono-code text-xs text-slate-200">' + escapeHtml(item) + '</span>';
        }).join('')
      + '        </div>'
      + '      </div>'
      + '    </div>'
      + '  </div>'
      + '</div>';

    bindEvents();
    if (window.LinuxLab.Hints) window.LinuxLab.Hints.audit();
  }

  function renderLevelFilterBtn(levelKey, label, meaning) {
    const active = String(selectedLevel) === String(levelKey);
    return ''
      + '<button type="button" data-filter-level="' + levelKey + '"'
      + '  class="level-filter-btn px-3 py-1.5 rounded-xl text-xs font-semibold border transition '
      + (active ? 'bg-sky-500/20 border-sky-400 text-sky-200' : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:border-slate-500') + '"'
      + '  data-hint-title="Filtro: ' + escapeHtml(label) + '"'
      + '  data-hint-meaning="' + escapeHtml(meaning) + '"'
      + '  data-hint-action="Filtra las tarjetas de aprendizaje visibles en esta pantalla.">'
      + escapeHtml(label)
      + '</button>';
  }

  function renderConceptCard(c, isDaily, isDone) {
    return ''
      + '<article class="surface-card surface-card-hover rounded-2xl p-5 flex flex-col justify-between gap-4 ' + (isDone ? 'border-emerald-500/50' : '') + '">'
      + '  <div class="space-y-3">'
      + '    <div class="flex items-start justify-between gap-2">'
      + '      <div class="flex items-center gap-2.5">'
      + '        <span class="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-xl shrink-0" aria-hidden="true">' + c.icon + '</span>'
      + '        <div>'
      + '          <div class="text-[11px] font-mono-code text-sky-400 font-semibold">#' + c.order + ' · ' + escapeHtml(c.levelLabel) + '</div>'
      + '          <h3 class="text-base font-bold text-white leading-snug">' + escapeHtml(c.title) + '</h3>'
      + '        </div>'
      + '      </div>'
      + '      <label class="inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer shrink-0 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 hover:border-emerald-400/60"'
      + '        data-hint-title="Marcar Concepto #' + c.order + ' Comprendido"'
      + '        data-hint-meaning="Registra en tu progreso local que entendiste este concepto en ambos modos (Linux y Vida Diaria)."'
      + '        data-hint-action="Activa o desactiva la casilla para actualizar tu porcentaje de avance global.">'
      + '        <input type="checkbox" class="concept-card-check accent-emerald-500 w-4 h-4" data-concept-id="' + c.id + '" ' + (isDone ? 'checked' : '')
      + '          data-hint-title="Casilla de Comprensión #' + c.order + '"'
      + '          data-hint-meaning="Confirma el dominio conceptual de: ' + escapeHtml(c.title) + '."'
      + '          data-hint-action="Guarda tu avance en localStorage.">'
      + '        <span class="' + (isDone ? 'text-emerald-400' : 'text-slate-400') + '">' + (isDone ? 'Listo' : 'Marcar') + '</span>'
      + '      </label>'
      + '    </div>'

      // Cuerpo Dual (Linux vs Vida Diaria)
      + (isDaily
        ? '<div class="rounded-xl bg-amber-500/10 border border-amber-400/40 p-3.5 space-y-1.5">'
          + '  <div class="text-[11px] font-mono-code uppercase tracking-wider text-amber-300 font-bold">🏠 Analogía Vida Diaria · ' + escapeHtml(c.dailyTitle) + '</div>'
          + '  <p class="text-xs sm:text-sm text-slate-100 leading-relaxed">' + escapeHtml(c.dailyAnalogy) + '</p>'
          + '</div>'
          + '<details class="rounded-xl bg-slate-900/80 border border-slate-800 px-3 py-2 text-xs text-slate-300">'
          + '  <summary class="cursor-pointer font-semibold text-emerald-400">Ver definición técnica GNU/Linux</summary>'
          + '  <p class="mt-2 leading-relaxed">' + escapeHtml(c.linuxDef) + '</p>'
          + '</details>'
        : '<div class="rounded-xl bg-emerald-500/10 border border-emerald-500/35 p-3.5 space-y-1.5">'
          + '  <div class="text-[11px] font-mono-code uppercase tracking-wider text-emerald-300 font-bold">🐧 Definición Técnica GNU/Linux</div>'
          + '  <p class="text-xs sm:text-sm text-slate-100 leading-relaxed">' + escapeHtml(c.linuxDef) + '</p>'
          + '</div>'
          + '<div class="rounded-xl bg-slate-950/90 border border-slate-800 px-3 py-2 font-mono-code text-xs text-sky-300 overflow-x-auto">'
          + '  <span class="text-emerald-400 select-none">$ </span>' + escapeHtml(c.linuxExample)
          + '</div>'
          + '<div class="rounded-xl bg-amber-500/5 border border-amber-400/20 px-3 py-2 text-xs text-amber-200/90">'
          + '  <strong>🏠 En la vida diaria:</strong> ' + escapeHtml(c.dailyTitle) + ' — <span class="text-slate-300">' + escapeHtml(c.dailyAnalogy) + '</span>'
          + '</div>'
      )

      + '    <p class="text-[11px] text-slate-400">🔗 <strong>Puente Terminal Core:</strong> ' + escapeHtml(c.bridgeNote) + '</p>'
      + '  </div>'

      + '  <div class="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">'
      + '    <code class="text-xs font-mono-code text-emerald-300 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">' + escapeHtml(c.commandPreview) + '</code>'
      + '    <button type="button" data-try-cmd="' + escapeHtml(c.commandPreview) + '" data-mission-index="' + c.missionLink + '"'
      + '      class="btn-try-in-terminal inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/50 text-emerald-200 text-xs font-bold transition"'
      + '      data-hint-title="Practicar ' + escapeHtml(c.commandPreview) + ' en Terminal"'
      + '      data-hint-meaning="Lleva este concepto directamente a la consola virtual segura para ver su efecto real."'
      + '      data-hint-action="Abre la pestaña Simulador Terminal y precarga el comando ' + escapeHtml(c.commandPreview) + '.">'
      + '      <span>⚡</span><span>Practicar en Terminal</span>'
      + '    </button>'
      + '  </div>'
      + '</article>';
  }

  function bindEvents() {
    const toggleBtn = document.getElementById('toggle-dual-mode');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        window.LinuxLab.State.mutate(function (s) {
          s.ui.dualMode = s.ui.dualMode === 'daily' ? 'linux' : 'daily';
        });
        const mode = window.LinuxLab.State.get().ui.dualMode;
        if (window.LinuxLab.App) {
          window.LinuxLab.App.showToast(
            mode === 'daily' ? '🏠 Cambiado a Modo Vida Diaria (analogías primero).' : '🐧 Cambiado a Modo Linux (enfoque técnico + ejemplos).',
            mode === 'daily' ? 'amber' : 'emerald'
          );
        }
        renderView();
      });
    }

    document.querySelectorAll('.level-filter-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectedLevel = btn.getAttribute('data-filter-level') || 'all';
        renderView();
      });
    });

    document.querySelectorAll('.concept-card-check').forEach(function (cb) {
      cb.addEventListener('change', function () {
        const id = cb.getAttribute('data-concept-id');
        window.LinuxLab.State.mutate(function (s) {
          const list = s.learning.completedConcepts || [];
          const idx = list.indexOf(id);
          if (cb.checked && idx === -1) list.push(id);
          if (!cb.checked && idx !== -1) list.splice(idx, 1);
          s.learning.completedConcepts = list;
        });
        if (cb.checked && window.LinuxLab.App) {
          window.LinuxLab.App.showToast('✅ Concepto marcado como comprendido. ¡Excelente perseverancia!', 'emerald');
        }
        renderView();
      });
    });

    document.querySelectorAll('.fhs-node').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const dirPath = btn.getAttribute('data-fhs-dir') || '/';
        selectedFhsPath = dirPath;
        window.LinuxLab.State.mutate(function (s) {
          const dirs = s.learning.exploredDirs || [];
          if (dirs.indexOf(dirPath) === -1) dirs.push(dirPath);
          s.learning.exploredDirs = dirs;
        });
        renderView();
      });
    });

    document.querySelectorAll('.btn-try-in-terminal, .btn-send-cmd-term').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const cmd = btn.getAttribute('data-try-cmd') || 'help';
        if (window.LinuxLab.App) window.LinuxLab.App.switchView('terminal');
        if (window.LinuxLab.Terminal) {
          window.LinuxLab.Terminal.preloadCommand(cmd, true);
        }
      });
    });
  }

  window.LinuxLab = window.LinuxLab || {};
  window.LinuxLab.Concepts = {
    LIST: CONCEPTS,
    FHS: FHS_DIRS,
    init: renderView,
    render: renderView
  };
})();
