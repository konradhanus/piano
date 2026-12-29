/**
 * Safe Backend API Client & Local-Server Bridge for Piano Studio.
 *
 * - On localhost (start.bat / Vite dev), uses same-origin `/api/...`.
 * - On static hosts like GitHub Pages (https://konradhanus.github.io/piano/),
 *   automatically probes the user's local Python server (http://127.0.0.1:8765)
 *   or a custom saved backend URL, so YouTube AI transcription can work directly
 *   from GitHub Pages whenever `start.bat` is running!
 * - Always validates JSON Content-Type so 404/405 HTML responses NEVER throw
 *   cryptic `Unexpected token '<', "<!DOCTYPE "...` errors.
 */

const CUSTOM_API_URL_KEY = 'klawisz_backend_url_v1';
export const DEFAULT_LOCAL_BACKEND_URL = 'http://127.0.0.1:8765';

export function isStaticHostEnv() {
  if (typeof window === 'undefined') return false;
  return /\.github\.io$/i.test(window.location.hostname) || window.location.protocol === 'file:';
}

export function normalizeBaseUrl(raw) {
  const s = String(raw || '').trim().replace(/\/+$/, '');
  if (!s) return '';
  if (!/^https?:\/\//i.test(s)) return `http://${s}`;
  return s;
}

export function loadSavedBackendUrl() {
  if (typeof localStorage === 'undefined') return '';
  try {
    return normalizeBaseUrl(localStorage.getItem(CUSTOM_API_URL_KEY) || '');
  } catch {
    return '';
  }
}

export function saveBackendUrl(raw) {
  if (typeof localStorage === 'undefined') return '';
  const cleaned = normalizeBaseUrl(raw);
  try {
    if (cleaned) localStorage.setItem(CUSTOM_API_URL_KEY, cleaned);
    else localStorage.removeItem(CUSTOM_API_URL_KEY);
  } catch {
    // ignore
  }
  return cleaned;
}

export function buildApiUrl(baseUrl, path) {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return baseUrl ? `${baseUrl}${cleanPath}` : cleanPath;
}

/**
 * Safely parse JSON from a fetch Response; throws a clean Polish message if HTML/404 is returned.
 */
export async function parseApiJson(res, fallbackMessage = 'Serwer konwersji nie odpowiedział poprawnie.') {
  if (!res) {
    throw new Error(fallbackMessage);
  }
  const ctype = (res.headers?.get('content-type') || '').toLowerCase();
  if (!ctype.includes('application/json')) {
    if (res.status === 404 || res.status === 405) {
      throw new Error(
        'Konwersja z YouTube wymaga uruchomionego lokalnego serwera Python (uruchom plik start.bat i kliknij „Połącz z serwerem”). Pliki .mid i audio (.mp3/.wav) działają od razu w przeglądarce.'
      );
    }
    throw new Error(`${fallbackMessage} (HTTP ${res.status})`);
  }
  let data;
  try {
    data = await res.json();
  } catch {
    throw new Error(fallbackMessage);
  }
  if (!res.ok) {
    throw new Error(data?.detail || data?.message || `${fallbackMessage} (HTTP ${res.status})`);
  }
  return data;
}

async function fetchHealthWithTimeout(baseUrl, timeoutMs = 1800) {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const tid = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
  try {
    const res = await fetch(buildApiUrl(baseUrl, '/api/health'), {
      signal: controller?.signal,
      mode: baseUrl ? 'cors' : 'same-origin',
    });
    const ctype = (res.headers?.get('content-type') || '').toLowerCase();
    if (res.ok && ctype.includes('application/json')) {
      const json = await res.json();
      if (json && json.ok) {
        return { ...json, baseUrl, staticMode: isStaticHostEnv() };
      }
    }
  } catch {
    // unreachable or timed out
  } finally {
    if (tid) clearTimeout(tid);
  }
  return null;
}

/**
 * Probe backend health across same-origin (localhost) or saved/default local bridge (GitHub Pages).
 */
export async function probeBackendHealth(explicitBaseUrl = null) {
  const staticHost = isStaticHostEnv();
  const candidates = [];

  if (explicitBaseUrl !== null) {
    const norm = normalizeBaseUrl(explicitBaseUrl);
    if (norm) candidates.push(norm);
  } else if (!staticHost) {
    candidates.push('');
    const saved = loadSavedBackendUrl();
    if (saved) candidates.push(saved);
  } else {
    const saved = loadSavedBackendUrl();
    if (saved) candidates.push(saved);
    if (!candidates.includes(DEFAULT_LOCAL_BACKEND_URL)) {
      candidates.push(DEFAULT_LOCAL_BACKEND_URL);
    }
  }

  for (const base of candidates) {
    const health = await fetchHealthWithTimeout(base, staticHost ? 1400 : 2500);
    if (health) return health;
  }

  return {
    ok: false,
    staticMode: staticHost,
    baseUrl: loadSavedBackendUrl() || (staticHost ? DEFAULT_LOCAL_BACKEND_URL : ''),
  };
}
