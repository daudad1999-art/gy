# Lecciones aprendidas

Conocimiento adquirido, explicado con nuestras palabras. Formato: fecha · tema · lección · cómo aplicarla.

## 2026-12-04 · Windows · PATH y terminales abiertas
Al instalar un programa (Git, gh), Windows actualiza la variable `PATH`, pero **las terminales ya abiertas conservan la versión antigua**. Por eso `gh` "no existe" en ellas.
**Aplicar:** tras instalar una herramienta de línea de comandos, abre una terminal nueva.

## 2026-12-04 · GitHub · Un 404 no siempre significa "no existe"
Una URL de repositorio da 404 si el repo es privado, si no existe **o si el nombre tiene una errata**. La API pública (`https://api.github.com/users/<usuario>/repos`) lista los repos públicos y permite comprobarlo.
**Aplicar:** ante un 404, verifica el nombre exacto antes de concluir.

## 2026-12-04 · Git · Iniciar sesión en GitHub desde Windows
Git para Windows incluye **Git Credential Manager**: la primera vez que haces `git push`, abre una ventana "Connect to GitHub" → navegador → autorizar. Es más sencillo que `gh auth login` (que pide copiar un código de un solo uso) y guarda la credencial de forma segura en Windows.
**Aplicar:** para subir cambios basta con `git push`; `gh` solo hace falta para pull requests o issues desde la terminal.
