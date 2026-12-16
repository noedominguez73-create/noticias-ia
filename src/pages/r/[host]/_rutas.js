// Rutas fijas de cada periódico regional (robots, sitemap, llms.txt, ícono y 404).
import { regiones, hostDe } from '../../../lib/regiones.js';
export const rutasRegion = () => regiones.map((r) => ({ params: { host: hostDe(r) }, props: { r } }));
