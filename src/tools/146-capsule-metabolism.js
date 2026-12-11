/*META
{"title": "Capsule Metabolism", "deep": true, "category": "art manifesto", "date": "2026-12-11", "interaction": "Plugging capsules onto a spine (stacking modular blocks): an axonometric spine tower stands in the middle of an exploded-view technical drawing, with eight sockets up its sides and a tray of eight capsule blocks at the bottom. Drag a capsule from the tray and plug it into a socket: it clicks in and starts playing its loop (each capsule is one sample slot, and the capsules have different loop lengths so they drift against each other). Drag a plugged capsule off the spine to unplug it: it stops and falls back into the tray. Capsules age: each has a lifespan and slowly slides out and detaches by itself while PLAY runs the clock, but the spine stays. Height on the spine sets the pitch register or the filter brightness, and the side (left or right) sets the pan. Number keys 1 to 8 plug or unplug capsules.", "interaction_family": "Plugging capsules onto a spine", "kicker": "ART MANIFESTO · THE METABOLIST MANIFESTO (1960): CITIES AS LIVING ORGANISMS", "bpm": 100, "idea": "The Metabolist Manifesto (Metabolism: The Proposals for New Urbanism, Tokyo, 1960) described cities and buildings as living organisms that grow, change and renew themselves through metabolism. A permanent core or spine carries replaceable capsule units that are plugged in, age and are replaced. Capsule Metabolism turns this into an instrument: the spine is a silent, permanent core, and each capsule you plug into it adds a loop. Capsules age and drop off, new ones are plugged in, and the music renews itself while the core stays.", "controls": "9 slots (eight capsule loops and a plug click); loop length in beats for each capsule (0.5 to 16) and whether loops are fitted to the tempo; capsule lifespan in seconds, ageing on or off, age only while PLAY runs, automatic replacement of aged capsules; height on the spine changes pitch register, filter brightness, both or nothing, and the pitch rise from bottom to top; tempo, key and scale; levels; a full-screen exploded-view VJ mode.", "how": "An axonometric spine tower stands in the middle of an exploded-view technical drawing, with four levels of sockets on its left and right sides, and a tray of eight capsule blocks sits at the bottom. Drag a capsule from the tray onto a socket: it clicks in and starts playing its loop. Each capsule is one sample slot, and each has its own loop length in beats (defaults 4, 3, 2, 6, 8, 5, 3 and 7), so the loops drift in and out of phase. Drag a plugged capsule off the spine to unplug it (or click it): it stops and falls back into the tray. Drag a plugged capsule to another socket to move it. Capsules age: while PLAY runs (or always, if you choose), each plugged capsule's age ring fills, it slowly slides out along its assembly axis and, when its lifespan is over, it detaches and falls into the tray; the spine stays. Higher sockets raise the pitch register or open the filter, and left sockets pan left while right sockets pan right. Number keys 1 to 8 plug or unplug capsules, U unplugs all, A turns ageing on or off.", "play": "Plugging capsules onto a spine makes arranging physical and temporary: you build the music by attaching parts to a core, and metabolism takes them away again. Because each capsule loops at its own length, a tower of a few capsules becomes a slowly shifting texture that never quite repeats. Let ageing run and the arrangement keeps renewing itself; turn it off and the tower holds whatever you build.", "fonts": "family=IBM+Plex+Sans:wght@400;500;600", "try": ["Load eight short loops of your own, such as field recordings, voice phrases or drum loops, into slots 1 to 8, one per capsule, and trim each with the S and E handles. Plug them in at different heights: your sounds become capsule units stacked on the spine, panned left or right by side.", "Load one long sustained sound, a pad or a choir, into several capsules and give them loop lengths of 3, 5 and 7 beats. Plug them into different levels: the same sound returns at different registers and drifts against itself.", "Load a rhythmic loop into capsule 8 and set ageing to a short lifespan with automatic replacement: your rhythm keeps being replaced by other capsules as they age and fall, a city of sounds renewing itself."], "manifesto": {"name": "The Metabolist Manifesto (Metabolism: The Proposals for New Urbanism, Tokyo, 1960): cities and buildings as living organisms that grow, change and renew themselves, with a permanent core carrying replaceable capsule units", "short": "Metabolist Manifesto (1960)", "author": "Inspired by the Metabolist group and its manifesto of 1960", "year": "1960", "where": "Tokyo, Japan", "ideas": ["In our words: cities and buildings can be thought of as living organisms that grow, change and renew themselves, rather than as fixed, finished objects.", "In our words: a permanent core or spine, such as a tower carrying lifts and services, holds replaceable units that are plugged in.", "In our words: the replaceable units, often called capsules, have a shorter life than the core; they age, are removed and are replaced, while the core stays.", "In our words: this cycle of attachment, ageing and replacement is the building's metabolism."], "quotes": [], "system": "The spine has NS = 8 sockets: four levels on the left side and four on the right. Each capsule i (slot i + 1) is either in the tray or plugged into one socket. A plugged capsule plays its trimmed slot as a loop; with FIT LOOPS TO THE TEMPO on, its playback rate is set so that one loop lasts LOOP BEATS beats. Height: level 0 to 3 adds 0 to HEIGHT AMT semitones (pitch register) or raises the low-pass cutoff from 500 Hz to 12 kHz (brightness). Side: left pan -0.65, right +0.65. Ageing: while the clock runs, age += dt / LIFESPAN; the capsule slides out along its dashed assembly axis as it ages, and at age 1 it detaches and falls into the tray. Presets store which capsules are plugged where.", "dubious": "The manifesto is paraphrased in our words; no text is quoted. The drawing is an original exploded-view illustration generated by the tool, not a copy of any Metabolist project."}, "design": {"name": "Exploded-view technical illustration: axonometric exploded assembly drawings from product manuals and architectural presentations, with parts pulled apart along dashed assembly axes, isometric projection, thin precise line work and numbered part balloons", "short": "Exploded-view technical illustration", "who": "Technical illustrators, product manuals and architectural presentations", "era": "20th century", "hallmarks": ["Isometric or axonometric projection, so all three axes are drawn at equal scale and parallel lines stay parallel.", "Parts pulled apart along dashed assembly axes that show where each part fits.", "Thin, precise black line work on white or pale paper, with numbered part balloons joined to the parts by leader lines and a title block."], "works": ["Search design and patent collections for exploded assembly drawings in twentieth century product manuals", "Look up axonometric exploded views in architectural presentation drawings", "Search museum collections for technical illustrations that use numbered part balloons"]}}
*/
/*CSS
:root{--bg:#f7f8fa;--fg:#1b2330;--acc:#1f5fbf;--bar-bg:#1b2330;--bar-fg:#f7f8fa;--bar-font:'IBM Plex Sans',sans-serif;--learn-font:'IBM Plex Sans',sans-serif;--learn-bg:#f7f8fa;--deck-bg:#fbfcfd;--deck-fg:#1b2330}
#view{position:absolute;inset:0;overflow:hidden;background:#f7f8fa}#cv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
#hint{position:absolute;left:50%;top:22px;transform:translateX(-50%);background:#fff;color:#1b2330;font:500 16px 'IBM Plex Sans',sans-serif;padding:6px 16px;border:1.5px solid #1b2330;pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear{position:absolute;left:24px;top:22px;z-index:21;font:500 12px 'IBM Plex Sans',sans-serif;letter-spacing:.1em;background:#fff;color:#1b2330;border:1.5px solid #1b2330;padding:4px 10px;cursor:pointer}
#side{position:absolute;left:0;top:0;bottom:0;width:340px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:58px 14px 14px;background:#fbfcfd;border-right:1.5px solid #1b2330;font:400 13px 'IBM Plex Sans',sans-serif;color:#1b2330}#side.open{transform:none}
#side h3{font:600 14px 'IBM Plex Sans',sans-serif;color:#1f5fbf;margin:12px 0 4px;border-bottom:1px solid #1b2330;letter-spacing:.06em}
#side .mmx-ctl{grid-template-columns:140px 1fr 44px;font:400 12px 'IBM Plex Sans',sans-serif}#side .mmx-ctl select{grid-column:2/4;min-width:0}
#mm-learn-dlg h2{font:600 30px/1.1 'IBM Plex Sans',sans-serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:24px;bottom:auto;left:auto;right:24px;transform:none}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Capsule Metabolism: an axonometric exploded-view drawing of a spine tower with sockets and a tray of capsule blocks; drag a capsule onto a socket to plug it in and start its loop"></canvas>
<div id="hint">Drag a capsule from the tray onto a socket on the spine: it clicks in and starts its loop</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><h3>CAPSULES AND LOOPS</h3><div id="c0"></div><h3>METABOLISM (AGEING)</h3><div id="c1"></div><h3>HEIGHT, TEMPO AND KEY</h3><div id="c2"></div><h3>LEVELS</h3><div id="c3"></div></div>
*/
const TAU=Math.PI*2,R=Math.random,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const NC=8,NL=4,NS=8;           // capsules = slots, levels, sockets (NL levels x 2 sides)
const LOOPB=[4,3,2,6,8,5,3,7];   // loop length in beats for each capsule, so they drift against each other
const st=MMX.bind({loop1:4,loop2:3,loop3:2,loop4:6,loop5:8,loop6:5,loop7:3,loop8:7,fitTempo:true,lifespan:24,ageOn:true,ageOnlyPlay:true,autoRenew:false,heightMode:'pitch',heightAmt:12,tempo:100,key:0,scale:'dorian',capLv:0.9,click:0.35,lv:0.95});
let N={},cv,G=null,touched=false,level=0,lastFrame=0,clock=0,plugs=0,unplugs=0,aged=0;
// capsule i: sock = socket index or -1; anim = {kind:'fall'|'fly', t, from:{x,y}, to:{x,y}} ; voice = looping node
const caps=Array.from({length:NC},(_,i)=>({i,sock:-1,age:0,voice:null,anim:null,x:0,y:0,flash:0,born:0}));
const sockCap=Array(NS).fill(-1);
let drag=null,hoverSock=-1;
function side(on){const s=MM.$('#side');s.classList.toggle('open',on??!s.classList.contains('open'));}
function touch(){if(!touched){touched=true;MM.$('#hint').classList.add('gone');}}
const sockLevel=s=>Math.floor(s/2), sockSide=s=>(s%2===0?-1:1);
function semis(d){return MM.deg(d,st.scale,st.key)-(st.key>5?12:0);}
/* ---------- axonometric (isometric) projection ---------- */
const C30=Math.cos(Math.PI/6);
function geom(){const W=cv.w,H=cv.h;const trayTop=H-236,topLim=70,avail=trayTop-topLim;             // space for the tower between the hint and the tray
  const u=Math.min(avail/8.4,W/15.5);                                     // tower spans z -1.3 .. 6.7 on its dashed axis
  const mid=(topLim+trayTop)/2;return{W,H,u,ox:W*0.5,oy:mid+2.7*u};}
function P(x,y,z){return{x:G.ox+(x-y)*C30*G.u,y:G.oy+(x+y)*0.5*G.u-z*G.u};}
const SP={w:1.1};                     // spine half-width
const LEVEL_Z=[0.8,2.2,3.6,5.0], SPINE_TOP=6.0;
function sockPos(s,out=0){const lv=sockLevel(s),sd=sockSide(s),z=LEVEL_Z[lv];return sd<0?P(0,SP.w+out,z):P(SP.w+out,0,z);}
function sockAxisEnd(s){return sockPos(s,2.4);}
const TU=()=>Math.min(G.W/1280,(G.H-40)/720)*40;   // tray capsules keep a fixed size, independent of the tower scale
function trayRect(i){const W=G.W,H=G.H;const tw=Math.min(96,W*0.075),gap=tw*0.28,total=NC*tw+(NC-1)*gap;const x0=W*0.5-total/2;return{x:x0+i*(tw+gap),y:H-172,w:tw,h:56};}
/* ---------- audio ---------- */
function audio(){const c=MM.ctx;N.mix=c.createGain();N.mix.connect(MM.out);}
function loopBeats(i){return Math.max(0.25,+st['loop'+(i+1)]||LOOPB[i]);}
function capPitch(s){const lv=sockLevel(s);if(st.heightMode!=='pitch'&&st.heightMode!=='both')return semis(0);return semis(0)+Math.round(lv/Math.max(1,NL-1)*st.heightAmt);}
function capCut(s){const lv=sockLevel(s);if(st.heightMode!=='bright'&&st.heightMode!=='both')return 20000;return 500*Math.pow(24,lv/(NL-1));}
function startVoice(i){const c=caps[i];stopVoice(i);if(c.sock<0)return;MM.ensure();
  const s=c.sock,beat=60/MM.bpm;let rate=1;
  if(st.fitTempo){const {len}=MMX.region?MMX.region(i):{len:null};const L=len??MMX.buf(i).duration;rate=L/(loopBeats(i)*beat);}
  c.voice=MMX.fire(i,MM.now+0.03,{loop:true,dur:7200,rate,semis:capPitch(s),cut:capCut(s),pan:sockSide(s)*0.65,gain:st.capLv*st.lv,fadeIn:0.08,dest:N.mix});}
function stopVoice(i){const c=caps[i];if(c.voice){try{c.voice.stop();}catch(e){}c.voice=null;}}
function clickSnd(g=1){if(st.click<=0)return;MMX.fire(NC,MM.now+0.01,{gain:st.click*st.lv*g,maxDur:0.08,dest:N.mix});}
function plug(i,s,quiet){const c=caps[i];if(s<0||s>=NS)return false;if(sockCap[s]>=0&&sockCap[s]!==i){unplug(sockCap[s],true);}
  if(c.sock>=0)sockCap[c.sock]=-1;
  c.sock=s;sockCap[s]=i;c.age=0;c.anim=null;c.flash=1;plugs++;touch();startVoice(i);if(!quiet)clickSnd(1);
  MM.toast(`Capsule ${i+1} plugged in: level ${sockLevel(s)+1}, ${sockSide(s)<0?'left':'right'} side, loop ${loopBeats(i)} beats`);return true;}
function unplug(i,quiet,byAge){const c=caps[i];if(c.sock<0)return;const from=sockPos(c.sock,1.1);sockCap[c.sock]=-1;c.sock=-1;c.age=0;stopVoice(i);unplugs++;if(byAge)aged++;
  const tr=trayRect(i);c.anim={kind:'fall',t:0,from:{x:from.x,y:from.y},to:{x:tr.x+tr.w/2,y:tr.y+tr.h/2}};if(!quiet)clickSnd(0.5);}
function toggleCapsule(i){const c=caps[i];if(c.sock>=0){unplug(i);return;}const free=[];for(let s=0;s<NS;s++)if(sockCap[s]<0)free.push(s);if(!free.length){MM.toast('All sockets are full');return;}
  plug(i,free[Math.floor(R()*free.length)]);}
function restartAll(){caps.forEach(c=>{if(c.sock>=0)startVoice(c.i);});}
/* ---------- pointer ---------- */
function capsuleAt(x,y){ // returns capsule index under pointer
  for(let i=NC-1;i>=0;i--){const c=caps[i];if(drag&&drag.i===i)continue;const b=capBox(i);if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h)return i;}return -1;}
function capBox(i){const c=caps[i];if(c.sock>=0){const p=sockPos(c.sock,1.1+ (st.ageOn?c.age*0.5:0));return{x:p.x-G.u*1.3,y:p.y-G.u*1.2,w:G.u*2.6,h:G.u*2.2};}
  if(c.anim){return{x:c.x-G.u*1.3,y:c.y-G.u*1.2,w:G.u*2.6,h:G.u*2.2};}
  const tr=trayRect(i);return tr;}
function socketAt(x,y){let best=-1,bd=G.u*1.9;for(let s=0;s<NS;s++){const p=sockPos(s,1.1);const d=Math.hypot(p.x-x,p.y-y);if(d<bd){bd=d;best=s;}}return best;}
function hit(x,y,ph){if(!G)return;
  if(ph==='down'){const i=capsuleAt(x,y);if(i<0)return;touch();const c=caps[i];drag={i,sx:x,sy:y,x,y,moved:0,fromSock:c.sock};if(c.anim){c.anim=null;}return;}
  if(!drag)return;
  if(ph==='move'){drag.moved+=Math.hypot(x-drag.x,y-drag.y);drag.x=x;drag.y=y;hoverSock=socketAt(x,y);return;}
  if(ph==='up'){const D=drag;drag=null;hoverSock=-1;const c=caps[D.i];
    if(D.moved<6){ // click: plugged -> unplug ; tray -> plug into a free socket
      if(c.sock>=0)unplug(D.i);else toggleCapsule(D.i);return;}
    const s=socketAt(x,y);
    if(c.sock>=0){ // plugged: drag off the spine to unplug, or move to another socket
      if(s>=0&&s!==c.sock){plug(D.i,s);}else if(s<0){const p=sockPos(c.sock,1.1);if(Math.hypot(x-p.x,y-p.y)>G.u*1.6)unplug(D.i);}
    }else{if(s>=0)plug(D.i,s);}
  }}
/* ---------- metabolism ---------- */
function metabolise(dt){if(!st.ageOn)return;if(st.ageOnlyPlay&&!MM.playing)return;clock+=dt;
  caps.forEach(c=>{if(c.sock<0)return;c.age+=dt/Math.max(2,+st.lifespan);if(c.age>=1){const i=c.i;unplug(i,false,true);
    if(st.autoRenew){setTimeout(()=>{if(caps[i].sock<0){const free=[];for(let s=0;s<NS;s++)if(sockCap[s]<0)free.push(s);if(free.length)plug(i,free[Math.floor(R()*free.length)]);}},1400);}}});}
/* ---------- drawing: exploded-view technical illustration (generated) ---------- */
const INK='#1b2330',BLUE='#1f5fbf',PALE='#e8eef8';
function poly(g,pts,fill,stroke,lw){g.beginPath();pts.forEach((p,k)=>k?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.closePath();if(fill){g.fillStyle=fill;g.fill();}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1;g.stroke();}}
function box(g,x0,x1,y0,y1,z0,z1,cols,ink,lw){ // axis-aligned box; cols = [top,left(-x? )..]
  const A=P(x0,y0,z1),Bp=P(x1,y0,z1),C=P(x1,y1,z1),D=P(x0,y1,z1);
  const E=P(x1,y0,z0),F=P(x1,y1,z0),Hh=P(x0,y1,z0);
  poly(g,[Bp,C,F,E],cols[1],ink,lw);   // +x face (right)
  poly(g,[D,C,F,Hh],cols[2],ink,lw);   // +y face (left)
  poly(g,[A,Bp,C,D],cols[0],ink,lw);}  // top
function dashed(g,a,b,col,dash=[6,5]){g.save();g.setLineDash(dash);g.strokeStyle=col;g.lineWidth=1;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();g.restore();}
function balloon(g,n,px,py,bx,by,ink){g.strokeStyle=ink;g.lineWidth=0.9;g.beginPath();g.moveTo(px,py);g.lineTo(bx,by);g.stroke();g.fillStyle=ink;g.beginPath();g.arc(px,py,2,0,TAU);g.fill();
  g.fillStyle='#fff';g.beginPath();g.arc(bx,by,11,0,TAU);g.fill();g.strokeStyle=ink;g.lineWidth=1.2;g.stroke();g.fillStyle=ink;g.font=`500 12px 'IBM Plex Sans'`;g.textAlign='center';g.fillText(String(n),bx,by+4);}
function drawSpine(g,vj){const ink=vj?'#dfe6f2':'#1b2330';
  // dashed assembly axis through the spine
  dashed(g,P(0,0,-1.2),P(0,0,SPINE_TOP+2.2),vj?'#6b7a95':'#7d8aa3',[8,6]);
  box(g,-SP.w,SP.w,-SP.w,SP.w,0,SPINE_TOP,vj?['#2a3447','#1f2838','#232d3f']:['#ffffff','#e3e8f0','#eef1f6'],ink,1.4);
  // floor lines on spine (levels)
  g.strokeStyle=ink;g.lineWidth=0.7;for(let lv=0;lv<NL+1;lv++){const z=lv*1.4+0.1;if(z>=SPINE_TOP)break;const a=P(SP.w,-SP.w,z),b=P(SP.w,SP.w,z),c=P(-SP.w,SP.w,z);g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.lineTo(c.x,c.y);g.stroke();}
  // core window lines
  g.lineWidth=0.6;for(let k=1;k<4;k++){const f=-SP.w+k*(2*SP.w/4);let a=P(SP.w,f,0.1),b=P(SP.w,f,SPINE_TOP-0.1);g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();a=P(f,SP.w,0.1);b=P(f,SP.w,SPINE_TOP-0.1);g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();}
}
function drawSockets(g,vj){const ink=vj?'#dfe6f2':'#1b2330';
  for(let s=0;s<NS;s++){const p=sockPos(s,0),e=sockAxisEnd(s);const free=sockCap[s]<0;
    dashed(g,p,e,free?(vj?'#5c6b86':'#9aa6bb'):BLUE,[5,5]);
    // socket plate on the spine face
    const lv=sockLevel(s),sd=sockSide(s),z=LEVEL_Z[lv];const h=0.42,w=0.55;
    let pts;if(sd<0)pts=[P(-w,SP.w,z-h),P(w,SP.w,z-h),P(w,SP.w,z+h),P(-w,SP.w,z+h)];else pts=[P(SP.w,-w,z-h),P(SP.w,w,z-h),P(SP.w,w,z+h),P(SP.w,-w,z+h)];
    poly(g,pts,free?(vj?'#1a2230':'#f7f8fa'):(vj?'#27406b':'#d6e3f7'),hoverSock===s?BLUE:ink,hoverSock===s?2.4:1);
    // cross in empty socket
    if(free){g.strokeStyle=vj?'#6b7a95':'#9aa6bb';g.lineWidth=0.8;g.beginPath();g.moveTo(pts[0].x,pts[0].y);g.lineTo(pts[2].x,pts[2].y);g.moveTo(pts[1].x,pts[1].y);g.lineTo(pts[3].x,pts[3].y);g.stroke();}
    // level label at axis end
    const q=e;g.fillStyle=vj?'#9fb0cc':'#5b6880';g.font=`500 10px 'IBM Plex Sans'`;g.textAlign=sd<0?'right':'left';g.fillText(`L${lv+1}`,q.x+sd*6,q.y+3);
  }}
function capsuleColours(i,vj){const hue=[210,25,150,280,45,190,330,100][i%8];
  if(vj)return[`hsl(${hue} 45% 42%)`,`hsl(${hue} 45% 28%)`,`hsl(${hue} 45% 34%)`];
  return[`hsl(${hue} 55% 90%)`,`hsl(${hue} 40% 76%)`,`hsl(${hue} 45% 83%)`];}
function drawCapsuleAt(g,i,cxp,cyp,scale,vj,alpha=1,uu){ // draw an isometric capsule block centred (screen) at cxp,cyp
  const ink=vj?'#dfe6f2':'#1b2330',c=caps[i];g.save();g.globalAlpha=alpha;
  const u=(uu||G.u)*scale;const sx=1.0,sy=0.8,sz=0.7; // half sizes
  const Q=(x,y,z)=>({x:cxp+(x-y)*C30*u,y:cyp+(x+y)*0.5*u-z*u+sz*u*0.5});
  const cols=capsuleColours(i,vj);
  const A=Q(-sx,-sy,sz),Bp=Q(sx,-sy,sz),C=Q(sx,sy,sz),D=Q(-sx,sy,sz),E=Q(sx,-sy,-sz),F=Q(sx,sy,-sz),Hh=Q(-sx,sy,-sz);
  poly(g,[Bp,C,F,E],cols[1],ink,1.2);poly(g,[D,C,F,Hh],cols[2],ink,1.2);poly(g,[A,Bp,C,D],cols[0],ink,1.2);
  // window on the front faces
  g.strokeStyle=ink;g.lineWidth=0.6;const w1=Q(sx,-sy*0.4,sz*0.3),w2=Q(sx,sy*0.5,sz*0.3),w3=Q(sx,sy*0.5,-sz*0.4),w4=Q(sx,-sy*0.4,-sz*0.4);poly(g,[w1,w2,w3,w4],null,ink,0.6);
  // number
  const tp=Q(0,0,sz);g.fillStyle=ink;g.font=`600 ${Math.round(13*scale+3)}px 'IBM Plex Sans'`;g.textAlign='center';g.fillText(String(i+1),tp.x,tp.y+5);
  // ageing ring
  if(c.sock>=0&&st.ageOn){const r=u*0.42;g.strokeStyle=vj?'#3a465c':'#c9d2e0';g.lineWidth=3;g.beginPath();g.arc(cxp+u*1.25,cyp-u*1.0,r,0,TAU);g.stroke();
    g.strokeStyle=c.age>0.75?'#d0432f':BLUE;g.beginPath();g.arc(cxp+u*1.25,cyp-u*1.0,r,-Math.PI/2,-Math.PI/2+TAU*clamp(c.age,0,1));g.stroke();}
  if(c.flash>0){g.strokeStyle=BLUE;g.lineWidth=2+c.flash*3;g.globalAlpha=alpha*c.flash;poly(g,[A,Bp,C,F,Hh,D],null,BLUE,2+c.flash*2);}
  g.restore();}
function drawTray(g,vj){const ink=vj?'#dfe6f2':'#1b2330';const t0=trayRect(0),t7=trayRect(NC-1);
  const x=t0.x-18,y=t0.y-26,w=t7.x+t7.w+18-x,h=t0.h+40;
  g.strokeStyle=ink;g.lineWidth=1.2;g.strokeRect(x,y,w,h);g.lineWidth=0.6;g.strokeRect(x+4,y+4,w-8,h-8);
  g.fillStyle=ink;g.font=`500 11px 'IBM Plex Sans'`;g.textAlign='left';g.fillText('TRAY: CAPSULE UNITS 1 TO 8',x+8,y-6);
  for(let i=0;i<NC;i++){const c=caps[i];const tr=trayRect(i);
    if(c.sock>=0||c.anim||(drag&&drag.i===i)){ // ghost outline
      g.save();g.setLineDash([4,4]);g.strokeStyle=vj?'#5c6b86':'#9aa6bb';g.lineWidth=1;g.strokeRect(tr.x,tr.y,tr.w,tr.h);g.restore();
      g.fillStyle=vj?'#6b7a95':'#8b97ab';g.font=`500 11px 'IBM Plex Sans'`;g.textAlign='center';g.fillText(String(i+1),tr.x+tr.w/2,tr.y+tr.h/2+4);continue;}
    drawCapsuleAt(g,i,tr.x+tr.w/2,tr.y+tr.h/2+4,0.8,vj,1,TU());
    g.fillStyle=vj?'#9fb0cc':'#5b6880';g.font=`500 10px 'IBM Plex Sans'`;g.textAlign='center';g.fillText(`${loopBeats(i)} beats`,tr.x+tr.w/2,tr.y+tr.h+14);
  }}
function drawAnnotations(g,vj){if(vj)return;const ink=INK;const {W,H}=G;
  // part balloons
  const top=P(0,0,SPINE_TOP);balloon(g,1,top.x,top.y-6,top.x+70,top.y-60,ink);
  const sk=sockPos(5,0);balloon(g,2,sk.x+4,sk.y,Math.min(W-60,sk.x+150),sk.y-70,ink);
  let plugged=-1;for(let i=0;i<NC;i++)if(caps[i].sock>=0){plugged=i;break;}
  if(plugged>=0){const p=sockPos(caps[plugged].sock,1.1);balloon(g,3,p.x,p.y-G.u*0.6,p.x+(sockSide(caps[plugged].sock)<0?-110:110),p.y-G.u*2.2,ink);}
  else{const e=sockAxisEnd(1);balloon(g,3,e.x,e.y,Math.min(W-60,e.x+70),e.y+60,ink);}
  const t0=trayRect(0);balloon(g,4,t0.x-18,t0.y+20,t0.x-70,t0.y+10,ink);
  // legend lower left
  g.fillStyle=ink;g.font=`400 12px 'IBM Plex Sans'`;g.textAlign='left';const lx=28,ly=76;
  g.fillText('1  spine (permanent core)',lx,ly);g.fillText('2  socket',lx,ly+17);g.fillText('3  capsule unit (replaceable)',lx,ly+34);g.fillText('4  tray of capsule units',lx,ly+51);
  // title block lower right
  const bw=Math.min(330,W*0.27),bh=78,bx=24,by=H*0.40;g.fillStyle='#fff';g.fillRect(bx,by,bw,bh);g.strokeStyle=ink;g.lineWidth=1.4;g.strokeRect(bx,by,bw,bh);
  g.beginPath();g.moveTo(bx,by+26);g.lineTo(bx+bw,by+26);g.moveTo(bx,by+52);g.lineTo(bx+bw,by+52);g.moveTo(bx+bw*0.66,by+26);g.lineTo(bx+bw*0.66,by+bh);g.stroke();
  g.fillStyle=ink;g.font=`600 15px 'IBM Plex Sans'`;g.fillText('CAPSULE METABOLISM',bx+8,by+18);
  g.font=`400 11px 'IBM Plex Sans'`;g.fillText('EXPLODED AXONOMETRIC VIEW',bx+8,by+43);g.fillText('CORE AND REPLACEABLE UNITS',bx+8,by+69);g.fillText('No. 146',bx+bw*0.66+8,by+43);g.fillText('SCALE: N.T.S.',bx+bw*0.66+8,by+69);
  // status
  const n=sockCap.filter(s=>s>=0).length;g.font=`500 12px 'IBM Plex Sans'`;g.textAlign='left';
  {const t0b=trayRect(0);g.fillText(`${n} of ${NS} sockets filled · plugged ${plugs} · unplugged ${unplugs} · aged off ${aged} · ${MM.playing?'clock running':'clock stopped (PLAY runs ageing)'}`,28,G.H*0.40+104);}
}
function updateAnims(dt){caps.forEach(c=>{c.flash=Math.max(0,c.flash-dt*2.5);if(!c.anim)return;const a=c.anim;a.t+=dt/0.9;const k=clamp(a.t,0,1);
  // fall: out along axis a little, then down into the tray with a bounce
  const e=k<0.3?k/0.3*0.2:0.2+0.8*(1-Math.pow(1-(k-0.3)/0.7,2));
  c.x=a.from.x+(a.to.x-a.from.x)*e;const yy=a.from.y+(a.to.y-a.from.y)*e;c.y=yy-(k>0.85?Math.sin((k-0.85)/0.15*Math.PI)*10:0);
  if(k>=1)c.anim=null;});}
function draw(ts){cv.fit();G=geom();const g=cv.g,vj=MMX.vjOn,lv=MMX.level();level+=(lv.rms-level)*0.25;const now=performance.now()/1000,dt=Math.min(0.1,lastFrame?now-lastFrame:0.016);lastFrame=now;
  metabolise(dt);updateAnims(dt);
  g.fillStyle=vj?'#0b0f16':'#f7f8fa';g.fillRect(0,0,G.W,G.H);
  if(vj){ // audio-reactive frame lines
    g.strokeStyle=`rgba(120,160,230,${0.15+level*0.5})`;g.lineWidth=1;for(let k=0;k<6;k++){const m=20+k*14+level*40;g.strokeRect(m,m,G.W-2*m,G.H-2*m);}}
  drawSpine(g,vj);drawSockets(g,vj);
  // plugged capsules (drawn back to front by level)
  const order=[];for(let s=0;s<NS;s++)if(sockCap[s]>=0)order.push(sockCap[s]);
  order.sort((a,b)=>sockLevel(caps[b].sock)-sockLevel(caps[a].sock));
  order.forEach(i=>{if(drag&&drag.i===i)return;const c=caps[i];const p=sockPos(c.sock,0.95+(st.ageOn?c.age*0.5:0));drawCapsuleAt(g,i,p.x,p.y,0.8,vj,1-c.age*0.25);});
  caps.forEach(c=>{if(c.anim&&!(drag&&drag.i===c.i))drawCapsuleAt(g,c.i,c.x,c.y,0.9,vj);});
  drawTray(g,vj);
  if(drag){drawCapsuleAt(g,drag.i,drag.x,drag.y,1,vj,0.92);}
  drawAnnotations(g,vj);
  if(vj){g.fillStyle=`rgba(223,230,242,${0.35+level*0.6})`;g.font=`600 ${G.W*0.04}px 'IBM Plex Sans'`;g.textAlign='left';g.fillText('CAPSULE METABOLISM',44,G.H*0.1);}g.textAlign='left';}
const mk=(len,fn)=>{const c=MM.ctx,sr=c.sampleRate,n=Math.round(sr*len),b=c.createBuffer(1,n,sr),d=b.getChannelData(0);let pk=0;for(let i=0;i<d.length;i++){const v=fn(i/sr,i/n);d[i]=Number.isFinite(v)?v:0;pk=Math.max(pk,Math.abs(d[i]));}for(let i=0;i<d.length;i++)d[i]*=0.8/(pk||1);return b;};
const F0=130.81;
// seamless loops: every partial completes a whole number of cycles over the buffer
const cyc=(f,len)=>Math.max(1,Math.round(f*len))/len;
const FBS={
  drone:()=>mk(2.4,(t,u)=>{const f=cyc(F0,2.4);return (Math.sin(TAU*f*t)+0.4*Math.sin(TAU*2*f*t)+0.15*Math.sin(TAU*3*f*t))*(0.8+0.2*Math.sin(TAU*u));}),
  pulse:()=>mk(1.2,(t,u)=>{const f=cyc(F0*2,1.2);const e=Math.pow(1-((u*4)%1),3);return (Math.sin(TAU*f*t)+0.3*Math.sin(TAU*3*f*t))*e;}),
  organ:()=>mk(1.8,(t,u)=>{const f=cyc(F0*1.5,1.8);return [1,2,3,4,6].reduce((s,h)=>s+Math.sin(TAU*f*h*t)/h,0);}),
  bellpad:()=>mk(3,(t,u)=>{const f=cyc(F0*3,3);return (Math.sin(TAU*f*t)+0.5*Math.sin(TAU*f*2.01*t)+0.2*Math.sin(TAU*f*5.4*t))*(0.6+0.4*Math.cos(TAU*u));}),
  air:()=>{let lp=0;return mk(2.0,(t,u)=>{lp+=0.05*((R()*2-1)-lp);const f=cyc(F0*4,2);return lp*2.5+0.3*Math.sin(TAU*f*t)*(0.5+0.5*Math.sin(TAU*u));});},
  pluckloop:()=>mk(1.5,(t,u)=>{const f=cyc(F0*2,1.5),ph=(u*3)%1;return [1,2,3,4].reduce((s,h)=>s+Math.sin(TAU*f*h*t)*Math.exp(-ph*h*3)/h,0);}),
  choir:()=>mk(2.7,(t,u)=>{const f=cyc(F0*2,2.7);return (Math.sin(TAU*f*t)+0.6*Math.sin(TAU*f*1.003*t)+0.25*Math.sin(TAU*f*2*t)+0.1*Math.sin(TAU*f*3*t))*(0.75+0.25*Math.sin(TAU*u));}),
  bass:()=>mk(1.2,(t,u)=>{const f=cyc(F0/2,1.2),ph=(u*2)%1;return (Math.sin(TAU*f*t)+0.35*Math.sin(TAU*2*f*t))*Math.pow(1-ph,1.5);}),
  click:()=>mk(0.06,t=>((R()*2-1)*0.6+Math.sin(TAU*1800*t))*Math.exp(-t*90))};
const cfg={bpm:100,div:4,draw,start:()=>{if(sockCap.every(s=>s<0)){const i=caps.findIndex(c=>!c.anim);if(i>=0)plug(i,0,true);}},stop:()=>{},onSamples:list=>{MMX.assign(list);restartAll();},
  key:e=>{if(MMX.key(e))return;const k=e.key.toLowerCase();
    if(k==='g')side();else if(/^[1-8]$/.test(e.key)){touch();toggleCapsule(+e.key-1);}
    else if(k==='u'){caps.forEach(c=>{if(c.sock>=0)unplug(c.i,true);});clickSnd(0.6);MM.toast('All capsules unplugged: the spine stays');}
    else if(k==='a'){st.ageOn=!st.ageOn;MMX.refresh();MM.toast(st.ageOn?'Ageing on':'Ageing off');}},
  setup(){MM.ensure();audio();Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());cv=MM.canvas('#cv');G=geom();
    MMX.init({state:st,slots:[['Capsule 1 (drone)','drone'],['Capsule 2 (pulse)','pulse'],['Capsule 3 (organ)','organ'],['Capsule 4 (bell pad)','bellpad'],['Capsule 5 (air)','air'],['Capsule 6 (pluck loop)','pluckloop'],['Capsule 7 (choir)','choir'],['Capsule 8 (bass)','bass'],['Plug click','click']].map(([label,kind],i)=>({label,kind,rv:i<NC?0.3:0.05,gain:i<NC?0.8:0.5})),
      onSlot:i=>{if(i<NC&&caps[i].sock>=0)startVoice(i);else MMX.fire(i,MM.now+0.02,{maxDur:1.5,dest:N.mix});},onTrim:i=>{if(i<NC&&caps[i].sock>=0)startVoice(i);},onPreset:()=>{restartAll();},
      factory:fac(),extra:{get:()=>({plugged:caps.map(c=>c.sock)}),set:x=>{caps.forEach(c=>{if(c.sock>=0){sockCap[c.sock]=-1;c.sock=-1;stopVoice(c.i);}});if(x&&Array.isArray(x.plugged))x.plugged.forEach((s,i)=>{if(i<NC&&s>=0&&s<NS&&sockCap[s]<0){caps[i].sock=s;sockCap[s]=i;}});restartAll();}},
      keys:[['drag a capsule from the tray to a socket','plug it in: it clicks in and starts its loop'],['drag a plugged capsule off the spine','unplug it: it stops and falls back into the tray'],['click a capsule','plug it into a free socket, or unplug it if plugged'],['1 to 8','plug or unplug that capsule'],['U','unplug all capsules (the spine stays)'],['A','ageing on or off'],['G','settings drawer'],['Space','play / stop (PLAY runs the ageing clock)']],
      midiHelp:'Notes 36 to 43 plug or unplug capsules 1 to 8. CC 1 sets the capsule lifespan.',
      midi:(n,v,on)=>{if(!on)return;if(n>=36&&n<=43){touch();toggleCapsule(n-36);}}});
    MMX.vj('#view');const C=[0,1,2,3].map(k=>MM.$('#c'+k));
    for(let i=0;i<NC;i++)MMX.ctl(C[0],'loop'+(i+1),{label:`Capsule ${i+1} loop (beats)`,min:0.5,max:16,step:0.5,on:()=>{if(caps[i].sock>=0)startVoice(i);}});
    MMX.ctl(C[0],'fitTempo',{type:'check',label:'Fit loops to the tempo',on:restartAll});
    MMX.ctl(C[1],'lifespan',{label:'Capsule lifespan (seconds)',min:3,max:120,step:1});
    MMX.ctl(C[1],'ageOn',{type:'check',label:'Capsules age and detach'});
    MMX.ctl(C[1],'ageOnlyPlay',{type:'check',label:'Age only while PLAY runs'});
    MMX.ctl(C[1],'autoRenew',{type:'check',label:'Aged capsules are replaced automatically'});
    MMX.ctl(C[2],'heightMode',{type:'select',label:'Height on the spine changes',options:[['pitch','pitch register'],['bright','filter brightness'],['both','pitch and brightness'],['none','nothing']],on:restartAll});
    MMX.ctl(C[2],'heightAmt',{label:'Pitch rise, bottom to top (semitones)',min:0,max:24,step:1,on:restartAll});
    MMX.ctl(C[2],'tempo',{label:'Tempo',min:40,max:180,step:1,on:v=>{MM.bpm=v;restartAll();}});
    MMX.ctl(C[2],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n]),on:restartAll});
    MMX.ctl(C[2],'scale',{type:'select',label:'Scale',options:[['dorian','dorian'],['major','major'],['minor','minor'],['lydian','lydian'],['penta','major pentatonic'],['chrom','chromatic']],on:restartAll});
    [['capLv','Capsules'],['click','Plug click'],['lv','Level']].forEach(([k,l])=>MMX.ctl(C[3],k,{label:l,min:0,max:1.5}));
    MM.drag(MM.$('#cv'),hit);MM.$('#gear').onclick=()=>side();
  }};
function fac(){const b0=JSON.parse(JSON.stringify(st)),P0=(o,pl)=>({full:{params:Object.assign({},b0,o),extra:{plugged:pl||null}}});
  return{'Empty spine (default)':{},'Three capsules, slow metabolism':P0({lifespan:40},[0,-1,3,-1,-1,6,-1,-1]),'Fast turnover':P0({lifespan:6,autoRenew:true},[1,2,5,6,-1,-1,-1,-1]),'Brightness tower':P0({heightMode:'bright',loop1:2,loop2:3,loop3:4,loop4:8},[0,3,4,7,-1,-1,-1,-1]),'Full tower, drifting loops':P0({ageOn:false,loop1:4,loop2:3,loop3:5,loop4:7,loop5:8,loop6:6,loop7:9,loop8:2},[0,1,2,3,4,5,6,7])};}
MM.init(cfg);
