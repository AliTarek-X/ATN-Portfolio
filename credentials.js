(() => {
 'use strict';
 const $=id=>document.getElementById(id), t=v=>window.siteI18n.t(v);
 // Retain the original certificate documents and accessible viewer.
 const dialog=$('credential-dialog'),image=$('credential-image'),close=$('credential-close');let opener=null;
 document.querySelectorAll('[data-cert-open]').forEach(a=>a.addEventListener('click',e=>{if(typeof dialog.showModal!=='function'||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();opener=a;image.src=a.dataset.certOpen;dialog.showModal();close.focus()}));
 close.addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
 dialog.addEventListener('close',()=>{image.removeAttribute('src');opener?.focus()});
})();
