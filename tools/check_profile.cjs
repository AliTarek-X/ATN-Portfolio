const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const script=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
const routing=script.slice(script.indexOf('const routes='),script.indexOf('const list ='));
const core=['home','profile','engineering','digital','contact'],nested=['smart-home','eng-lab','tools','commercial','vendors','credentials'];
const pages=[...core,...nested.map(i=>'view-'+i)],elements=new Map();let scrolled;
const make=id=>({id,hidden:false,dataset:{nav:id},classList:{toggle(){},add(){},remove(){}},attrs:{},setAttribute(k,v){this.attrs[k]=v},removeAttribute(k){delete this.attrs[k]},getAttribute(){return null},pause(){},scrollIntoView(){scrolled=id}});
for(const id of [...pages,'recitation-audio','career-journey','engineering-perspective','insights','projects','case-studies','showcase','litardha','litardha-showcase'])elements.set(id,make(id));
const nav=[...core,'tools'].map(make);let URLstate=new URL('https://example.com/ATN-Portfolio/');
const context={URL,location:URLstate,history:{state:null,replaceState(_,__,href){URLstate.href=href}},window:{scrollTo(){scrolled='top'},addEventListener(){}},reduce:true,scenes:[],scheduleScenes(){},requestAnimationFrame:f=>f(),CustomEvent:function(){},document:{body:{dataset:{}},documentElement:{classList:{remove(){}}},getElementById:id=>elements.get(id),querySelector:()=>null,querySelectorAll:()=>nav,addEventListener(){},dispatchEvent(){}}};
const ctx=vm.createContext(context);vm.runInContext(routing,ctx);
for(const [url,page,anchor]of [
 ['index.html','home','top'],['profile.html','profile','top'],['index.html#career-journey','profile','career-journey'],['index.html#case-studies','engineering','case-studies'],['projects.html','engineering','projects'],['index.html#smart-home','smart-home','top'],['eng-lab.html#showcase','eng-lab','showcase'],['tools.html','tools','top'],['tool-poe.html','tools','top'],['index.html#tool-cctv','tools','top'],['commercial.html','commercial','top'],['credentials.html','credentials','top'],['index.html#midad','digital','litardha'],['contact.html','contact','top'],['index.html#missing','home','top']
]){
 URLstate.href='https://example.com/ATN-Portfolio/'+url;vm.runInContext('route(true)',ctx);
 assert.equal(ctx.document.body.dataset.view,page,url);assert.equal(scrolled,anchor,url);
 for(const id of pages)assert.equal(elements.get(id).hidden,id!==(nested.includes(page)?'view-'+page:page),url+id);
 assert.equal(nav.find(e=>e.dataset.nav===(page==='tools'?'tools':nested.includes(page)?'engineering':page)).attrs['aria-current'],'page',url);
 if(page==='tools'&&url.includes('tool-'))assert.match(URLstate.pathname,/tools\.html$/);
}
console.log('PASS: independent URL routes, active navigation, legacy aliases and tool deep links');
