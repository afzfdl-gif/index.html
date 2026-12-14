import {Easing, interpolate, spring} from 'remotion';

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_FRAMES = 600;

export const CLAMP = {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
} as const;

export const EO = Easing.bezier(0.22, 1, 0.36, 1);
export const ESETTLE = Easing.bezier(0.16, 1, 0.3, 1);
export const EIO = Easing.bezier(0.65, 0, 0.35, 1);
export const EI = Easing.bezier(0.55, 0, 0.85, 0.35);

export const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const unit = (f: number, start: number, end: number): number =>
  end <= start ? (f >= end ? 1 : 0) : clamp01((f - start) / (end - start));

export const smoothQuint = (u: number): number => {
  const t = clamp01(u);
  return 6 * t ** 5 - 15 * t ** 4 + 10 * t ** 3;
};

export const easeOutCubic = (u: number): number => {
  const t = clamp01(u);
  return 1 - (1 - t) ** 3;
};

export const easeOutQuart = (u: number): number => {
  const t = clamp01(u);
  return 1 - (1 - t) ** 4;
};

export const tw = (
  f: number,
  a: number,
  b: number,
  from: number,
  to: number,
  easing: (x: number) => number = EO,
): number => interpolate(f, [a, b], [from, to], {...CLAMP, easing});

/**
 * Spring curve with explicit anticipation dip -> overshoot -> clean settle at 1.0.
 */
export const springAnticipate = (
  f: number,
  start: number,
  opts?: {
    antiFrames?: number;
    dip?: number;
    damping?: number;
    stiffness?: number;
    mass?: number;
  },
): number => {
  const anti = opts?.antiFrames ?? 2;
  const dip = opts?.dip ?? 0.065;
  const damping = opts?.damping ?? 13.5;
  const stiffness = opts?.stiffness ?? 190;
  const mass = opts?.mass ?? 0.82;

  if (f < start) return 0;
  if (anti > 0 && f < start + anti) {
    const u = (f - start) / anti;
    return -dip * Math.sin(u * Math.PI);
  }
  return spring({
    frame: f - (start + anti),
    fps: FPS,
    config: {damping, stiffness, mass},
  });
};

/**
 * Soft Addx-style word spring (clean deceleration with minimal overshoot for editorial dignity).
 */
export const springEditorial = (
  f: number,
  start: number,
  damping = 16.5,
  stiffness = 185,
  mass = 0.84,
): number => {
  if (f < start) return 0;
  return spring({
    frame: f - start,
    fps: FPS,
    config: {damping, stiffness, mass},
  });
};

/**
 * Directional rack-focus blur -> sharp 0px.
 */
export const enterBlur = (f: number, start: number, maxBlur = 13, dur = 8): number =>
  interpolate(f - start, [0, dur], [maxBlur, 0], CLAMP);

/**
 * 120 BPM beat pulse (1 beat = 15 frames @ 30fps).
 * Fast attack (2 frames) and smooth exponential decay over `decayFrames`.
 */
export const beatImpulse = (f: number, beatFrame: number, decayFrames = 13): number => {
  const df = f - beatFrame;
  if (df < 0 || df > decayFrames) return 0;
  if (df < 2) return df / 2;
  const u = (df - 2) / Math.max(1, decayFrames - 2);
  return Math.pow(1 - u, 2.2);
};

/**
 * Summed beat pulse across an array of beat frame markers.
 */
export const multiBeatPulse = (f: number, beats: number[], decayFrames = 12): number => {
  let acc = 0;
  for (const b of beats) {
    acc = Math.max(acc, beatImpulse(f, b, decayFrames));
  }
  return acc;
};

const parseHex = (h: string): [number, number, number] => {
  const s = h.replace('#', '');
  return [
    parseInt(s.slice(0, 2), 16),
    parseInt(s.slice(2, 4), 16),
    parseInt(s.slice(4, 6), 16),
  ];
};

const byteHex = (n: number): string =>
  Math.round(Math.max(0, Math.min(255, n)))
    .toString(16)
    .padStart(2, '0');

export const mix = (hexA: string, hexB: string, t: number): string => {
  const u = clamp01(t);
  const a = parseHex(hexA);
  const b = parseHex(hexB);
  return (
    '#' +
    byteHex(a[0] + (b[0] - a[0]) * u) +
    byteHex(a[1] + (b[1] - a[1]) * u) +
    byteHex(a[2] + (b[2] - a[2]) * u)
  );
};
