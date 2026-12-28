/*META
{"title": "Glass Lift", "deep": true, "category": "art manifesto", "date": "2026-12-28",
"interaction": "Riding an external glass lift up and down a tower: grab the glass lift car on the outside of a stepped tower and drag it up or down. As the car passes each floor, that floor sounds its voice, pitched by height, and the speed of the ride sets how loud and bright it is. Let go and the car keeps moving with momentum, slowing as it glides, and passing more floors on the way. Ride to the top floor, the roof terrace, to open the sky: a wide chord and a rush of air. Drag the small cable counterweight on the other side to change how quickly the lift glides.",
"interaction_family": "Riding an external glass lift up and down a tower",
"kicker": "ART MANIFESTO · THE FUTURIST ARCHITECTURE MANIFESTO (1914): LIFTS, GLASS, IRON AND THE CITY OF SPEED",
"bpm": 112,
"idea": "The 1914 manifesto of Futurist architecture imagined a new city built for speed: stepped towers of glass, iron and concrete, lifts climbing up the outside of buildings like serpents of glass and iron, streets on several levels, and decoration thrown away in favour of calculation and bold simplicity. Glass Lift turns that vertical city into an instrument: a stepped tower with an external glass lift that you ride by hand, each floor a voice, and the roof a place where the whole city opens out.",
"controls": "7 slots (six floor voices and a roof chord / air rush); tempo, key and scale; lift glide, counterweight, floor count, pulse; levels; full-screen streamline VJ view.",
"how": "A stepped tower of glass and iron rises in the middle of a streamline poster, with a glass lift shaft running up its outside. Grab the lift car and drag it up or down. Each time the car passes a floor, that floor plays its sound, higher as you climb, and faster rides play louder and brighter. Let go and the car glides on with momentum, passing more floors as it slows. Reach the roof terrace at the top to open the sky with a wide chord and a rush of air. The counterweight on the other side of the tower can be dragged up or down to change how long the lift glides. Press Space to send a pulse of traffic along the elevated roads at the base. Keys: Up and Down ride the lift one floor, T sends it to the roof. Settings (G) hold glide, tempo and tuning; the deck (D) holds your sounds with S and E trim handles; F is the full-screen view.",
"play": "The lift is a vertical fader you ride rather than slide: position chooses the floor, speed shapes the sound, and momentum after release lets one gesture keep playing. The architecture is the score, read from bottom to top.",
"fonts": "family=Limelight&family=Josefin+Sans:wght@400;600;700",
"manifesto": {"name": "Manifesto of Futurist Architecture (1914): the city of speed, stepped towers, external glass lifts and the end of decoration", "short": "Manifesto of Futurist Architecture (1914)", "author": "Inspired by the 1914 manifesto of Futurist architecture and its vision of a vertical city of glass, iron and lifts", "year": "1914", "where": "Milan",
 "ideas": [
  "In our words: architecture should be invented from the new materials and the new life of speed, not copied from the past.",
  "In our words: lifts should no longer hide inside stairwells but climb the outside of buildings like serpents of glass and iron.",
  "In our words: houses and streets should be built on several levels, with metal walkways and fast-moving pavements.",
  "In our words: decoration is replaced by the beauty of bold lines, calculation and daring simplicity.",
  "In our words: every generation should build its own city, so the architecture stays as temporary and changing as the life inside it."
 ],
 "quotes": [],
 "system": "The lift car has a vertical position and velocity along the tower. Dragging sets its position directly; on release it keeps the drag velocity and slows with friction set by the counterweight. Floors are horizontal bands; crossing a band boundary fires that floor's slot through MMX.fire, with pitch rising by scale degree with height and gain and filter brightness rising with speed. Reaching the roof fires the roof slot as a wide chord. During PLAY a traffic pulse runs along the base roads and the lift can be left to glide."},
"design": {"name": "Streamline moderne: long horizontal speed lines, rounded corners, smooth bands, chrome-like greys with cream, teal and red accents, and sleek geometric sans-serif lettering (1930s)", "short": "Streamline moderne",
 "hallmarks": [
  "Long horizontal speed lines and smooth rounded bands suggesting motion",
  "Rounded corners and curved ends on panels and windows",
  "Chrome-like greys with cream, teal and red accents",
  "Sleek geometric lettering with wide spacing, here the title and floor numbers"
 ],
 "works": [
  "Streamline moderne ocean liner and railway posters of the 1930s",
  "Rounded corner buildings and diners with horizontal banding (1930s)",
  "Art moderne product catalogues and appliance adverts with speed lines (1930s)"
 ]},
"try": [
 "Load six short sounds that rise in character, such as footsteps, doors, voices and traffic, into slots 1 to 6 through the deck (D), trimming each with the S and E handles, then ride the lift slowly from the street to the roof.",
 "Put a field recording of a city into slot 7 so the roof opens onto your own sky, then flick the lift upward and let it glide.",
 "Drag the counterweight low for a long glide, ride up and down in rhythm with the traffic pulse from Space, and record with REC."
]}
*/
/*CSS
:root{--bg:#f2ead8;--fg:#1f2a30;--acc:#1f8f8a;--bar-bg:#2d3b42;--bar-fg:#f2ead8;--bar-font:'Josefin Sans',sans-serif;--learn-font:'Josefin Sans',sans-serif;--learn-bg:#f2ead8;--deck-bg:#f2ead8;--deck-fg:#1f2a30}
#view{position:absolute;inset:0;overflow:hidden;background:#f2ead8}#cv{position:absolute;inset:0;width:100%;height:100%;cursor:ns-resize;touch-action:none}
#hint{position:absolute;left:50%;top:12px;transform:translateX(-50%);background:#1f8f8a;color:#f7f1e2;font:700 13px 'Josefin Sans',sans-serif;letter-spacing:.06em;padding:6px 18px;border:2px solid #1f2a30;box-shadow:4px 4px 0 #c8453a;pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear{position:absolute;left:16px;top:12px;z-index:21;font:700 13px 'Josefin Sans',sans-serif;letter-spacing:.16em;background:#f2ead8;color:#1f2a30;border:2px solid #1f2a30;padding:4px 12px;cursor:pointer;box-shadow:3px 3px 0 #1f8f8a}
#side{position:absolute;left:0;top:0;bottom:0;width:330px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:54px 14px 16px;background:#f2ead8;border-right:3px solid #1f2a30;font:14px 'Josefin Sans',sans-serif;color:#1f2a30}#side.open{transform:none}
#side h3{font:400 20px 'Limelight',serif;letter-spacing:.06em;text-transform:uppercase;color:#c8453a;margin:14px 0 6px;border-bottom:2px solid #1f2a30;padding-bottom:2px}
#side .mmx-ctl{grid-template-columns:138px 1fr 44px;font:13px 'Josefin Sans',sans-serif}#side .mmx-ctl select{grid-column:2/4;min-width:0}
#mm-learn-dlg h2{font:400 28px/1.15 'Limelight',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:62px;bottom:auto;left:auto;right:24px;transform:none}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Glass Lift: a stepped tower with an external glass lift. Grab the lift car and drag it up or down; floors sound as the car passes, and the roof opens the sky"></canvas>
<div id="hint">Grab the glass lift and drag it up or down · Floors sound as you pass · Ride to the roof to open the sky</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><h3>lift &amp; tower</h3><div id="c0"></div><h3>tempo &amp; tuning</h3><div id="c1"></div><h3>levels</h3><div id="c2"></div></div>
*/
const TAU=Math.PI*2, clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), R=Math.random;
const NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const SC={minor:[0,2,3,5,7,8,10],dorian:[0,2,3,5,7,9,10],major:[0,2,4,5,7,9,11],penta:[0,2,4,7,9],whole:[0,2,4,6,8,10]};
const FLOORS=6;
const st={glide:0.6, counter:0.5, pulse:0.6, tempo:112, key:0, scale:'whole', floorLv:0.9, roofLv:0.9, trafficLv:0.4, lv:0.95};
let cv, G={}, N={}, drag=null, hintGone=false, tPrev=0, phase=0;
let car={p:0,v:0,held:false}, lastFloor=0, rides=0, passes=0, roofs=0, floorFlash=Array(FLOORS).fill(0), roofFlash=0, cwY=0.5, traffic=[], speedNow=0;

function degToSemis(deg){const sc=SC[st.scale]||SC.whole;const o=Math.floor(deg/sc.length), m=((deg%sc.length)+sc.length)%sc.length;return o*12+sc[m]+st.key;}
function hideHint(){if(!hintGone){hintGone=true;MM.$('#hint')?.classList.add('gone');}}
function audio(){MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();}

function geom(){
  const w=cv.w,h=cv.h;
  const base=h-70, top=Math.max(84,h*0.12);
  const tw=Math.min(380,w*0.34), tx=w*0.5-tw*0.62;
  const shaftX=tx+tw+8, shaftW=54;
  return {w,h,base,top,tw,tx,shaftX,shaftW,fh:(base-top-40)/FLOORS,cwX:tx-34};
}
const carY=()=>G.base-(G.base-G.top-40)*car.p-20;
const floorOf=p=>clamp(Math.floor(p*FLOORS+0.0001),0,FLOORS-1);

function passFloor(f, speed){
  audio(); hideHint();
  const vel=clamp(speed/900,0.15,1);
  MMX.fire(f, MM.now+0.005, {semis:degToSemis(f), maxDur:0.5+0.8*(1-vel), gain:st.floorLv*(0.45+0.55*vel), pan:(f-2.5)/6, dest:N.pre, fadeOut:0.15, cut:1500+vel*12000});
  floorFlash[f]=1; passes++;
}
function roof(){
  audio(); roofs++; roofFlash=1;
  [0,2,4,6].forEach((d,i)=>MMX.fire(6, MM.now+0.02+i*0.05, {semis:degToSemis(d)+12, maxDur:3, gain:st.roofLv*0.45, pan:(i-1.5)*0.5, dest:N.pre, fadeIn:0.2, fadeOut:1.2}));
  MM.noise(MM.now, 1.6, {freq:600, sweep:5000, gain:0.12*st.roofLv, dest:N.pre, attack:0.6});
  MM.toast('Roof terrace: the sky opens');
}
function moveCar(np, speed){
  const prev=car.p; car.p=clamp(np,0,1);
  const f0=floorOf(prev), f1=floorOf(car.p);
  if(f1!==f0){ const dir=f1>f0?1:-1; for(let f=f0+dir; dir>0?f<=f1:f>=f1; f+=dir) passFloor(f, speed); }
  if(car.p>=0.995 && prev<0.995) roof();
  speedNow=speed;
}

function hit(x,y,kind,e){
  if(kind==='down'){
    const cy=carY();
    if(Math.abs(x-(G.shaftX+G.shaftW/2))<G.shaftW*0.9 && Math.abs(y-cy)<40){ drag={kind:'car',dy:y-cy,ly:y,lt:performance.now(),v:0}; car.held=true; car.v=0; audio(); return; }
    if(Math.abs(x-G.cwX)<26 && y>G.top && y<G.base){ drag={kind:'cw'}; cwY=clamp((y-G.top)/(G.base-G.top),0,1); st.counter=1-cwY; MMX.refresh(); audio(); MM.tone(300,MM.now,0.08,{gain:0.1,dest:N.pre}); return; }
    if(x>G.shaftX-10 && x<G.shaftX+G.shaftW+30 && y>G.top-20 && y<G.base+10){ drag={kind:'car',dy:0,ly:y,lt:performance.now(),v:0}; car.held=true; const np=clamp((G.base-20-y)/(G.base-G.top-40),0,1); moveCar(np,300); return; }
    if(x>G.tx && x<G.tx+G.tw && y>G.top && y<G.base){ const f=clamp(Math.floor((G.base-y)/G.fh),0,FLOORS-1); passFloor(f,500); return; }
    return;
  }
  if(!drag)return;
  if(kind==='move'){
    if(drag.kind==='car'){
      const now=performance.now(), dt=Math.max(8,now-drag.lt)/1000; drag.lt=now;
      const ny=y-drag.dy; const np=(G.base-20-ny)/(G.base-G.top-40);
      const sp=Math.abs(y-drag.ly)/dt; drag.ly=y; drag.v=drag.v*0.5+(-(y-(drag.py??y))/dt)*0.5; drag.py=y;
      const before=car.p; moveCar(np, sp); car.v=(car.p-before)/dt;
    } else if(drag.kind==='cw'){ cwY=clamp((y-G.top)/(G.base-G.top),0,1); st.counter=1-cwY; MMX.refresh(); }
  }else if(kind==='up'){
    if(drag.kind==='car'){ car.held=false; car.v=clamp(car.v,-2.5,2.5)*(0.6+st.glide*0.8); rides++; }
    drag=null;
  }
}
function step(s,t){
  if(s%4===0){ MM.noise(t,0.05,{freq:5000,type:'highpass',gain:0.08*st.trafficLv,dest:N.pre}); traffic.push({x:-20,lane:s%3,v:160+R()*120}); }
  if(s%16===0) MM.tone(55,t,0.3,{gain:0.25*st.pulse,dest:N.pre,glide:40});
}

function draw(now){
  cv.fit(); const dt=clamp(now-(tPrev||now),0.001,0.05); tPrev=now; phase+=dt; G=geom();
  if(!car.held && Math.abs(car.v)>0.002){
    moveCar(car.p+car.v*dt, Math.abs(car.v)*(G.base-G.top));
    const fr=0.25+ (1-st.glide)*1.2 + st.counter*0.8;
    car.v*=Math.pow(0.02, dt*fr*0.5);
    if(car.p<=0||car.p>=1) car.v=0;
  }
  floorFlash=floorFlash.map(f=>Math.max(0,f-dt*3)); roofFlash=Math.max(0,roofFlash-dt*1.2);
  traffic.forEach(c=>c.x+=c.v*dt); traffic=traffic.filter(c=>c.x<G.w+30);
  if(N.mix)N.mix.gain.setTargetAtTime(st.lv,MM.now,0.03);
  const g=cv.g, w=G.w, h=G.h, vj=MMX.vjOn, lv=MMX.level?MMX.level().rms:0;
  // sky with speed lines
  g.fillStyle='#f2ead8'; g.fillRect(0,0,w,h);
  g.fillStyle='#cfe3df'; g.fillRect(0,0,w,G.base);
  g.strokeStyle='rgba(31,143,138,0.35)'; g.lineWidth=3;
  for(let i=0;i<9;i++){ const y=60+i*((G.base-60)/9); const off=(phase*40*(1+i*0.1))%(w+300)-150; g.beginPath(); g.moveTo(off,y); g.lineTo(off+120+i*20,y); g.stroke(); g.beginPath(); g.moveTo(off-w*0.6,y); g.lineTo(off-w*0.6+80,y); g.stroke(); }
  // ground and roads
  g.fillStyle='#2d3b42'; g.fillRect(0,G.base,w,h-G.base);
  g.strokeStyle='#f2ead8'; g.lineWidth=3; g.setLineDash([26,18]); g.beginPath(); g.moveTo(0,G.base+34); g.lineTo(w,G.base+34); g.stroke(); g.setLineDash([]);
  traffic.forEach(c=>{ g.fillStyle=['#c8453a','#1f8f8a','#e0b44a'][c.lane]; g.beginPath(); g.roundRect(c.x,G.base+12+c.lane*16,34,10,5); g.fill(); });
  // tower: stepped
  for(let f=0;f<FLOORS;f++){
    const inset=f*Math.min(22,G.tw*0.06);
    const y1=G.base-f*G.fh, y0=y1-G.fh;
    g.fillStyle=floorFlash[f]>0?'#e9c9a0':(f%2?'#b9c2c6':'#a7b2b7');
    g.beginPath(); g.roundRect(G.tx+inset,y0,G.tw-inset*2,G.fh-3,8); g.fill();
    g.strokeStyle='#1f2a30'; g.lineWidth=2.5; g.stroke();
    // windows as bands
    g.fillStyle='#2f6f78'; const ww=(G.tw-inset*2)*0.7, wx=G.tx+inset+(G.tw-inset*2)*0.08;
    for(let k=0;k<3;k++){ g.beginPath(); g.roundRect(wx, y0+G.fh*0.25+k*G.fh*0.18, ww, G.fh*0.1, 4); g.fill(); }
    g.fillStyle='#1f2a30'; g.font='700 13px "Josefin Sans",sans-serif'; g.textAlign='right'; g.fillText(String(f+1).padStart(2,'0'), G.tx+G.tw-inset-8, y0+G.fh*0.6);
  }
  // roof terrace
  const rin=(FLOORS)*Math.min(22,G.tw*0.06);
  g.fillStyle=roofFlash>0?'#e0b44a':'#c8453a'; g.beginPath(); g.roundRect(G.tx+rin, G.top, G.tw-rin*2, 36, 14); g.fill(); g.strokeStyle='#1f2a30'; g.lineWidth=2.5; g.stroke();
  g.fillStyle='#f7f1e2'; g.font='700 13px "Josefin Sans",sans-serif'; g.textAlign='center'; g.fillText('ROOF TERRACE', G.tx+G.tw/2, G.top+23);
  // shaft
  g.fillStyle='rgba(255,255,255,0.35)'; g.fillRect(G.shaftX,G.top-10,G.shaftW,G.base-G.top+10);
  g.strokeStyle='#1f2a30'; g.lineWidth=3; g.strokeRect(G.shaftX,G.top-10,G.shaftW,G.base-G.top+10);
  g.strokeStyle='rgba(31,42,48,0.5)'; g.lineWidth=1.5; g.beginPath(); g.moveTo(G.shaftX+G.shaftW/2,G.top-10); g.lineTo(G.shaftX+G.shaftW/2,carY()); g.stroke();
  // car
  const cy=carY();
  g.fillStyle=car.held?'rgba(224,180,74,0.85)':'rgba(31,143,138,0.75)'; g.beginPath(); g.roundRect(G.shaftX+5,cy-26,G.shaftW-10,52,12); g.fill();
  g.strokeStyle='#1f2a30'; g.lineWidth=3; g.stroke();
  g.fillStyle='rgba(255,255,255,0.6)'; g.fillRect(G.shaftX+12,cy-18,6,36);
  // counterweight
  const cwy=G.top+cwY*(G.base-G.top);
  g.strokeStyle='#1f2a30'; g.lineWidth=2; g.beginPath(); g.moveTo(G.cwX,G.top-10); g.lineTo(G.cwX,G.base); g.stroke();
  g.fillStyle='#5d6a70'; g.beginPath(); g.roundRect(G.cwX-14,cwy-22,28,44,6); g.fill(); g.stroke();
  if(!vj){
    g.fillStyle='#1f2a30'; g.font='400 34px "Limelight",serif'; g.textAlign='left'; g.fillText('GLASS LIFT', 34, 64);
    g.font='600 13px "Josefin Sans",sans-serif'; g.fillText('FUTURIST ARCHITECTURE · 1914 · THE CITY OF SPEED', 34, 84);
    g.save(); g.translate(G.cwX-22, G.top+150); g.rotate(-Math.PI/2); g.fillText('COUNTERWEIGHT', 0, 0); g.restore();
    g.textAlign='right'; g.fillText('FLOOR '+(floorOf(car.p)+1)+' · RIDES '+rides+' · PASSINGS '+passes+' · ROOF '+roofs+' · '+Math.round(st.tempo)+' BPM · '+NM[st.key]+' '+st.scale.toUpperCase(), w-30, h-22);
  } else {
    g.fillStyle='#1f2a30'; g.font='400 '+Math.round(44+lv*50)+'px "Limelight",serif'; g.textAlign='center'; g.fillText('GLASS LIFT', w/2, 70);
  }
}
function side(){MM.$('#side').classList.toggle('open');}
function mk(len,fn){const sr=MM.ctx.sampleRate,n=Math.floor(len*sr),b=MM.ctx.createBuffer(1,n,sr),d=b.getChannelData(0);let mx=0;for(let i=0;i<n;i++){const v=fn(i/sr,i,sr);d[i]=v;if(Math.abs(v)>mx)mx=Math.abs(v);}if(mx>0.001){const s=0.88/mx;for(let i=0;i<n;i++)d[i]*=s;}return b;}
const FBS={
  f1:()=>mk(1.0,(t)=>Math.sin(TAU*(70*t+3*(1-Math.exp(-t*20))))*Math.exp(-t*4)),
  f2:()=>mk(1.0,(t)=>(Math.sin(TAU*220*t)+0.4*Math.sin(TAU*440*t))*Math.exp(-t*3)),
  f3:()=>mk(1.0,(t)=>(Math.sin(TAU*330*t)+0.5*Math.sin(TAU*495*t)*Math.exp(-t*3))*Math.exp(-t*2.5)),
  f4:()=>mk(1.1,(t)=>(Math.sin(TAU*440*t)+0.3*Math.sin(TAU*880*t))*Math.min(1,t*30)*Math.exp(-t*2.2)),
  f5:()=>mk(1.1,(t)=>(Math.sin(TAU*554*t)+0.35*Math.sin(TAU*1108*t))*Math.min(1,t*30)*Math.exp(-t*2)),
  f6:()=>mk(1.2,(t)=>(Math.sin(TAU*659*t)+0.3*Math.sin(TAU*1318*t)+0.15*Math.sin(TAU*1977*t))*Math.min(1,t*20)*Math.exp(-t*1.8)),
  roof:()=>mk(3.0,(t)=>(Math.sin(TAU*220*t)+0.5*Math.sin(TAU*277*t)+0.4*Math.sin(TAU*330*t))*Math.min(1,t*3)*Math.exp(-t*0.7))
};
const cfg={
  bpm:112,div:2,swing:0,step,draw,
  start:()=>{},
  stop:()=>{},
  onSamples:list=>{MMX.assign(list);},
  key:e=>{
    if(MMX.key(e))return;
    const k=e.key.toLowerCase();
    if(k==='g')side();
    else if(k==='arrowup'){ moveCar(car.p+1/FLOORS,500); }
    else if(k==='arrowdown'){ moveCar(car.p-1/FLOORS,500); }
    else if(k==='t'){ car.v=1.2; }
  },
  setup(){
    MM.ensure(); const c=MM.ctx;
    N.mix=c.createGain(); N.mix.gain.value=st.lv; N.mix.connect(MM.out);
    N.pre=c.createGain(); N.pre.connect(N.mix);
    const rv=c.createGain(); rv.gain.value=0.3; N.pre.connect(rv); rv.connect(MM.rev);
    Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());
    cv=MM.canvas('#cv'); G=geom();
    MMX.init({
      state:st,
      slots:[['Floor 1 · street','f1'],['Floor 2','f2'],['Floor 3','f3'],['Floor 4','f4'],['Floor 5','f5'],['Floor 6','f6'],['Roof chord & air','roof']]
        .map(([label,kind],i)=>({label,kind,rv:[0.15,0.2,0.22,0.25,0.3,0.32,0.55][i],dl:[0.05,0.08,0.1,0.12,0.14,0.16,0.25][i],gain:[0.9,0.9,0.9,0.9,0.85,0.85,0.85][i]})),
      onSlot:i=>{MMX.fire(i,MM.now+0.02,{maxDur:1.4,dest:N.pre});},
      factory:fac(),
      midi:(n,v,on)=>{ if(on){ const f=Math.abs(n-36)%FLOORS; moveCar((f+0.5)/FLOORS, 300+v*700); } },
      midiHelp:'Notes ride the lift to floors 1 to 6. Any settings slider can be mapped with MIDI learn.',
      keys:[['drag the lift car','ride up or down, floors sound as you pass'],['release','the car glides on with momentum'],['drag counterweight','changes how long the lift glides'],['reach the roof','opens the sky with a wide chord'],['Up / Down','ride one floor'],['T','send the lift towards the roof'],['G','settings drawer'],['D','sample deck with S and E trim handles'],['F','full-screen streamline VJ mode']]
    });
    MMX.vj('#view');
    const C=[0,1,2].map(k=>MM.$('#c'+k));
    MMX.ctl(C[0],'glide',{label:'Lift glide',min:0,max:1});
    MMX.ctl(C[0],'counter',{label:'Counterweight',min:0,max:1,on:v=>{cwY=1-v;}});
    MMX.ctl(C[0],'pulse',{label:'Traffic pulse',min:0,max:1.2});
    MMX.ctl(C[1],'tempo',{label:'Tempo',min:70,max:150,step:1,on:v=>MM.bpm=v});
    MMX.ctl(C[1],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});
    MMX.ctl(C[1],'scale',{type:'select',label:'Scale',options:[['whole','whole tone'],['minor','minor'],['dorian','dorian'],['major','major'],['penta','pentatonic']]});
    [['floorLv','Floors'],['roofLv','Roof'],['trafficLv','Traffic'],['lv','Master level']].forEach(([k,l])=>MMX.ctl(C[2],k,{label:l,min:0,max:1.5}));
    MM.drag(MM.$('#cv'),hit);
    MM.$('#gear').onclick=()=>side();
  }
};
function fac(){
  const b0=JSON.parse(JSON.stringify(st)),P0=o=>({full:{params:Object.assign({},b0,o),extra:null}});
  return{
    'Whole-tone city (default)':{},
    'Long glide, light counterweight':P0({glide:1,counter:0.1}),
    'Short stops, heavy counterweight':P0({glide:0.1,counter:0.9}),
    'Minor night tower':P0({scale:'minor',key:9,tempo:96}),
    'Pentatonic morning traffic':P0({scale:'penta',trafficLv:0.8,tempo:120})
  };
}
MM.init(cfg);
