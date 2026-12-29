import type { APIRoute } from 'astro';
import { getAlbums } from '../../lib/content';
import { albumItem, feed } from '../../lib/feed';

export const GET: APIRoute = async ({ site }) =>
  feed(site!, '/photography/', 'Photography', (await getAlbums()).map(albumItem));
