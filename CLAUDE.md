# CLAUDE.md — Creative Engineering Lab

Instrucciones esenciales para Claude Code. Breves a propósito: el detalle vive en los archivos enlazados.

## Al empezar cada sesión
1. Lee `STATE.md` (estado actual y siguiente acción).
2. Lee solo los documentos relevantes para la tarea (`ROADMAP.md`, `knowledge/*`, el README de la carpeta en la que trabajes).
3. Confirma el objetivo de la sesión con el fundador antes de cambios grandes.

## Al terminar cada sesión
1. Actualiza `STATE.md` (hecho, pendiente, bloqueos, siguiente acción).
2. Añade a `CHANGELOG.md` los cambios relevantes.
3. Registra decisiones en `knowledge/decisions.md`, aprendizajes en `knowledge/lessons.md`, errores resueltos en `knowledge/errors.md`.

## Normas
- Idioma: explica en **español**, claro y sin perder rigor técnico. Código e identificadores en inglés.
- Protocolo: inspeccionar → plan breve → cambios pequeños y verificables → probar → documentar.
- Distingue siempre **comprobado / estimado / pendiente de verificar**.
- Nunca simules agentes activos, tareas terminadas ni resultados no ejecutados.
- Pide autorización antes de: push, publicar, desplegar, instalar software global, comprar, tocar el sistema operativo o borrar.
- Nunca guardes contraseñas, tokens ni claves API en el repositorio.
- No añadas dependencias sin justificarlas en `knowledge/decisions.md`. Comprueba licencias antes de reutilizar.
- Un proyecto del portfolio a la vez (ver `ROADMAP.md`).
- Las reglas fundamentales de este archivo y de `AGENTS.md` solo cambian con aprobación del fundador.

## Hardware (comprobado 2026-12-04)
Ryzen 7 3700X · GTX 1660 Super (6 GB) · **8 GB RAM (1 módulo)** · Windows en HDD. Optimiza para este equipo: escenas 3D ligeras, texturas ≤ 2K, sin herramientas pesadas en paralelo. Detalle en `knowledge/resources.md#equipo`.

## Más contexto
- Roles y normas compartidas con otros agentes: `AGENTS.md`
- Reglas detalladas: `.claude/rules/`
