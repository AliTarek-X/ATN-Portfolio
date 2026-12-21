/* Ambient intelligence: sparse, low-contrast animation; no interception of input. */
(() => {
 const mq=matchMedia('(prefers-reduced-motion: reduce)');
 const wind=matchMedia('(hover: hover) and (pointer: fine)');
 const TAU=Math.PI*2, rand=(i)=>{const n=Math.sin(i*75.12+2.8)*43758.5453;return n-Math.floor(n)};
 const fields=[...document.querySelectorAll('canvas[data-ambient]')].map((canvas,i)=>({canvas,ctx:canvas.getContext('2d'),visible:false,w:0,h:0,px:0,py:0,tx:0,ty:0,seed:i*97,dirty:true}));
 let last=0,raf=0;
 function resize(f){const box=f.canvas.getBoundingClientRect(),w=Math.round(box.width),h=Math.round(box.height);if(!w||!h)return false;if(w!==f.w||h!==f.h){f.w=w;f.h=h;const d=Math.min(devicePixelRatio||1,1.75);f.canvas.width=Math.round(w*d);f.canvas.height=Math.round(h*d);f.ctx.setTransform(d,0,0,d,0,0);f.dirty=true;}return true;}
 function draw(f,t){
  const {ctx,w,h,seed}=f;ctx.clearRect(0,0,w,h);const mobile=w<680;const count=mobile?34:66;
  f.px+=(f.tx-f.px)*.035;f.py+=(f.ty-f.py)*.035;
  const points=[];
  for(let i=0;i<count;i++){
   const s=i+seed,side=rand(s+300)>.5?1:-1;
   // Keep the name and major headings uncluttered; detail lives around their perimeter.
   const x=w*(.5+side*(.17+rand(s+8)*.31))+Math.sin(t*.13+s)*9+f.px*9;
   const y=h*(.12+rand(s+15)*.78)+Math.cos(t*.15+s*2)*7+f.py*8;
   const a=.12+.46*Math.pow(.5+.5*Math.sin(t*(.38+rand(s+11)*.42)+s*1.8),2);
   const r=.6+rand(s+20)*1.15;
   points.push({x,y,a,r,side});
   if(a>.42&&i%4===0){const glow=ctx.createRadialGradient(x,y,0,x,y,9);glow.addColorStop(0,'rgba(190,254,239,'+(a*.37)+')');glow.addColorStop(1,'rgba(190,254,239,0)');ctx.fillStyle=glow;ctx.fillRect(x-9,y-9,18,18)}
   ctx.fillStyle='rgba(208,245,235,'+a+')';ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();
   if(i%11===0){ctx.strokeStyle='rgba(192,238,225,'+(a*.6)+')';ctx.lineWidth=.65;ctx.beginPath();ctx.moveTo(x-4,y);ctx.lineTo(x+4,y);ctx.moveTo(x,y-4);ctx.lineTo(x,y+4);ctx.stroke()}
  }
  const range=mobile?69:115;for(let i=0;i<points.length;i++){for(let j=i+1;j<points.length;j++){const a=points[i],b=points[j];if(a.side!==b.side)continue;const d=Math.hypot(a.x-b.x,a.y-b.y);if(d>range||d<19)continue;const pulse=(.5+.5*Math.sin(t*.34+i*.55));ctx.strokeStyle='rgba(155,220,206,'+((1-d/range)*.23*pulse)+')';ctx.lineWidth=.65;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}}
  // A few thin radar circles, offset from the central typography.
  for(let i=0;i<(mobile?2:4);i++){
   const x=w*(i%2?.87:.13),y=h*(i<2?.29:.73),r=Math.min(w,h)*(.055+.024*(i%2));
   const phase=(t*.12+i*.34)%1,alpha=.08+.1*Math.sin(phase*Math.PI);
   ctx.strokeStyle='rgba(162,228,219,'+alpha+')';ctx.lineWidth=.7;ctx.setLineDash([10,16]);ctx.beginPath();ctx.arc(x,y,r,t*.08+i,TAU+t*.08+i);ctx.stroke();ctx.setLineDash([]);
   ctx.strokeStyle='rgba(162,228,219,'+((1-phase)*.13)+')';ctx.beginPath();ctx.arc(x,y,r+phase*22,0,TAU);ctx.stroke()
  }
 }
 function schedule(){if(!raf&&!document.hidden&&fields.some(f=>f.visible))raf=requestAnimationFrame(loop)}
 function loop(now){raf=0;if(document.hidden)return;if(now-last>33){last=now;for(const f of fields){if(!f.visible||!resize(f)||(mq.matches&&!f.dirty))continue;draw(f,mq.matches?0:now*.001);f.dirty=false;}}if(!mq.matches)schedule();}
 const observer=new IntersectionObserver(entries=>{for(const e of entries){const f=fields.find(o=>o.canvas===e.target);if(f){f.visible=e.isIntersecting;f.dirty=true}}schedule()},{threshold:.04});
 for(const f of fields){observer.observe(f.canvas);const parent=f.canvas.parentElement;parent.addEventListener('pointermove',e=>{if(mq.matches||!wind.matches)return;const r=parent.getBoundingClientRect();f.tx=(e.clientX-r.left)/r.width-.5;f.ty=(e.clientY-r.top)/r.height-.5;});parent.addEventListener('pointerleave',()=>{f.tx=f.ty=0})}
 window.addEventListener('resize',()=>{fields.forEach(f=>f.dirty=true);schedule()});
 document.addEventListener('visibilitychange',schedule);mq.addEventListener('change',()=>{fields.forEach(f=>f.dirty=true);schedule()});
 const stage=document.getElementById('litardha-showcase');
 if(stage){stage.addEventListener('pointermove',e=>{if(mq.matches||!wind.matches)return;const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;stage.style.setProperty('--px',(-y*5)+'deg');stage.style.setProperty('--py',(x*6)+'deg');stage.style.setProperty('--mx',(x*12)+'px');stage.style.setProperty('--my',(y*10)+'px')});stage.addEventListener('pointerleave',()=>{for(const name of ['--px','--py','--mx','--my'])stage.style.removeProperty(name)})}
 for(const box of document.querySelectorAll('.recitation-wave,.device-wave')){const n=box.classList.contains('device-wave')?29:48;for(let i=0;i<n;i++){const bar=document.createElement('i');bar.style.setProperty('--wave',(20+rand(i+17)*76)+'%');bar.style.setProperty('--delay',(-rand(i+45)*1.8)+'s');box.append(bar)}}
})();
