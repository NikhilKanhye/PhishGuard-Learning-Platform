// Configures the Vite development server.
import { defineConfig } from 'vite';
export default defineConfig({ server: { host: '127.0.0.1', port: 3000, open: true, proxy: { '/api': { target: 'http://127.0.0.1:5000', changeOrigin: true } } } });

