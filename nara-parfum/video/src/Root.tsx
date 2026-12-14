import React from 'react';
import {Composition} from 'remotion';
import {NaraVideo} from './NaraVideo';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Nara"
      component={NaraVideo}
      durationInFrames={840}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
