# Catálogo propuesto de arte PixelLab para las guías-juego

Propuesta del 2026-12-02, tras construir las dos primeras guías-juego («Las Crónicas de la Razón» de Historia y «El Reino de lo Invisible» de Ciencias). **Nada de esto está generado todavía.** Cada lote necesita una ficha y el OK de Walther antes de gastar, según `JuegoTactico/Instrucciones_PixelLab.md` §0.

Los costos son estimaciones con la tabla de esas instrucciones (§5.3 y §8.0). Hay que sumar ~1,5× por reintentos y confirmar el precio exacto con `search_help` antes de cada lote.

---

## 1. Lo que aprendimos y que este catálogo resuelve

| Problema encontrado en las guías | Cómo lo resolvimos hoy | Qué lo resolvería mejor |
|---|---|---|
| No había personajes de época (reyes, colonos, científicos) | Jefes «disfrazados»: un lobo hace de Rey Absoluto y Kael lo explica en broma | Un elenco de personajes educativos reutilizables (§3) |
| Jefes con temas muy distintos (virus, cortocircuito, Antiguo Régimen) con solo 5 enemigos | Reusar los enemigos del juego con otro nombre | Jefes propios de cada asignatura (§4) |
| Kael (cuadro de 96 px) y Zayler (144 px) se veían de distinto tamaño | Escalas a mano en el motor (×1,43) y en el landing (`escala` 0,88) | Generar todo lo nuevo con **un solo tamaño de cuadro**, medido igual (§2) |
| Solo Zayler tiene animación de victoria; Kael no tiene una animación para «hablar» | Reutilizar `cast` y `attack` como si fueran gestos | Animaciones nuevas para el elenco actual (§5) |
| Los diálogos muestran el sprite de cuerpo entero, muy chico en el teléfono | Sprites al 75 % o al 60 % en pantallas angostas | Retratos con expresiones para los diálogos (§6) |
| Los íconos propios son de combate (vidas, escudos, fuego) | Se usan emojis para lecciones y minijuegos | Una hoja de íconos de estudio y de interfaz (§7) |

---

## 2. Reglas de producción para las guías

1. **Un solo estándar de tamaño.** Todo personaje nuevo va a 96 px con el mismo lienzo de animación. Antes de importarlo, se mide la silueta como hicimos hoy (en una tira de 144 px, alto de la silueta ≈ 86 px). Si queda distinto, se corrige **antes** de publicar, no con escalas en el código.
2. **Mirando a la derecha y en una sola dirección.** El motor refleja con `flip` cuando hace falta; no se necesitan 8 direcciones animadas.
3. **Animaciones mínimas por rol:**
   - Narrador o invitado: `idle`, `talk`, `victory` y `point`.
   - Jefe: `idle`, `attack`, `hit`, `death` y `taunt`.
   - Personaje educativo: `idle` y `talk`.
4. **Estilo:** `style_images` con 4 a 8 sprites del proyecto y la coletilla `dark fantasy pixel art, readable silhouette, dark colored outline`, para que combinen con Zayler y Kael.
5. **Legibilidad:** revisar cada pieza sobre un fondo oscuro y en escala de grises. El motor aplica un halo claro (`drop-shadow`), pero la silueta tiene que leerse sin él.
6. **Publicación:** todo lo generado con la cuenta de Walther es arte propio y puede ir al repositorio público. El flujo es copiarlo a `shared/gaming/arte/` agregándolo a `shared/gaming/herramientas/preparar_arte.py` (listas `PERSONAJES` e `ICONOS`) y sumar sus cuadros a la tabla `FR` de `shared/gaming/motor.js`.

---

## 3. Elenco de personajes educativos (reutilizables entre asignaturas)

Son figuras genéricas que sirven en muchas guías. Ruta C de las instrucciones: base v3 desde texto a 96 px más 2 animaciones (`idle` 4 cuadros y `talk` 4 cuadros).

| Personaje | Sirve para | Prioridad |
|---|---|---|
| Rey o reina con corona y manto | Absolutismo, monarquías, Edad Media, cuentos | Alta |
| Noble con peluca empolvada | Antiguo Régimen, estamentos, siglo XVIII | Media |
| Clérigo u obispo | Estamentos, Edad Media, Reforma | Media |
| Campesino o campesina | Estamentos, economía, revoluciones | Alta |
| Burgués o comerciante | Revoluciones, comercio, economía | Media |
| Filósofo o filósofa ilustrada (pluma y libro) | Ilustración, Lenguaje, argumentación | Alta |
| Científica o científico con bata y lentes | Ciencias: experimentos, modelos, laboratorio | **Muy alta** |
| Explorador o exploradora | Geografía, descubrimientos, independencias | Media |
| Soldado de época (casaca) | Independencias, guerras | Baja |

**Costo:** unas 7 generaciones por personaje (base 3 + 2 animaciones de 2) → **~63** para los 9, o **~95** con reintentos. Se puede partir por los 4 de prioridad alta o muy alta: **~28 a 42**.

---

## 4. Jefes propios por asignatura

Ruta B o E (otra criatura con el estilo de Holy Knight, o un estado de una base de raza): base más 5 animaciones (`idle`, `attack`, `hit`, `death`, `taunt`).

| Jefe | Asignatura y unidades | Idea visual |
|---|---|---|
| El Rey Absoluto (de verdad) | Historia: Ilustración, Antiguo Régimen | Rey con armadura dorada, corona y cetro |
| El Virus Invasor | Ciencias: célula, cuerpo humano | Criatura esférica con espículas (como un virus) y tentáculos |
| El Elemental del Cortocircuito | Ciencias: electricidad | Figura hecha de cables y chispas |
| El Golem del Caos (materia) | Ciencias: química, materia | Golem de rocas y frascos rotos |
| La Esfinge de los Números | Matemáticas | Esfinge de piedra con símbolos matemáticos |
| El Devorador de Palabras | Lenguaje | Libro monstruo con dientes |
| El Guardián del Olvido | Comodín para cualquier repaso | Espectro con un reloj de arena |

**Costo:** ≈ 35 a 40 generaciones por jefe a 96 px (§5.3) → **~250** para los 7. **Recomendación:** primero el Virus Invasor y la Esfinge (para la próxima guía de Matemáticas): **~75**.

---

## 5. Animaciones nuevas para el elenco actual

| Personaje | Animaciones nuevas | Para qué | Costo aproximado |
|---|---|---|---|
| Kael | `talk` (4 cuadros), `point` (6), `victory` (8), `think` (4) | Diálogos de la portada, de las lecciones y del diploma | 2 + 2 + 3 + 2 = **9** |
| Renn | `talk`, `victory` | Invitado: presentar y celebrar | **5** |
| Karrgh | `talk`, `victory` (aullido) | Invitado: presentar y celebrar | **5** |
| Zayler | `talk_der`, `point_der` | Portada y explicaciones | **4** |
| 5 enemigos actuales | `taunt` (4 cuadros) | Burla del jefe cuando el jugador falla (hoy solo aparece el globo de texto) | 5 × 2 = **10** |

**Total: ~33 generaciones (~50 con reintentos).** Es el lote de mejor relación costo-efecto: los 4 personajes aparecen en todas las guías.

---

## 6. Retratos para los diálogos

Bustos de 96 px con `create_1_direction_object` en tamaño 86–128: 4 retratos por llamada, 10 generaciones por llamada.

| Personaje | Expresiones |
|---|---|
| Kael | normal, burlón, sorprendido, orgulloso |
| Zayler | normal, solemne, preocupado, triunfante |
| Renn | normal, serio |
| Karrgh | normal, aullando |

**Costo:** 12 retratos = 3 llamadas = **30 generaciones**.

**Beneficio:** en el teléfono los diálogos se leen mucho mejor con un rostro grande que con un sprite chico. Además, los retratos de 96 px quedan al mismo tamaño sin tener que escalar nada.

**Ojo:** el retrato antiguo de Kael traía un fondo de cuadros pintado dentro de la imagen. Hay que pedirlos sin fondo y revisarlos en la hoja de contacto.

---

## 7. Hoja de íconos de estudio e interfaz (32 px, 64 por llamada)

Es el ítem más barato del catálogo: **10 generaciones por 64 íconos**. Reemplazaría los emojis del motor y daría identidad visual a cada asignatura.

| Grupo | Íconos (64 casillas en total) |
|---|---|
| Interfaz del juego (12) | lección (pergamino), emparejar (cadenas), línea de tiempo (reloj de arena), clasificar (cofres), rotular (lupa), laboratorio (matraz), batalla (espadas), candado, llave, cofre abierto, trofeo, estrella |
| Estados y reacciones (8) | correcto (sello verde), incorrecto (sello rojo), pista (ampolleta), racha (llama), insignia, medalla, diploma, signo de exclamación |
| Ciencias (12) | microscopio, célula, ADN, átomo, matraz, imán, pila, ampolleta, rayo, planeta, termómetro, hoja verde |
| Historia y Geografía (12) | corona, pergamino con sello, pluma y tintero, balanza de la justicia, gorro frigio, fortaleza, mapa, brújula, globo terráqueo, barco de vela, columna griega, ancla |
| Matemáticas (10) | compás, regla, transportador, cubo, cilindro, pirámide, ábaco, calculadora, gráfico de barras, dado |
| Lenguaje e Inglés (10) | libro abierto, lupa sobre texto, globo de diálogo, máscara de teatro, megáfono, carta, diccionario, bandera, comillas, pluma |

**Costo: 10 generaciones** (más 10 si se rehace la hoja). **Es la primera recomendación.**

---

## 8. Lo que conviene dejar fuera de PixelLab

- **Esquemas para rotular (células, circuitos, átomos):** siguen en SVG dentro de `contenido.js`. Así las marcas quedan exactas, se escalan sin pixelarse, el motor dibuja los números y las líneas guía, y cambiarlos no cuesta generaciones.
- **Escenarios de 1200 × 480 (salas y portadas):** se generan con el mismo generador de imágenes con que se hicieron las salas actuales (ver `JuegoTactico/CREDITOS.md`). PixelLab sirve mejor para sprites y objetos que para fondos panorámicos. Para las guías faltan un laboratorio, una biblioteca o aula, un París revolucionario, un puerto colonial y una sala de matemáticas.
- **Efectos (chispas, golpes, auras):** con `vfx_workbench`, que es gratis (`JuegoTactico/17-efectos-visuales.md`).

---

## 9. Orden recomendado y presupuesto

| Lote | Contenido | Generaciones (con reintentos) | Cuándo |
|---|---|---|---|
| 1 | Hoja de íconos de estudio e interfaz (§7) | 10–20 | Ya: mejora todas las guías |
| 2 | Animaciones nuevas del elenco actual (§5) | ~33–50 | Ya: mejora todas las guías |
| 3 | Retratos para los diálogos (§6) | 30 | Antes de la tercera guía-juego |
| 4 | Científica, filósofa, rey y campesino (§3, prioridad alta) | ~28–42 | Con la próxima guía de Ciencias o Historia |
| 5 | Primeros jefes propios: Virus Invasor y Esfinge de los Números (§4) | ~75 | Con la guía de Matemáticas |
| 6 | Resto del elenco y de los jefes | ~200 | A medida que se necesiten |

**Lotes 1 a 3: ~73 a 100 generaciones** para un salto grande de calidad en todas las guías.
