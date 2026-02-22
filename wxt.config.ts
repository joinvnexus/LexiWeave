import { defineConfig } from 'wxt';

export default defineConfig({
  manifest: {
    name: 'LexiWeave',
    version: '1.0.0',
    description: 'Passive language learning through word replacement',
    permissions: ['storage'],
    action: {
      default_title: 'LexiWeave',
    },
  },
});
