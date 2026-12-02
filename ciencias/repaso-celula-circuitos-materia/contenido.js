/* ══════════════════════════════════════════════════════════
   CONTENIDO — Guía-juego de Ciencias Naturales, 8° básico
   Célula · Circuito eléctrico · Clasificación de la materia y modelos atómicos
   Fuentes y verificación: INVESTIGACION.md (misma carpeta).
   Preguntas: c = índice de la correcta (0=A … 3=D). Reglas de §8 de
   DOCUMENTACION_PROYECTO.md. Verificar con:
     node shared/gaming/herramientas/verificar_preguntas.js ciencias/repaso-celula-circuitos-materia
   ══════════════════════════════════════════════════════════ */

/* Esquemas para rotular (coordenadas del viewBox; las marcas las dibuja el motor). */
const SVG_ANIMAL = `<svg viewBox="0 0 420 300" role="img" aria-label="Esquema de una célula animal">
  <ellipse cx="210" cy="150" rx="190" ry="130" fill="#F6D8C6" stroke="#B9785A" stroke-width="5"/>
  <path d="M250 175c20 5 30 20 25 35M262 165c25 8 38 25 33 45M240 186c15 6 22 18 18 30" stroke="#C0587A" stroke-width="5" fill="none" stroke-linecap="round"/>
  <g fill="#7A3A5A"><circle cx="258" cy="200" r="2.5"/><circle cx="283" cy="196" r="2.5"/><circle cx="292" cy="215" r="2.5"/><circle cx="265" cy="180" r="2.5"/></g>
  <circle cx="200" cy="140" r="46" fill="#B7A2E2" stroke="#6A4FB0" stroke-width="4"/>
  <circle cx="190" cy="132" r="13" fill="#6A4FB0"/>
  <g stroke="#D08A2A" stroke-width="5" fill="none" stroke-linecap="round"><path d="M100 98q25 -14 50 0"/><path d="M104 110q21 -12 42 0"/><path d="M108 122q17 -10 34 0"/></g>
  <g transform="rotate(-20 320 100)"><ellipse cx="320" cy="100" rx="30" ry="15" fill="#F08A5A" stroke="#B0502A" stroke-width="3"/><path d="M298 100l6 -7 6 14 6 -14 6 14 6 -14 6 14 6 -7" stroke="#B0502A" stroke-width="2" fill="none"/></g>
  <circle cx="330" cy="200" r="13" fill="#E8D35A" stroke="#A8932A" stroke-width="3"/>
  <g fill="#7A3A5A"><circle cx="120" cy="205" r="3"/><circle cx="132" cy="214" r="3"/><circle cx="124" cy="226" r="3"/><circle cx="142" cy="202" r="3"/><circle cx="110" cy="220" r="3"/></g>
</svg>`;

const SVG_VEGETAL = `<svg viewBox="0 0 420 300" role="img" aria-label="Esquema de una célula vegetal">
  <rect x="20" y="20" width="380" height="260" rx="18" fill="#CFE6B5" stroke="#4E7A2A" stroke-width="10"/>
  <rect x="34" y="34" width="352" height="232" rx="12" fill="#E4F1D2" stroke="#7FA85A" stroke-width="3"/>
  <ellipse cx="235" cy="150" rx="110" ry="78" fill="#BFE0F2" stroke="#5A9AC0" stroke-width="3"/>
  <circle cx="82" cy="92" r="32" fill="#B7A2E2" stroke="#6A4FB0" stroke-width="4"/><circle cx="76" cy="86" r="9" fill="#6A4FB0"/>
  <g fill="#3E9A3A" stroke="#1E6A1E" stroke-width="2">
    <ellipse cx="92" cy="226" rx="20" ry="11"/><ellipse cx="350" cy="58" rx="20" ry="11"/>
    <ellipse cx="360" cy="242" rx="20" ry="11"/><ellipse cx="200" cy="252" rx="20" ry="11"/></g>
  <g stroke="#9ACF8A" stroke-width="2"><path d="M76 226h32M344 58h32M354 242h32M194 252h32"/></g>
  <g transform="rotate(80 368 150)"><ellipse cx="368" cy="150" rx="20" ry="10" fill="#F08A5A" stroke="#B0502A" stroke-width="2"/></g>
</svg>`;

const JUEGO = {
  id: 'ciencias-repaso-juego',
  titulo: 'El Reino de lo Invisible',
  subtitulo: 'Célula, circuito eléctrico y materia y modelos atómicos · Ciencias Naturales 8° básico',
  etiqueta: 'Ciencias Naturales · 8° básico · Repaso para la prueba',
  portada: { fondo: 'fondo_titulo_roguelite.jpg', escena: 'descanso' },
  diploma: '{nick} conquistó el Reino de lo Invisible',
  jugadores: [
    { id: 'p1', nick: 'Gabrielzaurio' },
    { id: 'p2', nick: 'Dani777' }
  ],
  vidasJefe: 4,

  mundos: [
  /* ═════════════════════════ MUNDO 1 · CÉLULA ═════════════════════════ */
  {
    id: 'm1',
    nombre: 'La Ciudadela Celular',
    tema: 'La célula',
    sala: 'altar_olvidado',
    color: '#C77DF0',
    intro: 'Primer mundo: la célula, la pieza con que está construido todo ser vivo. Historia de la teoría celular, tipos de célula y sus estructuras. Al final, el Virus Invasor.',
    invitado: { who: 'zayler', anim: 'idle_der', nombre: 'Zayler, Inquisidor del Alba', color: '#E8C66A',
      saludo: 'Como una ciudadela bien defendida, cada célula tiene murallas, un centro de mando y talleres que trabajan sin descanso. Aprende a reconocerlos.',
      kael: 'Traducción: la célula es una ciudad chiquitita. Y él es el guardia de la muralla, obvio.',
      victoria: 'La ciudadela está a salvo. Conoces cada una de sus torres, aprendiz.' },
    etapas: [
      { tipo: 'leccion', titulo: 'La teoría celular y sus científicos', kael: 'Cinco científicos, cuatro postulados y un microscopio. Esto sale sí o sí en la prueba.', min: 5, paginas: [
`<h3>Todo empezó con un microscopio</h3>
<p>Las células son tan pequeñas que nadie supo que existían hasta que se inventó el <b>microscopio</b>. A medida que los microscopios mejoraron, los científicos fueron reuniendo <b>evidencias</b> y el modelo de célula fue cambiando.</p>
<table class="tabla">
<tr><th>Científico</th><th>Año</th><th>Aporte</th></tr>
<tr><td><b>Robert Hooke</b></td><td>1665</td><td>Observó un trozo de <b>corcho</b> y vio pequeñas celdillas, a las que llamó <b>«células»</b>. Eran células muertas: solo vio sus paredes.</td></tr>
<tr><td><b>Anton van Leeuwenhoek</b></td><td>década de 1670</td><td>Con microscopios fabricados por él, fue el primero en observar <b>microorganismos vivos</b> (bacterias, protozoos), a los que llamó «animálculos».</td></tr>
<tr><td><b>Matthias Schleiden</b></td><td>1838</td><td>Botánico: concluyó que <b>todas las plantas</b> están formadas por células.</td></tr>
<tr><td><b>Theodor Schwann</b></td><td>1839</td><td>Zoólogo: concluyó que <b>los animales</b> también están formados por células. Con Schleiden propuso la <b>teoría celular</b>.</td></tr>
<tr><td><b>Rudolf Virchow</b></td><td>1855</td><td>«<i>Omnis cellula e cellula</i>»: <b>toda célula proviene de otra célula</b> que ya existía.</td></tr>
</table>`,
`<h3>Los postulados de la teoría celular</h3>
<div class="cartas">
  <div><b><img class="ico" src="../../shared/gaming/arte/iconos/ico_ladrillos.png" alt=""> Unidad estructural</b><span>Todos los seres vivos están formados por una o más células.</span></div>
  <div><b><img class="ico" src="../../shared/gaming/arte/iconos/ico_engranaje.png" alt=""> Unidad funcional</b><span>En la célula ocurren las funciones vitales: nutrición, relación y reproducción.</span></div>
  <div><b><img class="ico" src="../../shared/gaming/arte/iconos/ico_brote.png" alt=""> Unidad de origen</b><span>Toda célula proviene de otra célula preexistente (Virchow).</span></div>
  <div><b><img class="ico" src="../../shared/gaming/arte/iconos/ico_adn.png" alt=""> Unidad genética</b><span>La célula contiene el material hereditario (ADN), que pasa de la célula madre a las células hijas.</span></div>
</div>
<div class="dato">Idea clave del programa: el modelo de célula <b>cambió gracias a nuevas evidencias</b>, sobre todo con microscopios cada vez mejores (en el siglo XX, el microscopio electrónico permitió ver los organelos).</div>`
      ]},

      { tipo: 'leccion', titulo: 'Tipos de célula', kael: 'Procarionte, eucarionte, animal, vegetal… Parecen nombres de jefes, pero son tipos de célula.', min: 4, paginas: [
`<h3>Procariontes y eucariontes</h3>
<table class="tabla">
<tr><th></th><th>Célula procarionte</th><th>Célula eucarionte</th></tr>
<tr><td>Núcleo</td><td><b>No tiene núcleo definido</b>: su ADN está en el citoplasma (zona llamada nucleoide).</td><td><b>Tiene núcleo</b>, rodeado por una membrana que guarda el ADN.</td></tr>
<tr><td>Organelos</td><td>Sin organelos rodeados de membrana. Sí tiene ribosomas.</td><td>Muchos organelos con membrana (mitocondrias, Golgi, etc.).</td></tr>
<tr><td>Tamaño</td><td>Más pequeña y simple.</td><td>Más grande y compleja.</td></tr>
<tr><td>Ejemplos</td><td><b>Bacterias</b>.</td><td>Células de <b>animales, plantas, hongos</b> y protozoos.</td></tr>
</table>
<div class="dato">«Pro» = antes, «eu» = verdadero, «carion» = núcleo. Eucarionte = «núcleo verdadero».</div>
<p>Ambas tienen <b>membrana plasmática, citoplasma, ribosomas y ADN</b>.</p>`,
`<h3>Célula animal y célula vegetal</h3>
<p>Las dos son eucariontes, pero tienen diferencias que se preguntan mucho:</p>
<table class="tabla">
<tr><th>Estructura</th><th>Animal</th><th>Vegetal</th></tr>
<tr><td>Pared celular</td><td>✗ No</td><td>✓ Sí, de <b>celulosa</b></td></tr>
<tr><td>Cloroplastos</td><td>✗ No</td><td>✓ Sí: hacen la <b>fotosíntesis</b></td></tr>
<tr><td>Vacuola</td><td>Pequeñas y varias</td><td>Una <b>grande y central</b></td></tr>
<tr><td>Lisosomas y centríolos</td><td>✓ Sí</td><td>Por lo general no</td></tr>
<tr><td>Forma</td><td>Variable, redondeada</td><td>Regular, poligonal (por la pared)</td></tr>
</table>
<p>Ambas tienen núcleo, membrana plasmática, citoplasma, mitocondrias, ribosomas, retículo endoplasmático y aparato de Golgi.</p>
<div class="dato"><b>Unicelular:</b> ser vivo de una sola célula (una bacteria, una ameba). <b>Pluricelular:</b> formado por muchas células (una planta, una persona).</div>`
      ]},

      { tipo: 'leccion', titulo: 'Las estructuras de la célula y su función', kael: 'Cada organelo tiene un trabajo. Piensa en una ciudad: muralla, alcaldía, fábrica, central eléctrica…', min: 5, paginas: [
`<h3>Las estructuras básicas</h3>
<table class="tabla">
<tr><th>Estructura</th><th>Función</th><th>Comparación</th></tr>
<tr><td><b>Membrana plasmática</b></td><td>Rodea la célula y <b>controla qué sustancias entran y salen</b>.</td><td>La muralla con puertas</td></tr>
<tr><td><b>Citoplasma</b></td><td>Medio acuoso donde están los organelos y ocurren muchas reacciones.</td><td>Las calles de la ciudad</td></tr>
<tr><td><b>Núcleo</b></td><td>Guarda el <b>ADN</b> (material genético) y <b>controla</b> las actividades de la célula.</td><td>La alcaldía</td></tr>
<tr><td><b>Mitocondria</b></td><td>Realiza la <b>respiración celular</b>: obtiene <b>energía</b> de los nutrientes (glucosa) usando oxígeno.</td><td>La central eléctrica</td></tr>
</table>`,
`<h3>Los talleres de la célula</h3>
<table class="tabla">
<tr><th>Estructura</th><th>Función</th></tr>
<tr><td><b>Ribosomas</b></td><td><b>Fabrican proteínas</b>. Están en todas las células, también en las bacterias.</td></tr>
<tr><td><b>Retículo endoplasmático</b></td><td>Red de membranas que transporta sustancias. El <b>rugoso</b> tiene ribosomas y fabrica proteínas; el <b>liso</b> fabrica lípidos.</td></tr>
<tr><td><b>Aparato de Golgi</b></td><td><b>Modifica, empaca y distribuye</b> las proteínas (como una oficina de correos).</td></tr>
<tr><td><b>Lisosomas</b></td><td>Contienen enzimas que <b>digieren</b> sustancias dentro de la célula (típicos de la célula animal).</td></tr>
</table>`,
`<h3>Las estructuras propias de la célula vegetal</h3>
<table class="tabla">
<tr><th>Estructura</th><th>Función</th></tr>
<tr><td><b>Pared celular</b></td><td>Capa <b>rígida de celulosa</b> por fuera de la membrana: da forma, soporte y protección.</td></tr>
<tr><td><b>Cloroplastos</b></td><td>Tienen <b>clorofila</b> y realizan la <b>fotosíntesis</b>: usan la luz para fabricar glucosa.</td></tr>
<tr><td><b>Vacuola central</b></td><td>Almacena agua y sustancias; al llenarse mantiene la célula firme (turgente).</td></tr>
</table>
<div class="dato">No confundas: la <b>mitocondria</b> libera energía de los alimentos (está en animales y plantas); el <b>cloroplasto</b> fabrica alimento con la luz (solo en plantas y algas).</div>`
      ]},

      { tipo: 'leccion', titulo: 'Células especializadas', kael: 'Las células no son todas iguales: cada una tiene la forma de su trabajo. Como yo: forma de ninja, trabajo de ninja.', min: 3, paginas: [
`<h3>La forma depende de la función</h3>
<p>En un ser pluricelular, las células se <b>especializan</b>: su forma y sus organelos se adaptan al trabajo que hacen.</p>
<table class="tabla">
<tr><th>Célula</th><th>Función</th><th>Cómo se adapta</th></tr>
<tr><td><b>Neurona</b></td><td>Transmite impulsos nerviosos.</td><td>Prolongaciones largas (dendritas y axón) para comunicarse con otras células.</td></tr>
<tr><td><b>Célula muscular</b></td><td>Se contrae para producir movimiento.</td><td>Alargada y con <b>muchas mitocondrias</b>, porque necesita mucha energía.</td></tr>
<tr><td><b>Célula intestinal</b></td><td>Absorbe los nutrientes de los alimentos.</td><td><b>Microvellosidades</b> que aumentan la superficie de absorción.</td></tr>
<tr><td><b>Célula pancreática</b></td><td>Fabrica y secreta enzimas digestivas e insulina.</td><td>Mucho retículo endoplasmático rugoso y aparato de Golgi (fabrica y exporta proteínas).</td></tr>
<tr><td><b>Glóbulo rojo</b></td><td>Transporta oxígeno en la sangre.</td><td>Forma de disco y, en los mamíferos, sin núcleo: más espacio para la hemoglobina.</td></tr>
</table>`
      ]},

      { tipo: 'rotular', titulo: 'Rotula la célula animal', min: 3,
        instrucciones: 'Lee el nombre de la estructura y toca su número en el esquema (o en los botones).',
        svg: SVG_ANIMAL,
        marcas: [
          { x: 24, y: 150, nombre: 'Membrana plasmática', info: 'controla lo que entra y sale de la célula.' },
          { x: 215, y: 258, nombre: 'Citoplasma', info: 'medio acuoso donde están los organelos.' },
          { x: 200, y: 120, lx: 205, ly: 66, nombre: 'Núcleo', info: 'guarda el ADN y controla la célula.' },
          { x: 322, y: 100, lx: 384, ly: 64, nombre: 'Mitocondria', info: 'obtiene energía de los nutrientes (respiración celular).' },
          { x: 126, y: 216, lx: 72, ly: 248, nombre: 'Ribosomas', info: 'fabrican proteínas.' },
          { x: 272, y: 192, lx: 312, ly: 256, nombre: 'Retículo endoplasmático', info: 'red que transporta sustancias; el rugoso tiene ribosomas.' },
          { x: 125, y: 104, lx: 82, ly: 62, nombre: 'Aparato de Golgi', info: 'modifica, empaca y distribuye proteínas.' },
          { x: 330, y: 200, lx: 392, ly: 196, nombre: 'Lisosoma', info: 'digiere sustancias con sus enzimas.' }
        ]},

      { tipo: 'rotular', titulo: 'Rotula la célula vegetal', min: 3,
        instrucciones: 'Ahora la célula vegetal: fíjate en las estructuras que la célula animal no tiene.',
        svg: SVG_VEGETAL,
        marcas: [
          { x: 210, y: 20, nombre: 'Pared celular', info: 'capa rígida de celulosa: forma y protección.' },
          { x: 34, y: 200, nombre: 'Membrana plasmática', info: 'está por dentro de la pared y controla lo que entra y sale.' },
          { x: 235, y: 150, nombre: 'Vacuola central', info: 'almacena agua; mantiene firme a la célula.' },
          { x: 82, y: 92, lx: 140, ly: 58, nombre: 'Núcleo', info: 'guarda el ADN; en la vegetal suele quedar a un lado.' },
          { x: 92, y: 226, lx: 58, ly: 252, nombre: 'Cloroplasto', info: 'realiza la fotosíntesis gracias a la clorofila.' },
          { x: 368, y: 150, lx: 362, ly: 100, nombre: 'Mitocondria', info: 'las plantas también la tienen: obtiene energía.' },
          { x: 75, y: 160, nombre: 'Citoplasma', info: 'medio donde están los organelos.' }
        ]},

      { tipo: 'clasificar', titulo: '¿Animal, vegetal o ambas?', min: 3,
        instrucciones: '¿En qué célula encuentras cada estructura?',
        grupos: ['Solo vegetal', 'Solo animal', 'Ambas'],
        items: [
          ['Pared celular de celulosa', 0],
          ['Lisosomas', 1],
          ['Núcleo', 2],
          ['Cloroplastos', 0],
          ['Centríolos', 1],
          ['Mitocondrias', 2],
          ['Vacuola grande central', 0],
          ['Membrana plasmática', 2],
          ['Ribosomas', 2]
        ]},

      { tipo: 'emparejar', titulo: 'Científicos de la célula', min: 3,
        instrucciones: 'Une a cada científico con su aporte.',
        pares: [
          ['Robert Hooke (1665)', 'Vio celdillas en el corcho y las llamó «células»'],
          ['Anton van Leeuwenhoek', 'Primero en observar microorganismos vivos'],
          ['Matthias Schleiden (1838)', 'Las plantas están formadas por células'],
          ['Theodor Schwann (1839)', 'Los animales están formados por células'],
          ['Rudolf Virchow (1855)', 'Toda célula proviene de otra célula']
        ]},

      { tipo: 'jefe', titulo: 'Jefe: El Virus Invasor', min: 8,
        jefe: { nombre: 'El Virus Invasor', sprite: 'arquero_kitsara', sala: 'cachorro_fenrik',
          entrada: '«¡Voy a entrar en tus células y a desordenar todos sus organelos!» Defiende la ciudadela: cada respuesta correcta es una muralla que resiste.',
          kael: 'Dato real, para que no te engañe: los virus ni siquiera son células. Por eso necesitan invadir una. Y este se disfrazó de zorro arquero, porque sí.',
          burlas: ['¡Membrana perforada! Ya estoy dentro.', '¿Eso era la mitocondria? Ja, ni la encuentras.', '¡Me copio en tus ribosomas mientras te equivocas!', 'Tu núcleo no sabe dónde está su ADN.'] },
        preguntas: [
          { q: '¿Qué observó Robert Hooke en 1665 al mirar un trozo de corcho con su microscopio?',
            o: ['Pequeñas celdillas, a las que llamó «células»',
                'Bacterias y otros microorganismos vivos nadando en una gota de agua',
                'El núcleo de las células vegetales con su material genético',
                'Las mitocondrias produciendo la energía de las células del árbol'], c: 0,
            por: 'Hooke vio las paredes de células muertas del corcho, que parecían celdillas, y les dio el nombre de «células».' },
          { q: '¿Quién fue el primero en observar microorganismos vivos, a los que llamó «animálculos»?',
            o: ['Robert Hooke, al estudiar láminas de corcho',
                'Rudolf Virchow, al estudiar enfermedades humanas',
                'Anton van Leeuwenhoek',
                'Matthias Schleiden, al observar tejidos de plantas'], c: 2,
            por: 'Leeuwenhoek fabricó microscopios muy potentes para su época y observó bacterias y protozoos vivos.' },
          { q: 'Schleiden y Schwann aportaron a la teoría celular al concluir que…',
            o: ['las células solo existen en los animales, pero no en las plantas',
                'plantas y animales están formados por células',
                'las células se forman solas a partir de materia sin vida',
                'los microorganismos no están formados por ninguna célula'], c: 1,
            por: 'Schleiden (1838) lo concluyó para las plantas y Schwann (1839) para los animales. Así nació la teoría celular.' },
          { q: 'Virchow resumió su idea con la frase «Omnis cellula e cellula». ¿Qué postulado expresa?',
            o: ['Todos los seres vivos están formados por una sola célula gigante',
                'La célula es la parte más pequeña de la materia que existe',
                'Las células pueden aparecer de la nada si hay agua y calor',
                'Toda célula proviene de otra célula que ya existía'], c: 3,
            por: '«Toda célula proviene de otra célula»: es el postulado de la célula como unidad de origen.' },
          { q: '¿Qué característica tiene una célula procarionte, como una bacteria?',
            o: ['Tiene un núcleo rodeado por una membrana que protege su ADN',
                'Su ADN está en el citoplasma, sin núcleo definido',
                'Posee cloroplastos y una gran vacuola central como las plantas',
                'Está formada por muchos organelos rodeados de membranas'], c: 1,
            por: 'Las procariontes no tienen núcleo definido ni organelos con membrana: su ADN queda en el citoplasma.' },
          { q: '¿Cuáles de estas estructuras tienen las células vegetales pero NO las animales?',
            o: ['Pared celular y cloroplastos',
                'Núcleo y membrana plasmática',
                'Citoplasma y mitocondrias en su interior',
                'Ribosomas y la membrana que rodea la célula'], c: 0,
            por: 'La pared celular de celulosa y los cloroplastos son exclusivos de la célula vegetal. Lo demás lo tienen ambas.' },
          { q: '¿Cuál es la función de la membrana plasmática?',
            o: ['Guardar el material genético que controla toda la célula',
                'Fabricar las proteínas que la célula necesita para vivir',
                'Controlar qué sustancias entran y salen de la célula',
                'Captar la luz del sol para producir glucosa por fotosíntesis'], c: 2,
            por: 'La membrana es el límite de la célula y regula el paso de sustancias. El ADN está en el núcleo y las proteínas se fabrican en los ribosomas.' },
          { q: '¿En qué organelo se realiza la respiración celular, que obtiene energía de los nutrientes?',
            o: ['En el núcleo, donde se guarda el ADN',
                'En la pared celular, que rodea a la célula',
                'En la vacuola, que almacena agua y sales',
                'En la mitocondria'], c: 3,
            por: 'La mitocondria usa glucosa y oxígeno para liberar la energía que la célula necesita.' },
          { q: '¿Qué función cumplen los ribosomas?',
            o: ['Fabricar proteínas',
                'Digerir sustancias con sus enzimas',
                'Realizar la fotosíntesis con la clorofila',
                'Almacenar agua y dar rigidez a la planta'], c: 0,
            por: 'Los ribosomas fabrican proteínas. Digerir es tarea de los lisosomas; la fotosíntesis, de los cloroplastos.' },
          { q: '¿Qué organelo realiza la fotosíntesis en las células vegetales?',
            o: ['La mitocondria, la central de energía de la célula',
                'El cloroplasto',
                'El aparato de Golgi, que empaca las proteínas',
                'El núcleo, donde está el material genético'], c: 1,
            por: 'El cloroplasto tiene clorofila y usa la luz para fabricar glucosa.' },
          { q: '¿Qué organelo modifica, empaca y distribuye las proteínas, como una «oficina de correos»?',
            o: ['El lisosoma, que digiere las sustancias dentro de la célula',
                'La pared celular, que protege y da forma a la célula',
                'La vacuola central, que almacena agua y nutrientes',
                'El aparato de Golgi'], c: 3,
            por: 'El aparato de Golgi recibe las proteínas, las modifica, las empaca y las envía a donde se necesitan.' },
          { q: 'Las células musculares tienen muchísimas mitocondrias. ¿Cómo se explica?',
            o: ['Porque necesitan guardar mucho material genético para funcionar',
                'Porque deben fabricar glucosa con la luz del sol todo el día',
                'Porque necesitan mucha energía para contraerse',
                'Porque las mitocondrias les dan una forma alargada y rígida'], c: 2,
            por: 'Contraerse requiere mucha energía, y la mitocondria es el organelo que la obtiene: la estructura se adapta a la función.' }
        ]}
    ],
    resumen: `<h3>Apuntes · La célula</h3>
<ul>
<li><b>Científicos:</b> Hooke (1665, corcho, «células») · Leeuwenhoek (1670s, microorganismos vivos) · Schleiden (1838, plantas) · Schwann (1839, animales) · Virchow (1855, «toda célula proviene de otra célula»).</li>
<li><b>Postulados:</b> unidad estructural, funcional, de origen y genética.</li>
<li><b>Procarionte:</b> sin núcleo definido (ADN en el citoplasma), sin organelos con membrana; bacterias. <b>Eucarionte:</b> con núcleo y organelos; animales, plantas, hongos, protozoos.</li>
<li><b>Solo vegetal:</b> pared celular (celulosa), cloroplastos, vacuola grande central. <b>Típico animal:</b> lisosomas, centríolos.</li>
<li><b>Funciones:</b> membrana (controla el paso) · citoplasma (medio) · núcleo (ADN, control) · mitocondria (energía, respiración celular) · ribosomas (proteínas) · retículo endoplasmático (transporte; rugoso y liso) · Golgi (empaca y distribuye) · lisosomas (digestión) · cloroplasto (fotosíntesis) · vacuola (almacena agua).</li>
<li><b>Especializadas:</b> neurona (impulsos) · muscular (contracción, muchas mitocondrias) · intestinal (absorción, microvellosidades) · pancreática (secreta enzimas) · glóbulo rojo (oxígeno).</li>
</ul>`
  },

  /* ═════════════════════════ MUNDO 2 · CIRCUITO ELÉCTRICO ═════════════════════════ */
  {
    id: 'm2',
    nombre: 'La Central Eléctrica',
    tema: 'El circuito eléctrico',
    sala: 'grieta_caos',
    color: '#F5C542',
    intro: 'Segundo mundo: la electricidad. Partes de un circuito, voltaje, corriente y resistencia, circuitos en serie y en paralelo y la instalación de tu casa. Al final, el Cortocircuito.',
    invitado: { who: 'karrgh', anim: 'idle', nombre: 'Karrgh, alfa de la tormenta', color: '#8FC0F0',
      saludo: '¡AUUU! ¡El rayo es mío! Pero en un cable… la energía viaja ordenada. Aprende a dominarla.',
      kael: 'Karrgh es fan de los rayos. Traducción: la electricidad sirve si la controlas con un circuito. Si no, terminas como su pelaje: todo erizado.',
      victoria: '¡AUUU! ¡Circuito cerrado, energía dominada!' },
    etapas: [
      { tipo: 'leccion', titulo: 'Las partes de un circuito', kael: 'Un circuito es como una pista de carreras: si se corta en un punto, nadie llega a la meta.', min: 4, paginas: [
`<h3>¿Qué es un circuito eléctrico?</h3>
<p>Es un <b>camino cerrado</b> por el que circulan cargas eléctricas (electrones). A ese flujo de cargas se le llama <b>corriente eléctrica</b>.</p>
<table class="tabla">
<tr><th>Elemento</th><th>Función</th><th>Ejemplo</th></tr>
<tr><td><b>Fuente o generador</b></td><td>Entrega la energía que impulsa la corriente.</td><td>Pila, batería, enchufe</td></tr>
<tr><td><b>Conductores</b></td><td>Conectan los elementos y permiten el paso de la corriente.</td><td>Cables de cobre</td></tr>
<tr><td><b>Receptor o consumidor</b></td><td>Transforma la energía eléctrica en otra: luz, calor, movimiento, sonido.</td><td>Ampolleta, motor, parlante</td></tr>
<tr><td><b>Interruptor</b></td><td>Abre o cierra el circuito.</td><td>Interruptor de la luz</td></tr>
</table>
<div class="dato"><b>Circuito cerrado:</b> el camino está completo y circula corriente. <b>Circuito abierto:</b> el camino está cortado (interruptor abierto, cable suelto, ampolleta fundida) y no circula corriente.</div>`,
`<h3>Conductores y aislantes</h3>
<table class="tabla">
<tr><th>Conductores</th><th>Aislantes</th></tr>
<tr><td>Dejan pasar fácilmente la corriente: <b>metales</b> como el cobre, el aluminio y el hierro; también el grafito y el agua con sales.</td><td>Casi no dejan pasar la corriente: <b>plástico, goma, vidrio, madera seca, cerámica</b>.</td></tr>
</table>
<p>Por eso los cables son de <b>cobre</b> por dentro (conducen) y de <b>plástico</b> por fuera (aíslan y nos protegen).</p>
<div class="dato"><img class="ico" src="../../shared/gaming/arte/iconos/ico_alerta.png" alt=""> El agua de la llave tiene sales disueltas y conduce: nunca toques artefactos eléctricos con las manos mojadas.</div>`
      ]},

      { tipo: 'leccion', titulo: 'Voltaje, corriente y resistencia', kael: 'Tres magnitudes y una fórmula. Tranquilo: es multiplicar y dividir, nada de magia negra.', min: 5, paginas: [
`<h3>Las tres magnitudes</h3>
<table class="tabla">
<tr><th>Magnitud</th><th>Qué es</th><th>Unidad</th><th>Se mide con</th></tr>
<tr><td><b>Voltaje</b> o diferencia de potencial (V)</td><td>La «fuerza» que empuja a las cargas: energía que entrega la fuente.</td><td>voltio (V)</td><td>Voltímetro</td></tr>
<tr><td><b>Intensidad de corriente</b> (I)</td><td>Cantidad de carga que pasa por un punto cada segundo.</td><td>amperio (A)</td><td>Amperímetro</td></tr>
<tr><td><b>Resistencia</b> (R)</td><td>Oposición de un material al paso de la corriente.</td><td>ohm (Ω)</td><td>Óhmetro</td></tr>
</table>
<div class="dato">Comparación con el agua: el <b>voltaje</b> es la presión que empuja el agua, la <b>corriente</b> es cuánta agua pasa y la <b>resistencia</b> es qué tan angosta es la cañería.</div>`,
`<h3>La ley de Ohm</h3>
<p class="formula" style="font-size:1.3rem;text-align:center"><b>V = I · R</b> &nbsp;→&nbsp; <b>I = V ÷ R</b> &nbsp;→&nbsp; <b>R = V ÷ I</b></p>
<p><b>Ejemplo:</b> una ampolleta de <b>6 Ω</b> conectada a una pila de <b>12 V</b>: I = 12 ÷ 6 = <b>2 A</b>.</p>
<p><b>Relaciones que hay que entender:</b></p>
<ul>
<li>Si la <b>resistencia aumenta</b> (y el voltaje no cambia), la <b>corriente disminuye</b>.</li>
<li>Si el <b>voltaje aumenta</b> (y la resistencia no cambia), la <b>corriente aumenta</b>.</li>
</ul>`,
`<h3>Potencia y energía</h3>
<ul>
<li><b>Potencia (P):</b> rapidez con que un artefacto transforma la energía eléctrica. Se mide en <b>watt (W)</b>. <span class="formula"><b>P = V · I</b></span>. Ejemplo: 12 V × 2 A = 24 W.</li>
<li><b>Energía consumida (E):</b> depende de la potencia y del tiempo de uso: <span class="formula"><b>E = P · t</b></span>. En las casas se cobra en <b>kilowatt-hora (kWh)</b>.</li>
</ul>
<div class="dato">Ejemplo: una estufa de 1000 W (1 kW) encendida 3 horas consume 1 kW × 3 h = <b>3 kWh</b>. El medidor de la casa cuenta los kWh y la cuenta de la luz los cobra.</div>`
      ]},

      { tipo: 'leccion', titulo: 'Circuitos en serie y en paralelo', kael: 'Serie o paralelo: la diferencia entre que se apague toda la casa o solo una ampolleta.', min: 4, paginas: [
`<h3>Dos formas de conectar</h3>
<table class="tabla">
<tr><th></th><th>En serie</th><th>En paralelo</th></tr>
<tr><td>Caminos</td><td><b>Un solo camino</b>: los receptores van uno detrás de otro.</td><td><b>Varios caminos</b> (ramas): cada receptor tiene su propia rama.</td></tr>
<tr><td>Corriente</td><td>La <b>misma</b> por todos los receptores.</td><td>Se <b>reparte</b> entre las ramas; la total es la suma.</td></tr>
<tr><td>Voltaje</td><td>Se <b>reparte</b> entre los receptores.</td><td>Cada rama recibe el voltaje <b>completo</b>.</td></tr>
<tr><td>Resistencia total</td><td>La <b>suma</b> de las resistencias.</td><td><b>Menor</b> que la de cada rama.</td></tr>
<tr><td>Si uno se funde</td><td><b>Se apagan todos</b>: se corta el único camino.</td><td>Los demás <b>siguen funcionando</b>.</td></tr>
<tr><td>Al agregar ampolletas</td><td>Brillan <b>menos</b>.</td><td>Brillan <b>igual</b>, pero se consume más energía.</td></tr>
</table>
<div class="dato">Ejemplos: las luces navideñas antiguas estaban en <b>serie</b> (si se quemaba una, se apagaba toda la guirnalda); los enchufes de la casa están en <b>paralelo</b>.</div>`
      ]},

      { tipo: 'circuito', titulo: 'Laboratorio: serie contra paralelo', min: 5,
        instrucciones: 'Usa el simulador para cumplir las misiones. Puedes cambiar el tipo de circuito, agregar o quitar ampolletas, abrir o cerrar el interruptor y fundir una ampolleta tocándola. Pila de 12 V y ampolletas de 6 Ω.',
        voltaje: 12, resistencia: 6,
        misiones: [
          { texto: 'Cierra el interruptor y enciende una ampolleta.',
            cumple: s => s.cerrado && s.I > 0,
            explica: 'Con el interruptor cerrado, el camino queda completo: la corriente sale de la pila, pasa por la ampolleta y vuelve. I = 12 V ÷ 6 Ω = 2 A.' },
          { texto: 'En serie, conecta 3 ampolletas. ¿Brillan más o menos que una sola?',
            cumple: s => s.modo === 'serie' && s.n === 3 && s.I > 0,
            explica: 'Brillan menos: en serie las resistencias se suman (18 Ω), la corriente baja a 0,67 A y los 12 V se reparten entre las tres (4 V cada una).' },
          { texto: 'Cambia a paralelo con 3 ampolletas. ¿Qué pasa con el brillo?',
            cumple: s => s.modo === 'paralelo' && s.n === 3 && s.cerrado && s.fundida < 0,
            explica: 'Cada ampolleta recibe los 12 V completos y brilla al máximo. Pero la corriente total sube a 6 A: se consume más energía.' },
          { texto: 'En paralelo, funde una ampolleta tocándola. ¿Se apagan las otras?',
            cumple: s => s.modo === 'paralelo' && s.cerrado && s.n >= 2 && s.fundida >= 0 && s.fundida < s.n,
            explica: 'No: cada ampolleta está en su propia rama. Por eso los artefactos de una casa se conectan en paralelo.' },
          { texto: 'Ahora en serie, con 2 o 3 ampolletas, funde una. ¿Qué pasa?',
            cumple: s => s.modo === 'serie' && s.cerrado && s.n >= 2 && s.fundida >= 0 && s.fundida < s.n,
            explica: 'Se apagan todas: en serie hay un solo camino y, si se corta en un punto, deja de circular corriente por todo el circuito.' }
        ]},

      { tipo: 'leccion', titulo: 'La electricidad en tu casa', kael: 'La parte práctica: por qué salta el automático cuando enchufas todo al mismo alargador. Sí, te estoy mirando.', min: 4, paginas: [
`<h3>El circuito domiciliario</h3>
<ul>
<li>En Chile, la red eléctrica de las casas entrega <b>220 V</b> de corriente alterna.</li>
<li>Los enchufes y las luces están conectados <b>en paralelo</b>: cada artefacto recibe los 220 V y funciona por separado.</li>
<li><b>Medidor:</b> registra la energía consumida en <b>kWh</b>.</li>
<li><b>Tablero eléctrico:</b> tiene los <b>disyuntores o «automáticos»</b>, que <b>cortan la corriente</b> si hay una sobrecarga o un cortocircuito, y el <b>diferencial</b>, que corta si detecta una fuga de corriente (protege a las personas de descargas).</li>
<li><b>Conexión a tierra:</b> desvía las fugas de corriente hacia el suelo.</li>
</ul>`,
`<h3>Riesgos y eficiencia energética</h3>
<table class="tabla">
<tr><th>Riesgo</th><th>Qué es</th></tr>
<tr><td><b>Cortocircuito</b></td><td>La corriente encuentra un camino casi sin resistencia (por ejemplo, dos cables pelados que se tocan): la corriente se dispara, los cables se calientan y puede haber un incendio.</td></tr>
<tr><td><b>Sobrecarga</b></td><td>Demasiados artefactos conectados a un mismo enchufe o alargador: pasa más corriente de la que el cable soporta.</td></tr>
</table>
<p><b>Eficiencia energética</b> es obtener el mismo resultado gastando menos energía:</p>
<ul>
<li>Una ampolleta <b>LED</b> transforma más energía en luz y menos en calor que una <b>incandescente</b>, que pierde la mayor parte como calor.</li>
<li>La <b>etiqueta de eficiencia energética</b> clasifica los artefactos por letras: la letra más alta de la escala indica el que menos consume.</li>
<li>Apagar luces que no se usan y desenchufar aparatos en espera (stand-by) ahorra energía.</li>
</ul>`
      ]},

      { tipo: 'clasificar', titulo: '¿Conductor o aislante?', min: 3,
        instrucciones: 'Decide si cada material deja pasar la corriente (conductor) o no (aislante).',
        grupos: ['Conductor', 'Aislante'],
        items: [
          ['Cobre', 0], ['Plástico', 1], ['Aluminio', 0], ['Goma', 1], ['Grafito (mina del lápiz)', 0],
          ['Vidrio', 1], ['Agua con sal', 0], ['Madera seca', 1], ['Hierro', 0], ['Cerámica', 1]
        ]},

      { tipo: 'emparejar', titulo: 'Magnitudes y unidades', min: 3,
        instrucciones: 'Une cada magnitud con su unidad o con lo que la describe.',
        pares: [
          ['Voltaje', 'voltio (V), se mide con voltímetro'],
          ['Intensidad de corriente', 'amperio (A), se mide con amperímetro'],
          ['Resistencia', 'ohm (Ω)'],
          ['Potencia', 'watt (W)'],
          ['Energía consumida en la casa', 'kilowatt-hora (kWh)'],
          ['Ley de Ohm', 'V = I · R']
        ]},

      { tipo: 'jefe', titulo: 'Jefe: El Cortocircuito', min: 8,
        jefe: { nombre: 'El Cortocircuito', sprite: 'vastago_pyrakkan', sala: 'pozo_sombras',
          entrada: '«¡Cables pelados, corriente sin control, todo arde!» Domina la electricidad: cada respuesta correcta baja el automático en su cara.',
          kael: 'Un bicho de fuego como cortocircuito. Bastante apropiado: eso es lo que provoca uno de verdad.',
          burlas: ['¡Bzzzt! Sobrecarga total.', '¡Saltó el automático de tu cerebro!', '¡Esa respuesta tiene resistencia cero!', '¡Más corriente, más fuego, más errores!'] },
        preguntas: [
          { q: '¿Qué función cumple la pila o batería en un circuito eléctrico?',
            o: ['Abrir y cerrar el paso de la corriente cuando la persona lo decide',
                'Entregar la energía que impulsa la corriente',
                'Transformar la energía eléctrica en luz, calor o movimiento',
                'Conectar los elementos del circuito mediante un material conductor'], c: 1,
            por: 'La pila es la fuente: entrega la energía (el voltaje) que impulsa la corriente. Abrir y cerrar es del interruptor; transformar la energía, del receptor.' },
          { q: '¿Por qué no se enciende una ampolleta si el interruptor está abierto?',
            o: ['Porque el interruptor abierto aumenta el voltaje de la pila hasta quemarla',
                'Porque la ampolleta solo funciona en circuitos conectados en paralelo',
                'Porque los cables de cobre dejan de conducir cuando no hay luz',
                'Porque el circuito queda abierto y no circula corriente'], c: 3,
            por: 'Con el interruptor abierto, el camino de la corriente está cortado: es un circuito abierto.' },
          { q: '¿Cuál de estos materiales es un buen conductor eléctrico?',
            o: ['El cobre',
                'El plástico que cubre los cables de la casa',
                'La goma de los guantes de un electricista',
                'El vidrio de una ventana o de una botella'], c: 0,
            por: 'El cobre, como los demás metales, es buen conductor. Plástico, goma y vidrio son aislantes.' },
          { q: '¿Qué mide el amperímetro y en qué unidad?',
            o: ['El voltaje de la pila, en voltios (V)',
                'La resistencia de un material, en ohm (Ω)',
                'La intensidad de corriente, en amperios',
                'La energía que se consume en una casa, en kilowatt-hora (kWh)'], c: 2,
            por: 'El amperímetro mide la intensidad de corriente, en amperios (A). El voltímetro mide voltios y el medidor de la casa, kWh.' },
          { q: 'Según la ley de Ohm (V = I · R), si una ampolleta de 6 Ω se conecta a una pila de 12 V, ¿qué corriente circula?',
            o: ['72 A, porque se multiplican el voltaje y la resistencia',
                '18 A, porque se suman el voltaje y la resistencia',
                '6 A, porque se restan el voltaje y la resistencia',
                '2 A'], c: 3,
            por: 'I = V ÷ R = 12 V ÷ 6 Ω = 2 A.' },
          { q: 'Si en un circuito la resistencia aumenta y el voltaje se mantiene igual, ¿qué pasa con la corriente?',
            o: ['Aumenta, porque más resistencia significa más energía para las cargas',
                'Disminuye',
                'Se mantiene igual, porque la corriente solo depende de la pila',
                'Cambia de sentido y empieza a circular hacia la pila'], c: 1,
            por: 'Por la ley de Ohm, I = V ÷ R: con el mismo voltaje, a mayor resistencia, menor corriente.' },
          { q: '¿Qué ocurre en un circuito en serie si una de las ampolletas se funde?',
            o: ['Se apagan todas, porque se corta el único camino',
                'Solo se apaga la ampolleta fundida y las demás siguen igual',
                'Las demás ampolletas brillan más, porque reciben su voltaje',
                'La pila se descarga de inmediato y el circuito se calienta'], c: 0,
            por: 'En serie hay un solo camino: si una ampolleta se funde, el circuito queda abierto y se apagan todas.' },
          { q: '¿Qué ventaja tiene conectar las ampolletas en paralelo?',
            o: ['Que la pila dura mucho más, porque el circuito consume menos energía',
                'Que se necesita un solo cable para conectar todas las ampolletas',
                'Cada ampolleta recibe todo el voltaje y funciona por separado',
                'Que al agregar más ampolletas todas brillan con menos intensidad'], c: 2,
            por: 'En paralelo cada rama recibe el voltaje completo y es independiente: si una falla, las otras siguen. Eso sí, se consume más energía.' },
          { q: 'En un circuito en serie con 3 ampolletas iguales, ¿cómo es la resistencia total?',
            o: ['Igual a la de una sola ampolleta, sin importar cuántas haya',
                'La suma de las tres resistencias',
                'Menor que la de una ampolleta, porque la corriente se reparte',
                'Cero, porque las ampolletas se anulan entre sí al estar unidas'], c: 1,
            por: 'En serie las resistencias se suman: con tres de 6 Ω, la resistencia total es 18 Ω.' },
          { q: '¿Cómo están conectados los artefactos de una casa en Chile?',
            o: ['En serie, para que todos se apaguen juntos al bajar el automático',
                'En serie, a 12 V, igual que las pilas de una linterna',
                'En paralelo, a 12 V, para que no haya riesgo de descargas',
                'En paralelo, a 220 V'], c: 3,
            por: 'Los artefactos de la casa están en paralelo y reciben 220 V cada uno, por eso funcionan de forma independiente.' },
          { q: '¿Para qué sirve el disyuntor o «automático» del tablero eléctrico?',
            o: ['Para medir cuántos kilowatt-hora consume la casa cada mes',
                'Para aumentar el voltaje cuando hay muchos artefactos encendidos',
                'Para cortar la corriente si hay sobrecarga o cortocircuito',
                'Para transformar la corriente alterna en continua dentro de la casa'], c: 2,
            por: 'El automático corta la corriente ante una sobrecarga o un cortocircuito, para evitar que los cables se recalienten. Los kWh los mide el medidor.' },
          { q: '¿Por qué una ampolleta LED es más eficiente que una incandescente?',
            o: ['Transforma más energía en luz y menos en calor',
                'Porque funciona sin electricidad, solo con la luz del sol del día',
                'Porque consume más energía y por eso ilumina con más fuerza',
                'Porque se conecta en serie con los demás artefactos de la casa'], c: 0,
            por: 'La incandescente pierde la mayor parte de la energía como calor; la LED aprovecha mucho más en luz: da la misma luz gastando menos.' }
        ]}
    ],
    resumen: `<h3>Apuntes · Circuito eléctrico</h3>
<ul>
<li><b>Circuito:</b> camino cerrado por el que circula corriente. Elementos: fuente (pila), conductores (cables), receptor (ampolleta, motor), interruptor. Abierto = no circula; cerrado = circula.</li>
<li><b>Conductores:</b> metales (cobre, aluminio, hierro), grafito, agua con sales. <b>Aislantes:</b> plástico, goma, vidrio, madera seca, cerámica.</li>
<li><b>Voltaje</b> (V, voltímetro) · <b>Corriente</b> (A, amperímetro) · <b>Resistencia</b> (Ω) · <b>Potencia</b> (W) · <b>Energía</b> (kWh).</li>
<li><b>Ley de Ohm:</b> V = I · R; I = V ÷ R. Más resistencia → menos corriente. <b>P = V · I</b>; <b>E = P · t</b>.</li>
<li><b>Serie:</b> un camino; misma corriente; el voltaje se reparte; las resistencias se suman; si una se funde, se apagan todas; más ampolletas = menos brillo.</li>
<li><b>Paralelo:</b> varias ramas; mismo voltaje en cada una; si una falla, las demás siguen; brillo igual; más consumo.</li>
<li><b>Casa en Chile:</b> 220 V, artefactos en paralelo; medidor (kWh); automáticos (cortan ante sobrecarga o cortocircuito); diferencial (fugas); tierra.</li>
<li><b>Eficiencia:</b> LED &gt; incandescente; etiqueta de eficiencia energética; apagar y desenchufar.</li>
</ul>`
  },

  /* ═════════════════════════ MUNDO 3 · MATERIA Y MODELOS ATÓMICOS ═════════════════════════ */
  {
    id: 'm3',
    nombre: 'El Laboratorio del Átomo',
    tema: 'Materia y modelos atómicos',
    sala: 'mercader',
    color: '#5AD0B0',
    intro: 'Tercer mundo: de qué está hecho todo. Clasificación de la materia, átomos y moléculas, y cómo cambió el modelo del átomo de Dalton a hoy. Jefe final: el Caos Primordial.',
    invitado: { who: 'renn', anim: 'idle', nombre: 'Renn, el muro', color: '#D49A6A',
      saludo: 'Todo está hecho de átomos. Hasta yo.',
      kael: 'Renn dijo una frase entera. Traducción: la materia se ordena en grupos, y el átomo se fue descubriendo de a poco, experimento por experimento.',
      victoria: 'Orden. Bien.' },
    etapas: [
      { tipo: 'leccion', titulo: 'Clasificación de la materia', kael: 'Sustancias puras, mezclas, elementos, compuestos… Es como ordenar el inventario de un juego.', min: 5, paginas: [
`<h3>¿Qué es la materia?</h3>
<p><b>Materia</b> es todo lo que tiene <b>masa</b> y ocupa un <b>volumen</b>: el aire, el agua, una roca, tú.</p>
<div class="piramide clasif">
  <div class="p1"><b>Materia</b></div>
  <div class="fila2"><div class="p2"><b>Sustancias puras</b><span>composición fija</span></div><div class="p3"><b>Mezclas</b><span>composición variable</span></div></div>
  <div class="fila2"><div class="p4"><b>Elementos</b><span>Fe, O₂, Au</span></div><div class="p4"><b>Compuestos</b><span>H₂O, NaCl, CO₂</span></div><div class="p5"><b>Homogéneas</b><span>agua con sal, aire</span></div><div class="p5"><b>Heterogéneas</b><span>agua con aceite</span></div></div>
</div>`,
`<h3>Sustancias puras</h3>
<p>Tienen una <b>composición fija</b> y propiedades constantes. No se pueden separar por métodos físicos.</p>
<ul>
<li><b>Elemento:</b> formado por <b>un solo tipo de átomo</b>. Ejemplos: hierro (Fe), oro (Au), oxígeno (O₂), carbono (C). Están en la <b>tabla periódica</b>.</li>
<li><b>Compuesto:</b> formado por <b>dos o más elementos unidos químicamente</b> en una proporción fija. Ejemplos: agua (H₂O), sal común (NaCl), dióxido de carbono (CO₂). Solo se separa en sus elementos con <b>métodos químicos</b> (por ejemplo, la electrólisis del agua).</li>
</ul>
<div class="dato">El agua (H₂O) es un compuesto aunque sea «una sola cosa»: está hecha de hidrógeno y oxígeno <b>unidos químicamente</b>.</div>`,
`<h3>Mezclas</h3>
<p>Dos o más sustancias juntas <b>sin unirse químicamente</b>, en proporción variable. Se separan por <b>métodos físicos</b>.</p>
<table class="tabla">
<tr><th>Mezcla homogénea</th><th>Mezcla heterogénea</th></tr>
<tr><td>Una sola fase: <b>no se distinguen</b> sus componentes. También se llama <b>disolución</b>. Ej.: agua con sal, aire, bebida, bronce.</td><td><b>Se distinguen</b> sus componentes a simple vista. Ej.: agua con aceite, ensalada, arena con piedras, granito.</td></tr>
</table>
<table class="tabla">
<tr><th>Método de separación</th><th>Sirve para…</th></tr>
<tr><td>Filtración</td><td>Separar un sólido no disuelto de un líquido (arena y agua).</td></tr>
<tr><td>Decantación</td><td>Separar líquidos que no se mezclan (agua y aceite) o un sólido que se va al fondo.</td></tr>
<tr><td>Evaporación</td><td>Recuperar un sólido disuelto (la sal del agua de mar).</td></tr>
<tr><td>Destilación</td><td>Separar líquidos por su distinto punto de ebullición.</td></tr>
<tr><td>Tamizado e imantación</td><td>Sólidos de distinto tamaño; separar materiales con hierro.</td></tr>
</table>`
      ]},

      { tipo: 'leccion', titulo: 'Átomos, moléculas e iones', kael: 'Partículas tan chicas que ni con el mejor microscopio de la escuela las ves. Igual mandan en todo.', min: 4, paginas: [
`<h3>El átomo y sus partículas</h3>
<p>El <b>átomo</b> es la unidad más pequeña de un elemento que conserva sus propiedades. Está formado por:</p>
<table class="tabla">
<tr><th>Partícula</th><th>Carga</th><th>Dónde está</th></tr>
<tr><td><b>Protón</b></td><td>Positiva (+)</td><td>En el núcleo</td></tr>
<tr><td><b>Neutrón</b></td><td>Sin carga (neutra)</td><td>En el núcleo</td></tr>
<tr><td><b>Electrón</b></td><td>Negativa (−)</td><td>Alrededor del núcleo</td></tr>
</table>
<ul>
<li><b>Número atómico (Z):</b> cantidad de <b>protones</b>. Identifica al elemento (todo átomo con 6 protones es carbono).</li>
<li>Un átomo <b>neutro</b> tiene igual número de protones que de electrones.</li>
<li>Casi toda la masa está en el <b>núcleo</b>; el electrón es muchísimo más liviano.</li>
</ul>`,
`<h3>Moléculas e iones</h3>
<ul>
<li><b>Molécula:</b> dos o más átomos unidos. Si son átomos iguales, es la molécula de un elemento (O₂); si son distintos, de un compuesto (H₂O, CO₂).</li>
<li><b>Ion:</b> átomo que ganó o perdió electrones. <b>Catión</b> (+): perdió electrones. <b>Anión</b> (−): ganó electrones.</li>
</ul>
<div class="dato">Lectura de una fórmula: <b>H₂O</b> = 2 átomos de hidrógeno + 1 de oxígeno. <b>CO₂</b> = 1 de carbono + 2 de oxígeno.</div>`
      ]},

      { tipo: 'leccion', titulo: 'La evolución de los modelos atómicos', kael: 'Cada científico tenía su modelo hasta que un experimento lo dejaba obsoleto. Como los celulares.', min: 6, paginas: [
`<h3>De la idea al primer modelo</h3>
<ul>
<li><b>Demócrito</b> (siglo V a. C.): propuso que la materia estaba formada por partículas indivisibles, los <b>átomos</b> («sin división»). Era una idea <b>filosófica</b>, sin experimentos.</li>
<li><b>John Dalton (1808), teoría atómica:</b>
  <ul>
  <li>La materia está formada por <b>átomos indivisibles e indestructibles</b> (esferas macizas).</li>
  <li>Los átomos de un mismo elemento son <b>iguales</b> entre sí; los de elementos distintos, <b>diferentes</b>.</li>
  <li>Los compuestos se forman al combinarse átomos en proporciones de números enteros sencillos.</li>
  <li>En una reacción química los átomos se <b>reordenan</b>: no se crean ni se destruyen.</li>
  </ul></li>
</ul>
<div class="dato">Modelo de Dalton = <b>esfera maciza</b>, como una bola de billar.</div>`,
`<h3>Thomson: el átomo tiene partes</h3>
<p><b>J. J. Thomson (1897)</b> experimentó con <b>tubos de rayos catódicos</b> y descubrió el <b>electrón</b>, una partícula con carga negativa. Conclusión: el átomo <b>sí se puede dividir</b>.</p>
<p>Su modelo (1904): una <b>esfera de carga positiva</b> con los <b>electrones incrustados</b>, como las pasas en un queque. Por eso se le llama <b>«budín de pasas»</b>. En total, el átomo es neutro.</p>`,
`<h3>Rutherford: el núcleo</h3>
<p><b>Ernest Rutherford (1911)</b> lanzó partículas alfa (positivas) contra una <b>lámina muy delgada de oro</b>:</p>
<table class="tabla">
<tr><th>Lo que observó</th><th>Lo que concluyó</th></tr>
<tr><td>Casi todas las partículas <b>atravesaron</b> la lámina.</td><td>El átomo es casi todo <b>espacio vacío</b>.</td></tr>
<tr><td>Algunas se <b>desviaron</b> y muy pocas <b>rebotaron</b>.</td><td>Existe un <b>núcleo</b> muy pequeño, denso y <b>positivo</b>, donde está casi toda la masa.</td></tr>
</table>
<p>Modelo <b>«planetario»</b>: los electrones giran alrededor del núcleo. Problema: según la física de la época, los electrones perderían energía y caerían al núcleo.</p>`,
`<h3>Bohr y el modelo actual</h3>
<ul>
<li><b>Niels Bohr (1913):</b> los electrones giran en <b>órbitas</b> circulares con <b>niveles de energía</b> definidos. Mientras están en su órbita no pierden energía; al <b>saltar</b> de un nivel a otro absorben o emiten energía (luz). Así explicó la luz que emite el hidrógeno.</li>
<li><b>Modelo actual (mecánico-cuántico, desde 1926, Schrödinger y otros):</b> no se puede saber la trayectoria exacta del electrón; se habla de <b>orbitales</b>: zonas donde es más <b>probable</b> encontrarlo (una «nube electrónica»).</li>
<li><b>James Chadwick (1932)</b> descubrió el <b>neutrón</b> en el núcleo.</li>
</ul>
<div class="dato">Idea clave para la prueba: los modelos cambiaron porque <b>nuevos experimentos aportaron nuevas evidencias</b>. Un modelo es una representación que se corrige cuando aparecen datos que no explica.</div>`
      ]},

      { tipo: 'clasificar', titulo: 'Ordena la materia', min: 4,
        instrucciones: 'Clasifica cada sustancia en el grupo que le corresponde.',
        grupos: ['Elemento', 'Compuesto', 'Mezcla homogénea', 'Mezcla heterogénea'],
        items: [
          ['Oro (Au)', 0], ['Agua (H₂O)', 1], ['Agua con sal disuelta', 2], ['Agua con aceite', 3],
          ['Oxígeno (O₂)', 0], ['Sal común (NaCl)', 1], ['Aire', 2], ['Ensalada', 3],
          ['Hierro (Fe)', 0], ['Dióxido de carbono (CO₂)', 1], ['Bronce (cobre y estaño)', 2], ['Arena con piedras', 3]
        ]},

      { tipo: 'ordenar', titulo: 'Línea de tiempo del átomo', min: 3,
        instrucciones: 'Ordena los modelos y descubrimientos del más antiguo al más reciente.',
        items: [
          ['Demócrito imagina partículas indivisibles: los átomos', 'siglo V a. C.'],
          ['Dalton: átomos como esferas macizas e indivisibles', '1808'],
          ['Thomson descubre el electrón', '1897'],
          ['Rutherford y la lámina de oro: el núcleo', '1911'],
          ['Bohr: electrones en órbitas con niveles de energía', '1913'],
          ['Modelo actual: orbitales y nube de probabilidad', '1926'],
          ['Chadwick descubre el neutrón', '1932']
        ]},

      { tipo: 'emparejar', titulo: 'Cada modelo con su idea', min: 3,
        instrucciones: 'Une cada modelo atómico con su descripción.',
        pares: [
          ['Dalton', 'Esfera maciza, indivisible e indestructible'],
          ['Thomson', 'Esfera positiva con electrones incrustados («budín de pasas»)'],
          ['Rutherford', 'Núcleo pequeño, denso y positivo; átomo casi vacío'],
          ['Bohr', 'Electrones en órbitas con niveles de energía'],
          ['Modelo actual', 'Orbitales: zonas de probabilidad del electrón']
        ]},

      { tipo: 'jefe', titulo: 'Jefe final: El Caos Primordial', min: 10,
        jefe: { nombre: 'El Caos Primordial', sprite: 'vastago_pyrakkan_elite', sala: 'buhonero_pyrakkan',
          entrada: '«¡Átomos sin orden, mezclas sin nombre, materia sin clasificar!» Es el jefe final: pon orden en el universo con todo lo que aprendiste.',
          kael: 'El jefe final es el desorden en persona. Bueno, en lagarto de fuego. Ordénalo a punta de respuestas.',
          burlas: ['¡Mezcla todo con todo!', '¡Tu átomo se desarmó!', '¡Ja! Eso es tan indivisible como tu concentración.', '¡Caos, caos, caos!'] },
        preguntas: [
          { q: '¿Qué es una sustancia pura?',
            o: ['Cualquier mezcla que se vea transparente, como el agua de la llave',
                'Una mezcla de varias sustancias que se puede separar con un filtro',
                'Todo material que proviene de la naturaleza y no de una fábrica',
                'Materia de composición fija, como un elemento o un compuesto'], c: 3,
            por: 'Una sustancia pura tiene composición fija y propiedades constantes: puede ser un elemento o un compuesto.' },
          { q: '¿Cuál de estos es un compuesto?',
            o: ['El agua (H₂O)',
                'El oro (Au), un metal precioso',
                'El oxígeno (O₂) que respiramos',
                'El aire, formado por varios gases'], c: 0,
            por: 'El agua une químicamente dos elementos distintos (hidrógeno y oxígeno). El oro y el oxígeno son elementos; el aire es una mezcla.' },
          { q: '¿Por qué el agua con sal disuelta es una mezcla homogénea?',
            o: ['Porque la sal y el agua se combinan químicamente y forman un elemento nuevo',
                'Porque se pueden ver a simple vista los granos de sal flotando en el agua',
                'Porque tiene una sola fase y no se distinguen sus componentes',
                'Porque no se puede separar la sal del agua por ningún método físico'], c: 2,
            por: 'En una mezcla homogénea no se distinguen los componentes. Igual se separa por un método físico: la evaporación.' },
          { q: '¿Cuál de estos ejemplos es una mezcla heterogénea?',
            o: ['El aire limpio de una habitación',
                'El agua con aceite',
                'El agua potable con sales disueltas',
                'El bronce de una medalla, aleación de cobre y estaño'], c: 1,
            por: 'En el agua con aceite se distinguen dos capas: es heterogénea. El aire, el agua potable y el bronce son homogéneas.' },
          { q: '¿Qué método permite separar la arena del agua?',
            o: ['La filtración',
                'La destilación, que separa líquidos por su punto de ebullición',
                'La imantación, que atrae los materiales que tienen hierro',
                'Una reacción química que descompone el agua en hidrógeno y oxígeno'], c: 0,
            por: 'La arena no se disuelve en agua, así que el filtro la retiene y deja pasar el agua.' },
          { q: '¿Qué partícula del átomo tiene carga negativa y se mueve alrededor del núcleo?',
            o: ['El protón, que está en el núcleo',
                'El neutrón, que no tiene carga',
                'El núcleo completo del átomo',
                'El electrón'], c: 3,
            por: 'El electrón tiene carga negativa y está alrededor del núcleo. Protones (+) y neutrones (sin carga) están en el núcleo.' },
          { q: '¿Qué indica el número atómico (Z) de un elemento?',
            o: ['La cantidad de moléculas que forman una muestra del elemento',
                'El número de protones de su núcleo',
                'La suma de todos los átomos que hay en un gramo del elemento',
                'El año en que el elemento fue descubierto por los científicos'], c: 1,
            por: 'Z es el número de protones y es lo que identifica a cada elemento en la tabla periódica.' },
          { q: 'Según la teoría atómica de Dalton (1808), ¿cómo son los átomos?',
            o: ['Esferas positivas con electrones incrustados, como un budín de pasas',
                'Un núcleo pequeño y positivo con electrones girando alrededor',
                'Esferas macizas, indivisibles e indestructibles',
                'Nubes de probabilidad donde es posible encontrar a los electrones'], c: 2,
            por: 'Para Dalton, el átomo era una esfera maciza que no se podía dividir. Las otras opciones son Thomson, Rutherford y el modelo actual.' },
          { q: '¿Qué modelo atómico se conoce como «budín de pasas»?',
            o: ['El de Dalton, con esferas macizas e indivisibles',
                'El de Rutherford, con un núcleo pequeño y denso',
                'El de Bohr, con electrones en órbitas de energía fija',
                'El de Thomson'], c: 3,
            por: 'Thomson imaginó una esfera positiva con los electrones incrustados, como las pasas en un queque.' },
          { q: 'En el experimento de Rutherford, casi todas las partículas atravesaron la lámina de oro. ¿Qué concluyó?',
            o: ['Que el átomo es una esfera maciza, tal como había propuesto Dalton',
                'Que el átomo es casi todo espacio vacío',
                'Que los electrones están incrustados en una masa de carga positiva',
                'Que el oro no está formado por átomos, sino por una sola sustancia'], c: 1,
            por: 'Si casi todo atravesó la lámina, el átomo es mayormente vacío. Las pocas que rebotaron revelaron un núcleo pequeño, denso y positivo.' },
          { q: '¿Qué agregó Bohr al modelo de Rutherford?',
            o: ['Electrones en órbitas con niveles de energía definidos',
                'La idea de que el átomo es una esfera maciza e indivisible',
                'El descubrimiento de que los átomos tienen carga eléctrica',
                'La conclusión de que el átomo no tiene núcleo en su interior'], c: 0,
            por: 'Bohr propuso que los electrones giran en órbitas de energía fija y que, al saltar entre niveles, absorben o emiten energía.' },
          { q: '¿Por qué los modelos atómicos fueron cambiando con el tiempo?',
            o: ['Porque cada científico quiso imponer su opinión personal sin experimentos',
                'Porque los átomos cambiaron de forma a lo largo de los siglos',
                'Porque nuevos experimentos aportaron nuevas evidencias',
                'Porque los modelos antiguos fueron prohibidos por los gobiernos'], c: 2,
            por: 'Cada modelo se corrigió cuando un experimento mostró algo que no podía explicar: así avanza la ciencia.' }
        ]}
    ],
    resumen: `<h3>Apuntes · Materia y modelos atómicos</h3>
<ul>
<li><b>Materia:</b> tiene masa y volumen. <b>Sustancias puras</b> (composición fija): elementos (un tipo de átomo: Fe, Au, O₂) y compuestos (elementos unidos químicamente: H₂O, NaCl, CO₂). <b>Mezclas</b> (sin unión química): homogéneas (no se distinguen: agua con sal, aire, bronce) y heterogéneas (se distinguen: agua con aceite, ensalada).</li>
<li><b>Separación de mezclas:</b> filtración, decantación, evaporación, destilación, tamizado, imantación. Los compuestos solo se separan por métodos químicos.</li>
<li><b>Átomo:</b> protones (+, núcleo), neutrones (0, núcleo), electrones (−, alrededor). Z = número de protones. Neutro: protones = electrones. <b>Molécula:</b> átomos unidos. <b>Ion:</b> catión (+, perdió e⁻), anión (−, ganó e⁻).</li>
<li><b>Modelos:</b> Demócrito (idea, s. V a. C.) → Dalton (1808, esfera maciza) → Thomson (1897 electrón; budín de pasas) → Rutherford (1911, lámina de oro: núcleo positivo, átomo casi vacío) → Bohr (1913, órbitas con niveles de energía) → actual (orbitales, probabilidad). Chadwick: neutrón (1932).</li>
<li>Los modelos cambian con <b>nuevas evidencias</b>.</li>
</ul>`
  }
  ]
};

/* ══════════════════════════════════════════════════════════
   VOZ — misma biblia de voz que la guía de Historia (§6.9):
   tuteo, lenguaje limpio («¡El diabloh!», «¡Qué huezaso!»), sin burlarse del jugador.
   ══════════════════════════════════════════════════════════ */
JUEGO.voz = {
  intro: [
    ['kael', '¡Hey, tú! Sí, de nuevo yo. Bienvenido a El Reino de lo Invisible.'],
    ['kael', 'Esta vez la aventura es de Ciencias. ¡El diabloh! Ahora también tengo que saber de células y átomos.'],
    ['zayler', 'Y yo vuelvo a acompañarlos. Esta vez exploraremos lo que el ojo no ve: células, corrientes eléctricas y átomos.'],
    ['kael', 'Tres mundos: la célula, el circuito eléctrico y la materia con sus modelos atómicos. Justo lo que entra en tu prueba.'],
    ['kael', 'Hay lecciones, minijuegos nuevos (vas a rotular células y a armar circuitos) y un jefe al final de cada mundo.'],
    ['zayler', 'Cada respuesta correcta es un golpe de mi martillo. Cada error… lo recibo yo. Otra vez.'],
    ['kael', 'Ya sabe cómo es la cosa. Termina los tres mundos y la prueba de Ciencias va a ser pan comido.'],
    ['kael', 'Bueno, la pregunta de siempre: ¿quién juega esta vez?']
  ],
  regreso: ['¡Volviste al laboratorio! Las células te extrañaban.', '¡De vuelta! ¿Quién se pone la bata hoy?', 'Mira quién regresó. El Caos Primordial ya está nervioso.'],
  bien: ['¡Golpe directo!', 'Eso fue más preciso que un microscopio.', 'Así se responde. Me caes bien.', '¡Toma! Circuito cerrado, respuesta correcta.', 'Correcta. Zayler está orgulloso, aunque no lo diga.', '¡Bien! Eso fue pura ciencia.'],
  mal: ['¡El diabloh! Lee la explicación, que esa vuelve a aparecer.', '¡Qué huezaso! Tranquilo, se aprende fallando.', 'Uy. Anota esa para repasar.', 'Esa estaba difícil. Mira por qué y sigue.', 'Zayler recibió la descarga. Él aguanta; tú lee la explicación.'],
  leccion: ['Lección guardada. Siguiente.', 'Esto va a salir en la prueba, créeme.', 'Leído y archivado. Sigamos.', 'Más sabio que hace cinco minutos. Bien.'],
  perfecto: ['Sin un solo error. ¿Seguro que no eres científico disfrazado?', 'Perfecto. Hasta Rutherford aplaudiría.', 'Impecable. Me estás dejando sin trabajo.'],
  conErrores: ['Listo. Con algunos tropiezos, pero listo.', 'Terminado. Repasa los que fallaste y quedas impecable.', 'Hecho. Los errores son pistas de lo que hay que repasar.'],
  derrota: ['Caíste, pero los errores de abajo son el mapa para ganar. Léelos y vuelve.', '¡Qué huezaso! Nada grave: repasa los errores y revancha.', 'Hasta los mejores experimentos fallan. Reintenta.'],
  diploma: 'Lo lograste. Células, circuitos y átomos dominados. El Reino de lo Invisible ya no tiene secretos para ti. ¡A darlo todo en la prueba!'
};
