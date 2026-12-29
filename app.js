'use strict';
const tr=value=>window.siteI18n.t(value);
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let reduce = motionPreference.matches || document.documentElement.dataset.effects==='reduced';
const routes=['home','profile','engineering','digital','contact','smart-home','eng-lab','tools','commercial','vendors','credentials'];
const engineeringPages=new Set(['smart-home','eng-lab','tools','commercial','vendors','credentials']);
const toolNames=['cctv','poe','fiber','raid','ups','ip','rack'];
const sub={'ecosystem':'home','transformation':'home','home-practice':'home','career-journey':'profile','engineering-perspective':'profile','insights':'profile','projects':'engineering','case-studies':'engineering','showcase':'eng-lab','digital-work':'digital','qarar':'digital','litardha':'digital','litardha-showcase':'digital'};
for(const k of toolNames)sub['tool-'+k]='tools';
for(let i=1;i<=projectData.length;i++)sub['project-entry-'+i]='engineering';
const aliases={'eng-case':'projects','midad':'litardha','midad-showcase':'litardha-showcase'};
let active='home';
function route(initial=false){
 const file=location.pathname.split('/').pop().replace(/\.html$/,'');
 const requested=location.hash.slice(1)||(file==='index'||!file?'home':file),hash=aliases[requested]||requested,target=sub[hash]||hash,page=routes.includes(target)?target:'home',changed=active!==page;
 if(page!=='digital')document.getElementById('recitation-audio').pause();
 active=page;document.body.dataset.view=page;
 routes.forEach(id=>{const el=document.getElementById(engineeringPages.has(id)?'view-'+id:id);el.hidden=id!==page;el.classList.toggle('active',id===page)});
 const navPage=page==='tools'?'tools':engineeringPages.has(page)?'engineering':page;
 document.querySelectorAll('[data-quick]').forEach(a=>{const key=hash==='projects'||hash==='case-studies'?'projects':page;if(a.dataset.quick===key)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 document.querySelectorAll('[data-nav]').forEach(a=>{if(a.dataset.nav===navPage){a.classList.add('current');a.setAttribute('aria-current','page')}else{a.classList.remove('current');a.removeAttribute('aria-current')}});
 const slug=page==='home'?'index':page==='tools'?'tools':engineeringPages.has(page)?'engineering':page;
 const u=new URL(slug==='index'?'./':slug+'.html',location.href);u.search=location.search;u.hash=routes.includes(target)?hash:'home';
 if(u.href!==location.href)history.replaceState(history.state,'',u.href);
 if(window.atnSeo)window.atnSeo.apply(navPage);else document.title=(navPage==='home'?'Ali Tarek Nasr | ELV & Integrated Technology Solutions Engineer':(document.querySelector('#'+(engineeringPages.has(page)?'view-'+page:page))?.getAttribute('aria-label')||page[0].toUpperCase()+page.slice(1))+' | Ali Tarek Nasr');
 if(/^project-entry-\d+$/.test(hash)&&!document.getElementById(hash)){projectSector='all';document.querySelector('.filter[data-region="all"]')?.click();}
 if(sub[hash]&&!hash.startsWith('tool-')) requestAnimationFrame(()=>document.getElementById(hash)?.scrollIntoView({behavior:reduce||changed||initial?'instant':'smooth'}));
 else window.scrollTo({top:0,behavior:'instant'});
 document.documentElement.classList.remove('ref-loading');
 for(const s of scenes)s.dirty=true;
 scheduleScenes();
 document.dispatchEvent(new CustomEvent('atn:route',{detail:{page,hash}}));
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download'))return;
 const url=new URL(a.href,location.href);if(url.origin!==location.origin||!url.hash||url.hash==='#main-content'||url.pathname.includes('/journey/'))return;
 const h=url.hash.slice(1);if(!routes.includes(h)&&!sub[h]&&!aliases[h])return;
 e.preventDefault();if(location.hash===url.hash)route();else location.hash=h;
});
document.addEventListener('change',e=>{if(e.target.matches('[data-ref-switch]'))location.hash=e.target.value});
window.addEventListener('popstate',()=>{if(!location.hash)route()});
const list = document.getElementById('project-list');
const sectorFilter = document.getElementById('sector-filter');
const count = document.getElementById('project-count');
let projectRegion = 'all';
let projectSector = 'all';

function renderProjects(region = projectRegion) {
 projectRegion = region;
 const inRegion = projectData.filter(project => region === 'all' || project.region === region);
 const sectors = [...new Set(inRegion.map(project => project.sector))];
 if (projectSector !== 'all' && !sectors.includes(projectSector)) {
  projectSector = 'all';
 }

 sectorFilter.replaceChildren(...['all', ...sectors].map(sector => {
  const option = document.createElement('option');
  option.value = sector;
  option.textContent = tr(sector === 'all' ? 'All industries' : sector);
  return option;
 }));
 sectorFilter.value = projectSector;

 const visibleProjects = inRegion.filter(project => projectSector === 'all' || project.sector === projectSector);
 count.textContent = visibleProjects.length + ' ' + tr('projects shown');
 list.replaceChildren(...visibleProjects.map(project => {
  const card = document.createElement('article');
  card.className = 'project-card-v7';
  const metadata = document.createElement('small');
  const title = document.createElement('h3');
  const description = document.createElement('p');
  metadata.textContent = tr(project.region === 'sa' ? 'Saudi Arabia' : 'Egypt') + ' / ' + tr(project.sector);
  title.textContent = tr(project.title);
  description.textContent = tr(project.description);
  const front=document.createElement('div');front.className='project-front';
  const image=document.createElement('img');image.className='project-image';image.loading='lazy';image.alt='';
  const assets={'Residential':'project-art/residence.webp','Hospitality':'project-art/hospitality.webp','Automotive':'project-art/automotive.webp','Transportation':'project-art/logistics.webp','Sports':'project-art/stadium.webp','Conference facilities':'project-art/conference.webp','Retail':'project-art/retail.webp','Entertainment':'project-art/cinema.webp','Institutional':'project-art/institutional.webp'};
  image.src=assets[project.sector]||'project-art/network.webp';
  if(project.title==='Hotel development')image.src='project-art/institutional.webp';
  if(project.title==='Multiple hotel projects')image.src='campus-night.webp';
  if(project.title==='Hospitality & institutional facilities')image.src='project-art/institutional.webp';
  if(project.title==='Conference audio system')image.src='project-art/conference.webp';
  const content=document.createElement('div');content.className='project-front-content';
  const hint=document.createElement('span');hint.className='project-reveal-hint';hint.textContent=tr('View details');
  content.append(metadata,title,hint);front.append(image,content);
  const rear=document.createElement('div');rear.className='project-rear';
  const heading=document.createElement('h3');heading.textContent=tr(project.title);
  const back=document.createElement('button');back.type='button';back.textContent=tr('Back to overview');back.className='project-reveal-hint';
  const idx=projectData.indexOf(project), note=caseNotes[idx], arabic=window.siteI18n.language==='ar';
  const scope=document.createElement('span');scope.className='project-scope';scope.textContent=note[arabic?1:0];
  const summary=document.createElement('p');summary.textContent=note[arabic?3:2];
  const read=document.createElement('button');read.type='button';read.className='project-read';read.textContent=tr('Read case');read.addEventListener('click',e=>{e.stopPropagation();window.atnOpenCase?.(idx,read)});
  back.textContent=tr('Back to overview');back.className='project-back-hint';
  rear.append(scope,heading,summary,read,back);
  card.classList.add('flip-project');card.tabIndex=0;card.setAttribute('role','button');card.setAttribute('aria-expanded','false');card.setAttribute('aria-label',tr(project.title)+' — '+tr('View details'));
  const rotor=document.createElement("div");rotor.className="project-rotor";rotor.append(front,rear);card.append(rotor);card.dataset.caseIndex=idx;card.id="project-entry-"+(idx+1);
  let pinned=false,hovered=false;
  const sync=()=>{const on=pinned||hovered;if(card.classList.contains('is-flipped')!==on){card.classList.toggle('is-flipped',on);document.dispatchEvent(new Event('atn:flip'));}read.tabIndex=on?0:-1;back.tabIndex=on?0:-1;card.setAttribute('aria-expanded',String(on));front.setAttribute('aria-hidden',String(on));rear.setAttribute('aria-hidden',String(!on));};
  const toggle=()=>{if(pinned){pinned=false;hovered=false;}else pinned=true;sync();};
  card.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&document.documentElement.dataset.effects!=='reduced'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){hovered=true;sync();}});
  card.addEventListener('pointerleave',()=>{hovered=false;sync();});
  back.addEventListener('click',e=>{e.stopPropagation();pinned=false;hovered=false;sync();card.focus({preventScroll:true})});card.addEventListener('click',toggle);card.addEventListener('keydown',e=>{if(e.target!==card)return;if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle();}if(e.key==='Escape'){pinned=false;hovered=false;sync();}});sync();
  return card;
 }));
 if (!visibleProjects.length) {
  const empty = document.createElement('p');
  empty.textContent = tr('No projects match these filters.');
  list.append(empty);
 }
}
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>{x.classList.toggle('selected',x===b);x.setAttribute('aria-pressed',String(x===b))});renderProjects(b.dataset.region)}));sectorFilter.addEventListener('change',()=>{projectSector=sectorFilter.value;renderProjects()});renderProjects();
const tabs=document.getElementById('vendor-tabs'),names=document.getElementById('vendor-names');let selectedVendor='Networking';function selectVendor(k){selectedVendor=k;for(const b of tabs.children){b.textContent=tr(b.dataset.vendor);const chosen=b.dataset.vendor===k;b.classList.toggle('selected',chosen);b.setAttribute('aria-pressed',String(chosen))}names.replaceChildren(...vendorData[k].map(n=>{const e=document.createElement('div');e.className='vendor-logo-card';if(typeof brandAssets!=='undefined'&&brandAssets[n]){const img=document.createElement('img');img.src='vendor/brands/'+brandAssets[n]+(brandAssets[n].endsWith('.png')?'':'.svg');img.alt='';img.loading='lazy';e.append(img)}const name=document.createElement('span');name.textContent=n;e.append(name);return e}))}Object.keys(vendorData).forEach(k=>{const b=document.createElement('button');b.dataset.vendor=k;b.textContent=tr(k);b.addEventListener('click',()=>selectVendor(k));tabs.append(b)});selectVendor('Networking');
const systems={cctv:['CCTV','SURVEILLANCE DESIGN','Coverage is a design decision.','Define the visual task, then evaluate scene geometry, optics, recording and network capacity.',['Field of view','Optical task','Retention'],'#72e6d2'],network:['ICT / FIBER','NETWORK ENGINEERING','Capacity must be planned.','Consider topology, traffic, optical links, port allocation and failure domains before selecting the equipment.',['Bandwidth','Fiber links','Redundancy'],'#83b9ff'],access:['ACCESS CONTROL','IDENTITY & ACCESS','Controlled movement.','Coordinate readers, door interfaces, power and permitted access with the building requirements.',['Door schedule','Interfaces','Power'],'#edc980'],fire:['FIRE ALARM','LIFE SAFETY SYSTEMS','Design against the brief.','Coordinate the required alarm system with applicable project specifications and specialist review. This demonstration is not a fire-safety design.',['Device layouts','Cause & effect','Approval'],'#ff9b82'],home:['AUTOMATION','SMART BUILDINGS & HOMES','One coordinated experience.','Translate user requirements into connected lighting, comfort and room-control scenarios.',['Lighting','GRMS','User scenarios'],'#c0e879']};let mode='cctv';
function setSystem(next){mode=next;const s=systems[mode];document.querySelectorAll('[data-system]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.system===mode)));document.getElementById('mode-label').textContent=tr(s[0]);document.getElementById('system-label').textContent=tr(s[1]);document.getElementById('system-title').textContent=tr(s[2]);document.getElementById('system-text').textContent=tr(s[3]);document.getElementById('system-checks').replaceChildren(...s[4].map(v=>{const span=document.createElement('span');span.textContent=tr(v);return span}));for(const c of scenes)c.dirty=true;scheduleScenes()}
document.querySelectorAll('[data-system]').forEach(b=>b.addEventListener('click',()=>setSystem(b.dataset.system)));
const TAU=Math.PI*2,dpr=Math.min(devicePixelRatio||1,1.5),lerp=(a,b,t)=>a+(b-a)*t;const rand=i=>{const n=Math.sin(i*78.233+3.432)*43758.5453;return n-Math.floor(n)};
const scenes=[...document.querySelectorAll('canvas[data-scene]')].map(c=>({c,ctx:c.getContext('2d'),x:0,y:0,tx:0,ty:0,w:0,h:0,visible:false,dirty:true}));const observe=new IntersectionObserver(es=>es.forEach(e=>{const s=scenes.find(q=>q.c===e.target);if(s){s.visible=e.isIntersecting;s.dirty=true;scheduleScenes()}}),{rootMargin:'80px'});for(const s of scenes){observe.observe(s.c);s.c.parentElement.addEventListener('pointermove',e=>{const r=s.c.parentElement.getBoundingClientRect();s.tx=(e.clientX-r.left)/r.width*2-1;s.ty=(e.clientY-r.top)/r.height*2-1;s.dirty=true;scheduleScenes()});s.c.parentElement.addEventListener('pointerleave',()=>{s.tx=s.ty=0})}
function masterplan(s,t){const{ctx,w,h}=s;ctx.fillStyle='#102b34';ctx.fillRect(0,0,w,h);const cols=11,rows=8,dx=w/(cols+2),dy=h/(rows+2),ox=dx,oy=dy*.5;ctx.strokeStyle='#8ec6bc26';ctx.lineWidth=1;for(let i=0;i<=cols;i++){ctx.beginPath();ctx.moveTo(ox+i*dx,0);ctx.lineTo(ox+i*dx,h);ctx.stroke()}for(let j=0;j<=rows;j++){ctx.beginPath();ctx.moveTo(0,oy+j*dy);ctx.lineTo(w,oy+j*dy);ctx.stroke()}for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const seed=i*17+j*31;if(rand(seed)>.13){const x=ox+i*dx+dx*.22,y=oy+j*dy+dy*.22;ctx.fillStyle=rand(seed+1)>.65?'#244b4d':'#31515b';ctx.fillRect(x,y,dx*.56,dy*.56);ctx.strokeStyle='#91b8b23b';ctx.strokeRect(x,y,dx*.56,dy*.56);if(rand(seed+2)>.32){const px=x+dx*.28,py=y+dy*.28,a=.4+.4*Math.sin(t*1.4+seed);ctx.fillStyle='rgba(128,230,207,'+a+')';ctx.beginPath();ctx.arc(px,py,2,0,TAU);ctx.fill()}}}ctx.strokeStyle='#70dacd90';ctx.lineWidth=2;for(const k of [2,5,8]){ctx.beginPath();ctx.moveTo(ox+k*dx,oy);ctx.lineTo(ox+k*dx,oy+dy*rows);ctx.stroke()}for(const k of [2,5]){ctx.beginPath();ctx.moveTo(ox,oy+k*dy);ctx.lineTo(ox+cols*dx,oy+k*dy);ctx.stroke()}for(let i=0;i<6;i++){const k=[2,5,8][i%3],y=oy+((t*.9+i*.8)%rows)*dy;ctx.fillStyle='#d1fcdf';ctx.beginPath();ctx.arc(ox+k*dx,y,3,0,TAU);ctx.fill()}}
function building(s,t){const{ctx,w,h}=s;ctx.clearRect(0,0,w,h);const color=systems[mode][5],cx=w*.51,cy=h*.42,R=Math.min(w,h)*.29,a=-.65+s.x*.20,b=.50+s.y*.05;function p(x,y,z){let X=x*Math.cos(a)-z*Math.sin(a),Z=x*Math.sin(a)+z*Math.cos(a);return[cx+X*R,cy+(y*Math.cos(b)+Z*Math.sin(b))*R]}function path(points,fill,stroke='#6bafbf75',width=1){ctx.beginPath();points.forEach((q,i)=>{const [x,y]=p(...q);i?ctx.lineTo(x,y):ctx.moveTo(x,y)});if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}}for(let i=-6;i<=6;i++){path([[i*.25,.95,-1.5],[i*.25,.95,1.5]],null,'#7cbecc27',.6);path([[-1.5,.95,i*.25],[1.5,.95,i*.25]],null,'#7cbecc27',.6)}for(let i=0;i<4;i++){const y=.72-i*.44,dx=.95,dz=.67;path([[-dx,y,-dz],[dx,y,-dz],[dx,y,dz],[-dx,y,dz]],'#284d5dce','#82b9c2a8',1.5);for(let j=-4;j<=4;j++){path([[j*.21,y,-dz],[j*.21,y,dz]],null,'#84adba38',.6)}for(let j=-3;j<=3;j++){path([[-dx,y,j*.19],[dx,y,j*.19]],null,'#84adba38',.6)}if(i<3){for(const x of [-dx,0,dx])for(const z of [-dz,dz])path([[x,y,z],[x,y-.42,z]],null,'#79aeb785',1.3);path([[dx,y,-dz],[dx,y-.41,-dz],[dx,y-.41,dz],[dx,y,dz]],'#6fa4b51b','#7aa6b058');path([[-dx,y,-dz],[-dx,y-.41,-dz],[dx,y-.41,-dz],[dx,y,-dz]],'#619fb41a','#7aa6b058')}
let points=[[-.82,y-.02,-.51],[.75,y-.02,-.51],[.75,y-.02,.52],[.02,y-.02,.52]];if(mode==='network')points=[[-.85,y,-.57],[0,y,-.57],[0,y,.58],[.85,y,.58]];if(mode==='access')points=[[-.8,y-.03,.1],[-.22,y-.03,.1],[-.22,y-.03,-.5],[.65,y-.03,-.5]];if(mode==='fire')points=[[-.63,y-.03,-.4],[0,y-.03,-.4],[0,y-.03,.4],[.63,y-.03,.4]];if(mode==='home')points=[[-.6,y-.03,-.3],[.6,y-.03,-.3],[.6,y-.03,.3],[-.6,y-.03,.3]];path(points,null,color,2);for(let ix=0;ix<points.length;ix++){const q=points[ix],[x,z]=p(...q);ctx.strokeStyle=color;ctx.fillStyle='#142b38';ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(x,z,5,0,TAU);ctx.fill();ctx.stroke();if(mode==='cctv'){let n=points[(ix+1)%points.length],end=q.map((v,j)=>lerp(v,n[j],.55));path([q,[end[0]-.14,end[1],end[2]-.14],[end[0]+.14,end[1],end[2]+.14]],color+'23',color+'60',.8)}else if(mode==='fire'||mode==='home'){ctx.beginPath();ctx.arc(x,z,9+3*Math.sin(t*2+ix),0,TAU);ctx.strokeStyle=color+'55';ctx.stroke()}}const f=(t*.45+i*.2)%1,seg=Math.min(2,Math.floor(f*3)),q=points[seg].map((v,j)=>lerp(v,points[seg+1][j],f*3-seg));const [xx,yy]=p(...q);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(xx,yy,2.7,0,TAU);ctx.fill()}path([[.02,.75,.52],[.02,-.72,.52]],null,color+'88',2);ctx.fillStyle='#b4d1d5';ctx.font='12px '+(window.siteI18n.language==='ar'?'NotoArabic, Arial':'Arial');ctx.textAlign=window.siteI18n.language==='ar'?'right':'left';ctx.fillText(tr('ILLUSTRATIVE SYSTEM LAYERS'),window.siteI18n.language==='ar'?w-15:15,22);ctx.textAlign='start'}
const drawers={masterplan,building};let last=0,sceneFrame=0;function scheduleScenes(){if(!sceneFrame&&!document.hidden&&(scenes.some(s=>s.dirty||(!reduce&&s.visible))))sceneFrame=requestAnimationFrame(frame)}function frame(now){sceneFrame=0;if(now-last>32){last=now;for(const s of scenes){const w=s.c.clientWidth,h=s.c.clientHeight;if(!w||!h){s.dirty=false;continue}if(!s.visible&&!s.dirty)continue;let changed=s.w!==w||s.h!==h;if(changed){s.w=w;s.h=h;s.c.width=Math.round(w*dpr);s.c.height=Math.round(h*dpr);s.ctx.setTransform(dpr,0,0,dpr,0,0);s.dirty=true}if(reduce&&!s.dirty)continue;s.x=lerp(s.x,s.tx,.07);s.y=lerp(s.y,s.ty,.07);drawers[s.c.dataset.scene](s,reduce?0:now/1000);s.dirty=false}}if(scenes.some(s=>s.visible&&!reduce||s.dirty))scheduleScenes()}window.addEventListener('resize',()=>{scenes.forEach(s=>s.dirty=true);scheduleScenes()});


const audio=document.getElementById('recitation-audio'),seek=document.getElementById('audio-seek');
const timeText=s=>Number.isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'—';
const stagePlay=document.getElementById('litardha-stage-play'),stageTime=document.getElementById('stage-time'),stageStatus=document.getElementById('litardha-stage-status');
const stage=document.getElementById('litardha-showcase'),stageCurrent=document.getElementById('stage-current');
let audioMessage='';
function setAudioMessage(message){audioMessage=message;stageStatus.textContent=tr(message);stageStatus.hidden=!message}
function audioState(){const playing=!audio.paused&&!audio.ended;stagePlay.textContent=playing?'Ⅱ':'▶';stagePlay.setAttribute('aria-label',tr(playing?'Pause Quran recitation':'Play Quran recitation'));stage.classList.toggle('is-playing',playing)}
async function toggleRecitation(){if(!audio.paused){audio.pause();return;}setAudioMessage('Loading recitation…');try{await audio.play();setAudioMessage('')}catch(e){if(e?.name==='AbortError'&&audio.paused)setAudioMessage('');else setAudioMessage('The external audio stream is unavailable. Try again or open the verse link below.')}audioState()}
stagePlay.addEventListener('click',toggleRecitation);
audio.addEventListener('playing',()=>{setAudioMessage('');audioState()});
for(const event of ['play','pause','ended'])audio.addEventListener(event,audioState);
audio.addEventListener('error',()=>{setAudioMessage('The external audio stream could not load. Open the verse link below.');audioState()});
audio.addEventListener('loadedmetadata',()=>{seek.disabled=!Number.isFinite(audio.duration);stageTime.textContent=timeText(audio.duration)});
audio.addEventListener('timeupdate',()=>{stageCurrent.textContent=timeText(audio.currentTime);if(Number.isFinite(audio.duration)&&audio.duration>0){seek.value=100*audio.currentTime/audio.duration;stage.style.setProperty('--play-progress',seek.value+'%')}});
seek.addEventListener('input',()=>{if(Number.isFinite(audio.duration))audio.currentTime=audio.duration*Number(seek.value)/100});
if(!reduce&&'IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){e.target.classList.add('shown');observer.unobserve(e.target)}}},{threshold:.09});for(const el of document.querySelectorAll('.reveal')){el.classList.add('motion-ready');observer.observe(el)}}
document.addEventListener('site:language',()=>{renderProjects(projectRegion);selectVendor(selectedVendor);setSystem(mode);audioState();setAudioMessage(audioMessage)});setSystem(mode);audioState();window.addEventListener('hashchange',()=>route());route(true);scheduleScenes();document.addEventListener('visibilitychange',scheduleScenes);
motionPreference.addEventListener('change', event => {
 reduce = event.matches;
 for (const scene of scenes) scene.dirty = true;
 scheduleScenes();
});

const skipLink=document.querySelector('.skip-content');skipLink.addEventListener('click',e=>{e.preventDefault();document.getElementById('main-content').focus();document.querySelector('.page.active').scrollIntoView({block:'start',behavior:'instant'})});

