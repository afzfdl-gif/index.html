import fs from 'node:fs';
import {Config} from '@remotion/cli/config';

const localCachedChrome =
  'C:/Users/AL Farizy Faidillah/.gemini/antigravity/scratch/fazrul-motion-remotion/node_modules/.remotion/chrome-headless-shell/win64/chrome-headless-shell-win64/chrome-headless-shell.exe';

if (fs.existsSync(localCachedChrome)) {
  Config.setBrowserExecutable(localCachedChrome);
}

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
Config.setJpegQuality(94);
