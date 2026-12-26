/* ==========================================================================
   VoltioFácil — Banco Normativo CONOCER (EC0050 · EC0019 · EC0301 · EC0336)
   Plan General, Carta Descriptiva, Manuales, Evaluaciones y Recursos de Tutoría
   ========================================================================== */
(function (global) {
  'use strict';

  const CONOCER = {
    standards: [
      {
        code: 'EC0050',
        ntcl: 'NUGCH003.01',
        title: 'Diseño de cursos de capacitación para ser impartidos mediante Internet',
        elements: [
          'E0145 · Planear cursos de capacitación para ser impartidos mediante Internet',
          'E0146 · Desarrollar contenidos de cursos de capacitación para ser impartidos mediante Internet',
          'E0147 · Diseñar instrumentos de evaluación (Diagnóstica, Formativa, Final aleatoria y Satisfacción)'
        ]
      },
      {
        code: 'EC0019',
        ntcl: 'NURUR005.01',
        title: 'Tutoría de cursos de formación en línea',
        elements: [
          'E0272 · Orientar sobre la estructura y manejo de la plataforma virtual',
          'E0273 · Facilitar el desarrollo de capacidades, estudio independiente y reglas de comunicación',
          'E0274 · Evaluar el desempeño, emitir dictamen y generar el Informe Final de Tutoría'
        ]
      },
      {
        code: 'EC0301',
        ntcl: 'EC0301',
        title: 'Diseño de cursos de formación del capital humano de manera presencial grupal, sus instrumentos de evaluación y manuales',
        elements: [
          'E1023 · Diseñar cursos (Carta Descriptiva, momentos, técnicas instruccionales y grupales)',
          'E1024 · Diseñar instrumentos de evaluación, claves de respuesta y encuesta de satisfacción',
          'E1025 · Diseñar Manual del Participante y Manual del Instructor con fuentes normativas'
        ]
      },
      {
        code: 'EC0336',
        ntcl: 'EC0336',
        title: 'Tutoría de cursos y diplomados en línea',
        elements: [
          'E1132 · Utilizar herramientas de búsqueda, colaboración (Foro, Wiki, Blog) y comunicación (Chat, Correo)',
          'E1133 · Utilizar la plataforma, orientar software/periféricos y generar el Informe de Actividades de Asesoría'
        ]
      }
    ],

    // ========================================================================
    // PLAN GENERAL DEL CURSO (EC0050 E0145 + EC0301 E1023)
    // ========================================================================
    coursePlan: {
      courseName: 'VoltioFácil: Fundamentos Prácticos de Electricidad Básica y Seguridad en el Hogar',
      targetAudience: 'Estudiantes de nivel medio superior, técnicos en formación y público principiante desde cero sin conocimientos previos de ingeniería eléctrica.',
      calendarTime: '4 semanas calendario en línea (8 horas totales de formación).',
      connectivityAvg: '2 horas semanales de conexión a Internet (sesiones flexibles de 30 minutos).',
      activityAvg: '1.5 horas semanales de práctica en el simulador, lecturas duales y resolución de evaluaciones.',
      modality: 'En línea (Autodidacta con Tutoría asíncrona/síncrona) y adaptable a modalidad Mixta o Presencial Grupal (EC0301).',
      accreditation: 'Acreditación con calificación mínima de 80/100 (20% dominio de 10 conceptos + 30% evaluación formativa/micro-retos + 40% evaluación final sumativa con ≥80% + 10% confirmación de encuadre EC0019 y evaluación de satisfacción).',
      techInfrastructure: {
        hardware: 'Computadora, laptop, tablet o teléfono inteligente (mín. 2 GB RAM) con pantalla táctil o ratón y teclado.',
        software: 'Navegador web actualizado (Chrome, Edge, Firefox o Safari) con soporte HTML5, SVG y JavaScript; lector/impresor PDF para manuales y constancia.',
        connectivity: 'Conexión estable a Internet (mín. 3 Mbps) para acceso a la plataforma en Vercel y envío de evidencias; modo local soportado para práctica offline.',
        services: 'Soporte técnico vía correo/chat de tutoría y respaldo de avances en el navegador y Firebase.'
      },
      humanRequirements: {
        ratio: '1 tutor en línea por cada 20 a 25 participantes.',
        responseTime: 'Tiempo máximo de respuesta del tutor: 24 horas hábiles en foro, chat y correo electrónico.',
        experts: '1 Experto en contenidos (Ingeniería Eléctrica y divulgación científica) y 1 Experto en tecnología educativa / diseño instruccional.'
      },
      entryRequirements: {
        knowledge: 'Lectura comprensiva básica y operaciones aritméticas elementales (multiplicación y división). No se requiere experiencia previa en electricidad.',
        skills: 'Navegación básica en Internet, uso de clic/toque, controles deslizantes y manejo elemental de correo electrónico.',
        techAccess: 'Contar con dispositivo con navegador actualizado, cuenta de acceso confirmada en la plataforma y acceso a Internet.'
      },
      didacticApproach: {
        summary: 'Enfoque constructivista-cognitivista apoyado en aprendizaje situado y educación de adultos (andragogía): parte de objetos reales del hogar y analogías hidráulicas antes de formalizar ecuaciones.',
        theories: [
          { name: 'Conductismo', application: 'Retroalimentación inmediata en micro-retos, simulador con alerta térmica/fusible y refuerzo visual en cada respuesta.' },
          { name: 'Cognitivismo', application: 'Andamiaje en 3 capas (definición, analogía de agua/tráfico, ejemplo del hogar) y Motor Universal de Hints que reduce la carga cognitiva.' },
          { name: 'Constructivismo', application: 'Laboratorio interactivo de Ley de Ohm donde el participante manipula V y R y construye su propio entendimiento por descubrimiento.' },
          { name: 'Humanismo', application: 'Ritmo respetuoso sin juicios punitivos en diagnóstico, tono empático, accesibilidad y autonomía del participante.' }
        ],
        andragogy: [
          'Necesidad de saber: conecta cada concepto con recibos de luz, cargadores, pastillas y electrodomésticos reales.',
          'Disposición para aprender: secuencia ordenada de lo simple a lo complejo con acceso inmediato al simulador.',
          'Motivación para aprender: micro-retos cotidianos, indicador visual de progreso y dictamen inmediato.',
          'Recuperación de la experiencia: parte de intuiciones previas con agua, tuberías y tráfico vehicular.',
          'Desaprendizaje: corrige mitos comunes (ej. "circuito abierto = encendido" o "cortar la tercera pata no pasa nada").',
          'Aplicación práctica en la vida real: prevención de sobrecargas, cortocircuitos y choques eléctricos en el hogar.'
        ]
      }
    },

    // ========================================================================
    // OBJETIVOS NORMATIVOS (Sujeto + Conducta + Condición + Criterio)
    // ========================================================================
    objectives: {
      general: {
        text: 'Al finalizar el curso de 8 horas en la plataforma interactiva VoltioFácil, el participante explicará los 10 conceptos fundamentales de electricidad básica, calculará corriente y potencia aplicando la Ley de Ohm en el simulador en vivo y resolverá situaciones reales de seguridad doméstica con al menos 80% de exactitud.',
        subject: 'El participante (principiante desde cero)',
        behavior: 'Explicará los 10 conceptos básicos, calculará V, I, R y P y aplicará criterios de seguridad eléctrica doméstica',
        condition: 'Mediante tarjetas duales (eléctrico/hidráulico), simulador SVG interactivo y evaluaciones en línea en VoltioFácil',
        criteria: 'Al término de las 8 horas (4 semanas), logrando mínimo 80% de precisión en las evaluaciones formativa y final.'
      },
      particulars: [
        {
          unit: 'Unidad 1 · Fundamentos de la Electricidad',
          level: 'Comprensión y Aplicación (Dominio Cognitivo)',
          text: 'Al concluir la Unidad 1, el participante diferenciará Voltaje, Corriente, Resistencia y Potencia y calculará magnitudes con la Ley de Ohm usando el laboratorio virtual con al menos 80% de aciertos.',
          topics: ['1. Voltaje (V)', '2. Corriente Eléctrica (A)', '3. Resistencia Eléctrica (Ω)', '4. Potencia Eléctrica (W)', '5. Ley de Ohm (V = I·R)']
        },
        {
          unit: 'Unidad 2 · Comportamiento de los Circuitos',
          level: 'Análisis y Aplicación (Dominios Cognitivo y Psicomotriz)',
          text: 'Al concluir la Unidad 2, el participante distinguirá circuitos abiertos/cerrados, conexiones serie/paralelo y corriente directa/alterna manipulando el interruptor y el comparador cotidiano con precisión verificada.',
          topics: ['6. Circuito Abierto vs. Cerrado', '7. Serie vs. Paralelo', '8. Corriente Directa (CD) vs. Alterna (CA)']
        },
        {
          unit: 'Unidad 3 · Seguridad Eléctrica en el Hogar',
          level: 'Aplicación y Valoración (Dominios Cognitivo y Afectivo)',
          text: 'Al concluir la Unidad 3, el participante identificará riesgos de cortocircuito/sobrecarga, observará la actuación del fusible tras 1 segundo y justificará el uso de la puesta a tierra resolviendo el 100% de los casos de seguridad doméstica.',
          topics: ['9. Cortocircuito, Sobrecarga y Fusible', '10. Puesta a Tierra (Tierra Física)']
        }
      ],
      specifics: [
        'Identificar el símbolo, la unidad SI y la analogía hidráulica de Voltaje, Corriente, Resistencia y Potencia.',
        'Operar los deslizadores de Voltaje (0–24 V) y Resistencia (1–100 Ω) comprobando en tiempo real I = V/R y P = V·I.',
        'Abrir y cerrar el circuito mediante el interruptor para verificar que un camino abierto produce I = 0.00 A.',
        'Contrastar la operación independiente de los contactos domésticos en paralelo frente a una conexión en serie.',
        'Reconocer la función protectora del fusible/pastilla ante sobrecargas (>25 W durante 1 s) y de la tercera pata de puesta a tierra.'
      ]
    },

    // ========================================================================
    // CALENDARIO DE ACTIVIDADES (EC0050 + EC0019)
    // ========================================================================
    calendar: [
      { week: 'Semana 1 (2 h)', moment: 'Encuadre e Inicio', activities: 'Confirmación de acceso y Guía (EC0019), Evaluación Diagnóstica (5 min), estudio de Unidad 1 (Voltaje, Corriente, Resistencia).', deliverable: 'Confirmación registrada + Diagnóstico completado', medium: 'Web interactiva VoltioFácil' },
      { week: 'Semana 2 (2 h)', moment: 'Desarrollo I', activities: 'Potencia Eléctrica y Ley de Ohm; práctica guiada en el Laboratorio (Modo Eléctrico y Modo Agua) con presets Pila AA, USB y Auto 12 V.', deliverable: 'Conceptos 1–5 dominados + Práctica en Simulador', medium: 'Simulador SVG + Comparador' },
      { week: 'Semana 3 (2 h)', moment: 'Desarrollo II', activities: 'Unidad 2 (Abierto/Cerrado, Serie/Paralelo, CD/CA) y Unidad 3 (Cortocircuito, disparo de fusible a 1 s y Puesta a Tierra); participación en Foro/Wiki.', deliverable: 'Conceptos 6–10 dominados + Aporte en Foro/Wiki', medium: 'Tarjetas Duales + Espacios EC0336' },
      { week: 'Semana 4 (2 h)', moment: 'Cierre y Evaluación', activities: 'Evaluación Formativa (5 Micro-Retos, máx. 3 intentos), Evaluación Final Sumativa aleatoria (15 min, máx. 2 intentos) y Evaluación de Satisfacción.', deliverable: 'Dictamen de Acreditación + Expediente JSON/PDF', medium: 'Centro de Evaluaciones EC0050' }
    ],

    // ========================================================================
    // TÉCNICAS DE ESTUDIO INDEPENDIENTE Y REGLAS DE COMUNICACIÓN (EC0019)
    // ========================================================================
    studyTechniques: [
      { title: '1. Regla de las 3 Capas', detail: 'Lee primero la Analogía de Agua (Modo Vida Diaria), luego la Definición Eléctrica y finalmente ubica el ejemplo en tu casa.' },
      { title: '2. Experimentación Activa (Aprender Tocando)', detail: 'Cada vez que estudies una fórmula, abre el Simulador y predice qué pasará antes de mover los deslizadores de V y R.' },
      { title: '3. Bloques Pomodoro de 25 minutos', detail: 'Estudia 2 conceptos por sesión, descansa 5 minutos y anota en la Wiki una explicación con tus propias palabras.' },
      { title: '4. Uso del Modo Rayos X (Hints)', detail: 'Activa el botón Modo Hints siempre que veas un símbolo (V, A, Ω, W, ⏚) o botón nuevo para reforzar la memoria visual.' }
    ],
    communicationRules: [
      'Respeto y cordialidad (netiqueta): redacta tus dudas con claridad, saludo amable y sin uso excesivo de mayúsculas.',
      'Compromiso de corresponsabilidad: confirma la recepción de la guía, atiende las fechas del calendario y avisa al tutor ante cualquier desfasamiento.',
      'Medios oficiales: utiliza el Foro para dudas temáticas grupales, el Chat para orientación rápida y el Correo para envío de evidencias.',
      'Tiempos de respuesta: el tutor responde en un máximo de 24 horas hábiles y brinda retroalimentación orientada a la mejora continua.'
    ],

    // ========================================================================
    // FUENTES DE CONSULTA NORMATIVAS (Autor, Año/Acceso, Título, Editorial/URL, País)
    // ========================================================================
    sources: [
      { author: 'Boylestad, R. L.', year: '2017', title: 'Introducción al Análisis de Circuitos (13.ª ed.)', publisherOrUrl: 'Pearson Educación', country: 'México' },
      { author: 'Alexander, C. K. & Sadiku, M. N. O.', year: '2018', title: 'Fundamentos de Circuitos Eléctricos (6.ª ed.)', publisherOrUrl: 'McGraw-Hill Interamericana', country: 'México' },
      { author: 'Secretaría de Energía (SENER)', year: '2012 (Acceso: 2026)', title: 'Norma Oficial Mexicana NOM-001-SEDE-2012, Instalaciones Eléctricas (utilización)', publisherOrUrl: 'https://www.dof.gob.mx', country: 'México' },
      { author: 'CONOCER (SEP)', year: '2008–2013 (Acceso: 2026)', title: 'Estándares de Competencia EC0050, EC0019, EC0301 y EC0336 (RENEC)', publisherOrUrl: 'https://conocer.gob.mx', country: 'México' },
      { author: 'University of Colorado Boulder (PhET)', year: '2026 (Acceso: 2026)', title: 'Kit de Construcción de Circuitos: CD — Laboratorio Virtual de Electricidad', publisherOrUrl: 'https://phet.colorado.edu/es/', country: 'Estados Unidos' }
    ],

    // ========================================================================
    // CARTA DESCRIPTIVA (EC0301 E1023)
    // ========================================================================
    cartaDescriptiva: [
      {
        moment: '1. Encuadre',
        duration: '45 min',
        objective: 'Establecer reglas de operación, expectativas, objetivos y manejo seguro de la plataforma VoltioFácil.',
        topics: 'Presentación del curso, objetivos, calendario, criterios de acreditación y Motor Universal de Hints.',
        instTech: 'Expositiva',
        groupTech: 'Rompehielo ("¿Qué aparato de tu casa no podrías dejar de usar hoy?")',
        activities: 'Bienvenida, exploración guiada del botón Modo Hints, registro de perfil y confirmación de acceso EC0019.',
        evaluation: 'Diagnóstica (Cuestionario inicial de 5 reactivos, 0% peso punitivo).',
        materials: 'Plataforma web VoltioFácil, Guía del Usuario, pantalla/proyector o navegador.'
      },
      {
        moment: '2. Inicio (Unidad 1)',
        duration: '150 min',
        objective: 'Comprender Voltaje, Corriente, Resistencia, Potencia y Ley de Ohm mediante analogía hidráulica y simulación.',
        topics: 'Voltaje (V), Corriente (A), Resistencia (Ω), Potencia (W) y Ley de Ohm (V = I·R; P = V·I).',
        instTech: 'Expositiva + Demostración / Ejecución',
        groupTech: 'Diálogo / Discusión guiada (Manguera de agua vs. cable eléctrico)',
        activities: 'Alternancia entre Vista Eléctrica y Vista Vida Diaria en las tarjetas 1–5; práctica en vivo en el Simulador con presets Pila AA, USB y Auto 12 V.',
        evaluation: 'Formativa (Observación de cálculos en multímetro y Micro-Reto 1).',
        materials: 'Tarjetas duales interactivas, Comparador Cotidiano y Simulador SVG de Ley de Ohm.'
      },
      {
        moment: '3. Desarrollo (Unidades 2 y 3)',
        duration: '180 min',
        objective: 'Analizar circuitos abiertos/cerrados, serie/paralelo, CD/CA y medidas críticas de seguridad eléctrica.',
        topics: 'Circuito abierto/cerrado, Serie vs. Paralelo, CD vs. CA, Cortocircuito, Fusible (corte tras 1 s >25 W) y Puesta a Tierra.',
        instTech: 'Demostración / Ejecución + Diálogo / Discusión',
        groupTech: 'Energetizante ("Detectives de riesgos eléctricos en el hogar")',
        activities: 'Pruebas con interruptor ON/OFF, provocación controlada de sobrecarga (>25 W) para ver abrir el fusible tras 1 s y restablecimiento seguro; debate en Foro y glosario en Wiki.',
        evaluation: 'Formativa (5 Micro-Retos Prácticos, máx. 3 intentos, valor 30% + participación en Foro/Wiki).',
        materials: 'Simulador con protección de fusible, Foro, Chat, Wiki y Manual del Participante.'
      },
      {
        moment: '4. Cierre y Evaluación',
        duration: '105 min',
        objective: 'Integrar aprendizajes, acreditar la competencia y recabar realimentación de satisfacción.',
        topics: 'Síntesis integral, Evaluación Final Aleatoria, Dictamen de Evaluación y Encuesta de Satisfacción.',
        instTech: 'Diálogo / Discusión (Síntesis y conclusiones)',
        groupTech: 'Cierre ("Compromiso de seguridad eléctrica en mi hogar")',
        activities: 'Resolución de Evaluación Final (10 reactivos aleatorios, 15 min, máx. 2 intentos), revisión de retroalimentación, llenado de Evaluación de Satisfacción y descarga de expediente.',
        evaluation: 'Sumativa (Evaluación Final 40%, acreditación ≥80%) + Evaluación de Satisfacción.',
        materials: 'Centro de Evaluaciones EC0050, Informe Final de Tutoría y constancia/expediente digital.'
      }
    ],

    // ========================================================================
    // EVALUACIÓN DIAGNÓSTICA (EC0050 E0147 · 5 reactivos · 5 min)
    // ========================================================================
    diagnosticQuestions: [
      {
        id: 'diag-1',
        topic: 'Voltaje',
        text: 'Cuando ves que una pila dice "1.5 V" y un cargador USB dice "5 V", ¿qué representa la letra V?',
        options: [
          { id: 'a', text: 'El Voltaje (la presión o empuje eléctrico disponible).' },
          { id: 'b', text: 'La velocidad en kilómetros por hora del cable.' },
          { id: 'c', text: 'El peso en gramos de la batería.' }
        ],
        correct: 'a',
        feedback: 'V significa Voltios (Voltaje): el "empuje" eléctrico, equivalente a la presión en una tubería de agua.'
      },
      {
        id: 'diag-2',
        topic: 'Circuito Abierto/Cerrado',
        text: '¿Por qué se apaga el foco de tu cuarto cuando pones el apagador en OFF?',
        options: [
          { id: 'a', text: 'Porque se acaba la electricidad de toda la calle.' },
          { id: 'b', text: 'Porque el apagador abre físicamente el camino e impide que circule la corriente.' },
          { id: 'c', text: 'Porque el foco absorbe toda la resistencia.' }
        ],
        correct: 'b',
        feedback: 'En OFF el interruptor abre el circuito; sin camino cerrado continuo, la corriente se detiene (0 A).'
      },
      {
        id: 'diag-3',
        topic: 'Resistencia',
        text: 'En la analogía de agua y tuberías, ¿a qué se parece una Resistencia eléctrica?',
        options: [
          { id: 'a', text: 'A una llave medio cerrada o estrechamiento que frena el chorro.' },
          { id: 'b', text: 'A la altura del tinaco en el techo.' },
          { id: 'c', text: 'A la cantidad de litros que caben en una cubeta.' }
        ],
        correct: 'a',
        feedback: 'La resistencia (Ω) frena el paso de los electrones igual que una válvula estrecha frena el agua.'
      },
      {
        id: 'diag-4',
        topic: 'Potencia',
        text: '¿Qué aparato del hogar suele consumir más energía (Watts) por minuto de uso?',
        options: [
          { id: 'a', text: 'Un foco LED de 9 W.' },
          { id: 'b', text: 'Un cargador de celular de 15 W.' },
          { id: 'c', text: 'Una secadora de cabello o plancha de 1500–1800 W.' }
        ],
        correct: 'c',
        feedback: 'Los aparatos que producen calor (planchas, secadoras, hornos) demandan muchos más Watts de potencia.'
      },
      {
        id: 'diag-5',
        topic: 'Seguridad',
        text: 'Si se bota la pastilla (breaker) de la luz al conectar una extensión dañada, ¿cuál es la acción segura?',
        options: [
          { id: 'a', text: 'Desconectar primero la extensión dañada antes de volver a subir la pastilla.' },
          { id: 'b', text: 'Sostener la pastilla con cinta adhesiva para que no vuelva a bajarse.' },
          { id: 'c', text: 'Tocar los cables pelados para enfriarlos.' }
        ],
        correct: 'a',
        feedback: 'La pastilla protegió tu hogar de un cortocircuito; siempre retira la falla antes de restablecer la protección.'
      }
    ],

    // ========================================================================
    // EVALUACIÓN FINAL SUMATIVA (BANCO DE 12 REACTIVOS PARA COMBINACIÓN ALEATORIA)
    // Se seleccionan 10 reactivos aleatorios por intento (10 pts c/u = 100 pts)
    // ========================================================================
    finalQuestionBank: [
      {
        id: 'fin-1',
        unit: 'Unidad 1 · Voltaje',
        weight: 10,
        text: '¿Qué magnitud eléctrica equivale a la presión de una bomba de agua y se mide en Voltios (V)?',
        options: [
          { id: 'a', text: 'Voltaje (diferencia de potencial).' },
          { id: 'b', text: 'Resistencia eléctrica.' },
          { id: 'c', text: 'Frecuencia alterna.' }
        ],
        correct: 'a',
        feedback: 'El voltaje (V) es la diferencia de potencial o empuje eléctrico por unidad de carga.'
      },
      {
        id: 'fin-2',
        unit: 'Unidad 1 · Corriente',
        weight: 10,
        text: '¿Qué mide la Corriente Eléctrica (I) expresada en Amperios (A)?',
        options: [
          { id: 'a', text: 'La oposición del cable al calentamiento.' },
          { id: 'b', text: 'La cantidad de carga eléctrica que pasa por un punto del cable cada segundo.' },
          { id: 'c', text: 'El tamaño físico de la batería.' }
        ],
        correct: 'b',
        feedback: 'La corriente (I, en Amperios) mide el flujo o caudal de carga por segundo.'
      },
      {
        id: 'fin-3',
        unit: 'Unidad 1 · Resistencia',
        weight: 10,
        text: 'Si aumentas el valor de la Resistencia (Ω) en un circuito manteniendo constante el Voltaje (V), ¿qué le ocurre a la Corriente (I)?',
        options: [
          { id: 'a', text: 'Aumenta proporcionalmente.' },
          { id: 'b', text: 'Disminuye porque la oposición al paso de los electrones es mayor.' },
          { id: 'c', text: 'Se vuelve alterna automáticamente.' }
        ],
        correct: 'b',
        feedback: 'Según I = V / R, al aumentar R el flujo de corriente disminuye.'
      },
      {
        id: 'fin-4',
        unit: 'Unidad 1 · Ley de Ohm',
        weight: 10,
        text: 'En el laboratorio de VoltioFácil conectas una batería de 12 V a una resistencia de 6 Ω con el interruptor en ON. ¿Cuál es la corriente I?',
        options: [
          { id: 'a', text: '0.50 A' },
          { id: 'b', text: '2.00 A' },
          { id: 'c', text: '72.0 A' }
        ],
        correct: 'b',
        feedback: 'Aplicando la Ley de Ohm: I = V / R = 12 V ÷ 6 Ω = 2.00 A.'
      },
      {
        id: 'fin-5',
        unit: 'Unidad 1 · Potencia',
        weight: 10,
        text: 'Un foco opera a 10 V y por él circula una corriente de 1.5 A. ¿Qué potencia eléctrica (P = V · I) está consumiendo?',
        options: [
          { id: 'a', text: '15.0 W' },
          { id: 'b', text: '6.67 W' },
          { id: 'c', text: '11.5 W' }
        ],
        correct: 'a',
        feedback: 'La potencia es P = V × I = 10 V × 1.5 A = 15.0 W.'
      },
      {
        id: 'fin-6',
        unit: 'Unidad 2 · Circuito Abierto',
        weight: 10,
        text: 'Una batería entrega 12 V, pero el interruptor está en posición OFF (abierto). ¿Qué lecturas mostrará un multímetro ideal?',
        options: [
          { id: 'a', text: 'Voltaje de fuente = 12 V y Corriente circulando = 0.00 A.' },
          { id: 'b', text: 'Voltaje = 0 V y Corriente = 12 A.' },
          { id: 'c', text: 'Potencia = 25 W constantes.' }
        ],
        correct: 'a',
        feedback: 'Aunque la fuente mantiene 12 V disponibles, un circuito abierto impide cualquier flujo (I = 0.00 A).'
      },
      {
        id: 'fin-7',
        unit: 'Unidad 2 · Serie vs. Paralelo',
        weight: 10,
        text: '¿Por qué los contactos eléctricos de una vivienda se conectan en PARALELO y no en serie?',
        options: [
          { id: 'a', text: 'Para que cada aparato reciba el mismo voltaje y opere de forma independiente aunque otro se apague.' },
          { id: 'b', text: 'Para que si falla un foco se apaguen inmediatamente todos los electrodomésticos.' },
          { id: 'c', text: 'Porque la corriente alterna no puede viajar en paralelo.' }
        ],
        correct: 'a',
        feedback: 'En paralelo cada rama tiene acceso independiente al voltaje principal de la casa.'
      },
      {
        id: 'fin-8',
        unit: 'Unidad 2 · CD vs. CA',
        weight: 10,
        text: '¿Cuál es la función principal del cargador ("cuadrito") de tu teléfono celular al enchufarlo en la pared?',
        options: [
          { id: 'a', text: 'Convertir la Corriente Alterna (CA) de alto voltaje del enchufe en Corriente Directa (CD) de bajo voltaje (ej. 5 V).' },
          { id: 'b', text: 'Convertir los Amperios en Ohmios.' },
          { id: 'c', text: 'Eliminar por completo el voltaje para que no pase corriente.' }
        ],
        correct: 'a',
        feedback: 'El enchufe entrega CA (120 V / 60 Hz) y el cargador la rectifica y regula a CD segura para la batería.'
      },
      {
        id: 'fin-9',
        unit: 'Unidad 3 · Cortocircuito',
        weight: 10,
        text: '¿Por qué un cortocircuito (dos cables pelados que se tocan directo) genera calor extremo y chispas?',
        options: [
          { id: 'a', text: 'Porque la resistencia tiende a cero (R → 0) y, por Ley de Ohm, la corriente se dispara violentamente.' },
          { id: 'b', text: 'Porque el voltaje cae a cero inmediatamente antes de tocarse.' },
          { id: 'c', text: 'Porque la resistencia aumenta a 1000 Ω.' }
        ],
        correct: 'a',
        feedback: 'Al dividir V entre una resistencia casi nula, la corriente (I = V / R) crece de forma peligrosa.'
      },
      {
        id: 'fin-10',
        unit: 'Unidad 3 · Fusible y Protección',
        weight: 10,
        text: 'En el simulador (y en tu hogar), ¿qué debes hacer DESPUÉS de que el fusible o la pastilla abre el circuito por una sobrecarga?',
        options: [
          { id: 'a', text: 'Corregir primero la sobrecarga (bajar voltaje, aumentar resistencia o desconectar el aparato dañado) y luego restablecer el fusible.' },
          { id: 'b', text: 'Restablecerlo repetidamente sin revisar la causa de la falla.' },
          { id: 'c', text: 'Quitar el fusible y puentearlo con un alambre grueso.' }
        ],
        correct: 'a',
        feedback: 'Si rearmas sin eliminar la sobrecarga, el fusible volverá a dispararse para proteger la instalación.'
      },
      {
        id: 'fin-11',
        unit: 'Unidad 3 · Puesta a Tierra',
        weight: 10,
        text: '¿Cómo protege a las personas la Puesta a Tierra (tercera pata redonda, símbolo ⏚) en una lavadora o microondas metálico?',
        options: [
          { id: 'a', text: 'Aumentando la resistencia del cable de alimentación.' },
          { id: 'b', text: 'Ofreciendo un camino de bajísima resistencia hacia el suelo físico para desviar cualquier corriente de fuga lejos de tu cuerpo.' },
          { id: 'c', text: 'Guardando electricidad sobrante como una batería de respaldo.' }
        ],
        correct: 'b',
        feedback: 'La corriente toma el camino más fácil hacia tierra (R_tierra ≪ R_cuerpo), evitando choques eléctricos.'
      },
      {
        id: 'fin-12',
        unit: 'Unidad 1 · Ley de Ohm (Cálculo)',
        weight: 10,
        text: 'Si un circuito tiene 18 V y circula una corriente segura de 0.90 A, ¿qué resistencia total R tiene el circuito?',
        options: [
          { id: 'a', text: '20 Ω' },
          { id: 'b', text: '16.2 Ω' },
          { id: 'c', text: '0.05 Ω' }
        ],
        correct: 'a',
        feedback: 'Despejando de V = I · R obtenemos R = V / I = 18 V ÷ 0.90 A = 20 Ω.'
      }
    ],

    // ========================================================================
    // EVALUACIÓN DE SATISFACCIÓN (EC0050 E0147 · EC0301 E1024)
    // ========================================================================
    satisfactionItems: [
      { id: 'sat_evento', dimension: 'Características del evento', prompt: 'La organización general, calendario y duración del curso en línea fueron claros y adecuados.' },
      { id: 'sat_objetivos', dimension: 'Objetivos y contenido', prompt: 'Los 10 conceptos, fórmulas y ejemplos del hogar cumplieron con los objetivos planteados.' },
      { id: 'sat_usabilidad', dimension: 'Usabilidad (Eficacia, Eficiencia y Satisfacción)', prompt: 'La navegación, los Hints en cada elemento y la vista móvil/escritorio resultaron intuitivos y fáciles de usar.' },
      { id: 'sat_comunicacion', dimension: 'Herramientas de comunicación', prompt: 'Los espacios de Foro, Chat, Wiki, Blog y guía de correo facilitaron la interacción y resolución de dudas.' },
      { id: 'sat_materiales', dimension: 'Materiales didácticos', prompt: 'El simulador interactivo (Eléctrico/Hidráulico + fusible), el comparador y los manuales fortalecieron mi aprendizaje.' },
      { id: 'sat_tutor', dimension: 'Desempeño del tutor / instructor', prompt: 'Las orientaciones, pistas cotidianas, retroalimentación y seguimiento del tutor fueron oportunos y claros.' }
    ],

    // ========================================================================
    // RECURSOS DE TUTORÍA, COLABORACIÓN, BÚSQUEDA Y SOFTWARE/PERIFÉRICOS (EC0336)
    // ========================================================================
    initialForumPosts: [
      {
        id: 'fp-seed-1',
        author: 'Tutor M.C. Manuel',
        role: 'Tutor EC0019/EC0336',
        topic: 'Bienvenida y analogías de casa',
        date: 'Inicio del curso',
        body: '¡Bienvenidos a VoltioFácil! Para romper el hielo: comparte qué aparato de tu casa te sorprende por su potencia (Watts) o qué analogía te ayudó más a entender Voltaje y Corriente.',
        tutorReply: 'Recuerda confirmar la recepción de esta orientación y revisar la pestaña Laboratorio para comprobar la Ley de Ohm en vivo.'
      }
    ],
    initialWikiEntries: [
      { id: 'wk-1', term: 'Voltaje (V)', definition: 'Empuje o presión eléctrica que impulsa a los electrones entre dos puntos; como la presión de una bomba de agua.', author: 'Tutor EC0336' },
      { id: 'wk-2', term: 'Fusible / Pastilla', definition: 'Elemento de seguridad que abre automáticamente el circuito ante una sobrecorriente o sobrecarga sostenida para evitar incendios.', author: 'Tutor EC0336' },
      { id: 'wk-3', term: 'Usabilidad (EC0050)', definition: 'Grado en que un curso en línea logra eficacia (cumple lo esperado), eficiencia (rapidez) y satisfacción (navegación agradable).', author: 'Tutor EC0336' }
    ],
    blogArticles: [
      {
        id: 'blog-1',
        title: '¿Por qué los aparatos que calientan disparan tu recibo de luz?',
        date: 'Semana 2 · Seguridad y Ahorro',
        summary: 'Una plancha de 1500 W consume en 1 hora lo mismo que 166 focos LED de 9 W encendidos simultáneamente. Revisa la etiqueta de Watts (W) detrás de tus electrodomésticos.'
      },
      {
        id: 'blog-2',
        title: 'Nunca cortes la tercera pata redonda de un enchufe',
        date: 'Semana 3 · Puesta a Tierra (⏚)',
        summary: 'Esa pata no lleva corriente en operación normal: es tu vía de escape hacia el suelo si un cable interno toca el gabinete metálico de tu lavadora o microondas.'
      }
    ],
    searchAndEmailGuide: {
      engines: [
        { name: 'Google Académico (Scholar)', tip: 'Úsalo para consultar libros y artículos verificados de ingeniería eléctrica y física.' },
        { name: 'PhET Colorado / MIT OpenCourseWare', tip: 'Simulaciones y apuntes universitarios gratuitos y confiables.' },
        { name: 'RENEC — CONOCER (conocer.gob.mx)', tip: 'Consulta gratuita y oficial de estándares de competencia en México.' }
      ],
      keywords: ['"Ley de Ohm" ejercicios resueltos filetype:pdf', 'seguridad electrica puesta a tierra NOM-001-SEDE', 'circuito serie paralelo diferencias hogar'],
      emailTips: [
        'Asunto claro: [VoltioFácil] Unidad X — Duda o Evidencia — Tu Nombre.',
        'Adjuntos ordenados: exporta tu expediente JSON o imprime tu constancia en PDF antes de adjuntarla.',
        'Revisión: verifica destinatario, revisa carpeta de spam y confirma la recepción de respuestas del tutor (EC0019).'
      ]
    },
    softwareAndPeripherals: {
      software: [
        { name: 'Navegador Web (Chrome, Edge, Firefox)', use: 'Ejecutar VoltioFácil, simulador SVG y evaluaciones en línea sin instalar software pesado.' },
        { name: 'Procesador de Textos (Docs / Word / LibreOffice)', use: 'Redactar reportes de laboratorio con tus observaciones de V, I, R y P.' },
        { name: 'Hoja de Cálculo (Sheets / Excel / Calc)', use: 'Crear tablas de Ley de Ohm (=V/R) y calcular el consumo mensual de tus aparatos en kWh.' },
        { name: 'Presentaciones y Multimedia (Imagen / Audio / Video)', use: 'Capturar pantallas del simulador (foco seguro vs. fusible disparado) para exposiciones escolares.' }
      ],
      peripherals: [
        { name: 'Ratón / Pantalla Táctil', tip: 'Desliza suavemente los controles de Voltaje y Resistencia; en pantallas táctiles activa el botón «Modo Hints» para inspeccionar sin errores.' },
        { name: 'Teclado Físico', tip: 'Usa Tab para moverte con Hints por teclado, H para alternar Modo Rayos X y Esc para cerrar ventanas o salir de inspección.' },
        { name: 'Impresora / Guardar como PDF', tip: 'Desde el Panel Docente puedes imprimir o guardar como PDF la Carta Descriptiva, los Manuales y el Informe Final de Tutoría.' },
        { name: 'Micrófono / Cámara / Audífonos', tip: 'Verifica permisos del navegador si participas en una asesoría sincrónica por videoconferencia; ante fallas, prueba desconectar/reconectar el puerto USB.' }
      ]
    }
  };

  global.VoltioFacil = global.VoltioFacil || {};
  global.VoltioFacil.CONOCER = CONOCER;
})(window);
