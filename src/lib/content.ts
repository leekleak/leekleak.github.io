import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;
export type Album = CollectionEntry<'albums'>;

const newestFirst = (a: Post | Album, b: Post | Album) =>
  b.data.date.getTime() - a.data.date.getTime() || a.data.title.localeCompare(b.data.title);

const isVisible = ({ data }: Post | Album) => import.meta.env.DEV || !data.draft;

export const getPosts = async () => (await getCollection('posts', isVisible)).sort(newestFirst);
export const getAlbums = async () => (await getCollection('albums', isVisible)).sort(newestFirst);

export const postUrl = (post: Post) => `/${post.id}/`;
export const sectionOf = (post: Post) => post.id.split('/')[0]!;
export const isoDate = (date: Date) => date.toISOString().slice(0, 10);

export const tagSlug = (tag: string) => tag.toLowerCase().replace(/\s+/g, '-');

export async function getTags() {
  const tags = new Map<string, { name: string; slug: string; posts: Post[] }>();
  for (const post of await getPosts()) {
    for (const name of post.data.tags) {
      const slug = tagSlug(name);
      if (!tags.has(slug)) tags.set(slug, { name, slug, posts: [] });
      tags.get(slug)!.posts.push(post);
    }
  }
  return [...tags.values()];
}
