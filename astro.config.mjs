import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://shanelockhoof.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
