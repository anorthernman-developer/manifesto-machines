// Per-tool simulated gestures for surface.js. Each returns a promise; coordinates come from the tool's own geometry.
const box = async (page) => page.evaluate(() => { const r = document.querySelector('#cv').getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
module.exports = {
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
