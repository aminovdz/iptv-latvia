import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://iptv-latvia.com',
  trailingSlash: 'never',
  output: 'static',
  build: {
    format: 'file',
    inlineStylesheets: 'auto',
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/api/') && !page.endsWith('/404') && !page.endsWith('/404/'),
      serialize(item) {
        const url = item.url.replace(/\/$/, '');
        if (url === 'https://iptv-latvia.com') {
          item.priority = 1.0;
          item.changefreq = 'daily';
        } else if (url === 'https://iptv-latvia.com/en') {
          item.priority = 0.95;
          item.changefreq = 'daily';
        } else if (
          url.includes('/ru/iptv-pleylist') ||
          url.includes('/ru/iptv-provaydery-latvia') ||
          url.includes('/en/iptv-latvia')
        ) {
          item.priority = 0.9;
          item.changefreq = 'weekly';
        } else if (url.includes('/guides') || url.includes('/locations')) {
          item.priority = 0.8;
          item.changefreq = 'weekly';
        } else if (url.includes('/compare') || url.includes('/livescore')) {
          item.priority = 0.7;
          item.changefreq = 'daily';
        } else {
          item.priority = 0.4;
          item.changefreq = 'monthly';
        }
        return item;
      },
    }),
  ],
});
