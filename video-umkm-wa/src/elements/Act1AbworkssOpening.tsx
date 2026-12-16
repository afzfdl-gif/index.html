import React from 'react';
import {interpolate} from 'remotion';
import {
  CLAMP,
  EO,
  clamp01,
  enterBlur,
  smoothQuint,
  springAnticipate,
  unit,
} from '../lib/anim';
import {MONO, SANS} from '../lib/fonts';

type Props = {
  f: number;
};

export type ChatPillSpec = {
  id: string;
  text: string;
  time: string;
  enterF: number;
  x: number;
  y: number;
  rot: number;
  suckDelay: number;
  wellX: number;
  wellY: number;
  wellRot: number;
};

export const CHAT_PILLS: ChatPillSpec[] = [
  {
    id: 'menu',
    text: 'Menu?',
    time: '09:41',
    enterF: 60,
    x: 248,
    y: 356,
    rot: -9.5,
    suckDelay: 0,
    wellX: 375,
    wellY: 1055,
    wellRot: -14,
  },
  {
    id: 'harga',
    text: 'Harga berapa?',
    time: '09:41',
    enterF: 72,
    x: 742,
    y: 896,
    rot: 8.0,
    suckDelay: 4,
    wellX: 682,
    wellY: 1086,
    wellRot: 11,
  },
  {
    id: 'lokasi',
    text: 'Lokasi di mana?',
    time: '09:42',
    enterF: 84,
    x: 312,
    y: 1068,
    rot: -6.8,
    suckDelay: 8,
    wellX: 392,
    wellY: 1236,
    wellRot: 9,
  },
  {
    id: 'order',
    text: 'Bisa order?',
    time: '09:42',
    enterF: 96,
    x: 748,
    y: 1262,
    rot: 9.2,
    suckDelay: 12,
    wellX: 678,
    wellY: 1272,
    wellRot: -11,
  },
];

export const getAct1PillFloat = (pill: ChatPillSpec, f: number) => {
  const phase = pill.enterF * 0.13;
  const dx = Math.sin((f - pill.enterF) * 0.085 + phase) * 8;
  const dy = Math.cos((f - pill.enterF) * 0.072 + phase) * 9;
  const drot = Math.sin((f - pill.enterF) * 0.06 + phase) * 1.4;
  return {
    x: pill.x + dx,
    y: pill.y + dy,
    rot: pill.rot + drot,
  };
};

type HeadlineWord = {
  text: string;
  frame: number;
  line: number;
  orange?: boolean;
};

/**
 * Deliberate, highly readable opening word stagger (8-10 frames per word):
 * Completes at f=48 (1.60s) and holds crisp & legible until f=138 (4.60s) = 3.0s full read time!
 */
const HEADLINE_WORDS: HeadlineWord[] = [
  {text: 'UMKM', frame: 4, line: 0},
  {text: 'lu', frame: 12, line: 0},
  {text: 'masih', frame: 20, line: 1},
  {text: 'ngandelin', frame: 29, line: 1},
  {text: 'WA', frame: 39, line: 2, orange: true},
  {text: 'doang?', frame: 48, line: 2},
];

/**
 * ACT 1 (0.0s - 5.0s, frames 0..160) — Style Reference #4 (@ab.workss / Novra):
 * - Pitch-black stage (#000000), thin geometric construction arcs & crosshairs, 12px orange anchor square.
 * - Big bold white typography "UMKM lu masih ngandelin WA doang?" entering word-by-word with spring/overshoot,
 *   word "WA" accented in vivid #FF5500 orange.
 * - Giant diagonal curved orange arrow sweeping from bottom-left to the anchor node + dynamic 3D orange ribbon coil.
 * - 4 messy flying WA chat pills ('Menu?', 'Harga berapa?', 'Lokasi di mana?', 'Bisa order?') orbiting around headline.
 */
export const Act1AbworkssOpening: React.FC<Props> = ({f}) => {
  if (f > 162) return null;

  // Smooth morph exit as Act 2's glowing orange container blooms open (f=138..158)
  const exitU = smoothQuint(unit(f, 138, 158));
  const guidesOp = clamp01(f / 14) * (1 - smoothQuint(unit(f, 128, 148)));

  // Giant diagonal orange arrow sweep (f=8..44) with overshoot settle
  const arrowSweepU = EO(unit(f, 8, 42));
  const arrowSpring = springAnticipate(f, 34, {
    antiFrames: 1,
    dip: 0.04,
    damping: 12.5,
    stiffness: 190,
    mass: 0.85,
  });
  const arrowHeadScale = f < 34 ? clamp01((f - 16) / 14) : 0.92 + 0.08 * arrowSpring;
  const arrowRetractU = smoothQuint(unit(f, 134, 154));

  // Secondary @ab.workss 3D orange ribbon loop coiling around center before forming basket (f=82..152)
  const ribbonInU = EO(unit(f, 82, 126));
  const ribbonOutU = smoothQuint(unit(f, 138, 156));

  // Pointer cursor gliding toward "Bisa order?" (ref-04 00:04.333 signature detail)
  const cursorS = springAnticipate(f, 102, {
    antiFrames: 2,
    dip: 0.05,
    damping: 13.5,
    stiffness: 185,
    mass: 0.85,
  });
  const cursorOp = clamp01((f - 102) / 6) * (1 - smoothQuint(unit(f, 140, 152)));

  const lines = [0, 1, 2].map((ln) => HEADLINE_WORDS.filter((w) => w.line === ln));

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
      }}
    >
      {/* Layer 1: @ab.workss Architectural Hairline Arcs, Orthogonal Axes & Giant Diagonal Orange Arrow */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        fill="none"
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'visible',
        }}
      >
        <defs>
          <linearGradient id="abGiantArrowGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1B0600" stopOpacity="0.88" />
            <stop offset="34%" stopColor="#942700" />
            <stop offset="68%" stopColor="#FF5500" />
            <stop offset="100%" stopColor="#FF5500" />
          </linearGradient>
          <linearGradient id="abRibbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF6A1A" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#E64100" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#4A1200" stopOpacity="0.12" />
          </linearGradient>
        </defs>

        {/* Delicate white construction arcs & horizontal/vertical axis lines (exact ref-04 00:01.000 look) */}
        {guidesOp > 0.005 && (
          <g opacity={guidesOp}>
            {/* Sweeping thin orbital arcs */}
            <path
              d="M -120 820 Q 390 1040 658 1218 T 1040 1940"
              stroke="rgba(255, 255, 255, 0.24)"
              strokeWidth="1.5"
            />
            <path
              d="M 210 1940 Q 430 1390 658 1218 Q 880 1055 1210 1120"
              stroke="rgba(255, 255, 255, 0.22)"
              strokeWidth="1.5"
            />
            <path
              d="M -80 1380 Q 320 1190 658 1218"
              stroke="rgba(255, 255, 255, 0.14)"
              strokeWidth="1.2"
            />

            {/* Orthogonal crosshair axes pinned to (658, 1218) */}
            <line
              x1="-120"
              y1="1218"
              x2="658"
              y2="1218"
              stroke="rgba(255, 255, 255, 0.28)"
              strokeWidth="1.4"
            />
            <line
              x1="658"
              y1="1218"
              x2="658"
              y2="1960"
              stroke="rgba(255, 255, 255, 0.28)"
              strokeWidth="1.4"
            />

            {/* Three subtle orange micro-arrows along upper horizontal editorial line (ref-04 00:01.500) */}
            {[116, 470, 964].map((mx, i) => {
              const mOp = clamp01((f - (6 + i * 5)) / 10);
              return (
                <g
                  key={i}
                  opacity={mOp * 0.9}
                  transform={`translate(${mx}, 442)`}
                  stroke="#FF5500"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="-14" y1="0" x2="10" y2="0" />
                  <polyline points="3,-7 10,0 3,7" />
                </g>
              );
            })}

            {/* Subtle top-left '+' registration mark */}
            <g
              transform="translate(116, 238)"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <line x1="-8" y1="0" x2="8" y2="0" />
              <line x1="0" y1="-8" x2="0" y2="8" />
            </g>
          </g>
        )}

        {/* Secondary 3D Curved Orange Ribbon Loop sweeping cleanly through the lower-mid chat orbit (never behind headline!) */}
        {ribbonInU > 0.005 && ribbonOutU < 0.995 && (
          <g opacity={(1 - ribbonOutU) * 0.88}>
            <path
              d="M 658 1218 C 915 1030, 865 825, 555 848 C 255 870, 235 1235, 540 1335"
              stroke="url(#abRibbonGrad)"
              strokeWidth={interpolate(ribbonOutU, [0, 1], [30, 14], CLAMP)}
              strokeLinecap="round"
              pathLength={1000}
              strokeDasharray="1000"
              strokeDashoffset={(1 - ribbonInU) * 1000}
            />
          </g>
        )}

        {/* GIANT DIAGONAL ORANGE ARROW (@ab.workss Hero Graphic Element — seamless shaft-to-chevron join) */}
        {arrowSweepU > 0.002 && arrowRetractU < 0.998 && (
          <g
            opacity={1 - arrowRetractU}
            transform={`translate(${interpolate(arrowRetractU, [0, 1], [0, -45], CLAMP)}, ${interpolate(
              arrowRetractU,
              [0, 1],
              [0, -140],
              CLAMP,
            )}) scale(${interpolate(arrowRetractU, [0, 1], [1, 0.88], CLAMP)})`}
            style={{transformOrigin: '540px 1200px'}}
          >
            {/* Thick diagonal curved shaft from bottom-left (-150, 1890) tucked cleanly into chevron apex */}
            <path
              d="M -150 1890 Q 255 1646 626 1246"
              stroke="url(#abGiantArrowGrad)"
              strokeWidth="72"
              strokeLinecap="round"
              pathLength={1000}
              strokeDasharray="1000"
              strokeDashoffset={(1 - arrowSweepU) * 1000}
            />

            {/* Giant bold angular chevron arrowhead pinned near anchor node (658, 1218) */}
            {arrowSweepU > 0.25 && (
              <g
                transform={`translate(634, 1238) rotate(-44) scale(${arrowHeadScale.toFixed(4)})`}
                opacity={clamp01((arrowSweepU - 0.25) / 0.32)}
              >
                <path
                  d="M -175 -138 L 16 0 L -175 138"
                  stroke="#FF5500"
                  strokeWidth="68"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                  fill="none"
                />
              </g>
            )}

            {/* Signature @ab.workss solid vivid orange square intersection node (658, 1218) */}
            <rect
              x={658 - 9}
              y={1218 - 9}
              width="18"
              height="18"
              fill="#FF5500"
              opacity={clamp01(f / 12)}
            />
          </g>
        )}
      </svg>

      {/* Layer 2: Word-by-Word Big White Headline ("UMKM lu masih ngandelin WA doang?") */}
      <div
        style={{
          position: 'absolute',
          top: 506,
          left: 84,
          right: 84,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 10,
          opacity: 1 - exitU,
          transform: `translate3d(0, ${(-exitU * 52).toFixed(2)}px, 0) scale(${(1 - exitU * 0.14).toFixed(4)})`,
          transformOrigin: '50% 40%',
          filter: exitU > 0.02 ? `blur(${(exitU * 14).toFixed(2)}px)` : undefined,
        }}
      >
        {lines.map((lineWords, lineIdx) => (
          <div
            key={lineIdx}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'baseline',
              columnGap: 22,
            }}
          >
            {lineWords.map((w) => {
              const s = springAnticipate(f, w.frame, {
                antiFrames: 2,
                dip: 0.06,
                damping: 13.0,
                stiffness: 185,
                mass: 0.84,
              });
              const vis = clamp01((f - w.frame + 1) / 5);
              const bl = enterBlur(f, w.frame, 13, 8);
              const yOff = (1 - s) * 42;
              const sc = 0.86 + 0.14 * s;

              return (
                <span
                  key={w.text}
                  style={{
                    display: 'inline-block',
                    fontFamily: SANS,
                    fontWeight: 800,
                    fontSize: 84,
                    lineHeight: 1.12,
                    letterSpacing: '-0.036em',
                    color: w.orange ? '#FF5500' : '#FFFFFF',
                    textShadow: w.orange
                      ? '0 0 38px rgba(255, 85, 0, 0.52)'
                      : '0 8px 28px rgba(0, 0, 0, 0.65)',
                    opacity: vis,
                    transform: `translate3d(0, ${yOff.toFixed(2)}px, 0) scale(${sc.toFixed(4)})`,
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

      {/* Layer 3: 4 Messy Flying WA Chat Pills before Suction Handoff at f=145 */}
      {f < 145 &&
        CHAT_PILLS.map((pill) => {
          if (f < pill.enterF) return null;
          const s = springAnticipate(f, pill.enterF, {
            antiFrames: 2,
            dip: 0.07,
            damping: 12.2,
            stiffness: 195,
            mass: 0.8,
          });
          const vis = clamp01((f - pill.enterF + 1) / 4);
          const bl = enterBlur(f, pill.enterF, 11, 7);
          const pos = getAct1PillFloat(pill, f);
          const sc = 0.78 + 0.22 * s;
          const yPop = (1 - s) * 36;

          return (
            <div
              key={pill.id}
              style={{
                position: 'absolute',
                left: pos.x,
                top: pos.y,
                opacity: vis,
                transform: `translate(-50%, -50%) translate3d(0, ${yPop.toFixed(2)}px, 0) rotate(${pos.rot.toFixed(
                  2,
                )}deg) scale(${sc.toFixed(4)})`,
                filter: bl > 0.2 ? `blur(${bl.toFixed(2)}px)` : undefined,
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '15px 28px',
                  borderRadius: 999,
                  background: 'linear-gradient(180deg, #2A2A2F 0%, #151518 100%)',
                  border: '1.5px solid rgba(255, 255, 255, 0.22)',
                  boxShadow:
                    '0 18px 40px rgba(0, 0, 0, 0.75), inset 0 1px 0 rgba(255, 255, 255, 0.18)',
                  whiteSpace: 'nowrap',
                }}
              >
                {/* Unread incoming chat indicator dot */}
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    background: '#FF5500',
                    boxShadow: '0 0 12px rgba(255, 85, 0, 0.85)',
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontFamily: SANS,
                    fontWeight: 700,
                    fontSize: 33,
                    letterSpacing: '-0.02em',
                    color: '#FFFFFF',
                  }}
                >
                  {pill.text}
                </span>
                <span
                  style={{
                    fontFamily: MONO,
                    fontWeight: 500,
                    fontSize: 18,
                    color: 'rgba(255, 255, 255, 0.45)',
                    marginLeft: 2,
                  }}
                >
                  {pill.time}
                </span>
              </div>
            </div>
          );
        })}

      {/* Iconic @ab.workss crisp white hand cursor near bottom-right chat pill (f=102..152) */}
      {cursorOp > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: 876,
            top: 1326,
            opacity: cursorOp,
            transform: `translate(-50%, -50%) translate3d(${((1 - cursorS) * 44).toFixed(2)}px, ${(
              (1 - cursorS) *
              48
            ).toFixed(2)}px, 0) rotate(-14deg) scale(${(0.8 + 0.2 * cursorS).toFixed(4)})`,
            filter: 'drop-shadow(0 10px 22px rgba(0,0,0,0.75))',
          }}
        >
          <svg width="54" height="58" viewBox="0 0 28 30" fill="none">
            <path
              d="M9.5 2.5C9.5 1.4 10.4 0.5 11.5 0.5C12.6 0.5 13.5 1.4 13.5 2.5V11.2C14.1 10.8 14.9 10.8 15.6 11.1C16.4 10.6 17.5 10.7 18.2 11.4C19.1 11.1 20.2 11.5 20.6 12.4L22.3 16.5C23.5 19.3 22.1 23.6 19.2 25.4C16.4 27.1 12.1 26.9 9.5 24.4L4.2 19.1C3.4 18.3 3.4 17.0 4.2 16.2C5.0 15.4 6.3 15.4 7.1 16.2L9.5 18.6V2.5Z"
              fill="#FFFFFF"
              stroke="#111114"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      )}
    </div>
  );
};
