# Decisiones técnicas

Formato: ID · fecha · decisión · motivo · alternativas · estado. Las decisiones no se borran: se marcan como *sustituidas*.

## D-001 · 2026-12-04 · Memoria del laboratorio en archivos Markdown dentro del repo
- **Motivo:** cualquier agente o persona puede continuar sin depender de conversaciones previas; Git da historial y reversibilidad.
- **Alternativas:** base de datos, Notion, memoria del propio asistente → descartadas por no ser portables ni versionables.
- **Estado:** vigente.

## D-002 · 2026-12-04 · Roles de agentes como "sombreros"; solo SCOUT y PROOF como subagentes reales
- **Motivo:** cada subagente arranca sin contexto y consume tokens. Solo compensa cuando aísla investigación larga (SCOUT) o aporta una revisión independiente (PROOF).
- **Alternativas:** seis subagentes → más coste y riesgo de trabajo duplicado.
- **Estado:** vigente. Revisar al terminar la Fase 1.

## D-003 · 2026-12-04 · Nombre del repositorio: `gy` (provisional)
- **Contexto:** el fundador creó `gy` como repositorio nuevo. Existe además `Creative-engineerong-lab` (vacío, con errata).
- **Recomendación:** renombrar `gy` a `creative-engineering-lab` (nombre descriptivo, coherente con la documentación) y archivar o borrar el otro. GitHub redirige el nombre antiguo.
- **Estado:** pendiente de decisión del fundador.

## D-004 · 2026-12-04 · Stack inicial: HTML/CSS/JS puro → Vite → React + R3F
- **Motivo:** aprender fundamentos antes que abstracciones; Vite es ligero y rápido en el equipo actual. Next.js solo si un proyecto necesita SSR/SEO real.
- **Estado:** vigente.

## D-007 · 2026-12-05 · Estudio de referencia: dverso studio
- **Decisión del fundador:** dverso studio (dversostudio.io) es el modelo de estudio creativo de referencia.
- **Qué tomamos:** principios (diseño + 3D + código en casa, una idea fuerte por proyecto, laboratorio y herramientas propias, la web conectada al negocio).
- **Qué no tomamos:** código, identidad, assets ni su stack por imitación. Ellos usan Nuxt (Vue); **mantenemos React (D-004)** por recursos de aprendizaje y React Three Fiber. Nuxt/Vue pasa a WATCHLIST.
- **Estado:** vigente. Detalle: `07-inspiration/studios/dverso/`.

## D-008 · 2026-12-05 · ART SPACE empieza por el modo editorial
- **Decisión del fundador:** arrancar PROJECT 001 por la versión HTML/CSS/JS sin 3D.
- **Motivo:** encaja con la Fase 1, no requiere instalar nada, el fundador aprende fundamentos con el proyecto real y es la alternativa accesible que el modo 3D necesitará de todos modos.
- **Estado:** vigente.

## D-009 · 2026-12-05 · ART SPACE editorial: fuentes del sistema, imágenes de Wikimedia Commons, datos del Art Institute of Chicago
- **Imágenes:** Wikimedia Commons (dominio público/CC0). El servidor IIIF del museo devolvió 403 (Cloudflare) desde este equipo; no intentamos esquivar el bloqueo.
- **Datos:** API del Art Institute of Chicago (CC0). Excluido su campo `description` (CC-BY); notas de sala propias.
- **Tipografía:** fuentes del sistema → sin descargas ni licencias. Revisar en la Fase 2 con la dirección artística.
- **Datos en `artworks.js` (script normal, no módulo ni JSON):** funciona incluso desde `file://` y es más fácil de entender en la Fase 1.
- **Estado:** vigente.

## D-010 · 2026-12-05 · Servidor local propio en PowerShell (`tools/serve.ps1`)
- **Motivo:** probar páginas como en internet sin instalar Node ni Python (Python solo existe como acceso directo de Microsoft Store). Solo escucha en `localhost` y no sirve archivos fuera de la carpeta raíz.
- **Alternativas:** `npx serve` o Vite cuando se instale Node (Fase 3).
- **Estado:** vigente hasta la Fase 3.

## D-011 · 2026-12-05 · Nivel Awwwards con web nativa, sin GSAP ni Lenis
- **Decisión del fundador.** Efectos con JavaScript propio, `IntersectionObserver` y View Transitions API.
- **Motivo:** sin dependencias, rápido en el equipo de referencia y comprensible línea a línea en la Fase 1. GSAP/Lenis se estudian en la Fase 3.
- **Sin scroll suavizado artificial ni cursor personalizado:** perjudican accesibilidad y no aportan al concepto.
- **Estado:** vigente.

## D-012 · 2026-12-05 · Tipografía Fraunces autoalojada (sustituye la parte tipográfica de D-009)
- **Decisión del fundador:** fuente libre alojada en el repo.
- **Elección:** Fraunces, licencia SIL OFL 1.1 (uso comercial permitido), subconjunto latino WOFF2 (~148 KB normal + cursiva) descargado de Google Fonts; licencia en `fonts/OFL.txt`.
- **Motivo:** serif cálida "de estilo antiguo suave" coherente con la luz de tarde; autoalojarla evita enviar datos de los visitantes a Google (RGPD).
- **Estado:** vigente.

## D-013 · 2026-12-05 · Sonido de sala sintetizado con Web Audio API (sin archivos de audio)
- **Decisión del fundador:** cada obra tiene una dirección audiovisual propia y suave.
- **Elección:** generar los ambientes con código (`ambience.js`: ruido filtrado, osciladores, LFO, eventos al azar). Viene apagado por defecto y se activa con un botón.
- **Motivo:**
  - Sin licencias de terceros que comprobar.
  - 0 KB de descarga.
  - Volumen y carácter ajustables en código.
  - Es aprendizaje directo de Web Audio (técnica de audio del benchmark).
- **Alternativas:** grabaciones libres (Freesound CC0) → más realistas, pero pesan y exigen revisar la licencia de cada archivo. Se puede reconsiderar para un cliente.
- **Estado:** vigente.

## D-014 · 2026-12-05 · Un solo archivo de configuración por exposición (`exhibition.js`)
- **Decisión del fundador:** convertir "Luz de tarde" en plantilla para galerías.
- **Elección:** `artworks.js` pasa a `exhibition.js`. Contiene:
  - la colección y el enlace al museo,
  - las horas y la luz de la sala,
  - las obras, con su sonido, aura y detalles.

  Los textos fijos de `index.html` se marcan con `EDITAR`. Guía en `TEMPLATE.md`.
- **Motivo:** una exposición nueva se monta sin tocar el código. Es la base del Nivel 2 comercial.
- **Límite:** sin paso de *build*, el HTML de las obras se genera con JS (sin JS no se ven). Se resolverá en la Fase 3.
- **Estado:** vigente.

## D-015 · 2026-12-05 · Inmersión sin 3D: umbral, luz que responde y modo paseo (opcional)
- **Decisión del fundador:** más inmersión. Elegidos: umbral de entrada, luz que responde y caminar por la sala. Descartado por ahora: partículas de polvo.
- **Criterios:**
  - Todo es opcional o reversible: el paseo se activa con un botón y el sonido se elige al entrar.
  - El umbral no bloquea enlaces directos y no se repite en la misma pestaña.
  - Con movimiento reducido no hay giros ni seguimiento.
- **Motivo:** sensación de lugar sin coste de 3D en el equipo de referencia. El modo paseo ensaya el lenguaje del futuro modo 3D.
- **Estado:** vigente.

## D-016 · 2026-12-05 · El paseo es la forma principal de visitar (pasillo en CSS 3D)
- **Decisión del fundador:** llevar el modo paseo más lejos, con pasillo, contemplación, pasos y eco, y entrar paseando.
- **Elección:**
  - Pasillo con CSS 3D y una pista `sticky`, sin Three.js.
  - Marcado por defecto en el umbral, pero siempre desactivable.
  - Con movimiento reducido, paseo sin 3D.
- **Motivo:** es el lenguaje del futuro modo 3D, con coste mínimo y accesible. Las obras siguen siendo los mismos botones del HTML, así que teclado y lector de pantalla funcionan igual.
- **Riesgo:** el rendimiento de planos grandes con máscara en móviles modestos. Pendiente de medir.
- **Estado:** vigente.

## D-017 · 2026-12-05 · Fondo sensible sin imágenes ni librerías
- **Decisión del fundador:** un fondo más sensible para el pasillo: ventana al atardecer, paredes teñidas por cada obra, haz de luz con polvo y materiales más ricos.
- **Elección:**
  - Cielo y materiales con CSS (degradados y ruido SVG `feTurbulence` en data-URI), sin archivos de textura.
  - Polvo en un único `canvas` 2D a 30 fps, densidad de píxeles ≤ 1,5, solo en el pasillo.
  - El tinte usa el `aura` que ya existía; el cielo es un campo nuevo, `sky`, en los fotogramas de `light`.
- **Motivo:** cero peso de descarga y cero dependencias. Una galería nueva cambia el cielo editando solo `exhibition.js`.
- **Riesgo:** `-webkit-box-reflect` no existe en Firefox (allí no hay reflejo, sin romper nada); el coste del polvo en móviles modestos está pendiente de medir.
- **Estado:** vigente.

## D-018 · 2026-12-05 · HABITAT pasa a proyecto activo; ART SPACE queda en pausa
- **Decisión del fundador:** empezar PROJECT 003 — HABITAT (fichas de vivienda inmersivas) para ofrecerlo a quienes publican en portales como Fotocasa o Idealista.
- **Excepción a "un proyecto a la vez":** ART SPACE queda **en pausa**, no abandonado. Su v0.6 está en un commit y sus pendientes (escuchar ambientes, NVDA, Lighthouse) siguen en `STATE.md`.
- **Matiz comercial:** los portales son el canal, no el cliente. Los clientes son promotoras, inmobiliarias de lujo y estudios. La demo usa una vivienda **ficticia** y una marca propia; no imita ningún portal.
- **Estado:** vigente.

## D-019 · 2026-12-05 · HABITAT v0.1: maqueta en CSS 3D con sol aproximado, sin dependencias
- **Elección:**
  - Maqueta generada desde `house.js` (estancias y muros en metros) con planos CSS 3D.
  - Sombras como polígonos (envolvente convexa) con `clip-path`.
  - Sol con un modelo simplificado (40° N, 3 fechas, hora oficial).
- **Motivo:** Fase 1 del roadmap, 0 KB de librerías y reutiliza lo aprendido en ART SPACE. `house.js` es la plantilla comercial: una vivienda nueva se monta sin tocar el código.
- **Límite declarado en la página:** el sol es orientativo y no sustituye un estudio de soleamiento. No hay sombras entre volúmenes ni sobre fachadas, solo sobre la parcela.
- **Alternativas:** Three.js + GLB desde Blender, con sombras reales → Fase 3. Se mantendrá `house.js` como fuente de datos.
- **Estado:** vigente.

## D-020 · 2026-12-05 · HABITAT se dirige a estudios de arquitectura
- **Decisión del fundador:** posicionamiento B de `09-market-research/habitat/MARKET-2026-12.md`.
- **Motivo:**
  - Las promociones plurifamiliares ya están atendidas por Mediafels y Urbania 3D, con mucho más producto.
  - Los estudios valoran el soleamiento, el rigor y el cuidado visual, que es donde puede diferenciarse un estudio creativo.
  - El arquitecto usa la maqueta para **explicar su proyecto a su cliente** (quien encarga la casa) antes de construir: aleros, orientación y por qué cada estancia está donde está.
- **Consecuencias:**
  - El sol deja de ser "aproximado": hace falta el cálculo astronómico real (latitud, longitud y cualquier fecha) y sombras de aleros y vuelos.
  - La identidad visual es la del estudio cliente, no la nuestra.
  - Los portales pasan a segundo plano: el canal es el propio estudio.
- **Segunda línea, también activa (decisión del fundador):** A, la villa o unifamiliar singular para inmobiliarias de lujo y promotoras pequeñas, a precio cerrado.
  - Comparte motor y plantilla (`house.js`); solo cambian el tema y los bloques de la página: "venta" (precio, ficha y contacto) frente a "proyecto" (notas del arquitecto).
  - La demo v0.1 ya es la variante "venta".
  - Una casa que diseña un estudio puede acabar vendiéndose con la misma maqueta: las dos líneas se refuerzan.
- **Descartado por ahora:** C (promociones plurifamiliares) y D (segunda mano).
- **Estado:** vigente. Prioridad B > A. Se valida con conversaciones con 2 estudios y 1 inmobiliaria de lujo.

## D-021 · 2026-12-05 · Sol astronómico propio (algoritmo NOAA) en lugar de una librería
- **Decisión del fundador:** adelantar el cálculo solar real de la v0.2 antes de las conversaciones (sirve para las líneas A y B).
- **Elección:**
  - `demo/sun.js` (~130 líneas) implementa el algoritmo del NOAA Solar Calculator (Meeus) con la refracción de la NOAA.
  - Zona horaria con `Intl.DateTimeFormat`, que aplica el horario de verano sin tablas propias.
  - Salida y puesta por búsqueda numérica (−0,833°).
- **Validación (comprobado 2026-12-05):** `demo/sun-test.html` frente a timeanddate.com en Madrid. 31 comprobaciones en 5 fechas de 2026, incluido el día del cambio de hora, y un instante exacto: horas ±1,2 min, acimut ±0,5°, altura al mediodía ±0,05°.
- **Límite:** con el sol bajo el horizonte, la altura "aparente" difiere entre fuentes porque la refracción no tiene un modelo estándar. No afecta: allí es de noche.
- **Alternativas:** SunCalc (BSD-2, Agafonkin), con una precisión parecida → descartada por no añadir dependencias en la Fase 1 y por el valor de aprendizaje. Se puede usar como segunda referencia en las pruebas.
- **Estado:** vigente.

## D-022 · 2026-12-05 · Refinamiento visual del pasillo (Creative Refinement V0.2)
- **Encargo del fundador:** subir la calidad visual (luz, materiales, sombras, reflejos, escala, tipografía, cámara y contemplación) sin reconstruir la escena.
- **Elección:**
  - Luz cenital natural: techo con lucernario y bañado de pared, en vez de más efectos.
  - Escala por tamaño real comprimida con √ancho.
  - Cartela con fondo propio.
  - Cámara amortiguada por tiempo (τ = 170 ms).
  - Velo único para la contemplación.
- **Descartado:**
  - Desenfoque de profundidad: `filter: blur` en planos grandes es caro con 6 GB de VRAM.
  - Viñeta permanente y movimiento de cabeza: no tienen función clara (lista VISION).
- **Motivo:** cada cambio responde a la luz física de la sala (de arriba y del fondo) y no añade peso de descarga. El rendimiento mejora: el modo contemplación ya no repinta los planos con `filter`.
- **Estado:** vigente.

## D-022 · 2026-12-06 · Sol en estancias por geometría de huecos y aleros (ángulo de sombra vertical)
- **Sustituye** la regla aproximada de la v0.1 ("orientación de la estancia" + "con el sol a más de 62° no entra").
- **Modelo:**
  - Cada hueco `glass` de `house.js` tiene antepecho y dintel. Su estancia se deduce del perímetro, así que se eliminan las listas `windows`, que podían contradecir los planos (ya pasaba: "Escalera" tenía ventana al norte sin hueco dibujado).
  - Los aleros, voladizos y pérgolas (`overhangs`) tienen vuelo, altura y `transmit`.
  - Sol en un hueco: `tan VSA = tan(altura) / cos γ`. La línea de sombra queda en `z − vuelo · tan VSA`. La fracción iluminada es la que queda entre el antepecho y esa línea. Por encima de γ > 75°, la jamba lo tapa.
- **Comprobado en la demo (2026-12-06):**
  - 21 dic, 13:15: entra sol en todas las estancias al sur.
  - 21 jun, 14:15: aleros y pérgola las protegen todas.
  - 21 mar, 13:15: la cocina (vuelo de 1,2 m) recibe sol y el salón (pérgola de 3,5 m) no.
- **Límites:** no hay sombras de aleros ni de pérgola en el suelo exterior; no se proyecta la mancha de sol dentro de la estancia; no hay sombras arrojadas entre volúmenes sobre los huecos (la planta alta sobre la terraza, los árboles).
- **Estado:** vigente.

## D-023 · 2026-12-06 · Notas "Por qué así" comprobadas por el cálculo
- **Contexto:** la variante "proyecto" (D-020) necesita que el estudio explique sus decisiones. Un texto suelto puede afirmar algo que la geometría no cumple.
- **Elección:**
  - Las notas van en `house.js` (`notes`). Cada una tiene estancia, fecha, hora, vista y `expect: { sun }`.
  - Van en una sección propia, "Por qué así", con un botón "Verlo en la maqueta" que lleva al momento exacto. Mover la hora o la fecha suelta la nota.
  - La página comprueba cada nota con `roomSunInfo` y muestra "✓ El cálculo del sol lo confirma" o un aviso visible.
- **Descartado:** notas emergentes al llegar a una fecha y hora, como proponía la SPEC. Aparecen sin aviso y no se ven si no se mueve el control. Una lista además es más accesible.
- **Comprobado (2026-12-06):** las 5 notas de Casa Albar coinciden con el cálculo y la navegación funciona a 1280 y 375 px.
- **Aviso:** este archivo tiene dos entradas numeradas D-022 (ART SPACE y HABITAT). Se mantienen así para no romper referencias; la D-022 de HABITAT es la del 2026-12-06.
- **Estado:** vigente.

## D-024 · 2026-12-06 · HABITAT con aspecto de maqueta de estudio, sin salir de CSS 3D
- **Encargo del fundador:** mejorar la interfaz y la inmersión a partir de 4 referencias: maqueta con materiales y vegetación, despiece interactivo, simulación solar e interfaz editorial.
- **Elección (sin dependencias nuevas):**
  - Zócalo con canto y sombra de apoyo.
  - Vegetación mediterránea estilizada: olivo, ciprés y arbustos.
  - Materiales en CSS: roble, piedra, madera, caliza, vidrio con montantes y piscina con borde.
  - "Poché" oscuro en el canto de los muros cortados, como en un plano de sección.
  - Vista **Despiece**: planta alta +4,5 m y cubierta +3 m, con guías.
  - Rótulos de estancia en una capa 2D, colocados proyectando el centro de cada estancia con la matriz real del mundo (`DOMMatrix`) y la misma perspectiva. Así el texto se ve nítido, no lo tapan los muros y sigue a la cámara durante las transiciones.
  - Control de hora junto a la maqueta, sincronizado con el de la sección "La luz".
- **Descartado:**
  - Render fotorrealista o Three.js: es la Fase 3 (SPEC §4) y añadiría una dependencia y peso.
  - Rótulos en 3D dentro de la escena: texto borroso y problemas de profundidad con los muros.
  - Sombras difuminadas con `filter: blur` o `box-shadow` en caras que cambian de luz: medido, bajaban a 38 fps.
- **Rendimiento:** la luz de cada cara va en escalones de 0,02 y solo se escribe si cambia. Al reproducir el día: 38 → 60 fps (Chromium, 1280 px).
- **Estado:** vigente.

## D-027 · 2026-12-06 · ART SPACE: inmersión con sonido 3D, mirada, entrar en la obra y noche
- **Decisión del fundador:** "llegar a otro nivel de inmersión". Eligió las cuatro propuestas.
- **Elección:**
  - Audio espacial con el PannerNode nativo (HRTF), sin librerías.
  - Mirada limitada a ±12°: suficiente para sentir el espacio sin marear ni dejar ver los bordes del decorado.
  - Entrar en la obra solo tras 5 s de quietud extra, para que sea un premio a la contemplación y no un efecto.
  - Noche como **cambio binario con clic**: un solo repintado de los planos. La transición gradual previa es un velo, que solo cambia de opacidad.
- **Descartado:**
  - Girar la cámara arrastrando en el móvil: choca con el scroll. Allí se usa la inclinación.
  - Transición continua de los focos con `@property`: repintaría planos de 5200 px en cada fotograma.
- **Riesgo:** con muchas obras cercanas, varios HRTF a la vez. Se limita a las de menos de 1,6 tramos (2–3 a la vez).
- **Estado:** vigente.

## D-031 · 2026-12-07 · ART SPACE: toda la sala en penumbra ("como al final, más oscura y sensual")
- **Decisión del fundador:** quiere que toda la sala sea como el final del recorrido, un tono más oscura y sensual.
- **Elección:** la noche de la v0.8 empieza a la hora de inicio, pero sin código nuevo: es configuración (`hours.night` = `hours.start`).
  - Sombra más profunda y cálida (alfa 0,66, pardo-rojiza).
  - Focos más estrechos y cálidos sobre cada obra, y charcos de luz en el suelo.
  - Cielo de crepúsculo.
- **Se mantiene:** el reloj de 16:00 a 20:30 y el nombre "Luz de tarde". La ventana sigue contando el paso del tiempo, del crepúsculo a la noche.
- **Pendiente de valorar con el fundador:** si el título y el texto de la portada ("cae la tarde") deben cambiar para ir con la nueva atmósfera.
- **Estado:** vigente.

## D-032 · 2026-12-07 · ART SPACE: texturas fotográficas CC0 en el pasillo
- **Decisión del fundador:** el pasillo debe parecer más realista, con más textura en las paredes y el suelo.
- **Elección:**
  - Reutilizar dos texturas de Poly Haven que ya estaban en el repositorio (HABITAT, D-026, licencia CC0 comprobada): `wood_floor` y `white_stucco_02`.
  - Recomprimirlas a calidad 72 con System.Drawing (sin instalar nada).
- **No es una dependencia:** son recursos (assets). Sin código de terceros, D-011 sigue vigente.
- **Límite de CSS:** no puede usar mapas normales ni de rugosidad. El relieve viene solo de la foto y de la luz pintada.
  - Si hiciera falta más realismo (relieve que responda a la luz), el siguiente paso sería una capa WebGL como la de HABITAT.
- **Estado:** vigente.

## D-033 · 2026-12-07 · ART SPACE: pasillo compacto con marcos dorados y piedra pulida
- **Decisión del fundador:** acercarse al pasillo de 100yearsmonet.com (más compacto). Eligió: pasillo compacto, marcos con lámpara de cuadro y suelo de piedra pulida. No eligió paredes azul marino.
- **Elección:**
  - Pasillo más estrecho (`--half: min(30vw, 400px)`) y bajo; separación entre obras de 1000 a 750 px (`SPACING` en app.js = `--sp` en CSS, deben coincidir).
  - Marco dorado con `padding` + degradado + bisel con `box-shadow inset`; lámpara de latón (`::before`) y cono de luz (`::after`, `mix-blend-mode: screen`). Sin imágenes nuevas.
  - Franja central de piedra con cantos de latón sobre el parquet.
  - Obras algo más pequeñas (`min(21vw, 270px)`) y que vuelven a la pared antes (`|u|·2`) y se desvanecen antes, para que no crucen la vista al pasar.
- **Qué no copiamos:** el canal de agua con nenúfares y el arco de Monet son la firma de esa web; aquí se mantiene la sala cálida en penumbra.
- **Sin dependencias nuevas.**
- **Estado:** vigente.

## D-034 · 2026-12-07 · ART SPACE: llegada de cine, capítulos en la pared y sala final
- **Decisión del fundador:** llevar el pasillo "un pelín más lejos". Eligió: entrada de cine, textos en la pared y sala final. Descartó la luz que sigue a la mirada.
- **Elección:**
  - Llegada: puertas en 2D con perspectiva propia, encima de todo; lámparas encendidas con `transition-delay = --i · 260 ms` (un `filter` en el marco, barato); travelling de scroll de 2,8 s que se cancela con cualquier gesto. Solo si el paseo se activa antes de llegar al pasillo y una vez por carga.
  - Capítulos: datos en `exhibition.js` (`chapters`), dibujados en un segundo espacio 3D (`.room`) que gira con la mirada; texto oculto para lectores de pantalla en la primera obra de cada capítulo.
  - Sala final: una pared del tamaño exacto de la sección del pasillo, a `(n)·SPACING + 12` px; la cámara se detiene ante la última obra (`END = n·SPACING − VIEW`); sustituye a la ventana y al haz.
- **Sin dependencias nuevas.** Reutiliza las texturas CC0 de D-032.
- **Estado:** vigente.

## D-035 · 2026-12-07 · ART SPACE: entrada directa al pasillo con un solo botón
- **Decisión del fundador:** la página inicial debe ser una entrada inmersiva y fluida, con una explicación breve, y llevar directo al recorrido.
- **Elección:** la pantalla de umbral pasa a ser la portada (título, una frase, "Entrar" y casilla de sonido). Entrar activa siempre el paseo; en el pasillo, la portada clásica queda oculta a la vista (no al lector de pantalla) y las puertas esperan a que se apague la entrada (`is-waiting`) para abrirse.
- **Se mantiene:** la portada clásica para el modo editorial y para "reducir movimiento"; el botón "Modo paseo" para salir del pasillo.
- **Estado:** vigente.

## D-036 · 2026-12-07 · ART SPACE: catálogo online oscuro, a lo casamomo.at
- **Decisión del fundador:** mejorar el catálogo online, "simple y elegante" como casamomo.at, con fondo oscuro cálido.
- **Elección:** el modo sin paseo pasa a ser el catálogo: paleta oscura (#14110d, crema #f1e4c6, acento #e3a46c), rótulo partido, frase grande, píldoras, rejilla de dos columnas desfasadas con ancho según el tamaño real, barra fija con "Entrar a la sala". Todo con CSS sobre el mismo HTML (`html:not(.is-walking)`).
- **Licencias:** casamomo.at es solo referencia de estilo; no se usan sus imágenes, textos, logotipo ni su tipografía (EL PACRE). Seguimos con Fraunces y la fuente del sistema.
- **Sin dependencias nuevas.**
- **Estado:** vigente.

## D-037 · 2026-12-07 · ART SPACE: la cartela del pasillo se convierte en vaho
- **Decisión del fundador:** hacer distinta la ficha de las obras en el paseo ("un vapor o algo apareciendo abajo"). Eligió el vaho que se condensa; descartó por ahora el texto proyectado en el suelo, la paleta del autor y los años grabados en la piedra (quedan como ideas).
- **Elección:** pseudo-elemento desenfocado bajo el texto (degradados oscuros + volutas claras), que sube con `transform` y respira con `translate`/`scale`; la nota partida en palabras (`--w`) con `transition-delay` escalonado; la nota se pliega con `grid-template-rows: 0fr → 1fr`.
- **Coste:** un `filter: blur` por cartela visible y desenfoque por palabra solo durante la transición.
- **Estado:** vigente.

## D-006 · 2026-12-04 · IA generativa: empezar por Higgsfield, solo tendencias de "dirección controlada"
- **Decisión del fundador:** empezar la investigación de IA por las tendencias de Higgsfield.
- **Elegimos:** referencias (T2), keyframes inicio/fin (T3), dirección cinematográfica (T4) y borradores baratos (T9). Descartadas las plantillas virales de meme (T8).
- **Motivo:** sirven a los proyectos del portfolio y conectan con la web (vídeo controlado por scroll); las plantillas virales no encajan con la identidad del laboratorio.
- **Estado:** vigente. Detalle: `06-ai-workflows/higgsfield/TRENDS-2026-12.md`.

## D-005 · 2026-12-04 · Trabajo en rama `bootstrap/v1`
- **Motivo:** el fundador revisa antes de integrar en `main` y publicar.
- **Estado:** vigente.

## D-025 · 2026-12-06 · HABITAT hacia nivel Awwwards: el scroll mueve el sol
**Contexto:** el fundador quiere llegar a trabajos de nivel Awwwards. Awwwards pesa más la idea y el diseño que la técnica; el fotorrealismo (WebGL) queda para la Fase 3.
**Decisión:** salto 1 sin dependencias. Recorrido "Un día en la casa" (`house.js → story`): al desplazarse, la hora se interpola entre 6 momentos relativos a la salida, el mediodía y la puesta de la fecha elegida; la cámara gira con continuidad y cada momento fija vista y planta. La línea "Sol directo en…" de cada momento la escribe el cálculo, no el texto. Intro de ~3 s en la que la maqueta se construye mientras amanece (se salta con movimiento reducido y se cancela al tocar un control). Dirección editorial: horas y títulos en Fraunces 300 a gran escala, números de sección, aparición de textos al entrar en pantalla. En móvil, durante el recorrido la maqueta se fija arriba (44 svh) y se reserva su alto para que la página no salte.
**Alternativas descartadas:** Three.js ahora (dependencia y curva de aprendizaje antes de tener la idea resuelta); librerías de scroll (GSAP/Lenis): no hacen falta para interpolar una hora.
**Pendiente:** salto 2 (WebGL con luz horneada) en la Fase 3; presentar a Awwwards cuesta dinero y es publicar: lo decide el fundador.

## D-026 · 2026-12-06 · Primera dependencia: Three.js r187 (capa WebGL de HABITAT) y texturas CC0
**Contexto:** el fundador pide el salto 2 (texturas reales) y autoriza la descarga.
**Decisión:**
- Three.js `0.187.0` (MIT), descargado del registro oficial de npm y comprobado con su sha1 y su integridad sha512. Se guardan en `demo/vendor/three/` solo `three.module.js`, `three.core.js`, `RoomEnvironment.js` y `LICENSE`: 2,1 MB sin comprimir, unos 420 KB con gzip. La r187 ya no trae la versión minificada en npm.
- 5 texturas de Poly Haven a 1K (CC0, comprobado en polyhaven.com/license): 9 archivos, 5,4 MB.
- La capa WebGL (`scene3d.js`) se carga como módulo después de `app.js` y **no sustituye** a la maqueta CSS. La cámara reproduce la proyección CSS (perspective 2600 px, origen 50 % 35 %, matriz de `.world` en cada fotograma). Así siguen valiendo, sin reescribirlos, las transiciones, el giro, el recorrido, la intro, los rótulos y el clic en estancias.
- Cuando cargan las texturas, la CSS se vuelve invisible (sigue recibiendo clics) y deja de calcular su luz.
- Sin WebGL, o con `?css` en la URL, se queda la versión CSS.
**Por qué Three.js y no WebGL a mano:** sombras, PBR y gestión de texturas son semanas de trabajo; Three.js es el estándar (12 M descargas semanales), con licencia MIT y activo.
**Alternativas descartadas:** CDN en tiempo de ejecución (depender de un tercero en la demo de un cliente); Babylon.js (más pesado); un modelo GLB (exige Blender: Fase 2).
**Coste:** unos 1.600 draw calls (una caja por pieza de muro y montante). Va a 60 fps en el navegador de pruebas; en un móvil real está sin medir. Mejora pendiente: fusionar geometrías por material.

## D-028 · 2026-12-06 · Publicar la demo de HABITAT desde una rama `gh-pages` aparte
**Contexto:** el fundador autoriza publicar la demo ("Sí, publícala") para tener un enlace que enviar. El repositorio es público y `bootstrap/v1` ya contiene `comercial/PRECIOS.md` (precios internos) y `MENSAJES.md`, que no deben ser públicos.
**Decisión:**
- Rama huérfana `gh-pages` (sin historia común) con **solo** la copia de `demo/` en `habitat/`, un `index.html` que redirige a `habitat/`, `.nojekyll` y un README. `bootstrap/v1` **no se sube**.
- Se sirve desde la raíz de `gh-pages`: https://daudad1999-art.github.io/gy/habitat/. Si ART SPACE se publica después, irá a otra carpeta (`art-space/`) en la misma rama.
- Para actualizar: copiar `demo/` sobre `habitat/` en esa rama, hacer commit y subir (con permiso).
**Alternativas descartadas:** publicar `bootstrap/v1` o `main` con Pages (expone los documentos internos); Netlify o Vercel (otra cuenta y otro servicio sin necesidad).
**Pendiente:** mover lo interno (`comercial/PRECIOS.md`, `MENSAJES.md`) fuera del repositorio público, o hacer el repositorio privado, **antes** del próximo push de `bootstrap/v1`. Lo decide el fundador.

## D-029 · 2026-12-06 · HABITAT: vista "Dentro" (entrar en la casa a la altura de los ojos)
**Contexto:** el fundador pide más inmersión: "poder entrar dentro de la casa" y acercarse a la calidad de un render.
**Decisión:**
- Vista nueva **Dentro**, solo con WebGL (el botón aparece cuando la capa 3D está lista; sin WebGL no existe). `app.js` solo añade la vista, la deja sin controles de giro y expone `setView`; todo lo demás vive en `scene3d.js`.
- La cámara pasa a funcionar por "poses" (posición, giro, focal y centro óptico). Fuera, la pose sale de la CSS como antes; dentro, del visitante (1,6 m, objetivo vertical de 62°, 74° en vertical). Al entrar y al salir se interpola: la cámara mira todo el rato al destino y el objetivo se abre en la segunda mitad.
- Navegación tipo visita virtual: arrastrar = mirar, tocar el suelo = ir (deslizándose si hay paso libre; con un velo breve si hay un muro entre medias), flechas/WASD = andar con colisión (círculo de 0,3 m contra muros y muebles), Esc = salir. La hora, la fecha, la planta y la lista de estancias siguen funcionando dentro.
- Al llegar: muros completos que suben, techo, aleros y pérgola, suelo hasta el horizonte con niebla del color del cielo, y la caja de sombras del sol centrada en el visitante (±13 m, más nítida).
- Luz interior sin posprocesado: relleno cálido (hemisférica), "rebote" direccional hacia arriba para techos y dinteles, estuco aclarado a una reflectancia realista (≈ 0,8) y 6 luces de techo fijas que se encienden de noche (número constante para no recompilar materiales).
- Mobiliario de maqueta en `house.js` (`furniture`), cajas neutras por debajo de 1,1 m; también da escala a la maqueta.
**Alternativas descartadas:** escaleras recorribles (la planta de Casa Albar no tiene hueco de escalera: se cambia de planta con el selector); puertas en los tabiques (cambiaría la maqueta CSS); posprocesado (oclusión ambiental, bloom), que necesita descargar módulos de Three.js: queda como siguiente paso, con permiso.
**Coste:** unas 1.000 llamadas de dibujo dentro; 10 ms por fotograma en este equipo. Sin medir en móvil real.

## D-030 · 2026-12-07 · HABITAT: posprocesado dentro de la casa (oclusión ambiental y brillo)
**Contexto:** tras D-029 faltaba lo que más separa una escena 3D de un render: la sombra de contacto en rincones y encuentros. El fundador autoriza descargar los módulos ("Sí, descárgalos").
**Decisión:**
- 14 archivos de `examples/jsm` de Three.js 0.187.0 (el mismo paquete de D-026, MIT, sha1 y sha512 verificados de nuevo) en `demo/vendor/three/addons/`, con su estructura original para que funcionen sus importaciones relativas. ~100 KB, 21 KB con gzip. Revisados: sin red ni código dinámico.
- Se cargan con `import()` la primera vez que se entra, en paralelo con el vuelo: la carga inicial de la página no cambia.
- Solo dentro y al llegar: RenderPass (MSAA ×4, HalfFloat) → GTAOPass (radio 0,55 m) → UnrealBloomPass (umbral 2,2, fuerza 0,16) → OutputPass (ACES y sRGB). Fuera, render directo como antes (con transparencia sobre el cielo CSS).
- Dentro el cielo pasa a dibujarse en el lienzo (textura con el mismo degradado), porque la cadena necesita un fondo opaco.
- La cámara pasa a ser `PerspectiveCamera` (GTAO lo comprueba al crearse) y lleva `near`/`far`; su proyección se sigue escribiendo a mano.
- El vidrio no cuenta para la oclusión (se oculta durante su pase de profundidad) y dentro baja al 6 % de opacidad.
- Nunca en equipos modestos (móvil o ≤ 4 núcleos). `?nopost` lo desactiva para comparar.
**Alternativas descartadas:** SSAO/SAO (más ruido y halos que GTAO); posprocesado también fuera (perdería la transparencia sobre el cielo CSS y no aporta en la maqueta); bloom con umbral bajo (velaba todo el exterior soleado).
**Coste:** 6 ms de mediana por fotograma con toda la cadena a 765×551 px en este equipo. Sin medir en pantalla, en la GTX 1660 ni en móvil.
