/* ---------- question generators ---------- */
const di=()=>DIFFS.findIndex(x=>x.id===sel.d);
let seen=new Set();
function triviaQ(d){
  if(Math.random()<.1)return mathQ(d);
  /* unseen questions at this level first, then the next level up, then anything; only start over once every question has been seen */
  const un=f=>BANK.filter(b=>f(b)&&!seen.has(qid(b.q)));
  let pool=un(b=>b.d<=d&&b.d>=Math.max(0,d-1));
  if(!pool.length)pool=un(b=>b.d<=d+1);
  if(!pool.length)pool=un(()=>1);
  if(!pool.length){seen.clear();pool=BANK.filter(b=>b.d<=d)}
  const b=pool[R(0,pool.length-1)];seen.add(qid(b.q));P.seen=[...seen];save();
  return{q:b.q,a:b.a,o:shuf([b.a,...wrongs(b)])};
}
function opts(ans,spread,fmt=x=>String(x)){const s=new Set([ans]);let k=0;while(s.size<4&&k++<50){const v=ans+R(-spread,spread);if(v>=0&&v!==ans)s.add(v)}let f=1;while(s.size<4)s.add(ans+f++);return{a:fmt(ans),o:shuf([...s].map(fmt))}}
const names=['Jayden','Mia','Marcus','Ava','Leo','Zara','Dante','Kai','Nia','Theo','Rosa','Malik','Ivy','Omar'];
function mathQ(d){
  const nm=names[R(0,names.length-1)],types=['pts','qtrs','reb','mins','lead'];
  if(d>=1)types.push('avg','margin','ft','stat');if(d>=2)types.push('pct','comeback','season');if(d>=3)types.push('efg','needavg');
  let t;do t=types[R(0,types.length-1)];while(t===mathQ.last&&types.length>1);mathQ.last=t;
  const big=[1,1.5,2,3][d];
  if(t==='qtrs'){const q=[0,0,0,0].map(()=>R(12,Math.round(22+6*big)));return{q:'A team scores '+q.join(', ')+' in the four quarters. What is their final score?',...opts(q.reduce((a,b)=>a+b),8)}}
  if(t==='reb'){const o=R(0,Math.round(3*big+1)),df=R(2,Math.round(6*big+2));return{q:nm+' grabs '+o+' offensive and '+df+' defensive rebounds. How many total rebounds?',...opts(o+df,4)}}
  if(t==='mins'){const tot=d>=2&&Math.random()<.5?40:48,s=R(4,30);return{q:'In a '+tot+'-minute game ('+(tot===48?'NBA':'FIBA')+'), '+nm+' sits on the bench for '+s+' minutes. How many minutes does '+nm+' play?',...opts(tot-s,6)}}
  if(t==='lead'){const th=R(1,3),ft=R(0,4),L=R(th*3+1,th*3+Math.round(8*big));const v=L-th*3+ft;return{q:'Your team leads by '+L+'. The other team hits '+th+(th===1?' three':' threes')+', then your team makes '+ft+' free throw'+(ft===1?'':'s')+'. What is the score difference now (your team minus theirs)?',...opts(v,5,x=>(x>0?'+':'')+x)}}
  if(t==='ft'){const A=[4,5,8,10,20][R(0,4)],M=R(Math.ceil(A*.3),A);return{q:nm+' makes '+M+' of '+A+' free throws. What is the free-throw percentage?',...opts(Math.round(100*M/A),10,x=>x+'%')}}
  if(t==='stat'){const k=R(0,2),p=R(10,35),r=k>=1?R(10,16):R(2,9),a=k===2?R(10,14):R(2,9);const opts4=['Triple-double','Double-double','Neither','Quadruple-double'];return{q:nm+' finishes with '+p+' points, '+r+' rebounds and '+a+' assists. What is that stat line?',a:['Neither','Double-double','Triple-double'][k],o:shuf(opts4)}}
  if(t==='season'){const g=82,a=R(12,30)+[0,.5][R(0,1)];return{q:nm+' averages '+a+' points over all '+g+' games of an NBA season. How many total points is that?',...opts(Math.round(a*g),60)}}
  if(t==='pts'){const m=[4,8,12,16][d],tw=R(1,m),th=R(0,Math.ceil(m/2)),ft=R(0,m);const pl=(n,w)=>n+' '+w+(n===1?'':'s');return{q:nm+' makes '+pl(tw,'two-pointer')+', '+pl(th,'three')+' and '+pl(ft,'free throw')+'. How many points?',...opts(tw*2+th*3+ft,6)}}
  if(t==='avg'){const g=R(3,[5,8,10,12][d]),a=R(8,34);return{q:nm+' scores '+(g*a)+' points over '+g+' games. How many points per game?',...opts(a,5)}}
  if(t==='margin'){const a=R(80,130),b=R(70,a+20);if(a===b)return mathQ(d);const w=a>b?'Home':'Away';return{q:'Final score: Home '+a+', Away '+b+'. By how many points did '+w+' win?',...opts(Math.abs(a-b),5)}}
  if(t==='pct'){const A=[10,20,25,40,50][R(0,4)],M=R(Math.round(A*.25),Math.round(A*.75));return{q:nm+' makes '+M+' of '+A+' shots. What is the field-goal percentage?',...opts(Math.round(100*M/A),9,x=>x+'%')}}
  if(t==='comeback'){const x=R(4,17);return{q:'Down by '+x+' points. If every possession scores at most 3, how many scoring possessions are needed just to tie?',...opts(Math.ceil(x/3),2)}}
  if(t==='efg'){const A=[10,20,25,50][R(0,3)],M=R(Math.round(A*.3),Math.round(A*.6)),th=R(1,Math.min(M,Math.round(A*.3)));return{q:nm+' goes '+M+' of '+A+' with '+th+(th===1?' three':' threes')+'. eFG% = (FGM + 0.5 × 3PM) ÷ FGA. What is it (rounded)?',...opts(Math.round(100*(M+.5*th)/A),8,x=>x+'%')}}
  const g=R(4,8),cur=R(15,28),tgt=cur+R(1,4),rem=R(2,6),need=tgt*(g+rem)-cur*g;
  return{q:nm+' averages '+cur+' over '+g+' games and wants a '+tgt+' average after '+rem+' more. Total points needed in those '+rem+' games?',...opts(need,12)}
}
function blitzQ(d){
  if(Math.random()<.5){const q=mathQ(d),tr=Math.random()<.5,shown=tr?q.a:q.o.find(x=>x!==q.a);return{q:q.q.replace(/\?$/,'')+' → '+shown,t:tr}}
  const pool=BANK.filter(b=>b.d<=d),b=pool[R(0,pool.length-1)],tr=Math.random()<.5;
  return{q:b.q.replace(/…$/,'').replace(/\?$/,'')+' → '+(tr?b.a:wrongs(b)[0]),t:tr};
}

