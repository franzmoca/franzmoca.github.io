// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://francescomoca.ml',
  output: 'static',
  // Project pages that were merged or removed in December 2026
  redirects: {
    '/projects/3secrets': '/projects/freelance-work',
    '/projects/erc721-token': '/projects/freelance-work',
    '/projects/ethereum-data-channel': '/projects/theses',
    '/projects/pig-blockchain-game': '/projects/theses',
    '/projects/blockchainvis': '/projects/theses',
    '/projects/opencode-lombok': '/projects/opencode-tools',
    '/projects/dsignthis': '/projects',
    '/projects/hashtag-recommender': '/projects',
    '/projects/human2simpson': '/projects',
    '/projects/film-to-see': '/projects',
    '/projects/universalplot': '/projects',
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [mdx(), sitemap()],
});
