/* ==========================================================================
   VoltioFácil — Diccionario Completo de los 10 Conceptos Fundamentales
   Cada concepto incluye las 3 capas didácticas:
   1) Definición simple y rigurosa
   2) Analogía de la vida diaria (Hidráulica principal + Mixta tráfico/hogar)
   3) Ejemplo cotidiano del hogar + Preset listo para el simulador
   ========================================================================== */
(function (global) {
  'use strict';

  const CONCEPTS = [
    {
      id: 'voltaje',
      order: 1,
      category: 'fundamentos',
      categoryLabel: 'Fundamentos',
      title: 'Voltaje',
      subtitle: 'Tensión o Diferencia de Potencial',
      accent: 'amber',
      symbol: 'V',
      symbolMeaning: 'Representa el voltaje o empuje eléctrico entre dos puntos de un circuito.',
      unit: 'V',
      unitName: 'Voltio',
      unitHint: 'Se mide en Voltios (V). Una pila AA entrega 1.5 V; un enchufe doméstico 120 V o 220 V.',
      formula: 'V = I · R',
      formulaLatex: 'V = I \\cdot R',
      formulaExplanation: 'El voltaje necesario equivale a la corriente multiplicada por la resistencia del circuito.',
      iconEmoji: '🔋',
      definition: 'Es la fuerza o "empuje" eléctrico por unidad de carga que impulsa a los electrones a moverse desde un punto hacia otro. Sin diferencia de voltaje, la electricidad se queda quieta.',
      deepInsight: 'El voltaje siempre se mide entre DOS puntos (como la diferencia de altura entre dos escalones). Por eso un multímetro tiene dos puntas.',
      analogies: {
        hydraulic: {
          title: 'Presión de la bomba o altura del tinaco',
          short: 'Presión que empuja el agua',
          detail: 'Imagina un tinaco en el techo de tu casa: entre más alto esté o más fuerte empuje la bomba, mayor es la presión con la que el agua quiere salir por las tuberías.',
          badge: '💧 Sistema Hidráulico'
        },
        mixed: {
          domain: 'Tráfico',
          title: 'Inclinación de una rampa cuesta abajo',
          detail: 'Mientras más empinada sea la bajada, con mayor fuerza son impulsados los autos (electrones) a desplazarse por la avenida.',
          badge: '🚗 Analogía de Tráfico'
        }
      },
      homeExample: {
        device: 'Pila AA, Cargador USB y Enchufe de pared',
        detail: 'Una pila AA empuja suavemente con 1.5 V (inofensiva al tacto), un cargador USB usa 5 V para tu celular y el contacto de pared entrega 120 V o 220 V para mover motores grandes.',
        numbers: '1.5 V · 5 V · 120 V'
      },
      simPreset: {
        voltage: 12,
        resistance: 18,
        switchOn: true,
        viewMode: 'electric',
        note: 'Experimento de Voltaje: sube y baja el deslizador de Voltaje (0 V a 24 V) y observa cómo cambia la presión que acelera las partículas.'
      }
    },
    {
      id: 'corriente',
      order: 2,
      category: 'fundamentos',
      categoryLabel: 'Fundamentos',
      title: 'Corriente Eléctrica',
      subtitle: 'Intensidad de Flujo',
      accent: 'cyan',
      symbol: 'I',
      symbolMeaning: 'Viene del francés "Intensité"; mide cuánta carga circula por el cable cada segundo.',
      unit: 'A',
      unitName: 'Amperio',
      unitHint: 'Se mide en Amperios (A). 1 Amperio equivale a trillones de electrones cruzando un punto cada segundo.',
      formula: 'I = V / R',
      formulaLatex: 'I = \\frac{V}{R}',
      formulaExplanation: 'La corriente crece cuando subes el voltaje y baja cuando aumentas la resistencia.',
      iconEmoji: '🌊',
      definition: 'Es la cantidad de carga eléctrica (electrones) que pasa por un punto de un cable en cada segundo. Mientras mayor sea la corriente, más grueso debe ser el cable para no calentarse.',
      deepInsight: 'No confundas voltaje con corriente: puedes tener voltaje presente en un contacto sin que circule corriente hasta que conectes un aparato.',
      analogies: {
        hydraulic: {
          title: 'Caudal de agua (litros por segundo)',
          short: 'Cantidad de agua fluyendo',
          detail: 'Es cuántos litros de agua atraviesan una manguera cada segundo. Un chorrito delgado es poca corriente; un río abriendo la llave al máximo es alta corriente.',
          badge: '💧 Sistema Hidráulico'
        },
        mixed: {
          domain: 'Tráfico',
          title: 'Autos que cruzan una caseta por minuto',
          detail: 'Si cuentas cuántos coches pasan por un punto de la autopista en 60 segundos, estás midiendo exactamente el equivalente a la corriente eléctrica.',
          badge: '🚗 Analogía de Tráfico'
        }
      },
      homeExample: {
        device: 'Foco LED vs. Horno de microondas',
        detail: 'Un foco LED de tu habitación apenas consume ~0.08 A (un hilo de flujo), mientras que un horno de microondas exige cerca de 10 A para calentar tu comida.',
        numbers: '0.08 A vs 10 A'
      },
      simPreset: {
        voltage: 18,
        resistance: 12,
        switchOn: true,
        viewMode: 'hydraulic',
        note: 'Experimento de Corriente: mira la velocidad de las gotas (o electrones) y la lectura en Amperios (A) en el multímetro.'
      }
    },
    {
      id: 'resistencia',
      order: 3,
      category: 'fundamentos',
      categoryLabel: 'Fundamentos',
      title: 'Resistencia Eléctrica',
      subtitle: 'Oposición al Paso de Corriente',
      accent: 'emerald',
      symbol: 'R',
      symbolMeaning: 'Indica qué tanto frena un material o componente el movimiento de los electrones.',
      unit: 'Ω',
      unitName: 'Ohmio',
      unitHint: 'Se mide en Ohmios (Ω, letra griega Omega). A más ohmios, menos corriente logra pasar.',
      formula: 'R = V / I',
      formulaLatex: 'R = \\frac{V}{I}',
      formulaExplanation: 'Dividir el voltaje aplicado entre la corriente medida revela la resistencia exacta del componente.',
      iconEmoji: '🚧',
      definition: 'Es la oposición que presenta un material al paso de la corriente eléctrica. Al frenar los electrones, parte de esa energía eléctrica se transforma en calor o luz.',
      deepInsight: 'Los conductores (cobre) tienen resistencia casi nula para transportar energía sin pérdidas; los aislantes (plástico, hule) tienen resistencia altísima para proteger tus manos.',
      analogies: {
        hydraulic: {
          title: 'Estrechamiento o llave de paso medio cerrada',
          short: 'Freno en la tubería',
          detail: 'Si aplastas una manguera con el pie o cierras a la mitad la llave de paso, creas resistencia: aunque la presión siga igual, sale menos agua.',
          badge: '💧 Sistema Hidráulico'
        },
        mixed: {
          domain: 'Tráfico',
          title: 'Cuello de botella y topes en la calle',
          detail: 'Cuando una avenida de 4 carriles se reduce a 1 solo carril lleno de topes, el tráfico se frena drásticamente.',
          badge: '🚗 Analogía de Tráfico'
        }
      },
      homeExample: {
        device: 'Tostadora, plancha y parrilla eléctrica',
        detail: 'Dentro de una tostadora hay un alambre metálico diseñado con resistencia específica: al frenar la corriente, se pone al rojo vivo y tuesta el pan.',
        numbers: '15 Ω – 50 Ω en calor'
      },
      simPreset: {
        voltage: 12,
        resistance: 48,
        switchOn: true,
        viewMode: 'hydraulic',
        note: 'Experimento de Resistencia: mueve el deslizador de Resistencia (Ω) y mira cómo se estrecha la válvula y se frena el flujo.'
      }
    },
    {
      id: 'potencia',
      order: 4,
      category: 'fundamentos',
      categoryLabel: 'Fundamentos',
      title: 'Potencia Eléctrica',
      subtitle: 'Rapidez de Consumo o Trabajo',
      accent: 'amber',
      symbol: 'P',
      symbolMeaning: 'Representa la potencia eléctrica: cuánta energía se convierte en luz, calor o movimiento por segundo.',
      unit: 'W',
      unitName: 'Vatio (Watt)',
      unitHint: 'Se mide en Vatios o Watts (W). Es el número que aparece en focos, licuadoras y recibos de luz (kWh).',
      formula: 'P = V · I',
      formulaLatex: 'P = V \\cdot I',
      formulaExplanation: 'La potencia combina el empuje (Voltaje) multiplicado por la cantidad de flujo (Corriente).',
      iconEmoji: '💡',
      definition: 'Es la velocidad con la que un aparato consume o transforma energía eléctrica cada segundo. Cuantos más Watts tiene un dispositivo, más trabajo hace (y más energía cobra el recibo).',
      deepInsight: 'Un voltaje moderado con mucha corriente puede entregar exactamente la misma potencia que un voltaje alto con poca corriente.',
      analogies: {
        hydraulic: {
          title: 'Fuerza total del chorro moviendo una turbina',
          short: 'Presión × Caudal = Trabajo',
          detail: 'La capacidad del agua para hacer girar rápido un molino depende tanto de la presión (V) como de la cantidad de agua (I) que golpea las aspas.',
          badge: '💧 Sistema Hidráulico'
        },
        mixed: {
          domain: 'Hogar',
          title: 'Tamaño de la flama en la estufa',
          detail: 'Una flama pequeña (pocos Watts) tarda mucho en hervir agua; un quemador industrial (muchos Watts) hace el mismo trabajo en una fracción del tiempo.',
          badge: '🏠 Analogía del Hogar'
        }
      },
      homeExample: {
        device: 'Foco LED (9 W) vs. Secadora de cabello (1800 W)',
        detail: 'Una secadora de cabello consume lo mismo que 200 focos LED encendidos al mismo tiempo. Por eso los aparatos de calor son los que más suben el recibo eléctrico.',
        numbers: '9 W · 600 W · 1800 W'
      },
      simPreset: {
        voltage: 15,
        resistance: 10,
        switchOn: true,
        viewMode: 'electric',
        note: 'Experimento de Potencia: observa cómo el brillo del foco y la lectura en Watts (W) crecen rápidamente al subir el voltaje.'
      }
    },
    {
      id: 'ley-de-ohm',
      order: 5,
      category: 'fundamentos',
      categoryLabel: 'Fundamentos',
      title: 'Ley de Ohm',
      subtitle: 'La Regla Maestra de los Circuitos',
      accent: 'cyan',
      symbol: 'V=IR',
      symbolMeaning: 'Ecuación fundamental que vincula Voltaje (V), Corriente (I) y Resistencia (R) en un solo equilibrio.',
      unit: 'V, A, Ω',
      unitName: 'Triángulo de Ohm',
      unitHint: 'Si conoces dos valores cualesquiera del circuito, siempre puedes calcular exactamente el tercero.',
      formula: 'V = I · R',
      formulaLatex: 'V = I \\cdot R \\;\\Longleftrightarrow\\; I = \\frac{V}{R}',
      formulaExplanation: 'Si duplicas el voltaje, la corriente se duplica. Si duplicas la resistencia, la corriente cae a la mitad.',
      iconEmoji: '📐',
      definition: 'Es la relación exacta que conecta las tres magnitudes básicas: la corriente que circula por un circuito es directamente proporcional al voltaje e inversamente proporcional a la resistencia.',
      deepInsight: 'No necesitas memorizar tres fórmulas: recuerda que la corriente (I) es el resultado de una lucha entre el empuje (V) arriba y el freno (R) abajo.',
      analogies: {
        hydraulic: {
          title: 'Equilibrio entre bomba, llave y chorro',
          short: 'Chorro = Presión ÷ Freno',
          detail: 'Quieres que salga el doble de agua de la manguera? Tienes exactamente dos caminos: duplicar la presión de la bomba (subir V) o abrir la llave al doble (bajar R).',
          badge: '💧 Sistema Hidráulico'
        },
        mixed: {
          domain: 'Hogar',
          title: 'Empujar un mueble sobre el piso',
          detail: 'Qué tan rápido avanza el mueble (I) depende de qué tan fuerte empujes (V) dividido entre qué tan áspero sea el suelo (R).',
          badge: '🏠 Analogía del Hogar'
        }
      },
      homeExample: {
        device: 'Proteger una luz LED con una resistencia',
        detail: 'Un LED pequeño conectado directo a una batería de 9 V se quema en un segundo. Usando la Ley de Ohm, los ingenieros eligen una resistencia de ~330 Ω para limitar la corriente a un nivel seguro.',
        numbers: '9 V ÷ 18 Ω = 0.50 A'
      },
      simPreset: {
        voltage: 10,
        resistance: 20,
        switchOn: true,
        viewMode: 'electric',
        note: 'Experimento Ley de Ohm: con 10 V y 20 Ω obtienes 0.50 A. Prueba duplicar V a 20 V y comprueba que I sube exactamente a 1.00 A.'
      }
    },
    {
      id: 'circuito-abierto-cerrado',
      order: 6,
      category: 'circuitos',
      categoryLabel: 'Circuitos',
      title: 'Circuito Abierto vs. Cerrado',
      subtitle: 'El Camino Completo del Flujo',
      accent: 'emerald',
      symbol: '⏻',
      symbolMeaning: 'Interruptor que cierra (ON) o interrumpe físicamente (OFF) la trayectoria de los electrones.',
      unit: 'ON / OFF',
      unitName: 'Estado Lógico',
      unitHint: 'Cerrado = camino continuo (hay corriente). Abierto = camino cortado (corriente = 0 A).',
      formula: 'Abierto: I = 0 A',
      formulaLatex: '\\text{Abierto} \\Rightarrow I = 0\\,\\text{A}',
      formulaExplanation: 'Aunque la fuente tenga voltaje máximo, si el camino está abierto la corriente es estrictamente cero.',
      iconEmoji: '🔀',
      definition: 'Para que la electricidad circule, necesita un lazo continuo sin cortes desde un polo de la fuente hasta el otro (circuito cerrado). Si hay cualquier abertura o cable desconectado (circuito abierto), el flujo se detiene al instante.',
      deepInsight: 'Curiosidad del lenguaje: en electricidad "cerrar" un circuito enciende la luz (porque cierra el puente), mientras que "abrirlo" la apaga.',
      analogies: {
        hydraulic: {
          title: 'Compuerta cerrada vs. compuerta abierta',
          short: 'Puente continuo o bloqueado',
          detail: 'En una tubería en anillo con bomba, si cierras una compuerta bloqueas el paso del agua; cuando la abres, el agua vuelve a circular por todo el circuito.',
          badge: '💧 Sistema Hidráulico'
        },
        mixed: {
          domain: 'Tráfico',
          title: 'Puente levadizo bajado vs. levantado',
          detail: 'Con el puente bajado (circuito cerrado) los autos cruzan sin problema; si se levanta el puente (circuito abierto) toda la fila se detiene de inmediato.',
          badge: '🚗 Analogía de Tráfico'
        }
      },
      homeExample: {
        device: 'Apagador de pared y puerta del microondas',
        detail: 'Al presionar el apagador de tu cuarto, dos láminas metálicas se juntan (cierran el circuito) y enciende el foco. Al abrir la puerta del microondas, un interruptor de seguridad abre el circuito para detenerlo.',
        numbers: 'ON: I > 0 A · OFF: I = 0 A'
      },
      simPreset: {
        voltage: 12,
        resistance: 15,
        switchOn: false,
        viewMode: 'electric',
        note: 'Experimento Abierto vs. Cerrado: el interruptor inicia en OFF (abierto). Tócalo para cerrar el camino y ver arrancar las partículas.'
      }
    },
    {
      id: 'serie-vs-paralelo',
      order: 7,
      category: 'circuitos',
      categoryLabel: 'Circuitos',
      title: 'Serie vs. Paralelo',
      subtitle: 'Formas de Conectar Componentes',
      accent: 'cyan',
      symbol: 'S / P',
      symbolMeaning: 'Dos arquitecturas básicas para enlazar focos, baterías o contactos eléctricos.',
      unit: 'R_T',
      unitName: 'Resistencia Total',
      unitHint: 'En serie las resistencias se suman; en paralelo cada rama independiente recibe el voltaje completo.',
      formula: 'Serie: Rₜ = R₁ + R₂',
      formulaLatex: 'R_{\\text{serie}} = R_1 + R_2 \\quad|\\quad \\frac{1}{R_{\\text{par}}} = \\frac{1}{R_1} + \\frac{1}{R_2}',
      formulaExplanation: 'En serie todos comparten una única ruta; en paralelo la corriente se reparte en rutas independientes.',
      iconEmoji: '⛓️',
      definition: 'En un circuito en **serie**, los componentes están en fila india en un solo cable: si uno se funde, todo se apaga. En **paralelo**, cada aparato tiene su propio ramal conectado al voltaje principal y funciona de manera independiente.',
      deepInsight: 'Toda la instalación eléctrica de tu casa está cableada en PARALELO para que puedas apagar la tele sin que se apague el refrigerador.',
      analogies: {
        hydraulic: {
          title: 'Una tubería en fila vs. tuberías separadas por cuarto',
          short: 'Un solo tubo vs. múltiples llaves',
          detail: 'En serie el agua pasa por un molino y luego por otro (si se tapa el primero, ambos paran). En paralelo la tubería principal se divide hacia la regadera y el lavabo: abres uno sin afectar al otro.',
          badge: '💧 Sistema Hidráulico'
        },
        mixed: {
          domain: 'Tráfico',
          title: 'Un solo carril vs. carriles paralelos de peaje',
          detail: 'En una calle de un carril (serie) un auto descompuesto bloquea a todos. En una caseta con 4 carriles (paralelo) si uno cierra, los demás siguen fluyendo.',
          badge: '🚗 Analogía de Tráfico'
        }
      },
      homeExample: {
        device: 'Serie de luces navideñas antiguas vs. Contactos de tu casa',
        detail: 'Si se quema un foquito en una serie navideña antigua, toda la línea se apaga (serie). En cambio, en tu hogar puedes desconectar una lámpara y el cargador de al lado sigue operando (paralelo).',
        numbers: 'Hogar = 100% Paralelo'
      },
      simPreset: {
        voltage: 12,
        resistance: 36,
        switchOn: true,
        viewMode: 'electric',
        note: 'Experimento Serie vs. Paralelo: imagina que 36 Ω son dos focos de 18 Ω en serie (menor brillo). Baja a 9 Ω para simular dos en paralelo (más corriente total).'
      }
    },
    {
      id: 'cd-vs-ca',
      order: 8,
      category: 'circuitos',
      categoryLabel: 'Circuitos',
      title: 'Corriente Directa (CD) vs. Alterna (CA)',
      subtitle: 'Un Solo Sentido vs. Vaivén Rítmico',
      accent: 'amber',
      symbol: '⎓ / ~',
      symbolMeaning: '⎓ indica Corriente Directa (DC, sentido fijo); ~ indica Corriente Alterna (AC, cambia de sentido en ondas).',
      unit: 'Hz',
      unitName: 'Hercio (Frecuencia)',
      unitHint: 'La CD tiene 0 Hz (constante); la CA de tu casa invierte su dirección 50 o 60 veces por segundo (50/60 Hz).',
      formula: 'CD: fija | CA: 60 Hz',
      formulaLatex: '\\text{CD (DC)}: \\text{constante} \\quad|\\quad \\text{CA (AC)}: f = 60\\,\\text{Hz}',
      formulaExplanation: 'La CA permite subir y bajar voltaje con transformadores para viajar cientos de kilómetros; la CD alimenta la electrónica.',
      iconEmoji: '〰️',
      definition: 'La **Corriente Directa (CD / DC)** fluye siempre en una misma dirección con voltaje constante (como pilas y baterías). La **Corriente Alterna (CA / AC)** invierte suavemente su dirección muchas veces por segundo, ideal para transmitir energía desde las plantas eléctricas hasta tu casa.',
      deepInsight: 'El "cuadrito" del cargador de tu celular o laptop es en realidad un traductor (rectificador): recibe 120 V en CA de la pared y los convierte en 5 V o 20 V en CD suave.',
      analogies: {
        hydraulic: {
          title: 'Un río continuo vs. un pistón de ida y vuelta',
          short: 'Flujo en un sentido vs. vaivén',
          detail: 'La CD es como un río que siempre corre hacia el mar. La CA es como una bomba de pistón que empuja y jala el agua rápidamente en la tubería transfiriendo energía sin que una gota viaje kilómetros.',
          badge: '💧 Sistema Hidráulico'
        },
        mixed: {
          domain: 'Hogar',
          title: 'Cinta transportadora vs. serrucho de carpintero',
          detail: 'Una banda gira siempre hacia adelante (CD); un serrucho corta madera yendo y viniendo (CA), ¡y ambos entregan energía útil!',
          badge: '🏠 Analogía del Hogar'
        }
      },
      homeExample: {
        device: 'Batería de celular (CD) y Enchufe de pared (CA)',
        detail: 'Tu teléfono, laptop, control remoto y auto funcionan internamente con Corriente Directa (CD). Los postes de la calle y los enchufes de tu muro entregan Corriente Alterna (CA).',
        numbers: '5 V CD · 120 V / 60 Hz CA'
      },
      simPreset: {
        voltage: 5,
        resistance: 10,
        switchOn: true,
        viewMode: 'electric',
        note: 'Experimento CD: el simulador muestra un circuito de Corriente Directa a 5 V (como un puerto USB), donde las partículas avanzan siempre en un mismo sentido.'
      }
    },
    {
      id: 'cortocircuito',
      order: 9,
      category: 'seguridad',
      categoryLabel: 'Seguridad',
      title: 'Cortocircuito y Fusible',
      subtitle: 'Fuga Peligrosa y Protección',
      accent: 'rose',
      symbol: '⚠️',
      symbolMeaning: 'Alerta crítica cuando dos conductores se tocan directamente sin resistencia que frene la corriente.',
      unit: 'I ↑↑',
      unitName: 'Sobrecorriente',
      unitHint: 'Si R cae casi a cero, la corriente se dispara al extremo y genera calor intenso o chispas.',
      formula: 'R → 0 ⇒ I → ∞',
      formulaLatex: 'R \\to 0 \\implies I = \\frac{V}{R} \\to \\infty',
      formulaExplanation: 'Según la Ley de Ohm, dividir el voltaje entre una resistencia diminuta produce una corriente gigantesca.',
      iconEmoji: '🔥',
      definition: 'Ocurre cuando la electricidad encuentra un "atajo" accidental con resistencia casi cero (por ejemplo, dos cables pelados que se tocan). La corriente se dispara violentamente y puede derretir cables; por eso existen fusibles y pastillas termomagnéticas que cortan la luz en milisegundos.',
      deepInsight: 'Un fusible o pastilla que se "bota" NO es una molestia: es un guardaespaldas sacrificándose para abrir el circuito y evitar un incendio.',
      analogies: {
        hydraulic: {
          title: 'Tubería principal rota sin llave de freno',
          short: 'Fuga violenta + válvula de corte',
          detail: 'Si se rompe el tubo principal antes de la llave, toda la presión sale sin freno inundando el cuarto. Una válvula automática de emergencia cierra el paso al detectar exceso de caudal.',
          badge: '💧 Sistema Hidráulico'
        },
        mixed: {
          domain: 'Hogar',
          title: 'Válvula de seguridad de una olla exprés',
          detail: 'Igual que la válvula libera presión antes de que explote la olla, la pastilla termomagnética corta la corriente antes de que ardan los cables dentro de la pared.',
          badge: '🏠 Analogía del Hogar'
        }
      },
      homeExample: {
        device: 'Cable pelado en extensión y Pastilla Termomagnética',
        detail: 'Si pisas una extensión dañada y los dos hilos de cobre se tocan, verás un chispazo y la pastilla del tablero de tu casa saltará automáticamente a OFF para protegerte.',
        numbers: 'Límite seguro sim: 25 W'
      },
      simPreset: {
        voltage: 20,
        resistance: 3,
        switchOn: true,
        viewMode: 'electric',
        note: '⚠️ Experimento de Sobrecarga: resistencia muy baja (3 Ω) y voltaje alto (20 V) disparan la potencia sobre el límite seguro de 25 W.'
      }
    },
    {
      id: 'puesta-a-tierra',
      order: 10,
      category: 'seguridad',
      categoryLabel: 'Seguridad',
      title: 'Puesta a Tierra',
      subtitle: 'Tierra Física de Protección',
      accent: 'emerald',
      symbol: '⏚',
      symbolMeaning: 'Símbolo internacional de Tierra Física (GND / PE): conexión directa de seguridad hacia el suelo.',
      unit: 'PE / GND',
      unitName: 'Conductor de Protección',
      unitHint: 'Cable verde o verde-amarillo conectado a una varilla enterrada en el suelo real.',
      formula: 'R_tierra ≪ R_cuerpo',
      formulaLatex: 'R_{\\text{tierra}} \\ll R_{\\text{cuerpo}}',
      formulaExplanation: 'La electricidad elige el camino más fácil: al ofrecerle una vía de bajísima resistencia al suelo, evita pasar por tu cuerpo.',
      iconEmoji: '🌍',
      definition: 'Es un cable de seguridad extra que conecta las carcasas metálicas de los aparatos directamente con el suelo físico. Si un cable interno se suelta y toca el metal, la corriente escapa segura a tierra y dispara la protección en lugar de darte una descarga.',
      deepInsight: 'Nunca cortes ni arranques la tercera pata redonda de un enchufe: esa pata no lleva electricidad normal, es tu chaleco salvavidas en caso de falla.',
      analogies: {
        hydraulic: {
          title: 'Coladera de emergencia en el piso del baño',
          short: 'Desagüe seguro contra fugas',
          detail: 'En uso normal no pasa agua por la coladera del piso, pero si una manguera se suelta, el desagüe dirige el agua de inmediato hacia afuera para evitar accidentes.',
          badge: '💧 Sistema Hidráulico'
        },
        mixed: {
          domain: 'Tráfico',
          title: 'Rampa de frenado de emergencia en carretera',
          detail: 'Normalmente nadie la usa, pero si un camión se queda sin frenos, esa rampa desvía toda la energía peligrosa de forma controlada sin dañar a nadie.',
          badge: '🚗 Analogía de Tráfico'
        }
      },
      homeExample: {
        device: 'Tercera pata redonda de lavadora, microondas o PC',
        detail: 'Los electrodomésticos con gabinete metálico o cercanos al agua (lavadora, refrigerador, microondas) usan clavija de 3 patas: la redonda inferior es la puesta a tierra.',
        numbers: '3ª pata · Cable verde'
      },
      simPreset: {
        voltage: 9,
        resistance: 18,
        switchOn: true,
        viewMode: 'electric',
        note: 'Experimento Seguro: circuito operando en zona verde (< 25 W) con fusible y referencia de tierra activos.'
      }
    }
  ];

  global.VoltioFacil = global.VoltioFacil || {};
  global.VoltioFacil.CONCEPTS = CONCEPTS;
})(window);
