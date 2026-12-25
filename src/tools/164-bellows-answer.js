/*META
{"title": "Bellows Answer", "deep": true, "category": "music theory", "date": "2026-12-25",
"interaction": "Pumping and tilting a pleated concertina bellows (push out for Call, pull in for Response): drag horizontally across the central Victorian concertina bellows (or hold Left and Right arrow keys) to pull the pleats open and push them closed. Opening breathes a Call phrase from the leader voice, with air-pressure speed shaping brightness and dynamics; closing triggers the Response choir in echo, melodic inversion, harmonised answer or cadence completion. Tilt the bellows up or down while pumping to bend harmonic voicing and balance.",
"interaction_family": "Pumping and tilting a pleated concertina bellows (push out for Call, pull in for Response)",
"kicker": "MUSIC THEORY · CALL AND RESPONSE (ANTIPHONY): PULL OPEN TO CALL, PUSH CLOSED TO ANSWER",
"bpm": 104,
"idea": "Call and response (antiphony) is one of the oldest architectures in music: a single leader states a phrase and a responding group echoes, inverts, harmonises or completes it. On a free-reed concertina, the physical breath of the instrument naturally divides music into two opposing strokes, draw and press. Bellows Answer binds antiphony directly to that push-and-pull motion so you literally feel the musical dialogue in your hand.",
"controls": "6 slots (two leader reed voices, two responding choir voices, a pedal bass reed and a leather bellows-valve air transient); response mode (echo, inversion, harmony, cadence), phrase length (3 to 6 notes), air-pressure sensitivity, bellows brightness; tempo, key and scale; levels; full-screen Victorian concertina VJ view.",
"how": "A pleated burgundy-and-gilt Victorian concertina spans the engraved trade-catalogue page between two hexagonal mahogany end-plates. Drag outward (left or right away from centre) or hold the Right arrow key to draw the bellows open: each pleat you unfold sounds a note of the Leader Call phrase, with faster pumping opening the air filter for brighter, louder reeds. Reverse direction and push the bellows closed (or hold Left arrow) to hear the Choir Response answer your exact phrase according to the active brass register tab below: ECHO, INVERT, HARMONY or CADENCE. Move your pointer up or down while pumping to tilt the bellows, bending the choir's harmonic voicing. Press N for a new melodic contour or Space for automatic breathing. Settings (G) hold antiphony mode and tuning; the deck (D) holds your sounds with S and E trim handles; F is the full-screen view.",
"play": "Pulling out and pushing in gives Call and Response an unmistakable physical polarity. You never have to remember which bar is the leader and which is the answer because your hand's direction is the dialogue.",
"fonts": "family=Playfair+Display:ital,wght@0,600;0,700;1,400&family=Courier+Prime:wght@400;700",
"manifesto": {"name": "Music theory: call and response (antiphony), melodic inversion and cadential completion", "short": "Call and response (antiphony)", "author": "Inspired by antiphonal vocal traditions, West African and gospel call-and-response dialogue, and Baroque concertato exchanges", "year": "Ancient to present", "where": "Global vocal and instrumental traditions",
 "ideas": [
  "In our words: antiphony turns a single melody into a social conversation between an individual statement and a collective reply.",
  "In our words: repeating a phrase verbatim (echo) confirms an idea, whereas inverting its contour flips its emotional gravity while keeping its rhythmic fingerprint.",
  "In our words: harmonising the answer in thirds or sixths widens the texture right when the listener expects closure.",
  "In our words: a cadential answer resolves an open question on the fifth or second scale degree back home to the tonic.",
  "In our words: tying dynamics and timbre to air pressure makes every phrase breathe like a living lung rather than a flat trigger."
 ],
 "quotes": [],
 "system": "Horizontal pointer drag or arrow keys drive a continuous bellows extension value (0 to 1) with velocity-tracked air pressure modulating a master lowpass filter. Crossing discrete pleat thresholds while opening triggers sequential notes of a scale-quantised Call phrase on the leader slots and records the contour; crossing thresholds while closing transforms that recorded contour via the active antiphony algorithm (echo, melodic inversion around the axis degree, parallel diatonic harmony or tonic cadence) on the choir slots."},
"design": {"name": "Victorian reed-organ and concertina trade catalogue: warm cream rag paper, engraved mahogany and brass rules, burgundy leather bellows folds, gilt corner ornaments, Victorian display serif headings and tabular fingering diagrams (London, 1850s to 1890s)", "short": "Victorian concertina trade catalogue",
 "hallmarks": [
  "Warm cream rag-paper plates bordered by double engraved mahogany and gilt hairline rules",
  "Burgundy pleated leather bellows with brass corner clasps and hexagonal rosewood end-plates",
  "Victorian display serif plate titles paired with monospace reed-stop specifications",
  "Engraved brass register tabs and miniature fingering-chart callouts"
 ],
 "works": [
  "Wheatstone & Co. English Concertina illustrated price lists and instruction books (London, 1850s to 1880s)",
  "Lachenal & Co. Patent Concertina trade catalogues (London, late 19th century)",
  "Mason & Hamlin and Estey Victorian parlour reed-organ illustrated catalogues (1870s)"
 ]},
"try": [
 "Drop a spoken question or short vocal motif into slots 1 and 2 and a lush choral or synth-pad recording into slots 3 and 4 via the deck (D), then pull open slowly and push closed firmly in HARMONY mode.",
 "Switch the brass tab to INVERT and pump briskly while tilting the bellows upward to hear your own sampled melody answered upside-down in a brighter register.",
 "Press Space to let the bellows breathe automatically at a steady tempo while you experiment with the four antiphony tabs and record a dialogue to WAV."
]}
*/
/*CSS
:root{--bg:#f5efe0;--fg:#3a1d14;--acc:#6e1f2a;--bar-bg:#3a1d14;--bar-fg:#f5efe0;--bar-font:'Courier Prime',monospace;--learn-font:'Courier Prime',monospace;--learn-bg:#f5efe0;--deck-bg:#f5efe0;--deck-fg:#3a1d14}
#view{position:absolute;inset:0;overflow:hidden;background:#f5efe0}#cv{position:absolute;inset:0;width:100%;height:100%;cursor:ew-resize;touch-action:none}
#hint{position:absolute;left:50%;top:14px;transform:translateX(-50%);background:#6e1f2a;color:#f5efe0;font:700 12px 'Courier Prime',monospace;letter-spacing:.02em;padding:5px 15px;border:1.5px solid #3a1d14;box-shadow:3px 3px 0 rgba(58,29,20,.28);pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear{position:absolute;left:16px;top:14px;z-index:21;font:700 13px 'Playfair Display',serif;letter-spacing:.06em;background:#f5efe0;color:#3a1d14;border:1.5px solid #3a1d14;padding:4px 12px;cursor:pointer;box-shadow:2px 2px 0 rgba(58,29,20,.25)}
#side{position:absolute;left:0;top:0;bottom:0;width:338px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:54px 14px 16px;background:#f5efe0;border-right:2px solid #3a1d14;font:12px 'Courier Prime',monospace;color:#3a1d14}#side.open{transform:none}
#side h3{font:700 15px 'Playfair Display',serif;letter-spacing:.05em;text-transform:uppercase;color:#6e1f2a;margin:14px 0 6px;border-bottom:1.5px solid #b88930;padding-bottom:2px}
#side .mmx-ctl{grid-template-columns:138px 1fr 44px;font:11px 'Courier Prime',monospace}#side .mmx-ctl select{grid-column:2/4;min-width:0}
#mm-learn-dlg h2{font:700 28px/1.15 'Playfair Display',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:62px;bottom:auto;left:auto;right:24px;transform:none}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Bellows Answer: a pleated Victorian concertina bellows. Drag outward or hold Right arrow to pull open and play the Leader Call phrase; push closed or hold Left arrow to trigger the Choir Response; tilt up or down to bend harmonic voicing"></canvas>
<div id="hint">Drag bellows outward to CALL · Push inward to trigger RESPONSE · Tilt up/down to bend voicing</div><button id="gear" title="G: settings">CATALOGUE / SETTINGS</button></div>
<div id="side"><h3>antiphony &amp; bellows</h3><div id="c0"></div><h3>tuning &amp; scale</h3><div id="c1"></div><h3>levels</h3><div id="c2"></div></div>
*/
const TAU=Math.PI*2, clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), R=Math.random;
const NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const SC={major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10],dorian:[0,2,3,5,7,9,10],mixolydian:[0,2,4,5,7,9,10],penta:[0,2,4,7,9]};
const MODES=['echo','invert','harmony','cadence'];
const MODE_LBL={echo:'ECHO',invert:'INVERT',harmony:'HARMONY',cadence:'CADENCE'};
const PHRASES=[
  [0,2,4,5,4,2],
  [0,3,4,7,5,4],
  [2,4,5,4,2,1],
  [0,2,3,5,6,4],
  [4,5,7,5,4,2]
];

const st={
  mode:'harmony', phraseLen:4, airSens:0.75, bright:0.65,
  tempo:104, key:0, scale:'major',
  leaderLv:0.95, choirLv:0.95, bassLv:0.62, airLv:0.35, lv:0.95
};

let cv, G={}, N={}, phase=0, tPrev=0, hintGone=false;
let bellows={ext:0.25, vel:0, tilt:0, dir:'idle', dragging:false, lastX:0, pleatIdx:0, flash:0};
let phraseIdx=0, callPhrase=[0,2,4,5], lastNotes=[];
let callsPlayed=0, responsesPlayed=0, keyDir=0;

function degToSemis(deg){
  const sc=SC[st.scale]||SC.major;
  const o=Math.floor(deg/sc.length), m=((deg%sc.length)+sc.length)%sc.length;
  return o*12 + sc[m] + st.key;
}

function geom(){
  const w=cv.w, h=cv.h;
  const margin=Math.max(26, w*0.04);
  const plate={x:margin, y:56, w:w-margin*2, h:h-82};
  const cx=w*0.5, cy=plate.y + plate.h*0.47;
  const maxSpan=Math.min(plate.w*0.76, 760);
  const minSpan=Math.min(plate.w*0.26, 220);
  const span=minSpan + bellows.ext*(maxSpan-minSpan);
  const bH=Math.min(230, Math.max(150, plate.h*0.42));
  const tabs=[];
  const tw=Math.min(148, (plate.w-60)/4);
  const tx0=cx - (tw*4 + 36)*0.5;
  const ty=plate.y + plate.h - 58;
  for(let i=0;i<4;i++) tabs.push({x:tx0+i*(tw+12), y:ty, w:tw, h:38, mode:MODES[i]});
  return {w,h,plate,cx,cy,span,minSpan,maxSpan,bH,tabs};
}

function fireCallNote(stepIdx, pressure, t=MM.now+0.005){
  MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
  const base=PHRASES[phraseIdx%PHRASES.length];
  const deg=base[stepIdx%base.length] + Math.round(bellows.tilt*2);
  callPhrase[stepIdx%st.phraseLen]=deg;
  const semis=degToSemis(deg);
  const slot=(stepIdx%2===0)?0:1;
  const dyn=clamp(0.55 + pressure*0.55*st.airSens, 0.45, 1.15);
  MMX.fire(slot,t,{pos:0,semis,maxDur:0.75,gain:st.leaderLv*dyn,dest:N.pre,fadeIn:0.012,fadeOut:0.12});
  if(stepIdx===0){
    MMX.fire(4,t,{pos:0,semis:degToSemis(0)-12,maxDur:1.5,gain:st.bassLv*0.8,dest:N.pre,fadeIn:0.02,fadeOut:0.25});
  }
  if(st.airLv>0.02){
    MMX.fire(5,t,{pos:0,semis:2,maxDur:0.22,gain:st.airLv*dyn*0.7,dest:N.pre,fadeIn:0.005,fadeOut:0.06});
  }
  callsPlayed++;
  bellows.flash=1;
  lastNotes.push({kind:'CALL', deg, semis, t:phase});
  if(lastNotes.length>8) lastNotes.shift();
}

function fireResponseNote(stepIdx, pressure, t=MM.now+0.005){
  MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
  const len=Math.max(2, st.phraseLen);
  const srcDeg=callPhrase[stepIdx%len] ?? 0;
  let ansDeg=srcDeg;
  let harmonyDeg=null;
  const tiltShift=Math.round(bellows.tilt*2);
  if(st.mode==='echo'){
    ansDeg=srcDeg + tiltShift;
  }else if(st.mode==='invert'){
    const axis=callPhrase[0] ?? 2;
    ansDeg=axis - (srcDeg - axis) + tiltShift;
  }else if(st.mode==='harmony'){
    ansDeg=srcDeg + tiltShift;
    harmonyDeg=srcDeg + 2 + tiltShift;
  }else if(st.mode==='cadence'){
    ansDeg=(stepIdx===len-1) ? 0 : (stepIdx===len-2 ? 4 : srcDeg + 1);
    harmonyDeg=ansDeg + 2;
  }
  const dyn=clamp(0.55 + pressure*0.55*st.airSens, 0.45, 1.15);
  MMX.fire(2,t,{pos:0,semis:degToSemis(ansDeg),maxDur:0.9,gain:st.choirLv*dyn*0.95,dest:N.pre,fadeIn:0.015,fadeOut:0.16});
  if(harmonyDeg!==null){
    MMX.fire(3,t+0.012,{pos:0,semis:degToSemis(harmonyDeg),maxDur:0.95,gain:st.choirLv*dyn*0.78,dest:N.pre,fadeIn:0.018,fadeOut:0.18});
  }
  if(st.airLv>0.02){
    MMX.fire(5,t,{pos:0.1,semis:-3,maxDur:0.22,gain:st.airLv*dyn*0.65,dest:N.pre,fadeIn:0.005,fadeOut:0.06});
  }
  responsesPlayed++;
  bellows.flash=1;
  lastNotes.push({kind:'RESP', deg:ansDeg, semis:degToSemis(ansDeg), t:phase});
  if(lastNotes.length>8) lastNotes.shift();
}

function advanceBellows(newExt, pressure){
  const prevExt=bellows.ext;
  const clamped=clamp(newExt, 0.04, 0.98);
  const delta=clamped - prevExt;
  if(Math.abs(delta)<0.001) return;
  bellows.ext=clamped;
  bellows.vel=Math.abs(delta)*40;
  bellows.dir=delta>0?'call':'response';

  const steps=Math.max(2, st.phraseLen);
  const prevSlot=Math.floor(prevExt*steps);
  const nextSlot=Math.floor(clamped*steps);
  if(nextSlot!==prevSlot){
    if(delta>0){
      fireCallNote(clamp(nextSlot,0,steps-1), clamp(pressure,0.2,1.2));
    }else{
      const rIdx=clamp(steps-1-nextSlot,0,steps-1);
      fireResponseNote(rIdx, clamp(pressure,0.2,1.2));
    }
  }
  if(!hintGone){hintGone=true;MM.$('#hint')?.classList.add('gone');}
}

function step(s,t){
  // Automatic breathing cycle when PLAY is running
  const cycle=st.phraseLen*2;
  const pos=s%cycle;
  const isCall=pos < st.phraseLen;
  if(isCall){
    bellows.dir='call';
    bellows.ext=clamp((pos+0.7)/st.phraseLen, 0.1, 0.96);
    fireCallNote(pos, 0.72, t);
  }else{
    const ri=pos - st.phraseLen;
    bellows.dir='response';
    bellows.ext=clamp(1 - (ri+0.7)/st.phraseLen, 0.06, 0.9);
    fireResponseNote(ri, 0.72, t);
  }
}

function hit(x,y,kind,e){
  if(kind==='down'){
    for(const tb of G.tabs){
      if(x>=tb.x && x<=tb.x+tb.w && y>=tb.y && y<=tb.y+tb.h){
        st.mode=tb.mode;
        MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
        fireResponseNote(0, 0.75, MM.now+0.005);
        MM.toast('RESPONSE REGISTER · '+MODE_LBL[st.mode]);
        return;
      }
    }
    bellows.dragging=true;
    bellows.lastX=x;
    bellows.tilt=clamp((G.cy - y)/(G.bH*0.8), -1, 1);
    MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
    // Immediate gentle reed breath on touch
    if(bellows.ext<0.5) fireCallNote(0, 0.65);
    else fireResponseNote(0, 0.65);
  }else if(kind==='move'){
    if(bellows.dragging){
      const dx=x - bellows.lastX;
      bellows.lastX=x;
      bellows.tilt=clamp((G.cy - y)/(G.bH*0.8), -1, 1);
      // Dragging outward from centre or rightward opens; inward/leftward closes
      const dExt=dx / (G.maxSpan*0.42);
      advanceBellows(bellows.ext + dExt, Math.abs(dx)/18);
    }
  }else if(kind==='up'){
    bellows.dragging=false;
  }
}

function draw(now){
  cv.fit();
  const dt=clamp(now-(tPrev||now),0.001,0.05);
  tPrev=now;
  G=geom();
  phase+=dt;

  if(keyDir!==0){
    advanceBellows(bellows.ext + keyDir*dt*0.95, 0.85);
  }
  bellows.vel=Math.max(0,bellows.vel-dt*5);
  bellows.flash=Math.max(0,bellows.flash-dt*3);

  if(N.lp){
    const cut=1100 + st.bright*2600 + clamp(bellows.vel*700, 0, 4200);
    N.lp.frequency.setTargetAtTime(cut, MM.now, 0.04);
    N.mix.gain.setTargetAtTime(st.lv, MM.now, 0.03);
  }

  const g=cv.g, lvl=MM.level?MM.level():0, vj=MMX.vjOn;
  g.fillStyle=vj?'#221410':'#f5efe0';
  g.fillRect(0,0,G.w,G.h);

  // Victorian engraved catalogue double border
  if(!vj){
    const p=G.plate;
    g.strokeStyle='#3a1d14';g.lineWidth=2;g.strokeRect(p.x,p.y,p.w,p.h);
    g.strokeStyle='#b88930';g.lineWidth=1;g.strokeRect(p.x+5,p.y+5,p.w-10,p.h-10);
    g.fillStyle='#3a1d14';g.font='700 18px "Playfair Display",serif';g.textAlign='center';g.textBaseline='top';
    g.fillText('PLATE CLXIV · ANTIPHONAL CONCERTINA & CHOIR REED',G.cx,p.y+14);
    g.fillStyle='#6e1f2a';g.font='italic 13px "Playfair Display",serif';
    const dirTxt=bellows.dir==='call'?'DRAW STROKE (LEADER CALL)':bellows.dir==='response'?('PRESS STROKE (CHOIR '+MODE_LBL[st.mode]+')'):'READY · PULL OUT TO CALL, PUSH IN TO ANSWER';
    g.fillText(dirTxt,G.cx,p.y+38);
  }

  // Concertina pleated bellows
  g.save();
  g.translate(G.cx, G.cy);
  g.rotate(-bellows.tilt*0.18);

  const half=G.span*0.5, bh=G.bH*0.5;
  const pleats=9;
  const pw=(G.span - 88)/pleats;
  const xStart=-half+44;

  // Pleated burgundy & gilt leather folds
  for(let i=0;i<pleats;i++){
    const x0=xStart + i*pw;
    const x1=x0 + pw;
    const xm=x0 + pw*0.5;
    const inset=14*(1 - bellows.ext*0.45);
    g.fillStyle=(i%2===0)?'#6e1f2a':'#52151e';
    g.beginPath();
    g.moveTo(x0, -bh);
    g.lineTo(xm, -bh+inset);
    g.lineTo(x1, -bh);
    g.lineTo(x1, bh);
    g.lineTo(xm, bh-inset);
    g.lineTo(x0, bh);
    g.closePath();
    g.fill();
    g.strokeStyle='#b88930';g.lineWidth=1.4;g.stroke();

    // Active pleat glow
    if(bellows.flash>0.05){
      g.fillStyle='rgba(232,191,106,'+(bellows.flash*0.18+lvl*0.2)+')';
      g.fill();
    }
  }

  // Left & Right Mahogany End-plates with brass fretwork
  const drawEnd=(ex, label)=>{
    g.fillStyle='#4a2518';
    g.beginPath();
    g.roundRect(ex-22, -bh-12, 44, (bh+12)*2, 10);
    g.fill();
    g.strokeStyle='#b88930';g.lineWidth=2.5;g.stroke();
    // Brass reed-vent studs
    g.fillStyle='#d4a84f';
    for(let k=-2;k<=2;k++){
      g.beginPath();g.arc(ex, k*26, 4.2, 0, TAU);g.fill();
    }
    g.fillStyle='#f5efe0';g.font='700 10px "Courier Prime",monospace';g.textAlign='center';g.textBaseline='middle';
    g.fillText(label, ex, bh+26);
  };
  drawEnd(-half+22, 'CALL');
  drawEnd(half-22, 'RESP');
  g.restore();

  // Dialogue ribbon showing recent Call and Response notes
  if(!vj && lastNotes.length){
    const ry=G.cy + G.bH*0.5 + 38;
    const rw=Math.min(460, G.plate.w*0.65);
    const rx0=G.cx - rw*0.5;
    for(let i=0;i<lastNotes.length;i++){
      const n=lastNotes[i];
      const nx=rx0 + (i+0.5)*(rw/lastNotes.length);
      const isCall=(n.kind==='CALL');
      g.fillStyle=isCall?'#6e1f2a':'#b88930';
      g.beginPath();g.arc(nx, ry - (n.deg%7)*3.2, 6, 0, TAU);g.fill();
      g.fillStyle='#3a1d14';g.font='700 9px "Courier Prime",monospace';g.textAlign='center';g.textBaseline='top';
      g.fillText(isCall?'C':'R', nx, ry+10);
    }
  }

  // Brass register tabs at bottom
  if(!vj){
    for(const tb of G.tabs){
      const act=(st.mode===tb.mode);
      g.fillStyle=act?'#6e1f2a':'#efe4c9';
      g.fillRect(tb.x,tb.y,tb.w,tb.h);
      g.strokeStyle=act?'#b88930':'#3a1d14';g.lineWidth=act?2.2:1.5;g.strokeRect(tb.x,tb.y,tb.w,tb.h);
      g.fillStyle=act?'#f5efe0':'#3a1d14';
      g.font='700 12px "Courier Prime",monospace';g.textAlign='center';g.textBaseline='middle';
      g.fillText(MODE_LBL[tb.mode], tb.x+tb.w*0.5, tb.y+tb.h*0.5);
    }
  }
}

function side(){MM.$('#side').classList.toggle('open');}
function mk(len,fn){
  const sr=MM.ctx.sampleRate, n=Math.floor(len*sr), b=MM.ctx.createBuffer(1,n,sr), d=b.getChannelData(0);
  let mx=0;
  for(let i=0;i<n;i++){const v=fn(i/sr,i,sr);d[i]=v;if(Math.abs(v)>mx)mx=Math.abs(v);}
  if(mx>0.001){const s=0.88/mx;for(let i=0;i<n;i++)d[i]*=s;}
  return b;
}
function reed(f,len,bright){
  return mk(len,(t)=>{
    let v=0;
    for(let h=1;h<=9;h++){
      const w=1/Math.pow(h, 1.15 - bright*0.35);
      v+=w*Math.sin(TAU*f*h*t*(1+0.003*Math.sin(TAU*5.2*t)));
    }
    const env=Math.min(1,t*28)*Math.exp(-t*1.2);
    return v*env;
  });
}
const FBS={
  reed1:()=>reed(261.63,1.3,0.65),
  reed2:()=>reed(329.63,1.2,0.8),
  choir1:()=>mk(1.5,(t)=>(Math.sin(TAU*261.63*t)+0.65*Math.sin(TAU*262.4*t)+0.5*Math.sin(TAU*523.25*t)+0.28*Math.sin(TAU*784.8*t))*Math.min(1,t*16)*Math.exp(-t*1.1)),
  choir2:()=>mk(1.6,(t)=>(Math.sin(TAU*196*t)+0.6*Math.sin(TAU*196.7*t)+0.42*Math.sin(TAU*392*t))*Math.min(1,t*14)*Math.exp(-t*1.0)),
  bass:()=>reed(130.81,1.8,0.45),
  air:()=>{let lp=0;return mk(0.32,(t)=>{const x=R()*2-1;lp+=(x-lp)*0.16;return lp*Math.sin(Math.PI*clamp(t/0.32,0,1))*0.8;});}
};

const cfg={
  bpm:104,div:2,swing:0,step,draw,
  start:()=>{},
  stop:()=>{},
  onSamples:list=>{MMX.assign(list);},
  key:e=>{
    if(MMX.key(e))return;
    const k=e.key.toLowerCase();
    if(k==='g')side();
    else if(k==='n'){phraseIdx=(phraseIdx+1)%PHRASES.length;MM.toast('CONTOUR #'+(phraseIdx+1));}
    else if(k==='arrowright'){advanceBellows(bellows.ext+0.26, 0.85);}
    else if(k==='arrowleft'){advanceBellows(bellows.ext-0.26, 0.85);}
    else if(/^[1-4]$/.test(k)){st.mode=MODES[+k-1];MM.toast('RESPONSE · '+MODE_LBL[st.mode]);}
  },
  setup(){
    MM.ensure();
    const c=MM.ctx;
    N.mix=c.createGain();N.mix.gain.value=st.lv;N.mix.connect(MM.out);
    N.lp=c.createBiquadFilter();N.lp.type='lowpass';N.lp.frequency.value=2800;N.lp.Q.value=0.9;
    N.pre=c.createGain();
    N.pre.connect(N.lp);N.lp.connect(N.mix);

    Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());
    cv=MM.canvas('#cv');
    G=geom();

    MMX.init({
      state:st,
      slots:[
        ['Leader reed A','reed1'],
        ['Leader reed B','reed2'],
        ['Choir response I','choir1'],
        ['Choir response II','choir2'],
        ['Pedal bass reed','bass'],
        ['Bellows air & valve','air']
      ].map(([label,kind],i)=>({label,kind,rv:[0.22,0.22,0.34,0.36,0.2,0.14][i],dl:[0.12,0.12,0.2,0.22,0.08,0.04][i],gain:[0.92,0.88,0.9,0.85,0.72,0.55][i]})),
      onSlot:i=>{MMX.fire(i,MM.now+0.02,{maxDur:1.2,dest:N.pre});},
      factory:fac(),
      keys:[
        ['drag bellows outward / Right','draw open to play the Leader Call phrase'],
        ['push bellows inward / Left','press closed to trigger the Choir Response'],
        ['tilt drag up or down','bend harmonic voicing and register'],
        ['1 to 4 or tabs','switch response: Echo, Invert, Harmony, Cadence'],
        ['N','cycle melodic Call contour'],
        ['G','open or close settings drawer'],
        ['D','open sample deck with S and E trim handles'],
        ['F','full-screen Victorian concertina VJ mode']
      ]
    });
    MMX.vj('#view');
    const C=[0,1,2].map(k=>MM.$('#c'+k));
    MMX.ctl(C[0],'mode',{type:'select',label:'Response mode',options:[['echo','Echo'],['invert','Melodic inversion'],['harmony','Diatonic harmony'],['cadence','Cadence completion']]});
    MMX.ctl(C[0],'phraseLen',{label:'Phrase length',min:3,max:6,step:1});
    MMX.ctl(C[0],'airSens',{label:'Air-pressure sens',min:0.2,max:1.5});
    MMX.ctl(C[0],'bright',{label:'Reed brightness',min:0.1,max:1});
    MMX.ctl(C[1],'tempo',{label:'Tempo',min:64,max:144,step:1,cc:1,on:v=>MM.bpm=v});
    MMX.ctl(C[1],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});
    MMX.ctl(C[1],'scale',{type:'select',label:'Scale',options:[['major','major'],['minor','minor'],['dorian','dorian'],['mixolydian','mixolydian'],['penta','pentatonic']]});
    [['leaderLv','Leader call'],['choirLv','Choir response'],['bassLv','Pedal bass'],['airLv','Bellows air'],['lv','Master level']].forEach(([k,l])=>MMX.ctl(C[2],k,{label:l,min:0,max:1.5}));
    MM.drag(MM.$('#cv'),hit);
    MM.$('#gear').onclick=()=>side();
  }
};
function fac(){
  const b0=JSON.parse(JSON.stringify(st)),P0=o=>({full:{params:Object.assign({},b0,o),extra:null}});
  return{
    'Parlour harmony dialogue (default)':{},
    'Mirror inversion study (Dorian)':P0({mode:'invert',scale:'dorian',phraseLen:5,tempo:96}),
    'Antiphonal echo hall':P0({mode:'echo',scale:'penta',bright:0.45,tempo:84}),
    'Cadential resolution choir':P0({mode:'cadence',scale:'major',phraseLen:4,tempo:112}),
    'Brisk folk squeezebox':P0({mode:'harmony',scale:'mixolydian',bright:0.9,tempo:128})
  };
}
MM.init(cfg);
