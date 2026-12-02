// Verifica las reglas de §8 (DOCUMENTACION_PROYECTO.md) sobre las preguntas de contenido.js:
// reparto A/B/C/D, rachas de 3 letras iguales y que la correcta no sea (ni empate como) la más larga.
// Uso: node shared/gaming/herramientas/verificar_preguntas.js <carpeta de la guía>
//   ej.: node shared/gaming/herramientas/verificar_preguntas.js historia/repaso-ilustracion-revoluciones
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = process.argv[2];
if (!dir) { console.log('Indica la carpeta de la guía (la que tiene contenido.js).'); process.exit(2); }
const src = fs.readFileSync(path.join(dir, 'contenido.js'), 'utf8');
const ctx = {}; vm.createContext(ctx); vm.runInContext(src + '\nthis.JUEGO = JUEGO;', ctx);
const L = 'ABCD', seq = [], cuenta = { A: 0, B: 0, C: 0, D: 0 }; let fallas = 0;
for (const m of ctx.JUEGO.mundos) for (const e of m.etapas) if (e.tipo === 'jefe') {
  e.preguntas.forEach((p, i) => {
    const letra = L[p.c]; seq.push(letra); cuenta[letra]++;
    const largos = p.o.map(o => o.length), max = Math.max(...largos);
    if (largos[p.c] === max) { fallas++; console.log(`✗ ${m.id} P${i + 1}: la correcta (${letra}, ${largos[p.c]}) es la más larga o empata [${largos}]`); }
    if (p.o.length !== 4) { fallas++; console.log(`✗ ${m.id} P${i + 1}: no tiene 4 opciones`); }
  });
}
let racha = 1, maxRacha = 1;
for (let i = 1; i < seq.length; i++) { racha = seq[i] === seq[i - 1] ? racha + 1 : 1; maxRacha = Math.max(maxRacha, racha); }
if (maxRacha >= 3) { fallas++; console.log('✗ Hay una racha de', maxRacha, 'letras iguales'); }
console.log('Secuencia:', seq.join(''));
console.log('Reparto:', JSON.stringify(cuenta), '· racha máxima:', maxRacha);
console.log(fallas ? `${fallas} falla(s)` : 'OK: todas las reglas se cumplen');
process.exit(fallas ? 1 : 0);
