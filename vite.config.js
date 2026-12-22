import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    host: '0.0.0.0',
    proxy: {
      '/bingx-api': {
        target: 'https://open-api.bingx.com',
        changeOrigin: true,
        rewrite: path => path.replace(/^\/bingx-api/, ''),
      },
      '/futures-api': {
        target: 'https://fapi.binance.com',
        changeOrigin: true,
        rewrite: path => path.replace(/^\/futures-api/, ''),
      },
    },
  },
});
