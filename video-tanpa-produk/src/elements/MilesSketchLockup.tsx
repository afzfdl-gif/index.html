import React from 'react';
import {Img, interpolate, staticFile} from 'remotion';
import {
  CLAMP,
  EO,
  ESETTLE,
  clamp01,
  enterBlur,
  smoothQuint,
  springAnticipate,
  unit,
} from '../lib/anim';
import {HAND, SANS} from '../lib/fonts';

type Props = {
  f: number;
};

type EndWord = {
  text: string;
  accent?: boolean;
};

const LINE_1_WORDS: EndWord[] = [
  {text: 'Bikin'},
  {text: 'konten'},
  {text: '&'},
  {text: 'produk'},
  {text: 'digital'},
];

const LINE_2_WORDS: EndWord[] = [
  {text: 'pakai', accent: true},
  {text: 'AI,', accent: true},
  {text: 'tanpa'},
  {text: 'tampil'},
  {text: 'wajah.'},
];

/**
 * ACT 4 (16.0s - 20.0s, frames 474..600):
 * Exact approved script:
 *   "Bikin konten & produk digital pakai AI, tanpa tampil wajah."
 * - Picks up seamlessly from Act 3's 256x256 (rx=57) wireframe blueprint at (540, 790)
 *   on the warm alabaster drafting stage (#f6f5f0).
 * - f480..520: Miles Holden hand-drawn architectural sketch construction lines
 *   (progressive stroke-dashoffset draw-in, extended corner ticks, inward motion arrows,
 *   structural x-height boxes, top-right circular compass guide — NEVER redraws B&Z logo!).
 * - f516..540: Seamless defocus-to-sharp ease-out settle directly into the EXACT untouched
 *   `public/logo-bz.png` (`<Img src={staticFile('logo-bz.png')} />` 1:1 original file),
 *   while construction sketch guides retract cleanly.
 * - f524..600: Clean staggered word-by-word spring + blinking cursor end-card:
 *   "Bikin konten & produk digital / pakai AI, tanpa tampil wajah."
 */
export const MilesSketchLockup: React.FC<Props> = ({f}) => {
  if (f < 474) return null;

  const stageIn = smoothQuint(unit(f, 474, 485));

  // Progressive hand-drawn line draw-in (f480..512)
  const drawOuterU = EO(unit(f, 480, 502));
  const drawGuidesU = EO(unit(f, 485, 509));
  const drawArrowsU = EO(unit(f, 490, 513));
  const sketchBadgeVis = clamp01((f - 484) / 7) * (1 - smoothQuint(unit(f, 516, 530)));

  // Sketch lines retract smoothly as authentic logo-bz.png locks in (f518..538)
  const sketchRetractU = smoothQuint(unit(f, 518, 538));
  const sketchOp = 1 - sketchRetractU;

  // Authentic logo-bz.png defocus -> sharp ease-out settle
  const logoRevealU = smoothQuint(unit(f, 516, 532));
  const logoSettleU = ESETTLE(unit(f, 516, 542));
  const logoBlur = enterBlur(f, 516, 11, 14);
  const logoScale = interpolate(logoSettleU, [0, 1], [1.08, 1.0], CLAMP);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity: stageIn,
        pointerEvents: 'none',
      }}
    >
      {/* Clean Warm-Alabaster Architectural Drafting Stage */}
      <div
        style={{
          position: 'absolute',
          inset: -380,
          background:
            'radial-gradient(ellipse 80% 60% at 50% 45%, #fbfaf6 0%, #f4f3ed 70%, #eceae2 100%)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: interpolate(sketchRetractU, [0, 1], [0.42, 0.16], CLAMP),
            backgroundImage: 'radial-gradient(rgba(24, 26, 32, 0.22) 1.2px, transparent 1.2px)',
            backgroundSize: '36px 36px',
          }}
        />
      </div>

      {/* Subtle Miles Holden Sketch Pencil Icon Indicator during drawing phase only (f484..530) */}
      {sketchBadgeVis > 0.01 && (
        <div
          style={{
            position: 'absolute',
            top: 486,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            opacity: sketchBadgeVis,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '7px 18px',
              borderRadius: 999,
              background: '#ffffff',
              border: '1.5px solid rgba(24, 26, 32, 0.16)',
              fontFamily: HAND,
              fontWeight: 600,
              fontSize: 26,
              color: '#334155',
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: '#10b981',
              }}
            />
            sketch → lockup
          </div>
        </div>
      )}

      {/* Anchor at Exact (540, 790): Hand-Drawn Blueprint Guides -> Authentic logo-bz.png */}
      <div
        style={{
          position: 'absolute',
          left: 540,
          top: 790,
          width: 0,
          height: 0,
        }}
      >
        {/* Layer 1: Miles Holden Architectural Sketch Construction Lines (never redraws logo glyphs) */}
        {sketchOp > 0.005 && (
          <svg
            width="600"
            height="600"
            viewBox="-300 -300 600 600"
            fill="none"
            style={{
              position: 'absolute',
              left: -300,
              top: -300,
              opacity: sketchOp,
              overflow: 'visible',
            }}
          >
            <g
              stroke="rgba(24, 26, 32, 0.34)"
              strokeWidth="1.4"
              strokeDasharray="400"
              strokeDashoffset={(1 - drawOuterU) * 400}
            >
              <line x1="-188" y1="-128" x2="188" y2="-128" />
              <line x1="-188" y1="128" x2="188" y2="128" />
              <line x1="-128" y1="-188" x2="-128" y2="188" />
              <line x1="128" y1="-188" x2="128" y2="188" />
              <line x1="-168" y1="0" x2="168" y2="0" strokeDasharray="5 6" />
              <line x1="0" y1="-168" x2="0" y2="168" strokeDasharray="5 6" />
            </g>

            {/* Primary Hand-Sketched Rounded-Square Blueprint (256x256, rx=57) */}
            <rect
              x="-128"
              y="-128"
              width="256"
              height="256"
              rx="57"
              stroke="#181a20"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeDasharray="980"
              strokeDashoffset={(1 - drawOuterU) * 980}
            />
            <rect
              x="-126"
              y="-129.5"
              width="254"
              height="257"
              rx="58"
              stroke="rgba(24, 26, 32, 0.32)"
              strokeWidth="1.3"
              strokeDasharray="980"
              strokeDashoffset={(1 - drawOuterU) * 980}
            />

            {/* Internal Typographic X-Height & Compass Proportion Blueprint Guides */}
            <g
              stroke="#181a20"
              strokeOpacity="0.52"
              strokeWidth="1.6"
              strokeDasharray="520"
              strokeDashoffset={(1 - drawGuidesU) * 520}
            >
              <line x1="-104" y1="-32" x2="104" y2="-32" strokeDasharray="6 5" />
              <line x1="-104" y1="34" x2="104" y2="34" strokeDasharray="6 5" />
              <rect x="-84" y="-32" width="48" height="66" rx="6" />
              <rect x="-24" y="-32" width="48" height="66" rx="24" stroke="#059669" />
              <rect x="36" y="-32" width="48" height="66" rx="6" />
              <circle cx="78" cy="-78" r="14" stroke="#059669" strokeWidth="2" />
              <line x1="59" y1="-78" x2="97" y2="-78" stroke="#059669" strokeWidth="1.1" />
              <line x1="78" y1="-97" x2="78" y2="-59" stroke="#059669" strokeWidth="1.1" />
            </g>

            {/* Miles Holden Diagonal Inward Motion Arrows */}
            <g
              stroke="#181a20"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="160"
              strokeDashoffset={(1 - drawArrowsU) * 160}
            >
              <path d="M -202 -202 L -146 -146" />
              <path d="M -166 -145 L -145 -145 L -145 -166" />
              <path d="M 202 202 L 146 146" />
              <path d="M 166 145 L 145 145 L 145 166" />
              <path d="M 188 -170 Q 160 -174 140 -144" />
            </g>
          </svg>
        )}

        {/* Layer 2: AUTHENTIC UNTOUCHED `logo-bz.png` (`<Img src={staticFile('logo-bz.png')} />`) */}
        {logoRevealU > 0.001 && (
          <div
            style={{
              position: 'absolute',
              left: -128,
              top: -128,
              width: 256,
              height: 256,
              opacity: logoRevealU,
              transform: `scale(${logoScale.toFixed(4)})`,
              filter:
                logoBlur > 0.25
                  ? `blur(${logoBlur.toFixed(2)}px) drop-shadow(0 28px 54px rgba(15, 23, 42, 0.16))`
                  : 'drop-shadow(0 28px 54px rgba(15, 23, 42, 0.16))',
            }}
          >
            <Img
              src={staticFile('logo-bz.png')}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                display: 'block',
              }}
            />
          </div>
        )}
      </div>

      {/* Exact Closing Script Lockup Below Authentic logo-bz.png:
          "Bikin konten & produk digital / pakai AI, tanpa tampil wajah." */}
      {f >= 523 && (
        <div
          style={{
            position: 'absolute',
            top: 978,
            left: 72,
            right: 72,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
          }}
        >
          {/* Line 1: "Bikin konten & produk digital" */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'baseline',
              columnGap: 14,
            }}
          >
            {LINE_1_WORDS.map((w, idx) => {
              const st = 524 + idx * 3;
              const s = springAnticipate(f, st, {
                antiFrames: 1,
                dip: 0.05,
                damping: 14,
                stiffness: 195,
                mass: 0.8,
              });
              const vis = clamp01((f - st + 1) / 4);
              const bl = enterBlur(f, st, 10, 6);
              return (
                <span
                  key={idx}
                  style={{
                    display: 'inline-block',
                    fontFamily: SANS,
                    fontWeight: 700,
                    fontSize: 44,
                    lineHeight: 1.24,
                    letterSpacing: '-0.02em',
                    color: w.text === '&' ? '#10b981' : '#111318',
                    opacity: vis,
                    transform: `translate3d(0, ${((1 - s) * 28).toFixed(2)}px, 0) scale(${(0.88 + 0.12 * s).toFixed(4)})`,
                    filter: bl > 0.2 ? `blur(${bl.toFixed(2)}px)` : undefined,
                  }}
                >
                  {w.text}
                </span>
              );
            })}
          </div>

          {/* Line 2: "pakai AI, tanpa tampil wajah." + Miles Holden blinking caret */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'center',
              columnGap: 14,
            }}
          >
            {LINE_2_WORDS.map((w, idx) => {
              const st = 537 + idx * 3;
              const s = springAnticipate(f, st, {
                antiFrames: 1,
                dip: 0.05,
                damping: 14,
                stiffness: 195,
                mass: 0.8,
              });
              const vis = clamp01((f - st + 1) / 4);
              const bl = enterBlur(f, st, 10, 6);
              return (
                <span
                  key={idx}
                  style={{
                    display: 'inline-block',
                    fontFamily: SANS,
                    fontWeight: w.accent ? 800 : 700,
                    fontSize: 44,
                    lineHeight: 1.24,
                    letterSpacing: '-0.02em',
                    color: w.accent ? '#059669' : '#111318',
                    opacity: vis,
                    transform: `translate3d(0, ${((1 - s) * 28).toFixed(2)}px, 0) scale(${(0.88 + 0.12 * s).toFixed(4)})`,
                    filter: bl > 0.2 ? `blur(${bl.toFixed(2)}px)` : undefined,
                  }}
                >
                  {w.text}
                </span>
              );
            })}

            {f >= 550 && (
              <span
                style={{
                  display: 'inline-block',
                  width: 3.5,
                  height: 42,
                  marginLeft: -4,
                  borderRadius: 2,
                  background: '#10b981',
                  opacity: Math.floor((f - 550) / 10) % 2 === 0 ? 0.92 : 0.18,
                }}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};
