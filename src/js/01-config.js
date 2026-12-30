/* ======== SETUP: paste your Stripe Payment Link for each item here ========
   Create them at dashboard.stripe.com > Payment Links. In each link's
   "After payment" setting, redirect to this page's URL ending in #paid-<id>
   (for example #paid-all). Leave a link empty to show "coming soon". */
const PAY={shooter:'',blitz:'',allstar:'',legend:'',all:''};

const DIFFS=[
  {id:'rookie',n:'Rookie',d:'Learn the basics',lv:1,m:1},
  {id:'pro',n:'Pro',d:'Real fan knowledge',lv:1,m:1.5},
  {id:'allstar',n:'All-Star',d:'Records and rules',lv:5,m:2},
  {id:'legend',n:'Legend',d:'Deep cuts, fast clock',lv:12,m:3}];
const GAMES=[
  {id:'trivia',n:'Trivia Quiz',d:'10 questions on players, history and rules.',lv:1,art:'q'},
  {id:'math',n:'Stat Math',d:'Box-score maths against the clock. Infinite questions.',lv:1,art:'m'},
  {id:'jersey',n:'Guess the Number',d:'See the player, the number is hidden. Pick from 3.',lv:1,art:'j'},
  {id:'colors',n:'Team Colors',d:'A blank jersey in team colors. Name the team.',lv:2,art:'c'},
  {id:'shooter',n:'Shot Clock',d:'Time your release on a 3D court. 10 shots.',lv:3,art:'s'},
  {id:'whoami',n:'Who Am I?',d:'Clues appear one by one. Guess early for more points.',lv:4,art:'w'},
  {id:'timeline',n:'Timeline',d:'Put 4 big moments in order, oldest first.',lv:6,art:'t'},
  {id:'jumper',n:'Name That Jumper',d:'Watch a signature jump shot in silhouette. Whose is it?',lv:4,art:'h'},
  {id:'connect',n:'Hoop Connections',d:'16 players, 4 hidden groups. Find what links them.',lv:5,art:'x'},
  {id:'deep',n:'Deep Cuts',d:'Name a player who fits. The rarer your answer, the deeper the ball goes.',lv:10,art:'k'},
  {id:'blitz',n:'True or False Blitz',d:'45 seconds. Build a streak for bonus points.',lv:8,art:'b'}];
const ITEMS=[
  {id:'shooter',n:'Shot Clock',p:'$0.99',d:'Unlock the shooting game now.'},
  {id:'blitz',n:'Blitz',p:'$1.49',d:'Unlock True or False Blitz now.'},
  {id:'allstar',n:'All-Star mode',p:'$0.99',d:'Unlock All-Star difficulty in every game.'},
  {id:'legend',n:'Legend mode',p:'$1.99',d:'Unlock the hardest difficulty in every game.'},
  {id:'all',n:'All Access',p:'$3.99',d:'Every game and every difficulty, forever. Best value.',best:1}];

