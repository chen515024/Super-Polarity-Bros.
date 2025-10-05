import { Renderer } from '../core/Renderer';

export class Brick {
  x: number; y: number; w: number = 16; h: number = 16;
  constructor(x: number, y: number) { this.x = x; this.y = y; }
  public render(renderer: Renderer, camX: number = 0, camY: number = 0): void {
    renderer.drawRect(Math.floor(this.x - camX), Math.floor(this.y - camY), this.w, this.h, '#b73');
  }
}


