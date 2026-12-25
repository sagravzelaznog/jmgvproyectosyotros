/* ==========================================================================
   VoltioFácil — Laboratorio Interactivo de Ley de Ohm (SVG + Física en Vivo)
   Física exacta: I = V / R (si ON), P = V · I, alerta de seguridad si P > 25 W.
   100% de controles y componentes SVG equipados con data-hint-* completos.
   ========================================================================== */
(function (global) {
  'use strict';

  const SAFE_POWER_LIMIT = 25; // Watts máximos seguros del foco de laboratorio
  const WARN_POWER_LIMIT = 15; // Watts de zona exigida (ámbar)

  // Ruta cerrada del circuito en coordenadas del viewBox 640x360
  // Recorrido horario desde Fuente -> Interruptor -> Foco -> Fusible -> Resistencia -> Fuente
  const LOOP_POINTS = [
    { x: 96, y: 120 },   // Salida superior de la fuente
    { x: 96, y: 66 },    // Esquina superior izquierda
    { x: 544, y: 66 },   // Tramo superior (pasa por interruptor y foco)
    { x: 544, y: 294 },  // Tramo derecho (pasa por fusible)
    { x: 96, y: 294 },   // Tramo inferior (pasa por resistencia y referencia tierra)
    { x: 96, y: 240 }    // Retorno inferior de la fuente
  ];

  // Calculamos segmentos acumulados una sola vez para interpolar partículas con velocidad constante
  const LOOP_SEGMENTS = [];
  let TOTAL_LOOP_LENGTH = 0;
  for (let i = 0; i < LOOP_POINTS.length; i++) {
    const a = LOOP_POINTS[i];
    const b = LOOP_POINTS[(i + 1) % LOOP_POINTS.length];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy);
    LOOP_SEGMENTS.push({ a: a, b: b, len: len, start: TOTAL_LOOP_LENGTH });
    TOTAL_LOOP_LENGTH += len;
  }

  function pointOnLoop(distance) {
    let d = ((distance % TOTAL_LOOP_LENGTH) + TOTAL_LOOP_LENGTH) % TOTAL_LOOP_LENGTH;
    for (let i = 0; i < LOOP_SEGMENTS.length; i++) {
      const seg = LOOP_SEGMENTS[i];
      if (d <= seg.start + seg.len) {
        const t = seg.len === 0 ? 0 : (d - seg.start) / seg.len;
        return {
          x: seg.a.x + (seg.b.x - seg.a.x) * t,
          y: seg.a.y + (seg.b.y - seg.a.y) * t
        };
      }
    }
    return LOOP_POINTS[0];
  }

  const Simulator = {
    initialized: false,
    rafId: null,
    lastFrameTime: 0,
    particleOffset: 0,
    turbineAngle: 0,
    particleCount: 22,
    particleNodes: [],

    init: function () {
      if (this.initialized) return;
      this.initialized = true;

      this.renderShell();
      this.createParticles();
      this.bindEvents();

      const self = this;
      global.VoltioFacil.State.subscribe(function (state, changeType) {
        if (['simulator', 'perspective', 'tab'].includes(changeType)) {
          self.syncFromState(state.simulator);
        }
      });

      this.syncFromState(global.VoltioFacil.State.get().simulator);
      this.startAnimationLoop();
      global.VoltioFacil.Hints.auditCoverage();
    },

    computePhysics: function (sim) {
      const v = Math.max(0, Math.min(24, Number(sim.voltage) || 0));
      const r = Math.max(1, Math.min(100, Number(sim.resistance) || 1));
      const isOn = Boolean(sim.switchOn);
      const current = isOn ? v / r : 0;
      const power = isOn ? v * current : 0;

      let status = 'off';
      if (isOn) {
        if (v === 0) status = 'idle';
        else if (power > SAFE_POWER_LIMIT) status = 'danger';
        else if (power > WARN_POWER_LIMIT) status = 'warn';
        else status = 'safe';
      }

      return {
        v: v,
        r: r,
        isOn: isOn,
        i: current,
        p: power,
        status: status
      };
    },

    renderShell: function () {
      const container = document.getElementById('view-simulador');
      if (!container) return;

      container.innerHTML =
        '<div class="space-y-5 vf-fade-in">' +
          '<!-- Encabezado y Selector Eléctrico ↔ Hidráulico -->' +
          '<div class="rounded-2xl bg-obsidian-900 border border-slate-800 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">' +
            '<div>' +
              '<div class="flex items-center gap-2 flex-wrap mb-1">' +
                '<span class="px-2.5 py-0.5 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs font-bold">🧪 Laboratorio en Tiempo Real</span>' +
                '<span tabindex="0" ' +
                  'data-hint-title="Fórmulas Activas del Simulador" ' +
                  'data-hint-meaning="El simulador calcula en cada milisegundo la corriente mediante I = V / R y la potencia con P = V · I." ' +
                  'data-hint-action="Mueve los deslizadores de Voltaje y Resistencia para comprobar las fórmulas en vivo." ' +
                  'class="px-2.5 py-0.5 rounded-full bg-cyan-400/15 border border-cyan-400/40 text-cyan-200 font-mono text-xs font-semibold cursor-help">V = I·R &nbsp;|&nbsp; P = V·I</span>' +
              '</div>' +
              '<h2 class="text-lg sm:text-xl font-extrabold text-white">Simulador Interactivo de Circuito y Ley de Ohm</h2>' +
              '<p id="sim-preset-note" class="text-xs sm:text-sm text-slate-300 mt-0.5"></p>' +
            '</div>' +

            '<div class="flex items-center gap-2 flex-wrap">' +
              '<div class="inline-flex p-1 rounded-xl bg-obsidian-950 border border-slate-800" role="group" aria-label="Modo visual del laboratorio">' +
                '<button type="button" id="sim-mode-electric" ' +
                  'data-hint-title="Vista Eléctrica del Laboratorio" ' +
                  'data-hint-meaning="Muestra batería, cables de cobre, electrones circulando, resistor, foco incandescente, fusible y tierra física." ' +
                  'data-hint-action="Haz clic o toca para ver el circuito en formato eléctrico clásico." ' +
                  'class="px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5">⚡ Eléctrico</button>' +

                '<button type="button" id="sim-mode-hydraulic" ' +
                  'data-hint-title="Vista Hidráulica (Agua y Tuberías)" ' +
                  'data-hint-meaning="Traduce el mismo circuito a una bomba de presión, tuberías con gotas de agua, llave que se estrecha y turbina giratoria." ' +
                  'data-hint-action="Haz clic o toca para entender el mismo experimento usando agua y tuberías." ' +
                  'class="px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5">💧 Agua / Tuberías</button>' +
              '</div>' +

              '<button type="button" id="sim-reset-btn" ' +
                'data-hint-title="Reiniciar Laboratorio" ' +
                'data-hint-meaning="Devuelve el circuito a valores iniciales seguros (9 V, 18 Ω, interruptor encendido)." ' +
                'data-hint-action="Haz clic o toca para restablecer los controles y limpiar alertas." ' +
                'class="px-3 py-2 rounded-xl bg-obsidian-950 border border-slate-700 hover:border-cyan-400/60 text-slate-200 text-xs font-bold transition">↺ Reiniciar</button>' +
            '</div>' +
          '</div>' +

          '<!-- Banner de Seguridad Térmica en Vivo -->' +
          '<div id="sim-safety-banner" tabindex="0" ' +
            'data-hint-title="Monitor de Seguridad y Potencia (Límite 25 W)" ' +
            'data-hint-meaning="Evalúa en tiempo real si la potencia P = V · I está en rango seguro (≤15 W), exigido (15–25 W) o en sobrecarga peligrosa (>25 W)." ' +
            'data-hint-action="Si se pone rojo, baja el Voltaje, sube la Resistencia o abre el interruptor a OFF." ' +
            'class="rounded-2xl border p-3.5 sm:p-4 flex items-center justify-between gap-3 cursor-help transition">' +
            '<div class="flex items-center gap-3">' +
              '<span id="sim-safety-icon" class="text-xl shrink-0" aria-hidden="true">✅</span>' +
              '<div>' +
                '<div id="sim-safety-title" class="text-xs sm:text-sm font-extrabold"></div>' +
                '<div id="sim-safety-desc" class="text-xs text-slate-300"></div>' +
              '</div>' +
            '</div>' +
            '<div id="sim-safety-meter" class="hidden sm:flex items-center gap-2 shrink-0">' +
              '<div class="w-28 h-2.5 rounded-full bg-obsidian-950 border border-slate-700 overflow-hidden">' +
                '<div id="sim-power-bar" class="h-full transition-all duration-150" style="width: 20%"></div>' +
              '</div>' +
              '<span id="sim-power-pct" class="font-mono text-xs font-bold w-14 text-right"></span>' +
            '</div>' +
          '</div>' +

          '<!-- Rejilla Principal: Circuito SVG + Controles y Multímetro -->' +
          '<div class="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">' +

            '<!-- Columna Izquierda: Circuito Interactivo SVG -->' +
            '<div class="xl:col-span-7 rounded-2xl bg-obsidian-900 border border-slate-800 p-3 sm:p-4 space-y-3">' +
              '<div class="flex items-center justify-between gap-2 px-1 text-xs text-slate-400">' +
                '<span class="font-semibold text-slate-200" id="sim-canvas-caption">Circuito Eléctrico Interactivo</span>' +
                '<span class="text-[11px] text-cyan-300">Tip: pasa el cursor o toca cualquier componente del dibujo</span>' +
              '</div>' +

              '<div class="relative rounded-xl bg-obsidian-950 border border-slate-800/90 overflow-hidden">' +
                '<svg id="sim-svg" viewBox="0 0 640 360" class="w-full h-auto block select-none" role="img" aria-label="Simulador visual interactivo de circuito eléctrico e hidráulico">' +
                  '<defs>' +
                    '<radialGradient id="bulb-glow-grad" cx="50%" cy="50%" r="50%">' +
                      '<stop offset="0%" stop-color="#fde047" stop-opacity="0.95" />' +
                      '<stop offset="45%" stop-color="#fbbf24" stop-opacity="0.45" />' +
                      '<stop offset="100%" stop-color="#fbbf24" stop-opacity="0" />' +
                    '</radialGradient>' +
                    '<radialGradient id="bulb-danger-grad" cx="50%" cy="50%" r="50%">' +
                      '<stop offset="0%" stop-color="#fda4af" stop-opacity="0.95" />' +
                      '<stop offset="50%" stop-color="#fb7185" stop-opacity="0.55" />' +
                      '<stop offset="100%" stop-color="#fb7185" stop-opacity="0" />' +
                    '</radialGradient>' +
                    '<pattern id="sim-grid" width="24" height="24" patternUnits="userSpaceOnUse">' +
                      '<path d="M 24 0 L 0 0 0 24" fill="none" stroke="#13203a" stroke-width="0.8" />' +
                    '</pattern>' +
                  '</defs>' +

                  '<!-- Fondo cuadriculado de laboratorio -->' +
                  '<rect x="0" y="0" width="640" height="360" fill="url(#sim-grid)" />' +

                  '<!-- CABLE / TUBERÍA PRINCIPAL (con Hint propio) -->' +
                  '<g id="svg-wire" tabindex="0" data-sim-component="true" ' +
                    'data-hint-title="Conductor: Cable de Cobre / Tubería" ' +
                    'data-hint-meaning="Camino cerrado por donde circulan los electrones (o gotas de agua). La rapidez de las partículas muestra la corriente (I)." ' +
                    'data-hint-action="Observa cómo se detienen al abrir el interruptor o se aceleran al subir el voltaje." ' +
                    'class="cursor-help">' +
                    '<path id="sim-pipe-outer" d="M 96 120 L 96 66 L 544 66 L 544 294 L 96 294 L 96 240" fill="none" stroke="#1e293b" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" />' +
                    '<path id="sim-pipe-inner" d="M 96 120 L 96 66 L 544 66 L 544 294 L 96 294 L 96 240" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />' +
                  '</g>' +

                  '<!-- Capa de Partículas Animadas (Electrones o Gotas de Agua) -->' +
                  '<g id="sim-particles-layer" pointer-events="none"></g>' +

                  '<!-- FUENTE DE ENERGÍA (Batería o Bomba de Agua) -->' +
                  '<g id="svg-source" tabindex="0" data-sim-component="true" ' +
                    'data-hint-title="Fuente de Energía (Batería / Bomba de Presión)" ' +
                    'data-hint-meaning="Genera el Voltaje (V) o presión que empuja las cargas por todo el circuito." ' +
                    'data-hint-action="Mueve el deslizador de Voltaje para ver subir o bajar su nivel de presión interna." ' +
                    'class="cursor-help">' +
                    '<rect x="52" y="114" width="88" height="132" rx="16" fill="#0f172a" stroke="#fbbf24" stroke-width="2.5" id="sim-source-frame" />' +
                    '<!-- Barra de presión/voltaje interna -->' +
                    '<rect x="66" y="138" width="16" height="84" rx="6" fill="#1e293b" />' +
                    '<rect id="sim-source-bar" x="66" y="180" width="16" height="42" rx="6" fill="#fbbf24" />' +
                    '<text id="sim-source-top-mark" x="108" y="136" fill="#fbbf24" font-size="14" font-weight="800" text-anchor="middle">+</text>' +
                    '<text id="sim-source-icon" x="108" y="176" font-size="22" text-anchor="middle">🔋</text>' +
                    '<text id="sim-source-val" x="108" y="202" fill="#ffffff" font-size="13" font-family="monospace" font-weight="800" text-anchor="middle">9.0 V</text>' +
                    '<text id="sim-source-bot-mark" x="108" y="232" fill="#94a3b8" font-size="15" font-weight="800" text-anchor="middle">−</text>' +
                    '<text id="sim-source-label" x="96" y="264" fill="#cbd5e1" font-size="11" font-weight="700" text-anchor="middle">Batería (V)</text>' +
                  '</g>' +

                  '<!-- INTERRUPTOR CLICABLE EN EL DIAGRAMA (ON / OFF) -->' +
                  '<g id="svg-switch" role="button" tabindex="0" data-sim-component="true" data-clickable="true" ' +
                    'data-hint-title="Interruptor del Circuito (Compuerta)" ' +
                    'data-hint-meaning="Abre (OFF) o cierra (ON) físicamente el paso de la corriente. Si está abierto, I = 0 A de inmediato." ' +
                    'data-hint-action="Haz clic o toca directamente sobre este interruptor para encender o apagar el circuito." ' +
                    'class="cursor-pointer">' +
                    '<rect x="172" y="34" width="108" height="62" rx="14" fill="#0b1120" stroke="#334155" stroke-width="2" id="sim-switch-box" />' +
                    '<circle cx="194" cy="66" r="6" fill="#22d3ee" />' +
                    '<circle cx="258" cy="66" r="6" fill="#22d3ee" />' +
                    '<line id="sim-switch-arm" x1="194" y1="66" x2="258" y2="66" stroke="#34d399" stroke-width="5" stroke-linecap="round" />' +
                    '<text id="sim-switch-text" x="226" y="112" fill="#34d399" font-size="11" font-weight="800" text-anchor="middle">ON · CERRADO</text>' +
                  '</g>' +

                  '<!-- CARGA ÚTIL: FOCO DINÁMICO / TURBINA HIDRÁULICA -->' +
                  '<g id="svg-bulb" tabindex="0" data-sim-component="true" ' +
                    'data-hint-title="Foco Incandescente / Turbina Hidráulica" ' +
                    'data-hint-meaning="Convierte la potencia eléctrica (P = V · I) en luz brillante (o giro de turbina en modo agua)." ' +
                    'data-hint-action="Observa cómo cambia su brillo o velocidad de giro; parpadea en rojo si superas los 25 W." ' +
                    'class="cursor-help">' +
                    '<!-- Halo radial de brillo dinámico -->' +
                    '<circle id="sim-bulb-halo" cx="412" cy="66" r="56" fill="url(#bulb-glow-grad)" opacity="0.4" />' +
                    '<circle id="sim-bulb-glass" cx="412" cy="66" r="30" fill="#1e293b" stroke="#fbbf24" stroke-width="2.5" />' +
                    '<!-- Filamento Eléctrico -->' +
                    '<g id="sim-bulb-filament-group">' +
                      '<path d="M 400 76 L 404 58 L 410 68 L 414 58 L 420 68 L 424 76" fill="none" stroke="#fde047" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" id="sim-bulb-filament" />' +
                      '<rect x="401" y="92" width="22" height="10" rx="3" fill="#64748b" />' +
                    '</g>' +
                    '<!-- Aspas de Turbina (Visibles en modo Agua) -->' +
                    '<g id="sim-turbine-group" class="hidden" transform="translate(412 66)">' +
                      '<g id="sim-turbine-blades">' +
                        '<line x1="-20" y1="0" x2="20" y2="0" stroke="#67e8f9" stroke-width="4" stroke-linecap="round" />' +
                        '<line x1="0" y1="-20" x2="0" y2="20" stroke="#67e8f9" stroke-width="4" stroke-linecap="round" />' +
                        '<line x1="-14" y1="-14" x2="14" y2="14" stroke="#22d3ee" stroke-width="3" stroke-linecap="round" />' +
                        '<line x1="-14" y1="14" x2="14" y2="-14" stroke="#22d3ee" stroke-width="3" stroke-linecap="round" />' +
                      '</g>' +
                      '<circle cx="0" cy="0" r="6" fill="#fbbf24" />' +
                    '</g>' +
                    '<text id="sim-bulb-label" x="412" y="122" fill="#fde68a" font-size="11" font-weight="800" text-anchor="middle">Foco · 4.5 W</text>' +
                  '</g>' +

                  '<!-- FUSIBLE / VÁLVULA DE SEGURIDAD (Tramo Derecho) -->' +
                  '<g id="svg-fuse" tabindex="0" data-sim-component="true" ' +
                    'data-hint-title="Fusible / Válvula de Seguridad (25 W)" ' +
                    'data-hint-meaning="Elemento protector que vigila que la potencia no exceda el límite seguro para evitar incendios o daños." ' +
                    'data-hint-action="Si supera 25 W se ilumina en rojo alertando sobrecarga; reduce V o aumenta R para protegerlo." ' +
                    'class="cursor-help">' +
                    '<rect id="sim-fuse-body" x="518" y="142" width="52" height="76" rx="12" fill="#0f172a" stroke="#34d399" stroke-width="2.5" />' +
                    '<path id="sim-fuse-wire" d="M 544 154 C 534 168, 554 192, 544 206" fill="none" stroke="#34d399" stroke-width="3" stroke-linecap="round" />' +
                    '<text id="sim-fuse-status" x="544" y="236" fill="#34d399" font-size="11" font-weight="800" text-anchor="middle">Fusible OK</text>' +
                  '</g>' +

                  '<!-- RESISTENCIA / VÁLVULA DE ESTRECHAMIENTO (Tramo Inferior) -->' +
                  '<g id="svg-resistor" tabindex="0" data-sim-component="true" ' +
                    'data-hint-title="Resistencia Eléctrica / Llave Estrecha (R)" ' +
                    'data-hint-meaning="Se opone al paso de la corriente. En modo agua puedes ver físicamente cómo se estrecha la tubería al subir los Ohmios." ' +
                    'data-hint-action="Mueve el deslizador de Resistencia para frenar o liberar el paso de partículas." ' +
                    'class="cursor-help">' +
                    '<rect id="sim-resistor-box" x="260" y="264" width="150" height="58" rx="14" fill="#0f172a" stroke="#22d3ee" stroke-width="2.5" />' +
                    '<!-- Zigzag eléctrico -->' +
                    '<path id="sim-resistor-zigzag" d="M 272 294 L 288 294 L 296 278 L 310 310 L 324 278 L 338 310 L 352 278 L 366 310 L 376 294 L 398 294" fill="none" stroke="#22d3ee" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />' +
                    '<!-- Válvula hidráulica (dos compuertas que se cierran según R) -->' +
                    '<g id="sim-valve-group" class="hidden">' +
                      '<rect id="sim-valve-top" x="305" y="268" width="60" height="16" rx="4" fill="#0ea5e9" opacity="0.85" />' +
                      '<rect id="sim-valve-bot" x="305" y="304" width="60" height="16" rx="4" fill="#0ea5e9" opacity="0.85" />' +
                      '<text x="335" y="297" fill="#e0f2fe" font-size="10" font-weight="800" text-anchor="middle">VÁLVULA</text>' +
                    '</g>' +
                    '<text id="sim-resistor-label" x="335" y="342" fill="#67e8f9" font-size="11" font-weight="800" text-anchor="middle">Resistencia: 18 Ω</text>' +
                  '</g>' +

                  '<!-- PUESTA A TIERRA (Referencia de Seguridad ⏚) -->' +
                  '<g id="svg-ground" tabindex="0" data-sim-component="true" ' +
                    'data-hint-title="Puesta a Tierra (⏚ GND / Desagüe de Seguridad)" ' +
                    'data-hint-meaning="Conexión de referencia de 0 V hacia el suelo físico para proteger a las personas ante fugas eléctricas." ' +
                    'data-hint-action="Recuerda: en tu casa corresponde a la tercera pata redonda de lavadoras, microondas y computadoras." ' +
                    'class="cursor-help">' +
                    '<line x1="168" y1="294" x2="168" y2="320" stroke="#34d399" stroke-width="2.5" />' +
                    '<line x1="154" y1="320" x2="182" y2="320" stroke="#34d399" stroke-width="3" stroke-linecap="round" />' +
                    '<line x1="159" y1="327" x2="177" y2="327" stroke="#34d399" stroke-width="2.5" stroke-linecap="round" />' +
                    '<line x1="164" y1="334" x2="172" y2="334" stroke="#34d399" stroke-width="2" stroke-linecap="round" />' +
                    '<text id="sim-ground-label" x="168" y="350" fill="#6ee7b7" font-size="10" font-weight="700" text-anchor="middle">Tierra ⏚</text>' +
                  '</g>' +
                '</svg>' +
              '</div>' +

              '<!-- Escenarios Rápidos (Presets Cotidianos) -->' +
              '<div class="space-y-2">' +
                '<div class="text-[11px] uppercase tracking-wider font-bold text-slate-400 px-1">Escenarios cotidianos en un clic:</div>' +
                '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2">' +
                  '<button type="button" data-sim-preset="aa" ' +
                    'data-hint-title="Preset: Pila AA (1.5 V, 10 Ω)" ' +
                    'data-hint-meaning="Simula una pila común de control remoto: voltaje muy suave (1.5 V) y corriente baja segura." ' +
                    'data-hint-action="Haz clic o toca para cargar 1.5 V y 10 Ω en el circuito." ' +
                    'class="px-2.5 py-2 rounded-xl bg-obsidian-950 border border-slate-700 hover:border-amber-400/60 text-xs font-semibold text-slate-200 transition text-left">' +
                    '<div class="font-bold text-amber-300">🔋 Pila AA</div><div class="text-[11px] text-slate-400 font-mono">1.5 V · 10 Ω</div>' +
                  '</button>' +

                  '<button type="button" data-sim-preset="usb" ' +
                    'data-hint-title="Preset: Cargador USB (5 V, 10 Ω)" ' +
                    'data-hint-meaning="Simula la salida estándar de un cargador de celular (5 V en Corriente Directa)." ' +
                    'data-hint-action="Haz clic o toca para cargar 5 V y 10 Ω en el circuito." ' +
                    'class="px-2.5 py-2 rounded-xl bg-obsidian-950 border border-slate-700 hover:border-cyan-400/60 text-xs font-semibold text-slate-200 transition text-left">' +
                    '<div class="font-bold text-cyan-300">📱 USB Celular</div><div class="text-[11px] text-slate-400 font-mono">5 V · 10 Ω</div>' +
                  '</button>' +

                  '<button type="button" data-sim-preset="car" ' +
                    'data-hint-title="Preset: Batería de Auto (12 V, 12 Ω)" ' +
                    'data-hint-meaning="Simula un circuito automotriz de 12 V entregando 1.00 A y 12 W de luz brillante segura." ' +
                    'data-hint-action="Haz clic o toca para cargar 12 V y 12 Ω en el circuito." ' +
                    'class="px-2.5 py-2 rounded-xl bg-obsidian-950 border border-slate-700 hover:border-emerald-400/60 text-xs font-semibold text-slate-200 transition text-left">' +
                    '<div class="font-bold text-emerald-300">🚗 Auto 12 V</div><div class="text-[11px] text-slate-400 font-mono">12 V · 12 Ω</div>' +
                  '</button>' +

                  '<button type="button" data-sim-preset="overload" ' +
                    'data-hint-title="Preset: Alerta de Sobrecarga (20 V, 3 Ω)" ' +
                    'data-hint-meaning="Demuestra qué ocurre cuando la resistencia es demasiado baja y la potencia excede el límite seguro de 25 W." ' +
                    'data-hint-action="Haz clic o toca para provocar y observar una sobrecarga segura en el simulador." ' +
                    'class="px-2.5 py-2 rounded-xl bg-rose-950/30 border border-rose-500/45 hover:border-rose-400 text-xs font-semibold text-rose-200 transition text-left">' +
                    '<div class="font-bold text-rose-300">⚠️ Sobrecarga</div><div class="text-[11px] text-rose-300/80 font-mono">20 V · 3 Ω</div>' +
                  '</button>' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<!-- Columna Derecha: Controles + Multímetro Digital + Fórmulas en Vivo -->' +
            '<div class="xl:col-span-5 space-y-4">' +

              '<!-- Panel de Controles Interactivos -->' +
              '<div class="rounded-2xl bg-obsidian-900 border border-slate-800 p-4 sm:p-5 space-y-5">' +
                '<div class="flex items-center justify-between gap-3">' +
                  '<h3 class="text-sm font-extrabold uppercase tracking-wider text-slate-200">Controles del Circuito</h3>' +
                  '<button type="button" id="sim-switch-btn" ' +
                    'aria-pressed="true" ' +
                    'data-hint-title="Botón Interruptor ON / OFF" ' +
                    'data-hint-meaning="Abre o cierra físicamente el circuito eléctrico (equivalente a una compuerta de paso de agua)." ' +
                    'data-hint-action="Haz clic o toca para encender o apagar el flujo de electrones." ' +
                    'class="px-3.5 py-2 rounded-xl text-xs font-extrabold border transition flex items-center gap-2"></button>' +
                '</div>' +

                '<!-- Deslizador de Voltaje -->' +
                '<div class="space-y-2">' +
                  '<div class="flex items-center justify-between text-xs sm:text-sm">' +
                    '<label for="sim-voltage-slider" id="sim-voltage-label" class="font-bold text-amber-300 flex items-center gap-1.5">⚡ Voltaje (Empuje)</label>' +
                    '<span id="sim-voltage-readout" class="px-2.5 py-0.5 rounded-lg bg-obsidian-950 border border-amber-400/40 font-mono font-extrabold text-amber-300">9.0 V</span>' +
                  '</div>' +
                  '<input type="range" id="sim-voltage-slider" min="0" max="24" step="0.5" value="9" ' +
                    'data-hint-title="Deslizador de Voltaje (0 V a 24 V)" ' +
                    'data-hint-meaning="Controla la fuerza o presión de la fuente. Al subir el voltaje aumenta la corriente y el brillo del foco." ' +
                    'data-hint-action="Arrastra a la derecha para subir el voltaje o a la izquierda para reducirlo." ' +
                    'class="vf-slider" />' +
                  '<div class="flex justify-between text-[11px] font-mono text-slate-400">' +
                    '<span>0 V (Sin empuje)</span><span>12 V (Auto)</span><span>24 V (Máx)</span>' +
                  '</div>' +
                '</div>' +

                '<!-- Deslizador de Resistencia -->' +
                '<div class="space-y-2">' +
                  '<div class="flex items-center justify-between text-xs sm:text-sm">' +
                    '<label for="sim-resistance-slider" id="sim-resistance-label" class="font-bold text-cyan-300 flex items-center gap-1.5">🚧 Resistencia (Freno)</label>' +
                    '<span id="sim-resistance-readout" class="px-2.5 py-0.5 rounded-lg bg-obsidian-950 border border-cyan-400/40 font-mono font-extrabold text-cyan-300">18 Ω</span>' +
                  '</div>' +
                  '<input type="range" id="sim-resistance-slider" min="1" max="100" step="1" value="18" ' +
                    'data-hint-title="Deslizador de Resistencia (1 Ω a 100 Ω)" ' +
                    'data-hint-meaning="Controla qué tanto se frena la corriente (como cerrar una llave de agua). Con muy pocos Ohmios la corriente se dispara." ' +
                    'data-hint-action="Arrastra a la derecha para frenar la corriente o a la izquierda para dejarla fluir libremente." ' +
                    'class="vf-slider vf-slider-cyan" />' +
                  '<div class="flex justify-between text-[11px] font-mono text-slate-400">' +
                    '<span>1 Ω (Casi libre)</span><span>50 Ω (Media)</span><span>100 Ω (Alto freno)</span>' +
                  '</div>' +
                '</div>' +
              '</div>' +

              '<!-- Multímetro Digital en Vivo -->' +
              '<div class="rounded-2xl bg-obsidian-900 border border-slate-800 p-4 sm:p-5 space-y-3.5">' +
                '<div class="flex items-center justify-between">' +
                  '<h3 class="text-sm font-extrabold uppercase tracking-wider text-slate-200 flex items-center gap-2">📟 Multímetro Digital</h3>' +
                  '<span tabindex="0" ' +
                    'data-hint-title="¿Qué es un Multímetro Digital?" ' +
                    'data-hint-meaning="Instrumento real usado por electricistas e ingenieros para medir Voltaje (V), Corriente (A) y Resistencia (Ω) en un circuito." ' +
                    'data-hint-action="Pasa el cursor o toca cualquiera de las 4 pantallas abajo para ver su fórmula con tus valores actuales." ' +
                    'class="text-[11px] text-cyan-300 cursor-help underline decoration-dotted">¿Qué mide?</span>' +
                '</div>' +

                '<div class="grid grid-cols-2 gap-2.5">' +
                  '<div id="meter-v" tabindex="0" ' +
                    'data-hint-title="Lectura de Voltaje (V)" ' +
                    'data-hint-meaning="Muestra la tensión o presión eléctrica disponible en la fuente en Voltios (V)." ' +
                    'data-hint-action="Varíalo con el control deslizante de Voltaje." ' +
                    'class="p-3 rounded-xl bg-obsidian-950 border border-amber-400/30 cursor-help">' +
                    '<div class="text-[11px] font-semibold text-slate-400">Voltaje (V)</div>' +
                    '<div id="meter-v-val" class="text-xl font-mono font-extrabold text-amber-300 mt-0.5">9.0 V</div>' +
                  '</div>' +

                  '<div id="meter-i" tabindex="0" ' +
                    'data-hint-title="Lectura de Corriente (I = V / R)" ' +
                    'data-hint-meaning="Muestra el flujo real de electrones por segundo en Amperios (A). Cae a 0.00 A si abres el interruptor." ' +
                    'data-hint-action="Observa cómo aumenta al subir V o bajar R." ' +
                    'class="p-3 rounded-xl bg-obsidian-950 border border-cyan-400/30 cursor-help">' +
                    '<div class="text-[11px] font-semibold text-slate-400">Corriente (I)</div>' +
                    '<div id="meter-i-val" class="text-xl font-mono font-extrabold text-cyan-300 mt-0.5">0.50 A</div>' +
                  '</div>' +

                  '<div id="meter-r" tabindex="0" ' +
                    'data-hint-title="Lectura de Resistencia (R)" ' +
                    'data-hint-meaning="Muestra la oposición al flujo en Ohmios (Ω). Actúa como el freno del circuito." ' +
                    'data-hint-action="Ajústala con el deslizador de Resistencia." ' +
                    'class="p-3 rounded-xl bg-obsidian-950 border border-slate-700 cursor-help">' +
                    '<div class="text-[11px] font-semibold text-slate-400">Resistencia (R)</div>' +
                    '<div id="meter-r-val" class="text-xl font-mono font-extrabold text-slate-100 mt-0.5">18 Ω</div>' +
                  '</div>' +

                  '<div id="meter-p" tabindex="0" ' +
                    'data-hint-title="Lectura de Potencia (P = V · I)" ' +
                    'data-hint-meaning="Indica cuánta energía por segundo convierte el foco en luz y calor (Watts). Límite seguro: 25 W." ' +
                    'data-hint-action="Cuida que no pase de 25 W para evitar sobrecarga." ' +
                    'class="p-3 rounded-xl bg-obsidian-950 border border-emerald-400/30 cursor-help">' +
                    '<div class="text-[11px] font-semibold text-slate-400">Potencia (P)</div>' +
                    '<div id="meter-p-val" class="text-xl font-mono font-extrabold text-emerald-300 mt-0.5">4.50 W</div>' +
                  '</div>' +
                '</div>' +

                '<!-- Cálculos Paso a Paso en Tiempo Real -->' +
                '<div tabindex="0" ' +
                  'data-hint-title="Sustitución Matemática en Vivo" ' +
                  'data-hint-meaning="Traduce tus deslizadores a las dos ecuaciones maestras (Ley de Ohm y Potencia) paso a paso." ' +
                  'data-hint-action="Mira cómo cambian los números instantáneamente mientras mueves cualquier control." ' +
                  'class="p-3 rounded-xl bg-obsidian-950 border border-slate-800 font-mono text-xs space-y-1.5 cursor-help">' +
                  '<div id="sim-live-eq-ohm" class="text-cyan-200"></div>' +
                  '<div id="sim-live-eq-power" class="text-emerald-200"></div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';
    },

    createParticles: function () {
      const layer = document.getElementById('sim-particles-layer');
      if (!layer) return;
      layer.innerHTML = '';
      this.particleNodes = [];

      const ns = 'http://www.w3.org/2000/svg';
      for (let i = 0; i < this.particleCount; i++) {
        const circle = document.createElementNS(ns, 'circle');
        circle.setAttribute('r', '5');
        circle.setAttribute('fill', '#fbbf24');
        circle.setAttribute('stroke', '#060a13');
        circle.setAttribute('stroke-width', '1.5');
        layer.appendChild(circle);
        this.particleNodes.push(circle);
      }
    },

    syncFromState: function (sim) {
      const p = this.computePhysics(sim);
      const isWater = sim.viewMode === 'hydraulic';

      // 1. Botones de modo Eléctrico / Hidráulico
      const btnElec = document.getElementById('sim-mode-electric');
      const btnHyd = document.getElementById('sim-mode-hydraulic');
      if (btnElec && btnHyd) {
        btnElec.className = 'px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ' +
          (!isWater ? 'bg-amber-400 text-obsidian-950 shadow-neon-amber' : 'text-slate-300 hover:bg-slate-800');
        btnHyd.className = 'px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ' +
          (isWater ? 'bg-cyan-400 text-obsidian-950 shadow-neon-cyan' : 'text-slate-300 hover:bg-slate-800');
      }

      // 2. Textos contextuales y sliders
      const noteEl = document.getElementById('sim-preset-note');
      if (noteEl) noteEl.textContent = sim.presetNote || '';

      const captionEl = document.getElementById('sim-canvas-caption');
      if (captionEl) {
        captionEl.textContent = isWater
          ? '💧 Modo Vida Diaria: Circuito Hidráulico (Bomba, Tubería, Válvula y Turbina)'
          : '⚡ Modo Eléctrico: Circuito Básico de Corriente Directa (Ley de Ohm)';
      }

      const vSlider = document.getElementById('sim-voltage-slider');
      const rSlider = document.getElementById('sim-resistance-slider');
      if (vSlider && Number(vSlider.value) !== p.v) vSlider.value = String(p.v);
      if (rSlider && Number(rSlider.value) !== p.r) rSlider.value = String(p.r);

      const vLabel = document.getElementById('sim-voltage-label');
      const rLabel = document.getElementById('sim-resistance-label');
      if (vLabel) vLabel.textContent = isWater ? '💧 Presión de Bomba (Voltaje V)' : '⚡ Voltaje (Empuje eléctrico)';
      if (rLabel) rLabel.textContent = isWater ? '🚰 Cierre de Válvula (Resistencia Ω)' : '🚧 Resistencia (Oposición al flujo)';

      const vRead = document.getElementById('sim-voltage-readout');
      const rRead = document.getElementById('sim-resistance-readout');
      if (vRead) vRead.textContent = p.v.toFixed(1) + ' V';
      if (rRead) rRead.textContent = p.r + ' Ω';

      // 3. Interruptor ON/OFF (Botón + Diagrama SVG)
      const switchBtn = document.getElementById('sim-switch-btn');
      if (switchBtn) {
        switchBtn.setAttribute('aria-pressed', String(p.isOn));
        if (p.isOn) {
          switchBtn.className = 'px-3.5 py-2 rounded-xl text-xs font-extrabold border transition flex items-center gap-2 bg-emerald-400/20 border-emerald-400/60 text-emerald-200 hover:bg-emerald-400/30';
          switchBtn.textContent = isWater ? '⏻ Compuerta ABIERTA (ON)' : '⏻ Interruptor ON (Cerrado)';
        } else {
          switchBtn.className = 'px-3.5 py-2 rounded-xl text-xs font-extrabold border transition flex items-center gap-2 bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700';
          switchBtn.textContent = isWater ? '⏻ Compuerta CERRADA (OFF)' : '⏻ Interruptor OFF (Abierto)';
        }
      }

      const swArm = document.getElementById('sim-switch-arm');
      const swText = document.getElementById('sim-switch-text');
      if (swArm && swText) {
        if (p.isOn) {
          swArm.setAttribute('x2', '258');
          swArm.setAttribute('y2', '66');
          swArm.setAttribute('stroke', '#34d399');
          swText.textContent = isWater ? 'COMPUERTA ABIERTA' : 'ON · CERRADO';
          swText.setAttribute('fill', '#34d399');
        } else {
          swArm.setAttribute('x2', '248');
          swArm.setAttribute('y2', '42');
          swArm.setAttribute('stroke', '#fb7185');
          swText.textContent = isWater ? 'COMPUERTA CERRADA' : 'OFF · ABIERTO';
          swText.setAttribute('fill', '#fb7185');
        }
      }

      // 4. Multímetro Digital + Fórmulas en vivo
      const mV = document.getElementById('meter-v-val');
      const mI = document.getElementById('meter-i-val');
      const mR = document.getElementById('meter-r-val');
      const mP = document.getElementById('meter-p-val');
      if (mV) mV.textContent = p.v.toFixed(1) + ' V';
      if (mI) mI.textContent = p.i.toFixed(2) + ' A';
      if (mR) mR.textContent = p.r + ' Ω';
      if (mP) {
        mP.textContent = p.p.toFixed(2) + ' W';
        mP.className = 'text-xl font-mono font-extrabold mt-0.5 ' + (
          p.status === 'danger' ? 'text-rose-400' :
          p.status === 'warn' ? 'text-amber-300' : 'text-emerald-300'
        );
      }

      const eqOhm = document.getElementById('sim-live-eq-ohm');
      const eqPow = document.getElementById('sim-live-eq-power');
      if (eqOhm) {
        eqOhm.textContent = p.isOn
          ? 'Ley de Ohm:  I = ' + p.v.toFixed(1) + ' V ÷ ' + p.r + ' Ω = ' + p.i.toFixed(2) + ' A'
          : 'Ley de Ohm:  Circuito ABIERTO ⇒ I = 0.00 A';
      }
      if (eqPow) {
        eqPow.textContent = 'Potencia:    P = ' + p.v.toFixed(1) + ' V × ' + p.i.toFixed(2) + ' A = ' + p.p.toFixed(2) + ' W';
      }

      // Actualizar hints dinámicos de lecturas del multímetro con números reales
      const meterIEl = document.getElementById('meter-i');
      const meterPEl = document.getElementById('meter-p');
      if (meterIEl) {
        meterIEl.setAttribute('data-hint-meaning', 'Corriente actual: ' + p.i.toFixed(2) + ' A (calculada como ' + p.v.toFixed(1) + ' V ÷ ' + p.r + ' Ω' + (p.isOn ? '' : ', pero detenida por interruptor OFF') + ').');
      }
      if (meterPEl) {
        meterPEl.setAttribute('data-hint-meaning', 'Potencia disipada: ' + p.p.toFixed(2) + ' W (' + p.v.toFixed(1) + ' V × ' + p.i.toFixed(2) + ' A). El límite seguro de este foco es 25 W.');
      }

      // 5. Fuente SVG (Batería o Bomba)
      const srcBar = document.getElementById('sim-source-bar');
      const srcIcon = document.getElementById('sim-source-icon');
      const srcVal = document.getElementById('sim-source-val');
      const srcLbl = document.getElementById('sim-source-label');
      const srcFrame = document.getElementById('sim-source-frame');
      const barH = Math.max(4, Math.round((p.v / 24) * 84));
      if (srcBar) {
        srcBar.setAttribute('y', String(138 + (84 - barH)));
        srcBar.setAttribute('height', String(barH));
        srcBar.setAttribute('fill', isWater ? '#22d3ee' : '#fbbf24');
      }
      if (srcIcon) srcIcon.textContent = isWater ? '🚰' : '🔋';
      if (srcVal) srcVal.textContent = p.v.toFixed(1) + ' V';
      if (srcLbl) srcLbl.textContent = isWater ? 'Bomba (Presión)' : 'Batería (V)';
      if (srcFrame) srcFrame.setAttribute('stroke', isWater ? '#22d3ee' : '#fbbf24');

      // 6. Tubería / Cable
      const pipeInner = document.getElementById('sim-pipe-inner');
      if (pipeInner) {
        pipeInner.setAttribute('stroke', isWater ? '#0c4a6e' : '#334155');
      }

      // 7. Resistencia / Válvula Hidráulica dinámica
      const resZig = document.getElementById('sim-resistor-zigzag');
      const valveGroup = document.getElementById('sim-valve-group');
      const valveTop = document.getElementById('sim-valve-top');
      const valveBot = document.getElementById('sim-valve-bot');
      const resLabel = document.getElementById('sim-resistor-label');
      const resBox = document.getElementById('sim-resistor-box');

      if (resZig && valveGroup) {
        resZig.classList.toggle('hidden', isWater);
        valveGroup.classList.toggle('hidden', !isWater);
      }
      if (valveTop && valveBot) {
        // A mayor R (1..100), más se cierran las compuertas dejando un canal estrecho
        const closure = Math.round(6 + ((p.r - 1) / 99) * 18); // 6px a 24px
        valveTop.setAttribute('height', String(closure));
        valveBot.setAttribute('y', String(320 - closure));
        valveBot.setAttribute('height', String(closure));
      }
      if (resLabel) {
        resLabel.textContent = (isWater ? 'Válvula (Freno): ' : 'Resistencia: ') + p.r + ' Ω';
      }
      if (resBox) {
        resBox.setAttribute('stroke', p.status === 'danger' ? '#fb7185' : '#22d3ee');
      }

      // 8. Foco / Turbina luminosa
      const filamentGrp = document.getElementById('sim-bulb-filament-group');
      const turbineGrp = document.getElementById('sim-turbine-group');
      const halo = document.getElementById('sim-bulb-halo');
      const glass = document.getElementById('sim-bulb-glass');
      const bulbLabel = document.getElementById('sim-bulb-label');

      if (filamentGrp && turbineGrp) {
        filamentGrp.classList.toggle('hidden', isWater);
        turbineGrp.classList.toggle('hidden', !isWater);
      }

      const normBrightness = Math.min(1, p.p / SAFE_POWER_LIMIT);
      if (halo && glass) {
        if (p.status === 'danger') {
          halo.setAttribute('fill', 'url(#bulb-danger-grad)');
          halo.setAttribute('r', '70');
          halo.setAttribute('opacity', '0.95');
          glass.setAttribute('fill', '#881337');
          glass.setAttribute('stroke', '#fb7185');
        } else if (p.p > 0.05) {
          halo.setAttribute('fill', 'url(#bulb-glow-grad)');
          halo.setAttribute('r', String(Math.round(32 + normBrightness * 36)));
          halo.setAttribute('opacity', String((0.15 + normBrightness * 0.85).toFixed(2)));
          glass.setAttribute('fill', isWater ? '#0e7490' : (normBrightness > 0.55 ? '#854d0e' : '#334155'));
          glass.setAttribute('stroke', isWater ? '#22d3ee' : '#fbbf24');
        } else {
          halo.setAttribute('opacity', '0');
          glass.setAttribute('fill', '#0f172a');
          glass.setAttribute('stroke', '#475569');
        }
      }
      if (bulbLabel) {
        bulbLabel.textContent = (isWater ? 'Turbina · ' : 'Foco · ') + p.p.toFixed(1) + ' W';
        bulbLabel.setAttribute('fill', p.status === 'danger' ? '#fda4af' : (isWater ? '#67e8f9' : '#fde68a'));
      }

      // 9. Fusible y Tierra
      const fuseBody = document.getElementById('sim-fuse-body');
      const fuseWire = document.getElementById('sim-fuse-wire');
      const fuseStatus = document.getElementById('sim-fuse-status');
      const gndLabel = document.getElementById('sim-ground-label');

      if (fuseBody && fuseWire && fuseStatus) {
        if (p.status === 'danger') {
          fuseBody.setAttribute('stroke', '#fb7185');
          fuseWire.setAttribute('stroke', '#fb7185');
          fuseStatus.textContent = isWater ? '¡ALIVIO!' : '¡SOBRECARGA!';
          fuseStatus.setAttribute('fill', '#fb7185');
        } else if (p.status === 'warn') {
          fuseBody.setAttribute('stroke', '#fbbf24');
          fuseWire.setAttribute('stroke', '#fbbf24');
          fuseStatus.textContent = isWater ? 'Presión Alta' : 'Carga Alta';
          fuseStatus.setAttribute('fill', '#fbbf24');
        } else {
          fuseBody.setAttribute('stroke', '#34d399');
          fuseWire.setAttribute('stroke', '#34d399');
          fuseStatus.textContent = isWater ? 'Válvula OK' : 'Fusible OK';
          fuseStatus.setAttribute('fill', '#34d399');
        }
      }
      if (gndLabel) {
        gndLabel.textContent = isWater ? 'Desagüe ⏚' : 'Tierra ⏚';
      }

      // 10. Banner de Seguridad Térmica
      const banner = document.getElementById('sim-safety-banner');
      const sIcon = document.getElementById('sim-safety-icon');
      const sTitle = document.getElementById('sim-safety-title');
      const sDesc = document.getElementById('sim-safety-desc');
      const sBar = document.getElementById('sim-power-bar');
      const sPct = document.getElementById('sim-power-pct');

      const pct = Math.min(100, Math.round((p.p / SAFE_POWER_LIMIT) * 100));
      if (sBar) sBar.style.width = pct + '%';
      if (sPct) sPct.textContent = Math.round((p.p / SAFE_POWER_LIMIT) * 100) + '%';

      if (banner && sIcon && sTitle && sDesc && sBar) {
        banner.classList.remove('vf-danger-pulse');
        if (p.status === 'off') {
          banner.className = 'rounded-2xl border p-3.5 sm:p-4 flex items-center justify-between gap-3 cursor-help transition bg-slate-900/80 border-slate-700 text-slate-200';
          sIcon.textContent = '⏸️';
          sTitle.textContent = 'Circuito Abierto (OFF) — Flujo Detenido';
          sDesc.textContent = 'Hay ' + p.v.toFixed(1) + ' V disponibles en la fuente, pero como el camino está abierto la corriente es 0.00 A.';
          sBar.className = 'h-full transition-all duration-150 bg-slate-500';
        } else if (p.status === 'idle') {
          banner.className = 'rounded-2xl border p-3.5 sm:p-4 flex items-center justify-between gap-3 cursor-help transition bg-slate-900/80 border-slate-700 text-slate-200';
          sIcon.textContent = '🔋';
          sTitle.textContent = 'Sin Voltaje (0.0 V) — Sin Empuje';
          sDesc.textContent = 'El circuito está cerrado pero no hay presión eléctrica. Sube el deslizador de Voltaje para mover las partículas.';
          sBar.className = 'h-full transition-all duration-150 bg-slate-500';
        } else if (p.status === 'danger') {
          banner.className = 'rounded-2xl border p-3.5 sm:p-4 flex items-center justify-between gap-3 cursor-help transition bg-rose-950/60 border-rose-500/80 text-rose-100 vf-danger-pulse';
          sIcon.textContent = '🚨';
          sTitle.textContent = '¡ALERTA DE SOBRECARGA! (' + p.p.toFixed(1) + ' W > 25 W seguros)';
          sDesc.textContent = 'La corriente (' + p.i.toFixed(2) + ' A) sobrecalentaría el foco y los cables. Baja el Voltaje, sube la Resistencia o abre el interruptor.';
          sBar.className = 'h-full transition-all duration-150 bg-rose-500';
        } else if (p.status === 'warn') {
          banner.className = 'rounded-2xl border p-3.5 sm:p-4 flex items-center justify-between gap-3 cursor-help transition bg-amber-950/40 border-amber-400/60 text-amber-100';
          sIcon.textContent = '⚡';
          sTitle.textContent = 'Zona Exigida (' + p.p.toFixed(1) + ' W de 25 W máx.)';
          sDesc.textContent = 'Brillo muy intenso y alta corriente (' + p.i.toFixed(2) + ' A). Si bajas más la resistencia o subes el voltaje entrarás en sobrecarga.';
          sBar.className = 'h-full transition-all duration-150 bg-amber-400';
        } else {
          banner.className = 'rounded-2xl border p-3.5 sm:p-4 flex items-center justify-between gap-3 cursor-help transition bg-emerald-950/35 border-emerald-400/45 text-emerald-100';
          sIcon.textContent = '✅';
          sTitle.textContent = 'Operación Segura (' + p.p.toFixed(2) + ' W · ' + p.i.toFixed(2) + ' A)';
          sDesc.textContent = isWater
            ? 'Flujo de agua estable y controlado por la válvula sin sobrepresión en las tuberías.'
            : 'Circuito operando en zona fresca y segura dentro del límite de 25 W.';
          sBar.className = 'h-full transition-all duration-150 bg-emerald-400';
        }
      }

      // Colorear partículas según el modo activo
      const pColor = p.status === 'danger' ? '#fb7185' : (isWater ? '#38bdf8' : '#fbbf24');
      this.particleNodes.forEach(function (node) {
        node.setAttribute('fill', pColor);
        node.setAttribute('r', isWater ? '5.5' : '4.6');
      });
    },

    startAnimationLoop: function () {
      const self = this;
      const step = function (timestamp) {
        if (!self.lastFrameTime) self.lastFrameTime = timestamp;
        const dt = Math.min(0.05, (timestamp - self.lastFrameTime) / 1000);
        self.lastFrameTime = timestamp;

        const state = global.VoltioFacil.State.get();
        const p = self.computePhysics(state.simulator);

        // Velocidad visual suavizada (escala logarítmica/saturada para seguir siendo legible incluso a 24 A)
        const speedPxPerSec = p.i > 0 ? Math.min(420, 26 + Math.pow(p.i, 0.72) * 115) : 0;
        self.particleOffset = (self.particleOffset + speedPxPerSec * dt) % TOTAL_LOOP_LENGTH;

        const spacing = TOTAL_LOOP_LENGTH / self.particleCount;
        for (let idx = 0; idx < self.particleNodes.length; idx++) {
          const pos = pointOnLoop(self.particleOffset + idx * spacing);
          self.particleNodes[idx].setAttribute('cx', pos.x.toFixed(1));
          self.particleNodes[idx].setAttribute('cy', pos.y.toFixed(1));
        }

        // Rotación suave de la turbina en modo Hidráulico
        if (state.simulator.viewMode === 'hydraulic' && p.p > 0) {
          const degPerSec = Math.min(720, 45 + p.p * 18);
          self.turbineAngle = (self.turbineAngle + degPerSec * dt) % 360;
          const blades = document.getElementById('sim-turbine-blades');
          if (blades) {
            blades.setAttribute('transform', 'rotate(' + self.turbineAngle.toFixed(1) + ')');
          }
        }

        // Parpadeo de alerta en foco durante sobrecarga
        if (p.status === 'danger') {
          const halo = document.getElementById('sim-bulb-halo');
          if (halo) {
            const pulse = 0.55 + 0.4 * Math.sin(timestamp * 0.014);
            halo.setAttribute('opacity', pulse.toFixed(2));
          }
        }

        self.rafId = global.requestAnimationFrame(step);
      };
      this.rafId = global.requestAnimationFrame(step);
    },

    bindEvents: function () {
      const State = global.VoltioFacil.State;

      document.addEventListener('input', function (e) {
        if (!e.target) return;
        if (e.target.id === 'sim-voltage-slider') {
          State.updateSimulator({
            voltage: parseFloat(e.target.value),
            presetNote: 'Ajuste manual en vivo: observa cómo el Voltaje (V) modifica corriente y potencia.'
          });
        } else if (e.target.id === 'sim-resistance-slider') {
          State.updateSimulator({
            resistance: parseInt(e.target.value, 10),
            presetNote: 'Ajuste manual en vivo: observa cómo la Resistencia (Ω) frena o libera el flujo.'
          });
        }
      });

      document.addEventListener('click', function (e) {
        if (e.target.closest('#sim-mode-electric')) {
          State.updateSimulator({ viewMode: 'electric' });
          return;
        }
        if (e.target.closest('#sim-mode-hydraulic')) {
          State.updateSimulator({ viewMode: 'hydraulic' });
          return;
        }
        if (e.target.closest('#sim-switch-btn') || e.target.closest('#svg-switch')) {
          const curr = State.get().simulator.switchOn;
          State.updateSimulator({
            switchOn: !curr,
            presetNote: !curr
              ? 'Interruptor cerrado (ON): el camino está completo y la corriente fluye.'
              : 'Interruptor abierto (OFF): el camino se interrumpió y la corriente cayó a 0.00 A.'
          });
          return;
        }
        if (e.target.closest('#sim-reset-btn')) {
          State.updateSimulator({
            voltage: 9,
            resistance: 18,
            switchOn: true,
            presetNote: 'Laboratorio restablecido a valores iniciales seguros (9 V, 18 Ω).'
          });
          return;
        }

        const presetBtn = e.target.closest('[data-sim-preset]');
        if (presetBtn) {
          const key = presetBtn.getAttribute('data-sim-preset');
          const presets = {
            aa: { voltage: 1.5, resistance: 10, switchOn: true, presetNote: 'Preset Pila AA: empuje suave de 1.5 V, corriente tranquila (0.15 A) y 0.23 W.' },
            usb: { voltage: 5, resistance: 10, switchOn: true, presetNote: 'Preset Cargador USB: 5 V constantes entregando 0.50 A y 2.50 W seguros.' },
            car: { voltage: 12, resistance: 12, switchOn: true, presetNote: 'Preset Batería de Auto: 12 V con 12 Ω producen exactamente 1.00 A y 12 W.' },
            overload: { voltage: 20, resistance: 3, switchOn: true, presetNote: '⚠️ Preset Sobrecarga: 20 V con apenas 3 Ω disparan 6.67 A y 133.3 W (muy por encima de 25 W).' }
          };
          if (presets[key]) {
            State.updateSimulator(presets[key]);
          }
        }
      });

      // Permitir activar el interruptor SVG también con Enter o Espacio en teclado
      document.addEventListener('keydown', function (e) {
        if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.id === 'svg-switch') {
          e.preventDefault();
          const curr = State.get().simulator.switchOn;
          State.updateSimulator({ switchOn: !curr });
        }
      });
    }
  };

  global.VoltioFacil = global.VoltioFacil || {};
  global.VoltioFacil.Simulator = Simulator;
})(window);
