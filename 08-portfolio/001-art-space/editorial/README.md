# ART SPACE · Modo editorial — "Luz de tarde" (v0.15)

Exposición online de PROJECT 001. Galería web **sin 3D y sin dependencias**: solo HTML, CSS, JavaScript y una tipografía libre alojada en el propio repositorio.

**Idea firma: el día pasa mientras recorres la exposición.** Al hacer scroll, la hora avanza de 16:00 a 20:30: la luz de la sala se desplaza y se vuelve más cálida, la pared cambia de tono, las sombras de los cuadros se alargan hacia el otro lado y un pequeño reloj marca la hora. El recorrido termina con la sala a oscuras a las 20:30.

**Novedades de la v0.15 — vaho**
- **La ficha de cada obra ya no es una tarjeta.** Bajo la obra flota un vaho cálido y oscuro, con volutas claras donde lo toca la luz de la lámpara, y el texto crema se lee sobre él.
- **Al detenerte, el vaho sube del suelo y respira**, y la nota de sala se condensa palabra a palabra, de borrosa a nítida. Al irte, la nota se evapora hacia arriba y el vaho vuelve a bajar.

**Novedades de la v0.14 — catálogo online**
- **Catálogo oscuro, simple y elegante** (referencia de estilo: casamomo.at; no se copia nada suyo, solo el tono). Fondo casi negro cálido y texto crema, un rótulo grande partido de lado a lado ("Luz de" / "tarde"), una frase grande alineada a la derecha y los datos en píldoras.
- **Rejilla de dos columnas desfasadas.** Cada obra ocupa un ancho según su tamaño real; debajo, el título pequeño, autor y fecha, y etiquetas con el tamaño en cm y el capítulo. Al pasar el ratón la imagen se acerca un poco.
- **Barra fija** con "Luz de tarde", "Obras" y un botón crema "Entrar a la sala", que lleva por las puertas al pasillo. En la entrada hay un enlace discreto: "o ver el catálogo".

**Novedades de la v0.13 — entrada directa**
- **Un clic y estás dentro.** La portada es una sola pantalla oscura: el título aparece suave, una frase explica cómo se recorre y un botón dice "Entrar". El sonido es una casilla (marcada; Esc entra en silencio).
- Al pulsar, la luz de la puerta llena la pantalla, aparecen las puertas de la sala y se abren solas: lámparas, travelling y primera obra. Ya no hay que elegir modo ni bajar por la portada con la imagen grande.
- La portada clásica (h1, datos, detalle de Monet) sigue en el HTML para lectores de pantalla y buscadores, y vuelve a verse en el modo editorial (sin paseo o con "reducir movimiento").

**Novedades de la v0.12 — llegada, capítulos y sala final**
- **Entrada de cine.** Con el paseo activado, la sala te espera cerrada: dos puertas de madera con tiradores de latón y una placa. Al llegar se abren hacia dentro, las lámparas se encienden una a una con su clic (de la más cercana a la más lejana) y la cámara avanza sola hasta la primera obra. Cualquier gesto (rueda, toque, tecla) detiene el avance.
- **Textos en la pared.** Tres capítulos pintados en la pared como el vinilo de un museo: *I. El tiempo que hace*, *II. La luz en pedazos*, *III. La última luz*. Se configuran en `exhibition.js` (`chapters`). Los lectores de pantalla los oyen al llegar a la primera obra de cada capítulo.
- **Sala final.** El pasillo ya no acaba en una ventana: termina en una pared con un nicho de arco, donde cuelga sola la última obra (*Nenúfares*), con un banco delante y la línea "Fin del recorrido".

**Novedades de la v0.11 — pasillo compacto**
- **Más íntimo.** El pasillo es más estrecho y bajo, y las obras están más juntas (750 px en lugar de 1000): se ven tres o cuatro a la vez, como en un pasillo de museo. Inspirado en el ritmo de 100yearsmonet.com, sin copiar su firma (canal de agua, arco): la identidad cálida de la sala se mantiene.
- **Marcos dorados y lámparas de cuadro.** Cada obra lleva un marco de pan de oro con bisel y una lámpara de latón encima que proyecta un cono de luz sobre el lienzo.
- **Pasillo central de piedra pulida.** Una franja oscura y brillante con cantos de latón, flanqueada por el parquet. Refleja las obras.
- **Las obras que dejas atrás vuelven antes a la pared** y se desvanecen antes de pasar a tu lado, para que no crucen la vista.

**Novedades de la v0.10 — materiales reales**
- **Suelo de parquet real.** Es una fotografía de tablas largas de roble (Poly Haven, CC0) que avanza con el paseo, en lugar del parquet dibujado con SVG.
- **Paredes y techo de estuco.** Una textura real de estuco, multiplicada sobre el color de la pared, da relieve y poros al yeso.
- **Peso:** dos imágenes de 1K, unos 250 KB en total. Solo se cargan al entrar en el pasillo.

**Novedades de la v0.9 — sala en penumbra**
- **Toda la sala es como el final.** El pasillo está en penumbra desde la primera obra, con un tono más oscuro y cálido (sombra pardo-rojiza). Sobre cada obra cae un foco estrecho y bajo ella hay un charco de luz en el suelo: claroscuro, la obra es lo único que brilla. La ventana muestra un crepúsculo que se hace noche a lo largo del paseo.
- Se configura en `exhibition.js`: `hours.night` igual a `hours.start`. Para volver a la tarde que se apaga, basta con poner otra hora (p. ej. "19:15").

**Novedades de la v0.8 — otro nivel de inmersión**
- **Sonido en el espacio.** Cada obra cercana suena desde su sitio (audio 3D con HRTF): la oyes en su pared, crece al acercarte y se queda atrás al pasar. Si giras la mirada, el sonido gira contigo. Mejor con auriculares.
- **Mirar alrededor.** Con el ratón (o inclinando el móvil) giras la cabeza hasta 12° a los lados y 6° arriba y abajo. Ves las paredes, el techo y las obras de lado. Al contemplar, la mirada se centra sola.
- **Atravesar el cuadro.** Si sigues quieto 5 s más durante la contemplación, la obra avanza hasta llenar la pantalla (con la imagen de 1920 px) y su ambiente sube mientras los demás se apagan. Un paso o Esc te devuelven a la sala.
- **Cae la noche.** Desde las 18:40 la luz natural se va apagando. A las 19:15 se oye el clic de los interruptores y se encienden focos cálidos sobre cada obra, con el zumbido suave de la sala. La hora se configura en `exhibition.js` (`hours.night`).
- **Con movimiento reducido** no hay pasillo: no se gira la mirada ni se entra en el cuadro. El sonido y la noche (su sonido) siguen.

**Novedades de la v0.7 — refinamiento visual**
- **Arquitectura y luz natural.** El pasillo tiene techo con lucernario: una franja de cielo que baña de luz cada obra desde arriba (un abanico de luz en la pared, desplazado con el paseo). Hay penumbra en las uniones de suelo, techo y paredes (oclusión ambiental).
- **Materiales.** El parquet tiene tablas de tonos distintos y juntas desfasadas. El suelo refleja la ventana con una estela difusa, como la madera encerada.
- **Sombras y reflejos.** Cada cuadro tiene canto, sombra de contacto y penumbra hacia abajo, coherentes con la luz cenital. El reflejo en el suelo es más tenue.
- **Escala real.** El tamaño de cada obra sale de sus medidas reales (`size` en `exhibition.js`, de la API del museo): el Seurat de 3 m domina; el Hokusai de 38 cm es íntimo.
- **Cartela de sala.** Bajo cada obra hay una tarjeta con jerarquía editorial (número, título en Fraunces, autor y fecha). Tiene fondo propio para mantener el contraste AA.
- **Cámara con inercia.** El scroll marca el destino y la cámara lo alcanza con suavidad (amortiguado exponencial por tiempo). La rueda del ratón ya no avanza a saltos.
- **Contemplación como un foco de teatro.** Al detenerte, la obra se acerca despacio, la sala cae en penumbra con un óvalo de luz sobre el cuadro, y el haz de la ventana sigue visible. Ahora es una sola capa, más barata que filtrar cada plano.

**Novedades de la v0.6 — un fondo más sensible**
- **Ventana al atardecer.** Al fondo del pasillo hay una ventana en arco. Su cielo cambia con la hora: azul de tarde a las 16:00, naranja a las 18:00 y violeta a las 20:30, y el sol baja por ella. Crece a medida que te acercas.
- **Las paredes se tiñen de cada obra.** La pared y el suelo junto a cada cuadro recogen su color (el aura de `exhibition.js`), como luz rebotada. El tinte aparece al acercarte y se apaga al pasar.
- **Haz de luz y polvo.** Un haz cálido entra por la ventana y cae sobre el suelo, con motas de polvo que flotan en él (un `canvas` ligero, a 30 fps). Las motas se alejan al caminar.
- **Materiales más ricos.** Yeso con textura en las paredes, paneles y zócalo, vetas en el parquet y un reflejo suave de cada obra en el suelo. Las texturas son ruido SVG generado: no hay archivos de imagen.
- **Con movimiento reducido** no hay polvo. La ventana y los colores se mantienen, sin animación.

**Novedades de la v0.5 — el paseo**
- **Pasillo de verdad.** El modo paseo es ahora un pasillo en CSS 3D, sin librerías: suelo de tablas, dos paredes y la luz de la tarde entrando por el fondo. Las obras cuelgan alternando pared izquierda y derecha. Al avanzar con el scroll caminas por el pasillo; cada obra se separa de la pared y te mira cuando llegas a ella, y vuelve a la pared al pasar.
- **Detenerse ante la obra.** Si te quedas quieto unos 2 s delante de una obra, la sala se oscurece, la obra queda bajo un foco y aparece su nota de sala. Al volver a caminar, todo regresa.
- **Pasos y eco.** Con el sonido activado, oyes pasos suaves sobre el parquet al avanzar, alternando pie izquierdo y derecho, y los ambientes llevan un eco de sala. Todo está sintetizado.
- **Entrar paseando.** El umbral ofrece "Recorrer la sala como un paseo", marcado por defecto. La portada y el epílogo pasan a ser una "sala" de pantalla completa cada uno.
- **Con movimiento reducido**, el paseo vuelve a ser una obra por pantalla, sin 3D ni giros. Detenerse ante la obra sigue funcionando.

### Cómo funciona el pasillo (app.js 2b, styles.css 7d)
1. `.stage` es una **pista alta**: una pantalla por obra. Dentro, `.stage__view` se queda fija (`position: sticky`) y tiene `perspective`. Es el patrón *scrollytelling*: el scroll ya no mueve la página, mueve la cámara.
2. **Cámara:** `cam` = avance por la pista × 1000 px por obra.
3. **Cada obra** cuelga en `z = −(i + 1) · 1000`. Su posición respecto a la cámara es `cam + z`. Lejos, está en la pared, girada unos 78°; en el punto de mirar (220 px delante), gira hasta 0°. La transición usa `smoothstep`.
4. **Suelo y paredes** son planos de 5200 px girados 90° (`rotateX` / `rotateY`), que empiezan delante de la cámara. Sus tablas y paneles se desplazan con `--cam`, y eso crea la sensación de avanzar.
5. **La luz del fondo** queda *fuera* del espacio 3D. Si estuviera dentro, a profundidad 0, taparía todo lo que está detrás (ver E-010).

**Novedades de la v0.4 — inmersión**
- **Umbral de entrada.** La exposición empieza con la sala a oscuras y algo de luz colándose por debajo de la puerta. El visitante elige "Entrar con sonido" o "Entrar en silencio" (Esc entra en silencio). Al entrar, la luz de la puerta crece y la portada se enciende. Ese clic es el gesto que exigen los navegadores para el sonido y, en iPhone, para la inclinación. No aparece con un enlace directo a una obra ni si ya entraste en esta pestaña (`sessionStorage`).
- **La luz responde a ti.** El foco de luz se desplaza un poco hacia el ratón o hacia donde inclinas el móvil, y las sombras de los cuadros se mueven al lado contrario. El suavizado depende del tiempo, no de los fotogramas.
- **Modo paseo** (botón abajo a la derecha). Muestra una obra por pantalla. La obra que viene aparece girada en la pared lateral y lejos; al llegar se vuelve hacia ti, y al seguir se queda atrás. Hace de puente hacia el futuro modo 3D.

**Novedades de la v0.3**
- **Dirección audiovisual por obra.** Cada obra tiñe un poco la luz de la sala al acercarte (su *aura*). Si activas el **sonido de sala**, que viene apagado, suena un ambiente propio y muy suave: mar, lluvia, grillos, un reloj… Los sonidos se generan con código (Web Audio): no hay archivos de audio ni derechos de terceros.
- **Mirar de cerca.** En el visor, 2 detalles por obra con una nota breve. La imagen viaja hasta cada detalle. También hay zoom libre con la rueda, pellizcando o con las teclas + y −, y se puede mover arrastrando.
- **Plantilla para galerías.** Todo lo que cambia de una exposición a otra está en `exhibition.js`. Guía en [TEMPLATE.md](TEMPLATE.md).

## Cómo verla
```powershell
powershell -ExecutionPolicy Bypass -File tools\serve.ps1 -Root 08-portfolio\001-art-space\editorial
```
y abre http://localhost:5500/. Abrir `index.html` con doble clic también debería funcionar (🟡 sin comprobar; la fuente podría no cargar desde `file://`).

## Cómo está hecha (para estudiarla)
| Archivo | Qué hace | Concepto que practicas |
|---|---|---|
| `index.html` | Portada, recorrido (`<ol>`), epílogo, visor (`<dialog>`), reloj, botones de sonido, pie | HTML semántico, `<dialog>`, `aria-pressed`, precarga de fuentes |
| `styles.css` | Tokens, `@font-face`, retícula de 12 columnas, sistema de luz con variables, animaciones, visor | Variables CSS, `clamp()`, grid, `@keyframes`, `prefers-reduced-motion`, View Transitions |
| `exhibition.js` | **Configuración**: colección, horas, luz de la sala y las 8 obras (con sonido, aura y detalles) | Arrays y objetos; separar datos y código |
| `app.js` | Fichas, **el día pasa**, aura por obra, obras que se iluminan, visor con transición, **mirar de cerca**, sonido, **modo paseo**, **luz que responde**, **umbral** | DOM, eventos, `requestAnimationFrame`, interpolación, `IntersectionObserver`, View Transitions, Pointer Events, transformaciones |
| `ambience.js` | Motor de sonido: 8 "recetas" de ambiente generadas con ruido y osciladores | Web Audio API: nodos, filtros, LFO, envolventes, fundidos |
| `fonts/` | Fraunces (subconjunto latino, WOFF2) + licencia OFL | Tipografía web autoalojada |

Orden recomendado de lectura: `index.html` → `exhibition.js` → `styles.css` (secciones 0–4) → `app.js` (secciones 1–2) → `ambience.js` → el resto.

### Cómo funciona "el día pasa" (app.js, sección 2)
1. Se calcula cuánto has avanzado: `p = scroll actual / scroll máximo` (0 a 1).
2. Hay tres "fotografías" de la luz (16:00, ~18:30, 20:30), definidas en `exhibition.js`. Se mezclan los valores de las dos más cercanas con una interpolación lineal: `a + (b − a) · t`.
3. **Aura:** se mide la cercanía de cada obra al centro de la pantalla, de 0 a 1. Con ella se mezclan los colores de las obras visibles y se tiñe la luz, como máximo un 35 %. La obra más cercana elige el ambiente de sonido.
4. El resultado se escribe en variables CSS (`--wall-rgb`, `--light-rgb`, `--sun-x`, `--shadow-x`…). El CSS solo usa esas variables: no sabe nada del scroll.
5. `requestAnimationFrame` limita el cálculo a una vez por fotograma.

### Cómo funciona "mirar de cerca" (app.js, sección 4b)
La imagen se mueve con `translate(x, y) scale(s)` dentro de un marco que la recorta.
- **Para ir a un detalle** en (x %, y %), se calcula el desplazamiento que pone ese punto en el centro.
- **Para acercarse sin que el punto bajo el ratón "se escape"** se usa `x' = P − (P − x) · s'/s`.
- **Al pasar de ×1,5**, se descarga una versión de 3840 px (si el original es tan grande). Solo sustituye a la anterior cuando ya está lista.

### Cómo funciona el sonido (ambience.js)
- **Ruido blanco filtrado:** grave = mar, agudo = lluvia, de banda = viento.
- **Un LFO (oscilador muy lento):** hace "respirar" el volumen.
- **Eventos al azar:** gotas, pájaros, grillos y el tictac de un reloj.
- **Al cambiar de obra:** el ambiente anterior se funde en 2,5 s.
- **Política de los navegadores:** el audio solo puede empezar tras un clic del visitante, y por eso viene apagado.
- **Pestaña oculta:** el sonido se pausa.

## Decisiones de diseño (VISION)
- **Concepto:** "cubo blanco con luz de tarde", ahora con tiempo: la luz es el hilo narrativo de la exposición y del recorrido.
- **Tipografía:** Fraunces (serif de "estilo antiguo suave", licencia OFL) en ligera y cursiva para títulos y textos de sala; sans del sistema para datos. Alojada en el repo: sin peticiones a Google.
- **Portada:** título enorme en dos líneas ("Luz de / *tarde*") y un detalle de los *Almiares* de Monet que **se enciende** al cargar.
- **Recorrido:** una obra por pared, alternando lados. Cada obra está en penumbra hasta que llegas a ella y entonces **se ilumina**.
- **Visor:** la miniatura se expande hasta la sala oscura (View Transitions API); al cerrar, vuelve a su sitio. Detrás de la obra, un resplandor muy tenue de su aura.
- **Sonido:** "se oye antes de notarse". Volumen bajo, fundidos largos y nada de música: el sonido es ambiente de sala, no protagonista.
- **Mirar de cerca:** imita al guía de una sala pequeña, que señala un detalle cada vez.
- **Epílogo:** "20:30 — La luz se ha ido". Cierra la historia y ofrece volver a las 16:00.
- **Textura:** ruido muy suave sobre la pared (yeso), por debajo del contenido; nunca sobre las obras.
- **Qué NO hicimos a propósito:** cursor personalizado, scroll suavizado artificial, loader y sonido automático. Perjudican la accesibilidad o no aportan al concepto.

## Accesibilidad y calidad (comprobado el 2026-12-05 en el navegador)
- [x] Un `h1`, encabezados en orden, enlace "Saltar al recorrido". Auditoría propia por script: todos los botones y enlaces tienen nombre, todas las imágenes tienen `alt`, sin `id` duplicados.
- [x] Toda la ficha es clicable; el elemento accesible es un único `<button>`.
- [x] Teclado: Enter abre, ← → cambian de obra, + y − acercan y alejan, Esc cierra (con transición, la obra vuelve entera) y el foco vuelve a la obra vista.
- [x] Foco visible, también en los botones nuevos.
- [x] Contrastes AA: tokens a las 16:00 y a las 20:30. Visor y botones nuevos medidos con script, mínimo 8:1.
- [x] El sonido viene apagado y es un botón con `aria-pressed`. Los dos botones (página y visor) comparten estado. Las notas de los detalles se anuncian con `aria-live="polite"`.
- [x] El reloj es decorativo (`aria-hidden`); la hora no transmite información necesaria.
- [x] `prefers-reduced-motion`: sin entrada animada, sin penumbra ni transiciones, y el zoom salta al detalle sin viaje (revisado en el código, 🟡 sin emular). La luz sigue cambiando: es color, no movimiento.
- [x] Sin desbordamiento horizontal a 375 px y 1440 px. En móvil, al pulsar un detalle la imagen vuelve a la vista.
- [x] Los 16 detalles caen sobre lo que nombran (revisados uno a uno con capturas).
- [x] Los 8 ambientes se ejecutan sin errores (🟡 sin escucharlos: el navegador de pruebas no tiene altavoces; **pendiente de que el fundador los escuche y ajuste volúmenes**).
- [x] v0.4 · Umbral: es un `<dialog>` modal con foco inicial en "Entrar con sonido". Esc entra en silencio, el foco pasa al título y el scroll queda bloqueado detrás. Contraste de 8:1 y 15:1.
- [x] v0.4 · Modo paseo: probado a 1440 y 375 px, sin desbordamiento. El visor se abre desde el paseo y devuelve el foco. Al desactivarlo, todo vuelve al diseño normal.
- [x] v0.4 · Movimiento reducido: sin luz que sigue al ratón, sin inclinación, sin animación del umbral y sin giro en el paseo (que solo encaja las obras). Revisado en el código, 🟡 sin emular.
- [x] v0.5 · Pasillo probado a 780 y 375 px, sin desbordamiento. El visor se abre desde el pasillo y al cerrarlo vuelves delante de la obra. Al tabular hasta una obra, caminas hasta ella. Al desactivar el paseo, todo vuelve al diseño normal. Sin errores en la consola.
- [x] v0.5 · Contemplación: el texto pasa a claro sobre la sala oscurecida (contraste ≥ 8:1).
- [x] v0.6 · Fondo probado a 780 y 375 px: el cielo de la ventana cambia con la hora (16:00 → 20:30), las paredes toman el aura de la obra cercana, el polvo se dibuja en el haz y no hay errores en la consola. **Pendiente de verificar:** fluidez real en el PC y en el móvil (la vista previa no sirve para medirla, E-009).
- [x] v0.7 · Probado a 1280 y 375 px: techo, bañado de pared y cartelas visibles; contemplación con acercamiento (la obra pasa de z −220 a −130); cámara con inercia (un salto de 400 px se completa en ~1 s); visor, paseo on/off y caminar con el teclado siguen funcionando; contraste de la cartela ≥ 4,8:1; sin desbordamiento a 375 px; sin errores en la consola. **Pendiente de verificar:** fluidez real a 60 fps en el HP OMEN y en un móvil.
- [x] v0.8 · Probado a 1280 y 375 px: mirar alrededor (yaw 9,2°, el punto de fuga se desplaza −146 px, coherente con las paredes); atravesar el cuadro (el Seurat cubre la pantalla, z = 469 px; Esc vuelve a la sala y no reinicia solo); noche a las 19:15 (velo gradual desde las 18:40, focos en las paredes); visor y paseo siguen funcionando; sin desbordamiento; sin errores en la consola con el sonido activado. **Pendiente de verificar de oído:** sonido en el espacio, clics y zumbido (no se pueden escuchar aquí). **Pendiente:** fluidez real en el HP OMEN y en un móvil.
- [x] v0.9 · Penumbra desde el inicio probada a 1280 y 375 px: focos en las paredes, charcos en el suelo, sin desbordamiento y sin errores. Las cartelas mantienen su fondo claro, así que el contraste AA no cambia.
- [x] v0.10 · Texturas reales probadas a 1280 y 375 px: cargan solo en el pasillo (119 KB + 129 KB), sin desbordamiento y sin errores. **Pendiente:** fluidez real en el HP OMEN y en un móvil (ahora los planos repintan una imagen al avanzar).
- [x] v0.11 · Pasillo compacto probado a 1280 y 375 px: marcos, lámparas y franja de piedra visibles; las obras que pasan ya no cruzan la vista como "fantasmas"; el visor abre y cierra; sin desbordamiento a 375 px; sin errores en la consola. **Pendiente:** fluidez real en el HP OMEN y en un móvil; repasar la contemplación y la inmersión profunda con calma (en el panel de pruebas solo se comprobó el visor).
- [x] v0.12 · Probado a 1280 y 375 px: las puertas se abren al llegar, las lámparas se encienden en orden y la cámara llega sola a la primera obra (cam 530) y empieza a contemplarla; capítulos legibles en la pared; sala final con nicho, banco (más estrecho que el pasillo en móvil) y última obra de frente; contemplación e inmersión profunda en la última obra; sin desbordamiento a 375 px; sin errores en la consola. **Pendiente de verificar:** los clics de las lámparas con sonido (de oído) y la fluidez del travelling en el HP OMEN y en un móvil.
- [x] v0.13 · Entrada probada a 1280 y 375 px: "Entrar" lleva sin scroll a las puertas, se abren, la cámara llega a la primera obra (cam 530) y la contempla; Esc entra en silencio con el mismo recorrido; el foco queda en el h1 (oculto a la vista); sin desbordamiento ni errores. **Pendiente:** probarlo con lector de pantalla (NVDA).
- [x] v0.14 · Catálogo probado a 375, 768 y 1280 px: "o ver el catálogo" entra sin paseo; rejilla desfasada en 2 columnas (1 en móvil); el visor abre y cierra desde el catálogo; "Entrar a la sala" lleva a las puertas y a la primera obra (cam 530); el botón de paseo del pasillo vuelve al catálogo; sin desbordamiento ni errores. Contraste calculado: crema ≈ 15:1, atenuado ≈ 8:1, acento ≈ 8:1 (**estimado**, pendiente de medir con una herramienta).
- [x] v0.15 · Vaho probado a 1280 y 375 px: las palabras empiezan invisibles y se condensan en orden (la primera a 0,07 de opacidad a los 0,7 s); la nota ocupa 105 px al detenerse y 0 al irse; sin desbordamiento ni errores. **Pendiente:** contraste medido (estimado ≈ 12:1) y fluidez del desenfoque en un móvil modesto.
- [ ] Pendiente: fluidez real del pasillo en el equipo de referencia y en un móvil modesto (el panel de pruebas va a 1 fps, ver E-009). Escuchar los pasos y el eco.
- [ ] Pendiente: probar en un móvil real la inclinación (Android sin permiso; iPhone pide permiso al entrar).
- [ ] Mejora posible: en móvil los botones de abajo quedan como iconos (el nombre sigue disponible para lectores de pantalla); valorar si se entienden.
- [ ] Pendiente: lector de pantalla real (NVDA).
- [ ] Pendiente: Lighthouse (LCP) y rendimiento del fondo `fixed` repintado al hacer scroll en móviles modestos.
- [ ] Pendiente: probar en Firefox y Safari (transición del visor, Web Audio, pellizco en iPhone).
- [ ] Limitación conocida: sin JavaScript no se ven las obras (se arreglará con un paso de *build* en la Fase 3).

## Créditos y licencias
- Imágenes: Wikimedia Commons, dominio público (Hokusai: CC0).
- Datos: API del Art Institute of Chicago, CC0. Sin su campo `description` (CC-BY): las notas son propias.
- Tipografía: Fraunces © The Fraunces Project Authors, SIL Open Font License 1.1 (`fonts/OFL.txt`).
- Sonido: sintetizado en el navegador por `ambience.js` (sin grabaciones).
- Texturas del pasillo (`textures/`): `wood_floor` y `white_stucco_02` de Poly Haven (Dimitrios Savva), CC0 (polyhaven.com/license: uso comercial, sin atribución obligatoria). Copiadas de `003-habitat/demo/textures/` y recomprimidas a calidad 72 (unos 120 KB cada una). Licencia comprobada el 2026-12-06.
- Código y textos: Creative Engineering Lab.
