/**
 * Native Capacitor MIDI Bridge (`NativeMidi` plugin -> Web MIDI API compatible adapter).
 *
 * Bridges iOS CoreMIDI (`NativeMidiPlugin.swift`) and Android `android.media.midi.MidiManager`
 * (`NativeMidiPlugin.kt`) into a clean `MIDIAccess`-like object consumed transparently by
 * `CasioMidiController` (`src/midi/casioMidi.js`), enabling:
 *  - Bidirectional USB-C / Lightning / Bluetooth MIDI Note On, Note Off, CC64 Sustain
 *  - Casio LK-280 physical LED Key Lighting on Navigate Channels 3 & 4
 *  - Tone Bank Program Selection (CC0 + CC32 + Program Change)
 *  - Full Casio System Exclusive (SysEx) `A01` / `B01` handshake (`sysexEnabled: true`)
 */

import { registerPlugin } from '@capacitor/core';
import { isNativeApp } from './nativePlatform.js';

const NativeMidiPlugin = registerPlugin('NativeMidi');

let pluginOverride = null;

/**
 * Test hook to inject a mock NativeMidi Capacitor plugin in Node/unit tests.
 */
export function setNativeMidiPluginOverride(mockPlugin) {
  pluginOverride = mockPlugin || null;
}

function resolveNativeMidiPlugin() {
  if (pluginOverride) return pluginOverride;
  if (typeof window !== 'undefined' && window.Capacitor?.Plugins?.NativeMidi) {
    return window.Capacitor.Plugins.NativeMidi;
  }
  if (isNativeApp()) return NativeMidiPlugin;
  return null;
}

/**
 * True when running on iOS/Android native shell (or when a mock NativeMidi plugin is attached).
 */
export function isNativeMidiAvailable() {
  return Boolean(resolveNativeMidiPlugin());
}

/**
 * Lists currently connected native MIDI inputs & outputs via CoreMIDI / MidiManager.
 */
export async function listNativeMidiDevices() {
  const plugin = resolveNativeMidiPlugin();
  if (!plugin || typeof plugin.listDevices !== 'function') {
    return { inputs: [], outputs: [] };
  }
  const res = await plugin.listDevices();
  return {
    inputs: Array.isArray(res?.inputs) ? res.inputs : [],
    outputs: Array.isArray(res?.outputs) ? res.outputs : [],
  };
}

/**
 * Opens a live connection to the native MIDI plugin and returns a Web-MIDI-compatible
 * `MIDIAccess` adapter with `inputs`, `outputs`, `sysexEnabled: true`, and `onstatechange`.
 */
export async function openNativeMidiAccess() {
  const plugin = resolveNativeMidiPlugin();
  if (!plugin) {
    throw new Error('Natywny moduł MIDI nie jest dostępny w tej przeglądarce.');
  }

  if (typeof plugin.connect === 'function') {
    await plugin.connect();
  }

  const inputMap = new Map();
  const outputMap = new Map();
  const scheduledTimers = new Set();

  const sendBytesNow = (deviceId, bytes) => {
    const cleanBytes = Array.from(bytes || [], (b) => Number(b) & 0xff);
    if (cleanBytes.length === 0) return;
    if (typeof plugin.sendBytes === 'function') {
      Promise.resolve(plugin.sendBytes({ deviceId, bytes: cleanBytes })).catch(() => {
        // ignore transient disconnect mid-send
      });
    }
  };

  const makeInputPort = (dev) => {
    const id = String(dev.id);
    const existing = inputMap.get(id);
    if (existing) {
      existing.name = dev.name || existing.name;
      existing.manufacturer = dev.manufacturer || existing.manufacturer;
      existing.state = 'connected';
      return existing;
    }
    return {
      id,
      name: dev.name || 'Wejście MIDI',
      manufacturer: dev.manufacturer || '',
      state: 'connected',
      type: 'input',
      onmidimessage: null,
    };
  };

  const makeOutputPort = (dev) => {
    const id = String(dev.id);
    const existing = outputMap.get(id);
    if (existing) {
      existing.name = dev.name || existing.name;
      existing.manufacturer = dev.manufacturer || existing.manufacturer;
      existing.state = 'connected';
      return existing;
    }
    return {
      id,
      name: dev.name || 'Wyjście MIDI',
      manufacturer: dev.manufacturer || '',
      state: 'connected',
      type: 'output',
      send(bytes, timestamp) {
        const arr = Array.from(bytes || [], (b) => Number(b) & 0xff);
        if (arr.length === 0) return;
        const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
        const delayMs = typeof timestamp === 'number' && timestamp > now + 1 ? Math.round(timestamp - now) : 0;
        if (delayMs > 0) {
          const tid = setTimeout(() => {
            scheduledTimers.delete(tid);
            sendBytesNow(id, arr);
          }, delayMs);
          scheduledTimers.add(tid);
        } else {
          sendBytesNow(id, arr);
        }
      },
    };
  };

  const syncDeviceMaps = (deviceList) => {
    const nextInIds = new Set();
    const nextOutIds = new Set();

    for (const dev of deviceList?.inputs || []) {
      const port = makeInputPort(dev);
      inputMap.set(port.id, port);
      nextInIds.add(port.id);
    }
    for (const id of Array.from(inputMap.keys())) {
      if (!nextInIds.has(id)) inputMap.delete(id);
    }

    for (const dev of deviceList?.outputs || []) {
      const port = makeOutputPort(dev);
      outputMap.set(port.id, port);
      nextOutIds.add(port.id);
    }
    for (const id of Array.from(outputMap.keys())) {
      if (!nextOutIds.has(id)) outputMap.delete(id);
    }
  };

  const initialDevices = await listNativeMidiDevices();
  syncDeviceMaps(initialDevices);

  const access = {
    isNative: true,
    sysexEnabled: true,
    inputs: inputMap,
    outputs: outputMap,
    onstatechange: null,
    async refreshDevices() {
      const latest = await listNativeMidiDevices();
      syncDeviceMaps(latest);
      if (typeof access.onstatechange === 'function') {
        access.onstatechange({ port: null });
      }
      return latest;
    },
    sendBytes(deviceId, bytes) {
      sendBytesNow(deviceId, bytes);
    },
    async disconnect() {
      for (const tid of scheduledTimers) clearTimeout(tid);
      scheduledTimers.clear();
      for (const handle of listenerHandles) {
        try {
          await handle?.remove?.();
        } catch {
          // ignore remove errors
        }
      }
      listenerHandles.length = 0;
      if (typeof plugin.disconnect === 'function') {
        try {
          await plugin.disconnect();
        } catch {
          // ignore disconnect errors
        }
      }
    },
  };

  const listenerHandles = [];

  if (typeof plugin.addListener === 'function') {
    try {
      const msgHandle = await plugin.addListener('midiMessage', (payload) => {
        const rawBytes = payload?.bytes;
        if (!Array.isArray(rawBytes) || rawBytes.length === 0) return;
        const data = new Uint8Array(rawBytes.map((b) => Number(b) & 0xff));
        const devId = payload?.deviceId !== undefined && payload?.deviceId !== null ? String(payload.deviceId) : '';
        const target = (devId && inputMap.get(devId)) || Array.from(inputMap.values()).find((p) => p.onmidimessage);
        if (target && typeof target.onmidimessage === 'function') {
          target.onmidimessage({ data, receivedTime: typeof performance !== 'undefined' ? performance.now() : Date.now() });
        }
      });
      if (msgHandle) listenerHandles.push(msgHandle);
    } catch {
      // ignore listener error
    }

    try {
      const devHandle = await plugin.addListener('devicesChanged', (payload) => {
        if (payload && (Array.isArray(payload.inputs) || Array.isArray(payload.outputs))) {
          syncDeviceMaps(payload);
          if (typeof access.onstatechange === 'function') {
            access.onstatechange({ port: null });
          }
        } else {
          access.refreshDevices().catch(() => {});
        }
      });
      if (devHandle) listenerHandles.push(devHandle);
    } catch {
      // ignore listener error
    }
  }

  return access;
}
