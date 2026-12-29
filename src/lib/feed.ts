import rss from '@astrojs/rss';
import type { Album, Post } from './content';
import { SITE } from './site';

export interface FeedItem {
  title: string;
  link: string;
  /** Defaults to the link. */
  guid?: string;
  description?: string;
  pubDate?: Date;
}

export const postItem = (post: Post): FeedItem => ({
  title: post.data.title,
  link: `/${post.id}/`,
  description: post.data.summary,
  pubDate: post.data.date,
});

export const albumItem = (album: Album): FeedItem => ({
  title: album.data.title,
  link: `/photography/#${album.id}`,
  // The URL of the old album page: a new GUID would resurface old albums as unread.
  guid: `/photography/${album.id}/`,
  description: album.data.summary,
  pubDate: album.data.date,
});

export function feed(site: URL, path: string, name: string | null, items: FeedItem[]) {
  const dates = items.flatMap((item) => item.pubDate?.getTime() ?? []);
  return rss({
    title: name ? `${name} on ${SITE.title}` : SITE.title,
    description: `Recent content ${name ? `in ${name} ` : ''}on ${SITE.title}`,
    site: new URL(path, site),
    items: items.map(({ guid, ...item }) => ({
      ...item,
      link: new URL(item.link, site).href,
      customData: guid && `<guid isPermaLink="false">${new URL(guid, site)}</guid>`,
    })),
    xmlns: { atom: 'http://www.w3.org/2005/Atom' },
    customData: [
      '<language>en-us</language>',
      dates.length ? `<lastBuildDate>${new Date(Math.max(...dates)).toUTCString()}</lastBuildDate>` : '',
      `<atom:link href="${new URL(`${path}index.xml`, site)}" rel="self" type="application/rss+xml"/>`,
    ].join(''),
  });
}
