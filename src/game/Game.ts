import { Loop } from './core/Loop';
import { Input } from './core/Input';
import { Renderer } from './core/Renderer';
import { Time } from './core/Time';
import type { Scene } from './scenes/Scene';

export class Game {
  private readonly canvas: HTMLCanvasElement;
  private readonly loop: Loop;
  private readonly input: Input = new Input();
  private renderer: Renderer | null = null;
  private scene: Scene | null = null;

  constructor(canvas: HTMLCanvasElement, initialScene: Scene) {
    this.canvas = canvas;
    this.loop = new Loop((time: Time) => this.onUpdate(time));
    this.setScene(initialScene);
  }

  public start(): void {
    this.input.attach(window);
    this.renderer = new Renderer(this.canvas);
    this.loop.start();
  }

  public stop(): void {
    this.loop.stop();
    this.input.detach(window);
  }

  public setScene(scene: Scene): void {
    if (this.scene) this.scene.exit();
    this.scene = scene;
    this.scene.enter();
  }

  private onUpdate(time: Time): void {
    if (!this.scene || !this.renderer) return;
    this.scene.update(time, this.input);
    this.scene.render(this.renderer);
  }
}


