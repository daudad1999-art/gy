# ART SPACE · Modo editorial — "Luz de tarde" (v0.2)

Exposición online de PROJECT 001. Galería web **sin 3D y sin dependencias**: solo HTML, CSS, JavaScript y una tipografía libre alojada en el propio repositorio.

**Idea firma: el día pasa mientras recorres la exposición.** Al hacer scroll, la hora avanza de 16:00 a 20:30: la luz de la sala se desplaza y se vuelve más cálida, la pared cambia de tono, las sombras de los cuadros se alargan hacia el otro lado y un pequeño reloj marca la hora. El recorrido termina con la sala a oscuras a las 20:30.

## Cómo verla
```powershell
powershell -ExecutionPolicy Bypass -File tools\serve.ps1 -Root 08-portfolio\001-art-space\editorial
```
y abre http://localhost:5500/. Abrir `index.html` con doble clic también debería funcionar (🟡 sin comprobar; la fuente podría no cargar desde `file://`).

## Cómo está hecha (para estudiarla)
| Archivo | Qué hace | Concepto que practicas |
|---|---|---|
| `index.html` | Portada, recorrido (`<ol>`), epílogo, visor (`<dialog>`), reloj, pie | HTML semántico, `<dialog>`, precarga de fuentes |
| `styles.css` | Tokens, `@font-face`, retícula de 12 columnas, sistema de luz con variables, animaciones | Variables CSS, `clamp()`, grid, `@keyframes`, `prefers-reduced-motion`, View Transitions |
| `artworks.js` | Datos de las 8 obras | Arrays y objetos |
| `app.js` | Fichas, **el día pasa** (scroll → variables CSS), obras que se iluminan, visor con transición | DOM, eventos, `requestAnimationFrame`, interpolación, `IntersectionObserver`, View Transitions API |
| `fonts/` | Fraunces (subconjunto latino, WOFF2) + licencia OFL | Tipografía web autoalojada |

Orden recomendado de lectura: `index.html` → `artworks.js` → `styles.css` (secciones 0–4) → `app.js` (secciones 1–2) → el resto.

### Cómo funciona "el día pasa" (app.js, sección 2)
1. Se calcula cuánto has avanzado: `p = scroll actual / scroll máximo` (0 a 1).
2. Hay tres "fotografías" de la luz (16:00, ~18:30, 20:30). Se mezclan los valores de las dos más cercanas con una interpolación lineal: `a + (b − a) · t`.
3. El resultado se escribe en variables CSS (`--wall-rgb`, `--light-rgb`, `--sun-x`, `--shadow-x`…). El CSS solo usa esas variables: no sabe nada del scroll.
4. `requestAnimationFrame` limita el cálculo a una vez por fotograma.

## Decisiones de diseño (VISION)
- **Concepto:** "cubo blanco con luz de tarde", ahora con tiempo: la luz es el hilo narrativo de la exposición y del recorrido.
- **Tipografía:** Fraunces (serif de "estilo antiguo suave", licencia OFL) en ligera y cursiva para títulos y textos de sala; sans del sistema para datos. Alojada en el repo: sin peticiones a Google.
- **Portada:** título enorme en dos líneas ("Luz de / *tarde*") y un detalle de los *Almiares* de Monet que **se enciende** al cargar.
- **Recorrido:** una obra por pared, alternando lados. Cada obra está en penumbra hasta que llegas a ella y entonces **se ilumina**.
- **Visor:** la miniatura se expande hasta la sala oscura (View Transitions API); al cerrar, vuelve a su sitio.
- **Epílogo:** "20:30 — La luz se ha ido". Cierra la historia y ofrece volver a las 16:00.
- **Textura:** ruido muy suave sobre la pared (yeso), por debajo del contenido; nunca sobre las obras.
- **Qué NO hicimos a propósito:** cursor personalizado, scroll suavizado artificial ni loader; perjudican la accesibilidad o no aportan al concepto.

## Accesibilidad y calidad (comprobado el 2026-12-05 en el navegador)
- [x] Un `h1`, encabezados en orden, enlace "Saltar al recorrido".
- [x] Toda la ficha es clicable; el elemento accesible es un único `<button>`.
- [x] Teclado: Enter abre, ← → cambian de obra, Esc cierra (con transición) y el foco vuelve a la obra vista.
- [x] Foco visible.
- [x] Contrastes AA a las 16:00 y a las 20:30 (calculados en los tokens).
- [x] El reloj es decorativo (`aria-hidden`); la hora no transmite información necesaria.
- [x] `prefers-reduced-motion`: sin entrada animada, sin penumbra ni transiciones; la luz sigue cambiando (es color, no movimiento).
- [x] Sin desbordamiento horizontal a 375 px y 1440 px.
- [x] Fuentes cargadas (Fraunces normal y cursiva) y sin errores de JavaScript.
- [ ] Pendiente: lector de pantalla real (NVDA).
- [ ] Pendiente: Lighthouse (LCP) y rendimiento del fondo `fixed` repintado al hacer scroll en móviles modestos.
- [ ] Pendiente: probar la transición del visor en Firefox y Safari (si no la soportan, el visor se abre sin ella).
- [ ] Limitación conocida: sin JavaScript no se ven las obras.

## Créditos y licencias
- Imágenes: Wikimedia Commons, dominio público (Hokusai: CC0).
- Datos: API del Art Institute of Chicago, CC0. Sin su campo `description` (CC-BY): las notas son propias.
- Tipografía: Fraunces © The Fraunces Project Authors, SIL Open Font License 1.1 (`fonts/OFL.txt`).
- Código y textos: Creative Engineering Lab.
