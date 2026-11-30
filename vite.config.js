import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // This site is published from the Portfolio project repository.
  base: '/Portfolio/',
});
