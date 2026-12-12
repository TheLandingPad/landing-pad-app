import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  build: {
    assetsInlineLimit: 0,
    license: { fileName: 'dependencies.md' },
  },
  plugins: [
    react(),
    VitePWA({
      strategies: 'injectManifest',
      srcDir: 'app',
      filename: 'sw.ts',
      injectRegister: false,
      // The static manifest goes through the same integrity transform as every other file.
      manifest: false,
      injectManifest: {
        globPatterns: ['**/*.{html,css,js,png,woff2,svg,webmanifest,md,txt}'],
        manifestTransforms: [async entries => {
          if (new Set(entries.map(entry => entry.url)).size !== entries.length) {
            throw new Error('Duplicate offline asset');
          }
          const manifest = await Promise.all(entries.map(async entry => {
            const bytes = await readFile(`dist/${entry.url}`);
            return {
              ...entry,
              integrity: 'sha256-' + createHash('sha256').update(bytes).digest('base64'),
            };
          }));
          return { manifest };
        }],
      },
    }),
  ],
});
