import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://brahts.dev',
  // Keep the spaces around links that start or end a line of text.
  compressHTML: true,
  // The old pages are now sections of the home page.
  redirects: {
    '/skills': '/',
    '/hobbies': '/',
    '/contact': '/',
  },
});
