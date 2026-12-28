/*META
{"title": "Bean Machine", "deep": true, "category": "generative systems", "date": "2026-12-28",
"interaction": "Releasing balls into a bean machine (quincunx) and nudging its pins: click the hopper, or drag a ball out of it, to release a ball that falls under gravity and bounces left or right off each row of pins. Every pin strike sounds a soft tick from the ball's voice, and landing in one of nine bins plays that bin's tape loop fragment, pitched by the bin. Drag any pin sideways to move it, which biases where balls bounce, so the pile of balls in the bins, and the music, slowly changes shape. Balls that have landed stay in the bins as a growing histogram; click a bin to empty it. An oblique tending card on the right suggests a small change to make.",
"interaction_family": "Releasing balls into a bean machine and nudging its pins",
"kicker": "GENERATIVE SYSTEMS · THE BEAN MACHINE, CHANCE PATHS AND GARDENING BY NUDGING PINS",
"bpm": 72,
"idea": "A bean machine, or quincunx, is a board of staggered pins. Balls dropped from the top bounce left or right at each pin, and after many rows they pile up in bins as a bell-shaped curve, even though every single bounce is unpredictable. As a generative music system it works like a garden: you release a few balls, listen to where chance takes them, and tend the result by nudging pins rather than placing every note. Unequal tape loops in the bins keep cycling at different lengths, so the pattern drifts and rewards both listening and ignoring.",
"controls": "7 slots (three ball voices, two bin loop fragments, bell tone and pin tick); tempo, key and scale; gravity, bounce randomness, pin bias, auto-release rate, loop lengths; levels; oblique tending cards; full-screen WPA poster VJ view.",
"how": "A bean machine board with staggered pins and nine bins stands in the middle of a poster. Click the hopper at the top, or drag a ball out of it, to release a ball. It falls and bounces off the pins, ticking softly at each strike, and lands in a bin, where it plays that bin's loop fragment. Drag any pin left or right to nudge it: balls that meet a shifted pin are more likely to bounce to one side, so you shape the pile without choosing notes. Landed balls stack up in the bins as a histogram; click a bin to empty it and hear its loop. Each bin also runs a tape loop of its own length, so the texture keeps changing. Click the oblique tending card on the right for a suggestion, and click it again for another. Keys: B releases a ball, C draws a card, X empties all bins. Settings (G) hold gravity, chance, tempo and tuning; the deck (D) holds your sounds with S and E trim handles; F is the full-screen view.",
"play": "You never place a note directly. You release, watch the bounces, and nudge pins so the probabilities lean somewhere new. The histogram that grows in the bins is both the picture of chance and the memory of what has sounded.",
"fonts": "family=Alfa+Slab+One&family=Oswald:wght@400;600",
"manifesto": {"name": "Generative systems: the bean machine (quincunx), chance paths through pins, binomial piles, unequal tape loops and gardening by nudging", "short": "The bean machine (quincunx) as a generative system", "author": "Inspired by the bean machine demonstrated in the 1870s to show the binomial distribution, and by generative and ambient studio practice that treats a system as a garden to tend", "year": "1870s onwards", "where": "Lecture demonstrations and generative studios",
 "ideas": [
  "In our words: many small independent chances, each a bounce left or right, add up to a predictable bell-shaped pile.",
  "In our words: no single ball's path can be foretold, yet the shape of many paths can.",
  "In our words: moving one pin slightly changes the odds downstream, a small act of tending with large cumulative effects.",
  "In our words: loops of unequal length drift past each other, so a generative piece never repeats exactly and can be listened to or ignored.",
  "In our words: an oblique prompt card suggests a change of approach rather than a setting, keeping the gardener curious."
 ],
 "quotes": [],
 "system": "Balls are simulated with gravity, velocity and collisions against staggered rows of pins. At each collision the bounce direction depends on which side of the pin the ball hits, plus a random term and the pin's own sideways offset. Pin strikes fire a short tick; landings fire the bin's slot, pitched by bin position in the chosen scale, and add to that bin's count, which sets how often its unequal-length loop repeats. Oblique cards apply small changes such as shifting a row of pins or changing loop lengths."},
"design": {"name": "WPA silkscreen travel poster: flat bold colour shapes, simplified monumental forms, strong diagonal composition, limited palette of cream, brick red, navy and ochre, and heavy slab-serif or gothic lettering (United States, late 1930s)", "short": "WPA silkscreen travel poster",
 "hallmarks": [
  "Flat unmodulated colour areas with crisp edges and no gradients, here the board, bins and sky",
  "Limited palette of cream, brick red, navy and ochre",
  "Simplified monumental shapes and strong diagonals, here the triangular field of pins",
  "Heavy slab-serif title lettering with wide gothic captions"
 ],
 "works": [
  "National park silkscreen travel posters produced by the WPA Federal Art Project (late 1930s)",
  "WPA poster division exhibition and public health posters (1936 to 1941)",
  "Silkscreen posters of American civic buildings and dams from the same poster divisions"
 ]},
"try": [
 "Load three short vocal or instrument fragments into slots 1 to 3 through the deck (D), trim each with the S and E handles, then release a handful of balls and listen to how the bins share them out.",
 "Put a field recording into slot 4 and a sustained chord into slot 5, nudge the pins in the top rows to one side, and let the unequal loops drift while you do something else.",
 "Draw an oblique card, follow its suggestion, then record a few minutes with REC and use the quiet passages as ambient beds."
]}
*/
/*CSS
:root{--bg:#f1e6cf;--fg:#1c2740;--acc:#b5432f;--bar-bg:#1c2740;--bar-fg:#f1e6cf;--bar-font:'Oswald',sans-serif;--learn-font:'Oswald',sans-serif;--learn-bg:#f1e6cf;--deck-bg:#f1e6cf;--deck-fg:#1c2740}
#view{position:absolute;inset:0;overflow:hidden;background:#f1e6cf}#cv{position:absolute;inset:0;width:100%;height:100%;cursor:pointer;touch-action:none}
#hint{position:absolute;left:50%;top:12px;transform:translateX(-50%);background:#b5432f;color:#f7efdc;font:600 13px 'Oswald',sans-serif;letter-spacing:.06em;padding:6px 16px;border:2px solid #1c2740;box-shadow:4px 4px 0 #1c2740;pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear{position:absolute;left:16px;top:12px;z-index:21;font:600 13px 'Oswald',sans-serif;letter-spacing:.14em;background:#f1e6cf;color:#1c2740;border:2px solid #1c2740;padding:4px 12px;cursor:pointer;box-shadow:3px 3px 0 #b5432f}
#side{position:absolute;left:0;top:0;bottom:0;width:330px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:54px 14px 16px;background:#f1e6cf;border-right:3px solid #1c2740;font:14px 'Oswald',sans-serif;color:#1c2740}#side.open{transform:none}
#side h3{font:400 18px 'Alfa Slab One',serif;letter-spacing:.04em;text-transform:uppercase;color:#b5432f;margin:14px 0 6px;border-bottom:2px solid #1c2740;padding-bottom:2px}
#side .mmx-ctl{grid-template-columns:138px 1fr 44px;font:13px 'Oswald',sans-serif}#side .mmx-ctl select{grid-column:2/4;min-width:0}
#mm-learn-dlg h2{font:400 28px/1.15 'Alfa Slab One',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:62px;bottom:auto;left:auto;right:24px;transform:none}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Bean Machine: a board of staggered pins with nine bins. Click the hopper to release a ball that bounces down into a bin, drag pins sideways to bias the bounces, click a bin to empty it"></canvas>
<div id="hint">Click the hopper to release a ball · Drag pins sideways to bias the bounces · Click a bin to empty it</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><h3>board &amp; chance</h3><div id="c0"></div><h3>tempo &amp; tuning</h3><div id="c1"></div><h3>levels</h3><div id="c2"></div></div>
*/
const TAU=Math.PI*2, clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), R=Math.random;
const NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const SC={minor:[0,2,3,5,7,8,10],dorian:[0,2,3,5,7,9,10],major:[0,2,4,5,7,9,11],penta:[0,2,4,7,9],lydian:[0,2,4,6,7,9,11]};
const CARDS=[
  'Move the top pin and listen for a minute before touching anything else.',
  'Make the loops longer than you think they should be.',
  'Empty the fullest bin.',
  'Let one ball decide the next change.',
  'Nudge a pin back towards the centre.',
  'Favour the quiet bins.',
  'Change nothing and count the landings on the left.',
  'Release three balls at once and follow only one.'
];
const st={gravity:0.6, chance:0.5, bias:0, autoRate:0.35, loopLen:1, tempo:72, key:0, scale:'lydian', ballLv:0.9, loopLv:0.55, tickLv:0.35, lv:0.95};
const ROWS=8, BINS=9;
let cv, G={}, N={}, pins=[], balls=[], landed=Array(BINS).fill(0), drag=null, hintGone=false, tPrev=0, phase=0;
let released=0, landings=0, pinHits=0, emptied=0, cardIdx=-1, cardDraws=0, autoT=0, loopT=Array(BINS).fill(0), binFlash=Array(BINS).fill(0), heldBall=null;
const LOOPLEN=[3,5,7,4,9,2,6,8,11];

function degToSemis(deg){const sc=SC[st.scale]||SC.lydian;const o=Math.floor(deg/sc.length), m=((deg%sc.length)+sc.length)%sc.length;return o*12+sc[m]+st.key;}
function hideHint(){if(!hintGone){hintGone=true;MM.$('#hint')?.classList.add('gone');}}
function audio(){MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();}

function geom(){
  const w=cv.w,h=cv.h;
  const bw=Math.min(w*0.56, 640), bh=Math.min(h*0.78, 600);
  const bx=(w-bw)*0.46, by=Math.max(64,h*0.1);
  const top=by+58, bottom=by+bh-92;
  const binW=bw/(BINS+0.4), cx=bx+bw/2;
  return {w,h,bx,by,bw,bh,top,bottom,binW,cx,hopper:{x:cx,y:by+30},card:{x:bx+bw+28,y:by+40,w:Math.min(220,w-(bx+bw+44)),h:150}};
}
function initPins(){
  pins=[];
  const rowH=(G.bottom-G.top)/ROWS;
  for(let r=0;r<ROWS;r++){
    const n=r+1, y=G.top+rowH*(r+0.5);
    for(let k=0;k<n;k++){ const x=G.cx+(k-(n-1)/2)*G.binW; pins.push({r,k,x0:x,x,y,off:0,flash:0}); }
  }
}
function releaseBall(x){
  audio(); hideHint();
  balls.push({x:(x??G.cx)+(R()-0.5)*6,y:G.hopper.y+14,vx:(R()-0.5)*20,vy:0,voice:released%3,hit:new Set(),alive:true,trail:[]});
  released++;
  MM.tone(880,MM.now,0.04,{gain:0.06*st.tickLv,dest:N.pre});
}
function land(b){
  const bin=clamp(Math.floor((b.x-(G.cx-G.binW*BINS/2))/G.binW),0,BINS-1);
  landed[bin]++; landings++; binFlash[bin]=1;
  const slot=3+(bin%2), semis=degToSemis(bin-4);
  MMX.fire(slot,MM.now+0.005,{pos:(bin*0.11)%0.7,semis,maxDur:0.9,gain:st.ballLv*0.8,pan:(bin-4)/5,dest:N.pre,fadeOut:0.2});
  MMX.fire(b.voice,MM.now+0.01,{semis:degToSemis(bin-4)+12,maxDur:0.5,gain:st.ballLv*0.45,pan:(bin-4)/5,dest:N.pre,fadeOut:0.15});
  b.alive=false; b.bin=bin;
}
function emptyBin(bin){ if(landed[bin]>0){ emptied++; MMX.fire(5,MM.now,{semis:degToSemis(bin-4),maxDur:1.2,gain:0.5,dest:N.pre,fadeOut:0.4}); } landed[bin]=0; }
function drawCard(){
  cardIdx=(cardIdx+1+Math.floor(R()*2))%CARDS.length; cardDraws++; audio();
  MMX.fire(5,MM.now,{semis:degToSemis(cardIdx),maxDur:1.6,gain:0.45,dest:N.pre,fadeIn:0.05,fadeOut:0.6});
  const c=cardIdx;
  if(c===0||c===4){ const p=pins[0]; p.off=clamp(p.off+(c===0?10:-p.off),-G.binW*0.4,G.binW*0.4); }
  if(c===1) st.loopLen=clamp(st.loopLen*1.3,0.5,2.5);
  if(c===2){ let m=0; landed.forEach((v,i)=>{if(v>landed[m])m=i;}); emptyBin(m); }
  if(c===5) st.bias=0;
  MMX.refresh();
  hideHint();
}

function hit(x,y,kind,e){
  if(kind==='down'){
    const cd=G.card; if(cd.w>60 && x>cd.x&&x<cd.x+cd.w&&y>cd.y&&y<cd.y+cd.h){ drawCard(); return; }
    if(Math.hypot(x-G.hopper.x,y-G.hopper.y)<46){ drag={kind:'hopper',x,y}; heldBall={x,y}; return; }
    let bp=-1,bd=22; pins.forEach((p,i)=>{const d=Math.hypot(x-p.x,y-p.y); if(d<bd){bd=d;bp=i;}});
    if(bp>=0){ drag={kind:'pin',i:bp}; return; }
    if(y>G.bottom && y<G.by+G.bh && x>G.bx && x<G.bx+G.bw){ const bin=clamp(Math.floor((x-(G.cx-G.binW*BINS/2))/G.binW),0,BINS-1); emptyBin(bin); return; }
    if(x>G.bx&&x<G.bx+G.bw&&y>G.by&&y<G.bottom){ releaseBall(clamp(x,G.cx-G.binW,G.cx+G.binW)); return; }
    return;
  }
  if(!drag)return;
  if(kind==='move'){
    if(drag.kind==='pin'){ const p=pins[drag.i]; p.off=clamp(x-p.x0,-G.binW*0.42,G.binW*0.42); p.x=p.x0+p.off; }
    else if(drag.kind==='hopper'){ heldBall={x:clamp(x,G.cx-G.binW*1.5,G.cx+G.binW*1.5),y}; }
  }else if(kind==='up'){
    if(drag.kind==='hopper'){ releaseBall(heldBall?heldBall.x:G.cx); heldBall=null; }
    if(drag.kind==='pin'){ audio(); MM.noise(MM.now,0.03,{freq:3000,gain:0.08,dest:N.pre}); }
    drag=null;
  }
}

function physics(dt){
  const grav=500+st.gravity*1400, pr=7;
  for(const b of balls){
    if(!b.alive)continue;
    b.vy+=grav*dt; b.vy=Math.min(b.vy,900);
    b.x+=b.vx*dt; b.y+=b.vy*dt; b.vx*=0.995;
    for(let i=0;i<pins.length;i++){
      const p=pins[i]; if(b.hit.has(i))continue;
      const dx=b.x-p.x, dy=b.y-p.y, d=Math.hypot(dx,dy);
      if(d<pr+6 && b.vy>0){
        b.hit.add(i); p.flash=1;
        let side=dx>=0?1:-1; if(Math.abs(dx)<1.2) side=R()<0.5+st.bias*0.4?1:-1;
        if(R()<st.chance*0.25) side=-side;
        b.vx=side*(110+R()*90) + p.off*3.2; b.vy=Math.abs(b.vy)*0.25+30;
        b.y=p.y+pr+6.5;
        pinHits++;
        MMX.fire(6,MM.now,{semis:degToSemis(p.r-3)+12,maxDur:0.06,gain:st.tickLv*0.5,pan:clamp((p.x-G.cx)/(G.bw/2),-1,1),dest:N.pre});
      }
    }
    const L=G.cx-G.binW*BINS/2, Rr=G.cx+G.binW*BINS/2;
    if(b.x<L+6){b.x=L+6;b.vx=Math.abs(b.vx)*0.5;} if(b.x>Rr-6){b.x=Rr-6;b.vx=-Math.abs(b.vx)*0.5;}
    if(b.y>=G.bottom-8-landed[clamp(Math.floor((b.x-L)/G.binW),0,BINS-1)]*9) land(b);
  }
  balls=balls.filter(b=>b.alive);
}

function loopsTick(dt){
  if(!MM.playing)return;
  for(let i=0;i<BINS;i++){
    loopT[i]-=dt;
    if(loopT[i]<=0){
      loopT[i]=LOOPLEN[i]*0.5*st.loopLen*(60/st.tempo)*0.5;
      if(landed[i]>0){ const slot=3+(i%2); MMX.fire(slot,MM.now+0.01,{pos:(i*0.07)%0.6,semis:degToSemis(i-4)-12,maxDur:0.6+landed[i]*0.1,gain:st.loopLv*Math.min(1,0.3+landed[i]*0.15),pan:(i-4)/5,dest:N.pre,fadeIn:0.05,fadeOut:0.3}); }
    }
  }
}
function step(s,t){ /* timing handled in draw for balls; gentle bell on bar starts while playing */ if(s%16===0){ MMX.fire(5,t,{semis:degToSemis((s/16)%5),maxDur:2.5,gain:0.18*st.loopLv,dest:N.pre,fadeIn:0.2,fadeOut:1.2}); } }

function draw(now){
  cv.fit(); const dt=clamp(now-(tPrev||now),0.001,0.04); tPrev=now; phase+=dt;
  const old=G.bw; G=geom(); if(!pins.length||Math.abs((old||0)-G.bw)>0.5){ const offs=pins.map(p=>p.off); initPins(); pins.forEach((p,i)=>{p.off=offs[i]||0;p.x=p.x0+p.off;}); }
  physics(dt); loopsTick(dt);
  if(MM.playing && st.autoRate>0.01){ autoT-=dt; if(autoT<=0){ autoT=(1.1-st.autoRate)*(1.5+R()*2); releaseBall(); } }
  pins.forEach(p=>p.flash=Math.max(0,p.flash-dt*4)); binFlash=binFlash.map(v=>Math.max(0,v-dt*3));
  if(N.mix)N.mix.gain.setTargetAtTime(st.lv,MM.now,0.03);
  const g=cv.g, w=G.w, h=G.h, vj=MMX.vjOn, lv=MMX.level?MMX.level().rms:0;
  g.fillStyle='#f1e6cf'; g.fillRect(0,0,w,h);
  // poster sky bands
  g.fillStyle='#2b3d63'; g.fillRect(0,0,w,h*0.2);
  g.fillStyle='#d9a441'; g.beginPath(); g.arc(w*0.86,h*0.2,Math.min(90,w*0.07),Math.PI,0); g.fill();
  // board
  g.fillStyle='#f7efdc'; g.fillRect(G.bx,G.by,G.bw,G.bh); g.strokeStyle='#1c2740'; g.lineWidth=5; g.strokeRect(G.bx,G.by,G.bw,G.bh);
  // hopper
  g.fillStyle='#b5432f'; g.beginPath(); g.moveTo(G.cx-52,G.hopper.y-22); g.lineTo(G.cx+52,G.hopper.y-22); g.lineTo(G.cx+14,G.hopper.y+18); g.lineTo(G.cx-14,G.hopper.y+18); g.closePath(); g.fill(); g.lineWidth=3; g.stroke();
  g.fillStyle='#f7efdc'; g.beginPath(); g.arc(G.hopper.x,G.hopper.y-4,9,0,TAU); g.fill();
  if(heldBall){ g.fillStyle='#d9a441'; g.beginPath(); g.arc(heldBall.x,heldBall.y,9,0,TAU); g.fill(); g.stroke(); }
  // pins
  pins.forEach(p=>{ g.fillStyle=p.flash>0?'#b5432f':'#1c2740'; g.beginPath(); g.arc(p.x,p.y,5+p.flash*3,0,TAU); g.fill(); if(Math.abs(p.off)>1){ g.strokeStyle='#b5432f'; g.lineWidth=2; g.beginPath(); g.moveTo(p.x0,p.y+9); g.lineTo(p.x,p.y+9); g.stroke(); } });
  // balls
  balls.forEach(b=>{ g.fillStyle=['#b5432f','#2b3d63','#d9a441'][b.voice]; g.beginPath(); g.arc(b.x,b.y,8,0,TAU); g.fill(); g.strokeStyle='#1c2740'; g.lineWidth=2; g.stroke(); });
  // bins
  const L=G.cx-G.binW*BINS/2;
  for(let i=0;i<=BINS;i++){ const x=L+i*G.binW; g.strokeStyle='#1c2740'; g.lineWidth=3; g.beginPath(); g.moveTo(x,G.bottom-4); g.lineTo(x,G.by+G.bh-6); g.stroke(); }
  g.fillStyle='#1c2740'; g.fillRect(G.bx,G.bottom-6,G.bw,3);
  for(let i=0;i<BINS;i++){
    const x=L+i*G.binW;
    for(let k=0;k<landed[i];k++){ const yy=G.bottom+6-k*9; if(yy<G.bottom-80)break; g.fillStyle=['#b5432f','#2b3d63','#d9a441'][(i+k)%3]; g.fillRect(x+4,yy-7,G.binW-8,7); }
    if(binFlash[i]>0){ g.fillStyle='rgba(217,164,65,'+(binFlash[i]*0.5)+')'; g.fillRect(x+2,G.bottom-80,G.binW-4,G.by+G.bh-6-G.bottom+80); }
    g.fillStyle='#1c2740'; g.font='600 12px "Oswald",sans-serif'; g.textAlign='center'; g.fillText(String(landed[i]), x+G.binW/2, G.by+G.bh-12);
  }
  if(!vj){
    g.fillStyle='#1c2740'; g.font='400 30px "Alfa Slab One",serif'; g.textAlign='left'; g.fillText('BEAN MACHINE', 24, h-62);
    g.font='600 13px "Oswald",sans-serif'; g.fillText('CHANCE PATHS · UNEQUAL LOOPS · GARDENING BY NUDGING', 24, h-40);
    g.fillStyle='#1c2740'; g.font='600 13px "Oswald",sans-serif';
    g.textAlign='right'; g.fillText('RELEASED '+released+' · LANDED '+landings+' · PIN STRIKES '+pinHits, w-24, h-22); g.textAlign='left';
    // oblique card
    const c=G.card;
    if(c.w>60){
      g.fillStyle='#f7efdc'; g.fillRect(c.x,c.y,c.w,c.h); g.strokeStyle='#1c2740'; g.lineWidth=3; g.strokeRect(c.x,c.y,c.w,c.h);
      g.fillStyle='#b5432f'; g.fillRect(c.x,c.y,c.w,26);
      g.fillStyle='#f7efdc'; g.font='600 13px "Oswald",sans-serif'; g.textAlign='left'; g.fillText('OBLIQUE TENDING CARD', c.x+10, c.y+18);
      g.fillStyle='#1c2740'; g.font='600 15px "Oswald",sans-serif';
      const txt=cardIdx<0?'Click this card for a tending suggestion.':CARDS[cardIdx];
      wrap(g,txt,c.x+12,c.y+52,c.w-24,20);
    }
  } else {
    g.fillStyle='#f1e6cf'; g.font='400 '+Math.round(40+lv*60)+'px "Alfa Slab One",serif'; g.textAlign='center'; g.fillText('BEAN MACHINE', w/2, h*0.08);
  }
}
function wrap(g,txt,x,y,maxW,lh){const words=txt.split(' ');let line='';for(const wd of words){const t=line?line+' '+wd:wd;if(g.measureText(t).width>maxW&&line){g.fillText(line,x,y);y+=lh;line=wd;}else line=t;}if(line)g.fillText(line,x,y);}
function side(){MM.$('#side').classList.toggle('open');}
function mk(len,fn){const sr=MM.ctx.sampleRate,n=Math.floor(len*sr),b=MM.ctx.createBuffer(1,n,sr),d=b.getChannelData(0);let mx=0;for(let i=0;i<n;i++){const v=fn(i/sr,i,sr);d[i]=v;if(Math.abs(v)>mx)mx=Math.abs(v);}if(mx>0.001){const s=0.88/mx;for(let i=0;i<n;i++)d[i]*=s;}return b;}
const FBS={
  ballA:()=>mk(1.2,(t)=>(Math.sin(TAU*261.6*t)+0.4*Math.sin(TAU*523*t))*Math.min(1,t*40)*Math.exp(-t*2.2)),
  ballB:()=>mk(1.2,(t)=>(Math.sin(TAU*329.6*t)+0.35*Math.sin(TAU*660*t)+0.2*Math.sin(TAU*990*t))*Math.min(1,t*30)*Math.exp(-t*1.8)),
  ballC:()=>mk(1.4,(t)=>(Math.sin(TAU*196*t)+0.5*Math.sin(TAU*294*t))*Math.min(1,t*12)*Math.exp(-t*1.2)),
  loopA:()=>mk(2.0,(t)=>(Math.sin(TAU*130.8*t)+0.3*Math.sin(TAU*196*t)+0.2*Math.sin(TAU*261.6*t))*Math.min(1,t*4)*Math.exp(-t*0.7)),
  loopB:()=>mk(2.2,(t)=>(Math.sin(TAU*174.6*t)+0.3*Math.sin(TAU*220*t)+0.15*Math.sin(TAU*349*t))*Math.min(1,t*3)*Math.exp(-t*0.6)),
  bell:()=>mk(2.6,(t)=>(Math.sin(TAU*523*t)+0.4*Math.sin(TAU*1411*t)*Math.exp(-t*3)+0.2*Math.sin(TAU*2093*t)*Math.exp(-t*5))*Math.exp(-t*1.1)),
  tick:()=>mk(0.08,(t)=>(R()*2-1)*Math.exp(-t*90)*0.6+Math.sin(TAU*1800*t)*Math.exp(-t*70)*0.5)
};
const cfg={
  bpm:72,div:2,swing:0,step,draw,
  start:()=>{ if(landings===0){ releaseBall(); setTimeout(()=>releaseBall(),500); } },
  stop:()=>{},
  onSamples:list=>{MMX.assign(list);},
  key:e=>{
    if(MMX.key(e))return;
    const k=e.key.toLowerCase();
    if(k==='g')side();
    else if(k==='b')releaseBall();
    else if(k==='c')drawCard();
    else if(k==='x'){landed=Array(BINS).fill(0); emptied++;}
  },
  setup(){
    MM.ensure(); const c=MM.ctx;
    N.mix=c.createGain(); N.mix.gain.value=st.lv; N.mix.connect(MM.out);
    N.pre=c.createGain(); N.pre.connect(N.mix);
    const rv=c.createGain(); rv.gain.value=0.35; N.pre.connect(rv); rv.connect(MM.rev);
    Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());
    cv=MM.canvas('#cv'); G=geom(); initPins();
    MMX.init({
      state:st,
      slots:[['Ball voice A','ballA'],['Ball voice B','ballB'],['Ball voice C','ballC'],['Bin loop A','loopA'],['Bin loop B','loopB'],['Bell tone','bell'],['Pin tick','tick']]
        .map(([label,kind],i)=>({label,kind,rv:[0.3,0.3,0.35,0.45,0.45,0.5,0.1][i],dl:[0.12,0.12,0.1,0.2,0.2,0.2,0][i],gain:[0.9,0.9,0.9,0.85,0.85,0.8,0.6][i]})),
      onSlot:i=>{MMX.fire(i,MM.now+0.02,{maxDur:1.4,dest:N.pre});},
      factory:fac(),
      midi:(n,v,on)=>{ if(on) releaseBall(); },
      midiHelp:'Any note releases a ball into the bean machine. Any settings slider can be mapped with MIDI learn.',
      keys:[['click hopper or board','release a ball'],['drag a pin sideways','bias where balls bounce'],['click a bin','empty it'],['click the card','draw an oblique tending card'],['B','release a ball'],['C','draw a card'],['X','empty all bins'],['G','settings drawer'],['D','sample deck with S and E trim handles'],['F','full-screen poster VJ mode']]
    });
    MMX.vj('#view');
    const C=[0,1,2].map(k=>MM.$('#c'+k));
    MMX.ctl(C[0],'gravity',{label:'Gravity',min:0.1,max:1.2});
    MMX.ctl(C[0],'chance',{label:'Bounce randomness',min:0,max:1});
    MMX.ctl(C[0],'bias',{label:'Lean (left to right)',min:-1,max:1});
    MMX.ctl(C[0],'autoRate',{label:'Auto-release (playing)',min:0,max:1});
    MMX.ctl(C[0],'loopLen',{label:'Loop length factor',min:0.5,max:2.5});
    MMX.ctl(C[1],'tempo',{label:'Tempo',min:40,max:120,step:1,on:v=>MM.bpm=v});
    MMX.ctl(C[1],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});
    MMX.ctl(C[1],'scale',{type:'select',label:'Scale',options:[['lydian','lydian'],['major','major'],['minor','minor'],['dorian','dorian'],['penta','pentatonic']]});
    [['ballLv','Balls and landings'],['loopLv','Bin loops'],['tickLv','Pin ticks'],['lv','Master level']].forEach(([k,l])=>MMX.ctl(C[2],k,{label:l,min:0,max:1.5}));
    MM.drag(MM.$('#cv'),hit);
    MM.$('#gear').onclick=()=>side();
  }
};
function fac(){
  const b0=JSON.parse(JSON.stringify(st)),P0=o=>({full:{params:Object.assign({},b0,o),extra:null}});
  return{
    'Evening lecture board (default)':{},
    'Slow drift, long loops':P0({loopLen:2,autoRate:0.2,tempo:56,gravity:0.35}),
    'Busy rain of balls':P0({autoRate:0.9,tempo:96,chance:0.8}),
    'Leaning left, dorian':P0({bias:-0.6,scale:'dorian',key:2}),
    'Pentatonic garden bells':P0({scale:'penta',loopLv:0.8,tickLv:0.2})
  };
}
MM.init(cfg);
