const { PW, INK, MID, LIGHT, fmt, T, svg, R, L } = require('./charts.js');
const iso = require('./iso.js');
const BG = '#D8D4CB';

// M4.1 bay section with one slot highlighted
function slot(acc) {
  const rows = ['10', '08', '06', '04', '02', '00', '01', '03', '05', '07', '09'];
  const hold = ['10', '08', '06', '04', '02'], deck = ['88', '86', '84', '82'];
  const bw = 52, bh = 23, x0 = (PW - rows.length * bw) / 2 + 40;
  let g = '';
  // deck
  deck.forEach((t, j) => rows.forEach((r, i) => {
    const on = r === '04' && t === '82';
    g += R(x0 + i * bw + 2, 10 + j * bh + 2, bw - 4, bh - 4, on ? acc : '#A9A498');
  }));
  const hy = 10 + deck.length * bh + 4;
  g += R(x0 - 4, hy, rows.length * bw + 8, 8, INK); // hatch cover
  hold.forEach((t, j) => rows.forEach((r, i) => { if ((j === 4 && (i < 1 || i > 9))) return; g += R(x0 + i * bw + 2, hy + 12 + j * bh + 2, bw - 4, bh - 4, '#C3BEB2', `stroke="${INK}" stroke-width="1"`); }));
  // hull outline
  const hb = hy + 12 + hold.length * bh + 4;
  g += `<path d="M${x0 - 10} ${hy} L${x0 - 10} ${hb - 30} L${x0 + 30} ${hb} L${x0 + rows.length * bw - 30} ${hb} L${x0 + rows.length * bw + 10} ${hb - 30} L${x0 + rows.length * bw + 10} ${hy}" fill="none" stroke="${INK}" stroke-width="5"/>`;
  rows.forEach((r, i) => g += T(x0 + i * bw + bw / 2, hb + 24, r, { size: 14, a: 'middle', w: r === '04' ? 800 : 400, fill: r === '04' ? acc : INK }));
  deck.forEach((t, j) => g += T(x0 - 18, 10 + j * bh + 19, t, { size: 14, a: 'end', w: t === '82' ? 800 : 400, fill: t === '82' ? acc : INK }));
  hold.forEach((t, j) => g += T(x0 - 18, hy + 12 + j * bh + 19, t, { size: 14, a: 'end' }));
  g += T(0, hy - 6, 'DECK', { size: 12, w: 800, fill: MID }) + T(0, hy + 26, 'HOLD', { size: 12, w: 800, fill: MID });
  g += T(x0, hb + 46, '◂ PORT (even)', { size: 13, fill: MID, w: 700 }) + T(x0 + rows.length * bw, hb + 46, 'STARBOARD (odd) ▸', { size: 13, fill: MID, w: 700, a: 'end' });
  // address
  const ay = hb + 104;
  [['18', 'BAY'], ['04', 'ROW'], ['82', 'TIER']].forEach(([v, n], i) => {
    const x = 170 + i * 180;
    g += R(x, ay - 52, 160, 64, i === 0 ? INK : i === 1 ? '#3A3D40' : acc);
    g += T(x + 80, ay, v, { font: 'Anton', size: 50, a: 'middle', fill: '#F3EEE6' });
    g += T(x + 80, ay + 30, n, { size: 14, w: 800, a: 'middle' });
  });
  return svg(ay + 36, g);
}

// M4.2 discharge order: draft vs fixed stack
function restow(acc) {
  const C = { R: [acc, 'ROTTERDAM'], H: ['#5c5850', 'HAMBURG'], G: [INK, 'GDAŃSK'] };
  const bad = [['G', 'R', 'H', 'R'], ['R', 'G', 'G', 'H'], ['H', 'R', 'G', 'G'], ['G', 'H', 'R', 'H']];
  const good = [['R', 'R', 'R', 'R'], ['H', 'H', 'H', 'H'], ['G', 'G', 'G', 'G'], ['G', 'G', 'G', 'G']];
  const ord = { R: 0, H: 1, G: 2 };
  const count = s => { let n = 0; for (let c = 0; c < 4; c++) for (let t = 1; t < 4; t++) for (let u = 0; u < t; u++) if (ord[s[u][c]] > ord[s[t][c]]) { n++; break; } return n; };
  let g = '';
  [[bad, 'THE DRAFT'], [good, 'FIXED']].forEach(([s, n], k) => {
    const x0 = k * 450, bw = 92, bh = 46;
    g += T(x0, 18, n, { size: 18, w: 800 });
    for (let t = 0; t < 4; t++) for (let c = 0; c < 4; c++) {
      const p = s[t][c], above = s.slice(0, t).some(r => ord[r[c]] > ord[p]);
      g += R(x0 + c * bw, 34 + t * bh, bw - 6, bh - 6, C[p][0]);
      g += T(x0 + c * bw + (bw - 6) / 2, 34 + t * bh + 27, p, { font: 'Anton', size: 22, a: 'middle', fill: '#F3EEE6' });
      if (above && k === 0) g += `<circle cx="${x0 + c * bw + bw - 16}" cy="${34 + t * bh + 10}" r="7" fill="#F2B705" stroke="${INK}" stroke-width="2"/>`;
    }
    const n2 = count(s);
    g += T(x0, 34 + 4 * bh + 32, n2 ? `${n2} boxes buried → ${n2 * 2}+ extra crane moves` : 'Every box comes off without a restow', { size: 15, w: 800, fill: n2 ? acc : INK });
  });
  const ly = 34 + 4 * 46 + 70;
  Object.values(C).forEach(([c, n], i) => g += R(i * 210, ly - 14, 18, 18, c) + T(i * 210 + 26, ly, `${n} (${i + 1})`, { size: 14, w: 700 }));
  g += `<circle cx="${640}" cy="${ly - 5}" r="7" fill="#F2B705" stroke="${INK}" stroke-width="2"/>` + T(654, ly, 'buried', { size: 14, w: 700 });
  return svg(ly + 8, g);
}

// M4.3 boxes lost overboard
function lost(acc) {
  const s = 8, gap = 2, per = Math.floor(PW / (s + gap));
  let g = T(0, 16, 'ONE APUS · PACIFIC · NOV 2020 · 1,800+ BOXES', { size: 15, w: 800 });
  for (let i = 0; i < 1800; i++) g += R((i % per) * (s + gap), 28 + Math.floor(i / per) * (s + gap), s, s, acc);
  const y2 = 28 + Math.ceil(1800 / per) * (s + gap) + 30;
  g += T(0, y2, 'MSC ZOE · NORTH SEA · JAN 2019 · ~340 BOXES', { size: 15, w: 800 });
  for (let i = 0; i < 340; i++) g += R((i % per) * (s + gap), y2 + 12 + Math.floor(i / per) * (s + gap), s, s, INK);
  return svg(y2 + 12 + Math.ceil(340 / per) * (s + gap), g);
}

// M5.1 weigh out vs cube out
function cubeOut(acc) {
  const B = [['20′ standard', 28.2, 27.8, INK], ['40′ high cube', 64.9, 26.1, acc]];
  const l = 50, r = 20, top = 20, b = 280, lx = d => Math.log10(d), X = d => l + (lx(d) - 2) / (lx(2000) - 2) * (PW - l - r), Y = t => b - t / 30 * (b - top);
  let g = '';
  for (let t = 0; t <= 30; t += 10) g += L(l, Y(t), PW - r, Y(t), LIGHT, 1.5) + T(l - 8, Y(t) + 5, `${t} t`, { size: 13, a: 'end', fill: MID });
  [100, 200, 500, 1000, 2000].forEach(d => g += T(X(d), b + 22, d, { size: 13, a: 'middle', fill: MID }));
  g += T(PW - r, b + 44, 'CARGO DENSITY, KG PER m³ (log scale)', { size: 12, a: 'end', w: 800, fill: MID });
  B.forEach(([n, vol, pay, c]) => {
    const dx = pay * 1000 / vol;
    let d = ''; for (let q = 100; q <= 2000; q *= 1.02) d += (d ? 'L' : 'M') + X(q).toFixed(1) + ' ' + Y(Math.min(pay, q * vol / 1000)).toFixed(1);
    g += `<path d="${d}" fill="none" stroke="${c}" stroke-width="5"/>`;
    g += `<circle cx="${X(dx)}" cy="${Y(pay)}" r="8" fill="${c}"/>`;
    g += T(X(dx), Y(pay) - 16, `${n} full at ${Math.round(dx / 10) * 10}`, { size: 14, w: 800, a: 'middle', fill: c });
  });
  [['Furniture', 150], ['Garments', 250], ['Paper reels', 650], ['Tiles', 1900]].forEach(([n, d], i) => {
    g += L(X(d), b, X(d), b - 30 - (i % 2) * 22, MID, 2) + T(X(d) + (d > 1500 ? -6 : 6), b - 22 - (i % 2) * 22, n, { size: 13, w: 700, a: d > 1500 ? 'end' : 'start' });
  });
  g += T(X(105), Y(25), 'CUBES OUT', { font: 'Anton', size: 30, fill: INK }) + T(X(1900), Y(19), 'WEIGHS OUT', { font: 'Anton', size: 30, fill: INK, a: 'end' });
  return svg(b + 50, g);
}

// M5.2 VGM method 2
function vgm(acc) {
  const P = [['Cartons 720 × 18.5 kg', 13320, INK], ['Pallets', 440, '#5c5850'], ['Dunnage', 120, MID], ['Box tare', 3750, acc]];
  const sc = (PW - 20) / 18500;
  let g = T(0, 18, 'DECLARED ON THE BOOKING', { size: 15, w: 800 });
  g += R(0, 30, 14000 * sc, 44, LIGHT, `stroke="${INK}" stroke-width="2" stroke-dasharray="6 4"`) + T(14000 * sc - 10, 60, '14,000 kg', { size: 18, w: 800, a: 'end' });
  g += R(14000 * sc, 30, 700 * sc, 44, '#E9E5DC') + T(14700 * sc + 8, 60, '+5% tolerance', { size: 13, fill: MID });
  g += T(0, 116, 'VERIFIED GROSS MASS, METHOD 2', { size: 15, w: 800 });
  let x = 0;
  P.forEach(([n, kg, c], i) => { g += R(x, 128, kg * sc - 2, 56, c); x += kg * sc; });
  g += T(x + 0, 214, `17,630 kg`, { size: 22, w: 800, a: 'end', fill: acc });
  x = 0;
  P.forEach(([n, kg], i) => { g += T(i === 0 ? 12 : x + 6, i === 0 ? 162 : 206 + (i % 2) * 0, i === 0 ? `${n} = ${fmt(kg)} kg` : '', { size: 14, w: 700, fill: '#F3EEE6' }); x += kg * sc; });
  g += T(0, 214, 'pallets 440 · dunnage 120 · tare 3,750', { size: 14, fill: '#4a4740' });
  g += L(14700 * sc, 24, 14700 * sc, 190, acc, 3);
  return svg(224, g);
}

// M5.3 floor load
function floor(acc) {
  const even = [2.4, 2.4, 2.4, 2.4, 2.4, 2.4, 2.4, 2.4, 2.4, 2.4], door = [0, 0, 1, 1, 2, 2, 4, 4, 6, 6];
  let g = '';
  [[even, 'SPREAD EVENLY', INK], [door, 'HEAVY AT THE DOOR', acc]].forEach(([a, n, c], k) => {
    const y0 = k * 170, sw = PW / 10, base = y0 + 130, tot = a.reduce((p, q) => p + q, 0), back = a.slice(5).reduce((p, q) => p + q, 0) / tot;
    g += T(0, y0 + 18, n, { size: 16, w: 800 }) + T(PW, y0 + 18, `${Math.round((1 - back) * 100)}% / ${Math.round(back * 100)}%`, { size: 18, w: 800, a: 'end', fill: back > 0.6 ? acc : INK });
    a.forEach((t, i) => g += R(i * sw + 3, base - t * 15, sw - 6, t * 15, c));
    g += R(0, base + 2, PW, 8, '#5c5850') + L(PW / 2, y0 + 30, PW / 2, base + 14, INK, 2, 'stroke-dasharray="6 4"');
    g += T(0, base + 30, 'FRONT WALL', { size: 12, fill: MID, w: 700 }) + T(PW, base + 30, 'DOORS', { size: 12, fill: MID, w: 700, a: 'end' });
  });
  return svg(340, g);
}

// M5.4 check digit worked out for this card's own number
function check(acc, code) {
  const v = {}; let n = 10; for (const c of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') { if (n % 11 === 0) n++; v[c] = n++; }
  const ch = [...code], vals = ch.map(c => /\d/.test(c) ? +c : v[c]), w = ch.map((_, i) => 2 ** i), p = vals.map((x, i) => x * w[i]), sum = p.reduce((a, b) => a + b, 0);
  const cw = PW / 10;
  let g = '';
  [['CHARACTER', ch], ['VALUE', vals], ['× WEIGHT', w], ['= ', p]].forEach(([n, arr], r) => {
    const y = 20 + r * 56;
    arr.forEach((x, i) => {
      if (r === 0) g += R(i * cw + 3, y - 4, cw - 6, 44, i < 4 ? INK : '#5c5850');
      g += T(i * cw + cw / 2, y + 27, x, { size: r === 0 ? 26 : 19, w: 800, a: 'middle', fill: r === 0 ? '#F3EEE6' : INK, font: r === 0 ? 'Anton' : 'JetBrains Mono' });
    });
  });
  const y = 270, cd = sum % 11 % 10;
  g += T(0, y, `SUM ${fmt(sum)}`, { size: 22, w: 800 }) + T(260, y, `÷ 11 → remainder ${sum % 11}`, { size: 22, w: 800 });
  g += R(PW - 120, y - 46, 110, 66, acc) + T(PW - 65, y + 8, cd, { font: 'Anton', size: 52, a: 'middle', fill: '#F3EEE6' });
  g += T(PW - 136, y, 'CHECK DIGIT', { size: 14, w: 800, a: 'end' });
  return svg(y + 28, g);
}

// M6.1 berth wait vs utilisation
function queue(acc) {
  const S = 3000 / (4 * 27) + 4, w = rho => S * 0.65 * Math.pow(rho, Math.sqrt(10) - 1) / (4 * (1 - rho));
  const l = 60, r = 30, top = 20, b = 290, X = u => l + (u - 0.4) / 0.56 * (PW - l - r), Y = h => b - Math.min(h, 100) / 100 * (b - top);
  let g = '';
  for (let h = 0; h <= 96; h += 24) g += L(l, Y(h), PW - r, Y(h), LIGHT, 1.5) + T(l - 8, Y(h) + 5, `${h} h`, { size: 13, a: 'end', fill: MID });
  [0.4, 0.5, 0.6, 0.7, 0.8, 0.9].forEach(u => g += T(X(u), b + 22, `${Math.round(u * 100)}%`, { size: 14, a: 'middle', fill: MID }));
  g += R(X(0.6), top, X(0.75) - X(0.6), b - top, '#C9E0C0', 'opacity=".6"') + T(X(0.675), top + 20, 'TARGET', { size: 13, w: 800, a: 'middle', fill: '#2F5D3A' });
  let d = ''; for (let u = 0.4; u <= 0.958; u += 0.004) d += (d ? 'L' : 'M') + X(u).toFixed(1) + ' ' + Y(w(u)).toFixed(1);
  g += `<path d="${d}" fill="none" stroke="${INK}" stroke-width="5"/>`;
  [[0.7, 'left'], [0.85, 'left'], [0.95, 'left']].forEach(([u]) => {
    const h = w(u); g += `<circle cx="${X(u)}" cy="${Y(h)}" r="8" fill="${u > 0.8 ? acc : INK}"/>` + T(X(u) - 14, Y(h) + 5, h < 48 ? `${h.toFixed(0)} h` : `${(h / 24).toFixed(1)} days`, { size: 16, w: 800, a: 'end', fill: u > 0.8 ? acc : INK });
  });
  g += T(PW - r, b + 44, 'BERTH UTILISATION', { size: 12, w: 800, a: 'end', fill: MID });
  return svg(b + 50, g);
}

// M6.2 yard capacity vs dwell
function dwell(acc) {
  const cap = d => 60 * 260 * 3.5 * 365 / d * 0.7 / 1e6;
  const D = [2, 3, 4, 5, 7, 10, 14], bw = PW / D.length;
  let g = '';
  D.forEach((d, i) => {
    const h = cap(d) / 7.2 * 260, x = i * bw + 10, on = d === 5 || d === 10;
    g += R(x, 290 - h, bw - 20, h, d === 10 ? acc : on ? INK : '#5c5850');
    g += T(x + (bw - 20) / 2, 280 - h, `${cap(d).toFixed(1)}m`, { size: 17, w: 800, a: 'middle' });
    g += T(x + (bw - 20) / 2, 314, `${d} days`, { size: 15, a: 'middle', w: on ? 800 : 400 });
  });
  g += L(0, 291, PW, 291, INK, 3);
  return svg(324, g);
}

// M6.3 demurrage tiers, cumulative cost per day
function dnd(acc) {
  const rate = d => d <= 4 ? 0 : d <= 8 ? 120 : d <= 12 ? 200 : 300;
  const N = 20, bw = PW / N; let cum = 0, g = '';
  const max = 3680, sc = 250 / max;
  for (let d = 1; d <= N; d++) {
    cum += rate(d); const h = cum * sc, x = (d - 1) * bw;
    const c = rate(d) === 0 ? LIGHT : rate(d) === 120 ? '#8C887F' : rate(d) === 200 ? INK : acc;
    g += R(x + 3, 290 - Math.max(h, 3), bw - 6, Math.max(h, 3), c);
    if (d % 4 === 0 || d === 1) g += T(x + bw / 2, 314, d, { size: 14, a: 'middle', fill: MID });
  }
  g += T(PW, 30, '$3,680', { font: 'Anton', size: 40, a: 'end', fill: acc }) + T(PW - 150, 30, 'after 20 days', { size: 15, w: 800, a: 'end' });
  [['Free · days 1–4', LIGHT], ['$120/day', '#8C887F'], ['$200/day', INK], ['$300/day', acc]].forEach(([n, c], i) => g += R(i * 200, 344, 18, 18, c) + T(i * 200 + 26, 359, n, { size: 14, w: 700 }));
  g += L(0, 291, PW, 291, INK, 3) + T(0, 314, 'DAY', { size: 13, w: 800, fill: MID });
  return svg(366, g);
}

const m4 = { paint: '#3A3D40', hi: '#F2B705' }, m5 = { paint: '#6E1F2E', hi: '#F2B705' }, m6 = { paint: '#0F5C63', hi: '#FFB000' };
module.exports = [
  { n: 4, l: 1, slug: 'every-slot-has-an-address', ...m4, tt: '45G1', meta1: 'Bay · row · tier', meta2: 'Looking forward',
    module: 'Stow the bay', headline: 'Every box has<br>an address: <em>180482.</em>', hsize: 112,
    plateTitle: 'Bay 18, cross-section', plateRight: '40-ft bay = 17 + 19',
    chart: slot('#C98A00'), src: 'Rows count out from the centreline: odd to starboard, even to port. Tiers count up in even numbers, from 82 on deck.',
    take: 'A planner in Hamburg, a crane driver in Shanghai and the chief officer <b>all mean the same slot</b> when they say 180482. That shared code is what makes a 24,000-box plan possible.' },
  { n: 4, l: 2, slug: 'first-port-on-top', ...m4, tt: '45G1', meta1: 'Rotterdam → Hamburg → Gdańsk', meta2: 'One 40-ft bay',
    module: 'Stow the bay', headline: 'First port<br><em>on top.</em> Always.', hsize: 128,
    plateTitle: 'Discharge order in one bay', plateRight: 'Top tier first',
    chart: restow('#C98A00'), src: 'Simplified. Real plans also juggle weight, stability, reefer sockets and dangerous goods.',
    take: 'A box stowed over one that leaves earlier must be <b>lifted off and put back</b>. That is a restow, and every one costs crane time and money.' },
  { n: 4, l: 3, slug: 'lost-overboard', ...m4, tt: '45G1', meta1: 'Parametric rolling', meta2: 'SOLAS reporting from 2026',
    module: 'Stow the bay', headline: '1,800 boxes.<br><em>One storm.</em>', hsize: 128,
    plateTitle: 'Containers lost overboard', plateRight: '1 square = 1 box',
    chart: lost('#C98A00'), src: 'Public casualty reports, rounded. Since January 2026 every container lost overboard must be reported.',
    take: 'Stacks fail when <b>lashing limits are exceeded</b> in heavy weather, often because a box weighed far more than declared. Good plans start with honest weights.' },
  { n: 5, l: 1, slug: 'weigh-out-or-cube-out', ...m5, tt: '45G1', meta1: '20′ standard vs 40′ high cube', meta2: '85% of space usable',
    module: 'The box', headline: 'Light cargo cubes out.<br><em>Heavy cargo weighs out.</em>', hsize: 92,
    plateTitle: 'How much cargo fits in one box', plateRight: 'Tonnes of cargo',
    chart: cubeOut('#6E1F2E'), src: 'Typical inside dimensions; road limit of 30 t gross. Individual boxes vary.',
    take: 'Tiles fill a box\'s weight limit long before its space; furniture runs out of space first. That is why <b>heavy cargo goes in 20-footers</b> and light cargo in 40-foot high cubes.' },
  { n: 5, l: 2, slug: 'weigh-it-before-it-sails', ...m5, tt: '22G1', meta1: 'SOLAS VGM', meta2: 'In force since 1 July 2016',
    module: 'The box', headline: 'Declared 14 t.<br><em>Really 17.6 t.</em>', hsize: 124,
    plateTitle: 'One export box, method 2', plateRight: 'Kilograms',
    chart: vgm('#6E1F2E'), src: 'Example shipment. Method 2 adds up cargo, packing and the box tare. Tolerance varies by country.',
    take: 'Ships are planned on declared weights. Since 2016 the shipper must <b>verify the gross mass of every box</b> before it is loaded, either by weighing it or by adding up everything inside.' },
  { n: 5, l: 3, slug: 'pack-it-so-it-stays-put', ...m5, tt: '45G1', meta1: 'CTU Code', meta2: '26 tonnes on a 40-ft floor',
    module: 'The box', headline: 'Never more than<br><em>60% in one half.</em>', hsize: 116,
    plateTitle: 'Weight along a 40-ft floor', plateRight: 'Front half / door half',
    chart: floor('#6E1F2E'), src: 'Rule of thumb from packing guides based on the IMO/ILO/UNECE CTU Code.',
    take: 'Weight bunched at one end can <b>overload an axle or tip a trailer</b>. Fill the gaps with dunnage or airbags too, so the cargo cannot gather speed when the ship rolls.' },
  { n: 5, l: 4, slug: 'the-check-digit', ...m5, tt: '22G1', meta1: 'ISO 6346', meta2: 'Owner · serial · check',
    module: 'The box', headline: 'The last digit<br>is <em>maths.</em>', hsize: 128,
    plateTitle: 'This card’s own number, checked', plateRight: 'Weights double each step',
    chart: check('#6E1F2E', 'CRSU054026'), src: 'Letters map to 10–38, skipping multiples of 11. A remainder of 10 counts as 0.',
    take: 'The 11th character catches <b>typos and swapped digits</b> before a box goes to the wrong place. Every number on this series of cards passes the check.' },
  { n: 6, l: 1, slug: 'busy-berths', ...m6, tt: '45G1', meta1: '16 calls a week · 4 berths', meta2: '3,000 moves per call',
    module: 'Ports and terminals', headline: 'Past 85% busy,<br><em>queues explode.</em>', hsize: 118,
    plateTitle: 'Average wait for a berth', plateRight: 'Queueing model',
    chart: queue('#C2410C'), src: 'Queueing approximation with random arrivals; 4 cranes per ship at 27 moves an hour.',
    take: 'Each extra call adds <b>more waiting than the one before</b>. Terminals plan for 60–75% so they can absorb late ships. Productivity is the cheapest capacity.' },
  { n: 6, l: 2, slug: 'the-yard-is-the-clock', ...m6, tt: '45G1', meta1: '60 ha · RTG yard', meta2: '70% target utilisation',
    module: 'Ports and terminals', headline: 'Double the dwell.<br><em>Halve the port.</em>', hsize: 120,
    plateTitle: 'Yearly yard capacity by dwell time', plateRight: 'Million TEU',
    chart: dwell('#C2410C'), src: 'Static capacity: ground slots × stack height × 365 ÷ dwell days × utilisation. Teaching values.',
    take: 'A terminal\'s capacity is set more by its yard than its cranes. When boxes wait <b>10 days instead of 5</b>, the same land handles half as many.' },
  { n: 6, l: 3, slug: 'demurrage', ...m6, tt: '45G1', meta1: 'One 40-ft import box', meta2: 'Example tariff',
    module: 'Ports and terminals', headline: 'Free for 4 days.<br><em>Then it bites.</em>', hsize: 120,
    plateTitle: 'Demurrage, running total', plateRight: 'Box left in the terminal',
    chart: dnd('#C2410C'), src: 'Example tariff. Real tariffs vary by carrier and port; detention runs the same way outside the terminal.',
    take: 'Demurrage runs while the full box sits in the terminal; detention while it is out and not yet back empty. US rules since 2022–24 dictate <b>what a bill must show</b>.' },
];
