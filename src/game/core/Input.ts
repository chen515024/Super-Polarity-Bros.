export type KeyState = 'up' | 'down';

export class Input {
  private keyStates: Map<string, KeyState> = new Map();

  public attach(element: HTMLElement | Window = window): void {
    element.addEventListener('keydown', this.onKeyDown);
    element.addEventListener('keyup', this.onKeyUp);
  }

  public detach(element: HTMLElement | Window = window): void {
    element.removeEventListener('keydown', this.onKeyDown);
    element.removeEventListener('keyup', this.onKeyUp);
  }

  public isDown(code: string): boolean {
    return this.keyStates.get(code) === 'down';
  }

  private onKeyDown = (e: KeyboardEvent) => {
    this.keyStates.set(e.code, 'down');
  };

  private onKeyUp = (e: KeyboardEvent) => {
    this.keyStates.set(e.code, 'up');
  };
}


