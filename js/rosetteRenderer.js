import { line, text } from './svg.js';

// Foil gauge centred at (x, y), sensitive axis deg CCW from +x
const gauge = (x, y, deg) => `<g transform="translate(${x} ${y}) rotate(${-deg})"><rect x="-45" y="-26" width="90" height="52" rx="10" class="gauge"/><polyline points="-32,-17 32,-12 -32,-6 32,0 -32,6 32,12 -32,17" class="foil"/></g>`;
const path = d => `<path d="${d}" class="ray"/>`;
const labels = list => list.map(([x, y, s, c]) => text(x, y, s, c)).join('');

function rectangular() {
  return line(60, 270, 320, 270, 'ray') + line(60, 270, 60, 40, 'ray') + line(60, 270, 270, 60, 'ray') + path('M60 244H86V270')
    + gauge(175, 270, 0) + gauge(166, 164, 45) + gauge(60, 135, 90)
    + labels([[45, 292, 'O'], [335, 275, 'A'], [282, 55, 'B'], [42, 45, 'C'], [175, 315, 'εa'], [222, 185, 'εb'], [108, 120, 'εc'], [200, 345, 'Rectangular strain rosette', 'caption']]);
}
function delta() {
  return path('M60 270H340L200 27.5Z') + path('M94 270A34 34 0 0 0 77 240.6') + path('M306 270A34 34 0 0 1 323 240.6') + path('M183 57A34 34 0 0 0 217 57')
    + gauge(200, 270, 0) + gauge(130, 148.8, 60) + gauge(270, 148.8, 120)
    + labels([[45, 290, 'A'], [355, 290, 'B'], [200, 20, 'C'], [108, 250, '60°'], [292, 250, '60°'], [200, 82, '60°'], [200, 315, 'εa'], [65, 135, 'εb'], [335, 135, 'εc'], [200, 345, 'Delta strain rosette', 'caption']]);
}
export function drawRosette(svg, angles) {
  svg.setAttribute('viewBox', '0 0 400 380');
  svg.innerHTML = { 45: rectangular, 60: delta }[angles[1]]();
}
