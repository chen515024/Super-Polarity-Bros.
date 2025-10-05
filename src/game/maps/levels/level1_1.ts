export function level1_1(): { width: number; height: number; tileSize: number; tiles: number[][] } {
  // Simplified 1-1 layout: ground with a few gaps, pipes, and steps
  const tileSize = 16;
  const width = 400; // tiles
  const height = 14; // tiles
  const t: number[][] = [];
  for (let y = 0; y < height; y++) {
    const row: number[] = [];
    for (let x = 0; x < width; x++) {
      if (y >= height - 2) row.push(1); else row.push(0); // base ground
    }
    t.push(row);
  }
  // gaps
  for (let x = 60; x < 63; x++) t[height - 2][x] = 0, t[height - 1][x] = 0;
  for (let x = 120; x < 125; x++) t[height - 2][x] = 0, t[height - 1][x] = 0;
  // simple pipes (2x3 tiles)
  const placePipe = (tx: number, topY: number) => {
    for (let y = topY; y < height; y++) {
      t[y][tx] = 1; t[y][tx + 1] = 1;
    }
  };
  placePipe(40, height - 5);
  placePipe(80, height - 6);
  placePipe(140, height - 5);
  // steps (lower to allow head hit on bricks placed later)
  const placeStairs = (startX: number, baseY: number, steps: number) => {
    for (let s = 0; s < steps; s++) {
      for (let w = 0; w <= s; w++) t[baseY - s][startX + w] = 1;
    }
  };
  placeStairs(180, height - 4, 3);
  placeStairs(200, height - 4, 3);

  return { width, height, tileSize, tiles: t };
}


