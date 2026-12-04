# Errores y soluciones verificadas

Formato: síntoma · causa · solución · verificado (sí/no).

## E-001 · `gh : El término 'gh' no se reconoce…`
- **Causa:** terminal abierta antes de instalar GitHub CLI (PATH desactualizado).
- **Solución:** cerrar la terminal y abrir una nueva. Comprobar con `gh --version`.
- **Verificado:** sí (2026-12-04, `gh` 2.106.1 responde en una sesión con PATH actualizado).

## E-002 · Repositorio da 404 en GitHub
- **Causa:** el nombre real era `Creative-engineerong-lab` (errata), no `creative-engineering-lab`.
- **Solución:** listar repos con la API pública y usar el nombre exacto.
- **Verificado:** sí (2026-12-04).

## E-003 · `fatal: could not read Username for 'https://github.com'`
- **Causa:** `git` pide credenciales cuando el repositorio no existe o es privado y no hay sesión iniciada.
- **Solución:** verificar el nombre; para repos privados, `gh auth login` (lo hace el fundador).
- **Verificado:** sí.
