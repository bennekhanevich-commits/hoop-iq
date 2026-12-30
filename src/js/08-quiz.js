/* quiz & stat math */
function quiz(){
  const d=di(),math=sel.g==='math',secs=daily?18:math?[25,20,15,10][d]:[20,16,12,9][d],m=daily?2:DIFFS[d].m;
  run={i:0,score:0,xp:0,n:10};
  const next=()=>{
    if(run.i>=run.n)return finish(run.score+'/'+run.n,run.score>=8?'Hall of fame stuff.':run.score>=5?'Solid game.':'Shake it off and run it back.');
    const Q=daily?daily.qs[run.i]:math?mathQ(d):triviaQ(d);let left=secs*10,done=0;
    S.innerHTML=head('<span class="chip">Q '+(run.i+1)+'/'+run.n+'</span><span class="chip">Score '+run.score+'</span>')+'<div class="qbox"><div class="timer"><i id="tm"></i></div><div class="q">'+esc(Q.q)+'</div><div class="opts">'+Q.o.map(o=>'<button class="opt">'+esc(o)+'</button>').join('')+'</div><div class="fb" id="fb"></div></div>';
    const bs=[...S.querySelectorAll('.opt')];
    const end=pick=>{if(done)return;done=1;clearInterval(run.iv);bs.forEach(b=>{b.disabled=true;if(b.textContent===Q.a)b.classList.add('good')});
      const ok=pick&&pick.textContent===Q.a;if(pick&&!ok)pick.classList.add('badx');
      if(ok){run.score++;const g=(10+Math.round(left/10))*m;run.xp+=g;$('fb').textContent='Correct! +'+Math.round(g)+' XP'}else $('fb').textContent=pick?'Not quite. Answer: '+Q.a:'Time! Answer: '+Q.a;
      run.i++;later(next,ok?900:1700)};
    bs.forEach(b=>b.onclick=()=>end(b));
    run.iv=setInterval(()=>{left--;const t=$('tm');if(t)t.style.width=(100*left/(secs*10))+'%';if(left<=0)end(null)},100);
  };
  next();
}

