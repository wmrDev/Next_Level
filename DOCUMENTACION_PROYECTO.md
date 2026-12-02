# Documentación del Proyecto — Guías de Estudio Dinámicas

> Documento de referencia técnica y de diseño. Objetivo: dejar registrado el estado actual del sitio (estructura, estilos, paletas y arquitectura de las guías) para poder auditarlo y priorizar mejoras a futuro.

**Repositorio:** https://github.com/wmrDev/Next_Level
**Hosting:** GitHub Pages (rama `main`, carpeta raíz `/`)
**Última actualización de este documento:** La guía "Los 23 patrones de diseño (GoF)" (§6.8) se reestructuró para que cada patrón sea su propio bloque/página (31 bloques en total) en vez de compartir un bloque por categoría, y se agregó `DATA.catalogMenu` al motor — un botón fijo en el header (reemplaza el indicador de fase/minutos) que vuelve al menú del catálogo desde cualquier patrón. `shared/engine.js` bumped a `?v=10`; `shared/engine.css` sigue en `?v=10`; `shared/universidad-manifest.js` en `?v=5`.

> Ver también [`PROPUESTA_REDISENO.md`](PROPUESTA_REDISENO.md): auditoría, justificación pedagógica y roadmap que originó esta arquitectura.

---

## 1. Estructura de carpetas

```
guias-estudio/
├── index.html                              # Landing principal (data-driven, ver §2)
├── shared/
│   ├── engine.css                          # Tokens + componentes UI comunes a toda guía
│   ├── engine.js                           # Motor genérico: fases, puntaje, persistencia
│   └── guides-manifest.js                  # Índice central de guías (ver §2.5)
├── lenguaje/
│   ├── guia1-mapa-relojero/                # Narrativo · Misterio
│   │   ├── index.html                      # Loader mínimo (~10 líneas)
│   │   └── data.js                         # Contenido puro del bloque
│   ├── guia2-pulpo-inteligencia/           # Científico / Divulgativo
│   └── guia3-tesla-visionario/             # Biográfico / Histórico
├── ingles/
│   └── unidad2-countries-cultures/         # Ya migrada al motor común (ver §5)
├── historia/
│   ├── guia1-ilustracion-antiguo-regimen/  # Unidad 3, OA14 (1 de 7 guías del plan, ver §6.3)
│   ├── guia2-revoluciones-eeuu-francia/    # Unidad 3, OA15 (2 de 7)
│   ├── guia3-declaracion-derechos/         # Unidad 3, OA18 (3 de 7) — estrena source-compare
│   └── guia4-independencia-america/        # Unidad 3, OA16 parte América (4 de 7)
├── ciencias/
│   ├── guia1-cargas-electricas/            # Unidad 3, OA8 (1 de 8 guías del plan, ver §6.4)
│   ├── guia2-generacion-electrica/         # Unidad 3, OA9 (2 de 8)
│   ├── guia3-circuitos-serie-paralelo/     # Unidad 3, OA10 (3 de 8)
│   ├── guia4-calor-temperatura/            # Unidad 3, OA11 (4 de 8) — completa la Unidad 3
│   └── repaso1-teoria-celular/             # Repaso Unidad 2/OA1, 60 min (ver §6.6)
├── matematicas/
│   ├── guia1-area-volumen-prismas-cilindros/  # Unidad 3, OA11 (1 de 7 guías del plan, ver §6.5)
│   ├── guia2-teorema-pitagoras/            # Unidad 3, OA12 (2 de 7)
│   ├── guia3-traslaciones-rotaciones-reflexiones/  # Unidad 3, OA13 (3 de 7)
│   ├── guia4-componiendo-transformaciones/ # Unidad 3, OA14 (4 de 7) — completa la Unidad 3
│   ├── repaso1-operatoria-algebraica/      # Repaso Unidad 2/OA6, 60 min (ver §6.6)
│   └── repaso2-factorizacion-algebraica/   # Repaso Unidad 2/OA6, 60 min (ver §6.6)
├── universidad/                             # Portal separado — ver §2 bis
│   ├── index.html                          # Landing propio (mismo Design System, manifest distinto)
│   └── ingenieria-software/
│       ├── guia1-ciclos-de-vida/           # Unidad 1, Módulo 2 (1 de 3 guías del plan, ver §6.7)
│       ├── guia2-examen-ciclos-de-vida/    # Examen de práctica, 40 preguntas (2 de 3)
│       ├── guia3-pauta-ciclos-de-vida/     # Pauta de respuestas, 40 preguntas (3 de 3) — completa el plan
│       └── guia4-patrones-diseno/          # Unidad 2, Módulo 1 — catálogo de los 23 patrones GoF (ver §6.8)
└── assets/                                 # Carpeta creada, actualmente vacía
```

No existe build system (no hay `npm`, `package.json`, bundlers ni preprocesadores). El motor (`shared/engine.css` + `engine.js`) se referencia con rutas relativas normales (`<link>`/`<script src>`), sin CDNs ni dependencias externas — sigue funcionando 100% offline y en GitHub Pages sin ningún paso de compilación.

**Cada guía es ahora un archivo de datos, no una aplicación completa.** Antes cada guía duplicaba ~700 líneas de CSS/JS; ahora un `index.html` de guía se ve así:

```html
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>...</title>
<link rel="stylesheet" href="../../shared/engine.css?v=2">
<div id="app"></div>
<script src="../../shared/engine.js?v=2"></script>
<script src="./data.js"></script>
<script>Engine.init(GUIDE_DATA);</script>
```

Todo lo específico de la guía vive en `data.js` como un objeto `GUIDE_DATA` (ver §3.2). El `?v=N` en `engine.css`/`engine.js` es un cache-buster manual: como no hay build system, los navegadores pueden cachear agresivamente estos archivos por ruta; al cambiar el motor de forma visible, se sube el número de versión en **todas** las guías existentes para forzar la recarga. `index.html` aplica el mismo cache-buster a `shared/guides-manifest.js?v=N` — si una guía nueva no aparece en el landing tras agregarla al manifest, subir ese número es la primera causa a revisar.

---

## 2. Landing principal (`index.html`)

### 2.1 Filosofía de diseño
Tema oscuro fijo (no depende de `prefers-color-scheme`), inspirado en aplicaciones como Notion/Discord/GitHub. No tiene modo claro. Comparte exactamente la misma escala neutra y paleta por materia que las guías (ver §3.6) — landing y guías son, visualmente, la misma plataforma.

### 2.2 Tokens de color (variables CSS en `:root`, alineados con `shared/engine.css`)

**Superficies neutras:**
| Variable | Valor | Uso |
|---|---|---|
| `--bg` | `#0E1013` | Fondo general de la página |
| `--bg-soft` / `--surface` | `#16181D` | Fondo de tarjetas y elementos internos |
| `--surface-hover` | `#22252D` | Hover de tarjeta/enlace |
| `--ink` | `#EDEEF1` | Texto principal |
| `--ink-mid` | `#AEB2BC` | Texto secundario |
| `--ink-muted` | `#787E8A` | Texto terciario / metadatos |
| `--border` / `--border-soft` | `#2A2E37` | Bordes |
| `--focus-ring` | `#3AA3E0` | Anillo de foco (mismo azul "info" del sistema de roles, ver §3.6) |

**Paleta por materia** (variables reutilizables en toda la interfaz, y espejadas en `shared/engine.css` vía `[data-subject="..."]` para que cada guía adopte el color de su materia):
| Variable | Valor | Materia |
|---|---|---|
| `--subject-language` | `#DC2626` | Lenguaje (rojo) |
| `--subject-english` | `#EC4899` | Inglés (rosa) |
| `--subject-history` | `#F59E0B` | Historia (ámbar) |
| `--subject-science` | `#10B981` | Ciencias (verde) |
| `--subject-math` | `#3B82F6` | Matemáticas (azul) |

Cada tarjeta de materia setea `--cat-color` inline y el CSS deriva tintes con `color-mix()` para: borde superior, icono, badge, hover del enlace y flecha. **Estos valores son intencionalmente idénticos a los `--accent` de `shared/engine.css`** (ver §3.6) — antes del Design System, landing y guías usaban tonos de materia ligeramente distintos entre sí (ej. Lenguaje `#EF4444` en landing vs `#DC2626` en las guías); ahora es un solo valor por materia en toda la plataforma.

### 2.3 Iconografía
Iconos SVG inline estilo **Lucide** (stroke `2px`, `round`, viewBox `24×24`). Iconos actuales: `BookOpen` (Lenguaje), `Languages` (Inglés), `Landmark` (Historia), `FlaskConical` (Ciencias), `Calculator` (Matemáticas).

### 2.4 Layout y responsive
- Grid `repeat(auto-fill, minmax(300px, 1fr))`, 1 columna bajo 600px.
- Hero con título en gradiente multicolor que recorre las 5 paletas de materia.
- Animación de entrada de tarjetas escalonada; respeta `prefers-reduced-motion`.
- Objetivos táctiles ≥44px de alto en enlaces de guía; `:focus-visible` en todo elemento interactivo.

### 2.5 Landing data-driven (`shared/guides-manifest.js`)
El landing ya **no tiene las tarjetas hardcodeadas**. `index.html` carga `shared/guides-manifest.js` — un array `[{id, subject, title, genre, file, minutes}]` — y renderiza las 5 tarjetas de materia dinámicamente vía JS (`renderGrid()`), filtrando el manifest por `subject`. Agregar una guía nueva es: crear su carpeta (`index.html` + `data.js`) y agregar una entrada al manifest. El landing nunca más necesita editarse a mano para esto.

**Materias desplegables y sección «Guías Gaming» (2026-12):** cada tarjeta de materia es un acordeón (botón con `aria-expanded`): todas parten cerradas, solo una queda abierta a la vez y la última abierta se recuerda en `localStorage` (`portal-colegio:materia-abierta`; en Universidad, `portal-universidad:ramo-abierto`, mismo comportamiento). Las guías con `formato: 'gaming'` en el manifest (ver §6.9) no aparecen en su materia: se muestran en una sección propia «🎮 Guías Gaming» sobre las materias, como tarjetas con portada (`portada`), sprite animado (`sprite: {src, cuadros}`), materia, `temas`, `sesiones` y botón «Jugar ▶».

### 2.6 Progreso y gamificación en el landing
El landing lee `localStorage` (claves `progreso_<id>`, escritas por el motor al completar una guía — ver §3.5) para:
- Mostrar un chip `✓ NN%` junto a cada guía ya completada.
- Mostrar una fila de insignias globales (`renderStats()`): racha de guías completadas (`🔥`), constancia (`📚`, ≥3 guías) y dominio alto (`🏆`, alguna guía ≥85%). Solo aparece si hay al menos una guía completada.

---

## 2 bis. Portal Universidad (`universidad/index.html`) — segundo landing, separado

A pedido del usuario, las guías de sus cursos universitarios se mantienen **completamente separadas** de las guías escolares de sus hermanos, en un segundo landing independiente:

- **`universidad/index.html`** — landing propio, casi idéntico en estructura y CSS a `index.html` de la raíz (mismo Design System: mismos tokens neutros, mismo patrón de tarjetas/lista de guías), pero:
  - Lee `shared/universidad-manifest.js` (array `UNIVERSIDAD_MANIFEST`) en vez de `shared/guides-manifest.js`. Mismo esquema de entrada `{id, subject, title, genre, track, unit, file, minutes}`, pero con rutas `file` relativas a `universidad/index.html`, no a la raíz del sitio.
  - Renderiza un array `COURSES` (en vez de `SUBJECTS`) — cada "ramo" universitario es una tarjeta, igual que cada "materia" escolar en el landing principal. Agregar un ramo nuevo = agregar su ícono/color en `COURSES` (dentro de `universidad/index.html`) + agregar sus guías al manifest.
  - Hero, textos y color de acento propios (índigo `#6366F1`, variable `--subject-isw`) para distinguirlo visualmente del landing escolar.
- **Navegación entre portales:** un enlace `🎓 Universidad →` en la esquina superior derecha del landing raíz lleva a `universidad/index.html`; un enlace `← Volver a Colegio` en la esquina superior izquierda de ese landing regresa a la raíz (`../index.html`).
- **Convención de carpetas:** las guías universitarias siguen viviendo 2 niveles bajo su propio landing local — `universidad/<ramo>/<guia>/index.html` (3 niveles desde la raíz del repo). Esto es compatible sin cambios con el motor: `MENU_URL='../../index.html'`, hardcodeado en `shared/engine.js` (ver §3, "Volver al Menú"), sube 2 niveles desde la carpeta de la guía y por lo tanto resuelve automáticamente a `universidad/index.html` — el botón "Volver al Menú" de una guía universitaria regresa correctamente al portal de Universidad, no al de Colegio, sin necesidad de tocar el motor.
- **Acento de materia:** nuevo bloque `[data-subject="ingenieria-software"]` en `shared/engine.css` (índigo), siguiendo el mismo patrón que los 5 acentos escolares (ver §3.6).
- **Primer ramo:** Ingeniería de Software (`universidad/ingenieria-software/`), sin guías construidas todavía — el manifest está vacío con un ejemplo comentado de cómo agregar la primera.
- **Progreso y gamificación:** funcionan igual que en el landing escolar, pero de forma independiente — `renderStats()` en `universidad/index.html` solo cuenta guías de `UNIVERSIDAD_MANIFEST`, por lo que la racha/constancia universitaria no se mezcla con la del colegio (aunque técnicamente comparten el mismo `localStorage` del navegador, ya que las claves `progreso_<id>` usan el `id` de cada guía, que es único por diseño).

---

## 3. Motor común (`shared/engine.css` + `shared/engine.js`)

### 3.1 Filosofía
Una sola implementación del "motor" de guía (header, fases, quiz, drag & drop, reporte, persistencia) compartida por **todas** las materias. Cada materia adopta su color vía `[data-subject="lenguaje|ingles|historia|ciencias|matematicas"]` en `engine.css` (tokens `--accent*` redefinidos por materia). El motor es agnóstico de contenido: todo lo específico de una guía vive en su `data.js`.

### 3.2 Modelo de datos de una guía
```js
const GUIDE_DATA = {
  id, subject, subjectLabel, subjectIcon, title, examRef, nextGuideHint,
  blocks: [ {type:'hook'|'goal'|'teach'|'guided-practice'|'quiz'|'open'|
                  'dnd-sequence'|'dnd-classify'|'match-pairs'|'error-spot'|
                  'flip-cards'|'challenge'|'reflect'|'report', ...} ]
}
```
`Engine.init(GUIDE_DATA)` arranca una máquina de estados simple sobre el array `blocks`: cada bloque se dibuja en `#app`, el header sticky (`.g-header`) muestra un punto de progreso por bloque, el nombre de la fase actual, el tiempo total estimado (`~NN min`, suma de `minutes` de todos los bloques) y un enlace **"🏠 NextLevel · Volver al Menú"** (`../../index.html`, asumiendo la convención de 2 niveles de profundidad `<materia>/<guia>/index.html`) para que el estudiante nunca quede "atrapado" dentro de una guía — visible en todo momento, no solo en el informe final. El mismo enlace se repite como botón junto a "Reiniciar guía" en la pantalla de informe.

### 3.3 Los 8 momentos pedagógicos (reemplaza las 9 "fases" originales)
El flujo ya no es una secuencia fija de nombres de fase, sino tipos de bloque que se combinan libremente por guía, siguiendo el modelo de 8 momentos de `PROPUESTA_REDISENO.md` (Parte 6):

| Tipo de bloque | Función pedagógica |
|---|---|
| `hook` | Enganche: activa conocimientos previos, genera curiosidad. Incluye botón "ver reflexión" opcional. |
| `goal` | Objetivo de la sesión: transparencia metacognitiva ("hoy vas a aprender a..."). |
| `teach` | Enseñanza: lectura o explicación. Si declara `vocab`, el vocabulario se refuerza **inmediatamente después de leer**, antes de cualquier evaluación (corrige el defecto del diseño original, donde el vocabulario aparecía al final). |
| `guided-practice` | Práctica con apoyo: preguntas de opción múltiple con **pista opcional** por pregunta (`hint`), feedback siempre explicado. |
| `quiz` | Práctica independiente: mismo motor que `guided-practice` pero sin pistas — mide dominio real. |
| `open` | Pregunta abierta con respuesta modelo revelable + autoevaluación del estudiante (Muy completa / Parcial / Me faltó argumentar). Soporta un `calloutTitle`/`calloutText` opcional (usado para la ironía en la Guía 3 de Lenguaje). |
| `dnd-sequence` | Ordenar elementos (línea de tiempo, secuencia de eventos). Drag & drop **o** clic-seleccionar + clic-colocar (alternativa táctil obligatoria). |
| `dnd-classify` | Clasificar elementos en 2 columnas (ej. idea principal / secundaria). Mismo mecanismo de arrastre + alternativa de clic. |
| `match-pairs` | 🆕 Emparejar (causa-efecto, término-definición): clic en un ítem izquierdo y su pareja derecha; par incorrecto destella en rojo y se libera, contabiliza como error. |
| `error-spot` | 🆕 Detectar el error: se listan líneas/afirmaciones, una es falsa; el estudiante hace clic en la que cree incorrecta. |
| `flip-cards` | 🆕 Tarjetas de volteo (`.flip-outer`/`.flip-inner`, transform 3D) para vocabulario o repaso rápido — **sin puntaje**, es una actividad de exposición libre. |
| `source-analysis` | 🆕🏛️ Análisis de una fuente histórica: tarjeta `.source-card` (tipo, autor, año, cita) seguida de preguntas de opción múltiple sin pistas y una pregunta abierta con respuesta modelo. Flujo interno de 3 etapas (`source` → `mc` → `open`) dentro de un solo bloque. |
| `source-compare` | 🆕🏛️ Igual que `source-analysis` pero con **dos fuentes lado a lado** (`.source-grid`), pensado para comparar perspectivas o documentos (ej. dos declaraciones de derechos). Mismo flujo interno y mismo `skillTag: 'analisis-fuentes'`. |
| `challenge` | Desafío de pensamiento/creación: escritura abierta + ejemplo modelo, sin autoevaluación forzosa. |
| `reflect` | Auto-reflexión de cierre (1–2 preguntas libres) antes del informe — metacognición barata de implementar, alto valor pedagógico. |
| `report` | Informe final (ver §3.4). |

### 3.4 Sistema de puntaje y reporte (`computeReport()`)
El puntaje ya no es un total plano: se agrega **por `skillTag`** (ej. `literal`, `inferencial`, `vocabulario`, `organizacion`, `argumentacion`, `critica`, o un tag propio de materia como `gramatica`). Reglas de puntaje por tipo de bloque:
- `guided-practice` / `quiz`: 2 pts por pregunta correcta.
- `teach` con `vocab`: 1 pt por palabra acertada al primer intento.
- `open`: 2 / 1 / 0 pts según autoevaluación del estudiante.
- `dnd-sequence` / `dnd-classify` / `match-pairs`: 4 pts si queda perfecto, 2 pts si supera un umbral parcial, 0 si no.
- `error-spot`: 4 pts si acierta la línea errónea al primer intento, 0 si no.
- `source-analysis` / `source-compare`: 2 pts por pregunta de opción múltiple correcta + 2/1/0 pts por la pregunta abierta según autoevaluación (mismo criterio que `open`).
- `flip-cards`: no puntúa (actividad de repaso, no de evaluación).

El informe final (`report`) muestra: anillo de progreso animado (SVG), **barras de dominio por habilidad** (una por `skillTag`, no solo un % global), nivel estimado (`Avanzado/Intermedio alto/Intermedio/En desarrollo`), fortalezas (`≥70%`) y áreas a trabajar (`<70%`), recomendación para la siguiente guía (`nextGuideHint`), y la fila de insignias de gamificación (ver §3.5).

### 3.5 Persistencia y gamificación (`localStorage`)
Al llegar al bloque `report`, el motor guarda automáticamente:
```
key:   progreso_<GUIDE_DATA.id>
value: { completado, total, max, pct, skills:{tag:pct,...}, time:{totalReal,totalExpected}, fecha }
```
`Engine.globalStats()` recorre todas las claves `progreso_*` de este navegador para calcular: guías completadas en total y mejor puntaje histórico — usado tanto en el informe de cada guía como en el landing (§2.6) para las insignias. **No hay backend**: todo el seguimiento vive en el navegador del estudiante; cambiar de dispositivo o borrar datos del sitio reinicia el progreso.

**Cronómetro por sección (informativo para padres).** El motor mide, en milisegundos reales, cuánto tiempo pasa el estudiante en cada bloque (`trackEnter()` se llama al inicio de cada `render()`, acumulando el tiempo del bloque anterior cuando `blockIndex` cambia). El conteo **se pausa automáticamente** cuando la pestaña pierde el foco (`document.visibilitychange` / `document.hidden`), para que el dato no se infle si el estudiante deja la guía abierta de fondo — sin esto, el tiempo total no sería confiable. El informe final agrega una sección "⏱️ Tiempo de dedicación" que compara, bloque por bloque, el tiempo real contra el `minutes` estimado de cada uno, marcando en ámbar (⚡) cualquier bloque de ≥2 min esperados donde el tiempo real fue menor al 35% de lo esperado — la señal que permite a un padre notar si el estudiante "solo dio clic a Continuar" sin leer. El detalle completo (`time.totalReal` / `time.totalExpected`) también queda en `localStorage` junto al resto del progreso.

### 3.6 Design System — roles de color (reemplaza la paleta "teñida" original)
Antes de esta versión, cada guía redefinía `--bg`/`--surface`/`--border`/`--ink*` completos por materia (ej. Lenguaje usaba tonos rojizos hasta en el fondo de página), lo que producía exceso de color dominante y poca jerarquía visual. El sistema actual separa dos capas de tokens en `shared/engine.css`, que **nunca se mezclan**:

**a) Neutros — fijos, iguales en las 5 materias:**
`--n-bg`, `--n-surface`, `--n-surface-2`, `--n-surface-hover`, `--n-border`, `--n-border-strong`, `--n-text`, `--n-text-2`, `--n-text-3`. Definen fondo, tarjetas, paneles internos e inputs. Con tema oscuro/claro vía `prefers-color-scheme` + overrides `[data-theme]`, igual que antes.

**b) Acento de materia — el único color que cambia con `[data-subject]`:**
`--accent`, `--accent-hover`, `--accent-soft`, `--accent-border`, `--accent-text`. Se aplican **solo** a: header (`.g-header`), botón primario (`.btn-p`), barra de progreso (`.qz-bar`, `.skill-bar-fill`, `.ring-fill`), badges ganados (`.badge.earned`), tarjetas de vocabulario/D&D y enlaces/íconos activos. Nunca al fondo de página ni al texto general.

**c) Semánticos — fijos, independientes de la materia:**
| Rol | Variables | Uso |
|---|---|---|
| Éxito | `--success`, `--success-bg`, `--success-text` (verde) | Respuesta correcta, logro |
| Error | `--error`, `--error-bg`, `--error-text` (rojo carmesí) | Respuesta incorrecta |
| Advertencia | `--warning`, `--warning-bg`, `--warning-text` (ámbar) | Pistas, avisos, racha |
| Info | `--info`, `--info-bg`, `--info-text` (celeste) | Callouts neutrales (ej. caja de ironía), foco de teclado |

Nota de diseño: en Lenguaje el acento es rojo y el error semántico también es rojo (`--error: #E5484D` vs `--accent: #DC2626` de Lenguaje). Se distinguen por tono y, sobre todo, **nunca dependen solo del color** — todo estado correcto/incorrecto va siempre acompañado de ✅/❌ y texto explicativo, cumpliendo el criterio de accesibilidad de no transmitir información únicamente por color.

**Escalas de soporte** (también en `shared/engine.css`): espaciado en base 4px (`--sp-1` a `--sp-8`: 4/8/12/16/24/32/48/64px), radios (`--r-sm 6px`, `--r-md 10px`, `--r-lg 14px`, `--r-full` píldora) y elevación de 2 niveles (`--shadow-sm` tarjeta en reposo, `--shadow-md` hover/modal — nunca más de 2 simultáneos en pantalla).

Este sistema está documentado en detalle, con la auditoría de problemas visuales que lo motivó (jerarquía, contraste, fatiga visual en sesiones de 45 min), en el plan de rediseño aprobado — ver historial de la conversación del proyecto.

### 3.7 Panel de referencia (fórmulas), para guías de repaso intensivo
Pensado para guías de repaso pre-prueba con muchos ejercicios (ver §6.6), donde el estudiante puede necesitar revisar una fórmula exacta a mitad de un ejercicio sin perder su respuesta ni su lugar en la secuencia.

**Cómo se declara:** cualquier `GUIDE_DATA` puede incluir un campo opcional `reference: { title, html }` con contenido informativo (fórmulas, reglas), fuera del array `blocks`. Si el campo no existe, no aparece ningún botón — el resto de las guías no se ven afectadas.

**Cómo funciona técnicamente:** a diferencia de los bloques normales, el panel de referencia **vive fuera de `#app`**, como un `<div id="ref-overlay">` propio, creado una sola vez en `Engine.init()` y apendeado a `document.body`. Se muestra/oculta con una clase `.open` (`transform: translateY()`), sin tocar `blockIndex` ni `blockState` en ningún momento. Esto significa que abrir y cerrar el panel **no dispara `render()`** del bloque activo: el estudiante vuelve exactamente al ejercicio y a la respuesta donde estaba, sin ningún manejo especial de estado necesario.

**Botones involucrados:** un botón `📖 Fórmulas` en el header (`renderHeader()`, junto a "Volver al Menú", solo visible si `DATA.reference` existe) que llama a `Engine._toggleReference()`; y un botón `← Volver a los ejercicios` dentro del propio panel, que llama a la misma función para cerrarlo.

**Uso del contenido:** el `html` del panel usa una clase `.formula` (fondo `--n-surface-2`, fuente monoespaciada, `tabular-nums`) para las fórmulas, y `<h3>` para separar secciones temáticas. Ver `matematicas/repaso1-operatoria-algebraica/data.js` y `matematicas/repaso2-factorizacion-algebraica/data.js` como referencia de uso.

### 3.8 Bug corregido: contenido pegado a la izquierda en pantallas anchas
**Síntoma:** en monitores anchos, el contenido de cada bloque (card, texto de `teach`, etc.) aparecía pegado al borde izquierdo de la pantalla, dejando todo el lado derecho vacío — reportado por el usuario con una captura de pantalla de la guía de pauta de Ingeniería de Software, pero el bug afectaba a **todas las guías del sitio** por igual, ya que está en el motor compartido.

**Causa raíz:** `shared/engine.css` ya definía una clase `.wrap{max-width:740px;margin:0 auto;...}` pensada exactamente para centrar el contenido de cada bloque, pero **nunca se aplicaba en el HTML** — `render()` en `engine.js` insertaba el `.card` de cada bloque directamente en `#app`, sin ningún contenedor centrador. Como `.card` no tiene su propio `max-width`, en pantallas angostas (como las usadas durante todo el desarrollo y pruebas de este proyecto) el problema era invisible; solo se manifestaba en monitores anchos. Adicionalmente, `.rtext` (el cuadro de texto de los bloques `teach`) tenía `max-width:65ch` sin `margin:auto`, agravando el desplazamiento hacia la izquierda dentro del texto de lectura.

**Corrección:** en `render()` (engine.js), el contenido de cada bloque ahora se envuelve en `<div class="wrap">...</div>` antes de insertarse en `#app`; y `.rtext` ahora usa `margin:var(--sp-4) auto` en vez de `margin:var(--sp-4) 0`. El panel de referencia (§3.7) no se vio afectado, porque ya tenía su propio centrado independiente (`.ref-overlay-body{max-width:740px;margin:0 auto}`).

**Lección para el futuro:** al diseñar una clase de utilidad (como `.wrap`) en `engine.css`, verificar de inmediato que quede efectivamente aplicada en `engine.js` — una clase definida pero nunca usada es un bug silencioso que puede pasar desapercibido durante mucho tiempo si las pruebas se hacen siempre en el mismo ancho de viewport. Motor bumped a `?v=9`.

---

## 4. Encoding y metadatos
Cada `index.html` de guía debe incluir `<meta charset="UTF-8">` y `<meta name="viewport">` explícitos — esto ya causó un bug real de mojibake (tildes corruptas) al migrar contenido, corregido y ahora parte de la plantilla estándar de loader (§1).

---

## 5. Guía de Inglés — ya migrada al motor común
`ingles/unidad2-countries-cultures/` fue migrada desde su formato original (scroll largo + acordeones, tema claro fijo, quiz aparte) al motor común. Decisiones de la migración:
- Las 8 secciones gramaticales del temario original (plenty of, ordinales, comparativos, sufijos -er/-est, tiempo, expresiones, conectores, pronunciación /w/) se convirtieron en bloques `teach` secuenciales.
- Las **expresiones clave** y el **vocabulario de pronunciación /w/** usan el nuevo tipo `flip-cards` — una mecánica distinta a la de Lenguaje, como pide el estándar por asignatura de `PROPUESTA_REDISENO.md` (Parte 5).
- El quiz original (6 preguntas, difícultad fácil/media/difícil) se dividió en `guided-practice` (2 preguntas fáciles, con pista) + `quiz` (4 preguntas medias/difíciles, independiente).
- Se agregó un bloque `challenge` (escribir 3 oraciones combinando comparativos, conectores y preposiciones de tiempo) que no existía en el original, para cubrir "uso práctico del idioma" del estándar de Inglés.
- Ahora comparte tema claro/oscuro automático con el resto de las guías (antes era claro fijo).

Con esto, **las cuatro guías existentes (3 de Lenguaje + 1 de Inglés) comparten arquitectura**; ya no hay una implementación aparte que mantener.

---

## 6. Estándares por asignatura (definidos, contenido ahora disponible)
`PROPUESTA_REDISENO.md` (Parte 5) define mecánicas específicas para Matemáticas (resolución paso a paso, escalera de pistas, error frecuente, ejercicios progresivos), Ciencias (observación → hipótesis → contraste) e Historia (contexto previo, análisis de fuente, `match-pairs` para causa-efecto). El motor ya soporta `match-pairs`, `error-spot` y, desde esta versión, **`source-analysis`/`source-compare`** (análisis de fuentes históricas, ver §3.3) — ya pulida como componente de primera clase, no como combinación improvisada de bloques genéricos. Sigue faltando **StepSolver** y **HintLadder** como componentes dedicados de Matemáticas.

### 6.1 Programas de Estudio oficiales (`Programas_de_estudio/octavo_basico/`)
Se incorporaron los 5 Programas de Estudio MINEDUC de 8° básico (Bases Curriculares 2013/2015, confirmadas vigentes por el usuario): `Lenguaje.pdf`, `Ingles.pdf`, `Historia.pdf`, `Ciencias.pdf`, `Matematicas.pdf`. Los cinco comparten estructura editorial (Propósito → Conocimientos previos → Palabras clave → Objetivos de Aprendizaje con Indicadores de Evaluación → Ejemplos de Actividades ya resueltos), lo que permite mapear directamente: Indicadores de Evaluación → `skillTag`, Ejemplos de Actividades → preguntas de `quiz`/`guided-practice`/`error-spot`, Palabras clave → `vocab`/`flip-cards`.

Como el curso está en **segundo semestre**, las unidades relevantes para nuevo contenido son:

| Materia | Unidad 3 (2° sem.) | Unidad 4 (2° sem.) |
|---|---|---|
| Lenguaje | Relatos de misterio | Naturaleza *(además: U5 La comedia, U6 El mundo descabellado, U7 Medios de comunicación — 5 unidades en total en el 2° semestre)* |
| Inglés | Going places | Future matters |
| Historia | Ilustración, revolución e independencia | Sociedad y territorio: la región en Chile y América |
| Ciencias | Electricidad y calor | Estudio y organización de la materia |
| Matemáticas | Área de superficie y volumen de prismas/cilindros (+ transformaciones isométricas) | Estadística: medidas de posición, percentiles/cuartiles, principio combinatorio |

La guía de Inglés ya publicada (`ingles/unidad2-countries-cultures/`) corresponde, por coincidencia, a la **Unidad 2 oficial del segundo semestre** — quedó correctamente alineada sin haberlo planeado así.

### 6.2 Refuerzo vs. unidad oficial (`track` en el manifest)
Las 3 guías de Lenguaje ya construidas (`guia1-mapa-relojero`, `guia2-pulpo-inteligencia`, `guia3-tesla-visionario`) se crearon **antes** de tener los Programas de Estudio oficiales en mano, con temas inventados como ejemplos de género literario. No corresponden a ninguna unidad real del temario de Lenguaje (que para el 2° semestre es: Relatos de misterio → Naturaleza → La comedia → El mundo descabellado → Medios de comunicación). Decisión del usuario: **se mantienen como material de refuerzo transversal de comprensión lectora**, adicional a las guías nuevas que sí estarán alineadas a una unidad oficial específica.

Esto se registra en `shared/guides-manifest.js` con el campo `track`:
- `track: 'refuerzo'` — no atada a una unidad oficial (las 3 guías de Lenguaje).
- `track: 'unidad'` + `unit: 'Unidad N · semestre'` — alineada a una unidad oficial del programa (la guía de Inglés, y todo lo que se construya de aquí en adelante).

### 6.3 Plan de cobertura — Historia, 2° semestre (7 guías aprobadas)
La Unidad 3 (Ilustración, revolución e independencia — OA 14, 15, 16, 18, 19) y la Unidad 4 (Sociedad y territorio — OA 20, 21, 22) se cubren con 7 guías de 45 min:

| # | Guía | OA | Tipo de bloque distintivo |
|---|---|---|---|
| 1 ✅ | La Ilustración: la razón contra el Antiguo Régimen | OA14 | `teach` + `flip-cards` (vocabulario denso) — **construida** (`historia/guia1-ilustracion-antiguo-regimen/`) |
| 2 ✅ | De las ideas a la acción: revoluciones de EE.UU. y Francia | OA15 | `dnd-sequence` (línea de tiempo de 6 hitos entrelazando ambas revoluciones) — **construida** (`historia/guia2-revoluciones-eeuu-francia/`) |
| 3 ✅ | La Declaración de los Derechos del Hombre y su vigencia hoy | OA18 | `source-compare` (Declaración 1789 vs. de Gouges, con la Declaración de 1948 integrada en el `teach`) — **construida** (`historia/guia3-declaracion-derechos/`) |
| 4 ✅ | La independencia de América: un proceso continental | OA16 (América) | `dnd-sequence` + `match-pairs` (causa↔consecuencia) — **construida** (`historia/guia4-independencia-america/`). Primera guía en usar ambos `skillTag:'organizacion'` a la vez, confirmando que el informe promedia correctamente el dominio combinado de las dos actividades. |
| 5 | La independencia de Chile y el nuevo orden republicano | OA16 (Chile) + OA19 | `source-analysis` + `open` evaluativo (cambio/continuidad) |
| 6 | ¿Qué es una región? Criterios y tipos en Chile y América | OA20 | `dnd-classify` (tipos de región) |
| 7 | Conexión, aislamiento y desarrollo: los desafíos de las regiones | OA21 + OA22 | `error-spot` / `open` crítico (evaluar políticas regionales) |

Este plan asume ~4 guías equivalentes para Matemáticas por el segundo semestre (unidad más corta en ese programa), aunque eso se confirmará al revisar esa unidad en detalle al construir su contenido.

El landing muestra este campo como etiqueta junto a cada guía (`Refuerzo` / `Unidad N · 2° semestre`) para que también sea visible para el estudiante, no solo información interna.

### 6.4 Plan de cobertura — Ciencias Naturales, 2° semestre (8 guías aprobadas)
La Unidad 3 (Física: Electricidad y calor — OA 8, 9, 10, 11) y la Unidad 4 (Química: Estudio y organización de la materia — OA 12, 13, 14, 15) se cubren con 8 guías de 45 min, una por OA:

| # | Guía | OA | Tipo de bloque distintivo |
|---|---|---|---|
| 1 ✅ | Cargas eléctricas y electrostática | OA8 | `dnd-classify` (conductores vs. aislantes) + `match-pairs` (métodos de electrización ↔ descripción) — **construida** (`ciencias/guia1-cargas-electricas/`). Primera guía en usar `dnd-classify` en producción; confirmado que el informe promedia correctamente el dominio combinado de `organizacion` entre ambas actividades (75% = 100% en clasificación + 50% en emparejar, con 2 intentos fallidos). |
| 2 ✅ | ¿Cómo generamos electricidad? | OA9 | `match-pairs` (tecnología ↔ cómo genera electricidad) + `dnd-classify` (renovables vs. no renovables) — **construida** (`ciencias/guia2-generacion-electrica/`). Verificada end-to-end: 92% (24/26 pts), `organizacion` en 75% (2/4 emparejar + 4/4 clasificar). |
| 3 ✅ | Circuitos en serie y en paralelo | OA10 | `error-spot` (afirmaciones sobre el circuito domiciliario, una incorrecta) + pregunta numérica simple en el quiz (reparto de voltaje) — **construida** (`ciencias/guia3-circuitos-serie-paralelo/`). Primera guía de Ciencias en usar `error-spot`. Verificada end-to-end: 100% (22/22 pts). |
| 4 ✅ | Calor y temperatura | OA11 | `teach` + quiz + `open` (explicar un fenómeno cotidiano combinando al menos dos mecanismos de transferencia de calor) — **construida** (`ciencias/guia4-calor-temperatura/`). Cierra la Unidad 3 completa (4 de 4). Verificada end-to-end: 100% (18/18 pts). |
| 5 | La evolución de los modelos atómicos | OA12 | `dnd-sequence` (línea de tiempo Dalton → Thomson → Rutherford → Bohr) |
| 6 | Átomos, partículas y sustancias | OA13 | `guided-practice` + quiz conceptual |
| 7 | La tabla periódica como modelo | OA14 | `match-pairs` o `dnd-classify` (metales/no metales/metaloides) |
| 8 | Los elementos de la vida (C, H, O, N) | OA15 | `source-analysis` (dato curioso + pregunta crítica) |

### 6.5 Plan de cobertura — Matemática, 2° semestre (7 guías aprobadas)
La Unidad 3 (Geometría — OA 11, 12, 13, 14) y la Unidad 4 (Datos y azar — OA 15, 16, 17) se cubren con 7 guías de 45 min, una por OA. El motor no tiene un componente dedicado tipo "resolución paso a paso" (`StepSolver`/`HintLadder`, ver §6 introducción); en su lugar, los problemas numéricos se resuelven con `guided-practice` (con pistas) y `quiz` (sin pistas), igual que la pregunta de voltaje de la Guía 3 de Ciencias:

| # | Guía | OA | Tipo de bloque distintivo |
|---|------|----|----|
| 1 ✅ | Área de superficie y volumen de prismas y cilindros | OA11 | `guided-practice`/`quiz` numérico (aplicar fórmulas) + `match-pairs` (concepto ↔ fórmula) — **construida** (`matematicas/guia1-area-volumen-prismas-cilindros/`). Primera guía de Matemáticas. Verificada end-to-end: 91% (20/22 pts). |
| 2 ✅ | El teorema de Pitágoras | OA12 | `guided-practice`/`quiz` numérico + `match-pairs` (concepto ↔ descripción) + `open` (calcular la diagonal de un televisor) — **construida** (`matematicas/guia2-teorema-pitagoras/`). Verificada end-to-end: 91% (20/22 pts). |
| 3 ✅ | Traslaciones, rotaciones y reflexiones | OA13 | `match-pairs` (transformación ↔ descripción/ejemplo) — **construida** (`matematicas/guia3-traslaciones-rotaciones-reflexiones/`). Verificada end-to-end: 91% (20/22 pts). |
| 4 ✅ | Componiendo transformaciones: simetría de polígonos | OA14 | `dnd-sequence` (secuencia de pasos para componer rotación + reflexión) — **construida** (`matematicas/guia4-componiendo-transformaciones/`). Cierra la Unidad 3 completa (4 de 4). Verificada end-to-end: 100% (22/22 pts). |
| 5 | Percentiles y cuartiles | OA15 | `guided-practice` numérica (interpretar la posición de un dato) + `open` |
| 6 | ¿Qué gráfico usar? Detectando manipulaciones de datos | OA16 | `error-spot` (detectar la afirmación o gráfico engañoso) |
| 7 | El principio combinatorio multiplicativo | OA17 | `guided-practice` numérica (árboles y tablas) + `challenge` |

### 6.6 Guías especiales de repaso (fuera de los planes por OA de §6.3-§6.5)
A pedido del usuario, se han construido guías **de repaso intensivo** para pruebas específicas, no atadas al plan secuencial de guías por OA de cada asignatura. A diferencia de esas guías (§6.3-§6.5):
- Duran **60 min** (no 45), con los ~15 min extra dedicados a más preguntas de práctica por bloque (6 en vez de 3) y a un panel de referencia consultable (ver §3.7), no a contenido nuevo.
- Se etiquetan en el landing como `Repaso · Unidad N · Prueba de <asignatura>` en vez del formato `Unidad N (x/4)`.
- Priorizan volumen de ejercicios por sobre la exploración conceptual: el bloque `teach` es breve (~200-260 palabras) y remite explícitamente al botón 📖 (Fórmulas/Datos) para el detalle.

**Matemática — repaso de álgebra (Unidad 2, OA6):** el OA6 agrupa tres bloques de contenido bien distintos (operatoria, representación geométrica, factorización), por lo que se dividió en 2 guías en vez de una sola, para dar suficiente volumen de ejercicios a cada uno sin sacrificar profundidad:

| # | Guía | Contenido | Mecánica |
|---|------|-----------|----------|
| 1 ✅ | Operatoria de expresiones algebraicas | Términos semejantes, multiplicación de monomios/binomios, productos notables, relación con área | `guided-practice`/`quiz` de 6 preguntas c/u + `match-pairs` (expresión ↔ forma desarrollada) — **construida** (`matematicas/repaso1-operatoria-algebraica/`). Verificada end-to-end: 94% (32/34 pts). |
| 2 ✅ | Factorización de expresiones algebraicas | Factor común, diferencia de cuadrados, trinomio cuadrado perfecto | `guided-practice`/`quiz` de 6 preguntas c/u + `dnd-classify` (clasificar expresión según su tipo de factorización) — **construida** (`matematicas/repaso2-factorizacion-algebraica/`). Verificada end-to-end: 100% (34/34 pts). |

**Ciencias — repaso de teoría celular (Unidad 2, OA1):** temario acotado por el usuario a 4 puntos (4 postulados de la teoría celular, 4 científicos — Hooke, Schleiden, Schwann, Virchow —, teoría celular, y 4 estructuras básicas de la célula eucarionte: núcleo, membrana plasmática, citoplasma, mitocondria), suficientemente cohesivo para una sola guía:

| # | Guía | Contenido | Mecánica |
|---|------|-----------|----------|
| 1 ✅ | Teoría celular y la célula eucarionte | 4 postulados, 4 científicos y su aporte, 4 estructuras básicas de la célula eucarionte | `guided-practice`/`quiz` de 6 preguntas c/u + `match-pairs` (científico ↔ aporte) — **construida** (`ciencias/repaso1-teoria-celular/`). Verificada end-to-end: 94% (32/34 pts). |

---

## 6.7 Ingeniería de Software (Universidad) — plan de 3 guías para la primera prueba

A partir del material de cátedra del usuario (`TI2043-U1-M2.pdf`, Unidad 1 · Módulo 2 · "Ciclos de vida de un Proyecto de Software"), se aprobó un plan de 3 guías con propósitos distintos, todas viviendo en `universidad/ingenieria-software/` (ver §2 bis):

| # | Guía | Propósito | Formato |
|---|------|-----------|---------|
| 1 ✅ | Ciclos de vida de un Proyecto de Software | Contenido — primera exposición al módulo completo | Formato estándar del motor (hook, 4 bloques `teach` con vocabulario, `guided-practice`/`quiz` de 8 preguntas c/u, `match-pairs`, `dnd-sequence`, `open`, `challenge`, `reflect`, `report`), con panel de referencia 📖 — **construida** (`universidad/ingenieria-software/guia1-ciclos-de-vida/`). Verificada end-to-end: 97% (56/58 pts). ~88 min por la extensión real del módulo (43 páginas de cátedra). |
| 2 ✅ | Examen de práctica (40 preguntas) | Simular condiciones de examen real | Un único bloque `quiz` de 40 preguntas, sin pistas — **construida** (`universidad/ingenieria-software/guia2-examen-ciclos-de-vida/`). Nota técnica: el bloque `quiz` del motor siempre muestra si la respuesta fue correcta apenas se selecciona (no existe en el motor un modo de "caja negra" hasta el final); es la aproximación más fiel a un examen real que el motor soporta hoy, sin escalera de pistas. Verificada end-to-end: 100% (80/80 pts). El usuario detectó a simple vista, revisando una tabla de las 40 letras, dos rachas de 3 iguales seguidas (C-C-C en preguntas 2-4, D-D-D en 10-12) que el conteo total (10-10-10-10) no capturaba; se corrigieron intercambiando la posición de la alternativa correcta entre pares de preguntas no adyacentes, sin alterar el conteo total. Esto originó la convención de §8 sobre rachas consecutivas. |
| 3 ✅ | Pauta del examen (40 preguntas) | Documento de respuestas y justificación, para revisar después de dar el examen real | 4 bloques `teach` de solo lectura (sin `vocab`, 10 preguntas cada uno), generados programáticamente a partir de las preguntas y justificaciones ya escritas en la Guía 2 (mismo texto exacto de `fb_no`, para evitar transcripción manual y discrepancias) — **construida** (`universidad/ingenieria-software/guia3-pauta-ciclos-de-vida/`). No es un quiz interactivo: es un documento de consulta. Como no contiene bloques puntuables, el informe final muestra 0%/0 pts y el mensaje genérico de nivel más bajo ("💪 Sigue adelante") — confirmado en la verificación en navegador como la única limitación cosmética esperada; el resto de la guía (navegación, cronómetro, botones finales) funciona con normalidad. Completa el plan de 3 guías para esta prueba.

---

## 6.8 Ingeniería de Software (Universidad) — catálogo de los 23 patrones de diseño (Unidad 2, Módulo 1)

`universidad/ingenieria-software/guia4-patrones-diseno/` cubre los 23 patrones de diseño de la Banda de los Cuatro (GoF), agrupados en Creacionales (5), Estructurales (7) y De comportamiento (11). A diferencia de las guías anteriores (pensadas para una sola pasada lineal), esta se diseñó como **catálogo de referencia** para repasar un patrón puntual sin recorrer toda la guía.

**Estructura de bloques (31 en total, cada patrón es su propio bloque/página):** `hook`, `goal`, `teach` (menú de navegación con los 23 patrones agrupados por categoría), y por cada categoría un `teach` de introducción detallada (contexto general + "guía rápida" que enlaza a cada patrón con una razón de una línea para elegirlo) seguido de un `teach` individual por patrón (intención, problema que resuelve, estructura/participantes, ejemplo en Python, ventajas, desventajas y cuándo usarlo) — termina con `reflect` y `report`. Sin `quiz` (decisión explícita del usuario). Se optó por un bloque por patrón (en vez de concatenar los patrones de una categoría en un único bloque, como en la primera versión) para que cada uno se sienta como "su propia página" y avance con el `Continuar →` estándar del motor.

**Campo nuevo en el modelo de datos — `DATA.catalogMenu` (reutilizable en futuras guías-catálogo):** `{ label, blockIndex }`, opcional. Cuando está presente, `renderHeader()` en `shared/engine.js` reemplaza el indicador de fase + minutos totales (`g-pname`/`g-time`) por un botón fijo (reutiliza la clase `.g-ref-btn`) que llama a `Engine.go(blockIndex)` — en esta guía, "📑 Menú Patrones de Diseño", que vuelve siempre al bloque del menú sin importar en qué patrón esté el usuario. Los botones del menú y de la "guía rápida" de cada intro de categoría llaman directamente a `Engine.go(i)` con el índice del bloque de cada patrón — no requieren `scrollIntoView` ni anclas, porque cada patrón vive en su propio bloque.

**CSS agregado a `shared/engine.css` (bump a `v=10`, aplicado en las 23 páginas del sitio):** estilos para contenido enriquecido dentro de `.rtext` que antes no existían — `h4`, `ul`/`ol` con viñetas propias (mismo criterio que `.rcard ul` — bullets vía `::before`, porque el reset global quita `list-style`/`padding`), `pre`/`code` con fondo oscuro y `overflow-x:auto`, más las clases nuevas `.topic-tag`, `.topic-menu-group`, `.topic-menu-grid`, `.topic-pill` y `.quick-guide` (lista sin viñeta que combina un `.topic-pill` con su texto).

---

## 6.9 Guías-juego narradas (nuevo formato) — prototipo: Historia, repaso Unidad 3

A partir de 2026-12, las guías nuevas de colegio pueden seguir el método de `JuegoTactico/manual_musica/metodo-manuales-interactivos.md` (contenido + minijuegos + narrador con sprites del juego del usuario), pensado para que los hermanos del usuario aprendan jugando. El primer prototipo es `historia/repaso-ilustracion-revoluciones/` («Las Crónicas de la Razón»): repaso para una prueba de alternativas sobre Ilustración, Independencia de EE.UU. y Revolución Francesa (OA 14, 15 y 18).

- **Motor propio, compartido entre guías-juego:** no usa `shared/engine.js`. Desde la segunda guía-juego, el motor vive en **`shared/gaming/`**: `motor.js` (pantallas y minijuegos), `motor.css` (estilos), `arte/` (sprites, escenarios, fondos e íconos propios, comunes a todas) y `herramientas/` (`preparar_arte.py` copia el arte desde JuegoTactico; `verificar_preguntas.js <carpeta>` aplica las reglas de §8). Cada guía-juego es una carpeta con `index.html` (cargador: fuentes, `motor.css`, `contenido.js`, `motor.js`) + `contenido.js` (objeto `JUEGO`: mundos, etapas, voz y campos de configuración documentados al inicio de `motor.js`) + `INVESTIGACION.md`. **Si cambia `motor.js` o `motor.css`, subir su `?v=N` en todas las guías-juego.** Se registra en `shared/guides-manifest.js` con `formato: 'gaming'` y, al derrotar a los 3 jefes, escribe `progreso_<id>` para que el landing la marque como completada.
- **Tipos de etapa del motor:** `leccion`, `emparejar`, `ordenar`, `clasificar` (2 a 4 grupos), `rotular` (esquema SVG con marcas numeradas y líneas guía), `circuito` (simulador de serie/paralelo con misiones) y `jefe`.
- **Guías-juego publicadas:** `historia/repaso-ilustracion-revoluciones/` («Las Crónicas de la Razón») y `ciencias/repaso-celula-circuitos-materia/` («El Reino de lo Invisible»: célula, circuito eléctrico, materia y modelos atómicos; invitados Zayler, Karrgh y Renn; jefes El Virus Invasor, El Cortocircuito y El Caos Primordial).
- **Estructura:** 3 mundos (uno por tema y por sesión de ~30 min) con lecciones en «pergamino», minijuegos (`emparejar`, `ordenar`, `clasificar`) y un jefe por mundo (12 preguntas de alternativas, 4 vidas: se gana con ≥ 9/12). Apuntes por mundo, repaso de errores al final de cada batalla y diploma final.
- **Jugadores:** perfiles «Gabrielzaurio» y «Dani777» (nick editable), con progreso y XP separados en `localStorage` (`historia-juego-u3:v1`).
- **Arte:** solo arte propio del juego (sprites PixelLab de Zayler, Kael y enemigos; escenarios generados con IA por el usuario), copiado a `shared/gaming/arte/` con `shared/gaming/herramientas/preparar_arte.py`. **Íconos:** 64 íconos propios de 32 px en `shared/gaming/arte/iconos/ico_<nombre>.png` (lote 1 de `shared/gaming/CATALOGO_PIXELLAB.md`; lista e ids en `shared/gaming/fichas/lote-01-iconos.md`; `preparar_arte.py --solo-iconos` los vuelve a copiar). En `motor.js` se insertan con `ico('<nombre>', alt)`; en `contenido.js`, con `<img class="ico" src="../../shared/gaming/arte/iconos/ico_<nombre>.png" alt="">`. No usar emojis en las guías-juego nuevas, y dibujar los íconos siempre a escala entera (32 o 64 px). Nada de paquetes de terceros que prohíban redistribuir, porque el repositorio es público. Sonido sintetizado con Web Audio.
- **Lenguaje:** limpio. Las groserías se reemplazan por expresiones como «¡El diabloh!» o «¡Qué huezaso!».
- **v2 (capa de personalidad):** la portada siempre abre con una bienvenida de Kael y Zayler (8 líneas, se puede saltar) y termina preguntando «¿quién juega esta vez?». Cada mundo tiene un profesor invitado (Zayler, Renn, Karrgh) que lo presenta y celebra la victoria; cada lección abre con un comentario de Kael; los jefes «disfrazados» se burlan al fallar y Kael reacciona a cada respuesta. Los textos de voz viven en `JUEGO.voz` y en los campos `kael`, `invitado` y `burlas` de `contenido.js`.
- **Escala de sprites:** los personajes de cuadro 96 px (Kael, Renn, Karrgh) miden ~60 px de silueta y los de 144 px (Zayler, enemigos) ~86 px; `juego.js` amplía los de 96 px ×1,43 (`PX`) para que todos se vean de la misma altura.
- **Arte futuro:** `shared/gaming/CATALOGO_PIXELLAB.md` propone qué generar con PixelLab (íconos de estudio, animaciones nuevas del elenco, retratos, personajes educativos y jefes por asignatura), con costos y orden recomendado. Nada está generado todavía.
- **Verificación de preguntas:** `node shared/gaming/herramientas/verificar_preguntas.js <carpeta de la guía>` aplica las reglas de §8 (reparto, rachas y opción más larga). Investigación y fuentes en el `INVESTIGACION.md` de cada guía.

---

## 7. Puntos de mejora — estado actualizado

| # | Área | Estado |
|---|---|---|
| 1 | Duplicación de código | ✅ Resuelto — motor extraído a `shared/engine.css` + `engine.js`. |
| 2 | Sin persistencia | ✅ Resuelto — `localStorage` por guía + insignias globales. |
| 3 | Adaptación dinámica simulada | ⚠️ Parcial — el reporte ahora calcula dominio real por habilidad (`skills`), pero la guía *siguiente* sigue sin ajustarse automáticamente; el `nextGuideHint` es texto, no una regla ejecutable. |
| 4 | Inconsistencia de tema | ⚠️ Parcial — todas las guías (incluida Inglés) ya comparten claro/oscuro automático; el landing sigue siendo oscuro fijo por decisión de diseño. |
| 5 | Nomenclatura de variables desalineada / exceso de color dominante | ✅ Resuelto — Design System con neutros fijos + acento de materia acotado a componentes específicos (ver §3.6). Los valores de materia son ahora idénticos entre landing y guías. |
| 6 | Arquitectura de Inglés distinta | ✅ Resuelto — migrada al motor común (§5). |
| 7 | Sin pruebas automatizadas | ❌ Sigue pendiente — todo el QA de esta reestructuración fue manual en navegador. |
| 8 | Accesibilidad parcial | ❌ Sigue pendiente — sin verificación con lector de pantalla real ni `aria-live` en feedback dinámico. |
| 9 | Sin analítica ni seguimiento real | ⚠️ Parcial — ahora hay persistencia local y perfil de dominio por habilidad, pero no hay forma de comparar progreso entre dispositivos (no hay backend). |
| 10 | Carpeta `assets/` vacía | ❌ Sigue sin uso. |
| 11 | Cobertura de Historia/Ciencias/Matemáticas | ⚠️ Parcial — las 5 materias tienen ahora al menos una guía publicada; Historia 4/7, Ciencias 4/8 (unidad completa), Matemáticas 1/7. Faltan guías por construir según los planes de §6.3, §6.4 y §6.5. |
| 12 | Sistema de colores "teñía" toda la interfaz | ✅ Resuelto — ver §3.6 (Design System, roles de color). |

**Bugs corregidos en esta versión:**
1. Los botones "Ver reflexión", "Ver respuesta modelo" y "Ver ejemplo" no revelaban su contenido. Causa: el botón vive dentro de su propio `.btn-row`, por lo que `this.nextElementSibling` (con `this` = botón) apuntaba a `null` en vez del bloque a revelar, que es hermano de `.btn-row`, no del botón. Corregido a `this.parentElement.nextElementSibling` en `shared/engine.js`.
2. El botón "Continuar" de un bloque `teach` **sin** `vocab` no hacía nada (afectaba sobre todo a Inglés, donde la mayoría de los bloques `teach` no llevan vocabulario). Causa: el botón llamaba siempre a `Engine._teachStage('vocab')`, que al detectar vocabulario vacío intentaba autosaltar llamando de nuevo a sí mismo, entrando en recursión infinita. Corregido para que el botón llame a `Engine.next()` directamente cuando `b.vocab` está vacío.

Ambos fixes viven en el motor común, por lo que aplican a las 4 guías existentes a la vez. Lección para bloques futuros: cualquier botón de "revelar" o "avanzar" debe probarse manualmente con clic real en navegador (no solo invocando las funciones desde consola), ya que la consola puede enmascarar bugs de recorrido del DOM o de flujo de estados.

---

## 8. Convenciones actuales a mantener
- Motor común (`shared/`) para toda guía nueva — nunca volver a duplicar CSS/JS de guía en guía.
- Cada guía = carpeta con `index.html` (loader) + `data.js` (contenido), registrada en `shared/guides-manifest.js`.
- Paleta de color por materia vía `[data-subject]` en `engine.css`, nunca hardcodeada en un bloque de datos.
- Los neutros (`--n-*`) nunca cambian por materia; el acento (`--accent*`) solo se aplica a header, botón primario, progreso, badges e íconos activos (ver §3.6). Nunca teñir fondo de página ni texto general con el color de una materia.
- Los estados correcto/incorrecto/aviso/info usan siempre los mismos colores semánticos (`--success`/`--error`/`--warning`/`--info`), sin importar la materia.
- Al modificar `shared/engine.css` o `engine.js` de forma visible, subir el número de versión en el query string (`?v=N`) de **todas** las guías existentes (ver §1) para evitar que el caché del navegador oculte el cambio.
- **La alternativa correcta de cada pregunta de opción múltiple debe distribuirse de forma pareja entre A/B/C/D dentro de cada guía** (idealmente ~25% cada una, nunca una letra dominando). Antes de esta convención, guías completas llegaron a tener el 100% de sus respuestas correctas en la opción B — un patrón que un estudiante puede explotar sin leer el contenido. Al escribir una guía nueva, verificar la distribución con `grep -oE "c:[0-9]," data.js | sort | uniq -c` antes de darla por terminada.
- **Además del conteo total, verificar que no haya rachas de 3 o más letras iguales seguidas en el orden de las preguntas** (ej. C-C-C o D-D-D), especialmente relevante en guías con muchas preguntas seguidas en un solo bloque `quiz` (como los exámenes de 40 preguntas, ver §6.7). Un conteo perfectamente parejo (10-10-10-10) igual puede esconder rachas detectables a simple vista si las preguntas se escriben en bloques temáticos. Verificar con un script que calcule la racha máxima consecutiva (ver ejemplo en el historial de la Guía 2 de Ingeniería de Software), no solo el conteo por letra.
- **La alternativa correcta nunca debe ser la opción más larga (ni empatar como la más larga).** Una auditoría encontró que en 209 de 277 preguntas (75,5%) se podía acertar eligiendo la respuesta más desarrollada. Los distractores deben tener una extensión comparable o mayor. Solo se corrigieron las guías de Ingeniería de Software; por decisión del usuario las anteriores de colegio quedan como están, y la regla aplica a todo contenido nuevo.
- Todo texto de feedback debe explicar *por qué*, citando la fuente — nunca un simple "✅/✘".
- Las preguntas abiertas siempre incluyen una respuesta modelo revelable, nunca corrección automática rígida.
- El vocabulario/glosario de una guía se refuerza **inmediatamente después** de la enseñanza (bloque `teach`), nunca al final.
- Cada `index.html` de guía debe incluir `<meta charset="UTF-8">` y `<meta name="viewport">` explícitos (ver §4).
- Cada bloque puntuable declara `skillTag` para alimentar el perfil de dominio del informe final.
