import { Time } from '../core/Time';
import { Renderer } from '../core/Renderer';
import { Input } from '../core/Input';

export interface Scene {
  enter(): void;
  exit(): void;
  update(time: Time, input: Input): void;
  render(renderer: Renderer): void;
}


