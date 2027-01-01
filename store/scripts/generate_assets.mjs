/**
 * Bespoke Steinway Ebony & Hammer Brass Store Assets Generator.
 *
 * Renders high-resolution vector artwork via Headless Chrome (CDP) and
 * exports exact Apple App Store / Google Play / iOS xcassets / Android mipmap
 * PNGs via Python Pillow (strict 24-bit RGB no-alpha for Store & iOS icons).
 */

import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..', '..');
const ASSETS_DIR = path.join(REPO_ROOT, 'store', 'assets');
const TMP_DIR = path.join(REPO_ROOT, 'store', 'scripts', '.tmp-assets');
const CDP_PORT = 9251;

fs.mkdirSync(ASSETS_DIR, { recursive: true });
fs.mkdirSync(TMP_DIR, { recursive: true });

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);

const CHROME = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
if (!CHROME) {
  console.error('Chrome executable not found.');
  process.exit(1);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForHttp(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(url);
      if (r.ok) return true;
    } catch {
      // retry
    }
    await sleep(150);
  }
  throw new Error(`Timeout waiting for ${url}`);
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.ready = new Promise((res, rej) => {
      this.ws.onopen = res;
      this.ws.onerror = rej;
    });
    this.ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { res, rej } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) rej(new Error(msg.error.message));
        else res(msg.result);
      }
    };
  }
  async send(method, params = {}) {
    await this.ready;
    const id = ++this.id;
    return new Promise((res, rej) => {
      this.pending.set(id, { res, rej });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  close() {
    this.ws.close();
  }
}

/**
 * Generates SVG/HTML for the bespoke Klawisz App Icon.
 * - `mode === 'full'`: full-bleed Steinway Ebony #12110f background (iOS 1024, Google Play 512, legacy Android)
 * - `mode === 'foreground'`: transparent background with motif centered strictly inside Android 66/108 adaptive safe zone
 */
function buildIconHtml(mode = 'full') {
  const isFg = mode === 'foreground';
  const scale = isFg ? 0.63 : 1.02;
  const bgStyle = isFg
    ? 'background: transparent;'
    : 'background: #12110f;';

  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1024px;
    height: 1024px;
    overflow: hidden;
    ${bgStyle}
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>
</head>
<body>
<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
  <defs>
    <radialGradient id="ebonyGlow" cx="50%" cy="28%" r="74%">
      <stop offset="0%" stop-color="#28221b"/>
      <stop offset="52%" stop-color="#141210"/>
      <stop offset="100%" stop-color="#0b0a08"/>
    </radialGradient>
    <linearGradient id="brassMain" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#f4c974"/>
      <stop offset="48%" stop-color="#d99b38"/>
      <stop offset="100%" stop-color="#aa701c"/>
    </linearGradient>
    <linearGradient id="brassBeam" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#d99b38" stop-opacity="0.04"/>
      <stop offset="45%" stop-color="#d99b38" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#ebb95f" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="steelNote" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#7eb8cb"/>
      <stop offset="100%" stop-color="#4a8093"/>
    </linearGradient>
    <linearGradient id="ivoryKey" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#f6f2ea"/>
      <stop offset="82%" stop-color="#e7e1d5"/>
      <stop offset="100%" stop-color="#d3ccc0"/>
    </linearGradient>
    <linearGradient id="blackKey" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#2f2a25"/>
      <stop offset="18%" stop-color="#171512"/>
      <stop offset="90%" stop-color="#0e0d0b"/>
      <stop offset="100%" stop-color="#25221d"/>
    </linearGradient>
    <linearGradient id="caseFrame" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#24201b"/>
      <stop offset="100%" stop-color="#13110f"/>
    </linearGradient>
    <filter id="softShadow" x="-15%" y="-15%" width="130%" height="135%">
      <feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#000000" flood-opacity="0.58"/>
    </filter>
    <filter id="brassGlow" x="-40%" y="-30%" width="180%" height="160%">
      <feDropShadow dx="0" dy="0" stdDeviation="20" flood-color="#d99b38" flood-opacity="0.55"/>
    </filter>
  </defs>

  ${
    isFg
      ? ''
      : `
  <!-- Full-bleed Steinway Ebony background (zero alpha, edge-to-edge for iOS/Play squircle mask) -->
  <rect x="0" y="0" width="1024" height="1024" fill="url(#ebonyGlow)"/>
  `
  }

  <!-- Central Luxury Piano & K Emblem -->
  <g transform="translate(512 512) scale(${scale}) translate(-512 -512)">
    ${
      isFg
        ? `
    <!-- Subtle inner backing chassis only on adaptive foreground -->
    <rect x="148" y="138" width="728" height="748" rx="140" fill="url(#caseFrame)" stroke="#3e3830" stroke-width="4" filter="url(#softShadow)"/>
    <rect x="164" y="154" width="696" height="716" rx="126" fill="none" stroke="#d99b38" stroke-opacity="0.24" stroke-width="2"/>
        `
        : `
    <!-- Single restrained architectural brass rim on full-bleed icon -->
    <rect x="116" y="116" width="792" height="792" rx="156" fill="none" stroke="#d99b38" stroke-opacity="0.24" stroke-width="3"/>
        `
    }

    <!-- Top Atelier K Monogram + Brass Hairlines -->
    <g transform="translate(0, 6)">
      <line x1="214" y1="252" x2="394" y2="252" stroke="#d99b38" stroke-opacity="0.52" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="630" y1="252" x2="810" y2="252" stroke="#d99b38" stroke-opacity="0.52" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="418" cy="252" r="4.5" fill="#d99b38" fill-opacity="0.78"/>
      <circle cx="606" cy="252" r="4.5" fill="#d99b38" fill-opacity="0.78"/>

      <!-- Crisp geometric serif K emblem in Hammer Brass -->
      <text x="512" y="298" text-anchor="middle"
        font-family="Georgia, 'Times New Roman', serif"
        font-size="152"
        font-weight="700"
        letter-spacing="-2"
        fill="url(#brassMain)">K</text>
    </g>

    <!-- Falling Notes Stage Window above the Keybed -->
    <g>
      <line x1="344" y1="354" x2="344" y2="496" stroke="#2c2822" stroke-width="2"/>
      <line x1="512" y1="354" x2="512" y2="496" stroke="#2c2822" stroke-width="2"/>
      <line x1="680" y1="354" x2="680" y2="496" stroke="#2c2822" stroke-width="2"/>

      <!-- Acoustic steel LH falling note (left lane) -->
      <rect x="210" y="384" width="94" height="64" rx="18" fill="url(#steelNote)" fill-opacity="0.94"/>
      <rect x="218" y="390" width="78" height="12" rx="6" fill="#b4dfed" fill-opacity="0.42"/>

      <!-- Luminous brass glow trail leading to highlighted key #3 -->
      <rect x="536" y="346" width="120" height="154" rx="24" fill="url(#brassBeam)"/>
      <!-- Hammer Brass RH falling note arriving at strike line -->
      <rect x="546" y="382" width="100" height="98" rx="22" fill="url(#brassMain)" filter="url(#brassGlow)"/>
      <rect x="558" y="390" width="76" height="14" rx="7" fill="#fff4d9" fill-opacity="0.48"/>

      <!-- Golden Hammer Brass Strike Line -->
      <rect x="178" y="492" width="668" height="9" rx="4.5" fill="url(#brassMain)"/>
    </g>

    <!-- 4 Bold Sculpted Piano Keys (3 Warm Ivory + 1 Signature Hammer Brass Key) -->
    <g transform="translate(0, 8)">
      <rect x="174" y="500" width="676" height="334" rx="44" fill="#090807"/>

      <!-- White Key 1 (Ivory) -->
      <rect x="184" y="506" width="156" height="320" rx="28" fill="url(#ivoryKey)"/>
      <!-- White Key 2 (Ivory) -->
      <rect x="350" y="506" width="156" height="320" rx="28" fill="url(#ivoryKey)"/>
      <!-- White Key 3 (SIGNATURE HAMMER BRASS HIGHLIGHT KEY) -->
      <rect x="516" y="506" width="156" height="320" rx="28" fill="url(#brassMain)" filter="url(#brassGlow)"/>
      <rect x="526" y="516" width="136" height="296" rx="20" fill="none" stroke="#ffedc4" stroke-opacity="0.45" stroke-width="3"/>
      <circle cx="594" cy="768" r="15" fill="#171108" fill-opacity="0.86"/>
      <circle cx="594" cy="768" r="7.5" fill="#fff2cf"/>
      <!-- White Key 4 (Ivory) -->
      <rect x="682" y="506" width="156" height="320" rx="28" fill="url(#ivoryKey)"/>

      <!-- 3 Sculpted Ebony Black Keys -->
      <g filter="url(#softShadow)">
        <rect x="296" y="502" width="96" height="196" rx="20" fill="url(#blackKey)" stroke="#3e3830" stroke-width="2.5"/>
        <rect x="308" y="516" width="72" height="18" rx="6" fill="#eeebe4" fill-opacity="0.09"/>

        <rect x="462" y="502" width="96" height="196" rx="20" fill="url(#blackKey)" stroke="#4f4333" stroke-width="2.5"/>
        <rect x="474" y="516" width="72" height="18" rx="6" fill="#f0c774" fill-opacity="0.18"/>

        <rect x="628" y="502" width="96" height="196" rx="20" fill="url(#blackKey)" stroke="#4f4333" stroke-width="2.5"/>
        <rect x="640" y="516" width="72" height="18" rx="6" fill="#f0c774" fill-opacity="0.18"/>
      </g>
    </g>
  </g>
</svg>
</body>
</html>`;
}

/**
 * Generates HTML/SVG for Google Play Console Feature Graphic (exact 1024x500).
 */
function buildFeatureGraphicHtml() {
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1024px;
    height: 500px;
    overflow: hidden;
    background: #12110f;
    color: #eeebe4;
    font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, sans-serif;
  }
  .canvas {
    position: relative;
    width: 1024px;
    height: 500px;
    background:
      radial-gradient(circle at 76% 48%, rgba(217, 155, 56, 0.16) 0%, rgba(18, 17, 15, 0) 54%),
      radial-gradient(circle at 14% 18%, rgba(94, 151, 171, 0.08) 0%, rgba(18, 17, 15, 0) 44%),
      linear-gradient(135deg, #161411 0%, #12110f 55%, #0c0b09 100%);
    display: flex;
    align-items: stretch;
    padding: 44px 52px;
    gap: 36px;
  }
  .canvas::before {
    content: "";
    position: absolute;
    inset: 16px;
    border: 1px solid rgba(217, 155, 56, 0.22);
    border-radius: 18px;
    pointer-events: none;
  }
  .left {
    flex: 1 1 56%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    z-index: 2;
  }
  .eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #d99b38;
    margin-bottom: 18px;
  }
  .eyebrow-bar {
    width: 28px;
    height: 2px;
    background: #d99b38;
    display: inline-block;
  }
  h1 {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 52px;
    line-height: 1.08;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: #f3efe7;
    margin-bottom: 18px;
  }
  h1 .accent {
    color: #e6ae50;
  }
  .subtitle {
    font-size: 20px;
    line-height: 1.45;
    font-weight: 500;
    color: #cfc8bc;
    margin-bottom: 30px;
    max-width: 520px;
  }
  .specs {
    display: flex;
    align-items: center;
    gap: 18px;
    padding-top: 20px;
    border-top: 1px solid #2d2924;
    font-size: 14px;
    color: #aca59a;
    font-weight: 600;
    letter-spacing: 0.02em;
  }
  .spec-dot {
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: #d99b38;
  }
  .right {
    flex: 0 0 388px;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
  }
  .stage-card {
    width: 388px;
    height: 404px;
    border-radius: 24px;
    background: #0d0c0a;
    border: 1.5px solid #35302a;
    box-shadow: 0 24px 48px rgba(0,0,0,0.55);
    overflow: hidden;
  }
</style>
</head>
<body>
  <div class="canvas">
    <div class="left">
      <div class="eyebrow">
        <span class="eyebrow-bar"></span>
        <span>STUDIO FORTEPIANOWE</span>
      </div>
      <h1><span class="accent">Klawisz</span> —<br/>Nauka Pianina</h1>
      <p class="subtitle">Podświetlane nuty • 80 lekcji • MIDI • Tryb CHEATER</p>
      <div class="specs">
        <span>46 utworów klasycznych</span>
        <span class="spec-dot"></span>
        <span>5 poziomów trudności</span>
        <span class="spec-dot"></span>
        <span>USB &amp; BLE MIDI</span>
      </div>
    </div>

    <div class="right">
      <div class="stage-card">
        <svg xmlns="http://www.w3.org/2000/svg" width="388" height="404" viewBox="0 0 388 404">
          <defs>
            <linearGradient id="fgBrass" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#f2c46d"/>
              <stop offset="50%" stop-color="#d99b38"/>
              <stop offset="100%" stop-color="#b57920"/>
            </linearGradient>
            <linearGradient id="fgSteel" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#7cb3c7"/>
              <stop offset="100%" stop-color="#4c8396"/>
            </linearGradient>
            <linearGradient id="fgIvory" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#f3efe7"/>
              <stop offset="100%" stop-color="#dad3c5"/>
            </linearGradient>
            <linearGradient id="fgBlack" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#2c2823"/>
              <stop offset="25%" stop-color="#171512"/>
              <stop offset="100%" stop-color="#0e0d0b"/>
            </linearGradient>
            <filter id="fgGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="0" stdDeviation="10" flood-color="#d99b38" flood-opacity="0.55"/>
            </filter>
          </defs>

          <!-- Background lane grid -->
          <rect width="388" height="404" fill="#0d0c0a"/>
          <g stroke="#1f1d19" stroke-width="1">
            <line x1="66" y1="0" x2="66" y2="258"/>
            <line x1="120" y1="0" x2="120" y2="258"/>
            <line x1="174" y1="0" x2="174" y2="258"/>
            <line x1="228" y1="0" x2="228" y2="258"/>
            <line x1="282" y1="0" x2="282" y2="258"/>
            <line x1="336" y1="0" x2="336" y2="258"/>
          </g>
          <g stroke="#191714" stroke-width="1">
            <line x1="0" y1="64" x2="388" y2="64"/>
            <line x1="0" y1="128" x2="388" y2="128"/>
            <line x1="0" y1="192" x2="388" y2="192"/>
          </g>

          <!-- Falling Left-Hand Steel Notes -->
          <rect x="20" y="138" width="38" height="82" rx="8" fill="url(#fgSteel)"/>
          <rect x="74" y="42" width="38" height="68" rx="8" fill="url(#fgSteel)" fill-opacity="0.85"/>
          <rect x="128" y="180" width="38" height="64" rx="8" fill="url(#fgSteel)"/>

          <!-- Falling Right-Hand Hammer Brass Notes -->
          <rect x="182" y="28" width="38" height="72" rx="8" fill="url(#fgBrass)" fill-opacity="0.85"/>
          <rect x="236" y="148" width="38" height="104" rx="8" fill="url(#fgBrass)" filter="url(#fgGlow)"/>
          <rect x="290" y="80" width="38" height="64" rx="8" fill="url(#fgBrass)" fill-opacity="0.92"/>
          <rect x="344" y="16" width="32" height="54" rx="8" fill="url(#fgBrass)" fill-opacity="0.72"/>

          <!-- Strike line -->
          <rect x="0" y="256" width="388" height="4" fill="url(#fgBrass)"/>

          <!-- 7 White Piano Keys along bottom -->
          <g transform="translate(0, 260)">
            <rect x="12" y="2" width="50" height="134" rx="8" fill="url(#fgIvory)"/>
            <rect x="66" y="2" width="50" height="134" rx="8" fill="url(#fgIvory)"/>
            <rect x="120" y="2" width="50" height="134" rx="8" fill="url(#fgSteel)"/>
            <rect x="174" y="2" width="50" height="134" rx="8" fill="url(#fgIvory)"/>
            <rect x="228" y="2" width="50" height="134" rx="8" fill="url(#fgBrass)" filter="url(#fgGlow)"/>
            <rect x="282" y="2" width="50" height="134" rx="8" fill="url(#fgIvory)"/>
            <rect x="336" y="2" width="44" height="134" rx="8" fill="url(#fgIvory)"/>

            <!-- Black keys -->
            <rect x="46" y="0" width="32" height="82" rx="6" fill="url(#fgBlack)" stroke="#38332c" stroke-width="1.5"/>
            <rect x="100" y="0" width="32" height="82" rx="6" fill="url(#fgBlack)" stroke="#38332c" stroke-width="1.5"/>
            <rect x="208" y="0" width="32" height="82" rx="6" fill="url(#fgBlack)" stroke="#4c4132" stroke-width="1.5"/>
            <rect x="262" y="0" width="32" height="82" rx="6" fill="url(#fgBlack)" stroke="#4c4132" stroke-width="1.5"/>
            <rect x="316" y="0" width="32" height="82" rx="6" fill="url(#fgBlack)" stroke="#38332c" stroke-width="1.5"/>

            <!-- Subtle note labels on active keys -->
            <text x="145" y="118" text-anchor="middle" font-size="14" font-weight="700" fill="#0c171b">E4</text>
            <text x="253" y="118" text-anchor="middle" font-size="14" font-weight="700" fill="#171108">G4</text>
          </g>
        </svg>
      </div>
    </div>
  </div>
</body>
</html>`;
}

const iconFullHtmlPath = path.join(TMP_DIR, 'icon-full.html');
const iconFgHtmlPath = path.join(TMP_DIR, 'icon-fg.html');
const featureHtmlPath = path.join(TMP_DIR, 'feature.html');

fs.writeFileSync(iconFullHtmlPath, buildIconHtml('full'), 'utf8');
fs.writeFileSync(iconFgHtmlPath, buildIconHtml('foreground'), 'utf8');
fs.writeFileSync(featureHtmlPath, buildFeatureGraphicHtml(), 'utf8');

const chrome = spawn(
  CHROME,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    `--remote-debugging-port=${CDP_PORT}`,
    '--window-size=1024,1024',
    'about:blank',
  ],
  { stdio: 'ignore' }
);

try {
  await waitForHttp(`http://127.0.0.1:${CDP_PORT}/json/list`);
  const targets = await (await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`)).json();
  const page = targets.find((t) => t.type === 'page');
  const cdp = new CDPClient(page.webSocketDebuggerUrl);
  await cdp.send('Page.enable');

  const renderToPng = async (htmlPath, outPath, width, height, transparent = false) => {
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await cdp.send('Emulation.setDefaultBackgroundColorOverride', {
      color: transparent ? { r: 0, g: 0, b: 0, a: 0 } : { r: 18, g: 17, b: 15, a: 1 },
    });
    const fileUrl = 'file:///' + htmlPath.replace(/\\/g, '/');
    await cdp.send('Page.navigate', { url: fileUrl });
    await sleep(300);
    const shot = await cdp.send('Page.captureScreenshot', {
      format: 'png',
      fromSurface: true,
      clip: { x: 0, y: 0, width, height, scale: 1 },
    });
    fs.writeFileSync(outPath, Buffer.from(shot.data, 'base64'));
  };

  await renderToPng(iconFullHtmlPath, path.join(TMP_DIR, 'icon-full-raw.png'), 1024, 1024, false);
  await renderToPng(iconFgHtmlPath, path.join(TMP_DIR, 'icon-fg-raw.png'), 1024, 1024, true);
  await renderToPng(featureHtmlPath, path.join(TMP_DIR, 'feature-raw.png'), 1024, 500, false);

  cdp.close();
} finally {
  try {
    chrome.kill();
  } catch {}
}

// Now use Python Pillow to produce exact RGB (no-alpha) store assets + iOS AppIcon + all Android mipmaps
const pyScript = `
import os
from PIL import Image, ImageDraw

repo = r"${REPO_ROOT}"
tmp = r"${TMP_DIR}"
assets = r"${ASSETS_DIR}"

# 1. Exact 1024x1024 RGB (24-bit NO ALPHA) for Apple App Store & iOS AppIcon
icon_raw = Image.open(os.path.join(tmp, "icon-full-raw.png")).convert("RGBA")
ebony_bg = Image.new("RGB", (1024, 1024), (18, 17, 15))
ebony_bg.paste(icon_raw, (0, 0), icon_raw)
icon_1024_path = os.path.join(assets, "icon-1024.png")
ebony_bg.save(icon_1024_path, "PNG", optimize=True)

ios_icon_path = os.path.join(
    repo, "frontend", "ios", "App", "App", "Assets.xcassets", "AppIcon.appiconset", "AppIcon-512@2x.png"
)
ebony_bg.save(ios_icon_path, "PNG", optimize=True)

# 2. Exact 512x512 RGB PNG for Google Play Console
icon_512 = ebony_bg.resize((512, 512), Image.Resampling.LANCZOS)
icon_512.save(os.path.join(assets, "icon-512.png"), "PNG", optimize=True)

# 3. Exact 1024x500 RGB PNG for Google Play Feature Graphic
feat_raw = Image.open(os.path.join(tmp, "feature-raw.png")).convert("RGBA")
feat_rgb = Image.new("RGB", (1024, 500), (18, 17, 15))
feat_rgb.paste(feat_raw, (0, 0), feat_raw)
feat_rgb.save(os.path.join(assets, "feature-graphic-1024x500.png"), "PNG", optimize=True)

# 4. Android mipmap-* icons (ic_launcher, ic_launcher_round, ic_launcher_foreground)
fg_raw = Image.open(os.path.join(tmp, "icon-fg-raw.png")).convert("RGBA")

def make_rounded_square(img_rgb, size, radius_ratio=0.22):
    resized = img_rgb.resize((size, size), Image.Resampling.LANCZOS).convert("RGBA")
    mask = Image.new("L", (size * 4, size * 4), 0)
    draw = ImageDraw.Draw(mask)
    r = int(size * 4 * radius_ratio)
    draw.rounded_rectangle([0, 0, size * 4 - 1, size * 4 - 1], radius=r, fill=255)
    mask = mask.resize((size, size), Image.Resampling.LANCZOS)
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.paste(resized, (0, 0), mask)
    return out

def make_circle(img_rgb, size):
    resized = img_rgb.resize((size, size), Image.Resampling.LANCZOS).convert("RGBA")
    mask = Image.new("L", (size * 4, size * 4), 0)
    draw = ImageDraw.Draw(mask)
    draw.ellipse([0, 0, size * 4 - 1, size * 4 - 1], fill=255)
    mask = mask.resize((size, size), Image.Resampling.LANCZOS)
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.paste(resized, (0, 0), mask)
    return out

densities = {
    "mipmap-mdpi": (48, 108),
    "mipmap-hdpi": (72, 162),
    "mipmap-xhdpi": (96, 216),
    "mipmap-xxhdpi": (144, 324),
    "mipmap-xxxhdpi": (192, 432),
}

res_dir = os.path.join(repo, "frontend", "android", "app", "src", "main", "res")
for folder, (legacy_sz, fg_sz) in densities.items():
    out_dir = os.path.join(res_dir, folder)
    os.makedirs(out_dir, exist_ok=True)
    make_rounded_square(ebony_bg, legacy_sz).save(os.path.join(out_dir, "ic_launcher.png"), "PNG", optimize=True)
    make_circle(ebony_bg, legacy_sz).save(os.path.join(out_dir, "ic_launcher_round.png"), "PNG", optimize=True)
    fg_raw.resize((fg_sz, fg_sz), Image.Resampling.LANCZOS).save(
        os.path.join(out_dir, "ic_launcher_foreground.png"), "PNG", optimize=True
    )

# Verify output dimensions & color modes
for p in [icon_1024_path, ios_icon_path, os.path.join(assets, "icon-512.png"), os.path.join(assets, "feature-graphic-1024x500.png")]:
    im = Image.open(p)
    print(f"VERIFIED {os.path.relpath(p, repo)}: {im.size[0]}x{im.size[1]} mode={im.mode}")
    assert im.mode == "RGB", f"Expected RGB (no alpha) for {p}, got {im.mode}"
`;

execFileSync('python', ['-c', pyScript], { stdio: 'inherit' });
fs.rmSync(TMP_DIR, { recursive: true, force: true });
console.log('ALL STORE ICONS, FEATURE GRAPHIC, iOS APPICON & ANDROID MIPMAPS GENERATED!');
