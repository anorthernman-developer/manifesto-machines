// Folder loading: pick a folder of mixed WAV and AIFF files with the top-bar FOLDER input (webkitdirectory) and check the slots fill.
const { chromium } = require('playwright-core'); const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = path.resolve(__dirname, '..'), only = process.argv[2] || '147';
(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mmfold-')); fs.copyFileSync(path.join(__dirname, 'test.wav'), path.join(dir, 'a.wav')); fs.copyFileSync(path.join(__dirname, 'test.aif'), path.join(dir, 'b.aif')); fs.copyFileSync(path.join(__dirname, 'test.wav'), path.join(dir, 'c.wav')); fs.writeFileSync(path.join(dir, 'notes.txt'), 'not audio');
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
  const files = fs.readdirSync(ROOT + '/tools').filter((f) => only.split(',').some((o) => f.startsWith(o))).sort(); let fails = 0;
  for (const file of files) { const ctx = await browser.newContext(); const page = await ctx.newPage(), errs = []; page.on('pageerror', (e) => errs.push(e.message)); page.on('console', (m) => { if (m.type() === 'error' && !/fonts\.|ERR_INTERNET|ERR_NAME/.test(m.text())) errs.push(m.text()); });
    await page.goto('file://' + ROOT + '/tools/' + file); await page.waitForTimeout(400);
    await page.setInputFiles('#mm-folder', dir); await page.waitForTimeout(900);
    const r = await page.evaluate(() => ({ userSamples: (MM.S.samples || []).length, slotsWithUser: MMX.S.slots.filter((s) => s.buf).length, names: MMX.S.slots.map((s) => s.name) }));
    const ok = r.userSamples === 3 && r.slotsWithUser === 3 && !errs.length; if (!ok) fails++; console.log(ok ? 'PASS' : 'FAIL', file.replace('.html', ''), JSON.stringify(r), 'errors', JSON.stringify(errs)); await ctx.close(); }
  await browser.close(); fs.rmSync(dir, { recursive: true }); process.exit(fails ? 1 : 0);
})();
