/**
 * Real Headless Chrome E2E Regression Test:
 * Ensures pressing Space on the Session Completion screen (or after Demo end)
 * ALWAYS rewinds to 0:00 and visibly renders falling notes on the canvas —
 * preventing the "empty stage with no falling notes after pressing Space" bug forever.
 */

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIR = path.resolve(__dirname, '..');
const PORT = 4195;
const CDP_PORT = 9245;

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);

const CHROME = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
if (!CHROME) {
  console.error('Chrome executable not found. Set CHROME_PATH to run E2E test.');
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
    await sleep(200);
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

try {
  await waitForHttp(`http://localhost:${PORT}/`);
  await waitForHttp(`http://127.0.0.1:${CDP_PORT}/json/list`);
  const targets = await (await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`)).json();
  const page = targets.find((t) => t.type === 'page');
  const cdp = new CDPClient(page.webSocketDebuggerUrl);
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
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

  const pressRealSpace = async () => {
    await cdp.send('Input.dispatchKeyEvent', {
      type: 'rawKeyDown',
      key: ' ',
      code: 'Space',
      windowsVirtualKeyCode: 32,
      nativeVirtualKeyCode: 32,
    });
    await sleep(40);
    await cdp.send('Input.dispatchKeyEvent', {
      type: 'keyUp',
      key: ' ',
      code: 'Space',
      windowsVirtualKeyCode: 32,
      nativeVirtualKeyCode: 32,
    });
  };

  const readStageState = () =>
    evalJs(`(() => {
      const c = document.querySelector('canvas.stage-canvas');
      const ctx = c.getContext('2d');
      // Sample falling-notes zone (top 65% of canvas, safely above the piano keys)
      const sampleH = Math.floor(c.height * 0.65);
      const img = ctx.getImageData(0, 0, c.width, sampleH).data;
      let brightNotePixels = 0;
      for (let i = 0; i < img.length; i += 16) {
        const r = img[i], g = img[i + 1], b = img[i + 2];
        // Background & grid are dark ebony (#0d0c0a..#22201c -> all channels < 48).
        // Falling note bars are warm brass (#d99b38) or acoustic steel (#5e97ab) -> max channel > 120.
        if (Math.max(r, g, b) > 120 && Math.max(r, g, b) - Math.min(r, g, b) > 30) {
          brightNotePixels++;
        }
      }
      const playBtn = [...document.querySelectorAll('.transport-bar button')].find(
        (b) => b.textContent.trim() === 'Graj' || b.textContent.trim() === 'Pauza'
      );
      return {
        summaryOpen: Boolean(document.querySelector('.summary-overlay')),
        playLabel: playBtn?.textContent?.trim() || '',
        timeLabel: document.querySelector('.transport-time')?.textContent?.trim() || '',
        songTime: Number(c.dataset.songTime),
        visibleNotes: Number(c.dataset.visibleNotes),
        completedFired: c.dataset.completedFired === '1',
        brightNotePixels,
      };
    })()`);

  const completeCurrentSongQuickly = async (modeLabel = 'W rytmie') => {
    await evalJs(
      `[...document.querySelectorAll('.seg-btn')].find(b=>b.textContent.trim()===${JSON.stringify(modeLabel)}).click()`
    );
    await evalJs(`(() => {
      const sl = document.querySelector('#tempo-slider');
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      setter.call(sl, '1.4');
      sl.dispatchEvent(new Event('input', { bubbles: true }));
      sl.dispatchEvent(new Event('change', { bubbles: true }));
    })()`);
    await sleep(100);
    await evalJs(`(() => {
      const track = document.querySelector('.timeline-track');
      const r = track.getBoundingClientRect();
      track.dispatchEvent(new MouseEvent('click', {
        bubbles: true,
        clientX: r.left + r.width * 0.965,
        clientY: r.top + r.height / 2,
      }));
    })()`);
    await sleep(120);
    await evalJs(
      `[...document.querySelectorAll('.transport-bar button')].find(b=>b.textContent.trim()==='Graj')?.click()`
    );
  };

  await cdp.send('Page.navigate', { url: `http://localhost:${PORT}/#studio` });
  let studioReady = false;
  for (let i = 0; i < 60; i++) {
    studioReady = await evalJs(
      `Boolean(document.querySelector('canvas.stage-canvas') && document.querySelector('.seg-btn'))`
    );
    if (studioReady) break;
    await sleep(150);
  }
  if (!studioReady) throw new Error('Studio did not mount within 9s');
  await sleep(250);

  // ── SCENARIO 1: Finish song -> Summary opens -> press SPACE -> must rewind & draw falling notes! ──
  await completeCurrentSongQuickly('W rytmie');
  let opened = false;
  for (let i = 0; i < 45; i++) {
    await sleep(200);
    opened = await evalJs(`Boolean(document.querySelector('.summary-overlay'))`);
    if (opened) break;
  }
  if (!opened) {
    const diag = await readStageState();
    throw new Error(`Scenario 1: Summary overlay did not open — state=${JSON.stringify(diag)}`);
  }

  const beforeSpace = await readStageState();
  console.log('SCENARIO 1 BEFORE SPACE:', beforeSpace);
  if (beforeSpace.visibleNotes !== 0) {
    throw new Error(`Expected 0 visible notes at end of song before Space, got ${beforeSpace.visibleNotes}`);
  }

  await pressRealSpace();
  await sleep(450);

  const afterSpace = await readStageState();
  console.log('SCENARIO 1 AFTER SPACE:', afterSpace);
  if (afterSpace.summaryOpen) throw new Error('Scenario 1 FAIL: Summary stayed open after Space');
  if (afterSpace.playLabel !== 'Pauza') throw new Error(`Scenario 1 FAIL: Expected playing (Pauza), got ${afterSpace.playLabel}`);
  if (afterSpace.completedFired) throw new Error('Scenario 1 FAIL: completedFired still true after Space');
  if (!(afterSpace.songTime < 2.5)) throw new Error(`Scenario 1 FAIL: songTime not rewound (${afterSpace.songTime})`);
  if (!(afterSpace.visibleNotes > 0)) throw new Error(`Scenario 1 FAIL: 0 visible falling notes after Space!`);
  if (!(afterSpace.brightNotePixels > 150)) {
    throw new Error(`Scenario 1 FAIL: Canvas has too few falling-note pixels (${afterSpace.brightNotePixels})`);
  }

  // ── SCENARIO 2: Finish song again -> FOCUS a button in summary -> press SPACE -> still restarts cleanly! ──
  await completeCurrentSongQuickly('W rytmie');
  opened = false;
  for (let i = 0; i < 45; i++) {
    await sleep(200);
    opened = await evalJs(`Boolean(document.querySelector('.summary-overlay'))`);
    if (opened) break;
  }
  if (!opened) throw new Error('Scenario 2: Summary overlay did not open');

  await evalJs(`document.querySelector('.summary-actions button')?.focus()`);
  await sleep(80);
  await pressRealSpace();
  await sleep(450);

  const afterFocusedSpace = await readStageState();
  console.log('SCENARIO 2 AFTER FOCUSED-BUTTON SPACE:', afterFocusedSpace);
  if (afterFocusedSpace.summaryOpen || afterFocusedSpace.playLabel !== 'Pauza' || afterFocusedSpace.visibleNotes <= 0 || afterFocusedSpace.brightNotePixels <= 150) {
    throw new Error(`Scenario 2 FAIL: ${JSON.stringify(afterFocusedSpace)}`);
  }

  // ── SCENARIO 3: Mid-song Space pauses & resumes WITHOUT rewinding to 0:00 ──
  await sleep(1600);
  const midPlaying = await readStageState();
  await pressRealSpace(); // pause
  await sleep(300);
  const midPaused = await readStageState();
  await pressRealSpace(); // resume
  await sleep(250);
  const midResumed = await readStageState();
  console.log('SCENARIO 3 MID-SONG SPACE:', {
    midPlayingT: midPlaying.songTime,
    midPausedLabel: midPaused.playLabel,
    midPausedT: midPaused.songTime,
    midResumedLabel: midResumed.playLabel,
    midResumedT: midResumed.songTime,
  });
  if (midPaused.playLabel !== 'Graj') throw new Error('Scenario 3 FAIL: Space mid-song did not pause');
  if (midResumed.playLabel !== 'Pauza') throw new Error('Scenario 3 FAIL: Second Space mid-song did not resume');
  if (midResumed.songTime < midPaused.songTime - 0.1) {
    throw new Error(`Scenario 3 FAIL: Mid-song Space unexpectedly rewound from ${midPaused.songTime} to ${midResumed.songTime}`);
  }

  // ── SCENARIO 4: Demo ("Odsłuch") mode finishes without summary -> Space MUST still rewind & show notes! ──
  await completeCurrentSongQuickly('Odsłuch');
  let demoEnded = false;
  for (let i = 0; i < 45; i++) {
    await sleep(200);
    const st = await readStageState();
    if (st.playLabel === 'Graj' && st.completedFired) {
      demoEnded = true;
      break;
    }
  }
  if (!demoEnded) throw new Error('Scenario 4: Demo mode did not reach end of song');

  await pressRealSpace();
  await sleep(450);
  const afterDemoSpace = await readStageState();
  console.log('SCENARIO 4 AFTER DEMO-END SPACE:', afterDemoSpace);
  if (afterDemoSpace.playLabel !== 'Pauza' || afterDemoSpace.completedFired || afterDemoSpace.visibleNotes <= 0 || afterDemoSpace.brightNotePixels <= 150) {
    throw new Error(`Scenario 4 FAIL: ${JSON.stringify(afterDemoSpace)}`);
  }

  cdp.close();
  console.log('ALL 4 E2E SPACE-RESTART REGRESSION SCENARIOS PASSED!');
} finally {
  try {
    chrome.kill();
  } catch {}
  try {
    server.kill();
  } catch {}
}
