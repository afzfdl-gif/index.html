import React from 'react';
import {clamp01, enterBlur, smoothQuint, springAnticipate} from '../lib/anim';
import {SANS} from '../lib/variants';

type Props = {
  f: number;
};

/**
 * Three monochrome generic perfume bottles (Act 1 problem hook, frames 118..180):
 * - Each bottle pops in individually with anticipation -> overshoot -> settle (f 120, 124, 128)
 * - Red organic strike-through draws across each bottle one-by-one (f 136, 142, 148)
 * - Upward anticipation dip then quadratic gravity drop out of frame (f 164, 166, 168)
 */
export const GenericBottlesElement: React.FC<Props> = ({f}) => {
  if (f < 118 || f >= 184) return null;

  const bottles = [
    {enter: 120, strike: 136, drop: 164, tag: 'PARFUM A', tilt: -4},
    {enter: 124, strike: 142, drop: 166, tag: 'PARFUM B', tilt: 1.5},
    {enter: 128, strike: 148, drop: 168, tag: 'PARFUM C', tilt: 4.5},
  ];

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        gap: 48,
      }}
    >
      {bottles.map((b, idx) => {
        const sIn = springAnticipate(f, b.enter, {
          antiFrames: 2,
          dip: 0.08,
          damping: 12.5,
          stiffness: 190,
          mass: 0.82,
        });
        const vis = clamp01((f - b.enter + 1) / 4);
        const strikeU = smoothQuint(clamp01((f - b.strike) / 8));
        const shake =
          f >= b.strike && f < b.strike + 9
            ? Math.sin(((f - b.strike) / 9) * Math.PI * 3) * 4.5
            : 0;

        // Gravity exit with 3-frame upward anticipation
        let dropY = 0;
        let dropRot = 0;
        let dropBlur = 0;
        let dropOp = 1;
        if (f >= b.drop) {
          const df = f - b.drop;
          if (df < 3) {
            dropY = -14 * Math.sin((df / 3) * (Math.PI / 2));
          } else {
            const g = (df - 3) / 11;
            dropY = -14 + g * g * 1080;
            dropRot = (idx - 1) * 14 * g;
            dropBlur = Math.min(16, g * 18);
            dropOp = 1 - clamp01((g - 0.55) / 0.45);
          }
        }

        const blur = Math.max(enterBlur(f, b.enter, 10, 7), dropBlur);
        const y = (1 - sIn) * 65 + dropY;
        const sc = 0.8 + 0.2 * sIn;
        const rot = b.tilt * sIn + shake + dropRot;

        return (
          <div
            key={idx}
            style={{
              position: 'relative',
              width: 224,
              height: 360,
              opacity: vis * dropOp,
              transform: `translate3d(0, ${y.toFixed(2)}px, 0) scale(${sc.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`,
              filter: blur > 0.2 ? `blur(${blur.toFixed(2)}px)` : undefined,
            }}
          >
            {/* Contact shadow */}
            <div
              style={{
                position: 'absolute',
                left: '16%',
                bottom: 4,
                width: '68%',
                height: 20,
                borderRadius: '50%',
                background: 'rgba(55, 48, 44, 0.22)',
                filter: 'blur(8px)',
              }}
            />

            {/* Generic grey glass bottle SVG */}
            <svg viewBox="0 0 220 350" style={{width: '100%', height: '100%', overflow: 'visible'}}>
              <defs>
                <linearGradient id={`gBody${idx}`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#d6d3d1" />
                  <stop offset="48%" stopColor="#a8a29e" />
                  <stop offset="100%" stopColor="#78716c" />
                </linearGradient>
              </defs>
              {/* Cap */}
              <rect x="82" y="24" width="56" height="46" rx="6" fill="#57534e" />
              <rect x="90" y="70" width="40" height="16" fill="#78716c" />
              {/* Generic blocky body */}
              <rect
                x="34"
                y="86"
                width="152"
                height="236"
                rx="24"
                fill={`url(#gBody${idx})`}
                stroke="#57534e"
                strokeWidth="3"
              />
              <rect
                x="48"
                y="102"
                width="18"
                height="202"
                rx="9"
                fill="#f5f5f4"
                opacity="0.35"
              />
              {/* Generic dull label */}
              <rect
                x="56"
                y="148"
                width="108"
                height="112"
                rx="8"
                fill="#e7e5e4"
                stroke="#a8a29e"
                strokeWidth="2"
              />
              <text
                x="110"
                y="198"
                textAnchor="middle"
                fill="#57534e"
                fontFamily={SANS}
                fontWeight="700"
                fontSize="15"
                letterSpacing="2"
              >
                {b.tag}
              </text>
              <rect x="74" y="214" width="72" height="6" rx="3" fill="#a8a29e" />
              <rect x="84" y="228" width="52" height="5" rx="2.5" fill="#c7c3bf" />

              {/* Animated Red Strike-through */}
              {strikeU > 0.005 && (
                <g>
                  <path
                    d="M 16 276 Q 112 184 204 108"
                    fill="none"
                    stroke="#dc2626"
                    strokeWidth="15"
                    strokeLinecap="round"
                    strokeDasharray="280"
                    strokeDashoffset={(280 * (1 - strikeU)).toFixed(2)}
                    style={{filter: 'drop-shadow(0 6px 12px rgba(220,38,38,0.38))'}}
                  />
                  <path
                    d="M 28 118 Q 114 196 196 272"
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="11"
                    strokeLinecap="round"
                    strokeDasharray="265"
                    strokeDashoffset={(
                      265 *
                      (1 - smoothQuint(clamp01((f - (b.strike + 3)) / 7)))
                    ).toFixed(2)}
                    opacity={0.92}
                  />
                </g>
              )}
            </svg>
          </div>
        );
      })}
    </div>
  );
};
