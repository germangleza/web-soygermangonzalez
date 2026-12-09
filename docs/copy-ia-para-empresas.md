# Copy · Consultoría e implementación de IA (borrador v2 para aprobar)

> Estado: **v3, construida** en `src/pages/ia-para-empresas.astro` (copy en `src/data/ia-empresas.ts`, que manda si difieren). 2026-12-09: «capítulos» → «etapas»; diagnóstico de 4 semanas; implementación desde 2 semanas; diagnóstico, implementación y operación *powered by Life Agent AI*.
> Ruta propuesta: `/ia-para-empresas`. Alternativa: `/consultoria-ia`.
> Base: el framework de consultoría de Germán (`german-consultoria-ia`) y los etapas de *The AI Operator Blueprint* (J. Vayron) que lo alimentan.
> Reglas del playbook: tuteo, frases cortas, primero el resultado del cliente, sin promesas garantizadas, sin cifras ni casos inventados.
> Lo marcado **[PENDIENTE]** necesita tu confirmación o un permiso antes de publicarse.

Contenido:

1. Cómo se alinea la landing con los etapas (nota interna, no se publica)
2. La landing completa, sección por sección
3. Cambios en la home (paso *Diseñar* y tu tarjeta)
4. Notas para construirla

---

## 1. Alineación con los etapas (interno)

La landing cuenta el método en el mismo orden que la serie y que el framework. Cada etapa de la página responde una pregunta del cliente.

| Etapa en la landing | Pregunta del cliente | De dónde sale | En el framework |
| --- | --- | --- | --- |
| **01 · Diagnóstico** | ¿Cómo funciona de verdad mi negocio y dónde pierde? | Ep. 02 *The AI Opportunity Matrix* §01–05 (auditar desde el negocio, departamentos → flujos → tareas, 7 señales, números, fugas de ingreso) | `01_Consultoria/03_Auditoria/` |
| **02 · Oportunidades** | ¿Qué conviene construir, cuánto vale y en qué orden? | Ep. 02 §06–11 (matriz ponderada, riesgo aparte, economía conservadora, cuándo no usar IA, dependencias y hoja de ruta) | `04_Estrategia/Matriz_Oportunidades/`, `Hoja_de_Ruta.md` |
| **03 · Implementación** | ¿Qué se construye y cómo, sin complicarlo? | Ep. 03 *The Automation Decision Framework* (anunciado: agente, skill, automatización, software a la medida o persona) · Introducción §3–5 (Segundo Cerebro, espacio de soluciones) · Ep. 02 §12 (piloto) | `02_Segundo_Cerebro/`, `03_Soluciones_IA/`, `06_Desempeno/Resultados_Piloto.md` |
| **04 · Operación y mejora** | ¿Funcionó? ¿Qué sigue? | Introducción §7–8 y §11 (números, ecosistema conectado, propiedad) · Ep. 02 §12 (ROI real vs. proyectado) | `06_Desempeno/`, revisión mensual |

> El Ep. 03 no ha salido. El etapa 03 de la landing usa lo que ya está en el framework y el anuncio del episodio. Cuando salga, se transcribe en la biblioteca y se ajusta esta sección si cambia algo.

Equivalencia con el método público del sitio: **Detectar** = Sesión de oportunidades · **Diseñar** = Diagnóstico + Oportunidades · **Construir** = Implementación (piloto) · **Crecer** = Operación y mejora.

---

## 2. La landing

### SEO

- **Title (≤ 60):** Consultoría e implementación de IA para empresas | Germán González
- **Description (≤ 160):** Diagnóstico de tu operación, oportunidades de IA priorizadas por lo que valen e implementación con piloto medible. Para negocios en México.
- **Keywords objetivo [PENDIENTE de investigación]:** consultoría de IA para empresas · implementación de IA · diagnóstico de IA · automatización de procesos con IA · agentes de IA para negocios México.

---

### S1 · Hero

**Eyebrow:** Consultoría e implementación de IA

**H1:** Primero entendemos tu negocio. Después construimos la IA que sí vale la pena.

**Lead:** Diagnóstico de tu operación, oportunidades priorizadas por lo que valen e implementación con un piloto medible. Un responsable de principio a fin.

**Fila de etapas (debajo del lead, como índice que baja a cada sección):**
01 Diagnóstico → 02 Oportunidades → 03 Implementación → 04 Operación

**Botones:**
- Agenda una llamada sin costo ↗︎ → `/llamada`
- Ver cómo trabajo ↓ → `#diagnostico`

---

### S2 · El problema

**Eyebrow:** Por qué la mayoría de los proyectos de IA no funcionan

**H2:** Construir un agente ya es fácil. Saber cuál vale la pena, no.

**Texto:** Hoy cualquiera puede contratar un chatbot o conectar ChatGPT a su negocio. El error más caro es construir algo que tu negocio no necesitaba.

**Lo que vemos seguido:**
- Se empieza por la herramienta y no por el problema.
- Se automatiza un proceso que ya funcionaba mal, y ahora falla más rápido.
- Se arma un agente para todo y el equipo no lo usa.
- Nadie midió cómo estaba antes, así que nadie sabe si funcionó.

**Cierre:** Por eso trabajo en orden: diagnóstico, oportunidades, implementación y medición.

---

### S3 · Etapa 01 · Diagnóstico (id `diagnostico`)

**Kicker:** Etapa 01

**H2:** Diagnóstico: cómo funciona de verdad tu negocio.

**Lead:** No te pregunto «¿dónde te ayudaría la IA?». Te pregunto dónde ganas y dónde pierdes dinero, qué le quita más tiempo a tu equipo, dónde se te van los clientes y qué depende de una sola persona.

**Cómo lo hacemos (3 pasos con ícono):**
1. **Áreas.** Ventas, atención, operación, administración: quién hace qué y con qué sistemas.
2. **Flujos.** Cómo pasa el trabajo de punta a punta: desde que llega un cliente hasta que paga.
3. **Tareas.** Partimos cada flujo en tareas, con cuántas veces pasan y cuánto tiempo toman. No se automatizan puestos, se automatizan tareas.

**Bloque «Las 7 señales que busco»** (tarjetas, estilo «¿Te suena?»):
1. **Lo mismo, muchas veces al día.** Una tarea corta que se repite una y otra vez.
2. **Información regada.** Para contestar algo simple hay que abrir tres pantallas.
3. **Copiar y pegar entre sistemas.** El mismo dato se escribe a mano en dos o tres lugares.
4. **Decisiones atoradas.** Todo espera una aprobación que ya tiene una regla clara.
5. **Ventas que se escapan.** Mensajes, citas o cotizaciones sin respuesta o sin seguimiento.
6. **Todo depende de una persona.** Si falta, eso se detiene.
7. **Ya no te da el equipo.** Para atender más tendrías que contratar, aunque el trabajo sea repetitivo.

**Remate:** Medimos con datos de tus sistemas, no con percepciones. Y buscamos primero las ventas que se escapan, antes que los ahorros chicos.

**Te llevas:** Diagnóstico de tu operación: dónde se pierden tiempo, dinero y ventas, y por qué.

---

### S4 · Etapa 02 · Oportunidades (id `oportunidades`)

**Kicker:** Etapa 02

**H2:** Oportunidades: qué conviene construir, cuánto vale y en qué orden.

**Lead:** Cada problema del diagnóstico se vuelve una oportunidad con su valor estimado. Luego se califican todas con los mismos criterios, para que las prioridades no cambien cada vez que sale una herramienta nueva.

**Bloque A · Los cuatro criterios** (barras con peso visual; el impacto se ve el doble de ancho):
- **Impacto en tu negocio** (pesa el doble): cuánta utilidad, capacidad o tranquilidad te da.
- **Qué tan listo está tu negocio:** si el proceso está claro y los datos existen.
- **Qué tan fácil es construirla y mantenerla.**
- **En cuánto tiempo tu equipo la usa de verdad.**

**Bloque B · El mapa** (matriz 2×2 visual):

| | Fácil | Difícil |
| --- | --- | --- |
| **Impacto alto** | **Victoria rápida:** va primero | **Proyecto estratégico:** vale la pena, con más planeación |
| **Impacto bajo** | **Mejora menor:** solo si es barata | **Evitar:** se descarta a tiempo |

**Bloque C · Tres reglas que no cambio:**
1. **El riesgo se decide aparte.** Que algo sea rentable no significa que deba operar solo. Lo que habla con tus clientes o mueve dinero lleva aprobación de una persona.
2. **Números honestos.** Cada cifra dice si está medida o estimada, y se calcula en el escenario conservador. Horas liberadas no son dinero ahorrado; te lo digo así.
3. **A veces la respuesta no es IA.** Si una automatización simple o cambiar el proceso resuelve mejor, eso es lo que te propongo.

**Bloque D · El orden importa:** Hay soluciones que abaratan las siguientes. Por eso el plan va por fases: primero las bases y las victorias rápidas, después lo que necesita más integración.

**Te llevas:** Mapa de oportunidades con su valor, su riesgo y su orden, más un plan por fases.

---

### S5 · Etapa 03 · Implementación (id `implementacion`)

**Kicker:** Etapa 03

**H2:** Implementación: la solución más simple que resuelve el problema.

**Lead:** Con la prioridad clara, decidimos qué construir. La meta no es la tecnología más impresionante: es la más simple y confiable que tu equipo va a usar.

**Bloque A · Qué construimos, según la tarea** (tabla o 5 tarjetas):

| Si la tarea… | Lo que conviene | Ejemplo |
| --- | --- | --- |
| Tiene una regla clara: si pasa esto, se hace aquello | **Automatización simple** | Mandar el recordatorio de una cita 24 horas antes |
| Hay que entender, resumir o redactar | **Una habilidad de IA** dentro de un flujo | Leer un mensaje y clasificar qué quiere el cliente |
| Hay que conversar y actuar en varios pasos | **Un agente de IA** | Atender por WhatsApp, resolver dudas y agendar |
| Ninguna herramienta resuelve tu caso | **Software a la medida** | Un panel propio sobre tus datos |
| Requiere criterio, trato o responsabilidad | **Una persona** | Aprobar un descuento fuera de política |

**Bloque B · El conocimiento de tu negocio, en un solo lugar.**
Antes de que un agente hable por ti, documentamos lo que tu negocio ya sabe: procesos, precios, respuestas aprobadas, políticas. Queda ordenado en una base de conocimiento que es tuya. Todas las soluciones la leen de ahí, así que una regla se cambia una vez y no en cinco agentes.

**Bloque C · Piloto antes de escalar.**
Cada solución se prueba primero con casos reales, con criterios de éxito acordados antes de empezar, y contando el tiempo que tu equipo pasa corrigiendo. Si funciona, se escala; si no, se ajusta o se detiene.

**Bloque D · Quién construye.** Yo dirijo; Life Agent AI construye agentes y automatizaciones; Maguey Studio se encarga de lo que toca a marketing, sitio web y visibilidad.

**Te llevas:** La primera solución funcionando y probada en un sprint de 2 a 4 semanas, más la base de conocimiento de tu negocio.

---

### S6 · Etapa 04 · Operación y mejora (id `operacion`)

**Kicker:** Etapa 04

**H2:** Operación: medir, mejorar y seguir con la siguiente.

**Lead:** Una proyección no vale nada hasta que se prueba. Cada mes comparamos lo que pasó contra cómo estaba antes y contra lo que se proyectó.

**Puntos:**
- **Resultados contra la línea base,** con el mismo método cada mes.
- **Lo que se aprende mejora lo que ya opera:** las reglas aprobadas se actualizan en la base de conocimiento.
- **Siguiente oportunidad de la lista,** sin empezar de cero: cada solución nueva aprovecha lo que ya está construido.

**Te llevas:** Reporte mensual de resultados y la siguiente prioridad lista para construir.

---

### S7 · Resumen de entregables (franja oscura, una línea por etapa)

**Eyebrow:** Lo que recibes

**H2:** Cuatro etapas, cuatro entregables claros.

| Etapa | Entregable |
| --- | --- |
| 01 Diagnóstico | Diagnóstico de tu operación |
| 02 Oportunidades | Mapa de oportunidades y plan por fases |
| 03 Implementación | Solución en operación + base de conocimiento de tu negocio |
| 04 Operación | Reporte mensual y siguiente prioridad |

**Nota bajo la tabla:** No todos los proyectos empiezan en el etapa 01. Si ya sabes qué necesitas, lo revisamos en la llamada y arrancamos donde tenga sentido.

---

### S8 · Cómo se contrata (alineado al modelo actual)

**Eyebrow:** Cómo trabajamos

**H2:** Empieza con una llamada. Avanza por sprints.

| Paso | Qué es | Etapas |
| --- | --- | --- |
| **Sesión de oportunidades** · sin costo | 20 minutos para conocer tu negocio. Sales con 2 o 3 prioridades | Adelanto del 01 |
| **Sprint de diagnóstico** | Diagnóstico y mapa de oportunidades con plan por fases | 01 y 02 |
| **Sprint de implementación** · 2 a 4 semanas | Primera solución construida y probada | 03 |
| **Mensual** | Medición, mejora y siguiente oportunidad | 04 |

**[PENDIENTE]** Confirmar si el diagnóstico es un sprint propio con precio o va dentro del primer sprint, cuánto dura, y si la llamada es de 20 minutos en todos los casos.

---

### S9 · Tu conocimiento es tuyo

**Eyebrow:** Sin amarres

**H2:** Lo que construimos se queda en tu negocio.

**Texto:** Tus procesos, tus reglas y tus datos quedan documentados y son tuyos. Si mañana cambias de herramienta, de proveedor o contratas a alguien interno, no empiezas de cero. Si sigues trabajando conmigo, que sea porque te sigo dando resultados, no porque dependes de mí.

---

### S10 · Soluciones que ya operan [PENDIENTE: permiso de Jarmar y decisión de mostrarlas]

**Eyebrow:** Ya probadas

**H2:** Algunas soluciones ya funcionan en negocios reales.

- **Agente de WhatsApp para prospectos de anuncios:** contesta al momento, a cualquier hora, y agenda la cita.
- **Respuesta a reseñas de Google:** las de 5 estrellas se contestan solas; las demás las aprueba una persona.
- **Blog para Google y la IA:** publica artículos pensados para que te encuentren y te recomienden.

**Cierre:** No te las vendo por estar en la lista. Primero confirmamos en el diagnóstico que tu negocio tiene ese problema.

> Sin cifras hasta tener resultados medidos. Mencionar Ópticas Jarmar solo con permiso y sin datos internos.

---

### S11 · Para quién es

**Sí es para ti si…**
- Tienes un negocio en marcha y tu equipo ya no da para atender todo.
- Te llegan más mensajes, citas o cotizaciones de las que alcanzas a seguir.
- Quieres usar IA, pero donde realmente mueva un número.
- Ya probaste alguna herramienta y no la terminaron usando.

**No es para ti si…**
- Buscas instalar un chatbot sin revisar cómo funciona hoy tu negocio.
- Quieres resultados garantizados sin un piloto antes.
- Buscas la herramienta más barata, sin estrategia detrás.

---

### S12 · Preguntas frecuentes (alimenta el schema FAQ)

**¿Necesito saber de IA para trabajar contigo?**
No. Tú conoces tu negocio; yo lo traduzco en qué conviene construir. El lenguaje técnico queda de nuestro lado.

**¿Siempre terminan en un agente de IA?**
No. A veces lo que más vale es una automatización simple o cambiar cómo se hace un proceso. Si no hace falta IA, te lo digo.

**¿Tengo que pasar por el diagnóstico?**
Si ya tienes claro el problema y tu proceso está ordenado, podemos ir directo a implementar. Si no, el diagnóstico te ahorra construir algo que no necesitabas.

**¿Cuánto tarda?**
La implementación va en sprints de 2 a 4 semanas. La duración del diagnóstico depende de cuántas áreas revisemos; se define en la propuesta. **[PENDIENTE]**

**¿Cómo cobras?**
Por sprint, con entregables definidos desde el inicio. Después muchos clientes pasan a una iguala mensual para seguir midiendo y construyendo.

**¿Qué pasa con mis datos?**
Trabajamos con el acceso mínimo necesario y las contraseñas se quedan en tus sistemas. Lo que habla con tus clientes o toca dinero lleva aprobación de una persona.

**¿Y si ya tengo herramientas de IA funcionando?**
Mejor. Primero medimos cuánto te están dando; después decidimos qué sigue.

**¿Trabajas fuera de mi ciudad?**
Sí. Trabajo con negocios en cualquier parte de México.

---

### S13 · CTA final (reutiliza `CTABanner`)

**Eyebrow:** Sesión de oportunidades

**Título:** Antes de contratar IA, revisemos dónde te conviene usarla.

**Texto:** En una llamada sin costo vemos tu negocio y te digo qué construiría primero, trabajemos juntos o no.

**Botones:** Agenda tu Sesión de oportunidades ↗︎ → `/llamada` · Prefiero escribirte → WhatsApp

---

## 3. Home (sin cambiar tu identidad)

### 3.1 Paso 02 · DISEÑAR (`METHOD` en `src/data/content.ts`)

Hoy: **Plan y propuesta** · *Definimos estrategia y priorizamos acciones.*

| Opción | Etiqueta | Texto |
| --- | --- | --- |
| **A (recomendada)** | Diagnóstico y plan | Revisamos tu operación tarea por tarea y decidimos qué conviene automatizar, con IA o sin ella, y qué va primero. |
| B | Diagnóstico y plan | Encontramos dónde se pierden tiempo y ventas, y priorizamos qué construir según lo que vale para tu negocio. |
| C (más corta) | Mapa de oportunidades | Qué automatizar, qué no, cuánto vale y en qué orden. |

### 3.2 Tu tarjeta del equipo (`HOME_TEAM[0]`)

- **Área:** Estrategia y crecimiento comercial (sin cambio)
- Diagnóstico de tu operación: dónde usar IA y cuánto vale *(antes: «Diagnóstico y prioridades»)*
- Sistemas comerciales: ventas, seguimiento y pricing
- Nuevas líneas, canales y alianzas
- Enlace al pie: **Consultoría e implementación de IA ↗︎** → `/ia-para-empresas`

---

## 4. Notas para construirla

- Página `src/pages/ia-para-empresas.astro`; copy en `src/data/ia-empresas.ts`. Agregar `ia-para-empresas` a las rutas reservadas de `CLAUDE.md`.
- Reutilizar `PageHero`, `SectionHeading`, `TeamBuilders` (o su versión corta), `CTABanner`, `FAQSchema`, `BookCallButton`. Componente nuevo: `ChapterSection` (kicker «Etapa 0N», H2, lead, bloques y «Te llevas»), usado 4 veces.
- La fila de etapas del hero es navegación con anclas (`#diagnostico`, `#oportunidades`, `#implementacion`, `#operacion`).
- Visual: la matriz 2×2 y las barras de los 4 criterios con los colores de marca (lima para lo principal, celeste para lo que acompaña).
- Enlazarla desde la tarjeta de Germán, el paso *Diseñar*, el footer (columna Sitio) y la página de conferencias.
- Pasar los [PENDIENTE] a `docs/REVISION.md` al construir.
- Siguiente pieza: el checklist interactivo «¿Dónde te conviene usar IA?» con las 7 señales del etapa 01, con la misma lógica de `/ventas-por-whatsapp`.
