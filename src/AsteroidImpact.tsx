import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useVideoConfig,
} from 'remotion';
import {theme} from './theme';
import {SceneCalmWorld} from './scenes/SceneCalmWorld';
import {SceneAsteroidApproach} from './scenes/SceneAsteroidApproach';
import {SceneScientists} from './scenes/SceneScientists';
import {ScenePanic} from './scenes/ScenePanic';
import {SceneAtmosphere} from './scenes/SceneAtmosphere';
import {SceneSecondsBefore} from './scenes/SceneSecondsBefore';
import {SceneImpact} from './scenes/SceneImpact';
import {SceneShockwave} from './scenes/SceneShockwave';
import {SceneDarkness} from './scenes/SceneDarkness';
import {SceneConclusion} from './scenes/SceneConclusion';
import {FilmGrain} from './components/FilmGrain';
import {Vignette} from './components/Vignette';

export const AsteroidImpact: React.FC = () => {
  const {fps} = useVideoConfig();

  // Scene timings in seconds, roughly synced to the provided VO
  const scenes = [
    {start: 0, end: 12, Component: SceneCalmWorld},
    {start: 12, end: 25, Component: SceneAsteroidApproach},
    {start: 25, end: 38, Component: SceneScientists},
    {start: 38, end: 50, Component: ScenePanic},
    {start: 50, end: 65, Component: SceneAtmosphere},
    {start: 65, end: 75, Component: SceneSecondsBefore},
    {start: 75, end: 90, Component: SceneImpact},
    {start: 90, end: 105, Component: SceneShockwave},
    {start: 105, end: 114.3, Component: SceneDarkness},
  ];

  return (
    <AbsoluteFill style={{backgroundColor: theme.colors.background}}>
      <Audio src={staticFile('voiceover.mp3')} volume={1} />

      {scenes.map(({start, end, Component}, i) => {
        const from = Math.round(start * fps);
        const duration = Math.round((end - start) * fps);
        return (
          <Sequence key={i} from={from} durationInFrames={duration}>
            <Component />
          </Sequence>
        );
      })}

      {/* Conclusion text layer over the last scene */}
      <Sequence from={Math.round(105 * fps)} durationInFrames={Math.round(9.3 * fps)}>
        <SceneConclusion />
      </Sequence>

      <FilmGrain />
      <Vignette />
    </AbsoluteFill>
  );
};
