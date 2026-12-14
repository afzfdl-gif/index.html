import React, {useEffect} from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {AddxKineticStage} from './elements/AddxKineticStage';
import {IlldariFictionalUI} from './elements/IlldariFictionalUI';
import {KenysetSovra3D} from './elements/KenysetSovra3D';
import {MilesSketchLockup} from './elements/MilesSketchLockup';
import {mix, smoothQuint, unit} from './lib/anim';
import {getCameraPose} from './lib/camera';
import {ensureFontsLoaded} from './lib/fonts';

export const MotionTanpaProduk: React.FC = () => {
  useEffect(() => {
    ensureFontsLoaded();
  }, []);

  ensureFontsLoaded();

  const f = useCurrentFrame();
  const cam = getCameraPose(f);

  // Sync outer viewport canvas color with the active world stage so 3D camera tilts never expose dark corner wedges
  const toLight1 = smoothQuint(unit(f, 18, 36));
  const toUiMist = smoothQuint(unit(f, 118, 136));
  const toCosmos = smoothQuint(unit(f, 256, 294));
  const toPaper = smoothQuint(unit(f, 456, 482));

  let rootBg = mix('#060919', '#f2f5ff', toLight1);
  rootBg = mix(rootBg, '#e6edfc', toUiMist);
  rootBg = mix(rootBg, '#080614', toCosmos);
  rootBg = mix(rootBg, '#f4f3ed', toPaper);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: rootBg,
        overflow: 'hidden',
        perspective: 1450,
      }}
    >
      {/* Frame-locked 100% stock organic SFX track */}
      <Audio src={staticFile('audio/master-sfx.wav')} volume={1} />

      {/* Global Continuous 3D Virtual Camera Rig */}
      <AbsoluteFill
        style={{
          transformOrigin: '50% 50%',
          transform: `translate3d(${cam.x.toFixed(2)}px, ${cam.y.toFixed(2)}px, 0) scale(${cam.scale.toFixed(4)}) rotateX(${cam.rotX.toFixed(2)}deg) rotateY(${cam.rotY.toFixed(2)}deg) rotateZ(${cam.rotZ.toFixed(2)}deg)`,
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
      >
        <AddxKineticStage f={f} />
        <IlldariFictionalUI f={f} />
        <KenysetSovra3D f={f} />
        <MilesSketchLockup f={f} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
