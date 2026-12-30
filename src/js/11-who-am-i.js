/* who am i: clues built from the data tables, hardest first */
const WHO=(()=>{const m={},add=(n,dd,w,c)=>{const p=m[n]=m[n]||{n,d:9,c:[]};p.d=Math.min(p.d,dd);if(!p.c.some(x=>x[1]===c))p.c.push([w,c])};
  const yrs=o=>{const r={};for(const y in o)(r[o[y]]=r[o[y]]||[]).push(y);return r};
  COUNTRY.forEach(([d,n,c])=>add(n,d+1,1,'I come from '+c+'.'));
  COLLEGE.forEach(([d,n,c])=>add(n,d+1,1,'I played college basketball at '+c+'.'));
  DRAFT.forEach(([d,n,t])=>add(n,d+1,2,'I was drafted by the '+t+'.'));
  for(const y in PICK1)add(PICK1[y],3,2,'I was the No. 1 pick in the '+y+' draft.');
  Object.entries(yrs(MVP)).forEach(([n,y])=>add(n,2,3,'I won league MVP in '+y.join(', ')+'.'));
  Object.entries(yrs(FMVP)).forEach(([n,y])=>add(n,2,3,'I was Finals MVP in '+y.join(', ')+'.'));
  JG.forEach(([d,n,num,t])=>{add(n,d,3,'I am best known for playing for the '+t+'.');add(n,d,4,'I wore number '+num+'.')});
  NICK.forEach(([d,nk,n])=>add(n,d,5,'My nickname is “'+nk+'”.'));
  return Object.values(m).filter(p=>p.c.length>=3).map(p=>(p.c.sort((a,b)=>a[0]-b[0]),p.c=p.c.slice(-5).map(x=>x[1]),p));
})();
function whoami(){
  const d=di(),m=DIFFS[d].m,lo=[0,0,1,2][d],hi=[1,2,3,9][d],ok=p=>p.d>=lo&&p.d<=hi;
  run={i:0,score:0,xp:0,n:8,pts:0};
  const next=()=>{
    if(run.i>=run.n)return finish(run.pts+' pts',run.score+' of '+run.n+' players found. '+(run.pts>=24?'Scout of the year.':run.pts>=14?'Good detective work.':'Take more clues next time.'));
    const p=pickUnseen(WHO,x=>'W#'+x.n,ok),o=shuf([p.n,...shuf(WHO.filter(x=>x!==p&&ok(x))).slice(0,3).map(x=>x.n)]);
    let shown=1,done=0;
    const paintC=()=>{$('cl').innerHTML=p.c.slice(0,shown).map((c,k)=>'<li>'+esc(c)+'</li>').join('');const nb=$('nc');nb.disabled=done||shown>=p.c.length;nb.textContent=shown>=p.c.length?'No more clues':'Next clue (−1 pt)';$('wp').textContent='Worth '+Math.max(1,5-shown)+' pts'};
    S.innerHTML=head('<span class="chip">Player '+(run.i+1)+'/'+run.n+'</span><span class="chip">'+run.pts+' pts</span><span class="chip" id="wp"></span>')+'<div class="qbox"><div class="q">Who am I?</div><ol class="clues" id="cl"></ol><div class="opts">'+o.map(x=>'<button class="opt">'+esc(x)+'</button>').join('')+'</div><div class="row" style="margin-top:12px"><button class="ghost" id="nc"></button></div><div class="fb" id="fb" role="status"></div></div>';
    paintC();$('nc').onclick=()=>{if(shown<p.c.length){shown++;paintC()}};
    const bs=[...S.querySelectorAll('.opt')];
    bs.forEach(b=>b.onclick=()=>{if(done)return;
      /* points depend on how many clues were showing when you guessed */
      const pts=b.textContent===p.n?Math.max(1,5-shown):0;done=1;shown=p.c.length;paintC();fx(pts?'good':'bad');
      bs.forEach(x=>{x.disabled=true;if(x.textContent===p.n)x.classList.add('good')});
      if(pts){run.score++;run.pts+=pts;const g=pts*8*m;run.xp+=g;$('fb').textContent='Correct! +'+pts+' pts · +'+Math.round(g)+' XP'}else{b.classList.add('badx');$('fb').textContent='Not quite. It was '+p.n+'.'}
      if(PHOTO[p.n])$('fb').insertAdjacentHTML('afterend','<div class="wphoto">'+photoFig(p.n)+'</div>');
      run.i++;if(PHOTO[p.n])nextBtn(next,run.i>=run.n);else later(next,pts?1400:2400)});
  };
  next();
}

