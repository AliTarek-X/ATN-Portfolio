(() => {
 'use strict';
 const $=id=>document.getElementById(id), t=v=>window.siteI18n.t(v);
 // Interface concept; sample values are not live business data.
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
})();
