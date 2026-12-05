# Biblioteca de técnicas (benchmark dverso)

Cada técnica se aprende **por separado** con un experimento original nuestro.
- **Dificultad:** 1 (principiante) → 5 (avanzado).
- **Utilidad comercial:** ★ baja · ★★ media · ★★★ alta (se vende sola o es imprescindible).
- **Fase:** fase de la academia en la que la trabajamos (ver `00-academy/README.md`).
- Recursos: 🆓 gratis · 💶 de pago · 🟡 precio/licencia por confirmar.

| ID | Técnica | Dif. | Requisitos | Comercial | Fase | Visto en | Recursos de aprendizaje | Experimento original nuestro |
|---|---|---|---|---|---|---|---|---|
| T-01 | Maquetar un diseño con fidelidad (HTML/CSS) | 1 | — | ★★★ | 1 | Indaco | MDN 🆓 | Modo editorial de ART SPACE |
| T-02 | Microinteracciones (hover, foco, estados) | 2 | T-01 | ★★★ | 1 | Indaco | MDN (transitions) 🆓 | Ficha de obra con estados accesibles |
| T-03 | Sistema de motion (curvas, duraciones, coreografía) | 2 | T-02 | ★★★ | 3 | Indaco | Docs GSAP 🆓 | Tokens de movimiento de ART SPACE |
| T-04 | Scroll suave | 2 | JS básico | ★★ | 3 | Nameless | Docs Lenis 🆓 | Galería con scroll suave + reduced motion |
| T-05 | Storytelling con scroll (ScrollTrigger) | 3 | T-03 | ★★★ | 3 | Infracorp | Docs GSAP ScrollTrigger 🆓, Codrops 🆓 | EXP-001 plato revelado con scroll |
| T-06 | Cámara 3D con transiciones entre puntos | 3 | T-09 | ★★★ | 3 | Caffè | Docs three.js 🆓, Three.js Journey 💶🟡 | Recorrido entre obras en ART SPACE |
| T-07 | Espacio 3D como menú de navegación | 4 | T-06 | ★★★ | 3 | Caffè | Ejemplos three.js (raycaster) 🆓 | Cada pared de la sala abre una sección |
| T-08 | Personaje guía / narrativa | 4 | T-07, Blender | ★★ | 4+ | Caffè | — | (Fuera de alcance V1) |
| T-09 | Visor 3D de producto (orbit, zoom) | 2 | JS, GLB | ★★★ | 3 | BLDBLZ | Docs three.js / R3F + Drei 🆓 | Visor de KURA (OBJECT LAB) |
| T-10 | Interacción física / "jugable" con producto | 4 | T-09 | ★★ | 4+ | BLDBLZ | Docs de motores de física (Rapier) 🟡 | Despiece de KURA al hacer clic |
| T-11 | Modelado 3D de interiores y objetos | 3 | Blender | ★★★ | 2 | Caffè, BLDBLZ | Docs Blender 🆓, Blender Guru (YouTube) 🆓 | Sala de galería simple |
| T-12 | Baking de iluminación | 3 | T-11 | ★★★ | 2 | 🔎 Caffè | Docs Blender (Cycles bake) 🆓 | Sala con luz horneada |
| T-13 | Optimización 3D (Draco/Meshopt, texturas, LOD, carga diferida) | 3 | T-11 | ★★★ | 2–3 | dverso (Draco ✅) | gltf-transform 🆓 | Sala < 2 MB |
| T-14 | Renders de producto para catálogo | 2 | T-11 | ★★★ | 2 | BLDBLZ | Docs Blender 🆓 | 3 renders de KURA |
| T-15 | 3D generativo (redes, partículas por código) | 4 | T-09 | ★★ | 4+ | Infracorp | The Nature of Code 🆓🟡 | Red de puntos reactiva al scroll |
| T-16 | Shaders GLSL | 5 | T-15, matemáticas | ★★ | 4+ | 🟡 Infracorp | The Book of Shaders 🆓 | Material "lienzo" para las obras |
| T-17 | Integrar contenido externo (APIs, CMS) | 3 | JS (fetch) | ★★★ | 3 | Caffè | MDN Fetch 🆓 | Obras cargadas desde una API de museo de dominio público |
| T-18 | 3D dentro de e-commerce (Shopify) | 4 | T-09, Shopify | ★★★ | Nivel 2 | BLDBLZ | Docs Shopify (theme app extensions) 🆓 | (Cuando haya cliente) |
| T-19 | Transiciones entre páginas sin recarga | 3 | Framework | ★★ | 3 | 🟡 Indaco | View Transitions API (MDN) 🆓 | Cambio de sala en ART SPACE |
| T-20 | Análisis de audio en tiempo real (Web Audio API) | 3 | JS | ★★ | 3–4 | Nameless | MDN Web Audio API 🆓 | Medir la sartén grabada |
| T-21 | Visuales audio-reactivas | 4 | T-20, canvas o 3D | ★★ | 4 | Nameless | MDN + Codrops 🆓 | Ingrediente que "late" con el sonido (GASTRO) |
| T-22 | Accesibilidad en experiencias inmersivas (audio opcional, reduced motion, alternativa sin 3D) | 2 | T-01 | ★★★ | 1–3 | Nameless 🔎 | WCAG / MDN 🆓 | Toggle "modo espacio / modo editorial" |

## Prioridad para el laboratorio
1. **Ahora (Fase 1):** T-01, T-02, T-22 → se practican construyendo el **modo editorial de ART SPACE**.
2. **Fase 2:** T-11, T-12, T-13, T-14.
3. **Fase 3:** T-03, T-04, T-05, T-06, T-07, T-09, T-17, T-19.
4. **Después de los 90 días:** T-08, T-10, T-15, T-16, T-18, T-20, T-21.
