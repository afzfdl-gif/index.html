import {Easing, interpolate, spring} from 'remotion';

export const FPS = 30;
const C = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Site easing --ease: cubic-bezier(.22,1,.36,1)
export const EO = Easing.bezier(0.22, 1, 0.36, 1);
export const ESETTLE = Easing.bezier(0.16, 1, 0.3, 1);
export const EIO = Easing.bezier(0.65, 0, 0.35, 1);
export const EI = Easing.bezier(0.55, 0, 0.85, 0.35);
export const LIN = (x: number) => x;

// Recipes from motion-graphics-studio references/motion.md:
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const easeOutCubic = (u: number) => {
  const t = clamp01(u);
  return 1 - (1 - t) ** 3;
};
export const smoothQuint = (u: number) => {
  const t = clamp01(u);
  return 6 * t ** 5 - 15 * t ** 4 + 10 * t ** 3;
};

export const unit = (f: number, a: number, b: number) =>
  b <= a ? (f >= b ? 1 : 0) : clamp01((f - a) / (b - a));

export const tw = (
  f: number,
  a: number,
  b: number,
  from: number,
  to: number,
  e: (x: number) => number = EO,
) => interpolate(f, [a, b], [from, to], {...C, easing: e});

export const pop = (f: number, start: number, damping = 13, stiffness = 175, mass = 0.85) =>
  spring({frame: f - start, fps: FPS, config: {damping, stiffness, mass}});

/**
 * Spring curve with explicit anticipation dip -> overshoot -> settle.
 * Returns ~0 before `start`, dips to `-dip` during anticipation, overshoots >1, settles at 1.0.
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
) => {
  const anti = opts?.antiFrames ?? 3;
  const dip = opts?.dip ?? 0.08;
  const damping = opts?.damping ?? 13;
  const stiffness = opts?.stiffness ?? 185;
  const mass = opts?.mass ?? 0.82;

  if (f < start) return 0;
  if (f < start + anti) {
    const u = (f - start) / Math.max(1, anti);
    return -dip * Math.sin(u * Math.PI);
  }
  return spring({
    frame: f - (start + anti),
    fps: FPS,
    config: {damping, stiffness, mass},
  });
};

// Blur-to-sharp entrance (rack focus)
export const enterBlur = (f: number, start: number, max = 12, dur = 8) =>
  interpolate(f - start, [0, dur], [max, 0], C);

const hex = (h: string) => {
  const s = h.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16));
};
const toHex = (n: number) =>
  Math.round(Math.max(0, Math.min(255, n)))
    .toString(16)
    .padStart(2, '0');

export const mixN = (cols: string[], w: number[]) => {
  const acc = [0, 0, 0];
  let sum = 0;
  cols.forEach((c, i) => {
    const rgb = hex(c);
    sum += w[i];
    for (let k = 0; k < 3; k++) acc[k] += rgb[k] * w[i];
  });
  return '#' + acc.map((v) => toHex(v / (sum || 1))).join('');
};

export const mix = (a: string, b: string, t: number) => mixN([a, b], [1 - t, t]);
