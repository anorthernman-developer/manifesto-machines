/*META
{"title": "Tape Pull Versions", "deep": true, "category": "found-sound production", "date": "2026-12-28",
"interaction": "Pulling magnetic tape out of cassette shells and stretching the loops: grab the tape hanging from any of four cassettes and pull it down. Every few centimetres of pull the tape passes a playback head and fires a chopped syllable of that cassette's voice memo, pitched by which cassette and how far it is pulled; pull speed sets the chop loudness. Let go and the tape springs back, throwing the last chop into a tape echo whose time follows how far the loop was stretched. Pull a loop past the red dub line and release to rewind: that cassette drops out of the groove (a dub version). Pull it past the line again to bring it back, and pull all four past the line together for the wide euphoric drop.",
"interaction_family": "Pulling magnetic tape out of cassette shells and stretching the loops",
"kicker": "FOUND-SOUND PRODUCTION · VOICE MEMOS ON CASSETTE, DUB VERSIONS AND TAPE-ECHO THROWS",
"bpm": 128,
"idea": "Dub mixing in the 1970s treated the mixing desk as an instrument: engineers made versions of a song by dropping parts out, bringing them back, and throwing single sounds into tape echo and spring reverb. Contemporary found-audio dance producers do something similar with phone voice memos and journal recordings, chopping emotional syllables over house and garage drums and holding parts back until a euphoric drop. Tape Pull Versions puts four voice-memo cassettes on a desk: you pull the tape out by hand to chop it, let it spring back to throw an echo, and pull past a line to drop a part out or bring the whole mix back.",
"controls": "6 slots (four voice-memo cassettes, kick and snare/clap); tempo, groove (UK garage or house), key and scale; tape spring stiffness, echo feedback, chop spacing, drop length; levels for chops, drums, bass and master; full-screen woodblock VJ view.",
"how": "Four cassettes sit in a row, each holding a voice memo or field recording, with a loop of brown tape hanging from each one. Grab a hanging loop and pull it down: every short stretch of pull plays the next chopped syllable, and pulling faster plays it louder. Let go and the tape springs back up, sending the last chop into a tape echo whose repeat time matches how far you stretched it. Pull a loop down past the red dub line and release: the tape rewinds into the shell and that cassette drops out of the groove, the way a dub version removes a part. Do it again to bring the part back. Pull all four loops past the line together and release for the wide drop, where every cassette returns with the drums and bass wide open. Keys 1 to 4 pull cassette 1 to 4, E throws an echo, V makes a version, Enter is the drop. Settings (G) hold tempo, groove, tuning and tape feel; the deck (D) holds your sounds with S and E trim handles; F is the full-screen view.",
"play": "The tape is the instrument: how far you pull chooses the syllable and the echo time, how fast you pull sets the accent, and letting go is the throw. Dropping a part out is the same gesture taken further, past the red line, so arrangement and phrasing live in one pull.",
"fonts": "family=Shippori+Mincho:wght@500;700&family=Zen+Kaku+Gothic+New:wght@500;700",
"manifesto": {"name": "Found-sound production: dub versions and tape-echo throws applied to voice-memo chops over house and garage drums", "short": "Dub versions and tape-echo throws (1970s dub mixing, 2020s found-audio dance)", "author": "Inspired by Jamaican dub mixing of the 1970s and by contemporary found-audio house and garage producers who chop voice memos and field recordings", "year": "1970s dub mixing; 2020s found-audio dance production", "where": "Kingston, London and online",
 "ideas": [
  "In our words: a dub version treats the recorded song as raw material, removing and restoring parts so the rhythm section breathes.",
  "In our words: a single sound thrown into tape echo returns as a trail of repeats that darken and soften, turning one syllable into a phrase.",
  "In our words: absence builds tension; the moment the missing parts return is the release.",
  "In our words: found-audio producers keep the grain of phone recordings, the room, the breath and the hesitation, and place short emotional fragments over syncopated garage and house drums.",
  "In our words: a journal of small recordings becomes a set of hooks when each fragment is chopped, pitched and repeated in a groove."
 ],
 "quotes": [],
 "system": "Four cassette loops hang above a playback head line. Pointer pulls stretch each loop; pull distance is quantised into chop steps, and each new step fires that cassette's slot through MMX.fire with a scale degree chosen by cassette and step. Release velocity and stretch set a tape-echo throw (a feedback delay with a lowpass in the loop). Pulling past the dub line and releasing toggles that cassette's mute in the step sequencer; releasing all four past the line opens the drop. The sequencer plays an original two-step garage or four-to-the-floor house pattern with a sub bass and scheduled cassette chops."},
"design": {"name": "Ukiyo-e woodblock print: flat areas of colour inside confident keyblock outlines, bokashi hand-wiped gradients, a vertical title cartouche, a small seal and warm paper tone (Edo period, 17th to 19th century)", "short": "Ukiyo-e woodblock print",
 "hallmarks": [
  "Flat unmodulated colour areas bounded by dark keyblock outlines, here the cassette shells and desk",
  "Bokashi gradients wiped by hand, here the sky behind the cassettes fading from indigo to warm paper",
  "A vertical title cartouche with stacked characters, here a vertical title strip at the left",
  "Warm paper ground with visible grain and a small red seal block"
 ],
 "works": [
  "Landscape woodblock series of the 1830s with bokashi skies and cartouche titles",
  "Actor portrait prints with flat colour robes and bold keyblock outlines (late 18th century)",
  "Meisho picture albums and their vertical title slips (19th century)"
 ]},
"try": [
 "Load four short voice memos or spoken phrases into slots 1 to 4 through the deck (D), trim each to one emotional phrase with the S and E handles, then pull each loop slowly to find the syllable that works as a hook.",
 "Put a field recording of a street or a station into slot 2, pull its loop past the red dub line to drop it out during the build, then pull all four past the line for the drop so the street returns wide and bright.",
 "Load a sung note into slot 3, stretch its loop far down and let go so the echo repeats are long, then pull it back up in small tugs to play a stuttering melody over the garage drums."
]}
*/
/*CSS
:root{--bg:#efe3c8;--fg:#1d2233;--acc:#c8402f;--bar-bg:#1f2a44;--bar-fg:#efe3c8;--bar-font:'Zen Kaku Gothic New',sans-serif;--learn-font:'Zen Kaku Gothic New',sans-serif;--learn-bg:#efe3c8;--deck-bg:#efe3c8;--deck-fg:#1d2233}
#view{position:absolute;inset:0;overflow:hidden;background:#efe3c8}#cv{position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:none}#cv:active{cursor:grabbing}
#hint{position:absolute;left:50%;top:12px;transform:translateX(-50%);background:#1f2a44;color:#f4ead2;font:700 13px 'Zen Kaku Gothic New',sans-serif;letter-spacing:.03em;padding:6px 16px;border:2px solid #1d2233;box-shadow:4px 4px 0 #c8402f;pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear{position:absolute;left:70px;top:12px;z-index:21;font:700 13px 'Zen Kaku Gothic New',sans-serif;letter-spacing:.12em;background:#efe3c8;color:#1d2233;border:2px solid #1d2233;padding:4px 12px;cursor:pointer;box-shadow:3px 3px 0 #1f2a44}
#side{position:absolute;left:0;top:0;bottom:0;width:330px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:54px 14px 16px;background:#efe3c8;border-right:3px solid #1d2233;font:13px 'Zen Kaku Gothic New',sans-serif;color:#1d2233}#side.open{transform:none}
#side h3{font:700 16px 'Shippori Mincho',serif;letter-spacing:.08em;text-transform:uppercase;color:#c8402f;margin:14px 0 6px;border-bottom:2px solid #1d2233;padding-bottom:2px}
#side .mmx-ctl{grid-template-columns:138px 1fr 44px;font:12px 'Zen Kaku Gothic New',sans-serif}#side .mmx-ctl select{grid-column:2/4;min-width:0}
#mm-learn-dlg h2{font:700 28px/1.15 'Shippori Mincho',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side{display:none}
#mm-toast{top:62px;bottom:auto;left:auto;right:24px;transform:none}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Tape Pull Versions: four cassettes with hanging tape loops. Pull a loop down to chop its voice memo, let go to throw a tape echo, pull past the red dub line and release to drop that cassette out or bring it back"></canvas>
<div id="hint">Pull a hanging tape loop down to chop its voice memo · Let go to throw an echo · Pull past the red line to drop it out</div><button id="gear" title="G: settings">SETTINGS</button></div>
<div id="side"><h3>tape &amp; echo</h3><div id="c0"></div><h3>groove &amp; tuning</h3><div id="c1"></div><h3>levels</h3><div id="c2"></div></div>
*/
const TAU=Math.PI*2, clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), R=Math.random;
const NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const SC={minor:[0,2,3,5,7,8,10],dorian:[0,2,3,5,7,9,10],major:[0,2,4,5,7,9,11],penta:[0,2,4,7,9],minpent:[0,3,5,7,10]};
const CASS=[
  {name:'Memo A', col:'#2f5d8a', slot:0, deg:0},
  {name:'Memo B', col:'#c8402f', slot:1, deg:2},
  {name:'Street', col:'#d9a441', slot:2, deg:4},
  {name:'Reply', col:'#3f7d62', slot:3, deg:5}
];
const st={spring:0.55, echoFb:0.52, spacing:34, dropBars:4, tempo:128, groove:'garage', key:9, scale:'minor', chopLv:0.95, drumLv:0.85, bassLv:0.7, lv:0.95};
let cv, G={}, N={}, loops=[], drag=null, hintGone=false, tPrev=0, phase=0;
let pulls=0, chops=0, throws=0, versions=0, drops=0, dropUntil=0, lastStep=-1, ripples=[], echoFlash=0;

function degToSemis(deg){const sc=SC[st.scale]||SC.minor;const o=Math.floor(deg/sc.length), m=((deg%sc.length)+sc.length)%sc.length;return o*12+sc[m]+(st.key-9);}
function hideHint(){if(!hintGone){hintGone=true;MM.$('#hint')?.classList.add('gone');}}
function audio(){MM.ensure();if(MM.ctx.state!=='running')MM.ctx.resume();}

function geom(){
  const w=cv.w,h=cv.h, n=4;
  const left=Math.max(96,w*0.09), right=w-Math.max(30,w*0.04);
  const span=right-left, cw=Math.min(190, span/n*0.78), gap=span/n;
  const top=Math.max(78,h*0.12), ch=cw*0.64;
  const restY=top+ch+Math.min(70,h*0.1);
  const dubY=restY+(h-restY)*0.52, maxY=h-46;
  const xs=[];for(let i=0;i<n;i++)xs.push(left+gap*(i+0.5));
  return {w,h,left,right,cw,ch,top,restY,dubY,maxY,xs};
}
function initLoops(){loops=CASS.map((c,i)=>({i,y:G.restY,vy:0,held:false,step:0,muted:false,past:false,flash:0,lastV:0,lastChop:-1,spin:0}));}

function chop(i, step, vel, t=MM.now+0.005){
  audio();
  const c=CASS[i], semis=degToSemis(c.deg + (step%4===3?1:0)) + (i===3?12:0);
  const pos=((step*0.173)+i*0.21)%0.8;
  MMX.fire(c.slot,t,{pos,semis,maxDur:0.16+0.12*(1-vel),gain:st.chopLv*(0.45+0.55*vel),pan:(i-1.5)*0.28,dest:N.pre,fadeIn:0.004,fadeOut:0.05});
  loops[i].flash=1; loops[i].lastChop=step; chops++;
  hideHint();
}
function echoThrow(i, stretch, vel){
  audio();
  const beat=60/st.tempo;
  const divs=[0.75,0.5,1,1.5];
  const d=beat*divs[Math.min(3,Math.floor(stretch*4))];
  N.echo.delayTime.setTargetAtTime(d, MM.now, 0.02);
  N.echoSend.gain.setTargetAtTime(0.35+0.6*stretch, MM.now, 0.01);
  N.echoSend.gain.setTargetAtTime(0.18, MM.now+0.05, 0.6+stretch);
  chop(i, loops[i].lastChop<0?0:loops[i].lastChop, clamp(0.5+vel,0.3,1));
  throws++; echoFlash=1;
}
function toggleVersion(i){
  loops[i].muted=!loops[i].muted; versions++;
  audio(); MM.noise(MM.now,0.12,{freq:1800,gain:0.12,dest:N.pre});
  MM.toast(loops[i].muted?CASS[i].name+' dropped out (version)':CASS[i].name+' back in');
}
function startDrop(){
  audio(); drops++;
  const bars=Math.round(st.dropBars)||4;
  dropUntil=MM.now+bars*4*60/st.tempo;
  loops.forEach(l=>l.muted=false);
  MM.noise(MM.now,1.2,{freq:400,sweep:6000,gain:0.16,dest:N.pre,attack:1.0});
  MM.toast('Drop: every cassette back in, wide open');
}

function hit(x,y,kind,e){
  if(kind==='down'){
    let best=-1,bd=1e9;
    loops.forEach((l,i)=>{const lx=G.xs[i];const d=Math.hypot((x-lx)*0.8,y-l.y);const inShell=(Math.abs(x-lx)<G.cw/2&&y>G.top&&y<G.top+G.ch);const dd=inShell?0:d;if(dd<bd){bd=dd;best=i;}});
    if(best<0||bd>Math.max(90,G.cw*0.7))return;
    const l=loops[best];
    drag={i:best,dy:y-l.y,ly:y,lt:performance.now(),v:0,crossed:l.y>=G.dubY};
    l.held=true; l.past=l.y>=G.dubY;
    if(y<G.top+G.ch){ /* grabbed the shell: treat as grabbing its loop */ drag.dy=0; }
    return;
  }
  if(!drag)return;
  const l=loops[drag.i];
  if(kind==='move'){
    const ny=clamp(y-drag.dy,G.restY,G.maxY);
    const now=performance.now(), dt=Math.max(8,now-drag.lt);
    drag.v=Math.abs(y-drag.ly)/dt; drag.ly=y; drag.lt=now;
    l.y=ny;
    const stretch=(l.y-G.restY)/Math.max(1,G.maxY-G.restY);
    const step=Math.floor((l.y-G.restY)/Math.max(12,st.spacing));
    if(step!==l.step){ l.step=step; if(step>0) chop(drag.i, step, clamp(0.35+drag.v*1.6,0.3,1)); }
    if(l.y>=G.dubY) l.past=true;
    l.stretch=stretch;
  }else if(kind==='up'){
    l.held=false;
    const stretch=(l.y-G.restY)/Math.max(1,G.maxY-G.restY);
    const allPast=loops.every((q,k)=>k===drag.i?l.past:q.pastRelease);
    if(l.past){
      l.pastRelease=true;
      if(loops.every(q=>q.pastRelease)){ loops.forEach(q=>{q.pastRelease=false;q.muted=false;}); startDrop(); }
      else toggleVersion(drag.i);
    }else{
      l.pastRelease=false;
      if(stretch>0.03) echoThrow(drag.i, stretch, drag.v);
    }
    l.vy=0; pulls++;
    drag=null;
  }
}

function kick(t,g=1){MM.tone(52,t,0.22,{glide:34,gain:0.85*g*st.drumLv,dest:N.pre});}
function snare(t,g=1){MM.noise(t,0.14,{freq:1900,gain:0.42*g*st.drumLv,dest:N.pre});MM.tone(190,t,0.08,{gain:0.25*g*st.drumLv,dest:N.pre});}
function hat(t,g=1,open=false){MM.noise(t,open?0.16:0.04,{freq:8000,type:'highpass',gain:0.16*g*st.drumLv,dest:N.pre});}
const BASS=[0,0,3,0,5,0,3,2];
function step(s,t){
  const p=s%16, bar=Math.floor(s/16);
  const inDrop=t<dropUntil;
  if(st.groove==='house'){ if(p%4===0)kick(t); if(p%4===2)hat(t,0.9,true); if(p%8===4)snare(t,0.8); }
  else { if(p===0||p===10)kick(t); if(p===4||p===12)snare(t); if(p%2===1)hat(t,p%4===3?1:0.6); if(p===7||p===15)hat(t,0.7,true); }
  if(p%2===0 && (inDrop || bar%2===1 || true)){ const semis=degToSemis(BASS[(p/2+bar)%8])-24; MMX.fire(4,t,{semis:semis+ (MMX.isUser(4)?12:0),maxDur:0.22,gain:st.bassLv*(inDrop?1:0.75)*(loops.filter(l=>!l.muted).length<2?0.6:1),dest:N.bass,fadeOut:0.05}); }
  // scheduled cassette chops: each cassette has its own rhythm, silent when dropped out
  const pat=[[0,6,11],[3,8,14],[2,9],[5,13,15]];
  loops.forEach((l,i)=>{ if(l.muted&&!inDrop)return; if(pat[i].includes(p) && (inDrop || (s%32)>=0)){ if(!inDrop && i>1 && bar%2===0 && p<8) return; chop(i, p+i, inDrop?0.95:0.6, t); } });
  if(inDrop && p%4===2) MMX.fire(5,t,{maxDur:0.2,gain:0.25*st.drumLv,dest:N.pre});
}

function draw(now){
  cv.fit(); const dt=clamp(now-(tPrev||now),0.001,0.05); tPrev=now; phase+=dt; G=geom();
  if(loops.length!==4)initLoops();
  const k=40+st.spring*120;
  loops.forEach((l,i)=>{
    if(!l.held){ const a=-(l.y-G.restY)*k*0.06 - l.vy*(3+st.spring*4); l.vy+=a*dt*10; l.y+=l.vy*dt; if(l.y<G.restY-6){l.y=G.restY-6;} if(Math.abs(l.y-G.restY)<0.6&&Math.abs(l.vy)<4){l.y=G.restY;l.vy=0;} }
    l.flash=Math.max(0,l.flash-dt*3.5); l.spin+=dt*(l.held?2:0.6);
  });
  echoFlash=Math.max(0,echoFlash-dt*1.5);
  if(N.mix){N.mix.gain.setTargetAtTime(st.lv,MM.now,0.03); const inDrop=MM.now<dropUntil; N.wide.gain.setTargetAtTime(inDrop?1:0.35,MM.now,0.1); N.lp.frequency.setTargetAtTime(inDrop?16000:loops.some(l=>l.muted)?2600:9000,MM.now,0.08); N.fb.gain.setTargetAtTime(st.echoFb,MM.now,0.05);}
  const g=cv.g, lv=MMX.level?MMX.level().rms:0, vj=MMX.vjOn, w=G.w, h=G.h;
  // paper and bokashi sky
  g.fillStyle='#efe3c8'; g.fillRect(0,0,w,h);
  const sky=g.createLinearGradient(0,0,0,h*0.55); sky.addColorStop(0,'#2b4a78'); sky.addColorStop(0.55,'#7d97b5'); sky.addColorStop(1,'#efe3c8');
  g.fillStyle=sky; g.fillRect(0,0,w,h*0.55);
  g.fillStyle='rgba(60,40,20,0.05)'; for(let i=0;i<160;i++){g.fillRect((i*97)%w,(i*53)%h,1.5,1.5);}
  // desk
  g.fillStyle='#b98a55'; g.fillRect(0,h*0.55,w,h*0.45);
  g.strokeStyle='#1d2233'; g.lineWidth=3; g.beginPath(); g.moveTo(0,h*0.55); g.lineTo(w,h*0.55); g.stroke();
  g.strokeStyle='rgba(29,34,51,0.25)'; g.lineWidth=1.5; for(let y=h*0.6;y<h;y+=26){g.beginPath();g.moveTo(0,y);g.lineTo(w,y+6);g.stroke();}
  if(!vj){
    // vertical title cartouche
    g.fillStyle='#f4ead2'; g.fillRect(16,70,40,Math.min(330,h-150)); g.strokeStyle='#1d2233'; g.lineWidth=2.5; g.strokeRect(16,70,40,Math.min(330,h-150));
    g.save(); g.translate(36,86); g.rotate(Math.PI/2); g.fillStyle='#1d2233'; g.font='700 20px "Shippori Mincho",serif'; g.textAlign='left'; g.fillText('TAPE PULL VERSIONS',0,6); g.restore();
    g.fillStyle='#c8402f'; g.fillRect(22,70+Math.min(330,h-150)-34,28,26); g.fillStyle='#f4ead2'; g.font='700 11px "Zen Kaku Gothic New",sans-serif'; g.textAlign='center'; g.fillText('167',36,70+Math.min(330,h-150)-16);
  }
  // dub line
  g.strokeStyle='#c8402f'; g.lineWidth=3; g.setLineDash([14,8]); g.beginPath(); g.moveTo(G.left-20,G.dubY); g.lineTo(G.right+10,G.dubY); g.stroke(); g.setLineDash([]);
  g.fillStyle='#c8402f'; g.font='700 12px "Zen Kaku Gothic New",sans-serif'; g.textAlign='left'; g.fillText('DUB LINE · pull past and release to drop out or bring back', G.left-16, G.dubY-8);
  const inDrop=MM.ctx&&MM.now<dropUntil;
  loops.forEach((l,i)=>{
    const c=CASS[i], x=G.xs[i], cw=G.cw, ch=G.ch;
    // tape from shell down around the handle and back up
    const hy=l.y, spread=cw*0.22;
    g.strokeStyle=l.muted?'#6b5136':'#4a3320'; g.lineWidth=9; g.lineCap='round';
    g.beginPath(); g.moveTo(x-spread,G.top+ch-4); g.lineTo(x-spread*0.8,hy); g.quadraticCurveTo(x,hy+26,x+spread*0.8,hy); g.lineTo(x+spread,G.top+ch-4); g.stroke();
    g.strokeStyle='rgba(239,227,200,0.25)'; g.lineWidth=2; g.beginPath(); g.moveTo(x-spread,G.top+ch-4); g.lineTo(x-spread*0.8,hy); g.stroke();
    // handle tab
    g.fillStyle=l.held?'#c8402f':'#f4ead2'; g.beginPath(); g.roundRect(x-30,hy+8,60,22,6); g.fill(); g.strokeStyle='#1d2233'; g.lineWidth=2.5; g.stroke();
    g.fillStyle=l.held?'#f4ead2':'#1d2233'; g.font='700 11px "Zen Kaku Gothic New",sans-serif'; g.textAlign='center'; g.fillText('PULL',x,hy+23);
    // cassette shell
    g.fillStyle=c.col; g.beginPath(); g.roundRect(x-cw/2,G.top,cw,ch,8); g.fill();
    if(l.flash>0){g.fillStyle='rgba(255,244,214,'+(l.flash*0.55)+')'; g.fill();}
    g.strokeStyle='#1d2233'; g.lineWidth=3.5; g.stroke();
    g.fillStyle='#f4ead2'; g.beginPath(); g.roundRect(x-cw*0.38,G.top+ch*0.12,cw*0.76,ch*0.5,4); g.fill(); g.lineWidth=2; g.stroke();
    [-1,1].forEach(sd=>{ const rx=x+sd*cw*0.19, ry=G.top+ch*0.37; g.fillStyle='#1d2233'; g.beginPath(); g.arc(rx,ry,ch*0.15,0,TAU); g.fill(); g.fillStyle='#f4ead2'; g.save(); g.translate(rx,ry); g.rotate(l.spin*sd); for(let q=0;q<3;q++){g.rotate(TAU/3); g.fillRect(-2,-ch*0.13,4,ch*0.1);} g.restore(); });
    g.fillStyle='#1d2233'; g.font='700 13px "Shippori Mincho",serif'; g.fillText(c.name.toUpperCase()+(MMX.isUser(c.slot)?' *':''),x,G.top+ch*0.8);
    if(l.muted&&!inDrop){ g.strokeStyle='#c8402f'; g.lineWidth=6; g.beginPath(); g.moveTo(x-cw/2+8,G.top+8); g.lineTo(x+cw/2-8,G.top+ch-8); g.stroke(); g.fillStyle='#c8402f'; g.font='700 12px "Zen Kaku Gothic New",sans-serif'; g.fillText('OUT',x,G.top-8); }
    if(l.past&&l.held){ g.fillStyle='#c8402f'; g.font='700 12px "Zen Kaku Gothic New",sans-serif'; g.fillText('RELEASE: VERSION',x,hy+48); }
  });
  // status strip
  if(!vj){
    g.fillStyle='#1d2233'; g.font='500 13px "Zen Kaku Gothic New",sans-serif'; g.textAlign='right';
    const out=loops.filter(l=>l.muted).length;
    g.fillText((st.groove==='house'?'HOUSE':'UK GARAGE')+' · '+Math.round(st.tempo)+' BPM · '+NM[st.key]+' '+st.scale+' · '+(inDrop?'DROP':out?out+' OUT (VERSION)':'FULL MIX')+' · CHOPS '+chops+' · THROWS '+throws, w-24, h-16);
  } else {
    const R0=Math.min(w,h)*0.18*(1+lv*1.2);
    g.strokeStyle='rgba(244,234,210,0.8)'; g.lineWidth=3+lv*20;
    loops.forEach((l,i)=>{ g.beginPath(); g.arc(w/2,h*0.5,R0+i*34+l.flash*20,phase*0.3+i,phase*0.3+i+Math.PI*(l.muted?0.6:1.6)); g.stroke(); });
  }
}
function side(){MM.$('#side').classList.toggle('open');}
function mk(len,fn){const sr=MM.ctx.sampleRate,n=Math.floor(len*sr),b=MM.ctx.createBuffer(1,n,sr),d=b.getChannelData(0);let mx=0;for(let i=0;i<n;i++){const v=fn(i/sr,i,sr);d[i]=v;if(Math.abs(v)>mx)mx=Math.abs(v);}if(mx>0.001){const s=0.88/mx;for(let i=0;i<n;i++)d[i]*=s;}return b;}
function voice(f,t,fm){const v=Math.sin(TAU*f*t+fm*Math.sin(TAU*f*2.01*t));const syl=0.55+0.45*Math.sin(TAU*3.1*t);return v*syl;}
const FBS={
  memoA:()=>mk(1.6,(t)=>voice(220,t,1.4)*Math.min(1,t*30)*Math.exp(-t*0.6)),
  memoB:()=>mk(1.6,(t)=>voice(262,t,2.2)*Math.min(1,t*30)*Math.exp(-t*0.7)),
  street:()=>mk(1.8,(t)=>(voice(175,t,0.8)*0.7+(R()*2-1)*0.12)*Math.min(1,t*12)*Math.exp(-t*0.4)),
  reply:()=>mk(1.5,(t)=>voice(330,t,1.8)*Math.min(1,t*40)*Math.exp(-t*0.8)),
  kick:()=>mk(0.5,(t)=>Math.sin(TAU*(46*t+7*(1-Math.exp(-t*30))))*Math.exp(-t*7)),
  clap:()=>mk(0.3,(t)=>(R()*2-1)*Math.exp(-t*16))
};
const cfg={
  bpm:128,div:4,swing:0.08,step,draw,
  start:()=>{dropUntil=0;},
  stop:()=>{},
  onSamples:list=>{MMX.assign(list);},
  key:e=>{
    if(MMX.key(e))return;
    const k=e.key.toLowerCase();
    if(k==='g')side();
    else if(/^[1-4]$/.test(k)){chop(+k-1, 1+Math.floor(R()*6), 0.9);}
    else if(k==='e'){echoThrow(Math.floor(R()*4),0.6,0.4);}
    else if(k==='v'){const i=loops.findIndex(l=>!l.muted); toggleVersion(i<0?0:i);}
    else if(k==='enter'){startDrop();}
  },
  setup(){
    MM.ensure(); const c=MM.ctx;
    N.mix=c.createGain(); N.mix.gain.value=st.lv; N.mix.connect(MM.out);
    N.lp=c.createBiquadFilter(); N.lp.type='lowpass'; N.lp.frequency.value=9000;
    N.pre=c.createGain(); N.pre.connect(N.lp); N.lp.connect(N.mix);
    N.bass=c.createBiquadFilter(); N.bass.type='lowpass'; N.bass.frequency.value=220; N.bass.connect(N.mix);
    // tape echo: delay with filtered feedback
    N.echo=c.createDelay(2); N.echo.delayTime.value=0.35;
    N.fb=c.createGain(); N.fb.gain.value=st.echoFb;
    N.echoLp=c.createBiquadFilter(); N.echoLp.type='lowpass'; N.echoLp.frequency.value=2400;
    N.echoSend=c.createGain(); N.echoSend.gain.value=0.18;
    N.pre.connect(N.echoSend); N.echoSend.connect(N.echo); N.echo.connect(N.echoLp); N.echoLp.connect(N.fb); N.fb.connect(N.echo); N.echoLp.connect(N.mix);
    // stereo widener for the drop (haas-free: gentle chorus-like split)
    N.wide=c.createGain(); N.wide.gain.value=0.35;
    const dl=c.createDelay(0.1); dl.delayTime.value=0.017; const pn=c.createStereoPanner?c.createStereoPanner():c.createGain(); if(pn.pan)pn.pan.value=0.8;
    N.lp.connect(dl); dl.connect(N.wide); N.wide.connect(pn); pn.connect(N.mix);
    Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());
    cv=MM.canvas('#cv'); G=geom(); initLoops();
    MMX.init({
      state:st,
      slots:[['Cassette 1 · Memo A','memoA'],['Cassette 2 · Memo B','memoB'],['Cassette 3 · Street','street'],['Cassette 4 · Reply','reply'],['Bass / kick slot','kick'],['Snare & clap','clap']]
        .map(([label,kind],i)=>({label,kind,rv:[0.18,0.2,0.3,0.22,0.02,0.12][i],dl:[0.1,0.1,0.12,0.1,0,0.04][i],gain:[0.95,0.95,0.9,0.9,0.9,0.7][i]})),
      onSlot:i=>{MMX.fire(i,MM.now+0.02,{maxDur:1.2,dest:N.pre});},
      factory:fac(),
      midi:(n,v,on)=>{ if(!on)return; const i=(n-36)%4; if(n>=36) chop(Math.abs(i), 1+(n%5), v); },
      midiHelp:'Notes from 36 up pull chops from cassettes 1 to 4 in turn. Any settings slider can be mapped with MIDI learn.',
      keys:[['drag a tape loop down','chop that cassette, further is a later syllable'],['release','tape springs back and throws a tape echo'],['pull past red line, release','drop that cassette out or bring it back (version)'],['all four past the line','the wide euphoric drop'],['1 to 4','chop cassettes 1 to 4'],['E','throw an echo'],['V','version: drop one cassette out'],['Enter','drop'],['G','settings drawer'],['D','sample deck with S and E trim handles'],['F','full-screen woodblock VJ mode']]
    });
    MMX.vj('#view');
    const C=[0,1,2].map(k=>MM.$('#c'+k));
    MMX.ctl(C[0],'spring',{label:'Tape spring',min:0.1,max:1});
    MMX.ctl(C[0],'echoFb',{label:'Echo feedback',min:0,max:0.85});
    MMX.ctl(C[0],'spacing',{label:'Chop spacing (px)',min:16,max:70,step:1});
    MMX.ctl(C[0],'dropBars',{label:'Drop length (bars)',min:1,max:8,step:1});
    MMX.ctl(C[1],'tempo',{label:'Tempo',min:100,max:140,step:1,on:v=>MM.bpm=v});
    MMX.ctl(C[1],'groove',{type:'select',label:'Groove',options:[['garage','UK garage (two-step)'],['house','house (four to the floor)']]});
    MMX.ctl(C[1],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});
    MMX.ctl(C[1],'scale',{type:'select',label:'Scale',options:[['minor','minor'],['dorian','dorian'],['major','major'],['penta','pentatonic'],['minpent','minor pentatonic']]});
    [['chopLv','Cassette chops'],['drumLv','Drums'],['bassLv','Bass'],['lv','Master level']].forEach(([k,l])=>MMX.ctl(C[2],k,{label:l,min:0,max:1.5}));
    MM.drag(MM.$('#cv'),hit);
    MM.$('#gear').onclick=()=>side();
  }
};
function fac(){
  const b0=JSON.parse(JSON.stringify(st)),P0=o=>({full:{params:Object.assign({},b0,o),extra:null}});
  return{
    'UK garage voice-memo versions (default)':{},
    'House drop, long echoes':P0({groove:'house',tempo:124,echoFb:0.68,dropBars:8}),
    'Tight stutter chops':P0({spacing:18,spring:0.9,tempo:132}),
    'Dorian street journal':P0({scale:'dorian',key:2,echoFb:0.6,bassLv:0.8}),
    'Slow tape dub':P0({tempo:104,echoFb:0.75,groove:'garage',scale:'minpent'})
  };
}
MM.init(cfg);
