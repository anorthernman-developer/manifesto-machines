/*META
{
 "title": "Suspension Clasp",
 "category": "music theory",
 "interaction_family": "Clipping voice ribbons into spring clasps and pulling them free to resolve",
 "interaction": "Clipping voice ribbons into spring clasps: lift a voice pendant upward into its clasp to prepare and hold the note. The harmony then changes underneath and the held note becomes a suspension. Pull the pendant downward out of the clasp to release it; it falls by one scale step to a consonant resolution.",
 "idea": "Four ribbons turn preparation, suspension and resolution into a hand movement: hold a note, let the harmony change beneath it, then pull it free.",
 "how": "Drag any voice pendant up into the spring clasp above it. The note you lift is the preparation. The clasp holds it, and after a short pause the harmony changes underneath. Clasp more voices during that pause to hold several at once. Pull a clasped pendant downward to resolve it by a descending step. Slide the lower harmony sheet sideways to change harmony yourself. Keys 1 to 4 clasp or release voices, H changes harmony immediately and U releases every clasp.",
 "play": "Each ribbon remembers the pitch at which it was clipped. The lower sheet shows the changing harmony, and each clasp labels the interval between the held note and the bass. Releasing a ribbon moves that voice down one step, so tension and release can be seen and heard together.",
 "controls": "Six sample slots; four independent held voices; harmonic choice, bass inversion, delay before harmony change, automatic resolution; tempo, key, seven-note scale, density, length and effects.",
 "manifesto": {
  "name": "Suspension and resolution in tonal harmony",
  "short": "Harmonic suspension and resolution",
  "author": "Inspired by Harmonic suspension and resolution",
  "year": "15th century onwards",
  "where": "Renaissance and Baroque European harmony",
  "ideas": [
   "In our words: A suspension begins with a preparation: the note is heard as a consonance in the current harmony.",
   "In our words: When the other voices move to a new harmony, the held note remains and becomes dissonant.",
   "In our words: The held note then usually descends by one step to a consonance. Common forms are 4–3, 7–6 and 9–8, counted upward from the bass.",
   "In our words: Several suspensions can sound together, and delaying the release increases the sense of anticipation."
  ],
  "quotes": [],
  "system": "The instrument chooses a new diatonic chord in which each held note is outside the chord and the scale step below it is inside. It also chooses a bass inversion that favours familiar suspension intervals. If a sixth is held and descends to a fifth, the label shows that gentler 6–5 movement. Free voices move to nearby notes of the new chord."
 },
 "design": {
  "name": "Dressmaking pattern tissue",
  "short": "Dressmaking pattern tissue",
  "era": "19th century to mid-20th century",
  "hallmarks": [
   "Thin pale coloured paper with fine printed lines",
   "Dashed cutting edges, notches and double-ended grain arrows",
   "Pattern-piece outlines carrying size and cutting instructions",
   "Elegant serif headings paired with small practical measurement type"
  ],
  "works": [
   "Home dressmaking tissue patterns of the 1940s and 1950s",
   "Printed sewing-pattern instruction sheets and envelope diagrams",
   "Drafted tailoring templates with grainlines, notches and seam allowances"
  ]
 },
 "try": [
  "Load four contrasting sustained sounds into slots 1 to 4. Trim each with S and E to remove unwanted attacks, then clasp one voice at a time and listen to its release.",
  "Load a deep bass into slot 5 and a chord or room texture into slot 6. Clasp two voices before the harmony changes and release them at different moments.",
  "Set automatic resolution to four beats, press Space and record a sequence of suspensions. Try minor and dorian keys to hear how the same movements change colour."
 ],
 "deep": true,
 "date": "2026-12-30",
 "bpm": 84,
 "fonts": "family=Bodoni+Moda:wght@400;700&family=Courier+Prime:wght@400;700",
 "kicker": "MUSIC THEORY · HARMONIC SUSPENSION AND RESOLUTION"
}
*/
/*CSS

:root{--bg:#dce8e6;--fg:#233b59;--acc:#b43e62;--bar-bg:#233b59;--bar-fg:#f5efe2;--bar-font:'Courier Prime',sans-serif;--head-font:'Bodoni Moda',serif;--learn-font:'Courier Prime',sans-serif;--learn-bg:#edf2eb;--learn-fg:#233b59;--deck-bg:#edf2eb;--deck-fg:#233b59}
#view{position:absolute;inset:0;overflow:hidden;background:#dce8e6}
#cv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
#cv:active{cursor:grabbing}
#hint{width:max-content;white-space:nowrap;position:absolute;left:50%;bottom:9px;transform:translateX(-50%);max-width:96%;background:#233b59;color:#f5efe2;font:600 14px 'Courier Prime',sans-serif;padding:8px 16px;pointer-events:none;z-index:5;text-align:center;border:1px solid #b43e62}
#gear{position:absolute;right:14px;top:12px;z-index:21;font:700 12px 'Courier Prime',sans-serif;letter-spacing:.12em;background:#233b59;color:#f5efe2;border:1px solid #b43e62;padding:8px 12px;cursor:pointer}
#side{position:absolute;right:0;top:0;bottom:0;width:350px;overflow:auto;transform:translateX(105%);transition:transform .25s;z-index:20;padding:54px 16px 20px;background:#edf2eb;color:#233b59;border-left:4px solid #b43e62;font:14px 'Courier Prime',sans-serif}
#side.open{transform:none}
#side h3{font:700 21px 'Bodoni Moda',serif;margin:16px 0 8px;border-bottom:1px solid #b43e62;padding-bottom:4px}
#side .mmx-ctl{grid-template-columns:132px 1fr 42px;font-size:13px}
#side .mmx-ctl select{grid-column:2/4;min-width:0}
#side input{accent-color:#b43e62}
#reset{margin-top:16px;padding:8px 12px;background:transparent;color:inherit;border:1px solid currentColor;cursor:pointer;font:inherit}
#mm-learn-dlg h2{font-family:'Bodoni Moda',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:14px;bottom:auto;left:50%;right:auto}
@media(max-width:800px){#hint{white-space:normal;width:94%;font-size:12px}}

#side{border-left:3px dashed #b43e62}#hint{letter-spacing:.01em}

*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Suspension Clasp: Lift a voice pendant into its clasp · When the harmony changes, pull the pendant down to resolve"></canvas><div id="hint">Lift a voice pendant into its clasp · When the harmony changes, pull the pendant down to resolve</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><h3>Clasps and harmony</h3><div id="c0"></div><h3>Time and tuning</h3><div id="c1"></div><h3>Space and level</h3><div id="c2"></div><button id="reset">Reset playing surface</button><div id="extra"></div></div>
*/
const DEF={"bpm": 84, "key": 0, "scale": "major", "density": 0.75, "dur": 1.6, "reverb": 0.4, "delay": 0.12, "seed": 174, "hint": "Lift a voice pendant into its clasp · When the harmony changes, pull the pendant down to resolve", "slots": ["Upper voice", "Second voice", "Third voice", "Lower voice", "Bass", "Harmony texture"], "params": {"wait": 2, "autoResolve": 0, "harmony": "varied", "pulse": 0.65}, "scales": [["major", "major"], ["minor", "natural minor"], ["dorian", "dorian"], ["lydian", "lydian"]], "controls": [["wait", {"label": "Beats before change", "min": 1, "max": 6, "step": 1}], ["autoResolve", {"type": "select", "label": "Auto resolution", "options": [[0, "only by hand"], [2, "after 2 beats"], [4, "after 4 beats"], [8, "after 8 beats"]]}], ["harmony", {"type": "select", "label": "Harmony choices", "options": [["varied", "varied chords"], ["chain", "descending chain"]]}], ["pulse", {"label": "Playback pulse", "min": 0, "max": 1}]], "presets": {"Patient suspensions": {"wait": 4, "autoResolve": 4, "tempo": 72, "length": 1.7}, "Descending chain": {"harmony": "chain", "wait": 2, "autoResolve": 2, "key": 2, "scale": "dorian"}, "Minor and spacious": {"scale": "minor", "key": 9, "wait": 3, "reverb": 0.8, "length": 2}}, "drawer": "Clasps and harmony", "keys": [["1 to 4", "clasp or release a voice"], ["H / Right", "change harmony now"], ["U", "release all clasps"]], "midiHelp": "MIDI notes clasp or release one of the four voices.", "theme": {"bg": "#dce8e6", "fg": "#233b59", "acc": "#b43e62", "bar": "#233b59", "barfg": "#f5efe2", "paper": "#edf2eb", "ink": "#233b59", "head": "'Bodoni Moda'", "body": "'Courier Prime'", "fonts": "family=Bodoni+Moda:wght@400;700&family=Courier+Prime:wght@400;700"}};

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


const VX=[190,465,740,1015], CENTER=[11,9,7,4], VC=['#b43e62','#316d78','#80602b','#5e528b'];
let chord=0,bass=0,voices=[0,1,2,3].map(i=>({d:CENTER[i],state:'free',y:435-i%2*18,age:0,label:'free'}));
let pending=-1,history=[0],handles=[null,null,null,null];
const chordTones=c=>[mod(c,7),mod(c+2,7),mod(c+4,7)];
const inChord=(d,c=chord)=>chordTones(c).includes(mod(d,7));

function chordName(c=chord){
 const a=semis(c),b=semis(c+2),d=semis(c+4);
 const third=mod(b-a,12),fifth=mod(d-a,12);
 const q=third===3?(fifth===6?'dim':fifth===8?'aug':'m'):(fifth===8?'aug':'');
 return NM[mod(a,12)]+q+(mod(bass-c,7)!==0?'/'+NM[mod(semis(bass),12)]:'');
}
function stopVoice(i){
 const h=handles[i];if(h){try{h.stop(MM.now);}catch(e){}}handles[i]=null;
}
function voice(i,t=null,gain=.6,dur=null){
 stopVoice(i);
 const length=(dur??(2*beat()*st.length));
 handles[i]=note(i,voices[i].d,t,{dur:Math.max(.15,length),gain,pan:(i-1.5)*.4,attack:.015,release:Math.min(.4,length*.3),x:VX[i],y:voices[i].y,c:VC[i]});
}
function nearest(d,c,i){
 let best=null,score=1e9;
 for(let k=CENTER[i]-5;k<=CENTER[i]+5;k++){
   if(inChord(k,c)){const s=Math.abs(k-d)+Math.abs(k-CENTER[i])*.18;if(s<score){score=s;best=k;}}
 }
 return best;
}
function intervalLabel(d){
 const n=mod(d-bass,7);
 return ({1:'9–8',3:'4–3',6:'7–6',5:'6–5',0:'unison',2:'3–2',4:'5–4'})[n];
}
function harmonySound(t=null,withFree=true){
 const tt=t??now();
 note(4,bass-14,tt,{dur:2.4*beat()*st.length,gain:.65,cut:1800});
 note(5,chord,tt,{dur:2.2*beat()*st.length,gain:.18,cut:2500,attack:.04});
 if(withFree)voices.forEach((v,i)=>voice(i,tt+.015*i,v.state==='free'?.29:.43));
}
function changeHarmony(t=null){
 const held=voices.map((v,i)=>({v,i})).filter(o=>o.v.state!=='free');
 let candidates=[];
 for(let c=0;c<7;c++){
   if(c===chord)continue;
   let score=0;
   for(const {v} of held){
      if(!inChord(v.d,c)&&inChord(v.d-1,c))score+=10;
      else score-=30;
   }
   if(st.harmony==='chain')score+=c===mod(chord-1,7)?8:0;
   else{
      const movement=mod(c-chord,7);
      score+=({3:4,4:3,5:2,6:1,1:1,2:0})[movement]||0;
      // Favour common major and minor triads over diminished ones.
      const fifth=mod(semis(c+4)-semis(c),12);
      if(fifth===7)score+=2;
      if(history.slice(-3).includes(c))score-=1.5;
   }
   candidates.push({c,score});
 }
 candidates.sort((a,b)=>b.score-a.score);
 chord=candidates[0].c;
 let bestBass=chord,bestScore=-1;
 for(const off of [0,2,4]){
   const b=chord+off;
   let s=off===0?1.5:0;
   held.forEach(({v})=>{if([1,3,6].includes(mod(v.d-b,7)))s+=2;});
   if(s>bestScore){bestScore=s;bestBass=b;}
 }
 bass=mod(bestBass,7);
 const used=new Set(held.map(({v})=>mod(v.d,7)));
 voices.forEach((v,i)=>{
   if(v.state!=='free'){v.state='suspended';v.age=0;v.label=intervalLabel(v.d);}
   else{
      let options=[];
      for(let k=CENTER[i]-4;k<=CENTER[i]+4;k++)if(inChord(k))options.push(k);
      options.sort((a,b)=>{
        const sa=Math.abs(a-v.d)+.25*Math.abs(a-CENTER[i])+(used.has(mod(a,7))?3:0);
        const sb=Math.abs(b-v.d)+.25*Math.abs(b-CENTER[i])+(used.has(mod(b,7))?3:0);
        return sa-sb;
      });
      v.d=options[0];used.add(mod(v.d,7));v.label='free';
   }
 });
 pending=-1;history.push(chord);if(history.length>7)history.shift();
 harmonySound(t,true);
}
function releaseVoice(i,t=null,quiet=false){
 const v=voices[i];
 if(v.state==='free')return;
 if(v.state==='suspended'){
   v.d-=1;v.label='resolved';
 }else v.label='free';
 v.state='free';v.age=0;
 if(!quiet)voice(i,t,.65,1.8*beat()*st.length);
 if(!voices.some(v=>v.state==='prepared'))pending=-1;
}
function prepare(i){
 const v=voices[i];
 // A new preparation after an earlier suspension starts a new cycle.
 if(voices.some(w=>w.state==='suspended')&&!voices.some(w=>w.state==='prepared')){
   voices.forEach((w,j)=>{if(w.state==='suspended')releaseVoice(j,null,true);});
 }
 v.state='prepared';v.age=0;v.label='prepared';
 voice(i,null,.62,2.5*beat()*st.length);
 pending=st.wait*beat();
}
function claspState(){
 return voices.map(v=>v.state);
}
const T={
get:()=>({chord,bass,voices:voices.map(v=>({d:v.d,state:v.state,label:v.label})),history}),
set:x=>{
 if(!x||!Array.isArray(x.voices))return;
 for(let i=0;i<4;i++)stopVoice(i);
 chord=x.chord;bass=x.bass;history=x.history||[chord];
 voices=x.voices.map((v,i)=>Object.assign({y:v.state==='free'?435:245,age:0},v));
 pending=voices.some(v=>v.state==='prepared')?st.wait*beat():-1;
},
pointer(p,kind){
 if(kind==='down'){
   let hit=voices.findIndex((v,i)=>Math.abs(p.x-VX[i])<85&&Math.abs(p.y-v.y)<65);
   if(hit<0){
      // Grabbing the upper clasp lifts the voice in that column when pulled upward.
      const col=VX.findIndex(x=>Math.abs(p.x-x)<110);
      if(col>=0&&p.y>175&&p.y<525&&Math.abs(p.x-VX[col])<50){
         // The ribbon itself is also grabbable.
         if(Math.abs(p.y-voices[col].y)<230)hit=col;
      }
   }
   if(hit>=0){
      drag={type:'voice',i:hit,start:p,y:voices[hit].y};
      if(voices[hit].state==='free')voice(hit,null,.5,1.1*st.length);
      return;
   }
   if(p.y>=550&&p.y<=675){drag={type:'sheet',start:p,moved:false};harmonySound();return;}
   return;
 }
 if(!drag)return;
 if(drag.type==='sheet'){
   if(kind==='move'&&!drag.moved&&Math.abs(p.x-drag.start.x)>100){drag.moved=true;changeHarmony();}
   if(kind==='up')drag=null;
   return;
 }
 const i=drag.i,v=voices[i];
 if(kind==='move'){
   v.y=clamp(drag.y+p.y-drag.start.y,185,520);
   if(v.state!=='free'&&v.y>325){releaseVoice(i);drag=null;}
   return;
 }
 if(kind==='up'){
   if(v.state==='free'&&v.y<305)prepare(i);
   drag=null;
 }
},
step(s,t){
 const k=s%16;
 if(k===0||k===8){
   if(s>0&&k===0&&voices.every(v=>v.state==='free')){changeHarmony(t);return;}
   if(st.pulse>0){
      note(4,bass-14,t,{dur:beat()*1.6*st.length,gain:.4*st.pulse,cut:1600});
      voices.forEach((v,i)=>{
        if(v.state!=='free'||((i+Math.floor(s/8))%4)/4<st.density)
          note(i,v.d,t+i*.018,{dur:beat()*1.8*st.length,gain:.24*st.pulse,pan:(i-1.5)*.4,attack:.025});
      });
   }
 }else if(k%4===2&&R()<st.density*.55){
   const i=(Math.floor(s/4))%4;
   note(i,voices[i].d,t,{dur:beat()*st.length,gain:.18*st.pulse,pan:(i-1.5)*.4});
 }
},
key(k){
 if(/^[1-4]$/.test(k)){const i=+k-1;if(voices[i].state==='free'){prepare(i);voices[i].y=245;}else releaseVoice(i);return true;}
 if(k==='h'||k==='arrowright'){changeHarmony();return true;}
 if(k==='u'){voices.forEach((v,i)=>releaseVoice(i,now()+i*.08));return true;}
 return false;
},
midi(n,v){const i=n%4;if(voices[i].state==='free'){prepare(i);voices[i].y=245;}else releaseVoice(i);},
update(dt){
 voices.forEach((v,i)=>{
   if(!(drag&&drag.type==='voice'&&drag.i===i)){
      const target=v.state==='free'?(v.label==='resolved'?465:435-i%2*18):245;
      v.y+=(target-v.y)*Math.min(1,dt*12);
   }
   if(v.state==='suspended'){
      v.age+=dt;
      if(Number(st.autoResolve)>0&&v.age>=Number(st.autoResolve)*beat())releaseVoice(i);
   }
 });
 if(pending>=0&&!(drag&&drag.type==='voice')){
   pending-=dt;
   if(pending<0)changeHarmony();
 }
},
render(){
 rect(0,0,1200,720,'#dce8e6');
 // tissue grain and measurement rulers
 for(let x=0;x<1200;x+=20)line(x,0,x,720,'rgba(35,59,89,.035)');
 line(25,116,1175,116,'#233b59',1);
 for(let x=25;x<=1175;x+=10)line(x,116,x,116+(x%50===25?11:5),'#233b59',1);
 text('Suspension Clasp',32,65,54,'#233b59','left',true);
 text('PATTERN NO. 174   /   PREPARE / HOLD / RELEASE',35,96,14);

 for(let i=0;i<4;i++){
   const x=VX[i],v=voices[i],c=VC[i];
   const cut='rgba(35,59,89,.55)';
   g.setLineDash([8,6]);
   path([[x-119,145],[x+119,145],[x+126,300],[x+108,535],[x-108,535],[x-126,300]],'#e8efea',cut,1.5);
   g.setLineDash([]);
   text('PIECE '+(i+1),x-103,168,13,c);
   text('CUT 1',x+103,168,12,'#233b59','right');
   // grain arrow
   line(x-96,365,x-96,500,'rgba(35,59,89,.35)',1);
   path([[x-100,374],[x-96,363],[x-92,374]],null,'rgba(35,59,89,.35)',1,false);
   path([[x-100,491],[x-96,502],[x-92,491]],null,'rgba(35,59,89,.35)',1,false);
   // ribbon
   g.beginPath();g.moveTo(x,195);g.bezierCurveTo(x-12,260,x+12,v.y-80,x,v.y);g.strokeStyle=c;g.lineWidth=v.state==='free'?20:14;g.stroke();
   g.beginPath();g.moveTo(x,195);g.bezierCurveTo(x-12,260,x+12,v.y-80,x,v.y);g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1;g.setLineDash([4,5]);g.stroke();g.setLineDash([]);
   // pendant
   const active=drag&&drag.type==='voice'&&drag.i===i;
   circle(x,v.y,active?48:43,c,'#233b59',2);
   circle(x,v.y,33,null,'#f5efe2',1);
   text(noteName(v.d),x,v.y+12,34,'#fff8e9','center',true);
   // spring clasp drawn over ribbon
   const shut=v.state!=='free';
   g.save();g.translate(x,211);
   if(shut){
      round(-39,-22,31,51,5,'#233b59');round(8,-22,31,51,5,'#233b59');
      rect(-39,-2,78,10,'#c7c2ad');
   }else{
      g.rotate(-.16);round(-52,-25,28,55,5,'#233b59');g.rotate(.32);round(24,-25,28,55,5,'#233b59');
   }
   g.restore();
   rect(x-72,296,144,20,'#e8efea');
   text(shut?'PULL DOWN TO RELEASE':'LIFT INTO CLASP',x,310,11,'#233b59','center');
   text(v.label.toUpperCase(),x+12,522,v.state==='suspended'?23:13,c,'center',v.state==='suspended');
   // side notches
   path([[x-126,330],[x-115,337],[x-125,344]],'#dce8e6',cut,1);
   path([[x+124,330],[x+113,337],[x+123,344]],'#dce8e6',cut,1);
 }
 // sliding harmony sheet
 path([[35,555],[1165,555],[1165,670],[35,670]],'#233b59');
 text('HARMONY',58,583,13,'#f5efe2');
 text(chordName(),58,642,49,'#f5efe2','left',true);
 const recent=history.slice(-6);
 recent.forEach((c,j)=>{
   const x=310+j*90;
   line(x,575,x,650,'rgba(245,239,226,.3)',1,[4,4]);
   text(NM[mod(semis(c),12)],x+32,622,j===recent.length-1?32:25,j===recent.length-1?'#f3b4c5':'#f5efe2','center',true);
 });
 line(875,575,875,650,'rgba(245,239,226,.3)',1,[4,4]);
 if(pending>=0){
   text('CHANGE IN '+Math.max(.1,pending).toFixed(1)+' s',1015,605,20,'#f3b4c5','center',true);
   rect(915,626,200*clamp(1-pending/(st.wait*beat()),0,1),5,'#f3b4c5');
 }else{
   text('←  SLIDE THIS SHEET  →',1015,608,15,'#f5efe2','center');
   text('to change harmony',1015,634,13,'#f5efe2','center');
 }
 text(NM[st.key]+' '+st.scale.toUpperCase()+'   ·   '+Math.round(st.tempo)+' BPM',1165,96,13,'#233b59','right');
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
