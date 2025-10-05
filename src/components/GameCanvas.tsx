import { useEffect, useRef } from 'react';
import { Game } from '../game/Game';
import { LevelScene } from '../game/scenes/LevelScene';

export function GameCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const game = new Game(canvas, new LevelScene());
    game.start();
    return () => game.stop();
  }, []);

  return (
    <canvas ref={canvasRef} width={320} height={180} style={{
      width: '960px', // 3x upscale
      height: '540px',
      border: '1px solid #333',
      imageRendering: 'pixelated'
    }} />
  );
}


