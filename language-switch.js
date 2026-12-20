/* Portable EN/ES selector. Keep this file and language-switch.css beside the English index. */
(function(){
  'use strict';
  const locale=document.documentElement.lang.toLowerCase().startsWith('es')?'es':'en';
  const page=decodeURIComponent(location.pathname.split('/').pop()||'index.html');
  const relativeRoot=locale==='es'?'../':'';
  const routes={en:relativeRoot+page,es:relativeRoot+'es/'+page};
  let storageAvailable=false;
  try{
    const probe='portfolio-language-probe';
    localStorage.setItem(probe,'1');
    localStorage.removeItem(probe);
    storageAvailable=true;
  }catch(_){/* Explicit links and same-language directories still work. */}
  const query=new URLSearchParams(location.search).get('lang');
  const explicit=query==='en'||query==='es'?query:null;
  if(explicit&&storageAvailable){try{localStorage.setItem('portfolio-language',explicit)}catch(_){storageAvailable=false}}
  let saved=null;
  if(storageAvailable){try{saved=localStorage.getItem('portfolio-language')}catch(_){storageAvailable=false}}
  // A direct /es/ URL is an explicit Spanish choice. English stays the default entry.
  if(!explicit&&locale==='es'&&storageAvailable&&saved!=='es'){
    try{localStorage.setItem('portfolio-language','es');saved='es'}catch(_){storageAvailable=false}
  }
  if(!explicit&&locale==='en'&&saved==='es'){
    location.replace(routes.es+location.search+location.hash);
    return;
  }
  document.addEventListener('DOMContentLoaded',function(){
    document.querySelectorAll('[data-portfolio-lang]').forEach(function(link){
      const target=link.getAttribute('data-portfolio-lang');
      if(target!=='en'&&target!=='es')return;
      link.href=routes[target]+'?lang='+target;
      if(target===locale){link.setAttribute('aria-current','true')}else{link.removeAttribute('aria-current')}
      link.addEventListener('click',function(){if(storageAvailable){try{localStorage.setItem('portfolio-language',target)}catch(_){}}});
    });
  });
})();
