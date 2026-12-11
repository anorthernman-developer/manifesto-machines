/*META
{"title": "Chambered Spiral", "deep": true, "category": "nature/philosophy", "date": "2026-12-11", "interaction": "Tracing the spiral (with nested zoom): a chambered shell spiral is drawn with its chamber walls (septa) as a patent drawing. Press on the spiral and trace along it with the pointer: every chamber wall you cross plays that chamber's voice and note. Going outward the pitch rises by a fixed ratio per chamber (a constant interval); going inward it falls and can play reversed. Tracing speed sets loudness and brightness. The scroll wheel or pinch zooms into the centre, where smaller self-similar chambers continue, or out to larger outer chambers. A bead shows where you are", "interaction_family": "Tracing a spiral (nested zoom)", "kicker": "NATURE AND PHILOSOPHY · THE LOGARITHMIC SPIRAL: GROWTH BY A CONSTANT RATIO", "bpm": 80, "idea": "The logarithmic spiral (equiangular spiral) is a curve that cuts every radius at the same angle, so it grows without changing shape. It appears in the chambered nautilus shell, where each chamber is larger than the last by a constant ratio, and in many growth patterns. It was studied in the seventeenth century and later called the marvellous spiral. Because equal ratios of pitch are equal musical intervals (an octave is a doubling), the spiral maps naturally onto pitch: each chamber outward raises the pitch by the same interval. Chambered Spiral lets you trace the spiral: every chamber wall you cross plays, outward rising, inward falling and reversed, and zooming reveals nested self-similar turns.", "controls": "7 slots (six chamber voices and a septum click); growth ratio per turn (3:2, 2:1, 8:3, 3:1), chambers per turn (3 to 16), septa shape (straight or curved), pitch per chamber (constant interval or scale degrees), interval per chamber in semitones, reversed playback when tracing inward, tracing speed to brightness, PLAY auto-trace, tempo, key and scale; levels; a full-screen patent-drawing VJ view.", "how": "A chambered shell is drawn as a patent drawing: an outer spiral, an inner spiral one turn in, and chamber walls (septa) between them, hatched as a section. Press on the spiral and trace along it with the pointer. Every chamber wall (septum) you cross plays that chamber's voice (slots 1 to 6 in turn) at that chamber's pitch. Going outward the pitch rises by a fixed interval per chamber (default a whole tone; settings), going inward it falls, and if REVERSED is on the chamber sound plays backwards. Tracing speed sets loudness and brightness: slow tracing is soft and dark, fast tracing loud and bright. Nested zoom: the scroll wheel (or pinch) zooms into the centre, where smaller self-similar chambers continue, so there is always another turn to trace; zoom out reveals larger outer chambers. The red bead shows where you are. Arrow keys move the bead along the spiral, + and - zoom, 0 resets the zoom. PLAY can auto-trace outward slowly. Settings (G) hold growth, chambers, pitch and key; the deck (D) holds your sounds with the S and E trim handles; F is full screen.", "play": "Tracing a spiral is a continuous gesture that turns growth into melody: each chamber wall is a step of a constant ratio, so steady tracing outward plays a rising sequence of equal intervals, like climbing a staircase of octaves divided evenly. Change direction and the sequence descends and reverses. Zoom in to find finer turns near the centre, or out to the big outer chambers, and the same shape and the same intervals return at every scale.", "fonts": "family=Courier+Prime:wght@400;700", "try": ["Load six short sounds of your own, such as tapped shells, glasses or pebbles, into slots 1 to 6. Trim each with the S and E handles. Each chamber wall you cross now plays one of your sounds, rising by a constant interval as you trace outward.", "Load one sustained sound, a bowed note or a sung vowel, into all six chamber slots, set the interval per chamber to 1 semitone and the chambers per turn to 12: one full turn outward is one octave of your sound.", "Load a sound with a clear attack, like a plucked string, into a chamber slot and trace inward with REVERSED on: your attacks become backwards swells as you spiral in towards the centre."], "manifesto": {"name": "The logarithmic spiral (equiangular spiral): a curve that cuts every radius at the same angle, growing without changing shape, as in the chambered nautilus", "short": "The logarithmic spiral", "author": "Inspired by the study of the logarithmic spiral in the seventeenth century, including work by Descartes in 1638, and by later studies of spiral growth in shells; the spiral was later called the marvellous spiral by Jakob Bernoulli", "year": "1638 (mathematical study); spiral shells observed for far longer", "where": "Mathematics and natural history in Europe", "ideas": ["In our words: a logarithmic spiral cuts every straight line from its centre at the same angle, which is why it is also called equiangular.", "In our words: as you go around the centre, the distance from the centre grows by the same ratio for every equal turn, so the curve keeps the same shape at every size.", "In our words: in a chambered nautilus shell, each chamber is larger than the one before by roughly a constant ratio, and the chamber walls (septa) divide the spiral into chambers.", "In our words: because equal ratios of frequency are equal musical intervals, and an octave is a doubling of frequency, a spiral that grows by a constant ratio maps naturally onto pitch."], "quotes": [], "system": "The spiral is r = a e^(b theta), with b = ln(GROWTH RATIO PER TURN) / 2 pi, so the radius is multiplied by the growth ratio every full turn. Septa are placed every 2 pi / CHAMBERS PER TURN of theta, and the chamber number k is floor(theta / dtheta). When the bead's theta moves, every septum index crossed between the old and new theta plays a chamber: outward, chamber k at pitch base + k x INTERVAL PER CHAMBER semitones (a constant ratio of frequency), or at scale degree k in scale mode; inward, the pitch falls and, if REVERSED is on, the slot's buffer is played reversed. Loudness and low-pass brightness follow tracing speed. The chamber voice cycles through slots 1 to 6. The nested zoom multiplies the drawn scale; zooming by the growth ratio per turn is the same as turning by one full turn, which is the self-similarity of the spiral. The inner wall of the shell is the outer spiral scaled by 1 / growth ratio, and the shell wall between them is hatched as a section. PLAY can move the bead outward slowly (auto-trace).", "dubious": "Real nautilus chambers do not grow by exactly one fixed ratio, and the tool uses ideal mathematical spirals. The idea that the spiral is self-similar is exact for the mathematical curve."}, "design": {"name": "Patent drawing: nineteenth and early twentieth century patent office drawings in precise black ink line work on white, with numbered figure labels such as Fig. 1, reference numerals with leader lines, cross-hatching for sections and a title block", "short": "Patent drawing", "who": "Patent office draughtspeople and patent illustrators", "era": "19th and early 20th centuries", "hallmarks": ["Precise black ink outlines on white, with even line weights and clean geometry; here the spiral, the inner wall and the septa are drawn as fine ink lines.", "Cross-hatching with parallel diagonal lines to show cut surfaces in sections; here the shell wall between the outer and inner spirals is hatched.", "Figure labels such as Fig. 1, reference numerals (10, 12, 14) with leader lines and arrowheads pointing to parts, and a ruled title block; here numerals label the outer whorl, a septum and the tracing bead, and the title block reads CHAMBERED SPIRAL, No. 145."], "works": ["Search national patent office archives for nineteenth century patent drawings of mechanical devices and instruments", "Look up the conventions of patent illustration: figure numbers, reference numerals, leader lines and section hatching", "Search museum collections for patent drawings of scientific instruments with title blocks"]}}
*/
/*CSS
:root{--bg:#fbfbf8;--fg:#111111;--acc:#b0301c;--bar-bg:#111111;--bar-fg:#fbfbf8;--bar-font:'Courier Prime',monospace;--learn-font:'Courier Prime',monospace;--learn-bg:#fbfbf8;--deck-bg:#fbfbf8;--deck-fg:#111111}
#view{position:absolute;inset:0;overflow:hidden;background:#fbfbf8}#cv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair}
#hint{position:absolute;left:50%;top:30px;transform:translateX(-50%);background:#fbfbf8;color:#111;font:400 16px 'Courier Prime',monospace;padding:5px 16px;border:1.5px solid #111;pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear{position:absolute;left:30px;top:64px;z-index:21;font:400 12px 'Courier Prime',monospace;letter-spacing:.1em;background:#fbfbf8;color:#111;border:1.5px solid #111;padding:4px 10px;cursor:pointer}
#side{position:absolute;left:0;top:0;bottom:0;width:330px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:100px 14px 14px;background:#fbfbf8;border-right:2px solid #111;font:400 13px 'Courier Prime',monospace;color:#111}#side.open{transform:none}
#side h3{font:700 15px 'Courier Prime',monospace;color:#b0301c;margin:12px 0 4px;border-bottom:1px solid #111;letter-spacing:.06em}
#side .mmx-ctl{grid-template-columns:140px 1fr 44px;font:400 12px 'Courier Prime',monospace}#side .mmx-ctl select{grid-column:2/4;min-width:0}
#mm-learn-dlg h2{font:700 30px/1.1 'Courier Prime',monospace}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:72px;bottom:auto}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Chambered Spiral: a patent-style drawing of a logarithmic spiral shell with chamber walls; trace along the spiral and every chamber wall you cross plays, scroll to zoom into the self-similar centre"></canvas>
<div id="hint">Trace along the spiral: every chamber wall you cross plays</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><h3>THE SPIRAL</h3><div id="c0"></div><h3>PITCH AND TRACING</h3><div id="c1"></div><h3>AUTO-TRACE AND KEY</h3><div id="c2"></div><h3>LEVELS</h3><div id="c3"></div></div>
*/
const TAU=Math.PI*2,R=Math.random,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const st=MMX.bind({growth:2,chambers:8,interval:2,pitchMode:'interval',septa:'curved',reverseIn:true,speedBright:1,autoTrace:0.25,tempo:80,key:0,scale:'lydian',chamberLv:0.9,click:0.25,bed:0.15,lv:0.95});
const GROW={1.5:'3:2 each turn',2:'2:1 each turn (octave)',2.667:'8:3 each turn',3:'3:1 each turn'};
let N={},cv,G=null,touched=false,zoom=1,theta=-TAU*1.2,bead=null,tracing=false,lastP=null,traceSpeed=0,chambersPlayed=0,outN=0,inN=0,level=0,lastFrame=0,pulses=[],autoTheta=null,lastCross=null,trail=[];
function side(on){const s=MM.$('#side');s.classList.toggle('open',on??!s.classList.contains('open'));}
function touch(){if(!touched){touched=true;MM.$('#hint').classList.add('gone');}}
function semis(d){return MM.deg(d,st.scale,st.key)-(st.key>5?12:0);}
const B=()=>Math.log(+st.growth)/TAU;          // log-spiral constant b
const A0=()=>Math.min(G.W,G.H)*0.36;          // radius at theta 0 on screen at zoom 1
function rad(th){return A0()*Math.exp(B()*th)*zoom;}
function pt(th){const r=rad(th);return{x:G.cx+r*Math.cos(th),y:G.cy+r*Math.sin(th)};}
function dTheta(){return TAU/Math.round(st.chambers);}
function chamberIndex(th){return Math.floor(th/dTheta());}
function chamberNo(k){const [,thMax]=visibleRange();const d=dTheta();const inner=1/+st.growth;
  // the innermost chamber whose band is wide enough to draw a number (same test as the labels)
  let k0=Math.ceil(thMax/d);for(let j=Math.ceil(thMax/d);j>=Math.ceil(thMax/d)-400;j--){const r1=rad(j*d);if(r1>40&&r1*inner>26&&j*d>thMax-TAU*2.2)k0=j;else if(j*d<=thMax-TAU*2.2)break;}
  return k-k0+1;}   // display numbers: 1 for the innermost drawn chamber, increasing outward
function geom(){const W=cv.w,H=cv.h;return{W,H,cx:W*0.5,cy:H*0.5};}
/* ---------- audio ---------- */
function audio(){const c=MM.ctx;N.mix=c.createGain();N.mix.connect(MM.out);}
function chamberPitch(k){if(st.pitchMode==='scale')return semis(k);return semis(0)+k*(+st.interval);}
function chamberSlot(k){const n=6;return ((k%n)+n)%n;}
function playChamber(k,speed,inward,t){const tt=t??MM.now+0.01,w=clamp(speed/1600,0,1)*st.speedBright;const slot=chamberSlot(k),S=MMX.S.slots[slot];
  const o={semis:chamberPitch(k),gain:st.chamberLv*st.lv*(0.35+0.65*clamp(speed/1400,0.15,1)),maxDur:1.6,dest:N.mix,rev:0.35,cut:clamp(900+9000*w,500,14000),pan:clamp(Math.cos(k*dTheta()),-1,1)*0.5};
  const flip=inward&&st.reverseIn&&S;if(flip)S.rev=!S.rev;
  MMX.fire(slot,tt,o);
  if(flip)S.rev=!S.rev;
  if(st.click>0)MMX.fire(6,tt,{gain:st.click*st.lv*0.6,maxDur:0.06,rate:1+(((k%4)+4)%4)*0.1,dest:N.mix});
  chambersPlayed++;if(inward)inN++;else outN++;pulses.push({k,life:1,inward});if(pulses.length>40)pulses.shift();}
function crossings(th0,th1,speed){const d=dTheta();if(th1===th0)return;const inward=th1<th0;const a=Math.min(th0,th1),b=Math.max(th0,th1);
  let k0=Math.floor(a/d),k1=Math.floor(b/d);if(k1-k0>12)k1=k0+12;if(k1===k0)return;
  const list=[];for(let k=k0+1;k<=k1;k++)list.push(k);
  if(inward)list.reverse();
  list.forEach((k,j)=>playChamber(inward?k-1:k,speed,inward,MM.now+0.01+j*0.01));}
/* ---------- pointer tracing ---------- */
function thetaFromPoint(x,y){const dx=x-G.cx,dy=y-G.cy,dist=Math.hypot(dx,dy);if(dist<2)return theta;const ang=Math.atan2(dy,dx);
  // r = A0*zoom*exp(b*th) => th = ln(dist/(A0 zoom))/b ; choose the branch whose angle matches ang mod 2pi and is closest to current theta
  const b=B();let th=Math.log(dist/(A0()*zoom))/b;const k=Math.round((theta-th)/TAU);th+=k*TAU;
  // align angle: th mod TAU should be ang; adjust by 2pi steps around k
  let best=th,bd=1e9;for(let j=-2;j<=2;j++){const c=th+j*TAU;const da=Math.abs(Math.atan2(Math.sin(c-ang),Math.cos(c-ang)));const score=da*60+Math.abs(c-theta);if(score<bd){bd=score;best=c;}}
  return best;}
function hit(x,y,ph,e){if(!G)return;const now=performance.now()/1000;
  if(ph==='down'){touch();tracing=true;const th=thetaFromPoint(x,y);theta=th;lastP={x,y,t:now};return;}
  if(!tracing)return;
  if(ph==='move'){const th=thetaFromPoint(x,y);const dt=Math.max(0.005,now-(lastP?lastP.t:now));const sp=lastP?Math.hypot(x-lastP.x,y-lastP.y)/dt:0;traceSpeed+=(sp-traceSpeed)*0.5;
    if(Math.abs(th-theta)<TAU*1.5){crossings(theta,th,traceSpeed);}theta=th;lastP={x,y,t:now};trail.push({th,life:1});if(trail.length>80)trail.shift();return;}
  if(ph==='up'){tracing=false;}}
function zoomBy(f,cx,cy){zoom=clamp(zoom*f,0.02,60);}
function wheel(e){e.preventDefault();touch();zoomBy(Math.exp(-e.deltaY*0.0015));}
/* ---------- drawing: a patent drawing (generated) ---------- */
const INKD='#111111',PAPERW='#fbfbf8';
function visibleRange(){const b=B(),maxR=Math.min(G.W,G.H)*0.47,minR=3;const thMax=Math.log(maxR/(A0()*zoom))/b,thMin=Math.log(minR/(A0()*zoom))/b;return[thMin,thMax];}
function hatch(g,path,spacing,ang,col){g.save();path();g.clip('evenodd');g.strokeStyle=col;g.lineWidth=0.6;const L=Math.hypot(G.W,G.H);g.translate(G.cx,G.cy);g.rotate(ang);g.beginPath();for(let x=-L;x<L;x+=spacing){g.moveTo(x,-L);g.lineTo(x,L);}g.stroke();g.restore();}
function spiralPath(g,th0,th1,scale){const n=Math.max(40,Math.ceil(Math.abs(th1-th0)*18));g.beginPath();for(let i=0;i<=n;i++){const th=th0+(th1-th0)*i/n,r=rad(th)*(scale||1);const x=G.cx+r*Math.cos(th),y=G.cy+r*Math.sin(th);i?g.lineTo(x,y):g.moveTo(x,y);}}
function arrow(g,x,y,ang,s,col){g.save();g.translate(x,y);g.rotate(ang);g.fillStyle=col;g.beginPath();g.moveTo(0,0);g.lineTo(-s,s*0.38);g.lineTo(-s,-s*0.38);g.closePath();g.fill();g.restore();}
function refNum(g,num,px,py,lx,ly,ink){g.strokeStyle=ink;g.lineWidth=0.8;g.beginPath();g.moveTo(px,py);g.lineTo(lx,ly);g.stroke();arrow(g,px,py,Math.atan2(py-ly,px-lx),7,ink);g.fillStyle=ink;g.font=`400 14px 'Courier Prime'`;g.textAlign=lx<px?'right':'left';g.fillText(String(num),lx+(lx<px?-4:4),ly+5);}
function drawPatent(g,vj){const {W,H,cx,cy}=G;const ink=vj?'#e8e8e0':'#111',paper=vj?'#0c0d0f':'#fbfbf8';g.fillStyle=paper;g.fillRect(0,0,W,H);
  g.strokeStyle=ink;g.lineWidth=2;g.strokeRect(14,14,W-28,H-28);g.lineWidth=0.7;g.strokeRect(20,20,W-40,H-40);
  const [thMin,thMax]=visibleRange();const d=dTheta();
  // shell wall: outer spiral and inner spiral (one turn in) with hatching between = the shell wall in section
  const innerScale=1/+st.growth;
  const wallPath=()=>{const n=Math.max(60,Math.ceil((thMax-thMin)*14));g.beginPath();for(let i=0;i<=n;i++){const th=thMin+(thMax-thMin)*i/n,r=rad(th);i?g.lineTo(cx+r*Math.cos(th),cy+r*Math.sin(th)):g.moveTo(cx+r*Math.cos(th),cy+r*Math.sin(th));}
    for(let i=n;i>=0;i--){const th=thMin+(thMax-thMin)*i/n,r=rad(th)*innerScale;g.lineTo(cx+r*Math.cos(th),cy+r*Math.sin(th));}g.closePath();};
  // section hatching: only the thin outer shell wall of the outermost whorl (between the outer spiral and a spiral just inside it)
  {const wallIn=0.955,ta0=Math.max(thMin,thMax-TAU);const quad=()=>{const n=60;g.beginPath();for(let i=0;i<=n;i++){const th=ta0+(thMax-ta0)*i/n,r=rad(th);i?g.lineTo(cx+r*Math.cos(th),cy+r*Math.sin(th)):g.moveTo(cx+r*Math.cos(th),cy+r*Math.sin(th));}
      for(let i=n;i>=0;i--){const th=ta0+(thMax-ta0)*i/n,r=rad(th)*wallIn;g.lineTo(cx+r*Math.cos(th),cy+r*Math.sin(th));}g.closePath();};
    hatch(g,quad,5,Math.PI/4,vj?'rgba(232,232,224,.45)':'rgba(17,17,17,.55)');}
  g.strokeStyle=ink;g.lineWidth=2;spiralPath(g,thMin,thMax,1);g.stroke();g.lineWidth=1.2;spiralPath(g,thMin,thMax,innerScale);g.stroke();
  // septa: chamber walls
  const k0=Math.ceil(thMin/d),k1=Math.floor(thMax/d);const cur=chamberIndex(theta);
  for(let k=k0;k<=k1;k++){const th=k*d,r1=rad(th),r2=r1*innerScale;if(r1<4)continue;
    const x1=cx+r1*Math.cos(th),y1=cy+r1*Math.sin(th),x2=cx+r2*Math.cos(th),y2=cy+r2*Math.sin(th);
    const played=pulses.find(p=>p.k===k||p.k===k-1);
    g.strokeStyle=played&&played.life>0.2?(vj?'#ffd27a':'#b0301c'):ink;g.lineWidth=played&&played.life>0.2?3:1.3;
    g.beginPath();if(st.septa==='curved'){const mx=(x1+x2)/2,my=(y1+y2)/2;const tx=-Math.sin(th),ty=Math.cos(th);g.moveTo(x1,y1);g.quadraticCurveTo(mx+tx*(r1-r2)*0.32,my+ty*(r1-r2)*0.32,x2,y2);}else{g.moveTo(x1,y1);g.lineTo(x2,y2);}g.stroke();
    // chamber numbers along outer side
    if(r1>40&&r1*innerScale>26&&th>thMax-TAU*2.2&&th+d*0.5<thMax-0.05){const lr=r1*(innerScale+(1-innerScale)*0.62),lx=cx+lr*Math.cos(th+d*0.5),ly=cy+lr*Math.sin(th+d*0.5);g.fillStyle=ink;g.font=`400 11px 'Courier Prime'`;g.textAlign='center';g.fillText(String(chamberNo(k)),lx,ly+4);}}
  // centre point
  g.fillStyle=ink;g.beginPath();g.arc(cx,cy,2.5,0,TAU);g.fill();}
function drawBead(g,vj){const p=pt(theta);const ink=vj?'#e8e8e0':'#111';g.save();g.fillStyle=vj?'#ffd27a':'#b0301c';g.beginPath();g.arc(p.x,p.y,8,0,TAU);g.fill();g.strokeStyle=ink;g.lineWidth=1.5;g.stroke();g.fillStyle=PAPERW;g.beginPath();g.arc(p.x,p.y,3,0,TAU);g.fill();g.restore();}
function drawAnnotations(g,vj){if(vj)return;const {W,H,cx,cy}=G,ink='#111';
  // Fig. 1
  g.fillStyle=ink;g.font=`700 18px 'Courier Prime'`;g.textAlign='left';g.fillText('Fig. 1',34,48);
  // reference numerals
  const [thMin,thMax]=visibleRange();
  const pick=(frac)=>{const th=theta+frac*TAU;return th;};
  {const t1=theta+0.9,p1=pt(t1);if(p1&&Math.hypot(p1.x-cx,p1.y-cy)<H*0.5)refNum(g,10,cx+rad(t1)*Math.cos(t1),cy+rad(t1)*Math.sin(t1),W-150,90,ink);
  const t2=theta+2.4,r2=rad(t2)*(1+1/+st.growth)/2;refNum(g,12,cx+r2*Math.cos(t2),cy+r2*Math.sin(t2),W-150,130,ink);
  const pb=pt(theta);refNum(g,14,pb.x,pb.y,Math.max(60,pb.x-150),Math.min(H-150,pb.y+110),ink);}
    // legend
  g.font=`400 12px 'Courier Prime'`;g.textAlign='left';const lx=32,ly=H-150;g.fillText('10  outer whorl (spiral)',lx,ly);g.fillText('12  septum (chamber wall)',lx,ly+16);g.fillText('14  tracing bead',lx,ly+32);
  g.fillText(`ratio per turn: ${(+st.growth).toFixed(3).replace(/0+$/,'').replace(/\.$/,'')}`,lx,ly+54);g.fillText(`chambers per turn: ${Math.round(st.chambers)}`,lx,ly+70);
  // title block
  const bw=Math.min(380,W*0.32),bh=84,bx=W-bw-26,by=H-bh-26;g.fillStyle='#fbfbf8';g.fillRect(bx,by,bw,bh);g.strokeStyle=ink;g.lineWidth=1.6;g.strokeRect(bx,by,bw,bh);
  g.beginPath();g.moveTo(bx,by+28);g.lineTo(bx+bw,by+28);g.moveTo(bx,by+56);g.lineTo(bx+bw,by+56);g.moveTo(bx+bw*0.68,by+28);g.lineTo(bx+bw*0.68,by+bh);g.stroke();
  g.fillStyle=ink;g.font=`700 16px 'Courier Prime'`;g.fillText('CHAMBERED SPIRAL',bx+8,by+20);
  g.font=`400 11px 'Courier Prime'`;g.fillText('LOGARITHMIC SPIRAL',bx+8,by+46);g.fillText('WITH CHAMBER WALLS',bx+8,by+72);g.fillText('No. 145',bx+bw*0.68+8,by+46);g.fillText('SHEET 1 OF 1',bx+bw*0.68+8,by+72);
  // status
  const k=chamberIndex(theta);g.font=`400 12px 'Courier Prime'`;g.textAlign='center';g.fillText(`chamber ${chamberNo(k)} · pitch ${NM[((Math.round(chamberPitch(k))%12)+12)%12]} · zoom x${zoom.toFixed(2)} · chambers played ${chambersPlayed} (out ${outN}, in ${inN})`,W*0.5,H-34);g.textAlign='left';}
function draw(ts){cv.fit();G=geom();const g=cv.g,vj=MMX.vjOn,lv=MMX.level();level+=(lv.rms-level)*0.25;const now=performance.now()/1000,dt=Math.min(0.1,lastFrame?now-lastFrame:0.016);lastFrame=now;
  if(MM.playing&&st.autoTrace>0&&!tracing){const th=theta+dt*st.autoTrace*TAU/4;crossings(theta,th,500);theta=th;}
  traceSpeed*=Math.pow(0.1,dt);pulses.forEach(p=>p.life-=dt*0.9);
  drawPatent(g,vj);drawBead(g,vj);drawAnnotations(g,vj);
  if(vj){g.fillStyle=`rgba(240,240,232,${0.3+level*0.6})`;g.font=`700 ${G.W*0.035}px 'Courier Prime'`;g.textAlign='left';g.fillText('CHAMBERED SPIRAL',44,G.H-44);}g.textAlign='left';}
const mk=(len,fn)=>{const c=MM.ctx,sr=c.sampleRate,b=c.createBuffer(1,(sr*len)|0,sr),d=b.getChannelData(0);let pk=0;for(let i=0;i<d.length;i++){const v=fn(i/sr,i);d[i]=Number.isFinite(v)?v:0;pk=Math.max(pk,Math.abs(d[i]));}for(let i=0;i<d.length;i++)d[i]*=0.8/(pk||1);return b;};
const C4=261.63;
const FBS={
  shell:()=>mk(1.4,t=>(Math.sin(TAU*C4*t)+0.35*Math.sin(TAU*C4*2*t)+0.12*Math.sin(TAU*C4*3*t))*Math.min(1,t*300)*Math.exp(-t*2.2)),
  glass:()=>mk(1.8,t=>(Math.sin(TAU*C4*t)+0.3*Math.sin(TAU*C4*2.76*t)*Math.exp(-t*2))*Math.min(1,t*500)*Math.exp(-t*1.6)),
  marimba:()=>mk(1,t=>(Math.sin(TAU*C4*t)+0.3*Math.sin(TAU*C4*4*t)*Math.exp(-t*12))*Math.min(1,t*800)*Math.exp(-t*4)),
  breath:()=>{let lp=0;return mk(1.6,t=>{lp+=0.08*((R()*2-1)-lp);return (Math.sin(TAU*C4*t)*0.7+lp*1.2)*Math.min(1,t*20)*Math.exp(-t*1.5);});},
  bell:()=>mk(2.2,t=>(Math.sin(TAU*C4*t)+0.5*Math.sin(TAU*C4*2.01*t)+0.2*Math.sin(TAU*C4*5.4*t))*Math.min(1,t*400)*Math.exp(-t*1.3)),
  pluck:()=>mk(1.2,t=>[1,2,3,4,5].reduce((s,h)=>s+Math.sin(TAU*C4*h*t)*Math.exp(-t*(2.5+h*2))/h,0)*Math.min(1,t*1500)),
  tick:()=>mk(0.05,t=>(R()*2-1)*Math.exp(-t*140))};
const cfg={bpm:80,div:4,draw,start:()=>{},stop:()=>{},onSamples:list=>{MMX.assign(list);},
  key:e=>{if(MMX.key(e))return;const k=e.key.toLowerCase();const dth=dTheta()*0.34;
    if(k==='g')side();else if(e.key==='ArrowRight'||e.key==='ArrowUp'){touch();const th=theta+dth;crossings(theta,th,700);theta=th;e.preventDefault();}
    else if(e.key==='ArrowLeft'||e.key==='ArrowDown'){touch();const th=theta-dth;crossings(theta,th,700);theta=th;e.preventDefault();}
    else if(k==='+'||k==='='){zoomBy(1.25);}else if(k==='-'||k==='_'){zoomBy(0.8);}else if(k==='0'){zoom=1;}},
  setup(){MM.ensure();audio();Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());cv=MM.canvas('#cv');G=geom();
    MMX.init({state:st,slots:[['Chamber voice 1 (shell tone)','shell'],['Chamber voice 2 (glass)','glass'],['Chamber voice 3 (marimba)','marimba'],['Chamber voice 4 (breath)','breath'],['Chamber voice 5 (bell)','bell'],['Chamber voice 6 (pluck)','pluck'],['Septum click','tick']].map(([label,kind],i)=>({label,kind,rv:[0.3,0.4,0.2,0.35,0.45,0.25,0.05][i],gain:[0.8,0.7,0.8,0.75,0.65,0.8,0.5][i]})),
      onSlot:i=>{MMX.fire(i,MM.now+0.02,{maxDur:1.2,dest:N.mix});},onTrim:()=>{},onPreset:()=>{},
      factory:fac(),extra:{get:()=>({zoom,theta}),set:x=>{if(!x)return;if(x.zoom)zoom=+x.zoom;if(x.theta!=null)theta=+x.theta;}},
      keys:[['trace the spiral','press on the spiral and drag along it: every chamber wall (septum) you cross plays that chamber'],['trace inward','the pitch falls and the chamber sound plays reversed'],['scroll wheel or pinch','zoom into the centre (smaller self-similar chambers) or out'],['arrow keys','move the bead along the spiral, outward or inward'],['+ / -','zoom in and out'],['0','reset zoom'],['G','settings drawer'],['F','patent-drawing VJ view']],
      midiHelp:'Notes move the bead: notes above middle C trace outward, below trace inward; velocity sets tracing speed (loudness and brightness). CC 1 sets the nested zoom.',
      midi:(n,v,on)=>{if(!on)return;touch();const dir=n>=60?1:-1,th=theta+dir*dTheta();crossings(theta,th,300+v*1400);theta=th;}});
    MMX.vj('#view');const C=[0,1,2,3].map(k=>MM.$('#c'+k));
    MMX.ctl(C[0],'growth',{type:'select',label:'Growth ratio per turn',options:[[1.5,'3:2'],[2,'2:1 (doubles each turn)'],[2.667,'8:3'],[3,'3:1']]});
    MMX.ctl(C[0],'chambers',{label:'Chambers per turn',min:3,max:16,step:1});
    MMX.ctl(C[0],'septa',{type:'select',label:'Septa shape',options:[['straight','straight (radial)'],['curved','curved']]});
    MMX.ctl(C[1],'pitchMode',{type:'select',label:'Pitch per chamber',options:[['interval','constant interval (equal ratio)'],['scale','scale degrees']]});
    MMX.ctl(C[1],'interval',{label:'Interval per chamber (semitones)',min:1,max:7,step:1});
    MMX.ctl(C[1],'reverseIn',{type:'check',label:'Inward tracing plays reversed'});
    MMX.ctl(C[1],'speedBright',{label:'Tracing speed to brightness',min:0,max:2});
    MMX.ctl(C[2],'autoTrace',{label:'PLAY auto-trace (turns per 4 s)',min:0,max:2});
    MMX.ctl(C[2],'tempo',{label:'Tempo',min:40,max:160,step:1,on:v=>MM.bpm=v});
    MMX.ctl(C[2],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});MMX.ctl(C[2],'scale',{type:'select',label:'Scale',options:[['lydian','lydian'],['major','major'],['minor','minor'],['dorian','dorian'],['penta','major pentatonic'],['chrom','chromatic']]});
    [['chamberLv','Chambers'],['click','Septum click'],['lv','Level']].forEach(([k,l])=>MMX.ctl(C[3],k,{label:l,min:0,max:1.5}));
    MM.drag(MM.$('#cv'),hit);MM.$('#cv').addEventListener('wheel',wheel,{passive:false});MM.$('#gear').onclick=()=>side();
  }};
function fac(){const b0=JSON.parse(JSON.stringify(st)),P0=o=>({full:{params:Object.assign({},b0,o),extra:null}});
  return{'Octave spiral, whole tones (default)':{},'Golden-free 3:2 growth, semitones':P0({growth:1.5,interval:1,chambers:12}),'Wide turns, fifths per chamber':P0({growth:3,interval:7,chambers:6}),'Scale-degree chambers':P0({pitchMode:'scale',chambers:7}),'Curved septa, slow auto-trace':P0({septa:'curved',autoTrace:0.5})};}
MM.init(cfg);
