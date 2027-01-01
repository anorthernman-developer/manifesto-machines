// Per-tool simulated gestures for surface.js. Each returns a promise; coordinates come from the tool's own geometry.
const box = async (page) => page.evaluate(() => { const r = document.querySelector('#cv').getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
module.exports = {
  '172': [
    ['pull a zipper upward to interlock voice and field recording', async page => {
      const P=await page.evaluate(()=>{const r=document.querySelector('#cv').getBoundingClientRect();return {x:r.left+view.x,y:r.top+view.y,s:view.s,px:zx(0,zy(zips[0].p)),py:zy(zips[0].p)+20};});
      const X=x=>P.x+x*P.s,Y=y=>P.y+y*P.s;
      await page.mouse.move(X(P.px),Y(P.py));await page.mouse.down();
      await page.mouse.move(X(P.px+40),Y(P.py-250),{steps:15});await page.mouse.up();
      return page.evaluate(()=>({closure:zips.map(z=>+z.p.toFixed(2))}));
    }],
    ['push a zipper down to open the seam', async page => {
      const P=await page.evaluate(()=>{const r=document.querySelector('#cv').getBoundingClientRect();return {x:r.left+view.x,y:r.top+view.y,s:view.s,px:zx(0,zy(zips[0].p)),py:zy(zips[0].p)+20};});
      await page.mouse.move(P.x+P.px*P.s,P.y+P.py*P.s);await page.mouse.down();
      await page.mouse.move(P.x+P.px*P.s,P.y+(P.py+150)*P.s,{steps:10});await page.mouse.up();
      return page.evaluate(()=>({closure:+zips[0].p.toFixed(2)}));
    }]
  ],
  '173': [
    ['lasso two organisms to breed a hybrid', async page => {
      const P=await page.evaluate(()=>{const r=document.querySelector('#cv').getBoundingClientRect();return {x:r.left+view.x,y:r.top+view.y,s:view.s,a:{x:pop[0].x,y:pop[0].y},b:{x:pop[1].x,y:pop[1].y}};});
      const cx=(P.a.x+P.b.x)/2,cy=(P.a.y+P.b.y)/2,rx=Math.abs(P.b.x-P.a.x)/2+85,ry=120;
      const pt=k=>[P.x+(cx+Math.cos(k/32*Math.PI*2)*rx)*P.s,P.y+(cy+Math.sin(k/32*Math.PI*2)*ry)*P.s];
      await page.mouse.move(...pt(0));await page.mouse.down();
      for(let k=1;k<=32;k++)await page.mouse.move(...pt(k));
      await page.mouse.up();
      return page.evaluate(()=>({population:pop.length,generations:pop.map(o=>o.gen)}));
    }]
  ],
  '174': [
    ['lift a voice into its clasp and pull it down to resolve', async page => {
      const P=await page.evaluate(()=>{const r=document.querySelector('#cv').getBoundingClientRect();return {x:r.left+view.x,y:r.top+view.y,s:view.s,px:VX[0],py:voices[0].y};});
      const X=P.x+P.px*P.s,Y=y=>P.y+y*P.s;
      await page.mouse.move(X,Y(P.py));await page.mouse.down();await page.mouse.move(X,Y(245),{steps:12});await page.mouse.up();
      await page.waitForTimeout(1700);
      const held=await page.evaluate(()=>({state:voices[0].state,label:voices[0].label,chord:chordName()}));
      const y=await page.evaluate(()=>voices[0].y);
      await page.mouse.move(X,Y(y));await page.mouse.down();await page.mouse.move(X,Y(450),{steps:10});await page.mouse.up();
      return {held,after:await page.evaluate(()=>voices[0].label)};
    }]
  ],
  '175': [
    ['sweep across falling atoms to deflect them', async page => {
      const P=await page.evaluate(()=>{const r=document.querySelector('#cv').getBoundingClientRect();return {x:r.left+view.x,y:r.top+view.y,s:view.s,a:{x:atoms[0].x,y:atoms[0].y},b:{x:atoms[2].x,y:atoms[2].y}};});
      await page.mouse.move(P.x+(P.a.x-45)*P.s,P.y+P.a.y*P.s);await page.mouse.down();
      await page.mouse.move(P.x+(P.b.x+40)*P.s,P.y+P.b.y*P.s,{steps:18});await page.mouse.up();
      return page.evaluate(()=>({collisions,clusters:atoms.map(a=>a.members.length)}));
    }]
  ],
  '176': [
    ['move a veil over an emblem and stretch it', async page => {
      const P=await page.evaluate(()=>{const r=document.querySelector('#cv').getBoundingClientRect();return {x:r.left+view.x,y:r.top+view.y,s:view.s,v:{...veils[0]},e:{...EMB[0]}};});
      const go=(x,y,steps)=>page.mouse.move(P.x+x*P.s,P.y+y*P.s,{steps:steps||1});
      await go(P.v.x,P.v.y);await page.mouse.down();await go(P.e.x+65,P.e.y,15);await page.mouse.up();
      const C=await page.evaluate(()=>corner(veils[0]));
      await go(C.x,C.y);await page.mouse.down();await go(C.x+100,C.y+50,10);await page.mouse.up();
      return page.evaluate(()=>({masks:EMB.map(mask),radius:Math.round(veils[0].rx)}));
    }]
  ],
  '168': [
    ['click the hopper to release balls that bounce down into the bins', async (page) => {
      const b = await box(page);
      const g = await page.evaluate(() => ({ x: G.hopper.x, y: G.hopper.y }));
      for (let k = 0; k < 3; k++) { await page.mouse.click(b.x + g.x, b.y + g.y); await page.waitForTimeout(250); }
      await page.waitForTimeout(2500);
      return page.evaluate(() => ({ released, landings, pinHits, landed }));
    }],
    ['drag a pin sideways, then click an oblique tending card', async (page) => {
      const b = await box(page);
      const p = await page.evaluate(() => ({ x: pins[5].x, y: pins[5].y }));
      await page.mouse.move(b.x + p.x, b.y + p.y); await page.mouse.down(); await page.mouse.move(b.x + p.x + 16, b.y + p.y, { steps: 5 }); await page.mouse.up();
      const c = await page.evaluate(() => ({ x: G.card.x + G.card.w / 2, y: G.card.y + G.card.h / 2 }));
      await page.mouse.click(b.x + c.x, b.y + c.y); await page.waitForTimeout(300);
      await page.keyboard.press('b'); await page.waitForTimeout(2200);
      return page.evaluate(() => ({ cardDraws, pin5off: +pins[5].off.toFixed(1), released }));
    }],
  ],
  '169': [
    ['grab the outer ring and drag around it so its gong marker passes the striker', async (page) => {
      const b = await box(page);
      const g = await page.evaluate(() => ({ cx: G.cx, cy: G.cy, r: G.radii[1] }));
      const pt = (a) => [b.x + g.cx + Math.cos(a) * g.r, b.y + g.cy + Math.sin(a) * g.r];
      let [x, y] = pt(0.3); await page.mouse.move(x, y); await page.mouse.down();
      for (let k = 1; k <= 30; k++) { [x, y] = pt(0.3 + k * 0.2); await page.mouse.move(x, y); await page.waitForTimeout(15); }
      await page.mouse.up(); await page.waitForTimeout(400);
      return page.evaluate(() => ({ strikes, turns }));
    }],
    ['flick the inner ring and let it keep turning', async (page) => {
      const b = await box(page);
      const g = await page.evaluate(() => ({ cx: G.cx, cy: G.cy, r: G.radii[3] }));
      const pt = (a) => [b.x + g.cx + Math.cos(a) * g.r, b.y + g.cy + Math.sin(a) * g.r];
      let [x, y] = pt(1.2); await page.mouse.move(x, y); await page.mouse.down();
      for (let k = 1; k <= 6; k++) { [x, y] = pt(1.2 + k * 0.15); await page.mouse.move(x, y); }
      await page.mouse.up(); await page.waitForTimeout(900);
      return page.evaluate(() => ({ strikes, v: rings.map((r) => +r.v.toFixed(2)) }));
    }],
  ],
  '170': [
    ['drag the bow up and down along the right edge of the plate', async (page) => {
      const b = await box(page);
      const g = await page.evaluate(() => ({ x: G.bowX, y0: G.py + G.size * 0.2, y1: G.py + G.size * 0.8 }));
      await page.mouse.move(b.x + g.x, b.y + g.y0); await page.mouse.down();
      for (let k = 0; k < 8; k++) { await page.mouse.move(b.x + g.x, b.y + (k % 2 ? g.y0 : g.y1), { steps: 8 }); await page.waitForTimeout(40); }
      await page.waitForTimeout(600);
      const mid = await page.evaluate(() => ({ energy: +energy.toFixed(2), mode: modeIdx, strokes }));
      await page.mouse.up(); await page.waitForTimeout(1400);
      return page.evaluate((m) => ({ ...m, chords, settled }), mid);
    }],
    ['click the plate to sprinkle sand, then hold B to bow (keyboard fallback)', async (page) => {
      const b = await box(page);
      const g = await page.evaluate(() => ({ x: G.px + G.size * 0.4, y: G.py + G.size * 0.4 }));
      await page.mouse.click(b.x + g.x, b.y + g.y);
      await page.keyboard.down('b'); await page.waitForTimeout(1200); await page.keyboard.up('b'); await page.waitForTimeout(1300);
      return page.evaluate(() => ({ sprinkles, chords }));
    }],
  ],
  '171': [
    ['grab the glass lift and ride it up to the roof, then release', async (page) => {
      const b = await box(page);
      const g = await page.evaluate(() => ({ x: G.shaftX + G.shaftW / 2, y: carY(), top: G.top + 10 }));
      await page.mouse.move(b.x + g.x, b.y + g.y); await page.mouse.down();
      for (let k = 1; k <= 16; k++) { await page.mouse.move(b.x + g.x, b.y + g.y + (g.top - g.y) * k / 16); await page.waitForTimeout(25); }
      await page.mouse.up(); await page.waitForTimeout(500);
      return page.evaluate(() => ({ passes, roofs, rides, p: +car.p.toFixed(2) }));
    }],
    ['flick the lift downwards and let it glide, and drag the counterweight', async (page) => {
      const b = await box(page);
      const g = await page.evaluate(() => ({ x: G.shaftX + G.shaftW / 2, y: carY(), base: G.base - 30, cx: G.cwX, cwy: G.top + cwY * (G.base - G.top) }));
      await page.mouse.move(b.x + g.cx, b.y + g.cwy); await page.mouse.down(); await page.mouse.move(b.x + g.cx, b.y + g.cwy + 60, { steps: 5 }); await page.mouse.up();
      await page.mouse.move(b.x + g.x, b.y + g.y); await page.mouse.down();
      for (let k = 1; k <= 5; k++) { await page.mouse.move(b.x + g.x, b.y + g.y + (g.base - g.y) * k / 5); }
      await page.mouse.up(); await page.waitForTimeout(900);
      return page.evaluate(() => ({ passes, counter: +st.counter.toFixed(2), p: +car.p.toFixed(2) }));
    }],
  ],
  '167': [
    ['pull a hanging tape loop down to chop, then let go to throw an echo', async (page) => {
      const b = await box(page);
      const g = await page.evaluate(() => ({ x: G.xs[1], y: loops[1].y + 18, dub: G.dubY }));
      await page.mouse.move(b.x + g.x, b.y + g.y); await page.mouse.down();
      for (let k = 1; k <= 10; k++) { await page.mouse.move(b.x + g.x, b.y + g.y + (g.dub - 30 - g.y) * k / 10); await page.waitForTimeout(30); }
      await page.mouse.up(); await page.waitForTimeout(500);
      return page.evaluate(() => ({ chops, throws, pulls }));
    }],
    ['pull a loop past the red dub line and release for a version (drops that cassette out)', async (page) => {
      const b = await box(page);
      const g = await page.evaluate(() => ({ x: G.xs[2], y: loops[2].y + 18, max: G.maxY }));
      await page.mouse.move(b.x + g.x, b.y + g.y); await page.mouse.down();
      for (let k = 1; k <= 10; k++) { await page.mouse.move(b.x + g.x, b.y + g.y + (g.max - 10 - g.y) * k / 10); await page.waitForTimeout(25); }
      await page.mouse.up(); await page.waitForTimeout(400);
      return page.evaluate(() => ({ versions, muted: loops.map((l) => l.muted) }));
    }],
  ],
  '162': [
    ['drag the illuminated loupe across the 35mm film strip to audition and micro-stutter voice-memo frames', async (page) => {
      const b = await box(page);
      const g = await page.evaluate(() => ({ x0: G.stripX + G.frameW * 1.2, y: G.stripY + G.stripH * 0.5, x1: G.stripX + G.frameW * 8.5 }));
      const before = await page.evaluate(() => auditions);
      await page.mouse.move(b.x + g.x0, b.y + g.y); await page.mouse.down();
      for (let k = 1; k <= 10; k++) { await page.mouse.move(b.x + g.x0 + (g.x1 - g.x0) * k / 10, b.y + g.y); await page.waitForTimeout(24); }
      await page.mouse.up(); await page.waitForTimeout(400);
      return page.evaluate((before) => ({ auditions: auditions - before, frame: loupe.frame }), before);
    }],
    ['press M to mark the frame, then pull the film-advance lever to open the wide-stereo drop', async (page) => {
      const b = await box(page);
      await page.keyboard.press('m'); await page.waitForTimeout(200);
      const lb = await page.evaluate(() => ({ x: G.leverBox.x + G.leverBox.w * 0.5, y: G.leverBox.y + G.leverBox.h * 0.5 }));
      await page.mouse.click(b.x + lb.x, b.y + lb.y); await page.waitForTimeout(550);
      return page.evaluate(() => ({ dropState, cranks, markedCount: marked.filter(Boolean).length }));
    }],
  ],
  '163': [
    ['drag an overhead Delft spout and counterweight bead, then click an upper basin to tip and cascade water', async (page) => {
      const b = await box(page);
      const g = await page.evaluate(() => ({ sx: G.spoutPos[0].x, sy: G.spoutPos[0].y, bx: G.basinPos[0].x, by: G.basinPos[0].y, beadX: G.basinPos[0].beadX, beadY: G.basinPos[0].beadY }));
      await page.mouse.move(b.x + g.sx, b.y + g.sy); await page.mouse.down();
      await page.mouse.move(b.x + g.sx + 48, b.y + g.sy, { steps: 6 }); await page.mouse.up();
      await page.mouse.move(b.x + g.beadX, b.y + g.beadY); await page.mouse.down();
      await page.mouse.move(b.x + g.beadX - 18, b.y + g.beadY, { steps: 5 }); await page.mouse.up();
      await page.mouse.click(b.x + g.bx, b.y + g.by); await page.waitForTimeout(450);
      return page.evaluate(() => ({ tipsTotal, spout0x: +spouts[0].x.toFixed(2), weight0: +basins[0].weight.toFixed(2) }));
    }],
    ['click an oblique tending card on the Delft sill to nudge the water garden', async (page) => {
      const b = await box(page);
      const c = await page.evaluate(() => ({ x: G.cards[3].x + G.cards[3].w * 0.5, y: G.cards[3].y + G.cards[3].h * 0.5 }));
      await page.mouse.click(b.x + c.x, b.y + c.y); await page.waitForTimeout(550);
      return page.evaluate(() => ({ cardDraws, tipsTotal }));
    }],
  ],
  '164': [
    ['pull the pleated Victorian bellows outward for Call, then push inward for Choir Response', async (page) => {
      const b = await box(page);
      const g = await page.evaluate(() => ({ cx: G.cx, cy: G.cy }));
      await page.mouse.move(b.x + g.cx - 40, b.y + g.cy); await page.mouse.down();
      for (let k = 1; k <= 8; k++) { await page.mouse.move(b.x + g.cx - 40 + k * 24, b.y + g.cy - k * 3); await page.waitForTimeout(25); }
      for (let k = 1; k <= 8; k++) { await page.mouse.move(b.x + g.cx + 152 - k * 24, b.y + g.cy - 24 + k * 5); await page.waitForTimeout(25); }
      await page.mouse.up(); await page.waitForTimeout(450);
      return page.evaluate(() => ({ callsPlayed, responsesPlayed, tilt: +bellows.tilt.toFixed(2) }));
    }],
    ['click the INVERT brass register tab and pump with Right/Left arrow keys', async (page) => {
      const b = await box(page);
      const tb = await page.evaluate(() => ({ x: G.tabs[1].x + G.tabs[1].w * 0.5, y: G.tabs[1].y + G.tabs[1].h * 0.5 }));
      await page.mouse.click(b.x + tb.x, b.y + tb.y); await page.waitForTimeout(220);
      await page.keyboard.press('ArrowRight'); await page.waitForTimeout(220);
      await page.keyboard.press('ArrowLeft'); await page.waitForTimeout(350);
      return page.evaluate(() => ({ mode: st.mode, callsPlayed, responsesPlayed }));
    }],
  ],
  '165': [
    ['click inside the dark-field agar dish to drop oat-flake pellets and trigger nutrient pulses', async (page) => {
      const b = await box(page);
      const g = await page.evaluate(() => ({ cx: G.cx, cy: G.cy, r: G.dishR }));
      const before = await page.evaluate(() => pellets.length);
      await page.mouse.click(b.x + g.cx - g.r * 0.35, b.y + g.cy - g.r * 0.12); await page.waitForTimeout(250);
      await page.mouse.click(b.x + g.cx + g.r * 0.28, b.y + g.cy + g.r * 0.18); await page.waitForTimeout(550);
      return page.evaluate((before) => ({ added: pellets.length - before, veins: veins.length, arrivals }), before);
    }],
    ['switch to Salt Barrier mode (B) and paint a repellent salt wall across the agar', async (page) => {
      const b = await box(page);
      const g = await page.evaluate(() => ({ cx: G.cx, cy: G.cy, r: G.dishR }));
      await page.keyboard.press('b'); await page.waitForTimeout(120);
      await page.mouse.move(b.x + g.cx - 30, b.y + g.cy - g.r * 0.4); await page.mouse.down();
      for (let k = 1; k <= 8; k++) { await page.mouse.move(b.x + g.cx - 30 + k * 8, b.y + g.cy - g.r * 0.4 + k * 24); await page.waitForTimeout(28); }
      await page.mouse.up(); await page.waitForTimeout(450);
      return page.evaluate(() => ({ mode, barriers: barriers.length, arrivals }));
    }],
  ],
  '166': [
    ['tug across the dyed Supports/Surfaces canvas spring-mesh to ripple tension waves and sound pigment zones', async (page) => {
      const b = await box(page);
      const g = await page.evaluate(() => ({ x0: G.frame.x + G.frame.w * 0.25, y0: G.frame.y + G.frame.h * 0.45, x1: G.frame.x + G.frame.w * 0.72, y1: G.frame.y + G.frame.h * 0.62 }));
      await page.mouse.move(b.x + g.x0, b.y + g.y0); await page.mouse.down();
      for (let k = 1; k <= 8; k++) { await page.mouse.move(b.x + g.x0 + (g.x1 - g.x0) * k / 8, b.y + g.y0 + (g.y1 - g.y0) * k / 8); await page.waitForTimeout(28); }
      await page.mouse.up(); await page.waitForTimeout(450);
      return page.evaluate(() => ({ tugs, avgTension: +avgTension.toFixed(2) }));
    }],
    ['press U to unpin a brass corner pin so the canvas sags deeper, then drag another pin to pleat', async (page) => {
      const b = await box(page);
      await page.keyboard.press('u'); await page.waitForTimeout(300);
      const p = await page.evaluate(() => ({ x: pins[2].x, y: pins[2].y }));
      await page.mouse.move(b.x + p.x, b.y + p.y); await page.mouse.down();
      await page.mouse.move(b.x + p.x - 45, b.y + p.y + 30, { steps: 6 }); await page.mouse.up();
      await page.waitForTimeout(450);
      return page.evaluate(() => ({ pinToggles, pinnedCount: pins.filter(x => x.active).length, tugs }));
    }],
  ],
  '157': [
    ['click and drag across the Edmondson railway ticket strips to punch rhythmic gate holes', async (page) => {
      const b = await box(page);
      const g = await page.evaluate(() => ({ x0: G.gridX + G.cellW * 1.5, y0: G.gridY + G.rowH * 0.5, x1: G.gridX + G.cellW * 6.5, y1: G.gridY + G.rowH * 2.5 }));
      const before = await page.evaluate(() => punchesTotal);
      await page.mouse.move(b.x + g.x0, b.y + g.y0); await page.mouse.down();
      for (let k = 1; k <= 8; k++) { await page.mouse.move(b.x + g.x0 + (g.x1 - g.x0) * k / 8, b.y + g.y0 + (g.y1 - g.y0) * k / 8); await page.waitForTimeout(20); }
      await page.mouse.up(); await page.waitForTimeout(450);
      return page.evaluate((before) => ({ punched: punchesTotal - before, holes: holes.length, build: +build.toFixed(2) }), before);
    }],
    ['click the Station Barrier stamp to toggle concourse filter to wide drop, then press 2 to punch strip 2', async (page) => {
      const b = await box(page);
      const h0 = await page.evaluate(() => barrier);
      const sb = await page.evaluate(() => ({ x: G.barrierBox.x + G.barrierBox.w / 2, y: G.barrierBox.y + G.barrierBox.h / 2 }));
      await page.mouse.click(b.x + sb.x, b.y + sb.y); await page.waitForTimeout(350);
      await page.keyboard.press('2'); await page.waitForTimeout(450);
      return page.evaluate((h0) => ({ barrierBefore: h0, barrierAfter: barrier, punchesTotal, holes: holes.length }), h0);
    }],
  ],
  '158': [
    ['drag across the foggy Victorian glasshouse window to wipe clear streaks and spawn droplets', async (page) => {
      const b = await box(page);
      const g = await page.evaluate(() => ({ x0: G.px + G.pw * 0.2, y0: G.py + G.ph * 0.22, x1: G.px + G.pw * 0.72, y1: G.py + G.ph * 0.65 }));
      await page.mouse.move(b.x + g.x0, b.y + g.y0); await page.mouse.down();
      for (let k = 1; k <= 12; k++) { await page.mouse.move(b.x + g.x0 + (g.x1 - g.x0) * k / 12, b.y + g.y0 + (g.y1 - g.y0) * k / 12); await page.waitForTimeout(20); }
      await page.mouse.up(); await page.waitForTimeout(550);
      return page.evaluate(() => ({ wipes, chimes, drops: drops.length, clearPct: Math.round(clearRatio * 100) }));
    }],
    ['click an oblique prompt card on the mahogany sill and press Space to run PLAY', async (page) => {
      const b = await box(page);
      const c = await page.evaluate(() => ({ x: G.cards[2].x + G.cards[2].w / 2, y: G.cards[2].y + G.cards[2].h / 2 }));
      await page.mouse.click(b.x + c.x, b.y + c.y); await page.waitForTimeout(350);
      await page.keyboard.press('Space'); await page.waitForTimeout(650);
      return page.evaluate(() => ({ chimes, merges, drops: drops.length, playing: MM.playing, mic: mic.on }));
    }],
  ],
  '159': [
    ['pull wool sally 1 downward to ring the treble bell, then drag rope 2 sideways across rope 3 to swap bells', async (page) => {
      const b = await box(page);
      const g = await page.evaluate(() => ({ x0: G.ropeX(0), y0: G.sallyY, x1: G.ropeX(1), x2: G.ropeX(2) }));
      await page.mouse.move(b.x + g.x0, b.y + g.y0); await page.mouse.down();
      for (let k = 1; k <= 6; k++) { await page.mouse.move(b.x + g.x0, b.y + g.y0 + k * 14); await page.waitForTimeout(18); }
      await page.mouse.up(); await page.waitForTimeout(300);
      await page.mouse.move(b.x + g.x1, b.y + g.y0); await page.mouse.down();
      for (let k = 1; k <= 8; k++) { await page.mouse.move(b.x + g.x1 + (g.x2 - g.x1) * k / 8, b.y + g.y0); await page.waitForTimeout(18); }
      await page.mouse.up(); await page.waitForTimeout(450);
      return page.evaluate(() => ({ pullsTotal, swapsTotal, order: order.map((x) => x + 1), rows: history.length }));
    }],
    ['press keys 3 and 5 to pull ropes from keyboard and press B to call a Bob', async (page) => {
      await page.keyboard.press('3'); await page.waitForTimeout(220);
      await page.keyboard.press('5'); await page.waitForTimeout(220);
      await page.keyboard.press('b'); await page.waitForTimeout(350);
      return page.evaluate(() => ({ pullsTotal, swapsTotal, order: order.map((x) => x + 1) }));
    }],
  ],
  '160': [
    ['drag the outer brass ring of the glass prism to rotate the rainbow across the seven photocells', async (page) => {
      const b = await box(page);
      const g = await page.evaluate(() => ({ cx: G.px, cy: G.py, r: prism.r * 1.05 }));
      await page.mouse.move(b.x + g.cx + g.r, b.y + g.cy); await page.mouse.down();
      for (let k = 1; k <= 12; k++) { const a = k * 0.14; await page.mouse.move(b.x + g.cx + Math.cos(a) * g.r, b.y + g.cy + Math.sin(a) * g.r); await page.waitForTimeout(20); }
      await page.mouse.up(); await page.waitForTimeout(450);
      return page.evaluate(() => ({ rotations, triggers, lit: litBands.filter((x) => x.active).length }));
    }],
    ['press Right arrow twice to sweep the prism angle and press 4 to audition Emerald band', async (page) => {
      await page.keyboard.press('ArrowRight'); await page.waitForTimeout(160);
      await page.keyboard.press('ArrowRight'); await page.waitForTimeout(160);
      await page.keyboard.press('4'); await page.waitForTimeout(350);
      return page.evaluate(() => ({ rotations, triggers, lit: litBands.filter((x) => x.active).length }));
    }],
  ],
  '161': [
    ['drag a Steel Plate from the floor tray onto the balance plinth and nudge a stacked block', async (page) => {
      const b = await box(page);
      const g = await page.evaluate(() => ({ tx: G.trayItems[1].x + G.trayItems[1].w / 2, ty: G.trayItems[1].y + G.trayItems[1].h / 2, px: G.w * 0.5 + 14, py: stackTopY() - 16 }));
      await page.mouse.move(b.x + g.tx, b.y + g.ty); await page.mouse.down();
      for (let k = 1; k <= 10; k++) { await page.mouse.move(b.x + g.tx + (g.px - g.tx) * k / 10, b.y + g.ty + (g.py - g.ty) * k / 10); await page.waitForTimeout(20); }
      await page.mouse.up(); await page.waitForTimeout(450);
      return page.evaluate(() => ({ placedTotal, stackLen: stack.length, stress: +stress.toFixed(2), collapses }));
    }],
    ['press keys 1 and 4 to stack River Stone and Glass Pane from keyboard', async (page) => {
      await page.keyboard.press('1'); await page.waitForTimeout(250);
      await page.keyboard.press('4'); await page.waitForTimeout(400);
      return page.evaluate(() => ({ placedTotal, stackLen: stack.length, collapses }));
    }],
  ],
  '152': [
    ['drag finger hole 7 clockwise around the rotary dial toward the stop and release so it springs back', async (page) => {
      const b = await box(page);
      const g = await page.evaluate(() => { const [hx, hy] = G.holePos(7, 0); return { cx: G.dialCx, cy: G.dialCy, r: G.holeOrbit, a0: Math.atan2(hy - G.dialCy, hx - G.dialCx), hx, hy }; });
      await page.mouse.move(b.x + g.hx, b.y + g.hy); await page.mouse.down();
      for (let k = 1; k <= 10; k++) { const a = g.a0 + k * 0.22; await page.mouse.move(b.x + g.cx + Math.cos(a) * g.r, b.y + g.cy + Math.sin(a) * g.r); await page.waitForTimeout(16); }
      await page.mouse.up(); await page.waitForTimeout(900);
      return page.evaluate(() => ({ pulsesFired, lastDigit: dial.lastDigit, dialledStr, build: +build.toFixed(2) }));
    }],
    ['click the handset on the cradle to toggle hook state, then press digit 5 to dial from keyboard', async (page) => {
      const b = await box(page);
      const h0 = await page.evaluate(() => hook);
      const hs = await page.evaluate(() => ({ x: G.handsetBox.x + G.handsetBox.w / 2, y: G.handsetBox.y + G.handsetBox.h / 2 }));
      await page.mouse.click(b.x + hs.x, b.y + hs.y); await page.waitForTimeout(350);
      await page.keyboard.press('5'); await page.waitForTimeout(700);
      return page.evaluate((h0) => ({ hookBefore: h0, hookAfter: hook, pulsesFired, lastDigit: dial.lastDigit, dialledStr }), h0);
    }],
  ],
  '153': [
    ['click a candle wax body to push a brass pin in, then drag across wicks to light candles', async (page) => {
      const b = await box(page);
      const p0 = await page.evaluate(() => pinCount);
      const g = await page.evaluate(() => ({
        waxX: G.candles[1].cx, waxY: G.candles[1].yBot - G.candles[1].maxH * 0.45,
        w0x: G.candles[0].cx, w0y: G.candles[0].wickY, w3x: G.candles[3].cx, w3y: G.candles[3].wickY
      }));
      await page.mouse.click(b.x + g.waxX, b.y + g.waxY); await page.waitForTimeout(300);
      await page.mouse.move(b.x + g.w0x, b.y + g.w0y); await page.mouse.down();
      for (let k = 1; k <= 10; k++) { await page.mouse.move(b.x + g.w0x + (g.w3x - g.w0x) * k / 10, b.y + g.w0y + (g.w3y - g.w0y) * k / 10); await page.waitForTimeout(18); }
      await page.mouse.up(); await page.waitForTimeout(450);
      return page.evaluate((p0) => ({ pinsAdded: pinCount - p0, pinCount, litCount: candles.filter((c) => c.lit).length }), p0);
    }],
    ['click an oblique prompt card along the bottom margin and press Space to run PLAY', async (page) => {
      const b = await box(page);
      const c = await page.evaluate(() => ({ x: G.cards[0].x + G.cards[0].w / 2, y: G.cards[0].y + G.cards[0].h / 2, title: promptCards[0].title }));
      await page.mouse.click(b.x + c.x, b.y + c.y); await page.waitForTimeout(300);
      await page.keyboard.press('Space'); await page.waitForTimeout(700);
      return page.evaluate((title) => ({ cardApplied: title, cardFlash: +(promptCards[0].flash).toFixed(2), playing: MM.playing, falling: falling.length }), c.title);
    }],
  ],
  '154': [
    ['drag the central brass drive wheel crank handle in a circular arc with PLAY stopped', async (page) => {
      const b = await box(page);
      const g = await page.evaluate(() => ({ cx: G.cx, cy: G.cy, r: G.crankR, a0: Math.atan2(G.crankY - G.cy, G.crankX - G.cx), x0: G.crankX, y0: G.crankY }));
      await page.mouse.move(b.x + g.x0, b.y + g.y0); await page.mouse.down();
      for (let k = 1; k <= 16; k++) { const a = g.a0 + k * 0.24; await page.mouse.move(b.x + g.cx + Math.cos(a) * g.r, b.y + g.cy + Math.sin(a) * g.r); await page.waitForTimeout(20); }
      await page.mouse.up(); await page.waitForTimeout(600);
      return page.evaluate(() => ({ cranks, toothHits, playing: MM.playing }));
    }],
    ['click a gear SHIFT clutch jewel for live metric modulation and drag an outer gear to mesh/unmesh', async (page) => {
      const b = await box(page);
      const g = await page.evaluate(() => { const g0 = gears[0], g2 = gears[2]; return { sx: g0.shiftX, sy: g0.shiftY, gx: g2.x, gy: g2.y, px: g2.meshed ? g2.parkX : g2.meshX, py: g2.meshed ? g2.parkY : g2.meshY }; });
      await page.mouse.click(b.x + g.sx, b.y + g.sy); await page.waitForTimeout(350);
      await page.mouse.move(b.x + g.gx, b.y + g.gy); await page.mouse.down();
      for (let k = 1; k <= 8; k++) { await page.mouse.move(b.x + g.gx + (g.px - g.gx) * k / 8, b.y + g.gy + (g.py - g.gy) * k / 8); await page.waitForTimeout(18); }
      await page.mouse.up(); await page.waitForTimeout(450);
      return page.evaluate(() => ({ shifts, meshes, bpm: +MM.bpm.toFixed(1), refTeeth }));
    }],
  ],
  '155': [
    ['grab a tectonic plate and shove/drag it into its neighbour until the fault slips', async (page) => {
      const b = await box(page);
      const g = await page.evaluate(() => ({ x0: plates[0].cx, y0: plates[0].cy, x1: G.cx + 95, y1: G.cy + 40 }));
      await page.mouse.move(b.x + g.x0, b.y + g.y0); await page.mouse.down();
      for (let k = 1; k <= 14; k++) { await page.mouse.move(b.x + g.x0 + (g.x1 - g.x0) * k / 14, b.y + g.y0 + (g.y1 - g.y0) * k / 14); await page.waitForTimeout(20); }
      await page.mouse.up(); await page.waitForTimeout(650);
      return page.evaluate(() => ({ quakes, creaks, pendingAfter: pendingAfter.length, aftershocksFired }));
    }],
    ['click a fault seam badge to toggle Locked/Creep and press ArrowRight to shove a plate from keyboard', async (page) => {
      const b = await box(page);
      const f0 = await page.evaluate(() => ({ x: faults[0].mx, y: faults[0].my, locked: faults[0].locked }));
      await page.mouse.click(b.x + f0.x, b.y + f0.y); await page.waitForTimeout(300);
      await page.keyboard.press('ArrowRight'); await page.waitForTimeout(600);
      return page.evaluate((wasLocked) => ({ lockedBefore: wasLocked, lockedAfter: faults[0].locked, toggles, quakes, creaks }), f0.locked);
    }],
  ],
  '156': [
    ['click a stamp on the rack, click an ink pad to re-ink, and press/drag on the customs card to stamp an impression', async (page) => {
      const b = await box(page);
      const n0 = await page.evaluate(() => impressions.length);
      const g = await page.evaluate(() => ({
        sx: G.stampsRects[1].x + G.stampsRects[1].w / 2, sy: G.stampsRects[1].y + G.stampsRects[1].h / 2,
        px: G.vermRect.x + G.vermRect.w / 2, py: G.vermRect.y + G.vermRect.h / 2,
        cx: G.gridX + G.gridW * 0.42, cy: G.gridY + G.gridH * 0.38
      }));
      await page.mouse.click(b.x + g.sx, b.y + g.sy); await page.waitForTimeout(200);
      await page.mouse.click(b.x + g.px, b.y + g.py); await page.waitForTimeout(200);
      await page.mouse.move(b.x + g.cx, b.y + g.cy); await page.mouse.down();
      await page.mouse.move(b.x + g.cx + 28, b.y + g.cy + 4, { steps: 6 }); await page.mouse.up();
      await page.waitForTimeout(500);
      return page.evaluate((n0) => ({ added: impressions.length - n0, impressions: impressions.length, selStamp, inkCol }), n0);
    }],
    ['click FORWARD to post the card to the next city and press C to run the cancellation sweep', async (page) => {
      const b = await box(page);
      const c0 = await page.evaluate(() => cityIdx);
      const f = await page.evaluate(() => ({ x: G.fwdBtn.x + G.fwdBtn.w / 2, y: G.fwdBtn.y + G.fwdBtn.h / 2 }));
      await page.mouse.click(b.x + f.x, b.y + f.y); await page.waitForTimeout(450);
      await page.keyboard.press('c'); await page.waitForTimeout(700);
      return page.evaluate((c0) => ({ cityBefore: c0, cityAfter: cityIdx, postmarks: postmarks.length, impressions: impressions.length }), c0);
    }],
  ],
  '147': [
    ['drag the memo list up and flick it (release while moving)', async (page) => { const b = await box(page); const g = await page.evaluate(() => ({ x: G.lx + G.lw / 2, y: G.ly + 160 }));
      await page.mouse.move(b.x + g.x, b.y + g.y); await page.mouse.down(); for (let k = 1; k <= 8; k++) { await page.mouse.move(b.x + g.x, b.y + g.y - k * 40); await page.waitForTimeout(12); } await page.mouse.up(); await page.waitForTimeout(900);
      return page.evaluate(() => ({ crossed, build: +build.toFixed(2), vel: Math.round(vel), phase })); }],
    ['scroll hard with the mouse wheel to fill the build meter, then catch the moving list (catch mark set to 25%)', async (page) => { const b = await box(page); await page.evaluate(() => MMX.setParam('catchMin', 0.25)); const g = await page.evaluate(() => ({ x: G.lx + G.lw / 2, y: G.ly }));
      await page.mouse.move(b.x + g.x, b.y + g.y); for (let k = 0; k < 40; k++) { await page.mouse.wheel(0, 500); await page.waitForTimeout(40); } const bl = await page.evaluate(() => build); await page.mouse.down(); await page.mouse.up(); await page.waitForTimeout(500);
      return page.evaluate((bl) => ({ buildBeforeCatch: +bl.toFixed(2), catches, drops, phase, hook: hookCard >= 0 ? cards[hookCard].place : null, playing: MM.playing }), bl); }],
  ],
  '148': [
    ['swipe across a branch like shears to prune it', async (page) => { const b = await box(page); const seg = await page.evaluate(() => { layout(); const n = all().find((x) => x.depth === 2); const c = copies()[0]; const A = toScreen(n.x0, n.y0, c), B = toScreen(n.x1, n.y1, c); const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2, dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy); return { x0: mx - dy / L * 40, y0: my + dx / L * 40, x1: mx + dy / L * 40, y1: my - dx / L * 40 }; });
      await page.mouse.move(b.x + seg.x0, b.y + seg.y0); await page.mouse.down(); for (let k = 1; k <= 10; k++) { await page.mouse.move(b.x + seg.x0 + (seg.x1 - seg.x0) * k / 10, b.y + seg.y0 + (seg.y1 - seg.y0) * k / 10); await page.waitForTimeout(15); } await page.mouse.up(); await page.waitForTimeout(600);
      return page.evaluate(() => ({ snips, cuts, segments: all().length })); }],
    ['tap a branch to hear it, then tap the soil to water the plant', async (page) => { const b = await box(page); const p = await page.evaluate(() => { layout(); const n = all().find((x) => x.depth === 1); const c = copies()[0]; const A = toScreen(n.x0, n.y0, c), B = toScreen(n.x1, n.y1, c); const s = toScreen(0, base().y, c); return { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2, sx: s.x + 60, sy: s.y + 6 }; });
      const g0 = await page.evaluate(() => gen); await page.mouse.click(b.x + p.x, b.y + p.y); await page.waitForTimeout(400); await page.mouse.click(b.x + p.sx, b.y + p.sy); await page.waitForTimeout(600);
      return page.evaluate((g0) => ({ taps, waters, genBefore: g0, genAfter: gen, segments: all().length }), g0); }],
  ],
  '149': [
    ['click into the light, then sweep the pointer across all the beams (no button held)', async (page) => { const b = await box(page); const g = await page.evaluate(() => ({ x0: G.x0 - 10, x1: G.x1 + 10, y: (G.top + G.floor) / 2, bx: beamX(3) }));
      await page.mouse.click(b.x + g.bx, b.y + g.y); await page.waitForTimeout(200); await page.mouse.move(b.x + g.x0, b.y + g.y); for (let k = 1; k <= 24; k++) { await page.mouse.move(b.x + g.x0 + (g.x1 - g.x0) * k / 24, b.y + g.y); await page.waitForTimeout(16); }
      for (let k = 23; k >= 0; k--) { await page.mouse.move(b.x + g.x0 + (g.x1 - g.x0) * k / 24, b.y + g.y); await page.waitForTimeout(16); } await page.waitForTimeout(300);
      return page.evaluate(() => ({ breaks, holds, meets, type: st.type })); }],
    ['press K, write a chant by clicking beams, press K, then O for composite organum and the arrow keys', async (page) => { const b = await box(page); await page.keyboard.press('k'); const xs = await page.evaluate(() => [3, 4, 5, 4, 3].map((k) => [beamX(k), (G.top + G.floor) / 2]));
      for (const [x, y] of xs) { await page.mouse.click(b.x + x, b.y + y); await page.waitForTimeout(120); } await page.keyboard.press('k'); await page.keyboard.press('o'); await page.keyboard.press('ArrowRight'); await page.waitForTimeout(150); await page.keyboard.press('ArrowLeft');
      return page.evaluate(() => ({ chant: chant.slice(), type: st.type, breaks })); }],
  ],
  '150': [
    ['drag the fire left, right and nearer (pointer fallback; the camera cannot be granted headless)', async (page) => { const b = await box(page); const L = await page.evaluate(() => lampPx());
      await page.mouse.move(b.x + L.x, b.y + L.y); await page.mouse.down(); for (let k = 1; k <= 12; k++) { await page.mouse.move(b.x + L.x - k * 25, b.y + L.y); await page.waitForTimeout(20); } for (let k = 1; k <= 20; k++) { await page.mouse.move(b.x + L.x - 300 + k * 35, b.y + L.y - k * 4); await page.waitForTimeout(20); } await page.mouse.up(); await page.waitForTimeout(300);
      return page.evaluate(() => ({ dragPlays, plays, lamp: { x: +lamp.x.toFixed(2), y: +lamp.y.toFixed(2) }, rows: shadows.map((s) => s.row) })); }],
    ['press T to turn round, then click a shadow on the wall', async (page) => { const b = await box(page); await page.keyboard.press('t'); await page.waitForTimeout(500); await page.keyboard.press('t'); const p = await page.evaluate(() => { const s = shadows.find((x) => x.on); return { x: s.sx, y: s.base - s.size * 0.8 }; });
      await page.mouse.click(b.x + p.x, b.y + p.y); await page.waitForTimeout(300); return page.evaluate(() => ({ turns, plays, turned: st.turned, camera: !!cam })); }],
  ],
  '151': [
    ['press and hold on the board to the right, then low down (pointer fallback for the tilt sensor)', async (page) => { const b = await box(page); const g = await page.evaluate(() => ({ x: G.bx + G.bw * 0.95, y: G.by + G.bh * 0.5, y2: G.by + G.bh * 0.97, x2: G.bx + G.bw * 0.5 }));
      await page.mouse.move(b.x + g.x, b.y + g.y); await page.mouse.down(); await page.waitForTimeout(900); await page.mouse.move(b.x + g.x2, b.y + g.y2, { steps: 5 }); await page.waitForTimeout(900); await page.mouse.move(b.x + g.x2 - 300, b.y + g.y, { steps: 5 }); await page.waitForTimeout(700); await page.mouse.up();
      return page.evaluate(() => ({ hits, lampHits, doors, tilt: { x: +tilt.x.toFixed(2), y: +tilt.y.toFixed(2) } })); }],
    ['green Fastext button adds a marble, then the arrow keys tilt the board', async (page) => { const b = await box(page); const p = await page.evaluate(() => ({ x: G.W * 0.375, y: G.ch * 24.5 })); await page.mouse.click(b.x + p.x, b.y + p.y);
      for (const k of ['ArrowLeft', 'ArrowLeft', 'ArrowUp', 'ArrowUp', 'ArrowRight', 'ArrowRight', 'ArrowDown', 'ArrowDown']) { await page.keyboard.press(k); await page.waitForTimeout(180); }
      return page.evaluate(() => ({ marbles: balls.length, hits, tilt: { x: +tilt.x.toFixed(2), y: +tilt.y.toFixed(2) } })); }],
  ],
  '146': [
    ['drag capsule 1 from the tray onto a socket on the spine', async (page) => { const b = await box(page); const tr = await page.evaluate(() => trayRect(0)); const sk = await page.evaluate(() => sockPos(1, 1.1));
      await page.mouse.move(b.x + tr.x + tr.w / 2, b.y + tr.y + tr.h / 2); await page.mouse.down(); for (let k = 1; k <= 16; k++) { await page.mouse.move(b.x + tr.x + tr.w / 2 + (sk.x - tr.x - tr.w / 2) * k / 16, b.y + tr.y + tr.h / 2 + (sk.y - tr.y - tr.h / 2) * k / 16); await page.waitForTimeout(16); } await page.mouse.up(); await page.waitForTimeout(1200);
      return page.evaluate(() => ({ plugs, sockOfCapsule1: caps[0].sock, voice: !!caps[0].voice })); }],
    ['plug capsules 2 and 4 with the number keys, then drag capsule 2 off the spine to unplug it', async (page) => { const b = await box(page); await page.keyboard.press('2'); await page.keyboard.press('4'); await page.waitForTimeout(600);
      const p = await page.evaluate(() => { const s = caps[1].sock; const q = sockPos(s, 1.1); return [q.x, q.y, sockSide(s)]; });
      await page.mouse.move(b.x + p[0], b.y + p[1]); await page.mouse.down(); for (let k = 1; k <= 10; k++) { await page.mouse.move(b.x + p[0] + p[2] * 16 * k, b.y + p[1] + 6 * k); await page.waitForTimeout(16); } await page.mouse.up(); await page.waitForTimeout(1200);
      return page.evaluate(() => ({ plugs, unplugs, sockets: caps.map((c) => c.sock) })); }],
  ],
  '145': [
    ['press on the spiral and trace outward along it', async (page) => { const b = await box(page); const pts = await page.evaluate(() => { const out = []; for (let k = 0; k <= 40; k++) { const th = theta + k * 0.12; const p = pt(th); out.push([p.x, p.y]); } return out; });
      await page.mouse.move(b.x + pts[0][0], b.y + pts[0][1]); await page.mouse.down(); for (const [x, y] of pts.slice(1)) { await page.mouse.move(b.x + x, b.y + y); await page.waitForTimeout(14); } await page.mouse.up(); await page.waitForTimeout(300);
      return page.evaluate(() => ({ chambersPlayed, out: outN, in: inN, zoom: +zoom.toFixed(2) })); }],
    ['trace inward with the arrow keys, then zoom into the centre with + and trace again', async (page) => { for (let k = 0; k < 5; k++) { await page.keyboard.press('ArrowLeft'); await page.waitForTimeout(60); }
      for (let k = 0; k < 4; k++) { await page.keyboard.press('+'); await page.waitForTimeout(40); }
      for (let k = 0; k < 5; k++) { await page.keyboard.press('ArrowRight'); await page.waitForTimeout(60); }
      return page.evaluate(() => ({ chambersPlayed, out: outN, in: inN, zoom: +zoom.toFixed(2) })); }],
  ],
  '144': [
    ['push a ground domino along the ring', async (page) => { const b = await box(page); const p = await page.evaluate(() => pos(1, G.Ro)); const tg = await page.evaluate(() => tangent(1));
      await page.mouse.move(b.x + p.x, b.y + p.y); await page.mouse.down(); for (let k = 1; k <= 8; k++) { await page.mouse.move(b.x + p.x + tg.x * 8 * k, b.y + p.y + tg.y * 8 * k); await page.waitForTimeout(15); } await page.mouse.up(); await page.waitForTimeout(1500);
      return page.evaluate(() => ({ fallen, variationNotes: varPlays, wave: !!wave })); }],
    ['PLAY keeps the pusher going round; click a domino and press Up to change its degree', async (page) => { const b = await box(page); const p = await page.evaluate(() => pos(3, G.Ro)); await page.mouse.click(b.x + p.x, b.y + p.y); const g0 = await page.evaluate(() => ground[sel]); await page.keyboard.press('ArrowUp');
      await page.keyboard.press('Space'); await page.waitForTimeout(3000);
      return page.evaluate((g0) => ({ selected: sel, degreeBefore: g0, degreeAfter: ground[sel], fallen, repetition: rep, playing: MM.playing }), g0); }],
  ],
  '143': [
    ['move the pointer across the strings like a gust (pointer fallback for the microphone)', async (page) => { const b = await box(page); const s = await page.evaluate(() => ({ x0: G.x0, x1: G.x1, ys: G.ys })); const x = (s.x0 + s.x1) / 2;
      await page.mouse.move(b.x + x, b.y + s.ys[0] - 50); for (let k = 1; k <= 30; k++) { await page.mouse.move(b.x + x + Math.sin(k * 0.7) * 40, b.y + s.ys[0] - 50 + k * ((s.ys[s.ys.length - 1] - s.ys[0] + 100) / 30)); await page.waitForTimeout(12); }
      return page.evaluate(() => ({ plays, harmonics: harmHist })); }],
    ['a slow pass, then prompt card 2 and PLAY for the autonomous breeze', async (page) => { const b = await box(page); const s = await page.evaluate(() => ({ x0: G.x0, x1: G.x1, ys: G.ys }));
      for (let k = 0; k <= 24; k++) { await page.mouse.move(b.x + s.x0 + 20 + k * (s.x1 - s.x0 - 40) / 24, b.y + s.ys[2] - 20 + k * 1.8); await page.waitForTimeout(60); }
      const c = await page.evaluate(() => cardRects[1]); await page.mouse.click(b.x + c.x + c.w / 2, b.y + c.y + c.h / 2); await page.keyboard.press('Space'); await page.waitForTimeout(2500);
      return page.evaluate(() => ({ plays, card: st.card, breeze: st.breeze, playing: MM.playing, mic })); }],
  ],
  '142': [
    ['press on the ball and flick it across the room', async (page) => { const b = await box(page); const s = await page.evaluate(() => ({ x: G.hx, y: G.hy }));
      await page.mouse.move(b.x + s.x, b.y + s.y); await page.mouse.down(); for (let k = 1; k <= 6; k++) await page.mouse.move(b.x + s.x + 150 * k / 6, b.y + s.y - 300 * k / 6); await page.mouse.up(); await page.waitForTimeout(600);
      return page.evaluate(() => ({ throws, bounces: balls.map((b) => b.nb), echoes, walls: balls[0].hits.map((h) => h.wall + ':' + h.ch), times: balls[0].pts.filter((p) => p.wall).map((p) => +p.tau.toFixed(3)) })); }],
    ['aim with the arrow keys and throw with Enter, then P pulls the dry phrase away', async (page) => { await page.keyboard.press('ArrowLeft'); await page.keyboard.press('ArrowLeft'); await page.keyboard.press('Enter'); await page.waitForTimeout(500); await page.keyboard.press('p'); await page.waitForTimeout(800);
      return page.evaluate(() => ({ throws, echoes, pull: st.pull, build: +build.toFixed(2) })); }],
  ],
  '141': [
    ['drag the faceted solid to spin it (trackball)', async (page) => { const b = await box(page); const c = await page.evaluate(() => ({ cx: G.cx, cy: G.cy }));
      await page.mouse.move(b.x + c.cx, b.y + c.cy); await page.mouse.down(); for (let k = 1; k <= 20; k++) { await page.mouse.move(b.x + c.cx + k * 10, b.y + c.cy - k * 4); await page.waitForTimeout(16); } await page.mouse.up(); await page.waitForTimeout(400);
      return page.evaluate(() => ({ viewpointsSounded: plays, facing: views, facets: faces.length })); }],
    ['arrow keys turn and tip the solid', async (page) => { for (const k of ['ArrowRight', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'ArrowDown']) { await page.keyboard.press(k); await page.waitForTimeout(120); }
      return page.evaluate(() => ({ viewpointsSounded: plays, facing: views })); }],
  ],
  '140': [
    ['grab the left oar blade and pull it back and forth (with and against the current)', async (page) => { const b = await box(page); const bl = await page.evaluate(() => blade(0));
      let x = b.x + bl.x + 10, y = b.y + bl.y; await page.mouse.move(x, y); await page.mouse.down();
      for (let k = 0; k < 4; k++) { for (let j = 1; j <= 8; j++) { await page.mouse.move(x, y + (k % 2 ? -1 : 1) * 14 * j); await page.waitForTimeout(15); } y += (k % 2 ? -1 : 1) * 14 * 8; }
      await page.mouse.up(); return page.evaluate(() => ({ withCurrent: withN, againstCurrent: againstN })); }],
    ['row the right oar from the keyboard (2, then Shift+2 against)', async (page) => { await page.keyboard.press('2'); await page.waitForTimeout(300); await page.keyboard.press('Shift+2'); await page.waitForTimeout(300);
      return page.evaluate(() => ({ withCurrent: withN, againstCurrent: againstN })); }],
  ],
  '139': [
    ['drag strand I across its neighbour, slightly upwards (over: an entry)', async (page) => { const b = await box(page);
      const q = await page.evaluate(() => { const y = G.top + 0.85 * (G.bot - G.top); const o = orderAt(yToU(y), false); const p = o.indexOf(0); return { y, x0: strandX(p), x1: strandX(p + 1) }; });
      await page.mouse.move(b.x + q.x0, b.y + q.y); await page.mouse.down(); await page.mouse.move(b.x + (q.x0 + q.x1) / 2 + 12, b.y + q.y - 30, { steps: 10 }); await page.mouse.up();
      return page.evaluate(() => ({ crossings: crossings.length, kinds: annotate().map((e) => e.kind + ':' + e.voice) })); }],
    ['drag a strand across its neighbour, downwards (under: an episode)', async (page) => { const b = await box(page);
      const q = await page.evaluate(() => { const y = G.top + 0.5 * (G.bot - G.top); const o = orderAt(yToU(y), false); const p = o.indexOf(3); const nb = p > 0 ? p - 1 : p + 1; return { y, x0: strandX(p), x1: strandX(nb) }; });
      await page.mouse.move(b.x + q.x0, b.y + q.y); await page.mouse.down(); await page.mouse.move(b.x + (q.x0 + q.x1) / 2 + (q.x1 > q.x0 ? 12 : -12), b.y + q.y + 40, { steps: 10 }); await page.mouse.up();
      return page.evaluate(() => ({ crossings: crossings.length, kinds: annotate().map((e) => e.kind + ':' + e.voice) })); }],
    ['PLAY reads the braid from top to bottom', async (page) => { await page.keyboard.press('Space'); await page.waitForTimeout(1500); return page.evaluate(() => ({ readY: +readY.toFixed(2), fired: fired.size, playing: MM.playing })); }],
  ],
  '138': [
    ['grab the outer ring (the barrel) and twist it', async (page) => { const b = await box(page); const c = await page.evaluate(() => ({ cx: G.cx, cy: G.cy, rr: (G.Ro + G.Rb) / 2 })); const a0 = -Math.PI / 2 + 0.6;
      await page.mouse.move(b.x + c.cx + Math.cos(a0) * c.rr, b.y + c.cy + Math.sin(a0) * c.rr); await page.mouse.down();
      for (let k = 1; k <= 40; k++) { const a = a0 + k * 0.05; await page.mouse.move(b.x + c.cx + Math.cos(a) * c.rr, b.y + c.cy + Math.sin(a) * c.rr); await page.waitForTimeout(25); }
      await page.mouse.up(); return page.evaluate(() => ({ barrel: +B.toFixed(2), grains: plays })); }],
    ['PLAY: the barrel creeps on its own', async (page) => { const b0 = await page.evaluate(() => B); await page.keyboard.press('Space'); await page.waitForTimeout(2500); return page.evaluate((b0) => ({ crept: +(B - b0).toFixed(2), grains: plays }), b0); }],
  ],
  '137': [
    ['grab the stone on the near shore and flick it out across the water', async (page) => { const b = await box(page); const s = await page.evaluate(() => ({ x: G.sx, y: G.sy }));
      await page.mouse.move(b.x + s.x, b.y + s.y); await page.mouse.down(); for (let k = 1; k <= 6; k++) await page.mouse.move(b.x + s.x + 200 * k / 6, b.y + s.y - 340 * k / 6); await page.mouse.up(); await page.waitForTimeout(600);
      return page.evaluate(() => ({ throws, skips: flight ? flight.n : 0, stutters, subdivisions: flight ? flight.subs.map((v) => subLabel(v)) : [] })); }],
    ['click the stone for a gentle skim, then wait for the splash and the drop', async (page) => { const b = await box(page); const s = await page.evaluate(() => ({ x: G.sx, y: G.sy })); await page.mouse.click(b.x + s.x, b.y + s.y);
      await page.waitForTimeout(3500); return page.evaluate(() => ({ throws, sunk: flight && flight.sunk, inDrop, playing: MM.playing })); }],
  ],
  '136': [
    ['grab shape 3 and swing it round its hinge', async (page) => { const b = await box(page); const p = await page.evaluate(() => { const C = chain(), ps = poly(2, C); const cx = ps.reduce((s, q) => s + q[0], 0) / ps.length, cy = ps.reduce((s, q) => s + q[1], 0) / ps.length; return { x: cx, y: cy, hx: C.P[2].x, hy: C.P[2].y }; });
      await page.mouse.move(b.x + p.x, b.y + p.y); await page.mouse.down(); const r = Math.hypot(p.x - p.hx, p.y - p.hy), a0 = Math.atan2(p.y - p.hy, p.x - p.hx);
      for (let k = 0; k <= 20; k++) { const a = a0 + k * 0.06; await page.mouse.move(b.x + p.hx + Math.cos(a) * r, b.y + p.hy + Math.sin(a) * r); await page.waitForTimeout(16); } await page.mouse.up();
      return page.evaluate(() => ({ hinge3: +hinge[2].toFixed(2), notch: notchIx[2], plays })); }],
    ['click shape 1: it flips over', async (page) => { const b = await box(page); const p = await page.evaluate(() => { const ps = poly(0, chain()); return { x: ps.reduce((s, q) => s + q[0], 0) / ps.length, y: ps.reduce((s, q) => s + q[1], 0) / ps.length }; }); await page.mouse.click(b.x + p.x, b.y + p.y); return page.evaluate(() => ({ flipped: flip[0] })); }],
    ['pull the tab: every hinge folds and cascades', async (page) => { const b = await box(page); const t = await page.evaluate(() => ({ x: G.tab.x + 30, y: G.tab.y + 15, tr: G.tab.track })); await page.mouse.move(b.x + t.x, b.y + t.y); await page.mouse.down(); await page.mouse.move(b.x + t.x + t.tr, b.y + t.y, { steps: 12 }); await page.mouse.up();
      return page.evaluate(() => ({ fold: +tabX.toFixed(2), plays })); }],
  ],
  '135': [
    ['press at the bark (top) and saw back and forth', async (page) => { const b = await box(page); const p = await page.evaluate(() => ({ x: G.cx, y: G.cy - barkAt(-Math.PI / 2) * 0.98 }));
      await page.mouse.move(b.x + p.x, b.y + p.y); await page.mouse.down(); for (let k = 0; k < 14; k++) { await page.mouse.move(b.x + p.x + (k % 2 ? -70 : 70), b.y + p.y, { steps: 5 }); await page.waitForTimeout(20); } await page.mouse.up();
      return page.evaluate(() => ({ counted: cut ? cut.years.length : 0, depth: cut ? +(cut.depth / G.Rb).toFixed(2) : 0, strokes, plays })); }],
    ['start a new cut on the right side and saw to the pith', async (page) => { const b = await box(page); const p = await page.evaluate(() => ({ x: G.cx + barkAt(0) * 0.97, y: G.cy }));
      await page.mouse.move(b.x + p.x, b.y + p.y); await page.mouse.down(); for (let k = 0; k < 60; k++) { await page.mouse.move(b.x + p.x, b.y + p.y + (k % 2 ? -90 : 90), { steps: 4 }); } await page.mouse.up();
      return page.evaluate(() => ({ counted: cut.years.length, total: rings.length, pith: cut.depth >= barkAt(cut.a), matches: cut.years.filter((i) => rings[i].match).length })); }],
    ['PLAY reads the counted years as a melody', async (page) => { await page.keyboard.press('Space'); await page.waitForTimeout(1500); return page.evaluate(() => ({ readI, playing: MM.playing })); }],
  ],
  '134': [
    ['hold the button and beat time (down-up strokes)', async (page) => { const b = await box(page); const x = b.x + b.w * 0.2, y = b.y + b.h * 0.55;
      await page.mouse.move(x, y - 80); await page.mouse.down(); for (let k = 0; k < 6; k++) { await page.mouse.move(x, y + 40, { steps: 6 }); await page.mouse.move(x, y - 80, { steps: 6 }); await page.waitForTimeout(260); } await page.mouse.up();
      return page.evaluate(() => ({ beats, tempo: Math.round(60 / period), running, plays, entries })); }],
    ['beat over voice IV to cue it in', async (page) => { const b = await box(page); const x = b.x + b.w * 0.8, y = b.y + b.h * 0.6;
      await page.mouse.move(x, y - 80); await page.mouse.down(); for (let k = 0; k < 4; k++) { await page.mouse.move(x, y + 40, { steps: 6 }); await page.mouse.move(x, y - 80, { steps: 6 }); await page.waitForTimeout(260); } await page.mouse.up();
      return page.evaluate(() => ({ entries, bp: +bp.toFixed(2), cons: cons.all > 0 ? +(cons.ok / cons.all).toFixed(2) : null })); }],
    ['stop beating: the voices hold, then go on at the next beat (keyboard B)', async (page) => { await page.waitForTimeout(2200); const held = await page.evaluate(() => running); await page.keyboard.press('b'); await page.waitForTimeout(300); await page.keyboard.press('b');
      return page.evaluate((held) => ({ heldWhenStopped: !held, runningAgain: running }), held); }],
  ],
  '133': [
    ['grab weight 2, pull it sideways and let go (a swing)', async (page) => { const b = await box(page); const w = await page.evaluate(() => ({ x: wts[1].x, y: wts[1].y }));
      await page.mouse.move(b.x + w.x, b.y + w.y); await page.mouse.down(); await page.mouse.move(b.x + w.x + 120, b.y + w.y - 60, { steps: 12 }); await page.waitForTimeout(200); await page.mouse.up(); await page.waitForTimeout(800);
      return page.evaluate(() => ({ started, tilt: +bars[1].th.toFixed(2), om: +bars[1].om.toFixed(2) })); }],
    ['drag a knot along its bar: the bar settles at a new tilt', async (page) => { const b = await box(page); const k = await page.evaluate(() => ({ x: G.K[3].x, y: G.K[3].y, p: bars[3].p }));
      await page.mouse.move(b.x + k.x, b.y + k.y); await page.mouse.down(); await page.mouse.move(b.x + k.x - 50, b.y + k.y, { steps: 8 }); await page.mouse.up(); await page.waitForTimeout(1200);
      return page.evaluate((p0) => ({ p0: +p0.toFixed(2), p: +bars[3].p.toFixed(2), eq: +eqTilt(3).toFixed(2), tilt: +bars[3].th.toFixed(2) }), k.p); }],
    ['sweep the empty air (mouse fallback for blowing on the microphone)', async (page) => { const b = await box(page); await page.mouse.move(b.x + 60, b.y + 420); await page.mouse.down(); for (let i = 0; i < 12; i++) { await page.mouse.move(b.x + 60 + i * 60, b.y + 420 + (i % 2) * 10); await page.waitForTimeout(16); } await page.mouse.up(); await page.waitForTimeout(1500);
      return page.evaluate(() => ({ wind: +wind.toFixed(2), chimes: plays })); }],
  ],
  '132': [
    ['scratch zig-zags across the voice memo panel', async (page) => { const b = await box(page); const p = await page.evaluate(() => G.P[0]);
      await page.mouse.move(b.x + p.x + 10, b.y + p.y + 10); await page.mouse.down(); for (let k = 0; k <= 40; k++) { const fx = (k % 10) / 10, fy = Math.floor(k / 10) / 4 + 0.1; await page.mouse.move(b.x + p.x + 10 + fx * (p.w - 20), b.y + p.y + fy * p.h); await page.waitForTimeout(20); }
      await page.mouse.up(); return page.evaluate(() => ({ revealed: +rev(0).toFixed(2), grains })); }],
    ['click an uncovered spot: a longer chop', async (page) => { const b = await box(page); const p = await page.evaluate(() => G.P[0]); await page.mouse.click(b.x + p.x + p.w * 0.3, b.y + p.y + p.h * 0.12); return page.evaluate(() => ({ chops: chops.length })); }],
    ['wipe the card (W): the riser, gap and drop', async (page) => { await page.keyboard.press('w'); await page.waitForTimeout(5200); return page.evaluate(() => ({ phase, overall: +overall().toFixed(2), playing: MM.playing })); }],
  ],
  '131': [
    ['stir clockwise inside the pot', async (page) => { const b = await box(page); const g = await page.evaluate(() => ({ x: G.cx, y: G.cy, r: G.r }));
      await page.mouse.move(b.x + g.x + g.r * 0.6, b.y + g.y); await page.mouse.down(); for (let k = 0; k <= 48; k++) { const a = k / 16 * Math.PI * 2; await page.mouse.move(b.x + g.x + Math.cos(a) * g.r * 0.6, b.y + g.y + Math.sin(a) * g.r * 0.6); await page.waitForTimeout(16); }
      await page.mouse.up(); await page.waitForTimeout(600); return page.evaluate(() => ({ om: +om.toFixed(2), plays })); }],
    ['stir anticlockwise (plays backwards)', async (page) => { const b = await box(page); const g = await page.evaluate(() => ({ x: G.cx, y: G.cy, r: G.r }));
      await page.mouse.move(b.x + g.x + g.r * 0.6, b.y + g.y); await page.mouse.down(); for (let k = 0; k <= 48; k++) { const a = -k / 16 * Math.PI * 2; await page.mouse.move(b.x + g.x + Math.cos(a) * g.r * 0.6, b.y + g.y + Math.sin(a) * g.r * 0.6); await page.waitForTimeout(16); }
      await page.mouse.up(); await page.waitForTimeout(300); return page.evaluate(() => ({ om: +om.toFixed(2), plays })); }],
    ['tap the middle: every flavour at once', async (page) => { const b = await box(page); const g = await page.evaluate(() => ({ x: G.cx, y: G.cy })); await page.mouse.click(b.x + g.x, b.y + g.y); await page.waitForTimeout(300); return page.evaluate(() => ({ plays, pot: pot.length })); }],
  ],
  '130': [
    ['dance a waggle run on the comb (drag up-right while wiggling)', async (page) => { const b = await box(page); const g = await page.evaluate(() => ({ x: G.cx, y: G.cy + G.r * 0.3, r: G.r }));
      await page.mouse.move(b.x + g.x, b.y + g.y); await page.mouse.down(); for (let k = 1; k <= 16; k++) { const s = k / 16; await page.mouse.move(b.x + g.x + s * g.r * 0.3 + (k % 2 ? 12 : -12), b.y + g.y - s * g.r * 0.5); await page.waitForTimeout(45); }
      await page.mouse.up(); await page.waitForTimeout(2500); return page.evaluate(() => ({ bees: bees.length, flowers: flowers.length, waggles: last && last.waggles, angle: last && Math.round(last.angle), visits: flowers.reduce((a, f) => a + f.visits, 0) })); }],
    ['a long calm run sends a bee far', async (page) => { const b = await box(page); const g = await page.evaluate(() => ({ x: G.cx, y: G.cy + G.r * 0.3, r: G.r }));
      await page.mouse.move(b.x + g.x, b.y + g.y); await page.mouse.down(); await page.mouse.move(b.x + g.x - g.r * 0.4, b.y + g.y - g.r * 0.2, { steps: 30 }); await page.waitForTimeout(900); await page.mouse.up(); await page.waitForTimeout(2500);
      return page.evaluate(() => ({ flowers: flowers.length, dist: last && +last.dist.toFixed(2), bees: bees.length })); }],
  ],
  '129': [
    ['flick up from the left flipper (a high toss)', async (page) => { const b = await box(page); const g = await page.evaluate(() => ({ x: G.hx[0], y: G.hy, u: G.maxUp }));
      await page.mouse.move(b.x + g.x, b.y + g.y); await page.mouse.down(); await page.mouse.move(b.x + g.x, b.y + g.y - g.u * 0.45, { steps: 6 }); await page.mouse.up(); await page.waitForTimeout(1500);
      return page.evaluate(() => ({ balls: balls.map((x) => x.h).join(','), catches })); }],
    ['flick a low one from the right: three against two', async (page) => { const b = await box(page); const g = await page.evaluate(() => ({ x: G.hx[1], y: G.hy, u: G.maxUp }));
      await page.mouse.move(b.x + g.x, b.y + g.y); await page.mouse.down(); await page.mouse.move(b.x + g.x, b.y + g.y - g.u * 0.25, { steps: 6 }); await page.mouse.up(); await page.waitForTimeout(1500);
      return page.evaluate(() => ({ balls: balls.map((x) => x.h).join(','), catches })); }],
    ['click a ball in the air to snatch it', async (page) => { const b = await box(page); await page.waitForFunction(() => balls.some((x) => pos(x, MM.now)[1] < G.hy - 90), null, { timeout: 4000 }).catch(() => {});
      const p = await page.evaluate(() => { const x = balls.find((x) => pos(x, MM.now)[1] < G.hy - 90) || balls[0]; return pos(x, MM.now + 0.03); }); const n0 = await page.evaluate(() => balls.length); await page.mouse.click(b.x + p[0], b.y + p[1]); await page.waitForTimeout(400);
      return page.evaluate((n0) => ({ before: n0, after: balls.length }), n0); }],
  ],
  '128': [
    ['flick the shuttle across the loom', async (page) => { const b = await box(page); const g = await page.evaluate(() => ({ x0: G.x0, x1: G.x1, y: (G.lane0 + G.lane1) / 2 }));
      await page.mouse.move(b.x + g.x0 - 10, b.y + g.y); await page.mouse.down(); await page.mouse.move(b.x + g.x0 + (g.x1 - g.x0) * 0.6, b.y + g.y, { steps: 8 }); await page.mouse.up(); await page.waitForTimeout(1200);
      return page.evaluate(() => ({ woven, rows: rows.length, last: rows[rows.length - 1].join(''), throwing: shut.throwing })); }],
    ['press a treadle (rule changes), then throw back slowly', async (page) => { const b = await box(page); const t = await page.evaluate(() => ({ x: G.tx + 7 * 30 + 12, y: G.ty + 34 })); await page.mouse.click(b.x + t.x, b.y + t.y);
      const g = await page.evaluate(() => ({ x0: G.x0, x1: G.x1, y: (G.lane0 + G.lane1) / 2 })); await page.mouse.move(b.x + g.x1 + 10, b.y + g.y); await page.mouse.down(); await page.mouse.move(b.x + g.x0 - 20, b.y + g.y, { steps: 40 }); await page.mouse.up(); await page.waitForTimeout(800);
      return page.evaluate(() => ({ rule: st.rule, woven, last: rows[rows.length - 1].join('') })); }],
  ],
  '127': [
    ['sweep the detector over the beach (hover, no button)', async (page) => { const b = await box(page); const g = await page.evaluate(() => ({ x0: G.x0, x1: G.x1, y: (G.b0 + G.b1) / 2 }));
      await page.mouse.move(b.x + g.x0 + 20, b.y + g.y); for (let k = 0; k < 24; k++) { await page.mouse.move(b.x + g.x0 + 20 + (g.x1 - g.x0 - 40) * k / 24, b.y + g.y, { steps: 2 }); await page.waitForTimeout(55); }
      return page.evaluate(() => ({ coil: !!coil, q: +qAt(fracAt(coil.x)).toFixed(2), finds: finds.length })); }],
    ['hold still to dig up a loop (the groove starts)', async (page) => { const b = await box(page); const g = await page.evaluate(() => ({ x: G.x0 + (G.x1 - G.x0) * 0.5, y: (G.b0 + G.b1) / 2 }));
      await page.mouse.move(b.x + g.x, b.y + g.y); await page.mouse.down(); await page.waitForTimeout(800); await page.mouse.up(); await page.waitForTimeout(600);
      return page.evaluate(() => ({ finds: finds.length, score: finds[0] && +finds[0].q.toFixed(2), playing: MM.playing })); }],
    ['dig three more: the build and the drop', async (page) => { const b = await box(page); for (const f of [0.25, 0.65, 0.4]) { const g = await page.evaluate((f) => ({ x: G.x0 + (G.x1 - G.x0) * f, y: (G.b0 + G.b1) / 2 }), f);
      await page.mouse.move(b.x + g.x, b.y + g.y); await page.mouse.down(); await page.waitForTimeout(650); await page.mouse.up(); await page.mouse.move(b.x + g.x + 60, b.y + g.y - 200); }
      await page.waitForTimeout(6500); return page.evaluate(() => ({ finds: finds.length, section })); }],
  ],
  '122': [
    ['pull back and release the slingshot', async (page) => { const g = await page.evaluate(() => ({ rx: G.rx, ry: G.ry, m: G.maxPull })); const b = await box(page);
      await page.mouse.move(b.x + g.rx, b.y + g.ry); await page.mouse.down(); await page.mouse.move(b.x + g.rx - g.m * 0.7, b.y + g.ry + g.m * 0.5, { steps: 12 }); await page.waitForTimeout(400); await page.mouse.up();
      await page.waitForTimeout(1200); return page.evaluate(() => ({ pebbles: peb.length, landed: peb.filter((p) => p.landed).length })); }],
    ['full pull arms the drop', async (page) => { const g = await page.evaluate(() => ({ rx: G.rx, ry: G.ry, m: G.maxPull })); const b = await box(page);
      await page.mouse.move(b.x + g.rx, b.y + g.ry); await page.mouse.down(); await page.mouse.move(b.x + g.rx - g.m * 1.2, b.y + g.ry + g.m * 0.6, { steps: 12 }); await page.waitForTimeout(300); await page.mouse.up();
      await page.waitForTimeout(1500); return page.evaluate(() => ({ playing: MM.playing, section, dropArm })); }],
  ],
  '123': [
    ['grab a bob, pull aside, let go', async (page) => { await page.evaluate(() => stillAll()); const b = await box(page); const [bx, by] = await page.evaluate(() => bob(P[0]));
      await page.mouse.move(b.x + bx, b.y + by); await page.mouse.down(); await page.mouse.move(b.x + bx + 160, b.y + by - 30, { steps: 10 }); await page.waitForTimeout(200); await page.mouse.up(); await page.waitForTimeout(1200); return page.evaluate(() => ({ th0: +P[0].th.toFixed(3) })); }],
    ['brush through the strings', async (page) => { await page.evaluate(() => stillAll()); const b = await box(page); const y = await page.evaluate(() => bob(P[P.length - 1])[1]);
      await page.mouse.move(b.x + 40, b.y + y); await page.mouse.down(); await page.mouse.move(b.x + b.w - 40, b.y + y, { steps: 30 }); await page.mouse.up(); await page.waitForTimeout(1200); return page.evaluate(() => ({ moving: P.filter((p) => Math.abs(p.w) > 0.05).length })); }],
    ['breeze fallback: hold B (instead of microphone breath)', async (page) => { await page.evaluate(() => stillAll()); await page.keyboard.down('b'); await page.waitForTimeout(1300); await page.keyboard.up('b'); return page.evaluate(() => ({ moving: P.filter((p) => Math.abs(p.w) > 0.05).length, mic: !!mic })); }],
  ],
  '124': [
    ['type with both hands (canvas focused)', async (page) => { await page.keyboard.type('their height', { delay: 110 }); return page.evaluate(() => ({ focused: document.activeElement === cvEl, pos, sung: sung.join(',') })); }],
    ['Enter keeps the phrase as a loop', async (page) => { await page.keyboard.type('turkey', { delay: 90 }); await page.keyboard.press('Enter'); await page.waitForTimeout(1200); return page.evaluate(() => ({ layers: layers.length, len: layers[0] && layers[0].len, playing: MM.playing })); }],
    ['click the drawn keys (no-keyboard fallback)', async (page) => { await page.click('#mm-play'); const b = await box(page); const k = await page.evaluate(() => keysGeo.filter((k) => 'fj'.includes(k[4])).map((k) => [k[0] + k[2] / 2, k[1] + k[3] / 2]));
      for (let i = 0; i < 6; i++) { const [x, y] = k[i % 2]; await page.mouse.click(b.x + x, b.y + y); await page.waitForTimeout(150); } return page.evaluate(() => ({ phraseEvents: phrase ? phrase.ev.length : 0 })); }],
  ],
  '125': [
    ['hold to pour sand', async (page) => { const b = await box(page); const g = await page.evaluate(() => ({ x: G.x0 + (G.x1 - G.x0) * 0.45, y: G.top + 40 }));
      await page.mouse.move(b.x + g.x, b.y + g.y); await page.mouse.down(); await page.waitForTimeout(1500); await page.mouse.up(); return page.evaluate(() => ({ poured, logged: hist.reduce((a, b) => a + b, 0) })); }],
    ['tilt fallback: drag the spirit-level bubble (instead of device tilt)', async (page) => { const b = await box(page); const g = await page.evaluate(() => ({ x: (G.x0 + G.x1) / 2, y: G.floor + 52 }));
      await page.mouse.move(b.x + g.x, b.y + g.y); await page.mouse.down(); await page.mouse.move(b.x + g.x + 90, b.y + g.y, { steps: 8 }); await page.mouse.up(); await page.waitForTimeout(1200); return page.evaluate(() => ({ tilt: st.tilt, lost })); }],
  ],
  '126': [
    ['steer by hovering (no button): plane turns towards the pointer', async (page) => { const b = await box(page); const h0 = await page.evaluate(() => P.hd); await page.mouse.move(b.x + 100, b.y + 100, { steps: 5 }); await page.waitForTimeout(600); await page.keyboard.press('s'); await page.waitForTimeout(900); await page.keyboard.press('s');
      return page.evaluate((h0) => ({ ptr: !!ptr, turned: Math.abs(P.hd - h0) > 0.1 }), h0); }],
    ['hold the button: smoke sings, a full loop is kept', async (page) => { const b = await box(page); const p = await page.evaluate(() => ({ x: P.x, y: P.y })); await page.mouse.move(b.x + p.x + 40, b.y + p.y); await page.mouse.down(); await page.waitForTimeout(4500); await page.mouse.up();
      return page.evaluate(() => ({ figures: figs.length, notes: figs[0] ? figs[0].ns.length : 0, len: figs[0] ? figs[0].len : 0 })); }],
  ],
};

// 1 January 2027: 177 to 181
async function path177(page, expr) {
  const P = await page.evaluate((expr) => { const r=document.querySelector('#cv').getBoundingClientRect(); return {x:r.left+view.x,y:r.top+view.y,s:view.s,pts:eval(expr)}; }, expr);
  const go=(q,steps=1)=>page.mouse.move(P.x+q[0]*P.s,P.y+q[1]*P.s,{steps});
  await go(P.pts[0]); await page.mouse.down();
  for(const q of P.pts.slice(1)) await go(q,12);
  await page.mouse.up();
}
function checked(state, valid, message) { if(!valid) throw new Error(message+': '+JSON.stringify(state)); return state; }
Object.assign(module.exports, {
 '177': [
  ['roll the snowball through fragments to the summit', async page => {
   await path177(page, '[[ball.x,ball.y],...frags.slice(6,11).map(f=>[f.x,f.y]),[1060,390]]');
   const s=await page.evaluate(()=>({collected:collected.length,drop}));
   return checked(s,s.collected>=6&&s.drop>0,'Snowball did not reach the drop');
  }]
 ],
 '178': [
  ['blow a bubble from the wand and join two bubbles', async page => {
   await path177(page,'[[100,390],[300,220],[470,190]]');
   const before=await page.evaluate(()=>({bubbles:bubbles.length,links:links.length}));
   await path177(page,'[[bubbles[1].x,bubbles[1].y],[bubbles[0].x+35,bubbles[0].y+20]]');
   const s=await page.evaluate(()=>({bubbles:bubbles.length,links:links.length}));
   return checked(s,before.bubbles===5&&s.links>before.links,'Bubbles did not form and join');
  }]
 ],
 '179': [
  ['pluck and pull a spring coil, then change the sequence', async page => {
   await path177(page,'[[pos(1).x,pos(1).y],[pos(1).x,pos(1).y-66]]');
   await path177(page,'[[right()+57,390],[right()+87,390],[right()+87,455]]');
   const s=await page.evaluate(()=>({motif,sequence:st.sequence,stretch}));
   return checked(s,s.motif[1]!==2&&s.sequence==='down'&&s.stretch>0,'Spring did not change');
  }]
 ],
 '180': [
  ['remove a plank and exchange it back', async page => {
   await path177(page,'[[centre(geo(0)).x,centre(geo(0)).y],[centre(geo(0)).x,centre(geo(0)).y+110]]');
   const a=await page.evaluate(()=>({gen:planks[0].gen,other:!!others[0]}));
   await path177(page,'[[centre(geo(1)).x,centre(geo(1)).y],[centre(geo(1)).x,centre(geo(1)).y+110]]');
   await path177(page,'[[centre(geo(0,true)).x,centre(geo(0,true)).y],[centre(geo(0,true)).x,centre(geo(0,true)).y-110]]');
   const s=await page.evaluate(()=>({first:planks[0].origin,second:planks[1].gen,other:others.map(Boolean)}));
   return checked(s,a.gen===1&&a.other&&s.first===0&&s.second===1,'Ship planks did not exchange');
  }]
 ],
 '181': [
  ['dip the roller and paint across the mural', async page => {
   const before=await page.evaluate(()=>JSON.stringify(cells));
   await path177(page,'[[TRAYS[3].x+90,615],[TRAYS[3].x+90,500],...[5,6,7,8].map(i=>[centre(i).x,centre(i).y])]');
   const s=await page.evaluate(()=>({inks:cells.map(c=>c.ink),load:roller.load,ink:roller.ink}));
   return checked(s,s.ink===3&&s.inks[6]===3&&JSON.stringify(s.inks)!==before,'Roller did not paint');
  }]
 ]
});
