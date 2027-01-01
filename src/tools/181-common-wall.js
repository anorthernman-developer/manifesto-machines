/*META
{
 "title": "Common Wall",
 "category": "art manifesto",
 "interaction_family": "Dipping a paint roller into trays and rolling layers across a mural",
 "interaction": "Dipping a paint roller and rolling it across a mural: move the roller over the wall to paint each faceted section with a sound. The roller gradually runs dry. Dip it into one of the trays along the bottom to refill or change colour, or use bare plaster to remove paint. Horizontal and vertical strokes give long and short notes.",
 "idea": "A monumental wall is painted in overlapping layers, and every painted section contributes a voice to a shared musical work.",
 "how": "Press on the wall and drag across its sections to apply paint. Each section sounds as the roller covers it. Roll horizontally for longer notes and vertically for shorter notes. When the roller runs dry, continue your drag down into a paint tray, or start a new drag in a tray, then return to the wall. A second colour leaves the earlier colour underneath as a quieter echo. The bare plaster tray removes paint. Press Space to hear the wall read from left to right.",
 "play": "The roller turns the wall into a collective arrangement. Choosing where to refill interrupts and redirects your gesture, while overlapping coats preserve traces of earlier work. Higher sections play higher notes than lower sections.",
 "controls": "Six sample slots; fifteen-part mural with layered paint; four sound colours and bare plaster; paint consumption, layered echoes, scan direction and drums; tempo, key, scale, note length, density, reverb, delay and full-screen VJ.",
 "manifesto": {
  "name": "Manifesto of the Union of Technical Workers, Painters and Sculptors",
  "short": "Mexican muralist manifesto",
  "author": "Inspired by Mexican muralist manifesto",
  "year": "1923",
  "where": "Mexico",
  "ideas": [
   "In our words: The manifesto called for art to serve the public and to appear in monumental works accessible to ordinary people.",
   "In our words: It rejected the luxury of art made only for private privilege and favoured collective work.",
   "In our words: Murals could make walls, streets and public buildings into places shared by workers and communities."
  ],
  "quotes": [],
  "system": "The wall has fifteen sections, read from left to right in a repeating twenty-step cycle. Four paint colours correspond to the first four sample slots. Underlying paint adds delayed echoes, and slots 5 and 6 provide a shared bass and response that tie the separate sections together."
 },
 "design": {
  "name": "Czech cubist graphics",
  "short": "Czech cubist graphics",
  "era": "1910s",
  "hallmarks": [
   "Angular facets and sharply cut geometric planes",
   "Oblique, heavy display lettering",
   "Earthy ochre, brick red and teal against warm plaster",
   "Asymmetrical divisions and tightly fitted repeated triangles"
  ],
  "works": [
   "Czech cubist posters and book covers from Prague in the 1910s",
   "Designs associated with the Group of Fine Artists in Prague",
   "Czech cubist furniture, ceramics and exhibition graphics from 1911 to 1914"
  ]
 },
 "try": [
  "Load four contrasting recordings of people, tools or public places into slots 1 to 4. Dip into each tray and roll broad bands across the wall.",
  "Roll one colour over another and leave the underlying paint audible. Press A to exchange the upper and underlying layers.",
  "Load a bass sound into slot 5 and a chorus or group clap into slot 6. Use bare plaster to open gaps in the wall, then record a full cycle."
 ],
 "deep": true,
 "date": "2027-01-01",
 "bpm": 112,
 "fonts": "family=Archivo+Black&family=Barlow+Condensed",
 "kicker": "ART MANIFESTO · MEXICAN MURALIST MANIFESTO"
}
*/
/*CSS

:root{--bg:#e9dcc0;--fg:#252321;--acc:#c44f36;--bar-bg:#252321;--bar-fg:#f3e8cf;--bar-font:'Barlow Condensed',sans-serif;--head-font:'Archivo Black',serif;--learn-font:'Barlow Condensed',sans-serif;--learn-bg:#f3e8cf;--learn-fg:#252321;--deck-bg:#f3e8cf;--deck-fg:#252321}
#view{position:absolute;inset:0;overflow:hidden;background:#e9dcc0}
#cv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
#cv:active{cursor:grabbing}
#hint{width:max-content;white-space:nowrap;position:absolute;left:50%;bottom:9px;transform:translateX(-50%);max-width:96%;background:#252321;color:#f3e8cf;font:600 14px 'Barlow Condensed',sans-serif;padding:8px 16px;pointer-events:none;z-index:5;text-align:center;border:1px solid #c44f36}
#gear{position:absolute;right:14px;top:12px;z-index:21;font:700 12px 'Barlow Condensed',sans-serif;letter-spacing:.12em;background:#252321;color:#f3e8cf;border:1px solid #c44f36;padding:8px 12px;cursor:pointer}
#side{position:absolute;right:0;top:0;bottom:0;width:350px;overflow:auto;transform:translateX(105%);transition:transform .25s;z-index:20;padding:54px 16px 20px;background:#f3e8cf;color:#252321;border-left:4px solid #c44f36;font:14px 'Barlow Condensed',sans-serif}
#side.open{transform:none}
#side h3{font:700 21px 'Archivo Black',serif;margin:16px 0 8px;border-bottom:1px solid #c44f36;padding-bottom:4px}
#side .mmx-ctl{grid-template-columns:132px 1fr 42px;font-size:13px}
#side .mmx-ctl select{grid-column:2/4;min-width:0}
#side input{accent-color:#c44f36}
#reset{margin-top:16px;padding:8px 12px;background:transparent;color:inherit;border:1px solid currentColor;cursor:pointer;font:inherit}
#mm-learn-dlg h2{font-family:'Archivo Black',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:14px;bottom:auto;left:50%;right:auto}
@media(max-width:800px){#hint{white-space:normal;width:94%;font-size:12px}}
#mm-bar{font-family:'Courier New',Courier,monospace;letter-spacing:0}
#mm-bar>*{flex-shrink:0}
#mm-bar #mm-smp{flex-shrink:1;min-width:0;overflow:hidden}

#hint{border:3px solid #252321;border-radius:0;font-size:17px}
#gear{background:#252321;color:#f3e8cf;border:2px solid #252321}
#side{border-left:8px solid #c44f36}
#mm-learn-dlg h2{font-weight:400;text-transform:uppercase}

*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Common Wall: Drag across the wall to roll on paint · Dip into a tray below to refill or change sound"></canvas><div id="hint">Drag across the wall to roll on paint · Dip into a tray below to refill or change sound</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><h3>Roller and mural</h3><div id="c0"></div><h3>Time and tuning</h3><div id="c1"></div><h3>Space and level</h3><div id="c2"></div><button id="reset">Reset playing surface</button><div id="extra"></div></div>
*/
const DEF={"bpm": 112, "key": 5, "scale": "major", "density": 0.8, "dur": 0.6, "seed": 181, "hint": "Drag across the wall to roll on paint · Dip into a tray below to refill or change sound", "slots": ["Red percussion tone", "Ochre bright tone", "Green reed tone", "Blue deep tone", "Collective bass", "Shared response"], "params": {"use": 0.12, "layers": true, "direction": "down", "community": true, "drums": 0.6}, "controls": [["use", {"label": "Paint used per section", "min": 0.03, "max": 0.3, "step": 0.01}], ["layers", {"type": "check", "label": "Hear underlying paint"}], ["direction", {"type": "select", "label": "Scan direction", "options": [["down", "top to bottom"], ["up", "bottom to top"]]}], ["community", {"type": "check", "label": "Shared response"}], ["drums", {"label": "Drum level", "min": 0, "max": 1.2}]], "presets": {"Single thick coat": {"layers": false, "use": 0.06}, "Many voices": {"layers": true, "density": 1, "community": true, "tempo": 124}, "Slow public square": {"tempo": 82, "direction": "up", "scale": "dorian", "reverb": 0.65}}, "drawer": "Roller and mural", "keys": [["1 / 2 / 3 / 4", "refill with a coloured sound"], ["5", "refill with bare plaster to erase"], ["A", "exchange upper and underlying paint"], ["Left / Right", "shift the mural by one column"]], "midiHelp": "MIDI notes sound or fill the fifteen sections of the mural.", "theme": {"bg": "#e9dcc0", "fg": "#252321", "acc": "#c44f36", "bar": "#252321", "barfg": "#f3e8cf", "paper": "#f3e8cf", "ink": "#252321", "head": "'Archivo Black'", "body": "'Barlow Condensed'", "fonts": "family=Archivo+Black&family=Barlow+Condensed"}};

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


const INK=['#c44f36','#d7a331','#287d78','#334f91'];
const INKNAME=['RED','OCHRE','GREEN','BLUE'];
const TRAYS=[0,1,2,3,4].map(i=>({x:65+i*220,y:584,w:190,h:65}));
let cells,roller,strokes=[],lastStep=-1;
function vertices(){
 const v=[];
 for(let r=0;r<=3;r++){v.push([]);for(let c=0;c<=5;c++){
   const edgeX=c===0||c===5,edgeY=r===0||r===3;
   v[r].push([50+c*220+(edgeX?0:Math.sin(r*4.1+c*2.3)*35),150+r*130+(edgeY?0:Math.cos(r*2.7+c*3.1)*23)]);
 }}return v;
}
const V=vertices();
function poly(i){const r=Math.floor(i/5),c=i%5;return [V[r][c],V[r][c+1],V[r+1][c+1],V[r+1][c]];}
function centre(i){const p=poly(i);return {x:p.reduce((a,q)=>a+q[0],0)/4,y:p.reduce((a,q)=>a+q[1],0)/4};}
function init(){
 cells=Array.from({length:15},(_,i)=>({ink:[0,5,10,2,7,4,9,13].includes(i)?(i%4):-1,under:-1,cover:1,dir:0}));
 roller={x:600,y:350,ink:0,load:1,angle:0};
 strokes=[];
}
init();
function cellAt(p){for(let i=0;i<15;i++)if(inside(p,poly(i).map(q=>({x:q[0],y:q[1]}))))return i;return -1;}
function trayAt(p){for(let i=0;i<5;i++){const r=TRAYS[i];if(p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h)return i;}return -1;}
function degree(i){const r=Math.floor(i/5),c=i%5;return [4,2,0][r]+[0,1,2,4,2][c];}
function soundCell(i,t,manual=false){
 const c=cells[i];if(c.ink<0)return;
 const p=centre(i);
 const long=c.dir===0;
 note(c.ink,degree(i),t,{dur:(long?.8:.28)*st.length,gain:(manual?.55:.4)*(.45+.55*c.cover),pan:(p.x-600)/550,x:p.x,y:p.y,c:'#f3e8cf'});
 if(c.under>=0&&st.layers)note(c.under,degree(i)+2,(t??now())+beat()*.25,{dur:.3*st.length,gain:manual?.26:.18,pan:(p.x-600)/550});
}
function dip(i){
 roller.ink=i===4?4:i;roller.load=1;
 if(i<4)note(i,0,null,{dur:.5,gain:.5,x:TRAYS[i].x+95,y:615,c:INK[i]});
 else MM.noise(now(),.15,{freq:900,gain:.08,dest:N.pre});
}
function paint(i,dir,manual=true){
 const c=cells[i];
 if(roller.load<=.03){
   if(manual&&c.ink>=0)soundCell(i,null,true);
   else if(manual)MM.noise(now(),.06,{freq:600,gain:.035,dest:N.pre});
   return;
 }
 if(roller.ink===4){
   c.ink=-1;c.under=-1;c.cover=0;
   MM.noise(now(),.12,{freq:1400,gain:.08,dest:N.pre});
 }else{
   if(c.ink!==roller.ink){
      c.under=c.ink;
      c.ink=roller.ink;
   }
   c.cover=clamp(.45+roller.load*.55,.45,1);
   c.dir=dir;
   soundCell(i,null,manual);
 }
 roller.load=clamp(roller.load-st.use,0,1);
}
const T={
get:()=>({cells,roller}),
set:x=>{if(!x||!Array.isArray(x.cells))return;cells=x.cells;roller=x.roller;},
pointer(p,kind){
 if(kind==='down'){
   drag={last:p,visited:new Set(),start:p};
   roller.x=p.x;roller.y=p.y;
   const tr=trayAt(p);
   if(tr>=0){dip(tr);return;}
   const i=cellAt(p);
   if(i>=0){
      // A tap sounds the existing section; movement applies the roller.
      if(cells[i].ink>=0)soundCell(i,null,true);
      else note(roller.ink===4?4:roller.ink,degree(i),null,{dur:.35,gain:.45});
   }
   return;
 }
 if(!drag)return;
 if(kind==='move'||kind==='up'){
   const a=drag.last,d=dist(a,p);
   if(d>0){
      const n=Math.max(1,Math.ceil(d/12));
      const dx=p.x-a.x,dy=p.y-a.y;
      const dir=Math.abs(dx)>=Math.abs(dy)?0:1;
      for(let j=1;j<=n;j++){
        const q={x:a.x+dx*j/n,y:a.y+dy*j/n};
        const tr=trayAt(q);
        if(tr>=0){if(drag.tray!==tr){dip(tr);drag.tray=tr;drag.visited.clear();}continue;}
        drag.tray=-1;
        const i=cellAt(q);
        if(i>=0&&!drag.visited.has(i)){drag.visited.add(i);paint(i,dir,true);}
      }
      roller.angle=dir===0?0:Math.PI/2;
      roller.x=p.x;roller.y=p.y;
   }
   drag.last=p;
 }
 if(kind==='up')drag=null;
},
step(s,t){
 lastStep=s;
 const k=s%16,bar=Math.floor(s/16);
 if(k<10||st.tempoMode==='full'){
   // Ten eighth-note scans: alternate rows and columns across twenty steps would be slower.
 }
 const scan=s%20;
 const col=Math.floor(scan/4),sub=scan%4;
 if(sub<3){
   const row=st.direction==='up'?2-sub:sub;
   const i=row*5+col;
   if(cells[i].ink>=0&&(sub===0||R()<=st.density))soundCell(i,t,false);
 }else if(st.community&&R()<st.density){
   const filled=cells.map((c,i)=>c.ink>=0?i:-1).filter(i=>i>=0);
   if(filled.length){
      const i=filled[mod(bar+col,filled.length)];
      note(5,degree(i)-scaleSize(),t,{dur:.35*st.length,gain:.2,pan:0});
   }
 }
 if(k===0){
   const root=[0,5,3,4][bar%4];
   note(4,-2*scaleSize()+root,t,{dur:beat()*1.8*st.length,gain:.45});
   drum('kick',t,.55*st.drums);
 }
 if(k===8){drum('kick',t,.4*st.drums);note(4,-2*scaleSize()+[0,5,3,4][bar%4],t,{dur:beat()*1.4,gain:.32});}
 if(k===4||k===12)drum('snare',t,.3*st.drums);
},
key(k){
 MM.ensure();
 if(/^[1-5]$/.test(k)){dip(Number(k)-1);return true;}
 if(k==='a'){cells.forEach((c,i)=>{if(c.under>=0){const u=c.under;c.under=c.ink;c.ink=u;}});return true;}
 if(k==='arrowleft'||k==='arrowright'){const d=k==='arrowleft'?1:4;const old=clone(cells);for(let r=0;r<3;r++)for(let c=0;c<5;c++)cells[r*5+c]=old[r*5+mod(c+d,5)];return true;}
 return false;
},
midi(n,v){const i=n%15;if(cells[i].ink<0){paint(i,0,true);}else soundCell(i,null,true);},
render(){
 rect(0,0,1200,720,'#e9dcc0');
 // angular cubist masthead
 path([[0,0],[760,0],[710,132],[0,132]],'#252321');
 path([[760,0],[1200,0],[1200,132],[710,132]],'#d7a331');
 path([[760,0],[815,0],[765,132],[710,132]],'#c44f36');
 g.save();g.transform(1,0,-.08,1,8,0);text('COMMON WALL',44,94,77,'#f3e8cf','left',true);g.restore();
 text('181 / PUBLIC MURAL',835,85,23,'#252321','left',true);

 for(let i=0;i<15;i++){
   const p=poly(i),c=cells[i],m=centre(i);
   path(p,c.ink<0?'#d8c9aa':INK[c.ink],'#252321',3);
   g.save();g.beginPath();g.moveTo(p[0][0],p[0][1]);p.slice(1).forEach(q=>g.lineTo(q[0],q[1]));g.closePath();g.clip();
   path([p[0],p[1],m],c.ink<0?'rgba(255,255,255,.12)':'rgba(255,255,255,.13)');
   path([p[1],p[2],m],c.ink<0?'rgba(37,35,33,.06)':'rgba(37,35,33,.12)');
   path([p[2],p[3],m],c.ink<0?'rgba(37,35,33,.12)':'rgba(37,35,33,.2)');
   if(c.under>=0){
      for(let j=-3;j<7;j++)line(m.x-150+j*38,m.y+90,m.x-60+j*38,m.y-90,INK[c.under],7);
   }
   if(c.ink>=0){
      for(let j=0;j<7;j++){
        const yy=m.y-48+j*16;
        if(c.dir===0)line(m.x-95,yy,m.x+95,yy,'rgba(243,232,207,.13)',3);
        else line(m.x-80+j*27,m.y-80,m.x-80+j*27,m.y+80,'rgba(243,232,207,.16)',3);
      }
   }
   g.restore();
   path(p,null,'#252321',3);
 }
 // monumental collective figures drawn over the faceted wall
 g.save();g.globalAlpha=.82;
 function figure(x,y,s,flip=1){
   g.save();g.translate(x,y);g.scale(s*flip,s);
   path([[-18,-142],[-4,-157],[17,-150],[25,-130],[12,-112],[-12,-115]],null,'#f3e8cf',5);
   path([[-35,-102],[24,-105],[43,-20],[22,0],[30,100],[-2,100],[-8,20],[-24,100],[-52,100],[-30,-15]],null,'#f3e8cf',5);
   path([[-35,-102],[-80,-130],[-112,-174]],null,'#f3e8cf',6);
   path([[24,-105],[76,-126],[116,-166]],null,'#f3e8cf',6);
   g.restore();
 }
 figure(255,414,1.05,1);figure(600,405,1.3,-1);figure(944,414,1.05,1);
 // sun motif
 g.beginPath();g.arc(600,225,48,Math.PI,TAU);g.lineTo(648,225);g.closePath();g.strokeStyle='#f3e8cf';g.lineWidth=5;g.stroke();
 g.restore();

 for(let i=0;i<15;i++){
   const m=centre(i),c=cells[i];
   if(c.ink>=0){circle(m.x,m.y+30,16,'#252321');text(noteName(degree(i)),m.x,m.y+36,17,'#f3e8cf','center');}
 }
 if(MM.playing){
   const col=Math.floor((Math.max(0,lastStep)%20)/4);
   g.strokeStyle='#f3e8cf';g.lineWidth=4;
   for(let r=0;r<3;r++)path(poly(r*5+col),null,'#f3e8cf',3);
 }

 // paint trays
 for(let i=0;i<5;i++){
   const r=TRAYS[i],c=i<4?INK[i]:'#d8c9aa';
   path([[r.x,r.y],[r.x+r.w,r.y],[r.x+r.w-12,r.y+r.h],[r.x+12,r.y+r.h]],c,'#252321',3);
   line(r.x+10,r.y+10,r.x+r.w-10,r.y+10,'rgba(37,35,33,.35)',3);
   text((i+1)+'  '+(i<4?INKNAME[i]:'ERASE'),r.x+r.w/2,r.y+43,22,i===1||i===4?'#252321':'#f3e8cf','center',false);
   if(roller.ink===i)path([[r.x+r.w/2-12,r.y-13],[r.x+r.w/2+12,r.y-13],[r.x+r.w/2,r.y-1]],'#252321');
 }
 text('DIP TO REFILL',550,566,17,'#252321');
 text(roller.load<=.03?'ROLLER DRY: DIP INTO A TRAY':'ROLLER PAINT',850,568,16,'#252321');
 rect(1000,556,150,12,'#d8c9aa');g.strokeStyle='#252321';g.lineWidth=1;g.strokeRect(1000,556,150,12);
 rect(1000,556,150*roller.load,12,roller.ink<4?INK[roller.ink]:'#777');

 if(drag){
   g.save();g.translate(roller.x,roller.y);g.rotate(roller.angle);
   rect(-39,-15,78,30,roller.ink<4?INK[roller.ink]:'#d8c9aa');
   g.strokeStyle='#252321';g.lineWidth=3;g.strokeRect(-39,-15,78,30);
   g.beginPath();g.moveTo(39,0);g.lineTo(51,0);g.lineTo(51,30);g.lineTo(0,30);g.lineTo(0,48);g.stroke();
   rect(-6,45,12,30,'#252321');g.restore();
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
