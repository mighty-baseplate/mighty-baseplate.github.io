// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// IMPORTANT: update `site` once you know your final URL.
// For GitHub Pages it'll be: https://<your-github-username>.github.io
// If you set up a custom domain later, just change this line.
export default defineConfig({
  site: 'https://mighty-baseplate.github.io',
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: { theme: 'github-light-high-contrast' },
  },
  build: {
    format: 'directory',
  },
});
