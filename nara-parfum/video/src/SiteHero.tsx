import React from 'react';
import {Img, interpolate, staticFile} from 'remotion';
import {ARROW, ORBIT} from './lib/svg';
import {INK, LINE, MUTED, SANS, SERIF, V, mixPal, rupiah} from './lib/variants';

/**
 * Faithful 1:1 rebuild of the LIVE https://afzfdl-gif.github.io/index.html/nara-parfum/codex/
 * mobile layout (390px design width), upgraded with the exact 3 realistic bottle photos
 * and 9 realistic ingredient photos from commit f63da3e.
 *
 * Bottle center inside SiteHero coordinate space (390 x height):
 *   x = 16 + 358 * 0.5 = 195
 *   y = 126 + 436 * 0.48 = 335.28
 *   bottle box = 183 x 285 (photo inset: 4% top, height 90% => photo height 256.5, center y = 332.4)
 */
export const SITE_W = 390;
export const STAGE = {top: 126, left: 16, w: 358, h: 436};
export const BOTTLE = {w: 183, h: 285};
export const SITE_BOTTLE_ANCHOR = {
  cx: 195,
  cy: 332.4,
  photoW: 153.7, // 256.5 * (546 / 900) due to object-fit: contain inside 183 x 256.5
  photoH: 256.5,
};

type Props = {
  f: number;
  w: [number, number, number]; // variant weights [senja, hujan, malam]
  price: number;
  height: number;
  flash?: number;
  hideBottle?: boolean; // used during shared-element handoff if needed
};

const NOTE_CFG = [
  {key: 'top', label: 'Top', period: 7.6, phase: -1.4, roll: 7},
  {key: 'heart', label: 'Heart', period: 9.2, phase: -5, roll: -8},
  {key: 'base', label: 'Base', period: 8.4, phase: -3.2, roll: 6},
];

const floatAt = (t: number, period: number, phase: number, roll: number) => {
  const p = ((((t - phase) / period) % 1) + 1) % 1;
  const sway = 3;
  const rise = -9;
  const ease = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * x);
  const k = [
    {p: 0, x: 0, y: 3, r: -0.5 * roll},
    {p: 0.48, x: sway, y: rise, r: roll},
    {p: 0.78, x: -0.45 * sway, y: -3, r: 0},
    {p: 1, x: 0, y: 3, r: -0.5 * roll},
  ];
  let i = 0;
  while (i < k.length - 2 && p > k[i + 1].p) i++;
  const a = k[i];
  const b = k[i + 1];
  const q = ease((p - a.p) / (b.p - a.p));
  return {
    x: a.x + (b.x - a.x) * q,
    y: a.y + (b.y - a.y) * q,
    r: a.r + (b.r - a.r) * q,
  };
};

export const SiteHero: React.FC<Props> = ({
  f,
  w,
  price,
  height,
  flash = 1,
  hideBottle = false,
}) => {
  const p = mixPal(w);
  const cur = w.indexOf(Math.max(...w));
  const v = V[cur];
  const t = f / 30;
  const lev = -5 + 5 * Math.cos((2 * Math.PI * t) / 8);
  const lc = p.lc;

  return (
    <div
      style={{
        position: 'relative',
        width: SITE_W,
        height,
        overflow: 'hidden',
        background: p.page,
        color: INK,
        fontFamily: SERIF,
      }}
    >
      {/* .hero-light */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: SITE_W,
          height: 752,
          background: `radial-gradient(ellipse 78% 37% at ${lc}% 40%, ${p.haloLight}, transparent 100%), radial-gradient(ellipse 130% 52% at ${lc}% 45%, ${p.halo}, ${p.page} 94%)`,
        }}
      />

      {/* nav */}
      <div
        style={{
          position: 'absolute',
          top: 12,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: 13,
          padding: '5px 6px 5px 12px',
          borderRadius: 100,
          border: '1px solid #fff9efde',
          background: '#fff7ebe6',
          boxShadow: 'inset 0 1px 1px #fff9, 0 8px 28px #38201218',
          whiteSpace: 'nowrap',
        }}
      >
        <span style={{font: `700 15.5px ${SERIF}`, letterSpacing: '.13em'}}>NARA</span>
        {['Varian', 'Bahan', 'FAQ'].map((l) => (
          <span
            key={l}
            style={{
              font: `700 9.1px ${SANS}`,
              letterSpacing: '.075em',
              textTransform: 'uppercase',
            }}
          >
            {l}
          </span>
        ))}
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '10px 11px',
            borderRadius: 100,
            background: '#2e2019',
            color: '#fff6e9',
            font: `700 9.1px ${SANS}`,
            letterSpacing: '.075em',
            textTransform: 'uppercase',
          }}
        >
          Pesan
          <svg
            viewBox="0 0 12 12"
            width={10}
            height={10}
            dangerouslySetInnerHTML={{__html: ARROW}}
          />
        </span>
      </div>

      {/* hero intro */}
      <div style={{position: 'absolute', top: 83, left: 0, width: SITE_W, textAlign: 'center'}}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 12,
            color: p.accent,
            font: `700 10.56px/1.4 ${SANS}`,
            letterSpacing: '.24em',
            textTransform: 'uppercase',
          }}
        >
          <span style={{width: 21, height: 1, background: 'currentColor', opacity: 0.48}} />
          Parfum Nusantara
          <span style={{width: 21, height: 1, background: 'currentColor', opacity: 0.48}} />
        </div>
        <div style={{color: MUTED, fontSize: 15.5, fontStyle: 'italic', marginTop: 7}}>
          Wangi tanah air, dibotolkan pelan-pelan.
        </div>
      </div>

      {/* stage */}
      <div
        style={{
          position: 'absolute',
          top: STAGE.top,
          left: STAGE.left,
          width: STAGE.w,
          height: STAGE.h,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '12%',
            left: '50%',
            transform: 'translateX(-50%)',
            color: p.wordmark,
            opacity: 0.92,
            whiteSpace: 'nowrap',
            font: `400 101.8px/.92 ${SERIF}`,
            letterSpacing: '-.105em',
            paddingRight: '.105em',
          }}
        >
          <span>N</span>
          <span style={{color: 'transparent', WebkitTextStroke: `1px ${p.outline}`}}>A</span>
          <span>R</span>
          <span>A</span>
        </div>

        <svg
          viewBox="0 0 840 440"
          style={{
            position: 'absolute',
            width: STAGE.w,
            top: '46%',
            left: '50%',
            transform: 'translate(-50%,-50%)',
            color: p.accent,
            opacity: 0.46,
            overflow: 'visible',
          }}
          dangerouslySetInnerHTML={{__html: ORBIT}}
        />

        {/* Realistic bottle photos */}
        {!hideBottle && (
          <div
            style={{
              position: 'absolute',
              top: '48%',
              left: '50%',
              width: BOTTLE.w,
              height: BOTTLE.h,
              transform: 'translate(-50%,-50%)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: '14%',
                bottom: '-1%',
                width: '72%',
                height: '7%',
                borderRadius: '50%',
                background: p.shadow,
                opacity: 0.45,
                filter: 'blur(10px)',
              }}
            />
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                transform: `translateY(${lev.toFixed(2)}px)`,
                filter: 'drop-shadow(10px 16px 10px #38221839)',
              }}
            >
              {V.map((vv, idx) => {
                const op = Math.max(0, Math.min(1, w[idx]));
                if (op < 0.005) return null;
                return (
                  <Img
                    key={vv.id}
                    src={staticFile(vv.bottlePhoto)}
                    style={{
                      position: 'absolute',
                      top: '4%',
                      left: 0,
                      width: '100%',
                      height: '90%',
                      objectFit: 'contain',
                      opacity: op,
                    }}
                  />
                );
              })}
            </div>
          </div>
        )}

        {/* 3 Realistic ingredient notes */}
        {NOTE_CFG.map((n, i) => {
          const pos: React.CSSProperties =
            i === 0
              ? {left: '1%', top: '22%'}
              : i === 1
                ? {right: 0, top: '36%'}
                : {left: '4%', bottom: '12%'};
          const fl = floatAt(t, n.period, n.phase, n.roll);
          return (
            <div
              key={n.key}
              style={{
                position: 'absolute',
                ...pos,
                width: 89.7,
                display: 'grid',
                justifyItems: 'center',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  width: 89.7,
                  height: 75.7,
                  filter: 'drop-shadow(4px 5px 5px #40271440)',
                  transform: `translate(${fl.x.toFixed(2)}px, ${fl.y.toFixed(2)}px) rotate(${fl.r.toFixed(2)}deg)`,
                }}
              >
                {V.map((vv, k) => {
                  const ww = Math.max(0, Math.min(1, w[k]));
                  if (ww < 0.005) return null;
                  const ty = 16 * (1 - ww);
                  const r = -9 * (1 - ww);
                  const s = 0.78 + 0.22 * ww;
                  return (
                    <Img
                      key={vv.id}
                      src={staticFile(vv.photos[i])}
                      style={{
                        position: 'absolute',
                        top: '3%',
                        left: '8%',
                        width: '84%',
                        height: '90%',
                        objectFit: 'contain',
                        opacity: Math.min(1, ww * 1.15),
                        transform: `translateY(${ty.toFixed(1)}px) rotate(${r.toFixed(1)}deg) scale(${s.toFixed(3)})`,
                      }}
                    />
                  );
                })}
              </div>
              <div
                style={{
                  display: 'grid',
                  justifyItems: 'center',
                  gap: 4,
                  padding: '5px 9px',
                  borderRadius: 40,
                  background: '#fff8eced',
                  border: '1px solid #fff8ec',
                  boxShadow: '0 4px 14px #3c201f16',
                  color: MUTED,
                  font: `700 8.16px/1 ${SANS}`,
                  letterSpacing: '.08em',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                }}
              >
                <span>{n.label}</span>
                <b style={{color: p.accent, opacity: 0.35 + 0.65 * flash}}>{v.notes[i]}</b>
              </div>
            </div>
          );
        })}

        <div
          style={{
            position: 'absolute',
            right: '2%',
            bottom: '13%',
            color: INK,
            padding: '7px 0',
            borderBottom: `1px solid ${LINE}`,
            font: `700 8.32px/1 ${SANS}`,
            letterSpacing: '.055em',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
          }}
        >
          <strong style={{color: p.accent}}>12 jam</strong> · Tahan lama
        </div>
      </div>

      {/* variant panel */}
      <div
        style={{
          position: 'absolute',
          top: 562,
          left: 16,
          width: 358,
          boxSizing: 'border-box',
          padding: '11px 12px 14px',
          borderRadius: 15,
          border: '1px solid #fff9edd9',
          background: '#fff9efea',
          boxShadow: '0 13px 36px #57301916, inset 0 1px 0 #fff9',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '12px 8px',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            gridColumn: '1 / -1',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 10,
            borderBottom: `1px solid ${LINE}`,
            paddingBottom: 8,
          }}
        >
          <span
            style={{
              color: p.accent,
              font: `700 9.6px/1.4 ${SANS}`,
              letterSpacing: '.19em',
              textTransform: 'uppercase',
            }}
          >
            Pilih varian
          </span>
          <div style={{display: 'flex', alignItems: 'center', gap: 6}}>
            {V.map((vv, k) => (
              <div
                key={vv.id}
                style={{
                  minWidth: 48,
                  minHeight: 48,
                  display: 'grid',
                  justifyItems: 'center',
                  placeContent: 'center',
                  gap: 6,
                  color: k === cur ? INK : MUTED,
                  font: `700 9.44px ${SANS}`,
                  letterSpacing: '.075em',
                  textTransform: 'uppercase',
                }}
              >
                <span
                  style={{
                    display: 'block',
                    width: 21,
                    height: 21,
                    borderRadius: '50%',
                    background: `linear-gradient(145deg, ${vv.swatch[0]}, ${vv.swatch[1]})`,
                    boxShadow: 'inset 0 1px 2px #ffeece91, 0 3px 7px #32160e25',
                    outline: `1px solid ${k === cur ? INK : 'transparent'}`,
                    outlineOffset: 3,
                  }}
                />
                {vv.name}
              </div>
            ))}
          </div>
        </div>
        <div style={{minWidth: 0, opacity: 0.35 + 0.65 * flash}}>
          <div
            style={{
              fontSize: 30.4,
              fontWeight: 400,
              lineHeight: 0.99,
              letterSpacing: '-.04em',
              color: p.accent,
            }}
          >
            {v.name}
          </div>
          <div
            style={{
              fontSize: 12.8,
              fontStyle: 'italic',
              lineHeight: 1.38,
              marginTop: 6,
              color: MUTED,
            }}
          >
            {v.desc}
          </div>
        </div>
        <div style={{textAlign: 'right'}}>
          <div
            style={{
              color: INK,
              fontSize: 16.8,
              lineHeight: 1.05,
              paddingBottom: 9,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {rupiah(price)}{' '}
            <small style={{color: MUTED, font: `11.5px ${SANS}`}}>· 50 ml</small>
          </div>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 4,
              minHeight: 42,
              padding: '8px 9px',
              boxSizing: 'border-box',
              borderRadius: 100,
              background: '#2e2019',
              color: '#fff6e9',
              font: `700 8.8px ${SANS}`,
              letterSpacing: '.025em',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}
          >
            Pesan via WhatsApp
            <svg
              viewBox="0 0 12 12"
              width={10}
              height={10}
              dangerouslySetInnerHTML={{__html: ARROW}}
            />
          </span>
        </div>
      </div>

      {/* marquee */}
      {height > 752 && (
        <div
          style={{
            position: 'absolute',
            top: 752,
            left: 0,
            width: SITE_W,
            overflow: 'hidden',
            borderTop: `1px solid ${LINE}`,
            borderBottom: `1px solid ${LINE}`,
            padding: '15px 0',
            color: p.accent,
            background: '#fff8ee6b',
          }}
        >
          <div
            style={{
              display: 'flex',
              width: 'max-content',
              transform: `translateX(${-interpolate(f, [0, 840], [0, 540])}px)`,
              font: `700 10.9px ${SANS}`,
              letterSpacing: '.25em',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}
          >
            {'Senja　✦　Hujan　✦　Malam　✦　Bahan alami　✦　Batch kecil　✦　Isi ulang　✦　'.repeat(
              3,
            )}
          </div>
        </div>
      )}
    </div>
  );
};
