import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the build works at any path: user.github.io/profile/, a custom domain, Netlify, etc.
export default defineConfig({
  base: './',
  plugins: [react()],
});
