// price map: town or country + scope -> published price, then prefill the enquiry form
document.querySelectorAll('[data-quote]').forEach(R=>{
const D=JSON.parse(R.querySelector('script').textContent),S=D.s,$=q=>R.querySelector(q),sel=$('select'),svg=$('svg'),land=$('.ql'),route=$('.qr'),pin=$('.qp'),lab=$('.qt'),K=D.k;
let at={t:D.d,x:0,y:0,n:''};
const km=p=>Math.round(Math.hypot(p.x-K[0],p.y-K[1])/.9/5)*5,scope=()=>R.querySelector('input:checked').value;
const town=i=>D.c[i],near=(x,y)=>D.c.map((c,i)=>[Math.hypot(c[1]-x,c[2]-y),i]).sort((a,b)=>a[0]-b[0])[0];
function state(){if(at.t==='o')return{o:1,n:S.oth};if(at.t[0]==='x'){const c=D.x[+at.t.slice(1)];return{ab:1,car:c[1],n:c[0]}}
 return{n:at.n,d:km(at),coast:town(at.i)[3],in:Math.hypot(at.x-K[0],at.y-K[1])<=108.5}}
function price(s,z){const P=S.p;
 if(s==='docs')return[P.docs,S.docs];
 if(z.ab){if(s==='order')return[S.req,[S.reqt]];return[P.abroad,[S.cost,z.car===2?S.rt:z.car?S.car:S.fly,S[s][0],S.rep]]}
 const T=z.o?[S.oto]:z.coast?[S.tco]:[];
 if(s==='test')return[S.from+' '+P.test,[...S.test,...T]];
 if(s==='audit')return[S.from+' '+P.day,[...S.audit,...T]];
 if(s==='order')return[P.order,[...S.order,...T]];
 return z.in?[S.from+' '+P.day,[S.tin,S.day[0],S.rep]]:[P.range,[z.o?S.oto:z.coast?S.tco:S.tout,S.day[0],S.rep]]}
function draw(){const s=scope(),z=state(),[a,L]=price(s,z),off=s==='docs';
 $('.qb').textContent=a;if(a!==S.req){const u=document.createElement('small');u.textContent=S.net+(off?'':z.ab?' '+S.pab:z.coast?' '+S.ptr:'');$('.qb').append(' ',u)}$('.qu').innerHTML='';L.forEach(t=>{const li=document.createElement('li');li.textContent=t;$('.qu').append(li)});
 $('.qw').textContent=off?S.nov:z.ab?z.n:z.n+(z.d?' · '+S.km.replace('#',z.d):'');
 R.classList.toggle('off',off||!!z.ab||!!z.o);
 if(!z.ab&&!z.o){const x=at.x,y=at.y,mx=(K[0]+x)/2,my=(K[1]+y)/2,dx=x-K[0],dy=y-K[1],b=dx>0?.16:-.16;
  route.setAttribute('d',`M${K[0]} ${K[1]}Q${mx+dy*b} ${my-dx*b} ${x} ${y}`);route.classList.remove('go');void route.getBoundingClientRect();route.classList.add('go');
  pin.setAttribute('transform',`translate(${x} ${y})`);const u=pin.firstElementChild;u.classList.remove('go');void u.getBoundingClientRect();u.classList.add('go');
  const l=x>600;lab.setAttribute('x',x+(l?-26:26));lab.setAttribute('y',y-26);lab.setAttribute('text-anchor',l?'end':'start');lab.textContent=z.n;
  const w=z.n.length*15,x0=l?x-26-w:x+26;
  R.querySelectorAll('.qn text').forEach(t=>{const X=+t.getAttribute('x'),Y=+t.getAttribute('y'),W=t.textContent.length*14,A=t.getAttribute('text-anchor'),L0=A==='end'?X-W:A==='middle'?X-W/2:X;
   t.style.opacity=(L0<x0+w+8&&L0+W>x0-8&&Math.abs(Y-(y-26))<30)||(L0<x+24&&L0+W>x-24&&Y>y-52&&Y-24<y)?0:''})}
}
function set(v){if(v[0]==='x'||v==='o')at={t:v};else{const i=+v,c=town(i);at={t:v,i,x:c[1],y:c[2],n:c[0]}}draw()}
// the choice is kept for the enquiry, the other languages and the way back; a line already written to the enquiry follows it
const ask=document.querySelector('#ask form.frm'),line=()=>{const s=scope(),z=state();return S.names[s]+(s==='docs'?'':', '+S.at.replace('#',z.o?S.ohn:z.n))+'.'},
 mine=t=>(t&&t===globalThis.svDraft?.().head)||Object.values(S.names).some(n=>t.startsWith(n+', '+S.at.replace('#',''))||t===n+'.'),
 head=(m,add)=>{const L=m.value.split('\n');if(mine(L[0]))L[0]=line();else if(!add)return;else L.unshift(line());m.value=L.join('\n')},
 keep=()=>{const s=scope(),z=state();try{sessionStorage.setItem('sv-q',JSON.stringify([sel.value,s]))}catch{}if(ask)head(ask.message);globalThis.svDraft?.({k:s,town:s==='docs'||z.o?'':z.n,head:line()})};
sel.addEventListener('change',()=>{set(sel.value);keep()});
R.querySelectorAll('input').forEach(i=>i.addEventListener('change',()=>{draw();keep()}));
land.addEventListener('click',e=>{const m=svg.getScreenCTM().inverse(),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m),[d,i]=near(p.x,p.y),c=town(i);
 sel.value=String(i);at=d<16?{t:String(i),i,x:c[1],y:c[2],n:c[0]}:{t:String(i),i,x:p.x,y:p.y,n:S.near.replace('#',c[0])};draw();keep()});
$('.qgo').addEventListener('click',e=>{keep();const f=ask;if(!f)return;e.preventDefault();const m=f.message;if(m.value.trim())head(m,1);else m.value=line()+'\n'+S.ask;m.rows=6;
 const q=matchMedia('(prefers-reduced-motion:reduce)').matches;f.scrollIntoView({behavior:q?'auto':'smooth',block:'center'});setTimeout(()=>f.email.focus({preventScroll:true}),q?0:600)});
// shareable price: /?t=radom&s=test#price
const slug=t=>t.toLowerCase().replace(/ł/g,'l').replace(/ø/g,'o').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z]+/g,'-'),
 names=[...sel.options].map(o=>[o.value,...o.textContent.split(/[()]/).map(x=>slug(x.trim())).filter(Boolean)]),
 U=new URLSearchParams(location.search),wt=slug(U.get('t')||''),want=names.find(n=>n.slice(1).includes(wt))||names.find(n=>wt==='warszawa'&&n[1]==='warsaw'),radio=[...R.querySelectorAll('input')].find(i=>i.value===U.get('s'));
if(radio)radio.checked=true;
const cp=$('.qcp');cp.addEventListener('click',()=>{const s=scope(),link=location.origin+location.pathname+'?t='+names.find(n=>n[0]===sel.value).at(-1)+(s==='day'?'':'&s='+s)+'#price',done=()=>{cp.textContent=S.ok;setTimeout(()=>cp.textContent=S.cp,2500)};
 navigator.clipboard?navigator.clipboard.writeText(link).then(done,()=>prompt('',link)):prompt('',link)});
let was=null;try{was=JSON.parse(sessionStorage.getItem('sv-q'))}catch{}
if(!want&&!radio&&was&&[...sel.options].some(o=>o.value===was[0])){sel.value=was[0];const i=[...R.querySelectorAll('input')].find(i=>i.value===was[1]);if(i)i.checked=true}else sel.value=want?want[0]:D.d;
set(sel.value);
// after Back or Reload the browser may put old values into the fields: read them again
addEventListener('pageshow',()=>{if(sel.value!==at.t)set(sel.value);else draw();if(ask)head(ask.message)});
if('IntersectionObserver'in window){const o=new IntersectionObserver(x=>{if(x[0].isIntersecting){o.disconnect();draw()}},{threshold:.35});o.observe(svg)}
});
