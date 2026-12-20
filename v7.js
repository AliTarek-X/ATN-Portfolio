(() => {
 'use strict';
 const $=id=>document.getElementById(id), t=v=>window.siteI18n.t(v);
 const names={living:'Living room',dining:'Dining room',bedroom:'Bedroom',entry:'Entrance'},rooms=Object.keys(names),colors={warm:'#ffd698',neutral:'#f6f5e8',cool:'#a4d9ff',blue:'#83a4ff',rose:'#f4a6c8'};
 const scenes={
 welcome:{name:'Welcome',light:[80,65,35,70],curtain:[75,65,55,0],color:'warm',temp:23,fan:'auto',tv:false,av:false,locked:false,open:false,occupied:true,night:false},
 cinema:{name:'Cinema',light:[15,10,10,20],curtain:[0,0,0,0],color:'blue',temp:22,fan:'low',tv:true,av:true,locked:true,open:false,occupied:true,night:true},
 relax:{name:'Relax',light:[40,30,25,20],curtain:[30,30,30,0],color:'rose',temp:24,fan:'low',tv:false,av:true,locked:true,open:false,occupied:true,night:true},
 dinner:{name:'Dinner',light:[45,90,20,35],curtain:[45,45,30,0],color:'warm',temp:23,fan:'medium',tv:false,av:true,locked:true,open:false,occupied:true,night:true},
 sleep:{name:'Sleep',light:[0,0,5,0],curtain:[0,0,0,0],color:'warm',temp:24,fan:'low',tv:false,av:false,locked:true,open:false,occupied:false,night:true},
 morning:{name:'Morning',light:[45,55,65,60],curtain:[100,100,100,0],color:'neutral',temp:23,fan:'auto',tv:false,av:true,locked:false,open:false,occupied:true,night:false},
 away:{name:'Away',light:[0,0,0,0],curtain:[0,0,0,0],color:'neutral',temp:27,fan:'off',tv:false,av:false,locked:true,open:false,occupied:false,night:false},
 eco:{name:'Eco',light:[20,20,10,15],curtain:[80,80,80,0],color:'neutral',temp:26,fan:'low',tv:false,av:false,locked:true,open:false,occupied:true,night:false}
 };
 let state, room='living', scene='welcome', view='experience', rule=false, events=[];
 const button=(id,pressed)=>$(id).setAttribute('aria-pressed',String(pressed));
 const activeName=()=>scene==='manual'?'Manual':scenes[scene].name;
 function newEvent(key,detail=''){events.unshift({key,detail,time:new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit'})});events=events.slice(0,3)}
 function applyScene(key,log=true){
   scene=key;const p=scenes[key];state={...p,zones:Object.fromEntries(rooms.map((r,i)=>[r,{light:p.light[i],curtain:p.curtain[i],color:p.color}]))};
   if(log)newEvent('Scene applied',p.name);applyRule();render();
 }
 function applyRule(){
  if(rule&&state.night&&state.occupied&&state.zones.entry.light<70){state.zones.entry.light=70;newEvent('Rule executed','Entrance')}
 }
 function manual(key,detail=''){scene='manual';newEvent(key,detail);applyRule();render()}
 function calculateLoad(){const lights=rooms.reduce((sum,r,i)=>sum+[65,45,35,20][i]*state.zones[r].light/100,0);const fan={off:0,low:45,medium:75,high:110,auto:65}[state.fan];const climate=state.fan==='off'?0:fan+Math.max(0,27-state.temp)*85;return Math.round(lights+climate+(state.tv?90:0)+(state.av?35:0)+12)}
 function renderEvents(){
  $('hc-events').replaceChildren(...events.map(e=>{const li=document.createElement('li'),time=document.createElement('time');time.textContent=e.time;time.dir='ltr';li.append(time,document.createTextNode(t(e.key)+(e.detail?' · '+t(e.detail):'')));return li}));
 }
 function render(){
  const z=state.zones[room];
  $('hc-active').textContent=t(activeName());$('hc-room-title').textContent=t(names[room]);$('hc-env-label').textContent=t(state.night?'Night':'Day');$('hc-experience').dataset.night=String(state.night);
  $('hc-plan').dataset.occupied=String(state.occupied);
  document.querySelectorAll('[data-hc-room]').forEach(el=>{
   const r=el.dataset.hcRoom,z=state.zones[r];
   el.style.setProperty('--level',z.light/100);el.style.setProperty('--lamp',colors[z.color]);el.style.setProperty('--curtain',z.curtain+'%');
   el.setAttribute('aria-pressed',String(room===r));el.dataset.tv=String(state.tv);el.dataset.av=String(state.av);el.dataset.open=String(state.open);el.dataset.locked=String(state.locked);
   el.querySelector('[data-hc-room-level]').textContent=z.light+'%';
  });
  $('hc-light').value=z.light;$('hc-light-value').textContent=z.light+'%';$('hc-curtain').value=z.curtain;$('hc-curtain-value').textContent=room==='entry'?'—':z.curtain+'%';$('hc-curtain').disabled=room==='entry';
  document.querySelectorAll('[data-hc-color]').forEach(el=>el.setAttribute('aria-pressed',String(z.color===el.dataset.hcColor)));
  $('hc-temperature').textContent=state.temp+'°C';$('hc-temp-summary').textContent=state.temp+'°C';$('hc-temp-minus').disabled=state.temp===16;$('hc-temp-plus').disabled=state.temp===30;$('hc-fan').value=state.fan;
  button('hc-tv-toggle',state.tv);button('hc-av-toggle',state.av);button('hc-lock-toggle',state.locked);button('hc-door-toggle',state.open);button('hc-motion-toggle',state.occupied);button('hc-night-toggle',state.night);$('hc-auto').checked=rule;
  $('hc-security-summary').textContent=t(state.open?'Door is open':state.locked?'Locked':'Unlocked');$('hc-occupancy-summary').textContent=t(state.occupied?'Detected':'Not detected');$('hc-power').textContent=calculateLoad().toLocaleString('en-US')+' W';
  $('hc-flow-input').textContent=t(activeName());$('hc-flow-rule').textContent=t(rule?'Presence rule active':'Presence rule inactive');
  document.querySelectorAll('[data-hc-scene]').forEach(el=>el.setAttribute('aria-pressed',String(scene===el.dataset.hcScene)));
  document.querySelectorAll('[data-hc-view]').forEach(el=>el.setAttribute('aria-pressed',String(view===el.dataset.hcView)));
  $('hc-engineering').hidden=view!=='engineering';$('hc-experience').hidden=view!=='experience';
  renderEvents();
 }
 document.querySelectorAll('[data-hc-room]').forEach(el=>el.addEventListener('click',()=>{room=el.dataset.hcRoom;newEvent('Room selected',names[room]);render()}));
 document.querySelectorAll('[data-hc-scene]').forEach(el=>el.addEventListener('click',()=>applyScene(el.dataset.hcScene)));
 document.querySelectorAll('[data-hc-view]').forEach(el=>el.addEventListener('click',()=>{view=el.dataset.hcView;render()}));
 $('hc-light').addEventListener('input',()=>{state.zones[room].light=+$('hc-light').value;scene='manual';render()});
 $('hc-light').addEventListener('change',()=>manual('Lighting adjusted',names[room]));
 $('hc-curtain').addEventListener('input',()=>{state.zones[room].curtain=+$('hc-curtain').value;scene='manual';render()});
 $('hc-curtain').addEventListener('change',()=>manual('Curtains adjusted',names[room]));
 document.querySelectorAll('[data-hc-color]').forEach(el=>el.addEventListener('click',()=>{state.zones[room].color=el.dataset.hcColor;manual('Lighting color changed',names[room])}));
 $('hc-temp-minus').addEventListener('click',()=>{state.temp=Math.max(16,state.temp-1);manual('Temperature adjusted')});$('hc-temp-plus').addEventListener('click',()=>{state.temp=Math.min(30,state.temp+1);manual('Temperature adjusted')});
 $('hc-fan').addEventListener('change',()=>{state.fan=$('hc-fan').value;manual('Fan speed changed')});
 $('hc-tv-toggle').addEventListener('click',()=>{state.tv=!state.tv;manual('TV changed')});
 $('hc-av-toggle').addEventListener('click',()=>{state.av=!state.av;manual('Audio changed')});
 $('hc-lock-toggle').addEventListener('click',()=>{if(state.open){newEvent('Door must be closed before locking');render();return}state.locked=!state.locked;manual('Lock changed')});
 $('hc-door-toggle').addEventListener('click',()=>{if(state.locked){newEvent('Unlock the door before opening');render();return}state.open=!state.open;manual('Door changed')});
 $('hc-motion-toggle').addEventListener('click',()=>{state.occupied=!state.occupied;manual('Occupancy changed')});
 $('hc-night-toggle').addEventListener('click',()=>{state.night=!state.night;manual('Environment changed')});
 $('hc-auto').addEventListener('change',()=>{rule=$('hc-auto').checked;manual(rule?'Rule enabled':'Rule disabled')});
 $('hc-reset').addEventListener('click',()=>{room='living';view='experience';rule=false;events=[];newEvent('Reset completed');applyScene('welcome',false)});
 document.addEventListener('site:language',render);applyScene('welcome');
 // Qarar conceptual demo. All representations are illustrative, not application screenshots.
 const qviews={overview:{title:'Business overview',cards:['Operations','Reporting','Workspace'],notes:['Activity overview','Structured data','Central control'],graph:'Activity pattern',table:'Recent activity',heights:[30,46,36,60,54,72,48,64,78,58,88,74]},workflow:{title:'Workflow overview',cards:['Task structure','Related records','Review points'],notes:['Review structure','Structured data','Review points'],graph:'Workflow pattern',table:'Workflow steps',heights:[40,40,63,63,63,82,82,82,58,58,35,35]},reporting:{title:'Reporting overview',cards:['Data groupings','Report views','Decision support'],notes:['Structured data','Review structure','Activity overview'],graph:'Reporting layout',table:'Report sections',heights:[18,60,36,84,26,66,76,45,90,54,70,35]}};
 let qview='overview';
 const qcontent=$('qarar-demo-content');
 function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=t(text);return e}
 function renderQarar(){
  if(!qcontent)return;
  const q=qviews[qview],title=el('div','erp-title');title.append(el('b','',q.title),el('span','','Interface concept'));
  const metrics=el('div','erp-metrics');q.cards.forEach((card,i)=>{const cell=el('div');cell.append(el('span','',card),el('b','','—'),el('small','',q.notes[i]));metrics.append(cell)});
  const graph=el('div','erp-graph'),bars=el('div','graph-bars'),labels=el('div','graph-labels');q.heights.forEach(h=>{const i=document.createElement('i');i.style.setProperty('--h',h+'%');bars.append(i)});labels.append(el('span','','Activity'),el('span','','Period'));graph.append(el('span','',q.graph),bars,labels);
  const table=el('div','erp-table'),head=el('div');head.append(el('b','',q.table),el('span','','Overview'));table.append(head,el('i'),el('i'),el('i'));
  qcontent.replaceChildren(title,metrics,graph,table);
  document.querySelectorAll('[data-qarar-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.qararView===qview)));
  const side=document.querySelectorAll('.erp-layout aside>div');side.forEach((e,i)=>e.classList.toggle('erp-active',i===({overview:0,workflow:1,reporting:2}[qview])));
 }
 document.querySelectorAll('[data-qarar-view]').forEach(b=>b.addEventListener('click',()=>{qview=b.dataset.qararView;renderQarar()}));
 document.addEventListener('site:language',renderQarar);renderQarar();
 // Retain the original certificate documents and accessible viewer.
 const dialog=$('credential-dialog'),image=$('credential-image'),close=$('credential-close');let opener=null;
 document.querySelectorAll('[data-cert-open]').forEach(a=>a.addEventListener('click',e=>{if(typeof dialog.showModal!=='function'||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();opener=a;image.src=a.dataset.certOpen;dialog.showModal();close.focus()}));
 close.addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
 dialog.addEventListener('close',()=>{image.removeAttribute('src');opener?.focus()});
})();
