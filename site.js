{
const each=(q,f,r=document)=>r.querySelectorAll(q).forEach(f);
// weld map on the home page
each('[data-weld]',box=>{const art=box.querySelector('.spool'),tabs=[...box.querySelectorAll('.tabs button')],txt=[...box.querySelectorAll('.rd>div')];
 const on=i=>{tabs.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));txt.forEach((d,j)=>d.hidden=i!==j);each('.wn',g=>g.toggleAttribute('data-on',+g.dataset.w===i+1),art)};
 tabs.forEach((b,i)=>b.addEventListener('click',()=>on(i)));art.addEventListener('click',e=>{const g=e.target.closest('.wn');if(g)on(+g.dataset.w-1)});on(2)});
// map of Europe: travel and past work
each('[data-map]',m=>{const T=JSON.parse(m.querySelector('script').textContent),p=m.querySelector('.mp'),pick=c=>{each('[data-c],[data-p]',x=>x.toggleAttribute('data-on',(x.dataset.c||'p:'+x.dataset.p)===c),m);p.children[0].textContent=T[c][0];p.children[1].textContent=T[c][1];p.children[2].textContent=T[c][2]};
 m.querySelector('svg').addEventListener('click',e=>{const q=e.target.closest('[data-p]');if(q){pick('p:'+q.dataset.p);return}const x=e.target.closest('[data-c]');if(x){x.parentNode.insertBefore(x,x.parentNode.querySelector('.air'));pick(x.dataset.c)}});
 each('[data-view]',b=>b.addEventListener('click',()=>{m.dataset.mode=b.dataset.view;if(T.PL)pick('PL');each('[data-view]',x=>x.setAttribute('aria-pressed',x===b),m)}),m)});
// copy a contract clause
document.addEventListener('click',async e=>{const b=e.target.closest('[data-copy]');if(!b)return;const p=b.closest('.cl').querySelector('p'),old=b.dataset.copy;try{await navigator.clipboard.writeText(p.textContent);b.textContent=b.dataset.done;setTimeout(()=>b.textContent=old,2500)}catch{const r=document.createRange();r.selectNodeContents(p);const s=getSelection();s.removeAllRanges();s.addRange(r)}});
// enquiry draft: kept in this browser tab only, so it survives the move between forms, pages and languages
const ss=(k,v)=>{try{if(v===undefined)return sessionStorage.getItem(k);v===null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch{return null}};
const dr=o=>{let d={};try{d=JSON.parse(ss('sv-draft'))||{}}catch{}if(o){d={...d,...o};ss('sv-draft',JSON.stringify(d))}return d};
const cut=(m,h)=>h&&m.startsWith(h)?m.slice(h.length).replace(/^\n+/,''):m;
const fill=f=>{const d=dr(),x=ss('sv-scope'),q=new URLSearchParams(location.search),sv=f.service,m=f.message;let k='';
 if(sv){const ix=(a,v)=>v?[...sv.options].findIndex(o=>o.dataset[a]===v):-1,go=i=>i<0?false:(sv.selectedIndex=i,true),url=go(ix('k',q.get('k')))||go(ix('s',q.get('s')));
  if(!url&&!go(ix('k',d.k))&&x)go(ix('k','desc'));k=sv.selectedOptions[0].dataset.k;if(f.town&&!f.town.value&&d.town)f.town.value=d.town;if(f.date){f.date.min=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);if(!f.date.value&&d.date)f.date.value=d.date}}
 let t=d.message||'';if(sv){t=cut(t,d.head);if(x&&x!==d.scope&&!t.includes(x))t=d.scope&&t.includes(d.scope)?t.replace(d.scope,x):t.trim()?x+'\n\n'+t:x;if(x&&(!m.value||(d.scope&&m.value.includes(d.scope)))){m.value=t;dr({scope:x})}}
 if(!m.value&&t)m.value=t;if(m.value.split('\n').length>3&&m.rows<6)m.rows=6;for(const n of['email','company'])if(f[n]&&!f[n].value&&d[n])f[n].value=d[n]};
addEventListener('pagehide',()=>each('form.frm',f=>{if(f.classList.contains('done'))return;const o={email:f.email.value,message:f.message.value};if(f.service){o.k=f.service.selectedOptions[0].dataset.k;for(const n of['company','town','date'])if(f[n])o[n]=f[n].value;if(o.message)o.head=''}if(Object.entries(o).some(([n,v])=>v&&n!=='k')||ss('sv-draft'))dr(o)}));
globalThis.svDraft=dr;
each('form.frm',f=>{fill(f);const st=f.querySelector('.st8'),bt=f.querySelector('button[type=submit]');f.addEventListener('submit',async e=>{e.preventDefault();if(bt.disabled)return;const em=f.email.value.trim(),okm=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em),okt=!!f.message.value.trim();f.email.setAttribute('aria-invalid',String(!okm));f.message.setAttribute('aria-invalid',String(!okt));if(!okm||!okt){st.textContent=f.dataset.err;(okm?f.message:f.email).focus();return}if(f.date&&!f.date.checkValidity()){st.textContent=f.date.validationMessage;f.date.focus();return}st.textContent='';
 const d=Object.fromEntries(new FormData(f));d.email=em;d.page=location.pathname;try{const u=new URL(document.referrer);if(f.service&&u.origin===location.origin&&u.pathname!==location.pathname)d.page=u.pathname+' > '+d.page}catch{}if(f.dataset.endpoint){bt.disabled=true;bt.setAttribute('aria-busy','true');st.textContent='…';try{const r=await fetch(f.dataset.endpoint,{method:'POST',headers:{'content-type':'application/json',accept:'application/json'},body:JSON.stringify(d)});let j=null;try{j=await r.json()}catch{}if(!r.ok||!j||j.ok!==true)throw 0;f.reset();ss('sv-scope',null);ss('sv-draft',null);f.classList.add('done');st.textContent=f.dataset.sent}catch{st.textContent=f.dataset.fail}finally{bt.disabled=false;bt.removeAttribute('aria-busy')}}
 else{try{await navigator.clipboard.writeText(Object.entries(d).filter(x=>x[1]).map(x=>x.join(': ')).join('\n'))}catch{}st.textContent=f.dataset.ok}})});
// phones: keep the enquiry button at hand, but not over a form
{const b=document.querySelector('.hd .r1>.btn'),fs=[...document.querySelectorAll('form.frm')];if(b&&!document.querySelector('form.frm select')&&!document.getElementById('tool')){let near=false;const up=()=>document.documentElement.toggleAttribute('data-cta',scrollY>600&&!near);if(fs.length){const seen=new Set(),o=new IntersectionObserver(e=>{e.forEach(x=>seen[x.isIntersecting?'add':'delete'](x.target));near=seen.size>0;up()});o.observe(fs[0]);each('.qv .qc',q=>o.observe(q))}addEventListener('scroll',up,{passive:true});up()}}
// menus: close on outside click, on a chosen link and on Escape
const menus=()=>[...document.querySelectorAll('details.dd[open],details.mn[open]')];
document.addEventListener('click',e=>{const a=e.target.closest('.mn .pp a,.dd a');menus().forEach(d=>{if(!d.contains(e.target)||a)d.open=false})});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const d=menus().pop();if(d){d.open=false;d.querySelector('summary').focus()}}});
// enlarge photos
document.addEventListener('click',e=>{const i=e.target.closest('.gal img,.plg img');if(!i)return;let d=document.querySelector('dialog.lbx');if(!d){d=document.createElement('dialog');d.className='lbx';d.innerHTML='<img alt=""><p></p><button type="button" aria-label="Zamknij / Close">×</button>';document.body.append(d);d.addEventListener('click',x=>{if(x.target===d||x.target.closest('button'))d.close()})}
 d.querySelector("img").src=i.src;d.querySelector('img').alt=i.alt;d.querySelector('p').textContent=[i.closest('figure').querySelector('figcaption').innerText,i.parentNode.querySelector('.ai')?.textContent].filter(Boolean).join(' · ');d.showModal()});
// sample reports: open the report named in the address
const hop=()=>{const d=/^#r\d$/.test(location.hash)&&document.querySelector('details'+location.hash);if(d){d.open=true;d.scrollIntoView()}};hop();addEventListener('hashchange',hop);each('.rpk a',a=>a.addEventListener('click',()=>{if(a.hash===location.hash)hop()}));
globalThis.svFill=()=>each('form.frm',fill);
}
