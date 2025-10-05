import { useEffect, useRef } from 'react';
import { Game } from '../game/Game';
import { LevelScene } from '../game/scenes/LevelScene';

export function GameCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const game = new Game(canvas, new LevelScene());

    const setSize = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0); // keep drawing in CSS pixels
    };
    setSize();
    window.addEventListener('resize', setSize);

    game.start();
    return () => {
      window.removeEventListener('resize', setSize);
      game.stop();
    };
  }, []);

  return (
    <canvas ref={canvasRef} style={{
      width: '100vw',
      height: '100vh',
      display: 'block',
      imageRendering: 'pixelated'
    }} />
  );
}


