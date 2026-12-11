/*META
{"title": "Echo Throw", "deep": true, "category": "found-sound production", "date": "2026-12-11", "interaction": "Throwing a ball that bounces off the walls: a ball waits at the bottom of a room drawn as a sound-system poster, seen from above. Press on it and flick (drag and release); the release sets speed and direction. The throw sends the trimmed voice-memo chop into the echo, and every wall the ball hits plays one echo repeat, each quieter and darker than the last and alternating left and right. Wall distance and ball speed set the echo spacing; with a quantised echo (1/8, dotted 1/8, 1/4) the bounces are snapped to that spacing. Each wall has a character (filtered, octave up, octave down, plain). When the ball rolls to a stop the dry chop returns, and if the build meter is full the drop lands on the next bar", "interaction_family": "Throwing a ball that bounces off the walls", "kicker": "FOUND-SOUND PRODUCTION · THE ECHO THROW IN DUB MIXING AND FOUND-SOUND DANCE MUSIC", "bpm": 124, "idea": "In dub mixing from the late 1960s and 1970s, and in its descendants in found-sound dance production of the 2010s and 2020s, the producer sends one phrase of a voice memo, phone recording or vocal chop into a delay or tape echo at a chosen moment. The repeats come back, each quieter, darker and more filtered, bouncing around the stereo field, while house or garage drums keep the groove. Pulling the dry phrase away leaves the echoes hanging as a dub breakdown, and then the drop returns. Echo Throw turns that gesture into throwing a ball across a room: flick the ball, and every wall it hits is one echo repeat.", "controls": "8 slots (two voice-memo chops, bass, chord stab, kick, clap, hat, dub siren); echo spacing (1/8, dotted 1/8, 1/4 quantised, or free), free echo time, dub echo feedback, repeat decay and darkening per bounce, the character of each of the four walls, floor friction, longest echo tail, dry phrase return, build per throw, drop length, groove (house, garage), tempo, key and scale; levels; a full-screen poster VJ view.", "how": "A ball waits at the bottom of a room seen from above, drawn as a sound-system poster. Press on the ball and flick it: press, drag quickly and let go. The release speed and direction set how the ball flies. The throw plays the trimmed voice-memo chop (slot 1) once, dry, and sends it into the echo. Every time the ball hits a wall, one echo repeat of the chop plays: each repeat is quieter and darker (the low-pass closes), and the repeats alternate left and right. Wall distance and ball speed set the spacing; choose a quantised echo (1/8, dotted 1/8 or 1/4) in settings and the bounces are snapped to it, or choose free timing. Each wall has a character, shown on the wall: filtered, octave up, octave down or plain, editable in settings. A hard throw hits more walls, so the echo tail is longer. When the ball rolls to a stop, the dry chop returns, and if the build meter (filled by each throw) is full, the drop lands on the next bar: drums full, filter open. Several balls can be in play. P pulls the dry phrase away so only the echoes hang (a dub breakdown); P again brings it back. Arrow keys aim, Enter throws along the aim arrow. PLAY runs the house or garage groove. Settings (G) hold echo spacing, walls, friction, build and drop; the deck (D) holds your sounds with the S and E trim handles; F is full screen.", "play": "Throwing a ball into a room is a way of playing an echo with one gesture: the direction chooses which walls are hit and so which echo characters you hear, and the strength chooses how long the tail lasts. Throw across the room into a side wall for octave jumps, or up into the top wall for a filtered tail. Throw three times to fill the build, pull the dry phrase away with P to leave the echoes hanging, and let the next stop land the drop.", "fonts": "family=Anton&family=Oswald:wght@400;500;600", "try": ["Record a short voice memo on your phone (a sentence, a laugh, a sung line) and load it into slot 1. Trim it with the S and E handles to one phrase. Every throw now sends your phrase into the echo, and every wall the ball hits brings back a repeat of your voice.", "Load two different phone recordings into slots 1 and 2 and switch with 1 and 2 between throws: one voice goes into the echo from one side of the room, the other from the other side.", "Load your own drum loop into the kick, clap and hat slots and a bass line into slot 3, set the groove to garage and the echo to dotted 1/8, then throw hard and press P to pull the dry phrase away: your drums keep the groove under a hanging dub tail until the drop."], "manifesto": {"name": "The echo throw: sending one phrase of a voice memo or vocal chop into a delay or tape echo, so the repeats return quieter, darker and bouncing across the stereo field (dub mixing, late 1960s to 1970s, and its descendants in found-sound dance production)", "short": "The echo throw", "author": "Inspired by the echo and delay throws of Jamaican dub mixing from the late 1960s and 1970s, and by found-sound dance producers of the 2010s and 2020s who throw voice memos and phone recordings into echoes over house and garage drums", "year": "late 1960s to 1970s (dub mixing); 2010s to 2020s (found-sound dance production)", "where": "Kingston studios and sound systems, then clubs and home studios worldwide", "ideas": ["In our words: an echo throw sends a single sound, often one sung or spoken phrase, into a delay at a chosen moment, so the phrase is followed by its own repeats.", "In our words: each repeat is quieter and usually darker or more filtered than the one before, and in many dub mixes the repeats bounce from left to right across the stereo field.", "In our words: taking the dry sound away, by pulling down its fader, leaves only the repeats hanging in space: a dub breakdown.", "In our words: feedback on the echo unit, turned up and then down, makes the tail swell and decay, and a siren or other effect can be thrown in with it.", "In our words: in found-sound dance production the thrown phrase often comes from a voice memo or phone recording, and house or garage drums keep the groove underneath until the drop."], "quotes": [], "system": "The ball is flicked with the pointer; its release velocity is read from the last 0.12 seconds of the drag. A physics simulation flies the ball across the top-down room with floor friction and bouncy walls, recording each wall hit. The throw plays the trimmed chop (slot 1 or 2) once, dry. Each wall hit plays one echo repeat: its level is multiplied by REPEAT DECAY PER BOUNCE each time, its low-pass closes by DARKENING PER BOUNCE, and the pan alternates right and left. The wall's character changes the repeat: filtered (low-pass closed further), octave up, octave down or plain. ECHO SPACING can be quantised (1/8, dotted 1/8, 1/4): the release speed is rescaled so a typical wall-to-wall flight lasts one echo period and each bounce time is snapped to that grid; on free timing the spacing comes only from wall distance and ball speed. The echo repeats also feed a dub delay with feedback at the same spacing. When the ball stops, the dry chop returns (always, only if the build is full, or never). Each throw adds BUILD PER THROW to the build meter; when the ball stops with the meter full, the drop is queued for the next bar: drums and bass in full and unfiltered, with chord stabs. P mutes the dry bus so the dry phrase goes only into the echo (dub breakdown).", "dubious": "A real dub mix throws echoes by hand on a mixing desk with send knobs and faders; here the throw is a ball, and the wall characters are a playful mapping rather than a feature of any desk."}, "design": {"name": "Jamaican sound-system dancehall poster: letterpress and screen-printed gig flyers for sound-system dances, with heavy condensed sans capitals, starbursts, halftone photo-blocks, bold two or three colour inks on coloured stock and stacked billing lines", "short": "Sound-system dancehall poster", "who": "Letterpress and screen-print poster printers in Jamaica, and the sound-system promoters who billed the dances", "era": "1960s to 1980s", "hallmarks": ["Heavy condensed sans-serif capitals in stacked billing lines, often alternating black and a bright ink; here the side columns stack TONIGHT, ALL NIGHT, DANCE and SOUND SYSTEM, LIVE.", "Starbursts and jagged flashes that shout the main billing; here starbursts in the bottom corners read ECHO and DUB, and a starburst marks every wall hit.", "Halftone photo-blocks of performers or speaker stacks printed in one ink, with slight misregistration between colours on bright coloured stock; here generated dot patterns draw speaker stacks in the side columns, and the room is printed on mustard stock in black and red."], "works": ["Search library and archive collections for Jamaican sound-system dance flyers and posters printed by letterpress or screen printing in the 1960s to 1980s", "Look up the history of letterpress jobbing printing and wood-type poster faces in the Caribbean", "Search museum graphic-design collections for two-colour and three-colour screen-printed gig posters with starbursts and halftone blocks"]}}
*/
/*CSS
:root{--bg:#f2b705;--fg:#141414;--acc:#d8232a;--bar-bg:#141414;--bar-fg:#f2b705;--bar-font:'Oswald',sans-serif;--learn-font:'Oswald',sans-serif;--learn-bg:#fbeecb;--deck-bg:#fbeecb;--deck-fg:#141414}
#view{position:absolute;inset:0;overflow:hidden;background:#f2b705}#cv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair}
#hint{position:absolute;left:33%;top:118px;transform:translateX(-50%);background:#141414;color:#f2b705;font:500 18px 'Oswald',sans-serif;letter-spacing:.04em;padding:6px 20px;border:3px solid #d8232a;pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear{position:absolute;right:180px;bottom:8px;z-index:21;font:500 13px 'Oswald',sans-serif;letter-spacing:.12em;background:#fbeecb;color:#141414;border:3px solid #141414;padding:4px 10px;cursor:pointer}
#side{position:absolute;left:0;top:0;bottom:0;width:330px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:14px;background:#fbeecb;border-right:5px solid #141414;font:400 14px 'Oswald',sans-serif;color:#141414}#side.open{transform:none}
#side h3{font:400 24px 'Anton',sans-serif;color:#d8232a;margin:12px 0 4px;border-bottom:3px solid #141414;letter-spacing:.03em}
#side .mmx-ctl{grid-template-columns:130px 1fr 44px;font:400 13px 'Oswald',sans-serif}#side .mmx-ctl select{grid-column:2/4;min-width:0}
#mm-learn-dlg h2{font:400 36px/1.05 'Anton',sans-serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:112px;bottom:auto;left:76%;}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Echo Throw: a sound-system dancehall poster with a room seen from above; flick the ball and every wall it hits is an echo repeat"></canvas>
<div id="hint">Flick the ball across the room: every wall it hits is an echo</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><h3>The echo</h3><div id="c0"></div><h3>The walls</h3><div id="c1"></div><h3>The ball and the drop</h3><div id="c2"></div><h3>Groove, key and levels</h3><div id="c3"></div></div>
*/
const TAU=Math.PI*2,R=Math.random,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const st=MMX.bind({echo:'dotted8',freeTime:0.45,dryReturn:'always',pull:false,wallTop:'filtered',wallLeft:'down',wallRight:'up',wallBottom:'plain',decay:0.72,dark:0.7,feedback:0.45,friction:0.4,maxBounces:16,buildRate:0.34,dropBars:8,tempo:124,groove:'house',key:5,scale:'minor',chopSel:0,echoLv:0.95,dry:0.9,drums:0.85,bass:0.7,stab:0.55,siren:0.6,lv:0.95});
const GROOVES={house:{k:[0,4,8,12],c:[4,12],h:[2,6,10,14],b:[0,3,6,8,11,14],sw:0},garage:{k:[0,7,10],c:[4,12],h:[2,6,10,13,14],b:[0,3,7,10,13],sw:0.18}};
const ECHOES={free:0,'8':0.5,dotted8:0.75,'4':1};
const WALLN={top:'TOP WALL',bottom:'BOTTOM WALL',left:'LEFT WALL',right:'RIGHT WALL'},CHARN={plain:'plain',filtered:'filtered',up:'octave up',down:'octave down'};
const BASSL=[0,0,3,0,-2,0,3,5],PROG=[0,-2,3,-4];
let N={},cv,G=null,touched=false,balls=[],held=null,aim=-Math.PI/2+0.35,aimEdited=false,fx=[],echoes=0,throws=0,build=0,buildShown=0,level=0,lastBeat=-1,dryGone=0;
let pendingDropStep=null,dropLeft=0,inDrop=false,breakdown=false,stopQueue=[];
function side(on){const s=MM.$('#side');s.classList.toggle('open',on??!s.classList.contains('open'));}
function touch(){if(!touched){touched=true;MM.$('#hint').classList.add('gone');}}
function semis(d){return MM.deg(d,st.scale,st.key)-(st.key>5?12:0);}
function beat(){return 60/MM.bpm;}
function echoLabel(){return {free:'free timing','8':'1/8',dotted8:'dotted 1/8','4':'1/4'}[st.echo];}
/* ---------- geometry: the room on the poster ---------- */
function geom(){const W=cv.w,H=cv.h,bw=clamp(W*0.14,120,190);const left=bw+22,right=W-bw-22,top=76,bottom=H-92;
  const room={l:left,r:right,t:top,b:bottom,w:right-left,h:bottom-top};const br=clamp(Math.min(room.w,room.h)*0.035,12,22);
  return{W,H,bw,room,br,hx:(left+right)/2,hy:bottom-br-10};}
/* ---------- audio graph: dub echo with feedback, filter and ping-pong ---------- */
function audio(){const c=MM.ctx;N.mix=c.createGain();N.mix.connect(MM.out);N.duck=c.createGain();N.duck.connect(N.mix);
  N.echoIn=c.createGain();N.echoIn.connect(N.mix);
  N.dly=c.createDelay(3);N.fbF=c.createBiquadFilter();N.fbF.type='lowpass';N.fbF.frequency.value=2400;N.fb=c.createGain();N.fb.gain.value=st.feedback;
  N.dubSend=c.createGain();N.dubSend.gain.value=0.5;N.echoIn.connect(N.dubSend);N.dubSend.connect(N.dly);N.dly.connect(N.fbF);N.fbF.connect(N.fb);N.fb.connect(N.dly);
  N.echoOut=c.createGain();N.echoOut.gain.value=0.7;N.dly.connect(N.echoOut);N.echoOut.connect(N.mix);}
function echoTime(){const e=ECHOES[st.echo];return e?e*beat():+st.freeTime;}
function syncDelay(){if(!N.dly)return;const t=MM.now,T=clamp(echoTime(),0.05,2.9);N.dly.delayTime.setTargetAtTime(T,t,0.02);N.fb.gain.setTargetAtTime(clamp(+st.feedback,0,0.85),t,0.05);}
/* ---------- sounds ---------- */
function chopOut(){return st.pull?N.echoIn:N.duck;}
function playChop(t,o){return MMX.fire(+st.chopSel,t,Object.assign({gain:st.dry*st.lv,dest:st.pull?N.echoIn:N.duck,maxDur:beat()*3.2,fadeOut:0.04},o||{}));}
function echoHit(ball,k,wall,t){const ch=wall==='top'?st.wallTop:wall==='left'?st.wallLeft:wall==='right'?st.wallRight:st.wallBottom;
  const amp=Math.pow(+st.decay,k-1),dark=Math.pow(1-0.75*st.dark,k-1),cut=clamp(10000*dark*(ch==='filtered'?0.4:1),200,16000);
  const pan=(k%2?1:-1)*0.75,semisW=ch==='up'?12:ch==='down'?-12:0;
  MMX.fire(+st.chopSel,t,{gain:st.echoLv*st.lv*amp*0.95,cut,pan,semis:semisW,dest:N.echoIn,maxDur:beat()*2.4,fadeOut:0.05,rev:0.15});
  if(st.siren>0&&k%3===0)MMX.fire(7,t+0.02,{gain:st.siren*st.lv*amp*0.35,semis:semis(0)+12,pan:-pan,maxDur:0.5,dest:N.echoIn,rev:0.5});
  echoes++;ball.hits.push({k,wall,ch,pan});}
/* ---------- the throw: simulate the ball, time the bounces ---------- */
function simulate(x0,y0,vx,vy){const {room,br}=G,l=room.l+br,r=room.r-br,t=room.t+br,b=room.b-br;const pts=[{x:x0,y:y0,tau:0,wall:null}];
  let x=x0,y=y0,tau=0;const fr=0.25+1.6*st.friction,dt=1/480,maxB=Math.round(st.maxBounces);let nb=0;
  for(let i=0;i<480*14;i++){x+=vx*dt;y+=vy*dt;tau+=dt;const f=Math.exp(-fr*dt);vx*=f;vy*=f;let wall=null;
    if(x<l){x=l+(l-x);vx=Math.abs(vx)*0.92;wall='left';}else if(x>r){x=r-(x-r);vx=-Math.abs(vx)*0.92;wall='right';}
    if(y<t){y=t+(t-y);vy=Math.abs(vy)*0.92;wall=wall||'top';}else if(y>b){y=b-(y-b);vy=-Math.abs(vy)*0.92;wall=wall||'bottom';}
    if(wall){nb++;pts.push({x,y,tau,wall});if(nb>=maxB)break;}
    if(Math.hypot(vx,vy)<60)break;}
  // the rolling end: where the ball would stop; shorten the last leg so it rolls to rest within about one echo period of the last bounce
  {const lb=pts[pts.length-1].tau,T=echoTime(),cap=lb+(st.echo==='free'?Math.min(1.2,T*2):T*0.9);
   if(tau>cap){const u=(cap-lb)/Math.max(1e-6,tau-lb),lp=pts[pts.length-1];x=lp.x+(x-lp.x)*u;y=lp.y+(y-lp.y)*u;tau=cap;}}
  pts.push({x,y,tau,wall:null,stop:true});return pts;}
// quantised echo: rescale the release speed so the typical wall-to-wall flight lasts one echo period, keeping throw strength as a +-30% colour
function flightScale(vx,vy){const sp=Math.hypot(vx,vy),{room,br}=G;const avg=((room.w-2*br)+(room.h-2*br))/2;const want=avg/echoTime();const base=clamp(sp/900,0.5,1.6);const k=want*Math.pow(base,0.6)/sp;return [vx*k,vy*k];}
function throwBall(vx,vy,kbd){touch();MM.ensure();syncDelay();let speed=Math.hypot(vx,vy);if(speed<1){vx=0;vy=-600;speed=600;}
  if(st.echo!=='free'){[vx,vy]=flightScale(vx,vy);}
  const pts=simulate(G.hx,G.hy,vx,vy),nb=pts.filter(p=>p.wall).length;
  if(st.echo!=='free'){const T=echoTime();let last=0;for(const p of pts){if(!p.wall)continue;last+=T;p.tau=last;}
    const e=pts[pts.length-1];e.tau=last+T*0.6;}
  const t0=MM.now+0.04;const ball={pts,t0,wall0:performance.now()/1000,hits:[],stopped:false,nb,visualDone:new Set(),trail:[]};
  playChop(t0);
  let k=0;for(const p of pts){if(!p.wall)continue;k++;echoHit(ball,k,p.wall,t0+p.tau);}
  const stopT=pts[pts.length-1].tau;ball.stopAt=t0+stopT;
  setTimeout(()=>{if(!ball.stopped){ball.stopped=true;ballStop(ball);}},Math.max(0,(ball.stopAt-MM.now)*1000));
  balls.push(ball);if(balls.length>5)balls.shift();throws++;build=clamp(build+ +st.buildRate,0,1);
  MM.toast(`Thrown${kbd?' (keyboard)':''}: ${nb} bounce${nb===1?'':'s'} · echo ${echoLabel()}${build>=1?' · build full: the drop lands on the next bar':''}`);}
function ballStop(ball){const t=MM.now+0.02;const ret=st.dryReturn==='always'||(st.dryReturn==='full'&&build>=1);
  if(ret)playChop(t,{gain:st.dry*st.lv*0.9});
  const full=build>=1;if(full){build=0;if(MM.playing){pendingDropStep=Math.ceil((MM.S.step+0.001)/16)*16;}else{MM.toggle(true);pendingDropStep=0;}}
  stopQueue.push({x:ball.pts[ball.pts.length-1].x,y:ball.pts[ball.pts.length-1].y,life:1,ret,full});}
/* ---------- groove ---------- */
function step(i,t,sd){const s=i%16;
  if(s===0){if(pendingDropStep!=null&&i>=pendingDropStep){pendingDropStep=null;inDrop=true;dropLeft=Math.max(1,Math.round(st.dropBars));MM.toast('The drop lands: drums full, filter open');}
    else if(inDrop){dropLeft--;if(dropLeft<=0){inDrop=false;}}}
  const gr=GROOVES[st.groove]||GROOVES.house,dg=st.drums*st.lv,full=inDrop?1:0.6,O=c=>{const o={dest:N.mix};if(!inDrop)o.cut=1100;return Object.assign(o,c);};
  if(gr.k.includes(s)){MMX.fire(4,t,O({gain:dg*full}));sidechain();}
  if(gr.c.includes(s))MMX.fire(5,t,O({gain:dg*full*0.75}));
  if(gr.h.includes(s))MMX.fire(6,t+(s%2?gr.sw*sd:0),O({gain:dg*full*(s%4===2?0.6:0.4)}));
  if(gr.b.includes(s)){const bar=Math.floor(i/16)%BASSL.length;MMX.fire(2,t,O({semis:semis(BASSL[bar])-12,gain:st.bass*st.lv*(inDrop?0.9:0.6),maxDur:sd*2.2,dest:N.mix}));}
  if(inDrop&&[0,6,10].includes(s)){const ch=PROG[Math.floor(i/16)%4];MMX.fire(3,t,{semis:semis(0)+ch,gain:st.stab*st.lv*0.8,maxDur:0.4,dest:N.duck,dly:0.1});}
  lastBeat=s;}
function sidechain(){if(!N.duck)return;const t=MM.now,p=N.duck.gain;p.cancelScheduledValues(t);p.setValueAtTime(0.35,t);p.linearRampToValueAtTime(1,t+beat()*0.8);}
/* ---------- pointer: press on the ball and flick ---------- */
function hit(x,y,ph){if(!G)return;const now=performance.now()/1000;
  if(ph==='down'){held={x,y,t:now,pts:[{x,y,t:now}]};return;}
  if(!held)return;
  if(ph==='move'){held.pts.push({x,y,t:now});if(held.pts.length>40)held.pts.shift();held.x=x;held.y=y;return;}
  if(ph==='up'){const P=held.pts;let j=P.length-1;while(j>0&&now-P[j].t<0.12)j--;const dt=Math.max(0.012,now-P[j].t);let vx=(x-P[j].x)/dt,vy=(y-P[j].y)/dt;const moved=Math.hypot(x-P[0].x,y-P[0].y);held=null;
    if(Math.hypot(vx,vy)<150||moved<14){vx=Math.cos(aim)*650;vy=Math.sin(aim)*650;throwBall(vx,vy,false);return;}
    const sp=Math.min(Math.hypot(vx,vy),2600),a=Math.atan2(vy,vx);aim=a;throwBall(Math.cos(a)*sp,Math.sin(a)*sp,false);}}
function keyThrow(){throwBall(Math.cos(aim)*1100,Math.sin(aim)*1100,true);}
function pullDry(){st.pull=!st.pull;N.duck.gain.cancelScheduledValues(MM.now);if(st.pull){N.duck.gain.setTargetAtTime(0.0001,MM.now,0.15);MM.toast('Dry phrase pulled away: the echoes hang (dub breakdown)');breakdown=true;}else{N.duck.gain.setTargetAtTime(1,MM.now,0.05);breakdown=false;MM.toast('Dry phrase back');}}
/* ---------- drawing: a sound-system dancehall poster (generated) ---------- */
const INK='#141414',RED='#d8232a',GOLD='#f2b705',CREAM='#fbeecb',GREEN='#1f7a4d';
function ballAt(ball,tau){const P=ball.pts;if(tau<=0)return{x:P[0].x,y:P[0].y};for(let k=0;k<P.length-1;k++){const a=P[k],b=P[k+1];if(tau>=a.tau&&tau<=b.tau){const u=b.tau>a.tau?(tau-a.tau)/(b.tau-a.tau):1;return{x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u};}}const e=P[P.length-1];return{x:e.x,y:e.y,done:true};}
function star(g,x,y,r1,r2,n,rot){g.beginPath();for(let i=0;i<n*2;i++){const a=rot+i*Math.PI/n,r=i%2?r2:r1;i?g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r):g.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r);}g.closePath();}
function halftone(g,x,y,w,h,col,maxR,fn,step){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle=col;for(let yy=y;yy<y+h;yy+=step)for(let xx=x;xx<x+w;xx+=step){const v=clamp(fn((xx-x)/w,(yy-y)/h),0,1);if(v<=0.02)continue;g.beginPath();g.arc(xx+((Math.round((yy-y)/step)%2)?step/2:0),yy,maxR*Math.sqrt(v),0,TAU);g.fill();}g.restore();}
function fitText(g,txt,maxW,size,font){let s=size;g.font=`400 ${s}px ${font}`;while(g.measureText(txt).width>maxW&&s>6){s-=1;g.font=`400 ${s}px ${font}`;}return s;}
function wallChar(w){return w==='top'?st.wallTop:w==='left'?st.wallLeft:w==='right'?st.wallRight:st.wallBottom;}
function drawPoster(g,vj){const {W,H,bw,room}=G;const stock=vj?'#1a1206':'#f2b705',ink=vj?'#f7e7b8':INK,red=vj?'#ff4a3d':RED;
  g.fillStyle=stock;g.fillRect(0,0,W,H);
  // paper grain and print misregistration texture
  g.fillStyle=vj?'rgba(255,255,255,.02)':'rgba(0,0,0,.035)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1);
  // side columns: stacked billing lines
  const cols=[[0,bw+8],[W-bw-8,bw+8]];
  cols.forEach(([x0],ci)=>{g.save();g.beginPath();g.rect(x0,0,bw+8,H);g.clip();
    const cx=x0+(bw+8)/2,lines=ci===0?[['TONIGHT','anton',0.2,ink],['ALL','anton',0.26,red],['NIGHT','anton',0.26,ink],['DANCE','anton',0.2,red]]:[['SOUND','anton',0.2,red],['SYSTEM','anton',0.2,ink],['LIVE','anton',0.26,red],['ON STAGE','oswald',0.1,ink]];
    let y=34;lines.forEach(([t,f,sc,c],i)=>{const size=fitText(g,t,bw-16,bw*sc*1.6,f==='anton'?'Anton':'Oswald');g.fillStyle=c;g.textAlign='center';g.font=`400 ${size}px ${f==='anton'?'Anton':'Oswald'}`;
      if(!vj){g.save();g.fillStyle='rgba(20,20,20,.18)';g.fillText(t,cx+3,y+size*0.85+3);g.restore();}
      g.fillStyle=c;g.fillText(t,cx,y+size*0.85);y+=size*1.02+6;if(i===1){g.fillStyle=ink;g.fillRect(x0+14,y-2,bw-20,4);y+=12;}});
    // halftone photo-block: generated dot pattern of a speaker stack silhouette
    const hy=y+10,hh=Math.max(80,H-hy-70);halftone(g,x0+12,hy,bw-16,hh,vj?'rgba(247,231,184,.8)':'rgba(20,20,20,.85)',5.2,(u,v)=>{const sx=Math.abs(u-0.5);const box=sx<0.36&&v>0.05&&v<0.95;if(!box)return 0;const cone1=Math.hypot(u-0.5,(v-0.3)*1.0)<0.25,cone2=Math.hypot(u-0.5,(v-0.72)*1.0)<0.25;return cone1||cone2?0.15:0.85;},9);
    g.strokeStyle=ink;g.lineWidth=3;g.strokeRect(x0+12,hy,bw-16,hh);
    g.restore();});
  // starbursts
  [[bw*0.5,H-34,34],[W-bw*0.5,H-34,34]].forEach(([x,y,r],i)=>{star(g,x,y,r,r*0.62,14,-Math.PI/2);g.fillStyle=i?red:ink;g.fill();g.fillStyle=i?GOLD:CREAM;g.font=`400 ${r*0.42}px Anton`;g.textAlign='center';g.fillText(i?'DUB':'ECHO',x,y+r*0.15);});
  // top billing banner
  const bx=room.l,bwid=room.w;g.fillStyle=ink;g.fillRect(bx,10,bwid,54);g.fillStyle=red;g.fillRect(bx+5,15,bwid-10,3);
  g.fillStyle=GOLD;g.textAlign='center';const ts=fitText(g,'ECHO THROW',bwid*0.5,44,'Anton');g.font=`400 ${ts}px Anton`;g.fillText('ECHO THROW',room.l+room.w/2,52);
  g.fillStyle=CREAM;g.font=`500 12px Oswald`;g.textAlign='left';g.fillText('FOUND-SOUND DANCE · THE ECHO THROW',bx+14,34);g.textAlign='right';g.fillText('142 · MANIFESTO MACHINES',bx+bwid-14,34);
  // the room (dance floor) with wall bands
  g.fillStyle=vj?'#26190a':'#fbeecb';g.fillRect(room.l,room.t,room.w,room.h);
  halftone(g,room.l,room.t,room.w,room.h,vj?'rgba(255,90,60,.16)':'rgba(216,35,42,.13)',4,(u,v)=>0.25+0.5*Math.max(0,1-Math.hypot(u-0.5,v-0.55)*1.6),14);
  g.strokeStyle=ink;g.lineWidth=6;g.strokeRect(room.l,room.t,room.w,room.h);g.lineWidth=1.5;g.strokeRect(room.l+8,room.t+8,room.w-16,room.h-16);
  // wall character labels
  const lab=(txt,x,y,rot)=>{g.save();g.translate(x,y);g.rotate(rot);g.font=`500 13px Oswald`;const w=g.measureText(txt).width+16;g.fillStyle=ink;g.fillRect(-w/2,-11,w,20);g.fillStyle=GOLD;g.textAlign='center';g.fillText(txt,0,4);g.restore();};
  lab(`${WALLN.top} · ${CHARN[st.wallTop].toUpperCase()}`,room.l+room.w/2,room.t,0);
  lab(`${WALLN.bottom} · ${CHARN[st.wallBottom].toUpperCase()}`,room.l+room.w*0.8,room.b-18,0);
  lab(`${WALLN.left} · ${CHARN[st.wallLeft].toUpperCase()}`,room.l,room.t+room.h/2,-Math.PI/2);
  lab(`${WALLN.right} · ${CHARN[st.wallRight].toUpperCase()}`,room.r,room.t+room.h/2,Math.PI/2);
  // build meter at the bottom-left of the room
  const mx=room.l+18,my=room.b+18,mw=room.w*0.2;g.fillStyle=ink;g.fillRect(mx,my,mw,16);buildShown+=(build-buildShown)*0.15;
  g.fillStyle=build>=1?red:GOLD;g.fillRect(mx+2,my+2,(mw-4)*buildShown,12);g.fillStyle=ink;g.font=`500 12px Oswald`;g.textAlign='left';g.fillText(build>=1?'BUILD FULL':'BUILD',mx,my-5);
  // status bottom right
  g.textAlign='right';g.fillStyle=ink;g.font=`500 12px Oswald`;
  g.textAlign='center';g.fillText(`${Math.round(MM.bpm)} BPM · ${st.groove.toUpperCase()} · ECHO ${echoLabel().toUpperCase()} · THROWS ${throws} · ECHOES ${echoes} · ${inDrop?'THE DROP':breakdown?'DUB BREAKDOWN':MM.playing?'GROOVE':'PLAY OFF: THROWS STILL ECHO'}`,room.l+room.w/2,room.b+26);
  g.textAlign='left';}
function drawBall(g,x,y,r,vj,heldNow){g.save();g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x+4,y+5,r,r*0.8,0,0,TAU);g.fill();
  g.fillStyle=vj?'#ff4a3d':RED;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.strokeStyle=INK;g.lineWidth=3;g.stroke();
  g.fillStyle=CREAM;g.beginPath();g.arc(x,y,r*0.55,0,TAU);g.fill();g.strokeStyle=INK;g.lineWidth=2;g.stroke();g.fillStyle=INK;g.beginPath();g.arc(x,y,r*0.18,0,TAU);g.fill();
  if(heldNow){g.strokeStyle=INK;g.setLineDash([4,4]);g.lineWidth=1.5;g.beginPath();g.arc(x,y,r+8,0,TAU);g.stroke();g.setLineDash([]);}g.restore();}
function draw(ts){cv.fit();G=geom();const g=cv.g,vj=MMX.vjOn,lv=MMX.level();level+=(lv.rms-level)*0.25;const now=performance.now()/1000;
  drawPoster(g,vj);const {room,br}=G;
  g.save();g.beginPath();g.rect(room.l,room.t,room.w,room.h);g.clip();
  // ball paths
  balls.forEach(ball=>{const tau=MM.now-ball.t0;const P=ball.pts;
    g.strokeStyle=vj?'rgba(255,200,80,.55)':'rgba(20,20,20,.45)';g.lineWidth=2;g.setLineDash([6,5]);g.beginPath();P.forEach((p,j)=>j?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.stroke();g.setLineDash([]);
    let k=0;P.forEach(p=>{if(!p.wall)return;k++;const reached=tau>=p.tau;if(reached&&!ball.visualDone.has(k)){ball.visualDone.add(k);fx.push({x:p.x,y:p.y,life:1,k,wall:p.wall});}
      if(reached){g.fillStyle=k%2?RED:INK;star(g,p.x,p.y,12,6,10,0);g.fill();g.fillStyle=CREAM;g.font=`400 10px Oswald`;g.textAlign='center';g.fillText(String(k),p.x,p.y+3.5);}});
    if(tau>=0&&tau<=ball.stopAt-ball.t0+0.2){const p=ballAt(ball,tau);ball.trail.push({x:p.x,y:p.y});if(ball.trail.length>14)ball.trail.shift();
      ball.trail.forEach((q,j)=>{g.globalAlpha=j/ball.trail.length*0.35;g.fillStyle=RED;g.beginPath();g.arc(q.x,q.y,br*(0.3+0.6*j/ball.trail.length),0,TAU);g.fill();});g.globalAlpha=1;
      drawBall(g,p.x,p.y,br,vj,false);}});
  // bounce bursts
  fx=fx.filter(f=>{f.life-=0.018;if(f.life<=0)return false;g.globalAlpha=f.life;star(g,f.x,f.y,18+(1-f.life)*46,9+(1-f.life)*24,12,f.life*2);g.fillStyle=vj?'#ffd25a':GOLD;g.fill();g.strokeStyle=INK;g.lineWidth=2;g.stroke();
    g.fillStyle=INK;g.font=`400 15px Anton`;g.textAlign='center';{const txt=`ECHO ${f.k} · ${CHARN[wallChar(f.wall)].toUpperCase()}`;let lx=f.x,ly=f.y-26-(1-f.life)*20;if(f.wall==='top')ly=f.y+44;if(f.wall==='bottom')ly=f.y-44;const w=g.measureText(txt).width;if(f.wall==='right')lx=f.x-w/2-22;if(f.wall==='left')lx=f.x+w/2+22;g.fillText(txt,lx,ly);}g.globalAlpha=1;return true;});
  stopQueue=stopQueue.filter(s=>{s.life-=0.01;if(s.life<=0)return false;g.globalAlpha=s.life;g.fillStyle=INK;g.font=`400 20px Anton`;g.textAlign='center';g.fillText(s.full?'BALL AT REST · DROP ON THE NEXT BAR':s.ret?'BALL AT REST · DRY PHRASE RETURNS':'BALL AT REST',s.x,s.y-br-14);g.globalAlpha=1;return true;});
  // aim and the ready ball
  const flying=balls.some(b=>!b.stopped);const showHome=!held||true;
  const L=Math.min(room.w,room.h)*0.28;g.strokeStyle=INK;g.setLineDash([3,6]);g.lineWidth=2;g.beginPath();g.moveTo(G.hx,G.hy);g.lineTo(G.hx+Math.cos(aim)*L,G.hy+Math.sin(aim)*L);g.stroke();g.setLineDash([]);
  const ax=G.hx+Math.cos(aim)*L,ay=G.hy+Math.sin(aim)*L;g.fillStyle=INK;g.beginPath();g.moveTo(ax+Math.cos(aim)*12,ay+Math.sin(aim)*12);g.lineTo(ax+Math.cos(aim+2.5)*9,ay+Math.sin(aim+2.5)*9);g.lineTo(ax+Math.cos(aim-2.5)*9,ay+Math.sin(aim-2.5)*9);g.closePath();g.fill();
  if(held){g.strokeStyle=RED;g.lineWidth=3;g.beginPath();g.moveTo(G.hx,G.hy);g.lineTo(held.x,held.y);g.stroke();}
  drawBall(g,held?held.x:G.hx,held?held.y:G.hy,br*1.05,vj,!!held);
  g.fillStyle=INK;g.font=`500 12px Oswald`;g.textAlign='center';if(!vj)g.fillText('THE BALL',G.hx,G.hy+br+20);
  g.restore();
  if(vj){g.fillStyle=`rgba(255,230,160,${0.25+level*0.7})`;g.font=`400 ${W*0.12}px Anton`;g.textAlign='center';g.fillText(inDrop?'THE DROP':breakdown?'DUB BREAKDOWN':'ECHO THROW',W/2,H*0.5);}
  g.textAlign='left';}
const mk=(len,fn)=>{const c=MM.ctx,sr=c.sampleRate,b=c.createBuffer(1,(sr*len)|0,sr),d=b.getChannelData(0);let pk=0;for(let i=0;i<d.length;i++){const v=fn(i/sr,i);d[i]=Number.isFinite(v)?v:0;pk=Math.max(pk,Math.abs(d[i]));}for(let i=0;i<d.length;i++)d[i]*=0.8/(pk||1);return b;};
const F4=349.23;
const FBS={
  memoA:()=>{let ph=0;const sr=MM.ctx.sampleRate,syl=[[650,1100],[420,1900],[700,900],[380,2300]];return mk(1.5,t=>{const j=Math.min(3,Math.floor(t/0.36)),f0=F4*(j===1?1.12:j===3?0.94:1)*(1+0.012*Math.sin(TAU*5.2*t));ph+=TAU*f0/sr;let v=0;for(let h=1;h<24;h++){const f=h*f0;v+=(Math.exp(-(((f-syl[j][0])/120)**2))+0.5*Math.exp(-(((f-syl[j][1])/170)**2))+0.012)*Math.sin(h*ph);}const u=(t%0.36)/0.36;return v*Math.min(1,u*30)*Math.min(1,(1-u)*12+0.2)*Math.exp(-t*0.5);});},
  memoB:()=>{let ph=0,lp=0;const sr=MM.ctx.sampleRate;return mk(1.1,t=>{const f0=F4*1.5*(1-0.1*t);ph+=TAU*f0/sr;let v=0;for(let h=1;h<16;h++){const f=h*f0;v+=(Math.exp(-(((f-550)/180)**2))+0.7*Math.exp(-(((f-2100)/320)**2)))*Math.sin(h*ph);}return v*Math.min(1,t*60)*Math.exp(-t*1.6);});},
  bass:()=>mk(0.9,t=>{const f=F4/4;return (Math.sin(TAU*f*t)+0.5*Math.sin(TAU*f*2*t)+0.2*Math.sin(TAU*f*3*t))*Math.min(1,t*120)*Math.exp(-t*2.2);}),
  stab:()=>mk(1,t=>[0,3,7,10].reduce((s,n)=>s+Math.sin(TAU*F4*Math.pow(2,n/12)*t)+0.35*Math.sin(TAU*F4*2*Math.pow(2,n/12)*t),0)*Math.exp(-t*4)*Math.min(1,t*250)),
  clap:()=>mk(0.35,t=>{const e=[0,0.011,0.022].reduce((s,o)=>s+(t>=o?Math.exp(-(t-o)*90):0),0)+Math.exp(-t*14)*0.5;return (R()*2-1)*e;}),
  siren:()=>{let ph=0;const sr=MM.ctx.sampleRate;return mk(0.9,t=>{const f=F4*2*(1+0.25*Math.sin(TAU*6*t));ph+=TAU*f/sr;const sq=2*((ph/TAU)%1)-1;return sq*Math.min(1,t*80)*Math.exp(-t*1.8);});}};
const cfg={bpm:124,div:4,step,draw,start:()=>{},stop:()=>{inDrop=false;pendingDropStep=null;},onSamples:list=>{MMX.assign(list);},
  key:e=>{if(MMX.key(e))return;const k=e.key.toLowerCase();
    if(k==='g')side();else if(e.key==='ArrowLeft'){aim-=0.12;aimEdited=true;}else if(e.key==='ArrowRight'){aim+=0.12;aimEdited=true;}else if(e.key==='ArrowUp'){aim=-Math.PI/2;aimEdited=true;}else if(e.key==='ArrowDown'){aim=-Math.PI/2+(aim<-Math.PI/2?-1:1)*0.6;}
    else if(e.key==='Enter')keyThrow();else if(k==='p')pullDry();else if(k==='1'||k==='2'){st.chopSel=+k-1;MM.toast(`The ball throws ${+k===1?'voice memo A':'voice memo B'}`);}},
  setup(){MM.ensure();audio();Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());cv=MM.canvas('#cv');G=geom();syncDelay();
    MMX.init({state:st,slots:[['Voice memo A (the thrown phrase)','memoA'],['Voice memo B (second phrase)','memoB'],['Bass','bass'],['Chord stab','stab'],['Kick','kick'],['Clap','clap'],['Hat','hat'],['Dub siren','siren']].map(([label,kind],i)=>({label,kind,rv:[0.15,0.15,0.05,0.25,0.03,0.15,0.05,0.4][i],gain:[0.9,0.85,0.9,0.7,1,0.8,0.6,0.6][i]})),
      onSlot:i=>{MMX.fire(i,MM.now+0.02,{maxDur:1.2,dest:N.mix});},onTrim:()=>{},onPreset:()=>{syncDelay();},
      factory:fac(),extra:{get:()=>({aim}),set:x=>{if(x&&x.aim!=null)aim=+x.aim;}},
      keys:[['flick the ball','press on the ball at the bottom of the room, drag quickly and let go: the release sets speed and direction'],['click the ball','a gentle throw along the aim arrow'],['arrow left / right','aim the throw'],['Enter','throw along the aim arrow'],['P','pull the dry phrase away (dub breakdown) or bring it back'],['1, 2','voice memo A or B'],['G','settings drawer'],['F','poster VJ view']],
      midiHelp:'Notes throw the ball: the note sets the direction around the circle of twelve and the velocity the strength. CC 2 sets the echo feedback.',
      midi:(n,v,on)=>{if(!on)return;touch();aim=-Math.PI/2+((n%12)-6)/12*Math.PI*0.9;throwBall(Math.cos(aim)*(500+v*1700),Math.sin(aim)*(500+v*1700),true);}});
    MMX.vj('#view');const C=[0,1,2,3].map(k=>MM.$('#c'+k));
    const WC=[['plain','plain'],['filtered','filtered'],['up','octave up'],['down','octave down']];
    MMX.ctl(C[0],'echo',{type:'select',label:'Echo spacing',options:[['8','1/8 (quantised)'],['dotted8','dotted 1/8 (quantised)'],['4','1/4 (quantised)'],['free','free: wall distance and ball speed']],on:syncDelay});
    MMX.ctl(C[0],'freeTime',{label:'Free echo time (s)',min:0.1,max:1.2,on:syncDelay});MMX.ctl(C[0],'feedback',{label:'Dub echo feedback',min:0,max:0.85,cc:2,on:syncDelay});
    MMX.ctl(C[0],'decay',{label:'Repeat decay per bounce',min:0.4,max:0.95});MMX.ctl(C[0],'dark',{label:'Darkening per bounce',min:0,max:1});
    MMX.ctl(C[1],'wallTop',{type:'select',label:'Top wall',options:WC});MMX.ctl(C[1],'wallRight',{type:'select',label:'Right wall',options:WC});MMX.ctl(C[1],'wallBottom',{type:'select',label:'Bottom wall',options:WC});MMX.ctl(C[1],'wallLeft',{type:'select',label:'Left wall',options:WC});
    MMX.ctl(C[2],'friction',{label:'Floor friction (ball slows)',min:0,max:1});MMX.ctl(C[2],'maxBounces',{label:'Longest echo tail (bounces)',min:2,max:24,step:1});
    MMX.ctl(C[2],'dryReturn',{type:'select',label:'Dry phrase when the ball stops',options:[['always','dry phrase returns'],['full','returns only if the build is full'],['never','echoes only']]});
    MMX.ctl(C[2],'buildRate',{label:'Build per throw',min:0.1,max:1});MMX.ctl(C[2],'dropBars',{label:'Drop length (bars)',min:2,max:32,step:1});
    MMX.ctl(C[3],'tempo',{label:'Tempo',min:90,max:145,step:1,on:v=>{MM.bpm=v;syncDelay();}});MMX.ctl(C[3],'groove',{type:'select',label:'Groove',options:[['house','Four to the floor house'],['garage','Two-step garage']]});
    MMX.ctl(C[3],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});MMX.ctl(C[3],'scale',{type:'select',label:'Scale',options:[['minor','minor'],['dorian','dorian'],['major','major'],['minpent','minor pentatonic'],['phrygian','phrygian']]});
    [['echoLv','Echo repeats'],['dry','Dry phrase'],['drums','Drums'],['bass','Bass'],['stab','Chord stab'],['siren','Dub siren'],['lv','Level']].forEach(([k,l])=>MMX.ctl(C[3],k,{label:l,min:0,max:1.5}));
    MM.drag(MM.$('#cv'),hit);MM.$('#gear').onclick=()=>side();
  }};
function fac(){const b0=JSON.parse(JSON.stringify(st)),P0=o=>({full:{params:Object.assign({},b0,o),extra:null}});
  return{'Sound-system dance (default)':{},'Dotted echo, garage swing':P0({echo:'dotted8',groove:'garage',tempo:132}),'Quarter-note echo, long tail':P0({echo:'4',decay:0.85,friction:0.2,maxBounces:20}),'Free echo, fast walls':P0({echo:'free',freeTime:0.3}),'Dub breakdown, heavy feedback':P0({feedback:0.7,dark:0.9,wallTop:'filtered',wallLeft:'down',wallRight:'up'})};}
MM.init(cfg);
