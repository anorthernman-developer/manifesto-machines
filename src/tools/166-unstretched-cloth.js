/*META
{"title": "Unstretched Cloth", "deep": true, "category": "art manifesto", "date": "2026-12-25",
"interaction": "Pinning, unpinning, pleating and tugging an unstretched raw-canvas cloth on a bare wooden stretcher frame: tug anywhere across the simulated 2D spring-mesh dyed canvas to send rippling tension waves through six pigment zones, firing their sample voices with local cloth tension modulating pitch and filter brightness. Drag any of the six brass pins along the bare pine frame to stretch or pleat the cloth, or double-click a pin (or press U) to unpin it so the canvas sags into deeper ambient folds.",
"interaction_family": "Pinning, unpinning, pleating and tugging an unstretched raw-canvas cloth on a bare wooden frame",
"kicker": "ART MANIFESTO · SUPPORTS/SURFACES (1969 TO 1972): BARE FRAME, DYED CLOTH, LIVE TENSION",
"bpm": 94,
"idea": "Between 1969 and 1972 in southern France and Paris, the Supports/Surfaces artists took painting apart into its raw physical elements: bare wooden stretcher bars, unstretched raw canvas, folded cloth and soaked mineral dye. Without a hidden illusionistic picture, material structure, gravity and tension became the artwork itself. Unstretched Cloth turns that dismantled painting into a playable spring-mesh instrument where pulling, pleating and unpinning dyed canvas directly shapes sound.",
"controls": "6 slots (ultramarine bowed tone, cadmium ochre pluck, madder crimson reed, raw umber frame thump, verdigris harmonic wash and brass-pin / canvas snap); cloth stiffness, gravity sag, damping, tension pitch-bend; tempo, key and scale; levels; full-screen French modernist journal VJ view.",
"how": "A raw pine wooden stretcher frame holds a live 2D spring-mesh canvas soaked in matte ultramarine, cadmium ochre, madder crimson, raw umber and verdigris dye bands. Tug or drag anywhere on the cloth to pull the weave and send tension waves rippling through the pigment zones: each zone sounds its sample voice, with tighter cloth yielding brighter, higher-pitched snaps and slack folds yielding deeper, warmer blooms. Drag any of the six brass pins around the frame edges to pleat or stretch the fabric. Double-click any brass pin (or press U) to unpin it so that corner hangs loose under gravity; double-click it again (or press P) to re-pin all corners taut. Settings (G) hold cloth physics and tuning; the deck (D) holds your sounds with S and E trim handles; F is the full-screen view.",
"play": "Unpinning a corner changes both the silhouette of the cloth and its acoustic tension in one physical gesture. Material structure and musical timbre become the exact same object.",
"fonts": "family=EB+Garamond:ital,wght@0,400;0,600;1,400&family=Barlow+Condensed:wght@600;700",
"manifesto": {"name": "Supports/Surfaces: dismantling painting into bare stretcher bars, unstretched dyed canvas, fold and material tension", "short": "Supports/Surfaces (1969 to 1972)", "author": "Inspired by the French Supports/Surfaces movement (1969 to 1972) and its journals such as Peinture, cahiers theoriques", "year": "1969 to 1972", "where": "Paris and southern France",
 "ideas": [
  "In our words: separating the wooden support from the dyed cloth surface exposes how every artwork is built from ordinary physical materials.",
  "In our words: soaking pigment directly into unprimed canvas lets colour live inside the weave rather than sitting on top as illusion.",
  "In our words: gravity, pleating and slackness are active compositional forces, not mistakes to be ironed flat.",
  "In our words: repeating a simple dye motif across folded cloth creates rhythmic variation through material deformation.",
  "In our words: exposing the bare frame invites the viewer to notice the tension holding the entire piece together."
 ],
 "quotes": [],
 "system": "A 9-by-7 2D spring-mass cloth mesh simulates structural springs, damping and downward gravity, anchored by six draggable brass pins that can each be pinned or unpinned independently. Pointer tugging displaces nearby mesh vertices and computes local spring strain; crossing strain thresholds triggers the dyed zone's sample slot via MMX.fire with pitch and lowpass cutoff modulated by cloth tension."},
"design": {"name": "French modernist art-review journal: unbleached linen-cream paper, raw pine sienna, matte ultramarine, cadmium ochre and madder crimson pigment swatches, generous editorial margins, crisp French serif and condensed grotesque typography with hairline folio rules (Paris, 1960s to 1970s)", "short": "French modernist art-review journal",
 "hallmarks": [
  "Unbleached linen-cream journal spread with generous margins and hairline folio rules",
  "Matte mineral pigment zones in ultramarine, cadmium ochre, madder crimson and raw umber",
  "Exposed pine-wood stretcher bars with visible mitre joints and brass tacks",
  "Crisp French editorial serif captions paired with condensed grotesque issue headers"
 ],
 "works": [
  "Peinture, cahiers theoriques (Supports/Surfaces journal, Paris, 1971 to 1985)",
  "Musee d'Art Moderne de la Ville de Paris Supports/Surfaces exhibition catalogue (1970)",
  "Cahiers d'Art and Macula French modernist art-review print typography (1960s to 1970s)"
 ]},
"try": [
 "Load five contrasting acoustic textures (bowed cello, plucked guitar, vocal hum, frame drum, wind chime) into slots 1 to 5 via the deck (D), then unpin the bottom two brass pins so the cloth sags into slow, deep ambient swells.",
 "Drag two neighbouring brass pins close together to create a tight vertical pleat, then strum rapidly across the pleated ridges for crisp percussive snaps.",
 "Press Space to let a gentle rhythmic tension wave travel across the fabric while you pin and unpin corners live."
]}
*/
/*CSS
:root{--bg:#f2ece0;--fg:#1f1c18;--acc:#24478f;--bar-bg:#1f1c18;--bar-fg:#f2ece0;--bar-font:'EB Garamond',serif;--learn-font:'EB Garamond',serif;--learn-bg:#f2ece0;--deck-bg:#f2ece0;--deck-fg:#1f1c18}
#view{position:absolute;inset:0;overflow:hidden;background:#f2ece0}#cv{position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:none}#cv:active{cursor:grabbing}
#hint{position:absolute;left:50%;top:14px;transform:translateX(-50%);background:#24478f;color:#f2ece0;font:600 13px 'EB Garamond',serif;letter-spacing:.02em;padding:5px 16px;border:1.5px solid #1f1c18;box-shadow:3px 3px 0 rgba(31,28,24,.25);pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear{position:absolute;left:16px;top:14px;z-index:21;font:700 13px 'Barlow Condensed',sans-serif;letter-spacing:.1em;background:#f2ece0;color:#1f1c18;border:1.5px solid #1f1c18;padding:4px 12px;cursor:pointer;box-shadow:2px 2px 0 rgba(31,28,24,.22)}
#side{position:absolute;left:0;top:0;bottom:0;width:336px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:54px 14px 16px;background:#f2ece0;border-right:2px solid #1f1c18;font:13px 'EB Garamond',serif;color:#1f1c18}#side.open{transform:none}
#side h3{font:700 15px 'Barlow Condensed',sans-serif;letter-spacing:.09em;text-transform:uppercase;color:#a83232;margin:14px 0 6px;border-bottom:1.5px solid #1f1c18;padding-bottom:2px}
#side .mmx-ctl{grid-template-columns:138px 1fr 44px;font:12px 'EB Garamond',serif}#side .mmx-ctl select{grid-column:2/4;min-width:0}
#mm-learn-dlg h2{font:700 28px/1.15 'Barlow Condensed',sans-serif;text-transform:uppercase}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:62px;bottom:auto;left:auto;right:24px;transform:none}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Unstretched Cloth: a raw dyed canvas spring-mesh pinned to a bare wooden stretcher frame. Tug anywhere on the cloth to ripple tension waves through pigment zones, drag brass pins to stretch or pleat, or double-click a pin to unpin it"></canvas>
<div id="hint">Tug anywhere on the dyed cloth to sound pigment zones · Drag brass pins to pleat · Double-click a pin to unpin</div><button id="gear" title="G: settings">CAHIER / SETTINGS</button></div>
<div id="side"><h3>cloth &amp; tension</h3><div id="c0"></div><h3>tuning &amp; scale</h3><div id="c1"></div><h3>levels</h3><div id="c2"></div></div>
*/
const TAU=Math.PI*2, clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), R=Math.random;
const NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const SC={minor:[0,2,3,5,7,8,10],dorian:[0,2,3,5,7,9,10],major:[0,2,4,5,7,9,11],penta:[0,2,4,7,9],phrygian:[0,1,3,5,7,8,10]};

const ZONES=[
  {name:'Ultramarine', col:'#24478f', slot:0, deg:0},
  {name:'Cadmium ochre', col:'#d69b27', slot:1, deg:2},
  {name:'Madder crimson', col:'#a83232', slot:2, deg:4},
  {name:'Raw umber', col:'#6b4b32', slot:3, deg:5},
  {name:'Verdigris', col:'#3b6e64', slot:4, deg:7}
];

const st={
  stiff:0.62, gravity:0.45, damp:0.92, bend:0.6,
  tempo:94, key:4, scale:'dorian',
  dyeLv:0.95, snapLv:0.55, lv:0.95
};

const NX=9, NY=7;
let cv, G={}, N={}, phase=0, tPrev=0, hintGone=false;
let nodes=[], pins=[], springs=[];
let drag={kind:null, idx:-1, lastFireT:0};
let tugs=0, pinToggles=0, avgTension=0.5, zoneFlash=[0,0,0,0,0];
let lastPinClickT=0, lastPinIdx=-1;

function degToSemis(deg){
  const sc=SC[st.scale]||SC.dorian;
  const o=Math.floor(deg/sc.length), m=((deg%sc.length)+sc.length)%sc.length;
  return o*12 + sc[m] + (st.key - 4);
}

function geom(){
  const w=cv.w, h=cv.h;
  const fw=Math.min(w*0.74, 780);
  const fh=Math.min(h*0.64, 430);
  const fx=(w-fw)*0.5, fy=Math.max(82, (h-fh)*0.52);
  return {w,h,frame:{x:fx,y:fy,w:fw,h:fh}};
}

function initCloth(){
  nodes=[]; springs=[]; pins=[];
  const f=G.frame;
  const dx=f.w/(NX-1), dy=f.h/(NY-1);
  for(let j=0;j<NY;j++){
    for(let i=0;i<NX;i++){
      const zIdx=Math.min(4, Math.floor((i/(NX-1))*4.99));
      nodes.push({x:f.x+i*dx, y:f.y+j*dy, vx:0, vy:0, i, j, zone:zIdx, pinned:false});
    }
  }
  const idx=(i,j)=>j*NX+i;
  for(let j=0;j<NY;j++){
    for(let i=0;i<NX;i++){
      if(i<NX-1) springs.push({a:idx(i,j), b:idx(i+1,j), rest:dx});
      if(j<NY-1) springs.push({a:idx(i,j), b:idx(i,j+1), rest:dy});
    }
  }
  // 6 brass pins: 4 corners + top/bottom centres
  const pinCoords=[[0,0],[Math.floor(NX/2),0],[NX-1,0],[0,NY-1],[Math.floor(NX/2),NY-1],[NX-1,NY-1]];
  pinCoords.forEach(([pi,pj])=>{
    const ni=idx(pi,pj);
    nodes[ni].pinned=true;
    pins.push({node:ni, x:nodes[ni].x, y:nodes[ni].y, active:true});
  });
}

function fireZone(zIdx, tension, t=MM.now+0.005){
  MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
  const z=ZONES[clamp(zIdx,0,ZONES.length-1)];
  const pinnedCount=pins.filter(p=>p.active).length;
  const slackBias=(6 - pinnedCount)*-1.5; // unpinned cloth sounds deeper
  const semis=degToSemis(z.deg) + Math.round((tension - 0.5)*st.bend*6 + slackBias);
  const dur=0.7 + (1 - clamp(tension,0,1))*1.4;
  MMX.fire(z.slot,t,{pos:0,semis,maxDur:dur,gain:st.dyeLv*(0.65+clamp(tension,0,1)*0.45),dest:N.pre,fadeIn:0.008,fadeOut:0.14});
  if(st.snapLv>0.02 && tension>0.45){
    MMX.fire(5,t,{pos:0,semis:Math.round(tension*4),maxDur:0.18,gain:st.snapLv*0.75,dest:N.pre,fadeIn:0.002,fadeOut:0.04});
  }
  zoneFlash[zIdx]=1;
  tugs++;
  if(!hintGone){hintGone=true;MM.$('#hint')?.classList.add('gone');}
}

function togglePin(pi){
  const p=pins[pi];
  if(!p)return;
  p.active=!p.active;
  nodes[p.node].pinned=p.active;
  if(p.active){
    nodes[p.node].x=p.x; nodes[p.node].y=p.y;
    nodes[p.node].vx=0; nodes[p.node].vy=0;
  }
  pinToggles++;
  MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
  MMX.fire(5,MM.now+0.004,{pos:0,semis:p.active?6:-6,maxDur:0.22,gain:st.snapLv*0.95,dest:N.pre});
  fireZone(nodes[p.node].zone, p.active?0.85:0.25, MM.now+0.01);
  MM.toast((p.active?'PINNED ':'UNPINNED ')+'CORNER #'+(pi+1));
}

function step(s,t){
  // Gentle automatic ripple across the cloth when PLAY runs
  const zIdx=s%ZONES.length;
  const target=nodes.find(n=>n.zone===zIdx && n.j===Math.floor(NY/2));
  if(target && !target.pinned){
    target.vy += (s%2===0?1:-1)*140;
  }
  fireZone(zIdx, avgTension, t);
}

function hit(x,y,kind,e){
  if(kind==='down'){
    // Check brass pins first
    for(let i=0;i<pins.length;i++){
      const p=pins[i];
      const px=p.active?p.x:nodes[p.node].x, py=p.active?p.y:nodes[p.node].y;
      if(Math.hypot(x-px, y-py)<22){
        const nowMs=performance.now();
        if(i===lastPinIdx && (nowMs-lastPinClickT)<340){
          togglePin(i);
          lastPinClickT=0;
          return;
        }
        lastPinClickT=nowMs; lastPinIdx=i;
        if(!p.active) togglePin(i);
        drag={kind:'pin', idx:i, lastFireT:MM.now};
        return;
      }
    }
    // Find nearest cloth vertex to tug
    let best=-1, bestD=75;
    for(let i=0;i<nodes.length;i++){
      const d=Math.hypot(x-nodes[i].x, y-nodes[i].y);
      if(d<bestD){bestD=d;best=i;}
    }
    if(best>=0){
      drag={kind:'cloth', idx:best, lastFireT:MM.now};
      if(!nodes[best].pinned){
        nodes[best].x=x; nodes[best].y=y;
      }
      fireZone(nodes[best].zone, clamp(avgTension+0.25, 0.2, 1.0));
    }
  }else if(kind==='move'){
    if(drag.kind==='pin'){
      const p=pins[drag.idx];
      p.x=clamp(x, G.frame.x-30, G.frame.x+G.frame.w+30);
      p.y=clamp(y, G.frame.y-30, G.frame.y+G.frame.h+30);
      nodes[p.node].x=p.x; nodes[p.node].y=p.y;
      if(MM.now - drag.lastFireT > 0.14){
        drag.lastFireT=MM.now;
        fireZone(nodes[p.node].zone, clamp(avgTension+0.2, 0.2, 1));
      }
    }else if(drag.kind==='cloth'){
      const n=nodes[drag.idx];
      if(!n.pinned){
        n.vx=(x-n.x)*14; n.vy=(y-n.y)*14;
        n.x=x; n.y=y;
      }
      if(MM.now - drag.lastFireT > 0.12){
        drag.lastFireT=MM.now;
        fireZone(n.zone, clamp(avgTension+0.3, 0.2, 1));
      }
    }
  }else if(kind==='up'){
    drag={kind:null, idx:-1, lastFireT:0};
  }
}

function draw(now){
  cv.fit();
  const dt=clamp(now-(tPrev||now),0.001,0.033);
  tPrev=now;
  G=geom();
  phase+=dt;

  // Cloth spring-mesh physics step
  const kSpring=16 + st.stiff*48;
  let strainSum=0;
  for(const sp of springs){
    const a=nodes[sp.a], b=nodes[sp.b];
    const dx=b.x-a.x, dy=b.y-a.y;
    const dist=Math.hypot(dx,dy)||1;
    const diff=dist - sp.rest;
    strainSum+=Math.abs(diff)/sp.rest;
    const fx=(dx/dist)*diff*kSpring;
    const fy=(dy/dist)*diff*kSpring;
    if(!a.pinned){a.vx+=fx*dt; a.vy+=fy*dt;}
    if(!b.pinned){b.vx-=fx*dt; b.vy-=fy*dt;}
  }
  avgTension=clamp(strainSum/springs.length*2.4 + (pins.filter(p=>p.active).length/6)*0.35, 0.1, 1.0);

  for(const n of nodes){
    if(n.pinned)continue;
    n.vy += st.gravity*240*dt;
    n.vx *= st.damp;
    n.vy *= st.damp;
    n.x += n.vx*dt;
    n.y += n.vy*dt;
    n.x=clamp(n.x, 16, G.w-16);
    n.y=clamp(n.y, 50, G.h-20);
  }
  for(let i=0;i<zoneFlash.length;i++) zoneFlash[i]=Math.max(0,zoneFlash[i]-dt*2.8);

  if(N.lp){
    N.lp.frequency.setTargetAtTime(900 + avgTension*5200, MM.now, 0.05);
    N.mix.gain.setTargetAtTime(st.lv, MM.now, 0.03);
  }

  const g=cv.g, lvl=MM.level?MM.level():0, vj=MMX.vjOn;
  g.fillStyle='#f2ece0';
  g.fillRect(0,0,G.w,G.h);

  // French modernist journal editorial margins & folio rules
  if(!vj){
    g.strokeStyle='rgba(31,28,24,0.22)';g.lineWidth=1;
    g.beginPath();g.moveTo(28,58);g.lineTo(G.w-28,58);g.moveTo(28,G.h-34);g.lineTo(G.w-28,G.h-34);g.stroke();
    g.fillStyle='#1f1c18';g.font='600 12px "EB Garamond",serif';g.textAlign='right';g.textBaseline='bottom';
    g.fillText('CAHIER N° 166 · SUPPORTS / SURFACES · TENSION '+Math.round(avgTension*100)+'%', G.w-32, G.h-14);
  }

  // Bare raw pine wooden stretcher frame behind the cloth
  const f=G.frame;
  const bar=18;
  g.fillStyle='#c48e54';
  g.fillRect(f.x-bar, f.y-bar, f.w+bar*2, bar);
  g.fillRect(f.x-bar, f.y+f.h, f.w+bar*2, bar);
  g.fillRect(f.x-bar, f.y, bar, f.h);
  g.fillRect(f.x+f.w, f.y, bar, f.h);
  // Central wooden cross-brace
  g.fillStyle='#b67c46';
  g.fillRect(f.x+f.w*0.5-7, f.y, 14, f.h);
  g.strokeStyle='#5a3b1e';g.lineWidth=1.5;
  g.strokeRect(f.x-bar, f.y-bar, f.w+bar*2, f.h+bar*2);
  g.strokeRect(f.x, f.y, f.w, f.h);

  // Dyed spring-mesh canvas quads
  const idx=(i,j)=>j*NX+i;
  for(let j=0;j<NY-1;j++){
    for(let i=0;i<NX-1;i++){
      const n0=nodes[idx(i,j)], n1=nodes[idx(i+1,j)], n2=nodes[idx(i+1,j+1)], n3=nodes[idx(i,j+1)];
      const z=ZONES[n0.zone];
      const fl=zoneFlash[n0.zone];
      g.beginPath();
      g.moveTo(n0.x,n0.y);g.lineTo(n1.x,n1.y);g.lineTo(n2.x,n2.y);g.lineTo(n3.x,n3.y);
      g.closePath();
      g.fillStyle=z.col;
      g.globalAlpha=0.72 + fl*0.24 + lvl*0.12;
      g.fill();
      g.globalAlpha=1;
      g.strokeStyle='rgba(242,236,224,0.34)';g.lineWidth=1;g.stroke();
    }
  }

  // Six brass pins (pinned = solid brass; unpinned = hollow ring on frame)
  for(let i=0;i<pins.length;i++){
    const p=pins[i];
    const px=p.active?p.x:nodes[p.node].x, py=p.active?p.y:nodes[p.node].y;
    if(!p.active){
      g.strokeStyle='rgba(168,50,50,0.6)';g.lineWidth=1.5;
      g.beginPath();g.arc(p.x,p.y,8,0,TAU);g.stroke();
    }
    g.fillStyle=p.active?'#d4a23a':'#f2ece0';
    g.beginPath();g.arc(px,py,9,0,TAU);g.fill();
    g.strokeStyle='#1f1c18';g.lineWidth=2;g.stroke();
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
  indigo:()=>mk(1.8,(t)=>(Math.sin(TAU*196*t)+0.55*Math.sin(TAU*392*t)+0.28*Math.sin(TAU*588*t))*Math.min(1,t*10)*Math.exp(-t*1.0)),
  ochre:()=>mk(1.3,(t)=>(Math.sin(TAU*293.66*t)+0.48*Math.sin(TAU*587.33*t)*Math.exp(-t*4)+0.2*Math.sin(TAU*881*t)*Math.exp(-t*8))*Math.exp(-t*2.6)),
  crimson:()=>mk(1.5,(t)=>(Math.sin(TAU*329.63*t)+0.6*Math.sin(TAU*659.25*t)*Math.exp(-t*2.5)+0.35*Math.sin(TAU*988.8*t)*Math.exp(-t*5))*Math.min(1,t*20)*Math.exp(-t*1.5)),
  umber:()=>mk(0.85,(t)=>Math.sin(TAU*(92*t+48*(1-Math.exp(-t*24))/24))*Math.exp(-t*5.5)),
  wash:()=>mk(2.1,(t)=>(Math.sin(TAU*440*t)+0.42*Math.sin(TAU*659.25*t)+0.28*Math.sin(TAU*880*t))*Math.min(1,t*8)*Math.exp(-t*0.95)),
  snap:()=>mk(0.18,(t)=>(R()*2-1)*Math.exp(-t*42)*0.85+Math.sin(TAU*820*t)*Math.exp(-t*38)*0.55)
};

const cfg={
  bpm:94,div:2,swing:0,step,draw,
  start:()=>{},
  stop:()=>{},
  onSamples:list=>{MMX.assign(list);},
  key:e=>{
    if(MMX.key(e))return;
    const k=e.key.toLowerCase();
    if(k==='g')side();
    else if(k==='u'){
      const first=pins.findIndex(p=>p.active);
      if(first>=0) togglePin(first);
    }else if(k==='p'){
      pins.forEach((p,i)=>{if(!p.active)togglePin(i);});
    }else if(/^[1-5]$/.test(k)){
      fireZone(+k-1, avgTension);
    }
  },
  setup(){
    MM.ensure();
    const c=MM.ctx;
    N.mix=c.createGain();N.mix.gain.value=st.lv;N.mix.connect(MM.out);
    N.lp=c.createBiquadFilter();N.lp.type='lowpass';N.lp.frequency.value=3200;N.lp.Q.value=0.8;
    N.pre=c.createGain();
    N.pre.connect(N.lp);N.lp.connect(N.mix);

    Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());
    cv=MM.canvas('#cv');
    G=geom();
    initCloth();

    MMX.init({
      state:st,
      slots:[
        ['Ultramarine dye','indigo'],
        ['Cadmium ochre','ochre'],
        ['Madder crimson','crimson'],
        ['Raw umber','umber'],
        ['Verdigris wash','wash'],
        ['Brass pin & snap','snap']
      ].map(([label,kind],i)=>({label,kind,rv:[0.34,0.26,0.28,0.18,0.4,0.1][i],dl:[0.18,0.16,0.18,0.08,0.24,0.04][i],gain:[0.92,0.9,0.88,0.9,0.82,0.65][i]})),
      onSlot:i=>{MMX.fire(i,MM.now+0.02,{maxDur:1.3,dest:N.pre});},
      factory:fac(),
      keys:[
        ['tug dyed cloth','send tension ripples and sound pigment zones'],
        ['drag brass pins','stretch or pleat canvas on the pine frame'],
        ['double-click pin or U','unpin a corner so the cloth sags deeper'],
        ['P','re-pin all six corners taut'],
        ['1 to 5','trigger pigment zones 1 to 5'],
        ['G','open or close settings drawer'],
        ['D','open sample deck with S and E trim handles'],
        ['F','full-screen art-review VJ mode']
      ]
    });
    MMX.vj('#view');
    const C=[0,1,2].map(k=>MM.$('#c'+k));
    MMX.ctl(C[0],'stiff',{label:'Cloth stiffness',min:0.15,max:1.2});
    MMX.ctl(C[0],'gravity',{label:'Gravity sag',min:0,max:1.2});
    MMX.ctl(C[0],'damp',{label:'Weave damping',min:0.82,max:0.98});
    MMX.ctl(C[0],'bend',{label:'Tension pitch bend',min:0,max:1.2});
    MMX.ctl(C[1],'tempo',{label:'Tempo',min:58,max:138,step:1,cc:1,on:v=>MM.bpm=v});
    MMX.ctl(C[1],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});
    MMX.ctl(C[1],'scale',{type:'select',label:'Scale',options:[['dorian','dorian'],['minor','minor'],['major','major'],['penta','pentatonic'],['phrygian','phrygian']]});
    [['dyeLv','Pigment zones'],['snapLv','Pin & canvas snap'],['lv','Master level']].forEach(([k,l])=>MMX.ctl(C[2],k,{label:l,min:0,max:1.5}));
    MM.drag(MM.$('#cv'),hit);
    MM.$('#gear').onclick=()=>side();
  }
};
function fac(){
  const b0=JSON.parse(JSON.stringify(st)),P0=o=>({full:{params:Object.assign({},b0,o),extra:null}});
  return{
    'Dorian linen studio (default)':{},
    'Taut percussive drum-cloth':P0({stiff:1.15,gravity:0.15,damp:0.88,scale:'phrygian',tempo:116}),
    'Loose draped ambient folds':P0({stiff:0.25,gravity:1.0,damp:0.96,scale:'penta',tempo:70}),
    'High-bend crimson pleat':P0({bend:1.15,stiff:0.8,scale:'minor',tempo:102}),
    'Weightless floating canvas':P0({gravity:0,damp:0.97,scale:'major',tempo:84})
  };
}
MM.init(cfg);
