/* ---------- shared: pick unseen items from a list, starting over once all are seen ---------- */
function pickUnseen(list,key,ok){
  let pool=list.filter(x=>ok(x)&&!seen.has(qid(key(x))));
  if(!pool.length){list.forEach(x=>seen.delete(qid(key(x))));pool=list.filter(ok)}
  const x=pool[R(0,pool.length-1)];seen.add(qid(key(x)));P.seen=[...seen];save();return x;
}

/* team colors */
const hx=h=>{h=h.slice(1);if(h.length===3)h=h.replace(/./g,c=>c+c);return[0,2,4].map(i=>parseInt(h.substr(i,2),16))};
const cd2=(a,b)=>{const x=hx(a),y=hx(b);return Math.hypot(x[0]-y[0],x[1]-y[1],x[2]-y[2])};
const tdist=(a,b)=>cd2(TC[a][0],TC[b][0])+cd2(TC[a][1],TC[b][1])+.5*cd2(TC[a][2],TC[b][2]);
function colors(){
  const d=di(),m=DIFFS[d].m,secs=[15,12,10,8][d],nOpt=d>=2?4:3,teams=Object.keys(TC);
  run={i:0,score:0,xp:0,n:10};
  const next=()=>{
    if(run.i>=run.n)return finish(run.score+'/'+run.n,run.score>=8?'You could design the uniforms.':run.score>=5?'Good eye.':'Watch a few more games and run it back.');
    const t=pickUnseen(teams,x=>'C#'+x,()=>1),c=TC[t];
    /* teams that look the same are never offered together; harder levels offer the closest-looking teams */
    const near=teams.filter(x=>x!==t&&tdist(x,t)>90).sort((a,b)=>tdist(a,t)-tdist(b,t));
    const wrong=shuf(d===0?near:near.slice(0,[0,10,7,5][d])).slice(0,nOpt-1),o=shuf([t,...wrong]);
    const fig=w=>'<svg class="jfig" viewBox="-140 -205 280 495" role="img" aria-label="A jersey in team colors">'+jerseySVG(c[0],c[1],c[2],w,'',null,c[3])+'</svg>';
    let left=secs*10,done=0;
    S.innerHTML=head('<span class="chip">Jersey '+(run.i+1)+'/'+run.n+'</span><span class="chip">Score '+run.score+'</span>')+'<div class="qbox jbox"><div class="timer"><i id="tm"></i></div><div class="jrow"><div id="jf">'+fig('')+'</div><div class="jside"><div class="jname">Whose colors?</div><p class="jask">No name, no number. Which team wears this?</p><div class="opts">'+o.map(x=>'<button class="opt">'+esc(x)+'</button>').join('')+'</div><div class="fb" id="fb"></div></div></div></div>';
    const bs=[...S.querySelectorAll('.opt')];
    const end=pick=>{if(done)return;done=1;clearInterval(run.iv);bs.forEach(b=>{b.disabled=true;if(b.textContent===t)b.classList.add('good')});$('jf').innerHTML=fig(t);
      const ok=pick&&pick.textContent===t;if(pick&&!ok)pick.classList.add('badx');
      if(ok){run.score++;const g=(10+Math.round(left/10))*m;run.xp+=g;$('fb').textContent='Correct! +'+Math.round(g)+' XP'}else $('fb').textContent=(pick?'Not quite. ':'Time! ')+'Those are the '+t+' colors.';
      run.i++;later(next,ok?1000:1900)};
    bs.forEach(b=>b.onclick=()=>end(b));
    run.iv=setInterval(()=>{left--;const e=$('tm');if(e)e.style.width=(100*left/(secs*10))+'%';if(left<=0)end(null)},100);
  };
  next();
}

