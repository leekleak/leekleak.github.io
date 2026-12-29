import type { APIRoute } from 'astro';
import { getTags } from '../../../lib/content';
import { feed, postItem } from '../../../lib/feed';

export async function getStaticPaths() {
  return (await getTags()).map(({ slug, ...props }) => ({ params: { tag: slug }, props }));
}

export const GET: APIRoute = ({ params, props, site }) =>
  feed(site!, `/tags/${params.tag}/`, props.name, props.posts.map(postItem));
