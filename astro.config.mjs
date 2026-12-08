import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

const site = process.env.PUBLIC_SITE_URL || undefined;

export default defineConfig({
  output: 'static',
  site,
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
  // Keep dev server on a stable port
  server: {
    port: 4321,
  },
});
