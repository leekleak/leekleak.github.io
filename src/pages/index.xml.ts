import type { APIRoute } from 'astro';
import { getPosts } from '../lib/content';
import { feed, postItem } from '../lib/feed';

export const GET: APIRoute = async ({ site }) => feed(site!, '/', null, (await getPosts()).map(postItem));
