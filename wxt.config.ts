import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'wxt';

export default defineConfig({
  modules: ['@wxt-dev/module-react'],
  vite: () => ({
    plugins: [tailwindcss()],
    build: { target: 'chrome114' },
  }),
  manifest: {
    name: 'AI² Companion',
    minimum_chrome_version: '114',
    action: {
      default_title: 'Open AI² Companion',
    },
  },
});
