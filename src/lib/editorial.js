// Quién hace Noticias IA: datos para las páginas institucionales y el JSON-LD.
export const RUTA_QUIENES = { es: '/es/quienes-somos/', en: '/en/about-us/', pt: '/pt/quem-somos/' };
export const RUTA_POLITICA = { es: '/es/politica-editorial/', en: '/en/editorial-policy/', pt: '/pt/politica-editorial/' };
export const CORREO = 'noticias@noticias-ia.com';
export const LINKEDIN = 'https://www.linkedin.com/in/nexustech-hub-0699a2228';
const BASE = 'https://noticias-ia.com';

export const EDITOR = {
  '@type': 'Person',
  name: 'Noe Dominguez',
  jobTitle: 'Editor',
  worksFor: { '@type': 'Organization', name: 'NexusTech Hub' },
  sameAs: [LINKEDIN],
  url: `${BASE}${RUTA_QUIENES.es}`,
};

export const ORGANIZACION = {
  '@context': 'https://schema.org',
  '@type': 'NewsMediaOrganization',
  '@id': `${BASE}/#organizacion`,
  name: 'Noticias IA',
  url: `${BASE}/`,
  logo: `${BASE}/favicon.svg`,
  email: CORREO,
  foundingDate: '2026',
  areaServed: 'Americas',
  knowsLanguage: ['es', 'en', 'pt'],
  parentOrganization: { '@type': 'Organization', name: 'NexusTech Hub', address: { '@type': 'PostalAddress', addressLocality: 'Ciudad Juárez', addressRegion: 'Chihuahua', addressCountry: 'MX' } },
  founder: EDITOR,
  publishingPrinciples: `${BASE}${RUTA_POLITICA.es}`,
  correctionsPolicy: `${BASE}${RUTA_POLITICA.es}#correcciones`,
  verificationFactCheckingPolicy: `${BASE}${RUTA_POLITICA.es}#verificacion`,
  ownershipFundingInfo: `${BASE}${RUTA_QUIENES.es}#financiamiento`,
  sameAs: [LINKEDIN],
};
