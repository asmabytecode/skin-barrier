import { copyFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { defineConfig } from 'vitest/config';

const pwa = VitePWA({
  registerType: 'prompt',
  injectRegister: false,
  includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
  manifest: {
    name: 'Skinread',
    short_name: 'Skinread',
    description: 'Освітній помічник із догляду за шкірою та аналізу складу засобів',
    lang: 'uk',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    theme_color: '#eef0eb',
    background_color: '#eef0eb',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  },
  workbox: {
    globPatterns: ['**/*.{js,css,html,svg,png,webmanifest,json,woff2}'],
    navigateFallback: '/index.html',
    navigateFallbackDenylist: [/^\/api\//],
    globIgnores: ['ocr/**'],
    cleanupOutdatedCaches: true,
    runtimeCaching: [
      {
        urlPattern: ({ url }) => url.pathname.startsWith('/api/'),
        handler: 'NetworkOnly',
      },
      {
        urlPattern: ({ url }) => url.pathname.startsWith('/ocr/'),
        handler: 'CacheFirst',
        options: { cacheName: 'ocr-files' },
      },
    ],
  },
});

function copyOcrFiles() {
  const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));
  const core = ['', '-simd', '-relaxedsimd'].map((kind) => `tesseract-core${kind}-lstm.wasm.js`);
  const files: [string, string][] = [
    ['tesseract.js/dist/worker.min.js', 'worker.min.js'],
    ...['eng', 'pol'].map((lang): [string, string] => [
      `@tesseract.js-data/${lang}/4.0.0_best_int/${lang}.traineddata.gz`,
      `lang/${lang}.traineddata.gz`,
    ]),
    ...core.map((file): [string, string] => [`tesseract.js-core/${file}`, `core/${file}`]),
  ];
  mkdirSync(at('./public/ocr/core'), { recursive: true });
  mkdirSync(at('./public/ocr/lang'), { recursive: true });
  for (const [from, to] of files)
    copyFileSync(at(`./node_modules/${from}`), at(`./public/ocr/${to}`));
}
if (!process.env['VITEST']) copyOcrFiles();

if (process.env['VERCEL_ENV'] && !process.env['VITE_FRESH_START']) {
  process.env['VITE_FRESH_START'] = 'true';
}

export default defineConfig({
  plugins: [react(), ...(process.env['VITEST'] ? [] : [pwa])],
  resolve: {
    alias: {
      '@fixtures': fileURLToPath(new URL('./tests/fixtures', import.meta.url)),
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    sourcemap: false,
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{ts,tsx}', 'api/**/*.ts'],
      exclude: [
        '**/__tests__/**',
        'src/test/**',
        'src/**/index.ts',
        'src/**/*.d.ts',
        'src/main.tsx',
      ],
      reporter: ['text', 'html'],
      thresholds: {
        lines: 70,
        'src/logic/**': { lines: 90 },
      },
    },
  },
});
