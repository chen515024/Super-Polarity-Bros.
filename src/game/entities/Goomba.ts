import { Time } from '../core/Time';
import { Renderer } from '../core/Renderer';
import { TileMap } from '../maps/TileMap';

export class Goomba {
  x: number; y: number; w: number = 12; h: number = 12;
  vx: number = -40; vy: number = 0;
  onGround: boolean = false;
  constructor(x: number, y: number) { this.x = x; this.y = y; }

  public update(time: Time, map: TileMap): void {
    const gravity = 900;
    this.vy += gravity * time.deltaSeconds;
    // move X
    this.x += this.vx * time.deltaSeconds;
    let res = map.collideAABB({ x: this.x, y: this.y, w: this.w, h: this.h });
    this.x += res.dx;
    if (res.dx !== 0) this.vx = -this.vx; // bounce on walls
    // move Y
    this.y += this.vy * time.deltaSeconds;
    res = map.collideAABB({ x: this.x, y: this.y, w: this.w, h: this.h });
    this.y += res.dy;
    if (res.dy !== 0) this.vy = 0;
    this.onGround = res.onGround;
  }

  public render(renderer: Renderer, camX: number = 0, camY: number = 0): void {
    renderer.drawRect(Math.floor(this.x - camX), Math.floor(this.y - camY), this.w, this.h, '#a52');
  }
}


