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
  // Aún no hay guías construidas para Ingeniería de Software.
  // Ejemplo de entrada futura:
  // {
  //   id: 'isw-g1-nombre-de-la-guia',
  //   subject: 'ingenieria-software',
  //   title: 'Nombre de la guía',
  //   genre: null,
  //   track: 'unidad',
  //   unit: 'Unidad 1',
  //   file: 'ingenieria-software/guia1-nombre/index.html',
  //   minutes: 45
  // }
];
