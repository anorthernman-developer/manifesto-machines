/*META
{
 "title": "Zippered Journal",
 "category": "found-sound production",
 "interaction_family": "Zipping and unzipping curved seams that interlock voice and field recordings",
 "interaction": "Zipping and unzipping curved seams: pull each of three zipper tabs upward to interlock a voice-memo layer with a field-recording layer, tooth by tooth. Leaning left or right while zipping favours one of the two layers. Pull down to unzip and thin the arrangement. Close all three zippers to release the euphoric drop.",
 "idea": "Three oversized zippers stitch an emotional voice memo to the sounds of a place, building from separate fragments through garage or house drums to a euphoric drop.",
 "how": "Grab one of the large zipper tabs and pull it upward along its curved seam. Every pair of teeth that closes plays a fragment. While dragging, lean to the left to favour the voice or to the right to favour the field recording; stay in the middle to alternate. Pull downward to open the seam and remove fragments from the loop. Close all three seams for a four-bar drop. Press Space to play the resulting arrangement. Keys 1 to 3 choose a zipper and Up and Down move it; B changes between garage and house. A closes all three zippers.",
 "play": "The closed portion of each zipper is the active part of a loop. The direction and sideways position of your hand decide which fragments enter it. All three seams together control the build: the more teeth are closed, the brighter and busier the drums become.",
 "controls": "Six sample slots; three zippers with per-tooth layer choices; garage or house drums; tempo, key, scale, density, note length, swing, drum level; reverb, delay and full-screen VJ.",
 "manifesto": {
  "name": "Intercut audio diaries: alternating voice memos and field recordings over dance drums",
  "short": "Intercut audio diary production",
  "author": "Inspired by Intercut audio diary production",
  "year": "2000s onwards",
  "where": "Portable recording and electronic dance music",
  "ideas": [
   "In our words: A producer gathers short personal recordings and the environmental sounds around them, keeping fragments from different moments together.",
   "In our words: Alternating a voice fragment with a place recording lets each interrupt and colour the other; joining them makes a single rhythmic phrase.",
   "In our words: The arrangement builds by adding fragments, opening the tone and tightening the drums, then releases into a fuller chordal section."
  ],
  "quotes": [],
  "system": "Each zipper joins two sample slots. Closed teeth retain a left, right or alternating choice and become events in the transport loop. Closure also controls drum intensity and brightness; fully closing all three zippers triggers chords, bass and a full drum pattern."
 },
 "design": {
  "name": "Mid-century type specimen covers",
  "short": "Mid-century type specimen covers",
  "era": "1950s to 1960s",
  "hallmarks": [
   "Oversized display lettering treated as the main image",
   "Cream paper, black ink and one strong spot colour",
   "Strict ruled columns with small monospace specification labels",
   "Repeated scales of type set beside boxed measurement lines"
  ],
  "works": [
   "Post-war American type foundry specimen booklets of the 1950s",
   "Mid-century packaging and printed carton specimen sheets",
   "1950s printer sample books showing display faces at several sizes"
  ]
 },
 "try": [
  "Load a spoken phone memo into slot 1 and a recording of rain or a train into slot 3. Trim each to a short fragment with S and E, zip the left seam upward, then press Space.",
  "Put two different days of vocal recordings into slots 1 and 2 and street sounds into slots 3 and 4. Lean left and right as you zip to alternate between memory and place.",
  "Load a bass note into slot 5 and a sustained chord into slot 6, choose house drums in Settings, close all three zippers and record the drop with REC."
 ],
 "deep": true,
 "date": "2026-12-30",
 "bpm": 128,
 "fonts": "family=Abril+Fatface&family=Courier+Prime:wght@400;700",
 "kicker": "FOUND-SOUND PRODUCTION · INTERCUT AUDIO DIARY PRODUCTION"
}
*/
/*CSS

:root{--bg:#f3e8cf;--fg:#211d19;--acc:#e6532d;--bar-bg:#211d19;--bar-fg:#f3e8cf;--bar-font:'Courier Prime',sans-serif;--head-font:'Abril Fatface',serif;--learn-font:'Courier Prime',sans-serif;--learn-bg:#f3e8cf;--learn-fg:#211d19;--deck-bg:#f3e8cf;--deck-fg:#211d19}
#view{position:absolute;inset:0;overflow:hidden;background:#f3e8cf}
#cv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
#cv:active{cursor:grabbing}
#hint{width:max-content;white-space:nowrap;position:absolute;left:50%;bottom:9px;transform:translateX(-50%);max-width:96%;background:#211d19;color:#f3e8cf;font:600 14px 'Courier Prime',sans-serif;padding:8px 16px;pointer-events:none;z-index:5;text-align:center;border:1px solid #e6532d}
#gear{position:absolute;right:14px;top:12px;z-index:21;font:700 12px 'Courier Prime',sans-serif;letter-spacing:.12em;background:#211d19;color:#f3e8cf;border:1px solid #e6532d;padding:8px 12px;cursor:pointer}
#side{position:absolute;right:0;top:0;bottom:0;width:350px;overflow:auto;transform:translateX(105%);transition:transform .25s;z-index:20;padding:54px 16px 20px;background:#f3e8cf;color:#211d19;border-left:4px solid #e6532d;font:14px 'Courier Prime',sans-serif}
#side.open{transform:none}
#side h3{font:700 21px 'Abril Fatface',serif;margin:16px 0 8px;border-bottom:1px solid #e6532d;padding-bottom:4px}
#side .mmx-ctl{grid-template-columns:132px 1fr 42px;font-size:13px}
#side .mmx-ctl select{grid-column:2/4;min-width:0}
#side input{accent-color:#e6532d}
#reset{margin-top:16px;padding:8px 12px;background:transparent;color:inherit;border:1px solid currentColor;cursor:pointer;font:inherit}
#mm-learn-dlg h2{font-family:'Abril Fatface',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:14px;bottom:auto;left:50%;right:auto}
@media(max-width:800px){#hint{white-space:normal;width:94%;font-size:12px}}

#view{border:0}#hint{border-radius:0;box-shadow:3px 3px 0 transparent}
#side{border-left:6px double #211d19}

*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Zippered Journal: Pull a large zipper tab upward to join voice and place · Close all three for the drop"></canvas><div id="hint">Pull a large zipper tab upward to join voice and place · Close all three for the drop</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><h3>Zippers and drums</h3><div id="c0"></div><h3>Time and tuning</h3><div id="c1"></div><h3>Space and level</h3><div id="c2"></div><button id="reset">Reset playing surface</button><div id="extra"></div></div>
*/
const DEF={"bpm": 128, "key": 9, "scale": "minor", "density": 0.85, "dur": 0.65, "seed": 172, "hint": "Pull a large zipper tab upward to join voice and place · Close all three for the drop", "slots": ["Close voice memo", "Second voice memo", "Rain and field recording", "Footsteps and street", "Warm bass", "Euphoric chord"], "params": {"groove": "garage", "drums": 0.75, "swing": 0.12, "brightness": 0.7}, "controls": [["groove", {"type": "select", "label": "Drums", "options": [["garage", "two-step garage"], ["house", "four-to-the-floor house"]]}], ["drums", {"label": "Drum level", "min": 0, "max": 1.2}], ["swing", {"label": "Garage swing", "min": 0, "max": 0.4}], ["brightness", {"label": "Brightness", "min": 0, "max": 1}]], "presets": {"Four-to-the-floor memory": {"groove": "house", "tempo": 124, "scale": "major", "key": 0}, "Sparse night walk": {"density": 0.45, "reverb": 0.65, "brightness": 0.35, "tempo": 118}, "Long euphoric journal": {"length": 1.8, "density": 1, "delay": 0.4}}, "drawer": "Zippers and drums", "keys": [["1 / 2 / 3", "choose a zipper"], ["Up / Down", "zip or unzip the chosen zipper"], ["B", "switch garage and house drums"], ["A", "close all three zippers for the drop"]], "midiHelp": "MIDI notes move and sound the three zippers in turn.", "theme": {"bg": "#f3e8cf", "fg": "#211d19", "acc": "#e6532d", "bar": "#211d19", "barfg": "#f3e8cf", "paper": "#f3e8cf", "ink": "#211d19", "head": "'Abril Fatface'", "body": "'Courier Prime'", "fonts": "family=Abril+Fatface&family=Courier+Prime:wght@400;700"}};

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


const ZC=[230,600,970], ZTOP=205,ZBOT=585, TEETH=16;
const PAIRS=[[0,2],[1,3],[0,2]];
const zipCols=['#e6532d','#245d70','#d5a52b'];
let zips=[0,1,2].map(i=>({p:[.19,.13,.06][i],bias:Array(TEETH).fill(0)}));
let chosen=0,drop=0,dropFlash=0,armed=true,lastStep=-1;
const zx=(i,y)=>ZC[i]+Math.sin((y-ZTOP)/(ZBOT-ZTOP)*Math.PI)*(i===1?-32:32);
const zy=p=>ZBOT-p*(ZBOT-ZTOP);
const closure=()=>zips.reduce((a,z)=>a+z.p,0)/3;
const closed=(z,k)=>z.p>=(k+.5)/TEETH;
const PROG=[0,5,2,6];

function tooth(i,k,t,closing=true,manual=false){
 const z=zips[i], b=z.bias[k]||0;
 const side=b<0?0:b>0?1:(k+i)%2;
 const slot=i===2?(side===0?5:4):PAIRS[i][side];
 const barRoot=PROG[Math.floor(Math.max(0,lastStep)/16)%4];
 let d;
 if(i===2)d=slot===4?barRoot-scaleSize()*2:barRoot;
 else d=[0,2,4,2,5,4,2,1,0,2,4,7,6,4,2,1][k]+(i===1?scaleSize()>5?2:1:0);
 const y=zy((k+.5)/TEETH),x=zx(i,y);
 const gain=(manual?.62:.4)*(closing?1:.72);
 if(i===2&&slot===5){
   [0,2,4].forEach((q,j)=>note(5,d+q,(t??now())+j*.008,{dur:.8*st.length,gain:gain*.48,pan:(j-1)*.35}));
 }else note(slot,d,t,{dur:(manual?.55:.42)*st.length,gain,pan:(i-1)*.45+(side?.18:-.18),pos:(k%4)*.12,cut:600+st.brightness*6500+closure()*8000});
 flashes.push({x,y,a:1,c:zipCols[i]});
}
function chordDrop(t=now()){
 drop=64;dropFlash=1;armed=false;
 const r=0;
 [0,2,4,scaleSize()].forEach((d,j)=>note(5,d+scaleSize(),t+j*.025,{dur:2.2*st.length,gain:.43,pan:(j-1.5)*.45}));
 note(4,-2*scaleSize(),t,{dur:1.3,gain:.7});
 drum('kick',t,1);
 MM.noise(t,1.1,{freq:3000,type:'highpass',gain:.12,dest:N.pre});
 MM.toast('All seams closed: euphoric drop');
}
function setZip(i,p,x,t){
 const z=zips[i],old=z.p;p=clamp(p,0,1);z.p=p;
 let hits=0;
 const ks=[];
 for(let k=0;k<TEETH;k++){const a=(k+.5)/TEETH;if((old<a&&p>=a)||(old>=a&&p<a))ks.push(k);}
 if(p<old)ks.reverse();
 for(const k of ks){
   if(p>old&&x!=null){const dx=x-zx(i,zy(p));z.bias[k]=dx< -28?-1:dx>28?1:0;}
   if(hits<4)tooth(i,k,(t??now())+hits*.018,p>old,true);
   hits++;
 }
 if(zips.some(z=>z.p<.8))armed=true;
 if(armed&&zips.every(z=>z.p>=.97)){
   if(drop===0||armed)chordDrop(t??now());
 }
}
const T={
get:()=>({zips}),
set:x=>{if(x&&Array.isArray(x.zips)&&x.zips.length===3)zips=x.zips;drop=0;armed=!zips.every(z=>z.p>=.97);},
pointer(p,kind){
 if(kind==='down'){
   let best=-1,bd=1e9;
   for(let i=0;i<3;i++){const y=zy(zips[i].p),x=zx(i,y);const d=Math.hypot(p.x-x,p.y-(y+15));if(d<bd){bd=d;best=i;}}
   if(bd<100){
      chosen=best;drag={i:best,offset:p.y-zy(zips[best].p)};
   }else{
      const i=ZC.reduce((a,c,j)=>Math.abs(p.x-c)<Math.abs(p.x-ZC[a])?j:a,0);
      if(p.y>ZTOP-25&&p.y<ZBOT+45&&Math.abs(p.x-zx(i,clamp(p.y,ZTOP,ZBOT)))<150){
         chosen=i;drag={i,offset:0};setZip(i,(ZBOT-p.y)/(ZBOT-ZTOP),p.x);
      }
   }
   if(drag){const i=drag.i;note(PAIRS[i][0],i*2,null,{dur:.35,gain:.5});}
   return;
 }
 if(!drag)return;
 if(kind==='move')setZip(drag.i,(ZBOT-(p.y-drag.offset))/(ZBOT-ZTOP),p.x);
 if(kind==='up')drag=null;
},
step(s,t){
 lastStep=s;const k=s%16,bar=Math.floor(s/16),c=closure();
 const sw=(k%2)?st.swing*beat()/4:0,tt=t+sw;
 const full=drop>0,dv=st.drums;
 if(st.groove==='house'){
   if(k%4===0)drum('kick',tt,.85*dv);
   if(k===4||k===12)drum('snare',tt,.8*dv);
   if(k%4===2)drum('hat',tt,1.2*dv);
 }else{
   if(k===0||k===7||k===10)drum('kick',tt,.85*dv);
   if(k===4||k===12)drum('snare',tt,.85*dv);
   if(k%2===0||k===3||k===11)drum('hat',tt,(k%4===2?1:.6)*dv);
 }
 if(!full&&c>.55&&k>=12&&((c>.8)||k%2===0))drum('snare',tt,(.25+c*.3)*dv);
 if(!full&&c>.75&&k===0)MM.noise(t,beat()*3.8,{freq:500,sweep:5000,gain:.045,attack:beat()*2,dest:N.pre});
 const priority=[0,8,4,12,2,10,6,14,3,11,7,15,1,9,5,13];
 const rank=priority.indexOf(k);
 zips.forEach((z,i)=>{
   if(closed(z,k)&&(rank<Math.ceil(TEETH*st.density))&&(i===0||k%2===i%2||full))tooth(i,k,tt,true,false);
 });
 if(full){
   const root=PROG[bar%4];
   if(k===0){[0,2,4].forEach((d,j)=>note(5,root+d+scaleSize(),t,{dur:beat()*3.5*st.length,gain:.3,pan:(j-1)*.6}));}
   if(k===0||k===6||k===10)note(4,root-2*scaleSize(),t,{dur:beat()*.7,gain:.6});
   drop--;
 }
},
key(k){
 if(['1','2','3'].includes(k)){chosen=+k-1;return true;}
 if(k==='arrowup'||k==='arrowdown'){setZip(chosen,zips[chosen].p+(k==='arrowup'?1:-1)*2/TEETH,null);return true;}
 if(k==='b'){MMX.setParam('groove',st.groove==='garage'?'house':'garage');return true;}
 if(k==='a'){for(let i=0;i<3;i++)setZip(i,1,null);return true;}
 return false;
},
midi(n,v){const i=n%3;chosen=i;const dir=zips[i].p>.99?-1:1;setZip(i,clamp(zips[i].p+dir*.25,0,1),null);note(PAIRS[i][0],n%7,null,{gain:.5*v+.1});},
update(dt){dropFlash=Math.max(0,dropFlash-dt*.6);},
render(){
 rect(0,0,1200,720,'#f3e8cf');
 // specimen header
 text('ZIPPERED JOURNAL',32,77,66,'#211d19','left',true);
 line(30,94,1170,94,'#211d19',4);line(30,101,1170,101,'#211d19',1);
 text('SPECIMEN 172',32,126,14);text('VOICE + PLACE  /  INTERCUT AUDIO DIARY',210,126,14);
 text(drop>0?'DROP  '+Math.ceil(drop/16)+' BARS':closure()>.55?'BUILDING':'OPEN JOURNAL',1168,126,15,drop>0?'#c63d20':'#211d19','right');
 const labels=[['FIRST','VOICE','RAIN'],['SECOND','VOICE','STREET'],['FINAL','CHORD','BASS']];
 for(let i=0;i<3;i++){
   const z=zips[i],cx=ZC[i],col=zipCols[i],py=zy(z.p);
   const left=cx-174,right=cx+174;
   rect(left,145,348,493,i===chosen?'#f8efdc':'#ecdfc2');
   line(left,145,right,145,'#211d19',2);line(left,638,right,638,'#211d19',2);
   // large display letters on the fabric
   g.save();g.globalAlpha=.16+.1*dropFlash;
   text(['Aa','Bb','Cc'][i],cx,535,220,col,'center',true);g.restore();
   text('0'+(i+1),left+13,169,14);
   text(labels[i][1],left+47,169,14,i===2?'#806016':col);
   text(labels[i][2],right-13,169,14,'#211d19','right');
   // opened fabric gap above the pull
   const L=[],Rr=[];
   for(let y=ZTOP-16;y<=py;y+=6){
      const u=clamp((py-y)/105,0,1),gap=8+92*Math.pow(u,.75);
      L.push([zx(i,y)-gap,y]);Rr.push([zx(i,y)+gap,y]);
   }
   if(L.length>1){
      path([...L,...Rr.slice().reverse()],col);
      g.globalAlpha=.23;
      for(let j=0;j<9;j++){
        const yy=ZTOP+j*18;if(yy<py-15){line(zx(i,yy)-55,yy,zx(i,yy)+55,yy,'#f3e8cf',2);}
      }g.globalAlpha=1;
   }
   // closed seam shading
   for(let k=0;k<TEETH;k++){
      const y=zy((k+.5)/TEETH),x=zx(i,y),is=closed(z,k);
      const u=clamp((py-y)/105,0,1),gap=is?0:8+92*Math.pow(u,.75);
      if(is){
        rect(x-31,y-10,62,20,col);
        rect(x-12+(k%2?5:-5),y-5,24,10,'#211d19');
        rect(x-8+(k%2?5:-5),y-3,16,4,'#f3e8cf');
        const b=z.bias[k];
        text(b<0?'L':b>0?'R':(k+i)%2?'R':'L',x+43,y+4,11,'#211d19');
      }else{
        rect(x-gap-13,y-5,19,10,'#211d19');rect(x+gap-6,y-5,19,10,'#211d19');
        rect(x-gap-10,y-3,12,3,'#f3e8cf');rect(x+gap-3,y-3,12,3,'#f3e8cf');
      }
      if(lastStep>=0&&MM.playing&&lastStep%16===k){circle(left+18,y,4,'#211d19');}
   }
   line(zx(i,ZBOT),ZBOT,zx(i,ZBOT),ZBOT+12,'#211d19',8);
   // pull tab
   const px=zx(i,py);
   round(px-25,py-19,50,34,7,'#211d19');
   round(px-18,py-13,36,20,4,'#f3e8cf');
   round(px-20,py+5,40,62,15,'#211d19');
   round(px-10,py+28,20,27,9,col);
   text(Math.round(z.p*100)+'%',left+14,628,13);
   text(z.p>.97?'CLOSED':'PULL UP  ↑',right-14,628,13,'#211d19','right');
 }
 line(30,650,1170,650,'#211d19',1);
 
 text(Math.round(st.tempo)+' BPM · '+st.groove.toUpperCase()+' · '+NM[st.key]+' '+st.scale.toUpperCase(),1040,74,13,'#211d19','right');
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
