// Compares mathEngine with independent hand calculations (4 d.p. at each step, see README.md).
import { principal, transform, rosette } from '../js/mathEngine.js';
import { CASES } from '../js/presets.js';

// Hand values rounded to 4 decimal places at every step.
const HAND = [{"s1": 102.2168, "s2": -50.2168, "tmax": 76.2168, "p1": 19.0364, "sxr": 93.3365, "syr": -41.3365, "txyr": -35.6951}, {"s1": 55.0, "s2": -55.0, "tmax": 55.0, "p1": -45.0, "sxr": -40.8705, "syr": 40.8705, "txyr": -36.8005}, {"gxy": -20, "e1": 620.1163, "e2": -240.1163, "p1": -0.6661, "s1": 120.4575, "s2": -11.886, "tmax": 66.1718}, {"gxy": -415.6804, "e1": 493.5699, "e2": -106.9033, "p1": -21.9045, "s1": 36.0009, "s2": 4.3971, "tmax": 15.8019}];

let failed = 0;
CASES.forEach((c, n) => {
  const i = c.in;
  let got;
  if (c.kind === 'stress') {
    const t = transform(i.sx, i.sy, i.txy, i.theta);
    got = { ...principal(i.sx, i.sy, i.txy), sxr: t.sx, syr: t.sy, txyr: t.txy };
  } else got = rosette(c.kind, i.ea, i.eb, i.ec, i.E * 1000, i.nu);
  console.log(`\nCase ${n + 1}: ${c.name}`);
  for (const [key, exp] of Object.entries(HAND[n])) {
    const abs = Math.abs(got[key] - exp);
    const ok = exp === 0 ? abs < 1e-3 : abs / Math.abs(exp) < 1e-3; // within 0.1 %, allows for 4 d.p. hand rounding
    if (!ok) failed++;
    console.log(`  ${ok ? 'PASS' : 'FAIL'} ${key.padEnd(5)} hand ${exp.toFixed(4)}  app ${got[key].toFixed(4)}  abs ${abs.toExponential(1)}`);
  }
});
console.log(failed ? `\n${failed} FAILED` : '\nAll checks passed');
process.exitCode = failed ? 1 : 0;
