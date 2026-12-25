/*META
{"title": "Agar Veins", "deep": true, "category": "nature/philosophy", "date": "2026-12-25",
"interaction": "Dropping oat-flake food pellets onto a dark-field agar petri dish and painting repellent salt barriers to steer a living slime-mould network: click anywhere inside the circular petri dish to drop food pellets linked to sample voices. Watch luminous amber protoplasmic veins grow between pellets and carry rhythmic nutrient pulses that trigger notes on arrival; hold Shift and drag (or toggle Salt Barrier mode with B) to paint crystalline salt walls that force the organism to reroute and prune blocked paths.",
"interaction_family": "Dropping food pellets onto an agar petri dish and painting salt barriers to steer a living slime-mould network",
"kicker": "NATURE / PHILOSOPHY · PHYSARUM FORAGING NETWORKS: FEED THE AGAR, STEER WITH SALT",
"bpm": 100,
"idea": "Physarum polycephalum is a single-celled slime mould with no brain or nervous system, yet it solves mazes and designs efficient transport networks. Its pulsing amber protoplasmic veins thicken along productive routes between oat flakes and withdraw from dead ends or repellent salt. Agar Veins turns that decentralised foraging network into a self-routing polyrhythmic instrument where every nutrient pulse arrival sounds a note.",
"controls": "6 slots (two organic pulse voices, a warm vein hum, a nutrient-arrival chime, a deep agar sub and a crystalline salt-grain transient); pulse speed, vein reinforcement, pruning decay, salt repulsion radius; tempo, key and scale; levels; full-screen dark-field microscopy VJ view.",
"how": "A circular dark-field agar petri dish sits under a millimetre graticule beside a cream paper specimen label. Click anywhere on the agar to drop an oat-flake food pellet (up to 16 pellets, each assigned a sample voice and scale pitch). Luminous amber veins sprout between nearby pellets and send rhythmic nutrient pulses travelling along the network; each time a pulse reaches a pellet, it glows and triggers that pellet's voice. Hold Shift and drag across the dish (or click the SALT BARRIER button / press B) to paint white crystalline salt walls: veins crossing salt weaken and prune away while unblocked routes thicken to compensate. Press C to clear salt barriers or N for a fresh culture. Settings (G) hold network biology and scale; the deck (D) holds your sounds with S and E trim handles; F is the full-screen view.",
"play": "Instead of programming a sequencer step by step, you feed an organism and place gentle obstacles in its way. The music emerges from the geometry of shortest paths, reinforcement and pruning.",
"fonts": "family=Courier+Prime:wght@400;700&family=Barlow+Condensed:wght@600;700",
"manifesto": {"name": "Nature and philosophy: Physarum polycephalum foraging networks, decentralised pathfinding and adaptive pruning", "short": "Physarum foraging networks", "author": "Inspired by biological studies of Physarum polycephalum transport networks (Toshiyuki Nakagaki et al., 2000; Atsushi Tero et al., 2010)", "year": "2000 onwards", "where": "Biology, complex systems and generative music",
 "ideas": [
  "In our words: intelligence can emerge from local flow feedback without any central conductor or master grid.",
  "In our words: routes that carry frequent nutrient pulses thicken and speed up, while idle branches shrink and vanish.",
  "In our words: placing a single salt barrier forces the whole web to renegotiate its rhythm, turning obstacle into composition.",
  "In our words: distance between food pellets directly sets travel time, so spatial layout becomes polyrhythmic timing.",
  "In our words: living systems balance efficiency against redundancy, keeping spare loops ready when the environment shifts."
 ],
 "quotes": [],
 "system": "Food pellets form graph vertices inside the circular petri dish. Pairs of pellets within foraging range form protoplasmic veins whose thickness updates via flow reinforcement minus pruning decay; any vein segment intersecting a painted salt barrier suffers rapid repellent decay. Nutrient pulses travel along active veins at speeds proportional to tempo and vein thickness, triggering MMX.fire with scale-quantised pitch upon arriving at a pellet and spawning outgoing pulses along reinforced neighbours."},
"design": {"name": "Mid-century microbiology lab plate and specimen label: dark-field petri dish charcoal and deep agar indigo, luminous plasmodium amber-yellow, cream paper specimen-slide labels with red-ruled borders, typewriter monospace taxonomy stamps and millimetre graticule (1950s to 1960s)", "short": "Mid-century microbiology lab plate",
 "hallmarks": [
  "Dark-field agar dish in deep indigo-charcoal with fine millimetre optical graticule ticks",
  "Luminous amber-gold plasmodium veins with pulsing protoplasmic flow beads",
  "Cream paper specimen-slide labels framed by vermilion double borders and typewriter taxonomy stamps",
  "Crystalline white salt-barrier deposits contrasting starkly against dark agar"
 ],
 "works": [
  "Mid-century dark-field photomicrography laboratory atlases (1950s to 1960s)",
  "Classic red-bordered glass microscope slide specimen labels (Flatters & Garnett, Manchester)",
  "Physarum polycephalum maze-solving and Tokyo-rail network lab plates (Hokkaido University, 2000 to 2010)"
 ]},
"try": [
 "Drop six short percussive or kalimba samples into slots 1 to 4 via the deck (D), place five oat flakes in a loose ring around the dish, and listen to the circular polyrhythm settle before slicing the ring in half with a Shift+drag salt barrier.",
 "Cluster three pellets tightly on the left for fast rhythmic pulses and one distant pellet on the right for a slow counter-pulse, then drop a long ambient chord sample into slot 3.",
 "Switch to VJ mode (F) while PLAY runs so the luminous amber plasmodium web fills the screen in dark-field microscopy view."
]}
*/
/*CSS
:root{--bg:#14171c;--fg:#1c1b18;--acc:#f2b938;--bar-bg:#101318;--bar-fg:#f3ecd9;--bar-font:'Courier Prime',monospace;--learn-font:'Courier Prime',monospace;--learn-bg:#f3ecd9;--deck-bg:#f3ecd9;--deck-fg:#1c1b18}
#view{position:absolute;inset:0;overflow:hidden;background:#14171c}#cv{position:absolute;inset:0;width:100%;height:100%;cursor:crosshair;touch-action:none}
#hint{position:absolute;left:50%;top:14px;transform:translateX(-50%);background:#f3ecd9;color:#1c1b18;font:700 12px 'Courier Prime',monospace;letter-spacing:.02em;padding:5px 14px;border:2px solid #b5322a;box-shadow:3px 3px 0 #0a0c0f;pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear{position:absolute;left:16px;top:14px;z-index:21;font:700 13px 'Barlow Condensed',sans-serif;letter-spacing:.1em;background:#f3ecd9;color:#1c1b18;border:2px solid #b5322a;padding:4px 12px;cursor:pointer;box-shadow:2px 2px 0 #0a0c0f}
#side{position:absolute;left:0;top:0;bottom:0;width:336px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:54px 14px 16px;background:#f3ecd9;border-right:2px solid #b5322a;font:12px 'Courier Prime',monospace;color:#1c1b18}#side.open{transform:none}
#side h3{font:700 15px 'Barlow Condensed',sans-serif;letter-spacing:.09em;text-transform:uppercase;color:#b5322a;margin:14px 0 6px;border-bottom:1.5px solid #b5322a;padding-bottom:2px}
#side .mmx-ctl{grid-template-columns:138px 1fr 44px;font:11px 'Courier Prime',monospace}#side .mmx-ctl select{grid-column:2/4;min-width:0}
#mm-learn-dlg h2{font:700 28px/1.15 'Barlow Condensed',sans-serif;text-transform:uppercase}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:62px;bottom:auto;left:auto;right:24px;transform:none}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Agar Veins: dark-field microbiology petri dish with living amber Physarum slime-mould veins. Click to drop oat-flake food pellets that sprout pulsing veins, or Shift-drag / press B to paint repellent salt barriers"></canvas>
<div id="hint">Click the agar dish to drop oat pellets · Shift+drag (or B) to paint salt barriers</div><button id="gear" title="G: settings">LAB / SETTINGS</button></div>
<div id="side"><h3>physarum biology</h3><div id="c0"></div><h3>tuning &amp; scale</h3><div id="c1"></div><h3>levels</h3><div id="c2"></div></div>
*/
const TAU=Math.PI*2, clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), R=Math.random;
const NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const SC={dorian:[0,2,3,5,7,9,10],penta:[0,2,4,7,9],minor:[0,2,3,5,7,8,10],lydian:[0,2,4,6,7,9,11],whole:[0,2,4,6,8,10]};

const st={
  pulseSpeed:0.55, reinforce:0.65, prune:0.35, saltRad:26,
  tempo:100, key:2, scale:'dorian',
  pulseLv:0.95, chimeLv:0.82, humLv:0.6, saltLv:0.45, lv:0.95
};

let cv, G={}, N={}, phase=0, tPrev=0, hintGone=false, plateNo=42;
let mode='pellet'; // 'pellet' | 'salt'
let pellets=[], veins=[], barriers=[], pulses=[];
let arrivals=0, paintingSalt=false, lastSaltT=0;

function degToSemis(deg){
  const sc=SC[st.scale]||SC.dorian;
  const o=Math.floor(deg/sc.length), m=((deg%sc.length)+sc.length)%sc.length;
  return o*12 + sc[m] + (st.key - 2);
}

function geom(){
  const w=cv.w, h=cv.h;
  const labelW=Math.min(230, Math.max(175, w*0.18));
  const dishR=Math.min((w - labelW - 72)*0.48, (h - 92)*0.46, 300);
  const cx=Math.max(dishR+36, (w - labelW - 24)*0.5);
  const cy=h*0.52;
  const labelBox={x:cx+dishR+26, y:cy-110, w:labelW, h:220};
  const btnMode={x:labelBox.x+14, y:labelBox.y+labelBox.h-80, w:labelBox.w-28, h:30};
  const btnClear={x:labelBox.x+14, y:labelBox.y+labelBox.h-42, w:labelBox.w-28, h:28};
  return {w,h,cx,cy,dishR,labelBox,btnMode,btnClear};
}

function segHitsSalt(ax,ay,bx,by){
  const rad=st.saltRad/Math.max(100,G.dishR);
  for(const s of barriers){
    const dx=bx-ax, dy=by-ay, l2=dx*dx+dy*dy||1e-6;
    const t=clamp(((s.x-ax)*dx+(s.y-ay)*dy)/l2, 0, 1);
    const px=ax+t*dx, py=ay+t*dy;
    if(Math.hypot(s.x-px, s.y-py)<rad) return true;
  }
  return false;
}

function rebuildVeins(){
  for(let i=0;i<pellets.length;i++){
    for(let j=i+1;j<pellets.length;j++){
      const d=Math.hypot(pellets[i].x-pellets[j].x, pellets[i].y-pellets[j].y);
      if(d<0.92 && !veins.find(v=>(v.a===i&&v.b===j)||(v.a===j&&v.b===i))){
        veins.push({a:i, b:j, thick:0.35+R()*0.25, blocked:false, flash:0});
      }
    }
  }
}

function triggerPellet(idx, t=MM.now+0.005, vel=1){
  MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
  const p=pellets[idx];
  if(!p)return;
  p.flash=1;
  arrivals++;
  const semis=degToSemis(p.deg);
  const gMul=(p.slot<=1?st.pulseLv:p.slot===2?st.humLv:st.chimeLv)*vel;
  MMX.fire(p.slot,t,{pos:0,semis,maxDur:p.slot===2?1.6:0.95,gain:gMul*0.92,dest:N.mix,fadeIn:0.006,fadeOut:0.12});
  if(p.slot===4){
    MMX.fire(4,t,{pos:0,semis:semis-12,maxDur:0.7,gain:st.pulseLv*0.75,dest:N.mix,fadeIn:0.008,fadeOut:0.1});
  }
}

function spawnPulseFrom(idx){
  const adj=veins.filter(v=>!v.blocked && v.thick>0.12 && (v.a===idx || v.b===idx));
  if(!adj.length)return;
  adj.sort((u,v)=>v.thick-u.thick);
  const chosen=adj[Math.floor(R()*Math.min(2,adj.length))];
  const dir=(chosen.a===idx)?1:-1;
  pulses.push({vein:chosen, u:dir===1?0:1, dir, life:1});
  if(pulses.length>28) pulses.shift();
}

function dropPellet(nx,ny,silent=false){
  if(pellets.length>=16) pellets.shift();
  const idx=pellets.length;
  const slot=idx%5;
  const deg=Math.round((Math.atan2(ny,nx)/TAU+0.5)*10);
  pellets.push({x:nx, y:ny, slot, deg, flash:1, r:7+R()*3});
  rebuildVeins();
  if(!silent){
    triggerPellet(pellets.length-1, MM.now+0.004, 1.0);
    spawnPulseFrom(pellets.length-1);
    if(!hintGone){hintGone=true;MM.$('#hint')?.classList.add('gone');}
  }
}

function paintSalt(nx,ny){
  if(barriers.length>90) barriers.shift();
  barriers.push({x:nx, y:ny, r:0.055+R()*0.025});
  const now=MM.now;
  if(now - lastSaltT > 0.08){
    lastSaltT=now;
    MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
    MMX.fire(5,now+0.003,{pos:R()*0.3,semis:(R()*2-1)*4,maxDur:0.16,gain:st.saltLv*0.85,dest:N.mix});
  }
  if(!hintGone){hintGone=true;MM.$('#hint')?.classList.add('gone');}
}

function seedCulture(){
  pellets=[]; veins=[]; barriers=[]; pulses=[];
  plateNo++;
  const pts=[[-0.42,-0.25],[0.38,-0.32],[0.02,0.04],[-0.34,0.38],[0.44,0.30]];
  pts.forEach(([x,y])=>dropPellet(x,y,true));
  for(let i=0;i<3;i++) spawnPulseFrom(i);
}

function step(s,t){
  if(pellets.length && s%2===0){
    const idx=Math.floor(R()*pellets.length);
    spawnPulseFrom(idx);
  }
}

function hit(x,y,kind,e){
  const nx=(x-G.cx)/G.dishR, ny=(y-G.cy)/G.dishR;
  const inDish=Math.hypot(nx,ny)<=0.93;

  if(kind==='down'){
    const bm=G.btnMode, bc=G.btnClear;
    if(x>=bm.x && x<=bm.x+bm.w && y>=bm.y && y<=bm.y+bm.h){
      mode=(mode==='pellet')?'salt':'pellet';
      MM.toast('TOOL · '+(mode==='salt'?'SALT BARRIER':'OAT PELLET'));
      return;
    }
    if(x>=bc.x && x<=bc.x+bc.w && y>=bc.y && y<=bc.y+bc.h){
      barriers=[];
      MM.toast('SALT BARRIERS CLEARED');
      return;
    }
    if(inDish){
      if((e && e.shiftKey) || mode==='salt'){
        paintingSalt=true;
        paintSalt(nx,ny);
      }else{
        dropPellet(nx,ny,false);
      }
    }
  }else if(kind==='move'){
    if(paintingSalt && inDish) paintSalt(nx,ny);
  }else if(kind==='up'){
    paintingSalt=false;
  }
}

function draw(now){
  cv.fit();
  const dt=clamp(now-(tPrev||now),0.001,0.05);
  tPrev=now;
  G=geom();
  phase+=dt;

  if(N.mix) N.mix.gain.setTargetAtTime(st.lv,MM.now,0.03);

  // Update veins (salt repulsion & pruning)
  for(const v of veins){
    const pa=pellets[v.a], pb=pellets[v.b];
    if(!pa||!pb)continue;
    v.blocked=segHitsSalt(pa.x,pa.y,pb.x,pb.y);
    if(v.blocked) v.thick=Math.max(0.02, v.thick - dt*0.85);
    else v.thick=Math.max(0.14, v.thick - dt*0.06*st.prune);
    v.flash=Math.max(0,v.flash-dt*2.8);
  }
  for(const p of pellets) p.flash=Math.max(0,p.flash-dt*2.8);

  // Advance nutrient pulses along veins
  const spd=(0.35 + st.pulseSpeed*0.95)*(st.tempo/100);
  const nextPulses=[];
  for(const pu of pulses){
    const v=pu.vein;
    if(v.blocked){continue;}
    pu.u += pu.dir * dt * spd * (0.65 + v.thick*0.6);
    if(pu.u>=1 || pu.u<=0){
      const targetIdx=pu.u>=1 ? v.b : v.a;
      v.thick=Math.min(1.0, v.thick + 0.14*st.reinforce);
      v.flash=1;
      if(MM.ctx && MM.ctx.state==='running'){
        triggerPellet(targetIdx, MM.now+0.004, 0.78+v.thick*0.25);
      }
      if(MM.playing || pulses.length<8){
        spawnPulseFrom(targetIdx);
      }
    }else{
      nextPulses.push(pu);
    }
  }
  pulses=nextPulses;

  const g=cv.g, lvl=MM.level?MM.level():0, vj=MMX.vjOn;
  g.fillStyle='#14171c';
  g.fillRect(0,0,G.w,G.h);

  // Dark-field petri dish
  const dishGrad=g.createRadialGradient(G.cx,G.cy,G.dishR*0.1,G.cx,G.cy,G.dishR);
  dishGrad.addColorStop(0,'#1e2636');
  dishGrad.addColorStop(0.85,'#151b26');
  dishGrad.addColorStop(1,'#0d1118');
  g.fillStyle=dishGrad;
  g.beginPath();g.arc(G.cx,G.cy,G.dishR,0,TAU);g.fill();
  g.strokeStyle='rgba(243,236,217,0.35)';g.lineWidth=3;g.stroke();
  g.strokeStyle='rgba(243,236,217,0.12)';g.lineWidth=1;
  g.beginPath();g.arc(G.cx,G.cy,G.dishR-8,0,TAU);g.stroke();

  // Millimetre optical graticule
  g.strokeStyle='rgba(243,236,217,0.12)';g.lineWidth=1;
  g.beginPath();
  g.moveTo(G.cx-G.dishR+14,G.cy);g.lineTo(G.cx+G.dishR-14,G.cy);
  g.moveTo(G.cx,G.cy-G.dishR+14);g.lineTo(G.cx,G.cy+G.dishR-14);
  g.stroke();
  for(let k=-8;k<=8;k++){
    const tk=k*(G.dishR*0.1);
    g.beginPath();
    g.moveTo(G.cx+tk,G.cy-4);g.lineTo(G.cx+tk,G.cy+4);
    g.moveTo(G.cx-4,G.cy+tk);g.lineTo(G.cx+4,G.cy+tk);
    g.stroke();
  }

  // Painted crystalline salt barriers
  for(const s of barriers){
    const sx=G.cx+s.x*G.dishR, sy=G.cy+s.y*G.dishR, sr=s.r*G.dishR;
    g.fillStyle='rgba(235,242,250,0.72)';
    g.beginPath();g.arc(sx,sy,sr,0,TAU);g.fill();
    g.strokeStyle='rgba(255,255,255,0.9)';g.lineWidth=1;g.stroke();
  }

  // Protoplasmic amber veins
  for(const v of veins){
    const pa=pellets[v.a], pb=pellets[v.b];
    if(!pa||!pb||v.thick<0.04)continue;
    const ax=G.cx+pa.x*G.dishR, ay=G.cy+pa.y*G.dishR;
    const bx=G.cx+pb.x*G.dishR, by=G.cy+pb.y*G.dishR;
    const mx=(ax+bx)*0.5 + Math.sin(phase*2.1+v.a+v.b)*8;
    const my=(ay+by)*0.5 + Math.cos(phase*1.9+v.a-v.b)*8;
    g.strokeStyle=v.blocked?'rgba(181,50,42,0.28)':('rgba(242,185,56,'+(0.25+v.thick*0.65+v.flash*0.25)+')');
    g.lineWidth=1.2 + v.thick*5.5 + lvl*2.5;
    g.beginPath();g.moveTo(ax,ay);g.quadraticCurveTo(mx,my,bx,by);g.stroke();
  }

  // Travelling nutrient pulses
  for(const pu of pulses){
    const pa=pellets[pu.vein.a], pb=pellets[pu.vein.b];
    if(!pa||!pb)continue;
    const ax=G.cx+pa.x*G.dishR, ay=G.cy+pa.y*G.dishR;
    const bx=G.cx+pb.x*G.dishR, by=G.cy+pb.y*G.dishR;
    const px=ax+(bx-ax)*pu.u, py=ay+(by-ay)*pu.u;
    g.fillStyle='#fff2b2';
    g.beginPath();g.arc(px,py,4.5+lvl*3,0,TAU);g.fill();
  }

  // Oat-flake food pellets
  for(let i=0;i<pellets.length;i++){
    const p=pellets[i];
    const px=G.cx+p.x*G.dishR, py=G.cy+p.y*G.dishR;
    if(p.flash>0.03){
      g.strokeStyle='rgba(242,185,56,'+(p.flash*0.75)+')';
      g.lineWidth=2;
      g.beginPath();g.arc(px,py,p.r+6+(1-p.flash)*18,0,TAU);g.stroke();
    }
    g.fillStyle=p.flash>0.15?'#fff2b2':'#e5d3a8';
    g.beginPath();g.arc(px,py,p.r,0,TAU);g.fill();
    g.strokeStyle='#b58328';g.lineWidth=1.8;g.stroke();
  }

  // Cream microbiology specimen label card
  if(!vj){
    const lb=G.labelBox;
    g.fillStyle='#f3ecd9';
    g.fillRect(lb.x,lb.y,lb.w,lb.h);
    g.strokeStyle='#b5322a';g.lineWidth=2;g.strokeRect(lb.x,lb.y,lb.w,lb.h);
    g.lineWidth=1;g.strokeRect(lb.x+5,lb.y+5,lb.w-10,lb.h-10);

    g.fillStyle='#b5322a';g.font='700 13px "Barlow Condensed",sans-serif';g.textAlign='left';g.textBaseline='top';
    g.fillText('SPECIMEN PLATE #'+plateNo,lb.x+14,lb.y+14);
    g.fillStyle='#1c1b18';g.font='700 11px "Courier Prime",monospace';
    g.fillText('PHYSARUM POLYCEPHALUM',lb.x+14,lb.y+36);
    g.font='400 11px "Courier Prime",monospace';
    g.fillText('PELLETS:  '+pellets.length,lb.x+14,lb.y+60);
    g.fillText('VEINS:    '+veins.filter(v=>!v.blocked&&v.thick>0.1).length,lb.x+14,lb.y+78);
    g.fillText('SALT:     '+barriers.length,lb.x+14,lb.y+96);
    g.fillText('ARRIVALS: '+arrivals,lb.x+14,lb.y+114);

    // Mode toggle button
    const bm=G.btnMode;
    g.fillStyle=mode==='salt'?'#b5322a':'#1c1b18';
    g.fillRect(bm.x,bm.y,bm.w,bm.h);
    g.fillStyle='#f3ecd9';g.font='700 11px "Courier Prime",monospace';g.textAlign='center';g.textBaseline='middle';
    g.fillText(mode==='salt'?'MODE: SALT BARRIER (B)':'MODE: OAT PELLET (B)',bm.x+bm.w*0.5,bm.y+bm.h*0.5);

    const bc=G.btnClear;
    g.fillStyle='#e8dfc6';g.fillRect(bc.x,bc.y,bc.w,bc.h);
    g.strokeStyle='#1c1b18';g.lineWidth=1;g.strokeRect(bc.x,bc.y,bc.w,bc.h);
    g.fillStyle='#1c1b18';g.fillText('CLEAR SALT (C)',bc.x+bc.w*0.5,bc.y+bc.h*0.5);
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
  plucked:()=>mk(1.1,(t)=>(Math.sin(TAU*330*t)+0.45*Math.sin(TAU*660*t)*Math.exp(-t*5)+0.2*Math.sin(TAU*990*t)*Math.exp(-t*9))*Math.exp(-t*3.6)),
  glass:()=>mk(1.5,(t)=>(Math.sin(TAU*495*t)+0.38*Math.sin(TAU*495*2.72*t)*Math.exp(-t*4))*Math.exp(-t*2.3)),
  pad:()=>mk(2.0,(t)=>(Math.sin(TAU*220*t)+0.55*Math.sin(TAU*330*t)+0.32*Math.sin(TAU*440*t))*Math.min(1,t*12)*Math.exp(-t*0.9)),
  chime:()=>mk(1.7,(t)=>(Math.sin(TAU*587.33*t)+0.35*Math.sin(TAU*1174.66*t)*Math.exp(-t*3))*Math.exp(-t*2.0)),
  sub:()=>mk(0.9,(t)=>Math.sin(TAU*110*t)*Math.exp(-t*3.2)*Math.min(1,t*45)),
  salt:()=>{let p=0;return mk(0.18,(t)=>{const x=R()*2-1,y=x-p;p=x;return y*Math.exp(-t*32);});}
};

const cfg={
  bpm:100,div:4,swing:0,step,draw,
  start:()=>{},
  stop:()=>{},
  onSamples:list=>{MMX.assign(list);},
  key:e=>{
    if(MMX.key(e))return;
    const k=e.key.toLowerCase();
    if(k==='g')side();
    else if(k==='b'){mode=(mode==='pellet')?'salt':'pellet';MM.toast('TOOL · '+(mode==='salt'?'SALT BARRIER':'OAT PELLET'));}
    else if(k==='c'){barriers=[];MM.toast('SALT CLEARED');}
    else if(k==='n'){seedCulture();MM.toast('FRESH AGAR PLATE #'+plateNo);}
  },
  setup(){
    MM.ensure();
    const c=MM.ctx;
    N.mix=c.createGain();N.mix.gain.value=st.lv;N.mix.connect(MM.out);
    Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());
    cv=MM.canvas('#cv');
    G=geom();
    seedCulture();

    MMX.init({
      state:st,
      slots:[
        ['Spore pulse I','plucked'],
        ['Spore pulse II','glass'],
        ['Vein hum','pad'],
        ['Nutrient chime','chime'],
        ['Deep agar sub','sub'],
        ['Salt grain','salt']
      ].map(([label,kind],i)=>({label,kind,rv:[0.26,0.32,0.38,0.34,0.16,0.1][i],dl:[0.18,0.22,0.14,0.24,0.08,0.04][i],gain:[0.92,0.88,0.72,0.86,0.82,0.58][i]})),
      onSlot:i=>{MMX.fire(i,MM.now+0.02,{maxDur:1.2,dest:N.mix});},
      factory:fac(),
      keys:[
        ['click agar dish','drop an oat-flake food pellet'],
        ['Shift+drag or B','paint repellent crystalline salt barriers'],
        ['C','clear salt barriers'],
        ['N','prepare a fresh agar culture plate'],
        ['G','open or close settings drawer'],
        ['D','open sample deck with S and E trim handles'],
        ['F','full-screen dark-field microscopy VJ mode']
      ]
    });
    MMX.vj('#view');
    const C=[0,1,2].map(k=>MM.$('#c'+k));
    MMX.ctl(C[0],'pulseSpeed',{label:'Pulse speed',min:0.15,max:1.2});
    MMX.ctl(C[0],'reinforce',{label:'Vein reinforcement',min:0.1,max:1.2});
    MMX.ctl(C[0],'prune',{label:'Pruning decay',min:0.05,max:1.0});
    MMX.ctl(C[0],'saltRad',{label:'Salt repulsion (px)',min:14,max:52,step:1});
    MMX.ctl(C[1],'tempo',{label:'Tempo',min:60,max:148,step:1,cc:1,on:v=>MM.bpm=v});
    MMX.ctl(C[1],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});
    MMX.ctl(C[1],'scale',{type:'select',label:'Scale',options:[['dorian','dorian'],['penta','pentatonic'],['minor','minor'],['lydian','lydian'],['whole','whole-tone']]});
    [['pulseLv','Spore pulses'],['chimeLv','Nutrient chime'],['humLv','Vein hum'],['saltLv','Salt grain'],['lv','Master level']].forEach(([k,l])=>MMX.ctl(C[2],k,{label:l,min:0,max:1.5}));
    MM.drag(MM.$('#cv'),hit);
    MM.$('#gear').onclick=()=>side();
  }
};
function fac(){
  const b0=JSON.parse(JSON.stringify(st)),P0=o=>({full:{params:Object.assign({},b0,o),extra:null}});
  return{
    'Dark-field Dorian web (default)':{},
    'Fast foraging swarm':P0({pulseSpeed:1.05,reinforce:0.95,tempo:128,scale:'penta'}),
    'Slow contemplative lichen':P0({pulseSpeed:0.25,prune:0.15,scale:'lydian',tempo:72}),
    'High-pruning maze study':P0({prune:0.9,saltRad:38,scale:'minor',tempo:106}),
    'Whole-tone microscope drone':P0({scale:'whole',humLv:1.05,pulseSpeed:0.45})
  };
}
MM.init(cfg);
