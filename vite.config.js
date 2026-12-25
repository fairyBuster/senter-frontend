import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const API_TARGET = process.env.VITE_API_PROXY_TARGET || 'http://127.0.0.1:8000';

const proxy = {
  '/api': { target: API_TARGET, changeOrigin: true },
  '/media': { target: API_TARGET, changeOrigin: true },
  '/static': { target: API_TARGET, changeOrigin: true },
};

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, host: true, allowedHosts: ['frontend.scagerwebsite.uk', '.scagerwebsite.uk'], proxy },
  preview: { port: 4173, host: true, allowedHosts: ['frontend.scagerwebsite.uk', '.scagerwebsite.uk'], proxy },
});
