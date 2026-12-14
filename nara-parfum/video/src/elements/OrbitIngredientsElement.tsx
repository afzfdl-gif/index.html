import React from 'react';
import {IngredientElement} from './IngredientElement';
import {clamp01, smoothQuint} from '../lib/anim';

type Props = {
  f: number;
  centerX: number;
  centerY: number;
  plane: 'back' | 'front';
  fadeOutStart?: number;
};

const ITEMS = [
  {
    photo: 'photos/ing-bergamot.webp',
    role: 'Top',
    name: 'Bergamot',
    baseAngle: 2.82, // Upper-left front arc -> stays clearly left of bottle
    startFrame: 448,
    size: 174,
    roll: 8,
    yBias: -135,
  },
  {
    photo: 'photos/ing-melati.webp',
    role: 'Heart',
    name: 'Melati',
    baseAngle: 0.18, // Right-middle front arc -> clearly right of bottle
    startFrame: 453,
    size: 172,
    roll: -7,
    yBias: -10,
  },
  {
    photo: 'photos/ing-cendana.webp',
    role: 'Base',
    name: 'Cendana',
    baseAngle: 2.18, // Lower-left foreground arc -> clearly visible below-left of bottle
    startFrame: 458,
    size: 176,
    roll: 6,
    yBias: 245,
  },
];

/**
 * 3D elliptical orbit of the 3 authentic Senja ingredient photos around the floating hero bottle.
 * Spaced cleanly in 3D depth so all 3 photos and chips remain clearly visible throughout 15s-18s.
 */
export const OrbitIngredientsElement: React.FC<Props> = ({
  f,
  centerX,
  centerY,
  plane,
  fadeOutStart = 534,
}) => {
  const fadeOut = smoothQuint(clamp01((f - fadeOutStart) / 14));
  if (fadeOut >= 0.999) return null;

  // Gentle 0.48 rad orbital sweep over 90 frames so silhouettes never collide behind bottle neck
  const omega = ((f - 446) / 90) * 0.48;
  const tiltRad = (-11 * Math.PI) / 180;
  const cosT = Math.cos(tiltRad);
  const sinT = Math.sin(tiltRad);

  return (
    <>
      {ITEMS.map((item, idx) => {
        const expand = smoothQuint(clamp01((f - item.startFrame) / 18));
        const theta = item.baseAngle + omega * (idx === 1 ? -0.85 : 1);
        const z = Math.sin(theta);
        const isFront = z >= -0.05;
        if ((plane === 'front') !== isFront) return null;

        const rx = 358 * expand * (1 + fadeOut * 0.22);
        const ry = 95 * expand;
        const ex = Math.cos(theta) * rx;
        const ey = Math.sin(theta) * ry;

        const x = centerX + ex * cosT - ey * sinT;
        const y = centerY + ex * sinT + ey * cosT + item.yBias * expand;

        const depthScale = 0.88 + 0.18 * ((z + 1) / 2);
        const dof = z > 0.86 ? (z - 0.86) * 5 : z < -0.65 ? (-0.65 - z) * 4 : 0;

        return (
          <div
            key={item.name}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              transform: `translate(-50%, -50%) scale(${depthScale.toFixed(4)})`,
              opacity: 1 - fadeOut,
              pointerEvents: 'none',
            }}
          >
            <IngredientElement
              f={f}
              startFrame={item.startFrame}
              photo={item.photo}
              roleLabel={item.role}
              nameLabel={item.name}
              size={item.size}
              floatPeriod={6.4 + idx * 0.8}
              floatPhase={idx * 1.7}
              floatRoll={item.roll}
              dofBlurPx={dof}
            />
          </div>
        );
      })}
    </>
  );
};
