/*META
{
 "title": "Swerving Atoms",
 "category": "nature/philosophy",
 "interaction_family": "Swiping falling atoms off course to cause collisions and composite chords",
 "interaction": "Swiping falling atoms off course: sweep across descending atoms to knock them sideways in the direction of your stroke. Deflected atoms collide and bind into clusters, and each cluster sounds as a chord or arpeggio. At the bottom, clusters dissolve and their atoms return from above.",
 "idea": "An ancient philosophy of atoms, empty space and unpredictable swerves becomes a field of falling notes that combine into temporary chords and then dissolve.",
 "how": "Sweep the pointer across the falling atoms while holding it down. The direction of your sweep changes their course and bends each deflected atom towards a nearby atom lying that way. when they meet, they join and play together. A direct tap also gives an atom a small swerve. Press Space for a repeating pulse and a steady stream; atoms also drift silently while stopped so you can begin immediately. Keys 1 to 6 deflect an atom, and A sends a broad swerve across the field.",
 "play": "The atoms normally fall in parallel without meeting. Your stroke introduces the deviation that makes encounters possible. Cluster size determines how many notes sound together, while dissolving at the lower edge returns every composite to separate atoms.",
 "controls": "Six sample slots; atom count, fall speed, spontaneous swerve, cluster limit, collision and dissolution sounds; tempo, key, scale, density, length and effects.",
 "manifesto": {
  "name": "Epicurean atomism and the swerve",
  "short": "Epicurean atomism",
  "author": "Inspired by Epicurean atomism",
  "year": "4th to 3rd century BCE",
  "where": "Ancient Greece and Rome",
  "ideas": [
   "In our words: The physical world consists of indivisible atoms moving through empty space.",
   "In our words: A minute, unpredictable swerve allows atoms to meet rather than continue forever along parallel paths.",
   "In our words: Collisions create composite things, which exist for a time and eventually dissolve back into atoms.",
   "In our words: The swerve was also used to explain how events and human choices need not be entirely predetermined."
  ],
  "quotes": [],
  "system": "Atoms are individual notes travelling downward. Pointer strokes impart lateral velocity. Nearby atoms merge up to a chosen cluster limit, retaining the notes and timbres of their members. Clusters fall more slowly, play combined notes and dissolve at the lower boundary. Spontaneous swerves can be added in Settings."
 },
 "design": {
  "name": "Papel picado festival banners",
  "short": "Papel picado festival banners",
  "era": "19th century to present",
  "hallmarks": [
   "Rows of brightly coloured paper banners with scalloped edges",
   "Symmetrical cut-out flowers, birds and star shapes shown through perforations",
   "Strong contrasting colours such as magenta, orange, turquoise and yellow",
   "Rounded festive lettering and repeated decorative borders"
  ],
  "works": [
   "Mexican papel picado banners made for festivals and family celebrations",
   "Traditional chisel-cut tissue paper banners from Puebla and Mexico City",
   "Contemporary papel picado installations using layered sheets of coloured tissue"
  ]
 },
 "try": [
  "Load six short percussive recordings with FOLDER and trim them with S and E. Sweep slowly through several atoms to turn separate hits into chords.",
  "Put sustained vowel recordings into slots 1 to 4 and a low drone into slot 5. Increase note length and cluster limit, then record the clusters as they form.",
  "Raise spontaneous swerve, lower the fall speed and press Space. Leave most atoms untouched, intervening only when you want a new chord, and watch the full-screen view with F."
 ],
 "deep": true,
 "date": "2026-12-30",
 "bpm": 96,
 "fonts": "family=Fredoka:wght@600;700&family=Nunito+Sans:wght@400;600;700",
 "kicker": "NATURE/PHILOSOPHY · EPICUREAN ATOMISM"
}
*/
/*CSS

:root{--bg:#211b38;--fg:#fff3d8;--acc:#ffbe3d;--bar-bg:#ffbe3d;--bar-fg:#211b38;--bar-font:'Nunito Sans',sans-serif;--head-font:'Fredoka',serif;--learn-font:'Nunito Sans',sans-serif;--learn-bg:#fff3d8;--learn-fg:#211b38;--deck-bg:#fff3d8;--deck-fg:#211b38}
#view{position:absolute;inset:0;overflow:hidden;background:#211b38}
#cv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair}
#cv:active{cursor:grabbing}
#hint{width:max-content;white-space:nowrap;position:absolute;left:50%;bottom:9px;transform:translateX(-50%);max-width:96%;background:#ffbe3d;color:#211b38;font:600 14px 'Nunito Sans',sans-serif;padding:8px 16px;pointer-events:none;z-index:5;text-align:center;border:1px solid #ffbe3d}
#gear{position:absolute;right:14px;top:12px;z-index:21;font:700 12px 'Nunito Sans',sans-serif;letter-spacing:.12em;background:#ffbe3d;color:#211b38;border:1px solid #ffbe3d;padding:8px 12px;cursor:pointer}
#side{position:absolute;right:0;top:0;bottom:0;width:350px;overflow:auto;transform:translateX(105%);transition:transform .25s;z-index:20;padding:54px 16px 20px;background:#fff3d8;color:#211b38;border-left:4px solid #ffbe3d;font:14px 'Nunito Sans',sans-serif}
#side.open{transform:none}
#side h3{font:700 21px 'Fredoka',serif;margin:16px 0 8px;border-bottom:1px solid #ffbe3d;padding-bottom:4px}
#side .mmx-ctl{grid-template-columns:132px 1fr 42px;font-size:13px}
#side .mmx-ctl select{grid-column:2/4;min-width:0}
#side input{accent-color:#ffbe3d}
#reset{margin-top:16px;padding:8px 12px;background:transparent;color:inherit;border:1px solid currentColor;cursor:pointer;font:inherit}
#mm-learn-dlg h2{font-family:'Fredoka',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:14px;bottom:auto;left:50%;right:auto}
@media(max-width:800px){#hint{white-space:normal;width:94%;font-size:12px}}

#hint{border-radius:3px}#gear{border:2px solid #211b38}

*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Swerving Atoms: Hold and sweep across falling atoms to deflect them · Collisions join atoms into chords"></canvas><div id="hint">Hold and sweep across falling atoms to deflect them · Collisions join atoms into chords</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><h3>Atoms and the void</h3><div id="c0"></div><h3>Time and tuning</h3><div id="c1"></div><h3>Space and level</h3><div id="c2"></div><button id="reset">Reset playing surface</button><div id="extra"></div></div>
*/
const DEF={"bpm": 96, "key": 4, "scale": "penta", "density": 0.7, "dur": 1.1, "reverb": 0.4, "delay": 0.25, "seed": 175, "hint": "Hold and sweep across falling atoms to deflect them · Collisions join atoms into chords", "slots": ["Light atom", "Glass atom", "Air atom", "Struck atom", "Deep atom", "Cluster shimmer"], "params": {"count": 16, "fall": 0.55, "swerve": 0.18, "maxCluster": 4, "pulse": 0.5}, "controls": [["count", {"label": "Atom population", "min": 6, "max": 28, "step": 1}], ["fall", {"label": "Fall speed", "min": 0.15, "max": 1.5}], ["swerve", {"label": "Spontaneous swerve", "min": 0, "max": 1}], ["maxCluster", {"type": "number", "label": "Cluster limit", "min": 2, "max": 5, "step": 1}], ["pulse", {"label": "Pulse level", "min": 0, "max": 1}]], "presets": {"Crowded bright void": {"count": 26, "fall": 0.8, "density": 0.9, "tempo": 116}, "Few slow encounters": {"count": 10, "fall": 0.3, "length": 2, "reverb": 0.75}, "Spontaneous swerves": {"swerve": 0.8, "count": 20, "maxCluster": 3, "key": 0, "scale": "minor"}}, "drawer": "Atoms and the void", "keys": [["1 to 6", "deflect an atom"], ["A", "swerve several atoms"], ["Left / Right", "deflect all visible atoms slightly"]], "midiHelp": "MIDI notes deflect an atom and set the pitch of its sound.", "theme": {"bg": "#211b38", "fg": "#fff3d8", "acc": "#ffbe3d", "bar": "#ffbe3d", "barfg": "#211b38", "paper": "#fff3d8", "ink": "#211b38", "head": "'Fredoka'", "body": "'Nunito Sans'", "fonts": "family=Fredoka:wght@600;700&family=Nunito+Sans:wght@400;600;700", "cursor": "crosshair"}};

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


const AC=['#ff5d8f','#36d1c4','#ffbe3d','#ff8b45','#a99af5','#9bd66f'];
let atoms=[],bursts=[],trail=[],nextAtom=1,collisions=0,dissolutions=0,lastCollision=-1;
function makeAtom(i=0,initial=false){
 const slot=(nextAtom+i)%5;
 const x=initial?115+(i%8)*138+((Math.floor(i/8)%2)*35):100+R()*1000;
 const y=initial?205+Math.floor(i/8)*190+(i%3)*28:165+R()*25;
 return {id:nextAtom++,x:clamp(x,80,1120),y,vx:0,vy:0,members:[{slot,d:[0,2,4,1,3,5,7,6][(nextAtom+i)%8]}],cool:0,rot:R()*TAU};
}
atoms=Array.from({length:16},(_,i)=>makeAtom(i,true));
// Arrange an initial pair so a gentle sweep can bring neighbours together.
atoms[1].x=atoms[0].x+105;atoms[1].y=atoms[0].y;
const radius=a=>20+(a.members.length-1)*8;

function atomSound(a,t=null,gain=.55){
 const tt=t??now();
 a.members.forEach((m,j)=>{
   const d=m.slot===4?m.d-scaleSize():m.d;
   note(m.slot,d,tt+j*.045,{dur:st.length*(a.members.length>1?1.35:.85),gain:gain/Math.sqrt(a.members.length),pan:clamp((a.x-600)/600,-.85,.85)});
 });
 if(a.members.length>2)note(5,a.members[0].d+scaleSize(),tt+.08,{dur:1.4*st.length,gain:gain*.25,pan:clamp((a.x-600)/600,-1,1)});
}
function burst(x,y,c,n=10){for(let j=0;j<n;j++){const a=j/n*TAU+R()*.3;bursts.push({x,y,vx:Math.cos(a)*(40+R()*90),vy:Math.sin(a)*(40+R()*90),life:1,c});}if(bursts.length>180)bursts.splice(0,bursts.length-180);}
function deflect(a,dx,dy=0,strength=1){
 if(!a)return;
 const len=Math.hypot(dx,dy)||1;
 // The swerve carries the atom towards a nearby atom lying in the stroke's direction.
 const candidates=atoms.filter(b=>b!==a&&(b.x-a.x)*dx>=0&&dist(a,b)<360).sort((u,v)=>dist(a,u)-dist(a,v));
 const target=candidates[0];
 if(target){
   const time=.85;
   a.vx=clamp((target.x+target.vx*time*.5-a.x)/time,-420,420);
   const ownFall=28+st.fall*65;
   a.vy=clamp((target.y-a.y)/time*.65,-80,120);
   a.cool=0;atomSound(a,null,.6);burst(a.x,a.y,AC[a.members[0].slot],6);return;
 }
 a.vx=clamp(a.vx+dx/len*235*strength,-420,420);
 a.vy=clamp(a.vy+dy/len*65,-100,120);
 a.cool=0;
 atomSound(a,null,.6);
 burst(a.x,a.y,AC[a.members[0].slot],6);
}
function removeAndRespawn(a){
 atoms.splice(atoms.indexOf(a),1);
 if(atoms.length<st.count)atoms.push(makeAtom(Math.floor(R()*8),false));
}
let collisionClock=0;
function collide(a,b){
 const total=a.members.length+b.members.length;
 const mid={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
 collisions++;
 if(total<=clamp(Math.round(st.maxCluster),2,5)){
   a.x=mid.x;a.y=mid.y;
   a.vx=(a.vx+b.vx)*.35;a.vy=(a.vy+b.vy)*.35;
   a.members=a.members.concat(b.members);a.cool=.25;
   atoms.splice(atoms.indexOf(b),1);
   burst(mid.x,mid.y,AC[a.members[0].slot],14);
   if(collisionClock-lastCollision>.035){atomSound(a,null,.62);lastCollision=collisionClock;}
 }else{
   const dx=a.x-b.x||1,dy=a.y-b.y,l=Math.hypot(dx,dy);
   const nx=dx/l,ny=dy/l;
   const av=a.vx,bv=b.vx;
   a.vx=bv*.7+nx*100;b.vx=av*.7-nx*100;
   a.x+=nx*5;a.y+=ny*5;b.x-=nx*5;b.y-=ny*5;
   a.cool=b.cool=.5;
   burst(mid.x,mid.y,AC[2],8);
   if(collisionClock-lastCollision>.08){note(a.members[0].slot,a.members[0].d+scaleSize(),null,{dur:.7*st.length,gain:.35});lastCollision=collisionClock;}
 }
}
function petal(x,y,r,c,n=5,rot=0){
 const pts=[];
 for(let j=0;j<n*2;j++){const a=rot+j/n/2*TAU-Math.PI/2,rr=j%2?r*.45:r;pts.push([x+Math.cos(a)*rr,y+Math.sin(a)*rr]);}
 path(pts,c);
}
const T={
get:()=>({atoms:atoms.map(a=>({x:a.x,y:a.y,vx:a.vx,vy:a.vy,members:a.members}))}),
set:x=>{if(x&&Array.isArray(x.atoms)){atoms=x.atoms.map((a,i)=>Object.assign(makeAtom(i,true),a));bursts=[];trail=[];collisions=0;}},
pointer(p,kind){
 if(kind==='down'){
   drag={last:p,start:p,hit:new Set(),time:performance.now()};
   trail=[p];
   const a=atoms.slice().reverse().find(a=>dist(a,p)<radius(a)+14);
   if(a){
      // Find the nearest neighbour and direct a tap towards it.
      const others=atoms.filter(b=>b!==a).sort((u,v)=>dist(u,a)-dist(v,a));
      const dir=others.length?Math.sign(others[0].x-a.x)||1:1;
      deflect(a,dir,0,.65);drag.hit.add(a.id);
   }
   return;
 }
 if(!drag)return;
 if(kind==='move'){
   const a0=drag.last,dx=p.x-a0.x,dy=p.y-a0.y,l=Math.hypot(dx,dy);
   if(l>0){
      for(const a of atoms.slice()){
        if(!drag.hit.has(a.id)&&segDist(a,a0,p)<radius(a)+25){
          drag.hit.add(a.id);deflect(a,dx,dy,clamp(.55+l/65,.55,1.6));
        }
      }
      drag.last=p;trail.push(p);if(trail.length>18)trail.shift();
   }
 }
 if(kind==='up')drag=null;
},
step(s,t){
 const k=s%16;
 if(st.pulse>0){
   if(k===0)note(4,-scaleSize()+[0,3,2,4][Math.floor(s/16)%4],t,{dur:beat()*2.5*st.length,gain:.35*st.pulse,cut:1200});
   if(k%4===2&&R()<st.density)drum('hat',t,.5*st.pulse);
   if(k%4===0&&atoms.length&&R()<st.density){
      const a=atoms[Math.floor(R()*atoms.length)],m=a.members[Math.floor(s/4)%a.members.length];
      note(m.slot,m.slot===4?m.d-scaleSize():m.d,t,{dur:st.length,gain:.25*st.pulse,pan:clamp((a.x-600)/600,-.8,.8)});
   }
 }
},
key(k){
 if(/^[1-6]$/.test(k)){const a=atoms[(+k-1)%atoms.length];if(a)deflect(a,+k%2?1:-1,0,1);return true;}
 if(k==='a'){atoms.slice(0,6).forEach((a,i)=>{a.vx+=(i%2?-1:1)*180;});if(atoms[0])atomSound(atoms[0]);return true;}
 if(k==='arrowleft'||k==='arrowright'){const dir=k==='arrowleft'?-1:1;atoms.forEach(a=>a.vx=clamp(a.vx+dir*100,-420,420));if(atoms[0])atomSound(atoms[0],null,.35);return true;}
 return false;
},
midi(n,v){if(!atoms.length)return;const a=atoms[n%atoms.length];a.members[0].d=n%10;deflect(a,n%2?1:-1,0,.5+v);},
update(dt){
 collisionClock+=dt;
 while(atoms.length<Math.round(st.count))atoms.push(makeAtom(Math.floor(R()*8),false));
 while(atoms.length>Math.round(st.count))atoms.pop();
 for(const a of atoms.slice()){
   if(R()<dt*st.swerve*.65)a.vx+= (R()<.5?-1:1)*(70+R()*100);
   a.x+=a.vx*dt;
   a.y+=(28+st.fall*65+ a.vy)*dt/(1+(a.members.length-1)*.3);
   a.vx*=Math.exp(-dt*.22);a.vy*=Math.exp(-dt*1.2);a.cool=Math.max(0,a.cool-dt);
   if(a.x<55){a.x=55;a.vx=Math.abs(a.vx)*.8;}
   if(a.x>1145){a.x=1145;a.vx=-Math.abs(a.vx)*.8;}
   if(a.y<155){a.y=155;a.vy=Math.abs(a.vy);}
   if(a.y>640){
      if(a.members.length>1){
        dissolutions++;burst(a.x,635,AC[a.members[0].slot],12);
        if(MM.playing)note(5,a.members[0].d,null,{dur:1.5*st.length,gain:.22,cut:1500,pan:clamp((a.x-600)/600,-1,1)});
      }
      removeAndRespawn(a);
   }
 }
 for(let i=0;i<atoms.length;i++){
   const a=atoms[i];if(a.cool>0)continue;
   for(let j=i+1;j<atoms.length;j++){
      const b=atoms[j];if(b.cool>0)continue;
      if(dist(a,b)<radius(a)+radius(b)){collide(a,b);break;}
   }
 }
 bursts.forEach(b=>{b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt*1.7;});
 bursts=bursts.filter(b=>b.life>0);
 if(!drag&&trail.length)trail.splice(0,Math.min(trail.length,2));
},
render(){
 rect(0,0,1200,720,'#211b38');
 // festival banner row
 for(let i=0;i<10;i++){
   const x=i*120,c=AC[i%6],drop=MMX.vjOn?audioLevel*20:0;
   g.beginPath();g.moveTo(x+3,0);g.lineTo(x+117,0);g.lineTo(x+117,112+drop);
   for(let j=0;j<4;j++){const xx=x+117-j*28.5;g.quadraticCurveTo(xx-14,132+drop,xx-28.5,112+drop);}
   g.closePath();g.fillStyle=c;g.fill();
   petal(x+60,25,13,'#211b38',6);
   for(let j=0;j<5;j++)circle(x+15+j*22,103+drop,4,'#211b38');
 }
 round(230,35,740,73,8,'#211b38');
 text('SWERVING ATOMS',600,87,54,'#fff3d8','center',true);
 // distant void marks
 for(let i=0;i<70;i++){const x=(i*173.7)%1200,y=150+(i*71.3)%480;circle(x,y,i%5===0?1.6:.8,'rgba(255,243,216,.24)');}
 text('ATOMS / VOID / THE UNEXPECTED SWERVE',30,151,12,'#cfc3e8');
 text('ENCOUNTERS '+collisions+'   ·   DISSOLUTIONS '+dissolutions,1170,151,12,'#cfc3e8','right');
 if(trail.length>1){g.globalAlpha=.65;path(trail.map(p=>[p.x,p.y]),null,'#fff3d8',4,false);g.globalAlpha=1;}
 atoms.forEach(a=>{
   const r=radius(a),c=AC[a.members[0].slot];
   if(Math.abs(a.vx)>15)line(a.x,a.y,a.x-a.vx*.18,a.y-10,'rgba(255,243,216,.35)',3);
   if(a.members.length===1){
      circle(a.x,a.y,r,c);
      petal(a.x,a.y,r*.55,'#211b38',4,a.rot+phase*.2);
   }else{
      circle(a.x,a.y,r+5,'rgba(255,243,216,.15)', '#fff3d8',1.5);
      a.members.forEach((m,j)=>{const ang=phase*.5+j/a.members.length*TAU;circle(a.x+Math.cos(ang)*r*.48,a.y+Math.sin(ang)*r*.48,r*.48,AC[m.slot]);});
      circle(a.x,a.y,6,'#211b38');
      text(a.members.map(m=>noteName(m.slot===4?m.d-scaleSize():m.d)).join(' '),a.x,a.y+r+18,12,'#fff3d8','center');
   }
 });
 bursts.forEach(b=>{g.globalAlpha=clamp(b.life,0,1);rect(b.x-3,b.y-3,6,6,b.c);});g.globalAlpha=1;
 // dissolving lower boundary
 g.beginPath();g.moveTo(0,650);
 for(let x=0;x<=1200;x+=30)g.lineTo(x,650+Math.sin(x*.018+phase)*3);
 g.lineTo(1200,720);g.lineTo(0,720);g.closePath();g.fillStyle='#342952';g.fill();
 for(let x=15;x<1200;x+=30)petal(x,666,6,AC[Math.floor(x/30)%6],4);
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
