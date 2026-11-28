import path from 'node:path';
import { Config } from '@remotion/cli/config';

const isAndroid = process.platform === 'android';
const prefix = process.env.PREFIX || '/data/user/0/com.agy/files/usr';

Config.setChromiumOpenGlRenderer(process.env.DISPLAY ? 'angle' : 'angle-egl');
Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);

if (isAndroid) {
  Config.setBrowserExecutable(path.join(prefix, 'bin', 'chromium-browser'));
  if (!prefix.includes('com.termux')) {
    Config.setBinariesDirectory(
      path.join(process.cwd(), 'node_modules', '@remotion', 'compositor-linux-arm64-gnu'),
    );
  }
}
