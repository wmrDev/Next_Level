# NextLevel — Guías de Estudio

Sitio estático (HTML/CSS/JS sin build) publicado con GitHub Pages desde `main`.
Repositorio: https://github.com/wmrDev/Next_Level · Sitio: https://wmrdev.github.io/Next_Level/

**Antes de crear o modificar una guía, lee `DOCUMENTACION_PROYECTO.md`** (estructura, motor y convenciones de §8).

## Reglas de trabajo
- Pedir confirmación antes de cada `git commit` / `git push`, resumiendo qué se incluye.
- Responder y escribir contenido en español, sin voseo.
- Dos portales: colegio (`index.html` + `shared/guides-manifest.js`) y universidad (`universidad/index.html` + `shared/universidad-manifest.js`).
- Guía nueva = carpeta con `index.html` + `data.js` y su entrada en el manifest del portal (subir su `?v=N`).
- Si cambia `shared/engine.css` o `engine.js`, subir su `?v=N` en todos los `index.html` de guías.
- Guías-juego (sección «Guías Gaming», `formato: 'gaming'` en el manifest): carpeta con `index.html` + `contenido.js` + `INVESTIGACION.md`, sobre el motor de `shared/gaming/` (§6.9). Si cambia `shared/gaming/motor.js` o `motor.css`, subir su `?v=N` en todas las guías-juego. Lenguaje limpio, Kael narra, solo arte propio.
- Verificar en el navegador con un servidor local (`python -m http.server`), no con `file://`.
- No incluir en commits las capturas de pantalla sueltas de la raíz.

## Preguntas de alternativas (contenido nuevo)
- La respuesta correcta no puede ser la opción más larga ni empatar como la más larga.
- Correctas repartidas de forma pareja entre A/B/C/D, sin rachas de 3 letras iguales.
