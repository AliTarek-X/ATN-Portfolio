const CORE=["personal-seo.js?v=20.2.0","ar/","ar/index.html","ar/profile.html","ar/engineering.html","ar/tools.html","ar/digital.html","ar/contact.html","./", "index.html", "manifest.webmanifest", "favicon.png", "icon-192.png", "icon-512.png", "dm-sans-regular.ttf", "dm-sans-bold.ttf", "noto-arabic-regular.ttf", "noto-arabic-bold.ttf", "city-day.webp", "city.webp", "campus-day.webp", "campus-night.webp", "digital-hero.webp", "digital-day.webp", "portrait-linkedin.webp", "journey/index.html", "journey/style.css?v=19.2", "journey/story.js?v=19.2", "journey/assets/opening.webp", "Ali_Tarek_Nasr_CV_ATS.pdf", "Ali_Tarek_Nasr.vcf", "portfolio-qr.svg", "base.css?v=19.2.3", "identity.css?v=19.2.3", "engineering.css?v=19.2.3", "portfolio.css?v=19.2.3", "profile.css?v=19.2.3", "litardha.css?v=19.2.3", "journey-card.css?v=19.2.3", "dual.css?v=19.2.3", "cyber17.css?v=19.2.3", "release18.css?v=19.2.3", "vendor/leaflet/leaflet.css", "release19.css?v=19.2.3", "release18-data.js?v=19.2.3", "release19-text.js?v=19.2.3", "i18n.js?v=20.0.0", "portfolio-data.js?v=19.2.3", "brand-assets.js?v=19.2.3", "app.js?v=20.1.0", "motion.js?v=19.2.3", "smart-home.js?v=19.2.3", "qarar.js?v=19.2.3", "credentials.js?v=19.2.3", "dual.js?v=19.2.3", "cyber17.js?v=19.2.3", "release18.js?v=19.2.3", "vendor/leaflet/leaflet.js", "engineering-math.js?v=19.2.3", "release19-tools.js?v=19.2.3", "release19.js?v=19.2.3"];
CORE.push(...["profile.html", "engineering.html", "projects.html", "smart-home.html", "eng-lab.html", "tools.html", "commercial.html", "vendors.html", "credentials.html", "digital.html", "contact.html", "tool-cctv.html", "tool-poe.html", "tool-fiber.html", "tool-raid.html", "tool-ups.html", "tool-ip.html", "tool-rack.html", "refinement191.css?v=19.2.3", "refinement192.css?v=19.2.3"]);
CORE.push("cert-siemens-forage-pm.webp", "cert-netgear-av-level1.webp", "cert-cisco-packet-tracer.webp");
CORE.push("cert-knx-ets-ecampus.webp");
CORE.push("engineering.css?v=20.2.3","credentials.js?v=20.2.3","vendor/brands/dahua.png","vendor/brands/cisco.svg","logo-siemens.webp","logo-forage.webp","logo-netgear-academy.webp","logo-ets-ecampus.webp");
const VERSION='atn-v20.2.3';
const SCOPE=self.registration.scope;
const CACHE=VERSION+'-'+new URL(SCOPE).pathname.replace(/[^a-zA-Z0-9]/g,'_');
const PRECACHE=new Set(CORE.map(x=>new URL(x,SCOPE).href));
self.addEventListener('install',event=>{event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(CORE);self.skipWaiting()})())});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{const names=await caches.keys();for(const k of names){if(/^atn-v(?:19|20)[.-]/.test(k)&&k.endsWith('-'+new URL(SCOPE).pathname.replace(/[^a-zA-Z0-9]/g,'_'))&&k!==CACHE)await caches.delete(k)}await self.clients.claim()})())});
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url);if(r.method!=='GET'||!r.url.startsWith(SCOPE)||u.origin!==location.origin||r.headers.has('range'))return;
 // Never cache external tiles, geolocation, audio ranges, or server/API traffic.
 if(!PRECACHE.has(r.url)&&! /\.(?:webp|png|jpg|jpeg|svg|ttf|css|js|pdf|vcf|html|webmanifest)$/i.test(u.pathname)&&r.mode!=='navigate')return;
 if(/\.(?:mp3|mp4|wav)$/i.test(u.pathname))return;
 event.respondWith((async()=>{const c=await caches.open(CACHE);if(r.mode==='navigate'){try{const f=await fetch(r);if(f.ok&&f.type==='basic')await c.put(r,f.clone());return f}catch{return await c.match(r)||await c.match(new URL(u.pathname.includes('/journey/')?'journey/index.html':u.pathname.includes('/ar/')?'ar/index.html':'index.html',SCOPE).href)||Response.error()}}
 const hit=await c.match(r);if(hit)return hit;try{const f=await fetch(r);if(f.ok&&f.type==='basic')await c.put(r,f.clone());return f}catch{return Response.error()}})());
});

