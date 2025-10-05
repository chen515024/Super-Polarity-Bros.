import type { AABB } from '../physics/AABB';
import { Renderer } from '../core/Renderer';

export class TileMap {
  public readonly width: number;
  public readonly height: number;
  public readonly tileSize: number;
  private readonly tiles: number[][]; // 0 empty, 1 solid

  constructor(width: number, height: number, tileSize: number, tiles: number[][]) {
    this.width = width;
    this.height = height;
    this.tileSize = tileSize;
    this.tiles = tiles;
  }

  public render(renderer: Renderer): void {
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        if (this.get(x, y) === 1) {
          renderer.drawRect(x * this.tileSize, y * this.tileSize, this.tileSize, this.tileSize, '#4c8');
        }
      }
    }
  }

  public get(tx: number, ty: number): number {
    if (tx < 0 || ty < 0 || tx >= this.width || ty >= this.height) return 1; // treat out-of-bounds as solid
    return this.tiles[ty]?.[tx] ?? 0;
  }

  public collideAABB(body: AABB): { dx: number; dy: number; onGround: boolean } {
    let dx = 0;
    let dy = 0;
    let onGround = false;

    // Horizontal resolution
    const ts = this.tileSize;
    const left = Math.floor(body.x / ts);
    const right = Math.floor((body.x + body.w) / ts);
    const top = Math.floor(body.y / ts);
    const bottom = Math.floor((body.y + body.h) / ts);

    // Resolve X
    if (this.isSolidRect(body.x + dx, body.y, body.w, body.h)) {
      if (Math.sign(dx) === -1 || dx === 0) {
        // moving left; push to right of the tile
        const tx = Math.floor(body.x / ts);
        const tileRight = (tx + 1) * ts;
        dx = tileRight - body.x;
      } else {
        const tx = Math.floor((body.x + body.w) / ts);
        const tileLeft = tx * ts;
        dx = tileLeft - (body.x + body.w);
      }
    }

    // Apply dx and recompute for Y
    const xAfter = body.x + dx;
    const bodyYFirst: AABB = { x: xAfter, y: body.y, w: body.w, h: body.h };

    // Resolve Y
    if (this.isSolidRect(bodyYFirst.x, bodyYFirst.y + dy, bodyYFirst.w, bodyYFirst.h)) {
      if (Math.sign(dy) === -1 || dy === 0) {
        // moving up; push below
        const ty = Math.floor(bodyYFirst.y / ts);
        const tileBottom = (ty + 1) * ts;
        dy = tileBottom - bodyYFirst.y;
      } else {
        const ty = Math.floor((bodyYFirst.y + bodyYFirst.h) / ts);
        const tileTop = ty * ts;
        dy = tileTop - (bodyYFirst.y + bodyYFirst.h);
        onGround = true;
      }
    }

    return { dx, dy, onGround };
  }

  private isSolidRect(x: number, y: number, w: number, h: number): boolean {
    const ts = this.tileSize;
    const left = Math.floor(x / ts);
    const right = Math.floor((x + w - 1) / ts);
    const top = Math.floor(y / ts);
    const bottom = Math.floor((y + h - 1) / ts);
    for (let ty = top; ty <= bottom; ty++) {
      for (let tx = left; tx <= right; tx++) {
        if (this.get(tx, ty) === 1) return true;
      }
    }
    return false;
  }
}


