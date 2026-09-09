/* ══════════════════════════════════════════════════════════
   UNIVERSIDAD-MANIFEST.JS — Índice de guías universitarias
   Portal separado del de guías escolares (ver universidad/index.html
   y DOCUMENTACION_PROYECTO.md §2 bis). Mismo esquema de entrada que
   shared/guides-manifest.js, pero con rutas relativas a
   universidad/index.html (no a la raíz del sitio).

   Agregar un ramo nuevo = agregar su ícono/color en universidad/index.html
   (array COURSES) + agregar aquí las guías de ese ramo con
   subject:'<clave-del-ramo>'.
   ══════════════════════════════════════════════════════════ */

const UNIVERSIDAD_MANIFEST = [
  {
    id: 'isw-g1-ciclos-de-vida-software',
    subject: 'ingenieria-software',
    title: 'Ciclos de vida de un Proyecto de Software',
    genre: null,
    track: 'unidad',
    unit: 'Unidad 1 (Módulo 2)',
    file: 'ingenieria-software/guia1-ciclos-de-vida/index.html',
    minutes: 88
  },
  {
    id: 'isw-g2-examen-ciclos-de-vida',
    subject: 'ingenieria-software',
    title: 'Examen de práctica: Ciclos de vida (40 preguntas)',
    genre: null,
    track: 'unidad',
    unit: 'Unidad 1 (Módulo 2) · Examen',
    file: 'ingenieria-software/guia2-examen-ciclos-de-vida/index.html',
    minutes: 63
  },
  {
    id: 'isw-g3-pauta-ciclos-de-vida',
    subject: 'ingenieria-software',
    title: 'Pauta del examen: Ciclos de vida (40 preguntas)',
    genre: null,
    track: 'unidad',
    unit: 'Unidad 1 (Módulo 2) · Pauta',
    file: 'ingenieria-software/guia3-pauta-ciclos-de-vida/index.html',
    minutes: 53
  },
  {
    id: 'isw-g4-patrones-diseno',
    subject: 'ingenieria-software',
    title: 'Los 23 patrones de diseño (GoF)',
    genre: null,
    track: 'unidad',
    unit: 'Unidad 2 (Módulo 1)',
    file: 'ingenieria-software/guia4-patrones-diseno/index.html',
    minutes: 142
  }
];
