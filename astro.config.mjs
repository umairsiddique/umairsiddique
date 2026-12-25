import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://umairsiddique.com',
  output: 'static',
  build: {
    format: 'file',
  },
});
