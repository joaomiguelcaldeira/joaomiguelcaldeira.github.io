// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://joaomiguelcaldeira.github.io',
  base: '/',
  trailingSlash: 'ignore',
  // Astro 7 drops whitespace between inline elements by default; keep the spacing the pages were written for.
  compressHTML: true,
});
