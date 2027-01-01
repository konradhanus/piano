/**
 * Klawisz Monetization, AdMob (ATT + Google UMP GDPR) & Native IAP Service.
 *
 * - Non-Consumable IAP ("Remove Ads — Forever"): `com.hanuscommercialarts.klawisz.remove_ads`
 *   backed natively by StoreKit 2 (iOS) and Google Play Billing Library v8 (Android).
 * - AdMob banners & interstitials use official Google safe test IDs by default and can
 *   be overridden at build time via `VITE_ADMOB_*` environment variables.
 * - Strictly enforces:
 *     1. Zero ads (banners OR interstitials) when `isAdFree === true`.
 *     2. Interstitial cooldown >= 180s (3 min) AND >= 2 completed songs; NEVER mid-song.
 *     3. iOS App Tracking Transparency (ATT) + Google UMP GDPR consent flow before AdMob init.
 *     4. Prominent Restore Purchases (`restorePurchases()`) & EU Privacy Options re-entry (`openPrivacyOptions()`).
 */

import { registerPlugin } from '@capacitor/core';
import {
  AdMob,
  AdmobConsentStatus,
  BannerAdPosition,
  BannerAdSize,
  BannerAdPluginEvents,
  InterstitialAdPluginEvents,
} from '@capacitor-community/admob';
import { getPlatform, isNativeApp, loadPreference, savePreference } from './nativePlatform.js';
import { IS_STORE_BUILD } from '../data/storeEdition.js';

export const IAP_REMOVE_ADS_PRODUCT_ID = 'com.hanuscommercialarts.klawisz.remove_ads';
export const PRO_ENTITLEMENT_STORAGE_KEY = 'klawisz_pro_entitlement_v1';
export const INTERSTITIAL_COOLDOWN_MS = 180_000; // 3 minutes
export const INTERSTITIAL_MIN_SONGS = 2;

const env = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {};

export const ADMOB_TEST_CONFIG = Object.freeze({
  android: Object.freeze({
    appId: 'ca-app-pub-3940256099942544~3347511713',
    bannerAdId: 'ca-app-pub-3940256099942544/6300978111',
    interstitialAdId: 'ca-app-pub-3940256099942544/1033173712',
  }),
  ios: Object.freeze({
    appId: 'ca-app-pub-3940256099942544~1458002511',
    bannerAdId: 'ca-app-pub-3940256099942544/2934735716',
    interstitialAdId: 'ca-app-pub-3940256099942544/4411468910',
  }),
  isTesting: true,
});

export const ADMOB_LIVE_CONFIG = Object.freeze({
  android: Object.freeze({
    appId: 'ca-app-pub-8968215317199431~6076564850',
    bannerAdId: 'ca-app-pub-8968215317199431/6608504167',
    interstitialAdId: 'ca-app-pub-8968215317199431/6974713554',
  }),
  ios: Object.freeze({
    appId: 'ca-app-pub-8968215317199431~1722386870',
    bannerAdId: 'ca-app-pub-8968215317199431/2161370575',
    interstitialAdId: 'ca-app-pub-8968215317199431/3729748901',
  }),
  isTesting: false,
});

const isProdBuild = Boolean(env.PROD === true || env.PROD === 'true');
const forceTestMode = env.VITE_ADMOB_TEST_MODE === 'true' || env.VITE_ADMOB_PRODUCTION === 'false';
export const USE_LIVE_ADMOB = Boolean(IS_STORE_BUILD && isProdBuild && !forceTestMode);

const activeDefaults = USE_LIVE_ADMOB ? ADMOB_LIVE_CONFIG : ADMOB_TEST_CONFIG;

export const ADMOB_CONFIG = Object.freeze({
  android: Object.freeze({
    appId: env.VITE_ADMOB_ANDROID_APP_ID || activeDefaults.android.appId,
    bannerAdId: env.VITE_ADMOB_ANDROID_BANNER_ID || activeDefaults.android.bannerAdId,
    interstitialAdId: env.VITE_ADMOB_ANDROID_INTERSTITIAL_ID || activeDefaults.android.interstitialAdId,
  }),
  ios: Object.freeze({
    appId: env.VITE_ADMOB_IOS_APP_ID || activeDefaults.ios.appId,
    bannerAdId: env.VITE_ADMOB_IOS_BANNER_ID || activeDefaults.ios.bannerAdId,
    interstitialAdId: env.VITE_ADMOB_IOS_INTERSTITIAL_ID || activeDefaults.ios.interstitialAdId,
  }),
  isTesting: !USE_LIVE_ADMOB,
});

const NativeIapBridge = registerPlugin('NativeIap');

function getDefaultFallbackProduct() {
  const lang =
    typeof navigator !== 'undefined' && navigator.language ? String(navigator.language).toLowerCase() : 'pl';
  const isPolish = lang.startsWith('pl');
  return {
    productId: IAP_REMOVE_ADS_PRODUCT_ID,
    title: isPolish ? 'Wersja bez reklam (Na zawsze)' : 'Remove Ads — Forever',
    description: isPolish
      ? 'Jednorazowy zakup usuwający wszystkie banery i reklamy pełnoekranowe na zawsze.'
      : 'One-time purchase permanently removing all banner and interstitial ads.',
    price: isPolish ? '19,99 zł' : '$4.99',
    currency: isPolish ? 'PLN' : 'USD',
    priceMicros: isPolish ? 19_990_000 : 4_990_000,
    isFallback: true,
  };
}

function readSyncLocalEntitlement() {
  if (typeof localStorage === 'undefined') return false;
  try {
    const raw = localStorage.getItem(PRO_ENTITLEMENT_STORAGE_KEY);
    if (!raw) return false;
    if (raw === 'true') return true;
    const parsed = JSON.parse(raw);
    return Boolean(parsed === true || parsed?.isAdFree === true);
  } catch {
    return false;
  }
}

export class MonetizationService {
  constructor() {
    this._listeners = new Set();
    this._overrides = {};
    this._initPromise = null;
    this._admobInitialized = false;
    this._admobListenersAttached = false;
    this._lastInterstitialShownAt = 0;

    this.state = {
      initialized: false,
      platform: getPlatform(),
      isNative: isNativeApp(),
      isAdFree: readSyncLocalEntitlement(),
      bannerVisible: false,
      bannerHeightPx: 0,
      interstitialReady: false,
      canShowPrivacyOptions: false,
      consentStatus: AdmobConsentStatus.UNKNOWN,
      attStatus: 'unknown',
      purchasing: false,
      restoring: false,
      product: getDefaultFallbackProduct(),
      lastError: '',
      songsCompletedSinceInterstitial: 0,
    };
  }

  /**
   * Test hook allowing unit tests to inject mock NativeIap / AdMob / platform / clock
   * without mutating globals.
   */
  setPluginOverrides(overrides = {}) {
    this._overrides = { ...overrides };
    this.state.platform = this._getPlatform();
    this.state.isNative = this._isNative();
    this._emit();
  }

  resetForTesting() {
    this._overrides = {};
    this._initPromise = null;
    this._admobInitialized = false;
    this._admobListenersAttached = false;
    this._lastInterstitialShownAt = 0;
    this.state = {
      initialized: false,
      platform: getPlatform(),
      isNative: isNativeApp(),
      isAdFree: readSyncLocalEntitlement(),
      bannerVisible: false,
      bannerHeightPx: 0,
      interstitialReady: false,
      canShowPrivacyOptions: false,
      consentStatus: AdmobConsentStatus.UNKNOWN,
      attStatus: 'unknown',
      purchasing: false,
      restoring: false,
      product: getDefaultFallbackProduct(),
      lastError: '',
      songsCompletedSinceInterstitial: 0,
    };
    this._emit();
  }

  _now() {
    if (typeof this._overrides.now === 'function') return this._overrides.now();
    return Date.now();
  }

  _getPlatform() {
    if (this._overrides.platform) return this._overrides.platform;
    return getPlatform();
  }

  _isNative() {
    if (typeof this._overrides.isNative === 'boolean') return this._overrides.isNative;
    return isNativeApp();
  }

  _getNativeIap() {
    if (this._overrides.nativeIap) return this._overrides.nativeIap;
    if (typeof window !== 'undefined' && window.Capacitor?.Plugins?.NativeIap) {
      return window.Capacitor.Plugins.NativeIap;
    }
    if (this._isNative()) return NativeIapBridge;
    return null;
  }

  _getAdMob() {
    if (this._overrides.admob) return this._overrides.admob;
    if (typeof window !== 'undefined' && window.Capacitor?.Plugins?.AdMob) {
      return window.Capacitor.Plugins.AdMob;
    }
    if (this._isNative()) return AdMob;
    return null;
  }

  _adUnitIds() {
    const platform = this._getPlatform();
    if (platform === 'ios') return ADMOB_CONFIG.ios;
    return ADMOB_CONFIG.android;
  }

  getSnapshot() {
    return {
      ...this.state,
      product: this.state.product ? { ...this.state.product } : null,
    };
  }

  onStateChange(fn) {
    this._listeners.add(fn);
    try {
      fn(this.getSnapshot());
    } catch {
      // ignore subscriber errors
    }
    return () => this._listeners.delete(fn);
  }

  _emit() {
    const snap = this.getSnapshot();
    this._listeners.forEach((fn) => {
      try {
        fn(snap);
      } catch {
        // ignore subscriber errors
      }
    });
  }

  async _persistAdFree(isAdFree, meta = {}) {
    this.state.isAdFree = Boolean(isAdFree);
    const payload = {
      isAdFree: Boolean(isAdFree),
      productId: IAP_REMOVE_ADS_PRODUCT_ID,
      updatedAt: new Date(this._now()).toISOString(),
      ...meta,
    };
    await savePreference(PRO_ENTITLEMENT_STORAGE_KEY, payload);
  }

  async _loadPersistedAdFree() {
    const stored = await loadPreference(PRO_ENTITLEMENT_STORAGE_KEY, null);
    if (stored === true || stored?.isAdFree === true) {
      return true;
    }
    return readSyncLocalEntitlement();
  }

  _attachAdMobListeners(admob) {
    if (!admob || this._admobListenersAttached || typeof admob.addListener !== 'function') return;
    this._admobListenersAttached = true;

    try {
      admob.addListener(BannerAdPluginEvents.SizeChanged, (info) => {
        if (!this.state.isAdFree && info && typeof info.height === 'number') {
          this.state.bannerHeightPx = Math.max(0, Math.round(info.height));
          this.state.bannerVisible = this.state.bannerHeightPx > 0;
          this._emit();
        }
      });
    } catch {
      // ignore listener registration failure
    }

    try {
      admob.addListener(InterstitialAdPluginEvents.Loaded, () => {
        this.state.interstitialReady = !this.state.isAdFree;
        this._emit();
      });
      admob.addListener(InterstitialAdPluginEvents.Dismissed, () => {
        this.state.interstitialReady = false;
        this._emit();
        if (!this.state.isAdFree) {
          this._prepareInterstitialSafe();
        }
      });
      admob.addListener(InterstitialAdPluginEvents.FailedToLoad, () => {
        this.state.interstitialReady = false;
        this._emit();
      });
    } catch {
      // ignore listener registration failure
    }
  }

  async _prepareInterstitialSafe() {
    if (this.state.isAdFree) return false;
    const admob = this._getAdMob();
    if (!admob || !this._admobInitialized || typeof admob.prepareInterstitial !== 'function') return false;
    try {
      const units = this._adUnitIds();
      await admob.prepareInterstitial({
        adId: units.interstitialAdId,
        isTesting: ADMOB_CONFIG.isTesting,
      });
      this.state.interstitialReady = true;
      this._emit();
      return true;
    } catch {
      this.state.interstitialReady = false;
      this._emit();
      return false;
    }
  }

  /**
   * Initializes entitlements (local + native StoreKit 2 / Play Billing v8), then on
   * native ad-supported installs runs iOS ATT + Google UMP GDPR consent + AdMob SDK init.
   */
  async init() {
    if (this._initPromise) return this._initPromise;

    this._initPromise = (async () => {
      const platform = this._getPlatform();
      const native = this._isNative();
      this.state.platform = platform;
      this.state.isNative = native;
      this.state.lastError = '';

      // 1. Load persisted local/Preferences entitlement first for zero ad flash on launch
      const cachedAdFree = await this._loadPersistedAdFree();
      this.state.isAdFree = cachedAdFree;

      // 2. Sync authoritative StoreKit 2 / Google Play Billing v8 entitlements
      const nativeIap = this._getNativeIap();
      if (nativeIap && typeof nativeIap.getEntitlements === 'function') {
        try {
          const ent = await nativeIap.getEntitlements({ productId: IAP_REMOVE_ADS_PRODUCT_ID });
          const owned = Boolean(
            ent?.isAdFree ||
              ent?.owned ||
              (Array.isArray(ent?.productIds) && ent.productIds.includes(IAP_REMOVE_ADS_PRODUCT_ID))
          );
          if (owned) {
            await this._persistAdFree(true, { source: 'native_entitlements' });
          } else if (ent?.authoritative === true && cachedAdFree) {
            // Only clear local entitlement if store explicitly confirmed non-ownership (e.g. refund)
            await this._persistAdFree(false, { source: 'native_entitlements_revoked' });
          }
        } catch {
          // Offline or store temporarily unavailable: keep cached local entitlement safely
        }
      }

      // 3. Pre-fetch localized Remove Ads product pricing quietly
      this.getRemoveAdsProduct().catch(() => {});

      // 4. If user is NOT Ad-Free on native (or mocked AdMob), run ATT + UMP GDPR + AdMob init
      const admob = this._getAdMob();
      if (!this.state.isAdFree && admob) {
        // 4a. iOS App Tracking Transparency (ATT)
        if (platform === 'ios') {
          try {
            if (typeof admob.trackingAuthorizationStatus === 'function') {
              const curr = await admob.trackingAuthorizationStatus();
              this.state.attStatus = curr?.status || 'unknown';
            }
            if (
              (this.state.attStatus === 'notDetermined' || this.state.attStatus === 'unknown') &&
              typeof admob.requestTrackingAuthorization === 'function'
            ) {
              await admob.requestTrackingAuthorization();
              if (typeof admob.trackingAuthorizationStatus === 'function') {
                const updated = await admob.trackingAuthorizationStatus();
                this.state.attStatus = updated?.status || this.state.attStatus;
              }
            }
          } catch {
            // ATT unavailable or dismissed; proceed safely with non-personalized ads
          }
        }

        // 4b. Google UMP GDPR / EEA Consent Form
        let canRequestAds = true;
        try {
          if (typeof admob.requestConsentInfo === 'function') {
            let consentInfo = await admob.requestConsentInfo({});
            if (
              consentInfo?.isConsentFormAvailable &&
              consentInfo?.status === AdmobConsentStatus.REQUIRED &&
              typeof admob.showConsentForm === 'function'
            ) {
              consentInfo = await admob.showConsentForm();
            }
            this.state.consentStatus = consentInfo?.status || AdmobConsentStatus.UNKNOWN;
            this.state.canShowPrivacyOptions = consentInfo?.privacyOptionsRequirementStatus === 'REQUIRED';
            if (typeof consentInfo?.canRequestAds === 'boolean') {
              canRequestAds = consentInfo.canRequestAds;
            }
          }
        } catch {
          // If UMP fails offline, continue safely without crashing app startup
        }

        // 4c. Initialize Google Mobile Ads SDK & preload interstitial
        if (canRequestAds && typeof admob.initialize === 'function') {
          try {
            await admob.initialize({
              initializeForTesting: ADMOB_CONFIG.isTesting,
            });
            this._admobInitialized = true;
            this._attachAdMobListeners(admob);
            await this._prepareInterstitialSafe();
          } catch (err) {
            this.state.lastError = err?.message || 'AdMob initialization failed';
          }
        }
      } else if (this.state.isAdFree && admob) {
        // Ensure no lingering banner remains visible
        await this.hideBanner({ remove: true });
      }

      this.state.initialized = true;
      this._emit();
      return this.getSnapshot();
    })();

    return this._initPromise;
  }

  /**
   * Displays a bottom adaptive banner ad strictly when `!isAdFree`.
   * Guaranteed no-op when `isAdFree === true`.
   */
  async showBanner() {
    if (this.state.isAdFree) {
      this.state.bannerVisible = false;
      this.state.bannerHeightPx = 0;
      this._emit();
      return false;
    }

    const admob = this._getAdMob();
    if (!admob || typeof admob.showBanner !== 'function') {
      return false;
    }

    if (!this._admobInitialized && !this.state.initialized) {
      await this.init();
      if (this.state.isAdFree) return false;
    }

    try {
      const units = this._adUnitIds();
      await admob.showBanner({
        adId: units.bannerAdId,
        adSize: BannerAdSize.ADAPTIVE_BANNER,
        position: BannerAdPosition.BOTTOM_CENTER,
        margin: 0,
        isTesting: ADMOB_CONFIG.isTesting,
      });
      this.state.bannerVisible = true;
      if (this.state.bannerHeightPx <= 0) {
        this.state.bannerHeightPx = 56;
      }
      this._emit();
      return true;
    } catch (err) {
      this.state.bannerVisible = false;
      this.state.bannerHeightPx = 0;
      this.state.lastError = err?.message || '';
      this._emit();
      return false;
    }
  }

  /**
   * Hides (and optionally removes) any active AdMob banner.
   */
  async hideBanner({ remove = false } = {}) {
    const admob = this._getAdMob();
    if (admob) {
      try {
        if (typeof admob.hideBanner === 'function') {
          await admob.hideBanner();
        }
      } catch {
        // ignore if no banner is currently displayed
      }
      if (remove && typeof admob.removeBanner === 'function') {
        try {
          await admob.removeBanner();
        } catch {
          // ignore if no banner to remove
        }
      }
    }
    this.state.bannerVisible = false;
    this.state.bannerHeightPx = 0;
    this._emit();
    return true;
  }

  /**
   * Shows an interstitial ONLY after clean song completion, subject to:
   *  - `!isAdFree` (strictly no-op for paid users)
   *  - `!isPlaying` (never interrupts active play)
   *  - >= 2 completed songs since last interstitial
   *  - >= 180s (3 min) elapsed since last interstitial
   */
  async maybeShowInterstitialAfterSong({ isPlaying = false } = {}) {
    if (this.state.isAdFree || isPlaying) {
      return false;
    }

    this.state.songsCompletedSinceInterstitial += 1;

    const now = this._now();
    const cooldownOk =
      this._lastInterstitialShownAt === 0 || now - this._lastInterstitialShownAt >= INTERSTITIAL_COOLDOWN_MS;
    const countOk = this.state.songsCompletedSinceInterstitial >= INTERSTITIAL_MIN_SONGS;

    if (!countOk || !cooldownOk) {
      this._emit();
      return false;
    }

    const admob = this._getAdMob();
    if (!admob || typeof admob.showInterstitial !== 'function') {
      this._emit();
      return false;
    }

    if (!this.state.interstitialReady) {
      await this._prepareInterstitialSafe();
      if (!this.state.interstitialReady) {
        this._emit();
        return false;
      }
    }

    try {
      await admob.showInterstitial();
      this.state.songsCompletedSinceInterstitial = 0;
      this._lastInterstitialShownAt = now;
      this.state.interstitialReady = false;
      this._emit();
      this._prepareInterstitialSafe();
      return true;
    } catch {
      this.state.interstitialReady = false;
      this._emit();
      return false;
    }
  }

  /**
   * Re-opens the Google UMP GDPR / EEA Privacy Options form from Settings / Remove Ads modal.
   */
  async openPrivacyOptions() {
    const admob = this._getAdMob();
    if (!admob || typeof admob.showPrivacyOptionsForm !== 'function') {
      return {
        opened: false,
        message: 'Ustawienia prywatności reklam są dostępne wyłącznie w aplikacji mobilnej.',
      };
    }

    try {
      await admob.showPrivacyOptionsForm();
      if (typeof admob.requestConsentInfo === 'function') {
        const refreshed = await admob.requestConsentInfo({});
        this.state.consentStatus = refreshed?.status || this.state.consentStatus;
        this.state.canShowPrivacyOptions = refreshed?.privacyOptionsRequirementStatus === 'REQUIRED';
        this._emit();
      }
      return {
        opened: true,
        message: 'Zaktualizowano ustawienia prywatności reklam.',
      };
    } catch (err) {
      return {
        opened: false,
        message: err?.message || 'Formularz prywatności reklam nie jest obecnie wymagany w Twoim regionie.',
      };
    }
  }

  /**
   * Returns localized pricing & metadata for the "Remove Ads — Forever" non-consumable IAP.
   */
  async getRemoveAdsProduct() {
    const nativeIap = this._getNativeIap();
    if (nativeIap && typeof nativeIap.getProduct === 'function') {
      try {
        const info = await nativeIap.getProduct({ productId: IAP_REMOVE_ADS_PRODUCT_ID });
        if (info && info.price) {
          this.state.product = {
            productId: info.productId || IAP_REMOVE_ADS_PRODUCT_ID,
            title: info.title || getDefaultFallbackProduct().title,
            description: info.description || getDefaultFallbackProduct().description,
            price: info.price,
            currency: info.currency || '',
            priceMicros: info.priceMicros ?? null,
            isFallback: false,
          };
          this._emit();
          return { ...this.state.product };
        }
      } catch {
        // Fall through to localized fallback
      }
    }

    if (!this.state.product) {
      this.state.product = getDefaultFallbackProduct();
    }
    return { ...this.state.product };
  }

  /**
   * Initiates the native StoreKit 2 / Google Play Billing v8 non-consumable purchase flow.
   * Immediately grants Ad-Free status, removes active banners, and persists to both
   * `localStorage` and `@capacitor/preferences` on verified purchase.
   */
  async purchaseRemoveAds({ allowWebDemo = false } = {}) {
    if (this.state.isAdFree) {
      await this.hideBanner({ remove: true });
      return {
        purchased: true,
        isAdFree: true,
        alreadyOwned: true,
        message: 'Masz już aktywną wersję bez reklam.',
      };
    }

    const nativeIap = this._getNativeIap();
    if (!nativeIap || typeof nativeIap.purchase !== 'function') {
      if (allowWebDemo) {
        await this._persistAdFree(true, { source: 'web_demo' });
        await this.hideBanner({ remove: true });
        this.state.interstitialReady = false;
        this._emit();
        return {
          purchased: true,
          simulated: true,
          isAdFree: true,
          message: 'Tryb podglądu: wersja bez reklam została włączona lokalnie.',
        };
      }
      const msg = 'Zakup „Bez reklam” jest dostępny w aplikacji mobilnej Klawisz (App Store i Google Play).';
      this.state.lastError = msg;
      this._emit();
      throw new Error(msg);
    }

    this.state.purchasing = true;
    this.state.lastError = '';
    this._emit();

    try {
      const result = await nativeIap.purchase({ productId: IAP_REMOVE_ADS_PRODUCT_ID });

      if (result?.cancelled) {
        this.state.purchasing = false;
        this._emit();
        return {
          purchased: false,
          cancelled: true,
          isAdFree: this.state.isAdFree,
          message: 'Zakup został anulowany.',
        };
      }

      if (result?.pending) {
        this.state.purchasing = false;
        this._emit();
        return {
          purchased: false,
          pending: true,
          isAdFree: this.state.isAdFree,
          message: 'Zakup oczekuje na zatwierdzenie (np. Ask to Buy / płatność odroczona).',
        };
      }

      if (result?.purchased || result?.isAdFree || result?.owned) {
        await this._persistAdFree(true, {
          source: 'native_purchase',
          transactionId: result.transactionId || result.orderId || '',
        });
        this.state.interstitialReady = false;
        this.state.purchasing = false;
        await this.hideBanner({ remove: true });
        return {
          purchased: true,
          isAdFree: true,
          transactionId: result.transactionId || result.orderId || '',
          message: 'Dziękujemy! Wszystkie reklamy zostały usunięte na zawsze.',
        };
      }

      const failMsg = result?.message || 'Nie udało się sfinalizować zakupu. Spróbuj ponownie.';
      this.state.purchasing = false;
      this.state.lastError = failMsg;
      this._emit();
      return {
        purchased: false,
        isAdFree: this.state.isAdFree,
        message: failMsg,
      };
    } catch (err) {
      const errMsg = err?.message || 'Błąd podczas przetwarzania zakupu w sklepie.';
      this.state.purchasing = false;
      this.state.lastError = errMsg;
      this._emit();
      throw err;
    }
  }

  /**
   * Restores previous StoreKit 2 (`AppStore.sync()` + `Transaction.currentEntitlements`)
   * or Google Play Billing v8 (`queryPurchasesAsync`) non-consumable purchases.
   * Mandatory for Apple App Store Guideline 3.1.1 compliance.
   */
  async restorePurchases() {
    const nativeIap = this._getNativeIap();
    if (!nativeIap || typeof nativeIap.restore !== 'function') {
      const current = await this._loadPersistedAdFree();
      this.state.isAdFree = current;
      this._emit();
      return {
        restored: current,
        isAdFree: current,
        message: current
          ? 'Przywrócono lokalny status wersji bez reklam.'
          : 'Przywracanie zakupów jest dostępne w aplikacji mobilnej Klawisz (App Store i Google Play).',
      };
    }

    this.state.restoring = true;
    this.state.lastError = '';
    this._emit();

    try {
      const result = await nativeIap.restore({ productId: IAP_REMOVE_ADS_PRODUCT_ID });
      const owned = Boolean(
        result?.restored ||
          result?.isAdFree ||
          result?.owned ||
          (Array.isArray(result?.productIds) && result.productIds.includes(IAP_REMOVE_ADS_PRODUCT_ID))
      );

      if (owned) {
        await this._persistAdFree(true, { source: 'native_restore' });
        this.state.interstitialReady = false;
        this.state.restoring = false;
        await this.hideBanner({ remove: true });
        return {
          restored: true,
          isAdFree: true,
          message: 'Przywrócono zakup! Wersja bez reklam jest aktywna.',
        };
      }

      this.state.restoring = false;
      this._emit();
      return {
        restored: false,
        isAdFree: this.state.isAdFree,
        message: 'Nie znaleziono wcześniejszych zakupów dla tego konta.',
      };
    } catch (err) {
      const errMsg = err?.message || 'Nie udało się połączyć ze sklepem, aby przywrócić zakupy.';
      this.state.restoring = false;
      this.state.lastError = errMsg;
      this._emit();
      return {
        restored: false,
        isAdFree: this.state.isAdFree,
        message: errMsg,
      };
    }
  }
}

export const monetization = new MonetizationService();
