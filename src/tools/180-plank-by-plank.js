/*META
{
 "title": "Plank by Plank",
 "category": "nature/philosophy",
 "interaction_family": "Pulling planks out of a ship and rebuilding a second ship from them",
 "interaction": "Pulling planks out of a ship: drag a plank downwards to remove it from the upper ship. A new plank with a different sound takes its place, and the removed plank joins a second ship below. Drag a plank from the lower ship upwards to exchange it with the corresponding plank above.",
 "idea": "Two ships exchange musical planks, raising the question of how much a melody can change before it becomes a different piece.",
 "how": "Grab a plank in the upper ship and pull it down until the label says to release. Let go, and a replacement appears while the old plank moves into the lower ship. To undo an exchange, pull the corresponding lower plank upwards. Press Space to hear both ships: the upper ship carries the main melody, and the lower ship answers more quietly an octave below.",
 "play": "Removing and replacing parts changes the musical material while preserving the order and rhythm. The second ship preserves discarded parts, allowing two versions of the same musical identity to be heard together.",
 "controls": "Six sample slots; eight removable ship planks and a second ship of removed planks; replacement pitch interval, material change and second-ship level; tempo, key, scale, note length, density, reverb, delay and full-screen VJ.",
 "manifesto": {
  "name": "The Ship of Theseus: identity through gradual replacement",
  "short": "Ship of Theseus",
  "author": "Inspired by Ship of Theseus",
  "year": "1st to 2nd century",
  "where": "Ancient Greek philosophy and later debates about identity",
  "ideas": [
   "In our words: As the planks of a preserved ship decay, they are replaced one by one. Eventually none of the original wood remains.",
   "In our words: A later version of the puzzle imagines rebuilding a second ship from the discarded planks and asks which ship is the original.",
   "In our words: The puzzle contrasts identity through continuous existence with identity through the material parts themselves."
  ],
  "quotes": [],
  "system": "Eight planks form an eight-note melody. Each replacement changes a plank’s sample and usually its pitch, while its position in the rhythm stays fixed. Removed planks accumulate in the lower ship, whose quieter melody answers between the main notes."
 },
 "design": {
  "name": "Amish quilt patterns",
  "short": "Amish quilt patterns",
  "era": "Late 19th century onwards",
  "hallmarks": [
   "Large, clearly bounded geometric blocks",
   "Solid fields of saturated colour against a deep ground",
   "Diamond, triangle and square patchwork with visible stitching",
   "A symmetrical central composition surrounded by a repeated border"
  ],
  "works": [
   "Amish centre-diamond quilts from Lancaster County",
   "Amish Sunshine and Shadow variation quilts",
   "Bars and diamond quilts made in Ohio and Pennsylvania in the early twentieth century"
  ]
 },
 "try": [
  "Load four recordings that belong together, such as objects from your home, into slots 1 to 4. Replace planks one at a time and decide when the melody stops feeling familiar.",
  "Put a contrasting sound in slot 6 and set replacement sound to skip one sample. Trim each sample with S and E, then compare the upper and lower ships.",
  "Move several old planks back into the upper ship by pulling them upwards. Record both ships together, then lower the second ship level and record the upper ship alone."
 ],
 "deep": true,
 "date": "2027-01-01",
 "bpm": 92,
 "fonts": "family=Alfa+Slab+One&family=Karla",
 "kicker": "NATURE/PHILOSOPHY · SHIP OF THESEUS"
}
*/
/*CSS

:root{--bg:#202b46;--fg:#f5e9cf;--acc:#d65b45;--bar-bg:#171e33;--bar-fg:#f5e9cf;--bar-font:'Karla',sans-serif;--head-font:'Alfa Slab One',serif;--learn-font:'Karla',sans-serif;--learn-bg:#f5e9cf;--learn-fg:#202b46;--deck-bg:#f5e9cf;--deck-fg:#202b46}
#view{position:absolute;inset:0;overflow:hidden;background:#202b46}
#cv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
#cv:active{cursor:grabbing}
#hint{width:max-content;white-space:nowrap;position:absolute;left:50%;bottom:9px;transform:translateX(-50%);max-width:96%;background:#171e33;color:#f5e9cf;font:600 14px 'Karla',sans-serif;padding:8px 16px;pointer-events:none;z-index:5;text-align:center;border:1px solid #d65b45}
#gear{position:absolute;right:14px;top:12px;z-index:21;font:700 12px 'Karla',sans-serif;letter-spacing:.12em;background:#171e33;color:#f5e9cf;border:1px solid #d65b45;padding:8px 12px;cursor:pointer}
#side{position:absolute;right:0;top:0;bottom:0;width:350px;overflow:auto;transform:translateX(105%);transition:transform .25s;z-index:20;padding:54px 16px 20px;background:#f5e9cf;color:#202b46;border-left:4px solid #d65b45;font:14px 'Karla',sans-serif}
#side.open{transform:none}
#side h3{font:700 21px 'Alfa Slab One',serif;margin:16px 0 8px;border-bottom:1px solid #d65b45;padding-bottom:4px}
#side .mmx-ctl{grid-template-columns:132px 1fr 42px;font-size:13px}
#side .mmx-ctl select{grid-column:2/4;min-width:0}
#side input{accent-color:#d65b45}
#reset{margin-top:16px;padding:8px 12px;background:transparent;color:inherit;border:1px solid currentColor;cursor:pointer;font:inherit}
#mm-learn-dlg h2{font-family:'Alfa Slab One',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:14px;bottom:auto;left:50%;right:auto}
@media(max-width:800px){#hint{white-space:normal;width:94%;font-size:12px}}
#mm-bar{font-family:'Courier New',Courier,monospace;letter-spacing:0}
#mm-bar>*{flex-shrink:0}
#mm-bar #mm-smp{flex-shrink:1;min-width:0;overflow:hidden}

#hint{border:3px solid #e2ad49;border-radius:0}
#gear{border:2px solid #e2ad49;background:#d65b45;color:#171e33}
#side{border-left:8px solid #d65b45}
#mm-learn-dlg h2{font-weight:400}

*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Plank by Plank: Pull a plank down out of the upper ship to replace it · Pull a lower plank up to exchange the two"></canvas><div id="hint">Pull a plank down out of the upper ship to replace it · Pull a lower plank up to exchange the two</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><h3>Ship repairs</h3><div id="c0"></div><h3>Time and tuning</h3><div id="c1"></div><h3>Space and level</h3><div id="c2"></div><button id="reset">Reset playing surface</button><div id="extra"></div></div>
*/
const DEF={"bpm": 92, "key": 0, "scale": "dorian", "density": 0.85, "dur": 0.8, "reverb": 0.45, "seed": 180, "hint": "Pull a plank down out of the upper ship to replace it · Pull a lower plank up to exchange the two", "slots": ["Original warm tone", "Original bright tone", "Original soft tone", "Original resonant tone", "Low bass and dark wood", "High shimmer and harmony"], "params": {"interval": 2, "change": 0, "ghost": 0.8}, "controls": [["interval", {"type": "select", "label": "Replacement pitch", "options": [[1, "one scale step"], [2, "two scale steps"], [4, "four scale steps"], [0, "same pitch"]]}], ["change", {"type": "select", "label": "Replacement sound", "options": [[0, "next sample"], [1, "skip one sample"], [2, "skip two samples"]]}], ["ghost", {"label": "Second ship level", "min": 0, "max": 1.5}]], "presets": {"Subtle repairs": {"interval": 0, "density": 0.7}, "Distant rebuild": {"interval": 4, "change": 2, "reverb": 0.7}, "Silent second ship": {"ghost": 0, "tempo": 104}}, "drawer": "Ship repairs", "keys": [["Left / Right", "select a plank"], ["1 to 8", "sound a plank"], ["Down", "replace the selected plank"], ["Up", "exchange the selected plank with the lower ship"]], "midiHelp": "Softer MIDI notes sound a plank; very strong notes replace it.", "theme": {"bg": "#202b46", "fg": "#f5e9cf", "acc": "#d65b45", "bar": "#171e33", "barfg": "#f5e9cf", "paper": "#f5e9cf", "ink": "#202b46", "head": "'Alfa Slab One'", "body": "'Karla'", "fonts": "family=Alfa+Slab+One&family=Karla"}};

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


const WOOD=['#d65b45','#e2ad49','#6f9b8d','#b8a0bd','#e7d8b5','#d88761'];
const MATERIAL=['warm chord','bright plank','reclaimed sound','dark tone','deep tone','high tone'];
let planks,others,history,flights=[],lastStep=-1,selected=0;
function original(i){return {slot:i%4,d:[0,2,4,1,3,4,2,5][i],gen:0,origin:i};}
function init(){planks=Array.from({length:8},(_,i)=>original(i));others=Array(8).fill(null);history=0;flights=[];}
init();
function geo(i,second=false){
 const row=Math.floor(i/4),col=i%4;
 if(!second){
   const inset=row*52,left=150+inset,right=975-inset;
   const gap=7,w=(right-left-gap*3)/4;
   return {x:left+col*(w+gap),y:267+row*73,w,h:65};
 }
 const inset=row*35,left=245+inset,right=875-inset,gap=6,w=(right-left-gap*3)/4;
 return {x:left+col*(w+gap),y:545+row*43,w,h:37};
}
function hit(r,p){return p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;}
function centre(r){return {x:r.x+r.w/2,y:r.y+r.h/2};}
function sound(p,i,t,manual=false,second=false){
 if(!p)return;
 const r=centre(geo(i,second));
 note(p.slot,p.d-(second?scaleSize():0),t,{dur:(second?1.0:.65)*st.length,gain:manual?.58:second?.22*st.ghost:.4,pan:clamp((r.x-600)/500,-.8,.8),cut:second?1700:8000,rev:second?.35:.08,x:r.x,y:r.y,c:WOOD[p.slot]});
}
function replace(i){
 const old=clone(planks[i]);
 history++;
 const gen=old.gen+1;
 const slot=mod(old.slot+1+Number(st.change),6);
 let d=mod(old.d+Number(st.interval)+7,7)+ (slot===5?2:0);
 if(slot===4)d=-scaleSize()*2+mod(i,4);
 planks[i]={slot,d,gen,origin:null};
 others[i]=old;
 const a=centre(geo(i)),b=centre(geo(i,true));
 flights.push({a,b,age:0,slot:old.slot});
 sound(planks[i],i,null,true);
 sound(old,i,now()+.12,false,true);
 if(planks.every(p=>p.origin===null))MM.toast('Every original plank has been replaced. Is this still the same ship?');
}
function restore(i){
 if(!others[i])return;
 const a=planks[i];planks[i]=others[i];others[i]=a;
 const r=centre(geo(i,true)),q=centre(geo(i));
 flights.push({a:r,b:q,age:0,slot:planks[i].slot});
 sound(planks[i],i,null,true);
}
function patch(x,y,s,c1,c2,rot=0){
 g.save();g.translate(x,y);g.rotate(rot);
 rect(0,0,s,s,c1);
 path([[s/2,0],[s,s/2],[s/2,s],[0,s/2]],c2);
 rect(s*.35,s*.35,s*.3,s*.3,c1);
 g.restore();
}
function drawPlank(r,p,i,second=false,alpha=1){
 g.save();g.globalAlpha=alpha;
 if(!p){
   g.setLineDash([6,6]);g.strokeStyle='rgba(245,233,207,.4)';g.lineWidth=1.5;g.strokeRect(r.x,r.y,r.w,r.h);g.setLineDash([]);
   text('empty',r.x+r.w/2,r.y+r.h/2+5,14,'rgba(245,233,207,.65)','center');g.restore();return;
 }
 const c=WOOD[p.slot];
 rect(r.x+3,r.y+4,r.w,r.h,'#141b30');
 rect(r.x,r.y,r.w,r.h,c);
 g.save();g.beginPath();g.rect(r.x,r.y,r.w,r.h);g.clip();
 for(let k=0;k<4;k++){
   g.beginPath();const yy=r.y+10+k*(r.h-15)/4;g.moveTo(r.x,yy);
   g.bezierCurveTo(r.x+r.w*.3,yy-4,r.x+r.w*.65,yy+5,r.x+r.w,yy-1);
   g.strokeStyle='rgba(32,43,70,.13)';g.lineWidth=1;g.stroke();
 }
 // patchwork identity marks
 if(p.gen>0){for(let k=0;k<3;k++)rect(r.x+r.w-14-k*9,r.y,5,r.h,'rgba(32,43,70,.22)');}
 g.restore();
 circle(r.x+12,r.y+r.h/2,3,'#202b46');
 const active=MM.playing&&mod(Math.floor(Math.max(0,lastStep)/2),8)===i;
 if(active||(!second&&drag&&drag.i===i&&!drag.second)){g.strokeStyle='#fff8e7';g.lineWidth=active?4:3;g.strokeRect(r.x,r.y,r.w,r.h);}
 if(second){
   text(noteName(p.d-scaleSize())+'  ·  '+(p.origin!==null?'original':'earlier'),r.x+r.w/2,r.y+r.h/2+5,15,'#202b46','center');
 }else{
   text((i+1)+'   '+noteName(p.d),r.x+27,r.y+30,23,'#202b46','left',true);
   text(p.origin!==null?'ORIGINAL':'REPLACEMENT '+p.gen,r.x+28,r.y+52,13,'#202b46');
 }
 g.restore();
}
const T={
get:()=>({planks,others,history}),
set:x=>{if(!x||!Array.isArray(x.planks))return;planks=x.planks;others=x.others;history=x.history||0;flights=[];},
pointer(p,kind){
 if(kind==='down'){
   for(let i=0;i<8;i++){
      if(hit(geo(i),p)){selected=i;drag={i,start:p,p,second:false};sound(planks[i],i,null,true);return;}
      if(others[i]&&hit(geo(i,true),p)){selected=i;drag={i,start:p,p,second:true};sound(others[i],i,null,true,true);return;}
   }
   return;
 }
 if(!drag)return;
 if(kind==='move')drag.p=p;
 if(kind==='up'){
   const d=drag;drag=null;
   const dy=p.y-d.start.y;
   if(!d.second&&(dy>75||Math.abs(p.x-d.start.x)>130))replace(d.i);
   else if(d.second&&dy< -65)restore(d.i);
 }
},
update(dt){flights.forEach(f=>f.age+=dt);flights=flights.filter(f=>f.age<.65);},
step(s,t){
 lastStep=s;
 if(s%2===0){
   const i=Math.floor(s/2)%8;
   const priority=[0,4,2,6,1,5,3,7];
   if(priority.indexOf(i)<Math.ceil(8*st.density))sound(planks[i],i,t,false,false);
 }
 if(s%4===1){
   const i=Math.floor(s/4)%8;
   if(others[i]&&R()<Math.min(1,.35+st.density))sound(others[i],i,t,false,true);
 }
 const chord=[0,3,5,4][Math.floor(s/32)%4];
 if(s%16===0){
   note(4,-2*scaleSize()+chord,t,{dur:beat()*3.5*st.length,gain:.34,attack:.04});
   [0,2,4].forEach((d,j)=>note(5,chord+d,t+j*.03,{dur:beat()*3.7*st.length,gain:.15,attack:.2,pan:(j-1)*.5}));
 }
},
key(k){
 MM.ensure();
 if(k==='arrowleft'||k==='arrowright'){selected=mod(selected+(k==='arrowleft'?-1:1),8);sound(planks[selected],selected,null,true);return true;}
 if(k==='arrowdown'){replace(selected);return true;}
 if(k==='arrowup'){restore(selected);return true;}
 if(/^[1-8]$/.test(k)){selected=Number(k)-1;sound(planks[selected],selected,null,true);return true;}
 return false;
},
midi(n,v){selected=n%8;if(v>.8)replace(selected);else sound(planks[selected],selected,null,true);},
render(){
 rect(0,0,1200,720,'#202b46');
 // quilt border
 const pc=['#d65b45','#e2ad49','#6f9b8d','#e7d8b5'];
 for(let y=0;y<720;y+=60){
   patch(0,y,60,'#303e60',pc[(y/60)%4]);
   patch(1140,y,60,'#303e60',pc[(y/60+2)%4]);
 }
 g.save();g.setLineDash([5,6]);g.strokeStyle='rgba(245,233,207,.55)';g.lineWidth=1.5;g.strokeRect(70,12,1060,650);g.restore();
 text('Plank by Plank',100,77,57,'#f5e9cf','left',true);
 const remaining=planks.filter(p=>p.origin!==null).length;
 text(remaining===8?'Eight original planks':remaining===0?'No original planks remain. Is it the same ship?':remaining+' of eight original planks remain',102,112,22,'#e2ad49');

 // mast and quilted sail
 const bob=Math.sin(phase*1.1)*2;
 g.save();g.translate(0,bob);
 line(565,130,565,266,'#e7d8b5',7);
 path([[578,137],[578,252],[760,252]],'#e2ad49');
 path([[578,137],[669,194],[578,194]],'#d65b45');
 path([[669,194],[760,252],[669,252]],'#6f9b8d');
 path([[550,151],[550,252],[405,252]],'#e7d8b5');
 path([[550,151],[550,203],[476,203]],'#d65b45');
 path([[550,203],[476,203],[405,252]],'#6f9b8d');

 // water
 for(let row=0;row<3;row++){
   g.beginPath();
   for(let x=85;x<=1115;x+=10){const y=425+row*19+Math.sin(x*.018+phase*1.4+row)*5;if(x===85)g.moveTo(x,y);else g.lineTo(x,y);}
   g.strokeStyle=row===1?'#6f9b8d':'rgba(111,155,141,.5)';g.lineWidth=row===1?3:2;g.stroke();
 }
 path([[130,258],[995,258],[910,414],[215,414]],'#171e33','#e7d8b5',4);
 for(let i=0;i<8;i++){
   const lifting=drag&&!drag.second&&drag.i===i;
   if(lifting)drawPlank(geo(i),null,i);
   else drawPlank(geo(i),planks[i],i);
 }
 g.restore();

 text('THE SHIP REBUILT FROM REMOVED PLANKS',245,527,17,'#e7d8b5');
 text('Pull upwards to exchange',875,527,16,'#e7d8b5','right');
 path([[230,538],[890,538],[835,630],[285,630]],'#171e33','rgba(231,216,181,.65)',2);
 for(let i=0;i<8;i++)drawPlank(geo(i,true),others[i],i,true,drag&&drag.second&&drag.i===i?.3:1);

 flights.forEach(f=>{
   const u=clamp(f.age/.65,0,1),e=u*u*(3-2*u);
   const x=f.a.x+(f.b.x-f.a.x)*e,y=f.a.y+(f.b.y-f.a.y)*e;
   rect(x-55,y-12,110,24,WOOD[f.slot]);
 });
 if(drag){
   const dx=drag.p.x-drag.start.x,dy=drag.p.y-drag.start.y;
   const r=geo(drag.i,drag.second),p=drag.second?others[drag.i]:planks[drag.i];
   drawPlank({x:r.x+dx,y:r.y+dy,w:r.w,h:r.h},p,drag.i,drag.second);
   const ready=drag.second?dy< -65:(dy>75||Math.abs(dx)>130);
   text(ready?'RELEASE TO EXCHANGE':'PULL FURTHER',clamp(drag.p.x,180,1010),clamp(drag.p.y-30,140,650),17,'#fff8e7','center');
 }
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
