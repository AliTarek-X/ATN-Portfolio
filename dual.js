/* Appearance is independent of language, navigation and the smart-home simulation. */
(() => {
 const root=document.documentElement, buttons=[...document.querySelectorAll('[data-theme-choice]')];
 const mq=matchMedia('(prefers-reduced-motion: reduce)');
 const setTheme=(theme,animate=true)=>{
  const mode=theme==='dark'?'dark':'light';
  if(animate&&!mq.matches){root.classList.add('theme-transition');clearTimeout(window.atnThemeTimer);window.atnThemeTimer=setTimeout(()=>root.classList.remove('theme-transition'),800)}
  root.dataset.theme=mode;
  root.style.colorScheme=mode;
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.themeChoice===mode)));
  document.querySelectorAll('[data-light-src][data-dark-src]').forEach(img=>{const src=mode==='dark'?img.dataset.darkSrc:img.dataset.lightSrc;if(img.getAttribute('src')!==src)img.src=src});
  document.querySelector('meta[name=theme-color]').content=mode==='dark'?'#090f17':'#f1f3f3';
  try{localStorage.setItem('atn.v17.theme',mode)}catch{}
 };
 buttons.forEach(b=>b.addEventListener('click',()=>setTheme(b.dataset.themeChoice)));
 setTheme(root.dataset.theme,false);
 // Small pointer-driven reflections that move on card surfaces, not their text.
 if(matchMedia('(hover:hover) and (pointer:fine)').matches){
  document.addEventListener('pointermove',e=>{if(mq.matches)return;const card=e.target.closest('.practice,.credential-card,.case-editorial,.project-card-v7');if(!card)return;const b=card.getBoundingClientRect();card.style.setProperty('--reflect-x',((e.clientX-b.left)/b.width*100)+'%');card.style.setProperty('--reflect-y',((e.clientY-b.top)/b.height*100)+'%')},{passive:true});
 }
})();
