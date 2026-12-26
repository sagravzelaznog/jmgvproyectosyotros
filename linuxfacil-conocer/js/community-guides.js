/* ==========================================================================
   Terminal Core >_ · LinuxFácil Lab (Edición CONOCER)
   Tutoría en Línea y Herramientas Digitales (EC0336 + EC0019)
   Foro/Chat simulado, Búsqueda con Palabras Clave, Guía VirtualBox/Live USB
   y Puente Curricular con el Anteproyecto Terminal Core (S01–S17)
   ========================================================================== */

(function () {
  'use strict';

  let activeGuideTab = 'virtualbox'; // 'virtualbox' | 'liveusb' | 'peripherals'
  let keywordQuery = 'ubuntu chmod permisos 755 ejemplo';
  let keywordSource = 'all';

  const DEFAULT_POSTS = [
    {
      id: 'seed_1',
      author: 'Tutor Virtual (EC0019)',
      role: 'Tutor',
      date: 'Inicio del curso',
      text: '¡Bienvenidos al espacio colaborativo! Aquí practicamos Cooperación, Tolerancia, Perseverancia y Responsabilidad. Comparte cualquier duda sobre comandos, VirtualBox o permisos y recibirás orientación paso a paso.'
    }
  ];

  const OFFICIAL_SOURCES = [
    { id: 'all', label: 'Todas las fuentes oficiales', site: '' },
    { id: 'ubuntu', label: 'Ubuntu Docs (ubuntu.com)', site: 'site:ubuntu.com' },
    { id: 'debian', label: 'Debian Manual (debian.org)', site: 'site:debian.org' },
    { id: 'kali', label: 'Kali Docs (kali.org)', site: 'site:kali.org' },
    { id: 'gnu', label: 'GNU Manual (gnu.org)', site: 'site:gnu.org' },
    { id: 'man7', label: 'Linux man-pages (man7.org)', site: 'site:man7.org' }
  ];

  const ANTEPROYECTO_BRIDGE = [
    { mod: 'Módulo 1 (S01–S04)', title: 'Fundamentos, FHS y Búsqueda', cmds: 'pwd, ls -laR, cd, mkdir, cp, mv, cat, less, head, tail, find', link: 'Cubierto en Nivel 1–3 y Simulador' },
    { mod: 'Módulo 2 (S05–S08)', title: 'Usuarios, Permisos, Procesos y Paquetes', cmds: 'whoami, id, sudo, chmod, chown, ps aux, kill, apt, dpkg', link: 'Cubierto en Nivel 4–5 y Calculadora chmod' },
    { mod: 'Módulo 3 (S09–S12)', title: 'Redes, Puertos, SSH y Web', cmds: 'ip a, ping, ss, lsof, ssh, scp, curl, wget', link: 'Siguiente paso en Terminal Core (lnx_s09–s12)' },
    { mod: 'Módulo 4 (S13–S17)', title: 'Forense, Hashes, Regex, Logs y Bash', cmds: 'lsblk, dd, sha256sum, grep -E, awk, journalctl, tar, #!/bin/bash', link: 'Consolidación profesional (lnx_s13–s17)' }
  ];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function generateTutorReply(userText) {
    const t = userText.toLowerCase();
    if (t.indexOf('sudo') !== -1 || t.indexOf('permiso denegado') !== -1 || t.indexOf('root') !== -1) {
      return '¡Excelente pregunta! Recuerda la analogía de la llave maestra: antepón sudo solo a la orden administrativa (ej. sudo apt update). Actuar con Responsabilidad (EC0019) implica revisar el comando antes de pulsar Enter.';
    }
    if (t.indexOf('chmod') !== -1 || t.indexOf('755') !== -1 || t.indexOf('rwx') !== -1 || t.indexOf('permiso') !== -1) {
      return 'Para dominar chmod sin memorizar de golpe, suma las 3 llaves: Leer=4, Escribir=2 y Ejecutar=1 (ej. 755 = 7 dueño rwx, 5 grupo r-x, 5 otros r-x). Puedes verificarlo en vivo con la Calculadora Octal del Simulador. ¡Mucha Perseverancia!';
    }
    if (t.indexOf('virtualbox') !== -1 || t.indexOf('kali') !== -1 || t.indexOf('usb') !== -1 || t.indexOf('instalar') !== -1) {
      return 'Revisa la pestaña "Guía VirtualBox / Live USB" justo abajo: verifica el hash SHA256 de tu descarga (como en la Sesión 01 del anteproyecto) y habilita la virtualización VT-x/AMD-V en BIOS si VirtualBox muestra solo 32 bits.';
    }
    if (t.indexOf('rm') !== -1 || t.indexOf('borrar') !== -1 || t.indexOf('elimin') !== -1) {
      return 'Muy buena observación de Responsabilidad: en terminal rm no usa papelera. Practica siempre sobre copias hechas con cp y dentro de tu carpeta personal o /tmp.';
    }
    return '¡Gracias por participar con Cooperación y Tolerancia (EC0019)! Para resolver tu consulta te sugiero: 1) verificar tu ruta con pwd y ls -la, 2) consultar el Modo Vida Diaria en Aprende Linux, y 3) probar la búsqueda con palabras clave oficiales abajo.';
  }

  function buildSearchUrl(query, sourceId) {
    const src = OFFICIAL_SOURCES.find(function (s) { return s.id === sourceId; }) || OFFICIAL_SOURCES[0];
    const finalQuery = (src.site ? src.site + ' ' : '') + query.trim();
    return {
      finalQuery: finalQuery,
      googleUrl: 'https://www.google.com/search?q=' + encodeURIComponent(finalQuery),
      ddgUrl: 'https://duckduckgo.com/?q=' + encodeURIComponent(finalQuery)
    };
  }

  function renderView() {
    const root = document.getElementById('view-comunidad');
    if (!root || !window.LinuxLab || !window.LinuxLab.State) return;

    const state = window.LinuxLab.State.get();
    const posts = DEFAULT_POSTS.concat(state.community.forumPosts || []);
    const searchInfo = buildSearchUrl(keywordQuery, keywordSource);

    root.innerHTML = ''
      // Cabecera
      + '<div class="surface-card rounded-2xl p-5 sm:p-6 space-y-2">'
      + '  <div class="text-xs font-mono-code uppercase tracking-wider text-sky-400 font-bold">Tutoría en Línea y Herramientas Digitales · EC0336 + EC0019</div>'
      + '  <h2 class="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2">'
      + '    <span aria-hidden="true">🌐</span> Colaboración, Búsqueda Confiable y Guía VirtualBox / Live USB'
      + '  </h2>'
      + '  <p class="text-xs sm:text-sm text-slate-300">Practica comunicación técnica respetuosa (foro/correo/wiki), domina búsquedas confiables con palabras clave en documentación oficial Linux y prepara tu laboratorio seguro en VirtualBox o Live USB.</p>'
      + '</div>'

      // Fila 1: Foro Simulado + Buscador Confiable con Palabras Clave
      + '<div class="grid grid-cols-1 lg:grid-cols-12 gap-6">'

      // Foro / Chat de Tutoría (7 cols)
      + '  <div class="lg:col-span-7 surface-card rounded-2xl p-5 space-y-4">'
      + '    <div class="flex items-center justify-between border-b border-slate-800 pb-3">'
      + '      <div>'
      + '        <h3 class="text-base font-bold text-white flex items-center gap-2"><span aria-hidden="true">💬</span> Foro / Chat de Asesoría Simulado (EC0336)</h3>'
      + '        <p class="text-xs text-slate-400">Escribe una duda sobre Linux (ej. sudo, chmod, VirtualBox, rm) y recibe respuesta orientadora del Tutor.</p>'
      + '      </div>'
      + '      <span class="text-[11px] font-mono-code text-emerald-400">Netiqueta activa</span>'
      + '    </div>'

      + '    <div id="forum-feed" class="space-y-2.5 max-h-72 overflow-y-auto pr-1">'
      + posts.map(function (p) {
          const isTutor = p.role === 'Tutor';
          return ''
            + '<div class="rounded-xl p-3 border ' + (isTutor ? 'bg-emerald-500/10 border-emerald-500/35' : 'bg-slate-900/90 border-slate-800') + '">'
            + '  <div class="flex items-center justify-between text-[11px] mb-1">'
            + '    <span class="font-bold ' + (isTutor ? 'text-emerald-300' : 'text-sky-300') + '">' + (isTutor ? '🎓 ' : '👤 ') + escapeHtml(p.author) + '</span>'
            + '    <span class="text-slate-500 font-mono-code">' + escapeHtml(p.date) + '</span>'
            + '  </div>'
            + '  <p class="text-xs sm:text-sm text-slate-200 leading-relaxed">' + escapeHtml(p.text) + '</p>'
            + '</div>';
        }).join('')
      + '    </div>'

      + '    <form id="forum-form" class="space-y-2">'
      + '      <textarea id="forum-input" rows="2" placeholder="Ejemplo: ¿Por qué me dice permiso denegado al escribir apt update? o ¿Cómo funciona chmod 755?"'
      + '        class="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white focus:border-emerald-400"'
      + '        data-hint-title="Campo: Consulta en el Foro de Tutoría"'
      + '        data-hint-meaning="Redacta tu duda técnica con claridad, indicando el comando y el resultado obtenido (protocolo EC0336)."'
      + '        data-hint-action="Escribe tu mensaje y pulsa Publicar en Foro para recibir retroalimentación inmediata."></textarea>'
      + '      <div class="flex flex-wrap items-center justify-between gap-2">'
      + '        <button id="btn-copy-email-tpl" type="button"'
      + '          class="px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-900 hover:border-sky-400/60 text-xs text-sky-300 font-semibold"'
      + '          data-hint-title="Copiar Plantilla de Correo Técnico"'
      + '          data-hint-meaning="Copia una estructura profesional para pedir asesoría por correo electrónico al docente (Asunto, Distro, Comando, Error)."'
      + '          data-hint-action="Copia la plantilla al portapapeles lista para pegar en tu correo.">'
      + '          ✉️ Copiar plantilla de correo'
      + '        </button>'
      + '        <button id="btn-forum-post" type="submit"'
      + '          class="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm transition"'
      + '          data-hint-title="Publicar en Foro de Dudas"'
      + '          data-hint-meaning="Registra tu participación colaborativa en el expediente local y dispara una respuesta guía del Tutor Virtual."'
      + '          data-hint-action="Publica tu mensaje y actualiza la evidencia para el Informe de Asesoría EC0336.">'
      + '          💬 Publicar en Foro'
      + '        </button>'
      + '      </div>'
      + '    </form>'
      + '  </div>'

      // Entrenador de Búsqueda Confiable con Palabras Clave (5 cols)
      + '  <div class="lg:col-span-5 surface-card rounded-2xl p-5 space-y-4">'
      + '    <div class="border-b border-slate-800 pb-3">'
      + '      <h3 class="text-base font-bold text-white flex items-center gap-2"><span aria-hidden="true">🔎</span> Búsqueda Confiable con Palabras Clave (EC0336)</h3>'
      + '      <p class="text-xs text-slate-400">Fórmula profesional: <code class="font-mono-code text-emerald-300">[site:oficial] + [distro] + [comando] + ["error"]</code></p>'
      + '    </div>'

      + '    <div class="space-y-3">'
      + '      <div>'
      + '        <label for="keyword-search-input" class="block text-xs font-semibold text-slate-300 mb-1">Palabras clave de tu búsqueda Linux:</label>'
      + '        <input id="keyword-search-input" type="text" value="' + escapeHtml(keywordQuery) + '"'
      + '          class="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white focus:border-sky-400"'
      + '          data-hint-title="Buscador de Palabras Clave Linux"'
      + '          data-hint-meaning="Combina palabras clave precisas (sin frases largas) para encontrar documentación oficial sin caer en sitios dudosos."'
      + '          data-hint-action="Edita los términos clave y observa cómo se construye la consulta optimizada abajo.">'
      + '      </div>'

      + '      <div>'
      + '        <label for="keyword-source-select" class="block text-xs font-semibold text-slate-300 mb-1">Filtrar en fuente oficial verificada:</label>'
      + '        <select id="keyword-source-select" class="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs sm:text-sm text-white focus:border-sky-400"'
      + '          data-hint-title="Filtro de Fuente Confiable (site:)"'
      + '          data-hint-meaning="Añade automáticamente el operador site: para restringir resultados a documentación primaria de Ubuntu, Debian, Kali, GNU o man7."'
      + '          data-hint-action="Selecciona el repositorio oficial donde deseas buscar.">'
      + OFFICIAL_SOURCES.map(function (s) {
          return '<option value="' + s.id + '" ' + (keywordSource === s.id ? 'selected' : '') + '>' + escapeHtml(s.label) + '</option>';
        }).join('')
      + '        </select>'
      + '      </div>'

      + '      <div class="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-2">'
      + '        <div class="text-[11px] font-mono-code text-slate-400">Consulta optimizada generada:</div>'
      + '        <div id="keyword-preview" class="font-mono-code text-xs text-emerald-300 break-words">' + escapeHtml(searchInfo.finalQuery) + '</div>'
      + '        <div class="flex flex-wrap gap-2 pt-1">'
      + '          <a id="link-search-ddg" href="' + searchInfo.ddgUrl + '" target="_blank" rel="noopener noreferrer"'
      + '            class="px-3 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/50 text-sky-200 text-xs font-bold"'
      + '            data-hint-title="Buscar en DuckDuckGo"'
      + '            data-hint-meaning="Abre tu consulta con palabras clave y operador site: en un buscador privado."'
      + '            data-hint-action="Abre los resultados en una nueva pestaña del navegador.">'
      + '            🦆 Abrir en DuckDuckGo ↗'
      + '          </a>'
      + '          <a id="link-search-google" href="' + searchInfo.googleUrl + '" target="_blank" rel="noopener noreferrer"'
      + '            class="px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/50 text-emerald-200 text-xs font-bold"'
      + '            data-hint-title="Buscar en Google"'
      + '            data-hint-meaning="Ejecuta tu búsqueda estructurada en Google priorizando la documentación oficial seleccionada."'
      + '            data-hint-action="Abre los resultados en una nueva pestaña del navegador.">'
      + '            🌐 Abrir en Google ↗'
      + '          </a>'
      + '        </div>'
      + '      </div>'

      + '      <div class="text-xs text-slate-400 space-y-1">'
      + '        <div class="font-bold text-amber-300">✅ Regla de 3 filtros de confiabilidad:</div>'
      + '        <p>1) Prefiere <code class="font-mono-code text-sky-300">man &lt;comando&gt;</code> y sitios oficiales (.org / ubuntu.com). 2) Verifica fecha reciente. 3) Nunca pegues comandos con <code class="font-mono-code text-rose-300">curl | sudo bash</code> sin leer primero qué descargan.</p>'
      + '      </div>'
      + '    </div>'
      + '  </div>'
      + '</div>'

      // Fila 2: Guía de Instalación de Software y Periféricos (VirtualBox / Live USB / Hardware)
      + '<div class="surface-card rounded-2xl p-5 sm:p-6 space-y-4">'
      + '  <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">'
      + '    <div>'
      + '      <h3 class="text-base sm:text-lg font-bold text-white flex items-center gap-2"><span aria-hidden="true">💿</span> Guía de Software, Laboratorio Seguro y Periféricos (EC0336 + S01)</h3>'
      + '      <p class="text-xs text-slate-400">Cómo dar el salto desde este simulador hacia un Linux real sin arriesgar tu sistema principal.</p>'
      + '    </div>'
      + '    <div id="vm-usb-tabs" class="flex flex-wrap gap-2">'
      + renderGuideTabBtn('virtualbox', '📦 VirtualBox (Recomendado)', 'Guía heredada de la Sesión 01 del anteproyecto Terminal Core para correr Ubuntu/Kali en máquina virtual.')
      + renderGuideTabBtn('liveusb', '🔌 Live USB (Sin Instalar)', 'Guía para arrancar Ubuntu o Linux Mint desde una memoria USB sin tocar el disco de Windows.')
      + renderGuideTabBtn('peripherals', '⌨️ Periféricos y Red', 'Checklist de teclado (símbolos ~, /, |), virtualización en BIOS, audio y adaptador de red.')
      + '    </div>'
      + '  </div>'
      + '  <div>' + renderGuideContent(activeGuideTab) + '</div>'
      + '</div>'

      // Fila 3: Mapa Puente con los 4 Módulos del Anteproyecto Terminal Core (S01–S17)
      + '<div class="surface-card rounded-2xl p-5 sm:p-6 space-y-4">'
      + '  <div class="border-b border-slate-800 pb-3">'
      + '    <h3 class="text-base sm:text-lg font-bold text-white flex items-center gap-2"><span aria-hidden="true">🔗</span> Wiki de Continuidad: Puente hacia el Anteproyecto Terminal Core (Sesiones 01–17)</h3>'
      + '    <p class="text-xs text-slate-400">Así conectan tus nociones básicas de Linux con la ruta completa de 4 módulos de Hacking Forense del anteproyecto original.</p>'
      + '  </div>'
      + '  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">'
      + ANTEPROYECTO_BRIDGE.map(function (b) {
          return ''
            + '<div class="rounded-xl bg-slate-900/90 border border-slate-800 p-4 space-y-2">'
            + '  <div class="text-[11px] font-mono-code font-bold text-emerald-400">' + escapeHtml(b.mod) + '</div>'
            + '  <div class="text-sm font-bold text-white">' + escapeHtml(b.title) + '</div>'
            + '  <div class="font-mono-code text-[11px] text-sky-300 bg-slate-950 p-2 rounded-lg border border-slate-800">' + escapeHtml(b.cmds) + '</div>'
            + '  <div class="text-[11px] text-amber-300">' + escapeHtml(b.link) + '</div>'
            + '</div>';
        }).join('')
      + '  </div>'
      + '</div>';

    bindCommunityEvents();
    if (window.LinuxLab.Hints) window.LinuxLab.Hints.audit();
  }

  function renderGuideTabBtn(key, label, meaning) {
    const active = activeGuideTab === key;
    return ''
      + '<button type="button" data-guide-tab="' + key + '"'
      + '  class="guide-tab-btn px-3 py-1.5 rounded-xl border text-xs font-bold transition ' + (active ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200' : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-sky-400/60') + '"'
      + '  data-hint-title="Guía: ' + escapeHtml(label) + '"'
      + '  data-hint-meaning="' + escapeHtml(meaning) + '"'
      + '  data-hint-action="Muestra los pasos detallados de esta opción de instalación o soporte.">'
      + escapeHtml(label)
      + '</button>';
  }

  function renderGuideContent(tab) {
    if (tab === 'virtualbox') {
      return ''
        + '<div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300">'
        + '  <div class="rounded-xl bg-slate-900/80 border border-slate-800 p-4 space-y-1.5">'
        + '    <div class="font-bold text-emerald-400">Paso 1: Instalar Hipervisor</div>'
        + '    <p>Descarga <strong>Oracle VirtualBox</strong> desde <code class="font-mono-code text-sky-300">virtualbox.org</code>. Crea una "computadora dentro de tu computadora" hermética para practicar sin riesgo.</p>'
        + '  </div>'
        + '  <div class="rounded-xl bg-slate-900/80 border border-slate-800 p-4 space-y-1.5">'
        + '    <div class="font-bold text-sky-400">Paso 2: Imagen Oficial + SHA256</div>'
        + '    <p>Descarga Ubuntu LTS, Linux Mint o la VM preconstruida de Kali Linux (<code class="font-mono-code text-sky-300">kali.org/get-kali</code>). Verifica integridad en PowerShell con:</p>'
        + '    <code class="block font-mono-code text-[11px] bg-slate-950 p-2 rounded text-emerald-300">Get-FileHash archivo.iso -Algorithm SHA256</code>'
        + '  </div>'
        + '  <div class="rounded-xl bg-slate-900/80 border border-slate-800 p-4 space-y-1.5">'
        + '    <div class="font-bold text-amber-300">Paso 3: Recursos y Snapshot</div>'
        + '    <p>Asigna 2–4 GB de RAM y 2 núcleos CPU. Antes de experimentar con <code class="font-mono-code">sudo</code> o <code class="font-mono-code">chmod</code>, toma una <strong>Instantánea (Snapshot)</strong> para restaurar en 5 segundos.</p>'
        + '  </div>'
        + '</div>';
    }
    if (tab === 'liveusb') {
      return ''
        + '<div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300">'
        + '  <div class="rounded-xl bg-slate-900/80 border border-slate-800 p-4 space-y-1.5">'
        + '    <div class="font-bold text-emerald-400">Paso 1: Preparar Memoria USB</div>'
        + '    <p>Usa una memoria USB vacía de al menos <strong>8 GB</strong> (respalda antes cualquier archivo, pues será formateada) y descarga la ISO oficial de Ubuntu o Linux Mint.</p>'
        + '  </div>'
        + '  <div class="rounded-xl bg-slate-900/80 border border-slate-800 p-4 space-y-1.5">'
        + '    <div class="font-bold text-sky-400">Paso 2: Grabar con Rufus / Etcher</div>'
        + '    <p>Abre <strong>Rufus</strong> (Windows) o <strong>BalenaEtcher</strong> (Windows/Mac/Linux), selecciona la ISO verificada con SHA256 y tu USB, y crea el medio booteable.</p>'
        + '  </div>'
        + '  <div class="rounded-xl bg-slate-900/80 border border-slate-800 p-4 space-y-1.5">'
        + '    <div class="font-bold text-amber-300">Paso 3: Modo "Probar sin Instalar"</div>'
        + '    <p>Reinicia presionando la tecla de menú de arranque (F12, F8 o Esc), elige la USB y selecciona <strong>"Try Ubuntu / Start Linux Mint"</strong>. Corre en RAM sin modificar tu disco.</p>'
        + '  </div>'
        + '</div>';
    }
    return ''
      + '<div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300">'
      + '  <div class="rounded-xl bg-slate-900/80 border border-slate-800 p-4 space-y-1.5">'
      + '    <div class="font-bold text-emerald-400">⌨️ Teclado Español Latino/ES</div>'
      + '    <p>Asegura tu distribución de teclado para escribir símbolos esenciales: <code class="font-mono-code text-amber-300">~</code> (<code class="font-mono-code">AltGr + 4</code> o <code class="font-mono-code">AltGr + +</code>), <code class="font-mono-code text-amber-300">/</code> (<code class="font-mono-code">Shift + 7</code>) y tubería <code class="font-mono-code text-amber-300">|</code> (<code class="font-mono-code">AltGr + 1</code>).</p>'
      + '  </div>'
      + '  <div class="rounded-xl bg-slate-900/80 border border-slate-800 p-4 space-y-1.5">'
      + '    <div class="font-bold text-sky-400">🖥️ BIOS/UEFI y Red</div>'
      + '    <p>Activa <strong>Intel VT-x / AMD-V</strong> en BIOS si usas VirtualBox. Usa modo de red <strong>NAT</strong> para navegar seguro o <strong>Red Interna</strong> para prácticas forenses aisladas.</p>'
      + '  </div>'
      + '  <div class="rounded-xl bg-slate-900/80 border border-slate-800 p-4 space-y-1.5">'
      + '    <div class="font-bold text-amber-300">🎧 Audio, Cámara y Ergonomía</div>'
      + '    <p>Para sesiones síncronas de tutoría EC0336, prueba micrófono y audífonos 5 minutos antes, mantén iluminación frontal y usa el <strong>Modo Hints</strong> si te conectas desde celular.</p>'
      + '  </div>'
      + '</div>';
  }

  function bindCommunityEvents() {
    const form = document.getElementById('forum-form');
    const input = document.getElementById('forum-input');
    if (form && input) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) return;
        const profile = window.LinuxLab.State.get().profile;
        const now = new Date().toLocaleString('es-MX', { dateStyle: 'short', timeStyle: 'short' });

        window.LinuxLab.State.mutate(function (s) {
          s.community.forumPosts = s.community.forumPosts || [];
          s.community.forumPosts.push({
            id: 'p_' + Date.now(),
            author: profile.name || 'Participante',
            role: 'Participante',
            date: now,
            text: text
          });
          s.community.forumPosts.push({
            id: 't_' + (Date.now() + 1),
            author: 'Tutor Virtual (EC0019)',
            role: 'Tutor',
            date: now,
            text: generateTutorReply(text)
          });
        });

        if (window.LinuxLab.App) {
          window.LinuxLab.App.showToast('💬 Mensaje publicado y retroalimentación tutorial registrada (EC0336).', 'emerald');
        }
        renderView();
      });
    }

    const btnEmailTpl = document.getElementById('btn-copy-email-tpl');
    if (btnEmailTpl) {
      btnEmailTpl.addEventListener('click', function () {
        const p = window.LinuxLab.State.get().profile;
        const tpl = 'Asunto: [LinuxFácil Lab] Consulta técnica - ' + (p.name || 'Participante') + '\n\n'
          + 'Estimado/a Tutor/a:\n'
          + 'Grupo: ' + (p.group || 'Informática') + '\n'
          + 'Distribución/Entorno: ' + (p.distroPref || 'Simulador Web / Ubuntu') + '\n'
          + 'Comando ejecutado: [escribe aquí el comando exacto]\n'
          + 'Mensaje o duda: [describe qué ocurrió y qué intentaste antes]\n\n'
          + 'Agradezco su orientación. Saludos cordiales.';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(tpl).then(function () {
            if (window.LinuxLab.App) window.LinuxLab.App.showToast('✉️ Plantilla de correo técnico copiada al portapapeles.', 'cyan');
          });
        } else {
          window.alert(tpl);
        }
      });
    }

    const kwInput = document.getElementById('keyword-search-input');
    const kwSelect = document.getElementById('keyword-source-select');
    function updateKeywordLinks() {
      keywordQuery = kwInput ? kwInput.value : keywordQuery;
      keywordSource = kwSelect ? kwSelect.value : keywordSource;
      const info = buildSearchUrl(keywordQuery, keywordSource);
      const prev = document.getElementById('keyword-preview');
      const ddg = document.getElementById('link-search-ddg');
      const goo = document.getElementById('link-search-google');
      if (prev) prev.textContent = info.finalQuery;
      if (ddg) ddg.href = info.ddgUrl;
      if (goo) goo.href = info.googleUrl;
    }
    if (kwInput) kwInput.addEventListener('input', updateKeywordLinks);
    if (kwSelect) kwSelect.addEventListener('change', updateKeywordLinks);

    document.querySelectorAll('.guide-tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeGuideTab = btn.getAttribute('data-guide-tab') || 'virtualbox';
        renderView();
      });
    });
  }

  window.LinuxLab = window.LinuxLab || {};
  window.LinuxLab.Community = {
    init: renderView,
    render: renderView
  };
})();
