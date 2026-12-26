(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const m=$('.mn'),n=$('.nav nav'),f=o=>{n.classList.toggle('ouv',o);m.setAttribute('aria-expanded',o);m.textContent=o?'Fermer':'Menu';document.body.style.overflow=o?'hidden':''};
m.onclick=()=>f(!n.classList.contains('ouv'));addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('ouv')){f(false);m.focus()}});
const garde=(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}},prend=k=>{try{const v=sessionStorage.getItem(k);sessionStorage.removeItem(k);return v}catch(e){return null}};
// accueil : pastilles de couleur
const N=$$('.nu button');N.forEach(b=>b.onclick=()=>{N.forEach(x=>x.setAttribute('aria-pressed',x===b));document.body.style.setProperty('--a',b.style.getPropertyValue('--k'));document.body.style.setProperty('--at',b.dataset.t)});
// projets : tri
const F=$$('.fi button'),mur=$('.mur');F.forEach(b=>b.onclick=()=>{F.forEach(x=>x.setAttribute('aria-pressed',x===b));const g=b.dataset.g;let k=0;$$('li',mur).forEach(l=>{l.hidden=!!g&&l.dataset.g!==g;if(!l.hidden)k++});g?mur.dataset.n=k:delete mur.dataset.n;$('#compte').textContent=k+' projets affichés'});
// calligraphie : le prénom suit jusqu'au formulaire
const P=$('#prenom-f');if(P)P.onsubmit=e=>{e.preventDefault();garde('saly',JSON.stringify({t:'calligraphie',m:'Prénom ou mot à calligraphier : '+$('input',P).value.trim()}));location.href='contact.html'};
// Maison Saly : fiche de la pièce
const D=$('dialog');$$('[data-piece]').forEach(b=>b.onclick=()=>{$('h2',D).textContent=b.dataset.piece;$('.et',D).textContent='';const p=b.closest('.pc'),v=p.cloneNode(false);v.append($('.cad',p).cloneNode(true));$('.gau',D).replaceChildren(v);D.showModal()});if(D){$('.fe',D).onclick=()=>D.close();D.onclick=e=>{if(e.target===D)D.close()}}
// formulaires : maquette, rien ne part
$$('form[data-maquette]').forEach(q=>q.onsubmit=e=>{e.preventDefault();$('.et',q).textContent='Maquette : le formulaire marche, mais rien n’a été envoyé.'});
const C=$('#contact-f');if(C){const v=prend('saly');if(v)try{const o=JSON.parse(v);const r=$(`input[value="${o.t}"]`,C);if(r)r.checked=true;$('textarea',C).value=o.m}catch(e){}}
$$('a[data-sujet]').forEach(a=>a.addEventListener('click',()=>garde('saly',JSON.stringify({t:a.dataset.sujet,m:''}))));
document.addEventListener('click',e=>{const a=e.target.closest('a[href="#"]');if(a)e.preventDefault()})})();
