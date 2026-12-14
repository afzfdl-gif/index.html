import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {ChecklistOverlayElement} from '../elements/ChecklistOverlayElement';
import {GenericBottlesElement} from '../elements/GenericBottlesElement';
import {KineticWords} from '../elements/KineticWords';
import {SITE_BOTTLE_ANCHOR, SITE_W, SiteHero} from '../SiteHero';
import {clamp01, easeOutCubic, smoothQuint, springAnticipate} from '../lib/anim';
import {V, mixPal} from '../lib/variants';

type Props = {
  f: number;
};

// Shared-element target anchor at frame 446 (exact match with Act 2 Hero Bottle!)
export const ACT2_HERO_ANCHOR = {
  cx: 540,
  cy: 870,
  bottleWidth: 432,
};

/**
 * Babak 1 — Website NARA (frames 112..450, 4.0s - 15.0s including push-in transition):
 * - 118..165 : Hook masalah "Parfum lokal, gitu-gitu aja?" + 3 generic grey bottles crossed out
 * - 165..210 : Generic bottles drop out; NARA Website UI card rises with 3D pull-back reveal
 *              & monotonic roll correction (15 deg -> 0 deg frontal). "Kenalin, NARA."
 * - 210..300 : Two-layer 3D parallax: foreground Checklist ticks Senja / Hujan / Malam one-by-one
 *              while background SiteHero shifts palette + realistic bottle & ingredient photos live!
 * - 300..360 : Progress bar "Tahan 12 jam" fills 0 -> 100% while camera holds steady.
 * - 360..420 : Pull-back frontal settle: "Tiga wangi Nusantara. / Satu botol."
 * - 420..450 : Zoom-blur push-in straight through the realistic Senja bottle into Babak 2.
 */
export const Act1Website: React.FC<Props> = ({f}) => {
  if (f < 112 || f >= 454) return null;

  const enterFade = smoothQuint(clamp01((f - 112) / 12));
  // Handoff UI chrome across f 438..448 while single shared bottle moves to Act2Product at f>=438
  const act2Handoff = smoothQuint(clamp01((f - 438) / 10));

  // --- Live variant weights [senja, hujan, malam] driven by checklist ticks ---
  const toHujan = smoothQuint(clamp01((f - 245) / 14));
  const toMalam = smoothQuint(clamp01((f - 272) / 14));
  const backSenja = smoothQuint(clamp01((f - 304) / 18));

  const wSenjaRaw = (1 - toHujan) * (1 - backSenja) + backSenja;
  const wHujanRaw = toHujan * (1 - toMalam) * (1 - backSenja);
  const wMalamRaw = toMalam * (1 - backSenja);
  const wSum = wSenjaRaw + wHujanRaw + wMalamRaw || 1;
  const weights: [number, number, number] = [
    wSenjaRaw / wSum,
    wHujanRaw / wSum,
    wMalamRaw / wSum,
  ];

  const pal = mixPal(weights);
  const livePrice =
    V[0].price * weights[0] + V[1].price * weights[1] + V[2].price * weights[2];

  // Text flash when variant changes (matches live site's .35 -> 1 fade)
  const dHujan = Math.abs(f - 247);
  const dMalam = Math.abs(f - 274);
  const flash = Math.min(1, 0.35 + 0.65 * (Math.min(dHujan, dMalam) / 9));

  // --- Continuous 3D Camera Trajectory for SiteHero Card (NO whip, NO hard cut!) ---
  const SITE_H = 796;
  const revealU = easeOutCubic(clamp01((f - 165) / 36)); // 165..201 pull-back + roll 15 -> 0
  const checkShiftU = smoothQuint(clamp01((f - 206) / 22)); // 206..228 2-layer parallax open
  const settleFullU = smoothQuint(clamp01((f - 358) / 22)); // 358..380 pull-back full frontal

  // Transition push-in (420..448): 4f anticipation dip -> smooth fast push-in locking bottle center!
  const antiPush = f >= 420 && f < 426 ? Math.sin(((f - 420) / 6) * Math.PI) : 0;
  const pushU = smoothQuint(clamp01((f - 423) / 23)); // reaches 1.0 at f=446

  // Scale of SiteHero (390px base width):
  // - At reveal start (f=165): 2.92 (pull-back reveal from close-up, slide up from bottom)
  // - Settled frontal (f=201): 2.18 (card width 850px, ~0.79W)
  // - Parallax background behind checklist (f=228..358): 1.78 (upper stage clearly shows bottle + notes!)
  // - Full settle (f=380..420): 2.12 (card width 827px, full hero + variant panel crisp)
  // - Push-in peak/lock (f=446): surge to 4.45 at f=438 then lock to 432/153.7 = 2.8107 or surge through?
  //   Wait: locking bottle width directly to ACT2_HERO_ANCHOR.bottleWidth (or surging to 3.85 while UI flies off
  //   edges and Act2 receives at the exact same dynamic scale!) guarantees ZERO jump!
  //   Let's compute exact shared scale S_lock = 3.65 at f=446 and let Act2 open from 3.65*153.7 = 561px -> 432px settle!
  const baseScale =
    interpolate(revealU, [0, 0.45, 1], [2.92, 2.34, 2.18]) +
    checkShiftU * (1 - settleFullU) * -0.4 +
    settleFullU * -0.06;

  const targetPushScale = 4.75; // Card becomes 1852px wide -> UI chrome exits 1080x1920 frame completely!
  const heroScale =
    baseScale * (1 - 0.035 * antiPush) * (1 - pushU) + targetPushScale * pushU;

  const baseCx = 540 + checkShiftU * (1 - settleFullU) * 14;
  const baseCy =
    interpolate(revealU, [0, 1], [1920, 1075]) +
    checkShiftU * (1 - settleFullU) * -435 +
    settleFullU * 5;

  const anchorX = baseCx * (1 - pushU) + ACT2_HERO_ANCHOR.cx * pushU;
  const anchorY = baseCy * (1 - pushU) + ACT2_HERO_ANCHOR.cy * pushU;

  // Monotonic roll correction: +15 deg -> +5.5 deg -> 0 deg frontal!
  const rollReveal = interpolate(revealU, [0, 0.35, 1], [15, 5.5, 0]);
  const parallaxTiltZ = checkShiftU * (1 - settleFullU) * -3.4;
  const rotZ = (rollReveal + parallaxTiltZ) * (1 - pushU);
  const rotX = (interpolate(revealU, [0, 1], [13, 0]) + checkShiftU * (1 - settleFullU) * 4.5) * (1 - pushU);
  const rotY = (interpolate(revealU, [0, 1], [-9, 0]) + checkShiftU * (1 - settleFullU) * 3.5) * (1 - pushU);

  // True screen-space zoom blur ONLY during peak push-in velocity, sharp when settled
  const pushVelocity = Math.sin(pushU * Math.PI);
  const zoomBlurPx = pushVelocity * 8.5;

  // Card entrance opacity
  const cardVis = clamp01((f - 165) / 8);

  return (
    <AbsoluteFill
      style={{
        opacity: enterFade * (1 - act2Handoff),
        background: `radial-gradient(ellipse 88% 58% at ${pal.lc}% 46%, ${pal.haloLight} 0%, ${pal.halo}55 46%, ${pal.page} 88%)`,
        overflow: 'hidden',
      }}
    >
      {/* Ambient floating background parallax orbs */}
      <div
        style={{
          position: 'absolute',
          width: 680,
          height: 680,
          borderRadius: '50%',
          left: -140 + checkShiftU * -36,
          top: 220 + checkShiftU * -45,
          background: `radial-gradient(circle, ${pal.halo}44 0%, transparent 70%)`,
          filter: 'blur(30px)',
          pointerEvents: 'none',
        }}
      />

      {/* Beat 1 (f 118..166): Problem Hook Headline + 3 Generic Grey Bottles */}
      {f < 176 && (
        <div
          style={{
            position: 'absolute',
            top: 250,
            left: 60,
            right: 60,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 130,
          }}
        >
          <KineticWords
            f={f}
            startFrame={118}
            exitFrame={161}
            stagger={3}
            fontSize={82}
            words={[
              {text: 'Parfum'},
              {text: 'lokal,', breakAfter: true},
              {text: 'gitu-gitu'},
              {text: 'aja?', italic: true, accent: '#9a3412'},
            ]}
          />
          <GenericBottlesElement f={f} />
        </div>
      )}

      {/* Beat 2 Headline (f 170..210): "Kenalin, NARA." */}
      {f >= 168 && f < 218 && (
        <div
          style={{
            position: 'absolute',
            top: 196,
            left: 60,
            right: 60,
            display: 'flex',
            justifyContent: 'center',
            zIndex: 4,
          }}
        >
          <KineticWords
            f={f}
            startFrame={171}
            exitFrame={206}
            stagger={4}
            fontSize={86}
            words={[
              {text: 'Kenalin,'},
              {text: 'NARA.', italic: true, accent: '#833b22'},
            ]}
          />
        </div>
      )}

      {/* Beat 5 Headline (f 362..422): "Tiga wangi Nusantara. / Satu botol." */}
      {f >= 360 && f < 432 && (
        <div
          style={{
            position: 'absolute',
            top: 162,
            left: 56,
            right: 56,
            display: 'flex',
            justifyContent: 'center',
            zIndex: 4,
            transform: `translateY(${(-pushU * 220).toFixed(1)}px) scale(${(1 + pushU * 0.25).toFixed(3)})`,
            opacity: 1 - clamp01(pushU * 2.2),
          }}
        >
          <KineticWords
            f={f}
            startFrame={363}
            exitFrame={423}
            stagger={3}
            fontSize={74}
            words={[
              {text: 'Tiga'},
              {text: 'wangi'},
              {text: 'Nusantara.', italic: true, accent: '#833b22', breakAfter: true},
              {text: 'Satu'},
              {text: 'botol.'},
            ]}
          />
        </div>
      )}

      {/* Continuous 3D Website UI Card (SiteHero anchored on Bottle Center for exact shared-element morph!) */}
      {cardVis > 0.005 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            perspective: 1400,
            pointerEvents: 'none',
            filter: zoomBlurPx > 0.25 ? `blur(${zoomBlurPx.toFixed(2)}px)` : undefined,
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: anchorX - SITE_BOTTLE_ANCHOR.cx,
              top: anchorY - SITE_BOTTLE_ANCHOR.cy,
              width: SITE_W,
              height: SITE_H,
              transformOrigin: `${SITE_BOTTLE_ANCHOR.cx}px ${SITE_BOTTLE_ANCHOR.cy}px`,
              transform: `scale(${heroScale.toFixed(4)}) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg)`,
              borderRadius: interpolate(pushU, [0, 0.75], [24, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              overflow: 'hidden',
              border:
                pushU < 0.7
                  ? '1.5px solid rgba(255, 250, 241, 0.92)'
                  : 'none',
              boxShadow:
                pushU < 0.8
                  ? '0 30px 75px rgba(64, 34, 18, 0.20), inset 0 1px 1px rgba(255,255,255,0.9)'
                  : undefined,
              opacity: cardVis,
              willChange: 'transform',
            }}
          >
            <SiteHero
              f={f}
              w={weights}
              price={livePrice}
              height={SITE_H}
              flash={flash}
              hideBottle={f >= 438}
            />
          </div>
        </div>
      )}

      {/* Foreground 3D Layer: Checklist + Progress Bar Card (f 206..378) */}
      {f >= 204 && f < 380 && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 118,
            display: 'flex',
            justifyContent: 'center',
            zIndex: 6,
          }}
        >
          <ChecklistOverlayElement f={f} weights={weights} />
        </div>
      )}

      {/* Warm Amber Light Bloom at Peak Push-In through the Bottle Glass (f 430..450) */}
      {pushU > 0.15 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 50% 45%, rgba(255, 224, 166, 0.78) 0%, rgba(233, 163, 100, 0.36) 42%, transparent 75%)',
            opacity: Math.sin(pushU * Math.PI) * 0.85,
            mixBlendMode: 'screen',
            pointerEvents: 'none',
          }}
        />
      )}
    </AbsoluteFill>
  );
};
