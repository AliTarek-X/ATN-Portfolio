// Exercise the actual routing function with a small, deterministic DOM fixture.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const script = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
const routing = script.slice(script.indexOf('const routes='), script.indexOf('const list ='));
const pages = ['home', 'profile', 'engineering', 'digital', 'contact'];
let scrolled = null;
const elements = new Map();
const make = id => {
 const attributes = {};
 return {
  id, hidden: false, dataset: {nav: id}, classList: {toggle(){},add(){},remove(){}},
  setAttribute(name,val){attributes[name]=val}, removeAttribute(name){delete attributes[name]},
  attributes, pause(){}, scrollIntoView(){scrolled=id}
 };
};
for(const id of pages) elements.set(id, make(id));
for(const id of ['recitation-audio','career-journey','engineering-perspective','insights','case-studies','projects','smart-home','litardha','litardha-showcase']) elements.set(id, make(id));
const nav=pages.map(make);
const ctx=vm.createContext({
 location:{hash:''},window:{scrollTo(){scrolled='top'}},reduce:true,scenes:[],scheduleScenes(){},
 requestAnimationFrame:fn=>fn(),
 document:{body:{dataset:{}},getElementById:id=>elements.get(id),querySelectorAll:s=>s==='[data-nav]'?nav:[]}
});
vm.runInContext(routing,ctx);
for(const [hash,page,anchor] of [
 ['', 'home','top'],['#profile','profile','top'],['#career-journey','profile','career-journey'],
 ['#engineering-perspective','profile','engineering-perspective'],['#insights','profile','insights'],
 ['#case-studies','engineering','case-studies'],['#projects','engineering','projects'],
 ['#smart-home','engineering','smart-home'],['#digital','digital','top'],['#litardha','digital','litardha'],['#litardha-showcase','digital','litardha-showcase'],['#midad','digital','litardha'],['#midad-showcase','digital','litardha-showcase'],['#contact','contact','top'],
 ['#unrecognized','home','top']
]){
 ctx.location.hash=hash;vm.runInContext('route(true)',ctx);
 assert.equal(ctx.document.body.dataset.view,page,hash);
 assert.equal(scrolled,anchor,hash);
 for(const id of pages)assert.equal(elements.get(id).hidden,id!==page,hash+id);
 assert.equal(nav.find(e=>e.dataset.nav===page).attributes['aria-current'],'page');
}
console.log('PASS: all five views, new profile deep links, existing routes, fallback and active navigation');
