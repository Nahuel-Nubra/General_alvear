const assert=require('node:assert/strict');
const fs=require('node:fs');
const source=fs.readFileSync('sesh.js','utf8');
const helper=source.match(/function nextRecord\(old,ok,now\)\{.*\}/)[0];
const next=new Function(helper+';return nextRecord')();
const now=123,day=86400000;let r={attempts:0,streak:0};
for(const n of [1,2,4,8,14,14]){r=next(r,true,now);assert.equal(r.due,now+n*day)}
r=next(r,false,now);assert.deepEqual(r,{attempts:7,streak:0,due:now});
const max=Number.MAX_SAFE_INTEGER-1;assert.deepEqual(next({attempts:max,streak:max},true,now),{attempts:max,streak:max,due:now+14*day});
console.log('PASS: 8 review scheduling cases');
