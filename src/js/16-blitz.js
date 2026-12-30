/* blitz */
function blitz(){
  const d=di(),m=DIFFS[d].m;run={score:0,streak:0,xp:0,left:450,n:0};let Q;
  const draw=()=>{Q=blitzQ(d);$('bq').textContent=Q.q};
  S.innerHTML=head('<span class="chip" id="bt">45s</span><span class="chip" id="bs">0 pts</span><span class="chip" id="bk">Streak 0</span>')+'<div class="qbox blitz"><div class="timer"><i id="tm"></i></div><p style="color:#bba894;margin:4px 0">True or false?</p><div class="q" id="bq"></div><div class="tf"><button class="t" data-a="1">True</button><button class="f" data-a="0">False</button></div><div class="fb" id="fb" role="status"><span class="keys">Keys: T / F or ← →</span></div></div>';
  const ans=v=>{if(!run||run.dead)return;run.n++;fx(v===Q.t?'good':'bad');if(v===Q.t){run.streak++;const p=1+Math.floor(run.streak/3);run.score+=p;run.xp+=6*p*m;$('fb').textContent='✓ +'+p}else{run.streak=0;$('fb').textContent='✗ It was '+(Q.t?'true':'false')}
    $('bs').textContent=run.score+' pts';$('bk').textContent='Streak '+run.streak+(run.streak>=3?' 🔥':'');draw()};
  S.querySelectorAll('.tf button').forEach(b=>b.onclick=()=>ans(b.dataset.a==='1'));
  run.key=e=>{if(!run||run.dead||sel.g!=='blitz')return;const k=e.key.toLowerCase();if(k==='t'||k==='arrowleft')ans(true);if(k==='f'||k==='arrowright')ans(false)};
  addEventListener('keydown',run.key);const kf=run.key;
  draw();
  run.iv=setInterval(()=>{if(document.hidden)return;run.left--;$('tm').style.width=(run.left/4.5)+'%';$('bt').textContent=Math.ceil(run.left/10)+'s';if(run.left<=0){removeEventListener('keydown',kf);finish(run.score,run.n+' answered. Points grow with your streak.')}},100);
}

