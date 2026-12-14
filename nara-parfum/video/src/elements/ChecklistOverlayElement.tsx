import React from 'react';
import {clamp01, enterBlur, smoothQuint, springAnticipate} from '../lib/anim';
import {INK, LINE, MUTED, SANS, SERIF, V, mixPal} from '../lib/variants';

type Props = {
  f: number;
  weights: [number, number, number];
};

/**
 * Tactile Floating Checklist + Progress Bar Card (frames 206..378):
 * - Three checklist items ("Senja — amber hangat ✓", "Hujan — sage segar ✓", "Malam — ungu pekat ✓")
 *   each animated individually at f=220, f=247, f=274 with spring check pop & stroke draw.
 * - Progress bar ("Tahan 12 jam", 0 -> 100%) expands seamlessly inside the same card at f=298..360.
 */
export const ChecklistOverlayElement: React.FC<Props> = ({f, weights}) => {
  if (f < 204 || f >= 380) return null;

  const pal = mixPal(weights);

  // Card entrance with anticipation & overshoot
  const cardIn = springAnticipate(f, 206, {
    antiFrames: 3,
    dip: 0.06,
    damping: 13.5,
    stiffness: 175,
    mass: 0.88,
  });
  const exitU = smoothQuint(clamp01((f - 360) / 16));
  const blur = Math.max(enterBlur(f, 206, 12, 8), exitU * 12);

  const checkFrames = [220, 247, 274];

  // Progress bar expansion & fill (frames 298..354)
  const progExpand = smoothQuint(clamp01((f - 296) / 14));
  const progFill = smoothQuint(clamp01((f - 304) / 48));
  const pct = Math.round(progFill * 100);
  const badge100 = springAnticipate(f, 350, {
    antiFrames: 2,
    dip: 0.08,
    damping: 11.5,
    stiffness: 220,
    mass: 0.75,
  });

  const y = (1 - cardIn) * 140 + exitU * 150;
  const sc = (0.86 + 0.14 * cardIn) * (1 - 0.06 * exitU);
  const rotZ = (1 - cardIn) * 7 - exitU * 4;

  return (
    <div
      style={{
        width: 900,
        padding: '32px 38px 34px',
        borderRadius: 34,
        background: 'rgba(255, 250, 242, 0.93)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1.5px solid rgba(255, 255, 255, 0.92)',
        boxShadow:
          'inset 0 2px 1px rgba(255,255,255,0.95), 0 34px 80px rgba(62, 33, 18, 0.22)',
        opacity: clamp01((f - 205) / 5) * (1 - exitU),
        transform: `translate3d(0, ${y.toFixed(2)}px, 0) scale(${sc.toFixed(4)}) rotate(${rotZ.toFixed(2)}deg)`,
        filter: blur > 0.2 ? `blur(${blur.toFixed(2)}px)` : undefined,
      }}
    >
      {/* Card Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingBottom: 18,
          marginBottom: 14,
          borderBottom: `1.5px solid ${LINE}`,
        }}
      >
        <span
          style={{
            font: `700 20px/1 ${SANS}`,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: pal.accent,
          }}
        >
          Koleksi Varian NARA
        </span>
        <span
          style={{
            padding: '7px 16px',
            borderRadius: 999,
            background: pal.haloLight,
            color: INK,
            font: `700 17px/1 ${SANS}`,
            letterSpacing: '0.08em',
          }}
        >
          50 ML · EXTRAIT 22%
        </span>
      </div>

      {/* 3 Checklist Rows */}
      <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
        {V.map((v, idx) => {
          const rowIn = springAnticipate(f, 210 + idx * 4, {
            antiFrames: 2,
            dip: 0.05,
            damping: 14,
            stiffness: 185,
            mass: 0.8,
          });
          const cf = checkFrames[idx];
          const cSpring = springAnticipate(f, cf, {
            antiFrames: 2,
            dip: 0.1,
            damping: 11,
            stiffness: 225,
            mass: 0.74,
          });
          const checked = f >= cf;
          const strokeU = smoothQuint(clamp01((f - (cf + 1)) / 8));
          const isCurrent = weights[idx] > 0.45 && f < 304;

          return (
            <div
              key={v.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px 22px',
                borderRadius: 22,
                background: isCurrent
                  ? `linear-gradient(90deg, ${v.pal.haloLight}88, rgba(255,255,255,0.75))`
                  : 'rgba(255, 248, 237, 0.65)',
                border: `1.5px solid ${isCurrent ? v.pal.tone + '66' : 'rgba(97,64,47,0.12)'}`,
                transform: `translateX(${((1 - rowIn) * -32).toFixed(2)}px) scale(${(isCurrent ? 1.015 : 1).toFixed(3)})`,
                opacity: clamp01((f - (209 + idx * 4)) / 5),
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
                {/* Variant Swatch Circle */}
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: '50%',
                    background: `linear-gradient(145deg, ${v.swatch[0]}, ${v.swatch[1]})`,
                    boxShadow: `inset 0 2px 3px rgba(255,255,255,0.6), 0 6px 14px ${v.pal.tone}44`,
                    transform: `scale(${checked ? (0.85 + 0.15 * cSpring).toFixed(3) : '0.92'})`,
                  }}
                />
                <div style={{display: 'flex', alignItems: 'baseline', gap: 12}}>
                  <span
                    style={{
                      font: `400 36px/1.05 ${SERIF}`,
                      color: checked ? v.pal.accent : INK,
                    }}
                  >
                    {v.name}
                  </span>
                  <span
                    style={{
                      font: `400 28px/1.1 ${SERIF}`,
                      fontStyle: 'italic',
                      color: MUTED,
                    }}
                  >
                    — {v.checkSub}
                  </span>
                </div>
              </div>

              {/* Tactile Checkmark Circle */}
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: checked ? v.pal.tone : 'rgba(97, 64, 47, 0.08)',
                  border: `2px solid ${checked ? v.pal.tone : 'rgba(97,64,47,0.2)'}`,
                  boxShadow: checked ? `0 8px 20px ${v.pal.tone}55` : undefined,
                  transform: `scale(${checked ? (0.65 + 0.35 * cSpring).toFixed(3) : '1'})`,
                }}
              >
                {checked && (
                  <svg viewBox="0 0 24 24" width={26} height={26}>
                    <path
                      d="M 5 12.5 L 10 17.5 L 19.5 7.5"
                      fill="none"
                      stroke="#fff9f0"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray="24"
                      strokeDashoffset={(24 * (1 - strokeU)).toFixed(2)}
                    />
                  </svg>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Expanding Progress Bar Section ("Tahan 12 jam", 0 -> 100%) */}
      {progExpand > 0.005 && (
        <div
          style={{
            overflow: 'hidden',
            maxHeight: 150 * progExpand,
            opacity: progExpand,
            marginTop: 22 * progExpand,
            paddingTop: 18 * progExpand,
            borderTop: `1.5px solid ${LINE}`,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 14,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <span
                style={{
                  font: `700 22px/1 ${SANS}`,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: INK,
                }}
              >
                Tahan 12 jam
              </span>
              {f >= 350 && (
                <span
                  style={{
                    padding: '6px 14px',
                    borderRadius: 999,
                    background: '#833b22',
                    color: '#fff8ed',
                    font: `700 17px/1 ${SANS}`,
                    letterSpacing: '0.1em',
                    transform: `scale(${(0.7 + 0.3 * badge100).toFixed(3)})`,
                    display: 'inline-block',
                  }}
                >
                  TERUJI ✓
                </span>
              )}
            </div>
            <span
              style={{
                font: `400 38px/1 ${SERIF}`,
                color: '#833b22',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {pct}%
            </span>
          </div>

          {/* Striped Tactile Progress Track */}
          <div
            style={{
              width: '100%',
              height: 28,
              borderRadius: 999,
              background: 'rgba(131, 59, 34, 0.12)',
              padding: 4,
              boxSizing: 'border-box',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${Math.max(3, progFill * 100).toFixed(2)}%`,
                height: '100%',
                borderRadius: 999,
                background:
                  'repeating-linear-gradient(-45deg, #b4552d 0px, #b4552d 14px, #d07842 14px, #d07842 28px)',
                boxShadow: '0 4px 14px rgba(180, 85, 45, 0.42)',
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
