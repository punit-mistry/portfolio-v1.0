import path from 'path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  worker: { format: 'es' },
  plugins: [react()],
  server: { port: 3000 },
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
  build: {
    // three.js is a lazy chunk that only capable desktops download.
    chunkSizeWarningLimit: 800,
  },
});
