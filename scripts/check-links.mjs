// Checks dist/ against scripts/legacy-links.json, a snapshot of the old Hugo
// site taken before the switch: every URL, feed GUID and heading anchor.
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SITE = 'https://tintotint.eu';
const DIST = new URL('../dist/', import.meta.url).pathname;
const legacy = JSON.parse(readFileSync(new URL('./legacy-links.json', import.meta.url), 'utf8'));

const REMOVED = [
  '/photography/mexico/ResizedImage_2025-09-29_20-04-46_162-caesium.jpg',
  '/photography/mexico/ResizedImage_2025-09-29_20-09-31_215-caesium.jpg',
  '/photography/morroco/ResizedImage_2025-09-29_19-51-04_43-caesium.jpg',
  // Albums are now sections of /photography/.
  '/photography/mexico/',
  '/photography/morroco/',
  '/photography/winter_2024/',
];
// Albums moved into the timeline, so they left the site-wide feed. So did the
// projects page, which Hugo listed there untitled and dated to the year 1.
const FEED_REMOVED = { '/index.xml': /\/(photography|non-blog)\// };

const errors = [];
const fileFor = (path) => join(DIST, decodeURIComponent(path), path.endsWith('/') ? 'index.html' : '');
const exists = (path) => existsSync(fileFor(path)) && statSync(fileFor(path)).isFile();
const read = (path) => readFileSync(fileFor(path), 'utf8');
const decode = (text) =>
  text.replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16))).replace(/&amp;/g, '&');
const idsIn = (html) => new Set([...html.matchAll(/\sid="([^"]*)"/g)].map(([, id]) => decode(id)));

for (const url of legacy.urls) {
  if (REMOVED.includes(url)) continue;
  if (!exists(url)) errors.push(`missing URL: ${url}`);
}

for (const [url, guids] of Object.entries(legacy.feeds)) {
  if (!exists(url)) continue;
  const now = new Set([...read(url).matchAll(/<guid[^>]*>([^<]+)/g)].map(([, guid]) => decode(guid)));
  for (const guid of guids) {
    if (!now.has(guid) && !FEED_REMOVED[url]?.test(guid)) errors.push(`missing GUID in ${url}: ${guid}`);
  }
}

for (const [url, ids] of Object.entries(legacy.anchors)) {
  if (!exists(url)) continue;
  const now = idsIn(read(url));
  for (const id of ids) if (!now.has(id)) errors.push(`missing anchor: ${url}#${id}`);
}

// Follow every internal link from the old and new pages, including redirects.
const queue = ['/', '/404.html', ...legacy.urls.filter((url) => url.endsWith('/'))];
const seen = new Set(queue);
for (const page of queue) {
  if (!exists(page)) continue;
  const html = read(page);
  const refs = [...html.matchAll(/\s(?:href|src|data-large)="([^"]+)"|http-equiv="refresh" content="[^"]*url=([^"]+)"/g)];
  const sets = [...html.matchAll(/\ssrcset="([^"]+)"/g)].flatMap(([, set]) => set.split(', ').map((s) => s.split(' ')[0]));
  for (const ref of [...refs.map(([, a, b]) => a ?? b), ...sets]) {
    const url = new URL(decode(ref), SITE + page);
    if (url.origin !== SITE) continue;
    if (!exists(url.pathname)) {
      errors.push(`broken link on ${page}: ${ref}`);
      continue;
    }
    const isPage = url.pathname.endsWith('/');
    if (isPage && url.hash && !idsIn(read(url.pathname)).has(decodeURIComponent(url.hash.slice(1)))) {
      errors.push(`broken anchor on ${page}: ${ref}`);
    }
    if (isPage && !seen.has(url.pathname)) {
      seen.add(url.pathname);
      queue.push(url.pathname);
    }
  }
}

if (errors.length) {
  console.error([...new Set(errors)].join('\n'));
  console.error(`\n${errors.length} problem(s).`);
  process.exit(1);
}
const count = (groups) => Object.values(groups).flat().length;
console.log(
  `OK: ${legacy.urls.length - REMOVED.length} URLs, ${count(legacy.feeds)} feed items and ${count(legacy.anchors)} anchors checked, ${seen.size} pages crawled.`,
);
