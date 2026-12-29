/**
 * Pure-JS Standard MIDI File (SMF Format 1) Writer with Casio LK-280 Navigate Channels.
 *
 * Track 0: Conductor track (title, tempo, time signature)
 * Track 1: Right Hand -> MIDI Channel 4 (0-indexed 3) [Casio LK-280 Right Hand Key Lighting]
 * Track 2: Left Hand  -> MIDI Channel 3 (0-indexed 2) [Casio LK-280 Left Hand Key Lighting]
 */

function encodeVLQ(value) {
  let v = Math.max(0, Math.round(value));
  const out = [v & 0x7f];
  v >>= 7;
  while (v > 0) {
    out.push((v & 0x7f) | 0x80);
    v >>= 7;
  }
  out.reverse();
  return out;
}

function uint32BE(n) {
  return [(n >>> 24) & 0xff, (n >>> 16) & 0xff, (n >>> 8) & 0xff, n & 0xff];
}

function uint16BE(n) {
  return [(n >>> 8) & 0xff, n & 0xff];
}

function asciiBytes(str, maxLen = 100) {
  const s = String(str || '').slice(0, maxLen);
  const out = [];
  for (let i = 0; i < s.length; i++) {
    const code = s.charCodeAt(i);
    out.push(code >= 32 && code <= 126 ? code : 32);
  }
  return out;
}

function makeChunk(tag, payload) {
  return [...asciiBytes(tag, 4), ...uint32BE(payload.length), ...payload];
}

function metaText(metaType, text) {
  const raw = asciiBytes(text, 100);
  return [0xff, metaType, ...encodeVLQ(raw.length), ...raw];
}

function buildTrack(events) {
  const prio = (data) => {
    const st = data[0] || 0;
    if (st >= 0x80 && st <= 0x8f) return 1;
    if (st === 0xff && data[1] === 0x2f) return 99;
    if (st === 0xff) return 0;
    if ((st >= 0xc0 && st <= 0xcf) || (st >= 0xb0 && st <= 0xbf)) return 2;
    return 3;
  };
  const sorted = events.slice().sort((a, b) => a.tick - b.tick || prio(a.data) - prio(b.data));
  const buf = [];
  let lastTick = 0;
  for (const ev of sorted) {
    const delta = Math.max(0, ev.tick - lastTick);
    lastTick = ev.tick;
    buf.push(...encodeVLQ(delta), ...ev.data);
  }
  // End of Track
  buf.push(0x00, 0xff, 0x2f, 0x00);
  return makeChunk('MTrk', buf);
}

/**
 * Convert song notes into a Uint8Array Standard MIDI File (.mid) for Casio LK-280.
 */
export function notesToCasioMidiBytes(notes, options = {}) {
  const bpm = Math.max(30, Math.min(240, Number(options.bpm) || 110));
  const title = options.title || 'Piano Studio Arrangement';
  const tpq = 480;
  const usPerQuarter = Math.round(60_000_000 / bpm);
  const ticksPerSec = (bpm / 60) * tpq;

  const track0 = [
    { tick: 0, data: metaText(0x03, title) },
    { tick: 0, data: [0xff, 0x51, 0x03, (usPerQuarter >> 16) & 0xff, (usPerQuarter >> 8) & 0xff, usPerQuarter & 0xff] },
    { tick: 0, data: [0xff, 0x58, 0x04, 0x04, 0x02, 0x18, 0x08] },
  ];

  const rhCh = 3; // Casio Ch 4
  const lhCh = 2; // Casio Ch 3

  const rhEvents = [
    { tick: 0, data: metaText(0x03, 'Right Hand (Casio Ch 4)') },
    { tick: 0, data: [0xc0 | rhCh, 0] },
  ];
  const lhEvents = [
    { tick: 0, data: metaText(0x03, 'Left Hand (Casio Ch 3)') },
    { tick: 0, data: [0xc0 | lhCh, 0] },
  ];

  for (const n of notes || []) {
    const pitch = Math.max(21, Math.min(108, Math.round(n.pitch)));
    const vel = Math.max(1, Math.min(127, Math.round(n.velocity || 84)));
    const startS = Math.max(0, Number(n.start) || 0);
    const endS = Math.max(startS + 0.05, Number(n.end ?? startS + (Number(n.duration) || 0.3)));
    const tOn = Math.round(startS * ticksPerSec);
    const tOff = Math.max(tOn + 12, Math.round(endS * ticksPerSec));

    if (n.hand === 'left') {
      lhEvents.push({ tick: tOn, data: [0x90 | lhCh, pitch, vel] });
      lhEvents.push({ tick: tOff, data: [0x80 | lhCh, pitch, 0] });
    } else {
      rhEvents.push({ tick: tOn, data: [0x90 | rhCh, pitch, vel] });
      rhEvents.push({ tick: tOff, data: [0x80 | rhCh, pitch, 0] });
    }
  }

  const header = makeChunk('MThd', [...uint16BE(1), ...uint16BE(3), ...uint16BE(tpq)]);
  return new Uint8Array([...header, ...buildTrack(track0), ...buildTrack(rhEvents), ...buildTrack(lhEvents)]);
}

/**
 * Trigger a browser download of a Casio LK-280 .mid file directly from a song object.
 */
export function downloadSongAsCasioMidi(song) {
  if (!song || !song.notes?.length) return;
  const bytes = notesToCasioMidiBytes(song.notes, { bpm: song.bpm, title: song.title });
  const blob = new Blob([bytes], { type: 'audio/midi' });
  const url = URL.createObjectURL(blob);
  const safeName =
    String(song.title || 'piano_studio')
      .replace(/[^a-zA-Z0-9_\-\s]+/g, '')
      .trim()
      .replace(/\s+/g, '_')
      .slice(0, 60) || 'piano_studio';
  const a = document.createElement('a');
  a.href = url;
  a.download = `${safeName}_${song.arrangementPreset || 'medium'}_LK280.mid`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
