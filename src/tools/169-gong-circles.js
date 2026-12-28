/*META
{"title": "Gong Circles", "deep": true, "category": "music theory", "date": "2026-12-28",
"interaction": "Turning nested gong circles past a fixed striker: grab any of four concentric rings and drag around its circumference to rotate it. Each ring carries markers; when a marker passes the striker at the top, that ring sounds its gong or metallophone voice. The outer ring has one large gong marker that closes the whole cycle, the next has markers every half cycle, the next every quarter, and the inner ring carries the quicker beats, so the nested cycles of colotomy become something you turn by hand. Flick a ring and it keeps turning with momentum; press Space to let all four rings turn by themselves at their own speeds.",
"interaction_family": "Turning nested gong circles past a fixed striker",
"kicker": "MUSIC THEORY · COLOTOMIC STRUCTURE: NESTED CYCLES MARKED BY GONGS",
"bpm": 84,
"idea": "In Javanese and Balinese gamelan, a long cycle is divided and subdivided by different gongs and kettle gongs. The largest gong marks the end of the whole cycle, smaller gongs mark its halves and quarters, and quicker instruments mark the beats in between. This hierarchy of nested cycles is called colotomy, from a word meaning cutting into parts. Gong Circles lays the cycles out as four nested rings that you turn past a fixed striker, so you can hear how a large form is built from markers at different levels.",
"controls": "6 slots (large gong, kenong-type kettle, kempul-type hanging gong, ketuk-type small kettle, metallophone melody and soft beater); tempo, cycle length, key and scale (including pelog-like and slendro-like sets); ring speeds, friction, melody density; levels; full-screen girih VJ view.",
"how": "Four concentric rings sit inside a girih star pattern, each with coloured markers. Grab a ring and drag around it to turn it: whenever one of its markers passes the red striker at the top, that ring sounds. The outer ring sounds the large gong once per turn and closes the cycle; the next rings mark the halves and quarters; the inner ring plays the quicker beats and a metallophone melody. Flick a ring to set it spinning, and it slows down with friction. Press Space and the rings turn on their own at nested speeds, one full turn of the outer ring for every two, four and eight turns of the inner ones. Keys 1 to 4 strike rings 1 to 4, and the arrow keys turn the selected ring. Settings (G) hold tempo, cycle, tuning and ring speeds; the deck (D) holds your sounds with S and E trim handles; F is the full-screen view.",
"play": "Turning a ring is turning time: the angle you move is the part of the cycle you play. Because each ring divides the cycle differently, lining markers up under the striker makes the strong points where several gongs sound together.",
"fonts": "family=Amiri:wght@400;700&family=Reem+Kufi:wght@500;700",
"manifesto": {"name": "Colotomic structure: nested cycles marked by gongs of different sizes in gamelan music", "short": "Colotomic structure (gamelan)", "author": "Inspired by the colotomic practice of Javanese and Balinese gamelan, in which gongs of different sizes mark the levels of a cycle", "year": "Traditional, documented from the 19th century", "where": "Java and Bali",
 "ideas": [
  "In our words: the largest gong sounds at the end of the cycle and gives the music its longest unit of time.",
  "In our words: smaller gongs divide the cycle into halves, quarters and eighths, so listeners can feel where they are inside the form.",
  "In our words: the melody is often slow and shared, while the markers articulate its phrases.",
  "In our words: coincidence matters: when several markers fall together, the moment is heavier and more final.",
  "In our words: cycles can be long, so form is felt as a return rather than as a short repeated bar."
 ],
 "quotes": [],
 "system": "Four rings each hold an angle and a list of marker angles (1, 2, 4 and 8 markers). Dragging computes the pointer angle around the centre, finds which ring was grabbed, and rotates it by the change in angle. A marker sounds when its angle crosses the striker at the top, firing that ring's slot; the inner ring also plays scale degrees from a slow melodic pattern. On release the ring keeps its angular velocity and slows by friction. During PLAY the rings rotate at nested speeds set by tempo and cycle length."},
"design": {"name": "Girih geometric strapwork: interlocking star polygons, strap bands that cross and weave, tiled rosettes, and a palette of turquoise, cobalt, white and black line on warm plaster (Persia and the Islamic world, 11th to 16th century)", "short": "Girih geometric strapwork",
 "hallmarks": [
  "Interlocking star polygons and rosettes built from a compass-and-straightedge grid",
  "Strap bands that appear to weave over and under one another",
  "Turquoise, cobalt and white tiles with fine black outlines on warm plaster",
  "Repeating rotational symmetry, here echoed by the four nested rings"
 ],
 "works": [
  "Girih tile panels in Persian mosques and shrines (14th and 15th century)",
  "Geometric strapwork frontispieces in illuminated manuscripts (13th to 15th century)",
  "Star-and-polygon tile mosaics of Central Asian portals (14th and 15th century)"
 ]},
"try": [
 "Load a large low sound, such as a bowed gong or a bass note, into slot 1 and short metallic hits into slots 2 to 4 through the deck (D), trimming each with the S and E handles, then turn the outer ring slowly to hear the cycle close.",
 "Put a spoken phrase into slot 5 so the inner ring's melody becomes chopped speech, then press Space and let the nested rings turn by themselves.",
 "Flick two rings in opposite directions and record with REC while they slow down, catching the moments when their markers meet under the striker."
]}
*/
/*CSS
:root{--bg:#efe4cf;--fg:#14243d;--acc:#1f8a8a;--bar-bg:#173a6b;--bar-fg:#efe4cf;--bar-font:'Reem Kufi',sans-serif;--learn-font:'Reem Kufi',sans-serif;--learn-bg:#efe4cf;--deck-bg:#efe4cf;--deck-fg:#14243d}
#view{position:absolute;inset:0;overflow:hidden;background:#efe4cf}#cv{position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:none}#cv:active{cursor:grabbing}
#hint{position:absolute;left:50%;top:12px;transform:translateX(-50%);background:#173a6b;color:#f4ecd9;font:700 13px 'Reem Kufi',sans-serif;letter-spacing:.04em;padding:6px 16px;border:2px solid #14243d;box-shadow:4px 4px 0 #1f8a8a;pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear{position:absolute;left:16px;top:12px;z-index:21;font:700 13px 'Reem Kufi',sans-serif;letter-spacing:.14em;background:#efe4cf;color:#14243d;border:2px solid #14243d;padding:4px 12px;cursor:pointer;box-shadow:3px 3px 0 #1f8a8a}
#side{position:absolute;left:0;top:0;bottom:0;width:330px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:54px 14px 16px;background:#efe4cf;border-right:3px solid #14243d;font:14px 'Reem Kufi',sans-serif;color:#14243d}#side.open{transform:none}
#side h3{font:700 18px 'Amiri',serif;letter-spacing:.06em;text-transform:uppercase;color:#1f8a8a;margin:14px 0 6px;border-bottom:2px solid #14243d;padding-bottom:2px}
#side .mmx-ctl{grid-template-columns:138px 1fr 44px;font:13px 'Reem Kufi',sans-serif}#side .mmx-ctl select{grid-column:2/4;min-width:0}
#mm-learn-dlg h2{font:700 28px/1.15 'Amiri',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:62px;bottom:auto;left:auto;right:24px;transform:none}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Gong Circles: four nested rings with markers. Grab a ring and drag around it to turn it past the striker at the top; markers sound their gongs as they pass"></canvas>
<div id="hint">Grab a ring and drag around it to turn it · Markers sound as they pass the striker at the top · Flick to keep it turning</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><h3>rings &amp; cycle</h3><div id="c0"></div><h3>tempo &amp; tuning</h3><div id="c1"></div><h3>levels</h3><div id="c2"></div></div>
*/
const TAU=Math.PI*2, clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), R=Math.random;
const NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const SC={slendro:[0,2,5,7,9],pelog:[0,1,3,7,8],minor:[0,2,3,5,7,8,10],penta:[0,2,4,7,9],dorian:[0,2,3,5,7,9,10]};
const RINGS=[
  {name:'Large gong', n:1, slot:0, col:'#b5432f', size:26},
  {name:'Half-cycle kettle', n:2, slot:1, col:'#d9a441', size:18},
  {name:'Quarter gong', n:4, slot:2, col:'#1f8a8a', size:14},
  {name:'Beat kettle', n:8, slot:3, col:'#173a6b', size:10}
];
const MEL=[0,2,1,3,2,4,3,1,2,0,4,3,1,2,3,0];
const st={cycleBeats:16, friction:0.6, speed:1, melody:0.7, tempo:84, key:0, scale:'slendro', gongLv:0.95, melLv:0.6, lv:0.95};
let cv, G={}, N={}, rings=[], drag=null, hintGone=false, tPrev=0, phase=0, selected=0;
let turns=0, strikes=[0,0,0,0], coinc=0, melIdx=0, flashes=[0,0,0,0];

function degToSemis(deg){const sc=SC[st.scale]||SC.slendro;const o=Math.floor(deg/sc.length), m=((deg%sc.length)+sc.length)%sc.length;return o*12+sc[m]+st.key;}
function hideHint(){if(!hintGone){hintGone=true;MM.$('#hint')?.classList.add('gone');}}
function audio(){MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();}
const norm=a=>{a=a%TAU;return a<0?a+TAU:a;};

function geom(){
  const w=cv.w,h=cv.h, cx=w*0.5, cy=h*0.53+10;
  const R0=Math.min(w*0.36,h*0.42,330);
  return {w,h,cx,cy,R0,radii:[R0,R0*0.78,R0*0.56,R0*0.34]};
}
function initRings(){ rings=RINGS.map((r,i)=>({a:-Math.PI/2 + 0.35 + i*0.2, v:0, held:false})); }
function markerAngles(i){ const r=rings[i], n=RINGS[i].n, out=[]; for(let k=0;k<n;k++) out.push(norm(r.a + k*TAU/n)); return out; }

function strike(i, vel=0.8){
  audio(); hideHint();
  const t=MM.now+0.005, ring=RINGS[i];
  const together=rings.filter((q,k)=>markerAngles(k).some(a=>Math.abs(norm(a+Math.PI/2+Math.PI)-Math.PI)<0.12)).length;
  MMX.fire(ring.slot,t,{semis:i===0?-12:degToSemis(i)-0, maxDur:[4,2.2,1.4,0.7][i], gain:st.gongLv*(0.55+0.45*vel)*(i===0?1:0.85), dest:N.pre, pan:(i-1.5)*0.2, fadeOut:0.3});
  if(i===3 && R()<st.melody){ MMX.fire(4,t+0.01,{semis:degToSemis(MEL[melIdx%MEL.length]), maxDur:0.8, gain:st.melLv, dest:N.pre, pan:0.25, fadeOut:0.2}); melIdx++; }
  if(i===3) MMX.fire(5,t,{maxDur:0.05,gain:0.25,dest:N.pre});
  strikes[i]++; flashes[i]=1;
  let simul=0; for(let k=0;k<4;k++) if(k!==i && markerAngles(k).some(a=>Math.abs(((a+Math.PI/2+Math.PI)%TAU)-Math.PI)<0.1)) simul++;
  if(simul>0) coinc++;
}
function rotateRing(i, da){
  const r=rings[i]; const before=markerAngles(i);
  r.a+=da;
  const after=markerAngles(i);
  // detect crossing of top (-PI/2)
  const top=-Math.PI/2;
  for(let k=0;k<before.length;k++){
    const b=before[k], a=after[k];
    let crossed=false;
    if(da>0){ let d1=norm(top-b), d2=norm(a-b); crossed = d1>0 && d1<=d2+1e-9 && d2<Math.PI; }
    else if(da<0){ let d1=norm(b-top), d2=norm(b-a); crossed = d1>0 && d1<=d2+1e-9 && d2<Math.PI; }
    if(crossed) strike(i, clamp(Math.abs(da)*8,0.4,1));
  }
}

function ringAt(x,y){
  const d=Math.hypot(x-G.cx,y-G.cy); let best=-1,bd=1e9;
  G.radii.forEach((rr,i)=>{const dd=Math.abs(d-rr); if(dd<bd){bd=dd;best=i;}});
  if(d<G.radii[3]*0.45) return 3;
  return bd<Math.max(26,G.R0*0.11)?best:-1;
}
function hit(x,y,kind,e){
  if(kind==='down'){
    const i=ringAt(x,y); if(i<0)return;
    audio(); selected=i; rings[i].held=true; rings[i].v=0;
    drag={i, ang:Math.atan2(y-G.cy,x-G.cx), lt:performance.now(), v:0, moved:0};
    return;
  }
  if(!drag)return;
  const r=rings[drag.i];
  if(kind==='move'){
    const ang=Math.atan2(y-G.cy,x-G.cx); let da=ang-drag.ang; if(da>Math.PI)da-=TAU; if(da<-Math.PI)da+=TAU;
    drag.ang=ang;
    const now=performance.now(), dt=Math.max(8,now-drag.lt)/1000; drag.lt=now;
    drag.v=drag.v*0.5+(da/dt)*0.5; drag.moved+=Math.abs(da);
    rotateRing(drag.i, da);
  }else if(kind==='up'){
    r.held=false;
    if(drag.moved<0.02) strike(drag.i,0.9);
    r.v=clamp(drag.v,-8,8); turns++;
    drag=null;
  }
}
function step(s,t){ /* rings are animated in draw */ }

function draw(now){
  cv.fit(); const dt=clamp(now-(tPrev||now),0.001,0.05); tPrev=now; phase+=dt; G=geom();
  if(rings.length!==4) initRings();
  const cycleSec=st.cycleBeats*60/st.tempo;
  rings.forEach((r,i)=>{
    if(r.held) return;
    if(MM.playing){ rotateRing(i, TAU/cycleSec*Math.pow(2,i)*st.speed*dt); }
    else if(Math.abs(r.v)>0.01){ rotateRing(i, r.v*dt); r.v*=Math.pow(0.02+st.friction*0.5, dt); }
  });
  flashes=flashes.map(f=>Math.max(0,f-dt*2.5));
  if(N.mix)N.mix.gain.setTargetAtTime(st.lv,MM.now,0.03);
  const g=cv.g, w=G.w, h=G.h, vj=MMX.vjOn, lv=MMX.level?MMX.level().rms:0;
  g.fillStyle='#efe4cf'; g.fillRect(0,0,w,h);
  // girih background stars
  g.save(); g.globalAlpha=0.22; g.strokeStyle='#173a6b'; g.lineWidth=1.5;
  const cell=110;
  for(let y=-cell;y<h+cell;y+=cell) for(let x=-cell;x<w+cell;x+=cell){ star(g,x+((Math.round(y/cell)%2)?cell/2:0),y,cell*0.42,8,phase*0.02); }
  g.restore();
  g.strokeStyle='#1f8a8a'; g.lineWidth=10; g.strokeRect(10,10,w-20,h-20); g.strokeStyle='#173a6b'; g.lineWidth=2; g.strokeRect(20,20,w-40,h-40);
  // rings
  rings.forEach((r,i)=>{
    const rr=G.radii[i];
    g.strokeStyle=i===selected?'#b5432f':'#173a6b'; g.lineWidth=(i===selected?7:5)+flashes[i]*6;
    g.beginPath(); g.arc(G.cx,G.cy,rr,0,TAU); g.stroke();
    g.strokeStyle='rgba(31,138,138,0.55)'; g.lineWidth=1.5; g.beginPath(); g.arc(G.cx,G.cy,rr-9,0,TAU); g.stroke();
    markerAngles(i).forEach((a,k)=>{
      const mx=G.cx+Math.cos(a)*rr, my=G.cy+Math.sin(a)*rr, s=RINGS[i].size;
      g.save(); g.translate(mx,my); g.rotate(a);
      g.fillStyle=RINGS[i].col; g.beginPath(); g.arc(0,0,s*(1+flashes[i]*0.35),0,TAU); g.fill();
      g.strokeStyle='#14243d'; g.lineWidth=2.5; g.stroke();
      g.fillStyle='#efe4cf'; g.beginPath(); g.arc(0,0,s*0.32,0,TAU); g.fill();
      g.restore();
    });
  });
  // centre rosette
  g.fillStyle='#1f8a8a'; star(g,G.cx,G.cy,G.radii[3]*0.42,8,phase*0.05,true); 
  // striker at top
  const sy=G.cy-G.radii[0];
  g.strokeStyle='#b5432f'; g.lineWidth=4; g.beginPath(); g.moveTo(G.cx,sy-46); g.lineTo(G.cx,G.cy-G.radii[3]+6); g.stroke();
  g.fillStyle='#b5432f'; g.beginPath(); g.moveTo(G.cx-14,sy-50); g.lineTo(G.cx+14,sy-50); g.lineTo(G.cx,sy-26); g.closePath(); g.fill();
  if(!vj){
    g.fillStyle='#173a6b'; g.font='700 30px "Amiri",serif'; g.textAlign='left'; g.fillText('GONG CIRCLES', 40, 62);
    g.fillStyle='#14243d'; g.font='500 13px "Reem Kufi",sans-serif'; g.fillText('COLOTOMIC STRUCTURE · NESTED CYCLES MARKED BY GONGS', 40, 82);
    g.textAlign='right'; g.fillText(Math.round(st.tempo)+' BPM · CYCLE '+st.cycleBeats+' BEATS · '+NM[st.key]+' '+st.scale.toUpperCase()+' · STRIKES '+strikes.reduce((a,b)=>a+b,0)+' · MEETINGS '+coinc, w-40, h-34);
    g.textAlign='left'; RINGS.forEach((r,i)=>{ g.fillStyle=r.col; g.fillRect(40,h-150+i*22,14,14); g.fillStyle='#14243d'; g.fillText(r.name+' · '+r.n+(r.n>1?' markers':' marker'), 60, h-138+i*22); });
  }
}
function star(g,x,y,r,n,rot=0,fill=false){
  g.beginPath();
  for(let k=0;k<n*2;k++){ const a=rot+k*Math.PI/n, rr=k%2?r*0.55:r; const px=x+Math.cos(a)*rr, py=y+Math.sin(a)*rr; k?g.lineTo(px,py):g.moveTo(px,py); }
  g.closePath(); fill?g.fill():g.stroke();
  if(fill){ g.strokeStyle='#14243d'; g.lineWidth=2; g.stroke(); }
}
function side(){MM.$('#side').classList.toggle('open');}
function mk(len,fn){const sr=MM.ctx.sampleRate,n=Math.floor(len*sr),b=MM.ctx.createBuffer(1,n,sr),d=b.getChannelData(0);let mx=0;for(let i=0;i<n;i++){const v=fn(i/sr,i,sr);d[i]=v;if(Math.abs(v)>mx)mx=Math.abs(v);}if(mx>0.001){const s=0.88/mx;for(let i=0;i<n;i++)d[i]*=s;}return b;}
const FBS={
  gong:()=>mk(4,(t)=>(Math.sin(TAU*65*t)+0.5*Math.sin(TAU*97*t+0.3)+0.3*Math.sin(TAU*143*t)+0.15*Math.sin(TAU*211*t))*Math.min(1,t*60)*Math.exp(-t*0.8)*(1+0.08*Math.sin(TAU*1.7*t))),
  kettle:()=>mk(2.2,(t)=>(Math.sin(TAU*160*t)+0.45*Math.sin(TAU*246*t)+0.2*Math.sin(TAU*390*t))*Math.min(1,t*80)*Math.exp(-t*1.6)),
  kempul:()=>mk(1.6,(t)=>(Math.sin(TAU*220*t)+0.4*Math.sin(TAU*331*t)+0.2*Math.sin(TAU*517*t))*Math.min(1,t*90)*Math.exp(-t*2.2)),
  ketuk:()=>mk(0.8,(t)=>(Math.sin(TAU*420*t)+0.4*Math.sin(TAU*690*t))*Math.min(1,t*120)*Math.exp(-t*5)),
  saron:()=>mk(1.2,(t)=>(Math.sin(TAU*523*t)+0.5*Math.sin(TAU*1430*t)*Math.exp(-t*4)+0.25*Math.sin(TAU*2760*t)*Math.exp(-t*7))*Math.exp(-t*2.4)),
  beater:()=>mk(0.06,(t)=>(R()*2-1)*Math.exp(-t*80))
};
const cfg={
  bpm:84,div:2,swing:0,step,draw,
  start:()=>{},
  stop:()=>{},
  onSamples:list=>{MMX.assign(list);},
  key:e=>{
    if(MMX.key(e))return;
    const k=e.key.toLowerCase();
    if(k==='g')side();
    else if(/^[1-4]$/.test(k))strike(+k-1,0.9);
    else if(k==='arrowleft'||k==='arrowright'){ rotateRing(selected,(k==='arrowright'?1:-1)*0.12); }
    else if(k==='arrowup'){ selected=(selected+3)%4; }
    else if(k==='arrowdown'){ selected=(selected+1)%4; }
  },
  setup(){
    MM.ensure(); const c=MM.ctx;
    N.mix=c.createGain(); N.mix.gain.value=st.lv; N.mix.connect(MM.out);
    N.pre=c.createGain(); N.pre.connect(N.mix);
    const rv=c.createGain(); rv.gain.value=0.4; N.pre.connect(rv); rv.connect(MM.rev);
    Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());
    cv=MM.canvas('#cv'); G=geom(); initRings();
    MMX.init({
      state:st,
      slots:[['Large gong','gong'],['Half-cycle kettle','kettle'],['Quarter gong','kempul'],['Beat kettle','ketuk'],['Metallophone melody','saron'],['Soft beater','beater']]
        .map(([label,kind],i)=>({label,kind,rv:[0.45,0.35,0.3,0.22,0.3,0.05][i],dl:[0.05,0.08,0.08,0.06,0.12,0][i],gain:[1,0.9,0.9,0.85,0.8,0.5][i]})),
      onSlot:i=>{MMX.fire(i,MM.now+0.02,{maxDur:1.6,dest:N.pre});},
      factory:fac(),
      midi:(n,v,on)=>{ if(on) strike(Math.abs(n-36)%4, v); },
      midiHelp:'Notes strike the four rings in turn. Any settings slider can be mapped with MIDI learn.',
      keys:[['drag around a ring','turn it so its markers pass the striker'],['flick a ring','it keeps turning and slows down'],['click a marker ring','strike that ring'],['Space','rings turn by themselves at nested speeds'],['1 to 4','strike rings 1 to 4'],['Left / Right','turn the selected ring'],['Up / Down','select another ring'],['G','settings drawer'],['D','sample deck with S and E trim handles'],['F','full-screen girih VJ mode']]
    });
    MMX.vj('#view');
    const C=[0,1,2].map(k=>MM.$('#c'+k));
    MMX.ctl(C[0],'cycleBeats',{label:'Cycle length (beats)',min:4,max:32,step:1});
    MMX.ctl(C[0],'speed',{label:'Ring speed',min:0.25,max:3});
    MMX.ctl(C[0],'friction',{label:'Flick friction',min:0.05,max:1});
    MMX.ctl(C[0],'melody',{label:'Melody density',min:0,max:1});
    MMX.ctl(C[1],'tempo',{label:'Tempo',min:40,max:140,step:1,on:v=>MM.bpm=v});
    MMX.ctl(C[1],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});
    MMX.ctl(C[1],'scale',{type:'select',label:'Scale',options:[['slendro','slendro-like'],['pelog','pelog-like'],['penta','pentatonic'],['minor','minor'],['dorian','dorian']]});
    [['gongLv','Gongs'],['melLv','Melody'],['lv','Master level']].forEach(([k,l])=>MMX.ctl(C[2],k,{label:l,min:0,max:1.5}));
    MM.drag(MM.$('#cv'),hit);
    MM.$('#gear').onclick=()=>side();
  }
};
function fac(){
  const b0=JSON.parse(JSON.stringify(st)),P0=o=>({full:{params:Object.assign({},b0,o),extra:null}});
  return{
    'Slendro-like evening cycle (default)':{},
    'Long slow cycle':P0({cycleBeats:32,tempo:60,speed:0.8}),
    'Short bright cycle':P0({cycleBeats:8,tempo:112,scale:'pelog'}),
    'Free flicks, low friction':P0({friction:0.1,melody:1}),
    'Dorian gong choir':P0({scale:'dorian',key:2,gongLv:1.1})
  };
}
MM.init(cfg);
