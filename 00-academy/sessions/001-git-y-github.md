# Sesión 001 — Git y GitHub: tu primer commit

**Duración estimada:** 60–90 min · **Fase 1, semana 1** · **Requisitos:** Git y GitHub CLI instalados ✅

## 1. Objetivo
Al terminar sabrás qué es un commit, una rama y un push, y habrás hecho **tú mismo** el primer commit del laboratorio.

## 2. Concepto
- **Repositorio:** una carpeta cuyo historial controla Git (la carpeta oculta `.git`).
- **Commit:** una foto del proyecto en un momento, con un mensaje que explica el cambio. Se puede volver a cualquier foto.
- **Staging (`git add`):** elegir qué cambios entran en la siguiente foto.
- **Rama:** una línea de trabajo paralela. Trabajamos en `bootstrap/v1` para no tocar `main` hasta revisar.
- **Remoto (`origin`):** la copia en GitHub. `push` sube tus commits; `pull` baja los de otros.

Analogía de cocina: el commit es una ficha técnica fechada de una receta; la rama es una variante de la receta que pruebas sin cambiar la carta.

## 3. Demostración
Abre una **terminal nueva** (para que reconozca `git` y `gh`) y ejecuta:

```powershell
cd $env:USERPROFILE\Projects\gy
git status
git branch
git log --oneline
```

Qué verás: estás en la rama `bootstrap/v1` y ya existe un commit (`chore: bootstrap V1…`) que hizo Claude.

## 4. Ejercicio (lo haces tú)
1. Configura tu identidad para todos tus proyectos. Usa el email privado que GitHub ofrece en *Settings → Emails* (así tu email real no aparece en repos públicos):
   ```powershell
   git config --global user.name "Tu Nombre"
   git config --global user.email "242527554+daudad1999-art@users.noreply.github.com"
   ```
2. Inicia sesión en GitHub: `gh auth login` → GitHub.com → HTTPS → navegador.
3. Inspecciona el primer commit: `git show --stat HEAD` (qué archivos entraron) y abre 2–3 de ellos para leerlos.
4. Comprueba que no queda nada pendiente: `git status` debe decir *nothing to commit*.
5. Abre `00-academy/progress.md`, marca la sesión 001 y añade una duda (si la tienes). Haz un segundo commit:
   ```powershell
   git add 00-academy/progress.md
   git commit -m "learn: sesión 001 completada"
   ```
6. **Push** (súbelo tú; es tu decisión publicarlo): `git push -u origin bootstrap/v1`

## 5. Validación
Responde sin mirar (escríbelo en `progress.md`):
1. ¿Qué diferencia hay entre `git add` y `git commit`?
2. ¿Por qué trabajamos en una rama y no en `main`?
3. ¿Qué hace `git push`?
4. Si mañana un archivo se rompe, ¿cómo verías qué cambió? (pista: `git diff`, `git log`)

✅ Superada si respondes 3 de 4 y tu commit de `progress.md` aparece en GitHub en la rama `bootstrap/v1`.

## 6. Registro
- Actualiza tu nivel de "Terminal y Git" en `progress.md`.
- Si encontraste un error, añádelo a `knowledge/errors.md` con su solución.

**Siguiente:** Sesión 002 — ramas, pull requests y fusionar `bootstrap/v1` en `main`.
