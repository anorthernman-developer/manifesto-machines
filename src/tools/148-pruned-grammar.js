/*META
{"title": "Pruned Grammar", "deep": true, "category": "generative systems", "date": "2026-12-16",
"interaction": "Pruning a growing plant with shears (snip branches): a plant grows inside a family-crest circle by a rewriting rule, one generation per season, and a walker reads it aloud branch by branch. Swipe across a branch like a pair of shears to cut it: you hear the snip, the cut twigs fall as a falling cascade of their notes, and from then on the music no longer has that phrase. Tap a branch to hear its note, tap the soil to water the plant (grow a generation now). You garden the piece rather than write it.",
"interaction_family": "Pruning with shears (snipping branches)",
"kicker": "GENERATIVE SYSTEMS · L-SYSTEMS: MUSIC THAT GROWS BY A RULE, GARDENED BY PRUNING",
"bpm": 66,
"idea": "An L-system is a tiny grammar: start with one symbol and rewrite every symbol at once, generation after generation, by a rule such as 'a stem grows a stem with a branch either side'. A few rules grow whole plants, and since the 1980s people have read these growing structures as music. Pruned Grammar grows a plant by such a rule inside a crest, reads it aloud as a slow ambient walk (each turn left raises the note, each turn right lowers it, each branch end is a breath), and leaves the composing to you as a gardener: you only prune, water and wait.",
"controls": "7 slots (branches, trunk and boughs, blossom at the tips, new buds, shears, falling petals and an air bed); the growth rule (fern, forked, weeping, reed, bush), branch angle, branch length, wildness, deepest generation, segment limit, how long a cut point sleeps before it buds again, growth every N bars and whether PLAY grows the plant; readers (one, two or three walkers), note length, rests at branch ends, pitch range, tempo, key and scale; symmetry of the crest (single, mirrored, three-fold); levels; a full-screen crest VJ view.",
"how": "A plant grows inside a crest circle. Its shape comes from a rewriting rule (shown at the bottom, such as X becomes F[+X][-X]): every season each tip is rewritten at once into a stem with new tips. Press PLAY and a walker reads the plant aloud the way the rule is written, branch by branch: each segment is one note, turning left raises the note and turning right lowers it, the trunk and boughs play slot 2, the branches slot 1, the blossom at the deepest tips slot 3, and a branch end is a short breath. Every few bars the plant grows a generation. To prune, swipe across a branch like a pair of shears: the snip sounds (slot 5), everything beyond the cut falls away as petals playing its notes (slot 6), and the walk no longer contains that phrase. The cut point sleeps for a few seasons and then buds again. Tap a branch to hear its note; tap the soil below the trunk (or press W) to water the plant and grow a generation now. Number keys 1 to 5 choose the rule, S changes the symmetry, X replants a seedling. Settings (G) hold growth and reading; the deck (D) holds your sounds with the S and E trim handles; F is the full-screen crest.",
"play": "Pruning is the gardener's way of composing: you do not place notes, you take away growth so that the shape you want can emerge, and the plant keeps growing whatever you do. A swipe of the shears is quick and physical, and you hear exactly what you removed as it falls. It fits a generative method in which a simple rule makes far more than anyone could write, and the human role is to tend and edit rather than to design every part.",
"fonts": "family=Shippori+Mincho:wght@400;600;800",
"try": ["Load a soft plucked sound of your own (a guitar harmonic, a kalimba, a plucked rubber band) into slot 1, the branches, and trim it with the S and E handles to a clean attack. Choose the forked rule and three-fold symmetry: the plant now walks through your pluck as a slowly growing melody.", "Load a long hummed or bowed note into slot 2 (trunk and boughs) and a field recording of wind or traffic into slot 7 (the air bed), set readers to two and the tempo low. Let it run for ten minutes and only prune when it gets too busy: the piece rewards both listening and ignoring.", "Record the sound of real secateurs or scissors into slot 5 and a few glass or bell taps into slot 6. Now each cut you make sounds like your own garden, and the falling petals play your bells at the pitches of the branches you removed."],
"manifesto": {"name": "L-systems as a generative music method: a small rewriting grammar grows a branching structure that is read as music and tended rather than composed", "short": "L-systems and pruning", "author": "Inspired by L-systems, introduced by the botanist Aristid Lindenmayer in 1968, and by later work that reads L-systems as musical scores", "year": "1968 (L-systems); 1986 onwards (L-systems read as music)", "where": "Theoretical biology, computer graphics and generative music",
"ideas": ["In our words: an L-system starts from one symbol (the axiom) and rewrites every symbol at the same time, generation after generation, using a short set of rules.", "In our words: with symbols that mean 'draw forward', 'turn left', 'turn right', 'remember this point' and 'go back to it', a rule of a few characters grows convincing ferns, weeds and trees.", "In our words: because the growth is parallel and recursive, a tiny change to the rule or to the angle changes the whole plant, which is what makes it a good generative system: small instructions, large unpredictable results.", "In our words: read as music, the turtle's path becomes a melody (turns are pitch steps, forward moves are notes, brackets are phrases and breaths), so the shape of the plant and the shape of the music are the same thing.", "In our words: generative composers often describe their role as gardening rather than architecture: setting up a system, letting it grow, and shaping it by tending, pruning and choosing, instead of designing every note."],
"quotes": [],
"system": "The plant is a tree of segments. Each season (every N bars while PLAY runs, or when you water it) every tip that is not asleep and is shallower than the DEEPEST GENERATION is rewritten by the rule: fern (X to F[+X]F[-X]+X), forked (X to F[+X][-X]), weeping (X to F[-X]+X), reed (X to F[+X]X) or bush (X to F[+X][-X][X]). Branch angle and length scale the turns and stems, wildness adds random bends and missing branches, and growth stops at the segment limit. The plant is read depth first, exactly in the order the bracketed rule string is written. Each segment carries a scale degree: a turn to the left adds one or two degrees, a turn to the right takes them away, straight on adds one; degrees fold into the PITCH RANGE. Depth chooses the voice: trunk and boughs (generations 0 and 1) on slot 2, branches on slot 1, the deepest tips on slot 3 as blossom, new buds on slot 4. With two or three readers, the extra walkers start part of the way through the walk an octave higher. A swipe that crosses a segment removes it and everything beyond it: slot 5 plays the snip, slot 6 plays up to ten of the removed notes as falling petals, and the cut point sleeps for the chosen number of seasons. Slot 7 is a long air bed under everything while PLAY runs.",
"dubious": "The rules here are simplified to rewrite only the tips, which gives the same plants as the classic bracketed rules for these shapes. The mapping from turns to pitches is one of many possible readings, chosen for this tool."},
"design": {"name": "Kamon, Japanese family crests: plants, objects and patterns stylised into flat, symmetrical emblems, usually inside a circle, in one colour on a plain ground, constructed with compass and ruler", "short": "Japanese family crests (kamon)", "who": "Crest designers and craftspeople of Japan, recorded in crest pattern books", "era": "from the 12th century; standardised in the Edo period (1603 to 1868)",
"hallmarks": ["A single emblem in flat black (or one colour) on a plain ground, enclosed by a thin or doubled circle; here the plant grows in black inside a doubled ring on pale paper.", "Strict symmetry, often mirrored or turned in three or more equal parts; here the symmetry setting mirrors the plant or repeats it three times around the centre.", "Plants simplified into clean lines and small solid shapes, with one accent such as a red seal; here branches become ink strokes of decreasing weight, blossoms small five-petal marks and the tool number a vermilion seal."],
"works": ["Look up crest pattern books (mon-cho) from the Edo period in museum and library collections", "Search museum collections for formal kimono decorated with family crests", "Look up compass-and-ruler construction drawings for crest designs"]}}
*/
/*CSS
:root{--bg:#f2eee4;--fg:#1b1a18;--acc:#c4412b;--bar-bg:#1b1a18;--bar-fg:#f2eee4;--bar-font:'Shippori Mincho',serif;--learn-font:'Shippori Mincho',serif;--learn-bg:#f6f3ec;--deck-bg:#f6f3ec;--deck-fg:#1b1a18}
#view{position:absolute;inset:0;overflow:hidden;background:#f2eee4}#cv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair}
#hint{position:absolute;left:50%;top:16px;transform:translateX(-50%);background:#f8f5ee;color:#1b1a18;font:600 16px 'Shippori Mincho',serif;padding:6px 18px;border:1px solid #1b1a18;pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear{position:absolute;left:20px;top:20px;z-index:21;font:600 13px 'Shippori Mincho',serif;letter-spacing:.12em;background:#f8f5ee;color:#1b1a18;border:1px solid #1b1a18;padding:4px 12px;cursor:pointer}
#side{position:absolute;left:0;top:0;bottom:0;width:330px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:56px 14px 14px;background:#f6f3ec;border-right:1px solid #1b1a18;font:13px 'Shippori Mincho',serif;color:#1b1a18}#side.open{transform:none}
#side h3{font:800 14px 'Shippori Mincho',serif;color:#c4412b;margin:14px 0 4px;letter-spacing:.14em;border-bottom:1px solid #1b1a18}
#side .mmx-ctl{grid-template-columns:130px 1fr 44px;font:12px 'Shippori Mincho',serif}#side .mmx-ctl select{grid-column:2/4;min-width:0}
#mm-learn-dlg h2{font:800 28px/1.2 'Shippori Mincho',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:66px;bottom:auto;left:auto;right:30px;transform:none}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Pruned Grammar: a plant grows inside a crest circle by a rewriting rule and is read aloud as music; swipe across a branch to prune it, tap a branch to hear it, tap the soil to water"></canvas>
<div id="hint">Swipe across a branch to prune it (tap a branch to hear it, tap the soil to water)</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><h3>GROWTH</h3><div id="c0"></div><h3>READING</h3><div id="c1"></div><h3>TEMPO, KEY, CREST</h3><div id="c2"></div><h3>LEVELS</h3><div id="c3"></div></div>
*/
const TAU=Math.PI*2,R=Math.random,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const st=MMX.bind({rule:'forked',angle:1,lenScale:1,wild:0.25,maxDepth:6,maxSeg:140,sleep:2,season:4,autoGrow:true,readers:1,noteDiv:2,rests:true,range:9,tempo:66,key:2,scale:'dorian',sym:1,branchLv:0.9,trunkLv:0.8,blossomLv:0.7,shearsLv:0.8,petalLv:0.6,airLv:0.4,lv:0.95});
const RULES={fern:{txt:'X \u2192 F[+X]F[\u2212X]+X',kids:[[25,0.72],[-25,0.72],[10,0.86]]},forked:{txt:'X \u2192 F[+X][\u2212X]',kids:[[27,0.74],[-27,0.74]]},weeping:{txt:'X \u2192 F[\u2212X]+X',kids:[[-38,0.8],[13,0.84]]},reed:{txt:'X \u2192 F[+X]X',kids:[[3,0.9],[22,0.6]]},bush:{txt:'X \u2192 F[+X][\u2212X][X]',kids:[[32,0.64],[-32,0.64],[2,0.72]]}};
const RK=Object.keys(RULES);
let cv,G,N={},touched=false,nodes=[],root=null,order=[],gen=0,pos=[0,0,0],stroke=null,petals=[],cuts=0,snips=0,waters=0,taps=0,level=0,lastFrame=0,lit=new Map(),nid=0,seasonT=0,grain=null;
function side(on){const s=MM.$('#side');s.classList.toggle('open',on??!s.classList.contains('open'));}
function touch(){if(!touched){touched=true;MM.$('#hint').classList.add('gone');}}
function beat(){return 60/MM.bpm;}
function semis(d){return MM.deg(d,st.scale,st.key)-(st.key>5?12:0);}
function fold(d){const r=Math.max(2,Math.round(st.range));return((d%r)+r)%r;}
/* ---------- the plant: a tree rewritten at its tips ---------- */
function node(parent,dAng,lenK){const n={id:nid++,parent,kids:[],depth:parent?parent.depth+1:0,ang:parent?parent.ang+dAng:-Math.PI/2,len:parent?parent.len*lenK:0.36,deg:parent?parent.deg+(Math.abs(dAng)<0.09?1:dAng>0?(Math.abs(dAng)>0.5?2:1):-(Math.abs(dAng)>0.5?2:1)):0,sleep:0,born:performance.now()/1000};if(parent)parent.kids.push(n);return n;}
function all(){const out=[];(function w(n){out.push(n);n.kids.forEach(w);})(root);return out;}
function plant(){nid=0;root=node(null);gen=0;grow(true);grow(true);grow(true);grow(true);}
function grow(quiet){const rule=RULES[st.rule]||RULES.forked,a=all(),tips=a.filter(n=>!n.kids.length);let count=a.length,added=0;const fresh=[];
  tips.sort(()=>R()-0.5).forEach(n=>{if(n.sleep>0){n.sleep--;return;}if(n.depth>=st.maxDepth)return;
    rule.kids.forEach(([deg,k])=>{if(count>=st.maxSeg)return;if(n.depth>0&&R()<st.wild*0.35)return;const j=(R()-0.5)*st.wild*0.5;fresh.push(node(n,(deg*Math.PI/180)*st.angle+j,k*st.lenScale*(1+(R()-0.5)*st.wild*0.3)));count++;added++;});});
  gen++;reorder();if(!quiet&&added){fresh.slice(0,6).forEach((n,i)=>MMX.fire(3,MM.now+0.03+i*0.09,{semis:semis(fold(n.deg))+12,gain:st.blossomLv*st.lv*0.5,maxDur:0.8,dest:N.mix}));}
  if(!quiet)MM.toast(added?`Generation ${gen}: ${added} new shoots (${count} segments)`:count>=st.maxSeg?'The crest is full: prune to make room':'Nothing to grow: every tip is asleep or at the deepest generation');return added;}
function reorder(){order=[];(function w(n){order.push(n);n.kids.forEach(k=>{w(k);});if(!n.kids.length&&st.rests)order.push(null);})(root);pos=pos.map(p=>p%Math.max(1,order.length));}
function ruleString(n){let s='F';n.kids.forEach(k=>{const d=k.ang-n.ang;s+='['+(Math.abs(d)<0.09?'':d>0?'+':'\u2212')+ruleString(k)+']';});return s;}
/* ---------- layout: crest coordinates to screen, with symmetry ---------- */
function geom(){const W=cv.w,H=cv.h,r=Math.min(W*0.4,H*0.43);return{W,H,cx:W*0.5,cy:H*0.47,r};}
function base(){return st.sym>=3?{x:0,y:0,s:0.55}:{x:0,y:0.86,s:1};}
function layout(){(function w(n,x,y){const b=base();n.x0=x;n.y0=y;n.x1=x+Math.cos(n.ang)*n.len*b.s;n.y1=y+Math.sin(n.ang)*n.len*b.s;n.kids.forEach(k=>w(k,n.x1,n.y1));})(root,base().x,base().y);}
function copies(){const s=Math.round(st.sym);if(s===2)return[{m:1,rot:0},{m:-1,rot:0}];if(s>=3)return Array.from({length:s},(_,k)=>({m:1,rot:k*TAU/s}));return[{m:1,rot:0}];}
function toScreen(x,y,c){const X=x*c.m,cs=Math.cos(c.rot),sn=Math.sin(c.rot);const xr=X*cs-y*sn,yr=X*sn+y*cs;return{x:G.cx+xr*G.r,y:G.cy+yr*G.r};}
/* ---------- sound ---------- */
function slotFor(n){if(n.depth<=1)return 1;if(!n.kids.length&&n.depth>=st.maxDepth)return 2;return 0;}
function voice(n,t,o){const s=slotFor(n),lvK=s===1?st.trunkLv:s===2?st.blossomLv:st.branchLv;const dur=beat()*(4/st.noteDiv)*(s===1?2.2:1.6);
  MMX.fire(s,t,Object.assign({semis:semis(fold(n.deg))+(s===1?-12:0),gain:lvK*st.lv,maxDur:dur,dest:N.mix,rev:0.35,pan:clamp(n.x1||0,-0.8,0.8)},o||{}));lit.set(n.id,1);}
function step(i,t,sd){const sub=Math.max(1,Math.round(4/st.noteDiv));if(i%sub)return;
  if(!order.length)return;const nR=Math.round(st.readers);for(let r=0;r<nR;r++){const L=order.length;if(pos[r]==null)pos[r]=Math.floor(L*r/nR);const n=order[pos[r]%L];pos[r]=(pos[r]+1)%L;if(n)voice(n,t,r?{semis:semis(fold(n.deg))+12*r-(slotFor(n)===1?12:0),gain:(r?0.55:1)*(slotFor(n)===1?st.trunkLv:st.branchLv)*st.lv}:null);}
  const bar=Math.floor(i/16);if(i%16===0){MMX.fire(6,t,{gain:st.airLv*st.lv,maxDur:beat()*4*1.25,fadeIn:0.9,fadeOut:0.9,dest:N.mix,semis:semis(0)});
    if(st.autoGrow&&bar>0&&bar%Math.max(1,Math.round(st.season))===0)setTimeout(()=>{grow(false);},Math.max(0,(t-MM.now)*1000));}}
/* ---------- the shears ---------- */
function cross(a,b,c,d){const r=(b.x-a.x)*(d.y-c.y)-(b.y-a.y)*(d.x-c.x);if(Math.abs(r)<1e-9)return false;const s=((c.x-a.x)*(d.y-c.y)-(c.y-a.y)*(d.x-c.x))/r,u=((c.x-a.x)*(b.y-a.y)-(c.y-a.y)*(b.x-a.x))/r;return s>=0&&s<=1&&u>=0&&u<=1;}
function snipAlong(p,q){if(!root)return false;layout();let best=null;const cs=copies();for(const n of all()){if(n===root&&!st.cutTrunk)continue;for(const c of cs){const A=toScreen(n.x0,n.y0,c),B=toScreen(n.x1,n.y1,c);if(cross(p,q,A,B)){if(!best||n.depth<best.n.depth)best={n,A,B};}}}
  if(!best)return false;cut(best.n,best.A);return true;}
function cut(n,at){const par=n.parent;if(!par)return;par.kids=par.kids.filter(k=>k!==n);par.sleep=Math.round(st.sleep);
  const lost=[];(function w(x){lost.push(x);x.kids.forEach(w);})(n);const t=MM.now+0.01;snips++;cuts+=lost.length;
  MMX.fire(4,t,{gain:st.shearsLv*st.lv,maxDur:0.5,dest:N.mix});
  lost.slice(0,10).sort((a,b)=>b.deg-a.deg).forEach((x,k)=>MMX.fire(5,t+0.08+k*0.075,{semis:semis(fold(x.deg))+12,gain:st.petalLv*st.lv*(1-k*0.07),maxDur:1.2,dest:N.mix,rev:0.4,pan:clamp((x.x1||0),-0.8,0.8)}));
  layout();lost.forEach(x=>{const c=copies()[0];const P=toScreen(x.x1,x.y1,c);petals.push({x:P.x,y:P.y,vx:(R()-0.5)*40,vy:-20-R()*30,life:1,rot:R()*TAU,col:x.depth>=st.maxDepth-1?'#c4412b':'#1b1a18'});});
  reorder();MM.toast(`Pruned ${lost.length} segment${lost.length>1?'s':''}; the cut sleeps ${par.sleep} season${par.sleep===1?'':'s'}`);}
function nearest(x,y){layout();let best=null,bd=16;const cs=copies();for(const n of all())for(const c of cs){const A=toScreen(n.x0,n.y0,c),B=toScreen(n.x1,n.y1,c);const vx=B.x-A.x,vy=B.y-A.y,L=vx*vx+vy*vy||1,t=clamp(((x-A.x)*vx+(y-A.y)*vy)/L,0,1),d=Math.hypot(A.x+vx*t-x,A.y+vy*t-y);if(d<bd){bd=d;best=n;}}return best;}
function water(){touch();waters++;const a=grow(false);if(a)MMX.fire(3,MM.now+0.02,{semis:semis(0)+24,gain:st.blossomLv*st.lv*0.4,maxDur:0.4,dest:N.mix});else MMX.fire(4,MM.now+0.02,{gain:st.shearsLv*st.lv*0.3,maxDur:0.1,rate:0.5,dest:N.mix});}
function hit(x,y,ph){if(!G)return;
  if(ph==='down'){touch();stroke={pts:[{x,y}],moved:0,cut:false};return;}
  if(!stroke)return;
  if(ph==='move'){const p=stroke.pts[stroke.pts.length-1],q={x,y};stroke.moved+=Math.hypot(q.x-p.x,q.y-p.y);stroke.pts.push(q);if(stroke.pts.length>40)stroke.pts.shift();if(stroke.moved>10&&snipAlong(p,q))stroke.cut=true;return;}
  if(ph==='up'){const S=stroke;stroke=null;if(S.moved<8){const n=nearest(x,y);if(n){taps++;voice(n,MM.now+0.01);MM.toast(`Generation ${n.depth}, degree ${fold(n.deg)+1} (${NM[((MM.deg(fold(n.deg),st.scale,st.key))%12+12)%12]})`);}
      else{const b=toScreen(base().x,base().y,{m:1,rot:0});if(st.sym<3&&y>b.y-12)water();else if(st.sym>=3&&Math.hypot(x-G.cx,y-G.cy)<G.r*0.1)water();else if(Math.hypot(x-G.cx,y-G.cy)>G.r*1.05)water();}}}}
/* ---------- drawing: a crest ---------- */
function makeGrain(W,H,vj){const c=document.createElement('canvas');c.width=Math.max(1,W|0);c.height=Math.max(1,H|0);const g=c.getContext('2d');g.fillStyle=vj?'#101412':'#f2eee4';g.fillRect(0,0,W,H);for(let i=0;i<W*H/60;i++){g.strokeStyle=vj?`rgba(255,255,255,${R()*0.03})`:`rgba(120,100,70,${R()*0.06})`;const x=R()*W,y=R()*H,a=R()*TAU,l=3+R()*12;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke();}return c;}
function flower(g,x,y,r,col){g.fillStyle=col;for(let k=0;k<5;k++){const a=k*TAU/5-Math.PI/2;g.beginPath();g.arc(x+Math.cos(a)*r*0.6,y+Math.sin(a)*r*0.6,r*0.5,0,TAU);g.fill();}g.fillStyle='#f2eee4';g.beginPath();g.arc(x,y,r*0.25,0,TAU);g.fill();}
function draw(ts){cv.fit();G=geom();const g=cv.g,vj=MMX.vjOn,{W,H,cx,cy,r}=G;const now=performance.now()/1000,dt=Math.min(0.05,lastFrame?now-lastFrame:0.016);lastFrame=now;
  const lv=MMX.level();level+=(lv.rms-level)*0.25;if(!grain||grain.width!==Math.round(W)||grain.vj!==vj){grain=makeGrain(W,H,vj);grain.vj=vj;}g.drawImage(grain,0,0,W,H);
  const ink=vj?'#ece6d6':'#1b1a18',red='#c4412b';if(!root)return;layout();
  // the double ring
  g.strokeStyle=ink;g.lineWidth=Math.max(3,r*0.022)*(1+(vj?level*2:0));g.beginPath();g.arc(cx,cy,r,0,TAU);g.stroke();g.lineWidth=Math.max(1,r*0.006);g.beginPath();g.arc(cx,cy,r*0.95,0,TAU);g.stroke();
  // soil line
  if(st.sym<3){const b=toScreen(0,base().y,{m:1,rot:0});g.strokeStyle=ink;g.lineWidth=2;const hw=Math.sqrt(Math.max(0,1-base().y*base().y))*r*0.95;g.beginPath();g.moveTo(cx-hw,b.y+2);g.lineTo(cx+hw,b.y+2);g.stroke();g.lineWidth=1;for(let k=-6;k<=6;k++){g.beginPath();g.moveTo(cx+k*hw/7,b.y+8);g.lineTo(cx+k*hw/7-6,b.y+14);g.stroke();}}
  else{g.fillStyle=ink;g.beginPath();g.arc(cx,cy,r*0.05,0,TAU);g.fill();}
  // branches
  const cs=copies();const list=all();for(const c of cs)for(const n of list){const A=toScreen(n.x0,n.y0,c),B=toScreen(n.x1,n.y1,c);const grow=clamp((now-n.born)/1.2,0,1),Lt=lit.get(n.id)||0;
    g.strokeStyle=Lt>0.05?red:ink;g.lineCap='round';g.lineWidth=Math.max(1,r*0.03*Math.pow(0.72,n.depth))*(1+Lt*0.8+(vj?level*1.5:0));g.beginPath();g.moveTo(A.x,A.y);g.lineTo(A.x+(B.x-A.x)*grow,A.y+(B.y-A.y)*grow);g.stroke();
    if(!n.kids.length&&grow>=1){if(n.depth>=st.maxDepth)flower(g,B.x,B.y,Math.max(3,r*0.018)*(1+Lt),Lt>0.05?red:(vj?'#e9a093':red));else{g.fillStyle=n.sleep>0?'#8b8577':ink;g.beginPath();g.arc(B.x,B.y,Math.max(1.5,r*0.007)*(1+Lt*2),0,TAU);g.fill();}}}
  lit.forEach((v,k)=>{v-=dt*1.8;if(v<=0)lit.delete(k);else lit.set(k,v);});
  // petals
  petals=petals.filter(p=>p.life>0);petals.forEach(p=>{p.vy+=60*dt;p.x+=p.vx*dt+Math.sin(now*3+p.rot)*0.6;p.y+=p.vy*dt;p.life-=dt*0.45;p.rot+=dt*2;g.save();g.translate(p.x,p.y);g.rotate(p.rot);g.globalAlpha=clamp(p.life,0,1);g.fillStyle=p.col;g.beginPath();g.ellipse(0,0,4,2,0,0,TAU);g.fill();g.restore();});g.globalAlpha=1;
  // the shears' path
  if(stroke&&stroke.pts.length>1){g.strokeStyle=red;g.lineWidth=2;g.setLineDash([6,4]);g.beginPath();stroke.pts.forEach((p,k)=>k?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.stroke();g.setLineDash([]);}
  // seal
  {const s=Math.min(54,r*0.16),x=cx+r*0.86,y=cy+r*0.86;g.fillStyle=red;g.fillRect(x,y,s,s);g.fillStyle='#f2eee4';g.font=`800 ${s*0.36}px 'Shippori Mincho'`;g.textAlign='center';g.fillText('148',x+s/2,y+s*0.62);}
  // captions
  if(!vj){g.fillStyle=ink;g.textAlign='left';g.font=`600 15px 'Shippori Mincho'`;g.fillText(`rule  ${RULES[st.rule].txt}`,24,H-52);g.font=`400 13px 'Shippori Mincho'`;
    g.fillText(`generation ${gen}  ·  ${list.length} / ${Math.round(st.maxSeg)} segments  ·  pruned ${cuts} in ${snips} cuts  ·  ${NM[st.key]} ${st.scale}  ·  ${Math.round(MM.bpm)} bpm`,24,H-32);
    const s=ruleString(root);g.font=`400 12px 'Shippori Mincho'`;g.fillStyle='#7a7366';g.fillText(s.length>150?s.slice(0,150)+' \u2026':s,24,H-14);
    g.textAlign='right';g.font=`800 13px 'Shippori Mincho'`;g.fillStyle=ink;g.fillText('PRUNED GRAMMAR',W-24,30);g.font=`400 12px 'Shippori Mincho'`;g.fillText(`season every ${Math.round(st.season)} bars · readers ${Math.round(st.readers)}`,W-24,48);}
  else{g.textAlign='center';g.fillStyle=`rgba(236,230,214,${0.25+level})`;g.font=`800 ${W*0.04}px 'Shippori Mincho'`;g.fillText('PRUNED GRAMMAR',W/2,H*0.97);}
  g.textAlign='left';}
/* ---------- built-in sounds ---------- */
const mk=(len,fn)=>{const c=MM.ctx,sr=c.sampleRate,b=c.createBuffer(1,(sr*len)|0,sr),d=b.getChannelData(0);let pk=0;for(let i=0;i<d.length;i++){const v=fn(i/sr,i);d[i]=Number.isFinite(v)?v:0;pk=Math.max(pk,Math.abs(d[i]));}for(let i=0;i<d.length;i++)d[i]*=0.8/(pk||1);return b;};
const D4=293.66;
const FBS={
  pluck:()=>mk(2,t=>{let v=0;for(let h=1;h<11;h++)v+=Math.sin(TAU*D4*h*(1+0.0007*h*h)*t)/h*Math.exp(-t*(1.2+h*0.7));return v*Math.min(1,t*900);}),
  bough:()=>mk(3,t=>{let v=0;const f=D4/2*(1+0.004*Math.sin(TAU*4.6*t));for(let h=1;h<9;h++)v+=Math.sin(TAU*f*h*t)/(h*1.2);return v*Math.min(1,t*3)*Math.min(1,(3-t)*2);}),
  blossom:()=>mk(2,t=>[1,2.76,5.4,8.93].reduce((v,p,k)=>v+Math.sin(TAU*D4*2*p*t)*Math.exp(-t*(1.5+k*1.6))/(k+1),0)),
  bud:()=>mk(0.6,t=>Math.sin(TAU*D4*4*t)*Math.exp(-t*9)+Math.sin(TAU*D4*6.1*t)*Math.exp(-t*16)*0.4),
  shears:()=>{let p=0;return mk(0.32,t=>{const a=t<0.05?Math.exp(-t*160):0,b=t>0.07&&t<0.13?Math.exp(-(t-0.07)*140):0;const x=R()*2-1,y=x-p;p=x;return y*(a+b*0.8)+Math.sin(TAU*4100*t)*(a+b)*0.4;});},
  petal:()=>mk(1.4,t=>[1,3.01,5.2].reduce((v,p,k)=>v+Math.sin(TAU*D4*2*p*t)*Math.exp(-t*(2.2+k*2))/(k+1.5),0)*Math.min(1,t*300)),
  air:()=>{let lp=0;return mk(4.5,t=>{lp+=((R()*2-1)-lp)*0.015;const pad=(Math.sin(TAU*D4/2*t)+0.6*Math.sin(TAU*D4*0.75*t)+0.4*Math.sin(TAU*D4*t*1.0015))*0.25;return (lp*3+pad)*Math.min(1,t*1.5)*Math.min(1,(4.5-t)*1.5);});}};
const cfg={bpm:66,div:4,step,draw,start:()=>{pos=pos.map((p,r)=>Math.floor(order.length*r/Math.max(1,Math.round(st.readers))));},stop:()=>{},onSamples:list=>{MMX.assign(list);},
  key:e=>{if(MMX.key(e))return;const k=e.key.toLowerCase();
    if(k==='g')side();else if(k==='w')water();else if(k==='x'){plant();MM.toast('Replanted: a seedling of four generations');}
    else if(k==='s'){st.sym=st.sym===1?2:st.sym===2?3:1;MMX.refresh();MM.toast(['','Single plant','Mirrored crest','Three-fold crest'][st.sym]);}
    else if(/^[1-5]$/.test(k)){st.rule=RK[+k-1];MMX.refresh();MM.toast(`Rule ${RULES[st.rule].txt} (${st.rule}): new growth follows it`);}},
  setup(){MM.ensure();const c=MM.ctx;N.mix=c.createGain();N.mix.connect(MM.out);Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());cv=MM.canvas('#cv');G=geom();plant();
    MMX.init({state:st,slots:[['Branches (most notes)','pluck'],['Trunk and boughs','bough'],['Blossom (deepest tips)','blossom'],['New buds','bud'],['Shears (snip)','shears'],['Falling petals','petal'],['Air bed','air']].map(([label,kind],i)=>({label,kind,rv:[0.35,0.3,0.4,0.3,0.05,0.45,0.4][i],gain:[0.85,0.8,0.7,0.6,0.8,0.6,0.5][i],dl:[0.12,0,0.15,0,0,0.1,0][i]})),
      onSlot:i=>{MMX.fire(i,MM.now+0.02,{maxDur:1.5,dest:N.mix});},onPreset:()=>{reorder();},factory:fac(),
      extra:{get:()=>({tree:ser(root),gen}),set:x=>{if(x&&x.tree){nid=0;root=de(x.tree,null);gen=x.gen||0;reorder();}}},
      keys:[['swipe across a branch','prune it (it falls as petals)'],['tap a branch','hear its note'],['tap the soil, or W','water: grow a generation now'],['1 to 5','rule: fern, forked, weeping, reed, bush'],['S','symmetry: single, mirrored, three-fold'],['X','replant a seedling'],['G','settings drawer'],['F','crest VJ view']],
      midiHelp:'Notes play the walk: the note number picks a segment of the plant (in reading order) and plays it. Note 36 (C2) waters the plant. CC 1 sets the tempo.',
      midi:(n,v,on)=>{if(!on)return;touch();if(n===36){water();return;}const L=order.filter(Boolean);if(L.length)voice(L[n%L.length],MM.now+0.01,{gain:v*1.2*st.lv});}});
    MMX.vj('#view');const C=[0,1,2,3].map(k=>MM.$('#c'+k));
    MMX.ctl(C[0],'rule',{type:'select',label:'Rule',options:RK.map(k=>[k,`${k}: ${RULES[k].txt}`])});
    MMX.ctl(C[0],'angle',{label:'Branch angle',min:0.3,max:2});MMX.ctl(C[0],'lenScale',{label:'Branch length',min:0.6,max:1.25});MMX.ctl(C[0],'wild',{label:'Wildness',min:0,max:1});
    MMX.ctl(C[0],'maxDepth',{label:'Deepest generation',min:2,max:8,step:1});MMX.ctl(C[0],'maxSeg',{label:'Segment limit',min:20,max:300,step:1});
    MMX.ctl(C[0],'sleep',{label:'Cut sleeps (seasons)',min:0,max:9,step:1});MMX.ctl(C[0],'season',{label:'Grow every (bars)',min:1,max:16,step:1});MMX.ctl(C[0],'autoGrow',{type:'check',label:'PLAY grows the plant'});
    MMX.ctl(C[1],'readers',{label:'Readers (walkers)',min:1,max:3,step:1,on:()=>{pos=[0,0,0].map((p,r)=>Math.floor(order.length*r/Math.max(1,Math.round(st.readers))));}});
    MMX.ctl(C[1],'noteDiv',{type:'select',label:'Note length',options:[[1,'quarter note'],[2,'eighth note'],[4,'sixteenth note']]});MMX.ctl(C[1],'rests',{type:'check',label:'Breath at each branch end',on:()=>root&&reorder()});
    MMX.ctl(C[1],'range',{label:'Pitch range (degrees)',min:3,max:16,step:1});
    MMX.ctl(C[2],'tempo',{label:'Tempo',min:30,max:140,step:1,cc:1,on:v=>MM.bpm=v});MMX.ctl(C[2],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});
    MMX.ctl(C[2],'scale',{type:'select',label:'Scale',options:[['dorian','dorian'],['major','major'],['minor','minor'],['lydian','lydian'],['penta','major pentatonic'],['hira','hirajoshi']]});
    MMX.ctl(C[2],'sym',{type:'select',label:'Crest symmetry',options:[[1,'single plant'],[2,'mirrored'],[3,'three-fold']]});
    [['branchLv','Branches'],['trunkLv','Trunk and boughs'],['blossomLv','Blossom and buds'],['shearsLv','Shears'],['petalLv','Petals'],['airLv','Air bed'],['lv','Level']].forEach(([k,l])=>MMX.ctl(C[3],k,{label:l,min:0,max:1.5}));
    MM.drag(MM.$('#cv'),hit);MM.$('#gear').onclick=()=>side();
  }};
function ser(n){return{a:+n.ang.toFixed(4),l:+n.len.toFixed(4),d:n.deg,s:n.sleep,k:n.kids.map(ser)};}
function de(o,parent){const n={id:nid++,parent,kids:[],depth:parent?parent.depth+1:0,ang:o.a,len:o.l,deg:o.d,sleep:o.s||0,born:0};if(parent)parent.kids.push(n);(o.k||[]).forEach(k=>de(k,n));return n;}
function fac(){const b0=JSON.parse(JSON.stringify(st)),P0=o=>({full:{params:Object.assign({},b0,o),extra:null}});
  return{'Forked crest (default)':{},'Fern, mirrored':P0({rule:'fern',sym:2,maxDepth:5}),'Weeping, slow and sparse':P0({rule:'weeping',tempo:48,noteDiv:1,season:8}),'Three-fold bush, two readers':P0({rule:'bush',sym:3,readers:2,maxDepth:5}),'Reed, wild and quick':P0({rule:'reed',wild:0.7,tempo:84,noteDiv:4,scale:'hira'})};}
MM.init(cfg);
