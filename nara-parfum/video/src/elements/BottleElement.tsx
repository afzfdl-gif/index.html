import React from 'react';
import {Img, staticFile} from 'remotion';
import {V, mixPal} from '../lib/variants';

type Props = {
  f: number;
  weights: [number, number, number]; // [senja, hujan, malam]
  width: number;
  tiltDeg?: number;
  pitchDeg?: number;
  yawDeg?: number;
  bobAmplitude?: number;
  shadowOpacity?: number;
  glowOpacity?: number;
};

/**
 * Dedicated realistic NARA Bottle element using the 3 authentic bottle photos
 * (bottle-senja.webp, bottle-hujan.webp, bottle-malam.webp — all 546x900 RGBA).
 * Supports seamless multi-variant morph crossfade, 3D tilt, and natural levitation.
 */
export const BottleElement: React.FC<Props> = ({
  f,
  weights,
  width,
  tiltDeg = 0,
  pitchDeg = 0,
  yawDeg = 0,
  bobAmplitude = 7,
  shadowOpacity = 0.44,
  glowOpacity = 0,
}) => {
  const height = width * (900 / 546);
  const t = f / 30;
  const bobY = -bobAmplitude * 0.5 + bobAmplitude * 0.5 * Math.cos((2 * Math.PI * t) / 5.4);
  const pal = mixPal(weights);

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        perspective: 900,
      }}
    >
      {/* Optional warm ambient backlight behind glass */}
      {glowOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: '-18% -24%',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${pal.haloLight} 0%, ${pal.halo} 42%, transparent 72%)`,
            opacity: glowOpacity,
            filter: 'blur(26px)',
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Ground contact shadow */}
      {shadowOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: '14%',
            bottom: '-3.5%',
            width: '72%',
            height: '7.5%',
            borderRadius: '50%',
            background: pal.shadow,
            opacity: shadowOpacity * (0.92 + 0.08 * (bobY / Math.max(1, bobAmplitude))),
            filter: `blur(${Math.max(8, width * 0.055).toFixed(1)}px)`,
          }}
        />
      )}

      {/* 3D levitating bottle body */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transform: `translate3d(0, ${bobY.toFixed(2)}px, 0) rotateX(${pitchDeg.toFixed(2)}deg) rotateY(${yawDeg.toFixed(2)}deg) rotateZ(${tiltDeg.toFixed(2)}deg)`,
          transformStyle: 'preserve-3d',
          filter: `drop-shadow(${(width * 0.045).toFixed(1)}px ${(width * 0.075).toFixed(1)}px ${(width * 0.06).toFixed(1)}px rgba(56,34,24,0.26))`,
        }}
      >
        {V.map((v, idx) => {
          const op = Math.max(0, Math.min(1, weights[idx]));
          if (op < 0.005) return null;
          return (
            <Img
              key={v.id}
              src={staticFile(v.bottlePhoto)}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                opacity: op,
              }}
            />
          );
        })}
      </div>
    </div>
  );
};
