import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://noticias-ia.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
