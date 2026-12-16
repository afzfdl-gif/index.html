import React, {useEffect} from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Act1AbworkssOpening} from './elements/Act1AbworkssOpening';
import {Act2OrangeBasketMorph} from './elements/Act2OrangeBasketMorph';
import {Act3AddxDarkGrid} from './elements/Act3AddxDarkGrid';
import {Act4BzLockupEnd} from './elements/Act4BzLockupEnd';
import {CLAMP, mix, smoothQuint, unit} from './lib/anim';
import {getCameraPose} from './lib/camera';
import {ensureFontsLoaded} from './lib/fonts';

export const MotionUmkmWa: React.FC = () => {
  useEffect(() => {
    ensureFontsLoaded();
  }, []);

  ensureFontsLoaded();

  const f = useCurrentFrame();
  const cam = getCameraPose(f);

  // Continuous background transition:
  // 0..220: Pitch black (#000000) of @ab.workss (ref-04)
  // 220..248: Morphs seamlessly (zero hard cut) into Addx Studio dark obsidian-midnight (#040716)
  const toAddxDark = smoothQuint(unit(f, 220, 248));
  const toEndEmeraldTint = smoothQuint(unit(f, 362, 392));

  let rootBg = mix('#000000', '#040715', toAddxDark);
  rootBg = mix(rootBg, '#030612', toEndEmeraldTint);

  // Continuous ambient horizon lighting (oversized -360px canvas so 3D tilts never expose border seams)
  const addxGlowOp = interpolate(toAddxDark, [0, 1], [0, 1], CLAMP);
  const endEmeraldOp = interpolate(toEndEmeraldTint, [0, 1], [0, 1], CLAMP);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: rootBg,
        overflow: 'hidden',
        perspective: 1450,
      }}
    >
      {/* Sparse organic stock SFX track (zero VO, zero jingle/shimmer/bell, whoosh only on act transitions) */}
      <Audio src={staticFile('audio/master-sfx.wav')} volume={1} />

      {/* Global Single Continuous 3D Camera Rig */}
      <AbsoluteFill
        style={{
          transformOrigin: '50% 50%',
          transform: `translate3d(${cam.x.toFixed(2)}px, ${cam.y.toFixed(2)}px, 0) scale(${cam.scale.toFixed(4)}) rotateX(${cam.rotX.toFixed(2)}deg) rotateY(${cam.rotY.toFixed(2)}deg) rotateZ(${cam.rotZ.toFixed(2)}deg)`,
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
      >
        {/* Oversized world backdrop ensuring zero dark/light edge seams under 3D rotation */}
        <div
          style={{
            position: 'absolute',
            inset: -380,
            backgroundColor: rootBg,
            pointerEvents: 'none',
          }}
        >
          {/* Addx Studio (ref-08) signature bottom royal-indigo horizon glow */}
          {addxGlowOp > 0.002 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                opacity: addxGlowOp,
                background:
                  'radial-gradient(ellipse 92% 42% at 50% 88%, rgba(33, 68, 228, 0.46) 0%, rgba(15, 32, 118, 0.26) 46%, rgba(4, 7, 21, 0) 80%)',
              }}
            />
          )}

          {/* Subtle B&Z emerald-indigo ambient balance in Act 4 */}
          {endEmeraldOp > 0.002 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                opacity: endEmeraldOp * 0.72,
                background:
                  'radial-gradient(circle 680px at 50% 42%, rgba(16, 198, 110, 0.14) 0%, rgba(28, 64, 210, 0.12) 45%, rgba(3, 6, 18, 0) 78%)',
              }}
            />
          )}
        </div>

        {/* 4 Overlapping Seamless Acts on Shared World Coordinates */}
        <Act1AbworkssOpening f={f} />
        <Act2OrangeBasketMorph f={f} />
        <Act3AddxDarkGrid f={f} />
        <Act4BzLockupEnd f={f} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
