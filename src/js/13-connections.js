/* hoop connections: 16 players, 4 groups. Each player fits exactly one of the 4 chosen groups. */
const CATS=(()=>{const c={},pd={},add=(k,n,d)=>{(c[k]=c[k]||new Set()).add(n);pd[n]=Math.min(pd[n]??9,d)};
  JG.forEach(([d,n,num,t])=>{add('Wore #'+num,n,d);add('Best known for the '+t,n,d)});
  COLLEGE.forEach(([d,n,col])=>add('Played college ball at '+col,n,d+1));
  COUNTRY.forEach(([d,n,co])=>{if(!/USA|United States/.test(co))add('Born outside the USA',n,d+1)});
  Object.values(MVP).forEach(n=>add('League MVP (since 2000)',n,2));
  Object.values(FMVP).forEach(n=>add('Finals MVP',n,2));
  Object.values(PICK1).forEach(n=>add('No. 1 overall draft pick',n,2));
  return{c,pd}})();
function makePuzzle(d){
  /* easier levels use the most famous players that fit; if no puzzle fits, allow less famous ones */
  const pd=n=>CATS.pd[n]??2;
  for(const maxPD of [[2,2,3,3][d],9])for(let t=0;t<4000;t++){
    /* only categories with at least 4 suitable players can ever work, so only try those */
    const keys=makePuzzle[maxPD]||(makePuzzle[maxPD]=Object.keys(CATS.c).filter(k=>[...CATS.c[k]].filter(n=>pd(n)<=maxPD).length>=4)),ks=shuf(keys).slice(0,4),groups=[];
    for(const k of ks){
      const only=shuf([...CATS.c[k]].filter(n=>pd(n)<=maxPD&&ks.every(o=>o===k||!CATS.c[o].has(n))));
      if(only.length<4)break;if(d<2)only.sort((a,b)=>pd(a)-pd(b));groups.push({k,ns:only.slice(0,4)});
    }
    if(groups.length===4)return groups;
  }
}
const GCOL=['#f4c542','#1f9d55','#2f7de1','#9b4dca'];
function connect(){
  const d=di(),m=DIFFS[d].m,lives=[5,4,4,3][d],G=makePuzzle(d);
  run={xp:0,found:[],miss:0,sel:[],tiles:shuf(G.flatMap(g=>g.ns)),told:d===0?G.map(g=>g.k):[],pins:{},hints:0};
  const draw=()=>{
    const open=run.told.filter(k=>!run.found.some(g=>g.k===k));
    const solved=run.found.map((g,i)=>'<div class="cg" style="background:'+GCOL[i]+'"><b>'+esc(g.k)+'</b><span>'+g.ns.map(esc).join(' · ')+'</span></div>').join('');
    S.innerHTML=head('<span class="chip">'+run.found.length+'/4 groups</span><span class="chip">Mistakes left '+'●'.repeat(lives-run.miss)+'</span>')+'<div class="qbox conbox"><p class="jask" style="margin-top:0">Find 4 groups of 4 players that share something. Stuck? Tap Hint.</p>'+(open.length?'<div class="hints">💡 Groups to find: '+open.map(k=>'<span class="hchip" style="border-color:'+GCOL[G.findIndex(g=>g.k===k)]+'">'+esc(k)+'</span>').join('')+'</div>':'')+solved+'<div class="cgrid">'+run.tiles.map(n=>'<button class="ct'+(/\S{12,}/.test(n)?' long':'')+(run.sel.includes(n)?' on':'')+'"'+(run.pins[n]!=null?' style="box-shadow:inset 0 -6px 0 '+GCOL[run.pins[n]]+'"':'')+'>'+esc(n)+'</button>').join('')+'</div><div class="row" style="margin-top:12px"><button class="big" id="csub"'+(run.sel.length===4?'':' disabled')+'>Submit</button><button class="ghost" id="cshu">Shuffle</button><button class="ghost" id="cclr">Deselect</button><button class="ghost" id="chint">💡 Hint</button></div><div class="fb" id="fb" role="status">'+(run.msg||'')+'</div></div>';
    S.querySelectorAll('.ct').forEach(b=>b.onclick=()=>{const n=b.textContent,i=run.sel.indexOf(n);if(i>=0)run.sel.splice(i,1);else if(run.sel.length<4)run.sel.push(n);run.msg='';fx('tap');draw()});
    $('cshu').onclick=()=>{run.tiles=shuf(run.tiles);draw()};$('cclr').onclick=()=>{run.sel=[];draw()};
    $('csub').onclick=submit;$('chint').onclick=hint;
  };
  /* hint: first reveal a group's name, then mark one player from a group (colored bar under the name) */
  const hint=()=>{
    const open=G.map((g,i)=>[g,i]).filter(([g])=>!run.found.includes(g));if(!open.length)return;
    const unnamed=open.filter(([g])=>!run.told.includes(g.k));
    if(unnamed.length){const [g]=unnamed[R(0,unnamed.length-1)];run.told.push(g.k);run.msg='Hint: one group is “'+g.k+'”.'}
    else{const choices=open.flatMap(([g,i])=>g.ns.filter(n=>run.pins[n]==null).map(n=>[n,i]));if(!choices.length){run.msg='No more hints. You can do it!';return draw()}
      const [n,i]=choices[R(0,choices.length-1)];run.pins[n]=i;run.msg='Hint: '+n+' belongs in “'+G[i].k+'” (marked with its color).'}
    run.hints++;draw();
  };
  const submit=()=>{    const g=G.find(g=>!run.found.includes(g)&&run.sel.every(n=>g.ns.includes(n)));
    fx(g?'good':'bad');if(g){run.found.push(g);run.tiles=run.tiles.filter(n=>!g.ns.includes(n));run.sel=[];const x=25*m;run.xp+=x;run.msg='Found it: '+g.k+'! +'+Math.round(x)+' XP';
      if(run.found.length===4){draw();const bonus=Math.max(0,(lives-run.miss)*10-run.hints*8)*m;run.xp+=bonus;return later(()=>finish('4/4',(run.miss?run.miss+' mistake'+(run.miss>1?'s':'')+'. ':'Flawless! ')+(run.hints?run.hints+' hint'+(run.hints>1?'s':'')+' used. ':'')+'+'+Math.round(bonus)+' XP for mistakes left.'),1600)}}
    else{run.miss++;const close=G.some(g=>!run.found.includes(g)&&run.sel.filter(n=>g.ns.includes(n)).length===3);run.msg=close?'One away…':'Not a group.';
      if(run.miss>=lives){const got=run.found.length;G.forEach(g=>{if(!run.found.includes(g))run.found.push(g)});run.tiles=[];run.sel=[];run.msg='Out of mistakes. Here are all 4 groups.';draw();return later(()=>finish(got+'/4','You found '+got+' of 4 groups. Run it back with a new puzzle!'),4500)}}
    draw();
  };
  draw();
}

