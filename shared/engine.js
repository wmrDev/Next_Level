/* ══════════════════════════════════════════════════════════
   ENGINE.JS — Motor común de guías interactivas
   Ver PROPUESTA_REDISENO.md (Parte 4, 6 y 7).

   Uso desde una guía:
     <script src="../../shared/engine.js"></script>
     <script src="./data.js"></script>
     <script>Engine.init(GUIDE_DATA)</script>

   GUIDE_DATA = {
     id, subject, subjectLabel, subjectIcon, title, examRef,
     blocks: [ {type:'hook'|'goal'|'teach'|'guided-practice'|'quiz'|
                     'open'|'dnd-sequence'|'dnd-classify'|'match-pairs'|
                     'error-spot'|'flip-cards'|'source-analysis'|
                     'source-compare'|'challenge'|
                     'reflect'|'report', ...} ],
     reference: { title, html }   // opcional — ver §3.7 en DOCUMENTACION_PROYECTO.md
   }
   ══════════════════════════════════════════════════════════ */

const Engine = (function(){

  let DATA = null;
  let blockIndex = 0;
  let blockState = []; // estado mutable por bloque (respuestas, etc.)
  let hostEl = null;

  // ── Cronómetro por sección (informativo para padres) ────────
  // Mide cuánto tiempo real pasa el estudiante en cada bloque,
  // pausando el conteo si la pestaña pierde el foco, para que el
  // dato refleje dedicación real y no tiempo con la pestaña abierta
  // de fondo. Ver PROPUESTA_REDISENO.md / DOCUMENTACION_PROYECTO.md.
  let blockElapsed = [];      // ms acumulados por índice de bloque
  let timeTrackIndex = -1;    // bloque actualmente cronometrado
  let timeTrackStart = null;  // timestamp de inicio del tramo activo
  let visibilityBound = false;

  function trackEnter(i){
    const now = Date.now();
    if(timeTrackIndex !== i){
      if(timeTrackIndex !== -1 && timeTrackStart !== null){
        blockElapsed[timeTrackIndex] += (now - timeTrackStart);
      }
      timeTrackIndex = i;
      timeTrackStart = (typeof document!=='undefined' && document.hidden) ? null : now;
    }
  }
  function onVisibilityChange(){
    const now = Date.now();
    if(document.hidden){
      if(timeTrackStart !== null && timeTrackIndex !== -1){
        blockElapsed[timeTrackIndex] += (now - timeTrackStart);
        timeTrackStart = null;
      }
    } else if(timeTrackIndex !== -1){
      timeTrackStart = now;
    }
  }
  function resetTimeTracking(){
    blockElapsed = DATA.blocks.map(()=>0);
    timeTrackIndex = -1;
    timeTrackStart = null;
  }
  function fmtTime(sec){
    sec = Math.max(0, Math.round(sec));
    const m = Math.floor(sec/60), s = sec%60;
    return `${m}:${String(s).padStart(2,'0')}`;
  }
  function getTimeSummary(){
    const rows = DATA.blocks.map((b,i)=>({
      label: b.title || phaseLabel(b.type),
      expectedSec: (b.minutes||0)*60,
      realSec: Math.round((blockElapsed[i]||0)/1000)
    })).filter((r,i)=>DATA.blocks[i].type!=='report');
    const totalReal = rows.reduce((s,r)=>s+r.realSec,0);
    const totalExpected = rows.reduce((s,r)=>s+r.expectedSec,0);
    return {rows, totalReal, totalExpected};
  }

  // ── Persistencia ──────────────────────────────────────────
  function storageKey(id){ return `progreso_${id}`; }

  function saveProgress(report){
    try{
      const time = getTimeSummary();
      localStorage.setItem(storageKey(DATA.id), JSON.stringify({
        completado:true,
        total:report.total, max:report.max, pct:report.pct,
        skills:report.skills,
        time:{totalReal:time.totalReal, totalExpected:time.totalExpected},
        fecha:new Date().toISOString()
      }));
    }catch(e){ /* localStorage no disponible: se ignora silenciosamente */ }
  }

  function getProgress(id){
    try{
      const raw = localStorage.getItem(storageKey(id));
      return raw ? JSON.parse(raw) : null;
    }catch(e){ return null; }
  }

  // ── Gamificación ligera (Parte 11) ──────────────────────────
  // Recorre todo lo guardado en este navegador (todas las guías,
  // no solo la actual) para armar una racha y medallas de dominio.
  function globalStats(){
    let totalCompleted = 0, bestPct = 0;
    try{
      for(let i=0;i<localStorage.length;i++){
        const key = localStorage.key(i);
        if(!key || !key.startsWith('progreso_')) continue;
        const raw = JSON.parse(localStorage.getItem(key));
        if(raw && raw.completado){
          totalCompleted++;
          if(raw.pct>bestPct) bestPct = raw.pct;
        }
      }
    }catch(e){ /* localStorage no disponible */ }
    return { totalCompleted, bestPct };
  }

  // ── Inicialización ────────────────────────────────────────
  function init(data){
    DATA = data;
    blockIndex = 0;
    blockState = data.blocks.map(()=>({}));
    hostEl = document.getElementById('app');
    document.documentElement.setAttribute('data-subject', data.subject);
    resetTimeTracking();
    if(!visibilityBound){
      document.addEventListener('visibilitychange', onVisibilityChange);
      visibilityBound = true;
    }
    if(data.reference) buildReferenceOverlay();
    render();
  }

  function go(i){ blockIndex=i; render(); }
  function next(){ blockIndex++; render(); }

  // ── Panel de referencia (fórmulas), accesible en cualquier momento ──
  // Vive fuera de #app y no toca blockIndex/blockState: al cerrarlo, el
  // alumno vuelve exactamente al ejercicio donde estaba, con su respuesta
  // intacta. Pensado para guías de repaso con ejercicios extensos donde
  // conviene poder revisar una fórmula sin perder el progreso.
  function buildReferenceOverlay(){
    if(document.getElementById('ref-overlay')) return;
    const el = document.createElement('div');
    el.id = 'ref-overlay';
    el.className = 'ref-overlay';
    el.innerHTML = `
      <div class="ref-overlay-header">
        <div class="ref-overlay-title">📖 ${DATA.reference.title}</div>
        <button class="btn btn-p" onclick="Engine._toggleReference()">← Volver a los ejercicios</button>
      </div>
      <div class="ref-overlay-body">${DATA.reference.html}</div>
    `;
    document.body.appendChild(el);
  }
  function _toggleReference(){
    const el = document.getElementById('ref-overlay');
    if(!el) return;
    el.classList.toggle('open');
  }

  function totalMinutes(){
    return DATA.blocks.reduce((s,b)=>s+(b.minutes||0),0);
  }

  // ── Header ────────────────────────────────────────────────
  // Ruta relativa al landing desde una guía. Asume la convención de carpetas
  // <materia>/<guia>/index.html (2 niveles de profundidad) — ver DOCUMENTACION_PROYECTO.md §1.
  const MENU_URL = '../../index.html';

  function renderHeader(){
    const b = DATA.blocks[blockIndex];
    const dots = DATA.blocks.map((_,i)=>
      `<div class="g-dot ${i<blockIndex?'done':i===blockIndex?'active':''}"></div>`
    ).join('');
    return `
    <div class="g-header">
      <div class="g-badge">${DATA.subjectIcon||'📘'} ${(DATA.subjectLabel||DATA.subject).toUpperCase()}</div>
      <div class="g-dots">${dots}</div>
      ${DATA.catalogMenu ? `
      <button class="g-ref-btn" onclick="Engine.go(${DATA.catalogMenu.blockIndex})" title="${DATA.catalogMenu.label}">
        <span class="g-ref-full">📑 ${DATA.catalogMenu.label}</span><span class="g-ref-short">📑</span>
      </button>` : `
      <div class="g-pname">${phaseLabel(b.type)}</div>
      <div class="g-time">~${totalMinutes()} min</div>`}
      ${DATA.reference?`<button class="g-ref-btn" onclick="Engine._toggleReference()" title="Ver fórmulas de referencia">
        <span class="g-ref-full">📖 Fórmulas</span><span class="g-ref-short">📖</span>
      </button>`:''}
      <a class="g-menu" href="${MENU_URL}" title="Volver al menú principal">
        <span class="g-menu-full">🏠 NextLevel · Volver al Menú</span>
        <span class="g-menu-short">🏠 Menú</span>
      </a>
    </div>`;
  }

  function phaseLabel(type){
    return ({
      hook:'🔥 Enganche', goal:'🎯 Objetivo', teach:'📖 Aprender',
      'guided-practice':'🧭 Práctica guiada', quiz:'🔍 Práctica independiente',
      open:'💬 Pensamiento crítico', 'dnd-sequence':'🗂️ Organización',
      'dnd-classify':'🗂️ Organización', 'match-pairs':'🔗 Emparejar',
      'error-spot':'🔎 Detectar error', 'flip-cards':'🔁 Repaso',
      'source-analysis':'📜 Fuentes', 'source-compare':'📜 Comparar fuentes',
      challenge:'✨ Desafío', reflect:'🪞 Reflexión', report:'📊 Informe'
    })[type] || type;
  }

  // ── Render principal ──────────────────────────────────────
  function render(){
    trackEnter(blockIndex);
    const b = DATA.blocks[blockIndex];
    const fn = RENDERERS[b.type];
    const body = fn ? fn(b, blockIndex) : `<div class="card">Bloque desconocido: ${b.type}</div>`;
    hostEl.innerHTML = renderHeader() + `<div class="wrap">${body}</div>`;
    window.scrollTo({top:0, behavior:'smooth'});
    if(b.type==='report') animateReport();
  }

  function nextBtn(label){
    return `<div class="btn-row"><button class="btn btn-p" onclick="Engine.next()">${label||'Continuar →'}</button></div>`;
  }

  // ══════════════════════════════════════════════════════════
  // RENDERERS POR TIPO DE BLOQUE
  // ══════════════════════════════════════════════════════════

  function rHook(b){
    const st = blockState[blockIndex];
    return `
    <div class="card">
      <div class="s-label">🔥 Enganche · ${b.minutes||3} min</div>
      <div class="s-title">${b.title||'Antes de empezar'}</div>
      <div class="s-body">
        <p style="font-size:17px;font-weight:700;color:var(--ink);line-height:1.55;background:var(--accent-light);border-radius:10px;padding:16px 18px;">
          ${b.prompt}
          ${b.subPrompt?`<br><span style="font-size:14px;font-weight:400;color:var(--ink-muted);">${b.subPrompt}</span>`:''}
        </p>
        ${b.reflection?`
        <div class="btn-row">
          <button class="btn btn-s" onclick="this.parentElement.nextElementSibling.classList.add('on')">💡 Ver reflexión</button>
        </div>
        <div class="reveal">${b.reflection}</div>`:''}
      </div>
      ${nextBtn('Ir al objetivo de la sesión →')}
    </div>`;
  }

  function rGoal(b){
    return `
    <div class="card">
      <div class="s-label">🎯 Objetivo de la sesión · ${b.minutes||1} min</div>
      <div class="goal-banner">
        <div class="goal-icon">🎯</div>
        <div class="goal-text">${b.text}</div>
      </div>
      ${b.examRef?`<p class="s-hint" style="margin-top:10px;">📌 Referencia: ${b.examRef}</p>`:''}
      ${nextBtn('Comenzar →')}
    </div>`;
  }

  function rTeach(b){
    const st = blockState[blockIndex];
    if(!st.stage) st.stage='reading';

    if(st.stage==='reading'){
      return `
      <div class="card">
        <div class="s-label">📖 Aprender · ${b.minutes||9} min</div>
        <div class="s-title">${b.title}</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
          ${b.genre?`<span style="font-size:12.5px;color:var(--ink-muted);">Género: <strong style="color:var(--ink);">${b.genre}</strong></span>`:''}
          ${b.wordCount?`<span style="font-size:12.5px;color:var(--ink-muted);">${b.wordCount}</span>`:''}
        </div>
        ${b.vocab && b.vocab.length ? `
        <div style="background:var(--amber-light);border:1px solid var(--amber);border-radius:9px;padding:9px 13px;font-size:13px;color:var(--ink-mid);margin-bottom:14px;">
          📌 Las palabras <strong style="color:var(--accent);border-bottom:2px dotted var(--accent);">subrayadas</strong> se refuerzan justo después de leer.
        </div>`:''}
        <div class="rtext">
          ${b.html}
        </div>
        <div class="btn-row">
          ${b.vocab && b.vocab.length
            ? `<button class="btn btn-p" onclick="Engine._teachStage('vocab')">Reforzar vocabulario →</button>`
            : `<button class="btn btn-p" onclick="Engine.next()">Continuar →</button>`}
        </div>
      </div>`;
    }

    // stage === 'vocab' (solo se llega aquí si b.vocab tiene contenido)
    const vi = st.vocI||0;
    const vocab = b.vocab||[];
    if(vocab.length===0){ Engine.next(); return ''; }
    const v = vocab[vi];
    const vocA = st.vocA||(st.vocA=[]);
    const done = vocA[vi]!==undefined;
    const isOk = done && vocA[vi]===v.c;
    return `
    <div class="card">
      <div class="s-label">📚 Vocabulario en contexto</div>
      <div class="s-title">Antes de seguir, asegurémonos del significado</div>
      <div class="vdots">
        ${vocab.map((_,i)=>{
          let cls='';
          if(i<vi && vocA[i]!==undefined) cls = vocA[i]===vocab[i].c?'ok':'no';
          else if(i===vi) cls='cur';
          return `<div class="vdot ${cls}"></div>`;
        }).join('')}
      </div>
      <div class="qz-head">
        <span class="qz-ctr">Palabra ${vi+1} de ${vocab.length}</span>
        <div class="qz-bar-wrap"><div class="qz-bar" style="width:${Math.round(vi/vocab.length*100)}%"></div></div>
      </div>
      <div class="vcard">
        <div class="vcard-top"><span class="vword">${v.word}</span><span class="vctx">${v.ctx}</span></div>
        <div class="vbody">
          <p style="font-size:13.5px;color:var(--ink-muted);margin-bottom:9px;">¿Cuál crees que es el significado de <strong>"${v.word}"</strong>?</p>
          <div class="vopts">
            ${v.opts.map((o,i)=>{
              let cls='';
              if(done){ if(i===v.c) cls='ok'; else if(i===vocA[vi]) cls='no'; }
              return `<button class="vopt ${cls}" ${done?'disabled':''} onclick="Engine._vocAnswer(${i})">${o}</button>`;
            }).join('')}
          </div>
          <div class="vreveal ${done?'on':''}">
            <div class="qz-fb on ${isOk?'ok-fb':'no-fb'}" style="margin-top:10px;">
              ${isOk?'✅ ¡Correcto! Buen uso del contexto para deducir el significado.':'❌ No era esa. Aquí está la definición completa:'}
            </div>
            <div class="vgrid">
              <div class="vtag"><div class="vt-l">Significado</div><div class="vt-v">${v.def}</div></div>
              <div class="vtag"><div class="vt-l">Sinónimo</div><div class="vt-v">${v.syn}</div></div>
              <div class="vtag"><div class="vt-l">Antónimo</div><div class="vt-v">${v.ant}</div></div>
            </div>
            <div class="vex">${v.ex}</div>
          </div>
        </div>
      </div>
      <div class="btn-row">
        ${done?(vi<vocab.length-1
          ? `<button class="btn btn-p" onclick="Engine._vocNext()">Siguiente palabra →</button>`
          : `<button class="btn btn-p" onclick="Engine.next()">Continuar a la práctica →</button>`):''}
      </div>
    </div>`;
  }
  function _teachStage(stage){ blockState[blockIndex].stage=stage; render(); }
  function _vocAnswer(i){
    const st=blockState[blockIndex];
    st.vocA[st.vocI||0]=i;
    render();
  }
  function _vocNext(){
    const st=blockState[blockIndex];
    st.vocI=(st.vocI||0)+1;
    render();
  }

  function rQuizLike(b, isGuided){
    const st = blockState[blockIndex];
    const qi = st.qi||0;
    const ans = st.ans||(st.ans=[]);
    const q = b.questions[qi];
    const done = ans[qi]!==undefined;
    const isOk = done && ans[qi]===q.c;
    const hintShown = st.hintShown||(st.hintShown={});
    return `
    <div class="card">
      <div class="s-label">${isGuided?'🧭 Práctica guiada':'🔍 Práctica independiente'} · ${b.minutes||8} min</div>
      <div class="s-title">${b.title||(isGuided?'Practiquemos juntos, con apoyo disponible':'Ahora sin ayuda: demuestra lo aprendido')}</div>
      <div class="qz-head">
        <span class="qz-ctr">Pregunta ${qi+1} de ${b.questions.length}</span>
        <div class="qz-bar-wrap"><div class="qz-bar" style="width:${Math.round(qi/b.questions.length*100)}%"></div></div>
      </div>
      <p class="qz-q">${q.q}</p>
      <div class="qz-opts">
        ${q.opts.map((o,i)=>{
          let cls='';
          if(done){ if(i===q.c) cls='ok'; else if(i===ans[qi]) cls='no'; }
          return `<button class="qz-opt ${cls}" ${done?'disabled':''} onclick="Engine._quizAnswer(${i})">${o}</button>`;
        }).join('')}
      </div>
      ${isGuided && q.hint ? `
      <div class="hint-row">
        <button class="hint-btn ${hintShown[qi]?'used':''}" onclick="Engine._toggleHint(${qi})" ${done?'disabled':''}>💡 ${hintShown[qi]?'Pista mostrada':'Pedir una pista'}</button>
      </div>
      <div class="hint-box ${hintShown[qi]?'on':''}">${q.hint}</div>`:''}
      <div class="qz-fb ${done?'on':''} ${isOk?'ok-fb':'no-fb'}">${done?(isOk?q.fb_ok:q.fb_no):''}</div>
      <div class="btn-row">
        ${done?(qi<b.questions.length-1
          ? `<button class="btn btn-p" onclick="Engine._quizNext()">Siguiente pregunta →</button>`
          : `<button class="btn btn-p" onclick="Engine.next()">Continuar →</button>`):''}
      </div>
    </div>`;
  }
  function _quizAnswer(i){ const st=blockState[blockIndex]; st.ans[st.qi||0]=i; render(); }
  function _quizNext(){ const st=blockState[blockIndex]; st.qi=(st.qi||0)+1; render(); }
  function _toggleHint(qi){ const st=blockState[blockIndex]; st.hintShown[qi]=true; render(); }

  function rOpen(b){
    const st = blockState[blockIndex];
    return `
    <div class="card">
      <div class="s-label">💬 ${b.label||'Pensamiento crítico'} · ${b.minutes||6} min</div>
      <div class="s-title">${b.title||'¿Qué opinas tú?'}</div>
      <p style="font-size:13.5px;color:var(--ink-muted);margin-bottom:14px;">Esta sección no tiene una respuesta única correcta. Lo importante es que <strong style="color:var(--ink);">fundamentes tu opinión usando información de la guía</strong>.</p>
      <p class="oq">${b.question}</p>
      <textarea class="otxt" placeholder="${b.placeholder||'Escribe tu respuesta aquí...'}"></textarea>
      <div class="btn-row"><button class="btn btn-s" onclick="this.parentElement.nextElementSibling.classList.add('on')">👁️ Ver respuesta modelo</button></div>
      <div class="omodel">
        <div class="omodel-box"><strong>📝 RESPUESTA MODELO</strong>${b.modelAnswer}</div>
        ${b.calloutTitle?`<div class="irony-box"><strong>${b.calloutTitle}</strong> ${b.calloutText}</div>`:''}
        <div class="seval">
          <span class="seval-l">¿Qué tan completa fue tu respuesta?</span>
          <button class="sbtn yes ${st.self==='yes'?'sel':''}" onclick="Engine._setSelf('yes')">✅ Muy completa</button>
          <button class="sbtn part ${st.self==='part'?'sel':''}" onclick="Engine._setSelf('part')">⚡ Parcial</button>
          <button class="sbtn no2 ${st.self==='no'?'sel':''}" onclick="Engine._setSelf('no')">❌ Me faltó argumentar</button>
        </div>
      </div>
      <div class="btn-row" style="margin-top:18px;">
        <button class="btn btn-p" onclick="Engine.next()" ${st.self===undefined?'disabled':''}>Continuar →</button>
      </div>
    </div>`;
  }
  function _setSelf(v){ blockState[blockIndex].self=v; render(); }

  function rDndSequence(b){
    const st = blockState[blockIndex];
    const n = b.items.length;
    const slots = st.slots || (st.slots = new Array(n).fill(null));
    const order = st.order || (st.order = b.order.slice());
    const checked = !!st.checked;
    return `
    <div class="card">
      <div class="s-label">🗂️ ${b.label||'Organización de la información'} · ${b.minutes||6} min</div>
      <div class="s-title">${b.title}</div>
      <div class="dnd-tip">✋ <strong>Instrucciones:</strong> ${b.instructions||'Arrastra cada tarjeta al espacio correcto. También puedes hacer clic en una tarjeta y luego en un espacio para colocarla.'}</div>
      <p class="dbank-lbl" style="margin-bottom:9px;">Orden correcto →</p>
      <div class="dnd-slots">
        ${slots.map((val,i)=>{
          const filled = val!==null;
          let cls=''; if(checked&&filled) cls = val===i?'ok':'no';
          return `
          <div class="dslot ${cls}" id="sl-${i}"
            ondragover="Engine._dOver(event,${i})" ondragleave="Engine._dLeave(event,${i})" ondrop="Engine._dDrop(event,${i})"
            onclick="Engine._slotClick(${i})">
            <div class="snum">${i+1}</div>
            <div class="scont">${filled?`<span>${b.items[val]}</span>`:`<span class="sempty">Arrastra o haz clic aquí…</span>`}</div>
            ${checked&&filled?`<span class="sicon">${val===i?'✅':'❌'}</span>`:''}
            ${filled&&!checked?`<button class="remove-btn" onclick="Engine._rmSlot(event,${i})">✕</button>`:''}
          </div>`;
        }).join('')}
      </div>
      <p class="dbank-lbl">Banco de elementos →</p>
      <div class="dbank">
        ${order.map(idx=>{
          const placed = slots.includes(idx);
          const isSel = st.sel===idx;
          return `
          <div class="ditem ${placed?'placed':''} ${isSel?'sel-item':''}" id="di-${idx}" draggable="true"
            ondragstart="Engine._dStart(event,${idx})" ondragend="Engine._dEnd()"
            onclick="Engine._itemClick(${idx})">${b.items[idx]}</div>`;
        }).join('')}
      </div>
      ${checked?`
      <div class="qz-fb on ${slots.every((v,i)=>v===i)?'ok-fb':'no-fb'}" style="margin-top:16px;">
        ${slots.every((v,i)=>v===i)
          ? '✅ ¡Perfecto! Ordenaste todos los elementos correctamente.'
          : `⚡ Algunos elementos estaban en el orden incorrecto. El orden correcto era:<br>${b.items.map((t,i)=>`${i+1}→ ${t}`).join('<br>')}`}
      </div>`:''}
      <div class="btn-row" style="margin-top:18px;">
        ${!checked
          ? `<button class="btn btn-p" onclick="Engine._checkDnd()" ${slots.includes(null)?'disabled':''}>Verificar orden ✓</button>`
          : `<button class="btn btn-p" onclick="Engine.next()">Continuar →</button>`}
      </div>
    </div>`;
  }

  function rDndClassify(b){
    const st = blockState[blockIndex];
    const placement = st.placement || (st.placement={});
    const order = st.order || (st.order = b.order.slice());
    const checked = !!st.checked;
    const colA = b.colA||{label:'Categoría A', key:'a'};
    const colB = b.colB||{label:'Categoría B', key:'b'};

    function renderPlaced(i){
      const it=b.items[i];
      let cls=''; let icon='';
      if(checked){
        const ok = placement[i]===it.cat;
        cls = ok?'ok':'no';
        icon = `<span class="cicon">${ok?'✅':'❌'}</span>`;
      } else {
        icon = `<button class="remove-btn" onclick="Engine._rmItem(event,${i})">✕</button>`;
      }
      return `<div class="citem-slot ${cls}">${checked?icon:''}<span style="flex:1;">${it.t}</span>${!checked?icon:''}</div>`;
    }
    function col(key,meta,cls){
      const idxs = b.items.map((_,i)=>i).filter(i=>placement[i]===key);
      return `
      <div class="class-col ${cls}" id="col-${key}"
        ondragover="Engine._cOver(event,'${key}')" ondragleave="Engine._cLeave(event,'${key}')" ondrop="Engine._cDrop(event,'${key}')"
        onclick="Engine._colClick('${key}')">
        <div class="class-col-head"><div class="cdot"></div>${meta.label}</div>
        <div class="class-items">
          ${idxs.map(renderPlaced).join('')}
          ${idxs.length===0?'<div class="empty-slot">Arrastra aquí…</div>':''}
        </div>
      </div>`;
    }
    const totalPlaced = Object.keys(placement).length;
    const correctCount = b.items.filter((it,i)=>placement[i]===it.cat).length;

    return `
    <div class="card">
      <div class="s-label">🗂️ ${b.label||'Organización de la información'} · ${b.minutes||6} min</div>
      <div class="s-title">${b.title}</div>
      <div class="dnd-tip">✋ <strong>Instrucciones:</strong> ${b.instructions}</div>
      <div class="class-cols">
        ${col('a',colA,'col-a')}
        ${col('b',colB,'col-b')}
      </div>
      <p class="dbank-lbl">Banco de ideas →</p>
      <div class="dbank">
        ${order.map(i=>{
          const placed = placement[i]!==undefined;
          const isSel = st.sel===i;
          return `<div class="ditem ${placed?'placed':''} ${isSel?'sel-item':''}" id="di-${i}" draggable="true"
            ondragstart="Engine._dStart(event,${i})" ondragend="Engine._dEnd()"
            onclick="Engine._itemClick(${i})">${b.items[i].t}</div>`;
        }).join('')}
      </div>
      ${checked?`
      <div class="qz-fb on ${correctCount===b.items.length?'ok-fb':'no-fb'}" style="margin-top:16px;">
        ${correctCount===b.items.length
          ? '✅ ¡Perfecto! Clasificaste todas las ideas correctamente.'
          : `⚡ Clasificaste correctamente ${correctCount} de ${b.items.length}.`}
      </div>`:''}
      <div class="btn-row" style="margin-top:18px;">
        ${!checked
          ? `<button class="btn btn-p" onclick="Engine._checkClassify()" ${totalPlaced<b.items.length?'disabled':''}>Verificar clasificación ✓</button>`
          : `<button class="btn btn-p" onclick="Engine.next()">Continuar →</button>`}
      </div>
    </div>`;
  }

  // ── Drag & drop handlers compartidos (secuencia + clasificación) ──
  let dragIdx=null;
  function _dStart(e,idx){
    dragIdx=idx; blockState[blockIndex].sel=null;
    e.dataTransfer.effectAllowed='move';
    setTimeout(()=>{const el=document.getElementById('di-'+idx); if(el) el.classList.add('dragging');},0);
  }
  function _dEnd(){
    if(dragIdx!==null){ const el=document.getElementById('di-'+dragIdx); if(el) el.classList.remove('dragging'); }
    dragIdx=null;
    document.querySelectorAll('.dslot,.class-col').forEach(s=>s.classList.remove('over'));
  }
  function _dOver(e,i){ e.preventDefault(); document.getElementById('sl-'+i).classList.add('over'); }
  function _dLeave(e,i){ document.getElementById('sl-'+i).classList.remove('over'); }
  function _dDrop(e,i){
    e.preventDefault();
    document.getElementById('sl-'+i).classList.remove('over');
    if(dragIdx===null) return;
    const st=blockState[blockIndex];
    const existing = st.slots[i];
    const prevSlot = st.slots.indexOf(dragIdx);
    if(prevSlot!==-1) st.slots[prevSlot]=existing;
    st.slots[i]=dragIdx;
    dragIdx=null; render();
  }
  function _itemClick(idx){
    const st=blockState[blockIndex];
    if(st.checked) return;
    st.sel = st.sel===idx?null:idx;
    render();
  }
  function _slotClick(i){
    const st=blockState[blockIndex];
    if(st.checked || st.sel==null) return;
    const existing = st.slots[i];
    const prev = st.slots.indexOf(st.sel);
    if(prev!==-1) st.slots[prev]=existing;
    st.slots[i]=st.sel; st.sel=null; render();
  }
  function _rmSlot(e,i){ e.stopPropagation(); blockState[blockIndex].slots[i]=null; render(); }
  function _checkDnd(){ blockState[blockIndex].checked=true; render(); }

  function _cOver(e,key){ e.preventDefault(); document.getElementById('col-'+key).classList.add('over'); }
  function _cLeave(e,key){ document.getElementById('col-'+key).classList.remove('over'); }
  function _cDrop(e,key){
    e.preventDefault();
    document.getElementById('col-'+key).classList.remove('over');
    if(dragIdx===null) return;
    blockState[blockIndex].placement[dragIdx]=key;
    dragIdx=null; render();
  }
  function _colClick(key){
    const st=blockState[blockIndex];
    if(st.checked || st.sel==null) return;
    st.placement[st.sel]=key; st.sel=null; render();
  }
  function _rmItem(e,i){ e.stopPropagation(); delete blockState[blockIndex].placement[i]; render(); }
  function _checkClassify(){ blockState[blockIndex].checked=true; render(); }

  // ══════════════════════════════════════════════════════════
  // MATCH PAIRS — emparejar (causa-efecto, término-definición...)
  // Pensado para Historia/Ciencias, pero disponible para cualquier materia.
  // b.left / b.right: arrays de texto. b.pairs: [[leftIdx,rightIdx], ...]
  // ══════════════════════════════════════════════════════════

  function rMatchPairs(b){
    const st = blockState[blockIndex];
    const linked = st.linked || (st.linked = {}); // leftIdx -> rightIdx
    const mistakes = st.mistakes||0;
    const allLinked = Object.keys(linked).length === b.left.length;
    const rightLinkedVals = Object.values(linked);

    return `
    <div class="card">
      <div class="s-label">🔗 ${b.label||'Emparejar'} · ${b.minutes||6} min</div>
      <div class="s-title">${b.title}</div>
      <div class="dnd-tip">✋ <strong>Instrucciones:</strong> ${b.instructions||'Selecciona un elemento de la izquierda y luego su pareja correcta a la derecha.'}</div>
      <div class="match-grid">
        <div class="match-col">
          ${b.left.map((t,i)=>{
            const isLinked = linked[i]!==undefined;
            const isSel = st.selLeft===i;
            const flash = st.flash&&st.flash.left===i?'wrong-flash':'';
            return `<div class="match-item ${isLinked?'linked':''} ${isSel?'sel':''} ${flash}" onclick="Engine._matchLeft(${i})">${t}</div>`;
          }).join('')}
        </div>
        <div class="match-col">
          ${b.right.map((t,i)=>{
            const isLinked = rightLinkedVals.includes(i);
            const isSel = st.selRight===i;
            const flash = st.flash&&st.flash.right===i?'wrong-flash':'';
            return `<div class="match-item ${isLinked?'linked':''} ${isSel?'sel':''} ${flash}" onclick="Engine._matchRight(${i})">${t}</div>`;
          }).join('')}
        </div>
      </div>
      ${allLinked?`
      <div class="qz-fb on ${mistakes===0?'ok-fb':'no-fb'}" style="margin-top:16px;">
        ${mistakes===0
          ? '✅ ¡Perfecto! Emparejaste todo sin errores.'
          : `⚡ Completaste el ejercicio con ${mistakes} intento${mistakes===1?'':'s'} fallido${mistakes===1?'':'s'}. Revisa con calma las relaciones la próxima vez.`}
      </div>`:''}
      <div class="btn-row" style="margin-top:18px;">
        ${allLinked?`<button class="btn btn-p" onclick="Engine.next()">Continuar →</button>`:''}
      </div>
    </div>`;
  }
  function _matchLeft(i){
    const st=blockState[blockIndex];
    if(st.linked && st.linked[i]!==undefined) return;
    st.selLeft = st.selLeft===i?null:i;
    if(st.selLeft!==null && st.selRight!==null) _matchAttempt();
    else render();
  }
  function _matchRight(i){
    const st=blockState[blockIndex];
    if(Object.values(st.linked||{}).includes(i)) return;
    st.selRight = st.selRight===i?null:i;
    if(st.selLeft!==null && st.selRight!==null) _matchAttempt();
    else render();
  }
  function _matchAttempt(){
    const st = blockState[blockIndex];
    const b = DATA.blocks[blockIndex];
    const l=st.selLeft, r=st.selRight;
    const correct = b.pairs.some(p=>p[0]===l && p[1]===r);
    if(correct){
      st.linked[l]=r; st.selLeft=null; st.selRight=null; render();
    } else {
      st.mistakes=(st.mistakes||0)+1;
      st.flash={left:l,right:r};
      render();
      setTimeout(()=>{ st.flash=null; st.selLeft=null; st.selRight=null; render(); }, 550);
    }
  }

  // ══════════════════════════════════════════════════════════
  // ERROR SPOT — detectar el error en un ejemplo dado
  // ══════════════════════════════════════════════════════════

  function rErrorSpot(b){
    const st = blockState[blockIndex];
    const done = st.picked!==undefined;
    return `
    <div class="card">
      <div class="s-label">🔎 ${b.label||'Detecta el error'} · ${b.minutes||6} min</div>
      <div class="s-title">${b.title}</div>
      <p style="font-size:13.5px;color:var(--ink-muted);margin-bottom:14px;">${b.instructions||'Una de las siguientes líneas contiene un error. Haz clic en ella para marcarla.'}</p>
      <div class="errorspot-text">
        ${b.lines.map((line,i)=>{
          let cls='';
          if(done){
            if(i===st.picked) cls='marked';
            if(i===b.errorIndex) cls+=' correct-mark';
          }
          return `<div class="es-line ${cls}" onclick="Engine._errorPick(${i})">${line}</div>`;
        }).join('')}
      </div>
      <div class="qz-fb ${done?'on':''} ${done&&st.picked===b.errorIndex?'ok-fb':'no-fb'}">
        ${done?(st.picked===b.errorIndex
          ? `✅ ¡Correcto! ${b.explanation}`
          : `❌ Esa línea es correcta. El error real está marcado en verde. ${b.explanation}`):''}
      </div>
      <div class="btn-row" style="margin-top:18px;">
        ${done?`<button class="btn btn-p" onclick="Engine.next()">Continuar →</button>`:''}
      </div>
    </div>`;
  }
  function _errorPick(i){
    const st=blockState[blockIndex];
    if(st.picked!==undefined) return;
    st.picked=i; render();
  }

  // ══════════════════════════════════════════════════════════
  // ANÁLISIS DE FUENTES — source-analysis (1 fuente) y
  // source-compare (2 fuentes). Comparten el mismo flujo interno:
  // stage 'source' → 'mc' (preguntas de opción múltiple, sin pistas)
  // → 'open' (pregunta abierta + respuesta modelo + autoevaluación).
  // ══════════════════════════════════════════════════════════

  function sourceCardHTML(s){
    return `
    <div class="source-card">
      <div class="source-meta">
        <span class="source-type">${s.type||'Fuente histórica'}</span>
        <span class="source-attr">${[s.author,s.year].filter(Boolean).join(' · ')}</span>
      </div>
      ${s.label?`<div class="source-label">${s.label}</div>`:''}
      <div class="source-quote">${s.citation}</div>
    </div>`;
  }

  function rSourceMC(b, st){
    const qi = st.qi||0;
    const ans = st.ans||(st.ans=[]);
    const q = b.questions[qi];
    const done = ans[qi]!==undefined;
    const isOk = done && ans[qi]===q.c;
    return `
      <div class="source-qhead">
        <span class="source-qcounter">Pregunta ${qi+1} de ${b.questions.length}</span>
        <div class="qz-bar-wrap"><div class="qz-bar" style="width:${Math.round(qi/b.questions.length*100)}%"></div></div>
      </div>
      <p class="qz-q">${q.q}</p>
      <div class="qz-opts">
        ${q.opts.map((o,i)=>{
          let cls='';
          if(done){ if(i===q.c) cls='ok'; else if(i===ans[qi]) cls='no'; }
          return `<button class="qz-opt ${cls}" ${done?'disabled':''} onclick="Engine._srcAnswer(${i})">${o}</button>`;
        }).join('')}
      </div>
      <div class="qz-fb ${done?'on':''} ${isOk?'ok-fb':'no-fb'}">${done?(isOk?q.fb_ok:q.fb_no):''}</div>
      <div class="btn-row">
        ${done?(qi<b.questions.length-1
          ? `<button class="btn btn-p" onclick="Engine._srcNextQ()">Siguiente pregunta →</button>`
          : `<button class="btn btn-p" onclick="Engine._srcStage('open')">Continuar →</button>`):''}
      </div>`;
  }

  function rSourceOpen(b, st){
    const oq = b.openQuestion;
    return `
      <p class="oq">${oq.question}</p>
      <textarea class="otxt" placeholder="${oq.placeholder||'Escribe tu respuesta aquí...'}"></textarea>
      <div class="btn-row"><button class="btn btn-s" onclick="this.parentElement.nextElementSibling.classList.add('on')">👁️ Ver respuesta modelo</button></div>
      <div class="omodel">
        <div class="omodel-box"><strong>📝 RESPUESTA MODELO</strong>${oq.modelAnswer}</div>
        <div class="seval">
          <span class="seval-l">¿Qué tan completa fue tu respuesta?</span>
          <button class="sbtn yes ${st.self==='yes'?'sel':''}" onclick="Engine._srcSetSelf('yes')">✅ Muy completa</button>
          <button class="sbtn part ${st.self==='part'?'sel':''}" onclick="Engine._srcSetSelf('part')">⚡ Parcial</button>
          <button class="sbtn no2 ${st.self==='no'?'sel':''}" onclick="Engine._srcSetSelf('no')">❌ Me faltó argumentar</button>
        </div>
      </div>
      <div class="btn-row" style="margin-top:18px;">
        <button class="btn btn-p" onclick="Engine.next()" ${st.self===undefined?'disabled':''}>Continuar →</button>
      </div>`;
  }

  function rSourceAnalysis(b){
    const st = blockState[blockIndex];
    const stage = st.stage||'source';
    return `
    <div class="card">
      <div class="s-label">📜 ${b.label||'Análisis de fuentes'} · ${b.minutes||8} min</div>
      <div class="s-title">${b.title}</div>
      ${b.instructions?`<p class="s-hint" style="margin-bottom:14px;">${b.instructions}</p>`:''}
      ${sourceCardHTML(b.source)}
      ${stage==='source'?`<div class="btn-row"><button class="btn btn-p" onclick="Engine._srcStage('mc')">Continuar a las preguntas →</button></div>`:''}
      ${stage==='mc'?rSourceMC(b, st):''}
      ${stage==='open'?rSourceOpen(b, st):''}
    </div>`;
  }

  function rSourceCompare(b){
    const st = blockState[blockIndex];
    const stage = st.stage||'source';
    return `
    <div class="card">
      <div class="s-label">📜 ${b.label||'Comparar fuentes'} · ${b.minutes||8} min</div>
      <div class="s-title">${b.title}</div>
      ${b.instructions?`<p class="s-hint" style="margin-bottom:14px;">${b.instructions}</p>`:''}
      <div class="source-grid">
        ${sourceCardHTML(b.sourceA)}
        ${sourceCardHTML(b.sourceB)}
      </div>
      ${stage==='source'?`<div class="btn-row"><button class="btn btn-p" onclick="Engine._srcStage('mc')">Continuar a las preguntas →</button></div>`:''}
      ${stage==='mc'?rSourceMC(b, st):''}
      ${stage==='open'?rSourceOpen(b, st):''}
    </div>`;
  }

  function _srcStage(stage){ blockState[blockIndex].stage=stage; render(); }
  function _srcAnswer(i){ const st=blockState[blockIndex]; st.ans[st.qi||0]=i; render(); }
  function _srcNextQ(){ const st=blockState[blockIndex]; st.qi=(st.qi||0)+1; render(); }
  function _srcSetSelf(v){ blockState[blockIndex].self=v; render(); }

  // ══════════════════════════════════════════════════════════
  // FLIP CARDS — vocabulario/repaso sin puntaje (exposición libre)
  // ══════════════════════════════════════════════════════════

  function rFlipCards(b){
    const st = blockState[blockIndex];
    const flipped = st.flipped || (st.flipped={});
    return `
    <div class="card">
      <div class="s-label">🔁 ${b.label||'Tarjetas de repaso'} · ${b.minutes||5} min</div>
      <div class="s-title">${b.title}</div>
      <p style="font-size:13.5px;color:var(--ink-muted);margin-bottom:14px;">${b.instructions||'Haz clic en cada tarjeta para ver su significado. No hay puntaje: es para repasar antes de seguir.'}</p>
      <div class="vgrid" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;">
        ${b.cards.map((c,i)=>`
          <div class="flip-outer ${flipped[i]?'flipped':''}" onclick="Engine._flipCard(${i})">
            <div class="flip-inner">
              <div class="flip-face front"><strong>${c.front}</strong></div>
              <div class="flip-face back">${c.back}</div>
            </div>
          </div>`).join('')}
      </div>
      ${nextBtn('Continuar →')}
    </div>`;
  }
  function _flipCard(i){ blockState[blockIndex].flipped[i]=!blockState[blockIndex].flipped[i]; render(); }

  function rChallenge(b){
    return `
    <div class="card">
      <div class="s-label">✨ Desafío de pensamiento · ${b.minutes||6} min</div>
      <div class="s-title">${b.title}</div>
      <p style="font-size:13.5px;color:var(--ink-muted);margin-bottom:14px;">${b.intro||''}</p>
      <p class="oq">${b.prompt}</p>
      ${b.hint?`<p class="s-hint" style="margin-bottom:14px;">${b.hint}</p>`:''}
      <textarea class="otxt" placeholder="${b.placeholder||'Escribe aquí tu respuesta...'}" style="min-height:140px;"></textarea>
      <div class="btn-row"><button class="btn btn-s" onclick="this.parentElement.nextElementSibling.classList.add('on')">👁️ Ver ejemplo</button></div>
      <div class="omodel"><div class="omodel-box"><strong>📝 EJEMPLO</strong>${b.example}</div></div>
      ${nextBtn('Continuar →')}
    </div>`;
  }

  function rReflect(b){
    const st = blockState[blockIndex];
    const answered = st.done;
    return `
    <div class="card">
      <div class="s-label">🪞 Reflexión final · ${b.minutes||2} min</div>
      <div class="s-title">Un momento para pensar en tu aprendizaje</div>
      <div class="reflect-box">
        ${b.questions.map((q,i)=>`
          <div class="rq" style="margin-top:${i>0?'14px':'0'}">${q}</div>
          <textarea class="otxt" style="min-height:70px;" placeholder="Escribe brevemente..."></textarea>
        `).join('')}
      </div>
      <div class="btn-row">
        <button class="btn btn-p" onclick="Engine._reflectDone()">Ver mi informe final →</button>
      </div>
    </div>`;
  }
  function _reflectDone(){ blockState[blockIndex].done=true; next(); }

  // ══════════════════════════════════════════════════════════
  // PUNTAJE Y REPORTE
  // ══════════════════════════════════════════════════════════

  function computeReport(){
    const skills = {}; // tag -> {pts, max}
    function add(tag, pts, max){
      if(!tag) return;
      if(!skills[tag]) skills[tag]={pts:0,max:0};
      skills[tag].pts+=pts; skills[tag].max+=max;
    }

    DATA.blocks.forEach((b,i)=>{
      const st = blockState[i];
      if(b.type==='teach' && b.vocab && b.vocab.length){
        const vocA = st.vocA||[];
        const correct = vocA.filter((a,j)=>a===b.vocab[j].c).length;
        add('vocabulario', correct, b.vocab.length);
      }
      if(b.type==='quiz' || b.type==='guided-practice'){
        const ans = st.ans||[];
        const correct = ans.filter((a,j)=>a===b.questions[j].c).length;
        add(b.skillTag||b.type, correct*2, b.questions.length*2);
      }
      if(b.type==='open'){
        const pts = st.self==='yes'?2:st.self==='part'?1:0;
        add(b.skillTag||'argumentacion', pts, 2);
      }
      if(b.type==='dnd-sequence'){
        const slots = st.slots||[];
        const correctCount = slots.filter((v,j)=>v===j).length;
        const pct = correctCount/(b.items.length||1);
        const pts = pct===1?4:pct>=0.6?2:0;
        add(b.skillTag||'organizacion', pts, 4);
      }
      if(b.type==='dnd-classify'){
        const placement = st.placement||{};
        const correctCount = b.items.filter((it,j)=>placement[j]===it.cat).length;
        const pct = correctCount/(b.items.length||1);
        const pts = pct===1?4:pct>=0.6?2:0;
        add(b.skillTag||'organizacion', pts, 4);
      }
      if(b.type==='match-pairs'){
        const mistakes = st.mistakes||0;
        const pts = mistakes===0?4:mistakes<=2?2:0;
        add(b.skillTag||'organizacion', pts, 4);
      }
      if(b.type==='error-spot'){
        const pts = st.picked===b.errorIndex?4:0;
        add(b.skillTag||'critica', pts, 4);
      }
      if(b.type==='source-analysis' || b.type==='source-compare'){
        const ans = st.ans||[];
        const correct = ans.filter((a,j)=>a===b.questions[j].c).length;
        const mcPts = correct*2, mcMax = b.questions.length*2;
        const openPts = st.self==='yes'?2:st.self==='part'?1:0;
        add(b.skillTag||'analisis-fuentes', mcPts+openPts, mcMax+2);
      }
      // 'flip-cards' es una actividad de exposición/repaso, sin puntaje.
    });

    let total=0, max=0;
    Object.values(skills).forEach(s=>{ total+=s.pts; max+=s.max; });
    const pct = max>0 ? Math.round(total/max*100) : 0;

    const skillsPct = {};
    Object.entries(skills).forEach(([k,v])=>{ skillsPct[k]= v.max>0?Math.round(v.pts/v.max*100):0; });

    return {total, max, pct, skills:skillsPct};
  }

  const SKILL_LABELS = {
    literal:'Comprensión literal', inferencial:'Comprensión inferencial',
    vocabulario:'Vocabulario', organizacion:'Organización de la información',
    argumentacion:'Argumentación con evidencia', critica:'Pensamiento crítico',
    'analisis-fuentes':'Análisis de fuentes', gramatica:'Gramática'
  };

  function rReport(){
    const rep = computeReport();
    saveProgress(rep);
    const gStats = globalStats();
    const timeSummary = getTimeSummary();
    const C = 2*Math.PI*45;
    const off = C-(rep.pct/100)*C;

    let emoji,msg,level;
    if(rep.pct>=85){ emoji='🏆'; msg='¡Excelente trabajo! Demostraste un dominio sólido en esta sesión.'; level='Avanzado'; }
    else if(rep.pct>=67){ emoji='⭐'; msg='¡Muy buen desempeño! Vas construyendo un dominio sólido.'; level='Intermedio alto'; }
    else if(rep.pct>=50){ emoji='📈'; msg='Buen intento. Tienes bases sólidas para seguir mejorando.'; level='Intermedio'; }
    else { emoji='💪'; msg='Sigue adelante. Cada guía te acerca más al dominio del tema.'; level='En desarrollo'; }

    const skillRows = Object.entries(rep.skills).map(([tag,pct])=>`
      <div class="skill-row">
        <div class="skill-row-top"><span class="skill-name">${SKILL_LABELS[tag]||tag}</span><span class="skill-pct">${pct}%</span></div>
        <div class="skill-bar-wrap"><div class="skill-bar-fill" style="width:${pct}%"></div></div>
      </div>`).join('');

    const strengths = Object.entries(rep.skills).filter(([,p])=>p>=70).map(([t])=>SKILL_LABELS[t]||t);
    const improve = Object.entries(rep.skills).filter(([,p])=>p<70).map(([t])=>SKILL_LABELS[t]||t);

    return `
    <div class="card">
      <div class="s-label">📊 Informe Final</div>
      <div class="s-title">${DATA.title}</div>
      <div class="ring-wrap">
        <svg viewBox="0 0 100 100">
          <circle class="ring-bg" cx="50" cy="50" r="45"/>
          <circle class="ring-fill" cx="50" cy="50" r="45" stroke-dasharray="${C}" stroke-dashoffset="${C}" id="ringFill" data-offset="${off}"/>
        </svg>
        <div class="ring-num">${rep.pct}%<span>${rep.total}/${rep.max} pts</span></div>
      </div>
      <p class="rep-msg">${emoji} ${msg}</p>
      <div class="rlevel"><div class="rl-l">Nivel estimado</div><div class="rl-v">${level}</div></div>

      <div style="text-align:center;">
        <span class="streak-chip">🔥 ${gStats.totalCompleted} guía${gStats.totalCompleted===1?'':'s'} completada${gStats.totalCompleted===1?'':'s'} en total</span>
      </div>
      <div class="badge-row" style="justify-content:center;">
        <div class="badge ${gStats.totalCompleted>=1?'earned':''}"><span class="badge-icon">🌱</span> Primeros pasos</div>
        <div class="badge ${gStats.totalCompleted>=3?'earned':''}"><span class="badge-icon">📚</span> Constancia (3 guías)</div>
        <div class="badge ${gStats.bestPct>=85?'earned':''}"><span class="badge-icon">🏆</span> Dominio alto (≥85%)</div>
      </div>

      <div class="s-label" style="margin-top:22px;">Dominio por habilidad</div>
      <div class="skill-list">${skillRows}</div>

      <div class="s-label" style="margin-top:22px;">⏱️ Tiempo de dedicación</div>
      <div class="time-list">
        ${timeSummary.rows.map(r=>{
          const rushed = r.expectedSec>=120 && r.realSec < r.expectedSec*0.35;
          return `<div class="time-row ${rushed?'rushed':''}">
            <span class="time-label">${rushed?'⚡ ':''}${r.label}</span>
            <span class="time-value"><strong>${fmtTime(r.realSec)}</strong> / ~${Math.round(r.expectedSec/60)} min</span>
          </div>`;
        }).join('')}
      </div>
      <div class="time-total">
        <span>Tiempo total</span>
        <span>${fmtTime(timeSummary.totalReal)} de ~${Math.round(timeSummary.totalExpected/60)} min estimados</span>
      </div>
      <p class="time-note">📋 Información para acompañar el estudio: si el tiempo real es mucho menor al estimado (marcado en ámbar), es probable que esa sección se haya avanzado sin leer con calma.</p>

      <div class="rep-grid">
        <div class="rcard rc-ok"><div class="rc-t">✅ Fortalezas</div><ul>${strengths.length?strengths.map(x=>`<li>${x}</li>`).join(''):'<li>Sigue practicando para desarrollarlas.</li>'}</ul></div>
        <div class="rcard rc-imp"><div class="rc-t">⚡ A seguir trabajando</div><ul>${improve.length?improve.map(x=>`<li>${x}</li>`).join(''):'<li>¡Excelente! No hay áreas críticas esta sesión.</li>'}</ul></div>
      </div>

      ${DATA.nextGuideHint?`
      <div class="rcard rc-nxt">
        <div class="rc-t">🚀 Próxima guía</div>
        <ul><li>${DATA.nextGuideHint}</li></ul>
      </div>`:''}

      <div class="btn-row" style="justify-content:center;margin-top:22px;">
        <button class="btn btn-s" onclick="Engine._restart()">🔁 Reiniciar guía</button>
        <a class="btn btn-p" href="${MENU_URL}">🏠 Volver al menú</a>
      </div>
    </div>`;
  }

  function animateReport(){
    requestAnimationFrame(()=>{
      const el=document.getElementById('ringFill');
      if(!el) return;
      const off=parseFloat(el.dataset.offset);
      requestAnimationFrame(()=>{ el.style.strokeDashoffset=off; });
    });
  }

  function _restart(){
    blockIndex=0;
    blockState = DATA.blocks.map(()=>({}));
    resetTimeTracking();
    render();
  }

  const RENDERERS = {
    hook:rHook, goal:rGoal, teach:rTeach,
    'guided-practice':(b)=>rQuizLike(b,true), quiz:(b)=>rQuizLike(b,false),
    open:rOpen, 'dnd-sequence':rDndSequence, 'dnd-classify':rDndClassify,
    'match-pairs':rMatchPairs, 'error-spot':rErrorSpot, 'flip-cards':rFlipCards,
    'source-analysis':rSourceAnalysis, 'source-compare':rSourceCompare,
    challenge:rChallenge, reflect:rReflect, report:rReport
  };

  return {
    init, go, next,
    getProgress,
    _teachStage, _vocAnswer, _vocNext,
    _quizAnswer, _quizNext, _toggleHint,
    _setSelf,
    _dStart, _dEnd, _dOver, _dLeave, _dDrop, _itemClick, _slotClick, _rmSlot, _checkDnd,
    _cOver, _cLeave, _cDrop, _colClick, _rmItem, _checkClassify,
    _matchLeft, _matchRight, _errorPick, _flipCard,
    _srcStage, _srcAnswer, _srcNextQ, _srcSetSelf,
    _reflectDone, _restart, _toggleReference
  };
})();
