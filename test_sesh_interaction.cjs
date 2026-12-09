const assert=require('node:assert/strict');
const fs=require('node:fs');
const source=fs.readFileSync('sesh.js','utf8');
function fixture(fail=false,initial={}){
 const nodes=new Map(), levels=[0,1,2].map(i=>({dataset:{level:String(i)},setAttribute(k,v){this[k]=v}}));
 function element(){return {children:[],textContent:'',hidden:false,append(x){this.children.push(x)},replaceChildren(){this.children=[]},focus(){this.focused=true}}}
 const document={getElementById(id){if(!nodes.has(id))nodes.set(id,element());return nodes.get(id)},createElement:element,querySelectorAll(){return levels}};
 let stored=JSON.stringify(initial);
 const localStorage={getItem(){if(fail)throw Error('blocked');return stored},setItem(k,v){if(fail)throw Error('blocked');stored=v}};
 new Function('document','localStorage',source)(document,localStorage);
 return {get:id=>document.getElementById(id),levels,read:()=>JSON.parse(stored)};
}
const a=fixture();
assert.equal(a.get('sesh-step').textContent,'1 de 4');
a.get('sesh-options').children[0].onclick();
assert.equal(a.read().e1.streak,1);
assert.equal(a.get('sesh-next').hidden,false);
a.get('sesh-options').children[0].onclick();
assert.equal(a.read().e1.attempts,1);
a.get('sesh-next').onclick();
assert.equal(a.get('sesh-step').textContent,'2 de 4');
a.get('sesh-options').children[0].onclick();
assert.equal(a.read().e2.streak,0);
a.get('sesh-review').onclick();
assert.equal(a.get('sesh-step').textContent,'1 de 1');
assert.match(a.get('sesh-question').textContent,/visualmente/);
const b=fixture(false,a.read());
assert.match(b.get('sesh-progress').textContent,/1 de 12/);
b.levels[2].onclick();
assert.equal(b.levels[2]['aria-pressed'],'true');
assert.match(b.get('sesh-question').textContent,/unilítero/);
const c=fixture(true);
c.get('sesh-options').children[0].onclick();
assert.match(c.get('sesh-storage').textContent,/solo durante esta sesión/);
assert.match(c.get('sesh-progress').textContent,/1 de 12/);
console.log('PASS: 13 SESH interaction assertions (DOM fixture)');
