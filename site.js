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
// enquiry form: posts to data-endpoint when it is set
const fill=f=>{try{const x=sessionStorage.getItem('sv-scope');if(x&&f.service&&!f.message.value)f.message.value=x}catch{}const q=parseInt(new URLSearchParams(location.search).get('s'),10);if(f.service&&q>=0&&q<f.service.options.length)f.service.selectedIndex=q};
each('form.frm',f=>{fill(f);const st=f.querySelector('.st8'),bt=f.querySelector('button[type=submit]');f.addEventListener('submit',async e=>{e.preventDefault();if(bt.disabled)return;const em=f.email.value.trim(),okm=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em),okt=!!f.message.value.trim();f.email.setAttribute('aria-invalid',String(!okm));f.message.setAttribute('aria-invalid',String(!okt));if(!okm||!okt){st.textContent=f.dataset.err;(okm?f.message:f.email).focus();return}
 const d=Object.fromEntries(new FormData(f));d.email=em;d.page=location.pathname;try{const u=new URL(document.referrer);if(f.service&&u.origin===location.origin&&u.pathname!==location.pathname)d.page=u.pathname+' > '+d.page}catch{}if(f.dataset.endpoint){bt.disabled=true;bt.setAttribute('aria-busy','true');st.textContent='…';try{const r=await fetch(f.dataset.endpoint,{method:'POST',headers:{'content-type':'application/json',accept:'application/json'},body:JSON.stringify(d)});let j=null;try{j=await r.json()}catch{}if(!r.ok||!j||j.ok!==true)throw 0;f.reset();try{sessionStorage.removeItem('sv-scope')}catch{}f.classList.add('done');st.textContent=f.dataset.sent}catch{st.textContent=f.dataset.fail}finally{bt.disabled=false;bt.removeAttribute('aria-busy')}}
 else{try{await navigator.clipboard.writeText(Object.entries(d).filter(x=>x[1]).map(x=>x.join(': ')).join('\n'))}catch{}st.textContent=f.dataset.ok}})});
// phones: keep the enquiry button at hand, but not over a form
{const b=document.querySelector('.hd .r1>.btn'),fs=[...document.querySelectorAll('form.frm')];if(b&&!document.querySelector('form.frm select')&&!document.getElementById('tool')){let near=false;const up=()=>document.documentElement.toggleAttribute('data-cta',scrollY>600&&!near);if(fs.length){const seen=new Set(),o=new IntersectionObserver(e=>{e.forEach(x=>seen[x.isIntersecting?'add':'delete'](x.target));near=seen.size>0;up()});o.observe(fs[0]);each('.qv .qc',q=>o.observe(q))}addEventListener('scroll',up,{passive:true});up()}}
// standards menu: close on outside click and Escape
document.addEventListener('click',e=>{document.querySelectorAll('details.dd[open]').forEach(d=>{if(!d.contains(e.target))d.open=false})});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('details.dd[open]').forEach(d=>{d.open=false;d.querySelector('summary').focus()})});
// enlarge photos
document.addEventListener('click',e=>{const i=e.target.closest('.gal img,.plg img');if(!i)return;let d=document.querySelector('dialog.lbx');if(!d){d=document.createElement('dialog');d.className='lbx';d.innerHTML='<img alt=""><p></p><button type="button" aria-label="Zamknij / Close">×</button>';document.body.append(d);d.addEventListener('click',x=>{if(x.target===d||x.target.closest('button'))d.close()})}
 d.querySelector('img').src=i.currentSrc||i.src;d.querySelector('img').alt=i.alt;d.querySelector('p').textContent=[i.closest('figure').querySelector('figcaption').innerText,i.parentNode.querySelector('.ai')?.textContent].filter(Boolean).join(' · ');d.showModal()});
// sample reports: open the report named in the address
const hop=()=>{const d=/^#r\d$/.test(location.hash)&&document.querySelector('details'+location.hash);if(d){d.open=true;d.scrollIntoView()}};hop();addEventListener('hashchange',hop);
globalThis.svFill=()=>each('form.frm',fill);
}
