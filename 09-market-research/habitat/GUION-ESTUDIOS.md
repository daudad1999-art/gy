# HABITAT · Guion de conversaciones (validación de D-020)

**Objetivo:** confirmar o descartar las hipótesis 🔵 del SPEC antes de construir la v0.2.
**Con quién (3 conversaciones):**
- 2 estudios de arquitectura con encargos de vivienda unifamiliar (línea B, prioridad).
- 1 inmobiliaria de lujo o promotora pequeña con alguna villa singular (línea A).

**Reglas:**
- Las hace el fundador. Claude no contacta a nadie ni envía nada.
- Preguntar por el **pasado real** ("¿cómo lo hicisteis en el último proyecto?"), no por el futuro ("¿usaríais…?").
- Enseñar la demo **al final**, nunca al principio: primero escuchar el problema.
- Duración: 20–30 minutos. Pedir permiso antes de tomar notas. No grabar sin consentimiento expreso.
- Al terminar, rellenar la ficha de abajo el mismo día.

---

## A. Estudio de arquitectura (línea B)
### Contexto (5 min)
1. ¿Cuántas viviendas unifamiliares proyectáis al año? ¿Quién es el cliente típico?
2. ¿En qué momento del proyecto le enseñáis la casa al cliente y con qué (plantas, secciones, renders, maqueta física, vídeo)?

### El problema (10 min)
3. Pensad en el último proyecto: ¿qué le costó entender al cliente? ¿Qué cambios pidió tarde?
4. ¿Os ha pasado tener que defender una decisión (orientación, alero, tamaño de huecos) que el cliente no veía? ¿Cómo lo hicisteis?
5. ¿Hacéis estudio de soleamiento? ¿Con qué herramienta? ¿Se lo enseñáis al cliente o es solo para vosotros?
6. ¿Cuánto os costaron los renders o las maquetas del último proyecto? ¿Quién los pagó: el estudio o el cliente?

### La solución (5–10 min, enseñando la demo)
7. *(Enseñar "Casa Albar": girar, pasar el día, cambiar la fecha y elegir una estancia).* ¿Qué os parece útil? ¿Qué sobra?
8. ¿Qué le faltaría para enseñarlo a un cliente vuestro? (cotas, materiales, entorno real, vuestra marca…)
9. Si lo tuvierais en el próximo proyecto, ¿cuándo lo usaríais y para qué?
10. ¿Qué precio os parecería razonable? ¿Y caro? (Dejar que digan una cifra antes de dar ninguna).

## B. Inmobiliaria de lujo o promotora pequeña (línea A)
### Contexto
1. ¿Cuántas viviendas singulares (villas, unifamiliares de más de X €) vendéis al año? ¿Cuánto tardan en venderse?
2. ¿Qué material preparáis por vivienda (fotos, vídeo, dron, tour 360°, renders, plano 3D)? ¿Cuánto cuesta?

### El problema
3. ¿Qué preguntan los compradores que el anuncio no responde? ¿Sale la orientación o la luz?
4. ¿Qué parte son compradores extranjeros o de segunda residencia que no pueden visitar?
5. ¿Vendéis sobre plano o solo terminado?

### La solución (demo al final)
6. *(Enseñar la demo).* ¿La pondríais en el anuncio, en vuestra web o la enviaríais por WhatsApp?
7. ¿Sabéis si Fotocasa o Idealista os dejan enlazar un tour de un proveedor cualquiera? *(Pendiente de verificar en la investigación).*
8. ¿Qué precio por vivienda os parecería razonable? ¿Y caro?

---

## Ficha de cada conversación (rellenar el mismo día)
| Campo | Respuesta |
|---|---|
| Fecha · tipo (estudio / inmobiliaria) · tamaño | |
| Material que pagan hoy y precio | |
| El problema principal, en sus palabras | |
| ¿Mencionaron la luz u orientación sin que preguntáramos? | Sí / No |
| Reacción a la demo: lo útil / lo que sobra / lo que falta | |
| Precio razonable / caro (cifras suyas) | |
| ¿Siguiente paso posible? (piloto, otra reunión, nada) | |

**Criterio de decisión tras las 3 conversaciones:**
- Si **al menos 2 de 3** mencionan un problema que la maqueta resuelve **y** dan un precio ≥ 1.000 €, construimos la v0.2.
- Si no, revisamos el posicionamiento antes de escribir más código.
