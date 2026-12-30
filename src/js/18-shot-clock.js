/* shooter */
function shooter(){
  const d=di(),m=DIFFS[d].m,W=[.24,.17,.12,.075][d],SP=[.75,1.05,1.4,1.85][d];
  S.innerHTML=head('<span class="chip" id="ss">Shot 1/10</span><span class="chip" id="sm">0 made</span>')+'<div class="court" id="court"><canvas id="cv" aria-label="3D shooting game: press Space or tap to shoot when the needle is in the green zone"></canvas><div class="cmsg" id="cmsg" aria-live="polite"></div><div class="meter" aria-hidden="true"><i class="z" id="mz"><b></b></i><i class="nd" id="nd"></i></div></div><div class="fb" id="fb" role="status">Tap the court when the needle is in the green.<span class="keys"> Or press Space.</span></div>';
  const cv=$('cv'),G3=court3D(cv);if(!G3)return shooter2D();
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,me=run={shot:0,made:0,xp:0,needle:0,dir:1,zone:.5,state:'aim',perfect:0,t0:performance.now()};
  let b=null,acc=0,cam={eye:[.95,2.25,7.1],at:[0,2.62,0],fov:.72},shake=0,time=0,hold=0,cheer=0;
  const newZone=()=>{me.zone=R(Math.round(W*100/2+5),Math.round(100-W*100/2-5))/100;$('mz').style.cssText='left:'+(me.zone-W/2)*100+'%;width:'+W*100+'%'};newZone();
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!G3.dead&&run===me&&!me.dead){cancelAnimationFrame(me.raf);removeEventListener('keydown',me.key);me.dead=1;shooter2D()}});
  const say=(t,c)=>{const e=$('cmsg');e.textContent=t;e.className='cmsg '+(c||'')+(t?' on':'')};
  function reveal(){me.shown=1;const r=me.res;fx(r.k===2?'bad':'swish');$('sm').textContent=me.made+' made';say(r.txt,r.k<2?'ok':'no');$('fb').textContent=r.txt}
  function loop(now){
    if(run!==me||me.dead)return;const ms=now-me.t0,dt=Math.min(.05,ms/1000);me.t0=now;time+=dt;
    if(me.state==='aim'){me.needle+=me.dir*SP*dt;if(me.needle>1){me.needle=1;me.dir=-1}if(me.needle<0){me.needle=0;me.dir=1}$('nd').style.left=me.needle*100+'%'}
    acc+=dt;while(acc>=PH){acc-=PH;if(b){b.hit=0;ballStep(b);if(b.hit>1&&b.p[1]>2)shake=Math.min(1,b.hit*.2);
        const r=b.floor?b.v:[b.v[0],0,b.v[2]],sp=Math.hypot(r[0],r[2]);G3.spinBy(b.floor?[r[2]||1,0,-r[0]]:[1,0,0],b.floor?sp/HOOP.ball*PH:(b.made?3:9)*PH)}
      G3.netStep(b&&b.p[1]>2.3&&b.p[1]<3.2?b.p:null)}
    const aim=[RELEASE[0],RELEASE[1]+(calm?0:Math.sin(time*2.2)*.012),RELEASE[2]];
    if(b&&!me.shown&&(b.made?b.p[1]<HOOP.y-.1:b.t>SHOT_T+(me.res.k<2?1.1:.12)))reveal();
    if(b&&b.t>SHOT_T+1.35){me.shot++;b=null;say('');if(me.shot>=10)return finish(me.made+'/10',me.perfect+' swishes. '+(me.made>=8?'Lights out!':me.made>=5?'Nice touch.':'Keep shooting.'));$('ss').textContent='Shot '+(me.shot+1)+'/10';newZone();me.state='aim'}
    /* the camera glides toward the hoop during the shot and drifts back after it */
    hold+=((b?Math.min(1,b.t/SHOT_T):0)-hold)*Math.min(1,dt*5);const k=calm?0:hold;shake*=Math.exp(-dt*9);cheer+=((!calm&&b&&me.shown&&me.res.k<2?(me.res.k?.7:1):0)-cheer)*Math.min(1,dt*4);const q=calm?0:Math.sin(time*70)*shake*.012;
    G3.frame(b?b.p:aim,{eye:[.62+.68*k+q,2.25+.5*k+q,6.1-3.5*k],at:[0,2.95-.05*k,0],fov:.72},time,ms,cheer,[me.made-(b&&!me.shown&&me.res.k<2?1:0),me.shot+(b&&me.shown?1:0),10-me.shot-(b?1:0)]);
    me.raf=requestAnimationFrame(loop);
  }
  function shoot(){if(run!==me||me.dead||me.state!=='aim')return;const off=me.needle-me.zone,a=Math.abs(off),make=a<=W/2,perf=a<=W/6;let txt;
    if(make){me.made++;const g=(perf?25:15)*m;me.xp+=g;if(perf)me.perfect++;txt=(perf?'SWISH! ':'Bucket! ')+'+'+Math.round(g)+' XP'}else txt=off<0?'Short!':'Long!';
    me.res={txt,k:make?(perf?0:1):2};me.shown=0;me.state='fly';$('fb').textContent='Shot is up…';b=planShot(me.res.k,off<0?-1:1)}
  $('court').onpointerdown=shoot;
  me.key=e=>{if(e.code==='Space'&&run===me&&!me.dead&&$('cv')){e.preventDefault();if(!e.repeat)shoot()}};addEventListener('keydown',me.key);
  me.raf=requestAnimationFrame(loop);
}
/* flat version, used only where 3D graphics are not available */
function shooter2D(){
  const d=di(),m=DIFFS[d].m,W=[.24,.17,.12,.075][d],SP=[.75,1.05,1.4,1.85][d];
  S.innerHTML=head('<span class="chip" id="ss">Shot 1/10</span><span class="chip" id="sm">0 made</span>')+'<canvas id="cv" width="820" height="440" aria-label="Shooting game: press Space or tap to shoot when the needle is in the green zone"></canvas><div class="fb" id="fb" role="status">Tap the court when the needle is in the green.<span class="keys"> Or press Space.</span></div>';
  const cv=$('cv'),c=cv.getContext('2d');
  run={shot:0,made:0,xp:0,needle:0,dir:1,zone:.5,state:'aim',ball:null,t0:performance.now(),msg:'',perfect:0};
  const newZone=()=>{run.zone=R(Math.round(W*100/2+5),Math.round(100-W*100/2-5))/100};newZone();
  const hoop={x:650,y:150},from={x:150,y:330};
  function ballAt(x,y,r){c.save();c.translate(x,y);c.fillStyle='#ff6b1a';c.beginPath();c.arc(0,0,r,0,7);c.fill();c.strokeStyle='#3a1602';c.lineWidth=2;c.beginPath();c.moveTo(-r,0);c.lineTo(r,0);c.moveTo(0,-r);c.lineTo(0,r);c.stroke();c.beginPath();c.arc(-r*1.1,0,r*.8,-.9,.9);c.stroke();c.beginPath();c.arc(r*1.1,0,r*.8,Math.PI-.9,Math.PI+.9);c.stroke();c.restore()}
  function scene(){
    c.fillStyle='#1d1410';c.fillRect(0,0,820,440);
    const g=c.createLinearGradient(0,340,0,440);g.addColorStop(0,'#e2a25c');g.addColorStop(1,'#a8642b');c.fillStyle=g;c.fillRect(0,340,820,100);
    c.strokeStyle='#8a4f2088';for(let x=0;x<820;x+=60){c.beginPath();c.moveTo(x,340);c.lineTo(x-20,440);c.stroke()}
    c.fillStyle='#3a2e25';c.fillRect(735,90,12,250);
    c.fillStyle='#fffaf2';c.fillRect(690,60,16,140);
    c.strokeStyle='#ff6b1a';c.lineWidth=6;c.beginPath();c.ellipse(hoop.x,hoop.y,42,9,0,0,7);c.stroke();
    c.strokeStyle='#ffffffcc';c.lineWidth=2;for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(hoop.x+i*13,hoop.y+4);c.lineTo(hoop.x+i*8,hoop.y+60);c.stroke()}
    // meter
    const mx=60,my=395,mw=700;c.fillStyle='#2c211a';c.fillRect(mx,my,mw,22);
    c.fillStyle='#1f9d55';c.fillRect(mx+(run.zone-W/2)*mw,my,W*mw,22);
    c.fillStyle='#7be3a4';c.fillRect(mx+(run.zone-W/6)*mw,my,W/3*mw,22);
    c.fillStyle='#fff';c.fillRect(mx+run.needle*mw-3,my-8,6,38);
    c.fillStyle='#f6ecdf';c.font='bold 22px Barlow, sans-serif';c.fillText(run.msg,60,50);
  }
  function loop(now){
    if(!run||run.dead)return;const dt=Math.min(.05,(now-run.t0)/1000);run.t0=now;
    if(run.state==='aim'){run.needle+=run.dir*SP*dt;if(run.needle>1){run.needle=1;run.dir=-1}if(run.needle<0){run.needle=0;run.dir=1}}
    scene();
    if(run.state==='aim')ballAt(from.x,from.y,26);
    if(run.state==='fly'){const b=run.ball;b.t+=dt/1.0;const t=Math.min(b.t,1),x=from.x+(b.tx-from.x)*t,y=from.y+(b.ty-from.y)*t-260*Math.sin(Math.PI*t)*(1-t*.15);ballAt(x,y,26-8*t);
      if(b.t>=1){run.state='after';run.wait=0;b.fx=x;b.fy=y}}
    if(run.state==='after'){const b=run.ball;run.wait+=dt;const y=b.fy+(b.make?run.wait*260:run.wait*180),x=b.fx+(b.make?0:b.dx*run.wait*200);ballAt(x,y,18);
      if(run.wait>.9){run.shot++;$('ss').textContent='Shot '+Math.min(run.shot+1,10)+'/10';if(run.shot>=10)return finish(run.made+'/10',run.perfect+' swishes. '+(run.made>=8?'Lights out!':run.made>=5?'Nice touch.':'Keep shooting.'));newZone();run.state='aim'}}
    run.raf=requestAnimationFrame(loop);
  }
  function shoot(){if(!run||run.state!=='aim')return;const off=run.needle-run.zone,a=Math.abs(off),make=a<=W/2,perf=a<=W/6;
    run.ball={t:0,make,tx:hoop.x+(make?0:Math.sign(off)*55),ty:hoop.y+(make?0:-6),dx:Math.sign(off)||1};
    if(make){run.made++;const g=(perf?25:15)*m;run.xp+=g;if(perf)run.perfect++;run.msg=(perf?'SWISH! ':'Bucket! ')+'+'+Math.round(g)+' XP';}else run.msg=off<0?'Short!':'Long!';
    $('sm').textContent=run.made+' made';run.state='fly'}
  cv.onpointerdown=shoot;
  run.key=e=>{if(e.code==='Space'&&run&&sel.g==='shooter'&&$('cv')){e.preventDefault();shoot()}};addEventListener('keydown',run.key);
  run.raf=requestAnimationFrame(loop);
}

