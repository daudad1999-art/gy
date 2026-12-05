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

## E-004 · Imágenes IIIF del Art Institute of Chicago devuelven 403
- **Causa:** protección de Cloudflare del museo bloquea las peticiones desde este equipo/red (también en el navegador).
- **Solución:** usar las mismas obras desde Wikimedia Commons (`upload.wikimedia.org/.../thumb/...`, anchos 500/960/1280/1920 y nunca mayores que el original). No intentar saltarse el bloqueo.
- **Verificado:** sí (2026-12-05).

## E-005 · `serve.ps1` se cerraba: "Los bytes que se van a escribir… sobrepasan Content-Length"
- **Causa:** la vista previa hace peticiones `HEAD` (sin cuerpo) y el script intentaba escribir cuerpo igualmente; la excepción paraba el bucle.
- **Solución:** fijar `ContentLength64`, no escribir cuerpo en `HEAD` y capturar errores por petición.
- **Verificado:** sí.

## E-006 · Un enlace `#obra` no abría el visor si la página ya estaba cargada
- **Causa:** cambiar solo el `#` no recarga la página, así que el código de arranque no vuelve a ejecutarse.
- **Solución:** escuchar el evento `hashchange`.
- **Verificado:** sí.

## E-003 · `fatal: could not read Username for 'https://github.com'`
- **Causa:** `git` pide credenciales cuando el repositorio no existe o es privado y no hay sesión iniciada.
- **Solución:** verificar el nombre; para repos privados, `gh auth login` (lo hace el fundador).
- **Verificado:** sí.
