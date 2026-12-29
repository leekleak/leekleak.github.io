import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { SECTIONS } from './lib/site';

// Keep the folder path as the id: it is the post's public URL.
const generateId = ({ entry }: { entry: string }) => entry.replace(/\/index\.md$/, '');

const base = z.object({
  title: z.string(),
  summary: z.string(),
  date: z.coerce.date(),
  draft: z.boolean().default(false),
});

const posts = defineCollection({
  loader: glob({
    base: './src/content',
    pattern: `{${Object.keys(SECTIONS).join(',')}}/*/index.md`,
    generateId,
  }),
  schema: ({ image }) =>
    base.extend({
      tags: z.array(z.string()).default([]),
      toc: z.boolean().default(false),
      cover: z.object({ image: image(), alt: z.string() }),
    }),
});

const albums = defineCollection({
  loader: glob({ base: './src/content/photography', pattern: '*/index.md', generateId }),
  schema: ({ image }) =>
    base.extend({
      cover: z.object({ image: image(), alt: z.string() }),
      photos: z.array(
        // image() replaces the path, but the page also links to the original file.
        z.preprocess(
          (photo) => ({ ...(photo as object), file: (photo as { image: string }).image.replace('./', '') }),
          z.object({ image: image(), file: z.string(), alt: z.string() }),
        ),
      ),
    }),
});

export const collections = { posts, albums };
