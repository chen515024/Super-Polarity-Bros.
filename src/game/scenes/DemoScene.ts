import { Time } from '../core/Time';
import { Renderer } from '../core/Renderer';
import { Input } from '../core/Input';
import type { Scene } from './Scene';

export class DemoScene implements Scene {
  private x: number = 40;
  private y: number = 140;
  private vx: number = 0;

  public enter(): void {}
  public exit(): void {}

  public update(time: Time, input: Input): void {
    const speed = 120; // px/s
    this.vx = 0;
    if (input.isDown('ArrowLeft')) this.vx -= speed;
    if (input.isDown('ArrowRight')) this.vx += speed;
    this.x += this.vx * time.deltaSeconds;
  }

  public render(renderer: Renderer): void {
    renderer.clear();
    renderer.drawRect(this.x, this.y, 16, 16, '#ffcc00');
  }
}


