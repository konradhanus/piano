import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  IS_STORE_BUILD,
  PUBLIC_DOMAIN_EXISTING_SAFE_IDS,
  PUBLIC_DOMAIN_EXPANDED_IDS,
  PUBLIC_DOMAIN_SAFE_IDS,
  PUBLIC_DOMAIN_SAFE_ID_SET,
  isSongStoreSafe,
  STORE_EDITION_META,
} from '../src/data/storeEdition.js';
import { PUBLIC_DOMAIN_EXPANDED } from '../src/data/publicDomainExpanded.js';
import { CURATED_SONGS, SONG_GENRES, SONG_DECADES } from '../src/data/songs.js';
import { getSongArrangement } from '../src/data/arrangementEngine.js';
import {
  monetization,
  ADMOB_CONFIG,
  ADMOB_LIVE_CONFIG,
  ADMOB_TEST_CONFIG,
  USE_LIVE_ADMOB,
  IAP_REMOVE_ADS_PRODUCT_ID,
  PRO_ENTITLEMENT_STORAGE_KEY,
  INTERSTITIAL_COOLDOWN_MS,
  INTERSTITIAL_MIN_SONGS,
} from '../src/services/monetization.js';
import {
  isNativeMidiAvailable,
  listNativeMidiDevices,
  setNativeMidiPluginOverride,
} from '../src/services/nativeMidiBridge.js';
import { casioMidi, DEFAULT_MIDI_SETTINGS } from '../src/midi/casioMidi.js';
import { getCasioToneById } from '../src/data/casioTones.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');

const FORBIDDEN_COPYRIGHTED_IDS = [
  'metallica-enter-sandman',
  'hes-a-pirate-easy',
  'mancini-rozowa-pantera',
  'zimmer-interstellar',
  'queen-bohemian-rhapsody',
  'korobeiniki-tetris',
  'house-rising-sun',
  'lady-pank-mniej-niz-zero',
];

function createMemoryStorage() {
  const store = new Map();
  return {
    getItem(key) {
      return store.has(key) ? store.get(key) : null;
    },
    setItem(key, val) {
      store.set(String(key), String(val));
    },
    removeItem(key) {
      store.delete(key);
    },
    clear() {
      store.clear();
    },
    get length() {
      return store.size;
    },
  };
}

function withMockLocalStorage(fn) {
  const prevDesc = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const storage = createMemoryStorage();
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    writable: true,
    value: storage,
  });
  return Promise.resolve()
    .then(() => fn(storage))
    .finally(() => {
      if (prevDesc) Object.defineProperty(globalThis, 'localStorage', prevDesc);
      else delete globalThis.localStorage;
    });
}

// ═════════════════════════════════════════════════════════════════════════════
// 1. Store Edition Allowlist & Expanded Public Domain Catalog
// ═════════════════════════════════════════════════════════════════════════════

test('Store Edition allowlist contains exactly 46 clean Public Domain / Original IDs and zero copyrighted flagships', () => {
  assert.equal(PUBLIC_DOMAIN_EXISTING_SAFE_IDS.length, 34);
  assert.equal(PUBLIC_DOMAIN_EXPANDED_IDS.length, 12);
  assert.equal(PUBLIC_DOMAIN_SAFE_IDS.length, 46);
  assert.equal(PUBLIC_DOMAIN_SAFE_ID_SET.size, 46);

  for (const forbiddenId of FORBIDDEN_COPYRIGHTED_IDS) {
    assert.equal(
      PUBLIC_DOMAIN_SAFE_ID_SET.has(forbiddenId),
      false,
      `Copyrighted song ${forbiddenId} must NEVER be in PUBLIC_DOMAIN_SAFE_ID_SET`
    );
    assert.equal(isSongStoreSafe(forbiddenId), false);
    assert.equal(isSongStoreSafe(`${forbiddenId}::t3`), false);
  }

  for (const safeId of PUBLIC_DOMAIN_SAFE_IDS) {
    assert.equal(isSongStoreSafe(safeId), true, `Expected ${safeId} to be store-safe`);
    assert.equal(isSongStoreSafe(`${safeId}::t5`), true);
  }

  assert.equal(STORE_EDITION_META.appId, 'com.hanuscommercialarts.klawisz');
  assert.equal(STORE_EDITION_META.iapRemoveAdsProductId, IAP_REMOVE_ADS_PRODUCT_ID);

  if (IS_STORE_BUILD) {
    assert.equal(CURATED_SONGS.length, 46, `Store build must expose exactly 46 songs, got ${CURATED_SONGS.length}`);
    for (const song of CURATED_SONGS) {
      assert.ok(PUBLIC_DOMAIN_SAFE_ID_SET.has(song.id), `Non-allowlisted song in Store build: ${song.id}`);
    }
    for (const forbiddenId of FORBIDDEN_COPYRIGHTED_IDS) {
      assert.equal(
        CURATED_SONGS.some((s) => s.id === forbiddenId),
        false,
        `Forbidden song leaked into Store CURATED_SONGS: ${forbiddenId}`
      );
    }
  } else {
    for (const safeId of PUBLIC_DOMAIN_SAFE_IDS) {
      assert.ok(
        CURATED_SONGS.some((s) => s.id === safeId),
        `Store-safe song ${safeId} must also exist in full web CURATED_SONGS`
      );
    }
  }
});

test('Every expanded Public Domain / Original song is musically valid and builds all 5 difficulty tiers cleanly', () => {
  assert.equal(PUBLIC_DOMAIN_EXPANDED.length, 12);
  const expandedIds = new Set(PUBLIC_DOMAIN_EXPANDED.map((s) => s.id));
  for (const expectedId of PUBLIC_DOMAIN_EXPANDED_IDS) {
    assert.ok(expandedIds.has(expectedId), `Missing expanded song ${expectedId}`);
  }

  for (const song of PUBLIC_DOMAIN_EXPANDED) {
    assert.ok(SONG_GENRES.includes(song.genre), `Invalid genre for ${song.id}: ${song.genre}`);
    assert.ok(SONG_DECADES.includes(song.decade), `Invalid decade for ${song.id}: ${song.decade}`);
    assert.ok(song.notes.length >= 24, `Expected >= 24 notes in ${song.id}, got ${song.notes.length}`);

    const rh = song.notes.filter((n) => n.hand === 'right');
    const lh = song.notes.filter((n) => n.hand === 'left');
    assert.ok(rh.length > 0, `Missing RH notes in ${song.id}`);
    assert.ok(lh.length > 0, `Missing LH notes in ${song.id}`);

    const rhEnd = Math.max(...rh.map((n) => n.end));
    const lhEnd = Math.max(...lh.map((n) => n.end));
    assert.ok(
      Math.abs(rhEnd - lhEnd) <= 2.5,
      `Unbalanced RH/LH end times in ${song.id}: RH=${rhEnd}s LH=${lhEnd}s`
    );

    for (const n of song.notes) {
      assert.ok(
        Number.isInteger(n.pitch) && n.pitch >= 36 && n.pitch <= 96,
        `Out-of-range MIDI pitch in ${song.id}: ${n.pitch}`
      );
    }

    // Verify full 5-tier ladder (T1..T5)
    for (let tier = 1; tier <= 5; tier += 1) {
      const arranged = getSongArrangement(song, tier);
      assert.ok(arranged, `Missing tier ${tier} arrangement for ${song.id}`);
      assert.equal(arranged.tier, tier);
      assert.ok(Array.isArray(arranged.notes) && arranged.notes.length >= 16, `Tier ${tier} of ${song.id} too sparse`);
      assert.ok(arranged.notes.some((n) => n.hand === 'right'), `Tier ${tier} of ${song.id} missing RH`);
      assert.ok(arranged.notes.some((n) => n.hand === 'left'), `Tier ${tier} of ${song.id} missing LH`);
      for (const n of arranged.notes) {
        assert.ok(
          Number.isInteger(n.pitch) && n.pitch >= 36 && n.pitch <= 96,
          `Tier ${tier} pitch out of 36..96 in ${song.id}: ${n.pitch}`
        );
      }
    }
  }
});

test('Store legal & support HTML pages exist and contain mandatory AdMob, GDPR, ATT, IAP & non-affiliation disclosures', () => {
  const privacyPath = path.join(PUBLIC_DIR, 'privacy.html');
  const supportPath = path.join(PUBLIC_DIR, 'support.html');
  const termsPath = path.join(PUBLIC_DIR, 'terms.html');

  for (const p of [privacyPath, supportPath, termsPath]) {
    assert.ok(fs.existsSync(p), `Missing required store legal page: ${p}`);
  }

  const privacy = fs.readFileSync(privacyPath, 'utf8');
  const support = fs.readFileSync(supportPath, 'utf8');
  const terms = fs.readFileSync(termsPath, 'utf8');

  // Privacy Policy disclosures
  assert.match(privacy, /AdMob/i);
  assert.match(privacy, /GDPR|RODO/i);
  assert.match(privacy, /App Tracking Transparency|ATT/i);
  assert.match(privacy, /com\.hanuscommercialarts\.klawisz\.remove_ads/);
  assert.match(privacy, /StoreKit 2|Play Billing/i);

  // Support Page disclosures
  assert.match(support, /com\.hanuscommercialarts\.klawisz\.remove_ads/);
  assert.match(support, /Przywróć zakupy|Restore Purchases/i);
  assert.match(support, /not affiliated|nie jest powiązana/i);
  assert.match(support, /Casio/i);

  // Terms of Use / EULA disclosures
  assert.match(terms, /com\.hanuscommercialarts\.klawisz\.remove_ads/);
  assert.match(terms, /Non-Consumable|niezużywalny/i);
  assert.match(terms, /not affiliated|nie jest powiązany/i);
  assert.match(terms, /Casio/i);

  // Live Google AdMob app-ads.txt verification
  const appAdsPath = path.join(PUBLIC_DIR, 'app-ads.txt');
  assert.ok(fs.existsSync(appAdsPath), 'frontend/public/app-ads.txt must exist');
  assert.equal(
    fs.readFileSync(appAdsPath, 'utf8').trim(),
    'google.com, pub-8968215317199431, DIRECT, f08c47fec0942fa0'
  );
});

test('Live production AdMob IDs (pub-8968215317199431) are wired cleanly while non-prod tests stay on safe Google test IDs', () => {
  assert.equal(ADMOB_LIVE_CONFIG.isTesting, false);
  assert.equal(ADMOB_LIVE_CONFIG.android.appId, 'ca-app-pub-8968215317199431~6076564850');
  assert.equal(ADMOB_LIVE_CONFIG.android.bannerAdId, 'ca-app-pub-8968215317199431/6608504167');
  assert.equal(ADMOB_LIVE_CONFIG.android.interstitialAdId, 'ca-app-pub-8968215317199431/6974713554');
  assert.equal(ADMOB_LIVE_CONFIG.ios.appId, 'ca-app-pub-8968215317199431~1722386870');
  assert.equal(ADMOB_LIVE_CONFIG.ios.bannerAdId, 'ca-app-pub-8968215317199431/2161370575');
  assert.equal(ADMOB_LIVE_CONFIG.ios.interstitialAdId, 'ca-app-pub-8968215317199431/3729748901');

  assert.equal(ADMOB_TEST_CONFIG.isTesting, true);
  assert.match(ADMOB_TEST_CONFIG.android.appId, /^ca-app-pub-3940256099942544~/);
  assert.match(ADMOB_TEST_CONFIG.ios.appId, /^ca-app-pub-3940256099942544~/);

  // In Node unit-test runtime (not a Vite production bundle), live ads must NEVER activate
  assert.equal(USE_LIVE_ADMOB, false);
  assert.equal(ADMOB_CONFIG.isTesting, true);

  // Verify native manifests/configs embed exact live production App IDs
  const gradle = fs.readFileSync(path.resolve(__dirname, '..', 'android', 'app', 'build.gradle'), 'utf8');
  assert.match(gradle, /ca-app-pub-8968215317199431~6076564850/);
  assert.match(gradle, /ca-app-pub-3940256099942544~3347511713/);

  const plist = fs.readFileSync(path.resolve(__dirname, '..', 'ios', 'App', 'App', 'Info.plist'), 'utf8');
  assert.match(plist, /<key>GADApplicationIdentifier<\/key>\s*<string>ca-app-pub-8968215317199431~1722386870<\/string>/);
});

// ═════════════════════════════════════════════════════════════════════════════
// 2. Monetization Service (ATT + UMP GDPR + AdMob + IAP Purchase & Restore)
// ═════════════════════════════════════════════════════════════════════════════

function createMockAdMob() {
  const calls = [];
  let attStatus = 'notDetermined';
  const plugin = {
    calls,
    async trackingAuthorizationStatus() {
      calls.push('trackingAuthorizationStatus');
      return { status: attStatus };
    },
    async requestTrackingAuthorization() {
      calls.push('requestTrackingAuthorization');
      attStatus = 'authorized';
      return { status: attStatus };
    },
    async requestConsentInfo() {
      calls.push('requestConsentInfo');
      return {
        status: 'REQUIRED',
        isConsentFormAvailable: true,
        canRequestAds: true,
        privacyOptionsRequirementStatus: 'REQUIRED',
      };
    },
    async showConsentForm() {
      calls.push('showConsentForm');
      return {
        status: 'OBTAINED',
        isConsentFormAvailable: true,
        canRequestAds: true,
        privacyOptionsRequirementStatus: 'REQUIRED',
      };
    },
    async initialize(opts) {
      calls.push(['initialize', opts]);
    },
    async showBanner(opts) {
      calls.push(['showBanner', opts]);
    },
    async hideBanner() {
      calls.push('hideBanner');
    },
    async removeBanner() {
      calls.push('removeBanner');
    },
    async prepareInterstitial(opts) {
      calls.push(['prepareInterstitial', opts]);
    },
    async showInterstitial() {
      calls.push('showInterstitial');
    },
    addListener() {
      return { remove() {} };
    },
  };
  return plugin;
}

test('MonetizationService free-user lifecycle: ATT + UMP GDPR + AdMob init + banner + interstitial guards', async () => {
  await withMockLocalStorage(async () => {
    monetization.resetForTesting();
    let nowMs = 1_000_000;
    const mockAdmob = createMockAdMob();
    const mockIap = {
      async getEntitlements() {
        return { isAdFree: false, productIds: [], authoritative: true };
      },
      async getProduct() {
        return {
          productId: IAP_REMOVE_ADS_PRODUCT_ID,
          title: 'Wersja bez reklam (Na zawsze)',
          price: '19,99 zł',
          currency: 'PLN',
        };
      },
    };

    try {
      monetization.setPluginOverrides({
        admob: mockAdmob,
        nativeIap: mockIap,
        isNative: true,
        platform: 'ios',
        now: () => nowMs,
      });

      const snap = await monetization.init();
      assert.equal(snap.initialized, true);
      assert.equal(snap.isAdFree, false);
      assert.equal(snap.attStatus, 'authorized');
      assert.equal(snap.consentStatus, 'OBTAINED');
      assert.equal(snap.canShowPrivacyOptions, true);

      // ATT + UMP GDPR + AdMob initialize + preload interstitial all ran in order
      assert.ok(mockAdmob.calls.includes('requestTrackingAuthorization'));
      assert.ok(mockAdmob.calls.includes('requestConsentInfo'));
      assert.ok(mockAdmob.calls.includes('showConsentForm'));
      assert.ok(mockAdmob.calls.some((c) => Array.isArray(c) && c[0] === 'initialize'));
      assert.ok(mockAdmob.calls.some((c) => Array.isArray(c) && c[0] === 'prepareInterstitial'));

      // Banner shows cleanly for free user
      const bannerShown = await monetization.showBanner();
      assert.equal(bannerShown, true);
      assert.equal(monetization.getSnapshot().bannerVisible, true);
      assert.ok(mockAdmob.calls.some((c) => Array.isArray(c) && c[0] === 'showBanner'));

      // Interstitial guard #1: NEVER fires while playing (`isPlaying: true`)
      assert.equal(await monetization.maybeShowInterstitialAfterSong({ isPlaying: true }), false);
      assert.equal(await monetization.maybeShowInterstitialAfterSong({ isPlaying: true }), false);

      // Interstitial guard #2: requires >= 2 completed songs (`INTERSTITIAL_MIN_SONGS === 2`)
      assert.equal(INTERSTITIAL_MIN_SONGS, 2);
      assert.equal(await monetization.maybeShowInterstitialAfterSong({ isPlaying: false }), false);
      assert.equal(await monetization.maybeShowInterstitialAfterSong({ isPlaying: false }), true);
      assert.equal(mockAdmob.calls.filter((c) => c === 'showInterstitial').length, 1);

      // Interstitial guard #3: enforces >= 180s (`INTERSTITIAL_COOLDOWN_MS`) cooldown even after 2 more songs
      assert.equal(INTERSTITIAL_COOLDOWN_MS, 180_000);
      nowMs += 60_000; // only 60s elapsed
      assert.equal(await monetization.maybeShowInterstitialAfterSong({ isPlaying: false }), false);
      assert.equal(await monetization.maybeShowInterstitialAfterSong({ isPlaying: false }), false);
      assert.equal(mockAdmob.calls.filter((c) => c === 'showInterstitial').length, 1);

      // After full 180s cooldown elapses, next completed song shows interstitial cleanly
      nowMs += 125_000; // total 185s since last interstitial
      assert.equal(await monetization.maybeShowInterstitialAfterSong({ isPlaying: false }), true);
      assert.equal(mockAdmob.calls.filter((c) => c === 'showInterstitial').length, 2);
    } finally {
      monetization.resetForTesting();
    }
  });
});

test('purchaseRemoveAds() unlocks Ad-Free immediately, hides/removes banner, blocks future ads & persists', async () => {
  await withMockLocalStorage(async (storage) => {
    monetization.resetForTesting();
    const mockAdmob = createMockAdMob();
    const mockIap = {
      async getEntitlements() {
        return { isAdFree: false, productIds: [], authoritative: true };
      },
      async purchase({ productId }) {
        assert.equal(productId, IAP_REMOVE_ADS_PRODUCT_ID);
        return {
          purchased: true,
          isAdFree: true,
          transactionId: 'txn-klawisz-1001',
        };
      },
    };

    try {
      monetization.setPluginOverrides({
        admob: mockAdmob,
        nativeIap: mockIap,
        isNative: true,
        platform: 'android',
        now: () => 2_000_000,
      });

      await monetization.init();
      await monetization.showBanner();
      assert.equal(monetization.getSnapshot().bannerVisible, true);

      const res = await monetization.purchaseRemoveAds();
      assert.equal(res.purchased, true);
      assert.equal(res.isAdFree, true);
      assert.equal(monetization.getSnapshot().isAdFree, true);
      assert.equal(monetization.getSnapshot().bannerVisible, false);
      assert.ok(mockAdmob.calls.includes('hideBanner'));
      assert.ok(mockAdmob.calls.includes('removeBanner'));

      // Persisted to localStorage
      const savedRaw = storage.getItem(PRO_ENTITLEMENT_STORAGE_KEY);
      assert.ok(savedRaw, 'Ad-Free entitlement must persist to localStorage');
      const saved = JSON.parse(savedRaw);
      assert.equal(saved.isAdFree, true);
      assert.equal(saved.productId, IAP_REMOVE_ADS_PRODUCT_ID);

      // Future banners & interstitials are permanently blocked
      mockAdmob.calls.length = 0;
      assert.equal(await monetization.showBanner(), false);
      assert.equal(await monetization.maybeShowInterstitialAfterSong({ isPlaying: false }), false);
      assert.equal(await monetization.maybeShowInterstitialAfterSong({ isPlaying: false }), false);
      assert.equal(mockAdmob.calls.length, 0, 'No AdMob calls may execute once isAdFree === true');
    } finally {
      monetization.resetForTesting();
    }
  });
});

test('restorePurchases() restores isAdFree=true on a fresh session when native store returns remove_ads product', async () => {
  await withMockLocalStorage(async (storage) => {
    storage.clear();
    monetization.resetForTesting();
    assert.equal(monetization.getSnapshot().isAdFree, false);

    const mockAdmob = createMockAdMob();
    const mockIap = {
      async getEntitlements() {
        return { isAdFree: false, productIds: [] };
      },
      async restore({ productId }) {
        assert.equal(productId, IAP_REMOVE_ADS_PRODUCT_ID);
        return {
          restored: true,
          productIds: [IAP_REMOVE_ADS_PRODUCT_ID],
        };
      },
    };

    try {
      monetization.setPluginOverrides({
        admob: mockAdmob,
        nativeIap: mockIap,
        isNative: true,
        platform: 'ios',
        now: () => 3_000_000,
      });

      await monetization.init();
      await monetization.showBanner();
      assert.equal(monetization.getSnapshot().isAdFree, false);
      assert.equal(monetization.getSnapshot().bannerVisible, true);

      const res = await monetization.restorePurchases();
      assert.equal(res.restored, true);
      assert.equal(res.isAdFree, true);
      assert.equal(monetization.getSnapshot().isAdFree, true);
      assert.equal(monetization.getSnapshot().bannerVisible, false);
      assert.ok(mockAdmob.calls.includes('removeBanner'));

      const persisted = JSON.parse(storage.getItem(PRO_ENTITLEMENT_STORAGE_KEY));
      assert.equal(persisted.isAdFree, true);
      assert.equal(persisted.source, 'native_restore');
    } finally {
      monetization.resetForTesting();
    }
  });
});

// ═════════════════════════════════════════════════════════════════════════════
// 3. Native MIDI Bridge + CasioMidiController Integration
// ═════════════════════════════════════════════════════════════════════════════

test('NativeMidi bridge connects via CoreMIDI/MidiManager adapter, sends Note/CC/PC/SysEx, and routes incoming midiMessage to casioMidi.onNote', async () => {
  const prevNavDesc = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  const saved = {
    access: casioMidi.access,
    supported: casioMidi.supported,
    transport: casioMidi.transport,
    permissionState: casioMidi.permissionState,
    errorMessage: casioMidi.errorMessage,
    sysexEnabled: casioMidi.sysexEnabled,
    casioModelName: casioMidi.casioModelName,
    casioA01SyncStatus: casioMidi.casioA01SyncStatus,
    softLocalActive: casioMidi.softLocalActive,
    inputs: casioMidi.inputs,
    outputs: casioMidi.outputs,
    activeInput: casioMidi.activeInput,
    activeOutput: casioMidi.activeOutput,
    settings: { ...casioMidi.settings },
    activeTone: casioMidi.activeTone,
    audioChannelReady: casioMidi.audioChannelReady,
  };

  const sentPackets = [];
  const listeners = new Map();
  const receivedNotes = [];
  const unsubNote = casioMidi.onNote((ev) => receivedNotes.push(ev));

  const mockNativeMidi = {
    async connect() {
      return { connected: true };
    },
    async disconnect() {
      return { disconnected: true };
    },
    async listDevices() {
      return {
        inputs: [{ id: 'native-in-1', name: 'CASIO USB-MIDI', manufacturer: 'Casio' }],
        outputs: [{ id: 'native-out-1', name: 'CASIO USB-MIDI', manufacturer: 'Casio' }],
      };
    },
    async sendBytes({ deviceId, bytes }) {
      sentPackets.push({ deviceId, bytes: Array.from(bytes) });
      return { sent: true };
    },
    async addListener(eventName, cb) {
      if (!listeners.has(eventName)) listeners.set(eventName, new Set());
      listeners.get(eventName).add(cb);
      return {
        async remove() {
          listeners.get(eventName)?.delete(cb);
        },
      };
    },
  };

  try {
    // Ensure Web MIDI is absent so casioMidi selects the NativeMidi transport cleanly
    Object.defineProperty(globalThis, 'navigator', {
      configurable: true,
      writable: true,
      value: {},
    });

    setNativeMidiPluginOverride(mockNativeMidi);
    assert.equal(isNativeMidiAvailable(), true);

    const listed = await listNativeMidiDevices();
    assert.equal(listed.inputs.length, 1);
    assert.equal(listed.outputs.length, 1);

    casioMidi.settings = { ...DEFAULT_MIDI_SETTINGS, sendAudioToCasio: true, liveToneMode: 'casio_sysex' };
    const connected = await casioMidi.connect();
    assert.equal(connected, true);

    const snap = casioMidi.getSnapshot();
    assert.equal(snap.transport, 'native');
    assert.equal(snap.sysexEnabled, true);
    assert.equal(snap.isConnected, true);
    assert.equal(snap.isCasio, true);

    // 1. Outgoing SysEx frame was sent automatically (Model Name IPR: F0 44 16 01 7F ... F7)
    assert.ok(
      sentPackets.some((p) => p.bytes[0] === 0xf0 && p.bytes[1] === 0x44 && p.bytes[p.bytes.length - 1] === 0xf7),
      'NativeMidi must transmit SysEx frames via sendBytes'
    );

    // 2. Outgoing CC (Bank Select MSB/LSB) + Program Change via selectTone
    sentPackets.length = 0;
    const trumpet = getCasioToneById('trumpet');
    casioMidi.selectTone(trumpet);
    assert.ok(
      sentPackets.some((p) => p.bytes[0] === 0xb0 && p.bytes[1] === 0 && p.bytes[2] === trumpet.bankMsb),
      'Must send CC0 Bank Select MSB via NativeMidi.sendBytes'
    );
    assert.ok(
      sentPackets.some((p) => p.bytes[0] === 0xb0 && p.bytes[1] === 32 && p.bytes[2] === trumpet.bankLsb),
      'Must send CC32 Bank Select LSB via NativeMidi.sendBytes'
    );
    assert.ok(
      sentPackets.some((p) => p.bytes[0] === 0xc0 && p.bytes[1] === trumpet.program),
      'Must send Program Change via NativeMidi.sendBytes'
    );

    // 3. Outgoing Note On / Note Off via playAudioNote & stopAudioNotes
    sentPackets.length = 0;
    assert.equal(casioMidi.playAudioNote(64, 94, 400), true);
    assert.ok(
      sentPackets.some((p) => p.bytes[0] === 0x90 && p.bytes[1] === 64 && p.bytes[2] === 94),
      'Must send Note On via NativeMidi.sendBytes'
    );
    casioMidi.stopAudioNotes();
    assert.ok(
      sentPackets.some((p) => p.bytes[0] === 0x80 && p.bytes[1] === 64),
      'Must send Note Off via NativeMidi.sendBytes'
    );

    // 4. Incoming midiMessage listener routes Note On & Note Off directly to casioMidi.onNote
    const msgListeners = listeners.get('midiMessage');
    assert.ok(msgListeners && msgListeners.size > 0, 'NativeMidi midiMessage listener must be registered');
    for (const cb of msgListeners) {
      cb({ deviceId: 'native-in-1', bytes: [0x90, 60, 104] });
      cb({ deviceId: 'native-in-1', bytes: [0x80, 60, 0] });
    }
    assert.deepEqual(
      receivedNotes.map((n) => `${n.type}:${n.pitch}:${n.velocity}`),
      ['noteon:60:104', 'noteoff:60:0']
    );
  } finally {
    unsubNote();
    if (casioMidi.access && typeof casioMidi.access.disconnect === 'function') {
      await casioMidi.access.disconnect();
    }
    setNativeMidiPluginOverride(null);
    if (prevNavDesc) Object.defineProperty(globalThis, 'navigator', prevNavDesc);
    else delete globalThis.navigator;

    casioMidi.allLightsOff();
    casioMidi.stopAudioNotes();
    casioMidi.calibratedToneBytes.clear();
    casioMidi.recentSentNotes.clear();
    casioMidi.recentSentNoteOffs.clear();
    casioMidi.pressedKeys.clear();
    casioMidi.access = saved.access;
    casioMidi.supported = saved.supported;
    casioMidi.transport = saved.transport;
    casioMidi.permissionState = saved.permissionState;
    casioMidi.errorMessage = saved.errorMessage;
    casioMidi.sysexEnabled = saved.sysexEnabled;
    casioMidi.casioModelName = saved.casioModelName;
    casioMidi.casioA01SyncStatus = saved.casioA01SyncStatus;
    casioMidi.softLocalActive = saved.softLocalActive;
    casioMidi.inputs = saved.inputs;
    casioMidi.outputs = saved.outputs;
    casioMidi.activeInput = saved.activeInput;
    casioMidi.activeOutput = saved.activeOutput;
    casioMidi.settings = saved.settings;
    casioMidi.activeTone = saved.activeTone;
    casioMidi.audioChannelReady = saved.audioChannelReady;
  }
});
