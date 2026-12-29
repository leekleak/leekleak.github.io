import type { APIRoute } from 'astro';
import { getTags } from '../../lib/content';
import { feed } from '../../lib/feed';

export const GET: APIRoute = async ({ site }) => {
  const items = (await getTags()).map(({ name, slug, posts }) => ({
    title: name,
    link: `/tags/${slug}/`,
    pubDate: posts[0]!.data.date,
  }));
  return feed(site!, '/tags/', 'Tags', items);
};
