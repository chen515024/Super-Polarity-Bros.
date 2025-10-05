import { Time } from '../core/Time';
import { Renderer } from '../core/Renderer';
import { Input } from '../core/Input';
import type { Scene } from './Scene';
import { TileMap } from '../maps/TileMap';
import { Player } from '../entities/Player';
import { level1_1 } from '../maps/levels/level1_1';
import { Goomba } from '../entities/Goomba';
import { Mushroom } from '../entities/Mushroom';
import { Brick } from '../entities/Brick';
import { HeartSprite } from '../assets/PixelSprite';

export class LevelScene implements Scene {
  private map: TileMap;
  private player: Player;
  private cameraX: number = 0;
  private goombas: Goomba[] = [];
  private mushrooms: Mushroom[] = [];
  private bricks: Brick[] = [];
  private gameOver: boolean = false;

  constructor() {
    const { width, height, tileSize, tiles } = level1_1();
    this.map = new TileMap(width, height, tileSize, tiles);
    const groundTopY = (height - 2) * tileSize; // top of ground tiles
    this.player = new Player(24, groundTopY - 16); // ensure on ground
    // place some entities
    this.goombas.push(new Goomba(160, 16));
    this.goombas.push(new Goomba(320, 16));
    this.mushrooms.push(new Mushroom(260, 16));
    // simple brick line
    for (let i = 0; i < 6; i++) this.bricks.push(new Brick(200 + i * 16, 16 * 6));
  }

  public enter(): void {}
  public exit(): void {}

  public update(time: Time, input: Input): void {
    if (this.gameOver) return;

    this.player.update(time, input, this.map);
    for (const g of this.goombas) g.update(time, this.map);
    for (const m of this.mushrooms) m.update(time, this.map);
    // player vs goomba: stomp or damage
    for (let i = this.goombas.length - 1; i >= 0; i--) {
      const g = this.goombas[i];
      const overlap = !(this.player.x + this.player.w <= g.x ||
                        this.player.x >= g.x + g.w ||
                        this.player.y + this.player.h <= g.y ||
                        this.player.y >= g.y + g.h);
      if (!overlap) continue;
      const playerBottom = this.player.y + this.player.h;
      const goombaTop = g.y;
      const verticalSpeedDown = this.player.vy > 0;
      const isStomp = verticalSpeedDown && playerBottom - goombaTop > 0 && playerBottom - goombaTop < 8;
      if (isStomp) {
        this.goombas.splice(i, 1);
        this.player.vy = -180;
        this.player.onGround = false;
      } else if (this.player.invincibleTime <= 0) {
        this.player.hp = Math.max(0, this.player.hp - 1);
        this.player.invincibleTime = 1.0; // 1s i-frames
      }
    }

    // player vs mushroom: heal +1 and remove
    for (let i = this.mushrooms.length - 1; i >= 0; i--) {
      const m = this.mushrooms[i];
      const overlap = !(this.player.x + this.player.w <= m.x ||
                        this.player.x >= m.x + m.w ||
                        this.player.y + this.player.h <= m.y ||
                        this.player.y >= m.y + m.h);
      if (!overlap) continue;
      this.mushrooms.splice(i, 1);
      this.player.hp = Math.min(5, this.player.hp + 1);
    }

    if (this.player.hp <= 0) {
      this.gameOver = true;
    }

    // fall out of level: instant game over
    const levelHeightPx = this.map.height * this.map.tileSize;
    if (this.player.y > levelHeightPx + 50) {
      this.player.hp = 0;
      this.gameOver = true;
    }
  }

  public render(renderer: Renderer): void {
    renderer.clear();
    // camera follow with bounds using actual view width (square viewport in CSS px)
    const viewWidth = Math.min(renderer.getCssWidth(), renderer.getCssHeight());
    const levelWidthPx = this.map.width * this.map.tileSize;
    const target = this.player.x + this.player.w / 2 - viewWidth / 2;
    this.cameraX = Math.max(0, Math.min(Math.max(0, levelWidthPx - viewWidth), target));

    renderer.beginClipRect(0, 0, viewWidth, viewWidth);
    this.map.render(renderer, this.cameraX, 0);
    for (const b of this.bricks) b.render(renderer, this.cameraX, 0);
    for (const g of this.goombas) g.render(renderer, this.cameraX, 0);
    for (const m of this.mushrooms) m.render(renderer, this.cameraX, 0);
    this.player.render(renderer, this.cameraX, 0);
    renderer.endClip();

    // UI HP (top-right) using HeartSprite icons
    {
      const hearts = Math.max(0, this.player.hp);
      const pad = 6;
      const iconW = HeartSprite.width;
      const totalW = hearts * iconW + Math.max(0, hearts - 1) * pad;
      let x = renderer.getCssWidth() - 8 - totalW;
      const y = 8;
      for (let i = 0; i < hearts; i++) {
        HeartSprite.draw(renderer, x, y);
        x += iconW + pad;
      }
    }

    if (this.gameOver) {
      renderer.drawText('GAME OVER', renderer.getWidth() / 2, 12, '#fff', '16px monospace', 'center');
    }
  }

  // demo generator removed; using level1_1
  // keep file minimal
  private generateDemoTiles(w: number, h: number): number[][] { return []; }
}


