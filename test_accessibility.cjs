const assert = require('node:assert/strict');
const fs = require('node:fs');
const html = fs.readFileSync('index.html','utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(new Set(ids).size, ids.length, 'IDs duplicados');
for(const m of html.matchAll(/\b(?:for|aria-labelledby|aria-describedby)="([^"]+)"/g))
  for(const id of m[1].split(/\s+/)) assert.ok(ids.includes(id), 'Referencia inexistente: '+id);
for(const m of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(m[1]), 'Ancla inexistente');
assert.ok(/<html lang="es-AR">/.test(html));
assert.ok(/<main id="contenido" tabindex="-1">/.test(html));
console.log('PASS: integridad estática de accesibilidad');
