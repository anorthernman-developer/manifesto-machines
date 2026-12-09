/*META
{"title": "Oars and Current", "deep": true, "category": "nature/philosophy", "date": "2026-12-09", "interaction": "Rowing: a boat seen from above on a river, with the current always flowing past it in streamlines. Grab an oar (left or right) by its blade and pull it through the water in a stroke. Each drive of a stroke plays a phrase from that oar's slot, in the chosen scale. A stroke that goes with the current (downstream) glides and stays in tune; a stroke against the current (upstream) strains, bends and is slower. You cannot stop the current: it is a quiet generative bed that keeps flowing whether PLAY is on or off. Carved labels say what is up to you (the stroke) and what is not (the current)", "interaction_family": "Rowing (pulling oars in a current)", "kicker": "NATURE AND PHILOSOPHY · STOICISM: WHAT IS UP TO US AND WHAT IS NOT", "bpm": 66, "idea": "Stoic philosophy draws a line between what is up to us (our own choices, judgements and efforts) and what is not (the weather, other people, the course of events). In our words, the advice is to put your effort into the first and meet the second calmly. Oars and Current puts you in a boat on a river. The current always flows: that is what is not up to you, a quiet generative bed. The stroke is up to you. Grab an oar and pull it through the water: each drive plays a phrase in the chosen scale. A stroke with the current glides and stays in tune; a stroke against it strains, bends and is slower.", "controls": "6 slots (left oar phrase, right oar phrase, the current bed, strain, river birds, eddy); current strength, strain (how much an upstream stroke bends), phrase length, glide (how smooth a downstream stroke is), tempo, key and scale; levels; a full-screen carved-stone VJ view.", "how": "A boat seen from above sits on a river, and the current always flows from the top of the screen to the bottom in streamlines. Press on the blade of an oar (left or right) and pull it through the water along the boat, as in a rowing stroke. Each drive plays a short phrase from that oar's slot in the chosen scale: pull the blade downstream, with the current, and the phrase glides and stays in tune; pull it upstream, against the current, and the phrase strains, bends in pitch and is slower. Keep pulling back and forth and the drives alternate. You cannot stop the current: it keeps flowing as a quiet generative bed, with occasional river sounds, whether PLAY is on or off; PLAY makes the bed fuller. The carved labels say THE STROKE IS UP TO YOU and THE CURRENT IS NOT. 1 and 2 row the left and right oars from the keyboard. Settings (G) hold the current, strain, phrase and key; the deck (D) holds your sounds with the S and E trim handles; F is full screen.", "play": "Rowing is a rhythm of effort and release in moving water. You cannot choose the current, only how you row in it. Here the river is a quiet generative bed you never control, and your strokes are the phrases you choose: row with the flow for smooth, in-tune phrases, or pull against it and hear the strain and the bend. The contrast between the two is the lesson: put your effort into the stroke.", "fonts": "family=Cinzel:wght@400;600;700&family=EB+Garamond:ital,wght@0,400;0,500;1,400", "try": ["Record two short phrases of your own voice or an instrument (a hummed line, a spoken sentence, a guitar phrase) and load them into slots 1 and 2, the left and right oars, trimmed with S and E. Each stroke now rows your own phrases, gliding with the current or straining against it.", "Load a river or sea recording into slot 3, the current bed, and turn the current strength up: the thing you cannot control becomes your own water.", "Load a creaking sound (a wooden chair, a door) into slot 4, the strain, and row against the current: every upstream stroke creaks with effort."], "manifesto": {"name": "Stoicism and the dichotomy of control: some things are up to us and some are not", "short": "Stoicism: up to us or not", "author": "Inspired by Stoic philosophy, especially the distinction between what is in our power and what is not", "year": "3rd century BC (founding of the Stoa) to the 2nd century AD", "where": "Athens and Rome", "ideas": ["In our words: some things are up to us, such as our own judgements, choices, desires and efforts, and some are not, such as the body, property, reputation, the weather and what other people do.", "In our words: trouble comes from treating what is not up to us as if it were, and from neglecting what is.", "In our words: the advice is to work carefully on what is up to us and to accept calmly what is not, without pretending it does not matter.", "In our words: the Stoics often compared life to a voyage: you cannot command the wind, but you can set the sail and steer.", "In our words: practice matters more than theory: the distinction is something to use, again and again, in ordinary actions."], "quotes": [], "system": "A boat seen from above lies along the river, bow upstream (towards the top). Two oars pivot at the oarlocks on the left and right sides. Grabbing an oar blade and dragging moves the blade along the river: the oar swings about its oarlock. The drag is measured along the current (down the screen). Every time the blade has travelled one STROKE LENGTH in one direction, that is a drive: a downstream drive (with the current) plays the oar's phrase gliding and in tune; an upstream drive (against the current) plays it slower (stretched by the STRAIN setting), with a pitch bend that sags and recovers, a darker filter and the strain sound (slot 4) under it. The phrase is a few scale degrees from the chosen key and scale, read from the oar's slot (1 left, 2 right), each note starting further into the trimmed region. The current is a looping bed (slot 3) whose level follows CURRENT STRENGTH; it flows whether PLAY is on or off, but is quieter when stopped. River birds (slot 5) and eddies (slot 6) appear now and then in the bed when PLAY is on. Streamlines on the water show the current's speed.", "dubious": "The Stoics wrote about judgements and actions, not music or rowing; the boat and the current are our image for the distinction."}, "design": {"name": "Roman inscriptional capitals: carved square capitals on weathered stone, with small triangular interpuncts between words", "short": "Roman inscriptional capitals", "who": "Roman stone-cutters and letter-cutters working for public monuments", "era": "1st century BC to 3rd century AD", "hallmarks": ["Square capitals with modulated thick and thin strokes, bracketed serifs and carefully proportioned letters, carved into stone with a V-shaped cut that catches light and shadow; here the title and labels are carved capitals with a shadow and highlight to suggest the cut.", "Small triangular dots (interpuncts) set at mid-height between words; here the labels read THE · STROKE · IS · UP · TO · YOU.", "Weathered stone: mottled, pitted surfaces, chips at the edges and faint ruled guide lines left by the cutter; here the background is a slab of weathered stone and the river is a channel cut through it."], "works": ["Search museum collections for Roman inscriptions and milestone stones with square capitals", "Look up the proportions and serifs of Roman inscriptional capitals and the use of interpuncts", "Search for Roman river boats and oared vessels in archaeological collections"]}}
*/
/*CSS
:root{--bg:#b9b0a0;--fg:#2b2620;--acc:#7a2e22;--bar-bg:#2b2620;--bar-fg:#e8e0cf;--bar-font:'Cinzel',serif;--learn-font:'EB Garamond',Georgia,serif;--learn-bg:#e6dfcf;--learn-fg:#2b2620;--deck-bg:#e6dfcf;--deck-fg:#2b2620}
#view{position:absolute;inset:0;overflow:hidden;background:#b9b0a0}#cv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
#hint{position:absolute;left:50%;top:12px;transform:translateX(-50%);background:#e6dfcf;color:#2b2620;font:600 17px 'Cinzel',serif;padding:6px 18px;border:2px solid #2b2620;pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear{position:absolute;left:12px;top:12px;z-index:21;font:600 12px 'Cinzel',serif;letter-spacing:.1em;background:#e6dfcf;color:#2b2620;border:2px solid #2b2620;padding:4px 10px;cursor:pointer}
#side{position:absolute;left:0;top:0;bottom:0;width:320px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:50px 14px 14px;background:#e6dfcf;border-right:6px solid #2b2620;font:400 15px 'EB Garamond',serif;color:#2b2620}#side.open{transform:none}
#side h3{font:600 16px 'Cinzel',serif;color:#7a2e22;margin:12px 0 4px;border-bottom:2px solid #2b2620}
#side .mmx-ctl{grid-template-columns:120px 1fr 44px;font:400 14px 'EB Garamond',serif}#side .mmx-ctl select{grid-column:2/4;min-width:0}
#side .bt{display:flex;gap:4px;flex-wrap:wrap;margin:6px 0}#side .bt button{font:600 11px 'Cinzel',serif;border:2px solid #2b2620;background:#d8cfbc;color:#2b2620;padding:4px 8px;cursor:pointer}#side .bt button:hover{background:#7a2e22;color:#fff}
#mm-learn-dlg h2{font:600 30px/1.1 'Cinzel',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Oars and Current: a boat seen from above on a river carved in stone; pull an oar through the water to row a phrase, with or against the current"></canvas>
<div id="hint">Pull an oar through the water</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><div class="bt"><button id="b-1">1 · ROW LEFT</button><button id="b-2">2 · ROW RIGHT</button><button id="b-a">AGAINST (KEYBOARD)</button></div>
<h3>The current</h3><div id="c0"></div><h3>The stroke</h3><div id="c1"></div><h3>Key</h3><div id="c2"></div><h3>Levels</h3><div id="c3"></div></div>
*/
const TAU=Math.PI*2,R=Math.random,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const st=MMX.bind({current:0.6,strain:0.5,phrase:4,glide:0.6,tempo:66,key:2,scale:'dorian',oars:0.9,bed:0.5,strainLv:0.5,birds:0.3,lv:0.95});
let N={},cv,G=null,touched=false,oarA=[0.35,-0.35],drag=null,strokes=[],withN=0,againstN=0,lines=[],stone=null,flow=0,level=0,lastFrame=0,bedSrc=null,splashes=[],kbdAgainst=false;
function side(on){const s=MM.$('#side');s.classList.toggle('open',on??!s.classList.contains('open'));}
function touch(){if(!touched){touched=true;MM.$('#hint').classList.add('gone');}}
function semis(d){return MM.deg(d,st.scale,st.key)-(st.key>5?12:0);}
function geom(){const W=cv.w,H=cv.h,rw=Math.min(W*0.62,H*1.1),rx=(W-rw)/2,bx=W/2,by=H*0.5,bl=Math.min(H*0.42,rw*0.55),bwid=bl*0.26;return{W,H,rx,rw,bx,by,bl,bwid,lockL:{x:bx-bwid*0.9,y:by},lockR:{x:bx+bwid*0.9,y:by},oarLen:rw*0.36};}
/* oar blade position: angle a from perpendicular; positive a swings the blade downstream (down) */
function blade(k){const L=k?G.lockR:G.lockL,a=oarA[k],side=k?1:-1;return{x:L.x+side*Math.cos(a)*G.oarLen,y:L.y+Math.sin(a)*G.oarLen};}
function makeStone(){const c=document.createElement('canvas');c.width=640;c.height=400;const g=c.getContext('2d'),r=MM.rng(140);g.fillStyle='#c3baa8';g.fillRect(0,0,640,400);
  for(let i=0;i<2600;i++){const v=r();g.fillStyle=v<0.5?`rgba(90,80,65,${r()*0.18})`:`rgba(255,250,240,${r()*0.16})`;g.beginPath();g.ellipse(r()*640,r()*400,r()*6+1,r()*3+0.5,r()*3,0,TAU);g.fill();}
  for(let i=0;i<40;i++){g.strokeStyle=`rgba(70,60,50,${0.08+r()*0.12})`;g.lineWidth=r()*1.2;g.beginPath();let x=r()*640,y=r()*400;g.moveTo(x,y);for(let j=0;j<5;j++){x+=(r()-0.5)*80;y+=(r()-0.5)*40;g.lineTo(x,y);}g.stroke();}
  stone=c;}
function makeLines(){lines=[];const r=MM.rng(77);for(let i=0;i<26;i++)lines.push({x:r(),y:r(),len:0.04+r()*0.1,sp:0.6+r()*0.8});}
/* ---------- strokes ---------- */
const PHRASES=[[0,2,4,2,1,0],[4,3,2,0,2,4],[2,4,5,4,2,0]];
function strokeSound(k,dir,power){const against=dir<0,t=MM.now+0.01,bl=60/MM.bpm,n=Math.max(2,Math.round(st.phrase)),ph=PHRASES[k%PHRASES.length];
  const spacing=bl*(against?0.5*(1+st.strain*0.8):0.5*(1-st.glide*0.3));
  for(let j=0;j<n;j++){const d=ph[(j+(k?2:0))%ph.length]+(k?0:0);const o={pos:j/n*0.8,dur:spacing*(against?1.1:0.95),gain:st.oars*st.lv*clamp(0.55+power*0.5,0.55,1.1)*(j===0?1:0.85),semis:semis(d),pan:k?0.35:-0.35,dest:N.mix,rev:0.25,fadeIn:against?0.04:0.01};
    if(against)o.cut=1800-800*st.strain;const v=MMX.fire(k,t+j*spacing,o);
    if(against&&v&&v.s){const pr=v.s.playbackRate,tt=t+j*spacing;try{const base=pr.value;pr.setValueAtTime(base,tt);pr.linearRampToValueAtTime(base*Math.pow(2,-st.strain*0.9/12),tt+spacing*0.6);pr.linearRampToValueAtTime(base*Math.pow(2,-st.strain*0.2/12),tt+spacing*1.1);}catch(e){}}}
  if(against)MMX.fire(3,t,{gain:st.strainLv*st.lv*0.8,maxDur:0.6,rate:0.8+k*0.1,dest:N.mix});
  if(against)againstN++;else withN++;const b=blade(k);splashes.push({x:b.x,y:b.y,life:1,against});strokes.push({k,against,life:1});}
function keyRow(k,against){touch();oarA[k]=clamp(oarA[k]+(against?-0.5:0.5),-1.1,1.1);strokeSound(k,against?1*-1:1,0.8);}
/* ---------- pointer ---------- */
function hit(x,y,ph){if(!G)return;
  if(ph==='down'){let best=-1,bd=1e9;for(let k=0;k<2;k++){const b=blade(k),d=Math.hypot(x-b.x,y-b.y);if(d<bd){bd=d;best=k;}}
    if(bd>Math.max(40,G.oarLen*0.35)){ // maybe grab the shaft
      for(let k=0;k<2;k++){const L=k?G.lockR:G.lockL,b=blade(k);const d=distSeg(x,y,L.x,L.y,b.x,b.y);if(d<18){best=k;bd=0;}}}
    if(bd>Math.max(40,G.oarLen*0.35)){drag=null;return;}
    touch();drag={k:best,y,acc:0,last:0,ly:y};return;}
  if(!drag)return;
  if(ph==='move'){const dy=y-drag.ly;drag.ly=y;const k=drag.k;oarA[k]=clamp(oarA[k]+dy/(G.oarLen*0.9),-1.1,1.1);
    if(drag.last!==0&&Math.sign(dy)!==Math.sign(drag.last)&&Math.abs(dy)>1)drag.acc=0;if(Math.abs(dy)>0.5)drag.last=Math.sign(dy);
    drag.acc+=dy;const th=Math.max(36,G.bl*0.16);
    if(drag.acc>th){drag.acc-=th;strokeSound(k,1,Math.min(1,Math.abs(dy)/12+0.4));}else if(drag.acc<-th){drag.acc+=th;strokeSound(k,-1,Math.min(1,Math.abs(dy)/12+0.4));}
    return;}
  if(ph==='up'){drag=null;}}
function distSeg(px,py,x1,y1,x2,y2){const dx=x2-x1,dy=y2-y1,L=dx*dx+dy*dy||1;let t=((px-x1)*dx+(py-y1)*dy)/L;t=clamp(t,0,1);return Math.hypot(px-(x1+t*dx),py-(y1+t*dy));}
/* ---------- transport ---------- */
let ambT=0;
function step(i,t,sd){if(i%8===0&&R()<st.birds*0.6)MMX.fire(4,t+R()*sd*4,{gain:st.birds*st.lv*0.6,maxDur:1.2,semis:semis(Math.floor(R()*5)+7),pan:R()*1.6-0.8,dest:N.mix,rev:0.4});
  if(i%16===12&&R()<0.5)MMX.fire(5,t,{gain:st.bed*st.lv*0.5,maxDur:1.5,dest:N.mix,rev:0.3});}
/* ---------- drawing ---------- */
function carved(g,text,x,y,size,align='left',col='#2b2620'){g.font=`600 ${size}px Cinzel`;g.textAlign=align;g.fillStyle='rgba(255,250,240,.55)';g.fillText(text,x+size*0.04,y+size*0.05);g.fillStyle='rgba(0,0,0,.35)';g.fillText(text,x-size*0.03,y-size*0.04);g.fillStyle=col;g.fillText(text,x,y);}
function draw(ts){cv.fit();G=geom();if(!stone)makeStone();if(!lines.length)makeLines();const g=cv.g,{W,H,rx,rw,bx,by,bl,bwid}=G,vj=MMX.vjOn,lv=MMX.level();level+=(lv.rms-level)*0.25;const now=performance.now()/1000,dt=Math.min(0.1,lastFrame?now-lastFrame:0.016);lastFrame=now;
  g.drawImage(stone,0,0,W,H);if(vj){g.fillStyle='rgba(20,16,12,.6)';g.fillRect(0,0,W,H);}
  // river channel
  const bank=(x,s)=>{return rx+(s?rw:0)+Math.sin(x*0.01)*0;};
  g.save();g.beginPath();g.moveTo(rx,0);for(let y=0;y<=H;y+=10)g.lineTo(rx+Math.sin(y*0.012)*14+Math.sin(y*0.031)*6,y);g.lineTo(rx+rw,H);for(let y=H;y>=0;y-=10)g.lineTo(rx+rw+Math.sin(y*0.012+2)*14+Math.sin(y*0.03)*6,y);g.closePath();
  const wg=g.createLinearGradient(rx,0,rx+rw,0);wg.addColorStop(0,vj?'#0f2a33':'#4f7f86');wg.addColorStop(0.5,vj?'#1b4250':'#6f9ea1');wg.addColorStop(1,vj?'#0f2a33':'#4a7a82');g.fillStyle=wg;g.fill();
  g.strokeStyle=vj?'rgba(200,220,220,.4)':'#3a332a';g.lineWidth=3;g.stroke();g.clip();
  // streamlines flowing down
  flow+=dt*(20+st.current*120);lines.forEach(l=>{const x=rx+l.x*rw;let y=((l.y*H+flow*l.sp)%(H+60))-30;g.strokeStyle=vj?'rgba(190,230,235,.35)':'rgba(235,250,250,.45)';g.lineWidth=1.5;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+6,y+l.len*H*0.5,x,y+l.len*H);g.stroke();});
  // eddies
  splashes=splashes.filter(s=>{s.life-=0.02;if(s.life<=0)return false;g.globalAlpha=s.life;g.strokeStyle=s.against?'#f1d8c0':'#eafafa';g.lineWidth=1.5;for(let q=0;q<3;q++){g.beginPath();g.ellipse(s.x,s.y,(1-s.life)*40+q*8,(1-s.life)*18+q*4,0,0,TAU);g.stroke();}g.globalAlpha=1;return true;});
  g.restore();
  // current arrow
  g.strokeStyle=vj?'#cfe':'#2b2620';g.fillStyle=g.strokeStyle;g.lineWidth=2;const ax=rx+rw*0.1;g.beginPath();g.moveTo(ax,H*0.12);g.lineTo(ax,H*0.24);g.stroke();g.beginPath();g.moveTo(ax-7,H*0.24-8);g.lineTo(ax+7,H*0.24-8);g.lineTo(ax,H*0.24+4);g.closePath();g.fill();
  // boat
  g.save();g.translate(bx,by);g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(6,8,bwid*1.1,bl*0.52,0,0,TAU);g.fill();
  g.beginPath();g.moveTo(0,-bl/2);g.quadraticCurveTo(bwid*1.3,-bl*0.1,bwid*0.9,bl*0.36);g.quadraticCurveTo(0,bl*0.58,-bwid*0.9,bl*0.36);g.quadraticCurveTo(-bwid*1.3,-bl*0.1,0,-bl/2);g.closePath();
  g.fillStyle=vj?'#8a5a34':'#9c6a3c';g.fill();g.strokeStyle='#2b2620';g.lineWidth=2.5;g.stroke();
  g.beginPath();g.moveTo(0,-bl/2+8);g.quadraticCurveTo(bwid*0.9,-bl*0.08,bwid*0.6,bl*0.32);g.quadraticCurveTo(0,bl*0.46,-bwid*0.6,bl*0.32);g.quadraticCurveTo(-bwid*0.9,-bl*0.08,0,-bl/2+8);g.closePath();g.fillStyle=vj?'#3a2a1c':'#5e3d22';g.fill();g.stroke();
  for(let j=-1;j<=1;j++){g.fillStyle='#8a5a34';g.fillRect(-bwid*0.62,j*bl*0.18-3,bwid*1.24,6);g.strokeRect(-bwid*0.62,j*bl*0.18-3,bwid*1.24,6);}
  g.restore();
  // oars
  for(let k=0;k<2;k++){const L=k?G.lockR:G.lockL,b=blade(k);g.strokeStyle='#2b2620';g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(L.x,L.y);g.lineTo(b.x,b.y);g.stroke();g.strokeStyle='#b98a55';g.lineWidth=5.5;g.stroke();
    const a=Math.atan2(b.y-L.y,b.x-L.x);g.save();g.translate(b.x,b.y);g.rotate(a);g.fillStyle=drag&&drag.k===k?'#e0b070':'#c79a62';g.beginPath();g.ellipse(10,0,26,11,0,0,TAU);g.fill();g.strokeStyle='#2b2620';g.lineWidth=2;g.stroke();g.restore();
    g.fillStyle='#2b2620';g.beginPath();g.arc(L.x,L.y,5,0,TAU);g.fill();}
  // stroke labels near blades
  strokes=strokes.filter(s=>s.life>0.02);strokes.forEach(s=>s.life*=0.97);
  // carved inscriptions on the stone banks (shrunk to fit the bank)
  if(!vj){const fit=(text,max,size,font)=>{let s=size;g.font=font(s);while(g.measureText(text).width>max&&s>8){s-=0.5;g.font=font(s);}return s;};
    const CF=s=>`600 ${s}px Cinzel`,IF=s=>`italic ${s}px 'EB Garamond'`;const lw=rx-30,rw2=W-(rx+rw)-30;
    carved(g,'OARS · AND · CURRENT',16,H*0.12,fit('OARS · AND · CURRENT',lw,Math.min(32,W*0.025),CF));
    g.fillStyle='#2b2620';g.textAlign='left';g.font=IF(fit('Stoicism: what is up to us, and what is not',lw,Math.min(16,W*0.012),IF));g.fillText('Stoicism: what is up to us, and what is not',16,H*0.12+26);
    carved(g,'THE · STROKE · IS ·',16,H*0.47,fit('THE · STROKE · IS · UP · TO · YOU',lw,Math.min(22,W*0.017),CF));
    carved(g,'UP · TO · YOU',16,H*0.47+Math.min(30,W*0.023),fit('THE · STROKE · IS · UP · TO · YOU',lw,Math.min(22,W*0.017),CF));
    g.fillStyle='#2b2620';g.font=IF(fit('against it, it strains and bends.',lw,Math.min(15,W*0.011),IF));g.fillText('Each pull is a phrase: with the',16,H*0.47+Math.min(60,W*0.046));g.fillText('current it glides; against it, it',16,H*0.47+Math.min(80,W*0.061));g.fillText('strains and bends.',16,H*0.47+Math.min(100,W*0.076));
    const rxr=rx+rw+18;carved(g,'THE · CURRENT ·',rxr,H*0.47,fit('THE · CURRENT · IS · NOT',rw2,Math.min(22,W*0.017),CF));
    carved(g,'IS · NOT',rxr,H*0.47+Math.min(30,W*0.023),fit('THE · CURRENT · IS · NOT',rw2,Math.min(22,W*0.017),CF));
    g.font=IF(fit('It keeps flowing: a quiet bed you cannot stop.',rw2,Math.min(15,W*0.011),IF));g.fillStyle='#2b2620';g.fillText('It keeps flowing: a quiet bed',rxr,H*0.47+Math.min(60,W*0.046));g.fillText('you cannot stop.',rxr,H*0.47+Math.min(80,W*0.061));
    g.textAlign='center';g.font=`600 ${Math.min(14,W*0.011)}px Cinzel`;g.fillStyle='#eafafa';g.fillText(`WITH · THE · CURRENT · ${withN}     AGAINST · THE · CURRENT · ${againstN}     ${NM[st.key]} · ${st.scale.toUpperCase()}`,W/2,H-18);}
  if(vj){carved(g,'OARS · AND · CURRENT',W/2,H*0.95,W*0.05,'center','#e8e0cf');}
  // bed level
  if(N.bed)N.bed.gain.setTargetAtTime(st.bed*st.lv*st.current*(MM.playing?0.9:0.45),MM.now,0.5);
  g.textAlign='left';}
const mk=(len,fn)=>{const c=MM.ctx,sr=c.sampleRate,b=c.createBuffer(1,(sr*len)|0,sr),d=b.getChannelData(0);let pk=0;for(let i=0;i<d.length;i++){const v=fn(i/sr,i);d[i]=Number.isFinite(v)?v:0;pk=Math.max(pk,Math.abs(d[i]));}for(let i=0;i<d.length;i++)d[i]*=0.8/(pk||1);return b;};
const A3=220;
const FBS={
  oarL:()=>{let ph=0;const sr=MM.ctx.sampleRate;return mk(3,t=>{const f=A3*(1+0.004*Math.sin(TAU*4.5*t));ph+=TAU*f/sr;let v=0;for(let h=1;h<12;h++)v+=Math.sin(h*ph)/Math.pow(h,1.2);return v*Math.min(1,t*6);});},
  oarR:()=>{let ph=0;const sr=MM.ctx.sampleRate;return mk(3,t=>{const f=A3*1.5*(1+0.003*Math.sin(TAU*5*t));ph+=TAU*f/sr;return (Math.sin(ph)+0.25*Math.sin(2*ph)+0.1*Math.sin(4*ph))*Math.min(1,t*10)*(0.8+0.2*Math.sin(TAU*0.5*t));});},
  current:()=>{let a=0,b=0;return mk(6,t=>{const n=R()*2-1;a+=0.03*(n-a);b+=0.004*(n-b);const gurgle=Math.sin(TAU*(300+80*Math.sin(TAU*2.3*t))*t)*Math.max(0,Math.sin(TAU*3.1*t))**6*0.15;return a*2.2+b*6*(0.7+0.3*Math.sin(TAU*0.2*t))+gurgle;});},
  creak:()=>{let ph=0;const sr=MM.ctx.sampleRate;return mk(0.7,t=>{const f=140+60*Math.sin(TAU*3*t)+200*t;ph+=TAU*f/sr;return (Math.sign(Math.sin(ph))*0.35+(R()-0.5)*0.3)*Math.exp(-t*3)*(0.5+0.5*Math.sin(TAU*17*t))*Math.min(1,t*60);});},
  bird:()=>mk(0.6,t=>Math.sin(TAU*(2200*t+300*Math.sin(TAU*18*t)/18))*Math.exp(-t*5)*Math.min(1,t*200)*(t%0.2<0.12?1:0.2)),
  eddy:()=>{let lp=0;return mk(1.5,t=>{lp+=0.08*((R()*2-1)-lp);return lp*3*Math.sin(Math.PI*t/1.5)+Math.sin(TAU*(180-60*t)*t)*0.3*Math.exp(-t*2);});}};
const cfg={bpm:66,div:4,step,draw,start:()=>{},stop:()=>{},onSamples:list=>{MMX.assign(list);},
  key:e=>{if(MMX.key(e))return;const k=e.key.toLowerCase();if(k==='g')side();else if(k==='1')keyRow(0,e.shiftKey);else if(k==='2')keyRow(1,e.shiftKey);},
  setup(){MM.ensure();const c=MM.ctx;N.mix=c.createGain();N.mix.connect(MM.out);Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());cv=MM.canvas('#cv');G=geom();makeStone();makeLines();
    N.bed=c.createGain();N.bed.gain.value=0;N.bed.connect(N.mix);const bedBuf=()=>MMX.buf(2);bedSrc=c.createBufferSource();bedSrc.buffer=MM.fb.current;bedSrc.loop=true;bedSrc.connect(N.bed);bedSrc.start();
    MMX.init({state:st,slots:[['Left oar phrase (pitched)','oarL'],['Right oar phrase (pitched)','oarR'],['The current (bed)','current'],['Strain (creak)','creak'],['River birds','bird'],['Eddy','eddy']].map(([label,kind],i)=>({label,kind,rv:[0.3,0.3,0.35,0.1,0.5,0.4][i],gain:[0.85,0.85,0.7,0.7,0.6,0.6][i]})),
      onSlot:i=>{if(i===2&&bedSrc){try{bedSrc.stop();}catch(e){}bedSrc=c.createBufferSource();bedSrc.buffer=MMX.buf(2);bedSrc.loop=true;bedSrc.connect(N.bed);bedSrc.start();}else MMX.fire(i,MM.now+0.02,{maxDur:1.5,dest:N.mix});},onTrim:()=>{},onPreset:()=>{},
      factory:fac(),extra:{get:()=>({oarA:oarA.map(a=>+a.toFixed(3))}),set:x=>{if(x&&Array.isArray(x.oarA))x.oarA.forEach((a,k)=>oarA[k]=+a);}},
      keys:[['drag an oar blade','pull it through the water: down with the current (glides), up against it (strains)'],['1 and 2','row the left and right oars with the current'],['Shift + 1 or 2','row against the current'],['G','settings drawer'],['F','carved-stone VJ view']],
      midiHelp:'Notes row: notes below C4 row the left oar, notes from C4 up the right; the black keys row against the current, the white keys with it. CC 1 sets the current strength.',
      midi:(n,v,on)=>{if(!on)return;touch();keyRow(n>=60?1:0,[1,3,6,8,10].includes(n%12));}});
    MMX.vj('#view');const C=[0,1,2,3].map(k=>MM.$('#c'+k));
    MMX.ctl(C[0],'current',{label:'Current strength',min:0,max:1,cc:1});
    MMX.ctl(C[1],'strain',{label:'Strain (bend against)',min:0,max:1});MMX.ctl(C[1],'phrase',{label:'Phrase length (notes)',min:2,max:6,step:1});MMX.ctl(C[1],'glide',{label:'Glide (with the current)',min:0,max:1});
    MMX.ctl(C[2],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});MMX.ctl(C[2],'scale',{type:'select',label:'Scale',options:[['dorian','dorian'],['minor','minor'],['major','major'],['lydian','lydian'],['phrygian','phrygian'],['minpent','minor pentatonic']]});
    MMX.ctl(C[2],'tempo',{label:'Tempo',min:40,max:120,step:1,on:v=>MM.bpm=v});
    [['oars','Oar phrases'],['bed','Current bed'],['strainLv','Strain'],['birds','River birds'],['lv','Level']].forEach(([k,l])=>MMX.ctl(C[3],k,{label:l,min:0,max:1.5}));
    MM.drag(MM.$('#cv'),hit);MM.$('#gear').onclick=()=>side();MM.$('#b-1').onclick=()=>keyRow(0,false);MM.$('#b-2').onclick=()=>keyRow(1,false);MM.$('#b-a').onclick=()=>{keyRow(0,true);keyRow(1,true);};
  }};
function fac(){const b0=JSON.parse(JSON.stringify(st)),P0=o=>({full:{params:Object.assign({},b0,o),extra:null}});
  return{'Calm river, D dorian (default)':{},'Strong current, heavy strain':P0({current:1,strain:0.9}),'Still water, long phrases':P0({current:0.15,phrase:6,glide:0.9}),'Phrygian dusk':P0({scale:'phrygian',key:4,birds:0.7}),'Fast river, short strokes':P0({phrase:2,tempo:96,current:0.8})};}
MM.init(cfg);
