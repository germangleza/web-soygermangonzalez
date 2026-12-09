/**
 * Landing «Consultoría e implementación de IA» (/ia-para-empresas).
 * Copy aprobado por Germán (docs/copy-ia-para-empresas.md, v2 con etapas). No prometer resultados ni inventar casos o cifras.
 * La ejecución de diagnóstico, implementación y operación es powered by Life Agent AI.
 */

export const IA_PATH = '/ia-para-empresas';
export const LIFE_AGENT = { name: 'Life Agent AI', url: 'https://lifeagent.mx' };

/** Índice del hero: las 4 etapas con su ancla y duración. */
export const IA_STAGES_NAV = [
  { num: '01', title: 'Diagnóstico', time: '4 semanas', href: '#diagnostico' },
  { num: '02', title: 'Oportunidades', time: 'Dentro del diagnóstico', href: '#oportunidades' },
  { num: '03', title: 'Implementación', time: 'Desde 2 semanas', href: '#implementacion' },
  { num: '04', title: 'Operación', time: 'Cada mes', href: '#operacion' },
];

export const IA_PROBLEMS = [
  'Se empieza por la herramienta y no por el problema.',
  'Se automatiza un proceso que ya funcionaba mal, y ahora falla más rápido.',
  'Se arma un agente para todo y el equipo no lo usa.',
  'Nadie midió cómo estaba antes, así que nadie sabe si funcionó.',
];

/** Etapa 01 · Diagnóstico */
export const IA_AUDIT_STEPS = [
  { title: 'Áreas', text: 'Ventas, atención, operación, administración: quién hace qué y con qué sistemas.' },
  { title: 'Flujos', text: 'Cómo pasa el trabajo de punta a punta: desde que llega un cliente hasta que paga.' },
  { title: 'Tareas', text: 'Partimos cada flujo en tareas, con cuántas veces pasan y cuánto tiempo toman. No se automatizan puestos, se automatizan tareas.' },
];

export const IA_SIGNALS = [
  { title: 'Lo mismo, muchas veces al día.', text: 'Una tarea corta que se repite una y otra vez.' },
  { title: 'Información regada.', text: 'Para contestar algo simple hay que abrir tres pantallas.' },
  { title: 'Copiar y pegar entre sistemas.', text: 'El mismo dato se escribe a mano en dos o tres lugares.' },
  { title: 'Decisiones atoradas.', text: 'Todo espera una aprobación que ya tiene una regla clara.' },
  { title: 'Ventas que se escapan.', text: 'Mensajes, citas o cotizaciones sin respuesta o sin seguimiento.' },
  { title: 'Todo depende de una persona.', text: 'Si falta, eso se detiene.' },
  { title: 'Ya no te da el equipo.', text: 'Para atender más tendrías que contratar, aunque el trabajo sea repetitivo.' },
];

/** Etapa 02 · Oportunidades */
export const IA_CRITERIA = [
  { title: 'Impacto en tu negocio', text: 'Cuánta utilidad, capacidad o tranquilidad te da.', weight: 40, note: 'Pesa el doble' },
  { title: 'Qué tan listo está tu negocio', text: 'Si el proceso está claro y los datos existen.', weight: 20 },
  { title: 'Qué tan fácil es construirla', text: 'Y mantenerla funcionando.', weight: 20 },
  { title: 'En cuánto tiempo se usa', text: 'Hasta que tu equipo la usa de verdad.', weight: 20 },
];

export const IA_QUADRANTS = [
  { title: 'Victoria rápida', text: 'Impacto alto, fácil. Va primero.', tone: 'lime' },
  { title: 'Proyecto estratégico', text: 'Impacto alto, difícil. Vale la pena, con más planeación.', tone: 'sky' },
  { title: 'Mejora menor', text: 'Impacto bajo, fácil. Solo si es barata.', tone: 'plain' },
  { title: 'Evitar', text: 'Impacto bajo, difícil. Se descarta a tiempo.', tone: 'coral' },
];

export const IA_RULES = [
  { title: 'El riesgo se decide aparte.', text: 'Que algo sea rentable no significa que deba operar solo. Lo que habla con tus clientes o mueve dinero lleva aprobación de una persona.' },
  { title: 'Números honestos.', text: 'Cada cifra dice si está medida o estimada, y se calcula en el escenario conservador. Horas liberadas no son dinero ahorrado; te lo digo así.' },
  { title: 'A veces la respuesta no es IA.', text: 'Si una automatización simple o cambiar el proceso resuelve mejor, eso es lo que te propongo.' },
];

/** Etapa 03 · Implementación */
export const IA_BUILD_OPTIONS = [
  { when: 'Tiene una regla clara: si pasa esto, se hace aquello', what: 'Automatización simple', example: 'Mandar el recordatorio de una cita 24 horas antes.' },
  { when: 'Hay que entender, resumir o redactar', what: 'Una habilidad de IA dentro de un flujo', example: 'Leer un mensaje y clasificar qué quiere el cliente.' },
  { when: 'Hay que conversar y actuar en varios pasos', what: 'Un agente de IA', example: 'Atender por WhatsApp, resolver dudas y agendar.' },
  { when: 'Ninguna herramienta resuelve tu caso', what: 'Software a la medida', example: 'Un panel propio sobre tus datos.' },
  { when: 'Requiere criterio, trato o responsabilidad', what: 'Una persona', example: 'Aprobar un descuento fuera de política.' },
];

/** Etapa 04 · Operación */
export const IA_OPERATION = [
  { title: 'Resultados contra la línea base', text: 'Con el mismo método cada mes, contra cómo estaba antes y contra lo que se proyectó.' },
  { title: 'Lo aprendido mejora lo que ya opera', text: 'Las reglas aprobadas se actualizan en la base de conocimiento y todas las soluciones las leen de ahí.' },
  { title: 'La siguiente oportunidad de la lista', text: 'Sin empezar de cero: cada solución nueva aprovecha lo que ya está construido.' },
];

/** Resumen: etapa → duración → entregable. */
export const IA_DELIVERABLES = [
  { num: '01', stage: 'Diagnóstico', time: '4 semanas', deliverable: 'Diagnóstico de tu operación: dónde se pierden tiempo, dinero y ventas, y por qué.' },
  { num: '02', stage: 'Oportunidades', time: 'Dentro del diagnóstico', deliverable: 'Mapa de oportunidades con su valor, su riesgo y su orden, más un plan por fases.' },
  { num: '03', stage: 'Implementación', time: 'Desde 2 semanas', deliverable: 'Solución en operación, probada con un piloto, y la base de conocimiento de tu negocio.' },
  { num: '04', stage: 'Operación', time: 'Cada mes', deliverable: 'Reporte de resultados y la siguiente prioridad lista para construir.' },
];

export const IA_FOR = [
  'Tienes un negocio en marcha y tu equipo ya no da para atender todo.',
  'Te llegan más mensajes, citas o cotizaciones de las que alcanzas a seguir.',
  'Quieres usar IA, pero donde realmente mueva un número.',
  'Ya probaste alguna herramienta y no la terminaron usando.',
];

export const IA_NOT_FOR = [
  'Buscas instalar un chatbot sin revisar cómo funciona hoy tu negocio.',
  'Quieres resultados garantizados sin un piloto antes.',
  'Buscas la herramienta más barata, sin estrategia detrás.',
];

export const IA_FAQS = [
  { question: '¿Necesito saber de IA para trabajar contigo?', answer: 'No. Tú conoces tu negocio; yo lo traduzco en qué conviene construir. El lenguaje técnico queda de nuestro lado.' },
  { question: '¿Siempre terminan en un agente de IA?', answer: 'No. A veces lo que más vale es una automatización simple o cambiar cómo se hace un proceso. Si no hace falta IA, te lo digo.' },
  { question: '¿Cuánto tarda?', answer: 'El diagnóstico, con el mapa de oportunidades, toma 4 semanas. La implementación va desde 2 semanas, según lo que se construya. Después seguimos cada mes.' },
  { question: '¿Tengo que pasar por el diagnóstico?', answer: 'Si ya tienes claro el problema y tu proceso está ordenado, podemos ir directo a implementar. Si no, el diagnóstico te ahorra construir algo que no necesitabas.' },
  { question: '¿Quién hace el trabajo?', answer: 'Yo dirijo y soy tu único interlocutor. El diagnóstico, la implementación y la operación son powered by Life Agent AI, la empresa de IA que cofundé.' },
  { question: '¿Cómo cobras?', answer: 'Por etapa, con entregables definidos desde el inicio. Después muchos clientes pasan a una iguala mensual para seguir midiendo y construyendo.' },
  { question: '¿Qué pasa con mis datos?', answer: 'Trabajamos con el acceso mínimo necesario y las contraseñas se quedan en tus sistemas. Lo que habla con tus clientes o toca dinero lleva aprobación de una persona.' },
  { question: '¿Y si ya tengo herramientas de IA funcionando?', answer: 'Mejor. Primero medimos cuánto te están dando; después decidimos qué sigue.' },
  { question: '¿Trabajas fuera de mi ciudad?', answer: 'Sí. Trabajo con negocios en cualquier parte de México.' },
];
