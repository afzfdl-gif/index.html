import React from 'react';
import {Img, interpolate, staticFile} from 'remotion';
import {
  CLAMP,
  EO,
  clamp01,
  enterBlur,
  smoothQuint,
  springAnticipate,
  unit,
} from '../lib/anim';
import {SANS} from '../lib/fonts';

type Props = {
  f: number;
};

type OfferWord = {
  text: string;
  frame: number;
  accent?: boolean;
};

const OFFER_LINE_1: OfferWord[] = [
  {text: 'Website', frame: 379},
  {text: 'jadi', frame: 382},
  {text: '48 jam,', frame: 385, accent: true},
];

const OFFER_LINE_2: OfferWord[] = [
  {text: 'mulai', frame: 389},
  {text: '200 ribu.', frame: 393, accent: true},
];

/**
 * ACT 4 (12.0s - 15.0s, frames 360..450) — Concise, Dignified Authentic B&Z Lockup:
 * - Receives the 4 converging dark UI cards from Act 3 directly into (540, 620).
 * - Symmetrical Addx-style converging luminous filaments (ref-08 01:55) anchor the authentic
 *   untouched `public/logo-bz.png` (`<Img src={staticFile('logo-bz.png')} />` — never redrawn!).
 * - Exact text lockup:
 *   - "B&Z Web Studio"
 *   - "Website jadi 48 jam, mulai 200 ribu."
 *   - "WA 0821-1748-8321"
 * - Snappy, crisp settle by f=414 (13.8s) with subtle living glow breath to f=450 (15.0s).
 */
export const Act4BzLockupEnd: React.FC<Props> = ({f}) => {
  if (f < 360) return null;

  // Authentic logo-bz.png springs into sharp focus as the 4 UI cards fuse at (540, 620)
  const logoS = springAnticipate(f, 367, {
    antiFrames: 1,
    dip: 0.05,
    damping: 13.0,
    stiffness: 190,
    mass: 0.84,
  });
  const logoVis = smoothQuint(unit(f, 366, 376));
  const logoBlur = enterBlur(f, 367, 13, 10);
  const logoScale = 0.82 + 0.18 * logoS;

  // Symmetrical Addx-style converging curved filaments (ref-08 ending signature)
  const filamentsInU = EO(unit(f, 362, 386));
  const filamentsSettleOp = interpolate(smoothQuint(unit(f, 396, 430)), [0, 1], [0.85, 0.48], CLAMP);

  // "B&Z Web Studio" badge spring
  const studioS = springAnticipate(f, 374, {
    antiFrames: 1,
    dip: 0.05,
    damping: 13.5,
    stiffness: 195,
    mass: 0.82,
  });
  const studioVis = clamp01((f - 373) / 5);
  const studioBlur = enterBlur(f, 374, 9, 7);

  // "WA 0821-1748-8321" CTA pill spring
  const ctaS = springAnticipate(f, 398, {
    antiFrames: 2,
    dip: 0.06,
    damping: 12.8,
    stiffness: 195,
    mass: 0.82,
  });
  const ctaVis = clamp01((f - 397) / 5);
  const ctaBlur = enterBlur(f, 398, 10, 7);

  // Subtle living emerald pulse on CTA status dot during hold
  const pulseGlow = 0.65 + 0.35 * Math.sin((f - 400) * 0.18);

  const filamentOffsets = [-165, -62, 62, 165];

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
      }}
    >
      {/* Layer 1: Symmetrical Addx Converging Glowing Filaments into (540, 620) */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        fill="none"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: filamentsSettleOp * clamp01((f - 360) / 10),
        }}
      >
        <defs>
          <linearGradient id="bzLeftFilGrad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#2B55E8" stopOpacity="0" />
            <stop offset="55%" stopColor="#4F7BFF" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#10C66E" stopOpacity="0.88" />
          </linearGradient>
          <linearGradient id="bzRightFilGrad" x1="100%" y1="50%" x2="0%" y2="50%">
            <stop offset="0%" stopColor="#2B55E8" stopOpacity="0" />
            <stop offset="55%" stopColor="#4F7BFF" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#10C66E" stopOpacity="0.88" />
          </linearGradient>
        </defs>

        {filamentOffsets.map((dy, idx) => (
          <React.Fragment key={idx}>
            <path
              d={`M -60 ${728 + dy} C 165 ${728 + dy * 0.72}, 280 ${728 + dy * 0.08}, 414 728`}
              stroke="url(#bzLeftFilGrad)"
              strokeWidth={idx === 1 || idx === 2 ? '2.2' : '1.5'}
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray="100"
              strokeDashoffset={(1 - filamentsInU) * 100}
            />
            <path
              d={`M 1140 ${728 + dy} C 915 ${728 + dy * 0.72}, 800 ${728 + dy * 0.08}, 666 728`}
              stroke="url(#bzRightFilGrad)"
              strokeWidth={idx === 1 || idx === 2 ? '2.2' : '1.5'}
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray="100"
              strokeDashoffset={(1 - filamentsInU) * 100}
            />
          </React.Fragment>
        ))}
      </svg>

      {/* Layer 2: Authentic Untouched `public/logo-bz.png` Centered at (540, 728) */}
      {logoVis > 0.002 && (
        <div
          style={{
            position: 'absolute',
            left: 540,
            top: 728,
            width: 244,
            height: 244,
            opacity: logoVis,
            transform: `translate(-50%, -50%) scale(${logoScale.toFixed(4)})`,
            filter: logoBlur > 0.25 ? `blur(${logoBlur.toFixed(2)}px)` : undefined,
          }}
        >
          {/* Soft ambient jewel halo behind logo-bz.png */}
          <div
            style={{
              position: 'absolute',
              inset: -58,
              borderRadius: 92,
              background:
                'radial-gradient(circle, rgba(16, 198, 110, 0.28) 0%, rgba(45, 92, 245, 0.20) 48%, rgba(3, 6, 18, 0) 74%)',
            }}
          />

          {/* Subtle precision outer glass frame hugging the authentic 1024x1024 RGBA icon */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              borderRadius: 55,
              boxShadow:
                '0 26px 60px rgba(0, 0, 0, 0.72), 0 0 0 1.5px rgba(255, 255, 255, 0.14), 0 0 38px rgba(16, 198, 110, 0.22)',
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
        </div>
      )}

      {/* Layer 3: Brand Name, Value Proposition, and WhatsApp CTA Lockup */}
      <div
        style={{
          position: 'absolute',
          top: 898,
          left: 84,
          right: 84,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        {/* "B&Z Web Studio" Kicker Pill */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '10px 26px',
            borderRadius: 999,
            background: 'rgba(15, 24, 48, 0.80)',
            border: '1px solid rgba(138, 168, 255, 0.28)',
            opacity: studioVis,
            transform: `translate3d(0, ${((1 - studioS) * 24).toFixed(2)}px, 0) scale(${(
              0.88 +
              0.12 * studioS
            ).toFixed(4)})`,
            filter: studioBlur > 0.2 ? `blur(${studioBlur.toFixed(2)}px)` : undefined,
          }}
        >
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: '50%',
              background: '#10C66E',
              boxShadow: '0 0 10px rgba(16, 198, 110, 0.9)',
            }}
          />
          <span
            style={{
              fontFamily: SANS,
              fontWeight: 700,
              fontSize: 30,
              letterSpacing: '-0.01em',
              color: '#F1F5F9',
            }}
          >
            B&amp;Z Web Studio
          </span>
        </div>

        {/* Main Offer: "Website jadi 48 jam, mulai 200 ribu." */}
        <div
          style={{
            marginTop: 32,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
          }}
        >
          {[OFFER_LINE_1, OFFER_LINE_2].map((lineWords, lIdx) => (
            <div
              key={lIdx}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                alignItems: 'baseline',
                columnGap: 15,
              }}
            >
              {lineWords.map((w) => {
                const s = springAnticipate(f, w.frame, {
                  antiFrames: 1,
                  dip: 0.05,
                  damping: 13.2,
                  stiffness: 195,
                  mass: 0.82,
                });
                const vis = clamp01((f - w.frame + 1) / 4);
                const bl = enterBlur(f, w.frame, 10, 7);
                return (
                  <span
                    key={w.text}
                    style={{
                      display: 'inline-block',
                      fontFamily: SANS,
                      fontWeight: 800,
                      fontSize: 58,
                      lineHeight: 1.15,
                      letterSpacing: '-0.032em',
                      color: w.accent ? '#2CE58B' : '#FFFFFF',
                      textShadow: w.accent
                        ? '0 0 32px rgba(16, 198, 110, 0.42)'
                        : '0 8px 26px rgba(0, 0, 0, 0.65)',
                      opacity: vis,
                      transform: `translate3d(0, ${((1 - s) * 28).toFixed(2)}px, 0) scale(${(
                        0.88 +
                        0.12 * s
                      ).toFixed(4)})`,
                      filter: bl > 0.2 ? `blur(${bl.toFixed(2)}px)` : undefined,
                    }}
                  >
                    {w.text}
                  </span>
                );
              })}
            </div>
          ))}
        </div>

        {/* Direct Action CTA Pill: "WA 0821-1748-8321" */}
        <div
          style={{
            marginTop: 44,
            opacity: ctaVis,
            transform: `translate3d(0, ${((1 - ctaS) * 30).toFixed(2)}px, 0) scale(${(
              0.86 +
              0.14 * ctaS
            ).toFixed(4)})`,
            filter: ctaBlur > 0.2 ? `blur(${ctaBlur.toFixed(2)}px)` : undefined,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 15,
              padding: '20px 44px',
              borderRadius: 999,
              background:
                'linear-gradient(180deg, rgba(16, 38, 38, 0.92) 0%, rgba(8, 18, 26, 0.96) 100%)',
              border: '1.5px solid rgba(16, 198, 110, 0.64)',
              boxShadow:
                '0 20px 50px rgba(0, 0, 0, 0.65), 0 0 34px rgba(16, 198, 110, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.16)',
            }}
          >
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                background: '#10C66E',
                boxShadow: `0 0 14px rgba(16, 198, 110, ${pulseGlow.toFixed(2)})`,
              }}
            />
            <span
              style={{
                fontFamily: SANS,
                fontWeight: 800,
                fontSize: 36,
                letterSpacing: '-0.01em',
                color: '#2CE58B',
              }}
            >
              WA
            </span>
            <span
              style={{
                fontFamily: SANS,
                fontWeight: 700,
                fontSize: 36,
                letterSpacing: '-0.01em',
                fontVariantNumeric: 'tabular-nums',
                color: '#FFFFFF',
              }}
            >
              0821-1748-8321
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
