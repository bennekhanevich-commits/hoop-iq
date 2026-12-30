/* deep cuts: name any player who fits. The less famous your answer, the deeper the ball sinks. */
const nrm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,'').replace(/\s+/g,' ').trim();
const FAME=(()=>{const f={},add=(n,v)=>f[n]=(f[n]||0)+v;
  [JG,JERSEY,COLLEGE,COUNTRY,DRAFT].forEach(t=>t.forEach(r=>add(r[1],4-Math.min(3,r[0]))));
  NICK.forEach(([d,,n])=>add(n,5-Math.min(3,d)));
  [MVP,FMVP].forEach(o=>Object.values(o).forEach(n=>add(n,2)));Object.values(PICK1).forEach(n=>add(n,1));
  return f})();
const ALLN=Object.keys(FAME).sort();
const DPROMPT=k=>k.startsWith('Wore #')?'Name a player known for wearing #'+k.slice(6):k.startsWith('Best known for the ')?'Name a player best known for the '+k.slice(19):k.startsWith('Played college ball at ')?'Name a player who played college ball at '+k.slice(23):k==='Born outside the USA'?'Name an NBA star born outside the USA':k.startsWith('League MVP')?'Name a league MVP from 2000 or later':k==='Finals MVP'?'Name a Finals MVP from 1991 or later':k.startsWith('No. 1')?'Name a No. 1 overall draft pick':'Name a player: '+k;
const DCATS=Object.keys(CATS.c).filter(k=>CATS.c[k].size>=6);
function findName(txt,valid){
  const t=nrm(txt);if(!t)return null;
  const exact=ALLN.find(n=>nrm(n)===t);if(exact)return exact;
  const byLast=list=>list.filter(n=>{const p=nrm(n).split(' ');return p[p.length-1]===t||p[0]===t&&p.length>1&&t.length>3});
  const v=byLast(valid);if(v.length===1)return v[0];
  const a=byLast(ALLN);return a.length===1?a[0]:null;
}
function deepcut(){
  const d=di(),m=DIFFS[d].m,secs=[45,35,30,25][d],minSize=[10,8,6,6][d];
  run={i:0,score:0,xp:0,n:5,deep:[]};
  const next=()=>{
    if(run.i>=run.n){const avg=Math.round(run.score/run.n);return finish(run.score,'Average depth '+avg+'%. '+(avg>=70?'Deepest cuts in the gym.':avg>=40?'Real hooper knowledge.':'Go rarer next time!'))}
    const k=pickUnseen(DCATS,x=>'K#'+x,x=>CATS.c[x].size>=minSize),valid=[...CATS.c[k]];
    /* depth = share of valid answers that are more famous than yours */
    const depthOf=n=>Math.round(12+88*valid.filter(x=>(FAME[x]||0)>(FAME[n]||0)).length/Math.max(1,valid.length-1));
    let left=secs*10,done=0;
    S.innerHTML=head('<span class="chip">Q '+(run.i+1)+'/'+run.n+'</span><span class="chip">Depth '+run.score+'</span>')+'<div class="qbox"><div class="timer"><i id="tm"></i></div><div class="dcrow"><div class="well" id="well"><div class="lv" style="top:12%">Surface</div><div class="lv" style="top:40%">Deep</div><div class="lv" style="top:70%">Deeper</div><div class="lv" style="top:92%">Deepest</div><div class="dball" id="ball"></div></div><div class="dside"><div class="q">'+esc(DPROMPT(k))+'</div><p class="jask">'+valid.length+' answers on the board. The rarer your pick, the deeper the ball goes.</p><form id="df" autocomplete="off"><div class="dwrap"><input id="di" placeholder="Start typing a player’s name" aria-label="Your answer" role="combobox" aria-autocomplete="list" aria-controls="dsug" aria-expanded="false" autocapitalize="words" spellcheck="false"><div class="dsug" id="dsug" role="listbox"></div></div><button class="big" id="dgo">Shoot</button></form><div class="fb" id="fb"></div><div id="dreveal"></div></div></div></div>';
    const inp=$('di'),sug=$('dsug');setTimeout(()=>inp.focus({preventScroll:true}),50);
    /* live suggestions from every player the game knows (not only right answers, so it gives nothing away).
       Names starting with what you typed come first, then names where any word starts with it, then anywhere. */
    let hi=-1,list=[];
    const paintS=()=>{sug.innerHTML=list.map((n,i)=>'<button type="button" role="option" class="'+(i===hi?'on':'')+'" data-n="'+esc(n)+'">'+esc(n)+'</button>').join('');sug.classList.toggle('show',list.length>0);inp.setAttribute('aria-expanded',list.length>0)};
    const suggest=()=>{const t=nrm(inp.value);hi=-1;if(!t){list=[];return paintS()}
      const rank=n=>{const s=nrm(n);return s.startsWith(t)?0:s.split(' ').some(w=>w.startsWith(t))?1:s.includes(t)?2:9};
      list=ALLN.map(n=>[rank(n),n]).filter(x=>x[0]<9).sort((a,b)=>a[0]-b[0]||a[1].localeCompare(b[1])).slice(0,7).map(x=>x[1]);paintS()};
    inp.oninput=suggest;
    inp.onkeydown=e=>{if(!list.length)return;if(e.key==='ArrowDown'){e.preventDefault();hi=(hi+1)%list.length;paintS()}else if(e.key==='ArrowUp'){e.preventDefault();hi=(hi-1+list.length)%list.length;paintS()}else if(e.key==='Enter'&&hi>=0){e.preventDefault();inp.value=list[hi];list=[];paintS();$('df').requestSubmit()}else if(e.key==='Escape'){list=[];paintS()}};
    sug.onpointerdown=e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();inp.value=b.dataset.n;list=[];paintS();$('df').requestSubmit()};
    const end=(name,why)=>{if(done)return;done=1;clearInterval(run.iv);list=[];paintS();inp.disabled=true;$('dgo').disabled=true;
      const ok=name&&valid.includes(name),dep=ok?depthOf(name):0,ball=$('ball');
      if(ok){ball.style.top='calc('+dep+'% - 18px)';run.score+=dep;const g=dep*.6*m;run.xp+=g;$('fb').textContent=name+' sinks to '+dep+'% deep! +'+Math.round(g)+' XP'}
      else{ball.classList.add('air');$('fb').textContent='AIRBALL! '+(why||(name+' isn’t on the board for this one.'))}
      const deepest=[...valid].sort((a,b)=>(FAME[a]||0)-(FAME[b]||0));
      $('dreveal').innerHTML='<p class="jask">Deepest answers: <b>'+deepest.slice(0,3).map(esc).join(', ')+'</b><br>Most common: '+deepest.slice(-3).reverse().map(esc).join(', ')+'</p><button class="ghost" id="dnext">'+(run.i+1>=run.n?'See results':'Next question')+'</button>';
      run.i++;$('dnext').onclick=()=>{if(run&&!run.dead)next()}};
    $('df').onsubmit=e=>{e.preventDefault();if(done)return;const v=inp.value.trim();if(!v)return;
      const n=findName(v,valid);
      if(!n){$('fb').textContent='We don’t know “'+v+'” (or it matches more than one player). Try a full name.';return}
      end(n)};
    run.iv=setInterval(()=>{left--;const t=$('tm');if(t)t.style.width=(100*left/(secs*10))+'%';if(left<=0)end(null,'Time ran out.')},100);
  };
  next();
}

