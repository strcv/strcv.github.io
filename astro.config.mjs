// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// site — адрес публикации; из него собираются канонические ссылки и sitemap.
export default defineConfig({
  site: 'https://starcev.web.app',
  integrations: [mdx(), sitemap({ filter: (page) => !/\/404(?:\.html|\/)?$/.test(page) })],
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      wrap: true,
    },
  },
});
