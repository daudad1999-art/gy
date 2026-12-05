# Lecciones aprendidas

Conocimiento adquirido, explicado con nuestras palabras. Formato: fecha · tema · lección · cómo aplicarla.

## 2026-12-04 · Windows · PATH y terminales abiertas
Al instalar un programa (Git, gh), Windows actualiza la variable `PATH`, pero **las terminales ya abiertas conservan la versión antigua**. Por eso `gh` "no existe" en ellas.
**Aplicar:** tras instalar una herramienta de línea de comandos, abre una terminal nueva.

## 2026-12-04 · GitHub · Un 404 no siempre significa "no existe"
Una URL de repositorio da 404 si el repo es privado, si no existe **o si el nombre tiene una errata**. La API pública (`https://api.github.com/users/<usuario>/repos`) lista los repos públicos y permite comprobarlo.
**Aplicar:** ante un 404, verifica el nombre exacto antes de concluir.

## 2026-12-05 · Accesibilidad · Una tarjeta clicable con un solo botón
Para que toda una ficha sea clicable sin confundir al lector de pantalla: un único `<button>` (el título) y un pseudo-elemento `::after` con `position: absolute; inset: 0` que amplía su área. La imagen conserva su `alt` y el foco se dibuja en el marco con `:has(:focus-visible)`.
**Aplicar:** en cualquier tarjeta de producto, obra o proyecto.

## 2026-12-05 · HTML · `<dialog>` resuelve gratis gran parte de un visor accesible
`showModal()` bloquea el resto de la página, cierra con Esc y lanza el evento `close`. Lo que falta hacerlo a mano: devolver el foco al elemento correcto al cerrar.
**Aplicar:** usar `<dialog>` antes que construir modales con `<div>`.

## 2026-12-05 · Creative coding · JavaScript calcula, CSS pinta
Patrón de "el día pasa": JavaScript solo convierte el scroll en números (interpolando entre estados clave) y los escribe en variables CSS; el CSS usa esas variables en fondos y sombras. Separa la lógica del diseño y permite cambiar el aspecto sin tocar el código.
**Aplicar:** cualquier efecto ligado al scroll, al ratón o al tiempo (HABITAT: luz del día en una casa; GASTRO: temperatura de una cocción).

## 2026-12-05 · Animación · View Transitions: la imagen nueva debe estar lista
Para que la miniatura "vuele" al visor, ambas imágenes comparten `view-transition-name` y la del visor usa al principio la **misma URL ya cargada** (`currentSrc`). La versión grande se pide al terminar la transición; si no, la animación muestra un hueco.
**Aplicar:** transiciones entre listado y detalle (OBJECT LAB, portfolio).

## 2026-12-05 · Accesibilidad · Marcar el idioma de las citas
Un texto en otro idioma dentro de una página en español (p. ej. la línea de crédito de un museo) debe llevar `lang="en"`: el lector de pantalla cambia de voz y lo pronuncia bien. Mejor que traducir textos oficiales.
**Aplicar:** siempre que citemos títulos, créditos o frases en otro idioma.

## 2026-12-05 · Licencias · "Datos abiertos" no significa que todo el contenido sea libre
En la API del Art Institute of Chicago los datos son CC0 salvo el campo `description` (CC-BY). Hay que leer la licencia campo a campo.
**Aplicar:** revisar el bloque de licencia de cada API antes de reutilizar textos.

## 2026-12-04 · Git · Iniciar sesión en GitHub desde Windows
Git para Windows incluye **Git Credential Manager**: la primera vez que haces `git push`, abre una ventana "Connect to GitHub" → navegador → autorizar. Es más sencillo que `gh auth login` (que pide copiar un código de un solo uso) y guarda la credencial de forma segura en Windows.
**Aplicar:** para subir cambios basta con `git push`; `gh` solo hace falta para pull requests o issues desde la terminal.
