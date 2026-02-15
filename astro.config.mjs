import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://lakverna.vercel.app',
  output: 'static',
  build: {
    assets: 'assets'
  }
});
