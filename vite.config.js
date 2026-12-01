import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  server: {
    proxy: {
      '/api': {
        target: 'https://rollplayrest20261130125904-azhvbth8edc9avbt.norwayeast-01.azurewebsites.net',
        changeOrigin: true,
      },
    },
  },
});
