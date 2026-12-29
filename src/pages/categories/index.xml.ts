import type { APIRoute } from 'astro';
import { feed } from '../../lib/feed';

// Hugo's categories were never used, but it published this (empty) feed.
export const GET: APIRoute = ({ site }) => feed(site!, '/categories/', 'Categories', []);
