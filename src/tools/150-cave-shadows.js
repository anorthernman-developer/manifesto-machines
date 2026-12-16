/*META
{"title": "Cave Shadows", "deep": true, "category": "nature/philosophy", "date": "2026-12-16",
"interaction": "Moving a lamp to cast shadows (shadow play), with an optional webcam silhouette: six objects stand on a low wall behind you and a fire burns further back; their shadows fall on the cave wall in front of you, and only the shadows make sound. Drag the fire left and right and the shadows slide and spread, which changes the rhythm; drag it nearer or further and they grow, shrink and climb the wall, which changes their pitch and loudness. The flicker of the fire sweeps the wall and plays each shadow as it passes. Turn round (T) to hear the objects themselves, clear and true, instead of their muffled, echoing shadows. If you allow the camera, your own silhouette joins the shadows on the wall; it is read in the browser and never recorded or sent anywhere.",
"interaction_family": "Moving a lamp to cast shadows",
"kicker": "NATURE AND PHILOSOPHY · THE ALLEGORY OF THE CAVE: HEARING ONLY THE SHADOWS",
"bpm": 84,
"idea": "In the allegory of the cave, from the Republic (about 375 BCE), prisoners chained since birth face a cave wall. Behind them a fire burns, and between the fire and their backs people carry objects along a low wall. The prisoners see only the shadows on the wall and hear only echoes, and they take these for reality. One prisoner is freed, turns round, sees the fire and the objects, and later climbs out into the sunlight. Cave Shadows turns this into an instrument: the objects are your sounds, the fire is a lamp you move, and what you hear is their shadows on the wall, muffled and echoing, until you turn round and hear the objects themselves.",
"controls": "8 slots (six objects: a jug, a bird, a horse, a tree, a figure and a wheel; your camera shadow; the fire); scan length (how often the flicker sweeps the wall), wall rows (how many scale degrees the wall holds), shadow spread, notes while the lamp moves, shadow muffling and cave echo, turning round; camera sensitivity and a fresh background; tempo, key and scale; levels; a full-screen black-figure VJ view.",
"how": "The top of the screen is the cave wall; below the meander border, behind you, six objects stand on a low wall and a fire burns further back. Each object is one sample slot. Drag the fire: left and right moves and spreads the shadows along the wall, nearer to the objects makes the shadows bigger and further away makes them smaller, and higher or lower moves them up and down the wall. Only the shadows sound: the higher a shadow's top reaches on the wall, the higher its note, and the bigger it is, the louder. While you drag the fire, every shadow that changes row on the wall plays its new note. PLAY lets the fire flicker: a bright sweep crosses the wall and plays each shadow as it passes, so the shadows' positions are the rhythm. Drag an object along the low wall to move its shadow, and click a shadow on the wall to hear it. Press T (or click TURN ROUND) to hear the objects themselves: clear, dry, at their own pitches. USE CAMERA (optional) adds your own silhouette as shadows on the wall, read only in this browser. Arrow keys move the fire, Enter sounds every shadow at once, B takes a fresh camera background. Settings (G) hold the wall, the fire and the camera; the deck (D) holds your sounds with the S and E trim handles; F is the full-screen view.",
"play": "Moving a light to cast shadows is exactly the situation in the allegory: what you hear is never the thing itself but its projection, and you control the projection, not the things. The gesture is simple and physical (anyone who has made shadow animals with a torch knows it), and it shows how one cause, the position of the fire, changes everything on the wall at once: size, height, spacing, and so pitch, loudness and rhythm. Turning round is the turn the freed prisoner makes, from shadows to things.",
"fonts": "family=Marcellus+SC&family=Alegreya:ital,wght@0,400;0,700;1,400",
"try": ["Load six short sounds of your own, one per object (a cup tapped with a spoon for the jug, a whistle for the bird, a knock for the horse, a rustle for the tree, your voice for the figure, a bike bell for the wheel), and trim each with the S and E handles. Press PLAY and move the fire slowly: the same six sounds become a different melody and rhythm every time the shadows move.", "Load a single sustained note (a sung 'ah', a bowed string) into all six objects and turn shadow muffling up: the wall becomes a choir of muffled echoes. Press T to turn round and hear the clear, unfiltered note, then turn back.", "Allow the camera, stand back and move slowly: your silhouette is read as up to eight extra shadows playing slot 7. Load a sound of your own voice into slot 7, so that your own shadow sings with your own voice."],
"manifesto": {"name": "The allegory of the cave (Republic, Book VII): prisoners who see only shadows of objects on a cave wall take them for reality, until one is freed, turns round and climbs out into the light", "short": "The allegory of the cave", "author": "Inspired by the allegory of the cave in Plato's Republic, Book VII", "year": "about 375 BCE", "where": "Athens",
"ideas": ["In our words: the prisoners have faced the wall all their lives. A fire burns behind them, and between the fire and the prisoners, objects are carried along a low wall, so their shadows fall on the cave wall in front.", "In our words: the prisoners see only shadows and hear only echoes bouncing off the wall, and they give names to the shadows as if they were the real things.", "In our words: a prisoner who is freed and turns round is first dazzled and confused by the fire and the objects; seeing the source is painful before it is clarifying.", "In our words: climbing out into daylight, the freed prisoner learns to see real things, and at last the sun itself, which the allegory uses as an image of the source of understanding.", "In our words: the allegory asks how much of what we take as real is a projection shaped by a light we cannot see, and whether we would want to turn round if we could."],
"quotes": [],
"system": "Each object stands at a position along the low wall. Its shadow on the cave wall is a central projection from the fire: the horizontal distance from the fire to the object is stretched by a factor that grows as the fire comes nearer the objects (times SHADOW SPREAD), and the shadow's size grows with the same factor. The fire's depth behind the low wall sets how high the shadows fall on the cave wall. The wall is divided into WALL ROWS scale degrees from bottom to top; a shadow plays the degree of the row its top reaches, louder the bigger it is. In shadow mode the sound is low-pass filtered (SHADOW MUFFLING), given extra reverb (CAVE ECHO) and a little flicker in pitch; turned round, each object plays dry at its own fixed degree. While the fire is dragged, a shadow that changes row plays at once. While PLAY runs, the flicker sweeps the wall once every SCAN LENGTH beats and each shadow plays when the sweep reaches its centre. With the camera on, a small grey picture (64 by 48 pixels) is compared with a stored background in the browser; the changed pixels are your silhouette, divided into eight bands that the sweep plays on slot 7.",
"dubious": "The allegory is a philosophical image, not a description of real caves or of how shadows sound. The pitches, loudness and rhythms here are this tool's own mapping. Plato's text is ancient and public domain, but no translation is quoted here; every summary is in our own words."},
"design": {"name": "Black-figure pottery: Greek vase painting in which figures are painted in black slip on the orange clay, with details scratched through the black so the clay shows, added red and white, and bands of meander and palmette ornament", "short": "Black-figure vase painting", "who": "Potters and vase painters of Corinth and Athens", "era": "7th to 5th centuries BCE",
"hallmarks": ["Flat black silhouettes on warm orange clay, read by their outline; here the shadows on the cave wall are black figures on a terracotta ground.", "Details incised through the black so thin lines of clay show; here each shadow carries fine scratched orange lines (an eye, a mane, spokes, leaves).", "Bands of meander (Greek key) and palmette ornament dividing the surface into friezes, with touches of added red and white; here a meander band divides the wall from the space behind you, where the objects stand in reverse, orange on black, and the fire is added red and white."],
"works": ["Look up Athenian black-figure amphorae of the sixth century BCE in museum collections", "Search for Corinthian black-figure pottery and its animal friezes", "Look up how incision and added colour were used in black-figure technique, and how the later red-figure technique reversed it"]}}
*/
/*CSS
:root{--bg:#c8682e;--fg:#17110d;--acc:#9e2a1f;--bar-bg:#17110d;--bar-fg:#e9b27c;--bar-font:'Marcellus SC',serif;--learn-font:'Alegreya',serif;--learn-bg:#f3e2cc;--deck-bg:#f3e2cc;--deck-fg:#17110d}
#view{position:absolute;inset:0;overflow:hidden;background:#c8682e}#cv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
#hint{position:absolute;left:50%;top:14px;transform:translateX(-50%);background:#17110d;color:#e9b27c;font:16px 'Marcellus SC',serif;letter-spacing:.04em;padding:6px 18px;border:1px solid #e9b27c;pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear,#cam,#turn{position:absolute;top:18px;z-index:21;font:13px 'Marcellus SC',serif;letter-spacing:.08em;background:#17110d;color:#e9b27c;border:1px solid #e9b27c;padding:4px 12px;cursor:pointer}#gear{left:18px}#cam{right:18px}#turn{right:18px;top:52px}#cam.on,#turn.on{background:#e9b27c;color:#17110d}
#side{position:absolute;left:0;top:0;bottom:0;width:330px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:56px 14px 14px;background:#f3e2cc;border-right:2px solid #17110d;font:14px 'Alegreya',serif;color:#17110d}#side.open{transform:none}
#side h3{font:15px 'Marcellus SC',serif;color:#9e2a1f;margin:14px 0 4px;letter-spacing:.1em;border-bottom:1px solid #17110d}
#side .mmx-ctl{grid-template-columns:130px 1fr 44px;font:13px 'Alegreya',serif}#side .mmx-ctl select{grid-column:2/4;min-width:0}
#mm-learn-dlg h2{font:28px/1.2 'Marcellus SC',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side,body.mmx-vj #cam,body.mmx-vj #turn{display:none}
#mm-toast{top:90px;bottom:auto;left:auto;right:30px;transform:none}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Cave Shadows: six objects and a fire behind you cast shadows on a cave wall; drag the fire to move the shadows, which are the only things you hear"></canvas>
<div id="hint">Drag the fire (below the border): only the shadows on the wall make sound</div><button id="gear" title="G: settings">SETTINGS</button><button id="cam" title="Optional: your silhouette joins the shadows. Read in this browser only; nothing is recorded or uploaded">USE CAMERA (OPTIONAL)</button><button id="turn" title="T: hear the objects themselves">TURN ROUND</button></div>
<div id="side"><h3>THE WALL</h3><div id="c0"></div><h3>THE FIRE AND THE ECHO</h3><div id="c1"></div><h3>CAMERA (OPTIONAL)</h3><div id="c2"></div><h3>TEMPO AND KEY</h3><div id="c4"></div><h3>LEVELS</h3><div id="c3"></div></div>
*/
const TAU=Math.PI*2,R=Math.random,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const st=MMX.bind({scanBeats:2,rows:10,spread:1,dragNotes:true,cut:1400,echo:0.5,turned:false,camSens:0.5,camBands:8,tempo:84,key:9,scale:'minor',objLv:0.9,camLv:0.8,fireLv:0.35,lv:0.95});
const KINDS=[['jug',0.9,0],['bird',0.55,4],['horse',0.8,2],['tree',1.1,5],['figure',1,3],['wheel',0.7,1]];
let cv,G,N={},touched=false,objs=[],lamp={x:0.5,y:0.72},drag=null,shadows=[],camS=[],level=0,lastFrame=0,startT=0,plays=0,dragPlays=0,turns=0,cam=null,camMask=null,grain=null,sweepX=-1,flick=0;
function side(on){const s=MM.$('#side');s.classList.toggle('open',on??!s.classList.contains('open'));}
function touch(){if(!touched){touched=true;MM.$('#hint').classList.add('gone');}}
function beat(){return 60/MM.bpm;}
function semis(d){return MM.deg(d,st.scale,st.key)-(st.key>5?12:0);}
function resetObjs(){objs=KINDS.map(([kind,h,deg],i)=>({kind,h,deg,x:0.12+i*0.152,slot:i,row:-1,last:0}));}
/* ---------- geometry: the wall above, the space behind you below ---------- */
function geom(){const W=cv.w,H=cv.h,wallTop=H*0.05,wallBot=H*0.63,border=H*0.67,parapet=H*0.78,back=H*0.98,os=Math.min(H*0.09,W*0.06);return{W,H,wallTop,wallBot,border,parapet,back,os};}
function lampPx(){return{x:lamp.x*G.W,y:G.parapet+(G.back-G.parapet)*lamp.y};}
function project(){const L=lampPx(),depth=lamp.y,out=[];objs.forEach(o=>{const ox=o.x*G.W,d=Math.hypot(ox-L.x,(G.parapet-L.y)*2.2)/G.W;const k=clamp(st.spread*0.1/Math.max(0.02,d),0.3,4.5);
  const sx=ox+(ox-L.x)*k*0.55,size=G.os*o.h*(1+k)*0.75,base=G.wallBot-(G.wallBot-G.wallTop)*(0.05+0.5*depth),top=base-size*1.6;
  const row=clamp(Math.floor((G.wallBot-top)/(G.wallBot-G.wallTop)*st.rows),0,Math.round(st.rows)-1);out.push({o,sx,base,size,top,row,k,on:sx>-size&&sx<G.W+size&&top<G.wallBot});});return out;}
/* ---------- sound ---------- */
function sound(sh,t,gainK){const o=sh.o;plays++;if(st.turned){MMX.fire(o.slot,t,{semis:semis(o.deg),gain:st.objLv*st.lv*(gainK||1),maxDur:beat()*1.6,dest:N.mix,rev:0.02});}
  else{const sz=clamp(sh.size/(G.os*2.2),0.2,1.4);MMX.fire(o.slot,t,{semis:semis(sh.row)+(R()-0.5)*0.3,gain:st.objLv*st.lv*(0.4+0.6*sz)*(gainK||1),maxDur:beat()*(0.8+sz),dest:N.mix,cut:st.cut*(1.3-sz*0.4),rev:st.echo,dly:st.echo*0.3});}
  o.last=1;}
function camSound(b,t){plays++;MMX.fire(6,t,{semis:semis(b.row),gain:st.camLv*st.lv*(0.5+b.cov),maxDur:beat()*0.9,dest:N.mix,cut:st.turned?20000:st.cut,rev:st.echo});b.last=1;}
function crackle(t){if(st.fireLv>0)MMX.fire(7,t,{gain:st.fireLv*st.lv*(0.5+R()*0.5),pos:R()*0.8,maxDur:0.25+R()*0.3,dest:N.mix,rev:0.2});}
function step(i,t,sd){const P=Math.max(1,Math.round(st.scanBeats*4)),k=i%P,f0=k/P,f1=(k+1)/P;if(k===0)startT=t;
  shadows.forEach(sh=>{if(!sh.on)return;const f=sh.sx/G.W;if(f>=f0&&f<f1)sound(sh,t+(f-f0)*P*sd);});
  if(cam&&camS.length)camS.forEach(b=>{const f=b.x;if(b.cov>0.04&&f>=f0&&f<f1)camSound(b,t+(f-f0)*P*sd);});
  if(R()<0.18)crackle(t+R()*sd);}
/* ---------- pointer: the fire, the objects, the shadows ---------- */
function hit(x,y,ph){if(!G)return;touch();
  if(ph==='down'){const L=lampPx();if(Math.hypot(x-L.x,y-L.y)<34||(y>G.border&&!objAt(x,y))){drag={lamp:true};moveLamp(x,y);return;}
    const o=objAt(x,y);if(o){drag={obj:o};return;}
    if(y<G.wallBot){let best=null,bd=1e9;shadows.forEach(sh=>{if(!sh.on)return;const d=Math.hypot(x-sh.sx,y-(sh.base-sh.size*0.8));if(d<bd&&d<sh.size*1.2){bd=d;best=sh;}});if(best){sound(best,MM.now+0.01,1.1);MM.toast(`The shadow of the ${best.o.kind}: row ${best.row+1} of the wall`);}}
    return;}
  if(!drag)return;
  if(ph==='move'){if(drag.lamp)moveLamp(x,y);else if(drag.obj){drag.obj.x=clamp(x/G.W,0.03,0.97);afterMove();}return;}
  if(ph==='up')drag=null;}
function objAt(x,y){let best=null;objs.forEach(o=>{const ox=o.x*G.W,h=G.os*o.h*1.6;if(Math.abs(x-ox)<G.os*0.7&&y<G.parapet+6&&y>G.parapet-h-10)best=o;});return best;}
function moveLamp(x,y){lamp.x=clamp(x/G.W,0.02,0.98);lamp.y=clamp((y-G.parapet)/(G.back-G.parapet),0.12,1);afterMove();if(R()<0.15)crackle(MM.now+0.01);}
function afterMove(){const old=new Map(shadows.map(s=>[s.o,s.row]));shadows=project();if(!st.dragNotes)return;const now=performance.now()/1000;
  shadows.forEach((sh,j)=>{const r0=old.get(sh.o);if(sh.on&&r0!=null&&r0!==sh.row&&now-(sh.o.lt||0)>0.07){sh.o.lt=now;dragPlays++;sound(sh,MM.now+0.005+j*0.004,0.8);}});}
function turn(on){st.turned=on??!st.turned;MMX.refresh();turns++;MM.$('#turn').classList.toggle('on',st.turned);MM.$('#turn').textContent=st.turned?'FACE THE WALL':'TURN ROUND';
  MM.toast(st.turned?'Turned round: you hear the objects themselves, clear and at their own pitches':'Facing the wall again: you hear only the shadows');
  const t=MM.now+0.02;objs.forEach((o,j)=>{const sh=shadows.find(s=>s.o===o);if(sh)sound(sh,t+j*0.09,0.7);});}
/* ---------- the optional camera: a silhouette, read locally ---------- */
async function toggleCam(){const b=MM.$('#cam');touch();if(cam){cam.stream.getTracks().forEach(t=>t.stop());cam=null;camS=[];camMask=null;b.textContent='USE CAMERA (OPTIONAL)';b.classList.remove('on');MM.toast('Camera off');return;}
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){MM.toast('No camera here: drag the fire instead');return;}
  try{const stream=await navigator.mediaDevices.getUserMedia({video:{width:160,height:120},audio:false});const v=document.createElement('video');v.muted=true;v.playsInline=true;v.srcObject=stream;await v.play();
    const c=document.createElement('canvas');c.width=64;c.height=48;cam={stream,v,c,g:c.getContext('2d',{willReadFrequently:true}),bg:null,n:0};b.textContent='STOP CAMERA';b.classList.add('on');
    MM.toast('Camera on: step back for a second while it learns the empty room, then move. It is read in this browser only; nothing is recorded or uploaded');}
  catch(e){MM.toast('The camera was not allowed: drag the fire instead');}}
function readCam(){if(!cam||cam.v.readyState<2)return;cam.g.save();cam.g.scale(-1,1);cam.g.drawImage(cam.v,-64,0,64,48);cam.g.restore();const d=cam.g.getImageData(0,0,64,48).data,L=new Float32Array(64*48);for(let i=0;i<L.length;i++)L[i]=(d[i*4]*0.3+d[i*4+1]*0.59+d[i*4+2]*0.11)/255;
  cam.n++;if(!cam.bg||cam.n<25){cam.bg=cam.bg?cam.bg.map((v,i)=>v*0.8+L[i]*0.2):L;return;}
  const th=0.25-st.camSens*0.2,M=new Uint8Array(64*48);for(let i=0;i<L.length;i++)M[i]=Math.abs(L[i]-cam.bg[i])>th?1:0;camMask=M;
  const nb=Math.round(st.camBands),bw=64/nb,old=camS;camS=[];for(let b=0;b<nb;b++){let top=48,cnt=0;for(let y=0;y<48;y++){let rc=0;for(let x=Math.floor(b*bw);x<Math.floor((b+1)*bw);x++)rc+=M[y*64+x];if(rc>=2&&y<top)top=y;cnt+=rc;}
    const cov=cnt/(bw*48),row=clamp(Math.floor((48-top)/48*st.rows),0,Math.round(st.rows)-1);camS.push({x:(b+0.5)/nb,row,cov,top,last:old[b]?old[b].last:0});}}
/* ---------- drawing: black-figure ---------- */
function shape(g,kind,x,y,s,col,inc){g.fillStyle=col;g.strokeStyle=col;g.beginPath();
  if(kind==='jug'){g.ellipse(x,y-s*0.7,s*0.42,s*0.6,0,0,TAU);g.rect(x-s*0.13,y-s*1.55,s*0.26,s*0.4);g.ellipse(x,y-s*1.55,s*0.24,s*0.07,0,0,TAU);g.fill();g.lineWidth=s*0.07;g.beginPath();g.arc(x-s*0.36,y-s*1.12,s*0.17,Math.PI*0.5,Math.PI*1.5);g.moveTo(x+s*0.36,y-s*1.29);g.arc(x+s*0.36,y-s*1.12,s*0.17,-Math.PI*0.5,Math.PI*0.5);g.stroke();g.beginPath();g.rect(x-s*0.2,y-s*0.12,s*0.4,s*0.12);g.fill();
    if(inc){g.strokeStyle=inc;g.lineWidth=1.2;g.beginPath();g.moveTo(x-s*0.36,y-s*0.75);g.lineTo(x+s*0.36,y-s*0.75);g.moveTo(x-s*0.3,y-s*0.55);g.lineTo(x+s*0.3,y-s*0.55);g.stroke();}}
  else if(kind==='bird'){g.ellipse(x,y-s*0.55,s*0.45,s*0.2,-0.15,0,TAU);g.moveTo(x-s*0.1,y-s*0.6);g.lineTo(x-s*0.45,y-s*1.2);g.lineTo(x+s*0.2,y-s*0.65);g.moveTo(x+s*0.38,y-s*0.68);g.arc(x+s*0.42,y-s*0.72,s*0.13,0,TAU);g.fill();g.beginPath();g.moveTo(x+s*0.53,y-s*0.75);g.lineTo(x+s*0.72,y-s*0.7);g.lineTo(x+s*0.53,y-s*0.66);g.moveTo(x-s*0.4,y-s*0.5);g.lineTo(x-s*0.75,y-s*0.62);g.lineTo(x-s*0.7,y-s*0.4);g.fill();g.lineWidth=s*0.04;g.beginPath();g.moveTo(x,y-s*0.37);g.lineTo(x,y);g.stroke();
    if(inc){g.fillStyle=inc;g.beginPath();g.arc(x+s*0.45,y-s*0.75,s*0.03,0,TAU);g.fill();}}
  else if(kind==='horse'){g.ellipse(x,y-s*0.75,s*0.5,s*0.22,0,0,TAU);g.fill();g.lineWidth=s*0.09;g.beginPath();[-0.38,-0.25,0.28,0.4].forEach(dx=>{g.moveTo(x+dx*s,y-s*0.7);g.lineTo(x+dx*s+s*0.03,y);});g.moveTo(x+s*0.38,y-s*0.85);g.lineTo(x+s*0.6,y-s*1.3);g.stroke();g.beginPath();g.ellipse(x+s*0.72,y-s*1.3,s*0.2,s*0.09,0.5,0,TAU);g.fill();g.lineWidth=s*0.05;g.beginPath();g.moveTo(x-s*0.48,y-s*0.8);g.quadraticCurveTo(x-s*0.75,y-s*0.6,x-s*0.7,y-s*0.3);g.stroke();
    if(inc){g.strokeStyle=inc;g.lineWidth=1.2;g.beginPath();g.moveTo(x+s*0.42,y-s*0.95);g.lineTo(x+s*0.6,y-s*1.38);g.moveTo(x-s*0.3,y-s*0.78);g.lineTo(x+s*0.3,y-s*0.78);g.stroke();}}
  else if(kind==='tree'){g.rect(x-s*0.08,y-s*0.8,s*0.16,s*0.8);g.arc(x,y-s*1.25,s*0.42,0,TAU);g.moveTo(x-s*0.3,y-s*0.95);g.arc(x-s*0.3,y-s*0.95,s*0.28,0,TAU);g.moveTo(x+s*0.3,y-s*0.95);g.arc(x+s*0.3,y-s*0.95,s*0.28,0,TAU);g.fill();
    if(inc){g.strokeStyle=inc;g.lineWidth=1.1;for(let k=0;k<5;k++){const a=-2.6+k*0.5;g.beginPath();g.moveTo(x,y-s*0.9);g.lineTo(x+Math.cos(a)*s*0.45,y-s*1.25+Math.sin(a)*s*0.3);g.stroke();}}}
  else if(kind==='figure'){g.arc(x,y-s*1.45,s*0.16,0,TAU);g.moveTo(x-s*0.2,y-s*1.25);g.lineTo(x+s*0.2,y-s*1.25);g.lineTo(x+s*0.3,y-s*0.35);g.lineTo(x-s*0.3,y-s*0.35);g.closePath();g.fill();g.lineWidth=s*0.08;g.beginPath();g.moveTo(x-s*0.18,y-s*1.2);g.lineTo(x-s*0.45,y-s*0.8);g.moveTo(x+s*0.18,y-s*1.2);g.lineTo(x+s*0.5,y-s*1.5);g.moveTo(x-s*0.12,y-s*0.4);g.lineTo(x-s*0.15,y);g.moveTo(x+s*0.12,y-s*0.4);g.lineTo(x+s*0.18,y);g.stroke();
    if(inc){g.strokeStyle=inc;g.lineWidth=1.1;g.beginPath();g.moveTo(x-s*0.24,y-s*0.9);g.lineTo(x+s*0.24,y-s*0.9);g.moveTo(x-s*0.27,y-s*0.6);g.lineTo(x+s*0.27,y-s*0.6);g.stroke();}}
  else{g.lineWidth=s*0.1;g.arc(x,y-s*0.55,s*0.5,0,TAU);g.stroke();g.lineWidth=s*0.05;for(let k=0;k<4;k++){const a=k*Math.PI/4;g.beginPath();g.moveTo(x+Math.cos(a)*s*0.5,y-s*0.55+Math.sin(a)*s*0.5);g.lineTo(x-Math.cos(a)*s*0.5,y-s*0.55-Math.sin(a)*s*0.5);g.stroke();}g.beginPath();g.arc(x,y-s*0.55,s*0.1,0,TAU);g.fill();}}
function meander(g,x0,y,w,h,col){g.strokeStyle=col;g.lineWidth=Math.max(1.5,h*0.12);const u=h;g.beginPath();for(let x=x0;x<x0+w;x+=u*1.5){g.moveTo(x,y+u);g.lineTo(x,y);g.lineTo(x+u,y);g.lineTo(x+u,y+u*0.66);g.lineTo(x+u*0.33,y+u*0.66);g.lineTo(x+u*0.33,y+u*0.33);g.lineTo(x+u*0.66,y+u*0.33);}g.stroke();}
function makeGrain(W,H){const c=document.createElement('canvas');c.width=Math.max(1,W|0);c.height=Math.max(1,H|0);const g=c.getContext('2d');const gr=g.createRadialGradient(W/2,H*0.3,10,W/2,H*0.3,W*0.7);gr.addColorStop(0,'#d77a3b');gr.addColorStop(1,'#b45a28');g.fillStyle=gr;g.fillRect(0,0,W,H);
  for(let i=0;i<W*H/80;i++){g.fillStyle=`rgba(${R()<0.5?'60,25,10':'255,200,150'},${R()*0.07})`;g.fillRect(R()*W,R()*H,1+R()*2,1);}return c;}
function draw(ts){cv.fit();G=geom();const g=cv.g,vj=MMX.vjOn,{W,H,wallTop,wallBot,border,parapet,back,os}=G;const now=performance.now()/1000,dt=Math.min(0.05,lastFrame?now-lastFrame:0.016);lastFrame=now;
  const lv=MMX.level();level+=(lv.rms-level)*0.25;if(cam&&Math.floor(now*15)!==draw.cf){draw.cf=Math.floor(now*15);readCam();}
  shadows=project();flick=0.9+0.1*Math.sin(now*13)*Math.sin(now*7.3);
  if(!grain||grain.width!==Math.round(W))grain=makeGrain(W,H);g.drawImage(grain,0,0,W,H);
  // the cave wall and its rows
  const turned=st.turned;g.fillStyle=turned?'rgba(23,17,13,.35)':`rgba(255,220,170,${0.05+0.08*flick})`;g.fillRect(0,wallTop,W,wallBot-wallTop);
  if(!vj){g.strokeStyle='rgba(60,25,10,.18)';g.lineWidth=1;for(let r=1;r<st.rows;r++){const y=wallBot-(wallBot-wallTop)*r/st.rows;g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}}
  // the flicker sweep
  if(MM.playing){const P=Math.max(1,Math.round(st.scanBeats*4))*beat()/4,f=((MM.now-startT)/P)%1;sweepX=(f<0?f+1:f)*W;const gr=g.createLinearGradient(sweepX-60,0,sweepX+20,0);gr.addColorStop(0,'rgba(255,230,170,0)');gr.addColorStop(1,`rgba(255,240,200,${turned?0.1:0.35})`);g.fillStyle=gr;g.fillRect(sweepX-60,wallTop,80,wallBot-wallTop);}
  // camera silhouette
  if(cam&&camMask&&!turned){const cw=W/64,chh=(wallBot-wallTop)/48;g.fillStyle='rgba(23,17,13,.8)';for(let y=0;y<48;y++)for(let x=0;x<64;x++)if(camMask[y*64+x])g.fillRect(x*cw,wallTop+y*chh,cw+0.5,chh+0.5);}
  // shadows: black figures with incised lines
  g.save();g.beginPath();g.rect(0,wallTop,W,wallBot-wallTop);g.clip();
  shadows.forEach(sh=>{if(!sh.on)return;const a=turned?0.25:1,s=sh.size*(1+sh.o.last*0.06);g.globalAlpha=0.25*a;shape(g,sh.o.kind,sh.sx,sh.base,s*1.08,'#17110d');g.globalAlpha=0.95*a;shape(g,sh.o.kind,sh.sx,sh.base,s,'#17110d',vj?'#e9b27c':'#c8682e');g.globalAlpha=1;
    if(sh.o.last>0.05){g.fillStyle=`rgba(158,42,31,${sh.o.last*0.8})`;g.fillRect(sh.sx-s*0.5,sh.base+4,s,4);}});
  g.restore();
  // the meander border
  g.fillStyle='#17110d';g.fillRect(0,wallBot+2,W,border-wallBot-2);meander(g,6,wallBot+(border-wallBot)*0.2,W,(border-wallBot)*0.6,'#c8682e');
  // behind you: the low wall, the objects (reversed: orange on black) and the fire
  g.fillStyle=vj?'#0d0907':'#17110d';g.fillRect(0,border,W,H-border);
  g.fillStyle='#3a2416';g.fillRect(0,parapet,W,8);
  objs.forEach(o=>{const lit=st.turned?1:0.75;g.globalAlpha=lit;shape(g,o.kind,o.x*W,parapet,os*o.h*0.85,turned?'#f0a868':'#c8682e','#17110d');g.globalAlpha=1;if(o.last>0.05){g.fillStyle=`rgba(255,240,210,${o.last})`;g.beginPath();g.arc(o.x*W,parapet+14,3,0,TAU);g.fill();}o.last=Math.max(0,o.last-dt*2.5);});
  camS.forEach(b=>b.last=Math.max(0,(b.last||0)-dt*2.5));
  {const L=lampPx(),fl=1+0.25*Math.sin(now*17)+level*1.5;g.fillStyle='rgba(255,180,90,.12)';g.beginPath();g.arc(L.x,L.y,60*fl,0,TAU);g.fill();g.fillStyle='#9e2a1f';g.beginPath();g.moveTo(L.x-14,L.y+8);g.quadraticCurveTo(L.x-12,L.y-18*fl,L.x,L.y-30*fl);g.quadraticCurveTo(L.x+12,L.y-18*fl,L.x+14,L.y+8);g.fill();g.fillStyle='#f5e7cf';g.beginPath();g.moveTo(L.x-6,L.y+6);g.quadraticCurveTo(L.x,L.y-16*fl,L.x+6,L.y+6);g.fill();g.fillStyle='#5a3a22';g.fillRect(L.x-18,L.y+6,36,6);}
  if(!vj){g.fillStyle='#e9b27c';g.font=`15px 'Marcellus SC'`;g.textAlign='left';g.fillText(turned?'TURNED ROUND: THE OBJECTS THEMSELVES':'BEHIND YOU: THE LOW WALL AND THE FIRE',16,border+20);
    g.textAlign='right';g.font=`13px 'Alegreya'`;g.fillText(`${NM[st.key]} ${st.scale} · ${Math.round(MM.bpm)} bpm · sweep every ${st.scanBeats} beats · shadows heard ${plays}${cam?' · camera on (local only)':''}`,W-16,H-10);
    g.textAlign='left';g.fillStyle='rgba(23,17,13,.75)';g.font=`14px 'Marcellus SC'`;g.fillText('THE CAVE WALL',110,wallTop+20);}
  else{g.textAlign='center';g.fillStyle=`rgba(233,178,124,${0.3+level})`;g.font=`${W*0.04}px 'Marcellus SC'`;g.fillText('CAVE SHADOWS',W/2,H*0.95);}
  g.textAlign='left';}
/* ---------- built-in sounds ---------- */
const mk=(len,fn)=>{const c=MM.ctx,sr=c.sampleRate,b=c.createBuffer(1,(sr*len)|0,sr),d=b.getChannelData(0);let pk=0;for(let i=0;i<d.length;i++){const v=fn(i/sr,i);d[i]=Number.isFinite(v)?v:0;pk=Math.max(pk,Math.abs(d[i]));}for(let i=0;i<d.length;i++)d[i]*=0.8/(pk||1);return b;};
const A3=220;
const FBS={
  jug:()=>mk(1.6,t=>(Math.sin(TAU*A3*t)+0.3*Math.sin(TAU*A3*2.02*t))*Math.min(1,t*30)*Math.exp(-t*1.8)+(R()*2-1)*0.04*Math.exp(-t*3)),
  bird:()=>mk(0.9,t=>Math.sin(TAU*(A3*4*t+A3*0.6*Math.sin(TAU*9*t)/9))*Math.exp(-t*3.2)*Math.min(1,t*80)),
  horse:()=>mk(1.4,t=>{let v=0;for(let h=1;h<8;h++)v+=Math.sin(TAU*A3/2*h*t)/h*Math.exp(-t*(2+h));return v+(R()*2-1)*Math.exp(-t*60)*0.5;}),
  tree:()=>{let lp=0;return mk(2,t=>{lp+=((R()*2-1)-lp)*0.2;return (Math.sin(TAU*A3*t)*0.5+Math.sin(TAU*A3*1.5*t)*0.3+lp*0.3)*Math.min(1,t*4)*Math.min(1,(2-t)*2);});},
  figure:()=>mk(1.6,t=>{const f=A3*(1+0.006*Math.sin(TAU*5*t));let v=0;for(let h=1;h<14;h++){const hf=h*f;v+=(Math.exp(-Math.pow((hf-600)/120,2))+0.5*Math.exp(-Math.pow((hf-1000)/160,2))+0.02)*Math.sin(TAU*hf*t);}return v*Math.min(1,t*8)*Math.min(1,(1.6-t)*3);}),
  wheel:()=>mk(1.8,t=>[1,2.4,3.9,5.6].reduce((v,p,k)=>v+Math.sin(TAU*A3*2*p*t)*Math.exp(-t*(1.2+k))/(k+1),0)*Math.min(1,t*600)),
  you:()=>mk(1.4,t=>{let v=0;for(let h=1;h<10;h++)v+=Math.sin(TAU*A3*h*t)*(h%2?1:0.3)/h;return v*Math.min(1,t*12)*Math.exp(-t*1.5);}),
  fire:()=>{let lp=0;return mk(2.5,t=>{lp+=((R()*2-1)-lp)*0.05;const pop=R()<0.0009?1:0;return lp*0.6+(pop?(R()*2-1)*3:0);});}};
const cfg={bpm:84,div:4,step,draw,start:()=>{startT=MM.now+0.05;},stop:()=>{},onSamples:list=>{MMX.assign(list);},
  key:e=>{if(MMX.key(e))return;const k=e.key.toLowerCase(),d=e.shiftKey?0.01:0.04;
    if(k==='g')side();else if(k==='t')turn();else if(k==='b'){if(cam){cam.bg=null;cam.n=0;MM.toast('Learning a fresh background: step aside for a second');}}
    else if(e.key==='ArrowLeft'||e.key==='ArrowRight'||e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();touch();MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
      if(e.key==='ArrowLeft')lamp.x=clamp(lamp.x-d,0.02,0.98);if(e.key==='ArrowRight')lamp.x=clamp(lamp.x+d,0.02,0.98);if(e.key==='ArrowUp')lamp.y=clamp(lamp.y-d*2,0.12,1);if(e.key==='ArrowDown')lamp.y=clamp(lamp.y+d*2,0.12,1);afterMove();}
    else if(e.key==='Enter'){touch();shadows.forEach((sh,j)=>sh.on&&sound(sh,MM.now+0.01+j*0.02,0.8));}},
  setup(){MM.ensure();const c=MM.ctx;N.mix=c.createGain();N.mix.connect(MM.out);Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());cv=MM.canvas('#cv');G=geom();resetObjs();shadows=project();
    MMX.init({state:st,slots:[['The jug','jug'],['The bird','bird'],['The horse','horse'],['The tree','tree'],['The figure','figure'],['The wheel','wheel'],['Your shadow (camera)','you'],['The fire (crackle)','fire']].map(([label,kind],i)=>({label,kind,rv:[0.3,0.3,0.25,0.35,0.3,0.3,0.3,0.1][i],gain:[0.9,0.8,0.9,0.8,0.85,0.8,0.8,0.5][i]})),
      onSlot:i=>{MMX.fire(i,MM.now+0.02,{maxDur:1.2,dest:N.mix});},onPreset:()=>{MM.$('#turn').classList.toggle('on',st.turned);},factory:fac(),
      extra:{get:()=>({lamp:{...lamp},objs:objs.map(o=>o.x)}),set:x=>{if(!x)return;if(x.lamp)lamp={x:+x.lamp.x,y:+x.lamp.y};if(Array.isArray(x.objs))x.objs.forEach((v,i)=>{if(objs[i])objs[i].x=+v;});}},
      keys:[['drag the fire','move every shadow: left and right spreads them, nearer and further sizes and lifts them'],['drag an object','move it along the low wall'],['click a shadow','hear it'],['arrow keys (Shift: finer)','move the fire'],['T','turn round: hear the objects themselves'],['Enter','sound every shadow'],['B','camera: learn a fresh background'],['G','settings drawer'],['F','black-figure VJ view']],
      midiHelp:'Notes 60 to 65 sound the six shadows, any other note sounds the shadow nearest that pitch on the wall. CC 3 sets the tempo; use MIDI learn for any other setting.',
      midi:(n,v,on)=>{if(!on)return;touch();const i=n-60;if(i>=0&&i<6){const sh=shadows.find(s=>s.o===objs[i]);if(sh)sound(sh,MM.now+0.01,0.4+v);return;}const best=shadows.filter(s=>s.on).sort((a,b)=>Math.abs(semis(a.row)+60-n)-Math.abs(semis(b.row)+60-n))[0];if(best)sound(best,MM.now+0.01,0.4+v);}});
    MMX.vj('#view');const C=[0,1,2,3,4].map(k=>MM.$('#c'+k));
    MMX.ctl(C[0],'scanBeats',{label:'Flicker sweeps every (beats)',min:1,max:8,step:1});MMX.ctl(C[0],'rows',{label:'Wall rows (degrees)',min:4,max:16,step:1});
    MMX.ctl(C[0],'spread',{label:'Shadow spread',min:0.3,max:2.5});MMX.ctl(C[0],'dragNotes',{type:'check',label:'Shadows sound while the fire moves'});
    MMX.ctl(C[1],'cut',{label:'Shadow muffling (cutoff Hz)',min:300,max:8000,step:10});MMX.ctl(C[1],'echo',{label:'Cave echo',min:0,max:1.2});MMX.ctl(C[1],'turned',{type:'check',label:'Turned round (hear the objects)',on:v=>{const b=MM.$('#turn');if(b){b.classList.toggle('on',v);b.textContent=v?'FACE THE WALL':'TURN ROUND';}}});
    MMX.ctl(C[2],'camSens',{label:'Camera sensitivity',min:0,max:1});MMX.ctl(C[2],'camBands',{label:'Camera shadow bands',min:2,max:12,step:1});
    MMX.ctl(C[4],'tempo',{label:'Tempo',min:40,max:160,step:1,cc:3,on:v=>MM.bpm=v});MMX.ctl(C[4],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});
    MMX.ctl(C[4],'scale',{type:'select',label:'Scale',options:[['minor','minor'],['phrygian','phrygian'],['dorian','dorian'],['major','major'],['minpent','minor pentatonic'],['whole','whole tone']]});
    [['objLv','Objects and shadows'],['camLv','Your shadow'],['fireLv','Fire'],['lv','Level']].forEach(([k,l])=>MMX.ctl(C[3],k,{label:l,min:0,max:1.5}));
    MM.drag(MM.$('#cv'),hit);MM.$('#gear').onclick=()=>side();MM.$('#cam').onclick=toggleCam;MM.$('#turn').onclick=()=>{touch();MM.ensure();turn();};
  }};
function fac(){const b0=JSON.parse(JSON.stringify(st)),P0=(o,ex)=>({full:{params:Object.assign({},b0,o),extra:ex||null}});
  return{'Firelight (default)':{},'Fire close, giant shadows':P0({spread:1.8},{lamp:{x:0.5,y:0.2},objs:[0.12,0.272,0.424,0.576,0.728,0.88]}),'Slow sweep, deep echo':P0({scanBeats:8,echo:1,cut:700,tempo:60}),'Turned round':P0({turned:true}),'Whole-tone cave':P0({scale:'whole',rows:14,scanBeats:3})};}
MM.init(cfg);
