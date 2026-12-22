(() => {
'use strict';
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const scenes=$$('.scene'), nav=$$('.chapters button'), music=$('#score'), power=$('#commissioning'), journey=$('#journey');
document.documentElement.classList.add('js');
const T=[0,8,24,40,56,66.6667,77.3333,90.6667,109.3333,117.3333], end=T.at(-1), LAST=scenes.length-1;
const dict={
 "ar": {
  "skip": "اقرأ القصة",
  "identity": "رحلة مهنية",
  "watch": "شاهد الفيلم",
  "explore": "استكشف بالتمرير",
  "replay-boot": "أعد لحظة التشغيل",
  "replay": "أعد الفيلم",
  "closing": "الأفضل لم يأتِ بعد. وللقصة بقية.",
  "note-title": "من التجربة إلى الخبرة.",
  "note-body": "تجربة مهنية حقيقية أُعيد سردها بمشاهد توضيحية وموسيقى تصويرية أصلية. لم تُنشر أسماء العملاء أو تفاصيلهم الخاصة.",
  "read": "اقرأ القصة كاملة",
  "close": "إغلاق القصة",
  "off": "الصوت: مغلق",
  "on": "الصوت: يعمل",
  "soundFail": "تشغيل الصوت",
  "booting": "بدء التشغيل…",
  "online": "الأنظمة تعمل",
  "auto": "عرض سينمائي",
  "manual": "استكشاف",
  "paused": "متوقف مؤقتًا",
  "finished": "انتهى الفيلم",
  "play": "تشغيل الفيلم",
  "pause": "إيقاف الفيلم مؤقتًا",
  "ch0-kicker": "2025",
  "ch0-title": "العام الذي غيّر<br>كل شيء.",
  "ch0-body": "من غبار الموقع إلى أبعد من الحدود.",
  "ch0-beat": "حكاية انتقال من التنفيذ إلى هندسة الحلول.",
  "nav0": "البداية",
  "ch1-kicker": "صيف 2025",
  "ch1-title": "كانت المسؤولية<br>أكبر من المسمى.",
  "ch1-body": "كنت أتعامل مع المشكلات الفنية في أنظمة التيار الخفيف، ثم جاء التحدي: تولّي مسؤولية تنفيذ مشروع كبير بعد بدء العمل فيه.",
  "ch1-beat": "تسلّمت الرسومات والتنسيق الفني، وواجهت الاستشاريين بنفسي. أصبحت مسؤولًا عن القرار والتنفيذ.",
  "nav1": "المسؤولية",
  "ch2-kicker": "في قلب الموقع",
  "ch2-title": "من الورق.<br>إلى الأرض.",
  "ch2-body": "حرارة الصيف، الحفر، ومسارات التمديدات. كنت أتنقل بين الأوتوكاد والموقع، وأتابع المواد والفنيين ومراحل التنفيذ.",
  "ch2-beat": "كنت أعمل بجانب الفريق حين يقتضي الأمر. كل يوم كان يضيف شيئًا إلى المشروع، وإلى خبرتي.",
  "nav2": "التنفيذ",
  "ch3-kicker": "لحظة التشغيل",
  "ch3-title": "ثم…<br>أضاء كل شيء.",
  "ch3-body": "وصلت الكهرباء إلى الراك الرئيسي. أضاءت مؤشرات الشبكة تباعًا، وظهرت الصور على الشاشات، وبدأت الأنظمة تعمل.",
  "ch3-beat": "نجحت الاختبارات واكتمل التسليم. ما كان رسومات وقرارات وعرقًا على الأرض أصبح منظومةً تعمل أمام عيني.",
  "nav3": "التشغيل",
  "ch4-kicker": "بعد الافتتاح",
  "ch4-title": "كانت تلك القهوة<br>مختلفة.",
  "ch4-body": "لم أغادر قبل أن أُكمل مهمتي. وفي يوم الافتتاح، أغلقت هذا الفصل من مسيرتي.",
  "ch4-beat": "عدت لاحقًا لأشرب قهوتي. هذه المرة لم أكن أحمل مسؤولية المشروع؛ كنت أحمل ما تعلمته منه.",
  "nav4": "التسليم",
  "ch5-kicker": "يناير 2026 · مصر إلى السعودية",
  "ch5-title": "ثم جاء<br>الأفق الجديد.",
  "ch5-body": "غادرت مصر إلى السعودية، ومعي خبرة لم تُكتسب من الكتب وحدها، بل من المسؤولية والمواقف والقرارات.",
  "ch5-beat": "لم أكن أبدأ من الصفر؛ كنت أبدأ فصلًا جديدًا بما بنيته بالفعل.",
  "nav5": "السفر",
  "ch6-kicker": "السعودية · 2026",
  "ch6-title": "تغيّر السؤال.<br>واتّسع التفكير.",
  "ch6-body": "في سوق جديد، انتقلت من معالجة التحديات أثناء التنفيذ إلى دراسة الاحتياجات قبل أن يبدأ التنفيذ نفسه.",
  "ch6-beat": "لم يعد السؤال فقط: كيف يعمل النظام؟ بل كيف نصمم الحل الأنسب فنيًا وتجاريًا؟",
  "nav6": "التحوّل",
  "ch7-kicker": "Technical Pre-Sales · ELV & ICT",
  "ch7-title": "هندسة الحلول.<br>وصناعة القيمة.",
  "ch7-body": "أدرس المخططات، وأبني حلولًا متكاملة للشبكات وأنظمة التيار الخفيف، وأُعد التصاميم المبدئية والتغطيات والمستندات الفنية.",
  "ch7-beat": "من جداول الكميات والتسعير إلى التنسيق مع الموردين والاستشاريين، أصبح دوري هو الربط بين التفاصيل الهندسية والقيمة التي يحتاجها المشروع.",
  "nav7": "هندسة الحلول",
  "ch8-kicker": "2025 — 2026",
  "ch8-title": "TO BE CONTINUED...",
  "ch8-body": "2025 غيّر حدود ما كنت أعتقد أنني قادر عليه.",
  "ch8-beat": "2026 وسّع آفاق ما يمكنني تحقيقه.",
  "nav8": "وللقصة بقية"
 },
 "en": {
  "skip": "Read the story",
  "identity": "PROFESSIONAL JOURNEY",
  "watch": "Watch the film",
  "explore": "Explore by scrolling",
  "replay-boot": "Replay the power-on",
  "replay": "Replay the film",
  "closing": "The best is yet to come.",
  "note-title": "From experience to expertise.",
  "note-body": "A true professional experience retold through illustrative visuals and an original score. No client names or confidential details are included.",
  "read": "Read the full story",
  "close": "Close the story",
  "off": "Sound: off",
  "on": "Sound: on",
  "soundFail": "Enable sound",
  "booting": "Powering up…",
  "online": "Systems online",
  "auto": "Film mode",
  "manual": "Explore",
  "paused": "Paused",
  "finished": "Film complete",
  "play": "Play film",
  "pause": "Pause film",
  "ch0-kicker": "2025",
  "ch0-title": "The Year That<br>Changed Everything.",
  "ch0-body": "From the dust of the site to a new horizon.",
  "ch0-beat": "A journey from field execution to solutions engineering.",
  "nav0": "The beginning",
  "ch1-kicker": "Summer 2025",
  "ch1-title": "A responsibility<br>beyond the title.",
  "ch1-body": "I had been resolving technical issues across ELV systems. Then came a challenge: taking over a major project already under construction.",
  "ch1-beat": "I took on the drawings, technical coordination and consultant meetings. The decisions and delivery were now my responsibility.",
  "nav1": "Responsibility",
  "ch2-kicker": "On site",
  "ch2-title": "From drawings.<br>To the ground.",
  "ch2-body": "Summer heat, excavation and infrastructure routes. I moved between AutoCAD and the site, coordinating materials, technicians and execution.",
  "ch2-beat": "Whenever needed, I worked alongside the team. Each day added something to the project — and to my experience.",
  "nav2": "Execution",
  "ch3-kicker": "The moment of commissioning",
  "ch3-title": "And then…<br>everything came to life.",
  "ch3-body": "Power reached the main rack. Network indicators lit up one by one, images appeared on the screens, and the systems began to come online.",
  "ch3-beat": "The tests succeeded. Delivery was completed. What had been drawings, decisions and hard work became a living system before my eyes.",
  "nav3": "Commissioning",
  "ch4-kicker": "After the opening",
  "ch4-title": "That coffee<br>felt different.",
  "ch4-body": "I stayed until my work was complete. On opening day, I closed that chapter of my career.",
  "ch4-beat": "Later I returned for a coffee. This time, I was no longer carrying the project — I was carrying what it had taught me.",
  "nav4": "Delivery",
  "ch5-kicker": "January 2026 · Egypt to Saudi Arabia",
  "ch5-title": "Then came<br>a new horizon.",
  "ch5-body": "I left Egypt for Saudi Arabia, carrying experience earned not just from books, but through responsibility, decisions and real situations.",
  "ch5-beat": "I was not starting from zero. I was building a new chapter on everything I had learned.",
  "nav5": "Departure",
  "ch6-kicker": "Saudi Arabia · 2026",
  "ch6-title": "A new question.<br>A wider perspective.",
  "ch6-body": "In a new market, I moved from solving challenges during execution to understanding needs before a project begins.",
  "ch6-beat": "The question was no longer simply how a system works — but how to engineer the right technical and commercial solution.",
  "nav6": "Transformation",
  "ch7-kicker": "Technical Pre-Sales · ELV & ICT",
  "ch7-title": "Engineering solutions.<br>Creating value.",
  "ch7-body": "I study drawings, design integrated network and ELV solutions, and develop concepts, coverage plans and technical submissions.",
  "ch7-beat": "From bills of quantities and pricing to vendor and consultant coordination, my role now connects engineering detail with the value a project needs.",
  "nav7": "Solutions",
  "ch8-kicker": "2025 — 2026",
  "ch8-title": "TO BE CONTINUED...",
  "ch8-body": "2025 changed what I believed I could do.",
  "ch8-beat": "2026 expanded where I could do it.",
  "nav8": "To be continued"
 }
};
let lang='ar', active=0, mode='manual', filmTime=0, startedAt=0, startTime=0, animation=0, scheduled=0, enabled=false, soundChoice=null, audioDenied=false, booted=false, bootTimers=[], position=[], previousY=0, seeking=false, deferredSeek=null, musicRequest=0, manualBlock=false;
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x)), ease=x=>x*x*(3-2*x);
Object.assign(dict.ar,{'portfolio-back':'العودة للبورتفوليو','portfolio-engineering':'استكشف الخبرات الهندسية','portfolio-profile':'النبذة المهنية'});
Object.assign(dict.en,{'portfolio-back':'Back to portfolio','portfolio-engineering':'Explore engineering','portfolio-profile':'Professional profile'});
const word=k=>dict[lang][k]||k;
const sec=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');
for(let i=0;i<12;i++)$('#lights').append(document.createElement('i'));
const leds=$$('#lights i');
function chapterAt(t){let i=0;while(i<LAST&&t>=T[i+1])i++;return i}
function updateUI(){
 const filmMode=mode==='auto'||mode==='paused';
 document.body.classList.toggle('film-mode',filmMode);
 const local=filmTime-T[active], span=T[active+1]-T[active];
 scenes[active].classList.toggle('reveal-beat',!filmMode||local>=Math.min(6,span*.40));
 $('#chapter-label').textContent=word('nav'+active);
 $('#mode-label').textContent=word(mode);
 $('#play').setAttribute('aria-pressed',String(mode==='auto'));
 $('#play').setAttribute('aria-label',word(mode==='auto'?'pause':'play'));
 $('#sound').setAttribute('aria-pressed',String(enabled));
 $('#sound-label').textContent=word(enabled?'on':audioDenied?'soundFail':'off');
 $('#sound').setAttribute('aria-label',word(enabled?'on':'off'));
 $('#boot-label').textContent=word(booted?'online':'booting');
 $('#time').textContent=sec(clamp(filmTime,0,end))+' / '+sec(end);
 $('#progress').style.width=(clamp(filmTime/end,0,1)*100)+'%';
}
function transcript(){
 const full=$('#full-story');full.replaceChildren();
 for(let i=1;i<=LAST;i++){const a=document.createElement('article'),h=document.createElement('h3'),p=document.createElement('p'),b=document.createElement('p');h.textContent=word('ch'+i+'-kicker');p.textContent=word('ch'+i+'-body');b.textContent=word('ch'+i+'-beat');a.append(h,p,b);full.append(a)}
 const p=document.createElement('p');p.textContent=word('closing');full.append(p);
 $('#readStory').textContent=word(full.hidden?'read':'close');
}
function setLanguage(value){
 lang=value;try{localStorage.setItem('atn.language',lang)}catch{}document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 $$('[data-i]').forEach(e=>{if(e.dataset.i!=='read')e.innerHTML=word(e.dataset.i)});
 $('#lang').textContent=lang==='ar'?'EN':'عربي';$('#lang').setAttribute('aria-label',lang==='ar'?'Switch to English':'التبديل إلى العربية');
 nav.forEach((button,i)=>button.setAttribute('aria-label',word('nav'+i)));
 transcript();updateUI();measure();schedule();
}
$('#lang').addEventListener('click',()=>setLanguage(lang==='ar'?'en':'ar'));
$('#readStory').addEventListener('click',()=>{const f=$('#full-story');f.hidden=!f.hidden;$('#readStory').setAttribute('aria-expanded',String(!f.hidden));transcript()});
function measure(){position=scenes.map(e=>window.scrollY+e.getBoundingClientRect().top);}
function clearBoot(){
 bootTimers.forEach(clearTimeout);bootTimers=[];booted=false;power.classList.remove('booting','boot-finished');leds.forEach(e=>e.classList.remove('on'));updateUI();
}
function boot(){
 clearBoot();if(reduced.matches){leds.forEach(e=>e.classList.add('on'));power.classList.add('booting','boot-finished');booted=true;updateUI();return}
 void power.offsetWidth;power.classList.add('booting');
 leds.forEach((e,i)=>bootTimers.push(setTimeout(()=>e.classList.add('on'),150+i*140)));
 bootTimers.push(setTimeout(()=>{booted=true;power.classList.add('boot-finished');updateUI()},2180));
}
function seek(t){
 const x=clamp(t,0,end-.15);
 if(music.readyState<1){deferredSeek=x;return;}
 try{music.currentTime=x;deferredSeek=null}catch{deferredSeek=x}
}
music.addEventListener('loadedmetadata',()=>{if(deferredSeek!==null)seek(deferredSeek)});
function playAudio(){
 if(!enabled)return;
 const req=++musicRequest;
 music.play().catch(()=>{if(req!==musicRequest)return;audioDenied=true;enabled=false;updateUI()});
}
function haltAudio(){musicRequest++;music.pause()}
function setSound(value, fromGesture=false){
 enabled=value;audioDenied=false;
 if(value){
   if(fromGesture||music.paused){seek(mode==='auto'||mode==='paused'?filmTime:T[active]);}
   music.volume=.84;playAudio();
 }else haltAudio();
 updateUI();
}
$('#sound').addEventListener('click',()=>{soundChoice=!enabled;setSound(soundChoice,true)});
music.addEventListener('error',()=>{enabled=false;audioDenied=true;updateUI()});
music.addEventListener('timeupdate',()=>{
 if(mode==='manual'&&enabled&&music.currentTime>=T[active+1]-.15){haltAudio();seek(T[active]);}
});
function setActive(i){
 if(active===i)return;
 const prior=active;active=i;
 scenes.forEach((s,j)=>{s.classList.toggle('active',j===i);s.classList.remove('reveal-beat')});
 nav.forEach((n,j)=>j===i?n.setAttribute('aria-current','step'):n.removeAttribute('aria-current'));
 if(i===3)boot();else if(prior===3)clearBoot();
 if(mode==='manual'&&enabled&&!manualBlock){seek(T[i]);playAudio()}
 updateUI();
}
function currentIndex(){const middle=window.scrollY+window.innerHeight*.49;let i=0;while(i<LAST&&middle>=position[i+1])i++;return i}
function animateVisuals(i){
 if(reduced.matches)return;
 for(let j=Math.max(0,i-1);j<=Math.min(LAST,i+1);j++){const r=scenes[j].getBoundingClientRect(),part=clamp(-r.top/Math.max(1,r.height),-1,1);
 scenes[j].style.setProperty('--zoom',(1.022+Math.abs(part)*.035).toFixed(4));
 scenes[j].style.setProperty('--shift',(-part*13).toFixed(2)+'px');
 }
}
function updateScroll(){
 scheduled=0;
 const y=window.scrollY;const past=y>position[LAST]+scenes[LAST].offsetHeight-window.innerHeight*.30;
 document.body.classList.toggle('past-journey',past);
 if(mode!=='auto'){
  const i=currentIndex();setActive(i);
  if(mode==='manual'){const part=clamp((y-position[i])/Math.max(1,(position[i+1]??position[i]+scenes[i].offsetHeight)-position[i]),0,1);
    filmTime=T[i]+part*(T[i+1]-T[i]);updateUI()}
 }
 animateVisuals(active);
 if(past&&enabled)haltAudio();
 previousY=y;
}
function schedule(){if(!scheduled)scheduled=requestAnimationFrame(updateScroll)}
function viewPosition(i){return position[i]+Math.max(0,scenes[i].offsetHeight-window.innerHeight)}
function go(i,scroll='smooth'){
 measure();window.scrollTo({top:viewPosition(clamp(i,0,LAST)),behavior:reduced.matches?'instant':scroll});
}
function manualControl(){
 if(mode==='auto') {
  cancelAnimationFrame(animation);animation=0;mode='manual';manualBlock=true;
  // Hand the film back to the viewer immediately; preserve optional music.
  setActive(currentIndex());manualBlock=false;
  if(enabled){seek(T[active]);playAudio()}
 }else if(mode==='paused'||mode==='finished'){mode='manual';if(enabled){seek(T[active]);playAudio()}}
 updateUI();schedule();
}
function frame(now){
 if(mode!=='auto')return;
 filmTime=clamp(startTime+(now-startedAt)/1000,0,end);
 const i=chapterAt(filmTime);
 let y=viewPosition(i);
 const boundary=T[i+1],transition=1.05;
 if(i<LAST&&filmTime>boundary-transition&&!reduced.matches){
  y+=(viewPosition(i+1)-viewPosition(i))*ease(clamp((filmTime-(boundary-transition))/transition,0,1));
 }
 if(Math.abs(window.scrollY-y)>1)window.scrollTo({top:y,behavior:'instant'});
 setActive(i);animateVisuals(i);if(!reduced.matches){const f=clamp((filmTime-T[i])/(T[i+1]-T[i]),0,1);scenes[i].style.setProperty('--zoom',(1.035+f*.065).toFixed(4));scenes[i].style.setProperty('--shift',(-f*12).toFixed(2)+'px')}updateUI();
 if(filmTime>=end){mode='finished';animation=0;haltAudio();updateUI();return;}
 animation=requestAnimationFrame(frame);
}
function startFilm(from=0,withMusic=true){
 cancelAnimationFrame(animation);measure();filmTime=clamp(from,0,end-.01);
 startTime=filmTime;startedAt=performance.now();mode='auto';
 const i=chapterAt(filmTime);setActive(i);
 if(i===3&&filmTime<T[3]+.25)boot();
 go(i,'instant');
 if(withMusic&&soundChoice!==false){enabled=true;audioDenied=false;}
 if(enabled){seek(filmTime);music.volume=.84;playAudio()}else haltAudio();
 updateUI();animation=requestAnimationFrame(frame);
}
function pauseFilm(){
 if(mode!=='auto')return;cancelAnimationFrame(animation);animation=0;mode='paused';haltAudio();updateUI();
}
$('#startFilm').addEventListener('click',()=>startFilm(0,true));
$('#replay').addEventListener('click',()=>startFilm(0,true));
$('#explore').addEventListener('click',()=>{manualControl();go(1)});
$('#play').addEventListener('click',()=>{
 if(mode==='auto')pauseFilm();else if(mode==='finished'||filmTime>=end-.1)startFilm(0,true);
 else startFilm(mode==='paused'?filmTime:T[active],true);
});
$('#replayBoot').addEventListener('click',()=>{if(mode==='auto')pauseFilm();boot();if(enabled){mode='manual';seek(T[3]);playAudio();updateUI()}});
nav.forEach((button,i)=>button.addEventListener('click',()=>{manualControl();go(i)}));

window.addEventListener('wheel',manualControl,{passive:true});
window.addEventListener('touchstart',e=>{if(!e.target.closest('button,a'))manualControl()},{passive:true});
window.addEventListener('touchmove',()=>{if(mode==='auto')manualControl()},{passive:true});
window.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&!e.target.closest('button,a')&&mode==='auto')manualControl()},{passive:true});
window.addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(e.key)&&!e.target.closest('button,a,input'))manualControl()});
window.addEventListener('scroll',schedule,{passive:true});
window.addEventListener('resize',()=>{measure();schedule()},{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(mode==='auto')pauseFilm();else haltAudio()}else if(mode==='manual'&&enabled&&!document.body.classList.contains('past-journey'))playAudio()});
if(document.fonts?.ready)document.fonts.ready.then(()=>{measure();schedule()});
let initialLanguage='en';try{if(localStorage.getItem('atn.language')==='ar')initialLanguage='ar'}catch{}measure();setLanguage(initialLanguage);schedule();
})();
