/*META
{"title": "Belfry Ropes", "deep": true, "category": "music theory", "date": "2026-12-23",
"interaction": "Pulling hanging bell ropes (handstroke and backstroke) and dragging ropes sideways across their neighbours to swap adjacent bells: six wool-tufted bell ropes (sallies) hang from the belfry ceiling in front of a live scrolling blue-line permutation chart. Grab any wool sally, pull downward and release to heave that bell through a full swing (sounding on the handstroke and returning on the backstroke). Drag a rope horizontally across its neighbour to call a live swap (a bob or single), rewriting the mathematical blue-line order in real time. Press PLAY for the band to ring Plain Hunt, Plain Bob or Grandsire automatically while you tug individual ropes or call swaps on the fly.",
"interaction_family": "Pulling hanging bell ropes and swapping adjacent bells",
"kicker": "MUSIC THEORY · CHANGE RINGING & PERMUTATIONS: PULL THE SALLY, SWAP THE ORDER, TRACE THE BLUE LINE",
"bpm": 116,
"idea": "English change ringing is one of the oldest algorithmic music systems in Europe: instead of playing melodies, a band of ringers rings a set of bells in every mathematical permutation without repeating a row, changing only adjacent pairs from row to row. Belfry Ropes puts six hanging wool-tufted sallies in your hands so you can feel the physical pull of handstroke and backstroke while dragging ropes across one another to steer the live blue-line permutation.",
"controls": "6 bell slots (Treble 1 through Tenor 6, each pitched to a descending tower-bell scale and replaceable with your own samples); method (Plain Hunt, Plain Bob Minor, Grandsire, Rounds); handstroke gap (open-handstroke lead), rope inertia, bell resonance; tempo, key and scale; levels; live swap calls (Bob, Single, Rounds); full-screen blue-line peal-board VJ view.",
"how": "Six bell ropes with colourful red-white-blue wool sallies hang down the centre of the ringing chamber, labelled 1 (Treble, highest) to 6 (Tenor, deepest). Grab any wool sally and pull it down (or press keys 1 to 6) to swing that bell: pulling triggers a crisp handstroke strike and, as the rope rises back up, a resonant backstroke return. To change the order of the bells, drag any rope horizontally across an adjacent rope: the two ropes cross over, swap positions in the permutation, and draw a new twist into the cobalt and crimson blue-line chart scrolling behind them. Press PLAY to ring the active method automatically (Plain Hunt, Plain Bob Minor, Grandsire or Rounds), or click BOB / SINGLE / ROUNDS on the peal board header to call method turns. Settings (G) set method, inertia and key; the deck (D) holds your sounds with the S and E trim handles; F is full-screen mode.",
"play": "A tower bell weighs hundreds of kilos and cannot be stopped on a dime; it swings a full circle, so a ringer can only move it one place earlier or later in the next row. Pulling heavy ropes downward and crossing neighbours sideways turns permutation mathematics into a physical, rhythmic sport.",
"fonts": "family=Cinzel:wght@600;700&family=IBM+Plex+Mono:wght@400;600",
"manifesto": {"name": "Change ringing (campanology) and permutation music: mathematical bell permutations, adjacent transpositions and the blue-line path", "short": "Change ringing & bell permutations", "author": "Fabian Stedman (Tintinnalogia, 1668) and the English tower-bell ringing tradition", "year": "1668 onwards", "where": "Cambridge, London and English parish belfries",
"ideas": ["In our words: because a full-circle tower bell has enormous inertia, it can only shift by at most one position between consecutive rows, turning mechanical physics into a strict rule of adjacent swaps.", "In our words: a true peal visits permutations without repeating any row until it returns to Rounds (1-2-3-4-5-6), making group theory audible.", "In our words: the blue line traces one bell's weaving path down the columns of numbers, turning an algebraic algorithm into a single memorisable visual ribbon.", "In our words: the handstroke gap (a slight extra pause before every second row) gives English bells their unmistakable breathing lilt.", "In our words: replacing bronze bells with vocal chops, marimbas or drum hits turns 17th-century campanology into a fresh polyrhythmic sequencer."],
"quotes": ["\"Ringers may hereby be informed how to ring any number of Bells in all their Changes, without any repetition.\" (Fabian Stedman, Tintinnalogia, 1668, public domain)"],
"system": "Six bells maintain both physical rope swing state (pull displacement, velocity, handstroke/backstroke phase) and permutation order (an array of bell IDs 0 to 5). Pulling a rope downward beyond threshold triggers its bell immediately and schedules its backstroke return; dragging a rope across a neighbour performs an adjacent transposition and appends a new row to the scrolling blue-line history. When PLAY runs, the scheduler steps through the six bells of the current row with configurable handstroke gap, applying the selected method's lead-end permutation rule at the end of every row."},
"design": {"name": "19th-century English ringing-chamber peal board and blue-line method diagram: aged oak slate and parchment, gilded gold-leaf capitals, cobalt treble path, crimson hunting blue line, crisp monospace row columns and striped wool sally motifs (parish ringing chambers, 18th to 20th centuries)", "short": "English peal board & blue line",
"hallmarks": ["Gilded serif peal-board titles (Cinzel) bordered by thin gold-leaf rules on deep oak slate and warm parchment", "Scrolling monospace rows of bell numbers (1 2 3 4 5 6) traced by a crimson blue-line ribbon and cobalt treble line", "Striped wool-tufted bell sallies hanging vertically across the diagram", "Crisp call badges (BOB, SINGLE, ROUNDS) styled like engraved tower plaques"],
"works": ["Fabian Stedman's Tintinnalogia, or, the Art of Ringing (London, 1668)", "19th-century gilded parish peal boards in East Anglian and Yorkshire church towers", "Jasper Snowdon's Diagrams of Change Ringing blue-line method books (1880s)"]},
"try": ["Load six tuned percussion or piano notes into slots 1 to 6, pick Plain Bob Minor and press PLAY, then drag ropes across one another mid-peal to invent your own hybrid blue line.", "Drop six different short vocal phrases (trimmed tightly with S and E in the deck) into slots 1 to 6: the permutation engine rearranges the sentence every row without ever repeating an order.", "Keep PLAY stopped and pull ropes 1 to 6 by hand like a real belfry band, feeling the rebound delay between handstroke and backstroke."]}
*/
/*CSS
:root{--bg:#1c1712;--fg:#1e1914;--acc:#a6262b;--bar-bg:#1e1914;--bar-fg:#f0e8d5;--bar-font:'IBM Plex Mono',monospace;--learn-font:'IBM Plex Mono',monospace;--learn-bg:#f0e8d5;--deck-bg:#f0e8d5;--deck-fg:#1e1914}
#view{position:absolute;inset:0;overflow:hidden;background:#1c1712}#cv{position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:none}
#cv.grabbing{cursor:grabbing}
#hint{position:absolute;left:50%;top:14px;transform:translateX(-50%);background:#1e1914;color:#e5c878;font:600 12px 'IBM Plex Mono',monospace;letter-spacing:.02em;padding:5px 14px;border:1.5px solid #e5c878;pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear{position:absolute;left:16px;top:14px;z-index:21;font:700 12px 'Cinzel',serif;letter-spacing:.1em;background:#a6262b;color:#f0e8d5;border:1.5px solid #e5c878;padding:4px 12px;cursor:pointer}
#side{position:absolute;left:0;top:0;bottom:0;width:336px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:54px 14px 16px;background:#f0e8d5;border-right:2px solid #1e1914;font:12px 'IBM Plex Mono',monospace;color:#1e1914}#side.open{transform:none}
#side h3{font:700 15px 'Cinzel',serif;letter-spacing:.06em;color:#a6262b;margin:14px 0 6px;border-bottom:1.5px solid #1e1914;padding-bottom:2px}
#side .mmx-ctl{grid-template-columns:136px 1fr 44px;font:11px 'IBM Plex Mono',monospace}#side .mmx-ctl select{grid-column:2/4;min-width:0}
#mm-learn-dlg h2{font:700 26px/1.15 'Cinzel',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:62px;bottom:auto;left:auto;right:24px;transform:none}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Belfry Ropes: six hanging wool-tufted bell ropes in front of a blue-line change ringing chart. Pull any rope down to swing its bell, or drag a rope sideways across its neighbour to swap bells in the permutation"></canvas>
<div id="hint">Pull any wool sally down to ring · Drag sideways across a neighbour to swap bells</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><h3>the method &amp; belfry</h3><div id="c0"></div><h3>rope physics</h3><div id="c1"></div><h3>tempo, key, scale</h3><div id="c2"></div><h3>levels</h3><div id="c3"></div></div>
*/
const TAU=Math.PI*2,R=Math.random,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const st=MMX.bind({method:'plainbob',handGap:0.35,inertia:0.65,backstroke:0.75,tempo:116,key:2,scale:'major',bellLv:0.95,ropeLv:0.45,lv:0.95});

// Bells 0..5 = Treble (highest) down to Tenor (lowest)
const NBELLS=6;
const BELL_DEGS=[7,6,5,4,3,0]; // Descending major tower-bell scale
const SALLY_COLS=[['#a6262b','#f0e8d5','#204e8a'],['#204e8a','#e5c878','#204e8a'],['#2e6b4e','#f0e8d5','#a6262b'],['#a6262b','#e5c878','#1e1914'],['#6b3a6e','#f0e8d5','#e5c878'],['#1e1914','#a6262b','#e5c878']];

let cv,G={},N={},tPrev=0,hintGone=false,phase=0;
let order=[0,1,2,3,4,5]; // current permutation of bell indices
let history=[[0,1,2,3,4,5]];
let ropes=Array.from({length:NBELLS},(_,i)=>({bell:i,pull:0,vel:0,stroke:0,flash:0,pendingBack:0,dragX:0}));
let drag={active:false,slotIdx:-1,startX:0,startY:0,lastY:0,pulled:false};
let rowIdx=0, posInRow=0, stepParity=0, pendingCall='';
let pullsTotal=0, swapsTotal=0;
let callBtns=[];

function hideHint(){if(!hintGone){hintGone=true;const e=MM.$('#hint');if(e)e.classList.add('gone');}}
function side(on){const e=MM.$('#side');if(e)e.classList.toggle('open',on);}

function geom(){
  const w=cv.w||1200,h=cv.h||700,vj=MMX.vjOn;
  const top=vj?16:64, pad=22;
  const chartW=vj?w*0.34:clamp(w*0.34,250,380);
  const chartX=pad, chartY=top+10, chartH=h-chartY-pad;
  const belfryX=chartX+chartW+18, belfryY=top+10, belfryW=Math.max(340,w-belfryX-pad), belfryH=chartH;
  const colW=belfryW/NBELLS;
  const ropeX=i=>belfryX+(i+0.5)*colW;
  const sallyY=belfryY+belfryH*0.56;
  const btnY=chartY+48;
  const bw=(chartW-36)/3;
  callBtns=[
    {label:'BOB (B)',key:'bob',x:chartX+10,y:btnY,w:bw,h:30},
    {label:'SINGLE (S)',key:'single',x:chartX+18+bw,y:btnY,w:bw,h:30},
    {label:'ROUNDS (R)',key:'rounds',x:chartX+26+bw*2,y:btnY,w:bw,h:30}
  ];
  return {w,h,top,chartX,chartY,chartW,chartH,belfryX,belfryY,belfryW,belfryH,colW,ropeX,sallyY};
}

function degToSemis(d){
  const root=60+st.key;
  return MM.deg(d,st.scale,root)-MM.deg(0,st.scale,root);
}

function ringBell(bellId,gainMul=1,t=MM.now+0.005){
  MM.ensure();
  const semis=degToSemis(BELL_DEGS[bellId]);
  MMX.fire(bellId,t,{pos:0,semis,maxDur:2.4,gain:st.bellLv*gainMul,dest:N.pre,fadeIn:0.004,fadeOut:0.35});
  const slotIdx=order.indexOf(bellId);
  if(slotIdx>=0){ropes[slotIdx].flash=1;}
}

function pullRope(slotIdx,strength=1){
  MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
  const rp=ropes[slotIdx];
  if(!rp)return;
  const bellId=order[slotIdx];
  rp.pull=Math.max(rp.pull,58*strength);
  rp.vel=-120;
  rp.stroke=1-rp.stroke;
  ringBell(bellId,clamp(0.75+strength*0.3,0.6,1.15));
  pullsTotal++;
  if(st.backstroke>0.15){
    rp.pendingBack=0.38+st.inertia*0.28;
  }
}

function swapAdjacent(idxA,idxB){
  if(idxA<0||idxB<0||idxA>=NBELLS||idxB>=NBELLS||idxA===idxB)return;
  const tmp=order[idxA];order[idxA]=order[idxB];order[idxB]=tmp;
  history.push(order.slice());
  if(history.length>26)history.shift();
  swapsTotal++;
  ringBell(order[idxA],0.85,MM.now+0.005);
  ringBell(order[idxB],0.85,MM.now+0.085);
}

function applyMethodRow(){
  if(st.method==='rounds')return;
  const next=order.slice();
  const swapPairs=pairs=>{
    for(const [a,b] of pairs){const t=next[a];next[a]=next[b];next[b]=t;}
  };
  if(pendingCall==='rounds'){
    pendingCall='';
    order=[0,1,2,3,4,5];
    history.push(order.slice());
    if(history.length>26)history.shift();
    MM.toast('ROUNDS (1-2-3-4-5-6)');
    return;
  }
  if(pendingCall==='bob'){
    pendingCall='';
    swapPairs([[1,2],[3,4]]);
    order=next;history.push(order.slice());if(history.length>26)history.shift();
    MM.toast('BOB called');
    return;
  }
  if(pendingCall==='single'){
    pendingCall='';
    swapPairs([[2,3],[4,5]]);
    order=next;history.push(order.slice());if(history.length>26)history.shift();
    MM.toast('SINGLE called');
    return;
  }
  if(st.method==='plainhunt'){
    if(stepParity%2===0)swapPairs([[0,1],[2,3],[4,5]]);
    else swapPairs([[1,2],[3,4]]);
  }else if(st.method==='plainbob'){
    if(stepParity%2===0)swapPairs([[0,1],[2,3],[4,5]]);
    else if(next[0]===0)swapPairs([[2,3],[4,5]]); // lead-end dodge!
    else swapPairs([[1,2],[3,4]]);
  }else if(st.method==='grandsire'){
    if(stepParity%2===0)swapPairs([[0,1],[2,3],[4,5]]);
    else swapPairs([[0,1],[3,4]]);
  }
  stepParity++;
  order=next;
  history.push(order.slice());
  if(history.length>26)history.shift();
}

function ptInRect(x,y,r){return x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;}

function hit(x,y,phase){
  MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();
  if(phase==='down'){
    hideHint();
    if(!MMX.vjOn){
      for(const b of callBtns){
        if(ptInRect(x,y,b)){
          pendingCall=b.key;
          if(!MM.playing){applyMethodRow();ringBell(order[0],0.9);}
          else MM.toast('Next row: '+b.key.toUpperCase());
          return;
        }
      }
    }
    if(x>=G.belfryX && x<=G.belfryX+G.belfryW){
      const idx=clamp(Math.floor((x-G.belfryX)/G.colW),0,NBELLS-1);
      drag={active:true,slotIdx:idx,startX:x,startY:y,lastY:y,pulled:false};
      MM.$('#cv').classList.add('grabbing');
      // Immediate gentle tug feedback on click
      ropes[idx].pull=18;
    }
  }else if(phase==='move' && drag.active){
    const idx=drag.slotIdx;
    const dy=y-drag.startY;
    const dx=x-drag.startX;
    ropes[idx].pull=clamp(dy,0,115);
    ropes[idx].dragX=clamp(dx,-G.colW*1.1,G.colW*1.1);
    if(!drag.pulled && dy>30){
      drag.pulled=true;
      pullRope(idx,clamp(dy/75,0.75,1.25));
    }
    // Check horizontal swap across neighbour!
    if(dx>G.colW*0.58 && idx<NBELLS-1){
      swapAdjacent(idx,idx+1);
      ropes[idx].dragX=0;
      drag.slotIdx=idx+1;
      drag.startX=x;
      MM.toast('Swapped bells '+(order[idx]+1)+' & '+(order[idx+1]+1));
    }else if(dx<-G.colW*0.58 && idx>0){
      swapAdjacent(idx,idx-1);
      ropes[idx].dragX=0;
      drag.slotIdx=idx-1;
      drag.startX=x;
      MM.toast('Swapped bells '+(order[idx-1]+1)+' & '+(order[idx]+1));
    }
  }else if(phase==='up' && drag.active){
    const idx=drag.slotIdx;
    if(!drag.pulled){
      pullRope(idx,0.95);
    }
    ropes[idx].dragX=0;
    drag.active=false;
    MM.$('#cv').classList.remove('grabbing');
  }
}

let gapCounter=0;
function step(s,t){
  // Handstroke gap adds a slight breathing rest between backstroke and next handstroke
  if(posInRow===0 && rowIdx%2===0 && gapCounter===0 && st.handGap>0.2){
    gapCounter=1;
    return;
  }
  gapCounter=0;
  const bellId=order[posInRow];
  const slotIdx=posInRow;
  ropes[slotIdx].pull=54;
  ropes[slotIdx].stroke=rowIdx%2;
  ringBell(bellId,posInRow===0?1.05:0.88,t);
  posInRow++;
  if(posInRow>=NBELLS){
    posInRow=0;
    rowIdx++;
    applyMethodRow();
  }
}

function draw(now){
  cv.fit();
  const dt=clamp(now-(tPrev||now),0.001,0.05);
  tPrev=now;
  G=geom();
  phase+=dt;

  // Rope spring physics & backstroke returns
  for(let i=0;i<NBELLS;i++){
    const rp=ropes[i];
    rp.flash=Math.max(0,rp.flash-dt*2.8);
    if(!(drag.active && drag.slotIdx===i)){
      const springK=18-(st.inertia*9);
      rp.vel+=(-rp.pull*springK - rp.vel*4.8)*dt;
      rp.pull=clamp(rp.pull+rp.vel*dt,-35,120);
      rp.dragX*=Math.pow(0.05,dt);
    }
    if(rp.pendingBack>0){
      rp.pendingBack-=dt;
      if(rp.pendingBack<=0){
        rp.pendingBack=0;
        rp.pull=-22;
        ringBell(order[i],0.68*st.backstroke);
      }
    }
  }
  if(N.mix)N.mix.gain.setTargetAtTime(st.lv,MM.now,0.03);

  const g=cv.g, lvl=MM.level?MM.level():0, vj=MMX.vjOn;
  // Deep oak ringing-chamber backdrop
  g.fillStyle='#1c1712';
  g.fillRect(0,0,G.w,G.h);

  // Left: Parchment Blue-Line Method Peal Board
  const {chartX,chartY,chartW,chartH,belfryX,belfryY,belfryW,belfryH,colW,ropeX,sallyY}=G;
  g.fillStyle='#f0e8d5';
  g.fillRect(chartX,chartY,chartW,chartH);
  g.strokeStyle='#e5c878';g.lineWidth=3;g.strokeRect(chartX+2,chartY+2,chartW-4,chartH-4);
  g.strokeStyle='#1e1914';g.lineWidth=1.5;g.strokeRect(chartX+7,chartY+7,chartW-14,chartH-14);

  g.fillStyle='#1e1914';
  g.font='700 16px "Cinzel",serif';g.textAlign='center';g.textBaseline='top';
  g.fillText('PEAL BOARD · '+st.method.toUpperCase(),chartX+chartW/2,chartY+16);

  if(!vj){
    for(const b of callBtns){
      g.fillStyle=pendingCall===b.key?'#a6262b':'#1e1914';
      g.fillRect(b.x,b.y,b.w,b.h);
      g.strokeStyle='#e5c878';g.lineWidth=1.2;g.strokeRect(b.x,b.y,b.w,b.h);
      g.fillStyle='#f0e8d5';
      g.font='600 11px "IBM Plex Mono",monospace';g.textAlign='center';g.textBaseline='middle';
      g.fillText(b.label,b.x+b.w/2,b.y+b.h/2);
    }
  }

  // Scrolling Blue-Line Permutation History
  const listTop=chartY+94, listH=chartH-110;
  const maxRows=Math.min(history.length, Math.floor(listH/20));
  const slice=history.slice(-maxRows);
  const cStep=(chartW-48)/NBELLS;
  const cStart=chartX+24+cStep*0.5;

  // Draw Cobalt Treble Line (bell 0) and Crimson Hunting Blue Line (bell 1)
  if(slice.length>1){
    const drawPath=(bellId,col,lw)=>{
      g.strokeStyle=col;g.lineWidth=lw;g.lineJoin='round';g.beginPath();
      slice.forEach((row,ri)=>{
        const ci=row.indexOf(bellId);
        const px=cStart+ci*cStep, py=listTop+ri*20+10;
        if(ri===0)g.moveTo(px,py);else g.lineTo(px,py);
      });
      g.stroke();
    };
    drawPath(0,'rgba(32,78,138,0.68)',2.5);
    drawPath(1,'rgba(166,38,43,0.85)',3.2);
  }
  slice.forEach((row,ri)=>{
    const py=listTop+ri*20+10;
    const isLatest=ri===slice.length-1;
    if(isLatest){
      g.fillStyle='rgba(229,200,120,0.35)';
      g.fillRect(chartX+14,py-9,chartW-28,18);
    }
    row.forEach((bellId,ci)=>{
      const px=cStart+ci*cStep;
      g.fillStyle=bellId===1?'#a6262b':bellId===0?'#204e8a':'#1e1914';
      g.font=(isLatest?'700 ':'600 ')+'13px "IBM Plex Mono",monospace';
      g.textAlign='center';g.textBaseline='middle';
      g.fillText(String(bellId+1),px,py);
    });
  });

  // Right: Belfry Ringing Chamber & Six Hanging Wool Sallies
  g.fillStyle='#241d17';
  g.fillRect(belfryX,belfryY,belfryW,belfryH);
  g.strokeStyle='#e5c878';g.lineWidth=2;g.strokeRect(belfryX,belfryY,belfryW,belfryH);

  // Ceiling timber beam & rope bosses
  g.fillStyle='#3a2c20';
  g.fillRect(belfryX,belfryY,belfryW,52);
  g.strokeStyle='#e5c878';g.lineWidth=1.5;
  g.beginPath();g.moveTo(belfryX,belfryY+52);g.lineTo(belfryX+belfryW,belfryY+52);g.stroke();

  // Subtle acoustic halo behind active ropes
  if(lvl>0.02){
    const glow=g.createRadialGradient(belfryX+belfryW*0.5,belfryY+belfryH*0.5,20,belfryX+belfryW*0.5,belfryY+belfryH*0.5,belfryW*0.55);
    glow.addColorStop(0,'rgba(229,200,120,'+(lvl*0.24).toFixed(3)+')');
    glow.addColorStop(1,'rgba(229,200,120,0)');
    g.fillStyle=glow;g.fillRect(belfryX,belfryY,belfryW,belfryH);
  }

  for(let i=0;i<NBELLS;i++){
    const bellId=order[i];
    const rp=ropes[i];
    const rx=ropeX(i)+rp.dragX;
    const sy=sallyY+rp.pull;

    // Ceiling pulley & bell number medallion
    g.fillStyle=rp.flash>0.15?'#e5c878':'#1c1712';
    g.beginPath();g.arc(ropeX(i),belfryY+26,17,0,TAU);g.fill();
    g.strokeStyle='#e5c878';g.lineWidth=2;g.stroke();
    g.fillStyle=rp.flash>0.15?'#1c1712':'#f0e8d5';
    g.font='700 15px "Cinzel",serif';g.textAlign='center';g.textBaseline='middle';
    g.fillText(String(bellId+1),ropeX(i),belfryY+27);

    // Hemp rope from ceiling down to tail-end
    g.strokeStyle='#d4c29a';g.lineWidth=4.5;
    g.beginPath();g.moveTo(ropeX(i),belfryY+44);g.quadraticCurveTo(rx,belfryY+belfryH*0.32,rx,sy-48);g.stroke();
    // Tail end below sally
    g.strokeStyle='#c2ae82';g.lineWidth=3.5;
    g.beginPath();g.moveTo(rx,sy+48);g.lineTo(rx,Math.min(belfryY+belfryH-28,sy+145));g.stroke();

    // Striped fuzzy wool sally (the handle you pull!)
    const cols=SALLY_COLS[bellId];
    for(let seg=0;seg<6;seg++){
      const yy=sy-45+seg*15;
      g.fillStyle=cols[seg%3];
      g.beginPath();g.roundRect(rx-12,yy,24,16,7);g.fill();
      g.strokeStyle='#1c1712';g.lineWidth=1;g.stroke();
    }
    if(rp.flash>0.1){
      g.strokeStyle='#e5c878';g.lineWidth=2.5;
      g.beginPath();g.arc(rx,sy,26+rp.flash*18,0,TAU);g.stroke();
    }

    // Floor label (order position + bell role)
    g.fillStyle='#e5c878';
    g.font='600 11px "IBM Plex Mono",monospace';g.textAlign='center';g.textBaseline='bottom';
    g.fillText(bellId===0?'TREBLE':bellId===5?'TENOR':'BELL '+(bellId+1),ropeX(i),belfryY+belfryH-10);
  }
}

function mk(sec,fn){const c=MM.ctx,sr=c.sampleRate,n=Math.floor(sec*sr),b=c.createBuffer(1,n,sr),d=b.getChannelData(0);let m=0;for(let i=0;i<n;i++){d[i]=fn(i/sr,i,sr);m=Math.max(m,Math.abs(d[i]));}if(m>0)for(let i=0;i<n;i++)d[i]=d[i]/m*0.85;return b;}
function towerBell(f0){
  // Realistic bronze bell partial ratios: hum (0.5), prime (1.0), minor 3rd tierce (1.189), fifth (1.5), nominal (2.0)
  return mk(2.6,(t)=>{
    const strike=(R()*2-1)*Math.exp(-t*120)*0.32;
    const v=0.45*Math.sin(TAU*f0*0.5*t)*Math.exp(-t*0.85)
      +0.95*Math.sin(TAU*f0*t)*Math.exp(-t*1.35)
      +0.55*Math.sin(TAU*f0*1.189*t)*Math.exp(-t*1.9)
      +0.35*Math.sin(TAU*f0*1.5*t)*Math.exp(-t*2.5)
      +0.4*Math.sin(TAU*f0*2.0*t)*Math.exp(-t*3.1);
    return (v+strike)*Math.min(1,t*220);
  });
}
const FBS={
  b1:()=>towerBell(587.33),
  b2:()=>towerBell(523.25),
  b3:()=>towerBell(493.88),
  b4:()=>towerBell(440.00),
  b5:()=>towerBell(392.00),
  b6:()=>towerBell(293.66)
};

const cfg={
  bpm:116,div:3,swing:0,step,draw,
  start:()=>{posInRow=0;},
  stop:()=>{posInRow=0;},
  onSamples:list=>{MMX.assign(list);},
  key:e=>{
    if(MMX.key(e))return;
    const k=e.key.toLowerCase();
    if(k==='g')side();
    else if(k==='b'){pendingCall='bob';if(!MM.playing)applyMethodRow();}
    else if(k==='s'){pendingCall='single';if(!MM.playing)applyMethodRow();}
    else if(k==='r'){pendingCall='rounds';if(!MM.playing)applyMethodRow();}
    else if(/^[1-6]$/.test(k))pullRope(+k-1,1.0);
  },
  setup(){
    MM.ensure();
    const c=MM.ctx;
    N.mix=c.createGain();N.mix.gain.value=st.lv;N.mix.connect(MM.out);
    N.pre=c.createGain();N.pre.connect(N.mix);

    Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());
    cv=MM.canvas('#cv');
    G=geom();

    MMX.init({
      state:st,
      slots:[
        ['Bell 1 (Treble)','b1'],
        ['Bell 2','b2'],
        ['Bell 3','b3'],
        ['Bell 4','b4'],
        ['Bell 5','b5'],
        ['Bell 6 (Tenor)','b6']
      ].map(([label,kind])=>({label,kind,rv:0.38,dl:0.12,gain:0.9})),
      onSlot:i=>{MMX.fire(i,MM.now+0.02,{maxDur:2.2,dest:N.pre});},
      factory:fac(),
      keys:[
        ['pull any wool sally down','swing that bell (handstroke + backstroke)'],
        ['drag a rope across its neighbour','swap adjacent bells in the permutation'],
        ['1 to 6','pull ropes 1 to 6 from the keyboard'],
        ['B / S / R','call a Bob, Single or return to Rounds'],
        ['G','open or close settings drawer'],
        ['D','open sample deck with S and E trim handles'],
        ['F','full-screen peal-board VJ mode']
      ]
    });
    MMX.vj('#view');
    const C=[0,1,2,3].map(k=>MM.$('#c'+k));
    MMX.ctl(C[0],'method',{type:'select',label:'Method',options:[['plainbob','Plain Bob Minor'],['plainhunt','Plain Hunt'],['grandsire','Grandsire'],['rounds','Rounds (manual)']]});
    MMX.ctl(C[0],'handGap',{label:'Handstroke gap',min:0,max:1});
    MMX.ctl(C[1],'inertia',{label:'Bell inertia',min:0.1,max:1});
    MMX.ctl(C[1],'backstroke',{label:'Backstroke rebound',min:0,max:1});
    MMX.ctl(C[2],'tempo',{label:'Tempo',min:60,max:160,step:1,cc:1,on:v=>MM.bpm=v});
    MMX.ctl(C[2],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});
    MMX.ctl(C[2],'scale',{type:'select',label:'Scale',options:[['major','major'],['minor','minor'],['dorian','dorian'],['penta','major pentatonic'],['lydian','lydian']]});
    [['bellLv','Bells'],['lv','Master level']].forEach(([k,l])=>MMX.ctl(C[3],k,{label:l,min:0,max:1.5}));
    MM.drag(MM.$('#cv'),hit);
    MM.$('#gear').onclick=()=>side();
  }
};
function fac(){
  const b0=JSON.parse(JSON.stringify(st)),P0=o=>({full:{params:Object.assign({},b0,o),extra:null}});
  return{
    'Plain Bob Minor (default)':{},
    'Brisk Plain Hunt':P0({method:'plainhunt',tempo:136,handGap:0.25}),
    'Solemn minor belfry':P0({method:'grandsire',scale:'minor',tempo:88,inertia:0.9}),
    'Lydian glass bells':P0({method:'plainbob',scale:'lydian',tempo:108}),
    'Manual hand-rung rounds':P0({method:'rounds',backstroke:0.9,tempo:100})
  };
}
MM.init(cfg);
