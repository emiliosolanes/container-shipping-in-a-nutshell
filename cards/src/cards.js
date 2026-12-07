const { render } = require('./build.js');
const fmt = n => n.toLocaleString('en-US');
const PW = 868; // plate inner width

// ---------- M1: stacked-box growth chart ----------
function m1chart(accent) {
  const S = [[1956, 100, '58 boxes'], [1969, 1500], [1972, 3000], [1984, 4300], [1996, 6400], [2006, 15000], [2013, 18300], [2017, 21400], [2020, 24000], [2023, 24300]];
  const H = 404, base = 368, bh = 11, gap = 2, colW = PW / S.length, bw = 54;
  let g = '';
  S.forEach(([y, teu, lab], i) => {
    const x = i * colW + (colW - bw) / 2;
    const full = Math.floor(teu / 1000), part = (teu % 1000) / 1000;
    const last = i === S.length - 1;
    const fill = last ? accent : '#141414';
    for (let k = 0; k < full; k++) g += `<rect x="${x}" y="${base - (k + 1) * (bh + gap)}" width="${bw}" height="${bh}" fill="${fill}"/>`;
    if (part > 0) g += `<rect x="${x}" y="${base - full * (bh + gap) - Math.max(3, bh * part)}" width="${bw}" height="${Math.max(3, bh * part)}" fill="${fill}"/>`;
    const top = base - Math.ceil(teu / 1000) * (bh + gap) - 10;
    g += `<text x="${x + bw / 2}" y="${top}" text-anchor="middle" font-family="JetBrains Mono" font-weight="800" font-size="${last ? 19 : 15}">${lab || fmt(teu)}</text>`;
    g += `<text x="${x + bw / 2}" y="${base + 30}" text-anchor="middle" font-family="JetBrains Mono" font-size="16">${y}</text>`;
  });
  g += `<line x1="0" x2="${PW}" y1="${base + 1}" y2="${base + 1}" stroke="#141414" stroke-width="3"/>`;
  return `<svg width="${PW}" height="${H}" viewBox="0 0 ${PW} ${H}">${g}</svg>`;
}

// ---------- M2: distance tape + ship pictogram ----------
function shipIcon(x, y, fill) {
  return `<g transform="translate(${x},${y})" fill="${fill}"><path d="M0 18 L44 18 L39 30 L5 30 Z"/><rect x="6" y="9" width="26" height="8"/><rect x="34" y="3" width="7" height="14"/></g>`;
}
function m2chart(accent) {
  const R = [['Via Suez', 10510, 11], ['Via the Cape', 14040, 14]];
  const max = 14040, L = PW - 4;
  let g = '';
  R.forEach(([lab, nm, ships], i) => {
    const y = i * 150;
    const w = L * nm / max;
    const days = nm / (16 * 24);
    g += `<text x="0" y="${y + 22}" font-family="JetBrains Mono" font-weight="800" font-size="20" letter-spacing="1">${lab.toUpperCase()}</text>`;
    g += `<text x="${PW}" y="${y + 22}" text-anchor="end" font-family="JetBrains Mono" font-size="18">${fmt(nm)} nm · ${days.toFixed(0)} days at 16 kn</text>`;
    g += `<rect x="0" y="${y + 36}" width="${w}" height="26" fill="${i ? accent : '#141414'}"/>`;
    for (let t = 1000; t < nm; t += 1000) g += `<line x1="${L * t / max}" x2="${L * t / max}" y1="${y + 36}" y2="${y + (t % 5000 ? 46 : 54)}" stroke="#D8D4CB" stroke-width="2"/>`;
    for (let s = 0; s < ships; s++) g += shipIcon(s * 61, y + 78, s >= 11 ? accent : '#141414');
  });
  return `<svg width="${PW}" height="290" viewBox="0 0 ${PW} 290">${g}</svg>`;
}

const cards = [
  {
    n: 1, l: 1, slug: 'why-the-box-won', paint: '#9C3A22', hi: '#F2B705', tt: '22G1',
    meta1: 'Newark → Houston, April 1956', meta2: 'Ideal-X → MSC Irina',
    module: 'Why the box won',
    headline: '58 boxes in 1956.<br><em>24,300 TEU</em> today.', hsize: 112,
    plateTitle: 'Largest container ship in service', plateRight: 'TEU · 1 block = 1,000',
    chart: m1chart('#9C3A22'),
    src: 'Record holders rounded from public carrier announcements. Ideal-X carried 58 boxes of 35 ft (~100 TEU).',
    take: 'Loading loose cargo cost about <b>$5.83 a ton</b> in 1956. Boxed, about <b>$0.16</b>. Ships kept growing because one crew and one engine now moved far more cargo.',
  },
  {
    n: 2, l: 1, slug: 'chokepoints', paint: '#1E3E8C', hi: '#FF6A3D', tt: '45G1',
    meta1: 'Bab-el-Mandeb · Suez · Panama', meta2: 'Weekly loop · 16 knots',
    module: 'Chokepoints',
    headline: 'Close one strait.<br><em>Add three ships.</em>',
    plateTitle: 'Shanghai → Rotterdam', plateRight: '1 icon = 1 ship on the loop',
    chart: m2chart('#D9481C'),
    src: 'Sea distances along simplified waypoints. Round trip plus 21 port days, one departure a week.',
    take: 'When attacks shut the Red Sea route in late 2023, Asia–Europe ships went around Africa. Each weekly loop needed <b>3 more ships</b> just to keep the same schedule, and those ships vanished from the rest of the market.',
    hsize: 124,
  },
];

cards.push(...require('./m1to3.js'));
try{cards.push(...require('./m4to6.js'))}catch(e){if(!/Cannot find/.test(e.message))throw e}
try{cards.push(...require('./m7to10.js'))}catch(e){if(!/Cannot find/.test(e.message))throw e}
cards.sort((a,b)=>a.n-b.n||a.l-b.l);
module.exports = cards;
if (require.main === module) {
  const only = process.argv.slice(2);
  render(only.length ? cards.filter(c => only.includes(String(c.n)) || only.includes(c.n+'.'+c.l)) : cards, process.env.OUT || __dirname + '/out').then(() => console.log('ok'));
}
