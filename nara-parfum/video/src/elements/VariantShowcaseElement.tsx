import React from 'react';
import {Img, staticFile} from 'remotion';
import {KineticWords} from './KineticWords';
import {METER_CENTER} from './CircularMeterElement';
import {clamp01, enterBlur, smoothQuint, springAnticipate} from '../lib/anim';
import {INK, MUTED, SANS, SERIF, V} from '../lib/variants';

type Props = {
  f: number;
};

/**
 * 21.0s - 24.0s (frames 620..726):
 * - Opens via radial Circle-Wipe expanding directly from METER_CENTER (724, 960) — zero hard cut!
 * - Giant background outline "3" + giant "50 ml" hero typography
 * - 3 variant color dots + 3 authentic realistic bottles (Senja, Hujan, Malam) pop sequentially
 * - Kinetic words: "3 varian. Rp179–219rb."
 */
export const VariantShowcaseElement: React.FC<Props> = ({f}) => {
  if (f < 620 || f >= 728) return null;

  // Circle-wipe radius from exact center of the 12-hour meter (reaches 2250px > corner distance)
  const wipeU = smoothQuint(clamp01((f - 620) / 14));
  const wipeRadius = wipeU * 2280;

  // Giant "50 ml" spring with anticipation & overshoot
  const s50 = springAnticipate(f, 629, {
    antiFrames: 3,
    dip: 0.08,
    damping: 12.5,
    stiffness: 185,
    mass: 0.84,
  });
  const blur50 = enterBlur(f, 629, 14, 8);

  // Outline "3" subtle drift & scale
  const s3 = springAnticipate(f, 626, {
    antiFrames: 2,
    dip: 0.04,
    damping: 16,
    stiffness: 140,
    mass: 1.0,
  });

  // 3 Variant cards/bottles + color dots pop sequentially (SFX 03 -> 01 -> 02)
  const dotStarts = [648, 663, 678];

  // Continuous exit morph into NotesPath (716..726)
  const exitU = smoothQuint(clamp01((f - 716) / 11));

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        clipPath:
          wipeU < 0.999
            ? `circle(${wipeRadius.toFixed(1)}px at ${METER_CENTER.cx}px ${METER_CENTER.cy}px)`
            : undefined,
        background:
          'radial-gradient(ellipse 85% 58% at 50% 44%, #fde3be 0%, #f6e3cc 52%, #efe0cf 100%)',
        opacity: 1 - exitU,
        overflow: 'hidden',
      }}
    >
      {/* Giant Outlined "3" in Background (KONSEP-VIDEO.md & BERBEX reference) */}
      <div
        style={{
          position: 'absolute',
          top: '44%',
          left: '50%',
          transform: `translate(-50%, -50%) scale(${(0.88 + 0.12 * s3).toFixed(4)}) rotate(${((1 - s3) * -6).toFixed(2)}deg)`,
          font: `400 1040px/0.85 ${SERIF}`,
          color: 'transparent',
          WebkitTextStroke: '3.5px rgba(131, 59, 34, 0.17)',
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        3
      </div>

      {/* Dashed editorial horizontal framing lines */}
      <div
        style={{
          position: 'absolute',
          top: 230,
          left: 72,
          right: 72,
          borderTop: '2px dashed rgba(131, 59, 34, 0.22)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 210,
          left: 72,
          right: 72,
          borderBottom: '2px dashed rgba(131, 59, 34, 0.22)',
        }}
      />

      {/* Giant "50 ml" */}
      <div
        style={{
          position: 'absolute',
          top: 268,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `translateY(${((1 - s50) * 48 - exitU * 60).toFixed(2)}px) scale(${(0.84 + 0.16 * s50).toFixed(4)})`,
          filter: blur50 > 0.2 ? `blur(${blur50.toFixed(2)}px)` : undefined,
        }}
      >
        <span
          style={{
            font: `700 20px/1 ${SANS}`,
            letterSpacing: '0.26em',
            textTransform: 'uppercase',
            color: '#833b22',
            marginBottom: 14,
          }}
        >
          UKURAN PENUH · EXTRAIT DE PARFUM
        </span>
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: 18,
            color: INK,
          }}
        >
          <span
            style={{
              font: `400 218px/0.88 ${SERIF}`,
              letterSpacing: '-0.055em',
            }}
          >
            50
          </span>
          <span
            style={{
              font: `400 108px/0.9 ${SERIF}`,
              fontStyle: 'italic',
              color: '#833b22',
            }}
          >
            ml
          </span>
        </div>
      </div>

      {/* Three Variant Bottles + Swatch Dots Popping Sequentially */}
      <div
        style={{
          position: 'absolute',
          top: 660,
          left: 56,
          right: 56,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-end',
          gap: 32,
        }}
      >
        {V.map((v, idx) => {
          const ds = dotStarts[idx];
          const sp = springAnticipate(f, ds, {
            antiFrames: 3,
            dip: 0.1,
            damping: 11.5,
            stiffness: 205,
            mass: 0.78,
          });
          const vis = clamp01((f - ds + 1) / 4);
          const bBlur = enterBlur(f, ds, 12, 7);
          const isCenter = idx === 0; // Senja slightly prouder

          return (
            <div
              key={v.id}
              style={{
                width: 292,
                padding: '26px 18px 24px',
                borderRadius: 32,
                background: 'rgba(255, 250, 242, 0.84)',
                backdropFilter: 'blur(14px)',
                border: `1.5px solid ${v.pal.tone}44`,
                boxShadow: '0 24px 55px rgba(58, 32, 18, 0.14), inset 0 1.5px 1px #fff',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                opacity: vis,
                transform: `translate3d(0, ${((1 - sp) * 80 + (isCenter ? -14 : 0)).toFixed(2)}px, 0) scale(${(0.76 + 0.24 * sp).toFixed(4)})`,
                filter: bBlur > 0.2 ? `blur(${bBlur.toFixed(2)}px)` : undefined,
              }}
            >
              {/* Realistic Bottle Photo */}
              <div
                style={{
                  width: 176,
                  height: 290,
                  filter: 'drop-shadow(8px 14px 12px rgba(56, 34, 24, 0.24))',
                }}
              >
                <Img
                  src={staticFile(v.bottlePhoto)}
                  style={{width: '100%', height: '100%', objectFit: 'contain'}}
                />
              </div>

              {/* Variant Color Swatch Dot */}
              <div
                style={{
                  marginTop: 18,
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  background: `linear-gradient(145deg, ${v.swatch[0]}, ${v.swatch[1]})`,
                  boxShadow: `inset 0 2px 3px rgba(255,255,255,0.7), 0 8px 18px ${v.pal.tone}55`,
                  outline: `2px solid ${v.pal.accent}`,
                  outlineOffset: 4,
                }}
              />

              <span
                style={{
                  marginTop: 16,
                  font: `400 32px/1 ${SERIF}`,
                  color: v.pal.accent,
                }}
              >
                {v.name}
              </span>
              <span
                style={{
                  marginTop: 6,
                  font: `700 17px/1 ${SANS}`,
                  letterSpacing: '0.08em',
                  color: MUTED,
                }}
              >
                Rp{v.price / 1000}rb
              </span>
            </div>
          );
        })}
      </div>

      {/* Bottom Kinetic Headline: "3 varian. Rp179–219rb." */}
      <div
        style={{
          position: 'absolute',
          bottom: 255,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <KineticWords
          f={f}
          startFrame={683}
          stagger={4}
          fontSize={72}
          words={[
            {text: '3'},
            {text: 'varian.'},
            {text: 'Rp179–219rb.', italic: true, accent: '#833b22'},
          ]}
        />
      </div>
    </div>
  );
};
