# ART SPACE · Modo editorial — "Luz de tarde"

Primera versión funcional de PROJECT 001. Galería web **sin 3D y sin dependencias**: solo HTML, CSS y JavaScript.

## Cómo verla
Opción recomendada (funciona igual que en internet):
```powershell
powershell -ExecutionPolicy Bypass -File tools\serve.ps1 -Root 08-portfolio\001-art-space\editorial
```
y abre http://localhost:5500/. Abrir `index.html` con doble clic también debería funcionar, porque no usa módulos ni `fetch` (🟡 pendiente de comprobar en tu navegador).

## Cómo está hecha (para estudiarla)
| Archivo | Qué hace | Concepto que practicas |
|---|---|---|
| `index.html` | Estructura: cabecera, recorrido (`<ol>`), visor (`<dialog>`), pie | HTML semántico, encabezados, `<dialog>` |
| `styles.css` | Tokens de diseño, retícula de 12 columnas, sala oscura del visor | Variables CSS, `clamp()`, grid, media queries, `prefers-reduced-motion` |
| `artworks.js` | Datos de las 8 obras | Arrays y objetos de JavaScript |
| `app.js` | Genera las fichas, abre el visor, teclado y URL `#obra` | DOM, eventos, accesibilidad del foco |

Orden recomendado de lectura: `index.html` → `artworks.js` → `styles.css` → `app.js`.

## Decisiones de diseño (VISION)
- **Concepto:** "cubo blanco con luz de tarde". Pared cálida, una única luz suave desde arriba a la izquierda (el degradado del fondo y las sombras de los cuadros vienen de ella), y las obras como único color.
- **Tipografía:** fuentes del sistema (serif para títulos y textos de sala, sans para datos). Cero descargas y cero licencias; se revisará en la Fase 2.
- **Recorrido:** una obra por "pared", alternando izquierda y derecha, como al caminar por una sala. Las obras verticales ocupan menos ancho.
- **Portada:** a la izquierda el título; a la derecha un **detalle** de los *Almiares* de Monet, la obra que mejor resume el tema (luz baja de final de verano). Llena la mitad vacía con intención y enlaza a la obra completa.
- **Visor:** sala oscura para mirar una obra sola, con su cartela. La línea de crédito del museo se cita en inglés original, aparte ("Procedencia") y marcada con `lang="en"`.
- **Movimiento:** solo dos animaciones con función (la obra se acerca al pasar el ratón; el visor aparece con un fundido). Desactivadas con `prefers-reduced-motion`.

## Accesibilidad y calidad (comprobado el 2026-12-05)
- [x] Un `h1`, encabezados en orden, enlace "Saltar al recorrido".
- [x] Toda la ficha es clicable, pero el elemento accesible es un único `<button>` con el título.
- [x] Visor con teclado: Enter abre, ← → cambian de obra, Esc cierra y el foco vuelve a la obra vista.
- [x] Foco visible (contorno de color "luz").
- [x] Contrastes AA calculados en los tokens de `styles.css`.
- [x] Textos alternativos propios en español.
- [x] Sin desbordamiento horizontal a 375 px y a 1280 px; enlace directo `#slug` funciona.
- [x] Imágenes responsive (`srcset`) que nunca piden un tamaño mayor que el original; carga diferida.
- [ ] Pendiente: probar con un lector de pantalla real (NVDA, gratuito en Windows).
- [ ] Pendiente: medir LCP con Lighthouse (Chrome DevTools).
- [ ] Limitación conocida: sin JavaScript no se ven las obras (se muestra un aviso). Solución futura: generar el HTML de las fichas en lugar de crearlo en el navegador.

## Créditos y licencias
- Imágenes: Wikimedia Commons, dominio público (Hokusai: CC0). Enlace a cada archivo en el visor.
- Datos: API del Art Institute of Chicago, CC0. **No** se usa su campo `description` (CC-BY): las notas de sala son textos propios.
- Código y textos: Creative Engineering Lab.
