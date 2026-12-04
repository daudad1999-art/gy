# Seguridad

- Ningún secreto (contraseñas, tokens, claves API) en el repositorio. Usa `.env.local`, ignorado por `.gitignore`.
- Si un secreto llega a hacer commit: considéralo comprometido, revócalo en el servicio y después límpialo del historial.
- Dependencias: solo de fuentes oficiales (npm, GitHub del autor). Revisa licencia y actividad antes de instalar.
- No ejecutes scripts descargados sin leerlos.
- Antes de push, despliegue, instalación global o borrado: aprobación explícita del fundador.
- Assets de terceros: registra origen y licencia en el README de la carpeta del proyecto.
