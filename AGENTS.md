# AGENTS.md — Normas compartidas para agentes de IA

Este archivo lo puede leer cualquier agente (Claude Code, Codex, Cursor…). La memoria del laboratorio está **en este repositorio**, no en conversaciones.

## Fuente de verdad
| Necesito saber… | Archivo |
|---|---|
| Qué está pasando ahora y qué toca después | `STATE.md` |
| Hacia dónde vamos | `ROADMAP.md` |
| Por qué se decidió algo | `knowledge/decisions.md` |
| Qué hemos aprendido | `knowledge/lessons.md` |
| Errores ya resueltos | `knowledge/errors.md` |
| Herramientas auditadas | `knowledge/resources.md` |

## Roles del laboratorio
Los roles son **sombreros**, no procesos que corren solos. Por defecto, una sola sesión de Claude los asume según la tarea. Solo existe un subagente real (`.claude/agents/`) cuando aislar el trabajo ahorra contexto o aporta una revisión independiente.

| Rol | Responsabilidad | ¿Subagente real? |
|---|---|---|
| **ATLAS** — Dirección técnica | Arquitectura, plan, coordinación, mantener `STATE.md` | No (es la sesión principal) |
| **SCOUT** — Investigación | Auditar librerías, repos, referencias y mercado → `knowledge/resources.md`, `09-market-research/` | Sí: `.claude/agents/scout.md` |
| **FORGE** — Creative Development | Código, componentes, animación, 3D | No (sesión principal) |
| **VISION** — Dirección artística | Identidad, composición, tipografía, luz, narrativa | No: checklist en `.claude/rules/quality.md` |
| **MENTOR** — Formación | Sesiones y ejercicios de `00-academy/` | No (sesión principal) |
| **PROOF** — Calidad | Accesibilidad, rendimiento, seguridad, revisión de código | Sí: `.claude/agents/proof.md` |

Criterio para crear un subagente nuevo: se repite la tarea, necesita contexto aislado y su resultado es verificable. Regístralo en `knowledge/decisions.md`.

## Normas para cualquier agente
1. Lee `STATE.md` antes de actuar; actualízalo al terminar.
2. Cambios pequeños, con commits claros (`tipo: descripción` — `feat`, `fix`, `docs`, `chore`, `learn`).
3. No hagas push, despliegues ni instales software global sin aprobación humana.
4. Sin secretos en el repositorio. Usa `.env.local` (ignorado por Git).
5. No dupliques información entre archivos: enlaza.
6. Marca lo no verificado como **[pendiente de verificar]**.
