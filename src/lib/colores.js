// Colores de cada edición, tomados de la bandera del país.
// franja: colores de la bandera en orden; base: color principal para acentos.
// El acento se oscurece (modo claro) o aclara (modo oscuro) hasta tener contraste 5:1 o más.
const B = {
  us: [['#B22234', '#FFFFFF', '#3C3B6E'], '#3C3B6E'],
  mx: [['#006847', '#FFFFFF', '#CE1126'], '#006847'],
  ca: [['#D80621', '#FFFFFF', '#D80621'], '#D80621'],
  br: [['#009739', '#FEDD00', '#012169'], '#009739'],
  co: [['#FCD116', '#FCD116', '#003893', '#CE1126'], '#003893'],
  pe: [['#D91023', '#FFFFFF', '#D91023'], '#D91023'],
  cl: [['#0039A6', '#FFFFFF', '#D52B1E'], '#0039A6'],
  ec: [['#FFDD00', '#FFDD00', '#034EA2', '#ED1C24'], '#034EA2'],
  bo: [['#D52B1E', '#F9E300', '#007934'], '#007934'],
  ar: [['#74ACDF', '#FFFFFF', '#F6B40E', '#FFFFFF', '#74ACDF'], '#4A86C5'],
  ve: [['#FFCC00', '#00247D', '#CF142B'], '#00247D'],
  uy: [['#0038A8', '#FFFFFF', '#FCD116', '#FFFFFF', '#0038A8'], '#0038A8'],
  py: [['#D52B1E', '#FFFFFF', '#0038A8'], '#D52B1E'],
  gt: [['#4997D0', '#FFFFFF', '#4997D0'], '#2A6FA8'],
  pa: [['#DA121A', '#FFFFFF', '#072357'], '#072357'],
  gy: [['#009E49', '#FCD116', '#CE1126', '#000000'], '#009E49'],
  jm: [['#009B3A', '#FED100', '#000000'], '#009B3A'],
  sr: [['#377E3F', '#FFFFFF', '#B40A2D', '#ECC81D', '#B40A2D', '#FFFFFF', '#377E3F'], '#377E3F'],
  bz: [['#CE1126', '#003F87', '#003F87', '#003F87', '#CE1126'], '#003F87'],
  hn: [['#0073CF', '#FFFFFF', '#0073CF'], '#0073CF'],
  sv: [['#0047AB', '#FFFFFF', '#0047AB'], '#0047AB'],
  ni: [['#0067C6', '#FFFFFF', '#0067C6'], '#0067C6'],
  cr: [['#002B7F', '#FFFFFF', '#CE1126', '#CE1126', '#FFFFFF', '#002B7F'], '#CE1126'],
  cu: [['#002A8F', '#FFFFFF', '#CB1515', '#FFFFFF', '#002A8F'], '#002A8F'],
  do: [['#002D62', '#FFFFFF', '#CE1126'], '#CE1126'],
  ht: [['#00209F', '#D21034'], '#00209F'],
  bs: [['#00778B', '#FFC72C', '#00778B', '#000000'], '#00778B'],
  bb: [['#00267F', '#FFC726', '#00267F'], '#00267F'],
  tt: [['#DA1A35', '#FFFFFF', '#000000', '#FFFFFF', '#DA1A35'], '#DA1A35'],
  ag: [['#000000', '#0072C6', '#FFFFFF', '#CE1126', '#FCD116'], '#CE1126'],
  dm: [['#006B3F', '#FCD116', '#000000', '#FFFFFF', '#D41C30', '#006B3F'], '#006B3F'],
  gd: [['#CE1126', '#FCD116', '#007A5E', '#CE1126'], '#007A5E'],
  kn: [['#009E49', '#FCD116', '#000000', '#FCD116', '#CE1126'], '#009E49'],
  lc: [['#66CCFF', '#FCD116', '#000000', '#FFFFFF', '#66CCFF'], '#1D7FB8'],
  vc: [['#002674', '#FCD116', '#009E60'], '#009E60'],
  pr: [['#ED0000', '#FFFFFF', '#0050F0', '#FFFFFF', '#ED0000'], '#0050F0'],
};

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const aHex = (c) => '#' + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const contraste = (a, b) => { const [x, y] = [lum(hex(a)), lum(hex(b))].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const PAPEL = '#fbfaf7', PAPEL_OSC = '#121214', MIN = 5;
function ajustar(h, fondo, hacia) {
  let c = hex(h);
  for (let i = 0; i < 60 && contraste(aHex(c), fondo) < MIN; i++) c = c.map((v) => v + (hacia - v) * 0.08);
  return aHex(c);
}

export function coloresDe(id) {
  const d = B[id];
  if (!d) return null;
  const [franja, base] = d;
  const n = franja.length;
  const grad = `linear-gradient(90deg,${franja.map((c, i) => `${c} ${((i / n) * 100).toFixed(2)}% ${(((i + 1) / n) * 100).toFixed(2)}%`).join(',')})`;
  const mezcla = (a, b, t) => aHex(hex(a).map((v, i) => v * t + hex(b)[i] * (1 - t)));
  const caja = mezcla(base, '#ffffff', 0.15), cajaOsc = mezcla(base, PAPEL_OSC, 0.2);
  // El acento se mide contra la caja (el fondo más oscuro donde aparece).
  const acento = ajustar(base, caja, 0);
  const oscuro = ajustar(base, cajaOsc, 255);
  return {
    acento, oscuro, franja: grad,
    papel: mezcla(base, '#ffffff', 0.08), caja,
    papelOsc: mezcla(base, PAPEL_OSC, 0.12), cajaOsc,
    bandaOsc: mezcla(acento, PAPEL_OSC, 0.55),
  };
}
export const IDS_CON_COLOR = Object.keys(B);
// Franja chica para la lista de ediciones.
export const franjaDe = (id) => (B[id] ? coloresDe(id).franja : null);
