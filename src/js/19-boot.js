$('start').onclick=start;$('heroGo').onclick=()=>$('play').scrollIntoView({behavior:'smooth'});
const boot=d=>{if(d&&typeof d.xp==='number')P=Object.assign({xp:0,own:[],best:{}},d);seen=new Set(Array.isArray(P.seen)?P.seen:[]);paint();checkPaid()};
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
