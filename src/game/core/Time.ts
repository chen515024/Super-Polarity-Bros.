export class Time {
  public lastTimeMs: number | null = null;
  public deltaTimeMs: number = 0;
  public deltaSeconds: number = 0;

  public beginFrame(timestampMs: number): void {
    if (this.lastTimeMs === null) {
      this.lastTimeMs = timestampMs;
      this.deltaTimeMs = 16.67;
      this.deltaSeconds = this.deltaTimeMs / 1000;
      return;
    }
    this.deltaTimeMs = timestampMs - this.lastTimeMs;
    this.deltaSeconds = this.deltaTimeMs / 1000;
    this.lastTimeMs = timestampMs;
  }
}


