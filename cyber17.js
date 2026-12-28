/* Lightweight, deterministic circuitry. No WebGL, external assets, or tracking. */
(()=>{
'use strict';
const doc=document.documentElement, canvas=document.getElementById('living-circuit');
if(!canvas)return;
const ctx=canvas.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(pointer:fine)');
if(!ctx)return;
let w=0,h=0,dpr=1,paths=[],nodes=[],base,baseContext,frame=0,last=0,clock=0,enabled=true;
let freezeUntil=0;document.addEventListener('atn:flip',()=>{freezeUntil=performance.now()+450;});
const quiet=()=>reduce.matches||doc.dataset.effects==='reduced';
let pointer={x:-900,y:-900,tx:-900,ty:-900,active:false},dark=doc.dataset.theme==='dark';
let seed=8107;function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function pointsLength(pts){const lengths=[0];for(let i=1;i<pts.length;i++)lengths.push(lengths.at(-1)+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));return lengths}
function add(pts,index,main=false){
 let lx=Infinity,ly=Infinity,hx=-Infinity,hy=-Infinity;
 for(const [x,y] of pts){lx=Math.min(lx,x);ly=Math.min(ly,y);hx=Math.max(hx,x);hy=Math.max(hy,y)}
 const lens=pointsLength(pts);paths.push({pts,lens,len:lens.at(-1),phase:rand(),speed:18+rand()*38,hue:index%7===0?'violet':index%11===0?'blue':'cyan',main,bounds:[lx,ly,hx,hy]});
 if(rand()>.2)nodes.push({x:pts.at(-1)[0],y:pts.at(-1)[1],r:main?2.8:1.7,hue:index%7===0?'violet':'cyan'});
 if(rand()>.65)nodes.push({x:pts[2][0],y:pts[2][1],r:1.7,hue:'cyan'});
}
function geometry(){
 paths=[];nodes=[];seed=8107;
 // Routed PCB traces enter from each perimeter, run parallel, and turn at 45 degrees.
 const sx=w/1440,sy=h/900,scale=Math.max(.68,Math.min(sx,sy));
 const n=w<700?18:30,lanes=w<700?8:15;
 for(let side=0;side<2;side++){
   const edge=side===0?0:w,sign=side===0?1:-1;
   for(let i=0;i<n;i++){
     const y=(i+.55)*h/n, direction=i<n/2?1:-1;
     const long=(i%5===0), reach=(long?.43:.14+rand()*.26)*w, run=clamp((25+rand()*145)*sx,22,reach*.8), diag=clamp((33+rand()*90)*scale,20,reach*.64);
     const endY=clamp(y+direction*diag,12,h-12);
     const a=edge+sign*run,b=edge+sign*Math.min(reach-8,run+Math.abs(endY-y)),c=edge+sign*reach;
     const pts=[[edge,y],[a,y],[b,endY],[c,endY]];
     // Fan some traces through another diagonal, giving an organic layered grid.
     if(i%3===0){const extra=clamp(15*scale+rand()*36*scale,10,45),ey=clamp(endY+direction*extra,5,h-5);pts.push([c+sign*Math.abs(ey-endY),ey],[c+sign*(Math.abs(ey-endY)+24*scale),ey]);}
     add(pts,i+side*7,long);
   }
 }
 for(let side=0;side<2;side++){
   const edge=side===0?0:h,sign=side===0?1:-1;
   for(let i=0;i<lanes;i++){
     const x=(i+.55)*w/lanes,reach=(.09+rand()*.16)*h,run=reach*.34,diag=Math.min(reach*.5,55*scale);
     const dir=i<lanes/2?-1:1,xx=clamp(x+dir*diag,5,w-5);
     const pts=[[x,edge],[x,edge+sign*run],[xx,edge+sign*(run+diag)],[xx,edge+sign*reach]];
     add(pts,i+side*13,i%5===0);
   }
 }
}
function col(hue,a){
 const c=dark?(hue==='violet'?'139,76,255':hue==='blue'?'59,115,255':'34,221,255'):(hue==='violet'?'95,78,195':hue==='blue'?'37,99,205':'10,123,187');
 return 'rgba('+c+','+a+')';
}
function stroke(g,p,color,width){g.beginPath();for(let i=0;i<p.pts.length;i++){const q=p.pts[i];if(i===0)g.moveTo(...q);else g.lineTo(...q)}g.strokeStyle=color;g.lineWidth=width;g.lineJoin='round';g.lineCap='round';g.stroke()}
function baseDraw(){
 if(!base)return;
 baseContext=base.getContext('2d');const g=baseContext;g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);
 g.fillStyle=dark?'#030610':'#f7faff';g.fillRect(0,0,w,h);
 const glows=[[.14,.27,.68,dark?'rgba(0,87,173,.27)':'rgba(103,189,255,.20)'],[.92,.83,.64,dark?'rgba(35,30,150,.25)':'rgba(133,175,255,.14)'],[.85,.14,.48,dark?'rgba(0,161,194,.14)':'rgba(108,215,227,.17)']];
 for(const [x,y,r,color] of glows){const a=g.createRadialGradient(x*w,y*h,0,x*w,y*h,Math.max(w,h)*r);a.addColorStop(0,color);a.addColorStop(1,'transparent');g.fillStyle=a;g.fillRect(0,0,w,h)}
 // Micro-dot substrate.
 const dot=w<700?24:28;g.fillStyle=dark?'rgba(116,170,227,.10)':'rgba(79,116,155,.11)';
 for(let x=14;x<w;x+=dot)for(let y=14;y<h;y+=dot){g.fillRect(x,y,1,1)}
 for(const p of paths){
   stroke(g,p,dark?'#122d4890':'#b4c8dc60',p.main?3.4:2.5);
   stroke(g,p,col(p.hue,dark?(p.main?.40:.20):(p.main?.30:.17)),p.main?1.5:.8);
 }
 for(const n of nodes){g.beginPath();g.arc(n.x,n.y,n.r,0,Math.PI*2);g.strokeStyle=col(n.hue,dark?.52:.33);g.lineWidth=1;g.stroke()}
}
function resize(){
 w=innerWidth;h=innerHeight;dpr=Math.min(devicePixelRatio||1,w<700?1:1.25);
 canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
 base=document.createElement('canvas');base.width=canvas.width;base.height=canvas.height;geometry();baseDraw();wake();
}
function pointAt(p,length){
 let n=1;while(n<p.lens.length-1&&p.lens[n]<length)n++;
 const prev=p.lens[n-1],l=p.lens[n]-prev,t=l>0?(length-prev)/l:0,a=p.pts[n-1],b=p.pts[n];
 return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
}
function segmentDistance(x,y,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy;const t=clamp(((x-a[0])*dx+(y-a[1])*dy)/(l||1),0,1);return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy)}
function traceDistance(p,x,y){let d=1e6;for(let i=1;i<p.pts.length;i++)d=Math.min(d,segmentDistance(x,y,p.pts[i-1],p.pts[i]));return d}
function tail(g,p,d){
 const p0=pointAt(p,Math.max(0,d-37)),p1=pointAt(p,d);
 g.beginPath();g.moveTo(...p0);for(let x=Math.max(0,d-37)+9;x<d;x+=9)g.lineTo(...pointAt(p,x));g.lineTo(...p1);
 g.strokeStyle=col(p.hue,dark?.17:.13);g.lineWidth=p.main?6:4;g.stroke();
 g.strokeStyle=col(p.hue,dark?.88:.75);g.lineWidth=p.main?1.8:1.2;g.stroke();
 g.beginPath();g.arc(...p1,p.main?2.1:1.3,0,Math.PI*2);g.fillStyle=dark?'#d2faff':col(p.hue,.8);g.fill();
}
function render(t){
 frame=0;if(document.hidden||!enabled)return;
 if(!last)last=t;const dt=Math.min(.07,(t-last)/1000);
 if(t<freezeUntil){wake();return;}
 if(t-last<40&&last!==t&&!quiet()){wake();return}last=t;
 if(!quiet())clock+=dt;
 const easing=quiet()?1:1-Math.exp(-dt*7);
 pointer.x+=(pointer.tx-pointer.x)*easing;pointer.y+=(pointer.ty-pointer.y)*easing;
 ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(base,0,0);
 ctx.setTransform(dpr,0,0,dpr,0,0);
 const px=pointer.x,py=pointer.y;
 if(pointer.active&&!quiet()){
   const r=w<700?135:260,glow=ctx.createRadialGradient(px,py,0,px,py,r);
   glow.addColorStop(0,dark?'rgba(14,151,247,.15)':'rgba(35,150,237,.11)');glow.addColorStop(.45,dark?'rgba(21,99,245,.08)':'rgba(52,110,245,.05)');glow.addColorStop(1,'transparent');
   ctx.fillStyle=glow;ctx.fillRect(px-r,py-r,2*r,2*r);
   for(const p of paths){
     if(px<p.bounds[0]-r||px>p.bounds[2]+r||py<p.bounds[1]-r||py>p.bounds[3]+r)continue;
     const intensity=Math.pow(Math.max(0,1-traceDistance(p,px,py)/r),1.8);if(intensity<.025)continue;
     // Keep pointer glow composited without costly per-path shadow filters.
     stroke(ctx,p,col(p.hue,intensity*(dark?.89:.65)),.7+intensity*1.8);ctx.shadowBlur=0;
   }
 }
 if(!quiet())for(let i=0;i<paths.length;i++){const p=paths[i];if(i%3!==0&&!p.main)continue;const d=(clock*p.speed+p.phase*p.len)%(p.len+85);if(d>15&&d<p.len)tail(ctx,p,d)}
 canvas.dataset.ready='true';canvas.dataset.theme=dark?'dark':'light';
 if(!quiet())wake();
}
function wake(){if(!frame&&!document.hidden&&enabled)frame=requestAnimationFrame(render)}
window.addEventListener('resize',resize,{passive:true});
window.addEventListener('pointermove',e=>{if(e.pointerType==='touch'&&!e.isPrimary)return;pointer.active=true;pointer.tx=e.clientX;pointer.ty=e.clientY;if(!fine.matches&&e.pointerType==='touch'){pointer.x=e.clientX;pointer.y=e.clientY}wake()},{passive:true});
window.addEventListener('pointerdown',e=>{pointer.active=true;pointer.tx=e.clientX;pointer.ty=e.clientY;wake()},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{pointer.active=false;pointer.tx=-900;pointer.ty=-900;wake()});
document.addEventListener('visibilitychange',()=>{last=0;wake()});
new MutationObserver(()=>{dark=doc.dataset.theme==='dark';last=0;baseDraw();wake()}).observe(doc,{attributes:true,attributeFilter:['data-theme','data-effects']});
reduce.addEventListener('change',()=>{last=0;wake()});resize();
})();
/* Technology ecosystem: real finite scroll range, no clones. */
(()=>{
const t=s=>window.siteI18n?.t(s)||s, reduced=matchMedia('(prefers-reduced-motion: reduce)');
const records=Object.entries(vendorData).flatMap(([category,brands])=>brands.map(name=>({name,category})));
const priority=['Honeywell','Fortinet','VIRDI','Huawei','Ruijie','Axis','Cisco','Dell','HP','Lenovo','Aruba','Pelco'];
const sorted=[...priority.map(p=>records.find(r=>r.name===p)).filter(Boolean),...records.filter(r=>!priority.includes(r.name))];
const colors={'Cisco':'#0094d6','Huawei':'#cf0a2c','Dell':'#0672ce','Fortinet':'#ee3124','HP':'#0096d6','Lenovo':'#e2231a','Bosch':'#ed0007','ABB':'#ff000f','Schneider Electric':'#3dcd58'};
const controller=[];
for(const rail of document.querySelectorAll('[data-brand-carousel]')){
 const track=rail.querySelector('.brand-track'),prev=rail.querySelector('[data-brand-prev]'),next=rail.querySelector('[data-brand-next]'),pause=rail.querySelector('[data-brand-pause]'),bar=rail.querySelector('.brand-progress i'),count=rail.querySelector('.brand-count'),selected=rail.querySelector('.brand-selected');
 let pointerDown=false,dragged=false,startX=0,startScroll=0,hover=false,focused=false,paused=reduced.matches,visible=false,dir=1,last=0,ignoreUntil=0,active=null,autoPosition=0;
 const specialty={Honeywell:'Fire alarm · Building management',Fortinet:'Network security · Firewalls',VIRDI:'Biometric access control',Huawei:'Enterprise networking',Ruijie:'Switching · Wireless networking',Axis:'Network video surveillance',Cisco:'Enterprise networking',Dell:'Servers · Compute',HP:'Workstations · Computing',Lenovo:'Workstations · Computing',Aruba:'Enterprise wireless · Networking',Pelco:'Video surveillance'};
 const categoryDescription=category=>({'Networking':'Networking','Security':'Security','Buildings':'Buildings','Fiber & cabling':'Fiber & cabling','AV & communications':'AV & communications','Specialized systems':'Specialized systems'}[category]||category);
 const tiles=[];
 function select(record,button){active=record;for(const b of tiles)b.setAttribute('aria-pressed',String(b===button));selected.querySelector('strong').textContent=record.name;selected.querySelector('span').textContent=t(specialty[record.name]||categoryDescription(record.category));}
 for(const r of sorted){
   const b=document.createElement('button');b.type='button';b.className='brand-tile';b.setAttribute('aria-pressed','false');b.setAttribute('aria-label',r.name+' — '+t(r.category));
   if(brandAssets[r.name]){
     const img=document.createElement('img');img.src='vendor/brands/'+brandAssets[r.name]+(brandAssets[r.name].endsWith('.png')?'':'.svg');img.alt='';img.loading='lazy';img.draggable=false;b.append(img);
   }
   const name=document.createElement('span');name.className='brand-wordmark';name.textContent=r.name;b.append(name);
   const category=document.createElement('span');category.className='brand-category';category.textContent=t(r.category);b.append(category);tiles.push(b);
   b.addEventListener('click',e=>{if(dragged||Date.now()<ignoreUntil){e.preventDefault();return;}select(r,b);});
   track.append(b);
 }
 function maximum(){return Math.max(0,track.scrollWidth-track.clientWidth)}
 function update(){const max=maximum(),pos=track.scrollLeft;const fraction=max>0?pos/max:0,ratio=Math.min(1,track.clientWidth/Math.max(1,track.scrollWidth));bar.style.width=(ratio*100)+'%';bar.style.left=(fraction*(1-ratio)*100)+'%';prev.disabled=pos<2;next.disabled=pos>max-2;const step=tiles[0]?.offsetWidth+10||140;count.textContent=Math.min(sorted.length,Math.floor(pos/step)+1)+' / '+sorted.length;rail.dataset.position=fraction.toFixed(3)}
 function changePause(){pause.setAttribute('aria-pressed',String(paused));pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',t(paused?'Resume automatic scrolling':'Pause automatic scrolling'));}
 function userScroll(delta){ignoreUntil=Date.now()+1200;track.scrollBy({left:delta,behavior:reduced.matches?'auto':'smooth'});autoPosition=track.scrollLeft;}
 prev.addEventListener('click',()=>userScroll(-track.clientWidth*.72));next.addEventListener('click',()=>userScroll(track.clientWidth*.72));pause.addEventListener('click',()=>{paused=!paused;changePause();});
 track.addEventListener('scroll',()=>{update();if(pointerDown||hover||focused||Date.now()<ignoreUntil)autoPosition=track.scrollLeft},{passive:true});
 rail.addEventListener('mouseenter',()=>{hover=true;autoPosition=track.scrollLeft});rail.addEventListener('mouseleave',()=>{hover=false;autoPosition=track.scrollLeft});
 rail.addEventListener('focusin',()=>{focused=true;autoPosition=track.scrollLeft});rail.addEventListener('focusout',e=>{if(!rail.contains(e.relatedTarget))focused=false});
 track.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||e.button!==0)return;pointerDown=true;dragged=false;startX=e.clientX;startScroll=track.scrollLeft;});
 track.addEventListener('pointermove',e=>{if(!pointerDown)return;const dx=e.clientX-startX;if(Math.abs(dx)>5){dragged=true;track.classList.add('is-dragging');track.setPointerCapture(e.pointerId);track.scrollLeft=startScroll-dx;e.preventDefault();}});
 const release=()=>{if(!pointerDown)return;pointerDown=false;track.classList.remove('is-dragging');if(dragged)ignoreUntil=Date.now()+350;setTimeout(()=>{dragged=false},0);autoPosition=track.scrollLeft};
 track.addEventListener('pointerup',release);track.addEventListener('pointercancel',release);window.addEventListener('pointerup',release);
 track.addEventListener('touchstart',()=>{ignoreUntil=Date.now()+1400},{passive:true});track.addEventListener('touchend',()=>{ignoreUntil=Date.now()+1400;autoPosition=track.scrollLeft},{passive:true});
 track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();userScroll(e.key==='ArrowRight'?160:-160)}});
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;last=0;autoPosition=track.scrollLeft},{threshold:.1}).observe(rail);
 new ResizeObserver(update).observe(track);
 function tick(ts){if(!last)last=ts;const dt=Math.min(45,ts-last);last=ts;
   if(visible&&!document.hidden&&!hover&&!focused&&!paused&&!pointerDown&&!reduced.matches&&document.documentElement.dataset.effects!=='reduced'&&Date.now()>ignoreUntil){
     const max=maximum();if(max>0){autoPosition+=dir*dt*.033;if(autoPosition>=max){autoPosition=max;dir=-1;ignoreUntil=Date.now()+850}if(autoPosition<=0){autoPosition=0;dir=1;ignoreUntil=Date.now()+850}track.scrollLeft=autoPosition;}
   }
   requestAnimationFrame(tick);
 }
 requestAnimationFrame(tick);changePause();update();
 document.addEventListener('site:language',()=>{for(let i=0;i<tiles.length;i++){tiles[i].querySelector('.brand-category').textContent=t(sorted[i].category);tiles[i].setAttribute('aria-label',sorted[i].name+' — '+t(sorted[i].category))}if(active){selected.querySelector('strong').textContent=active.name;selected.querySelector('span').textContent=t(specialty[active.name]||active.category)}changePause()});
}
})();
/* Client-side engineering estimates with constraint checks. */
(()=>{
const area=document.querySelector('#tools');if(!area)return;
const t=s=>window.siteI18n?.t(s)||s;
const read=k=>{const e=area.querySelector('[data-tool="'+k+'"]');return e&&e.value.trim()!==''&&e.validity.valid?Number(e.value):NaN};
const nfmt=(n,d=0)=>n.toLocaleString('en-US',{maximumFractionDigits:d,minimumFractionDigits:d});
function calc(){
 const pn=read('poe-n'),pw=read('poe-w'),pr=read('poe-r'),cn=read('cam-n'),cb=read('cam-b'),cd=read('cam-d'),fk=read('fib-k'),fa=read('fib-a'),fc=read('fib-c');
 const vals={poe: [Math.ceil(pn*pw*(1+pr/100)),0,' W'],cam:[cn*cb*86400*cd/8/1e6,2,' TB'],fib:[fk*fa+fc,2,' dB']};
 for(const [k,[value,d,u]] of Object.entries(vals)){area.querySelector('[data-result="'+k+'"]').textContent=Number.isFinite(value)?nfmt(value,d)+u:t('Enter valid values')}
}
area.addEventListener('input',calc);document.addEventListener('site:language',calc);calc();
})();
