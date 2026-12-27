/* Mesura sense galetes. Buit = no s'envia res. Per activar-la: el codi de GoatCounter d'aquesta web.
   Compta pàgines, entrades des de fora, passatemps jugats, descàrregues i clics a Amazon (clic, no venda). Mai el que s'escriu. */
const CODI='sopesdelletres';
(()=>{
const q=new URLSearchParams(location.search),utm=['utm_source','utm_medium','utm_campaign'].filter(k=>q.get(k));
if(utm.length)for(const a of document.querySelectorAll('a[href]')){const u=new URL(a.href,location);if(u.origin===location.origin&&!a.getAttribute('href').startsWith('#')){for(const k of utm)u.searchParams.set(k,q.get(k));a.href=u}}
if(!CODI||location.hostname==='localhost')return;
const canon=document.querySelector('link[rel=canonical]'),ruta=canon?new URL(canon.href).pathname:location.pathname,pag=ruta.replace(/\/$/,'').split('/').pop(),pagina=!canon?'pagina-404':pag==='sopes-de-lletres'?'inici':pag;
let de=null;try{de=new URL(document.referrer)}catch{}
const interna=de&&de.origin===location.origin&&de.pathname.startsWith('/sopes-de-lletres'),origen=q.get('utm_source')||(de?de.hostname:'directe');
const envia=(p,t,ev)=>{const d={p,t,r:ev?origen:document.referrer,s:screen.width,q:location.search,rnd:Math.random().toString(36).slice(2,7)};if(ev)d.e=true;if(navigator.webdriver)d.b=153;const u=`https://${CODI}.goatcounter.com/count?`+new URLSearchParams(d);if(!navigator.sendBeacon||!navigator.sendBeacon(u))new Image().src=u};
envia(ruta,document.title,false);if(!interna)envia('entrada/'+pagina,'Entra per: '+pagina,true);
const f=new Set(),una=(p,t)=>{if(!f.has(p)){f.add(p);envia(p,t,true)}};
document.addEventListener('pointerdown',e=>{if(e.target.closest?.('.taula,.enc,.des,#gen'))una('uso-'+pagina,'Juga: '+pagina)});
document.addEventListener('click',e=>{const a=e.target.closest?.('a');if(!a)return;if(a.href.includes('amazon.es'))envia('amazon-paper/'+pagina,'Clic a Amazon',true);if(a.hasAttribute('download'))una('descarga/'+a.href.split('/').pop(),'Descàrrega')});
})();
