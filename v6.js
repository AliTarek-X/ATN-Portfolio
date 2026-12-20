(() => {
 'use strict';
 const $=id=>document.getElementById(id), t=v=>window.siteI18n.t(v);
 const scenes={welcome:{label:'Welcome',light:80,temp:23,open:true},cinema:{label:'Cinema',light:15,temp:22,open:false},sleep:{label:'Sleep',light:5,temp:24,open:false},away:{label:'Away',light:0,temp:27,open:false}};
 let state={...scenes.welcome}, mode='welcome';
 const visual=$('smart-visual'), slider=$('smart-light'), curtain=$('smart-curtain'), buttons=[...document.querySelectorAll('[data-smart-scene]')];
 function render(){
  const lit=state.light+'%', temp=state.temp+'°C', opened=t(state.open?'Open':'Closed');
  visual.style.setProperty('--light',state.light/100);visual.dataset.curtains=state.open?'open':'closed';
  $('smart-light-value').textContent=lit;$('smart-light-readout').textContent=lit;slider.value=state.light;
  $('smart-temperature').textContent=temp;$('smart-temp-readout').textContent=temp;
  $('smart-curtain-readout').textContent=opened;$('smart-curtain-button').textContent=opened;
  curtain.setAttribute('aria-pressed',String(state.open));
  $('smart-scene-label').textContent=t(mode==='manual'?'Manual':scenes[mode].label);
  $('smart-minus').disabled=state.temp<=16;$('smart-plus').disabled=state.temp>=30;
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.smartScene===mode)));
 }
 const manual=()=>{mode='manual';render()};
 buttons.forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.smartScene;state={...scenes[mode]};render()}));
 slider.addEventListener('input',()=>{state.light=Number(slider.value);manual()});
 curtain.addEventListener('click',()=>{state.open=!state.open;manual()});
 $('smart-minus').addEventListener('click',()=>{state.temp=Math.max(16,state.temp-1);manual()});
 $('smart-plus').addEventListener('click',()=>{state.temp=Math.min(30,state.temp+1);manual()});
 document.addEventListener('site:language',render);render();
 const dialog=$('credential-dialog'), image=$('credential-image'), close=$('credential-close');
 let opener=null;
 document.querySelectorAll('[data-cert-open]').forEach(a=>a.addEventListener('click',e=>{
  if(typeof dialog.showModal!=='function'||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();opener=a;image.src=a.dataset.certOpen;dialog.showModal();close.focus();
 }));
 close.addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
 dialog.addEventListener('close',()=>{image.removeAttribute('src');opener?.focus()});
})();
