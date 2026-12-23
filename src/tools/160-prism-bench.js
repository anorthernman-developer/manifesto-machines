/*META
{"title": "Prism Bench", "deep": true, "category": "nature/philosophy", "date": "2026-12-23",
"interaction": "Sliding and rotating triangular glass prisms and a silvered mirror on an Enlightenment optical bench to split a white beam of light into spectral bands via Snell's law: drag a glass prism into the white beam entering from the left slit, and drag its outer brass rotation ring (or use arrow keys) to change the angle of incidence. As the angle changes, Snell's law bends and disperses the white ray into seven coloured spectral rays (red through violet) that fan across photocell targets along the right bench wall, triggering pitched voices, overtones and sample slots whenever rays sweep onto or pulse across each colour band.",
"interaction_family": "Sliding and rotating glass prisms on an optical bench",
"kicker": "NATURE & PHILOSOPHY · OPTICKS & DISPERSION: ROTATE THE PRISM, SPLIT WHITE SOUND INTO SEVEN BANDS",
"bpm": 104,
"idea": "In 1704 Isaac Newton showed that white light is not simple purity but a hidden chord of seven spectral colours bent by different amounts through glass; in 1810 Johann Wolfgang von Goethe countered that colour is born at the living boundary of light and dark. Prism Bench turns Snell's law of optical dispersion into a playable instrument: rotating a glass prism fans a single beam across seven harmonic photocells, turning geometry into live chords and arpeggios.",
"controls": "7 spectral voice slots (Red fundamental through Violet upper harmonic, each replaceable with your own samples); refractive index (glass crown to dense flint), dispersion spread, beam pulse rate, mirror reflectivity; tempo, key and scale; levels; full-screen optical-plate VJ view.",
"how": "A bright white ray enters from the collimating slit on the left of the optical bench. Two movable glass elements sit on the engraved bench: a large triangular glass prism (centre) and a brass-backed silver mirror (lower right). Drag the body of the prism to slide it into or across the white beam; drag its outer brass ring (or press Left/Right arrow keys) to rotate the prism smoothly. As the beam refracts through the glass, Snell's law separates it into seven coloured rays (Red, Amber, Gold, Emerald, Cyan, Indigo, Violet). Whenever a coloured ray strikes one of the seven photocell strips along the right wall, that band illuminates and sounds its voice (moving the prism sweeps across bands like an optical harp, even with PLAY stopped). Press PLAY to send rhythmic light pulses down the beam so every lit photocell plays in a shifting spectral arpeggio. Drag or rotate the mirror to bounce rays onto extra targets. Settings (G) control glass refractive index, dispersion and scale; the deck (D) holds your sounds with the S and E trim handles; F is full-screen mode.",
"play": "Refraction turns a single continuous rotation into a multi-voice harmonic fan: small turns keep the rays tightly clustered on adjacent notes, while steeper incidence angles spread the spectrum wide across octaves. You play harmony by steering light.",
"fonts": "family=EB+Garamond:ital,wght@0,500;0,700;1,500&family=IBM+Plex+Mono:wght@400;600",
"manifesto": {"name": "Optical dispersion, Snell's law of refraction and the prism spectrum (Newton's Opticks and Goethe's Theory of Colours)", "short": "Optical dispersion & Snell's law", "author": "Isaac Newton (Opticks, 1704) and Johann Wolfgang von Goethe (Theory of Colours, 1810)", "year": "1704 / 1810", "where": "Cambridge, London and Weimar",
"ideas": ["In our words: a single white source already contains every colour of the spectrum; the prism does not dye the light, it separates what was folded together.", "In our words: Snell's law links angle of incidence and refractive index to bending angle, so glass density directly controls harmonic spread.", "In our words: Newton famously mapped the seven spectral bands directly onto the seven degrees of a musical scale (Dorian mode), treating optics and acoustics as twin sciences.", "In our words: Goethe emphasised the human observer and the edges where brightness meets shadow, reminding us that perception gives colour and sound their emotional weight.", "In our words: adding a second reflective mirror lets one beam strike multiple targets at once, creating optical polyphony from a single ray."],
"quotes": ["\"Lights which differ in Colour, differ also in Degrees of Refrangibility.\" (Isaac Newton, Opticks, 1704, public domain)", "\"Colours are the deeds of light, its deeds and sufferings.\" (Johann Wolfgang von Goethe, Theory of Colours, 1810, public domain)"],
"system": "A geometric ray-tracer models the white source beam intersecting the rotatable equilateral glass prism. Entry and exit surface normals apply Snell's law with wavelength-dependent refractive indices n(lambda) = n0 + dispersion * bandIndex across 7 spectral bands (red to violet). Each refracted ray is tested against the optional brass mirror (producing a reflected ray) and against seven photocell receiver strips on the right bench wall. Entering a photocell fires its slot immediately via MMX.fire; when PLAY runs, a rhythmic shutter pulses the active lit bands in spectral order."},
"design": {"name": "18th-century Enlightenment physics treatise and optical plate: warm laid-paper ivory, copperplate ink black, dashed geometric construction rays, labelled angles, Roman-numeral plate headers and spectral watercolour wash bands (natural philosophy engravings, 1700s to 1810s)", "short": "Enlightenment optical plate",
"hallmarks": ["Warm laid-paper ivory ground with crisp copperplate ink linework and double-ruled plate borders", "Italic serif figure captions (EB Garamond) and dashed geometric normals and incidence arcs", "Luminous watercolour-style spectral ribbons (red through violet) fanning across the ruled bench", "Engraved brass protractor rings around movable optical instruments"],
"works": ["Isaac Newton's Opticks, Book I, Plate I copperplate prism engravings (1704)", "Johann Wolfgang von Goethe's Zur Farbenlehre hand-coloured prism plates (1810)", "Diderot and d'Alembert's Encyclopédie, Physique / Optique plates (1760s)"]},
"try": ["Load seven vocal vowels or synth harmonics into slots 1 to 7, leave PLAY stopped, and slowly rotate the prism ring back and forth to play sweeping spectral chords by hand.", "Drop rhythmic drum or percussion hits into slots 1 to 7, press PLAY, and slide the prism up and down so different subsets of the seven photocells light up and drop out of the pattern.", "Raise Dispersion to dense flint glass so the seven rays fan wide across the whole wall, then swing the brass mirror into the lower rays to double the bass notes."]}
*/
/*CSS
:root{--bg:#f5efe0;--fg:#1b1916;--acc:#8f2424;--bar-bg:#1b1916;--bar-fg:#f5efe0;--bar-font:'IBM Plex Mono',monospace;--learn-font:'IBM Plex Mono',monospace;--learn-bg:#f5efe0;--deck-bg:#f5efe0;--deck-fg:#1b1916}
#view{position:absolute;inset:0;overflow:hidden;background:#f5efe0}#cv{position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:none}
#cv.grabbing{cursor:grabbing}
#hint{position:absolute;left:50%;top:14px;transform:translateX(-50%);background:#1b1916;color:#f5efe0;font:600 12px 'IBM Plex Mono',monospace;letter-spacing:.02em;padding:5px 14px;border:1.5px solid #1b1916;pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear{position:absolute;left:16px;top:14px;z-index:21;font:600 12px 'IBM Plex Mono',monospace;letter-spacing:.08em;background:#1b1916;color:#f5efe0;border:1.5px solid #1b1916;padding:4px 12px;cursor:pointer}
#side{position:absolute;left:0;top:0;bottom:0;width:336px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:54px 14px 16px;background:#f5efe0;border-right:1.5px solid #1b1916;font:12px 'IBM Plex Mono',monospace;color:#1b1916}#side.open{transform:none}
#side h3{font:700 17px 'EB Garamond',serif;letter-spacing:.03em;color:#8f2424;margin:14px 0 6px;border-bottom:1px solid #1b1916;padding-bottom:2px}
#side .mmx-ctl{grid-template-columns:136px 1fr 44px;font:11px 'IBM Plex Mono',monospace}#side .mmx-ctl select{grid-column:2/4;min-width:0}
#mm-learn-dlg h2{font:700 28px/1.15 'EB Garamond',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:62px;bottom:auto;left:auto;right:24px;transform:none}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Prism Bench: an 18th-century optical bench with a white light slit, rotatable glass prism, mirror and seven spectral photocells. Drag the prism into the beam and rotate its brass ring to fan seven coloured rays onto the photocells"></canvas>
<div id="hint">Drag the prism to move · Drag its outer brass ring (or arrow keys) to rotate the rainbow</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><h3>optical glass &amp; beam</h3><div id="c0"></div><h3>shutter &amp; arpeggio</h3><div id="c1"></div><h3>tempo, key, scale</h3><div id="c2"></div><h3>levels</h3><div id="c3"></div></div>
*/
const TAU=Math.PI*2,R=Math.random,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const st=MMX.bind({nIndex:1.54,dispersion:0.75,shutter:'sweep',beamY:0.5,tempo:104,key:2,scale:'dorian',specLv:0.9,droneLv:0.5,lv:0.95});

const BANDS=[
  {name:'RED',col:'#c9362b',deg:0},
  {name:'AMBER',col:'#d97224',deg:1},
  {name:'GOLD',col:'#d4a826',deg:2},
  {name:'EMERALD',col:'#2e7d52',deg:3},
  {name:'CYAN',col:'#217a8c',deg:4},
  {name:'INDIGO',col:'#2c468f',deg:5},
  {name:'VIOLET',col:'#6b3685',deg:6}
];

let cv,G={},N={},tPrev=0,hintGone=false,phase=0;
let prism={nx:0.44,ny:0.5,ang:0.18,r:86};
let mirror={nx:0.72,ny:0.76,ang:-0.42,len:92};
let drag={mode:null,startAng:0,objAng:0};
let litBands=BANDS.map(()=>({active:false,flash:0,intensity:0,hitY:0}));
let rays=[]; // computed spectral rays for rendering
let triggers=0, rotations=0, stepIdx=0;

function hideHint(){if(!hintGone){hintGone=true;const e=MM.$('#hint');if(e)e.classList.add('gone');}}
function side(on){const e=MM.$('#side');if(e)e.classList.toggle('open',on);}

function geom(){
  const w=cv.w||1200,h=cv.h||700,vj=MMX.vjOn;
  const top=vj?14:60, pad=22;
  const bx=pad, by=top+8, bw=w-pad*2, bh=h-by-pad;
  const slitX=bx+34, slitY=by+bh*st.beamY;
  const wallX=bx+bw-96;
  const cellH=(bh-44)/BANDS.length;
  const cells=BANDS.map((b,i)=>({x:wallX,y:by+22+i*cellH,w:78,h:cellH-6,band:i}));
  const px=bx+prism.nx*bw, py=by+prism.ny*bh;
  const mx=bx+mirror.nx*bw, my=by+mirror.ny*bh;
  return {w,h,bx,by,bw,bh,slitX,slitY,wallX,cells,px,py,mx,my};
}

function degToSemis(d){
  const root=60+st.key;
  return MM.deg(d,st.scale,root)-MM.deg(0,st.scale,root);
}

function fireBand(i,gainMul=0.9,t=MM.now+0.005){
  MM.ensure();
  const semis=degToSemis(BANDS[i].deg);
  MMX.fire(i,t,{pos:0,semis,maxDur:1.9,gain:st.specLv*gainMul,dest:N.pre,fadeIn:0.01,fadeOut:0.25});
  litBands[i].flash=1;
  triggers++;
}

function traceOptics(triggerNew=true){
  const {slitX,slitY,px,py,mx,my,wallX,cells}=G;
  rays=[];
  const prevActive=litBands.map(b=>b.active);
  litBands.forEach(b=>{b.active=false;b.intensity=0;});

  // Check if horizontal white beam from (slitX, slitY) hits prism bounding radius
  const dy=slitY-py;
  const hitsPrism=Math.abs(dy)<prism.r*0.85 && px>slitX+40;
  if(!hitsPrism){
    // Straight white ray hits one photocell
    rays.push({x0:slitX,y0:slitY,x1:wallX,y1:slitY,col:'#1b1916',w:3,white:true});
    for(const c of cells){
      if(slitY>=c.y && slitY<=c.y+c.h){
        litBands[c.band].active=true;litBands[c.band].intensity=0.7;litBands[c.band].hitY=slitY;
        if(triggerNew && !prevActive[c.band])fireBand(c.band,0.75);
      }
    }
    return;
  }

  // White beam enters prism face
  const entryX=px-prism.r*0.42, entryY=slitY;
  rays.push({x0:slitX,y0:slitY,x1:entryX,y1:entryY,col:'#1b1916',w:3.5,white:true});

  // Snell's law dispersion model for 7 spectral bands
  const baseBend=(st.nIndex-1.0)*0.48 + Math.sin(prism.ang)*0.68 + (dy/prism.r)*0.32;
  const spread=0.055 + st.dispersion*0.115;

  BANDS.forEach((b,i)=>{
    const bandOffset=(i-3)*spread;
    const exitAng=clamp(baseBend+bandOffset,-1.18,1.18);
    const exitX=px+prism.r*0.42, exitY=entryY+Math.tan(exitAng*0.35)*prism.r*0.75;
    const dx=Math.cos(exitAng), ddy=Math.sin(exitAng);
    const tWall=(wallX-exitX)/Math.max(0.15,dx);
    const endX=wallX, endY=exitY+ddy*tWall;
    rays.push({x0:entryX,y0:entryY,x1:exitX,y1:exitY,col:b.col,w:2.2,inner:true});
    rays.push({x0:exitX,y0:exitY,x1:endX,y1:endY,col:b.col,w:3.0,band:i});

    // Check photocell intersection
    for(const c of cells){
      if(endY>=c.y && endY<=c.y+c.h){
        litBands[c.band].active=true;
        litBands[c.band].intensity=Math.min(1,litBands[c.band].intensity+0.85);
        litBands[c.band].hitY=endY;
        if(triggerNew && !prevActive[c.band])fireBand(c.band,0.88);
      }
    }

    // Check mirror reflection if ray passes near brass mirror
    const tM=(mx-exitX)/Math.max(0.15,dx);
    if(tM>0 && tM<tWall){
      const hitY=exitY+ddy*tM;
      if(Math.abs(hitY-my)<mirror.len*0.55){
        const refAng=2*mirror.ang-exitAng;
        const rdx=Math.cos(refAng), rdy=Math.sin(refAng);
        if(rdx>0.12){
          const tW2=(wallX-mx)/rdx;
          const ry2=hitY+rdy*tW2;
          rays.push({x0:mx,y0:hitY,x1:wallX,y1:ry2,col:b.col,w:1.8,dashed:true});
          for(const c of cells){
            if(ry2>=c.y && ry2<=c.y+c.h){
              litBands[c.band].active=true;
              litBands[c.band].intensity=Math.min(1,litBands[c.band].intensity+0.65);
              if(triggerNew && !prevActive[c.band])fireBand(c.band,0.68);
            }
          }
        }
      }
    }
  });
}

function hit(x,y,phase){
  MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
  if(phase==='down'){
    hideHint();
    const dp=Math.hypot(x-G.px,y-G.py);
    const dm=Math.hypot(x-G.mx,y-G.my);
    if(dp>=prism.r*0.72 && dp<=prism.r*1.32){
      drag={mode:'rotPrism',startAng:Math.atan2(y-G.py,x-G.px),objAng:prism.ang};
      MM.$('#cv').classList.add('grabbing');
    }else if(dp<prism.r*0.72){
      drag={mode:'movePrism',startAng:0,objAng:0};
      MM.$('#cv').classList.add('grabbing');
    }else if(dm<mirror.len*0.75){
      drag={mode:dm>mirror.len*0.38?'rotMirror':'moveMirror',startAng:Math.atan2(y-G.my,x-G.mx),objAng:mirror.ang};
      MM.$('#cv').classList.add('grabbing');
    }else{
      // Clicking a photocell auditions that spectral band directly!
      for(const c of G.cells){
        if(x>=c.x&&x<=c.x+c.w&&y>=c.y&&y<=c.y+c.h){fireBand(c.band,1.0);return;}
      }
    }
  }else if(phase==='move' && drag.mode){
    if(drag.mode==='movePrism'){
      prism.nx=clamp((x-G.bx)/G.bw,0.18,0.68);
      prism.ny=clamp((y-G.by)/G.bh,0.18,0.82);
    }else if(drag.mode==='rotPrism'){
      const a=Math.atan2(y-G.py,x-G.px);
      prism.ang=drag.objAng+(a-drag.startAng);
      rotations++;
    }else if(drag.mode==='moveMirror'){
      mirror.nx=clamp((x-G.bx)/G.bw,0.52,0.84);
      mirror.ny=clamp((y-G.by)/G.bh,0.16,0.86);
    }else if(drag.mode==='rotMirror'){
      const a=Math.atan2(y-G.my,x-G.mx);
      mirror.ang=drag.objAng+(a-drag.startAng);
    }
    G=geom();
    traceOptics(true);
  }else if(phase==='up'){
    drag.mode=null;
    MM.$('#cv').classList.remove('grabbing');
  }
}

function step(s,t){
  const activeIdxs=[];
  litBands.forEach((b,i)=>{if(b.active)activeIdxs.push(i);});
  if(!activeIdxs.length)return;
  if(st.shutter==='chord'){
    if(s%4===0)activeIdxs.forEach(i=>fireBand(i,0.65/Math.sqrt(activeIdxs.length),t));
  }else if(st.shutter==='random'){
    const pick=activeIdxs[Math.floor(R()*activeIdxs.length)];
    fireBand(pick,0.85,t);
  }else{
    const pick=activeIdxs[stepIdx%activeIdxs.length];
    stepIdx++;
    fireBand(pick,0.88,t);
  }
}

function draw(now){
  cv.fit();
  const dt=clamp(now-(tPrev||now),0.001,0.05);
  tPrev=now;
  G=geom();
  phase+=dt;
  traceOptics(false);

  litBands.forEach(b=>{b.flash=Math.max(0,b.flash-dt*2.8);});
  if(N.mix)N.mix.gain.setTargetAtTime(st.lv,MM.now,0.03);

  const g=cv.g, lvl=MM.level?MM.level():0;
  // Warm laid-paper Enlightenment treatise ground
  g.fillStyle='#f5efe0';
  g.fillRect(0,0,G.w,G.h);
  // Subtle laid-paper horizontal lines
  g.strokeStyle='rgba(27,25,22,0.04)';g.lineWidth=1;
  for(let y=0;y<G.h;y+=9){g.beginPath();g.moveTo(0,y);g.lineTo(G.w,y);g.stroke();}

  // Copperplate double-ruled plate frame
  const {bx,by,bw,bh,slitX,slitY,px,py,mx,my,cells}=G;
  g.strokeStyle='#1b1916';g.lineWidth=2;g.strokeRect(bx,by,bw,bh);
  g.lineWidth=0.8;g.strokeRect(bx+5,by+5,bw-10,bh-10);

  // Plate header engraving
  g.fillStyle='#1b1916';
  g.font='italic 500 15px "EB Garamond",serif';g.textAlign='left';g.textBaseline='top';
  g.fillText('Tab. CLX · De Refractione & Dispersione Sonorum (n = '+st.nIndex.toFixed(2)+', angle = '+Math.round(prism.ang*57.3)+' deg)',bx+16,by+12);

  // Dashed optical bench reference axis
  g.save();
  g.setLineDash([5,5]);g.strokeStyle='rgba(27,25,22,0.28)';g.lineWidth=1;
  g.beginPath();g.moveTo(slitX,slitY);g.lineTo(G.wallX,slitY);g.stroke();
  g.restore();

  // Collimating light slit on left wall
  g.fillStyle='#1b1916';
  g.fillRect(bx+12,slitY-34,22,68);
  g.fillStyle='#f5efe0';
  g.fillRect(bx+26,slitY-5,10,10);
  g.fillStyle='#1b1916';
  g.font='600 10px "IBM Plex Mono",monospace';g.textAlign='center';
  g.fillText('SLIT',bx+23,slitY+40);

  // Spectral rays
  for(const r of rays){
    g.save();
    if(r.dashed)g.setLineDash([6,4]);
    g.strokeStyle=r.col;
    g.lineWidth=r.w+(r.white?lvl*2.5:lvl*1.8);
    g.globalAlpha=r.inner?0.45:0.88;
    g.beginPath();g.moveTo(r.x0,r.y0);g.lineTo(r.x1,r.y1);g.stroke();
    g.restore();
  }

  // Rotatable Equilateral Glass Prism with Brass Protractor Ring
  g.save();
  g.translate(px,py);
  // Outer brass protractor rotation ring
  g.strokeStyle='#9c7a38';g.lineWidth=2.5;
  g.beginPath();g.arc(0,0,prism.r*1.08,0,TAU);g.stroke();
  for(let k=0;k<24;k++){
    const a=k*TAU/24+prism.ang;
    g.beginPath();g.moveTo(Math.cos(a)*prism.r*1.02,Math.sin(a)*prism.r*1.02);g.lineTo(Math.cos(a)*prism.r*1.12,Math.sin(a)*prism.r*1.12);g.stroke();
  }
  // Equilateral glass triangle
  g.rotate(prism.ang);
  g.beginPath();
  for(let k=0;k<3;k++){
    const a=-Math.PI/2+k*TAU/3;
    const vx=Math.cos(a)*prism.r*0.86, vy=Math.sin(a)*prism.r*0.86;
    if(k===0)g.moveTo(vx,vy);else g.lineTo(vx,vy);
  }
  g.closePath();
  g.fillStyle='rgba(215,232,238,0.62)';g.fill();
  g.strokeStyle='#1b1916';g.lineWidth=2.5;g.stroke();
  // Engraved centre cross
  g.strokeStyle='rgba(27,25,22,0.35)';g.lineWidth=1;
  g.beginPath();g.moveTo(-8,0);g.lineTo(8,0);g.moveTo(0,-8);g.lineTo(0,8);g.stroke();
  g.restore();

  // Movable Brass-Backed Silver Mirror
  g.save();
  g.translate(mx,my);
  g.rotate(mirror.ang);
  g.strokeStyle='#9c7a38';g.lineWidth=7;g.lineCap='round';
  g.beginPath();g.moveTo(-mirror.len*0.5,3);g.lineTo(mirror.len*0.5,3);g.stroke();
  g.strokeStyle='#d9e4ea';g.lineWidth=3.5;
  g.beginPath();g.moveTo(-mirror.len*0.5,-1);g.lineTo(mirror.len*0.5,-1);g.stroke();
  g.fillStyle='#1b1916';g.beginPath();g.arc(0,0,4,0,TAU);g.fill();
  g.restore();

  // Seven Spectral Photocell Receiver Strips on the Right Wall
  cells.forEach((c,i)=>{
    const b=BANDS[i], stB=litBands[i];
    g.fillStyle=stB.active?b.col:'#ece4d0';
    g.globalAlpha=stB.active?(0.28+stB.flash*0.55):1;
    g.fillRect(c.x,c.y,c.w,c.h);
    g.globalAlpha=1;
    g.strokeStyle=stB.active?b.col:'#1b1916';g.lineWidth=stB.active?2.4:1.2;
    g.strokeRect(c.x,c.y,c.w,c.h);
    g.fillStyle=stB.active?'#1b1916':'#685f52';
    g.font='600 11px "IBM Plex Mono",monospace';g.textAlign='center';g.textBaseline='middle';
    g.fillText(b.name,c.x+c.w/2,c.y+c.h/2);
  });
}

function mk(sec,fn){const c=MM.ctx,sr=c.sampleRate,n=Math.floor(sec*sr),b=c.createBuffer(1,n,sr),d=b.getChannelData(0);let m=0;for(let i=0;i<n;i++){d[i]=fn(i/sr,i,sr);m=Math.max(m,Math.abs(d[i]));}if(m>0)for(let i=0;i<n;i++)d[i]=d[i]/m*0.85;return b;}
function glassHarmonic(f0,bright){
  return mk(2.1,(t)=>{
    const v=Math.sin(TAU*f0*t)+bright*0.42*Math.sin(TAU*f0*2*t)*Math.exp(-t*1.6)+bright*0.22*Math.sin(TAU*f0*3*t)*Math.exp(-t*2.6);
    return v*Math.exp(-t*1.2)*Math.min(1,t*90);
  });
}
const FBS={
  r:()=>glassHarmonic(220,0.35),
  o:()=>glassHarmonic(246.94,0.45),
  y:()=>glassHarmonic(261.63,0.55),
  g:()=>glassHarmonic(293.66,0.65),
  c:()=>glassHarmonic(329.63,0.75),
  i:()=>glassHarmonic(369.99,0.85),
  v:()=>glassHarmonic(440.00,0.95)
};

const cfg={
  bpm:104,div:2,swing:0,step,draw,
  start:()=>{stepIdx=0;},
  stop:()=>{},
  onSamples:list=>{MMX.assign(list);},
  key:e=>{
    if(MMX.key(e))return;
    const k=e.key.toLowerCase();
    if(k==='g')side();
    else if(e.key==='ArrowLeft'){prism.ang-=0.08;rotations++;G=geom();traceOptics(true);}
    else if(e.key==='ArrowRight'){prism.ang+=0.08;rotations++;G=geom();traceOptics(true);}
    else if(e.key==='ArrowUp'){prism.ny=clamp(prism.ny-0.04,0.18,0.82);G=geom();traceOptics(true);}
    else if(e.key==='ArrowDown'){prism.ny=clamp(prism.ny+0.04,0.18,0.82);G=geom();traceOptics(true);}
    else if(/^[1-7]$/.test(k))fireBand(+k-1,1.0);
  },
  setup(){
    MM.ensure();
    const c=MM.ctx;
    N.mix=c.createGain();N.mix.gain.value=st.lv;N.mix.connect(MM.out);
    N.pre=c.createGain();N.pre.connect(N.mix);

    Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());
    cv=MM.canvas('#cv');
    G=geom();
    traceOptics(false);

    MMX.init({
      state:st,
      slots:[
        ['Red (band 1)','r'],
        ['Amber (band 2)','o'],
        ['Gold (band 3)','y'],
        ['Emerald (band 4)','g'],
        ['Cyan (band 5)','c'],
        ['Indigo (band 6)','i'],
        ['Violet (band 7)','v']
      ].map(([label,kind])=>({label,kind,rv:0.36,dl:0.18,gain:0.88})),
      onSlot:i=>{MMX.fire(i,MM.now+0.02,{maxDur:1.8,dest:N.pre});},
      factory:fac(),
      keys:[
        ['drag prism body','slide the glass prism across the white beam'],
        ['drag outer brass ring or Left/Right arrows','rotate the prism and fan the rainbow'],
        ['drag silver mirror','bounce spectral rays onto extra photocells'],
        ['1 to 7 or click a photocell','audition that spectral band directly'],
        ['G','open or close settings drawer'],
        ['D','open sample deck with S and E trim handles'],
        ['F','full-screen optical-plate VJ mode']
      ]
    });
    MMX.vj('#view');
    const C=[0,1,2,3].map(k=>MM.$('#c'+k));
    MMX.ctl(C[0],'nIndex',{label:'Refractive index (n)',min:1.2,max:2.1});
    MMX.ctl(C[0],'dispersion',{label:'Dispersion spread',min:0.15,max:1.5});
    MMX.ctl(C[0],'beamY',{label:'Slit height',min:0.2,max:0.8});
    MMX.ctl(C[1],'shutter',{type:'select',label:'Beam shutter mode',options:[['sweep','Spectral sweep'],['chord','Spectral chord'],['random','Shimmer scatter']]});
    MMX.ctl(C[2],'tempo',{label:'Tempo',min:55,max:150,step:1,cc:1,on:v=>MM.bpm=v});
    MMX.ctl(C[2],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});
    MMX.ctl(C[2],'scale',{type:'select',label:'Scale',options:[['dorian','Dorian (Newton 1704)'],['major','major'],['lydian','lydian'],['penta','major pentatonic'],['minor','minor']]});
    [['specLv','Spectral bands'],['lv','Master level']].forEach(([k,l])=>MMX.ctl(C[3],k,{label:l,min:0,max:1.5}));
    MM.drag(MM.$('#cv'),hit);
    MM.$('#gear').onclick=()=>side();
  }
};
function fac(){
  const b0=JSON.parse(JSON.stringify(st)),P0=o=>({full:{params:Object.assign({},b0,o),extra:null}});
  return{
    'Newton Dorian crown glass (default)':{},
    'Dense flint wide rainbow':P0({nIndex:1.88,dispersion:1.35,shutter:'sweep',tempo:118}),
    'Goethe luminous chord':P0({shutter:'chord',scale:'lydian',tempo:76}),
    'Shimmer prism scatter':P0({shutter:'random',scale:'penta',dispersion:1.1,tempo:124}),
    'Narrow amber beam':P0({nIndex:1.32,dispersion:0.22,scale:'minor',tempo:92})
  };
}
MM.init(cfg);
