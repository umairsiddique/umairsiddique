// Generates personal social banners (and optionally public/og.png with --og)
// from assets/banner-master.jpg and assets/og.html using local Chrome/Chromium.
// Zero extra npm dependencies and zero hardcoded personal paths.
//
// Usage:
//   pnpm assets:build        # re-crop all banner JPEGs from assets/banner-master.jpg
//   pnpm assets:build -- --og # also re-render public/og.png from assets/og.html

import { execFileSync } from 'node:child_process';
import { access, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const assetsDir = join(root, 'assets');
const masterPath = join(assetsDir, 'banner-master.jpg');
const ogHtmlPath = join(assetsDir, 'og.html');
const ogOutPath = join(root, 'public', 'og.png');
const buildOg = process.argv.includes('--og');

const BANNERS = [
  { file: 'banner-linkedin-1584x396.jpg', width: 1584, height: 396 },
  { file: 'banner-x-1500x500.jpg', width: 1500, height: 500 },
  { file: 'banner-reddit-1920x384.jpg', width: 1920, height: 384 },
  { file: 'banner-youtube-2560x1440.jpg', width: 2560, height: 1440 },
];

async function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
  ].filter(Boolean);

  for (const candidate of candidates) {
    const exists = await access(candidate)
      .then(() => true)
      .catch(() => false);
    if (exists) return candidate;
  }

  for (const bin of ['google-chrome', 'chromium', 'chromium-browser']) {
    try {
      const resolved = execFileSync('which', [bin], { encoding: 'utf8' }).trim();
      if (resolved) return resolved;
    } catch {
      // Try next binary name.
    }
  }

  throw new Error(
    'Chrome/Chromium not found. Install Google Chrome or set CHROME_PATH to the executable path.',
  );
}

function commandExists(bin) {
  try {
    execFileSync('which', [bin], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

function convertPngToJpeg(pngPath, jpgPath) {
  if (process.platform === 'darwin' && commandExists('sips')) {
    execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '90', pngPath, '--out', jpgPath], {
      stdio: 'ignore',
    });
    return;
  }
  if (commandExists('ffmpeg')) {
    execFileSync('ffmpeg', ['-y', '-i', pngPath, '-q:v', '3', jpgPath], {
      stdio: 'ignore',
    });
    return;
  }
  throw new Error('No JPEG encoder found (expected macOS `sips` or `ffmpeg`).');
}

function readJpegDimensions(buf) {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) {
    throw new Error('Invalid JPEG signature.');
  }
  let offset = 2;
  while (offset + 9 < buf.length) {
    if (buf[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    const marker = buf[offset + 1];
    // Standalone markers without length field
    if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) {
      offset += 2;
      continue;
    }
    const length = buf.readUInt16BE(offset + 2);
    // SOF0 / SOF1 / SOF2 frame headers contain pixel dimensions
    if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
      return {
        height: buf.readUInt16BE(offset + 5),
        width: buf.readUInt16BE(offset + 7),
      };
    }
    offset += 2 + length;
  }
  throw new Error('JPEG SOF header not found.');
}

function readPngDimensions(buf) {
  const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (buf.length < 24 || !buf.subarray(0, 8).equals(PNG_SIG)) {
    throw new Error('Invalid PNG signature.');
  }
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
  };
}

function screenshotHtml(chrome, htmlUrl, outPng, width, height, { virtualTimeBudget } = {}) {
  const args = [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    `--window-size=${width},${height}`,
  ];
  if (virtualTimeBudget) {
    args.push(`--virtual-time-budget=${virtualTimeBudget}`);
  }
  args.push(`--screenshot=${outPng}`, htmlUrl);
  execFileSync(chrome, args, { stdio: 'ignore' });
}

await access(masterPath);
const chrome = await findChrome();
const workDir = await mkdtemp(join(tmpdir(), 'umair-assets-'));
const masterUrl = pathToFileURL(masterPath).href;

try {
  for (const { file, width, height } of BANNERS) {
    const htmlPath = join(workDir, `${width}x${height}.html`);
    const tmpPng = join(workDir, `${width}x${height}.png`);
    const outPath = join(assetsDir, file);
    const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      html, body { width: ${width}px; height: ${height}px; overflow: hidden; background: #141312; }
      img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 50%; display: block; }
    </style>
  </head>
  <body><img src="${masterUrl}" alt="" /></body>
</html>
`;
    await writeFile(htmlPath, html);
    screenshotHtml(chrome, pathToFileURL(htmlPath).href, tmpPng, width, height);
    const pngDims = readPngDimensions(await readFile(tmpPng));
    if (pngDims.width !== width || pngDims.height !== height) {
      throw new Error(
        `Unexpected rendered PNG size for ${file}: expected ${width}x${height}, got ${pngDims.width}x${pngDims.height}`,
      );
    }
    convertPngToJpeg(tmpPng, outPath);
    const jpgDims = readJpegDimensions(await readFile(outPath));
    if (jpgDims.width !== width || jpgDims.height !== height) {
      throw new Error(
        `Unexpected JPEG size for ${file}: expected ${width}x${height}, got ${jpgDims.width}x${jpgDims.height}`,
      );
    }
    console.log(`Generated assets/${file} (${jpgDims.width}x${jpgDims.height})`);
  }

  if (buildOg) {
    await access(ogHtmlPath);
    screenshotHtml(chrome, pathToFileURL(ogHtmlPath).href, ogOutPath, 1200, 630, {
      virtualTimeBudget: 2000,
    });
    const ogDims = readPngDimensions(await readFile(ogOutPath));
    if (ogDims.width !== 1200 || ogDims.height !== 630) {
      throw new Error(
        `Unexpected public/og.png size: expected 1200x630, got ${ogDims.width}x${ogDims.height}`,
      );
    }
    console.log(`Generated public/og.png (${ogDims.width}x${ogDims.height})`);
  }
} finally {
  await rm(workDir, { recursive: true, force: true });
}
