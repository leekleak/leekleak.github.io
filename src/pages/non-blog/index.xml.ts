import type { APIRoute } from 'astro';
import { feed } from '../../lib/feed';

export const GET: APIRoute = ({ site }) =>
  feed(site!, '/non-blog/', 'Non-Blogs', [{ title: 'Projects', link: '/non-blog/projects/' }]);
