// usage: node test.js <name> [selector-to-screenshot ...]
const { chromium } = require('playwright');
const dir = require('path').join(__dirname, '..') + '/';
const name = process.argv[2], sels = process.argv.slice(3);
(async () => {
  const b = await chromium.launch();
  for (const [tag, vp, scheme] of [['d', { width: 1280, height: 900 }, 'light'], ['m', { width: 400, height: 850 }, 'dark']]) {
    const p = await b.newPage({ viewport: vp, colorScheme: scheme });
    const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
    await p.goto('file://' + dir + name + '.html'); await p.waitForTimeout(700);
    console.log(tag, 'scrollWidth', await p.evaluate(() => document.documentElement.scrollWidth), 'errors', JSON.stringify(errs));
    if (tag === 'd') for (let i = 0; i < sels.length; i++) { const el = await p.$(sels[i]); if (el) await el.screenshot({ path: dir + `t_${name}_${i}.png` }); else console.log('missing', sels[i]); }
    else if (sels[0]) { const el = await p.$(sels[0]); if (el) await el.screenshot({ path: dir + `t_${name}_m.png` }); }
  }
  await b.close();
})();
