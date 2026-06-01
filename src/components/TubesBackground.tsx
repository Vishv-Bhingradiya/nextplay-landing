'use client';

import React, { useEffect, useRef, useState } from 'react';

interface TubesBackgroundProps {
  children?: React.ReactNode;
  className?: string;
  enableClickInteraction?: boolean;
}

/**
 * Premium 3D Tubes Background Component
 * Features neon tubes that follow cursor movement with interactive color randomization
 */
export function TubesBackground({
  children,
  className,
  enableClickInteraction = true,
}: TubesBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const tubesRef = useRef<any>(null);

  useEffect(() => {
    let mounted = true;
    let cleanup: (() => void) | undefined;

    const initTubes = async () => {
      if (!canvasRef.current) return;

      try {
        // @ts-ignore
        const module = await import(
          'https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js'
        );
        const TubesCursor = module.default;

        if (!mounted) return;

        const app = TubesCursor(canvasRef.current, {
          tubes: {
            colors: ['#f967fb', '#6958d5', '#00d9ff'],
            lights: {
              intensity: 200,
              colors: ['#f967fb', '#6958d5', '#00d9ff', '#53bc28'],
            },
          },
        });

        tubesRef.current = app;
        setIsLoaded(true);
      } catch (error) {
        console.error('Failed to load TubesCursor:', error);
      }
    };

    initTubes();

    return () => {
      mounted = false;
    };
  }, []);

  const handleClick = () => {
    if (!enableClickInteraction || !tubesRef.current) return;

    const colors = ['#f967fb', '#6958d5', '#00d9ff'];
    const lightsColors = ['#f967fb', '#6958d5', '#00d9ff', '#53bc28'];

    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    const randomLightColor = lightsColors[Math.floor(Math.random() * lightsColors.length)];

    try {
      if (tubesRef.current.tubes?.setColors) {
        tubesRef.current.tubes.setColors([randomColor, randomColor, randomColor]);
      }
      if (tubesRef.current.tubes?.setLightsColors) {
        tubesRef.current.tubes.setLightsColors([randomLightColor, randomLightColor, randomLightColor, randomLightColor]);
      }
    } catch (e) {
      console.warn('Could not update tube colors:', e);
    }
  };

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-dark ${className || ''}`}
      onClick={handleClick}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block"
        style={{
          touchAction: 'none',
          cursor: enableClickInteraction ? 'pointer' : 'default',
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark/30 to-dark/50 pointer-events-none" />

      <div className="relative z-10 w-full h-full pointer-events-none">
        {children}
      </div>
    </div>
  );
}
