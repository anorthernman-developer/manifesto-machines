/*META
{"title": "Condensation Glass", "deep": true, "category": "generative systems", "date": "2026-12-23",
"interaction": "Wiping mist off a foggy Victorian greenhouse window and letting water droplets coalesce and run down: drag across the misted glass pane to wipe clear streaks that reveal warm harmonic swells underneath and gather moisture into beads along the trail, or tap anywhere to condense a droplet. When two droplets touch they merge, grow heavy and slide down the pane under gravity, chiming pitched voices and field-recording swells whenever they cross the horizontal brass glazing bars. The window slowly re-fogs over time so the piece evolves like a garden; click the oblique prompt cards tucked into the wooden sill to shift the weather, or enable optional microphone breath fogging (with full mouse fallback).",
"interaction_family": "Wiping mist off foggy glass and coalescing droplets",
"kicker": "GENERATIVE SYSTEMS · STUDIO AS ECOSYSTEM & COALESCENCE: WIPE THE MIST, LET THE DROPLETS MERGE",
"bpm": 82,
"idea": "Ambient generative music works best when you cultivate conditions rather than dictate every note: you set humidity, gravity and decay, nudge the surface gently, and let small events merge into slower rhythms of their own. Condensation Glass turns a misted botanical conservatory window into a self-evolving sound garden where wiping fog, coalescing beads and sliding trails generate overlapping, unequal ambient phrases.",
"controls": "7 slots (two glass chime harmonics, botanical pad swell, soft rain/mist texture, low greenhouse drone, water-drop pluck and warm wooden sill resonance); fog rate (re-misting speed), droplet gravity, coalescence threshold, auto-condense rate; glass shimmer, pad density; tempo, key and scale; levels; optional microphone breath-to-fog sensor with mouse fallback; oblique prompt cards; full-screen conservatory VJ view.",
"how": "The canvas is a misted Victorian glasshouse window divided by three horizontal brass glazing bars (mullions). Drag your pointer across the fog to wipe clear streaks: wiping opens a warm harmonic swell and collects mist into glistening beads along your path. Tap anywhere to condense a fresh bead. Whenever two droplets touch, they merge into a heavier bead; once a bead passes the critical weight, gravity pulls it down the glass. Every time a sliding bead crosses one of the brass glazing bars, it chimes a pitched voice from your slots (higher bars sound brighter chimes; lower bars sound deeper swells and drone notes). Over time the glass gently re-fogs, dimming the open harmonic wash until you wipe again. Click any of the three oblique prompt cards along the mahogany sill to nudge the ecosystem (such as opening the roof vent or misting heavily), or click BREATH MIC (optional, stays local in the browser) to fog the glass by blowing into your microphone. Settings (G) adjust weather and harmony; the deck (D) holds your sounds with the S and E trim handles; F is full-screen mode.",
"play": "Condensation on glass is a natural generative system: tiny invisible droplets grow silently until surface tension gives way to gravity, creating unpredictable cascades and long silences. Wiping a window and watching beads merge lets you tend an ambient piece with a single human gesture.",
"fonts": "family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=IBM+Plex+Mono:wght@400;600",
"manifesto": {"name": "Generative ambient systems: droplet coalescence, unequal decay rates, oblique prompt cards and studio-as-ecosystem tending", "short": "Droplet coalescence & glasshouse tending", "author": "Inspired by 1970s generative ambient studio practice, tape-loop polylooping and oblique strategy prompt cards", "year": "1970s onwards", "where": "London and international ambient studios",
"ideas": ["In our words: gardening a musical system means tuning its environment (humidity, weight, decay) rather than scripting every note in advance.", "In our words: coalescence turns many small, quiet events into occasional large, resonant ones, producing natural pacing between sparse stillness and lush cascades.", "In our words: ambient music should reward both attentive listening and peripheral drifting, shifting slowly even when the player steps back.", "In our words: oblique prompt cards interrupt habit by suggesting a single lateral change to the room's weather or balance.", "In our words: the contrast between a fogged surface (muffled low-pass) and a wiped clear window (open harmonic bloom) gives a physical feeling to timbre."],
"quotes": [],
"system": "A coarse 44 by 26 fog-density grid tracks mist across the glass pane. Dragging clears fog cells along the stroke, modulating a warm ambient filter cutoff and spawning water beads along the stroke edges. Beads accumulate moisture from surrounding fog and merge when their radii overlap (conserving area). Once mass exceeds the gravity threshold, a bead accelerates downward, shedding micro-trail beads and triggering a pitched sample via MMX.fire each time it crosses one of three horizontal brass mullions (each mullion maps to a different octave and slot group). Three clickable oblique prompt cards on the sill apply gentle generative transformations."},
"design": {"name": "Victorian botanical glasshouse catalogue and pressed-glass plate: sage-verdigris ironwork, misty opal cream, deep conservatory pine green, warm brass glazing rules, hairline serif display headings and numbered plate engravings (19th-century conservatory trade catalogues)", "short": "Victorian glasshouse catalogue",
"hallmarks": ["Deep conservatory pine green and verdigris ironwork framing misty opal-cream glass", "Hairline transitional serif headings (Cormorant Garamond) with Roman plate numbers", "Warm brass glazing mullions and fine engraved botanical border rules", "Tactile contrast between frosted condensation fog and clear emerald light behind the pane"],
"works": ["Joseph Paxton's Great Stove and Crystal Palace conservatory plates (1840s to 1851)", "Royal Botanic Gardens Kew Palm House architectural engravings (1848)", "Messenger & Co. Victorian Horticultural Buildings trade catalogues (1880s)"]},
"try": ["Load a field recording of rain or greenhouse birds into slot 3 and a soft piano or voice sustain into slot 2 (trimmed cleanly with the S and E handles), then wipe slow diagonal streaks and let the coalescing droplets accompany your recording.", "Turn fog rate up and press PLAY, then stop touching the mouse for two minutes and listen to the window fog over, condense beads and play itself like a generative tape installation.", "Click the oblique prompt cards along the mahogany sill whenever the texture settles into a comfort zone, letting each card reshape humidity, gravity and harmonic density."]}
*/
/*CSS
:root{--bg:#16241e;--fg:#1b2a24;--acc:#3d6b59;--bar-bg:#1b2a24;--bar-fg:#e8ece6;--bar-font:'IBM Plex Mono',monospace;--learn-font:'IBM Plex Mono',monospace;--learn-bg:#e8ece6;--deck-bg:#e8ece6;--deck-fg:#1b2a24}
#view{position:absolute;inset:0;overflow:hidden;background:#16241e}#cv{position:absolute;inset:0;width:100%;height:100%;cursor:crosshair;touch-action:none}
#hint{position:absolute;left:50%;top:14px;transform:translateX(-50%);background:#e8ece6;color:#1b2a24;font:600 12px 'IBM Plex Mono',monospace;letter-spacing:.02em;padding:5px 14px;border:1.5px solid #1b2a24;box-shadow:3px 3px 0 rgba(27,42,36,0.4);pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear{position:absolute;left:16px;top:14px;z-index:21;font:600 12px 'IBM Plex Mono',monospace;letter-spacing:.08em;background:#1b2a24;color:#e8ece6;border:1.5px solid #b8924a;padding:4px 12px;cursor:pointer}
#side{position:absolute;left:0;top:0;bottom:0;width:336px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:54px 14px 16px;background:#e8ece6;border-right:1.5px solid #1b2a24;font:12px 'IBM Plex Mono',monospace;color:#1b2a24}#side.open{transform:none}
#side h3{font:700 18px 'Cormorant Garamond',serif;letter-spacing:.04em;color:#3d6b59;margin:14px 0 6px;border-bottom:1px solid #1b2a24;padding-bottom:2px}
#side .mmx-ctl{grid-template-columns:136px 1fr 44px;font:11px 'IBM Plex Mono',monospace}#side .mmx-ctl select{grid-column:2/4;min-width:0}
#mm-learn-dlg h2{font:700 30px/1.15 'Cormorant Garamond',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:62px;bottom:auto;left:auto;right:24px;transform:none}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Condensation Glass: a misted Victorian glasshouse window. Drag across the glass to wipe clear streaks and spawn droplets that merge and chime as they cross brass glazing bars, or click oblique prompt cards along the wooden sill"></canvas>
<div id="hint">Drag across the foggy glass to wipe mist &amp; gather droplets · Tap to condense a bead</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><h3>the glasshouse weather</h3><div id="c0"></div><h3>harmony &amp; evolution</h3><div id="c1"></div><h3>tempo, key, scale</h3><div id="c2"></div><h3>levels</h3><div id="c3"></div></div>
*/
const TAU=Math.PI*2,R=Math.random,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const st=MMX.bind({fogRate:0.42,gravity:0.85,coalesce:0.75,autoCondense:0.55,shimmer:0.65,density:0.6,tempo:82,key:0,scale:'penta',chimeLv:0.95,padLv:0.8,mistLv:0.55,droneLv:0.65,lv:0.95});

const GW=44, GH=26;
const fog=new Float32Array(GW*GH);
let cv,G={},N={},tPrev=0,hintGone=false,phase=0;
let drops=[];
let ripples=[];
let wipes=0, chimes=0, merges=0, clearRatio=0.2;
let mic={on:false,stream:null,an:null,buf:null,lvl:0};
let ptr={down:false,lx:0,ly:0};

const PROMPTS=[
  {title:'OPEN THE ROOF VENT',sub:'Clear upper mist & brighten chimes',fn:()=>{for(let y=0;y<GH/2;y++)for(let x=0;x<GW;x++)fog[y*GW+x]*=0.25;st.shimmer=clamp(st.shimmer+0.2,0.2,1);firePad(4,0.85);}},
  {title:'MIST THE FERNS',sub:'Re-fog glass & spawn seven beads',fn:()=>{for(let i=0;i<fog.length;i++)fog[i]=clamp(fog[i]+0.38,0,1);for(let k=0;k<7;k++)spawnDrop(G.px+R()*G.pw,G.py+R()*G.ph*0.5,6+R()*5);fireMist(0.8);}},
  {title:'HEAVY DEW',sub:'Merge nearby beads into a cascade',fn:()=>{drops.forEach(d=>{d.r=Math.min(18,d.r*1.32);d.vy+=18;});spawnDrop(G.px+G.pw*0.35,G.py+40,12);spawnDrop(G.px+G.pw*0.65,G.py+55,12);fireDrone(0,0.9);}}
];
const cardFlash=[0,0,0];

function hideHint(){if(!hintGone){hintGone=true;const e=MM.$('#hint');if(e)e.classList.add('gone');}}
function side(on){const e=MM.$('#side');if(e)e.classList.toggle('open',on);}

function geom(){
  const w=cv.w||1200,h=cv.h||700,vj=MMX.vjOn;
  const top=vj?16:64, sillH=vj?0:82, pad=vj?16:26;
  const px=pad, py=top+8, pw=w-pad*2, ph=Math.max(240,h-py-sillH-16);
  const bars=[py+ph*0.28, py+ph*0.56, py+ph*0.82];
  const mullions=[px+pw*0.333, px+pw*0.666];
  const sillY=py+ph+10;
  const cardW=Math.min(280,(pw-160)/3);
  const cards=PROMPTS.map((_,i)=>({x:px+i*(cardW+14),y:sillY+8,w:cardW,h:sillH-22}));
  const micBtn={x:px+pw-132,y:sillY+8,w:132,h:sillH-22};
  return {w,h,px,py,pw,ph,bars,mullions,sillY,sillH,cards,micBtn};
}

function degToSemis(d){
  const root=60+st.key;
  return MM.deg(d,st.scale,root)-MM.deg(0,st.scale,root);
}

function fireChime(barIdx,xNorm,mass,t=MM.now+0.005){
  MM.ensure();
  const deg=Math.floor(xNorm*9)+(barIdx===0?5:barIdx===1?2:-3);
  const slot=barIdx===0?0:barIdx===1?1:5;
  const gMul=(barIdx===2?st.chimeLv*0.85:st.chimeLv)*clamp(0.45+mass*0.04,0.4,1.15);
  MMX.fire(slot,t,{pos:clamp(xNorm*0.4,0,0.6),semis:degToSemis(deg),maxDur:1.9,gain:gMul,dest:N.pre,fadeIn:0.008,fadeOut:0.25});
  chimes++;
}
function firePad(deg,gainMul=0.75,t=MM.now+0.006){
  MM.ensure();
  MMX.fire(2,t,{pos:0,semis:degToSemis(deg),maxDur:3.2,gain:st.padLv*gainMul,dest:N.pre,fadeIn:0.08,fadeOut:0.4});
}
function fireMist(gainMul=0.65,t=MM.now+0.005){
  MM.ensure();
  MMX.fire(3,t,{pos:R()*0.3,semis:0,maxDur:1.6,gain:st.mistLv*gainMul,dest:N.pre,fadeIn:0.04,fadeOut:0.3});
}
function fireDrone(deg,gainMul=0.75,t=MM.now+0.005){
  MM.ensure();
  MMX.fire(4,t,{pos:0,semis:degToSemis(deg)-12,maxDur:3.8,gain:st.droneLv*gainMul,dest:N.pre,fadeIn:0.12,fadeOut:0.5});
}

function spawnDrop(x,y,r=5.5){
  if(drops.length>42)drops.shift();
  const lastBar=G.bars?(G.bars.findIndex(by=>y<by)===-1?3:G.bars.findIndex(by=>y<by)):0;
  drops.push({x:clamp(x,G.px+10,G.px+G.pw-10),y:clamp(y,G.py+10,G.py+G.ph-10),r,vy:0,lastBar,trail:[],flash:0.7});
}

function wipeLine(x0,y0,x1,y1){
  const dist=Math.hypot(x1-x0,y1-y0), steps=Math.max(1,Math.ceil(dist/8));
  let cleared=0;
  for(let s=0;s<=steps;s++){
    const x=x0+(x1-x0)*(s/steps), y=y0+(y1-y0)*(s/steps);
    const gx=Math.floor((x-G.px)/G.pw*GW), gy=Math.floor((y-G.py)/G.ph*GH);
    for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){
      const ix=gx+dx, iy=gy+dy;
      if(ix>=0&&ix<GW&&iy>=0&&iy<GH){
        const d2=dx*dx+dy*dy;
        if(d2<=5){
          const prev=fog[iy*GW+ix];
          fog[iy*GW+ix]=Math.max(0,prev-(0.55-d2*0.08));
          cleared+=prev-fog[iy*GW+ix];
        }
      }
    }
  }
  if(cleared>0.25){
    wipes++;
    if(R()<0.42)spawnDrop(x1+(R()-0.5)*18,y1+(R()-0.5)*18,5.5+R()*3.5);
    if(wipes%3===1){
      const xn=clamp((x1-G.px)/G.pw,0,1);
      firePad(Math.floor(xn*7),0.72);
      ripples.push({x:x1,y:y1,r:10,a:0.8,col:'#b8924a'});
    }
  }
}

async function toggleMic(){
  if(mic.on){
    mic.on=false;
    if(mic.stream)mic.stream.getTracks().forEach(t=>t.stop());
    mic.stream=null;mic.an=null;
    MM.toast('Breath mic off (mouse active)');
    return;
  }
  try{
    MM.ensure();
    const s=await navigator.mediaDevices.getUserMedia({audio:true});
    const src=MM.ctx.createMediaStreamSource(s);
    const an=MM.ctx.createAnalyser();an.fftSize=512;
    src.connect(an);
    mic={on:true,stream:s,an,buf:new Float32Array(512),lvl:0};
    MM.toast('Breath mic active: blow softly to fog the glass');
  }catch(e){
    MM.toast('Mic unavailable: use mouse to wipe & tap');
  }
}

function ptInRect(x,y,r){return x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;}

function hit(x,y,phase){
  MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
  if(phase==='down'){
    hideHint();
    if(!MMX.vjOn){
      for(let i=0;i<G.cards.length;i++){
        if(ptInRect(x,y,G.cards[i])){
          PROMPTS[i].fn();cardFlash[i]=1;
          MM.toast(PROMPTS[i].title);
          return;
        }
      }
      if(ptInRect(x,y,G.micBtn)){toggleMic();return;}
    }
    if(x>=G.px&&x<=G.px+G.pw&&y>=G.py&&y<=G.py+G.ph){
      ptr.down=true;ptr.lx=x;ptr.ly=y;
      spawnDrop(x,y,7.5+R()*3);
      wipeLine(x,y,x+2,y+2);
      const xn=clamp((x-G.px)/G.pw,0,1);
      fireChime(y<G.bars[0]?0:y<G.bars[1]?1:2,xn,9);
      ripples.push({x,y,r:8,a:0.9,col:'#e8ece6'});
    }
  }else if(phase==='move'&&ptr.down){
    if(x>=G.px&&x<=G.px+G.pw&&y>=G.py&&y<=G.py+G.ph){
      wipeLine(ptr.lx,ptr.ly,x,y);
      ptr.lx=x;ptr.ly=y;
    }
  }else if(phase==='up'){
    ptr.down=false;
  }
}

let stepCount=0;
function step(s,t){
  stepCount++;
  if(stepCount%4===0 && R()<st.autoCondense*0.65){
    spawnDrop(G.px+24+R()*(G.pw-48), G.py+18+R()*G.ph*0.42, 5.8+R()*4.2);
  }
  if(stepCount%16===0){
    fireDrone(stepCount%32===0?0:4, 0.72, t);
  }
  if(stepCount%8===4 && R()<st.density*0.7){
    firePad(Math.floor(R()*6), 0.55+clearRatio*0.35, t);
  }
}

function draw(now){
  cv.fit();
  const dt=clamp(now-(tPrev||now),0.001,0.05);
  tPrev=now;
  G=geom();
  phase+=dt;

  if(mic.on&&mic.an){
    mic.an.getFloatTimeDomainData(mic.buf);
    let rms=0;for(let i=0;i<mic.buf.length;i++)rms+=mic.buf[i]*mic.buf[i];
    mic.lvl=Math.sqrt(rms/mic.buf.length);
    if(mic.lvl>0.03){
      const add=mic.lvl*0.9*dt;
      for(let i=0;i<fog.length;i++)fog[i]=clamp(fog[i]+add,0,1);
    }
  }

  let sumFog=0;
  const regrow=st.fogRate*0.035*dt;
  for(let i=0;i<fog.length;i++){
    fog[i]=clamp(fog[i]+regrow,0,0.92);
    sumFog+=fog[i];
  }
  clearRatio=1-sumFog/fog.length;

  if(N.lp){
    const targetF=900+clearRatio*5400+st.shimmer*2600;
    N.lp.frequency.setTargetAtTime(clamp(targetF,600,14000),MM.now,0.08);
    N.mix.gain.setTargetAtTime(st.lv,MM.now,0.03);
  }

  const critR=11.2-st.coalesce*4.0;
  for(let i=0;i<drops.length;i++){
    const d=drops[i];
    d.flash=Math.max(0,d.flash-dt*2.4);
    const gx=clamp(Math.floor((d.x-G.px)/G.pw*GW),0,GW-1);
    const gy=clamp(Math.floor((d.y-G.py)/G.ph*GH),0,GH-1);
    const localFog=fog[gy*GW+gx];
    if(localFog>0.25 && d.r<13){
      d.r+=localFog*0.22*dt*st.autoCondense;
    }
    if(d.r>=critR){
      d.vy=Math.min(180,d.vy+(28+d.r*5.5)*st.gravity*dt);
      const prevY=d.y;
      d.y+=d.vy*dt;
      d.x+=Math.sin(phase*3+i)*8*dt;
      fog[gy*GW+gx]=Math.max(0,fog[gy*GW+gx]-0.65*dt*5);
      d.trail.push({x:d.x,y:d.y,r:Math.max(1.5,d.r*0.28)});
      if(d.trail.length>14)d.trail.shift();
      for(let b=0;b<G.bars.length;b++){
        if(prevY<G.bars[b] && d.y>=G.bars[b]){
          const xn=clamp((d.x-G.px)/G.pw,0,1);
          fireChime(b,xn,d.r);
          d.flash=1;
          ripples.push({x:d.x,y:G.bars[b],r:6,a:0.9,col:'#e8ece6'});
        }
      }
    }
  }
  for(let i=0;i<drops.length;i++){
    for(let j=i+1;j<drops.length;j++){
      const a=drops[i], b=drops[j];
      const dist=Math.hypot(a.x-b.x,a.y-b.y);
      if(dist<(a.r+b.r)*0.95){
        a.r=Math.min(20,Math.hypot(a.r,b.r));
        a.vy=Math.max(a.vy,b.vy)+14;
        a.flash=1;
        merges++;
        const xn=clamp((a.x-G.px)/G.pw,0,1);
        fireChime(1,xn,a.r);
        ripples.push({x:a.x,y:a.y,r:a.r,a:0.85,col:'#b8924a'});
        drops.splice(j,1);j--;
      }
    }
  }
  drops=drops.filter(d=>{
    if(d.y>=G.py+G.ph-6){
      const xn=clamp((d.x-G.px)/G.pw,0,1);
      MMX.fire(6,MM.now+0.005,{pos:0,semis:degToSemis(Math.floor(xn*5))-12,maxDur:0.7,gain:st.droneLv*0.55,dest:N.pre});
      return false;
    }
    return true;
  });

  ripples.forEach(rp=>{rp.r+=dt*95;rp.a-=dt*1.3;});
  ripples=ripples.filter(rp=>rp.a>0.02);
  for(let i=0;i<3;i++)cardFlash[i]=Math.max(0,cardFlash[i]-dt*2.2);

  const g=cv.g, lvl=MM.level?MM.level():0, vj=MMX.vjOn;
  g.fillStyle='#16241e';
  g.fillRect(0,0,G.w,G.h);

  const bg=g.createLinearGradient(G.px,G.py,G.px,G.py+G.ph);
  bg.addColorStop(0,'#27493c');
  bg.addColorStop(0.55,'#1d382e');
  bg.addColorStop(1,'#142720');
  g.fillStyle=bg;
  g.fillRect(G.px,G.py,G.pw,G.ph);

  g.save();
  g.beginPath();g.rect(G.px,G.py,G.pw,G.ph);g.clip();
  const sun=g.createRadialGradient(G.px+G.pw*0.28,G.py+G.ph*0.18,20,G.px+G.pw*0.35,G.py+G.ph*0.25,G.pw*0.6);
  sun.addColorStop(0,'rgba(232,216,162,'+(0.28+lvl*0.25).toFixed(3)+')');
  sun.addColorStop(1,'rgba(232,216,162,0)');
  g.fillStyle=sun;g.fillRect(G.px,G.py,G.pw,G.ph);

  g.strokeStyle='rgba(184,146,74,0.18)';g.lineWidth=1.5;
  for(let k=0;k<5;k++){
    const lx=G.px+G.pw*(0.12+k*0.2), ly=G.py+G.ph;
    g.beginPath();g.moveTo(lx,ly);g.quadraticCurveTo(lx+(k%2?35:-35),ly-G.ph*0.45,lx+(k%2?70:-60),ly-G.ph*0.72);g.stroke();
  }

  const cw=G.pw/GW, ch=G.ph/GH;
  for(let y=0;y<GH;y++){
    for(let x=0;x<GW;x++){
      const f=fog[y*GW+x];
      if(f>0.03){
        g.fillStyle='rgba(232,236,230,'+(f*0.76).toFixed(3)+')';
        g.fillRect(G.px+x*cw-0.5,G.py+y*ch-0.5,cw+1.5,ch+1.5);
      }
    }
  }

  g.strokeStyle='#1b2a24';g.lineWidth=6;
  for(const mx of G.mullions){
    g.beginPath();g.moveTo(mx,G.py);g.lineTo(mx,G.py+G.ph);g.stroke();
  }
  const barLabels=['I · HIGH CHIME','II · MID HARMONIC','III · DEEP SWELL'];
  G.bars.forEach((by,idx)=>{
    g.strokeStyle='#b8924a';g.lineWidth=3.5;
    g.beginPath();g.moveTo(G.px,by);g.lineTo(G.px+G.pw,by);g.stroke();
    g.strokeStyle='#1b2a24';g.lineWidth=1;
    g.beginPath();g.moveTo(G.px,by+2.5);g.lineTo(G.px+G.pw,by+2.5);g.stroke();
    g.fillStyle='rgba(232,236,230,0.85)';
    g.font='600 10px "IBM Plex Mono",monospace';g.textAlign='right';g.textBaseline='bottom';
    g.fillText(barLabels[idx],G.px+G.pw-10,by-4);
  });

  for(const d of drops){
    for(const tr of d.trail){
      g.fillStyle='rgba(232,240,236,0.38)';
      g.beginPath();g.arc(tr.x,tr.y,tr.r,0,TAU);g.fill();
    }
    g.fillStyle='rgba(20,39,32,0.35)';
    g.beginPath();g.arc(d.x+1.5,d.y+2.5,d.r,0,TAU);g.fill();
    const dg=g.createRadialGradient(d.x-d.r*0.3,d.y-d.r*0.3,1,d.x,d.y,d.r);
    dg.addColorStop(0,'rgba(255,255,255,0.92)');
    dg.addColorStop(0.55,d.flash>0.1?'rgba(232,202,130,0.85)':'rgba(195,220,210,0.72)');
    dg.addColorStop(1,'rgba(45,85,70,0.75)');
    g.fillStyle=dg;
    g.beginPath();g.arc(d.x,d.y,d.r,0,TAU);g.fill();
    g.strokeStyle='rgba(255,255,255,0.65)';g.lineWidth=1;g.stroke();
  }

  for(const rp of ripples){
    g.strokeStyle=rp.col;g.globalAlpha=clamp(rp.a,0,1);g.lineWidth=1.8;
    g.beginPath();g.arc(rp.x,rp.y,rp.r,0,TAU);g.stroke();
    g.globalAlpha=1;
  }
  g.restore();

  g.strokeStyle='#b8924a';g.lineWidth=3;
  g.strokeRect(G.px,G.py,G.pw,G.ph);
  g.strokeStyle='#1b2a24';g.lineWidth=1.5;
  g.strokeRect(G.px+4,G.py+4,G.pw-8,G.ph-8);

  g.fillStyle='#1b2a24';
  g.fillRect(G.px+12,G.py+12,262,26);
  g.fillStyle='#e8ece6';
  g.font='italic 600 14px "Cormorant Garamond",serif';g.textAlign='left';g.textBaseline='middle';
  g.fillText('Plate CLVIII · Glasshouse Condensation ('+Math.round(clearRatio*100)+'% clear)',G.px+20,G.py+25);

  if(!vj){
    g.fillStyle='#2b2018';
    g.fillRect(0,G.sillY,G.w,G.sillH+16);
    g.strokeStyle='#b8924a';g.lineWidth=2;
    g.beginPath();g.moveTo(0,G.sillY);g.lineTo(G.w,G.sillY);g.stroke();

    G.cards.forEach((c,i)=>{
      g.fillStyle=cardFlash[i]>0.1?'#b8924a':'#e8ece6';
      g.fillRect(c.x,c.y,c.w,c.h);
      g.strokeStyle='#1b2a24';g.lineWidth=1.5;g.strokeRect(c.x,c.y,c.w,c.h);
      g.fillStyle='#1b2a24';
      g.font='700 13px "Cormorant Garamond",serif';g.textAlign='left';g.textBaseline='top';
      g.fillText(PROMPTS[i].title,c.x+10,c.y+7);
      g.fillStyle='#52665c';
      g.font='400 10px "IBM Plex Mono",monospace';
      g.fillText(PROMPTS[i].sub,c.x+10,c.y+28);
    });

    const mb=G.micBtn;
    g.fillStyle=mic.on?'#3d6b59':'#1b2a24';
    g.fillRect(mb.x,mb.y,mb.w,mb.h);
    g.strokeStyle='#b8924a';g.lineWidth=1.5;g.strokeRect(mb.x,mb.y,mb.w,mb.h);
    g.fillStyle='#e8ece6';
    g.font='600 11px "IBM Plex Mono",monospace';g.textAlign='center';g.textBaseline='middle';
    g.fillText(mic.on?'BREATH MIC: ON':'BREATH MIC',mb.x+mb.w/2,mb.y+mb.h*0.38);
    g.font='400 9px "IBM Plex Mono",monospace';
    g.fillText('(optional · local)',mb.x+mb.w/2,mb.y+mb.h*0.68);
  }
}

function mk(sec,fn){const c=MM.ctx,sr=c.sampleRate,n=Math.floor(sec*sr),b=c.createBuffer(1,n,sr),d=b.getChannelData(0);let m=0;for(let i=0;i<n;i++){d[i]=fn(i/sr,i,sr);m=Math.max(m,Math.abs(d[i]));}if(m>0)for(let i=0;i<n;i++)d[i]=d[i]/m*0.85;return b;}
const FBS={
  chime1:()=>mk(2.2,(t)=>(Math.sin(TAU*523.25*t)+0.45*Math.sin(TAU*1046.5*t)*Math.exp(-t*1.8)+0.25*Math.sin(TAU*1567.98*t)*Math.exp(-t*3.2))*Math.exp(-t*1.5)*Math.min(1,t*140)),
  chime2:()=>mk(2.4,(t)=>(Math.sin(TAU*392*t)+0.4*Math.sin(TAU*784*t)+0.2*Math.sin(TAU*1176*t)*Math.exp(-t*2.4))*Math.exp(-t*1.3)*Math.min(1,t*110)),
  pad:()=>mk(3.4,(t)=>{let v=0;[261.63,329.63,392.0,493.88].forEach((f,j)=>{v+=Math.sin(TAU*f*t*(1+0.002*Math.sin(TAU*0.5*t+j)))*(j?0.72:1);});return v*Math.sin(Math.PI*clamp(t/3.4,0,1))*0.85;}),
  mist:()=>{let lp=0;return mk(2.4,(t)=>{lp+=((R()*2-1)-lp)*0.11;return lp*Math.sin(Math.PI*clamp(t/2.4,0,1));});},
  drone:()=>mk(3.8,(t)=>(Math.sin(TAU*130.81*t)+0.45*Math.sin(TAU*196*t)+0.2*Math.sin(TAU*261.63*t))*Math.sin(Math.PI*clamp(t/3.8,0,1))),
  drop:()=>mk(0.65,(t)=>Math.sin(TAU*(310+520*(1-Math.exp(-t*18)))*t)*Math.exp(-t*6.5)*Math.min(1,t*200)),
  sill:()=>mk(0.9,(t)=>(Math.sin(TAU*164.8*t)+0.35*Math.sin(TAU*329.6*t))*Math.exp(-t*4.5)*Math.min(1,t*160))
};

const cfg={
  bpm:82,div:2,swing:0,step,draw,
  start:()=>{},
  stop:()=>{},
  onSamples:list=>{MMX.assign(list);},
  key:e=>{
    if(MMX.key(e))return;
    const k=e.key.toLowerCase();
    if(k==='g')side();
    else if(k==='1'||k==='2'||k==='3'){const i=+k-1;PROMPTS[i].fn();cardFlash[i]=1;MM.toast(PROMPTS[i].title);}
    else if(k==='w'){wipeLine(G.px+40,G.py+60,G.px+G.pw-40,G.py+G.ph-60);}
  },
  setup(){
    MM.ensure();
    const c=MM.ctx;
    N.mix=c.createGain();N.mix.gain.value=st.lv;N.mix.connect(MM.out);
    N.pre=c.createGain();
    N.lp=c.createBiquadFilter();N.lp.type='lowpass';N.lp.frequency.value=4200;N.lp.Q.value=0.7;
    N.pre.connect(N.lp);N.lp.connect(N.mix);

    Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());
    cv=MM.canvas('#cv');
    G=geom();
    for(let i=0;i<fog.length;i++)fog[i]=0.72+R()*0.15;
    for(let k=0;k<6;k++)spawnDrop(G.px+80+k*(G.pw-160)/5, G.py+40+R()*110, 6+R()*3);

    MMX.init({
      state:st,
      slots:[
        ['Glass chime high','chime1'],
        ['Glass chime mid','chime2'],
        ['Botanical pad','pad'],
        ['Mist / rain air','mist'],
        ['Greenhouse drone','drone'],
        ['Water droplet','drop'],
        ['Wooden sill tap','sill']
      ].map(([label,kind],i)=>({label,kind,rv:[0.42,0.4,0.48,0.36,0.44,0.3,0.22][i],dl:[0.26,0.24,0.22,0.14,0.18,0.2,0.1][i],gain:[0.9,0.9,0.8,0.6,0.75,0.85,0.65][i]})),
      onSlot:i=>{MMX.fire(i,MM.now+0.02,{maxDur:2.0,dest:N.pre});},
      factory:fac(),
      keys:[
        ['drag across glass','wipe clear streaks & gather mist into water beads'],
        ['tap glass','condense a fresh droplet at the cursor'],
        ['1, 2, 3 or click sill cards','apply an oblique weather prompt card'],
        ['W','sweep a diagonal wipe across the window'],
        ['G','open or close settings drawer'],
        ['D','open sample deck with S and E trim handles'],
        ['F','full-screen conservatory VJ mode']
      ]
    });
    MMX.vj('#view');
    const C=[0,1,2,3].map(k=>MM.$('#c'+k));
    MMX.ctl(C[0],'fogRate',{label:'Re-fogging rate',min:0,max:1.5});
    MMX.ctl(C[0],'gravity',{label:'Droplet gravity',min:0.2,max:2.0});
    MMX.ctl(C[0],'coalesce',{label:'Coalescence ease',min:0.1,max:1});
    MMX.ctl(C[0],'autoCondense',{label:'Auto-condense rate',min:0,max:1.5});
    MMX.ctl(C[1],'shimmer',{label:'Glass shimmer',min:0,max:1});
    MMX.ctl(C[1],'density',{label:'Pad density',min:0,max:1});
    MMX.ctl(C[2],'tempo',{label:'Tempo',min:45,max:120,step:1,cc:1,on:v=>MM.bpm=v});
    MMX.ctl(C[2],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});
    MMX.ctl(C[2],'scale',{type:'select',label:'Scale',options:[['penta','major pentatonic'],['minpent','minor pentatonic'],['major','major'],['dorian','dorian'],['lydian','lydian']]});
    [['chimeLv','Glass chimes'],['padLv','Botanical pad'],['mistLv','Mist / rain'],['droneLv','Greenhouse drone'],['lv','Master level']].forEach(([k,l])=>MMX.ctl(C[3],k,{label:l,min:0,max:1.5}));
    MM.drag(MM.$('#cv'),hit);
    MM.$('#gear').onclick=()=>side();
  }
};
function fac(){
  const b0=JSON.parse(JSON.stringify(st)),P0=o=>({full:{params:Object.assign({},b0,o),extra:null}});
  return{
    'Morning conservatory (default)':{},
    'Heavy storm cascade':P0({gravity:1.75,coalesce:0.95,autoCondense:1.25,scale:'dorian',tempo:96}),
    'Still frost, slow mist':P0({fogRate:1.1,gravity:0.35,autoCondense:0.25,scale:'lydian',tempo:58}),
    'Clear glass shimmer':P0({fogRate:0.1,shimmer:0.95,density:0.85,scale:'major',tempo:74}),
    'Deep night drone':P0({chimeLv:0.55,droneLv:1.15,padLv:1.05,scale:'minpent',tempo:64})
  };
}
MM.init(cfg);
