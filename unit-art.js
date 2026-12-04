// Chalk sketches for the unit headers on the contents page.
'use strict';
(() => {
  let k = 0;
  const P = (d, cls = '', extra = '') => `<path class="d ${cls}" pathLength="1" style="--k:${k++}" d="${d}" ${extra}/>`;
  const Tx = (x, y, s, size = 24, cls = '', anchor = 'start') => `<text class="t ${cls}" style="--k:${k++}" x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}">${s}</text>`;
  const C = (cx, cy, r, cls = '') => `<circle class="d ${cls}" pathLength="1" style="--k:${k++}" cx="${cx}" cy="${cy}" r="${r}"/>`;
  const reset = s => { k = 0; return s; };

  window.UNIT_ART = [
    reset(
      P('M230 148 Q300 68 370 148') +
      P('M320 148 Q410 42 500 148', 'a') +
      P('M430 148 Q505 82 570 148') +
      C(515, 55, 22, 'a') +
      P('M240 148 H575', 'faint') +
      Tx(250, 52, '山中相送罷 · 空山松子落', 22)
    ),
  ];
})();
