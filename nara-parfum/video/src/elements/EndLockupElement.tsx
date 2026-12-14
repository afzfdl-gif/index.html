import React from 'react';
import {Img, staticFile} from 'remotion';
import {BottleElement} from './BottleElement';
import {clamp01, enterBlur, smoothQuint, springAnticipate} from '../lib/anim';
import {INK, LINE, MUTED, SANS, SERIF} from '../lib/variants';

type Props = {
  f: number;
};

/**
 * 26.4s - 28.0s (frames 788..840):
 * Final Lockup End Card:
 * - Giant editorial NARA wordmark (second 'A' outlined, staggered per-letter spring)
 * - Floating realistic Senja bottle flanked subtly by Hujan & Malam
 * - High-contrast readable card:
 *     Demo: afzfdl-gif.github.io/index.html/nara-parfum/codex
 *     Pesan: WA 0821-1748-8321
 * - Authentic logo-bz.png file as-is at the bottom (never regenerated)
 */
export const EndLockupElement: React.FC<Props> = ({f}) => {
  if (f < 788) return null;

  const enterU = smoothQuint(clamp01((f - 788) / 12));

  const bottleS = springAnticipate(f, 791, {
    antiFrames: 3,
    dip: 0.07,
    damping: 13.5,
    stiffness: 175,
    mass: 0.88,
  });
  const cardS = springAnticipate(f, 796, {
    antiFrames: 2,
    dip: 0.05,
    damping: 14,
    stiffness: 185,
    mass: 0.85,
  });
  const logoS = springAnticipate(f, 801, {
    antiFrames: 2,
    dip: 0.08,
    damping: 13,
    stiffness: 195,
    mass: 0.8,
  });

  const letters = [
    {ch: 'N', outline: false},
    {ch: 'A', outline: true},
    {ch: 'R', outline: false},
    {ch: 'A', outline: false},
  ];

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background:
          'radial-gradient(ellipse 84% 52% at 50% 38%, #fae0b8 0%, #f5dfc8 50%, #f8eee0 92%)',
        opacity: enterU,
        overflow: 'hidden',
      }}
    >
      {/* Top Kicker */}
      <div
        style={{
          position: 'absolute',
          top: 132,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 18,
          color: '#833b22',
          font: `700 22px/1 ${SANS}`,
          letterSpacing: '0.28em',
          textTransform: 'uppercase',
        }}
      >
        <span style={{width: 42, height: 1.5, background: 'currentColor', opacity: 0.45}} />
        Parfum Nusantara
        <span style={{width: 42, height: 1.5, background: 'currentColor', opacity: 0.45}} />
      </div>

      {/* Giant Editorial NARA Wordmark */}
      <div
        style={{
          position: 'absolute',
          top: 188,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          font: `400 260px/0.9 ${SERIF}`,
          letterSpacing: '-0.09em',
          paddingRight: '0.09em',
        }}
      >
        {letters.map((l, idx) => {
          const ls = springAnticipate(f, 790 + idx * 2, {
            antiFrames: 2,
            dip: 0.06,
            damping: 13.5,
            stiffness: 190,
            mass: 0.82,
          });
          const lb = enterBlur(f, 790 + idx * 2, 10, 7);
          return (
            <span
              key={idx}
              style={{
                display: 'inline-block',
                color: l.outline ? 'transparent' : '#5e2b18',
                WebkitTextStroke: l.outline ? '3px #5e2b18' : undefined,
                transform: `translateY(${((1 - ls) * 44).toFixed(2)}px) rotate(${((1 - ls) * 4).toFixed(2)}deg)`,
                filter: lb > 0.2 ? `blur(${lb.toFixed(2)}px)` : undefined,
              }}
            >
              {l.ch}
            </span>
          );
        })}
      </div>

      {/* Hero Trio Bottles Lockup (Senja Front, Hujan & Malam Subtle Depth) */}
      <div
        style={{
          position: 'absolute',
          top: 410,
          left: 0,
          right: 0,
          height: 560,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          transform: `translateY(${((1 - bottleS) * 55).toFixed(2)}px) scale(${(0.86 + 0.14 * bottleS).toFixed(4)})`,
        }}
      >
        <div
          style={{
            transform: 'translateX(46px) translateY(28px) rotate(-6deg) scale(0.76)',
            opacity: 0.86,
            filter: 'blur(1px)',
          }}
        >
          <BottleElement f={f} weights={[0, 1, 0]} width={260} bobAmplitude={4} />
        </div>
        <div style={{zIndex: 3}}>
          <BottleElement
            f={f}
            weights={[1, 0, 0]}
            width={305}
            bobAmplitude={5}
            glowOpacity={0.55}
          />
        </div>
        <div
          style={{
            transform: 'translateX(-46px) translateY(28px) rotate(6deg) scale(0.76)',
            opacity: 0.86,
            filter: 'blur(1px)',
          }}
        >
          <BottleElement f={f} weights={[0, 0, 1]} width={260} bobAmplitude={4} />
        </div>
      </div>

      {/* High-Contrast Demo & WhatsApp CTA Panel */}
      <div
        style={{
          position: 'absolute',
          top: 1055,
          left: 64,
          right: 64,
          padding: '36px 40px',
          borderRadius: 34,
          background: 'rgba(255, 251, 244, 0.95)',
          border: '2px solid #ffffff',
          boxShadow: '0 28px 70px rgba(58, 30, 16, 0.16)',
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          transform: `translateY(${((1 - cardS) * 44).toFixed(2)}px) scale(${(0.9 + 0.1 * cardS).toFixed(4)})`,
        }}
      >
        {/* Demo URL row */}
        <div>
          <div
            style={{
              font: `700 18px/1 ${SANS}`,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#833b22',
              marginBottom: 10,
            }}
          >
            DEMO INTERAKTIF
          </div>
          <div
            style={{
              font: `700 28px/1.28 ${SANS}`,
              color: INK,
              letterSpacing: '-0.01em',
              wordBreak: 'break-all',
            }}
          >
            afzfdl-gif.github.io/index.html/nara-parfum/codex
          </div>
        </div>

        <div style={{height: 1.5, background: LINE}} />

        {/* WhatsApp row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <div>
            <div
              style={{
                font: `700 18px/1 ${SANS}`,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: MUTED,
                marginBottom: 8,
              }}
            >
              PESAN LANGSUNG
            </div>
            <div
              style={{
                font: `400 44px/1.05 ${SERIF}`,
                color: INK,
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              WA 0821-1748-8321
            </div>
          </div>
          <div
            style={{
              padding: '18px 28px',
              borderRadius: 999,
              background: '#2e2019',
              color: '#fff6e9',
              font: `700 20px/1 ${SANS}`,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}
          >
            50 ML · Rp179–219rb
          </div>
        </div>
      </div>

      {/* Authentic B&Z Logo File As-Is at Bottom */}
      <div
        style={{
          position: 'absolute',
          bottom: 92,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
          transform: `translateY(${((1 - logoS) * 32).toFixed(2)}px) scale(${(0.8 + 0.2 * logoS).toFixed(4)})`,
        }}
      >
        <Img
          src={staticFile('logo-bz.png')}
          style={{
            width: 96,
            height: 96,
            objectFit: 'contain',
            filter: 'drop-shadow(0 12px 24px rgba(20, 14, 10, 0.22))',
          }}
        />
        <span
          style={{
            font: `700 17px/1 ${SANS}`,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: MUTED,
          }}
        >
          B&amp;Z Web Studio
        </span>
      </div>
    </div>
  );
};
