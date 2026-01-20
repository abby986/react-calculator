import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Base path for GitHub Pages deployment
  base: '/react-calculator/',
  esbuild: {
    loader: 'jsx',
    include: /\.jsx?$/,
  },
});
