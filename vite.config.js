import { defineConfig } from 'vite'

export default defineConfig({
  base: '/matsukazegame/',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 100000
  }
});