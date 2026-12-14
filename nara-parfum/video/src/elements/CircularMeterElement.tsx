import React from 'react';
import {clamp01, enterBlur, smoothQuint, springAnticipate} from '../lib/anim';
import {SANS, SERIF} from '../lib/variants';

export const METER_CENTER = {cx: 724, cy: 960};

type Props = {
  f: number;
};

/**
 * Locked Circular Endurance Meter (frames 536..632, 18.0s - 21.0s):
 * - Frosted warm espresso-amber glass housing beside the Senja bottle
 * - Rising amber liquid wave + SVG ring strokeDashoffset = 2*pi*r*(1 - progress)
 * - Counter climbs 0 -> 12 ("jam tahan lama"), locks at 12 and holds cleanly before circle-wipe.
 */
export const CircularMeterElement: React.FC<Props> = ({f}) => {
  if (f < 534 || f >= 634) return null;

  const sIn = springAnticipate(f, 538, {
    antiFrames: 3,
    dip: 0.07,
    damping: 13.5,
    stiffness: 180,
    mass: 0.86,
  });
  const vis = clamp01((f - 536) / 6);
  const blur = enterBlur(f, 538, 12, 8);

  // Progress 0 -> 1 across frames 548..604, then holds steady at 1.0 until circle-wipe (620..632)
  const prog = smoothQuint(clamp01((f - 548) / 56));
  const hours = Math.round(prog * 12);
  const r = 166;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ * (1 - prog);

  // Subtle pop when reaching 12 at f=604
  const lockPop =
    f >= 603
      ? springAnticipate(f, 603, {
          antiFrames: 1,
          dip: 0.04,
          damping: 11,
          stiffness: 230,
          mass: 0.72,
        })
      : 0;

  // Gentle liquid wave phase
  const waveShift = (f - 536) * 4.5;
  const fillY = 380 - prog * 318; // rises inside 380x380 viewBox

  return (
    <div
      style={{
        position: 'absolute',
        left: METER_CENTER.cx,
        top: METER_CENTER.cy,
        width: 540,
        padding: '38px 34px 40px',
        borderRadius: 44,
        background:
          'linear-gradient(160deg, rgba(46, 26, 17, 0.88) 0%, rgba(28, 16, 11, 0.92) 100%)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1.5px solid rgba(255, 232, 194, 0.28)',
        boxShadow:
          'inset 0 1.5px 1px rgba(255, 243, 219, 0.35), 0 36px 90px rgba(24, 12, 7, 0.45)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        opacity: vis,
        transform: `translate(-50%, -50%) scale(${(0.82 + 0.18 * sIn).toFixed(4)})`,
        filter: blur > 0.2 ? `blur(${blur.toFixed(2)}px)` : undefined,
      }}
    >
      {/* Circular Liquid + Stroke Gauge */}
      <div style={{position: 'relative', width: 380, height: 380}}>
        <svg viewBox="0 0 380 380" width={380} height={380}>
          <defs>
            <clipPath id="meterCircleClip">
              <circle cx="190" cy="190" r="152" />
            </clipPath>
            <linearGradient id="amberLiquid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f6c47b" stopOpacity="0.92" />
              <stop offset="52%" stopColor="#cf7635" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#7c3419" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="amberRing" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffe4b5" />
              <stop offset="50%" stopColor="#eba059" />
              <stop offset="100%" stopColor="#b4552d" />
            </linearGradient>
          </defs>

          {/* Inner dark glass well */}
          <circle cx="190" cy="190" r="153" fill="#1a0f0a" />

          {/* Rising amber liquid wave */}
          <g clipPath="url(#meterCircleClip)">
            <path
              d={`M ${-220 + (waveShift % 220)} ${fillY} q 55 -16 110 0 t 110 0 t 110 0 t 110 0 t 110 0 t 110 0 V 400 H -220 Z`}
              fill="url(#amberLiquid)"
            />
            <path
              d={`M ${-180 - (waveShift * 0.7) % 220} ${fillY + 8} q 55 14 110 0 t 110 0 t 110 0 t 110 0 t 110 0 V 400 H -220 Z`}
              fill="#ffdca4"
              opacity="0.22"
            />
          </g>

          {/* Outer track & animated progress arc */}
          <circle
            cx="190"
            cy="190"
            r={r}
            fill="none"
            stroke="rgba(255, 236, 206, 0.14)"
            strokeWidth="14"
          />
          <circle
            cx="190"
            cy="190"
            r={r}
            fill="none"
            stroke="url(#amberRing)"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={circ.toFixed(2)}
            strokeDashoffset={dashOffset.toFixed(2)}
            transform="rotate(-90 190 190)"
            style={{filter: 'drop-shadow(0 0 14px rgba(235, 160, 89, 0.55))'}}
          />
        </svg>

        {/* Giant Counter Number Centered in Meter */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff8ed',
            transform: `scale(${(1 + 0.06 * lockPop).toFixed(4)})`,
          }}
        >
          <span
            style={{
              font: `400 138px/0.92 ${SERIF}`,
              letterSpacing: '-0.04em',
              fontVariantNumeric: 'tabular-nums',
              textShadow: '0 8px 28px rgba(20, 10, 5, 0.55)',
            }}
          >
            {hours}
          </span>
          <span
            style={{
              marginTop: 8,
              font: `700 19px/1 ${SANS}`,
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: '#ffe5be',
            }}
          >
            JAM
          </span>
        </div>
      </div>

      {/* Caption below meter */}
      <div
        style={{
          marginTop: 22,
          font: `400 34px/1.15 ${SERIF}`,
          fontStyle: 'italic',
          color: '#fff5e6',
          textAlign: 'center',
        }}
      >
        jam tahan lama
      </div>
      <div
        style={{
          marginTop: 12,
          padding: '8px 20px',
          borderRadius: 999,
          background: 'rgba(249, 217, 170, 0.16)',
          border: '1px solid rgba(249, 217, 170, 0.32)',
          font: `700 16px/1 ${SANS}`,
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: '#f9d9aa',
        }}
      >
        22% Konsentrasi Parfum
      </div>
    </div>
  );
};
