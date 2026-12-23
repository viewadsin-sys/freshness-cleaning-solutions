import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Relative base so the built site works at a domain root, in a GitHub Pages
// project sub-folder (https://<user>.github.io/<repo>/) or on a custom domain.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
});
