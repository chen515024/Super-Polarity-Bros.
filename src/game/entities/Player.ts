import type { Body } from '../physics/AABB';
import { Input } from '../core/Input';
import { Time } from '../core/Time';
import { Renderer } from '../core/Renderer';
import { MarioSprite } from '../assets/PixelSprite';
import { TileMap } from '../maps/TileMap';

export class Player implements Body {
  x: number;
  y: number;
  w: number = 12;
  h: number = 16;
  vx: number = 0;
  vy: number = 0;
  onGround: boolean = false;
  hp: number = 3;
  invincibleTime: number = 0; // seconds

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  public update(time: Time, input: Input, map: TileMap): void {
    const accel = 300;
    const maxSpeed = 120;
    const gravity = 900;
    const jumpVelocity = -380;

    // Horizontal control
    let ax = 0;
    if (input.isDown('ArrowLeft')) ax -= accel;
    if (input.isDown('ArrowRight')) ax += accel;
    this.vx += ax * time.deltaSeconds;
    // Clamp
    if (this.vx > maxSpeed) this.vx = maxSpeed;
    if (this.vx < -maxSpeed) this.vx = -maxSpeed;
    // Friction when no input
    if (ax === 0) this.vx *= 0.85;

    // Gravity
    this.vy += gravity * time.deltaSeconds;

    // Timers countdown
    if (this.invincibleTime > 0) this.invincibleTime = Math.max(0, this.invincibleTime - time.deltaSeconds);

    // Jump
    if (this.onGround && (input.isDown('Space') || input.isDown('ArrowUp'))) {
      this.vy = jumpVelocity;
      this.onGround = false;
    }

    // Integrate
    this.x += this.vx * time.deltaSeconds;
    let res = map.collideAABB({ x: this.x, y: this.y, w: this.w, h: this.h });
    this.x += res.dx;

    this.y += this.vy * time.deltaSeconds;
    res = map.collideAABB({ x: this.x, y: this.y, w: this.w, h: this.h });
    this.y += res.dy;
    if (res.dy !== 0) {
      this.vy = 0;
    }
    this.onGround = res.onGround;
  }

  public render(renderer: Renderer, camX: number = 0, camY: number = 0): void {
    // Draw sprite with 1px per pixel; align bottom-left of sprite to body bottom-left
    const spriteScale = 1;
    const offsetX = Math.floor(this.x - camX);
    const offsetY = Math.floor(this.y - camY);
    // Blink while invincible
    if (this.invincibleTime > 0) {
      const blink = Math.floor(this.invincibleTime * 10) % 2 === 0;
      if (blink) return;
    }
    // Clear body rect via renderer not needed; scene clears
    MarioSprite.draw(renderer, offsetX, offsetY);
  }
}


