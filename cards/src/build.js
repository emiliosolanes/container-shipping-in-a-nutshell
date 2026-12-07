// Flashcard generator: each card is the side of a painted steel container.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const iso = require('./iso.js');

const W = 1080, H = 1350;
const FONTS = '<link href="https://fonts.googleapis.com/css2?family=Anton&family=Big+Shoulders+Stencil+Display:wght@800;900&family=JetBrains+Mono:wght@400;700;800&display=block" rel="stylesheet">';

function shell(c) {
  const serial = 'CRSU' + String(c.n).padStart(2, '0') + (c.l || 1) + '026';
  const cd = iso(serial);
  return `<!doctype html><html><head><meta charset="utf-8">${FONTS}<style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${W}px;height:${H}px;overflow:hidden}
body{background:${c.paint};color:#F3EEE6;font-family:'JetBrains Mono',monospace;position:relative}
.ribs{position:absolute;inset:0;background:
 repeating-linear-gradient(90deg, rgba(0,0,0,0) 0 22px, rgba(255,255,255,.07) 22px 26px, rgba(0,0,0,0) 26px 58px, rgba(0,0,0,.20) 58px 64px, rgba(0,0,0,0) 64px 76px)}
.grain{position:absolute;inset:0;opacity:.55;mix-blend-mode:multiply}
.rail{position:absolute;left:0;right:0;height:46px;background:#1A1A1A}
.rail.t{top:0}.rail.b{bottom:0}
.post{position:absolute;top:0;bottom:0;width:30px;background:#1A1A1A}
.post.l{left:0}.post.r{right:0}
.cc{position:absolute;width:74px;height:62px;background:#111;}
.cc::after{content:'';position:absolute;left:18px;top:20px;width:38px;height:20px;border-radius:10px;background:${c.paint};filter:brightness(.35)}
.cc.tl{top:0;left:0}.cc.tr{top:0;right:0}.cc.bl{bottom:0;left:0}.cc.br{bottom:0;right:0}
.wrap{position:absolute;left:72px;right:72px;top:86px;bottom:86px;display:flex;flex-direction:column}
.code{display:flex;align-items:flex-start;justify-content:space-between;font-family:'Big Shoulders Stencil Display';font-weight:900;line-height:.9}
.code .id{font-size:64px;letter-spacing:.02em}
.code .id .chk{display:inline-block;border:5px solid #F3EEE6;padding:0 8px;margin-left:10px}
.code .tt{font-size:64px;text-align:right}
.meta{display:flex;justify-content:space-between;font-size:19px;letter-spacing:.06em;text-transform:uppercase;margin-top:14px;opacity:.9}
.kick{margin-top:40px;font-size:22px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:${c.hi}}
h1{font-family:'Anton';font-weight:400;font-size:${c.hsize || 128}px;line-height:.92;letter-spacing:-.005em;text-transform:uppercase;margin-top:14px;margin-bottom:40px}
h1 em{font-style:normal;color:${c.hi}}
.plate{margin-top:auto;background:#D8D4CB;color:#141414;position:relative;padding:30px 34px 26px;box-shadow:0 3px 0 rgba(0,0,0,.35)}
.plate i{position:absolute;width:14px;height:14px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#f4f1ea,#8a867e)}
.plate i:nth-child(1){left:10px;top:10px}.plate i:nth-child(2){right:10px;top:10px}.plate i:nth-child(3){left:10px;bottom:10px}.plate i:nth-child(4){right:10px;bottom:10px}
.plate .ph{display:flex;justify-content:space-between;font-size:17px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;border-bottom:3px solid #141414;padding-bottom:10px}
.plate svg{display:block;margin-top:14px}
.plate .src{font-size:14px;letter-spacing:.02em;margin-top:8px;color:#4a4740}
.take{font-size:24px;line-height:1.4;margin-top:30px;font-weight:400;max-width:900px}
.take b{font-weight:800;color:${c.hi}}
.foot{display:flex;justify-content:space-between;align-items:flex-end;margin-top:26px;font-size:17px;letter-spacing:.12em;text-transform:uppercase;font-weight:700}
.foot .by{text-transform:none;letter-spacing:.04em}
.foot .n{font-family:'Big Shoulders Stencil Display';font-weight:900;font-size:44px;letter-spacing:0;line-height:.8}
${c.css || ''}
</style></head><body>
<div class="ribs"></div>
<svg class="grain" width="${W}" height="${H}"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="${c.n * 7}"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .45  0 0 0 0 .4  0 0 0 -1.1 .9"/></filter><rect width="100%" height="100%" filter="url(#g)"/></svg>
<div class="post l"></div><div class="post r"></div><div class="rail t"></div><div class="rail b"></div>
<div class="cc tl"></div><div class="cc tr"></div><div class="cc bl"></div><div class="cc br"></div>
<div class="wrap">
  <div class="code"><div class="id">${serial.slice(0, 4)} ${serial.slice(4)}<span class="chk">${cd}</span></div><div class="tt">${c.tt || '45G1'}</div></div>
  <div class="meta"><span>${c.meta1}</span><span>${c.meta2}</span></div>
  <div class="kick">${c.module}</div>
  <h1>${c.headline}</h1>
  <div class="plate"><i></i><i></i><i></i><i></i>
    <div class="ph"><span>${c.plateTitle}</span><span>${c.plateRight || ''}</span></div>
    ${c.chart}
    <div class="src">${c.src}</div>
  </div>
  <div class="take">${c.take}</div>
  <div class="foot"><span>Container Shipping in a Nutshell</span><span class="by">by emilio.solanes</span></div>
</div></body></html>`;
}

async function render(cards, outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  const b = await chromium.launch();
  for (const c of cards) {
    const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
    const html = shell(c);
    const hp = path.join(__dirname, `card-${c.slug}.html`);
    fs.writeFileSync(hp, html);
    await p.goto('file://' + hp, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    const ov = await p.evaluate(() => { const w = document.querySelector('.wrap'); return w.scrollHeight - w.clientHeight; }); if (ov > 0) console.log('OVERFLOW', c.n + '.' + c.l, ov);
    await p.screenshot({ path: path.join(outDir, `${String(c.n).padStart(2, '0')}-${c.l || 1}-${c.slug}.png`) });
    await p.close();
  }
  await b.close();
}
module.exports = { render, W, H };
