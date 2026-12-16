import React from 'react';
import {Composition} from 'remotion';
import {MotionUmkmWa} from './MotionUmkmWa';
import {FPS, HEIGHT, TOTAL_FRAMES, WIDTH} from './lib/anim';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MotionUmkmWa"
      component={MotionUmkmWa}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
