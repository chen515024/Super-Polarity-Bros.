import { Time } from '../core/Time';
import { Renderer } from '../core/Renderer';
import { Input } from '../core/Input';
import type { Scene } from './Scene';
import { TileMap } from '../maps/TileMap';
import { Player } from '../entities/Player';

export class LevelScene implements Scene {
  private map: TileMap;
  private player: Player;

  constructor() {
    const tiles = this.generateDemoTiles(20, 12);
    this.map = new TileMap(20, 12, 16, tiles);
    this.player = new Player(24, 16);
  }

  public enter(): void {}
  public exit(): void {}

  public update(time: Time, input: Input): void {
    this.player.update(time, input, this.map);
  }

  public render(renderer: Renderer): void {
    renderer.clear();
    this.map.render(renderer);
    this.player.render(renderer);
  }

  private generateDemoTiles(w: number, h: number): number[][] {
    const t: number[][] = [];
    for (let y = 0; y < h; y++) {
      const row: number[] = [];
      for (let x = 0; x < w; x++) {
        // ground
        if (y >= h - 2) row.push(1);
        else row.push(0);
      }
      t.push(row);
    }
    // simple platform
    for (let x = 6; x < 14; x++) t[7][x] = 1;
    return t;
  }
}


