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

## E-007 · La vista previa mostraba la versión anterior de los archivos
- **Causa:** la caché del navegador. `serve.ps1` no envía cabeceras de caché y el navegador reutilizaba `index.html` y `app.js` antiguos.
- **Solución:** recargar forzando la descarga (Ctrl + F5). En las pruebas automáticas, `fetch(url, { cache: "reload" })` antes de recargar.
- **Verificado:** sí (2026-12-05).

## E-008 · Wikimedia Commons no sirve cualquier ancho de miniatura
- **Causa:** Commons limita los anchos de las miniaturas. En nuestras pruebas, 500 px falló en 2 obras y 2560 px dio error 400, mientras que 960, 1280, 1920 y 3840 px funcionaron.
- **Solución:** usar solo 960/1280/1920 (y 3840 al hacer zoom, si el original es tan grande).
- **Verificado:** sí, 2026-12-05. 🟡 La lista exacta de anchos admitidos no está documentada aquí.

## E-009 · En el panel de pruebas las animaciones iban a 1 fotograma por segundo
- **Causa:** el navegador del panel ralentiza `requestAnimationFrame` (a 1 fps en las pruebas). No es un fallo de la página.
- **Solución:** no medir fluidez ahí; comprobar los valores con scripts y la fluidez en un navegador normal. Además, el suavizado de la luz ya depende del tiempo y no de los fotogramas.
- **Verificado:** sí (2026-12-05), midiendo los fotogramas por segundo con un script.

## E-010 · El pasillo no mostraba suelo ni paredes
- **Causas:**
  - La luz del fondo estaba dentro del espacio 3D (`preserve-3d`) a profundidad 0 y tapaba todo lo que quedaba detrás.
  - El suelo giraba hacia la cámara en lugar de alejarse.
  - Al "corregir" las paredes con el mismo cambio de signo, quedaron detrás de la cámara y desaparecieron.
- **Solución:**
  - Sacar el fondo del contexto 3D.
  - Suelo con `rotateX(-90deg)` y paredes con `rotateY(90deg)`.
  - Comprobar cada plano por separado, pintándolo de rojo.
- **Verificado:** sí (2026-12-05), con capturas.

## E-011 · HABITAT WebGL: "no hay sombras" (2026-12-06)
- **Síntoma:** la escena Three.js se veía sin sombras proyectadas.
- **Causas (dos):**
  - Tras cambiar el encuadre de la cámara de sombras (`left/right/top/bottom`) faltaba `shadow.camera.updateProjectionMatrix()`: se quedaba el encuadre por defecto de ±5 m.
  - Las sombras sí se dibujaban, pero a las 11:00 caían detrás de los árboles desde la cámara, y la textura de tierra es oscura y la luz de relleno era alta: no contrastaban.
- **Cómo se encontró:** por descarte. Una escena mínima con la misma luz sí tenía sombras; un material blanco liso en el terreno las hizo visibles.
- **Solución:** `updateProjectionMatrix()`, relleno más bajo (hemisférica 0,15–0,55), sol a 4,2 y terreno aclarado (color lineal > 1).
- **Verificado:** sí (2026-12-06), con capturas a varias horas.
- **Nota:** parte de las "pruebas negativas" eran capturas viejas: la pestaña de la vista previa estaba en segundo plano y no dibujaba. El cambio a vista rígida + escala en la proyección se hizo entonces; no está probado que hiciera falta y se mantiene porque es más limpio.
