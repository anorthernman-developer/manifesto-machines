/*META
{"title": "Candle Pins", "deep": true, "category": "generative systems", "date": "2026-12-18",
"interaction": "Lighting candles and pushing pins into wax: six tall beeswax candles of unequal widths and burn rates stand in engraved brass saucers beneath Roman numerals I to VI. Click any wick (or drag across wicks like lighting a match) to light or snuff a flame. Click anywhere on a candle's wax body to push a brass pin into the wax, or drag an existing pin up and down to choose when it will fall; right-click or drag off to remove it. As a lit candle melts past a pin, the pin detaches, falls under gravity and clinks into the brass saucer below, triggering that candle's ambient voice with long reverb and delay tails. Sweep quickly across the flames to fan them brighter and faster, click a saucer (or press R) to redip its wax, and click the three oblique prompt cards along the bottom margin (C to deal new ones) to gently reshape the garden.",
"interaction_family": "Lighting candles and pushing pins into wax",
"kicker": "GENERATIVE SYSTEMS · CANDLE CLOCKS & UNEQUAL BURN-RATE POLYLOOPING",
"bpm": 72,
"idea": "Ancient Chinese and medieval candle clocks measured time by embedding weighted pins or metal balls into tall wax tapers: as the flame melted past each pin, it dropped into a brass tray with a clear chime. Combined with the ambient idea of the studio as a self-tending garden of unequal loops and oblique prompt cards, six candles of different widths become six independent timekeepers. Pushing pins into the wax writes a slow, drifting polyrhythm that unfolds by gravity and heat.",
"controls": "8 slots (six ambient candle voices: glass bell, bowed fifth, tape drone, plucked harp, wooden chime and soft pad, plus match/fan whisper and brass saucer resonance); burn speed, unequal burn spread, auto-dip melted candles, keep pins when redipped, pin gravity; pointer fan sensitivity, optional microphone blow to fan flames, voice sustain; tempo, key and scale; levels; a full-screen alchemical engraving VJ view.",
"how": "Six beeswax candles (I to VI) stand in engraved brass saucers. Click a wick, or drag across several wicks like striking a match, to light or snuff them. Click anywhere on a candle's wax column to push a brass pin into it (you hear a pitched pin-tap straight away), or drag any pin up and down to change when it will drop and what pitch it will sing. Right-click a pin or drag it away from the candle to remove it. When PLAY runs, lit candles melt down at unequal rates: each pin the flame passes falls under gravity into the saucer below, sounding that candle's voice (slots 1 to 6) and a brass clink (slot 8). Sweep the pointer rapidly across lit flames to fan them brighter and faster (or enable microphone blow in Settings). Click any saucer (or press R) to dip fresh wax back to full height. Click any of the three oblique studio prompt cards at the bottom to transform the garden, or press C to deal three new cards. Settings (G) hold wax, flame and tuning; the deck (D) holds your sounds with the S and E trim handles; F is the full-screen view.",
"play": "Pushing pins into melting wax makes time tangible and unhurried: you do not programme a strict grid, you set small traps for gravity and watch six unequal flames drift in and out of phase. Lighting, snuffing, fanning and redipping turn generative ambient music into quiet physical tending.",
"fonts": "family=Cinzel:wght@500;700&family=EB+Garamond:ital,wght@0,400;0,600;1,400",
"try": ["Load six contrasting sustained sounds of your own into slots 1 to 6 (a bowed glass, a hummed vowel, a distant bell, a guitar harmonic, a soft chime, a synth pad) and trim each with the S and E handles. Light all six candles, stagger three pins in each, and press PLAY to hear your samples bloom as unequal loops.", "Load a striking match or soft breath into slot 7 and a real metal bowl or coin tap into slot 8. Sweep across the flames to fan them into a faster flurry of falling pins, then snuff half the candles to let the garden settle.", "Keep AUTO-DIP on and click one of the oblique prompt cards at the bottom every couple of minutes (press C for fresh cards) to steer the piece without touching a single slider."],
"manifesto": {"name": "Candle clocks and studio-as-garden generative systems: unequal burn rates, gravity-triggered chimes and oblique prompt cards", "short": "Candle clocks & studio-as-garden polylooping", "author": "Inspired by ancient Chinese and medieval candle clocks, ambient generative tape systems and oblique studio prompt traditions", "year": "6th century onwards & 1970s ambient practice", "where": "East Asia, medieval Europe and contemporary ambient studios",
"ideas": ["In our words: a candle clock turns quiet material change into sound, marking time only when a weighted pin breaks free of the wax and strikes a resonant tray.", "In our words: six candles of unequal widths burn at unequal speeds, so even simple pin placements drift continuously into new polymetric combinations without repeating.", "In our words: tending a generative piece is closer to gardening than conducting; you light, snuff, fan, plant pins and step back to listen.", "In our words: oblique prompt cards break habit by suggesting one small, unexpected shift rather than a complete redesign.", "In our words: long reverb and delay tails let sparse acoustic drops overlap into shifting harmonic clouds."],
"quotes": [],
"system": "Six candles (I to VI) each have a wax height (0 to 1), an unequal burn-rate multiplier controlled by UNEQUAL BURN SPREAD, a lit state, a flame-fan energy value and an array of pins at normalised heights. While PLAY runs (or when fanned), each lit candle's wax melts down smoothly; whenever wax height crosses a pin's height, the pin detaches into a gravity simulation and falls to the brass saucer below. Impact triggers that candle's slot (slots 1 to 6) pitched to a scale degree mapped from the pin's original height, plus a soft brass saucer resonance (slot 8) and generous reverb/delay sends. When a candle reaches the stub and AUTO-DIP is enabled, its wax rebuilds smoothly to full height and re-arms its pins so the garden cycles indefinitely.",
"dubious": "Real beeswax candles melt over hours rather than seconds; here time is compressed so a full candle cycle unfolds over half a minute to two minutes of listening."},
"design": {"name": "Renaissance alchemical woodcut and engraved broadsheet: warm rag parchment, iron-gall ink, vermilion rubrication, burnished gold, cross-hatched shading, double-line woodcut borders and Roman numerals I to VI", "short": "Alchemical woodcut", "who": "Renaissance woodcut printers, engravers and natural-philosophy broadsheet makers", "era": "16th and 17th centuries",
"hallmarks": ["Warm rag parchment ground framed by a double-line woodcut border and corner rosettes; here the full canvas is engraved as an alchemical broadsheet plate.", "Iron-gall ink linework with parallel cross-hatching for wax shadows and brass saucers, accented sparingly with vermilion rubrication and burnished gold.", "Roman numerals I to VI in engraved serif capitals paired with italic garamond broadsheet cards along the lower margin."],
"works": ["Search museum print collections for 16th-century alchemical woodcut emblems and horological broadsheets", "Look up historical illustrations of medieval and Song-dynasty candle clocks with weighted pins", "Search rare-book archives for Renaissance engraved borders and vermilion rubricated title pages"]}}
*/
/*CSS
:root{--bg:#f5efe0;--fg:#1f1b18;--acc:#a6261e;--bar-bg:#1f1b18;--bar-fg:#f5efe0;--bar-font:'EB Garamond',serif;--learn-font:'EB Garamond',serif;--learn-bg:#f8f3e6;--deck-bg:#f8f3e6;--deck-fg:#1f1b18}
#view{position:absolute;inset:0;overflow:hidden;background:#f5efe0}#cv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair}
#hint{position:absolute;left:50%;top:12px;transform:translateX(-50%);background:#f8f3e6;color:#a6261e;font:italic 600 15px 'EB Garamond',serif;letter-spacing:.02em;padding:4px 16px;border:1.5px solid #1f1b18;box-shadow:0 2px 0 rgba(31,27,24,0.2);pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear{position:absolute;left:16px;top:14px;z-index:21;font:700 12px 'Cinzel',serif;letter-spacing:.12em;background:#f8f3e6;color:#1f1b18;border:1.5px solid #1f1b18;padding:4px 11px;cursor:pointer}
#side{position:absolute;left:0;top:0;bottom:0;width:336px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:54px 14px 16px;background:#f8f3e6;border-right:2px solid #1f1b18;font:13px 'EB Garamond',serif;color:#1f1b18}#side.open{transform:none}
#side h3{font:700 14px 'Cinzel',serif;letter-spacing:.1em;text-transform:uppercase;color:#a6261e;margin:14px 0 6px;border-bottom:1px solid #1f1b18;padding-bottom:2px}
#side .mmx-ctl{grid-template-columns:138px 1fr 44px;font:13px 'EB Garamond',serif}#side .mmx-ctl select{grid-column:2/4;min-width:0}
#mm-learn-dlg h2{font:700 26px/1.15 'Cinzel',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:62px;bottom:auto;left:auto;right:24px;transform:none}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Candle Pins: six tall beeswax candles of unequal burn rates standing in engraved brass saucers. Click wicks to light or snuff, click wax to push brass pins that fall as the wax melts, sweep flames to fan them, and click the three oblique prompt cards below"></canvas>
<div id="hint">Click a wick to light it, click wax to push a brass pin, or drag pins up &amp; down. Press PLAY to melt</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><h3>candles &amp; wax</h3><div id="c0"></div><h3>flame &amp; air</h3><div id="c1"></div><h3>tempo, key &amp; scale</h3><div id="c2"></div><h3>levels</h3><div id="c3"></div></div>
*/
const TAU=Math.PI*2,R=Math.random,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const ROMAN=['I','II','III','IV','V','VI'];
const VOICES=['Glass bell','Bowed fifth','Tape drone','Plucked harp','Wooden chime','Soft pad'];
const BASE_RATES=[0.85,1.05,1.28,1.52,1.82,2.15];
const WIDTH_FAC=[1.18,1.08,1.0,0.92,0.84,0.76];

const st=MMX.bind({burnRate:1.0,uneven:1.0,autoDip:true,rearmPins:true,gravity:1.0,fanSens:1.0,micBlow:false,ringTail:1.0,tempo:72,key:2,scale:'lydian',voiceLv:1.0,saucerLv:0.65,matchLv:0.65,lv:0.95});

const CARD_DECK=[
  {title:'Snuff the loudest voice',fn:()=>{let bi=0,bn=-1;candles.forEach((c,i)=>{const n=c.lit?c.pins.length+c.rate:0;if(n>bn){bn=n;bi=i;}});if(candles[bi].lit)toggleLight(bi,false);}},
  {title:'Move every pin to a prime height',fn:()=>{const pr=[0.17,0.29,0.41,0.53,0.67,0.79,0.89];candles.forEach((c,i)=>c.pins.forEach((p,j)=>{p.h=pr[(i+j*2)%pr.length];p.armed=p.h<c.wax;}));}},
  {title:'Let one candle burn alone',fn:()=>{const keep=Math.floor(R()*6);candles.forEach((c,i)=>{c.lit=(i===keep);if(i===keep&&c.wax<0.35)c.wax=0.88;});}},
  {title:'Light every wick at once',fn:()=>{candles.forEach((c,i)=>{if(!c.lit)c.lit=true;c.fan=Math.max(c.fan,0.5);});}},
  {title:'Scatter pins in a falling stair',fn:()=>{candles.forEach((c,i)=>{const base=0.82-i*0.1;c.pins=[{h:clamp(base,0.16,0.88),armed:true},{h:clamp(base-0.28,0.12,0.72),armed:true}];c.wax=Math.max(c.wax,0.9);});}},
  {title:'Mirror the pins left to right',fn:()=>{for(let i=0;i<3;i++){const a=candles[i].pins.map(p=>({...p})),b=candles[5-i].pins.map(p=>({...p}));candles[i].pins=b;candles[5-i].pins=a;}}},
  {title:'Dip all wax to half height',fn:()=>{candles.forEach(c=>{c.wax=0.58;c.pins.forEach(p=>{p.armed=p.h<c.wax;});});}},
  {title:'Reverse the unequal burn rates',fn:()=>{const rs=candles.map(c=>c.rate).reverse();candles.forEach((c,i)=>c.rate=rs[i]);}},
  {title:'Plant a golden chord across all six',fn:()=>{const hs=[0.74,0.68,0.62,0.56,0.5,0.44];candles.forEach((c,i)=>{if(c.pins.length<6)c.pins.push({h:hs[i],armed:hs[i]<c.wax});});}}
];

let cv,G={},N={},tPrev=0,hintGone=false;
let candles=[], falling=[], ripples=[], sparks=[], promptCards=[];
let dragState=null, lastPtr=null, lastFanSound=0, pinCount=0;
let micStream=null, micAnalyser=null, micData=null;

function hideHint(){if(!hintGone){hintGone=true;const e=MM.$('#hint');if(e)e.classList.add('gone');}}
function side(on){const e=MM.$('#side');if(e)e.classList.toggle('open',on);}

function initCandles(){
  candles=ROMAN.map((num,i)=>({
    i, num, name:VOICES[i],
    lit:i<5, // 5 lit initially so pressing PLAY starts dropping pins right away
    wax:0.86 - i*0.03,
    rate:BASE_RATES[i],
    fan:0,
    flash:0,
    pins:[
      {h:clamp(0.81 - i*0.04,0.2,0.84),armed:true},
      {h:clamp(0.54 - i*0.03,0.18,0.7),armed:true},
      {h:clamp(0.28 + (i%3)*0.06,0.15,0.45),armed:true}
    ]
  }));
}
function dealCards(){
  const pool=[...CARD_DECK];
  for(let i=pool.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
  promptCards=pool.slice(0,3).map((c,idx)=>({...c,flash:0,idx}));
}

/* ---------- geometry ---------- */
function geom(){
  const w=cv.w||1200, h=cv.h||700, vj=MMX.vjOn;
  const padX=vj?34:54, top=vj?24:96, cardAreaH=vj?16:94;
  const saucerY=h-cardAreaH-34;
  const maxCandleH=Math.max(150,saucerY-top-58);
  const usableW=Math.max(300,w-padX*2);
  const slotW=usableW/6;
  const cGeo=candles.map((c,i)=>{
    const cx=padX+slotW*(i+0.5);
    const cw=clamp(slotW*0.36,26,56)*WIDTH_FAC[i];
    const ch=maxCandleH*clamp(c.wax,0.08,1);
    const yBot=saucerY-6;
    const yTop=yBot-ch;
    const wickY=yTop-14;
    return {i,cx,w:cw,yTop,yBot,maxH:maxCandleH,saucerY,saucerR:clamp(slotW*0.38,34,66),wickY};
  });
  const cardW=Math.min(280,(usableW-36)/3), cardH=52;
  const totalCW=cardW*3+24, cStartX=(w-totalCW)/2, cY=h-cardH-20;
  const cards=promptCards.map((_,idx)=>({x:cStartX+idx*(cardW+12),y:cY,w:cardW,h:cardH}));
  return {w,h,padX,top,saucerY,maxCandleH,candles:cGeo,cards};
}

/* ---------- audio helpers ---------- */
function degToSemis(d){
  const root=48+st.key;
  return MM.deg(d,st.scale,root)-MM.deg(0,st.scale,root);
}
function fireCandleVoice(i,hFrac,gainMul=1,shortTap=false,t=MM.now+0.005){
  MM.ensure();
  // Map pin height (0..1) + candle index to musical scale degree
  const deg=Math.round(hFrac*10) + (i%3)*2 - 2;
  const semis=degToSemis(deg);
  const dur=shortTap?0.45:(1.4+st.ringTail*2.4);
  const pan=(i/5)*1.2-0.6;
  MMX.fire(i,t,{pos:0,semis,maxDur:dur,gain:st.voiceLv*gainMul*0.95,pan,rev:0.35,dly:0.22,dest:N.mix,fadeIn:shortTap?0.004:0.015,fadeOut:shortTap?0.08:0.35});
}
function fireSaucerClink(i,gainMul=1,t=MM.now+0.005){
  MM.ensure();
  const semis=(5-i)*1.5;
  const pan=(i/5)*1.2-0.6;
  MMX.fire(7,t,{pos:0,semis,maxDur:1.2,gain:st.saucerLv*gainMul*0.85,pan,rev:0.3,dest:N.mix,fadeIn:0.002,fadeOut:0.15});
}
function fireMatchWhisper(i,bright=1,gainMul=1,t=MM.now+0.005){
  MM.ensure();
  const pan=(i/5)*1.2-0.6;
  MMX.fire(6,t,{pos:0,semis:(bright-1)*6,maxDur:0.42,gain:st.matchLv*gainMul*0.85,pan,rev:0.2,dest:N.mix,fadeIn:0.006,fadeOut:0.12});
}

/* ---------- actions ---------- */
function toggleLight(i,force){
  MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
  const c=candles[i];if(!c)return;
  c.lit=(force!==undefined)?!!force:!c.lit;
  c.flash=1;
  if(c.lit){
    c.fan=Math.max(c.fan,0.45);
    fireMatchWhisper(i,1.2,0.95);
    fireCandleVoice(i,c.wax,0.55,true);
    const cg=G.candles&&G.candles[i];
    if(cg)for(let k=0;k<6;k++)sparks.push({x:cg.cx+(R()-0.5)*10,y:cg.wickY,vx:(R()-0.5)*28,vy:-35-R()*45,a:1});
  }else{
    fireMatchWhisper(i,0.6,0.75);
  }
}
function addPin(i,hFrac){
  MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
  const c=candles[i];if(!c)return;
  const h=clamp(hFrac,0.12,Math.max(0.14,c.wax-0.02));
  const pin={h,armed:h<c.wax};
  c.pins.push(pin);
  c.flash=0.8;
  pinCount++;
  fireCandleVoice(i,h,0.85,true);
  fireSaucerClink(i,0.45);
  return pin;
}
function redip(i){
  MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
  const list=(i===undefined||i<0)?candles:[candles[i]];
  list.forEach((c,k)=>{
    c.wax=0.92;
    c.flash=0.9;
    if(st.rearmPins){
      c.pins.forEach(p=>{p.armed=p.h<c.wax;});
    }else{
      c.pins=[];
    }
    const cg=G.candles&&G.candles[c.i];
    if(cg)ripples.push({x:cg.cx,y:cg.saucerY,r:cg.saucerR*0.4,a:0.9,col:'#b88b2a'});
    fireSaucerClink(c.i,k===0?0.9:0.45,MM.now+k*0.04);
    fireCandleVoice(c.i,0.75,k===0?0.6:0.35,true,MM.now+k*0.04);
  });
}
function applyCard(idx){
  MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
  hideHint();
  const card=promptCards[idx];if(!card)return;
  card.fn();
  card.flash=1;
  fireCandleVoice(idx*2%6,0.7,0.85,false);
  fireSaucerClink(idx*2%6,0.6);
  MM.toast(card.title);
}

/* ---------- microphone blow (optional) ---------- */
async function setMic(on){
  st.micBlow=!!on;
  if(!on){
    if(micStream){micStream.getTracks().forEach(t=>t.stop());micStream=null;}
    micAnalyser=null;micData=null;return;
  }
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){
    MM.toast('Microphone unavailable; sweep flames with pointer');
    st.micBlow=false;MMX.refresh();return;
  }
  try{
    MM.ensure();
    micStream=await navigator.mediaDevices.getUserMedia({audio:true});
    const src=MM.ctx.createMediaStreamSource(micStream);
    micAnalyser=MM.ctx.createAnalyser();micAnalyser.fftSize=512;
    src.connect(micAnalyser);
    micData=new Float32Array(micAnalyser.fftSize);
    MM.toast('Blow gently into microphone to fan the flames');
  }catch(e){
    MM.toast('Microphone permission denied; use pointer sweep');
    st.micBlow=false;MMX.refresh();
  }
}

/* ---------- pointer interaction ---------- */
function hit(x,y,phase,e){
  MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
  const rightBtn=e&&(e.button===2);
  if(phase==='down'){
    hideHint();
    // 1. Check oblique prompt cards along bottom
    if(!MMX.vjOn && G.cards){
      for(let k=0;k<G.cards.length;k++){
        const b=G.cards[k];
        if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h){applyCard(k);return;}
      }
    }
    // 2. Check each candle's saucer, pins, wick, and wax body
    for(let i=0;i<G.candles.length;i++){
      const cg=G.candles[i], c=candles[i];
      // Check existing pins first (generous hit radius)
      for(let pIdx=c.pins.length-1;pIdx>=0;pIdx--){
        const p=c.pins[pIdx];
        if(!p.armed && p.h>=c.wax)continue;
        const py=cg.yBot-p.h*cg.maxH;
        const px=cg.cx+cg.w*0.5+14;
        if(Math.hypot(x-px,y-py)<18 || (Math.abs(x-cg.cx)<cg.w*0.65 && Math.abs(y-py)<10)){
          if(rightBtn){
            c.pins.splice(pIdx,1);
            fireSaucerClink(i,0.5);
            return;
          }
          dragState={type:'pin',i,pin:p,pIdx};
          fireCandleVoice(i,p.h,0.75,true);
          return;
        }
      }
      // Check wick / flame area (drag across wicks like lighting a match!)
      if(Math.abs(x-cg.cx)<cg.w*0.75 && y>=cg.wickY-32 && y<=cg.yTop+12){
        const targetLit=!c.lit;
        toggleLight(i,targetLit);
        dragState={type:'match',targetLit,seen:new Set([i])};
        return;
      }
      // Check brass saucer (click to redip wax)
      if(Math.abs(x-cg.cx)<cg.saucerR && Math.abs(y-cg.saucerY)<22){
        redip(i);
        return;
      }
      // Check wax body (push a new brass pin into wax)
      if(Math.abs(x-cg.cx)<=cg.w*0.6 && y>=cg.yTop && y<=cg.yBot){
        const hFrac=clamp((cg.yBot-y)/cg.maxH,0.12,Math.max(0.14,c.wax-0.02));
        const pin=addPin(i,hFrac);
        dragState={type:'pin',i,pin,pIdx:c.pins.indexOf(pin)};
        return;
      }
    }
    dragState={type:'fan',px:x,py:y};
  }else if(phase==='move'){
    if(dragState&&dragState.type==='pin'){
      const cg=G.candles[dragState.i], c=candles[dragState.i];
      if(Math.abs(x-cg.cx)>cg.w*2.4){
        dragState.off=true;
      }else{
        dragState.off=false;
        dragState.pin.h=clamp((cg.yBot-y)/cg.maxH,0.1,Math.max(0.12,c.wax-0.01));
        dragState.pin.armed=dragState.pin.h<c.wax;
      }
    }else if(dragState&&dragState.type==='match'){
      for(let i=0;i<G.candles.length;i++){
        if(dragState.seen.has(i))continue;
        const cg=G.candles[i];
        if(Math.abs(x-cg.cx)<cg.w*0.8 && y>=cg.wickY-38 && y<=cg.yTop+20){
          dragState.seen.add(i);
          toggleLight(i,dragState.targetLit);
        }
      }
    }else{
      // Pointer sweep fanning across flames
      fanAt(x,y);
    }
  }else if(phase==='up'){
    if(dragState&&dragState.type==='pin'){
      const c=candles[dragState.i];
      if(dragState.off){
        const idx=c.pins.indexOf(dragState.pin);
        if(idx>=0)c.pins.splice(idx,1);
        fireSaucerClink(dragState.i,0.4);
      }else{
        fireCandleVoice(dragState.i,dragState.pin.h,0.8,true);
      }
    }
    dragState=null;
  }
}

function fanAt(x,y){
  if(!lastPtr){lastPtr={x,y,t:performance.now()};return;}
  const now=performance.now(), dt=Math.max(8,now-lastPtr.t);
  const spd=Math.hypot(x-lastPtr.x,y-lastPtr.y)/(dt/1000);
  lastPtr={x,y,t:now};
  if(spd<260 || !G.candles)return;
  for(let i=0;i<G.candles.length;i++){
    const cg=G.candles[i], c=candles[i];
    if(!c.lit)continue;
    if(Math.abs(x-cg.cx)<cg.w*1.1 && Math.abs(y-(cg.wickY-8))<46){
      c.fan=clamp(c.fan + (spd/1800)*st.fanSens, 0, 1.8);
      if(now-lastFanSound>220){
        lastFanSound=now;
        fireMatchWhisper(i,1.3,clamp(spd/1600,0.35,0.9));
      }
    }
  }
}

/* ---------- transport step (gentle pulse / harmonic support) ---------- */
function step(s,t){
  // Subtle generative breath on bar downbeat if no pin fell recently, keeping the garden warm
  if(s%16===0 && candles.some(c=>c.lit) && falling.length===0){
    const litList=candles.filter(c=>c.lit);
    const pick=litList[Math.floor(s/16)%litList.length];
    if(pick && R()<0.45){
      fireCandleVoice(pick.i,pick.wax,0.42,false,t);
    }
  }
}

/* ---------- frame & physics ---------- */
function draw(now){
  cv.fit();
  const dt=clamp(now-(tPrev||now),0.001,0.05);
  tPrev=now;
  G=geom();

  // Optional microphone blow metering
  if(st.micBlow && micAnalyser && micData){
    micAnalyser.getFloatTimeDomainData(micData);
    let s=0;for(let i=0;i<micData.length;i++)s+=micData[i]*micData[i];
    const rms=Math.sqrt(s/micData.length);
    if(rms>0.06){
      candles.forEach(c=>{if(c.lit)c.fan=clamp(c.fan+rms*dt*5*st.fanSens,0,1.8);});
    }
  }

  // Melt candles when PLAY runs (or when actively fanned)
  const bpmMul=MM.bpm/72;
  candles.forEach((c,i)=>{
    c.flash=Math.max(0,c.flash-dt*2.4);
    c.fan=Math.max(0,c.fan-dt*0.9);
    const rateMul=1+(c.rate-1)*st.uneven;
    const activeMelt=c.lit && (MM.playing || c.fan>0.12);
    if(activeMelt){
      const baseMelt=0.022 * st.burnRate * bpmMul * rateMul * (MM.playing?1:0.45) * (1+c.fan*1.8);
      const prevWax=c.wax;
      c.wax=Math.max(0.08,c.wax-baseMelt*dt);

      // Check pins released by melting wax!
      const cg=G.candles[i];
      c.pins.forEach(p=>{
        if(p.armed && c.wax<=p.h){
          p.armed=false;
          falling.push({
            i, h:p.h,
            x:cg.cx+cg.w*0.5+6,
            y:cg.yBot-p.h*cg.maxH,
            vx:12+(R()-0.5)*16,
            vy:0,
            rot:0,
            vrot:(R()-0.5)*7,
            bounced:false,
            alpha:1
          });
        }
      });

      // Auto-dip when burned down to the stub
      if(c.wax<=0.095 && st.autoDip){
        c.wax=0.92;
        if(st.rearmPins)c.pins.forEach(p=>{p.armed=p.h<c.wax;});
        ripples.push({x:cg.cx,y:cg.saucerY,r:cg.saucerR*0.35,a:0.85,col:'#b88b2a'});
      }
    }
  });

  // Falling brass pins under gravity
  const grav=760*st.gravity;
  falling.forEach(f=>{
    const cg=G.candles[f.i];
    if(!f.bounced){
      f.vy+=grav*dt;
      f.x+=f.vx*dt;
      f.y+=f.vy*dt;
      f.rot+=f.vrot*dt;
      if(f.y>=cg.saucerY-3){
        f.y=cg.saucerY-3;
        f.bounced=true;
        f.vy=-f.vy*0.24;
        f.vx*=0.4;
        candles[f.i].flash=1;
        ripples.push({x:cg.cx,y:cg.saucerY,r:10,a:1,col:'#a6261e'});
        ripples.push({x:cg.cx,y:cg.saucerY,r:4,a:0.9,col:'#b88b2a'});
        fireCandleVoice(f.i,f.h,1.0,false);
        fireSaucerClink(f.i,0.85);
      }
    }else{
      f.vy+=grav*dt;
      f.y=Math.min(cg.saucerY-2,f.y+f.vy*dt);
      f.x+=f.vx*dt;
      f.vx*=0.9;
      f.alpha-=dt*0.75;
    }
  });
  falling=falling.filter(f=>f.alpha>0.02);

  // Ripples & sparks
  ripples.forEach(r=>{r.r+=dt*95;r.a-=dt*0.85;});
  ripples=ripples.filter(r=>r.a>0.02);
  sparks.forEach(s=>{s.x+=s.vx*dt;s.y+=s.vy*dt;s.a-=dt*1.6;});
  sparks=sparks.filter(s=>s.a>0.02);
  promptCards.forEach(c=>{c.flash=Math.max(0,c.flash-dt*2.5);});

  if(N.mix)N.mix.gain.setTargetAtTime(st.lv,MM.now,0.03);
  render(now);
}

/* ---------- canvas rendering (Renaissance Alchemical Woodcut) ---------- */
function render(now){
  const g=cv.g, {w,h,padX,top,saucerY,candles:cGeo,cards}=G;
  const vj=MMX.vjOn, lvl=MMX.level();

  // Rag parchment ground
  g.fillStyle=vj?'#1b1612':'#f5efe0';
  g.fillRect(0,0,w,h);

  // Double-line woodcut border
  const m=vj?12:18;
  g.strokeStyle=vj?'#b88b2a':'#1f1b18';
  g.lineWidth=2.2;
  g.strokeRect(m,m,w-m*2,h-m*2);
  g.lineWidth=1;
  g.strokeRect(m+5,m+5,w-(m+5)*2,h-(m+5)*2);

  // Corner engraved compass rosettes
  [[m+14,m+14],[w-m-14,m+14],[m+14,h-m-14],[w-m-14,h-m-14]].forEach(([rx,ry])=>{
    g.strokeStyle=vj?'#b88b2a':'#a6261e';g.lineWidth=1.1;
    g.beginPath();g.arc(rx,ry,5,0,TAU);g.stroke();
    g.beginPath();g.moveTo(rx-7,ry);g.lineTo(rx+7,ry);g.moveTo(rx,ry-7);g.lineTo(rx,ry+7);g.stroke();
  });

  if(!vj){
    // Rubricated broadsheet title banner
    g.fillStyle='#a6261e';
    g.font='700 17px "Cinzel",serif';
    g.textAlign='center';g.textBaseline='middle';
    g.fillText('HOROLOGIUM CEREUM  ·  SIX CANDLES OF UNEQUAL BURN',w*0.5,top-26);
    g.strokeStyle='rgba(31,27,24,0.35)';g.lineWidth=1;
    g.beginPath();g.moveTo(padX,top-10);g.lineTo(w-padX,top-10);g.stroke();
  }

  // Subtle engraved table line beneath brass saucers
  g.strokeStyle=vj?'rgba(184,139,42,0.35)':'rgba(31,27,24,0.4)';
  g.lineWidth=1.2;
  g.beginPath();g.moveTo(padX-10,saucerY+14);g.lineTo(w-padX+10,saucerY+14);g.stroke();

  // Saucer ripples
  ripples.forEach(r=>{
    g.save();
    g.globalAlpha=r.a;
    g.strokeStyle=r.col;
    g.lineWidth=2;
    g.beginPath();
    g.ellipse(r.x,r.y,r.r,r.r*0.32,0,0,TAU);
    g.stroke();
    g.restore();
  });

  // Draw 6 beeswax candles, pins, wicks, flames, brass saucers & Roman numerals
  cGeo.forEach((cg,i)=>{
    const c=candles[i];
    const ink=vj?'#e8dcc4':'#1f1b18';

    // Engraved brass saucer
    g.fillStyle=c.flash>0.15?'#d8aa40':'#b88b2a';
    g.strokeStyle=ink;g.lineWidth=1.6;
    g.beginPath();
    g.ellipse(cg.cx,cg.saucerY,cg.saucerR,11,0,0,TAU);
    g.fill();g.stroke();
    g.beginPath();
    g.ellipse(cg.cx,cg.saucerY-1,cg.saucerR*0.66,6,0,0,TAU);
    g.strokeStyle='rgba(31,27,24,0.45)';g.lineWidth=1;g.stroke();

    // Beeswax column
    const x0=cg.cx-cg.w*0.5, ch=cg.yBot-cg.yTop;
    g.fillStyle=vj?'#d8c286':'#e6d39c';
    g.fillRect(x0,cg.yTop,cg.w,ch);
    // Right-side warm wax shadow & woodcut cross-hatching
    g.fillStyle=vj?'rgba(31,27,24,0.28)':'rgba(166,136,72,0.35)';
    g.fillRect(cg.cx+cg.w*0.12,cg.yTop,cg.w*0.38,ch);
    g.strokeStyle=vj?'rgba(31,27,24,0.35)':'rgba(31,27,24,0.22)';
    g.lineWidth=0.8;
    for(let hy=cg.yTop+8;hy<cg.yBot-4;hy+=7){
      g.beginPath();
      g.moveTo(cg.cx+cg.w*0.16,hy);
      g.lineTo(x0+cg.w-2,hy+4);
      g.stroke();
    }
    // Candle outline & top wax rim
    g.strokeStyle=ink;g.lineWidth=1.6;
    g.strokeRect(x0,cg.yTop,cg.w,ch);
    g.fillStyle='#f3e6bd';
    g.beginPath();g.ellipse(cg.cx,cg.yTop,cg.w*0.5,4.5,0,0,TAU);g.fill();g.stroke();

    // Braided wick
    g.strokeStyle=ink;g.lineWidth=2;
    g.beginPath();g.moveTo(cg.cx,cg.yTop);g.lineTo(cg.cx,cg.wickY);g.stroke();

    // Lit flame with woodcut concentric glow halo
    if(c.lit){
      const flick=Math.sin(now*11+i*2.3)*2.2 + Math.sin(now*19+i)*1.1;
      const fanTilt=c.fan*9*Math.sin(now*16+i);
      const fh=22 + c.fan*12 + lvl*18;
      // Woodcut halo rings
      g.save();
      g.strokeStyle=vj?'rgba(242,168,48,0.45)':'rgba(184,139,42,0.38)';
      g.lineWidth=1;
      g.beginPath();g.arc(cg.cx+fanTilt*0.3,cg.wickY-fh*0.45,18+c.fan*10+lvl*14,0,TAU);g.stroke();
      g.beginPath();g.arc(cg.cx+fanTilt*0.3,cg.wickY-fh*0.45,28+c.fan*14+lvl*22,0,TAU);g.stroke();
      // Outer flame teardrop
      g.fillStyle='#f2a830';
      g.strokeStyle='#a6261e';g.lineWidth=1.2;
      g.beginPath();
      g.moveTo(cg.cx,cg.wickY+2);
      g.quadraticCurveTo(cg.cx-9,cg.wickY-fh*0.45,cg.cx+flick*0.6+fanTilt,cg.wickY-fh);
      g.quadraticCurveTo(cg.cx+9,cg.wickY-fh*0.45,cg.cx,cg.wickY+2);
      g.fill();g.stroke();
      // Inner flame core
      g.fillStyle='#fff5cf';
      g.beginPath();
      g.ellipse(cg.cx+flick*0.2,cg.wickY-fh*0.34,3.5,fh*0.28,0,0,TAU);
      g.fill();
      g.restore();
    }

    // Embedded brass pins
    c.pins.forEach(p=>{
      if(!p.armed && p.h>=c.wax)return;
      const py=cg.yBot-p.h*cg.maxH;
      const shaftX0=cg.cx+cg.w*0.25, headX=cg.cx+cg.w*0.5+14;
      g.strokeStyle=ink;g.lineWidth=2.4;
      g.beginPath();g.moveTo(shaftX0,py);g.lineTo(headX,py);g.stroke();
      g.strokeStyle='#d8aa40';g.lineWidth=1.2;
      g.beginPath();g.moveTo(shaftX0,py);g.lineTo(headX,py);g.stroke();
      g.fillStyle='#b88b2a';g.strokeStyle=ink;g.lineWidth=1.3;
      g.beginPath();g.arc(headX,py,5,0,TAU);g.fill();g.stroke();
    });

    // Roman numeral & voice label under saucer
    g.fillStyle=c.lit?'#a6261e':ink;
    g.font='700 16px "Cinzel",serif';
    g.textAlign='center';g.textBaseline='top';
    g.fillText(c.num,cg.cx,cg.saucerY+18);
    if(!vj){
      g.fillStyle='rgba(31,27,24,0.72)';
      g.font='italic 12px "EB Garamond",serif';
      g.fillText(c.name,cg.cx,cg.saucerY+36);
    }
  });

  // Falling pins
  falling.forEach(f=>{
    g.save();
    g.globalAlpha=f.alpha;
    g.translate(f.x,f.y);
    g.rotate(f.rot);
    g.strokeStyle='#1f1b18';g.lineWidth=2.2;
    g.beginPath();g.moveTo(-10,0);g.lineTo(8,0);g.stroke();
    g.fillStyle='#d8aa40';g.strokeStyle='#1f1b18';g.lineWidth=1.2;
    g.beginPath();g.arc(8,0,4.5,0,TAU);g.fill();g.stroke();
    g.restore();
  });

  // Sparks from match strike
  sparks.forEach(s=>{
    g.save();g.globalAlpha=s.a;g.fillStyle='#a6261e';
    g.beginPath();g.arc(s.x,s.y,2,0,TAU);g.fill();g.restore();
  });

  // Three clickable oblique studio prompt cards along the bottom margin
  if(!vj && cards){
    cards.forEach((b,idx)=>{
      const card=promptCards[idx];if(!card)return;
      g.fillStyle=card.flash>0.1?'#efe0b8':'#f8f3e6';
      g.fillRect(b.x,b.y,b.w,b.h);
      g.strokeStyle=card.flash>0.1?'#a6261e':'#1f1b18';
      g.lineWidth=1.5;
      g.strokeRect(b.x,b.y,b.w,b.h);
      g.strokeStyle='rgba(31,27,24,0.35)';g.lineWidth=0.8;
      g.strokeRect(b.x+3,b.y+3,b.w-6,b.h-6);
      g.fillStyle='#a6261e';
      g.font='700 10px "Cinzel",serif';
      g.textAlign='left';g.textBaseline='top';
      g.fillText(`CARD ${ROMAN[idx]}`,b.x+10,b.y+7);
      g.fillStyle='#1f1b18';
      g.font='italic 600 14px "EB Garamond",serif';
      g.textAlign='center';g.textBaseline='middle';
      g.fillText(card.title,b.x+b.w*0.5,b.y+b.h*0.62);
    });
  }
}

/* ---------- built-in fallback sound synthesis ---------- */
function mk(sec,fn){const c=MM.ctx,sr=c.sampleRate,n=Math.floor(sec*sr),b=c.createBuffer(1,n,sr),d=b.getChannelData(0);let m=0;for(let i=0;i<n;i++){d[i]=fn(i/sr,i,sr);m=Math.max(m,Math.abs(d[i]));}if(m>0)for(let i=0;i<n;i++)d[i]=d[i]/m*0.85;return b;}
const FBS={
  bell:()=>mk(2.6,(t)=>(Math.sin(TAU*523.25*t)*Math.exp(-t*1.6)+Math.sin(TAU*1046.5*t)*0.35*Math.exp(-t*2.8)+Math.sin(TAU*1568*t)*0.18*Math.exp(-t*4.2))*Math.min(1,t*160)),
  bowed:()=>mk(3.0,(t)=>{const env=Math.min(1,t*2.2)*Math.exp(-Math.max(0,t-0.5)*0.85);return (Math.sin(TAU*261.63*t)+0.65*Math.sin(TAU*392.0*t)+0.25*Math.sin(TAU*523.25*t*(1+0.004*Math.sin(TAU*4.2*t))))*env;}),
  drone:()=>mk(3.2,(t)=>{const env=Math.min(1,t*3.5)*Math.exp(-Math.max(0,t-0.6)*0.75);return (Math.sin(TAU*130.81*t)+0.7*Math.sin(TAU*131.6*t)+0.4*Math.sin(TAU*261.63*t)+0.2*Math.sin(TAU*392*t))*env;}),
  harp:()=>mk(2.2,(t)=>(Math.sin(TAU*392*t)*Math.exp(-t*2.1)+0.45*Math.sin(TAU*784*t)*Math.exp(-t*4.5)+0.2*Math.sin(TAU*1176*t)*Math.exp(-t*7))*Math.min(1,t*260)),
  wood:()=>mk(1.2,(t)=>(Math.sin(TAU*329.63*t)*Math.exp(-t*5.5)+0.4*Math.sin(TAU*988.9*t)*Math.exp(-t*14))*Math.min(1,t*320)),
  pad:()=>mk(3.2,(t)=>{const env=Math.min(1,t*1.8)*Math.exp(-Math.max(0,t-0.8)*0.7);return (Math.sin(TAU*220*t)+0.6*Math.sin(TAU*277.18*t)+0.5*Math.sin(TAU*329.63*t)+0.35*Math.sin(TAU*440*t))*env;}),
  match:()=>{let lp=0;return mk(0.45,(t)=>{lp+=((R()*2-1)-lp)*(t<0.06?0.42:0.14);const env=(t<0.05?Math.min(1,t*80):Math.exp(-(t-0.05)*9));return lp*env;});},
  saucer:()=>mk(1.4,(t)=>(Math.sin(TAU*1480*t)*Math.exp(-t*4.8)+0.6*Math.sin(TAU*2410*t)*Math.exp(-t*7.2)+0.35*Math.sin(TAU*3720*t)*Math.exp(-t*11))*Math.min(1,t*400))
};

/* ---------- config & init ---------- */
const cfg={
  bpm:72,div:4,ownR:true,step,draw,
  start:()=>{
    MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
    if(falling.length===0){
      let best=null;
      candles.forEach((c,i)=>{
        if(!c.lit)return;
        c.pins.forEach(pin=>{
          if(pin.armed && (!best || pin.h>best.pin.h))best={c,i,pin};
        });
      });
      if(best){
        best.pin.armed=false;
        const cg=G.candles&&G.candles[best.i];
        if(cg){
          falling.push({
            i:best.i,h:best.pin.h,
            x:cg.cx+cg.w*0.5+6,
            y:cg.yBot-best.pin.h*cg.maxH,
            vx:12+(R()-0.5)*16,
            vy:0,rot:0,vrot:(R()-0.5)*7,
            bounced:false,alpha:1
          });
        }
        fireCandleVoice(best.i,best.pin.h,0.72,false,MM.now+0.08);
      }else{
        const pick=candles.find(c=>c.lit)||candles[0];
        if(pick)fireCandleVoice(pick.i,pick.wax,0.72,false,MM.now+0.08);
      }
    }
  },
  stop:()=>{},
  onSamples:list=>{MMX.assign(list);},
  key:e=>{
    if(MMX.key(e))return;
    const k=e.key.toLowerCase();
    if(k==='g')side();
    else if(k==='r')redip();
    else if(k==='c'){dealCards();MM.toast('Dealt three new oblique cards');}
    else if(/^[1-6]$/.test(k))toggleLight(+k-1);
  },
  setup(){
    MM.ensure();
    const c=MM.ctx;
    N.mix=c.createGain();N.mix.gain.value=st.lv;N.mix.connect(MM.out);
    Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());
    initCandles();
    dealCards();
    cv=MM.canvas('#cv');
    G=geom();

    MMX.init({
      state:st,
      slots:[
        ['Candle I (glass bell)','bell'],
        ['Candle II (bowed fifth)','bowed'],
        ['Candle III (tape drone)','drone'],
        ['Candle IV (plucked harp)','harp'],
        ['Candle V (wooden chime)','wood'],
        ['Candle VI (soft pad)','pad'],
        ['Match / fan whisper','match'],
        ['Brass saucer clink','saucer']
      ].map(([label,kind],i)=>({label,kind,rv:[0.45,0.5,0.55,0.38,0.35,0.55,0.22,0.35][i],dl:[0.28,0.24,0.2,0.32,0.28,0.25,0.08,0.18][i],gain:[0.9,0.85,0.82,0.9,0.88,0.85,0.7,0.72][i]})),
      onSlot:i=>{MMX.fire(i,MM.now+0.02,{maxDur:1.6,dest:N.mix});},
      factory:fac(),
      extra:{
        get:()=>({candles:candles.map(c=>({lit:c.lit,wax:c.wax,rate:c.rate,pins:c.pins.map(p=>({h:p.h,armed:p.armed}))}))}),
        set:x=>{if(x&&Array.isArray(x.candles)&&x.candles.length===6)x.candles.forEach((sc,i)=>{candles[i].lit=sc.lit;candles[i].wax=sc.wax;candles[i].rate=sc.rate;candles[i].pins=(sc.pins||[]).map(p=>({...p}));});}
      },
      keys:[
        ['click a wick or drag across wicks','light or snuff candles (keys 1 to 6 too)'],
        ['click candle wax','push a new brass pin into the wax'],
        ['drag a pin up or down','set when it falls and its pitch (right-click or drag off removes it)'],
        ['sweep quickly across flames','fan them brighter and faster'],
        ['click a brass saucer or R','redip fresh wax to full height'],
        ['click an oblique card or C','apply or deal three new studio prompt cards'],
        ['G','settings drawer'],
        ['F','alchemical woodcut VJ view']
      ],
      midiHelp:'Notes 48 to 53 toggle candles I to VI; notes 60 to 71 plant pins across the candles. Note 36 redips all wax. CC 1 sets the tempo.',
      midi:(n,v,on)=>{if(!on)return;if(n===36){redip();return;}if(n>=48&&n<=53){toggleLight(n-48);return;}if(n>=60&&n<=71){addPin((n-60)%6,0.2+v*0.65);}}
    });
    MMX.vj('#view');
    const C=[0,1,2,3].map(k=>MM.$('#c'+k));
    MMX.ctl(C[0],'burnRate',{label:'Burn speed',min:0.2,max:3.0});
    MMX.ctl(C[0],'uneven',{label:'Unequal burn spread',min:0,max:2.0});
    MMX.ctl(C[0],'autoDip',{type:'check',label:'Auto-dip melted candles'});
    MMX.ctl(C[0],'rearmPins',{type:'check',label:'Keep pins when redipped'});
    MMX.ctl(C[0],'gravity',{label:'Pin drop gravity',min:0.3,max:2.2});
    MMX.ctl(C[1],'fanSens',{label:'Pointer fan sensitivity',min:0.2,max:2.5});
    MMX.ctl(C[1],'micBlow',{type:'check',label:'Microphone blow fans flames',on:v=>setMic(v)});
    MMX.ctl(C[1],'ringTail',{label:'Voice sustain',min:0.2,max:2.0});
    MMX.ctl(C[2],'tempo',{label:'Tempo',min:40,max:140,step:1,cc:1,on:v=>MM.bpm=v});
    MMX.ctl(C[2],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});
    MMX.ctl(C[2],'scale',{type:'select',label:'Scale',options:[['lydian','lydian'],['penta','major pentatonic'],['dorian','dorian'],['minpent','minor pentatonic'],['hira','hirajoshi'],['major','major']]});
    [['voiceLv','Candle voices'],['saucerLv','Brass saucers'],['matchLv','Match & fan whisper'],['lv','Master level']].forEach(([k,l])=>MMX.ctl(C[3],k,{label:l,min:0,max:1.5}));
    const cvEl=MM.$('#cv');
    MM.drag(cvEl,hit);
    cvEl.addEventListener('pointermove',e=>{if(!dragState){const r=cvEl.getBoundingClientRect();fanAt(e.clientX-r.left,e.clientY-r.top);}});
    cvEl.addEventListener('contextmenu',e=>e.preventDefault());
    MM.$('#gear').onclick=()=>side();
  }
};
function fac(){
  const b0=JSON.parse(JSON.stringify(st)),P0=o=>({full:{params:Object.assign({},b0,o),extra:null}});
  return{
    'Alchemical garden (default)':{},
    'Slow contemplative vigil':P0({burnRate:0.45,ringTail:1.8,scale:'penta',tempo:54}),
    'Brisk polymetric chimes':P0({burnRate:2.1,uneven:1.7,scale:'dorian',tempo:96}),
    'Hirajoshi bronze saucers':P0({scale:'hira',saucerLv:1.1,burnRate:1.2,tempo:66}),
    'Equal unison clock':P0({uneven:0,burnRate:1.1,scale:'lydian',tempo:72})
  };
}
MM.init(cfg);
