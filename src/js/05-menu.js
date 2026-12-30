/* ---------- art ---------- */
function art(k){
  const ball='<g><circle r="20" fill="#ff6b1a"/><path d="M-20 0H20M0-20V20M-14-14c6 5 6 23 0 28M14-14c-6 5-6 23 0 28" stroke="#3a1602" stroke-width="1.6" fill="none"/></g>';
  const s={q:'<text x="40" y="88" font-family="Anton" font-size="72" fill="#ff6b1a">?</text><rect x="100" y="30" width="170" height="16" rx="8" fill="#3d2f25"/><rect x="100" y="56" width="130" height="16" rx="8" fill="#3d2f25"/><rect x="100" y="82" width="150" height="16" rx="8" fill="#ff6b1a" opacity=".8"/><g transform="translate(300 64)">'+ball+'</g>',
  m:'<text x="24" y="58" font-family="Anton" font-size="34" fill="#f6ecdf">3×3 + 2×2</text><text x="24" y="100" font-family="Anton" font-size="34" fill="#ff6b1a">= 13 PTS</text><g transform="translate(300 60)">'+ball+'</g>',
  s:'<rect x="250" y="20" width="70" height="46" fill="#fffaf2"/><ellipse cx="270" cy="70" rx="24" ry="5" fill="none" stroke="#ff6b1a" stroke-width="4"/><path d="M60 100 Q160 -10 262 60" stroke="#ff9a4d" stroke-dasharray="4 8" fill="none" stroke-width="3"/><g transform="translate(60 92) scale(.8)">'+ball+'</g><rect x="20" y="108" width="200" height="8" rx="4" fill="#3d2f25"/><rect x="110" y="108" width="40" height="8" fill="#1f9d55"/>',
  j:'<g transform="translate(170 52) scale(.3)">'+jerseySVG('#FDB927','#552583','#552583','HOOPS',null)+'</g><text x="30" y="80" font-family="Anton" font-size="44" fill="#ff6b1a">#?</text><text x="222" y="78" font-family="Anton" font-size="24" fill="#f6ecdf">23·24·8</text>',
  c:'<g transform="translate(70 52) scale(.3)">'+jerseySVG('#007A33','#fff','#fff','','')+'</g><g transform="translate(170 52) scale(.3)">'+jerseySVG('#CE1141','#000','#fff','','')+'</g><g transform="translate(270 52) scale(.3)">'+jerseySVG('#1D428A','#FFC72C','#FFC72C','','')+'</g>',
  w:'<rect x="24" y="22" width="200" height="22" rx="6" fill="#3d2f25"/><rect x="24" y="52" width="170" height="22" rx="6" fill="#3d2f25"/><rect x="24" y="82" width="120" height="22" rx="6" fill="#ff6b1a" opacity=".8"/><circle cx="280" cy="48" r="26" fill="#4a3426"/><path d="M236 120 Q240 80 280 78 Q320 80 324 120Z" fill="#4a3426"/><text x="268" y="62" font-family="Anton" font-size="38" fill="#ff6b1a">?</text>',
  t:'<path d="M20 64H320" stroke="#3d2f25" stroke-width="6"/>'+[40,120,200,280].map((x,i)=>'<circle cx="'+(x+20)+'" cy="64" r="16" fill="'+(i<2?'#ff6b1a':'#3d2f25')+'"/><text x="'+(x+14)+'" y="71" font-family="Anton" font-size="20" fill="#fff">'+(i+1)+'</text>').join('')+'<text x="24" y="40" font-family="Anton" font-size="22" fill="#f6ecdf">1991</text><text x="262" y="110" font-family="Anton" font-size="22" fill="#f6ecdf">2025</text>',
  x:[0,1,2,3].map(r=>[0,1,2,3].map(c=>'<rect x="'+(60+c*56)+'" y="'+(8+r*27)+'" width="50" height="22" rx="5" fill="'+(r===0?['#f4c542','#f4c542','#f4c542','#f4c542'][c]:r===1&&c<2?'#ff6b1a':'#3d2f25')+'"/>').join('')).join(''),
  k:'<text x="26" y="86" font-family="Anton" font-size="64" fill="#3d2f25">1946</text><text x="30" y="82" font-family="Anton" font-size="64" fill="#ff6b1a" opacity=".9">1946</text><circle cx="270" cy="60" r="34" fill="none" stroke="#f6ecdf" stroke-width="4"/><path d="M294 84 L322 112" stroke="#f6ecdf" stroke-width="7" stroke-linecap="round"/><text x="258" y="74" font-family="Anton" font-size="36" fill="#f6ecdf">?</text>',
  h:'<rect x="0" y="100" width="340" height="20" fill="#7a4c24"/><rect x="292" y="22" width="6" height="56" fill="#fffaf2"/><ellipse cx="276" cy="60" rx="16" ry="4" fill="none" stroke="#ff6b1a" stroke-width="3"/><path d="M118 34 Q190 -18 268 52" stroke="#ff9a4d" stroke-dasharray="4 7" fill="none" stroke-width="2.5"/><g fill="#0d0907" stroke="#ff6b1a55" stroke-width="1.5"><circle cx="98" cy="30" r="9"/><path d="M92 40 L104 40 L108 72 L88 72Z"/><path d="M103 44 L112 24 L117 26 L109 48Z"/><path d="M90 72 L84 100 L90 100 L96 76Z M104 72 L112 94 L106 98 L98 76Z"/></g><circle cx="118" cy="26" r="7" fill="#ff6b1a"/>',
  b:'<rect x="30" y="30" width="120" height="60" rx="12" fill="#1f9d55"/><text x="58" y="72" font-family="Anton" font-size="30" fill="#fff">TRUE</text><rect x="170" y="30" width="130" height="60" rx="12" fill="#d7263d"/><text x="194" y="72" font-family="Anton" font-size="30" fill="#fff">FALSE</text>'}[k];
  return '<svg viewBox="0 0 340 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">'+s+'</svg>';
}

/* ---------- paint menus ---------- */
function lockTxt(o){return open(o)?'':'<span class="lock">🔒 Level '+o.lv+'</span>'}
function paint(){
  const L=lvInfo();$('lv').textContent='LV '+L.l;$('xpb').style.width=(100*L.x/L.n)+'%';$('xpt').textContent=L.x+'/'+L.n+' XP';
  $('games').innerHTML=GAMES.map(g=>'<button class="game'+(open(g)?'':' locked')+'" data-g="'+g.id+'">'+art(g.art)+lockTxt(g)+'<div class="t"><h3>'+g.n+'</h3><p>'+g.d+'</p>'+(P.best[g.id]!=null?'<span class="best">Best '+P.best[g.id]+'</span>':'')+'</div></button>').join('');
  $('diffs').innerHTML=DIFFS.map(d=>'<button aria-pressed="'+(sel.d===d.id)+'" class="diff'+(sel.d===d.id?' sel':'')+(open(d)?'':' locked')+'" data-d="'+d.id+'"><span class="dn">'+d.n+'</span><small>'+d.d+' <b>XP&nbsp;×'+d.m+'</b></small>'+lockTxt(d)+'</button>').join('');
  const g=GAMES.find(x=>x.id===sel.g),d=DIFFS.find(x=>x.id===sel.d);
  $('gsT').textContent=g.n;$('gsA').innerHTML=art(g.art);$('pick').textContent=g.d+(P.best[g.id]!=null?' Your best: '+P.best[g.id]+'.':'');$('start').textContent='Start on '+d.n;
  $('items').innerHTML=ITEMS.map(i=>'<div class="item'+(i.best?' best':'')+'"><h3>'+i.n+'</h3><div class="pr">'+i.p+'</div><p>'+i.d+'</p>'+(owns(i.id)?'<div class="own">✓ Unlocked</div>':'<button data-buy="'+i.id+'">Buy '+i.p+'</button>')+'</div>').join('');
  const marks=[...GAMES,...DIFFS].filter(o=>o.lv>1).sort((a,b)=>a.lv-b.lv);
  let tot=0;const rows=[];for(let l=1;l<=15;l++){const m=marks.filter(o=>o.lv===l);if(m.length||l===1||l%5===0)rows.push('<div><b>Level '+l+'</b><span>'+(l===1?'Trivia Quiz, Stat Math, Rookie, Pro':m.length?'Unlocks '+m.map(o=>o.n).join(', '):'Bragging rights')+' · '+tot+' XP'+(L.l>=l?' ✓':'')+'</span></div>');tot+=need(l)}
  $('road').innerHTML=rows.join('');
  paintDaily();
}
function lockedMsg(o,buyId){dlg(o.n+' is locked','Reach level '+o.lv+' to unlock it for free, or unlock it now in the shop.',[{t:'Keep playing'},{t:'Go to shop',c:'big',f:()=>{$('gs').close();buy(buyId)}}])}
document.addEventListener('click',e=>{
  const g=e.target.closest('[data-g]'),d=e.target.closest('[data-d]'),b=e.target.closest('[data-buy]');
  if(g){const o=GAMES.find(x=>x.id===g.dataset.g);if(!open(o))return lockedMsg(o,o.id);sel.g=o.id;if(!open(DIFFS[di()]))sel.d='rookie';paint();$('gs').showModal();$('start').focus({preventScroll:true})}
  if(d){const o=DIFFS.find(x=>x.id===d.dataset.d);if(!open(o))return lockedMsg(o,o.id);sel.d=o.id;paint()}
  if(b)buy(b.dataset.buy);
  if(e.target.closest('[data-close]'))e.target.closest('dialog').close();
});
/* tapping outside a dialog closes it */
document.querySelectorAll('dialog').forEach(x=>x.addEventListener('pointerdown',e=>{if(e.target!==x)return;const r=x.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)x.close()}));
/* light up the menu item for the part of the page on screen */
if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});['play','shop','levels'].forEach(i=>io.observe($(i)))}
function buy(id){
  const it=ITEMS.find(i=>i.id===id);
  if(PAY[id])dlg('Buy '+it.n+' for '+it.p,'You\'ll pay securely on a Stripe checkout page in a new tab. Your unlock is applied when you come back after paying.',[{t:'Cancel'},{t:'Pay '+it.p,c:'big',href:PAY[id]}]);
  else dlg(it.n+' · '+it.p,'Purchases are coming soon. Until then, keep levelling up to unlock it for free.',[{t:'OK',c:'big'}]);
}
function checkPaid(){const m=/^#paid-(\w+)$/.exec(location.hash);if(m&&ITEMS.some(i=>i.id===m[1])&&PAY[m[1]]){if(!P.own.includes(m[1]))P.own.push(m[1]);save();paint();toast('Thanks! '+ITEMS.find(i=>i.id===m[1]).n+' unlocked');history.replaceState(null,'','#play')}}
addEventListener('hashchange',checkPaid);

/* ---------- codes: only SHA-256 hashes are stored, never the codes themselves ---------- */
function sha256(s){
  const K=[],H=[];let n=2;const pr=x=>{for(let d=2;d*d<=x;d++)if(x%d===0)return 0;return 1};
  for(let i=0;i<64;n++)if(pr(n)){if(i<8)H[i]=(n**.5*2**32)|0;K[i++]=(n**(1/3)*2**32)|0}
  const b=[...new TextEncoder().encode(s)],l=b.length*8;b.push(128);while(b.length%64!==56)b.push(0);
  for(let i=7;i>=0;i--)b.push(i>3?0:(l>>>(i*8))&255);
  const r=(x,k)=>(x>>>k)|(x<<(32-k));
  for(let o=0;o<b.length;o+=64){const w=[];for(let i=0;i<16;i++)w[i]=(b[o+4*i]<<24)|(b[o+4*i+1]<<16)|(b[o+4*i+2]<<8)|b[o+4*i+3];
    for(let i=16;i<64;i++){const s0=r(w[i-15],7)^r(w[i-15],18)^(w[i-15]>>>3),s1=r(w[i-2],17)^r(w[i-2],19)^(w[i-2]>>>10);w[i]=(w[i-16]+s0+w[i-7]+s1)|0}
    let[a,B,c,d,e,f,g,hh]=H;
    for(let i=0;i<64;i++){const t1=(hh+(r(e,6)^r(e,11)^r(e,25))+((e&f)^(~e&g))+K[i]+w[i])|0,t2=((r(a,2)^r(a,13)^r(a,22))+((a&B)^(a&c)^(B&c)))|0;hh=g;g=f;f=e;e=(d+t1)|0;d=c;c=B;B=a;a=(t1+t2)|0}
    [a,B,c,d,e,f,g,hh].forEach((x,i)=>H[i]=(H[i]+x)|0)}
  return H.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('');
}
const CODES={'f2cc830f814cc436066f544e0440bd993a0f6074490f642b2357bb3c94cceffa':'all'};
$('redeem').onclick=()=>{$('ci').value='';$('cm').textContent='';$('cd').showModal();$('ci').focus()};
$('cx').onclick=()=>$('cd').close();
$('cf').onsubmit=async e=>{e.preventDefault();const v=$('ci').value.trim().toUpperCase();if(!v)return;
  const h=sha256(v);
  const id=CODES[h];if(!id){$('cm').textContent='That code isn\'t valid.';return}
  if(!P.own.includes(id))P.own.push(id);save();paint();$('cd').close();toast('Code accepted · '+ITEMS.find(i=>i.id===id).n+' unlocked')};

