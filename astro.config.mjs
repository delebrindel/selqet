import { defineConfig } from 'astro/config';

export default defineConfig({
  // Cambiar al dominio final al publicar
  site: 'https://selqet.com',
  trailingSlash: 'always',
  // Español como idioma principal; para agregar inglés: locales: ['es', 'en'] y páginas en src/pages/en/
  i18n: {
    defaultLocale: 'es',
    locales: ['es'],
    routing: { prefixDefaultLocale: false },
  },
});
