import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

const ogHash = createHash('sha256')
  .update(readFileSync(fileURLToPath(new URL('./public/og.png', import.meta.url))))
  .digest('hex')
  .slice(0, 8);

export default defineConfig({
  site: 'https://umairsiddique.com',
  output: 'static',
  build: {
    format: 'file',
  },
  vite: {
    define: {
      'import.meta.env.PUBLIC_OG_HASH': JSON.stringify(ogHash),
    },
  },
});
