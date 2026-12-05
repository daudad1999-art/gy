# dverso studio — análisis del estudio

**Rol:** SCOUT · **Fecha:** 2026-12-05 · **Fuente principal:** https://dversostudio.io/ y sus fichas de proyecto públicas.
**Regla:** estudiamos principios. No copiamos código, identidad visual, modelos 3D, textos ni recursos de dverso ni de sus clientes.

## Leyenda de verificación
✅ dicho por el estudio en su web o comprobado en el HTML público · 🔎 deducción nuestra a partir de lo visible · 🟡 pendiente de verificar

## Quiénes son
| Dato | Valor | Verificación |
|---|---|---|
| Ubicación | Milán, Italia | ✅ web |
| Fundación | 2022 | ✅ web ("EST. 2022") |
| Posicionamiento | "Creative studio specialized in immersive web design & development" | ✅ web |
| Origen | Proyecto propio "dverso" (2023), un metaverso/mapa web, antes que los encargos de clientes | ✅ portfolio · 🔎 que fue su laboratorio inicial |
| Tamaño del equipo | No publicado | 🟡 |

## Servicios (tal como los listan)
| Desarrollo | Diseño |
|---|---|
| Creative Coding | Creative Direction |
| Web development | Brand Identity Design |
| "THREEjs lovers" | Art Direction |
| E-commerce integrations | UI/UX Design |
| SEO optimizations | 3D Asset Creation |
| 3D Asset Optimization | |

🔎 **Lectura:** venden **diseño + 3D + desarrollo en la misma casa**. Esa es la diferencia frente a una agencia web convencional: el modelo 3D, la dirección de arte y el código los hace el mismo equipo.

## Portfolio público
| Proyecto | Tipo | Año | Servicios declarados |
|---|---|---|---|
| Nameless Festival | Web | 2025 | Web design, audio reactive, front-end |
| Indaco | Web | 2025 | Front-end, back-end; consultoría de interacción, motion y UX (diseño de Indaco) |
| Infracorp | Web | 2025 | UI/UX, 3D experience design, front-end |
| Caffè Design | Web | 2025 | UI/UX, 3D experience, front-end, integración de contenidos (Instagram, YouTube, Shopify, Klaviyo) |
| Background Remover | Herramienta web propia | 2025 | Producto propio (tools.dverso.io) |
| JORD Golf | E-commerce | 2025 | — (no analizado) |
| BLDBLZ | E-commerce | 2024 | UI/UX, 3D interactivo, renders 3D, front/back, integraciones Shopify |
| dverso | Metaverso / mapa | 2023 | Proyecto propio |

## Tecnología observable
| Tecnología | Dónde | Verificación |
|---|---|---|
| **Nuxt (Vue)** | Su web, Caffè Design, Infracorp, Indaco, Nameless | ✅ paquetes `/_nuxt/` en el HTML; caffe.design responde `x-powered-by: Nuxt` |
| **Three.js** | Su web, BLDBLZ, Caffè Design | ✅ declarado en su web y en la ficha de BLDBLZ |
| **Draco** (compresión de modelos 3D) | Su web | ✅ referencias en el HTML |
| **Lenis** (scroll suave) | Nameless Festival | ✅ referencias en el HTML |
| **Shopify App Blocks** | BLDBLZ | ✅ declarado + script de app block en el HTML |
| Klaviyo (email marketing) | BLDBLZ, Caffè Design | ✅ |
| Vercel (alojamiento) | Caffè Design | ✅ cabecera `server` |
| GSAP, shaders propios, Web Audio API | — | 🟡 probable, no comprobado |

## Metodología visible (deducida)
1. 🔎 **Laboratorio propio antes que clientes:** primero un proyecto propio (dverso, 2023), luego encargos. Herramientas propias (Background Remover) como producto y escaparate técnico.
2. 🔎 **Una idea fuerte por proyecto:** el estudio explorable con mascota (Caffè), el producto que se toca (BLDBLZ), la web que se escucha (Nameless).
3. ✅ **La web como "hub" de negocio**, no solo escaparate: contenidos, newsletter y tienda dentro de la experiencia (Caffè, BLDBLZ).
4. ✅ **Colaboración en dos modos:** diseño + desarrollo completos (Caffè, BLDBLZ) o solo desarrollo y motion sobre el diseño del cliente (Indaco). Dos líneas de ingresos.
5. ✅ **Stack consistente:** un mismo framework (Nuxt) en casi todo → reutilizan componentes y aceleran entregas.

## Qué adoptamos y qué no
| Adoptamos (principio) | No adoptamos |
|---|---|
| Diseño + 3D + código bajo el mismo techo | Su identidad, estética o assets |
| Laboratorio y herramientas propias como escaparate | Su stack por imitación: seguimos con **React** (decisión D-004) porque tiene más recursos de aprendizaje y React Three Fiber; Nuxt/Vue entra en WATCHLIST |
| Una idea fuerte por proyecto | Proyectos de e-commerce complejos antes de dominar los fundamentos |
| Webs que integran el negocio (contenido, venta) | |
| Optimización 3D como servicio vendible | |

## Posicionamiento propio (borrador)
Estudio independiente de **creative coding, experiencias inmersivas y diseño 3D** con dos ventajas que dverso no tiene: **conocimiento gastronómico real** (GASTRO EXPERIENCE) y productos propios (KURA para OBJECT LAB). No competimos como agencia web generalista.
