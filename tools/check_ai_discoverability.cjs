// Unit-level tests with a minimal DOM double; not a full browser or visual test.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const app=read('app.js');
const projectCode=app.slice(app.indexOf('const list ='),app.indexOf('const tabs='));
function make(tag='div'){
 const classes=new Set(),attrs={},events={};
 return {tag,children:[],dataset:{},attrs,events,textContent:'',classList:{
 add(x){classes.add(x)},contains(x){return classes.has(x)},toggle(x,on){if(on===undefined)on=!classes.has(x);on?classes.add(x):classes.delete(x)}},
 append(...xs){this.children.push(...xs)},replaceChildren(...xs){this.children=xs},setAttribute(k,v){attrs[k]=v},addEventListener(k,f){events[k]=f},focus(){},click(){events.click?.({stopPropagation(){}})}};
}
function walk(e,p){return [ ...(p(e)?[e]:[]),...e.children.flatMap(x=>walk(x,p)) ] }
const routeFiles={'home':'index.html','profile':'profile.html','engineering':'engineering.html','digital':'digital.html','tools':'tools.html','contact':'contact.html'};
for(const locale of ['en','ar']){
 const prefix=locale==='ar'?'ar/':'',location=new URL('https://alitarek-x.github.io/ATN-Portfolio/'+prefix+'engineering.html');
 const idMap={'project-list':make(),'project-count':make(),'sector-filter':make(),'atn-person-schema':make('script')};
 const filters=['all','sa','eg'].map(region=>{const e=make('button');e.dataset.region=region;return e});
 const document={title:'',body:{dataset:{view:'engineering'}},documentElement:{dataset:{effects:'reduced'}},getElementById:id=>idMap[id],querySelectorAll:s=>s==='.filter'?filters:[],querySelector:()=>null,createTreeWalker:()=>({nextNode:()=>false}),createElement:make,dispatchEvent(){}};
 const ctx=vm.createContext({document,NodeFilter:{SHOW_TEXT:4},location,URL,window:{},localStorage:{setItem(){}},CustomEvent:function(){},Event:function(){},matchMedia:()=>({matches:true})});
 for(const file of ['release19-text.js','release18-data.js','i18n.js','portfolio-data.js','personal-seo.js'])vm.runInContext(read(file),ctx);
 vm.runInContext('const tr=value=>window.siteI18n.t(value);'+projectCode,ctx);
 const list=idMap['project-list'];
 const ids=()=>list.children.map(x=>x.id);
 const expected=Array.from({length:14},(_,i)=>'project-entry-'+(i+1));
 assert.deepEqual(ids(),expected);
 const names=list.children.map(card=>walk(card,x=>x.tag==='h3')[0].textContent);
 const staticSchema=(file)=>JSON.parse(read(prefix+file).match(/<script type="application\/ld\+json" id="atn-person-schema">(.*?)<\/script>/s)[1]);
 for(const [page,file] of Object.entries(routeFiles)){
  document.body.dataset.view=page;
  ctx.window.atnSeo.apply(page);
  assert.deepEqual(JSON.parse(idMap['atn-person-schema'].textContent),staticSchema(file),locale+' '+file);
 }
 const engineering=staticSchema('engineering.html');
 assert.deepEqual(names,engineering.mainEntity.itemListElement.map(x=>x.item.name));
 filters[1].click();assert.equal(ids().length,10);assert(ids().every(x=>expected.includes(x)));
 filters[2].click();assert.equal(ids().length,4);assert(ids().every(x=>expected.includes(x)));
 filters[0].click();assert.deepEqual(ids(),expected);
 const selector=idMap['sector-filter'];selector.value='Residential';selector.events.change();assert(ids().length>0 && ids().length<14);
 selector.value='all';selector.events.change();assert.deepEqual(ids(),expected);
 const card=list.children[0];card.events.keydown({target:card,key:'Enter',preventDefault(){}});assert.equal(card.attrs['aria-expanded'],'true');
 let opened;ctx.window.atnOpenCase=(idx)=>opened=idx;
 walk(card,x=>x.className==='project-read')[0].click();assert.equal(opened,0);
 card.events.keydown({target:card,key:'Escape'});assert.equal(card.attrs['aria-expanded'],'false');
 let dest; location.assign=href=>dest=href;
 ctx.window.atnSeo.switchLanguage(locale==='ar'?'en':'ar');
 assert.equal(dest,'https://alitarek-x.github.io/ATN-Portfolio/'+(locale==='ar'?'':'ar/')+'engineering.html');
 console.log('PASS',locale,': 6 runtime schemas match static JSON-LD; 14 stable project IDs, 10/4 region filters, industry filter, keyboard, case callback, language URL');
}
