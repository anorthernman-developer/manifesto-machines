/*META
{"title": "Shutter Reel", "deep": true, "category": "found-sound production", "date": "2026-12-25",
"interaction": "Sliding an illuminated magnifying loupe across a 35mm film strip and cranking a metal film-advance lever: drag the optical loupe over twelve numbered film frames to audition and chop voice memos and handheld field recordings in real time, with loupe position scrubbing slice offset and movement speed driving rhythmic micro-stutters. Double-click a frame (or press M) to clip a red frame-select notch so it locks into the UK garage or house groove, then pull the right-hand film-advance lever (or press Enter) to wind the roll forward through a riser into a euphoric wide-stereo drop.",
"interaction_family": "Sliding a magnifying loupe across a 35mm film strip and cranking a film-advance lever",
"kicker": "FOUND-SOUND PRODUCTION · VOICE-MEMO FRAMES & FILM-ADVANCE DROPS: SLIDE THE LOUPE, WIND THE ROLL",
"bpm": 128,
"idea": "Handheld phone voice memos, rainy street walks and half-heard conversations work like exposures on a 35mm contact sheet: intimate, imperfect and full of human grain. Found-sound dance producers scrub through those everyday reels, marking tiny emotional syllables and lifting them out of a narrow lo-fi frame into euphoric wide-stereo UK garage and house drops. Shutter Reel puts twelve audio frames onto a 35mm film strip so you inspect, mark and wind your own recordings like a rangefinder camera.",
"controls": "8 slots (two voice-memo reels, street/rain field recording, euphoric chord pad, kick, rim/snare, shuffled hi-hat and 35mm shutter/wind transient); slice length, micro-stutter sensitivity, viewfinder filter warmth, pitch spread; drop length in bars, riser intensity, auto-mark density; groove (UK garage, house, breakbeat, none), tempo, key and scale; levels; full-screen 35mm viewfinder VJ view.",
"how": "A sprocket-holed 35mm film strip of twelve numbered exposures sits across the matte silver rangefinder deck. Drag the illuminated black-and-amber magnifying loupe across the strip to audition and scrub the audio frame beneath the crosshairs; sliding faster fires crisp rhythmic micro-stutters. Double-click any frame (or press M) to clip a crimson frame-select notch along its top edge so it plays automatically in time with the groove. Pull the anodised film-advance lever on the right (or press Enter) to wind the roll forward, sweep a tension riser and snap from the warm viewfinder filter into a full wide-stereo euphoric drop. Press R to roll a fresh exposure layout. Settings (G) hold loupe, drop and groove controls; the deck (D) holds your sounds with S and E trim handles; F is the full-screen view.",
"play": "A photographer's loupe turns a long roll of everyday snapshots into a handful of chosen frames. Sliding that same optical lens across audio clips makes chopping voice memos feel tactile and visual, while cranking the metal film-advance lever gives the transition into a club drop real mechanical weight.",
"fonts": "family=Barlow+Condensed:wght@500;700&family=IBM+Plex+Mono:wght@400;600",
"manifesto": {"name": "Found-sound production: journal-style voice-memo sampling, contact-sheet slicing and euphoric club drops", "short": "Voice-memo frames & the film-advance drop", "author": "Inspired by UK garage, house and found-audio producers who build diaristic club tracks from phone voice memos and handheld field recordings", "year": "1990s onwards", "where": "London and international dance music",
 "ideas": [
  "In our words: treating voice memos and street recordings as exposures on a film roll invites you to hunt for accidental moments of warmth, breath and laughter rather than polished studio takes.",
  "In our words: scrubbing a small magnifying window across a waveform turns speech inflection into playable melodic chops.",
  "In our words: marking a handful of favourite frames lets a few seconds of raw audio anchor an entire UK garage or house groove.",
  "In our words: contrasting a narrow, intimate viewfinder filter against a sudden wide-stereo chord and sub-bass drop creates emotional lift without needing complex arrangement menus.",
  "In our words: mechanical camera transients such as shutter clicks and film-advance ratchets sit naturally beside shuffled hats and rimshots."
 ],
 "quotes": [],
 "system": "Twelve 35mm frames map to alternating voice-memo, street-reel and chord-pad sample slots with progressive slice start offsets and scale-quantised pitch degrees. Dragging the optical loupe calls MMX.fire with slice position derived from the loupe's sub-frame offset and triggers micro-stutters when pointer velocity exceeds the sensitivity threshold. Marked frames fire on a 16th-note grid synchronised with the chosen drum groove. Audio flows through parallel viewfinder-bandpass (warm lo-fi) and wide-stereo buses; pulling the film-advance lever winds the roll, sweeps the riser and opens the wide bus for the configured drop length."},
"design": {"name": "35mm rangefinder camera instruction manual: matte silver-grey and satin black anodised chrome panels, crimson shutter-speed dial numerals, warm viewfinder amber reticles, hairline technical callout rules and DIN-style geometric sans paired with monospace specifications (1960s precision camera manuals)", "short": "35mm rangefinder camera manual",
 "hallmarks": [
  "Matte silver-grey anodised alloy panels framed by satin black leatherette and chrome bevels",
  "Crimson shutter-speed dial indices and amber optical viewfinder crosshairs",
  "Hairline technical callout lines, frame-counter windows and sprocket-hole contact strips",
  "Condensed geometric sans headings paired with crisp monospace specification tables"
 ],
 "works": [
  "Leica M3 and M4 illustrated instruction booklets (Ernst Leitz Wetzlar, 1954 to 1967)",
  "Nikon F and SP technical user manuals (Nippon Kogaku, 1959 to 1965)",
  "Olympus Pen F half-frame rangefinder manual and exploded optical diagrams (1963)"
 ]},
"try": [
 "Record a 10-second phone voice memo describing your day and drop it into slots 1 and 2 via the deck (D), trim the best phrase with the S and E handles, then slide the loupe slowly across frames 01A to 08A to find a vocal hook.",
 "Drop a rainy street or cafe recording into slot 3, mark three or four frames with M while PLAY runs, keep the viewfinder filter warm, and pull the film-advance lever (or press Enter) on bar 4 for a wide euphoric drop.",
 "Switch the groove to none and crank Micro-stutter up to play the film strip like a live granular optical scanner over your own ambient pads in slot 4."
]}
*/
/*CSS
:root{--bg:#1c1e20;--fg:#181a1c;--acc:#c42828;--bar-bg:#16181a;--bar-fg:#e6e7e2;--bar-font:'IBM Plex Mono',monospace;--learn-font:'IBM Plex Mono',monospace;--learn-bg:#e6e7e2;--deck-bg:#e6e7e2;--deck-fg:#181a1c}
#view{position:absolute;inset:0;overflow:hidden;background:#1c1e20}#cv{position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:none}#cv:active{cursor:grabbing}
#hint{position:absolute;left:50%;top:14px;transform:translateX(-50%);background:#c42828;color:#f5f5f0;font:600 12px 'IBM Plex Mono',monospace;letter-spacing:.02em;padding:5px 14px;border:1.5px solid #16181a;box-shadow:3px 3px 0 #0e1012;pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear{position:absolute;left:16px;top:14px;z-index:21;font:700 13px 'Barlow Condensed',sans-serif;letter-spacing:.12em;background:#d8d9d4;color:#181a1c;border:1.5px solid #16181a;padding:4px 12px;cursor:pointer;box-shadow:2px 2px 0 #0e1012}
#side{position:absolute;left:0;top:0;bottom:0;width:338px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:54px 14px 16px;background:#e6e7e2;border-right:2px solid #16181a;font:12px 'IBM Plex Mono',monospace;color:#181a1c}#side.open{transform:none}
#side h3{font:700 15px 'Barlow Condensed',sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#c42828;margin:14px 0 6px;border-bottom:1.5px solid #181a1c;padding-bottom:2px}
#side .mmx-ctl{grid-template-columns:140px 1fr 44px;font:11px 'IBM Plex Mono',monospace}#side .mmx-ctl select{grid-column:2/4;min-width:0}
#mm-learn-dlg h2{font:700 28px/1.15 'Barlow Condensed',sans-serif;text-transform:uppercase;letter-spacing:.04em}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:62px;bottom:auto;left:auto;right:24px;transform:none}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Shutter Reel: a 35mm film strip with an illuminated magnifying loupe and metal film-advance lever. Drag the loupe across frames to audition and chop voice memos, double-click or press M to mark frames for the groove, and pull the advance lever or press Enter to trigger a euphoric drop"></canvas>
<div id="hint">Drag the loupe across the 35mm frames to chop · Double-click or M to mark · Pull lever or Enter for drop</div><button id="gear" title="G: settings">MANUAL / SETTINGS</button></div>
<div id="side"><h3>loupe &amp; film strip</h3><div id="c0"></div><h3>film advance &amp; drop</h3><div id="c1"></div><h3>groove, tempo, key</h3><div id="c2"></div><h3>levels</h3><div id="c3"></div></div>
*/
const TAU=Math.PI*2, clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), R=Math.random;
const NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const SC={minor:[0,2,3,5,7,8,10],dorian:[0,2,3,5,7,9,10],major:[0,2,4,5,7,9,11],minpent:[0,3,5,7,10],penta:[0,2,4,7,9]};
const FRAMES=12;
const GROOVES={
  garage:{k:[1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0],s:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],h:[0,0,1,0,0,1,1,0,0,0,1,0,0,1,0,1]},
  house:{k:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0],s:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],h:[0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0]},
  breakbeat:{k:[1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0],s:[0,0,0,0,1,0,0,1,0,1,0,0,1,0,0,0],h:[1,0,1,1,0,1,1,0,1,0,1,1,0,1,1,0]},
  none:{k:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],s:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],h:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}
};

const st={
  sliceLen:0.38, stutter:0.55, warmth:0.7, pitchSpread:7,
  dropBars:4, riser:0.75, autoMark:0.2,
  groove:'garage', tempo:128, key:5, scale:'minor',
  voxLv:1.05, fieldLv:0.78, padLv:0.82, drumLv:0.95, clickLv:0.65, lv:0.95
};

let cv, G={}, N={}, phase=0, tPrev=0, rollNo=104;
let loupe={x:0.22, vx:0, frame:2, flash:0, dragging:false, lastFireT:0, lastSub:-1};
let marked=new Array(FRAMES).fill(false);
let frameFlash=new Array(FRAMES).fill(0);
let frameSeeds=[];
let lever={pull:0, dragging:false, flash:0};
let dropState='viewfinder';
let dropSteps=0, dropAnim=0, curStep=-1, auditions=0, cranks=0, riserVal=0;
let lastClickT=0, lastClickFrame=-1, hintGone=false;

function seedFrames(){
  frameSeeds=[];
  for(let i=0;i<FRAMES;i++){
    const slot = i%4===0?0 : i%4===1?1 : i%4===2?2 : 3;
    const bars=[];
    for(let k=0;k<18;k++){
      bars.push(0.18 + 0.72*Math.abs(Math.sin(i*1.7 + k*0.62 + rollNo*0.3)) * (0.5+0.5*Math.cos(k*0.31+i)));
    }
    frameSeeds.push({slot, bars, code:(i+1<10?'0':'')+(i+1)+'A', label:['VOX A','VOX B','FIELD','CHORD'][slot]});
  }
}

function defaultMarks(){
  marked.fill(false);
  [0,3,5,8,10].forEach(i=>marked[i]=true);
}

function degToSemis(deg){
  const sc=SC[st.scale]||SC.minor;
  const o=Math.floor(deg/sc.length), m=((deg%sc.length)+sc.length)%sc.length;
  return o*12 + sc[m] + (st.key - 5);
}

function geom(){
  const w=cv.w, h=cv.h;
  const padX=Math.max(24, w*0.045);
  const leverW=Math.min(132, Math.max(94, w*0.11));
  const stripX=padX;
  const stripW=w - padX*2 - leverW - 22;
  const stripH=Math.min(270, Math.max(175, h*0.39));
  const stripY=Math.max(115, (h - stripH)*0.52);
  const frameW=stripW/FRAMES;
  const leverBox={x:stripX+stripW+22, y:stripY-18, w:leverW, h:stripH+36};
  const loupeR=Math.min(frameW*0.72, stripH*0.38, 66);
  const loupePx=stripX + clamp(loupe.x, 0.03, 0.97)*stripW;
  const loupePy=stripY + stripH*0.5;
  return {w,h,stripX,stripY,stripW,stripH,frameW,leverBox,loupeR,loupePx,loupePy};
}

function updateBus(snap=false){
  if(!N.mix)return;
  const t=MM.now, tc=snap?0.005:0.09;
  const closed=(dropState==='viewfinder');
  const warm=clamp(st.warmth,0,1);
  N.hp.frequency.setTargetAtTime(closed?(260+warm*320):28,t,tc);
  N.lp.frequency.setTargetAtTime(closed?(3400-warm*1500):19500,t,tc);
  N.vfGain.gain.setTargetAtTime(closed?(0.92+warm*0.15):0.1,t,tc);
  N.wideGain.gain.setTargetAtTime(closed?(0.22-warm*0.12):1.05,t,tc);
  N.mix.gain.setTargetAtTime(st.lv,t,0.03);
}

function fireShutter(t=MM.now+0.004, pitch=0){
  MM.ensure();
  MMX.fire(7,t,{pos:0,semis:pitch+(R()*2-1)*1.2,maxDur:0.18,gain:st.clickLv*0.85,dest:N.pre,fadeIn:0.002,fadeOut:0.035});
}

function fireFrame(idx, subPos=0.15, t=MM.now+0.005, gainMul=1, shortStutter=false){
  MM.ensure();
  const f=frameSeeds[clamp(idx,0,FRAMES-1)];
  const pos=clamp((idx/FRAMES)*0.55 + subPos*0.35, 0, 0.86);
  const deg=Math.round((idx/(FRAMES-1))*st.pitchSpread);
  const semis=f.slot===2 ? (degToSemis(deg%5)*0.5) : degToSemis(deg);
  const gMul=(f.slot<=1?st.voxLv:f.slot===2?st.fieldLv:st.padLv)*gainMul;
  const dur=shortStutter ? clamp(st.sliceLen*0.35,0.06,0.16) : (f.slot===3 ? st.sliceLen*2.4 : st.sliceLen);
  MMX.fire(f.slot,t,{pos,semis,maxDur:Math.max(0.06,dur),gain:gMul*0.95,dest:N.pre,fadeIn:0.005,fadeOut:0.035});
  frameFlash[idx]=1;
  auditions++;
}

function triggerAdvanceDrop(){
  MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
  cranks++;
  lever.pull=1;
  lever.flash=1;
  fireShutter(MM.now+0.003, 3);
  if(dropState==='viewfinder'){
    dropState='drop';
    dropSteps=st.dropBars*16;
    riserVal=0;
    MMX.fire(3,MM.now+0.01,{pos:0.04,semis:degToSemis(0),maxDur:2.6,gain:st.padLv*1.1,dest:N.pre,fadeIn:0.01,fadeOut:0.25});
    MMX.fire(4,MM.now+0.01,{pos:0,semis:0,maxDur:0.45,gain:st.drumLv*1.15,dest:N.pre,fadeIn:0.002,fadeOut:0.04});
    MM.toast('FILM ADVANCED · WIDE DROP OPEN ('+st.dropBars+' BARS)');
  }else{
    dropState='viewfinder';
    dropSteps=0;
    rollNo++;
    seedFrames();
    MM.toast('VIEWFINDER FILTER · ROLL #'+rollNo);
  }
  updateBus(false);
  if(!hintGone){hintGone=true;MM.$('#hint')?.classList.add('gone');}
}

function toggleMark(idx){
  idx=clamp(idx,0,FRAMES-1);
  marked[idx]=!marked[idx];
  fireShutter(MM.now+0.003, marked[idx]?5:-3);
  if(marked[idx]) fireFrame(idx, 0.2, MM.now+0.008, 0.95, false);
  MM.toast((marked[idx]?'MARKED ':'UNMARKED ')+frameSeeds[idx].code);
}

function scrubLoupe(px, isMove){
  MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
  const nx=clamp((px - G.stripX)/G.stripW, 0.01, 0.99);
  const dx=Math.abs(nx - loupe.x);
  loupe.vx=dx*60;
  loupe.x=nx;
  const idx=clamp(Math.floor(nx*FRAMES), 0, FRAMES-1);
  const sub=(nx*FRAMES) - idx;
  const now=MM.now;
  const speedStutter = isMove && dx > (0.018 - st.stutter*0.012);
  const minGap = speedStutter ? Math.max(0.055, 0.14 - st.stutter*0.08) : 0.09;
  if(!isMove || idx!==loupe.frame || (speedStutter && now - loupe.lastFireT > minGap)){
    loupe.frame=idx;
    loupe.flash=1;
    loupe.lastFireT=now;
    riserVal=clamp(riserVal + (speedStutter?0.09:0.05)*st.riser, 0, 1);
    fireFrame(idx, sub, now+0.004, speedStutter?0.85:1.0, speedStutter);
  }
  if(!hintGone){hintGone=true;MM.$('#hint')?.classList.add('gone');}
}

function step(s,t){
  curStep=s%16;
  const g=GROOVES[st.groove]||GROOVES.garage;
  const isDrop=(dropState==='drop');
  if(isDrop && dropSteps>0){
    dropSteps--;
    if(dropSteps===0){dropState='viewfinder';updateBus(false);MM.toast('RETURN TO VIEWFINDER');}
  }
  if(st.groove!=='none'){
    const dMul=isDrop?1.08:0.74;
    if(g.k[curStep]) MMX.fire(4,t,{pos:0,semis:0,maxDur:0.42,gain:st.drumLv*dMul,dest:N.pre,fadeIn:0.002,fadeOut:0.03});
    if(g.s[curStep]) MMX.fire(5,t,{pos:0,semis:0,maxDur:0.28,gain:st.drumLv*0.88*dMul,dest:N.pre,fadeIn:0.002,fadeOut:0.03});
    if(g.h[curStep]) MMX.fire(6,t,{pos:0,semis:0,maxDur:0.12,gain:st.drumLv*0.56*dMul,dest:N.pre,fadeIn:0.001,fadeOut:0.02});
  }
  const fIdx=Math.floor((curStep/16)*FRAMES);
  if(marked[fIdx] && (curStep===Math.round((fIdx/FRAMES)*16) || curStep%4===0)){
    fireFrame(fIdx, (curStep%4)*0.18, t, isDrop?1.0:0.85, false);
  }
  if(isDrop && curStep===0){
    MMX.fire(3,t,{pos:0.05,semis:degToSemis(0),maxDur:2.2,gain:st.padLv*0.95,dest:N.pre,fadeIn:0.01,fadeOut:0.2});
  }
  if(st.autoMark>0 && R()<st.autoMark*0.18){
    const ri=Math.floor(R()*FRAMES);
    marked[ri]=!marked[ri];
  }
}

function hit(x,y,kind,e){
  const lb=G.leverBox;
  const inLever=(x>=lb.x && x<=lb.x+lb.w && y>=lb.y && y<=lb.y+lb.h);
  const inStrip=(x>=G.stripX-20 && x<=G.stripX+G.stripW+20 && y>=G.stripY-28 && y<=G.stripY+G.stripH+28);

  if(kind==='down'){
    if(inLever){
      lever.dragging=true;
      triggerAdvanceDrop();
      return;
    }
    if(inStrip){
      const idx=clamp(Math.floor((x-G.stripX)/G.frameW),0,FRAMES-1);
      const nowMs=performance.now();
      if(y < G.stripY + 26){
        toggleMark(idx);
        return;
      }
      if(idx===lastClickFrame && (nowMs-lastClickT)<320){
        toggleMark(idx);
        lastClickT=0;
        return;
      }
      lastClickT=nowMs; lastClickFrame=idx;
      loupe.dragging=true;
      scrubLoupe(x, false);
    }
  }else if(kind==='move'){
    if(loupe.dragging) scrubLoupe(x, true);
    else if(lever.dragging) lever.pull=clamp((y - lb.y)/lb.h, 0.2, 1);
  }else if(kind==='up'){
    loupe.dragging=false;
    lever.dragging=false;
  }
}

function draw(now){
  cv.fit();
  const dt=clamp(now-(tPrev||now),0.001,0.05);
  tPrev=now;
  G=geom();
  phase+=dt;

  dropAnim+=((dropState==='drop'?1:0)-dropAnim)*Math.min(1,dt*9);
  loupe.flash=Math.max(0,loupe.flash-dt*3.5);
  lever.flash=Math.max(0,lever.flash-dt*3);
  if(!lever.dragging) lever.pull=Math.max(0,lever.pull-dt*3.2);
  riserVal=Math.max(0,riserVal-dt*(dropState==='drop'?0.4:0.12));
  for(let i=0;i<FRAMES;i++) frameFlash[i]=Math.max(0,frameFlash[i]-dt*3.2);

  if(N.riserGain){
    const target=(riserVal>0.18 && dropState==='viewfinder')?(riserVal-0.18)*0.18*st.riser:0;
    N.riserGain.gain.setTargetAtTime(target,MM.now,0.05);
  }
  updateBus(false);

  const g=cv.g, lvl=MM.level?MM.level():0, vj=MMX.vjOn;
  g.fillStyle=vj?'#121315':'#1c1e20';
  g.fillRect(0,0,G.w,G.h);

  g.strokeStyle='rgba(230,231,226,0.045)';g.lineWidth=1;
  for(let x=0;x<G.w;x+=36){g.beginPath();g.moveTo(x,0);g.lineTo(x,G.h);g.stroke();}
  for(let y=0;y<G.h;y+=36){g.beginPath();g.moveTo(0,y);g.lineTo(G.w,y);g.stroke();}

  if(!vj){
    const plateH=46, plateY=G.stripY-66;
    g.fillStyle='#d8d9d4';
    g.fillRect(G.stripX,plateY,G.stripW,plateH);
    g.strokeStyle='#0e1012';g.lineWidth=1.5;g.strokeRect(G.stripX,plateY,G.stripW,plateH);
    g.fillStyle='#181a1c';g.font='700 17px "Barlow Condensed",sans-serif';g.textAlign='left';g.textBaseline='middle';
    g.fillText('MODEL 162 · SHUTTER REEL 35MM CONTACT DECK',G.stripX+14,plateY+plateH*0.5);
    g.fillStyle='#c42828';g.font='600 12px "IBM Plex Mono",monospace';g.textAlign='right';
    const modeTxt=dropState==='drop'?('WIDE DROP · '+Math.ceil(dropSteps/16)+' BARS'):('VIEWFINDER · ROLL #'+rollNo+' · '+marked.filter(Boolean).length+' MARKED');
    g.fillText(modeTxt,G.stripX+G.stripW-14,plateY+plateH*0.5);
  }

  const sx=G.stripX, sy=G.stripY, sw=G.stripW, sh=G.stripH;
  g.fillStyle='#121315';
  g.fillRect(sx-8,sy-6,sw+16,sh+12);
  g.strokeStyle=dropState==='drop'?'#e59a2d':'#5a5d62';
  g.lineWidth=2;g.strokeRect(sx-8,sy-6,sw+16,sh+12);

  const sprockH=16, sprockW=12;
  const countSp=Math.floor(sw/24);
  for(let k=0;k<countSp;k++){
    const hx=sx+6+k*(sw/countSp);
    g.fillStyle='#2a2d30';
    g.fillRect(hx,sy+4,sprockW,sprockH);
    g.fillRect(hx,sy+sh-sprockH-4,sprockW,sprockH);
  }

  const fy=sy+26, fh=sh-52;
  const activeStepFrame=MM.playing?Math.floor((Math.max(0,curStep)/16)*FRAMES):-1;
  for(let i=0;i<FRAMES;i++){
    const fx=sx+i*G.frameW+3, fw=G.frameW-6;
    const f=frameSeeds[i];
    const fl=frameFlash[i];
    const isScan=(i===activeStepFrame);
    g.fillStyle=fl>0.05?('rgba(229,154,45,'+(0.18+fl*0.35)+')'):(isScan?'rgba(196,40,40,0.22)':'#232629');
    g.fillRect(fx,fy,fw,fh);
    g.strokeStyle=marked[i]?'#c42828':(isScan?'#e59a2d':'#484b50');
    g.lineWidth=marked[i]?2:1;
    g.strokeRect(fx,fy,fw,fh);

    const bw=(fw-10)/f.bars.length;
    for(let b=0;b<f.bars.length;b++){
      const bh=f.bars[b]*(fh*0.58)*(1+lvl*0.6+fl*0.5);
      g.fillStyle=marked[i]?'#e59a2d':(fl>0.1?'#f5f5f0':'#8f949a');
      g.fillRect(fx+5+b*bw, fy+fh*0.5-bh*0.5, Math.max(1.5,bw-1.5), bh);
    }

    g.fillStyle=marked[i]?'#c42828':'#a9adb2';
    g.font='600 10px "IBM Plex Mono",monospace';g.textAlign='left';g.textBaseline='top';
    g.fillText(f.code,fx+4,fy+4);
    g.fillStyle='#787d84';g.font='500 9px "IBM Plex Mono",monospace';g.textBaseline='bottom';
    g.fillText(f.label,fx+4,fy+fh-3);

    if(marked[i]){
      g.fillStyle='#c42828';
      g.beginPath();
      g.moveTo(fx+fw*0.5-7,sy+1);
      g.lineTo(fx+fw*0.5+7,sy+1);
      g.lineTo(fx+fw*0.5,sy+14);
      g.closePath();g.fill();
    }
  }

  const lx=G.loupePx, ly=G.loupePy, lr=G.loupeR;
  const glow=g.createRadialGradient(lx,ly,lr*0.1,lx,ly,lr*1.15);
  glow.addColorStop(0,'rgba(229,154,45,'+(0.26+loupe.flash*0.35+lvl*0.25)+')');
  glow.addColorStop(0.75,'rgba(229,154,45,0.08)');
  glow.addColorStop(1,'rgba(229,154,45,0)');
  g.fillStyle=glow;g.beginPath();g.arc(lx,ly,lr*1.15,0,TAU);g.fill();

  g.beginPath();g.arc(lx,ly,lr,0,TAU);
  g.strokeStyle='#111214';g.lineWidth=10;g.stroke();
  g.beginPath();g.arc(lx,ly,lr,0,TAU);
  g.strokeStyle='#d8d9d4';g.lineWidth=2.5;g.stroke();
  g.beginPath();g.arc(lx,ly,lr-7,0,TAU);
  g.strokeStyle='#e59a2d';g.lineWidth=1.2;g.stroke();

  g.strokeStyle='rgba(229,154,45,0.85)';g.lineWidth=1;
  g.beginPath();
  g.moveTo(lx-lr+12,ly);g.lineTo(lx-8,ly);
  g.moveTo(lx+8,ly);g.lineTo(lx+lr-12,ly);
  g.moveTo(lx,ly-lr+12);g.lineTo(lx,ly-8);
  g.moveTo(lx,ly+8);g.lineTo(lx,ly+lr-12);
  g.stroke();
  g.strokeRect(lx-8,ly-8,16,16);

  const lb=G.leverBox;
  g.fillStyle=dropState==='drop'?'#c42828':'#d8d9d4';
  g.fillRect(lb.x,lb.y,lb.w,lb.h);
  g.strokeStyle='#0e1012';g.lineWidth=2;g.strokeRect(lb.x,lb.y,lb.w,lb.h);

  const pivX=lb.x+lb.w*0.5, pivY=lb.y+54;
  const ang=0.35 + lever.pull*1.15 + dropAnim*0.35;
  g.save();g.translate(pivX,pivY);g.rotate(ang);
  g.fillStyle='#2a2d30';g.fillRect(-7,0,14,lb.h*0.48);
  g.fillStyle='#16181a';g.beginPath();g.arc(0,lb.h*0.48,14,0,TAU);g.fill();
  g.strokeStyle='#d8d9d4';g.lineWidth=2;g.stroke();
  g.restore();
  g.fillStyle='#16181a';g.beginPath();g.arc(pivX,pivY,16,0,TAU);g.fill();
  g.strokeStyle='#f5f5f0';g.lineWidth=2;g.stroke();

  g.fillStyle=dropState==='drop'?'#f5f5f0':'#181a1c';
  g.font='700 14px "Barlow Condensed",sans-serif';g.textAlign='center';g.textBaseline='top';
  g.fillText('FILM ADVANCE',pivX,lb.y+12);
  g.font='600 10px "IBM Plex Mono",monospace';g.textBaseline='bottom';
  g.fillText(dropState==='drop'?'DROP ACTIVE':'PULL / ENTER',pivX,lb.y+lb.h-12);

  if(!vj){
    const fy2=sy+sh+32;
    g.fillStyle='#a9adb2';g.font='400 11px "IBM Plex Mono",monospace';g.textAlign='left';g.textBaseline='top';
    g.fillText('FIG. 1  LOUPE: FRAME '+(frameSeeds[loupe.frame]?.code||'01A')+' ('+(frameSeeds[loupe.frame]?.label||'')+')   ·   SHUTTER 1/'+(dropState==='drop'?'500 WIDE':'60 VF')+'   ·   R: NEW ROLL   ·   M: MARK',sx,fy2);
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
const VOW=[[730,1090,2440],[530,1840,2480],[270,2290,3010],[570,840,2410],[300,870,2240]];
function vox(len,contour,vowels,syl,breath){
  let ph=0,lp=0;
  return mk(len,(t,i,sr)=>{
    const k=Math.min(contour.length-1,Math.floor(t/len*contour.length));
    const f=contour[k]*(1+0.012*Math.sin(TAU*5.4*t));
    ph+=f/sr;
    const sv=Math.floor(t/len*syl), fr=(t/len*syl)%1;
    const env=Math.pow(Math.sin(Math.PI*clamp(fr*1.1,0,1)),0.55);
    const V=VOW[vowels[sv%vowels.length]];
    let v=0;
    for(let h=1;h*f<3400;h++){
      const hf=h*f;let a=0;
      for(let q=0;q<3;q++)a+=Math.exp(-Math.pow((hf-V[q])/(95+q*65),2))*[1,0.58,0.28][q];
      v+=(a+0.02)*Math.sin(TAU*h*ph)/Math.sqrt(h);
    }
    lp+=(v+(R()*2-1)*breath-lp)*0.5;
    return lp*env;
  });
}
const FBS={
  vox1:()=>vox(2.4,[220,247,293,261,220,196,247,293],[0,1,2,4,0,3],6,0.06),
  vox2:()=>vox(2.2,[293,349,330,293,349,392,330,293],[2,0,1,3,4],5,0.07),
  field:()=>{let lp=0,hp=0;return mk(2.6,(t)=>{const n=R()*2-1;lp+=(n-lp)*0.08;hp=n-lp;const rain=hp*0.32*(0.6+0.4*Math.sin(TAU*1.7*t));const hum=Math.sin(TAU*84*t)*0.12;return lp*0.7+rain+hum;});},
  pad:()=>mk(2.5,(t)=>{let v=0;[174.61,207.65,261.63,311.13,349.23].forEach((f,j)=>{v+=Math.sin(TAU*f*t)*(1+0.2*Math.sin(TAU*2*f*t))*Math.exp(-t*0.65)*(j?0.72:1);});return v*Math.min(1,t*14);}),
  kick:()=>mk(0.46,(t)=>Math.sin(TAU*(46*t+98*(1-Math.exp(-t*34))/34))*Math.exp(-t*7.5)+((R()*2-1)*Math.exp(-t*260))*0.26),
  snare:()=>mk(0.28,(t)=>(R()*2-1)*Math.exp(-t*24)*0.85+Math.sin(TAU*210*t)*Math.exp(-t*36)*0.5),
  hat:()=>{let p=0;return mk(0.1,(t)=>{const x=R()*2-1,y=x-p;p=x;return y*Math.exp(-t*52);});},
  shutter:()=>mk(0.18,(t)=>Math.sin(TAU*1620*t)*Math.exp(-t*60)*0.55+(R()*2-1)*Math.exp(-t*80)*0.9+Math.sin(TAU*420*t)*Math.exp(-t*42)*0.45)
};

const cfg={
  bpm:128,div:4,swing:0.15,step,draw,
  start:()=>{},
  stop:()=>{dropSteps=0;},
  onSamples:list=>{MMX.assign(list);},
  key:e=>{
    if(MMX.key(e))return;
    const k=e.key.toLowerCase();
    if(k==='g')side();
    else if(k==='m')toggleMark(loupe.frame);
    else if(k==='enter')triggerAdvanceDrop();
    else if(k==='r'){rollNo++;seedFrames();defaultMarks();MM.toast('LOADED ROLL #'+rollNo);}
    else if(k==='arrowright'){loupe.x=clamp(loupe.x+1/FRAMES,0.02,0.98);scrubLoupe(G.stripX+loupe.x*G.stripW,false);}
    else if(k==='arrowleft'){loupe.x=clamp(loupe.x-1/FRAMES,0.02,0.98);scrubLoupe(G.stripX+loupe.x*G.stripW,false);}
  },
  setup(){
    MM.ensure();
    const c=MM.ctx;
    N.mix=c.createGain();N.mix.gain.value=st.lv;N.mix.connect(MM.out);
    N.pre=c.createGain();
    N.hp=c.createBiquadFilter();N.hp.type='highpass';N.hp.frequency.value=320;N.hp.Q.value=0.7;
    N.lp=c.createBiquadFilter();N.lp.type='lowpass';N.lp.frequency.value=2400;N.lp.Q.value=1.1;
    N.sat=c.createWaveShaper();
    const curve=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/511.5-1;curve[i]=Math.tanh(x*2.1)/Math.tanh(2.1);}
    N.sat.curve=curve;
    N.vfGain=c.createGain();N.vfGain.gain.value=0.95;
    N.wideGain=c.createGain();N.wideGain.gain.value=0.18;
    N.pre.connect(N.hp);N.hp.connect(N.lp);N.lp.connect(N.sat);N.sat.connect(N.vfGain);N.vfGain.connect(N.mix);
    N.pre.connect(N.wideGain);N.wideGain.connect(N.mix);

    const o1=c.createOscillator(),o2=c.createOscillator();
    o1.frequency.value=392;o2.frequency.value=587.33;
    N.riserGain=c.createGain();N.riserGain.gain.value=0;
    o1.connect(N.riserGain);o2.connect(N.riserGain);N.riserGain.connect(N.pre);
    o1.start();o2.start();

    Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());
    cv=MM.canvas('#cv');
    seedFrames();
    defaultMarks();
    G=geom();
    updateBus(true);

    MMX.init({
      state:st,
      slots:[
        ['Voice memo A','vox1'],
        ['Voice memo B','vox2'],
        ['Street / rain reel','field'],
        ['Euphoric chord pad','pad'],
        ['Kick','kick'],
        ['Rim / snare','snare'],
        ['Shuffled hat','hat'],
        ['Shutter & wind','shutter']
      ].map(([label,kind],i)=>({label,kind,rv:[0.2,0.2,0.26,0.34,0,0.1,0.03,0.06][i],dl:[0.14,0.14,0.08,0.18,0,0,0,0.04][i],gain:[0.95,0.95,0.78,0.76,1,0.86,0.62,0.68][i]})),
      onSlot:i=>{MMX.fire(i,MM.now+0.02,{maxDur:1.2,dest:N.pre});},
      factory:fac(),
      keys:[
        ['drag loupe across strip','audition, scrub and micro-stutter 35mm audio frames'],
        ['double-click frame or M','toggle red frame-select notch for the groove'],
        ['pull lever or Enter','wind film forward into wide-stereo drop'],
        ['Left / Right arrows','step loupe one frame at a time'],
        ['R','load a fresh 35mm exposure roll'],
        ['G','open or close settings drawer'],
        ['D','open sample deck with S and E trim handles'],
        ['F','full-screen viewfinder VJ mode']
      ]
    });
    MMX.vj('#view');
    const C=[0,1,2,3].map(k=>MM.$('#c'+k));
    MMX.ctl(C[0],'sliceLen',{label:'Slice length',min:0.12,max:1.1});
    MMX.ctl(C[0],'stutter',{label:'Micro-stutter sens',min:0,max:1});
    MMX.ctl(C[0],'warmth',{label:'Viewfinder warmth',min:0,max:1});
    MMX.ctl(C[0],'pitchSpread',{label:'Pitch spread (deg)',min:1,max:12,step:1});
    MMX.ctl(C[1],'dropBars',{label:'Drop length (bars)',min:1,max:16,step:1});
    MMX.ctl(C[1],'riser',{label:'Riser intensity',min:0,max:1});
    MMX.ctl(C[1],'autoMark',{label:'Auto-mark drift',min:0,max:1});
    MMX.ctl(C[2],'groove',{type:'select',label:'Groove',options:[['garage','UK garage'],['house','house'],['breakbeat','breakbeat'],['none','none']]});
    MMX.ctl(C[2],'tempo',{label:'Tempo',min:96,max:148,step:1,cc:1,on:v=>MM.bpm=v});
    MMX.ctl(C[2],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});
    MMX.ctl(C[2],'scale',{type:'select',label:'Scale',options:[['minor','minor'],['dorian','dorian'],['major','major'],['minpent','minor pentatonic'],['penta','major pentatonic']]});
    [['voxLv','Voice memos'],['fieldLv','Field reel'],['padLv','Chord pad'],['drumLv','Drums'],['clickLv','Shutter click'],['lv','Master level']].forEach(([k,l])=>MMX.ctl(C[3],k,{label:l,min:0,max:1.5}));
    MM.drag(MM.$('#cv'),hit);
    MM.$('#gear').onclick=()=>side();
  }
};
function fac(){
  const b0=JSON.parse(JSON.stringify(st)),P0=o=>({full:{params:Object.assign({},b0,o),extra:null}});
  return{
    'UK garage contact sheet (default)':{},
    'House, 8-bar euphoric wind':P0({groove:'house',dropBars:8,tempo:124,warmth:0.6}),
    'Rapid micro-stutter breakbeat':P0({groove:'breakbeat',stutter:0.9,sliceLen:0.22,tempo:136}),
    'Warm rainy viewfinder dub':P0({warmth:0.95,scale:'dorian',sliceLen:0.65,tempo:118}),
    'Optical loupe scanner only':P0({groove:'none',stutter:0.8,sliceLen:0.55,tempo:110})
  };
}
MM.init(cfg);
