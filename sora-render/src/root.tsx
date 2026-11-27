import React from 'react';
import {Composition} from 'remotion';
import {SoraAftermovie} from './sora-aftermovie';

export const Root: React.FC = () => (
  <Composition
    id="SoraAfternoon"
    component={SoraAftermovie}
    durationInFrames={360}
    fps={30}
    width={1920}
    height={1080}
  />
);
