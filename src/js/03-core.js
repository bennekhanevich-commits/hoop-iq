/* ---------- helpers ---------- */
const $=i=>document.getElementById(i);
let rnd=Math.random;
const R=(a,b)=>a+Math.floor(rnd()*(b-a+1));
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='hoopiq.v1';
let P={xp:0,own:[],best:{}};
try{Object.assign(P,JSON.parse(localStorage.getItem(KEY))||{})}catch(e){}
/* progress is kept in this browser and, when signed in, in the player's own private cloud save (so it survives closing the app and works across devices) */
let cloud=null,cT=0,cBusy=0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){};window.claude?.hot?.snapshot?.(()=>P);if(cloud){clearTimeout(cT);cT=setTimeout(push,1500)}};
async function push(){if(cBusy){cT=setTimeout(push,1000);return}cBusy=1;try{await cloud.set(JSON.parse(JSON.stringify(P)))}catch(e){}cBusy=0}
function merge(r){if(!r)return;P.xp=Math.max(P.xp||0,r.xp||0);P.own=[...new Set([...(P.own||[]),...(r.own||[])])];P.seen=[...new Set([...(P.seen||[]),...(r.seen||[])])];P.best=Object.assign({},r.best||{},P.best||{});if((r.daily?.last||'')>(P.daily?.last||''))P.daily=r.daily}
(async()=>{try{
  const db=await window.claude?.use?.('db');if(!db)return;const u=await window.claude.use('user');if(!u)return;
  const id=await u.id();if(!id)return;const doc=db.doc('data/users/'+id+'/profile');const s=await doc.get();
  if(!s.exists&&s.metadata?.fromCache)return;
  if(s.exists)merge(s.data());cloud=doc;seen=new Set(P.seen||[]);paint();save();
}catch(e){}})();
const need=l=>100+50*(l-1);
function lvInfo(){let l=1,x=P.xp;while(x>=need(l)){x-=need(l);l++}return{l,x,n:need(l)}}
const owns=id=>P.own.includes('all')||P.own.includes(id);
const open=o=>lvInfo().l>=o.lv||owns(o.id);
let sel={g:'trivia',d:'rookie'};

function toast(t){const e=$('toast');e.textContent=t;e.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display='none',2600)}
function dlg(title,body,btns){$('dT').textContent=title;$('dB').textContent=body;$('dR').innerHTML='';btns.forEach(b=>{const x=document.createElement(b.href?'a':'button');x.textContent=b.t;x.className=b.c||'ghost';if(b.href){x.href=b.href;x.target='_blank';x.rel='noopener';x.style.cssText='display:inline-flex;align-items:center;padding:10px 18px;border-radius:12px;text-decoration:none;font-weight:700'}x.onclick=()=>{$('dlg').close();b.f?.()};$('dR').append(x)});$('dlg').showModal()}

function addXP(n){const before=lvInfo().l;P.xp+=Math.round(n);save();const a=lvInfo().l;if(a>before){const un=[...GAMES,...DIFFS].filter(o=>o.lv>before&&o.lv<=a).map(o=>o.n);toast('Level up! Level '+a+(un.length?' · Unlocked '+un.join(', '):''))}paint()}

