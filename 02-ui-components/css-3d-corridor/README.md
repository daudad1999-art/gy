# Pasillo 3D en CSS con luz natural

**Qué es:** un pasillo de galería en primera persona que se recorre haciendo scroll, hecho con CSS 3D y unas 150 líneas de JavaScript. No necesita librerías, imágenes de textura ni WebGL.
**Extraído de:** ART SPACE · "Luz de tarde" v0.7 (`08-portfolio/001-art-space/editorial/`). El código vivo y completo está allí. Aquí queda la receta para reutilizarlo.
**Dependencias:** ninguna. **Licencia:** código propio del laboratorio.

## Cuándo usarlo
- Para recorrer una colección (obras, productos, proyectos) como un espacio, sin el coste de cargar Three.js.
- No lo uses si necesitas modelos 3D, luz real con sombras proyectadas o girar la cámara. Para eso, Three.js (Fase 3).

## Piezas

| Pieza | Técnica | Dónde está en el original |
|---|---|---|
| Pista + vista fija | `.stage` alta y `.stage__view` con `position: sticky` y `perspective` | styles.css 7d |
| Suelo, techo y paredes | Planos de `--len` px girados 90° que empiezan delante de la cámara (`translateZ(700px)`) y se desvanecen con `mask-image` | styles.css 7d |
| Avanzar | Los planos no se mueven: se desplazan sus fondos con `background-position: … calc(var(--cam) * -1px)` | styles.css 7d |
| Fondo, ventana, haz | **Fuera** del contexto `preserve-3d`: dentro, el plano z = 0 los taparía (ver E-010) | index.html |
| Cámara con inercia | Destino = scroll; cámara += (destino − cámara) · (1 − e^(−dt/τ)), τ = 170 ms | app.js 2b, `placeWorks` |
| Obras | Cada una en `z = cam − (i+1)·SPACING`; se separan de la pared y te miran al llegar (`smoothstep`) | app.js 2b |
| Escala real | `--scale = clamp(√(ancho en m), 0.62, 1.75)`: respeta el orden de tamaños sin que lo pequeño desaparezca | app.js 1 |

## Materiales sin imágenes (copiar y ajustar colores)

**Parquet con juntas desfasadas.** Usa una baldosa SVG de 7 tablas (336 × 720 px) con tonos distintos y el extremo de cada tabla a otra altura. Encima va un ruido `feTurbulence` estirado para las vetas (`baseFrequency='0.09 0.004'`). Ver `.corridor__floor`.

**Yeso.** Usa ruido `feTurbulence` con `baseFrequency='0.65'` y alfa muy bajo (0,22) sobre el color de la pared.

**Bañado de pared.** Es el abanico de luz de un foco cenital: un `radial-gradient` anclado arriba en una baldosa de 2000 px, repetida en horizontal y desplazada con la cámara.
```css
--wash: radial-gradient(ellipse 34% 78% at 50% 0, rgb(var(--light-rgb) / .42), rgb(var(--light-rgb) / .12) 55%, transparent 80%);
background-size: 2000px 100%;
background-repeat: repeat-x;
background-position: calc(var(--wash-x) - var(--cam) * 1px) 0;
```

**Oclusión ambiental.** Son degradados oscuros de 70–90 px en las uniones suelo-pared y techo-pared. Es el detalle que más "arquitectura" aporta por su coste.

**Sombra de contacto de un cuadro colgado.** La luz viene de arriba.
```css
box-shadow:
  0 0 0 1px rgb(45 30 18 / .32),        /* canto del bastidor */
  0 3px 4px -1px rgb(35 22 12 / .3),    /* contacto: corta y nítida */
  0 28px 42px -24px rgb(35 22 12 / .5); /* penumbra larga y difusa */
```

**Reflejo en suelo encerado.** `-webkit-box-reflect: below calc(2 · ojos→suelo − alto)` es la distancia geométrica correcta de un espejo horizontal. Usa alfa ≤ 0,15 porque la madera es mate. No funciona en Firefox, pero tampoco rompe nada allí.

## Contemplación (foco de teatro)
Oscurece la sala con **una sola capa** (`.corridor__veil`) colocada por debajo de las obras. Tiene un óvalo de luz en la obra y un charco tenue en el suelo, y se anima solo su `opacity`. No apliques `filter: brightness()` a los planos: cada plano de 5200 px se volvería a pintar.

## Accesibilidad y rendimiento
- Las obras siguen siendo botones del HTML. El teclado camina hasta la obra enfocada (`focusin`).
- Con `prefers-reduced-motion` no hay pasillo: una obra por pantalla, sin 3D.
- El bucle de animación corre solo mientras la cámara se mueve. El polvo va a 30 fps y se pausa con la pestaña oculta.
- Las cartelas llevan fondo propio para mantener el contraste AA sobre cualquier suelo.

## Ampliaciones de la v0.8
- **Mirar alrededor:** el contenedor 3D usa `transform: translateZ(900px) rotateX(var(--pitch)) rotateY(var(--yaw)) translateZ(-900px)` con `transform-origin` en el punto de fuga. Las capas 2D lejanas llevan `translate: var(--vx) var(--vy)`, con `vx = −tan(yaw)·P` y `vy = tan(pitch)·P`. El fondo va escalado ×1,5 para que no se le vean los bordes.
- **Entrar en la obra:** para que un plano se vea s veces mayor, ponlo en `z = P − P/s`, con `s = max(ancho de pantalla / w, 1,12 · alto de pantalla / h)`. Mientras está dentro, ignora el desvanecido por cercanía.
- **Noche:** un velo con opacidad gradual (`--dusk`) y, a la hora, un cambio de clase que añade a los planos una capa oscura (`--shade`) con un foco cálido sobre cada obra (`--wash`). Se repinta una sola vez.
- **Sonido 3D:** ver `ambience.js` (`field`, `listen`). Un `PannerNode` HRTF por obra cercana, con posiciones en metros (280 px = 1 m).

## Ampliaciones de la v0.11 (pasillo compacto)
- **Ritmo:** la separación entre obras vive en dos sitios que deben coincidir: `--sp` en CSS (paneles, vigas, bañados) y `SPACING` en JS (posición de las obras). 750 px da tres o cuatro obras a la vista.
- **Marco dorado sin imágenes:** `padding` del grosor del marco + `linear-gradient(145deg, …)` con 5–6 paradas de oro + `box-shadow inset` claro arriba y oscuro abajo para el bisel.
- **Lámpara de cuadro:** `::before` es la barra de latón (degradado + vástago de 3 px); `::after` es el cono, un `radial-gradient` con `mix-blend-mode: screen`. Ocúltalos al atravesar el cuadro.
- **Franja de piedra:** una capa más del fondo del suelo, de borde a borde entre el 22 % y el 78 %, con cantos de latón; el reflejo de `box-reflect` la hace parecer pulida.
- **Obras al pasar:** en un pasillo estrecho, devuélvelas a la pared pronto (`smoothstep(|u|·2)`) y desvanécelas antes de que lleguen a tu lado; si no, cruzan la vista grandes y medio giradas.

## Ampliaciones de la v0.12 (llegada, capítulos y sala final)
- **Segundo espacio 3D para lo fijo:** `.room` (hermano de `.gallery`, antes en el HTML) lleva la misma transformación de mirada. Lo que va antes en el HTML se pinta detrás: los textos de pared nunca tapan una obra.
- **Texto en la pared:** `translate3d(lado · (media anchura − 3px), y, z) rotateY(−lado · 90deg)`.
- **Pared del fondo que encaja:** un plano con el mismo ancho, alto y `top` que la sección del pasillo, movido solo con `translateZ`. Como las paredes, el suelo y el techo son planos de la misma sección, encaja a cualquier distancia. Aparece desde la niebla: opacidad de 0 a 1 entre 4600 y 3600 px.
- **Cámara que se detiene:** `camTarget = progreso · (n · SPACING − VIEW)`. Así el final del scroll es el punto de mirar la última obra.
- **Encendido en cadena:** `--i` en cada obra y `transition-delay: calc(var(--i) * 260ms)` activos solo durante la clase `.is-lighting`. Si no, el retraso afectaría también a la contemplación.
- **Travelling:** anima `scrollY` (no la cámara) con un easing cúbico; la cámara con inercia hace el resto. Cancélalo con `wheel`, `touchstart`, `keydown` y `pointerdown`.
