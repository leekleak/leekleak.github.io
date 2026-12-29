import type { APIRoute } from 'astro';
import { getTags } from '../../lib/content';
import { feed, postItem } from '../../lib/feed';

// Feeds of the old blog categories, now tags. Kept for existing subscribers,
// since feed readers don't follow the HTML redirects GitHub Pages is limited to.
const CATEGORIES = ['games', 'programming', 'whacky-corner'];

export async function getStaticPaths() {
  return (await getTags())
    .filter(({ slug }) => CATEGORIES.includes(slug))
    .map(({ slug, ...props }) => ({ params: { section: slug }, props }));
}

export const GET: APIRoute = ({ params, props, site }) =>
  feed(site!, `/${params.section}/`, props.name, props.posts.map(postItem));
