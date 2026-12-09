/*META
{"title": "Kaleidoscope Mirrors", "deep": true, "category": "generative systems", "date": "2026-12-09", "interaction": "Twisting a kaleidoscope barrel: grab the outer ring of the rose window (the barrel) and rotate it. The mirrors turn with the barrel and the jewel fragments slide into new wedges; every time a fragment (or one of its mirror images) crosses the fixed reading line at the top, it plays a grain of its slot. A slow twist is a slow drift of harmony. When PLAY is on, the barrel creeps on its own so the piece continues if you ignore it; twisting overrides the creep. Scroll over the ring or use the arrow keys to twist too", "interaction_family": "Twisting a kaleidoscope barrel", "kicker": "GENERATIVE SYSTEMS · THE KALEIDOSCOPE, 1816: A FEW FRAGMENTS MADE SYMMETRICAL BY MIRRORS", "bpm": 72, "idea": "The kaleidoscope, invented in 1816, holds a few loose fragments of coloured glass between angled mirrors. The mirrors repeat the fragments into a symmetrical pattern, and every twist of the barrel shakes them into a new one. Kaleidoscope Mirrors treats that as a generative system in the spirit of ambient studio practice: a small set of loops, recombined by symmetry, rewarding both listening and ignoring, tended rather than composed note by note. Grab the outer ring and twist: the mirrors turn, the jewel fragments slide into new wedges, and each fragment that crosses a fixed radial reading line plays a grain of its slot.", "controls": "7 slots (six fragments, the glass chime); number of mirrors (4 to 12 fold symmetry), mirror angle feel, creep speed when PLAY is on, grain length, density (chance a crossing sounds), key, scale and chord drift, tempo; levels; a full-screen glowing rose-window VJ view.", "how": "Grab the outer ring of the rose window, the barrel, and drag it round. The mirrors turn with the barrel, and the jewel-coloured fragments (each one a slot) and their mirror images slide into new wedges. A fixed reading line runs up from the centre to twelve o'clock: every time a fragment or one of its images crosses it, that fragment plays a grain of its slot, pitched in the key and coloured by where it sits. Twist slowly for a slow drift of harmony; twist quickly for a shimmer of grains. Press PLAY (Space) and the barrel creeps on its own at the creep speed, so the piece continues if you ignore it; when you twist, you override the creep. The scroll wheel over the ring and the left and right arrow keys also twist it. 1 to 6 play a fragment, N shakes the fragments into a new arrangement. Settings (G) hold the mirrors, creep, grain and key; the deck (D) holds your sounds with the S and E trim handles; F is full screen.", "play": "A kaleidoscope is tended, not played note by note. You turn the barrel, look (or listen) at what the mirrors make of a few loose pieces, and turn it again. Here each twist is a small act of recombining: the same six loops return in new orders and new harmonies, and if you stop, the slow creep keeps the pattern changing without you, like a piece that rewards both listening and ignoring.", "fonts": "family=Cinzel:wght@400;700&family=Cormorant+Garamond:ital,wght@0;400;0;600;1;400", "try": ["Load six short loops of your own (a field recording, a voice hum, a guitar harmonic, a bell, a synth pad, a bowl) into slots 1 to 6 and trim each with the S and E handles. Each jewel fragment is one of your loops, and twisting the barrel recombines them by symmetry.", "Load one long sustained recording into all six fragment slots but trim each to a different part with S and E: the mirrors now show six views of one sound, and a slow twist drifts through them.", "Load a bright glass or bell sound into slot 7, the glass chime, and set the mirrors to 12: every full turn of the barrel rings the chime twelve times, a slow clock under your fragments."], "manifesto": {"name": "The kaleidoscope as a generative system: a few loose fragments, reflected by angled mirrors, make a symmetrical pattern that changes whenever you twist the barrel", "short": "The kaleidoscope", "author": "Inspired by the kaleidoscope (patented in 1816) and by generative and ambient studio practice that sets a small system of loops going and tends it", "year": "1816 (the kaleidoscope); 1970s onwards (generative and ambient studio practice)", "where": "Scotland (the kaleidoscope patent); studios in Europe and North America (the generative practice)", "ideas": ["In our words: a kaleidoscope has a few loose pieces of coloured glass in a cell at one end, and two or more mirrors set at an angle running down the tube. The mirrors reflect the pieces again and again, so a handful of fragments becomes a symmetrical pattern.", "In our words: turning the barrel, or tapping it, moves the loose pieces and turns the mirrors relative to them, and the pattern changes completely from a very small cause.", "In our words: no two views are quite the same, yet all are made from the same few fragments; the variety comes from reflection and symmetry, not from new material.", "In our words (on generative studio practice): instead of composing every note, choose a few sounds and a simple rule, set it going and let it recombine them; the listener can attend closely or let it run in the background.", "In our words: such systems are tended like a garden: you nudge, turn and adjust, and the system does the rest."], "quotes": [], "system": "Six jewel fragments sit inside the rose window. Each fragment k has a fixed angle a(k) and radius in the object cell. The barrel angle B is turned by dragging the outer ring (the ring between the inner lead circle and the outer rim), by the scroll wheel or by the arrow keys. With M mirrors there are M wedges of 360/M degrees; the fragment and its images appear at angles B + a(k) + j·360/M, and in alternate wedges the image is mirrored (B − a(k) + j·360/M), as in a real kaleidoscope. A fixed reading line points to twelve o'clock. Whenever any image of a fragment crosses that line, the fragment plays a grain of its slot (slots 1 to 6): the grain's start position inside the trimmed region follows the fragment's own loop phase, which advances at a different speed for each fragment (loops of different lengths), and its pitch is a scale degree from the fragment's place in the chosen key and scale, drifting slowly through a chord cycle. The loudness and pan follow the distance from the centre and the side of the window. DENSITY sets the chance that a crossing sounds. With PLAY on and nobody twisting, the barrel creeps at CREEP SPEED. Every full wedge that passes the line rings the glass chime (slot 7) softly.", "dubious": "Real kaleidoscopes usually have two or three mirrors in a tube seen end-on; the tool lays the same idea out flat as a rose window with four to twelve mirror wedges."}, "design": {"name": "Stained-glass leading: windows built from jewel-coloured glass held by black lead cames, often in round rose-window compositions", "short": "Stained-glass leading", "who": "Glaziers and stained-glass workshops, from medieval cathedrals to the nineteenth-century revival", "era": "12th century onwards; rose windows especially 12th to 14th centuries", "hallmarks": ["Black lead cames: H-section lead strips that hold each piece of glass and draw every outline in strong black lines; here every mirror line, ring and fragment edge is a lead came.", "Flat jewel colours, ruby, cobalt, emerald, amber and violet, lit from behind and separated by the leading; here each fragment and its mirror images are jewel panes.", "Round rose-window compositions with radial spokes, concentric rings of panels and a central medallion, framed by a heavy outer ring; here the rose window is the kaleidoscope and its outer ring is the barrel."], "works": ["Search cathedral collections for thirteenth-century rose windows in northern France", "Look up the craft of leaded stained glass and how cames hold the glass", "Search museum decorative-arts collections for kaleidoscopes made in the nineteenth century"]}}
*/
/*CSS
:root{--bg:#0d0b12;--fg:#f3e9d2;--acc:#c8323c;--bar-bg:#0a0810;--bar-fg:#f3e9d2;--bar-font:'Cormorant Garamond',Georgia,serif;--learn-font:'Cormorant Garamond',Georgia,serif;--learn-bg:#f6efe0;--learn-fg:#15121c;--deck-bg:#f6efe0;--deck-fg:#15121c}
#view{position:absolute;inset:0;overflow:hidden;background:#0d0b12}#cv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
#hint{position:absolute;left:50%;top:12px;transform:translateX(-50%);background:#0d0b12;color:#f3e9d2;font:600 18px 'Cormorant Garamond',serif;padding:5px 18px;border:2px solid #c9a24a;pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear{position:absolute;left:12px;top:12px;z-index:21;font:700 12px 'Cinzel',serif;letter-spacing:.1em;background:#0d0b12;color:#c9a24a;border:2px solid #c9a24a;padding:5px 10px;cursor:pointer}
#side{position:absolute;left:0;top:0;bottom:0;width:320px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:50px 14px 14px;background:#f6efe0;border-right:6px solid #15121c;font:400 15px 'Cormorant Garamond',serif;color:#15121c}#side.open{transform:none}
#side h3{font:700 16px 'Cinzel',serif;color:#9b1d2e;margin:12px 0 4px;border-bottom:3px solid #15121c}
#side .mmx-ctl{grid-template-columns:120px 1fr 44px;font:400 14px 'Cormorant Garamond',serif}#side .mmx-ctl select{grid-column:2/4;min-width:0}
#side .bt{display:flex;gap:4px;flex-wrap:wrap;margin:6px 0}#side .bt button{font:700 11px 'Cinzel',serif;border:2px solid #15121c;background:#e9dcbd;color:#15121c;padding:4px 8px;cursor:pointer}#side .bt button:hover{background:#9b1d2e;color:#fff}
#mm-learn-dlg h2{font:700 30px/1.1 'Cinzel',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Kaleidoscope Mirrors: a stained-glass rose window whose outer ring is a kaleidoscope barrel; twist it and fragments crossing the reading line play grains"></canvas>
<div id="hint">Twist the outer ring of the kaleidoscope</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><div class="bt"><button id="b-l">◀ TWIST LEFT</button><button id="b-r">TWIST RIGHT ▶</button><button id="b-n">N · SHAKE</button></div>
<h3>The mirrors</h3><div id="c0"></div><h3>Grains</h3><div id="c1"></div><h3>Key and drift</h3><div id="c2"></div><h3>Levels</h3><div id="c3"></div></div>
*/
const TAU=Math.PI*2,R=Math.random,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const st=MMX.bind({mirrors:6,creep:0.12,grain:0.9,density:0.85,tempo:72,key:2,scale:'dorian',drift:0.5,frag:0.9,chime:0.35,bed:0.25,lv:0.95,seed:1816});
const NF=6,JEWEL=['#b8202e','#1f4fa8','#1f8a55','#e0a526','#6b2f8f','#d8662a'],FNAME=['RUBY','COBALT','EMERALD','AMBER','VIOLET','CORAL'];
const CHORDS=[[0,2,4],[3,5,0],[5,0,2],[4,6,1]];
let N={},cv,G=null,touched=false,B=0,prevB=0,twist=null,lastUser=-9,frags=[],plays=0,grainsFx=[],wedgeCount=0,lastFrame=0,level=0,chordIx=0,chordT=0,bedSrc=null;
function side(on){const s=MM.$('#side');s.classList.toggle('open',on??!s.classList.contains('open'));}
function touch(){if(!touched){touched=true;MM.$('#hint').classList.add('gone');}}
function semis(d){return MM.deg(d,st.scale,st.key)-(st.key>5?12:0);}
function make(seed){const r=MM.rng(seed);frags=[];for(let k=0;k<NF;k++){const n=3+Math.floor(r()*3),pts=[];for(let j=0;j<n;j++){const a=j/n*TAU+r()*0.6;pts.push([Math.cos(a)*(0.5+r()*0.5),Math.sin(a)*(0.5+r()*0.5)]);}
  frags.push({a:(k+0.15+r()*0.7)/NF*TAU*0+r()*TAU,rad:0.3+r()*0.55,size:0.05+r()*0.05,pts,loop:3+k*1.7+r()*2,phase:r(),prev:[],glow:0});}
  // spread angles so they don't clump
  frags.forEach((f,k)=>f.a=(k+0.3+r()*0.4)/NF*TAU);}
function geom(){const W=cv.w,H=cv.h,cx=W*0.5,cy=H*0.52,Ro=Math.min(W*0.46,H*0.47),Rb=Ro*0.86;return{W,H,cx,cy,Ro,Rb,Rc:Rb*0.17};}
/* images of fragment k: returns array of {ang, mirror} */
function images(k){const M=Math.round(st.mirrors),w=TAU/M,f=frags[k],out=[];for(let j=0;j<M;j++){const mir=j%2===1;out.push({ang:B+(mir?-f.a:f.a)+j*w,mirror:mir});}return out;}
const READ=-Math.PI/2;
function adiff(a,b){let d=a-b;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;return d;}
function grain(k,img,strength){if(R()>st.density)return;const f=frags[k],ch=CHORDS[chordIx%CHORDS.length],deg=ch[k%3]+(k>=3?7:0)-(img.mirror?0:0);
  const t=MM.now+0.01,pan=clamp(Math.cos(img.ang)*1.1,-1,1),rr=f.rad;
  MMX.fire(k,t,{pos:f.phase%0.98,dur:st.grain*(0.7+rr*0.8),gain:st.frag*st.lv*clamp(0.45+strength*0.5,0.45,1.1)*(0.6+rr*0.5),semis:semis(deg),pan,fadeIn:Math.min(0.25,st.grain*0.3),fadeOut:Math.min(0.6,st.grain*0.5),rev:0.35,dest:N.mix});
  plays++;f.glow=1;grainsFx.push({k,ang:img.ang,life:1});}
function checkCrossings(){const M=Math.round(st.mirrors);
  for(let k=0;k<NF;k++){const im=images(k),f=frags[k];im.forEach((x,j)=>{const d=adiff(x.ang,READ),p=f.prev[j];if(p!=null&&Math.sign(d)!==Math.sign(p)&&Math.abs(d-p)<1){grain(k,x,Math.min(1,Math.abs(B-prevB)*8+0.3));}f.prev[j]=d;});f.prev.length=im.length;}
  const w=TAU/M,wc=Math.floor((B+1e-9)/w);if(wc!==wedgeCount){wedgeCount=wc;MMX.fire(6,MM.now+0.01,{gain:st.chime*st.lv*0.6,maxDur:2.5,semis:semis(CHORDS[chordIx%4][0]+7),rev:0.5,dest:N.mix});}}
function twistBy(d,user){B+=d;if(user)lastUser=performance.now()/1000;checkCrossings();prevB=B;}
function shake(){st.seed=(R()*1e6)|0;make(st.seed);for(let k=0;k<NF;k++)frags[k].prev=[];checkCrossings();MM.toast('Shaken: the fragments fall into a new arrangement');}
/* ---------- pointer on the barrel ---------- */
function angOf(x,y){return Math.atan2(y-G.cy,x-G.cx);}
function hit(x,y,ph){if(!G)return;const now=performance.now()/1000,r=Math.hypot(x-G.cx,y-G.cy);
  if(ph==='down'){touch();twist={a:angOf(x,y),ring:r>G.Rb*0.92};lastUser=now;return;}
  if(!twist)return;
  if(ph==='move'){const a=angOf(x,y);let d=adiff(a,twist.a);twistBy(d,true);twist.a=a;return;}
  if(ph==='up'){twist=null;}}
function wheel(e){e.preventDefault();touch();twistBy(e.deltaY*0.0015,true);}
/* ---------- transport ---------- */
function step(i,t,sd){}
function draw(ts){cv.fit();G=geom();if(!frags.length)make(st.seed);const g=cv.g,{W,H,cx,cy,Ro,Rb,Rc}=G,vj=MMX.vjOn,lv=MMX.level();level+=(lv.rms-level)*0.25;const now=performance.now()/1000,dt=Math.min(0.1,lastFrame?now-lastFrame:0.016);lastFrame=now;
  // creep
  if(MM.playing&&!twist&&now-lastUser>0.6){twistBy(st.creep*dt,false);}
  frags.forEach(f=>{f.phase+=dt/f.loop;});
  chordT+=dt;if(chordT>16/Math.max(0.05,st.drift)){chordT=0;chordIx++;}
  if(bedSrc)N.bed.gain.setTargetAtTime(MM.playing?st.bed*st.lv*0.5:0,MM.now,0.8);
  // background: dark stone wall
  g.fillStyle=vj?'#050408':'#14111a';g.fillRect(0,0,W,H);
  const lead='#07060a';
  // outer stone ring
  g.fillStyle=vj?'#1a1622':'#2a2533';g.beginPath();g.arc(cx,cy,Ro*1.06,0,TAU);g.fill();
  g.strokeStyle='#07060a';g.lineWidth=Ro*0.07;g.beginPath();g.arc(cx,cy,Ro,0,TAU);g.stroke();
  // glass disc base
  const bg=g.createRadialGradient(cx,cy,Rc,cx,cy,Rb);bg.addColorStop(0,'#1d3a6b');bg.addColorStop(1,'#0f2346');g.fillStyle=bg;g.beginPath();g.arc(cx,cy,Rb,0,TAU);g.fill();
  // wedges of background glass
  const M=Math.round(st.mirrors),w=TAU/M;
  for(let j=0;j<M;j++){const a0=B+j*w;g.fillStyle=j%2?'rgba(200,170,90,.07)':'rgba(120,60,120,.08)';g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,Rb,a0,a0+w);g.closePath();g.fill();}
  // fragments and images
  g.save();g.beginPath();g.arc(cx,cy,Rb,0,TAU);g.clip();
  for(let k=0;k<NF;k++){const f=frags[k];f.glow*=0.94;images(k).forEach(img=>{const rr=f.rad*(Rb-Rc)+Rc,x=cx+Math.cos(img.ang)*rr,y=cy+Math.sin(img.ang)*rr,sz=f.size*Rb;
    g.save();g.translate(x,y);g.rotate(img.ang+(img.mirror?-f.a*0+0.4:0.4));if(img.mirror)g.scale(-1,1);
    if(vj||f.glow>0.05){g.shadowColor=JEWEL[k];g.shadowBlur=(vj?18:0)+f.glow*40+level*(vj?80:10);}
    g.fillStyle=JEWEL[k];g.globalAlpha=0.92;g.beginPath();f.pts.forEach(([u,v],j)=>j?g.lineTo(u*sz,v*sz):g.moveTo(u*sz,v*sz));g.closePath();g.fill();g.globalAlpha=1;g.shadowBlur=0;
    g.strokeStyle=lead;g.lineWidth=Math.max(2,Rb*0.012);g.stroke();
    g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=1;g.beginPath();g.moveTo(f.pts[0][0]*sz*0.6,f.pts[0][1]*sz*0.6);g.lineTo(0,0);g.stroke();g.restore();});}
  // lead cames: mirror lines
  g.strokeStyle=lead;g.lineWidth=Math.max(3,Rb*0.018);for(let j=0;j<M;j++){const a=B+j*w;g.beginPath();g.moveTo(cx+Math.cos(a)*Rc,cy+Math.sin(a)*Rc);g.lineTo(cx+Math.cos(a)*Rb,cy+Math.sin(a)*Rb);g.stroke();}
  for(const q of [0.42,0.68]){g.lineWidth=Math.max(2.5,Rb*0.014);g.beginPath();g.arc(cx,cy,Rc+(Rb-Rc)*q,0,TAU);g.stroke();}
  // small roundels in the outer band
  g.lineWidth=2;for(let j=0;j<M*2;j++){const a=B+(j+0.5)*w/2,rr=Rc+(Rb-Rc)*0.84;g.fillStyle=['#e0a526','#b8202e','#1f8a55','#1f4fa8'][j%4];g.beginPath();g.arc(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,Rb*0.035,0,TAU);g.fill();g.stroke();}
  g.restore();
  // central medallion
  g.fillStyle='#c9a24a';g.beginPath();g.arc(cx,cy,Rc,0,TAU);g.fill();g.strokeStyle=lead;g.lineWidth=Math.max(3,Rb*0.02);g.stroke();
  g.fillStyle='#7a1b27';g.beginPath();g.arc(cx,cy,Rc*0.62,0,TAU);g.fill();g.stroke();
  // barrel: outer ring with grip ticks
  g.strokeStyle=lead;g.lineWidth=Ro-Rb;g.beginPath();g.arc(cx,cy,(Ro+Rb)/2,0,TAU);g.stroke();
  g.strokeStyle='#3b3446';g.lineWidth=(Ro-Rb)*0.55;g.beginPath();g.arc(cx,cy,(Ro+Rb)/2,0,TAU);g.stroke();
  for(let j=0;j<48;j++){const a=B+j*TAU/48;g.strokeStyle=twist?'#e8c86a':'#8a7a55';g.lineWidth=j%4?1.5:3;g.beginPath();g.moveTo(cx+Math.cos(a)*(Rb+3),cy+Math.sin(a)*(Rb+3));g.lineTo(cx+Math.cos(a)*(Ro-3),cy+Math.sin(a)*(Ro-3));g.stroke();}
  g.strokeStyle='#c9a24a';g.lineWidth=1.5;g.beginPath();g.arc(cx,cy,Ro+2,0,TAU);g.stroke();
  // reading line at 12 o'clock
  g.strokeStyle='#f6efe0';g.lineWidth=2;g.setLineDash([6,5]);g.beginPath();g.moveTo(cx,cy-Rc);g.lineTo(cx,cy-Ro*1.02);g.stroke();g.setLineDash([]);
  g.save();g.translate(cx,cy);g.rotate(B);g.fillStyle='rgba(246,239,224,.8)';g.font=`700 ${Math.max(8,Rc*0.26)}px Cinzel`;g.textAlign='center';g.fillText('BARREL',0,4);g.restore();
  g.fillStyle='#f6efe0';g.beginPath();g.moveTo(cx-8,cy-Ro*1.06-8);g.lineTo(cx+8,cy-Ro*1.06-8);g.lineTo(cx,cy-Ro*1.06+4);g.closePath();g.fill();
  grainsFx=grainsFx.filter(q=>{q.life-=0.025;if(q.life<=0)return false;g.globalAlpha=q.life;g.strokeStyle=JEWEL[q.k];g.lineWidth=3;g.beginPath();g.arc(cx,cy-Rc-(Rb-Rc)*frags[q.k].rad,(1-q.life)*30+6,0,TAU);g.stroke();g.globalAlpha=1;return true;});
  if(!vj){g.fillStyle='#c9a24a';g.font=`700 ${Math.min(30,W*0.024)}px Cinzel`;g.textAlign='left';g.fillText('KALEIDOSCOPE MIRRORS',24,H-58);
    g.fillStyle='#f3e9d2';g.font=`400 ${Math.min(16,W*0.013)}px 'Cormorant Garamond'`;g.fillText(`${M} mirrors · grains ${plays} · ${NM[st.key]} ${st.scale} · chord ${chordIx%4+1} · ${MM.playing?(now-lastUser>0.6?'the barrel creeps':'your twist overrides the creep'):'PLAY: the barrel creeps on its own'}`,24,H-34);
    }
  g.textAlign='left';}
const mk=(len,fn)=>{const c=MM.ctx,sr=c.sampleRate,b=c.createBuffer(1,(sr*len)|0,sr),d=b.getChannelData(0);let pk=0;for(let i=0;i<d.length;i++){const v=fn(i/sr,i);d[i]=Number.isFinite(v)?v:0;pk=Math.max(pk,Math.abs(d[i]));}for(let i=0;i<d.length;i++)d[i]*=0.8/(pk||1);return b;};
const D4=293.66;
const FBS={
  ruby:()=>mk(4,t=>{const f=D4/2;let s=0;for(let h=1;h<10;h++)s+=Math.sin(TAU*f*h*t*(1+0.001*h))/Math.pow(h,1.3);return s*(0.8+0.2*Math.sin(TAU*0.3*t));}),
  cobalt:()=>mk(4,t=>(Math.sin(TAU*D4*t)+0.5*Math.sin(TAU*D4*2.003*t)+0.2*Math.sin(TAU*D4*3*t))*Math.min(1,t*3)*(0.7+0.3*Math.sin(TAU*0.21*t+1))),
  emerald:()=>{let ph=0;const sr=MM.ctx.sampleRate;return mk(3,t=>{const f=D4*1.5*(1+0.004*Math.sin(TAU*4.5*t));ph+=TAU*f/sr;return (Math.sin(ph)+0.3*Math.sin(3*ph))*Math.exp(-((t%0.75))*1.5);});},
  amber:()=>mk(4,t=>(Math.sin(TAU*D4*2*t)+0.45*Math.sin(TAU*D4*2*2.76*t)*Math.exp(-t*0.8)+0.2*Math.sin(TAU*D4*2*5.4*t)*Math.exp(-t*1.5))*(0.75+0.25*Math.sin(TAU*0.17*t))),
  violet:()=>{let lp=0;return mk(4,t=>{lp+=0.02*((R()*2-1)-lp);return lp*4+0.5*Math.sin(TAU*D4*0.75*t)+0.25*Math.sin(TAU*D4*0.75*1.5*t);});},
  coral:()=>{let ph=0;const sr=MM.ctx.sampleRate;return mk(3.5,t=>{const f0=D4*(1+0.01*Math.sin(TAU*5*t));ph+=TAU*f0/sr;let v=0;const F=[600,1100,2600];for(let h=1;h<20;h++){const f=h*f0;v+=(Math.exp(-(((f-F[0])/120)**2))+0.5*Math.exp(-(((f-F[1])/160)**2))+0.2*Math.exp(-(((f-F[2])/300)**2)))*Math.sin(h*ph);}return v;});},
  chime:()=>mk(3,t=>(Math.sin(TAU*D4*4*t)+0.4*Math.sin(TAU*D4*4*2.32*t)*Math.exp(-t*1.2)+0.2*Math.sin(TAU*D4*4*4.25*t)*Math.exp(-t*2))*Math.exp(-t*1.1)*Math.min(1,t*800)),
  bed:()=>{let lp=0;return mk(6,t=>{lp+=0.01*((R()*2-1)-lp);return lp*3+0.4*Math.sin(TAU*D4/4*t)+0.2*Math.sin(TAU*D4/4*1.5*t+0.5);});}};
const cfg={bpm:72,div:4,step,draw,start:()=>{},stop:()=>{},onSamples:list=>{MMX.assign(list);},
  key:e=>{if(MMX.key(e))return;const k=e.key.toLowerCase();if(k==='g')side();else if(k==='n')shake();else if(e.key==='ArrowLeft'){touch();twistBy(-0.08,true);}else if(e.key==='ArrowRight'){touch();twistBy(0.08,true);}else if(/^[1-6]$/.test(k)){touch();const j=+k-1;grain(j,{ang:READ,mirror:false},1);}},
  setup(){MM.ensure();const c=MM.ctx;N.mix=c.createGain();N.mix.connect(MM.out);Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());cv=MM.canvas('#cv');G=geom();make(st.seed);
    N.bed=c.createGain();N.bed.gain.value=0;N.bed.connect(N.mix);bedSrc=c.createBufferSource();bedSrc.buffer=FBS.bed();bedSrc.loop=true;bedSrc.connect(N.bed);bedSrc.start();
    MMX.init({state:st,slots:[['Fragment 1: ruby (loop)','ruby'],['Fragment 2: cobalt (loop)','cobalt'],['Fragment 3: emerald (loop)','emerald'],['Fragment 4: amber (loop)','amber'],['Fragment 5: violet (loop)','violet'],['Fragment 6: coral (loop)','coral'],['Glass chime','chime']].map(([label,kind],i)=>({label,kind,rv:[0.4,0.4,0.35,0.45,0.5,0.35,0.6][i],gain:[0.8,0.8,0.8,0.75,0.75,0.8,0.7][i]})),
      onSlot:i=>{MMX.fire(i,MM.now+0.02,{maxDur:1.5,dest:N.mix});},onTrim:()=>{},onPreset:()=>{make(st.seed);},
      factory:fac(),extra:{get:()=>({seed:st.seed,B:+B.toFixed(3)}),set:x=>{if(!x)return;if(x.seed){st.seed=x.seed;make(st.seed);}if(x.B!=null)B=+x.B;}},
      keys:[['drag the outer ring','twist the barrel: fragments crossing the reading line play grains'],['scroll over the ring','twist the barrel'],['left and right arrows','twist the barrel'],['1 to 6','play a fragment'],['N','shake the fragments into a new arrangement'],['G','settings drawer'],['F','glowing rose-window VJ view']],
      midiHelp:'Notes twist the barrel: notes below C4 turn it left, notes from C4 up turn it right, further from C4 means further. CC 1 sets the creep speed.',
      midi:(n,v,on)=>{if(!on)return;touch();twistBy((n-60)/12*0.5*(0.5+v),true);}});
    MMX.vj('#view');const C=[0,1,2,3].map(k=>MM.$('#c'+k));
    MMX.ctl(C[0],'mirrors',{label:'Mirrors (symmetry)',min:4,max:12,step:1});MMX.ctl(C[0],'creep',{label:'Creep speed (rad/s)',min:0,max:0.8,cc:1});
    MMX.ctl(C[1],'grain',{label:'Grain length (s)',min:0.2,max:3});MMX.ctl(C[1],'density',{label:'Density (chance a crossing sounds)',min:0,max:1});
    MMX.ctl(C[2],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});MMX.ctl(C[2],'scale',{type:'select',label:'Scale',options:[['dorian','dorian'],['major','major'],['minor','minor'],['lydian','lydian'],['penta','major pentatonic'],['minpent','minor pentatonic']]});
    MMX.ctl(C[2],'drift',{label:'Chord drift speed',min:0,max:2});MMX.ctl(C[2],'tempo',{label:'Tempo',min:40,max:120,step:1,on:v=>MM.bpm=v});
    [['frag','Fragments'],['chime','Glass chime'],['bed','Drone bed'],['lv','Level']].forEach(([k,l])=>MMX.ctl(C[3],k,{label:l,min:0,max:1.5}));
    MM.drag(MM.$('#cv'),hit);MM.$('#cv').addEventListener('wheel',wheel,{passive:false});MM.$('#gear').onclick=()=>side();MM.$('#b-n').onclick=shake;
    MM.$('#b-l').onclick=()=>{touch();twistBy(-0.3,true);};MM.$('#b-r').onclick=()=>{touch();twistBy(0.3,true);};
  }};
function fac(){const b0=JSON.parse(JSON.stringify(st)),P0=o=>({full:{params:Object.assign({},b0,o),extra:{seed:o.seed||b0.seed}}});
  return{'Six mirrors at dusk (default)':{},'Twelve mirrors, fine shimmer':P0({mirrors:12,grain:0.5,creep:0.2}),'Four mirrors, long grains':P0({mirrors:4,grain:2.4,creep:0.06}),'Lydian drift':P0({scale:'lydian',key:5,drift:1.2,seed:77}),'Still barrel, sparse':P0({creep:0,density:0.5,bed:0.1,seed:909})};}
MM.init(cfg);
