import React from 'react';
import {AbsoluteFill, Audio, getStaticFiles, staticFile, useCurrentFrame} from 'remotion';
import {Act1Website} from './scenes/Act1Website';
import {Act2Product} from './scenes/Act2Product';
import {HookComparison} from './scenes/HookComparison';

export const NaraVideo: React.FC = () => {
  const f = useCurrentFrame();
  const hasMasterMix = getStaticFiles().some(
    (file) => file.name.replace(/\\/g, '/') === 'audio/nara-master.wav',
  );

  return (
    <AbsoluteFill style={{backgroundColor: '#f6e3d3'}}>
      {hasMasterMix && <Audio src={staticFile('audio/nara-master.wav')} volume={1} />}
      <HookComparison f={f} />
      <Act1Website f={f} />
      <Act2Product f={f} />
    </AbsoluteFill>
  );
};
