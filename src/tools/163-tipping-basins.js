/*META
{"title": "Tipping Basins", "deep": true, "category": "generative systems", "date": "2026-12-25",
"interaction": "Aiming overhead ceramic water spouts and weighting hanging tipping basins to route a cascading stream: drag any of the three overhead Delftware spouts horizontally to aim steady trickles of water into six tiered tipping basins. Drag each basin's brass counterweight bead along its lever arm to alter how long it fills before tipping (creating shifting prime-ratio polyrhythms), click any basin to tip it immediately and spill water into the lower tier, or draw one of the oblique tending cards along the tiled sill to nudge the garden.",
"interaction_family": "Aiming overhead water spouts and weighting hanging tipping basins to route a cascading stream",
"kicker": "GENERATIVE SYSTEMS · UNSYNCHRONISED WATER-BASIN PHASE LOOPS & STUDIO-AS-GARDEN TENDING",
"bpm": 88,
"idea": "A garden deer-scarer (shishi-odoshi) keeps time without a clock: water trickles steadily into a hollow pivot until gravity wins, the vessel tips with a resonant knock, and the cycle begins again. When several vessels fill at unequal rates and spill into a lower tier, simple fluid flow generates ever-shifting polyrhythms that never repeat in quite the same order. Tipping Basins pairs that cascading hydraulic phase system with oblique tending cards so you cultivate music like a water garden.",
"controls": "6 slots (three upper-tier ceramic/bamboo voices, two lower-tier resonant bell/harp voices and a water-splash transient); water flow rate, cascade spill amount, resonant decay, auto-tend drift; tempo, key, scale and octave spread; levels; full-screen Delftware tile VJ view.",
"how": "Three cobalt-glazed spouts hang along the top of the tiled wall, pouring shimmering streams into two tiers of six pivoted tipping basins. Drag any spout left or right to redirect its stream onto a different upper basin (or between two basins). Drag the brass counterweight bead along any basin's lever arm to make it tip sooner or hold more water before tipping, shifting its phase ratio against its neighbours. Click any basin directly to tip it by hand, sounding its resonant voice and cascading droplets into the lower tier. Click one of the four oblique tending cards along the sill (or press C) to gently rearrange the garden. Settings (G) hold flow, spill and scale; the deck (D) holds your sounds with S and E trim handles; F is the full-screen view.",
"play": "Setting unequal counterweight lengths replaces a rigid step grid with living hydraulic ratios. Aiming water streams by hand turns generative ambient composition into calm, physical garden tending.",
"fonts": "family=Cinzel:wght@600;700&family=EB+Garamond:ital,wght@0,400;0,600;1,400",
"manifesto": {"name": "Generative systems: unsynchronised phase loops, hydraulic automata and studio-as-garden tending", "short": "Water-basin phase loops & garden tending", "author": "Inspired by Japanese shishi-odoshi water automata and 1970s generative ambient systems that treat a studio like a self-evolving garden", "year": "1970s onwards", "where": "Ambient and generative music",
 "ideas": [
  "In our words: when independent cycles run at unequal lengths, their alignments drift slowly apart and recombine into patterns no grid sequencer would suggest.",
  "In our words: cascading energy from an upper tier of vessels into a lower tier lets one physical event seed secondary echoes downstream.",
  "In our words: tending a musical system means adjusting rates, weights and routing rather than dictating every individual note.",
  "In our words: brief oblique prompt cards interrupt habit by suggesting a single small physical change to the garden.",
  "In our words: silence and slow water-fill pauses give each resonant strike space to bloom."
 ],
 "quotes": [],
 "system": "Three continuous water spouts emit animated droplet streams whose horizontal aim determines the fill rate of three upper-tier basins. Each basin integrates inflow against a threshold set by its draggable counterweight bead; reaching threshold triggers a spring-damped tip animation, calls MMX.fire with scale-quantised pitch, and transfers a configurable spill fraction into the lower-tier basins beneath it. Oblique tending cards apply gentle rule-based nudges to spout positions and weights."},
"design": {"name": "Delftware ceramic tilework: 17th-century Dutch tin-glazed earthenware tiles in cobalt blue on warm milk-white glaze, fine craquelure tile joints, corner tulip and rosette flourishes, cobalt wash gradients and classical Dutch serif lettering", "short": "Delftware ceramic tilework",
 "hallmarks": [
  "Tin-glazed milk-white ceramic tile grid with hairline mortar joints and faint craquelure",
  "Deep cobalt-blue and delft-wash illustrations with hand-painted corner tulip motifs",
  "Brass pivot pins and counterweights contrasting against glazed earthenware",
  "Classical Dutch serif headings and italic engraved plate captions"
 ],
 "works": [
  "17th-century Delft tin-glazed blue-and-white wall tiles (Rijksmuseum collection, c. 1640 to 1690)",
  "De Porceleyne Fles (Royal Delft) architectural tile panels (Delft, founded 1653)",
  "Dutch Golden Age botanical ceramic water-garden tiles (Utrecht and Rotterdam, 1660s)"
 ]},
"try": [
 "Load three short field-recorded percussive taps (ceramic mugs, spoons, wood blocks) into slots 1 to 3 and two long resonant singing-bowl or piano notes into slots 4 and 5, then stagger the counterweight beads so the lower tier blooms unpredictably.",
 "Drag two overhead spouts onto the same upper basin to double its fill rate and create a rapid ostinato while leaving the other upper basins to drip slowly.",
 "Click an oblique tending card every minute while recording to WAV so a gentle 3-minute ambient piece evolves without touching a timeline."
]}
*/
/*CSS
:root{--bg:#f4f1e8;--fg:#112b5c;--acc:#1d468a;--bar-bg:#112b5c;--bar-fg:#f4f1e8;--bar-font:'EB Garamond',serif;--learn-font:'EB Garamond',serif;--learn-bg:#f4f1e8;--deck-bg:#f4f1e8;--deck-fg:#112b5c}
#view{position:absolute;inset:0;overflow:hidden;background:#f4f1e8}#cv{position:absolute;inset:0;width:100%;height:100%;cursor:pointer;touch-action:none}
#hint{position:absolute;left:50%;top:14px;transform:translateX(-50%);background:#1d468a;color:#f4f1e8;font:600 13px 'EB Garamond',serif;letter-spacing:.02em;padding:5px 16px;border:1.5px solid #112b5c;box-shadow:3px 3px 0 rgba(17,43,92,.3);pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear{position:absolute;left:16px;top:14px;z-index:21;font:700 12px 'Cinzel',serif;letter-spacing:.1em;background:#f4f1e8;color:#112b5c;border:1.5px solid #112b5c;padding:5px 12px;cursor:pointer;box-shadow:2px 2px 0 rgba(17,43,92,.25)}
#side{position:absolute;left:0;top:0;bottom:0;width:336px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:54px 14px 16px;background:#f4f1e8;border-right:2px solid #112b5c;font:13px 'EB Garamond',serif;color:#112b5c}#side.open{transform:none}
#side h3{font:700 14px 'Cinzel',serif;letter-spacing:.08em;text-transform:uppercase;color:#1d468a;margin:14px 0 6px;border-bottom:1.5px solid #1d468a;padding-bottom:2px}
#side .mmx-ctl{grid-template-columns:138px 1fr 44px;font:12px 'EB Garamond',serif}#side .mmx-ctl select{grid-column:2/4;min-width:0}
#mm-learn-dlg h2{font:700 26px/1.2 'Cinzel',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:62px;bottom:auto;left:auto;right:24px;transform:none}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Tipping Basins: Delftware ceramic wall with three draggable overhead water spouts and six hanging tipping basins with adjustable brass counterweights. Drag spouts to aim water, drag counterweights to tune phase ratios, click a basin to tip it, or click an oblique tending card"></canvas>
<div id="hint">Drag overhead spouts to aim water · Drag brass beads to weight basins · Click any basin to tip</div><button id="gear" title="G: settings">GARDEN / SETTINGS</button></div>
<div id="side"><h3>water &amp; basins</h3><div id="c0"></div><h3>tuning &amp; scale</h3><div id="c1"></div><h3>garden drift</h3><div id="c2"></div><h3>levels</h3><div id="c3"></div></div>
*/
const TAU=Math.PI*2, clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), R=Math.random;
const NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const SC={penta:[0,2,4,7,9],major:[0,2,4,5,7,9,11],lydian:[0,2,4,6,7,9,11],hirajoshi:[0,2,3,7,8],dorian:[0,2,3,5,7,9,10]};

const CARDS=[
  {title:'TEND I',text:'Aim two spouts into one basin',fn:()=>{spouts[1].x=spouts[0].x+0.03;}},
  {title:'TEND II',text:'Set prime counterweight ratios',fn:()=>{[0.31,0.53,0.79,0.41,0.67,0.89].forEach((w,i)=>basins[i].weight=w);}},
  {title:'TEND III',text:'Fan all spouts wide apart',fn:()=>{spouts[0].x=0.2;spouts[1].x=0.5;spouts[2].x=0.8;}},
  {title:'TEND IV',text:'Tip the upper tier together',fn:()=>{[0,1,2].forEach((i,k)=>tipBasin(i,MM.now+0.01+k*0.04));}}
];

const st={
  flow:0.42, spill:0.62, decay:0.75, shimmer:0.45,
  tempo:88, key:2, scale:'penta', spread:10,
  drift:0.15, upperLv:0.95, lowerLv:0.92, splashLv:0.48, lv:0.95
};

let cv, G={}, N={}, phase=0, tPrev=0, hintGone=false;
let tipsTotal=0, cardDraws=0, activeCard=-1, interacted=false;
let drag={kind:null, idx:-1};
let drops=[];

const spouts=[
  {x:0.24, flow:1, flash:0},
  {x:0.50, flow:1, flash:0},
  {x:0.76, flow:1, flash:0}
];

const basins=[
  {tier:0, col:0, x:0.24, y:0.39, fill:0.25, weight:0.42, angle:0, angV:0, flash:0, slot:0, deg:0, label:'I'},
  {tier:0, col:1, x:0.50, y:0.39, fill:0.55, weight:0.63, angle:0, angV:0, flash:0, slot:1, deg:2, label:'II'},
  {tier:0, col:2, x:0.76, y:0.39, fill:0.10, weight:0.81, angle:0, angV:0, flash:0, slot:2, deg:4, label:'III'},
  {tier:1, col:0, x:0.32, y:0.68, fill:0.35, weight:0.52, angle:0, angV:0, flash:0, slot:3, deg:5, label:'IV'},
  {tier:1, col:1, x:0.58, y:0.68, fill:0.18, weight:0.74, angle:0, angV:0, flash:0, slot:4, deg:7, label:'V'},
  {tier:1, col:2, x:0.82, y:0.68, fill:0.42, weight:0.91, angle:0, angV:0, flash:0, slot:3, deg:9, label:'VI'}
];

function degToSemis(deg){
  const sc=SC[st.scale]||SC.penta;
  const scaled=Math.round((deg/9)*st.spread);
  const o=Math.floor(scaled/sc.length), m=((scaled%sc.length)+sc.length)%sc.length;
  return o*12 + sc[m] + (st.key - 2);
}

function geom(){
  const w=cv.w, h=cv.h;
  const padX=Math.max(44, w*0.06);
  const wallX=padX, wallW=w-padX*2;
  const spoutY=Math.max(76, h*0.13);
  const sillH=74, sillY=h-sillH-16;
  const basinW=Math.min(132, Math.max(88, wallW*0.125));
  const basinH=Math.min(44, Math.max(30, h*0.056));
  const cards=[];
  const cw=Math.min(210, (wallW-36)/4);
  const startX=wallX+(wallW-(cw*4+36))*0.5;
  for(let i=0;i<4;i++) cards.push({x:startX+i*(cw+12), y:sillY+8, w:cw, h:sillH-16});
  const spoutPos=spouts.map(s=>({x:wallX+s.x*wallW, y:spoutY}));
  const basinPos=basins.map(b=>({
    x:wallX+b.x*wallW,
    y:spoutY + (sillY-spoutY)*b.y,
    w:basinW, h:basinH,
    beadX:wallX+b.x*wallW - basinW*0.32 - b.weight*basinW*0.42,
    beadY:spoutY + (sillY-spoutY)*b.y
  }));
  return {w,h,wallX,wallW,spoutY,sillY,sillH,basinW,basinH,cards,spoutPos,basinPos};
}

function tipBasin(idx, t=MM.now+0.005){
  MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
  const b=basins[idx];
  b.fill=0;
  b.angle=0.82;
  b.angV=3.2;
  b.flash=1;
  tipsTotal++;

  const semis=degToSemis(b.deg) - (b.tier===1?12:0);
  const gMul=(b.tier===0?st.upperLv:st.lowerLv)*(0.72+b.weight*0.35);
  const dur=0.55 + st.decay*2.2;
  MMX.fire(b.slot,t,{pos:0,semis,maxDur:dur,gain:gMul*0.92,dest:N.mix,fadeIn:0.004,fadeOut:0.12});
  if(st.splashLv>0.02){
    MMX.fire(5,t+0.015,{pos:R()*0.35,semis:(R()*2-1)*3,maxDur:0.32,gain:st.splashLv*0.75,dest:N.mix,fadeIn:0.005,fadeOut:0.06});
  }

  const bp=G.basinPos?.[idx];
  if(bp){
    for(let k=0;k<8;k++){
      drops.push({x:bp.x+bp.w*0.38, y:bp.y+4, vx:25+R()*55, vy:20+R()*40, life:1});
    }
  }
  if(b.tier===0){
    const spillAmt=(0.24 + st.spill*0.52) * (0.65+b.weight*0.4);
    for(let j=3;j<6;j++){
      const dist=Math.abs(basins[j].x - (b.x+0.06));
      if(dist<0.22){
        basins[j].fill+=spillAmt*(1-dist/0.25);
        if(basins[j].fill>=basins[j].weight){
          tipBasin(j, t+0.12+dist*0.4);
        }
      }
    }
  }
  if(!hintGone){hintGone=true;MM.$('#hint')?.classList.add('gone');}
}

function drawCard(i){
  MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
  activeCard=i;
  cardDraws++;
  CARDS[i].fn();
  MMX.fire(4,MM.now+0.006,{pos:0,semis:degToSemis(i*2),maxDur:1.2,gain:st.lowerLv*0.75,dest:N.mix,fadeIn:0.005,fadeOut:0.15});
  MM.toast(CARDS[i].title+' · '+CARDS[i].text);
  if(!hintGone){hintGone=true;MM.$('#hint')?.classList.add('gone');}
}

function step(s,t){
  if(st.drift>0 && s%16===0 && R()<st.drift){
    const si=Math.floor(R()*spouts.length);
    spouts[si].x=clamp(spouts[si].x+(R()-0.5)*0.12, 0.14, 0.86);
  }
}

function hit(x,y,kind,e){
  interacted=true;
  if(kind==='down'){
    for(let i=0;i<spouts.length;i++){
      const sp=G.spoutPos[i];
      if(Math.hypot(x-sp.x, y-sp.y)<28){
        drag={kind:'spout', idx:i};
        spouts[i].flash=1;
        MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
        MMX.fire(5,MM.now+0.004,{pos:0,semis:i*2,maxDur:0.22,gain:st.splashLv*0.8,dest:N.mix});
        return;
      }
    }
    for(let i=0;i<basins.length;i++){
      const bp=G.basinPos[i];
      if(Math.hypot(x-bp.beadX, y-bp.beadY)<20){
        drag={kind:'bead', idx:i};
        return;
      }
    }
    for(let i=0;i<basins.length;i++){
      const bp=G.basinPos[i];
      if(Math.abs(x-bp.x)<bp.w*0.56 && Math.abs(y-bp.y)<bp.h*0.85){
        tipBasin(i, MM.now+0.004);
        return;
      }
    }
    for(let i=0;i<G.cards.length;i++){
      const c=G.cards[i];
      if(x>=c.x && x<=c.x+c.w && y>=c.y && y<=c.y+c.h){
        drawCard(i);
        return;
      }
    }
  }else if(kind==='move'){
    if(drag.kind==='spout'){
      spouts[drag.idx].x=clamp((x-G.wallX)/G.wallW, 0.1, 0.9);
      spouts[drag.idx].flash=1;
    }else if(drag.kind==='bead'){
      const b=basins[drag.idx], bp=G.basinPos[drag.idx];
      const dist=clamp((bp.x - bp.w*0.32 - x)/(bp.w*0.42), 0.22, 1.0);
      b.weight=dist;
    }
  }else if(kind==='up'){
    drag={kind:null, idx:-1};
  }
}

function drawDelftCorner(g,x,y,sz,rot){
  g.save();g.translate(x,y);g.rotate(rot);
  g.strokeStyle='rgba(29,70,138,0.22)';g.lineWidth=1.2;
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(sz*0.6,sz*0.15,sz,sz);
  g.moveTo(0,0);g.quadraticCurveTo(sz*0.15,sz*0.6,sz,sz);
  g.stroke();
  g.restore();
}

function draw(now){
  cv.fit();
  const dt=clamp(now-(tPrev||now),0.001,0.05);
  tPrev=now;
  G=geom();
  phase+=dt;

  if(N.mix) N.mix.gain.setTargetAtTime(st.lv,MM.now,0.03);

  const flowRate=(MM.playing?1.0:(interacted?0.55:0)) * st.flow * (st.tempo/88);
  for(let i=0;i<spouts.length;i++){
    spouts[i].flash=Math.max(0,spouts[i].flash-dt*2.5);
    const sx=spouts[i].x;
    for(let j=0;j<3;j++){
      const dist=Math.abs(basins[j].x - sx);
      if(dist<0.11){
        const catchFrac=1 - dist/0.11;
        basins[j].fill += dt * flowRate * 0.42 * catchFrac;
      }
    }
  }
  for(let i=0;i<basins.length;i++){
    const b=basins[i];
    b.flash=Math.max(0,b.flash-dt*2.4);
    if(b.fill >= b.weight && MM.ctx && MM.ctx.state==='running'){
      tipBasin(i, MM.now+0.005);
    }
    const targetAng = (b.fill/b.weight)*0.22;
    const acc = (targetAng - b.angle)*26 - b.angV*5.2;
    b.angV += acc*dt;
    b.angle += b.angV*dt;
  }
  drops.forEach(d=>{d.vy+=320*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.life-=dt*1.4;});
  drops=drops.filter(d=>d.life>0);

  const g=cv.g, lvl=MM.level?MM.level():0, vj=MMX.vjOn;
  g.fillStyle='#f4f1e8';
  g.fillRect(0,0,G.w,G.h);

  const tile=88;
  g.strokeStyle='rgba(29,70,138,0.14)';g.lineWidth=1;
  for(let tx=0;tx<G.w;tx+=tile){g.beginPath();g.moveTo(tx,0);g.lineTo(tx,G.h);g.stroke();}
  for(let ty=0;ty<G.h;ty+=tile){g.beginPath();g.moveTo(0,ty);g.lineTo(G.w,ty);g.stroke();}
  for(let tx=0;tx<G.w;tx+=tile){
    for(let ty=0;ty<G.h;ty+=tile){
      drawDelftCorner(g,tx+3,ty+3,12,0);
      drawDelftCorner(g,tx+tile-3,ty+3,12,Math.PI/2);
    }
  }

  for(let i=0;i<spouts.length;i++){
    const sp=G.spoutPos[i];
    let hitY=G.sillY;
    for(let j=0;j<3;j++){
      const bp=G.basinPos[j];
      if(Math.abs(sp.x - bp.x) < bp.w*0.52) hitY=Math.min(hitY, bp.y-6);
    }
    const grad=g.createLinearGradient(sp.x,sp.y,sp.x,hitY);
    grad.addColorStop(0,'rgba(29,70,138,0.82)');
    grad.addColorStop(1,'rgba(76,129,204,0.32)');
    g.strokeStyle=grad;
    g.lineWidth=3.5 + st.flow*4 + lvl*3;
    g.beginPath();
    g.moveTo(sp.x,sp.y+12);
    for(let y=sp.y+18;y<=hitY;y+=16){
      g.lineTo(sp.x + Math.sin(y*0.08 - phase*9 + i)*2.2, y);
    }
    g.stroke();

    g.fillStyle=spouts[i].flash>0.1?'#2a5fb5':'#1d468a';
    g.beginPath();g.roundRect(sp.x-16,sp.y-14,32,26,6);g.fill();
    g.strokeStyle='#112b5c';g.lineWidth=2;g.stroke();
    g.fillStyle='#f4f1e8';g.font='700 11px "Cinzel",serif';g.textAlign='center';g.textBaseline='middle';
    g.fillText('S'+(i+1),sp.x,sp.y-1);
  }

  g.fillStyle='rgba(29,70,138,0.68)';
  for(const d of drops){
    g.globalAlpha=clamp(d.life,0,1);
    g.beginPath();g.arc(d.x,d.y,3.2,0,TAU);g.fill();
  }
  g.globalAlpha=1;

  for(let i=0;i<basins.length;i++){
    const b=basins[i], bp=G.basinPos[i];
    const fillFrac=clamp(b.fill/b.weight,0,1);

    if(b.flash>0.02){
      g.strokeStyle='rgba(29,70,138,'+(b.flash*0.55)+')';
      g.lineWidth=2+b.flash*4;
      g.beginPath();g.arc(bp.x,bp.y,bp.w*0.52+(1-b.flash)*26,0,TAU);g.stroke();
    }

    g.save();
    g.translate(bp.x, bp.y);
    g.rotate(b.angle);

    const armLen=bp.w*0.76;
    g.strokeStyle='#112b5c';g.lineWidth=3.5;
    g.beginPath();g.moveTo(-armLen,0);g.lineTo(bp.w*0.44,0);g.stroke();

    g.fillStyle='#f4f1e8';
    g.beginPath();
    g.moveTo(-bp.w*0.36, -bp.h*0.38);
    g.lineTo(bp.w*0.44, -bp.h*0.38);
    g.lineTo(bp.w*0.30, bp.h*0.48);
    g.lineTo(-bp.w*0.26, bp.h*0.48);
    g.closePath();
    g.fill();

    if(fillFrac>0.01){
      g.save();g.clip();
      const wh=bp.h*0.86*fillFrac;
      g.fillStyle='rgba(29,70,138,'+(0.45+fillFrac*0.45)+')';
      g.fillRect(-bp.w*0.4, bp.h*0.48 - wh, bp.w*0.9, wh+2);
      g.restore();
    }
    g.strokeStyle='#1d468a';g.lineWidth=2.4;g.stroke();

    const bx=-bp.w*0.32 - b.weight*bp.w*0.42;
    g.fillStyle='#c89b3c';
    g.beginPath();g.arc(bx,0,10,0,TAU);g.fill();
    g.strokeStyle='#112b5c';g.lineWidth=1.8;g.stroke();

    g.fillStyle='#c89b3c';
    g.beginPath();g.arc(0,0,6,0,TAU);g.fill();
    g.strokeStyle='#112b5c';g.lineWidth=1.5;g.stroke();

    g.fillStyle=fillFrac>0.55?'#f4f1e8':'#112b5c';
    g.font='700 12px "Cinzel",serif';g.textAlign='center';g.textBaseline='middle';
    g.fillText(b.label, bp.w*0.06, 2);
    g.restore();
  }

  if(!vj){
    g.fillStyle='rgba(17,43,92,0.08)';
    g.fillRect(G.wallX, G.sillY, G.wallW, G.sillH);
    g.strokeStyle='#1d468a';g.lineWidth=1.5;g.strokeRect(G.wallX, G.sillY, G.wallW, G.sillH);

    for(let i=0;i<CARDS.length;i++){
      const c=G.cards[i], act=(i===activeCard);
      g.fillStyle=act?'#1d468a':'#f4f1e8';
      g.fillRect(c.x,c.y,c.w,c.h);
      g.strokeStyle='#112b5c';g.lineWidth=1.5;g.strokeRect(c.x,c.y,c.w,c.h);
      g.fillStyle=act?'#f4f1e8':'#1d468a';
      g.font='700 11px "Cinzel",serif';g.textAlign='center';g.textBaseline='top';
      g.fillText(CARDS[i].title, c.x+c.w*0.5, c.y+7);
      g.fillStyle=act?'#e4eaf5':'#112b5c';
      g.font='italic 12px "EB Garamond",serif';g.textBaseline='bottom';
      g.fillText(CARDS[i].text, c.x+c.w*0.5, c.y+c.h-8);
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
const FBS={
  ceramic1:()=>mk(1.4,(t)=>(Math.sin(TAU*392*t)+0.42*Math.sin(TAU*392*2.76*t)*Math.exp(-t*4.5)+0.18*Math.sin(TAU*392*5.4*t)*Math.exp(-t*9))*Math.exp(-t*2.6)),
  ceramic2:()=>mk(1.6,(t)=>(Math.sin(TAU*523.25*t)+0.35*Math.sin(TAU*523.25*2.01*t)*Math.exp(-t*3.2)+0.22*Math.sin(TAU*523.25*3.98*t)*Math.exp(-t*7))*Math.exp(-t*2.1)),
  bamboo:()=>mk(0.85,(t)=>(Math.sin(TAU*293.66*t*(1+0.08*Math.exp(-t*45)))+0.5*Math.sin(TAU*640*t)*Math.exp(-t*18)+(R()*2-1)*Math.exp(-t*140)*0.35)*Math.exp(-t*5.5)),
  bell:()=>mk(2.4,(t)=>(Math.sin(TAU*220*t)+0.48*Math.sin(TAU*441.5*t)*Math.exp(-t*1.6)+0.24*Math.sin(TAU*660*t)*Math.exp(-t*2.8))*Math.exp(-t*1.1)*Math.min(1,t*40)),
  harp:()=>mk(2.0,(t)=>(Math.sin(TAU*293.66*t)+0.52*Math.sin(TAU*587.33*t)*Math.exp(-t*2.2)+0.28*Math.sin(TAU*881*t)*Math.exp(-t*3.8))*Math.exp(-t*1.4)*Math.min(1,t*60)),
  water:()=>{let lp=0;return mk(0.45,(t)=>{const n=R()*2-1;lp+=(n-lp)*0.22;const drop=Math.sin(TAU*(720+480*t)*t)*Math.exp(-t*18)*0.65;return (n-lp)*Math.exp(-t*14)*0.65+drop;});}
};

const cfg={
  bpm:88,div:4,swing:0,step,draw,
  start:()=>{},
  stop:()=>{},
  onSamples:list=>{MMX.assign(list);},
  key:e=>{
    if(MMX.key(e))return;
    const k=e.key.toLowerCase();
    if(k==='g')side();
    else if(k==='c')drawCard((activeCard+1)%CARDS.length);
    else if(/^[1-6]$/.test(k)) tipBasin(+k-1, MM.now+0.004);
  },
  setup(){
    MM.ensure();
    const c=MM.ctx;
    N.mix=c.createGain();N.mix.gain.value=st.lv;N.mix.connect(MM.out);
    Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());
    cv=MM.canvas('#cv');
    G=geom();

    MMX.init({
      state:st,
      slots:[
        ['Upper basin I (ceramic)','ceramic1'],
        ['Upper basin II (glaze)','ceramic2'],
        ['Upper basin III (bamboo)','bamboo'],
        ['Lower basin I (cobalt bell)','bell'],
        ['Lower basin II (water harp)','harp'],
        ['Splash & trickle','water']
      ].map(([label,kind],i)=>({label,kind,rv:[0.28,0.32,0.22,0.42,0.38,0.18][i],dl:[0.18,0.22,0.12,0.26,0.24,0.06][i],gain:[0.92,0.88,0.9,0.88,0.85,0.65][i]})),
      onSlot:i=>{MMX.fire(i,MM.now+0.02,{maxDur:1.5,dest:N.mix});},
      factory:fac(),
      keys:[
        ['drag overhead spouts','aim cobalt water streams into upper basins'],
        ['drag brass beads','adjust basin counterweight & phase ratio'],
        ['click basin or 1 to 6','tip a basin immediately and cascade water'],
        ['click card or C','draw an oblique tending card'],
        ['G','open or close settings drawer'],
        ['D','open sample deck with S and E trim handles'],
        ['F','full-screen Delftware VJ mode']
      ]
    });
    MMX.vj('#view');
    const C=[0,1,2,3].map(k=>MM.$('#c'+k));
    MMX.ctl(C[0],'flow',{label:'Water flow rate',min:0.1,max:1.2});
    MMX.ctl(C[0],'spill',{label:'Cascade spill',min:0,max:1});
    MMX.ctl(C[0],'decay',{label:'Resonant decay',min:0.2,max:1.5});
    MMX.ctl(C[1],'tempo',{label:'Tempo',min:50,max:136,step:1,cc:1,on:v=>MM.bpm=v});
    MMX.ctl(C[1],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});
    MMX.ctl(C[1],'scale',{type:'select',label:'Scale',options:[['penta','pentatonic'],['major','major'],['lydian','lydian'],['hirajoshi','hirajoshi'],['dorian','dorian']]});
    MMX.ctl(C[1],'spread',{label:'Pitch spread (deg)',min:4,max:14,step:1});
    MMX.ctl(C[2],'drift',{label:'Auto-tend drift',min:0,max:1});
    [['upperLv','Upper tier'],['lowerLv','Lower tier'],['splashLv','Water splash'],['lv','Master level']].forEach(([k,l])=>MMX.ctl(C[3],k,{label:l,min:0,max:1.5}));
    MM.drag(MM.$('#cv'),hit);
    MM.$('#gear').onclick=()=>side();
  }
};
function fac(){
  const b0=JSON.parse(JSON.stringify(st)),P0=o=>({full:{params:Object.assign({},b0,o),extra:null}});
  return{
    'Delft water garden (default)':{},
    'Slow hirajoshi temple cascade':P0({scale:'hirajoshi',flow:0.28,decay:1.2,tempo:72}),
    'Brisk prime-ratio fountain':P0({flow:0.85,spill:0.85,scale:'lydian',tempo:108}),
    'Quiet bamboo pulse':P0({flow:0.35,splashLv:0.2,lowerLv:0.55,scale:'dorian'}),
    'Self-tending drifting wall':P0({drift:0.75,flow:0.5,decay:1.0})
  };
}
MM.init(cfg);
