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
const fill=f=>{try{const x=sessionStorage.getItem('sv-scope');if(x&&!f.message.value)f.message.value=x}catch{}};
each('form.frm',f=>{fill(f);const st=f.querySelector('.st8');f.addEventListener('submit',async e=>{e.preventDefault();if(!f.email.value.includes('@')||!f.message.value.trim()){st.textContent=f.dataset.err;(f.email.value.includes('@')?f.message:f.email).focus();return}
 const d=Object.fromEntries(new FormData(f));if(f.dataset.endpoint){try{const r=await fetch(f.dataset.endpoint,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(d)});if(!r.ok)throw 0;f.reset();st.textContent=f.dataset.sent}catch{st.textContent=f.dataset.fail}}
 else{try{await navigator.clipboard.writeText(Object.entries(d).filter(x=>x[1]).map(x=>x.join(': ')).join('\n'))}catch{}st.textContent=f.dataset.ok}})});
// enlarge photos
document.addEventListener('click',e=>{const i=e.target.closest('.gal img,.plg img');if(!i)return;let d=document.querySelector('dialog.lbx');if(!d){d=document.createElement('dialog');d.className='lbx';d.innerHTML='<img alt=""><p></p><button type="button" aria-label="Zamknij / Close">×</button>';document.body.append(d);d.addEventListener('click',x=>{if(x.target===d||x.target.closest('button'))d.close()})}
 d.querySelector('img').src=i.currentSrc||i.src;d.querySelector('img').alt=i.alt;d.querySelector('p').textContent=i.closest('figure').querySelector('figcaption').innerText;d.showModal()});
globalThis.svFill=()=>each('form.frm',fill);
}
