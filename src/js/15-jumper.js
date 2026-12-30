/* ---------- name that jumper ----------
   [difficulty, player, form, hints]. Form: t = jump | fade (leans away) | one (one-legged fadeaway) | sky (skyhook) | step (step-back) | turn (turnaround),
   L = left-handed, q = quick release, a = arc (1 normal, higher = loftier), r = release point (f forehead, h extra high, b behind the head),
   d = distance in feet, bank = off the glass, tall / big body. */
const SHOTS=[
[0,'Stephen Curry',{t:'jump',q:1,a:1.45,r:'f',d:27},['Lightning-quick, one-motion release from way downtown','Right-handed, ball released on the way up with a very high arc','Four titles with the Warriors']],
[0,'Dirk Nowitzki',{t:'one',r:'h',d:17,tall:1},['One-legged fadeaway with the knee raised','A 7-footer who could shoot from anywhere','Mavericks legend from Germany']],
[0,'Kareem Abdul-Jabbar',{t:'sky',d:7,tall:1},['The skyhook, swept up over the head','Taken close to the basket and almost impossible to block','Lakers and Bucks, six MVPs']],
[0,'Michael Jordan',{t:'fade',d:16},['Fadeaway jumper, leaning away from the defender','His go-to shot in his second three-peat','Bulls, six titles']],
[1,'Nikola Jokić',{t:'one',d:15,big:1},['One-legged fadeaway, a lot like Dirk’s','A center who passes like a point guard','Nuggets star from Serbia']],
[1,'Kobe Bryant',{t:'turn',d:14},['Turnaround fadeaway out of the post','Learned many of his moves from Jordan','Lakers, once scored 81 in a game']],
[1,'James Harden',{t:'step',L:1,d:26},['Step-back three, shot left-handed','Famous for his huge beard','Rockets, MVP in 2018']],
[1,'Luka Dončić',{t:'step',d:26,big:1},['Slow, patient step-back three','Right-handed playmaker with a big frame','Star from Slovenia']],
[1,'Tim Duncan',{t:'jump',bank:1,d:13,tall:1},['Bank shot off the glass from an angle','Nicknamed “The Big Fundamental”','Spurs, five titles']],
[1,'Kevin Durant',{t:'jump',r:'h',d:19,tall:1},['Super high release that is almost unblockable','Nearly 7 feet tall but shoots like a guard','Two Finals MVPs with the Warriors']],
[1,'Damian Lillard',{t:'jump',a:1.2,d:32},['Pull-up three from way out near the logo','Famous for “Dame Time” in the clutch','Trail Blazers legend']],
[1,'Klay Thompson',{t:'jump',q:1,a:1.1,d:24},['Catch-and-shoot with textbook form, no dribble','Once scored 37 points in one quarter','One of the Splash Brothers']],
[2,'Hakeem Olajuwon',{t:'turn',d:11,tall:1},['Spin and fadeaway after a fake, the “Dream Shake”','A center with amazing footwork','Rockets, from Nigeria']],
[2,'Ray Allen',{t:'jump',a:1.15,d:23},['Perfect, repeatable form from the corner','Hit the famous corner three in the 2013 Finals','Celtics and Heat champion']],
[2,'Steve Nash',{t:'jump',a:1.5,d:17},['Soft mid-range jumper with a very high arc','Had four 50-40-90 seasons','Suns, two MVPs']],
[2,'Manu Ginóbili',{t:'jump',L:1,d:24},['Left-handed and a bit unorthodox','Famous for the Euro step','Spurs sixth man from Argentina']],
[2,'Larry Bird',{t:'jump',r:'b',d:24},['Releases the ball from behind his head','Won the first three Three-Point Contests','Celtics, three straight MVPs']],
[2,'Reggie Miller',{t:'jump',q:1,a:1.25,d:25},['Quick, slightly unusual release coming off screens','Scored 8 points in 9 seconds against the Knicks','Pacers legend']]];

/* draws one frame of a silhouette shooting; returns false once the loop should restart */
function jumperScene(c,F,t){
  const W=820,H=500,G=458,rimX=728,rimY=150,boardX=764,S=(F.tall?1.08:1)*.98,wide=F.big?1.18:1,dir=1;
  /* timeline (seconds) */
  const pre=F.t==='step'?.45:F.t==='turn'?.45:.15,dip=F.q?.18:.32,rise=F.q?.2:.3,rel=pre+dip+rise,dist=F.d*20,flight=.75+F.d*.018,loop=rel+flight+(F.bank?.25:0)+1.1;
  const tt=t%loop,cl=(x)=>Math.max(0,Math.min(1,x)),ease=x=>x*x*(3-2*x);
  /* court */
  const g=c.createLinearGradient(0,0,0,G);g.addColorStop(0,'#160f0b');g.addColorStop(1,'#3a2a1e');c.fillStyle=g;c.fillRect(0,0,W,G);
  c.fillStyle='#ffffff08';for(let i=0;i<70;i++){c.beginPath();c.arc((i*97)%W,40+((i*53)%160),3+(i%3),0,7);c.fill()}
  const sp=c.createRadialGradient(rimX-dist/2,120,10,rimX-dist/2,200,380);sp.addColorStop(0,'#ffd9a022');sp.addColorStop(1,'#0000');c.fillStyle=sp;c.fillRect(0,0,W,G);
  const fl=c.createLinearGradient(0,G,0,H);fl.addColorStop(0,'#c98a4a');fl.addColorStop(1,'#8a5426');c.fillStyle=fl;c.fillRect(0,G,W,H-G);
  c.strokeStyle='#ffffff55';c.lineWidth=2;c.beginPath();c.moveTo(rimX-23.75*20,G+2);c.lineTo(rimX-23.75*20-14,H);c.stroke();
  c.fillStyle='#ffffffaa';c.font='bold 14px Barlow, sans-serif';c.fillText('3PT',rimX-23.75*20-40,G+24);
  /* hoop: stanchion, backboard, rim and net */
  c.fillStyle='#2c211a';c.fillRect(boardX+26,rimY-30,10,G-rimY+30);c.fillRect(boardX,rimY-24,36,8);
  c.fillStyle='#e8e2d8';c.fillRect(boardX,rimY-78,7,104);
  c.strokeStyle='#ff6b1a';c.lineWidth=5;c.beginPath();c.moveTo(rimX-24,rimY);c.lineTo(boardX,rimY);c.stroke();
  /* player pose */
  let hipX=rimX-dist,face=1,crouch=0,jump=0,lean=0,lift=0,h=0;
  if(F.t==='step'){const u=ease(cl(tt/pre));hipX+=40*(1-u)-0;jump+=Math.sin(Math.PI*cl(tt/pre))*10}
  if(F.t==='turn'&&tt<pre*.7)face=-1;
  const td=tt-pre,tr=tt-pre-dip,ta=tt-rel;
  if(td>0)crouch=td<dip?ease(td/dip):Math.max(0,1-(tr/rise)*1.4);
  if(td>0&&td<dip)h=.45*ease(td/dip);
  if(tr>0){const u=cl(tr/rise);h=.45+.55*ease(u)}
  const air=F.t==='sky'?16:F.t==='one'?30:38,airT=rise+.42;
  if(tr>0&&tr<airT)jump+=Math.sin(Math.PI*tr/airT)*air;
  if(tr>airT&&ta<.6)crouch=Math.max(crouch,.35*Math.sin(Math.PI*cl((tr-airT)/.3)));
  const back=F.t==='fade'||F.t==='turn'?1:F.t==='one'?.8:0;
  if(back&&tr>0){const u=ease(cl(tr/(airT)));lean=.28*back*u*(1-cl((ta-.45)/.4));hipX-=34*back*ease(cl(tr/airT))}
  if(F.t==='one'&&tr>0)lift=Math.sin(Math.PI*cl(tr/(airT+.1)));
  const thigh=46*S,shin=48*S,torso=70*S,ua=34*S,fa=32*S;
  const hip={x:hipX,y:G-jump-(thigh+shin-3-crouch*26*S)};
  const sh={x:hip.x-face*Math.sin(lean)*torso,y:hip.y-Math.cos(lean)*torso},head={x:sh.x-face*Math.sin(lean)*24*S+face*4*S,y:sh.y-Math.cos(lean)*24*S-6*S};
  const ik=(A,B,l1,l2,sign)=>{const dx=B.x-A.x,dy=B.y-A.y,dd=Math.max(1,Math.min(Math.hypot(dx,dy),l1+l2-.01)),cs=Math.max(-1,Math.min(1,(l1*l1+dd*dd-l2*l2)/(2*l1*dd))),b=Math.atan2(dy,dx)+sign*Math.acos(cs);return{x:A.x+l1*Math.cos(b),y:A.y+l1*Math.sin(b)}};
  const footY=G-jump-2;
  const fB={x:hip.x-face*12*S,y:footY},fF=lift?{x:hip.x+face*(14+26*lift)*S,y:footY-lift*44*S}:{x:hip.x+face*16*S,y:footY};
  /* shooting hand path, in the player's frame (x forward, y down from the shoulder) */
  const R={f:[20,-44],h:[8,-70],b:[-6,-60]}[F.r]||[14,-60];
  let path=[[22,26],[16,-26],R];if(F.t==='sky')path=[[-30,22],[-42,-30],[-6,-70]];
  const lp=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
  const hp=h<.5?lp(path[0],path[1],h/.5):lp(path[1],path[2],(h-.5)/.5);
  const handS={x:sh.x+face*hp[0]*S,y:sh.y+hp[1]*S};
  /* ball */
  let ball;const relP={x:sh.x+face*R[0]*S,y:sh.y+R[1]*S-8*S};
  if(F.t==='sky')Object.assign(relP,{x:sh.x+face*-6*S,y:sh.y-78*S});
  if(ta<0)ball={x:handS.x+face*3*S,y:handS.y-9*S};
  else{
    const T1=F.bank?{x:boardX-8,y:rimY-34}:{x:rimX,y:rimY-6},fT=flight,u=cl(ta/fT);
    const apex=Math.max(16,Math.min(relP.y,T1.y)-(36+F.d*3.4)*(F.a||1)),k=4*(relP.y-apex),dy=T1.y-relP.y,b=(-k-Math.sqrt(Math.max(0,k*k+4*k*dy)))/2,a=dy-b;
    if(u<1)ball={x:relP.x+(T1.x-relP.x)*u,y:relP.y+b*u+a*u*u};
    else{const v=ta-fT;if(F.bank&&v<.25){const w=v/.25;ball={x:T1.x+(rimX-T1.x)*w,y:T1.y+(rimY-6-T1.y)*w*w}}else{const w=cl((v-(F.bank?.25:0))/.3);ball={x:rimX,y:rimY-6+46*w}}}
  }
  const guide=ta<0?{x:ball.x-face*9*S,y:ball.y+6*S}:{x:sh.x+face*12*S,y:sh.y+(ta<.4?-30:10)*S};
  /* draw: far limbs lighter, near limbs dark. Right-handers shoot with the near arm, lefties with the far arm. */
  const near='#0b0806',far='#2e2219',limb=(A,B,Cp,w1,w2,col)=>{if(col===near){c.strokeStyle='#ff8a3d66';c.lineCap='round';c.lineWidth=w1+3;c.beginPath();c.moveTo(A.x,A.y);c.lineTo(B.x,B.y);c.stroke();c.lineWidth=w2+3;c.beginPath();c.moveTo(B.x,B.y);c.lineTo(Cp.x,Cp.y);c.stroke()}c.strokeStyle=col;c.lineCap='round';c.lineWidth=w1;c.beginPath();c.moveTo(A.x,A.y);c.lineTo(B.x,B.y);c.stroke();c.lineWidth=w2;c.beginPath();c.moveTo(B.x,B.y);c.lineTo(Cp.x,Cp.y);c.stroke()};
  const leg=(F2,col)=>{const k1=ik(hip,F2,thigh,shin,1),k2=ik(hip,F2,thigh,shin,-1),kn2=(k1.x-k2.x)*face>0?k1:k2;limb(hip,kn2,F2,17*S*wide,14*S*wide,col);c.fillStyle=col;c.beginPath();c.ellipse(F2.x+face*8*S,F2.y+2,15*S,6*S,0,0,7);c.fill()};
  const arm=(Hd,col)=>{const e1=ik(sh,Hd,ua,fa,1),e2=ik(sh,Hd,ua,fa,-1),el=e1.y>e2.y?e1:e2;limb(sh,el,Hd,11*S*wide,10*S,col);c.fillStyle=col;c.beginPath();c.arc(Hd.x,Hd.y,6*S,0,7);c.fill()};
  const shootNear=!F.L;
  arm(shootNear?guide:handS,far);leg(fB,far);
  c.strokeStyle=near;c.lineCap='round';c.lineWidth=30*S*wide;c.beginPath();c.moveTo(hip.x,hip.y-4*S);c.lineTo(sh.x,sh.y+8*S);c.stroke();
  c.fillStyle=near;c.beginPath();c.ellipse(hip.x,hip.y+4*S,19*S*wide,16*S,0,0,7);c.fill();
  c.beginPath();c.arc(head.x,head.y,13*S,0,7);c.fill();c.beginPath();c.moveTo(head.x+face*11*S,head.y-3*S);c.lineTo(head.x+face*17*S,head.y+2*S);c.lineTo(head.x+face*11*S,head.y+5*S);c.fill();c.lineWidth=9*S;c.beginPath();c.moveTo(sh.x,sh.y);c.lineTo(head.x-face*2,head.y+8*S);c.stroke();
  leg(fF,near);arm(shootNear?handS:guide,near);
  /* rim light so the silhouette pops */
  c.strokeStyle='#ff8a3d55';c.lineWidth=1.5;c.beginPath();c.arc(head.x,head.y,13*S+1,-2.6,-.4);c.stroke();
  /* ball and net */
  const bR=10*S+1;const bg=c.createRadialGradient(ball.x-3,ball.y-3,1,ball.x,ball.y,bR);bg.addColorStop(0,'#ffb070');bg.addColorStop(1,'#d2560f');c.fillStyle=bg;c.beginPath();c.arc(ball.x,ball.y,bR,0,7);c.fill();
  c.strokeStyle='#3a1602';c.lineWidth=1;c.beginPath();c.moveTo(ball.x-bR,ball.y);c.lineTo(ball.x+bR,ball.y);c.moveTo(ball.x,ball.y-bR);c.lineTo(ball.x,ball.y+bR);c.stroke();
  const sw=ta>flight+(F.bank?.25:0)&&ta<flight+(F.bank?.25:0)+.5?Math.sin((ta-flight)*30)*3:0;
  c.strokeStyle='#ffffffcc';c.lineWidth=1.5;for(let i=0;i<=4;i++){const x=rimX-22+i*11;c.beginPath();c.moveTo(x,rimY+2);c.lineTo(rimX-12+i*6+sw,rimY+44);c.stroke()}
  c.beginPath();c.moveTo(rimX-20,rimY+16);c.lineTo(rimX+20,rimY+16);c.moveTo(rimX-16,rimY+32);c.lineTo(rimX+16,rimY+32);c.stroke();
  c.strokeStyle='#ff6b1a';c.lineWidth=5;c.beginPath();c.moveTo(rimX-24,rimY);c.lineTo(rimX+22,rimY);c.stroke();
  c.fillStyle='#f6ecdfcc';c.font='bold 15px Barlow, sans-serif';c.fillText('About '+F.d+' ft from the rim'+(F.L?'':''),16,26);
}
function jumper(){
  const d=di(),m=DIFFS[d].m,nOpt=d===0?3:4,lo=[0,0,0,1][d],hi=[1,2,2,2][d];
  run={i:0,score:0,xp:0,n:6,pts:0};
  const next=()=>{
    if(run.i>=run.n)return finish(run.pts+' pts',run.score+' of '+run.n+' jumpers named. '+(run.pts>=15?'You have a scout’s eye.':run.pts>=9?'Good eye for form.':'Watch more film and run it back!'));
    const sh=pickUnseen(SHOTS,x=>'S#'+x[1],x=>x[0]>=lo&&x[0]<=hi),[,name,F,hints]=sh;
    const o=shuf([name,...shuf(SHOTS.filter(x=>x!==sh&&x[0]>=lo&&x[0]<=hi+(d>=2?1:0))).slice(0,nOpt-1).map(x=>x[1])]);
    let shown=d===0?1:0,done=0,t0=performance.now();const me=run;
    S.innerHTML=head('<span class="chip">Shot '+(run.i+1)+'/'+run.n+'</span><span class="chip">'+run.pts+' pts</span><span class="chip" id="jw"></span>')+'<div class="qbox" style="max-width:860px"><canvas id="jcv" width="820" height="500" style="width:100%;height:auto;border-radius:14px;display:block" aria-label="A silhouette taking a signature jump shot"></canvas><div class="q" style="margin-top:12px">Whose jump shot is this?</div><ol class="clues" id="jh"></ol><div class="opts">'+o.map(x=>'<button class="opt">'+esc(x)+'</button>').join('')+'</div><div class="row" style="margin-top:12px"><button class="ghost" id="jhint"></button><button class="ghost" id="jrep">↻ Replay</button></div><div class="fb" id="fb"></div></div>';
    const paintH=()=>{$('jh').innerHTML=hints.slice(0,shown).map(x=>'<li>'+esc(x)+'</li>').join('');const b=$('jhint');b.disabled=done||shown>=hints.length;b.textContent=shown>=hints.length?'No more hints':'💡 Hint (−1 pt)';$('jw').textContent='Worth '+Math.max(1,3-(shown-(d===0?1:0)))+' pts'};
    paintH();$('jhint').onclick=()=>{if(shown<hints.length){shown++;paintH()}};$('jrep').onclick=()=>{t0=performance.now()};
    const cv=$('jcv'),c=cv.getContext('2d');
    const frame=now=>{if(run!==me||me.dead||!$('jcv'))return;jumperScene(c,F,(now-t0)/1000);me.raf=requestAnimationFrame(frame)};me.raf=requestAnimationFrame(frame);
    const bs=[...S.querySelectorAll('.opt')];
    bs.forEach(b=>b.onclick=()=>{if(done)return;const pts=b.textContent===name?Math.max(1,3-(shown-(d===0?1:0))):0;done=1;shown=hints.length;paintH();
      bs.forEach(x=>{x.disabled=true;if(x.textContent===name)x.classList.add('good')});
      if(pts){run.score++;run.pts+=pts;const g=pts*10*m;run.xp+=g;$('fb').textContent='Correct! That’s '+name+'. +'+pts+' pts · +'+Math.round(g)+' XP'}else{b.classList.add('badx');$('fb').textContent='Not quite. That was '+name+'’s jumper.'}
      if(PHOTO[name])$('fb').insertAdjacentHTML('afterend','<div class="wphoto">'+photoFig(name)+'</div>');
      $('fb').insertAdjacentHTML('afterend','<button class="big" id="jnext" style="margin-top:10px">'+(run.i+1>=run.n?'See results':'Next shot')+'</button>');
      run.i++;$('jnext').onclick=()=>{if(run===me&&!me.dead){cancelAnimationFrame(me.raf);next()}}});
  };
  next();
}

