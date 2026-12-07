# CHANGELOG

Formato: fecha · tipo · descripción. Solo cambios relevantes.

## 2026-12-04 — Bootstrap V1
- **chore:** estructura inicial de carpetas `00-academy` … `10-experiments`, `knowledge/`, `.claude/`.
- **docs:** sistema de memoria (`CLAUDE.md`, `AGENTS.md`, `STATE.md`, `ROADMAP.md`, `CHANGELOG.md`, `knowledge/*`).
- **docs:** roadmap de 90 días, especificación de PROJECT 001 — ART SPACE, Sesión 001.
- **chore:** subagentes SCOUT y PROOF; reglas de calidad y seguridad.
- **chore:** primer commit en la rama `bootstrap/v1` y push a GitHub.
- **docs:** análisis de tendencias de Higgsfield y propuesta EXP-001.

## 2026-12-05 — Benchmark dverso studio
- **docs:** `07-inspiration/studios/dverso/` (análisis del estudio, desglose de 5 proyectos, biblioteca de 22 técnicas, ruta de aprendizaje).
- **docs:** visión del estudio en `ROADMAP.md`; decisiones D-007 (referencia dverso) y D-008 (ART SPACE empieza por el modo editorial); biblioteca ampliada.

## 2026-12-05 — ART SPACE · modo editorial V0.1
- **feat:** exposición "Luz de tarde" (8 obras de dominio público, 1830–1906) en HTML/CSS/JS sin dependencias: recorrido alternado, visor `<dialog>` con teclado, enlace directo `#obra`, responsive, reduced motion.
- **chore:** `tools/serve.ps1` (servidor local) y `.claude/launch.json`.
- **docs:** decisiones D-009 y D-010; errores E-004 a E-006; tres lecciones nuevas.
- **fix (VISION):** portada con detalle de Monet en la mitad derecha; datos de portada más legibles; procedencia del museo separada y marcada como inglés.

## 2026-12-05 — ART SPACE · "Luz de tarde" v0.2 (nivel Awwwards)
- **feat:** idea firma "el día pasa": el scroll mueve la hora de 16:00 a 20:30 (luz, pared, sombras y reloj).
- **feat:** tipografía Fraunces (OFL) alojada; portada con título en dos líneas y entrada animada; obras que se iluminan al llegar; transición miniatura → visor (View Transitions API); epílogo 20:30; textura de pared.
- **docs:** decisiones D-011 y D-012; lección sobre interpolar estados con variables CSS.

## 2026-12-05 — ART SPACE · "Luz de tarde" v0.3
- **feat:** dirección audiovisual por obra. El aura tiñe la luz de la sala. El sonido de sala es opcional y está sintetizado con Web Audio (`ambience.js`, 8 ambientes, apagado por defecto).
- **feat:** "Mirar de cerca", con 2 detalles y notas por obra, zoom libre (rueda, pellizco, teclas + y −, arrastre) e imagen de 3840 px al acercarse.
- **feat:** plantilla para galerías. `artworks.js` pasa a `exhibition.js` (configuración única), `TEMPLATE.md` y textos `EDITAR` en `index.html`.
- **fix:** las transiciones omitidas por el navegador ya no dejan errores en la consola. En móvil, la imagen vuelve a la vista al elegir un detalle.
- **docs:** decisiones D-013 y D-014, errores E-007 y E-008, tres lecciones, README v0.3 con la auditoría de calidad.

## 2026-12-05 — ART SPACE · "Luz de tarde" v0.4 (inmersión)
- **feat:** umbral de entrada (sala a oscuras, "Entrar con sonido / en silencio", luz bajo la puerta).
- **feat:** la luz y las sombras responden al ratón y a la inclinación del móvil, con suavizado por tiempo.
- **feat:** modo paseo, con una obra por pantalla que gira en perspectiva al pasar.
- **docs:** D-015, E-009, dos lecciones, README v0.4.

## 2026-12-05 — ART SPACE · "Luz de tarde" v0.5 (el paseo)
- **feat:** pasillo en CSS 3D (suelo, paredes, luz al fondo, obras en ambas paredes que se vuelven hacia ti).
- **feat:** detenerse ante la obra: oscuridad alrededor, foco y nota de sala.
- **feat:** pasos sobre parquet y eco de sala sintetizados (`Ambience.step`, reverberación por convolución).
- **feat:** "Recorrer la sala como un paseo" en el umbral; portada y epílogo como salas de pantalla completa; el paseo se recuerda en la pestaña.
- **docs:** D-016, E-010, dos lecciones, README v0.5.
- **fix:** portada en español: el museo aparece como "Instituto de Arte de Chicago" (portada, fichas y créditos; el nombre oficial en inglés se mantiene marcado con `lang="en"`). "ART SPACE" se mantiene como nombre de marca.

## 2026-12-05 — ART SPACE · "Luz de tarde" v0.6 (un fondo más sensible)
- **feat:** ventana en arco al fondo del pasillo con el cielo de la hora (`light[].sky` en `exhibition.js`) y un sol que baja.
- **feat:** paredes y suelo se tiñen con el aura de la obra cercana (luz rebotada).
- **feat:** haz de luz con polvo en suspensión (`canvas`, 80 motas, 30 fps, se pausa fuera del pasillo, con la pestaña oculta y con movimiento reducido).
- **feat:** materiales: yeso, paneles y zócalo, vetas del parquet (ruido SVG) y reflejo de las obras en el suelo.
- **docs:** D-017, una lección, README v0.6.

## 2026-12-05 — HABITAT · demo v0.1 "Casa Albar"
- **chore:** HABITAT pasa a proyecto activo; ART SPACE en pausa (D-018).
- **docs:** `08-portfolio/003-habitat/SPEC.md` y `README.md` (brief, mercado, propuesta comercial).
- **feat:** demo `003-habitat/demo/`: maqueta CSS 3D generada desde `house.js`, vistas Maqueta, Exterior y Planta, giro con arrastre, botones y teclado, sol aproximado (3 fechas y hora), sombras en la parcela, horas de sol por estancia, noche, ficha técnica y formulario de demostración.
- **chore:** vista previa `habitat-demo` (puerto 5501) en `.claude/launch.json`.
- **docs:** D-018, D-019 y dos lecciones (maqueta CSS 3D, sombra por envolvente convexa).

## 2026-12-05 — HABITAT · investigación de mercado
- **docs:** `09-market-research/habitat/MARKET-2026-12.md`: competidores directos (Mediafels, Urbania 3D y otros), sustitutos con precios publicados (renders, planos 3D, tours 360°/Matterport), canal (Idealista y Fotocasa admiten tours 3D) y tamaño (139.016 visados de obra nueva en 2025, 26.430 unifamiliares).
- **docs:** lección "investigar el mercado antes de construir".

## 2026-12-05 — HABITAT · posicionamiento
- **docs:** D-020: estudios de arquitectura como prioridad (variante "proyecto") y villa singular para inmobiliarias de lujo como segunda línea (variante "venta"), con el mismo motor.
- **docs:** SPEC v0.2 reorientada (sol astronómico real, aleros, notas del arquitecto, temas por estudio, planta con cotas) y guion de conversaciones `09-market-research/habitat/GUION-ESTUDIOS.md`.

## 2026-12-05 — HABITAT · sol astronómico real
- **feat:** `demo/sun.js`: posición solar con el algoritmo NOAA, zona horaria con horario de verano, y salida, puesta y mediodía por búsqueda numérica. Sin dependencias.
- **feat:** la demo usa la ubicación de `house.js` (`location`, `northOffset`), atajos de fecha (21 dic, 21 mar, 21 jun) y cualquier día del año. Las horas de sol por estancia se calculan para la fecha elegida.
- **test:** `demo/sun-test.html`: 31/31 comprobaciones frente a timeanddate.com (Madrid, 2026).
- **docs:** D-021 y una lección sobre validar contra una fuente externa.

## 2026-12-05 — ART SPACE · "Luz de tarde" v0.7 (refinamiento visual)
- **feat:** techo con lucernario, bañado de luz cenital sobre cada obra y oclusión ambiental en las uniones.
- **feat:** parquet con tablas de tonos distintos y juntas desfasadas; estela de la ventana en el suelo; reflejo de las obras más tenue.
- **feat:** sombras de contacto coherentes con la luz cenital; escala de cada obra según su tamaño real (`size`, API del Instituto de Arte de Chicago, CC0).
- **feat:** cartela de sala con jerarquía editorial y contraste AA; cámara con inercia; contemplación con acercamiento lento y velo de foco (sustituye el `filter` sobre los planos).
- **docs:** D-022, dos lecciones, README v0.7, componente `02-ui-components/css-3d-corridor/`.

## 2026-12-06 — HABITAT · aleros y huecos reales
- **feat:** huecos con antepecho y dintel; las ventanas de cada estancia se deducen de los muros (sale de `house.js` la lista `windows`).
- **feat:** aleros, voladizos y pérgola (`overhangs`) dibujados en la vista Exterior. El sol en cada estancia se calcula con el ángulo de sombra vertical (D-022).
- **feat:** la lectura dice qué estancias están "protegidas por aleros o pérgola" en ese momento; la lista marca "a la sombra del alero".
- **fix:** "Escalera y despensa" no tenía hueco al norte aunque la ficha lo decía; el ventanal sur se divide entre el salón y la cocina.
- **docs:** D-022 y dos lecciones (derivar en vez de duplicar; VSA).

## 2026-12-06 — HABITAT · notas "Por qué así"
- **feat:** sección "Por qué así" con 5 notas del arquitecto definidas en `house.js` (`notes`). "Verlo en la maqueta" lleva a su fecha, hora, vista, nivel y estancia, y la etiqueta de la maqueta muestra la nota activa.
- **feat:** el cálculo del sol comprueba cada nota y la página muestra si se cumple.
- **docs:** D-023, README, SPEC y una lección.

## 2026-12-06 — HABITAT · maqueta de estudio (interfaz e inmersión)
- **feat:** zócalo con canto, olivos, cipreses y arbustos (`trees` con especie y `shrubs` en `house.js`); sombras de árbol alargadas según el sol.
- **feat:** materiales (roble, piedra, madera, caliza, vidrio con montantes, piscina con borde), oclusión de contacto y canto oscuro en los muros cortados.
- **feat:** vista **Despiece** (plantas separadas con guías) y postes de la pérgola en Exterior.
- **feat:** rótulos de estancia sobre la maqueta, proyectados con `DOMMatrix` (clic = seleccionar; compactos en móvil y en Despiece) y hora junto a la maqueta.
- **perf:** luz por caras en escalones y escrita solo si cambia: de 38 a 60 fps al reproducir el día.
- **docs:** D-024, README, STATE y una lección.

## 2026-12-06 — HABITAT · "Un día en la casa" (D-025)
- **feat:** recorrido por scroll en el que avanza el día (6 momentos, hora y cámara continuas, hechos de sol calculados); intro en la que la maqueta se construye mientras amanece; dirección editorial (horas grandes en serif, números de sección, aparición de textos); en móvil la maqueta se fija arriba durante el recorrido.
- **docs:** D-025 y una lección.


## 2026-12-06 — HABITAT · capa WebGL con texturas reales (D-026)
- **feat:** `scene3d.js`: la misma casa en Three.js r187 con estuco, roble, madera de terraza, losas y tierra seca (Poly Haven, CC0), sombras reales (pérgola de lamas, árboles), carpintería, piscina con borde y ventanas encendidas de noche. La cámara copia la proyección CSS: el recorrido, la intro, los rótulos y los clics siguen igual. Respaldo CSS sin WebGL o con `?css`.
- **chore:** primera dependencia del laboratorio (Three.js, MIT, hash verificado) y recursos de terceros registrados en el README de HABITAT.
- **docs:** D-026, E-011 y dos lecciones.

## 2026-12-06 — ART SPACE · "Luz de tarde" v0.8 (otro nivel de inmersión)
- **feat:** sonido en el espacio: cada obra cercana suena desde su pared (PannerNode HRTF, `Ambience.field`); el oyente gira con la mirada (`Ambience.listen`).
- **feat:** mirar alrededor en el pasillo (±12° / ±6°) con el ratón o la inclinación del móvil; el mundo gira alrededor del ojo y lo lejano se desplaza con el punto de fuga.
- **feat:** atravesar el cuadro: tras 5 s de contemplación, la obra llena la pantalla (imagen de 1920 px) y su ambiente sube; Esc o un paso devuelven a la sala.
- **feat:** cae la noche (`hours.night`, 19:15): la luz natural se apaga poco a poco y, con un clic, se encienden focos cálidos sobre cada obra y suena el zumbido de la sala.
- **docs:** D-027, dos lecciones, README v0.8, componente `css-3d-corridor` ampliado.

## 2026-12-06 — HABITAT · llegada al cliente
- **docs:** `comercial/`: dossier A4 para estudios (sin precios, con captura real de la demo), `PRECIOS.md` interno con 3 paquetes 🔵 y `MENSAJES.md` con 5 borradores (los envía el fundador).
- **feat:** enlaces directos a un momento (`?view=…&hour=…&date=…&rot=…`) y modo captura `?shot` (sin transiciones ni brújula).
- **refactor:** la cámara WebGL usa una vista rígida y lleva la escala a la proyección; luz con menos relleno para que las sombras contrasten.
- **chore:** vista previa `habitat-comercial` (puerto 5502).

## 2026-12-06 — HABITAT · demo publicada (D-028)
- **chore:** rama `gh-pages` solo con la demo; publicada en https://daudad1999-art.github.io/gy/habitat/. `bootstrap/v1` sigue sin subir.

## 2026-12-06 — HABITAT · vista "Dentro" (D-029)
- **feat:** entrar en la casa: vuelo de la cámara desde la maqueta hasta la altura de los ojos, muros que suben y techo; mirar arrastrando, andar con flechas/WASD (con colisión), tocar el suelo para ir, cambiar de planta o de estancia; Esc o "Salir de la casa".
- **feat:** luz interior (manchas de sol con la sombra de la carpintería, relleno cálido, rebote en techos, luces de techo de noche), suelo hasta el horizonte con niebla y mobiliario de maqueta (`furniture` en `house.js`).
- **feat:** enlaces directos `?view=dentro&room=…&look=rumbo,inclinación` y `?flyt=` para revisar el vuelo.
- **docs:** D-029, README y dos lecciones.

## 2026-12-07 — ART SPACE · "Luz de tarde" v0.9 (sala en penumbra)
- **feat:** la sala está en penumbra durante todo el paseo (`hours.night` = `hours.start`): sombra más profunda y cálida, focos estrechos sobre cada obra y charcos de luz en el suelo bajo cada una.
- **feat:** cielo de la ventana en crepúsculo que se hace noche.
- **docs:** D-031 (renumerada: D-030 ya era de HABITAT), README v0.9.

## 2026-12-07 — HABITAT · posprocesado dentro de la casa (D-030)
- **feat:** oclusión ambiental (GTAO) y brillo suave en la vista Dentro; entran en 0,6 s al llegar; cielo dibujado en el lienzo dentro; vidrio al 6 %; `?nopost` para comparar.
- **chore:** 14 módulos de `examples/jsm` de Three.js 0.187.0 (MIT, hashes verificados) en `vendor/three/addons/`, cargados solo al entrar.
- **docs:** D-030, README (recursos de terceros y pruebas) y una lección.

## 2026-12-07 — ART SPACE · "Luz de tarde" v0.10 (materiales reales)
- **feat:** parquet de roble y estuco reales (Poly Haven, CC0) en suelo, paredes y techo, en lugar del ruido SVG; el estuco se multiplica sobre el color de la pared.
- **chore:** texturas copiadas de HABITAT y recomprimidas (≈250 KB en total, carga solo en el pasillo).
- **docs:** D-032, créditos en el README.

## 2026-12-07 — ART SPACE · "Luz de tarde" v0.15 (vaho)
- **feat:** en el pasillo, la cartela es un vaho cálido bajo la obra; al detenerte sube y la nota se condensa palabra a palabra; al irte se evapora.
- **docs:** D-037, README, STATE.

## 2026-12-07 — ART SPACE · "Luz de tarde" v0.14 (catálogo online)
- **feat:** catálogo oscuro y cálido: rótulo grande, frase escalonada, píldoras, rejilla de dos columnas desfasadas, etiquetas de tamaño y capítulo, barra fija con "Entrar a la sala"; enlace "o ver el catálogo" en la entrada.
- **docs:** D-036, README, STATE.

## 2026-12-07 — ART SPACE · "Luz de tarde" v0.13 (entrada directa)
- **feat:** portada de una pantalla (título, frase, "Entrar", casilla de sonido) que lleva sin scroll a las puertas y al pasillo; la portada con la imagen grande solo se ve en modo editorial.
- **docs:** D-035, README, STATE.

## 2026-12-07 — ART SPACE · "Luz de tarde" v0.12 (llegada, capítulos y sala final)
- **feat:** puertas que se abren al llegar al pasillo, lámparas que se encienden una a una con clic y travelling automático hasta la primera obra.
- **feat:** tres capítulos pintados en la pared (`chapters` en `exhibition.js`).
- **feat:** sala final: pared con nicho de arco, última obra sola y de frente, banco y "Fin del recorrido"; la cámara se detiene ante ella.
- **docs:** D-034, README, TEMPLATE, componente `css-3d-corridor`, lección.

## 2026-12-07 — ART SPACE · "Luz de tarde" v0.11 (pasillo compacto)
- **feat:** pasillo más estrecho y bajo, obras cada 750 px, marcos dorados con lámpara de latón y cono de luz, franja central de piedra pulida con cantos de latón.
- **fix:** las obras que quedan atrás ya no cruzan la vista como "fantasmas" (vuelven antes a la pared y se desvanecen antes); se cachea el ancho del suelo para no forzar el layout en cada fotograma.
- **docs:** D-033, README, componente `css-3d-corridor`, lección.

## 2026-12-07 — HABITAT · demo publicada actualizada
- **publish:** `gh-pages` 0fd0f4b, copia de `demo/` desde `bootstrap/v1` 9351fe5 (vista Dentro y posprocesado, D-029 y D-030), con permiso del fundador. Solo se subió `gh-pages`; `bootstrap/v1` sigue sin subir.
- **Comprobado:** la web publicada abre `?view=dentro&room=salon`, carga los 14 módulos de posprocesado y no da errores en la consola.
