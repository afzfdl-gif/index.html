import React from 'react';
import {Composition} from 'remotion';
import {MotionTanpaProduk} from './MotionTanpaProduk';
import {FPS, HEIGHT, TOTAL_FRAMES, WIDTH} from './lib/anim';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MotionTanpaProduk"
      component={MotionTanpaProduk}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
