# PROJECT 003 — HABITAT · Especificación V0.2

**Estado:** demo v0.1 hecha (`demo/`, 2026-12-05) · clientes: **estudios de arquitectura** (prioridad) e **inmobiliarias de lujo con villa singular** (D-020) · v0.2 por construir · modelo GLB y Three.js en la Fase 3

## 1. Brief creativo
Una **maqueta interactiva del proyecto** que el estudio de arquitectura comparte con su cliente: el cliente entiende la casa y la razón de cada decisión antes de construirla.

- **Concepto en una frase:** *"Que el cliente entienda por qué la casa es así: la luz, las vistas, cada estancia en su sitio."*
- **Idea firma:** una maqueta blanca con el **sol real** de la parcela (latitud, longitud y cualquier día del año). Muestra las sombras de los aleros y los vuelos, y frases que explican las decisiones del proyecto ("el alero de 1,2 m deja pasar el sol de diciembre y corta el de junio").
- **Tono:** el del estudio cliente (su tipografía, su color y su voz). HABITAT aporta el método, no la marca.
- **Lo que NO es:** un anuncio inmobiliario, una herramienta de cálculo normativo (CTE) ni un sustituto del software técnico del arquitecto.

## 2. Mercado (D-020; detalle en [`MARKET-2026-12.md`](../../09-market-research/habitat/MARKET-2026-12.md))
**Cliente:** estudios de arquitectura pequeños y medianos, con encargos de vivienda unifamiliar.
**Usuario final:** la persona que encarga la casa, que no lee planos.

| Problema del estudio (hipótesis 🔵) | Lo que ofrece HABITAT |
|---|---|
| El cliente no entiende plantas ni secciones y pide cambios tarde | Una maqueta que se gira en el móvil, con la planta cenital incluida |
| Defender una decisión (orientación, aleros, huecos) cuesta | Sol real por fecha y hora, con frases que explican cada decisión |
| Los renders son caros y se rehacen con cada cambio | La maqueta se genera desde datos: un cambio en el proyecto es un cambio en `house.js` |
| Su web muestra fotos de obras terminadas, no el proceso | Una pieza propia por proyecto para su web o redes, con su marca |

**Segunda línea (A): villa singular a la venta.** Inmobiliarias de lujo y promotoras de 1 a 4 casas, a precio cerrado (precio orientativo 🔵: 1.500–3.000 €). Usa el mismo motor y `house.js` con la variante de página **"venta"** (precio, ficha técnica y contacto). La demo v0.1 "Casa Albar" ya es esa variante.

| Variante | Para quién | Bloques |
|---|---|---|
| **proyecto** (B, prioridad) | Estudio → su cliente | Notas del arquitecto, comparar fechas, planta con cotas y marca del estudio |
| **venta** (A) | Inmobiliaria → comprador | Precio, ficha técnica, horas de sol por estancia y contacto |

**Por qué no promociones:** Mediafels y Urbania 3D ya las atienden con más producto (ver investigación).
**Pendiente:** validar todo lo marcado con 🔵 en 3 conversaciones con estudios. El guion está en [`09-market-research/habitat/GUION-ESTUDIOS.md`](../../09-market-research/habitat/GUION-ESTUDIOS.md).

## 3. Dirección artística
- **Sistema con tema:** paleta y tipografía en variables CSS, para vestir la maqueta con la identidad de cada estudio. La demo conserva papel, tinta y terracota con Fraunces como tema por defecto.
- **La maqueta** sigue siendo blanca y "de cartón pluma": es el lenguaje que los arquitectos ya usan.
- **Movimiento:** solo con función (girar, pasar el día, levantar la planta).
- **Diferenciarse de Mediafels:** sin estética de anuncio inmobiliario (sin precios, cuotas ni CTA de venta). Más editorial: textos que acompañan al sol.

## 4. Arquitectura técnica
| Fase | Elección | Motivo |
|---|---|---|
| v0.1 ✅ | HTML/CSS/JS sin dependencias; maqueta en **CSS 3D** desde `house.js`; sol aproximado | Fase 1; 0 KB de librerías |
| v0.2 | Igual, con **cálculo solar astronómico** (algoritmo NOAA o equivalente, sin librerías), sombras de aleros y vuelos sobre fachadas y suelos, y temas por estudio | El arquitecto exige rigor en el sol |
| v1 (Fase 3) | Blender/IFC → GLB + Three.js/R3F con sombras reales | Volúmenes y materiales reales; `house.js` sigue siendo la fuente de datos |

## 5. Alcance v0.2 (para estudios)
1. **Sol real** ✅ (hecho el 2026-12-05, D-021; falta comparar dos momentos):
   - Latitud, longitud y zona horaria del proyecto en `house.js`.
   - Selector de fecha libre y hora.
   - Comparar dos momentos (21 dic frente a 21 jun).
   - Validar contra una fuente de referencia (NOAA o SunCalc) con un error < 1°.
2. **Aleros y vuelos** ✅ (2026-12-06, D-022): en `house.js` y en el cálculo de sol por hueco. Pendiente: su sombra dibujada sobre fachadas y suelos.
3. **"Por qué así"** ✅ (2026-12-06, D-023): notas del arquitecto ligadas a estancias, fechas y horas, definidas en `house.js`. Cada nota lleva a su momento en la maqueta, y el cálculo del sol comprueba lo que afirma.
4. **Tema y variante:** logo, colores y tipografía en un archivo, más `variant: "proyecto" | "venta"` en `house.js`. Con "proyecto" se ocultan precio y contacto de venta; con "venta" se ocultan las notas del arquitecto.
5. **Planta con cotas** en la vista cenital.
6. Mantener la accesibilidad, las pruebas responsive y la equivalencia en texto.

**Fuera de alcance:** cálculo normativo (CTE HE, HS3), importar DWG o IFC automáticamente (de momento los datos se pasan a mano), CMS y multidioma.

## 6. Criterios de aceptación v0.2
- [ ] Posición del sol con error < 1° frente a la referencia en 5 fechas y horas de prueba (documentadas).
- [ ] Cumple `.claude/rules/quality.md`.
- [ ] Sin dependencias (o justificadas en `knowledge/decisions.md`).
- [ ] Rótulo visible: proyecto ficticio.

## 7. Entregables
Brief ✅ · Demo v0.1 ✅ · Investigación de mercado ✅ · Guion de conversaciones ✅ · 3 conversaciones · Demo v0.2 · Dossier de una página para estudios · Modelo Blender (Fase 2) · Versión 3D (Fase 3) · Caso de estudio.

---
### Historial
- **v0.1 (2026-12-05):** ficha inmobiliaria con maqueta CSS 3D, 3 vistas, sol aproximado (40° N, 3 fechas), sombras en la parcela y horas de sol por estancia. Pensada para promotoras e inmobiliarias; reorientada a estudios en D-020.
