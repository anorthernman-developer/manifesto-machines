/*META
{"title": "Memo Scroll", "deep": true, "category": "found-sound production", "date": "2026-12-16",
"interaction": "Flicking a scrolling list with momentum (flick to build, catch for the drop): your voice memos and field recordings are a long list of stamped white labels that scroll past a red line. Drag the list or flick it (or use the mouse wheel) and it keeps gliding with momentum: every memo that crosses the line plays its chop. Flick slowly and each memo plays a whole phrase; flick hard and the chops shorten into a stutter, rise in pitch and fill the build meter while a riser swells. Catch the list (press on it while it is still moving) when the meter is full and the drop lands: the memo you caught becomes the hook over a full house or garage groove.",
"interaction_family": "Flicking a scrolling list with momentum",
"kicker": "FOUND-SOUND PRODUCTION · SKIMMING THE PHONE ARCHIVE: SCROLL, CATCH, DROP",
"bpm": 128,
"idea": "Many contemporary found-audio dance producers work from the archive in their pocket: years of voice memos, phone videos and field recordings. They skim it at speed, catch a phrase that hits, chop it, pitch it into a melody and lay it over house or garage drums, building to a euphoric drop. Memo Scroll makes the skimming itself the instrument: the list of memos scrolls with momentum past a line, everything that crosses the line plays, the speed of your flick shapes the chops and the build, and catching the list lands the drop with the memo you caught as the hook.",
"controls": "8 slots (two voice memos, a field recording, a phone-piano chord, kick, clap, hat and a whoosh); number of memo cards (12, 24 or 36), friction (how long a flick glides), flick strength, chop length, how much speed shortens the chops, melody or natural pitch, pitch spread; build sensitivity, how full the meter must be to catch a drop, drop length in bars, pitch ramp during the build, hook rhythm (skip, four to the floor, garage stab, rolling); groove (house, garage, none), drift while PLAY runs, tempo, key and scale; levels; a full-screen white-label VJ view.",
"how": "The middle of the screen is a long list of memo cards, stamped like white-label records, each one a chop of one of your recordings (slots 1 to 3) with a date, a time and a place written on it. A red line runs across the list. Drag the list up or down, or flick it and let go: it keeps gliding and slows with friction (the mouse wheel and the Up and Down arrows flick it too). Every card whose middle crosses the red line plays its chop, pitched to its scale degree. The faster the list moves, the shorter the chops, so a hard flick becomes a stutter; fast scrolling also fills the BUILD meter on the right, ramps the chops up in pitch and swells a riser. Press on the list while it is moving and the list is caught: if the build meter is past the catch mark, the DROP lands, the full groove comes in and the memo you caught becomes the hook for the next bars. Click a card without moving to audition it. PLAY runs the groove and lets the list drift on its own. N writes a new journal (new cards), C catches, M switches between melody and natural pitch. Settings (G) hold the list, build and groove; the deck (D) holds your sounds with the S and E trim handles; F is the full-screen view.",
"play": "Flicking a list is the gesture everyone already uses to skim a phone archive, so it fits a method built on skimming your own recordings. Momentum turns it into a performance: the speed of your flick is the speed of the chops, a long hard scroll is a build, and catching the list is the moment of choice, the drop, when one memo out of hundreds becomes the hook.",
"fonts": "family=Special+Elite&family=Permanent+Marker",
"try": ["Load two voice memos of your own (a friend talking, you humming, a message someone left you) into slots 1 and 2, and a field recording (rain, a station, a kitchen) into slot 3. Trim each with the S and E handles to the best few seconds. Press N for a new journal and flick slowly: each card is a different moment from your own recordings.", "Choose natural pitch (M) and a short chop length, then flick hard and catch: a spoken sentence becomes a stuttering riser and then a hook over the garage groove. Try catching on different cards: every catch gives a different hook.", "Load a short piano or guitar chord you recorded on your phone into slot 4 and your own kick, clap and hat into slots 5 to 7. Set the groove to house, the drift to slow and press PLAY: the list now skims itself while you only flick and catch for the builds and drops."],
"manifesto": {"name": "Found-sound production: skimming the phone archive, catching a phrase, chopping and pitching it, and building to a euphoric drop over house and garage drums", "short": "Skimming the phone archive", "author": "Inspired by the working methods of contemporary found-audio dance producers who sample their own phone recordings", "year": "2010s onwards", "where": "UK and international dance music",
"ideas": ["In our words: the phone is a diary and a crate at once. Years of voice memos, videos and field recordings sit in it, dated and placed, waiting to be heard again.", "In our words: finding the sample is a performance in itself. Producers skim, scrub and audition quickly, and the moment of catching the right phrase is a creative choice, not admin.", "In our words: a chop is a tiny slice of a recording, often pitched so that a spoken or sung phrase becomes a melody; shorter chops at speed turn into stutters and rolls.", "In our words: the build raises tension by thinning the drums, rolling the snare, sweeping noise and pitching things up; the drop releases it with the full groove and the hook.", "In our words: the emotional charge comes from real voices and real places, slightly worn and lo-fi, set against the clean, physical push of house and garage drums."],
"quotes": [],
"system": "The list holds 12, 24 or 36 cards. Each card points at one of the three memo slots, a start position inside that slot's trimmed region, a length in beats and a scale degree. The list position is measured in pixels; every frame the tool checks which card middles crossed the red line since the last frame and plays them. Speed is measured in pixels per second: the chop length is divided by one plus three times the normalised speed (times SPEED SHORTENS CHOPS), so fast scrolling stutters. Normalised speed above about a third fills the build meter (times BUILD SENSITIVITY); below it the meter drains. During the build the chops rise by up to the PITCH RAMP in semitones, a noise riser swells and the kick thins out with a snare roll. Pressing on a moving list catches it: if the meter is past the CATCH MARK the drop starts for DROP LENGTH bars, the transport starts if it was stopped, and the caught card's chop plays the HOOK RHYTHM over a four-chord loop (degrees one, six, four, five) with the full groove. PLAY also drifts the list slowly, so it skims itself.",
"dubious": "Real producers each work differently and do not usually perform by scrolling a list; the list is a playful way to make skimming and catching audible. The built-in sounds are synthesised stand-ins for real voice memos and field recordings."},
"design": {"name": "White-label pressing: the promotional or independent dance record sold in a plain white sleeve, with a blank label rubber-stamped with a title and catalogue number, a hand-written marker note and one colour of stamp ink", "short": "White-label pressing", "who": "Independent dance labels, pressing plants, record shops and DJs", "era": "1980s onwards",
"hallmarks": ["A blank white or off-white label and sleeve with no artwork; here the background is an off-white sleeve and every memo card is a plain white label.", "Rubber-stamped titles and catalogue numbers in one ink colour, slightly crooked and unevenly inked; here card numbers, the red line and the BUILD and DROP marks are stamps that sit a little off square.", "Hand-written marker notes on the label (a track name, a tempo, a side); here each card carries a hand-written date, time and place, and the big label on the left spins as the list moves."],
"works": ["Search record-shop and collector archives for white-label promotional pressings of house and garage records from the 1990s", "Look up the history of test pressings and promotional white labels in dance music", "Search design archives for rubber-stamp and hand-lettered record labels"]}}
*/
/*CSS
:root{--bg:#efece4;--fg:#1f1d1a;--acc:#d2232a;--bar-bg:#1f1d1a;--bar-fg:#efece4;--bar-font:'Special Elite',monospace;--learn-font:'Special Elite',monospace;--learn-bg:#f6f4ee;--deck-bg:#f6f4ee;--deck-fg:#1f1d1a}
#view{position:absolute;inset:0;overflow:hidden;background:#efece4}#cv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:ns-resize}
#hint{position:absolute;left:50%;top:16px;transform:translateX(-50%) rotate(-1deg);background:#fbfaf6;color:#d2232a;font:20px 'Permanent Marker',cursive;padding:4px 16px;border:2px solid #d2232a;pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear{position:absolute;left:18px;top:18px;z-index:21;font:13px 'Special Elite',monospace;letter-spacing:.08em;background:#fbfaf6;color:#1f1d1a;border:1.5px solid #1f1d1a;padding:4px 10px;cursor:pointer;transform:rotate(-1.5deg)}
#side{position:absolute;left:0;top:0;bottom:0;width:330px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:56px 14px 14px;background:#f6f4ee;border-right:2px solid #1f1d1a;font:13px 'Special Elite',monospace;color:#1f1d1a}#side.open{transform:none}
#side h3{font:18px 'Permanent Marker',cursive;color:#d2232a;margin:14px 0 4px;border-bottom:1.5px dashed #1f1d1a;font-weight:400}
#side .mmx-ctl{grid-template-columns:130px 1fr 44px;font:12px 'Special Elite',monospace}#side .mmx-ctl select{grid-column:2/4;min-width:0}
#mm-learn-dlg h2{font:400 30px/1.15 'Permanent Marker',cursive}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:66px;bottom:auto;left:auto;right:30px;transform:none}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Memo Scroll: a list of voice memo cards scrolls with momentum past a red line; every card that crosses the line plays its chop; flick hard to build and catch the list to drop"></canvas>
<div id="hint">Flick the memo list: what crosses the red line plays. Flick hard, then catch it for the drop</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><h3>the list</h3><div id="c0"></div><h3>build and drop</h3><div id="c1"></div><h3>groove, tempo, key</h3><div id="c2"></div><h3>levels</h3><div id="c3"></div></div>
*/
const TAU=Math.PI*2,R=Math.random,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const st=MMX.bind({cards:24,friction:1.6,flick:1,chop:0.5,speedCut:1,pitchMode:'melody',spread:7,buildSens:1,catchMin:0.6,dropBars:4,ramp:7,hook:'skip',groove:'garage',drift:0.5,tempo:128,key:2,scale:'minor',memoLv:1,drumLv:0.8,chordLv:0.55,riserLv:0.6,lv:0.95});
const PLACES=['bus home','kitchen, late','rain on the shelter','stairwell','car park','corner shop','last train','seafront','after the gig','back garden','the lift','the ferry','taxi rank','launderette','school gates','a birthday','platform 4','under the bridge','the market','first snow','the long walk','dashboard','festival field','the hallway','bonfire night','swimming baths','night bus','the allotment'];
const MON=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'],SLOTPAT=[0,1,0,2,0,1],INK=['#d2232a','#2a4fa8','#1f1d1a'];
const HOOKS={skip:[1,0,0,1,0,0,1,0,0,0,1,0,1,0,0,0],four:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0],stab:[0,0,1,0,0,0,1,0,0,1,0,0,0,0,1,0],roll:[1,0,1,1,0,1,1,0,1,0,1,1,0,1,1,1]};
const HOOKDEG=[0,0,2,0,4,0,2,0,0,0,3,0,2,0,1,0];
let cv,G,N={},touched=false,cards=[],off=0,vel=0,drag=null,lastOff=0,crossed=0,build=0,phase='flow',dropUntil=0,hookCard=-1,sel=-1,level=0,lastFrame=0,spd=0,catches=0,drops=0,spin=0,grain=null,dropFlash=0;
function side(on){const s=MM.$('#side');s.classList.toggle('open',on??!s.classList.contains('open'));}
function touch(){if(!touched){touched=true;MM.$('#hint').classList.add('gone');}}
function beat(){return 60/MM.bpm;}
function semis(d){return MM.deg(d,st.scale,st.key)-(st.key>5?12:0);}
function journal(n){n=n||Math.round(st.cards);const out=[];for(let k=0;k<n;k++){const day=1+Math.floor(R()*28),mon=Math.floor(R()*12),hh=Math.floor(R()*24),mm=Math.floor(R()*60);
  out.push({slot:SLOTPAT[k%SLOTPAT.length],pos:+(R()*0.8).toFixed(3),len:MM.pick([0.5,1,1,1.5,2]),deg:Math.floor(R()*st.spread),date:`${day} ${MON[mon]}`,time:`${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}`,place:MM.pick(PLACES),rot:+((R()-0.5)*0.08).toFixed(3),ink:Math.floor(R()*3),seed:Math.floor(R()*1e6)});}
  return out;}
function newJournal(){cards=journal();sel=-1;MM.toast(`A new journal: ${cards.length} memo cards`);}
function geom(){const W=cv.w,H=cv.h,ch=clamp(H/8.2,52,96);return{W,H,ch,lx:W*0.3,lw:Math.min(W*0.42,560),ly:H*0.5};}
function cardAt(j){const n=cards.length;return((j%n)+n)%n;}
function lineCard(){return cardAt(Math.round(off/G.ch));}
/* ---------- sound ---------- */
function playCard(i,sp,t,audition){const c=cards[i];if(!c)return;const fast=clamp(sp/(1400*st.flick),0,1.6);
  let dur=c.len*beat()*st.chop*2;if(!audition)dur/=1+fast*3*st.speedCut;dur=Math.max(0.035,dur);
  const ramp=phase==='build'?build*st.ramp:0,sem=(st.pitchMode==='melody'?semis(c.deg):0)+ramp;
  MMX.fire(c.slot,t,{pos:c.pos,semis:sem,gain:st.memoLv*st.lv*(audition?1:0.6+0.4*Math.min(1,sp/500+0.3)),maxDur:dur,dest:N.memo,pan:(R()-0.5)*0.4*Math.min(1,fast),rev:phase==='drop'?0.05:0.15});
  c.flash=1;crossed++;}
function catchList(){touch();const wasMoving=Math.abs(vel)>40||spd>40;vel=0;catches++;
  if(build>=st.catchMin&&phase!=='drop'){drop();return true;}
  if(wasMoving)MM.toast(build<st.catchMin?`Caught. Build ${Math.round(build*100)}%: flick harder to reach the catch mark (${Math.round(st.catchMin*100)}%)`:'Caught');return false;}
function drop(){const t=MM.now+0.02;hookCard=lineCard();phase='drop';drops++;build=0;dropFlash=1;
  if(!MM.playing)MM.toggle(true);dropUntil=t+st.dropBars*4*beat();
  MMX.fire(4,t,{gain:st.drumLv*st.lv*1.2,maxDur:0.6,dest:N.drum});MMX.fire(3,t,{semis:semis(0),gain:st.chordLv*st.lv*1.1,maxDur:beat()*3,dest:N.mix,rev:0.3});
  MM.noise(t,1.2,{gain:0.12*st.riserLv,freq:6000,type:'highpass',dest:N.mix});
  const c=cards[hookCard];MM.toast(`DROP: "${c.place}" (${c.date}) is the hook for ${st.dropBars} bars`);}
function step(i,t,sd){const s=i%16,bar=Math.floor(i/16),dl=st.drumLv*st.lv,g=st.groove;
  if(phase==='drop'&&t>dropUntil){phase='flow';hookCard=-1;}
  const inB=phase==='build',inD=phase==='drop';
  let kick=g==='house'?s%4===0:g==='garage'?(s===0||s===10||(s===7&&bar%2===1)):false;if(inB&&build>0.75)kick=false;
  if(kick)MMX.fire(4,t,{gain:dl,maxDur:0.5,dest:N.drum});
  if(g!=='none'&&(s===4||s===12)&&!(inB&&build>0.85))MMX.fire(5,t,{gain:dl*0.8,maxDur:0.4,dest:N.drum,rev:0.08});
  if(inB&&build>0.5&&(build>0.8||s%2===0))MMX.fire(5,t,{gain:dl*0.3*build,maxDur:0.08,dest:N.drum,semis:Math.round(build*7)});
  if(g!=='none'&&s%4===2)MMX.fire(6,t,{gain:dl*0.6,maxDur:0.12,dest:N.drum});if(g==='garage'&&s%2===1&&R()<0.45)MMX.fire(6,t,{gain:dl*0.25,maxDur:0.05,dest:N.drum});
  const prog=[0,5,3,4],cr=prog[bar%4];
  if(inD){if([0,3,6,10].includes(s))MMX.fire(3,t,{semis:semis(cr),gain:st.chordLv*st.lv*0.8,maxDur:sd*2.5,dest:N.mix});
    const c=cards[hookCard];if(c&&HOOKS[st.hook][s])MMX.fire(c.slot,t,{pos:c.pos,semis:(st.pitchMode==='melody'?semis(c.deg+cr+HOOKDEG[s]):semis(cr)-semis(0)),gain:st.memoLv*st.lv,maxDur:sd*(st.hook==='roll'?0.9:1.8),dest:N.memo,rev:0.06});}
  else if(s===0&&g!=='none')MMX.fire(3,t,{semis:semis(cr),gain:st.chordLv*st.lv*0.5,maxDur:beat()*3.5,dest:N.mix,rev:0.4,fadeIn:0.2});}
/* ---------- pointer: drag, flick, catch ---------- */
function hit(x,y,ph,e){if(!G)return;const now=performance.now()/1000;
  if(ph==='down'){touch();const moving=Math.abs(vel)>40;if(moving&&catchList()){drag=null;return;}vel=0;drag={y0:y,y,off0:off,t0:now,pts:[{y,t:now}],moved:0};return;}
  if(!drag)return;
  if(ph==='move'){drag.moved+=Math.abs(y-drag.y);drag.y=y;off=drag.off0-(y-drag.y0);drag.pts.push({y,t:now});if(drag.pts.length>12)drag.pts.shift();return;}
  if(ph==='up'){const D=drag;drag=null;const p=D.pts.filter(q=>now-q.t<0.1);
    if(D.moved<6&&now-D.t0<0.4){const j=Math.round((off+(y-G.ly))/G.ch);const i=cardAt(j);sel=i;playCard(i,0,MM.now+0.01,true);MM.toast(`${cards[i].date} ${cards[i].time}, ${cards[i].place}: slot ${cards[i].slot+1}`);return;}
    if(p.length>=2){const a=p[0],b=p[p.length-1];const v=-(b.y-a.y)/Math.max(0.016,b.t-a.t);vel=v*st.flick;if(Math.abs(vel)>2600)MMX.fire(7,MM.now+0.01,{gain:st.riserLv*st.lv*0.7,maxDur:0.6,rate:clamp(Math.abs(vel)/3000,0.6,1.8),dest:N.mix});}}}
function wheel(e){e.preventDefault();touch();MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();vel+=e.deltaY*(e.deltaMode===1?40:1)*5*st.flick;vel=clamp(vel,-9000,9000);}
function flick(dir,amt){touch();MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();vel+=dir*(amt||1800)*st.flick;}
/* ---------- the frame: momentum, crossings, build ---------- */
function update(dt){const ch=G.ch;
  if(!drag){off+=vel*dt;vel*=Math.exp(-st.friction*dt);if(Math.abs(vel)<6)vel=0;
    if(MM.playing&&st.drift>0){const dv=st.drift*ch/beat()/2;if(Math.abs(vel)<dv)vel+=(dv-vel)*Math.min(1,dt*1.5);}}
  spd=spd*0.7+Math.abs(off-lastOff)/Math.max(dt,0.001)*0.3;
  const a=lastOff/ch,b=off/ch;if(Math.floor(a)!==Math.floor(b)){const lo=Math.min(a,b),hi=Math.max(a,b);let js=[];for(let j=Math.floor(lo)+1;j<=Math.floor(hi)&&js.length<400;j++)js.push(j);if(b<a)js.reverse();
    const every=Math.max(1,Math.ceil(js.length/6));js.forEach((j,k)=>{if(k%every===0)playCard(cardAt(j),spd,MM.now+0.005+k*0.012);});}
  lastOff=off;const f=clamp(spd/(1400*st.flick),0,1.6);
  if(phase!=='drop'){if(f>0.33)build=clamp(build+(f-0.3)*dt*0.55*st.buildSens,0,1);else build=Math.max(0,build-dt*0.08);phase=build>0.4?'build':'flow';}
  if(N.rg){N.rg.gain.setTargetAtTime(phase==='build'?build*build*st.riserLv*0.22*st.lv:0,MM.now,0.08);N.rf.frequency.setTargetAtTime(400+build*7000,MM.now,0.1);}
  spin+=(off-(update.prev??off))*0.004;update.prev=off;cards.forEach(c=>{if(c.flash)c.flash=Math.max(0,c.flash-dt*2.5);});dropFlash=Math.max(0,dropFlash-dt*0.8);}
/* ---------- drawing: white-label sleeve ---------- */
function stampText(g,txt,x,y,rot,col,size,font){g.save();g.translate(x,y);g.rotate(rot);g.font=`${size}px ${font||"'Special Elite'"}`;g.fillStyle=col;g.globalAlpha=0.85;g.fillText(txt,0,0);g.globalAlpha=0.35;g.fillText(txt,0.8,0.6);g.restore();g.globalAlpha=1;}
function makeGrain(W,H){const c=document.createElement('canvas');c.width=Math.max(1,W|0);c.height=Math.max(1,H|0);const g=c.getContext('2d');g.fillStyle='#efece4';g.fillRect(0,0,W,H);for(let i=0;i<W*H/90;i++){g.fillStyle=`rgba(${R()<0.5?'90,80,60':'255,255,255'},${R()*0.08})`;g.fillRect(R()*W,R()*H,1+R()*2,1+R()*2);}return c;}
function draw(ts){cv.fit();G=geom();const g=cv.g,vj=MMX.vjOn,{W,H,ch,lx,lw,ly}=G;const now=performance.now()/1000,dt=Math.min(0.05,lastFrame?now-lastFrame:0.016);lastFrame=now;
  const lv=MMX.level();level+=(lv.rms-level)*0.25;if(cards.length)update(dt);
  if(vj){g.fillStyle='#121110';g.fillRect(0,0,W,H);}else{if(!grain||grain.width!==Math.round(W))grain=makeGrain(W,H);g.drawImage(grain,0,0,W,H);}
  const paper=vj?'#1d1b19':'#fbfaf6',ink=vj?'#efece4':'#1f1d1a';
  // the big white label, spinning with the list
  {const r=Math.min(H*0.34,W*0.15),cx=lx-r-28,cy=ly;g.save();g.translate(cx,cy);g.rotate(spin);g.fillStyle=vj?'#0a0a0a':'#1f1d1a';g.beginPath();g.arc(0,0,r*1.45,0,TAU);g.fill();
    g.strokeStyle='rgba(255,255,255,.07)';for(let k=0;k<14;k++){g.beginPath();g.arc(0,0,r*1.02+k*r*0.031,0,TAU);g.stroke();}
    g.fillStyle=paper;g.beginPath();g.arc(0,0,r,0,TAU);g.fill();g.fillStyle=vj?'#000':'#efece4';g.beginPath();g.arc(0,0,r*0.06,0,TAU);g.fill();
    g.textAlign='center';stampText(g,'MEMO SCROLL',0,-r*0.42,-0.05,INK[0],Math.round(r*0.16));stampText(g,'MS-147  SIDE A',0,-r*0.2,0.03,INK[1],Math.round(r*0.11));
    g.font=`${Math.round(r*0.15)}px 'Permanent Marker'`;g.fillStyle=ink;g.fillText(`${Math.round(MM.bpm)} bpm`,0,r*0.32);g.font=`${Math.round(r*0.1)}px 'Permanent Marker'`;g.fillText(`${NM[st.key]} ${st.scale} · ${st.groove}`,0,r*0.55);g.restore();}
  // the list
  const j0=Math.floor((off-ly)/ch)-1,j1=Math.ceil((off+H-ly)/ch)+1;g.save();g.beginPath();g.rect(lx-6,0,lw+12,H);g.clip();
  for(let j=j0;j<=j1;j++){const i=cardAt(j),c=cards[i];if(!c)continue;const y=ly+j*ch-off,top=y-ch/2+3,hgt=ch-6,dist=Math.abs(y-ly)/(H/2);
    g.save();g.translate(lx+lw/2,y);g.rotate(c.rot*0.5);g.translate(-(lx+lw/2),-y);
    g.fillStyle='rgba(0,0,0,.1)';g.fillRect(lx+3,top+3,lw,hgt);g.fillStyle=c.flash?`rgba(${vj?'80,30,30':'255,226,224'},${0.4+c.flash*0.6})`:paper;g.fillRect(lx,top,lw,hgt);
    g.strokeStyle=i===sel?INK[0]:vj?'rgba(239,236,228,.35)':'rgba(31,29,26,.35)';g.lineWidth=i===sel?2.5:1;g.strokeRect(lx,top,lw,hgt);
    // mini record label
    const rr=hgt*0.36,rx=lx+hgt*0.5;g.fillStyle=vj?'#000':'#1f1d1a';g.beginPath();g.arc(rx,y,rr,0,TAU);g.fill();g.fillStyle=paper;g.beginPath();g.arc(rx,y,rr*0.55,0,TAU);g.fill();
    g.textAlign='left';stampText(g,`MS-${String(i+1).padStart(2,'0')}`,lx+hgt,top+hgt*0.36,c.rot,INK[c.ink],Math.round(hgt*0.22));
    g.font=`${Math.round(hgt*0.3)}px 'Permanent Marker'`;g.fillStyle=ink;g.fillText(`${c.date}  ${c.time}`,lx+hgt,top+hgt*0.78);
    g.font=`${Math.round(hgt*0.26)}px 'Permanent Marker'`;g.fillStyle=vj?'#d8b8b8':'#5a4f45';g.fillText(c.place,lx+hgt+lw*0.36,top+hgt*0.78);
    g.textAlign='right';g.font=`${Math.round(hgt*0.2)}px 'Special Elite'`;g.fillStyle=INK[c.slot===2?1:c.slot===1?2:0];g.fillText(['MEMO A','MEMO B','FIELD'][c.slot]||'',lx+lw-10,top+hgt*0.36);
    // the chop drawn as a little scratchy waveform
    const rs=MM.rng(c.seed);g.strokeStyle=vj?'rgba(239,236,228,.5)':'rgba(31,29,26,.45)';g.beginPath();const wx=lx+lw-10-lw*0.24;for(let k=0;k<26;k++){const a=(0.2+rs()*0.8)*hgt*0.18;g.moveTo(wx+k*lw*0.0092,top+hgt*0.6-a);g.lineTo(wx+k*lw*0.0092,top+hgt*0.6+a);}g.stroke();
    g.restore();g.globalAlpha=1;
    if(dist>0.6&&!vj){g.fillStyle=`rgba(239,236,228,${(dist-0.6)*1.6})`;g.fillRect(lx-2,top-2,lw+8,hgt+8);}}
  g.restore();
  // the red line
  g.save();g.translate(lx+lw/2,ly);g.rotate(-0.006);g.fillStyle=INK[0];g.globalAlpha=0.85;g.fillRect(-lw/2-30,-2.5,lw+60,5);g.globalAlpha=1;g.restore();
  g.textAlign='left';stampText(g,'PLAYS HERE',lx+lw+40,ly+6,-0.04,INK[0],18);
  // build meter (stamped boxes) and phase stamp
  {const mx=lx+lw+46,mh=H*0.5,my=ly-mh/2-H*0.02,nb=12,bh=mh/nb;for(let k=0;k<nb;k++){const on=build*nb>k+0.0001,yy=my+mh-(k+1)*bh;g.strokeStyle=ink;g.lineWidth=1.2;g.strokeRect(mx,yy+2,28,bh-4);if(on){g.fillStyle=k>=st.catchMin*nb?INK[0]:ink;g.globalAlpha=0.8;g.fillRect(mx+3,yy+5,22,bh-10);g.globalAlpha=1;}}
    const cy2=my+mh-st.catchMin*mh;g.strokeStyle=INK[0];g.setLineDash([4,3]);g.beginPath();g.moveTo(mx-8,cy2);g.lineTo(mx+38,cy2);g.stroke();g.setLineDash([]);stampText(g,'CATCH',mx+40,cy2+5,0.05,INK[0],14);
    stampText(g,'BUILD',mx-4,my-12,-0.03,ink,16);
    if(H>420||vj){const word=phase==='drop'?'DROP':phase==='build'?'BUILD':'FLOW';const big=Math.min(W*0.07,90)*(1+dropFlash*0.3+(vj?level*0.6:0));g.textAlign='center';stampText(g,word,mx+60,my+mh+big*0.95+8,-0.12,phase==='flow'?(vj?'#888':'#9a9187'):INK[0],Math.round(big));}}
  if(!vj){g.textAlign='center';g.font=`14px 'Special Elite'`;g.fillStyle='#5a4f45';g.fillText(`speed ${Math.round(spd)} px/s · played ${crossed} · catches ${catches} · drops ${drops}${phase==='drop'&&hookCard>=0?` · hook: ${cards[hookCard].place}`:''}`,lx+lw/2,H-16);}
  if(vj){g.textAlign='center';stampText(g,'MEMO SCROLL',W/2,H*0.95,-0.02,`rgba(210,35,42,${0.4+level*0.8})`,Math.round(W*0.05));}
  g.textAlign='left';}
/* ---------- built-in sounds (synthesised stand-ins) ---------- */
const mk=(len,fn)=>{const c=MM.ctx,sr=c.sampleRate,b=c.createBuffer(1,(sr*len)|0,sr),d=b.getChannelData(0);let pk=0;for(let i=0;i<d.length;i++){const v=fn(i/sr,i,sr);d[i]=Number.isFinite(v)?v:0;pk=Math.max(pk,Math.abs(d[i]));}for(let i=0;i<d.length;i++)d[i]*=0.8/(pk||1);return b;};
const VOW=[[730,1090,2440],[570,840,2410],[300,870,2240],[270,2290,3010],[530,1840,2480]];
function vox(len,contour,vowels,syl,breath){let ph=0,lp=0;return mk(len,(t,i,sr)=>{const k=Math.min(contour.length-1,Math.floor(t/len*contour.length)),f=contour[k]*(1+0.008*Math.sin(TAU*5.3*t));ph+=f/sr;
  const sv=Math.floor(t/len*syl),fr=(t/len*syl)%1,env=Math.pow(Math.sin(Math.PI*clamp(fr*1.15,0,1)),0.6),V=VOW[vowels[sv%vowels.length]];let v=0;
  for(let h=1;h*f<3800;h++){const hf=h*f;let a=0;for(let q=0;q<3;q++)a+=Math.exp(-Math.pow((hf-V[q])/(90+q*60),2))*[1,0.55,0.25][q];v+=(a+0.02)*Math.sin(TAU*h*ph)/Math.sqrt(h);}
  const n=(R()*2-1)*breath;lp+=(v+n-lp)*0.55;return lp*env;});}
const FBS={
  memoA:()=>vox(2.4,[220,247,262,247,220,196,220,165],[0,1,3,0,4,2],6,0.05),
  memoB:()=>vox(2.2,[294,330,294,262,294,349,330,294],[3,0,4,1,0],5,0.08),
  field:()=>{let lp=0;return mk(2.6,(t)=>{lp+=((R()*2-1)-lp)*0.08;const chirp=(t%0.9<0.12)?Math.sin(TAU*(2600+1800*(t%0.9)*8)*t)*Math.exp(-(t%0.9)*28)*0.6:0;const drip=(t%0.37<0.01)?Math.sin(TAU*1300*t)*0.4:0;return lp*1.6+chirp+drip;});},
  chord:()=>mk(2.2,(t)=>{let v=0;[146.83,174.61,220,261.63,329.63].forEach((f,j)=>{for(let h=1;h<6;h++)v+=Math.sin(TAU*f*h*t)*Math.exp(-t*(1.2+h*0.9))/(h*h)*(j?0.8:1);});return v*Math.min(1,t*400)*(1+0.03*Math.sin(TAU*4*t));}),
  kick:()=>mk(0.5,(t)=>Math.sin(TAU*(48*t+90*(1-Math.exp(-t*30))/30*1))*Math.exp(-t*7)+((R()*2-1)*Math.exp(-t*300))*0.3),
  clap:()=>mk(0.35,(t)=>(R()*2-1)*(Math.exp(-t*24)+(t<0.03?Math.exp(-(t%0.01)*300)*0.8:0))*0.9),
  hat:()=>{let p=0;return mk(0.12,(t)=>{const x=R()*2-1,y=x-p;p=x;return y*Math.exp(-t*45);});},
  whoosh:()=>{let lp=0;return mk(0.9,(t)=>{const a=0.02+0.5*t/0.9;lp+=((R()*2-1)-lp)*a;return lp*Math.sin(Math.PI*t/0.9);});}};
const cfg={bpm:128,div:4,swing:0.12,step,draw,start:()=>{},stop:()=>{if(phase==='drop'){phase='flow';hookCard=-1;}},onSamples:list=>{MMX.assign(list);},
  key:e=>{if(MMX.key(e))return;const k=e.key.toLowerCase();
    if(k==='g')side();else if(e.key==='ArrowUp'){e.preventDefault();flick(1);}else if(e.key==='ArrowDown'){e.preventDefault();flick(-1);}
    else if(k==='c'||e.key==='Enter')catchList();else if(k==='n')newJournal();
    else if(k==='m'){st.pitchMode=st.pitchMode==='melody'?'natural':'melody';MMX.refresh();MM.toast(`Chops play at ${st.pitchMode==='melody'?'their scale degrees (melody)':'their natural pitch'}`);}},
  setup(){MM.ensure();const c=MM.ctx;N.mix=c.createGain();N.mix.connect(MM.out);N.memo=c.createGain();N.memo.connect(N.mix);N.drum=c.createGain();N.drum.connect(N.mix);
    Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());
    {const s=c.createBufferSource(),nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;s.buffer=nb;s.loop=true;N.rf=c.createBiquadFilter();N.rf.type='bandpass';N.rf.Q.value=1.4;N.rg=c.createGain();N.rg.gain.value=0;s.connect(N.rf);N.rf.connect(N.rg);N.rg.connect(N.mix);s.start();}
    cv=MM.canvas('#cv');G=geom();cards=journal();
    MMX.init({state:st,slots:[['Voice memo A','memoA'],['Voice memo B','memoB'],['Field recording','field'],['Phone-piano chord','chord'],['Kick','kick'],['Clap','clap'],['Hat','hat'],['Whoosh (hard flick)','whoosh']].map(([label,kind],i)=>({label,kind,rv:[0.15,0.15,0.2,0.25,0,0.08,0.02,0.2][i],gain:[0.95,0.95,0.8,0.7,1,0.8,0.6,0.6][i]})),
      onSlot:i=>{MMX.fire(i,MM.now+0.02,{maxDur:1.2,dest:N.mix});},factory:fac(),
      extra:{get:()=>({cards:cards.map(c=>Object.assign({},c,{flash:0}))}),set:x=>{if(x&&Array.isArray(x.cards)&&x.cards.length)cards=x.cards.map(c=>Object.assign({},c));}},
      keys:[['drag or flick the list','every memo that crosses the red line plays its chop'],['mouse wheel / Up and Down','flick the list'],['press on the moving list, C or Enter','catch it (drop, if the build meter is past the catch mark)'],['click a card','audition it'],['N','new journal (new cards)'],['M','melody or natural pitch'],['G','settings drawer'],['F','white-label VJ view']],
      midiHelp:'Notes flick the list: notes below middle C flick it down, middle C and above flick it up, harder notes flick harder. Note 36 (C2) catches. CC 1 sets the tempo.',
      midi:(n,v,on)=>{if(!on)return;if(n===36){catchList();return;}flick(n>=60?1:-1,600+v*2600);}});
    MMX.vj('#view');const C=[0,1,2,3].map(k=>MM.$('#c'+k));
    MMX.ctl(C[0],'cards',{type:'select',label:'Memo cards',options:[[12,'12'],[24,'24'],[36,'36']],on:v=>{if(cards.length&&cards.length!==+v){cards=journal(+v);}}});
    MMX.ctl(C[0],'friction',{label:'Friction (glide)',min:0.3,max:6,step:0.1});MMX.ctl(C[0],'flick',{label:'Flick strength',min:0.3,max:2.5});
    MMX.ctl(C[0],'chop',{label:'Chop length',min:0.1,max:1.5});MMX.ctl(C[0],'speedCut',{label:'Speed shortens chops',min:0,max:2});
    MMX.ctl(C[0],'pitchMode',{type:'select',label:'Chop pitch',options:[['melody','melody (scale degrees)'],['natural','natural']]});MMX.ctl(C[0],'spread',{label:'Pitch spread (degrees)',min:1,max:14,step:1});
    MMX.ctl(C[1],'buildSens',{label:'Build sensitivity',min:0.2,max:3});MMX.ctl(C[1],'catchMin',{label:'Catch mark',min:0.1,max:1});
    MMX.ctl(C[1],'dropBars',{label:'Drop length (bars)',min:1,max:16,step:1});MMX.ctl(C[1],'ramp',{label:'Pitch ramp in build (semitones)',min:0,max:12,step:1});
    MMX.ctl(C[1],'hook',{type:'select',label:'Hook rhythm',options:[['skip','skip'],['four','four to the floor'],['stab','garage stab'],['roll','rolling']]});
    MMX.ctl(C[2],'groove',{type:'select',label:'Groove',options:[['garage','garage (2-step)'],['house','house (four to the floor)'],['none','none']]});
    MMX.ctl(C[2],'drift',{label:'Drift while PLAY runs',min:0,max:2});MMX.ctl(C[2],'tempo',{label:'Tempo',min:90,max:150,step:1,cc:1,on:v=>MM.bpm=v});
    MMX.ctl(C[2],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});MMX.ctl(C[2],'scale',{type:'select',label:'Scale',options:[['minor','minor'],['dorian','dorian'],['major','major'],['minpent','minor pentatonic'],['penta','major pentatonic']]});
    [['memoLv','Memos'],['drumLv','Drums'],['chordLv','Chord'],['riserLv','Riser and whoosh'],['lv','Level']].forEach(([k,l])=>MMX.ctl(C[3],k,{label:l,min:0,max:1.5}));
    MM.drag(MM.$('#cv'),hit);MM.$('#cv').addEventListener('wheel',wheel,{passive:false});MM.$('#gear').onclick=()=>side();
  }};
function fac(){const b0=JSON.parse(JSON.stringify(st)),P0=o=>({full:{params:Object.assign({},b0,o),extra:null}});
  return{'Garage journal (default)':{},'House, long glide':P0({groove:'house',friction:0.7,hook:'four',tempo:124}),'Natural voices, stutter':P0({pitchMode:'natural',chop:0.3,speedCut:1.8,hook:'roll'}),'Hair-trigger drop':P0({buildSens:2.5,catchMin:0.35,dropBars:8}),'Slow skim, no drums':P0({groove:'none',drift:0.3,friction:3,chop:1.2,tempo:100})};}
MM.init(cfg);
