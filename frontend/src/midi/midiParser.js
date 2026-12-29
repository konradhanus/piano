/**
 * Pure-JS Standard MIDI File (.mid / .midi / RIFF .rmi) Parser supporting Format 0, 1 & 2,
 * TPQ & SMPTE time divisions, full SysEx / System Common / Realtime handling, running status,
 * Casio LK-280 Ch3/Ch4 split, ergonomic fingerings (1–5), and Easy/Medium/Full rearrangement.
 */

import { arrangeNotesForCasio61, fitToCasio61 } from './pianoArranger.js';

function readUint32(view, offset) {
  return view.getUint32(offset, false);
}

function readUint16(view, offset) {
  return view.getUint16(offset, false);
}

function readVLQ(bytes, posRef, limit = bytes.length) {
  let val = 0;
  let count = 0;
  while (posRef.i < limit && count < 4) {
    const b = bytes[posRef.i++];
    val = (val << 7) | (b & 0x7f);
    count++;
    if ((b & 0x80) === 0) break;
  }
  return val;
}

/**
 * Locate the 'MThd' header chunk (handles raw .mid as well as Windows RIFF-wrapped .mid/.rmi).
 */
function findMidiHeaderOffset(bytes) {
  const maxScan = Math.min(bytes.length - 14, 512);
  for (let i = 0; i <= maxScan; i++) {
    if (
      bytes[i] === 0x4d && // M
      bytes[i + 1] === 0x54 && // T
      bytes[i + 2] === 0x68 && // h
      bytes[i + 3] === 0x64 // d
    ) {
      return i;
    }
  }
  return -1;
}

export function parseMidiArrayBuffer(buffer, fileName = 'Zaimportowany MIDI', options = {}) {
  const { fitTo61 = true, difficulty = 'medium' } = options;

  const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);

  if (bytes.length < 14) {
    throw new Error('Plik MIDI jest pusty lub uszkodzony (za mało bajtów).');
  }

  const mthdOffset = findMidiHeaderOffset(bytes);
  if (mthdOffset === -1) {
    throw new Error('To nie jest poprawny plik Standard MIDI (.mid) — brak nagłówka MThd.');
  }

  const headerLen = readUint32(view, mthdOffset + 4);
  if (headerLen < 6 || mthdOffset + 8 + headerLen > bytes.length) {
    throw new Error('Uszkodzony nagłówek pliku MIDI (nieprawidłowa długość MThd).');
  }

  const trackCount = readUint16(view, mthdOffset + 10);
  const division = readUint16(view, mthdOffset + 12);

  // Support both standard TPQ and SMPTE timecode MIDI files
  const isSmpte = Boolean(division & 0x8000);
  let tpq = 480;
  let smpteTicksPerSec = 0;
  if (isSmpte) {
    const rawFps = (division >> 8) & 0xff;
    const negFps = rawFps >= 128 ? 256 - rawFps : rawFps;
    const fps = negFps === 29 ? 29.97 : Math.max(24, negFps || 25);
    const ticksPerFrame = Math.max(1, division & 0xff);
    smpteTicksPerSec = fps * ticksPerFrame;
  } else {
    tpq = Math.max(1, division || 480);
  }

  let offset = mthdOffset + 8 + headerLen;
  const tempoEvents = [{ tick: 0, usPerBeat: 500000 }]; // 120 BPM default
  let timeSig = [4, 4];
  const rawTracks = [];

  for (let t = 0; t < Math.max(1, trackCount) && offset + 8 <= bytes.length; t++) {
    const tag = String.fromCharCode(bytes[offset], bytes[offset + 1], bytes[offset + 2], bytes[offset + 3]);
    const len = readUint32(view, offset + 4);
    offset += 8;

    const end = Math.min(bytes.length, offset + len);
    if (tag !== 'MTrk') {
      offset = end;
      continue;
    }

    const pos = { i: offset };
    let tick = 0;
    let runningStatus = 0;
    const openNotes = new Map();
    const notes = [];
    let trackName = '';

    while (pos.i < end) {
      const delta = readVLQ(bytes, pos, end);
      tick += delta;
      if (pos.i >= end) break;

      let status = bytes[pos.i];
      if (status & 0x80) {
        pos.i++;
        if (status < 0xf0) {
          runningStatus = status;
        } else if (status < 0xf8) {
          // System Common / SysEx cancels running status per SMF spec
          runningStatus = 0;
        }
      } else {
        if (!runningStatus) {
          // Skip unexpected orphan data byte safely instead of corrupting the track
          pos.i++;
          continue;
        }
        status = runningStatus;
      }

      if (status === 0xff) {
        if (pos.i >= end) break;
        const metaType = bytes[pos.i++];
        const mLen = readVLQ(bytes, pos, end);
        const dataEnd = Math.min(end, pos.i + mLen);
        if (metaType === 0x2f) {
          // End of Track — stop reading trailing padding bytes
          break;
        } else if (metaType === 0x51 && mLen === 3 && pos.i + 3 <= end) {
          const us = (bytes[pos.i] << 16) | (bytes[pos.i + 1] << 8) | bytes[pos.i + 2];
          if (us > 0) tempoEvents.push({ tick, usPerBeat: Math.max(120000, Math.min(3_000_000, us)) });
        } else if (metaType === 0x58 && mLen >= 2 && pos.i + 2 <= end) {
          const num = Math.max(1, Math.min(16, bytes[pos.i] || 4));
          const den = Math.pow(2, Math.min(5, bytes[pos.i + 1] || 2));
          timeSig = [num, den];
        } else if (metaType === 0x03 && mLen > 0) {
          trackName = new TextDecoder('utf-8', { fatal: false })
            .decode(bytes.subarray(pos.i, dataEnd))
            .trim();
        }
        pos.i = dataEnd;
      } else if (status === 0xf0 || status === 0xf7) {
        // SysEx event
        const sLen = readVLQ(bytes, pos, end);
        pos.i = Math.min(end, pos.i + sLen);
      } else if (status >= 0xf1 && status <= 0xf6) {
        // System Common events (1, 2, or 0 data bytes)
        if (status === 0xf2) pos.i = Math.min(end, pos.i + 2);
        else if (status === 0xf1 || status === 0xf3) pos.i = Math.min(end, pos.i + 1);
      } else if (status >= 0xf8) {
        // System Realtime (0 data bytes)
        continue;
      } else {
        const type = status & 0xf0;
        const channel = status & 0x0f;
        if (pos.i >= end) break;
        const d1 = bytes[pos.i++];
        const isOneByte = type === 0xc0 || type === 0xd0;
        if (!isOneByte && pos.i >= end) break;
        const d2 = isOneByte ? 0 : bytes[pos.i++];

        // Skip GM percussion channel (Ch 10 -> 0-indexed 9)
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
      const fallbackLen = isSmpte ? Math.round(smpteTicksPerSec * 0.25) : Math.round(tpq / 2);
      notes.push({ ...prev, endTick: Math.max(prev.startTick + fallbackLen, tick) });
    }

    if (notes.length > 0) {
      rawTracks.push({ index: t, name: trackName, notes });
    }
    offset = end;
  }

  if (rawTracks.length === 0) {
    throw new Error('Plik MIDI nie zawiera żadnych nut melodycznych (np. zawiera wyłącznie ścieżkę perkusyjną).');
  }

  // Build tempo map -> tickToSec
  let tickToSec;
  let initialBpm = 120;
  if (isSmpte) {
    tickToSec = (tk) => tk / smpteTicksPerSec;
    initialBpm = 120;
  } else {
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
    initialBpm = Math.round(60_000_000 / (segments[0]?.usPerBeat || 500000));
    tickToSec = (tk) => {
      let seg = segments[0];
      for (let i = 1; i < segments.length; i++) {
        if (segments[i].tick <= tk) seg = segments[i];
        else break;
      }
      return seg.sec + ((tk - seg.tick) / tpq) * (seg.usPerBeat / 1_000_000);
    };
  }

  // Detect Casio Ch3/Ch4 or 2-track piano split vs multi-track/single-track pitch split
  const trackHandMap = new Map();
  if (rawTracks.length === 2) {
    const avg0 = rawTracks[0].notes.reduce((s, n) => s + n.pitch, 0) / rawTracks[0].notes.length;
    const avg1 = rawTracks[1].notes.reduce((s, n) => s + n.pitch, 0) / rawTracks[1].notes.length;
    trackHandMap.set(rawTracks[0].index, avg0 >= avg1 ? 'right' : 'left');
    trackHandMap.set(rawTracks[1].index, avg0 >= avg1 ? 'left' : 'right');
  }

  const rawNotes = [];
  for (const tr of rawTracks) {
    const lowName = tr.name.toLowerCase();
    for (const n of tr.notes) {
      let hand;
      if (n.channel === 2) hand = 'left'; // Casio LK-280 Ch 3
      else if (n.channel === 3) hand = 'right'; // Casio LK-280 Ch 4
      else if (lowName.includes('left') || lowName.includes('bass') || lowName.includes('lewa')) hand = 'left';
      else if (lowName.includes('right') || lowName.includes('melody') || lowName.includes('prawa')) hand = 'right';
      else if (trackHandMap.has(tr.index)) hand = trackHandMap.get(tr.index);
      else hand = n.pitch >= 60 ? 'right' : 'left';

      const start = tickToSec(n.startTick);
      const end = Math.max(start + 0.06, tickToSec(n.endTick));
      const pitch = fitTo61 ? fitToCasio61(n.pitch) : Math.max(21, Math.min(108, n.pitch));

      rawNotes.push({
        pitch,
        start: Number(start.toFixed(4)),
        end: Number(end.toFixed(4)),
        velocity: n.velocity,
        hand,
      });
    }
  }

  const arranged = arrangeNotesForCasio61(rawNotes, {
    difficulty,
    fit61: fitTo61,
    bpm: Math.max(44, Math.min(220, initialBpm)),
    timeSignature: timeSig,
  });

  const title = fileName.replace(/\.(mid|midi|rmi)$/i, '').replace(/[_-]+/g, ' ').trim() || 'Plik MIDI';
  const diffLevel = difficulty === 'easy' ? 2 : difficulty === 'full' ? 4 : 3;

  return {
    id: `midi_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
    title,
    artist: 'Zaimportowany plik MIDI',
    category: 'Własne',
    genre: 'Własne',
    decade: 'Własne',
    source: 'midi',
    difficulty: diffLevel,
    arrangementPreset: difficulty,
    fit61: Boolean(fitTo61),
    bpm: arranged.bpm,
    duration: arranged.duration,
    timeSignature: arranged.timeSignature,
    notes: arranged.notes,
    rawNotes: rawNotes.length <= 2800 ? rawNotes : rawNotes.slice(0, 2800),
    sections: arranged.sections,
    description: `Zaimportowany plik MIDI (${arranged.notes.length} nut${fitTo61 ? ', dopasowany do 61 klawiszy Casio LK-280' : ''}).`,
  };
}

/**
 * Instantly re-arrange an already-imported local MIDI or browser-transcribed audio song
 * across 'easy' | 'medium' | 'full' presets without touching any backend!
 */
export function rearrangeLocalSong(song, nextPreset = 'medium') {
  if (!song) return song;
  const sourceNotes = Array.isArray(song.rawNotes) && song.rawNotes.length > 0 ? song.rawNotes : song.notes;
  const arranged = arrangeNotesForCasio61(sourceNotes, {
    difficulty: nextPreset,
    fit61: song.fit61 !== false,
    bpm: song.bpm,
    timeSignature: song.timeSignature || [4, 4],
  });
  const diffLevel = nextPreset === 'easy' ? 2 : nextPreset === 'full' ? 4 : 3;
  return {
    ...song,
    difficulty: diffLevel,
    arrangementPreset: nextPreset,
    bpm: arranged.bpm,
    duration: arranged.duration,
    notes: arranged.notes,
    sections: arranged.sections,
  };
}
