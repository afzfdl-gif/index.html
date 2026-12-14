import React from 'react';
import {interpolate} from 'remotion';
import {
  CLAMP,
  EIO,
  EO,
  clamp01,
  mix,
  smoothQuint,
  springAnticipate,
  unit,
} from '../lib/anim';
import {MONO, SANS} from '../lib/fonts';

type Props = {
  f: number;
};

const QUERY_TEXT = 'Video ini dibuat dengan AI, bro.';

/**
 * ACT 2 (4.0s - 10.0s, frames 118..306):
 * Exact approved script:
 *   "Video ini dibuat dengan AI, bro."
 * - Starts from the EXACT 3 collapsed dots at (-260, 0, +260) around (540, 960) from Act 1
 * - Center dot expands into Calbby-style floating Search Bar; side dots become nav orbs (←, ⌘K)
 * - 5 discrete UI actions (1 organic stock SFX each):
 *    1. f146: 3D pointer clicks Search Bar (squash + cobalt focus ring)
 *    2. f150..178 (SFX @ f162): Types "Video ini dibuat dengan AI, bro." right inside the Search Bar
 *    3. f186..204: Calbby/illdari Search Bar morphs in 3D directly into the Fictional AI Studio Canvas,
 *       elevating "Video ini dibuat dengan AI, bro." into the large high-contrast hero display
 *    4. f212: Pointer snaps the AI motion toggle ON (live cubic-bezier spline + traveling keyframe)
 *    5. f252: Pointer triggers circular 3D ripple portal (illdari Shazam-style pulsing rings)
 * - f284..306: illdari zoom-through portal transition while the 3 geometric seed cards detach
 *              and morph into Act 3's 3D shapes at (-220, -110), (+215, -185), (+175, +210).
 */
export const IlldariFictionalUI: React.FC<Props> = ({f}) => {
  if (f < 118 || f > 307) return null;

  const enterFade = smoothQuint(unit(f, 118, 125));
  const handoff3D = smoothQuint(unit(f, 286, 305));
  const exitFade = 1 - smoothQuint(unit(f, 298, 306));

  // Dot -> Calbby Search Bar expansion (f119..136)
  const barExpandS = springAnticipate(f, 119, {
    antiFrames: 1,
    dip: 0.03,
    damping: 14.5,
    stiffness: 175,
    mass: 0.86,
  });
  const barExpandU = clamp01(barExpandS);

  // UI Action 1: Search Bar click squash @ f146
  const click1Phase = unit(f, 145, 153);
  const click1Squash = f >= 145 && f <= 154 ? Math.sin(click1Phase * Math.PI) : 0;
  const focusedU = smoothQuint(unit(f, 146, 152));

  // UI Action 2: Typing "Video ini dibuat dengan AI, bro." (f150..178)
  const typedCount = Math.floor(
    interpolate(f, [150, 177], [0, QUERY_TEXT.length], CLAMP),
  );
  const typedStr = QUERY_TEXT.slice(0, typedCount);

  // UI Action 3: Calbby Search Bar -> Full Spatial AI Canvas morph (f186..204)
  const canvasMorphU = smoothQuint(unit(f, 186, 204));

  // UI Action 4: Motion spline toggle snap @ f212
  const toggleS = springAnticipate(f, 212, {
    antiFrames: 1,
    dip: 0.05,
    damping: 13,
    stiffness: 210,
    mass: 0.76,
  });
  const toggleU = clamp01(toggleS);

  // Subtle depth-of-field rack focus on upper header when camera traverses down to Portal (f228..248)
  const upperDefocusPx = interpolate(f, [228, 248], [0, 2.2], CLAMP);

  // UI Action 5: Portal Ripple node click @ f252
  const click5Phase = unit(f, 251, 260);
  const click5Squash = f >= 251 && f <= 260 ? Math.sin(click5Phase * Math.PI) : 0;
  const portalActiveU = smoothQuint(unit(f, 252, 260));

  // Gradual cosmos darkening around pulsing ripple rings (f256..294 = 38 frames = zero hard cut!)
  const cosmosDarkenU = smoothQuint(unit(f, 256, 294));

  // Container geometry morphing continuously: Dot (56x56) -> SearchBar (876x116) -> Canvas (908x1060)
  const searchW = interpolate(barExpandU, [0, 1], [56, 876], CLAMP);
  const searchH = interpolate(barExpandU, [0, 1], [56, 116], CLAMP);
  const cardW = interpolate(canvasMorphU, [0, 1], [searchW, 908], CLAMP);
  const cardH = interpolate(canvasMorphU, [0, 1], [searchH, 1060], CLAMP);
  const cardRadius = interpolate(
    canvasMorphU,
    [0, 1],
    [interpolate(barExpandU, [0, 1], [28, 58], CLAMP), 44],
    CLAMP,
  );

  const cardCenterY = interpolate(canvasMorphU, [0, 1], [960, 968], CLAMP);

  // Side dots morphing into Calbby browser/UI pills (← and ⌘K)
  const leftPillX = interpolate(barExpandU, [0, 1], [540 - 260, 540 - 388], CLAMP);
  const leftPillY = interpolate(
    canvasMorphU,
    [0, 1],
    [interpolate(barExpandU, [0, 1], [960, 844], CLAMP), 386],
    CLAMP,
  );
  const rightPillX = interpolate(barExpandU, [0, 1], [540 + 260, 540 + 368], CLAMP);
  const rightPillY = leftPillY;

  // 3D Tactile Pointer trajectory across all UI actions (f130..278)
  const pointerPos = (() => {
    if (f < 130 || f > 278) return null;
    const op = clamp01((f - 130) / 7) * (1 - clamp01((f - 270) / 8));
    let px = 760;
    let py = 1230;
    if (f < 146) {
      const u = EIO(unit(f, 130, 145));
      px = interpolate(u, [0, 1], [790, 440]);
      py = interpolate(u, [0, 1], [1220, 976]);
    } else if (f < 186) {
      const u = EIO(unit(f, 146, 184));
      px = interpolate(u, [0, 1], [440, 775]);
      py = interpolate(u, [0, 1], [976, 1025]);
    } else if (f < 212) {
      const u = EIO(unit(f, 186, 211));
      px = interpolate(u, [0, 1], [775, 872]);
      py = interpolate(u, [0, 1], [1025, 646]);
    } else if (f < 252) {
      const u = EIO(unit(f, 215, 250));
      px = interpolate(u, [0, 1], [872, 562]);
      py = interpolate(u, [0, 1], [646, 1244]);
    } else {
      const u = EO(unit(f, 254, 278));
      px = interpolate(u, [0, 1], [562, 730]);
      py = interpolate(u, [0, 1], [1244, 1420]);
    }

    const clickDip =
      (f >= 145 && f <= 151 ? Math.sin(unit(f, 145, 151) * Math.PI) : 0) +
      (f >= 211 && f <= 217 ? Math.sin(unit(f, 211, 217) * Math.PI) : 0) +
      (f >= 251 && f <= 257 ? Math.sin(unit(f, 251, 257) * Math.PI) : 0);

    return {x: px, y: py, op, scale: 1 - 0.2 * clickDip};
  })();

  // 3 Pure Geometric Seed Cards inside Canvas -> Detach & Morph into Act 3's 3D Shapes at f284..305!
  const spatialCards = [
    {
      id: '01',
      accent: '#06b6d4',
      softBg: '#ecfeff',
      canvasOffsetX: -278,
      canvasOffsetY: 8,
      target3DX: -220,
      target3DY: -110,
    },
    {
      id: '02',
      accent: '#8b5cf6',
      softBg: '#f5f3ff',
      canvasOffsetX: 0,
      canvasOffsetY: 8,
      target3DX: 215,
      target3DY: -185,
    },
    {
      id: '03',
      accent: '#10b981',
      softBg: '#ecfdf5',
      canvasOffsetX: 278,
      canvasOffsetY: 8,
      target3DX: 175,
      target3DY: 210,
    },
  ];

  const stageTop = mix(mix('#f8f9ff', '#eef2fb', barExpandU), '#080614', cosmosDarkenU);
  const stageBot = mix(mix('#dbe4ff', '#d6e2ff', barExpandU), '#130d2e', cosmosDarkenU);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity: enterFade * exitFade,
        pointerEvents: 'none',
      }}
    >
      {/* Continuous Ambient Canvas Stage */}
      <div
        style={{
          position: 'absolute',
          inset: -380,
          background: `linear-gradient(180deg, ${stageTop} 0%, ${stageBot} 100%)`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.35 * barExpandU * (1 - cosmosDarkenU),
            backgroundImage:
              'linear-gradient(to right, rgba(37, 99, 235, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(37, 99, 235, 0.08) 1px, transparent 1px)',
            backgroundSize: '90px 90px',
          }}
        />
      </div>

      {/* Concentric Ripple Waves expanding across world when Portal is triggered @ f252 */}
      {f >= 252 && (
        <div
          style={{
            position: 'absolute',
            left: 540,
            top: interpolate(handoff3D, [0, 1], [1234, 960], CLAMP),
            width: 0,
            height: 0,
          }}
        >
          {[0, 1, 2, 3].map((ri) => {
            const rStart = 252 + ri * 7;
            const ru = unit(f, rStart, rStart + 36);
            if (ru <= 0) return null;
            const rad = interpolate(EO(ru), [0, 1], [66, 1320]);
            const rop = Math.sin(ru * Math.PI) * 0.62 * (1 - handoff3D * 0.45);
            return (
              <div
                key={ri}
                style={{
                  position: 'absolute',
                  left: -rad,
                  top: -rad,
                  width: rad * 2,
                  height: rad * 2,
                  borderRadius: '50%',
                  border: `${(3.2 - ri * 0.5).toFixed(1)}px solid rgba(99, 132, 255, ${rop.toFixed(3)})`,
                  background:
                    ri === 0
                      ? `radial-gradient(circle, rgba(88, 66, 224, ${(rop * 0.45).toFixed(3)}) 0%, rgba(16, 14, 44, 0) 70%)`
                      : undefined,
                }}
              />
            );
          })}
        </div>
      )}

      {/* Left & Right Floating Calbby Nav Orbs */}
      {handoff3D < 0.92 && (
        <>
          <div
            style={{
              position: 'absolute',
              left: leftPillX - 30,
              top: leftPillY - 30,
              width: 60,
              height: 60,
              borderRadius: 999,
              background: mix('#0f172a', '#ffffff', barExpandU),
              border: '1.5px solid rgba(37, 99, 235, 0.16)',
              boxShadow: '0 14px 30px rgba(15, 23, 42, 0.09)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: 1 - cosmosDarkenU,
            }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              style={{opacity: barExpandU}}
            >
              <path
                d="M15 6L9 12L15 18"
                stroke="#0f172a"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div
            style={{
              position: 'absolute',
              left: rightPillX - interpolate(barExpandU, [0, 1], [28, 52], CLAMP),
              top: rightPillY - 30,
              width: interpolate(barExpandU, [0, 1], [56, 104], CLAMP),
              height: 60,
              borderRadius: 999,
              background: mix('#2338f5', '#ffffff', barExpandU),
              border: '1.5px solid rgba(37, 99, 235, 0.16)',
              boxShadow: '0 14px 30px rgba(15, 23, 42, 0.09)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: MONO,
              fontWeight: 600,
              fontSize: 18,
              color: '#2338f5',
              opacity: 1 - cosmosDarkenU,
            }}
          >
            <span style={{opacity: barExpandU}}>⌘K</span>
          </div>
        </>
      )}

      {/* Main Morphing Calbby Search-Bar -> Fictional AI Studio Canvas */}
      <div
        style={{
          position: 'absolute',
          left: 540 - cardW / 2,
          top: cardCenterY - cardH / 2,
          width: cardW,
          height: cardH,
          borderRadius: cardRadius,
          background:
            barExpandU < 0.25
              ? mix('#2338f5', '#ffffff', barExpandU * 4)
              : `rgba(255, 255, 255, ${(0.96 * (1 - cosmosDarkenU * 0.88)).toFixed(3)})`,
          border: `2px solid rgba(59, 91, 255, ${(0.18 + 0.28 * focusedU) * (1 - handoff3D)})`,
          boxShadow:
            focusedU > 0.05 && cosmosDarkenU < 0.8
              ? `0 36px 90px rgba(20, 35, 110, ${(0.16 * (1 - cosmosDarkenU)).toFixed(3)}), 0 0 0 ${(6 * focusedU * (1 - canvasMorphU * 0.5)).toFixed(1)}px rgba(37, 99, 235, ${(0.16 * (1 - cosmosDarkenU)).toFixed(3)})`
              : '0 24px 60px rgba(15, 23, 42, 0.12)',
          transform: `scaleX(${(1 + 0.018 * click1Squash).toFixed(4)}) scaleY(${(1 - 0.055 * click1Squash).toFixed(4)})`,
          overflow: 'hidden',
          opacity: 1 - handoff3D * 0.95,
        }}
      >
        {/* Top Search Bar Row: types "Video ini dibuat dengan AI, bro." */}
        {barExpandU > 0.35 && (
          <div
            style={{
              height: 114,
              padding: '0 34px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom:
                canvasMorphU > 0.1
                  ? `1.5px solid rgba(226, 232, 240, ${canvasMorphU.toFixed(3)})`
                  : 'none',
              opacity: clamp01((barExpandU - 0.35) / 0.45) * (1 - cosmosDarkenU * 0.9),
              filter: upperDefocusPx > 0.2 ? `blur(${upperDefocusPx.toFixed(2)}px)` : undefined,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 18, flex: 1}}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <circle
                  cx="11"
                  cy="11"
                  r="7"
                  stroke={focusedU > 0.5 ? '#2338f5' : '#64748b'}
                  strokeWidth="2.4"
                />
                <path
                  d="M16.5 16.5L21 21"
                  stroke={focusedU > 0.5 ? '#2338f5' : '#64748b'}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>

              {f < 149 ? (
                <span
                  style={{
                    fontFamily: SANS,
                    fontWeight: 500,
                    fontSize: 27,
                    color: '#94a3b8',
                    opacity: 1 - focusedU * 0.85,
                  }}
                >
                  search...
                </span>
              ) : (
                <div style={{display: 'flex', alignItems: 'center'}}>
                  <span
                    style={{
                      fontFamily: SANS,
                      fontWeight: 700,
                      fontSize: 29,
                      color: '#0f172a',
                      letterSpacing: '-0.015em',
                      wordSpacing: '0.06em',
                    }}
                  >
                    {typedStr}
                  </span>
                  <span
                    style={{
                      display: 'inline-block',
                      width: 3,
                      height: 32,
                      marginLeft: 5,
                      borderRadius: 2,
                      background: '#2338f5',
                      opacity: Math.floor(f / 5) % 2 === 0 ? 1 : 0.2,
                    }}
                  />
                </div>
              )}
            </div>

            <div
              style={{
                padding: '9px 18px',
                borderRadius: 999,
                background: focusedU > 0.5 ? '#eef2ff' : '#f1f5f9',
                color: focusedU > 0.5 ? '#2338f5' : '#64748b',
                fontFamily: MONO,
                fontWeight: 600,
                fontSize: 16,
                letterSpacing: '0.06em',
              }}
            >
              AI · UI
            </div>
          </div>
        )}

        {/* Unfolded Fictional AI Studio Modules (f188..296) */}
        {canvasMorphU > 0.12 && (
          <div
            style={{
              padding: '28px 36px 36px',
              display: 'flex',
              flexDirection: 'column',
              gap: 26,
              opacity: clamp01((canvasMorphU - 0.12) / 0.55),
            }}
          >
            {/* Module A: Large Hero Statement "Video ini dibuat dengan AI, bro." + Interactive Toggle (@ f212) */}
            <div
              style={{
                padding: '26px 30px',
                borderRadius: 28,
                background: mix('#f8fafc', '#eef4ff', toggleU),
                border: `1.5px solid ${mix('#e2e8f0', '#93b4ff', toggleU)}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 18,
                opacity: 1 - cosmosDarkenU * 0.88,
                filter: upperDefocusPx > 0.2 ? `blur(${upperDefocusPx.toFixed(2)}px)` : undefined,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 20,
                }}
              >
                <div
                  style={{
                    fontFamily: SANS,
                    fontWeight: 800,
                    fontSize: 42,
                    lineHeight: 1.16,
                    letterSpacing: '-0.025em',
                    wordSpacing: '0.06em',
                    color: '#0f172a',
                  }}
                >
                  Video ini dibuat
                  <br />
                  dengan{' '}
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '2px 14px',
                      borderRadius: 14,
                      background: toggleU > 0.3 ? '#2338f5' : '#dbeafe',
                      color: toggleU > 0.3 ? '#ffffff' : '#2338f5',
                    }}
                  >
                    AI,
                  </span>{' '}
                  bro.
                </div>

                {/* Tactile Toggle Switch */}
                <div
                  style={{
                    width: 96,
                    height: 52,
                    flexShrink: 0,
                    borderRadius: 999,
                    padding: 5,
                    background: mix('#cbd5e1', '#2338f5', toggleU),
                    boxShadow:
                      toggleU > 0.5
                        ? '0 10px 24px rgba(35, 56, 245, 0.32)'
                        : 'inset 0 2px 4px rgba(15,23,42,0.08)',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: '50%',
                      background: '#ffffff',
                      boxShadow: '0 4px 10px rgba(15, 23, 42, 0.18)',
                      transform: `translateX(${(toggleS * 44).toFixed(2)}px)`,
                    }}
                  />
                </div>
              </div>

              {/* Live Cubic-Bezier Motion Spline SVG */}
              <svg width="772" height="72" viewBox="0 0 772 72" fill="none">
                <line x1="16" y1="56" x2="756" y2="56" stroke="#e2e8f0" strokeWidth="1.5" />
                <line
                  x1="16"
                  y1="16"
                  x2="756"
                  y2="16"
                  stroke="#e2e8f0"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
                <path
                  d={
                    toggleU > 0.2
                      ? 'M 20 56 C 220 56, 290 16, 520 16 C 640 16, 690 36, 752 16'
                      : 'M 20 56 L 752 16'
                  }
                  stroke={mix('#94a3b8', '#2338f5', toggleU)}
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                {toggleU > 0.25 && (
                  <circle
                    cx={interpolate(unit(f, 212, 246), [0, 1], [140, 680], CLAMP)}
                    cy={interpolate(smoothQuint(unit(f, 212, 246)), [0, 1], [52, 18], CLAMP)}
                    r="8.5"
                    fill="#10b981"
                    stroke="#ffffff"
                    strokeWidth="3"
                  />
                )}
              </svg>
            </div>

            {/* Middle Slot Spacer for 3 Shared-Element Geometric Seed Cards */}
            <div style={{height: 244}} />

            {/* Module C: Circular 3D Ripple Portal Trigger (UI Action 5 @ f252) */}
            <div
              style={{
                height: 274,
                borderRadius: 32,
                background: mix('#f8fafc', '#0e0b24', cosmosDarkenU * 0.9),
                border: `1.5px solid ${mix('#e2e8f0', '#4c35b8', portalActiveU)}`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 16,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: 128,
                  height: 128,
                  borderRadius: '50%',
                  background:
                    portalActiveU > 0.1
                      ? 'radial-gradient(circle at 35% 30%, #60a5fa 0%, #4f46e5 52%, #311068 100%)'
                      : 'radial-gradient(circle at 35% 30%, #3b5bff 0%, #1e2fd6 100%)',
                  boxShadow:
                    portalActiveU > 0.1
                      ? '0 0 60px rgba(99, 102, 241, 0.75), 0 18px 40px rgba(30, 27, 75, 0.5)'
                      : '0 18px 38px rgba(35, 56, 245, 0.32)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 9,
                  transform: `scale(${((1 - 0.12 * click5Squash) * (1 + handoff3D * 7.5)).toFixed(4)})`,
                }}
              >
                {[0, 1, 2].map((bi) => {
                  const activeOsc =
                    portalActiveU > 0.1
                      ? 18 + Math.abs(Math.sin((f - 252) * 0.34 + bi * 1.15)) * 34
                      : 20 + (bi === 1 ? 16 : 0);
                  return (
                    <span
                      key={bi}
                      style={{
                        width: 11,
                        height: activeOsc,
                        borderRadius: 999,
                        background: '#ffffff',
                        opacity: 1 - handoff3D,
                      }}
                    />
                  );
                })}
              </div>

              <div
                style={{
                  fontFamily: MONO,
                  fontWeight: 600,
                  fontSize: 17,
                  letterSpacing: '0.16em',
                  color: mix('#64748b', '#c7d2fe', cosmosDarkenU),
                  opacity: 1 - handoff3D,
                }}
              >
                AI · 3D
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Shared-Element Geometric Seed Cards 01, 02, 03 (enter at f197, detach & morph into Act 3 3D shapes @ f284..305!) */}
      {canvasMorphU > 0.62 && (
        <div
          style={{
            position: 'absolute',
            left: 540,
            top: 960,
            width: 0,
            height: 0,
          }}
        >
          {spatialCards.map((sc, idx) => {
            const cardInS = springAnticipate(f, 197 + idx * 2, {
              antiFrames: 1,
              dip: 0.04,
              damping: 14,
              stiffness: 190,
              mass: 0.82,
            });
            const cx = interpolate(handoff3D, [0, 1], [sc.canvasOffsetX, sc.target3DX], CLAMP);
            const cy =
              interpolate(handoff3D, [0, 1], [sc.canvasOffsetY, sc.target3DY], CLAMP) +
              (1 - cardInS) * 32;
            const w = interpolate(handoff3D, [0, 1], [254, 210], CLAMP);
            const h = interpolate(handoff3D, [0, 1], [236, 210], CLAMP);
            const rad = interpolate(handoff3D, [0, 1], [28, 105], CLAMP);
            const textFade = 1 - smoothQuint(unit(f, 282, 294));

            return (
              <div
                key={sc.id}
                style={{
                  position: 'absolute',
                  left: cx - w / 2,
                  top: cy - h / 2,
                  width: w,
                  height: h,
                  padding: '22px',
                  borderRadius: rad,
                  background: mix(sc.softBg, sc.accent, handoff3D * 0.92),
                  border: `1.8px solid ${sc.accent}`,
                  boxShadow:
                    handoff3D > 0.1
                      ? `0 24px 60px ${sc.accent}66, inset 0 6px 18px rgba(255,255,255,0.45)`
                      : '0 14px 30px rgba(15, 23, 42, 0.06)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  opacity: clamp01((canvasMorphU - 0.62) / 0.28),
                  transform: `scale(${(0.86 + 0.14 * cardInS).toFixed(4)}) rotate(${(handoff3D * (idx === 0 ? -10 : idx === 1 ? 12 : -8)).toFixed(2)}deg)`,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    opacity: textFade,
                  }}
                >
                  <span
                    style={{
                      padding: '5px 12px',
                      borderRadius: 999,
                      background: '#ffffff',
                      color: sc.accent,
                      fontFamily: MONO,
                      fontWeight: 600,
                      fontSize: 15,
                    }}
                  >
                    {sc.id}
                  </span>
                  <span
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: '50%',
                      background: sc.accent,
                    }}
                  />
                </div>

                <div style={{display: 'flex', justifyContent: 'center'}}>
                  <div
                    style={{
                      width: 72,
                      height: 72,
                      borderRadius: idx === 1 ? '50%' : 22,
                      background: `linear-gradient(135deg, ${sc.accent} 0%, #ffffff 180%)`,
                      boxShadow: `0 12px 24px ${sc.accent}44`,
                    }}
                  />
                </div>

                <div
                  style={{
                    height: 6,
                    borderRadius: 999,
                    background: `${sc.accent}33`,
                    overflow: 'hidden',
                    opacity: textFade,
                  }}
                >
                  <div
                    style={{
                      width: idx === 0 ? '78%' : idx === 1 ? '64%' : '88%',
                      height: '100%',
                      borderRadius: 999,
                      background: sc.accent,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Custom 3D Glossy Cobalt Pointer */}
      {pointerPos && (
        <div
          style={{
            position: 'absolute',
            left: pointerPos.x,
            top: pointerPos.y,
            opacity: pointerPos.op,
            transform: `scale(${pointerPos.scale.toFixed(4)})`,
            filter: 'drop-shadow(0 16px 24px rgba(15, 23, 42, 0.28))',
          }}
        >
          <svg width="68" height="68" viewBox="0 0 68 68" fill="none">
            <defs>
              <linearGradient
                id="cursorGrad"
                x1="6"
                y1="6"
                x2="54"
                y2="58"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#60a5fa" />
                <stop offset="55%" stopColor="#2563eb" />
                <stop offset="100%" stopColor="#1d1b6b" />
              </linearGradient>
            </defs>
            <path
              d="M10 8 L56 27 C59.5 28.5 59.2 33.6 55.5 34.6 L36 39.8 L28.4 58.2 C26.9 61.8 21.8 61.5 20.6 57.8 L6.2 12.2 C5.2 9.2 7.2 6.8 10 8 Z"
              fill="url(#cursorGrad)"
              stroke="#ffffff"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </div>
  );
};
