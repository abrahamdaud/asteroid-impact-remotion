import {Composition} from 'remotion';
import {AsteroidImpact} from './AsteroidImpact';
import {theme} from './theme';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AsteroidImpact"
        component={AsteroidImpact}
        durationInFrames={3430}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />
    </>
  );
};
