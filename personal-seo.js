/* V20.2 — locale URL and unified personal entity. Static HTML carries matching metadata. */
(() => {
 'use strict';
 const config={"base":"https://alitarek-x.github.io/ATN-Portfolio/","name":{"en":"Ali Tarek Nasr","ar":"علي طارق نصر"},"jobTitle":{"en":"ELV & ICT Presales Specialist","ar":"متخصص في تصميم حلول ELV وICT وهندسة ما قبل البيع"},"image":"portrait-linkedin.webp","sameAs":["https://www.linkedin.com/in/alitareknasr/","https://github.com/AliTarek-X"],"pages":{"home":{"file":"","en":"Ali Tarek Nasr | ELV & ICT Presales Specialist","ar":"علي طارق نصر | متخصص في تصميم حلول ELV وICT","description":{"en":"Ali Tarek Nasr — ELV and ICT technical presales, systems design, smart automation and independent software products in Saudi Arabia.","ar":"علي طارق نصر، متخصص في تصميم أنظمة التيار الخفيف وتقنية المعلومات والاتصالات وهندسة ما قبل البيع والأتمتة الذكية وتطوير البرمجيات في السعودية."}},"profile":{"file":"profile.html","en":"Who is Ali Tarek Nasr? | Professional Profile","ar":"من هو علي طارق نصر؟ | الملف المهني","description":{"en":"Meet Ali Tarek Nasr, an ELV and ICT technical presales specialist in Jeddah, Saudi Arabia. Explore his professional experience, systems design and independent software work.","ar":"تعرّف على علي طارق نصر، متخصص التيار الخفيف وتقنية المعلومات والاتصالات وما قبل البيع في جدة. استكشف خبراته في تصميم الأنظمة وتطوير البرمجيات المستقلة."}},"engineering":{"file":"engineering.html","en":"ELV & ICT Engineering Portfolio | Ali Tarek Nasr","ar":"الأعمال الهندسية للتيار الخفيف والاتصالات | علي طارق نصر","description":{"en":"Selected ELV and ICT project scopes, systems integration, technical design, smart buildings and engineering practice.","ar":"أعمال مختارة في تصميم وتكامل أنظمة التيار الخفيف والاتصالات والمباني الذكية وممارسة الهندسة الفنية."}},"tools":{"file":"tools.html","en":"Engineering Calculators | Ali Tarek Nasr","ar":"الحاسبات الهندسية | علي طارق نصر","description":{"en":"Engineering calculators for CCTV storage, PoE, fiber link budget, RAID, UPS, IP subnetting and rack planning.","ar":"حاسبات هندسية لتخزين كاميرات المراقبة وميزانية PoE والفايبر وRAID وUPS وتقسيم الشبكات وتنظيم الراك."}},"digital":{"file":"digital.html","en":"Digital Studio | Ali Tarek Nasr","ar":"الاستوديو الرقمي | علي طارق نصر","description":{"en":"Independent digital products, software architecture and application development by Ali Tarek Nasr.","ar":"المنتجات الرقمية المستقلة ومعمارية البرمجيات وتطوير التطبيقات لعلي طارق نصر."}},"contact":{"file":"contact.html","en":"Contact | Ali Tarek Nasr","ar":"التواصل | علي طارق نصر","description":{"en":"Professional contact and portfolio links for Ali Tarek Nasr, based in Jeddah, Saudi Arabia.","ar":"وسائل التواصل المهنية وروابط أعمال علي طارق نصر في جدة، المملكة العربية السعودية."}}},"knowsAbout":{"en":["ELV systems","ICT infrastructure","Technical pre-sales","Systems design","AutoCAD","CCTV","Access control","Fiber optic networks","Smart automation","Technical submittals","Bills of quantities","Independent software development"],"ar":["أنظمة التيار الخفيف","البنية التحتية لتقنية المعلومات والاتصالات","هندسة ما قبل البيع","تصميم الأنظمة","AutoCAD","المراقبة بالكاميرات","التحكم في الدخول","شبكات الألياف الضوئية","الأتمتة الذكية","التقديمات الفنية","جداول الكميات","تطوير البرمجيات المستقلة"]},"products":[{"id":"qarar","name":{"en":"Qarar ERP","ar":"قرار ERP"},"description":{"en":"Independent ERP project designed to organize business records, workflows and reporting in a shared workspace.","ar":"مشروع ERP مستقل لتنظيم سجلات الأعمال ومسارات العمل والتقارير في مساحة عمل مشتركة."}},{"id":"litardha","name":{"en":"LITARDHA","ar":"لِتَرْضَىٰ"},"description":{"en":"Arabic-first Islamic app for reading and listening to the Quran, finding Islamic reference material and keeping up with daily remembrance.","ar":"تطبيق إسلامي باللغة العربية لقراءة القرآن والاستماع إليه والوصول إلى المراجع الإسلامية والأذكار اليومية."}}],"publicHandle":"alitareknasr","siteName":"ATN Portfolio","personDescription":{"en":"Ali Tarek Nasr (علي طارق نصر) is an ELV and ICT technical presales specialist based in Jeddah, Saudi Arabia.","ar":"علي طارق نصر (Ali Tarek Nasr) متخصص في تصميم حلول أنظمة التيار الخفيف (ELV) وتقنية المعلومات والاتصالات (ICT) وما قبل البيع التقني، ويعمل في جدة بالمملكة العربية السعودية."}};
 const lang=()=>/\/ar(?:\/|$)/.test(location.pathname)?'ar':'en';
 const canonical=(page,locale)=>config.base+(locale==='ar'?'ar/':'')+config.pages[page].file;
 const person=locale=>({'@type':'Person','@id':config.base+'#person',name:config.name[locale],alternateName:[config.name[locale==='en'?'ar':'en'],config.publicHandle],description:config.personDescription[locale],url:config.base,image:config.base+config.image,jobTitle:config.jobTitle[locale],sameAs:config.sameAs,knowsAbout:config.knowsAbout[locale]});
 function schemaFor(page,locale,view=page){
  const url=canonical(page,locale),p=person(locale),data=config.pages[page],context={'@context':'https://schema.org'};
  if(page==='home')return {...context,...p};
  if(page==='profile')return {...context,'@type':'ProfilePage','@id':url+'#profile',url,inLanguage:locale,mainEntity:p};
  const type=page==='contact'?'ContactPage':page==='digital'||(page==='engineering'&&view==='engineering')?'CollectionPage':'WebPage';
  const result={...context,'@type':type,'@id':url+'#page',url,inLanguage:locale,name:data[locale],description:data.description[locale],about:p};
  const list=(entries)=>({'@type':'ItemList',numberOfItems:entries.length,itemListElement:entries.map((item,i)=>({'@type':'ListItem',position:i+1,item}))});
  if(page==='engineering'&&view==='engineering'){
   result.mainEntity=list(projectData.map((project,i)=>({'@type':'CreativeWork','@id':url+'#project-entry-'+(i+1),name:locale==='ar'?window.siteI18n.t(project.title):project.title,description:locale==='ar'?window.siteI18n.t(project.description):project.description,inLanguage:locale})));
  }
  if(page==='digital'){
   result.mainEntity=list(config.products.map(product=>({'@type':'CreativeWork','@id':url+'#'+product.id,url:url+'#'+product.id,name:product.name[locale],description:product.description[locale],inLanguage:locale,creator:{'@id':p['@id']}})));
  }
  return result;
 }
 function apply(page){
  if(!config.pages[page])page='engineering';
  const locale=lang(),data=config.pages[page],url=canonical(page,locale);
  document.title=data[locale];
  const set=(sel,value)=>document.querySelector(sel)?.setAttribute('content',value);
  set('meta[property="og:site_name"]',config.siteName);set('meta[name="description"]',data.description[locale]);set('meta[property="og:title"]',data[locale]);set('meta[property="og:description"]',data.description[locale]);set('meta[property="og:url"]',url);
  document.querySelector('link[rel="canonical"]')?.setAttribute('href',url);
  for(const key of ['en','ar','x-default'])document.querySelector('link[hreflang="'+key+'"]')?.setAttribute('href',canonical(page,key==='x-default'?'en':key));
  for(const a of document.querySelectorAll('[data-seo-locale]'))a.setAttribute('href',(a.dataset.seoLocale==='ar'?'ar/':'./')+data.file);
  let node=document.getElementById('atn-person-schema');
  const dataSchema=schemaFor(page,locale,document.body.dataset.view);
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
 window.atnSeo={apply,switchLanguage,language:lang,schemaFor};
})();
