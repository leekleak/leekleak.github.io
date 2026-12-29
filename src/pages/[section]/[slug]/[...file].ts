import { glob, readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import type { APIRoute } from 'astro';

// Publishes the untouched files that sit next to each post and album at
// /<section>/<slug>/<file>, where Hugo served them. Pages use resized copies.
const ROOT = join(process.cwd(), 'src/content');

const TYPES: Record<string, string> = {
  '.gif': 'image/gif',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
};

export async function getStaticPaths() {
  const paths = [];
  for await (const path of glob('*/*/**/*.*', { cwd: ROOT })) {
    if (!(extname(path) in TYPES)) continue;
    const [section, slug, ...file] = path.split(/[\\/]/);
    paths.push({ params: { section, slug, file: file.join('/') } });
  }
  return paths;
}

export const GET: APIRoute = async ({ params }) => {
  const file = join(ROOT, params.section!, params.slug!, params.file!);
  return new Response(new Uint8Array(await readFile(file)), {
    headers: { 'Content-Type': TYPES[extname(file)]! },
  });
};
