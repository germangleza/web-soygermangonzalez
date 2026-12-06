# Copy · IA para empresas (borrador para aprobar)

> Estado: **borrador** (2026-12-06). Nada de esto está publicado.
> Base: el framework de consultoría de Germán (`german-consultoria-ia`: método, auditoría por tareas, 7 señales, matriz de oportunidades).
> Reglas del playbook: tuteo, frases cortas, primero el resultado del cliente, sin promesas garantizadas, sin cifras ni casos inventados.
> Lo marcado **[PENDIENTE]** necesita tu confirmación o permiso antes de publicarse.

Contenido:

1. Cambios en la home: el paso *Diseñar* y tu tarjeta del equipo.
2. Página nueva `/ia-para-empresas`.

---

## 1. Home

### 1.1 Paso 02 · DISEÑAR (`METHOD` en `src/data/content.ts`)

Hoy dice: **Plan y propuesta** · *Definimos estrategia y priorizamos acciones.*

| Opción | Etiqueta | Texto |
| --- | --- | --- |
| **A (recomendada)** | Diagnóstico y plan | Revisamos tu operación tarea por tarea y decidimos qué conviene automatizar, con IA o sin ella, y qué va primero. |
| B | Diagnóstico y plan | Encontramos dónde se pierden tiempo y ventas, y priorizamos qué construir según lo que vale para tu negocio. |
| C (más corta) | Mapa de oportunidades | Qué automatizar, qué no, cuánto vale y en qué orden. |

La A dice qué haces (revisar tarea por tarea), el matiz que te diferencia (con IA o sin ella) y el resultado (qué va primero), sin volver la IA tu identidad.

### 1.2 Tu tarjeta en «Tú hablas con una persona…» (`HOME_TEAM[0]` en `src/data/content.ts`)

Hoy: **Estrategia y crecimiento comercial** · Diagnóstico y prioridades · Sistemas comerciales: ventas, seguimiento y pricing · Nuevas líneas, canales y alianzas.

Propuesta (el área no cambia, solo el primer punto y un enlace):

- **Área:** Estrategia y crecimiento comercial
- Diagnóstico de tu operación: dónde usar IA y cuánto vale
- Sistemas comerciales: ventas, seguimiento y pricing
- Nuevas líneas, canales y alianzas
- Enlace al pie de la tarjeta: **Cómo hago el diagnóstico ↗︎** → `/ia-para-empresas`

Así queda claro el reparto: tú decides **qué** conviene construir y **cuánto vale**; Life Agent AI lo construye.

---

## 2. Página `/ia-para-empresas`

### SEO

- **Title (≤ 60):** IA para empresas: diagnóstico y dónde aplicarla | Germán González
- **Description (≤ 160):** Antes de contratar un agente de IA, revisa dónde gana y pierde tu negocio. Diagnóstico tarea por tarea, prioridades con números honestos y piloto medible.
- **Keywords objetivo [PENDIENTE de investigación]:** consultoría de IA para empresas · diagnóstico de IA · dónde aplicar IA en mi negocio · automatización de procesos con IA México.

---

### Sección 1 · Hero

**Eyebrow:** IA para empresas · Diagnóstico y prioridades

**H1:** Usa la IA donde sí mueve un número en tu negocio.

**Lead:** Antes de contratar un agente o una herramienta, revisamos cómo trabaja tu negocio, dónde pierde tiempo y ventas, y qué conviene construir primero. A veces es IA, a veces una automatización simple y a veces cambiar el proceso.

**Botones:**
- Agenda una llamada sin costo ↗︎ → `/llamada`
- Cómo hago el diagnóstico ↓ → `#como-trabajo`

---

### Sección 2 · El problema

**Eyebrow:** El problema

**H2:** Todos tienen acceso a la misma IA. La diferencia es saber dónde usarla.

**Texto:** Hoy cualquiera puede contratar un chatbot o conectar ChatGPT a su negocio. Lo difícil es otra cosa: saber qué merece construirse, dónde y cuánto representa para tu negocio.

**Lo que vemos seguido:**
- Se compra una herramienta antes de entender el problema.
- Se automatiza un proceso que ya funcionaba mal, y ahora falla más rápido.
- Se arma un agente para todo y nadie del equipo lo usa.
- Nadie midió cómo estaba antes, así que nadie sabe si funcionó.

**Cierre:** Construir un agente no es lo difícil. Lo difícil es saber cuál vale la pena.

---

### Sección 3 · Cómo pienso

**Eyebrow:** Cómo trabajo

**H2:** No empezamos por la IA. Empezamos por tu negocio.

**Texto:** En el diagnóstico no te pregunto «¿dónde te ayudaría la IA?». Te pregunto dónde ganas y dónde pierdes dinero, qué le quita más tiempo a tu equipo, dónde se te van los clientes y qué depende de una sola persona. De ahí sale lo que conviene construir.

---

### Sección 4 · Las 7 señales (autodiagnóstico, estilo «¿Te suena?»)

**Eyebrow:** ¿Te suena?

**H2:** Siete señales de que hay algo que conviene automatizar.

1. **Lo mismo, muchas veces al día.** Tu equipo repite la misma tarea corta una y otra vez.
2. **Información regada.** Para contestar una pregunta simple hay que abrir tres pantallas.
3. **Copiar y pegar entre sistemas.** El mismo dato se escribe a mano en dos o tres lugares.
4. **Decisiones atoradas.** Todo espera a que alguien apruebe algo que ya tiene una regla clara.
5. **Ventas que se escapan.** Mensajes, citas o cotizaciones se quedan sin respuesta o sin seguimiento.
6. **Todo depende de una persona.** Si esa persona falta, eso se detiene.
7. **Ya no te da el equipo.** Para atender más tendrías que contratar más, aunque el trabajo sea repetitivo.

**Cierre:** Si te identificas con dos o más, hay por dónde empezar.

**Botón:** Revisemos tu caso ↗︎ → `/llamada`

> Nota: más adelante esta sección puede volverse un checklist interactivo («¿Dónde te conviene usar IA?») con la misma lógica de `/ventas-por-whatsapp`.

---

### Sección 5 · El proceso (id `como-trabajo`, mismos 4 pasos que la home)

**Eyebrow:** El proceso

**H2:** Del diagnóstico a algo que tu equipo usa todos los días.

| # | Paso | Etiqueta | Texto |
| --- | --- | --- | --- |
| 01 | DETECTAR | Sesión de oportunidades · sin costo | Me cuentas tu negocio y dónde estás atorado. Sales con 2 o 3 prioridades claras, trabajemos juntos o no. |
| 02 | DISEÑAR | Diagnóstico y plan | Revisamos tu operación por áreas, flujos y tareas. Encontramos dónde se pierden tiempo, dinero y ventas, y lo convertimos en una lista de oportunidades con su valor y su orden. |
| 03 | CONSTRUIR | Piloto en 2 a 4 semanas | Construimos primero lo que da un resultado rápido y medible. Lo probamos con casos reales y criterios de éxito acordados antes de empezar. |
| 04 | CRECER | Cada mes | Medimos contra cómo estaba antes, ajustamos y seguimos con la siguiente oportunidad de la lista. |

---

### Sección 6 · Cada tarea con su herramienta

**Eyebrow:** Sin IA de más

**H2:** No todo necesita IA.

**Texto:** Partimos cada proceso en tareas y a cada una le toca lo que mejor le queda:

| Tarea | Le toca | Ejemplo |
| --- | --- | --- |
| Tiene una regla clara: si pasa esto, se hace aquello | **Automatización simple** | Mandar el recordatorio de una cita 24 horas antes |
| Hay que entender, resumir o redactar | **IA** | Leer un mensaje de WhatsApp y entender qué quiere el cliente |
| Requiere criterio, trato o responsabilidad | **Una persona** | Aprobar un descuento fuera de política o atender a un cliente molesto |

**Cierre:** No se automatizan puestos, se automatizan tareas. Tu equipo se queda con lo que necesita criterio.

---

### Sección 7 · Cómo decidimos qué va primero

**Eyebrow:** Prioridades

**H2:** Primero lo que más vale, no lo que se ve más moderno.

**Texto:** Cada oportunidad se califica siempre con los mismos cuatro criterios, para que las prioridades no cambien cada vez que sale una herramienta nueva:

- **Impacto en el negocio** (pesa el doble): cuánta utilidad, capacidad o tranquilidad te da.
- **Qué tan listo está tu negocio:** si el proceso está claro y los datos existen.
- **Qué tan fácil es construirla y mantenerla.**
- **En cuánto tiempo tu equipo la usa de verdad.**

**Tres reglas que no cambio:**
1. **El riesgo se decide aparte.** Que algo sea rentable no significa que deba operar sin supervisión. Lo que habla con tus clientes o mueve dinero lleva aprobación humana.
2. **Números honestos.** Cada cifra dice si está medida o estimada, y el cálculo se hace en el escenario conservador. Horas liberadas no son dinero ahorrado, y te lo digo así.
3. **Saber qué no hacer.** Descartar a tiempo una mala idea vale tanto como construir una buena.

---

### Sección 8 · Qué te llevas

**Eyebrow:** Entregables

**H2:** Lo que recibes.

| Entregable | Qué es |
| --- | --- |
| **Diagnóstico de tu operación** | Cómo trabaja hoy tu negocio, dónde se pierden tiempo, dinero y ventas, y por qué |
| **Mapa de oportunidades** | Qué automatizar, qué no, cuánto vale cada cosa y en qué orden |
| **Plan por fases** | Primero lo que da resultados rápidos; después lo que necesita más base |
| **Primer piloto funcionando** | Una solución probada con casos reales y criterios de éxito acordados |
| **Base de conocimiento de tu negocio** | Tus procesos, reglas y respuestas aprobadas, ordenados para que los use tu equipo y cualquier herramienta de IA |
| **Reporte mensual** | Resultados contra cómo estaba antes |

> Lo que entra en la propuesta de cada sprint se define en la llamada; no todos los proyectos llevan todos los entregables.

---

### Sección 9 · Tu conocimiento es tuyo

**Eyebrow:** Sin amarres

**H2:** Lo que construimos se queda en tu negocio.

**Texto:** Tus procesos, tus reglas y tus datos quedan documentados y son tuyos. Si mañana cambias de herramienta, de proveedor o contratas a alguien interno, no empiezas de cero. Si sigues trabajando conmigo, que sea porque te sigo dando resultados, no porque dependes de mí.

---

### Sección 10 · Soluciones que ya operan [PENDIENTE: permiso de Jarmar y decisión de mostrarlas]

**Eyebrow:** Ya probadas

**H2:** Algunas soluciones ya funcionan en negocios reales.

- **Agente de WhatsApp para prospectos de anuncios:** contesta al momento, a cualquier hora, y agenda la cita.
- **Respuesta a reseñas de Google:** las de 5 estrellas se contestan solas; las demás las aprueba una persona.
- **Blog para Google y la IA:** publica artículos pensados para que te encuentren y te recomienden.

**Cierre:** No te las vendo por estar en la lista. Primero confirmamos que tu negocio tiene ese problema.

> Sin cifras hasta tener resultados medidos. Mencionar Ópticas Jarmar solo con permiso, y sin datos internos.

---

### Sección 11 · Quién lo hace (reutiliza `TeamBuilders`)

**H2:** Tú hablas con una persona. Detrás trabaja el equipo completo.

**Texto:** Yo hago el diagnóstico y decido qué conviene construir. Life Agent AI construye los agentes y automatizaciones. Maguey Studio se encarga de lo que toca a marketing, sitio web y visibilidad.

---

### Sección 12 · Para quién es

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

### Sección 13 · Preguntas frecuentes (alimenta el schema FAQ)

**¿Necesito saber de IA para trabajar contigo?**
No. Tú conoces tu negocio; yo traduzco eso en qué conviene construir. El lenguaje técnico queda de nuestro lado.

**¿Siempre terminan en un agente de IA?**
No. A veces lo que más vale es una automatización simple o cambiar cómo se hace un proceso. Si no hace falta IA, te lo digo.

**¿Cuánto tarda el diagnóstico?**
[PENDIENTE] Depende del tamaño del negocio y de cuántas áreas revisemos. Lo acordamos en la propuesta del sprint.

**¿Cómo cobras?**
Igual que el resto de mi trabajo: por sprint, con entregables definidos desde el inicio. Después muchos clientes pasan a una iguala mensual para seguir midiendo y construyendo.

**¿Qué pasa con mis datos?**
Trabajamos con el acceso mínimo necesario y nunca guardamos contraseñas fuera de tus sistemas. Lo que habla con tus clientes o toca dinero lleva aprobación de una persona.

**¿Y si ya tengo herramientas de IA funcionando?**
Mejor. Primero medimos cómo están funcionando y cuánto te están dando; después decidimos qué sigue.

**¿Trabajas fuera de mi ciudad?**
Sí. Trabajo con negocios en cualquier parte de México.

---

### Sección 14 · CTA final (reutiliza `CTABanner`)

**Eyebrow:** Sesión de oportunidades

**Título:** Antes de contratar IA, revisemos dónde te conviene usarla.

**Texto:** En 20 minutos y sin costo vemos tu negocio y te digo qué construiría primero.

**Botones:** Agenda tu Sesión de oportunidades ↗︎ → `/llamada` · Prefiero escribirte → WhatsApp

---

## Notas para construirla (cuando se apruebe el copy)

- Ruta `src/pages/ia-para-empresas.astro`; agregar `ia-para-empresas` a las rutas reservadas en `CLAUDE.md`.
- Reutilizar `PageHero`, `SectionHeading`, `TeamBuilders`, `CTABanner`, `FAQSchema` y `BookCallButton`; el copy va en `src/data/` (p. ej. `ia-empresas.ts`).
- Enlazarla desde la tarjeta de Germán en la home, el paso *Diseñar*, el footer y la página de conferencias.
- Registrar en `docs/REVISION.md` los [PENDIENTE] de esta página.
