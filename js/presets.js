// Example inputs offered in the side menu.
export const CASES = [
  { name: 'Plane stresses', kind: 'stress', in: { sx: 86, sy: -34, txy: 47, theta: 33 } },
  { name: 'Negative pure shear', kind: 'stress', in: { sx: 0, sy: 0, txy: -55, theta: 24 } },
  { name: 'Rectangular rosette', kind: 'rect', in: { ea: 620, eb: 180, ec: -240, E: 200, nu: 0.3 } },
  { name: 'Delta rosette', kind: 'delta', in: { ea: 410, eb: -95, ec: 265, E: 70, nu: 0.33 } }
];
