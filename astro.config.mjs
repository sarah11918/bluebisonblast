import { defineConfig } from 'astro/config';
import alpinejs from '@astrojs/alpinejs';
import tailwindcss from '@tailwindcss/vite';



const formEndpointOrigin = new URL(FORM_ENDPOINT).origin;

// https://astro.build/config
export default defineConfig({

  integrations: [
    alpinejs({
      entrypoint: '/src/scripts/entrypoint',
    }),
  ],

  markdown: {
    syntaxHighlight: 'prism',
  },

  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        alpinejs: '@alpinejs/csp',
      },
    },
  },
});
