import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  // components are .js files that contain jsx (next.js convention)
  oxc: { include: /\.(js|jsx)$/, lang: 'jsx', jsx: { runtime: 'automatic' } },
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.jsx'],
    include: ['tests/**/*.test.{js,jsx}'],
  },
});
