import type { APIRoute } from 'astro';
import { getAlbums, getPosts, sectionOf } from '../../lib/content';
import { albumItem, feed, postItem } from '../../lib/feed';
import { SECTIONS } from '../../lib/site';

export function getStaticPaths() {
  return [...Object.entries(SECTIONS), ['photography', 'Photography'] as const].map(([section, title]) => ({
    params: { section },
    props: { title },
  }));
}

export const GET: APIRoute = async ({ params, props, site }) => {
  const items =
    params.section === 'photography'
      ? (await getAlbums()).map(albumItem)
      : (await getPosts()).filter((post) => sectionOf(post) === params.section).map(postItem);
  return feed(site!, `/${params.section}/`, props.title, items);
};
