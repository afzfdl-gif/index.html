import {continueRender, delayRender, staticFile} from 'remotion';

export const SANS = '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
export const SERIF = '"Instrument Serif", Georgia, serif';
export const MONO = '"JetBrains Mono", monospace';
export const HAND = '"Caveat", cursive';

type FontSpec = {
  family: string;
  file: string;
  weight: string;
  style: string;
};

const FONT_SPECS: FontSpec[] = [
  {family: 'Plus Jakarta Sans', file: 'fonts/PlusJakartaSans-400-normal.woff2', weight: '400', style: 'normal'},
  {family: 'Plus Jakarta Sans', file: 'fonts/PlusJakartaSans-500-normal.woff2', weight: '500', style: 'normal'},
  {family: 'Plus Jakarta Sans', file: 'fonts/PlusJakartaSans-600-normal.woff2', weight: '600', style: 'normal'},
  {family: 'Plus Jakarta Sans', file: 'fonts/PlusJakartaSans-600-italic.woff2', weight: '600', style: 'italic'},
  {family: 'Plus Jakarta Sans', file: 'fonts/PlusJakartaSans-700-normal.woff2', weight: '700', style: 'normal'},
  {family: 'Plus Jakarta Sans', file: 'fonts/PlusJakartaSans-800-normal.woff2', weight: '800', style: 'normal'},
  {family: 'Instrument Serif', file: 'fonts/InstrumentSerif-400-normal.woff2', weight: '400', style: 'normal'},
  {family: 'Instrument Serif', file: 'fonts/InstrumentSerif-400-italic.woff2', weight: '400', style: 'italic'},
  {family: 'JetBrains Mono', file: 'fonts/JetBrainsMono-400-normal.woff2', weight: '400', style: 'normal'},
  {family: 'JetBrains Mono', file: 'fonts/JetBrainsMono-500-normal.woff2', weight: '500', style: 'normal'},
  {family: 'JetBrains Mono', file: 'fonts/JetBrainsMono-600-normal.woff2', weight: '600', style: 'normal'},
  {family: 'Caveat', file: 'fonts/Caveat-500-normal.woff2', weight: '500', style: 'normal'},
  {family: 'Caveat', file: 'fonts/Caveat-600-normal.woff2', weight: '600', style: 'normal'},
];

let loadedPromise: Promise<void> | null = null;

export const ensureFontsLoaded = (): void => {
  if (typeof document === 'undefined' || loadedPromise) {
    return;
  }
  const handle = delayRender('load-local-woff2-fonts');
  loadedPromise = Promise.all(
    FONT_SPECS.map(async (spec) => {
      const face = new FontFace(spec.family, `url(${staticFile(spec.file)})`, {
        weight: spec.weight,
        style: spec.style,
      });
      const loaded = await face.load();
      document.fonts.add(loaded);
    }),
  )
    .then(() => {
      continueRender(handle);
    })
    .catch((err) => {
      console.error('Font load failed:', err);
      continueRender(handle);
    });
};
