export interface RowLayout {
  width: number;
  gap: number;
  /** Row height to aim for. */
  height: number;
}

/**
 * Splits photos, given as width / height ratios, into full-width rows of similar height.
 * Returns each photo's share of its row's width and the number of gaps in that row.
 */
export function justify(ratios: number[], { width, gap, height }: RowLayout) {
  // best[end] is the cheapest way to lay out the first `end` photos; its last row begins at `start`.
  const best = [{ cost: 0, start: 0 }];
  for (let end = 1; end <= ratios.length; end++) {
    best[end] = { cost: Infinity, start: end - 1 };
    let sum = 0;
    for (let start = end - 1; start >= 0; start--) {
      sum += ratios[start]!;
      const rowHeight = (width - gap * (end - start - 1)) / sum;
      if (rowHeight <= 0) break;
      const cost = best[start]!.cost + Math.log(rowHeight / height) ** 2;
      if (cost < best[end]!.cost) best[end] = { cost, start };
    }
  }

  const photos: { share: number; gaps: number }[] = [];
  for (let end = ratios.length; end > 0; end = best[end]!.start) {
    const row = ratios.slice(best[end]!.start, end);
    const sum = row.reduce((total, ratio) => total + ratio, 0);
    photos.unshift(...row.map((ratio) => ({ share: ratio / sum, gaps: row.length - 1 })));
  }
  return photos;
}
