// @ts-check
import { defineConfig } from 'astro/config';
import { unified, rehypeHeadingIds } from '@astrojs/markdown-remark';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkHasMath from './src/lib/remark-has-math.mjs';

/**
 * Adds the local editor at /admin — only when running `astro dev`.
 * It is never part of the production build, so it never gets deployed.
 * @type {import('astro').AstroIntegration}
 */
const localEditor = {
  name: 'local-editor',
  hooks: {
    'astro:config:setup': ({ command, injectRoute }) => {
      if (command === 'dev') {
        injectRoute({ pattern: '/admin', entrypoint: new URL('./src/admin/index.astro', import.meta.url) });
      }
    },
  },
};

export default defineConfig({
  site: 'https://timhaley.me',
  trailingSlash: 'ignore',
  integrations: [localEditor],
  devToolbar: { enabled: false },
  markdown: {
    // The remark/rehype pipeline (rather than Astro 7's default, Sätteri) so we
    // can use the standard math plugins.
    // LaTeX math: $inline$ and $$display$$, rendered to HTML at build time (no client JS).
    processor: unified({
      remarkPlugins: [remarkMath, remarkHasMath],
      rehypePlugins: [
        rehypeKatex,
        // Make each heading's text a link to itself, so clicking a section title
        // gives you a shareable #anchor URL. Astro adds the ids after user plugins
        // by default, so add them first here.
        rehypeHeadingIds,
        [rehypeAutolinkHeadings, { behavior: 'wrap', properties: { className: ['heading-link'] } }],
      ],
    }),
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});
