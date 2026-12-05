# PROJECT 003 — HABITAT · Especificación V0.1

**Estado:** demo v0.1 en construcción (`demo/`, 2026-12-05) · modelo GLB y Three.js en la Fase 3

## 1. Brief creativo
Una **ficha de vivienda inmersiva**: la casa se entiende antes de visitarla, desde una maqueta interactiva y no desde 30 fotos sueltas.

- **Concepto en una frase:** *"Saber cómo entra la luz en cada estancia antes de pisarla."*
- **Idea firma:** una maqueta blanca, como las de los estudios de arquitectura, con un sol que puedes mover. Eliges estación y hora, la maqueta proyecta sus sombras y cada estancia dice cuántas horas de sol directo recibe.
- **Tono:** arquitectura, papel y luz. Calma y datos claros. No es un videojuego ni un tour de fotos 360°.
- **Lo que NO es:** un portal inmobiliario ni una copia de ninguno. No imitamos marcas, maquetación ni colores de Fotocasa, Idealista u otros.

## 2. Mercado (hipótesis, pendiente de validar en `09-market-research/`)
Los portales (Fotocasa, Idealista, habitaclia) son **el canal**, no el cliente: tienen equipo propio. El cliente es quien **publica** en ellos y necesita destacar.

| Segmento | Problema | Qué les ofrecemos |
|---|---|---|
| Promotoras de obra nueva | Venden sobre plano: no hay fotos reales | Ficha inmersiva desde sus planos, enlazable desde el anuncio |
| Inmobiliarias de lujo / *boutique* | Anuncios que se parecen todos | Una pieza propia por vivienda singular |
| Estudios de arquitectura | Explicar el proyecto al cliente final | Maqueta interactiva con soleamiento |

**Investigación hecha (2026-12-05):** [`09-market-research/habitat/MARKET-2026-12.md`](../../09-market-research/habitat/MARKET-2026-12.md). Hallazgo clave: Mediafels ya vende una maqueta 3D con sol por hora para obra nueva. Hay que elegir posicionamiento (villa singular, estudios de arquitectura…). Pendiente: 3 conversaciones con clientes reales.

## 3. Dirección artística (borrador)
- **Paleta:** papel `#f3efe7`, tinta `#1f1d1a`, terracota `#a4471f` como acento (contraste ≥ 4.5:1). La maqueta usa blancos cálidos; el color lo pone la luz.
- **Tipografía (2 familias):** Fraunces (ya autoalojada, OFL) para títulos y precio; fuente del sistema para datos.
- **Movimiento:** solo con función. La cámara gira al arrastrar, el sol avanza al mover la hora y la planta alta se levanta para ver la baja.

## 4. Arquitectura técnica
| Fase | Elección | Motivo |
|---|---|---|
| v0.1 (ahora) | HTML/CSS/JS sin dependencias; maqueta en **CSS 3D** generada desde `house.js` | Fase 1 del roadmap; reutiliza lo aprendido en ART SPACE; 0 KB de librerías |
| v1 (Fase 3) | Blender → GLB comprimido + Three.js/R3F, con sombras reales | Volúmenes y materiales reales; mismo `house.js` como fuente de datos |

`house.js` es la **plantilla** (como `exhibition.js` en ART SPACE): estancias, muros y ventanas en metros. Una vivienda nueva se monta editando solo ese archivo.

**Modelo de sol:** aproximación para la latitud 40° N en hora oficial peninsular, con tres fechas (invierno, equinoccio y verano). Sirve para comparar estancias, **no** es un estudio de soleamiento técnico, y la página lo dice.

## 5. Alcance v0.1
- Maqueta con 3 vistas: **Maqueta** (seccionada), **Exterior** (volumen completo) y **Planta** (cenital).
- Girar (arrastrar, botones y flechas), selector de planta, estación y hora, y "reproducir el día".
- Sombras proyectadas en la parcela y fachadas iluminadas según el sol.
- Lista de estancias accesible, con m², orientación y horas de sol directo. Al seleccionar una estancia, se resalta en la maqueta.
- Ficha técnica, bloque para profesionales y formulario de contacto de **demostración**, que no envía datos.
- **Fuera de alcance:** mapa real, fotos, CMS, envío de formularios, multidioma.

## 6. Criterios de aceptación
- [ ] Cumple `.claude/rules/quality.md` (375/768/1280/1920, teclado, AA, movimiento reducido).
- [ ] Sin dependencias ni descargas externas.
- [ ] Toda la información de la maqueta existe también como texto (lista de estancias).
- [ ] Rótulo visible: vivienda y precio ficticios.

## 7. Entregables
Brief ✅ · Demo v0.1 · Investigación de mercado · Dossier comercial de una página · Modelo Blender (Fase 2) · Versión 3D (Fase 3) · Caso de estudio.
