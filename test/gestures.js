// Per-tool simulated gestures for surface.js. Each returns a promise; coordinates come from the tool's own geometry.
const box = async (page) => page.evaluate(() => { const r = document.querySelector('#cv').getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
module.exports = {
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
