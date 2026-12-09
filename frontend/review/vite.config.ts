import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

// Builds the question review sheet (review/index.html) into review/dist, then
// scripts/review-inline.mjs folds the JS and CSS into one shareable page.
export default defineConfig({
  root: resolve(__dirname),
  base: './',
  plugins: [react()],
  build: {
    outDir: resolve(__dirname, 'dist'),
    emptyOutDir: true,
    cssCodeSplit: false,
    assetsInlineLimit: 100000,
    target: 'es2020',
  },
});
