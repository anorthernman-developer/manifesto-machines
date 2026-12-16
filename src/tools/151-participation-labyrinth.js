/*META
{"title": "Participation Labyrinth", "deep": true, "category": "art manifesto", "date": "2026-12-16",
"interaction": "Tilting a marble labyrinth (lean the board, roll the balls), with optional device tilt: a labyrinth of four coloured rooms fills a teletext page, and marbles roll through it as you tilt the board. Press anywhere on the board and lean towards where you press (or use the arrow keys, or allow the tilt sensor on a phone or tablet): the marbles roll that way, and every wall they hit plays that room's sound, pitched by where it hits and loud as the impact. Light boxes play as the marbles roll over them, doorways between rooms change the chord, and with PLAY each marble also sings on the beat while the board slowly turns by itself, like a visitor walking round the work.",
"interaction_family": "Tilting a marble labyrinth",
"kicker": "ART MANIFESTO · GROUPE DE RECHERCHE D'ART VISUEL (GRAV), PARIS, 1960 TO 1968: THE VIEWER PLAYS THE WORK",
"bpm": 112,
"idea": "The Groupe de Recherche d'Art Visuel (GRAV) was a Paris collective of artists who, from 1960, signed their work together and published tracts such as 'Enough mystifications' (1961) and 'Stop art' (1965). They argued against the cult of the unique artist and the precious, untouchable art object, and for works that move, change and need the active participation of the viewer. Their Labyrinth (1963) led visitors through a sequence of rooms with moving light, unstable floors and things to push and walk through. Participation Labyrinth turns the visitor into the player: a labyrinth of rooms that you tilt, where the marbles do the walking and every collision is a sound.",
"controls": "8 slots (the marbles' pulse, the four rooms' walls, the light boxes, the doorway chord and the rolling hum); number of marbles (1 to 4), gravity (how strongly a tilt pulls), bounce, friction, whether the board levels itself when you let go, how open the labyrinth is (more or fewer walls), number of light boxes and how long they take to relight; PLAY: the board turning by itself and the marbles' pulse on the beat; tempo, key and scale; tilt sensor sensitivity; levels; a full-screen teletext VJ view.",
"how": "A labyrinth fills a teletext page: four rooms in red, green, yellow and cyan, with flashing yellow light boxes scattered through them, and white marbles. Press anywhere on the board and the board leans towards where you are pressing, so the marbles roll that way; let go and it slowly levels (or stays tilted, if you choose). The arrow keys tilt it too, and on a phone or tablet USE TILT (optional) lets you tilt the device itself. Every time a marble hits a wall it plays that room's slot (slots 2 to 5): the pitch comes from where along the wall it hits, the loudness from how hard. Rolling over a light box plays slot 6 and switches the box off until it relights. Rolling through a doorway into another room plays the doorway chord (slot 7) and changes the harmony for all the rooms. PLAY turns the board slowly by itself, as if a visitor were walking round it, and every marble sings on the beat (slot 1) at the pitch of the row it is in. The coloured bar at the bottom works like teletext Fastext buttons: red makes a new labyrinth, green adds a marble, yellow relights every light box, cyan levels the board (keys N, M, Y and L). Settings (G) hold the physics, the labyrinth and the transport; the deck (D) holds your sounds with the S and E trim handles; F is the full-screen view.",
"play": "Tilting a marble maze is participation in its plainest form: nothing happens until you act, but you do not control every detail, because the marbles have their own momentum and the walls decide where they go. That matches the group's idea of art as a situation that the visitor completes, with movement and instability built in, rather than a fixed object made by one author. Several marbles at once make the labyrinth a shared, unpredictable piece, and a phone's tilt sensor makes the whole body part of the gesture.",
"fonts": "family=VT323",
"try": ["Load four short percussive sounds of your own into slots 2 to 5, one per room (a knock on a table, a pan lid, a glass, a key on a radiator), and trim each with the S and E handles. Tilt hard into a corner and back: each room now rattles with your own objects, pitched by where the marbles strike.", "Load a sung or played note into slot 1 (the pulse) and a sustained chord into slot 7 (the doorway chord), add three marbles with the green button, set gravity low and press PLAY: the marbles drift through the rooms singing, and every doorway they pass changes the harmony.", "Open the page on a phone or tablet, allow USE TILT and pass it round: everyone who holds it plays the work differently, which is the point. Record the result with REC and load it back into slot 7 as a new doorway chord."],
"manifesto": {"name": "Groupe de Recherche d'Art Visuel (GRAV), Paris: 'Enough mystifications' (1961), the Labyrinth (1963), 'Stop art' (1965) and a day of participation in the street (1966)", "short": "GRAV: the viewer plays the work", "author": "Inspired by the Groupe de Recherche d'Art Visuel (GRAV), a Paris artists' collective active from 1960 to 1968", "year": "1960 to 1968", "where": "Paris",
"ideas": ["In our words: the group wanted to end the myth of the unique artist of genius; members researched together, as a team, and often signed collectively.", "In our words: they rejected the art object as a precious, untouchable thing for collectors, and wanted works that are unstable, moving and changing, made with light, motion and simple industrial materials.", "In our words: the viewer should stop being a passive spectator and become a participant, who moves, touches, pushes and walks through the work, and so completes it.", "In our words: their Labyrinth was a route through rooms, each a different situation of moving light, changing images and unstable surfaces, which visitors experienced with their bodies rather than only their eyes.", "In our words: they took participation out of the gallery and into the street, offering passers-by objects and situations to play with for a day."],
"quotes": [],
"system": "The labyrinth is a grid of 19 by 9 cells generated by a random depth-first walk (so every cell can be reached) with extra walls removed according to HOW OPEN; the four quadrants are the four rooms. Each marble has a position, a velocity and a radius; every frame the tilt (from the pointer, the arrow keys, the device sensor or, with PLAY, a slow circular turn) accelerates it by GRAVITY, friction slows it, and movement is checked cell by cell in small sub-steps. A wall between the marble's cell and the next stops it and bounces it back (BOUNCE); the hit plays the room's slot at a scale degree taken from the row (for walls across the board) or the column (for walls along it), plus the current harmony, with loudness from the impact speed. Light boxes play slot 6 at their column's degree and relight after RELIGHT seconds. Crossing from one room into another plays the doorway chord and moves the harmony to that room's degree (one, four, five or six). With PLAY, every marble plays slot 1 on each beat (or half beat) at its row's degree. A rolling hum follows the marbles' total speed.",
"dubious": "The group made many kinds of work, and its tracts were written in French; everything here is our own summary, not a translation. Their Labyrinth did not contain a marble maze; the tilting board is this tool's way of making the visitor the player."},
"design": {"name": "Teletext (broadcast text pages, such as Ceefax and ORACLE in the UK): a 40 by 25 character page in eight colours on black, with block mosaic graphics, double-height headings, flashing text and the four coloured Fastext links along the bottom", "short": "Teletext pages", "who": "Broadcast engineers and teletext page editors and artists", "era": "1974 to 2012 in the UK; a revival of teletext art since the 2010s",
"hallmarks": ["A strict 40 by 25 character grid in eight colours (black, red, green, yellow, blue, magenta, cyan, white); here the whole page, including the labyrinth, is laid out on that grid with those colours only.", "Chunky mosaic graphics built from two by three blocks per character, and flashing text; here the labyrinth walls are drawn in mosaic blocks and the light boxes flash.", "A page header with the page number and a live clock, double-height headings on coloured bands and four coloured Fastext labels along the bottom; here they are all present, and the Fastext labels are working buttons."],
"works": ["Look up archived Ceefax and ORACLE teletext pages from the 1980s and 1990s", "Search for the history of the Fastext coloured-button system on teletext", "Look up contemporary teletext art projects and festivals that make new pages on real teletext systems"]}}
*/
/*CSS
:root{--bg:#000;--fg:#fff;--acc:#ff0000;--bar-bg:#000;--bar-fg:#ffff00;--bar-font:'VT323',monospace;--learn-font:'VT323',monospace;--learn-bg:#000;--learn-fg:#fff;--deck-bg:#000;--deck-fg:#fff}
#view{position:absolute;inset:0;overflow:hidden;background:#000}#cv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:move}
#hint{position:absolute;left:50%;top:88.5%;transform:translateX(-50%);background:#0000ff;color:#ffff00;font:24px 'VT323',monospace;padding:2px 14px;pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear,#tilt{position:absolute;top:12.3%;z-index:21;font:20px 'VT323',monospace;background:#000;color:#00ffff;border:0;padding:0 8px;cursor:pointer}#gear{left:1%}#tilt{left:16%}#tilt.on{background:#00ffff;color:#000}
#side{position:absolute;left:0;top:0;bottom:0;width:340px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:56px 14px 14px;background:#000;border-right:4px solid #00ffff;font:19px 'VT323',monospace;color:#fff}#side.open{transform:none}
#side h3{font:24px 'VT323',monospace;color:#000;background:#ffff00;margin:14px 0 4px;padding:0 6px;font-weight:400}
#side .mmx-ctl{grid-template-columns:140px 1fr 44px;font:17px 'VT323',monospace}#side .mmx-ctl select{grid-column:2/4;min-width:0;background:#000;color:#fff}
#mm-learn-dlg{font-size:19px}#mm-learn-dlg h2{font:400 34px/1.05 'VT323',monospace;color:#ffff00}#mm-learn-dlg .mm-l-k{color:#00ffff}
#mmx-deck select,#mmx-deck input[type=text]{background:#000;color:#fff}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side,body.mmx-vj #tilt{display:none}
#mm-toast{top:70px;bottom:auto;left:auto;right:30px;transform:none;background:#ffff00;color:#000;font:20px 'VT323',monospace}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Participation Labyrinth: a teletext labyrinth of four coloured rooms; press on the board to tilt it towards you and the marbles roll; every wall they hit plays a sound"></canvas>
<div id="hint">Press and hold on the board: it tilts that way and the marbles roll</div><button id="gear" title="G: settings">SETTINGS</button><button id="tilt" title="Optional: tilt a phone or tablet to tilt the board. Read in this browser only">USE TILT (OPTIONAL)</button></div>
<div id="side"><h3>PHYSICS</h3><div id="c0"></div><h3>THE LABYRINTH</h3><div id="c1"></div><h3>PLAY, TEMPO, KEY</h3><div id="c2"></div><h3>LEVELS</h3><div id="c3"></div></div>
*/
const TAU=Math.PI*2,R=Math.random,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const TT={k:'#000000',r:'#ff0000',g:'#00ff00',y:'#ffff00',b:'#0000ff',m:'#ff00ff',c:'#00ffff',w:'#ffffff'};
const ROOMC=[TT.r,TT.g,TT.y,TT.c],ROOMN=['RED','GREEN','YELLOW','CYAN'],ROOMDEG=[0,3,4,5];
const st=MMX.bind({balls:2,gravity:1,bounce:0.55,friction:0.6,autoLevel:true,open:0.25,lamps:10,relight:6,autoTurn:0.5,pulse:true,pulseDiv:1,tempo:112,key:7,scale:'minpent',tiltSens:1,pulseLv:0.7,wallLv:0.9,lampLv:0.7,doorLv:0.6,rollLv:0.4,lv:0.95});
const C=19,RW=9;
let cv,G,N={},touched=false,wallE=[],wallS=[],balls=[],lamps=[],tilt={x:0,y:0},target=null,keyTilt={x:0,y:0},dev=null,harm=0,level=0,lastFrame=0,hits=0,lampHits=0,doors=0,turnA=0,flashT=0,seed=0;
function side(on){const s=MM.$('#side');s.classList.toggle('open',on??!s.classList.contains('open'));}
function touch(){if(!touched){touched=true;MM.$('#hint').classList.add('gone');}}
function beat(){return 60/MM.bpm;}
function semis(d){return MM.deg(d,st.scale,st.key)-(st.key>5?12:0);}
function room(cx,cy){return(cx<C/2?0:1)+(cy<RW/2?0:2);}
/* ---------- the labyrinth ---------- */
function makeMaze(){wallE=Array.from({length:C},()=>Array(RW).fill(true));wallS=Array.from({length:C},()=>Array(RW).fill(true));const seen=Array.from({length:C},()=>Array(RW).fill(false));
  const stack=[[0,0]];seen[0][0]=true;while(stack.length){const [x,y]=stack[stack.length-1];const nb=[[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>[x+dx,y+dy,dx,dy]).filter(([a,b])=>a>=0&&b>=0&&a<C&&b<RW&&!seen[a][b]);
    if(!nb.length){stack.pop();continue;}const [a,b,dx,dy]=nb[Math.floor(R()*nb.length)];if(dx===1)wallE[x][y]=false;if(dx===-1)wallE[a][b]=false;if(dy===1)wallS[x][y]=false;if(dy===-1)wallS[a][b]=false;seen[a][b]=true;stack.push([a,b]);}
  for(let x=0;x<C;x++)for(let y=0;y<RW;y++){if(x<C-1&&R()<st.open)wallE[x][y]=false;if(y<RW-1&&R()<st.open)wallS[x][y]=false;}
  placeLamps();}
function placeLamps(){lamps=[];const n=Math.round(st.lamps);for(let k=0;k<n;k++)lamps.push({x:Math.floor(R()*C)+0.5,y:Math.floor(R()*RW)+0.5,on:true,off:0});}
function addBall(x,y){if(balls.length>=4)return false;balls.push({x:x??0.5+balls.length*0.6,y:y??0.5,vx:0,vy:0,r:0.26,lastHit:0,room:room(Math.floor(x??0.5),Math.floor(y??0.5)),cx:0,cy:0});return true;}
function setBalls(n){n=clamp(Math.round(n),1,4);while(balls.length<n)addBall(0.5+R()*1.5,0.5+R()*1.5);balls.length=n;}
function wallBetween(x,y,dx,dy){if(dx===1)return x>=C-1||wallE[x][y];if(dx===-1)return x<=0||wallE[x-1][y];if(dy===1)return y>=RW-1||wallS[x][y];return y<=0||wallS[x][y-1];}
/* ---------- physics ---------- */
function hitSound(b,deg,sp,rm){const now=performance.now()/1000;if(now-b.lastHit<0.04||sp<0.35)return;b.lastHit=now;hits++;
  MMX.fire(1+rm,MM.now+0.005,{semis:semis(deg+ROOMDEG[harm]),gain:st.wallLv*st.lv*clamp(sp/5,0.15,1.2),maxDur:0.6,dest:N.mix,dly:rm===2?0.35:0,pan:clamp((b.x/C-0.5)*1.4,-0.9,0.9)});flashT=0.15;}
function physics(dt){const ax=tilt.x*st.gravity*14,ay=tilt.y*st.gravity*14,sub=4,h=dt/sub;let speedSum=0;
  for(const b of balls){for(let s=0;s<sub;s++){b.vx+=ax*h;b.vy+=ay*h;const fr=Math.exp(-st.friction*h);b.vx*=fr;b.vy*=fr;b.vx=clamp(b.vx,-30,30);b.vy=clamp(b.vy,-30,30);
    const cx=clamp(Math.floor(b.x),0,C-1),cy=clamp(Math.floor(b.y),0,RW-1);
    let nx=b.x+b.vx*h;if(b.vx>0&&nx+b.r>cx+1&&wallBetween(cx,cy,1,0)){nx=cx+1-b.r;hitSound(b,cy,Math.abs(b.vx),room(cx,cy));b.vx=-b.vx*st.bounce;}else if(b.vx<0&&nx-b.r<cx&&wallBetween(cx,cy,-1,0)){nx=cx+b.r;hitSound(b,cy,Math.abs(b.vx),room(cx,cy));b.vx=-b.vx*st.bounce;}b.x=clamp(nx,b.r,C-b.r);
    const cx2=clamp(Math.floor(b.x),0,C-1);let ny=b.y+b.vy*h;if(b.vy>0&&ny+b.r>cy+1&&wallBetween(cx2,cy,0,1)){ny=cy+1-b.r;hitSound(b,cx2,Math.abs(b.vy),room(cx2,cy));b.vy=-b.vy*st.bounce;}else if(b.vy<0&&ny-b.r<cy&&wallBetween(cx2,cy,0,-1)){ny=cy+b.r;hitSound(b,cx2,Math.abs(b.vy),room(cx2,cy));b.vy=-b.vy*st.bounce;}b.y=clamp(ny,b.r,RW-b.r);}
    const rm=room(Math.floor(b.x),Math.floor(b.y));if(rm!==b.room){b.room=rm;harm=rm;doors++;MMX.fire(6,MM.now+0.01,{semis:semis(ROOMDEG[rm]),gain:st.doorLv*st.lv,maxDur:beat()*3,dest:N.mix,rev:0.3});}
    lamps.forEach((l,k)=>{if(l.on&&Math.hypot(l.x-b.x,l.y-b.y)<0.45){l.on=false;l.off=0;lampHits++;MMX.fire(5,MM.now+0.005,{semis:semis(Math.floor(l.x)+ROOMDEG[harm])+12,gain:st.lampLv*st.lv,maxDur:0.8,dest:N.mix,rev:0.2,dly:0.2});}});
    speedSum+=Math.hypot(b.vx,b.vy);}
  lamps.forEach(l=>{if(!l.on){l.off+=dt;if(l.off>st.relight)l.on=true;}});
  if(N.rg)N.rg.gain.setTargetAtTime(clamp(speedSum/40,0,0.6)*st.rollLv*st.lv*0.3,MM.now,0.05);}
function step(i,t,sd){const per=Math.max(1,Math.round(4/st.pulseDiv));if(!st.pulse||i%per)return;
  balls.forEach((b,k)=>MMX.fire(0,t+k*0.01,{semis:semis(Math.floor(RW-1-b.y)+ROOMDEG[harm])+(k%2?12:0),gain:st.pulseLv*st.lv*(k?0.7:1),maxDur:sd*per*0.9,dest:N.mix,pan:clamp((b.x/C-0.5),-0.8,0.8)}));}
/* ---------- tilt from the pointer, the keys, the sensor and the turning board ---------- */
function geom(){const W=cv.w,H=cv.h,cw=W/40,ch=H/25,bx=cw*1,by=ch*4,bw=cw*38,bh=ch*18;return{W,H,cw,ch,bx,by,bw,bh,sx:bw/C,sy:bh/RW};}
function hit(x,y,ph){if(!G)return;touch();
  if(ph==='down'){const fy=G.ch*24;if(y>=fy){const k=Math.floor(x/(G.W/4));fast(k);return;}target={x,y};return;}
  if(ph==='move'&&target){target={x,y};return;}if(ph==='up')target=null;}
function fast(k){touch();MM.ensure();if(k===0){makeMaze();MM.toast('A new labyrinth');}else if(k===1){if(addBall(0.5+R()*2,0.5+R()*2))MM.toast(`Marble ${balls.length} added`);else MM.toast('Four marbles is the most');st.balls=balls.length;MMX.refresh();}
  else if(k===2){lamps.forEach(l=>l.on=true);MM.toast('Every light box is lit');}else{tilt={x:0,y:0};keyTilt={x:0,y:0};balls.forEach(b=>{b.vx*=0.2;b.vy*=0.2;});MM.toast('The board is level');}}
function updateTilt(dt){let tx=0,ty=0,src=false;
  if(target){tx=clamp((target.x-(G.bx+G.bw/2))/(G.bw/2),-1,1);ty=clamp((target.y-(G.by+G.bh/2))/(G.bh/2),-1,1);src=true;}
  else if(dev&&dev.ok){tx=clamp(dev.g/35*st.tiltSens,-1,1);ty=clamp(dev.b/35*st.tiltSens,-1,1);src=true;}
  if(keyTilt.x||keyTilt.y){tx=clamp(tx+keyTilt.x,-1,1);ty=clamp(ty+keyTilt.y,-1,1);src=true;}
  if(MM.playing&&st.autoTurn>0){turnA+=dt*0.5*st.autoTurn;tx=clamp(tx+Math.cos(turnA)*0.45*st.autoTurn,-1,1);ty=clamp(ty+Math.sin(turnA*1.3)*0.45*st.autoTurn,-1,1);src=true;}
  if(src){tilt.x+=(tx-tilt.x)*Math.min(1,dt*8);tilt.y+=(ty-tilt.y)*Math.min(1,dt*8);}else if(st.autoLevel){tilt.x*=Math.exp(-dt*1.5);tilt.y*=Math.exp(-dt*1.5);}
  keyTilt.x*=Math.exp(-dt*2);keyTilt.y*=Math.exp(-dt*2);if(Math.abs(keyTilt.x)<0.01)keyTilt.x=0;if(Math.abs(keyTilt.y)<0.01)keyTilt.y=0;}
async function toggleTilt(){const b=MM.$('#tilt');touch();MM.ensure();if(dev){window.removeEventListener('deviceorientation',dev.h);dev=null;b.textContent='USE TILT (OPTIONAL)';b.classList.remove('on');MM.toast('Tilt sensor off');return;}
  try{if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function'){const p=await DeviceOrientationEvent.requestPermission();if(p!=='granted'){MM.toast('Tilt was not allowed: press on the board to lean it');return;}}
    if(typeof DeviceOrientationEvent==='undefined'){MM.toast('No tilt sensor here: press on the board to lean it');return;}
    dev={ok:false,b:0,g:0,h:e=>{if(e.beta==null)return;dev.ok=true;dev.b=e.beta-30;dev.g=e.gamma;}};window.addEventListener('deviceorientation',dev.h);b.textContent='STOP TILT';b.classList.add('on');
    MM.toast('Tilt the device to tilt the board (read in this browser only). No sensor reading yet? On a computer, press on the board instead');}
  catch(e){MM.toast('No tilt sensor here: press on the board to lean it');}}
/* ---------- drawing: a teletext page ---------- */
function sixel(g,x,y,w,h){const s=G.cw/2,t=G.ch/3;const x0=Math.round(x/s)*s,y0=Math.round(y/t)*t,x1=Math.max(x0+s,Math.round((x+w)/s)*s),y1=Math.max(y0+t,Math.round((y+h)/t)*t);g.fillRect(x0,y0,x1-x0,y1-y0);}
function txt(g,s,col,row,fg,bg,dbl){const {cw,ch}=G;const hh=ch*(dbl?2:1);if(bg){g.fillStyle=bg;g.fillRect(col*cw,row*ch,s.length*cw,hh);}g.fillStyle=fg;g.font=`${Math.round(hh*1.1)}px VT323`;g.textBaseline='top';const k=cw*0.96/Math.max(1,g.measureText('M').width);for(let i=0;i<s.length;i++){g.save();g.translate((col+i)*cw+cw*0.02,row*ch-hh*0.04);g.scale(k,1);g.fillText(s[i],0,0);g.restore();}g.textBaseline='alphabetic';}
function draw(ts){cv.fit();G=geom();const g=cv.g,vj=MMX.vjOn,{W,H,cw,ch,bx,by,bw,bh,sx,sy}=G;const now=performance.now()/1000,dt=Math.min(0.04,lastFrame?now-lastFrame:0.016);lastFrame=now;
  const lv=MMX.level();level+=(lv.rms-level)*0.25;updateTilt(dt);physics(dt);flashT=Math.max(0,flashT-dt);
  g.fillStyle='#000';g.fillRect(0,0,W,H);const blink=Math.floor(now*2)%2===0;
  // header row: page number and live clock
  if(!vj){const d=new Date(),days=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],mo=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    txt(g,'P151',0,0,TT.w);txt(g,`${days[d.getDay()]} ${String(d.getDate()).padStart(2,'0')} ${mo[d.getMonth()]}`,22,0,TT.w);txt(g,d.toTimeString().slice(0,8),32,0,TT.y);
    txt(g,' PARTICIPATION LABYRINTH ',1,1,TT.y,TT.b,true);txt(g,'GRAV 1960-68',28,1,TT.c);txt(g,'YOU PLAY IT',28,2,TT.w);}
  else{txt(g,' PARTICIPATION LABYRINTH ',7,0,TT.y,TT.b,true);}
  // board shift with tilt (a little parallax), walls in room colours
  const ox=tilt.x*cw*0.5,oy=tilt.y*ch*0.4;g.save();g.translate(ox,oy);
  for(let x=0;x<C;x++)for(let y=0;y<RW;y++){const rm=room(x,y);g.fillStyle=ROOMC[rm];
    if(wallE[x][y])sixel(g,bx+(x+1)*sx-cw*0.25,by+y*sy,cw*0.5,sy+ch/3);if(wallS[x][y])sixel(g,bx+x*sx,by+(y+1)*sy-ch*0.17,sx+cw*0.5,ch/3);}
  g.fillStyle=TT.w;sixel(g,bx-cw*0.5,by-ch/3,bw+cw,ch/3);sixel(g,bx-cw*0.5,by+bh,bw+cw,ch/3);sixel(g,bx-cw*0.5,by,cw*0.5,bh);sixel(g,bx+bw,by,cw*0.5,bh);
  // light boxes flash
  lamps.forEach(l=>{if(!l.on)return;g.fillStyle=(blink||vj)?TT.y:TT.m;sixel(g,bx+l.x*sx-cw*0.25,by+l.y*sy-ch/6,cw*0.5,ch/3);});
  // marbles
  balls.forEach((b,k)=>{const x=bx+b.x*sx,y=by+b.y*sy,s=cw/2,t=ch/3;g.fillStyle=k===0?TT.w:k===1?TT.m:k===2?TT.c:TT.g;sixel(g,x-s,y-t*0.5,s*2,t);sixel(g,x-s*0.5,y-t*1.5,s,t*3);if(vj&&level>0.05){g.globalAlpha=0.4;sixel(g,x-s*2,y-t,s*4,t*2);g.globalAlpha=1;}});
  g.restore();
  if(flashT>0&&vj){g.fillStyle=`rgba(255,255,255,${flashT})`;g.fillRect(0,0,W,ch*0.5);}
  // status lines and tilt gauge
  if(!vj){const arrows=`${tilt.y<-0.15?'UP ':''}${tilt.y>0.15?'DOWN ':''}${tilt.x<-0.15?'LEFT ':''}${tilt.x>0.15?'RIGHT ':''}`||'LEVEL ';
    txt(g,`TILT ${arrows.padEnd(11)} MARBLES ${balls.length} HITS ${hits}`.slice(0,40),0,22,TT.c);
    txt(g,`ROOM ${ROOMN[harm]} CHORD ${'I IV V VI'.split(' ')[harm]}  ${NM[st.key]} ${st.scale}  ${Math.round(MM.bpm)}BPM${dev?' TILT ON':''}`.slice(0,40),0,23,TT.w);}
  // fastext row
  const fl=[['NEW MAZE',TT.r],['+MARBLE',TT.g],['LIGHTS ON',TT.y],['LEVEL',TT.c]];fl.forEach(([s,c],k)=>txt(g,s,k*10,24,c));
  if(vj){g.fillStyle=`rgba(255,255,0,${0.2+level})`;g.font=`${Math.round(ch*3)}px VT323`;g.textAlign='center';g.fillText('P151',W/2,H*0.94);g.textAlign='left';}}
/* ---------- built-in sounds ---------- */
const mk=(len,fn)=>{const c=MM.ctx,sr=c.sampleRate,b=c.createBuffer(1,(sr*len)|0,sr),d=b.getChannelData(0);let pk=0;for(let i=0;i<d.length;i++){const v=fn(i/sr,i);d[i]=Number.isFinite(v)?v:0;pk=Math.max(pk,Math.abs(d[i]));}for(let i=0;i<d.length;i++)d[i]*=0.8/(pk||1);return b;};
const G3=196;
const FBS={
  pulse:()=>mk(0.8,t=>(Math.sign(Math.sin(TAU*G3*t))*0.5+Math.sin(TAU*G3*2*t)*0.3)*Math.exp(-t*5)*Math.min(1,t*300)),
  red:()=>mk(0.5,t=>Math.sin(TAU*G3*2*t)*Math.exp(-t*18)+(R()*2-1)*Math.exp(-t*90)*0.4),
  green:()=>mk(0.6,t=>[1,3.9,9.2].reduce((v,p,k)=>v+Math.sin(TAU*G3*p*t)*Math.exp(-t*(10+k*12))/(k+1),0)),
  yellow:()=>mk(0.9,t=>[1,2.76,5.4].reduce((v,p,k)=>v+Math.sin(TAU*G3*2*p*t)*Math.exp(-t*(4+k*3))/(k+1),0)*Math.min(1,t*800)),
  cyan:()=>mk(0.5,t=>Math.sin(TAU*(G3*(1+Math.exp(-t*30)))*t)*Math.exp(-t*10)),
  lamp:()=>mk(0.7,t=>(Math.sin(TAU*G3*4*t)+0.4*Math.sin(TAU*G3*6*t))*Math.exp(-t*6)),
  door:()=>mk(2,t=>[1,1.26,1.5,2].reduce((v,p)=>v+Math.sign(Math.sin(TAU*G3*p*t))*0.15+Math.sin(TAU*G3*p*t)*0.2,0)*Math.min(1,t*20)*Math.exp(-t*1.5))};
const cfg={bpm:112,div:4,step,draw,start:()=>{turnA=0;},stop:()=>{},onSamples:list=>{MMX.assign(list);},
  key:e=>{if(MMX.key(e))return;const k=e.key.toLowerCase();
    if(k==='g')side();else if(k==='n')fast(0);else if(k==='m')fast(1);else if(k==='y')fast(2);else if(k==='l')fast(3);
    else if(e.key.startsWith('Arrow')){e.preventDefault();touch();MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();const d=0.35;if(e.key==='ArrowLeft')keyTilt.x=clamp(keyTilt.x-d,-1,1);if(e.key==='ArrowRight')keyTilt.x=clamp(keyTilt.x+d,-1,1);if(e.key==='ArrowUp')keyTilt.y=clamp(keyTilt.y-d,-1,1);if(e.key==='ArrowDown')keyTilt.y=clamp(keyTilt.y+d,-1,1);}},
  setup(){MM.ensure();const c=MM.ctx;N.mix=c.createGain();N.mix.connect(MM.out);Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());
    {const s=c.createBufferSource(),nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=nb.getChannelData(0);let lp=0;for(let i=0;i<d.length;i++){lp+=((R()*2-1)-lp)*0.04;d[i]=lp*4;}s.buffer=nb;s.loop=true;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=500;N.rg=c.createGain();N.rg.gain.value=0;s.connect(f);f.connect(N.rg);N.rg.connect(N.mix);s.start();}
    cv=MM.canvas('#cv');G=geom();makeMaze();setBalls(st.balls);
    MMX.init({state:st,slots:[['Marble pulse (on the beat)','pulse'],['Red room walls','red'],['Green room walls','green'],['Yellow room walls (echo)','yellow'],['Cyan room walls','cyan'],['Light boxes','lamp'],['Doorway chord','door']].map(([label,kind],i)=>({label,kind,rv:[0.15,0.1,0.15,0.2,0.1,0.25,0.3][i],gain:[0.7,0.9,0.9,0.8,0.9,0.7,0.6][i]})),
      onSlot:i=>{MMX.fire(i,MM.now+0.02,{maxDur:1.2,dest:N.mix});},onPreset:()=>{setBalls(st.balls);},factory:fac(),
      extra:{get:()=>({wallE,wallS,lamps:lamps.map(l=>({x:l.x,y:l.y}))}),set:x=>{if(x&&Array.isArray(x.wallE)&&x.wallE.length===C){wallE=x.wallE.map(r=>r.slice());wallS=x.wallS.map(r=>r.slice());if(Array.isArray(x.lamps))lamps=x.lamps.map(l=>({x:+l.x,y:+l.y,on:true,off:0}));}}},
      keys:[['press and hold on the board','tilt it towards where you press'],['arrow keys','tilt the board'],['N (red)','new labyrinth'],['M (green)','add a marble'],['Y (yellow)','relight every light box'],['L (cyan)','level the board'],['G','settings drawer'],['F','teletext VJ view']],
      midiHelp:'Notes 48 to 51 tilt the board left, right, up and down (a nudge, harder with velocity); note 60 adds a marble, 61 makes a new labyrinth. CC 1 sets the tempo.',
      midi:(n,v,on)=>{if(!on)return;touch();const d=0.3+v*0.6;if(n===48)keyTilt.x=-d;else if(n===49)keyTilt.x=d;else if(n===50)keyTilt.y=-d;else if(n===51)keyTilt.y=d;else if(n===60)fast(1);else if(n===61)fast(0);}});
    MMX.vj('#view');const CC=[0,1,2,3].map(k=>MM.$('#c'+k));
    MMX.ctl(CC[0],'balls',{label:'Marbles',min:1,max:4,step:1,on:v=>{if(balls.length)setBalls(v);}});MMX.ctl(CC[0],'gravity',{label:'Gravity',min:0.2,max:3});MMX.ctl(CC[0],'bounce',{label:'Bounce',min:0,max:0.95});
    MMX.ctl(CC[0],'friction',{label:'Friction',min:0,max:3});MMX.ctl(CC[0],'autoLevel',{type:'check',label:'Board levels itself when you let go'});MMX.ctl(CC[0],'tiltSens',{label:'Tilt sensor sensitivity',min:0.3,max:3});
    MMX.ctl(CC[1],'open',{label:'How open (next labyrinth)',min:0,max:0.8});MMX.ctl(CC[1],'lamps',{label:'Light boxes',min:0,max:30,step:1,on:()=>{if(wallE.length)placeLamps();}});MMX.ctl(CC[1],'relight',{label:'Relight after (seconds)',min:1,max:30,step:1});
    MMX.ctl(CC[2],'autoTurn',{label:'PLAY turns the board',min:0,max:1.5});MMX.ctl(CC[2],'pulse',{type:'check',label:'Marbles sing on the beat'});MMX.ctl(CC[2],'pulseDiv',{type:'select',label:'Pulse',options:[[1,'every beat'],[2,'every half beat'],[4,'every sixteenth']]});
    MMX.ctl(CC[2],'tempo',{label:'Tempo',min:60,max:180,step:1,cc:1,on:v=>MM.bpm=v});MMX.ctl(CC[2],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});
    MMX.ctl(CC[2],'scale',{type:'select',label:'Scale',options:[['minpent','minor pentatonic'],['penta','major pentatonic'],['dorian','dorian'],['lydian','lydian'],['whole','whole tone'],['blues','blues']]});
    [['pulseLv','Marble pulse'],['wallLv','Walls'],['lampLv','Light boxes'],['doorLv','Doorway chord'],['rollLv','Rolling hum'],['lv','Level']].forEach(([k,l])=>MMX.ctl(CC[3],k,{label:l,min:0,max:1.5}));
    MM.drag(MM.$('#cv'),hit);MM.$('#gear').onclick=()=>side();MM.$('#tilt').onclick=toggleTilt;
  }};
function fac(){const b0=JSON.parse(JSON.stringify(st)),P0=o=>({full:{params:Object.assign({},b0,o),extra:null}});
  return{'Two marbles (default)':{},'Four marbles, low gravity':P0({balls:4,gravity:0.5,friction:0.3}),'Bouncy and open':P0({bounce:0.9,open:0.6,scale:'lydian'}),'Slow walk round':P0({autoTurn:1.2,tempo:84,pulseDiv:2,gravity:0.7}),'Blues, many lights':P0({scale:'blues',lamps:24,relight:3})};}
MM.init(cfg);
