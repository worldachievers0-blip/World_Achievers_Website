import { defineConfig } from 'astro/config';

// Fully static output: every page is plain HTML, served from a CDN.
export default defineConfig({
  site: 'https://example.com', // TODO: set the real domain
  output: 'static',
    server: {
    allowedHosts: true,
  },
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Pages start loading as soon as their link scrolls into view, so taps feel instant.
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
});
