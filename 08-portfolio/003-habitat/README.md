# PROJECT 003 — HABITAT

Fichas de vivienda inmersivas para promotoras, inmobiliarias y estudios. Especificación: [SPEC.md](SPEC.md).

## Demo v0.1 · "Casa Albar" (vivienda ficticia)
Carpeta `demo/`: HTML, CSS y JS sin dependencias.

| Archivo | Qué hace |
|---|---|
| `house.js` | **Plantilla.** Estancias, muros, ventanas, exterior y bloques de sombra, en metros |
| `app.js` | Construye la maqueta CSS 3D, calcula el sol, ilumina, proyecta sombras y maneja la cámara |
| `styles.css` | Diseño y materiales; la luz llega en variables CSS |
| `index.html` | Textos de la vivienda (marcados con `EDITAR`), ficha y formulario de demostración |
| `fonts/` | Fraunces (SIL OFL 1.1, uso comercial permitido), copia de la de ART SPACE |

**Probar en local:** vista previa `habitat-demo` en `.claude/launch.json`, o:
```powershell
powershell -ExecutionPolicy Bypass -File tools\serve.ps1 -Port 5501 -Root 08-portfolio\003-habitat\demo
```
y abrir `http://localhost:5501/`.

### Qué incluye
- Vistas **Maqueta** (muros seccionados a 1,1 m), **Exterior** (volumen completo con cubierta y pérgola) y **Planta** (cenital).
- Girar arrastrando (ratón y táctil), con botones o con las flechas. Selector de nivel.
- Sol: 3 fechas (21 dic, 21 mar, 21 jun), hora de 6:00 a 23:00 y "Reproducir el día". Sombras en la parcela, fachadas más o menos iluminadas, mancha de sol en las estancias con sol y noche con ventanas encendidas.
- Lista de estancias con m², orientación y **horas de sol directo**. Es el equivalente en texto de la maqueta.
- Formulario que valida pero **no envía nada**, y lo dice.

### Pruebas hechas (2026-12-05, navegador integrado, Chromium)
- ✅ 375, 768, 1280 y 1920 px sin desbordamiento horizontal (se corrigió a 375 px).
- ✅ Vistas, niveles, estaciones, noche, selección desde la lista, flechas del teclado y formulario (error y éxito).
- ✅ Sin errores en la consola; un solo `h1`; la escena 3D está oculta a lectores de pantalla y descrita con `aria-label`.
- ⏳ Pendiente: NVDA, Lighthouse, Firefox y Safari, rendimiento en un móvil real y revisión PROOF.

### Cómo montar otra vivienda
1. Dibuja la planta en metros (x = este, y = sur, origen en la esquina noroeste).
2. En `house.js`, sustituye `rooms`, `walls`, `site` y `shadowCasters`.
3. En `index.html`, cambia los bloques `EDITAR` (nombre, precio, datos y ficha).

## Propuesta comercial (borrador)
- **Para quién:** promotoras de obra nueva (venden sobre plano), inmobiliarias de lujo y estudios de arquitectura.
- **Qué:** una ficha como esta por vivienda o promoción, enlazable desde el anuncio en el portal.
- **Argumento:** la orientación y la luz son de lo primero que pregunta un comprador, y un anuncio con fotos no lo responde.
- **Antes de contactar a nadie:** investigación de mercado (`09-market-research/`), dossier de una página y precios. Ningún envío sin aprobación del fundador.
