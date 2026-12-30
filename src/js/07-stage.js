/* ---------- stage ---------- */
let run=null;const S=$('stageIn');
function head(extra){if(daily)return'<div class="sh"><h2>Daily Challenge</h2><span class="chip o">'+esc(niceDate())+'</span>'+extra+'<button class="x" id="quit">Quit</button></div>';const g=GAMES.find(x=>x.id===sel.g),d=DIFFS.find(x=>x.id===sel.d);return'<div class="sh"><h2>'+g.n+'</h2><span class="chip o">'+d.n+'</span>'+extra+'<button class="x" id="quit">Quit</button></div>'}

/* ---------- daily challenge: same 10 questions for everyone on the same day ---------- */
let daily=null;
const dkey=(o=0)=>{const t=new Date();t.setDate(t.getDate()+o);return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')};
const niceDate=()=>new Date().toLocaleDateString(undefined,{month:'short',day:'numeric'});
function seeded(s){let h=1779033703;for(const c of s)h=Math.imul(h^c.charCodeAt(0),3432918353),h=h<<13|h>>>19;return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return(h>>>0)/4294967296}}
function dailyQs(){
  rnd=seeded('hoopiq-'+dkey());mathQ.last=null;const qs=[],used=new Set(),pool=BANK.filter(b=>b.d<=2);
  for(let i=0;i<10;i++){
    if(i===3||i===7){qs.push(mathQ(i===3?1:2));continue}
    let b;do b=pool[R(0,pool.length-1)];while(used.has(b.q));used.add(b.q);
    qs.push({q:b.q,a:b.a,o:shuf([b.a,...(b.w||shuf(b.pool.filter(x=>x!==b.a)).slice(0,3))])});
  }
  rnd=Math.random;return qs;
}
const D=()=>P.daily||(P.daily={last:'',streak:0,best:0,score:''});
const curStreak=()=>{const d=D();return d.last===dkey()||d.last===dkey(-1)?d.streak:0};
function paintDaily(){
  const d=D(),done=d.last===dkey(),st=curStreak(),now=new Date(),mid=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1),mins=Math.max(1,Math.round((mid-now)/60000));
  const dots=Array.from({length:7},(_,i)=>'<i class="'+(i<Math.min(st,7)?'on':'')+'">'+(i+1)+'</i>').join('');
  $('daily').innerHTML='<div class="cal"><b>'+esc(now.toLocaleDateString(undefined,{month:'short'}))+'</b><span>'+now.getDate()+'</span></div>'+
    '<div><h3>Daily Challenge</h3><p>'+(done?'Come back tomorrow for a new challenge.':'10 new questions, the same for every player today. Double XP and a streak bonus.')+'</p>'+
    '<div class="streak" title="Days in a row">'+dots+'</div><p style="font-size:15px;margin-top:6px">🔥 '+st+'-day streak'+(d.best?' · Best '+d.best:'')+'</p></div>'+
    '<div class="act">'+(done?'<div class="done"><b>'+esc(d.score||'—')+'</b><small>New challenge in '+Math.floor(mins/60)+'h '+(mins%60)+'m</small></div>':'<button class="big" id="dGo">Play today\'s challenge</button>')+'</div>';
  if(!done)$('dGo').onclick=startDaily;
}
setInterval(()=>{if(!run)paintDaily()},30000);
function startDaily(){
  const d=D();if(d.last===dkey())return;
  d.streak=d.last===dkey(-1)?d.streak+1:1;d.best=Math.max(d.best||0,d.streak);d.last=dkey();d.score='0/10';save();
  stop();daily={qs:dailyQs()};$('stage').classList.add('on');quiz();$('stage').scrollIntoView({behavior:'smooth'});
}
let GEN=0;function later(f,ms){const g=GEN;setTimeout(()=>{if(g===GEN&&run&&!run.dead)f()},ms)}
function stop(){GEN++;if(run){cancelAnimationFrame(run.raf);clearInterval(run.iv);if(run.key)removeEventListener('keydown',run.key);run.dead=1}run=null}
function start(){
  stop();const st=$('stage');st.classList.add('on');
  ({trivia:quiz,math:quiz,deep:deepcut,connect:connect,jumper:jumper,jersey:jersey,colors:colors,whoami:whoami,timeline:timeline,shooter:shooter,blitz:blitz})[sel.g]();
  st.scrollIntoView({behavior:'smooth'});
}
function finish(score,line){
  if(daily){const xp=run.xp||0,st=D().streak,bonus=10*Math.min(st,7);stop();D().score=score;addXP(xp+bonus);
    S.innerHTML=head('')+'<div class="res"><div class="score">'+esc(score)+'</div><p>'+esc(line)+'<br>+'+Math.round(xp)+' XP (double) + '+bonus+' streak bonus · 🔥 '+st+'-day streak</p><p>Come back tomorrow to keep your streak going.</p><div class="row"><button class="big" id="menu">Back to games</button></div></div>';
    daily=null;$('menu').onclick=()=>{$('stage').classList.remove('on');$('play').scrollIntoView({behavior:'smooth'})};$('quit').onclick=$('menu').onclick;return}
  const g=sel.g,d=DIFFS[di()],xp=run.xp||0;stop();
  const isBest=P.best[g]==null||score>P.best[g];if(isBest)P.best[g]=score;addXP(xp);
  S.innerHTML=head('')+'<div class="res"><div class="score">'+score+'</div><p>'+esc(line)+'<br>+'+Math.round(xp)+' XP'+(isBest?' · New personal best!':'')+'</p><div class="row"><button class="big" id="again">Play again</button><button class="ghost" id="menu">Change game</button></div></div>';
  $('again').onclick=start;$('menu').onclick=()=>{$('stage').classList.remove('on');$('play').scrollIntoView({behavior:'smooth'})};$('quit').onclick=$('menu').onclick;
}
document.addEventListener('click',e=>{if(e.target.id==='quit'){stop();$('stage').classList.remove('on');$('play').scrollIntoView({behavior:'smooth'})}});

