# STATE.md

**Última actualización:** 2026-12-04 · **Fase:** Bootstrap V1 · **Rama:** `bootstrap/v1`

## Siguiente acción
➡️ **Sesión 001 — Git y GitHub** (`00-academy/sessions/001-git-y-github.md`): el primer commit ya está hecho, así que el ejercicio empieza revisándolo con `git log` / `git show` y hace el commit de `progress.md`.

## Hecho (comprobado)
- Repositorio público `daudad1999-art/gy` clonado en `C:\Users\User\Projects\gy` (estaba vacío).
- Git 2.56.1 y GitHub CLI 2.106.1 instalados y funcionando.
- Auditoría del equipo (ver `knowledge/resources.md#equipo`).
- Estructura de carpetas y archivos de memoria creados.
- Roadmap de 90 días, especificación de ART SPACE y Sesión 001 redactados.

## Pendiente
- [x] Primer commit en `bootstrap/v1` (hecho por Claude a petición del fundador).
- [x] Push de `bootstrap/v1` a GitHub (2026-12-04, autenticación con Git Credential Manager).
- [ ] `origin/main` tiene un commit propio (`3f479d1 Initial commit`, solo `README.md`) creado en GitHub. Al fusionar `bootstrap/v1` en `main` habrá un **conflicto en README.md** → ejercicio de la Sesión 002.
- [ ] `gh auth login` sigue sin completarse (no es imprescindible: Git ya tiene credenciales).
- [ ] Identidad de Git: configurada **solo en este repo** con el email privado de GitHub (`242527554+daudad1999-art@users.noreply.github.com`). El fundador puede configurarla globalmente en la Sesión 001.
- [ ] Decidir nombre definitivo del repositorio (`gy` vs `creative-engineering-lab`) — ver `knowledge/decisions.md` D-003.
- [ ] Instalar Node.js LTS y VS Code (antes de la Sesión 003).
- [x] SCOUT: tendencias de Higgsfield analizadas → `06-ai-workflows/higgsfield/TRENDS-2026-12.md` (2026-12-04).
- [ ] EXP-001 "plato que se revela con scroll" (Higgsfield, keyframes, borrador 480p): pendiente de que el fundador aporte 2 fotos propias y lo lance desde la web de Higgsfield.
- [ ] Leer términos de uso comercial de Higgsfield antes de cualquier entrega a cliente.
- [ ] SCOUT: verificar recursos ambiguos de la watchlist (Image Blaster, Motion2Mix, Lyra 2.0, Oil Motion, Site Clone, Awesome Design.md, Impeccable, Blueprint).

## Bloqueos y riesgos
- ⚠️ **Windows está instalado en el HDD**; el SSD NVMe de 256 GB está sin particionar. Afecta al rendimiento de npm, Blender y del sistema. Decisión del fundador (no se toca el SO sin aprobación).
- ⚠️ 8 GB de RAM en un solo módulo (canal único). Mejora prevista: 2 × 16 GB.
- `gh` no se reconoce en terminales abiertas antes de la instalación → abrir una terminal nueva.
