/*META
{"title": "Aeolian Harp", "deep": true, "category": "generative systems", "date": "2026-12-11", "interaction": "Blowing wind across strings: horizontal strings stretch across a herbarium sheet. Move the pointer across them: the pointer is a gust and its speed is the wind strength. A slow pass makes a soft fundamental swell; a fast sweep excites higher harmonics of the string, quantised to the harmonic series or to the chosen scale. An optional microphone reads the loudness of blowing locally. A slow autonomous breeze can tend the strings when you leave them alone, and prompt cards change wind, damping and tuning", "interaction_family": "Blowing wind across strings", "kicker": "GENERATIVE SYSTEMS · THE AEOLIAN HARP: WIND PLAYING STRINGS TUNED TO ONE PITCH", "bpm": 60, "idea": "The aeolian harp, or wind harp, is a box of strings all tuned to the same pitch, placed in a window, which the wind plays. As the breeze rises the strings move from the fundamental to higher harmonics, and it became a Romantic image of nature composing by itself. Aeolian Harp frames this as generative ambient studio practice: set strings going, let the wind tend them, and make music that rewards listening or ignoring. Move the pointer across the strings like a gust: slow passes swell the fundamental, fast sweeps excite higher overtones, and a slow autonomous breeze can keep playing when you leave it alone.", "controls": "7 slots (six sustained strings and a wind chime); number of strings (3 to 6), overtone tuning (harmonic series or scale), highest harmonic, wind sensitivity, swell length, damping, autonomous breeze and whether it waits for PLAY, microphone sensitivity, key and scale; levels including wind noise; five original prompt cards; a full-screen herbarium VJ view.", "how": "Horizontal strings stretch across a herbarium sheet. Move the pointer across them, with or without pressing: the pointer is a gust and its speed is the wind strength. Crossing a string excites it. A slow pass makes a soft fundamental swell; a fast sweep excites higher harmonics, so the pitch of the sounding harmonic follows the wind strength. The overtones are quantised to the harmonic series of each string's fundamental, or to the chosen scale (settings). Gusts leave visible trails like wind lines, and the vibrating strings ripple. An optional, clearly labelled USE MICROPHONE (OPTIONAL) button asks permission and reads only the loudness of blowing, locally in this browser; nothing is recorded or uploaded, and the pointer is always the fallback. A slow autonomous breeze (the IGNORE side) can blow when you leave it alone, adjustable in settings, and can wait for PLAY. Five original prompt cards at the lower left change wind, damping and tuning. 1 to 6 blow a gust on one string. Settings (G) hold strings, tuning, swell, breeze and key; the deck (D) holds your sounds with the S and E trim handles; F is full screen.", "play": "Moving the pointer like wind is a way of playing that feels like tending rather than striking: you do not choose notes directly, you choose how strongly the air moves, and the strings answer with their fundamental or their overtones. Sweep quickly up through all the strings for a bright rising chord of harmonics; drift slowly for a quiet hum. Then stop, press PLAY, and listen to the autonomous breeze take over.", "fonts": "family=IM+Fell+English:ital@0;1&family=IM+Fell+English+SC&family=Caveat:wght@400;600", "try": ["Load a sustained sound of your own, such as a bowed note, a sung vowel or a synth pad, into each string slot (slots 1 to 6), and trim each with the S and E handles to its steady middle. Your sounds now become the strings of the harp, and fast sweeps bring out their overtones.", "Load one long field recording of wind or sea into slot 7 is not needed: instead load a field recording into a string slot, set the overtone tuning to the scale, and let slow passes play fragments of your recording as soft swells.", "Set the autonomous breeze to a low value, press PLAY and leave the page open while you work: the prompt cards change the character of the breeze, so you can choose a still room or a squall for the background."], "manifesto": {"name": "The aeolian harp (wind harp): a box of strings tuned to one pitch, placed in a window and played by the wind, which rises from the fundamental to higher harmonics", "short": "The aeolian harp", "author": "Inspired by the aeolian harp (wind harp), known in Europe from the seventeenth century and a favourite Romantic image of nature composing by itself, and by generative and ambient studio practice", "year": "17th century onwards (the instrument); Romantic era (the image); 1970s onwards (generative ambient practice)", "where": "Windows and gardens in Europe, then studios", "ideas": ["In our words: an aeolian harp has several strings, all tuned to the same pitch, stretched over a sound box and set where the wind can reach them.", "In our words: a light breeze makes the strings sound their fundamental; a stronger wind sets them vibrating in parts, so higher harmonics (overtones) appear.", "In our words: because nobody plucks the strings, the music seems to be composed by nature, which made the harp a favourite image for poets and thinkers of the Romantic era.", "In our words: in generative ambient studio practice the composer sets a system going and lets it run, tending it now and then, making music that can be listened to closely or ignored."], "quotes": [], "system": "Each string is one sample slot holding a sustained sound (slots 1 to 6), with fundamentals spread across the chosen key. The pointer's speed is measured between move events and smoothed; it is the wind strength. When the pointer's path crosses a string, that string is excited: the harmonic number is 1 plus the wind strength scaled by WIND SENSITIVITY, up to HIGHEST HARMONIC. In harmonic-series tuning the pitch is the fundamental times the harmonic number (partials 1, 2, 3, 4, 5, 6 ...); in scale tuning the harmonic number is a scale degree. Each excitation is a swell of SWELL LENGTH seconds with a slow attack for soft winds and a brighter, shorter attack for strong gusts, fading with DAMPING. Gusts draw wind-line trails. The autonomous breeze is a virtual gust that wanders across the strings, optionally only while PLAY is on. The optional microphone connects to an analyser only: its loudness drives gusts on random strings; the stream is never connected to the output, recorded or uploaded. Prompt cards set breeze, damping, highest harmonic, tuning and swell.", "dubious": "A real aeolian harp's strings share one pitch and the harmonics come from the way wind makes a string vibrate in segments; here each string can hold a different sound, and the harmonic number is mapped from pointer speed."}, "design": {"name": "Herbarium sheet: pressed-plant specimen sheets of eighteenth and nineteenth century botany, with cream laid paper, a pressed specimen mounted with thin paper strips, a handwritten-style label at the lower right with genus, locality and date, and a fine ruled border", "short": "Herbarium sheet", "who": "Botanists, plant collectors and herbarium curators", "era": "18th and 19th centuries", "hallmarks": ["Cream laid paper with faint chain lines and a fine ruled border; here the sheet is the whole playing surface and the strings run across it like stretched threads.", "A pressed and dried plant specimen mounted with thin paper strips, drawn or arranged to show stem, leaves and seed heads; here a generated grass-like specimen is mounted on the left with paper strips.", "A handwritten-style label at the lower right giving the genus, locality, collector and date; here the label reads Aeolian Harp, with the number of strings, the locality (a window facing the wind) and the tuning."], "works": ["Search natural history museum and botanic garden digital collections for herbarium sheets with handwritten labels from the eighteenth and nineteenth centuries", "Look up the history of pressed-plant collections and the mounting strips used on herbarium sheets", "Search library collections for bound herbaria and albums of pressed flowers"]}}
*/
/*CSS
:root{--bg:#e4dcc4;--fg:#3b342a;--acc:#7a5a36;--bar-bg:#3b342a;--bar-fg:#f3ecd6;--bar-font:'IM Fell English',Georgia,serif;--learn-font:'IM Fell English',Georgia,serif;--learn-bg:#f6f0de;--deck-bg:#f6f0de;--deck-fg:#3b342a}
#view{position:absolute;inset:0;overflow:hidden;background:#e4dcc4}#cv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair}
#hint{position:absolute;left:50%;top:96px;transform:translateX(-50%);background:#f8f2df;color:#3b342a;font:italic 400 18px 'IM Fell English',serif;padding:5px 18px;border:1px solid #3b342a;outline:1px solid #3b342a;outline-offset:3px;pointer-events:none;transition:opacity .8s;z-index:5;white-space:nowrap}#hint.gone{opacity:0}
#gear{position:absolute;left:26px;top:26px;z-index:21;font:400 13px 'IM Fell English SC',serif;letter-spacing:.08em;background:#f8f2df;color:#3b342a;border:1px solid #3b342a;padding:4px 10px;cursor:pointer}
#mic{position:absolute;right:26px;top:26px;z-index:21;font:400 12px 'IM Fell English SC',serif;letter-spacing:.06em;background:#f8f2df;color:#3b342a;border:1px solid #3b342a;padding:4px 10px;cursor:pointer}#mic.on{background:#7a5a36;color:#f8f2df}
#side{position:absolute;left:0;top:0;bottom:0;width:320px;overflow:auto;transform:translateX(-104%);transition:transform .25s;z-index:20;padding:60px 14px 14px;background:#f6f0de;border-right:3px double #3b342a;font:400 14px 'IM Fell English',serif;color:#3b342a}#side.open{transform:none}
#side h3{font:400 18px 'IM Fell English SC',serif;color:#7a5a36;margin:12px 0 4px;border-bottom:1px solid #3b342a}
#side .mmx-ctl{grid-template-columns:130px 1fr 44px;font:400 13px 'IM Fell English',serif}#side .mmx-ctl select{grid-column:2/4;min-width:0}
#mm-learn-dlg h2{font:400 32px/1.1 'IM Fell English SC',serif}
body.mmx-vj #gear,body.mmx-vj #hint,body.mmx-vj #side,body.mmx-vj #mic{display:none}
*/
/*HTML
<div id="view"><canvas id="cv" aria-label="Aeolian Harp: a herbarium sheet with horizontal strings; move the pointer across them like a gust of wind and the strings sound their fundamental or higher harmonics"></canvas>
<div id="hint">Move across the strings like a gust: slow for the fundamental, fast for high overtones</div><button id="gear" title="G: settings">SETTINGS</button><button id="mic" title="Optional: blow into the microphone to make wind. Only loudness is read, locally; nothing is recorded or uploaded">USE MICROPHONE (OPTIONAL)</button></div>
<div id="side"><h3>The strings</h3><div id="c0"></div><h3>Swell and damping</h3><div id="c1"></div><h3>The breeze</h3><div id="c2"></div><h3>Key and levels</h3><div id="c3"></div></div>
*/
const TAU=Math.PI*2,R=Math.random,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),NM=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const HARM=[1,2,3,4,5,6,7,8],HSEMI=HARM.map(n=>12*Math.log2(n));
const st=MMX.bind({strings:6,pitchMode:'harmonic',harmMax:6,swell:1.2,damping:0.35,breeze:0.35,ignorePlay:true,sensitivity:1,micSens:1,tempo:60,key:0,scale:'lydian',stringsLv:0.9,wind:0.35,chime:0.3,lv:0.95,card:-1});
const CARDS=[
 {name:'Open window, steady breeze',text:'A steady breeze through an open window: the strings hum their fundamentals and the odd overtone.',breeze:0.55,damping:0.3,harmMax:3,mode:'harmonic',swell:1.6},
 {name:'Squall at dusk',text:'Sudden squalls: fast gusts jump to the high overtones and die away slowly.',breeze:0.7,damping:0.15,harmMax:7,mode:'harmonic',swell:2.2},
 {name:'Still room, one candle',text:'Almost no wind: long, soft fundamentals, and silence between them.',breeze:0.12,damping:0.6,harmMax:2,mode:'harmonic',swell:2.6},
 {name:'Garden after rain',text:'Gentle gusts, tuned to the scale rather than the pure harmonic series.',breeze:0.4,damping:0.35,harmMax:6,mode:'scale',swell:1.4},
 {name:'High strings in a draught',text:'Thin, bright overtones from a narrow draught; the wind noise is louder than the strings.',breeze:0.5,damping:0.25,harmMax:8,mode:'harmonic',swell:0.9}];
let N={},cv,G=null,touched=false,strings=[],ptr=null,gusts=[],speed=0,lastP=null,level=0,lastFrame=0,plays=0,breezeT=0,breezePos={x:0,y:0,a:0},breezeNext=1.5,mic=null,micLv=0,autoGusts=0,harmHist=new Array(8).fill(0);
function side(on){const s=MM.$('#side');s.classList.toggle('open',on??!s.classList.contains('open'));}
function touch(){if(!touched){touched=true;MM.$('#hint').classList.add('gone');}}
function semis(d){return MM.deg(d,st.scale,st.key)-(st.key>5?12:0);}
/* ---------- geometry: strings across the herbarium sheet ---------- */
function geom(){const W=cv.w,H=cv.h,m=Math.max(18,Math.min(W,H)*0.04);const sheet={x:m,y:m,w:W-2*m,h:H-2*m};
  const n=Math.round(st.strings),top=sheet.y+sheet.h*0.22,bot=sheet.y+sheet.h*0.64,ys=[];for(let i=0;i<n;i++)ys.push(n===1?(top+bot)/2:top+(bot-top)*i/(n-1));
  return{W,H,sheet,ys,n,x0:sheet.x+sheet.w*0.4,x1:sheet.x+sheet.w*0.86};}
/* ---------- audio ---------- */
function audio(){const c=MM.ctx;N.mix=c.createGain();N.mix.connect(MM.out);
  // wind noise bed: filtered noise whose level follows the wind
  const nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=R()*2-1;const src=c.createBufferSource();src.buffer=nb;src.loop=true;N.windF=c.createBiquadFilter();N.windF.type='bandpass';N.windF.frequency.value=700;N.windF.Q.value=0.6;N.windG=c.createGain();N.windG.gain.value=0;
  src.connect(N.windF);N.windF.connect(N.windG);N.windG.connect(N.mix);src.start();}
function stringFund(i){return semis([0,4,2,5,1,3][i%6]);}
function harmonicFor(sp){const w=clamp(sp*st.sensitivity/1400,0,1);return 1+Math.floor(w*(Math.round(st.harmMax)-0.001));}
function pitchFor(i,h){const base=stringFund(i);if(st.pitchMode==='scale')return base+semis(h-1)-semis(0);return base+HSEMI[h-1];}
function excite(i,sp,auto){const s=strings[i];if(!s)return;const h=harmonicFor(sp),t=MM.now+0.01;const w=clamp(sp/1400,0.12,1);
  const dur=+st.swell*(1.6-0.8*clamp(+st.damping,0,1))*(auto?1.2:1);
  MMX.fire(i,t,{semis:pitchFor(i,h),gain:st.stringsLv*st.lv*(0.25+0.75*w)*(auto?0.7:1),dur:dur,maxDur:dur,fadeIn:Math.min(dur*0.45,0.25+0.9*(1-w)),fadeOut:dur*0.55,rev:0.45,pan:clamp((i-(strings.length-1)/2)/3,-0.6,0.6)});
  s.glow=1;s.h=h;s.vib=Math.max(s.vib,0.4+w);s.lastT=performance.now()/1000;plays++;harmHist[h-1]++;}
/* ---------- pointer gust ---------- */
function crossStrings(x0,y0,x1,y1,sp,auto){G.ys.forEach((ys,i)=>{if((y0-ys)*(y1-ys)<=0&&y0!==y1){const u=(ys-y0)/(y1-y0),x=x0+(x1-x0)*u;if(x>=G.x0-20&&x<=G.x1+20){excite(i,sp,auto);gusts.push({x,y:ys,life:1,sp,auto});}}});}
function hit(x,y,ph,e){if(!G)return;const now=performance.now()/1000;
  if(ph==='down'){const c=cardRects.find(c=>x>=c.x&&x<=c.x+c.w&&y>=c.y&&y<=c.y+c.h);if(c){applyCard(c.i);heldCard=true;return;}heldCard=false;ptr={x,y,t:now,down:true};lastP={x,y,t:now};speed=0;return;}
  if(heldCard)return;
  if(ph==='move'){if(!ptr){ptr={x,y,t:now};lastP={x,y,t:now};return;}
    const dt=Math.max(0.004,now-ptr.t),d=Math.hypot(x-ptr.x,y-ptr.y),sp=d/dt;speed+=(sp-speed)*0.5;
    crossStrings(ptr.x,ptr.y,x,y,speed,false);
    if(d>3)gusts.push({x,y,life:0.8,sp:speed,line:[ptr.x,ptr.y,x,y]});
    ptr={x,y,t:now};return;}
  if(ph==='up'){ptr=null;heldCard=false;}}
/* ---------- autonomous breeze and microphone ---------- */
function breeze(dt,now){const on=st.breeze>0&&(!st.ignorePlay||MM.playing);if(!on)return;breezeT+=dt;breezeNext-=dt;
  breezePos.a+=dt*(0.3+0.5*st.breeze);const sh=G.sheet;breezePos.x=sh.x+sh.w*(0.1+0.55*(0.5+0.5*Math.sin(breezePos.a*0.7)));
  const prevY=breezePos.y;breezePos.y=sh.y+sh.h*(0.46+0.34*Math.sin(breezePos.a*1.3+1));
  if(prevY){const sp=(150+900*st.breeze)*(0.6+0.4*Math.sin(breezePos.a*2.1));crossStrings(breezePos.x,prevY,breezePos.x,breezePos.y,sp,true);}}
function micRead(){if(!mic)return 0;mic.an.getFloatTimeDomainData(mic.d);let s=0;for(const x of mic.d)s+=x*x;const r=Math.sqrt(s/mic.d.length);micLv+=(r-micLv)*0.3;const th=0.1*(1.05-st.micSens*0.5);return micLv>th?clamp((micLv-th)*8,0,1.5):0;}
async function toggleMic(){const b=MM.$('#mic');if(mic){mic.stream.getTracks().forEach(t=>t.stop());mic=null;b.textContent='USE MICROPHONE (OPTIONAL)';b.classList.remove('on');MM.toast('Microphone off');return;}
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){MM.toast('No microphone here: move the pointer across the strings instead');return;}
  try{const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});const src=MM.ctx.createMediaStreamSource(stream),an=MM.ctx.createAnalyser();an.fftSize=1024;src.connect(an);mic={stream,an,d:new Float32Array(1024)};b.textContent='STOP MICROPHONE';b.classList.add('on');MM.toast('Microphone on: blow gently towards it. Only loudness is read, in this browser; nothing is recorded or uploaded.');}
  catch(e){MM.toast('Microphone not allowed: move the pointer across the strings instead');}}
function micBlow(dt){const w=micRead();if(w<=0)return;micAcc=(micAcc||0)+dt*(0.6+w*3);if(micAcc>1){micAcc=0;const i=Math.floor(R()*strings.length);excite(i,w*1400,true);autoGusts++;gusts.push({x:G.x0+(G.x1-G.x0)*R(),y:G.ys[i],life:1,sp:w*1400,auto:true});}}
let micAcc=0,heldCard=false;
function hover(e){if(!G||e.buttons)return;const r=cv.cv.getBoundingClientRect();hit(e.clientX-r.left,e.clientY-r.top,'move',e);}
function hoverOut(){if(ptr&&!(ptr.down))ptr=null;}
/* ---------- drawing: a herbarium sheet (generated specimen) ---------- */
const PAPER='#f3ecd6',INK='#3b342a',SEPIA='#7a5a36',PENCIL='#8d867a',LEAF='#6f7d4a',LEAF2='#8a9460',TAPE='#e6dcc0';
function laid(g,x,y,w,h){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.strokeStyle='rgba(120,100,70,.07)';g.lineWidth=1;for(let yy=y;yy<y+h;yy+=5){g.beginPath();g.moveTo(x,yy);g.lineTo(x+w,yy);g.stroke();}
  g.strokeStyle='rgba(120,100,70,.11)';for(let xx=x;xx<x+w;xx+=26){g.beginPath();g.moveTo(xx,y);g.lineTo(xx,y+h);g.stroke();}g.restore();}
function specimen(g,cx,cy,s,vj){// a pressed grass-like plant with slender leaves and a seed head, drawn with fine lines
  g.save();g.translate(cx,cy);g.scale(s,s);g.lineCap='round';const stem=vj?'#b9c49a':'#5d6a3c';
  const stalks=[[-0.2,-1,0.05],[0.05,-1.15,-0.02],[0.28,-0.95,0.1],[-0.4,-0.8,-0.15]];
  stalks.forEach(([bx,ty,bend],k)=>{g.strokeStyle=stem;g.lineWidth=1.6;g.beginPath();g.moveTo(bx*40,60);g.quadraticCurveTo(bx*40+bend*80,-40,bx*40+bend*140+ty*10,ty*200);g.stroke();
    // leaves along the stalk
    for(let j=0;j<4;j++){const u=0.2+j*0.18,px=bx*40+bend*80*2*u*(1-u)+ (bx*40+bend*140+ty*10)*u*u, py=60+(ty*200-60)*u;const side=(j+k)%2?1:-1;
      g.fillStyle=vj?'rgba(160,180,120,.35)':(j%2?LEAF:LEAF2);g.globalAlpha=0.75;g.beginPath();g.moveTo(px,py);g.quadraticCurveTo(px+side*50,py-20,px+side*110,py-70+j*6);g.quadraticCurveTo(px+side*55,py-8,px,py+3);g.closePath();g.fill();g.globalAlpha=1;
      g.strokeStyle=vj?'rgba(220,230,190,.5)':'rgba(60,70,40,.6)';g.lineWidth=0.7;g.beginPath();g.moveTo(px,py);g.quadraticCurveTo(px+side*55,py-28,px+side*108,py-68+j*6);g.stroke();}
    // seed head
    const hx=bx*40+bend*140+ty*10,hy=ty*200;g.strokeStyle=vj?'#d8c9a0':'#8a6a3a';g.lineWidth=1;for(let q=0;q<9;q++){const a=-Math.PI/2+(q-4)*0.13;g.beginPath();g.moveTo(hx,hy);g.lineTo(hx+Math.cos(a)*34,hy+Math.sin(a)*34);g.stroke();g.beginPath();g.ellipse(hx+Math.cos(a)*36,hy+Math.sin(a)*36,2.2,5,a+Math.PI/2,0,TAU);g.fillStyle=vj?'#d8c9a0':'#9a7a45';g.fill();}});
  // roots
  g.strokeStyle=vj?'#c9b890':'#7a5a36';g.lineWidth=1;for(let q=-3;q<=3;q++){g.beginPath();g.moveTo(0,60);g.quadraticCurveTo(q*8,80,q*16,96+Math.abs(q)*3);g.stroke();}
  g.restore();}
function strip(g,x,y,w,ang){g.save();g.translate(x,y);g.rotate(ang);g.fillStyle='rgba(232,222,194,.85)';g.fillRect(-w/2,-6,w,12);g.strokeStyle='rgba(120,100,70,.45)';g.lineWidth=0.6;g.strokeRect(-w/2,-6,w,12);g.restore();}
function drawSheet(g,vj,now){const {W,H,sheet}=G;g.fillStyle=vj?'#1c1a14':'#e4dcc4';g.fillRect(0,0,W,H);
  g.fillStyle=vj?'#24211a':PAPER;g.fillRect(sheet.x,sheet.y,sheet.w,sheet.h);laid(g,sheet.x,sheet.y,sheet.w,sheet.h);
  const ink=vj?'#e8dcb8':INK;g.strokeStyle=ink;g.lineWidth=1.6;g.strokeRect(sheet.x+10,sheet.y+10,sheet.w-20,sheet.h-20);g.lineWidth=0.6;g.strokeRect(sheet.x+15,sheet.y+15,sheet.w-30,sheet.h-30);
  // specimen on the left-centre, mounting strips
  const sx=sheet.x+sheet.w*0.17,sy=sheet.y+sheet.h*0.56;specimen(g,sx,sy,Math.min(sheet.w,sheet.h)/520,vj);
  strip(g,sx-10,sy+20,70,0.1);strip(g,sx+30,sy-90,60,-0.2);strip(g,sx-40,sy-150,54,0.3);
  // label lower right
  const lw=Math.min(250,sheet.w*0.21),lh=lw*0.66,lx=sheet.x+sheet.w-lw-26,ly=sheet.y+sheet.h-lh-24;G.labelX=lx;
  g.fillStyle=vj?'#2e2a20':'#f8f2df';g.fillRect(lx,ly,lw,lh);g.strokeStyle=ink;g.lineWidth=1.2;g.strokeRect(lx,ly,lw,lh);g.lineWidth=0.5;g.strokeRect(lx+4,ly+4,lw-8,lh-8);
  g.fillStyle=ink;g.textAlign='center';g.font=`400 ${Math.min(15,lw*0.058)}px 'IM Fell English SC'`;g.fillText('HERBARIUM',lx+lw/2,ly+20);
  g.textAlign='left';g.font=`italic ${Math.min(17,lw*0.066)}px 'Caveat'`;const L=18;
  g.fillText('Aeolian Harp',lx+12,ly+44);g.font=`italic ${Math.min(14,lw*0.055)}px 'Caveat'`;
  g.fillText(`Strings: ${G.n}, all tuned to ${NM[((Math.round(stringFund(0))%12)+12)%12]}`,lx+12,ly+44+L);
  g.fillText('Locality: a window facing the wind',lx+12,ly+44+L*2);g.fillText('Date: generative, ongoing',lx+12,ly+44+L*3);
  g.fillText(`Tuning: ${st.pitchMode==='scale'?NM[st.key]+' '+st.scale:'harmonic series'}`,lx+12,ly+44+L*4);
  // title top
  g.textAlign='center';g.fillStyle=ink;g.font=`400 ${Math.min(34,W*0.028)}px 'IM Fell English SC'`;g.fillText('Aeolian Harp',sheet.x+sheet.w*0.5,sheet.y+52);
  g.textAlign='left';}
function drawStrings(g,vj,now,dt){const {x0,x1}=G;G.ys.forEach((ys,i)=>{const s=strings[i];s.glow*=0.96;s.vib*=Math.pow(0.25,dt);
  const amp=s.vib*5*(0.6+0.4*Math.sin(now*30+i));g.strokeStyle=vj?`rgba(240,225,180,${0.7+s.glow*0.3})`:`rgba(70,58,40,${0.88+s.glow*0.12})`;g.lineWidth=1.3+s.glow*1.8+(i%3)*0.35;
  g.beginPath();const segs=40;for(let k=0;k<=segs;k++){const u=k/segs,x=x0+(x1-x0)*u,y=ys+Math.sin(u*Math.PI*(2+s.h))*amp*Math.sin(now*18+i);k?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();
  // bridge pins
  g.fillStyle=vj?'#d8c9a0':'#5a4a33';[x0,x1].forEach(x=>{g.beginPath();g.arc(x,ys,3.5,0,TAU);g.fill();});
  if(!vj){g.fillStyle=INK;g.font=`italic 13px 'IM Fell English'`;g.textAlign='right';g.fillText(`string ${i+1}`,x0-10,ys+4);
    if(s.glow>0.05){g.textAlign='left';g.globalAlpha=Math.min(1,s.glow*1.4);g.font=`italic 14px 'Caveat'`;g.fillText(`harmonic ${s.h}`,x1+10,ys+4);g.globalAlpha=1;}}});g.textAlign='left';}
function drawGusts(g,vj){gusts=gusts.filter(q=>{q.life-=0.012;if(q.life<=0)return false;g.globalAlpha=q.life*(q.auto?0.45:0.8);g.strokeStyle=vj?'#cfe0f0':'#6d7f8f';g.lineWidth=1+clamp(q.sp/900,0,2);
  if(q.line){const [a,b,c,d]=q.line;const mx=(a+c)/2,my=(b+d)/2-8*(1-q.life);g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(mx,my,c+(c-a)*0.3,d+(d-b)*0.3);g.stroke();}
  else{for(let k=0;k<3;k++){g.beginPath();g.moveTo(q.x-40-k*10,q.y-6+k*6);g.quadraticCurveTo(q.x,q.y-12+k*6-(1-q.life)*10,q.x+40+k*10,q.y-6+k*6);g.stroke();}}
  g.globalAlpha=1;return true;});if(gusts.length>120)gusts.splice(0,gusts.length-120);}
function wrapLines(g,text,maxW){const words=text.split(' '),lines=[];let line='';words.forEach(w=>{if(line&&g.measureText(line+' '+w).width>maxW){lines.push(line);line=w;}else line=line?line+' '+w:w;});if(line)lines.push(line);return lines;}
function drawCards(g,vj){if(vj)return;const {sheet}=G;const left=G.x0+4,right=G.labelX-14,n=CARDS.length,gap=8;const cw=(right-left-gap*(n-1))/n,ch=Math.min(cw*0.62,(sheet.y+sheet.h-24)-(G.ys[G.ys.length-1]+22));const y=sheet.y+sheet.h-ch-24;let x=left;
  cardRects=[];CARDS.forEach((c,i)=>{g.save();g.translate(x+cw/2,y+ch/2);g.rotate((i-(n-1)/2)*0.012);g.fillStyle=st.card===i?'#efe3bf':'#f8f2df';g.fillRect(-cw/2,-ch/2,cw,ch);g.strokeStyle=st.card===i?SEPIA:INK;g.lineWidth=st.card===i?2:0.9;g.strokeRect(-cw/2,-ch/2,cw,ch);g.lineWidth=0.4;g.strokeRect(-cw/2+3,-ch/2+3,cw-6,ch-6);
    g.fillStyle=INK;const fs=Math.min(15,cw*0.105);g.font=`italic ${fs}px 'Caveat'`;g.textAlign='center';const lines=wrapLines(g,c.name,cw-12);const lh=fs*1.05;let yy=-((lines.length-1)*lh)/2+fs*0.2-4;lines.forEach(l=>{g.fillText(l,0,yy);yy+=lh;});
    g.font=`italic 10px 'IM Fell English'`;g.fillStyle=SEPIA;g.fillText(`prompt card ${i+1}`,0,ch/2-8);g.restore();cardRects.push({x,y,w:cw,h:ch,i});x+=cw+gap;});g.textAlign='left';}
let cardRects=[];
function draw(ts){cv.fit();G=geom();if(strings.length!==G.n){strings=Array.from({length:G.n},(_,i)=>strings[i]||{glow:0,vib:0,h:1,lastT:-9});}
  const g=cv.g,vj=MMX.vjOn,lv=MMX.level();level+=(lv.rms-level)*0.25;const now=performance.now()/1000,dt=Math.min(0.1,lastFrame?now-lastFrame:0.016);lastFrame=now;
  breeze(dt,now);micBlow(dt);
  if(N.windG){const w=clamp(speed/1500,0,1)*(ptr?1:0)+st.breeze*(MM.playing||!st.ignorePlay?0.5:0)+micLv*3;N.windG.gain.setTargetAtTime(clamp(w,0,1)*st.wind*0.25,MM.now,0.2);N.windF.frequency.setTargetAtTime(400+1200*clamp(w,0,1),MM.now,0.2);}
  speed*=Math.pow(0.2,dt);
  drawSheet(g,vj,now);drawGusts(g,vj);drawStrings(g,vj,now,dt);drawCards(g,vj);
  // autonomous breeze marker
  if(st.breeze>0&&(!st.ignorePlay||MM.playing)){g.strokeStyle=vj?'rgba(207,224,240,.5)':'rgba(109,127,143,.55)';g.lineWidth=1;for(let k=0;k<3;k++){g.beginPath();g.moveTo(breezePos.x-30,breezePos.y-8+k*7);g.quadraticCurveTo(breezePos.x,breezePos.y-16+k*7,breezePos.x+30,breezePos.y-8+k*7);g.stroke();}}
  if(ptr&&!vj){g.strokeStyle='rgba(109,127,143,.8)';g.lineWidth=1;g.beginPath();g.arc(ptr.x,ptr.y,10+clamp(speed/80,0,18),0,TAU);g.stroke();}
  // status
  if(!vj){const {sheet}=G;g.fillStyle=INK;g.font=`italic 13px 'IM Fell English'`;g.textAlign='left';
    g.fillText(`Wind ${Math.round(clamp(speed/1400,0,1.5)*100)}%  ·  notes ${plays}  ·  autonomous breeze ${st.breeze>0?(st.ignorePlay?(MM.playing?'on (PLAY)':'waits for PLAY'):'on'):'off'}${mic?'  ·  microphone listening':''}`,G.sheet.x+G.sheet.w*0.2,G.sheet.y+G.sheet.h*0.86);}
  if(vj){const W=G.W,H=G.H;g.fillStyle=`rgba(240,230,200,${0.25+level*0.7})`;g.font=`400 ${W*0.08}px 'IM Fell English SC'`;g.textAlign='center';g.fillText('Aeolian Harp',W/2,H*0.12);}
  g.textAlign='left';}
function applyCard(i){const c=CARDS[i];if(!c)return;st.card=i;st.breeze=c.breeze;st.damping=c.damping;st.harmMax=c.harmMax;st.pitchMode=c.mode;st.swell=c.swell;MMX.refresh();MM.toast(`Prompt card: ${c.name}. ${c.text}`);touch();}
const mk=(len,fn)=>{const c=MM.ctx,sr=c.sampleRate,b=c.createBuffer(1,(sr*len)|0,sr),d=b.getChannelData(0);let pk=0;for(let i=0;i<d.length;i++){const v=fn(i/sr,i);d[i]=Number.isFinite(v)?v:0;pk=Math.max(pk,Math.abs(d[i]));}for(let i=0;i<d.length;i++)d[i]*=0.8/(pk||1);return b;};
const A3=220;
const FBS={
  gut:()=>mk(4,t=>{let v=0;for(let h=1;h<14;h++)v+=Math.sin(TAU*A3*h*t+h*0.3)/Math.pow(h,1.15);return v*(0.85+0.15*Math.sin(TAU*0.7*t));}),
  wire:()=>mk(4,t=>{let v=0;for(let h=1;h<22;h++)v+=Math.sin(TAU*A3*h*1.001*t)/Math.pow(h,0.9)*(h%2?1:0.6);return v*(0.9+0.1*Math.sin(TAU*1.1*t));}),
  reed:()=>mk(4,t=>{let v=0;for(let h=1;h<16;h++)v+=(h%2?1:0.25)*Math.sin(TAU*A3*h*t)/h;return v;}),
  voice:()=>{let ph=0;const sr=MM.ctx.sampleRate;return mk(4,t=>{const f0=A3*(1+0.006*Math.sin(TAU*4.8*t));ph+=TAU*f0/sr;let v=0;for(let h=1;h<26;h++){const f=h*f0;v+=(Math.exp(-(((f-600)/160)**2))+0.45*Math.exp(-(((f-1200)/260)**2))+0.2*Math.exp(-(((f-2600)/400)**2)))*Math.sin(h*ph);}return v;});},
  glass:()=>mk(4,t=>(Math.sin(TAU*A3*t)+0.25*Math.sin(TAU*A3*2.76*t)+0.1*Math.sin(TAU*A3*5.4*t))*(0.8+0.2*Math.sin(TAU*0.5*t))),
  pad:()=>mk(4,t=>{let v=0;[-0.06,0,0.07].forEach(dd=>{for(let h=1;h<8;h++)v+=Math.sin(TAU*A3*(1+dd/12*2)*h*t)/h;});return v*(0.8+0.2*Math.sin(TAU*0.3*t));}),
  chime:()=>mk(3,t=>(Math.sin(TAU*A3*4*t)+0.4*Math.sin(TAU*A3*4*2.4*t))*Math.exp(-t*1.2))};
const cfg={bpm:60,div:4,draw,start:()=>{},stop:()=>{},onSamples:list=>{MMX.assign(list);},
  key:e=>{if(MMX.key(e))return;const k=e.key.toLowerCase();
    if(k==='g')side();else if(/^[1-6]$/.test(k)){touch();excite(+k-1,300+R()*900,false);}else if(/^[a-e]$/.test(k)&&k!=='d'){applyCard('abce'.indexOf(k));}else if(e.key==='ArrowUp'){st.breeze=clamp(+st.breeze+0.1,0,1);MMX.refresh();}else if(e.key==='ArrowDown'){st.breeze=clamp(+st.breeze-0.1,0,1);MMX.refresh();}},
  setup(){MM.ensure();audio();Object.entries(FBS).forEach(([k,f])=>MM.fb[k]=f());cv=MM.canvas('#cv');G=geom();
    MMX.init({state:st,slots:[['String 1 (sustained gut string)','gut'],['String 2 (sustained wire)','wire'],['String 3 (sustained reed)','reed'],['String 4 (sustained voice)','voice'],['String 5 (sustained glass)','glass'],['String 6 (sustained pad)','pad'],['Wind chime','chime']].map(([label,kind],i)=>({label,kind,rv:[0.4,0.4,0.4,0.45,0.5,0.45,0.5][i],gain:[0.8,0.75,0.75,0.8,0.7,0.75,0.6][i]})),
      onSlot:i=>{MMX.fire(i,MM.now+0.02,{maxDur:1.5,dest:N.mix});},onTrim:()=>{},onPreset:()=>{},
      factory:fac(),extra:{get:()=>({card:st.card}),set:x=>{if(x&&x.card!=null)st.card=x.card;}},
      keys:[['move the pointer across the strings','the pointer is a gust: slow passes swell the fundamental, fast sweeps excite higher harmonics'],['click a prompt card','change wind, damping and tuning'],['1 to 6','a gust on one string'],['A, B, C, E','prompt cards 1 to 4'],['arrow up / down','more or less autonomous breeze'],['G','settings drawer'],['F','herbarium VJ view']],
      midiHelp:'Notes are gusts across the strings: the note chooses the string and the velocity the wind strength (higher harmonics for harder notes). CC 1 sets the autonomous breeze.',
      midi:(n,v,on)=>{if(!on)return;touch();excite(n%strings.length,200+v*1500,false);}});
    MMX.vj('#view');const C=[0,1,2,3].map(k=>MM.$('#c'+k));
    MMX.ctl(C[0],'strings',{label:'Number of strings',min:3,max:6,step:1});
    MMX.ctl(C[0],'pitchMode',{type:'select',label:'Overtone tuning',options:[['harmonic','harmonic series of each string'],['scale','quantised to the scale']]});
    MMX.ctl(C[0],'harmMax',{label:'Highest harmonic',min:2,max:8,step:1});MMX.ctl(C[0],'sensitivity',{label:'Wind sensitivity',min:0.3,max:2.5});
    MMX.ctl(C[1],'swell',{label:'Swell length (s)',min:0.3,max:4});MMX.ctl(C[1],'damping',{label:'Damping (strings die sooner)',min:0,max:1});
    MMX.ctl(C[2],'breeze',{label:'Autonomous breeze (IGNORE)',min:0,max:1,cc:1});MMX.ctl(C[2],'ignorePlay',{type:'check',label:'Autonomous breeze only while PLAY is on'});
    MMX.ctl(C[2],'micSens',{label:'Microphone sensitivity',min:0.2,max:2});
    MMX.ctl(C[3],'key',{type:'select',label:'Key',options:NM.map((n,j)=>[j,n])});MMX.ctl(C[3],'scale',{type:'select',label:'Scale',options:[['lydian','lydian'],['major','major'],['minor','minor'],['dorian','dorian'],['penta','major pentatonic'],['chrom','chromatic']]});
    [['stringsLv','Strings'],['wind','Wind noise'],['lv','Level']].forEach(([k,l])=>MMX.ctl(C[3],k,{label:l,min:0,max:1.5}));
    MM.drag(MM.$('#cv'),hit);MM.$('#cv').addEventListener('pointermove',hover);MM.$('#cv').addEventListener('pointerleave',hoverOut);
    MM.$('#gear').onclick=()=>side();MM.$('#mic').onclick=toggleMic;
  }};
function fac(){const b0=JSON.parse(JSON.stringify(st)),P0=o=>({full:{params:Object.assign({},b0,o),extra:null}});
  return{'Herbarium window (default)':{},'Open window, steady breeze':P0({breeze:0.55,damping:0.3,harmMax:3,card:0}),'Squall at dusk':P0({breeze:0.7,damping:0.15,harmMax:7,swell:2.2,card:1}),'Garden after rain (scale)':P0({pitchMode:'scale',breeze:0.4,card:3}),'Still room, played by hand':P0({breeze:0,harmMax:2,swell:2.6,card:2})};}
MM.init(cfg);
