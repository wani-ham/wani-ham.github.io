// @ts-check
import { defineConfig } from 'astro/config';

// If your GitHub username differs, change `site`.
// For a repo named <username>.github.io keep `base` as '/'.
// For any other repo name (e.g. "website"), set base: '/website/'.
export default defineConfig({
  site: 'https://taewanham.com',
  base: '/',
  trailingSlash: 'always',
});
