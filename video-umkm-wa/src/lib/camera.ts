import {EIO, EO, ESETTLE, smoothQuint, unit} from './anim';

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

/**
 * Master 450-frame (15.0s @ 30fps) single continuous 3D camera rig (zero hard cuts):
 * - 0..144   (Act 1 @ab.workss): Deliberate readable opening push on "UMKM lu masih ngandelin WA doang?"
 *            -> orange arrow impact settle -> gentle poised pull-back as 4 chat pills orbit in.
 * - 144..228 (Act 2 Orange Basket Suction & Morph): Subtle perspective tilt into the glowing 3D orange
 *            container as chat labels get sucked in -> steady readout on "Menu, harga, lokasi, order. Semua berantakan di chat."
 * - 228..356 (Act 3 Addx Studio Dark UI Grid): Continuous glide across the 4 illuminating dark UI cards
 *            (Menu -> Harga -> Lokasi -> Order) -> smooth pull-back revealing the full unified website grid.
 * - 356..450 (Act 4 B&Z Authentic Lockup): Gentle convergence push with overshoot & dignified editorial settle
 *            onto authentic logo-bz.png + "Website jadi 48 jam, mulai 200 ribu." + "B&Z Web Studio" + "WA 0821-1748-8321".
 */
const CAMERA_KEYS: Keyframe[] = [
  // Act 1A: Readable word-by-word opening ("UMKM lu masih ngandelin WA doang?")
  {f: 0,   x: 0,   y: 0,   scale: 1.000, rotX: 0.0, rotY: 0.0,  rotZ: 0.0},
  {f: 38,  x: -8,  y: 10,  scale: 1.038, rotX: 1.1, rotY: -1.2, rotZ: -0.35, ease: EIO},
  {f: 54,  x: 0,   y: 0,   scale: 1.012, rotX: 0.5, rotY: 0.4,  rotZ: 0.0,   ease: ESETTLE},

  // Act 1B: Poised float while 4 messy WA chat labels fly around headline
  {f: 96,  x: 6,   y: -8,  scale: 1.005, rotX: 1.2, rotY: 1.1,  rotZ: 0.25,  ease: EIO},
  {f: 132, x: 0,   y: -12, scale: 0.988, rotX: 1.8, rotY: -0.8, rotZ: -0.2,  ease: EIO},

  // Bridge 1->2 & Act 2: Perspective lean into the glowing 3D orange container suction
  {f: 156, x: 0,   y: -16, scale: 1.035, rotX: 4.2, rotY: 0.0,  rotZ: 0.0,   ease: EO},
  {f: 176, x: 0,   y: -4,  scale: 1.002, rotX: 2.2, rotY: 0.0,  rotZ: 0.0,   ease: ESETTLE},
  {f: 214, x: 0,   y: 0,   scale: 1.008, rotX: 2.0, rotY: -0.6, rotZ: 0.0,   ease: EIO},

  // Bridge 2->3: Container morphs/shrinks/blurs directly into Addx dark UI grid Card 1 (Menu)
  {f: 244, x: 46,  y: 22,  scale: 1.078, rotX: 3.4, rotY: -2.8, rotZ: -0.45, ease: ESETTLE},

  // Act 3: Slow, silky Addx camera glide across Harga -> Lokasi -> Order
  {f: 264, x: -46, y: 16,  scale: 1.078, rotX: 3.2, rotY: 2.8,  rotZ: 0.45,  ease: EIO},
  {f: 282, x: 42,  y: -28, scale: 1.072, rotX: 2.6, rotY: -2.4, rotZ: -0.35, ease: EIO},
  {f: 300, x: -42, y: -34, scale: 1.072, rotX: 2.4, rotY: 2.4,  rotZ: 0.35,  ease: EIO},

  // Act 3 Pull-back: Reveal complete harmonious website grid + kinetic typography
  {f: 328, x: 0,   y: 0,   scale: 1.000, rotX: 1.4, rotY: 0.0,  rotZ: 0.0,   ease: ESETTLE},
  {f: 352, x: 0,   y: 4,   scale: 0.996, rotX: 1.0, rotY: 0.0,  rotZ: 0.0,   ease: EIO},

  // Bridge 3->4 & Act 4: Grid converges into authentic logo-bz.png lockup (concise, snappy settle)
  {f: 374, x: 0,   y: 14,  scale: 1.036, rotX: 1.5, rotY: 0.0,  rotZ: 0.0,   ease: EO},
  {f: 396, x: 0,   y: 0,   scale: 1.000, rotX: 0.0, rotY: 0.0,  rotZ: 0.0,   ease: ESETTLE},

  // Final hold: subtle living micro-breath until f=450 (15.0s)
  {f: 450, x: 0,   y: -3,  scale: 1.012, rotX: 0.0, rotY: 0.0,  rotZ: 0.0,   ease: EIO},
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

  // Gentle organic camera breath, damped during final lockup so end card is razor crisp
  const floatDamp = 1 - smoothQuint(unit(f, 376, 404)) * 0.78;
  const floatX = Math.sin(f * 0.048) * 2.4 * floatDamp;
  const floatY = Math.cos(f * 0.041) * 2.8 * floatDamp;
  const floatRotZ = Math.sin(f * 0.035) * 0.2 * floatDamp;

  return {
    x: lerp(prev.x, next.x) + floatX,
    y: lerp(prev.y, next.y) + floatY,
    scale: lerp(prev.scale, next.scale),
    rotX: lerp(prev.rotX, next.rotX),
    rotY: lerp(prev.rotY, next.rotY),
    rotZ: lerp(prev.rotZ, next.rotZ) + floatRotZ,
  };
};
