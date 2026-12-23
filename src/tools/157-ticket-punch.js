/*META
{"title": "Ticket Punch", "deep": true, "category": "found-sound production", "date": "2026-12-23",
"interaction": "Punching holes in a paper railway ticket with a brass hand punch: click or drag across the printed Edmondson card ticket to clip crisp holes straight through six horizontal vocal-chop, station-ambience and chord tracks. Each punch sounds a crisp metallic clip and fires the slice printed beneath it, while the punched holes become a live rhythmic gate as the glowing inspector's scan-bar sweeps across the ticket in time with the house or UK garage groove. Punching more holes fills the PLATFORM BUILD meter; click the VALIDATE BARRIER stamp (or press V) to snap the station turnstile open into a full-range euphoric club drop, or press N for a fresh unpunched ticket.",
"interaction_family": "Punching holes in a paper ticket (hand punch)",
"kicker": "FOUND-SOUND PRODUCTION · COMMUTER FIELD RECORDINGS & RHYTHMIC SLICE GATING: PUNCH THE TICKET, OPEN THE BARRIER",
"bpm": 128,
"idea": "Train platforms, ticket barriers, rain on carriage glass and snatched phone voice memos carry the everyday pulse of London nightlife before the club doors even open. Found-audio dance producers slice those commuter fragments into tight rhythmic gates, building tension beneath a muffled platform filter before dropping into wide-stereo drums and euphoric chords. Ticket Punch turns a heavy Edmondson railway card into the rhythmic gate itself: every hole you clip lets a vocal chop or station recording burst through the card.",
"controls": "8 slots (two commuter voice memos, station platform ambience, euphoric chord pad, kick, clap/snare, hi-hat and barrier/punch transient); punch jaw shape (circle, diamond, star, notch), slice length, pitch spread, station filter warmth; build sensitivity, drop length in bars, auto-punch density while PLAY runs; groove (UK garage, house, breakbeat, none), tempo, key and scale; levels; a full-screen railway-ticket VJ view.",
"how": "A heavy printed Edmondson railway ticket sits in the centre of the desk, divided into six horizontal fare strips for your vocal chops, station ambience, chords and percussion fills, across 16 rhythmic zones. Move the brass ticket punch over any strip and click (or drag to clip a run of holes). Each clip punches a clean hole through the duplex card, sounding a mechanical clack plus the pitched chop beneath it, and turns that hole into an active rhythmic gate. As the inspector's glowing scan-bar sweeps across the ticket, every punched hole fires its slice in time with the groove. Punching holes raises the PLATFORM BUILD meter on the left; click the red BARRIER OPEN stamp (or press V) to snap from the muffled concourse filter into a full wide-stereo euphoric drop. Press N (or click NEW TICKET) to deal a fresh blank fare card. Settings (G) hold punch shape, build and groove; the deck (D) holds your sounds with the S and E trim handles; F is the full-screen view.",
"play": "A ticket inspector's hand punch leaves irreversible physical perforations that turn a plain card into a pattern of light and shadow. Using those clipped holes as a rhythmic gate links the commuter world of found-sound sampling directly to the mechanics of chopping and gating a club track.",
"fonts": "family=Barlow+Condensed:wght@600;700&family=Courier+Prime:wght@400;700",
"manifesto": {"name": "Found-sound production: commuter field recordings, rhythmic slice gating and crowd-to-club euphoric drops", "short": "Commuter slice gating & the barrier drop", "author": "Inspired by UK garage, house and found-audio dance producers who turn transit recordings and voice memos into euphoric club tracks", "year": "1990s onwards", "where": "London and international club music",
"ideas": ["In our words: everyday transit recordings such as platform announcements, barrier beeps and muffled carriage chatter carry real human geography that synthetic plugins rarely replicate.", "In our words: chopping a continuous voice memo into short gated windows turns natural speech cadence into a percussive hook.", "In our words: holding the mix inside a narrow concourse filter while density increases creates physical anticipation for the moment the full sub-bass and stereo chords open up.", "In our words: treating a groove as subtractive holes punched into a solid card encourages playful, asymmetric syncopation rather than rigid grids.", "In our words: flipping to a fresh blank ticket mid-set lets a performer wipe the slate clean and build a new hook in seconds."],
"quotes": [],
"system": "The Edmondson ticket models a 6-strip by 16-zone card where each punched hole stores its exact (x, y) position, jaw shape (circle, diamond, star or edge notch), velocity and slice offset. Punching triggers an immediate mechanical click transient plus the strip's voice via MMX.fire, and increments the Platform Build meter. When PLAY runs, a 16th-note inspector scan-bar sweeps left to right across the ticket, firing every punched hole whose zone it crosses. Audio routes through parallel concourse-filter (bandpass + warm saturation) and wide-stereo buses; toggling the Barrier switch snaps smoothly between concourse build and wide euphoric drop."},
"design": {"name": "Edmondson railway ticket and duplex fare card: thick buff, rose and mint card stock, engraved serial numbers, guilloché borders, condensed railway grotesque headings, purple date stamps and clipped punch notches (British and European railway ephemera, 1840s to 1980s)", "short": "Edmondson railway ticket",
"hallmarks": ["Thick duplex card stock in buff, rose-pink and pale station mint", "Bold condensed railway grotesque capitals paired with stamped monospace serial numbers", "Guilloché corner frames, hairline fare tables and purple/crimson date-stamp ink", "Physical bite marks and shaped holes clipped straight through the card to reveal the dark desk beneath"],
"works": ["Thomas Edmondson's Manchester and Leeds Railway pasteboard ticket system (1840)", "British Railways regional duplex return tickets (1950s to 1970s)", "London Underground fare-zone punch cards and inspector nippers (mid-20th century)"]},
"try": ["Drop a phone voice memo from a train or bus into slots 1 and 2, trim the best emotional phrase with the S and E handles in the deck (D), and punch sparse holes across strips 1 and 2 while the UK garage groove runs.", "Load a real rain, platform or street-crowd field recording into slot 3, keep the barrier CLOSED so it sits warm and lo-fi in the concourse filter, punch a rapid run across strips 1 to 4 to fill the build meter, then press V to snap the barrier open on the downbeat.", "Switch the groove to none and use the ticket purely as a live visual rhythmic gate over your own ambient chords in slot 4, punching fresh cards with N as you improvise."]}
*/
/*CSS
:root{--bg:#231f1b;--fg:#1b1a17;--acc:#b6282e;--bar-bg:#1b1a17;--bar-fg:#f4ebd4;--bar-font:'Courier Prime',monospace;--learn-font:'Courier Prime',monospace;--learn-bg:#f4ebd4;--deck-bg:#f4ebd4;--deck-fg:#1b1a17}
#view{position:absolute;inset:0;overflow:hidden;background:#231f1b}#cv{position:absolute;inset:0;width:100%;height:100%;cursor:crosshair;touch-action:none}
#hint{position:absolute;left:50%;top:14px;transform:translateX(-50%);background:#b6282e;color:#f7f0dc;font:700 12px 'Courier Prime',monospace;letter-spacing:.02em;padding:5px 14px;border:2px solid #1b1a17;box-shadow:3px 3px 0 #1b1a17;pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear{position:absolute;left:16px;top:14px;z-index:21;font:700 13px 'Barlow Condensed',sans-serif;letter-spacing:.1em;background:#2f5e4e;color:#f7f0dc;border:2px solid #1b1a17;padding:4px 12px;cursor:pointer;box-shadow:2px 2px 0 #1b1a17}
#side{position:absolute;left:0;top:0;bottom:0;width:336px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:54px 14px 16px;background:#f4ebd4;border-right:2px solid #1b1a17;font:12px 'Courier Prime',monospace;color:#1b1a17}#side.open{transform:none}
#side h3{font:700 16px 'Barlow Condensed',sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#b6282e;margin:14px 0 6px;border-bottom:1.5px solid #1b1a17;padding-bottom:2px}
#side .mmx-ctl{grid-template-columns:136px 1fr 44px;font:11px 'Courier Prime',monospace}#side .mmx-ctl select{grid-column:2/4;min-width:0}
#mm-learn-dlg h2{font:700 28px/1.15 'Barlow Condensed',sans-serif;text-transform:uppercase}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:62px;bottom:auto;left:auto;right:24px;transform:none}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Ticket Punch: a printed Edmondson railway ticket. Click or drag across the ticket strips to punch rhythmic gate holes, click the Barrier stamp or press V for the wide-stereo drop, and press N for a fresh ticket"></canvas>
<div id="hint">Click or drag on the ticket to punch gate holes · Press V to open the barrier drop</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><h3>the punch &amp; chops</h3><div id="c0"></div><h3>build &amp; barrier drop</h3><div id="c1"></div><h3>groove, tempo, key</h3><div id="c2"></div><h3>levels</h3><div id="c3"></div></div>
*/
const TAU=Math.PI*2,R=Math.random,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const st=MMX.bind({jaw:'circle',sliceLen:0.34,pitchSpread:7,concourse:0.75,buildSens:1.1,dropBars:4,autoPunch:0.35,groove:'garage',tempo:128,key:5,scale:'minor',voxLv:1.05,drumLv:0.88,padLv:0.68,clickLv:0.65,lv:0.95});

const STRIPS=[
  {name:'VOICE MEMO A',code:'ZONE 1 · HIGH',slot:0,col:'#b6282e',bg:'#f3dfc4'},
  {name:'VOICE MEMO B',code:'ZONE 2 · PHRASE',slot:1,col:'#8e2845',bg:'#f0d5d1'},
  {name:'PLATFORM AIR',code:'ZONE 3 · FIELD',slot:2,col:'#2f5e4e',bg:'#dce7dc'},
  {name:'CHORD SWELL',code:'ZONE 4 · PAD',slot:3,col:'#2b4a6f',bg:'#dce3ec'},
  {name:'CLAP / FILL',code:'ZONE 5 · SNAP',slot:5,col:'#8b5a19',bg:'#f1e6c9'},
  {name:'HAT / TICK',code:'ZONE 6 · SHIMMER',slot:6,col:'#4c4439',bg:'#e7dfd0'}
];
const COLS=16;
let cv,G={},N={},tPrev=0,hintGone=false,phase=0;
let holes=[];
let barrier='closed';
let build=0, dropSteps=0, barCount=0, curCol=0, punchesTotal=0, ticketNo=40812;
let barrierAnim=0, barrierFlash=0, pointer={x:0,y:0,inside:false,down:false,lastCell:''};
let confetti=[];

function hideHint(){if(!hintGone){hintGone=true;const e=MM.$('#hint');if(e)e.classList.add('gone');}}
function side(on){const e=MM.$('#side');if(e)e.classList.toggle('open',on);}

function geom(){
  const w=cv.w||1200,h=cv.h||700,vj=MMX.vjOn;
  const top=vj?16:64, bot=h-20, usableH=Math.max(260,bot-top);
  const leftW=vj?0:clamp(w*0.20,175,245);
  const tMargin=vj?24:22;
  const tx=leftW+tMargin;
  const tw=Math.max(360,w-tx-tMargin);
  const th=Math.min(usableH-28, 520);
  const ty=top+(usableH-th)*0.5;
  const headH=66, footH=42;
  const gridX=tx+138, gridY=ty+headH, gridW=tw-156, gridH=th-headH-footH;
  const cellW=gridW/COLS, rowH=gridH/STRIPS.length;
  const barrierBox={x:18,y:ty+14,w:Math.max(125,leftW-56),h:Math.min(230,th*0.52)};
  const meterBox={x:leftW-30,y:ty+14,w:18,h:Math.min(230,th*0.52)};
  const newBtn={x:18,y:barrierBox.y+barrierBox.h+18,w:Math.max(125,leftW-30),h:44};
  const clearBtn={x:18,y:newBtn.y+54,w:Math.max(125,leftW-30),h:38};
  return {w,h,top,leftW,tx,ty,tw,th,headH,footH,gridX,gridY,gridW,gridH,cellW,rowH,barrierBox,meterBox,newBtn,clearBtn};
}

function degToSemis(d){
  const root=60+st.key;
  return MM.deg(d,st.scale,root)-MM.deg(0,st.scale,root);
}

function updateBus(immediate){
  if(!N.concGain||!N.wideGain)return;
  const t=MM.now, tc=immediate?0.01:0.06;
  const closed=barrier==='closed';
  const warm=clamp(st.concourse,0,1);
  N.hp.frequency.setTargetAtTime(closed?(220+warm*200):28,t,tc);
  N.lp.frequency.setTargetAtTime(closed?(3600-warm*1400):19000,t,tc);
  N.concGain.gain.setTargetAtTime(closed?(0.88+warm*0.2):0.12,t,tc);
  N.wideGain.gain.setTargetAtTime(closed?(0.24-warm*0.14):1.0,t,tc);
  N.mix.gain.setTargetAtTime(st.lv,t,0.03);
}

function firePunchClick(t=MM.now+0.004){
  MM.ensure();
  MMX.fire(7,t,{pos:0,semis:(R()*2-1)*1.5,maxDur:0.14,gain:st.clickLv*0.85,dest:N.pre,fadeIn:0.002,fadeOut:0.03});
}

function fireHole(h,t=MM.now+0.005,gainMul=1){
  MM.ensure();
  const strip=STRIPS[h.row];
  const pos=clamp((h.col/COLS)*0.82,0,0.85);
  const deg=Math.round((h.col/(COLS-1))*st.pitchSpread) + (h.row===1?2:0);
  const semis=(strip.slot<=3)?(degToSemis(deg)+Math.round(build*4)):0;
  const gMul=(strip.slot<=2?st.voxLv:strip.slot===3?st.padLv:st.drumLv)*gainMul;
  const dur=strip.slot===3?st.sliceLen*2.6:strip.slot>=5?0.35:st.sliceLen;
  MMX.fire(strip.slot,t,{pos,semis,maxDur:Math.max(0.09,dur),gain:gMul*0.95,dest:N.pre,fadeIn:0.005,fadeOut:0.035});
  h.flash=1;
}

function punchAt(row,col,nx,ny,silent=false){
  MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
  const exists=holes.find(h=>h.row===row&&h.col===col);
  if(exists){
    fireHole(exists,MM.now+0.004,1.05);
    firePunchClick();
    return;
  }
  const h={row,col,nx,ny,shape:st.jaw,flash:1,deg:col};
  holes.push(h);
  punchesTotal++;
  build=clamp(build+0.07*st.buildSens,0,1);
  const px=G.gridX+(col+0.5)*G.cellW, py=G.gridY+(row+0.5)*G.rowH;
  confetti.push({x:px,y:py,vx:(R()-0.5)*90,vy:-40-R()*60,rot:R()*TAU,vr:(R()-0.5)*9,col:STRIPS[row].bg,shape:st.jaw,life:1});
  if(!silent){
    firePunchClick();
    fireHole(h,MM.now+0.006,1.0);
  }
}

function freshTicket(seedDefault=false){
  holes=[];
  ticketNo++;
  if(seedDefault){
    [[0,0],[0,6],[0,10],[1,3],[1,12],[2,0],[2,8],[3,0],[3,8],[5,2],[5,6],[5,10],[5,14]].forEach(([r,c])=>{
      holes.push({row:r,col:c,nx:0.5,ny:0.5,shape:st.jaw,flash:0,deg:c});
    });
  }else{
    firePunchClick();
    MM.toast('Fresh ticket #'+ticketNo);
  }
}

function toggleBarrier(force){
  MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
  hideHint();
  barrier=force||(barrier==='closed'?'open':'closed');
  barrierFlash=1;
  updateBus(false);
  if(barrier==='open'){
    if(build>=0.38){
      dropSteps=st.dropBars*16;
      build=0.14;
      MMX.fire(3,MM.now+0.005,{pos:0,semis:degToSemis(0),maxDur:1.8,gain:st.padLv*1.15,dest:N.pre,fadeIn:0.02,fadeOut:0.2});
      MMX.fire(4,MM.now+0.005,{pos:0,maxDur:0.55,gain:st.drumLv*1.1,dest:N.pre});
      if(!MM.playing)MM.toggle(true);
      MM.toast('BARRIER OPEN: WIDE DROP');
    }else{
      MMX.fire(3,MM.now+0.005,{pos:0,semis:degToSemis(0),maxDur:1.4,gain:st.padLv*0.95,dest:N.pre,fadeIn:0.02,fadeOut:0.18});
      MMX.fire(4,MM.now+0.005,{pos:0,maxDur:0.5,gain:st.drumLv*0.9,dest:N.pre});
      MM.toast('BARRIER OPEN: wide stereo');
    }
  }else{
    dropSteps=0;
    firePunchClick();
    MM.toast('BARRIER CLOSED: concourse filter');
  }
}

function ptInRect(x,y,r){return x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;}

function hit(x,y,phase){
  pointer.x=x;pointer.y=y;pointer.inside=true;
  MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
  if(phase==='down'){
    pointer.down=true;pointer.lastCell='';
    hideHint();
    if(!MMX.vjOn && ptInRect(x,y,G.barrierBox)){toggleBarrier();return;}
    if(!MMX.vjOn && ptInRect(x,y,G.newBtn)){freshTicket(false);return;}
    if(!MMX.vjOn && ptInRect(x,y,G.clearBtn)){freshTicket(true);firePunchClick();return;}
  }else if(phase==='up'){
    pointer.down=false;pointer.lastCell='';
    return;
  }
  if(pointer.down){
    if(x>=G.gridX && x<=G.gridX+G.gridW && y>=G.gridY && y<=G.gridY+G.gridH){
      const col=clamp(Math.floor((x-G.gridX)/G.cellW),0,COLS-1);
      const row=clamp(Math.floor((y-G.gridY)/G.rowH),0,STRIPS.length-1);
      const key=row+':'+col;
      if(key!==pointer.lastCell){
        pointer.lastCell=key;
        const nx=(x-(G.gridX+col*G.cellW))/G.cellW;
        const ny=(y-(G.gridY+row*G.rowH))/G.rowH;
        punchAt(row,col,nx,ny);
      }
    }
  }
}

const CHORD_PROG=[0,5,3,4];
function step(s,t){
  curCol=s%COLS;
  if(curCol===0)barCount++;
  const inDrop=dropSteps>0;
  if(inDrop)dropSteps--;

  let hitAny=false;
  for(const h of holes){
    if(h.col===curCol){
      fireHole(h,t,inDrop?1.08:0.95);
      hitAny=true;
    }
  }
  if(!hitAny && st.autoPunch>0.05 && R()<st.autoPunch*0.18){
    const r=Math.floor(R()*4);
    punchAt(r,curCol,0.5,0.5,true);
    fireHole(holes[holes.length-1],t,0.85);
  }
  const cDeg=CHORD_PROG[barCount%CHORD_PROG.length];
  if(curCol===0){
    MMX.fire(3,t,{pos:0,semis:degToSemis(cDeg),maxDur:1.6,gain:st.padLv*(inDrop?0.95:0.55),dest:N.pre,fadeIn:0.02,fadeOut:0.18});
  }

  if(st.groove==='none')return;
  const thin=build>0.65 && barrier==='closed';
  if(st.groove==='garage'){
    if(!thin && (curCol===0||curCol===10))MMX.fire(4,t,{pos:0,maxDur:0.5,gain:st.drumLv*1.0,dest:N.pre});
    if(curCol===4||curCol===12)MMX.fire(5,t,{pos:0,maxDur:0.35,gain:st.drumLv*0.9,dest:N.pre});
    if(curCol===2||curCol===6||curCol===7||curCol===10||curCol===14||curCol===15)MMX.fire(6,t,{pos:0,maxDur:0.14,gain:st.drumLv*(curCol%4===2?0.72:0.45),dest:N.pre});
    if(thin && curCol%2===0)MMX.fire(5,t,{pos:0,maxDur:0.25,gain:st.drumLv*(0.4+build*0.5),dest:N.pre});
  }else if(st.groove==='house'){
    if(!thin && curCol%4===0)MMX.fire(4,t,{pos:0,maxDur:0.5,gain:st.drumLv*1.0,dest:N.pre});
    if(curCol===4||curCol===12)MMX.fire(5,t,{pos:0,maxDur:0.35,gain:st.drumLv*0.9,dest:N.pre});
    if(curCol%2===1)MMX.fire(6,t,{pos:0,maxDur:0.14,gain:st.drumLv*0.65,dest:N.pre});
  }else if(st.groove==='breakbeat'){
    if(!thin && (curCol===0||curCol===6||curCol===10))MMX.fire(4,t,{pos:0,maxDur:0.5,gain:st.drumLv*1.0,dest:N.pre});
    if(curCol===4||curCol===12||curCol===15)MMX.fire(5,t,{pos:0,maxDur:0.3,gain:st.drumLv*(curCol===15?0.55:0.9),dest:N.pre});
    if(curCol%2===0)MMX.fire(6,t,{pos:0,maxDur:0.12,gain:st.drumLv*0.55,dest:N.pre});
  }
}

function drawHoleShape(g,cx,cy,rad,shape){
  g.beginPath();
  if(shape==='diamond'){
    g.moveTo(cx,cy-rad*1.15);g.lineTo(cx+rad*1.05,cy);g.lineTo(cx,cy+rad*1.15);g.lineTo(cx-rad*1.05,cy);g.closePath();
  }else if(shape==='star'){
    for(let i=0;i<10;i++){const a=i*TAU/10-Math.PI/2,rr=i%2?rad*0.48:rad*1.15;if(i===0)g.moveTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr);else g.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr);}
    g.closePath();
  }else if(shape==='notch'){
    g.roundRect(cx-rad*0.9,cy-rad*0.9,rad*1.8,rad*1.8,3);
  }else{
    g.arc(cx,cy,rad,0,TAU);
  }
}

function draw(now){
  cv.fit();
  const dt=clamp(now-(tPrev||now),0.001,0.05);
  tPrev=now;
  G=geom();
  phase+=dt;

  build=Math.max(0,build-dt*(barrier==='open'?0.16:0.035));
  barrierAnim+=((barrier==='open'?1:0)-barrierAnim)*Math.min(1,dt*10);
  barrierFlash=Math.max(0,barrierFlash-dt*3);
  holes.forEach(h=>{h.flash=Math.max(0,h.flash-dt*3.5);});
  confetti.forEach(c=>{c.vy+=340*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.rot+=c.vr*dt;c.life-=dt*0.9;});
  confetti=confetti.filter(c=>c.life>0);

  if(N.riserGain){
    const target=(build>0.28 && barrier==='closed')?(build-0.28)*0.22:0;
    N.riserGain.gain.setTargetAtTime(target,MM.now,0.05);
  }
  updateBus(false);

  const g=cv.g, lvl=MM.level?MM.level():0, vj=MMX.vjOn;
  g.fillStyle='#231f1b';
  g.fillRect(0,0,G.w,G.h);
  g.strokeStyle='rgba(255,235,200,0.04)';g.lineWidth=1;
  for(let y=0;y<G.h;y+=14){g.beginPath();g.moveTo(0,y);g.lineTo(G.w,y);g.stroke();}

  if(!vj){
    const b=G.barrierBox, m=G.meterBox;
    g.fillStyle=barrier==='open'?'#2f5e4e':'#f4ebd4';
    g.fillRect(b.x,b.y,b.w,b.h);
    g.strokeStyle='#1b1a17';g.lineWidth=2.5;g.strokeRect(b.x,b.y,b.w,b.h);

    const gx=b.x+b.w*0.5, gy=b.y+b.h*0.42;
    g.fillStyle='#1b1a17';
    g.fillRect(b.x+10,gy-18,22,36);
    g.fillRect(b.x+b.w-32,gy-18,22,36);
    const slide=barrierAnim*28;
    g.fillStyle='#b6282e';
    g.fillRect(b.x+32-slide*0.6,gy-8,b.w*0.5-34,16);
    g.fillRect(gx+2+slide*0.6,gy-8,b.w*0.5-34,16);

    g.fillStyle=barrier==='open'?'#f7f0dc':'#1b1a17';
    g.font='700 15px "Barlow Condensed",sans-serif';g.textAlign='center';g.textBaseline='top';
    g.fillText('STATION BARRIER (V)',gx,b.y+12);
    g.fillStyle=barrier==='open'?'#f3c95b':'#b6282e';
    g.font='700 13px "Courier Prime",monospace';
    g.fillText(barrier==='open'?'OPEN · WIDE DROP':'CLOSED · CONCOURSE',gx,b.y+b.h-54);
    g.fillStyle=barrier==='open'?'#f7f0dc':'#675e4d';
    g.font='700 11px "Courier Prime",monospace';
    g.fillText(build>=0.38?'READY FOR DROP!':'PUNCH HOLES TO BUILD',gx,b.y+b.h-30);

    g.fillStyle='#3a332b';g.fillRect(m.x,m.y,m.w,m.h);
    g.strokeStyle='#f4ebd4';g.lineWidth=1.5;g.strokeRect(m.x,m.y,m.w,m.h);
    const fh=m.h*clamp(build,0,1);
    g.fillStyle=build>=0.38?'#b6282e':'#e3b24c';
    g.fillRect(m.x+2,m.y+m.h-fh,m.w-4,fh);
    const markY=m.y+m.h*(1-0.38);
    g.strokeStyle='#f4ebd4';g.lineWidth=2;
    g.beginPath();g.moveTo(m.x-4,markY);g.lineTo(m.x+m.w+4,markY);g.stroke();

    g.fillStyle='#efe5cc';g.fillRect(G.newBtn.x,G.newBtn.y,G.newBtn.w,G.newBtn.h);
    g.strokeStyle='#1b1a17';g.lineWidth=2;g.strokeRect(G.newBtn.x,G.newBtn.y,G.newBtn.w,G.newBtn.h);
    g.fillStyle='#1b1a17';g.font='700 14px "Barlow Condensed",sans-serif';g.textAlign='center';g.textBaseline='middle';
    g.fillText('NEW BLANK TICKET (N)',G.newBtn.x+G.newBtn.w/2,G.newBtn.y+G.newBtn.h/2);

    g.fillStyle='#dce7dc';g.fillRect(G.clearBtn.x,G.clearBtn.y,G.clearBtn.w,G.clearBtn.h);
    g.strokeStyle='#1b1a17';g.lineWidth=2;g.strokeRect(G.clearBtn.x,G.clearBtn.y,G.clearBtn.w,G.clearBtn.h);
    g.fillStyle='#1b1a17';g.font='700 13px "Barlow Condensed",sans-serif';
    g.fillText('DEAL STARTER PUNCHES',G.clearBtn.x+G.clearBtn.w/2,G.clearBtn.y+G.clearBtn.h/2);
  }

  const {tx,ty,tw,th,gridX,gridY,gridW,gridH,cellW,rowH}=G;
  g.fillStyle='rgba(0,0,0,0.45)';
  g.fillRect(tx+8,ty+10,tw,th);
  g.fillStyle='#efe5cc';
  g.fillRect(tx,ty,tw,th);
  g.strokeStyle='#1b1a17';g.lineWidth=3;g.strokeRect(tx+2,ty+2,tw-4,th-4);
  g.strokeStyle='#b6282e';g.lineWidth=1;g.strokeRect(tx+8,ty+8,tw-16,th-16);

  g.fillStyle='#1b1a17';
  g.font='700 24px "Barlow Condensed",sans-serif';g.textAlign='left';g.textBaseline='middle';
  g.fillText('BRITISH FOUND-SOUND RAILWAYS · CHEAP DAY RETURN',tx+22,ty+28);
  g.fillStyle='#675e4d';
  g.font='700 12px "Courier Prime",monospace';
  g.fillText('VALID FOR LIVE GATING · ALL STATIONS TO WIDE STEREO',tx+22,ty+50);
  g.fillStyle='#b6282e';
  g.font='700 20px "Courier Prime",monospace';g.textAlign='right';
  g.fillText('No. '+String(ticketNo).padStart(6,'0'),tx+tw-22,ty+34);

  STRIPS.forEach((s,r)=>{
    const y=gridY+r*rowH;
    g.fillStyle=s.bg;
    g.fillRect(tx+14,y,tw-28,rowH-2);
    g.strokeStyle='#1b1a17';g.lineWidth=1.2;
    g.beginPath();g.moveTo(tx+14,y);g.lineTo(tx+tw-14,y);g.stroke();

    g.fillStyle=s.col;
    g.fillRect(tx+14,y,7,rowH-2);
    g.fillStyle='#1b1a17';
    g.font='700 14px "Barlow Condensed",sans-serif';g.textAlign='left';g.textBaseline='middle';
    g.fillText(s.name,tx+28,y+rowH*0.36);
    g.fillStyle='#675e4d';
    g.font='700 10px "Courier Prime",monospace';
    g.fillText(s.code,tx+28,y+rowH*0.68);
  });

  for(let c=0;c<=COLS;c++){
    const x=gridX+c*cellW;
    g.strokeStyle=c%4===0?'rgba(27,26,23,0.55)':'rgba(27,26,23,0.18)';
    g.lineWidth=c%4===0?1.6:1;
    g.beginPath();g.moveTo(x,gridY);g.lineTo(x,gridY+gridH);g.stroke();
    if(c<COLS){
      g.fillStyle='#675e4d';
      g.font='700 10px "Courier Prime",monospace';g.textAlign='center';g.textBaseline='top';
      g.fillText(String(c+1),x+cellW*0.5,gridY+gridH+8);
    }
  }

  if(MM.playing || dropSteps>0){
    const sx=gridX+curCol*cellW;
    g.fillStyle=barrier==='open'?'rgba(47,94,78,0.22)':'rgba(182,40,46,0.18)';
    g.fillRect(sx,gridY,cellW,gridH);
    g.strokeStyle=barrier==='open'?'#2f5e4e':'#b6282e';g.lineWidth=2.5;
    g.beginPath();g.moveTo(sx+cellW*0.5,gridY);g.lineTo(sx+cellW*0.5,gridY+gridH);g.stroke();
  }

  const baseR=Math.min(cellW,rowH)*0.31;
  for(const h of holes){
    const cx=gridX+(h.col+0.5)*cellW, cy=gridY+(h.row+0.5)*rowH;
    const rad=baseR*(1+h.flash*0.25+lvl*0.12);
    g.save();
    drawHoleShape(g,cx,cy,rad+2.5,h.shape);
    g.fillStyle='#cbbba0';g.fill();
    drawHoleShape(g,cx,cy,rad,h.shape);
    g.fillStyle=h.flash>0.15?(barrier==='open'?'#f3c95b':'#b6282e'):'#1b1815';
    g.fill();
    g.strokeStyle='#1b1a17';g.lineWidth=1.5;g.stroke();
    g.restore();
  }

  g.fillStyle='#1b1a17';
  g.font='700 12px "Courier Prime",monospace';g.textAlign='left';g.textBaseline='middle';
  g.fillText('HOLES PUNCHED: '+holes.length+'  ·  JAW: '+st.jaw.toUpperCase()+'  ·  GROOVE: '+st.groove.toUpperCase(),tx+22,ty+th-16);
  g.save();
  g.translate(tx+tw-118,ty+th-22);
  g.rotate(-0.08);
  g.strokeStyle='rgba(92,42,118,0.72)';g.lineWidth=2;
  g.strokeRect(-72,-12,144,24);
  g.fillStyle='rgba(92,42,118,0.82)';
  g.font='700 11px "Courier Prime",monospace';g.textAlign='center';g.textBaseline='middle';
  g.fillText('23 DEC 26 · '+(barrier==='open'?'PASSED':'INSPECT'),0,0);
  g.restore();

  for(const c of confetti){
    g.save();g.globalAlpha=clamp(c.life,0,1);g.translate(c.x,c.y);g.rotate(c.rot);
    drawHoleShape(g,0,0,7,c.shape);
    g.fillStyle=c.col;g.fill();g.strokeStyle='#1b1a17';g.lineWidth=1;g.stroke();
    g.restore();
  }

  if(pointer.inside && pointer.x>=gridX && pointer.x<=gridX+gridW && pointer.y>=gridY && pointer.y<=gridY+gridH){
    g.save();
    g.strokeStyle='#b99345';g.lineWidth=2.5;
    drawHoleShape(g,pointer.x,pointer.y,baseR+3,st.jaw);
    g.stroke();
    g.restore();
  }
}

function mk(sec,fn){const c=MM.ctx,sr=c.sampleRate,n=Math.floor(sec*sr),b=c.createBuffer(1,n,sr),d=b.getChannelData(0);let m=0;for(let i=0;i<n;i++){d[i]=fn(i/sr,i,sr);m=Math.max(m,Math.abs(d[i]));}if(m>0)for(let i=0;i<n;i++)d[i]=d[i]/m*0.85;return b;}
const VOW=[[730,1090,2440],[530,1840,2480],[300,2250,3000],[440,1020,2240],[570,840,2410]];
function vox(len,contour,vowels,syl,breath){
  let ph=0,lp=0;
  return mk(len,(t,i,sr)=>{
    const k=Math.min(contour.length-1,Math.floor(t/len*contour.length));
    const f=contour[k]*(1+0.01*Math.sin(TAU*5.2*t));
    ph+=f/sr;
    const sv=Math.floor(t/len*syl), fr=(t/len*syl)%1;
    const env=Math.pow(Math.sin(Math.PI*clamp(fr*1.12,0,1)),0.55);
    const V=VOW[vowels[sv%vowels.length]];
    let v=0;
    for(let h=1;h*f<3500;h++){
      const hf=h*f;let a=0;
      for(let q=0;q<3;q++)a+=Math.exp(-Math.pow((hf-V[q])/(95+q*65),2))*[1,0.58,0.28][q];
      v+=(a+0.02)*Math.sin(TAU*h*ph)/Math.sqrt(h);
    }
    lp+=(v+(R()*2-1)*breath-lp)*0.52;
    return lp*env;
  });
}
const FBS={
  vox1:()=>vox(2.4,[233,261,293,261,233,207,233,293],[0,2,1,4,0,3],6,0.06),
  vox2:()=>vox(2.2,[311,349,311,277,311,392,349,311],[1,0,3,2,4],5,0.07),
  amb:()=>{let lp=0;return mk(2.6,(t)=>{lp+=((R()*2-1)-lp)*0.09;const rail=Math.sin(TAU*72*t)*0.15+Math.sin(TAU*144*t)*0.08;const beep=(t>0.8&&t<0.95)?Math.sin(TAU*1320*t)*0.28:0;return lp*0.85+rail+beep;});},
  pad:()=>mk(2.4,(t)=>{let v=0;[174.61,207.65,261.63,311.13,392.0].forEach((f,j)=>{v+=Math.sin(TAU*f*t)*(1+0.22*Math.sin(TAU*2*f*t))*Math.exp(-t*0.7)*(j?0.75:1);});return v*Math.min(1,t*16);}),
  kick:()=>mk(0.48,(t)=>Math.sin(TAU*(48*t+96*(1-Math.exp(-t*32))/32))*Math.exp(-t*7.2)+((R()*2-1)*Math.exp(-t*280))*0.28),
  clap:()=>mk(0.32,(t)=>(R()*2-1)*(Math.exp(-t*22)+(t<0.028?Math.exp(-(t%0.009)*320)*0.85:0))*0.92),
  hat:()=>{let p=0;return mk(0.11,(t)=>{const x=R()*2-1,y=x-p;p=x;return y*Math.exp(-t*48);});},
  punch:()=>mk(0.16,(t)=>Math.sin(TAU*1480*t)*Math.exp(-t*55)*0.55+(R()*2-1)*Math.exp(-t*90)*0.9+Math.sin(TAU*280*t)*Math.exp(-t*35)*0.5)
};

const cfg={
  bpm:128,div:4,swing:0.14,step,draw,
  start:()=>{},
  stop:()=>{dropSteps=0;},
  onSamples:list=>{MMX.assign(list);},
  key:e=>{
    if(MMX.key(e))return;
    const k=e.key.toLowerCase();
    if(k==='g')side();
    else if(k==='v')toggleBarrier();
    else if(k==='n')freshTicket(false);
    else if(/^[1-6]$/.test(k)){
      const r=+k-1;
      punchAt(r,(curCol+1)%COLS,0.5,0.5);
    }
  },
  setup(){
    MM.ensure();
    const c=MM.ctx;
    N.mix=c.createGain();N.mix.gain.value=st.lv;N.mix.connect(MM.out);
    N.pre=c.createGain();
    N.hp=c.createBiquadFilter();N.hp.type='highpass';N.hp.frequency.value=340;N.hp.Q.value=0.8;
    N.lp=c.createBiquadFilter();N.lp.type='lowpass';N.lp.frequency.value=2600;N.lp.Q.value=1.0;
    N.sat=c.createWaveShaper();
    const curve=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/511.5-1;curve[i]=Math.tanh(x*2.2)/Math.tanh(2.2);}
    N.sat.curve=curve;
    N.concGain=c.createGain();N.concGain.gain.value=0.95;
    N.wideGain=c.createGain();N.wideGain.gain.value=0.18;
    N.pre.connect(N.hp);N.hp.connect(N.lp);N.lp.connect(N.sat);N.sat.connect(N.concGain);N.concGain.connect(N.mix);
    N.pre.connect(N.wideGain);N.wideGain.connect(N.mix);

    const o1=c.createOscillator(),o2=c.createOscillator();
    o1.frequency.value=440;o2.frequency.value=660;
    N.riserGain=c.createGain();N.riserGain.gain.value=0;
    o1.connect(N.riserGain);o2.connect(N.riserGain);N.riserGain.connect(N.pre);
    o1.start();o2.start();

    Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());
    cv=MM.canvas('#cv');
    G=geom();
    freshTicket(true);
    updateBus(true);

    MMX.init({
      state:st,
      slots:[
        ['Voice memo A','vox1'],
        ['Voice memo B','vox2'],
        ['Platform air','amb'],
        ['Chord swell','pad'],
        ['Kick','kick'],
        ['Clap / snap','clap'],
        ['Hi-hat','hat'],
        ['Punch clack','punch']
      ].map(([label,kind],i)=>({label,kind,rv:[0.18,0.18,0.24,0.32,0,0.1,0.03,0.08][i],dl:[0.12,0.12,0.08,0.16,0,0,0,0.04][i],gain:[0.95,0.95,0.75,0.72,1,0.85,0.62,0.7][i]})),
      onSlot:i=>{MMX.fire(i,MM.now+0.02,{maxDur:1.2,dest:N.pre});},
      factory:fac(),
      keys:[
        ['click or drag across ticket','punch rhythmic gate holes through the fare strips'],
        ['click Barrier stamp or V','toggle concourse filter and wide-stereo drop'],
        ['N','deal a fresh unpunched ticket'],
        ['1 to 6','punch a hole on strip 1 to 6 at the next step'],
        ['G','open or close settings drawer'],
        ['D','open sample deck with S and E trim handles'],
        ['F','full-screen railway-ticket VJ mode']
      ]
    });
    MMX.vj('#view');
    const C=[0,1,2,3].map(k=>MM.$('#c'+k));
    MMX.ctl(C[0],'jaw',{type:'select',label:'Punch jaw shape',options:[['circle','Circle'],['diamond','Diamond'],['star','Star'],['notch','Square notch']]});
    MMX.ctl(C[0],'sliceLen',{label:'Slice length',min:0.12,max:1.1});
    MMX.ctl(C[0],'pitchSpread',{label:'Pitch spread (degrees)',min:1,max:12,step:1});
    MMX.ctl(C[0],'concourse',{label:'Concourse warmth',min:0,max:1});
    MMX.ctl(C[1],'buildSens',{label:'Build sensitivity',min:0.3,max:2.5});
    MMX.ctl(C[1],'dropBars',{label:'Drop length (bars)',min:1,max:16,step:1});
    MMX.ctl(C[1],'autoPunch',{label:'Auto-punch density',min:0,max:1});
    MMX.ctl(C[2],'groove',{type:'select',label:'Groove',options:[['garage','UK garage'],['house','house'],['breakbeat','breakbeat'],['none','none']]});
    MMX.ctl(C[2],'tempo',{label:'Tempo',min:90,max:150,step:1,cc:1,on:v=>MM.bpm=v});
    MMX.ctl(C[2],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});
    MMX.ctl(C[2],'scale',{type:'select',label:'Scale',options:[['minor','minor'],['dorian','dorian'],['major','major'],['minpent','minor pentatonic'],['penta','major pentatonic']]});
    [['voxLv','Voice memos'],['drumLv','Drums'],['padLv','Chord swell'],['clickLv','Punch clack'],['lv','Master level']].forEach(([k,l])=>MMX.ctl(C[3],k,{label:l,min:0,max:1.5}));
    MM.drag(MM.$('#cv'),hit);
    MM.$('#gear').onclick=()=>side();
  }
};
function fac(){
  const b0=JSON.parse(JSON.stringify(st)),P0=o=>({full:{params:Object.assign({},b0,o),extra:null}});
  return{
    'UK garage commuter (default)':{},
    'House, long barrier drop':P0({groove:'house',dropBars:8,jaw:'diamond',tempo:124}),
    'Star-punch breakbeat':P0({groove:'breakbeat',jaw:'star',sliceLen:0.22,pitchSpread:10,tempo:134}),
    'Warm concourse dub':P0({concourse:0.95,scale:'dorian',sliceLen:0.6,tempo:118}),
    'Found-sound gate only':P0({groove:'none',autoPunch:0.6,sliceLen:0.75,tempo:106})
  };
}
MM.init(cfg);
