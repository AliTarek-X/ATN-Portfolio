(() => {
'use strict';
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const scenes=$$('.scene'), nav=$$('.chapters button'), music=$('#score'), power=$('#commissioning'), journey=$('#journey');
document.documentElement.classList.add('js');
const T=[0,9,27,48,69,83,99,116,138,155,168], end=T.at(-1), LAST=scenes.length-1;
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
// V19 — more complete narrative, no scrolling animation during automatic playback.
for(const lang of ['en','ar']){const d=dict[lang];for(const key of ['kicker','title','body','beat'])d['ch9-'+key]=d['ch8-'+key];d.nav9=d.nav8}
Object.assign(dict.en,{
 'ch1-body':'I began in technical support, helping field technicians resolve ELV issues remotely and on site, while supporting the company’s internal IT. Then a major project needed someone to take responsibility.',
 'ch1-beat':'I stepped forward. Drawings, consultant meetings, site coordination, inventory and the progress of the technicians became part of my daily responsibility.',
 'ch2-body':'In the summer heat, I moved between AutoCAD and an active construction site, coordinating underground routes, conduits, data and fiber cabling, and first, second and third fix work.',
 'ch2-beat':'I worked alongside the technicians when necessary. Every drawing had to become something tangible, and every technical decision had to survive the realities of the site.',
 'ch3-body':'The main rack was powered on. Fiber links lit up across the site, PoE indicators came alive, and surveillance screens filled with live images, one after another.',
 'ch3-beat':'Access control, wireless and audio systems came online; fire alarm testing was completed. The work was no longer a drawing or a schedule. It was a functioning system.',
 'ch6-body':'In Saudi Arabia I took a technical pre-sales role. A blank drawing or a project requirement became the starting point for a coordinated solution rather than a problem waiting to be solved on site.',
 'ch6-beat':'Field experience now informed the choices I made before procurement: coverage, topology, capacity, compatibility and the practical conditions for a successful installation.',
 'ch7-body':'As the sole pre-sales engineer in my team, I work across design concepts, technical submissions, device selection, coverage maps, bills of quantities and pricing.',
 'ch7-beat':'I coordinate with manufacturers, suppliers and consultants, respond to technical comments and develop viable alternatives. Every submission connects engineering judgment with the commercial requirements.',
 'ch8-kicker':'An independent parallel practice','ch8-title':'Beyond the boundaries<br>of one discipline.',
 'ch8-body':'Alongside my engineering role, I develop independent digital products, turning practical needs into software and interactive tools.',
 'ch8-beat':'Engineering teaches me to understand the problem. Software gives me another way to solve it. The ambition is to keep building.',
 'nav8':'Digital practice','portfolio-back':'Back to portfolio','portfolio-engineering':'Explore engineering','portfolio-profile':'Professional profile','prev':'Previous chapter','next':'Next chapter','fullscreen':'Fullscreen','seek':'Film progress'
});
Object.assign(dict.ar,{
 'ch1-body':'بدأت في الدعم الفني؛ أساعد الفنيين عن بُعد وفي المواقع في حل مشكلات التيار الخفيف، وأتولى دعم تقنية المعلومات داخل الشركة. ثم جاء مشروع كبير يحتاج من يتحمّل المسؤولية.',
 'ch1-beat':'قبلت التحدي. أصبحت الرسومات واجتماعات الاستشاريين والتنسيق الميداني والمخزون ومتابعة الفنيين جزءًا من مسؤوليتي اليومية.',
 'ch2-body':'في حرارة الصيف، تنقلت بين الأوتوكاد وموقع تحت الإنشاء. نسّقت مسارات الحفر والمواسير وكابلات الداتا والفايبر، ومراحل التأسيس والتركيب والتشغيل.',
 'ch2-beat':'عملت بجانب الفنيين حين لزم الأمر. كل رسمة كان عليها أن تتحول إلى واقع، وكل قرار هندسي كان عليه أن يواجه ظروف الموقع.',
 'ch3-body':'وصلت الكهرباء إلى الراك الرئيسي. أضاءت وصلات الفايبر تباعًا، وبدأت مؤشرات PoE تنبض، وظهرت صور الكاميرات على الشاشات واحدة تلو الأخرى.',
 'ch3-beat':'بدأت أنظمة الدخول والشبكات اللاسلكية والصوت في العمل، واكتملت اختبارات إنذار الحريق. لم يعد العمل رسمًا أو جدولًا زمنيًا؛ أصبح منظومة تعمل.',
 'ch6-body':'في السعودية انتقلت إلى هندسة ما قبل البيع. أصبحت المخططات الفارغة ومتطلبات المشاريع نقطة بداية لحلول متكاملة، بدلًا من انتظار المشكلات في الموقع.',
 'ch6-beat':'أصبحت خبرة التنفيذ حاضرة قبل التوريد، في التغطيات وهندسة الشبكات والسعات والتوافق وظروف التركيب الفعلية.',
 'ch7-body':'بصفتي المسؤول الوحيد عن هندسة ما قبل البيع في فريقي، أعمل على التصاميم المفاهيمية والتقديمات الفنية واختيار الأجهزة والتغطيات والكميات والتسعير.',
 'ch7-beat':'أنسّق مع المصنّعين والمورّدين والاستشاريين، وأتعامل مع الملاحظات الفنية، وأطوّر البدائل المناسبة. كل تقديم يربط الحكم الهندسي بمتطلبات المشروع التجارية.',
 'ch8-kicker':'مسار موازٍ مستقل','ch8-title':'لا أتوقف عند<br>حدود التخصص.',
 'ch8-body':'إلى جانب دوري الهندسي، أطوّر منتجات رقمية مستقلة وأحوّل احتياجات العمل إلى تطبيقات وأدوات تفاعلية.',
 'ch8-beat':'الهندسة تعلّمني فهم المشكلة. والبرمجة تمنحني وسيلة أخرى لحلها. والطموح أن أستمر في البناء.',
 'nav8':'المسار الرقمي','portfolio-back':'العودة للبورتفوليو','portfolio-engineering':'استكشف الخبرات الهندسية','portfolio-profile':'النبذة المهنية','prev':'الفصل السابق','next':'الفصل التالي','fullscreen':'ملء الشاشة','seek':'تقدم الفيلم'
});
let lang='en',active=0,mode='manual',filmTime=0,startedAt=0,startTime=0,timer=0,enabled=false,soundChoice=null,bootTimers=[],booted=false,leaveTimer=0,scrollFrame=0,ignoreScroll=false,loadedAudio=false;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),sec=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0'),word=k=>dict[lang][k]||k;
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x)),seekbar=$('#film-seek');
const decoded=new Map();let clockMode='idle',audioGeneration=0,lastPaint=-1,manualBoot=true;
function preload(i){if(i<0||i>LAST)return Promise.resolve();if(decoded.has(i))return decoded.get(i);const val=scenes[i].style.getPropertyValue('--photo').match(/url\(['"]?(.*?)['"]?\)/);if(!val)return Promise.resolve();const im=new Image();im.src=val[1];const ready=im.decode?im.decode().catch(()=>{}):Promise.resolve();decoded.set(i,ready);return ready}
const startButton=$('#startFilm');startButton.disabled=true;Promise.race([Promise.allSettled(scenes.map((_,i)=>preload(i))),new Promise(r=>setTimeout(r,6500))]).then(()=>{startButton.disabled=false});
for(let i=0;i<12;i++)$('#lights').append(document.createElement('i'));
function chapterAt(t){let i=0;while(i<LAST&&t>=T[i+1])i++;return i}
function updateUI(){const filmMode=mode==='auto'||mode==='paused'||mode==='finished';document.body.classList.toggle('film-mode',filmMode);
 $('#chapter-label').textContent=word('nav'+active);$('#mode-label').textContent=mode==='auto'&&clockMode==='waiting'?(lang==='ar'?'جارٍ التحميل…':'Buffering…'):word(mode);$('#play').setAttribute('aria-pressed',String(mode==='auto'));$('#play').setAttribute('aria-label',word(mode==='auto'?'pause':'play'));
 $('#sound').setAttribute('aria-pressed',String(enabled));$('#sound-label').textContent=word(enabled?'on':'off');$('#sound').setAttribute('aria-label',word(enabled?'on':'off'));$('#boot-label').textContent=word(booted?'online':'booting');
 $('#time').textContent=sec(filmTime)+' / '+sec(end);seekbar.value=filmTime;seekbar.setAttribute('aria-valuetext',sec(filmTime)+' / '+sec(end));
 $('#film-prev').disabled=active===0;$('#film-next').disabled=active===LAST;scenes[active].classList.toggle('reveal-beat',!filmMode||filmTime-T[active]>=Math.min(4,(T[active+1]-T[active])*.24));
}
function setLanguage(value){lang=value;try{localStorage.setItem('atn.language',lang)}catch{}document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';$$('[data-i]').forEach(e=>{if(e.dataset.i!=='read')e.innerHTML=word(e.dataset.i)});$('#lang').textContent=lang==='ar'?'EN':'عربي';$('#lang').setAttribute('aria-label',lang==='ar'?'Switch to English':'التبديل إلى العربية');nav.forEach((b,i)=>b.setAttribute('aria-label',word('nav'+i)));$('#film-prev').setAttribute('aria-label',word('prev'));$('#film-next').setAttribute('aria-label',word('next'));$('#film-full').setAttribute('aria-label',word('fullscreen'));seekbar.setAttribute('aria-label',word('seek'));transcript();updateUI()}
function transcript(){const full=$('#full-story');full.replaceChildren();for(let i=1;i<=LAST;i++){const a=document.createElement('article'),h=document.createElement('h3'),p=document.createElement('p'),b=document.createElement('p');h.textContent=word('ch'+i+'-kicker');p.textContent=word('ch'+i+'-body');b.textContent=word('ch'+i+'-beat');a.append(h,p,b);full.append(a)}$('#readStory').textContent=word(full.hidden?'read':'close')}
function boot(){bootTimers.forEach(clearTimeout);bootTimers=[];booted=false;power.classList.remove('booting','boot-finished');const leds=$$('#lights i');leds.forEach(e=>e.classList.remove('on'));power.classList.add('booting');leds.forEach((e,i)=>bootTimers.push(setTimeout(()=>e.classList.add('on'),reduced.matches?0:100+i*120)));bootTimers.push(setTimeout(()=>{booted=true;power.classList.add('boot-finished');updateUI()},reduced.matches?0:1700))}
function audioSeek(t){try{music.currentTime=Number.isFinite(music.duration)?clamp(t,0,Math.max(0,music.duration-.035)):Math.max(0,t)}catch{}}
function haltAudio(){music.pause()}
function fallbackClock(){if(mode!=='auto')return;startTime=filmTime;startedAt=performance.now();clockMode='fallback';enabled=false;music.muted=true;updateUI()}
function playAudio(sync=false){if(sync)audioSeek(filmTime);music.volume=.8;music.muted=!enabled;
 if(mode==='auto'){
  const generation=++audioGeneration;clockMode='waiting';music.play().then(()=>{if(generation!==audioGeneration||mode!=='auto')return;clockMode='audio';tick()}).catch(()=>{if(generation===audioGeneration)fallbackClock()});
 }else if(enabled&&mode==='manual'){music.play().catch(()=>{enabled=false;updateUI()})}
}
music.addEventListener('loadedmetadata',()=>{if(mode==='auto'&&clockMode==='waiting')audioSeek(filmTime)});
music.addEventListener('waiting',()=>{if(mode==='auto'&&clockMode==='audio'){clockMode='waiting';updateUI()}});
music.addEventListener('playing',()=>{if(mode==='auto'&&clockMode==='waiting'){clockMode='audio';tick()}});
music.addEventListener('error',()=>{enabled=false;if(mode==='auto')fallbackClock();else updateUI()});
music.addEventListener('ended',()=>{if(mode==='auto'){filmTime=end;finishFilm()}});
function activate(i,transition=true){i=clamp(i,0,LAST);if(i===active){preload(i+1);return}const old=active;clearTimeout(leaveTimer);scenes.forEach(s=>s.classList.remove('leaving'));if(transition&&!reduced.matches&&mode!=='manual'){scenes[old].classList.add('leaving');leaveTimer=setTimeout(()=>scenes[old].classList.remove('leaving'),760)}
 scenes[old].classList.remove('active');active=i;scenes[i].classList.add('active');scenes[i].classList.remove('reveal-beat');scenes[i].scrollTop=0;nav.forEach((b,j)=>j===i?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));if(i===3&&mode==='manual')boot();preload(i+1);preload(i+2);updateUI()}
function manualGo(i,behavior='smooth'){audioGeneration++;stopTimer();mode='manual';haltAudio();document.body.classList.remove('film-mode','past-journey');activate(i,false);filmTime=T[active];updateUI();ignoreScroll=true;scenes[active].scrollIntoView({behavior:reduced.matches?'instant':behavior,block:'start'});setTimeout(()=>ignoreScroll=false,behavior==='instant'?50:650)}
function stopTimer(){clearInterval(timer);timer=0}
function finishFilm(){filmTime=end;activate(LAST,false);mode='finished';stopTimer();haltAudio();updateUI()}
function syncBoot(){if(active!==3)return;const elapsed=Math.max(0,filmTime-T[3]);booted=elapsed>=1.7;power.classList.toggle('booting',!booted);power.classList.toggle('boot-finished',booted);$$('#lights i').forEach((el,i)=>el.classList.toggle('on',reduced.matches||elapsed>=.10+i*.12))}
function tick(){if(mode!=='auto')return;
 // The audio element is the master clock. Its time stops naturally on buffering and seeking.
 if(clockMode==='audio'){filmTime=clamp(music.currentTime,0,end)}
 else if(clockMode==='fallback'){filmTime=clamp(startTime+(performance.now()-startedAt)/1000,0,end)}
 else return;
 activate(chapterAt(filmTime));syncBoot();updateUI();if(filmTime>=end-.03)finishFilm()
}
function startFilm(from=0,withSound=true){stopTimer();bootTimers.forEach(clearTimeout);bootTimers=[];filmTime=clamp(from,0,end-.04);startTime=filmTime;startedAt=performance.now();mode='auto';clockMode='waiting';document.body.classList.remove('past-journey');document.body.classList.add('film-mode');activate(chapterAt(filmTime),false);if(withSound&&soundChoice!==false)enabled=true;syncBoot();playAudio(true);updateUI();timer=setInterval(tick,80)}
function pauseFilm(){if(mode!=='auto')return;if(clockMode==='audio')filmTime=clamp(music.currentTime,0,end);audioGeneration++;stopTimer();mode='paused';haltAudio();updateUI()}
$('#lang').addEventListener('click',()=>setLanguage(lang==='ar'?'en':'ar'));$('#sound').addEventListener('click',()=>{enabled=!enabled;soundChoice=enabled;music.muted=!enabled;if(mode==='auto'){if(clockMode==='fallback'&&enabled)playAudio(true)}else if(mode==='manual'){if(enabled)playAudio(true);else haltAudio()}updateUI()});
$('#readStory').addEventListener('click',()=>{const f=$('#full-story');f.hidden=!f.hidden;$('#readStory').setAttribute('aria-expanded',String(!f.hidden));transcript()});
$('#startFilm').addEventListener('click',()=>startFilm());$('#replay').addEventListener('click',()=>startFilm());$('#explore').addEventListener('click',()=>manualGo(1));
$('#play').addEventListener('click',()=>mode==='auto'?pauseFilm():startFilm(mode==='paused'?filmTime:mode==='finished'?0:T[active]));
$('#replayBoot').addEventListener('click',()=>{if(mode==='auto')startFilm(T[3],false);else boot()});nav.forEach((b,i)=>b.addEventListener('click',()=>mode==='auto'||mode==='paused'?startFilm(T[i],false):manualGo(i)));
function move(step){const i=clamp(active+step,0,LAST);if(mode==='auto')startFilm(T[i],false);else if(mode==='paused'||mode==='finished'){filmTime=T[i];mode='paused';activate(i,false);audioSeek(filmTime);syncBoot();updateUI()}else manualGo(i)}
$('#film-prev').addEventListener('click',()=>move(-1));$('#film-next').addEventListener('click',()=>move(1));
let seekResume=false;seekbar.addEventListener('pointerdown',()=>{seekResume=mode==='auto';if(seekResume)pauseFilm()});seekbar.addEventListener('input',()=>{if(mode==='auto'){seekResume=true;pauseFilm()}filmTime=Number(seekbar.value);mode='paused';document.body.classList.add('film-mode');activate(chapterAt(filmTime),false);audioSeek(filmTime);syncBoot();updateUI()});seekbar.addEventListener('change',()=>{if(seekResume){seekResume=false;startFilm(filmTime,false)}});
$('#film-full').addEventListener('click',()=>{if(document.fullscreenElement)document.exitFullscreen?.();else document.documentElement.requestFullscreen?.().catch(()=>{})});
$('#film-full').hidden=!document.fullscreenEnabled;
window.addEventListener('scroll',()=>{if(mode!=='manual'||ignoreScroll||scrollFrame)return;scrollFrame=requestAnimationFrame(()=>{scrollFrame=0;const midpoint=innerHeight*.48;let idx=0;for(let i=0;i<scenes.length;i++)if(scenes[i].getBoundingClientRect().top<=midpoint)idx=i;activate(idx,false);const b=scenes[idx].getBoundingClientRect();filmTime=T[idx]+clamp(-b.top/Math.max(1,b.height),0,1)*(T[idx+1]-T[idx]);document.body.classList.toggle('past-journey',$('#transcript').getBoundingClientRect().top<innerHeight*.3);updateUI()})},{passive:true});
window.addEventListener('keydown',e=>{if(e.target.closest('input,button,a'))return;if(e.key==='Escape'&&mode!=='manual')manualGo(active,'instant');if(e.key==='ArrowRight'){e.preventDefault();move(1)}if(e.key==='ArrowLeft'){e.preventDefault();move(-1)}});
let touchStart=null;journey.addEventListener('touchstart',e=>{touchStart=[e.touches[0].clientX,e.touches[0].clientY]},{passive:true});journey.addEventListener('touchend',e=>{if(!touchStart||mode==='manual')return;const dx=e.changedTouches[0].clientX-touchStart[0],dy=e.changedTouches[0].clientY-touchStart[1];if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.4)move(dx<0?1:-1);touchStart=null},{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(mode==='auto')pauseFilm();else haltAudio()}});
const manualBtn=document.createElement('button');manualBtn.type='button';manualBtn.id='film-manual';manualBtn.className='film-skip';manualBtn.textContent='↕';manualBtn.setAttribute('aria-label','Return to scrolling / العودة للتمرير');manualBtn.addEventListener('click',()=>manualGo(active,'instant'));$('#transport').append(manualBtn);
document.querySelector('.skip').addEventListener('click',()=>{if(mode!=='manual')manualGo(active,'instant')});
try{if(localStorage.getItem('atn.language')==='ar')lang='ar'}catch{}setLanguage(lang);updateUI();
if('serviceWorker'in navigator&&window.isSecureContext)navigator.serviceWorker.register('../sw.js').catch(()=>{});
})();
