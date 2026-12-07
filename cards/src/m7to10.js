const { PW, INK, MID, LIGHT, fmt, T, svg, R, L, ship } = require('./charts.js');

// M7.1 spot rate, quarterly
function spot(acc) {
  const Q = ['19Q1', '19Q2', '19Q3', '19Q4', '20Q1', '20Q2', '20Q3', '20Q4', '21Q1', '21Q2', '21Q3', '21Q4', '22Q1', '22Q2', '22Q3', '22Q4', '23Q1', '23Q2', '23Q3', '23Q4', '24Q1', '24Q2', '24Q3', '24Q4', '25Q1', '25Q2', '25Q3', '25Q4', '26Q1', '26Q2', '26Q3', '26Q4'];
  const S = [1600, 1500, 1550, 1600, 1700, 1700, 2100, 4300, 8000, 10500, 14000, 13900, 13500, 11000, 7000, 2600, 1700, 1500, 1200, 2700, 3300, 7200, 6000, 4900, 2600, 2800, 2100, 2600, 2550, 4390, 3490, 3500];
  const b = 300, bw = PW / Q.length, sc = 260 / 14000;
  let g = '';
  [5000, 10000].forEach(v => g += L(0, b - v * sc, PW, b - v * sc, LIGHT, 1.5) + T(PW, b - v * sc - 6, `$${fmt(v)}`, { size: 13, a: 'end', fill: MID }));
  S.forEach((v, i) => {
    const pk = i === 10, lo = i === 18, first = i === 0;
    g += R(i * bw + 2, b - v * sc, bw - 4, v * sc, pk ? acc : lo || first ? INK : '#6b675f');
    if (pk || lo || first) g += T(first ? i * bw + 2 : i * bw + bw / 2, b - v * sc - (lo ? 30 : 10), `$${fmt(v)}`, { size: 16, w: 800, a: first ? 'start' : 'middle', fill: pk ? acc : INK });
    if (Q[i].endsWith('Q1')) g += T(i * bw + 2, b + 22, '20' + Q[i].slice(0, 2), { size: 14, w: 700 });
  });
  g += L(0, b + 1, PW, b + 1, INK, 3);
  return svg(b + 30, g);
}

// M7.2 cost per 40-ft box drawn as a container split into buckets
function buckets(acc) {
  const B = [['Cargo & equipment', 640, '#5c5850', 'boxes, empties, agencies'], ['Ship', 470, INK, 'charter or capital, crew'], ['Fuel', 248, acc, ''], ['Ports & canal', 191, MID, ''], ['Carbon', 59, '#2F5D3A', '']];
  const tot = B.reduce((a, b) => a + b[1], 0), W = PW - 8, h = 150;
  let g = R(0, 20, PW, h + 8, INK); // frame
  let x = 4;
  B.forEach(([n, v, c], i) => {
    const w = W * v / tot;
    g += R(x, 24, w - 2, h, c);
    for (let k = x + 10; k < x + w - 6; k += 14) g += L(k, 30, k, 18 + h, 'rgba(255,255,255,.12)', 3);
    g += T(x + w / 2, 24 + h / 2 + 12, `$${v}`, { font: 'Anton', size: w > 90 ? 34 : 22, a: 'middle', fill: '#F3EEE6' });
    x += w;
  });
  // corner castings
  [[0, 20], [PW - 18, 20], [0, h + 10], [PW - 18, h + 10]].forEach(([cx, cy]) => g += R(cx, cy, 18, 18, '#2a2a2a'));
  x = 4;
  B.forEach(([n, v, c, sub], i) => {
    const w = W * v / tot, y = 214 + (i % 2) * 44, cx = x + w / 2;
    g += L(cx, 24 + h + 6, cx, y - 16, INK, 1.5) + T(Math.min(Math.max(cx, 70), PW - 70), y, n.toUpperCase(), { size: 14, w: 800, a: 'middle' });
    if (sub) g += T(Math.min(Math.max(cx, 70), PW - 70), y + 17, sub, { size: 12, a: 'middle', fill: '#4a4740' });
    x += w;
  });
  return svg(282, g);
}

// M7.3 Red Sea paradox
function paradox(acc) {
  const sc = 300 / 7400, b = 320;
  const pairs = [['COST TO RUN THE LOOP', 1608, 1746, 'Suez · 11 ships', 'Cape · 14 ships', '+9%'], ['SPOT RATE', 1200, 7200, 'Q3 2023', 'Q2 2024', '×6']];
  let g = '';
  pairs.forEach(([n, a, c, la, lc, d], k) => {
    const x0 = k * 450;
    g += T(x0, 18, n, { size: 16, w: 800 });
    g += R(x0, b - a * sc, 150, a * sc, k ? INK : '#5c5850') + R(x0 + 180, b - c * sc, 150, c * sc, k ? acc : INK);
    g += T(x0 + 75, b - a * sc - 10, `$${fmt(a)}`, { size: 17, w: 800, a: 'middle' }) + T(x0 + 255, b - c * sc - 10, `$${fmt(c)}`, { size: 17, w: 800, a: 'middle', fill: k ? acc : INK });
    g += T(x0 + 75, b + 24, la, { size: 13, a: 'middle' }) + T(x0 + 255, b + 24, lc, { size: 13, a: 'middle' });
    g += T(x0 + 340, b - c * sc + (k ? 50 : 30), d, { font: 'Anton', size: k ? 64 : 40, fill: k ? acc : INK, a: 'start' });
  });
  g += L(0, b + 1, 380, b + 1, INK, 3) + L(450, b + 1, 830, b + 1, INK, 3);
  return svg(b + 32, g);
}

// M8.1 waffle of capacity share
function waffle(acc) {
  const C = [['MSC', 21.6], ['Maersk', 13.8], ['CMA CGM', 12.7], ['COSCO', 10.6], ['Hapag-Lloyd', 7.0], ['ONE', 6.3], ['Evergreen', 5.9], ['HMM', 3.1], ['Yang Ming', 2.2], ['ZIM', 2.1]];
  const cells = []; let used = 0;
  C.forEach(([n, v], i) => { const k = Math.round(used + v) - Math.round(used); for (let j = 0; j < k; j++) cells.push(i); used += v; });
  while (cells.length < 100) cells.push(-1);
  const cs = 30, gp = 4, cols = ['#C2410C', INK, '#3A3D40', '#5c5850', '#6b675f', '#7a766d', '#8a867c', '#9a968c', '#aaa69c', '#b6b2a8'];
  let g = '';
  cells.forEach((c, i) => { const col = i % 10, row = Math.floor(i / 10); g += R(col * (cs + gp), row * (cs + gp), cs, cs, c < 0 ? 'none' : cols[c], c < 0 ? `stroke="${MID}" stroke-width="2" stroke-dasharray="3 3"` : ''); });
  const lx = 10 * (cs + gp) + 40;
  C.forEach(([n, v], i) => { const y = 18 + i * 32; g += R(lx, y - 14, 18, 18, cols[i]) + T(lx + 30, y, n, { size: 16, w: i ? 400 : 800 }) + T(PW, y, `${v}%`, { size: 16, w: 800, a: 'end' }); });
  g += T(lx + 30, 18 + 10 * 32, 'Everyone else', { size: 16, fill: MID }) + T(PW, 18 + 10 * 32, '14.7%', { size: 16, w: 800, a: 'end', fill: MID });
  return svg(10 * (cs + gp), g);
}

// M8.2 alliances
function blocs(acc) {
  const A = [['Ocean Alliance', 29.2, 'CMA CGM · COSCO · Evergreen', INK], ['MSC alone', 21.6, 'MSC', acc], ['Gemini', 20.8, 'Maersk · Hapag-Lloyd', '#3A3D40'], ['Premier', 11.6, 'ONE · HMM · Yang Ming', '#6b675f'], ['Others', 16.8, 'incl. ZIM and regional lines', LIGHT]];
  let g = '', x = 0;
  A.forEach(([n, v, m, c]) => { const w = PW * v / 100; g += R(x, 0, w - 3, 80, c); g += T(x + 10, 52, `${Math.round(v)}%`, { font: 'Anton', size: 34, fill: c === LIGHT ? INK : '#F3EEE6' }); x += w; });
  A.forEach(([n, v, m, c], i) => { const y = 124 + i * 40; g += R(0, y - 15, 18, 18, c) + T(30, y, n.toUpperCase(), { size: 16, w: 800 }) + T(280, y, m, { size: 15 }); });
  return svg(124 + 4 * 40 + 10, g);
}

// M8.3 integration matrix
function matrix(acc) {
  const SEGS = ['Ships', 'Terminals', 'Forwarding', 'Air cargo', 'Inland'];
  const G = [['MSC', [2, 2, 2, 1, 2]], ['Maersk', [2, 2, 2, 1, 2]], ['CMA CGM', [2, 2, 2, 1, 1]], ['COSCO', [2, 2, 1, 0, 1]], ['Hapag-Lloyd', [2, 1, 0, 0, 1]]];
  const x0 = 170, cw = (PW - x0) / 5, rh = 52;
  let g = '';
  SEGS.forEach((s, j) => g += T(x0 + j * cw + cw / 2, 16, s.toUpperCase(), { size: 14, w: 800, a: 'middle' }));
  G.forEach(([n, v], i) => {
    const y = 34 + i * rh;
    g += T(0, y + 32, n, { size: 18, w: 800 });
    v.forEach((k, j) => {
      const cx = x0 + j * cw + cw / 2 - 30;
      g += R(cx, y + 10, 60, 30, k === 2 ? acc : k === 1 ? '#6b675f' : 'none', k === 0 ? `stroke="${MID}" stroke-width="2" stroke-dasharray="4 3"` : '');
    });
  });
  const ly = 34 + 5 * rh + 26;
  [['Major business', acc], ['Some', '#6b675f']].forEach(([n, c], i) => g += R(i * 220, ly - 14, 30, 18, c) + T(i * 220 + 40, ly, n, { size: 14, w: 700 }));
  g += R(440, ly - 14, 30, 18, 'none', `stroke="${MID}" stroke-width="2" stroke-dasharray="4 3"`) + T(480, ly, 'None', { size: 14, w: 700 });
  return svg(ly + 8, g);
}

// M9.1 paper vs eBL timeline
function race(acc) {
  const P = [['Issue', 1], ['Courier', 3], ['Bank', 2], ['Courier', 3], ['Bank', 2], ['Courier', 3], ['Surrender', 1]];
  const E = [['Issue', 1], ['', 0.1], ['Bank', 2], ['', 0.1], ['Bank', 2], ['', 0.1], ['', 0.1]];
  const x0 = 130, sc = (PW - x0 - 10) / 16, arr = 8;
  let g = '';
  for (let d = 0; d <= 16; d += 2) g += L(x0 + d * sc, 30, x0 + d * sc, 220, LIGHT, 1.5) + T(x0 + d * sc, 242, d, { size: 13, a: 'middle', fill: MID });
  g += T(PW, 264, 'DAYS AFTER SAILING', { size: 12, w: 800, a: 'end', fill: MID });
  [[P, 'PAPER', 50], [E, 'eBL', 140]].forEach(([S, n, y], k) => {
    g += T(0, y + 30, n, { size: 20, w: 800 });
    let x = 0;
    S.forEach(([lab, d], i) => { g += R(x0 + x * sc, y, Math.max(3, d * sc - 3), 46, /Courier/.test(lab) ? (k ? INK : acc) : /Bank/.test(lab) ? '#5c5850' : INK); if (d >= 2) g += T(x0 + x * sc + d * sc / 2, y + 29, lab.toUpperCase(), { size: 13, w: 800, a: 'middle', fill: '#F3EEE6' }); x += d; });
    g += T(x0 + x * sc, y - 8, `ready day ${x.toFixed(0)}`, { size: 15, w: 800, a: 'end' });
  });
  g += L(x0 + arr * sc, 22, x0 + arr * sc, 222, acc, 4) + T(x0 + arr * sc + 8, 22, 'SHIP ARRIVES · DAY 8', { size: 14, w: 800, fill: acc });
  return svg(270, g);
}

// M9.2 CII grade by speed
function cii(acc) {
  const D = [[12, 'A'], [14, 'A'], [16, 'C'], [18, 'D'], [20, 'E'], [22, 'E']];
  const col = { A: '#1F7A3A', B: '#6DA544', C: '#C9A227', D: '#D9731C', E: '#B3261E' };
  const cw = PW / 6;
  let g = '';
  D.forEach(([k, gr], i) => {
    const x = i * cw;
    g += R(x + 4, 20, cw - 8, 200, col[gr]);
    g += T(x + cw / 2, 160, gr, { font: 'Anton', size: 120, a: 'middle', fill: '#F3EEE6' });
    g += T(x + cw / 2, 250, `${k} kn`, { size: 20, w: 800, a: 'middle' });
  });
  g += T(0, 286, 'AVERAGE SEA SPEED OF ONE 15,000 TEU SHIP, 2026 RATING', { size: 13, w: 800, fill: MID });
  return svg(296, g);
}

// M9.3 EU ETS phase-in and FuelEU targets
function eu(acc) {
  let g = T(0, 16, 'EU ETS · SHARE OF EMISSIONS PAID FOR', { size: 15, w: 800 });
  [[2024, 40], [2025, 70], [2026, 100]].forEach(([y, v], i) => {
    const x = i * 140, h = v * 1.4;
    g += R(x, 200 - h, 110, h, i === 2 ? acc : INK) + T(x + 55, 190 - h, `${v}%`, { size: 20, w: 800, a: 'middle' }) + T(x + 55, 224, y, { size: 15, a: 'middle', w: 700 });
  });
  const x0 = 470, sc = (PW - x0) / 30, Y = v => 200 - v * 1.9;
  g += T(x0, 16, 'FUELEU · GHG INTENSITY CUT', { size: 15, w: 800 });
  const F = [[2025, 2], [2030, 6], [2035, 14.5], [2040, 31], [2045, 62], [2050, 80]];
  let d = '';
  F.forEach(([y, v], i) => {
    const x = x0 + (y - 2025) * sc + 4;
    const nx = i < F.length - 1 ? x0 + (F[i + 1][0] - 2025) * sc + 4 : x + 5 * sc;
    g += R(x, Y(v), nx - x - 4, 200 - Y(v), i === F.length - 1 ? acc : '#5c5850');
    g += T(x + (nx - x - 4) / 2, Y(v) - 8, `${v}%`, { size: 14, w: 800, a: 'middle' });
    g += T(x + (nx - x - 4) / 2, 224, `’${String(y).slice(2)}`, { size: 14, a: 'middle', w: 700 });
  });
  g += L(0, 201, 400, 201, INK, 3) + L(x0, 201, PW, 201, INK, 3);
  return svg(236, g);
}

// Game: the loop ring
function ring(acc) {
  let g = '';
  [[11, 'VIA SUEZ', 210, INK], [14, 'VIA THE CAPE', 650, acc]].forEach(([n, lab, cx, c]) => {
    const cy = 170, r = 130;
    g += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c}" stroke-width="4" stroke-dasharray="10 8"/>`;
    for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / n, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a); g += `<g transform="translate(${x},${y}) rotate(${a * 180 / Math.PI + 90})">${ship(-22, -17, i === 0 ? acc : INK)}</g>`; }
    g += T(cx, cy - 4, n, { font: 'Anton', size: 84, a: 'middle', fill: c }) + T(cx, cy + 30, 'SHIPS', { size: 16, w: 800, a: 'middle' });
    g += T(cx, cy + r + 54, lab, { size: 17, w: 800, a: 'middle' });
  });
  g += T(PW / 2 - 6, 175, '→', { font: 'Anton', size: 40, a: 'middle', fill: INK });
  return svg(360, g);
}

const m7 = { paint: '#B4501B', hi: '#FFE14D' }, m8 = { paint: '#1C2430', hi: '#F2B705' }, m9 = { paint: '#4B5A2A', hi: '#D7F25A' };
module.exports = [
  { n: 7, l: 1, slug: 'market-rollercoaster', ...m7, tt: '45G1', meta1: 'Shanghai → Rotterdam · 40 ft', meta2: '2019 → Nov 2026',
    module: 'The price of a box', headline: '$1,600. $14,000.<br><em>$1,200.</em> Same box.', hsize: 108,
    plateTitle: 'Spot rate per 40-ft box', plateRight: 'Quarterly',
    chart: spot('#B4501B'), src: 'Drewry WCI Shanghai–Rotterdam, one reading near each quarter end, rounded. Not for trading.',
    take: 'The ship, the route and the cargo did not change. <b>Supply and demand did</b>. A new ship takes two to three years to build, so when demand outruns the fleet, rates multiply.' },
  { n: 7, l: 2, slug: 'where-the-money-goes', ...m7, tt: '45G1', meta1: 'Asia–Europe via Suez · 11 ships', meta2: '14,000 TEU ship · teaching model',
    module: 'The price of a box', headline: '$1,608 to move<br>one box. <em>Here’s why.</em>', hsize: 112,
    plateTitle: 'Cost per loaded 40-ft box', plateRight: 'Round-trip average',
    chart: buckets('#B4501B'), src: 'Teaching voyage model: fuel $550/t, EUA €75, 90% full eastbound, 55% westbound. Not a carrier’s actual costs.',
    take: 'The ship sails on Tuesday whether it is full or not, so <b>almost every cost is fixed before the first booking</b>. That is why rates can sink to the cost of one more box.' },
  { n: 7, l: 3, slug: 'red-sea-paradox', ...m7, tt: '45G1', meta1: 'Bab-el-Mandeb', meta2: 'Dec 2023 →',
    module: 'The price of a box', headline: 'Cost up 9%.<br><em>Price up 6×.</em>', hsize: 128,
    plateTitle: 'The Red Sea paradox', plateRight: 'Per 40-ft box',
    chart: paradox('#B4501B'), src: 'Cost from the same teaching voyage model at its cheapest speed; spot rates from Drewry WCI, quarterly.',
    take: 'Going round Africa cost carriers a little more. But every loop needed extra ships, and those ships vanished from the market. <b>Prices follow capacity, not cost.</b>' },
  { n: 8, l: 1, slug: 'who-owns-the-fleet', ...m8, tt: '45G1', meta1: 'Share of world capacity', meta2: 'June 2026',
    module: 'Who runs the ships', headline: 'Ten lines.<br><em>85% of the fleet.</em>', hsize: 124,
    plateTitle: 'Container capacity by operator', plateRight: '1 square = 1%',
    chart: waffle('#C2410C'), src: 'Alphaliner, as reported in the trade press, June 2026. Rounded; changes every month.',
    take: 'MSC alone runs <b>more than one in five</b> of the world’s container slots. Decades of mergers turned dozens of lines into a handful of groups.' },
  { n: 8, l: 2, slug: 'alliances-2025', ...m8, tt: '45G1', meta1: 'Vessel-sharing agreements', meta2: 'Since February 2025',
    module: 'Who runs the ships', headline: 'Rivals that<br><em>share ships.</em>', hsize: 128,
    plateTitle: 'Fleet share by alliance', plateRight: 'June 2026',
    chart: blocs('#C2410C'), src: 'Sum of members’ global capacity shares. Alliances cover the main east–west trades, not every route.',
    take: 'A weekly Asia–Europe loop needs a dozen big ships. Few lines can fill that alone, so they pool ships and swap slots, but <b>still sell and price separately</b>.' },
  { n: 8, l: 3, slug: 'beyond-the-ocean', ...m8, tt: '45G1', meta1: 'Terminals · forwarding · air', meta2: 'After the 2021–22 windfall',
    module: 'Who runs the ships', headline: 'Shipping lines<br><em>want the whole trip.</em>', hsize: 108,
    plateTitle: 'What each group owns besides ships', plateRight: '2026',
    chart: matrix('#C2410C'), src: 'Simplified from company reports. Size of each business varies widely.',
    take: 'Record profits bought terminals, forwarders and even airlines. The aim: <b>depend less on a freight rate that swings 10×</b>. Hapag-Lloyd stays close to pure shipping on purpose.' },
  { n: 9, l: 1, slug: 'paper-vs-ebl', ...m9, tt: '45G1', meta1: 'Letter of credit · 7-day voyage', meta2: 'DCSA: 100% eBL by 2030',
    module: 'Paper and carbon', headline: 'The ship<br><em>beats the paper.</em>', hsize: 124,
    plateTitle: 'Bill of lading vs ship arrival', plateRight: 'Illustrative timings',
    chart: race('#7A8F2E'), src: 'Three courier hand-overs of 3 days and two bank checks of 2 days. Banks still check an eBL.',
    take: 'On short routes the box waits a week for its paperwork, running up storage. An electronic bill of lading moves <b>the same legal rights in minutes</b>.' },
  { n: 9, l: 2, slug: 'carbon-grade', ...m9, tt: '45G1', meta1: 'IMO CII, A to E', meta2: 'Required level tightens yearly',
    module: 'Paper and carbon', headline: 'Same ship.<br><em>A or E</em>, your pick.', hsize: 124,
    plateTitle: 'Carbon Intensity Indicator by speed', plateRight: '2026',
    chart: cii('#7A8F2E'), src: 'Simplified fuel model against the container-ship reference line; 110 days a year in port.',
    take: 'An E once, or D three years running, means an <b>approved plan to improve</b>. The fastest and cheapest lever: slow down.' },
  { n: 9, l: 3, slug: 'carbon-has-a-price', ...m9, tt: '45G1', meta1: 'EU ETS · FuelEU Maritime', meta2: 'IMO net zero ~2050',
    module: 'Paper and carbon', headline: 'Carbon now<br><em>has an invoice.</em>', hsize: 124,
    plateTitle: 'The EU’s two rules for ships', plateRight: 'Phase-in',
    chart: eu('#7A8F2E'), src: 'EU ETS covers all CO₂ on intra-EU voyages and half on voyages in or out. FuelEU cuts are vs a 2020 baseline.',
    take: 'From 2026 lines pay for <b>every tonne</b> covered by the EU ETS, and pass it on as a surcharge. The IMO’s global fuel standard is still being negotiated.' },
  { n: 10, l: 1, game: true, slug: 'run-the-loop', paint: '#151515', hi: '#F2B705', tt: '45G1', meta1: 'Shanghai → Rotterdam · weekly', meta2: 'Ships needed = round trip ÷ 7',
    module: 'Run the loop', headline: 'One ship leaves Shanghai.<br><em>Every week.</em>', hsize: 86,
    plateTitle: 'Ships needed = round trip ÷ 7 days', plateRight: '15,000 TEU ships',
    chart: ring('#C98A00'), src: 'Shanghai–Rotterdam at 16 knots with 21 port days per round trip. Via the Cape adds about 3,500 nm each way.',
    take: 'A weekly departure needs one ship for every 7 days of round trip. Speed, route and port time all move that number, which is why <b>every card in this series comes back to ships</b>.' },
];
