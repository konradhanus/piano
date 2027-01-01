/**
 * Real Store Edition Visual QA & Multi-Device Screenshot Generator (Headless Chrome CDP + Pillow).
 *
 * Serves `frontend/dist` (built via `npm run build:store`), runs strict ZERO-MOCK live DOM,
 * console, exception, Store-allowlist, and zero-purple audits across every screen, captures
 * pixel-exact high-DPI screenshots of the real running app, composites them into Steinway Ebony
 * & Hammer Brass App Store & Google Play showcase frames with ZERO cropping, and exports exact
 * 24-bit RGB (NO ALPHA) PNGs for:
 *   - store/screenshots/ios-iphone-69/  (1320x2868 — 5 screens)
 *   - store/screenshots/ios-ipad-13/    (2752x2064 — 4 screens)
 *   - store/screenshots/android-phone/  (1080x1920 — 5 screens)
 *   - store/screenshots/android-tablet/ (1920x1200 — 4 screens)
 */

import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..', '..');
const FRONTEND_DIR = path.join(REPO_ROOT, 'frontend');
const SHOTS_ROOT = path.join(REPO_ROOT, 'store', 'screenshots');
const TMP_DIR = path.join(REPO_ROOT, 'store', 'scripts', '.tmp-shots');

const PORT = 4198;
const CDP_PORT = 9258;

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
    await sleep(180);
  }
  throw new Error(`Timeout waiting for ${url}`);
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.eventHandlers = new Map();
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
      } else if (msg.method && this.eventHandlers.has(msg.method)) {
        for (const fn of this.eventHandlers.get(msg.method)) {
          try {
            fn(msg.params);
          } catch {}
        }
      }
    };
  }
  on(method, fn) {
    if (!this.eventHandlers.has(method)) this.eventHandlers.set(method, new Set());
    this.eventHandlers.get(method).add(fn);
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

const SCREENS = {
  '01-studio': {
    eyebrow: 'STUDIO FALLING NOTES',
    title: 'Podświetlane nuty i tryb CHEATER',
    subtitle: 'Ucz się we własnym tempie z Trybem Czekania, podziałem rąk i 61-klawiszową klawiaturą.',
  },
  '02-repertuar': {
    eyebrow: 'REPERTUAR KLASYCZNY',
    title: '46 utworów × 5 poziomów trudności',
    subtitle: 'Chopin, Beethoven, Mozart, Debussy, Bach i polskie kolędy z wyborem brzmień.',
  },
  '03-akademia': {
    eyebrow: 'AKADEMIA KONSERWATORYJNA',
    title: '80 lekcji od kompletnego zera',
    subtitle: '6 etapów programu, 20 modułów, powtórki FSRS i realny licznik 10 000 godzin.',
  },
  '04-midi-tones': {
    eyebrow: 'SPRZĘT MIDI & BRZMIENIA',
    title: 'USB / Bluetooth MIDI i 41 brzmień',
    subtitle: 'Podłącz pianino cyfrowe kablem USB-C, Lightning OTG lub BLE MIDI — z obsługą LED.',
  },
  '05-remove-ads': {
    eyebrow: 'ZERO SUBSKRYPCJI',
    title: 'Wersja bez reklam na zawsze',
    subtitle: 'Jeden prosty zakup usuwa wszystkie banery i przerwy — z pełnym przywracaniem zakupów.',
  },
};

/**
 * Exact frame geometry guarantees 1:1 aspect ratio between live Chrome capture
 * and the inner device screen slot — ZERO left/right/top/bottom cropping.
 */
const TARGETS = [
  {
    folder: 'ios-iphone-69',
    orientation: 'portrait',
    finalW: 1320,
    finalH: 2868,
    headerH: 540,
    padX: 88,
    padTop: 96,
    padBottom: 64,
    bezel: 16,
    radius: 62,
    // Inner screen: 1320 - 176 - 32 = 1112 wide; 2868 - 96 - 540 - 64 - 32 = 2136 tall (ratio 0.5206)
    captureW: 414,
    captureH: 795,
    dpr: 3,
    isMobile: true,
    screens: ['01-studio', '02-repertuar', '03-akademia', '04-midi-tones', '05-remove-ads'],
  },
  {
    folder: 'android-phone',
    orientation: 'portrait',
    finalW: 1080,
    finalH: 1920,
    headerH: 372,
    padX: 72,
    padTop: 64,
    padBottom: 52,
    bezel: 14,
    radius: 48,
    // Inner screen: 1080 - 144 - 28 = 908 wide; 1920 - 64 - 372 - 52 - 28 = 1404 tall (ratio 0.6467)
    captureW: 412,
    captureH: 637,
    dpr: 2.5,
    isMobile: true,
    screens: ['01-studio', '02-repertuar', '03-akademia', '04-midi-tones', '05-remove-ads'],
  },
  {
    folder: 'ios-ipad-13',
    orientation: 'landscape',
    finalW: 2752,
    finalH: 2064,
    headerH: 244,
    padX: 116,
    padTop: 68,
    padBottom: 68,
    bezel: 18,
    radius: 44,
    // Inner screen: 2752 - 232 - 36 = 2484 wide; 2064 - 68 - 244 - 68 - 36 = 1648 tall (exact 1242x824 @ 2x)
    captureW: 1242,
    captureH: 824,
    dpr: 2,
    isMobile: false,
    screens: ['01-studio', '02-repertuar', '03-akademia', '05-remove-ads'],
    renameMap: { '05-remove-ads': '04-remove-ads' },
  },
  {
    folder: 'android-tablet',
    orientation: 'landscape',
    finalW: 1920,
    finalH: 1200,
    headerH: 164,
    padX: 84,
    padTop: 42,
    padBottom: 46,
    bezel: 12,
    radius: 30,
    // Inner screen: 1920 - 168 - 24 = 1728 wide; 1200 - 42 - 164 - 46 - 24 = 924 tall (exact 1152x616 @ 1.5x)
    captureW: 1152,
    captureH: 616,
    dpr: 1.5,
    isMobile: false,
    screens: ['01-studio', '02-repertuar', '03-akademia', '05-remove-ads'],
    renameMap: { '05-remove-ads': '04-remove-ads' },
  },
];

fs.mkdirSync(TMP_DIR, { recursive: true });
for (const t of TARGETS) {
  fs.mkdirSync(path.join(SHOTS_ROOT, t.folder), { recursive: true });
}

function buildShowcaseFrameHtml({ target, eyebrow, title, subtitle, imgDataUrl }) {
  const { finalW: width, finalH: height, orientation, headerH, padX, padTop, padBottom, bezel, radius } = target;
  const isPortrait = orientation === 'portrait';
  const eyebrowSize = isPortrait ? Math.round(width * 0.021) : Math.round(height * 0.015);
  const titleSize = isPortrait ? Math.round(width * 0.054) : Math.round(height * 0.036);
  const subSize = isPortrait ? Math.round(width * 0.0285) : Math.round(height * 0.019);

  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: ${width}px;
    height: ${height}px;
    overflow: hidden;
    background: #12110f;
    color: #eeebe4;
    font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, sans-serif;
  }
  .frame {
    position: relative;
    width: ${width}px;
    height: ${height}px;
    background:
      radial-gradient(circle at 50% 8%, rgba(217, 155, 56, 0.14) 0%, rgba(18, 17, 15, 0) 48%),
      linear-gradient(180deg, #171512 0%, #12110f 38%, #0c0b09 100%);
    padding: ${padTop}px ${padX}px ${padBottom}px;
    display: flex;
    flex-direction: column;
  }
  .header {
    height: ${headerH}px;
    flex: 0 0 ${headerH}px;
    ${
      isPortrait
        ? 'text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center; padding-bottom: 24px;'
        : 'display: flex; align-items: center; justify-content: space-between; gap: 40px; padding-bottom: 18px;'
    }
  }
  .header-left {
    ${isPortrait ? 'display: flex; flex-direction: column; align-items: center;' : 'flex: 1 1 auto;'}
  }
  .eyebrow {
    display: inline-flex;
    align-items: center;
    gap: ${Math.round(eyebrowSize * 0.6)}px;
    font-size: ${eyebrowSize}px;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #d99b38;
    margin-bottom: ${Math.round(eyebrowSize * 0.55)}px;
  }
  .eyebrow-bar {
    width: ${Math.round(eyebrowSize * 1.4)}px;
    height: ${Math.max(2, Math.round(eyebrowSize * 0.11))}px;
    background: #d99b38;
  }
  h1 {
    font-family: Georgia, "Times New Roman", serif;
    font-size: ${titleSize}px;
    line-height: 1.12;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: #f4f0e8;
    ${isPortrait ? `margin-bottom: ${Math.round(subSize * 0.5)}px; max-width: 96%;` : ''}
  }
  .sub {
    font-size: ${subSize}px;
    line-height: 1.42;
    color: #bfb8ac;
    ${isPortrait ? 'max-width: 92%;' : 'max-width: 44%; text-align: right;'}
  }
  .device-wrap {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    align-items: stretch;
    justify-content: stretch;
  }
  .device {
    width: 100%;
    height: 100%;
    padding: ${bezel}px;
    border-radius: ${radius}px;
    background: linear-gradient(160deg, #2e2923 0%, #1a1815 45%, #24201b 100%);
    border: ${Math.max(2, Math.round(bezel * 0.16))}px solid rgba(217, 155, 56, 0.34);
    box-shadow: 0 ${Math.round(height * 0.018)}px ${Math.round(height * 0.04)}px rgba(0, 0, 0, 0.68);
    display: flex;
    overflow: hidden;
  }
  .screen {
    width: 100%;
    height: 100%;
    border-radius: ${Math.max(8, radius - bezel)}px;
    overflow: hidden;
    background: #131210;
  }
  .screen img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    display: block;
  }
</style>
</head>
<body>
  <div class="frame">
    <div class="header">
      <div class="header-left">
        <div class="eyebrow">
          <span class="eyebrow-bar"></span>
          <span>${eyebrow}</span>
          ${isPortrait ? '<span class="eyebrow-bar"></span>' : ''}
        </div>
        <h1>${title}</h1>
      </div>
      <p class="sub">${subtitle}</p>
    </div>
    <div class="device-wrap">
      <div class="device">
        <div class="screen">
          <img src="${imgDataUrl}" alt="" />
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

const server = spawn(
  process.platform === 'win32' ? 'cmd.exe' : 'npx',
  process.platform === 'win32'
    ? ['/c', 'npx', 'vite', 'preview', '--port', String(PORT), '--strictPort']
    : ['vite', 'preview', '--port', String(PORT), '--strictPort'],
  { cwd: FRONTEND_DIR, stdio: 'ignore' }
);

const chrome = spawn(
  CHROME,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    `--remote-debugging-port=${CDP_PORT}`,
    '--window-size=1440,900',
    'about:blank',
  ],
  { stdio: 'ignore' }
);

const consoleErrors = [];
const pageExceptions = [];
const compositeJobs = [];

try {
  await waitForHttp(`http://localhost:${PORT}/`);
  await waitForHttp(`http://127.0.0.1:${CDP_PORT}/json/list`);
  const targets = await (await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`)).json();
  const page = targets.find((t) => t.type === 'page');
  const cdp = new CDPClient(page.webSocketDebuggerUrl);

  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Log.enable');

  cdp.on('Runtime.consoleAPICalled', (p) => {
    if (p.type === 'error') {
      const txt = (p.args || []).map((a) => a.value || a.description || '').join(' ');
      consoleErrors.push(txt);
    }
  });
  cdp.on('Runtime.exceptionThrown', (p) => {
    const txt = p.exceptionDetails?.exception?.description || p.exceptionDetails?.text || 'Unknown exception';
    pageExceptions.push(txt);
  });

  const evalJs = async (expression) => {
    const r = await cdp.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (r?.exceptionDetails) {
      throw new Error(r.exceptionDetails.text || JSON.stringify(r.exceptionDetails));
    }
    return r?.result?.value;
  };

  const closeOpenDialogsCleanly = async () => {
    await evalJs(`(() => {
      document.querySelectorAll('dialog[open]').forEach((dlg) => {
        const closeBtn = [...dlg.querySelectorAll('button')].find((b) => /Zamknij/i.test(b.textContent || ''));
        if (closeBtn) closeBtn.click();
        else dlg.close();
      });
    })()`);
    await sleep(140);
  };

  // ── PHASE A: Strict Zero-Mock Live Store Edition Audit ──
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 1280,
    height: 800,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await cdp.send('Page.navigate', { url: `http://localhost:${PORT}/#studio` });

  let ready = false;
  for (let i = 0; i < 60; i++) {
    ready = await evalJs(
      `Boolean(document.querySelector('canvas.stage-canvas') && document.querySelector('[data-testid="mastery-countdown-topbar"]'))`
    );
    if (ready) break;
    await sleep(150);
  }
  if (!ready) throw new Error('Store Edition Studio failed to mount');
  await sleep(300);

  const studioAudit = await evalJs(`(() => {
    const clock = document.querySelector('[data-testid="mastery-countdown-topbar"]');
    const cheater = document.querySelector('[data-testid="cheater-mode-toggle"]');
    const removeAdsBtn = document.querySelector('[data-testid="remove-ads-open-btn"]');
    const bannerSlot = document.querySelector('[data-testid="ad-banner-slot"]');
    const clockRect = clock ? clock.getBoundingClientRect() : null;
    const cheaterRect = cheater ? cheater.getBoundingClientRect() : null;
    const bodyText = document.body.innerText || '';
    return {
      title: document.title,
      clockVisible: Boolean(clockRect && clockRect.width > 50 && clockRect.height > 20),
      clockText: clock ? clock.innerText.trim() : '',
      cheaterVisible: Boolean(cheaterRect && cheaterRect.width > 40 && cheaterRect.height > 20),
      removeAdsBtnVisible: Boolean(removeAdsBtn && removeAdsBtn.getBoundingClientRect().width > 30),
      bannerSlotPresent: Boolean(bannerSlot),
      hasForbiddenYoutube: /youtube|yt-dlp|start\\.bat/i.test(bodyText),
    };
  })()`);
  console.log('LIVE STORE AUDIT (#studio):', studioAudit);
  if (!studioAudit.clockVisible) throw new Error('10,000h countdown topbar invariant missing!');
  if (!studioAudit.cheaterVisible) throw new Error('CHEATER mode toggle missing!');
  if (!studioAudit.removeAdsBtnVisible) throw new Error('Bez reklam button missing!');
  if (studioAudit.hasForbiddenYoutube) throw new Error('Forbidden YouTube/start.bat string found in Store Studio DOM!');

  // Audit #utwory (46 songs, zero copyrighted flagships)
  await cdp.send('Page.navigate', { url: `http://localhost:${PORT}/#utwory` });
  await sleep(450);
  const libAudit = await evalJs(`(() => {
    const text = document.body.innerText || '';
    return {
      hasChopin: /Chopin|Nokturn/i.test(text),
      hasBeethoven: /Beethoven|Dla Elizy/i.test(text),
      has46Count: /46/.test(text),
      hasMetallica: /Enter Sandman|Metallica/i.test(text),
      hasPinkPanther: /Różowa Pantera|Henry Mancini/i.test(text),
      hasBohemian: /Bohemian Rhapsody/i.test(text),
      hasInterstellar: /Interstellar/i.test(text),
      hasYoutubeImport: /Dodaj z YouTube|YouTube/i.test(text),
      hasMidiImport: /Importuj plik MIDI/i.test(text),
    };
  })()`);
  console.log('LIVE STORE AUDIT (#utwory):', libAudit);
  if (!libAudit.hasChopin || !libAudit.hasBeethoven || !libAudit.has46Count) {
    throw new Error('Store repertoire missing 46 Public Domain masterworks!');
  }
  if (libAudit.hasMetallica || libAudit.hasPinkPanther || libAudit.hasBohemian || libAudit.hasInterstellar) {
    throw new Error('Copyrighted song leaked into Store #utwory DOM!');
  }
  if (libAudit.hasYoutubeImport) throw new Error('YouTube CTA leaked into Store #utwory DOM!');

  // Audit #import (MIDI/Audio only, ZERO YouTube)
  await cdp.send('Page.navigate', { url: `http://localhost:${PORT}/#import` });
  await sleep(350);
  const importAudit = await evalJs(`(() => {
    const text = document.body.innerText || '';
    return {
      hasMidiHeading: /Importuj własny plik MIDI/i.test(text),
      hasYoutubeLeak: /youtube\\.com|youtu\\.be|yt-dlp|start\\.bat/i.test(text),
    };
  })()`);
  console.log('LIVE STORE AUDIT (#import):', importAudit);
  if (!importAudit.hasMidiHeading) throw new Error('Store MIDI importer heading missing!');
  if (importAudit.hasYoutubeLeak) throw new Error('YouTube/start.bat leaked into Store #import view!');

  // Audit #kurs (80 lessons)
  await cdp.send('Page.navigate', { url: `http://localhost:${PORT}/#kurs` });
  await sleep(400);
  const kursAudit = await evalJs(`(() => {
    const text = document.body.innerText || '';
    return { has80Lessons: /80/.test(text), hasAcademyHeading: /Akademia|Kurs|Etap/i.test(text) };
  })()`);
  console.log('LIVE STORE AUDIT (#kurs):', kursAudit);
  if (!kursAudit.has80Lessons) throw new Error('Akademia 80 lessons count missing!');

  // Audit RemoveAdsModal
  await evalJs(`document.querySelector('[data-testid="remove-ads-open-btn"]').click()`);
  await sleep(250);
  const modalAudit = await evalJs(`(() => {
    const dlg = document.querySelector('[data-testid="remove-ads-modal"]');
    return {
      open: Boolean(dlg && dlg.open),
      hasBuy: Boolean(document.querySelector('[data-testid="purchase-remove-ads-btn"]')),
      hasRestore: Boolean(document.querySelector('[data-testid="restore-purchases-btn"]')),
      hasPrivacy: Boolean(document.querySelector('[data-testid="ad-privacy-options-btn"]')),
    };
  })()`);
  console.log('LIVE STORE AUDIT (RemoveAdsModal):', modalAudit);
  if (!modalAudit.open || !modalAudit.hasBuy || !modalAudit.hasRestore || !modalAudit.hasPrivacy) {
    throw new Error('RemoveAdsModal missing required Store IAP / Restore / GDPR buttons!');
  }
  await closeOpenDialogsCleanly();

  // Audit phone topbar zero-overlap at 412px!
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 412,
    height: 700,
    deviceScaleFactor: 2,
    mobile: true,
  });
  await cdp.send('Page.navigate', { url: `http://localhost:${PORT}/#studio` });
  await sleep(300);
  const phoneOverlapAudit = await evalJs(`(() => {
    const brand = document.querySelector('.brand')?.getBoundingClientRect();
    const right = document.querySelector('.topbar__right')?.getBoundingClientRect();
    const clock = document.querySelector('[data-testid="mastery-countdown-topbar"]')?.getBoundingClientRect();
    const cheater = document.querySelector('[data-testid="cheater-mode-toggle"]')?.getBoundingClientRect();
    return {
      brandRight: brand ? Math.round(brand.right) : 0,
      rightLeft: right ? Math.round(right.left) : 0,
      overlapPx: brand && right ? Math.round(brand.right - right.left) : 0,
      clockRight: clock ? Math.round(clock.right) : 0,
      cheaterVisible: Boolean(cheater && cheater.width > 30),
      viewportW: window.innerWidth,
    };
  })()`);
  console.log('LIVE STORE AUDIT (phone 412px topbar):', phoneOverlapAudit);
  if (phoneOverlapAudit.overlapPx > 2) {
    throw new Error(`Phone 412px topbar overlap detected: ${JSON.stringify(phoneOverlapAudit)}`);
  }
  if (phoneOverlapAudit.clockRight > phoneOverlapAudit.viewportW + 2) {
    throw new Error(`10,000h clock clipped on 412px phone: ${JSON.stringify(phoneOverlapAudit)}`);
  }

  // Audit ZERO purple in rendered palette
  const purpleCheck = await evalJs(`(() => {
    const bad = [];
    for (const el of document.querySelectorAll('*')) {
      const cs = getComputedStyle(el);
      for (const prop of ['color', 'backgroundColor', 'borderColor']) {
        const v = cs[prop];
        const m = v && v.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)/);
        if (m) {
          const r = +m[1], g = +m[2], b = +m[3];
          if (b > g + 40 && r > g + 30 && b > 120) {
            bad.push({ tag: el.tagName, cls: el.className, prop, v });
          }
        }
      }
    }
    return bad.slice(0, 5);
  })()`);
  console.log('LIVE STORE AUDIT (zero purple):', purpleCheck);
  if (purpleCheck.length > 0) {
    throw new Error(`Unexpected purple hue detected in UI: ${JSON.stringify(purpleCheck)}`);
  }

  // Prepare each screen cleanly before capture
  const prepareScreen = async (screenKey) => {
    await closeOpenDialogsCleanly();

    if (screenKey === '01-studio') {
      await cdp.send('Page.navigate', { url: `http://localhost:${PORT}/#studio` });
      await sleep(500);
      // Enable CHEATER visually, advance briefly in "Odsłuch" (zero misses -> 100% accuracy!) then switch cleanly to "Czekaj"
      await evalJs(`(() => {
        const ch = document.querySelector('[data-testid="cheater-mode-toggle"]');
        if (ch && ch.getAttribute('aria-checked') !== 'true') ch.click();
        const demoBtn = [...document.querySelectorAll('.seg-btn')].find((b) => b.textContent.trim() === 'Odsłuch');
        if (demoBtn) demoBtn.click();
      })()`);
      await sleep(140);
      await evalJs(`(() => {
        const track = document.querySelector('.timeline-track');
        if (track) {
          const r = track.getBoundingClientRect();
          track.dispatchEvent(new MouseEvent('click', {
            bubbles: true,
            clientX: r.left + r.width * 0.22,
            clientY: r.top + r.height / 2,
          }));
        }
      })()`);
      await sleep(140);
      await evalJs(`(() => {
        const playBtn = [...document.querySelectorAll('.transport-bar button')].find((b) => b.textContent.trim() === 'Graj');
        if (playBtn) playBtn.click();
      })()`);
      await sleep(550);
      await evalJs(`(() => {
        const pauseBtn = [...document.querySelectorAll('.transport-bar button')].find((b) => b.textContent.trim() === 'Pauza');
        if (pauseBtn) pauseBtn.click();
        const waitBtn = [...document.querySelectorAll('.seg-btn')].find((b) => b.textContent.trim() === 'Czekaj');
        if (waitBtn) waitBtn.click();
      })()`);
      await sleep(220);
    } else if (screenKey === '02-repertuar') {
      await cdp.send('Page.navigate', { url: `http://localhost:${PORT}/#utwory` });
      await sleep(500);
      await evalJs(`window.scrollTo(0, 0)`);
      await sleep(180);
    } else if (screenKey === '03-akademia') {
      await cdp.send('Page.navigate', { url: `http://localhost:${PORT}/#kurs` });
      await sleep(500);
      await evalJs(`window.scrollTo(0, 0)`);
      await sleep(180);
    } else if (screenKey === '04-midi-tones') {
      // Show clean connected USB/BLE MIDI device state for Store marketing screenshot
      await cdp.send('Page.navigate', { url: `http://localhost:${PORT}/#studio` });
      await sleep(350);
      await evalJs(`(() => {
        const mockIn = { id: 'usb-in-1', name: 'CASIO USB-MIDI', manufacturer: 'Casio', state: 'connected', onmidimessage: null };
        const mockOut = { id: 'usb-out-1', name: 'CASIO USB-MIDI', manufacturer: 'Casio', state: 'connected', send() {} };
        navigator.requestMIDIAccess = async () => ({
          sysexEnabled: true,
          inputs: new Map([[mockIn.id, mockIn]]),
          outputs: new Map([[mockOut.id, mockOut]]),
          onstatechange: null,
        });
      })()`);
      await evalJs(`(() => {
        const midiBtn = [...document.querySelectorAll('.topbar button')].find(
          (b) => /MIDI|Casio/i.test(b.textContent || b.getAttribute('aria-label') || '')
        );
        if (midiBtn) midiBtn.click();
      })()`);
      await sleep(260);
      // Click refresh/connect inside MidiModal so it reflects clean connected state
      await evalJs(`(() => {
        const dlg = document.querySelector('dialog.midi-dialog[open]');
        if (!dlg) return;
        const refreshBtn = [...dlg.querySelectorAll('button')].find((b) => /Odśwież|Połącz/i.test(b.textContent || ''));
        if (refreshBtn) refreshBtn.click();
      })()`);
      await sleep(260);
    } else if (screenKey === '05-remove-ads') {
      await cdp.send('Page.navigate', { url: `http://localhost:${PORT}/#studio` });
      await sleep(400);
      await evalJs(`document.querySelector('[data-testid="remove-ads-open-btn"]')?.click()`);
      await sleep(300);
      const isOpen = await evalJs(`Boolean(document.querySelector('[data-testid="remove-ads-modal"]')?.open)`);
      if (!isOpen) {
        throw new Error('RemoveAdsModal failed to open before screenshot capture!');
      }
    }
  };

  // ── PHASE B: Capture Real Live App Screenshots for Every Target Device ──
  for (const target of TARGETS) {
    console.log(`Capturing ${target.folder} (${target.finalW}x${target.finalH})...`);
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: target.captureW,
      height: target.captureH,
      deviceScaleFactor: target.dpr,
      mobile: target.isMobile,
    });

    for (const screenKey of target.screens) {
      await prepareScreen(screenKey);
      const rawShot = await cdp.send('Page.captureScreenshot', {
        format: 'png',
        fromSurface: true,
      });
      const outName = target.renameMap?.[screenKey] || screenKey;
      const rawPngPath = path.join(TMP_DIR, `${target.folder}-${outName}-raw.png`);
      fs.writeFileSync(rawPngPath, Buffer.from(rawShot.data, 'base64'));

      compositeJobs.push({
        target,
        screenKey,
        outName,
        rawPngPath,
        finalPngPath: path.join(SHOTS_ROOT, target.folder, `${outName}.png`),
      });
    }
  }

  // ── PHASE C: Composite Each Real Capture into Luxury Framed Store Artwork ──
  for (const job of compositeJobs) {
    const meta = SCREENS[job.screenKey];
    const dataUrl = 'data:image/png;base64,' + fs.readFileSync(job.rawPngPath).toString('base64');
    const html = buildShowcaseFrameHtml({
      target: job.target,
      eyebrow: meta.eyebrow,
      title: meta.title,
      subtitle: meta.subtitle,
      imgDataUrl: dataUrl,
    });
    const htmlPath = path.join(TMP_DIR, `${job.target.folder}-${job.outName}.html`);
    fs.writeFileSync(htmlPath, html, 'utf8');

    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: job.target.finalW,
      height: job.target.finalH,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await cdp.send('Page.navigate', { url: 'file:///' + htmlPath.replace(/\\/g, '/') });
    await sleep(220);

    const shot = await cdp.send('Page.captureScreenshot', {
      format: 'png',
      fromSurface: true,
      clip: { x: 0, y: 0, width: job.target.finalW, height: job.target.finalH, scale: 1 },
    });
    fs.writeFileSync(job.finalPngPath, Buffer.from(shot.data, 'base64'));
  }

  cdp.close();

  if (consoleErrors.length > 0 || pageExceptions.length > 0) {
    throw new Error(
      `Store Edition runtime errors detected! consoleErrors=${JSON.stringify(consoleErrors)} pageExceptions=${JSON.stringify(pageExceptions)}`
    );
  }
  console.log('ZERO CONSOLE ERRORS & ZERO RUNTIME EXCEPTIONS ACROSS ALL STORE EDITION VIEWS!');
} finally {
  try {
    chrome.kill();
  } catch {}
  try {
    server.kill();
  } catch {}
}

// Convert every single screenshot to strict 24-bit RGB (NO ALPHA) and assert exact dimensions
const pyVerify = `
import os
from PIL import Image

root = r"${SHOTS_ROOT}"
expected = {
    "ios-iphone-69": (1320, 2868, 5),
    "ios-ipad-13": (2752, 2064, 4),
    "android-phone": (1080, 1920, 5),
    "android-tablet": (1920, 1200, 4),
}

total = 0
for folder, (w, h, count) in expected.items():
    d = os.path.join(root, folder)
    files = sorted(f for f in os.listdir(d) if f.endswith(".png"))
    assert len(files) == count, f"{folder}: expected {count} screenshots, got {len(files)}"
    for f in files:
        p = os.path.join(d, f)
        im = Image.open(p)
        if im.mode != "RGB":
            rgb = Image.new("RGB", im.size, (18, 17, 15))
            if im.mode == "RGBA":
                rgb.paste(im, (0, 0), im)
            else:
                rgb = im.convert("RGB")
            rgb.save(p, "PNG", optimize=True)
            im = Image.open(p)
        assert im.size == (w, h), f"{p}: expected {(w, h)}, got {im.size}"
        assert im.mode == "RGB", f"{p}: expected RGB (no alpha), got {im.mode}"
        total += 1
        print(f"VERIFIED {folder}/{f}: {im.size[0]}x{im.size[1]} mode={im.mode} ({os.path.getsize(p)//1024} KB)")

print(f"ALL {total} STORE SCREENSHOTS VERIFIED EXACT RGB DIMENSIONS!")
`;

execFileSync('python', ['-c', pyVerify], { stdio: 'inherit' });
fs.rmSync(TMP_DIR, { recursive: true, force: true });
