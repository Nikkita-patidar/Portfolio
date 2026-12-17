import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
// `base: './'` makes the built site work from any sub-folder
// (e.g. GitHub Pages at https://<user>.github.io/<repo>/).
export default defineConfig({
  plugins: [react()],
  base: './',
});
