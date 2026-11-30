import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import React from 'react';

const generateStars = (count: number, seed: number) => {
  const stars = [];
  let s = seed;
  for (let i = 0; i < count; i++) {
    s = (s * 16807 + 0) % 2147483647;
    const x = (s % 1000) / 10;
    s = (s * 16807 + 0) % 2147483647;
    const y = (s % 1000) / 10;
    s = (s * 16807 + 0) % 2147483647;
    const size = 0.5 + (s % 20) / 10;
    s = (s * 16807 + 0) % 2147483647;
    const opacity = 0.3 + (s % 70) / 100;
    stars.push({x, y, size, opacity, id: i});
  }
  return stars;
};

export const Stars: React.FC<{count?: number; twinkle?: boolean}> = ({
  count = 120,
  twinkle = true,
}) => {
  const frame = useCurrentFrame();
  const stars = React.useMemo(() => generateStars(count, 42), [count]);

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {stars.map((star) => {
        const twinkleOpacity = twinkle
          ? star.opacity * (0.7 + 0.3 * Math.sin(frame * 0.05 + star.id))
          : star.opacity;
        return (
          <div
            key={star.id}
            style={{
              position: 'absolute',
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
              borderRadius: '50%',
              backgroundColor: '#ffffff',
              opacity: twinkleOpacity,
              boxShadow: `0 0 ${star.size * 2}px rgba(255,255,255,0.5)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
