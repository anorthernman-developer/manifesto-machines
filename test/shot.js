// quick screenshot: node test/shot.js NNN "js" waitMs out.png
const { chromium } = require('playwright-core'); const fs = require('fs'), path = require('path'); const ROOT = path.resolve(__dirname, '..');
(async () => { const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
  const f = fs.readdirSync(ROOT + '/tools').find((x) => x.startsWith(process.argv[2])); const p = await (await b.newContext({ viewport: { width: 1280, height: 760 } })).newPage(); const errs = [];
  p.on('console', (m) => { if (m.type() === 'error' && !/fonts\.|ERR_INTERNET|ERR_NAME/.test(m.text())) errs.push(m.text()); }); p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
  await p.goto('file://' + ROOT + '/tools/' + f); await p.waitForTimeout(600);
  if (process.argv[3] && process.argv[3] !== '-') console.log('run', JSON.stringify(await p.evaluate(process.argv[3])));
  await p.waitForTimeout(+process.argv[4] || 800); await p.screenshot({ path: process.argv[5] || '/tmp/shots/' + f.slice(0, 3) + '.png' }); console.log('errors', errs); await b.close(); })();
