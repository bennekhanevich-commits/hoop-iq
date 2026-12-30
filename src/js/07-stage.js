/* ---------- stage ---------- */
let run=null;const S=$('stageIn');
/* top of the game screen: close, title, sound, then progress and score */
function head(extra){
  const g=GAMES.find(x=>x.id===sel.g),d=DIFFS.find(x=>x.id===sel.d);
  return'<div class="sh"><button class="x" id="quit" aria-label="Close game">✕</button><h2>'+(daily?'Daily Challenge':g.n)+'</h2><button class="x" id="snd" aria-label="Sound" aria-pressed="'+!P.quiet+'">'+(P.quiet?'🔇':'🔊')+'</button></div>'+
    '<div class="chips"><span class="chip o">'+(daily?esc(niceDate()):d.n)+'</span>'+extra+'</div>'+(run&&run.n&&run.i!=null?'<div class="prog" aria-hidden="true">'+Array.from({length:run.n},(_,i)=>'<i class="'+(i<run.i?'on':i===run.i?'now':'')+'"></i>').join('')+'</div>':'');
}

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
  stop();daily={qs:dailyQs()};enter();quiz();
}
/* open and close the full-screen game. The phone's Back button closes the game instead of leaving the page:
   one spare history entry is added the first time and then reused. */
let spare=0;
const behind=on=>document.querySelectorAll('header,.hero,section,footer').forEach(e=>e.inert=on);
function enter(){
  const st=$('stage');st.classList.add('on');document.body.classList.add('playing');behind(true);st.scrollTop=0;st.focus({preventScroll:true});
  if(!spare)try{history.pushState({game:1},'');spare=1}catch(e){}
}
function leave(){
  if(!$('stage').classList.contains('on'))return;
  stop();daily=null;$('stage').classList.remove('on');document.body.classList.remove('playing');behind(false);S.innerHTML='';paint();
}
addEventListener('popstate',()=>{spare=0;document.querySelectorAll('dialog[open]').forEach(d=>d.close());leave()});
/* a little shower of confetti for a great result */
const confetti=()=>'<div class="conf" aria-hidden="true">'+Array.from({length:28},(_,i)=>'<i style="left:'+(i*37%100)+'%;background:'+['#ff6b1a','#f4c542','#fffaf2','#1f9d55'][i%4]+';animation-delay:'+(i%7)*.12+'s;animation-duration:'+(1.8+(i%5)*.25)+'s"></i>').join('')+'</div>';
const lvBar=()=>{const L=lvInfo();return'<div class="lvres"><span>Level '+L.l+'</span><div class="bar"><i style="width:'+100*L.x/L.n+'%"></i></div><span>'+(L.n-L.x)+' XP to go</span></div>'};

let GEN=0;function later(f,ms){const g=GEN;setTimeout(()=>{if(g===GEN&&run&&!run.dead)f()},ms)}
function stop(){GEN++;if(run){cancelAnimationFrame(run.raf);clearInterval(run.iv);if(run.key)removeEventListener('keydown',run.key);run.dead=1}run=null}
function start(){
  stop();$('gs').close();enter();
  ({trivia:quiz,math:quiz,deep:deepcut,connect:connect,jumper:jumper,jersey:jersey,colors:colors,whoami:whoami,timeline:timeline,shooter:shooter,blitz:blitz})[sel.g]();
}
function finish(score,line){
  if(daily){const xp=run.xp||0,st=D().streak,bonus=10*Math.min(st,7);stop();D().score=score;addXP(xp+bonus);
    fx('win');S.innerHTML=head('')+confetti()+'<div class="res"><div class="score">'+esc(score)+'</div><p>'+esc(line)+'<br>+'+Math.round(xp)+' XP (double) + '+bonus+' streak bonus · 🔥 '+st+'-day streak</p><p>Come back tomorrow to keep your streak going.</p>'+lvBar()+'<div class="row"><button class="big" id="menu">Back to games</button></div></div>';
    daily=null;$('menu').onclick=leave;return}
  const g=sel.g,d=DIFFS[di()],xp=run.xp||0;stop();
  const num=x=>parseFloat(x)||0,isBest=P.best[g]==null||num(score)>num(P.best[g]);if(isBest)P.best[g]=score;addXP(xp);
  const p=String(score).split('/'),great=isBest&&num(score)>0||p[1]&&p[0]/p[1]>=.8;fx(great?'win':'tap');
  S.innerHTML=head('')+(great?confetti():'')+'<div class="res"><div class="score">'+score+'</div><p>'+esc(line)+'<br>+'+Math.round(xp)+' XP'+(isBest?' · New personal best!':'')+'</p>'+lvBar()+'<div class="row"><button class="big" id="again">Play again</button><button class="ghost" id="menu">Change game</button></div></div>';
  $('again').onclick=start;$('menu').onclick=leave;
}
document.addEventListener('click',e=>{
  if(e.target.id==='quit')leave();
  if(e.target.id==='snd'){P.quiet=P.quiet?0:1;save();e.target.textContent=P.quiet?'🔇':'🔊';e.target.setAttribute('aria-pressed',!P.quiet);fx('good');$('stage').focus({preventScroll:true})}
});
/* keyboard: 1-9 answers, Enter goes on, H hint, Esc closes the game */
addEventListener('keydown',e=>{
  if(!$('stage').classList.contains('on')||document.querySelector('dialog[open]')||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;
  if(e.key==='Escape')return leave();
  if(e.target.closest?.('input'))return;
  const go=b=>{if(b&&!b.disabled){e.preventDefault();b.click()}};
  if(/^[1-9]$/.test(e.key))return go(S.querySelectorAll('.opt,.tlc')[e.key-1]);
  if(e.key==='Enter'&&e.target.tagName!=='BUTTON')return go($('pnext')||$('jnext')||$('dnext')||$('again')||$('csub'));
  if(e.key.toLowerCase()==='h')go($('nc')||$('jhint')||$('chint'));
});

