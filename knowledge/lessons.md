# Lecciones aprendidas

Conocimiento adquirido, explicado con nuestras palabras. Formato: fecha · tema · lección · cómo aplicarla.

## 2026-12-04 · Windows · PATH y terminales abiertas
Al instalar un programa (Git, gh), Windows actualiza la variable `PATH`, pero **las terminales ya abiertas conservan la versión antigua**. Por eso `gh` "no existe" en ellas.
**Aplicar:** tras instalar una herramienta de línea de comandos, abre una terminal nueva.

## 2026-12-04 · GitHub · Un 404 no siempre significa "no existe"
Una URL de repositorio da 404 si el repo es privado, si no existe **o si el nombre tiene una errata**. La API pública (`https://api.github.com/users/<usuario>/repos`) lista los repos públicos y permite comprobarlo.
**Aplicar:** ante un 404, verifica el nombre exacto antes de concluir.

## 2026-12-05 · Accesibilidad · Una tarjeta clicable con un solo botón
Para que toda una ficha sea clicable sin confundir al lector de pantalla: un único `<button>` (el título) y un pseudo-elemento `::after` con `position: absolute; inset: 0` que amplía su área. La imagen conserva su `alt` y el foco se dibuja en el marco con `:has(:focus-visible)`.
**Aplicar:** en cualquier tarjeta de producto, obra o proyecto.

## 2026-12-05 · HTML · `<dialog>` resuelve gratis gran parte de un visor accesible
`showModal()` bloquea el resto de la página, cierra con Esc y lanza el evento `close`. Lo que falta hacerlo a mano: devolver el foco al elemento correcto al cerrar.
**Aplicar:** usar `<dialog>` antes que construir modales con `<div>`.

## 2026-12-05 · Creative coding · JavaScript calcula, CSS pinta
Patrón de "el día pasa": JavaScript solo convierte el scroll en números (interpolando entre estados clave) y los escribe en variables CSS; el CSS usa esas variables en fondos y sombras. Separa la lógica del diseño y permite cambiar el aspecto sin tocar el código.
**Aplicar:** cualquier efecto ligado al scroll, al ratón o al tiempo (HABITAT: luz del día en una casa; GASTRO: temperatura de una cocción).

## 2026-12-05 · Animación · View Transitions: la imagen nueva debe estar lista
Para que la miniatura "vuele" al visor, ambas imágenes comparten `view-transition-name` y la del visor usa al principio la **misma URL ya cargada** (`currentSrc`). La versión grande se pide al terminar la transición; si no, la animación muestra un hueco.
**Aplicar:** transiciones entre listado y detalle (OBJECT LAB, portfolio).

## 2026-12-05 · Accesibilidad · Marcar el idioma de las citas
Un texto en otro idioma dentro de una página en español (p. ej. la línea de crédito de un museo) debe llevar `lang="en"`: el lector de pantalla cambia de voz y lo pronuncia bien. Mejor que traducir textos oficiales.
**Aplicar:** siempre que citemos títulos, créditos o frases en otro idioma.

## 2026-12-05 · Licencias · "Datos abiertos" no significa que todo el contenido sea libre
En la API del Art Institute of Chicago los datos son CC0 salvo el campo `description` (CC-BY). Hay que leer la licencia campo a campo.
**Aplicar:** revisar el bloque de licencia de cada API antes de reutilizar textos.

## 2026-12-04 · Git · Iniciar sesión en GitHub desde Windows
Git para Windows incluye **Git Credential Manager**: la primera vez que haces `git push`, abre una ventana "Connect to GitHub" → navegador → autorizar. Es más sencillo que `gh auth login` (que pide copiar un código de un solo uso) y guarda la credencial de forma segura en Windows.
**Aplicar:** para subir cambios basta con `git push`; `gh` solo hace falta para pull requests o issues desde la terminal.

## 2026-12-05 · Web Audio · El sonido solo puede empezar tras un gesto del usuario
Los navegadores bloquean el audio automático: el `AudioContext` arranca "suspendido" hasta que el visitante hace clic. Por eso el sonido de una web debe venir apagado y activarse con un botón. Además, es lo correcto: nadie quiere que una web le hable sin pedirlo.
**Aplicar:** cualquier experiencia con sonido. Botón visible con `aria-pressed`; crear el `AudioContext` dentro del clic.

## 2026-12-05 · Creative coding · Sonido sin archivos: ruido + filtro + LFO
Casi todos los ambientes naturales salen de ruido blanco filtrado. Un filtro paso bajo da mar, uno paso alto da lluvia y uno de banda da viento. Un oscilador muy lento (LFO) que mueve el volumen los hace "respirar".
**Aplicar:** GASTRO (chisporroteo, hervor), HABITAT (lluvia en la ventana) sin licencias de audio.

## 2026-12-05 · Matemáticas · Zoom hacia un punto
Para acercarse sin que el punto bajo el ratón se mueva: `x' = P − (P − x) · s'/s`. Aquí `x` es el desplazamiento actual, `s` el aumento actual, `s'` el nuevo aumento y `P` el punto. Con origen de transformación `0 0`, la fórmula sirve para la rueda, el pellizco y los botones.
**Aplicar:** visores de producto (OBJECT LAB), planos (HABITAT).

## 2026-12-05 · Animación · Suavizar por tiempo, no por fotograma
`x = lerp(x, objetivo, 0.06)` en cada fotograma va más rápido en una pantalla de 144 Hz que en una de 60 Hz, y casi no avanza si el navegador ralentiza la página. La solución es calcular el factor con el tiempo transcurrido: `k = 1 − 0.94^(dt / 16.7)`.
**Aplicar:** todo movimiento que "persigue" un objetivo (luz, cámara, cursor).

## 2026-12-05 · Experiencia · Un umbral convierte una web en un lugar
Una pantalla de entrada con una decisión real ("con sonido / en silencio") hace tres cosas a la vez: crea expectación, da el clic que los navegadores exigen para el audio y la inclinación, y respeta al visitante. Mal hecha (un loader vacío) solo retrasa.
**Aplicar:** experiencias con sonido o sensores. Nunca bloquear enlaces directos ni repetirla en la misma visita.

## 2026-12-05 · CSS 3D · Un pasillo con planos girados y una pista "sticky"
Para recorrer un espacio con el scroll sin WebGL:
1. Una pista alta con una vista `position: sticky` y `perspective`.
2. El avance por la pista se convierte en una cámara (`cam`).
3. Cada objeto se coloca en `translate3d(x, 0, cam + z)`.
4. Suelo y paredes son `div` grandes girados 90°, cuyo dibujo se desplaza con la cámara.

El sentido de los giros conviene comprobarlo en pantalla: aquí el suelo necesitó `rotateX(-90deg)` y las paredes `rotateY(90deg)`.
**Aplicar:** HABITAT (recorrer una casa), portfolio (sala de proyectos). Es también un ensayo de la cámara del modo 3D.

## 2026-12-05 · CSS 3D · En `preserve-3d`, un plano a profundidad 0 tapa lo que hay detrás
Dentro de un contexto `preserve-3d`, el navegador ordena por profundidad real. Un fondo plano en z = 0 oculta todo lo que tenga z < 0. Los fondos van fuera del contexto 3D, como hermanos anteriores, que se pintan por orden.
**Aplicar:** cualquier escena CSS 3D con fondo.

## 2026-12-05 · Leer variables CSS desde JS en cada fotograma
`getComputedStyle()` obliga al navegador a recalcular estilos: dentro de un bucle de animación es caro. Si la variable la escribió el propio JS con `element.style.setProperty`, se lee gratis con `element.style.getPropertyValue("--var")`. Regla: JS calcula y guarda; lo que JS escribió, JS lo lee de su propia copia.

## 2026-12-05 · CSS 3D · Una maqueta de arquitectura con planos CSS
Con la convención "plano del div = planta, +Z = altura":
- Suelos: `translate3d(x, y, z)`.
- Muros: `translate3d(x1, y1, z) rotateZ(ángulo del tramo) rotateX(90deg)` con `transform-origin: 0 0`. El alto del div se convierte en altura.
- Cámara: `rotateX(inclinación) rotateZ(giro)` sobre el mundo. Con inclinación 0 se obtiene la planta cenital gratis.
- Ocultar una planta: `opacity` en las caras (hojas), nunca en el grupo, porque `opacity < 1` en un `preserve-3d` lo aplana.

**Aplicar:** HABITAT, cualquier escena "de cajas" (OBJECT LAB: embalaje).

## 2026-12-05 · Geometría · Sombra de un bloque = envolvente convexa
La sombra en el suelo de un prisma de huella rectangular y altura `h` es la envolvente convexa de la huella y de la huella desplazada `−dirSol · h / tan(altura)`. Ocho puntos, algoritmo de cadena monótona y un `clip-path: polygon()`.
**Aplicar:** sombras baratas sin WebGL; también sirve para comprobar las sombras de Three.js en la Fase 3.

## 2026-12-05 · Negocio · Investigar el mercado ANTES de construir la demo
HABITAT v0.1 se construyó antes de buscar competidores. Después apareció Mediafels (Castelldefels), que vende casi la misma idea (maqueta desde planos, sol por hora, tabiques cortados) con más producto. La demo no se pierde (es aprendizaje y plantilla), pero hay que reorientar el posicionamiento y el aspecto.
**Aplicar:** en OBJECT LAB y GASTRO, una búsqueda de competidores de 30 minutos antes de escribir código.

## 2026-12-05 · Matemáticas · Validar un cálculo contra una fuente externa, con tolerancias según su redondeo
`sun.js` se dio por bueno al compararlo con tablas publicadas (timeanddate), no con nuestra propia intuición. Dos claves:
- La tolerancia depende de cómo redondea la referencia: si da minutos y grados enteros, exigir ±0,1° no tiene sentido.
- Un "fallo" puede estar en la definición, no en el cálculo. Con el sol bajo el horizonte, cada fuente aplica la refracción de forma distinta. Lo comprobamos razonando aparte: la puesta coincidía y el sol baja unos 10° por hora.

**Aplicar:** cualquier cálculo físico o financiero que el cliente vaya a creerse (soleamiento, cuotas, consumos).

## 2026-12-05 · Amortiguado exponencial por tiempo (cámara con inercia)
`x += (destino − x) · (1 − e^(−dt/τ))` llega igual a 30, 60 o 144 fps porque depende del tiempo, no de los fotogramas. τ es el "peso": 170 ms da una cámara que sigue al dedo sin sentirse lenta. El bucle se pide solo mientras falta camino (`return moving`), así que en reposo no consume nada.

## 2026-12-05 · Oscurecer una escena: una capa, no un filtro por elemento
`filter: brightness()` sobre planos grandes obliga a volver a pintarlos en cada cambio. Una sola capa semitransparente encima, animando solo su `opacity` (que la GPU compone sin repintar), da el mismo resultado. Además, con un degradado radial se convierte en un foco.

## 2026-12-06 · Datos · Derivar, no duplicar
Las listas `windows: ["N", "S"]` de cada estancia repetían información que ya estaba en los muros, y se contradecían: la escalera "tenía" ventana norte sin hueco dibujado. Al deducir las ventanas del perímetro, la plantilla tiene una sola fuente de verdad y el error apareció solo.
**Aplicar:** en cualquier plantilla de cliente (`house.js`, `exhibition.js`), lo que se pueda calcular a partir de otro dato no se escribe a mano.

## 2026-12-06 · Arquitectura · Ángulo de sombra vertical (VSA)
Para saber si un alero protege un hueco: `tan VSA = tan(altura del sol) / cos(γ)`, con γ el ángulo horizontal entre el sol y la normal de la fachada. La sombra del alero llega hasta `z_alero − vuelo · tan VSA`. Es la herramienta clásica de los arquitectos (transportador de sombras) y en código son tres líneas.
**Aplicar:** HABITAT (aleros, lamas, pérgolas); argumento de venta para estudios.

## 2026-12-06 · Producto · Que el texto se compruebe a sí mismo
Una nota de venta ("la pérgola corta el sol de verano") es una afirmación sobre la geometría. Si la página la comprueba con el mismo cálculo que dibuja la maqueta, cambiar un alero o una fecha no puede dejar el texto diciendo algo falso sin que nadie se entere.
**Aplicar:** todo texto de HABITAT que hable de sol, vistas o medidas lleva su `expect` y se verifica al cargar la página.

## 2026-12-06 · Rendimiento · No repintar lo que no cambia
Al reproducir el día se escribía `--lit` en las 224 caras en cada fotograma. Con sombras difuminadas (`box-shadow` con blur) cada escritura obliga a repintar: 38 fps. Redondear la luz a escalones de 0,02 (no se nota) y escribirla solo si cambia la deja en 60 fps. Para medirlo, desactivar cada efecto con una hoja de estilo inyectada y comparar los fps: así se ve qué cuesta.
**Aplicar:** cualquier animación dirigida por variables CSS (HABITAT, ART SPACE): cuantizar y comparar con el valor anterior antes de escribir.

## 2026-12-06 · Motion · Anclar el scroll al bloque, no al titular
El recorrido interpolaba la hora con el centro de la hora escrita: con el momento centrado en pantalla, el titular decía 7:30 y la maqueta 7:57. Anclando al centro del texto completo, la hora coincide; y el momento activo es el más cercano (no "el último que pasó"), si no va uno por detrás por un píxel de redondeo.
**Aplicar:** cualquier narrativa por scroll (HABITAT, ART SPACE): medir dónde lee el usuario y comprobar con un script que cada bloque centrado da su valor exacto.

## 2026-12-06 · 3D · Una cámara WebGL que copia la cámara CSS
Si una escena CSS 3D ya funciona (cámara, transiciones, clics, rótulos), no hace falta reescribirla para pasar a WebGL. Se puede reproducir su proyección: vista = espejo de y · traslado al ojo `(origen, perspective)` · matriz de `.world` · metros a px; proyección = perspectiva descentrada con foco `2·perspective/ancho`. La CSS queda invisible debajo y sigue recibiendo clics. Es el mismo enfoque que la mejora progresiva: primero lo que funciona en todas partes, encima lo mejor.
**Aplicar:** ART SPACE (pasillo CSS 3D) cuando dé el salto a WebGL.

## 2026-12-06 · 3D · Antes de buscar un fallo, comprobar que el efecto debería verse
Pasé un rato buscando por qué "no había sombras" y había dos causas, una de ellas falsa alarma: la sombra caía detrás del objeto desde esa cámara y sobre un suelo oscuro. Una escena mínima y un material blanco liso lo aclaran en dos pasos.
**Aplicar:** en 3D, aislar con una escena mínima y materiales planos antes de tocar parámetros.

## 2026-12-06 · Girar la cámara en CSS 3D = girar el mundo alrededor del ojo
CSS no tiene cámara: el ojo está a `perspective` px delante del plano z = 0. Para "girar la cabeza", el contenedor 3D gira con el ojo como centro: `translateZ(P) rotateX(pitch) rotateY(yaw) translateZ(−P)`. Lo que está en el infinito (un fondo 2D) no gira: se desplaza `P · tan(ángulo)`, igual que el punto de fuga. Con eso, fondo y paredes encajan.

## 2026-12-06 · Un estado que se dispara por quietud necesita memoria de "descartado"
Si la contemplación empieza al quedarse quieto, salir con Esc y seguir quieto la vuelve a disparar en bucle. Hay que recordar la obra descartada hasta que el visitante se mueva (`dismissed`).

## 2026-12-06 · Herramientas · Una pestaña en segundo plano no dibuja
Con el panel de vista previa oculto o la pestaña sin enfocar, el navegador pausa `requestAnimationFrame` y las capturas muestran un fotograma viejo: parece que un cambio no hace nada. Antes de concluir que algo falla, traer la pestaña al frente y mostrar el panel. Para capturas reproducibles, mejor un navegador sin interfaz (Edge headless con SwiftShader) y un modo `?shot` sin transiciones.
**Aplicar:** cualquier verificación visual con la vista previa o con capturas automáticas.

## 2026-12-06 · Comercial · El primer mensaje pide aprender, no vender
El primer contacto no lleva precio ni enlace a la demo: pide 20–30 minutos para entender cómo trabajan hoy. La demo y el dossier van después de escuchar el problema; así la conversación valida hipótesis en lugar de defender el producto.
**Aplicar:** cualquier validación con clientes (HABITAT, ART SPACE).

## 2026-12-06 · 3D · Para revisar una animación, congélala y captúrala sin interfaz
Con la ventana de la vista previa detrás, el navegador baja a 1–4 fps y las capturas salen viejas o a destiempo. Un parámetro que congela la animación en un punto (`?flyt=0.5`) y Edge headless con SwiftShader dan fotogramas exactos y repetibles; montados en una hoja se ve el movimiento entero de un vistazo (así apareció que la casa "encogía" a mitad del vuelo).
**Aplicar:** cualquier transición de cámara o intro.

## 2026-12-06 · 3D · Comprobar la luz con rayos, no con capturas
Para saber si entra el sol en una estancia, mirar una captura engaña (encuadre, muebles, exposición). Lanzar rayos hacia el sol desde una rejilla del suelo sobre la misma geometría da un número: el 18 % del estudio con sol a las 9:30 del 21 de diciembre.
**Aplicar:** validar las notas "Por qué así" también contra la escena 3D.

## 2026-12-06 · 3D · Las texturas "blancas" no son blancas
El estuco de Poly Haven tiene una reflectancia de ≈ 0,3; con sol directo no se nota, pero en un interior las paredes salen grises. Hay que llevar el color a la reflectancia real del material (≈ 0,8 un enlucido blanco), como ya se hizo con la tierra.

## 2026-12-07 · 3D · Con posprocesado, lo transparente se mezcla en HDR
Al pintar en un búfer intermedio (HalfFloat), el vidrio se mezcla antes de comprimir el rango: un vidrio al 12 % iluminado por el sol aportaba tanto brillo que velaba de gris todo el exterior. Pintando directo al lienzo se comprimía antes y no se notaba. Se encontró midiendo el color medio por zonas con y sin cada pase (el velo seguía con todos los pases apagados): no era el bloom, como parecía. Solución: menos opacidad dentro.
**Aplicar:** al añadir posprocesado, comparar con números (color medio por zonas) y no solo a ojo, y revisar los materiales transparentes.

## 2026-12-07 · CSS 3D · Al estrechar un espacio, revisa lo que pasa cerca de la cámara
- Al compactar el pasillo de ART SPACE (v0.11), las obras que quedaban atrás pasaban junto a la cámara aún medio giradas hacia el visitante: grandes, semitransparentes, como fantasmas.
- Con un pasillo ancho no se notaba porque quedaban fuera del encuadre. Cambiar una medida (ancho, separación) cambia qué entra en la vista cerca del ojo.
- **Regla:** tras cambiar la escala de un espacio, haz una captura en el punto de paso entre dos objetos, no solo frente a uno.

## 2026-12-07 · CSS 3D · Un objeto con la sección exacta del pasillo encaja solo
- La pared del fondo de ART SPACE (v0.12) tiene el mismo ancho, alto y `top` que el corte del pasillo y solo se mueve en z.
- Como suelo, techo y paredes salen de esa misma sección, la proyección encaja a cualquier distancia, sin calcular nada.
- Lo que hay detrás queda tapado por orden de pintado: va en otro contexto 3D, después en el HTML.
- **Aplicar:** para añadir arquitectura a un espacio CSS 3D, define cada pieza con las mismas variables (`--half`, `--eye`, `--wall-h`) que los planos existentes.
