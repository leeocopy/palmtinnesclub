import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  appType: 'mpa',
  build: {
    target: 'es2022',
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        booking: resolve(__dirname, 'booking.html'),
        about: resolve(__dirname, 'about.html'),
        coaches: resolve(__dirname, 'coaches.html'),
        tournaments: resolve(__dirname, 'tournaments.html'),
        memberships: resolve(__dirname, 'memberships.html'),
        contacts: resolve(__dirname, 'contacts.html'),
        privacy: resolve(__dirname, 'privacy.html'),
        terms: resolve(__dirname, 'terms.html'),
        cookies: resolve(__dirname, 'cookies.html'),
        notFound: resolve(__dirname, '404.html'),
      },
    },
  },
  server: {
    port: 5173,
    strictPort: false,
  },
});

