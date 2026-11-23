// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import keystatic from '@keystatic/astro';

// The Keystatic editor (localhost:4321/keystatic) only runs with `npm run dev`.
// Builds stay a plain static site with no editor or server code.
const isDev = process.argv.includes('dev');

// When the site goes live on GitHub Pages at ngudesignwork.github.io/portfolio,
// add these two lines inside defineConfig so every link gets the /portfolio prefix:
//   site: 'https://ngudesignwork.github.io',
//   base: '/portfolio',
export default defineConfig({
  integrations: [react(), markdoc(), ...(isDev ? [keystatic()] : [])],
  // Hide Astro's floating developer toolbar in the local preview
  devToolbar: { enabled: false },
});
