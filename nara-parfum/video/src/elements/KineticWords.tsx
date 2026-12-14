import React from 'react';
import {clamp01, enterBlur, smoothQuint, springAnticipate} from '../lib/anim';
import {INK, SERIF} from '../lib/variants';

export type WordToken = {
  text: string;
  italic?: boolean;
  accent?: string;
  breakAfter?: boolean;
};

type Props = {
  f: number;
  startFrame: number;
  exitFrame?: number;
  words: WordToken[];
  stagger?: number;
  fontSize?: number;
  lineHeight?: number;
  color?: string;
  align?: 'center' | 'left';
  fontFamily?: string;
  letterSpacing?: string;
  maxWidth?: number;
};

/**
 * Kinetic typography animated WORD BY WORD:
 * Each word has its own anticipation dip, spring overshoot, tilt settle, and rack-focus blur.
 */
export const KineticWords: React.FC<Props> = ({
  f,
  startFrame,
  exitFrame,
  words,
  stagger = 3,
  fontSize = 66,
  lineHeight = 1.06,
  color = INK,
  align = 'center',
  fontFamily = SERIF,
  letterSpacing = '-0.035em',
  maxWidth = 940,
}) => {
  const exitU = exitFrame !== undefined ? smoothQuint(clamp01((f - exitFrame) / 10)) : 0;
  if (exitU >= 0.999) return null;

  // Group into lines when breakAfter is set
  const lines: {word: WordToken; idx: number}[][] = [[]];
  words.forEach((w, idx) => {
    lines[lines.length - 1].push({word: w, idx});
    if (w.breakAfter && idx < words.length - 1) lines.push([]);
  });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: align === 'center' ? 'center' : 'flex-start',
        textAlign: align,
        maxWidth,
        gap: Math.round(fontSize * 0.08),
        transform: `translateY(${(-26 * exitU).toFixed(2)}px) scale(${(1 - 0.05 * exitU).toFixed(4)})`,
        opacity: 1 - exitU,
        filter: exitU > 0.02 ? `blur(${(exitU * 10).toFixed(2)}px)` : undefined,
      }}
    >
      {lines.map((line, li) => (
        <div
          key={li}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: align === 'center' ? 'center' : 'flex-start',
            columnGap: Math.round(fontSize * 0.24),
            rowGap: Math.round(fontSize * 0.06),
            lineHeight,
          }}
        >
          {line.map(({word, idx}) => {
            const ws = startFrame + idx * stagger;
            const s = springAnticipate(f, ws, {
              antiFrames: 2,
              dip: 0.07,
              damping: 13,
              stiffness: 195,
              mass: 0.78,
            });
            const vis = clamp01((f - ws + 1) / 4);
            const y = (1 - s) * (fontSize * 0.52);
            const sc = 0.84 + 0.16 * s;
            const rot = (1 - s) * (idx % 2 === 0 ? 3.5 : -3.2);
            const blur = enterBlur(f, ws, 11, 7);

            return (
              <span
                key={idx}
                style={{
                  display: 'inline-block',
                  fontFamily,
                  fontSize,
                  fontWeight: 400,
                  fontStyle: word.italic ? 'italic' : 'normal',
                  letterSpacing,
                  color: word.accent ?? color,
                  opacity: vis,
                  transform: `translate3d(0, ${y.toFixed(2)}px, 0) scale(${sc.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`,
                  filter: blur > 0.2 ? `blur(${blur.toFixed(2)}px)` : undefined,
                  transformOrigin: '50% 75%',
                  willChange: 'transform, opacity, filter',
                }}
              >
                {word.text}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};
