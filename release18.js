/* V18: accessible case detail, portfolio search, and engineering intelligence. */
(()=>{
'use strict';
const doc=document.documentElement,t=k=>window.siteI18n.t(k),ar=()=>window.siteI18n.language==='ar';
const $=id=>document.getElementById(id);
const search=$('portfolio-search'),caseDialog=$('project-dialog'),input=$('portfolio-search-input'),results=$('search-results');
const pref=matchMedia('(prefers-reduced-motion: reduce)');
let currentCase=-1,caseOpener=null,searchOpener=null,selected=0,entries=[];
try{doc.dataset.effects=localStorage.getItem('atn.effects')|| (pref.matches?'reduced':'full')}catch{doc.dataset.effects=pref.matches?'reduced':'full'}
function setEffects(value){doc.dataset.effects=value;try{localStorage.setItem('atn.effects',value)}catch{}if(typeof reduce!=='undefined'){reduce=pref.matches||value==='reduced';if(typeof scheduleScenes==='function')scheduleScenes()}updateEffect()}
function updateEffect(){const b=search.querySelector('[data-effects]');const low=doc.dataset.effects==='reduced';b.textContent=t(low?'Full effects':'Reduced effects');b.setAttribute('aria-pressed',String(low))}
setEffects(doc.dataset.effects);
search.querySelector('[data-effects]').addEventListener('click',()=>setEffects(doc.dataset.effects==='reduced'?'full':'reduced'));
pref.addEventListener('change',()=>{setEffects(pref.matches?'reduced':doc.dataset.effects)});
for(const d of [search,caseDialog]){d.querySelector('[data-close]').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})}
function fillCase(){
 if(currentCase<0)return;const p=projectData[currentCase],n=caseNotes[currentCase];const card=document.querySelector('[data-case-index="'+currentCase+'"]');
 const asset={'Residential':'project-art/residence.webp','Hospitality':'project-art/hospitality.webp','Automotive':'project-art/automotive.webp','Transportation':'project-art/logistics.webp','Sports':'project-art/stadium.webp','Conference facilities':'project-art/conference.webp','Retail':'project-art/retail.webp','Entertainment':'project-art/cinema.webp','Institutional':'project-art/institutional.webp'};
 $('case-photo').src=card?.querySelector('img')?.getAttribute('src')||asset[p.sector]||'project-art/network.webp';
 $('case-meta').textContent=t(p.region==='sa'?'Saudi Arabia':'Egypt')+' · '+t(p.sector);
 $('case-title').textContent=t(p.title);
 const body=$('case-body');body.replaceChildren();
 for(const [label,copy] of [['Project scope',t(p.description)],['Engineering approach',n[ar()?5:4]]]){
  const h=document.createElement('h3'),para=document.createElement('p');h.textContent=t(label);para.textContent=copy;body.append(h,para);
 }
 $('case-share').textContent=t('Share case');$('case-feedback').textContent='';
}
window.atnOpenCase=(index,opener)=>{
 if(!Number.isInteger(index)||!projectData[index])return;
 currentCase=index;caseOpener=opener||document.activeElement;fillCase();if(!caseDialog.open)caseDialog.showModal();
};
caseDialog.addEventListener('close',()=>{if(caseOpener?.isConnected)caseOpener.focus({preventScroll:true});if(new URL(location.href).searchParams.has('project')){const url=new URL(location.href);url.searchParams.delete('project');history.replaceState(null,'',url)}});
$('case-share').addEventListener('click',async()=>{
 const url=new URL(location.href);url.hash='projects';url.searchParams.set('project',String(currentCase));
 try{await navigator.clipboard.writeText(url.href);$('case-feedback').textContent=t('Link copied')}catch{window.prompt(t('Copy this link'),url.href)}
});
const sections=[['Home','home'],['Professional profile','profile'],['Career journey','career-journey'],['Engineering perspective','engineering-perspective'],['Engineering notes','insights'],['Selected projects','projects'],['Selected case studies','case-studies'],['Smart home','smart-home'],['Engineering lab','eng-lab'],['Engineering intelligence','showcase'],['Engineering toolkit','tools'],['Commercial engineering','commercial'],['Technology ecosystem','vendors'],['Credentials','credentials'],['Digital Studio','digital'],['Qarar','qarar'],['LITARDHA','litardha'],['Contact','contact'],['Download CV (PDF)','cv'],['Watch my journey','film']];
const normalize=v=>v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').trim();
function allEntries(){
 const base=sections.map(([name,id])=>({name,kind:'Section',id,match:name+' '+t(name)}));
 for(let i=0;i<projectData.length;i++){const p=projectData[i],n=caseNotes[i];base.push({name:t(p.title),kind:'Project',id:'projects',index:i,match:[p.title,t(p.title),p.sector,t(p.sector),p.description,n[0],n[1],n[2],n[3]].join(' ')})}
 for(const el of document.querySelectorAll('#credentials .credential-card h3,#insights .insight-card h3')){const name=el.textContent.trim(),english=Object.entries(window.siteI18n.messages).find(([,v])=>v===name)?.[0]||name;base.push({name,kind:el.closest('#credentials')?'Credential':'Section',id:el.closest('#credentials')?'credentials':'insights',match:name+' '+english+' '+t(english)})}
 for(const [category,brands] of Object.entries(vendorData))for(const name of brands)base.push({name,kind:'Technology',id:'vendors',match:name+' '+category+' '+t(category)});
 return base;
}
function mark(){const nodes=[...results.querySelectorAll('button')];nodes.forEach((el,i)=>el.setAttribute('aria-current',String(i===selected)));nodes[selected]?.scrollIntoView({block:'nearest'})}
function drawResults(){
 const query=normalize(input.value);entries=allEntries().filter(e=>!query||query.split(/\s+/).every(q=>normalize(e.match).includes(q))).slice(0,query?55:10);selected=0;results.replaceChildren();
 if(!entries.length){const p=document.createElement('p');p.textContent=t('No matching results.');results.append(p);return}
 for(const [i,item] of entries.entries()){const b=document.createElement('button');b.type='button';b.className='search-result';b.setAttribute('aria-current',String(i===0));const label=document.createElement('span'),kind=document.createElement('small');label.textContent=item.kind==='Section'?t(item.name):item.name;kind.textContent=t(item.kind);b.append(label,kind);b.addEventListener('click',()=>choose(item));results.append(b)}
}
function choose(item){
 if(!item)return;search.close();if(item.id==='cv'){document.querySelector('a[download]')?.click();return}if(item.id==='film'){location.href='journey/index.html';return}
 location.hash=item.id;
 if(item.index!==undefined){document.querySelector('.filter[data-region="all"]')?.click();$('sector-filter').value='all';$('sector-filter').dispatchEvent(new Event('change'));requestAnimationFrame(()=>window.atnOpenCase(item.index,document.querySelector('[data-case-index="'+item.index+'"]')))}
 else if(item.kind==='Technology'){setTimeout(()=>{const b=[...document.querySelectorAll('#vendors .brand-tile')].find(el=>el.querySelector('.brand-wordmark')?.textContent===item.name);if(b){b.scrollIntoView({behavior:'instant',inline:'center',block:'nearest'});b.click();b.focus({preventScroll:true})}},250)}
}
function openSearch(){if(caseDialog.open)return;searchOpener=document.activeElement;if(!search.open){search.showModal();input.value='';drawResults();updateEffect();input.focus()}}
document.querySelector('.search-trigger').addEventListener('click',openSearch);
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch()}});
input.addEventListener('input',drawResults);search.addEventListener('keydown',e=>{if(!entries.length)return;if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();selected=(selected+(e.key==='ArrowDown'?1:-1)+entries.length)%entries.length;mark()}else if(e.key==='Enter'&&e.target===input){e.preventDefault();choose(entries[selected])}});
search.addEventListener('close',()=>{if(searchOpener?.isConnected)searchOpener.focus({preventScroll:true})});
document.addEventListener('site:language',()=>{input.placeholder=t('Search…');updateEffect();if(search.open)drawResults();if(caseDialog.open)fillCase()});input.placeholder=t('Search…');
const shared=new URL(location.href).searchParams.get('project');if(shared!==null&&/^\d+$/.test(shared)&&projectData[+shared]){location.hash='projects';setTimeout(()=>window.atnOpenCase(+shared),180)}
/* Preserve narrative content; one fully readable chapter at a time. */
const chapters=[...document.querySelectorAll('.career-entry')];for(const chapter of chapters)chapter.addEventListener('toggle',()=>{if(chapter.open)for(const other of chapters)if(other!==chapter)other.open=false});
/* Interactive engineering examples. */
const cv=$('showcase-canvas'),ctx=cv.getContext('2d'),controls=$('showcase-controls');
const state={mode:'network',network:'fiber',angle:80,distance:25,length:2.5,attenuation:.35,connections:1};
const fmt=(v,d=1)=>Number(v).toLocaleString('en-US',{maximumFractionDigits:d});
let cw=0,ch=0;
function draw(){
 if(!cv.clientWidth||!cv.clientHeight)return;const dpr=Math.min(devicePixelRatio||1,1.5);cw=cv.clientWidth;ch=cv.clientHeight;if(cv.width!==Math.round(cw*dpr)||cv.height!==Math.round(ch*dpr)){cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr)}ctx.setTransform(dpr,0,0,dpr,0,0);
 const w=cw,h=ch,blue='#60a9ff',aqua='#74f4e5',muted='#a8c4df',white='#eef7ff';
 const bg=ctx.createLinearGradient(0,0,w,h);bg.addColorStop(0,'#0d223e');bg.addColorStop(1,'#081528');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
 ctx.fillStyle='#80baed18';for(let x=10;x<w;x+=20)for(let y=10;y<h;y+=20)ctx.fillRect(x,y,1,1);
 const line=(a,b,color=blue,dashed=false)=>{ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.strokeStyle=color;ctx.lineWidth=2;ctx.setLineDash(dashed?[5,5]:[]);ctx.stroke();ctx.setLineDash([])};
 const label=(s,x,y,color=white,weight=500,size=12)=>{ctx.fillStyle=color;ctx.font=weight+' '+size+'px '+(ar()?'NotoArabic, Arial':'Arial');ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t(s),x,y)};
 const node=(x,y,text,color=blue,sz=46)=>{ctx.fillStyle='#162d4b';ctx.strokeStyle=color;ctx.lineWidth=1.3;ctx.beginPath();ctx.roundRect(x-sz/2,y-17,sz,34,7);ctx.fill();ctx.stroke();for(let k=0;k<4;k++){ctx.fillStyle=color;ctx.fillRect(x-13+k*8,y-2,4,4)}if(text)label(text,x,y+29,muted,600,w<390?10:12)};
 if(state.mode==='network'){
  const root=[w/2,h*.13],xs=[w*.2,w*.5,w*.8],y=h*.45,ey=h*.73;
  for(let i=0;i<3;i++){const isWireless=state.network==='wireless'||(state.network==='hybrid'&&i===2);line(root,[xs[i],y],isWireless?aqua:blue,isWireless);node(xs[i],y,'',isWireless?aqua:blue);for(let j=-1;j<=1;j++){const p=[xs[i]+j*w*.075,ey];line([xs[i],y+17],p,'#5ddde3');ctx.fillStyle='#83f5e6';ctx.fillRect(p[0]-4,p[1]-4,8,8)}}
  node(...root,'Core switch',aqua,75);label('Field cabinets',w/2,y+29,muted,600,12);label('Endpoints',w/2,ey+24,muted,600,12);
  let legends=state.network==='fiber'?['SFP fiber uplink']:state.network==='wireless'?['Wireless bridge']:['SFP fiber uplink','Wireless bridge'];legends.forEach((s,i)=>label(s,w*(i+1)/(legends.length+1),h*.94,i===1||state.network==='wireless'?aqua:blue,600,w<390?11:13))
 }else if(state.mode==='coverage'){
  const origin=[w*.20,h*.50],rad=state.angle*Math.PI/360,dist=Math.min(w*.55,Math.max(80,w*.13+state.distance*w*.004)),width=Math.min(h*.37,dist*Math.tan(rad));
  ctx.beginPath();ctx.moveTo(...origin);ctx.lineTo(origin[0]+dist,origin[1]-width);ctx.lineTo(origin[0]+dist,origin[1]+width);ctx.closePath();ctx.fillStyle='#41caff30';ctx.fill();ctx.strokeStyle=blue;ctx.lineWidth=2;ctx.stroke();
  line([origin[0]+dist,origin[1]-width],[origin[0]+dist,origin[1]+width],aqua,true);line(origin,[origin[0]+dist,origin[1]],muted,true);
  node(...origin,'Camera',aqua,41);label(state.angle+'°',origin[0]+dist*.38,origin[1]-18,white,700,16);label(fmt(state.distance)+' m',origin[0]+dist*.5,origin[1]+17,muted,600,13);label(fmt(2*state.distance*Math.tan(rad))+' m',Math.min(w*.92,origin[0]+dist+25),origin[1]-width-15,aqua,700,14)
 }else{
  const start=[w*.12,h*.50],end=[w*.88,h*.50];line(start,end,'#6debdc');for(let i=1;i<=3;i++){const x=start[0]+(end[0]-start[0])*i/4;ctx.fillStyle=aqua;ctx.beginPath();ctx.arc(x,h*.5,4,0,Math.PI*2);ctx.fill()}
  node(...start,'SFP',blue,38);node(...end,'SFP',blue,38);label(fmt(state.length,1)+' km',w*.5,h*.35,white,700,23);label(fmt(state.attenuation,2)+' dB/km',w*.5,h*.64,muted,500,13);label(fmt(state.length*state.attenuation+state.connections,2)+' dB',w*.5,h*.79,aqua,700,30);
 }
}
function renderControls(){
 controls.replaceChildren();
 const h=document.createElement('h3');h.textContent=t({network:'Network architecture',coverage:'CCTV field of view',fiber:'Optical link budget'}[state.mode]);controls.append(h);
 const paragraph=copy=>{const p=document.createElement('p');p.textContent=t(copy);controls.append(p)};
 const result=(name,output)=>{const d=document.createElement('div');d.className='demo-result';const val=document.createElement('strong');val.id='model-result';val.textContent=output;const text=document.createElement('span');text.textContent=t(name);d.append(val,text);controls.append(d)};
 const slider=(name,key,min,max,step,unit)=>{const label=document.createElement('label');label.className='demo-slider';const span=document.createElement('span'),cap=document.createElement('span'),value=document.createElement('strong');cap.textContent=t(name);value.textContent=fmt(state[key],2)+' '+unit;span.append(cap,value);const inp=document.createElement('input');inp.type='range';inp.min=min;inp.max=max;inp.step=step;inp.value=state[key];inp.addEventListener('input',()=>{state[key]=Number(inp.value);value.textContent=fmt(state[key],2)+' '+unit;updateResult();draw()});label.append(span,inp);controls.append(label)};
 if(state.mode==='network'){const options=document.createElement('div');options.className='demo-options';for(const [id,name] of [['fiber','Full fiber'],['wireless','Wireless'],['hybrid','Hybrid']]){const b=document.createElement('button');b.type='button';b.textContent=t(name);b.setAttribute('aria-pressed',String(state.network===id));b.addEventListener('click',()=>{state.network=id;for(const el of options.children)el.setAttribute('aria-pressed',String(el===b));draw()});options.append(b)}controls.append(options);paragraph('Compare routing, trenching, power, interference and maintenance requirements.')}
 else if(state.mode==='coverage'){slider('Horizontal field of view','angle',20,110,5,'°');slider('Target distance','distance',5,60,1,'m');result('Coverage width','');paragraph('Illustrative geometry — actual coverage depends on lens and installation conditions.')}
 else{slider('Fiber length','length',.5,15,.5,'km');slider('Attenuation','attenuation',.2,.5,.05,'dB/km');slider('Connectors / splices','connections',0,4,.25,'dB');result('Estimated loss','');paragraph('Compare this result with the optical transceiver budget and reserve margin.')}
 updateResult();draw();
}
function updateResult(){const r=$('model-result');if(r)r.textContent=state.mode==='coverage'?fmt(2*state.distance*Math.tan(state.angle*Math.PI/360),2)+' m':fmt(state.length*state.attenuation+state.connections,2)+' dB'}
for(const b of document.querySelectorAll('[data-demo]'))b.addEventListener('click',()=>{state.mode=b.dataset.demo;for(const x of document.querySelectorAll('[data-demo]'))x.setAttribute('aria-pressed',String(x===b));renderControls()});
new ResizeObserver(draw).observe(cv);document.addEventListener('site:language',renderControls);
$('showcase').querySelector('[data-stat=projects]').textContent=projectData.length;$('showcase').querySelector('[data-stat=brands]').textContent=Object.values(vendorData).flat().length;renderControls();
})();
