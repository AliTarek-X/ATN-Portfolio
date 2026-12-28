(()=>{'use strict';
const ar=()=>window.siteI18n.language==='ar',L=(en,ara)=>ar()?ara:en;
const E=(tag,c,t)=>{const e=document.createElement(tag);if(c)e.className=c;if(t!==undefined)e.textContent=t;return e};
const loc=(tag,c,en,ara)=>{const e=E(tag,c,L(en,ara));e.dataset.sigEn=en;e.dataset.sigAr=ara;return e};
function button(en,ara,fn,c='sig-button'){const b=loc('button',c,en,ara);b.type='button';b.addEventListener('click',fn);return b}
function link(en,ara,href,c='sig-contact-link'){const a=loc('a',c,en,ara);a.href=href;if(href.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}return a}
const contact=document.querySelector('#signature-contact');contact.className='sig-contact ref-contact';
const locations=E('div','ref-location-bar');
for(const [en,ara,co,ca]of [['Cairo','القاهرة','Egypt','مصر'],['Jeddah','جدة','Saudi Arabia','السعودية']]){
 const item=E('div','ref-location');const dot=E('i','ref-location-dot');dot.setAttribute('aria-hidden','true');const copy=E('div');copy.append(loc('strong','',en,ara),loc('span','',co,ca));item.append(dot,copy);locations.append(item)
}
const clock=E('div','ref-clock');clock.append(loc('span','','Your local time','وقتك المحلي'));const time=E('strong','sig-clock'),zone=E('span','sig-zone');clock.append(time,zone);locations.append(clock);contact.append(locations);
function clockUpdate(){const now=new Date(),locale=ar()?'ar-EG':'en-GB';time.textContent=new Intl.DateTimeFormat(locale,{hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).format(now);zone.textContent=Intl.DateTimeFormat().resolvedOptions().timeZone}
clockUpdate();setInterval(()=>{if(!document.hidden&&!document.getElementById('contact').hidden)clockUpdate()},1000);
const mapCard=E('div','ref-map-card'),map=E('div','sig-map');map.id='atn-map';map.setAttribute('aria-label',L('Interactive map','خريطة تفاعلية'));
const msg=E('p','sig-location-msg');msg.setAttribute('role','status');msg.hidden=true;const fallback=E('div','sig-map-fallback');fallback.hidden=true;fallback.append(link('Cairo map','خريطة القاهرة','https://www.openstreetmap.org/#map=11/30.0444/31.2357',''),link('Jeddah map','خريطة جدة','https://www.openstreetmap.org/#map=11/21.5433/39.1728',''));
const cities={cairo:[30.0444,31.2357],jeddah:[21.5433,39.1728]};let instance,visitor,layer,markers=[];
function status(en,ara,showLinks=false){msg.textContent=L(en,ara);msg.hidden=false;fallback.hidden=!showLinks}
function mount(){if(instance){instance.invalidateSize();return true}if(!window.L){status('Map unavailable.','الخريطة غير متاحة.',true);return false}instance=window.L.map(map,{scrollWheelZoom:false,worldCopyJump:true,maxZoom:19,zoomControl:true}).setView([26,35],5);
 layer=window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',referrerPolicy:'strict-origin-when-cross-origin'}).addTo(instance);
 layer.on('tileerror',()=>status('Map tiles unavailable.','تعذّر تحميل الخريطة.',true));layer.on('tileload',()=>{if(msg.dataset.geo!=='1'){msg.hidden=true;fallback.hidden=true}});
 for(const [key,pos]of Object.entries(cities)){const marker=window.L.marker(pos).addTo(instance);marker.bindTooltip(key==='cairo'?L('Cairo · Egypt','القاهرة · مصر'):L('Jeddah · Saudi Arabia','جدة · السعودية'),{permanent:true,direction:'top'});markers.push([key,marker])}
 requestAnimationFrame(()=>instance.invalidateSize());return true}
const locate=button('My location','موقعي',()=>{
 if(!navigator.geolocation){status('Geolocation is unavailable.','تحديد الموقع غير متاح.');return}
 if(!confirm(L('Allow the browser to share your approximate location with the map? The portfolio does not save it.','هل تسمح للمتصفح بعرض موقعك التقريبي على الخريطة؟ لن يحفظ الموقع هذه البيانات.')))return;
 if(!mount())return;msg.dataset.geo='1';status('Requesting location…','جارٍ تحديد الموقع…');
 navigator.geolocation.getCurrentPosition(p=>{const lat=Math.round(p.coords.latitude*100)/100,lng=Math.round(p.coords.longitude*100)/100;if(visitor)visitor.remove();visitor=window.L.circleMarker([lat,lng],{radius:9,color:'#fff',weight:2,fillColor:'#0d8ced',fillOpacity:1}).addTo(instance).bindTooltip(L('Approximate location','الموقع التقريبي'));instance.setView([lat,lng],11);status('Approximate location shown.','تم عرض موقعك التقريبي.')},()=>status('Location unavailable or permission denied.','الموقع غير متاح أو لم يُسمح بالوصول.'),{enableHighAccuracy:false,timeout:12000,maximumAge:0})
},'ref-map-locate');
mapCard.append(map,locate,msg,fallback);contact.append(mapCard);
// One discreet, accessible contact menu shared by all views. CV belongs to Profile.
const floating=E('div','ref-floating-contact');const menu=E('div','ref-contact-menu');menu.id='ref-contact-options';menu.hidden=true;
const iconPaths={whatsapp:'<path d="M20.5 11.6a8.5 8.5 0 0 1-12.7 7.3L3 20.4l1.4-4.8A8.5 8.5 0 1 1 20.5 11.6Z"/><path d="M8 7.5c.4-.4 1-.3 1.3.3l1 2c.2.4-.1.7-.7 1.3 1 1.8 2.4 3 4.1 3.6.6-.8.9-1.1 1.3-.9l2 .9c.6.3.5 1-.1 1.6-1.7 1.6-6.7-.8-8.8-4.3C7.5 11 6.7 8.9 8 7.5Z"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',linkedin:'<rect x="3" y="3" width="18" height="18" rx="2" fill="currentColor" stroke="none"/><path d="M8 10v7m0-10v.1m4 10v-7m0 3c0-4 5-4 5 0v4" stroke="#fff" stroke-width="2"/>',save:'<rect x="4" y="4" width="16" height="16" rx="2"/><circle cx="10" cy="10" r="2"/><path d="M6.5 16c1-4 6-4 7 0M15 10h3m-1.5-1.5v3"/>',map:'<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>'};
const makeContact=(icon,en,ara,url)=>{const a=E('a','ref-contact-option');a.href=url;if(url.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}const pic=E('span','ref-contact-icon '+icon);pic.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+iconPaths[icon]+'</svg>';a.append(pic,loc('span','',en,ara));return a};
menu.append(makeContact('whatsapp','WhatsApp','واتساب','https://wa.me/966573935445'),makeContact('email','Email','البريد الإلكتروني','mailto:alitareknasr1@gmail.com'),makeContact('linkedin','LinkedIn','لينكدإن','https://www.linkedin.com/in/alitareknasr/'),makeContact('save','Save contact','حفظ جهة الاتصال','Ali_Tarek_Nasr.vcf'),makeContact('map','Contact & map','التواصل والخريطة','contact.html#contact'));
document.querySelector('.atlas-top')?.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
const trigger=E('button','ref-contact-trigger');trigger.type='button';trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-controls',menu.id);trigger.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-8 8H4l1.5-4A8 8 0 1 1 20 11.5Z"/><path d="M8 11.5h8M8 8.5h5"/></svg>';trigger.append(loc('span','','Contact me','تواصل معي'));
function setMenu(open){menu.hidden=!open;trigger.setAttribute('aria-expanded',String(open))}
trigger.addEventListener('click',()=>setMenu(menu.hidden));document.addEventListener('click',e=>{if(!floating.contains(e.target))setMenu(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){setMenu(false);trigger.focus()}});menu.addEventListener('click',()=>setMenu(false));
floating.append(menu,trigger);document.body.append(floating);
 // Accessible mobile navigation. Projects and tools intentionally route to specific sections.
 const mob=E('nav','sig-mobile-nav');mob.setAttribute('aria-label','Mobile navigation');
 const icons={home:'<path d="M3 10 12 3l9 7v11H3z"/><path d="M9 21v-7h6v7"/>',engineering:'<rect x="3" y="6" width="18" height="15" rx="2"/><path d="M8 6V3h8v3M3 12h18"/>',tools:'<path d="M12 3v4m0 10v4M3 12h4m10 0h4"/><rect x="7" y="7" width="10" height="10" rx="2"/>',profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',digital:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4M9 8l-2 2 2 2m6-4 2 2-2 2"/>'};
 for(const [id,en,ara]of [['home','Home','الرئيسية'],['engineering','Engineering','الهندسة'],['tools','Tools','الأدوات'],['profile','Profile','النبذة'],['digital','Digital','الرقمي']]){const a=E('a');a.href=(id==='home'?'index':id)+'.html#'+id;a.dataset.mobile=id;const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.innerHTML=icons[id];a.append(svg,loc('span','',en,ara));mob.append(a)}
 document.body.append(mob);const top=button('↑','↑',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}),'sig-backtop');top.setAttribute('aria-label',L('Return to top','العودة للأعلى'));top.hidden=true;document.body.append(top);const bar=E('div','sig-scroll-progress');bar.setAttribute('aria-hidden','true');document.body.append(bar);
 let raf=0;function progress(){raf=0;const max=document.documentElement.scrollHeight-innerHeight;top.hidden=scrollY<450;bar.style.width=(max>0?Math.min(100,100*scrollY/max):0)+'%'}
 window.addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(progress)},{passive:true});
 function route(){const h=location.hash.slice(1)||'home',view=document.body.dataset.view;const active=view==='tools'?'tools':['engineering','projects','smart-home','eng-lab','commercial','vendors','credentials'].includes(view)?'engineering':view;for(const a of mob.children){a.classList.toggle('current',a.dataset.mobile===active);if(a.dataset.mobile===active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}if(view==='contact'){clockUpdate();requestAnimationFrame(()=>mount());}setMenu(false);progress()}
 window.addEventListener('hashchange',()=>requestAnimationFrame(route));document.addEventListener('atn:route',route);route();
 document.addEventListener('site:language',()=>{for(const e of document.querySelectorAll('[data-sig-en]'))e.textContent=L(e.dataset.sigEn,e.dataset.sigAr);for(const e of document.querySelectorAll('[data-ref-en]'))e.textContent=L(e.dataset.refEn,e.dataset.refAr);clockUpdate();top.setAttribute('aria-label',L('Return to top','العودة للأعلى'));map.setAttribute('aria-label',L('Interactive map','خريطة تفاعلية'));for(const [key,marker]of markers)marker.setTooltipContent(key==='cairo'?L('Cairo · Egypt','القاهرة · مصر'):L('Jeddah · Saudi Arabia','جدة · السعودية'))});
 for(const e of document.querySelectorAll('[data-ref-en]'))e.textContent=L(e.dataset.refEn,e.dataset.refAr);
 // Service worker is scoped to this exact Site directory.
 if('serviceWorker'in navigator&&window.isSecureContext)window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}),{once:true});
})();
