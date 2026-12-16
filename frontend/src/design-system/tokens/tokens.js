/**
 * Piano Studio Design System — Token Registry (Warm Steinway Ebony & Hammer Brass)
 * Zero AI slop: tinted dark neutrals, <5% single accent, Playfair Display + Nunito Sans + JetBrains Mono.
 */

export const ATELIER_NEUTRALS = [
  { token: '--at-stage', name: 'Scena (wieko koncertowe)', hex: '#0d0c0a', darkInk: false },
  { token: '--at-ebony', name: 'Heban (tło aplikacji)', hex: '#131210', darkInk: false },
  { token: '--at-walnut', name: 'Orzech (wnęka bez ramki)', hex: '#1b1916', darkInk: false },
  { token: '--at-keybed', name: 'Klawiatura (podniesiony panel)', hex: '#23201c', darkInk: false },
  { token: '--at-rule', name: 'Linia 1 px', hex: '#2d2924', darkInk: false },
  { token: '--at-edge', name: 'Krawędź kontrolki', hex: '#3e3932', darkInk: false },
  { token: '--at-ivory', name: 'Kość słoniowa (tekst główny)', hex: '#eeebe4', darkInk: true },
  { token: '--at-felt', name: 'Filc (tekst drugorzędny)', hex: '#aca59a', darkInk: true },
];

export const ATELIER_SIGNALS = [
  {
    key: 'brass',
    token: '--at-brass',
    inkToken: '--at-brass-ink',
    name: 'Mosiądz młoteczkowy',
    role: 'Jedyny akcent akcji (<5% ekranu), prawa ręka Ch 4, głowica czasu',
    hex: '#d99b38',
  },
  {
    key: 'steel',
    token: '--at-steel',
    inkToken: '--at-steel-ink',
    name: 'Stalowy błękit',
    role: 'Lewa ręka Ch 3, zamrożenie serii, ranking Glicko-2',
    hex: '#5e97ab',
  },
  {
    key: 'sage',
    token: '--at-sage',
    inkToken: '--at-sage-ink',
    name: 'Szałwia akustyczna',
    role: 'Połączenie Casio USB MIDI, trafienie nuty, świeża pamięć FSRS',
    hex: '#5ea67d',
  },
  {
    key: 'vermilion',
    token: '--at-vermilion',
    inkToken: '--at-ivory',
    name: 'Cynober',
    role: 'Pomyłka, pilne odświeżenie FSRS, fizyczna dioda LED klawisza Casio',
    hex: '#cc5952',
  },
];

export const SPACING = [
  { token: '--ds-space-1', px: 4 },
  { token: '--ds-space-2', px: 8 },
  { token: '--ds-space-3', px: 12 },
  { token: '--ds-space-4', px: 16 },
  { token: '--ds-space-5', px: 20 },
  { token: '--ds-space-6', px: 24 },
  { token: '--ds-space-8', px: 32 },
  { token: '--ds-space-10', px: 40 },
  { token: '--ds-space-12', px: 48 },
  { token: '--ds-space-16', px: 64 },
];

export const RADII = [
  { token: '--ds-radius-1', value: '4px' },
  { token: '--ds-radius-2', value: '6px' },
  { token: '--ds-radius-3', value: '8px' },
  { token: '--ds-radius-4', value: '12px' },
  { token: '--ds-radius-full', value: '9999px' },
];

export const TYPOGRAPHY = [
  {
    id: 'clock',
    family: 'mono',
    size: '48px',
    weight: 700,
    role: 'Licznik 10 000 godzin mistrzostwa (tylko liczby pomiarowe)',
    sample: '9 994 : 18 : 42',
  },
  {
    id: 'h1',
    family: 'serif',
    size: '30px',
    weight: 600,
    role: 'Nagłówek ekranu i tytuł utworu (Playfair Display)',
    sample: 'Oda do Radości',
  },
  {
    id: 'h2',
    family: 'serif',
    size: '22px',
    weight: 600,
    role: 'Tytuł sekcji, modułu kursu lub arkusza (Playfair Display)',
    sample: 'Moduł 1: Pierwszy kontakt z 61 klawiszami',
  },
  {
    id: 'body',
    family: 'sans',
    size: '15px',
    weight: 400,
    role: 'Interfejs, opisy, tabele i etykiety w naturalnym sentence case (Nunito Sans)',
    sample: 'Lokalny silnik Basic Pitch ONNX rozpozna nuty i rozdzieli ręce na kanały 3 i 4.',
  },
  {
    id: 'figure',
    family: 'mono',
    size: '15px',
    weight: 700,
    role: 'Telemetria, tempo, trafność i czas (JetBrains Mono wyłącznie dla liczb)',
    sample: '112 BPM   98,8%   0:42 / 1:58',
  },
];
