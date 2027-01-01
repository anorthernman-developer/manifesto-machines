/*META
{
 "title": "Floating Soap Loops",
 "category": "generative systems",
 "interaction_family": "Blowing, detaching and joining soap bubbles into floating loops",
 "interaction": "Blowing, detaching and joining soap bubbles: drag away from the wand or from empty space to stretch a film, then release to detach a bubble. The length of the pull sets the bubble size and loop length. Move bubbles between bright upper air and soft lower air, push two together to join their loops, or return one to the wand to release it.",
 "idea": "Floating bubbles carry unequal ambient loops that drift, exchange notes and slowly respond to studio prompts.",
 "how": "Drag from the wand on the left, or from any empty part of the air, and let go. A short pull makes a small, fast loop; a long pull makes a large, slow one. The number inside each bubble is its cycle length in sixteenth notes. Drag an existing bubble upward for a brighter sound or downward for a softer one. Push it into another bubble to connect them. Carry a bubble back to the left-hand wand to release it. Press Space to run all the loops.",
 "play": "Each bubble is an independent clock. Its size sets the period, its height sets the brightness and register, and connections let loops pass notes to one another. You create conditions and occasionally intervene, leaving the changing combination to play by itself.",
 "controls": "Six sample slots; up to ten drifting bubble loops with five to fifteen sixteenth-note cycles; shared links; drift, sharing, listening balance and automatic prompts; tempo, key, scale, note length, density, reverb, delay and full-screen VJ.",
 "manifesto": {
  "name": "Ambient studio feedback ecology: unequal loops and prompt-led interventions",
  "short": "Prompt-led ambient feedback ecology",
  "author": "Inspired by Prompt-led ambient feedback ecology",
  "year": "1970s onwards",
  "where": "Ambient music and studio-based generative composition",
  "ideas": [
   "In our words: An ambient studio can be treated as an instrument in its own right: loops, room and recording processes generate material together.",
   "In our words: Loops of different lengths continually change their alignment, so a small set of sounds produces a long evolving pattern.",
   "In our words: Ambient music can reward close attention or remain in the background. A gardener tends conditions instead of fixing every event in advance."
  ],
  "quotes": [],
  "system": "Every bubble loops one sample at its own cycle. Joined bubbles occasionally pass a delayed note to each other. Original prompt cards change after a chosen number of bars and can alter the sound of one bubble, while an underlying drone and pad connect the whole texture."
 },
 "design": {
  "name": "Suminagashi floating-ink marbling",
  "short": "Suminagashi floating-ink marbling",
  "era": "12th century onwards",
  "hallmarks": [
   "Ink patterns formed by drifting concentric rings and flowing parallel lines",
   "Restrained black and blue-grey ink on warm paper",
   "Asymmetrical composition with generous empty space",
   "Fine rippling contours that remain irregular rather than mechanically repeated"
  ],
  "works": [
   "Japanese suminagashi decorated papers and poetry sheets from the Heian period",
   "Edo-period marbled book covers and stationery",
   "Contemporary examples of traditional ink-on-water marbling"
  ]
 },
 "try": [
  "Load a hummed note into slot 1 and the sound of water into slot 3. Trim gentle sections using S and E in the sample deck, then blow several bubbles of different sizes.",
  "Load a reversed recording into slot 2 and connect its bubble to another one. Move both into the lower air and choose Music to ignore in Presets.",
  "Record three minutes of the changing loops. While recording, join two bubbles, release another through the wand and switch to foreground listening."
 ],
 "deep": true,
 "date": "2027-01-01",
 "bpm": 76,
 "fonts": "family=Shippori+Mincho&family=Zen+Kaku+Gothic+New",
 "kicker": "GENERATIVE SYSTEMS · PROMPT-LED AMBIENT FEEDBACK ECOLOGY"
}
*/
/*CSS

:root{--bg:#eee9dc;--fg:#1e3038;--acc:#b75c43;--bar-bg:#1e3038;--bar-fg:#eee9dc;--bar-font:'Zen Kaku Gothic New',sans-serif;--head-font:'Shippori Mincho',serif;--learn-font:'Zen Kaku Gothic New',sans-serif;--learn-bg:#f5f0e5;--learn-fg:#1e3038;--deck-bg:#f5f0e5;--deck-fg:#1e3038}
#view{position:absolute;inset:0;overflow:hidden;background:#eee9dc}
#cv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
#cv:active{cursor:grabbing}
#hint{width:max-content;white-space:nowrap;position:absolute;left:50%;bottom:9px;transform:translateX(-50%);max-width:96%;background:#1e3038;color:#eee9dc;font:600 14px 'Zen Kaku Gothic New',sans-serif;padding:8px 16px;pointer-events:none;z-index:5;text-align:center;border:1px solid #b75c43}
#gear{position:absolute;right:14px;top:12px;z-index:21;font:700 12px 'Zen Kaku Gothic New',sans-serif;letter-spacing:.12em;background:#1e3038;color:#eee9dc;border:1px solid #b75c43;padding:8px 12px;cursor:pointer}
#side{position:absolute;right:0;top:0;bottom:0;width:350px;overflow:auto;transform:translateX(105%);transition:transform .25s;z-index:20;padding:54px 16px 20px;background:#f5f0e5;color:#1e3038;border-left:4px solid #b75c43;font:14px 'Zen Kaku Gothic New',sans-serif}
#side.open{transform:none}
#side h3{font:700 21px 'Shippori Mincho',serif;margin:16px 0 8px;border-bottom:1px solid #b75c43;padding-bottom:4px}
#side .mmx-ctl{grid-template-columns:132px 1fr 42px;font-size:13px}
#side .mmx-ctl select{grid-column:2/4;min-width:0}
#side input{accent-color:#b75c43}
#reset{margin-top:16px;padding:8px 12px;background:transparent;color:inherit;border:1px solid currentColor;cursor:pointer;font:inherit}
#mm-learn-dlg h2{font-family:'Shippori Mincho',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:14px;bottom:auto;left:50%;right:auto}
@media(max-width:800px){#hint{white-space:normal;width:94%;font-size:12px}}
#mm-bar{font-family:'Courier New',Courier,monospace;letter-spacing:0}
#mm-bar>*{flex-shrink:0}
#mm-bar #mm-smp{flex-shrink:1;min-width:0;overflow:hidden}

#hint{border-radius:30px;border:1px solid #315e70}
#gear{border-radius:30px;font-weight:400}
#side{border-left:1px solid #315e70}
#mm-learn-dlg h2{font-weight:400}

*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Floating Soap Loops: Drag out from the wand or empty space to blow a bubble · Push bubbles together to join them"></canvas><div id="hint">Drag out from the wand or empty space to blow a bubble · Push bubbles together to join them</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><h3>Bubbles and studio</h3><div id="c0"></div><h3>Time and tuning</h3><div id="c1"></div><h3>Space and level</h3><div id="c2"></div><button id="reset">Reset playing surface</button><div id="extra"></div></div>
*/
const DEF={"bpm": 76, "key": 2, "scale": "lydian", "density": 0.75, "dur": 1.8, "reverb": 0.65, "delay": 0.35, "seed": 178, "hint": "Drag out from the wand or empty space to blow a bubble · Push bubbles together to join them", "slots": ["Soft glass tone", "Low plucked tone", "Air and breath", "Wooden resonance", "Deep drone", "Warm chordal pad"], "params": {"drift": 1, "share": 0.5, "listen": "balanced", "promptBars": 4, "adapt": true}, "controls": [["drift", {"label": "Bubble drift", "min": 0, "max": 3, "step": 0.1}], ["share", {"label": "Shared notes", "min": 0, "max": 1}], ["listen", {"type": "select", "label": "Listening", "options": [["balanced", "balanced"], ["foreground", "foreground"], ["background", "background"]]}], ["promptBars", {"type": "select", "label": "New prompt every", "options": [[2, "2 bars"], [4, "4 bars"], [8, "8 bars"]]}], ["adapt", {"type": "check", "label": "Prompts change sounds"}]], "presets": {"Foreground detail": {"listen": "foreground", "density": 0.95, "tempo": 88, "reverb": 0.4}, "Music to ignore": {"listen": "background", "density": 0.4, "tempo": 64, "reverb": 0.9, "length": 1.6}, "Still studio": {"drift": 0, "adapt": false, "share": 0.8}}, "drawer": "Bubbles and studio", "keys": [["N", "release another bubble"], ["P", "show the next studio prompt"], ["X", "release the newest bubble"], ["B", "change listening balance"]], "midiHelp": "MIDI notes sound existing bubbles in turn.", "theme": {"bg": "#eee9dc", "fg": "#1e3038", "acc": "#b75c43", "bar": "#1e3038", "barfg": "#eee9dc", "paper": "#f5f0e5", "ink": "#1e3038", "head": "'Shippori Mincho'", "body": "'Zen Kaku Gothic New'", "fonts": "family=Shippori+Mincho&family=Zen+Kaku+Gothic+New"}};

const TAU=Math.PI*2, clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), R=Math.random;
const mod=(a,n)=>((a%n)+n)%n;
const clone=o=>JSON.parse(JSON.stringify(o));
const NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const SC={major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10],dorian:[0,2,3,5,7,9,10],lydian:[0,2,4,6,7,9,11],penta:[0,2,4,7,9],minpent:[0,3,5,7,10]};
const st=Object.assign({tempo:DEF.bpm,key:DEF.key??0,scale:DEF.scale||'major',length:DEF.length||1,density:DEF.density??0.75,reverb:DEF.reverb??0.35,delay:DEF.delay??0.2,master:0.9},DEF.params||{});
const initialState=clone(st);
let cv,g,N={},phase=0,prev=0,audioLevel=0,drag=null,manualCount=0;
const view={s:1,x:0,y:0};
let flashes=[];

function semis(d){const s=SC[st.scale]||SC.major;d=Math.round(d);const n=s.length;return 12*Math.floor(d/n)+s[mod(d,n)] + Number(st.key);}
function scaleSize(){return (SC[st.scale]||SC.major).length;}
function now(){return MM.now+0.005;}
function note(i,d,t,o={}){
 if(!N.pre)return null;
 const when=t??now();
 const dur=o.dur??DEF.dur??1.2;
 const r=MMX.fire(mod(i,6),Math.max(MM.now,when),{semis:semis(d)+(o.bend||0),maxDur:dur,gain:(o.gain??0.55),pan:o.pan??0,dest:N.pre,fadeIn:o.attack??0.006,fadeOut:Math.min(dur*0.6,o.release??Math.min(0.35,dur*0.4)),cut:o.cut,pos:o.pos||0,rev:o.rev,dly:o.dly});
 if(o.x!=null)flashes.push({x:o.x,y:o.y,a:1,c:o.c||DEF.theme.acc});
 if(flashes.length>60)flashes.shift();
 return r;
}
function drum(kind,t,v=1){
 if(!N.pre)return;
 if(kind==='kick')MM.tone(130,t,.28,{gain:.48*v,glide:43,dest:N.pre});
 if(kind==='snare'){MM.noise(t,.15,{freq:1800,gain:.2*v,dest:N.pre});MM.tone(185,t,.08,{gain:.12*v,dest:N.pre});}
 if(kind==='hat')MM.noise(t,.035,{freq:6500,type:'highpass',gain:.09*v,dest:N.pre,pan:R()*.5-.25});
}
function beat(){return 60/st.tempo;}
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function circle(x,y,r,c,stroke,lw=1){g.beginPath();g.arc(x,y,Math.max(.1,r),0,TAU);if(c){g.fillStyle=c;g.fill();}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke();}}
function ellipse(x,y,rx,ry,c,rot=0,stroke,lw=1){g.beginPath();g.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),rot,0,TAU);if(c){g.fillStyle=c;g.fill();}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke();}}
function line(x1,y1,x2,y2,c,lw=1,dash=[]){g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.strokeStyle=c;g.lineWidth=lw;g.setLineDash(dash);g.stroke();g.setLineDash([]);}
function path(pts,c,stroke,lw=1,close=true){if(!pts.length)return;g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)g.lineTo(pts[i][0],pts[i][1]);if(close)g.closePath();if(c){g.fillStyle=c;g.fill();}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke();}}
function text(s,x,y,size=16,c=DEF.theme.fg,align='left',head=false){g.fillStyle=c;g.font=(head?'700 ':'600 ')+size+'px '+(head?DEF.theme.head:DEF.theme.body)+', serif';g.textAlign=align;g.textBaseline='alphabetic';g.fillText(String(s),x,y);}
function round(x,y,w,h,r,c,stroke,lw=1){g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c||'transparent';if(c)g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke();}}
function dist(a,b){return Math.hypot(a.x-b.x,a.y-b.y);}
function segDist(p,a,b){const dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy;const t=l?clamp(((p.x-a.x)*dx+(p.y-a.y)*dy)/l,0,1):0;return Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy);}
function inside(p,poly){let yes=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if(((a.y>p.y)!=(b.y>p.y))&&(p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x))yes=!yes;}return yes;}
function noteName(d){return NM[mod(semis(d),12)];}

function mk(len,fn){
 const sr=MM.ctx.sampleRate,n=Math.floor(len*sr),b=MM.ctx.createBuffer(1,n,sr),d=b.getChannelData(0);let mx=0;
 for(let i=0;i<n;i++){const v=fn(i/sr,i);d[i]=v;mx=Math.max(mx,Math.abs(v));}
 if(mx>0)for(let i=0;i<n;i++)d[i]*=.78/mx;
 return b;
}
function fallback(){
 const rng=MM.rng(DEF.seed||172);let lp=0,lp2=0;
 const f=261.625565;
 const env=(t,a,k)=>Math.min(1,t/a)*Math.exp(-t*k);
 const defs=[
 [1.8,t=>env(t,.025,1.8)*(.7*Math.sin(TAU*f*t+.7*Math.sin(TAU*5*t))+.35*Math.sin(TAU*f*2*t)+.2*Math.sin(TAU*f*3*t)+.1*Math.sin(TAU*f*4*t))*(.75+.25*Math.sin(TAU*3*t))],
 [1.8,t=>env(t,.012,2.1)*(Math.sin(TAU*f*t)+.5*Math.sin(TAU*f*2*t)*Math.exp(-t*3)+.25*Math.sin(TAU*f*5*t)*Math.exp(-t*4))],
 [2.4,t=>{const n=rng()*2-1;lp+=(n-lp)*.08;return Math.min(1,t/.08)*Math.exp(-t*.8)*(lp*2.4+.12*Math.sin(TAU*f*t));}],
 [1.3,t=>{const n=rng()*2-1;lp2+=(n-lp2)*.3;return env(t,.004,4)*(lp2*.8+.65*Math.sin(TAU*f*t)+.3*Math.sin(TAU*f*3*t));}],
 [1.6,t=>env(t,.008,2.2)*(Math.sin(TAU*f*t)+.3*Math.sin(TAU*f*2*t)+.15*Math.sin(TAU*f*3*t))],
 [3.0,t=>Math.min(1,t/.12)*Math.exp(-t*.65)*(Math.sin(TAU*f*t)+.4*Math.sin(TAU*f*2*t+.3)+.22*Math.sin(TAU*f*3*t)+.12*Math.sin(TAU*f*4*t))]
 ];
 defs.forEach((d,i)=>MM.fb['new'+i]=mk(d[0],d[1]));
}

function fitView(){
 cv.fit();
 view.s=Math.min(cv.w/1200,cv.h/720);
 view.x=(cv.w-1200*view.s)/2;view.y=(cv.h-720*view.s)/2;
}
function pointer(x,y,kind,e){
 fitView();
 const p={x:(x-view.x)/view.s,y:(y-view.y)/view.s};
 if(kind==='down'){MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();manualCount++;}
 T.pointer(p,kind,e);
}
function draw(nowSec){
 if(!cv)return;
 const dt=clamp(nowSec-(prev||nowSec),0,.05);prev=nowSec;phase+=dt;
 fitView();g=cv.g;
 const d=Math.min(2,devicePixelRatio||1);
 g.setTransform(d,0,0,d,0,0);g.fillStyle=DEF.theme.bg;g.fillRect(0,0,cv.w,cv.h);
 g.setTransform(d*view.s,0,0,d*view.s,d*view.x,d*view.y);
 audioLevel=MMX.level().rms;
 N.mix.gain.setTargetAtTime(st.master,MM.now,.03);
 N.rv.gain.setTargetAtTime(st.reverb,MM.now,.03);
 N.dl.gain.setTargetAtTime(st.delay,MM.now,.03);
 if(T.update)T.update(dt);
 g.save();g.beginPath();g.rect(0,0,1200,720);g.clip();
 T.render();
 flashes.forEach(f=>{g.globalAlpha=f.a*.7;circle(f.x,f.y,12+(1-f.a)*48+audioLevel*35,null,f.c,3);f.a-=dt*1.8;});g.globalAlpha=1;
 flashes=flashes.filter(f=>f.a>0);
 if(MMX.vjOn){
   g.globalAlpha=clamp(audioLevel*1.8,0,.55);
   const bars=64;
   for(let i=0;i<bars;i++){const a=i/bars*TAU+phase*.08,rr=270+audioLevel*180;const len=8+audioLevel*180*(.5+.5*Math.sin(i*1.7+phase*3));line(600+Math.cos(a)*rr*1.6,390+Math.sin(a)*rr*.75,600+Math.cos(a)*(rr+len)*1.6,390+Math.sin(a)*(rr+len)*.75,DEF.theme.acc,4);}
   g.globalAlpha=1;
 }
 g.restore();
}
function toggleSide(){MM.$('#side').classList.toggle('open');}
function addControl(parent,key,o){return MMX.ctl(parent,key,o);}


const BC=['#315e70','#b75c43','#527b70','#6e6289','#9a7940','#356f83'];
const PERIODS=[3,5,7,9,11,13,15];
const PROMPTS=[
 {s:'Leave room for something quiet.',slot:5},
 {s:'Let the lowest voice answer slowly.',slot:4},
 {s:'Listen to the spaces between two loops.',slot:2},
 {s:'Bring a faint detail to the surface.',slot:1},
 {s:'Allow two floating sounds to share a note.',slot:3},
 {s:'Step back and let the room continue.',slot:0}
];
let bubbles=[],links=[],nextId=1,promptIndex=0,pops=[];
function makeBubble(x,y,size,slot){
 size=clamp(Math.round(size),0,6);
 const id=nextId++;
 return {id,x,y,size,slot:slot??((id-1)%4),seed:(id*1.73)%TAU};
}
function init(){
 nextId=1;
 bubbles=[makeBubble(390,300,2,0),makeBubble(650,455,4,1),makeBubble(875,285,3,2),makeBubble(1000,505,1,3)];
 links=[{a:1,b:3}];promptIndex=0;pops=[];
}
init();
const br=b=>29+b.size*10;
const byId=id=>bubbles.find(b=>b.id===id);
function cleanLinks(){links=links.filter(l=>byId(l.a)&&byId(l.b));}
function bubbleAt(p){for(let i=bubbles.length-1;i>=0;i--)if(dist(p,bubbles[i])<br(bubbles[i])+8)return bubbles[i];return null;}
function soundBubble(b,t,manual=false,offset=0){
 const turn=Math.floor((lastTick||0)/PERIODS[b.size]);
 const contour=[0,2,4,1,3,5,2][mod(turn+b.id,7)];
 const d=contour+offset+(b.slot===4?-2*scaleSize():b.slot===5?0:(b.y<390?scaleSize():0));
 const foreground=b.y<390;
 const listen=st.listen==='foreground'?.25:st.listen==='background'?-.25:0;
 const intensity=clamp((foreground?.72:.48)+listen,.2,1);
 note(b.slot,d,t,{dur:(1.2+b.size*.28)*st.length,gain:(manual?.62:.43)*intensity,attack:manual?.015:.12,pan:clamp((b.x-600)/480,-.85,.85),cut:foreground?6500:1800,rev:foreground?.12:.4,x:b.x,y:b.y,c:BC[b.slot]});
}
let lastTick=0;
function addBubble(x,y,size,slot){
 if(bubbles.length>=10){const old=bubbles.shift();pops.push({x:old.x,y:old.y,r:br(old),a:1});}
 const r=29+size*10;
 const b=makeBubble(clamp(x,175+r,1175-r),clamp(y,155+r,650-r),size,slot??(Math.floor((y-150)/125)%4));
 b.slot=mod(b.slot,6);
 bubbles.push(b);cleanLinks();return b;
}
function join(a,b){
 if(!a||!b||a===b)return false;
 if(links.some(l=>(l.a===a.id&&l.b===b.id)||(l.a===b.id&&l.b===a.id)))return false;
 links.push({a:a.id,b:b.id});
 soundBubble(a,now(),true,2);soundBubble(b,now()+.09,true,0);
 return true;
}
function pop(b){
 bubbles=bubbles.filter(x=>x!==b);cleanLinks();pops.push({x:b.x,y:b.y,r:br(b),a:1});
 MM.noise(now(),.12,{freq:1200,gain:.12,dest:N.pre});
}
function sizeFrom(p,o){return clamp(Math.floor(dist(p,o)/38),0,6);}
const WAND={x:100,y:390};
const T={
get:()=>({bubbles,links,nextId,promptIndex}),
set:x=>{if(!x||!Array.isArray(x.bubbles))return;bubbles=x.bubbles;links=x.links||[];nextId=x.nextId||1+bubbles.reduce((a,b)=>Math.max(a,b.id),0);promptIndex=x.promptIndex||0;pops=[];cleanLinks();},
pointer(p,kind){
 if(kind==='down'){
   const b=bubbleAt(p);
   if(b){drag={type:'move',id:b.id,dx:b.x-p.x,dy:b.y-p.y,start:p,travel:0};soundBubble(b,null,true);}
   else if(p.y<650&&p.y>140){
      drag={type:'blow',start:p,p,size:0,wand:dist(p,WAND)<85};
      note(mod(nextId-1,4),2,null,{dur:.65,gain:.5,attack:.02,x:p.x,y:p.y});
   }
   return;
 }
 if(!drag)return;
 if(kind==='move'){
   if(drag.type==='blow'){
      drag.p=p;const sz=sizeFrom(p,drag.start);
      if(sz!==drag.size){drag.size=sz;note(mod(nextId-1,4),sz,null,{dur:.45,gain:.35});}
   }else{
      const b=byId(drag.id);if(!b)return;
      drag.travel=Math.max(drag.travel,dist(p,drag.start));
      b.x=clamp(p.x+drag.dx,80,1160);b.y=clamp(p.y+drag.dy,155,650);
   }
 }
 if(kind==='up'){
   if(drag.type==='blow'){
      const sz=sizeFrom(p,drag.start),moved=dist(p,drag.start);
      const end=moved>25?p:{x:drag.wand?285:p.x,y:drag.wand?390:p.y};
      const size=moved>25?sz:2;
      const b=addBubble(end.x,end.y,size);
      soundBubble(b,null,true);
      for(const o of bubbles){if(o!==b&&dist(o,b)<(br(o)+br(b))*.55){join(b,o);break;}}
   }else{
      const b=byId(drag.id);
      if(b){
        if(b.x<165){pop(b);}
        else{
          const other=bubbles.filter(o=>o!==b&&dist(o,b)<br(o)+br(b)).sort((a,c)=>dist(a,b)-dist(c,b))[0];
          if(other&&drag.travel>12)join(b,other);
          const r=br(b);b.x=clamp(b.x,175+r,1175-r);b.y=clamp(b.y,145+r,650-r);
        }
      }
   }
   drag=null;
 }
},
update(dt){
 bubbles.forEach((b,i)=>{
   if(drag&&drag.type==='move'&&drag.id===b.id)return;
   const r=br(b),sp=st.drift;
   b.x+=Math.sin(phase*.23+b.seed)*12*sp*dt;
   b.y+=Math.cos(phase*.19+b.seed*1.7)*9*sp*dt;
   b.x=clamp(b.x,175+r,1175-r);b.y=clamp(b.y,145+r,650-r);
 });
 pops.forEach(p=>p.a-=dt*1.5);pops=pops.filter(p=>p.a>0);
},
step(s,t){
 lastTick=s;
 const bar=Math.floor(s/16);
 if(s>0&&s% (16*Number(st.promptBars))===0){
   promptIndex=(promptIndex+1)%PROMPTS.length;
   if(st.adapt&&bubbles.length){
      // A gentle environmental change: one loop adopts the colour suggested by the prompt.
      const b=bubbles[mod(bar,bubbles.length)];
      if(promptIndex===1)b.slot=4;
      else if(promptIndex===5||promptIndex===0)b.slot=5;
      else b.slot=PROMPTS[promptIndex].slot;
   }
 }
 bubbles.forEach((b,i)=>{
   const per=PERIODS[b.size];
   if(mod(s+i,per)===0){
      if(s<16||R()<Math.min(1,st.density+.15)){
        soundBubble(b,t,false);
        links.forEach(l=>{
          const oid=l.a===b.id?l.b:l.b===b.id?l.a:null;
          const o=oid&&byId(oid);
          if(o&&R()<st.share)note(o.slot,[2,4,7][mod(s+i,3)]-(o.slot===4?2*scaleSize():0),t+beat()*.5,{dur:1.4*st.length,gain:.23,attack:.08,pan:clamp((o.x-600)/480,-.8,.8),cut:3200,rev:.3});
        });
      }
   }
 });
 if(s%32===0)note(4,-2*scaleSize(),t,{dur:beat()*6*st.length,gain:.32,attack:.5});
 if(s%32===16)note(5,2,t,{dur:beat()*5*st.length,gain:.25,attack:.7,rev:.4});
},
key(k){
 if(k==='n'){MM.ensure();const b=addBubble(300+R()*750,230+R()*320,Math.floor(R()*5)+1);soundBubble(b,null,true);return true;}
 if(k==='p'){promptIndex=(promptIndex+1)%PROMPTS.length;return true;}
 if(k==='x'&&bubbles.length){MM.ensure();pop(bubbles[bubbles.length-1]);return true;}
 if(k==='b'){MMX.setParam('listen',st.listen==='balanced'?'foreground':st.listen==='foreground'?'background':'balanced');return true;}
 return false;
},
midi(n,v){MM.ensure();const b=bubbles[n%Math.max(1,bubbles.length)];if(b)soundBubble(b,null,true,n%3);else{const a=addBubble(600,380,2);soundBubble(a,null,true);}},
render(){
 rect(0,0,1200,720,'#eee9dc');
 // floating ink contours
 for(let j=0;j<28;j++){
   g.beginPath();
   for(let x=-10;x<=1210;x+=15){
      const y=20+j*27+Math.sin(x*.004+j*.32+phase*.06)*32+Math.sin(x*.009-j*.18)*13+Math.sin(x*.002+j*.7)*20;
      if(x===-10)g.moveTo(x,y);else g.lineTo(x,y);
   }
   g.strokeStyle=j%5===0?'rgba(49,94,112,.20)':'rgba(30,48,56,.075)';g.lineWidth=j%5===0?3:1.2;g.stroke();
 }
 rect(0,0,165,720,'rgba(238,233,220,.88)');
 line(165,0,165,720,'rgba(30,48,56,.35)',1);
 // horizontal title across upper area
 text('Floating Soap Loops',36,74,49,'#1e3038','left',true);
 text('178   /   AMBIENT STUDIO',1110,112,14,'#1e3038','right');
 line(190,132,1170,132,'rgba(30,48,56,.4)',1);

 // upper and lower listening regions
 line(190,390,1170,390,'rgba(30,48,56,.28)',1,[3,9]);
 text('UPPER AIR  ·  BRIGHT, FOR LISTENING',195,158,13,'#315e70');
 text('LOWER AIR  ·  SOFT, FOR IGNORING',195,646,13,'#315e70');

 // wand
 text('WAND',100,285,15,'#1e3038','center',true);
 line(100,443,100,565,'#1e3038',9);
 circle(100,390,53,'rgba(255,255,255,.25)','#1e3038',8);
 circle(100,390,44,null,'rgba(49,94,112,.35)',2);
 text('Return a bubble',82,596,13,'#1e3038','center');
 text('here to release it',82,614,13,'#1e3038','center');

 links.forEach(l=>{
   const a=byId(l.a),b=byId(l.b);if(!a||!b)return;
   g.beginPath();g.moveTo(a.x,a.y);g.quadraticCurveTo((a.x+b.x)/2,(a.y+b.y)/2-45+Math.sin(phase)*8,b.x,b.y);
   g.strokeStyle='rgba(49,94,112,.48)';g.lineWidth=2;g.stroke();
 });
 function drawBubble(b,alpha=1){
   const r=br(b),c=BC[mod(b.slot,6)];
   g.save();g.globalAlpha=alpha;
   circle(b.x,b.y,r,'rgba(245,240,229,.72)');
   for(let j=0;j<7;j++){
      g.beginPath();
      for(let k=0;k<=64;k++){
        const a=k/64*TAU,rr=r*(1-j*.13)+Math.sin(a*3+j*.8+phase*.7+b.seed)*r*.035+Math.sin(a*5-j+b.seed)*r*.018;
        const x=b.x+Math.cos(a)*rr,y=b.y+Math.sin(a)*rr;
        if(k===0)g.moveTo(x,y);else g.lineTo(x,y);
      }
      g.closePath();g.fillStyle=j===0?'rgba(49,94,112,.06)':'rgba(0,0,0,0)';
      g.strokeStyle=j%3===0?c:'rgba(30,48,56,.22)';g.lineWidth=j===0?2.5:1;g.stroke();
   }
   const per=PERIODS[b.size];
   const idx=bubbles.indexOf(b);
   const prog=MM.playing?mod(lastTick+Math.max(0,idx),per)/per:.15;
   g.beginPath();g.arc(b.x,b.y,r+5,-Math.PI/2,-Math.PI/2+TAU*prog);g.strokeStyle=c;g.lineWidth=3;g.stroke();
   circle(b.x,b.y,19,'rgba(245,240,229,.93)');
   text(per,b.x,b.y+6,18,'#1e3038','center',true);
   g.restore();
 }
 bubbles.forEach(b=>drawBubble(b));
 if(drag&&drag.type==='blow'){
   const end=dist(drag.p,drag.start)>25?drag.p:{x:drag.wand?285:drag.p.x,y:drag.wand?390:drag.p.y};
   line(drag.start.x,drag.start.y,end.x,end.y,'#315e70',2,[5,5]);
   drawBubble({id:nextId,x:end.x,y:end.y,size:dist(drag.p,drag.start)>25?drag.size:2,slot:mod(Math.floor((end.y-150)/125),4),seed:0},.65);
 }
 pops.forEach(p=>{g.globalAlpha=Math.max(0,p.a);for(let i=0;i<12;i++){const a=i/12*TAU,rr=p.r+(1-p.a)*35;circle(p.x+Math.cos(a)*rr,p.y+Math.sin(a)*rr,3,'#315e70');}g.globalAlpha=1;});
 // prompt card
 rect(755,0,300,0,'#fff');
 g.save();
 // place the prompt beneath the title without covering the main field
 rect(620,22,440,80,'rgba(245,240,229,.92)');
 line(620,22,620,102,'#b75c43',4);
 text('STUDIO PROMPT',638,46,12,'#a34e38');
 text(PROMPTS[promptIndex].s,638,78,20,'#1e3038','left',true);
 g.restore();
}
};

const initialExtra=clone(T.get());

const cfg={
 bpm:st.tempo,div:4,
 step:(s,t)=>{T.step(s,t);},
 start:()=>{T.start&&T.start();},
 stop:()=>{T.stop&&T.stop();},
 onSamples:list=>MMX.assign(list),
 draw,
 key:e=>{
   if(MMX.key(e))return;
   const k=e.key.toLowerCase();
   if(k==='g'){toggleSide();return;}
   if(k==='escape'){MM.$('#side').classList.remove('open');return;}
   if(k.startsWith('arrow'))e.preventDefault();
   if(T.key&&T.key(k,e))return;
 },
 setup(){
   MM.ensure();const c=MM.ctx;
   N.mix=c.createGain();N.mix.gain.value=st.master;N.mix.connect(MM.out);
   N.pre=c.createGain();N.pre.gain.value=.8;N.pre.connect(N.mix);
   N.rv=c.createGain();N.dl=c.createGain();N.rv.gain.value=st.reverb;N.dl.gain.value=st.delay;
   N.pre.connect(N.rv);N.rv.connect(MM.rev);N.pre.connect(N.dl);N.dl.connect(MM.dly);
   fallback();
   cv=MM.canvas('#cv');g=cv.g;fitView();
   const factory={};
   Object.entries(Object.assign({'Initial setting':{}},DEF.presets||{})).forEach(([name,o])=>{
      const params=Object.assign(clone(initialState),o);
      factory[name]={full:{params,bpm:params.tempo,extra:clone(initialExtra)}};
   });
   MMX.init({
     state:st,
     slots:DEF.slots.map((label,i)=>({label,kind:'new'+i,rv:.18+i*.025,dl:i===4?.03:.1,gain:.8})),
     onSlot:i=>note(i,i===4?-14:0),
     factory,
     extra:{get:()=>clone(T.get()),set:x=>{if(x){T.set(clone(x));drag=null;}}},
     midi:(n,v,on)=>{if(on)T.midi(mod(n-36,120),v/127,n);},
     midiHelp:DEF.midiHelp+' MIDI learn maps controllers to any setting.',
     keys:[...DEF.keys,['G','settings drawer'],['D','sample deck with S and E trim handles'],['F','full-screen audio-reactive visuals']]
   });
   MMX.vj('#view');
   const A=MM.$('#c0'),B=MM.$('#c1'),C=MM.$('#c2');
   (DEF.controls||[]).forEach(([k,o])=>addControl(A,k,o));
   addControl(B,'tempo',{label:'Tempo',min:50,max:170,step:1,on:v=>{MM.bpm=v;MM.setDelay(.75*60/v);}});
   addControl(B,'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});
   addControl(B,'scale',{type:'select',label:'Scale',options:(DEF.scales||[['major','major'],['minor','minor'],['dorian','dorian'],['lydian','lydian'],['penta','major pentatonic'],['minpent','minor pentatonic']])});
   addControl(B,'length',{label:'Note length',min:.25,max:2.5,step:.05});
   addControl(B,'density',{label:'Density',min:.1,max:1,step:.01});
   addControl(C,'reverb',{label:'Reverb',min:0,max:1});
   addControl(C,'delay',{label:'Delay',min:0,max:.8});
   addControl(C,'master',{label:'Master level',min:0,max:1.2});
   MM.drag(MM.$('#cv'),pointer);
   MM.$('#gear').onclick=toggleSide;
   MM.$('#reset').onclick=()=>{T.set(clone(initialExtra));drag=null;MM.toast('Playing surface reset');};
   if(T.setup)T.setup();
 }
};
MM.init(cfg);
