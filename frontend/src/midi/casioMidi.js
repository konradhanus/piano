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

const STORAGE_KEY = 'klawisz_casio_midi_settings_v2';

export const DEFAULT_MIDI_SETTINGS = {
  preset: 'casio_lk280', // 'casio_lk280' (Ch3/Ch4) | 'channel_1' | 'custom'
  leftChannel: 3,        // 1..16 (Casio LK-280 default Left Hand Navigate Channel)
  rightChannel: 4,       // 1..16 (Casio LK-280 default Right Hand Navigate Channel)
  keyLightingEnabled: true,
  silentLights: false,   // Off by default for 100% reliable Casio LK-280 LED triggering
  lightVelocity: 96,     // Strong velocity so LK-280 LEDs light reliably every time
  sendAudioToCasio: false,
  lookaheadMs: 0,
  preferredInputId: '',
  preferredOutputId: '',
};

export function loadMidiSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_MIDI_SETTINGS };
    return { ...DEFAULT_MIDI_SETTINGS, ...JSON.parse(raw) };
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
  return /casio|lk-?280|lk-?\d|usb-?midi/i.test(name);
}

class CasioMidiController {
  constructor() {
    this.access = null;
    this.supported = typeof navigator !== 'undefined' && typeof navigator.requestMIDIAccess === 'function';
    this.permissionState = 'idle'; // 'idle' | 'granted' | 'denied' | 'unsupported'
    this.errorMessage = '';

    this.inputs = [];
    this.outputs = [];
    this.activeInput = null;
    this.activeOutput = null;

    this.settings = loadMidiSettings();

    // Map of `${ch0}:${pitch}` -> { id, ch, p, sentAt }
    this.litNotes = new Map();
    // Active click/preview pulses from on-screen keyboard: `${ch0}:${pitch}` -> timeoutId
    this.pulseTimers = new Map();
    // Track currently pressed keys from hardware keyboard
    this.pressedKeys = new Set();

    // Listeners
    this.stateListeners = new Set();
    this.noteListeners = new Set();
    this.sustainListeners = new Set();

    if (typeof window !== 'undefined') {
      window.addEventListener('beforeunload', () => this.allLightsOff());
      // Keep-alive loop so long held notes or Wait Mode pauses NEVER dim due to Casio voice decay
      setInterval(() => this._refreshLongLitKeys(), 900);
    }
  }

  _refreshLongLitKeys() {
    if (!this.activeOutput || !this.settings.keyLightingEnabled || this.litNotes.size === 0) return;
    const now = performance.now();
    const keepAliveMs = this.settings.silentLights ? 10000 : 3400;
    const vel = this.settings.silentLights
      ? Math.max(48, Math.min(127, this.settings.lightVelocity || 96))
      : 48;
    for (const info of this.litNotes.values()) {
      if (now - info.sentAt >= keepAliveMs) {
        this._sendRaw([0x90 | info.ch, info.p, vel], 0);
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
      activeOutputId: this.activeOutput?.id || '',
      connectedName,
      isConnected: Boolean(this.activeInput || this.activeOutput),
      isCasio,
      litCount: this.litNotes.size,
      settings: { ...this.settings },
    };
  }

  async connect() {
    if (!this.supported) {
      this.permissionState = 'unsupported';
      this.errorMessage =
        'Twoja przeglądarka nie obsługuje Web MIDI API. Użyj Google Chrome, Microsoft Edge lub Opery.';
      this._emitState();
      return false;
    }

    try {
      this.access = await navigator.requestMIDIAccess({ sysex: false });
      this.permissionState = 'granted';
      this.errorMessage = '';
      this.access.onstatechange = () => this._refreshPorts();
      this._refreshPorts();
      return true;
    } catch {
      this.permissionState = 'denied';
      this.errorMessage =
        'Brak zgody na dostęp do urządzeń MIDI. Zezwól przeglądarce w ustawieniach witryny i spróbuj ponownie.';
      this._emitState();
      return false;
    }
  }

  _refreshPorts() {
    if (!this.access) return;

    this.inputs = Array.from(this.access.inputs.values()).filter((p) => p.state === 'connected');
    this.outputs = Array.from(this.access.outputs.values()).filter((p) => p.state === 'connected');

    const pickPort = (list, preferredId, current) => {
      if (current && list.some((p) => p.id === current.id)) return current;
      if (preferredId) {
        const pref = list.find((p) => p.id === preferredId);
        if (pref) return pref;
      }
      const casio = list.find((p) => isCasioName(p.name));
      return casio || list[0] || null;
    };

    const nextIn = pickPort(this.inputs, this.settings.preferredInputId, this.activeInput);
    const nextOut = pickPort(this.outputs, this.settings.preferredOutputId, this.activeOutput);

    if (this.activeInput !== nextIn) {
      if (this.activeInput) this.activeInput.onmidimessage = null;
      this.activeInput = nextIn;
      if (this.activeInput) {
        this.activeInput.onmidimessage = (e) => this._handleMidiMessage(e);
      }
    }

    if (this.activeOutput !== nextOut) {
      if (this.activeOutput) this.allLightsOff();
      this.activeOutput = nextOut;
      if (this.activeOutput) {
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
    this.allLightsOff();
    this.activeOutput = this.outputs.find((p) => p.id === id) || null;
    if (this.activeOutput) {
      this._applyOutputChannelLevels();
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
    const channelsChanged =
      next.leftChannel !== this.settings.leftChannel ||
      next.rightChannel !== this.settings.rightChannel ||
      next.silentLights !== this.settings.silentLights ||
      next.keyLightingEnabled !== this.settings.keyLightingEnabled;

    if (channelsChanged) {
      this.allLightsOff();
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

  _applyOutputChannelLevels() {
    if (!this.activeOutput) return;
    const channels = new Set([this._channel0ForHand('left'), this._channel0ForHand('right')]);
    const vol = this.settings.silentLights ? 0 : 100;
    // When silentLights is enabled, Program 16 (Organ) has infinite sustain on Casio LK-280
    // so LEDs stay steadily lit until Note Off without acoustic piano decay timeout.
    const prog = this.settings.silentLights ? 16 : 0;
    try {
      for (const ch of channels) {
        this.activeOutput.send([0xc0 | ch, prog]);
        this.activeOutput.send([0xb0 | ch, 7, vol]);
        this.activeOutput.send([0xb0 | ch, 11, 100]);
      }
      if (this.settings.sendAudioToCasio && !channels.has(0)) {
        this.activeOutput.send([0xc0, 0]);
        this.activeOutput.send([0xb0, 7, 105]);
      }
    } catch {
      // ignore MIDI send errors if port disconnected mid-send
    }
  }

  _sendRaw(bytes, delayMs = 0) {
    if (!this.activeOutput) return;
    try {
      if (delayMs > 0 && typeof performance !== 'undefined') {
        this.activeOutput.send(bytes, performance.now() + delayMs);
      } else {
        this.activeOutput.send(bytes);
      }
    } catch {
      // ignore disconnected port
    }
  }

  _handleMidiMessage(event) {
    const data = event.data;
    if (!data || data.length < 2) return;
    const status = data[0] & 0xf0;
    const d1 = data[1];
    const d2 = data.length > 2 ? data[2] : 0;

    if (status === 0x90 && d2 > 0) {
      this.pressedKeys.add(d1);
      this.noteListeners.forEach((fn) => fn({ type: 'noteon', pitch: d1, velocity: d2, source: 'midi' }));
    } else if (status === 0x80 || (status === 0x90 && d2 === 0)) {
      this.pressedKeys.delete(d1);
      // On Casio LK-280, releasing a physically pressed key can clear its hardware LED latch;
      // drop our cached state for that pitch so syncTargetLights re-lights it cleanly if still needed.
      for (const [k, info] of Array.from(this.litNotes.entries())) {
        if (info.p === d1) {
          this.litNotes.delete(k);
        }
      }
      this.noteListeners.forEach((fn) => fn({ type: 'noteoff', pitch: d1, velocity: 0, source: 'midi' }));
    } else if (status === 0xb0 && d1 === 64) {
      const down = d2 >= 64;
      this.sustainListeners.forEach((fn) => fn(down));
    }
  }

  /**
   * Light up a specific physical key on Casio LK-280 (always forces clean re-trigger).
   */
  lightKeyOn(pitch, hand = 'right') {
    if (!this.activeOutput || !this.settings.keyLightingEnabled) return;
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
      this._sendRaw([0x80 | ch, p, 0], 0);
      this._sendRaw([0x90 | ch, p, vel], 18);
    } else {
      this._sendRaw([0x90 | ch, p, vel], 0);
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
      this._sendRaw([0x80 | ch, p, 0], 0);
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
        this._sendRaw([0x80 | info.ch, info.p, 0], 0);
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
        this._sendRaw([0x90 | ch, p, vel], 0);
        this.litNotes.set(key, { id, ch, p, sentAt: now });
      } else if (prev.id !== id) {
        // Same pitch repeated (e.g. E4 followed by E4): crisp release gap then fresh Note On
        this._sendRaw([0x80 | ch, p, 0], 0);
        this._sendRaw([0x90 | ch, p, vel], 24);
        this.litNotes.set(key, { id, ch, p, sentAt: now + 24 });
      }
    }
  }

  /**
   * Optional playback sound routing to Casio internal speaker on Channel 1.
   */
  sendAudioNote(pitch, velocity = 84, on = true) {
    if (!this.activeOutput || !this.settings.sendAudioToCasio) return;
    const p = Math.max(0, Math.min(127, Math.round(pitch)));
    if (on) {
      this._sendRaw([0x90, p, Math.max(1, Math.min(127, velocity))], 0);
    } else {
      this._sendRaw([0x80, p, 0], 0);
    }
  }

  /**
   * Immediately extinguish all lit keys on Casio LK-280 (Panic / Stop / Unload).
   */
  allLightsOff() {
    for (const tid of this.pulseTimers.values()) clearTimeout(tid);
    this.pulseTimers.clear();

    if (!this.activeOutput) {
      this.litNotes.clear();
      return;
    }
    try {
      for (const info of this.litNotes.values()) {
        this._sendRaw([0x80 | info.ch, info.p, 0], 0);
      }
      const chs = new Set([0, this._channel0ForHand('left'), this._channel0ForHand('right')]);
      for (const ch of chs) {
        this._sendRaw([0xb0 | ch, 123, 0], 0);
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
}

export const casioMidi = new CasioMidiController();
