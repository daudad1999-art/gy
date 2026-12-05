# PROJECT 001 — ART SPACE · Especificación V0.1

**Estado:** modo editorial V0.1 construido (`editorial/`, 2026-12-05) · modo espacio (3D) en la Fase 3

## 1. Brief creativo
Una galería web inmersiva donde **una sola exposición** se recorre como en un espacio físico: el visitante entra, camina entre salas y se acerca a cada obra para leer su historia. El protagonista es la obra, no la tecnología.

- **Promesa:** "Visitar una exposición desde casa con la calma de una sala real."
- **Tono:** silencioso, editorial, luz cuidada. Más museo que videojuego.
- **Lo que NO es:** un tour 360° con fotos, ni un metaverso, ni una tienda de NFT.

## 2. Mercado (hipótesis, pendiente de validar en `09-market-research/`)
| Segmento | Necesidad | Qué les vendemos |
|---|---|---|
| Artistas emergentes | Mostrar obra fuera de la galería física | Exposición online a medida |
| Galerías pequeñas | Alargar la vida de una exposición | Versión digital de la muestra |
| Museos / fundaciones | Accesibilidad y archivo | Sala digital accesible |

Tareas de investigación: 5 competidores (precio, tecnología, calidad), 3 entrevistas a artistas o galeristas.

## 3. Dirección artística (borrador; VISION la cierra en la Fase 2)
- **Concepto:** "cubo blanco con luz de tarde": paredes neutras, sombras suaves, una sola luz cálida dirigida.
- **Tipografía:** una serif editorial para títulos + una sans neutra para texto (a elegir entre opciones con licencia libre).
- **Color:** casi monocromo; el color lo ponen las obras.
- **Movimiento:** lento y con inercia; transiciones que imitan caminar y detenerse.
- **Contenido de prueba:** obras de dominio público (p. ej. colecciones abiertas de museos) para no depender de derechos.

## 4. Arquitectura técnica (propuesta)
| Capa | Elección | Motivo |
|---|---|---|
| Build | Vite | Ligero y rápido en nuestro equipo |
| UI | React | Componentes reutilizables para los siguientes proyectos |
| 3D | React Three Fiber + Drei | Escena declarativa; ecosistema maduro |
| Animación | GSAP (o Motion; decidir en semana 7) | Secuencias de cámara y texto |
| Scroll | Lenis (solo en modo editorial) | Scroll suave, desactivable |
| Modelos | Blender → GLB comprimido | Sala < 2 MB, texturas ≤ 2K |
| Datos | Configuración local (`editorial/exhibition.js`, ver D-014) | Sin backend en V1 |
| Despliegue | GitHub Pages o Vercel (requiere aprobación) | Gratis para un prototipo |

**Dos modos de visita** (requisito de accesibilidad y rendimiento):
1. **Modo espacio:** navegación 3D (clic para avanzar, arrastrar para mirar; táctil en móvil).
2. **Modo editorial:** página HTML con scroll y las mismas obras, sin 3D. Es el modo por defecto con `prefers-reduced-motion` o en dispositivos débiles.

## 5. Alcance V1 (prototipo funcional)
- 1 sala, 6–8 obras, 1 ficha de detalle por obra.
- Modo espacio + modo editorial.
- Responsive (375 → 1920 px), teclado y lectores de pantalla en modo editorial.
- **Fuera de alcance V1:** multiusuario, audio guía, CMS, VR, comercio.

## 6. Criterios de aceptación
- [ ] Carga inicial < 3 s en escritorio; GLB total < 2 MB.
- [ ] 60 fps en el equipo del laboratorio; ≥ 30 fps en un móvil medio.
- [ ] Cumple `.claude/rules/quality.md` (revisión PROOF sin bloqueantes).
- [ ] Caso de estudio escrito.

## 7. Componentes reutilizables esperados
`ArtworkCard`, `GalleryRoom` (escena base), `CameraRig` (movimiento de cámara), `ReducedMotionGate`, `ModeToggle`, tokens de diseño de galería.

## 8. Entregables
Brief ✅ (este documento) · Investigación de mercado · Dirección artística · Arquitectura · Prototipo · Pruebas · Documentación · Caso de estudio · Componentes en `02-ui-components/`.
