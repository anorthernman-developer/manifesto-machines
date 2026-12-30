/*META
{
 "title": "Crossbreed Nursery",
 "category": "generative systems",
 "interaction_family": "Lassoing drifting sound organisms to breed hybrid loops",
 "interaction": "Lassoing drifting sound organisms: draw a closed ring around two or more organisms to breed a hybrid. The child inherits notes, sounds and loop lengths from its parents. A clockwise ring preserves their traits; an anticlockwise ring mutates them. Ring a single organism to shelter it from retirement.",
 "idea": "A nursery of ambient loops evolves through guided crossbreeding, producing generations that can be listened to closely or left as background sound.",
 "how": "Draw a ring around two neighbouring organisms and release. A new organism appears, combining their musical traits. Draw clockwise for faithful inheritance or anticlockwise for stronger mutation. Ring just one organism to shelter it or remove its shelter; sheltered organisms are outlined in gold. Tap an organism to hear it. When the nursery is full, the oldest unsheltered organism retires. Press Space to let every organism repeat its own unequal loop. P draws a tending card; 1 to 8 sound organisms.",
 "play": "Your ring is a breeding decision rather than a drawing that stays on the screen. Inheritance, mutation and protection determine which loops survive, so you tend a population instead of writing every note.",
 "controls": "Six sample slots; lasso breeding, sheltering, mutation, population retirement; unequal loop periods, tempo, key, scale, density, length, drift, wild growth; tending cards and effects.",
 "manifesto": {
  "name": "Artificial evolution as a generative composition method",
  "short": "Artificial evolution in generative music",
  "author": "Inspired by Artificial evolution in generative music",
  "year": "1980s to 1990s",
  "where": "Computer music and interactive generative art",
  "ideas": [
   "In our words: A population stores musical material as simple inherited traits.",
   "In our words: Combining two parents and introducing small mutations produces new material that remains related to the old.",
   "In our words: The listener acts as a gardener, choosing what to preserve while the system supplies variation.",
   "In our words: Ambient results should reward close attention and still work when heard in the background."
  ],
  "quotes": [],
  "system": "Six sample slots provide timbres for a population of up to eight organisms. Each genome contains two timbres, a blend, four melodic degrees, a loop period, brightness and stereo position. Crossover takes traits from different parents. Unequal periods drift in and out of alignment, and optional wild growth breeds without intervention."
 },
 "design": {
  "name": "Nordic mid-century textile print",
  "short": "Nordic mid-century textile print",
  "era": "1950s",
  "hallmarks": [
   "Large flat botanical motifs repeated with slight variation",
   "Muted mustard, rust, teal and cream",
   "Asymmetric organic shapes with generous spacing",
   "Soft rounded forms and relaxed, understated typography"
  ],
  "works": [
   "Nordic printed cotton and linen designs of the 1950s",
   "Mid-century Scandinavian furnishing fabric catalogues",
   "Nordic exhibition textiles of the 1950s combining oversized leaves and flowers"
  ]
 },
 "try": [
  "Load a folder of soft field recordings through FOLDER. Ring two organisms whose new sounds you like and listen to the hybrid over several loops.",
  "Trim a long sustained recording with S and E into slot 6, shelter an organism that uses that slot, and breed anticlockwise around it to create variations.",
  "Enable wild growth in Settings, draw a tending card with P, lower the density and leave the nursery playing while you work; record a favourite passage with REC."
 ],
 "deep": true,
 "date": "2026-12-30",
 "bpm": 76,
 "fonts": "family=Fraunces:wght@400;700&family=Nunito+Sans:wght@400;600;700",
 "kicker": "GENERATIVE SYSTEMS · ARTIFICIAL EVOLUTION IN GENERATIVE MUSIC"
}
*/
/*CSS

:root{--bg:#eee4cc;--fg:#234b40;--acc:#c85c38;--bar-bg:#234b40;--bar-fg:#f6edda;--bar-font:'Nunito Sans',sans-serif;--head-font:'Fraunces',serif;--learn-font:'Nunito Sans',sans-serif;--learn-bg:#f6edda;--learn-fg:#234b40;--deck-bg:#f6edda;--deck-fg:#234b40}
#view{position:absolute;inset:0;overflow:hidden;background:#eee4cc}
#cv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair}
#cv:active{cursor:grabbing}
#hint{width:max-content;white-space:nowrap;position:absolute;left:50%;bottom:9px;transform:translateX(-50%);max-width:96%;background:#234b40;color:#f6edda;font:600 14px 'Nunito Sans',sans-serif;padding:8px 16px;pointer-events:none;z-index:5;text-align:center;border:1px solid #c85c38}
#gear{position:absolute;right:14px;top:12px;z-index:21;font:700 12px 'Nunito Sans',sans-serif;letter-spacing:.12em;background:#234b40;color:#f6edda;border:1px solid #c85c38;padding:8px 12px;cursor:pointer}
#side{position:absolute;right:0;top:0;bottom:0;width:350px;overflow:auto;transform:translateX(105%);transition:transform .25s;z-index:20;padding:54px 16px 20px;background:#f6edda;color:#234b40;border-left:4px solid #c85c38;font:14px 'Nunito Sans',sans-serif}
#side.open{transform:none}
#side h3{font:700 21px 'Fraunces',serif;margin:16px 0 8px;border-bottom:1px solid #c85c38;padding-bottom:4px}
#side .mmx-ctl{grid-template-columns:132px 1fr 42px;font-size:13px}
#side .mmx-ctl select{grid-column:2/4;min-width:0}
#side input{accent-color:#c85c38}
#reset{margin-top:16px;padding:8px 12px;background:transparent;color:inherit;border:1px solid currentColor;cursor:pointer;font:inherit}
#mm-learn-dlg h2{font-family:'Fraunces',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:14px;bottom:auto;left:50%;right:auto}
@media(max-width:800px){#hint{white-space:normal;width:94%;font-size:12px}}

#hint{border-radius:30px}#gear{border-radius:30px}#side{border-radius:30px 0 0 30px}

*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Crossbreed Nursery: Draw a ring around two organisms and release to breed a new loop · Tap one to hear it"></canvas><div id="hint">Draw a ring around two organisms and release to breed a new loop · Tap one to hear it</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><h3>Breeding and tending</h3><div id="c0"></div><h3>Time and tuning</h3><div id="c1"></div><h3>Space and level</h3><div id="c2"></div><button id="reset">Reset playing surface</button><div id="extra"></div></div>
*/
const DEF={"bpm": 76, "key": 2, "scale": "dorian", "density": 0.7, "dur": 2.2, "reverb": 0.65, "delay": 0.3, "seed": 173, "hint": "Draw a ring around two organisms and release to breed a new loop · Tap one to hear it", "slots": ["Warm breath", "Glass tone", "Room air", "Soft pulse", "Low root", "Long pad"], "params": {"mutation": 0.45, "drift": 0.35, "wild": false, "population": 8, "spread": 0.6}, "controls": [["mutation", {"label": "Mutation strength", "min": 0, "max": 1}], ["drift", {"label": "Organism drift", "min": 0, "max": 1}], ["population", {"type": "number", "label": "Max population", "min": 3, "max": 8, "step": 1}], ["spread", {"label": "Stereo spread", "min": 0, "max": 1}], ["wild", {"type": "check", "label": "Wild growth"}]], "presets": {"Slow sheltered nursery": {"tempo": 60, "density": 0.4, "length": 1.8, "drift": 0.15}, "Wild summer growth": {"wild": true, "mutation": 0.8, "density": 0.85, "tempo": 90}, "Background fabric": {"density": 0.3, "reverb": 0.9, "delay": 0.45, "length": 2.2}}, "drawer": "Breeding and tending", "keys": [["1 to 8", "sound an organism"], ["P", "draw a tending card"], ["B", "breed from the two most recent organisms"], ["X", "retire the oldest unsheltered organism"]], "midiHelp": "MIDI notes sound organisms; successive octaves choose different members of the nursery.", "theme": {"bg": "#eee4cc", "fg": "#234b40", "acc": "#c85c38", "bar": "#234b40", "barfg": "#f6edda", "paper": "#f6edda", "ink": "#234b40", "head": "'Fraunces'", "body": "'Nunito Sans'", "fonts": "family=Fraunces:wght@400;700&family=Nunito+Sans:wght@400;600;700", "cursor": "crosshair"}};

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


const COLS=['#c85c38','#3e7565','#c99b35','#547d91','#8c5b70','#6d7d39'];
const PROMPTS=[
'Protect the quietest organism and breed only from its neighbours.',
'Leave the nursery alone for a minute and listen for loops meeting again.',
'Take away an organism that dominates, or lower its sample slot in the deck.',
'Breed anticlockwise twice, then preserve one unexpected result.',
'Load one recording into several slots and trim each to a different detail.',
'Reduce the density until silence becomes part of the music.'
];
let pop=[],nextId=1,lasso=[],lineage=[],card=0,selected=-1,birthFlash=0;
function organism(i,x,y){
 return {id:nextId++,x,y,slot:i%6,slot2:(i+2)%6,mix:.3,period:[6,8,10,7,12,16][i%6],motif:[[0,2,4,2],[4,3,1,5],[2,4,6,4],[1,3,2,0],[0,-1,2,1],[5,4,2,3]][i%6].slice(),gen:1,cut:.5,pan:(i%6-2.5)/3,shelter:false,age:0};
}
pop=[[270,290],[440,280],[665,255],[900,300],[790,510],[440,515]].map((p,i)=>organism(i,p[0],p[1]));
const originalPop=clone(pop);

function soundOrg(o,t, idx=0, manual=false){
 if(!o)return;
 const d=o.motif[mod(idx,o.motif.length)];
 const pitch=o.slot===4?d-scaleSize():d;
 const tt=t??now(),len=st.length*(manual?1.1:1.8);
 const pan=o.pan*st.spread;
 note(o.slot,pitch,tt,{dur:len,gain:(manual?.65:.43)*(1-o.mix*.35),pan,cut:900+o.cut*10000,attack:DEF.scale&&!manual?.04:.008,release:Math.min(1,len*.5)});
 if(o.mix>.12)note(o.slot2,pitch+(o.slot2===4?-scaleSize():scaleSize()),tt+.035,{dur:len*.85,gain:(manual?.26:.2)*o.mix*1.6,pan:-pan,cut:700+o.cut*7000,attack:.03});
 flashes.push({x:o.x,y:o.y,a:1,c:COLS[o.slot]});
}
function breed(parents,mutant=false,at=null,t=null){
 if(parents.length<2)return null;
 const a=parents[0],b=parents[1],cap=clamp(Math.round(st.population),3,8);
 while(pop.length>=cap){
   const choices=pop.filter(o=>!o.shelter&&o!==a&&o!==b).sort((u,v)=>u.id-v.id);
   const fallback=pop.filter(o=>!o.shelter).sort((u,v)=>u.id-v.id);
   const victim=choices[0]||fallback[0];
   if(!victim){MM.toast('The nursery is full and sheltered. Release a shelter first.');return null;}
   pop.splice(pop.indexOf(victim),1);
 }
 const amount=st.mutation*(mutant?1.6:.25);
 const motif=Array.from({length:4},(_,j)=>{
   const p=parents[(j+ (mutant?1:0))%parents.length];
   let d=p.motif[j];
   if(R()<amount)d+=R()<.5?-1:1;
   return clamp(d,-3,9);
 });
 const cx=at?at.x:(a.x+b.x)/2,cy=at?at.y:(a.y+b.y)/2;
 const child={id:nextId++,x:clamp(cx,-0,1200),y:cy,slot:a.slot,slot2:b.slot,mix:+(.25+R()*.4).toFixed(2),
 period:mutant?clamp(Math.round((a.period+b.period)/2)+(R()<.5?-1:1),4,16):(R()<.5?a.period:b.period),
 motif,gen:1+Math.max(a.gen,b.gen),cut:clamp((a.cut+b.cut)/2+(R()-.5)*amount,0,1),pan:clamp((a.pan-b.pan)*.6,-1,1),shelter:false,age:0};
 child.x=clamp(cx,120,1080);child.y=clamp(cy,190,580);
 // Find a nearby open place for the child and separate neighbouring organisms.
 let best=null,bestScore=-1;
 for(let k=0;k<24;k++){
   const ang=k*2.399,rad=k===0?0:65+Math.floor(k/8)*45;
   const x=clamp(child.x+Math.cos(ang)*rad,120,1080),y=clamp(child.y+Math.sin(ang)*rad,190,570);
   const score=Math.min(...pop.map(o=>Math.hypot(o.x-x,o.y-y)))-rad*.12;
   if(score>bestScore){bestScore=score;best=[x,y];}
   if(score>115)break;
 }
 [child.x,child.y]=best;
 pop.push(child);
 lineage=[{x:a.x,y:a.y,tx:child.x,ty:child.y},{x:b.x,y:b.y,tx:child.x,ty:child.y}];
 birthFlash=1;
 const tt=t??now();
 [0,1,2].forEach(j=>soundOrg(child,tt+j*beat()*.5,j,true));
 return child;
}
function area(poly){let s=0;for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length];s+=a.x*b.y-b.x*a.y;}return s/2;}
function retire(){
 const a=pop.filter(o=>!o.shelter).sort((u,v)=>u.id-v.id);
 if(pop.length<=2||!a.length){MM.toast('At least two organisms remain; sheltered organisms stay.');return;}
 const o=a[0];note(o.slot2,o.motif[0]-scaleSize(),null,{dur:1.8,gain:.35});pop.splice(pop.indexOf(o),1);
}
function nextCard(){card=(card+1)%PROMPTS.length;updateCard();}
function updateCard(){const e=MM.$('#card');if(e)e.textContent=PROMPTS[card];}

function flower(o,idx){
 const c=COLS[o.slot],c2=COLS[o.slot2],r=49+(o.gen>1?3:0)+audioLevel*12;
 g.save();g.translate(o.x,o.y);g.rotate(Math.sin(phase*.35+o.id)*.12);
 const petals=5+(o.period%4);
 for(let j=0;j<petals;j++){
   g.save();g.rotate(j/petals*TAU);
   ellipse(0,-r*.57,r*.34,r*.62,j%2?c2:c);
   g.restore();
 }
 circle(0,0,r*.57,'#f6edda');
 circle(0,0,r*.43,c);
 // inner marks show the inherited melodic contour
 for(let j=0;j<4;j++){const h=5+Math.abs(o.motif[j]%8)*2;line(-12+j*8,10,-12+j*8,10-h,'#f6edda',3);}
 if(o.shelter){g.setLineDash([7,5]);circle(0,0,r+13,null,'#a97812',4);g.setLineDash([]);}
 g.restore();
 text((idx+1)+'  ·  '+(o.shelter?'SHELTERED':'GEN '+o.gen),o.x,o.y+r+23,13,'#234b40','center');
 text(o.period+' steps',o.x,o.y+r+39,12,'#486458','center');
}
const T={
get:()=>({pop,nextId,card}),
set:x=>{if(x&&Array.isArray(x.pop)){pop=x.pop;nextId=x.nextId||pop.length+1;card=x.card||0;lasso=[];lineage=[];updateCard();}},
pointer(p,kind){
 if(kind==='down'){lasso=[p];drag={start:p};return;}
 if(!drag)return;
 if(kind==='move'){
   if(dist(p,lasso[lasso.length-1])>4)lasso.push(p);
   return;
 }
 if(kind==='up'){
   const poly=lasso.slice();lasso=[];drag=null;
   const ar=poly.length>2?area(poly):0;
   if(poly.length<5||Math.abs(ar)<1200){
      const o=pop.slice().sort((a,b)=>dist(a,p)-dist(b,p))[0];
      if(o&&dist(o,p)<75){soundOrg(o,null,Math.floor(R()*4),true);selected=o.id;}
      return;
   }
   const found=pop.filter(o=>inside(o,poly));
   if(found.length>=2){breed(found,ar<0);}
   else if(found.length===1){const o=found[0];o.shelter=!o.shelter;soundOrg(o,null,0,true);MM.toast(o.shelter?'Organism sheltered':'Shelter removed');}
   else MM.toast('Ring the centres of two organisms to breed them');
 }
},
step(s,t){
 const priority=[0,3,1,4,2,5,7,6];
 pop.forEach((o,i)=>{
   const stepIn=s%o.period;
   if(stepIn===0||stepIn===Math.floor(o.period/2)){
      const idx=stepIn===0?0:1;
      const cycle=Math.floor(s/o.period);
      const rank=priority.indexOf(i);
      if(rank/Math.max(1,pop.length)<st.density || st.density>=.99){
         soundOrg(o,t+(i%2)*0.008,(cycle*2+idx)%4,false);
      }
   }
 });
 if(st.wild&&s>0&&s%64===0&&pop.length>=2){
   const a=Math.floor(R()*pop.length);let b=(a+1+Math.floor(R()*(pop.length-1)))%pop.length;
   breed([pop[a],pop[b]],R()<st.mutation,null,t);
 }
},
key(k){
 if(/^[1-8]$/.test(k)){const o=pop[+k-1];if(o)soundOrg(o,null,0,true);return true;}
 if(k==='p'){nextCard();return true;}
 if(k==='b'){if(pop.length>=2)breed(pop.slice(-2),false);return true;}
 if(k==='x'){retire();return true;}
 return false;
},
midi(n,v){const o=pop[n%pop.length];if(o)soundOrg(o,null,Math.floor(n/8)%4,true);},
update(dt){
 birthFlash=Math.max(0,birthFlash-dt*.35);
 if(!drag)pop.forEach(o=>{
   o.x=clamp(o.x+Math.cos(phase*.23+o.id*1.7)*dt*st.drift*12,110,1090);
   o.y=clamp(o.y+Math.sin(phase*.19+o.id*2.1)*dt*st.drift*9,185,565);
 });
},
setup(){
 const box=MM.$('#extra');
 box.innerHTML='<h3>Tending card</h3><p id="card"></p><button id="nextcard">Another card (P)</button>';
 MM.$('#nextcard').style.cssText='padding:7px 10px;cursor:pointer';
 MM.$('#nextcard').onclick=nextCard;updateCard();
},
render(){
 rect(0,0,1200,720,'#eee4cc');
 // printed textile background motifs
 for(let y=155;y<650;y+=92)for(let x=20;x<1200;x+=105){
   const xx=x+(Math.floor(y/92)%2)*45;
   g.save();g.translate(xx,y);g.rotate(.6);
   ellipse(0,0,9,22,'#e3d6b8');ellipse(12,12,8,17,'#e3d6b8',1.1);g.restore();
 }
 // large side leaves
 for(let j=0;j<6;j++){
   ellipse(18,200+j*78,34,65,j%2?'#d6c79f':'#d9b58d',.7);
   ellipse(1185,180+j*83,36,67,j%2?'#c9cdb0':'#d8c49b',-.7);
 }
 text('Crossbreed Nursery',600,64,51,'#234b40','center',true);
 text('ARTIFICIAL EVOLUTION  ·  TEND WHAT GROWS  ·  '+pop.length+' ORGANISMS',600,94,13,'#234b40','center');
 line(390,111,810,111,'#c85c38',2);
 if(birthFlash>0){g.globalAlpha=birthFlash*.7;lineage.forEach(l=>{g.beginPath();g.moveTo(l.x,l.y);g.quadraticCurveTo((l.x+l.tx)/2,Math.min(l.y,l.ty)-90,l.tx,l.ty);g.strokeStyle='#234b40';g.lineWidth=3;g.setLineDash([3,7]);g.stroke();g.setLineDash([]);});g.globalAlpha=1;}
 pop.forEach(flower);
 if(lasso.length>1){
   g.beginPath();g.moveTo(lasso[0].x,lasso[0].y);lasso.slice(1).forEach(p=>g.lineTo(p.x,p.y));
   g.closePath();g.fillStyle='rgba(62,117,101,.13)';g.fill();g.strokeStyle='#234b40';g.lineWidth=3;g.setLineDash([8,5]);g.stroke();g.setLineDash([]);
 }
 text('TENDING CARD   '+PROMPTS[card],600,657,15,'#234b40','center');
 text('CLOCKWISE: INHERIT     ·     ANTICLOCKWISE: MUTATE     ·     ONE ORGANISM: SHELTER',600,137,12,'#486458','center');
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
