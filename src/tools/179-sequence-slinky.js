/*META
{
 "title": "Sequence Slinky",
 "category": "music theory",
 "interaction_family": "Stretching a coiled spring and plucking waves through its coils",
 "interaction": "Stretching a coiled spring and plucking waves through its coils: grab any coil and pull it vertically to reshape a four-note motif, then release to send a vibrating wave through the spring. Pull the decorated end handle sideways to stretch the spring, or up and down to change how the motif is transposed.",
 "idea": "A flexible spring links four repetitions of one motif, making melodic sequences visible and audible as a single moving object.",
 "how": "Grab one of the sixteen coils and move it up or down. The same point in all four repetitions changes with it. Release the coil to send a wave along the spring; when the transport is stopped, each coil sounds as the wave reaches it. Drag the decorated handle on the right horizontally to stretch or compress the spring and vertically to choose another sequence pattern. Press Space to play the complete sequence.",
 "play": "The spring couples repeated parts of the music together. Editing one position reshapes every repetition, while the end handle changes the relationship between those repetitions. Stretching the spring also lengthens the notes and widens the stereo image without changing the saved pitches.",
 "controls": "Six sample slots; sixteen-coil spring; four-note motif; five sequence patterns; spring extension, playback rate and harmonic support; tempo, key, scale, note length, density, reverb, delay and full-screen VJ.",
 "manifesto": {
  "name": "Melodic sequence: diatonic repetition, transposition and inversion",
  "short": "Melodic sequence",
  "author": "Inspired by Melodic sequence",
  "year": "1600s onwards",
  "where": "Western composed and improvised music",
  "ideas": [
   "In our words: A melodic sequence repeats a short pattern of notes at successively higher or lower pitches.",
   "In our words: A diatonic sequence keeps each note within the chosen scale, so the exact sizes of intervals can change slightly as the pattern moves.",
   "In our words: The repeated pattern can also be inverted, reversing the direction of its intervals, while a bass line supports each new harmonic position."
  ],
  "quotes": [],
  "system": "Four groups of four coils share one motif. Each group is shifted by the selected sequence pattern. The first four sample slots distinguish the four statements; slots 5 and 6 provide bass and harmony. Changing any coil changes its corresponding notes in every group."
 },
 "design": {
  "name": "Norwegian rosemaling",
  "short": "Norwegian rosemaling",
  "era": "18th century to early 20th century",
  "hallmarks": [
   "Flowing C-shaped and S-shaped scrolls framing the central image",
   "Stylised flowers and asymmetrical leaves painted in flat colours",
   "Deep green-blue ground contrasted with cream, ochre and red",
   "Decorative borders and a centrally arranged ornamental composition"
  ],
  "works": [
   "Decorated wooden cupboards and chests from Telemark",
   "Rosemaling on furniture and interiors from Hallingdal",
   "Nineteenth-century Norwegian painted bridal chests and bowls"
  ]
 },
 "try": [
  "Load four related sounds, such as four plucked notes or four versions of a sung vowel, into slots 1 to 4. Pull the second coil and listen to all four groups change.",
  "Choose falling steps or inverted response by dragging the end handle. Load a low note into slot 5 and listen to how the bass follows the sequence.",
  "Stop the transport, load short reversed sounds and release several coils to send waves through them. Record the result with REC."
 ],
 "deep": true,
 "date": "2027-01-01",
 "bpm": 108,
 "fonts": "family=IM+Fell+English&family=Alegreya",
 "kicker": "MUSIC THEORY · MELODIC SEQUENCE"
}
*/
/*CSS

:root{--bg:#173f46;--fg:#f7e8c8;--acc:#d96b43;--bar-bg:#102f34;--bar-fg:#f7e8c8;--bar-font:'Alegreya',sans-serif;--head-font:'IM Fell English',serif;--learn-font:'Alegreya',sans-serif;--learn-bg:#f7e8c8;--learn-fg:#173f46;--deck-bg:#f7e8c8;--deck-fg:#173f46}
#view{position:absolute;inset:0;overflow:hidden;background:#173f46}
#cv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
#cv:active{cursor:grabbing}
#hint{width:max-content;white-space:nowrap;position:absolute;left:50%;bottom:9px;transform:translateX(-50%);max-width:96%;background:#102f34;color:#f7e8c8;font:600 14px 'Alegreya',sans-serif;padding:8px 16px;pointer-events:none;z-index:5;text-align:center;border:1px solid #d96b43}
#gear{position:absolute;right:14px;top:12px;z-index:21;font:700 12px 'Alegreya',sans-serif;letter-spacing:.12em;background:#102f34;color:#f7e8c8;border:1px solid #d96b43;padding:8px 12px;cursor:pointer}
#side{position:absolute;right:0;top:0;bottom:0;width:350px;overflow:auto;transform:translateX(105%);transition:transform .25s;z-index:20;padding:54px 16px 20px;background:#f7e8c8;color:#173f46;border-left:4px solid #d96b43;font:14px 'Alegreya',sans-serif}
#side.open{transform:none}
#side h3{font:700 21px 'IM Fell English',serif;margin:16px 0 8px;border-bottom:1px solid #d96b43;padding-bottom:4px}
#side .mmx-ctl{grid-template-columns:132px 1fr 42px;font-size:13px}
#side .mmx-ctl select{grid-column:2/4;min-width:0}
#side input{accent-color:#d96b43}
#reset{margin-top:16px;padding:8px 12px;background:transparent;color:inherit;border:1px solid currentColor;cursor:pointer;font:inherit}
#mm-learn-dlg h2{font-family:'IM Fell English',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:14px;bottom:auto;left:50%;right:auto}
@media(max-width:800px){#hint{white-space:normal;width:94%;font-size:12px}}
#mm-bar{font-family:'Courier New',Courier,monospace;letter-spacing:0}
#mm-bar>*{flex-shrink:0}
#mm-bar #mm-smp{flex-shrink:1;min-width:0;overflow:hidden}

#hint{border:2px solid #d6b77d;border-radius:4px;font-size:16px}
#gear{border-radius:20px 4px 20px 4px;border-color:#d6b77d}
#side{border-left:5px double #d6b77d}
#mm-learn-dlg h2{font-weight:400}

*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Sequence Slinky: Pull any coil up or down and release to send a wave · Drag the right-hand handle up or down to change the sequence"></canvas><div id="hint">Pull any coil up or down and release to send a wave · Drag the right-hand handle up or down to change the sequence</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><h3>Sequence and spring</h3><div id="c0"></div><h3>Time and tuning</h3><div id="c1"></div><h3>Space and level</h3><div id="c2"></div><button id="reset">Reset playing surface</button><div id="extra"></div></div>
*/
const DEF={"bpm": 108, "key": 7, "scale": "major", "density": 0.9, "dur": 0.6, "seed": 179, "hint": "Pull any coil up or down and release to send a wave · Drag the right-hand handle up or down to change the sequence", "slots": ["First statement", "Second statement", "Third statement", "Fourth statement", "Bass", "Soft harmony"], "params": {"sequence": "up", "rate": "normal", "harmony": true, "swing": 0, "waveAlways": false}, "controls": [["sequence", {"type": "select", "label": "Sequence pattern", "options": [["up", "rising steps"], ["down", "falling steps"], ["thirds", "rising thirds"], ["arch", "arch"], ["invert", "inverted response"]]}], ["rate", {"type": "select", "label": "Playback rate", "options": [["normal", "sixteenth notes"], ["half", "eighth notes"]]}], ["harmony", {"type": "check", "label": "Following bass"}]], "presets": {"Falling sequence": {"sequence": "down", "tempo": 100}, "Thirds in minor": {"sequence": "thirds", "scale": "minor", "key": 4, "tempo": 116}, "Slow inverted echoes": {"sequence": "invert", "rate": "half", "reverb": 0.65, "delay": 0.4}}, "drawer": "Sequence and spring", "keys": [["Left / Right", "select and sound a coil"], ["Up / Down", "change the selected motif note"], ["Enter", "send a wave from the selected coil"], ["M", "change the sequence pattern"]], "midiHelp": "MIDI notes sound the sixteen coils.", "theme": {"bg": "#173f46", "fg": "#f7e8c8", "acc": "#d96b43", "bar": "#102f34", "barfg": "#f7e8c8", "paper": "#f7e8c8", "ink": "#173f46", "head": "'IM Fell English'", "body": "'Alegreya'", "fonts": "family=IM+Fell+English&family=Alegreya"}};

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


let motif,stretch,selected=0,lastStep=-1,waves=[],disp=[],vel=[];
const MODES={
 up:[0,1,2,3],down:[0,-1,-2,-3],thirds:[0,2,4,2],arch:[0,2,3,1],invert:[0,1,2,3]
};
const MODELIST=Object.keys(MODES);
const ML={up:'rising steps',down:'falling steps',thirds:'rising thirds',arch:'arch',invert:'inverted response'};
function init(){motif=[0,2,3,1];stretch=0;waves=[];disp=Array(16).fill(0);vel=Array(16).fill(0);}
init();
function left(){return 135-stretch*45;}
function right(){return 1000+stretch*45;}
function cx(i){return left()+(right()-left())*i/15;}
function degree(i){
 const mode=st.sequence;
 const group=Math.floor(i/4),j=i%4;
 let m=motif[j];
 if(mode==='invert'&&group%2===1)m=2*(motif[0])-m;
 return m+MODES[mode][group];
}
function cy(i){return 390-clamp(degree(i),-7,14)*12;}
function pos(i){return {x:cx(i),y:cy(i)+disp[i]};}
function playCoil(i,t,manual=false){
 i=mod(i,16);
 note([0,1,2,3][Math.floor(i/4)],degree(i),t,{dur:.5*st.length*(1+stretch*.35),gain:manual?.58:.42,pan:clamp((i/15-.5)*(1.1+stretch*.45),-1,1),x:pos(i).x,y:pos(i).y,c:'#f4cf83'});
 vel[i]-=95;
}
function sendWave(i,amount=-38){
 waves.push({origin:i,age:0,last:-1,amount});
}
function nearest(p){
 let best=0,bd=1e9;
 for(let i=0;i<16;i++){const d=Math.abs(p.x-cx(i));if(d<bd){bd=d;best=i;}}
 return best;
}
function flower(x,y,s,col,rot=0){
 g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);
 for(let k=0;k<6;k++){g.save();g.rotate(k*TAU/6);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-15,-17,0,-32);g.quadraticCurveTo(15,-17,0,0);g.fillStyle=col;g.fill();g.restore();}
 circle(0,0,8,'#f4cf83');circle(0,0,3,'#173f46');g.restore();
}
function scroll(x,y,sx,sy,col){
 g.save();g.translate(x,y);g.scale(sx,sy);
 g.beginPath();g.moveTo(0,0);
 g.bezierCurveTo(80,-65,160,55,245,-8);
 g.bezierCurveTo(310,-55,365,-25,350,15);
 g.bezierCurveTo(338,48,294,35,309,8);
 g.bezierCurveTo(320,-9,337,4,327,14);
 g.strokeStyle=col;g.lineWidth=3;g.stroke();
 for(let k=0;k<6;k++){
   const xx=35+k*48,yy=k%2?-17:10;
   g.beginPath();g.moveTo(xx,yy);g.quadraticCurveTo(xx-5,yy-42,xx+30,yy-43);g.quadraticCurveTo(xx+30,yy-10,xx,yy);g.fillStyle=k%2?'#6f9b78':col;g.fill();
 }
 g.restore();
}
const T={
get:()=>({motif,stretch}),
set:x=>{if(!x||!Array.isArray(x.motif))return;motif=x.motif;stretch=x.stretch||0;waves=[];disp=Array(16).fill(0);vel=Array(16).fill(0);},
setup(){const old=MM.$('#reset').onclick;MM.$('#reset').onclick=()=>{old();MMX.setParam('sequence','up');};},
pointer(p,kind){
 if(kind==='down'){
   if(Math.abs(p.x-(right()+57))<53&&Math.abs(p.y-390)<150){
      drag={type:'end',start:p,old:stretch,mode:st.sequence};
      playCoil(15,null,true);return;
   }
   const i=nearest(p);selected=i;
   drag={type:'coil',i,start:p,j:i%4,base:motif[i%4],changed:false};
   playCoil(i,null,true);
   return;
 }
 if(!drag)return;
 if(kind==='move'){
   if(drag.type==='end'){
      stretch=clamp(drag.old+(p.x-drag.start.x)/100,-1,1);
      const dy=p.y-drag.start.y;
      const idx=mod(MODELIST.indexOf(drag.mode)+Math.round(dy/65),MODELIST.length);
      if(MODELIST[idx]!==st.sequence){MMX.setParam('sequence',MODELIST[idx]);playCoil(0,null,true);}
   }else{
      const i=drag.i,dy=p.y-drag.start.y;
      let value=clamp(Math.round(drag.base-dy/22),-3,7);
      if(st.sequence==='invert'&&Math.floor(i/4)%2===1)value=clamp(Math.round(drag.base+dy/22),-3,7);
      if(value!==motif[drag.j]){motif[drag.j]=value;drag.changed=true;playCoil(i,null,true);}
      drag.pull=clamp(dy,-80,80);
   }
 }
 if(kind==='up'){
   if(drag.type==='coil'){
      const i=drag.i;
      sendWave(i,clamp(drag.pull|| -35,-80,80));
   }else sendWave(15,-35);
   drag=null;
 }
},
update(dt){
 // Coupled spring motion gives each displacement a physical echo.
 const h=Math.min(dt,.025);
 for(let i=0;i<16;i++){
   const a=disp[Math.max(0,i-1)],b=disp[Math.min(15,i+1)];
   const target=drag&&drag.type==='coil'&&drag.i===i?(drag.pull||0)*.35:0;
   const force=(target-disp[i])*130+(a+b-2*disp[i])*35-vel[i]*11;
   vel[i]+=force*h;disp[i]+=vel[i]*h;
 }
 waves.forEach(w=>{
   w.age+=dt;
   const n=Math.floor(w.age/Math.max(.045,beat()/4));
   while(w.last<n){
      w.last++;
      if(!MM.playing||st.waveAlways){
        const ids=w.last===0?[w.origin]:[w.origin-w.last,w.origin+w.last];
        ids.forEach(i=>{if(i>=0&&i<16){disp[i]+=w.amount*.35;if(w.last>0&&(st.density>.45||i%2===0))playCoil(i,null,false);}});
      }else{
        [w.origin-w.last,w.origin+w.last].forEach(i=>{if(i>=0&&i<16)disp[i]+=w.amount*.35;});
      }
   }
 });
 waves=waves.filter(w=>w.age<1.8);
},
step(s,t){
 lastStep=s;
 const k=s%16,bar=Math.floor(s/16);
 const sub=st.rate==='half'?2:1;
 if(sub===2&&s%2)return;
 const idx=sub===2?Math.floor(s/2)%16:k;
 const priority=[0,8,4,12,2,10,6,14,1,9,5,13,3,11,7,15];
 if(priority.indexOf(idx)<Math.ceil(16*st.density)){
   const group=Math.floor(idx/4);
   playCoil(idx,t+(group===3&&st.swing>0?beat()*st.swing*.25:0),false);
 }
 if(k===0){
   const group=sub===2?Math.floor(idx/4):0;
   const root=MODES[st.sequence][group];
   note(4,root-2*scaleSize(),t,{dur:beat()*2.8*st.length,gain:.43});
   note(5,root,t,{dur:beat()*3.5*st.length,gain:.24,attack:.1});
   note(5,root+4,t,{dur:beat()*3.5*st.length,gain:.18,attack:.1});
 }
 if(k===8&&st.harmony){
   const root=MODES[st.sequence][sub===2?Math.floor(idx/4):2];
   note(4,root-2*scaleSize(),t,{dur:beat()*1.8*st.length,gain:.38});
 }
},
key(k,e){
 MM.ensure();
 if(k==='arrowleft'||k==='arrowright'){selected=mod(selected+(k==='arrowleft'?-1:1),16);playCoil(selected,null,true);return true;}
 if(k==='arrowup'||k==='arrowdown'){const j=selected%4;motif[j]=clamp(motif[j]+(k==='arrowup'?1:-1),-3,7);playCoil(selected,null,true);return true;}
 if(k==='enter'){sendWave(selected,-40);playCoil(selected,null,true);return true;}
 if(k==='m'){MMX.setParam('sequence',MODELIST[mod(MODELIST.indexOf(st.sequence)+1,MODELIST.length)]);return true;}
 return false;
},
midi(n,v){selected=n%16;playCoil(selected,null,true);},
render(){
 rect(0,0,1200,720,'#173f46');
 g.strokeStyle='#d6b77d';g.lineWidth=2;g.strokeRect(18,14,1164,655);
 g.strokeStyle='rgba(214,183,125,.45)';g.lineWidth=1;g.strokeRect(25,21,1150,641);
 scroll(35,155,1,.7,'#d96b43');scroll(1165,155,-1,.7,'#d96b43');
 text('Sequence Slinky',600,72,56,'#f7e8c8','center',true);
 text('A MOTIF REPEATED AT NEW PITCHES',600,119,16,'#e5c993','center');
 flower(180,76,.85,'#d96b43',.2);flower(1020,76,.85,'#d96b43',.2);

 // four painted groups
 for(let q=0;q<4;q++){
   const x1=cx(q*4)-30,x2=cx(q*4+3)+30;
   const cols=['rgba(217,107,67,.15)','rgba(244,207,131,.12)','rgba(111,155,120,.20)','rgba(121,164,184,.17)'];
   round(x1,170,x2-x1,405,100,cols[q],'rgba(214,183,125,.3)',1);
   const shift=MODES[st.sequence][q];
   text(['FIRST STATEMENT','SECOND','THIRD','FOURTH'][q],(x1+x2)/2,202,19,'#f7e8c8','center',true);
   text((shift>0?'+':'')+shift+' scale steps'+(st.sequence==='invert'&&q%2?' · inverted':''),(x1+x2)/2,226,16,'#e5c993','center');
 }
 // spring ribbon
 const pts=[];
 for(let i=0;i<16;i++)pts.push(pos(i));
 g.beginPath();
 for(let z=0;z<=450;z++){
   const u=z/450*15,i=Math.min(14,Math.floor(u)),f=u-i;
   const a=pts[i],b=pts[i+1];
   const x=a.x+(b.x-a.x)*f;
   const y=a.y+(b.y-a.y)*f;
   const coil=z/450*15;
   const xx=x+Math.sin(coil*TAU)*19;
   const yy=y+Math.cos(coil*TAU)*43;
   if(z===0)g.moveTo(xx,yy);else g.lineTo(xx,yy);
 }
 g.strokeStyle='#102d31';g.lineWidth=10;g.stroke();
 g.strokeStyle='#d6b77d';g.lineWidth=5;g.stroke();
 g.strokeStyle='rgba(247,232,200,.65)';g.lineWidth=1.5;g.stroke();

 const active=MM.playing?(st.rate==='half'?Math.floor(Math.max(0,lastStep)/2)%16:mod(lastStep,16)):-1;
 for(let i=0;i<16;i++){
   const p=pts[i],q=Math.floor(i/4);
   const col=['#d96b43','#e0b35e','#8fb18a','#8eb6c3'][q];
   circle(p.x,p.y+3,i===active?25:21,'#102f34');
   circle(p.x,p.y,i===active?24:20,col,i===selected?'#f7e8c8':'#173f46',i===selected?3:2);
   text(noteName(degree(i)),p.x,p.y+6,17,'#173f46','center',true);
 }

 // end grip, shaped like a painted handle
 const ex=right()+57;
 line(right(),pos(15).y,ex,390,'#d6b77d',5);
 g.beginPath();g.moveTo(ex,292);g.bezierCurveTo(ex+48,320,ex+48,460,ex,488);g.bezierCurveTo(ex-40,450,ex-40,330,ex,292);
 g.fillStyle='#d96b43';g.fill();g.strokeStyle='#f7e8c8';g.lineWidth=2;g.stroke();
 flower(ex,390,.65,'#f7e8c8');
 text('↔',ex,333,25,'#173f46','center');text('↕',ex,459,25,'#173f46','center');

 // lower ornament and status
 scroll(55,637,1,-.55,'#d6b77d');scroll(1145,637,-1,-.55,'#d6b77d');
 text('Pull a coil up or down     ·     Move the end handle to change the sequence',600,610,21,'#f7e8c8','center',true);
 text(ML[st.sequence].toUpperCase()+'     /     179',600,646,15,'#e5c993','center');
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
