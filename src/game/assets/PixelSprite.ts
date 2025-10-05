import { Renderer } from '../core/Renderer';

export type SpritePattern = string[]; // each string is a row; characters map to palette keys

export class PixelSprite {
  public readonly width: number;
  public readonly height: number;
  private readonly pattern: SpritePattern;
  private readonly palette: Record<string, string>;

  constructor(pattern: SpritePattern, palette: Record<string, string>) {
    this.pattern = pattern;
    this.height = pattern.length;
    this.width = pattern[0]?.length ?? 0;
    this.palette = palette;
  }

  public draw(renderer: Renderer, x: number, y: number): void {
    for (let j = 0; j < this.height; j++) {
      const row = this.pattern[j];
      for (let i = 0; i < this.width; i++) {
        const key = row[i];
        const color = this.palette[key];
        if (!color || key === '.') continue;
        renderer.drawRect(x + i, y + j, 1, 1, color);
      }
    }
  }
}

// Minimal 16x16-like Mario head+body placeholder
export const MarioSprite = new PixelSprite([
  '................',
  '....rrr.........',
  '...rRRRr........',
  '..rRRRRRr.......',
  '..rRyyyRr.......',
  '..rRyyyRr.......',
  '..rRRRRRr.......',
  '...rRRRr........',
  '....bbb.........',
  '...bbbbbb.......',
  '..bbrrrrbb......',
  '..brrrrrrb......',
  '..brrrrrrb......',
  '..brrrrrrb......',
  '...b....b.......',
  '................',
], {
  r: '#8B4513',
  R: '#A0522D',
  y: '#FFD37F',
  b: '#C00000',
  '.': 'transparent',
});

// Simple pixel heart icon (10x9)
export const HeartSprite = new PixelSprite([
  '..rr..rr..',
  '.rrrrrrrr.',
  'rrrrrrrrrr',
  'rrrrrrrrrr',
  '.rrrrrrrr.',
  '..rrrrrr..',
  '...rrrr...',
  '....rr....',
  '.....r....',
], {
  r: '#E33',
  '.': 'transparent',
});


