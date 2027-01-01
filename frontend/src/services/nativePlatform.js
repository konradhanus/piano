/**
 * Cross-platform native bridge helpers for Capacitor 8 (iOS & Android) with safe
 * web / Node.js fallbacks so all browser and unit-test environments run cleanly.
 */

import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { Preferences } from '@capacitor/preferences';
import { LocalNotifications } from '@capacitor/local-notifications';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';

const DAILY_REMINDER_PREF_KEY = 'klawisz_daily_reminder_v1';

/**
 * Returns true when running inside the Capacitor native iOS or Android shell.
 */
export function isNativeApp() {
  try {
    return Boolean(Capacitor && typeof Capacitor.isNativePlatform === 'function' && Capacitor.isNativePlatform());
  } catch {
    return false;
  }
}

/**
 * Returns the active runtime platform: 'ios' | 'android' | 'web'.
 */
export function getPlatform() {
  try {
    const p = Capacitor && typeof Capacitor.getPlatform === 'function' ? Capacitor.getPlatform() : 'web';
    if (p === 'ios' || p === 'android') return p;
    return 'web';
  } catch {
    return 'web';
  }
}

/**
 * Configures native shell chrome (Steinway Ebony #12110f status bar + splash hide).
 * Safe no-op on web.
 */
export async function configureNativeShell() {
  if (!isNativeApp()) return false;
  try {
    await StatusBar.setStyle({ style: Style.Dark });
    if (getPlatform() === 'android') {
      await StatusBar.setBackgroundColor({ color: '#12110f' });
    }
  } catch {
    // ignore status bar unavailability
  }
  try {
    await SplashScreen.hide();
  } catch {
    // ignore if already hidden
  }
  return true;
}

/**
 * Triggers tactile feedback on native devices (and gentle web vibration fallback if supported).
 * @param {'light' | 'medium' | 'heavy' | 'success' | 'warning' | 'error' | 'selection'} kind
 */
export async function triggerHaptic(kind = 'light') {
  if (isNativeApp()) {
    try {
      switch (kind) {
        case 'heavy':
          await Haptics.impact({ style: ImpactStyle.Heavy });
          return true;
        case 'medium':
          await Haptics.impact({ style: ImpactStyle.Medium });
          return true;
        case 'success':
          await Haptics.notification({ type: NotificationType.Success });
          return true;
        case 'warning':
          await Haptics.notification({ type: NotificationType.Warning });
          return true;
        case 'error':
          await Haptics.notification({ type: NotificationType.Error });
          return true;
        case 'selection':
          await Haptics.selectionChanged();
          return true;
        case 'light':
        default:
          await Haptics.impact({ style: ImpactStyle.Light });
          return true;
      }
    } catch {
      return false;
    }
  }

  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      const ms = kind === 'heavy' ? 28 : kind === 'medium' || kind === 'success' ? 18 : 10;
      navigator.vibrate(ms);
      return true;
    } catch {
      return false;
    }
  }
  return false;
}

function serializePrefValue(val) {
  if (typeof val === 'string') return val;
  return JSON.stringify(val);
}

function deserializePrefValue(raw, fallback = null) {
  if (raw === null || raw === undefined) return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return raw;
  }
}

/**
 * Persists a key/value pair to localStorage AND (on native) to eviction-safe
 * `@capacitor/preferences` (iOS UserDefaults / Android SharedPreferences).
 */
export async function savePreference(key, val) {
  if (!key) return false;
  const serialized = val === undefined ? null : serializePrefValue(val);

  if (typeof localStorage !== 'undefined') {
    try {
      if (serialized === null) {
        localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, serialized);
      }
    } catch {
      // ignore web storage quota errors
    }
  }

  if (isNativeApp()) {
    try {
      if (serialized === null) {
        await Preferences.remove({ key });
      } else {
        await Preferences.set({ key, value: serialized });
      }
    } catch {
      return false;
    }
  }
  return true;
}

/**
 * Loads a preference from `@capacitor/preferences` (native source of truth, mirroring
 * back to localStorage) with seamless fallback to `localStorage` on web.
 */
export async function loadPreference(key, fallback = null) {
  if (!key) return fallback;

  if (isNativeApp()) {
    try {
      const res = await Preferences.get({ key });
      if (res && res.value !== null && res.value !== undefined) {
        if (typeof localStorage !== 'undefined') {
          try {
            localStorage.setItem(key, res.value);
          } catch {
            // ignore mirror error
          }
        }
        return deserializePrefValue(res.value, fallback);
      }
    } catch {
      // fall back to localStorage
    }
  }

  if (typeof localStorage !== 'undefined') {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null && raw !== undefined) {
        return deserializePrefValue(raw, fallback);
      }
    } catch {
      // ignore storage errors
    }
  }

  return fallback;
}

/**
 * Schedules (or cancels) a daily piano practice reminder using `@capacitor/local-notifications`
 * on native iOS/Android, with a clean `window.Notification` bridge on desktop/web browsers.
 */
export async function scheduleDailyPracticeReminder({
  hour = 19,
  minute = 0,
  title = 'Czas na pianino — Klawisz',
  body = 'Wystarczy 10 minut treningu, aby utrzymać serię i zrobić krok w drodze do mistrzostwa.',
  enabled = true,
  id = 1001,
} = {}) {
  const safeHour = Math.max(0, Math.min(23, Math.round(Number(hour) || 0)));
  const safeMinute = Math.max(0, Math.min(59, Math.round(Number(minute) || 0)));
  const platform = getPlatform();

  await savePreference(DAILY_REMINDER_PREF_KEY, {
    enabled: Boolean(enabled),
    hour: safeHour,
    minute: safeMinute,
    updatedAt: new Date().toISOString(),
  });

  if (isNativeApp()) {
    try {
      await LocalNotifications.cancel({ notifications: [{ id }] }).catch(() => {});
      if (!enabled) {
        return { scheduled: false, permission: 'cancelled', platform, hour: safeHour, minute: safeMinute };
      }

      const perm = await LocalNotifications.requestPermissions();
      if (perm?.display !== 'granted') {
        return {
          scheduled: false,
          permission: perm?.display || 'denied',
          platform,
          hour: safeHour,
          minute: safeMinute,
        };
      }

      await LocalNotifications.schedule({
        notifications: [
          {
            id,
            title,
            body,
            schedule: {
              on: { hour: safeHour, minute: safeMinute },
              repeats: true,
              allowWhileIdle: true,
            },
          },
        ],
      });

      return { scheduled: true, permission: 'granted', platform, hour: safeHour, minute: safeMinute };
    } catch (err) {
      return {
        scheduled: false,
        permission: 'error',
        platform,
        error: err?.message || 'Local notification scheduling failed',
      };
    }
  }

  // Web fallback via standard browser Notification API
  if (!enabled) {
    return { scheduled: false, permission: 'cancelled', platform: 'web', hour: safeHour, minute: safeMinute };
  }

  if (typeof window === 'undefined' || typeof window.Notification === 'undefined') {
    return { scheduled: false, permission: 'unsupported', platform: 'web', hour: safeHour, minute: safeMinute };
  }

  try {
    let permission = window.Notification.permission;
    if (permission === 'default' && typeof window.Notification.requestPermission === 'function') {
      permission = await window.Notification.requestPermission();
    }
    return {
      scheduled: permission === 'granted',
      permission,
      platform: 'web',
      hour: safeHour,
      minute: safeMinute,
    };
  } catch {
    return { scheduled: false, permission: 'denied', platform: 'web', hour: safeHour, minute: safeMinute };
  }
}
