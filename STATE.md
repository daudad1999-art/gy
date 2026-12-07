# STATE.md

**Última actualización:** 2026-12-07 · **Fase:** 1 (fundamentos) · **Proyecto activo:** PROJECT 003 — HABITAT (ART SPACE en pausa, D-018) · **Rama:** `bootstrap/v1`

## Siguiente acción
➡️ **HABITAT:** posicionamiento decidido (D-020): **estudios de arquitectura** como prioridad (variante "proyecto") e **inmobiliarias de lujo con villa singular** como segunda línea (variante "venta"). Siguiente: el fundador hace **3 conversaciones** (2 estudios y 1 inmobiliaria) con `09-market-research/habitat/GUION-ESTUDIOS.md`. **Cálculo solar real hecho** (`demo/sun.js`, 31/31 frente a timeanddate, D-021). **Aleros y huecos reales hechos** (D-022). **Notas "Por qué así" hechas** (D-023, 5/5 confirmadas por el cálculo). **Aspecto de maqueta de estudio hecho** (D-024). **Hacia nivel Awwwards, salto 1 hecho** (D-025): recorrido "Un día en la casa" (el scroll mueve el sol), intro en la que la maqueta se construye y dirección editorial. **Salto 2 hecho** (D-026): capa WebGL con texturas reales (Three.js r187 y Poly Haven CC0), con la maqueta CSS de respaldo. **Material comercial hecho** (`08-portfolio/003-habitat/comercial/`): dossier A4 sin precios, precios internos 🔵 y borradores de mensaje. **Demo publicada:** https://daudad1999-art.github.io/gy/habitat/ (rama `gh-pages`, D-028). **Vista "Dentro" hecha** (D-029): entrar en la casa a 1,6 m, andar, mirar, luz interior y mobiliario; **Posprocesado dentro hecho** (D-030): oclusión ambiental y brillo, 14 módulos de Three.js (MIT) cargados solo al entrar. D-029 y D-030 **publicados** en la demo (2026-12-07, con permiso del fundador; `gh-pages` 0fd0f4b). Siguiente: **el fundador** rellena sus datos y el enlace en el dossier y envía los mensajes. Medir la demo en un móvil real. Siguiente pieza técnica: comparar dos momentos y la variante "proyecto" frente a "venta". Diferenciar el aspecto de la demo antes de enseñarla fuera. Pendientes de calidad de HABITAT: revisión PROOF, NVDA, Lighthouse, Firefox/Safari y un móvil real.

**ART SPACE (en pausa):** activar GitHub Pages (el fundador, en Settings → Pages; v0.9 lista) y que el fundador **escuche los 8 ambientes** y diga si alguno sobra o suena fuerte. Después: estudio del código (orden en su README) y **Sesión 001 — Git y GitHub**. Pendientes de calidad: NVDA, Lighthouse, Firefox/Safari.

## Hecho (comprobado)
- Repositorio público `daudad1999-art/gy` clonado en `C:\Users\User\Projects\gy`; rama `bootstrap/v1` subida a GitHub.
- Git 2.56.1 y GitHub CLI 2.106.1 instalados.
- Auditoría del equipo (ver `knowledge/resources.md#equipo`).
- Sistema de memoria, estructura de carpetas, roadmap de 90 días, especificación de ART SPACE y Sesión 001.
- SCOUT: tendencias de Higgsfield → `06-ai-workflows/higgsfield/TRENDS-2026-12.md` (2026-12-04).
- SCOUT: benchmark del estudio de referencia dverso → `07-inspiration/studios/dverso/` (2026-12-05).
- ART SPACE · modo editorial → `08-portfolio/001-art-space/editorial/`: v0.1, v0.2 ("el día pasa"), v0.3 (sonido y aura por obra, mirar de cerca, plantilla `exhibition.js`), v0.4 (umbral, luz que responde, modo paseo), v0.5 (pasillo 3D, contemplación, pasos y eco, entrar paseando), v0.6 (ventana al atardecer, paredes teñidas, haz de luz y polvo, materiales), v0.7 (refinamiento visual), v0.8 (sonido 3D, mirar alrededor, atravesar el cuadro, cae la noche), v0.9 (sala en penumbra), v0.10 (materiales reales), v0.11 (pasillo compacto con marcos dorados y piedra pulida), v0.12 (llegada de cine, capítulos y sala final), v0.13 (entrada directa con un botón), v0.14 (catálogo online oscuro) y v0.15 (vaho en las cartelas) (2026-12-07).

- HABITAT · demo v0.1 "Casa Albar" → `08-portfolio/003-habitat/demo/`: maqueta CSS 3D, 3 vistas, sol por fecha y hora, sombras, horas de sol por estancia. Probada a 375/768/1280/1920 px, con teclado y formulario (2026-12-05).

## Pendiente
- [ ] HABITAT: revisión PROOF, NVDA, Lighthouse, Firefox/Safari, móvil real.
- [x] HABITAT: investigación de mercado de escritorio → `09-market-research/habitat/MARKET-2026-12.md` (2026-12-05).
- [ ] HABITAT: verificar si Fotocasa e Idealista aceptan un enlace de tour de un dominio propio (con una cuenta profesional real).
- [ ] HABITAT: 3 conversaciones (inmobiliaria de lujo, promotora pequeña, estudio de arquitectura). Las hace el fundador.
- [x] HABITAT: dossier de una página, precios internos y borradores de mensaje → `08-portfolio/003-habitat/comercial/` (2026-12-06). **Los envía el fundador.**
- [x] HABITAT: demo publicada en GitHub Pages → https://daudad1999-art.github.io/gy/habitat/ (2026-12-06, con permiso del fundador). Rama `gh-pages` solo de publicación (D-028): `bootstrap/v1` sigue sin subir para no publicar `comercial/PRECIOS.md` ni `MENSAJES.md`. Actualizada el 2026-12-07 con Dentro y posprocesado (`gh-pages` 0fd0f4b, copia de `bootstrap/v1` 9351fe5).
- [ ] HABITAT v0.2 (ideas): fecha libre, comparar dos horas, vistas guardadas por estancia, plano con cotas.
- [x] ART SPACE · modo editorial V0.1 construido y probado en el navegador (2026-12-05): 375 px y 1280 px, teclado, foco, enlace `#obra`.
- [x] ART SPACE v0.3: auditoría propia de accesibilidad (encabezados, nombres, alt, contraste, foco) y pruebas a 375/1440 px (2026-12-05).
- [ ] ART SPACE: escuchar y ajustar los 8 ambientes (el fundador); NVDA; Lighthouse; Firefox/Safari.
- [ ] ART SPACE v0.7: medir la fluidez real (60 fps) en el HP OMEN y en un móvil; comparar antes/después en la web publicada. Componente reutilizable en `02-ui-components/css-3d-corridor/`.
- [ ] ART SPACE v0.8: escuchar con auriculares el sonido en el espacio, los clics y el zumbido de la noche (el fundador).
- [ ] ART SPACE v0.10–v0.12: comprobar la fluidez (texturas, marcos, lámparas y travelling de llegada) en el HP OMEN y en un móvil; escuchar los clics de las lámparas.
- [ ] ART SPACE: imágenes locales en la plantilla (cuando haya un encargo real) y versión sin JavaScript (Fase 3, con build).
- Herramienta nueva: `tools/serve.ps1` (servidor local sin instalar nada) y `.claude/launch.json` para la vista previa.
- [ ] `origin/main` tiene un commit propio (`3f479d1 Initial commit`, solo `README.md`). Al fusionar `bootstrap/v1` en `main` habrá un **conflicto en README.md** → ejercicio de la Sesión 002.
- [ ] Identidad de Git configurada **solo en este repo** (email privado de GitHub). El fundador puede configurarla globalmente en la Sesión 001.
- [ ] `gh auth login` sin completar (no imprescindible: Git ya tiene credenciales).
- [ ] Decidir nombre definitivo del repositorio (`gy` vs `creative-engineering-lab`) — D-003.
- [ ] Instalar Node.js LTS y VS Code (antes de la Fase 3; el modo editorial no los necesita).
- [ ] EXP-001 "plato que se revela con scroll" (Higgsfield): pendiente de 2 fotos propias del fundador.
- [ ] Leer términos de uso comercial de Higgsfield antes de cualquier entrega a cliente.
- [ ] Benchmark dverso: navegar las 5 webs con calma para confirmar las técnicas marcadas 🟡 (GSAP, shaders, transiciones de página).
- [ ] SCOUT: verificar recursos ambiguos de la watchlist (Image Blaster, Motion2Mix, Lyra 2.0, Oil Motion, Site Clone, Awesome Design.md, Impeccable, Blueprint).

## Bloqueos y riesgos
- ⚠️ **Windows está instalado en el HDD**; el SSD NVMe de 256 GB está sin particionar. Decisión del fundador.
- ⚠️ 8 GB de RAM en un solo módulo. Mejora prevista: 2 × 16 GB.
- `gh`/`git` no se reconocen en terminales abiertas antes de la instalación → abrir una terminal nueva.
