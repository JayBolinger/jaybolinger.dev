// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// ARTIFACT=1 builds a file-based copy (about.html, projects/soc-lab.html) for previews
// that serve plain files. The normal build uses clean URLs for Cloudflare Pages.
const fileMode = process.env.ARTIFACT === '1';

export default defineConfig({
  site: 'https://jaybolinger.dev',
  trailingSlash: fileMode ? 'ignore' : 'always',
  build: {
    format: fileMode ? 'file' : 'directory',
    // Keep every stylesheet in its own file so the Content Security Policy can stay at style-src 'self'.
    inlineStylesheets: 'never',
  },
  devToolbar: { enabled: false },
  integrations: fileMode ? [] : [sitemap({ filter: (page) => !page.includes('/404') })],
});
