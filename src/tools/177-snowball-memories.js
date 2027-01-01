/*META
{
 "title": "Snowball Memories",
 "category": "found-sound production",
 "interaction_family": "Rolling and growing a snowball to accumulate sound fragments",
 "interaction": "Rolling and growing a snowball: push the snowball through scattered voice memos and field recordings, which stick to it and join the loop. The ball grows heavier as it gathers sounds. Roll a large ball into the summit burst to release a euphoric drop.",
 "idea": "Everyday recordings gather into a rolling snowball, growing from a few intimate fragments into a full dance-floor release.",
 "how": "Grab the snowball and drag it across the snow. Speech bubbles hold voice sounds and torn paper slips hold field recordings. Each fragment you touch plays immediately and joins the loop. With six or more fragments, roll into the burst on the right for four bars of euphoria. Pressing elsewhere on the snow and dragging sends the snowball towards your pointer. X sheds the latest fragment; after twelve, new fragments replace the oldest. Arrow keys also roll the ball.",
 "play": "Your route decides which sounds accumulate and in what order. Gathered fragments set the arrangement, the growing size controls the build, and reaching the summit releases the drop.",
 "controls": "Six sample slots; rolling snowball storing up to twelve fragments; garage or house drums; swing, brightness, momentum and drum level; tempo, key, scale, note length, density, reverb, delay and full-screen VJ.",
 "manifesto": {
  "name": "Cumulative layering of voice memos and field recordings in dance production",
  "short": "Cumulative found-sound layering",
  "author": "Inspired by Cumulative found-sound layering",
  "year": "2000s onwards",
  "where": "Portable recording and electronic dance music",
  "ideas": [
   "In our words: A producer can build a track by accumulating small recordings, keeping personal voices recognisable beside the sounds of everyday places.",
   "In our words: Adding layers gradually, brightening the tone and tightening the drums creates anticipation before a dance-music drop.",
   "In our words: In the drop, wider chords and a stronger bass line give the collected fragments a new harmonic setting."
  ],
  "quotes": [],
  "system": "The snowball stores each collected fragment as an event in a one-bar loop. Its size opens the filter and adds drum fills. At the summit, slots 5 and 6 add bass and chords over garage or house drums, while some collected fragments repeat as short stutters."
 },
 "design": {
  "name": "Silver Age comic-book printing",
  "short": "Silver Age comic-book printing",
  "era": "1950s to 1960s",
  "hallmarks": [
   "Thick black panel borders divide the page into a masthead and one large scene",
   "Primary red, yellow and blue inks with visible halftone dots",
   "Angular caption boxes, speech bubbles and jagged action bursts",
   "Tall, slanted hand-lettered display type"
  ],
  "works": [
   "American adventure and science-fiction comic books of the late 1950s",
   "Pop art paintings and prints of enlarged comic panels from the early 1960s",
   "Comic-book lettering and sound-effect layouts from the 1960s"
  ]
 },
 "try": [
  "Load a short phone recording of your own voice into slot 1 and rain into slot 3. Use D to trim both with the S and E handles, then roll through the speech bubbles and paper slips.",
  "Put recordings from two different days into slots 1 and 2, and a train or street into slot 4. Roll in a winding path to mix them, press Space and listen to the loop.",
  "Load your own bass note and sustained chord into slots 5 and 6. Choose house drums in Settings, gather at least six fragments and record the summit drop with REC."
 ],
 "deep": true,
 "date": "2027-01-01",
 "bpm": 130,
 "fonts": "family=Bangers&family=Patrick+Hand",
 "kicker": "FOUND-SOUND PRODUCTION · CUMULATIVE FOUND-SOUND LAYERING"
}
*/
/*CSS

:root{--bg:#f6d743;--fg:#171513;--acc:#e83b32;--bar-bg:#171513;--bar-fg:#fff6dc;--bar-font:'Patrick Hand',sans-serif;--head-font:'Bangers',serif;--learn-font:'Patrick Hand',sans-serif;--learn-bg:#fff6dc;--learn-fg:#171513;--deck-bg:#fff6dc;--deck-fg:#171513}
#view{position:absolute;inset:0;overflow:hidden;background:#f6d743}
#cv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
#cv:active{cursor:grabbing}
#hint{width:max-content;white-space:nowrap;position:absolute;left:50%;bottom:9px;transform:translateX(-50%);max-width:96%;background:#171513;color:#fff6dc;font:600 14px 'Patrick Hand',sans-serif;padding:8px 16px;pointer-events:none;z-index:5;text-align:center;border:1px solid #e83b32}
#gear{position:absolute;right:14px;top:12px;z-index:21;font:700 12px 'Patrick Hand',sans-serif;letter-spacing:.12em;background:#171513;color:#fff6dc;border:1px solid #e83b32;padding:8px 12px;cursor:pointer}
#side{position:absolute;right:0;top:0;bottom:0;width:350px;overflow:auto;transform:translateX(105%);transition:transform .25s;z-index:20;padding:54px 16px 20px;background:#fff6dc;color:#171513;border-left:4px solid #e83b32;font:14px 'Patrick Hand',sans-serif}
#side.open{transform:none}
#side h3{font:700 21px 'Bangers',serif;margin:16px 0 8px;border-bottom:1px solid #e83b32;padding-bottom:4px}
#side .mmx-ctl{grid-template-columns:132px 1fr 42px;font-size:13px}
#side .mmx-ctl select{grid-column:2/4;min-width:0}
#side input{accent-color:#e83b32}
#reset{margin-top:16px;padding:8px 12px;background:transparent;color:inherit;border:1px solid currentColor;cursor:pointer;font:inherit}
#mm-learn-dlg h2{font-family:'Bangers',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:14px;bottom:auto;left:50%;right:auto}
@media(max-width:800px){#hint{white-space:normal;width:94%;font-size:12px}}
#mm-bar{font-family:'Courier New',Courier,monospace;letter-spacing:0}
#mm-bar>*{flex-shrink:0}
#mm-bar #mm-smp{flex-shrink:1;min-width:0;overflow:hidden}

#hint{border:3px solid #171513;border-radius:16px;font-size:17px}
#gear{border:3px solid #171513;background:#f6d743;color:#171513;transform:rotate(2deg);box-shadow:3px 3px 0 #171513}
#side{border-left:5px solid #171513}#mm-learn-dlg h2{font-weight:400;letter-spacing:.04em}

*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Snowball Memories: Grab the snowball and roll through the sounds · Reach the summit with six or more for the drop"></canvas><div id="hint">Grab the snowball and roll through the sounds · Reach the summit with six or more for the drop</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><h3>Snowball and drums</h3><div id="c0"></div><h3>Time and tuning</h3><div id="c1"></div><h3>Space and level</h3><div id="c2"></div><button id="reset">Reset playing surface</button><div id="extra"></div></div>
*/
const DEF={"bpm": 130, "key": 9, "scale": "minor", "density": 0.8, "dur": 0.6, "seed": 177, "hint": "Grab the snowball and roll through the sounds · Reach the summit with six or more for the drop", "slots": ["Close voice memo", "Second voice memo", "Rain and footsteps", "Street or station recording", "Warm bass", "Euphoric chord"], "params": {"groove": "garage", "drums": 0.75, "swing": 0.12, "brightness": 0.5, "momentum": true}, "controls": [["groove", {"type": "select", "label": "Drums", "options": [["garage", "two-step garage"], ["house", "four-to-the-floor house"]]}], ["drums", {"label": "Drum level", "min": 0, "max": 1.2}], ["swing", {"label": "Swing", "min": 0, "max": 0.4}], ["brightness", {"label": "Brightness", "min": 0, "max": 1}], ["momentum", {"type": "check", "label": "Rolling momentum"}]], "presets": {"House on the mountain": {"groove": "house", "tempo": 124, "scale": "major", "key": 0}, "Quiet winter voice": {"density": 0.4, "reverb": 0.65, "brightness": 0.15, "tempo": 116}, "Busy recollection": {"density": 1, "length": 0.65, "delay": 0.35}}, "drawer": "Snowball and drums", "keys": [["Arrows", "roll the snowball"], ["X", "shed the latest collected fragment"], ["A", "release the drop once six fragments are gathered"], ["B", "switch garage and house drums"]], "midiHelp": "MIDI notes collect a remaining fragment from the snowfield.", "theme": {"bg": "#f6d743", "fg": "#171513", "acc": "#e83b32", "bar": "#171513", "barfg": "#fff6dc", "paper": "#fff6dc", "ink": "#171513", "head": "'Bangers'", "body": "'Patrick Hand'", "fonts": "family=Bangers&family=Patrick+Hand"}};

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


const COL=['#e83b32','#ef7b2e','#2457b5','#168c87','#7b3f98','#d63d86'];
const NAMES=['VOICE','VOICE','FIELD','FIELD','BASS','CHORD'];
let ball,frags,collected,trail=[],drop=0,lastStep=-1,burst=0,clockMove=0,armed=true;
const PROG=[0,5,3,4];
function makeFrag(i){
 const cols=6, row=Math.floor(i/cols), col=i%cols;
 const slot=[0,2,1,3][(row*2+col+(row>1?1:0))%4];
 return {x:285+col*119+(row%2)*12+(i%3)*5,y:230+row*108+((col*37+row*19)%25)-12,slot,d:[0,2,4,5,3,7,1,6][(i*3+row)%8],on:true,wait:0};
}
function init(){
 ball={x:190,y:375,vx:0,vy:0,rot:0};
 frags=Array.from({length:24},(_,i)=>makeFrag(i));
 collected=[{slot:0,d:0,pos:0},{slot:2,d:4,pos:.2}];
 trail=[];drop=0;burst=0;armed=true;
}
init();
const radius=()=>30+Math.sqrt(collected.length)*12;
function collect(f,t){
 f.on=false;f.wait=8;
 const item={slot:f.slot,d:f.d,pos:(Math.round(f.x)%4)*.1};
 if(collected.length>=12)collected.shift();
 collected.push(item);
 note(item.slot,item.d,t,{dur:.48*st.length,gain:.62,pan:(f.x/1200-.5)*1.3,pos:item.pos,x:f.x,y:f.y});
}
function launchDrop(t){
 drop=64;burst=1;armed=false;
 [0,2,4,scaleSize()].forEach((d,j)=>note(5,d+scaleSize(),(t??now())+j*.02,{dur:1.8*st.length,gain:.42,pan:(j-1.5)*.4}));
 note(4,-2*scaleSize(),t,{dur:1.1,gain:.65});
 drum('kick',t??now(),1);
 MM.noise(t??now(),.9,{freq:2500,type:'highpass',gain:.1,dest:N.pre});
 trail=[];
 MM.toast('Snowball burst: euphoric drop');
}
function moveBall(nx,ny){
 const r=radius();
 nx=clamp(nx,35+r,1165-r);ny=clamp(ny,190+r*.5,635-r*.5);
 const old={x:ball.x,y:ball.y};const next={x:nx,y:ny};
 const dd=dist(old,next);if(dd<.01)return;
 ball.x=nx;ball.y=ny;ball.rot+=(nx-old.x)/r;
 clockMove+=dd;
 frags.forEach(f=>{if(f.on&&segDist(f,old,next)<radius()+17)collect(f);});
 if(clockMove>28){clockMove=0;trail.push({x:ball.x,y:ball.y,r:radius(),a:1});if(trail.length>70)trail.shift();}
 // The summit burst on the right accepts a snowball with at least six memories.
 const summit=Math.hypot(ball.x-1060,ball.y-390);
 if(summit>150+radius()*.45)armed=true;
 if(armed&&summit<100+radius()*.45){
   if(collected.length>=6){launchDrop();}
 }
}
function shake(){
 if(collected.length>1){const c=collected.pop();note(c.slot,c.d+scaleSize(),null,{dur:.3,gain:.4});}
}
function star(x,y,ro,ri,n,c,stroke,rot=0){
 const pts=[];for(let i=0;i<n*2;i++){const a=rot+i*Math.PI/n,r=i%2?ri:ro;pts.push([x+Math.cos(a)*r,y+Math.sin(a)*r]);}path(pts,c,stroke,3);
}
function fragDraw(f,i){
 if(!f.on)return;
 const y=f.y+Math.sin(phase*2+i)*3,c=COL[f.slot];
 g.save();g.translate(f.x,y);g.rotate((i%2?1:-1)*.08);
 if(f.slot<2){
   round(-32,-20,64,36,12,c,'#171513',3);path([[-12,14],[-19,28],[3,14]],c,'#171513',2);
   rect(-14,11,17,6,c);
 }else{
   path([[-32,-16],[28,-21],[34,15],[-27,21]],c,'#171513',3);
 }
 text(noteName(f.d),0,7,22,'#fff6dc','center',true);
 g.restore();
}
const T={
get:()=>({ball:{x:ball.x,y:ball.y,rot:ball.rot},collected,active:frags.map(f=>f.on)}),
set:x=>{if(!x||!x.ball)return;ball=Object.assign({vx:0,vy:0},x.ball);collected=x.collected;frags.forEach((f,i)=>{f.on=x.active?!!x.active[i]:true;f.wait=0;});trail=[];drop=0;armed=true;},
pointer(p,kind){
 if(kind==='down'){
   const near=dist(p,ball)<radius()+35;
   drag={last:p,dx:near?ball.x-p.x:0,dy:near?ball.y-p.y:0,direct:near};
   ball.vx=ball.vy=0;
   note(collected.length?collected[collected.length-1].slot:0,collected.length?collected[collected.length-1].d:0,null,{dur:.4,gain:.55,x:ball.x,y:ball.y,c:'#171513'});
   if(!near){drag.direct=false;}
   return;
 }
 if(!drag)return;
 if(kind==='move'){
   if(drag.direct){
     const ox=ball.x,oy=ball.y;
     moveBall(p.x+drag.dx,p.y+drag.dy);
     const dx=ball.x-ox,dy=ball.y-oy;
     ball.vx=clamp(dx*4,-650,650);ball.vy=clamp(dy*4,-650,650);
     // Repeated sharp reversals shed a layer, so the snowball can be made smaller.
     if(dx* (drag.prevDx||0)<0 && Math.abs(dx)>8 && Math.abs(drag.prevDx||0)>8){drag.rev=(drag.rev||0)+1;}
     if(Math.abs(dx)>8)drag.prevDx=dx;
   }else{
     // Pressing elsewhere sends the snowball rolling towards the pointer.
     drag.target=p;
   }
   drag.last=p;
 }
 if(kind==='up'){
   if(!st.momentum){ball.vx=0;ball.vy=0;}
   else{ball.vx*=.45;ball.vy*=.45;}
   drag=null;
 }
},
update(dt){
 frags.forEach((f,i)=>{if(!f.on){f.wait-=dt;if(f.wait<=0){const n=makeFrag(i);if(dist(n,ball)>radius()+45){Object.assign(f,n);}else f.wait=1;}}});
 if(drag&&!drag.direct&&drag.target){
   const d=dist(ball,drag.target),step=520*dt;
   if(d>1){const k=Math.min(1,step/d);moveBall(ball.x+(drag.target.x-ball.x)*k,ball.y+(drag.target.y-ball.y)*k);}
 }else if(!drag&&(Math.abs(ball.vx)+Math.abs(ball.vy)>8)){
   moveBall(ball.x+ball.vx*dt,ball.y+ball.vy*dt);
   const damp=Math.exp(-dt*5);ball.vx*=damp;ball.vy*=damp;
 }
 trail.forEach(t=>t.a-=dt*.22);trail=trail.filter(t=>t.a>0);
 burst=Math.max(0,burst-dt*.7);
},
step(s,t){
 lastStep=s;const k=s%16,bar=Math.floor(s/16),tt=t+(k%2?st.swing*beat()/4:0);
 const c=collected.length/12,full=drop>0,dv=st.drums;
 if(st.groove==='house'){
   if(k%4===0)drum('kick',tt,.85*dv);
   if(k===4||k===12)drum('snare',tt,.75*dv);
   if(k%4===2)drum('hat',tt,dv);
 }else{
   if(k===0||k===7||k===10)drum('kick',tt,.85*dv);
   if(k===4||k===12)drum('snare',tt,.8*dv);
   if(k%2===0||k===3||k===11||k===15)drum('hat',tt,(k%2?.55:.9)*dv);
 }
 const order=[0,8,4,12,2,10,6,14,3,11,7,15,1,9,5,13];
 const n=Math.max(1,Math.min(16,Math.round(collected.length*1.35*st.density+.5)));
 const rank=order.indexOf(k);
 if(collected.length&&rank<n){
   const q=collected[(rank+bar)%collected.length];
   const chop=full&&rank%5===0?2:1;
   for(let j=0;j<chop;j++)note(q.slot,q.d+(full&&j?2:0),tt+j*beat()/8,{dur:(chop>1?.2:.38)*st.length,gain:full?.34:.43,pos:q.pos,pan:q.slot%2?.4:-.4,cut:full?12000:1400+c*7000+st.brightness*3500});
 }
 if(!full&&c>=.5&&k>=12)drum('snare',tt,(.2+c*.45)*dv);
 if(!full&&c>=.5&&k===0)MM.noise(t,beat()*3.5,{freq:400,sweep:5000,gain:.035*c,attack:beat()*2,dest:N.pre});
 const root=PROG[bar%4];
 if(full){
   if(k===0||k===8)[0,2,4,scaleSize()].forEach((d,j)=>note(5,root+d,t+j*.012,{dur:beat()*1.8*st.length,gain:.27,pan:(j-1.5)*.45}));
   if(k===0||k===3||k===6||k===10)note(4,root-2*scaleSize(),tt,{dur:beat()*.65,gain:.55});
   drop--;
 }else if(k===0)note(4,root-2*scaleSize(),t,{dur:beat()*.8,gain:.35});
},
key(k){
 const mv={arrowup:[0,-45],arrowdown:[0,45],arrowleft:[-55,0],arrowright:[55,0]}[k];
 if(mv){MM.ensure();moveBall(ball.x+mv[0],ball.y+mv[1]);if(!MM.playing)note(0,2,null,{dur:.25,gain:.3});return true;}
 if(k==='b'){MMX.setParam('groove',st.groove==='garage'?'house':'garage');return true;}
 if(k==='x'){shake();return true;}
 if(k==='a'&&collected.length>=6){launchDrop();return true;}
 return false;
},
midi(n,v){const avail=frags.filter(f=>f.on);if(avail.length)collect(avail[n%avail.length]);},
render(){
 rect(0,0,1200,720,'#f6d743');
 // comic masthead
 rect(18,14,1164,112,'#e83b32');g.strokeStyle='#171513';g.lineWidth=5;g.strokeRect(18,14,1164,112);
 g.save();g.beginPath();g.rect(20,16,1160,108);g.clip();
 for(let x=30;x<1180;x+=18)for(let y=24;y<126;y+=18)circle(x+(Math.floor(y/18)%2)*9,y,2.2,'rgba(23,21,19,.18)');
 g.restore();
 g.save();g.translate(48,99);g.rotate(-.025);g.font="700 80px 'Bangers', sans-serif";g.textAlign='left';g.lineJoin='round';g.lineWidth=10;g.strokeStyle='#171513';g.strokeText('SNOWBALL MEMORIES!',5,5);g.fillStyle='#171513';g.fillText('SNOWBALL MEMORIES!',5,5);g.strokeText('SNOWBALL MEMORIES!',0,0);g.fillStyle='#fff6dc';g.fillText('SNOWBALL MEMORIES!',0,0);g.restore();
 path([[805,29],[1050,29],[1042,112],[796,112]],'#fff6dc','#171513',4);
 text(drop>0?'BOOM! THE DROP':'CHAPTER 177',920,65,30,'#171513','center',true);
 text(drop>0?Math.ceil(drop/16)+' bars of euphoria':collected.length+' / 12 memories gathered',920,96,21,'#171513','center');

 // main panel
 rect(18,140,1164,515,'#70b9d8');
 g.save();g.beginPath();g.rect(18,140,1164,515);g.clip();
 for(let x=25;x<1180;x+=20)for(let y=150;y<655;y+=20)circle(x+(Math.floor(y/20)%2)*10,y,1+(y-150)/170,'rgba(255,246,220,.28)');
 path([[18,340],[130,220],[220,300],[370,190],[520,330],[680,210],[830,320],[980,185],[1182,320],[1182,655],[18,655]],'#fff6dc','#171513',4);
 path([[18,410],[210,350],[420,400],[650,345],[870,395],[1182,340],[1182,655],[18,655]],'#cce8e5','#171513',3);
 // little pines along the upper edge
 [75,1140].forEach((x,i)=>{const y=205+(i%2)*17;path([[x,y-48],[x-23,y-8],[x-12,y-8],[x-34,y+22],[x+34,y+22],[x+12,y-8],[x+23,y-8]],'#168c87','#171513',3);rect(x-5,y+22,10,14,'#171513');});
 trail.forEach(t=>{g.globalAlpha=t.a*.32;ellipse(t.x,t.y+t.r*.55,t.r*.8,t.r*.32,'#70b9d8');});g.globalAlpha=1;

 // destination burst
 star(1060,390,112+Math.sin(phase*3)*4+burst*20,78,14,collected.length>=6?'#f6d743':'#ffdf78','#171513',phase*.08);
 text(collected.length>=6?'DROP!':'SUMMIT',1060,383,43,'#e83b32','center',true);
 text(collected.length>=6?'ROLL IN HERE':'GATHER 6',1060,416,24,'#171513','center',true);
 frags.forEach(fragDraw);

 // snowball
 const r=radius();
 ellipse(ball.x+8,ball.y+r*.85,r*1.05,r*.3,'rgba(23,21,19,.3)');
 circle(ball.x,ball.y,r,'#fffdf2','#171513',5);
 g.save();g.beginPath();g.arc(ball.x,ball.y,r-3,0,TAU);g.clip();
 circle(ball.x+r*.35,ball.y+r*.35,r*.95,'rgba(36,87,181,.16)');
 collected.forEach((c,i)=>{const a=ball.rot+i*2.399,rr=r*(.2+.62*Math.sqrt((i+.5)/Math.max(1,collected.length)));circle(ball.x+Math.cos(a)*rr,ball.y+Math.sin(a)*rr,5+Math.min(5,r/18),COL[c.slot],'#171513',2);});
 g.restore();circle(ball.x,ball.y,r,null,'#171513',5);
 if(!drag){text('ROLL ME',ball.x,ball.y-r-13,25,'#171513','center',true);}
 if(burst>0){g.globalAlpha=burst;star(ball.x,ball.y,150,100,12,null,'#e83b32',phase);g.globalAlpha=1;}

 // caption
 rect(34,153,520,36,'#fff6dc');g.strokeStyle='#171513';g.lineWidth=3;g.strokeRect(34,153,520,36);
 text('SPEECH BUBBLES = VOICES     TORN SLIPS = FIELD RECORDINGS',46,178,19,'#171513');
 g.restore();
 g.strokeStyle='#171513';g.lineWidth=5;g.strokeRect(18,140,1164,515);
 // collected loop strip
 collected.forEach((c,i)=>{const x=35+i*43;rect(x,620,35,22,COL[c.slot]);g.strokeStyle='#171513';g.lineWidth=2;g.strokeRect(x,620,35,22);});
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
