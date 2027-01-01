/**
 * Store Edition Configuration & 100% Public Domain / Original Catalog Allowlist.
 *
 * When `VITE_STORE_BUILD=true` (App Store & Google Play mobile builds), only the
 * 46 airtight Public Domain (composers deceased before 1955) and Klawisz Original
 * songs listed in `PUBLIC_DOMAIN_SAFE_IDS` are included in `CURATED_SONGS` (plus all
 * 80 original/PD Academy lessons in `course.js`).
 *
 * Default web / GitHub Pages builds (`IS_STORE_BUILD === false`) retain the complete
 * 215-song library (all existing curated repertoire + the 12 expanded PD/Original works).
 */

export const IS_STORE_BUILD =
  (import.meta.env ? import.meta.env.VITE_STORE_BUILD === 'true' || import.meta.env.VITE_STORE_BUILD === true : false) ||
  (typeof process !== 'undefined' && process.env?.VITE_STORE_BUILD === 'true');

/**
 * 34 existing catalog songs audited as 100% Public Domain worldwide with zero third-party
 * copyright or trademark risk (33 zero-edit clean + `scarborough-fair` after label fix).
 * Explicitly excludes `hes-a-pirate-easy` (Disney), `korobeiniki-tetris` (Tetris TM / 1989
 * Part C), and `house-rising-sun` (1964 Alan Price arrangement similarities) for Store v1.
 */
export const PUBLIC_DOMAIN_EXISTING_SAFE_IDS = Object.freeze([
  // Traditional & Folk (9 + scarborough-fair = 10)
  'wlazl-kotek',
  'panie-janie',
  'sto-lat',
  'jingle-bells',
  'happy-birthday',
  'hej-sokoly',
  'greensleeves',
  'amazing-grace',
  'bella-ciao',
  'scarborough-fair',

  // Classical Masterworks (13)
  'oda-do-radosci',
  'twinkle-mozart',
  'brahms-lullaby',
  'menuet-g-bach',
  'kanon-pachelbela',
  'gymnopedie-1',
  'bach-prelude-c',
  'fur-elise',
  'jezioro-labedzie',
  'chopin-waltz-am',
  'moonlight-sonata',
  'marsz-turecki',
  'the-entertainer',

  // Polish & Traditional Carols (11)
  'cicha-noc',
  'lulajze-jezuniu',
  'wsrod-nocnej-ciszy',
  'przybiezeli-do-betlejem',
  'dzisiaj-w-betlejem',
  'pojdzmy-wszyscy-do-stajenki',
  'bog-sie-rodzi',
  'gdy-sie-chrystus-rodzi',
  'jezus-malusienki',
  'w-zlobie-lezy',
  'gdy-sliczna-panna',
]);

/**
 * 12 expanded Public Domain masterworks (all composers deceased before 1955) and
 * 100% original Klawisz Originals training studies (`publicDomainExpanded.js`).
 */
export const PUBLIC_DOMAIN_EXPANDED_IDS = Object.freeze([
  'chopin-nocturne-op9-2',
  'debussy-clair-de-lune',
  'mozart-eine-kleine',
  'vivaldi-wiosna',
  'grieg-grota-krola-gor',
  'joplin-maple-leaf-rag',
  'schubert-ave-maria',
  'bach-inwencja-1',
  'beethoven-patetyczna-adagio',
  'krakowiaczek-jeden',
  'original-metal-riff-study',
  'original-jazz-noir-walk',
]);

/**
 * Complete 46-song airtight Store Edition allowlist (34 existing + 12 expanded).
 */
export const PUBLIC_DOMAIN_SAFE_IDS = Object.freeze([
  ...PUBLIC_DOMAIN_EXISTING_SAFE_IDS,
  ...PUBLIC_DOMAIN_EXPANDED_IDS,
]);

export const PUBLIC_DOMAIN_SAFE_ID_SET = new Set(PUBLIC_DOMAIN_SAFE_IDS);

/**
 * Check whether a canonical song ID (or tiered arrangement ID like `fur-elise::t3`)
 * is cleared for the Store Edition (App Store & Google Play).
 */
export function isSongStoreSafe(songId) {
  if (!songId || typeof songId !== 'string') return false;
  const canonicalId = songId.replace(/::t\d+$/, '').trim();
  return PUBLIC_DOMAIN_SAFE_ID_SET.has(canonicalId);
}

/**
 * Canonical Store Edition branding, IAP, and legal URL metadata.
 */
export const STORE_EDITION_META = Object.freeze({
  appId: 'com.hanuscommercialarts.klawisz',
  appleTeamId: '683MXZZR23',
  appNamePl: 'Klawisz — Nauka Pianina',
  appNameEn: 'Klawisz — Piano Trainer',
  iapRemoveAdsProductId: 'com.hanuscommercialarts.klawisz.remove_ads',
  developerName: 'Konrad Hanus',
  contactEmail: 'konrad.hanus@gmail.com',
  privacyUrl: 'https://konradhanus.github.io/piano/privacy.html',
  supportUrl: 'https://konradhanus.github.io/piano/support.html',
  termsUrl: 'https://konradhanus.github.io/piano/terms.html',
});
