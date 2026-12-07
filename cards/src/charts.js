// SVG chart helpers for the riveted plate. Ink is near-black on aluminium grey.
const PW = 868, INK = '#141414', MID = '#8C887F', LIGHT = '#BDB8AD';
const fmt = n => n.toLocaleString('en-US');
const T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font || 'JetBrains Mono'}" font-size="${o.size || 16}" font-weight="${o.w || 400}" text-anchor="${o.a || 'start'}" fill="${o.fill || INK}"${o.ls ? ` letter-spacing="${o.ls}"` : ''}>${t}</text>`;
const svg = (h, body) => `<svg width="${PW}" height="${h}" viewBox="0 0 ${PW} ${h}">${body}</svg>`;
const R = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" fill="${fill}" ${extra}/>`;
const L = (x1, y1, x2, y2, st = INK, sw = 2, extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${st}" stroke-width="${sw}" ${extra}/>`;
const ship = (x, y, fill, s = 1) => `<g transform="translate(${x},${y}) scale(${s})" fill="${fill}"><path d="M0 18 L44 18 L39 30 L5 30 Z"/><rect x="6" y="9" width="26" height="8"/><rect x="34" y="3" width="7" height="14"/></g>`;
module.exports = { PW, INK, MID, LIGHT, fmt, T, svg, R, L, ship };
