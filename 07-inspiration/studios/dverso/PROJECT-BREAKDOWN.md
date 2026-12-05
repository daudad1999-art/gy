# dverso studio — desglose de proyectos

Cada experiencia se descompone en **técnicas aprendibles por separado**. Los IDs (`T-xx`) remiten a [TECHNIQUE-LIBRARY.md](TECHNIQUE-LIBRARY.md).
Leyenda: ✅ declarado/comprobado · 🔎 deducido de lo visible · 🟡 por verificar navegando la web con calma.

---

## 1. Caffè Design (caffe.design · 2025)
**Idea central ✅:** el estudio físico del cliente modelado "rincón a rincón" en 3D; el visitante lo explora y una mascota (Tazzeena) lo guía por las secciones. La web es a la vez manifiesto de diseño y **archivo de contenidos** (YouTube, Instagram, newsletter, tienda).

| Capa | Técnica | ID |
|---|---|---|
| Espacio | Modelado arquitectónico de un interior real | T-11 |
| Espacio | Optimización de escena para web (compresión, texturas, baking de luz) | T-12, T-13 |
| Navegación | El espacio 3D **es** el menú: cada zona abre una sección | T-07 |
| Narrativa | Personaje guía / mascota que orienta al usuario | T-08 |
| Cámara | Transiciones de cámara entre puntos de interés | T-06 |
| Datos | Contenido externo (YouTube, Instagram, Shopify, Klaviyo) cargado dentro de la experiencia | T-17 |
| Stack | Nuxt ✅, Three.js ✅, Vercel ✅ | — |

**Para nosotros:** es exactamente el patrón de **ART SPACE** (espacio explorable como interfaz) y de HABITAT. Nuestro experimento original: una sala de galería propia, sin mascota, con la luz como guía.

---

## 2. BLDBLZ (bldblz.com · 2024 · e-commerce)
**Idea central ✅:** juguetes de bloques en 3D con los que el usuario puede **interactuar desde cualquier ángulo** dentro de una tienda Shopify real, mediante Shopify App Blocks.

| Capa | Técnica | ID |
|---|---|---|
| Producto | Visor 3D de producto con rotación orbital | T-09 |
| Producto | Interacción "de juguete": el producto responde al usuario | T-10 |
| Producción | Modelos y renders 3D de catálogo | T-11, T-14 |
| Comercio | Integrar un visor 3D en una tienda Shopify (App Blocks) | T-18 |
| Rendimiento | Carga diferida del 3D por producto | T-13 |
| Marketing | Klaviyo (email) ✅ | — |

**Para nosotros:** patrón de **OBJECT LAB** con KURA. Experimento original: visor de un objeto propio con vista despiezada (explosión de piezas), sin Shopify en V1.

---

## 3. Infracorp (infracorp.global · 2025)
**Idea central ✅:** web corporativa de una firma de inversión en infraestructuras (energía, transporte, IA descentralizada, espacio) con **diseño de experiencia 3D**. 🔎 Reto típico: hacer tangibles conceptos abstractos (sistemas, redes, escala global).

| Capa | Técnica | ID |
|---|---|---|
| Concepto | Visualizar ideas abstractas (redes, flujos, sistemas) con 3D generativo | T-15 |
| Visual | Shaders / partículas para representar datos o energía 🟡 | T-16 |
| Motion | Scroll que dirige la narrativa (storytelling por secciones) | T-04, T-05 |
| Stack | Nuxt ✅ | — |

**Para nosotros:** útil más adelante para clientes corporativos. Experimento original: red de puntos generativa que reacciona al scroll.

---

## 4. Indaco (indaco.com · 2025)
**Idea central ✅:** el diseño es del equipo de Indaco; dverso aporta **desarrollo + consultoría de interacción, motion y UX**. 🔎 Demuestra el segundo modelo de negocio: implementar con calidad el diseño de otro.

| Capa | Técnica | ID |
|---|---|---|
| Motion | Sistema de animación coherente (curvas, duraciones, coreografía) | T-03 |
| Interacción | Microinteracciones y estados de hover/foco cuidados | T-02 |
| Transiciones | Transiciones entre páginas sin recarga 🟡 | T-19 |
| Proceso | Traducir un diseño ajeno a código fiel ("pixel perfect") | T-01 |
| Stack | Nuxt ✅ | — |

**Para nosotros:** la base de todo. Es lo que se aprende en la Fase 1 y la Fase 3, y una vía realista de primeros ingresos (desarrollo para diseñadores).

---

## 5. Nameless Festival (namelessfestival.it · 2025)
**Idea central ✅:** una web que "no solo se navega, también se escucha": funciones **audio-reactivas** donde el sonido es parte central de la experiencia.

| Capa | Técnica | ID |
|---|---|---|
| Audio | Análisis de audio en tiempo real (frecuencias, volumen) | T-20 |
| Visual | Visuales que reaccionan al audio | T-21 |
| Scroll | Scroll suave (Lenis ✅) | T-04 |
| Accesibilidad | Audio opcional, nunca automático; control visible de sonido | T-22 |
| Stack | Nuxt ✅, Lenis ✅ | — |

**Para nosotros:** gran encaje con **GASTRO EXPERIENCE** (sonido de cocina: chisporroteo, cuchillo, hervor). Experimento original: un ingrediente que "late" con el sonido de una sartén grabada por ti.

---

## Patrón común
1. Un **concepto único** por proyecto, explicable en una frase.
2. El 3D o el sonido **son la interfaz**, no decoración.
3. La web está **conectada al negocio** del cliente (contenido, venta, comunidad).
4. Mismo stack en todos los proyectos → reutilización.
