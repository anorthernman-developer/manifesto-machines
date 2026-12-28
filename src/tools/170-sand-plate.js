/*META
{"title": "Sand Plate", "deep": true, "category": "nature/philosophy", "date": "2026-12-28",
"interaction": "Bowing the edge of a sand-covered plate: grab the bow at the right edge of a square metal plate and drag it up and down along the edge, as a violin bow is drawn across a plate. Bowing speed sets loudness, and where you bow along the edge chooses the vibration mode. The plate rings with a sustained tone, and hundreds of sand grains bounce away from the moving parts and settle along the still nodal lines, drawing the mode's figure. When the figure settles, the nodal pattern is read as a chord. Sprinkle fresh sand by clicking the plate, and change mode by bowing at a different point on the edge.",
"interaction_family": "Bowing the edge of a sand-covered plate",
"kicker": "NATURE AND PHILOSOPHY · CHLADNI FIGURES: SAND GATHERING ON THE NODAL LINES OF A VIBRATING PLATE",
"bpm": 66,
"idea": "In the 1780s it was shown that a metal plate sprinkled with sand and bowed at its edge vibrates in patterns. The sand jumps away from the parts that move most and gathers along the lines that stay still, the nodal lines, making stars, crosses and lattices that change with pitch and with where the plate is bowed or touched. The figures made visible an old philosophical idea: invisible vibration has a hidden order, and form can emerge from motion. Sand Plate lets you bow a plate, hear its mode, and watch your own sounds settle into its figure.",
"controls": "6 slots (bow tone, three nodal voices, sand hiss and plate knock); tempo, key and scale; bow friction, sand amount, grain speed, mode count; levels; full-screen seismograph VJ view.",
"how": "A square dark plate dusted with pale sand sits on a seismograph-style chart. Grab the bow, the long thin stick at the right edge, and drag it up and down along the edge. The plate begins to sing, louder the faster you bow, and the sand grains hop away from the vibrating areas and settle on the still lines, slowly drawing a figure. Where you bow along the edge chooses the mode: bow near a corner for a simple cross, nearer the middle for stars and lattices. When the sand settles, the figure is read as a chord whose notes come from the nodal lines. Click anywhere on the plate to sprinkle fresh sand, and double-click to knock the plate and scatter it. Keys: hold B to bow without the mouse, M changes mode, S sprinkles sand. Settings (G) hold bow friction, sand, tempo and tuning; the deck (D) holds your sounds with S and E trim handles; F is the full-screen view.",
"play": "The bow is a continuous gesture: keep moving and the tone is sustained, stop and it fades. The sand is the score that the vibration writes, and reading where it settles turns a physical pattern into harmony.",
"fonts": "family=Courier+Prime:wght@400;700&family=Libre+Baskerville:wght@400;700",
"manifesto": {"name": "Chladni figures: sand gathering on the nodal lines of a vibrating plate, and form emerging from vibration", "short": "Chladni figures (1787)", "author": "Inspired by the plate figures published in 1787 and by later studies of vibrating plates and nodal lines", "year": "1787", "where": "Europe",
 "ideas": [
  "In our words: a bowed plate vibrates in modes, each with areas that move strongly and lines that stay still.",
  "In our words: sand bounces away from motion and collects on the still nodal lines, so the invisible mode becomes visible.",
  "In our words: bowing or touching the plate at different places favours different modes and different figures.",
  "In our words: higher modes divide the plate into more regions and draw more intricate figures.",
  "In our words: the figures suggest that form can be a trace left by motion, an idea that links acoustics with natural pattern."
 ],
 "quotes": [],
 "system": "Plate modes are modelled as combinations of cosines, cos(n pi x) cos(m pi y) minus cos(m pi x) cos(n pi y), whose zero lines are the nodal lines. Bow position along the edge selects the mode pair (n, m). Bow speed drives a sustained bowed voice from slot 1 through a resonant filter. Sand grains move down the gradient of vibration amplitude with random hops, settling near nodes. When the bow stops, the settled figure is read by sampling nodal regions and firing the nodal voice slots as a chord in the chosen scale."},
"design": {"name": "Seismograph drum chart: smoked or inked paper wrapped on a rotating drum, fine parallel trace lines, time marks along the edge, a red registration stamp and plain scientific serif captions (late 19th to mid 20th century)", "short": "Seismograph drum chart",
 "hallmarks": [
  "Long parallel trace lines running across the sheet like a drum recording",
  "Small time marks and ruled edges, here around the plate",
  "A single red registration stamp and typed or serif captions",
  "Dark ink on warm off-white paper, with the plate itself as a dark square"
 ],
 "works": [
  "Smoked-paper seismograms from early observatory drum recorders (late 19th century)",
  "Ink-trace seismograph records with minute marks (early 20th century)",
  "Published plates of Chladni figures from acoustics treatises (1787 onwards)"
 ]},
"try": [
 "Load a bowed string or voice into slot 1 through the deck (D), trim it with the S and E handles, then bow the edge slowly and listen to your sound sustain while the sand draws its figure.",
 "Put three different short sounds into slots 2 to 4 so the chord read from the settled sand is made of your own recordings, then bow at different points on the edge to change the figure and the chord.",
 "Sprinkle sand, bow quickly for a bright complex mode, stop, and record the chord with REC; repeat for several modes and use the recordings as a sequence."
]}
*/
/*CSS
:root{--bg:#f3ecdc;--fg:#1b1b1b;--acc:#b3302a;--bar-bg:#222;--bar-fg:#f3ecdc;--bar-font:'Courier Prime',monospace;--learn-font:'Libre Baskerville',serif;--learn-bg:#f3ecdc;--deck-bg:#f3ecdc;--deck-fg:#1b1b1b}
#view{position:absolute;inset:0;overflow:hidden;background:#f3ecdc}#cv{position:absolute;inset:0;width:100%;height:100%;cursor:crosshair;touch-action:none}
#hint{position:absolute;left:50%;top:12px;transform:translateX(-50%);background:#222;color:#f3ecdc;font:700 13px 'Courier Prime',monospace;letter-spacing:.03em;padding:6px 16px;border:2px solid #1b1b1b;box-shadow:4px 4px 0 #b3302a;pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear{position:absolute;left:16px;top:auto;bottom:58px;z-index:21;font:700 13px 'Courier Prime',monospace;letter-spacing:.12em;background:#f3ecdc;color:#1b1b1b;border:2px solid #1b1b1b;padding:4px 12px;cursor:pointer;box-shadow:3px 3px 0 #b3302a}
#side{position:absolute;left:0;top:0;bottom:0;width:330px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:54px 14px 16px;background:#f3ecdc;border-right:3px solid #1b1b1b;font:14px 'Libre Baskerville',serif;color:#1b1b1b}#side.open{transform:none}
#side h3{font:700 15px 'Courier Prime',monospace;letter-spacing:.08em;text-transform:uppercase;color:#b3302a;margin:14px 0 6px;border-bottom:2px solid #1b1b1b;padding-bottom:2px}
#side .mmx-ctl{grid-template-columns:138px 1fr 44px;font:12px 'Courier Prime',monospace}#side .mmx-ctl select{grid-column:2/4;min-width:0}
#mm-learn-dlg h2{font:700 26px/1.15 'Libre Baskerville',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:62px;bottom:auto;left:auto;right:24px;transform:none}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Sand Plate: a square plate dusted with sand and a bow at its right edge. Drag the bow up and down along the edge to make the plate sing and the sand settle into nodal figures; click the plate to sprinkle sand"></canvas>
<div id="hint">Drag the bow up and down along the right edge of the plate · The sand settles into the figure · Click the plate to sprinkle sand</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><h3>plate &amp; sand</h3><div id="c0"></div><h3>tempo &amp; tuning</h3><div id="c1"></div><h3>levels</h3><div id="c2"></div></div>
*/
const TAU=Math.PI*2, clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), R=Math.random;
const NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const SC={minor:[0,2,3,5,7,8,10],dorian:[0,2,3,5,7,9,10],major:[0,2,4,5,7,9,11],penta:[0,2,4,7,9],lydian:[0,2,4,6,7,9,11]};
const MODES=[[1,2],[2,3],[1,3],[3,4],[2,5],[3,5],[4,5],[1,4]];
const st={friction:0.6, sandAmt:0.7, grainSpeed:1, tempo:66, key:0, scale:'penta', bowLv:0.8, chordLv:0.9, sandLv:0.35, lv:0.95};
let cv, G={}, N={}, grains=[], drag=null, hintGone=false, tPrev=0, phase=0;
let modeIdx=0, bowY=0.5, bowSpeed=0, bowing=false, energy=0, bowVoice=null, strokes=0, chords=0, sprinkles=0, settleT=0, settled=false, keyBow=false, lastClick=0, chordNotes=[];

function degToSemis(deg){const sc=SC[st.scale]||SC.penta;const o=Math.floor(deg/sc.length), m=((deg%sc.length)+sc.length)%sc.length;return o*12+sc[m]+st.key;}
function hideHint(){if(!hintGone){hintGone=true;MM.$('#hint')?.classList.add('gone');}}
function audio(){MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();}

function geom(){
  const w=cv.w,h=cv.h, size=Math.min(w*0.56,h*0.7,520);
  const px=(w-size)*0.46, py=Math.max(80,(h-size)*0.55);
  return {w,h,px,py,size,bowX:px+size+26};
}
function amp(u,v){ const [n,m]=MODES[modeIdx]; return Math.cos(n*Math.PI*u)*Math.cos(m*Math.PI*v)-Math.cos(m*Math.PI*u)*Math.cos(n*Math.PI*v); }
function sprinkle(n){
  const count=n??Math.round(260+st.sandAmt*500);
  grains=[]; for(let i=0;i<count;i++) grains.push({u:R(),v:R()});
  sprinkles++;
}
function modeFromBow(){ const idx=clamp(Math.floor(bowY*MODES.length),0,MODES.length-1); if(idx!==modeIdx){ modeIdx=idx; settled=false; } }

function startBow(){
  audio(); hideHint();
  if(bowVoice) return;
  const c=MM.ctx;
  const src=c.createBufferSource(); src.buffer=MMX.buf(0); src.loop=true;
  const {a,len}=MMX.region(0); src.loopStart=a; src.loopEnd=a+len;
  const bp=c.createBiquadFilter(); bp.type='bandpass'; bp.Q.value=3+st.friction*6;
  const gn=c.createGain(); gn.gain.value=0.0001;
  src.connect(bp); bp.connect(gn); gn.connect(N.pre);
  src.start(0,a);
  bowVoice={src,bp,gn};
}
function stopBow(){ if(!bowVoice)return; const {src,gn}=bowVoice; try{ gn.gain.setTargetAtTime(0.0001,MM.now,0.15); src.stop(MM.now+1.2);}catch(e){} bowVoice=null; settleT=0.9; settled=false; }
function updateBow(){
  if(!bowVoice)return;
  const [n,m]=MODES[modeIdx];
  const f=110*Math.sqrt(n*n+m*m)*Math.pow(2,st.key/12)*0.5;
  bowVoice.bp.frequency.setTargetAtTime(clamp(f,80,4000),MM.now,0.05);
  const lvl=clamp(bowSpeed/600,0,1);
  bowVoice.gn.gain.setTargetAtTime(0.0001+lvl*st.bowLv*0.7,MM.now,0.04);
  const s=MMX.S.slots[0]; bowVoice.src.playbackRate.setTargetAtTime(Math.pow(2,(s.pitch)/12)*clamp(f/220,0.5,3),MM.now,0.05);
}
function readChord(){
  audio(); chords++;
  const [n,m]=MODES[modeIdx];
  const notes=[0, n, m, n+m].map((d,i)=>d%7);
  chordNotes=notes;
  notes.forEach((d,i)=>{ MMX.fire(1+(i%3), MM.now+0.02+i*0.06, {semis:degToSemis(d)+(i===3?12:0), maxDur:2.4, gain:st.chordLv*0.6, pan:(i-1.5)*0.3, dest:N.pre, fadeIn:0.03, fadeOut:0.8}); });
  MMX.fire(4, MM.now, {maxDur:0.5, gain:st.sandLv*0.6, dest:N.pre});
}

function hit(x,y,kind,e){
  const inPlate=x>G.px&&x<G.px+G.size&&y>G.py&&y<G.py+G.size;
  if(kind==='down'){
    const nearBow=Math.abs(x-G.bowX)<34 && y>G.py-20 && y<G.py+G.size+20;
    if(nearBow || (x>G.px+G.size && x<G.px+G.size+70)){ drag={kind:'bow',ly:y,lt:performance.now()}; bowing=true; bowY=clamp((y-G.py)/G.size,0,0.999); modeFromBow(); startBow(); return; }
    if(inPlate){
      const now=performance.now();
      if(now-lastClick<320){ grains.forEach(p=>{p.u=clamp(p.u+(R()-0.5)*0.3,0,1); p.v=clamp(p.v+(R()-0.5)*0.3,0,1);}); audio(); MMX.fire(5,MM.now,{maxDur:0.4,gain:0.6,dest:N.pre}); }
      else { sprinkle(); audio(); MMX.fire(4,MM.now,{maxDur:0.6,gain:st.sandLv,dest:N.pre}); hideHint(); }
      lastClick=now; return;
    }
    return;
  }
  if(!drag)return;
  if(kind==='move'&&drag.kind==='bow'){
    const now=performance.now(), dt=Math.max(8,now-drag.lt);
    bowSpeed=bowSpeed*0.6+Math.abs(y-drag.ly)/dt*1000*0.4; drag.ly=y; drag.lt=now;
    bowY=clamp((y-G.py)/G.size,0,0.999); modeFromBow(); strokes++;
  }else if(kind==='up'){
    if(drag.kind==='bow'){ bowing=false; if(!keyBow) stopBow(); }
    drag=null;
  }
}

function sandStep(dt){
  const e=energy; if(e<0.02) return;
  const eps=0.01, sp=st.grainSpeed;
  for(const p of grains){
    const a=Math.abs(amp(p.u,p.v));
    const gx=(Math.abs(amp(clamp(p.u+eps,0,1),p.v))-Math.abs(amp(clamp(p.u-eps,0,1),p.v)))/(2*eps);
    const gy=(Math.abs(amp(p.u,clamp(p.v+eps,0,1)))-Math.abs(amp(p.u,clamp(p.v-eps,0,1))))/(2*eps);
    const hop=a*e*0.9;
    p.u+=(-gx*0.012*e*sp + (R()-0.5)*hop*0.08)*dt*60*0.5;
    p.v+=(-gy*0.012*e*sp + (R()-0.5)*hop*0.08)*dt*60*0.5;
    p.u=clamp(p.u,0,1); p.v=clamp(p.v,0,1);
  }
}
function step(s,t){ if(s%8===0 && !bowing) MMX.fire(4,t,{maxDur:0.3,gain:st.sandLv*0.25,dest:N.pre}); }

function draw(now){
  cv.fit(); const dt=clamp(now-(tPrev||now),0.001,0.05); tPrev=now; phase+=dt; G=geom();
  if(!grains.length) sprinkle();
  if(keyBow){ bowSpeed=bowSpeed*0.9+380*0.1; if(!bowVoice) startBow(); }
  const target=(bowing||keyBow)?clamp(bowSpeed/500,0.05,1):0;
  energy+=(target-energy)*Math.min(1,dt*6);
  if(!bowing&&!keyBow) bowSpeed*=Math.pow(0.05,dt);
  if(bowVoice) updateBow();
  if(!bowVoice && settleT>0){ settleT-=dt; if(settleT<=0 && !settled){ settled=true; readChord(); } }
  sandStep(dt);
  if(N.mix)N.mix.gain.setTargetAtTime(st.lv,MM.now,0.03);
  const g=cv.g, w=G.w, h=G.h, vj=MMX.vjOn, lv=MMX.level?MMX.level().rms:0;
  // seismograph paper
  g.fillStyle='#f3ecdc'; g.fillRect(0,0,w,h);
  g.strokeStyle='rgba(40,40,60,0.16)'; g.lineWidth=1;
  for(let y=18;y<h;y+=22){ g.beginPath(); for(let x=0;x<w;x+=6){ const yy=y+Math.sin(x*0.03+y)*1.2+Math.sin(x*0.11+y*0.7)*0.6; x?g.lineTo(x,yy):g.moveTo(x,yy);} g.stroke(); }
  g.strokeStyle='rgba(179,48,42,0.35)'; for(let x=30;x<w;x+=120){ g.beginPath(); g.moveTo(x,8); g.lineTo(x,18); g.stroke(); }
  // plate
  g.fillStyle='#2a2d33'; g.fillRect(G.px,G.py,G.size,G.size);
  g.strokeStyle='#1b1b1b'; g.lineWidth=4; g.strokeRect(G.px,G.py,G.size,G.size);
  // faint mode shading while bowing
  if(energy>0.05){ g.globalAlpha=0.18*energy; g.fillStyle='#7d8aa0'; const N0=36; for(let i=0;i<N0;i++)for(let j=0;j<N0;j++){ const u=(i+0.5)/N0, v=(j+0.5)/N0; if(Math.abs(amp(u,v))>0.6) g.fillRect(G.px+u*G.size-G.size/N0/2,G.py+v*G.size-G.size/N0/2,G.size/N0,G.size/N0);} g.globalAlpha=1; }
  g.fillStyle='#efe3b8';
  for(const p of grains){ g.fillRect(G.px+p.u*G.size-1.2,G.py+p.v*G.size-1.2,2.4,2.4); }
  // centre support
  g.fillStyle='#8a8f99'; g.beginPath(); g.arc(G.px+G.size/2,G.py+G.size/2,5,0,TAU); g.fill();
  // bow
  const bx=G.bowX, by=G.py+bowY*G.size;
  g.strokeStyle=bowing||keyBow?'#b3302a':'#6b4a2b'; g.lineWidth=7; g.lineCap='round';
  g.beginPath(); g.moveTo(bx,G.py-24); g.quadraticCurveTo(bx+16,G.py+G.size/2,bx,G.py+G.size+24); g.stroke();
  g.strokeStyle='#e8dcc0'; g.lineWidth=2; g.beginPath(); g.moveTo(bx-5,G.py-24); g.lineTo(bx-5,G.py+G.size+24); g.stroke();
  g.fillStyle='#b3302a'; g.beginPath(); g.arc(bx-2,by,11,0,TAU); g.fill(); g.strokeStyle='#1b1b1b'; g.lineWidth=2; g.stroke();
  if(!vj){
    g.fillStyle='#1b1b1b'; g.font='700 28px "Libre Baskerville",serif'; g.textAlign='left'; g.fillText('SAND PLATE', 34, 62);
    g.font='400 13px "Courier Prime",monospace'; g.fillText('CHLADNI FIGURES · NODAL LINES · FORM FROM VIBRATION', 34, 82);
    const [n,m]=MODES[modeIdx];
    g.fillText('MODE ('+n+', '+m+')  ·  BOW '+(bowing||keyBow?'BOWING':'STILL')+'  ·  GRAINS '+grains.length+'  ·  CHORDS READ '+chords, 34, h-26);
    // red stamp
    g.save(); g.translate(w-110,h-90); g.rotate(-0.12); g.strokeStyle='#b3302a'; g.lineWidth=3; g.strokeRect(-44,-26,88,52); g.fillStyle='#b3302a'; g.font='700 16px "Courier Prime",monospace'; g.textAlign='center'; g.fillText('PLATE',0,-2); g.fillText('No. 170',0,18); g.restore();
  }
}
function side(){MM.$('#side').classList.toggle('open');}
function mk(len,fn){const sr=MM.ctx.sampleRate,n=Math.floor(len*sr),b=MM.ctx.createBuffer(1,n,sr),d=b.getChannelData(0);let mx=0;for(let i=0;i<n;i++){const v=fn(i/sr,i,sr);d[i]=v;if(Math.abs(v)>mx)mx=Math.abs(v);}if(mx>0.001){const s=0.88/mx;for(let i=0;i<n;i++)d[i]*=s;}return b;}
const FBS={
  bow:()=>mk(2.0,(t)=>{let v=0;for(let k=1;k<9;k++)v+=Math.sin(TAU*220*k*t)/k;return v*(0.9+0.1*Math.sin(TAU*5*t));}),
  nodeA:()=>mk(2.4,(t)=>(Math.sin(TAU*261.6*t)+0.3*Math.sin(TAU*523*t))*Math.min(1,t*6)*Math.exp(-t*1.0)),
  nodeB:()=>mk(2.4,(t)=>(Math.sin(TAU*329.6*t)+0.3*Math.sin(TAU*659*t))*Math.min(1,t*6)*Math.exp(-t*1.0)),
  nodeC:()=>mk(2.4,(t)=>(Math.sin(TAU*392*t)+0.3*Math.sin(TAU*784*t))*Math.min(1,t*6)*Math.exp(-t*1.0)),
  sand:()=>mk(0.7,(t)=>(R()*2-1)*Math.exp(-t*5)*0.5),
  knock:()=>mk(0.4,(t)=>(Math.sin(TAU*140*t)*Math.exp(-t*12)+(R()*2-1)*0.3*Math.exp(-t*30)))
};
const cfg={
  bpm:66,div:2,swing:0,step,draw,
  start:()=>{},
  stop:()=>{},
  onSamples:list=>{MMX.assign(list);},
  key:e=>{
    if(MMX.key(e))return;
    const k=e.key.toLowerCase();
    if(k==='g')side();
    else if(k==='b'&&!e.repeat){ keyBow=true; startBow(); }
    else if(k==='m'){ modeIdx=(modeIdx+1)%MODES.length; settled=false; audio(); MMX.fire(5,MM.now,{maxDur:0.3,gain:0.4,dest:N.pre}); }
    else if(k==='s'){ sprinkle(); audio(); MMX.fire(4,MM.now,{maxDur:0.6,gain:st.sandLv,dest:N.pre}); }
  },
  setup(){
    MM.ensure(); const c=MM.ctx;
    N.mix=c.createGain(); N.mix.gain.value=st.lv; N.mix.connect(MM.out);
    N.pre=c.createGain(); N.pre.connect(N.mix);
    const rv=c.createGain(); rv.gain.value=0.35; N.pre.connect(rv); rv.connect(MM.rev);
    Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());
    cv=MM.canvas('#cv'); G=geom(); sprinkle();
    addEventListener('keyup',(e)=>{ if(e.key.toLowerCase()==='b'&&keyBow){ keyBow=false; if(!bowing) stopBow(); } });
    MMX.init({
      state:st,
      slots:[['Bow tone','bow'],['Nodal voice A','nodeA'],['Nodal voice B','nodeB'],['Nodal voice C','nodeC'],['Sand hiss','sand'],['Plate knock','knock']]
        .map(([label,kind],i)=>({label,kind,rv:[0.3,0.45,0.45,0.45,0.2,0.25][i],dl:[0.08,0.15,0.15,0.15,0.05,0.05][i],gain:[0.9,0.85,0.85,0.85,0.6,0.7][i]})),
      onSlot:i=>{MMX.fire(i,MM.now+0.02,{maxDur:1.4,dest:N.pre});},
      factory:fac(),
      midi:(n,v,on)=>{ if(on){ modeIdx=Math.abs(n-36)%MODES.length; readChord(); } },
      midiHelp:'Notes choose a plate mode and read its chord. Any settings slider can be mapped with MIDI learn.',
      keys:[['drag bow up and down','bow the plate edge: sustained tone and moving sand'],['bow position on edge','chooses the vibration mode'],['click plate','sprinkle fresh sand'],['double-click plate','knock and scatter the sand'],['hold B','bow without the mouse'],['M','next mode'],['S','sprinkle sand'],['G','settings drawer'],['D','sample deck with S and E trim handles'],['F','full-screen seismograph VJ mode']]
    });
    MMX.vj('#view');
    const C=[0,1,2].map(k=>MM.$('#c'+k));
    MMX.ctl(C[0],'friction',{label:'Bow friction',min:0,max:1});
    MMX.ctl(C[0],'sandAmt',{label:'Sand amount',min:0.1,max:1,on:()=>sprinkle()});
    MMX.ctl(C[0],'grainSpeed',{label:'Grain speed',min:0.2,max:2.5});
    MMX.ctl(C[1],'tempo',{label:'Tempo',min:40,max:120,step:1,on:v=>MM.bpm=v});
    MMX.ctl(C[1],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});
    MMX.ctl(C[1],'scale',{type:'select',label:'Scale',options:[['penta','pentatonic'],['lydian','lydian'],['major','major'],['minor','minor'],['dorian','dorian']]});
    [['bowLv','Bow tone'],['chordLv','Nodal chords'],['sandLv','Sand'],['lv','Master level']].forEach(([k,l])=>MMX.ctl(C[2],k,{label:l,min:0,max:1.5}));
    MM.drag(MM.$('#cv'),hit);
    MM.$('#gear').onclick=()=>side();
  }
};
function fac(){
  const b0=JSON.parse(JSON.stringify(st)),P0=o=>({full:{params:Object.assign({},b0,o),extra:null}});
  return{
    'Laboratory plate (default)':{},
    'Fine sand, slow grains':P0({sandAmt:1,grainSpeed:0.5}),
    'Lydian glass chords':P0({scale:'lydian',chordLv:1.1}),
    'Rough bow, dark plate':P0({friction:1,scale:'minor',key:9}),
    'Dorian nodal bells':P0({scale:'dorian',key:2,bowLv:0.6})
  };
}
MM.init(cfg);
