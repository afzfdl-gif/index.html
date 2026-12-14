import {mix, mixN} from './anim';

export const INK = '#281b14';
export const MUTED = '#654f43';
export const CREAM = '#fff8ed';
export const LINE = '#61402f36';
export const SERIF = 'Georgia, "Times New Roman", serif';
export const SANS = 'Arial, Helvetica, sans-serif';

export type Variant = {
  id: 'senja' | 'hujan' | 'malam';
  name: string;
  checkSub: string;
  price: number;
  desc: string;
  notes: [string, string, string];
  photos: [string, string, string];
  bottlePhoto: string;
  swatch: [string, string];
  pal: {
    page: string;
    tone: string;
    accent: string;
    halo: string;
    haloLight: string;
    gl: string;
    gm: string;
    gd: string;
    gk: string;
    lc: number;
  };
};

// Exact values and realistic photo assets from live nara-parfum/codex/index.html
export const V: Variant[] = [
  {
    id: 'senja',
    name: 'Senja',
    checkSub: 'amber hangat',
    price: 189000,
    desc: 'Bergamot, melati, cendana — hangat seperti jam lima sore.',
    notes: ['Bergamot', 'Melati', 'Cendana'],
    photos: ['photos/ing-bergamot.webp', 'photos/ing-melati.webp', 'photos/ing-cendana.webp'],
    bottlePhoto: 'photos/bottle-senja.webp',
    swatch: ['#f1b26d', '#ab4b27'],
    pal: {
      page: '#f8eee0',
      tone: '#b4552d',
      accent: '#833b22',
      halo: '#e9a364',
      haloLight: '#f9d9aa',
      gl: '#ffd797',
      gm: '#c97836',
      gd: '#b4552d',
      gk: '#582617',
      lc: 50,
    },
  },
  {
    id: 'hujan',
    name: 'Hujan',
    checkSub: 'sage segar',
    price: 179000,
    desc: 'Daun pandan, akar wangi, lumut — segar setelah gerimis.',
    notes: ['Pandan', 'Akar wangi', 'Lumut'],
    photos: ['photos/ing-pandan.webp', 'photos/ing-akar-wangi.webp', 'photos/ing-lumut.webp'],
    bottlePhoto: 'photos/bottle-hujan.webp',
    swatch: ['#bac893', '#4d6746'],
    pal: {
      page: '#edf0e3',
      tone: '#5d7951',
      accent: '#3b593b',
      halo: '#9daf7f',
      haloLight: '#dbe5b9',
      gl: '#dce3a6',
      gm: '#8c9a5b',
      gd: '#526844',
      gk: '#263e32',
      lc: 43,
    },
  },
  {
    id: 'malam',
    name: 'Malam',
    checkSub: 'ungu pekat',
    price: 219000,
    desc: 'Kopi arabika, vanila, gaharu — pekat untuk malam panjang.',
    notes: ['Kopi', 'Vanila', 'Gaharu'],
    photos: ['photos/ing-kopi.webp', 'photos/ing-vanila.webp', 'photos/ing-gaharu.webp'],
    bottlePhoto: 'photos/bottle-malam.webp',
    swatch: ['#c3a0ca', '#624578'],
    pal: {
      page: '#f0e8f1',
      tone: '#725286',
      accent: '#593b6e',
      halo: '#aa88b7',
      haloLight: '#e6c9e3',
      gl: '#e7c3d7',
      gm: '#8f6999',
      gd: '#604275',
      gk: '#35213f',
      lc: 57,
    },
  },
];

export const mixPal = (w: number[]) => {
  const k = (key: keyof Variant['pal']) => mixN(V.map((v) => v.pal[key] as string), w);
  const accent = k('accent');
  return {
    page: k('page'),
    tone: k('tone'),
    accent,
    halo: k('halo'),
    haloLight: k('haloLight'),
    gl: k('gl'),
    gm: k('gm'),
    gd: k('gd'),
    gk: k('gk'),
    lc: V.reduce((s, v, i) => s + v.pal.lc * w[i], 0),
    wordmark: mix(accent, INK, 0.22),
    outline: mix(accent, INK, 0.24),
    shadow: mix(accent, '#22100b', 0.3),
  };
};

export const rupiah = (n: number) => 'Rp' + new Intl.NumberFormat('id-ID').format(Math.round(n));
