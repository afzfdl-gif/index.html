import React from 'react';
import {interpolate} from 'remotion';
import {
  CLAMP,
  EIO,
  EO,
  clamp01,
  enterBlur,
  smoothQuint,
  springAnticipate,
  springEditorial,
  unit,
} from '../lib/anim';
import {SANS} from '../lib/fonts';

type Props = {
  f: number;
};

type UiModule = {
  id: 'menu' | 'harga' | 'lokasi' | 'order';
  label: string;
  x: number;
  y: number;
  lightF: number;
  accentRgb: string;
};

export const UI_MODULES: UiModule[] = [
  {id: 'menu', label: 'Menu', x: 312, y: 845, lightF: 244, accentRgb: '110, 158, 255'},
  {id: 'harga', label: 'Harga', x: 768, y: 885, lightF: 262, accentRgb: '124, 166, 255'},
  {id: 'lokasi', label: 'Lokasi', x: 312, y: 1215, lightF: 280, accentRgb: '108, 178, 255'},
  {id: 'order', label: 'Order', x: 768, y: 1255, lightF: 298, accentRgb: '52, 211, 153'},
];

const BG_BENTO_SLOTS = [
  {x: -135, y: 690, w: 230, h: 170},
  {x: 540, y: 655, w: 300, h: 112},
  {x: 1215, y: 730, w: 230, h: 175},
  {x: -145, y: 1030, w: 230, h: 210},
  {x: 1220, y: 1080, w: 230, h: 210},
  {x: 280, y: 1515, w: 380, h: 150},
  {x: 785, y: 1545, w: 380, h: 150},
  {x: -130, y: 1420, w: 220, h: 165},
  {x: 1210, y: 1450, w: 220, h: 165},
];

const KINETIC_LINE_1 = [
  {text: 'Pindahin', frame: 248, highlight: false},
  {text: 'ke', frame: 254, highlight: false},
  {text: 'website.', frame: 260, highlight: true},
];

const KINETIC_LINE_2 = [
  {text: 'Rapi,', frame: 276, accent: false},
  {text: 'cepat,', frame: 283, accent: false},
  {text: 'kelihatan', frame: 290, accent: false},
  {text: 'profesional.', frame: 298, accent: true},
];

const renderMonolineIcon = (id: UiModule['id'], litU: number) => {
  const stroke = litU > 0.15 ? '#FFFFFF' : 'rgba(165, 184, 230, 0.42)';
  switch (id) {
    case 'menu':
      return (
        <svg width="42" height="42" viewBox="0 0 24 24" fill="none">
          <rect x="3.5" y="3.5" width="7" height="7" rx="2" stroke={stroke} strokeWidth="1.9" />
          <rect x="13.5" y="3.5" width="7" height="7" rx="2" stroke={stroke} strokeWidth="1.9" />
          <rect x="3.5" y="13.5" width="7" height="7" rx="2" stroke={stroke} strokeWidth="1.9" />
          <path
            d="M14 15.2H20.5M14 18.8H18.5"
            stroke={stroke}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'harga':
      return (
        <svg width="42" height="42" viewBox="0 0 24 24" fill="none">
          <path
            d="M12.5 3.5H6.2C4.7 3.5 3.5 4.7 3.5 6.2V12.5C3.5 13.2 3.8 13.9 4.3 14.4L10.9 21C12 22.1 13.7 22.1 14.8 21L21 14.8C22.1 13.7 22.1 12 21 10.9L14.4 4.3C13.9 3.8 13.2 3.5 12.5 3.5Z"
            stroke={stroke}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <circle cx="8.2" cy="8.2" r="1.6" fill={stroke} />
        </svg>
      );
    case 'lokasi':
      return (
        <svg width="42" height="42" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 21.2C12 21.2 19 15.4 19 9.8C19 5.9 15.9 2.8 12 2.8C8.1 2.8 5 5.9 5 9.8C5 15.4 12 21.2 12 21.2Z"
            stroke={stroke}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="9.8" r="2.6" stroke={stroke} strokeWidth="1.9" />
        </svg>
      );
    case 'order':
      return (
        <svg width="42" height="42" viewBox="0 0 24 24" fill="none">
          <path
            d="M5.5 8.5H18.5L17.4 19.2C17.3 20.3 16.4 21.2 15.2 21.2H8.8C7.6 21.2 6.7 20.3 6.6 19.2L5.5 8.5Z"
            stroke={stroke}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M8.8 8.5V6.6C8.8 4.8 10.2 3.4 12 3.4C13.8 3.4 15.2 4.8 15.2 6.6V8.5"
            stroke={stroke}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M9.4 14.5L11.2 16.3L14.8 12.7"
            stroke={stroke}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};

/**
 * ACT 3 (8.0s - 12.0s, frames 226..378) — Style Reference #8 (Addx Studio starting at 0:03 dark UI grid):
 * - Dark premium obsidian-midnight stage + background architectural bento grid with 3D depth parallax.
 * - 4 hero dark UI cards (Menu, Harga, Lokasi, Order) whose clean monoline icons illuminate one-by-one
 *   with multi-layered radial glow & connecting circuit lines while the single continuous camera glides across.
 * - Smooth Addx kinetic typography: "Pindahin ke website. Rapi, cepat, kelihatan profesional."
 * - At f=354..378: All 4 cards converge symmetrically inward to (540, 620) to fuse into authentic logo-bz.png!
 */
export const Act3AddxDarkGrid: React.FC<Props> = ({f}) => {
  if (f < 224 || f > 380) return null;

  const stageIn = smoothQuint(unit(f, 224, 240));
  const stageEnterBlur = enterBlur(f, 226, 7, 10);

  // Convergence morph into Act 4 B&Z lockup center (540, 728) at f=354..376
  const convergeU = EIO(unit(f, 354, 376));
  const handoffOut = smoothQuint(unit(f, 368, 379));
  const kineticExitU = smoothQuint(unit(f, 350, 365));
  const circuitFadeOut = 1 - smoothQuint(unit(f, 348, 358));

  // Progressive glowing circuit connectors linking Menu -> Harga -> Lokasi -> Order
  const conn1U = EO(unit(f, 256, 268));
  const conn2U = EO(unit(f, 274, 286));
  const conn3U = EO(unit(f, 292, 304));

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity: stageIn * (1 - handoffOut),
        filter: stageEnterBlur > 0.25 ? `blur(${stageEnterBlur.toFixed(2)}px)` : undefined,
        transformStyle: 'preserve-3d',
        pointerEvents: 'none',
      }}
    >
      {/* Layer 1: Architectural Background Dark Bento Matrix (Deeper Z Parallax like Addx 0:09-0:14) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: 'translateZ(-65px)',
          opacity: (1 - convergeU) * 0.95,
        }}
      >
        {BG_BENTO_SLOTS.map((slot, idx) => (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: slot.x,
              top: slot.y,
              width: slot.w,
              height: slot.h,
              transform: 'translate(-50%, -50%)',
              borderRadius: 30,
              background: 'rgba(13, 20, 44, 0.72)',
              border: '1.2px solid rgba(124, 158, 255, 0.16)',
              boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.05)',
            }}
          />
        ))}
      </div>

      {/* Layer 2: Glowing Addx Connector Circuit Lines Between the 4 Website Modules (cleanly retracted before convergence!) */}
      {circuitFadeOut > 0.01 && (
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          fill="none"
          style={{
            position: 'absolute',
            inset: 0,
            opacity: circuitFadeOut * 0.9,
          }}
        >
          <defs>
            <linearGradient id="addxCircuitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7DA6FF" stopOpacity="0.85" />
              <stop offset="65%" stopColor="#4F7BFF" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#34D399" stopOpacity="0.85" />
            </linearGradient>
          </defs>

          {/* Menu (312,845) -> Harga (768,885) */}
          {conn1U > 0.01 && (
            <path
              d="M 516 855 C 548 855, 536 878, 564 878"
              stroke="url(#addxCircuitGrad)"
              strokeWidth="2.4"
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray="100"
              strokeDashoffset={(1 - conn1U) * 100}
            />
          )}

          {/* Harga (768,885) -> Lokasi (312,1215) S-curve bridge */}
          {conn2U > 0.01 && (
            <path
              d="M 768 1022 C 768 1068, 312 1036, 312 1078"
              stroke="url(#addxCircuitGrad)"
              strokeWidth="2.2"
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray="100"
              strokeDashoffset={(1 - conn2U) * 100}
            />
          )}

          {/* Lokasi (312,1215) -> Order (768,1255) */}
          {conn3U > 0.01 && (
            <path
              d="M 516 1226 C 548 1226, 536 1246, 564 1246"
              stroke="url(#addxCircuitGrad)"
              strokeWidth="2.4"
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray="100"
              strokeDashoffset={(1 - conn3U) * 100}
            />
          )}
        </svg>
      )}

      {/* Layer 3: 4 Hero Dark UI Website Module Cards Illuminating One-by-One & Converging at 12s */}
      {UI_MODULES.map((mod, idx) => {
        const cardEnterS = springAnticipate(f, 230 + idx * 4, {
          antiFrames: 1,
          dip: 0.04,
          damping: 14,
          stiffness: 175,
          mass: 0.88,
        });

        // One-by-one icon glow spring (f=244, 262, 280, 298)
        const litS = springAnticipate(f, mod.lightF, {
          antiFrames: 1,
          dip: 0.05,
          damping: 12.5,
          stiffness: 190,
          mass: 0.82,
        });
        const litU = smoothQuint(unit(f, mod.lightF, mod.lightF + 12));

        // Subtle focus pulse right when icon lights up (1.0 -> 1.055 -> 1.0)
        const pulseBump =
          f >= mod.lightF && f <= mod.lightF + 20
            ? Math.sin(unit(f, mod.lightF, mod.lightF + 20) * Math.PI) * 0.045
            : 0;

        // Symmetrical curved convergence trajectory into (540, 728) at f=354..376
        const sideSign = idx % 2 === 0 ? -1 : 1;
        const arcBow = Math.sin(convergeU * Math.PI) * 38 * sideSign;
        const curX = interpolate(convergeU, [0, 1], [mod.x, 540], CLAMP) + arcBow;
        const curY = interpolate(convergeU, [0, 1], [mod.y, 728], CLAMP);
        const curW = interpolate(convergeU, [0, 1], [408, 244], CLAMP);
        const curH = interpolate(convergeU, [0, 1], [268, 244], CLAMP);
        const curRadius = interpolate(convergeU, [0, 1], [32, 54], CLAMP);
        const convBlur = interpolate(convergeU, [0, 0.6, 1], [0, 10, 5], CLAMP);
        const innerContentOp = 1 - smoothQuint(unit(f, 354, 365));

        const cardScale = (0.86 + 0.14 * cardEnterS + pulseBump) * (1 - convergeU * 0.04);

        return (
          <div
            key={mod.id}
            style={{
              position: 'absolute',
              left: curX,
              top: curY,
              width: curW,
              height: curH,
              transform: `translate(-50%, -50%) scale(${cardScale.toFixed(4)})`,
              filter: convBlur > 0.25 ? `blur(${convBlur.toFixed(2)}px)` : undefined,
            }}
          >
            {/* Addx Studio Signature Soft Multi-Layered Radial Glow Halo Around Active Icon */}
            {litU > 0.01 && (
              <div
                style={{
                  position: 'absolute',
                  right: -85,
                  top: -85,
                  width: 300,
                  height: 300,
                  borderRadius: '50%',
                  opacity: litU * (1 - convergeU * 0.5),
                  background: `radial-gradient(circle, rgba(${mod.accentRgb}, 0.52) 0%, rgba(52, 94, 245, 0.22) 44%, rgba(4, 7, 21, 0) 74%)`,
                  pointerEvents: 'none',
                }}
              />
            )}

            {/* Dark Glass Premium UI Card Body */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: curRadius,
                background:
                  litU > 0.1
                    ? 'linear-gradient(155deg, rgba(19, 28, 62, 0.92) 0%, rgba(10, 15, 34, 0.94) 100%)'
                    : 'rgba(11, 16, 35, 0.84)',
                border: `1.5px solid rgba(${mod.accentRgb}, ${(0.14 + 0.62 * litU).toFixed(3)})`,
                boxShadow:
                  litU > 0.1
                    ? `0 22px 52px rgba(2, 5, 16, 0.72), 0 0 34px rgba(${mod.accentRgb}, ${(
                        0.26 * litU
                      ).toFixed(3)}), inset 0 1px 0 rgba(255, 255, 255, 0.18)`
                    : '0 18px 40px rgba(2, 5, 16, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
                padding: '28px 30px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                overflow: 'hidden',
              }}
            >
              {/* Card Interior (fades cleanly as the 4 cards fuse into the solid rounded square of logo-bz.png) */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  opacity: innerContentOp,
                }}
              >
                {/* Clean Single-Word Category Label (exact Addx ref-08 style) */}
                <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
                  <span
                    style={{
                      fontFamily: SANS,
                      fontWeight: 700,
                      fontSize: 38,
                      letterSpacing: '-0.025em',
                      color: litU > 0.1 ? '#FFFFFF' : 'rgba(176, 190, 226, 0.45)',
                      transition: 'none',
                    }}
                  >
                    {mod.label}
                  </span>
                  <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background:
                          litU > 0.2
                            ? mod.id === 'order'
                              ? '#34D399'
                              : '#7DA6FF'
                            : 'rgba(148, 163, 198, 0.24)',
                        boxShadow:
                          litU > 0.2 ? `0 0 10px rgba(${mod.accentRgb}, 0.9)` : undefined,
                      }}
                    />
                    <div
                      style={{
                        width: 78,
                        height: 7,
                        borderRadius: 99,
                        background:
                          litU > 0.2
                            ? `rgba(${mod.accentRgb}, 0.42)`
                            : 'rgba(148, 163, 198, 0.12)',
                      }}
                    />
                  </div>
                </div>

                {/* Square Rounded Glowing Icon Tile */}
                <div
                  style={{
                    width: 88,
                    height: 88,
                    borderRadius: 24,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background:
                      litU > 0.1
                        ? `linear-gradient(145deg, rgba(${mod.accentRgb}, 0.36) 0%, rgba(22, 36, 94, 0.78) 100%)`
                        : 'rgba(16, 23, 48, 0.75)',
                    border: `1.5px solid rgba(${mod.accentRgb}, ${(0.16 + 0.74 * litU).toFixed(
                      3,
                    )})`,
                    boxShadow:
                      litU > 0.1
                        ? `0 0 32px rgba(${mod.accentRgb}, ${(0.62 * litU).toFixed(3)})`
                        : undefined,
                    transform: `scale(${(0.92 + 0.08 * litS).toFixed(4)})`,
                  }}
                >
                  <div
                    style={{
                      filter:
                        litU > 0.15
                          ? `drop-shadow(0 0 10px rgba(${mod.accentRgb}, 0.95))`
                          : undefined,
                    }}
                  >
                    {renderMonolineIcon(mod.id, litU)}
                  </div>
                </div>
              </div>

              {/* Minimal Non-Verbal Website UI Skeleton Rows at Bottom of Card */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  opacity: innerContentOp,
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: 10,
                    borderRadius: 99,
                    background: 'rgba(148, 163, 210, 0.10)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${(22 + 66 * litU).toFixed(1)}%`,
                      height: '100%',
                      borderRadius: 99,
                      background:
                        mod.id === 'order'
                          ? 'linear-gradient(90deg, #3B82F6, #10C66E)'
                          : 'linear-gradient(90deg, #436BFF, #96B7FF)',
                      opacity: 0.25 + 0.75 * litU,
                    }}
                  />
                </div>
                <div style={{display: 'flex', justifyContent: 'space-between', gap: 12}}>
                  <div
                    style={{
                      width: '58%',
                      height: 9,
                      borderRadius: 99,
                      background: `rgba(180, 198, 255, ${(0.08 + 0.16 * litU).toFixed(3)})`,
                    }}
                  />
                  <div
                    style={{
                      width: '28%',
                      height: 9,
                      borderRadius: 99,
                      background: `rgba(${mod.accentRgb}, ${(0.1 + 0.35 * litU).toFixed(3)})`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Layer 4: Smooth Addx Kinetic Typography:
          "Pindahin ke website. Rapi, cepat, kelihatan profesional." */}
      {kineticExitU < 0.995 && (
        <div
          style={{
            position: 'absolute',
            top: 252,
            left: 112,
            right: 112,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 16,
            opacity: 1 - kineticExitU,
            transform: `translate3d(0, ${(-kineticExitU * 36).toFixed(2)}px, 0) scale(${(
              1 -
              kineticExitU * 0.08
            ).toFixed(4)})`,
            filter: kineticExitU > 0.02 ? `blur(${(kineticExitU * 12).toFixed(2)}px)` : undefined,
          }}
        >
          {/* Phrase 1: "Pindahin ke website." */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'baseline',
              columnGap: 16,
            }}
          >
            {KINETIC_LINE_1.map((w) => {
              const s = springEditorial(f, w.frame, 13.5, 185, 0.84);
              const vis = clamp01((f - w.frame + 1) / 5);
              const bl = enterBlur(f, w.frame, 11, 8);
              return (
                <span
                  key={w.text}
                  style={{
                    display: 'inline-block',
                    fontFamily: SANS,
                    fontWeight: 800,
                    fontSize: 62,
                    lineHeight: 1.15,
                    letterSpacing: '-0.032em',
                    color: w.highlight ? '#A5C0FF' : '#FFFFFF',
                    textShadow: w.highlight
                      ? '0 0 34px rgba(96, 140, 255, 0.55)'
                      : '0 8px 28px rgba(0, 0, 0, 0.65)',
                    opacity: vis,
                    transform: `translate3d(0, ${((1 - s) * 30).toFixed(2)}px, 0) scale(${(
                      0.9 +
                      0.1 * s
                    ).toFixed(4)})`,
                    filter: bl > 0.2 ? `blur(${bl.toFixed(2)}px)` : undefined,
                  }}
                >
                  {w.text}
                </span>
              );
            })}
          </div>

          {/* Phrase 2: "Rapi, cepat, kelihatan profesional." */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'baseline',
              columnGap: 14,
              rowGap: 6,
            }}
          >
            {KINETIC_LINE_2.map((w) => {
              const s = springEditorial(f, w.frame, 13.5, 185, 0.84);
              const vis = clamp01((f - w.frame + 1) / 5);
              const bl = enterBlur(f, w.frame, 10, 8);
              return (
                <span
                  key={w.text}
                  style={{
                    display: 'inline-block',
                    fontFamily: SANS,
                    fontWeight: w.accent ? 800 : 600,
                    fontSize: 46,
                    lineHeight: 1.24,
                    letterSpacing: '-0.022em',
                    color: w.accent ? '#5EEAD4' : '#DCE6FF',
                    textShadow: w.accent
                      ? '0 0 28px rgba(52, 211, 153, 0.42)'
                      : '0 6px 22px rgba(0, 0, 0, 0.6)',
                    opacity: vis,
                    transform: `translate3d(0, ${((1 - s) * 26).toFixed(2)}px, 0) scale(${(
                      0.9 +
                      0.1 * s
                    ).toFixed(4)})`,
                    filter: bl > 0.2 ? `blur(${bl.toFixed(2)}px)` : undefined,
                  }}
                >
                  {w.text}
                </span>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
