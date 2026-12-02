/* ══════════════════════════════════════════════════════════
   CONTENIDO — Guía-juego de Historia, 8° básico, Unidad 3
   Ilustración · Independencia de EE.UU. · Revolución Francesa
   Fuentes y verificación: INVESTIGACION.md (misma carpeta).
   Preguntas: c = índice de la correcta (0=A … 3=D). Reglas de §8
   de DOCUMENTACION_PROYECTO.md: reparto parejo A/B/C/D, sin rachas
   de 3 y la correcta nunca es (ni empata como) la más larga.
   Verificar con: node herramientas/verificar_preguntas.js
   ══════════════════════════════════════════════════════════ */

const JUEGO = {
  id: 'historia-repaso-u3-juego',
  titulo: 'Las Crónicas de la Razón',
  subtitulo: 'Ilustración, Independencia de EE.UU. y Revolución Francesa · Historia 8° básico',
  jugadores: [
    { id: 'p1', nick: 'Gabrielzaurio' },
    { id: 'p2', nick: 'Dani777' }
  ],
  vidasJefe: 4,
  guardado: 'historia-juego-u3:v1',   // clave original: conserva el progreso ya guardado
  etiqueta: 'Historia · 8° básico · Repaso para la prueba',
  portada: { fondo: 'fondo_titulo_supervivencia.jpg', escena: 'descanso' },
  diploma: '{nick} derrotó al Antiguo Régimen',

  mundos: [
  /* ═════════════════════════ MUNDO 1 ═════════════════════════ */
  {
    id: 'm1',
    nombre: 'La Biblioteca de la Razón',
    tema: 'La Ilustración',
    sala: 'mercader',
    color: '#E0B04A',
    invitado: { who: 'zayler', anim: 'idle_der', nombre: 'Zayler, Inquisidor del Alba', color: '#E8C66A',
      saludo: 'Soy Zayler, Inquisidor del Alba. La luz es mi arma, y en este mundo verás cómo unos pensadores iluminaron siglos de oscuridad con la razón.',
      kael: 'Traducción: lee con atención, que cuando habla de «la luz» ya no para. Y tiene razón, por desgracia.',
      victoria: 'La razón vence a la tiranía. Bien hecho, aprendiz: el siguiente mundo te espera.' },
    intro: 'Primer mundo: la Ilustración. Aquí se juntaron las ideas que derribaron reyes. Lee, practica y después enfrenta al Rey Absoluto.',
    etapas: [
      { tipo: 'leccion', titulo: 'El mundo antes de las luces: el Antiguo Régimen', kael: 'Antes de las revoluciones, el rey hacía lo que quería. Como un jefe de videojuego sin barra de vida. ¡El diabloh!', min: 4, paginas: [
`<h3>¿Cómo era Europa antes de la Ilustración?</h3>
<p>Entre los siglos XVI y XVIII, casi toda Europa vivía bajo el <b>Antiguo Régimen</b>: el sistema político, social y económico que existía <b>antes de las revoluciones</b>. Tenía tres pilares:</p>
<div class="trio">
  <div><b><img class="ico" src="../../shared/gaming/arte/iconos/ico_corona.png" alt=""> Política</b><span>Monarquía absoluta</span></div>
  <div><b><img class="ico" src="../../shared/gaming/arte/iconos/ico_castillo.png" alt=""> Sociedad</b><span>Estamentos con privilegios</span></div>
  <div><b><img class="ico" src="../../shared/gaming/arte/iconos/ico_trigo.png" alt=""> Economía</b><span>Agraria y mercantilista</span></div>
</div>
<div class="dato"><b>Absolutismo:</b> el rey concentraba <u>todo</u> el poder: hacía las leyes, las aplicaba y juzgaba. No rendía cuentas a ningún parlamento ni tribunal.</div>`,
`<h3>El derecho divino de los reyes</h3>
<p>¿Por qué nadie podía cuestionar al rey? Porque se creía que su autoridad <b>venía directamente de Dios</b>. Esto se llamaba <b>derecho divino</b>: desobedecer al rey era casi como desobedecer a Dios.</p>
<p>El poder además se <b>heredaba</b>: el hijo del rey sería rey, sin importar si era capaz o no.</p>
<div class="dato">Fíjate en la idea clave para la prueba: en el Antiguo Régimen el poder venía <b>de Dios y de la sangre</b>. La Ilustración dirá que el poder viene <b>del pueblo</b>.</div>`,
`<h3>Una sociedad de estamentos</h3>
<p>La sociedad se dividía en <b>estamentos</b>: grupos cerrados a los que se pertenecía <b>por nacimiento</b>. Casi era imposible cambiar de grupo.</p>
<table class="tabla">
<tr><th>Estamento</th><th>Quiénes</th><th>Situación</th></tr>
<tr><td>Clero</td><td>Obispos, abades, sacerdotes</td><td>Privilegiado: casi no pagaba impuestos y cobraba el diezmo</td></tr>
<tr><td>Nobleza</td><td>Duques, condes, marqueses</td><td>Privilegiada: no pagaba la mayoría de los impuestos, tenía tierras y cargos</td></tr>
<tr><td>Pueblo (Tercer Estado)</td><td>Burguesía, campesinos, artesanos</td><td>Sin privilegios: pagaba casi todos los impuestos</td></tr>
</table>
<div class="dato"><b>Privilegio:</b> ventaja legal que tenía un grupo solo por haber nacido en él (por ejemplo, no pagar impuestos).</div>`,
`<h3>Una fuente de la época</h3>
<div class="fuente"><p>«Nobleza hereditaria es la vanidad que yo fundo en que, ochocientos años antes de mi nacimiento, muriese uno que se llamó como yo me llamo, y fue hombre de provecho, aunque yo sea inútil para todo».</p><cite>José Cadalso (escritor español), <i>Cartas marruecas</i>, 1768-1774.</cite></div>
<p><b>¿Qué critica?</b> Que un noble tenga privilegios solo porque un antepasado hizo algo valioso hace siglos, aunque él mismo no aporte nada. Es una crítica típica de la Ilustración a los <b>privilegios de nacimiento</b>.</p>
<div class="dato">En la prueba, al leer una fuente pregúntate siempre: <b>¿quién la escribió, cuándo y qué está criticando o defendiendo?</b></div>`
      ]},

      { tipo: 'leccion', titulo: '¿Qué fue la Ilustración?', kael: 'Unos señores con peluca decidieron pensar por su cuenta. En el siglo XVIII eso era casi un delito.', min: 4, paginas: [
`<h3>El Siglo de las Luces</h3>
<p>La <b>Ilustración</b> fue un <b>movimiento intelectual del siglo XVIII</b> que confiaba en la <b>razón</b> para entender el mundo y mejorar la sociedad. Se le llama <b>«Siglo de las Luces»</b> porque sus pensadores querían <b>iluminar con la razón</b> la «oscuridad» de la ignorancia, la superstición y el fanatismo.</p>
<p>Nació sobre todo en <b>Inglaterra y Francia</b> y se extendió por Europa y América.</p>
<div class="dato"><b>Ilustración = razón.</b> Si en una pregunta aparece «la razón por sobre la tradición», está hablando de la Ilustración.</div>`,
`<h3>¿De dónde salió?</h3>
<ul>
<li><b>La revolución científica</b> (siglos XVI-XVII): científicos como <b>Isaac Newton</b> mostraron que la naturaleza seguía leyes que se podían descubrir con la razón y la observación. Los ilustrados pensaron: <i>si la razón explica el universo, también puede mejorar la sociedad</i>.</li>
<li><b>El cansancio de las guerras de religión</b>, que hizo valorar la <b>tolerancia</b>.</li>
<li><b>Una burguesía en ascenso</b> (comerciantes, banqueros, profesionales) con dinero y educación, pero sin poder político por no ser noble.</li>
</ul>`,
`<h3>Sus características</h3>
<table class="tabla">
<tr><th>Característica</th><th>Qué significa</th></tr>
<tr><td>Razón</td><td>Todo debe ser examinado con la razón, no aceptado solo por tradición</td></tr>
<tr><td>Crítica</td><td>Cuestiona el absolutismo, los privilegios y el fanatismo religioso</td></tr>
<tr><td>Fe en el progreso</td><td>La humanidad puede mejorar gracias al conocimiento y la educación</td></tr>
<tr><td>Tolerancia</td><td>Respetar las creencias de los demás</td></tr>
<tr><td>Secularización</td><td>Separar la política y la vida social de la influencia de la Iglesia</td></tr>
</table>`,
`<h3>«¡Atrévete a saber!»</h3>
<div class="fuente"><p>«La Ilustración es la liberación del hombre de su culpable incapacidad. La incapacidad significa la imposibilidad de servirse de su inteligencia sin la guía de otro. […] ¡Sapere aude! ¡Ten el valor de servirte de tu propia razón!: he aquí el lema de la Ilustración».</p><cite>Immanuel Kant (filósofo prusiano), <i>¿Qué es la Ilustración?</i>, 1784.</cite></div>
<p>Kant dice que muchas personas no piensan por sí mismas por <b>comodidad o miedo</b>, no por falta de inteligencia. <b>Sapere aude</b> = <b>atrévete a saber</b>.</p>`,
`<h3>¿Cómo se difundieron las ideas?</h3>
<ul>
<li><b>La Enciclopedia</b> (1751-1772), dirigida por <b>Diderot y D'Alembert</b>: reunió el conocimiento de la época en muchos tomos y criticó la superstición y el absolutismo.</li>
<li><b>Los salones</b>: reuniones en casas de la alta sociedad, muchas veces organizadas por mujeres, donde se debatían ideas.</li>
<li><b>Los cafés, los periódicos, los libros y los panfletos</b>.</li>
</ul>
<div class="dato">Muchos de estos libros fueron <b>censurados o prohibidos</b> por los reyes y la Iglesia: las ideas ilustradas amenazaban la base del poder absoluto.</div>`
      ]},

      { tipo: 'leccion', titulo: 'Las grandes ideas ilustradas', kael: 'Cuatro ideas, como cuatro cartas de poder. Se repiten en todo el juego… y en la prueba.', min: 4, paginas: [
`<h3>Las cuatro ideas del temario</h3>
<div class="cartas">
  <div><b><img class="ico" src="../../shared/gaming/arte/iconos/ico_lampara.png" alt=""> Razón</b><span>Guía para conocer el mundo y organizar la sociedad, por sobre la tradición.</span></div>
  <div><b><img class="ico" src="../../shared/gaming/arte/iconos/ico_paloma.png" alt=""> Libertad</b><span>Las personas nacen libres: libertad de pensamiento, de expresión, de religión y de comercio.</span></div>
  <div><b><img class="ico" src="../../shared/gaming/arte/iconos/ico_balanza.png" alt=""> Igualdad</b><span>Igualdad <u>ante la ley</u>: las mismas leyes para todos, sin privilegios de nacimiento.</span></div>
  <div><b><img class="ico" src="../../shared/gaming/arte/iconos/ico_urna.png" alt=""> Soberanía popular</b><span>El poder pertenece al pueblo, no a Dios ni a la sangre real. El gobierno gobierna con su consentimiento.</span></div>
</div>`,
`<h3>Otras ideas que también se preguntan</h3>
<ul>
<li><b>Separación de poderes</b>: dividir el poder en <b>legislativo</b> (hace las leyes), <b>ejecutivo</b> (las aplica y gobierna) y <b>judicial</b> (juzga), para que ninguno abuse.</li>
<li><b>Constitución</b>: una ley fundamental escrita que organiza el Estado y limita el poder del gobernante.</li>
<li><b>Secularización</b>: separar el Estado de la Iglesia.</li>
<li><b>Derechos naturales</b>: derechos que toda persona tiene por el solo hecho de ser persona.</li>
</ul>`,
`<h3>Del libro a la república</h3>
<p>Estas ideas formaron el <b>ideario republicano</b>: la convicción de que un país puede gobernarse <b>sin un rey absoluto</b>, con <b>leyes</b> que limitan el poder, <b>representantes elegidos</b> y <b>derechos</b> para los ciudadanos.</p>
<table class="tabla">
<tr><th>Idea ilustrada</th><th>Cómo sigue viva en Chile hoy</th></tr>
<tr><td>Separación de poderes</td><td>Poder Ejecutivo (Presidente), Legislativo (Congreso) y Judicial (tribunales)</td></tr>
<tr><td>Constitución</td><td>La Constitución Política de la República</td></tr>
<tr><td>Soberanía popular</td><td>Las autoridades se eligen en votaciones</td></tr>
<tr><td>Igualdad ante la ley</td><td>Nadie tiene privilegios legales por su familia</td></tr>
</table>
<div class="dato">A esto el programa lo llama <b>continuidad</b>: algo del pasado que sigue presente hoy.</div>`
      ]},

      { tipo: 'leccion', titulo: 'Los cuatro grandes pensadores', kael: 'Esta tabla vale oro. Apréndela y el Rey Absoluto pierde media vida antes de empezar.', min: 5, paginas: [
`<h3>Tabla de estudio: ¡apréndela!</h3>
<table class="tabla">
<tr><th>Pensador</th><th>Obra clave</th><th>Idea central</th></tr>
<tr><td><b>John Locke</b><br><small>inglés</small></td><td><i>Dos tratados sobre el gobierno civil</i> (1690)</td><td>Derechos naturales: <b>vida, libertad y propiedad</b>. El gobierno nace del consentimiento y, si no protege esos derechos, el pueblo puede cambiarlo.</td></tr>
<tr><td><b>Montesquieu</b><br><small>francés</small></td><td><i>El espíritu de las leyes</i> (1748)</td><td><b>Separación de poderes</b>: legislativo, ejecutivo y judicial.</td></tr>
<tr><td><b>Voltaire</b><br><small>francés</small></td><td><i>Tratado sobre la tolerancia</i> (1763)</td><td><b>Tolerancia religiosa</b> y <b>libertad de expresión</b>; crítica al fanatismo y a los abusos de la Iglesia.</td></tr>
<tr><td><b>Rousseau</b><br><small>ginebrino</small></td><td><i>El contrato social</i> (1762)</td><td><b>Soberanía popular</b> y <b>voluntad general</b>: el poder pertenece al pueblo, que se une mediante un contrato social.</td></tr>
</table>`,
`<h3>John Locke en sus palabras</h3>
<div class="fuente"><p>«Resulta, pues, evidente que la monarquía absoluta, a la que ciertas personas consideran como el único gobierno del mundo, es en realidad incompatible con la sociedad civil […]. Al partirse del supuesto de que ese príncipe absoluto reúne en sí mismo el poder legislativo y el poder ejecutivo sin participación de nadie, no existe juez ni manera de apelar a nadie».</p><cite>John Locke, <i>Dos tratados sobre el gobierno civil</i>, 1690.</cite></div>
<p><b>Lectura:</b> si el rey hace las leyes y además las aplica, nadie puede defenderte de sus abusos. Por eso Locke rechaza la monarquía absoluta y defiende un gobierno basado en el <b>consentimiento</b> que proteja la <b>vida, la libertad y la propiedad</b>.</p>`,
`<h3>Montesquieu en sus palabras</h3>
<div class="fuente"><p>«Cuando los poderes legislativo y ejecutivo se hallan reunidos en una misma persona o corporación, entonces no hay libertad, porque es de temer que el monarca o el senado hagan leyes tiránicas para ejecutarlas del mismo modo. Así sucede también cuando el poder judicial no está separado del poder legislativo y del ejecutivo».</p><cite>Montesquieu, <i>El espíritu de las leyes</i>, 1748.</cite></div>
<p><b>Lectura:</b> si un solo poder hace, aplica y juzga las leyes, hay tiranía. Solución: <b>separar los poderes</b> para que se controlen entre sí.</p>`,
`<h3>Rousseau en sus palabras</h3>
<div class="fuente"><p>«Encontrar una forma de asociación que defienda y proteja con toda la fuerza común a la persona y los bienes de cada asociado, y por la cual, uniéndose cada uno a todos, no obedezca sin embargo más que a sí mismo y permanezca tan libre como antes. Tal es el problema fundamental, cuya solución da el contrato social».</p><cite>Jean-Jacques Rousseau, <i>El contrato social</i>, 1762.</cite></div>
<p><b>Lectura:</b> las personas se unen por un <b>acuerdo (contrato social)</b>. Al obedecer leyes que el pueblo mismo decide (la <b>voluntad general</b>), cada uno «se obedece a sí mismo». Base de la <b>soberanía popular</b>.</p>`,
`<h3>Voltaire y una trampa famosa</h3>
<p><b>Voltaire</b> luchó contra el <b>fanatismo religioso</b> y defendió la <b>tolerancia</b>: que nadie fuera perseguido por su religión o sus opiniones. En su <i>Tratado sobre la tolerancia</i> (1763) defendió a una familia protestante condenada injustamente.</p>
<div class="dato"><img class="ico" src="../../shared/gaming/arte/iconos/ico_alerta.png" alt=""> <b>Trampa:</b> la frase «No estoy de acuerdo con lo que dices, pero defenderé con mi vida tu derecho a decirlo» <b>no es de Voltaire</b>. La escribió la autora inglesa Evelyn Beatrice Hall en 1906, para <u>resumir</u> sus ideas. Resume bien su pensamiento, pero no la escribió él.</div>
<p>También aparecen en la unidad <b>Diderot</b> (la Enciclopedia) y <b>Kant</b> («Sapere aude»).</p>`
      ]},

      { tipo: 'emparejar', titulo: 'Une a cada pensador con su idea', min: 3,
        instrucciones: 'Toca un pensador y después la idea o el aporte que le corresponde.',
        pares: [
          ['John Locke', 'Derechos naturales: vida, libertad y propiedad'],
          ['Montesquieu', 'Separación de poderes'],
          ['Voltaire', 'Tolerancia religiosa y libertad de expresión'],
          ['Rousseau', 'Soberanía popular y voluntad general'],
          ['Kant', '«Sapere aude»: atrévete a saber'],
          ['Diderot', 'Dirigió la Enciclopedia']
        ]},

      { tipo: 'clasificar', titulo: '¿Antiguo Régimen o Ilustración?', min: 3,
        instrucciones: 'Lee cada tarjeta y decide a qué mundo pertenece.',
        grupos: ['Antiguo Régimen', 'Ilustración'],
        items: [
          ['Monarquía absoluta', 0],
          ['Separación de poderes', 1],
          ['Derecho divino de los reyes', 0],
          ['Soberanía popular', 1],
          ['Privilegios para el clero y la nobleza', 0],
          ['Igualdad ante la ley', 1],
          ['Sociedad dividida en estamentos por nacimiento', 0],
          ['Tolerancia religiosa', 1],
          ['Censura de libros que critican al rey', 0],
          ['Explicar el mundo con la razón', 1]
        ]},

      { tipo: 'jefe', titulo: 'Jefe: El Rey Absoluto', min: 8,
        jefe: { nombre: 'El Rey Absoluto', sprite: 'merodeador_fenrik', sala: 'descanso',
          entrada: '«¡Mi poder viene de Dios y no se discute!» Derrótalo con ideas: cada respuesta correcta es un golpe de razón.',
          kael: 'Sí, el Rey Absoluto tiene cara de lobo. Nos tocó el disfraz que había en bodega. No preguntes.',
          burlas: ['¡Ja! Mi derecho divino es más fuerte que tu respuesta.', '¿Ves? Sin razón, el rey siempre gana.', 'Eso no lo aprobaría ni mi ministro más despistado.', '¡Censurado! Esa respuesta va a la lista de libros prohibidos.'] },
        preguntas: [
          { q: '¿Qué característica definía al absolutismo del Antiguo Régimen?',
            o: ['El poder se repartía entre un parlamento elegido y tribunales independientes',
                'El rey concentraba todo el poder y decía gobernar por voluntad de Dios',
                'Los ciudadanos votaban cada cierto tiempo para elegir a su monarca',
                'La Iglesia y la nobleza no tenían ningún tipo de privilegio frente al pueblo'], c: 1,
            por: 'En el absolutismo el rey hacía, aplicaba y juzgaba las leyes, y justificaba su poder con el derecho divino.' },
          { q: 'En la sociedad estamental, ¿qué grupos tenían privilegios como no pagar la mayoría de los impuestos?',
            o: ['Los campesinos y los artesanos de las ciudades',
                'Los comerciantes y banqueros de la burguesía',
                'Todo el Tercer Estado, por ser la mayoría',
                'El clero y la nobleza'], c: 3,
            por: 'Clero y nobleza eran los estamentos privilegiados. El Tercer Estado (burguesía, campesinos, artesanos) pagaba casi todos los impuestos.' },
          { q: '¿Por qué al siglo XVIII se le llama el «Siglo de las Luces»?',
            o: ['Porque se buscaba iluminar la ignorancia con la razón',
                'Porque en esa época se inventó la ampolleta y se iluminaron las ciudades',
                'Porque los reyes celebraban grandes fiestas con fuegos artificiales',
                'Porque la Iglesia ordenó encender velas en todos los templos de Europa'], c: 0,
            por: 'Las «luces» son las de la razón, que los ilustrados oponían a la «oscuridad» de la ignorancia y la superstición.' },
          { q: 'Kant resumió la Ilustración con el lema «Sapere aude». ¿Qué significa?',
            o: ['Obedece siempre a tu rey y a tus maestros',
                'Busca la riqueza por sobre todas las cosas',
                'Atrévete a saber y usa tu propia razón',
                'Respeta las tradiciones que heredaste de tus antepasados'], c: 2,
            por: 'Kant (1784) invitaba a pensar por uno mismo, sin depender de la guía de otros: «¡Ten el valor de servirte de tu propia razón!».' },
          { q: '¿Qué obra reunió el conocimiento de la época y ayudó a difundir las ideas ilustradas?',
            o: ['La Enciclopedia, de Diderot y D\'Alembert',
                'Una Biblia traducida por orden del rey de Francia',
                'Un periódico oficial escrito por los ministros del rey',
                'El catecismo publicado por la Iglesia católica en Roma'], c: 0,
            por: 'La Enciclopedia (1751-1772), dirigida por Diderot y D\'Alembert, difundió las ideas ilustradas y criticó la superstición y el absolutismo.' },
          { q: 'John Locke afirmó que todas las personas tienen derechos naturales. ¿Cuáles son?',
            o: ['Obediencia, trabajo y lealtad al rey',
                'Vida, libertad y propiedad',
                'Nobleza, títulos y tierras heredadas',
                'Votar, ser elegido y cobrar impuestos'], c: 1,
            por: 'Para Locke, el gobierno existe para proteger la vida, la libertad y la propiedad. Si no lo hace, el pueblo puede cambiarlo.' },
          { q: 'Montesquieu escribió que si el poder legislativo y el ejecutivo se reúnen en una misma persona «no hay libertad». ¿Qué propuso?',
            o: ['Que el rey tuviera más ministros que lo aconsejaran en sus decisiones',
                'Que la Iglesia vigilara al rey para que no cometiera abusos',
                'Que el pueblo eligiera directamente a los jueces cada año',
                'Separar el poder en legislativo, ejecutivo y judicial'], c: 3,
            por: 'En «El espíritu de las leyes» (1748), Montesquieu propuso la separación de poderes para que ninguno pudiera abusar.' },
          { q: '¿Qué idea defendió especialmente Voltaire?',
            o: ['El derecho divino de los reyes a gobernar sin límites',
                'La obligación de que todos practicaran la religión del rey',
                'La tolerancia religiosa y la libertad de expresión',
                'La división de la sociedad en tres estamentos con privilegios'], c: 2,
            por: 'Voltaire combatió el fanatismo y defendió la tolerancia, por ejemplo en su «Tratado sobre la tolerancia» (1763).' },
          { q: 'Según Rousseau en «El contrato social» (1762), ¿de dónde nace la autoridad legítima?',
            o: ['De la herencia de sangre que pasa de padres a hijos en la familia real',
                'De un acuerdo entre las personas: la voluntad general del pueblo',
                'De la fuerza del ejército que protege al gobernante',
                'De la bendición que el Papa entrega al nuevo rey al coronarlo'], c: 1,
            por: 'Rousseau planteó que el poder pertenece al pueblo (soberanía popular) y se expresa en la voluntad general.' },
          { q: '¿Qué es la secularización?',
            o: ['Separar la política y la vida social de la influencia de la Iglesia',
                'Prohibir que las personas tengan cualquier tipo de creencia religiosa en sus casas',
                'Entregar a la Iglesia el control de las escuelas, los tribunales y los gobiernos',
                'Unir la religión y el gobierno bajo una sola autoridad elegida por el clero'], c: 0,
            por: 'Secularizar no es prohibir la religión: es que el Estado y la vida pública no dependan de la Iglesia.' },
          { q: 'Una fuente dice: «La Corona, el gobierno, la autoridad pública son bienes que pertenecen al cuerpo de la nación» (Diderot, Enciclopedia). ¿Qué idea ilustrada expresa?',
            o: ['El derecho divino de los reyes',
                'La tolerancia religiosa',
                'La separación de poderes',
                'La soberanía popular'], c: 3,
            por: 'Si el poder «pertenece al cuerpo de la nación», su dueño es el pueblo y no el rey: eso es soberanía popular.' },
          { q: '¿Qué elemento del Chile actual es una continuidad del ideario ilustrado?',
            o: ['Que el Presidente de la República herede el cargo de su padre o su madre',
                'Que una religión oficial decida quién puede votar en las elecciones',
                'Tres poderes del Estado y una Constitución que los organiza',
                'Que los nobles tengan asientos reservados en el Congreso'], c: 2,
            por: 'La separación de poderes y la Constitución son ideas ilustradas que siguen vigentes en Chile.' }
        ]}
    ],
    resumen: `<h3>Apuntes · La Ilustración</h3>
<ul>
<li><b>Antiguo Régimen:</b> monarquía absoluta de derecho divino + sociedad estamental (clero y nobleza privilegiados, Tercer Estado paga impuestos) + economía agraria.</li>
<li><b>Ilustración:</b> movimiento intelectual del siglo XVIII basado en la <b>razón</b>. «Siglo de las Luces». Antecedente: revolución científica (Newton).</li>
<li><b>Ideas:</b> razón, libertad, igualdad ante la ley, soberanía popular, separación de poderes, constitución, secularización, tolerancia, progreso.</li>
<li><b>Locke</b> (1690): vida, libertad, propiedad · <b>Montesquieu</b> (1748): separación de poderes · <b>Voltaire</b> (1763): tolerancia · <b>Rousseau</b> (1762): contrato social, voluntad general, soberanía popular · <b>Kant</b> (1784): «Sapere aude» · <b>Diderot y D'Alembert</b>: Enciclopedia (1751-1772).</li>
<li><b>Difusión:</b> Enciclopedia, salones, cafés, periódicos. Libros censurados por reyes e Iglesia.</li>
<li><b>Ideario republicano:</b> gobernar sin rey absoluto, con leyes, representantes y derechos. Continuidad hoy: 3 poderes, Constitución y elecciones.</li>
</ul>`
  },

  /* ═════════════════════════ MUNDO 2 ═════════════════════════ */
  {
    id: 'm2',
    nombre: 'Las Trece Colonias',
    tema: 'La Independencia de Estados Unidos',
    sala: 'campamento_abandonado',
    color: '#5AA0E0',
    invitado: { who: 'renn', anim: 'idle', nombre: 'Renn, el muro', color: '#D49A6A',
      saludo: 'Renn. Resistir. Como los colonos.',
      kael: 'Renn habla poco. Lo que quiso decir: unas colonias aguantaron impuestos injustos hasta que dijeron basta… y ganaron. Él lo entiende: es un muro.',
      victoria: 'Resististe. Ganaste. Bien.' },
    intro: 'Segundo mundo: las ideas ilustradas cruzan el Atlántico. Unos colonos dicen «basta» a los impuestos de un rey lejano. Al final te espera el Recaudador de la Corona.',
    etapas: [
      { tipo: 'leccion', titulo: 'Las trece colonias y sus causas', kael: 'Gran Bretaña gastó de más en una guerra y quiso que otros pagaran la cuenta. ¡Qué huezaso!', min: 5, paginas: [
`<h3>¿Quiénes eran las trece colonias?</h3>
<p>Eran <b>trece colonias británicas</b> en la <b>costa atlántica de América del Norte</b> (entre ellas Massachusetts, Nueva York, Pensilvania y Virginia). Dependían de la <b>corona británica</b>, pero cada una tenía su <b>asamblea local</b> y estaba acostumbrada a resolver sus propios asuntos.</p>
<div class="dato">Diferencia con Francia: los colonos se rebelarán contra un poder <b>externo</b> (Gran Bretaña), no contra su propio rey dentro del país.</div>`,
`<h3>El problema empieza con una deuda</h3>
<p>Gran Bretaña ganó la <b>Guerra de los Siete Años (1756-1763)</b> contra Francia, pero terminó <b>muy endeudada</b>. Su solución fue <b>cobrar nuevos impuestos a las colonias</b>:</p>
<table class="tabla">
<tr><th>Año</th><th>Medida</th></tr>
<tr><td>1764</td><td>Ley del Azúcar</td></tr>
<tr><td>1765</td><td>Ley del Timbre (impuesto a periódicos, documentos y naipes)</td></tr>
<tr><td>1767</td><td>Leyes Townshend (impuestos al vidrio, papel, pintura y té)</td></tr>
<tr><td>1773</td><td>Ley del Té</td></tr>
</table>`,
`<h3>«Sin representación no hay impuestos»</h3>
<p>Los colonos <b>no tenían representantes</b> en el <b>Parlamento británico</b> de Londres, que era el que aprobaba esos impuestos. Su lema fue <b>«No taxation without representation»</b>: <b>no aceptamos impuestos aprobados por un parlamento donde no estamos representados</b>.</p>
<p>La tensión creció:</p>
<ul>
<li><b>Masacre de Boston (1770):</b> soldados británicos dispararon contra una multitud y murieron cinco colonos.</li>
<li><b>Motín del Té (1773):</b> colonos disfrazados <b>lanzaron al mar cargamentos de té</b> en el puerto de Boston.</li>
<li><b>Leyes Intolerables (1774):</b> Gran Bretaña castigó a Boston cerrando su puerto.</li>
<li><b>Primer Congreso Continental (1774):</b> representantes de las colonias se reunieron para coordinar su respuesta.</li>
</ul>`,
`<h3>Causas: varias a la vez</h3>
<p>Los historiadores dicen que es un proceso <b>multicausal</b> (tiene varias causas):</p>
<table class="tabla">
<tr><th>Tipo</th><th>Causa</th></tr>
<tr><td>Económica</td><td>Nuevos impuestos tras la deuda de la Guerra de los Siete Años; restricciones al comercio</td></tr>
<tr><td>Política</td><td>Falta de representación en el Parlamento; castigos como las Leyes Intolerables</td></tr>
<tr><td>Ideológica</td><td>Ideas ilustradas: derechos naturales, gobierno por consentimiento (Locke)</td></tr>
</table>`
      ]},

      { tipo: 'leccion', titulo: 'La Declaración de Independencia (1776)', kael: '4 de julio de 1776. Grábatelo: es de las fechas que más se preguntan.', min: 4, paginas: [
`<h3>El 4 de julio de 1776</h3>
<p>Ya iniciada la guerra (1775), el <b>Segundo Congreso Continental</b> aprobó la <b>Declaración de Independencia</b> el <b>4 de julio de 1776</b>. Su principal redactor fue <b>Thomas Jefferson</b>.</p>
<p>Con ella, las colonias se declararon <b>Estados libres e independientes</b> de Gran Bretaña. Por eso el 4 de julio es el día nacional de Estados Unidos.</p>`,
`<h3>Lo que dice</h3>
<div class="fuente"><p>«Sostenemos como evidentes estas verdades: que todos los hombres son creados iguales; que son dotados por su Creador de ciertos derechos inalienables; que entre estos están la vida, la libertad y la búsqueda de la felicidad; que para garantizar estos derechos se instituyen entre los hombres los gobiernos, que derivan sus poderes legítimos del consentimiento de los gobernados; que cuando quiera que una forma de gobierno se haga destructora de estos principios, el pueblo tiene el derecho a reformarla o abolirla e instituir un nuevo gobierno […]».</p><cite>Declaración de Independencia de Estados Unidos, 4 de julio de 1776.</cite></div>`,
`<h3>Busca la Ilustración en el texto</h3>
<table class="tabla">
<tr><th>Frase de la Declaración</th><th>Idea ilustrada</th></tr>
<tr><td>«todos los hombres son creados iguales»</td><td>Igualdad</td></tr>
<tr><td>«derechos inalienables […] la vida, la libertad y la búsqueda de la felicidad»</td><td>Derechos naturales (Locke: vida, libertad y propiedad)</td></tr>
<tr><td>«consentimiento de los gobernados»</td><td>Soberanía popular</td></tr>
<tr><td>«el pueblo tiene el derecho a reformarla o abolirla»</td><td>Derecho a cambiar un gobierno injusto (Locke)</td></tr>
</table>
<div class="dato"><b>Inalienable:</b> que no se puede quitar ni entregar a otro.</div>
<p>Por eso se dice que la independencia de EE.UU. fue el <b>primer ejemplo de que las ideas ilustradas se podían llevar a la práctica</b>.</p>`
      ]},

      { tipo: 'leccion', titulo: 'La guerra y el nacimiento de un país', kael: 'Batallas, aliados, un tratado y una constitución. Renn lo llama «resistir con estilo».', min: 4, paginas: [
`<h3>La guerra de independencia (1775-1783)</h3>
<ul>
<li><b>1775 · Lexington y Concord:</b> primeros combates. <b>George Washington</b> es nombrado jefe del ejército colono.</li>
<li><b>1777 · Saratoga:</b> gran victoria colona que convence a Francia de apoyarlos.</li>
<li><b>1778 · Alianza con Francia:</b> Francia, rival de Gran Bretaña, envía dinero, barcos y soldados (como el marqués de <b>La Fayette</b>). Después se suma España.</li>
<li><b>1781 · Yorktown:</b> los británicos se rinden. Es la batalla decisiva.</li>
<li><b>1783 · Tratado de París:</b> Gran Bretaña <b>reconoce la independencia</b> de Estados Unidos.</li>
</ul>`,
`<h3>Un país nuevo: la Constitución de 1787</h3>
<p>En <b>1787</b> se redactó la <b>Constitución de Estados Unidos</b>, que sigue vigente (con enmiendas). Organizó el país como:</p>
<ul>
<li>Una <b>república</b>: sin rey; las autoridades se eligen.</li>
<li><b>Federal</b>: cada estado tiene su gobierno, unidos bajo un gobierno central.</li>
<li><b>Presidencial</b>: el Presidente encabeza el poder ejecutivo. El primero fue <b>George Washington (1789)</b>.</li>
<li>Con <b>separación de poderes</b> (Montesquieu): Presidente, Congreso y Corte Suprema, que se controlan entre sí (<b>frenos y contrapesos</b>).</li>
</ul>`,
`<h3>Consecuencias en América</h3>
<table class="tabla">
<tr><th>Consecuencia</th><th>Explicación</th></tr>
<tr><td>Primera república moderna de América</td><td>Demostró que se podía gobernar sin rey, con constitución y separación de poderes.</td></tr>
<tr><td>Ejemplo para Hispanoamérica</td><td>Inspiró a los criollos que, desde 1810, buscaron independizarse de España (incluido Chile).</td></tr>
<tr><td>Influencia en la Revolución Francesa</td><td>Francia gastó mucho en apoyar la guerra (deuda) y sus soldados volvieron con ideas de libertad.</td></tr>
</table>
<div class="dato"><b>Límites (también se preguntan):</b> la <b>esclavitud continuó</b>; las mujeres, los esclavos y los pueblos indígenas quedaron fuera de esos derechos; al principio votaban casi solo hombres blancos con propiedades.</div>`
      ]},

      { tipo: 'ordenar', titulo: 'Línea de tiempo: de colonias a país', min: 4,
        instrucciones: 'Toca los hechos del más antiguo al más reciente. Si te equivocas, el hecho vuelve a su lugar.',
        items: [
          ['Termina la Guerra de los Siete Años', '1763'],
          ['Ley del Timbre', '1765'],
          ['Masacre de Boston', '1770'],
          ['Motín del Té de Boston', '1773'],
          ['Declaración de Independencia', '1776'],
          ['Alianza de los colonos con Francia', '1778'],
          ['Batalla de Yorktown', '1781'],
          ['Tratado de París: Gran Bretaña reconoce la independencia', '1783'],
          ['Se redacta la Constitución de Estados Unidos', '1787']
        ]},

      { tipo: 'clasificar', titulo: '¿Causa o consecuencia?', min: 3,
        instrucciones: 'Decide si cada tarjeta es una causa o una consecuencia de la independencia de Estados Unidos.',
        grupos: ['Causa', 'Consecuencia'],
        items: [
          ['Deuda británica tras la Guerra de los Siete Años', 0],
          ['Primera república moderna de América', 1],
          ['Impuestos como la Ley del Timbre y la Ley del Té', 0],
          ['Ejemplo para las independencias hispanoamericanas', 1],
          ['Colonos sin representantes en el Parlamento británico', 0],
          ['Constitución con separación de poderes (1787)', 1],
          ['Influencia de las ideas de Locke', 0],
          ['Francia queda más endeudada tras apoyar la guerra', 1]
        ]},

      { tipo: 'jefe', titulo: 'Jefe: El Recaudador de la Corona', min: 8,
        jefe: { nombre: 'El Recaudador de la Corona', sprite: 'ratero_kitsara', sala: 'tesoro',
          entrada: '«Impuesto al té, impuesto al papel, impuesto a respirar…» Demuéstrale que sabes por qué las colonias dijeron basta.',
          kael: 'Un zorro cobrando impuestos. Por fin un disfraz que le queda perfecto.',
          burlas: ['¡Error! Eso te costará un impuesto extra.', 'Impuesto a la respuesta equivocada: cobrado.', 'La Corona agradece tu error. Y tus monedas.', 'Sin representación… y sin la respuesta correcta.'] },
        preguntas: [
          { q: '¿Dónde estaban las trece colonias británicas?',
            o: ['En el Caribe, entre las islas de Cuba y Jamaica',
                'En la costa del Pacífico, cerca de California',
                'En la costa atlántica de América del Norte',
                'En el sur de América, junto al Río de la Plata'], c: 2,
            por: 'Las trece colonias estaban en la costa atlántica de América del Norte, desde New Hampshire hasta Georgia.' },
          { q: '¿Qué guerra dejó a Gran Bretaña muy endeudada y la llevó a cobrar nuevos impuestos a sus colonias?',
            o: ['La Guerra de los Siete Años (1756-1763)',
                'La Guerra de los Cien Años contra Francia en la Edad Media',
                'La Segunda Guerra Mundial, entre 1939 y 1945',
                'La guerra de independencia de Chile contra España'], c: 0,
            por: 'Tras la Guerra de los Siete Años, Gran Bretaña quiso pagar su deuda con impuestos coloniales (Azúcar, Timbre, Townshend, Té).' },
          { q: '¿Qué significaba el lema colono «Sin representación no hay impuestos»?',
            o: ['Que se negaban a pagar cualquier impuesto, sin importar quién lo cobrara o aprobara',
                'Que los colonos querían tener su propio rey en lugar del rey británico',
                'Que el Parlamento británico debía cobrar más impuestos a los nobles de Londres',
                'Que rechazaban impuestos aprobados por un Parlamento sin representantes suyos'], c: 3,
            por: 'Los colonos no elegían diputados en el Parlamento de Londres, así que consideraban injusto que ese Parlamento les cobrara impuestos.' },
          { q: '¿Qué fue el Motín del Té de Boston (1773)?',
            o: ['Una fiesta organizada por el gobernador británico para celebrar la paz',
                'Una protesta en que colonos lanzaron al mar cargamentos de té',
                'Una batalla naval entre barcos británicos y franceses frente a la costa',
                'Un acuerdo comercial que bajó el precio del té en todas las colonias'], c: 1,
            por: 'En 1773, colonos disfrazados arrojaron al mar el té de la Compañía de las Indias Orientales en protesta por la Ley del Té.' },
          { q: '¿Quién fue el principal redactor de la Declaración de Independencia?',
            o: ['George Washington, jefe del ejército colono',
                'Luis XVI, rey de Francia y aliado de los colonos',
                'Jorge III, rey de Gran Bretaña',
                'Thomas Jefferson'], c: 3,
            por: 'Thomas Jefferson redactó la mayor parte del texto. Washington era el jefe militar y Jorge III, el rey contra el que se rebelaron.' },
          { q: '¿En qué fecha se aprobó la Declaración de Independencia de Estados Unidos?',
            o: ['14 de julio de 1789',
                '26 de agosto de 1789',
                '4 de julio de 1776',
                '3 de septiembre de 1783'], c: 2,
            por: '4 de julio de 1776. Ojo con las trampas: 14 de julio de 1789 es la Bastilla, 26 de agosto de 1789 la Declaración francesa y 1783 el Tratado de París.' },
          { q: 'La Declaración dice que los gobiernos «derivan sus poderes legítimos del consentimiento de los gobernados». ¿Qué pensador ilustrado había planteado esa idea?',
            o: ['John Locke',
                'El rey Jorge III',
                'Luis XIV de Francia',
                'El Papa de la época'], c: 0,
            por: 'Locke sostuvo que el gobierno nace del consentimiento del pueblo y que este puede cambiarlo si no protege sus derechos.' },
          { q: 'Según la Declaración, ¿qué puede hacer el pueblo si un gobierno destruye sus derechos?',
            o: ['Nada, porque el gobierno siempre tiene la razón',
                'Reformarlo o abolirlo y crear uno nuevo',
                'Pedirle al rey británico que nombre otro gobernador',
                'Esperar a que el gobernante muera de forma natural'], c: 1,
            por: 'El texto dice que el pueblo «tiene el derecho a reformarla o abolirla e instituir un nuevo gobierno».' },
          { q: '¿Qué país europeo se alió con los colonos desde 1778 y fue clave para su victoria?',
            o: ['Gran Bretaña, porque quería deshacerse de sus colonias',
                'Rusia, que envió miles de soldados a través de Alaska',
                'Francia, rival de Gran Bretaña',
                'Portugal, que gobernaba la colonia vecina de Canadá'], c: 2,
            por: 'Francia, rival de Gran Bretaña desde la Guerra de los Siete Años, apoyó a los colonos con dinero, barcos y soldados.' },
          { q: '¿Qué tratado reconoció la independencia de Estados Unidos?',
            o: ['El Tratado de Tordesillas (1494)',
                'El Tratado de Versalles (1919)',
                'El Tratado de Utrecht (1713)',
                'El Tratado de París (1783)'], c: 3,
            por: 'Por el Tratado de París de 1783, Gran Bretaña reconoció oficialmente la independencia de Estados Unidos.' },
          { q: '¿Cómo se organizó Estados Unidos según su Constitución de 1787?',
            o: ['Como una monarquía absoluta gobernada por George Washington y sus herederos',
                'Como una república federal con separación de poderes',
                'Como una colonia que seguía obedeciendo al Parlamento británico',
                'Como trece países totalmente separados, sin ningún gobierno común'], c: 1,
            por: 'La Constitución creó una república federal y presidencial, con poderes ejecutivo, legislativo y judicial separados.' },
          { q: '¿Qué consecuencia tuvo la independencia de Estados Unidos en el resto de América?',
            o: ['Inspiró a los criollos hispanoamericanos que luego buscaron su independencia',
                'Hizo que España fortaleciera su imperio y ninguna colonia volviera a rebelarse',
                'Terminó de inmediato con la esclavitud en todos los países del continente americano',
                'Obligó a todos los países de América a convertirse en monarquías constitucionales'], c: 0,
            por: 'Fue el primer ejemplo de colonias que se independizan y forman una república: inspiró a los criollos desde 1810. La esclavitud, en cambio, continuó.' }
        ]}
    ],
    resumen: `<h3>Apuntes · Independencia de Estados Unidos</h3>
<ul>
<li><b>Trece colonias</b> británicas en la costa atlántica de América del Norte, con asambleas locales.</li>
<li><b>Causas:</b> deuda británica tras la Guerra de los Siete Años (1756-1763) → impuestos: Azúcar (1764), Timbre (1765), Townshend (1767), Té (1773). Lema «Sin representación no hay impuestos». Ideas ilustradas (Locke).</li>
<li><b>Hechos:</b> Masacre de Boston (1770) · Motín del Té (1773) · Leyes Intolerables y Primer Congreso Continental (1774) · Lexington y Concord (1775) · <b>Declaración de Independencia, 4 de julio de 1776 (Jefferson)</b> · Saratoga (1777) · alianza con Francia (1778) · Yorktown (1781) · <b>Tratado de París (1783)</b> · Constitución (1787) · Washington presidente (1789).</li>
<li><b>Declaración:</b> igualdad; derechos inalienables: vida, libertad y búsqueda de la felicidad; gobierno por consentimiento; derecho a abolir un gobierno injusto.</li>
<li><b>Consecuencias:</b> primera república moderna de América (federal, presidencial, separación de poderes); ejemplo para Hispanoamérica; más deuda para Francia. <b>Límites:</b> continuó la esclavitud y quedaron excluidos mujeres e indígenas.</li>
</ul>`
  },

  /* ═════════════════════════ MUNDO 3 ═════════════════════════ */
  {
    id: 'm3',
    nombre: 'París en llamas',
    tema: 'La Revolución Francesa',
    sala: 'grieta_caos',
    color: '#E0604A',
    invitado: { who: 'karrgh', anim: 'idle', nombre: 'Karrgh, alfa de la tormenta', color: '#8FC0F0',
      saludo: '¡AUUUU! ¡El pueblo despierta! ¡A la Bastilla!',
      kael: 'Karrgh está emocionado. Traducción: en este mundo el pueblo francés se rebela contra su propio rey. Y sí, va a haber muchos gritos.',
      victoria: '¡AUUUU! ¡Cayó el Antiguo Régimen! ¡Libertad, igualdad y aullidos!' },
    intro: 'Tercer mundo: la revolución que puso fin al Antiguo Régimen. Estamentos, la Bastilla, dos declaraciones de derechos y un jefe final: el mismísimo Antiguo Régimen.',
    etapas: [
      { tipo: 'leccion', titulo: 'Francia antes de 1789: la sociedad estamental', kael: 'Una pirámide donde los de arriba no pagaban y los de abajo pagaban todo. Karrgh ya está gruñendo.', min: 4, paginas: [
`<h3>La pirámide de Francia</h3>
<div class="piramide">
  <div class="p1"><b>Rey · Luis XVI</b><span>monarca absoluto</span></div>
  <div class="p2"><b>Primer Estado · Clero</b><span>~0,5 % · privilegiado</span></div>
  <div class="p3"><b>Segundo Estado · Nobleza</b><span>~1,5 % · privilegiada</span></div>
  <div class="p4"><b>Tercer Estado · Todos los demás</b><span>~98 % · sin privilegios, pagaba los impuestos</span></div>
</div>
<p>Los porcentajes son aproximados, pero la idea es clara: una <b>minoría privilegiada</b> y una <b>enorme mayoría</b> que sostenía al país.</p>`,
`<h3>¿Quiénes formaban cada estamento?</h3>
<table class="tabla">
<tr><th>Estamento</th><th>Quiénes</th><th>Privilegios o cargas</th></tr>
<tr><td>Primer Estado</td><td>Clero: obispos, abades, curas, monjes</td><td>Casi no pagaba impuestos; cobraba el <b>diezmo</b> (una parte de las cosechas)</td></tr>
<tr><td>Segundo Estado</td><td>Nobleza: duques, condes, marqueses</td><td>No pagaba la mayoría de los impuestos; altos cargos; cobraba <b>derechos señoriales</b> a los campesinos</td></tr>
<tr><td>Tercer Estado</td><td><b>Burguesía</b> (comerciantes, banqueros, abogados), <b>campesinos</b>, <b>artesanos</b> y trabajadores urbanos</td><td>Pagaba impuestos al rey, diezmo a la Iglesia y derechos al señor</td></tr>
</table>
<div class="dato">El Tercer Estado no era un grupo igual: la <b>burguesía</b> era rica y educada, y quería poder político; los <b>campesinos</b> eran pobres y cargaban con casi todo.</div>`,
`<h3>«¿Qué es el Tercer Estado?»</h3>
<div class="fuente"><p>«¿Qué es el Tercer Estado? Todo. ¿Qué ha sido hasta ahora en el orden político? Nada. ¿Qué pide? Llegar a ser algo».</p><cite>Emmanuel-Joseph Sieyès, <i>¿Qué es el Tercer Estado?</i>, 1789.</cite></div>
<p><b>Lectura:</b> el Tercer Estado trabajaba y pagaba (era «todo»), pero no tenía poder político («nada»). Este panfleto se leyó muchísimo en 1789.</p>`
      ]},

      { tipo: 'leccion', titulo: 'Las causas de la Revolución', kael: 'Seis causas. Sí, seis. Las revoluciones nunca pasan por una sola cosa.', min: 3, paginas: [
`<h3>Una revolución con muchas causas</h3>
<table class="tabla">
<tr><th>Tipo</th><th>Causa</th></tr>
<tr><td>Financiera</td><td>El Estado estaba en <b>bancarrota</b>: deudas por guerras (incluida la ayuda a EE.UU.) y gastos de la corte.</td></tr>
<tr><td>Económica</td><td><b>Malas cosechas de 1788</b>: subió el precio del pan y hubo hambre.</td></tr>
<tr><td>Social</td><td>Desigualdad estamental: los privilegiados no pagaban y el Tercer Estado sí.</td></tr>
<tr><td>Ideológica</td><td><b>Ideas ilustradas</b>: igualdad, soberanía popular, separación de poderes.</td></tr>
<tr><td>Política</td><td>Un rey débil e indeciso (<b>Luis XVI</b>) y una burguesía que quería participar.</td></tr>
<tr><td>Ejemplo externo</td><td>La <b>independencia de EE.UU.</b> mostró que las ideas ilustradas funcionaban.</td></tr>
</table>
<div class="dato">Para la prueba: si te preguntan una causa <b>económica</b> piensa en el pan y las cosechas; si es <b>ideológica</b>, en las ideas ilustradas.</div>`
      ]},

      { tipo: 'leccion', titulo: '1789: el año que cambió todo', kael: '1789 es el año más cargado de la historia de Francia. Aquí están las fechas estrella: lee con calma.', min: 5, paginas: [
`<h3>Los Estados Generales (5 de mayo de 1789)</h3>
<p>Para resolver la bancarrota, Luis XVI convocó a los <b>Estados Generales</b>: una asamblea con representantes de los tres estamentos que no se reunía desde 1614.</p>
<p>Hubo un conflicto por <b>cómo votar</b>:</p>
<table class="tabla">
<tr><th>Voto por estamento</th><th>Voto por cabeza</th></tr>
<tr><td>Un voto por cada estamento: clero y nobleza ganaban siempre <b>2 a 1</b>.</td><td>Un voto por cada diputado: el Tercer Estado, con más diputados, podía ganar.</td></tr>
</table>`,
`<h3>Asamblea Nacional y Juramento</h3>
<ul>
<li><b>17 de junio de 1789:</b> el Tercer Estado se proclama <b>Asamblea Nacional</b>: dice representar a toda la nación.</li>
<li><b>20 de junio · Juramento del Juego de Pelota:</b> al encontrar cerrada su sala, los diputados se reúnen en una cancha de juego de pelota y juran <b>no separarse hasta darle a Francia una Constitución</b>.</li>
</ul>
<div class="dato">Esto es un quiebre con el absolutismo: ahora el poder lo reclaman los <b>representantes de la nación</b>, no el rey.</div>`,
`<h3>La toma de la Bastilla (14 de julio de 1789)</h3>
<p>El pueblo de París, temiendo que el rey disolviera la Asamblea con el ejército, asaltó la <b>Bastilla</b>: una fortaleza-prisión que era <b>símbolo del poder absoluto del rey</b>.</p>
<p>Hoy el <b>14 de julio</b> es la fiesta nacional de Francia.</p>
<p>Después vino el <b>Gran Miedo</b>: en el campo, los campesinos atacaron castillos y quemaron los documentos de sus obligaciones con los señores.</p>`,
`<h3>Agosto de 1789: adiós a los privilegios</h3>
<ul>
<li><b>4 de agosto:</b> la Asamblea <b>abolió los privilegios</b> feudales y señoriales. Es el <b>fin legal de la sociedad estamental</b>.</li>
<li><b>26 de agosto:</b> se aprueba la <b>Declaración de los Derechos del Hombre y del Ciudadano</b> (la verás en detalle más adelante).</li>
</ul>
<p>El lema de la revolución fue <b>«Libertad, Igualdad, Fraternidad»</b>.</p>`
      ]},

      { tipo: 'leccion', titulo: 'De la monarquía constitucional a Napoleón', kael: 'Monarquía, república, Terror, Napoleón… Francia cambió de gobierno más veces que yo de capa.', min: 4, paginas: [
`<h3>Las etapas en orden</h3>
<table class="tabla">
<tr><th>Fecha</th><th>Etapa o hecho</th></tr>
<tr><td>1791</td><td><b>Constitución de 1791</b>: Francia es una <b>monarquía constitucional</b>: el rey sigue, pero con poder limitado y separación de poderes. Voto <b>censitario</b> (solo votaban hombres con cierta riqueza).</td></tr>
<tr><td>Junio 1791</td><td><b>Fuga a Varennes</b>: el rey intenta huir y lo detienen. La gente deja de confiar en él.</td></tr>
<tr><td>1792</td><td>Guerra contra Austria y Prusia. En septiembre se proclama la <b>República</b>.</td></tr>
<tr><td>21 de enero de 1793</td><td><b>Luis XVI es ejecutado</b> en la guillotina.</td></tr>
<tr><td>1793-1794</td><td><b>El Terror</b>: el gobierno de <b>Robespierre</b> persigue y ejecuta a miles de supuestos enemigos de la revolución. Termina con la ejecución del propio Robespierre (1794).</td></tr>
<tr><td>1795-1799</td><td><b>El Directorio</b>: gobierno moderado de la burguesía.</td></tr>
<tr><td>1799</td><td><b>Golpe de Estado de Napoleón Bonaparte</b>: fin de la etapa revolucionaria.</td></tr>
</table>`,
`<h3>¿Por qué se radicalizó?</h3>
<p><b>Radicalizarse</b> es volverse cada vez más extremo. Pasó por:</p>
<ul>
<li>La <b>desconfianza hacia el rey</b>, sobre todo después de Varennes.</li>
<li>La <b>guerra contra las monarquías europeas</b>, que temían que la revolución se extendiera.</li>
<li>Las <b>divisiones internas</b> y el hambre en las ciudades.</li>
</ul>
<div class="dato">Cambio clave: Francia pasó en pocos años de <b>monarquía absoluta → monarquía constitucional → república</b>.</div>`
      ]},

      { tipo: 'leccion', titulo: 'Las dos Declaraciones de derechos', kael: '¿Derechos para todos o solo para algunos? Ojo con Olympe de Gouges: es de las favoritas de la prueba.', min: 5, paginas: [
`<h3>Declaración de los Derechos del Hombre y del Ciudadano (26 de agosto de 1789)</h3>
<table class="tabla">
<tr><th>Artículo</th><th>Qué dice (resumen)</th><th>Idea</th></tr>
<tr><td>1</td><td>Los hombres nacen y permanecen libres e iguales en derechos</td><td>Libertad e igualdad</td></tr>
<tr><td>2</td><td>Los derechos naturales son la libertad, la propiedad, la seguridad y la resistencia a la opresión</td><td>Derechos naturales</td></tr>
<tr><td>3</td><td>La soberanía reside en la nación</td><td>Soberanía nacional</td></tr>
<tr><td>6</td><td>La ley es la expresión de la voluntad general y es igual para todos</td><td>Igualdad ante la ley</td></tr>
<tr><td>7 y 9</td><td>Nadie puede ser detenido sino en los casos que fija la ley; todos se presumen inocentes</td><td>Garantías judiciales</td></tr>
<tr><td>10 y 11</td><td>Libertad de opinión, también religiosa, y libre comunicación de pensamientos</td><td>Libertad de expresión</td></tr>
<tr><td>16</td><td>Una sociedad sin garantía de derechos ni separación de poderes no tiene constitución</td><td>Separación de poderes</td></tr>
</table>`,
`<h3>¿Para todos? El límite de 1789</h3>
<p>La Declaración hablaba de derechos <b>universales</b>, pero en la práctica <b>excluyó a las mujeres</b>: no podían votar ni ocupar cargos públicos. Además, el voto censitario dejó fuera a los hombres pobres, y la esclavitud siguió en las colonias francesas hasta 1794.</p>
<p>En <b>1791</b>, <b>Olympe de Gouges</b> escribió la <b>Declaración de los Derechos de la Mujer y de la Ciudadana</b>, copiando la estructura del texto de 1789 pero incluyendo a las mujeres.</p>`,
`<h3>Olympe de Gouges en sus palabras</h3>
<div class="fuente"><p>«I. La mujer nace libre y permanece igual al hombre en derechos. […]<br>X. Nadie debe ser molestado por sus opiniones incluso fundamentales; si la mujer tiene el derecho de subir al cadalso, debe tener también igualmente el de subir a la tribuna […]».</p><cite>Olympe de Gouges, <i>Declaración de los Derechos de la Mujer y de la Ciudadana</i>, 1791.</cite></div>
<p><b>Lectura del artículo X:</b> si una mujer puede ser condenada a muerte (subir al «cadalso», el lugar de ejecución), también debe poder hablar en política (subir a la «tribuna»).</p>
<p>Gouges fue <b>ejecutada en 1793</b>, durante el Terror.</p>`,
`<h3>De 1789 a 1948</h3>
<p>Los principios de 1789 (libertad, igualdad, seguridad, garantías judiciales) inspiraron la <b>Declaración Universal de los Derechos Humanos</b>, aprobada por la <b>ONU en 1948</b>, tras la Segunda Guerra Mundial.</p>
<table class="tabla">
<tr><th>1789</th><th>1791 (De Gouges)</th><th>1948 (ONU)</th></tr>
<tr><td>«Los hombres» nacen libres e iguales. En la práctica, solo hombres.</td><td>Incluye explícitamente a las mujeres.</td><td>«Todos los seres humanos», sin distinción de sexo, raza, religión ni opinión.</td></tr>
</table>
<div class="dato">Idea para la prueba: los derechos humanos se <b>construyeron históricamente</b>. Declarar un derecho no basta: hubo que luchar para que incluyera a todas las personas.</div>`
      ]},

      { tipo: 'leccion', titulo: 'El legado: consecuencias hasta hoy', kael: 'Lo mejor para el final: mucho de lo que viste sigue vivo hoy, incluso en Chile.', min: 4, paginas: [
`<h3>Consecuencias para los sistemas políticos actuales</h3>
<table class="tabla">
<tr><th>Consecuencia</th><th>Qué significa hoy</th></tr>
<tr><td>Fin del Antiguo Régimen</td><td>Se acabaron los privilegios por nacimiento y el absolutismo en Francia.</td></tr>
<tr><td>Soberanía nacional y popular</td><td>El poder viene de la nación y del pueblo: elecciones y representantes.</td></tr>
<tr><td>Constitucionalismo</td><td>Los países se rigen por una constitución escrita que limita el poder.</td></tr>
<tr><td>Separación de poderes</td><td>Ejecutivo, legislativo y judicial separados.</td></tr>
<tr><td>Igualdad ante la ley y ciudadanía</td><td>Las personas son ciudadanos con derechos, no súbditos.</td></tr>
<tr><td>Derechos humanos</td><td>La Declaración de 1789 es antecedente de la de 1948.</td></tr>
<tr><td>Secularización</td><td>Separación entre el Estado y la Iglesia.</td></tr>
</table>
<p>Dato curioso: las palabras <b>«izquierda» y «derecha»</b> en política vienen de dónde se sentaban los diputados en la Asamblea francesa.</p>`,
`<h3>EE.UU. y Francia: compáralas</h3>
<table class="tabla">
<tr><th></th><th>Independencia de EE.UU.</th><th>Revolución Francesa</th></tr>
<tr><td>Contra quién</td><td>Un poder <b>externo</b>: Gran Bretaña</td><td>Su <b>propio</b> rey y la sociedad estamental</td></tr>
<tr><td>Fecha clave</td><td>4 de julio de 1776</td><td>14 de julio de 1789</td></tr>
<tr><td>Documento</td><td>Declaración de Independencia (1776)</td><td>Declaración de los Derechos del Hombre y del Ciudadano (1789)</td></tr>
<tr><td>Resultado</td><td>República federal estable (Constitución de 1787)</td><td>Monarquía constitucional → república → Napoleón</td></tr>
<tr><td>En común</td><td colspan="2">Inspiradas en la <b>Ilustración</b>; defienden derechos naturales, soberanía popular y separación de poderes.</td></tr>
</table>
<div class="dato"><b>Simultaneidad:</b> ocurrieron casi al mismo tiempo (1776-1789) y se influyeron: Francia ayudó a EE.UU., y esa ayuda agravó la crisis francesa.</div>`
      ]},

      { tipo: 'clasificar', titulo: '¿Qué estamento soy?', min: 3,
        instrucciones: 'Ubica a cada personaje o característica en su estamento.',
        grupos: ['Primer Estado (clero)', 'Segundo Estado (nobleza)', 'Tercer Estado'],
        items: [
          ['Un obispo de París', 0],
          ['Un conde dueño de grandes tierras', 1],
          ['Un comerciante rico de la burguesía', 2],
          ['Cobraba el diezmo sobre las cosechas', 0],
          ['Cobraba derechos señoriales a los campesinos', 1],
          ['Un campesino que paga impuestos al rey', 2],
          ['Un abad de un monasterio', 0],
          ['Un duque con un alto cargo en el ejército', 1],
          ['Un artesano zapatero de la ciudad', 2]
        ]},

      { tipo: 'ordenar', titulo: 'Línea de tiempo de la Revolución', min: 4,
        instrucciones: 'Toca los hechos del más antiguo al más reciente.',
        items: [
          ['Se reúnen los Estados Generales', 'mayo 1789'],
          ['Juramento del Juego de Pelota', 'junio 1789'],
          ['Toma de la Bastilla', '14 de julio de 1789'],
          ['Abolición de los privilegios', '4 de agosto de 1789'],
          ['Declaración de los Derechos del Hombre y del Ciudadano', '26 de agosto de 1789'],
          ['Constitución: monarquía constitucional', '1791'],
          ['Se proclama la República', 'septiembre 1792'],
          ['Ejecución de Luis XVI', 'enero 1793'],
          ['Golpe de Estado de Napoleón', '1799']
        ]},

      { tipo: 'emparejar', titulo: 'Artículo de 1789 y su derecho', min: 3,
        instrucciones: 'Une cada artículo (resumido) con el derecho o principio que establece.',
        pares: [
          ['Art. 1: nacen y permanecen libres e iguales en derechos', 'Igualdad de derechos'],
          ['Art. 3: la soberanía reside en la nación', 'Soberanía nacional'],
          ['Art. 7: nadie puede ser detenido sino en los casos que fija la ley', 'Protección contra detenciones arbitrarias'],
          ['Art. 9: todo hombre se presume inocente', 'Presunción de inocencia'],
          ['Art. 11: libre comunicación de pensamientos y opiniones', 'Libertad de expresión'],
          ['Art. 16: sin separación de poderes no hay constitución', 'Separación de poderes']
        ]},

      { tipo: 'jefe', titulo: 'Jefe final: El Antiguo Régimen', min: 10,
        jefe: { nombre: 'El Antiguo Régimen', sprite: 'vastago_pyrakkan_elite', sala: 'tumba_campeon',
          entrada: '«Privilegios, estamentos, derecho divino… ¡nada cambiará!» Es el jefe final: usa todo lo que aprendiste.',
          kael: 'Un sistema entero convertido en un bicho de fuego. Si lo piensas, tiene sentido: quemaba a todos menos a los privilegiados.',
          burlas: ['¡Los privilegios siguen intactos!', 'El Tercer Estado sigue sin poder… gracias a ti.', '¿Eso es todo? La Bastilla sigue en pie.', '¡Que vuelva el voto por estamento! Dos contra uno, como siempre.'] },
        preguntas: [
          { q: '¿Qué grupos formaban el Tercer Estado en Francia?',
            o: ['Los obispos, los abades y los sacerdotes del reino',
                'Los duques, los condes y demás nobles con títulos',
                'La familia real y los ministros del rey',
                'La burguesía, los campesinos y los artesanos'], c: 3,
            por: 'El Tercer Estado era todo el que no era clero ni nobleza: burguesía, campesinos, artesanos y trabajadores. Era alrededor del 98 % de la población.' },
          { q: 'Sieyès escribió: «¿Qué es el Tercer Estado? Todo. ¿Qué ha sido hasta ahora en el orden político? Nada». ¿Qué denunciaba?',
            o: ['Que el Tercer Estado era muy pequeño y no pagaba ningún impuesto',
                'Que la mayoría sostenía al país pero no tenía poder político',
                'Que la nobleza era el grupo más numeroso y trabajador del reino',
                'Que el rey ya había entregado todo el poder al pueblo francés'], c: 1,
            por: 'El Tercer Estado era la mayoría y pagaba los impuestos («todo»), pero no tenía poder político («nada»).' },
          { q: '¿Cuál de estas fue una causa económica de la Revolución Francesa?',
            o: ['La publicación de «El contrato social» de Rousseau, en el año 1762',
                'El ejemplo de la independencia de las trece colonias de Estados Unidos',
                'Las malas cosechas de 1788 y el alza del precio del pan',
                'La debilidad política del rey Luis XVI frente a la nobleza'], c: 2,
            por: 'Las malas cosechas encarecieron el pan y provocaron hambre: causa económica. Rousseau es una causa ideológica, EE.UU. un ejemplo externo y la debilidad del rey, política.' },
          { q: '¿Por qué el Tercer Estado se opuso al voto por estamento en los Estados Generales?',
            o: ['Porque así el clero y la nobleza siempre ganaban 2 votos a 1',
                'Porque el Tercer Estado no quería participar en ninguna votación del reino',
                'Porque el rey había prohibido que el clero asistiera a la reunión',
                'Porque querían que solo votaran los nobles con títulos más antiguos'], c: 0,
            por: 'Con un voto por estamento, los dos privilegiados (clero y nobleza) se unían y ganaban 2 a 1. El Tercer Estado pedía el voto por cabeza.' },
          { q: '¿Qué juraron los diputados del Tercer Estado en el Juramento del Juego de Pelota (20 de junio de 1789)?',
            o: ['Obedecer al rey en todo lo que ordenara sin hacerle preguntas',
                'Volver a sus casas y disolver la Asamblea apenas se lo pidieran',
                'No separarse hasta darle a Francia una Constitución',
                'Declarar la guerra a Gran Bretaña para apoyar a Estados Unidos'], c: 2,
            por: 'Juraron no separarse hasta redactar una Constitución: un desafío directo al poder absoluto del rey.' },
          { q: '¿Por qué la toma de la Bastilla (14 de julio de 1789) se volvió el símbolo de la revolución?',
            o: ['Porque allí vivía el rey Luis XVI con toda su familia',
                'Porque era el palacio donde se reunían los Estados Generales',
                'Porque ese mismo día se firmó la Constitución de Estados Unidos',
                'Porque era una prisión que representaba el poder absoluto'], c: 3,
            por: 'La Bastilla era una fortaleza-prisión, símbolo del poder del rey. Su caída mostró que el pueblo ya no aceptaba el absolutismo.' },
          { q: 'El 4 de agosto de 1789, la Asamblea abolió los privilegios. ¿Qué significó?',
            o: ['Que el clero y la nobleza recibieron todavía más tierras y títulos',
                'El fin legal de la sociedad estamental',
                'Que el Tercer Estado tuvo que pagar impuestos dobles al rey',
                'Que Francia volvió a ser una monarquía absoluta como antes'], c: 1,
            por: 'Al abolir los privilegios feudales y señoriales, la ley dejó de distinguir entre estamentos: fin legal de la sociedad estamental.' },
          { q: '¿Qué derechos naturales reconoce el artículo 2 de la Declaración de 1789?',
            o: ['Libertad, propiedad, seguridad y resistencia a la opresión',
                'Obediencia al rey, pago del diezmo a la Iglesia y lealtad a la nobleza',
                'Votar solo si se tiene una gran fortuna, como los nobles del reino',
                'Tener esclavos, títulos de nobleza y tierras heredadas de la familia'], c: 0,
            por: 'El artículo 2 nombra cuatro derechos naturales: libertad, propiedad, seguridad y resistencia a la opresión.' },
          { q: '¿Qué propuso Olympe de Gouges en su Declaración de 1791?',
            o: ['Que solo los hombres con propiedades pudieran votar en las elecciones',
                'Que se devolviera al rey todo el poder que tenía antes de 1789',
                'Que las mujeres se alejaran de la política para cuidar el hogar',
                'Que las mujeres tuvieran los mismos derechos que los hombres'], c: 3,
            por: 'De Gouges denunció que la Declaración de 1789 excluía a las mujeres y reclamó para ellas los mismos derechos: «La mujer nace libre y permanece igual al hombre en derechos».' },
          { q: '¿Qué ocurrió durante el Terror (1793-1794)?',
            o: ['Napoleón se coronó emperador y conquistó gran parte de Europa',
                'El rey recuperó su poder absoluto con el apoyo de la nobleza',
                'El gobierno de Robespierre ejecutó a miles de supuestos enemigos',
                'Francia firmó la paz con todas las monarquías de Europa y bajó sus impuestos'], c: 2,
            por: 'Durante el Terror, el gobierno de Robespierre persiguió y ejecutó a miles de supuestos enemigos de la revolución, entre ellos Olympe de Gouges.' },
          { q: '¿Qué legado de la Revolución Francesa sigue presente en los sistemas políticos actuales?',
            o: ['La igualdad ante la ley y la soberanía nacional',
                'Los privilegios de la nobleza para no pagar impuestos',
                'El poder absoluto de los reyes por derecho divino',
                'La división de la sociedad en tres estamentos cerrados'], c: 0,
            por: 'La igualdad ante la ley, la soberanía nacional, la constitución y los derechos ciudadanos siguen vigentes. Lo demás es justamente lo que la revolución eliminó.' },
          { q: '¿Cuál es una diferencia clave entre la independencia de EE.UU. y la Revolución Francesa?',
            o: ['Las dos lucharon contra un imperio colonial que estaba al otro lado del océano',
                'EE.UU. luchó contra un poder externo; Francia, contra su propio rey',
                'Francia ocurrió primero y EE.UU. copió su Declaración de derechos años después',
                'Ninguna de las dos se inspiró en ideas de la Ilustración ni escribió declaraciones'], c: 1,
            por: 'EE.UU. se independizó de Gran Bretaña (poder externo); Francia hizo una revolución interna contra su propio rey y la sociedad estamental. Ambas se inspiraron en la Ilustración.' }
        ]}
    ],
    resumen: `<h3>Apuntes · Revolución Francesa</h3>
<ul>
<li><b>Sociedad estamental:</b> 1° Estado = clero; 2° = nobleza (privilegiados); 3° = burguesía, campesinos, artesanos (~98 %, pagaba impuestos). Sieyès: «¿Qué es el Tercer Estado? Todo».</li>
<li><b>Causas:</b> bancarrota (deudas, ayuda a EE.UU.), malas cosechas de 1788 y precio del pan, desigualdad, ideas ilustradas, rey débil (Luis XVI), ejemplo de EE.UU.</li>
<li><b>1789:</b> Estados Generales (5 de mayo; conflicto por el voto por estamento o por cabeza) → Asamblea Nacional (17 de junio) → Juramento del Juego de Pelota (20 de junio) → <b>Bastilla (14 de julio)</b> → abolición de privilegios (4 de agosto) → <b>Declaración de Derechos del Hombre y del Ciudadano (26 de agosto)</b>.</li>
<li><b>Después:</b> Constitución de 1791 (monarquía constitucional, voto censitario) · Varennes (1791) · República (1792) · ejecución de Luis XVI (enero de 1793) · Terror de Robespierre (1793-1794) · Directorio (1795) · Napoleón (1799).</li>
<li><b>Declaración de 1789:</b> libres e iguales (art. 1); libertad, propiedad, seguridad, resistencia a la opresión (art. 2); soberanía en la nación (art. 3); ley igual para todos (art. 6); presunción de inocencia (art. 9); libertad de expresión (art. 11); separación de poderes (art. 16). Límite: excluyó a las mujeres.</li>
<li><b>Olympe de Gouges (1791):</b> Declaración de los Derechos de la Mujer y de la Ciudadana. Ejecutada en 1793.</li>
<li><b>Legado:</b> fin del Antiguo Régimen, soberanía nacional/popular, constitución, separación de poderes, igualdad ante la ley, ciudadanía, derechos humanos (ONU, 1948), secularización. Lema: Libertad, Igualdad, Fraternidad.</li>
</ul>`
  }
  ]
};

/* ══════════════════════════════════════════════════════════
   VOZ (v2) — Kael narra. Biblia de voz:
   - Tutea al jugador por su nick; nunca se burla de él.
   - Lenguaje limpio: en vez de groserías, «¡El diabloh!» y «¡Qué huezaso!».
   - El humor va en diálogos y reacciones, nunca dentro de una lección ni de una tabla.
   - Bromea con que es un sprite y con los disfraces de los jefes.
   ══════════════════════════════════════════════════════════ */
JUEGO.voz = {
  intro: [
    ['kael', '¡Hey! Sí, tú, el que está mirando la pantalla. Bienvenido a Las Crónicas de la Razón.'],
    ['kael', 'Soy Kael, asesino de las sombras… y desde hoy, profesor de Historia. ¡El diabloh! Nadie me preguntó si quería.'],
    ['zayler', 'Y yo soy Zayler, Inquisidor del Alba. Vine a asegurarme de que Kael enseñe la historia como fue, sin inventar nada.'],
    ['kael', 'El plan es simple: tres mundos. La Ilustración, la Independencia de Estados Unidos y la Revolución Francesa. Justo lo que entra en tu prueba.'],
    ['kael', 'En cada mundo lees lecciones, juegas minijuegos y al final peleas contra un jefe. Los jefes se derrotan respondiendo bien, como en el examen.'],
    ['zayler', 'Cada respuesta correcta es un golpe de mi martillo. Cada error… lo recibo yo. Así que lee con atención, por favor.'],
    ['kael', 'Tranquilo, tiene armadura. Si llegas al final de los tres mundos, la prueba va a ser pan comido.'],
    ['kael', 'Ahora sí, la pregunta importante: ¿quién juega esta vez?']
  ],
  regreso: ['¡Volviste! Sabía que no ibas a poder vivir sin mí.', '¡De vuelta a las andadas! ¿Quién se anima hoy?', 'Mira quién regresó. El Antiguo Régimen ya está temblando.'],
  bien: ['¡Golpe directo!', 'Eso le dolió hasta en la corona.', 'Así se responde. Me caes bien.', 'Respuesta limpia. Ni yo lo habría hecho mejor. Bueno, sí, pero casi.', '¡Toma! Directo al libro de historia.', 'Correcta. Zayler está orgulloso, aunque no lo diga.'],
  mal: ['¡El diabloh! Lee la explicación, que esa vuelve a aparecer.', '¡Qué huezaso! Tranquilo, se aprende fallando.', 'Uy. Anota esa para repasar.', 'Esa estaba difícil. Mira por qué y sigue.', 'Zayler recibió el golpe. Él aguanta; tú lee la explicación.'],
  leccion: ['Lección guardada. Siguiente.', 'Esto va a salir en la prueba, créeme.', 'Leído y archivado. Sigamos.', 'Más sabio que hace cinco minutos. Bien.'],
  perfecto: ['Sin un solo error. ¿Seguro que no eres un ilustrado disfrazado?', 'Perfecto. Hasta Montesquieu aplaudiría.', 'Impecable. Me estás dejando sin trabajo.'],
  conErrores: ['Listo. Con algunos tropiezos, pero listo.', 'Terminado. Repasa los que fallaste y quedas impecable.', 'Hecho. Los errores son pistas de lo que hay que repasar.'],
  derrota: ['Caíste, pero los errores de abajo son el mapa para ganar. Léelos y vuelve.', '¡Qué huezaso! Nada grave: repasa los errores y revancha.', 'Hasta yo pierdo a veces. Bueno, no, pero tú puedes reintentar.'],
  diploma: 'Lo lograste. Tres mundos, tres jefes y un montón de historia en la cabeza. Bienvenido al equipo. Ahora a darlo todo en la prueba.'
};
