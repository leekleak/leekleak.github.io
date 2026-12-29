import { fileURLToPath } from 'node:url';
import GithubSlugger from 'github-slugger';
import { defineHastPlugin } from 'satteri';
import { previewStyle } from './placeholder.ts';

const isBlank = (node) => node.type === 'text' && !node.value.trim();
const isImage = (node) => node.type === 'element' && node.tagName === 'img';

/** Turns paragraphs made up only of images into figures captioned by the image title. */
export const figures = defineHastPlugin({
  name: 'figures',
  element: {
    filter: ['p'],
    visit(node, ctx) {
      const children = node.children.filter((child) => !isBlank(child));
      if (!children.length || !children.every(isImage)) return;
      ctx.replaceNode(
        node,
        children.map((img) => {
          const { title, ...properties } = img.properties;
          const caption = title && {
            type: 'element',
            tagName: 'figcaption',
            properties: {},
            children: [{ type: 'text', value: title }],
          };
          return {
            type: 'element',
            tagName: 'figure',
            properties: {},
            children: [{ ...img, properties }, ...(caption ? [caption] : [])],
          };
        }),
      );
    },
  },
});

/** Shows a blurred preview behind local images while they load. */
export const previews = defineHastPlugin({
  name: 'previews',
  element: {
    filter: ['img'],
    async visit(node, ctx) {
      const src = decodeURI(node.properties.src ?? '');
      if (!ctx.data.astro?.localImagePaths.has(src)) return;
      const path = fileURLToPath(new URL(node.properties.src, ctx.fileURL));
      ctx.setProperty(node, 'style', await previewStyle(path));
    },
  },
});

/** Astro doesn't trim heading text, so `## ![](icon.png) Name` would get the id `-name`. */
export const headingIds = () => {
  const slugger = new GithubSlugger();
  return defineHastPlugin({
    name: 'trimmed-heading-ids',
    element: {
      filter: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
      visit(node, ctx) {
        ctx.setProperty(node, 'id', slugger.slug(ctx.textContent(node).trim()));
      },
    },
  });
};

export const stripComments = defineHastPlugin({
  name: 'strip-comments',
  comment: (node, ctx) => ctx.removeNode(node),
  raw(node, ctx) {
    if (/^\s*<!--[\s\S]*-->\s*$/.test(node.value)) ctx.removeNode(node);
  },
});
