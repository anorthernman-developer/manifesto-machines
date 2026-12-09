/*META
{"title": "Faceted Viewpoints", "deep": true, "category": "art manifesto", "date": "2026-12-09", "interaction": "Spinning a faceted solid: a generated gem-like object of flat triangular planes sits in the middle of a pochoir plate. Drag it to spin it, like a trackball (drag sideways to turn it left or right, up or down to tip it). Each facet is one viewpoint and plays a slot when it turns to face you; several facets visible at once sound together, which is simultaneous viewpoints. The pitch of each facet follows its tilt. When PLAY is on the solid turns slowly by itself; a flick sends it spinning with inertia", "interaction_family": "Spinning a faceted solid (trackball)", "kicker": "ART MANIFESTO · CUBISM, 1912: ONE OBJECT FROM SEVERAL VIEWPOINTS AT ONCE", "bpm": 90, "idea": "In 1912 a book on Cubism argued that a painting need not show an object from one fixed viewpoint. In our words, the painter can walk around the object, remember it from several sides and bring those sides together on one canvas, breaking the object into facets and planes, so the picture is a construction rather than a single view. Faceted Viewpoints turns this into a way of playing: a generated faceted solid sits in the middle; drag to spin it like a trackball, and each facet is one viewpoint and one slot. When a facet turns to face you it plays, and several facets visible at once sound together.", "controls": "8 slots (seven facet voices, a facet click); number of facets (an octahedron, an icosahedron or a subdivided icosahedron), facing threshold, retrigger while facing (PLAY), auto-turn speed, inertia, tempo, key and scale, pitch range of the tilt; levels; a full-screen pochoir VJ view.", "how": "A faceted solid of flat triangular planes sits in the middle of the plate. Press on it and drag to spin it like a trackball: drag sideways to turn it left or right, drag up or down to tip it. Each facet is one viewpoint and uses one of the facet slots (slots 1 to 7, in turn). When a facet turns to face you (its normal points towards you past the facing threshold) it plays; several facets facing you at once sound together, simultaneous viewpoints. The pitch of a facet follows its tilt: higher on the screen, higher in the key. Flick and let go and the solid keeps spinning with inertia. PLAY (Space) turns the solid slowly by itself and, if RETRIGGER is on, repeats the facing facets on the beat. 1 to 7 play a facet voice, N makes a new solid. Settings (G) hold the facets, threshold, auto-turn and key; the deck (D) holds your sounds with the S and E trim handles; F is full screen.", "play": "Spinning a faceted object is a way of choosing viewpoints with one gesture. A small turn brings a new facet to the front and a new sound; a big spin tumbles through many viewpoints quickly, and several facets can face you together, like the simultaneous views in a Cubist picture. Because the pitch follows the tilt, tipping the solid up and down plays a melody while turning it sideways changes which voices you hear.", "fonts": "family=Italiana&family=Jost:ital,wght@0,300;0,400;0,500;1,300", "try": ["Record seven short sounds of your own, one per facet voice (a plucked string, a tapped mug, a sung note, a bottle, a bell, a clap, a wooden knock), and load them into slots 1 to 7. Trim each with S and E. Every facet that turns to face you now plays one of your sounds as a viewpoint.", "Load one sustained chord or voice into all seven facet slots, but set a different pitch on each slot in the deck: spinning the solid builds chords from different viewpoints of the same sound.", "Load a dry click or a fingernail tap into slot 8, the facet click, and spin quickly: every facet that comes into view clicks, like the edges of the planes turning."], "manifesto": {"name": "Cubism (the 1912 book Du Cubisme): one object shown from several viewpoints at the same time, broken into facets and planes", "short": "Cubism: simultaneous viewpoints", "author": "Inspired by the 1912 book Du Cubisme by Albert Gleizes and Jean Metzinger, and by the Cubist practice of showing an object from several viewpoints at once", "year": "1912 (the book); Cubism from about 1907", "where": "Paris", "ideas": ["In our words: traditional perspective shows an object from one fixed point, as if the viewer never moved; Cubism gives this up.", "In our words: the painter can move around the object and bring together views from several sides, above and below, so that one picture holds many viewpoints at the same time.", "In our words: to do this the object is broken into facets and planes, flat faces that tilt in different directions, and these are reassembled as a construction.", "In our words: the picture is therefore not a copy of a single view but a new object built from knowledge of the thing, from memory and from many observations.", "In our words: colour, line and form are treated freely to serve this construction, rather than to imitate light and shadow."], "quotes": [], "system": "The solid is a convex polyhedron generated by the program: an octahedron (8 faces), an icosahedron (20 faces) or a subdivided icosahedron (80 faces), with its vertices pushed in and out a little by a seed (N) so no two solids are alike. It is turned by a rotation matrix. Dragging on the solid rotates it around an axis perpendicular to the drag, like a trackball; on release the spin continues with inertia set by INERTIA. Each face has an outward normal; after rotation, the normal's z component (towards the viewer) decides whether the facet faces you: it faces you when z is above the FACING THRESHOLD. When a facet changes from not facing to facing, it plays its slot (facet k uses slot k mod 7) with a pitch from its TILT: the vertical direction of its normal on screen is mapped to scale degrees in the key and scale over the PITCH RANGE, plus a facet click (slot 8). Facets facing at the same time overlap and sound together. With PLAY on, the solid turns slowly at AUTO-TURN SPEED, and if RETRIGGER is on, every facing facet is replayed on each beat, louder the more directly it faces you. Hidden back faces are not drawn.", "dubious": "Cubist painters built their simultaneous views on a flat canvas; the tool uses a rotating solid as a way of playing viewpoints, not as a reconstruction of any painting."}, "design": {"name": "Pochoir: hand-stencilled colour plates in luxury art books, with flat unmodulated colour, slight offset between colours and generous margins", "short": "Pochoir", "who": "Stencil colourists and publishers of luxury illustrated books in Paris", "era": "Early 20th century, especially the 1910s to 1930s", "hallmarks": ["Flat, unmodulated areas of colour applied through hand-cut stencils, with crisp edges and no gradients; here every facet is a flat colour.", "Slight misregistration: each colour is stencilled separately, so colours can sit a little off from their outlines; here each facet's colour is offset slightly from its black outline.", "Generous margins of plain paper around the plate, with fine caption type in a thin elegant face beneath, often with a plate number; here the solid sits in a wide margin with a fine caption."], "works": ["Search library special collections for pochoir fashion and art plates of the 1910s and 1920s", "Look up the pochoir stencil process and why colours are slightly offset", "Search museum collections for Cubist paintings and books of 1912 that discuss simultaneous viewpoints"]}}
*/
/*CSS
:root{--bg:#f3ecdc;--fg:#1e1b18;--acc:#d4553b;--bar-bg:#1e1b18;--bar-fg:#f3ecdc;--bar-font:'Jost',sans-serif;--learn-font:'Jost',sans-serif;--learn-bg:#f8f3e7;--deck-bg:#f8f3e7}
#view{position:absolute;inset:0;overflow:hidden;background:#e9e0cc}#cv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
#hint{position:absolute;left:50%;top:14px;transform:translateX(-50%);background:#f8f3e7;color:#1e1b18;font:400 17px 'Italiana',serif;letter-spacing:.02em;padding:6px 20px;border:1px solid #1e1b18;pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear{position:absolute;left:14px;top:14px;z-index:21;font:500 12px 'Jost',sans-serif;letter-spacing:.18em;background:#f8f3e7;color:#1e1b18;border:1px solid #1e1b18;padding:5px 12px;cursor:pointer}
#side{position:absolute;left:0;top:0;bottom:0;width:320px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:50px 16px 16px;background:#f8f3e7;border-right:1px solid #1e1b18;font:400 14px 'Jost',sans-serif;color:#1e1b18}#side.open{transform:none}
#side h3{font:400 20px 'Italiana',serif;color:#d4553b;margin:14px 0 4px;border-bottom:1px solid #1e1b18}
#side .mmx-ctl{grid-template-columns:120px 1fr 44px;font:400 13px 'Jost'}#side .mmx-ctl select{grid-column:2/4;min-width:0}
#side .bt{display:flex;gap:4px;flex-wrap:wrap;margin:6px 0}#side .bt button{font:500 11px 'Jost';letter-spacing:.12em;border:1px solid #1e1b18;background:#efe6d2;color:#1e1b18;padding:4px 9px;cursor:pointer}#side .bt button:hover{background:#d4553b;color:#fff}
#mm-learn-dlg h2{font:400 34px/1.1 'Italiana',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Faceted Viewpoints: a faceted solid on a pochoir plate; drag to spin it and each facet that turns to face you plays"></canvas>
<div id="hint">Drag to spin the faceted object: each face that turns to you is a viewpoint</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><div class="bt"><button id="b-n">N · NEW SOLID</button></div>
<h3>The facets</h3><div id="c0"></div><h3>Spinning</h3><div id="c1"></div><h3>Key and tilt</h3><div id="c2"></div><h3>Levels</h3><div id="c3"></div></div>
*/
const TAU=Math.PI*2,R=Math.random,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const st=MMX.bind({solid:'icosa',thr:0.45,retrig:true,auto:0.25,inertia:0.6,tempo:90,key:0,scale:'lydian',range:7,facets:0.9,click:0.3,pulse:0.25,lv:0.95,seed:1912});
const PO=['#d4553b','#2f6f8f','#e0b23c','#3f7d5a','#7b4b8a','#e8dcc0','#c96b4a','#1e3a5f'];
let N={},cv,G=null,touched=false,verts=[],faces=[],Rm=null,spin={ax:[0,1,0],w:0},drag=null,facing=[],glow=[],plays=0,views=0,level=0,lastFrame=0,solidKey='';
function side(on){const s=MM.$('#side');s.classList.toggle('open',on??!s.classList.contains('open'));}
function touch(){if(!touched){touched=true;MM.$('#hint').classList.add('gone');}}
function semis(d){return MM.deg(d,st.scale,st.key)-(st.key>5?12:0);}
/* ---------- matrices ---------- */
const I3=()=>[[1,0,0],[0,1,0],[0,0,1]];
function mm(a,b){const o=[[0,0,0],[0,0,0],[0,0,0]];for(let i=0;i<3;i++)for(let j=0;j<3;j++)o[i][j]=a[i][0]*b[0][j]+a[i][1]*b[1][j]+a[i][2]*b[2][j];return o;}
function mv(m,v){return [m[0][0]*v[0]+m[0][1]*v[1]+m[0][2]*v[2],m[1][0]*v[0]+m[1][1]*v[1]+m[1][2]*v[2],m[2][0]*v[0]+m[2][1]*v[1]+m[2][2]*v[2]];}
function rotAxis(ax,ang){let [x,y,z]=ax;const l=Math.hypot(x,y,z)||1;x/=l;y/=l;z/=l;const c=Math.cos(ang),s=Math.sin(ang),t=1-c;return [[t*x*x+c,t*x*y-s*z,t*x*z+s*y],[t*x*y+s*z,t*y*y+c,t*y*z-s*x],[t*x*z-s*y,t*y*z+s*x,t*z*z+c]];}
/* ---------- solids ---------- */
function icosa(){const t=(1+Math.sqrt(5))/2,v=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]];
  const f=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];return {v,f};}
function octa(){return {v:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],f:[[0,2,4],[2,1,4],[1,3,4],[3,0,4],[2,0,5],[1,2,5],[3,1,5],[0,3,5]]};}
function subdivide(S){const v=S.v.map(p=>p.slice()),f=[],mid=new Map();const norm=p=>{const l=Math.hypot(...p);return p.map(x=>x/l);};
  const m=(a,b)=>{const k=Math.min(a,b)+'_'+Math.max(a,b);if(mid.has(k))return mid.get(k);const p=norm([(v[a][0]+v[b][0])/2,(v[a][1]+v[b][1])/2,(v[a][2]+v[b][2])/2]);v.push(p);mid.set(k,v.length-1);return v.length-1;};
  for(const [a,b,c] of S.f){const ab=m(a,b),bc=m(b,c),ca=m(c,a);f.push([a,ab,ca],[b,bc,ab],[c,ca,bc],[ab,bc,ca]);}return {v:v.map(norm),f};}
function makeSolid(){let S=st.solid==='octa'?octa():icosa();if(st.solid==='geo')S=subdivide(S);const r=MM.rng(st.seed);
  verts=S.v.map(p=>{const n=p.slice(),l=Math.hypot(...n),k=0.86+r()*0.26;return n.map(x=>x/l*k);});
  faces=S.f.map((f,i)=>{const [a,b,c]=f.map(j=>verts[j]);const cx=(a[0]+b[0]+c[0])/3,cy=(a[1]+b[1]+c[1])/3,cz=(a[2]+b[2]+c[2])/3;
    let n=[(b[1]-a[1])*(c[2]-a[2])-(b[2]-a[2])*(c[1]-a[1]),(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]),(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])];if(n[0]*cx+n[1]*cy+n[2]*cz<0)n=n.map(x=>-x);const l=Math.hypot(...n)||1;
    return {idx:f,n:n.map(x=>x/l),slot:i%7,col:PO[i%PO.length]};});
  facing=faces.map(()=>false);glow=faces.map(()=>0);solidKey=st.solid+':'+st.seed;}
/* ---------- sound ---------- */
function tiltDeg(n){const up=-n[1];return Math.round((up+1)/2*(+st.range-1));}
function facetSound(k,g,t){const f=faces[k],n=mv(Rm,f.n),tt=t??MM.now+0.005;MMX.fire(f.slot,tt,{semis:semis(tiltDeg(n)),gain:st.facets*st.lv*g,maxDur:0.9,pan:clamp(n[0],-1,1)*0.7,dest:N.mix,rev:0.25});
  if(st.click>0)MMX.fire(7,tt,{gain:st.click*st.lv*g*0.6,maxDur:0.08,rate:0.9+k%5*0.08,dest:N.mix});plays++;glow[k]=1;}
function checkFacing(audible=true){let cnt=0;faces.forEach((f,k)=>{const n=mv(Rm,f.n),is=n[2]>+st.thr;if(is&&!facing[k]&&audible)facetSound(k,clamp(0.5+n[2]*0.6,0.5,1.1));facing[k]=is;if(is)cnt++;});views=cnt;}
/* ---------- pointer trackball ---------- */
function hit(x,y,ph){if(!G)return;const now=performance.now()/1000;
  if(ph==='down'){touch();drag={x,y,t:now,vx:0,vy:0,moved:0};spin.w=0;return;}
  if(!drag)return;
  if(ph==='move'){const dx=x-drag.x,dy=y-drag.y;drag.moved+=Math.hypot(dx,dy);const dt=Math.max(0.008,now-drag.t);const ang=Math.hypot(dx,dy)/G.rad*1.6;
    if(ang>0){const ax=[-dy,dx,0];Rm=mm(rotAxis(ax,ang),Rm);checkFacing(true);drag.vx=dx/dt;drag.vy=dy/dt;}
    drag.x=x;drag.y=y;drag.t=now;return;}
  if(ph==='up'){const sp=Math.hypot(drag.vx,drag.vy);if(sp>80){spin={ax:[-drag.vy,drag.vx,0],w:Math.min(8,sp/G.rad*1.6)};}drag=null;}}
/* ---------- transport ---------- */
function step(i,t,sd){if(i%4===0&&st.pulse>0)MMX.fire(7,t,{gain:st.pulse*st.lv*0.25,maxDur:0.05,rate:i%16===0?0.7:1.1,dest:N.mix});
  if(st.retrig&&i%4===0){faces.forEach((f,k)=>{if(facing[k])facetSound(k,clamp(0.35+mv(Rm,f.n)[2]*0.5,0.35,0.9),t);});}}
/* ---------- drawing ---------- */
function geom(){const W=cv.w,H=cv.h,mx=W*0.12,my=H*0.1;return{W,H,px:mx,py:my,pw:W-2*mx,ph:H-2*my,cx:W/2,cy:H*0.48,rad:Math.min(W,H)*0.3};}
function draw(ts){cv.fit();G=geom();if(!Rm){Rm=mm(rotAxis([1,0,0],-0.35),rotAxis([0,1,0],0.5));}if(solidKey!==st.solid+':'+st.seed||!faces.length)makeSolid();const g=cv.g,{W,H,px,py,pw,ph,cx,cy,rad}=G,vj=MMX.vjOn,lv=MMX.level();level+=(lv.rms-level)*0.25;const now=performance.now()/1000,dt=Math.min(0.1,lastFrame?now-lastFrame:0.016);lastFrame=now;
  // auto turn and inertia
  if(!drag){if(spin.w>0.01){Rm=mm(rotAxis(spin.ax,spin.w*dt),Rm);spin.w*=Math.pow(1-0.9*st.inertia,dt*2)*Math.pow(0.35,dt);checkFacing(true);}
    else if(MM.playing&&st.auto>0){Rm=mm(rotAxis([0.25,1,0.1],st.auto*dt),Rm);checkFacing(true);}}
  glow=glow.map(v=>v*0.93);
  // paper and plate
  g.fillStyle=vj?'#141210':'#e9e0cc';g.fillRect(0,0,W,H);
  g.fillStyle=vj?'#1d1a17':'#f6f0e2';g.fillRect(px,py,pw,ph);g.strokeStyle=vj?'#6a6050':'#1e1b18';g.lineWidth=1;g.strokeRect(px,py,pw,ph);
  // background pochoir shapes: flat offset blocks
  const blocks=[[0.08,0.12,0.16,0.2,'#2f6f8f'],[0.78,0.62,0.14,0.22,'#e0b23c'],[0.1,0.7,0.12,0.12,'#d4553b'],[0.82,0.1,0.1,0.14,'#3f7d5a']];
  blocks.forEach(([x,y,w,h,c])=>{g.fillStyle=c;g.globalAlpha=vj?0.35:0.55;g.fillRect(px+x*pw+4,py+y*ph+3,w*pw,h*ph);g.globalAlpha=1;g.strokeStyle=vj?'#8a7f6a':'#1e1b18';g.strokeRect(px+x*pw,py+y*ph,w*pw,h*ph);});
  // solid
  const P=verts.map(v=>mv(Rm,v));const light=[0.4,-0.6,0.7];const ll=Math.hypot(...light);
  const drawn=faces.map((f,k)=>{const n=mv(Rm,f.n);const z=f.idx.reduce((s,j)=>s+P[j][2],0)/3;return {f,k,n,z};}).filter(o=>o.n[2]>-0.05).sort((a,b)=>a.z-b.z);
  const proj=p=>[cx+p[0]*rad,cy-p[1]*rad];
  drawn.forEach(o=>{const pts=o.f.idx.map(j=>proj(P[j]));const shade=clamp((o.n[0]*light[0]+o.n[1]*light[1]+o.n[2]*light[2])/ll,0,1);
    // pochoir offset colour
    g.fillStyle=o.f.col;g.globalAlpha=vj?0.8:0.92;g.beginPath();pts.forEach(([x,y],j)=>j?g.lineTo(x+5,y+4):g.moveTo(x+5,y+4));g.closePath();g.fill();g.globalAlpha=1;
    g.fillStyle=vj?'#26221e':'#f6f0e2';g.beginPath();pts.forEach(([x,y],j)=>j?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();
    g.fillStyle=o.f.col;g.globalAlpha=0.55+shade*0.4+(glow[o.k]*0.3);g.beginPath();pts.forEach(([x,y],j)=>j?g.lineTo(x+2,y+1.5):g.moveTo(x+2,y+1.5));g.closePath();g.fill();g.globalAlpha=1;
    if(facing[o.k]){g.save();if(vj){g.shadowColor=o.f.col;g.shadowBlur=20+level*60;}g.strokeStyle=vj?'#f6f0e2':'#1e1b18';g.lineWidth=2.2+glow[o.k]*2;g.beginPath();pts.forEach(([x,y],j)=>j?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.stroke();g.restore();}
    else{g.strokeStyle=vj?'rgba(246,240,226,.5)':'rgba(30,27,24,.7)';g.lineWidth=1;g.beginPath();pts.forEach(([x,y],j)=>j?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.stroke();}
    if(!vj&&facing[o.k]){const mx=(pts[0][0]+pts[1][0]+pts[2][0])/3,my=(pts[0][1]+pts[1][1]+pts[2][1])/3;g.fillStyle='#1e1b18';g.font=`500 ${Math.min(12,rad*0.07)}px Jost`;g.textAlign='center';g.fillText(`${o.f.slot+1} · ${NM[((semis(tiltDeg(o.n))%12)+12)%12]}`,mx,my+4);}
  });
  // captions
  if(!vj){g.fillStyle='#1e1b18';g.textAlign='center';g.font=`400 ${Math.min(40,W*0.032)}px Italiana`;g.fillText('Faceted Viewpoints',W/2,py+ph-46);
    g.font=`300 ${Math.min(14,W*0.011)}px Jost`;g.fillText(`Plate 141  ·  ${faces.length} facets, ${views} facing you  ·  ${NM[st.key]} ${st.scale}  ·  ${Math.round(MM.bpm)} bpm  ·  viewpoints sounded: ${plays}`,W/2,py+ph-22);
    g.font=`300 11px Jost`;g.textAlign='left';g.fillText('POCHOIR',px+14,py+22);}
  if(vj){g.fillStyle=`rgba(246,240,226,${0.35+level*0.6})`;g.font=`400 ${W*0.07}px Italiana`;g.textAlign='center';g.fillText('Faceted Viewpoints',W/2,H*0.95);}
  g.textAlign='left';}
const mk=(len,fn)=>{const c=MM.ctx,sr=c.sampleRate,b=c.createBuffer(1,(sr*len)|0,sr),d=b.getChannelData(0);let pk=0;for(let i=0;i<d.length;i++){const v=fn(i/sr,i);d[i]=Number.isFinite(v)?v:0;pk=Math.max(pk,Math.abs(d[i]));}for(let i=0;i<d.length;i++)d[i]*=0.8/(pk||1);return b;};
const E4=329.63;
const FBS={
  pluck:()=>mk(1.2,t=>[1,2,3,4,5].reduce((s,h)=>s+Math.sin(TAU*E4*h*t)*Math.exp(-t*(2.5+h*2))/h,0)*Math.min(1,t*1500)),
  marimba:()=>mk(1,t=>(Math.sin(TAU*E4*t)+0.3*Math.sin(TAU*E4*4*t)*Math.exp(-t*12))*Math.exp(-t*4)*Math.min(1,t*800)),
  reed:()=>mk(1.6,t=>{let s=0;for(let h=1;h<12;h++)s+=Math.sin(TAU*E4*h*t*(1+0.002*h))*(h%2?1:0.3)/h;return s*Math.min(1,t*25)*Math.exp(-t*1.2);}),
  bell:()=>mk(2,t=>(Math.sin(TAU*E4*2*t)+0.5*Math.sin(TAU*E4*2*2.76*t)*Math.exp(-t*3)+0.25*Math.sin(TAU*E4*2*5.4*t)*Math.exp(-t*5))*Math.exp(-t*1.6)*Math.min(1,t*1000)),
  voice:()=>{let ph=0;const sr=MM.ctx.sampleRate;return mk(1.6,t=>{const f0=E4*(1+0.008*Math.sin(TAU*5*t));ph+=TAU*f0/sr;let v=0;for(let h=1;h<20;h++){const f=h*f0;v+=(Math.exp(-(((f-500)/120)**2))+0.5*Math.exp(-(((f-1700)/250)**2)))*Math.sin(h*ph);}return v*Math.min(1,t*20)*Math.exp(-t*1.3);});},
  glass:()=>mk(1.5,t=>(Math.sin(TAU*E4*3*t)+0.2*Math.sin(TAU*E4*3*2.32*t))*Math.exp(-t*2.2)*Math.min(1,t*600)),
  bass:()=>mk(1.2,t=>(Math.sin(TAU*E4/2*t)+0.3*Math.sin(TAU*E4*t))*Math.exp(-t*2.5)*Math.min(1,t*200)),
  tick:()=>mk(0.06,t=>(R()*2-1)*Math.exp(-t*120))};
const cfg={bpm:90,div:4,step,draw,start:()=>{},stop:()=>{},onSamples:list=>{MMX.assign(list);},
  key:e=>{if(MMX.key(e))return;const k=e.key.toLowerCase();if(k==='g')side();else if(k==='n'){st.seed=(R()*1e6)|0;makeSolid();MM.toast('New solid');}else if(e.key==='ArrowLeft'){touch();Rm=mm(rotAxis([0,-1,0],0.2),Rm);checkFacing(true);}else if(e.key==='ArrowRight'){touch();Rm=mm(rotAxis([0,1,0],0.2),Rm);checkFacing(true);}else if(e.key==='ArrowUp'){touch();Rm=mm(rotAxis([-1,0,0],0.2),Rm);checkFacing(true);}else if(e.key==='ArrowDown'){touch();Rm=mm(rotAxis([1,0,0],0.2),Rm);checkFacing(true);}else if(/^[1-7]$/.test(k)){touch();const s=+k-1;const idx=faces.findIndex(f=>f.slot===s);if(idx>=0)facetSound(idx,1);}},
  setup(){MM.ensure();const c=MM.ctx;N.mix=c.createGain();N.mix.connect(MM.out);Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());cv=MM.canvas('#cv');G=geom();makeSolid();Rm=mm(rotAxis([1,0,0],-0.35),rotAxis([0,1,0],0.5));checkFacing(false);
    MMX.init({state:st,slots:[['Facet voice 1 (pluck)','pluck'],['Facet voice 2 (marimba)','marimba'],['Facet voice 3 (reed)','reed'],['Facet voice 4 (bell)','bell'],['Facet voice 5 (voice)','voice'],['Facet voice 6 (glass)','glass'],['Facet voice 7 (bass)','bass'],['Facet click','tick']].map(([label,kind],i)=>({label,kind,rv:[0.25,0.2,0.3,0.4,0.3,0.4,0.1,0.05][i],gain:[0.8,0.85,0.75,0.7,0.8,0.7,0.85,0.6][i]})),
      onSlot:i=>{MMX.fire(i,MM.now+0.02,{maxDur:1.2,dest:N.mix});},onTrim:()=>{},onPreset:()=>{makeSolid();},
      factory:fac(),extra:{get:()=>({seed:st.seed,R:Rm.map(r=>r.map(v=>+v.toFixed(4)))}),set:x=>{if(!x)return;if(x.seed){st.seed=x.seed;makeSolid();}if(Array.isArray(x.R)&&x.R.length===3){Rm=x.R;checkFacing(false);}}},
      keys:[['drag the solid','spin it like a trackball: facets turning to face you play'],['flick and let go','the solid keeps spinning with inertia'],['arrow keys','turn and tip the solid'],['1 to 7','play a facet voice'],['N','new solid'],['G','settings drawer'],['F','pochoir VJ view']],
      midiHelp:'Notes spin the solid: the note sets the direction (around the circle of twelve) and the velocity the amount. CC 1 sets the auto-turn speed.',
      midi:(n,v,on)=>{if(!on)return;touch();const a=n%12/12*TAU;Rm=mm(rotAxis([Math.cos(a),Math.sin(a),0],0.15+v*0.6),Rm);checkFacing(true);}});
    MMX.vj('#view');const C=[0,1,2,3].map(k=>MM.$('#c'+k));
    MMX.ctl(C[0],'solid',{type:'select',label:'Solid',options:[['octa','octahedron (8 facets)'],['icosa','icosahedron (20 facets)'],['geo','subdivided (80 facets)']],on:()=>makeSolid()});
    MMX.ctl(C[0],'thr',{label:'Facing threshold',min:0.1,max:0.9});MMX.ctl(C[0],'retrig',{type:'check',label:'PLAY repeats facing facets'});
    MMX.ctl(C[1],'auto',{label:'Auto-turn speed',min:0,max:1.5,cc:1});MMX.ctl(C[1],'inertia',{label:'Inertia (0 = long spin)',min:0,max:1});
    MMX.ctl(C[2],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});MMX.ctl(C[2],'scale',{type:'select',label:'Scale',options:[['lydian','lydian'],['major','major'],['minor','minor'],['dorian','dorian'],['penta','major pentatonic'],['whole','whole tone']]});
    MMX.ctl(C[2],'range',{label:'Pitch range of the tilt',min:3,max:15,step:1});MMX.ctl(C[2],'tempo',{label:'Tempo',min:40,max:160,step:1,on:v=>MM.bpm=v});
    [['facets','Facet voices'],['click','Facet click'],['pulse','Pulse'],['lv','Level']].forEach(([k,l])=>MMX.ctl(C[3],k,{label:l,min:0,max:1.5}));
    MM.drag(MM.$('#cv'),hit);MM.$('#gear').onclick=()=>side();MM.$('#b-n').onclick=()=>{st.seed=(R()*1e6)|0;makeSolid();MM.toast('New solid');};
  }};
function fac(){const b0=JSON.parse(JSON.stringify(st)),P0=o=>({full:{params:Object.assign({},b0,o),extra:{seed:o.seed||b0.seed}}});
  return{'Icosahedron in lydian (default)':{},'Eight viewpoints (octahedron)':P0({solid:'octa',thr:0.3,seed:8}),'Eighty facets, fine grain':P0({solid:'geo',thr:0.6,auto:0.4,seed:80}),'Long spin, Dorian':P0({inertia:0.1,scale:'dorian',key:2}),'Still solid, played by hand':P0({auto:0,retrig:false,seed:55})};}
MM.init(cfg);
