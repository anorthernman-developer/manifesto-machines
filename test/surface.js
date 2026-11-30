// Surface tests for the "new way to play" tools (122 on): with the transport stopped, simulate the tool's own gesture with the
// mouse (or keyboard for typing tools) and check that sound comes out; then record to WAV, and check console errors.
// Sensor features (microphone, device tilt) cannot be granted headless, so their mouse/keyboard fallbacks are what is tested.
const { chromium } = require('playwright-core'); const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), only = process.argv[2] || '122';
const G = require('./gestures.js');
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
  const files = fs.readdirSync(ROOT + '/tools').filter((f) => only.split(',').some((o) => f.startsWith(o))).sort(); let fails = 0;
  for (const file of files) {
    const no = file.split('-')[0]; const ctx = await browser.newContext({ viewport: { width: 1280, height: 760 }, acceptDownloads: true }); const page = await ctx.newPage(), errs = [];
    page.on('console', (m) => { if (m.type() === 'error' && !/fonts\.(googleapis|gstatic)|ERR_INTERNET|ERR_NAME/.test(m.text())) errs.push(m.text()); }); page.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
    await page.addInitScript(() => { window.__ctx = []; const AC = window.AudioContext; window.AudioContext = class extends AC { constructor(...a) { super(...a); __ctx.push(this); this.__an = this.createAnalyser(); } }; const oc = AudioNode.prototype.connect; AudioNode.prototype.connect = function (d, ...r) { if (d instanceof AudioDestinationNode && this.context.__an && this !== this.context.__an) oc.call(this, this.context.__an); return oc.call(this, d, ...r); }; window.__lvl = () => { const c = __ctx[0]; if (!c) return [0, 0]; const d = new Float32Array(2048); c.__an.getFloatTimeDomainData(d); let s = 0, p = 0; for (const x of d) { s += x * x; p = Math.max(p, Math.abs(x)); } return [Math.sqrt(s / d.length), p]; }; });
    await page.goto('file://' + ROOT + '/tools/' + file); await page.waitForTimeout(700);
    const r = { file, playingBefore: await page.evaluate(() => MM.playing) };
    const meter = async (ms) => { let m = 0; for (let i = 0; i < ms / 50; i++) { await page.waitForTimeout(50); const [a] = await page.evaluate(() => __lvl()); m = Math.max(m, a); } return +m.toFixed(4); };
    r.quiet = await meter(300);
    const gs = G[no] || []; r.gestures = [];
    for (const [name, fn] of gs) { const before = await page.evaluate(() => MM.S.events); const lv = fn(page); const res = await Promise.all([lv, meter(1600)]); const after = await page.evaluate(() => MM.S.events); r.gestures.push({ name, rms: res[1], events: after - before, extra: res[0] || null }); }
    r.hint = await page.evaluate(() => !!document.querySelector('#hint') && document.querySelector('#hint').textContent.length > 5);
    // record
    const dl = page.waitForEvent('download', { timeout: 6000 }).catch(() => null); await page.click('#mm-rec'); await page.waitForTimeout(1500); await page.click('#mm-rec'); const d = await dl;
    if (d) { const p = path.join(__dirname, 'rec.wav'); await d.saveAs(p); r.wavBytes = fs.statSync(p).size; fs.unlinkSync(p); } else r.wavBytes = 0;
    await page.click('#mm-play').catch(() => {}); await page.waitForTimeout(200);
    await page.screenshot({ path: ROOT + '/screenshots/' + file.replace('.html', '-surface.png') });
    r.errors = errs; const ok = r.gestures.length && r.gestures.every((x) => x.rms > 0.005 && x.events > 0) && r.wavBytes > 10000 && r.hint && !errs.length;
    if (!ok) fails++; console.log(ok ? 'PASS' : 'FAIL', JSON.stringify(r)); await ctx.close();
  }
  await browser.close(); process.exit(fails ? 1 : 0);
})();
