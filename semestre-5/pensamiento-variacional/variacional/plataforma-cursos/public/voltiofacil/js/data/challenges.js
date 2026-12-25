/* ==========================================================================
   VoltioFácil — Banco Completo de 5 Micro-Retos Prácticos Cotidianos
   ========================================================================== */
(function (global) {
  'use strict';

  const CHALLENGES = [
    {
      id: 'reto-1-ohm',
      number: 1,
      conceptId: 'ley-de-ohm',
      tag: 'Ley de Ohm · Linterna',
      emoji: '🔦',
      scenario: 'Tienes un circuito con una batería de 9 V y una resistencia de 18 Ω, por donde circulan 0.50 A. Si duplicas la resistencia a 36 Ω manteniendo la misma batería de 9 V, ¿qué ocurre con la corriente?',
      hintAnalogy: '💧 Piensa en la manguera: si mantienes la misma presión de la bomba (9 V) pero cierras el doble la llave de paso (doble resistencia), el chorro de agua tiene que salir con menos caudal.',
      options: [
        {
          id: 'a',
          label: 'Se duplica a 1.00 A porque hay más material en el circuito.',
          correct: false,
          feedback: 'Cuidado: una mayor resistencia frena más a los electrones, no los acelera. Recuerda I = V / R: al crecer el denominador (R), el resultado (I) disminuye.'
        },
        {
          id: 'b',
          label: 'Cae exactamente a la mitad (0.25 A) porque la resistencia frena el doble el flujo.',
          correct: true,
          feedback: '¡Exacto! Por la Ley de Ohm (I = V / R): 9 V ÷ 36 Ω = 0.25 A. Al duplicar el freno (R) con el mismo empuje (V), la corriente baja a la mitad.'
        },
        {
          id: 'c',
          label: 'Se mantiene igual en 0.50 A porque la batería sigue siendo de 9 V.',
          correct: false,
          feedback: 'El voltaje (9 V) sí se mantiene igual, pero la corriente depende tanto del voltaje como de la resistencia que encuentra en su camino (I = V / R).'
        }
      ],
      simPreset: {
        voltage: 9,
        resistance: 36,
        switchOn: true,
        viewMode: 'electric',
        note: 'Comprobación del Reto 1: con 9 V y 36 Ω el multímetro marca exactamente 0.25 A.'
      }
    },
    {
      id: 'reto-2-abierto',
      number: 2,
      conceptId: 'circuito-abierto-cerrado',
      tag: 'Circuito Abierto · Apagador',
      emoji: '💡',
      scenario: 'El apagador de tu habitación está en posición OFF y el foco del techo está apagado. ¿Cuál afirmación describe correctamente lo que sucede dentro de los cables?',
      hintAnalogy: '🚗 Imagina un puente levadizo levantado: los autos (electrones) siguen ahí esperando y la rampa sigue inclinada, pero nadie puede cruzar al otro lado.',
      options: [
        {
          id: 'a',
          label: 'El circuito está abierto: el camino físico está interrumpido y la corriente es 0 A, aunque haya voltaje disponible antes del apagador.',
          correct: true,
          feedback: '¡Correcto! Al apagar la luz separas físicamente dos láminas metálicas (circuito abierto). Sin camino continuo no circula corriente (I = 0 A), aunque la línea siga teniendo voltaje esperando.'
        },
        {
          id: 'b',
          label: 'El circuito está cerrado porque el apagador bloqueó la entrada de luz.',
          correct: false,
          feedback: '¡Trampa clásica del lenguaje! En electricidad "cerrar" significa cerrar el puente para que SÍ pase corriente (luz encendida). Apagar la luz significa ABRIR el circuito.'
        },
        {
          id: 'c',
          label: 'El voltaje de toda la casa desaparece a 0 V hasta que vuelvas a encender el foco.',
          correct: false,
          feedback: 'El voltaje sigue disponible en la instalación (como la presión del agua detrás de una llave cerrada); lo que cae a cero es la corriente (el flujo).'
        }
      ],
      simPreset: {
        voltage: 12,
        resistance: 18,
        switchOn: false,
        viewMode: 'electric',
        note: 'Comprobación del Reto 2: el interruptor está en OFF (circuito abierto). Hay 12 V disponibles pero I = 0.00 A.'
      }
    },
    {
      id: 'reto-3-paralelo',
      number: 3,
      conceptId: 'serie-vs-paralelo',
      tag: 'Serie vs. Paralelo · Hogar',
      emoji: '🏠',
      scenario: 'Desconectas tu televisor de la sala para limpiarlo y notas que el refrigerador de la cocina y el foco del pasillo siguen funcionando sin ningún cambio. ¿Por qué ocurre esto?',
      hintAnalogy: '💧 Igual que las llaves de tu casa: cerrar la llave del lavabo no corta el agua de la regadera porque cada una tiene su propia tubería conectada a la línea principal.',
      options: [
        {
          id: 'a',
          label: 'Porque los contactos de tu casa están conectados en serie en un único hilo continuo.',
          correct: false,
          feedback: 'Si estuvieran en serie, desconectar un solo aparato abriría la única ruta y apagaría toda la casa al mismo tiempo (como las luces navideñas antiguas).'
        },
        {
          id: 'b',
          label: 'Porque los aparatos de una casa no necesitan un camino cerrado para funcionar.',
          correct: false,
          feedback: 'Todo aparato eléctrico necesita un circuito cerrado para operar; la clave está en cómo se reparten los caminos.'
        },
        {
          id: 'c',
          label: 'Porque la instalación doméstica está conectada en paralelo: cada contacto tiene su propio ramal independiente con el mismo voltaje.',
          correct: true,
          feedback: '¡Muy bien! En paralelo cada aparato recibe el voltaje completo de forma independiente. Si apagas o desconectas uno, los demás ramales siguen cerrados y operando.'
        }
      ],
      simPreset: {
        voltage: 12,
        resistance: 12,
        switchOn: true,
        viewMode: 'hydraulic',
        note: 'Comprobación del Reto 3: en paralelo cada rama mantiene la misma presión (voltaje) de forma independiente.'
      }
    },
    {
      id: 'reto-4-corto',
      number: 4,
      conceptId: 'cortocircuito',
      tag: 'Seguridad · Pastilla Termomagnética',
      emoji: '⚡',
      scenario: 'Sin querer pisas una extensión con el cable pelado, los dos hilos de cobre se tocan directamente, sale una chispa y al instante se "bota" la pastilla (breaker) del centro de carga. ¿Qué ocurrió?',
      hintAnalogy: '💧 Es como si se rompiera la tubería principal sin ninguna llave que frene el chorro: una válvula automática cierra el paso de inmediato para evitar que se inunde la casa.',
      options: [
        {
          id: 'a',
          label: 'La resistencia bajó casi a cero (cortocircuito), la corriente se disparó peligrosamente y la pastilla abrió el circuito para evitar un incendio.',
          correct: true,
          feedback: '¡Excelente! Al tocarse los cables sin carga de por medio, R tiende a 0 Ω y la corriente (I = V / R) se dispara violentamente. La pastilla actuó como guardaespaldas abriendo el circuito.'
        },
        {
          id: 'b',
          label: 'La resistencia subió al infinito y la pastilla se apagó por falta de electricidad.',
          correct: false,
          feedback: 'Si la resistencia fuera infinita no habría corriente ni chispa. La chispa y el disparo de la pastilla suceden exactamente por lo contrario: resistencia casi nula y exceso violento de corriente.'
        },
        {
          id: 'c',
          label: 'La pastilla está defectuosa y conviene amarrarla con cinta para que no vuelva a bajarse.',
          correct: false,
          feedback: '¡Jamás hagas eso! La pastilla salvó tu casa de un sobrecalentamiento o incendio. Siempre desconecta la extensión dañada antes de subir la pastilla.'
        }
      ],
      simPreset: {
        voltage: 20,
        resistance: 3,
        switchOn: true,
        viewMode: 'electric',
        note: 'Comprobación del Reto 4: observa cómo una resistencia muy baja (3 Ω) con 20 V dispara la potencia sobre los 25 W y activa la alerta de seguridad.'
      }
    },
    {
      id: 'reto-5-tierra',
      number: 5,
      conceptId: 'puesta-a-tierra',
      tag: 'Seguridad · Puesta a Tierra',
      emoji: '🌍',
      scenario: 'El enchufe de tu microondas metálico tiene 3 patas (dos planas y una tercera pata redonda abajo), pero el contacto de la pared solo tiene 2 ranuras. ¿Para qué sirve esa tercera pata?',
      hintAnalogy: '💧 Es la coladera de emergencia en el piso del baño: en uso normal no lleva agua, pero si se rompe una manguera desvía la fuga de inmediato hacia afuera.',
      options: [
        {
          id: 'a',
          label: 'Es solo un soporte mecánico para que el enchufe no se caiga; se puede cortar con pinzas sin riesgo.',
          correct: false,
          feedback: '¡Peligro! Nunca cortes la tercera pata. No es decorativa ni solo mecánica: es una conexión eléctrica vital de seguridad.'
        },
        {
          id: 'b',
          label: 'Sirve para duplicar el voltaje del microondas y calentar la comida al doble de velocidad.',
          correct: false,
          feedback: 'En operación normal no circula corriente por la tierra física y tampoco aumenta el voltaje del aparato.'
        },
        {
          id: 'c',
          label: 'Es la Puesta a Tierra: ofrece un camino de bajísima resistencia hacia el suelo para desviar corrientes de fuga y evitar que sufras una descarga al tocar el metal.',
          correct: true,
          feedback: '¡Dominado! La tercera pata conecta la carcasa metálica con el suelo físico. Si un cable interno se suelta, la electricidad escapa a tierra y dispara la protección en lugar de pasar por tu cuerpo.'
        }
      ],
      simPreset: {
        voltage: 9,
        resistance: 18,
        switchOn: true,
        viewMode: 'electric',
        note: 'Comprobación del Reto 5: observa el símbolo de Tierra Física (⏚) en la parte inferior del circuito y revisa su hint.'
      }
    }
  ];

  global.VoltioFacil = global.VoltioFacil || {};
  global.VoltioFacil.CHALLENGES = CHALLENGES;
})(window);
