import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp01, enterBlur, smoothQuint, springAnticipate} from '../lib/anim';
import {CREAM, INK, LINE, MUTED, SANS, SERIF} from '../lib/variants';

type Props = {
  f: number;
};

const NOTES = [
  {
    role: 'Top',
    name: 'Bergamot',
    sub: 'Segar kulit jeruk bergamot & embun pagi',
    photo: 'photos/ing-bergamot.webp',
    startFrame: 726,
    x: 540,
    y: 470,
    pillBg: '#f6e7c8',
    accent: '#6f6a25',
  },
  {
    role: 'Heart',
    name: 'Melati',
    sub: 'Kelopak melati gambir petik fajar',
    photo: 'photos/ing-melati.webp',
    startFrame: 747,
    x: 540,
    y: 945,
    pillBg: '#fbf1df',
    accent: '#8c5e2a',
  },
  {
    role: 'Base',
    name: 'Cendana',
    sub: 'Kayu cendana NTT hangat bertahan 12 jam',
    photo: 'photos/ing-cendana.webp',
    startFrame: 768,
    x: 540,
    y: 1420,
    pillBg: '#f4dec6',
    accent: '#833b22',
  },
];

/**
 * 24.0s - 26.4s (frames 716..798):
 * Clean cream background (#fff8ed) with a continuous curved S-bezier path drawing sequentially
 * through "Top — Bergamot" -> "Heart — Melati" -> "Base — Cendana" (each with its authentic photo).
 */
export const NotesPathElement: React.FC<Props> = ({f}) => {
  if (f < 716 || f >= 800) return null;

  const enterU = smoothQuint(clamp01((f - 716) / 11));
  const exitU = smoothQuint(clamp01((f - 788) / 11));

  // Continuous curved SVG Bezier path progress (draws down smoothly from Top -> Heart -> Base -> Lockup)
  const pathProgress = smoothQuint(clamp01((f - 720) / 62));
  const totalLen = 1680;
  const dashOffset = totalLen * (1 - pathProgress);

  // Gentle vertical camera follow along the S-curve (no whip, silky ease)
  const camY = smoothQuint(clamp01((f - 724) / 56)) * -55;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: `radial-gradient(ellipse 90% 60% at 50% 50%, #fffdf8 0%, ${CREAM} 65%, #f6ead9 100%)`,
        opacity: enterU * (1 - exitU),
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate3d(0, ${(camY - exitU * 70).toFixed(2)}px, 0)`,
        }}
      >
        {/* Top Eyebrow */}
        <div
          style={{
            position: 'absolute',
            top: 168,
            left: 0,
            right: 0,
            textAlign: 'center',
          }}
        >
          <span
            style={{
              font: `700 21px/1 ${SANS}`,
              letterSpacing: '0.26em',
              textTransform: 'uppercase',
              color: '#833b22',
            }}
          >
            ── Piramida Aroma Senja ──
          </span>
          <div
            style={{
              marginTop: 14,
              font: `400 54px/1.08 ${SERIF}`,
              color: INK,
            }}
          >
            Tiga lapisan <i style={{color: '#833b22'}}>harmoni</i>
          </div>
        </div>

        {/* Continuous Curved SVG Connector Line */}
        <svg
          viewBox="0 0 1080 1920"
          style={{position: 'absolute', inset: 0, width: 1080, height: 1920, pointerEvents: 'none'}}
        >
          {/* Faint guide curve */}
          <path
            d="M 540 330 C 175 510, 175 770, 540 945 C 905 1120, 905 1290, 540 1420 C 350 1495, 510 1640, 540 1740"
            fill="none"
            stroke="rgba(131, 59, 34, 0.13)"
            strokeWidth="3"
            strokeDasharray="8 10"
          />
          {/* Active animated curved stroke */}
          <path
            d="M 540 330 C 175 510, 175 770, 540 945 C 905 1120, 905 1290, 540 1420 C 350 1495, 510 1640, 540 1740"
            fill="none"
            stroke="#b4552d"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeDasharray={totalLen}
            strokeDashoffset={dashOffset.toFixed(2)}
          />
        </svg>

        {/* Three Sequential Note Nodes (Top -> Heart -> Base) */}
        {NOTES.map((n, idx) => {
          const sp = springAnticipate(f, n.startFrame, {
            antiFrames: 3,
            dip: 0.08,
            damping: 12.5,
            stiffness: 195,
            mass: 0.8,
          });
          const vis = clamp01((f - n.startFrame + 1) / 4);
          if (vis <= 0.001) return null;

          const blur = enterBlur(f, n.startFrame, 12, 8);
          const active = smoothQuint(clamp01((f - (n.startFrame + 3)) / 10));
          const photoOnLeft = idx % 2 === 0;

          return (
            <div
              key={n.role}
              style={{
                position: 'absolute',
                left: n.x,
                top: n.y,
                width: 870,
                padding: '24px 34px',
                borderRadius: 36,
                background: active > 0.5 ? n.pillBg : 'rgba(40, 27, 20, 0.9)',
                border: '2px solid rgba(255, 255, 255, 0.92)',
                boxShadow:
                  '0 24px 56px rgba(64, 34, 18, 0.14), inset 0 1.5px 1px rgba(255,255,255,0.9)',
                display: 'flex',
                flexDirection: photoOnLeft ? 'row' : 'row-reverse',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 28,
                opacity: vis,
                transform: `translate(-50%, -50%) translateY(${((1 - sp) * 42).toFixed(2)}px) scale(${(0.82 + 0.18 * sp).toFixed(4)})`,
                filter: blur > 0.2 ? `blur(${blur.toFixed(2)}px)` : undefined,
              }}
            >
              {/* Authentic Realistic Ingredient Photo */}
              <div
                style={{
                  width: 190,
                  height: 175,
                  flexShrink: 0,
                  transform: `rotate(${((1 - sp) * (photoOnLeft ? -14 : 14)).toFixed(2)}deg) scale(${(0.75 + 0.25 * sp).toFixed(3)})`,
                  filter: 'drop-shadow(8px 12px 10px rgba(60, 34, 18, 0.24))',
                }}
              >
                <Img
                  src={staticFile(n.photo)}
                  style={{width: '100%', height: '100%', objectFit: 'contain'}}
                />
              </div>

              {/* Note Copy: "Top — Bergamot", etc. */}
              <div
                style={{
                  flex: 1,
                  textAlign: photoOnLeft ? 'left' : 'right',
                  color: active > 0.5 ? INK : '#fff8ed',
                }}
              >
                <div
                  style={{
                    font: `700 18px/1 ${SANS}`,
                    letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                    color: active > 0.5 ? n.accent : '#f9d9aa',
                    marginBottom: 10,
                  }}
                >
                  LAPISAN 0{idx + 1}
                </div>
                <div
                  style={{
                    font: `400 56px/1.05 ${SERIF}`,
                    letterSpacing: '-0.03em',
                  }}
                >
                  {n.role} <span style={{color: active > 0.5 ? n.accent : '#eba059'}}>—</span>{' '}
                  <i>{n.name}</i>
                </div>
                <div
                  style={{
                    marginTop: 10,
                    paddingTop: 10,
                    borderTop: `1px solid ${LINE}`,
                    font: `400 24px/1.35 ${SERIF}`,
                    fontStyle: 'italic',
                    color: active > 0.5 ? MUTED : '#e8d5c0',
                  }}
                >
                  {n.sub}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
