/* Passatemps de la web. Funciona al navegador: no envia ni desa res. */
(()=>{
const net=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/[^A-Z]/g,''),lent=!matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');
const caixes=m=>m.split(/\s+/).map(p=>`<span>${[...net(p)].map(()=>'<i></i>').join('')}</span>`).join('');
/* ---------- Sopa de lletres ---------- */
function sopa(el,J){
 const T=el.querySelector('.taula'),B=[...T.children],n=J.g[0].length,at=(r,c)=>B[r*n+c],pos=b=>{const i=B.indexOf(b);return[Math.floor(i/n),i%n]};
 const li=[...el.querySelectorAll('.mots li')],E=el.querySelector('.estat'),fets=new Set();let ini=null,prem=null,mogut=false,acabat=false;
 const linia=(a,b)=>{const[r,c]=pos(a),[R,C]=pos(b),dr=Math.sign(R-r),dc=Math.sign(C-c),k=Math.max(Math.abs(R-r),Math.abs(C-c));if((R-r)&&(C-c)&&Math.abs(R-r)!==Math.abs(C-c))return[];return[...Array(k+1)].map((_,i)=>at(r+dr*i,c+dc*i))};
 const neteja=()=>B.forEach(b=>b.classList.remove('a'));
 const marca=i=>{const k=net(J.p[i]),[r,c,R,C]=J.s[k];linia(at(r,c),at(R,C)).forEach(b=>{b.className='f c'+i%7});li[i].className='f c'+i%7;fets.add(i)};
 const digues=()=>{E.textContent=fets.size===J.p.length?'Les has trobat totes!':fets.size?`${fets.size} de ${J.p.length} paraules trobades.`:'Toca la primera lletra i la darrera de cada paraula, o arrossega el dit.'};
 const final=()=>{if(acabat)return;acabat=true;const q=B.filter(b=>!b.classList.contains('f')),I=[...el.querySelectorAll('.rj i')];
  q.forEach((b,i)=>setTimeout(()=>{b.classList.add('r');if(I[i]){I[i].textContent=b.textContent;I[i].className='ok c'+i%7}if(i===q.length-1){const f=el.querySelector('.fi');if(f)f.hidden=false;if(J.m)E.textContent=(tr?'Solució':'Les has trobat totes')+'. Les lletres que sobren diuen: '+J.m+'.'}},lent?90*i:0))};
 let tr=false;
 const prova=(a,b)=>{const w=linia(a,b).map(x=>x.textContent).join('');const i=J.p.findIndex((p,i)=>{const k=net(p);return!fets.has(i)&&(k===w||k===[...w].reverse().join(''))});neteja();if(i<0)return false;marca(i);digues();if(fets.size===J.p.length)final();return true};
 T.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b||acabat)return;prem=b;mogut=false;e.preventDefault();b.focus({preventScroll:true})});
 addEventListener('pointermove',e=>{if(!prem)return;const b=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('.taula button');if(!b||b.parentNode!==T||(b===prem&&!mogut))return;mogut=true;ini=null;neteja();linia(prem,b).forEach(x=>x.classList.add('a'));T.fi=b});
 addEventListener('pointerup',()=>{if(!prem)return;const a=prem;prem=null;if(mogut){prova(a,T.fi);return}toca(a)});addEventListener('pointercancel',()=>{prem=null;neteja()});
 const toca=b=>{if(ini&&ini!==b){const a=ini;ini=null;if(!prova(a,b)){ini=b;b.classList.add('a')}}else if(ini===b){ini=null;neteja()}else{neteja();ini=b;b.classList.add('a')}};
 T.addEventListener('keydown',e=>{const b=e.target.closest('button');if(!b)return;const d={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]}[e.key];if(d){e.preventDefault();const[r,c]=pos(b),R=r+d[0],C=c+d[1];if(R>=0&&C>=0&&R<J.g.length&&C<n){b.tabIndex=-1;const x=at(R,C);x.tabIndex=0;x.focus()}}else if((e.key==='Enter'||e.key===' ')&&!acabat){e.preventDefault();toca(b)}});
 B.forEach((b,i)=>b.tabIndex=i?-1:0);
 el.addEventListener('click',e=>{const f=e.target.closest('[data-fes]')?.dataset.fes;if(!f)return;
  if(f==='pista'){const i=J.p.findIndex((_,i)=>!fets.has(i));if(i<0)return;const[r,c]=J.s[net(J.p[i])],b=at(r,c);b.classList.remove('pi');void b.offsetWidth;b.classList.add('pi');b.focus();E.textContent=`«${J.p[i]}» comença a la lletra que fa pampallugues: fila ${r+1}, columna ${c+1}.`}
  if(f==='solucio'){tr=true;el.classList.add('sol');J.p.forEach((_,i)=>fets.has(i)||marca(i));E.textContent='Aquesta és la solució.';final()}
  if(f==='torna'){fets.clear();ini=null;acabat=tr=false;el.classList.remove('sol');B.forEach(b=>b.className='');li.forEach(x=>x.className='');el.querySelectorAll('.rj i').forEach(x=>{x.textContent='';x.className=''});const q=el.querySelector('.fi');if(q)q.hidden=true;digues()}
  if(f==='imprimeix')print()});
 digues()}
const html=J=>`<div class="taula" role="group" aria-label="Graella de lletres" style="--n:${J.g[0].length}">${J.g.map(f=>[...f].map(l=>`<button type="button">${l}</button>`).join('')).join('')}</div>`;
/* ---------- Generador ---------- */
const DIR=[[0,1],[1,0],[1,1],[-1,1],[0,-1],[-1,0],[-1,-1],[1,-1]];
function genera(P,m,niv){
 const D=DIR.slice(0,{1:2,2:4,3:8}[niv]),W=P.map(net),M=net(m),ord=W.map((_,i)=>i).sort((a,b)=>W[b].length-W[a].length),llarg=Math.max(...W.map(w=>w.length)),tot=W.reduce((a,w)=>a+w.length,0);
 const lim=performance.now()+1600;let mill=null,k=0;
 const base=Math.max(llarg,Math.ceil(Math.sqrt(M?tot*.92+M.length:tot*1.55)));
 while(performance.now()<lim){const R=base+(k%3===2?1:0)+Math.floor(k/900),C=Math.max(llarg,base-(k%4===3?1:0));k++;const g=Array.from({length:R},()=>Array(C).fill('')),s={};let ok=true;
  for(const i of ord){const w=W[i],op=[];for(const[dr,dc]of D)for(let r=0;r<R;r++)for(let c=0;c<C;c++){const er=r+dr*(w.length-1),ec=c+dc*(w.length-1);if(er<0||ec<0||er>=R||ec>=C)continue;let x=0,b=true;for(let j=0;j<w.length;j++){const q=g[r+dr*j][c+dc*j];if(q){if(q!==w[j]){b=false;break}x++}}if(b&&x<w.length)op.push([r,c,dr,dc,x])}
   if(!op.length){ok=false;break}const mx=Math.max(...op.map(o=>o[4])),t=M&&Math.random()<.6?op.filter(o=>o[4]===mx):op,[r,c,dr,dc]=t[Math.floor(Math.random()*t.length)];[...w].forEach((l,j)=>g[r+dr*j][c+dc*j]=l);s[w]=[r,c,r+dr*(w.length-1),c+dc*(w.length-1)]}
  if(!ok)continue;const buits=g.flat().filter(x=>!x).length-M.length;if(M&&buits<0)continue;
  if(!mill||buits<mill.buits)mill={g,s,buits};if(!M||buits===0)break}
 if(!mill)return null;const F='EAIRSNLTCUOMDP';let i=0;
 return{g:mill.g.map(f=>f.map(l=>l||(M[i]?M[i++]:F[Math.floor(Math.random()*F.length)])).join('')),s:mill.s,p:P,m,farcit:M?mill.buits:0}}
const G=document.getElementById('gen');
if(G){const $=i=>document.getElementById(i),fes=()=>{const P=[],v=new Set();for(const x of $('g-mots').value.split(/[\n,;]+/).map(x=>x.trim()).filter(Boolean)){const k=net(x);if(k.length>1&&!v.has(k)){v.add(k);P.push(x)}}
  const E=$('g-err');E.textContent='';if(P.length<3)return E.textContent='Escriu com a mínim tres paraules, una per línia.';if(P.length>24)return E.textContent='Són massa paraules: posa’n 24 com a màxim.';const ll=P.find(p=>net(p).length>16);if(ll)return E.textContent=`«${ll}» és massa llarga: el màxim són 16 lletres.`;
  if([...v].some(a=>[...v].some(b=>a!==b&&(a.includes(b)||a.includes([...b].reverse().join(''))))))E.textContent='Avís: hi ha una paraula dins d’una altra, i es podria trobar a dos llocs.';
  const J=genera(P,$('g-mis').value.trim(),+$('g-niv').value);if(!J)return E.textContent='Amb aquestes paraules no surt. Treu-ne alguna o escurça el missatge.';
  $('g-tit2').textContent=$('g-tit').value.trim()||'Sopa de lletres';const el=$('g-joc');el.className='joc';el.innerHTML=html(J)+`<ul class="mots">${P.map(p=>`<li>${esc(p.toLocaleUpperCase('ca'))}</li>`).join('')}</ul>${J.m&&!J.farcit?`<div class="rj">${caixes(J.m)}</div>`:''}<p class="estat" role="status"></p><div class="eines"><button type="button" data-fes="imprimeix" class="v">Imprimeix</button><button type="button" data-sol>Imprimeix amb la solució</button><button type="button" data-fes="solucio">Mostra la solució</button><button type="button" data-fes="torna">Amaga la solució</button></div>`;
  const nou=el.cloneNode(true);el.replaceWith(nou);sopa(nou,J);nou.querySelector('[data-sol]').onclick=()=>{const u=new Set();for(const[a,b,c,d]of Object.values(J.s)){const n=Math.max(Math.abs(c-a),Math.abs(d-b));for(let i=0;i<=n;i++)u.add((a+(c-a)/n*i)*J.g[0].length+b+(d-b)/n*i)}
   const f=document.createElement('div');f.className='joc sol full';f.innerHTML='<h2>Solució</h2>'+html(J)+(J.m&&!J.farcit?`<p>${esc(J.m)}</p>`:'');f.querySelectorAll('.taula button').forEach((b,i)=>u.has(i)&&b.classList.add('f'));G.append(f);addEventListener('afterprint',()=>f.remove(),{once:true});print()};
  if(J.farcit)E.textContent=`El missatge és a les primeres lletres que sobren; al final hi ha ${J.farcit} ${J.farcit===1?'lletra':'lletres'} de farciment. Torna-ho a provar o canvia una paraula perquè quadri just.`};
 $('g-fes').onclick=fes;fes()}
for(const el of document.querySelectorAll('[data-joc]'))sopa(el,JSON.parse(el.dataset.joc));
/* ---------- Mots encreuats ---------- */
for(const el of document.querySelectorAll('[data-enc]')){const I=[...el.querySelectorAll('input')],per={};I.forEach(i=>per[i.dataset.k]=i);let dir='h';const E=el.querySelector('.estat');
 const mou=(i,a,b)=>{const[r,c]=i.dataset.k.split(',').map(Number);return per[(r+a)+','+(c+b)]};
 I.forEach(i=>{i.addEventListener('focus',()=>i.select());i.addEventListener('pointerdown',()=>{const h=mou(i,0,1)||mou(i,0,-1),v=mou(i,1,0)||mou(i,-1,0);if(!(h&&v))dir=h?'h':'v'});
  i.addEventListener('input',()=>{i.value=net(i.value).slice(-1);i.className='';if(i.value)(dir==='h'?mou(i,0,1):mou(i,1,0))?.focus();if(I.every(x=>x.value===x.dataset.l))E.textContent='Perfecte! Els has resolt tots.'});
  i.addEventListener('keydown',e=>{const d={ArrowUp:[-1,0,'v'],ArrowDown:[1,0,'v'],ArrowLeft:[0,-1,'h'],ArrowRight:[0,1,'h']}[e.key];if(d){e.preventDefault();dir=d[2];mou(i,d[0],d[1])?.focus()}else if(e.key==='Backspace'&&!i.value){e.preventDefault();(dir==='h'?mou(i,0,-1):mou(i,-1,0))?.focus()}})});
 el.addEventListener('click',e=>{const f=e.target.closest('[data-fes]')?.dataset.fes;if(!f)return;if(f==='comprova'){const m=I.filter(i=>i.value&&i.value!==i.dataset.l),b=I.filter(i=>!i.value);I.forEach(i=>i.className=!i.value?'':i.value===i.dataset.l?'be':'mal');E.textContent=m.length?`${m.length===1?'Hi ha 1 lletra':'Hi ha '+m.length+' lletres'} per revisar.`:b.length?'De moment, tot bé. Queden caselles buides.':'Perfecte! Els has resolt tots.'}
  if(f==='solucio'){I.forEach(i=>{i.value=i.dataset.l;i.className='be'});E.textContent='Aquesta és la solució.'}if(f==='torna'){I.forEach(i=>{i.value='';i.className=''});E.textContent=''}if(f==='imprimeix')print()})}
/* ---------- Lletres desordenades ---------- */
for(const el of document.querySelectorAll('[data-des]')){const I=[...el.querySelectorAll('input')],E=el.querySelector('.estat');const mira=t=>{let b=0;I.forEach(i=>{const v=net(i.value),ok=v===i.dataset.l;if(ok)b++;i.className=ok?'be':t&&v?'mal':''});E.textContent=b===I.length?'Molt bé! Les has endreçat totes.':`${b} de ${I.length}.`};el.addEventListener('input',()=>mira(0));
 el.addEventListener('click',e=>{const f=e.target.closest('[data-fes]')?.dataset.fes;if(f==='comprova')mira(1);if(f==='solucio'){I.forEach(i=>i.value=i.dataset.w);mira(0)}if(f==='torna'){I.forEach(i=>i.value='');mira(0)}})}
/* ---------- Cercador de refranys i refrany del dia ---------- */
const C=document.getElementById('cerca');if(C){const L=[...document.querySelectorAll('.refs li')],S=[...document.querySelectorAll('.gr')],t=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();C.oninput=()=>{const q=t(C.value.trim());let n=0;L.forEach(l=>{const v=t(l.textContent).includes(q);l.hidden=!v;n+=v});S.forEach(s=>s.hidden=!s.querySelector('li:not([hidden])'));document.getElementById('cn').textContent=q?(n?`${n} ${n===1?'refrany':'refranys'}.`:'Cap refrany amb aquesta paraula.'):''}}
const X=document.getElementById('avui');if(X){const L=JSON.parse(X.dataset.r),d=new Date(),k=Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))/864e5)%L.length;X.querySelector('.rf').textContent=L[k][0];X.querySelector('p+p').textContent=L[k][1]}
})();
