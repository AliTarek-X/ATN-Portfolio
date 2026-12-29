/* V20.0 — locale URL and metadata controller. Static HTML carries the same metadata. */
(() => {
 'use strict';
 const config={"base":"https://alitarek-x.github.io/ATN-Portfolio/","name":{"en":"Ali Tarek Nasr","ar":"علي طارق نصر"},"jobTitle":{"en":"ELV & ICT Presales Specialist","ar":"متخصص في تصميم حلول ELV وICT وهندسة ما قبل البيع"},"image":"portrait-linkedin.webp","sameAs":["https://www.linkedin.com/in/alitareknasr/","https://github.com/AliTarek-X"],"pages":{"home":{"file":"","en":"Ali Tarek Nasr | ELV & ICT Presales Specialist","ar":"علي طارق نصر | متخصص في تصميم حلول ELV وICT","description":{"en":"Ali Tarek Nasr — ELV and ICT technical presales, systems design, smart automation and independent software products in Saudi Arabia.","ar":"علي طارق نصر، متخصص في تصميم أنظمة التيار الخفيف وتقنية المعلومات والاتصالات وهندسة ما قبل البيع والأتمتة الذكية وتطوير البرمجيات في السعودية."}},"profile":{"file":"profile.html","en":"Professional Profile | Ali Tarek Nasr","ar":"الملف المهني | علي طارق نصر","description":{"en":"Professional experience, education, systems design and technical presales practice of Ali Tarek Nasr in Saudi Arabia and Egypt.","ar":"الخبرات المهنية والمؤهلات والمسيرة العملية لعلي طارق نصر في تصميم الأنظمة وهندسة ما قبل البيع في السعودية ومصر."}},"engineering":{"file":"engineering.html","en":"ELV & ICT Engineering Portfolio | Ali Tarek Nasr","ar":"الأعمال الهندسية للتيار الخفيف والاتصالات | علي طارق نصر","description":{"en":"Selected ELV and ICT project scopes, systems integration, technical design, smart buildings and engineering practice.","ar":"أعمال مختارة في تصميم وتكامل أنظمة التيار الخفيف والاتصالات والمباني الذكية وممارسة الهندسة الفنية."}},"tools":{"file":"tools.html","en":"Engineering Calculators | Ali Tarek Nasr","ar":"الحاسبات الهندسية | علي طارق نصر","description":{"en":"Engineering calculators for CCTV storage, PoE, fiber link budget, RAID, UPS, IP subnetting and rack planning.","ar":"حاسبات هندسية لتخزين كاميرات المراقبة وميزانية PoE والفايبر وRAID وUPS وتقسيم الشبكات وتنظيم الراك."}},"digital":{"file":"digital.html","en":"Digital Studio | Ali Tarek Nasr","ar":"الاستوديو الرقمي | علي طارق نصر","description":{"en":"Independent digital products, software architecture and application development by Ali Tarek Nasr.","ar":"المنتجات الرقمية المستقلة ومعمارية البرمجيات وتطوير التطبيقات لعلي طارق نصر."}},"contact":{"file":"contact.html","en":"Contact | Ali Tarek Nasr","ar":"التواصل | علي طارق نصر","description":{"en":"Professional contact and portfolio links for Ali Tarek Nasr, based in Jeddah, Saudi Arabia.","ar":"وسائل التواصل المهنية وروابط أعمال علي طارق نصر في جدة، المملكة العربية السعودية."}}}};
 const lang=()=>/\/ar(?:\/|$)/.test(location.pathname)?'ar':'en';
 const canonical=(page,locale)=>config.base+(locale==='ar'?'ar/':'')+config.pages[page].file;
 const person=locale=>({'@type':'Person','@id':config.base+'#person',name:config.name[locale],alternateName:config.name[locale==='en'?'ar':'en'],url:config.base,image:config.base+config.image,jobTitle:config.jobTitle[locale],sameAs:config.sameAs});
 function apply(page){
  if(!config.pages[page])page='engineering';
  const locale=lang(),data=config.pages[page],url=canonical(page,locale);
  document.title=data[locale];
  const set=(sel,value)=>document.querySelector(sel)?.setAttribute('content',value);
  set('meta[name="description"]',data.description[locale]);set('meta[property="og:title"]',data[locale]);set('meta[property="og:description"]',data.description[locale]);set('meta[property="og:url"]',url);
  document.querySelector('link[rel="canonical"]')?.setAttribute('href',url);
  for(const key of ['en','ar','x-default'])document.querySelector('link[hreflang="'+key+'"]')?.setAttribute('href',canonical(page,key==='x-default'?'en':key));
  for(const a of document.querySelectorAll('[data-seo-locale]'))a.setAttribute('href',(a.dataset.seoLocale==='ar'?'ar/':'./')+data.file);
  let node=document.getElementById('atn-person-schema');
  const dataSchema=page==='profile'?{'@context':'https://schema.org','@type':'ProfilePage','@id':url+'#profile',url,inLanguage:locale,mainEntity:person(locale)}:page==='home'?{'@context':'https://schema.org',...person(locale)}:null;
  if(!dataSchema){node?.remove();return}
  if(!node){node=document.createElement('script');node.id='atn-person-schema';node.type='application/ld+json';document.head.append(node)}
  node.textContent=JSON.stringify(dataSchema);
 }
 function switchLanguage(locale){
  if(locale===lang())return;
  const url=new URL(location.href);
  // Keep the physical route, query string and section; the explicit URL determines language.
  if(locale==='ar'){
   const pos=url.pathname.lastIndexOf('/');
   url.pathname=url.pathname.slice(0,pos+1)+'ar/'+url.pathname.slice(pos+1);
  }else url.pathname=url.pathname.replace(/\/ar(?=\/|$)/,'');
  location.assign(url.href);
 }
 window.atnSeo={apply,switchLanguage,language:lang};
})();
