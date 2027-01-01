/**
 * Web MIDI API & Casio LK-280 Physical LED Key Lighting Controller.
 *
 * Casio LK-280 Navigate Channels protocol:
 *  - MIDI Channel 3 (0-indexed 2): Left Hand physical LED key lighting
 *  - MIDI Channel 4 (0-indexed 3): Right Hand physical LED key lighting
 *
 * Reliability features for Casio LK-280 hardware:
 *  - Sends CC7/CC11 only once on connect/settings change (never floods before every Note On)
 *  - Defaults silentLights to false (CC7=100, velocity=96) so Casio firmware never suppresses LEDs
 *  - Tracks note instances (id + pitch + hand), forcing clean Note Off -> 22ms -> Note On
 *    re-triggers on repeated identical pitches (e.g. E4 -> E4) and after physical key release
 *  - Supports pulsing physical LEDs when clicking on-screen keys (min 180ms pulse)
 */

import { masteryTracker } from '../utils/masteryTracker.js';
import { isNativeApp } from '../services/nativePlatform.js';
import { isNativeMidiAvailable, openNativeMidiAccess } from '../services/nativeMidiBridge.js';

const LEGACY_STORAGE_KEY_V3 = 'klawisz_casio_midi_settings_v3';
const STORAGE_KEY = 'klawisz_casio_midi_settings_v4';
const OUTPUT_DISABLED_ID = '__none__';

export const DEFAULT_MIDI_SETTINGS = {
  preset: 'casio_lk280', // 'casio_lk280' (Ch3/Ch4) | 'channel_1' | 'custom'
  leftChannel: 3,        // 1..16 (Casio LK-280 default Left Hand Navigate Channel)
  rightChannel: 4,       // 1..16 (Casio LK-280 default Right Hand Navigate Channel)
  keyLightingEnabled: true,
  silentLights: true,    // ON by default (CC7=0 & CC11=0) so guide LEDs NEVER play sound automatically
  lightVelocity: 96,     // Strong velocity so LK-280 LEDs light reliably while CC7=0 keeps them silent
  sendAudioToCasio: true, // ON by default: route Odsłuch/Demo playback to keyboard speakers on MIDI Ch 1 instead of laptop
  midiThruEnabled: false, // Optional: route physical keys through active MIDI tone when Local Control = Off on LK-280
  liveToneMode: 'casio_sysex', // 'casio_sysex' | 'casio_thru' | 'browser_synth'
  lookaheadMs: 0,
  preferredInputId: '',
  preferredOutputId: '',
};

/**
 * Official Casio LK-280 / CTK-4200 System Exclusive constants & frame builders
 * (MIDI Implementation §19, §24.3: Header F0 44 16 01 7F, IPR=01 / IPS=02, no checksum).
 */
export const CASIO_SYSEX = {
  HEADER: [0xf0, 0x44, 0x16, 0x01, 0x7f],
  ACTION_IPR: 0x01,
  ACTION_IPS: 0x02,
  CAT_SYSTEM: 0x00,
  CAT_PATCH: 0x02,
  PART_A01: 0x00, // Keyboard Main (physical keys)
  PART_B01: 0x10, // External MIDI Channel 1
  PRM_MODEL_NAME: [0x00, 0x00],
  PRM_PART_ENABLE: [0x68, 0x00],
  PRM_TONE_NUM: [0x6a, 0x00],
  PRM_PART_VOLUME: [0x6d, 0x00],
};

export function buildCasioSysexFrame({
  action = CASIO_SYSEX.ACTION_IPR,
  category = CASIO_SYSEX.CAT_PATCH,
  partNum = CASIO_SYSEX.PART_A01,
  prmLo = 0x6a,
  prmHi = 0x00,
  lenLo = 0x00,
  lenHi = 0x00,
  data = [],
} = {}) {
  return [
    0xf0,
    0x44,
    0x16,
    0x01,
    0x7f,
    action & 0x7f,
    category & 0x7f,
    0x00,
    0x00,
    0x00,
    partNum & 0x7f,
    0x00,
    0x00,
    prmLo & 0x7f,
    prmHi & 0x7f,
    0x00,
    0x00,
    lenLo & 0x7f,
    lenHi & 0x7f,
    ...(data || []).map((b) => b & 0x7f),
    0xf7,
  ];
}

export function buildCasioModelNameIpr() {
  return buildCasioSysexFrame({
    action: CASIO_SYSEX.ACTION_IPR,
    category: CASIO_SYSEX.CAT_SYSTEM,
    partNum: 0x00,
    prmLo: 0x00,
    prmHi: 0x00,
    lenLo: 0x07,
    lenHi: 0x00,
  });
}

export function buildCasioPartIpr(partNum, prmLo, prmHi = 0x00) {
  if (Array.isArray(prmLo)) {
    return buildCasioSysexFrame({
      action: CASIO_SYSEX.ACTION_IPR,
      category: CASIO_SYSEX.CAT_PATCH,
      partNum,
      prmLo: prmLo[0] ?? 0x00,
      prmHi: prmLo[1] ?? 0x00,
    });
  }
  return buildCasioSysexFrame({
    action: CASIO_SYSEX.ACTION_IPR,
    category: CASIO_SYSEX.CAT_PATCH,
    partNum,
    prmLo,
    prmHi,
  });
}

export function buildCasioPartIps(partNum, prmLo, prmHi = 0x00, data = []) {
  if (Array.isArray(prmLo)) {
    return buildCasioSysexFrame({
      action: CASIO_SYSEX.ACTION_IPS,
      category: CASIO_SYSEX.CAT_PATCH,
      partNum,
      prmLo: prmLo[0] ?? 0x00,
      prmHi: prmLo[1] ?? 0x00,
      data: Array.isArray(prmHi) ? prmHi : data,
    });
  }
  return buildCasioSysexFrame({
    action: CASIO_SYSEX.ACTION_IPS,
    category: CASIO_SYSEX.CAT_PATCH,
    partNum,
    prmLo,
    prmHi,
    data,
  });
}

export function loadMidiSettings() {
  try {
    const rawV4 = localStorage.getItem(STORAGE_KEY);
    if (rawV4) {
      const parsed = JSON.parse(rawV4);
      const merged = { ...DEFAULT_MIDI_SETTINGS, ...parsed };
      if (!parsed.liveToneMode && parsed.midiThruEnabled === true) {
        merged.liveToneMode = 'casio_thru';
      }
      return merged;
    }
    // One-time migration from v3: keep user's ports/channels while enabling keyboard Odsłuch audio by default
    const rawV3 = localStorage.getItem(LEGACY_STORAGE_KEY_V3);
    if (rawV3) {
      const parsed = JSON.parse(rawV3);
      const migrated = { ...DEFAULT_MIDI_SETTINGS, ...parsed, sendAudioToCasio: true };
      saveMidiSettings(migrated);
      return migrated;
    }
    return { ...DEFAULT_MIDI_SETTINGS };
  } catch {
    return { ...DEFAULT_MIDI_SETTINGS };
  }
}

export function saveMidiSettings(settings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage errors
  }
}

function isCasioName(name = '') {
  return /casio|lk-?280|lk-?\d/i.test(name);
}

function isSoftwareSynthName(name = '') {
  return /microsoft gs wavetable|microsoft midi mapper|midi mapper|gs wavetable|apple dls|fluidsynth|timidity/i.test(
    name
  );
}

class CasioMidiController {
  constructor() {
    this.access = null;
    const hasWebMidi = typeof navigator !== 'undefined' && typeof navigator.requestMIDIAccess === 'function';
    this.supported = hasWebMidi || isNativeMidiAvailable();
    this.transport = 'none'; // 'web' | 'native' | 'none'
    this.permissionState = 'idle'; // 'idle' | 'granted' | 'denied' | 'unsupported'
    this.errorMessage = '';
    this.sysexEnabled = false;
    this.casioModelName = '';
    // 'idle' | 'syncing' | 'synced_a01' | 'synced_soft_local' | 'no_sysex' | 'timeout'
    this.casioA01SyncStatus = 'idle';
    this.softLocalActive = false;
    // CHEATER Mode interception: suppresses raw MIDI Thru and (when SysEx active) mutes Casio A01
    // so only the corrected target pitch sent via sendCheaterAudioNote() sounds on speakers.
    this.cheaterIntercept = false;
    this.cheaterMutedA01 = false;

    this.inputs = [];
    this.outputs = [];
    this.activeInput = null;
    this.activeOutput = null;

    this.settings = loadMidiSettings();

    // Map of `${ch0}:${pitch}` -> { id, ch, p, sentAt }
    this.litNotes = new Map();
    // Active click/preview pulses from on-screen keyboard: `${ch0}:${pitch}` -> timeoutId
    this.pulseTimers = new Map();
    // Tracked audible playback notes sent to hardware keyboard (Channel 1 active tone)
    this.audioNoteTimers = new Map(); // pitch -> timeoutId
    this.activeAudioPitches = new Set();
    this.audioChannelReady = false;
    // Active Casio LK-280 Tone Bank selection applied on Channel 1 (null -> legacy GM Piano 0)
    this.activeTone = null;
    // Self-calibrated Casio LK-280 SysEx Tone Num bytes: toneKey -> [d0, d1]
    this.calibratedToneBytes = new Map();
    this._pendingSysexWaiters = [];
    this._sysexSyncSeq = 0;
    this._lastSyncPromise = Promise.resolve();
    // Track currently pressed keys from hardware keyboard
    this.pressedKeys = new Set();
    // Recent outgoing notes for hardware/cable MIDI echo & loopback suppression
    this.recentSentNotes = new Map(); // pitch -> { ch, vel, sentAt, source }
    this.recentSentNoteOffs = new Map(); // pitch -> { ch, sentAt, source }
    this.echoBlockedCount = 0;

    // Listeners
    this.stateListeners = new Set();
    this.noteListeners = new Set();
    this.sustainListeners = new Set();

    if (typeof window !== 'undefined') {
      window.addEventListener('beforeunload', () => {
        this.restoreCasioA01Local({ emit: false });
        this.allLightsOff();
      });
      // Keep-alive loop so long held notes or Wait Mode pauses NEVER dim due to Casio voice decay
      setInterval(() => this._refreshLongLitKeys(), 900);
    }
  }

  _refreshLongLitKeys() {
    // Only refresh silently (CC7=0 & CC11=0) — never audibly re-strike a held key!
    if (!this.activeOutput || !this.settings.keyLightingEnabled || !this.settings.silentLights || this.litNotes.size === 0) {
      return;
    }
    const now = performance.now();
    const keepAliveMs = 10000;
    const vel = Math.max(48, Math.min(127, this.settings.lightVelocity || 96));
    for (const info of this.litNotes.values()) {
      if (now - info.sentAt >= keepAliveMs) {
        this._sendRaw([0x90 | info.ch, info.p, vel], 0, 'led');
        info.sentAt = now;
      }
    }
  }

  onStateChange(fn) {
    this.stateListeners.add(fn);
    fn(this.getSnapshot());
    return () => this.stateListeners.delete(fn);
  }

  onNote(fn) {
    this.noteListeners.add(fn);
    return () => this.noteListeners.delete(fn);
  }

  onSustain(fn) {
    this.sustainListeners.add(fn);
    return () => this.sustainListeners.delete(fn);
  }

  _emitState() {
    const snap = this.getSnapshot();
    this.stateListeners.forEach((fn) => {
      try {
        fn(snap);
      } catch {
        // ignore listener errors
      }
    });
  }

  getSnapshot() {
    const connectedName = this.activeOutput?.name || this.activeInput?.name || null;
    const isCasio = Boolean(connectedName && isCasioName(connectedName));
    return {
      supported: this.supported,
      transport: this.transport,
      permissionState: this.permissionState,
      errorMessage: this.errorMessage,
      inputs: this.inputs.map((p) => ({
        id: p.id,
        name: p.name || 'Wejście MIDI',
        manufacturer: p.manufacturer || '',
        state: p.state,
        isCasio: isCasioName(p.name),
      })),
      outputs: this.outputs.map((p) => ({
        id: p.id,
        name: p.name || 'Wyjście MIDI',
        manufacturer: p.manufacturer || '',
        state: p.state,
        isCasio: isCasioName(p.name),
      })),
      activeInputId: this.activeInput?.id || '',
      activeOutputId: this.activeOutput?.id || OUTPUT_DISABLED_ID,
      connectedName,
      isConnected: Boolean(this.activeInput || this.activeOutput),
      isCasio,
      litCount: this.litNotes.size,
      activeTone: this.activeTone ? { ...this.activeTone } : null,
      sysexEnabled: this.sysexEnabled,
      casioModelName: this.casioModelName,
      casioA01SyncStatus: this.casioA01SyncStatus,
      softLocalActive: this.softLocalActive,
      cheaterIntercept: this.cheaterIntercept,
      cheaterMutedA01: this.cheaterMutedA01,
      settings: { ...this.settings },
    };
  }

  async connect({ requestSysex = true } = {}) {
    const hasWebMidi = typeof navigator !== 'undefined' && typeof navigator.requestMIDIAccess === 'function';
    const nativeAvailable = isNativeMidiAvailable();
    const useNative = isNativeApp() || (!hasWebMidi && nativeAvailable);
    this.supported = hasWebMidi || nativeAvailable;

    if (useNative) {
      try {
        const nativeAccess = await openNativeMidiAccess();
        if (this.access && this.access !== nativeAccess) {
          this.access.onstatechange = null;
          if (typeof this.access.disconnect === 'function') {
            this.access.disconnect().catch(() => {});
          }
        }
        this.access = nativeAccess;
        this.transport = 'native';
        this.sysexEnabled = Boolean(nativeAccess.sysexEnabled);
        this.permissionState = 'granted';
        this.errorMessage = '';
        this.access.onstatechange = () => this._refreshPorts();
        this._refreshPorts({ forceRebind: true });

        if (this.sysexEnabled && this.activeOutput) {
          this._queryCasioModelName();
        }
        return true;
      } catch (err) {
        this.permissionState = 'denied';
        this.sysexEnabled = false;
        this.transport = 'none';
        this.errorMessage =
          err?.message || 'Nie udało się połączyć z natywnym interfejsem USB/Bluetooth MIDI.';
        this._emitState();
        return false;
      }
    }

    if (!hasWebMidi) {
      this.permissionState = 'unsupported';
      this.sysexEnabled = false;
      this.transport = 'none';
      this.errorMessage =
        'Twoja przeglądarka nie obsługuje Web MIDI API. Użyj Google Chrome, Microsoft Edge lub Opery.';
      this._emitState();
      return false;
    }

    let access = null;
    if (requestSysex) {
      try {
        access = await navigator.requestMIDIAccess({ sysex: true });
      } catch {
        access = null;
      }
    }
    if (!access) {
      try {
        access = await navigator.requestMIDIAccess({ sysex: false });
      } catch {
        this.permissionState = 'denied';
        this.sysexEnabled = false;
        this.transport = 'none';
        this.errorMessage =
          'Brak zgody na dostęp do urządzeń MIDI. Zezwól przeglądarce w ustawieniach witryny i spróbuj ponownie.';
        this._emitState();
        return false;
      }
    }

    if (this.access && this.access !== access) {
      this.access.onstatechange = null;
    }
    this.access = access;
    this.transport = 'web';
    this.sysexEnabled = Boolean(access.sysexEnabled);
    this.permissionState = 'granted';
    this.errorMessage = '';
    this.access.onstatechange = () => this._refreshPorts();
    this._refreshPorts({ forceRebind: true });

    if (this.sysexEnabled && this.activeOutput) {
      this._queryCasioModelName();
    } else if (!this.sysexEnabled && this.activeOutput && this.activeTone && this.settings.liveToneMode === 'casio_sysex') {
      this.casioA01SyncStatus = 'no_sysex';
      this._emitState();
    }
    return true;
  }

  /**
   * Lists currently connected MIDI input & output ports (refreshes native devices if active).
   */
  async listDevices() {
    if (this.access && typeof this.access.refreshDevices === 'function') {
      await this.access.refreshDevices();
      this._refreshPorts();
    }
    const snap = this.getSnapshot();
    return { inputs: snap.inputs, outputs: snap.outputs };
  }

  /**
   * Re-request Web MIDI access with `{ sysex: true }` so Casio LK-280 A01 hardware sync
   * can activate without reloading the page.
   */
  async reconnectWithSysEx() {
    this.restoreCasioA01Local({ emit: false });
    if (this.activeInput) {
      this.activeInput.onmidimessage = null;
    }
    return this.connect({ requestSysex: true });
  }

  _refreshPorts({ forceRebind = false } = {}) {
    if (!this.access) return;

    this.inputs = Array.from(this.access.inputs.values()).filter((p) => p.state === 'connected');
    this.outputs = Array.from(this.access.outputs.values()).filter((p) => p.state === 'connected');

    const pickInputPort = (list, preferredId, current) => {
      if (!forceRebind && current && list.some((p) => p.id === current.id)) return current;
      if (forceRebind && current) {
        const sameId = list.find((p) => p.id === current.id);
        if (sameId) return sameId;
      }
      if (preferredId) {
        const pref = list.find((p) => p.id === preferredId);
        if (pref) return pref;
      }
      const casio = list.find((p) => isCasioName(p.name));
      if (casio) return casio;
      const hw = list.find((p) => !isSoftwareSynthName(p.name));
      return hw || list[0] || null;
    };

    // Output port: prefer Casio LK-280 first, then any real hardware USB MIDI keyboard;
    // NEVER auto-select Windows Microsoft GS Wavetable Synth / software synths.
    const pickOutputPort = (list, preferredId, current) => {
      if (preferredId === OUTPUT_DISABLED_ID) return null;
      if (!forceRebind && current && list.some((p) => p.id === current.id)) return current;
      if (forceRebind && current) {
        const sameId = list.find((p) => p.id === current.id);
        if (sameId) return sameId;
      }
      if (preferredId) {
        const pref = list.find((p) => p.id === preferredId);
        if (pref) return pref;
      }
      const casio = list.find((p) => isCasioName(p.name) && !isSoftwareSynthName(p.name));
      if (casio) return casio;
      const hw = list.find((p) => !isSoftwareSynthName(p.name));
      return hw || null;
    };

    const nextIn = pickInputPort(this.inputs, this.settings.preferredInputId, this.activeInput);
    const nextOut = pickOutputPort(this.outputs, this.settings.preferredOutputId, this.activeOutput);

    if (this.activeInput !== nextIn || forceRebind) {
      if (this.activeInput) this.activeInput.onmidimessage = null;
      this.activeInput = nextIn;
      if (this.activeInput) {
        this.activeInput.onmidimessage = (e) => this._handleMidiMessage(e);
      }
    }

    if (this.activeOutput !== nextOut || forceRebind) {
      if (this.activeOutput && this.activeOutput !== nextOut) {
        this.restoreCasioA01Local({ emit: false });
        this.allLightsOff();
      }
      this.activeOutput = nextOut;
      if (!this.activeOutput) {
        this.softLocalActive = false;
        this.cheaterMutedA01 = false;
        this.casioA01SyncStatus = 'idle';
      } else {
        this._applyOutputChannelLevels();
      }
    }

    this._emitState();
  }

  selectInput(id) {
    if (this.activeInput) this.activeInput.onmidimessage = null;
    this.activeInput = this.inputs.find((p) => p.id === id) || null;
    if (this.activeInput) {
      this.activeInput.onmidimessage = (e) => this._handleMidiMessage(e);
    }
    this.updateSettings({ preferredInputId: id });
  }

  selectOutput(id) {
    this.restoreCasioA01Local({ emit: false });
    this.allLightsOff();
    if (!id || id === OUTPUT_DISABLED_ID) {
      this.activeOutput = null;
      this.casioA01SyncStatus = 'idle';
      this.updateSettings({ preferredOutputId: OUTPUT_DISABLED_ID });
      return;
    }
    this.activeOutput = this.outputs.find((p) => p.id === id) || null;
    if (this.activeOutput) {
      this._applyOutputChannelLevels();
      if (this.sysexEnabled) {
        this._queryCasioModelName();
      }
    }
    this.updateSettings({ preferredOutputId: id });
  }

  updateSettings(partial) {
    const next = { ...this.settings, ...partial };
    if (partial.preset === 'casio_lk280') {
      next.leftChannel = 3;
      next.rightChannel = 4;
    } else if (partial.preset === 'channel_1') {
      next.leftChannel = 1;
      next.rightChannel = 1;
    }
    if (partial.liveToneMode !== undefined && partial.midiThruEnabled === undefined) {
      next.midiThruEnabled = partial.liveToneMode === 'casio_thru';
    } else if (partial.midiThruEnabled !== undefined && partial.liveToneMode === undefined) {
      if (partial.midiThruEnabled) {
        next.liveToneMode = 'casio_thru';
      } else if (this.settings.liveToneMode === 'casio_thru') {
        next.liveToneMode = 'casio_sysex';
      }
    }

    const modeChanged = next.liveToneMode !== this.settings.liveToneMode;
    const channelsChanged =
      next.leftChannel !== this.settings.leftChannel ||
      next.rightChannel !== this.settings.rightChannel ||
      next.silentLights !== this.settings.silentLights ||
      next.keyLightingEnabled !== this.settings.keyLightingEnabled ||
      next.sendAudioToCasio !== this.settings.sendAudioToCasio ||
      next.midiThruEnabled !== this.settings.midiThruEnabled ||
      modeChanged;

    if (modeChanged && next.liveToneMode !== 'casio_sysex') {
      this._sysexSyncSeq += 1;
      this.restoreCasioA01Local({ emit: false });
      this.casioA01SyncStatus = 'idle';
    }

    if (channelsChanged) {
      this.allLightsOff();
      this.audioChannelReady = false;
    }
    this.settings = next;
    saveMidiSettings(next);
    if (channelsChanged && this.activeOutput) {
      this._applyOutputChannelLevels();
    }
    this._emitState();
  }

  _channel0ForHand(hand) {
    const ch1Based = hand === 'left' ? this.settings.leftChannel : this.settings.rightChannel;
    return Math.max(0, Math.min(15, (parseInt(ch1Based, 10) || 4) - 1));
  }

  _audioChannel0() {
    const ledChannels = new Set([this._channel0ForHand('left'), this._channel0ForHand('right')]);
    // Casio LK-280 standard Ch 1 (0-indexed 0) is separate from Navigate Ch 3 & Ch 4.
    // If user put silent LEDs on Ch 1, use Ch 2 (0-indexed 1) for audible playback so LEDs don't mute it.
    if (this.settings.silentLights && ledChannels.has(0)) return 1;
    return 0;
  }

  _normalizeTone(tone) {
    if (!tone || typeof tone !== 'object') return null;
    const program = Math.max(0, Math.min(127, Math.round(Number(tone.program) || 0)));
    const bankMsb = Math.max(0, Math.min(127, Math.round(Number(tone.bankMsb ?? 0) || 0)));
    const bankLsb = Math.max(0, Math.min(127, Math.round(Number(tone.bankLsb ?? 0) || 0)));
    return {
      ...tone,
      program,
      bankMsb,
      bankLsb,
    };
  }

  _sendToneProgram(ch, tone) {
    if (!this.activeOutput || !tone) return false;
    try {
      // Casio LK-280 Tone Bank order: CC0 Bank Select MSB -> CC32 Bank Select LSB -> Program Change
      this.activeOutput.send([0xb0 | ch, 0, tone.bankMsb]);
      this.activeOutput.send([0xb0 | ch, 32, tone.bankLsb]);
      this.activeOutput.send([0xc0 | ch, tone.program]);
      return true;
    } catch {
      return false;
    }
  }

  _isThruActive() {
    return Boolean(
      this.settings.midiThruEnabled ||
        this.settings.liveToneMode === 'casio_thru' ||
        (this.settings.liveToneMode === 'casio_sysex' && this.softLocalActive)
    );
  }

  /**
   * True when incoming physical MIDI keys should trigger the browser Web Audio synthesizer
   * (using the active song's Casio tone profile) instead of relying on Casio's built-in speakers.
   */
  shouldPlayBrowserSynthOnMidiInput() {
    return Boolean(this.settings.liveToneMode === 'browser_synth');
  }

  _toneCacheKey(tone) {
    if (!tone) return '';
    return tone.id || `${tone.bankMsb}:${tone.bankLsb}:${tone.program}`;
  }

  _sendSysexAndAwait(frameBytes, matchFn, timeoutMs = 350) {
    if (!this.activeOutput || !this.sysexEnabled) return Promise.resolve(null);
    return new Promise((resolve) => {
      const waiter = {
        match: matchFn,
        resolve: (val) => {
          clearTimeout(waiter.timer);
          const idx = this._pendingSysexWaiters.indexOf(waiter);
          if (idx !== -1) this._pendingSysexWaiters.splice(idx, 1);
          resolve(val);
        },
        timer: null,
      };
      waiter.timer = setTimeout(() => {
        waiter.resolve(null);
      }, timeoutMs);
      this._pendingSysexWaiters.push(waiter);
      try {
        this.activeOutput.send(frameBytes);
      } catch {
        waiter.resolve(null);
      }
    });
  }

  _handleSysexMessage(data) {
    if (!data || data.length < 21) return;
    if (
      data[0] !== 0xf0 ||
      data[1] !== 0x44 ||
      data[2] !== 0x16 ||
      data[3] !== 0x01 ||
      data[5] !== CASIO_SYSEX.ACTION_IPS ||
      data[data.length - 1] !== 0xf7
    ) {
      return;
    }

    const category = data[6];
    const partNum = data[10];
    const prmLo = data[13];
    const prmHi = data[14];
    const payload = Array.from(data.slice(19, -1));

    if (category === CASIO_SYSEX.CAT_SYSTEM && prmLo === 0x00 && prmHi === 0x00) {
      const modelStr = String.fromCharCode(...payload.filter((b) => b >= 32 && b <= 126)).trim();
      if (modelStr) {
        this.casioModelName = modelStr;
        this._emitState();
      }
    }

    const parsed = { category, partNum, prmLo, prmHi, payload };
    for (const waiter of Array.from(this._pendingSysexWaiters)) {
      try {
        if (waiter.match(parsed)) {
          waiter.resolve(payload);
        }
      } catch {
        // ignore waiter error
      }
    }
  }

  async _queryCasioModelName() {
    if (!this.activeOutput || !this.sysexEnabled) return this.casioModelName;
    const payload = await this._sendSysexAndAwait(
      buildCasioModelNameIpr(),
      (msg) => msg.category === CASIO_SYSEX.CAT_SYSTEM && msg.prmLo === 0x00 && msg.prmHi === 0x00,
      350
    );
    if (!payload) return this.casioModelName;
    const modelStr = String.fromCharCode(...payload.filter((b) => b >= 32 && b <= 126)).trim();
    if (modelStr) {
      this.casioModelName = modelStr;
      this._emitState();
    }
    return this.casioModelName;
  }

  /**
   * Enable or disable CHEATER Mode interception:
   *  - Suppresses direct raw MIDI Thru forwarding in `_handleMidiMessage` so wrong pitches never echo.
   *  - When Casio LK-280 SysEx is active in `casio_sysex` mode, mutes Part A01 (`Part Enable = 0`)
   *    so Casio's own physical keys stay silent while corrected target notes play via `sendCheaterAudioNote`.
   *  - Restores `Part Enable = 1` cleanly when turned off (unless `softLocalActive` still requires mute).
   */
  setCheaterIntercept(enabled) {
    const next = Boolean(enabled);
    this.cheaterIntercept = next;

    if (next) {
      if (this.activeOutput && this.sysexEnabled && this.settings.liveToneMode === 'casio_sysex') {
        if (!this.cheaterMutedA01) {
          try {
            this.activeOutput.send(buildCasioPartIps(CASIO_SYSEX.PART_A01, 0x68, 0x00, [0]));
            this.cheaterMutedA01 = true;
          } catch {
            // ignore disconnect mid-send
          }
        }
        this._ensureAudioChannel({ force: true });
      }
    } else if (this.cheaterMutedA01) {
      this.cheaterMutedA01 = false;
      if (!this.softLocalActive && this.activeOutput && this.sysexEnabled) {
        try {
          this.activeOutput.send(buildCasioPartIps(CASIO_SYSEX.PART_A01, 0x68, 0x00, [1]));
        } catch {
          // ignore disconnect mid-send
        }
      }
    }

    this._emitState();
    return this.cheaterIntercept;
  }

  /**
   * True when CHEATER Mode corrected notes should be routed directly to Casio LK-280's speakers (`B01`).
   */
  shouldRouteCheaterToCasio() {
    return Boolean(
      this.activeOutput &&
        this.settings.liveToneMode !== 'browser_synth' &&
        (this.cheaterMutedA01 ||
          this.softLocalActive ||
          this.settings.liveToneMode === 'casio_thru' ||
          this.settings.midiThruEnabled ||
          this.settings.sendAudioToCasio)
    );
  }

  /**
   * Play/release a CHEATER-corrected target note on Casio LK-280 `B01` using `source='thru'`
   * so rapid repeats are never echo-blocked. Returns false when caller should use browser synth.
   */
  sendCheaterAudioNote(pitch, velocity = 86, on = true) {
    if (!this.shouldRouteCheaterToCasio()) return false;
    const p = Math.max(0, Math.min(127, Math.round(pitch)));
    const ch = this._audioChannel0();
    const prevTimer = this.audioNoteTimers.get(p);
    if (prevTimer) {
      clearTimeout(prevTimer);
      this.audioNoteTimers.delete(p);
    }
    if (on) {
      if (!this._ensureAudioChannel({ force: true })) return false;
      const vel = Math.max(1, Math.min(127, Math.round(velocity || 86)));
      this._sendRaw([0x90 | ch, p, vel], 0, 'thru');
      this.activeAudioPitches.add(p);
    } else {
      this.activeAudioPitches.delete(p);
      this._sendRaw([0x80 | ch, p, 0], 0, 'thru');
    }
    return true;
  }

  /**
   * Restore Casio LK-280 Part A01 (`Part Enable = 1`) whenever Soft-Local or CHEATER A01 mute was engaged.
   * Called automatically on page unload, port disconnect, output change, or leaving `casio_sysex` mode.
   */
  restoreCasioA01Local({ emit = true } = {}) {
    const wasMuted = this.softLocalActive || this.cheaterMutedA01;
    this.softLocalActive = false;
    this.cheaterMutedA01 = false;
    if (wasMuted && this.activeOutput && this.sysexEnabled) {
      try {
        this.activeOutput.send(buildCasioPartIps(CASIO_SYSEX.PART_A01, 0x68, 0x00, [1]));
      } catch {
        // ignore disconnect mid-send
      }
    }
    if (wasMuted && emit) {
      if (this.casioA01SyncStatus === 'synced_soft_local') {
        this.casioA01SyncStatus = 'idle';
      }
      this._emitState();
    }
    return wasMuted;
  }

  /**
   * Self-calibrating Casio LK-280 Group A (`A01`) Tone Num SysEx sync:
   *  1. Reads calibrated 14-bit `Tone Num` (`006A`) from `B01` (cached per tone) after `CC0+CC32+PC` settles.
   *  2. Writes `[d0, d1]` to `A01` (`006A`) and verifies via `IPR A01`.
   *  3. If `A01` confirms `[d0, d1]`, physical keys play the new tone natively (`synced_a01`).
   *  4. If live firmware rejects `A01 Tone Num` while `B01` responded, engages Soft-Local fallback
   *     (`IPS A01 Part Enable = 0` + Thru -> `B01`, `synced_soft_local`), safely restored on disconnect/unload.
   */
  async _syncCasioA01Tone(tone, seqToken) {
    if (!tone || !this.activeOutput || this.settings.liveToneMode !== 'casio_sysex') return;
    if (!this.sysexEnabled) {
      this.casioA01SyncStatus = 'no_sysex';
      this._emitState();
      return;
    }

    this.casioA01SyncStatus = 'syncing';
    this._emitState();

    const isStale = () =>
      seqToken !== this._sysexSyncSeq ||
      !this.activeOutput ||
      !this.sysexEnabled ||
      this.settings.liveToneMode !== 'casio_sysex';

    const cacheKey = this._toneCacheKey(tone);
    let toneBytes = this.calibratedToneBytes.get(cacheKey) || null;
    let b01Confirmed = Boolean(toneBytes);

    if (!toneBytes) {
      await new Promise((r) => setTimeout(r, 25));
      if (isStale()) return;

      const b01Part = CASIO_SYSEX.PART_B01 + this._audioChannel0();
      const b01Reply = await this._sendSysexAndAwait(
        buildCasioPartIpr(b01Part, 0x6a, 0x00),
        (msg) =>
          msg.category === CASIO_SYSEX.CAT_PATCH &&
          msg.partNum === b01Part &&
          msg.prmLo === 0x6a &&
          msg.prmHi === 0x00,
        350
      );
      if (isStale()) return;

      if (b01Reply && b01Reply.length >= 2) {
        toneBytes = b01Reply.slice(0, 2);
        this.calibratedToneBytes.set(cacheKey, toneBytes);
        b01Confirmed = true;
      }
    } else {
      // Yield microtask so synchronous selectTone() CC0/CC32/PC sequence always lands first
      await Promise.resolve();
      if (isStale()) return;
    }

    if (!toneBytes) {
      this.casioA01SyncStatus = 'timeout';
      this._emitState();
      return;
    }

    try {
      this.activeOutput.send(buildCasioPartIps(CASIO_SYSEX.PART_A01, 0x6a, 0x00, toneBytes));
    } catch {
      if (!isStale()) {
        this.casioA01SyncStatus = 'timeout';
        this._emitState();
      }
      return;
    }

    await new Promise((r) => setTimeout(r, 25));
    if (isStale()) return;

    const a01Reply = await this._sendSysexAndAwait(
      buildCasioPartIpr(CASIO_SYSEX.PART_A01, 0x6a, 0x00),
      (msg) =>
        msg.category === CASIO_SYSEX.CAT_PATCH &&
        msg.partNum === CASIO_SYSEX.PART_A01 &&
        msg.prmLo === 0x6a &&
        msg.prmHi === 0x00,
      300
    );
    if (isStale()) return;

    const matched =
      Boolean(a01Reply && a01Reply.length >= 2) &&
      a01Reply[0] === toneBytes[0] &&
      a01Reply[1] === toneBytes[1];

    if (matched) {
      if (this.cheaterIntercept) {
        // Keep A01 muted while CHEATER Mode is active so physical wrong keys stay silent
        try {
          this.activeOutput.send(buildCasioPartIps(CASIO_SYSEX.PART_A01, 0x68, 0x00, [0]));
          this.cheaterMutedA01 = true;
          this._ensureAudioChannel({ force: true });
        } catch {
          // ignore disconnect mid-send
        }
        this.softLocalActive = false;
      } else {
        if (this.softLocalActive) {
          this.restoreCasioA01Local({ emit: false });
        }
        this.softLocalActive = false;
      }
      this.casioA01SyncStatus = 'synced_a01';
      this._emitState();
      return;
    }

    if (b01Confirmed && a01Reply && a01Reply.length >= 2) {
      try {
        this.activeOutput.send(buildCasioPartIps(CASIO_SYSEX.PART_A01, 0x68, 0x00, [0]));
        this.softLocalActive = true;
        this._ensureAudioChannel();
        this.casioA01SyncStatus = 'synced_soft_local';
        this._emitState();
        return;
      } catch {
        // fall through to timeout
      }
    }

    this.casioA01SyncStatus = 'timeout';
    this._emitState();
  }

  /**
   * Resolves when the latest async Casio LK-280 A01 SysEx sync finishes (useful for tests/diagnostics).
   */
  waitForToneSync() {
    return this._lastSyncPromise;
  }

  /**
   * Select a Casio LK-280 Tone Bank instrument on MIDI Channel 1 (or Channel 2 if silent LEDs occupy Ch 1).
   * Stores the active tone so it is automatically re-applied on port connect/reconnect, and immediately
   * transmits Bank Select MSB (CC0), Bank Select LSB (CC32), and Program Change (0xC0) without touching
   * the dedicated silent LED channels (Ch 3 / Ch 4). When `liveToneMode === 'casio_sysex'`, also
   * synchronizes Group A (`A01`) via self-calibrating Casio SysEx.
   */
  selectTone(tone) {
    const normalized = this._normalizeTone(tone);
    this.activeTone = normalized;
    const seqToken = ++this._sysexSyncSeq;

    if (this.activeOutput && normalized) {
      const ch = this._audioChannel0();
      const ok = this._sendToneProgram(ch, normalized);
      if (ok && (this.settings.sendAudioToCasio || this._isThruActive())) {
        try {
          if (!this.audioChannelReady) {
            this.activeOutput.send([0xb0 | ch, 7, 112]);
            this.activeOutput.send([0xb0 | ch, 11, 127]);
          }
          this.audioChannelReady = true;
        } catch {
          // ignore disconnect mid-send
        }
      }

      if (this.settings.liveToneMode === 'casio_sysex') {
        if (!this.sysexEnabled) {
          this.casioA01SyncStatus = 'no_sysex';
        } else {
          this._lastSyncPromise = this._syncCasioA01Tone(normalized, seqToken);
        }
      }
    } else if (!normalized) {
      this.audioChannelReady = false;
      this.casioA01SyncStatus = 'idle';
    }
    this._emitState();
    return this.activeTone;
  }

  _ensureAudioChannel({ force = false } = {}) {
    if (!this.activeOutput || (!force && !this.settings.sendAudioToCasio && !this._isThruActive())) return false;
    if (this.audioChannelReady) return true;
    const ch = this._audioChannel0();
    try {
      if (this.activeTone) {
        this._sendToneProgram(ch, this.activeTone);
      } else {
        this.activeOutput.send([0xc0 | ch, 0]);   // Acoustic Grand Piano
      }
      this.activeOutput.send([0xb0 | ch, 7, 112]); // Channel Volume
      this.activeOutput.send([0xb0 | ch, 11, 127]); // Expression
      this.audioChannelReady = true;
      return true;
    } catch {
      return false;
    }
  }

  _applyLedChannelLevels() {
    if (!this.activeOutput) return;
    const channels = new Set([this._channel0ForHand('left'), this._channel0ForHand('right')]);
    const vol = this.settings.silentLights ? 0 : 100;
    const expr = this.settings.silentLights ? 0 : 100;
    // When silentLights is enabled, GM Bank 0 + Program 16 (Organ) + CC7=0 + CC11=0 keeps
    // Casio LK-280 physical LEDs illuminated steadily while producing ZERO automatic sound.
    const prog = this.settings.silentLights ? 16 : 0;
    try {
      for (const ch of channels) {
        this.activeOutput.send([0xb0 | ch, 0, 0]);
        this.activeOutput.send([0xb0 | ch, 32, 0]);
        this.activeOutput.send([0xc0 | ch, prog]);
        this.activeOutput.send([0xb0 | ch, 7, vol]);
        this.activeOutput.send([0xb0 | ch, 11, expr]);
      }
    } catch {
      // ignore MIDI send errors if port disconnected mid-send
    }
  }

  _applyOutputChannelLevels() {
    if (!this.activeOutput) return;
    this.audioChannelReady = false;
    this._applyLedChannelLevels();
    try {
      if (this.settings.sendAudioToCasio || this._isThruActive()) {
        this._ensureAudioChannel();
      } else if (this.activeTone) {
        // Still apply selected Casio tone on Channel 1 on port connect/reconnect
        this._sendToneProgram(this._audioChannel0(), this.activeTone);
      }
      if (this.cheaterIntercept && this.sysexEnabled && this.settings.liveToneMode === 'casio_sysex') {
        this.activeOutput.send(buildCasioPartIps(CASIO_SYSEX.PART_A01, 0x68, 0x00, [0]));
        this.cheaterMutedA01 = true;
        this._ensureAudioChannel({ force: true });
      }
      if (this.activeTone && this.settings.liveToneMode === 'casio_sysex') {
        if (!this.sysexEnabled) {
          this.casioA01SyncStatus = 'no_sysex';
        } else {
          this._lastSyncPromise = this._syncCasioA01Tone(this.activeTone, ++this._sysexSyncSeq);
        }
      }
    } catch {
      // ignore MIDI send errors if port disconnected mid-send
    }
  }

  _sendRaw(bytes, delayMs = 0, source = 'audio') {
    if (!this.activeOutput) return;
    try {
      const status = bytes[0] & 0xf0;
      const ch0 = bytes[0] & 0x0f;
      if (status === 0x90 && bytes[2] > 0) {
        this.recentSentNotes.set(bytes[1], {
          ch: ch0,
          vel: bytes[2],
          sentAt: performance.now() + Math.max(0, delayMs),
          source,
        });
      } else if (status === 0x80 || (status === 0x90 && bytes[2] === 0)) {
        this.recentSentNoteOffs.set(bytes[1], {
          ch: ch0,
          sentAt: performance.now() + Math.max(0, delayMs),
          source,
        });
      }
      if (delayMs > 0 && typeof performance !== 'undefined') {
        this.activeOutput.send(bytes, performance.now() + delayMs);
      } else {
        this.activeOutput.send(bytes);
      }
    } catch {
      // ignore disconnected port
    }
  }

  _isLikelyLoopbackEcho(status, ch0, pitch, velocity) {
    if (!this.activeOutput) return false;
    // 1. Physical keyboard play is on Ch 1 (ch0 === 0); incoming notes on dedicated LED navigate
    //    channels (Ch 3 / Ch 4) while we are driving key lighting are hardware/cable MIDI Thru echoes.
    if (this.settings.keyLightingEnabled && ch0 !== 0) {
      const leftCh = this._channel0ForHand('left');
      const rightCh = this._channel0ForHand('right');
      if (ch0 === leftCh || ch0 === rightCh) {
        return true;
      }
    }
    // 2. Same-channel loopback guard: reject exact pitch + velocity echo arriving within 75ms
    //    of non-thru sends (never drop physical Ch 1 rapid repeated notes against our own 'thru' sends!)
    const rec = this.recentSentNotes.get(pitch);
    if (rec && !(ch0 === 0 && rec.source === 'thru')) {
      const delta = performance.now() - rec.sentAt;
      if (delta >= -10 && delta <= 75) {
        if (status === 0x90 && velocity > 0 && velocity === rec.vel) {
          return true;
        }
        if ((status === 0x80 || (status === 0x90 && velocity === 0)) && !this.pressedKeys.has(pitch)) {
          return true;
        }
      }
    }
    if ((status === 0x80 || (status === 0x90 && velocity === 0)) && !this.pressedKeys.has(pitch)) {
      const offRec = this.recentSentNoteOffs.get(pitch);
      if (offRec && !(ch0 === 0 && offRec.source === 'thru')) {
        const deltaOff = performance.now() - offRec.sentAt;
        if (deltaOff >= -10 && deltaOff <= 75) {
          return true;
        }
      }
    }
    return false;
  }

  _handleMidiMessage(event) {
    const data = event.data;
    if (!data || data.length < 2) return;

    if (data[0] === 0xf0) {
      this._handleSysexMessage(data);
      return;
    }

    const status = data[0] & 0xf0;
    const ch0 = data[0] & 0x0f;
    const d1 = data[1];
    const d2 = data.length > 2 ? data[2] : 0;

    if (this._isLikelyLoopbackEcho(status, ch0, d1, d2)) {
      this.echoBlockedCount += 1;
      return;
    }

    // In CHEATER Mode, suppress direct raw MIDI Thru note forwarding so wrong physical pitches
    // never sound on Casio B01 — FallingNotesStage remaps and sends only the right target note.
    const canThruNotes = Boolean(this._isThruActive() && !this.cheaterIntercept && this.activeOutput && ch0 === 0);
    const canThruSustain = Boolean(
      this.activeOutput &&
        ch0 === 0 &&
        (this._isThruActive() || (this.cheaterIntercept && this.shouldRouteCheaterToCasio()))
    );

    if (status === 0x90 && d2 > 0) {
      this.pressedKeys.add(d1);
      if (canThruNotes && this._ensureAudioChannel()) {
        const audioCh = this._audioChannel0();
        this._sendRaw([0x90 | audioCh, d1, d2], 0, 'thru');
        this.activeAudioPitches.add(d1);
      }
      masteryTracker.recordPlayActivity();
      this.noteListeners.forEach((fn) => fn({ type: 'noteon', pitch: d1, velocity: d2, source: 'midi' }));
    } else if (status === 0x80 || (status === 0x90 && d2 === 0)) {
      this.pressedKeys.delete(d1);
      if (canThruNotes) {
        const audioCh = this._audioChannel0();
        this._sendRaw([0x80 | audioCh, d1, 0], 0, 'thru');
        this.activeAudioPitches.delete(d1);
      }
      // On Casio LK-280, releasing a physically pressed key can clear its hardware LED latch;
      // drop our cached state for that pitch so syncTargetLights re-lights it cleanly if still needed.
      for (const [k, info] of Array.from(this.litNotes.entries())) {
        if (info.p === d1) {
          this.litNotes.delete(k);
        }
      }
      this.noteListeners.forEach((fn) => fn({ type: 'noteoff', pitch: d1, velocity: 0, source: 'midi' }));
    } else if (status === 0xb0 && d1 === 64) {
      if (canThruSustain) {
        const audioCh = this._audioChannel0();
        this._sendRaw([0xb0 | audioCh, 64, d2], 0, 'thru');
      }
      const down = d2 >= 64;
      this.sustainListeners.forEach((fn) => fn(down));
    }
  }

  /**
   * Light up a specific physical key on Casio LK-280 (always forces clean re-trigger).
   */
  lightKeyOn(pitch, hand = 'right') {
    if (!this.activeOutput || !this.settings.keyLightingEnabled) return;
    if (this.litNotes.size === 0 && this.settings.silentLights) {
      this._applyLedChannelLevels();
    }
    const p = Math.max(0, Math.min(127, Math.round(pitch)));
    const ch = this._channel0ForHand(hand);
    const key = `${ch}:${p}`;

    const existingTimer = this.pulseTimers.get(key);
    if (existingTimer) {
      clearTimeout(existingTimer);
      this.pulseTimers.delete(key);
    }

    const vel = Math.max(48, Math.min(127, this.settings.lightVelocity || 96));

    // If already marked lit, send Note Off first with a 18ms gap so Casio LK-280 visibly re-triggers LED
    if (this.litNotes.has(key)) {
      this._sendRaw([0x80 | ch, p, 0], 0, 'led');
      this._sendRaw([0x90 | ch, p, vel], 18, 'led');
    } else {
      this._sendRaw([0x90 | ch, p, vel], 0, 'led');
    }
    this.litNotes.set(key, { id: `manual:${performance.now()}`, ch, p, sentAt: performance.now() });
  }

  /**
   * Turn off a specific physical key LED on Casio LK-280 (respects a minimum visible flash duration).
   */
  lightKeyOff(pitch, hand = 'right', minVisibleMs = 160) {
    if (!this.activeOutput) return;
    const p = Math.max(0, Math.min(127, Math.round(pitch)));
    const ch = this._channel0ForHand(hand);
    const key = `${ch}:${p}`;
    const info = this.litNotes.get(key);
    if (!info) return;

    const elapsed = performance.now() - (info.sentAt || 0);
    const remaining = Math.max(0, minVisibleMs - elapsed);
    const doOff = () => {
      this._sendRaw([0x80 | ch, p, 0], 0, 'led');
      this.litNotes.delete(key);
      this.pulseTimers.delete(key);
    };

    if (remaining > 10) {
      const existingTimer = this.pulseTimers.get(key);
      if (existingTimer) clearTimeout(existingTimer);
      this.pulseTimers.set(key, setTimeout(doOff, remaining));
    } else {
      doOff();
    }
  }

  /**
   * Synchronize physical Casio LK-280 LEDs to match an exact target set of [{ pitch, hand, id? }].
   * Re-triggers cleanly whenever a note's id changes (repeated same-pitch notes like E4 -> E4!)
   * or when a key was physically released on the keyboard.
   */
  syncTargetLights(targets) {
    if (!this.activeOutput || !this.settings.keyLightingEnabled) {
      if (this.litNotes.size > 0) this.allLightsOff();
      return;
    }

    // Re-confirm silent CC7=0 & CC11=0 on LED channels only (never resetting Ch 1 active tone)
    if (this.litNotes.size === 0 && targets.length > 0 && this.settings.silentLights) {
      this._applyLedChannelLevels();
    }

    const desired = new Map();
    for (const t of targets) {
      const ch = this._channel0ForHand(t.hand || 'right');
      const p = Math.max(0, Math.min(127, Math.round(t.pitch)));
      const id = t.id !== undefined ? String(t.id) : `${ch}:${p}`;
      desired.set(`${ch}:${p}`, { ch, p, id });
    }

    // Turn off keys no longer needed
    for (const [key, info] of Array.from(this.litNotes.entries())) {
      if (!desired.has(key)) {
        this._sendRaw([0x80 | info.ch, info.p, 0], 0, 'led');
        this.litNotes.delete(key);
      }
    }

    // Turn on newly needed keys, re-trigger when note id changes (repeated pitch E4 -> E4),
    // and never drop below safe velocity 48 so Casio LK-280 hardware LEDs always trigger reliably.
    const vel = Math.max(48, Math.min(127, this.settings.lightVelocity || 96));

    const now = performance.now();

    for (const [key, { ch, p, id }] of desired.entries()) {
      const prev = this.litNotes.get(key);
      if (!prev) {
        this._sendRaw([0x90 | ch, p, vel], 0, 'led');
        this.litNotes.set(key, { id, ch, p, sentAt: now });
      } else if (prev.id !== id) {
        // Same pitch repeated (e.g. E4 followed by E4): crisp release gap then fresh Note On
        this._sendRaw([0x80 | ch, p, 0], 0, 'led');
        this._sendRaw([0x90 | ch, p, vel], 24, 'led');
        this.litNotes.set(key, { id, ch, p, sentAt: now + 24 });
      }
    }
  }

  /**
   * True when a hardware MIDI keyboard output is connected and configured to play audio directly
   * from the keyboard's own speakers (suppressing laptop Web Audio synth during Odsłuch / playback).
   */
  shouldRoutePlaybackToKeyboard() {
    return Boolean(
      this.activeOutput &&
        this.settings.sendAudioToCasio &&
        this.settings.liveToneMode !== 'browser_synth'
    );
  }

  /**
   * Play a timed note directly on the connected keyboard's internal sound engine (Channel 1 Grand Piano).
   * Cleanly re-triggers repeated notes and tracks Note Off timers so Stop/Pause/Seek never leaves hanging notes.
   * Returns true if routed to the keyboard (caller should skip laptop speaker synth).
   */
  playAudioNote(pitch, velocity = 86, durationMs = 400) {
    if (!this.shouldRoutePlaybackToKeyboard()) return false;
    if (!this._ensureAudioChannel()) return false;
    const p = Math.max(0, Math.min(127, Math.round(pitch)));
    const vel = Math.max(1, Math.min(127, Math.round(velocity || 86)));
    const ch = this._audioChannel0();

    const prevTimer = this.audioNoteTimers.get(p);
    if (prevTimer) {
      clearTimeout(prevTimer);
      this.audioNoteTimers.delete(p);
    }

    const alreadySounding = this.activeAudioPitches.has(p);
    if (alreadySounding) {
      this._sendRaw([0x80 | ch, p, 0], 0);
      this._sendRaw([0x90 | ch, p, vel], 12);
    } else {
      this._sendRaw([0x90 | ch, p, vel], 0);
    }
    this.activeAudioPitches.add(p);

    const safeDur = Math.max(60, Math.round(durationMs || 400));
    const timerId = setTimeout(() => {
      this.audioNoteTimers.delete(p);
      this.activeAudioPitches.delete(p);
      this._sendRaw([0x80 | ch, p, 0], 0);
    }, safeDur + (alreadySounding ? 12 : 0));
    this.audioNoteTimers.set(p, timerId);
    return true;
  }

  /**
   * Interactive press/release sound routing to keyboard internal speaker (Channel 1).
   * Returns true if handled by the hardware keyboard.
   */
  sendAudioNote(pitch, velocity = 86, on = true) {
    if (!this.shouldRoutePlaybackToKeyboard()) return false;
    const p = Math.max(0, Math.min(127, Math.round(pitch)));
    const ch = this._audioChannel0();
    const prevTimer = this.audioNoteTimers.get(p);
    if (prevTimer) {
      clearTimeout(prevTimer);
      this.audioNoteTimers.delete(p);
    }
    if (on) {
      if (!this._ensureAudioChannel()) return false;
      this._sendRaw([0x90 | ch, p, Math.max(1, Math.min(127, Math.round(velocity || 86)))], 0);
      this.activeAudioPitches.add(p);
    } else {
      this.activeAudioPitches.delete(p);
      this._sendRaw([0x80 | ch, p, 0], 0);
    }
    return true;
  }

  /**
   * Immediately silence all playback notes sent to the hardware keyboard audio channel.
   */
  stopAudioNotes() {
    for (const tid of this.audioNoteTimers.values()) clearTimeout(tid);
    this.audioNoteTimers.clear();
    if (!this.activeOutput) {
      this.activeAudioPitches.clear();
      return;
    }
    const ch = this._audioChannel0();
    try {
      for (const p of this.activeAudioPitches) {
        this._sendRaw([0x80 | ch, p, 0], 0);
      }
      this._sendRaw([0xb0 | ch, 123, 0], 0);
      this._sendRaw([0xb0 | ch, 64, 0], 0);
    } catch {
      // ignore
    }
    this.activeAudioPitches.clear();
  }

  /**
   * Immediately extinguish all lit keys and silence any demo audio notes on Casio LK-280 (Panic / Stop / Unload).
   */
  allLightsOff() {
    for (const tid of this.pulseTimers.values()) clearTimeout(tid);
    this.pulseTimers.clear();
    this.stopAudioNotes();

    if (!this.activeOutput) {
      this.litNotes.clear();
      return;
    }
    try {
      for (const info of this.litNotes.values()) {
        this._sendRaw([0x80 | info.ch, info.p, 0], 0, 'led');
      }
      const chs = new Set([0, this._audioChannel0(), this._channel0ForHand('left'), this._channel0ForHand('right')]);
      for (const ch of chs) {
        this._sendRaw([0xb0 | ch, 123, 0], 0, 'led');
      }
    } catch {
      // ignore
    }
    this.litNotes.clear();
  }

  /**
   * Run a 2-second LED diagnostic wave on Casio LK-280 (Left hand C3..G3 then Right hand C4..C5).
   */
  async runLedTest(onStep) {
    if (!this.activeOutput) return false;
    this.allLightsOff();
    this._applyOutputChannelLevels();
    await new Promise((r) => setTimeout(r, 40));

    const sequence = [
      { pitch: 48, hand: 'left', id: 't0' },
      { pitch: 52, hand: 'left', id: 't1' },
      { pitch: 55, hand: 'left', id: 't2' },
      { pitch: 60, hand: 'right', id: 't3' },
      { pitch: 62, hand: 'right', id: 't4' },
      { pitch: 64, hand: 'right', id: 't5' },
      { pitch: 65, hand: 'right', id: 't6' },
      { pitch: 67, hand: 'right', id: 't7' },
      { pitch: 69, hand: 'right', id: 't8' },
      { pitch: 71, hand: 'right', id: 't9' },
      { pitch: 72, hand: 'right', id: 't10' },
    ];
    for (const step of sequence) {
      this.syncTargetLights([step]);
      if (onStep) onStep(step);
      await new Promise((r) => setTimeout(r, 200));
    }
    this.allLightsOff();
    if (onStep) onStep(null);
    return true;
  }

  /**
   * Physical celebration LED wave across the 61 keys of Casio LK-280 on PB / S-rank / Full Combo!
   * Runs strictly silently when silentLights is enabled (CC7=0, CC11=0).
   */
  async playVictoryLedWave(kind = 'victory') {
    if (!this.activeOutput || !this.settings.keyLightingEnabled) return false;
    this.allLightsOff();
    this._applyOutputChannelLevels();
    await new Promise((r) => setTimeout(r, 30));

    // C-major pentatonic shimmer sweep up and back down across Casio LK-280 (C3..C6)
    const up = [48, 50, 52, 55, 57, 60, 62, 64, 67, 69, 72, 74, 76, 79, 84];
    const sweep = kind === 'combo' ? up.slice(4, 11) : [...up, ...up.slice(0, -1).reverse()];
    const stepMs = kind === 'combo' ? 38 : 42;

    for (let i = 0; i < sweep.length; i++) {
      const p = sweep[i];
      const trail = i > 0 ? sweep[i - 1] : null;
      const targets = [{ pitch: p, hand: p >= 60 ? 'right' : 'left', id: `w${i}` }];
      if (trail !== null) {
        targets.push({ pitch: trail, hand: trail >= 60 ? 'right' : 'left', id: `wt${i - 1}` });
      }
      this.syncTargetLights(targets);
      await new Promise((r) => setTimeout(r, stepMs));
    }
    this.allLightsOff();
    return true;
  }
}

export const casioMidi = new CasioMidiController();
