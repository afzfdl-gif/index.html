import React from 'react';
import {AbsoluteFill, OffthreadVideo, interpolate, staticFile} from 'remotion';
import {KineticWords} from '../elements/KineticWords';
import {SiteHero, SITE_W} from '../SiteHero';
import {clamp01, enterBlur, mix, smoothQuint, springAnticipate} from '../lib/anim';
import {INK, MUTED, SANS, SERIF} from '../lib/variants';

type Props = {
  f: number;
};

/**
 * 0.0s - 4.0s (frames 0..124, overlaps frames 114..124 smoothly into Babak 1):
 * - 0..70  : Old GPT video comparison card + kinetic words "Masih buat video AI kaya gini?"
 * - 70..120: Continuous 3D shared-element card morph (landscape GPT card -> vertical 3D NARA live UI preview)
 *            + kinetic words "Gimana kalo buatnya kaya gini"
 */
export const HookComparison: React.FC<Props> = ({f}) => {
  if (f >= 128) return null;

  // Master handoff dissolve into Act 1 (frames 112..126) so there is zero hard cut
  const handoff = smoothQuint(clamp01((f - 112) / 14));

  // Morph progress from old GPT flat card -> live 3D NARA preview card (frames 72..104)
  const morphU = smoothQuint(clamp01((f - 74) / 26));

  // Card entrance spring (element-specific easing with anticipation)
  const cardIn = springAnticipate(f, 5, {
    antiFrames: 3,
    dip: 0.07,
    damping: 13.5,
    stiffness: 175,
    mass: 0.88,
  });
  const cardBlur = enterBlur(f, 5, 14, 9);

  // Explicit anticipation crouch right before the morph at f 69..75
  const crouchPhase = clamp01((f - 68) / 7);
  const crouchDip = Math.sin(crouchPhase * Math.PI) * (f < 76 ? 1 : 0);

  // Stamp badge ("Zoom datar · aset kaku") own spring at f 38
  const stampS = springAnticipate(f, 38, {
    antiFrames: 2,
    dip: 0.1,
    damping: 11.5,
    stiffness: 210,
    mass: 0.75,
  });
  const stampVis = clamp01((f - 37) / 4) * (1 - clamp01((f - 72) / 8));

  // Top pill own spring at f 1
  const pillS = springAnticipate(f, 1, {
    antiFrames: 2,
    dip: 0.06,
    damping: 14,
    stiffness: 190,
    mass: 0.8,
  });

  // Shared-element container dimensions morphing smoothly from landscape (880x610) -> vertical UI preview (640x1040)
  const cardW = interpolate(morphU, [0, 1], [890, 624]);
  const cardH = interpolate(morphU, [0, 1], [610, 1175]);
  const cardY = interpolate(morphU, [0, 1], [110, 124]) + (1 - cardIn) * 120 + handoff * -150;
  const cardScale =
    (0.84 + 0.16 * cardIn) * (1 - 0.055 * crouchDip) * (1 + 0.12 * handoff);

  // 3D rotation during morph: flat -2deg -> 3D perspective tilt -> crisp editorial angle
  const rotZ = interpolate(morphU, [0, 0.45, 1], [-2.2, -8.5, -4.5]) * (1 - handoff * 0.5);
  const rotX = interpolate(morphU, [0, 0.45, 1], [0, 13, 7]);
  const rotY = interpolate(morphU, [0, 0.5, 1], [0, -16, 8]);

  // Background warms continuously from neutral studio slate (#e7e0d8) -> Senja peach-cream (#f6e3d3)
  const bgBase = mix('#e6dfd7', '#f6e3d3', morphU);
  const bgGlow = mix('#d5ccc2', '#f3c59b', morphU);

  return (
    <AbsoluteFill
      style={{
        opacity: 1 - handoff,
        background: `radial-gradient(ellipse 85% 60% at 50% 56%, ${bgGlow} 0%, ${bgBase} 78%)`,
        overflow: 'hidden',
      }}
    >
      {/* Subtle editorial grid lines fading in as we upgrade to the new motion style */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.14 * morphU,
          backgroundImage:
            'linear-gradient(to right, rgba(131,59,34,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(131,59,34,0.18) 1px, transparent 1px)',
          backgroundSize: '120px 120px',
          pointerEvents: 'none',
        }}
      />

      {/* Top comparison pill */}
      <div
        style={{
          position: 'absolute',
          top: 138,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          transform: `translateY(${((1 - pillS) * -26).toFixed(2)}px) scale(${(0.85 + 0.15 * pillS).toFixed(3)})`,
          opacity: clamp01(f / 5) * (1 - handoff),
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '11px 24px',
            borderRadius: 999,
            background: morphU < 0.5 ? 'rgba(40, 27, 20, 0.08)' : 'rgba(255, 248, 237, 0.88)',
            border: `1px solid ${morphU < 0.5 ? 'rgba(40,27,20,0.14)' : 'rgba(180,85,45,0.28)'}`,
            boxShadow: '0 10px 26px rgba(40, 27, 20, 0.08)',
            font: `700 20px/1 ${SANS}`,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: morphU < 0.5 ? MUTED : '#833b22',
          }}
        >
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: '50%',
              background: morphU < 0.5 ? '#c2410c' : '#16a34a',
              boxShadow:
                morphU < 0.5
                  ? '0 0 10px rgba(194,65,12,0.5)'
                  : '0 0 12px rgba(22,163,74,0.55)',
            }}
          />
          {morphU < 0.5 ? 'Video AI Lama (GPT)' : 'Remotion · Kamera 3D & Foto Asli'}
        </div>
      </div>

      {/* Kinetic Typography Headline 1 (0..70) & Headline 2 (70..120) */}
      <div
        style={{
          position: 'absolute',
          top: 222,
          left: 60,
          right: 60,
          height: 250,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {f < 80 && (
          <div style={{position: 'absolute'}}>
            <KineticWords
              f={f}
              startFrame={4}
              exitFrame={66}
              stagger={3}
              fontSize={74}
              words={[
                {text: 'Masih'},
                {text: 'buat'},
                {text: 'video'},
                {text: 'AI', italic: true, accent: '#9a3412', breakAfter: true},
                {text: 'kaya'},
                {text: 'gini?'},
              ]}
            />
          </div>
        )}

        {f >= 69 && (
          <div style={{position: 'absolute'}}>
            <KineticWords
              f={f}
              startFrame={71}
              exitFrame={113}
              stagger={3}
              fontSize={74}
              words={[
                {text: 'Gimana'},
                {text: 'kalo'},
                {text: 'buatnya', breakAfter: true},
                {text: 'kaya'},
                {text: 'gini.', italic: true, accent: '#833b22'},
              ]}
            />
          </div>
        )}
      </div>

      {/* Shared-Element Morphing Stage Card */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          perspective: 1350,
        }}
      >
        <div
          style={{
            position: 'relative',
            width: cardW,
            height: cardH,
            borderRadius: interpolate(morphU, [0, 1], [28, 38]),
            background: '#fff8ee',
            border:
              morphU < 0.5
                ? '2px solid rgba(40, 27, 20, 0.14)'
                : '2px solid rgba(255, 250, 240, 0.95)',
            boxShadow:
              morphU < 0.5
                ? '0 26px 60px rgba(40, 27, 20, 0.16)'
                : '0 44px 100px rgba(88, 42, 20, 0.26), inset 0 1.5px 1px rgba(255,255,255,0.9)',
            overflow: 'hidden',
            transform: `translate3d(0, ${cardY.toFixed(2)}px, 0) scale(${cardScale.toFixed(4)}) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg)`,
            filter:
              cardBlur > 0.2 || handoff > 0.05
                ? `blur(${Math.max(cardBlur, handoff * 12).toFixed(2)}px)`
                : undefined,
          }}
        >
          {/* Layer 1: Actual Old GPT Video (fades out across morphU 0.15..0.75) */}
          {morphU < 0.85 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                opacity: 1 - clamp01((morphU - 0.15) / 0.55),
                display: 'flex',
                flexDirection: 'column',
                background: '#efe2d2',
              }}
            >
              {/* Flat window header */}
              <div
                style={{
                  height: 54,
                  padding: '0 22px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: 'rgba(40, 27, 20, 0.07)',
                  borderBottom: '1px solid rgba(40, 27, 20, 0.1)',
                  font: `700 17px/1 ${SANS}`,
                  color: MUTED,
                  letterSpacing: '0.06em',
                }}
              >
                <div style={{display: 'flex', gap: 9}}>
                  <span style={{width: 13, height: 13, borderRadius: '50%', background: '#d97757'}} />
                  <span style={{width: 13, height: 13, borderRadius: '50%', background: '#d6b667'}} />
                  <span style={{width: 13, height: 13, borderRadius: '50%', background: '#9ca38f'}} />
                </div>
                <span>gpt-intro-nara.mp4</span>
                <span style={{opacity: 0.65}}>24fps · statis</span>
              </div>

              {/* Actual GPT comparison video */}
              <div style={{position: 'relative', flex: 1, overflow: 'hidden'}}>
                <OffthreadVideo
                  src={staticFile('gpt-old-video.mp4')}
                  muted
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: 'saturate(0.85) contrast(0.95)',
                  }}
                />
              </div>
            </div>
          )}

          {/* Layer 2: New Live 3D Realistic NARA UI Card (reveals across morphU 0.2..0.85) */}
          {morphU > 0.12 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                opacity: clamp01((morphU - 0.15) / 0.55),
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'flex-start',
                background: '#f8eee0',
              }}
            >
              <div
                style={{
                  width: SITE_W,
                  transformOrigin: '50% 0%',
                  transform: `scale(${(cardW / SITE_W).toFixed(4)})`,
                }}
              >
                <SiteHero f={f} w={[1, 0, 0]} price={189000} height={800} />
              </div>
            </div>
          )}
        </div>

        {/* Critique Stamp Element on Old GPT Card */}
        {stampVis > 0.01 && (
          <div
            style={{
              position: 'absolute',
              bottom: 355,
              right: 98,
              padding: '14px 26px',
              borderRadius: 18,
              background: 'rgba(185, 28, 28, 0.93)',
              color: '#fff8f1',
              border: '2px solid rgba(255,255,255,0.75)',
              boxShadow: '0 18px 38px rgba(127, 29, 29, 0.32)',
              font: `700 23px/1.2 ${SANS}`,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              opacity: stampVis,
              transform: `scale(${(0.75 + 0.25 * stampS).toFixed(3)}) rotate(${(-7 + (1 - stampS) * 12).toFixed(2)}deg)`,
            }}
          >
            ✕ Zoom datar · Ilustrasi kaku
          </div>
        )}

        {/* Upgrade Badge when morphing into New Version */}
        {morphU > 0.55 && (
          <div
            style={{
              position: 'absolute',
              bottom: 84,
              padding: '15px 30px',
              borderRadius: 999,
              background: 'rgba(40, 27, 20, 0.92)',
              color: '#fff8ed',
              border: '1px solid rgba(255, 248, 237, 0.35)',
              boxShadow: '0 18px 40px rgba(40, 27, 20, 0.26)',
              font: `400 26px/1 ${SERIF}`,
              fontStyle: 'italic',
              opacity: clamp01((morphU - 0.55) / 0.25) * (1 - handoff),
              transform: `translateY(${((1 - clamp01((morphU - 0.55) / 0.3)) * 22).toFixed(1)}px)`,
            }}
          >
            ✦ Kamera 3D kontinu · Foto produk nyata
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
