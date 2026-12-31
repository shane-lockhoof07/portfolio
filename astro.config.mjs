import { defineConfig, sharpImageService } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://shanelockhoof.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
  // AVIF keeps full color detail (WebP halves it), so at 55 the screenshots
  // are both smaller and closer to the original than WebP at its default 80.
  image: { service: sharpImageService({ avif: { quality: 55 } }) },
});
