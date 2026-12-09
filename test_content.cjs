const assert=require('node:assert/strict');
const fs=require('node:fs');
const source=fs.readFileSync('sesh.js','utf8');
const start=source.indexOf('const refs='), end=source.indexOf('const all=');
assert.ok(start>=0 && end>start);
const {refs,levels}=new Function(source.slice(start,end)+';return {refs,levels}')();
assert.equal(levels.length,3);
const ids=new Set();
for(const level of levels){
  assert.equal(level.items.length,4);
  for(const q of level.items){
    assert.equal(q.length,8);
    assert.ok(!ids.has(q[0])); ids.add(q[0]);
    assert.ok(q[3].trim() && q[6].trim());
    assert.equal(q[4].length,3);
    assert.equal(new Set(q[4]).size,3);
    assert.ok(Number.isInteger(q[5]) && q[5]>=0 && q[5]<q[4].length);
    assert.ok(Object.hasOwn(refs,q[7]));
    assert.ok(refs[q[7]][1].startsWith('https://'));
    assert.ok(!q[1] || q[2].trim());
  }
}
assert.equal(ids.size,12);
console.log('PASS: estructura de 3 niveles y 12 ejercicios SESH');
