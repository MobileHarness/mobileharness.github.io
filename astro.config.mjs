import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mobileharness.github.io',
  output: 'static',
  redirects: {
    '/demos/photography/': '/demos/interaction/',
    '/demos/web/': '/demos/interaction/',
  },
});
