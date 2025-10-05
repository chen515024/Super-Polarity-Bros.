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

  public render(renderer: Renderer, camX: number = 0, camY: number = 0): void {
    const vw = renderer.getCssWidth();
    const vh = renderer.getCssHeight();
    const ts = this.tileSize;
    const tx0 = Math.max(0, Math.floor(camX / ts));
    const ty0 = Math.max(0, Math.floor(camY / ts));
    const tx1 = Math.min(this.width - 1, Math.floor((camX + vw) / ts));
    const ty1 = Math.min(this.height - 1, Math.floor((camY + vh) / ts));

    for (let ty = ty0; ty <= ty1; ty++) {
      for (let tx = tx0; tx <= tx1; tx++) {
        if (this.get(tx, ty) === 1) {
          const sx = tx * ts - camX;
          const sy = ty * ts - camY;
          renderer.drawRect(sx, sy, ts, ts, '#4c8');
        }
      }
    }
  }

  public get(tx: number, ty: number): number {
    if (tx < 0 || ty < 0 || tx >= this.width || ty >= this.height) return 1; // treat out-of-bounds as solid
    return this.tiles[ty]?.[tx] ?? 0;
  }

  public collideAABB(body: AABB): { dx: number; dy: number; onGround: boolean } {
    let bestDx = 0;
    let bestDy = 0;
    let bestMag = Infinity;
    let onGround = false;

    const ts = this.tileSize;
    const left = Math.floor(body.x / ts);
    const right = Math.floor((body.x + body.w - 1) / ts);
    const top = Math.floor(body.y / ts);
    const bottom = Math.floor((body.y + body.h - 1) / ts);

    const bodyCenterX = body.x + body.w / 2;
    const bodyCenterY = body.y + body.h / 2;

    for (let ty = top; ty <= bottom; ty++) {
      for (let tx = left; tx <= right; tx++) {
        if (this.get(tx, ty) !== 1) continue;

        const tileLeft = tx * ts;
        const tileRight = tileLeft + ts;
        const tileTop = ty * ts;
        const tileBottom = tileTop + ts;

        // Check intersection
        const intersects = (
          body.x < tileRight &&
          body.x + body.w > tileLeft &&
          body.y < tileBottom &&
          body.y + body.h > tileTop
        );
        if (!intersects) continue;

        const overlapX = Math.min(body.x + body.w - tileLeft, tileRight - body.x);
        const overlapY = Math.min(body.y + body.h - tileTop, tileBottom - body.y);

        let dx = 0;
        let dy = 0;
        if (overlapX < overlapY) {
          // Resolve along X
          const tileCenterX = tileLeft + ts / 2;
          dx = bodyCenterX < tileCenterX ? -(body.x + body.w - tileLeft) : (tileRight - body.x);
        } else {
          // Resolve along Y
          const tileCenterY = tileTop + ts / 2;
          dy = bodyCenterY < tileCenterY ? -(body.y + body.h - tileTop) : (tileBottom - body.y);
        }

        const mag = Math.abs(dx) + Math.abs(dy);
        if (mag < bestMag) {
          bestMag = mag;
          bestDx = dx;
          bestDy = dy;
          onGround = dy < 0; // pushed up means we are on ground
        }
      }
    }

    return { dx: bestDx, dy: bestDy, onGround };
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


