import {useCurrentFrame} from 'remotion';
import {theme} from '../theme';

export const Asteroid: React.FC<{
  scale?: number;
  x?: number;
  y?: number;
  rotation?: number;
  glowing?: boolean;
}> = ({
  scale = 1,
  x = 0,
  y = 0,
  rotation = 0,
  glowing = false,
}) => {
  const frame = useCurrentFrame();
  const rot = rotation + frame * 0.3;

  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        width: 180 * scale,
        height: 160 * scale,
        transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) rotate(${rot}deg)`,
      }}
    >
      {glowing && (
        <div
          style={{
            position: 'absolute',
            inset: -40,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,100,30,0.5) 0%, transparent 70%)',
            filter: 'blur(15px)',
          }}
        />
      )}
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '45% 55% 50% 50%',
          background: `
            radial-gradient(circle at 35% 30%, #8a7a6a 0%, #5a4a3a 50%, #3a2a1a 100%)
          `,
          boxShadow: `
            inset -15px -15px 30px rgba(0,0,0,0.6),
            inset 10px 10px 20px rgba(255,255,255,0.05),
            0 0 ${glowing ? 40 : 10}px rgba(255,80,20,${glowing ? 0.4 : 0.1})
          `,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Craters */}
        <div style={{position: 'absolute', width: '20%', height: '18%', borderRadius: '50%', background: 'rgba(0,0,0,0.4)', top: '20%', left: '25%'}} />
        <div style={{position: 'absolute', width: '15%', height: '14%', borderRadius: '50%', background: 'rgba(0,0,0,0.35)', top: '50%', left: '55%'}} />
        <div style={{position: 'absolute', width: '12%', height: '11%', borderRadius: '50%', background: 'rgba(0,0,0,0.3)', top: '35%', right: '20%'}} />
        <div style={{position: 'absolute', width: '18%', height: '16%', borderRadius: '50%', background: 'rgba(0,0,0,0.25)', bottom: '20%', left: '30%'}} />
      </div>
    </div>
  );
};
