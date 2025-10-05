import { Time } from './Time';

export type UpdateCallback = (time: Time) => void;

export class Loop {
  private rafId: number | null = null;
  private readonly time: Time = new Time();
  private readonly update: UpdateCallback;

  constructor(update: UpdateCallback) {
    this.update = update;
  }

  public start(): void {
    if (this.rafId !== null) return;
    const tick = (t: number) => {
      this.time.beginFrame(t);
      this.update(this.time);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  public stop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }
}


