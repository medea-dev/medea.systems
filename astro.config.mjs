// @ts-check
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';

import tailwindcss from '@tailwindcss/vite';
import { paraglideVitePlugin } from '@inlang/paraglide-js';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  adapter: cloudflare(),

  site: 'https://medea.systems',

  vite: {
    plugins: [
      tailwindcss(),
      paraglideVitePlugin({
        project: './i18n/project.inlang',
        outdir: './src/paraglide',
        emitTsDeclarations: true,
        strategy: ["url", "cookie", "baseLocale"],
      }),
    ],
  },

  integrations: [react()],
});
