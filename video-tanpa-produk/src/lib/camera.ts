import {EIO, EO, ESETTLE, multiBeatPulse, smoothQuint, unit} from './anim';

export type CameraPose = {
  x: number;
  y: number;
  scale: number;
  rotX: number;
  rotY: number;
  rotZ: number;
};

type Keyframe = {
  f: number;
  x: number;
  y: number;
  scale: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  ease?: (u: number) => number;
};

const SOVRA_BEATS = [300, 315, 330, 345, 360, 375, 390, 405, 420, 435, 450];

/**
 * Master 600-frame continuous virtual 3D camera trajectory:
 * - 0..120   (Addx): Slow dolly on "Lu tau ga" -> stage flip settle on "video ini dibuat pake apa? After Effects?"
 *                    -> crisp push-punch & settle on "Bukan." -> pull-back into 3-dot collapse
 * - 120..300 (illdari / Calbby): Push into Search Bar -> pan-follow typing "Video ini dibuat dengan AI, bro."
 *                    -> pull-back 3D search-bar morph -> focus upper statement & toggle -> diagonal traverse
 *                    with directional overshoot & roll to Portal -> zoom-through portal
 * - 300..480 (Kenyset / Sovra): Floating 3D orbit with 120 BPM micro-breath on "Hi, kenalin, gw Fazrul."
 *                    -> shrink/blur convergence into (540, 790) core
 * - 480..600 (Miles Holden): Long ease-out pull-back & roll correction into authentic logo-bz.png lockup
 *                    + "Bikin konten & produk digital pakai AI, tanpa tampil wajah." end-card
 */
const CAMERA_KEYS: Keyframe[] = [
  // Act 1A: Dark opening hook ("Lu tau ga")
  {f: 0,   x: 0,   y: 0,    scale: 1.00, rotX: 0.0,  rotY: 0.0,  rotZ: 0.0},
  {f: 24,  x: 0,   y: -8,   scale: 1.07, rotX: 1.2,  rotY: -1.0, rotZ: 0.0,  ease: EIO},

  // Act 1B: Bright alabaster hook ("video ini dibuat pake apa? After Effects?")
  {f: 38,  x: 0,   y: 0,    scale: 1.00, rotX: 0.0,  rotY: 0.0,  rotZ: 0.0,  ease: ESETTLE},
  {f: 72,  x: -6,  y: -10,  scale: 1.06, rotX: 1.5,  rotY: 1.4,  rotZ: -0.4, ease: EIO},

  // Act 1C: Crisp centered punch & settle on giant "Bukan."
  {f: 84,  x: 14,  y: 0,    scale: 1.09, rotX: 0.0,  rotY: -1.6, rotZ: -0.5, ease: ESETTLE},
  {f: 106, x: 0,   y: 0,    scale: 0.98, rotX: 0.0,  rotY: 0.0,  rotZ: 0.0,  ease: EIO},

  // Bridge 1->2: "Bukan." collapses to 3 dots -> Calbby Search Bar in 3D perspective
  {f: 126, x: 0,   y: 22,   scale: 0.98, rotX: 6.5,  rotY: -5.5, rotZ: -0.8, ease: ESETTLE},

  // Act 2A: Push-in to Search Bar click (f146) & track typing "Video ini dibuat dengan AI, bro." (f150..178)
  {f: 147, x: 34,  y: 44,   scale: 1.12, rotX: 5.0,  rotY: -4.2, rotZ: -0.5, ease: EIO},
  {f: 178, x: -30, y: 44,   scale: 1.10, rotX: 4.5,  rotY: 3.8,  rotZ: 0.4,  ease: EIO},

  // Act 2B: Search Bar morphs in 3D into Fictional AI Motion Canvas (f186..204)
  {f: 202, x: 0,   y: 12,   scale: 0.95, rotX: 6.5,  rotY: -5.0, rotZ: -1.2, ease: ESETTLE},

  // Act 2C: Focus upper module ("Video ini dibuat dengan AI, bro." + toggle snap @ f212)
  {f: 215, x: -16, y: 185,  scale: 1.11, rotX: 5.0,  rotY: 4.2,  rotZ: -1.8, ease: EIO},

  // Act 2D: illdari diagonal traverse down to Portal node with pan overshoot & settle
  {f: 235, x: -46, y: -236, scale: 1.15, rotX: -3.5, rotY: -6.5, rotZ: -5.2, ease: EO},
  {f: 248, x: -6,  y: -212, scale: 1.10, rotX: -2.0, rotY: -2.5, rotZ: -3.4, ease: ESETTLE},

  // Act 2E -> Bridge 2->3: Ripple pulse (f252..282) then zoom-through portal into 3D space
  {f: 280, x: 0,   y: -210, scale: 1.16, rotX: -1.0, rotY: 0.0,  rotZ: -1.8, ease: EIO},
  {f: 304, x: 0,   y: 0,    scale: 1.00, rotX: 4.0,  rotY: -5.5, rotZ: 0.8,  ease: ESETTLE},

  // Act 3: Kenyset 3D forms + Sovra 120 BPM orbit ("Hi, kenalin, gw Fazrul.")
  {f: 332, x: -14, y: 8,    scale: 1.02, rotX: 3.2,  rotY: 5.5,  rotZ: -1.0, ease: EIO},
  {f: 360, x: 0,   y: -8,   scale: 0.99, rotX: -2.2, rotY: -3.2, rotZ: 0.5,  ease: EIO},
  {f: 396, x: 12,  y: -4,   scale: 1.02, rotX: 1.8,  rotY: 3.8,  rotZ: -0.6, ease: EIO},
  {f: 440, x: 0,   y: 34,   scale: 0.97, rotX: 3.0,  rotY: 0.0,  rotZ: 0.0,  ease: ESETTLE},

  // Bridge 3->4: Push gently into Unified Core at (540, 790) -> Wireframe -> Miles Holden pull-back settle
  {f: 472, x: 0,   y: 56,   scale: 1.12, rotX: 4.2,  rotY: -2.2, rotZ: -2.0, ease: EIO},
  {f: 516, x: 0,   y: 20,   scale: 1.04, rotX: 1.4,  rotY: 0.5,  rotZ: -0.4, ease: EO},
  {f: 544, x: 0,   y: 0,    scale: 1.00, rotX: 0.0,  rotY: 0.0,  rotZ: 0.0,  ease: ESETTLE},

  // Act 4 End-Card hold: subtle living micro-breath so frame never freezes dead
  {f: 600, x: 0,   y: -4,   scale: 1.015, rotX: 0.0, rotY: 0.0,  rotZ: 0.0,  ease: EIO},
];

export const getCameraPose = (f: number): CameraPose => {
  let prev = CAMERA_KEYS[0];
  let next = CAMERA_KEYS[CAMERA_KEYS.length - 1];

  for (let i = 0; i < CAMERA_KEYS.length - 1; i++) {
    if (f >= CAMERA_KEYS[i].f && f <= CAMERA_KEYS[i + 1].f) {
      prev = CAMERA_KEYS[i];
      next = CAMERA_KEYS[i + 1];
      break;
    }
  }
  if (f >= next.f) {
    prev = next;
  }

  const rawU = unit(f, prev.f, next.f);
  const easeFn = next.ease ?? smoothQuint;
  const u = easeFn(rawU);

  const lerp = (a: number, b: number) => a + (b - a) * u;

  // Perpetual subtle floating breath (damped down on final end-card so lockup is razor steady)
  const floatDamp = 1 - smoothQuint(unit(f, 518, 550)) * 0.75;
  const floatX = Math.sin(f * 0.052) * 3.0 * floatDamp;
  const floatY = Math.cos(f * 0.044) * 3.6 * floatDamp;
  const floatRotZ = Math.sin(f * 0.037) * 0.26 * floatDamp;

  // Subtle 120 BPM Sovra camera beat breath during Act 3 (frames 300..455)
  const act3Weight = smoothQuint(unit(f, 296, 310)) * (1 - smoothQuint(unit(f, 446, 466)));
  const beatZoom = multiBeatPulse(f, SOVRA_BEATS, 12) * 0.018 * act3Weight;

  return {
    x: lerp(prev.x, next.x) + floatX,
    y: lerp(prev.y, next.y) + floatY,
    scale: lerp(prev.scale, next.scale) + beatZoom,
    rotX: lerp(prev.rotX, next.rotX),
    rotY: lerp(prev.rotY, next.rotY),
    rotZ: lerp(prev.rotZ, next.rotZ) + floatRotZ,
  };
};
