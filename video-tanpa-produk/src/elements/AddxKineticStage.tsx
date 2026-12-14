import React from 'react';
import {interpolate} from 'remotion';
import {
  CLAMP,
  clamp01,
  enterBlur,
  mix,
  smoothQuint,
  springAnticipate,
  springEditorial,
  unit,
} from '../lib/anim';
import {MONO, SANS, SERIF} from '../lib/fonts';

type Props = {
  f: number;
};

type HookWord = {
  text: string;
  frame: number;
  highlight?: boolean;
  serifItalic?: boolean;
  line: number;
};

const HOOK_WORDS: HookWord[] = [
  {text: 'video', frame: 27, line: 0},
  {text: 'ini', frame: 31, line: 0},
  {text: 'dibuat', frame: 35, line: 0},
  {text: 'pake', frame: 40, line: 1},
  {text: 'apa?', frame: 44, highlight: true, line: 1},
  {text: 'After', frame: 52, serifItalic: true, line: 2},
  {text: 'Effects?', frame: 57, serifItalic: true, line: 2},
];

/**
 * ACT 1 (0.0s - 4.0s, frames 0..126):
 * Exact approved script:
 *   "Lu tau ga video ini dibuat pake apa? After Effects? Bukan."
 * - 0..28  : Dark obsidian-indigo aurora stage, word-by-word spring: "Lu" (f2) "tau" (f6) "ga" (f10)
 * - 16..38 : Addx radial white-sphere stage inversion (feathered over 22 frames = zero hard cut)
 * - 27..76 : Alabaster-periwinkle stage + 4 abstract geometric parallax cards at outer margins
 *            + word-by-word question: "video ini dibuat / pake apa? / After Effects?"
 * - 76..109: Giant centered payoff slam: "Bukan." (152px ExtraBold with royal-blue accent dot)
 * - 109..126: "Bukan." compresses & splits smoothly into 3 dots at (-260, 0, +260) around (540, 960),
 *             handing off at the exact pixel coordinates of Act 2's Calbby Search Bar morph.
 */
export const AddxKineticStage: React.FC<Props> = ({f}) => {
  if (f > 127) return null;

  // Feathered radial white orb wipe (f16..38 — gentle 22-frame bloom so scene score < 0.15)
  const orbU = smoothQuint(unit(f, 16, 38));
  const orbRadius = interpolate(unit(f, 16, 38), [0, 1], [0, 2650], CLAMP);

  // Handoff cross-fade to IlldariFictionalUI at f118..126 while dots share exact coordinates
  const handoffOut = smoothQuint(unit(f, 118, 126));

  // Beat 1A words: "Lu tau ga" (f2, f6, f10)
  const openWords = [
    {txt: 'Lu', st: 2, accent: '#ffffff'},
    {txt: 'tau', st: 6, accent: '#ffffff'},
    {txt: 'ga', st: 10, accent: '#a8baff'},
  ];
  const darkWordsExit = smoothQuint(unit(f, 21, 30));

  // Beat 1B abstract visual parallax cards bokeh-out ("fade out" physics from Addx 4.17-5.33s)
  const cardsBokehU = smoothQuint(unit(f, 62, 75));
  const hookExitU = smoothQuint(unit(f, 68, 77));

  // Beat 1C payoff word: "Bukan." (f77) -> collapses & splits into 3 dots (-260, 0, +260) at f109..119
  const bukanS = springAnticipate(f, 77, {
    antiFrames: 2,
    dip: 0.08,
    damping: 13.5,
    stiffness: 205,
    mass: 0.8,
  });
  const bukanVis = clamp01((f - 76) / 4);
  const bukanBlur = enterBlur(f, 77, 14, 7);
  const collapseU = smoothQuint(unit(f, 109, 119));
  const splitDotsU = smoothQuint(unit(f, 112, 120));

  // Purely visual abstract motion cards (no extra words competing with Fazrul's script!)
  const edgeCards = [
    {
      tag: '01 · SPLINE',
      x: -58,
      y: 238,
      w: 320,
      h: 164,
      rotZ: -7.5,
      rotY: 14,
      rotX: 6,
      enterF: 30,
      driftX: -48,
      driftY: -36,
      kind: 'curve' as const,
    },
    {
      tag: '02 · KEYFRAME',
      x: 782,
      y: 292,
      w: 336,
      h: 164,
      rotZ: 6.5,
      rotY: -15,
      rotX: 5,
      enterF: 34,
      driftX: 54,
      driftY: -30,
      kind: 'bars' as const,
    },
    {
      tag: '03 · LAYER Z',
      x: -44,
      y: 1404,
      w: 332,
      h: 166,
      rotZ: 5.5,
      rotY: 13,
      rotX: -8,
      enterF: 37,
      driftX: -52,
      driftY: 42,
      kind: 'layers' as const,
    },
    {
      tag: '04 · VECTOR',
      x: 758,
      y: 1450,
      w: 336,
      h: 160,
      rotZ: -6.2,
      rotY: -12,
      rotX: -7,
      enterF: 40,
      driftX: 52,
      driftY: 44,
      kind: 'dots' as const,
    },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity: 1 - handoffOut,
        pointerEvents: 'none',
      }}
    >
      {/* 1A: Dark Midnight-Royal Aurora Stage */}
      {orbU < 0.999 && (
        <div
          style={{
            position: 'absolute',
            inset: -320,
            background:
              'radial-gradient(ellipse 95% 48% at 50% 96%, #1f39f0 0%, #0e1a66 44%, #060919 82%)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: '10%',
              right: '10%',
              bottom: 180,
              height: 520,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(71,104,255,0.44) 0%, rgba(30,54,232,0) 72%)',
              transform: `translateY(${(Math.sin(f * 0.08) * 18).toFixed(1)}px) scaleX(1.25)`,
              filter: 'blur(34px)',
            }}
          />
        </div>
      )}

      {/* 1A Words: "Lu tau ga" */}
      {f < 31 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 26,
            opacity: 1 - darkWordsExit,
            transform: `scale(${(1 + darkWordsExit * 0.08).toFixed(4)})`,
            filter: darkWordsExit > 0.02 ? `blur(${(darkWordsExit * 10).toFixed(2)}px)` : undefined,
          }}
        >
          {openWords.map((item, i) => {
            const s = springAnticipate(f, item.st, {
              antiFrames: 2,
              dip: 0.06,
              damping: 14.5,
              stiffness: 195,
            });
            const vis = clamp01((f - item.st + 1) / 4);
            const bl = enterBlur(f, item.st, 13, 7);
            const y = (1 - s) * 42;
            return (
              <span
                key={i}
                style={{
                  display: 'inline-block',
                  fontFamily: SANS,
                  fontWeight: 700,
                  fontSize: 98,
                  letterSpacing: '-0.04em',
                  color: item.accent,
                  opacity: vis,
                  transform: `translate3d(0, ${y.toFixed(2)}px, 0) scale(${(0.86 + 0.14 * s).toFixed(4)})`,
                  filter: bl > 0.2 ? `blur(${bl.toFixed(2)}px)` : undefined,
                }}
              >
                {item.txt}
              </span>
            );
          })}
        </div>
      )}

      {/* Feathered White Sphere Stage-Inversion Wipe -> Bright Alabaster Periwinkle World */}
      {orbU > 0.001 && (
        <div
          style={{
            position: 'absolute',
            inset: -320,
            background:
              orbU >= 0.995
                ? 'linear-gradient(180deg, #f8f9ff 0%, #f2f5ff 68%, #dbe4ff 100%)'
                : undefined,
          }}
        >
          {orbU < 0.995 && (
            <div
              style={{
                position: 'absolute',
                left: 590 + 320 - orbRadius,
                top: 945 + 320 - orbRadius,
                width: orbRadius * 2,
                height: orbRadius * 2,
                borderRadius: '50%',
                background:
                  'radial-gradient(circle, #f7f9ff 0%, #f1f5ff 42%, rgba(232,239,255,0.78) 64%, rgba(226,234,255,0.28) 82%, rgba(226,234,255,0) 100%)',
              }}
            />
          )}

          <div
            style={{
              position: 'absolute',
              left: '-8%',
              right: '-8%',
              bottom: 80,
              height: 540,
              opacity: orbU,
              background:
                'radial-gradient(ellipse 80% 65% at 50% 85%, rgba(114, 140, 255, 0.28) 0%, rgba(180, 198, 255, 0.12) 52%, rgba(246, 248, 255, 0) 85%)',
              transform: `translateX(${(Math.sin(f * 0.04) * 24).toFixed(1)}px)`,
            }}
          />
        </div>
      )}

      {/* 1B: 4 Floating 3D Tilted Abstract Parallax Cards (f28..76) */}
      {f >= 28 && f < 77 && (
        <div style={{position: 'absolute', inset: 0, perspective: 1200}}>
          {edgeCards.map((c, idx) => {
            const s = springEditorial(f, c.enterF, 15, 150, 0.92);
            const vis = clamp01((f - c.enterF) / 7) * (1 - clamp01((f - 69) / 7));
            const bx = c.x + (1 - s) * (c.x < 400 ? -90 : 90) + cardsBokehU * c.driftX;
            const by = c.y + (1 - s) * 40 + cardsBokehU * c.driftY + Math.sin(f * 0.07 + idx) * 6;
            const bScale = (0.88 + 0.12 * s) * (1 + cardsBokehU * 0.22);
            const blurPx = 1.6 + enterBlur(f, c.enterF, 10, 8) + cardsBokehU * 15;
            const cardBg = mix('#ffffff', '#3953f5', cardsBokehU * 0.78);

            return (
              <div
                key={idx}
                style={{
                  position: 'absolute',
                  left: bx,
                  top: by,
                  width: c.w,
                  height: c.h,
                  padding: '22px 26px',
                  borderRadius: 28,
                  background: cardBg,
                  border: '1.5px solid rgba(35, 56, 245, 0.14)',
                  boxShadow: '0 24px 56px rgba(24, 39, 110, 0.11)',
                  opacity: vis * (1 - cardsBokehU * 0.35),
                  transform: `scale(${bScale.toFixed(4)}) rotateX(${c.rotX}deg) rotateY(${c.rotY}deg) rotateZ(${c.rotZ}deg)`,
                  filter: `blur(${blurPx.toFixed(2)}px)`,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div
                  style={{
                    fontFamily: MONO,
                    fontSize: 14,
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    color: '#64748b',
                    opacity: 1 - cardsBokehU * 0.92,
                  }}
                >
                  {c.tag}
                </div>

                <div style={{opacity: 1 - cardsBokehU * 0.9}}>
                  {c.kind === 'curve' && (
                    <svg width="250" height="54" viewBox="0 0 250 54" fill="none">
                      <path
                        d="M8 46 C 84 46, 112 10, 240 10"
                        stroke="#2338f5"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <circle cx="112" cy="10" r="5.5" fill="#2338f5" />
                    </svg>
                  )}
                  {c.kind === 'bars' && (
                    <div style={{display: 'flex', alignItems: 'flex-end', gap: 10, height: 48}}>
                      {[20, 36, 46, 28, 42, 32, 48, 24].map((h, bi) => (
                        <div
                          key={bi}
                          style={{
                            width: 18,
                            height: h,
                            borderRadius: 6,
                            background: bi === 2 || bi === 6 ? '#2338f5' : '#dbe4ff',
                          }}
                        />
                      ))}
                    </div>
                  )}
                  {c.kind === 'layers' && (
                    <div style={{display: 'flex', gap: 10, alignItems: 'center'}}>
                      {['Z+1', 'Z·0', 'Z-1'].map((lbl, li) => (
                        <span
                          key={li}
                          style={{
                            padding: '7px 14px',
                            borderRadius: 999,
                            background: li === 0 ? '#2338f5' : '#eef2ff',
                            color: li === 0 ? '#ffffff' : '#334155',
                            fontFamily: MONO,
                            fontSize: 14,
                            fontWeight: 600,
                          }}
                        >
                          {lbl}
                        </span>
                      ))}
                    </div>
                  )}
                  {c.kind === 'dots' && (
                    <div style={{display: 'flex', gap: 14, alignItems: 'center'}}>
                      {[0, 1, 2, 3].map((di) => (
                        <span
                          key={di}
                          style={{
                            width: di === 1 ? 48 : 18,
                            height: 18,
                            borderRadius: 999,
                            background: di === 1 ? '#2338f5' : '#cbd5e1',
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 1B Center Hook Question: "video ini dibuat / pake apa? / After Effects?" (f26..77) */}
      {f >= 26 && f < 78 && (
        <div
          style={{
            position: 'absolute',
            left: 64,
            right: 64,
            top: 720,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
            opacity: 1 - hookExitU,
            transform: `translate3d(0, ${(-38 * hookExitU).toFixed(2)}px, 0) scale(${(1 - 0.06 * hookExitU).toFixed(4)})`,
            filter: hookExitU > 0.02 ? `blur(${(hookExitU * 12).toFixed(2)}px)` : undefined,
          }}
        >
          {[0, 1, 2].map((lineIdx) => {
            const lineWords = HOOK_WORDS.filter((w) => w.line === lineIdx);
            return (
              <div
                key={lineIdx}
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'center',
                  gap: 22,
                  marginTop: lineIdx === 2 ? 12 : 0,
                }}
              >
                {lineWords.map((w, wi) => {
                  const s = springAnticipate(f, w.frame, {
                    antiFrames: 2,
                    dip: 0.055,
                    damping: 14.5,
                    stiffness: 195,
                    mass: 0.8,
                  });
                  const vis = clamp01((f - w.frame + 1) / 4);
                  const lockU = clamp01((f - w.frame) / 7);
                  const bl = enterBlur(f, w.frame, 13, 7);
                  const y = (1 - s) * 42;

                  const pillBloom = w.highlight
                    ? clamp01((f - w.frame) / 4) *
                      (1 - smoothQuint(unit(f, w.frame + 8, w.frame + 18)) * 0.82)
                    : 0;

                  const wordColor = w.highlight
                    ? mix('#7b8cff', '#2338f5', lockU)
                    : w.serifItalic
                      ? mix('#94a3b8', '#1e293b', lockU)
                      : mix('#94a3b8', '#0b1026', lockU);

                  return (
                    <span
                      key={wi}
                      style={{
                        position: 'relative',
                        display: 'inline-block',
                        padding: w.highlight ? '4px 20px' : '0 2px',
                        borderRadius: 20,
                        background:
                          w.highlight && pillBloom > 0.01
                            ? `rgba(35, 56, 245, ${(pillBloom * 0.18).toFixed(3)})`
                            : undefined,
                        fontFamily: w.serifItalic ? SERIF : SANS,
                        fontStyle: w.serifItalic ? 'italic' : 'normal',
                        fontWeight: w.serifItalic ? 400 : w.highlight ? 800 : 600,
                        fontSize: w.serifItalic ? 110 : w.highlight ? 86 : 80,
                        lineHeight: 1.08,
                        letterSpacing: w.serifItalic ? '-0.015em' : '-0.035em',
                        color: wordColor,
                        opacity: vis,
                        transform: `translate3d(0, ${y.toFixed(2)}px, 0) scale(${(0.86 + 0.14 * s).toFixed(4)})`,
                        filter: bl > 0.2 ? `blur(${bl.toFixed(2)}px)` : undefined,
                      }}
                    >
                      {w.text}
                    </span>
                  );
                })}
              </div>
            );
          })}
        </div>
      )}

      {/* 1C: Giant Payoff Slam "Bukan." (f76..109) -> Compresses & Splits into 3 Dots (-260, 0, +260) (f109..126) */}
      {f >= 76 && (
        <div
          style={{
            position: 'absolute',
            left: 540,
            top: 960,
            width: 0,
            height: 0,
          }}
        >
          {/* Left & Right companion dots splitting smoothly out from center during f112..120 */}
          {splitDotsU > 0.01 &&
            [-260, 260].map((targetX, di) => {
              const dx = interpolate(splitDotsU, [0, 1], [0, targetX], CLAMP);
              return (
                <div
                  key={di}
                  style={{
                    position: 'absolute',
                    left: dx - 28,
                    top: -28,
                    width: 56,
                    height: 56,
                    borderRadius: 999,
                    background: di === 0 ? '#0f172a' : '#2338f5',
                    boxShadow: '0 12px 26px rgba(15, 23, 42, 0.2)',
                    opacity: splitDotsU,
                  }}
                />
              );
            })}

          {/* Center Hero Container: Giant "Bukan." -> Center Cobalt Dot (56x56 at 0,0) */}
          <div
            style={{
              position: 'absolute',
              left: -interpolate(collapseU, [0, 0.55, 1], [310, 140, 28], CLAMP),
              top:
                -interpolate(collapseU, [0, 0.55, 1], [92, 54, 28], CLAMP) +
                (1 - bukanS) * 52 * (1 - collapseU),
              width: interpolate(collapseU, [0, 0.55, 1], [620, 280, 56], CLAMP),
              height: interpolate(collapseU, [0, 0.55, 1], [184, 108, 56], CLAMP),
              borderRadius: 999,
              background:
                collapseU > 0.04
                  ? `rgba(35, 56, 245, ${smoothQuint(unit(f, 109, 115)).toFixed(3)})`
                  : 'transparent',
              boxShadow:
                collapseU > 0.1
                  ? `0 18px 40px rgba(35, 56, 245, ${(collapseU * 0.36).toFixed(3)})`
                  : undefined,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: bukanVis,
              transform: `scale(${((0.82 + 0.18 * bukanS) * (1 - collapseU) + collapseU).toFixed(4)})`,
              filter: bukanBlur > 0.2 ? `blur(${bukanBlur.toFixed(2)}px)` : undefined,
            }}
          >
            {collapseU < 0.72 && (
              <span
                style={{
                  fontFamily: SANS,
                  fontWeight: 800,
                  fontSize: 154,
                  lineHeight: 1,
                  letterSpacing: '-0.045em',
                  color: '#0b1026',
                  whiteSpace: 'nowrap',
                  opacity: 1 - smoothQuint(unit(f, 109, 114)),
                  transform: `scaleX(${(1 - collapseU * 0.45).toFixed(3)})`,
                }}
              >
                Bukan<span style={{color: '#2338f5'}}>.</span>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
