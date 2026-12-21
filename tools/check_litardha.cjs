// Dependency-free checks for bilingual identity, gallery content and both shared audio controls.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const read = name => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');
const html = read('index.html');
const stage = html.slice(html.indexOf('<article class="product litardha"'),html.indexOf('<section class="digital-approach'));
assert(stage.includes('﴿وَعَجِلْتُ إِلَيْكَ رَبِّ لِتَرْضَىٰ﴾'));
assert(!/midad|مِ?داد/i.test(html));
for (const theme of ['emerald','ivory','moonlight']) {
 const src='litardha-'+theme+'.webp';
 assert(stage.includes('src="'+src+'"'));
 assert(stage.includes('href="'+src+'"'));
 const bytes=fs.readFileSync(path.join(__dirname,'..',src));
 assert.equal(bytes.toString('ascii',0,4),'RIFF');
 assert.equal(bytes.toString('ascii',8,12),'WEBP');
}
const input = ['LITARDHA','VISUAL IDENTITY','Ta-Ha · 20:84','Emerald','Ivory','Moonlight',
 'Qarar ERP and LITARDHA',
 'Qarar focuses on business operations. LITARDHA brings Quran reading, listening and Islamic reference material into one mobile app.',
 'LITARDHA is an Arabic-first Islamic app for reading and listening to the Quran, finding Islamic reference material and keeping up with daily remembrance.'];
const nodes = input.map(nodeValue=>({nodeValue,parentElement:{closest(){return false}}}));
const attr=['LITARDHA visual themes','View the emerald visual identity at full size','View the ivory visual identity at full size','View the moonlight visual identity at full size','LITARDHA emerald visual identity, Quran reading and recitation interfaces','LITARDHA warm ivory Quran dashboard','LITARDHA midnight Quran dashboard'].map(value=>({
 value,getAttribute(k){return k==='aria-label'?this.value:null},setAttribute(k,v){this.value=v}
}));
let storage = {};
const doc = {documentElement:{},body:{},title:'Portfolio',createTreeWalker(){let n=0;return {nextNode(){this.currentNode=nodes[n++];return !!this.currentNode}}},
 querySelectorAll(sel){return sel==='[aria-label],[alt]'?attr:[]},dispatchEvent(){}};
const ctx=vm.createContext({document:doc,NodeFilter:{SHOW_TEXT:4},window:{},localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v},CustomEvent:function(){}});
vm.runInContext(read('i18n.js'),ctx);
const i18n=ctx.window.siteI18n;
assert.equal(i18n.language,'en');
i18n.setLanguage('ar');
assert.equal(doc.documentElement.dir,'rtl');
assert.equal(nodes[0].nodeValue,'لِتَرْضَىٰ');
for(let n=0;n<nodes.length;n++){assert.notEqual(nodes[n].nodeValue,input[n]);assert(/[\u0600-\u06ff]/.test(nodes[n].nodeValue))}
for(const a of attr)assert(/[\u0600-\u06ff]/.test(a.value));
assert.equal(storage['atn.language'],'ar');
i18n.setLanguage('en');
assert.deepEqual(nodes.map(n=>n.nodeValue),input);
assert.equal(doc.documentElement.dir,'ltr');

function el(){return {events:{},attrs:{},textContent:'',style:{setProperty(k,v){this[k]=v}},classList:{toggle(k,v){this[k]=v}},addEventListener(k,f){this.events[k]=f},setAttribute(k,v){this.attrs[k]=v}}}
const elements = Object.fromEntries(['recitation-audio','audio-toggle','audio-seek','play-icon','audio-status','litardha-stage-play','stage-time','litardha-showcase','stage-current','audio-current','audio-duration','litardha-stage-status'].map(id=>[id,el()]));
const audio=elements['recitation-audio'];
Object.assign(audio,{paused:true,ended:false,duration:80,currentTime:0,async play(){this.paused=false;this.events.play()},pause(){this.paused=true;this.events.pause()}});
const recitation=el();
const audioCtx=vm.createContext({document:{getElementById:id=>elements[id],querySelector:()=>recitation},tr:x=>i18n.t(x)});
const app=read('app.js');
vm.runInContext(app.slice(app.indexOf("const audio=document"),app.indexOf("if(!reduce&&'IntersectionObserver'")),audioCtx);
(async()=>{
 await elements['litardha-stage-play'].events.click();
 assert.equal(elements['play-icon'].textContent,'Ⅱ');
 assert.equal(elements['litardha-stage-play'].textContent,'Ⅱ');
 assert.equal(elements['litardha-showcase'].classList['is-playing'],true);
 audio.events.loadedmetadata();
 audio.currentTime=20;audio.events.timeupdate();
 assert.equal(elements['stage-current'].textContent,'0:20');
 assert.equal(elements['audio-current'].textContent,'0:20');
 assert.equal(elements['litardha-showcase'].style['--play-progress'],'25%');
 elements['audio-seek'].value=50;elements['audio-seek'].events.input();
 assert.equal(audio.currentTime,40);
 await elements['audio-toggle'].events.click();
 assert.equal(audio.paused,true);
 assert.equal(elements['litardha-stage-play'].textContent,'▶');
 i18n.setLanguage('ar');
 audio.events.error();
 assert.equal(elements['audio-status'].textContent,elements['litardha-stage-status'].textContent);
 assert.equal(elements['litardha-stage-status'].hidden,false);
 assert(/[\u0600-\u06ff]/.test(elements['litardha-stage-status'].textContent));
 console.log('PASS: three image assets, Quran verse, bilingual content, shared play/pause, progress, seek and localized error feedback');
})().catch(err=>{console.error(err);process.exitCode=1});
