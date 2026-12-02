# Ficha · Lote 1: hoja de íconos de estudio e interfaz

Ficha del 2026-12-02 para el lote 1 de `CATALOGO_PIXELLAB.md` (§7 y §9). **Pendiente del OK de Walther: todavía no se gasta nada.**

## 1. Resumen

| Campo | Valor |
|---|---|
| Nombre e id | Íconos de las guías-juego · `iconos_guias` (cada ícono: `ico_<nombre>`) |
| Herramienta | `create_1_direction_object(view="sidescroller", size=32)` con 64 `item_descriptions` |
| Costo | **10 generaciones** (una hoja de 64). Si la hoja sale mal, se rehace con otra redacción: **10–20** en total. Antes, `get_balance` y confirmar el precio con `search_help` |
| `style_images` (7, sin Kael, Renn ni Karrgh) | `cards/tool_scroll_thunder`, `cards/tool_scroll_fireball`, `cards/tool_potion_hp`, `cards/tool_potion_mp`, `cards/enemy_arsenal`, `iconos_supervivencia/iman`, `cards/vitalidad` (todos de 32 × 32; fijan el tamaño de salida) |
| `description` general | `fantasy RPG inventory icon, pixel art, single large object centered, dark colored outline, transparent background, no text, no letters, no numbers, no frame` |
| Para qué sirve | Reemplazar los emojis del motor (`shared/gaming/motor.js`) y de los apuntes de `contenido.js`, y dar a cada asignatura una paleta propia |
| Fuentes | Hoja y descartes en `JuegoTactico/arte_fuente/pixellab/iconos_guias/` (regla 6), con las descripciones en `prompts.json` |
| Destino | Los elegidos, a 32 × 32, en `shared/gaming/arte/iconos/ico_<nombre>.png` |

**Íconos que se reusan sin generar (regla 8):** `vitalidad` (vidas), `orbes_del_alba` (XP) y `iman` (imán, para Ciencias). Ya existen un reloj de arena y espadas cruzadas, pero tienen la paleta de combate (veneno y Caos). Como la hoja cuesta lo mismo con 64 casillas, conviene rehacerlos en la paleta de la interfaz.

## 2. Paletas por grupo

Cada descripción empieza con la paleta de su grupo (§8.1), para que la asignatura se reconozca por el color:

| Grupo | Paleta inicial |
|---|---|
| Interfaz | `warm gold and parchment` |
| Estados | Color propio de cada estado (verde, rojo, ámbar o gris) |
| Ciencias | `teal and lime green` |
| Historia y Geografía | `crimson and gold` |
| Matemáticas | `royal blue and silver` |
| Lenguaje e Inglés | `violet and cream` |

## 3. Las 64 casillas

Respecto del catálogo, se ajustó la lista a lo que el motor usa hoy: se agregaron apuntes, portal, editar, sonido, interruptor, derrota y los íconos de los apuntes de Historia y de Ciencias. Se quitaron los duplicados (ampolleta, matraz y pluma aparecían dos veces) y se dejaron para un segundo lote brújula, barco, columna, ancla, planeta, rayo, cilindro, calculadora y dado.

### Interfaz y navegación (20)

| # | id | Reemplaza | Descripción para PixelLab |
|---|---|---|---|
| 1 | `ico_leccion` | 📜 lección | warm gold and parchment, rolled parchment scroll tied with a ribbon |
| 2 | `ico_emparejar` | 🔗 emparejar | warm gold and parchment, two thick chain links joined together |
| 3 | `ico_ordenar` | ⏳ línea de tiempo | warm gold and parchment, wooden hourglass with golden sand falling |
| 4 | `ico_clasificar` | 🗂️ clasificar | warm gold and parchment, two small closed chests side by side, one wooden and one iron |
| 5 | `ico_rotular` | 🔬 rotular | warm gold and parchment, magnifying glass over a paper tag label with a string |
| 6 | `ico_circuito` | 💡 circuito | warm gold and parchment, glowing glass light bulb with a brass base |
| 7 | `ico_jefe` | ⚔️ batalla | warm gold and parchment, two steel swords crossed with gold hilts |
| 8 | `ico_candado` | 🔒 bloqueado | warm gold and parchment, closed heavy iron padlock with a keyhole |
| 9 | `ico_llave` | (desbloquear mundo) | warm gold and parchment, ornate golden key, diagonal |
| 10 | `ico_cofre` | (recompensa) | warm gold and parchment, open treasure chest with golden glow inside |
| 11 | `ico_trofeo` | 🏆 diploma y victoria | warm gold and parchment, golden trophy cup with two handles on a base |
| 12 | `ico_estrella` | (puntaje) | warm gold and parchment, shining five-pointed golden star |
| 13 | `ico_mapa` | 🗺️ mapa | warm gold and parchment, unfolded parchment map with a red dotted route |
| 14 | `ico_apuntes` | 📒 apuntes | warm gold and parchment, closed leather notebook with a red bookmark ribbon |
| 15 | `ico_portal` | 🏠 portal | warm gold and parchment, small stone cottage with a wooden door and red roof |
| 16 | `ico_jugador` | 🎮 jugador | warm gold and parchment, round wooden shield with a golden star emblem |
| 17 | `ico_editar` | ✏️ cambiar nick | warm gold and parchment, wooden pencil, diagonal, sharpened tip |
| 18 | `ico_sonido` | 🔊 sonido | warm gold and parchment, brass horn loudspeaker with three sound waves |
| 19 | `ico_silencio` | 🔇 silencio | warm gold and parchment, brass horn loudspeaker crossed by a red slash |
| 20 | `ico_interruptor` | 🔌 interruptor | warm gold and parchment, knife switch lever on a small wooden board |

### Estados y reacciones (9)

| # | id | Reemplaza | Descripción para PixelLab |
|---|---|---|---|
| 21 | `ico_correcto` | ✅ ✓ correcto | bright green wax seal with a check mark |
| 22 | `ico_incorrecto` | ❌ ✗ incorrecto | dark red wax seal with an X mark |
| 23 | `ico_pista` | (pista) | amber small glowing lantern with a candle inside |
| 24 | `ico_racha` | (racha) | orange and yellow tall flame |
| 25 | `ico_insignia` | (insignia) | silver and blue shield badge with a ribbon below |
| 26 | `ico_medalla` | (medalla) | gold medal hanging from a red ribbon |
| 27 | `ico_diploma` | (diploma) | cream diploma rolled with a red ribbon and a gold seal |
| 28 | `ico_alerta` | ⚠️ alerta | yellow warning triangle with a black exclamation mark |
| 29 | `ico_derrota` | 💀 sin vidas | grey cracked broken heart |

### Ciencias (10)

| # | id | Uso | Descripción para PixelLab |
|---|---|---|---|
| 30 | `ico_microscopio` | laboratorio | teal and lime green, brass microscope |
| 31 | `ico_celula` | célula | teal and lime green, round cell with a dark nucleus and small organelles |
| 32 | `ico_adn` | 🧬 unidad genética | teal and lime green, DNA double helix, vertical |
| 33 | `ico_atomo` | materia | teal and lime green, atom with three orbits and a glowing nucleus |
| 34 | `ico_matraz` | química | teal and lime green, round glass flask with bubbling green liquid |
| 35 | `ico_pila` | electricidad | teal and lime green, cylindrical battery with a copper top |
| 36 | `ico_termometro` | calor y temperatura | teal and lime green, glass thermometer with red liquid |
| 37 | `ico_brote` | 🌱 unidad de origen | teal and lime green, small green sprout with two leaves in soil |
| 38 | `ico_engranaje` | ⚙️ unidad funcional | teal and lime green, metal gear wheel |
| 39 | `ico_ladrillos` | 🧱 unidad estructural | teal and lime green, small stack of square building blocks |

(El imán ya existe: `iconos_supervivencia/iman`.)

### Historia y Geografía (11)

| # | id | Uso | Descripción para PixelLab |
|---|---|---|---|
| 40 | `ico_corona` | 👑 política, monarquía | crimson and gold, royal golden crown with red gems |
| 41 | `ico_decreto` | leyes, constituciones | crimson and gold, unrolled parchment with a red wax seal at the bottom |
| 42 | `ico_tintero` | Ilustración, escritos | crimson and gold, feather quill standing in an ink pot |
| 43 | `ico_balanza` | ⚖️ igualdad, justicia | crimson and gold, golden balance scale with two pans |
| 44 | `ico_gorro_frigio` | revoluciones | crimson and gold, red Phrygian cap with a small rosette |
| 45 | `ico_castillo` | 🏰 sociedad, estamentos | crimson and gold, stone castle tower with a red flag |
| 46 | `ico_trigo` | 🌾 economía agraria | crimson and gold, bundle of golden wheat tied with a red cord |
| 47 | `ico_paloma` | 🕊️ libertad | crimson and gold, white dove with open wings |
| 48 | `ico_urna` | 🗳️ soberanía popular | crimson and gold, wooden ballot box with a paper going into the slot |
| 49 | `ico_lampara` | 🧠 razón | crimson and gold, lit brass oil lamp with a bright flame |
| 50 | `ico_globo` | Geografía | crimson and gold, world globe on a wooden stand |

### Matemáticas (7)

| # | id | Uso | Descripción para PixelLab |
|---|---|---|---|
| 51 | `ico_compas` | geometría | royal blue and silver, drawing compass, open legs |
| 52 | `ico_escuadra` | medición | royal blue and silver, ruler and set square crossed |
| 53 | `ico_transportador` | ángulos | royal blue and silver, half-circle protractor |
| 54 | `ico_cubo` | cuerpos geométricos | royal blue and silver, solid cube in three-quarter view |
| 55 | `ico_piramide` | cuerpos geométricos | royal blue and silver, square stone pyramid |
| 56 | `ico_abaco` | números y operaciones | royal blue and silver, wooden abacus with colored beads |
| 57 | `ico_grafico` | datos y estadística | royal blue and silver, bar chart with four rising bars |

### Lenguaje e Inglés (7)

| # | id | Uso | Descripción para PixelLab |
|---|---|---|---|
| 58 | `ico_libro` | lectura | violet and cream, open book with visible pages |
| 59 | `ico_dialogo` | diálogo, oralidad | violet and cream, speech bubble with three dots |
| 60 | `ico_teatro` | género dramático | violet and cream, two theater masks, one smiling and one sad |
| 61 | `ico_megafono` | texto argumentativo, medios | violet and cream, megaphone, diagonal |
| 62 | `ico_carta` | textos no literarios | violet and cream, sealed envelope with a wax seal |
| 63 | `ico_comillas` | citas | violet and cream, large curly quotation marks |
| 64 | `ico_bandera` | Inglés | violet and cream, waving flag on a pole |

## 4. Revisión antes de elegir

- [ ] Un solo objeto por casilla, centrado, sin texto, sin marco y con el fondo transparente.
- [ ] Se lee en escala de grises sobre el fondo oscuro del motor. Hay que distinguir por la forma los pares parecidos: lección, decreto y diploma; candado y llave; cofre y clasificar; sonido y silencio.
- [ ] Cada grupo mantiene su paleta.
- [ ] Ningún objeto toca el borde del lienzo de 32 px (el motor le pone un halo).
- [ ] Las casillas que salgan mal se anotan y se rehacen solo si son de la interfaz (1–29). Las de las asignaturas pueden esperar al segundo lote.

## 5. Después del OK (otro paso, sin gastar)

1. Elegir con `select_object_frames`, descargar con `curl` (§6.1) y guardar la hoja de contacto hecha con `pixelart_workbench`.
2. Copiar los elegidos a `shared/gaming/arte/iconos/`.
3. En `motor.js`, cambiar el mapa `ICONO` (línea 162) y los botones y mensajes por `<img>`. Dibujarlos a 32 o a 64 px con `image-rendering: pixelated`, nunca a escalas no enteras. Mantener el texto alternativo y subir el `?v=N` de `motor.js` y `motor.css` en las dos guías-juego.
4. Cambiar los emojis de los apuntes en los `contenido.js` de Historia y de Ciencias.
