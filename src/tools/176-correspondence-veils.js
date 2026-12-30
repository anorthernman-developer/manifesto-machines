/*META
{
 "title": "Correspondence Veils",
 "category": "art manifesto",
 "interaction_family": "Laying, overlapping and stretching translucent veils over musical emblems",
 "interaction": "Laying, overlapping and stretching translucent veils: drag three gauzy veils by their central medallions across six symbolic emblems. Each veil changes the sound of the emblems beneath it, and overlapping veils combine their changes. Pull a veil’s diamond-shaped corner to spread or gather the fabric.",
 "idea": "Six emblems suggest different musical ideas, while layers of translucent veils reveal indirect meanings through darkness, resonance and memory.",
 "how": "Grab the round medallion at the centre of a veil and move the veil across the emblems. An emblem sounds whenever the edge of a veil passes over it. The blue veil deepens and darkens, the green veil adds a high shimmer, and the gold veil creates repeating echoes. Overlap veils to combine these effects. Drag a diamond corner to stretch a veil. Tap any emblem, even through fabric, to hear its current form. Press Space for a slow reading of all six emblems. Keys 1 to 6 sound emblems; Q, W and E select a veil, which the arrow keys then move.",
 "play": "The emblems keep their underlying notes, but their meaning changes with the layers placed over them. When two or more emblems share exactly the same combination of veils, they form a correspondence and answer one another softly.",
 "controls": "Six sample slots; three movable and stretchable veils; correspondence strength, emblem order, tempo, key, seven-note scale, density, length and effects.",
 "manifesto": {
  "name": "The Symbolist Manifesto of 1886",
  "short": "Symbolist Manifesto",
  "author": "Inspired by Symbolist Manifesto",
  "year": "1886",
  "where": "France",
  "ideas": [
   "In our words: Art can evoke an inner idea instead of describing visible appearances directly.",
   "In our words: Symbols suggest meaning indirectly, leaving room for imagination.",
   "In our words: Poetry approaches music through suggestion, resonance and mood.",
   "In our words: Different senses and images can correspond to one another without being explained literally."
  ],
  "quotes": [],
  "system": "Six emblems play distinct samples and melodic figures. Three movable veils apply transformations based on coverage, and their effects accumulate where they overlap. Emblems sharing the same veil combination respond to each other, representing correspondence between separate images."
 },
 "design": {
  "name": "Mughal miniature painting",
  "short": "Mughal miniature painting",
  "era": "16th to 18th centuries",
  "hallmarks": [
   "Flat, carefully arranged scenes surrounded by several decorative borders",
   "Rich crimson, lapis blue, green and gold",
   "Arched architectural frames and stylised flowering plants",
   "Fine symmetry, delicate outlines and ornamental floral margins"
  ],
  "works": [
   "Mughal court manuscript paintings of the 16th and 17th centuries",
   "Illustrated Mughal albums with decorated floral borders",
   "Mughal miniature scenes of palace gardens and arched pavilions"
  ]
 },
 "try": [
  "Load six recordings that suggest places or memories, one for each emblem. Trim each with S and E, then move a veil slowly over them.",
  "Put a vocal phrase into slot 1 and a reversed or sustained sound into slot 4. Overlap the green and gold veils on both emblems to make them answer one another.",
  "Spread all three veils across the centre, press Space and change the reading order in Settings. Record the result with REC and open the full-screen view with F."
 ],
 "deep": true,
 "date": "2026-12-30",
 "bpm": 88,
 "fonts": "family=Cormorant+Garamond:wght@500;700&family=Karla:wght@400;600;700",
 "kicker": "ART MANIFESTO · SYMBOLIST MANIFESTO"
}
*/
/*CSS

:root{--bg:#6f1f32;--fg:#fff1cf;--acc:#e5b85c;--bar-bg:#2b493f;--bar-fg:#fff1cf;--bar-font:'Karla',sans-serif;--head-font:'Cormorant Garamond',serif;--learn-font:'Karla',sans-serif;--learn-bg:#fff1cf;--learn-fg:#522331;--deck-bg:#fff1cf;--deck-fg:#522331}
#view{position:absolute;inset:0;overflow:hidden;background:#6f1f32}
#cv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
#cv:active{cursor:grabbing}
#hint{width:max-content;white-space:nowrap;position:absolute;left:50%;bottom:9px;transform:translateX(-50%);max-width:96%;background:#2b493f;color:#fff1cf;font:600 14px 'Karla',sans-serif;padding:8px 16px;pointer-events:none;z-index:5;text-align:center;border:1px solid #e5b85c}
#gear{position:absolute;right:14px;top:12px;z-index:21;font:700 12px 'Karla',sans-serif;letter-spacing:.12em;background:#2b493f;color:#fff1cf;border:1px solid #e5b85c;padding:8px 12px;cursor:pointer}
#side{position:absolute;right:0;top:0;bottom:0;width:350px;overflow:auto;transform:translateX(105%);transition:transform .25s;z-index:20;padding:54px 16px 20px;background:#fff1cf;color:#522331;border-left:4px solid #e5b85c;font:14px 'Karla',sans-serif}
#side.open{transform:none}
#side h3{font:700 21px 'Cormorant Garamond',serif;margin:16px 0 8px;border-bottom:1px solid #e5b85c;padding-bottom:4px}
#side .mmx-ctl{grid-template-columns:132px 1fr 42px;font-size:13px}
#side .mmx-ctl select{grid-column:2/4;min-width:0}
#side input{accent-color:#e5b85c}
#reset{margin-top:16px;padding:8px 12px;background:transparent;color:inherit;border:1px solid currentColor;cursor:pointer;font:inherit}
#mm-learn-dlg h2{font-family:'Cormorant Garamond',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:14px;bottom:auto;left:50%;right:auto}
@media(max-width:800px){#hint{white-space:normal;width:94%;font-size:12px}}

#gear{top:47px;right:48px}#hint{bottom:48px;background:#2b493f;border-color:#e5b85c}

*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Correspondence Veils: Drag a veil by its central medallion over the emblems · Overlap veils · Pull a corner to stretch"></canvas><div id="hint">Drag a veil by its central medallion over the emblems · Overlap veils · Pull a corner to stretch</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><h3>Veils and correspondences</h3><div id="c0"></div><h3>Time and tuning</h3><div id="c1"></div><h3>Space and level</h3><div id="c2"></div><button id="reset">Reset playing surface</button><div id="extra"></div></div>
*/
const DEF={"bpm": 88, "key": 0, "scale": "lydian", "density": 0.7, "dur": 1.5, "reverb": 0.5, "delay": 0.22, "seed": 176, "hint": "Drag a veil by its central medallion over the emblems · Overlap veils · Pull a corner to stretch", "slots": ["Moon emblem", "Lily emblem", "Bird emblem", "Star emblem", "Wave emblem", "Flame emblem"], "params": {"correspond": 0.55, "order": "wandering", "echoes": 2, "intensity": 0.75}, "controls": [["correspond", {"label": "Correspondence", "min": 0, "max": 1}], ["order", {"type": "select", "label": "Reading order", "options": [["wandering", "wandering"], ["across", "across the rows"], ["mirror", "mirrored pairs"]]}], ["echoes", {"type": "number", "label": "Gold veil echoes", "min": 1, "max": 4, "step": 1}], ["intensity", {"label": "Veil intensity", "min": 0.1, "max": 1}]], "presets": {"Distant correspondences": {"correspond": 1, "reverb": 0.85, "length": 1.8, "tempo": 68}, "Mirrored garden": {"order": "mirror", "density": 0.9, "key": 5, "scale": "minor"}, "Few clear emblems": {"correspond": 0.2, "density": 0.35, "intensity": 0.4, "delay": 0.08}}, "drawer": "Veils and correspondences", "keys": [["1 to 6", "sound an emblem"], ["Q / W / E", "select blue, green or gold veil"], ["Arrow keys", "move selected veil"]], "midiHelp": "MIDI notes sound the six emblems with the transformations of any veils covering them.", "theme": {"bg": "#6f1f32", "fg": "#fff1cf", "acc": "#e5b85c", "bar": "#2b493f", "barfg": "#fff1cf", "paper": "#fff1cf", "ink": "#522331", "head": "'Cormorant Garamond'", "body": "'Karla'", "fonts": "family=Cormorant+Garamond:wght@500;700&family=Karla:wght@400;600;700"}};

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


const EMB=[
 {x:205,y:285,name:'MOON',d:0},
 {x:600,y:255,name:'LILY',d:2},
 {x:995,y:285,name:'BIRD',d:4},
 {x:205,y:515,name:'STAR',d:7},
 {x:600,y:545,name:'WAVE',d:-3},
 {x:995,y:515,name:'FLAME',d:5}
];
const VEILS=[
 {name:'NIGHT',c:'#234d86',rgb:'35,77,134'},
 {name:'DREAM',c:'#187b70',rgb:'24,123,112'},
 {name:'MEMORY',c:'#bd8226',rgb:'189,130,38'}
];
let veils=[
 {x:405,y:290,rx:145,ry:125},
 {x:790,y:410,rx:150,ry:130},
 {x:410,y:525,rx:140,ry:115}
];
let activeVeil=0,ember=[0,0,0,0,0,0],cycle=0;
const corner=v=>({x:v.x+v.rx*.76,y:v.y+v.ry*.76});
const covers=(v,e)=>((e.x-v.x)/v.rx)**2+((e.y-v.y)/v.ry)**2<=1;
const mask=e=>veils.reduce((m,v,i)=>m+(covers(v,e)?1<<i:0),0);

function emblemSound(i,t=null,gain=.55,respond=true){
 const e=EMB[i],m=mask(e),tt=t??now();
 let d=e.d,cut=undefined,opts={};
 let dur=st.length*1.15;
 if(m&1){d-=7;cut=400+(1-st.intensity)*3500;dur*=1.25;}
 const pan=(e.x-600)/650;
 note(i,d,tt,{dur,gain,pan,cut,attack:.015,rev:m&2?.35*st.intensity:0});
 if(m&2){
   note(i,e.d+7,tt+.06,{dur:dur*1.2,gain:gain*.48*st.intensity,pan:-pan,attack:.08,rev:.4});
   note(i,e.d+4,tt+.12,{dur:dur,gain:gain*.22*st.intensity,pan:pan});
 }
 if(m&4){
   for(let j=1;j<=clamp(Math.round(st.echoes),1,4);j++)
      note(i,d,tt+j*beat()*.75,{dur:dur*.65,gain:gain*st.intensity*(.55**j),pan:j%2?-pan:pan,cut:3500,dly:.15});
 }
 ember[i]=1;
 flashes.push({x:e.x,y:e.y,a:1,c:'#a83e43'});
 if(respond&&m&&st.correspond>0){
   const others=EMB.map((o,j)=>j).filter(j=>j!==i&&mask(EMB[j])===m);
   others.slice(0,2).forEach((j,k)=>{
      const o=EMB[j];
      note(j,o.d,tt+beat()*.5*(k+1),{dur:st.length*.8,gain:gain*.4*st.correspond,pan:(o.x-600)/650,cut:m&1?1000:6000});
      ember[j]=.65;
   });
 }
}
function changed(before,t=null){
 let n=0;
 EMB.forEach((e,i)=>{if(mask(e)!==before[i]){emblemSound(i,(t??now())+n*.035,.5,true);n++;}});
}
const T={
get:()=>({veils}),
set:x=>{if(x&&Array.isArray(x.veils)&&x.veils.length===3)veils=x.veils;},
pointer(p,kind){
 if(kind==='down'){
   // Prefer handles, with the most recently selected veil on top.
   const order=[activeVeil,...[0,1,2].filter(i=>i!==activeVeil)];
   for(const i of order){
      const v=veils[i];
      if(dist(p,v)<36){drag={type:'move',i,dx:p.x-v.x,dy:p.y-v.y};activeVeil=i;soundVeil(i);return;}
      if(dist(p,corner(v))<27){drag={type:'stretch',i};activeVeil=i;soundVeil(i);return;}
   }
   const e=EMB.findIndex(e=>dist(p,e)<57);
   if(e>=0){emblemSound(e);return;}
   for(const i of order){
      const v=veils[i];
      if(covers(v,p)){drag={type:'move',i,dx:p.x-v.x,dy:p.y-v.y};activeVeil=i;soundVeil(i);return;}
   }
   return;
 }
 if(!drag)return;
 const v=veils[drag.i],before=EMB.map(mask);
 if(kind==='move'){
   if(drag.type==='move'){v.x=clamp(p.x-drag.dx,75,1125);v.y=clamp(p.y-drag.dy,165,625);}
   else{v.rx=clamp(Math.abs(p.x-v.x)/.76,65,390);v.ry=clamp(Math.abs(p.y-v.y)/.76,55,245);}
   changed(before);
 }
 if(kind==='up')drag=null;
},
step(s,t){
 const k=s%16;
 if(k%2!==0)return;
 const n=s/2;
 const patterns={wandering:[0,3,1,4,2,5,1,3],across:[0,1,2,3,4,5,2,1],mirror:[0,2,1,1,3,5,4,4]};
 const pat=patterns[st.order]||patterns.wandering;
 const idx=pat[n%pat.length];
 const priority=[0,4,2,6,1,5,3,7][n%8];
 if(priority<Math.ceil(st.density*8))emblemSound(idx,t,.30,true);
 if(k===0&&Math.floor(s/16)%2===0)note(4,-7,t,{dur:beat()*3*st.length,gain:.22,cut:1000,attack:.08});
},
key(k){
 if(/^[1-6]$/.test(k)){emblemSound(+k-1);return true;}
 if(['q','w','e'].includes(k)){activeVeil=['q','w','e'].indexOf(k);return true;}
 const dirs={arrowleft:[-30,0],arrowright:[30,0],arrowup:[0,-30],arrowdown:[0,30]};
 if(dirs[k]){
   const before=EMB.map(mask),v=veils[activeVeil];
   v.x=clamp(v.x+dirs[k][0],75,1125);v.y=clamp(v.y+dirs[k][1],165,625);
   const after=EMB.map(mask);
   if(before.some((b,i)=>b!==after[i]))changed(before);else soundVeil(activeVeil);
   return true;
 }
 return false;
},
midi(n,v){emblemSound(n%6,null,.25+v*.45);},
update(dt){ember=ember.map(a=>Math.max(0,a-dt*1.5));cycle+=dt;},
render(){
 rect(0,0,1200,720,'#6f1f32');
 rect(18,16,1164,664,'#e5b85c');rect(24,22,1152,652,'#2b493f');
 rect(39,37,1122,622,'#e5b85c');rect(43,41,1114,614,'#f6e7c5');
 // floral border
 for(let x=60;x<1150;x+=36){
   circle(x,30,3,'#fff1cf');circle(x,667,3,'#fff1cf');
 }
 for(let y=65;y<650;y+=36){circle(30,y,3,'#fff1cf');circle(1170,y,3,'#fff1cf');}
 // arched background
 for(let i=0;i<3;i++){
   const cx=235+i*365;
   g.beginPath();g.moveTo(cx-165,640);g.lineTo(cx-165,285);
   g.bezierCurveTo(cx-165,190,cx-65,180,cx,137);
   g.bezierCurveTo(cx+65,180,cx+165,190,cx+165,285);
   g.lineTo(cx+165,640);g.closePath();
   g.fillStyle=i===1?'#efdcb5':'#f0e0bd';g.fill();g.strokeStyle='rgba(111,31,50,.30)';g.lineWidth=2;g.stroke();
   g.beginPath();g.moveTo(cx-151,640);g.lineTo(cx-151,287);
   g.bezierCurveTo(cx-151,202,cx-62,192,cx,153);
   g.bezierCurveTo(cx+62,192,cx+151,202,cx+151,287);
   g.lineTo(cx+151,640);g.strokeStyle='rgba(43,73,63,.23)';g.lineWidth=1;g.stroke();
 }
 rect(300,51,600,101,'#f6e7c5');
 text('Correspondence Veils',600,104,53,'#6f1f32','center',true);
 line(365,119,835,119,'#b18a43',1);
 text('SYMBOLIST MANIFESTO  ·  1886',600,137,11,'#2b493f','center');
 // correspondences
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
   const a=mask(EMB[i]);
   if(a&&a===mask(EMB[j]))line(EMB[i].x,EMB[i].y,EMB[j].x,EMB[j].y,'rgba(111,31,50,.45)',2,[3,6]);
 }
 // ground plants
 for(let j=0;j<18;j++){
   const x=65+j*63,y=645;
   line(x,y,x,y-23,'#52735a',2);
   ellipse(x-7,y-12,8,4,'#52735a',-.5);ellipse(x+7,y-16,8,4,'#52735a',.5);
   circle(x,y-25,5,j%2?'#a33f4b':'#c59b45');
 }
 EMB.forEach((e,i)=>{
   const r=49+ember[i]*7+audioLevel*8;
   circle(e.x,e.y,r+8,'#f6e7c5','#b18a43',2);
   circle(e.x,e.y,r,i%2?'#2b493f':'#6f1f32','#e5b85c',2);
   drawEmblem(i,e.x,e.y);
   text(e.name,e.x,e.y+76,14,'#522331','center');
 });
 const order=[0,1,2].filter(i=>i!==activeVeil).concat([activeVeil]);
 order.forEach(i=>{
   const v=veils[i],V=VEILS[i];
   g.beginPath();
   for(let j=0;j<=80;j++){
     const a=j/80*TAU;
     const x=v.x+Math.cos(a)*v.rx,y=v.y+Math.sin(a)*v.ry;
     if(j===0)g.moveTo(x,y);else g.lineTo(x,y);
   }
   g.closePath();g.fillStyle='rgba('+V.rgb+',.27)';g.fill();
   g.strokeStyle=V.c;g.lineWidth=activeVeil===i?3:2;g.stroke();
   g.save();g.clip();
   for(let j=-4;j<=4;j++){
     g.beginPath();
     for(let k=0;k<=30;k++){
       const yy=v.y-v.ry+k/30*v.ry*2;
       const xx=v.x+j*v.rx/4+Math.sin(k/30*TAU+cycle*.8+j)*7;
       if(k===0)g.moveTo(xx,yy);else g.lineTo(xx,yy);
     }
     g.strokeStyle='rgba('+V.rgb+',.24)';g.lineWidth=5;g.stroke();
   }
   g.restore();
   circle(v.x,v.y,31,V.c,'#fff1cf',3);
   circle(v.x,v.y,25,null,'rgba(255,241,207,.65)',1);
   for(let j=0;j<8;j++){const a=j/8*TAU;circle(v.x+Math.cos(a)*12,v.y+Math.sin(a)*12,4,'#fff1cf');}
   circle(v.x,v.y,5,'#e5b85c');
   round(v.x-39,v.y+34,78,22,3,V.c);
   text(V.name,v.x,v.y+49,12,'#fff1cf','center');
   const c=corner(v);path([[c.x,c.y-13],[c.x+13,c.y],[c.x,c.y+13],[c.x-13,c.y]],V.c,'#fff1cf',2);
 });
}
};
function soundVeil(i){
 const covered=EMB.map((e,j)=>covers(veils[i],e)?j:-1).filter(j=>j>=0);
 if(covered.length)emblemSound(covered[0],null,.45,true);
 else{
   const nearest=EMB.map((e,j)=>({j,d:dist(e,veils[i])})).sort((a,b)=>a.d-b.d)[0].j;
   note(nearest,EMB[nearest].d,null,{dur:.8*st.length,gain:.35,cut:i===0?900:8000});
 }
}
function drawEmblem(i,x,y){
 const c='#fff1cf';
 if(i===0){circle(x,y,23,c);circle(x+11,y-7,21,'#6f1f32');circle(x+15,y+12,3,c);}
 if(i===1){
   ellipse(x,y-7,10,25,c);ellipse(x-15,y+3,10,21,c,-.8);ellipse(x+15,y+3,10,21,c,.8);
   line(x,y+8,x,y+30,c,3);
 }
 if(i===2){
   ellipse(x,y+3,17,12,c,-.2);circle(x+14,y-9,9,c);
   path([[x-10,y],[x-31,y-17],[x-23,y+10]],c);
   path([[x-5,y-2],[x-3,y-29],[x+13,y-3]],c);
   path([[x+21,y-11],[x+33,y-7],[x+21,y-3]],'#e5b85c');
 }
 if(i===3){const pts=[];for(let j=0;j<16;j++){const a=j/16*TAU-Math.PI/2,r=j%2?11:29;pts.push([x+Math.cos(a)*r,y+Math.sin(a)*r]);}path(pts,c);}
 if(i===4){for(let j=0;j<3;j++){g.beginPath();for(let k=0;k<=30;k++){const xx=x-29+k*58/30,yy=y-15+j*15+Math.sin(k/30*TAU)*6;if(!k)g.moveTo(xx,yy);else g.lineTo(xx,yy);}g.strokeStyle=c;g.lineWidth=4;g.stroke();}}
 if(i===5){g.beginPath();g.moveTo(x,y-31);g.bezierCurveTo(x+9,y-10,x+27,y-3,x+20,y+17);g.bezierCurveTo(x+13,y+34,x-18,y+32,x-22,y+13);g.bezierCurveTo(x-25,y-2,x-9,y-12,x,y-31);g.fillStyle=c;g.fill();ellipse(x,y+13,8,13,'#2b493f');}
}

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
