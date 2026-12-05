# Biblioteca tecnológica auditada

**Clasificación:** `CORE` (lo usamos) · `EXPERIMENTAL` (probar en `10-experiments/`) · `WATCHLIST` (vigilar) · `DISCARDED` (descartado, con motivo).
**Verificación:** ✅ comprobado en fuente oficial · 🟡 conocimiento previo, pendiente de comprobar versión/licencia actual · ❓ sin identificar.

> Ninguna librería está instalada todavía. Se instalan **por proyecto** (dependencias locales), nunca globalmente, y solo cuando una sesión las necesite.

## Equipo
Comprobado el 2026-12-04 con `Get-CimInstance` / `Get-PhysicalDisk`:

| Componente | Real | Nota |
|---|---|---|
| Modelo | HP OMEN 25L Desktop GT12 | Placa HP 87C3 |
| CPU | AMD Ryzen 7 3700X (8 núcleos / 16 hilos) | ✅ |
| GPU | NVIDIA GTX 1660 Super, driver 32.0.16.1088 | 6 GB VRAM (Windows informa 4 GB por un límite de la consulta) |
| RAM | 8 GB, 1 × Kingston DDR4-3200 | 2 ranuras, máx. 128 GB según firmware → mejora: 2 × 16 GB |
| SSD | WD PC SN530 256 GB NVMe | ⚠️ **Sin particionar / sin uso** |
| HDD | Seagate ST1000DM003 1 TB | ⚠️ **Contiene Windows (C:)** |

**Implicaciones:** escenas WebGL ligeras (pocos draw calls, texturas ≤ 2K, compresión Draco/Meshopt), Blender con Eevee, evitar varias apps pesadas a la vez. La GTX 1660 Super no tiene RT cores; el render con Cycles funciona por CUDA pero lento.

## Herramientas instaladas
| Herramienta | Versión | Estado |
|---|---|---|
| Git | 2.56.1 | ✅ instalada |
| GitHub CLI | 2.106.1 | ✅ instalada, sin sesión iniciada |
| winget | 1.6 | ✅ |
| Node.js | — | Pendiente (antes de Sesión 003) |
| VS Code | — | Pendiente |
| Blender | — | Pendiente (Fase 2) |

## Fundamentos
| Recurso | Enlace | Función | Licencia | Clase | Dificultad |
|---|---|---|---|---|---|
| HTML/CSS/JS | developer.mozilla.org | Base de todo | Docs CC-BY-SA | CORE | Baja |
| TypeScript | typescriptlang.org | Tipos sobre JS | Apache-2.0 🟡 | CORE (Fase 3) | Media |
| Git + GitHub | git-scm.com · github.com | Versiones y colaboración | GPL-2.0 (Git) | CORE | Baja |

## Creative development
| Recurso | Enlace | Función | Licencia | Clase | Utilidad comercial / nota |
|---|---|---|---|---|---|
| Vite | vitejs.dev | Servidor de desarrollo y build | MIT 🟡 | CORE | Base de todos los prototipos |
| React | react.dev | UI por componentes | MIT 🟡 | CORE (Fase 3) | Estándar del sector |
| Next.js | nextjs.org | React con SSR/SEO | MIT 🟡 | WATCHLIST | Solo si un proyecto necesita SEO/SSR |
| Three.js | threejs.org | Motor WebGL | MIT 🟡 | CORE | Base del 3D web |
| React Three Fiber | github.com/pmndrs/react-three-fiber | Three.js en React | MIT 🟡 | CORE (Fase 3) | |
| Drei | github.com/pmndrs/drei | Ayudantes para R3F | MIT 🟡 | CORE (Fase 3) | Importar solo lo usado |
| GSAP | gsap.com | Animación por línea de tiempo, ScrollTrigger | Licencia propia sin coste, incluido uso comercial desde 2025 🟡 | CORE | No es open source OSI: leer términos antes de un cliente |
| Motion | motion.dev | Animación declarativa para React | MIT 🟡 | EXPERIMENTAL | Elegir GSAP **o** Motion por proyecto, no ambos |
| Lenis | github.com/darkroomengineering/lenis | Scroll suave | MIT 🟡 | CORE | Respetar `prefers-reduced-motion` |
| React Bits | reactbits.dev | Componentes animados | 🟡 verificar (posible MIT + Commons Clause) | WATCHLIST | Estudiar técnicas, no copiar sin revisar licencia |
| GLSL | thebookofshaders.com | Shaders | Libro: uso educativo 🟡 | EXPERIMENTAL (Fase 3) | |

## Diseño y producción visual
| Recurso | Enlace | Función | Licencia | Clase |
|---|---|---|---|---|
| Blender | blender.org | Modelado, materiales, animación | GPL (tus archivos y renders son tuyos) | CORE (Fase 2) |
| Figma | figma.com | Diseño de interfaz | Freemium | CORE |
| glTF / GLB | khronos.org/gltf | Formato 3D para web | Estándar abierto | CORE |
| gltf-transform | gltf-transform.dev | Optimizar GLB (Draco, Meshopt, texturas) | MIT 🟡 | CORE (Fase 2) |
| Poly Haven | polyhaven.com | HDRI, texturas PBR, modelos | CC0 🟡 | CORE |

## IA
| Recurso | Función | Clase | Nota |
|---|---|---|---|
| Claude Code | Desarrollo asistido, agentes, skills, MCP | CORE | Este laboratorio |
| ChatGPT | Asistente alternativo | WATCHLIST | Evitar duplicar flujos |
| Runway | Vídeo generativo | EXPERIMENTAL | Revisar derechos de uso comercial del plan |
| Higgsfield | Plataforma multimodelo de imagen/vídeo (higgsfield.ai) | EXPERIMENTAL | Conector de solo lectura en Claude ✅. Tendencias útiles: referencias, keyframes, dirección cinematográfica, borradores → [análisis](../06-ai-workflows/higgsfield/TRENDS-2026-12.md). Derechos comerciales 🟡 |

## Investigación creativa
Awwwards (awwwards.com) · Codrops (tympanus.net/codrops) · Creative Applications Network (creativeapplications.net). Uso: **analizar técnicas** y registrarlas en `07-inspiration/`, nunca copiar diseños.

**Estudio de referencia:** dverso studio (dversostudio.io, Milán) → [análisis](../07-inspiration/studios/dverso/STUDIO-ANALYSIS.md) · [técnicas T-01…T-22](../07-inspiration/studios/dverso/TECHNIQUE-LIBRARY.md).

### Recursos añadidos por el benchmark
| Recurso | Enlace | Función | Licencia/precio | Clase |
|---|---|---|---|---|
| Nuxt (Vue) | nuxt.com | Framework que usa dverso en casi todos sus proyectos | MIT 🟡 | WATCHLIST (seguimos con React, D-007) |
| Draco / Meshopt | google.github.io/draco · meshoptimizer.org | Compresión de geometría GLB | Apache-2.0 / MIT 🟡 | CORE (Fase 2) |
| Web Audio API | developer.mozilla.org | Análisis de audio para visuales reactivas | Estándar web | EXPERIMENTAL (GASTRO) |
| View Transitions API | developer.mozilla.org | Transiciones entre páginas | Estándar web | EXPERIMENTAL |
| Shopify theme app extensions | shopify.dev | 3D dentro de una tienda Shopify | Plataforma de pago | WATCHLIST (Nivel 2) |
| Three.js Journey | threejs-journey.com | Curso completo de Three.js | 💶 🟡 | WATCHLIST (valorar en Fase 3) |
| The Book of Shaders | thebookofshaders.com | Introducción a GLSL | 🆓 | EXPERIMENTAL |
| Blender Guru (YouTube) | youtube.com/@blenderguru | Tutoriales de Blender | 🆓 | CORE (Fase 2) |

## Pendientes de identificar (❓ WATCHLIST)
Nombres facilitados por el fundador, posiblemente incompletos. **No se han verificado todavía**; ningún dato de esta tabla debe tomarse como cierto.

| Nombre dado | Hipótesis a comprobar | Estado |
|---|---|---|
| Image Blaster | ❓ | Pendiente SCOUT |
| Motion2Mix | ❓ | Pendiente SCOUT |
| Lyra 2.0 | ❓ ambiguo (varios proyectos con ese nombre) | Pendiente SCOUT |
| Oil Motion | ❓ | Pendiente SCOUT |
| Site Clone | ❓ herramienta de clonado de webs → riesgo legal/ético si copia diseños ajenos | Pendiente SCOUT |
| Awesome Design.md | ❓ posible lista "awesome" de sistemas de diseño en Markdown | Pendiente SCOUT |
| Impeccable | ❓ posible skill/guía de diseño para agentes | Pendiente SCOUT |
| Blueprint | ❓ ambiguo | Pendiente SCOUT |

Plantilla para cada recurso verificado: enlace oficial · función · licencia · mantenimiento (último commit) · compatibilidad · dificultad · utilidad comercial · ejemplo práctico · clase.
