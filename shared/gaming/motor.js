/* ══════════════════════════════════════════════════════════
   MOTOR COMÚN DE LAS GUÍAS-JUEGO (sin bibliotecas)
   Lo usan todas las guías con formato 'gaming' (DOCUMENTACION_PROYECTO.md §6.9).
   Cada guía carga shared/gaming/motor.css, su propio contenido.js (objeto JUEGO)
   y este archivo. Pantallas: inicio → mapa → mundo → etapa (leccion, emparejar,
   ordenar, clasificar, rotular, circuito, jefe). Progreso por jugador en localStorage.

   Campos de JUEGO que configuran el motor (todos opcionales salvo los marcados):
     id*, titulo*, subtitulo*, jugadores*, mundos*, voz*, vidasJefe
     guardado   clave de localStorage (por defecto 'juego:<id>:v1')
     arte       ruta a shared/gaming/arte/ (por defecto '../../shared/gaming/arte/')
     etiqueta   texto de la etiqueta de la portada
     portada    { fondo, escena }: imagen de fondo y sala de la escena de bienvenida
     diploma    título del diploma; «{nick}» se reemplaza por el nick del jugador
   ══════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const D = JUEGO;
  const KEY = D.guardado || `juego:${D.id}:v1`;
  const ARTE = D.arte || '../../shared/gaming/arte/';
  /* Ícono propio de 32 px (shared/gaming/arte/iconos/ico_<n>.png). Decorativo salvo que se pase alt. */
  const ico = (n, alt = '') => `<img class="ico" src="${ARTE}iconos/ico_${n}.png" alt="${alt}">`;
  const PORTADA = Object.assign({ fondo: 'fondo_titulo_supervivencia.jpg', escena: 'descanso' }, D.portada || {});
  const app = document.getElementById('app');
  const L = 'ABCD';

  /* ───────── Utilidades ───────── */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  const mezclar = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));

  /* ───────── Guardado ───────── */
  let puedeGuardar = true;
  function cargar() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { puedeGuardar = false; }
    if (!s || s.v !== 1) s = { v: 1, actual: null, mute: false, perfiles: {} };
    D.jugadores.forEach(j => { if (!s.perfiles[j.id]) s.perfiles[j.id] = { nick: j.nick, xp: 0, hecho: {}, jefes: {} }; });
    return s;
  }
  let S = cargar();
  function guardar() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { puedeGuardar = false; }
  }
  const P = () => S.perfiles[S.actual];

  function registrarPortal() {
    // El portal (index.html raíz) lee progreso_<id> para marcar la guía como completada.
    const p = P(); if (!p) return;
    const jefes = D.mundos.map(m => p.jefes[m.id]);
    if (!jefes.every(j => j && j.ganado)) return;
    const pct = Math.round(jefes.reduce((a, j) => a + j.mejor, 0) / jefes.length);
    try {
      const prev = JSON.parse(localStorage.getItem('progreso_' + D.id) || 'null');
      if (prev && prev.pct >= pct) return;
      localStorage.setItem('progreso_' + D.id, JSON.stringify({ completado: true, total: pct, max: 100, pct, skills: {}, fecha: new Date().toISOString() }));
    } catch (e) { /* sin almacenamiento */ }
  }

  /* ───────── Sonido (Web Audio, sintetizado) ───────── */
  let ctx = null;
  function tono(f, t0, dur, tipo = 'square', vol = 0.06) {
    if (S.mute) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      const t = ctx.currentTime + t0, o = ctx.createOscillator(), g = ctx.createGain();
      o.type = tipo; o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dur + 0.02);
    } catch (e) { /* sin audio */ }
  }
  function ruido(t0, dur, vol = 0.12) {
    if (S.mute) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      const n = Math.floor(ctx.sampleRate * dur), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
      const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; g.gain.value = vol;
      s.connect(g).connect(ctx.destination); s.start(ctx.currentTime + t0);
    } catch (e) { /* sin audio */ }
  }
  const SFX = {
    clic: () => tono(520, 0, 0.05, 'square', 0.03),
    ok: () => { tono(660, 0, 0.09); tono(990, 0.08, 0.14); },
    mal: () => { tono(200, 0, 0.18, 'sawtooth', 0.05); tono(150, 0.12, 0.22, 'sawtooth', 0.05); },
    golpe: () => ruido(0, 0.18),
    victoria: () => [523, 659, 784, 1047].forEach((f, i) => tono(f, i * 0.12, 0.25, 'square', 0.05)),
    derrota: () => [392, 330, 262, 196].forEach((f, i) => tono(f, i * 0.16, 0.3, 'triangle', 0.07)),
    nivel: () => [784, 988, 1175].forEach((f, i) => tono(f, i * 0.09, 0.16, 'square', 0.04))
  };

  /* ───────── Sprites ───────── */
  const FR = {
    zayler: { idle: 4, victory: 7, cast: 8, jump: 4, walk_der: 8, idle_der: 4, attack_der: 8, hit_der: 6, death_der: 7, cast_der: 8 },
    kael: { idle: 4, attack: 6, cast: 6, hit: 6, walk: 8 },
    renn: { idle: 4, attack: 8, cast: 6 },
    karrgh: { idle: 4, attack: 8, cast: 6 },
    merodeador_fenrik: { idle: 4, attack: 7, hit: 6, death: 8 },
    ratero_kitsara: { idle: 4, attack: 8, hit: 6, death: 8 },
    arquero_kitsara: { idle: 4, attack: 8, hit: 6, death: 8 },
    vastago_pyrakkan: { idle: 4, attack: 7, hit: 6, death: 8 },
    vastago_pyrakkan_elite: { idle: 4, attack: 8, hit: 6, death: 8 }
  };
  // Ancho de cuadro en pantalla. Los cuadros de 96 px (Kael, Renn, Karrgh) se amplían ×1,43
  // porque su personaje mide ~60 px dentro del cuadro y el de Zayler y los enemigos ~86 px dentro
  // de 144: así todos quedan a la misma altura aparente (medido sobre la silueta de cada tira).
  const PX = { kael: 137, renn: 137, karrgh: 137 };
  const V = D.voz;
  function anim(el, who, name, opts = {}) {
    if (!el) return;
    const f = FR[who][name];
    el.dataset.who = who; el.dataset.anim = name;
    el.style.setProperty('--fw', (PX[who] || 144) + 'px');
    el.style.backgroundImage = `url(${ARTE}sprites/${who}_${name}.png)`;
    el.style.setProperty('--f', f);
    el.style.setProperty('--dur', (opts.ms || f * (/idle/.test(name) ? 190 : 95)) + 'ms');
    el.style.setProperty('--it', opts.once ? '1' : 'infinite');
    el.classList.toggle('ambient', /idle/.test(name));
    el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
    el.onanimationend = opts.once && !opts.hold ? () => anim(el, who, opts.then || (who === 'zayler' && /_der/.test(name) ? 'idle_der' : 'idle')) : null;
  }
  function activarSprites(root = app) {
    $$('[data-spr]', root).forEach(el => { const [w, n] = el.dataset.spr.split(' '); anim(el, w, n); });
  }

  /* ───────── Kael: avisos ───────── */
  let avisoT = null;
  function say(txt, accion = 'cast') {
    const a = $('#aviso'); if (!a) return;
    $('.aviso-txt', a).textContent = txt;
    a.classList.add('ver');
    anim($('.spr', a), 'kael', accion, { once: true });
    clearTimeout(avisoT); avisoT = setTimeout(() => a.classList.remove('ver'), 5700); // 4,2 s + 1,5 s pedidos por el usuario
  }

  /* ───────── Marco común ───────── */
  function barra(extra = '') {
    const p = P();
    return `<header class="barra">
      <a class="btn-chico" href="../../index.html" title="Volver al portal NextLevel">${ico('portal')} Portal</a>
      <div class="barra-titulo">${esc(D.titulo)}</div>
      ${extra}
      ${p ? `<button class="chip" data-ir="inicio" data-arg="saltar" title="Cambiar de jugador">${ico('jugador')} ${esc(p.nick)}</button>
      <span class="chip xp" title="Experiencia"><img src="${ARTE}iconos/orbes_del_alba.png" alt="">${p.xp} XP</span>` : ''}
      <button class="btn-chico" id="btn-mute" aria-pressed="${S.mute}" title="Sonido">${icoSonido()}</button>
    </header>`;
  }
  const icoSonido = () => S.mute ? ico('silencio', 'Sonido apagado') : ico('sonido', 'Sonido activado');
  function pintar(html) {
    const av = $('#aviso'); if (av) av.classList.remove('ver'); // el aviso anterior no sigue en la pantalla nueva
    app.innerHTML = html;
    window.scrollTo(0, 0);
    activarSprites();
    const m = $('#btn-mute');
    if (m) m.onclick = () => { S.mute = !S.mute; guardar(); m.innerHTML = icoSonido(); m.setAttribute('aria-pressed', S.mute); if (!S.mute) SFX.clic(); };
    $$('[data-ir]').forEach(b => b.onclick = () => { SFX.clic(); IR[b.dataset.ir](b.dataset.arg); });
  }

  /* ───────── Desbloqueos ───────── */
  const mundoAbierto = w => w === 0 || !!(P().jefes[D.mundos[w - 1].id] || {}).ganado;
  const hecho = (m, i) => !!P().hecho[m.id + ':' + i];
  const etapaAbierta = (m, i) => i === 0 || hecho(m, i - 1);
  const ICONO = { leccion: ico('leccion'), emparejar: ico('emparejar'), ordenar: ico('ordenar'), clasificar: ico('clasificar'), rotular: ico('rotular'), circuito: ico('circuito'), jefe: ico('jefe') };
  const TIPO = { leccion: 'Lección', emparejar: 'Emparejar', ordenar: 'Línea de tiempo', clasificar: 'Clasificar', rotular: 'Rotular', circuito: 'Laboratorio', jefe: 'Batalla' };

  function completar(m, i, xp) {
    const k = m.id + ':' + i, nuevo = !P().hecho[k];
    P().hecho[k] = true;
    const ganado = nuevo ? xp : Math.round(xp / 4);
    P().xp += ganado; guardar();
    return ganado;
  }

  /* ═════════════ PANTALLAS ═════════════ */
  const IR = {};

  IR.inicio = function (saltarIntro) {
    const cards = D.jugadores.map(j => {
      const p = S.perfiles[j.id], jefes = D.mundos.filter(m => (p.jefes[m.id] || {}).ganado).length;
      return `<div class="jugador">
        <div class="jugador-cab"><span class="jugador-nick">${esc(p.nick)}</span>
          <button class="btn-chico" data-editar="${j.id}" title="Cambiar nick">${ico('editar', 'Cambiar nick')}</button></div>
        <div class="jugador-dato">${p.xp} XP · ${jefes}/3 jefes derrotados</div>
        <button class="btn" data-jugar="${j.id}">Jugar como ${esc(p.nick)}</button>
      </div>`;
    }).join('');
    const volvio = D.jugadores.some(j => S.perfiles[j.id].xp > 0);
    const lineas = V.intro.slice();
    if (volvio) lineas.splice(0, 1, ['kael', rnd(V.regreso)]);
    pintar(`${barra()}
      <section class="portada" style="background-image:linear-gradient(90deg,rgba(8,9,14,.94),rgba(8,9,14,.6) 60%,rgba(8,9,14,.2)),url(${ARTE}${PORTADA.fondo})">
        <div class="portada-txt">
          <p class="etiqueta">${esc(D.etiqueta || 'Repaso para la prueba')}</p>
          <h1>${esc(D.titulo)}</h1>
          <p class="portada-sub">${esc(D.subtitulo)}</p>
          <p>3 mundos, 3 jefes y 3 sesiones de unos 30 minutos. Para vencer a cada jefe necesitas responder bien al menos 9 de 12 preguntas.</p>
        </div>
      </section>
      <section class="escena" style="background-image:url(${ARTE}salas/${PORTADA.escena}.jpg)">
        <div class="escena-par">
          <div class="who" id="w-kael"><div class="spr s125 ambient" id="s-kael"></div><span class="placa" style="--pc:#B68CF0">Kael</span></div>
          <div class="who" id="w-zayler"><div class="spr s125 flip ambient" id="s-zayler"></div><span class="placa" style="--pc:#E8C66A">Zayler</span></div>
        </div>
      </section>
      <div class="charla" aria-live="polite">
        <p class="charla-quien"></p><p class="charla-txt"></p>
        <div class="charla-btns"><span class="charla-n"></span>
          <button class="btn-chico" id="saltar">Saltar intro ⏭</button>
          <button class="btn" id="sigue">Siguiente ▶</button></div>
      </div>
      <div id="quien" hidden>
        <h2 class="sec">¿Quién juega esta vez?</h2>
        <div class="jugadores">${cards}</div>
      </div>
      ${puedeGuardar ? '' : `<p class="alerta">${ico('alerta')} Este navegador no deja guardar el progreso: se perderá al cerrar la página.</p>`}`);
    const sk = $('#s-kael'), sz = $('#s-zayler');
    anim(sk, 'kael', 'idle'); anim(sz, 'zayler', 'idle_der');
    const NOM = { kael: ['Kael', '#B68CF0'], zayler: ['Zayler', '#E8C66A'] };
    let n = 0;
    const mostrarLinea = () => {
      const [who, txt] = lineas[n];
      $('.charla-quien').textContent = NOM[who][0]; $('.charla-quien').style.color = NOM[who][1];
      $('.charla-txt').textContent = txt;
      $('.charla-n').textContent = `${n + 1}/${lineas.length}`;
      $('#w-kael').classList.toggle('habla', who === 'kael'); $('#w-zayler').classList.toggle('habla', who === 'zayler');
      if (who === 'kael') anim(sk, 'kael', n === lineas.length - 1 ? 'attack' : 'cast', { once: true });
      else anim(sz, 'zayler', 'cast_der', { once: true });
      const w = $(who === 'kael' ? '#w-kael' : '#w-zayler'); w.classList.remove('bump'); void w.offsetWidth; w.classList.add('bump');
      $('#sigue').textContent = n === lineas.length - 1 ? '¡Elegir jugador! ▶' : 'Siguiente ▶';
    };
    const terminar = () => {
      $('.charla-txt').textContent = lineas[lineas.length - 1][1];
      $('.charla-quien').textContent = 'Kael'; $('.charla-quien').style.color = NOM.kael[1];
      $('#w-kael').classList.add('habla'); $('#w-zayler').classList.remove('habla');
      $('.charla-btns').remove();
      $('#quien').hidden = false; $('#quien').scrollIntoView({ behavior: 'smooth', block: 'start' });
      const b = $('[data-jugar]'); if (b) b.focus({ preventScroll: true });
    };
    mostrarLinea();
    if (saltarIntro) { terminar(); window.scrollTo(0, 0); }
    $('#sigue') && ($('#sigue').onclick = () => { SFX.clic(); if (n < lineas.length - 1) { n++; mostrarLinea(); } else terminar(); });
    $('#saltar') && ($('#saltar').onclick = () => { SFX.clic(); terminar(); });
    $$('[data-jugar]').forEach(b => b.onclick = () => { S.actual = b.dataset.jugar; guardar(); SFX.nivel(); IR.mapa(); });
    $$('[data-editar]').forEach(b => b.onclick = () => {
      const id = b.dataset.editar, box = b.closest('.jugador'), cab = $('.jugador-cab', box);
      cab.innerHTML = `<input class="nick-input" maxlength="20" aria-label="Nuevo nick" value="${esc(S.perfiles[id].nick)}"><button class="btn-chico">Guardar</button>`;
      const inp = $('input', cab); inp.focus(); inp.select();
      const ok = () => { const v = inp.value.trim(); if (v) S.perfiles[id].nick = v.slice(0, 20); guardar(); IR.inicio(true); };
      $('button', cab).onclick = ok; inp.onkeydown = e => { if (e.key === 'Enter') ok(); if (e.key === 'Escape') IR.inicio(true); };
    });
  };

  IR.mapa = function () {
    if (!P()) return IR.inicio();
    const cards = D.mundos.map((m, w) => {
      const abierto = mundoAbierto(w), n = m.etapas.length, k = m.etapas.filter((_, i) => hecho(m, i)).length;
      const j = P().jefes[m.id];
      return `<button class="mundo ${abierto ? '' : 'cerrado'}" ${abierto ? `data-ir="mundo" data-arg="${w}"` : 'disabled'} style="--mc:${m.color}">
        <span class="mundo-img" style="background-image:url(${ARTE}salas/${m.sala}.jpg)"></span>
        <span class="mundo-num">Mundo ${w + 1}</span>
        <span class="mundo-nombre">${esc(m.nombre)}</span>
        <span class="mundo-tema">${esc(m.tema)}</span>
        <span class="barrita"><span style="width:${Math.round(k / n * 100)}%"></span></span>
        <span class="mundo-estado">${abierto ? (j && j.ganado ? `${ico('correcto')} Jefe derrotado · mejor ${j.mejor}%` : `${k}/${n} etapas`) : `${ico('candado')} Derrota al jefe del mundo ${w}`}</span>
      </button>`;
    }).join('');
    const todos = D.mundos.every(m => (P().jefes[m.id] || {}).ganado);
    pintar(`${barra()}
      <h2 class="sec">Mapa de la aventura</h2>
      <p class="guia">Cada mundo es una sesión de unos 30 minutos: lecciones, minijuegos y un jefe al final.</p>
      <div class="mundos">${cards}</div>
      ${todos ? `<div class="centro"><button class="btn grande" data-ir="final">${ico('trofeo')} Ver diploma</button></div>` : ''}`);
    say(todos ? `¡Los tres jefes cayeron, ${P().nick}! Ya puedes ver tu diploma.` :
      `Hola, ${P().nick}. Elige un mundo. Los que tienen candado se abren al derrotar al jefe anterior.`, 'idle');
  };

  IR.mundo = function (w) {
    w = +w; const m = D.mundos[w];
    const lista = m.etapas.map((e, i) => {
      const ab = etapaAbierta(m, i), ok = hecho(m, i);
      return `<li><button class="etapa ${ok ? 'ok' : ''}" ${ab ? `data-etapa="${i}"` : 'disabled'}>
        <span class="etapa-ico">${ab ? ICONO[e.tipo] : ico('candado', 'Bloqueada')}</span>
        <span class="etapa-txt"><b>${esc(e.titulo)}</b><small>${TIPO[e.tipo]} · ~${e.min} min</small></span>
        <span class="etapa-ok">${ok ? '✓' : ab ? '▶' : ''}</span></button></li>`;
    }).join('');
    pintar(`${barra(`<button class="btn-chico" data-ir="mapa">${ico('mapa')} Mapa</button>`)}
      <section class="escenario" style="background-image:url(${ARTE}salas/${m.sala}.jpg)">
        <div class="escenario-rotulo" style="--mc:${m.color}">Mundo ${w + 1} · ${esc(m.nombre)}</div>
      </section>
      <div class="dialogo"><div class="spr s075 ambient" data-spr="kael idle"></div>
        <div class="burbuja"><b>Kael</b><p>${esc(m.intro)}</p></div></div>
      <div class="dialogo invitado"><div class="burbuja der"><b style="color:${m.invitado.color}">${esc(m.invitado.nombre)} · profesor invitado</b><p>${esc(m.invitado.saludo)}</p></div>
        <div class="spr s075 ambient flip" data-spr="${m.invitado.who} ${m.invitado.anim}"></div></div>
      <div class="dialogo"><div class="spr s075 ambient" data-spr="kael idle"></div>
        <div class="burbuja"><b>Kael</b><p>${esc(m.invitado.kael)}</p></div></div>
      <div class="fila-btn"><button class="btn sec-btn" id="btn-apuntes">${ico('apuntes')} Apuntes del mundo</button></div>
      <ol class="etapas">${lista}</ol>`);
    $('#btn-apuntes').onclick = () => { SFX.clic(); apuntes(m); };
    $$('[data-etapa]').forEach(b => b.onclick = () => { SFX.clic(); abrirEtapa(w, +b.dataset.etapa); });
  };

  function apuntes(m) {
    const ov = document.createElement('div');
    ov.className = 'overlay'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
    ov.innerHTML = `<div class="overlay-caja pergamino">${m.resumen}<div class="centro"><button class="btn">Cerrar apuntes</button></div></div>`;
    document.body.appendChild(ov);
    const cerrar = () => { ov.remove(); document.removeEventListener('keydown', esc_); };
    const esc_ = e => { if (e.key === 'Escape') cerrar(); };
    $('button', ov).onclick = cerrar; ov.onclick = e => { if (e.target === ov) cerrar(); };
    document.addEventListener('keydown', esc_); $('button', ov).focus();
  }

  function abrirEtapa(w, i) {
    const e = D.mundos[w].etapas[i];
    ({ leccion, emparejar, ordenar, clasificar, rotular, circuito, jefe })[e.tipo](w, i, e);
  }

  function cabEtapa(w, i, e) {
    const m = D.mundos[w];
    return `${barra(`<button class="btn-chico" data-ir="mundo" data-arg="${w}">↩ Mundo ${w + 1}</button>`)}
      <p class="meta">Mundo ${w + 1} · ${esc(m.nombre)} · ${TIPO[e.tipo]} ${i + 1}/${m.etapas.length}</p>
      <h2 class="titulo-etapa">${ICONO[e.tipo]} ${esc(e.titulo)}</h2>`;
  }

  function cierre(w, i, xp, texto) {
    const m = D.mundos[w], g = completar(m, i, xp), sig = i + 1 < m.etapas.length;
    SFX.nivel();
    return `<div class="resultado" role="status"><p class="res-xp">+${g} XP</p><p>${texto}</p>
      <div class="fila-btn">${sig ? `<button class="btn" data-sig>Siguiente etapa ▶</button>` : ''}
      <button class="btn sec-btn" data-ir="mundo" data-arg="${w}">Volver al mundo</button></div></div>`;
  }
  function enlazarSig(w, i) { const b = $('[data-sig]'); if (b) b.onclick = () => { SFX.clic(); abrirEtapa(w, i + 1); }; $$('[data-ir]').forEach(x => x.onclick = () => { SFX.clic(); IR[x.dataset.ir](x.dataset.arg); }); }

  /* ───────── Lección ───────── */
  function leccion(w, i, e) {
    let pag = 0;
    const dib = () => {
      const n = e.paginas.length;
      pintar(`${cabEtapa(w, i, e)}
        <div class="puntos" aria-label="Página ${pag + 1} de ${n}">${e.paginas.map((_, k) => `<span class="${k === pag ? 'act' : k < pag ? 'vis' : ''}"></span>`).join('')}</div>
        ${pag === 0 && e.kael ? `<div class="dialogo"><div class="spr s075 ambient" data-spr="kael idle"></div><div class="burbuja"><b>Kael</b><p>${esc(e.kael)}</p></div></div>` : ''}
        <article class="pergamino">${e.paginas[pag]}</article>
        <div class="fila-btn nav">
          <button class="btn sec-btn" id="ant" ${pag === 0 ? 'disabled' : ''}>◀ Anterior</button>
          <button class="btn" id="sig">${pag === n - 1 ? 'Terminar lección ✓' : 'Siguiente ▶'}</button>
        </div><div id="fin"></div>`);
      $('#ant').onclick = () => { SFX.clic(); pag--; dib(); };
      $('#sig').onclick = () => {
        SFX.clic();
        if (pag < n - 1) { pag++; dib(); return; }
        $('.nav').remove();
        $('#fin').innerHTML = cierre(w, i, 20, 'Lección completada. Si algo no quedó claro, vuelve a leerla o revisa los apuntes del mundo.');
        enlazarSig(w, i);
        say(rnd(V.leccion), 'attack');
      };
    };
    dib();
  }

  /* ───────── Emparejar ───────── */
  function emparejar(w, i, e) {
    const der = mezclar(e.pares.map((p, k) => ({ t: p[1], k })));
    let sel = null, err = 0, hechos = 0;
    pintar(`${cabEtapa(w, i, e)}<p class="guia">${esc(e.instrucciones)}</p>
      <div class="emparejar">
        <div class="col">${e.pares.map((p, k) => `<button class="ficha izq" data-k="${k}">${esc(p[0])}</button>`).join('')}</div>
        <div class="col">${der.map(d => `<button class="ficha der" data-k="${d.k}">${esc(d.t)}</button>`).join('')}</div>
      </div><p class="estado" aria-live="polite"></p><div id="fin"></div>`);
    $$('.izq').forEach(b => b.onclick = () => { SFX.clic(); $$('.izq').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = b; });
    $$('.der').forEach(b => b.onclick = () => {
      if (!sel) { $('.estado').textContent = 'Primero toca un elemento de la columna izquierda.'; return; }
      if (sel.dataset.k === b.dataset.k) {
        SFX.ok(); [sel, b].forEach(x => { x.classList.remove('sel'); x.classList.add('ok'); x.disabled = true; });
        sel = null; hechos++; $('.estado').innerHTML = `${ico('correcto')} Par correcto (${hechos}/${e.pares.length})`;
        if (hechos === e.pares.length) {
          $('#fin').innerHTML = cierre(w, i, Math.max(10, 30 - err * 5), err ? `Completado con ${err} error(es).` : '¡Perfecto, sin errores!');
          enlazarSig(w, i); say(rnd(err ? V.conErrores : V.perfecto), 'attack');
        }
      } else {
        SFX.mal(); err++; b.classList.add('mal'); setTimeout(() => b.classList.remove('mal'), 500);
        $('.estado').innerHTML = `${ico('incorrecto')} Ese par no corresponde. Intenta de nuevo.`;
      }
    });
  }

  /* ───────── Ordenar ───────── */
  function ordenar(w, i, e) {
    const pool = mezclar(e.items.map((it, k) => ({ t: it[0], y: it[1], k })));
    let sig = 0, err = 0;
    pintar(`${cabEtapa(w, i, e)}<p class="guia">${esc(e.instrucciones)}</p>
      <div class="ordenar"><div class="pool">${pool.map(p => `<button class="ficha" data-k="${p.k}">${esc(p.t)}</button>`).join('')}</div>
      <ol class="linea" aria-label="Tu línea de tiempo"></ol></div>
      <p class="estado" aria-live="polite"></p><div id="fin"></div>`);
    $$('.pool .ficha').forEach(b => b.onclick = () => {
      const k = +b.dataset.k;
      if (k === sig) {
        SFX.ok(); b.remove();
        $('.linea').insertAdjacentHTML('beforeend', `<li><span class="anio">${esc(e.items[k][1])}</span>${esc(e.items[k][0])}</li>`);
        sig++; $('.estado').innerHTML = `${ico('correcto')} Correcto (${sig}/${e.items.length})`;
        if (sig === e.items.length) {
          $('#fin').innerHTML = cierre(w, i, Math.max(10, 30 - err * 3), err ? `Línea completa con ${err} error(es). Repasa las fechas que te costaron.` : '¡Línea perfecta!');
          enlazarSig(w, i); say(err ? rnd(V.conErrores) : 'Cronología perfecta. Las fechas son la mitad de la prueba.', 'attack');
        }
      } else {
        SFX.mal(); err++; b.classList.add('mal'); setTimeout(() => b.classList.remove('mal'), 500);
        $('.estado').innerHTML = `${ico('incorrecto')} Ese hecho todavía no va. Busca el más antiguo de los que quedan.`;
      }
    });
  }

  /* ───────── Clasificar ───────── */
  function clasificar(w, i, e) {
    const items = mezclar(e.items); let k = 0, err = 0;
    const dib = () => {
      pintar(`${cabEtapa(w, i, e)}<p class="guia">${esc(e.instrucciones)}</p>
        <div class="clasificar"><p class="contador">${k + 1} / ${items.length}</p>
        <div class="tarjeta-grande">${esc(items[k][0])}</div>
        <div class="grupos g${e.grupos.length}">${e.grupos.map((g, x) => `<button class="btn grupo" data-g="${x}">${esc(g)}</button>`).join('')}</div>
        <p class="estado" aria-live="polite"></p></div><div id="fin"></div>`);
      $$('.grupo').forEach(b => b.onclick = () => {
        $$('.grupo').forEach(x => x.disabled = true);
        const bien = +b.dataset.g === items[k][1];
        const avanzar = () => { k++; if (k < items.length) dib(); else fin(); };
        if (bien) { SFX.ok(); b.classList.add('ok'); $('.estado').innerHTML = `${ico('correcto')} ¡Correcto!`; setTimeout(avanzar, 650); }
        else {
          SFX.mal(); err++; b.classList.add('mal');
          $('.estado').innerHTML = `${ico('incorrecto')} Va en <b>${esc(e.grupos[items[k][1]])}</b>. <button class="btn-chico" id="seguir">Seguir ▶</button>`;
          $('#seguir').onclick = avanzar; $('#seguir').focus();
        }
      });
    };
    const fin = () => {
      $('.clasificar').innerHTML = `<p class="guia">${items.length - err} de ${items.length} bien clasificadas.</p>`;
      $('#fin').innerHTML = cierre(w, i, Math.max(10, 30 - err * 4), err ? 'Revisa las que fallaste en los apuntes del mundo.' : '¡Todas correctas!');
      enlazarSig(w, i); say(rnd(err ? V.conErrores : V.perfecto), 'attack');
    };
    dib();
  }

  /* ───────── Rotular un esquema ─────────
     e.svg: dibujo (viewBox libre); e.marcas: [{ x, y, lx?, ly?, nombre, info }] en coordenadas del
     viewBox. (x, y) es el punto de la estructura; si se da (lx, ly), el número va ahí con una línea
     guía hasta el punto, para no tapar estructuras pequeñas. El jugador toca la marca que se pide. */
  function rotular(w, i, e) {
    const orden = mezclar(e.marcas.map((_, k) => k)); let paso = 0, err = 0;
    pintar(`${cabEtapa(w, i, e)}<p class="guia">${esc(e.instrucciones)}</p>
      <div class="rotular">
        <div class="rot-panel"><p class="contador"></p><p class="rot-pide" aria-live="polite"></p>
          <div class="rot-botones">${e.marcas.map((m, k) => `<button class="ficha rot-b" data-k="${k}" aria-label="Marca ${k + 1}">${k + 1}</button>`).join('')}</div>
          <p class="estado" aria-live="polite"></p></div>
        <div class="esquema">${e.svg}</div></div><div id="fin"></div>`);
    const svg = $('.esquema svg'), NS = 'http://www.w3.org/2000/svg';
    e.marcas.forEach((m, k) => {
      const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'marca'); g.dataset.k = k;
      const lx = m.lx ?? m.x, ly = m.ly ?? m.y, guia = (lx !== m.x || ly !== m.y);
      g.innerHTML = (guia ? `<line x1="${m.x}" y1="${m.y}" x2="${lx}" y2="${ly}" class="guia-l"/><circle cx="${m.x}" cy="${m.y}" r="3.5" class="punto"/>` : '') +
        `<circle cx="${lx}" cy="${ly}" r="13" class="num"/><text x="${lx}" y="${ly + 5}" text-anchor="middle">${k + 1}</text>`;
      g.addEventListener('click', () => elegir(k)); svg.appendChild(g);
    });
    const pedir = () => {
      $('.contador').textContent = `${paso + 1} / ${e.marcas.length}`;
      $('.rot-pide').innerHTML = `Toca: <b>${esc(e.marcas[orden[paso]].nombre)}</b>`;
    };
    const elegir = k => {
      if (paso >= orden.length) return;
      const meta = orden[paso], g = $(`.marca[data-k="${k}"]`, svg), b = $(`.rot-b[data-k="${k}"]`);
      if (k === meta) {
        SFX.ok(); g.classList.add('ok'); b.classList.add('ok'); b.disabled = true;
        $('.estado').innerHTML = `${ico('correcto')} <b>${esc(e.marcas[k].nombre)}:</b> ${esc(e.marcas[k].info)}`;
        paso++;
        if (paso < orden.length) pedir();
        else {
          $('.rot-pide').textContent = '¡Esquema completo!';
          $('#fin').innerHTML = cierre(w, i, Math.max(10, 30 - err * 3), err ? `Completado con ${err} error(es).` : '¡Todas las estructuras a la primera!');
          enlazarSig(w, i); say(rnd(err ? V.conErrores : V.perfecto), 'attack');
        }
      } else if (!b.disabled) {
        SFX.mal(); err++; g.classList.add('mal'); setTimeout(() => g.classList.remove('mal'), 500);
        $('.estado').innerHTML = `${ico('incorrecto')} Esa es la marca ${k + 1}. Busca otra vez.`;
      }
    };
    $$('.rot-b').forEach(b => b.onclick = () => elegir(+b.dataset.k));
    pedir();
  }

  /* ───────── Laboratorio de circuito ─────────
     Simulador de serie / paralelo con ampolletas iguales (e.voltaje, e.resistencia por ampolleta).
     e.misiones: [{ texto, cumple(st), explica }]; st = { modo, n, cerrado, fundida, I, R, brillo }.
     Se completa al cumplir todas las misiones. */
  function circuito(w, i, e) {
    const V0 = e.voltaje || 12, r = e.resistencia || 6;
    const st = { modo: 'serie', n: 1, cerrado: false, fundida: -1 };
    const hechas = e.misiones.map(() => false);
    const num = x => (Math.round(x * 100) / 100).toString().replace('.', ',');
    const calcular = () => {
      const fun = st.fundida >= 0 && st.fundida < st.n;
      let I = 0, R = 0, brillo = Array(st.n).fill(0), Ib = Array(st.n).fill(0);
      if (st.modo === 'serie') {
        R = st.n * r;
        if (st.cerrado && !fun) { I = V0 / R; brillo = brillo.map(() => (I * I * r) / (V0 * V0 / r)); Ib = Ib.map(() => I); }
      } else {
        const sanas = [...Array(st.n).keys()].filter(k => k !== st.fundida);
        R = sanas.length ? r / sanas.length : Infinity;
        if (st.cerrado) sanas.forEach(k => { Ib[k] = V0 / r; brillo[k] = 1; });
        I = Ib.reduce((a, b) => a + b, 0);
      }
      return Object.assign(st, { I, R, brillo, Ib });
    };
    const dibujo = () => {
      const xs = [210, 285, 360].slice(0, st.n);
      const flujo = st.I > 0 ? 'flujo' : '';
      const sw = st.cerrado ? `<line x1="110" y1="40" x2="160" y2="40" class="cable ${flujo}"/>` : `<line x1="110" y1="40" x2="152" y2="16" class="cable"/>`;
      const foco = (x, y, k) => {
        const b = st.brillo[k], f = k === st.fundida;
        return `<g class="foco${f ? ' fundida' : ''}" data-k="${k}" role="button" tabindex="0" aria-label="Ampolleta ${k + 1}${f ? ' (fundida)' : ''}">
          <circle cx="${x}" cy="${y}" r="${12 + 22 * b}" class="halo" style="opacity:${0.55 * b}"/>
          <circle cx="${x}" cy="${y}" r="15" class="vidrio" style="fill:rgba(255,214,90,${0.12 + 0.88 * b})"/>
          ${f ? `<path d="M${x - 8} ${y - 8}l16 16M${x + 8} ${y - 8}l-16 16" class="x"/>` : `<path d="M${x - 6} ${y + 3}q6 -10 12 0" class="filamento"/>`}
          <text x="${x + 24}" y="${y - 20}" text-anchor="middle" class="rot num-foco">${k + 1}</text></g>`;
      };
      let cables = '', focos = '';
      if (st.modo === 'serie') {
        let x0 = 160;
        xs.forEach((x, k) => { cables += `<line x1="${x0}" y1="40" x2="${x - 15}" y2="40" class="cable ${flujo}"/>`; focos += foco(x, 40, k); x0 = x + 15; });
        cables += `<line x1="${x0}" y1="40" x2="400" y2="40" class="cable ${flujo}"/><line x1="400" y1="40" x2="400" y2="180" class="cable ${flujo}"/>`;
      } else {
        const xu = xs[xs.length - 1];
        cables += `<line x1="160" y1="40" x2="${xu}" y2="40" class="cable ${flujo}"/>`;
        xs.forEach((x, k) => {
          const on = st.Ib[k] > 0 ? 'flujo' : '';
          cables += `<line x1="${x}" y1="40" x2="${x}" y2="95" class="cable ${on}"/><line x1="${x}" y1="125" x2="${x}" y2="180" class="cable ${on}"/>`;
          focos += foco(x, 110, k);
        });
        cables += `<line x1="${xu}" y1="180" x2="400" y2="180" class="cable ${flujo}"/>`;
      }
      return `<svg viewBox="0 0 420 220" class="circ-svg" aria-label="Esquema del circuito">
        <line x1="40" y1="40" x2="110" y2="40" class="cable ${flujo}"/>${sw}
        <circle cx="110" cy="40" r="4" class="borne"/><circle cx="160" cy="40" r="4" class="borne"/>
        <text x="135" y="66" text-anchor="middle" class="rot">interruptor ${st.cerrado ? 'cerrado' : 'abierto'}</text>
        ${cables}
        <line x1="40" y1="180" x2="400" y2="180" class="cable ${flujo}"/>
        <line x1="40" y1="40" x2="40" y2="92" class="cable ${flujo}"/><line x1="40" y1="128" x2="40" y2="180" class="cable ${flujo}"/>
        <line x1="22" y1="94" x2="58" y2="94" class="pila-mas"/><line x1="30" y1="104" x2="50" y2="104" class="pila-menos"/>
        <line x1="22" y1="116" x2="58" y2="116" class="pila-mas"/><line x1="30" y1="126" x2="50" y2="126" class="pila-menos"/>
        <text x="70" y="114" class="rot">${V0} V</text>${focos}</svg>`;
    };
    const lectura = () => {
      const fun = st.fundida >= 0;
      const Rt = isFinite(st.R) ? num(st.R) + ' Ω' : '—';
      let calc;
      if (!st.cerrado) calc = 'Interruptor abierto: el circuito está <b>abierto</b> y no circula corriente (I = 0 A).';
      else if (st.I === 0) calc = 'Hay una ampolleta fundida en un circuito <b>en serie</b>: el camino se cortó y no circula corriente (I = 0 A).';
      else if (st.modo === 'serie') calc = `Serie: R total = ${st.n} × ${r} Ω = ${num(st.R)} Ω → I = V ÷ R = ${V0} ÷ ${num(st.R)} = <b>${num(st.I)} A</b>. Cada ampolleta recibe ${num(V0 / st.n)} V.`;
      else calc = `Paralelo: cada rama recibe los ${V0} V completos → I por ampolleta = ${V0} ÷ ${r} = ${num(V0 / r)} A; I total = <b>${num(st.I)} A</b>.${fun ? ' La rama fundida no conduce, pero las otras siguen encendidas.' : ''}`;
      const P = V0 * st.I;
      return `<div class="circ-datos"><span>Voltaje <b>${V0} V</b></span><span>Resistencia total <b>${Rt}</b></span><span>Corriente <b>${num(st.I)} A</b></span><span>Potencia total <b>${num(P)} W</b></span></div><p class="circ-calc">${calc}</p>`;
    };
    pintar(`${cabEtapa(w, i, e)}<p class="guia">${esc(e.instrucciones)}</p>
      <div class="circuito">
        <div class="circ-mesa"><div class="circ-dib"></div><div class="circ-lect" aria-live="polite"></div>
          <div class="circ-ctrl">
            <div class="seg" role="group" aria-label="Tipo de circuito"><button class="btn-chico" data-modo="serie">Serie</button><button class="btn-chico" data-modo="paralelo">Paralelo</button></div>
            <div class="seg" role="group" aria-label="Ampolletas"><button class="btn-chico" id="menos" aria-label="Quitar ampolleta">−</button><span class="cuenta"></span><button class="btn-chico" id="mas" aria-label="Agregar ampolleta">+</button></div>
            <button class="btn-chico" id="inter"></button>
          </div>
          <p class="guia chica">Toca una ampolleta para fundirla o repararla.</p>
        </div>
        <div class="circ-misiones"><h3>Misiones</h3><ol>${e.misiones.map((m, k) => `<li data-k="${k}"><span class="chk">☐</span><span>${esc(m.texto)}<small class="explica" hidden>${esc(m.explica)}</small></span></li>`).join('')}</ol></div>
      </div><div id="fin"></div>`);
    const act = () => {
      calcular();
      $('.circ-dib').innerHTML = dibujo(); $('.circ-lect').innerHTML = lectura();
      $$('[data-modo]').forEach(b => b.setAttribute('aria-pressed', b.dataset.modo === st.modo));
      $('.cuenta').textContent = `${st.n} ampolleta${st.n > 1 ? 's' : ''}`;
      $('#menos').disabled = st.n <= 1; $('#mas').disabled = st.n >= 3;
      $('#inter').innerHTML = `${ico('interruptor')} ${st.cerrado ? 'Abrir' : 'Cerrar'} interruptor`;
      $$('.foco').forEach(f => {
        const t = () => { const k = +f.dataset.k; st.fundida = st.fundida === k ? -1 : k; SFX.golpe(); act(); };
        f.onclick = t; f.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); t(); } };
      });
      e.misiones.forEach((m, k) => {
        if (hechas[k] || !m.cumple(st)) return;
        hechas[k] = true; SFX.ok();
        const li = $(`.circ-misiones li[data-k="${k}"]`); li.classList.add('ok'); $('.chk', li).textContent = '☑'; $('.explica', li).hidden = false;
        say(m.explica.length > 120 ? '¡Misión cumplida! Lee la explicación.' : m.explica, 'attack');
      });
      if (hechas.every(Boolean) && !$('#fin').innerHTML) {
        $('#fin').innerHTML = cierre(w, i, 40, '¡Todas las misiones del laboratorio cumplidas!'); enlazarSig(w, i);
      }
    };
    $$('[data-modo]').forEach(b => b.onclick = () => { SFX.clic(); st.modo = b.dataset.modo; act(); });
    $('#menos').onclick = () => { SFX.clic(); st.n--; if (st.fundida >= st.n) st.fundida = -1; act(); };
    $('#mas').onclick = () => { SFX.clic(); st.n++; act(); };
    $('#inter').onclick = () => { SFX.clic(); st.cerrado = !st.cerrado; act(); };
    act();
  }

  /* ───────── Jefe ───────── */
  function jefe(w, i, e) {
    const m = D.mundos[w], J = e.jefe, Q = e.preguntas, VID = D.vidasJefe;
    pintar(`${cabEtapa(w, i, e)}
      <section class="arena" style="background-image:url(${ARTE}salas/${J.sala}.jpg)">
        <div class="arena-luchador"><div class="spr s125" data-spr="zayler idle_der"></div></div>
        <div class="arena-luchador jefe-lado"><div class="spr s125 flip" data-spr="${J.sprite} idle"></div></div>
      </section>
      <div class="dialogo invitado"><div class="burbuja der"><b style="color:#F07A6A">${esc(J.nombre)}</b><p>${esc(J.entrada)}</p></div>
        <div class="spr s075 flip ambient" data-spr="${J.sprite} idle"></div></div>
      <div class="dialogo"><div class="spr s075 ambient" data-spr="kael idle"></div>
        <div class="burbuja"><b>Kael</b><p>${esc(J.kael)}</p></div></div>
      <ul class="reglas"><li>${Q.length} preguntas de alternativas, sin pistas, como en la prueba.</li>
        <li>Tienes ${VID} vidas: cada error cuesta una. Con ${VID} errores pierdes y puedes reintentar.</li>
        <li>Para ganar necesitas al menos ${Q.length - VID + 1} respuestas correctas.</li></ul>
      <div class="centro"><button class="btn grande" id="empezar">${ico('jefe')} ¡A la batalla!</button></div>`);
    $('#empezar').onclick = () => { SFX.nivel(); batalla(w, i, e); };
  }

  function batalla(w, i, e) {
    const m = D.mundos[w], J = e.jefe, Q = e.preguntas, VID = D.vidasJefe;
    let q = 0, vidas = VID, bien = 0; const fallos = [];
    pintar(`${cabEtapa(w, i, e)}
      <section class="arena" style="background-image:url(${ARTE}salas/${J.sala}.jpg)">
        <div class="hud">
          <div class="hud-lado"><span class="hud-nombre">${esc(P().nick)}</span><span class="vidas" aria-label="Vidas"></span></div>
          <div class="hud-lado der"><span class="hud-nombre">${esc(J.nombre)}</span><span class="hp"><span></span></span></div>
        </div>
        <div class="arena-luchador"><div class="spr s125" id="heroe"></div></div>
        <div class="arena-luchador jefe-lado"><p class="globo" hidden></p><div class="spr s125 flip" id="villano"></div></div>
      </section>
      <div class="pregunta" aria-live="polite"></div>`);
    const globo = (txt) => { const g = $('.globo'); if (!g) return; g.textContent = txt; g.hidden = false; clearTimeout(globo.t); globo.t = setTimeout(() => { const x = $('.globo'); if (x) x.hidden = true; }, 4700); }; // 3,2 s + 1,5 s
    const heroe = $('#heroe'), villano = $('#villano');
    anim(heroe, 'zayler', 'idle_der'); anim(villano, J.sprite, 'idle');
    const hud = () => {
      if (!$('.vidas')) return; // la pantalla ya cambió
      $('.vidas').innerHTML = Array.from({ length: VID }, (_, k) => `<img src="${ARTE}iconos/vitalidad.png" alt="" class="${k < vidas ? '' : 'perdida'}">`).join('') + `<span class="sr">${vidas} de ${VID}</span>`;
      $('.hp span').style.width = `${Math.round((Q.length - bien) / Q.length * 100)}%`;
    };
    const mostrar = () => {
      hud();
      const p = Q[q];
      $('.pregunta').innerHTML = `<p class="contador">Pregunta ${q + 1} de ${Q.length}</p><h3>${esc(p.q)}</h3>
        <div class="opciones">${p.o.map((o, k) => `<button class="opcion" data-k="${k}"><span class="letra">${L[k]}</span><span>${esc(o)}</span></button>`).join('')}</div>
        <div class="feedback"></div>`;
      $$('.opcion').forEach(b => b.onclick = () => responder(+b.dataset.k));
    };
    const responder = k => {
      const p = Q[q], ok = k === p.c; let burla = '';
      $$('.opcion').forEach(b => { b.disabled = true; const x = +b.dataset.k; if (x === p.c) b.classList.add('ok'); else if (x === k) b.classList.add('mal'); });
      if (ok) {
        bien++; SFX.ok(); anim(heroe, 'zayler', 'attack_der', { once: true });
        setTimeout(() => { SFX.golpe(); anim(villano, J.sprite, 'hit', { once: true }); hud(); }, 380);
      } else {
        vidas--; fallos.push({ p, k }); SFX.mal(); anim(villano, J.sprite, 'attack', { once: true }); burla = rnd(J.burlas); globo(burla);
        setTimeout(() => { SFX.golpe(); anim(heroe, 'zayler', 'hit_der', { once: true }); hud(); }, 420);
      }
      const ultimo = q === Q.length - 1 || vidas === 0;
      $('.feedback').innerHTML = `<div class="fb ${ok ? 'fb-ok' : 'fb-mal'}"><b>${ok ? `${ico('correcto')} ¡Correcto!` : `${ico('incorrecto')} La correcta era la ${L[p.c]}.`}</b> ${esc(p.por)}</div>
        ${burla ? `<p class="kael-dice jefe-dice"><b>${esc(J.nombre)}:</b> «${esc(burla)}»</p>` : ''}
        <p class="kael-dice"><b>Kael:</b> ${esc(rnd(ok ? V.bien : V.mal))}</p>
        <div class="centro"><button class="btn" id="cont">${ultimo ? 'Ver resultado' : 'Siguiente pregunta ▶'}</button></div>`;
      $('#cont').focus({ preventScroll: true });
      $('.feedback').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      $('#cont').onclick = () => { SFX.clic(); if (vidas === 0) return final(false); q++; if (q < Q.length) mostrar(); else final(true); };
    };
    const final = gano => {
      const pct = Math.round(bien / Q.length * 100), resp = gano ? Q.length : q + 1;
      const rep = fallos.length ? `<details class="repaso" open><summary>Repasa tus errores (${fallos.length})</summary>
        ${fallos.map(f => `<div class="rep"><p><b>${esc(f.p.q)}</b></p><p>Respondiste: ${L[f.k]}) ${esc(f.p.o[f.k])}</p><p class="rep-ok">Correcta: ${L[f.p.c]}) ${esc(f.p.o[f.p.c])}</p><p class="rep-por">${esc(f.p.por)}</p></div>`).join('')}</details>` : '';
      let txt;
      if (gano) {
        SFX.victoria(); anim(villano, J.sprite, 'death', { once: true, hold: true }); anim(heroe, 'zayler', 'victory');
        const prev = P().jefes[m.id] || { mejor: 0 };
        P().jefes[m.id] = { ganado: true, mejor: Math.max(prev.mejor || 0, pct) };
        const g = completar(m, i, 50 + bien * 10); registrarPortal();
        const inv = m.invitado;
        txt = `<h3>${ico('trofeo')} ¡${esc(J.nombre)} derrotado!</h3><p class="res-xp">+${g} XP</p><p>${bien} de ${Q.length} correctas (${pct} %).</p>
          <div class="dialogo invitado"><div class="burbuja der"><b style="color:${inv.color}">${esc(inv.nombre)}</b><p>${esc(inv.victoria)}</p></div>
          <div class="spr s075 flip" id="inv-fin"></div></div>`;
        say(w === D.mundos.length - 1 ? `¡${J.nombre} cayó! Bien jugado, ${P().nick}.` : `¡Jefe derrotado, ${P().nick}! El mundo ${w + 2} está abierto.`, 'attack');
      } else {
        SFX.derrota(); anim(heroe, 'zayler', 'death_der', { once: true, hold: true }); anim(villano, J.sprite, 'attack', { once: true });
        P().xp += bien * 5; guardar();
        txt = `<h3>${ico('derrota')} Te quedaste sin vidas</h3><p>Llegaste a la pregunta ${resp} de ${Q.length} con ${bien} correctas. Repasa tus errores y vuelve a intentarlo: las preguntas son las mismas.</p>`;
        say(rnd(V.derrota), 'hit');
      }
      $('.pregunta').innerHTML = `<div class="resultado">${txt}
        <div class="fila-btn">${gano ? (w + 1 < D.mundos.length ? `<button class="btn" data-ir="mundo" data-arg="${w + 1}">Ir al mundo ${w + 2} ▶</button>` : `<button class="btn" data-ir="final">${ico('trofeo')} Ver diploma</button>`) : `<button class="btn" id="otra">↻ Reintentar</button>`}
        <button class="btn sec-btn" id="ap">${ico('apuntes')} Apuntes</button>
        <button class="btn sec-btn" data-ir="mundo" data-arg="${w}">Volver al mundo</button></div></div>${rep}`;
      $$('[data-ir]', $('.pregunta')).forEach(x => x.onclick = () => { SFX.clic(); IR[x.dataset.ir](x.dataset.arg); });
      const o = $('#otra'); if (o) o.onclick = () => { SFX.nivel(); batalla(w, i, e); };
      $('#ap').onclick = () => apuntes(m);
      const fi = $('#inv-fin'); if (fi) anim(fi, m.invitado.who, m.invitado.who === 'zayler' ? 'victory' : 'attack', { once: true });
      const vx = $('.barra .xp'); if (vx) vx.innerHTML = `<img src="${ARTE}iconos/orbes_del_alba.png" alt="">${P().xp} XP`;
    };
    mostrar();
  }

  /* ───────── Diploma ───────── */
  IR.final = function () {
    const p = P();
    const filas = D.mundos.map(m => `<tr><td>${esc(m.nombre)}</td><td>${esc(m.tema)}</td><td>${(p.jefes[m.id] || {}).mejor || 0} %</td></tr>`).join('');
    pintar(`${barra(`<button class="btn-chico" data-ir="mapa">${ico('mapa')} Mapa</button>`)}
      <section class="diploma">
        <div class="diploma-heroes"><div class="spr s1" data-spr="renn idle"></div><div class="spr s1" data-spr="zayler victory"></div><div class="spr s1 flip" data-spr="kael idle"></div><div class="spr s1 flip" data-spr="karrgh idle"></div></div>
        <p class="etiqueta">Diploma</p>
        <h2>${esc((D.diploma || '{nick} completó la aventura').replace('{nick}', p.nick))}</h2>
        <p>Completaste los tres mundos de ${esc(D.titulo)} con ${p.xp} XP.</p>
        <div class="dialogo"><div class="burbuja"><b>Kael</b><p>${esc(V.diploma)}</p></div></div>
        <table class="tabla"><tr><th>Mundo</th><th>Tema</th><th>Mejor batalla</th></tr>${filas}</table>
        <p class="guia">Antes de la prueba: repite los jefes en que sacaste menos de 90 % y relee los apuntes de cada mundo.</p>
      </section>`);
    SFX.victoria();
  };

  /* ───────── Arranque ───────── */
  document.body.insertAdjacentHTML('beforeend', `<div id="aviso" class="aviso" role="status" aria-live="polite"><div class="spr s075" data-spr="kael idle"></div><p class="aviso-txt"></p></div>`);
  activarSprites(document.getElementById('aviso'));
  document.getElementById('aviso').onclick = () => document.getElementById('aviso').classList.remove('ver');
  IR.inicio(); // siempre da la bienvenida y pregunta quién juega esta vez
})();
