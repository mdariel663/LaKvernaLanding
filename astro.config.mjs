import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://la-kverna-landing.vercel.app',
  output: 'static',
  build: {
    assets: 'assets'
  }
});
