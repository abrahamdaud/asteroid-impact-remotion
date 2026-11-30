import {AbsoluteFill, useCurrentFrame} from 'remotion';

export const FilmGrain: React.FC = () => {
  const frame = useCurrentFrame();
  // Deterministic noise using frame
  const opacity = 0.04 + (Math.sin(frame * 0.1) * 0.01);

  return (
    <AbsoluteFill
      style={{
        opacity,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        pointerEvents: 'none',
        mixBlendMode: 'overlay',
      }}
    />
  );
};
