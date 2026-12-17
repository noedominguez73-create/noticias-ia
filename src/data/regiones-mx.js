// Periódicos regionales de IA en México. Cada uno vive en su subdominio
// (p. ej. https://monterrey.noticias-ia.com) y sale del MISMO proyecto de Cloudflare Pages
// que noticias-ia.com: el build deja cada región en dist/r/<host>/ y una regla de
// reescritura de Cloudflare manda <host>/ruta a /r/<host>/ruta. Ver docs/regiones.md.
//
// estados: slugs de src/data/estados.json (el primero es el principal).
// ciudades: [estado, municipio] de src/data/municipios-mx.json.
// medio: periódico de la ciudad cuyo nombre lleva la cabecera ("<medio> IA del Centro"), decisión de noe
//   del 2026-12-17; cada página aclara que el sitio es independiente y no tiene relación con ese periódico.
// tema: diseño propio de cada periódico (colores, letra y forma de la cabecera).
export default [
  {
    id: 'monterrey', medio: 'El Norte', nombre: 'Monterrey', estados: ['nuevo-leon'],
    ciudades: [['nuevo-leon', 'monterrey'], ['nuevo-leon', 'guadalupe'], ['nuevo-leon', 'apodaca'], ['nuevo-leon', 'general-escobedo'], ['nuevo-leon', 'juarez']],
    zona: { es: 'Monterrey y Nuevo León', en: 'Monterrey and Nuevo León', pt: 'Monterrey e Nuevo León' },
    tema: { forma: 'industrial', papel: '#f4f4f2', tinta: '#16181a', acento: '#e8590c', acentoOscuro: '#ff8a3d', banda: '#24292e', letra: 'condensada' },
  },
  {
    id: 'guadalajara', medio: 'El Informador', nombre: 'Guadalajara', estados: ['jalisco'],
    ciudades: [['jalisco', 'guadalajara'], ['jalisco', 'zapopan'], ['jalisco', 'tlajomulco-de-zuniga'], ['jalisco', 'san-pedro-tlaquepaque'], ['jalisco', 'tonala']],
    zona: { es: 'Guadalajara y Jalisco', en: 'Guadalajara and Jalisco', pt: 'Guadalajara e Jalisco' },
    tema: { forma: 'clasica', papel: '#fbf8f1', tinta: '#1b1a17', acento: '#1d4f91', acentoOscuro: '#7fb0ff', banda: '#1d4f91', letra: 'serif' },
  },
  {
    id: 'bajio', medio: 'El Sol del Bajío', nombre: 'Bajío', local: { es: 'Noticias del Bajío', en: 'Bajío news', pt: 'Notícias do Bajío' }, estados: ['guanajuato', 'aguascalientes', 'san-luis-potosi'],
    ciudades: [['guanajuato', 'leon'], ['guanajuato', 'irapuato'], ['guanajuato', 'celaya'], ['aguascalientes', 'aguascalientes'], ['san-luis-potosi', 'san-luis-potosi']],
    zona: { es: 'el Bajío: Guanajuato, Aguascalientes y San Luis Potosí', en: 'the Bajío: Guanajuato, Aguascalientes and San Luis Potosí', pt: 'o Bajío: Guanajuato, Aguascalientes e San Luis Potosí' },
    tema: { forma: 'revista', papel: '#fbf5ee', tinta: '#2a1d15', acento: '#a8431e', acentoOscuro: '#f08a5d', banda: '#5b6b2f', letra: 'libro' },
  },
  {
    id: 'tijuana', medio: 'Frontera', nombre: 'Tijuana', estados: ['baja-california'],
    ciudades: [['baja-california', 'tijuana'], ['baja-california', 'mexicali']],
    zona: { es: 'Tijuana y Baja California', en: 'Tijuana and Baja California', pt: 'Tijuana e Baja California' },
    tema: { forma: 'nocturna', papel: '#f5f7fb', tinta: '#0d1424', acento: '#d6246e', acentoOscuro: '#ff5fa2', banda: '#0d1424', letra: 'mono' },
  },
  {
    id: 'juarez', medio: 'El Diario de Juárez', nombre: 'Juárez', estados: ['chihuahua'],
    ciudades: [['chihuahua', 'juarez'], ['chihuahua', 'chihuahua']],
    zona: { es: 'Ciudad Juárez y Chihuahua', en: 'Ciudad Juárez and Chihuahua', pt: 'Ciudad Juárez e Chihuahua' },
    tema: { forma: 'sello', papel: '#f8f3ea', tinta: '#231a12', acento: '#b23a1e', acentoOscuro: '#ff7b57', banda: '#7a4a24', letra: 'condensada' },
  },
  {
    id: 'yucatan', medio: 'Diario de Yucatán', nombre: 'Yucatán', estados: ['yucatan', 'quintana-roo', 'campeche'],
    ciudades: [['yucatan', 'merida'], ['quintana-roo', 'benito-juarez']],
    zona: { es: 'la península de Yucatán', en: 'the Yucatán Peninsula', pt: 'a península de Yucatán' },
    tema: { forma: 'suave', papel: '#f3fbfa', tinta: '#0f2a2a', acento: '#0a8f8a', acentoOscuro: '#45d6cf', banda: '#e2725b', letra: 'redonda' },
  },
  {
    id: 'cdmx', medio: 'El Universal', nombre: 'CDMX', estados: ['ciudad-de-mexico', 'estado-de-mexico'],
    ciudades: [['estado-de-mexico', 'ecatepec-de-morelos'], ['estado-de-mexico', 'nezahualcoyotl'], ['estado-de-mexico', 'naucalpan-de-juarez'], ['estado-de-mexico', 'tlalnepantla-de-baz'], ['estado-de-mexico', 'toluca']],
    zona: { es: 'la Ciudad de México y su zona metropolitana', en: 'Mexico City and its metro area', pt: 'a Cidade do México e sua região metropolitana' },
    tema: { forma: 'metro', papel: '#ffffff', tinta: '#111111', acento: '#d4006f', acentoOscuro: '#ff5cb0', banda: '#111111', letra: 'geometrica' },
  },
  {
    id: 'queretaro', medio: 'Diario de Querétaro', nombre: 'Querétaro', estados: ['queretaro'],
    ciudades: [['queretaro', 'queretaro']],
    zona: { es: 'Querétaro', en: 'Querétaro', pt: 'Querétaro' },
    tema: { forma: 'datos', papel: '#f6f5fb', tinta: '#17142b', acento: '#5b3fd1', acentoOscuro: '#a996ff', banda: '#17142b', letra: 'mono' },
  },
  {
    id: 'puebla', medio: 'El Sol de Puebla', nombre: 'Puebla', estados: ['puebla'],
    ciudades: [['puebla', 'puebla']],
    zona: { es: 'Puebla', en: 'Puebla', pt: 'Puebla' },
    tema: { forma: 'talavera', papel: '#ffffff', tinta: '#0f1d3a', acento: '#1838a8', acentoOscuro: '#7f9bff', banda: '#1838a8', letra: 'serif' },
  },
  {
    id: 'sonora', medio: 'El Imparcial', nombre: 'Sonora', estados: ['sonora'],
    ciudades: [['sonora', 'hermosillo']],
    zona: { es: 'Hermosillo y Sonora', en: 'Hermosillo and Sonora', pt: 'Hermosillo e Sonora' },
    tema: { forma: 'sol', papel: '#fffaf0', tinta: '#2b1a05', acento: '#c25e00', acentoOscuro: '#ffb347', banda: '#e0a100', letra: 'geometrica' },
  },
];
