import React from 'react';
import {interpolate} from 'remotion';
import {
  CLAMP,
  EIO,
  EO,
  clamp01,
  enterBlur,
  mix,
  smoothQuint,
  springAnticipate,
  unit,
} from '../lib/anim';
import {MONO, SANS} from '../lib/fonts';
import {CHAT_PILLS, getAct1PillFloat} from './Act1AbworkssOpening';

type Props = {
  f: number;
};

const TOP_LIST_WORDS = [
  {text: 'Menu,', frame: 152},
  {text: 'harga,', frame: 157},
  {text: 'lokasi,', frame: 162},
  {text: 'order.', frame: 167},
];

const PUNCH_WORDS = [
  {text: 'Semua', frame: 173, accent: false},
  {text: 'berantakan', frame: 178, accent: true},
  {text: 'di', frame: 183, accent: false},
  {text: 'chat.', frame: 187, accent: false},
];

/**
 * ACT 2 (5.0s - 8.0s, frames 138..248) — Glowing Orange Container Suction & Morph to Ref #8:
 * - Sculpted 3D perspective top-down orange container/basket (@ab.workss / Novra basket from ref-04 00:05.000)
 *   with perspective perforated vent walls and luminous white-orange core glow.
 * - Seamlessly picks up all 4 flying chat pills at f=145 with 0.00px jump and sucks them into the glowing inner well.
 * - Renders exact script: "Menu, harga, lokasi, order. Semua berantakan di chat."
 * - At f=216..248: Container morphs + shrinks + blurs + shifts warm-orange glow into Addx royal-indigo glow,
 *   landing directly onto Act 3's dark UI grid Card #1 (zero hard cut!).
 */
export const Act2OrangeBasketMorph: React.FC<Props> = ({f}) => {
  if (f < 138 || f > 248) return null;

  // Basket bloom open from coiled orange ribbon (f=138..158) with spring overshoot
  const basketInS = springAnticipate(f, 138, {
    antiFrames: 1,
    dip: 0.04,
    damping: 13.0,
    stiffness: 175,
    mass: 0.88,
  });
  const basketVis = clamp01((f - 138) / 10);
  const openBlur = enterBlur(f, 138, 16, 10);

  // Inner luminous core builds up as pills get sucked in, then cools smoothly into deep indigo during morph
  const suctionGlowU = smoothQuint(unit(f, 152, 182));
  const coreSurgeU = smoothQuint(unit(f, 204, 220)) * (1 - smoothQuint(unit(f, 220, 236)));

  // Morph / Shrink / Blur transition into Act 3's Addx Dark UI Card #1 at (312, 845) (f=216..244)
  const morphU = EIO(unit(f, 216, 242));
  const fadeToAct3 = smoothQuint(unit(f, 226, 243));

  const basketX = interpolate(morphU, [0, 1], [540, 312], CLAMP);
  const basketY = interpolate(morphU, [0, 1], [968, 845], CLAMP);
  const basketScaleX = (0.72 + 0.28 * basketInS) * interpolate(morphU, [0, 1], [1.0, 0.46], CLAMP);
  const basketScaleY = (0.72 + 0.28 * basketInS) * interpolate(morphU, [0, 1], [1.0, 0.22], CLAMP);
  const morphBlur = openBlur + interpolate(morphU, [0, 0.55, 1], [0, 14, 18], CLAMP);

  // Hue morph from @ab.workss blazing orange (#FF5500) -> Addx deep electric royal-indigo (#192C78)
  const rimMainColor = mix('#FF5500', '#1E369E', morphU);
  const rimDarkColor = mix('#B83200', '#0D174A', morphU);
  const wallColor = mix('#E84700', '#13216B', morphU);
  const slotColor = mix('#1F0700', '#060B24', morphU);

  const textExitU = smoothQuint(unit(f, 212, 225));

  // Generate perspective vent slots matching ref-04 top/bottom/side walls
  const topBottomCols = [-250, -195, -140, -85, -30, 30, 85, 140, 195, 250];
  const sideRows = [-390, -325, -260, -195, -130, -65, 0, 65, 130, 195, 260, 325, 390];

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity: basketVis * (1 - fadeToAct3),
        pointerEvents: 'none',
      }}
    >
      {/* 3D Perspective Glowing Orange Basket / Container */}
      <div
        style={{
          position: 'absolute',
          left: basketX,
          top: basketY,
          width: 884,
          height: 1260,
          transform: `translate(-50%, -50%) scale(${basketScaleX.toFixed(4)}, ${basketScaleY.toFixed(4)})`,
          filter: morphBlur > 0.25 ? `blur(${morphBlur.toFixed(2)}px)` : undefined,
        }}
      >
        {/* Outer atmospheric bloom around the glowing container */}
        <div
          style={{
            position: 'absolute',
            inset: -110,
            borderRadius: 120,
            background: `radial-gradient(circle at 50% 54%, ${
              morphU < 0.45 ? 'rgba(255, 94, 14, 0.34)' : 'rgba(56, 102, 255, 0.42)'
            } 0%, rgba(0, 0, 0, 0) 70%)`,
          }}
        />

        <svg
          width="884"
          height="1260"
          viewBox="-442 -630 884 1260"
          fill="none"
          style={{
            position: 'absolute',
            inset: 0,
            overflow: 'visible',
          }}
        >
          <defs>
            <radialGradient id="wellCoreGlow" cx="50%" cy="62%" r="62%">
              <stop
                offset="0%"
                stopColor={mix('#FFF4E4', '#2642B8', morphU)}
                stopOpacity={0.82 * (1 - morphU * 0.45)}
              />
              <stop
                offset="42%"
                stopColor={mix('#FF8C38', '#15256E', morphU)}
                stopOpacity={0.92}
              />
              <stop offset="82%" stopColor={mix('#E04200', '#0E1742', morphU)} />
              <stop offset="100%" stopColor={mix('#9E2600', '#090F2B', morphU)} />
            </radialGradient>
          </defs>

          {/* Outer Thick Sculpted Rim */}
          <rect
            x="-430"
            y="-616"
            width="860"
            height="1232"
            rx="68"
            fill={rimDarkColor}
          />
          <rect
            x="-418"
            y="-604"
            width="836"
            height="1208"
            rx="58"
            fill={rimMainColor}
            stroke={mix('#FF944D', '#5B82FF', morphU)}
            strokeWidth="4"
          />

          {/* 4 Perspective Sloping Inner Basket Walls */}
          {/* Top Wall */}
          <polygon points="-396,-580 396,-580 306,-446 -306,-446" fill={wallColor} />
          {/* Bottom Wall */}
          <polygon points="-306,446 306,446 396,580 -396,580" fill={wallColor} />
          {/* Left Wall */}
          <polygon points="-396,-580 -306,-446 -306,446 -396,580" fill={rimDarkColor} />
          {/* Right Wall */}
          <polygon points="396,-580 396,580 306,446 306,-446" fill={rimDarkColor} />

          {/* Perspective Corner Crease Ribs */}
          <g stroke={mix('#992400', '#0B154A', morphU)} strokeWidth="4">
            <line x1="-396" y1="-580" x2="-306" y2="-446" />
            <line x1="396" y1="-580" x2="306" y2="-446" />
            <line x1="-396" y1="580" x2="-306" y2="446" />
            <line x1="396" y1="580" x2="306" y2="446" />
          </g>

          {/* Perforated Vent Slots on Top & Bottom Perspective Walls (fade smoothly during morph) */}
          {morphU < 0.85 && (
            <g opacity={1 - morphU * 1.15} fill={slotColor}>
              {topBottomCols.map((cx, idx) => (
                <React.Fragment key={idx}>
                  {/* Top wall 2 rows of perspective slots */}
                  <rect x={cx - 16} y={-552} width="32" height="22" rx="5" />
                  <rect x={cx * 0.84 - 14} y={-502} width="28" height="22" rx="5" />
                  {/* Bottom wall 2 rows of perspective slots */}
                  <rect x={cx * 0.84 - 14} y={480} width="28" height="22" rx="5" />
                  <rect x={cx - 16} y={530} width="32" height="22" rx="5" />
                </React.Fragment>
              ))}

              {/* Left & Right wall perspective slots */}
              {sideRows.map((ry, idx) => (
                <React.Fragment key={idx}>
                  <rect x={-378} y={ry - 14} width="20" height="28" rx="5" />
                  <rect x={-342} y={ry * 0.9 - 12} width="18" height="24" rx="4" />
                  <rect x={358} y={ry - 14} width="20" height="28" rx="5" />
                  <rect x={324} y={ry * 0.9 - 12} width="18" height="24" rx="4" />
                </React.Fragment>
              ))}
            </g>
          )}

          {/* Inner Luminous Well Floor */}
          <rect
            x="-310"
            y="-450"
            width="620"
            height="900"
            rx="34"
            fill="url(#wellCoreGlow)"
            stroke={mix('#FFB07A', '#6B8EFF', morphU)}
            strokeWidth="3"
          />

          {/* Warm dark contrast header scrim at top of inner well so white headline has >12:1 contrast */}
          <rect
            x="-307"
            y="-447"
            width="614"
            height="430"
            rx="32"
            fill="url(#headerScrimGrad)"
            opacity={0.58 * (1 - morphU)}
          />
          <defs>
            <linearGradient id="headerScrimGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1C0500" stopOpacity="0.88" />
              <stop offset="68%" stopColor="#3B0D00" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#7A1E00" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Intense White-Hot Suction Bloom inside Lower Inner Well (fades cleanly before Addx dark handoff) */}
          {morphU < 0.72 && (
            <ellipse
              cx="0"
              cy={interpolate(coreSurgeU, [0, 1], [155, 80], CLAMP)}
              rx={interpolate(coreSurgeU, [0, 1], [235, 275], CLAMP)}
              ry={interpolate(coreSurgeU, [0, 1], [190, 310], CLAMP)}
              fill="#FFFFFF"
              opacity={(0.22 + 0.34 * suctionGlowU + 0.32 * coreSurgeU) * (1 - morphU * 1.38)}
              style={{filter: 'blur(26px)'}}
            />
          )}
        </svg>
      </div>

      {/* Continuous Suction of All 4 Flying Chat Pills from Exact Act 1 Coordinates into Glowing Well */}
      {f >= 145 &&
        morphU < 0.78 &&
        CHAT_PILLS.map((pill) => {
          const startPos = getAct1PillFloat(pill, 145);
          const sStart = 145 + pill.suckDelay;
          const uSuck = EO(unit(f, sStart, sStart + 18));

          // Vortex arc curve pulling each pill over the orange rim and tumbling into the glowing core
          const arcLift = Math.sin(uSuck * Math.PI) * -68;
          const curX = interpolate(uSuck, [0, 1], [startPos.x, pill.wellX], CLAMP);
          const curY = interpolate(uSuck, [0, 1], [startPos.y, pill.wellY], CLAMP) + arcLift;
          const curRot = interpolate(uSuck, [0, 1], [startPos.rot, pill.wellRot], CLAMP);

          // Settle bounce when hitting the luminous well floor
          const landS =
            f >= sStart + 14
              ? springAnticipate(f, sStart + 14, {
                  antiFrames: 1,
                  dip: 0.06,
                  damping: 11,
                  stiffness: 210,
                  mass: 0.75,
                })
              : 1;
          const baseScale = interpolate(uSuck, [0, 1], [1.0, 0.76], CLAMP) * (0.9 + 0.1 * landS);
          const motionBlur = Math.sin(uSuck * Math.PI) * 7 + morphU * 14;
          const pillFade = 1 - smoothQuint(unit(f, 212, 228));

          // As pills submerge in the glowing core, they pick up warm luminous orange-glass tint (ref-04 00:05.667)
          const submergeU = smoothQuint(unit(f, sStart + 10, sStart + 22));

          return (
            <div
              key={pill.id}
              style={{
                position: 'absolute',
                left: curX,
                top: curY,
                opacity: pillFade,
                transform: `translate(-50%, -50%) rotate(${curRot.toFixed(2)}deg) scale(${baseScale.toFixed(4)})`,
                filter: motionBlur > 0.25 ? `blur(${motionBlur.toFixed(2)}px)` : undefined,
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '14px 26px',
                  borderRadius: 999,
                  background:
                    submergeU > 0.5
                      ? 'linear-gradient(180deg, rgba(255, 138, 66, 0.88) 0%, rgba(224, 72, 8, 0.84) 100%)'
                      : 'linear-gradient(180deg, #2A2A2F 0%, #151518 100%)',
                  border: `1.5px solid ${
                    submergeU > 0.5 ? 'rgba(255, 238, 220, 0.72)' : 'rgba(255, 255, 255, 0.24)'
                  }`,
                  boxShadow:
                    submergeU > 0.5
                      ? '0 10px 28px rgba(180, 42, 0, 0.45), 0 0 22px rgba(255, 220, 180, 0.42)'
                      : '0 16px 36px rgba(0, 0, 0, 0.7)',
                  whiteSpace: 'nowrap',
                }}
              >
                <span
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: '50%',
                    background: submergeU > 0.5 ? '#FFF7ED' : '#FF5500',
                  }}
                />
                <span
                  style={{
                    fontFamily: SANS,
                    fontWeight: 700,
                    fontSize: 32,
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
                    fontSize: 17,
                    color: 'rgba(255, 255, 255, 0.68)',
                  }}
                >
                  {pill.time}
                </span>
              </div>
            </div>
          );
        })}

      {/* Exact Act 2 Copy Inside Upper Inner Well:
          "Menu, harga, lokasi, order. Semua berantakan di chat." */}
      {textExitU < 0.995 && (
        <div
          style={{
            position: 'absolute',
            top: 575,
            left: 246,
            right: 246,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: 16,
            opacity: 1 - textExitU,
            transform: `translate3d(0, ${(-textExitU * 34).toFixed(2)}px, 0) scale(${(
              1 -
              textExitU * 0.12
            ).toFixed(4)})`,
            filter: textExitU > 0.02 ? `blur(${(textExitU * 14).toFixed(2)}px)` : undefined,
          }}
        >
          {/* Line A: "Menu, harga, lokasi, order." */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              columnGap: 11,
              rowGap: 4,
            }}
          >
            {TOP_LIST_WORDS.map((w) => {
              const s = springAnticipate(f, w.frame, {
                antiFrames: 1,
                dip: 0.05,
                damping: 13.5,
                stiffness: 195,
                mass: 0.8,
              });
              const vis = clamp01((f - w.frame + 1) / 4);
              const bl = enterBlur(f, w.frame, 9, 6);
              return (
                <span
                  key={w.text}
                  style={{
                    display: 'inline-block',
                    fontFamily: SANS,
                    fontWeight: 600,
                    fontSize: 35,
                    lineHeight: 1.25,
                    letterSpacing: '-0.015em',
                    color: '#FFF3E6',
                    textShadow: '0 3px 16px rgba(45, 8, 0, 0.65)',
                    opacity: vis,
                    transform: `translate3d(0, ${((1 - s) * 24).toFixed(2)}px, 0) scale(${(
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

          {/* Line B: "Semua berantakan di chat." */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              columnGap: 15,
              rowGap: 6,
            }}
          >
            {PUNCH_WORDS.map((w) => {
              const s = springAnticipate(f, w.frame, {
                antiFrames: 2,
                dip: 0.06,
                damping: 12.8,
                stiffness: 195,
                mass: 0.82,
              });
              const vis = clamp01((f - w.frame + 1) / 4);
              const bl = enterBlur(f, w.frame, 11, 7);
              return (
                <span
                  key={w.text}
                  style={{
                    display: 'inline-block',
                    fontFamily: SANS,
                    fontWeight: 800,
                    fontSize: 58,
                    lineHeight: 1.12,
                    letterSpacing: '-0.032em',
                    color: w.accent ? '#FFE082' : '#FFFFFF',
                    textShadow: '0 6px 24px rgba(40, 6, 0, 0.72)',
                    opacity: vis,
                    transform: `translate3d(0, ${((1 - s) * 32).toFixed(2)}px, 0) scale(${(
                      0.86 +
                      0.14 * s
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
