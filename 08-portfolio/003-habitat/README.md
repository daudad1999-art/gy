# PROJECT 003 — HABITAT

Fichas de vivienda inmersivas para promotoras, inmobiliarias y estudios. Especificación: [SPEC.md](SPEC.md).

## Demo v0.1 · "Casa Albar" (vivienda ficticia)
Carpeta `demo/`: HTML, CSS y JS sin dependencias.

| Archivo | Qué hace |
|---|---|
| `house.js` | **Plantilla.** Ubicación (latitud, longitud, zona horaria y desvío del norte), estancias, muros, ventanas, exterior y bloques de sombra, en metros |
| `sun.js` | Posición del sol (algoritmo NOAA), salida y puesta. Sin librerías |
| `sun-test.html` | Prueba de `sun.js` frente a timeanddate.com: abrir en el navegador; debe decir "dentro de tolerancia" |
| `app.js` | Construye la maqueta CSS 3D, calcula el sol, ilumina, proyecta sombras y maneja la cámara |
| `styles.css` | Diseño y materiales; la luz llega en variables CSS |
| `index.html` | Textos de la vivienda (marcados con `EDITAR`), ficha y formulario de demostración |
| `fonts/` | Fraunces (SIL OFL 1.1, uso comercial permitido), copia de la de ART SPACE |
| `scene3d.js` | Capa WebGL (D-026): la misma casa con texturas reales, sombras suaves y luz física, con la cámara copiada de la maqueta CSS. Sin WebGL (o con `?css` en la URL) se queda la CSS |
| `vendor/three/` | Three.js r187 |
| `textures/` | 5 materiales de Poly Haven a 1K |

**Probar en local:** vista previa `habitat-demo` en `.claude/launch.json`, o:
```powershell
powershell -ExecutionPolicy Bypass -File tools\serve.ps1 -Port 5501 -Root 08-portfolio\003-habitat\demo
```
y abrir `http://localhost:5501/`.

### Qué incluye
- Vistas **Maqueta** (muros seccionados a 1,1 m), **Exterior** (volumen completo con cubierta y pérgola) y **Planta** (cenital). Con WebGL, además, **Dentro**: entrar en la casa a la altura de los ojos y recorrerla (D-029).
- Girar arrastrando (ratón y táctil), con botones o con las flechas. Selector de nivel.
- Sol **astronómico** (NOAA) para la ubicación del proyecto: atajos 21 dic, 21 mar y 21 jun, o cualquier día; hora de 6:00 a 23:00 y "Reproducir el día". Sombras en la parcela, fachadas más o menos iluminadas, mancha de sol en las estancias con sol y noche con ventanas encendidas.
- Lista de estancias con m², orientación y **horas de sol directo**. Es el equivalente en texto de la maqueta.
- Formulario que valida pero **no envía nada**, y lo dice.

### Pruebas hechas (2026-12-05, navegador integrado, Chromium)
- ✅ 375, 768, 1280 y 1920 px sin desbordamiento horizontal (se corrigió a 375 px).
- ✅ Vistas, niveles, estaciones, noche, selección desde la lista, flechas del teclado y formulario (error y éxito).
- ✅ Sin errores en la consola; un solo `h1`; la escena 3D está oculta a lectores de pantalla y descrita con `aria-label`.
- ✅ Sol: `sun-test.html`, 31/31 comprobaciones frente a timeanddate.com (D-021). También probado el 25 de octubre (cambio de hora) en la propia demo.
- ✅ Sol en estancias por geometría (D-022): cada hueco con su antepecho, su dintel y su alero, mediante el ángulo de sombra vertical. Comprobado el 21 dic (entra sol al sur), el 21 jun (aleros y pérgola protegen) y el 21 mar (la cocina sí, el salón no).
- ✅ Notas "Por qué así" (D-023): las 5 notas de Casa Albar pasan su comprobación con el cálculo del sol ("✓ El cálculo del sol lo confirma"). "Verlo en la maqueta" cambia la fecha, la hora, la vista, el nivel y la estancia; mover la hora o la fecha suelta la nota. Probado a 375 px sin desbordamiento (2026-12-06).
- ✅ Aspecto de maqueta de estudio (D-024), comprobado el 2026-12-06:
  - zócalo con canto, olivos, cipreses y arbustos;
  - materiales (madera, caliza, piscina con borde) y canto oscuro en los muros cortados;
  - vista **Despiece** con las plantas separadas;
  - rótulos de estancia sobre la maqueta (clic = seleccionar);
  - hora junto a la maqueta.
  
  Va a 60 fps al reproducir el día a 1280 px (antes de optimizar, 38). A 375 px los rótulos van en modo compacto y no hay desbordamiento.
- ✅ Recorrido "Un día en la casa" (D-025), comprobado el 2026-12-06: cada uno de los 6 momentos centrado en pantalla da su hora (±4 min) y su vista; 58–60 fps desplazándose a 1280 y 375 px; a 375 px la maqueta queda fija arriba, sin salto de página ni desbordamiento; intro sin errores en la consola. El modo de movimiento reducido está revisado en el código, no emulado.
- ✅ Capa WebGL (D-026), comprobada el 2026-12-06: coincide con la maqueta CSS (los rótulos caen en su estancia), Maqueta, Exterior, Despiece y noche; 60 fps en el recorrido a 1280 px (peor fotograma 17 ms) y a 375 px (calidad reducida: 1,25 px por píxel y sombras de 1024); `?css` deja la versión CSS; sin errores en la consola. ⏳ Sin medir en un móvil real ni en tu GTX 1660.
- ✅ Vista **Dentro** (D-029), comprobada el 2026-12-06 en el navegador integrado y con Edge headless:
  - entrada en vuelo desde la maqueta hasta 1,6 m, revisada fotograma a fotograma (`?flyt=0.15…0.9`): la casa crece sin saltos; los muros suben y aparece el techo al llegar;
  - andar con flechas/WASD con colisión contra muros y muebles (se para a 0,3 m), tocar el suelo para ir, cambiar de planta, ir a una estancia desde la lista, Esc y "Salir de la casa";
  - luz: manchas de sol con la sombra de la carpintería (salón el 21 dic; cocina el 21 mar), relleno cálido, techo iluminado por rebote y luces de techo de noche;
  - medido con rayos hacia el sol sobre la geometría 3D: a las 9:30 del 21 dic, el 18 % del suelo del estudio recibe sol directo (coincide con la nota "El estudio, con luz de mañana");
  - un fotograma completo con sombras tarda 10 ms de mediana y 12 ms en el peor caso en este equipo (727×564 px), con unas 1.000 llamadas de dibujo. ⏳ Sin medir en un móvil real ni en tu GTX 1660; los fps en la vista previa no son fiables cuando la ventana no está delante.
- ✅ Posprocesado dentro (D-030), comprobado el 2026-12-07: oclusión ambiental en rincones, encuentros de muro, techo y suelo y contacto de muebles; brillo solo en lo muy luminoso; entra en 0,6 s al llegar. Comparado con y sin (`?nopost`) en salón (día y noche) y dormitorio 2. Cadena completa: 6 ms de mediana y 9,4 ms en el peor caso a 765×551 px. No se activa en equipos modestos (móvil o ≤ 4 núcleos). ⏳ Sin medir los fps reales en pantalla, ni en tu GTX 1660 ni en móvil.
- ⚠️ Límites: los aleros no proyectan sombra en el suelo exterior, la mancha de sol interior no se proyecta con exactitud y no hay sombras entre volúmenes sobre los huecos.
- ⏳ Pendiente: NVDA, Lighthouse, Firefox y Safari, rendimiento en un móvil real y revisión PROOF.

### Cómo montar otra vivienda
1. Dibuja la planta en metros (x = este, y = sur, origen en la esquina noroeste).
2. En `house.js`, sustituye `location`, `rooms`, `walls` (con antepecho y dintel de cada hueco), `overhangs`, `site`, `notes` y `shadowCasters`. Las ventanas de cada estancia se deducen solas.
   Árboles: `[x, y, altura, "olive" | "cypress"]`; arbustos: `[x, y, radio]`; `plinth` = canto del zócalo en metros.
   `story`: momentos del recorrido con `at` ("sunrise" | "noon" | "sunset" o una hora), `offset`, `title`, `text`, `view`, `floor` y `rot`. El texto no debe afirmar qué estancias tienen sol: esa línea la añade el cálculo.
   Cada nota lleva `room`, `date` ("MM-DD"), `hour`, `view` y `expect: { sun: true | false }`. Si el cálculo contradice una nota, la página la marca con un aviso y lo registra en la consola: hay que corregir la nota o el proyecto antes de enseñarla.
   `furniture` (solo WebGL): `[planta, tipo, x, y, w, d, respaldo]` con tipos `sofa`, `coffee`, `rug`, `table` (con sillas), `counter`, `island`, `desk`, `bed`, `bath` y `vanity`; todo por debajo de 1,1 m.
3. En `index.html`, cambia los bloques `EDITAR` (nombre, precio, datos y ficha).

### Enlaces directos
`?view=maqueta|despiece|exterior|planta|dentro`, `&hour=13.25`, `&date=12-21`, `&rot=-38`, `&room=salon` (con `dentro`, entra en esa estancia), `&look=180,-10` (rumbo e inclinación de la mirada en grados; 0 = norte). Para capturas: `&shot` (sin animaciones), `&flyt=0.5` (congela la entrada en ese punto) y `&nopost` (dentro, sin posprocesado, para comparar). Con Edge headless, dejar `--virtual-time-budget` en 60000 para las estancias de arriba: si no, la captura sale antes de que carguen los módulos.

## Propuesta comercial (borrador)
- **Para quién:** promotoras de obra nueva (venden sobre plano), inmobiliarias de lujo y estudios de arquitectura.
- **Qué:** una ficha como esta por vivienda o promoción, enlazable desde el anuncio en el portal.
- **Argumento:** la orientación y la luz son de lo primero que pregunta un comprador, y un anuncio con fotos no lo responde.
- **Antes de contactar a nadie:** investigación de mercado (`09-market-research/`), dossier de una página y precios. Ningún envío sin aprobación del fundador.

### Material comercial (`comercial/`, 2026-12-06)
| Archivo | Qué es | ¿Se envía? |
|---|---|---|
| `dossier.html` + `captura-demo.jpg` | Dossier A4 para estudios, **sin precios**. Huecos `[ ]` para contacto y enlace (demo: https://daudad1999-art.github.io/gy/habitat/). PDF: Imprimir → Guardar como PDF, márgenes "Ninguno", gráficos de fondo. | Sí, **después** de la conversación |
| `MENSAJES.md` | Borradores: estudio en frío, estudio por un conocido, inmobiliaria, recordatorio y seguimiento. | Los envía el fundador |
| `PRECIOS.md` | Paquetes de partida 🔵 (Esencial 1.200 €, Proyecto 2.400 €, Villa 1.900 €) y de dónde salen. | **No**, interno |

Vista previa: configuración `habitat-comercial` (puerto 5502). La captura se regenera con la demo en modo `?shot` (sin transiciones ni brújula), por ejemplo `?shot&view=exterior&hour=18.4&date=06-21&rot=-38`.

## Recursos de terceros (origen y licencia)
| Recurso | Origen | Licencia | Comprobación |
|---|---|---|---|
| Three.js 0.187.0: `three.module.js`, `three.core.js`, `RoomEnvironment.js` | registry.npmjs.org/three (paquete oficial) | MIT (`vendor/three/LICENSE`) | sha1 `face29ee…2894` y sha512 iguales a los del registro (2026-12-06) |
| Three.js 0.187.0 · `examples/jsm` (14 archivos en `vendor/three/addons/`): `postprocessing/` EffectComposer, RenderPass, GTAOPass, UnrealBloomPass, OutputPass, ShaderPass, MaskPass, Pass; `shaders/` CopyShader, GTAOShader, PoissonDenoiseShader, LuminosityHighPassShader, OutputShader; `math/` SimplexNoise | el mismo paquete del registro, descargado de nuevo | MIT (`vendor/three/LICENSE`) | sha1 `face29ee…2894` y sha512 iguales a los del registro; revisados: sin llamadas de red ni código dinámico (2026-12-07) |
| Texturas 1K: `white_stucco_02`, `wood_floor`, `wood_floor_deck`, `rectangular_paving` (Dimitrios Savva) y `dry_ground_01` (Rob Tuytel) | polyhaven.com, api.polyhaven.com | CC0 (polyhaven.com/license: uso comercial, sin atribución obligatoria) | 2026-12-06 |
| Fraunces | Google Fonts / Undercase Type | SIL OFL 1.1 | ART SPACE |
