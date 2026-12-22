import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// Domain ngrok yang diizinkan mengakses dev/preview server.
// Tambahkan domain lain (mis. custom domain ngrok) ke array ini bila perlu.
const allowedHosts = [
  '.ngrok-free.app',
  '.ngrok-free.dev',
  '.ngrok.app',
  '.ngrok.dev',
  '.ngrok.io',
];

export default defineConfig({
  // SSR: halaman dirender di server agar bisa memeriksa sesi login & level pengguna.
  output: 'server',
  adapter: vercel({ webAnalytics: { enabled: false } }),
  security: {
    // Proteksi CSRF dilakukan sendiri di endpoint (lihat isSameOriginRequest)
    // agar tetap berfungsi di balik reverse proxy / ngrok.
    checkOrigin: false,
  },
  server: {
    // Listen di semua interface agar bisa diakses lewat tunnel ngrok / perangkat lain.
    host: true,
    // Tanpa ini Vite menolak request dengan Host domain ngrok ("Blocked request").
    allowedHosts,
  },
});
