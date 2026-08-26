const GUIDE_DATA = {
  id: 'isw-g1-ciclos-de-vida-software',
  subject: 'ingenieria-software',
  subjectLabel: 'Ingeniería de Software',
  subjectIcon: '💻',
  title: 'Ciclos de vida de un Proyecto de Software',
  examRef: 'Unidad 1 · Módulo 2 · Prof. Víctor Valenzuela Ruz',
  nextGuideHint: 'Próxima guía: Examen de práctica (40 preguntas) sobre este mismo contenido.',

  reference:{
    title:'Datos de ciclos de vida de software',
    html:`
      <h3>Las 6 etapas del ciclo de vida del software</h3>
      <div class="formula">1. Requerimiento — definir las necesidades de información del usuario.</div>
      <div class="formula">2. Análisis y diseño — organizar la información recolectada en especificaciones.</div>
      <div class="formula">3. Construcción — implementar los componentes diseñados.</div>
      <div class="formula">4. Prueba — asegurar que los componentes cumplan la especificación.</div>
      <div class="formula">5. Implementación (despliegue) — entregar el producto finalizado al cliente.</div>
      <div class="formula">6. Mantenimiento — corregir problemas y liberar nuevas versiones.</div>

      <h3>Atributos de un buen software</h3>
      <div class="formula">Mantenibilidad → puede evolucionar ante cambios de los clientes.</div>
      <div class="formula">Confiabilidad → no causa daños físicos ni económicos ante una falla.</div>
      <div class="formula">Eficiencia → no malgasta memoria ni ciclos de procesamiento.</div>
      <div class="formula">Usabilidad → fácil de utilizar, con interfaz y documentación adecuadas.</div>

      <h3>Actividades fundamentales del proceso</h3>
      <div class="formula">Especificación → definir funcionalidad y restricciones.</div>
      <div class="formula">Diseño e implementación → construir el software según la especificación.</div>
      <div class="formula">Validación → asegurar que cumple lo que quiere el cliente.</div>
      <div class="formula">Evolución → adaptarse a nuevas necesidades del cliente.</div>
      <p>Actividades protectoras (Pressman): seguimiento y control, revisiones técnicas, garantía de calidad, gestión de configuración, documentación, gestión de reutilización, mediciones, gestión de riesgos.</p>

      <h3>Modelos de ciclo de vida</h3>
      <div class="formula">Cascada → Requisitos y análisis → Diseño de sistema → Implementación → Integración y pruebas → Despliegue → Mantenimiento. Fases que NO se superponen.</div>
      <div class="formula">Incremental → Requerimientos y análisis → Diseño y codificación → Pruebas → Despliegue, repetido por módulos ("multi-cascada").</div>
      <div class="formula">Espiral → Planificación → Análisis de riesgo → Implementación → Evaluación, repetido en iteraciones ("espirales"). Énfasis en el riesgo.</div>
    `
  },

  blocks: [
    {
      type:'hook',
      minutes:3,
      prompt:'💻 Las economías de todas las naciones desarrolladas dependen del software, y cada vez más sistemas son controlados por él. Pero antes de escribir la primera línea de código de un proyecto real, un ingeniero de software debe responder dos preguntas: ¿cómo defino lo que realmente quiere mi cliente? y ¿qué pasos debo seguir para desarrollarlo?',
      subPrompt:'Piensa: ¿existe una única forma correcta de organizar esos pasos, o distintos proyectos necesitan distintos modelos?',
      reflection:`<strong>🧠 Para reflexionar:</strong><br><br>
        No existe un único modelo de proceso que sea efectivo para todos los proyectos: la elección depende de qué tan ciertos son los requisitos, el tamaño del proyecto y los recursos disponibles. En esta guía vas a conocer el ciclo de vida general del software y los tres modelos más usados para organizarlo: Cascada, Incremental y Espiral.<br><br>
        <em>💡 Tip para la prueba:</em> Si necesitas repasar las etapas, atributos o modelos exactos, usa el botón <strong>📖 Datos</strong> arriba — puedes consultarlo cuantas veces quieras y siempre volverás exactamente al ejercicio donde estabas.`
    },
    {
      type:'goal',
      minutes:1,
      text:'Hoy vas a explicar qué es la <strong>Ingeniería de Software</strong> como disciplina, las <strong>etapas del ciclo de vida</strong> del software, sus <strong>atributos de calidad</strong>, y los principales <strong>modelos de ciclo de vida</strong> (Cascada, Incremental, Espiral).'
    },
    {
      type:'teach',
      minutes:8,
      title:'¿Qué es el software y la Ingeniería de Software?',
      genre:'Universitario · Conceptual',
      wordCount:'~290 palabras',
      html:`
        <h3>¿Qué es el software y la Ingeniería de Software?</h3>
        <p>Las economías de todas las naciones desarrolladas dependen del software: cada vez más sistemas son controlados por programas, y el gasto en software representa una fracción significativa del PBI en los países desarrollados.</p>
        <p>El software de computadora es el producto que construyen los programadores profesionales, y al que después le dan mantenimiento durante un largo tiempo. Incluye programas que se ejecutan en una computadora de cualquier tamaño y arquitectura. Los productos software pueden clasificarse en dos grandes tipos. El <span class="vhl" title="Software desarrollado para ser vendido a una gama de diversos clientes, como Excel o Word">software genérico</span> se desarrolla para ser vendido a una gama de diversos clientes. El <span class="vhl" title="Software desarrollado para un cliente particular, acorde a sus requerimientos y especificaciones propias">software a medida</span>, en cambio, se desarrolla para un cliente particular, acorde a sus requerimientos y especificaciones propias.</p>
        <p>La <span class="vhl" title="Disciplina de la ingeniería que concierne a todo lo referente con la producción de software: proceso, métodos y herramientas">Ingeniería de Software</span> es la disciplina de la ingeniería que concierne a todo lo referente con la producción de software. Está formada por un proceso, un conjunto de métodos (o prácticas) y un conjunto de herramientas que permiten a los profesionales elaborar software de cómputo de alta calidad. Un ingeniero de software debe adoptar un enfoque sistemático y organizado con respecto a su trabajo, utilizando herramientas y técnicas apropiadas según el problema planteado, las restricciones del desarrollo y los recursos disponibles.</p>
        <p>Al proceso de desarrollar un producto software aplicando los principios y métodos de la Ingeniería de Software se le llama <span class="vhl" title="Proceso de desarrollo inicial, mantenimiento y actualizaciones de un producto software hasta que satisface los requerimientos esperados">evolución del software</span>. Este proceso incluye el desarrollo inicial, el mantenimiento y las actualizaciones posteriores, hasta que el producto finalmente satisface los requerimientos esperados. Ningún producto software se considera "terminado" para siempre: incluso después de entregado, sigue evolucionando mientras exista una necesidad de adaptarlo a nuevos requerimientos o de corregir problemas.</p>`,
      vocab:[
        { word:'software genérico', ctx:'"El software genérico se desarrolla para ser vendido a una gama de diversos clientes."',
          opts:['Desarrollado para ser vendido a una gama de diversos clientes','Desarrollado para un cliente particular según sus requerimientos','Un programa que solo corrige errores del sistema','Otro nombre para la Ingeniería de Software'], c:0,
          def:'Software desarrollado para ser vendido a una gama de diversos clientes, como Excel o Word.', syn:'software comercial estándar', ant:'software a medida',
          ex:'Word y Excel son ejemplos de software genérico.' },
        { word:'software a medida', ctx:'"El software a medida... se desarrolla para un cliente particular, acorde a sus requerimientos y especificaciones propias."',
          opts:['Software desarrollado para un cliente particular, acorde a sus requerimientos y especificaciones propias','Software vendido a una gama diversa de clientes sin adaptarse a las necesidades particulares de ninguno de ellos','Un tipo de modelo de ciclo de vida que organiza las etapas de análisis, diseño e implementación del proyecto','El resultado final de las pruebas de software antes de ser entregado y validado por el cliente'], c:0,
          def:'Software desarrollado para un cliente particular, acorde a sus requerimientos y especificaciones propias.', syn:'software a la medida, software personalizado', ant:'software genérico',
          ex:'Un sistema de inventario diseñado solo para una empresa específica es software a medida.' },
        { word:'Ingeniería de Software', ctx:'"La Ingeniería de Software es la disciplina de la ingeniería que concierne a todo lo referente con la producción de software."',
          opts:['Un tipo de software genérico diseñado especialmente para venderse a un amplio número de clientes distintos','El nombre de una de las etapas iniciales del ciclo de vida, donde se recopilan los requerimientos del cliente','Disciplina de la ingeniería que concierne a la producción de software: proceso, métodos y herramientas','Un modelo de ciclo de vida específico que organiza el desarrollo en fases secuenciales sin superposición'], c:2,
          def:'Disciplina de la ingeniería que concierne a todo lo referente con la producción de software, formada por un proceso, métodos y herramientas.', syn:'disciplina de desarrollo de software', ant:'-',
          ex:'La Ingeniería de Software incluye tanto el proceso de desarrollo como las herramientas y métodos usados.' },
        { word:'evolución del software', ctx:'"Al proceso de desarrollar un producto software aplicando los principios y métodos de la Ingeniería de Software se le llama evolución del software."',
          opts:['El proceso de desarrollo inicial, mantenimiento y actualizaciones de un software hasta satisfacer los requerimientos esperados','Un tipo de prueba de software que se realiza únicamente después de finalizar todo el desarrollo del sistema y antes de la entrega oficial al cliente','El nombre de un modelo de ciclo de vida que organiza el desarrollo en iteraciones llamadas espirales','La primera etapa del ciclo de vida, en la que se recogen los requerimientos iniciales del cliente'], c:0,
          def:'Proceso de desarrollo inicial, mantenimiento y actualizaciones de un producto software, hasta que satisface los requerimientos esperados.', syn:'ciclo de vida evolutivo', ant:'software terminado de forma definitiva',
          ex:'Un software sigue en evolución incluso después de entregado al cliente, mientras reciba actualizaciones.' }
      ]
    },
    {
      type:'teach',
      minutes:8,
      title:'El ciclo de vida del software',
      genre:'Universitario · Conceptual',
      wordCount:'~300 palabras',
      html:`
        <h3>El ciclo de vida del software</h3>
        <p>Al proceso de diseñar, desarrollar e implementar una aplicación se le llama <span class="vhl" title="Secuencia de etapas estructuradas y bien definidas para desarrollar un producto de software deseado">ciclo de vida del software</span>: una secuencia de etapas estructuradas y bien definidas para desarrollar el producto deseado. Este ciclo debe producir software fiable y de alta calidad que cumpla y exceda las expectativas del cliente, alcanzando los objetivos para los que fue creado, y al costo que se estimó inicialmente.</p>
        <p>La primera etapa es la definición de los <span class="vhl" title="Necesidades de información del usuario que el software debe satisfacer">requerimientos</span>: las necesidades de información del usuario. El cliente normalmente tiene una visión incompleta de lo que necesita, por lo que es tarea del equipo ayudarle a obtener una visión completa. La segunda etapa comprende el análisis y el diseño: aquí se organiza toda la información recolectada y se traduce en especificaciones para el producto o sus componentes.</p>
        <p>La tercera etapa es la construcción del software, donde se implementan los componentes diseñados en la etapa anterior. La cuarta etapa es la prueba del software, encargada de asegurar que los componentes individuales cumplan con la especificación creada durante el diseño. La quinta etapa es la <span class="vhl" title="Etapa en que se muestra al cliente el producto ya finalizado, enseñándole su funcionamiento">implementación</span> (o despliegue): aquí se muestra al cliente el producto ya finalizado, enseñándole su funcionamiento para lograr un uso eficaz y la satisfacción de quienes lo utilizarán.</p>
        <p>La sexta y última etapa es el <span class="vhl" title="Etapa en que se corrigen problemas y se libera el producto como una nueva versión o revisión">mantenimiento del software</span>: aquí se corrigen problemas y se libera el producto como una nueva versión o revisión. Después de este último ciclo, suelen realizarse actualizaciones con correcciones o nuevas funcionalidades. Para muchas actualizaciones es necesario retomar el ciclo de vida completo para determinar los alcances del cambio, aunque algunas correcciones menores no requieren repetir todo el ciclo.</p>`,
      vocab:[
        { word:'ciclo de vida del software', ctx:'"una secuencia de etapas estructuradas y bien definidas para desarrollar el producto deseado"',
          opts:['Un tipo de software genérico desarrollado para venderse a una amplia variedad de clientes distintos','El nombre de una prueba de calidad que se aplica solo al final del proceso de desarrollo','Secuencia de etapas estructuradas y bien definidas para desarrollar un producto de software','Otro nombre para la garantía de calidad del software durante todo el proceso de desarrollo'], c:2,
          def:'Secuencia de etapas estructuradas y bien definidas para desarrollar el producto de software deseado.', syn:'proceso de desarrollo del software', ant:'-',
          ex:'El ciclo de vida del software incluye desde el requerimiento hasta el mantenimiento.' },
        { word:'requerimientos', ctx:'"la definición de las necesidades de información del usuario (conocidas como los requerimientos)"',
          opts:['Las necesidades de información del usuario que el software debe satisfacer','El nombre de la etapa final del ciclo de vida, donde se corrigen errores y se libera una nueva versión','Un tipo de modelo de proceso que organiza el desarrollo en iteraciones sucesivas llamadas espirales','Las pruebas realizadas al software durante la etapa de verificación antes de la entrega final'], c:0,
          def:'Necesidades de información del usuario que el software debe satisfacer.', syn:'necesidades del cliente', ant:'especificación técnica final',
          ex:'El cliente suele tener una visión incompleta de sus propios requerimientos al inicio del proyecto.' },
        { word:'implementación', ctx:'"la implementación en esta se muestra al cliente el producto ya finalizado"',
          opts:['Etapa en que se muestra al cliente el producto ya finalizado, enseñándole su funcionamiento','La etapa donde se corrigen errores después de la entrega y se libera una nueva versión del sistema','La primera etapa del ciclo de vida, en la que se recopilan las necesidades de información del cliente','Un sinónimo de requerimientos, referido a las necesidades iniciales de información del usuario'], c:0,
          def:'Etapa del ciclo de vida en que se muestra al cliente el producto ya finalizado, enseñándole su funcionamiento.', syn:'despliegue', ant:'mantenimiento',
          ex:'En la etapa de implementación se busca la satisfacción de quienes usarán el software.' },
        { word:'mantenimiento del software', ctx:'"La sexta y última etapa es el mantenimiento del software... se corrigen problemas y se libera el producto como una nueva versión."',
          opts:['La primera etapa del ciclo de vida, donde se definen los requerimientos iniciales del usuario','Un sinónimo de análisis y diseño, donde se traduce la información recolectada en especificaciones','El proceso de vender el software a nuevos clientes una vez finalizado todo el desarrollo','Etapa en que se corrigen problemas y se libera el producto como una nueva versión o revisión'], c:3,
          def:'Etapa del ciclo de vida en que se corrigen problemas y se libera el producto como una nueva versión o revisión.', syn:'soporte y actualización', ant:'implementación',
          ex:'El mantenimiento puede requerir retomar el ciclo de vida completo si el cambio es grande.' }
      ]
    },
    {
      type:'teach',
      minutes:8,
      title:'Atributos de un buen software y el proceso de desarrollo',
      genre:'Universitario · Conceptual',
      wordCount:'~300 palabras',
      html:`
        <h3>Atributos de un buen software y el proceso de desarrollo</h3>
        <p>No basta con que un software funcione: para ser considerado un buen software, debe cumplir ciertos atributos. La mantenibilidad exige que el software se escriba de forma que pueda evolucionar para cumplir las necesidades de cambio de los clientes, ya que el cambio es una consecuencia inevitable de los cambios en el entorno de negocios. La <span class="vhl" title="Atributo que exige que el software no cause daños físicos ni económicos ante una falla del sistema">confiabilidad</span> abarca la fiabilidad, protección y seguridad del software: un software confiable no debe causar daños físicos ni económicos ante una falla del sistema. La eficiencia implica que el software no malgaste recursos como memoria o ciclos de procesamiento, cuidando los tiempos de respuesta. La <span class="vhl" title="Atributo que exige que el software sea fácil de utilizar, con interfaz y documentación adecuadas">usabilidad</span> exige que el software sea fácil de utilizar, sin esfuerzo adicional para el usuario, lo que requiere una interfaz apropiada y documentación adecuada.</p>
        <p>Todo proceso de desarrollo de software, sin importar el modelo elegido, comparte un conjunto de actividades fundamentales. La especificación de software define la funcionalidad y las restricciones operacionales que debe cumplir el sistema. El diseño e implementación traduce esa especificación en un software construido. La <span class="vhl" title="Actividad que asegura que el software cumpla con lo que realmente quiere el cliente">validación</span> asegura que el software cumpla con lo que realmente quiere el cliente. La evolución permite que el software se adapte a necesidades futuras.</p>
        <p>Además de estas actividades fundamentales, Roger S. Pressman describe un conjunto de <span class="vhl" title="Actividades que acompañan todo el proceso de desarrollo, sin pertenecer a una sola etapa: control, revisiones, calidad, configuración, documentación, reutilización, mediciones y riesgos">actividades protectoras</span> que se aplican a lo largo de todo el proceso: el seguimiento y control del proyecto, las revisiones técnicas formales, la garantía de calidad del software, la gestión de configuración, la preparación de documentos, la gestión de reutilización, las mediciones y la gestión de riesgos. Estas actividades no pertenecen a una sola etapa: acompañan el proceso completo, de principio a fin.</p>`,
      vocab:[
        { word:'confiabilidad', ctx:'"La confiabilidad abarca la fiabilidad, protección y seguridad del software: un software confiable no debe causar daños físicos ni económicos ante una falla."',
          opts:['La capacidad del software de ser fácil de usar sin necesitar documentación ni esfuerzo adicional por parte del usuario final','El proceso de corregir errores después de la entrega, liberando una nueva versión del sistema','Un sinónimo de eficiencia, referido al buen uso de la memoria y los ciclos de procesamiento','Atributo que exige que el software no cause daños físicos ni económicos ante una falla del sistema'], c:3,
          def:'Atributo que exige que el software no cause daños físicos ni económicos ante una falla del sistema, abarcando fiabilidad, protección y seguridad.', syn:'fiabilidad', ant:'-',
          ex:'Un sistema bancario necesita alta confiabilidad para no causar pérdidas económicas ante una falla.' },
        { word:'usabilidad', ctx:'"La usabilidad exige que el software sea fácil de utilizar, sin esfuerzo adicional para el usuario."',
          opts:['Atributo que exige que el software sea fácil de utilizar, con interfaz y documentación adecuadas','La capacidad del software de no malgastar memoria ni ciclos de procesamiento durante su ejecución','Un sinónimo de mantenibilidad, referido a la capacidad de evolucionar ante cambios del cliente','El proceso de validar los requerimientos del cliente antes de comenzar el diseño del sistema'], c:0,
          def:'Atributo que exige que el software sea fácil de utilizar, sin esfuerzo adicional, requiriendo interfaz y documentación adecuadas.', syn:'facilidad de uso', ant:'-',
          ex:'Una app con una interfaz confusa tiene baja usabilidad, aunque funcione correctamente.' },
        { word:'validación', ctx:'"La validación asegura que el software cumpla con lo que realmente quiere el cliente."',
          opts:['Definir la funcionalidad y restricciones operacionales que debe cumplir el sistema completo','Un atributo relacionado con la memoria del sistema y los ciclos de procesamiento utilizados','Actividad que asegura que el software cumpla con lo que realmente quiere el cliente','El nombre de la primera etapa del ciclo de vida, donde se recopilan los requerimientos'], c:2,
          def:'Actividad fundamental del proceso que asegura que el software cumpla con lo que realmente quiere el cliente.', syn:'verificación con el cliente', ant:'especificación',
          ex:'La validación se realiza para confirmar que el software resuelve el problema real del cliente.' },
        { word:'actividades protectoras', ctx:'"Roger S. Pressman describe un conjunto de actividades protectoras que se aplican a lo largo de todo el proceso"',
          opts:['Las cuatro actividades fundamentales del proceso de desarrollo: especificación, diseño, validación y evolución','Un sinónimo de atributos de buen software, como la mantenibilidad y la confiabilidad del sistema','Las etapas finales del ciclo de vida, encargadas de entregar y mantener el producto terminado','Actividades que acompañan todo el proceso de desarrollo, como control, calidad y gestión de riesgos'], c:3,
          def:'Actividades descritas por Pressman que acompañan todo el proceso de desarrollo (control, revisiones, calidad, configuración, documentación, reutilización, mediciones, riesgos), sin pertenecer a una sola etapa.', syn:'actividades transversales del proceso', ant:'actividades fundamentales',
          ex:'La gestión de riesgos es una de las actividades protectoras descritas por Pressman.' }
      ]
    },
    {
      type:'teach',
      minutes:8,
      title:'Modelos de ciclo de vida: Cascada, Incremental y Espiral',
      genre:'Universitario · Conceptual',
      wordCount:'~330 palabras',
      html:`
        <h3>Modelos de ciclo de vida: Cascada, Incremental y Espiral</h3>
        <p>Un modelo de proceso, o paradigma de Ingeniería de Software, es una plantilla o marco que define el proceso a través del cual se crea software. Según Sommerville, un <span class="vhl" title="Representación simplificada de un proceso de software, representada desde una perspectiva específica">modelo de proceso</span> de software es "una representación simplificada de un proceso de software, representada desde una perspectiva específica": por su naturaleza, todo modelo es una abstracción simplificada de un proceso real. Los tres modelos de ciclo de vida más comunes son el modelo cascada, el incremental y el espiral.</p>
        <p>El <span class="vhl" title="Modelo de ciclo de vida lineal-secuencial donde cada fase debe terminar antes de que comience la siguiente">modelo cascada</span> (o Waterfall) organiza el desarrollo como un ciclo de vida lineal-secuencial: cada fase debe terminarse completamente antes de que comience la siguiente, y las fases no se superponen. Sus fases son requisitos y análisis, diseño de sistema, implementación, integración y pruebas, despliegue del sistema, y mantenimiento. Se utiliza principalmente en proyectos pequeños con requisitos predefinidos y poco inciertos, ya que las pruebas solo se inician una vez finalizado todo el desarrollo.</p>
        <p>El <span class="vhl" title="Modelo que divide los requerimientos en varias entregas o módulos, cada uno con su propio mini-ciclo de desarrollo">modelo incremental</span> divide todos los requerimientos en varias entregas o "compilaciones", por lo que también se le llama un ciclo "multi-cascada". Los requerimientos se dividen en módulos más pequeños y manejables, y cada módulo atraviesa las fases de requerimientos, diseño, implementación y pruebas. Una primera versión se produce en el primer módulo, y cada versión posterior agrega funciones a la anterior, hasta lograr el sistema completo.</p>
        <p>El <span class="vhl" title="Modelo similar al incremental pero con mayor énfasis en el análisis de riesgo, organizado en iteraciones llamadas espirales">modelo espiral</span> es similar al incremental, pero pone mayor énfasis en el análisis de riesgo. Tiene cuatro fases que se repiten en iteraciones llamadas "espirales": planificación (se recogen los requisitos), análisis de riesgo (se identifican riesgos y se crean prototipos, sugiriendo soluciones alternativas si es necesario), implementación (se desarrolla el software y se prueba) y evaluación (el cliente evalúa el proyecto antes de pasar a la siguiente espiral). Existen además otros modelos, como el Modelo V, RAD, iterativos, de prototipos, evolutivos, orientados a objetos y ágiles.</p>`,
      vocab:[
        { word:'modelo cascada', ctx:'"El modelo cascada (o Waterfall) organiza el desarrollo como un ciclo de vida lineal-secuencial: cada fase debe terminarse completamente antes de que comience la siguiente."',
          opts:['Modelo de ciclo de vida lineal-secuencial donde cada fase debe terminar antes de que comience la siguiente','Modelo que divide los requerimientos en varias entregas o módulos, repitiendo el ciclo en cada uno de forma independiente','Modelo enfocado principalmente en el análisis de riesgo, organizado en iteraciones repetidas','Un sinónimo de actividades protectoras, como la gestión de riesgos y la garantía de calidad'], c:0,
          def:'Modelo de ciclo de vida lineal-secuencial donde cada fase debe terminarse completamente antes de que comience la siguiente; las fases no se superponen.', syn:'Waterfall', ant:'modelo incremental',
          ex:'El modelo cascada se usa en proyectos pequeños con requisitos predefinidos y poco inciertos.' },
        { word:'modelo incremental', ctx:'"El modelo incremental divide todos los requerimientos en varias entregas o compilaciones, por lo que también se le llama un ciclo multi-cascada."',
          opts:['Un modelo que solo se usa para software genérico, nunca para proyectos hechos a medida','El nombre de una actividad protectora descrita por Pressman, como la gestión de riesgos y el control de calidad','Un sinónimo de mantenimiento del software, referido a corregir errores tras la entrega','Modelo que divide los requerimientos en varias entregas, cada una con su propio mini-ciclo de desarrollo'], c:3,
          def:'Modelo que divide los requerimientos en varias entregas o módulos, cada uno atravesando las fases de requerimientos, diseño, implementación y pruebas.', syn:'ciclo multi-cascada', ant:'modelo cascada',
          ex:'Cada versión posterior del modelo incremental agrega funciones a la versión anterior.' },
        { word:'modelo espiral', ctx:'"El modelo espiral es similar al incremental, pero pone mayor énfasis en el análisis de riesgo."',
          opts:['Modelo similar al incremental pero con mayor énfasis en el análisis de riesgo, organizado en iteraciones','El nombre técnico del modelo cascada, cuyas fases no se superponen entre sí en ningún momento','Un atributo de buen software relacionado con la facilidad de uso y la documentación disponible para el usuario final','El proceso de validar los requerimientos iniciales recopilados directamente con el cliente'], c:0,
          def:'Modelo de ciclo de vida similar al incremental, con mayor énfasis en el análisis de riesgo, organizado en iteraciones llamadas "espirales".', syn:'modelo de análisis de riesgo iterativo', ant:'modelo cascada',
          ex:'En cada espiral se repiten las fases de planificación, análisis de riesgo, implementación y evaluación.' },
        { word:'modelo de proceso', ctx:'"un modelo de proceso de software es una representación simplificada de un proceso de software, representada desde una perspectiva específica"',
          opts:['El resultado final de un proyecto de software, ya finalizado, probado y entregado al cliente','Un sinónimo de software a medida, desarrollado exclusivamente para un cliente en particular','La etapa de pruebas del ciclo de vida, encargada de verificar el cumplimiento de la especificación técnica del sistema','Representación simplificada de un proceso de software, representada desde una perspectiva específica'], c:3,
          def:'Representación simplificada de un proceso de software, representada desde una perspectiva específica (definición de Sommerville); toda instancia real de desarrollo es una instancia de un modelo de proceso.', syn:'paradigma de Ingeniería de Software', ant:'proceso real completo',
          ex:'Cascada, Incremental y Espiral son los modelos de proceso más comunes en Ingeniería de Software.' }
      ]
    },
    {
      type:'guided-practice',
      minutes:12,
      skillTag:'literal',
      title:'Responde según el contenido (con pistas disponibles)',
      questions:[
        { q:'¿Qué tipo de software se desarrolla para un cliente particular, según sus requerimientos propios?',
          opts:['Software genérico','Software de mantenimiento','Software espiral','Software a medida'], c:3,
          hint:'Aparece en el primer bloque, en contraste con el software genérico.',
          fb_ok:'✅ Correcto. El software a medida se desarrolla para un cliente particular, acorde a sus requerimientos.',
          fb_no:'❌ El software a medida se desarrolla para un cliente particular, acorde a sus requerimientos. La respuesta correcta era la opción D.' },
        { q:'¿De qué elementos está formada la Ingeniería de Software, según el contenido?',
          opts:['Solo de herramientas de programación utilizadas exclusivamente durante la etapa de construcción','Un proceso, un conjunto de métodos y un conjunto de herramientas','Únicamente de un conjunto de metodologías ágiles aplicadas a proyectos pequeños y flexibles','Solo de un proceso de pruebas aplicado después de finalizar todo el desarrollo del sistema'], c:1,
          hint:'Aparece en la definición de Ingeniería de Software, en el primer bloque.',
          fb_ok:'✅ Correcto. Está formada por un proceso, un conjunto de métodos y un conjunto de herramientas.',
          fb_no:'❌ Está formada por un proceso, un conjunto de métodos y un conjunto de herramientas. La respuesta correcta era la opción B.' },
        { q:'¿Cuál es la primera etapa del ciclo de vida del software?',
          opts:['Mantenimiento','Prueba','Requerimiento','Implementación'], c:2,
          hint:'Es la etapa donde se definen las necesidades de información del usuario.',
          fb_ok:'✅ Correcto. La primera etapa es el requerimiento.',
          fb_no:'❌ La primera etapa es el requerimiento, donde se definen las necesidades del usuario. La respuesta correcta era la opción C.' },
        { q:'¿Qué ocurre en la etapa de mantenimiento del software?',
          opts:['Se definen los requerimientos del cliente antes de comenzar cualquier etapa del desarrollo','Se corrigen problemas y se libera una nueva versión o revisión','Se diseña la arquitectura del sistema por primera vez, antes de iniciar la construcción','Se prueban los componentes por primera vez, antes de integrarlos al sistema completo'], c:1,
          hint:'Es la sexta y última etapa del ciclo de vida.',
          fb_ok:'✅ Correcto. En el mantenimiento se corrigen problemas y se libera una nueva versión.',
          fb_no:'❌ En el mantenimiento se corrigen problemas y se libera una nueva versión o revisión. La respuesta correcta era la opción B.' },
        { q:'¿Qué atributo de buen software se relaciona con que el software no cause daños físicos o económicos ante una falla?',
          opts:['Usabilidad','Eficiencia','Mantenibilidad','Confiabilidad'], c:3,
          hint:'Aparece junto a las palabras "fiabilidad, protección y seguridad".',
          fb_ok:'✅ Correcto. Es la confiabilidad.',
          fb_no:'❌ Es la confiabilidad: no debe causar daños físicos ni económicos ante una falla. La respuesta correcta era la opción D.' },
        { q:'¿Cuál de las actividades fundamentales del proceso asegura que el software cumpla con lo que quiere el cliente?',
          opts:['Especificación','Validación','Evolución','Diseño e implementación'], c:1,
          hint:'Su nombre está relacionado con "verificar" o "confirmar" algo.',
          fb_ok:'✅ Correcto. Es la validación.',
          fb_no:'❌ Es la validación: asegura que el software cumpla con lo que quiere el cliente. La respuesta correcta era la opción B.' },
        { q:'¿Qué modelo de ciclo de vida pone mayor énfasis en el análisis de riesgo?',
          opts:['Modelo cascada','Modelo incremental','Modelo espiral','Modelo V'], c:2,
          hint:'Es el modelo cuyas fases se repiten en iteraciones llamadas "espirales".',
          fb_ok:'✅ Correcto. Es el modelo espiral.',
          fb_no:'❌ El modelo espiral pone mayor énfasis en el análisis de riesgo. La respuesta correcta era la opción C.' },
        { q:'En el modelo cascada, ¿qué característica tienen las fases entre sí?',
          opts:['Se repiten en iteraciones llamadas espirales, con énfasis en el análisis de riesgo','Se dividen en módulos que se entregan por separado, cada uno con su propio mini-ciclo','No se superponen: cada una debe terminar antes de que comience la siguiente','Se ejecutan todas al mismo tiempo, sin ningún orden secuencial definido entre ellas'], c:2,
          hint:'Es un modelo lineal-secuencial.',
          fb_ok:'✅ Correcto. En el modelo cascada las fases no se superponen.',
          fb_no:'❌ En el modelo cascada, las fases no se superponen: cada una debe terminar antes de la siguiente. La respuesta correcta era la opción C.' }
      ]
    },
    {
      type:'quiz',
      minutes:12,
      skillTag:'inferencial',
      title:'Ahora sin ayuda: piensa más allá del contenido',
      questions:[
        { q:'Si un cliente pide un software con requisitos muy inciertos, que probablemente cambiarán bastante durante el desarrollo, ¿qué modelo sería menos adecuado usar?',
          opts:['Modelo espiral','Modelo incremental','Modelo cascada','Cualquiera de los tres funcionaría igual de bien'], c:2,
          fb_ok:'✅ Excelente razonamiento. El modelo cascada se usa mejor con requisitos predefinidos y poco inciertos, ya que sus fases no se superponen y no permite incorporar cambios fácilmente una vez avanzado el proceso.',
          fb_no:'❌ El modelo cascada es menos adecuado para requisitos inciertos, porque sus fases no se superponen y no permite cambios fáciles una vez avanzado el proceso. La respuesta correcta era la C.' },
        { q:'¿Por qué se dice que el modelo incremental es un ciclo "multi-cascada"?',
          opts:['Porque usa el análisis de riesgo en cada módulo, igual que ocurre en el modelo espiral de desarrollo del sistema','Porque repite la misma fase varias veces sin avanzar nunca hacia las siguientes etapas','Porque cada módulo atraviesa su propio mini-ciclo de requerimientos, diseño, implementación y pruebas','Porque no tiene ninguna relación con el modelo cascada ni con ninguna de sus fases'], c:2,
          fb_ok:'✅ Correcto. Cada módulo del modelo incremental atraviesa su propio mini-ciclo de fases, como si fuera una pequeña cascada repetida varias veces.',
          fb_no:'❌ Cada módulo atraviesa su propio mini-ciclo de requerimientos, diseño, implementación y pruebas. La respuesta correcta era la C.' },
        { q:'¿Por qué la mantenibilidad es un atributo crítico del software?',
          opts:['Porque el software nunca debería cambiar una vez entregado, sin importar el contexto del negocio ni las necesidades futuras del cliente','Porque el cambio en el software es una consecuencia inevitable de los cambios en el entorno de negocios','Porque solo afecta al software genérico, y nunca a los sistemas desarrollados a medida','Porque se relaciona únicamente con el tiempo de respuesta del sistema y el uso de memoria'], c:1,
          fb_ok:'✅ Excelente. El entorno de negocios cambia constantemente, y el software debe poder evolucionar para adaptarse a esos cambios.',
          fb_no:'❌ El cambio en el software es una consecuencia inevitable de los cambios en el entorno de negocios. La respuesta correcta era la B.' },
        { q:'¿Cuál es la diferencia principal entre las actividades fundamentales y las actividades protectoras del proceso de desarrollo?',
          opts:['No hay ninguna diferencia real entre ambas: ambos términos se refieren exactamente al mismo conjunto de actividades del proceso de desarrollo de software, sin ninguna distinción práctica','Las fundamentales son etapas propias del desarrollo (especificación, diseño, validación, evolución); las protectoras (Pressman) acompañan todo el proceso de forma transversal','Las actividades protectoras solo se usan en el modelo cascada, y no tienen ninguna aplicación posible dentro de los modelos incremental o espiral de desarrollo de software modernos','Las actividades fundamentales solo aplican durante la etapa de mantenimiento del software, una vez que el sistema ya fue entregado y validado por completo con el cliente final'], c:1,
          fb_ok:'✅ Muy bien. Las actividades fundamentales son las etapas centrales del desarrollo, mientras que las protectoras (control, calidad, riesgos, etc.) acompañan todo el proceso sin pertenecer a una sola etapa.',
          fb_no:'❌ Las fundamentales son etapas del desarrollo en sí; las protectoras acompañan todo el proceso de forma transversal. La respuesta correcta era la B.' },
        { q:'¿Por qué Excel o Word se consideran software genérico y no software a medida?',
          opts:['Porque fueron los primeros programas creados en la historia de la computación personal y del desarrollo temprano de software','Porque se desarrollan para venderse a una gama diversa de clientes, no para las necesidades específicas de uno solo','Porque no requieren mantenimiento nunca, ni siquiera para corregir errores detectados','Porque no cumplen con ningún atributo de buen software, ni siquiera la usabilidad básica'], c:1,
          fb_ok:'✅ Correcto. Se desarrollan para venderse a una gama diversa de clientes, no para las necesidades específicas de un único cliente.',
          fb_no:'❌ Se desarrollan para venderse a una gama diversa de clientes, no para un cliente específico. La respuesta correcta era la B.' },
        { q:'Según el contenido, ¿por qué es prácticamente inviable lograr un 100% de confiabilidad en un programa?',
          opts:['Porque los programadores no se esfuerzan lo suficiente por revisar cada línea de código antes de la entrega final del sistema al cliente, sin someterlo a ningún tipo de prueba adicional antes de su lanzamiento','Porque existe una inmensa combinación de factores (entradas, variables, hardware, otras aplicaciones) que impide una verificación exhaustiva de todas las situaciones posibles','Porque la confiabilidad no es realmente un atributo importante dentro de los procesos modernos de desarrollo de software','Porque solo el software a medida puede ser confiable, mientras que el software genérico nunca cumple ese atributo'], c:1,
          fb_ok:'✅ Excelente. La combinación de factores posibles en la ejecución de un programa es tan grande que resulta prácticamente inviable verificarlos todos exhaustivamente.',
          fb_no:'❌ Existe una inmensa combinación de factores que impide una verificación exhaustiva de todas las situaciones posibles. La respuesta correcta era la B.' },
        { q:'¿Qué fase del modelo espiral permite al cliente evaluar el proyecto antes de continuar a la siguiente iteración?',
          opts:['Planificación','Análisis de riesgo','Implementación','Evaluación'], c:3,
          fb_ok:'✅ Correcto. La fase de evaluación permite al cliente revisar el proyecto antes de pasar a la siguiente espiral.',
          fb_no:'❌ La fase de evaluación es la que permite al cliente revisar el proyecto antes de continuar. La respuesta correcta era la D.' },
        { q:'¿Por qué se dice que un modelo de proceso es "una abstracción de un proceso real" (definición de Sommerville)?',
          opts:['Porque los modelos de proceso nunca se usan en proyectos reales de desarrollo de software modernos, sin importar su tamaño','Porque es una representación simplificada que no puede capturar todos los detalles de un proceso de desarrollo específico','Porque solo los modelos ágiles son abstracciones, a diferencia de la cascada y el espiral','Porque un modelo de proceso siempre falla al aplicarse a un proyecto de software real'], c:1,
          fb_ok:'✅ Correcto. Por su naturaleza, todo modelo de proceso es una representación simplificada, no una copia exacta de cada detalle de un proceso real.',
          fb_no:'❌ Un modelo de proceso es una representación simplificada, no captura todos los detalles de un proceso real específico. La respuesta correcta era la B.' }
      ]
    },
    {
      type:'match-pairs',
      minutes:8,
      skillTag:'organizacion',
      label:'Conceptos clave',
      title:'Relaciona cada concepto con su definición correcta',
      instructions:'Haz clic en un concepto (izquierda) y luego en su definición (derecha). Si te equivocas, la tarjeta destella en rojo y puedes intentar de nuevo.',
      left:[
        'Software genérico',
        'Software a medida',
        'Mantenibilidad',
        'Validación'
      ],
      right:[
        'Asegura que el software cumpla con lo que quiere el cliente',
        'Desarrollado para un cliente particular, según sus requerimientos',
        'Capacidad del software de evolucionar ante necesidades de cambio',
        'Desarrollado para venderse a una gama diversa de clientes'
      ],
      pairs:[[0,3],[1,1],[2,2],[3,0]]
    },
    {
      type:'dnd-sequence',
      minutes:8,
      skillTag:'organizacion',
      label:'Organización de la información',
      title:'Ordena las 6 etapas del ciclo de vida del software',
      instructions:'Ordena estas etapas según el orden en que ocurren en el ciclo de vida del software. Arrastra cada tarjeta o haz clic para seleccionarla y luego clic en el espacio.',
      items:[
        'Requerimiento',
        'Análisis y diseño',
        'Construcción',
        'Prueba',
        'Implementación (despliegue)',
        'Mantenimiento'
      ],
      order:[3,0,5,1,4,2]
    },
    {
      type:'open',
      minutes:5,
      skillTag:'argumentacion',
      label:'Pensamiento crítico',
      title:'¿Qué opinas tú?',
      question:'Imagina que te piden desarrollar un sistema con requisitos muy inciertos, que probablemente cambiarán bastante durante el proyecto. ¿Qué modelo de ciclo de vida (Cascada, Incremental o Espiral) recomendarías, y por qué?',
      placeholder:"Escribe tu respuesta aquí. Intenta usar frases como: 'Recomendaría el modelo...' o 'Lo descartaría porque...'",
      modelAnswer:`No hay una única respuesta correcta, pero una buena respuesta debe justificar la elección según la incertidumbre de los requisitos.<br><br>
        <em>"Recomendaría el modelo espiral, porque pone énfasis en el análisis de riesgo y permite ir ajustando el proyecto en cada iteración, evaluando con el cliente antes de continuar. También podría funcionar el modelo incremental, ya que divide el trabajo en módulos que se pueden ajustar entre entrega y entrega. Descartaría el modelo cascada, porque sus fases no se superponen y no está pensado para incorporar cambios frecuentes en los requisitos."</em><br><br>
        Una buena respuesta debe mencionar por qué el modelo cascada es menos adecuado para requisitos inciertos, y justificar la alternativa elegida.`
    },
    {
      type:'challenge',
      minutes:5,
      title:'¡Ahora tú aplicas los conceptos a un software real!',
      intro:'Este ejercicio te pide aplicar lo aprendido a un software que uses en tu vida diaria, tal como lo haría un ingeniero de software evaluando un producto.',
      prompt:'📱 Elige un software que uses a diario (una app, un juego, un programa). Clasifícalo como software genérico o a medida, y explica si cumple bien con al menos uno de los 4 atributos de buen software (mantenibilidad, confiabilidad, eficiencia o usabilidad), justificando tu respuesta.',
      hint:'Recuerda: software genérico se vende a muchos clientes distintos; software a medida se hace para un cliente específico.',
      placeholder:'Elegí: ... Es software genérico/a medida porque... Cumple bien con el atributo de... porque...',
      example:`<em>"Elegí una app de notas que uso a diario. Es software genérico, porque se vende a cualquier persona que quiera tomar notas, no fue hecha solo para mí. Cumple bien con la usabilidad, porque su interfaz es simple y no necesité leer ningún manual para usarla desde el primer día."</em><br><br>
        ¿Notaste que la justificación conecta directamente la definición del atributo con una observación concreta del software elegido?`
    },
    {
      type:'reflect',
      minutes:2,
      questions:[
        '¿Qué modelo de ciclo de vida (Cascada, Incremental o Espiral) sientes que todavía necesitas repasar más?',
        '¿Qué estrategia usarás para recordar las 6 etapas del ciclo de vida en orden?'
      ]
    },
    { type:'report' }
  ]
};
