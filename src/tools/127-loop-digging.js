/*META
{"title": "Loop Digging", "deep": true, "category": "found-sound production", "date": "2026-12-02", "interaction": "Metal detecting: sweep a detector coil over a beach made of your long recording; it beeps faster and higher over good loop points and lets you hear the sand under the coil; hold the mouse still to dig, and the loop you dig up joins the groove", "interaction_family": "Metal detecting (sweep and dig)", "kicker": "FOUND-SOUND PRODUCTION · DIGGING: HUNTING A LONG RECORDING FOR THE FEW SECONDS THAT LOOP", "bpm": 122, "idea": "Producers who sample spend most of their time digging: listening through long records, phone recordings and field tapes for the two seconds that loop perfectly. Loop Digging turns that hunt into beachcombing. Your recording becomes a beach, the detector reads every spot for how well a loop starting there would repeat, and when it sings you dig. Each find drops into a house or garage groove at the right length for the tempo; four finds and the filter opens, the riser climbs and the drop lands.", "controls": "8 slots (the beach recording, kick, clap, hat, bass, pad, riser, detector voice); loop length in bars, dig time, snap search width, finds needed for the drop, drop length, groove (house or garage), swing, tempo, key and scale, chop density in the drop; detector, preview and find levels; drums, bass, pad, riser and reverb levels; a vaporwave VJ view.", "how": "Move the mouse over the beach (the striped strip of sand drawn from your recording). The detector beeps faster and higher over good loop points and you hear the sound under the coil. Hold the mouse still to dig: the best loop within reach is snapped to a hit and starts looping in the groove. Dig four and the drop comes. Click a find in the tray to mute it, B buries every find, X drops now, 1 to 4 mute finds. PLAY (Space) runs the groove on its own. Settings (G) hold loop length, groove and key; the deck (D) holds your sounds with the S and E trim handles (trimming slot 1 chooses which part of your recording is the beach); F is full screen.", "play": "You play it like a beachcomber with a metal detector. Sweep slowly and listen: the beeps tell you where a loop would repeat cleanly, and the sound under the coil tells you what it is. When you hear something you like, stop and hold to dig. The digging is the arranging: each find is a layer, the order you dig them is the order they arrive, and the fourth find opens the filter for the drop. Bury them all and start a new stretch of beach.", "fonts": "family=VT323&family=Montserrat:wght@400;700;900", "try": ["Load a long phone recording from a party, a market or a car journey into slot 1 and trim it with S and E to the most promising minute. Sweep the whole beach slowly and dig only where the detector races.", "Set LOOP LENGTH to half a bar and dig four tiny loops from one spoken voice memo: they stack into a stuttering vocal hook over the garage groove.", "Load an old record you own, set the tempo to its speed (count it with the clap) and dig a one-bar break, then a two-bar chord loop from somewhere else on the same record."], "manifesto": {"name": "Digging: hunting through long recordings for the few seconds that loop, the everyday craft of sampling-based house, garage and hip-hop producers", "short": "Digging for loops", "author": "Inspired by the crate-digging practice of sampling producers since the 1980s, who search records, tapes and phone recordings for usable loops", "year": "1980s to now", "where": "Sampling culture, from record shops to phone voice memos", "ideas": ["In our words: most of sampling is listening. A long recording is searched, often for hours, for the short stretch that can repeat without sounding like a repeat.", "In our words: a good loop usually starts on a hit, lasts a whole number of beats at the tempo you want, and ends sounding like its own beginning, so the join cannot be heard.", "In our words: what you dig up and in what order is already the arrangement. A track can be built simply by adding finds one at a time and then opening the filter for the drop.", "In our words: the source matters less than the ear. A car journey, a busker or a kitchen can hold a better loop than a famous record, and it is your own.", "In our words: sample only what you have the right to use; your own recordings are always safe to dig."], "quotes": [], "system": "Slot 1 (trimmed with S and E) is laid out as the beach. Its loudness is measured a hundred times a second. For every spot, the detector scores how good a loop of LOOP LENGTH bars (at the tempo) starting there would be: half the score is how alike that stretch is to the stretch after it, a third is how strongly a hit starts there, and the rest is how smoothly the end meets the start. If the beach is shorter than two loops, the loop length is halved until it fits. The beep rate and pitch follow the score under the coil, and a short grain of the recording plays as you move. Holding still for DIG TIME digs: the best-scoring spot within SNAP WIDTH is chosen, and that loop is played on every loop boundary of the groove at exactly its length. The drums run through a low-pass filter that opens as finds are added; when FINDS FOR THE DROP is reached, a two-bar riser runs and then the drop: filter open, full drums, bass and pad stabs, and the first find chopped into eighths at CHOP DENSITY, for DROP LENGTH bars.", "dubious": "The loop score is a rough guide based on loudness alone, not pitch or harmony, so it finds rhythmic loops better than smooth ones; trust your ears over the beeps."}, "design": {"name": "Vaporwave: an internet art and music aesthetic of the early 2010s, with pastel pink and cyan gradients, sunsets over perspective grids, old operating-system windows and wide-spaced lettering", "short": "Vaporwave", "who": "Anonymous online musicians and designers of the early 2010s", "era": "early 2010s", "hallmarks": ["Pastel gradients of pink, violet and cyan, with a striped setting sun over a glowing perspective grid; here the sun sits behind the beach and pulses with the groove.", "Old desktop windows with bevelled grey frames and blue title bars, used as decoration; here each find is a little window in the tray, named like an old file.", "Wide-spaced full-width lettering and slowed-down nostalgia; here the title is spaced out across the sky and the beach is made from your own past recordings."], "works": ["Search for vaporwave album artwork from the early 2010s", "Look up the perspective-grid sunset motif in 1980s synth album covers that vaporwave borrowed", "Search for screenshots of mid-1990s desktop operating systems and their bevelled window frames"]}}
*/
/*CSS
:root{--bg:#1b0f2e;--fg:#fdf3ff;--acc:#ff71ce;--bar-bg:#c0c0c0;--bar-fg:#000;--bar-font:'VT323',monospace;--learn-font:'Montserrat',sans-serif;--learn-bg:#fdf3ff;--deck-bg:#efe6f7;--head-font:'Montserrat',sans-serif}
#view{position:absolute;inset:0;overflow:hidden;background:#1b0f2e}#cv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:none}
#hint{position:absolute;left:50%;top:12px;transform:translateX(-50%);background:#c0c0c0;color:#000;font:400 20px 'VT323';padding:3px 14px;border:2px outset #fff;pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear{position:absolute;left:10px;top:12px;z-index:21;font:400 18px 'VT323';background:#c0c0c0;color:#000;border:2px outset #fff;padding:2px 10px;cursor:pointer}
#side{position:absolute;left:0;top:0;bottom:0;width:310px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:50px 14px 14px;background:#c0c0c0;border-right:3px outset #fff;font:400 13px 'Montserrat';color:#000}#side.open{transform:none}
#side h3{font:400 18px 'VT323';color:#fff;background:linear-gradient(90deg,#000080,#ff71ce);padding:1px 6px;margin:12px 0 4px}
#side .mmx-ctl{grid-template-columns:100px 1fr 40px;font:400 12px 'Montserrat'}#side .mmx-ctl select{grid-column:2/4;min-width:0}
#side .bt{display:flex;gap:4px;flex-wrap:wrap;margin:6px 0}#side .bt button{font:400 16px 'VT323';border:2px outset #fff;background:#c0c0c0;color:#000;padding:2px 7px;cursor:pointer}#side .bt button:hover,#side .bt button.on{background:#ff71ce}
#side p{font-size:12px;margin:4px 0}
#mm-learn-dlg h2{font:900 26px/1.1 'Montserrat';letter-spacing:.08em}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Loop Digging: a vaporwave beach made from your recording; sweep a metal detector and dig up loops"></canvas>
<div id="hint">Sweep the detector over the beach, then hold the mouse still to dig up a loop</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><div class="bt"><button id="b-b">B · BURY ALL</button><button id="b-x">X · DROP NOW</button><button id="b-r">RANDOM DIG</button></div>
<h3>Digging</h3><div id="c0"></div><h3>Groove</h3><div id="c1"></div><h3>Tuning</h3><div id="c2"></div><h3>Levels</h3><div id="c3"></div></div>
*/
const TAU=Math.PI*2,R=Math.random,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const st=MMX.bind({bars:1,digTime:0.45,snap:0.35,dropAt:4,dropBars:16,groove:'house',swing:0.04,tempo:122,key:9,scale:'minor',chop:0.5,det:0.35,prev:0.55,find:0.9,drums:0.9,bass:0.7,pad:0.45,riser:0.7,rev:0.25,lv:0.95});
const PROG=[0,5,2,6],HUES=['#ff71ce','#01cdfe','#05ffa1','#b967ff','#fffb96','#ff9e6e'];
let N={},cv,G=null,Q=null,qKey='',finds=[],coil=null,lastMove=0,dig=null,section='dig',buildLeft=0,dropLeft=0,armed=false,level=0,lastT=0,touched=false,nextBeep=0,nextPrev=0,flash=0,dug=0,curBar=0;
function semis(d,o=0){return MM.deg(d,st.scale,st.key)+12*o-(st.key>5?12:0);}
function side(on){const s=MM.$('#side');s.classList.toggle('open',on??!s.classList.contains('open'));}
function touch(){if(!touched){touched=true;MM.$('#hint').classList.add('gone');}}
function geom(){const W=cv.w,H=cv.h;return{W,H,x0:W*0.05,x1:W*0.95,horizon:H*0.36,b0:H*0.50,b1:H*0.72,tray:H*0.76};}
function loopSec(){return st.bars*4*60/st.tempo;}
/* the detector's map: a loop score for every 10 ms of the beach */
function analyse(){const r=MMX.region(0),key=[r.b.length,r.a.toFixed(3),r.z.toFixed(3),st.bars,st.tempo,MMX.S.slots[0].rev].join('|');if(key===qKey&&Q)return Q;qKey=key;
  const b=r.b,sr=b.sampleRate,d=b.getChannelData(0),fr=Math.round(sr/100),a0=Math.floor(r.a*sr),n=Math.max(2,Math.floor(r.len*100)),e=new Float32Array(n);
  for(let k=0;k<n;k++){let s=0;const o=a0+k*fr;for(let j=0;j<fr;j+=4){const v=d[o+j]||0;s+=v*v;}e[k]=Math.sqrt(s/(fr/4));}
  let mx=0;for(const v of e)mx=Math.max(mx,v);const on=new Float32Array(n);for(let k=2;k<n;k++)on[k]=Math.max(0,e[k]-e[k-2]);let om=0;for(const v of on)om=Math.max(om,v);
  let bars=st.bars,L=Math.round(loopSec()*100);while(L*2>n&&L>12){bars/=2;L=Math.round(L/2);}
  const q=new Float32Array(n),mean=e.reduce((s,v)=>s+v,0)/n+1e-6;
  for(let p=0;p<n;p++){if(p+L>=n){q[p]=0;continue;}let df=0,c=0;const L2=Math.min(L,n-p-L);for(let i=0;i<L2;i+=2){df+=Math.abs(e[p+i]-e[p+L+i]);c++;}
    const sim=c?clamp(1-df/c/mean,0,1):0.3,seam=1-clamp(Math.abs(e[p]-e[Math.min(n-1,p+L)])/(mx+1e-6),0,1),o=om?clamp(Math.max(on[p],on[p+1]||0)/om*1.6,0,1):0;q[p]=clamp(0.5*sim+0.32*o+0.18*seam,0,1);}
  const pk=[];const cols=400;for(let k=0;k<cols;k++){let m=0;const s0=Math.floor(k/cols*n),s1=Math.max(s0+1,Math.floor((k+1)/cols*n));for(let j=s0;j<s1;j++)m=Math.max(m,e[j]);pk.push(mx?m/mx:0);}
  Q={q,n,L,bars,pk,dur:r.len};return Q;}
function fracAt(x){return clamp((x-G.x0)/(G.x1-G.x0),0,1);}
function qAt(f){const A=analyse();return A.q[Math.min(A.n-1,Math.floor(f*A.n))]||0;}
function hover(x,y){if(!G)return;coil={x,y};lastMove=performance.now();if(dig&&Math.hypot(x-dig.x,y-dig.y)>14)dig=null;}
function onBeach(y){return y>G.b0-30&&y<G.b1+20;}
function detector(){if(!coil||!G||!onBeach(coil.y)||performance.now()-lastMove>700||!MM.ctx||MM.ctx.state!=='running')return;const now=performance.now(),f=fracAt(coil.x),q=qAt(f);
  if(now>nextBeep){nextBeep=now+260-q*200;MMX.fire(7,MM.now+0.01,{semis:semis(Math.round(q*10),1),gain:st.det*st.lv*(0.4+q*0.6),maxDur:0.1,dest:N.mix});touch();}
  if(now>nextPrev){nextPrev=now+110;MMX.fire(0,MM.now+0.01,{pos:f,dur:0.13,maxDur:0.13,fadeIn:0.02,fadeOut:0.05,gain:st.prev*st.lv,pan:(f-0.5)*1.2,dest:N.mix});}}
function doDig(f){const A=analyse(),c=Math.floor(f*A.n),w=Math.round(st.snap*100);let best=c,bq=-1;for(let p=Math.max(0,c-w);p<=Math.min(A.n-1,c+w);p++){const s=A.q[p]-Math.abs(p-c)/(w+1)*0.08;if(s>bq){bq=s;best=p;}}
  const fd={p:best/A.n,len:A.L/100,bars:A.bars,q:A.q[best],hue:HUES[dug%HUES.length],id:++dug,mute:false,age:0};if(finds.length>=6)finds.shift();finds.push(fd);touch();flash=1;
  MMX.fire(0,MM.now+0.01,{pos:fd.p,dur:fd.len,maxDur:fd.len,fadeIn:0.005,fadeOut:0.03,gain:st.find*st.lv,dest:N.find});
  MM.tone(MM.mtof(72+semis(4)),MM.now+0.02,0.08,{gain:0.12,type:'square',dest:N.mix});MM.tone(MM.mtof(79+semis(0)),MM.now+0.1,0.15,{gain:0.12,type:'square',dest:N.mix});
  MM.toast(`FIND_${String(fd.id).padStart(2,'0')}.WAV · score ${(fd.q*100).toFixed(0)}`);if(!MM.playing)MM.toggle(true);
  if(finds.filter(x=>!x.mute).length>=st.dropAt&&section==='dig')armed=true;return fd;}
function bury(){finds=[];section='dig';armed=false;MM.toast('Every find is buried again');}
function dropNow(){if(section==='dig'){armed=true;if(!MM.playing)MM.toggle(true);MM.toast('The build starts on the next bar');}}
function hit(x,y,ph){if(!G)return;hover(x,y);
  if(ph==='down'){if(y>G.tray){const i=cardAt(x,y);if(i>=0){finds[i].mute=!finds[i].mute;MM.toast(finds[i].mute?'Muted':'Back in');}return;}if(onBeach(y))dig={x,y,t0:performance.now()};touch();}
  if(ph==='up')dig=null;}
function cardAt(x,y){const cw=Math.min(190,(G.W-40)/6);for(let i=0;i<finds.length;i++){const cx=20+i*(cw+8);if(x>cx&&x<cx+cw&&y>G.tray+6&&y<G.tray+6+86)return i;}return -1;}
function step(i,t,sd){const b16=i%16,bar=Math.floor(i/16),LB=Math.max(1,Math.round(st.bars*16));curBar=bar;
  if(b16===0){if(armed&&section==='dig'){armed=false;section='build';buildLeft=2;MMX.fire(6,t,{gain:st.riser*st.lv,dur:sd*32,maxDur:8,fadeIn:0.5,fadeOut:0.05,dest:N.mix});}
    else if(section==='build'){if(--buildLeft<=0){section='drop';dropLeft=st.dropBars;flash=1.5;}}else if(section==='drop'){if(--dropLeft<=0){section='dig';MM.toast('Breakdown: dig some more, or X for another drop');}}}
  const cut=section==='drop'?18000:section==='build'?1200+ (2-buildLeft)*3000+b16*200:300*Math.pow(2,Math.min(5,finds.filter(f=>!f.mute).length*1.15));N.lp.frequency.setTargetAtTime(cut,t,0.08);
  /* the finds loop at their own length */
  finds.forEach(f=>{if(f.mute)return;const fl=Math.max(1,Math.round(f.len/sd));if(i%fl===0){if(section==='drop'&&f===finds.find(x=>!x.mute)&&st.chop>0)return;MMX.fire(0,t,{pos:f.p,dur:Math.min(f.len,fl*sd),maxDur:fl*sd,fadeIn:0.004,fadeOut:0.02,gain:st.find*st.lv*0.8,dest:N.find});}});
  const first=finds.find(x=>!x.mute);if(section==='drop'&&first&&st.chop>0&&b16%2===0){const sl=(b16/2+(R()<st.chop*0.5?((R()*8)|0):0))%8;if(R()<0.5+st.chop*0.5)MMX.fire(0,t,{pos:first.p+sl/8*first.len/analyse().dur,dur:sd*2,maxDur:sd*2,fadeOut:0.02,gain:st.find*st.lv,semis:b16===14?12:0,dest:N.find});}
  const root=PROG[bar%4],D=st.drums*st.lv,house=st.groove==='house';
  if(house?b16%4===0:[0,7,10].includes(b16))MMX.fire(1,t,{gain:D*(section==='drop'?1:0.7),maxDur:0.5,dest:N.bus});
  if((b16===4||b16===12)&&section!=='dig'||(section==='dig'&&b16===12&&finds.length))MMX.fire(2,t,{gain:D*0.8,maxDur:0.4,rev:0.1,dest:N.bus});
  if(section==='build'&&buildLeft<=1&&b16%2===1)MMX.fire(2,t,{gain:D*0.25*(b16/16+0.3),maxDur:0.2,dest:N.bus});
  if(b16%4===2||(b16%2===1&&R()<0.35))MMX.fire(3,t,{gain:D*(b16%4===2?0.55:0.25),maxDur:0.12,pan:(R()-0.5)*0.5,dest:N.bus});
  if(section!=='dig'||finds.length>1){if(house?b16%4===2:[2,6,11,14].includes(b16))MMX.fire(4,t,{semis:semis(root,-1),gain:st.bass*st.lv,maxDur:sd*2.5,dest:N.bus});}
  if(section==='drop'){if(b16===0||b16===6||b16===10)[0,2,4].forEach(d=>MMX.fire(5,t,{semis:semis(root+d),gain:st.pad*st.lv*0.4,dur:sd*2,maxDur:1,rev:st.rev,dest:N.bus}));}
  else if(b16===0)[0,2,4].forEach(d=>MMX.fire(5,t,{semis:semis(root+d),gain:st.pad*st.lv*0.35,dur:sd*16,maxDur:5,fadeIn:0.4,fadeOut:1,rev:st.rev+0.2,dest:N.bus}));
  if(i%64===0&&!finds.length)MMX.fire(0,t,{pos:R()*0.7,dur:sd*32,maxDur:8,fadeIn:1,fadeOut:1.5,gain:st.prev*st.lv*0.4,rev:0.3,dest:N.mix});}
function draw(){cv.fit();G=geom();const g=cv.g,{W,H,x0,x1,horizon,b0,b1,tray}=G,vj=MMX.vjOn,lv=MMX.level();level+=(lv.rms-level)*0.25;const now=performance.now()/1000;lastT=now;
  if(dig&&performance.now()-dig.t0>st.digTime*1000){doDig(fracAt(dig.x));dig=null;}detector();
  const A=analyse();
  const fl=g.createLinearGradient(0,b1,0,H);fl.addColorStop(0,'#3a1d5c');fl.addColorStop(1,'#120822');g.fillStyle=fl;g.fillRect(0,0,W,H);
  /* sky and sun */
  const sk=g.createLinearGradient(0,0,0,horizon);sk.addColorStop(0,'#2b1055');sk.addColorStop(0.55,'#d53a9d');sk.addColorStop(1,'#ffb3d9');g.fillStyle=sk;g.fillRect(0,0,W,horizon);
  const sr=Math.min(W,H)*(vj?0.24:0.15)*(1+level*(vj?1.2:0.4)),sx=W*0.5,sy=horizon;g.save();g.beginPath();g.rect(0,0,W,horizon);g.clip();const sg=g.createLinearGradient(0,sy-sr,0,sy);sg.addColorStop(0,'#fffb96');sg.addColorStop(1,'#ff71ce');g.fillStyle=sg;g.beginPath();g.arc(sx,sy,sr,0,TAU);g.fill();
  g.fillStyle='#d53a9d';for(let k=0;k<7;k++){const yy=sy-sr*0.12-k*sr*0.13;g.fillRect(sx-sr,yy,sr*2,2+k*0.9);}g.restore();
  if(!vj){g.fillStyle='rgba(255,255,255,.92)';g.textAlign='center';g.font=`900 ${Math.min(42,W*0.034)}px Montserrat`;g.fillText('L O O P   D I G G I N G',W/2,horizon*0.34);g.font=`400 ${Math.min(22,W*0.018)}px VT323`;g.fillText('ＳＷＥＥＰ · ＬＩＳＴＥＮ · ＤＩＧ',W/2,horizon*0.34+26);}
  /* grid sea */
  g.fillStyle='#1b0f2e';g.fillRect(0,horizon,W,b0-horizon);g.strokeStyle=`rgba(1,205,254,${0.5+level})`;g.lineWidth=1;const sc=(now*st.tempo/60)%1;
  for(let k=0;k<10;k++){const f=(k+sc)/10,y=horizon+(b0-horizon)*f*f;g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}
  for(let k=-14;k<=14;k++){g.beginPath();g.moveTo(W/2+k*18,horizon);g.lineTo(W/2+k*W*0.09,b0);g.stroke();}
  /* the beach: the recording as sand, the loop score as a glow */
  g.fillStyle='#3a1d5c';g.fillRect(0,b0-30,W,b1-b0+50);const n=A.pk.length,cw=(x1-x0)/n;
  for(let k=0;k<n;k++){const q=A.q[Math.floor(k/n*A.n)]||0,h=(b1-b0)*0.85*A.pk[k];g.fillStyle=`rgba(${Math.round(255-q*250)},${Math.round(113+q*140)},${Math.round(206+q*48)},${0.35+q*0.6})`;g.fillRect(x0+k*cw,b1-h,cw+0.5,h);}
  g.strokeStyle='#fdf3ff';g.lineWidth=1;g.beginPath();g.moveTo(x0,b1+0.5);g.lineTo(x1,b1+0.5);g.stroke();
  const pr=MMX.S.slots[0];g.font='400 16px VT323';g.fillStyle='#fdf3ff';g.textAlign='left';g.fillText(`BEACH: ${pr.name||'built-in street recording'} · ${A.dur.toFixed(1)} s · loop ${A.bars} bar${A.bars===1?'':'s'}`,x0,b1+16);
  g.textAlign='right';g.fillText(`SECTION: ${section.toUpperCase()}${section==='drop'?' '+dropLeft:''} · FINDS ${finds.filter(f=>!f.mute).length}/${st.dropAt}`,x1,b1+16);
  /* dug holes */
  finds.forEach(f=>{const xa=x0+f.p*(x1-x0),xb=x0+Math.min(1,f.p+f.len/A.dur)*(x1-x0);g.strokeStyle=f.hue;g.lineWidth=2;g.strokeRect(xa,b0-24,Math.max(3,xb-xa),b1-b0+24);g.fillStyle=f.hue;g.font='400 15px VT323';g.textAlign='left';g.fillText(String(f.id).padStart(2,'0'),xa+3,b0-28);});
  /* the playhead of each find */
  if(MM.playing)finds.forEach(f=>{if(f.mute)return;const s=MMX.S.slots[0].ph;if(!s)return;});
  /* the tray of finds */
  const cwd=Math.min(190,(W-40)/6);g.textAlign='left';for(let i=0;i<6;i++){const cx=20+i*(cwd+8),cy=tray+6,f=finds[i];
    g.fillStyle=f?'#c0c0c0':'rgba(192,192,192,.18)';g.fillRect(cx,cy,cwd,86);g.strokeStyle='#fff';g.beginPath();g.moveTo(cx,cy+86);g.lineTo(cx,cy);g.lineTo(cx+cwd,cy);g.stroke();g.strokeStyle='#404040';g.beginPath();g.moveTo(cx+cwd,cy);g.lineTo(cx+cwd,cy+86);g.lineTo(cx,cy+86);g.stroke();
    if(!f){g.fillStyle='rgba(255,255,255,.5)';g.font='400 16px VT323';g.fillText('empty slot',cx+10,cy+48);continue;}
    const tb=g.createLinearGradient(cx,0,cx+cwd,0);tb.addColorStop(0,f.mute?'#808080':'#000080');tb.addColorStop(1,f.mute?'#b0b0b0':f.hue);g.fillStyle=tb;g.fillRect(cx+3,cy+3,cwd-6,18);g.fillStyle='#fff';g.font='400 17px VT323';g.fillText(`FIND_${String(f.id).padStart(2,'0')}.WAV`,cx+7,cy+17);
    g.fillStyle='#000';g.fillRect(cx+6,cy+26,cwd-12,38);g.strokeStyle=f.mute?'#555':f.hue;g.beginPath();const s0=Math.floor(f.p*n),s1=Math.max(s0+2,Math.floor(Math.min(1,f.p+f.len/A.dur)*n));for(let k=s0;k<s1;k++){const xx=cx+6+(k-s0)/(s1-s0)*(cwd-12),hh=(A.pk[k]||0)*17;g.moveTo(xx,cy+45-hh);g.lineTo(xx,cy+45+hh);}g.stroke();
    g.fillStyle='#000';g.font='400 15px VT323';g.fillText(`${f.bars} bar · score ${(f.q*100).toFixed(0)}${f.mute?' · MUTED':''}`,cx+7,cy+80);}
  /* the detector coil */
  if(coil){const q=onBeach(coil.y)?qAt(fracAt(coil.x)):0,cx=coil.x,cy=coil.y;g.strokeStyle='#fffb96';g.lineWidth=2;g.beginPath();g.moveTo(cx+14,cy-8);g.lineTo(cx+70,cy-90);g.stroke();g.lineWidth=4;g.strokeStyle=`rgb(${255-q*200},${150+q*105},${200})`;g.beginPath();g.ellipse(cx,cy,26,10,0,0,TAU);g.stroke();
    g.fillStyle='#c0c0c0';g.fillRect(cx+52,cy-118,64,26);g.fillStyle='#000';g.fillRect(cx+56,cy-114,56,18);g.fillStyle='#05ffa1';g.fillRect(cx+57,cy-113,54*q,16);g.fillStyle='#fff';g.font='400 14px VT323';g.fillText(`${(q*100).toFixed(0)}`,cx+60,cy-100);
    if(dig){const p=clamp((performance.now()-dig.t0)/(st.digTime*1000),0,1);g.strokeStyle='#05ffa1';g.lineWidth=5;g.beginPath();g.arc(cx,cy,34,-Math.PI/2,-Math.PI/2+p*TAU);g.stroke();}}
  if(flash>0){g.fillStyle=`rgba(255,113,206,${flash*0.25})`;g.fillRect(0,0,W,H);flash*=0.9;if(flash<0.02)flash=0;}
  if(vj){g.fillStyle=`rgba(1,205,254,${0.15+level*2})`;g.fillRect(0,H-8-level*80,W,8+level*80);}}
const mk=(len,fn)=>{const c=MM.ctx,sr=c.sampleRate,b=c.createBuffer(1,(sr*len)|0,sr),d=b.getChannelData(0);let pk=0;for(let i=0;i<d.length;i++){const v=fn(i/sr,i);d[i]=Number.isFinite(v)?v:0;pk=Math.max(pk,Math.abs(d[i]));}for(let i=0;i<d.length;i++)d[i]*=0.8/(pk||1);return b;};
/* the built-in beach: a made-up street recording, with chatter, a busker's riff, a clapping crowd, a passing bus and birds */
function beachFB(){const sp=60/122,riff=[0,3,7,10,7,3,5,3],cs=[];for(let k=0;k<26;k++)cs.push([R()*16,300+R()*500,0.08+R()*0.2]);let br=0,ch=0,ph=0;const sr=MM.ctx.sampleRate;
  return mk(16,t=>{br=br*0.996+(R()*2-1)*0.03;let v=br*1.5;const n=R()*2-1;ch=ch*0.8+n*0.2;
    cs.forEach(([s,f,d])=>{const lt=t-s;if(lt>0&&lt<d)v+=0.25*Math.sin(TAU*f*lt+3*Math.sin(TAU*f*0.5*lt))*ch*6*Math.sin(Math.PI*lt/d);});
    if(t>3&&t<11){const bt=(t-3)/sp,k=Math.floor(bt*2),lt=(bt*2-k)*sp/2,f=220*Math.pow(2,riff[k%8]/12);ph+=TAU*f/sr;v+=0.35*(Math.sin(ph)+0.4*Math.sin(2*ph)+0.2*Math.sin(3*ph))*Math.exp(-lt*5);}
    if(t>6&&t<14){const bt=(t-6)/sp,lt=(bt-Math.floor(bt))*sp;if(Math.floor(bt)%2===1)v+=n*0.9*Math.exp(-lt*40);v+=Math.sin(TAU*55*lt)*Math.exp(-lt*12)*(Math.floor(bt)%2===0?0.7:0);}
    if(t>11)v+=0.3*Math.sin(TAU*(40+(t-11)*4)*t)*Math.sin(Math.PI*clamp((t-11)/5,0,1));
    const bd=t%2.3;if(bd<0.15)v+=0.15*Math.sin(TAU*(3200+1500*Math.sin(TAU*25*bd))*bd)*Math.sin(Math.PI*bd/0.15);return v;});}
const FBS={beach:beachFB,kick:()=>mk(0.5,t=>Math.sin(TAU*(45*t+105*(1-Math.exp(-t*30))/30))*Math.exp(-t*6)),
  clap:()=>mk(0.4,t=>{const e=[0,0.011,0.022].reduce((s,o)=>s+(t>=o?Math.exp(-(t-o)*(o<0.02?120:16)):0),0);return (R()*2-1)*e;}),
  hat:()=>{let p=0;return mk(0.08,t=>{const n=R()*2-1,v=(n-p)*Math.exp(-t*55);p=n;return v;});},
  bass:()=>mk(0.8,t=>(Math.sin(TAU*130.81*t)+0.35*Math.sin(TAU*261.63*t))*Math.min(1,t*300)*Math.exp(-t*2.2)),
  pad:()=>mk(3,t=>{let v=0;for(const dt of [-0.15,0,0.13])for(let h=1;h<8;h++)v+=Math.sin(TAU*(261.63+dt*h)*h*t+h)/h/h**0.4;return v*Math.min(1,t*3)*Math.min(1,(3-t)*2);}),
  riser:()=>{let lp=0;return mk(4,t=>{lp+=(0.04+t*0.06)*((R()*2-1)-lp);return lp*1.4+0.3*Math.sin(TAU*(180*t+100*t*t));});},
  beep:()=>mk(0.1,t=>(Math.sin(TAU*261.63*t)+0.3*Math.sign(Math.sin(TAU*261.63*t)))*Math.min(1,t*800)*Math.exp(-t*30))};
function randomDig(){const A=analyse();let best=0,bq=-1;for(let k=0;k<30;k++){const p=R()*0.9,q=qAt(p);if(q>bq){bq=q;best=p;}}doDig(best);}
const cfg={bpm:122,div:4,get swing(){return st.swing;},step,draw,start:()=>{},stop:()=>{section='dig';armed=false;},onSamples:list=>{MMX.assign(list);qKey='';MMX.fire(0,MM.now+0.05,{dur:3,maxDur:3,fadeIn:0.2,fadeOut:0.6,gain:st.prev*st.lv,rev:0.2,dest:N.mix});MM.toast('A new beach: sweep the detector over it');},
  key:e=>{if(MMX.key(e))return;const k=e.key.toLowerCase();if(k==='b')bury();else if(k==='x')dropNow();else if(k==='g')side();else if(k==='n')randomDig();else if('1234'.includes(k)&&finds[+k-1]){finds[+k-1].mute=!finds[+k-1].mute;}},
  setup(){MM.ensure();const c=MM.ctx;N.mix=c.createGain();N.mix.connect(MM.out);N.bus=c.createGain();N.lp=c.createBiquadFilter();N.lp.type='lowpass';N.lp.frequency.value=400;N.lp.Q.value=2;N.bus.connect(N.lp);N.lp.connect(N.mix);N.find=c.createGain();N.find.connect(N.mix);
    Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());cv=MM.canvas('#cv');
    MMX.init({state:st,slots:[['The beach (a long recording)','beach'],['Kick','kick'],['Clap','clap'],['Hat','hat'],['Bass (pitched)','bass'],['Pad (pitched)','pad'],['Riser','riser'],['Detector voice (pitched)','beep']].map(([label,kind],i)=>({label,kind,rv:[0.1,0,0.1,0,0,0.3,0.2,0][i],gain:0.9})),
      onSlot:i=>{if(!MM.playing)MMX.fire(i,MM.now+0.02,{maxDur:2,dest:N.mix});},onTrim:()=>{qKey='';},onPreset:()=>{},
      factory:fac(),extra:{get:()=>({finds:finds.map(f=>[f.p,f.len,f.bars,f.q,f.mute?1:0])}),set:x=>{if(x&&Array.isArray(x.finds)){finds=x.finds.map(([p,len,bars,q,m],k)=>({p,len,bars,q,mute:!!m,hue:HUES[k%HUES.length],id:k+1,age:0}));dug=finds.length;}}},
      keys:[['move over the beach','sweep the detector (beeps and a preview)'],['hold still','dig up a loop'],['click a find','mute or unmute it'],['1 to 4','mute finds'],['N','dig at a good random spot'],['B','bury every find'],['X','build and drop on the next bar'],['G','settings drawer'],['F','vaporwave VJ view']],
      midiHelp:'Each note digs at a place along the beach (low notes at the start, high notes at the end). CC 1 chop density, CC 2 dig snap width.',
      midi:(n,v,on)=>{if(!on)return;doDig(clamp((n-36)/48,0,0.98));}});
    MMX.vj('#view');const C=[0,1,2,3].map(k=>MM.$('#c'+k));
    MMX.ctl(C[0],'bars',{type:'select',label:'Loop length',options:[[0.5,'Half a bar'],[1,'One bar'],[2,'Two bars'],[4,'Four bars']]});MMX.ctl(C[0],'digTime',{label:'Dig time (s)',min:0.15,max:1.5});MMX.ctl(C[0],'snap',{label:'Snap width (s)',min:0,max:1.5,cc:2});MMX.ctl(C[0],'dropAt',{label:'Finds for drop',min:1,max:6,step:1});
    MMX.ctl(C[1],'groove',{type:'select',label:'Groove',options:[['house','House (four to the floor)'],['garage','Two-step garage']]});MMX.ctl(C[1],'tempo',{label:'Tempo',min:80,max:150,step:1,on:v=>{MM.bpm=v;qKey='';}});MMX.ctl(C[1],'swing',{label:'Swing',min:0,max:0.25});MMX.ctl(C[1],'dropBars',{label:'Drop length (bars)',min:4,max:32,step:4});MMX.ctl(C[1],'chop',{label:'Chop density',min:0,max:1,cc:1});
    MMX.ctl(C[2],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});MMX.ctl(C[2],'scale',{type:'select',label:'Scale',options:[['minor','Minor'],['dorian','Dorian'],['major','Major'],['minpent','Minor pentatonic']]});
    [['det','Detector'],['prev','Preview'],['find','Finds'],['drums','Drums'],['bass','Bass'],['pad','Pad'],['riser','Riser'],['rev','Reverb'],['lv','Level']].forEach(([k,l])=>MMX.ctl(C[3],k,{label:l,min:0,max:k==='rev'?1:1.5}));
    const el=MM.$('#cv');MM.drag(el,hit);el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();hover(e.clientX-r.left,e.clientY-r.top);});el.addEventListener('pointerleave',()=>{coil=null;dig=null;});
    MM.$('#gear').onclick=()=>side();MM.$('#b-b').onclick=bury;MM.$('#b-x').onclick=dropNow;MM.$('#b-r').onclick=randomDig;}};
function fac(){const b0=JSON.parse(JSON.stringify(st)),P0=o=>({full:{params:Object.assign({},b0,o),extra:null}});
  return{'Beach walk (default)':{},'Garage stutter (half-bar loops)':P0({groove:'garage',bars:0.5,tempo:132,chop:0.8,swing:0.12}),'Long chords (two-bar loops)':P0({bars:2,tempo:118,dropAt:3,scale:'dorian',key:2}),'Quick drop (two finds)':P0({dropAt:2,dropBars:8,tempo:126}),'Slow dig, deep house':P0({tempo:118,digTime:0.9,snap:0.8,pad:0.7,chop:0.2})};}
MM.init(cfg);
