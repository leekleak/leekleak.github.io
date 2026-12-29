# tintotint.eu

Built with [Astro](https://astro.build). Needs Node 22.23.4 or newer.

```sh
npm install
npm run dev          # local server with live reload
npm run build        # static site in dist/
npm run check:links  # checks that dist/ still has every URL of the old Hugo site
```

## Adding content

- **Blog post:** `src/content/blog/<slug>/index.md`, with its images next to it and any `tags` you like.
  The folder path is the URL, so leave the older posts in their own folders. An image on its own line gets its title as a caption: `![alt](./image.jpg "caption")`.
- **Photo album:** `src/content/photography/<slug>/index.md`, with the photos listed under `photos`.
  The `alt` text is the caption in the focus view. Albums are ordered by `date`.
- **Project:** `src/lib/projects.ts`.
