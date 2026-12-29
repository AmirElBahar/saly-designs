(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],B=document.body;
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches,souris=matchMedia('(hover:hover) and (pointer:fine)').matches;
$$('form button[disabled]').forEach(b=>b.disabled=false);
// menu
const m=$('.mn'),n=$('.nav nav'),f=o=>{n.classList.toggle('ouv',o);m.setAttribute('aria-expanded',o);m.textContent=o?'Fermer':'Menu';B.style.overflow=o?'hidden':''};
m.onclick=()=>f(!n.classList.contains('ouv'));addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('ouv')){f(false);m.focus()}if(e.key==='Tab'&&n.classList.contains('ouv')){const L=[...$$('a',n),m],i=L.indexOf(document.activeElement);e.preventDefault();L[(i+(e.shiftKey?-1:1)+L.length)%L.length].focus()}});matchMedia('(min-width:861px)').addEventListener('change',e=>{if(e.matches&&n.classList.contains('ouv'))f(false)});
['teinte','marque','cases','en-teinte','en-marque','en-cases'].forEach(k=>{try{const o=JSON.parse(localStorage.getItem(k));if(o&&Date.now()-o.d>=6048e5)localStorage.removeItem(k)}catch(_){}});
const LG=['teinte','marque','cases'],bo=k=>LG.includes(k)?localStorage:sessionStorage,garde=(k,v)=>{try{v===null?bo(k).removeItem(k):bo(k).setItem(k,JSON.stringify({v,d:Date.now()}))}catch(e){}},prend=k=>{try{const o=JSON.parse(bo(k).getItem(k));return o&&Date.now()-o.d<6048e5?o.v:null}catch(e){return null}};
// le menu revient quand on remonte ; la plume suit le défilement
let y0=scrollY,att=false;const E=$('.ecs'),suit=()=>{att=false;const y=scrollY;if(!n.classList.contains('ouv')){if(y<innerHeight*.7)B.classList.toggle('navf',false);else if(y<y0-6)B.classList.toggle('navf',true);else if(y>y0+2)B.classList.toggle('navf',false)}y0=y;
if(E&&!calme){const r=E.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0){const p=Math.max(0,Math.min(1,(innerHeight*.45-r.top)/(r.height-innerHeight*.75)));E.style.setProperty('--p',p.toFixed(4));$('.ecr',E).classList.toggle('fini',p>.995)}}};
addEventListener('scroll',()=>{if(!att){att=true;requestAnimationFrame(suit)}},{passive:true});suit();
// un seul mouvement par bloc choisi, quand il arrive à l'écran
const O=$$('.mo-a,.sg');if('IntersectionObserver' in window){const io=new IntersectionObserver(L=>L.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vu');io.unobserve(e.target)}}),{threshold:.18});O.forEach(e=>io.observe(e))}else O.forEach(e=>e.classList.add('vu'));
// accueil : couleur de la page
const N=$$('.nu button'),teinte=(b,lu)=>{const k=b.style.getPropertyValue('--k'),n=b.textContent.trim();N.forEach(x=>x.setAttribute('aria-pressed',x===b));B.style.setProperty('--a',k);B.style.setProperty('--at',b.dataset.t);if(!lu)garde('teinte',{n,k});const e=$('#ecc');if(e)e.textContent='Commencer en '+n.toLowerCase()};N.forEach(b=>b.onclick=()=>teinte(b));if(N.length){const c=prend('teinte'),b=c&&N.find(x=>x.textContent.trim()===c.n);if(b)teinte(b,1)}
// accueil : le collage suit la souris et ses pièces se déplacent
const co=$('.co');if(co&&souris){let z=10,P=null,cx=0,cy=0,tx=0,ty=0,run=false;
const anim=()=>{cx+=(tx-cx)*.09;cy+=(ty-cy)*.09;co.style.setProperty('--mx',cx.toFixed(4));co.style.setProperty('--my',cy.toFixed(4));if(Math.abs(tx-cx)+Math.abs(ty-cy)>.002)requestAnimationFrame(anim);else run=false};
if(!calme)co.parentNode.addEventListener('pointermove',e=>{if(P)return;tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5;if(!run){run=true;requestAnimationFrame(anim)}});
[...co.children].forEach(c=>{const k=p=>parseFloat(c.style.getPropertyValue(p))||0;
c.addEventListener('pointerdown',e=>{if(e.button||e.pointerType==='touch')return;e.preventDefault();P={x:e.clientX-k('--dx'),y:e.clientY-k('--dy')};c.style.zIndex=++z;c.classList.add('pris');c.setPointerCapture(e.pointerId)});
c.addEventListener('pointermove',e=>{if(!P||!c.classList.contains('pris'))return;const W=co.clientWidth-c.offsetWidth-c.offsetLeft,H=co.clientHeight-c.offsetHeight-c.offsetTop;c.style.setProperty('--dx',Math.max(-c.offsetLeft,Math.min(W,e.clientX-P.x))+'px');c.style.setProperty('--dy',Math.max(-c.offsetTop,Math.min(H,e.clientY-P.y))+'px')});
const fin=()=>{P=null;c.classList.toggle('pris',false)};c.addEventListener('pointerup',fin);c.addEventListener('pointercancel',fin)})}
// projets : tri et visionneuse
const F=$$('.fi button'),mur=$('.mur');F.forEach(b=>b.onclick=()=>{F.forEach(x=>x.setAttribute('aria-pressed',x===b));const g=b.dataset.g;let k=0;$$('li[data-g]',mur).forEach(l=>{l.hidden=!!g&&l.dataset.g!==g;if(!l.hidden)k++});mur.dataset.n=g?k:'';mur.classList.toggle('tri',!!g);$('#compte').textContent=k+' projets affichés'});
const V=$('.vi2');if(V){let L=[],i=0;const T=$$('a[data-fd]',mur),va=k=>{i=(k+L.length)%L.length;const a=L[i],s=$('img',a),v=$('img',V),g=v.cloneNode();g.src=s.getAttribute('src');g.alt=s.alt;g.className=+s.getAttribute('height')>+s.getAttribute('width')?'haute':'';v.replaceWith(g);$('h2',V).textContent=$('h3',a).textContent;$('.ty3',V).textContent=$('.ty2',a).textContent;$('.de',V).textContent=a.dataset.de;$('.nb',V).textContent=(i+1)+' sur '+L.length;V.style.setProperty('--fd',a.dataset.fd);V.style.setProperty('--en',a.dataset.en);if(V.open)history.replaceState(history.state,'','#'+a.closest('li').id)};
const ouvre=(a,neuf)=>{L=T.filter(x=>!x.closest('li').hidden);if(!L.includes(a))L=T;va(L.indexOf(a));if(neuf)history.pushState({vue:1},'','#'+a.closest('li').id);V.showModal();V.scrollTop=0;B.style.overflow='hidden'};
T.forEach(a=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();ouvre(a,true)}));
$('.av',V).onclick=()=>va(i-1);$('.ap2',V).onclick=()=>va(i+1);$('.fe',V).onclick=()=>V.close();document.addEventListener('keydown',e=>{if(!V.open)return;if(e.key==='ArrowRight')va(i+1);if(e.key==='ArrowLeft')va(i-1)});
V.addEventListener('close',()=>{B.style.overflow='';if(history.state&&history.state.vue)history.back();else if(location.hash)history.replaceState(null,'',location.pathname+location.search);if(L[i])L[i].focus()});
const lien=()=>{const c=location.hash&&document.getElementById(location.hash.slice(1)),a=c&&$('a[data-fd]',c);if(a&&!V.open)ouvre(a);else if(!a&&V.open)V.close()};lien();addEventListener('popstate',lien);addEventListener('hashchange',lien)}
// projet : couleurs et motifs
const M=$('.mof');if(M){const C=$$('.cl button'),Y=$$('.ty button');C.forEach(b=>b.onclick=()=>{C.forEach(x=>x.setAttribute('aria-pressed',x===b));M.style.setProperty('--mk',b.style.getPropertyValue('--k'));M.style.setProperty('--me',b.dataset.e)});Y.forEach(b=>b.onclick=()=>{Y.forEach(x=>x.setAttribute('aria-pressed',x===b));$('.mof>svg rect').setAttribute('fill','url(#mo-'+b.dataset.m+')')})}
// calligraphie : rejouer le tracé, puis le mot suit jusqu'au formulaire
const re=$('.re');if(re){const s=$('.ecr');s.addEventListener('animationend',()=>s.classList.add('fini'));re.onclick=()=>{s.classList.toggle('fini',false);s.style.animation='none';s.getBoundingClientRect();s.style.animation='plume 3.6s cubic-bezier(.45,.05,.35,1) both'}}
const P=$('#prenom-f');if(P)P.onsubmit=e=>{e.preventDefault();garde('saly',{t:'calligraphie',m:'Prénom ou mot à calligraphier : '+$('input',P).value.trim()});location.href='contact.html'};
// Maison Saly : essai au mur, fiche de la pièce
const D=$('.fiche'),U=$('.mu'),copie=k=>{const c=$('#p'+k+' .pc'),v=c.cloneNode(false);v.append($('.cad',c).cloneNode(true));return v};
if(U){const pose=()=>{const k=$('[name=piece]:checked',U).value;$('.acc',U).replaceChildren(copie(k));const b=$('.b',U);b.dataset.piece=k;b.textContent='Demander la pièce n° '+k};
$$('[name=piece]',U).forEach(r=>r.onchange=pose);$$('[name=mur]',U).forEach(r=>r.onchange=()=>U.style.setProperty('--mur',r.value));
const r0=$('[name=mur]:checked',U);if(r0)U.style.setProperty('--mur',r0.value);pose();
$$('[data-piece]').forEach(b=>b.onclick=()=>{const k=b.dataset.piece;if(D.dataset.k!==k)$('form',D).reset();D.dataset.k=k;B.style.overflow='hidden';$('h2',D).textContent='Pièce n° '+k;$('.et',D).textContent='';$('.gau',D).replaceChildren(copie(k));$('.gau',D).style.background=U.style.getPropertyValue('--mur');D.showModal()});
D.addEventListener('close',()=>{B.style.overflow=''});$('.fe',D).onclick=()=>D.close();let fond=0;D.onpointerdown=e=>{fond=e.target===D};D.onclick=e=>{if(fond&&e.target===D)D.close()}}
// offres : composer son projet
const K=$('.cmp');if(K){
// une disposition par nombre d'éléments, sur 12 x 12 : colonne, ligne, largeur, hauteur
const G={1:[[0,0,12,12]],2:[[0,0,12,7],[0,7,12,5]],3:[[0,0,7,7],[7,0,5,7],[0,7,12,5]],4:[[0,0,7,6],[7,0,5,6],[0,6,5,6],[5,6,7,6]],5:[[0,0,7,6],[7,0,5,4],[7,4,5,4],[0,6,7,6],[7,8,5,4]],6:[[0,0,7,4],[7,0,5,4],[0,4,5,4],[5,4,7,4],[0,8,7,4],[7,8,5,4]],7:[[0,0,7,4],[7,0,5,4],[0,4,4,4],[4,4,4,4],[8,4,4,4],[0,8,5,4],[5,8,7,4]],8:[[0,0,7,4],[7,0,5,4],[0,4,4,4],[4,4,4,4],[8,4,4,4],[0,8,4,4],[4,8,4,4],[8,8,4,4]]};
const q=$$('.ch8 input',K),t=$('.tab',K),b=$('.b',K),r=$('.nbr',K),e=$('#nmq',K),X=document.createElement('canvas').getContext('2d');
const maj=()=>{const c=q.filter(x=>x.checked);q.forEach(x=>{const z=$('.'+x.value,t),k=c.indexOf(x),on=k>=0;if(on){const neuf=!z.classList.contains('on');if(neuf)z.style.transition='none';G[c.length][k].forEach((v,i)=>z.style.setProperty(['--x','--y','--l','--h'][i],v));if(neuf){z.getBoundingClientRect();z.style.transition=''}}z.classList.toggle('on',on)});t.classList.toggle('nul',!c.length);b.disabled=!c.length;r.textContent=c.length?c.length+(c.length>1?' éléments choisis':' élément choisi'):'Rien de choisi pour l’instant'};
const nom=()=>{$('#nmq-m',K).textContent=e.value.length>=e.maxLength?'40 caractères au maximum : vous pourrez donner le nom complet dans votre message.':'';const n=e.value.replace(/\s+/g,' ').trim()||'Votre marque',L=[...n];X.font='400 100px '+getComputedStyle(B).getPropertyValue('--t');t.style.setProperty('--n',Math.max(X.measureText(n).width/48,5).toFixed(2));$$('.nom',t).forEach(x=>x.textContent=n);t.classList.toggle('ar',/^[\u0600-\u06ff\u0750-\u077f]/.test(n));$$('.ini',t).forEach(x=>x.textContent=L[0].toLocaleUpperCase('fr'))};
const pose=()=>{const v=prend('cases');if(v)q.forEach(x=>x.checked=v.some(y=>y.z===x.value));maj()},note=()=>garde('cases',q.filter(x=>x.checked).map(x=>({z:x.value,n:x.dataset.n})));
e.value=prend('marque')||'';e.oninput=()=>{nom();garde('marque',e.value.trim()||null)};e.onkeydown=v=>{if(v.key==='Enter'&&!v.isComposing){v.preventDefault();e.blur()}};nom();document.fonts.ready.then(nom);q.forEach(x=>x.onchange=()=>{maj();note()});pose();addEventListener('pageshow',()=>{nom();pose()});
$('form',K).onsubmit=v=>{v.preventDefault();const c=q.filter(x=>x.checked);if(!c.length)return;note();const y=N.find(x=>x.getAttribute('aria-pressed')==='true');if(y)teinte(y);garde('saly',{t:c.length===1&&c[0].value==='z6'?'calligraphie':'marque',m:''});location.href='contact.html'}}
const C=$('#contact-f');if(C){const o=prend('saly')||{},c=prend('teinte'),l=o.m&&o.t==='calligraphie'?null:prend('cases'),r=o.t&&$(`input[value="${o.t}"]`,C),T=$('textarea',C),f=$('[name=marque]',C),w=prend('marque');
// le message préparé, puis ce que le visiteur a déjà écrit lui-même : rien de lui n'est écrasé
const m=(c?'Ma couleur de départ : '+c.n+'\n':'')+(l&&l.length?'Je voudrais :\n'+l.map(x=>'- '+x.n).join('\n')+'\n':'')+(o.m||''),d=prend('brouillon');
C.pre=m;if(r)r.checked=true;T.value=!d?m:d.m===m?d.x:d.m&&d.x.includes(d.m)?d.x.replace(d.m,()=>m):m+d.x;
const haut=()=>{T.style.height='auto';T.style.height=Math.min(T.scrollHeight+4,520)+'px'};T.addEventListener('input',()=>{garde('brouillon',{m,x:T.value});haut()});haut();document.fonts.ready.then(haut);
if(f){if(w)f.value=w;f.addEventListener('input',()=>garde('marque',f.value.trim()||null))}if(c){B.style.setProperty('--a',c.k);B.style.setProperty('--at','#fff')}}
$$('a[data-sujet]').forEach(a=>a.addEventListener('click',()=>garde('saly',{t:a.dataset.sujet,m:(prend('saly')||{}).m||''})))
// formulaires : le message s'ouvre dans WhatsApp ou la messagerie du visiteur, le site n'envoie et ne garde rien
const WA='',ML='';$$('form[data-envoi]').forEach(q=>{const x=k=>(new FormData(q).get(k)||'').trim(),p=q.closest('.fiche'),n=$('.et',q),
sj=()=>p?$('h2',p).textContent+', Maison Saly':{marque:'Une marque',calligraphie:'Une calligraphie',piece:'Une pièce Maison Saly'}[x('sujet')]||'Votre studio',
lire=()=>['Bonjour Salma, je m’appelle '+x('nom')+'.','Sujet : '+sj(),x('msg'),...[['marque','Ma marque'],['pays','Mon pays'],['budget','Mon budget'],['delai','Pour quand']].filter(a=>x(a[0])).map(a=>a[1]+' : '+x(a[0]))].filter(Boolean).join('\n\n'),
copier=async t=>{try{await navigator.clipboard.writeText(t);return 1}catch(_){const z=document.createElement('textarea');z.value=t;q.append(z);z.select();const ok=document.execCommand('copy');z.remove();return ok}};const vu={};
q.onsubmit=e=>{e.preventDefault();const mail=(e.submitter&&e.submitter.value||(ML?'mail':'wa'))==='mail';if(Date.now()-vu[mail]<1000)return;
if(!x('nom')||(!p&&!x('msg'))){const v=$(x('nom')?'textarea':'[name=nom]',q);v.value='';v.reportValidity();return}vu[mail]=Date.now();
const t=lire(),mm=b=>'mailto:'+ML+'?subject='+encodeURIComponent(sj()+', '+x('nom'))+'&body='+encodeURIComponent(b.replace(/\n/g,'\r\n'));let u=mail?mm(t):'https://wa.me/'+WA+'?text='+encodeURIComponent(t);const long=mail&&u.length>1900;if(long){copier(t);u=mm('Bonjour Salma,\n\n')}
const a=document.createElement('a');a.href=u;if(!mail){a.target='_blank';a.rel='noopener'}
n.textContent='Aperçu : rien n’est parti. À l’ouverture, ce bouton ouvrira '+(mail?'votre messagerie':'WhatsApp')+'. ';
const c=document.createElement('button');c.type='button';c.className='cop';c.textContent='Copier le message';c.onclick=async()=>{c.textContent=await copier(lire())?'Message copié':'Copie impossible'};n.append(c);;n.scrollIntoView({block:'nearest'})}});
// changer de langue sur la page contact : ce que le visiteur a écrit le suit
if(C){const T=$('textarea',C),N=['nom','marque','pays','budget','delai'],S=sessionStorage;try{const v=JSON.parse(S.getItem('passage'));S.removeItem('passage');if(v){N.forEach(k=>{if(v[k])$('[name='+k+']',C).value=v[k]});const s=$('input[value="'+v.sujet+'"]',C);if(s)s.checked=true;if(v.msg){const d=C.pre;T.value=d+(d&&!d.endsWith('\n')?'\n':'')+v.msg;T.dispatchEvent(new Event('input'))}}}catch(_){}
const pre=C.pre;$$('.lang').forEach(a=>a.addEventListener('click',()=>{const F=new FormData(C),v={sujet:F.get('sujet')};N.forEach(k=>v[k]=(F.get(k)||'').trim());v.msg=pre&&T.value.includes(pre)?T.value.replace(pre,'').trim():T.value.trim();try{S.setItem('passage',JSON.stringify(v))}catch(_){}}))}
const ou=$('#oubli');if(ou)ou.onclick=()=>{['teinte','marque','cases','saly','brouillon'].forEach(k=>['','en-'].forEach(l=>{try{bo(k).removeItem(l+k)}catch(_){}}));try{sessionStorage.removeItem('passage')}catch(_){}$('.et',ou.parentNode).textContent='C’est effacé.'};
// la calligraphie du pied s'écrit quand elle est vraiment à l'écran, puis reste entière
const pg=$('.pied .gch');if(pg){const e=$('.ecr',pg);e.addEventListener('animationend',()=>e.classList.add('fini'));if('IntersectionObserver' in window){const li=$('.pied .lig');let a=0,z=0;const o=new IntersectionObserver(L=>{for(const x of L)x.target===pg?a=x.intersectionRatio:z=x.isIntersecting;if(a>=.7||(z&&a>.1)){pg.classList.add('vu');o.disconnect()}},{threshold:[0,.12,.4,.7]});o.observe(pg);if(li)o.observe(li)}else pg.classList.add('vu')}})();
