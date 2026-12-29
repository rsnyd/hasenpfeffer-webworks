import { defineConfig } from 'astro/config';
import { site } from './src/site.config.ts';

export default defineConfig({
  site: site.url || undefined,
  // A draft build opens from disk, so it ignores the subfolder.
  base: process.env.SHOW_DRAFTS && process.env.OUT_DIR ? '/' : site.base || '/',
  outDir: process.env.OUT_DIR || 'dist',
  trailingSlash: 'always',
  build: { assets: 'assets', inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
});
