/* ==========================================================================
   Terminal Core >_ · LinuxFácil Lab (Edición CONOCER)
   Simulador Interactivo de Terminal Linux (FS en Memoria) + Retos + Calc chmod
   100% Seguro en el navegador · 100% Elementos con Hints
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- 1. Sistema de Archivos Virtual Inicial ---------- */
  function createInitialFS() {
    return {
      '/': {
        type: 'dir', owner: 'root', group: 'root', perms: '755', protected: true,
        children: ['home', 'etc', 'bin', 'var', 'tmp']
      },
      '/home': {
        type: 'dir', owner: 'root', group: 'root', perms: '755', protected: true,
        children: ['alumno']
      },
      '/home/alumno': {
        type: 'dir', owner: 'alumno', group: 'alumno', perms: '755', protected: false,
        children: ['bienvenida.txt', 'notas.txt', '.secreto_oculto', 'proyectos']
      },
      '/home/alumno/bienvenida.txt': {
        type: 'file', owner: 'alumno', group: 'alumno', perms: '644', protected: false,
        content: '¡Hola desde GNU/Linux!\nRegla de oro (Terminal Core S02): nunca edites ni borres evidencia original; crea siempre una copia de trabajo con cp.'
      },
      '/home/alumno/notas.txt': {
        type: 'file', owner: 'alumno', group: 'alumno', perms: '644', protected: false,
        content: 'Apuntes rápidos:\n- pwd: dónde estoy\n- ls -la: ver todo (incluso archivos que empiezan con punto)\n- chmod 755: dar permiso de ejecución al dueño'
      },
      '/home/alumno/.secreto_oculto': {
        type: 'file', owner: 'alumno', group: 'alumno', perms: '600', protected: false,
        content: '🎉 ¡Encontraste el archivo oculto! En Linux, cualquier nombre que inicia con un punto (.) se oculta de ls normal y se descubre con ls -a o ls -la.'
      },
      '/home/alumno/proyectos': {
        type: 'dir', owner: 'alumno', group: 'alumno', perms: '755', protected: false,
        children: ['script.sh']
      },
      '/home/alumno/proyectos/script.sh': {
        type: 'file', owner: 'alumno', group: 'alumno', perms: '644', protected: false,
        content: '#!/bin/bash\n# Primer script educativo (Puente Sesión 17)\necho "Sistema verificado correctamente por el participante."'
      },
      '/etc': {
        type: 'dir', owner: 'root', group: 'root', perms: '755', protected: true,
        children: ['os-release', 'passwd', 'apt']
      },
      '/etc/os-release': {
        type: 'file', owner: 'root', group: 'root', perms: '644', protected: true,
        content: 'PRETTY_NAME="LinuxFácil Lab 2026 (Familia Debian / Ubuntu & Kali Compatible)"\nID=debian\nVERSION_CODENAME=conocer-lts'
      },
      '/etc/passwd': {
        type: 'file', owner: 'root', group: 'root', perms: '644', protected: true,
        content: 'root:x:0:0:Superusuario Administrador:/root:/bin/bash\nalumno:x:1000:1000:Participante CONOCER:/home/alumno:/bin/bash\ntutor:x:1001:1001:Tutor Virtual EC0019:/home/tutor:/bin/bash'
      },
      '/etc/apt': {
        type: 'dir', owner: 'root', group: 'root', perms: '755', protected: true,
        children: ['sources.list']
      },
      '/etc/apt/sources.list': {
        type: 'file', owner: 'root', group: 'root', perms: '644', protected: true,
        content: 'deb https://deb.debian.org/debian bookworm main contrib non-free\n# Repositorio oficial verificado (Puente Sesión 08)'
      },
      '/bin': {
        type: 'dir', owner: 'root', group: 'root', perms: '755', protected: true,
        children: ['bash', 'ls', 'cat', 'mkdir', 'cp', 'mv', 'rm', 'chmod']
      },
      '/bin/bash': { type: 'file', owner: 'root', group: 'root', perms: '755', protected: true, content: '[Binario ELF: GNU Bourne-Again SHell]' },
      '/bin/ls': { type: 'file', owner: 'root', group: 'root', perms: '755', protected: true, content: '[Binario ELF: Listar directorios]' },
      '/bin/cat': { type: 'file', owner: 'root', group: 'root', perms: '755', protected: true, content: '[Binario ELF: Concatenar y mostrar archivos]' },
      '/bin/mkdir': { type: 'file', owner: 'root', group: 'root', perms: '755', protected: true, content: '[Binario ELF: Crear directorios]' },
      '/bin/cp': { type: 'file', owner: 'root', group: 'root', perms: '755', protected: true, content: '[Binario ELF: Copiar archivos]' },
      '/bin/mv': { type: 'file', owner: 'root', group: 'root', perms: '755', protected: true, content: '[Binario ELF: Mover/renombrar]' },
      '/bin/rm': { type: 'file', owner: 'root', group: 'root', perms: '755', protected: true, content: '[Binario ELF: Eliminar archivos]' },
      '/bin/chmod': { type: 'file', owner: 'root', group: 'root', perms: '755', protected: true, content: '[Binario ELF: Cambiar permisos rwx]' },
      '/var': {
        type: 'dir', owner: 'root', group: 'root', perms: '755', protected: true,
        children: ['log']
      },
      '/var/log': {
        type: 'dir', owner: 'root', group: 'root', perms: '750', protected: true,
        children: ['auth.log', 'syslog']
      },
      '/var/log/auth.log': {
        type: 'file', owner: 'root', group: 'adm', perms: '640', protected: true, requiresSudoRead: true,
        content: 'Dec 26 09:00:01 linuxlab sshd[412]: Sesión iniciada por alumno desde 127.0.0.1\nDec 26 09:15:22 linuxlab sudo: alumno : TTY=pts/0 ; PWD=/home/alumno ; COMMAND=/usr/bin/apt update'
      },
      '/var/log/syslog': {
        type: 'file', owner: 'root', group: 'adm', perms: '644', protected: true,
        content: 'Dec 26 09:00:00 linuxlab kernel: LinuxFácil Lab virtual kernel iniciado correctamente.\nDec 26 09:05:10 linuxlab systemd: Todos los servicios base están activos.'
      },
      '/tmp': {
        type: 'dir', owner: 'root', group: 'root', perms: '777', protected: false,
        children: ['borrador.tmp']
      },
      '/tmp/borrador.tmp': {
        type: 'file', owner: 'alumno', group: 'alumno', perms: '644', protected: false,
        content: 'Archivo temporal de prueba en /tmp. Se puede borrar sin riesgo usando rm /tmp/borrador.tmp'
      }
    };
  }

  function createInitialProcesses() {
    return [
      { pid: 1, user: 'root', cpu: '0.1', mem: '0.4', cmd: '/sbin/init (systemd)' },
      { pid: 412, user: 'root', cpu: '0.2', mem: '0.8', cmd: '/usr/sbin/sshd' },
      { pid: 1024, user: 'alumno', cpu: '0.4', mem: '1.1', cmd: '/bin/bash' },
      { pid: 4040, user: 'alumno', cpu: '89.5', mem: '14.2', cmd: './bucle_prueba_trabado.sh', rogue: true }
    ];
  }

  let fs = createInitialFS();
  let processes = createInitialProcesses();
  let installedPackages = ['bash', 'coreutils', 'nano', 'curl', 'openssh-client'];
  let aptUpdated = false;
  let cwd = '/home/alumno';
  let history = [];
  let historyIdx = -1;
  let executedFlags = {
    usedPwd: false,
    usedLsAll: false,
    readWelcome: false,
    usedSudo: false,
    usedPs: false
  };

  /* ---------- 2. 6 Retos Guiados Verificados Automáticamente (EC0050 Formativa) ---------- */
  const MISSIONS = [
    {
      id: 'm1_explore',
      title: 'Reto 1: Ubicarte y revelar lo oculto',
      desc: 'Ejecuta pwd para ver dónde estás y luego ls -la para descubrir el archivo oculto.',
      hintCmd: 'ls -la',
      check: function () { return executedFlags.usedPwd && executedFlags.usedLsAll; },
      reward: '¡Excelente! Ya sabes ubicarte con GPS (pwd) y encender la linterna (ls -la).'
    },
    {
      id: 'm2_create',
      title: 'Reto 2: Crear carpeta y archivo',
      desc: 'Crea la carpeta practica (mkdir practica) y un archivo mi_nota.txt dentro de ella.',
      hintCmd: 'mkdir practica',
      check: function () {
        return Boolean(fs['/home/alumno/practica'] && fs['/home/alumno/practica/mi_nota.txt']);
      },
      reward: '¡Muy bien! Aplicaste mkdir y touch ordenadamente (Responsabilidad EC0019).'
    },
    {
      id: 'm3_read_copy',
      title: 'Reto 3: Leer y crear copia segura',
      desc: 'Lee bienvenida.txt con cat y crea una copia llamada respaldo.txt usando cp.',
      hintCmd: 'cp bienvenida.txt respaldo.txt',
      check: function () {
        return executedFlags.readWelcome && Boolean(fs['/home/alumno/respaldo.txt']);
      },
      reward: '¡Regla de oro dominada! Nunca alteres originales; trabaja sobre copias con cp.'
    },
    {
      id: 'm4_chmod',
      title: 'Reto 4: Dar permiso de ejecución (chmod)',
      desc: 'Otorga permiso de ejecución al script: chmod 755 proyectos/script.sh (o chmod +x).',
      hintCmd: 'chmod 755 proyectos/script.sh',
      check: function () {
        const node = fs['/home/alumno/proyectos/script.sh'];
        if (!node) return false;
        const ownerDigit = parseInt(node.perms[0], 10);
        return (ownerDigit & 1) === 1;
      },
      reward: '¡Permiso x concedido! Ahora el archivo proyectos/script.sh puede ejecutarse.'
    },
    {
      id: 'm5_sudo_apt',
      title: 'Reto 5: Llave maestra sudo y apt',
      desc: 'Actualiza el catálogo de repositorios con privilegios temporales: sudo apt update.',
      hintCmd: 'sudo apt update',
      check: function () { return executedFlags.usedSudo && aptUpdated; },
      reward: '¡Uso ético de sudo! Actualizaste el índice oficial sin quedarte permanentemente en root.'
    },
    {
      id: 'm6_processes',
      title: 'Reto 6: Inspeccionar y detener proceso',
      desc: 'Ejecuta ps aux para encontrar el proceso trabado (PID 4040) y detenlo con kill 4040.',
      hintCmd: 'ps aux',
      check: function () {
        const stillAlive = processes.some(function (p) { return p.pid === 4040; });
        return executedFlags.usedPs && !stillAlive;
      },
      reward: '¡Control total de procesos! Liberaste el 89.5% de CPU deteniendo el PID 4040.'
    }
  ];

  /* ---------- 3. Chips de Comandos Sugeridos (100% con Hint individual) ---------- */
  const COMMAND_CHIPS = [
    { label: 'help', cmd: 'help', title: 'Comando: help', meaning: 'Lista todos los comandos disponibles en este simulador con una explicación sencilla.', action: 'Inserta help en la terminal para consultar la guía rápida.' },
    { label: 'pwd', cmd: 'pwd', title: 'Comando: pwd (Print Working Directory)', meaning: 'Te dice en qué carpeta exacta estás parado ahora (como un GPS).', action: 'Inserta pwd en la línea de comandos.' },
    { label: 'ls -la', cmd: 'ls -la', title: 'Comando: ls -la (List All + Long)', meaning: 'Lista todos los archivos, sus permisos rwx y revela archivos ocultos que inician con punto.', action: 'Inserta ls -la para inspeccionar tu carpeta actual.' },
    { label: 'cd', cmd: 'cd proyectos', title: 'Comando: cd (Change Directory)', meaning: 'Te mueve a otra carpeta. Usa cd .. para subir o cd ~ para volver a tu hogar.', action: 'Inserta cd proyectos en la terminal.' },
    { label: 'mkdir', cmd: 'mkdir practica', title: 'Comando: mkdir (Make Directory)', meaning: 'Crea una carpeta nueva vacía (como armar un archivero nuevo).', action: 'Inserta mkdir practica para crear la carpeta del Reto 2.' },
    { label: 'touch', cmd: 'touch practica/mi_nota.txt', title: 'Comando: touch', meaning: 'Crea un archivo vacío nuevo (una hoja en blanco) o actualiza su fecha.', action: 'Inserta touch practica/mi_nota.txt en la terminal.' },
    { label: 'cat', cmd: 'cat bienvenida.txt', title: 'Comando: cat (Concatenate)', meaning: 'Muestra en pantalla el contenido de texto de un archivo sin modificarlo.', action: 'Inserta cat bienvenida.txt para leer el archivo.' },
    { label: 'cp', cmd: 'cp bienvenida.txt respaldo.txt', title: 'Comando: cp (Copy)', meaning: 'Duplica un archivo creando una fotocopia segura para trabajar sin riesgo.', action: 'Inserta cp bienvenida.txt respaldo.txt en la terminal.' },
    { label: 'mv', cmd: 'mv respaldo.txt practica/respaldo.txt', title: 'Comando: mv (Move / Rename)', meaning: 'Mueve un archivo a otra carpeta o le cambia el nombre.', action: 'Inserta un ejemplo de mv en la terminal.' },
    { label: 'rm', cmd: 'rm /tmp/borrador.tmp', title: 'Comando: rm (Remove — Precaución)', meaning: 'Elimina archivos de forma definitiva sin enviarlos a la papelera.', action: 'Inserta una práctica segura sobre /tmp/borrador.tmp.' },
    { label: 'sudo', cmd: 'sudo apt update', title: 'Comando: sudo (SuperUser DO)', meaning: 'Ejecuta un solo comando con la llave maestra del administrador y deja registro.', action: 'Inserta sudo apt update para actualizar repositorios.' },
    { label: 'chmod', cmd: 'chmod 755 proyectos/script.sh', title: 'Comando: chmod (Change Mode)', meaning: 'Modifica permisos de lectura (r), escritura (w) y ejecución (x) en modo octal o simbólico.', action: 'Inserta chmod 755 proyectos/script.sh en la terminal.' },
    { label: 'ps aux', cmd: 'ps aux', title: 'Comando: ps aux (Processes)', meaning: 'Toma una fotografía de los procesos activos en memoria con su número PID y uso de CPU.', action: 'Inserta ps aux para detectar procesos activos.' },
    { label: 'kill', cmd: 'kill 4040', title: 'Comando: kill <PID>', meaning: 'Envía una señal de terminación a un proceso específico usando su número PID.', action: 'Inserta kill 4040 para detener el proceso trabado de práctica.' },
    { label: 'apt', cmd: 'sudo apt install htop', title: 'Comando: apt (Gestor de Paquetes)', meaning: 'Descarga e instala programas desde repositorios oficiales verificados de Debian/Ubuntu/Kali.', action: 'Inserta sudo apt install htop en la terminal.' },
    { label: 'clear', cmd: 'clear', title: 'Comando: clear', meaning: 'Limpia visualmente la consola sin borrar ninguno de tus archivos ni avances.', action: 'Inserta clear para despejar la pantalla.' }
  ];

  /* ---------- 4. Utilidades de Rutas y Permisos ---------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function resolvePath(rawPath) {
    if (!rawPath || rawPath === '~') return '/home/alumno';
    let path = rawPath.trim();
    if (path.startsWith('~/')) {
      path = '/home/alumno/' + path.slice(2);
    }
    const base = path.startsWith('/') ? [] : cwd.split('/').filter(Boolean);
    const parts = path.split('/');
    parts.forEach(function (part) {
      if (!part || part === '.') return;
      if (part === '..') {
        base.pop();
      } else {
        base.push(part);
      }
    });
    return '/' + base.join('/');
  }

  function parentPath(absPath) {
    if (absPath === '/') return '/';
    const idx = absPath.lastIndexOf('/');
    return idx <= 0 ? '/' : absPath.slice(0, idx);
  }

  function baseName(absPath) {
    if (absPath === '/') return '/';
    const idx = absPath.lastIndexOf('/');
    return absPath.slice(idx + 1);
  }

  function octalToSymbolic(octalStr, isDir) {
    const map = ['---', '--x', '-w-', '-wx', 'r--', 'r-x', 'rw-', 'rwx'];
    const digits = String(octalStr || '644').padStart(3, '0').slice(-3);
    return (isDir ? 'd' : '-') +
      (map[parseInt(digits[0], 10)] || '---') +
      (map[parseInt(digits[1], 10)] || '---') +
      (map[parseInt(digits[2], 10)] || '---');
  }

  function displayPromptPath() {
    if (cwd === '/home/alumno') return '~';
    if (cwd.startsWith('/home/alumno/')) return '~/' + cwd.slice('/home/alumno/'.length);
    return cwd;
  }

  function tokenize(input) {
    const tokens = [];
    const regex = /"([^"]*)"|'([^']*)'|(\S+)/g;
    let m;
    while ((m = regex.exec(input)) !== null) {
      tokens.push(m[1] !== undefined ? m[1] : (m[2] !== undefined ? m[2] : m[3]));
    }
    return tokens;
  }

  /* ---------- 5. Motor de Ejecución de Comandos ---------- */
  function executeCommand(rawInput) {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    history.push(trimmed);
    historyIdx = history.length;

    window.LinuxLab.State.mutate(function (s) {
      s.terminal.commandCount = (s.terminal.commandCount || 0) + 1;
    });

    appendPromptEcho(trimmed);

    // Soportar comandos encadenados simples con ; o &&
    if (trimmed.indexOf('&&') !== -1) {
      const parts = trimmed.split('&&');
      parts.forEach(function (part) {
        if (part.trim()) runSingleCommand(part.trim());
      });
      checkMissions();
      updatePromptDisplay();
      return;
    }

    runSingleCommand(trimmed);
    checkMissions();
    updatePromptDisplay();
  }

  function runSingleCommand(cmdLine) {
    const tokens = tokenize(cmdLine);
    if (tokens.length === 0) return;

    let isSudo = false;
    let cmd = tokens[0];
    let args = tokens.slice(1);

    if (cmd === 'sudo') {
      if (args.length === 0) {
        appendOutput('Uso: sudo <comando>  (ejemplo: sudo apt update)', 'error', 'En la vida diaria: pediste la llave maestra pero no dijiste qué puerta querías abrir.');
        return;
      }
      isSudo = true;
      executedFlags.usedSudo = true;
      cmd = args[0];
      args = args.slice(1);
    }

    switch (cmd) {
      case 'help': {
        const lines = [
          'Comandos disponibles en LinuxFácil Lab:',
          '  pwd                  -> Muestra tu carpeta actual (GPS)',
          '  ls [-l] [-a] [-la]   -> Lista archivos, permisos y ocultos',
          '  cd <ruta>            -> Cambia de carpeta (cd .. sube, cd ~ va al hogar)',
          '  mkdir [-p] <carpeta> -> Crea una carpeta nueva',
          '  touch <archivo>      -> Crea un archivo vacío',
          '  cat <archivo>        -> Lee el contenido de un archivo',
          '  cp <origen> <dest>   -> Copia un archivo de forma segura',
          '  mv <origen> <dest>   -> Mueve o renombra un archivo/carpeta',
          '  rm [-r] <objetivo>   -> Elimina archivo/carpeta (sin papelera)',
          '  chmod <modo> <arch>  -> Cambia permisos (ej. chmod 755 o chmod +x)',
          '  sudo <comando>       -> Ejecuta un comando como administrador',
          '  apt update|install   -> Gestiona paquetes oficiales',
          '  ps [aux] / kill <id> -> Lista y detiene procesos en memoria',
          '  whoami / id / uname  -> Muestra identidad y versión del kernel',
          '  clear                -> Limpia la pantalla'
        ];
        appendOutput(lines.join('\n'), 'info', 'Acabas de abrir el manual rápido integrado. También puedes tocar cualquier chip de abajo.');
        break;
      }

      case 'clear': {
        const out = document.getElementById('terminal-output');
        if (out) out.innerHTML = '';
        appendOutput('Pantalla despejada. Tus archivos virtuales siguen intactos en ' + cwd + '.', 'muted', 'Como limpiar un pizarrón de notas sin tirar tus carpetas.');
        break;
      }

      case 'pwd': {
        executedFlags.usedPwd = true;
        appendOutput(cwd, 'ok', 'Tu GPS de terminal indica que estás dentro de "' + cwd + '".');
        break;
      }

      case 'whoami': {
        appendOutput(isSudo ? 'root' : 'alumno', 'ok', isSudo ? 'Con sudo actuaste momentáneamente como el superusuario root.' : 'Estás operando con tu cuenta estándar segura "alumno".');
        break;
      }

      case 'id': {
        const txt = isSudo
          ? 'uid=0(root) gid=0(root) groups=0(root)'
          : 'uid=1000(alumno) gid=1000(alumno) groups=1000(alumno),27(sudo)';
        appendOutput(txt, 'ok', 'Muestra tu número de identificación (UID) y los grupos a los que perteneces.');
        break;
      }

      case 'uname': {
        const full = args.indexOf('-a') !== -1;
        appendOutput(
          full ? 'Linux linuxlab 6.8.0-conocer #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux' : 'Linux',
          'ok',
          'Acabas de preguntarle al "director de orquesta" (Kernel) qué versión de Linux está corriendo.'
        );
        break;
      }

      case 'echo': {
        appendOutput(args.join(' '), 'ok', 'echo repite en pantalla el texto que le entregues; es muy útil en scripts Bash.');
        break;
      }

      case 'ls': {
        let showAll = false;
        let longFmt = false;
        let targetArg = null;
        args.forEach(function (a) {
          if (a.startsWith('-')) {
            if (a.indexOf('a') !== -1) showAll = true;
            if (a.indexOf('l') !== -1) longFmt = true;
          } else {
            targetArg = a;
          }
        });

        if (showAll) executedFlags.usedLsAll = true;

        const targetPath = targetArg ? resolvePath(targetArg) : cwd;
        const node = fs[targetPath];
        if (!node) {
          appendOutput('ls: no se puede acceder a \'' + targetArg + '\': No existe el archivo o el directorio', 'error', 'Revisa la ortografía (Linux distingue MAYÚSCULAS y minúsculas) o usa ls sin argumentos.');
          return;
        }
        if (node.type === 'file') {
          const line = longFmt
            ? octalToSymbolic(node.perms, false) + ' 1 ' + node.owner + ' ' + node.group + ' ' + String((node.content || '').length).padStart(4, ' ') + ' ' + baseName(targetPath)
            : baseName(targetPath);
          appendOutput(line, 'ok', 'Inspeccionaste los detalles de un archivo específico.');
          return;
        }

        const items = (node.children || []).filter(function (name) {
          return showAll || !name.startsWith('.');
        });

        if (items.length === 0) {
          appendOutput('(carpeta vacía)', 'muted', 'Esta carpeta existe pero aún no contiene archivos visibles.');
          return;
        }

        if (longFmt) {
          const lines = items.map(function (name) {
            const childPath = targetPath === '/' ? '/' + name : targetPath + '/' + name;
            const child = fs[childPath];
            const sym = octalToSymbolic(child.perms, child.type === 'dir');
            const size = child.type === 'dir' ? 4096 : (child.content || '').length;
            const suffix = child.type === 'dir' ? '/' : '';
            return sym + '  1  ' + child.owner.padEnd(7, ' ') + child.group.padEnd(7, ' ') + String(size).padStart(5, ' ') + '  ' + name + suffix;
          });
          appendOutput(lines.join('\n'), 'ok', showAll ? 'Con -la encendiste la linterna completa: ves permisos rwx, dueños y hasta archivos ocultos con punto.' : 'Con -l ves el detalle de permisos rwx, propietario y tamaño de cada elemento.');
        } else {
          const line = items.map(function (name) {
            const childPath = targetPath === '/' ? '/' + name : targetPath + '/' + name;
            return fs[childPath] && fs[childPath].type === 'dir' ? name + '/' : name;
          }).join('   ');
          appendOutput(line, 'ok', showAll ? 'Listaste todos los archivos, incluidos los ocultos que inician con punto.' : 'Listaste el contenido visible. Tip: prueba ls -la para ver permisos y archivos ocultos.');
        }
        break;
      }

      case 'cd': {
        const dest = args[0] ? resolvePath(args[0]) : '/home/alumno';
        const node = fs[dest];
        if (!node) {
          appendOutput('bash: cd: ' + args[0] + ': No existe el archivo o el directorio', 'error', 'Esa habitación no existe todavía. Usa ls para ver qué carpetas hay aquí o mkdir para crear una.');
          return;
        }
        if (node.type !== 'dir') {
          appendOutput('bash: cd: ' + args[0] + ': No es un directorio', 'error', 'No puedes "entrar" a un archivo de texto; para leerlo usa cat ' + args[0] + '.');
          return;
        }
        cwd = dest;
        appendOutput('Directorio actual cambiado a: ' + cwd, 'ok', 'Caminaste hasta "' + cwd + '". Observa cómo se actualizó tu prompt arriba.');
        break;
      }

      case 'mkdir': {
        const filtered = args.filter(function (a) { return a !== '-p'; });
        if (filtered.length === 0) {
          appendOutput('mkdir: falta un operando. Ejemplo: mkdir practica', 'error', 'Debes escribir el nombre de la carpeta nueva después de mkdir.');
          return;
        }
        const target = resolvePath(filtered[0]);
        if (fs[target]) {
          appendOutput('mkdir: no se puede crear el directorio «' + filtered[0] + '»: El archivo ya existe', 'error', 'Ya existe una carpeta o archivo con ese nombre.');
          return;
        }
        const pPath = parentPath(target);
        const parent = fs[pPath];
        if (!parent || parent.type !== 'dir') {
          appendOutput('mkdir: no se puede crear «' + filtered[0] + '»: No existe el directorio padre', 'error', 'La carpeta contenedora no existe todavía.');
          return;
        }
        if (parent.protected && !isSudo) {
          appendOutput('mkdir: permiso denegado en ' + pPath + '. Usa sudo o trabaja dentro de tu carpeta ~.', 'error', 'Linux protegió el sistema porque estás fuera de tu departamento /home/alumno.');
          return;
        }
        const name = baseName(target);
        fs[target] = { type: 'dir', owner: isSudo ? 'root' : 'alumno', group: isSudo ? 'root' : 'alumno', perms: '755', protected: false, children: [] };
        parent.children.push(name);
        appendOutput('Carpeta creada: ' + target, 'ok', 'Armaste una carpeta nueva llamada "' + name + '". Puedes entrar con cd ' + filtered[0] + ' o listar con ls.');
        break;
      }

      case 'touch': {
        if (args.length === 0) {
          appendOutput('touch: falta el nombre del archivo. Ejemplo: touch nota.txt', 'error', 'Indica qué archivo quieres crear después de touch.');
          return;
        }
        const target = resolvePath(args[0]);
        if (fs[target]) {
          appendOutput('Marca de tiempo actualizada para: ' + target, 'ok', 'El archivo ya existía, así que touch solo actualizó su fecha de modificación.');
          return;
        }
        const pPath = parentPath(target);
        const parent = fs[pPath];
        if (!parent || parent.type !== 'dir') {
          appendOutput('touch: no se puede crear «' + args[0] + '»: No existe la carpeta contenedora', 'error', 'Primero crea la carpeta con mkdir ' + pPath.split('/').pop() + '.');
          return;
        }
        if (parent.protected && !isSudo) {
          appendOutput('touch: permiso denegado en ' + pPath + '.', 'error', 'Necesitas sudo para escribir en carpetas del sistema, o crea el archivo en tu carpeta ~.');
          return;
        }
        const name = baseName(target);
        fs[target] = { type: 'file', owner: isSudo ? 'root' : 'alumno', group: isSudo ? 'root' : 'alumno', perms: '644', protected: false, content: '' };
        parent.children.push(name);
        appendOutput('Archivo vacío creado: ' + target, 'ok', 'Colocaste una hoja en blanco llamada "' + name + '" dentro de ' + pPath + '.');
        break;
      }

      case 'cat': {
        if (args.length === 0) {
          appendOutput('cat: indica el archivo a leer. Ejemplo: cat bienvenida.txt', 'error', 'Escribe cat seguido del nombre de un archivo de texto.');
          return;
        }
        const target = resolvePath(args[0]);
        const node = fs[target];
        if (!node) {
          appendOutput('cat: ' + args[0] + ': No existe el archivo o el directorio', 'error', 'Verifica el nombre con ls antes de leerlo.');
          return;
        }
        if (node.type === 'dir') {
          appendOutput('cat: ' + args[0] + ': Es un directorio', 'error', 'cat lee archivos; para ver el contenido de una carpeta usa ls ' + args[0] + '.');
          return;
        }
        if (node.requiresSudoRead && !isSudo) {
          appendOutput('cat: ' + args[0] + ': Permiso denegado (archivo de auditoría protegido). Prueba: sudo cat ' + args[0], 'error', 'Este registro de vigilancia requiere la llave maestra (sudo) para poder leerse.');
          return;
        }
        if (target === '/home/alumno/bienvenida.txt') executedFlags.readWelcome = true;
        appendOutput(node.content || '(archivo vacío)', 'ok', 'Leíste "' + baseName(target) + '" de forma segura sin modificarlo.');
        break;
      }

      case 'cp': {
        const cleanArgs = args.filter(function (a) { return !a.startsWith('-'); });
        if (cleanArgs.length < 2) {
          appendOutput('cp: faltan argumentos. Uso: cp <origen> <destino>', 'error', 'Indica qué archivo quieres fotocopiar y con qué nombre o en qué carpeta.');
          return;
        }
        const src = resolvePath(cleanArgs[0]);
        let dst = resolvePath(cleanArgs[1]);
        const srcNode = fs[src];
        if (!srcNode) {
          appendOutput('cp: no se puede efectuar stat sobre \'' + cleanArgs[0] + '\': No existe', 'error', 'El archivo original no se encontró; revísalo con ls.');
          return;
        }
        if (srcNode.type === 'dir') {
          appendOutput('cp: en este ejercicio básico copia archivos individuales (ej. cp bienvenida.txt respaldo.txt).', 'error', 'Selecciona un archivo de texto para duplicar.');
          return;
        }
        if (fs[dst] && fs[dst].type === 'dir') {
          dst = dst === '/' ? '/' + baseName(src) : dst + '/' + baseName(src);
        }
        const pPath = parentPath(dst);
        const parent = fs[pPath];
        if (!parent || parent.type !== 'dir') {
          appendOutput('cp: la carpeta destino no existe.', 'error', 'Crea primero la carpeta destino con mkdir.');
          return;
        }
        if (parent.protected && !isSudo) {
          appendOutput('cp: permiso denegado en ' + pPath + '.', 'error', 'Copia dentro de tu carpeta personal ~ o usa sudo.');
          return;
        }
        const name = baseName(dst);
        if (parent.children.indexOf(name) === -1) parent.children.push(name);
        fs[dst] = Object.assign({}, srcNode, { protected: false, owner: isSudo ? 'root' : 'alumno' });
        appendOutput('Copiado: ' + src + ' -> ' + dst, 'ok', '¡Excelente práctica! Sacaste una fotocopia intacta en "' + dst + '" sin tocar el original.');
        break;
      }

      case 'mv': {
        if (args.length < 2) {
          appendOutput('mv: uso: mv <origen> <destino>', 'error', 'Debes indicar qué archivo mover/renombrar y su nuevo nombre o carpeta.');
          return;
        }
        const src = resolvePath(args[0]);
        let dst = resolvePath(args[1]);
        const srcNode = fs[src];
        if (!srcNode) {
          appendOutput('mv: no existe \'' + args[0] + '\'', 'error', 'No se encontró el archivo o carpeta a mover.');
          return;
        }
        if (srcNode.protected && !isSudo) {
          appendOutput('mv: permiso denegado sobre archivo del sistema.', 'error', 'Linux evita mover archivos críticos del sistema sin permisos.');
          return;
        }
        if (fs[dst] && fs[dst].type === 'dir') {
          dst = dst === '/' ? '/' + baseName(src) : dst + '/' + baseName(src);
        }
        const dstParentPath = parentPath(dst);
        const dstParent = fs[dstParentPath];
        if (!dstParent || dstParent.type !== 'dir') {
          appendOutput('mv: el directorio destino no existe.', 'error', 'Verifica el nombre de la carpeta destino.');
          return;
        }
        const oldParent = fs[parentPath(src)];
        if (oldParent) {
          oldParent.children = oldParent.children.filter(function (c) { return c !== baseName(src); });
        }
        const newName = baseName(dst);
        if (dstParent.children.indexOf(newName) === -1) dstParent.children.push(newName);
        fs[dst] = srcNode;
        delete fs[src];
        appendOutput('Movido/renombrado: ' + src + ' -> ' + dst, 'ok', 'Cambiaste de cajón o de etiqueta tu archivo usando mv.');
        break;
      }

      case 'rm': {
        const recursive = args.some(function (a) { return a.startsWith('-') && a.indexOf('r') !== -1; });
        const targets = args.filter(function (a) { return !a.startsWith('-'); });
        if (targets.length === 0) {
          appendOutput('rm: falta el nombre del archivo a eliminar.', 'error', 'Indica qué archivo deseas borrar (ejemplo seguro: rm /tmp/borrador.tmp).');
          return;
        }
        const target = resolvePath(targets[0]);
        if (target === '/' || target === '/home' || target === '/etc' || target === '/bin') {
          appendOutput('🛡️ BLOQUEO EDUCATIVO: nunca ejecutes rm sobre ' + target + '. Destruirías el sistema operativo.', 'error', 'Responsabilidad EC0019: en un Linux real, borrar la raíz deja inservible el equipo.');
          return;
        }
        const node = fs[target];
        if (!node) {
          appendOutput('rm: no se puede borrar \'' + targets[0] + '\': No existe', 'error', 'Ese archivo no existe o ya fue borrado.');
          return;
        }
        if (node.protected && !isSudo) {
          appendOutput('rm: permiso denegado para borrar ' + target + '.', 'error', 'Tu cuenta estándar impide borrar archivos vitales del sistema.');
          return;
        }
        if (node.type === 'dir' && !recursive) {
          appendOutput('rm: no se puede borrar \'' + targets[0] + '\': Es un directorio (usa rm -r con precaución)', 'error', 'Por seguridad, rm pide la bandera -r para borrar carpetas.');
          return;
        }
        // Eliminar el nodo y sus descendientes si es carpeta
        Object.keys(fs).forEach(function (k) {
          if (k === target || k.startsWith(target + '/')) {
            delete fs[k];
          }
        });
        const parent = fs[parentPath(target)];
        if (parent) {
          parent.children = parent.children.filter(function (c) { return c !== baseName(target); });
        }
        appendOutput('Eliminado definitivamente: ' + target, 'warn', '⚠️ Recuerda: en la terminal rm no usa papelera de reciclaje. Siempre puedes pulsar "Restaurar FS" arriba.');
        break;
      }

      case 'chmod': {
        if (args.length < 2) {
          appendOutput('chmod: uso: chmod <755|+x|644> <archivo>', 'error', 'Indica primero el permiso (ej. 755 o +x) y después el archivo.');
          return;
        }
        const mode = args[0];
        const target = resolvePath(args[1]);
        const node = fs[target];
        if (!node) {
          appendOutput('chmod: no se puede acceder a \'' + args[1] + '\': No existe', 'error', 'Comprueba la ruta con ls (ejemplo: proyectos/script.sh).');
          return;
        }
        if (node.protected && !isSudo) {
          appendOutput('chmod: operación no permitida en archivo del sistema sin sudo.', 'error', 'Solo el dueño o sudo pueden cambiar las llaves de este archivo.');
          return;
        }
        if (/^[0-7]{3}$/.test(mode)) {
          node.perms = mode;
        } else if (mode === '+x' || mode === 'u+x') {
          const d0 = parseInt(node.perms[0], 10) | 1;
          const d1 = mode === '+x' ? (parseInt(node.perms[1], 10) | 1) : parseInt(node.perms[1], 10);
          const d2 = mode === '+x' ? (parseInt(node.perms[2], 10) | 1) : parseInt(node.perms[2], 10);
          node.perms = '' + d0 + d1 + d2;
        } else if (mode === '-x') {
          const d0 = parseInt(node.perms[0], 10) & 6;
          const d1 = parseInt(node.perms[1], 10) & 6;
          const d2 = parseInt(node.perms[2], 10) & 6;
          node.perms = '' + d0 + d1 + d2;
        } else if (mode === '+w') {
          const d0 = parseInt(node.perms[0], 10) | 2;
          node.perms = '' + d0 + node.perms[1] + node.perms[2];
        } else {
          appendOutput('chmod: modo no reconocido "' + mode + '". Usa octal (ej. 755, 644, 600) o simbólico (+x, -x, u+x).', 'error', 'Puedes apoyarte en la Calculadora Octal de abajo para obtener el código exacto.');
          return;
        }
        appendOutput(
          'Permisos actualizados para ' + target + ': ' + node.perms + ' (' + octalToSymbolic(node.perms, node.type === 'dir') + ')',
          'ok',
          'Cambiaste las llaves de esta habitación. Verifica el cambio ejecutando: ls -l ' + args[1]
        );
        break;
      }

      case 'apt': {
        const sub = args[0];
        if (!sub) {
          appendOutput('apt: uso: sudo apt update | sudo apt install <paquete> | apt list', 'error', 'Indica la acción de la tienda oficial: update, install o list.');
          return;
        }
        if (sub === 'list') {
          appendOutput('Paquetes instalados:\n  ' + installedPackages.join('\n  '), 'ok', 'Consultaste qué herramientas oficiales ya tienes instaladas.');
          return;
        }
        if (!isSudo) {
          appendOutput('E: No se pudo abrir el archivo de bloqueo /var/lib/dpkg/lock - Permiso denegado.\n¿Olvidaste usar sudo? Prueba: sudo apt ' + args.join(' '), 'error', 'Para modificar software global del edificio necesitas la llave maestra: antepón sudo.');
          return;
        }
        if (sub === 'update') {
          aptUpdated = true;
          appendOutput('Obj:1 https://deb.debian.org/debian bookworm InRelease\nLeyendo lista de paquetes... ¡Hecho!\nTodos los índices de repositorios oficiales están actualizados.', 'ok', 'Actualizaste el catálogo de la tienda oficial verificada (Ubuntu/Debian/Kali).');
        } else if (sub === 'install') {
          const pkg = args[1];
          if (!pkg) {
            appendOutput('apt install: indica el nombre del paquete (ej. sudo apt install htop)', 'error', 'Escribe el nombre de la herramienta que deseas instalar.');
            return;
          }
          if (installedPackages.indexOf(pkg) === -1) installedPackages.push(pkg);
          appendOutput('Leyendo lista de paquetes... Hecho\nDescargando e instalando ' + pkg + ' desde repositorio oficial verificado...\nConfigurando ' + pkg + ' ... ¡Listo!', 'ok', 'Instalaste "' + pkg + '" de forma segura sin buscar instaladores riesgosos en internet.');
        } else {
          appendOutput('apt: subcomando "' + sub + '" no simulado. Prueba: sudo apt update, sudo apt install htop o apt list.', 'error', 'Usa update, install o list.');
        }
        break;
      }

      case 'ps': {
        executedFlags.usedPs = true;
        const header = 'USER       PID  %CPU  %MEM  COMMAND';
        const rows = processes.map(function (p) {
          const mark = p.rogue ? '  <-- [CONSUMO ALTO]' : '';
          return p.user.padEnd(10, ' ') + String(p.pid).padEnd(5, ' ') + p.cpu.padStart(5, ' ') + ' ' + p.mem.padStart(5, ' ') + '  ' + p.cmd + mark;
        });
        appendOutput(header + '\n' + rows.join('\n'), 'ok', 'Fotografiaste los programas vivos en memoria. Si ves un PID trabado (como 4040), puedes detenerlo con kill <PID>.');
        break;
      }

      case 'kill': {
        const pid = parseInt(args[0], 10);
        if (!pid) {
          appendOutput('kill: uso: kill <PID>  (ejemplo: kill 4040)', 'error', 'Primero consulta el número PID con ps aux y luego pásaselo a kill.');
          return;
        }
        if (pid === 1 || pid === 1024) {
          appendOutput('🛡️ Protección activa: no conviene detener el proceso vital PID ' + pid + '.', 'error', 'El PID 1 es systemd (el arranque del sistema) y 1024 es tu propia terminal.');
          return;
        }
        const idx = processes.findIndex(function (p) { return p.pid === pid; });
        if (idx === -1) {
          appendOutput('bash: kill: (' + pid + ') - No existe tal proceso', 'error', 'Ese PID ya fue detenido o no existe. Verifícalo con ps aux.');
          return;
        }
        const stopped = processes.splice(idx, 1)[0];
        appendOutput('Proceso detenido correctamente: PID ' + stopped.pid + ' (' + stopped.cmd + ')', 'ok', 'Apagaste la hornilla trabada en la cocina y liberaste recursos de CPU.');
        break;
      }

      default: {
        appendOutput('bash: ' + cmd + ': orden no encontrada. Escribe "help" para ver los comandos disponibles.', 'error', 'No pasa nada: equivocarse es parte de aprender (Perseverancia EC0019). Revisa la ortografía o pulsa un chip sugerido.');
      }
    }
  }

  function appendPromptEcho(cmdText) {
    const out = document.getElementById('terminal-output');
    if (!out) return;
    const div = document.createElement('div');
    div.className = 'mt-2.5 font-mono-code text-xs sm:text-sm break-all';
    div.innerHTML = '<span class="text-emerald-400">alumno@linuxlab</span>:<span class="text-amber-300">' + escapeHtml(displayPromptPath()) + '</span><span class="text-purple-300">$</span> <span class="text-white font-semibold">' + escapeHtml(cmdText) + '</span>';
    out.appendChild(div);
    out.scrollTop = out.scrollHeight;
  }

  function appendOutput(text, tone, dailyFeedback) {
    const out = document.getElementById('terminal-output');
    if (!out) return;

    const toneClass = {
      ok: 'text-slate-200',
      info: 'text-sky-300',
      warn: 'text-amber-300',
      error: 'text-rose-300',
      muted: 'text-slate-400'
    }[tone] || 'text-slate-200';

    const block = document.createElement('div');
    block.className = 'mt-1 pl-2 border-l-2 ' + (tone === 'error' ? 'border-rose-500/60' : (tone === 'warn' ? 'border-amber-400/60' : 'border-emerald-500/40'));

    const pre = document.createElement('pre');
    pre.className = 'font-mono-code text-xs sm:text-sm whitespace-pre-wrap break-words ' + toneClass;
    pre.textContent = text;
    block.appendChild(pre);

    if (dailyFeedback) {
      const tip = document.createElement('div');
      tip.className = 'text-[11px] sm:text-xs text-slate-400 mt-1 font-sans';
      tip.innerHTML = '<span class="text-amber-300 font-semibold">💡 En lenguaje cotidiano:</span> ' + escapeHtml(dailyFeedback);
      block.appendChild(tip);
    }

    out.appendChild(block);
    out.scrollTop = out.scrollHeight;
  }

  function checkMissions() {
    const newlyCompleted = [];
    window.LinuxLab.State.mutate(function (s) {
      const list = s.terminal.completedMissions || [];
      MISSIONS.forEach(function (m) {
        if (m.check() && list.indexOf(m.id) === -1) {
          list.push(m.id);
          newlyCompleted.push(m);
        }
      });
      s.terminal.completedMissions = list;
      // Sincronizar automáticamente con la Evaluación Formativa (Estado 3)
      const passedCount = list.length;
      s.evaluations.formative.passedMissions = list.slice();
      s.evaluations.formative.score = Math.round((passedCount / MISSIONS.length) * 100);
      if (passedCount >= 4) {
        s.evaluations.formative.completed = true;
        s.evaluations.formative.date = new Date().toLocaleString('es-MX', { dateStyle: 'short', timeStyle: 'short' });
      }
    });

    newlyCompleted.forEach(function (m) {
      appendOutput('🏆 ¡RETO COMPLETADO! ' + m.title + ' — ' + m.reward, 'info');
      if (window.LinuxLab.App) {
        window.LinuxLab.App.showToast('🏆 ' + m.title + ' completado.', 'emerald');
      }
    });

    renderMissionsList();
  }

  function updatePromptDisplay() {
    const el = document.getElementById('prompt-path');
    if (el) {
      el.textContent = displayPromptPath();
      el.setAttribute('data-hint-meaning', 'Directorio actual de trabajo: ' + cwd + '. (~ abrevia /home/alumno).');
    }
  }

  /* ---------- 6. Renderizado de la Vista Completa del Simulador ---------- */
  function renderView() {
    const root = document.getElementById('view-terminal');
    if (!root) return;

    root.innerHTML = ''
      + '<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">'

      // COLUMNA IZQUIERDA (8 cols): Consola Terminal + Chips + Calculadora Octal
      + '  <div class="lg:col-span-8 space-y-5">'

      // Ventana de Terminal
      + '    <div class="surface-card rounded-2xl overflow-hidden border border-slate-700">'
      // Barra de título de ventana terminal
      + '      <div class="bg-slate-950 px-4 py-2.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">'
      + '        <div class="flex items-center gap-2">'
      + '          <span class="w-3 h-3 rounded-full bg-rose-500/80" aria-hidden="true"></span>'
      + '          <span class="w-3 h-3 rounded-full bg-amber-400/80" aria-hidden="true"></span>'
      + '          <span class="w-3 h-3 rounded-full bg-emerald-400/80" aria-hidden="true"></span>'
      + '          <span class="ml-2 font-mono-code text-xs sm:text-sm font-bold text-slate-200">bash — Simulador Seguro LinuxFácil Lab</span>'
      + '        </div>'
      + '        <div class="flex items-center gap-1.5">'
      + '          <button id="btn-term-clear" type="button"'
      + '            class="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs text-slate-300 font-semibold"'
      + '            data-hint-title="Limpiar Pantalla (clear)"'
      + '            data-hint-meaning="Borra el texto visual de la consola para trabajar con orden sin perder tus archivos virtuales."'
      + '            data-hint-action="Ejecuta el comando clear en el simulador.">'
      + '            🧹 Limpiar'
      + '          </button>'
      + '          <button id="btn-term-reset-fs" type="button"'
      + '            class="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-amber-500/40 text-xs text-amber-300 font-semibold"'
      + '            data-hint-title="Restaurar Sistema de Archivos Virtual"'
      + '            data-hint-meaning="Reinicia carpetas, archivos y procesos de esta consola a su estado limpio original (sin borrar tus retos ya ganados)."'
      + '            data-hint-action="Úsalo si deseas repetir prácticas o si borraste un archivo con rm.">'
      + '            ♻️ Restaurar FS'
      + '          </button>'
      + '        </div>'
      + '      </div>'

      // Área de salida
      + '      <div id="terminal-output" class="bg-[#050a14] p-4 h-80 sm:h-96 overflow-y-auto font-mono-code text-xs sm:text-sm space-y-1">'
      + '        <div class="text-emerald-400 font-bold">Terminal Core &gt;_ · Simulador Seguro GNU/Linux (En Memoria · Cero Riesgo)</div>'
      + '        <div class="text-slate-400 text-xs">Escribe <span class="text-sky-300">help</span> para ver los comandos o toca cualquier chip de abajo. Usa ↑/↓ para historial y Tab para autocompletar.</div>'
      + '      </div>'

      // Línea interactiva de entrada con Prompt con HINTS en cada segmento
      + '      <form id="terminal-form" class="bg-slate-950 border-t border-slate-800 p-3 flex flex-wrap sm:flex-nowrap items-center gap-2">'
      + '        <div class="flex items-center font-mono-code text-xs sm:text-sm shrink-0 select-none">'
      + '          <span id="prompt-user" tabindex="0" class="text-emerald-400 font-bold cursor-help"'
      + '            data-hint-title="Prompt: Usuario (alumno)"'
      + '            data-hint-meaning="Identifica tu usuario actual en Linux (equivalente a ejecutar whoami)."'
      + '            data-hint-action="Confirma que trabajas con una cuenta estándar protegida.">alumno</span>'
      + '          <span id="prompt-host" tabindex="0" class="text-sky-400 cursor-help"'
      + '            data-hint-title="Prompt: Equipo (@linuxlab)"'
      + '            data-hint-meaning="Indica el nombre del equipo o servidor donde está abierta esta sesión de terminal."'
      + '            data-hint-action="Ayuda a no confundir equipos locales con servidores remotos SSH.">@linuxlab</span>'
      + '          <span class="text-slate-500">:</span>'
      + '          <span id="prompt-path" tabindex="0" class="text-amber-300 font-bold cursor-help"'
      + '            data-hint-title="Prompt: Carpeta Actual"'
      + '            data-hint-meaning="Muestra en qué directorio estás parado ahora (~ equivale a /home/alumno)."'
      + '            data-hint-action="Cambia automáticamente al navegar con cd.">~</span>'
      + '          <span id="prompt-priv" tabindex="0" class="text-purple-300 font-bold ml-0.5 cursor-help"'
      + '            data-hint-title="Prompt: Nivel de Privilegio ($)"'
      + '            data-hint-meaning="$ indica usuario normal; # indicaría superusuario root con poder total."'
      + '            data-hint-action="Usa sudo antes de un comando cuando necesites permisos administrativos.">$</span>'
      + '        </div>'
      + '        <input id="terminal-input" type="text" autocomplete="off" spellcheck="false" placeholder="Escribe un comando (ej. ls -la, pwd, mkdir practica)..."'
      + '          class="flex-1 min-w-[160px] bg-slate-900 border border-slate-700 focus:border-emerald-400 rounded-xl px-3 py-2 font-mono-code text-xs sm:text-sm text-white"'
      + '          data-hint-title="Línea de Comandos (Shell)"'
      + '          data-hint-meaning="Espacio donde escribes órdenes de Linux y sus opciones (banderas como -la)."'
      + '          data-hint-action="Escribe un comando y presiona Enter o el botón Ejecutar ▶. Usa Tab para autocompletar.">'
      + '        <button id="btn-term-run" type="submit"'
      + '          class="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm shrink-0 transition"'
      + '          data-hint-title="Ejecutar Comando (Enter)"'
      + '          data-hint-meaning="Envía la instrucción escrita al intérprete Shell virtual y muestra su resultado."'
      + '          data-hint-action="Ideal en pantallas táctiles: ejecuta el comando actual y traduce su efecto al lenguaje cotidiano.">'
      + '          Ejecutar ▶'
      + '        </button>'
      + '      </form>'
      + '    </div>'

      // Chips de Comandos Sugeridos (100% con Hints)
      + '    <div class="surface-card rounded-2xl p-4 space-y-2.5">'
      + '      <div class="flex items-center justify-between">'
      + '        <h3 class="text-xs sm:text-sm font-bold text-slate-200 flex items-center gap-1.5">'
      + '          <span aria-hidden="true">⌨️</span> Comandos Sugeridos (Pasa el cursor o usa Modo Hints para aprender qué hace cada uno)'
      + '        </h3>'
      + '      </div>'
      + '      <div class="flex flex-wrap gap-2">'
      + COMMAND_CHIPS.map(function (ch) {
          return ''
            + '<button type="button" data-chip-cmd="' + escapeHtml(ch.cmd) + '"'
            + '  class="cmd-chip px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-emerald-400/60 font-mono-code text-xs text-emerald-300 transition"'
            + '  data-hint-title="' + escapeHtml(ch.title) + '"'
            + '  data-hint-meaning="' + escapeHtml(ch.meaning) + '"'
            + '  data-hint-action="' + escapeHtml(ch.action) + '">'
            + escapeHtml(ch.label)
            + '</button>';
        }).join('')
      + '      </div>'
      + '    </div>'

      // Calculadora Visual Octal rwx (Integrada y mejorada del anteproyecto Sesión 06)
      + '    <div id="chmod-calc-panel" class="surface-card rounded-2xl p-5 space-y-4">'
      + '      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">'
      + '        <div>'
      + '          <h3 class="text-sm sm:text-base font-bold text-white flex items-center gap-2">'
      + '            <span aria-hidden="true">🔐</span> Calculadora Visual de Permisos <code class="font-mono-code text-amber-300">chmod</code> (Integrada de S06)'
      + '          </h3>'
      + '          <p class="text-xs text-slate-400">Marca las llaves de cada actor (Leer=4, Escribir=2, Ejecutar=1) y pruébalo directo en la terminal.</p>'
      + '        </div>'
      + '        <button id="btn-apply-chmod" type="button"'
      + '          class="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition"'
      + '          data-hint-title="Probar Permiso en Terminal"'
      + '          data-hint-meaning="Construye el comando chmod con el número octal calculado y lo aplica sobre proyectos/script.sh."'
      + '          data-hint-action="Envía y ejecuta el comando chmod en la consola virtual de arriba.">'
      + '          Enviar a Terminal ▶'
      + '        </button>'
      + '      </div>'

      + '      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">'
      + renderChmodCol('owner', '👤 Dueño (u)', true, true, true)
      + renderChmodCol('group', '👥 Grupo (g)', true, false, true)
      + renderChmodCol('others', '🌍 Otros (o)', true, false, true)
      + '      </div>'

      + '      <div class="rounded-xl bg-slate-950 border border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 font-mono-code">'
      + '        <div class="text-xs sm:text-sm text-slate-300">Comando listo: <span class="text-emerald-400 font-bold">chmod <span id="calc-octal-out">755</span> proyectos/script.sh</span></div>'
      + '        <div class="text-xs sm:text-sm text-sky-300">Simbólico: <span id="calc-sym-out" class="font-bold">-rwxr-xr-x</span></div>'
      + '      </div>'
      + '    </div>'

      + '  </div>'

      // COLUMNA DERECHA (4 cols): Panel de 6 Retos Guiados (Evaluación Formativa)
      + '  <aside class="lg:col-span-4 space-y-4">'
      + '    <div class="surface-card rounded-2xl p-5 space-y-4">'
      + '      <div class="flex items-center justify-between border-b border-slate-800 pb-3">'
      + '        <div>'
      + '          <h3 class="text-base font-bold text-white flex items-center gap-2">'
      + '            <span aria-hidden="true">🎯</span> 6 Retos Guiados (Práctica)'
      + '          </h3>'
      + '          <p class="text-xs text-slate-400">Se validan automáticamente y alimentan tu Evaluación Formativa (EC0050).</p>'
      + '        </div>'
      + '        <span id="missions-counter" class="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/40 font-mono-code text-xs font-bold text-emerald-300"'
      + '          data-hint-title="Progreso de Retos Prácticos"'
      + '          data-hint-meaning="Cuenta cuántos de los 6 retos prácticos has superado en la consola virtual."'
      + '          data-hint-action="Completa al menos 4 para acreditar la Evaluación Formativa en terminal.">0/6</span>'
      + '      </div>'
      + '      <div id="missions-list" class="space-y-3"></div>'
      + '    </div>'
      + '  </aside>'

      + '</div>';

    renderMissionsList();
    bindTerminalEvents();
    updateChmodCalc();
    updatePromptDisplay();
    if (window.LinuxLab.Hints) window.LinuxLab.Hints.audit();
  }

  function renderChmodCol(roleKey, label, rDef, wDef, xDef) {
    return ''
      + '<div class="rounded-xl bg-slate-900/90 border border-slate-800 p-3 space-y-2">'
      + '  <div class="text-xs font-bold text-slate-200">' + label + '</div>'
      + renderChmodBox(roleKey, 4, 'r (4) Leer', rDef, 'Permite ver el contenido del archivo o listar una carpeta.')
      + renderChmodBox(roleKey, 2, 'w (2) Escribir', wDef, 'Permite modificar o guardar cambios en el archivo.')
      + renderChmodBox(roleKey, 1, 'x (1) Ejecutar', xDef, 'Permite correr un archivo como programa o script.')
      + '</div>';
  }

  function renderChmodBox(roleKey, val, text, checked, meaning) {
    return ''
      + '<label class="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">'
      + '  <input type="checkbox" class="chmod-box accent-amber-400 w-4 h-4" data-role="' + roleKey + '" value="' + val + '" ' + (checked ? 'checked' : '')
      + '    data-hint-title="Permiso ' + text + ' (' + roleKey + ')"'
      + '    data-hint-meaning="' + meaning + '"'
      + '    data-hint-action="Suma o resta ' + val + ' al dígito octal correspondiente.">'
      + '  <span class="font-mono-code">' + text + '</span>'
      + '</label>';
  }

  function renderMissionsList() {
    const container = document.getElementById('missions-list');
    const counter = document.getElementById('missions-counter');
    if (!container) return;

    const doneIds = window.LinuxLab.State.get().terminal.completedMissions || [];
    if (counter) counter.textContent = doneIds.length + '/' + MISSIONS.length;

    container.innerHTML = MISSIONS.map(function (m) {
      const done = doneIds.indexOf(m.id) !== -1;
      return ''
        + '<div class="mission-item rounded-xl p-3.5 border transition ' + (done ? 'bg-emerald-500/10 border-emerald-500/50' : 'bg-slate-900/80 border-slate-800') + '">'
        + '  <div class="flex items-start justify-between gap-2">'
        + '    <div class="text-xs font-bold ' + (done ? 'text-emerald-300' : 'text-white') + '">' + (done ? '✅ ' : '🎯 ') + escapeHtml(m.title) + '</div>'
        + '  </div>'
        + '  <p class="text-xs text-slate-300 mt-1 leading-snug">' + escapeHtml(m.desc) + '</p>'
        + '  <div class="mt-2.5 flex items-center justify-between gap-2">'
        + '    <code class="text-[11px] font-mono-code text-sky-300 bg-slate-950 px-2 py-0.5 rounded">' + escapeHtml(m.hintCmd) + '</code>'
        + '    <button type="button" data-mission-cmd="' + escapeHtml(m.hintCmd) + '"'
        + '      class="btn-mission-hint px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-[11px] font-semibold text-amber-300"'
        + '      data-hint-title="Cargar Pista: ' + escapeHtml(m.title) + '"'
        + '      data-hint-meaning="Escribe el comando guía sugerido en la línea de entrada para ayudarte a completar este reto."'
        + '      data-hint-action="Inserta ' + escapeHtml(m.hintCmd) + ' en la consola sin ejecutarlo aún para que puedas revisarlo.">'
        + '      💡 Cargar pista'
        + '    </button>'
        + '  </div>'
        + '</div>';
    }).join('');

    container.querySelectorAll('.btn-mission-hint').forEach(function (btn) {
      btn.addEventListener('click', function () {
        preloadCommand(btn.getAttribute('data-mission-cmd') || 'help', false);
      });
    });

    if (window.LinuxLab.Hints) window.LinuxLab.Hints.audit();
  }

  function updateChmodCalc() {
    const sums = { owner: 0, group: 0, others: 0 };
    document.querySelectorAll('.chmod-box').forEach(function (box) {
      if (box.checked) {
        sums[box.getAttribute('data-role')] += parseInt(box.value, 10);
      }
    });
    const octal = '' + sums.owner + sums.group + sums.others;
    const outOct = document.getElementById('calc-octal-out');
    const outSym = document.getElementById('calc-sym-out');
    if (outOct) outOct.textContent = octal;
    if (outSym) outSym.textContent = octalToSymbolic(octal, false);
    return octal;
  }

  function preloadCommand(cmd, autoRun) {
    const input = document.getElementById('terminal-input');
    if (!input) return;
    input.value = cmd;
    input.focus();
    if (autoRun) {
      executeCommand(cmd);
      input.value = '';
    }
  }

  function handleAutocomplete(input) {
    const val = input.value;
    const parts = val.split(' ');
    if (parts.length === 1) {
      const cmds = ['help', 'pwd', 'ls', 'cd', 'mkdir', 'touch', 'cat', 'cp', 'mv', 'rm', 'sudo', 'chmod', 'apt', 'ps', 'kill', 'whoami', 'id', 'uname', 'echo', 'clear'];
      const match = cmds.find(function (c) { return c.startsWith(parts[0]); });
      if (match) input.value = match + ' ';
      return;
    }
    const last = parts[parts.length - 1];
    const dirNode = fs[cwd];
    if (dirNode && dirNode.children) {
      const match = dirNode.children.find(function (name) { return name.startsWith(last); });
      if (match) {
        parts[parts.length - 1] = match;
        input.value = parts.join(' ');
      }
    }
  }

  function bindTerminalEvents() {
    const form = document.getElementById('terminal-form');
    const input = document.getElementById('terminal-input');

    if (form && input) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const val = input.value;
        input.value = '';
        executeCommand(val);
      });

      input.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          if (history.length > 0) {
            historyIdx = Math.max(0, historyIdx - 1);
            input.value = history[historyIdx] || '';
          }
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          if (history.length > 0) {
            historyIdx = Math.min(history.length, historyIdx + 1);
            input.value = history[historyIdx] || '';
          }
        } else if (e.key === 'Tab') {
          e.preventDefault();
          handleAutocomplete(input);
        }
      });
    }

    const btnClear = document.getElementById('btn-term-clear');
    if (btnClear) {
      btnClear.addEventListener('click', function () {
        executeCommand('clear');
      });
    }

    const btnResetFs = document.getElementById('btn-term-reset-fs');
    if (btnResetFs) {
      btnResetFs.addEventListener('click', function () {
        fs = createInitialFS();
        processes = createInitialProcesses();
        cwd = '/home/alumno';
        aptUpdated = false;
        updatePromptDisplay();
        appendOutput('♻️ Sistema de archivos virtual y procesos restaurados a su estado inicial.', 'info', 'Puedes volver a practicar libremente desde cero.');
        if (window.LinuxLab.App) window.LinuxLab.App.showToast('♻️ Sistema virtual restaurado.', 'cyan');
      });
    }

    document.querySelectorAll('.cmd-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        preloadCommand(chip.getAttribute('data-chip-cmd') || 'help', false);
      });
    });

    document.querySelectorAll('.chmod-box').forEach(function (box) {
      box.addEventListener('change', updateChmodCalc);
    });

    const btnApplyChmod = document.getElementById('btn-apply-chmod');
    if (btnApplyChmod) {
      btnApplyChmod.addEventListener('click', function () {
        const octal = updateChmodCalc();
        preloadCommand('chmod ' + octal + ' proyectos/script.sh', true);
      });
    }
  }

  window.LinuxLab = window.LinuxLab || {};
  window.LinuxLab.Terminal = {
    MISSIONS: MISSIONS,
    init: renderView,
    preloadCommand: preloadCommand,
    executeCommand: executeCommand,
    getMissionStatus: function () {
      const done = window.LinuxLab.State.get().terminal.completedMissions || [];
      return {
        total: MISSIONS.length,
        completed: done.length,
        missions: MISSIONS.map(function (m) {
          return { id: m.id, title: m.title, desc: m.desc, passed: done.indexOf(m.id) !== -1 };
        })
      };
    }
  };
})();
