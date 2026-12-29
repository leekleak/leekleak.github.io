import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import { figures, headingIds, previews, stripComments } from './src/lib/markdown.mjs';

export default defineConfig({
  site: 'https://tintotint.eu',
  // Only our own SVG covers are processed, to get PNG previews for link embeds.
  image: { layout: 'constrained', responsiveStyles: true, dangerouslyProcessSVG: true },
  markdown: {
    processor: satteri({ hastPlugins: [figures, previews, headingIds, stripComments] }),
    shikiConfig: { theme: 'github-light' },
  },
  // URLs from the old Hugo site. See scripts/check-links.mjs.
  redirects: {
    '/page/1': '/',
    '/page/2': '/feed/',
    '/categories': '/tags/',
    '/games': '/tags/games/',
    '/games/page/1': '/tags/games/',
    '/programming': '/tags/programming/',
    '/programming/page/1': '/tags/programming/',
    '/photography/page/1': '/photography/',
    '/whacky-corner': '/tags/whacky-corner/',
    '/whacky-corner/page/1': '/tags/whacky-corner/',
    '/non-blog/page/1': '/non-blog/',
    '/tags/kde/page/1': '/tags/kde/',
    '/tags/design/page/1': '/tags/design/',
    '/tags/open-source/page/1': '/tags/open-source/',
    '/photography/mexico': '/photography/#mexico',
    '/photography/morroco': '/photography/#morroco',
    '/photography/winter_2024': '/photography/#winter_2024',
  },
});
