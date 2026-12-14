/**
 * Pure-JS Standard MIDI File (.mid / .midi) parser supporting Format 0 & Format 1.
 * Automatically converts tempo maps to seconds, splits hands cleanly, folds notes
 * to 61-key Casio LK-280 range when desired, and assigns basic fingerings.
 */

import { CASIO_61_MAX, CASIO_61_MIN } from '../utils/musicTheory.js';

function readUint32(view, offset) {
  return view.getUint32(offset, false);
}

function readUint16(view, offset) {
  return view.getUint16(offset, false);
}

function readVLQ(bytes, posRef) {
  let val = 0;
  while (posRef.i < bytes.length) {
    const b = bytes[posRef.i++];
    val = (val << 7) | (b & 0x7f);
    if ((b & 0x80) === 0) break;
  }
  return val;
}

function fit61(pitch) {
  let p = pitch;
  while (p < CASIO_61_MIN) p += 12;
  while (p > CASIO_61_MAX) p -= 12;
  return p;
}

export function parseMidiArrayBuffer(buffer, fileName = 'Zaimportowany MIDI', options = {}) {
  const { fitTo61 = true } = options;
  const bytes = new Uint8Array(buffer);
  const view = new DataView(buffer);

  if (bytes.length < 14) {
    throw new Error('Plik MIDI jest pusty lub uszkodzony.');
  }
  const headerTag = String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3]);
  if (headerTag !== 'MThd') {
    throw new Error('To nie jest poprawny plik Standard MIDI (.mid).');
  }

  const headerLen = readUint32(view, 4);
  const trackCount = readUint16(view, 10);
  const division = readUint16(view, 12);
  if (division & 0x8000) {
    throw new Error('Format SMPTE MIDI nie jest obsługiwany.');
  }
  const tpq = division || 480;

  let offset = 8 + headerLen;
  const tempoEvents = [{ tick: 0, usPerBeat: 500000 }]; // 120 BPM default
  let timeSig = [4, 4];
  const rawTracks = [];

  for (let t = 0; t < trackCount && offset + 8 <= bytes.length; t++) {
    const tag = String.fromCharCode(bytes[offset], bytes[offset + 1], bytes[offset + 2], bytes[offset + 3]);
    const len = readUint32(view, offset + 4);
    offset += 8;
    if (tag !== 'MTrk') {
      offset += len;
      continue;
    }

    const end = Math.min(bytes.length, offset + len);
    const pos = { i: offset };
    let tick = 0;
    let runningStatus = 0;
    const openNotes = new Map();
    const notes = [];
    let trackName = '';

    while (pos.i < end) {
      const delta = readVLQ(bytes, pos);
      tick += delta;
      if (pos.i >= end) break;

      let status = bytes[pos.i];
      if (status & 0x80) {
        pos.i++;
        if (status < 0xf0) runningStatus = status;
      } else {
        status = runningStatus;
      }

      if (status === 0xff) {
        // Meta event
        const metaType = bytes[pos.i++];
        const mLen = readVLQ(bytes, pos);
        if (metaType === 0x51 && mLen === 3 && pos.i + 3 <= end) {
          const us = (bytes[pos.i] << 16) | (bytes[pos.i + 1] << 8) | bytes[pos.i + 2];
          tempoEvents.push({ tick, usPerBeat: Math.max(150000, us) });
        } else if (metaType === 0x58 && mLen >= 2 && pos.i + 2 <= end) {
          timeSig = [bytes[pos.i], Math.pow(2, bytes[pos.i + 1])];
        } else if (metaType === 0x03 && mLen > 0) {
          trackName = new TextDecoder('utf-8', { fatal: false })
            .decode(bytes.subarray(pos.i, Math.min(end, pos.i + mLen)))
            .trim();
        }
        pos.i += mLen;
      } else if (status === 0xf0 || status === 0xf7) {
        const sLen = readVLQ(bytes, pos);
        pos.i += sLen;
      } else {
        const type = status & 0xf0;
        const channel = status & 0x0f;
        const d1 = bytes[pos.i++];
        const d2 = type === 0xc0 || type === 0xd0 ? 0 : bytes[pos.i++];

        // Skip MIDI percussion channel (10 -> 0-indexed 9)
        if (channel === 9) continue;

        if (type === 0x90 && d2 > 0) {
          const key = `${channel}:${d1}`;
          if (openNotes.has(key)) {
            const prev = openNotes.get(key);
            if (tick > prev.startTick) {
              notes.push({ ...prev, endTick: tick });
            }
          }
          openNotes.set(key, {
            pitch: d1,
            velocity: d2,
            channel,
            startTick: tick,
          });
        } else if (type === 0x80 || (type === 0x90 && d2 === 0)) {
          const key = `${channel}:${d1}`;
          const prev = openNotes.get(key);
          if (prev) {
            notes.push({ ...prev, endTick: Math.max(prev.startTick + 10, tick) });
            openNotes.delete(key);
          }
        }
      }
    }

    // Flush unclosed notes
    for (const prev of openNotes.values()) {
      notes.push({ ...prev, endTick: Math.max(prev.startTick + tpq / 2, tick) });
    }

    if (notes.length > 0) {
      rawTracks.push({ index: t, name: trackName, notes });
    }
    offset = end;
  }

  if (rawTracks.length === 0) {
    throw new Error('Plik MIDI nie zawiera żadnych nut melodycznych.');
  }

  // Build tempo map -> tickToSec
  tempoEvents.sort((a, b) => a.tick - b.tick);
  const segments = [];
  let accSec = 0;
  let prevTick = 0;
  let prevUs = tempoEvents[0].usPerBeat;
  for (const te of tempoEvents) {
    if (te.tick > prevTick) {
      accSec += ((te.tick - prevTick) / tpq) * (prevUs / 1_000_000);
    }
    segments.push({ tick: te.tick, sec: accSec, usPerBeat: te.usPerBeat });
    prevTick = te.tick;
    prevUs = te.usPerBeat;
  }

  const tickToSec = (tk) => {
    let seg = segments[0];
    for (let i = 1; i < segments.length; i++) {
      if (segments[i].tick <= tk) seg = segments[i];
      else break;
    }
    return seg.sec + ((tk - seg.tick) / tpq) * (seg.usPerBeat / 1_000_000);
  };

  // Detect Casio Ch3/Ch4 or 2-track piano split vs single-track pitch split
  const hasTwoPianoTracks = rawTracks.length === 2;
  let trackHandMap = new Map();
  if (hasTwoPianoTracks) {
    const avg0 = rawTracks[0].notes.reduce((s, n) => s + n.pitch, 0) / rawTracks[0].notes.length;
    const avg1 = rawTracks[1].notes.reduce((s, n) => s + n.pitch, 0) / rawTracks[1].notes.length;
    trackHandMap.set(rawTracks[0].index, avg0 >= avg1 ? 'right' : 'left');
    trackHandMap.set(rawTracks[1].index, avg0 >= avg1 ? 'left' : 'right');
  }

  let allNotes = [];
  for (const tr of rawTracks) {
    const lowName = tr.name.toLowerCase();
    for (const n of tr.notes) {
      let hand;
      if (n.channel === 2) hand = 'left';       // Casio LK-280 Ch 3
      else if (n.channel === 3) hand = 'right'; // Casio LK-280 Ch 4
      else if (lowName.includes('left') || lowName.includes('bass') || lowName.includes('lewa')) hand = 'left';
      else if (lowName.includes('right') || lowName.includes('melody') || lowName.includes('prawa')) hand = 'right';
      else if (trackHandMap.has(tr.index)) hand = trackHandMap.get(tr.index);
      else hand = n.pitch >= 60 ? 'right' : 'left';

      const start = tickToSec(n.startTick);
      const end = Math.max(start + 0.06, tickToSec(n.endTick));
      const pitch = fitTo61 ? fit61(n.pitch) : Math.max(21, Math.min(108, n.pitch));

      allNotes.push({
        pitch,
        start,
        end,
        duration: end - start,
        velocity: n.velocity,
        hand,
        finger: 0,
      });
    }
  }

  allNotes.sort((a, b) => a.start - b.start || a.pitch - b.pitch);
  // Trim initial silence so song starts cleanly at 0.8s
  const firstStart = allNotes[0]?.start || 0;
  if (firstStart > 1.0) {
    const shift = firstStart - 0.8;
    allNotes = allNotes.map((n) => ({
      ...n,
      start: Number((n.start - shift).toFixed(4)),
      end: Number((n.end - shift).toFixed(4)),
      duration: Number((n.end - n.start).toFixed(4)),
    }));
  }

  const bpm = Math.round(60_000_000 / (segments[0]?.usPerBeat || 500000));
  const duration = allNotes.reduce((mx, n) => Math.max(mx, n.end), 0);
  const title = fileName.replace(/\.(mid|midi)$/i, '').replace(/[_-]+/g, ' ').trim() || 'Plik MIDI';

  return {
    id: `midi_${Date.now().toString(36)}`,
    title,
    artist: 'Zaimportowany plik MIDI',
    category: 'YouTube i własne',
    source: 'midi',
    difficulty: 3,
    bpm: Math.max(40, Math.min(220, bpm)),
    duration: Number(duration.toFixed(2)),
    timeSignature: timeSig,
    notes: allNotes,
    sections: [
      { label: 'Początek', time: 0 },
      ...(duration > 24 ? [{ label: 'Środek', time: Number((duration * 0.5).toFixed(1)) }] : []),
    ],
    description: `Zaimportowany plik MIDI (${allNotes.length} nut${fitTo61 ? ', dopasowany do 61 klawiszy Casio LK-280' : ''}).`,
  };
}
