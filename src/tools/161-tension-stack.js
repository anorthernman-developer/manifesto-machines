/*META
{"title": "Tension Stack", "deep": true, "category": "art manifesto", "date": "2026-12-23",
"interaction": "Stacking and balancing raw natural and industrial material blocks (river stone, steel plate, cedar beam, glass pane, cotton bale) on a gallery balance plinth under real gravity and centre-of-gravity torque: drag any raw material block from the floor tray onto the plinth or atop an existing stack. Each block sounds its material's resonant voice on contact; as the tower grows taller and sways, real-time lean angle and compression continuously modulate filter resonance, stereo balance and rhythmic pulse. Tip the centre of gravity past the critical base edge and the whole sculpture topples in a cascading avalanche of colliding material sounds.",
"interaction_family": "Stacking and balancing raw blocks under gravity and torque",
"kicker": "ART MANIFESTO · MONO-HA (SCHOOL OF THINGS, 1968): STACK RAW MATERIALS, LISTEN TO THEIR WEIGHT AND EQUILIBRIUM",
"bpm": 96,
"idea": "In late-1960s Tokyo, the Mono-ha (School of Things) artists stopped carving marble or painting illusions and instead arranged raw river stones, iron plates, timber beams, glass sheets and cotton bales in precarious temporary balance. The artwork lived in the physical tension and encounter between unprocessed materials. Tension Stack turns that fragile sculptural equilibrium into an instrument: you stack raw sonic materials onto a plinth, hear their weight bend the harmonic pulse, and play the brink of collapse.",
"controls": "6 raw-material slots (River stone sub/thud, Steel plate metallic resonance, Cedar timber marimba plank, Glass pane crystalline chime, Cotton bale muffled pad and Gallery floor impact); gravity strength, tower sway damping, critical lean sensitivity, pulse mode; tempo, key and scale; levels; full-screen gallery VJ view.",
"how": "A minimalist Tokyo gallery plinth sits at the centre of the unbleached washi space, with five raw material blocks lined along the lower floor tray: River Stone, Steel Plate, Cedar Beam, Glass Pane and Cotton Bale. Drag any material from the tray and drop it onto the plinth or on top of the current stack (or press keys 1 to 5 to place a material directly). Each material strikes its own resonant voice when it lands, and the stack's live centre-of-gravity lean angle continuously bends the master filter and harmonic tension. Click any resting block to nudge it gently left or right to test its balance. If the stack's centre of mass overhangs its support base, the entire sculpture collapses in a musical cascade of colliding blocks (press C or click CLEAR PLINTH to start a fresh arrangement). When PLAY runs, a meditative pulse scans up and down the stacked blocks, turning your sculpture into a living rhythmic chord whose timbre reflects the exact order and lean of the materials. Settings (G) control gravity and pulse; the deck (D) holds your sounds with the S and E trim handles; F is full-screen mode.",
"play": "Stacking real weights creates immediate drama: every extra block adds another voice to the chord while pushing the sculpture closer to tipping. You balance musical density against physical collapse.",
"fonts": "family=Shippori+Mincho:wght@500;700&family=IBM+Plex+Mono:wght@400;600",
"manifesto": {"name": "Mono-ha (School of Things): arranging raw natural and industrial materials in temporary physical equilibrium so meaning lives in their encounter", "short": "Mono-ha (School of Things)", "author": "Inspired by the Tokyo Mono-ha artists and exhibition statements (1968 to 1975)", "year": "1968 to 1975", "where": "Tokyo, Japan",
"ideas": ["In our words: rather than forcing raw matter into a decorative shape, let stone, steel, wood, glass and cotton meet in their natural state.", "In our words: temporary balance makes gravity visible and audible; the piece exists only for as long as its tension holds.", "In our words: empty gallery space (ma) is not dead silence but the active frame that lets each material's grain and resonance breathe.", "In our words: collapse is not a mistake but the honest conclusion of weight exceeding support.", "In our words: stacking your own recordings as raw sonic blocks lets contrast between textures do the compositional work."],
"quotes": [],
"system": "Each stacked block stores material type (0 to 4), width, height, mass, horizontal offset relative to the plinth centre, pitch degree and flash state. Every frame computes the cumulative centre of mass and net torque of the upper sub-stack over each supporting block; when torque stays within support bounds, the stack sways gently with spring-damped lean that modulates a resonant filter; when the centre of mass passes the critical overhang threshold, all upper blocks enter ballistic topple physics, colliding with the floor and sounding a cascading flurry of material impacts via MMX.fire."},
"design": {"name": "1970s Japanese contemporary exhibition catalogue and gallery invitation card: unbleached washi off-white, sumi ink black, raw steel grey, vermilion hanko stamp red, generous asymmetric ma negative space and hairline vertical rules (Tokyo gallery print ephemera, 1968 to 1978)", "short": "Japanese gallery exhibition catalogue",
"hallmarks": ["Unbleached washi off-white paper with generous asymmetric negative space (ma)", "Sumi ink black serif titles (Shippori Mincho) paired with fine technical monospace measurements", "Single vermilion hanko-style square seal stamp as the sole bright colour accent", "Hairline vertical gallery-catalogue divider rules and unvarnished material textures"],
"works": ["Tamura Gallery and Pinar Gallery Tokyo exhibition cards (1969 to 1973)", "Tokyo Biennale 1970: Between Man and Matter catalogue typography", "1970s Japanese minimalist monographs on material and space"]},
"try": ["Load five contrasting field recordings into slots 1 to 5 (for example gravel, metal rail, wooden door, wine glass, quiet room air) and build a tall precarious tower while PLAY scans up and down the stack.", "Place heavy River Stones off-centre on top of a Glass Pane to listen to the filter strain as the lean gauge climbs into the red, then nudge the top stone to trigger a cascading collapse.", "Press F for full-screen gallery mode during a live set and build sculptures slowly over a minimal groove."]}
*/
/*CSS
:root{--bg:#f4f0e6;--fg:#1a1917;--acc:#b8332a;--bar-bg:#1a1917;--bar-fg:#f4f0e6;--bar-font:'IBM Plex Mono',monospace;--learn-font:'IBM Plex Mono',monospace;--learn-bg:#f4f0e6;--deck-bg:#f4f0e6;--deck-fg:#1a1917}
#view{position:absolute;inset:0;overflow:hidden;background:#f4f0e6}#cv{position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:none}
#cv.grabbing{cursor:grabbing}
#hint{position:absolute;left:50%;top:14px;transform:translateX(-50%);background:#1a1917;color:#f4f0e6;font:600 12px 'IBM Plex Mono',monospace;letter-spacing:.02em;padding:5px 14px;pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear{position:absolute;left:16px;top:14px;z-index:21;font:600 12px 'IBM Plex Mono',monospace;letter-spacing:.08em;background:#1a1917;color:#f4f0e6;border:1px solid #1a1917;padding:4px 12px;cursor:pointer}
#side{position:absolute;left:0;top:0;bottom:0;width:336px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:54px 14px 16px;background:#f4f0e6;border-right:1px solid #1a1917;font:12px 'IBM Plex Mono',monospace;color:#1a1917}#side.open{transform:none}
#side h3{font:700 16px 'Shippori Mincho',serif;letter-spacing:.06em;color:#b8332a;margin:14px 0 6px;border-bottom:1px solid #1a1917;padding-bottom:2px}
#side .mmx-ctl{grid-template-columns:136px 1fr 44px;font:11px 'IBM Plex Mono',monospace}#side .mmx-ctl select{grid-column:2/4;min-width:0}
#mm-learn-dlg h2{font:700 26px/1.15 'Shippori Mincho',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:62px;bottom:auto;left:auto;right:24px;transform:none}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Tension Stack: a minimalist gallery plinth and five raw materials (river stone, steel plate, cedar beam, glass pane, cotton bale). Drag materials onto the plinth to stack and balance them under gravity, or nudge blocks to test their equilibrium"></canvas>
<div id="hint">Drag raw materials from the floor tray onto the plinth (or press 1 to 5) · Balance or topple</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><h3>equilibrium &amp; gravity</h3><div id="c0"></div><h3>sculpture scan</h3><div id="c1"></div><h3>tempo, key, scale</h3><div id="c2"></div><h3>levels</h3><div id="c3"></div></div>
*/
const TAU=Math.PI*2,R=Math.random,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const st=MMX.bind({gravity:1.0,stability:0.75,scanMode:'updown',tempo:96,key:0,scale:'minpent',matLv:0.95,impactLv:0.8,lv:0.95});

const MATS=[
  {name:'RIVER STONE',w:96,h:42,mass:3.2,col:'#5c5953',stroke:'#1a1917',slot:0,deg:0},
  {name:'STEEL PLATE',w:146,h:18,mass:2.4,col:'#7c848a',stroke:'#1a1917',slot:1,deg:3},
  {name:'CEDAR BEAM',w:128,h:28,mass:1.6,col:'#b89062',stroke:'#1a1917',slot:2,deg:5},
  {name:'GLASS PANE',w:116,h:16,mass:1.2,col:'rgba(182,208,214,0.68)',stroke:'#2d4850',slot:3,deg:7},
  {name:'COTTON BALE',w:104,h:38,mass:0.8,col:'#e8e2d4',stroke:'#756f64',slot:4,deg:2}
];

let cv,G={},N={},tPrev=0,hintGone=false,phase=0;
let stack=[]; // {matIdx, xOff, w, h, mass, flash, deg}
let falling=[]; // {matIdx, x, y, vx, vy, rot, vr, w, h, bounced}
let drag={active:false,matIdx:0,x:0,y:0};
let lean=0, leanVel=0, stress=0, scanIdx=0, scanDir=1;
let placedTotal=0, collapses=0, nudges=0;

function hideHint(){if(!hintGone){hintGone=true;const e=MM.$('#hint');if(e)e.classList.add('gone');}}
function side(on){const e=MM.$('#side');if(e)e.classList.toggle('open',on);}

function geom(){
  const w=cv.w||1200,h=cv.h||700,vj=MMX.vjOn;
  const top=vj?16:64, trayH=vj?0:98;
  const floorY=h-trayH-22;
  const plinthW=240, plinthH=34;
  const plinthX=w*0.5-plinthW*0.5, plinthY=floorY-plinthH;
  const trayY=floorY+18;
  const cardW=Math.min(180,(w-160)/MATS.length);
  const trayStartX=(w-(cardW*MATS.length+14*(MATS.length-1)))*0.5;
  const trayItems=MATS.map((m,i)=>({x:trayStartX+i*(cardW+14),y:trayY,w:cardW,h:66,matIdx:i}));
  const clearBtn={x:w-146,y:top+14,w:124,h:34};
  return {w,h,top,floorY,plinthX,plinthY,plinthW,plinthH,trayY,trayItems,clearBtn};
}

function degToSemis(d){
  const root=60+st.key;
  return MM.deg(d,st.scale,root)-MM.deg(0,st.scale,root);
}

function fireMaterial(matIdx,heightIdx,gainMul=1,t=MM.now+0.005){
  MM.ensure();
  const m=MATS[matIdx];
  const semis=degToSemis(m.deg+heightIdx);
  MMX.fire(m.slot,t,{pos:0,semis,maxDur:1.8,gain:st.matLv*gainMul,dest:N.pre,fadeIn:0.004,fadeOut:0.22});
}

function stackTopY(){
  let y=G.plinthY;
  for(const b of stack)y-=b.h;
  return y;
}

function placeBlock(matIdx,xOff){
  MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
  const m=MATS[matIdx];
  const b={matIdx,xOff:clamp(xOff,-150,150),w:m.w,h:m.h,mass:m.mass,flash:1,deg:m.deg+stack.length};
  stack.push(b);
  placedTotal++;
  fireMaterial(matIdx,stack.length-1,1.0);
  // Check stability immediately
  evaluateStability();
}

function triggerCollapse(fromIdx=0){
  if(fromIdx>=stack.length)return;
  collapses++;
  const dir=lean>=0?1:-1;
  let y=G.plinthY;
  for(let i=0;i<fromIdx;i++)y-=stack[i].h;
  const dropped=stack.splice(fromIdx);
  dropped.forEach((b,k)=>{
    y-=b.h;
    falling.push({
      matIdx:b.matIdx,
      x:G.w*0.5+b.xOff,
      y:y+b.h*0.5,
      vx:dir*(55+k*35)+(R()-0.5)*50,
      vy:-30-k*22,
      rot:lean*0.4,
      vr:dir*(2.2+R()*3),
      w:b.w,h:b.h,bounced:false
    });
  });
  MMX.fire(5,MM.now+0.005,{pos:0,semis:0,maxDur:0.9,gain:st.impactLv*1.05,dest:N.pre});
  MM.toast('Equilibrium broken: sculpture toppled');
}

function evaluateStability(){
  if(stack.length===0){stress=0;return;}
  const critScale=0.45+st.stability*0.35;
  let maxRatio=0, failAt=-1, weightedX=0, totalM=0;
  for(let i=stack.length-1;i>=0;i--){
    const b=stack[i];
    weightedX+=b.xOff*b.mass;
    totalM+=b.mass;
    const comX=weightedX/totalM;
    const supX=i===0?0:stack[i-1].xOff;
    const supHalf=(i===0?G.plinthW:stack[i-1].w)*0.5*critScale;
    const ratio=Math.abs(comX-supX)/Math.max(12,supHalf);
    if(ratio>maxRatio)maxRatio=ratio;
    if(ratio>1.0 && failAt===-1)failAt=i;
  }
  stress=clamp(maxRatio,0,1.2);
  if(failAt>=0){
    triggerCollapse(failAt);
  }
}

function ptInRect(x,y,r){return x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;}

function hit(x,y,phase){
  MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
  if(phase==='down'){
    hideHint();
    if(!MMX.vjOn && ptInRect(x,y,G.clearBtn)){
      stack=[];falling=[];lean=0;stress=0;
      MMX.fire(5,MM.now+0.005,{pos:0,maxDur:0.4,gain:0.5,dest:N.pre});
      MM.toast('Plinth cleared');
      return;
    }
    if(!MMX.vjOn){
      for(const it of G.trayItems){
        if(ptInRect(x,y,it)){
          drag={active:true,matIdx:it.matIdx,x,y};
          MM.$('#cv').classList.add('grabbing');
          fireMaterial(it.matIdx,0,0.65);
          return;
        }
      }
    }
    // Check if clicking a resting block on the plinth to nudge it!
    let yCur=G.plinthY;
    for(let i=0;i<stack.length;i++){
      const b=stack[i];
      const bx=G.w*0.5+b.xOff-b.w*0.5, by=yCur-b.h;
      if(x>=bx&&x<=bx+b.w&&y>=by&&y<=by+b.h){
        const push=(x<G.w*0.5+b.xOff)?14:-14;
        b.xOff+=push;
        b.flash=1;
        nudges++;
        leanVel+=push*0.03;
        fireMaterial(b.matIdx,i,0.9);
        evaluateStability();
        return;
      }
      yCur-=b.h;
    }
  }else if(phase==='move'&&drag.active){
    drag.x=x;drag.y=y;
  }else if(phase==='up'&&drag.active){
    const xOff=drag.x-G.w*0.5;
    if(drag.y<G.floorY+10){
      placeBlock(drag.matIdx,xOff);
    }
    drag.active=false;
    MM.$('#cv').classList.remove('grabbing');
  }
}

function step(s,t){
  if(stack.length===0)return;
  if(st.scanMode==='chord'){
    if(s%4===0)stack.forEach((b,i)=>{b.flash=0.9;fireMaterial(b.matIdx,i,0.65/Math.sqrt(stack.length),t);});
    return;
  }
  if(scanIdx>=stack.length)scanIdx=stack.length-1;
  if(scanIdx<0)scanIdx=0;
  const b=stack[scanIdx];
  b.flash=1;
  fireMaterial(b.matIdx,scanIdx,0.9,t);
  if(st.scanMode==='random'){
    scanIdx=Math.floor(R()*stack.length);
  }else{
    if(stack.length>1){
      scanIdx+=scanDir;
      if(scanIdx>=stack.length-1){scanIdx=stack.length-1;scanDir=-1;}
      else if(scanIdx<=0){scanIdx=0;scanDir=1;}
    }
  }
}

function draw(now){
  cv.fit();
  const dt=clamp(now-(tPrev||now),0.001,0.05);
  tPrev=now;
  G=geom();
  phase+=dt;

  // Torque & gentle physical sway
  let comX=0, tm=0;
  for(const b of stack){comX+=b.xOff*b.mass;tm+=b.mass;}
  const targetLean=tm>0?clamp((comX/tm)/110,-0.22,0.22)*st.gravity:0;
  leanVel+=(targetLean-lean)*16*dt - leanVel*3.4*dt;
  lean+=leanVel*dt;

  stack.forEach(b=>{b.flash=Math.max(0,b.flash-dt*2.8);});

  // Falling collapsed blocks physics
  for(const f of falling){
    f.vy+=560*st.gravity*dt;
    f.x+=f.vx*dt;f.y+=f.vy*dt;f.rot+=f.vr*dt;
    if(f.y+f.h*0.5>=G.floorY){
      f.y=G.floorY-f.h*0.5;
      if(!f.bounced){
        f.bounced=true;
        f.vy=-Math.abs(f.vy)*0.32;
        f.vx*=0.65;f.vr*=0.5;
        fireMaterial(f.matIdx,0,0.85);
      }else{
        f.vy=0;f.vx*=0.85;f.vr*=0.8;
      }
    }
  }
  if(falling.length>24)falling.splice(0,falling.length-24);

  // Filter tracks sculptural tension & lean
  if(N.lp){
    N.lp.frequency.setTargetAtTime(clamp(2200+stress*5200+Math.abs(lean)*9000,1400,14000),MM.now,0.06);
    N.lp.Q.setTargetAtTime(0.8+stress*4.5,MM.now,0.06);
    N.mix.gain.setTargetAtTime(st.lv,MM.now,0.03);
  }

  const g=cv.g, lvl=MM.level?MM.level():0, vj=MMX.vjOn;
  // Unbleached Japanese washi paper gallery ground
  g.fillStyle='#f4f0e6';
  g.fillRect(0,0,G.w,G.h);

  // Minimalist vertical hairline gallery column rules
  g.strokeStyle='rgba(26,25,23,0.14)';g.lineWidth=1;
  g.beginPath();g.moveTo(42,G.top);g.lineTo(42,G.floorY);g.moveTo(G.w-42,G.top);g.lineTo(G.w-42,G.floorY);g.stroke();

  // Exhibition catalogue typography & vermilion hanko stamp (top-left gallery margin)
  g.fillStyle='#1a1917';
  g.font='700 18px "Shippori Mincho",serif';g.textAlign='left';g.textBaseline='top';
  g.fillText('MONO-HA · TENSION STACK',58,G.top+16);
  g.fillStyle='#756f64';
  g.font='400 11px "IBM Plex Mono",monospace';
  g.fillText('BLOCKS: '+stack.length+'  ·  EQUILIBRIUM STRESS: '+Math.round(stress*100)+'%',58,G.top+42);
  // Single vermilion hanko square seal
  g.fillStyle='#b8332a';
  g.fillRect(58,G.top+64,22,22);
  g.fillStyle='#f4f0e6';
  g.font='700 11px "Shippori Mincho",serif';g.textAlign='center';g.textBaseline='middle';
  g.fillText('物',69,G.top+75);

  if(!vj){
    const cb=G.clearBtn;
    g.fillStyle='#f4f0e6';g.fillRect(cb.x,cb.y,cb.w,cb.h);
    g.strokeStyle='#1a1917';g.lineWidth=1.2;g.strokeRect(cb.x,cb.y,cb.w,cb.h);
    g.fillStyle='#1a1917';g.font='600 11px "IBM Plex Mono",monospace';g.textAlign='center';g.textBaseline='middle';
    g.fillText('CLEAR PLINTH (C)',cb.x+cb.w/2,cb.y+cb.h/2);
  }

  // Gallery floor line
  g.strokeStyle='#1a1917';g.lineWidth=1.8;
  g.beginPath();g.moveTo(0,G.floorY);g.lineTo(G.w,G.floorY);g.stroke();

  // Central stone plinth
  g.fillStyle='#d8d2c5';
  g.fillRect(G.plinthX,G.plinthY,G.plinthW,G.plinthH);
  g.strokeStyle='#1a1917';g.lineWidth=1.6;
  g.strokeRect(G.plinthX,G.plinthY,G.plinthW,G.plinthH);

  // Plumb-line centre-of-gravity indicator
  g.save();
  g.setLineDash([4,4]);
  g.strokeStyle=stress>0.75?'#b8332a':'rgba(26,25,23,0.25)';g.lineWidth=1.2;
  g.beginPath();g.moveTo(G.w*0.5,G.top+30);g.lineTo(G.w*0.5,G.plinthY);g.stroke();
  g.restore();

  // Stacked raw material blocks (leaning smoothly around plinth pivot)
  g.save();
  g.translate(G.w*0.5,G.plinthY);
  g.rotate(lean);
  let yCur=0;
  stack.forEach((b,i)=>{
    const m=MATS[b.matIdx];
    const bx=b.xOff-b.w*0.5, by=yCur-b.h;
    g.fillStyle=b.flash>0.15?'#b8332a':m.col;
    g.fillRect(bx,by,b.w,b.h);
    g.strokeStyle=m.stroke;g.lineWidth=1.8;
    g.strokeRect(bx,by,b.w,b.h);
    // Subtle grain/material texture line
    g.fillStyle=b.flash>0.15?'#f4f0e6':'#1a1917';
    g.font='600 10px "IBM Plex Mono",monospace';g.textAlign='center';g.textBaseline='middle';
    g.fillText(m.name,b.xOff,by+b.h*0.5);
    yCur-=b.h;
  });
  g.restore();

  // Falling collapsed blocks
  for(const f of falling){
    const m=MATS[f.matIdx];
    g.save();g.translate(f.x,f.y);g.rotate(f.rot);
    g.fillStyle=m.col;g.fillRect(-f.w/2,-f.h/2,f.w,f.h);
    g.strokeStyle=m.stroke;g.lineWidth=1.6;g.strokeRect(-f.w/2,-f.h/2,f.w,f.h);
    g.restore();
  }

  // Dragged block ghost
  if(drag.active){
    const m=MATS[drag.matIdx];
    g.save();g.globalAlpha=0.82;
    g.fillStyle=m.col;g.fillRect(drag.x-m.w/2,drag.y-m.h/2,m.w,m.h);
    g.strokeStyle='#b8332a';g.lineWidth=2;g.strokeRect(drag.x-m.w/2,drag.y-m.h/2,m.w,m.h);
    g.restore();
  }

  // Bottom raw-material tray
  if(!vj){
    for(const it of G.trayItems){
      const m=MATS[it.matIdx];
      g.fillStyle='#ece6d9';g.fillRect(it.x,it.y,it.w,it.h);
      g.strokeStyle='#1a1917';g.lineWidth=1.2;g.strokeRect(it.x,it.y,it.w,it.h);
      // Material swatch bar
      g.fillStyle=m.col;g.fillRect(it.x+12,it.y+12,it.w-24,18);
      g.strokeStyle=m.stroke;g.lineWidth=1;g.strokeRect(it.x+12,it.y+12,it.w-24,18);
      g.fillStyle='#1a1917';
      g.font='600 11px "IBM Plex Mono",monospace';g.textAlign='center';g.textBaseline='top';
      g.fillText((it.matIdx+1)+' · '+m.name,it.x+it.w/2,it.y+40);
    }
  }
}

function mk(sec,fn){const c=MM.ctx,sr=c.sampleRate,n=Math.floor(sec*sr),b=c.createBuffer(1,n,sr),d=b.getChannelData(0);let m=0;for(let i=0;i<n;i++){d[i]=fn(i/sr,i,sr);m=Math.max(m,Math.abs(d[i]));}if(m>0)for(let i=0;i<n;i++)d[i]=d[i]/m*0.85;return b;}
const FBS={
  stone:()=>mk(0.85,(t)=>Math.sin(TAU*(110*t+65*(1-Math.exp(-t*28))/28))*Math.exp(-t*6.5)+(R()*2-1)*Math.exp(-t*85)*0.45),
  steel:()=>mk(2.4,(t)=>(Math.sin(TAU*293.66*t)+0.55*Math.sin(TAU*415.3*t)+0.35*Math.sin(TAU*812*t)*Math.exp(-t*1.8))*Math.exp(-t*1.1)*Math.min(1,t*160)),
  cedar:()=>mk(1.1,(t)=>(Math.sin(TAU*329.63*t)+0.28*Math.sin(TAU*988*t)*Math.exp(-t*9))*Math.exp(-t*4.2)*Math.min(1,t*180)),
  glass:()=>mk(2.0,(t)=>(Math.sin(TAU*659.25*t)+0.4*Math.sin(TAU*1318.5*t)*Math.exp(-t*2))*Math.exp(-t*1.8)*Math.min(1,t*150)),
  cotton:()=>{let lp=0;return mk(1.8,(t)=>{lp+=((R()*2-1)-lp)*0.08;return (lp*0.6+Math.sin(TAU*196*t)*0.55)*Math.sin(Math.PI*clamp(t/1.8,0,1));});},
  impact:()=>mk(0.75,(t)=>(R()*2-1)*Math.exp(-t*14)*0.85+Math.sin(TAU*78*t)*Math.exp(-t*8)*0.75)
};

const cfg={
  bpm:96,div:2,swing:0,step,draw,
  start:()=>{scanIdx=0;},
  stop:()=>{},
  onSamples:list=>{MMX.assign(list);},
  key:e=>{
    if(MMX.key(e))return;
    const k=e.key.toLowerCase();
    if(k==='g')side();
    else if(k==='c'){stack=[];falling=[];lean=0;stress=0;}
    else if(/^[1-5]$/.test(k))placeBlock(+k-1,(R()-0.5)*36);
  },
  setup(){
    MM.ensure();
    const c=MM.ctx;
    N.mix=c.createGain();N.mix.gain.value=st.lv;N.mix.connect(MM.out);
    N.pre=c.createGain();
    N.lp=c.createBiquadFilter();N.lp.type='lowpass';N.lp.frequency.value=3200;N.lp.Q.value=1.2;
    N.pre.connect(N.lp);N.lp.connect(N.mix);

    Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());
    cv=MM.canvas('#cv');
    G=geom();
    // Seed a calm three-piece Mono-ha starting sculpture
    stack=[
      {matIdx:0,xOff:-6,w:MATS[0].w,h:MATS[0].h,mass:MATS[0].mass,flash:0,deg:0},
      {matIdx:2,xOff:8,w:MATS[2].w,h:MATS[2].h,mass:MATS[2].mass,flash:0,deg:5},
      {matIdx:3,xOff:-4,w:MATS[3].w,h:MATS[3].h,mass:MATS[3].mass,flash:0,deg:7}
    ];
    evaluateStability();

    MMX.init({
      state:st,
      slots:[
        ['River stone','stone'],
        ['Steel plate','steel'],
        ['Cedar beam','cedar'],
        ['Glass pane','glass'],
        ['Cotton bale','cotton'],
        ['Floor impact','impact']
      ].map(([label,kind],i)=>({label,kind,rv:[0.22,0.42,0.28,0.46,0.4,0.2][i],dl:[0.08,0.2,0.14,0.24,0.16,0.06][i],gain:[0.95,0.85,0.9,0.88,0.8,0.9][i]})),
      onSlot:i=>{MMX.fire(i,MM.now+0.02,{maxDur:1.6,dest:N.pre});},
      factory:fac(),
      keys:[
        ['drag raw material onto plinth','stack stone, steel, cedar, glass or cotton'],
        ['click any stacked block','nudge it gently to test equilibrium'],
        ['1 to 5','place material 1 to 5 directly onto the stack'],
        ['C','clear the plinth for a fresh arrangement'],
        ['G','open or close settings drawer'],
        ['D','open sample deck with S and E trim handles'],
        ['F','full-screen gallery VJ mode']
      ]
    });
    MMX.vj('#view');
    const C=[0,1,2,3].map(k=>MM.$('#c'+k));
    MMX.ctl(C[0],'gravity',{label:'Gravity weight',min:0.3,max:2.0});
    MMX.ctl(C[0],'stability',{label:'Support tolerance',min:0.2,max:1.0});
    MMX.ctl(C[1],'scanMode',{type:'select',label:'Sculpture scan',options:[['updown','Up & down stack'],['chord','Whole-stack chord'],['random','Random encounter']]});
    MMX.ctl(C[2],'tempo',{label:'Tempo',min:50,max:140,step:1,cc:1,on:v=>MM.bpm=v});
    MMX.ctl(C[2],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});
    MMX.ctl(C[2],'scale',{type:'select',label:'Scale',options:[['minpent','minor pentatonic'],['penta','major pentatonic'],['dorian','dorian'],['minor','minor'],['major','major']]});
    [['matLv','Materials'],['impactLv','Collapse impact'],['lv','Master level']].forEach(([k,l])=>MMX.ctl(C[3],k,{label:l,min:0,max:1.5}));
    MM.drag(MM.$('#cv'),hit);
    MM.$('#gear').onclick=()=>side();
  }
};
function fac(){
  const b0=JSON.parse(JSON.stringify(st)),P0=o=>({full:{params:Object.assign({},b0,o),extra:null}});
  return{
    'Tokyo gallery balance (default)':{},
    'Precarious high tension':P0({gravity:1.6,stability:0.32,tempo:108}),
    'Meditative whole-stack chord':P0({scanMode:'chord',scale:'penta',tempo:68}),
    'Random material encounter':P0({scanMode:'random',scale:'dorian',tempo:112}),
    'Heavy stone & steel':P0({gravity:1.4,scale:'minor',tempo:84})
  };
}
MM.init(cfg);
