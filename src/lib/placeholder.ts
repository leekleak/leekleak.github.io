import sharp from 'sharp';

const cache = new Map<string, Promise<string>>();

/** A 20px version of an image as a data URI, to show blurred while the real one loads. */
export function placeholder(path: string) {
  if (!cache.has(path)) {
    cache.set(
      path,
      sharp(path)
        .resize(20, 20, { fit: 'inside' })
        .webp({ quality: 40 })
        .toBuffer()
        .then((data) => `data:image/webp;base64,${data.toString('base64')}`),
    );
  }
  return cache.get(path)!;
}
