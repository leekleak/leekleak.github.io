import type { APIRoute } from 'astro';
import { getAlbums, getPosts, getTags, isoDate, postUrl } from '../lib/content';

export const GET: APIRoute = async ({ site }) => {
  const posts = await getPosts();
  const [album] = await getAlbums();
  const pages: [string, Date?][] = [
    ['/', posts[0]?.data.date],
    ['/feed/', posts[0]?.data.date],
    ['/non-blog/projects/'],
    ['/photography/', album?.data.date],
    ...posts.map((post): [string, Date] => [postUrl(post), post.data.date]),
    ['/tags/', posts.find((post) => post.data.tags.length)?.data.date],
    ...(await getTags()).map(({ slug, posts }): [string, Date] => [`/tags/${slug}/`, posts[0]!.data.date]),
  ];
  const urls = pages.map(
    ([path, date]) =>
      `<url><loc>${new URL(path, site)}</loc>${date ? `<lastmod>${isoDate(date)}</lastmod>` : ''}</url>`,
  );
  return new Response(
    `<?xml version="1.0" encoding="utf-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
