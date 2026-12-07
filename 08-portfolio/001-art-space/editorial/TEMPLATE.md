# Plantilla para galerías — cómo montar una exposición nueva

"Luz de tarde" está hecha para reutilizarse. Una exposición nueva se monta **sin tocar `app.js`, `styles.css` ni `ambience.js`**: solo se editan los datos y los textos.

| Archivo | Qué cambias |
|---|---|
| `exhibition.js` | Colección, enlace al museo, horas, luz de la sala y las obras |
| `index.html` | Los textos marcados con `<!-- EDITAR -->` (portada, epílogo, créditos) |

## Pasos (unas horas por exposición)

1. **Copia la carpeta `editorial/`** con otro nombre (p. ej. `exposicion-galeria-x/`).
2. **Elige las obras y comprueba la licencia de cada imagen.** Usa solo imágenes con permiso escrito de la galería o de dominio público / CC0. Anota el origen en el README.
3. **Rellena `works` en `exhibition.js`** con una entrada por obra. Los campos están explicados al principio del archivo.
   - `alt`: describe lo que se ve, no lo que significa (para lectores de pantalla).
   - `note`: escribe texto propio. No copies textos del museo sin licencia.
   - `details`: abre la imagen, busca 2–3 detalles y anota su posición en % (x desde la izquierda, y desde arriba). Un `zoom` de 2,5–4 funciona bien.
   - `ambience`: elige uno de los 8 ambientes (`sea`, `surf`, `rain`, `park`, `vibrato`, `room`, `field`, `pond`).
   - `aura`: un color tomado de la obra, en RGB.
   - `size`: tamaño real [alto, ancho] en cm, de la ficha del museo. Decide la escala de la obra en el pasillo.
4. **Capítulos (opcional):** en `chapters`, cada capítulo empieza en la obra `from` (0 = la primera) y lleva `number`, `title` y una frase en `text`. La última obra cuelga sola en la sala final.
5. **Ajusta `hours` y `light`** si la exposición cuenta otro momento del día (`sky` es el cielo de la ventana del pasillo; `hours.night`, opcional, es la hora a la que se encienden los focos). Por ejemplo, de 07:00 a 11:00, con un sol que sube de derecha a izquierda.
6. **Edita los textos `EDITAR` de `index.html`.**
7. **Prueba con el servidor local** (`tools/serve.ps1`) y repasa la lista de calidad del README.

## Imágenes que no están en Wikimedia Commons

`app.js` construye las URLs de las imágenes con el patrón de Wikimedia Commons (función `imageUrl`). Si la galería entrega sus propios archivos, por ahora hay que adaptar esa función. **Pendiente:** admitir imágenes locales desde la configuración. Se hará cuando llegue el primer encargo real.

## Límites conocidos

- Sin JavaScript solo se ven la portada y el epílogo. Las obras se pintan con JS. Arreglarlo bien requiere generar el HTML con un paso de *build* (Fase 3, con Node).
- Los 8 ambientes de sonido están en `ambience.js`. Uno nuevo requiere programar una "receta" (ver los comentarios de ese archivo).
