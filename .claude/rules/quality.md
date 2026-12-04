# Estándares de calidad (VISION + PROOF)

Cada experiencia se revisa con esta lista antes de darla por terminada.

## Dirección artística (VISION)
- [ ] Concepto escrito en una frase: ¿qué debe sentir el usuario?
- [ ] Máximo 2 familias tipográficas, con escala definida.
- [ ] Paleta limitada y justificada; sin gradientes arbitrarios.
- [ ] Cada animación tiene una función (guiar, dar feedback, narrar). Si no la tiene, se quita.
- [ ] 3D solo si aporta algo que 2D no puede.
- [ ] Nada de estética genérica de IA (hero con degradado morado, tarjetas con brillo, emojis decorativos).

## Accesibilidad
- [ ] HTML semántico, un `h1`, orden lógico de encabezados.
- [ ] Navegable con teclado y foco visible.
- [ ] Contraste AA (4.5:1 texto normal).
- [ ] `prefers-reduced-motion`: animaciones reducidas o sustituidas.
- [ ] Texto alternativo en imágenes y descripción para escenas 3D.

## Rendimiento (equipo de referencia: GTX 1660 Super, 8 GB RAM)
- [ ] LCP < 2,5 s en móvil simulado.
- [ ] Modelos GLB comprimidos; texturas ≤ 2K (≤ 1K en móvil).
- [ ] 60 fps en escritorio; degradación controlada en móvil (menos píxeles, sin sombras).
- [ ] Carga diferida de lo que no se ve al inicio.

## Responsive
- [ ] Probado a 375, 768, 1280 y 1920 px de ancho.
- [ ] Interacciones táctiles equivalentes a las de ratón.

## Código
- [ ] Componentes pequeños y con nombre claro.
- [ ] Sin dependencias no justificadas en `knowledge/decisions.md`.
- [ ] Build sin errores ni avisos nuevos.
