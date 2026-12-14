import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {BottleElement} from '../elements/BottleElement';
import {CircularMeterElement} from '../elements/CircularMeterElement';
import {EndLockupElement} from '../elements/EndLockupElement';
import {KineticWords} from '../elements/KineticWords';
import {NotesPathElement} from '../elements/NotesPathElement';
import {OrbitIngredientsElement} from '../elements/OrbitIngredientsElement';
import {VariantShowcaseElement} from '../elements/VariantShowcaseElement';
import {SITE_BOTTLE_ANCHOR} from '../SiteHero';
import {ORBIT} from '../lib/svg';
import {clamp01, smoothQuint} from '../lib/anim';
import {ACT2_HERO_ANCHOR} from './Act1Website';

type Props = {
  f: number;
};

/**
 * Babak 2 — Produk NARA (frames 438..840, 14.6s - 28.0s):
 * True single-bottle shared-element handoff at f=438 from Act1Website (zero double-label ghosting),
 * settling into Act 2 Hero Orbit -> 12h Circular Meter -> Circle-Wipe -> 50ml & 3 Variants ->
 * Curved SVG Notes Path -> Final NARA + B&Z Lockup.
 */
export const Act2Product: React.FC<Props> = ({f}) => {
  if (f < 438) return null;

  // Background fades in across f 438..448 while the shared bottle renders at full opacity=1!
  const bgEnterU = smoothQuint(clamp01((f - 438) / 10));

  // Match Act1Website's exact push-in curve during f 438..446, then settle 730px -> 432px across f 446..464
  const pushU = smoothQuint(clamp01((f - 423) / 23)); // 1.0 at f=446
  const act1HeroScale = 2.12 * (1 - pushU) + 4.75 * pushU;
  const act1BottleW = act1HeroScale * SITE_BOTTLE_ANCHOR.photoW; // 730.1px at f=446
  const act1Cx = 540;
  const act1Cy = 1080 * (1 - pushU) + ACT2_HERO_ANCHOR.cy * pushU;
  const pushBlurPx = f < 446 ? Math.sin(pushU * Math.PI) * 8.5 : 0;

  const settleAfter446 = smoothQuint(clamp01((f - 446) / 18));
  const meterShift = smoothQuint(clamp01((f - 536) / 18));

  const heroSettledW =
    interpolate(settleAfter446, [0, 1], [4.75 * SITE_BOTTLE_ANCHOR.photoW, ACT2_HERO_ANCHOR.bottleWidth]);
  const bottleWidth =
    (f < 446 ? act1BottleW : heroSettledW) * (1 - meterShift) + 324 * meterShift;
  const bottleX = (f < 446 ? act1Cx : ACT2_HERO_ANCHOR.cx) * (1 - meterShift) + 236 * meterShift;
  const bottleY = (f < 446 ? act1Cy : ACT2_HERO_ANCHOR.cy) * (1 - meterShift) + 960 * meterShift;
  const bottleTilt =
    (f < 446 ? 0 : interpolate(settleAfter446, [0, 1], [0, -3.5])) * (1 - meterShift * 0.6);

  // Slow camera push-in ONLY during opening hero shot (f 450..540: 1.00 -> 1.075), then locked 1.0
  const slowPush =
    f < 555
      ? interpolate(f, [450, 540], [1.0, 1.075], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        }) *
          (1 - smoothQuint(clamp01((f - 536) / 16))) +
        1.0 * smoothQuint(clamp01((f - 536) / 16))
      : 1.0;

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {/* Stage A & B Base World (frames 438..634, covered cleanly by VariantShowcase circle-wipe at f 620..634) */}
      {f < 635 && (
        <AbsoluteFill
          style={{
            transform: `scale(${slowPush.toFixed(4)})`,
            transformOrigin: '50% 46%',
          }}
        >
          {/* Crossfading Warm Amber Studio Backdrop */}
          <AbsoluteFill
            style={{
              opacity: bgEnterU,
              background:
                'radial-gradient(ellipse 78% 52% at 50% 46%, #f8cf92 0%, #dca965 44%, #8d4222 86%, #4a2012 100%)',
            }}
          >
            <svg
              viewBox="0 0 840 440"
              style={{
                position: 'absolute',
                width: 980,
                left: '50%',
                top: '46%',
                transform: 'translate(-50%, -50%)',
                color: '#fff4df',
                opacity: 0.24 * (1 - meterShift * 0.6),
                overflow: 'visible',
              }}
              dangerouslySetInnerHTML={{__html: ORBIT}}
            />
          </AbsoluteFill>

          {/* Back-plane orbiting ingredients */}
          {f >= 446 && (
            <OrbitIngredientsElement
              f={f}
              centerX={bottleX}
              centerY={bottleY + 10}
              plane="back"
            />
          )}

          {/* Organic Warm Mist at Base of Bottle */}
          <div
            style={{
              position: 'absolute',
              left: bottleX - 360,
              top: bottleY + 210,
              width: 720,
              height: 220,
              borderRadius: '50%',
              background:
                'radial-gradient(ellipse at 50% 50%, rgba(255, 245, 226, 0.52) 0%, rgba(255, 226, 182, 0.22) 48%, transparent 75%)',
              filter: 'blur(26px)',
              transform: `translateX(${(Math.sin(f / 18) * 22).toFixed(1)}px) scaleX(${(1 + 0.08 * Math.cos(f / 22)).toFixed(3)})`,
              opacity: smoothQuint(clamp01((f - 446) / 18)) * (1 - meterShift * 0.45),
              pointerEvents: 'none',
            }}
          />

          {/* Single Shared-Element Hero Senja Bottle (100% opaque across handoff, zero ghosting!) */}
          <div
            style={{
              position: 'absolute',
              left: bottleX,
              top: bottleY,
              transform: 'translate(-50%, -50%)',
              filter: pushBlurPx > 0.25 ? `blur(${pushBlurPx.toFixed(2)}px)` : undefined,
            }}
          >
            <BottleElement
              f={f}
              weights={[1, 0, 0]}
              width={bottleWidth}
              tiltDeg={bottleTilt}
              bobAmplitude={f < 448 ? 2 : 8}
              glowOpacity={0.62 * bgEnterU}
            />
          </div>

          {/* Front-plane orbiting ingredients */}
          {f >= 446 && (
            <OrbitIngredientsElement
              f={f}
              centerX={bottleX}
              centerY={bottleY + 10}
              plane="front"
            />
          )}

          {/* Opening Kinetic Headline (15.0s - 18.0s, f 452..538): "Wangi tanah air, dibotolkan pelan-pelan." */}
          {f >= 450 && f < 548 && (
            <div
              style={{
                position: 'absolute',
                top: 185,
                left: 56,
                right: 56,
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <KineticWords
                f={f}
                startFrame={453}
                exitFrame={534}
                stagger={4}
                fontSize={74}
                color="#fff9f0"
                words={[
                  {text: 'Wangi'},
                  {text: 'tanah'},
                  {text: 'air,', italic: true, accent: '#ffe1a8', breakAfter: true},
                  {text: 'dibotolkan'},
                  {text: 'pelan-pelan.'},
                ]}
              />
            </div>
          )}

          {/* Locked Circular Meter Section Header (f 540..626) */}
          {f >= 538 && (
            <div
              style={{
                position: 'absolute',
                top: 215,
                left: 64,
                right: 64,
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <KineticWords
                f={f}
                startFrame={540}
                stagger={3}
                fontSize={68}
                color="#fff9f0"
                words={[
                  {text: 'Sekali'},
                  {text: 'semprot,'},
                  {text: 'awet', italic: true, accent: '#ffe1a8'},
                  {text: 'seharian.'},
                ]}
              />
            </div>
          )}

          {/* Circular Meter beside the Bottle (f 536..632) */}
          <CircularMeterElement f={f} />
        </AbsoluteFill>
      )}

      {/* Stage C: Circle-Wipe from Meter -> "50 ml", Outline "3", 3 Variants (f 620..726) */}
      <VariantShowcaseElement f={f} />

      {/* Stage D: Clean Cream Canvas + Curved SVG Path Notes (f 716..798) */}
      <NotesPathElement f={f} />

      {/* Stage E: Final NARA End Card Lockup + Authentic logo-bz.png (f 788..840) */}
      <EndLockupElement f={f} />
    </AbsoluteFill>
  );
};
