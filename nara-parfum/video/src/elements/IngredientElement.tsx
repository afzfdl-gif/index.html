import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp01, enterBlur, springAnticipate} from '../lib/anim';
import {LINE, MUTED, SANS} from '../lib/variants';

type Props = {
  f: number;
  startFrame: number;
  photo: string;
  roleLabel?: string; // e.g. "Top"
  nameLabel?: string; // e.g. "Bergamot"
  accentColor?: string;
  size: number;
  floatPeriod?: number;
  floatPhase?: number;
  floatRoll?: number;
  dofBlurPx?: number;
  chipSide?: 'bottom' | 'right' | 'none';
};

/**
 * Dedicated realistic Ingredient photo element (Bergamot, Melati, Cendana, etc.)
 * with independent anticipation->overshoot->settle spring, organic float, DOF blur, and optional chip.
 */
export const IngredientElement: React.FC<Props> = ({
  f,
  startFrame,
  photo,
  roleLabel,
  nameLabel,
  accentColor = '#833b22',
  size,
  floatPeriod = 6.8,
  floatPhase = 0,
  floatRoll = 7,
  dofBlurPx = 0,
  chipSide = 'bottom',
}) => {
  const s = springAnticipate(f, startFrame, {
    antiFrames: 3,
    dip: 0.09,
    damping: 12.5,
    stiffness: 180,
    mass: 0.85,
  });
  const vis = clamp01((f - startFrame + 1) / 5);
  if (vis <= 0.001) return null;

  const t = f / 30;
  const angle = ((t + floatPhase) / floatPeriod) * Math.PI * 2;
  const fx = Math.sin(angle) * 6;
  const fy = Math.cos(angle * 0.9) * -9;
  const fr = Math.sin(angle * 0.85) * floatRoll + (1 - s) * -14;

  const sc = 0.72 + 0.28 * s;
  const blur = Math.max(dofBlurPx, enterBlur(f, startFrame, 12, 8));

  const chip =
    chipSide !== 'none' && roleLabel && nameLabel ? (
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '8px 15px',
          borderRadius: 999,
          background: 'rgba(255, 248, 236, 0.94)',
          border: '1px solid #fff8ec',
          boxShadow: '0 8px 22px rgba(60, 32, 31, 0.12)',
          color: MUTED,
          font: `700 15px/1 ${SANS}`,
          letterSpacing: '0.13em',
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
          transform: `scale(${(0.85 + 0.15 * s).toFixed(3)})`,
        }}
      >
        <span>{roleLabel}</span>
        <b
          style={{
            color: accentColor,
            paddingLeft: 8,
            borderLeft: `1px solid ${LINE}`,
          }}
        >
          {nameLabel}
        </b>
      </div>
    ) : null;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: chipSide === 'right' ? 'row' : 'column',
        alignItems: 'center',
        gap: chipSide === 'right' ? 16 : 6,
        opacity: vis,
        transform: `translate3d(${fx.toFixed(2)}px, ${(fy + (1 - s) * 28).toFixed(2)}px, 0) scale(${sc.toFixed(4)})`,
        filter: blur > 0.2 ? `blur(${blur.toFixed(2)}px)` : undefined,
      }}
    >
      <div
        style={{
          width: size,
          height: size * 0.9,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `rotate(${fr.toFixed(2)}deg)`,
          filter: 'drop-shadow(8px 13px 12px rgba(64, 39, 20, 0.26))',
        }}
      >
        <Img
          src={staticFile(photo)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
          }}
        />
      </div>
      {chip}
    </div>
  );
};
