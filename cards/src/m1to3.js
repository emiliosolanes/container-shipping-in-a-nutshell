const { PW, INK, MID, LIGHT, fmt, T, svg, R, L, ship } = require('./charts.js');

// M1.2 discharge race: 10,000 t, 5 gangs at 22 t/gang-hour on 16 h shifts vs 2 cranes x 26 moves/h x 14 t
function race(acc) {
  const maxH = 132, x0 = 0, sc = (PW - 10) / maxH;
  let g = '';
  for (let d = 0; d <= 5; d++) { g += L(d * 24 * sc, 28, d * 24 * sc, 176, LIGHT, 2) + T(d * 24 * sc + 4, 194, `DAY ${d + 1}`, { size: 13, fill: MID, w: 700 }); }
  g += T(0, 22, 'BREAK-BULK · 5 DOCK GANGS', { size: 18, w: 800 });
  const bbEnd = 5 * 24 + 10000 % 1760 / 110;
  for (let d = 0; d < 6; d++) { const a = d * 24, b = Math.min(a + 16, bbEnd); if (b > a) g += R(a * sc, 34, (b - a) * sc - 1, 34, INK); if (b === a + 16 && d < 5) g += R(b * sc, 46, 8 * sc - 1, 10, LIGHT); }
  g += T(PW, 22, `${(bbEnd / 24).toFixed(1)} days`, { size: 20, w: 800, a: 'end' });
  g += T(0, 120, 'CONTAINERS · 2 QUAY CRANES', { size: 18, w: 800 });
  const ct = 10000 / (2 * 26 * 14);
  g += R(0, 132, ct * sc, 34, acc);
  g += T(ct * sc + 14, 157, `${ct.toFixed(0)} hours`, { size: 20, w: 800 });
  g += T(0, 228, 'Grey gaps = nights off. Gangs worked two 8-hour shifts; cranes run around the clock.', { size: 14, fill: '#4a4740' });
  return svg(236, g);
}

// M1.3 freight share of shop price at $2,000 per 40-ft box
function shopPrice(acc) {
  const P = [['Sneakers', 4500, 90, 'pair'], ['T-shirt', 20000, 15, 'shirt'], ['55" TV', 350, 500, 'TV'], ['Coffee machine', 1200, 120, 'machine'], ['Wine', 13000, 9, 'bottle']];
  let g = '';
  P.forEach(([n, per, price], i) => {
    const y = i * 66, f = 2000 / per, sh = f / price;
    g += T(0, y + 18, n.toUpperCase(), { size: 17, w: 800 });
    g += T(PW, y + 18, `$${f < 1 ? f.toFixed(2) : f.toFixed(2)} of $${price} · ${(sh * 100).toFixed(1)}%`, { size: 17, a: 'end' });
    g += R(0, y + 28, PW, 22, LIGHT);
    g += R(0, y + 28, Math.max(4, PW * sh), 22, acc);
  });
  return svg(5 * 66 - 10, g);
}

// M1.4 lane imbalance, diverging bars (million TEU a year)
function lanes(acc) {
  const D = [['Transpacific', 24, 6], ['Asia–Europe', 17, 7], ['Asia–ME & India', 9, 5], ['Asia–Latin America', 7, 3], ['Transatlantic', 5.5, 3], ['Asia–Africa', 4.5, 1.5]];
  const cx = 290, sc = (PW - cx - 150) / 24, sc2 = sc;
  let g = T(cx - 10, 16, '◂ RETURN', { size: 14, w: 800, a: 'end', fill: MID }) + T(cx + 10, 16, 'BUSY DIRECTION ▸', { size: 14, w: 800 });
  D.forEach(([n, a, b], i) => {
    const y = 34 + i * 50;
    g += T(0, y + 22, n, { size: 16, w: 700 });
    g += R(cx - b * sc2, y + 4, b * sc2, 28, MID);
    g += R(cx, y + 4, a * sc, 28, acc);
    g += T(cx + a * sc + 10, y + 25, `${a}m · ${(a / b).toFixed(1)}:1`, { size: 15, w: 800 });
  });
  g += L(cx, 26, cx, 34 + 6 * 50, INK, 3);
  return svg(34 + 6 * 50 + 4, g);
}

// M2.2 shocks timeline
function shocks(acc) {
  const EV = [[2, 2020.2, 2020.45, 'Lockdowns'], [1, 2020.8, 2022.4, 'Port congestion'], [0, 2021.22, 2021.25, 'Ever Given'], [1, 2021.4, 2021.5, 'Yantian'], [1, 2022.25, 2022.42, 'Shanghai lockdown'], [0, 2023.5, 2024.6, 'Panama drought'], [0, 2023.9, 2026.5, 'Red Sea diversions'], [1, 2024.23, 2024.45, 'Baltimore bridge'], [1, 2024.75, 2024.79, 'US port strike'], [2, 2025.1, 2025.8, 'Tariff swings'], [0, 2026.2, 2026.55, 'Hormuz crisis'], [0, 2026.5, 2026.9, 'Suez return']];
  const t0 = 2020, t1 = 2027, X = t => (t - t0) / (t1 - t0) * PW, rh = 26, col = [acc, INK, MID];
  let g = '';
  for (let y = t0; y <= t1; y++) { g += L(X(y), 0, X(y), EV.length * rh + 4, LIGHT, 2); if (y < t1) g += T(X(y) + 4, EV.length * rh + 26, y, { size: 15, w: 700 }); }
  EV.forEach(([r, a, b, n], i) => {
    const y = i * rh + 4, xa = X(a), w = Math.max(8, X(b) - xa);
    g += R(xa, y, w, 18, col[r]);
    const right = xa + w + 8 + n.length * 9.6 < PW;
    g += T(right ? xa + w + 8 : xa - 8, y + 15, n, { size: 15, w: 700, a: right ? 'start' : 'end' });
  });
  const ly = EV.length * rh + 52;
  [['Canals and straits', acc], ['Ports', INK], ['Demand and policy', MID]].forEach(([n, c], i) => { g += R(i * 270, ly - 13, 16, 16, c) + T(i * 270 + 24, ly, n, { size: 15 }); });
  return svg(ly + 6, g);
}

// M2.3 safety stock in boxes
function safety(acc) {
  const S = [['Normal Suez service', 3, '±3 days'], ['Diverted via the Cape', 8, '±8 days'], ['Congested, 2021-style', 12, '±12 days']];
  let g = '';
  S.forEach(([n, sd, lab], i) => {
    const y = i * 100, boxes = 1.65 * 10 / 7 * sd, val = boxes * 80000;
    g += T(0, y + 18, n.toUpperCase(), { size: 17, w: 800 }) + T(PW, y + 18, `${lab} → ${boxes.toFixed(0)} boxes · $${(val / 1e6).toFixed(1)}m`, { size: 17, a: 'end', w: i ? 800 : 400 });
    for (let k = 0; k < Math.round(boxes); k++) { const c = k % 15, r = Math.floor(k / 15); g += R(c * 58, y + 30 + r * 26, 54, 22, i === 0 ? INK : acc) + L(c * 58 + 27, y + 32 + r * 26, c * 58 + 27, y + 50 + r * 26, '#D8D4CB', 1.5); }
  });
  return svg(300, g);
}

// M3.1 cube law: fuel per Asia-Europe voyage vs speed
function cube(acc) {
  const fDay = v => 220 * Math.pow(v / 22, 3) + 6, voy = v => fDay(v) * 11000 / (v * 24), ships = v => Math.ceil((2 * 11000 / (v * 24) + 21) / 7);
  const l = 70, b = 300, top = 20, X = v => l + (v - 12) / 10 * (PW - l - 50), Y = f => b - f / 5500 * (b - top);
  let g = '';
  for (let f = 0; f <= 5000; f += 1000) g += L(l, Y(f), PW - 30, Y(f), LIGHT, 1.5) + T(l - 10, Y(f) + 5, fmt(f), { size: 14, a: 'end', fill: MID });
  let d = ''; for (let v = 12; v <= 22.001; v += 0.1) d += (d ? 'L' : 'M') + X(v).toFixed(1) + ' ' + Y(voy(v)).toFixed(1);
  g += `<path d="${d}" fill="none" stroke="${INK}" stroke-width="5"/>`;
  [12, 14, 16, 18, 20, 22].forEach(v => {
    const hl = v === 16 || v === 22;
    g += `<circle cx="${X(v)}" cy="${Y(voy(v))}" r="${hl ? 10 : 6}" fill="${hl ? acc : INK}"/>`;
    g += T(X(v), b + 26, `${v} kn`, { size: 15, a: 'middle', w: 700 });
    g += T(X(v), Y(voy(v)) - 18, `${fmt(Math.round(voy(v) / 10) * 10)} t`, { size: 15, a: 'middle', w: hl ? 800 : 400 });
    g += T(X(v), b + 48, `${ships(v)} ships`, { size: 13, a: 'middle', fill: MID });
  });
  g += T(l + 10, 14, 'TONNES OF FUEL PER VOYAGE', { size: 13, w: 800, fill: MID });
  return svg(b + 56, g);
}

// M3.2 cross-sections against canal limits
function sections(acc) {
  const S = [['4,500 TEU', 32.2, 12, 'Old Panamax'], ['14,000 TEU', 51, 19, 'Neopanamax'], ['24,000 TEU', 61.5, 24, 'Too wide for Panama']];
  const px = 11.5, cx = PW / 2, lim = [[32.3, 'OLD LOCKS 32.3 m'], [51.25, 'NEW LOCKS 51.25 m']];
  let g = '';
  lim.forEach(([w, n], i) => {
    const xl = cx - w / 2 * px, xr = cx + w / 2 * px;
    g += L(xl, 10, xl, 330, i ? acc : INK, 3, 'stroke-dasharray="8 6"') + L(xr, 10, xr, 330, i ? acc : INK, 3, 'stroke-dasharray="8 6"');
    g += L(i * 330, 352, i * 330 + 40, 352, i ? acc : INK, 3, 'stroke-dasharray="8 6"') + T(i * 330 + 50, 357, i ? 'NEW PANAMA LOCKS (2016) 51.25 m' : 'OLD LOCKS 32.3 m', { size: 14, w: 800, fill: i ? acc : INK });
  });
  S.forEach(([n, B, rows, cls], i) => {
    const y = 30 + i * 100, w = B * px, x = cx - w / 2, bw = w / rows;
    g += `<path d="M${x} ${y + 30} L${x + w} ${y + 30} L${x + w - 12} ${y + 70} L${x + 12} ${y + 70} Z" fill="${INK}"/>`;
    for (let k = 0; k < rows; k++) for (let t = 0; t < 2; t++) g += R(x + k * bw + 1, y + 30 - (t + 1) * 13, bw - 2, 11, i === 2 ? acc : '#5c5850');
    g += T(cx, y + 56, `${n} · ${rows} ROWS`, { size: 15, w: 800, a: 'middle', fill: '#F3EEE6' });
  });
  return svg(366, g);
}

// M3.3 own vs charter, per day
function charter(acc) {
  const cap = 120e6 * 0.06 / (1 - Math.pow(1.06, -25)) / 365, own = cap + 10000, hire = 50000, sc = (PW - 180) / 52000;
  let g = '';
  g += T(0, 30, 'OWN', { size: 20, w: 800 });
  g += R(120, 8, cap * sc, 36, INK) + R(120 + cap * sc, 8, 10000 * sc, 36, MID);
  g += T(120 + own * sc + 12, 34, `$${fmt(Math.round(own / 100) * 100)}`, { size: 18, w: 800 });
  g += T(120, 64, `capital $${fmt(Math.round(cap / 100) * 100)} + crew, repairs, insurance $10,000`, { size: 13, fill: '#4a4740' });
  g += T(0, 120, 'CHARTER', { size: 20, w: 800 });
  g += R(120, 98, hire * sc, 36, acc);
  g += T(120 + hire * sc + 12, 124, '$50,000', { size: 18, w: 800 });
  g += L(120 + own * sc, 92, 120 + own * sc, 140, INK, 2, 'stroke-dasharray="4 4"');
  g += T(120 + own * sc + (hire - own) * sc / 2, 160, `+$${fmt(Math.round((hire - own) / 100) * 100)} a day for flexibility`, { size: 14, w: 800, a: 'middle', fill: acc });
  // fleet split
  g += T(0, 214, 'WHO OWNS THE WORLD’S CONTAINER CAPACITY', { size: 14, w: 800 });
  g += R(0, 228, PW / 2 - 2, 46, INK) + R(PW / 2 + 2, 228, PW / 2 - 2, 46, acc);
  g += T(16, 258, 'THE LINES ~50%', { size: 17, w: 800, fill: '#D8D4CB' }) + T(PW / 2 + 18, 258, 'INDEPENDENT OWNERS ~50%', { size: 17, w: 800, fill: '#F3EEE6' });
  return svg(284, g);
}

module.exports = [
  { n: 1, l: 2, slug: 'discharge-race', paint: '#9C3A22', hi: '#F2B705', tt: '22G1', meta1: '10,000 tonnes of mixed cargo', meta2: 'Sacks and slings vs boxes',
    module: 'Why the box won', headline: '5½ days by hand.<br><em>14 hours</em> in boxes.', hsize: 112,
    plateTitle: 'Time to discharge one ship', plateRight: 'Hours',
    chart: race('#9C3A22'), src: 'Teaching model: 22 t per gang-hour; 26 crane moves per hour at ~14 t per 20-ft box. Real ports varied widely.',
    take: 'Before the box, a ship could spend <b>as long in port as at sea</b>. The box turned thousands of awkward items into one thing a crane lifts in about two minutes.' },
  { n: 1, l: 3, slug: 'shop-price', paint: '#9C3A22', hi: '#F2B705', tt: '45G1', meta1: 'Asia → North Europe', meta2: '$2,000 per 40-ft box',
    module: 'Why the box won', headline: '44 cents to ship<br><em>a $90 pair</em> of sneakers.', hsize: 108,
    plateTitle: 'Ocean freight inside the shop price', plateRight: 'Per unit',
    chart: shopPrice('#9C3A22'), src: 'Typical loads per 40-ft box and rounded shop prices. 4,500 pairs of sneakers fit in one box.',
    take: 'Moving a product across the world usually costs <b>a few percent of its price, or less</b>. That is why factories can sit wherever labour and parts are cheapest.' },
  { n: 1, l: 4, slug: 'trade-imbalance', paint: '#9C3A22', hi: '#F2B705', tt: '45G1', meta1: 'Full boxes per year', meta2: 'Approx. 2024–25',
    module: 'Why the box won', headline: '4 boxes go east.<br><em>1 comes back</em> full.', hsize: 116,
    plateTitle: 'Main trade lanes', plateRight: 'Million TEU a year',
    chart: lanes('#9C3A22'), src: 'Rounded from public industry estimates for 2024–2025. Lanes and region boundaries are simplified.',
    take: 'Almost every long lane is lopsided. Empty boxes have to go home anyway, so <b>rates in the weak direction collapse</b>: any paying cargo beats an empty.' },
  { n: 2, l: 2, slug: 'six-years-of-shocks', paint: '#1E3E8C', hi: '#FF6A3D', tt: '45G1', meta1: '2020 → 2026', meta2: 'Canals · ports · policy',
    module: 'Chokepoints', headline: 'Six years.<br><em>Twelve shocks.</em>', hsize: 128,
    plateTitle: 'Disruptions to container shipping', plateRight: '2020–2026',
    chart: shocks('#D9481C'), src: 'Dates approximate. Bars show how long each disruption lasted.',
    take: 'Almost every shock worked the same way. Ships or boxes got stuck, effective capacity fell, and <b>spot rates jumped far more than costs</b>.' },
  { n: 2, l: 3, slug: 'safety-stock', paint: '#1E3E8C', hi: '#FF6A3D', tt: '45G1', meta1: '10 boxes sold a week', meta2: '$80,000 of goods per box · 95%',
    module: 'Chokepoints', headline: 'Uncertainty<br><em>costs more</em> than distance.', hsize: 112,
    plateTitle: 'Safety stock an importer must hold', plateRight: '1 block = 1 box',
    chart: safety('#D9481C'), src: 'Textbook rule: safety stock = z × weekly demand × transit variability, simplified. 95% service level.',
    take: 'If a shipment can arrive anywhere between day 30 and day 50, you hold extra stock. When transit swings go from ±3 to ±12 days, <b>stock quadruples</b>.' },
  { n: 3, l: 1, slug: 'speed-is-fuel', paint: '#2F5D3A', hi: '#F2B705', tt: '45G1', meta1: 'Asia–Europe · 11,000 nm', meta2: '~15,000 TEU ship',
    module: 'The ship', headline: 'Slow down 6 knots.<br><em>Burn 45% less.</em>', hsize: 112,
    plateTitle: 'Fuel for one voyage, by speed', plateRight: 'Cube law',
    chart: cube('#2F5D3A'), src: 'Fuel per day rises with the cube of speed. Ships needed for a weekly loop with 21 port days.',
    take: 'Fuel per day roughly <b>halves from 20 to 16 knots</b>. The catch is that a slower loop needs more ships to keep a weekly departure. After 2008, lines slowed down and soaked up spare ships.' },
  { n: 3, l: 2, slug: 'size-against-limits', paint: '#2F5D3A', hi: '#F2B705', tt: '45G1', meta1: 'Panama · Suez · cranes', meta2: 'Beam sets the rows',
    module: 'The ship', headline: 'Ships grew<br><em>to fit the locks.</em>', hsize: 124,
    plateTitle: 'Cross-section, drawn to scale', plateRight: 'Beam vs Panama locks',
    chart: sections('#2F5D3A'), src: 'Typical beams per size class. A container row is about 2.5 m wide.',
    take: 'Width decides how many boxes sit side by side. A 24,000 TEU ship is <b>24 rows wide</b>: it fits Suez but not Panama, and only ports with the biggest cranes can reach across it.' },
  { n: 3, l: 3, slug: 'own-or-charter', paint: '#2F5D3A', hi: '#F2B705', tt: '45G1', meta1: '$120m newbuild · 6% · 25 years', meta2: 'Time charter',
    module: 'The ship', headline: 'Half the fleet<br><em>is rented.</em>', hsize: 128,
    plateTitle: 'Daily cost of one ship', plateRight: 'Before tax',
    chart: charter('#2F5D3A'), src: 'Simple annuity model. Charter rate is a model input, not a market quote.',
    take: 'Lines pay a premium to charter because <b>a chartered ship can be handed back</b> in a slump. An owned ship keeps charging its capital cost for 20 years or more.' },
];
