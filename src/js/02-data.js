/* ---------- trivia bank: [difficulty 0-3, question, right, wrong, wrong, wrong] ---------- */
const T=[
[0,'How many players does each team have on the court at once?','5','4','6','7'],
[0,'How many points is a made shot from behind the three-point line?','3','2','4','1'],
[0,'How many points is a made free throw worth?','1','2','3','0'],
[0,'How high off the floor is a regulation rim?','10 feet','8 feet','12 feet','9 feet'],
[0,'Who invented basketball?','James Naismith','Abner Doubleday','Walter Camp','William Morgan'],
[0,'Taking too many steps while holding the ball is called…','Traveling','Goaltending','Charging','Backcourt'],
[0,'Dribbling, stopping, then dribbling again is called…','Double dribble','Traveling','Goaltending','Shot clock violation'],
[0,'Double figures in three stat categories in one game is a…','Triple-double','Double-double','Hat trick','Grand slam'],
[0,'How long is the NBA shot clock?','24 seconds','30 seconds','35 seconds','20 seconds'],
[0,'How many teams are in the NBA?','30','28','32','26'],
[0,'Michael Jordan won all six of his titles with which team?','Chicago Bulls','Washington Wizards','Detroit Pistons','New York Knicks'],
[0,'The painted area under the basket is usually called…','The paint','The wing','The perimeter','The backcourt'],
[0,'A player who runs into a set defender commits a…','Charge','Block','Travel','Screen'],
[1,'In what year was basketball invented?','1891','1876','1904','1923'],
[1,'How long is an NBA quarter?','12 minutes','10 minutes','15 minutes','20 minutes'],
[1,'How long is an NBA overtime period?','5 minutes','3 minutes','10 minutes','12 minutes'],
[1,'How many personal fouls before a player fouls out of an NBA game?','6','5','4','7'],
[1,'How long is a quarter in FIBA international games?','10 minutes','12 minutes','8 minutes','15 minutes'],
[1,'Which country is Dirk Nowitzki from?','Germany','Austria','Netherlands','Switzerland'],
[1,'Which country is Giannis Antetokounmpo from?','Greece','Italy','Turkey','Cyprus'],
[1,'Which country is Nikola Jokić from?','Serbia','Croatia','Slovenia','Montenegro'],
[1,'Which country is Yao Ming from?','China','Japan','South Korea','Taiwan'],
[1,'Kobe Bryant played his whole NBA career for which team?','Los Angeles Lakers','Charlotte Hornets','Boston Celtics','LA Clippers'],
[1,'Who was the No. 1 pick in the 2003 NBA Draft?','LeBron James','Carmelo Anthony','Dwyane Wade','Chris Bosh'],
[1,'The 1992 Olympic "Dream Team" played in which city?','Barcelona','Atlanta','Seoul','Sydney'],
[1,'How many seconds may an offensive player stay in the lane in the NBA?','3','5','2','8'],
[1,'Who holds the NBA record for career three-pointers made?','Stephen Curry','Ray Allen','James Harden','Reggie Miller'],
[1,'Touching the ball on its way down toward the basket is called…','Goaltending','Charging','Carrying','Over the back'],
[2,'How many points did Wilt Chamberlain score in one game in 1962?','100','81','92','73'],
[2,'How many points did Kobe Bryant score in his best game?','81','73','100','70'],
[2,'How many championships did Bill Russell win as a player?','11','9','8','13'],
[2,'Who holds the NBA record for career assists?','John Stockton','Magic Johnson','Chris Paul','Jason Kidd'],
[2,'Who holds the NBA record for career steals?','John Stockton','Michael Jordan','Gary Payton','Chris Paul'],
[2,'Who holds the NBA record for career rebounds?','Wilt Chamberlain','Bill Russell','Moses Malone','Kareem Abdul-Jabbar'],
[2,'Who holds the NBA record for career blocks?','Hakeem Olajuwon','Dikembe Mutombo','Mark Eaton','Kareem Abdul-Jabbar'],
[2,'Kareem Abdul-Jabbar\'s signature shot was the…','Skyhook','Dream Shake','Finger roll','Fadeaway'],
[2,'Hakeem Olajuwon\'s famous post move was called the…','Dream Shake','Skyhook','Eurostep','Shimmy'],
[2,'How long is an NBA court?','94 feet','84 feet','100 feet','90 feet'],
[2,'How far is the free-throw line from the backboard?','15 feet','12 feet','18 feet','13 feet'],
[2,'How many seconds does an NBA team have to cross half court?','8','10','5','6'],
[2,'In which season did the NBA first use the three-point line?','1979–80','1967–68','1985–86','1972–73'],
[2,'Which country is Victor Wembanyama from?','France','Belgium','Spain','Canada'],
[2,'Which coach led the Chicago Bulls to six titles?','Phil Jackson','Pat Riley','Red Auerbach','Gregg Popovich'],
[3,'What was Wilt Chamberlain\'s scoring average in 1961–62?','50.4','44.8','38.6','47.2'],
[3,'How far is the NBA three-point line in the corners?','22 feet','23 ft 9 in','21 feet','20 ft 6 in'],
[3,'How far is the NBA three-point line at the top of the arc?','23 ft 9 in','22 feet','25 feet','24 ft 6 in'],
[3,'Under what name did the NBA begin in 1946?','Basketball Association of America','American Basketball Association','National Basketball League','Continental Basketball League'],
[3,'In what year did the WNBA play its first season?','1997','1996','1999','2001'],
[3,'Who was the first NBA player to reach 40,000 career points?','LeBron James','Kareem Abdul-Jabbar','Karl Malone','Kobe Bryant'],
[3,'How many players per side were in Naismith\'s first game?','9','5','7','11'],
[3,'Which Bulls season ended with a 72–10 record?','1995–96','1991–92','1997–98','1996–97'],
[3,'Which season did the Warriors finish 73–9?','2015–16','2016–17','2014–15','2017–18'],
[3,'Before LeBron passed it, Kareem\'s career points record was…','38,387','36,928','40,112','37,062'],
[0,"Grabbing the ball after a missed shot is called a…","Rebound","Steal","Assist","Block"],
[0,"A pass that leads straight to a made basket is called an…","Assist","Rebound","Turnover","Outlet"],
[0,"Slamming the ball down through the hoop is called a…","Dunk","Layup","Floater","Hook shot"],
[0,"Taking the ball away from an opponent is called a…","Steal","Block","Charge","Screen"],
[0,"Knocking away an opponent's shot attempt is called a…","Block","Steal","Rebound","Pick"],
[0,"A shot that misses the rim and backboard completely is an…","Airball","Brick","Swish","Bank shot"],
[0,"Scoring while being fouled and getting a free throw is called an…","And-one","Double-double","Alley-oop","Fast break"],
[0,"A player fouled on a missed three-point shot gets how many free throws?","3","2","1","4"],
[0,"A player fouled on a missed two-point shot gets how many free throws?","2","1","3","4"],
[0,"How many quarters are in an NBA game?","4","2","3","6"],
[0,"Who is the NBA's all-time leading scorer?","LeBron James","Kareem Abdul-Jabbar","Michael Jordan","Kobe Bryant"],
[0,"What number did Michael Jordan wear for most of his career?","23","32","33","24"],
[0,"Another name for a free throw is a…","Foul shot","Jump shot","Set play","Tip-in"],
[0,"How does a game usually start?","Jump ball","Coin toss","Free throw","Inbound from the corner"],
[0,"A shot that goes in without touching the rim is a…","Swish","Brick","Bank shot","Airball"],
[0,"A lob pass caught in the air and dunked is an…","Alley-oop","And-one","Outlet pass","Bounce pass"],
[1,"What does MVP stand for?","Most Valuable Player","Most Versatile Player","Major Victory Player","Main Varsity Player"],
[1,"What is the NBA championship trophy called?","Larry O'Brien Trophy","Naismith Cup","Stanley Cup","Commissioner's Trophy"],
[1,"How many games does each NBA team play in the regular season?","82","72","90","66"],
[1,"How many wins does it take to win an NBA Finals series?","4","3","5","7"],
[1,"Which college did Michael Jordan play for?","North Carolina","Duke","Kentucky","UCLA"],
[1,"LeBron James jumped to the NBA straight from…","High school","Ohio State","Europe","The G League"],
[1,"Which two jersey numbers did Kobe Bryant wear?","8 and 24","23 and 6","33 and 32","3 and 30"],
[1,"Setting a screen and then cutting to the basket is called a…","Pick and roll","Give and go","Backdoor cut","Fast break"],
[1,"A defense where players guard areas instead of players is a…","Zone defense","Man-to-man","Full-court press","Box-and-one"],
[1,"In which city was basketball invented?","Springfield, Massachusetts","Boston, Massachusetts","New York City","Chicago, Illinois"],
[1,"What did James Naismith first use as hoops?","Peach baskets","Barrels","Fishing nets","Hula hoops"],
[2,"How many championships did Kobe Bryant win?","5","4","6","3"],
[2,"How many championships did Tim Duncan win?","5","4","3","6"],
[2,"How many championships did Magic Johnson win?","5","3","6","4"],
[2,"How many championships did Larry Bird win?","3","2","4","5"],
[2,"How many championships did Shaquille O'Neal win?","4","3","5","2"],
[2,"How many championships has Stephen Curry won?","4","3","5","2"],
[2,"Which team came back from 3–1 down to win the 2016 Finals?","Cleveland Cavaliers","Golden State Warriors","Miami Heat","San Antonio Spurs"],
[2,"Who has won the most NBA MVP awards?","Kareem Abdul-Jabbar","Michael Jordan","LeBron James","Bill Russell"],
[2,"How many regular-season MVP awards did Michael Jordan win?","5","6","4","3"],
[2,"Who was the first player to average a triple-double over a season?","Oscar Robertson","Russell Westbrook","Magic Johnson","Wilt Chamberlain"],
[2,"Who has the most career triple-doubles in NBA history?","Russell Westbrook","Oscar Robertson","Magic Johnson","LeBron James"],
[2,"Kareem Abdul-Jabbar's birth name was…","Lew Alcindor","Cassius Clay","Walter Jones","Lou Alston"],
[2,"The NBA logo silhouette is widely said to be which player?","Jerry West","Michael Jordan","Bob Cousy","Elgin Baylor"],
[2,"In which year did Michael Jordan first retire?","1993","1995","1998","1991"],
[2,"Which minor-league baseball team did Michael Jordan play for?","Birmingham Barons","Durham Bulls","Toledo Mud Hens","Chicago Cubs"],
[2,"Where is the Basketball Hall of Fame?","Springfield, Massachusetts","Canton, Ohio","Cooperstown, New York","Chicago, Illinois"],
[3,"Who made the first three-pointer in NBA history?","Chris Ford","Larry Bird","Rick Barry","Dan Issel"],
[3,"Which team won the first BAA/NBA title in 1947?","Philadelphia Warriors","Boston Celtics","Minneapolis Lakers","New York Knicks"],
[3,"How many titles in a row did the Celtics win from 1959 to 1966?","8","6","7","9"],
[3,"In which year did LeBron pass Kareem's career scoring record?","2023","2022","2024","2021"],
[3,"Who won the first NBA Slam Dunk Contest in 1984?","Larry Nance","Dominique Wilkins","Julius Erving","Spud Webb"],
[3,"Who is the WNBA's all-time leading scorer?","Diana Taurasi","Sue Bird","Lisa Leslie","Tina Thompson"],
[3,"Which coach led the Celtics to 9 titles?","Red Auerbach","Bill Russell","K.C. Jones","Tom Heinsohn"],
[3,"Who holds the record for most points in an NBA Finals game (61)?","Elgin Baylor","Michael Jordan","Wilt Chamberlain","Rick Barry"],
[3,"Which team did Wilt Chamberlain score 100 points against?","New York Knicks","Boston Celtics","Los Angeles Lakers","Detroit Pistons"],
[3,"In which town was Wilt's 100-point game played?","Hershey, Pennsylvania","Philadelphia, Pennsylvania","New York City","Pittsburgh, Pennsylvania"]];

/* data tables: each makes questions with randomly chosen wrong answers, so every round is different */
const COUNTRY=[[0,"Yao Ming","China"],[0,"Dirk Nowitzki","Germany"],[0,"Giannis Antetokounmpo","Greece"],[0,"Nikola Jokić","Serbia"],[0,"Victor Wembanyama","France"],[0,"Luka Dončić","Slovenia"],[0,"Shai Gilgeous-Alexander","Canada"],
[1,"Rudy Gobert","France"],[1,"Pau Gasol","Spain"],[1,"Manu Ginóbili","Argentina"],[1,"Hakeem Olajuwon","Nigeria"],[1,"Dikembe Mutombo","DR Congo"],[1,"Pascal Siakam","Cameroon"],[1,"Ben Simmons","Australia"],[1,"Lauri Markkanen","Finland"],[1,"Kristaps Porziņģis","Latvia"],[1,"Alperen Şengün","Turkey"],[1,"Franz Wagner","Germany"],[1,"Marc Gasol","Spain"],
[2,"Arvydas Sabonis","Lithuania"],[2,"Dražen Petrović","Croatia"],[2,"Toni Kukoč","Croatia"],[2,"Vlade Divac","Serbia"],[2,"Jonas Valančiūnas","Lithuania"],[2,"Josh Giddey","Australia"],[2,"Patty Mills","Australia"],[2,"Danilo Gallinari","Italy"],[2,"Goran Dragić","Slovenia"],[2,"Hedo Türkoğlu","Turkey"],[2,"Rui Hachimura","Japan"],[2,"Dennis Schröder","Germany"],[3,"Andrea Bargnani","Italy"],[3,"Yi Jianlian","China"],[3,"Yuta Watanabe","Japan"]];
const TEAMS=[[0,"Lakers","Los Angeles"],[0,"Celtics","Boston",1],[0,"Bulls","Chicago",1],[0,"Heat","Miami",1],[0,"Knicks","New York"],[0,"Mavericks","Dallas",1],[0,"Rockets","Houston",1],[0,"Raptors","Toronto",1],
[1,"Spurs","San Antonio",1],[1,"Suns","Phoenix",1],[1,"Bucks","Milwaukee",1],[1,"Nuggets","Denver",1],[1,"Jazz","Utah",1],[1,"Thunder","Oklahoma City",1],[1,"76ers","Philadelphia",1],[1,"Pistons","Detroit",1],[1,"Cavaliers","Cleveland",1],[1,"Pacers","Indiana",1],[1,"Hawks","Atlanta",1],[1,"Magic","Orlando",1],[1,"Warriors","San Francisco",1],
[2,"Hornets","Charlotte",1],[2,"Wizards","Washington",1],[2,"Grizzlies","Memphis",1],[2,"Pelicans","New Orleans",1],[2,"Kings","Sacramento",1],[2,"Trail Blazers","Portland",1],[2,"Timberwolves","Minnesota",1],[2,"Clippers","Los Angeles"]];
const DRAFT=[[0,"Michael Jordan","Chicago Bulls"],[0,"Stephen Curry","Golden State Warriors"],[0,"Victor Wembanyama","San Antonio Spurs"],[1,"LeBron James","Cleveland Cavaliers"],[1,"Shaquille O'Neal","Orlando Magic"],[1,"Tim Duncan","San Antonio Spurs"],[1,"Magic Johnson","Los Angeles Lakers"],[1,"Larry Bird","Boston Celtics"],[1,"Dwyane Wade","Miami Heat"],[1,"Zion Williamson","New Orleans Pelicans"],[1,"Ja Morant","Memphis Grizzlies"],[1,"Jayson Tatum","Boston Celtics"],[1,"Anthony Edwards","Minnesota Timberwolves"],[1,"Damian Lillard","Portland Trail Blazers"],[1,"Yao Ming","Houston Rockets"],
[2,"Allen Iverson","Philadelphia 76ers"],[2,"Kevin Garnett","Minnesota Timberwolves"],[2,"Hakeem Olajuwon","Houston Rockets"],[2,"Patrick Ewing","New York Knicks"],[2,"Nikola Jokić","Denver Nuggets"],[2,"Giannis Antetokounmpo","Milwaukee Bucks"],[2,"Joel Embiid","Philadelphia 76ers"],[2,"Karl-Anthony Towns","Minnesota Timberwolves"],[2,"Devin Booker","Phoenix Suns"],[2,"Cade Cunningham","Detroit Pistons"],[2,"Paolo Banchero","Orlando Magic"],[3,"Kevin Durant","Seattle SuperSonics"]];
const NICK=[[0,"King James","LeBron James"],[0,"Black Mamba","Kobe Bryant"],[0,"Greek Freak","Giannis Antetokounmpo"],[0,"Shaq","Shaquille O'Neal"],[0,"His Airness","Michael Jordan"],[1,"The Joker","Nikola Jokić"],[1,"The Answer","Allen Iverson"],[1,"The Mailman","Karl Malone"],[1,"The Big Fundamental","Tim Duncan"],[1,"Dr. J","Julius Erving"],[1,"The Dream","Hakeem Olajuwon"],[1,"The Beard","James Harden"],[1,"Larry Legend","Larry Bird"],[1,"Magic","Earvin Johnson"],[2,"The Admiral","David Robinson"],[2,"The Glove","Gary Payton"],[2,"The Big O","Oscar Robertson"],[2,"The Logo","Jerry West"],[2,"Penny","Anfernee Hardaway"],[2,"The Human Highlight Film","Dominique Wilkins"],[2,"Sir Charles","Charles Barkley"],[3,"The Big Dipper","Wilt Chamberlain"],[3,"Pistol Pete","Pete Maravich"],[3,"The Iceman","George Gervin"],[3,"Mr. Clutch","Jerry West"]];
const POS=[["1","Point guard"],["2","Shooting guard"],["3","Small forward"],["4","Power forward"],["5","Center"]];
const BANK=[];
T.forEach(t=>BANK.push({d:t[0],q:t[1],a:t[2],w:t.slice(3)}));
const col=(a,i)=>[...new Set(a.map(x=>x[i]))];
COUNTRY.forEach(([d,p,c])=>BANK.push({d,q:'Which country is '+p+' from?',a:c,pool:col(COUNTRY,2)}));
TEAMS.forEach(([d,t,c,rev])=>{BANK.push({d,q:'Where do the '+t+' play their home games?',a:c,pool:col(TEAMS,2)});if(rev)BANK.push({d:Math.min(3,d+1),q:'Which NBA team plays in '+c+'?',a:'The '+t,pool:TEAMS.map(x=>'The '+x[1])})});
DRAFT.forEach(([d,p,t])=>BANK.push({d,q:'Which team drafted '+p+'?',a:t,pool:col(DRAFT,2).concat(['Boston Celtics','Chicago Bulls','New York Knicks','Toronto Raptors','Dallas Mavericks','Utah Jazz'])}));
NICK.forEach(([d,n,p])=>{BANK.push({d,q:'Which player was nicknamed "'+n+'"?',a:p,pool:col(NICK,2)});BANK.push({d:Math.min(3,d+1),q:'Which of these was a nickname of '+p+'?',a:n,pool:NICK.filter(x=>x[2]!==p).map(x=>x[1])})});
COUNTRY.forEach(([d,p,c])=>BANK.push({d:Math.min(3,d+1),q:'Which of these players is from '+c+'?',a:p,pool:COUNTRY.filter(x=>x[2]!==c).map(x=>x[1])}));
POS.forEach(([n,p])=>{BANK.push({d:0,q:'Which position is called the "'+n+'"?',a:p,pool:col(POS,1)});BANK.push({d:1,q:'What number is the '+p.toLowerCase()+' position?',a:n,pool:col(POS,0)})});
/* year-by-year history tables (season named by the year it ended) */
const CHAMPS={1980:'Lakers',1981:'Celtics',1982:'Lakers',1983:'76ers',1984:'Celtics',1985:'Lakers',1986:'Celtics',1987:'Lakers',1988:'Lakers',1989:'Pistons',1990:'Pistons',1991:'Bulls',1992:'Bulls',1993:'Bulls',1994:'Rockets',1995:'Rockets',1996:'Bulls',1997:'Bulls',1998:'Bulls',1999:'Spurs',2000:'Lakers',2001:'Lakers',2002:'Lakers',2003:'Spurs',2004:'Pistons',2005:'Spurs',2006:'Heat',2007:'Spurs',2008:'Celtics',2009:'Lakers',2010:'Lakers',2011:'Mavericks',2012:'Heat',2013:'Heat',2014:'Spurs',2015:'Warriors',2016:'Cavaliers',2017:'Warriors',2018:'Warriors',2019:'Raptors',2020:'Lakers',2021:'Bucks',2022:'Warriors',2023:'Nuggets',2024:'Celtics',2025:'Thunder'};
const FMVP={1991:'Michael Jordan',1992:'Michael Jordan',1993:'Michael Jordan',1994:'Hakeem Olajuwon',1995:'Hakeem Olajuwon',1996:'Michael Jordan',1997:'Michael Jordan',1998:'Michael Jordan',1999:'Tim Duncan',2000:"Shaquille O'Neal",2001:"Shaquille O'Neal",2002:"Shaquille O'Neal",2003:'Tim Duncan',2004:'Chauncey Billups',2005:'Tim Duncan',2006:'Dwyane Wade',2007:'Tony Parker',2008:'Paul Pierce',2009:'Kobe Bryant',2010:'Kobe Bryant',2011:'Dirk Nowitzki',2012:'LeBron James',2013:'LeBron James',2014:'Kawhi Leonard',2015:'Andre Iguodala',2016:'LeBron James',2017:'Kevin Durant',2018:'Kevin Durant',2019:'Kawhi Leonard',2020:'LeBron James',2021:'Giannis Antetokounmpo',2022:'Stephen Curry',2023:'Nikola Jokić',2024:'Jaylen Brown',2025:'Shai Gilgeous-Alexander'};
const MVP={2000:"Shaquille O'Neal",2001:'Allen Iverson',2002:'Tim Duncan',2003:'Tim Duncan',2004:'Kevin Garnett',2005:'Steve Nash',2006:'Steve Nash',2007:'Dirk Nowitzki',2008:'Kobe Bryant',2009:'LeBron James',2010:'LeBron James',2011:'Derrick Rose',2012:'LeBron James',2013:'LeBron James',2014:'Kevin Durant',2015:'Stephen Curry',2016:'Stephen Curry',2017:'Russell Westbrook',2018:'James Harden',2019:'Giannis Antetokounmpo',2020:'Giannis Antetokounmpo',2021:'Nikola Jokić',2022:'Nikola Jokić',2023:'Joel Embiid',2024:'Nikola Jokić',2025:'Shai Gilgeous-Alexander'};
const PICK1={1974:'Bill Walton',1978:'Mychal Thompson',1979:'Magic Johnson',1980:'Joe Barry Carroll',1981:'Mark Aguirre',1982:'James Worthy',1983:'Ralph Sampson',1984:'Hakeem Olajuwon',1985:'Patrick Ewing',1986:'Brad Daugherty',1987:'David Robinson',1988:'Danny Manning',1989:'Pervis Ellison',1990:'Derrick Coleman',1991:'Larry Johnson',1992:"Shaquille O'Neal",1993:'Chris Webber',1994:'Glenn Robinson',1995:'Joe Smith',1996:'Allen Iverson',1997:'Tim Duncan',1998:'Michael Olowokandi',1999:'Elton Brand',2000:'Kenyon Martin',2001:'Kwame Brown',2002:'Yao Ming',2003:'LeBron James',2004:'Dwight Howard',2005:'Andrew Bogut',2006:'Andrea Bargnani',2007:'Greg Oden',2008:'Derrick Rose',2009:'Blake Griffin',2010:'John Wall',2011:'Kyrie Irving',2012:'Anthony Davis',2013:'Anthony Bennett',2014:'Andrew Wiggins',2015:'Karl-Anthony Towns',2016:'Ben Simmons',2017:'Markelle Fultz',2018:'Deandre Ayton',2019:'Zion Williamson',2020:'Anthony Edwards',2021:'Cade Cunningham',2022:'Paolo Banchero',2023:'Victor Wembanyama',2024:'Zaccharie Risacher',2025:'Cooper Flagg'};
const vals=o=>[...new Set(Object.values(o))];
for(const[y,t]of Object.entries(CHAMPS))BANK.push({d:y>=2015?1:y>=1995?2:3,q:'Which team won the '+y+' NBA championship?',a:'The '+t,pool:vals(CHAMPS).map(x=>'The '+x)});
for(const[y,p]of Object.entries(FMVP))BANK.push({d:y>=2015?2:3,q:'Who was the '+y+' NBA Finals MVP?',a:p,pool:vals(FMVP)});
for(const[y,p]of Object.entries(MVP))BANK.push({d:y>=2014?2:3,q:'Who won the NBA MVP award for the '+(y-1)+'–'+String(y).slice(2)+' season?',a:p,pool:vals(MVP)});
for(const[y,p]of Object.entries(PICK1))BANK.push({d:y>=2019?2:3,q:'Who was the No. 1 pick in the '+y+' NBA Draft?',a:p,pool:vals(PICK1)});
[['Raptors',2019],['Mavericks',2011],['Cavaliers',2016],['Nuggets',2023],['Heat',2006]].forEach(([t,y])=>BANK.push({d:2,q:'In which year did the '+t+' win their first NBA title?',a:String(y),pool:[y-3,y-2,y-1,y+1,y+2,y+3].map(String)}));
/* colleges, jersey numbers, coaches, terms, WNBA, Olympics */
const COLLEGE=[[0,'Michael Jordan','North Carolina'],[0,'Zion Williamson','Duke'],[0,'Stephen Curry','Davidson'],[1,'Kareem Abdul-Jabbar','UCLA'],[1,'Larry Bird','Indiana State'],[1,'Magic Johnson','Michigan State'],[1,'Kevin Durant','Texas'],[1,"Shaquille O'Neal",'LSU'],[1,'Tim Duncan','Wake Forest'],[1,'Allen Iverson','Georgetown'],[1,'Patrick Ewing','Georgetown'],[1,'Kyrie Irving','Duke'],[1,'Jayson Tatum','Duke'],[1,'Anthony Davis','Kentucky'],[1,'Devin Booker','Kentucky'],[1,'Russell Westbrook','UCLA'],[1,'Carmelo Anthony','Syracuse'],[1,'Ja Morant','Murray State'],[1,'Cooper Flagg','Duke'],[1,'Draymond Green','Michigan State'],[2,'Hakeem Olajuwon','Houston'],[2,'Bill Russell','San Francisco'],[2,'Jerry West','West Virginia'],[2,'Kawhi Leonard','San Diego State'],[2,'Karl-Anthony Towns','Kentucky'],[2,'Damian Lillard','Weber State'],[2,'Dwyane Wade','Marquette'],[2,'Paul Pierce','Kansas'],[2,'Joel Embiid','Kansas'],[2,'Charles Barkley','Auburn'],[2,'John Stockton','Gonzaga'],[2,'Reggie Miller','UCLA'],[2,'Grant Hill','Duke'],[2,'Klay Thompson','Washington State'],[2,'Chris Paul','Wake Forest'],[2,'James Harden','Arizona State'],[2,'Ray Allen','UConn'],[2,'Kemba Walker','UConn'],[2,'Jalen Brunson','Villanova'],[2,'Trae Young','Oklahoma'],[2,'Anthony Edwards','Georgia'],[2,'Paolo Banchero','Duke'],[2,'Cade Cunningham','Oklahoma State'],[3,'Scottie Pippen','Central Arkansas'],[3,'Dennis Rodman','Southeastern Oklahoma State'],[3,'Karl Malone','Louisiana Tech'],[3,'Kevin Love','UCLA']];
COLLEGE.forEach(([d,p,c])=>{BANK.push({d,q:'Which college did '+p+' play for?',a:c,pool:col(COLLEGE,2)});BANK.push({d:Math.min(3,d+1),q:'Which of these players went to '+c+'?',a:p,pool:COLLEGE.filter(x=>x[2]!==c).map(x=>x[1])})});
const JERSEY=[[0,'Stephen Curry','30'],[0,'Victor Wembanyama','1'],[1,'Larry Bird','33'],[1,'Magic Johnson','32'],[1,'Tim Duncan','21'],[1,'Dirk Nowitzki','41'],[1,'Giannis Antetokounmpo','34'],[1,'Nikola Jokić','15'],[1,'Luka Dončić','77'],[1,'Kevin Durant','35'],[1,'Allen Iverson','3'],[1,'Dwyane Wade','3'],[2,'Bill Russell','6'],[2,'Wilt Chamberlain','13'],[2,'Hakeem Olajuwon','34'],[2,'John Stockton','12'],[2,'Karl Malone','32'],[2,'Reggie Miller','31'],[2,'Scottie Pippen','33'],[2,'Patrick Ewing','33'],[2,'Kareem Abdul-Jabbar','33'],[2,'Russell Westbrook','0'],[2,'Kawhi Leonard','2'],[2,'Joel Embiid','21'],[2,'Paul Pierce','34'],[2,'Jayson Tatum','0'],[2,'Ja Morant','12'],[3,'Kevin McHale','32'],[3,'Charles Barkley','34']];
JERSEY.forEach(([d,p,n])=>BANK.push({d,q:'Which jersey number is '+p+' best known for wearing?',a:n,pool:['0','1','2','3','6','7','8','11','12','13','15','21','23','24','30','31','32','33','34','35','41','77']}));
const COACH={1980:'Paul Westhead',1981:'Bill Fitch',1982:'Pat Riley',1983:'Billy Cunningham',1984:'K.C. Jones',1985:'Pat Riley',1986:'K.C. Jones',1987:'Pat Riley',1988:'Pat Riley',1989:'Chuck Daly',1990:'Chuck Daly',1991:'Phil Jackson',1992:'Phil Jackson',1993:'Phil Jackson',1994:'Rudy Tomjanovich',1995:'Rudy Tomjanovich',1996:'Phil Jackson',1997:'Phil Jackson',1998:'Phil Jackson',1999:'Gregg Popovich',2000:'Phil Jackson',2001:'Phil Jackson',2002:'Phil Jackson',2003:'Gregg Popovich',2004:'Larry Brown',2005:'Gregg Popovich',2006:'Pat Riley',2007:'Gregg Popovich',2008:'Doc Rivers',2009:'Phil Jackson',2010:'Phil Jackson',2011:'Rick Carlisle',2012:'Erik Spoelstra',2013:'Erik Spoelstra',2014:'Gregg Popovich',2015:'Steve Kerr',2016:'Tyronn Lue',2017:'Steve Kerr',2018:'Steve Kerr',2019:'Nick Nurse',2020:'Frank Vogel',2021:'Mike Budenholzer',2022:'Steve Kerr',2023:'Michael Malone',2024:'Joe Mazzulla',2025:'Mark Daigneault'};
for(const[y,c]of Object.entries(COACH))BANK.push({d:y>=2015?2:3,q:'Who coached the '+y+' champion '+CHAMPS[y]+'?',a:c,pool:vals(COACH)});
[[1,'Which coach led the Warriors to four titles from 2015 to 2022?','Steve Kerr'],[1,'Which coach won five titles with the Spurs?','Gregg Popovich'],[1,'Which coach has won the most NBA titles (11)?','Phil Jackson'],[2,'Which coach led the Heat to back-to-back titles in 2012 and 2013?','Erik Spoelstra'],[2,'Which coach led the "Bad Boys" Pistons to titles in 1989 and 1990?','Chuck Daly'],[2,'Which coach led "Showtime" Lakers teams to four titles in the 1980s?','Pat Riley']].forEach(([d,q,a])=>BANK.push({d,q,a,pool:vals(COACH)}));
const TERMS=[[0,'A pass that bounces once on the floor before reaching a teammate','Bounce pass'],[0,'Racing up the court to score before the defense sets up','Fast break'],[0,'A shot made just as time runs out','Buzzer beater'],[0,'Bouncing the ball while moving','Dribbling'],[0,'Losing the ball to the other team without taking a shot','Turnover'],[0,'A dribble move switching the ball quickly from one hand to the other','Crossover'],[0,'The jump ball at the very start of a game','Tip-off'],[1,'A shot that hits the backboard first and then goes in','Bank shot'],[1,'A shot taken while jumping backwards, away from the defender','Fadeaway'],[1,'Getting between an opponent and the basket to grab a rebound','Box out'],[1,'A two-step move where the player steps one way, then the other, toward the basket','Euro step'],[1,'Defending the whole length of the court to pressure the ball','Full-court press'],[1,'The best player who usually comes off the bench','Sixth man'],[1,'Dunking over a defender in spectacular style','Posterize'],[1,'A one-handed shot thrown in a sweeping arc, often by centers','Hook shot'],[1,'A soft shot lofted high over taller defenders in the lane','Floater'],[2,'A foul with unnecessary or excessive contact','Flagrant foul'],[2,'A foul for unsportsmanlike behavior, not contact','Technical foul'],[2,'Bringing the ball back over half court after crossing it','Backcourt violation'],[2,'A quick pass to start a fast break after a rebound','Outlet pass'],[2,'Passing to a teammate and cutting straight to the basket for a return pass','Give and go'],[3,'Defending one player man-to-man while the other four play zone','Box-and-one'],[3,'Purposely fouling a poor free-throw shooter','Hack-a-Shaq']];
TERMS.forEach(([d,def,t])=>{BANK.push({d,q:'What is the name for this? '+def+'.',a:t,pool:col(TERMS,2)});BANK.push({d:Math.min(3,d+1),q:'What does "'+t+'" mean?',a:def,pool:col(TERMS,1)})});
const MORE=[[0,'Which WNBA team drafted Caitlin Clark in 2024?','Indiana Fever','Chicago Sky','Las Vegas Aces','Seattle Storm'],[1,'Which college did Caitlin Clark play for?','Iowa','UConn','South Carolina','LSU'],[1,"Which college did A'ja Wilson play for?",'South Carolina','Tennessee','Baylor','UConn'],[1,"Which WNBA team did A'ja Wilson win titles with?",'Las Vegas Aces','New York Liberty','Phoenix Mercury','Minnesota Lynx'],[1,'Which WNBA team did Sue Bird play her whole career for?','Seattle Storm','Phoenix Mercury','Connecticut Sun','Los Angeles Sparks'],[1,'Which WNBA team did Diana Taurasi play her whole career for?','Phoenix Mercury','Seattle Storm','Minnesota Lynx','Chicago Sky'],[1,'Which college did Sue Bird and Diana Taurasi both attend?','UConn','Tennessee','Stanford','Notre Dame'],[2,'Who was the first player to dunk in a WNBA game?','Lisa Leslie','Candace Parker','Brittney Griner','Sheryl Swoopes'],[2,'Which college did Candace Parker play for?','Tennessee','UConn','Baylor','Stanford'],[2,'Which college did Angel Reese play for?','LSU','Iowa','South Carolina','Stanford'],[2,'Who was the No. 1 pick in the 2025 WNBA Draft?','Paige Bueckers','Caitlin Clark','Angel Reese','Cameron Brink'],[1,'Which country won gold in men\'s basketball at the 2024 Paris Olympics?','USA','France','Serbia','Germany'],[1,'Which country won the men\'s basketball gold at the 2004 Athens Olympics?','Argentina','USA','Italy','Lithuania'],[2,'Which country won the 2023 FIBA Basketball World Cup?','Germany','Serbia','USA','Canada'],[2,'Which country won the 2019 FIBA Basketball World Cup?','Spain','Argentina','France','USA'],[1,'The 2008 USA Olympic team that won gold in Beijing was nicknamed the…','Redeem Team','Dream Team','Fab Five','Big Three'],[2,'Which country hosted the 2024 Olympic basketball tournament?','France','Japan','USA','Italy'],[0,'Which country invented basketball?','USA','Canada','England','France'],[1,'James Naismith was born in which country?','Canada','USA','Scotland','England'],[0,'How many points is a made layup worth?','2','1','3','4'],[0,'Which team usually gets the ball after a made basket?','The team that was scored on','The team that scored','Whoever grabs it','The home team'],[0,'How many referees work an NBA game?','3','2','4','1'],[1,'How long is halftime in an NBA game?','15 minutes','10 minutes','20 minutes','5 minutes'],[1,'How many timeouts does each NBA team get per game?','7','5','6','10'],[2,'How many players are on an NBA team\'s active roster for a game, at most?','13','12','15','10'],[2,'How wide is an NBA court?','50 feet','45 feet','60 feet','40 feet'],[2,'How wide is the NBA lane (the paint)?','16 feet','12 feet','18 feet','14 feet'],[3,'What is the diameter of a basketball rim?','18 inches','16 inches','20 inches','24 inches'],[3,'How big is an NBA backboard?','6 ft × 3.5 ft','5 ft × 3 ft','7 ft × 4 ft','6 ft × 4 ft']];
MORE.forEach(t=>BANK.push({d:t[0],q:t[1],a:t[2],w:t.slice(3)}));
/* deep cuts: obscure history, [difficulty, question, right, wrong, wrong, wrong] */
const DEEP=[
[0,'In which town did Wilt Chamberlain score 100 points in 1962?','Hershey, Pennsylvania','Philadelphia','New York City','Boston'],
[0,'Which team did Cleveland beat after trailing 3–1 in the 2016 Finals?','Golden State Warriors','San Antonio Spurs','Boston Celtics','Oklahoma City Thunder'],
[0,'Which minor league baseball team did Michael Jordan play for in 1994?','Birmingham Barons','Durham Bulls','Chicago White Sox','Toledo Mud Hens'],
[0,'What was Kareem Abdul-Jabbar’s name when he entered the NBA?','Lew Alcindor','Cassius Clay','Lloyd Free','Walter Jones'],
[0,'Ron Artest changed his name in 2011 to…','Metta World Peace','World B. Free','Ron World Peace','Big Ron Peace'],
[0,'Against which team did Kobe Bryant score 81 points?','Toronto Raptors','Phoenix Suns','New York Knicks','Dallas Mavericks'],
[0,'Devin Booker scored 70 points at age 20 against which team?','Boston Celtics','Los Angeles Lakers','Utah Jazz','Golden State Warriors'],
[0,'How tall was Muggsy Bogues, the shortest player in NBA history?','5 ft 3 in','5 ft 7 in','5 ft 5 in','5 ft 9 in'],
[0,'Which number did Michael Jordan wear when he first came back from baseball in 1995?','45','12','9','33'],
[0,'The famous 1989 “The Shot” by Jordan was hit over which Cavaliers player?','Craig Ehlo','Mark Price','Brad Daugherty','Larry Nance'],
[1,'Who won the very first NBA Three-Point Contest in 1986?','Larry Bird','Craig Hodges','Dale Ellis','Reggie Miller'],
[1,'Who won the first NBA Slam Dunk Contest, in 1984?','Larry Nance','Julius Erving','Dominique Wilkins','Michael Jordan'],
[1,'Which 5 ft 7 in guard won the 1986 Slam Dunk Contest?','Spud Webb','Muggsy Bogues','Nate Robinson','Earl Boykins'],
[1,'Klay Thompson holds the record for points in one quarter. How many?','37','33','41','29'],
[1,'Who holds the record for assists in one game, with 30?','Scott Skiles','John Stockton','Magic Johnson','Isiah Thomas'],
[1,'What is the record for rebounds in one game, set by Wilt Chamberlain?','55','45','62','51'],
[1,'The 1971–72 Lakers hold the longest winning streak. How many games?','33','27','24','30'],
[1,'What was the 1972–73 Philadelphia 76ers’ record, one of the worst ever?','9–73','11–71','15–67','7–75'],
[1,'Which franchise moved to Oklahoma City in 2008 and became the Thunder?','Seattle SuperSonics','Vancouver Grizzlies','New Jersey Nets','Charlotte Bobcats'],
[1,'In which city did the Grizzlies begin before moving to Memphis?','Vancouver','Seattle','Kansas City','Buffalo'],
[1,'Before Utah, where did the Jazz play?','New Orleans','Kansas City','Memphis','St. Louis'],
[1,'The 2004 “Malice at the Palace” brawl was between the Pistons and which team?','Indiana Pacers','New York Knicks','Chicago Bulls','Boston Celtics'],
[2,'Who scored the first basket in BAA/NBA history, in 1946?','Ossie Schectman','George Mikan','Bob Cousy','Joe Fulks'],
[2,'Which team owner pushed for the 24-second shot clock in 1954?','Danny Biasone','Red Auerbach','Maurice Podoloff','Eddie Gottlieb'],
[2,'What was the final score of the lowest-scoring NBA game, in 1950?','19–18','24–22','31–29','15–14'],
[2,'Who is the only player to win Finals MVP on the losing team?','Jerry West','Elgin Baylor','Wilt Chamberlain','Bill Russell'],
[2,'Kevin Garnett went straight from high school to the NBA in 1995. How long since the last player had done it?','20 years','5 years','10 years','2 years'],
[2,'Who holds the official record for blocks in one game, with 17?','Elmore Smith','Manute Bol','Mark Eaton',"Shaquille O'Neal"],
[2,'Who won the first Sixth Man of the Year award, in 1983?','Bobby Jones','Kevin McHale','Bill Walton','Vinnie Johnson'],
[2,'What was the championship trophy called before it was renamed for Larry O’Brien?','Walter A. Brown Trophy','Naismith Cup','Podoloff Trophy','Bill Russell Trophy'],
[2,'Who won the first NBA MVP award, in 1956?','Bob Pettit','Bob Cousy','George Mikan','Bill Russell'],
[2,'Besides Wilt Chamberlain, who won Rookie of the Year and MVP in the same season?','Wes Unseld','Kareem Abdul-Jabbar','Larry Bird','Oscar Robertson'],
[2,'Who was the first player to have a 50-40-90 shooting season?','Larry Bird','Reggie Miller','Mark Price','Steve Nash'],
[2,'In which season did Oscar Robertson average a triple-double?','1961–62','1965–66','1959–60','1970–71'],
[2,'How many championships did Sam Jones win, second only to Bill Russell?','10','8','9','7'],
[2,'How many championships did Robert Horry win as a player?','7','5','6','8'],
[2,'Derek Fisher beat the Spurs in the 2004 playoffs with how much time left?','0.4 seconds','1.2 seconds','0.1 seconds','2.0 seconds'],
[2,'Tim Duncan grew up on St. Croix training for which sport first?','Swimming','Soccer','Track','Baseball'],
[3,'Which teams played the first BAA (now NBA) game in 1946?','Knicks and Toronto Huskies','Celtics and Knicks','Lakers and Royals','Warriors and Bombers'],
[3,'The Spurs began in the ABA under which name?','Dallas Chaparrals','Texas Rangers','Houston Mavericks','Denver Rockets'],
[3,'In which city was the Kings franchise founded?','Rochester','Cincinnati','Kansas City','Omaha'],
[3,'Who was the first foreign-born player taken No. 1 in the draft, in 1978?','Mychal Thompson','Hakeem Olajuwon','Yao Ming','Patrick Ewing'],
[3,'Which rule change was made largely because of George Mikan?','A wider foul lane','The three-point line','The shot clock','The backcourt rule'],
[3,'Who shares the record for steals in a game (11) with Larry Kenon?','Kendall Gill','Alvin Robertson','Chris Paul','Gary Payton'],
[3,'Who designed the NBA logo in 1969?','Alan Siegel','Jerry West','Tinker Hatfield','Paul Rand'],
[3,'The 2011–12 Charlotte Bobcats had the worst winning percentage ever. Their record?','7–59','9–73','10–56','12–70'],
[3,'Isiah Thomas scored how many points in one quarter of the 1988 Finals on a sprained ankle?','25','19','31','22'],
[3,'In what year was Jordan’s No. 23 jersey stolen, so he wore No. 12 for one game?','1990','1987','1993','1998'],
[3,'Steve Nash grew up in Canada, but in which country was he born?','South Africa','England','Australia','New Zealand'],
[3,'Kyrie Irving was born in which city?','Melbourne, Australia','West Orange, New Jersey','Toronto, Canada','Brooklyn, New York'],
[3,'Tony Parker was born in which country?','Belgium','France','Switzerland','Netherlands']];
/* the old deep-cut questions now live in the Trivia Quiz */
DEEP.forEach(t=>BANK.push({d:Math.min(3,t[0]+1),q:t[1],a:t[2],w:t.slice(3)}));
const wrongs=b=>b.w||shuf(b.pool.filter(x=>x!==b.a)).slice(0,3);
const qid=s=>{let h=0;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return(h>>>0).toString(36)};

