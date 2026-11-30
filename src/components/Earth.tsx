import {interpolate, useCurrentFrame, Easing} from 'remotion';
import {theme} from '../theme';

export const Earth: React.FC<{
  scale?: number;
  x?: number;
  y?: number;
  rotation?: number;
  showAtmosphere?: boolean;
}> = ({
  scale = 1,
  x = 0,
  y = 0,
  rotation = 0,
  showAtmosphere = true,
}) => {
  const frame = useCurrentFrame();
  const cloudOffset = frame * 0.05;

  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        width: 400 * scale,
        height: 400 * scale,
        transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) rotate(${rotation}deg)`,
      }}
    >
      {/* Atmosphere glow */}
      {showAtmosphere && (
        <div
          style={{
            position: 'absolute',
            inset: -30,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(100,180,255,0.25) 0%, transparent 70%)',
            filter: 'blur(10px)',
          }}
        />
      )}
      {/* Planet body */}
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          background: `
            radial-gradient(circle at 30% 30%, #4a90d9 0%, #1a4f8b 40%, #0d2b4d 100%),
            linear-gradient(135deg, transparent 40%, rgba(45,106,79,0.6) 50%, transparent 60%),
            linear-gradient(45deg, transparent 30%, rgba(45,106,79,0.5) 45%, transparent 55%)
          `,
          boxShadow: `
            inset -20px -20px 40px rgba(0,0,0,0.5),
            0 0 60px rgba(100,180,255,0.3)
          `,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {/* Continents suggestion */}
        <div
          style={{
            position: 'absolute',
            width: '40%',
            height: '30%',
            background: 'rgba(45,106,79,0.7)',
            borderRadius: '40% 60% 50% 40%',
            top: '25%',
            left: '15%',
            transform: `rotate(${cloudOffset * 0.2}deg)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: '25%',
            height: '40%',
            background: 'rgba(45,106,79,0.6)',
            borderRadius: '50% 40% 60% 50%',
            top: '40%',
            right: '20%',
          }}
        />
        {/* Clouds */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `
              radial-gradient(ellipse at ${40 + Math.sin(cloudOffset * 0.1) * 10}% 30%, rgba(255,255,255,0.25) 0%, transparent 40%),
              radial-gradient(ellipse at ${60 + Math.cos(cloudOffset * 0.08) * 10}% 60%, rgba(255,255,255,0.2) 0%, transparent 35%)
            `,
          }}
        />
      </div>
    </div>
  );
};
