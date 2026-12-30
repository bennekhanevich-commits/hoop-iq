/* timeline: order 4 dated moments */
const EVENTS=(()=>{const e=[];
  for(const y in FMVP)e.push([+y,FMVP[y]+' wins Finals MVP']);
  for(const y in MVP)e.push([+y,MVP[y]+' wins league MVP']);
  for(const y in PICK1)e.push([+y,PICK1[y]+' is the No. 1 draft pick']);
  const c={};for(const y in CHAMPS)(c[CHAMPS[y]]=c[CHAMPS[y]]||[]).push(+y);
  for(const t in c)if(c[t].length===1)e.push([c[t][0],'The '+t+' win their only title since 1980']);
  return e})();
function timeline(){
  const d=di(),m=DIFFS[d].m,gap=[8,5,3,1][d];
  run={i:0,score:0,xp:0,n:5};
  const next=()=>{
    if(run.i>=run.n)return finish(run.score+'/20',(run.score>=17?'A walking history book.':run.score>=11?'Nice sense of history.':'History takes practice. Run it back.'));
    let set;for(let k=0;k<50;k++){set=[];for(const ev of shuf(EVENTS)){if(set.every(s=>Math.abs(s[0]-ev[0])>=gap&&s[1].split(' ')[0]!==ev[1].split(' ')[0]))set.push(ev);if(set.length===4)break}if(set.length===4)break}
    const right=[...set].sort((a,b)=>a[0]-b[0]);let order=[],done=0;
    S.innerHTML=head('<span class="chip">Round '+(run.i+1)+'/'+run.n+'</span><span class="chip">Score '+run.score+'</span>')+'<div class="qbox"><div class="q">Tap in order: oldest first</div><div class="tl">'+set.map((e,k)=>'<button class="tlc" data-k="'+k+'"><b class="tln"></b><span>'+esc(e[1])+'</span><em class="tly"></em></button>').join('')+'</div><div class="row" style="margin-top:12px"><button class="ghost" id="tr">Clear</button></div><div class="fb" id="fb" role="status"></div></div>';
    const cs=[...S.querySelectorAll('.tlc')];
    const paintO=()=>cs.forEach((b,k)=>{const at=order.indexOf(k);b.querySelector('.tln').textContent=at<0?'':at+1;b.classList.toggle('on',at>=0)});
    $('tr').onclick=()=>{if(!done){order=[];paintO()}};
    cs.forEach((b,k)=>b.onclick=()=>{if(done)return;const at=order.indexOf(k);if(at>=0)order.splice(at,1);else order.push(k);paintO();if(order.length<4)fx('tap');
      if(order.length===4){done=1;let ok=0;order.forEach((k2,pos)=>{const good=set[k2]===right[pos];if(good)ok++;cs[k2].classList.add(good?'good':'badx')});
        cs.forEach((c,k2)=>c.querySelector('.tly').textContent=set[k2][0]);$('tr').disabled=true;fx(ok===4?'win':ok?'good':'bad');
        run.score+=ok;const g=ok*12*m+(ok===4?20*m:0);run.xp+=g;
        $('fb').textContent=(ok===4?'Perfect order! ':ok+' of 4 in the right spot. ')+'+'+Math.round(g)+' XP · Right order: '+right.map(r=>r[0]).join(' → ');
        run.i++;later(next,ok===4?2200:4200)}});
  };
  next();
}

