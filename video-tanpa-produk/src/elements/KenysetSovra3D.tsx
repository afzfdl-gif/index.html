import React from 'react';
import {interpolate} from 'remotion';
import {
  CLAMP,
  EI,
  EO,
  beatImpulse,
  clamp01,
  enterBlur,
  multiBeatPulse,
  smoothQuint,
  springAnticipate,
  unit,
} from '../lib/anim';
import {SANS} from '../lib/fonts';

type Props = {
  f: number;
};

const BEATS_ACT3 = [300, 315, 330, 345, 360, 375, 390, 405, 420, 435, 450];

const buildGearPath = (cx: number, cy: number, rOuter: number, rInner: number, teeth = 8): string => {
  const pts: {x: number; y: number}[] = [];
  const total = teeth * 4;
  for (let i = 0; i < total; i++) {
    const angle = (i / total) * Math.PI * 2 - Math.PI / 2;
    const mod = i % 4;
    const r = mod === 0 || mod === 1 ? rOuter : rInner;
    const bevelOffset =
      mod === 0 ? 0.045 : mod === 1 ? -0.045 : mod === 2 ? 0.04 : -0.04;
    const a = angle + bevelOffset;
    pts.push({x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r});
  }

  let d = '';
  for (let i = 0; i < pts.length; i++) {
    const p0 = pts[(i - 1 + pts.length) % pts.length];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % pts.length];
    const mx1 = (p0.x + p1.x) / 2;
    const my1 = (p0.y + p1.y) / 2;
    const mx2 = (p1.x + p2.x) / 2;
    const my2 = (p1.y + p2.y) / 2;
    if (i === 0) d += `M ${mx1.toFixed(1)} ${my1.toFixed(1)} `;
    d += `Q ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} ${mx2.toFixed(1)} ${my2.toFixed(1)} `;
  }
  return d + 'Z';
};

const GEAR_PATH = buildGearPath(120, 120, 104, 78, 8);

/**
 * ACT 3 (10.0s - 16.0s, frames 296..486):
 * Exact approved script:
 *   "Hi, kenalin, gw Fazrul."
 * - Spawns directly from the 3 detached UI cards at (-220, -110), (+215, -185), (+175, +210)
 * - Morphs into playful volumetric 3D abstract shapes ala Kenyset (Cyan Gear with blink,
 *   Violet Ring-Orb with floating shadow, Neon-Emerald 3D Star, Warm Amber Prism)
 * - Synchronized strictly to Sovra's 120 BPM beat grid (15 frames = 0.50s per beat):
 *    - Beat 3 (f330 = 11.0s): "Hi," springs in from blur + cyan beat glow
 *    - Beat 5 (f360 = 12.0s): "kenalin," springs in + violet beat glow
 *    - Beat 7 (f390 = 13.0s): "gw Fazrul." locks in large + emerald-cyan spotlight
 * - f432..456: Kenyset shrink + directional blur convergence (morph/shrink/blur, zero hard cut)
 *              into Unified 256x256 (rx=57) Core at (540, 790)
 * - f454..484: Core strips to architectural wireframe as warm alabaster drafting sheet blooms
 *              radially to radius 3100 (100% corner coverage, zero hard cut) into Act 4.
 */
export const KenysetSovra3D: React.FC<Props> = ({f}) => {
  if (f < 296 || f > 486) return null;

  const enterU = smoothQuint(unit(f, 296, 305));
  const exitHandoff = smoothQuint(unit(f, 476, 486));

  // Global 120 BPM beat energy
  const beatEnergy = multiBeatPulse(f, BEATS_ACT3, 13);
  const beat2Pop = springAnticipate(f, 315, {antiFrames: 2, dip: 0.08, damping: 11.5, stiffness: 210});
  const beat3Orb = springAnticipate(f, 330, {antiFrames: 2, dip: 0.06, damping: 12.5, stiffness: 195});
  const beat4Star = springAnticipate(f, 345, {antiFrames: 2, dip: 0.08, damping: 11.5, stiffness: 205});

  // Kenyset playful eye blink @ f321..326 & f398..402
  const blink1 = f >= 321 && f <= 326 ? Math.sin(unit(f, 321, 326) * Math.PI) : 0;
  const blink2 = f >= 397 && f <= 402 ? Math.sin(unit(f, 397, 402) * Math.PI) : 0;
  const eyeScaleY = Math.max(0.12, 1 - Math.max(blink1, blink2) * 0.88);

  // Kenyset shrink/blur convergence into Unified Core at screen (540, 790) => offset (0, -170) from (540, 960)
  const TARGET_Y_OFFSET = -170;
  const convGear = EI(unit(f, 426, 443));
  const convStar = EI(unit(f, 430, 447));
  const convCube = EI(unit(f, 433, 449));
  const convOrb = EI(unit(f, 436, 452));

  // Burst of light & Unified Core formation @ f434..456
  const burstU = unit(f, 434, 458);
  const burstOp = f >= 434 && f <= 459 ? Math.sin(burstU * Math.PI) * 0.85 : 0;
  const coreFormS = springAnticipate(f, 436, {
    antiFrames: 1,
    dip: 0.05,
    damping: 13,
    stiffness: 190,
    mass: 0.84,
  });
  const coreVisibleU = smoothQuint(unit(f, 434, 446));

  // 3D Solid Core -> Wireframe Strip + Wide Feathered Alabaster Sheet Bloom (f454..484)
  const wireStripU = smoothQuint(unit(f, 454, 476));
  const paperBloomU = unit(f, 454, 482);
  const paperRadius = interpolate(paperBloomU, [0, 1], [0, 3150], CLAMP);

  // Dynamic Sovra Sine-Wave Gradient Ribbon Path
  const ribbonDrawU = EO(unit(f, 306, 344));
  const ribbonFadeOut = 1 - smoothQuint(unit(f, 432, 454));
  const waveAmp = 92 + beatEnergy * 34;
  const wavePhase = f * 0.11;
  const buildWaveD = (): string => {
    const samples = 28;
    let d = '';
    for (let i = 0; i <= samples; i++) {
      const u = i / samples;
      const wx = -140 + u * 1360;
      const wy =
        1060 +
        Math.sin(u * Math.PI * 2.35 - wavePhase) * waveAmp +
        Math.cos(u * Math.PI * 1.2 + wavePhase * 0.6) * 26;
      d += i === 0 ? `M ${wx.toFixed(1)} ${wy.toFixed(1)} ` : `L ${wx.toFixed(1)} ${wy.toFixed(1)} `;
    }
    return d;
  };
  const wavePathD = buildWaveD();

  // Headline Shrink + Blur Morph into Core ("Hi, kenalin, gw Fazrul.", f328..450)
  const introShrinkU = smoothQuint(unit(f, 434, 450));
  const introLines = [
    {
      text: 'Hi,',
      startF: 330,
      glow: '#22d3ee',
      size: 68,
      weight: 700,
    },
    {
      text: 'kenalin,',
      startF: 360,
      glow: '#c084fc',
      size: 72,
      weight: 700,
    },
    {
      text: 'gw Fazrul.',
      startF: 390,
      glow: '#34d399',
      size: 94,
      weight: 800,
      isHero: true,
    },
  ];

  // Shape coordinates around center (540, 960), shrinking + blurring cleanly to (0, -170) => (540, 790)
  const gearX = interpolate(convGear, [0, 1], [-225 + Math.sin(f * 0.06) * 16, 0], CLAMP);
  const gearY = interpolate(
    convGear,
    [0, 1],
    [-40 + Math.cos(f * 0.075) * 18, TARGET_Y_OFFSET],
    CLAMP,
  );
  const gearScale =
    (0.86 + 0.14 * clamp01(beat2Pop)) *
    (1 + beatImpulse(f, 315, 11) * 0.12 + beatEnergy * 0.035) *
    (1 - convGear * 0.72);
  const gearRot = -11 + Math.sin(f * 0.05) * 6 + convGear * 115;

  const orbFloat = Math.sin(f * 0.085 + 1.1) * 20;
  const orbX = interpolate(convOrb, [0, 1], [220 + Math.cos(f * 0.055) * 14, 0], CLAMP);
  const orbY = interpolate(convOrb, [0, 1], [-115 + orbFloat, TARGET_Y_OFFSET], CLAMP);
  const orbScale =
    (0.9 + 0.1 * clamp01(beat3Orb)) *
    (1 + beatImpulse(f, 330, 12) * 0.11 + beatEnergy * 0.04) *
    (1 - convOrb * 0.72);

  const starX = interpolate(convStar, [0, 1], [190 + Math.sin(f * 0.07 + 2.2) * 16, 0], CLAMP);
  const starY = interpolate(
    convStar,
    [0, 1],
    [275 + Math.cos(f * 0.08 + 0.7) * 18, TARGET_Y_OFFSET],
    CLAMP,
  );
  const starScale =
    (0.84 + 0.16 * clamp01(beat4Star)) *
    (1 + beatImpulse(f, 345, 12) * 0.14 + beatEnergy * 0.035) *
    (1 - convStar * 0.74);
  const starRot = 14 + (f - 296) * 0.95 + convStar * 140;

  const cubeInS = springAnticipate(f, 326, {antiFrames: 2, dip: 0.07, damping: 12, stiffness: 195});
  const cubeX = interpolate(convCube, [0, 1], [-205 + Math.cos(f * 0.065 + 1.4) * 15, 0], CLAMP);
  const cubeY = interpolate(
    convCube,
    [0, 1],
    [295 + Math.sin(f * 0.075 + 2.5) * 16, TARGET_Y_OFFSET],
    CLAMP,
  );
  const cubeScale =
    clamp01(cubeInS) *
    (1 + beatImpulse(f, 330, 11) * 0.09 + beatEnergy * 0.03) *
    (1 - convCube * 0.75);
  const cubeRot = 15 + Math.sin(f * 0.06) * 8 - convCube * 95;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity: enterU * (1 - exitHandoff),
        pointerEvents: 'none',
      }}
    >
      {/* Deep Sovra Obsidian-Violet Cosmic Stage */}
      <div
        style={{
          position: 'absolute',
          inset: -380,
          background:
            'radial-gradient(ellipse 85% 65% at 50% 48%, #1a1040 0%, #0b071b 58%, #05030d 100%)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '22%',
            top: '30%',
            width: 720,
            height: 720,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(139, 92, 246, 0.34) 0%, rgba(34, 211, 238, 0.12) 48%, rgba(8, 6, 20, 0) 74%)',
            transform: `scale(${(1 + beatEnergy * 0.16).toFixed(4)})`,
            filter: 'blur(36px)',
          }}
        />
      </div>

      {/* Sovra Concentric Beat-Loop Ovals (f330..454) */}
      {f >= 330 && f < 460 && (
        <div
          style={{
            position: 'absolute',
            left: 540,
            top: 920,
            width: 0,
            height: 0,
            opacity: (1 - wireStripU) * 0.72,
          }}
        >
          {[0, 1, 2].map((li) => {
            const w = 440 + li * 195 + beatEnergy * 46;
            const h = 320 + li * 145 + beatEnergy * 34;
            return (
              <div
                key={li}
                style={{
                  position: 'absolute',
                  left: -w / 2,
                  top: -h / 2,
                  width: w,
                  height: h,
                  borderRadius: '50%',
                  border: `1.6px solid rgba(168, 85, 247, ${(0.28 - li * 0.07 + beatEnergy * 0.12).toFixed(3)})`,
                  transform: `rotate(${(li * 14 + f * 0.18).toFixed(2)}deg)`,
                }}
              />
            );
          })}
        </div>
      )}

      {/* Sovra Flowing Multi-Stop Gradient Sine-Wave Ribbon */}
      {ribbonFadeOut > 0.01 && (
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          fill="none"
          style={{
            position: 'absolute',
            inset: 0,
            opacity: ribbonFadeOut,
            overflow: 'visible',
          }}
        >
          <defs>
            <linearGradient id="sovraRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fb923c" />
              <stop offset="48%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#c084fc" />
            </linearGradient>
          </defs>
          <path
            d={wavePathD}
            stroke="url(#sovraRibbon)"
            strokeWidth="36"
            strokeLinecap="round"
            strokeOpacity="0.24"
            strokeDasharray="1800"
            strokeDashoffset={(1 - ribbonDrawU) * 1800}
          />
          <path
            d={wavePathD}
            stroke="url(#sovraRibbon)"
            strokeWidth="13"
            strokeLinecap="round"
            strokeDasharray="1800"
            strokeDashoffset={(1 - ribbonDrawU) * 1800}
          />
        </svg>
      )}

      {/* Sovra 120 BPM Beat-Synced Kinetic Headline: "Hi, / kenalin, / gw Fazrul." -> Kenyset Shrink+Blur into Core */}
      {f >= 329 && introShrinkU < 0.995 && (
        <div
          style={{
            position: 'absolute',
            top: interpolate(introShrinkU, [0, 1], [254, 710], CLAMP),
            left: 56,
            right: 56,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
            opacity: 1 - introShrinkU,
            transform: `scale(${(1 - introShrinkU * 0.72).toFixed(4)})`,
            filter:
              introShrinkU > 0.02 ? `blur(${(introShrinkU * 18).toFixed(2)}px)` : undefined,
          }}
        >
          {introLines.map((line, idx) => {
            if (f < line.startF - 1) return null;
            const s = springAnticipate(f, line.startF, {
              antiFrames: 2,
              dip: 0.07,
              damping: 13,
              stiffness: 205,
              mass: 0.8,
            });
            const vis = clamp01((f - line.startF + 1) / 4);
            const bl = enterBlur(f, line.startF, 14, 7);
            const pulse = beatImpulse(f, line.startF, 14);
            // Keep earlier lines crisp and legible once revealed, dimming only subtly so active beat pops
            const nextStarted =
              idx < introLines.length - 1 ? smoothQuint(unit(f, introLines[idx + 1].startF, introLines[idx + 1].startF + 8)) : 0;
            const lineAlpha = line.isHero ? 1 : 1 - nextStarted * 0.22;

            return (
              <div
                key={idx}
                style={{
                  fontFamily: SANS,
                  fontWeight: line.weight,
                  fontSize: line.size,
                  lineHeight: 1.08,
                  letterSpacing: '-0.03em',
                  wordSpacing: '0.08em',
                  color: '#ffffff',
                  opacity: vis * lineAlpha,
                  textShadow: `0 0 ${(26 + pulse * 28).toFixed(1)}px ${line.glow}aa`,
                  transform: `translate3d(0, ${((1 - s) * 38).toFixed(2)}px, 0) scale(${(0.86 + 0.14 * s + pulse * 0.035).toFixed(4)})`,
                  filter: bl > 0.2 ? `blur(${bl.toFixed(2)}px)` : undefined,
                }}
              >
                {line.isHero ? (
                  <>
                    gw{' '}
                    <span
                      style={{
                        background: 'linear-gradient(90deg, #6ee7b7 0%, #38bdf8 55%, #c084fc 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                      }}
                    >
                      Fazrul.
                    </span>
                  </>
                ) : (
                  line.text
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* 3D Abstract Forms Stage centered around (540, 960) */}
      <div
        style={{
          position: 'absolute',
          left: 540,
          top: 960,
          width: 0,
          height: 0,
        }}
      >
        {/* Shape 1: Kenyset Cyan 3D Glossy Clay Gear-Blob with Blinking Eyes */}
        {convGear < 0.99 && (
          <div
            style={{
              position: 'absolute',
              left: gearX - 120,
              top: gearY - 120,
              width: 240,
              height: 240,
              opacity: 1 - convGear,
              transform: `scale(${gearScale.toFixed(4)}) rotate(${gearRot.toFixed(2)}deg)`,
              filter:
                convGear > 0.05
                  ? `blur(${(convGear * 12).toFixed(1)}px) drop-shadow(0 28px 48px rgba(34, 211, 238, 0.42))`
                  : 'drop-shadow(0 28px 48px rgba(34, 211, 238, 0.42))',
            }}
          >
            <svg width="240" height="240" viewBox="0 0 240 240" fill="none">
              <defs>
                <radialGradient id="kenyGearClay" cx="34%" cy="28%" r="72%">
                  <stop offset="0%" stopColor="#a5f3fc" />
                  <stop offset="38%" stopColor="#22d3ee" />
                  <stop offset="78%" stopColor="#0284c7" />
                  <stop offset="100%" stopColor="#0c4a6e" />
                </radialGradient>
              </defs>
              <path
                d={GEAR_PATH}
                fill="url(#kenyGearClay)"
                stroke="rgba(255, 255, 255, 0.55)"
                strokeWidth="3"
              />
              <ellipse
                cx="98"
                cy="82"
                rx="44"
                ry="24"
                transform="rotate(-22 98 82)"
                fill="rgba(255, 255, 255, 0.34)"
              />
              <g transform={`translate(120, 122) scale(1, ${eyeScaleY.toFixed(3)})`}>
                <rect x="-25" y="-22" width="16" height="42" rx="8" fill="#ffffff" />
                <rect x="9" y="-22" width="16" height="42" rx="8" fill="#ffffff" />
              </g>
            </svg>
          </div>
        )}

        {/* Shape 2: Sovra Glossy Violet Ring-Orb + Floating Elliptical Floor Shadow */}
        {convOrb < 0.99 && (
          <div
            style={{
              position: 'absolute',
              left: orbX - 115,
              top: orbY - 115,
              width: 230,
              height: 260,
              opacity: 1 - convOrb,
              transform: `scale(${orbScale.toFixed(4)})`,
              filter: convOrb > 0.05 ? `blur(${(convOrb * 12).toFixed(1)}px)` : undefined,
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 38,
                bottom: -8,
                width: 154,
                height: 30,
                borderRadius: '50%',
                background:
                  'radial-gradient(circle, rgba(168, 85, 247, 0.55) 0%, rgba(168, 85, 247, 0) 74%)',
                transform: `scale(${(1 - orbFloat * 0.008).toFixed(3)})`,
                filter: 'blur(6px)',
              }}
            />
            <svg width="230" height="230" viewBox="0 0 230 230" fill="none">
              <defs>
                <radialGradient id="sovraOrbGrad" cx="32%" cy="26%" r="72%">
                  <stop offset="0%" stopColor="#f3e8ff" />
                  <stop offset="32%" stopColor="#c084fc" />
                  <stop offset="72%" stopColor="#7c3aed" />
                  <stop offset="100%" stopColor="#2e1065" />
                </radialGradient>
              </defs>
              <ellipse
                cx="115"
                cy="118"
                rx="108"
                ry="34"
                transform="rotate(-18 115 118)"
                stroke="rgba(216, 180, 254, 0.45)"
                strokeWidth="5"
              />
              <circle
                cx="115"
                cy="115"
                r="82"
                fill="url(#sovraOrbGrad)"
                stroke="rgba(255, 255, 255, 0.42)"
                strokeWidth="2.5"
              />
              <rect x="100" y="96" width="10" height="36" rx="5" fill="#ffffff" opacity="0.94" />
              <rect x="120" y="96" width="10" height="36" rx="5" fill="#ffffff" opacity="0.94" />
              <path
                d="M 13 151 A 108 34 -18 0 0 217 85"
                stroke="#e9d5ff"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        )}

        {/* Shape 3: Kenyset Neon-Emerald 3D 6-Petal Asterisk-Flower */}
        {convStar < 0.99 && (
          <div
            style={{
              position: 'absolute',
              left: starX - 102,
              top: starY - 102,
              width: 204,
              height: 204,
              opacity: 1 - convStar,
              transform: `scale(${starScale.toFixed(4)}) rotate(${starRot.toFixed(2)}deg)`,
              filter:
                convStar > 0.05
                  ? `blur(${(convStar * 12).toFixed(1)}px) drop-shadow(0 24px 44px rgba(16, 185, 129, 0.42))`
                  : 'drop-shadow(0 24px 44px rgba(16, 185, 129, 0.42))',
            }}
          >
            <svg width="204" height="204" viewBox="0 0 204 204" fill="none">
              <defs>
                <radialGradient id="emeraldStarClay" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#a7f3d0" />
                  <stop offset="42%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#064e3b" />
                </radialGradient>
              </defs>
              {[0, 60, 120].map((deg) => (
                <rect
                  key={deg}
                  x="72"
                  y="14"
                  width="60"
                  height="176"
                  rx="30"
                  transform={`rotate(${deg} 102 102)`}
                  fill="url(#emeraldStarClay)"
                  stroke="rgba(255,255,255,0.36)"
                  strokeWidth="2"
                />
              ))}
              <circle cx="102" cy="102" r="32" fill="#d1fae5" opacity="0.55" />
            </svg>
          </div>
        )}

        {/* Shape 4: Playful Warm-Amber 3D Rounded Bevel-Prism */}
        {f >= 325 && convCube < 0.99 && (
          <div
            style={{
              position: 'absolute',
              left: cubeX - 88,
              top: cubeY - 88,
              width: 176,
              height: 176,
              opacity: (1 - convCube) * clamp01((f - 325) / 6),
              transform: `scale(${cubeScale.toFixed(4)}) rotate(${cubeRot.toFixed(2)}deg)`,
              filter:
                convCube > 0.05
                  ? `blur(${(convCube * 12).toFixed(1)}px) drop-shadow(0 24px 42px rgba(245, 158, 11, 0.38))`
                  : 'drop-shadow(0 24px 42px rgba(245, 158, 11, 0.38))',
            }}
          >
            <svg width="176" height="176" viewBox="0 0 176 176" fill="none">
              <defs>
                <linearGradient
                  id="amberPrismClay"
                  x1="16"
                  y1="14"
                  x2="158"
                  y2="162"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#fef08a" />
                  <stop offset="45%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#92400e" />
                </linearGradient>
              </defs>
              <rect
                x="20"
                y="20"
                width="136"
                height="136"
                rx="40"
                fill="url(#amberPrismClay)"
                stroke="rgba(255,255,255,0.55)"
                strokeWidth="3"
              />
              <rect
                x="38"
                y="36"
                width="58"
                height="26"
                rx="13"
                transform="rotate(-12 38 36)"
                fill="rgba(255,255,255,0.42)"
              />
            </svg>
          </div>
        )}
      </div>

      {/* Feathered Alabaster Drafting Sheet Blooming Radially from (540, 790) (radius 3150 = 100% corner coverage!) */}
      {paperBloomU > 0.001 && (
        <div
          style={{
            position: 'absolute',
            left: 540 - paperRadius,
            top: 790 - paperRadius,
            width: paperRadius * 2,
            height: paperRadius * 2,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, #f6f5f0 0%, #f4f3ed 66%, rgba(246,245,240,0.78) 84%, rgba(246,245,240,0) 100%)',
          }}
        />
      )}

      {/* Convergence Light Burst + Unified 256x256 (rx=57) 3D Core -> Wireframe Strip at exact (540, 790)! */}
      {f >= 432 && (
        <div
          style={{
            position: 'absolute',
            left: 540,
            top: 790,
            width: 0,
            height: 0,
          }}
        >
          {burstOp > 0.01 && (
            <div
              style={{
                position: 'absolute',
                left: -250,
                top: -250,
                width: 500,
                height: 500,
                borderRadius: '50%',
                background:
                  'radial-gradient(circle, rgba(52, 211, 153, 0.72) 0%, rgba(34, 211, 238, 0.38) 42%, rgba(168, 85, 247, 0) 72%)',
                opacity: burstOp,
                transform: `scale(${(0.55 + burstU * 0.95).toFixed(4)})`,
              }}
            />
          )}

          <div
            style={{
              position: 'absolute',
              left: -128,
              top: -128,
              width: 256,
              height: 256,
              opacity: coreVisibleU,
              transform: `scale(${(0.76 + 0.24 * coreFormS).toFixed(4)}) rotate(${((1 - wireStripU) * -6).toFixed(2)}deg)`,
            }}
          >
            {wireStripU < 0.99 && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 57,
                  background:
                    'radial-gradient(circle at 32% 26%, #34d399 0%, #0f172a 58%, #090b10 100%)',
                  boxShadow:
                    '0 32px 72px rgba(16, 185, 129, 0.35), inset 0 4px 18px rgba(255, 255, 255, 0.42)',
                  opacity: 1 - wireStripU,
                }}
              />
            )}

            <svg
              width="256"
              height="256"
              viewBox="0 0 256 256"
              fill="none"
              style={{position: 'absolute', inset: 0}}
            >
              <rect
                x="2"
                y="2"
                width="252"
                height="252"
                rx="56"
                stroke={paperBloomU > 0.55 ? '#181a20' : '#a7f3d0'}
                strokeWidth="2.4"
                strokeDasharray={wireStripU > 0.2 ? '8 6' : undefined}
              />
              <circle
                cx="128"
                cy="128"
                r="84"
                stroke={paperBloomU > 0.55 ? 'rgba(24,26,32,0.45)' : 'rgba(167,243,208,0.55)'}
                strokeWidth="1.6"
                strokeDasharray="6 6"
              />
              <line
                x1="0"
                y1="128"
                x2="256"
                y2="128"
                stroke={paperBloomU > 0.55 ? 'rgba(24,26,32,0.35)' : 'rgba(167,243,208,0.4)'}
                strokeWidth="1.4"
              />
              <line
                x1="128"
                y1="0"
                x2="128"
                y2="256"
                stroke={paperBloomU > 0.55 ? 'rgba(24,26,32,0.35)' : 'rgba(167,243,208,0.4)'}
                strokeWidth="1.4"
              />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
};
