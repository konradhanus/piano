/**
 * Expanded Store-Safe Public Domain Masterworks & Klawisz Originals (12 Curated Works).
 *
 * Every classical / traditional piece in this module is 100% worldwide Public Domain
 * (all composers deceased before 1955 — over 70 years p.m.a. in EU/PL and US):
 *   1. chopin-nocturne-op9-2        — Fryderyk Chopin (1810–1849), 1832
 *   2. debussy-clair-de-lune        — Claude Debussy (1862–1918), 1890
 *   3. mozart-eine-kleine           — Wolfgang Amadeus Mozart (1756–1791), 1787
 *   4. vivaldi-wiosna               — Antonio Vivaldi (1678–1741), 1725
 *   5. grieg-grota-krola-gor        — Edvard Grieg (1843–1907), 1875
 *   6. joplin-maple-leaf-rag        — Scott Joplin (1868–1917), 1899
 *   7. schubert-ave-maria           — Franz Schubert (1797–1828), 1825
 *   8. bach-inwencja-1              — Johann Sebastian Bach (1685–1750), 1723
 *   9. beethoven-patetyczna-adagio  — Ludwig van Beethoven (1770–1827), 1798
 *  10. krakowiaczek-jeden           — Tradycyjna polska (XIX w.)
 *
 * Plus 2 original Klawisz Originals training studies composed from scratch (2026):
 *  11. original-metal-riff-study    — Klawisz Originals (2026)
 *  12. original-jazz-noir-walk      — Klawisz Originals (2026)
 *
 * All arrangements stay strictly inside the 61-key MIDI keyboard range (C2–C7, MIDI 36–96)
 * and register bespoke 5-tier (T1–T5) blueprints in `arrangementEngine.js`.
 */

import { buildLeftAccomp, buildSong } from './songBuilder.js';
import { registerArrangementPack } from './arrangementEngine.js';

function makeStandardForms(labels, t1MaxBeats = 24) {
  return {
    1: [{ part: 'verse1', label: labels.t1, intensity: 0, maxBeats: t1MaxBeats }],
    2: [
      { part: 'verse1', label: labels.a, intensity: 1 },
      { part: 'chorus1', label: labels.b, intensity: 1 },
    ],
    3: [
      { part: 'intro', label: labels.intro, intensity: 0 },
      { part: 'verse1', label: labels.a, intensity: 1 },
      { part: 'chorus1', label: labels.b, intensity: 1 },
      { part: 'verse2', label: labels.a2, intensity: 2 },
      { part: 'outro', label: labels.outro, intensity: 0 },
    ],
    4: [
      { part: 'intro', label: labels.intro, intensity: 0 },
      { part: 'verse1', label: labels.a, intensity: 1 },
      { part: 'chorus1', label: labels.b, intensity: 2 },
      { part: 'verse2', label: labels.a2, intensity: 2 },
      { part: 'bridge', label: labels.bridge, intensity: 2 },
      { part: 'chorusFinal', label: labels.final, intensity: 3 },
      { part: 'outro', label: labels.outro, intensity: 0 },
    ],
    5: [
      { part: 'intro', label: labels.intro5 || labels.intro, intensity: 1 },
      { part: 'verse1', label: labels.a, intensity: 1 },
      { part: 'chorus1', label: labels.b, intensity: 2 },
      { part: 'solo', label: labels.solo, intensity: 3 },
      { part: 'verse2', label: labels.a2, intensity: 2 },
      { part: 'bridge', label: labels.bridge, intensity: 2 },
      { part: 'chorusFinal', label: labels.final5 || labels.final, intensity: 3 },
      { part: 'outro', label: labels.outro5 || labels.outro, intensity: 0 },
    ],
  };
}

function sumEventBeats(events) {
  let sum = 0;
  for (const ev of events) sum += Number(ev?.[1]) || 0;
  return sum;
}

function buildBaseSongFromBlueprint(meta, bp) {
  const partA = bp.parts.verse1;
  const partB = bp.parts.chorus1;
  const beatsA = sumEventBeats(partA.right);
  const styleA = partA.style || bp.style || 'ballad';
  const styleB = partB.style || bp.style || 'ballad';

  const leftA = partA.left ? partA.left : buildLeftAccomp(partA.chords, styleA);
  const leftB = partB.left ? partB.left : buildLeftAccomp(partB.chords, styleB);

  return buildSong({
    ...meta,
    sections: [
      { label: partA.label || 'Temat A', beat: 0 },
      { label: partB.label || 'Temat B', beat: Number(beatsA.toFixed(2)) },
    ],
    right: [...partA.right, ...partB.right],
    left: [...leftA, ...leftB],
  });
}

// ═════════════════════════════════════════════════════════════════════════════
// 12 Bespoke Full-Length Multi-Tier (T1–T5) Blueprints
// ═════════════════════════════════════════════════════════════════════════════

export const PUBLIC_DOMAIN_EXPANDED_BLUEPRINTS = {
  // ───────────────────────────────────────────────────────────────────────────
  // 1. Fryderyk Chopin — Nokturn Es-dur op. 9 nr 2 (Eb-dur, 3/4)
  // ───────────────────────────────────────────────────────────────────────────
  'chopin-nocturne-op9-2': {
    defaultTier: 3,
    style: 'waltz',
    tierBpms: { 1: 58, 2: 66, 3: 70, 4: 74, 5: 78 },
    tierDescriptions: {
      1: 'Śpiewny początek Nokturnu Es-dur w uproszczonej fakturze z pojedynczym basem na raz.',
      2: 'Dwie główne frazy romantycznego tematu z miękkim walcowym akompaniamentem w Es-dur.',
      3: 'Rozszerzony układ ze wstępem, ozdobną wariacją drugiej frazy, kodą i ciepłymi dwudźwiękami.',
      4: 'Pełny nokturn z dramatycznym epizodem w c-moll, namiętną kulminacją i delikatną kodą.',
      5: 'Wersja koncertowa z kunsztowną ornamentyką chopinowską, interludium i bogatymi akordami.',
    },
    forms: makeStandardForms(
      {
        t1: 'Temat A (fragment)',
        intro: 'Wstęp nokturnowy',
        intro5: 'Wstęp koncertowy',
        a: 'Temat A (Andante)',
        b: 'Temat B (Cantabile)',
        a2: 'Wariacja ozdobna',
        bridge: 'Epizod (c-moll)',
        solo: 'Kadencja chopinowska',
        final: 'Kulminacja (Es-dur)',
        final5: 'Wielka kulminacja (oktawy)',
        outro: 'Koda (Smorzando)',
        outro5: 'Koda koncertowa',
      },
      18
    ),
    parts: {
      // 4 bars of 3/4 = 12 beats
      intro: {
        label: 'Wstęp nokturnowy',
        style: 'waltz',
        chords: [
          ['Eb', 3],
          ['Cm', 3],
          ['Fm', 3],
          ['Bb7', 3],
        ],
        right: [
          ['Bb4', 1.5, 2, 72], ['Eb5', 0.5, 4, 74], ['G5', 1, 5, 78],
          ['G5', 1.5, 5, 78], ['F5', 0.5, 4, 74], ['Eb5', 1, 3, 72],
          ['D5', 1, 3, 74], ['C5', 1, 2, 72], ['Ab4', 1, 1, 70],
          ['Bb4', 2, 2, 74], ['Bb4', 1, 1, 72],
        ],
      },
      // 8 bars of 3/4 = 24 beats
      verse1: {
        label: 'Temat A (Andante)',
        style: 'waltz',
        chords: [
          ['Eb', 3],
          ['G7', 3],
          ['Cm', 3],
          ['Fm', 3],
          ['Bb7', 3],
          ['Eb', 3],
          ['Fm', 3],
          ['Bb7', 3],
        ],
        right: [
          ['G5', 2, 5, 84], ['F5', 0.5, 4, 80], ['G5', 0.5, 5, 82],
          ['F5', 1.5, 4, 82], ['Eb5', 0.5, 3, 78], ['B4', 1, 1, 76],
          ['C5', 1.5, 2, 82], ['G5', 1, 5, 86], ['Eb5', 0.5, 3, 80],
          ['Ab5', 1.5, 5, 88], ['G5', 0.5, 4, 84], ['F5', 1, 3, 80],
          ['G5', 1, 4, 84], ['D5', 1, 2, 78], ['Eb5', 0.5, 3, 80], ['F5', 0.5, 4, 82],
          ['G5', 2, 5, 84], ['Eb5', 1, 3, 78],
          ['C5', 1, 2, 80], ['D5', 1, 3, 82], ['Eb5', 1, 4, 84],
          ['F5', 2, 5, 86], ['Bb4', 1, 1, 76],
        ],
      },
      // 8 bars of 3/4 = 24 beats
      chorus1: {
        label: 'Temat B (Cantabile)',
        style: 'waltz',
        chords: [
          ['Eb', 3],
          ['Cm', 3],
          ['Ab', 3],
          ['Bb7', 3],
          ['Gm', 3],
          ['Cm', 3],
          ['Fm', 3],
          ['Eb', 3],
        ],
        right: [
          ['G5', 1.5, 4, 86], ['Bb5', 0.5, 5, 90], ['G5', 1, 4, 86],
          ['F5', 1, 3, 84], ['Eb5', 1, 2, 82], ['C5', 1, 1, 80],
          ['Ab5', 1.5, 5, 90], ['G5', 0.5, 4, 86], ['F5', 0.5, 3, 84], ['Eb5', 0.5, 2, 82],
          ['D5', 1.5, 2, 84], ['F5', 0.5, 4, 86], ['Bb5', 1, 5, 90],
          ['Bb5', 1.5, 5, 90], ['A5', 0.5, 4, 86], ['G5', 1, 3, 84],
          ['G5', 1.5, 4, 86], ['F5', 0.5, 3, 82], ['Eb5', 1, 2, 80],
          ['F5', 1, 3, 84], ['G5', 1, 4, 86], ['D5', 1, 2, 82],
          ['Eb5', 3, 3, 84],
        ],
      },
      // 8 bars of 3/4 = 24 beats
      verse2: {
        label: 'Wariacja ozdobna',
        style: 'waltz',
        chords: [
          ['Eb', 3],
          ['G7', 3],
          ['Cm', 3],
          ['Ab', 3],
          ['Eb/G', 3],
          ['Fm', 3],
          ['Bb7', 3],
          ['Eb', 3],
        ],
        right: [
          ['G5', 1, 4, 88], ['Ab5', 0.5, 5, 90], ['G5', 0.5, 4, 86], ['F5', 0.5, 3, 84], ['G5', 0.5, 4, 86],
          ['F5', 1, 3, 86], ['D5', 0.5, 2, 82], ['B4', 0.5, 1, 80], ['D5', 0.5, 2, 82], ['G5', 0.5, 5, 88],
          ['Eb5', 1, 2, 86], ['G5', 0.5, 4, 88], ['C6', 0.5, 5, 92], ['Bb5', 0.5, 4, 88], ['G5', 0.5, 3, 84],
          ['Ab5', 1.5, 5, 92], ['G5', 0.5, 4, 88], ['F5', 0.5, 3, 86], ['Eb5', 0.5, 2, 84],
          ['G5', 1.5, 4, 90], ['F5', 0.5, 3, 86], ['Eb5', 1, 2, 84],
          ['C5', 0.5, 1, 82], ['D5', 0.5, 2, 84], ['Eb5', 0.5, 3, 86], ['F5', 0.5, 4, 88], ['Ab5', 1, 5, 92],
          ['G5', 1, 4, 90], ['F5', 1, 3, 86], ['D5', 1, 2, 82],
          ['Eb5', 3, 3, 86],
        ],
      },
      // 8 bars of 3/4 = 24 beats
      bridge: {
        label: 'Epizod (c-moll)',
        style: 'waltz',
        chords: [
          ['Cm', 3],
          ['G7', 3],
          ['Cm', 3],
          ['Fm', 3],
          ['Bb7', 3],
          ['Eb', 3],
          ['F7', 3],
          ['Bb7', 3],
        ],
        right: [
          ['G5', 1.5, 5, 90], ['F5', 0.5, 4, 86], ['Eb5', 1, 3, 84],
          ['D5', 1, 2, 84], ['F5', 1, 4, 88], ['B4', 1, 1, 82],
          ['C5', 1, 1, 84], ['Eb5', 1, 3, 88], ['G5', 1, 5, 92],
          ['Ab5', 1.5, 5, 94], ['G5', 0.5, 4, 90], ['F5', 1, 3, 86],
          ['F5', 1, 4, 88], ['D5', 1, 2, 84], ['Bb4', 1, 1, 80],
          ['Eb5', 1.5, 3, 88], ['G5', 0.5, 5, 92], ['Bb5', 1, 5, 94],
          ['A5', 1, 4, 92], ['G5', 1, 3, 88], ['F5', 1, 2, 86],
          ['Bb5', 2, 5, 94], ['D5', 1, 1, 84],
        ],
      },
      // 8 bars of 3/4 = 24 beats
      solo: {
        label: 'Kadencja chopinowska',
        style: 'waltz',
        chords: [
          ['Eb', 3],
          ['Ab', 3],
          ['Fm', 3],
          ['Bb7', 3],
          ['Cm', 3],
          ['Ab', 3],
          ['Bb7', 3],
          ['Eb', 3],
        ],
        right: [
          ['Bb4', 0.5, 1, 84], ['Eb5', 0.5, 2, 86], ['G5', 0.5, 3, 90], ['Bb5', 0.5, 5, 94], ['G5', 0.5, 3, 90], ['Eb5', 0.5, 2, 86],
          ['C5', 0.5, 1, 86], ['Eb5', 0.5, 2, 88], ['Ab5', 0.5, 4, 94], ['C6', 0.5, 5, 98], ['Ab5', 0.5, 4, 92], ['Eb5', 0.5, 2, 88],
          ['F5', 0.5, 2, 88], ['Ab5', 0.5, 4, 94], ['C6', 0.5, 5, 98], ['Bb5', 0.5, 4, 94], ['Ab5', 0.5, 3, 90], ['F5', 0.5, 2, 88],
          ['G5', 0.5, 3, 92], ['F5', 0.5, 2, 88], ['D5', 0.5, 1, 86], ['F5', 0.5, 2, 88], ['Bb5', 1, 5, 96],
          ['C6', 0.5, 5, 98], ['Bb5', 0.5, 4, 94], ['G5', 0.5, 3, 90], ['Eb5', 0.5, 2, 86], ['C5', 0.5, 1, 84], ['Eb5', 0.5, 2, 88],
          ['Ab5', 0.5, 4, 94], ['G5', 0.5, 3, 90], ['F5', 0.5, 2, 88], ['Eb5', 0.5, 1, 86], ['F5', 0.5, 2, 88], ['Ab5', 0.5, 4, 94],
          ['G5', 0.5, 3, 92], ['F5', 0.5, 2, 88], ['D5', 0.5, 1, 86], ['Eb5', 0.5, 2, 88], ['F5', 0.5, 3, 90], ['D5', 0.5, 1, 86],
          ['Eb5', 2, 2, 92], ['Bb4', 1, 1, 84],
        ],
      },
      // 8 bars of 3/4 = 24 beats
      chorusFinal: {
        label: 'Wielka kulminacja (oktawy)',
        style: 'waltz',
        chords: [
          ['Eb', 3],
          ['G7', 3],
          ['Cm', 3],
          ['Ab', 3],
          ['Eb/G', 3],
          ['Fm', 3],
          ['Bb7', 3],
          ['Eb', 3],
        ],
        right: [
          ['G5', 1.5, 4, 96], ['Bb5', 0.5, 5, 98], ['G5', 1, 4, 94],
          ['F5', 1.5, 3, 94], ['G5', 0.5, 4, 96], ['D5', 1, 2, 90],
          ['Eb5', 1, 2, 92], ['G5', 1, 4, 96], ['C6', 1, 5, 102],
          ['Ab5', 1.5, 4, 100], ['G5', 0.5, 3, 96], ['F5', 1, 2, 92],
          ['Bb5', 1.5, 5, 102], ['G5', 0.5, 3, 96], ['Eb5', 1, 2, 92],
          ['Ab5', 1, 4, 98], ['G5', 1, 3, 94], ['F5', 1, 2, 92],
          ['G5', 1, 4, 96], ['F5', 1, 3, 94], ['D5', 1, 2, 90],
          ['Eb5', 3, 3, 98],
        ],
      },
      // 4 bars of 3/4 = 12 beats
      outro: {
        label: 'Koda (Smorzando)',
        style: 'waltz',
        chords: [
          ['Ab', 3],
          ['Eb', 3],
          ['Bb7', 3],
          ['Eb', 3],
        ],
        right: [
          ['C5', 1, 3, 78], ['Ab4', 1, 1, 74], ['C5', 1, 3, 76],
          ['Bb4', 1.5, 2, 76], ['G4', 0.5, 1, 72], ['Bb4', 1, 2, 74],
          ['A4', 1, 2, 72], ['Bb4', 1, 3, 74], ['D5', 1, 4, 74],
          ['Eb5', 3, 5, 76],
        ],
      },
    },
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 2. Claude Debussy — Clair de Lune (Db-dur, 3/4)
  // ───────────────────────────────────────────────────────────────────────────
  'debussy-clair-de-lune': {
    defaultTier: 3,
    style: 'waltz',
    tierBpms: { 1: 52, 2: 58, 3: 62, 4: 66, 5: 70 },
    tierDescriptions: {
      1: 'Nastrojowy motyw otwierający „Clair de Lune” w Db-dur z delikatnym basem.',
      2: 'Dwie impresjonistyczne frazy tematu głównego z miękkim, kołyszącym akompaniamentem.',
      3: 'Rozszerzony układ ze wstępem, płynną wariacją arpeggiową i wyciszającą kodą.',
      4: 'Pełny utwór impresjonistyczny z falującą częścią środkową (Un poco mosso) i powrotem tematu.',
      5: 'Wersja koncertowa z krystalicznymi pasażami, bogatymi tercjami i pełną paletą barw Debussy’ego.',
    },
    forms: makeStandardForms(
      {
        t1: 'Światło księżyca (fragment)',
        intro: 'Wstęp (Andante)',
        intro5: 'Wstęp impresjonistyczny',
        a: 'Temat A (Spadające tercje)',
        b: 'Temat B (Liryczny)',
        a2: 'Wariacja świetlista',
        bridge: 'Epizod (Un poco mosso)',
        solo: 'Pasaże księżycowe',
        final: 'Powrót tematu',
        final5: 'Wielki powrót (oktawy)',
        outro: 'Koda (Morendo)',
        outro5: 'Koda koncertowa',
      },
      18
    ),
    parts: {
      // 4 bars of 3/4 = 12 beats
      intro: {
        label: 'Wstęp (Andante)',
        style: 'waltz',
        chords: [
          ['Db', 3],
          ['Fm', 3],
          ['Gb', 3],
          ['Ab7', 3],
        ],
        right: [
          ['F5', 2, 4, 72], ['Db5', 1, 2, 70],
          ['C5', 1.5, 2, 72], ['Eb5', 0.5, 4, 74], ['Ab4', 1, 1, 70],
          ['Bb4', 1.5, 2, 74], ['Db5', 0.5, 4, 76], ['Gb5', 1, 5, 78],
          ['F5', 1.5, 4, 74], ['Eb5', 1.5, 3, 72],
        ],
      },
      // 8 bars of 3/4 = 24 beats
      verse1: {
        label: 'Temat A (Spadające tercje)',
        style: 'waltz',
        chords: [
          ['Db', 3],
          ['Fm', 3],
          ['Ebm', 3],
          ['Ab7', 3],
          ['Db', 3],
          ['Bbm', 3],
          ['Ebm', 3],
          ['Ab7', 3],
        ],
        right: [
          ['F5', 2, 5, 80], ['Db5', 1, 3, 76],
          ['C5', 1, 2, 78], ['Db5', 1, 3, 78], ['C5', 1, 2, 76],
          ['Bb4', 1, 2, 76], ['C5', 1, 3, 78], ['Bb4', 1, 2, 74],
          ['Ab4', 1, 1, 74], ['Bb4', 1, 2, 76], ['Gb4', 1, 1, 72],
          ['F4', 2, 1, 74], ['Ab4', 1, 2, 76],
          ['Db5', 1.5, 4, 82], ['C5', 0.5, 3, 78], ['Bb4', 1, 2, 76],
          ['C5', 1, 3, 80], ['Bb4', 1, 2, 78], ['Gb4', 1, 1, 74],
          ['Ab4', 3, 2, 76],
        ],
      },
      // 8 bars of 3/4 = 24 beats
      chorus1: {
        label: 'Temat B (Liryczny)',
        style: 'waltz',
        chords: [
          ['Gb', 3],
          ['Db', 3],
          ['Ebm', 3],
          ['Bbm', 3],
          ['Gb', 3],
          ['Ab7', 3],
          ['Fm', 3],
          ['Db', 3],
        ],
        right: [
          ['Db5', 1.5, 2, 82], ['Gb5', 0.5, 4, 86], ['Bb5', 1, 5, 90],
          ['Ab5', 1.5, 4, 88], ['F5', 0.5, 3, 84], ['Db5', 1, 1, 80],
          ['Eb5', 1, 2, 82], ['Gb5', 1, 4, 86], ['F5', 1, 3, 84],
          ['Db5', 2, 2, 82], ['Bb4', 1, 1, 78],
          ['Bb4', 1, 1, 80], ['Db5', 1, 2, 84], ['Gb5', 1, 5, 88],
          ['F5', 1.5, 4, 86], ['Eb5', 0.5, 3, 82], ['C5', 1, 1, 80],
          ['C5', 1, 2, 82], ['Eb5', 1, 3, 84], ['Ab5', 1, 5, 88],
          ['F5', 3, 4, 84],
        ],
      },
      // 8 bars of 3/4 = 24 beats
      verse2: {
        label: 'Wariacja świetlista',
        style: 'waltz',
        chords: [
          ['Db', 3],
          ['Fm', 3],
          ['Gb', 3],
          ['Ab7', 3],
          ['Bbm', 3],
          ['Gb', 3],
          ['Ebm', 3],
          ['Ab7', 3],
        ],
        right: [
          ['F5', 1, 4, 84], ['Ab5', 0.5, 5, 88], ['F5', 0.5, 4, 84], ['Db5', 1, 2, 80],
          ['C5', 0.5, 1, 80], ['Eb5', 0.5, 2, 82], ['Ab5', 1, 5, 88], ['F5', 1, 4, 84],
          ['Gb5', 1, 4, 86], ['F5', 0.5, 3, 84], ['Eb5', 0.5, 2, 82], ['Db5', 1, 1, 80],
          ['Eb5', 1.5, 3, 84], ['C5', 0.5, 2, 80], ['Ab4', 1, 1, 78],
          ['Db5', 1, 2, 84], ['F5', 1, 4, 88], ['Bb5', 1, 5, 92],
          ['Ab5', 1.5, 4, 90], ['Gb5', 0.5, 3, 86], ['Eb5', 1, 2, 82],
          ['Gb5', 1, 4, 86], ['F5', 1, 3, 84], ['Eb5', 1, 2, 82],
          ['Ab5', 2, 5, 88], ['Eb5', 1, 2, 82],
        ],
      },
      // 8 bars of 3/4 = 24 beats
      bridge: {
        label: 'Epizod (Un poco mosso)',
        style: 'waltz',
        chords: [
          ['Db', 3],
          ['Ebm', 3],
          ['Fm', 3],
          ['Gb', 3],
          ['Bbm', 3],
          ['Fm', 3],
          ['Gb', 3],
          ['Ab7', 3],
        ],
        right: [
          ['Ab4', 0.5, 1, 80], ['Db5', 0.5, 2, 82], ['F5', 0.5, 4, 86], ['Ab5', 0.5, 5, 90], ['F5', 0.5, 4, 86], ['Db5', 0.5, 2, 82],
          ['Bb4', 0.5, 1, 80], ['Eb5', 0.5, 2, 82], ['Gb5', 0.5, 4, 86], ['Bb5', 0.5, 5, 90], ['Gb5', 0.5, 4, 86], ['Eb5', 0.5, 2, 82],
          ['C5', 0.5, 1, 82], ['F5', 0.5, 3, 86], ['Ab5', 0.5, 4, 90], ['C6', 0.5, 5, 94], ['Ab5', 0.5, 4, 90], ['F5', 0.5, 3, 86],
          ['Db5', 0.5, 1, 84], ['Gb5', 0.5, 3, 88], ['Bb5', 1, 5, 94], ['Ab5', 1, 4, 90],
          ['F5', 1, 3, 88], ['Db5', 1, 2, 84], ['Bb4', 1, 1, 80],
          ['C5', 1, 2, 84], ['Eb5', 1, 3, 86], ['Ab5', 1, 5, 90],
          ['Gb5', 1, 4, 90], ['F5', 1, 3, 86], ['Db5', 1, 2, 84],
          ['Eb5', 2, 3, 88], ['C5', 1, 1, 82],
        ],
      },
      // 8 bars of 3/4 = 24 beats
      solo: {
        label: 'Pasaże księżycowe',
        style: 'waltz',
        chords: [
          ['Db', 3],
          ['Gb', 3],
          ['Ab', 3],
          ['Bbm', 3],
          ['Gb', 3],
          ['Db', 3],
          ['Ebm', 3],
          ['Ab7', 3],
        ],
        right: [
          ['Db5', 0.5, 1, 84], ['F5', 0.5, 2, 86], ['Ab5', 0.5, 4, 90], ['Db6', 0.5, 5, 96], ['Ab5', 0.5, 4, 90], ['F5', 0.5, 2, 86],
          ['Db5', 0.5, 1, 86], ['Gb5', 0.5, 3, 90], ['Bb5', 0.5, 4, 94], ['Db6', 0.5, 5, 98], ['Bb5', 0.5, 4, 92], ['Gb5', 0.5, 3, 88],
          ['Eb5', 0.5, 1, 86], ['Ab5', 0.5, 3, 92], ['C6', 0.5, 4, 96], ['Eb6', 0.5, 5, 100], ['C6', 0.5, 4, 94], ['Ab5', 0.5, 3, 90],
          ['Db6', 1, 5, 98], ['Bb5', 0.5, 4, 92], ['Ab5', 0.5, 3, 90], ['F5', 1, 2, 86],
          ['Gb5', 0.5, 3, 90], ['Bb5', 0.5, 5, 96], ['Ab5', 0.5, 4, 92], ['Gb5', 0.5, 3, 88], ['F5', 0.5, 2, 86], ['Eb5', 0.5, 1, 84],
          ['F5', 0.5, 2, 88], ['Ab5', 0.5, 4, 92], ['Db6', 1, 5, 98], ['Ab5', 1, 3, 90],
          ['Gb5', 0.5, 3, 90], ['Eb5', 0.5, 2, 86], ['Bb4', 0.5, 1, 82], ['Eb5', 0.5, 2, 86], ['Gb5', 1, 4, 90],
          ['F5', 1.5, 3, 88], ['Eb5', 1.5, 2, 84],
        ],
      },
      // 8 bars of 3/4 = 24 beats
      chorusFinal: {
        label: 'Wielki powrót (oktawy)',
        style: 'waltz',
        chords: [
          ['Db', 3],
          ['Fm', 3],
          ['Ebm', 3],
          ['Ab7', 3],
          ['Gb', 3],
          ['Db', 3],
          ['Ab7', 3],
          ['Db', 3],
        ],
        right: [
          ['F5', 2, 5, 94], ['Db5', 1, 3, 90],
          ['C5', 1, 2, 90], ['Db5', 1, 3, 92], ['C5', 1, 2, 88],
          ['Bb4', 1, 2, 88], ['Eb5', 1, 4, 92], ['Gb5', 1, 5, 96],
          ['F5', 1.5, 4, 94], ['Eb5', 0.5, 3, 90], ['C5', 1, 2, 86],
          ['Db5', 1, 2, 90], ['Gb5', 1, 4, 96], ['Bb5', 1, 5, 100],
          ['Ab5', 1.5, 4, 98], ['F5', 0.5, 3, 94], ['Db5', 1, 2, 90],
          ['Eb5', 1, 3, 92], ['F5', 1, 4, 94], ['C5', 1, 2, 88],
          ['Db5', 3, 3, 94],
        ],
      },
      // 4 bars of 3/4 = 12 beats
      outro: {
        label: 'Koda (Morendo)',
        style: 'waltz',
        chords: [
          ['Gb', 3],
          ['Db', 3],
          ['Ab7', 3],
          ['Db', 3],
        ],
        right: [
          ['Bb4', 1.5, 2, 74], ['Gb4', 0.5, 1, 70], ['Bb4', 1, 2, 72],
          ['Ab4', 1.5, 2, 74], ['F4', 0.5, 1, 70], ['Ab4', 1, 2, 72],
          ['Gb4', 1.5, 2, 70], ['Eb4', 0.5, 1, 68], ['Ab4', 1, 3, 72],
          ['Db5', 3, 5, 74],
        ],
      },
    },
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 3. Wolfgang Amadeus Mozart — Eine kleine Nachtmusik KV 525 (G-dur, 4/4)
  // ───────────────────────────────────────────────────────────────────────────
  'mozart-eine-kleine': {
    defaultTier: 2,
    style: 'alberti',
    tierBpms: { 1: 96, 2: 108, 3: 118, 4: 126, 5: 134 },
    tierDescriptions: {
      1: 'Rozpoznawalna fanfara otwierająca „Eine kleine Nachtmusik” w G-dur z prostym basem.',
      2: 'Pełny pierwszy i drugi temat klasycznej serenady Mozarta z basem Albertiego.',
      3: 'Rozszerzona wersja ze wstępem, żywą wariacją, kodą i klasycznymi dwudźwiękami.',
      4: 'Pełna część Allegro z epizodem przetworzeniowym w D-dur i triumfalnym finałem.',
      5: 'Wersja koncertowa z błyskotliwym interludium szesnastkowo-ósemkowym i oktawami.',
    },
    forms: makeStandardForms(
      {
        t1: 'Fanfara główna (fragment)',
        intro: 'Wstęp klasyczny',
        intro5: 'Wstęp koncertowy',
        a: 'Temat I (Allegro)',
        b: 'Temat II (Kantylena)',
        a2: 'Wariacja klasyczna',
        bridge: 'Przetworzenie (D-dur)',
        solo: 'Kadencja mozartowska',
        final: 'Repryza finałowa',
        final5: 'Wielka repryza (oktawy)',
        outro: 'Koda serenady',
        outro5: 'Koda koncertowa',
      },
      16
    ),
    parts: {
      // 4 bars of 4/4 = 16 beats
      intro: {
        label: 'Wstęp klasyczny',
        style: 'alberti',
        chords: [
          ['G', 4],
          ['D7', 4],
          ['G/B', 2], ['C', 2],
          ['D7', 4],
        ],
        right: [
          ['G4', 1, 1, 80], ['B4', 1, 2, 82], ['D5', 1, 4, 86], ['G5', 1, 5, 90],
          ['F#5', 1, 4, 86], ['D5', 1, 2, 82], ['C5', 1, 2, 80], ['A4', 1, 1, 78],
          ['B4', 1, 2, 82], ['D5', 1, 3, 84], ['E5', 1, 4, 86], ['G5', 1, 5, 88],
          ['F#5', 1, 4, 86], ['E5', 1, 3, 84], ['D5', 2, 2, 82],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      verse1: {
        label: 'Temat I (Allegro)',
        style: 'alberti',
        chords: [
          ['G', 4],
          ['G', 4],
          ['D7', 4],
          ['D7', 4],
          ['G', 4],
          ['C', 4],
          ['G/D', 2], ['D7', 2],
          ['G', 4],
        ],
        right: [
          ['G4', 1.5, 2, 86], ['D4', 0.5, 1, 80], ['G4', 1.5, 2, 86], ['D4', 0.5, 1, 80],
          ['G4', 0.5, 2, 86], ['D4', 0.5, 1, 82], ['G4', 0.5, 2, 86], ['B4', 0.5, 3, 88], ['D5', 2, 5, 92],
          ['C5', 1.5, 4, 88], ['A4', 0.5, 2, 82], ['C5', 1.5, 4, 88], ['A4', 0.5, 2, 82],
          ['C5', 0.5, 4, 88], ['A4', 0.5, 2, 84], ['F#4', 0.5, 1, 82], ['A4', 0.5, 2, 84], ['D4', 2, 1, 82],
          ['G4', 1, 1, 86], ['G4', 0.5, 1, 84], ['B4', 0.5, 2, 86], ['D5', 1, 4, 90], ['B4', 1, 2, 86],
          ['C5', 1, 3, 88], ['E5', 1, 5, 92], ['D5', 1, 4, 88], ['C5', 1, 3, 86],
          ['B4', 1, 2, 86], ['G4', 1, 1, 82], ['A4', 1, 2, 84], ['F#4', 1, 1, 82],
          ['G4', 4, 2, 88],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      chorus1: {
        label: 'Temat II (Kantylena)',
        style: 'alberti',
        chords: [
          ['G', 4],
          ['D7', 4],
          ['G', 4],
          ['C', 4],
          ['Am', 4],
          ['D7', 4],
          ['G', 2], ['D7', 2],
          ['G', 4],
        ],
        right: [
          ['D5', 1, 4, 88], ['B4', 0.5, 2, 84], ['C5', 0.5, 3, 86], ['D5', 1, 4, 88], ['G5', 1, 5, 92],
          ['F#5', 1, 4, 90], ['E5', 0.5, 3, 86], ['D5', 0.5, 2, 84], ['C5', 1, 1, 82], ['A4', 1, 1, 80],
          ['B4', 1, 2, 84], ['D5', 1, 4, 88], ['G5', 1, 5, 92], ['D5', 1, 3, 86],
          ['E5', 1.5, 4, 90], ['G5', 0.5, 5, 92], ['E5', 1, 4, 88], ['C5', 1, 2, 84],
          ['C5', 1, 3, 86], ['B4', 0.5, 2, 82], ['A4', 0.5, 1, 80], ['B4', 1, 2, 84], ['C5', 1, 3, 86],
          ['D5', 1, 4, 88], ['C5', 0.5, 3, 84], ['B4', 0.5, 2, 82], ['A4', 1, 1, 80], ['D5', 1, 4, 86],
          ['B4', 1, 2, 86], ['G4', 1, 1, 82], ['A4', 1, 2, 84], ['F#4', 1, 1, 82],
          ['G4', 4, 2, 88],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      verse2: {
        label: 'Wariacja klasyczna',
        style: 'alberti',
        chords: [
          ['G', 4],
          ['Em', 4],
          ['C', 4],
          ['D7', 4],
          ['G/B', 4],
          ['C', 4],
          ['A7', 2], ['D7', 2],
          ['G', 4],
        ],
        right: [
          ['G4', 0.5, 1, 86], ['B4', 0.5, 2, 88], ['D5', 0.5, 3, 90], ['G5', 0.5, 5, 94], ['D5', 1, 3, 88], ['B4', 1, 2, 84],
          ['E5', 0.5, 4, 90], ['G5', 0.5, 5, 94], ['F#5', 0.5, 4, 90], ['E5', 0.5, 3, 88], ['D5', 1, 2, 86], ['B4', 1, 1, 84],
          ['C5', 0.5, 2, 86], ['E5', 0.5, 4, 90], ['G5', 0.5, 5, 94], ['E5', 0.5, 4, 90], ['C5', 1, 2, 86], ['G4', 1, 1, 82],
          ['A4', 0.5, 1, 84], ['C5', 0.5, 2, 86], ['F#5', 1, 5, 92], ['D5', 1, 3, 88], ['A4', 1, 1, 82],
          ['B4', 0.5, 1, 86], ['D5', 0.5, 2, 88], ['G5', 1, 5, 94], ['F#5', 0.5, 4, 90], ['E5', 0.5, 3, 88], ['D5', 1, 2, 86],
          ['E5', 0.5, 3, 90], ['C5', 0.5, 1, 84], ['G5', 1, 5, 94], ['E5', 1, 3, 88], ['C5', 1, 1, 84],
          ['C#5', 1, 2, 88], ['E5', 1, 4, 92], ['F#5', 1, 5, 94], ['D5', 1, 3, 88],
          ['G5', 2, 5, 94], ['D5', 2, 2, 88],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      bridge: {
        label: 'Przetworzenie (D-dur)',
        style: 'alberti',
        chords: [
          ['D', 4],
          ['A7', 4],
          ['D', 4],
          ['G', 4],
          ['Em', 4],
          ['A7', 4],
          ['D/F#', 2], ['D7', 2],
          ['G', 4],
        ],
        right: [
          ['D5', 1.5, 2, 90], ['A4', 0.5, 1, 84], ['D5', 1.5, 2, 90], ['A4', 0.5, 1, 84],
          ['E5', 1, 3, 90], ['G5', 1, 5, 94], ['F#5', 1, 4, 92], ['E5', 1, 3, 88],
          ['F#5', 1, 4, 92], ['D5', 1, 2, 86], ['A5', 1, 5, 96], ['F#5', 1, 4, 92],
          ['G5', 1.5, 5, 94], ['E5', 0.5, 3, 88], ['D5', 1, 2, 86], ['B4', 1, 1, 84],
          ['E5', 1, 3, 90], ['G5', 1, 5, 94], ['F#5', 1, 4, 92], ['E5', 1, 3, 88],
          ['E5', 1, 3, 90], ['C#5', 1, 1, 84], ['A4', 1, 1, 82], ['G5', 1, 5, 94],
          ['F#5', 1, 4, 92], ['D5', 1, 2, 88], ['C5', 1, 2, 86], ['A4', 1, 1, 84],
          ['B4', 2, 2, 88], ['D5', 2, 4, 92],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      solo: {
        label: 'Kadencja mozartowska',
        style: 'alberti',
        chords: [
          ['G', 4],
          ['D7', 4],
          ['Em', 4],
          ['C', 4],
          ['Am', 4],
          ['D7', 4],
          ['G/D', 2], ['D7', 2],
          ['G', 4],
        ],
        right: [
          ['G5', 0.5, 4, 94], ['F#5', 0.5, 3, 90], ['G5', 0.5, 4, 94], ['D5', 0.5, 2, 88], ['B4', 0.5, 1, 86], ['D5', 0.5, 2, 88], ['G5', 0.5, 4, 94], ['B5', 0.5, 5, 98],
          ['A5', 0.5, 4, 96], ['F#5', 0.5, 3, 92], ['D5', 0.5, 1, 86], ['F#5', 0.5, 3, 92], ['A5', 0.5, 4, 96], ['C6', 0.5, 5, 100], ['A5', 1, 4, 94],
          ['B5', 0.5, 5, 98], ['G5', 0.5, 3, 92], ['E5', 0.5, 2, 88], ['B4', 0.5, 1, 84], ['E5', 0.5, 2, 88], ['G5', 0.5, 3, 92], ['B5', 1, 5, 98],
          ['C6', 0.5, 5, 100], ['G5', 0.5, 3, 94], ['E5', 0.5, 2, 90], ['C5', 0.5, 1, 86], ['E5', 0.5, 2, 90], ['G5', 0.5, 3, 94], ['C6', 1, 5, 100],
          ['A5', 0.5, 4, 96], ['E5', 0.5, 2, 90], ['C5', 0.5, 1, 86], ['E5', 0.5, 2, 90], ['A5', 0.5, 4, 96], ['G5', 0.5, 3, 92], ['F#5', 0.5, 2, 90], ['E5', 0.5, 1, 88],
          ['D5', 0.5, 1, 88], ['F#5', 0.5, 2, 92], ['A5', 0.5, 4, 96], ['C6', 0.5, 5, 100], ['B5', 0.5, 4, 96], ['A5', 0.5, 3, 94], ['G5', 0.5, 2, 92], ['F#5', 0.5, 1, 88],
          ['G5', 0.5, 3, 96], ['D5', 0.5, 1, 90], ['B5', 0.5, 5, 100], ['G5', 0.5, 3, 94], ['A5', 0.5, 4, 96], ['F#5', 0.5, 2, 92], ['D5', 1, 1, 88],
          ['G5', 2, 3, 98], ['D5', 2, 1, 92],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      chorusFinal: {
        label: 'Wielka repryza (oktawy)',
        style: 'stride',
        chords: [
          ['G', 4],
          ['G', 4],
          ['D7', 4],
          ['D7', 4],
          ['G', 4],
          ['C', 4],
          ['G/D', 2], ['D7', 2],
          ['G', 4],
        ],
        right: [
          ['G5', 1.5, 2, 96], ['D5', 0.5, 1, 90], ['G5', 1.5, 2, 96], ['D5', 0.5, 1, 90],
          ['G5', 0.5, 2, 96], ['D5', 0.5, 1, 92], ['G5', 0.5, 2, 96], ['B5', 0.5, 3, 98], ['D6', 2, 5, 104],
          ['C6', 1.5, 4, 100], ['A5', 0.5, 2, 94], ['C6', 1.5, 4, 100], ['A5', 0.5, 2, 94],
          ['C6', 0.5, 4, 100], ['A5', 0.5, 2, 94], ['F#5', 0.5, 1, 92], ['A5', 0.5, 2, 94], ['D5', 2, 1, 92],
          ['G5', 1, 2, 98], ['B5', 1, 3, 100], ['D6', 1, 5, 104], ['B5', 1, 3, 98],
          ['C6', 1, 4, 102], ['A5', 1, 2, 96], ['G5', 1, 1, 94], ['E5', 1, 1, 92],
          ['D5', 1, 1, 94], ['G5', 1, 3, 98], ['F#5', 1, 2, 96], ['A5', 1, 4, 100],
          ['G5', 4, 3, 104],
        ],
      },
      // 4 bars of 4/4 = 16 beats
      outro: {
        label: 'Koda serenady',
        style: 'alberti',
        chords: [
          ['C', 4],
          ['G/D', 4],
          ['D7', 4],
          ['G', 4],
        ],
        right: [
          ['E5', 1, 3, 86], ['G5', 1, 5, 90], ['E5', 1, 3, 86], ['C5', 1, 1, 82],
          ['D5', 1, 2, 86], ['G5', 1, 5, 90], ['D5', 1, 2, 86], ['B4', 1, 1, 82],
          ['A4', 1, 1, 84], ['C5', 1, 2, 86], ['F#5', 1, 5, 90], ['D5', 1, 3, 86],
          ['G5', 4, 5, 92],
        ],
      },
    },
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 4. Antonio Vivaldi — Cztery pory roku: Wiosna Allegro (E-dur, 4/4)
  // ───────────────────────────────────────────────────────────────────────────
  'vivaldi-wiosna': {
    defaultTier: 2,
    style: 'pop',
    tierBpms: { 1: 88, 2: 100, 3: 108, 4: 116, 5: 124 },
    tierDescriptions: {
      1: 'Radosny motyw „Wiosny” Vivaldiego w E-dur z prostym akompaniamentem basowym.',
      2: 'Pełny refren barokowego ritornelu z żywym, sprężystym akompaniamentem.',
      3: 'Rozszerzona aranżacja ze wstępem, barokową wariacją, kodą i pierwszymi dwudźwiękami.',
      4: 'Pełny koncert skrzypcowy na pianino z epizodem „Śpiew ptaków” i triumfalnym powrotem.',
      5: 'Wersja koncertowa z wirtuozowskim solo skrzypcowym, oktawami i pełną dynamiką baroku.',
    },
    forms: makeStandardForms(
      {
        t1: 'Temat Wiosny (fragment)',
        intro: 'Wstęp barokowy',
        intro5: 'Wstęp koncertowy',
        a: 'Ritornel A (Allegro)',
        b: 'Ritornel B (Refren)',
        a2: 'Wariacja wiosenna',
        bridge: 'Epizod (Śpiew ptaków)',
        solo: 'Solo skrzypcowe',
        final: 'Ritornel finałowy',
        final5: 'Wielki finał (oktawy)',
        outro: 'Koda barokowa',
        outro5: 'Koda koncertowa',
      },
      16
    ),
    parts: {
      // 4 bars of 4/4 = 16 beats
      intro: {
        label: 'Wstęp barokowy',
        style: 'pop',
        chords: [
          ['E', 4],
          ['B7', 4],
          ['A', 2], ['B7', 2],
          ['E', 4],
        ],
        right: [
          ['E4', 1, 1, 78], ['G#4', 1, 2, 82], ['B4', 1, 4, 86], ['E5', 1, 5, 90],
          ['D#5', 1, 4, 86], ['B4', 1, 2, 82], ['A4', 1, 2, 80], ['F#4', 1, 1, 78],
          ['A4', 1, 2, 82], ['C#5', 1, 4, 86], ['D#5', 1, 5, 88], ['B4', 1, 3, 84],
          ['E5', 2, 5, 88], ['B4', 1, 3, 82], ['E4', 1, 1, 78],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      verse1: {
        label: 'Ritornel A (Allegro)',
        style: 'pop',
        chords: [
          ['E', 4],
          ['E', 4],
          ['B7', 4],
          ['E', 4],
          ['E', 4],
          ['E', 4],
          ['B7', 4],
          ['E', 4],
        ],
        right: [
          ['G#4', 1, 3, 86], ['G#4', 1, 3, 86], ['G#4', 1, 3, 86], ['F#4', 0.5, 2, 82], ['E4', 0.5, 1, 80],
          ['B4', 3, 5, 90], ['B4', 0.5, 5, 86], ['A4', 0.5, 4, 84],
          ['G#4', 1, 3, 86], ['G#4', 1, 3, 86], ['G#4', 1, 3, 86], ['F#4', 0.5, 2, 82], ['E4', 0.5, 1, 80],
          ['B4', 3, 5, 90], ['B4', 0.5, 5, 86], ['A4', 0.5, 4, 84],
          ['G#4', 1, 3, 86], ['A4', 0.5, 4, 86], ['B4', 0.5, 5, 88], ['A4', 1, 4, 86], ['G#4', 1, 3, 84],
          ['F#4', 1, 2, 84], ['D#4', 1, 1, 80], ['B4', 1, 5, 88], ['G#4', 1, 3, 84],
          ['F#4', 1, 2, 84], ['A4', 1, 4, 86], ['G#4', 1, 3, 84], ['F#4', 1, 2, 82],
          ['E4', 4, 1, 88],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      chorus1: {
        label: 'Ritornel B (Refren)',
        style: 'pop',
        chords: [
          ['E', 4],
          ['A', 2], ['B7', 2],
          ['E', 4],
          ['A', 2], ['B7', 2],
          ['E', 2], ['C#m', 2],
          ['A', 2], ['B7', 2],
          ['E/G#', 2], ['B7', 2],
          ['E', 4],
        ],
        right: [
          ['B4', 1, 4, 90], ['A4', 0.5, 3, 86], ['G#4', 0.5, 2, 84], ['A4', 1, 3, 86], ['B4', 1, 4, 90],
          ['C#5', 1, 5, 92], ['B4', 1, 4, 88], ['E4', 1, 1, 82], ['B4', 1, 4, 88],
          ['B4', 1, 4, 90], ['A4', 0.5, 3, 86], ['G#4', 0.5, 2, 84], ['A4', 1, 3, 86], ['B4', 1, 4, 90],
          ['C#5', 1, 5, 92], ['B4', 1, 4, 88], ['E4', 1, 1, 82], ['C#5', 1, 5, 92],
          ['B4', 1, 4, 90], ['A4', 1, 3, 86], ['G#4', 1, 2, 84], ['E5', 1, 5, 94],
          ['C#5', 1, 4, 92], ['A4', 1, 2, 86], ['B4', 1, 3, 88], ['D#5', 1, 5, 92],
          ['E5', 1, 5, 94], ['B4', 1, 3, 88], ['A4', 1, 2, 86], ['F#4', 1, 1, 82],
          ['E4', 4, 1, 90],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      verse2: {
        label: 'Wariacja wiosenna',
        style: 'alberti',
        chords: [
          ['E', 4],
          ['B', 4],
          ['C#m', 4],
          ['A', 4],
          ['E', 4],
          ['F#m', 4],
          ['B7', 4],
          ['E', 4],
        ],
        right: [
          ['G#4', 0.5, 2, 86], ['B4', 0.5, 3, 88], ['E5', 1, 5, 92], ['B4', 0.5, 3, 88], ['G#4', 0.5, 2, 84], ['E4', 1, 1, 82],
          ['F#4', 0.5, 1, 84], ['B4', 0.5, 3, 88], ['D#5', 1, 5, 92], ['B4', 1, 3, 88], ['F#4', 1, 1, 82],
          ['G#4', 0.5, 1, 86], ['C#5', 0.5, 3, 90], ['E5', 1, 5, 94], ['C#5', 1, 3, 88], ['G#4', 1, 1, 84],
          ['A4', 0.5, 1, 86], ['C#5', 0.5, 3, 90], ['E5', 1, 5, 94], ['D#5', 0.5, 4, 90], ['C#5', 0.5, 3, 88], ['A4', 1, 1, 84],
          ['B4', 0.5, 2, 88], ['G#4', 0.5, 1, 84], ['B4', 0.5, 2, 88], ['E5', 0.5, 5, 94], ['G#5', 1, 5, 96], ['E5', 1, 3, 90],
          ['F#5', 0.5, 4, 94], ['E5', 0.5, 3, 90], ['C#5', 0.5, 2, 86], ['A4', 0.5, 1, 84], ['C#5', 1, 2, 88], ['F#5', 1, 5, 94],
          ['D#5', 1, 4, 92], ['B4', 1, 2, 88], ['A4', 1, 1, 84], ['F#4', 1, 1, 82],
          ['G#4', 2, 2, 88], ['E4', 2, 1, 86],
        ],
      },
      // 8 bars of 4/4 = 32 beats (birdsong high register!)
      bridge: {
        label: 'Epizod (Śpiew ptaków)',
        style: 'alberti',
        chords: [
          ['E', 4],
          ['E', 4],
          ['B7', 4],
          ['E', 4],
          ['A', 4],
          ['E', 4],
          ['B7', 4],
          ['E', 4],
        ],
        right: [
          ['B5', 0.5, 4, 92], ['G#5', 0.5, 2, 88], ['B5', 0.5, 4, 92], ['E6', 0.5, 5, 96], ['B5', 1, 4, 92], ['G#5', 1, 2, 88],
          ['B5', 0.5, 4, 94], ['A5', 0.5, 3, 90], ['G#5', 0.5, 2, 88], ['A5', 0.5, 3, 90], ['B5', 2, 4, 94],
          ['A5', 0.5, 4, 92], ['F#5', 0.5, 2, 88], ['D#5', 0.5, 1, 84], ['F#5', 0.5, 2, 88], ['A5', 1, 4, 92], ['B5', 1, 5, 96],
          ['G#5', 1, 3, 92], ['E5', 1, 1, 88], ['B5', 2, 5, 96],
          ['C#6', 0.5, 5, 98], ['B5', 0.5, 4, 94], ['A5', 0.5, 3, 90], ['C#6', 0.5, 5, 98], ['E5', 1, 1, 88], ['A5', 1, 3, 92],
          ['B5', 0.5, 4, 94], ['A5', 0.5, 3, 90], ['G#5', 0.5, 2, 88], ['B5', 0.5, 4, 94], ['E5', 2, 1, 88],
          ['F#5', 1, 2, 90], ['A5', 1, 4, 94], ['G#5', 1, 3, 92], ['F#5', 1, 2, 88],
          ['E5', 4, 1, 92],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      solo: {
        label: 'Solo skrzypcowe',
        style: 'alberti',
        chords: [
          ['E', 4],
          ['C#m', 4],
          ['A', 4],
          ['B7', 4],
          ['E', 4],
          ['F#m', 4],
          ['B7', 4],
          ['E', 4],
        ],
        right: [
          ['E5', 0.5, 1, 92], ['G#5', 0.5, 2, 94], ['B5', 0.5, 4, 98], ['E6', 0.5, 5, 102], ['B5', 0.5, 4, 96], ['G#5', 0.5, 2, 92], ['E5', 0.5, 1, 88], ['B4', 0.5, 1, 86],
          ['C#5', 0.5, 1, 90], ['E5', 0.5, 2, 92], ['G#5', 0.5, 4, 96], ['C#6', 0.5, 5, 100], ['G#5', 0.5, 4, 96], ['E5', 0.5, 2, 92], ['C#5', 1, 1, 88],
          ['A5', 0.5, 3, 96], ['E5', 0.5, 1, 90], ['C#6', 0.5, 5, 100], ['A5', 0.5, 3, 96], ['E5', 0.5, 1, 90], ['A5', 0.5, 3, 94], ['C#6', 1, 5, 100],
          ['B5', 0.5, 4, 98], ['A5', 0.5, 3, 94], ['G#5', 0.5, 2, 92], ['F#5', 0.5, 1, 88], ['D#5', 0.5, 1, 86], ['F#5', 0.5, 2, 90], ['B5', 1, 5, 98],
          ['G#5', 0.5, 3, 96], ['B5', 0.5, 4, 98], ['E6', 0.5, 5, 104], ['B5', 0.5, 4, 98], ['G#5', 0.5, 3, 94], ['E5', 0.5, 1, 90], ['G#5', 1, 3, 94],
          ['A5', 0.5, 3, 96], ['F#5', 0.5, 2, 92], ['C#5', 0.5, 1, 88], ['F#5', 0.5, 2, 92], ['A5', 0.5, 3, 96], ['C#6', 0.5, 5, 102], ['A5', 1, 3, 94],
          ['B5', 0.5, 4, 98], ['F#5', 0.5, 2, 92], ['D#5', 0.5, 1, 88], ['F#5', 0.5, 2, 92], ['A5', 0.5, 3, 96], ['G#5', 0.5, 2, 92], ['F#5', 1, 1, 90],
          ['E5', 2, 1, 96], ['B5', 2, 5, 98],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      chorusFinal: {
        label: 'Wielki finał (oktawy)',
        style: 'stride',
        chords: [
          ['E', 4],
          ['E', 4],
          ['B7', 4],
          ['E', 4],
          ['A', 4],
          ['E/G#', 4],
          ['B7', 4],
          ['E', 4],
        ],
        right: [
          ['G#5', 1, 3, 98], ['G#5', 1, 3, 98], ['G#5', 1, 3, 98], ['F#5', 0.5, 2, 94], ['E5', 0.5, 1, 92],
          ['B5', 3, 5, 104], ['B5', 0.5, 5, 98], ['A5', 0.5, 4, 96],
          ['G#5', 1, 3, 98], ['G#5', 1, 3, 98], ['G#5', 1, 3, 98], ['F#5', 0.5, 2, 94], ['E5', 0.5, 1, 92],
          ['B5', 3, 5, 104], ['E6', 1, 5, 106],
          ['C#6', 1, 4, 102], ['A5', 1, 2, 96], ['C#6', 1, 4, 102], ['E6', 1, 5, 106],
          ['B5', 1, 3, 100], ['G#5', 1, 2, 96], ['B5', 1, 3, 100], ['E6', 1, 5, 106],
          ['D#6', 1, 5, 104], ['B5', 1, 3, 98], ['A5', 1, 2, 96], ['F#5', 1, 1, 94],
          ['E5', 4, 1, 104],
        ],
      },
      // 4 bars of 4/4 = 16 beats
      outro: {
        label: 'Koda barokowa',
        style: 'pop',
        chords: [
          ['A', 4],
          ['E', 4],
          ['B7', 4],
          ['E', 4],
        ],
        right: [
          ['C#5', 1, 4, 86], ['A4', 1, 2, 82], ['E5', 2, 5, 90],
          ['B4', 1, 3, 86], ['G#4', 1, 2, 82], ['E5', 2, 5, 90],
          ['D#5', 1, 4, 86], ['B4', 1, 2, 82], ['F#4', 1, 1, 80], ['B4', 1, 3, 84],
          ['E5', 4, 5, 92],
        ],
      },
    },
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 5. Edvard Grieg — W grocie Króla Gór / Peer Gynt (h-moll, 4/4)
  // ───────────────────────────────────────────────────────────────────────────
  'grieg-grota-krola-gor': {
    defaultTier: 2,
    style: 'tango',
    tierBpms: { 1: 92, 2: 108, 3: 122, 4: 136, 5: 148 },
    tierDescriptions: {
      1: 'Tajemniczy, skradający się marsz w h-moll w spokojnym tempie z pojedynczym basem.',
      2: 'Pełny temat h-moll oraz przejście do fis-moll ze sprężystym akompaniamentem staccato.',
      3: 'Rozszerzony układ ze wstępem, przyspieszającą wariacją i dramatyczną kodą.',
      4: 'Pełna suita z narastającym napięciem, mostkiem w D-dur i ognistym finałem.',
      5: 'Wersja koncertowa w tempie prestissimo (148 BPM) z wirtuozowskim solo i oktawami.',
    },
    forms: makeStandardForms(
      {
        t1: 'Marsz trolli (fragment)',
        intro: 'Wstęp w jaskini',
        intro5: 'Wstęp dramatyczny',
        a: 'Temat A (h-moll)',
        b: 'Temat B (fis-moll)',
        a2: 'Accelerando (oktawa wyżej)',
        bridge: 'Mostek (D-dur / napięcie)',
        solo: 'Pogoń trolli (Solo)',
        final: 'Finał w grocie',
        final5: 'Wielki finał (Prestissimo)',
        outro: 'Koda (Forte)',
        outro5: 'Koda koncertowa',
      },
      16
    ),
    parts: {
      // 4 bars of 4/4 = 16 beats
      intro: {
        label: 'Wstęp w jaskini',
        style: 'tango',
        chords: [
          ['Bm', 4],
          ['Bm', 4],
          ['Em', 2], ['F#7', 2],
          ['Bm', 4],
        ],
        right: [
          ['B3', 1, 1, 72, 0.55], ['F#4', 1, 4, 74, 0.55], ['B3', 1, 1, 72, 0.55], ['F#4', 1, 4, 76, 0.55],
          ['D4', 1, 2, 74, 0.55], ['F#4', 1, 4, 76, 0.55], ['B4', 1, 5, 80, 0.55], ['F#4', 1, 3, 76, 0.55],
          ['G4', 1, 4, 78, 0.6], ['E4', 1, 2, 76, 0.6], ['F#4', 1, 3, 80, 0.6], ['C#4', 1, 1, 76, 0.6],
          ['B3', 2, 1, 78], ['F#4', 2, 4, 76],
        ],
      },
      // 8 bars of 4/4 = 32 beats (iconic canonical melody)
      verse1: {
        label: 'Temat A (h-moll)',
        style: 'tango',
        chords: [
          ['Bm', 4],
          ['F#7', 2], ['Bm', 2],
          ['Bm', 4],
          ['F#7', 2], ['Bm', 2],
          ['Bm', 4],
          ['Em', 2], ['F#7', 2],
          ['Bm', 4],
          ['F#7', 2], ['Bm', 2],
        ],
        right: [
          ['B3', 0.5, 1, 78, 0.6], ['C#4', 0.5, 2, 80, 0.6], ['D4', 0.5, 3, 82, 0.6], ['E4', 0.5, 4, 84, 0.6], ['F#4', 0.5, 5, 86, 0.6], ['D4', 0.5, 3, 82, 0.6], ['F#4', 1, 5, 88, 0.7],
          ['F4', 0.5, 4, 84, 0.6], ['C#4', 0.5, 2, 80, 0.6], ['F4', 1, 4, 86, 0.7], ['E4', 0.5, 3, 84, 0.6], ['C4', 0.5, 1, 80, 0.6], ['E4', 1, 3, 86, 0.7],
          ['B3', 0.5, 1, 80, 0.6], ['C#4', 0.5, 2, 82, 0.6], ['D4', 0.5, 3, 84, 0.6], ['E4', 0.5, 4, 86, 0.6], ['F#4', 0.5, 5, 88, 0.6], ['D4', 0.5, 2, 84, 0.6], ['F#4', 0.5, 3, 86, 0.6], ['B4', 0.5, 5, 92, 0.6],
          ['A4', 0.5, 4, 90, 0.6], ['F#4', 0.5, 3, 86, 0.6], ['D4', 0.5, 1, 82, 0.6], ['F#4', 0.5, 2, 86, 0.6], ['A4', 2, 4, 90],
          ['B3', 0.5, 1, 82, 0.6], ['C#4', 0.5, 2, 84, 0.6], ['D4', 0.5, 3, 86, 0.6], ['E4', 0.5, 4, 88, 0.6], ['F#4', 0.5, 5, 90, 0.6], ['D4', 0.5, 3, 86, 0.6], ['F#4', 1, 5, 92, 0.7],
          ['G4', 0.5, 4, 90, 0.6], ['E4', 0.5, 2, 86, 0.6], ['G4', 1, 4, 92, 0.7], ['F#4', 0.5, 3, 90, 0.6], ['C#4', 0.5, 1, 84, 0.6], ['F#4', 1, 3, 90, 0.7],
          ['B3', 0.5, 1, 84, 0.6], ['C#4', 0.5, 2, 86, 0.6], ['D4', 0.5, 3, 88, 0.6], ['E4', 0.5, 4, 90, 0.6], ['F#4', 0.5, 5, 92, 0.6], ['D4', 0.5, 3, 88, 0.6], ['F#4', 1, 5, 92, 0.7],
          ['E4', 1, 3, 88], ['C#4', 1, 2, 84], ['B3', 2, 1, 90],
        ],
      },
      // 8 bars of 4/4 = 32 beats (F# minor modulation)
      chorus1: {
        label: 'Temat B (fis-moll)',
        style: 'tango',
        chords: [
          ['F#m', 4],
          ['D', 2], ['F#m', 2],
          ['F#m', 4],
          ['D', 2], ['F#m', 2],
          ['F#m', 4],
          ['Bm', 2], ['F#7', 2],
          ['Bm', 4],
          ['F#7', 2], ['Bm', 2],
        ],
        right: [
          ['F#4', 0.5, 1, 86, 0.6], ['G#4', 0.5, 2, 88, 0.6], ['A4', 0.5, 3, 90, 0.6], ['B4', 0.5, 4, 92, 0.6], ['C#5', 0.5, 5, 94, 0.6], ['A4', 0.5, 3, 90, 0.6], ['C#5', 1, 5, 96, 0.7],
          ['D5', 0.5, 5, 96, 0.6], ['B4', 0.5, 3, 92, 0.6], ['D5', 1, 5, 96, 0.7], ['C#5', 0.5, 4, 94, 0.6], ['A4', 0.5, 2, 90, 0.6], ['C#5', 1, 4, 94, 0.7],
          ['F#4', 0.5, 1, 88, 0.6], ['G#4', 0.5, 2, 90, 0.6], ['A4', 0.5, 3, 92, 0.6], ['B4', 0.5, 4, 94, 0.6], ['C#5', 0.5, 5, 96, 0.6], ['A4', 0.5, 3, 92, 0.6], ['C#5', 1, 5, 98, 0.7],
          ['D5', 0.5, 5, 98, 0.6], ['B4', 0.5, 3, 92, 0.6], ['D5', 1, 5, 98, 0.7], ['C#5', 2, 4, 96],
          ['F#4', 0.5, 1, 88, 0.6], ['G#4', 0.5, 2, 90, 0.6], ['A4', 0.5, 3, 92, 0.6], ['B4', 0.5, 4, 94, 0.6], ['C#5', 0.5, 5, 96, 0.6], ['A4', 0.5, 3, 92, 0.6], ['C#5', 1, 5, 98, 0.7],
          ['D5', 1, 5, 96], ['B4', 1, 3, 92], ['C#5', 1, 4, 94], ['A#4', 1, 2, 90],
          ['B4', 0.5, 1, 90], ['C#5', 0.5, 2, 92], ['D5', 0.5, 3, 94], ['E5', 0.5, 4, 96], ['F#5', 1, 5, 100], ['D5', 1, 3, 94],
          ['C#5', 1, 2, 92], ['A#4', 1, 1, 88], ['B4', 2, 2, 96],
        ],
      },
      // 8 bars of 4/4 = 32 beats (octave higher, louder)
      verse2: {
        label: 'Accelerando (oktawa wyżej)',
        style: 'rock',
        chords: [
          ['Bm', 4],
          ['F#7', 2], ['Bm', 2],
          ['Bm', 4],
          ['D', 2], ['F#7', 2],
          ['Bm', 4],
          ['G', 2], ['F#7', 2],
          ['Bm', 4],
          ['F#7', 2], ['Bm', 2],
        ],
        right: [
          ['B4', 0.5, 1, 90, 0.6], ['C#5', 0.5, 2, 92, 0.6], ['D5', 0.5, 3, 94, 0.6], ['E5', 0.5, 4, 96, 0.6], ['F#5', 0.5, 5, 98, 0.6], ['D5', 0.5, 3, 94, 0.6], ['F#5', 1, 5, 100, 0.7],
          ['F5', 0.5, 4, 96, 0.6], ['C#5', 0.5, 2, 92, 0.6], ['F5', 1, 4, 98, 0.7], ['E5', 0.5, 3, 94, 0.6], ['C5', 0.5, 1, 90, 0.6], ['E5', 1, 3, 96, 0.7],
          ['B4', 0.5, 1, 92, 0.6], ['C#5', 0.5, 2, 94, 0.6], ['D5', 0.5, 3, 96, 0.6], ['E5', 0.5, 4, 98, 0.6], ['F#5', 0.5, 5, 100, 0.6], ['D5', 0.5, 2, 94, 0.6], ['F#5', 0.5, 3, 98, 0.6], ['B5', 0.5, 5, 102, 0.6],
          ['A5', 0.5, 4, 100, 0.6], ['F#5', 0.5, 3, 96, 0.6], ['D5', 0.5, 1, 92, 0.6], ['F#5', 0.5, 2, 96, 0.6], ['A5', 1, 4, 100], ['F#5', 1, 3, 96],
          ['B4', 0.5, 1, 92, 0.6], ['C#5', 0.5, 2, 94, 0.6], ['D5', 0.5, 3, 96, 0.6], ['E5', 0.5, 4, 98, 0.6], ['F#5', 0.5, 5, 100, 0.6], ['D5', 0.5, 3, 96, 0.6], ['F#5', 1, 5, 102, 0.7],
          ['G5', 0.5, 4, 100, 0.6], ['D5', 0.5, 2, 94, 0.6], ['B5', 1, 5, 104], ['A#5', 1, 4, 100], ['F#5', 1, 2, 96],
          ['B5', 0.5, 5, 102], ['A5', 0.5, 4, 98], ['G5', 0.5, 3, 96], ['F#5', 0.5, 2, 94], ['E5', 0.5, 1, 92], ['D5', 0.5, 2, 94], ['C#5', 1, 1, 92],
          ['F#5', 1, 4, 98], ['C#5', 1, 2, 94], ['B4', 2, 1, 98],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      bridge: {
        label: 'Mostek (D-dur / napięcie)',
        style: 'rock',
        chords: [
          ['D', 4],
          ['A', 4],
          ['Bm', 4],
          ['F#m', 4],
          ['G', 4],
          ['D', 4],
          ['Em', 2], ['F#7', 2],
          ['F#7', 4],
        ],
        right: [
          ['D5', 1, 2, 94], ['F#5', 1, 4, 98], ['A5', 1, 5, 102], ['F#5', 1, 4, 96],
          ['E5', 1, 2, 94], ['A5', 1, 5, 100], ['G5', 1, 4, 96], ['E5', 1, 2, 94],
          ['F#5', 1, 3, 96], ['D5', 1, 1, 92], ['B5', 1, 5, 104], ['F#5', 1, 3, 98],
          ['A5', 1, 4, 100], ['F#5', 1, 2, 96], ['C#5', 2, 1, 94],
          ['G5', 1, 3, 98], ['B5', 1, 5, 104], ['A5', 1, 4, 100], ['G5', 1, 3, 96],
          ['F#5', 1, 3, 98], ['A5', 1, 5, 102], ['D5', 2, 1, 94],
          ['G5', 1, 3, 98], ['E5', 1, 1, 94], ['F#5', 1, 2, 98], ['A#5', 1, 4, 102],
          ['C#6', 1, 5, 106], ['A#5', 1, 4, 102], ['F#5', 2, 2, 100],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      solo: {
        label: 'Pogoń trolli (Solo)',
        style: 'rock',
        chords: [
          ['Bm', 4],
          ['Em', 4],
          ['F#7', 4],
          ['Bm', 4],
          ['G', 4],
          ['D', 4],
          ['F#7', 4],
          ['Bm', 4],
        ],
        right: [
          ['B4', 0.5, 1, 94], ['D5', 0.5, 2, 96], ['F#5', 0.5, 3, 100], ['B5', 0.5, 5, 104], ['A5', 0.5, 4, 100], ['F#5', 0.5, 3, 98], ['D5', 0.5, 2, 94], ['F#5', 0.5, 3, 98],
          ['G5', 0.5, 3, 98], ['E5', 0.5, 2, 94], ['B4', 0.5, 1, 90], ['E5', 0.5, 2, 94], ['G5', 0.5, 3, 98], ['B5', 0.5, 5, 104], ['A5', 0.5, 4, 100], ['G5', 0.5, 3, 98],
          ['F#5', 0.5, 2, 98], ['A#5', 0.5, 4, 102], ['C#6', 0.5, 5, 106], ['A#5', 0.5, 4, 102], ['F#5', 0.5, 2, 96], ['E5', 0.5, 1, 94], ['D5', 0.5, 2, 96], ['C#5', 0.5, 1, 92],
          ['B4', 0.5, 1, 94], ['C#5', 0.5, 2, 96], ['D5', 0.5, 3, 98], ['F#5', 0.5, 4, 102], ['B5', 1, 5, 106], ['F#5', 1, 3, 100],
          ['G5', 0.5, 3, 100], ['B5', 0.5, 5, 106], ['D6', 0.5, 5, 108], ['B5', 0.5, 4, 102], ['G5', 0.5, 2, 98], ['D5', 0.5, 1, 94], ['G5', 1, 3, 100],
          ['F#5', 0.5, 2, 98], ['A5', 0.5, 4, 102], ['D6', 0.5, 5, 108], ['A5', 0.5, 4, 102], ['F#5', 0.5, 2, 98], ['D5', 0.5, 1, 94], ['F#5', 1, 3, 100],
          ['A#5', 0.5, 3, 102], ['C#6', 0.5, 5, 108], ['B5', 0.5, 4, 104], ['A#5', 0.5, 3, 102], ['F#5', 0.5, 2, 98], ['E5', 0.5, 1, 96], ['C#5', 1, 1, 94],
          ['B5', 1, 5, 106], ['F#5', 1, 3, 100], ['D5', 1, 2, 96], ['B4', 1, 1, 94],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      chorusFinal: {
        label: 'Wielki finał (Prestissimo)',
        style: 'rock',
        chords: [
          ['Bm', 4],
          ['F#7', 2], ['Bm', 2],
          ['Bm', 4],
          ['D', 2], ['F#7', 2],
          ['Bm', 4],
          ['Em', 2], ['F#7', 2],
          ['Bm', 2], ['F#7', 2],
          ['Bm', 4],
        ],
        right: [
          ['B4', 0.5, 1, 98], ['C#5', 0.5, 2, 100], ['D5', 0.5, 3, 102], ['E5', 0.5, 4, 104], ['F#5', 0.5, 5, 106], ['D5', 0.5, 3, 102], ['F#5', 1, 5, 108],
          ['F5', 0.5, 4, 104], ['C#5', 0.5, 2, 100], ['F5', 1, 4, 106], ['E5', 0.5, 3, 102], ['C5', 0.5, 1, 98], ['E5', 1, 3, 104],
          ['B4', 0.5, 1, 100], ['C#5', 0.5, 2, 102], ['D5', 0.5, 3, 104], ['E5', 0.5, 4, 106], ['F#5', 0.5, 5, 108], ['D5', 0.5, 2, 102], ['F#5', 0.5, 3, 106], ['B5', 0.5, 5, 110],
          ['A5', 0.5, 4, 108], ['F#5', 0.5, 3, 104], ['D5', 0.5, 1, 100], ['F#5', 0.5, 2, 104], ['A5', 2, 4, 108],
          ['B5', 0.5, 5, 108], ['A5', 0.5, 4, 104], ['G5', 0.5, 3, 102], ['F#5', 0.5, 2, 100], ['D5', 1, 1, 98], ['F#5', 1, 3, 104],
          ['G5', 1, 3, 104], ['B5', 1, 5, 108], ['A#5', 1, 4, 106], ['F#5', 1, 2, 102],
          ['B5', 1, 5, 108], ['F#5', 1, 3, 104], ['A#5', 1, 4, 106], ['C#6', 1, 5, 110],
          ['B5', 4, 5, 112],
        ],
      },
      // 4 bars of 4/4 = 16 beats
      outro: {
        label: 'Koda (Forte)',
        style: 'rock',
        chords: [
          ['Bm', 4],
          ['Em', 2], ['F#7', 2],
          ['Bm', 2], ['F#7', 2],
          ['Bm', 4],
        ],
        right: [
          ['B5', 1, 5, 104], ['F#5', 1, 3, 100], ['D5', 1, 2, 98], ['B4', 1, 1, 96],
          ['G5', 1, 4, 102], ['E5', 1, 2, 98], ['F#5', 1, 3, 102], ['C#5', 1, 1, 98],
          ['D5', 1, 2, 100], ['F#5', 1, 4, 104], ['A#5', 1, 5, 106], ['F#5', 1, 3, 102],
          ['B5', 4, 5, 110],
        ],
      },
    },
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 6. Scott Joplin — Maple Leaf Rag (Ab-dur, 4/4)
  // ───────────────────────────────────────────────────────────────────────────
  'joplin-maple-leaf-rag': {
    defaultTier: 3,
    style: 'stride',
    tierBpms: { 1: 76, 2: 86, 3: 94, 4: 100, 5: 108 },
    tierDescriptions: {
      1: 'Rozpoznawalny synkopowany temat A „Maple Leaf Rag” w spokojnym tempie z prostym basem.',
      2: 'Dwie kultowe części ragtime’u Scotta Joplina z klasycznym basem stride w As-dur.',
      3: 'Rozszerzona aranżacja ze wstępem saloonowym, wariacją i stylową kodą.',
      4: 'Pełny ragtime z tanecznym Trio w Des-dur, synkopami i efektownym powrotem tematu.',
      5: 'Wersja koncertowa z wirtuozowskim solo ragtime, oktawami i pełnym stride piano.',
    },
    forms: makeStandardForms(
      {
        t1: 'Temat A (fragment)',
        intro: 'Wstęp ragtime',
        intro5: 'Wstęp koncertowy',
        a: 'Część A (Synkopy)',
        b: 'Część B (Refren ragtime)',
        a2: 'Wariacja stride',
        bridge: 'Trio (Des-dur)',
        solo: 'Solo ragtime',
        final: 'Finał (Maple Leaf)',
        final5: 'Wielki finał (oktawy)',
        outro: 'Koda saloonowa',
        outro5: 'Koda koncertowa',
      },
      16
    ),
    parts: {
      // 4 bars of 4/4 = 16 beats
      intro: {
        label: 'Wstęp ragtime',
        style: 'stride',
        chords: [
          ['Ab', 4],
          ['Eb7', 4],
          ['Db', 2], ['Eb7', 2],
          ['Ab', 4],
        ],
        right: [
          ['Eb5', 0.5, 2, 84], ['Ab5', 0.5, 4, 88], ['C6', 1, 5, 92], ['Ab5', 0.5, 4, 86], ['F5', 0.5, 2, 84], ['Eb5', 1, 1, 84],
          ['Db5', 0.5, 2, 84], ['G5', 0.5, 4, 88], ['Bb5', 1, 5, 92], ['G5', 1, 4, 88], ['Eb5', 1, 2, 84],
          ['F5', 0.5, 2, 86], ['Ab5', 0.5, 4, 90], ['Db5', 1, 1, 86], ['Eb5', 1, 2, 88], ['G5', 1, 4, 90],
          ['Ab5', 2, 5, 92], ['Eb5', 2, 2, 84],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      verse1: {
        label: 'Część A (Synkopy)',
        style: 'stride',
        chords: [
          ['Ab', 4],
          ['Eb7', 4],
          ['Ab', 4],
          ['Eb7', 4],
          ['Ab', 2], ['Ab7', 2],
          ['Db', 2], ['Fm', 2],
          ['Ab', 2], ['Eb7', 2],
          ['Ab', 4],
        ],
        right: [
          ['Eb4', 0.5, 1, 84], ['Ab4', 0.5, 2, 86], ['C5', 0.5, 4, 90], ['Eb5', 0.5, 5, 92], ['C5', 1, 4, 88], ['Ab4', 1, 2, 84],
          ['Eb4', 0.5, 1, 84], ['G4', 0.5, 2, 86], ['Db5', 0.5, 4, 90], ['Eb5', 0.5, 5, 92], ['Db5', 1, 4, 88], ['G4', 1, 2, 84],
          ['Eb4', 0.5, 1, 84], ['Ab4', 0.5, 2, 86], ['C5', 0.5, 4, 90], ['Eb5', 1, 5, 94], ['C5', 0.5, 4, 88], ['Ab4', 1, 2, 86],
          ['G4', 0.5, 1, 84], ['Bb4', 0.5, 2, 86], ['Eb5', 1, 5, 92], ['Db5', 1, 4, 88], ['Bb4', 1, 2, 84],
          ['C5', 0.5, 2, 88], ['Eb5', 1, 4, 92], ['C5', 0.5, 2, 86], ['Gb5', 1, 5, 94], ['Eb5', 1, 4, 90],
          ['F5', 0.5, 4, 92], ['Db5', 1, 2, 88], ['Ab4', 0.5, 1, 84], ['C5', 1, 3, 88], ['Ab4', 1, 1, 84],
          ['Eb5', 0.5, 4, 92], ['C5', 0.5, 2, 88], ['Ab4', 1, 1, 86], ['Bb4', 0.5, 2, 88], ['G4', 0.5, 1, 84], ['Eb5', 1, 5, 92],
          ['Ab4', 4, 2, 90],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      chorus1: {
        label: 'Część B (Refren ragtime)',
        style: 'stride',
        chords: [
          ['Eb7', 4],
          ['Ab', 4],
          ['Eb7', 4],
          ['Ab', 4],
          ['Db', 4],
          ['Ab', 4],
          ['Bb7', 2], ['Eb7', 2],
          ['Ab', 4],
        ],
        right: [
          ['G5', 0.5, 5, 92], ['Eb5', 0.5, 3, 88], ['Db5', 1, 2, 86], ['Bb4', 0.5, 1, 84], ['Db5', 1, 2, 88], ['Eb5', 0.5, 3, 90],
          ['E5', 0.5, 3, 90], ['F5', 0.5, 4, 92], ['Eb5', 1, 3, 90], ['C5', 1, 1, 86], ['Ab4', 1, 1, 84],
          ['G5', 0.5, 5, 92], ['Eb5', 0.5, 3, 88], ['Db5', 1, 2, 86], ['Bb4', 0.5, 1, 84], ['Eb5', 1, 3, 90], ['G5', 0.5, 5, 94],
          ['Ab5', 1, 5, 96], ['Eb5', 1, 3, 90], ['C5', 2, 1, 88],
          ['F5', 0.5, 4, 92], ['Db5', 1, 2, 88], ['Ab4', 0.5, 1, 84], ['Db5', 0.5, 2, 88], ['F5', 1, 4, 94], ['Ab5', 0.5, 5, 96],
          ['Eb5', 0.5, 3, 92], ['C5', 1, 1, 88], ['Ab4', 0.5, 1, 84], ['C5', 1, 2, 88], ['Eb5', 1, 4, 92],
          ['F5', 0.5, 4, 92], ['D5', 0.5, 2, 88], ['Bb4', 1, 1, 86], ['Eb5', 0.5, 3, 90], ['G5', 0.5, 5, 94], ['Eb5', 1, 3, 90],
          ['Ab5', 2, 5, 96], ['Ab4', 2, 1, 88],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      verse2: {
        label: 'Wariacja stride',
        style: 'stride',
        chords: [
          ['Ab', 4],
          ['Eb7', 4],
          ['Cm', 4],
          ['Fm', 4],
          ['Db', 4],
          ['Ab', 4],
          ['Eb7', 4],
          ['Ab', 4],
        ],
        right: [
          ['Ab4', 0.5, 1, 88], ['C5', 0.5, 2, 90], ['Eb5', 1, 4, 94], ['Ab5', 0.5, 5, 96], ['Eb5', 1, 4, 92], ['C5', 0.5, 2, 88],
          ['G4', 0.5, 1, 86], ['Bb4', 0.5, 2, 88], ['Db5', 1, 4, 92], ['G5', 0.5, 5, 96], ['Eb5', 1, 3, 92], ['Db5', 0.5, 2, 88],
          ['C5', 0.5, 1, 88], ['Eb5', 0.5, 2, 90], ['G5', 1, 4, 94], ['C6', 0.5, 5, 98], ['G5', 1, 4, 94], ['Eb5', 0.5, 2, 90],
          ['F5', 0.5, 3, 92], ['Ab5', 0.5, 5, 96], ['C5', 1, 1, 88], ['F5', 0.5, 3, 92], ['Eb5', 1, 2, 90], ['C5', 0.5, 1, 86],
          ['Db5', 0.5, 1, 88], ['F5', 0.5, 3, 92], ['Ab5', 1, 5, 96], ['F5', 0.5, 3, 92], ['Db5', 1, 1, 88], ['F5', 0.5, 3, 92],
          ['Eb5', 0.5, 2, 90], ['Ab5', 1, 5, 96], ['Eb5', 0.5, 2, 90], ['C5', 1, 1, 88], ['Eb5', 1, 3, 92],
          ['Db5', 0.5, 2, 90], ['G5', 0.5, 5, 96], ['F5', 0.5, 4, 92], ['Eb5', 0.5, 3, 90], ['Db5', 1, 2, 88], ['Bb4', 1, 1, 86],
          ['Ab4', 2, 1, 90], ['Eb5', 2, 4, 94],
        ],
      },
      // 8 bars of 4/4 = 32 beats (Trio in Db major!)
      bridge: {
        label: 'Trio (Des-dur)',
        style: 'stride',
        chords: [
          ['Db', 4],
          ['Ab7', 4],
          ['Db', 4],
          ['Gb', 4],
          ['Db', 4],
          ['Bbm', 4],
          ['Eb7', 2], ['Ab7', 2],
          ['Db', 4],
        ],
        right: [
          ['F5', 0.5, 3, 92], ['Ab5', 1, 5, 96], ['F5', 0.5, 3, 92], ['Db5', 1, 1, 88], ['F5', 1, 3, 92],
          ['Eb5', 0.5, 2, 90], ['Gb5', 1, 4, 94], ['Eb5', 0.5, 2, 90], ['C5', 1, 1, 86], ['Eb5', 1, 2, 90],
          ['F5', 0.5, 3, 92], ['Ab5', 0.5, 5, 96], ['Db6', 1, 5, 100], ['Ab5', 1, 4, 94], ['F5', 1, 2, 90],
          ['Gb5', 0.5, 3, 94], ['Bb5', 1, 5, 98], ['Gb5', 0.5, 3, 94], ['Db5', 1, 1, 90], ['Gb5', 1, 3, 94],
          ['F5', 0.5, 3, 92], ['Db5', 0.5, 1, 88], ['Ab5', 1, 5, 98], ['F5', 1, 3, 92], ['Db5', 1, 1, 88],
          ['F5', 0.5, 3, 92], ['Bb5', 1, 5, 98], ['F5', 0.5, 3, 92], ['Db5', 1, 1, 88], ['Bb4', 1, 1, 86],
          ['C5', 0.5, 1, 88], ['Eb5', 0.5, 2, 90], ['G5', 1, 4, 94], ['Ab5', 1, 5, 98], ['Gb5', 1, 4, 94],
          ['F5', 2, 3, 96], ['Db5', 2, 1, 92],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      solo: {
        label: 'Solo ragtime',
        style: 'stride',
        chords: [
          ['Ab', 4],
          ['Eb7', 4],
          ['Ab', 4],
          ['Db', 4],
          ['Fm', 4],
          ['Bb7', 4],
          ['Eb7', 4],
          ['Ab', 4],
        ],
        right: [
          ['C5', 0.5, 1, 92], ['Eb5', 0.5, 2, 94], ['Ab5', 0.5, 4, 98], ['C6', 0.5, 5, 102], ['Ab5', 0.5, 4, 98], ['F5', 0.5, 3, 94], ['Eb5', 0.5, 2, 92], ['C5', 0.5, 1, 88],
          ['Db5', 0.5, 1, 92], ['Eb5', 0.5, 2, 94], ['G5', 0.5, 4, 98], ['Bb5', 0.5, 5, 102], ['G5', 0.5, 4, 98], ['Eb5', 0.5, 2, 94], ['Db5', 1, 1, 90],
          ['C5', 0.5, 1, 92], ['Eb5', 0.5, 2, 96], ['G5', 0.5, 4, 98], ['Ab5', 1, 5, 102], ['Eb5', 0.5, 2, 94], ['C5', 1, 1, 90],
          ['Db5', 0.5, 1, 92], ['F5', 0.5, 3, 96], ['Ab5', 0.5, 4, 100], ['Db6', 0.5, 5, 104], ['C6', 0.5, 4, 100], ['Ab5', 0.5, 3, 96], ['F5', 1, 2, 92],
          ['Ab5', 0.5, 4, 100], ['G5', 0.5, 3, 96], ['F5', 0.5, 2, 94], ['C5', 0.5, 1, 90], ['F5', 0.5, 2, 94], ['Ab5', 0.5, 4, 100], ['C6', 1, 5, 104],
          ['Bb5', 0.5, 5, 102], ['Ab5', 0.5, 4, 98], ['F5', 0.5, 3, 94], ['D5', 0.5, 1, 90], ['F5', 0.5, 3, 94], ['Bb5', 0.5, 5, 102], ['Ab5', 1, 4, 98],
          ['G5', 0.5, 3, 98], ['Eb5', 0.5, 2, 94], ['Db5', 0.5, 1, 92], ['Eb5', 0.5, 2, 94], ['G5', 0.5, 4, 98], ['Bb5', 0.5, 5, 102], ['G5', 1, 4, 98],
          ['Ab5', 2, 5, 104], ['Eb5', 2, 2, 96],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      chorusFinal: {
        label: 'Wielki finał (oktawy)',
        style: 'stride',
        chords: [
          ['Ab', 4],
          ['Eb7', 4],
          ['Ab', 4],
          ['Db', 4],
          ['Ab', 4],
          ['Bb7', 2], ['Eb7', 2],
          ['Ab', 2], ['Eb7', 2],
          ['Ab', 4],
        ],
        right: [
          ['Eb5', 0.5, 1, 96], ['Ab5', 0.5, 2, 98], ['C6', 0.5, 4, 102], ['Eb6', 0.5, 5, 106], ['C6', 1, 4, 102], ['Ab5', 1, 2, 96],
          ['Eb5', 0.5, 1, 96], ['G5', 0.5, 2, 98], ['Db6', 0.5, 4, 102], ['Eb6', 0.5, 5, 106], ['Db6', 1, 4, 102], ['G5', 1, 2, 96],
          ['Ab5', 0.5, 2, 98], ['C6', 1, 4, 104], ['Ab5', 0.5, 2, 98], ['Eb5', 1, 1, 94], ['Ab5', 1, 3, 100],
          ['F5', 0.5, 1, 96], ['Ab5', 0.5, 2, 100], ['Db6', 1, 5, 106], ['Ab5', 1, 3, 100], ['F5', 1, 2, 96],
          ['Eb5', 0.5, 1, 96], ['Ab5', 1, 3, 102], ['C6', 0.5, 5, 106], ['Ab5', 1, 3, 100], ['Eb5', 1, 1, 96],
          ['F5', 0.5, 2, 98], ['Bb5', 1, 5, 104], ['G5', 0.5, 3, 100], ['Eb5', 1, 2, 96], ['G5', 1, 4, 102],
          ['Ab5', 0.5, 3, 102], ['C6', 0.5, 5, 106], ['Ab5', 1, 3, 100], ['G5', 1, 2, 98], ['Eb5', 1, 1, 96],
          ['Ab5', 4, 5, 108],
        ],
      },
      // 4 bars of 4/4 = 16 beats
      outro: {
        label: 'Koda saloonowa',
        style: 'stride',
        chords: [
          ['Db', 4],
          ['Ab', 4],
          ['Eb7', 4],
          ['Ab', 4],
        ],
        right: [
          ['F5', 0.5, 3, 90], ['Ab5', 1, 5, 94], ['F5', 0.5, 3, 90], ['Db5', 2, 1, 88],
          ['Eb5', 0.5, 2, 90], ['Ab5', 1, 5, 94], ['Eb5', 0.5, 2, 90], ['C5', 2, 1, 88],
          ['Db5', 0.5, 2, 90], ['G5', 1, 5, 94], ['F5', 0.5, 4, 90], ['Eb5', 1, 3, 88], ['G5', 1, 5, 92],
          ['Ab5', 4, 5, 96],
        ],
      },
    },
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 7. Franz Schubert — Ave Maria D. 839 (Bb-dur, 4/4)
  // ───────────────────────────────────────────────────────────────────────────
  'schubert-ave-maria': {
    defaultTier: 2,
    style: 'arpeggio',
    tierBpms: { 1: 54, 2: 60, 3: 64, 4: 66, 5: 70 },
    tierDescriptions: {
      1: 'Spokojny, uroczysty temat „Ave Maria” Schuberta w Bb-dur z pojedynczym basem.',
      2: 'Pełna śpiewna linia melodyczna z płynnymi arpeggiami fortepianowymi w lewej ręce.',
      3: 'Rozszerzona aranżacja ze wstępem harfowym, drugą zwrotką, kodą i ciepłymi dwudźwiękami.',
      4: 'Pełna pieśń koncertowa z poruszającym mostkiem w g-moll i wzniosłym finałem.',
      5: 'Wersja koncertowa z bogatym akompaniamentem arpeggiowym, kadencją i oktawami.',
    },
    forms: makeStandardForms(
      {
        t1: 'Ave Maria (fragment)',
        intro: 'Wstęp harfowy',
        intro5: 'Wstęp koncertowy',
        a: 'Zwrotka I (Ave Maria)',
        b: 'Rozwinięcie (Gratia plena)',
        a2: 'Zwrotka II (wariacja)',
        bridge: 'Mostek (g-moll)',
        solo: 'Interludium harfowe',
        final: 'Finał (Ave Maria)',
        final5: 'Wielki finał (oktawy)',
        outro: 'Koda (Amen)',
        outro5: 'Koda koncertowa',
      },
      16
    ),
    parts: {
      // 2 bars of 4/4 = 8 beats
      intro: {
        label: 'Wstęp harfowy',
        style: 'arpeggio',
        chords: [
          ['Bb', 4],
          ['F7', 4],
        ],
        right: [
          ['D4', 0.5, 1, 70], ['F4', 0.5, 2, 72], ['Bb4', 1, 4, 76], ['D5', 1, 5, 78], ['Bb4', 1, 4, 74],
          ['C5', 1, 4, 76], ['A4', 1, 3, 74], ['F4', 2, 1, 72],
        ],
      },
      // 6 bars of 4/4 = 24 beats
      verse1: {
        label: 'Zwrotka I (Ave Maria)',
        style: 'arpeggio',
        chords: [
          ['Bb', 4],
          ['Gm', 2], ['F7', 2],
          ['Bb', 4],
          ['Eb', 2], ['F7', 2],
          ['Bb', 2], ['Gm', 2],
          ['F7', 4],
        ],
        right: [
          ['Bb4', 2.5, 3, 82], ['A4', 0.5, 2, 78], ['Bb4', 1, 3, 82],
          ['D5', 1.5, 5, 86], ['C5', 0.5, 4, 82], ['Bb4', 1, 3, 80], ['A4', 1, 2, 78],
          ['C5', 1.5, 4, 84], ['Bb4', 0.5, 3, 80], ['A4', 0.5, 2, 78], ['G4', 0.5, 1, 76], ['A4', 1, 2, 80],
          ['Bb4', 2, 3, 84], ['G4', 1, 1, 80], ['A4', 1, 2, 82],
          ['D5', 1.5, 5, 88], ['C5', 0.5, 4, 84], ['Bb4', 1, 3, 82], ['G4', 1, 1, 78],
          ['A4', 3, 2, 82], ['F4', 1, 1, 76],
        ],
      },
      // 6 bars of 4/4 = 24 beats
      chorus1: {
        label: 'Rozwinięcie (Gratia plena)',
        style: 'arpeggio',
        chords: [
          ['Bb', 4],
          ['Eb', 4],
          ['Cm', 2], ['F7', 2],
          ['Bb', 2], ['Gm', 2],
          ['Cm', 2], ['F7', 2],
          ['Bb', 4],
        ],
        right: [
          ['Bb4', 1.5, 2, 84], ['C5', 0.5, 3, 86], ['D5', 1, 4, 88], ['F5', 1, 5, 92],
          ['Eb5', 1.5, 4, 90], ['D5', 0.5, 3, 86], ['C5', 1, 2, 84], ['Bb4', 1, 1, 80],
          ['C5', 1.5, 3, 86], ['D5', 0.5, 4, 88], ['Eb5', 1, 5, 90], ['C5', 1, 3, 84],
          ['D5', 2, 4, 88], ['Bb4', 2, 2, 84],
          ['G4', 1, 1, 82], ['A4', 0.5, 2, 84], ['Bb4', 0.5, 3, 86], ['C5', 1, 4, 88], ['A4', 1, 2, 84],
          ['Bb4', 4, 3, 86],
        ],
      },
      // 6 bars of 4/4 = 24 beats
      verse2: {
        label: 'Zwrotka II (wariacja)',
        style: 'ballad',
        chords: [
          ['Bb', 4],
          ['Dm', 2], ['Gm', 2],
          ['Eb', 2], ['Cm', 2],
          ['F7', 4],
          ['Bb/D', 2], ['Eb', 2],
          ['F7', 2], ['Bb', 2],
        ],
        right: [
          ['Bb4', 1.5, 2, 86], ['D5', 0.5, 4, 88], ['F5', 1, 5, 92], ['D5', 1, 4, 88],
          ['F5', 1.5, 5, 92], ['E5', 0.5, 4, 88], ['D5', 1, 3, 86], ['Bb4', 1, 1, 82],
          ['Eb5', 1.5, 4, 90], ['D5', 0.5, 3, 86], ['C5', 1, 2, 84], ['G4', 1, 1, 80],
          ['A4', 1, 2, 84], ['C5', 1, 3, 88], ['F5', 1, 5, 92], ['Eb5', 1, 4, 88],
          ['D5', 1.5, 3, 90], ['F5', 0.5, 5, 94], ['Eb5', 1, 4, 90], ['C5', 1, 2, 86],
          ['C5', 1, 3, 88], ['A4', 1, 2, 84], ['Bb4', 2, 3, 88],
        ],
      },
      // 6 bars of 4/4 = 24 beats
      bridge: {
        label: 'Mostek (g-moll)',
        style: 'arpeggio',
        chords: [
          ['Gm', 4],
          ['D7', 4],
          ['Gm', 4],
          ['Cm', 4],
          ['Eb', 2], ['C7', 2],
          ['F7', 4],
        ],
        right: [
          ['D5', 1.5, 4, 88], ['C5', 0.5, 3, 86], ['Bb4', 1, 2, 84], ['G4', 1, 1, 80],
          ['A4', 1.5, 2, 84], ['C5', 0.5, 3, 86], ['F#5', 1, 5, 92], ['D5', 1, 3, 86],
          ['G5', 1.5, 5, 94], ['F5', 0.5, 4, 90], ['D5', 1, 3, 86], ['Bb4', 1, 1, 82],
          ['Eb5', 1.5, 4, 92], ['D5', 0.5, 3, 88], ['C5', 1, 2, 86], ['G4', 1, 1, 82],
          ['Bb4', 1, 2, 86], ['Eb5', 1, 4, 92], ['E5', 1, 4, 94], ['G5', 1, 5, 96],
          ['F5', 2, 4, 94], ['Eb5', 1, 3, 90], ['C5', 1, 2, 86],
        ],
      },
      // 6 bars of 4/4 = 24 beats
      solo: {
        label: 'Interludium harfowe',
        style: 'arpeggio',
        chords: [
          ['Bb', 4],
          ['Eb', 4],
          ['Gm', 4],
          ['Cm', 4],
          ['Bb/D', 2], ['Eb', 2],
          ['F7', 4],
        ],
        right: [
          ['F4', 0.5, 1, 84], ['Bb4', 0.5, 2, 86], ['D5', 0.5, 3, 90], ['F5', 0.5, 5, 94], ['D5', 0.5, 3, 90], ['Bb4', 0.5, 2, 86], ['D5', 1, 3, 90],
          ['G4', 0.5, 1, 84], ['Bb4', 0.5, 2, 86], ['Eb5', 0.5, 4, 92], ['G5', 0.5, 5, 96], ['Eb5', 0.5, 4, 92], ['Bb4', 0.5, 2, 88], ['Eb5', 1, 4, 92],
          ['G5', 0.5, 5, 96], ['D5', 0.5, 3, 90], ['Bb4', 0.5, 1, 86], ['D5', 0.5, 3, 90], ['G5', 0.5, 5, 96], ['F5', 0.5, 4, 94], ['D5', 1, 3, 90],
          ['Eb5', 0.5, 4, 94], ['C5', 0.5, 2, 88], ['G4', 0.5, 1, 84], ['C5', 0.5, 2, 88], ['Eb5', 0.5, 4, 94], ['G5', 0.5, 5, 98], ['Eb5', 1, 4, 92],
          ['F5', 1, 4, 96], ['D5', 1, 2, 90], ['G5', 1, 5, 98], ['Eb5', 1, 3, 92],
          ['F5', 1, 4, 96], ['Eb5', 1, 3, 92], ['C5', 1, 2, 88], ['A4', 1, 1, 84],
        ],
      },
      // 6 bars of 4/4 = 24 beats
      chorusFinal: {
        label: 'Wielki finał (oktawy)',
        style: 'arpeggio',
        chords: [
          ['Bb', 4],
          ['Eb', 4],
          ['Bb', 2], ['Gm', 2],
          ['Cm', 2], ['F7', 2],
          ['Bb/D', 2], ['F7', 2],
          ['Bb', 4],
        ],
        right: [
          ['Bb5', 2, 5, 100], ['A5', 0.5, 4, 96], ['Bb5', 0.5, 5, 98], ['D5', 1, 1, 92],
          ['G5', 1.5, 4, 100], ['F5', 0.5, 3, 96], ['Eb5', 1, 2, 94], ['C5', 1, 1, 90],
          ['D5', 1.5, 2, 96], ['F5', 0.5, 4, 98], ['Bb5', 1, 5, 104], ['G5', 1, 4, 98],
          ['Eb5', 1.5, 3, 96], ['D5', 0.5, 2, 92], ['C5', 1, 1, 90], ['F5', 1, 4, 96],
          ['D5', 1, 2, 94], ['F5', 1, 4, 98], ['Eb5', 1, 3, 96], ['C5', 1, 2, 92],
          ['Bb4', 4, 2, 98],
        ],
      },
      // 2 bars of 4/4 = 8 beats
      outro: {
        label: 'Koda (Amen)',
        style: 'arpeggio',
        chords: [
          ['Eb', 2], ['F7', 2],
          ['Bb', 4],
        ],
        right: [
          ['G4', 1, 2, 76], ['Bb4', 1, 3, 78], ['C5', 1, 4, 78], ['A4', 1, 2, 74],
          ['Bb4', 4, 3, 78],
        ],
      },
    },
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 8. Johann Sebastian Bach — Inwencja nr 1 C-dur BWV 772 (C-dur, 4/4)
  // ───────────────────────────────────────────────────────────────────────────
  'bach-inwencja-1': {
    defaultTier: 3,
    style: 'alberti',
    tierBpms: { 1: 68, 2: 76, 3: 84, 4: 90, 5: 98 },
    tierDescriptions: {
      1: 'Krystaliczny temat Inwencji nr 1 C-dur Bacha z prostym podparciem harmonicznym.',
      2: 'Dwugłosowy dialog prawej i lewej ręki w oryginalnym kontrapunkcie barokowym.',
      3: 'Rozszerzona inwencja ze wstępem, rozwinięciem w G-dur i a-moll oraz barokową kodą.',
      4: 'Pełna konstrukcja polifoniczna z epizodem w d-moll, inwersją motywu i repryzą.',
      5: 'Wersja koncertowa ze strettem, pełną polifonią i krystaliczną artykulacją Bacha.',
    },
    forms: makeStandardForms(
      {
        t1: 'Temat C-dur (fragment)',
        intro: 'Wstęp barokowy',
        intro5: 'Wstęp koncertowy',
        a: 'Ekspozycja (C-dur)',
        b: 'Dialog w G-dur',
        a2: 'Sekwencja (a-moll)',
        bridge: 'Epizod (d-moll / inwersja)',
        solo: 'Stretto polifoniczne',
        final: 'Repryza C-dur',
        final5: 'Wielka repryza (koncert)',
        outro: 'Kadencja barokowa',
        outro5: 'Kadencja koncertowa',
      },
      16
    ),
    parts: {
      // 2 bars of 4/4 = 8 beats
      intro: {
        label: 'Wstęp barokowy',
        style: 'alberti',
        chords: [
          ['C', 4],
          ['G7', 2], ['C', 2],
        ],
        right: [
          ['C4', 0.5, 1, 78], ['D4', 0.5, 2, 80], ['E4', 0.5, 3, 82], ['F4', 0.5, 4, 84], ['D4', 0.5, 2, 80], ['E4', 0.5, 3, 82], ['C4', 1, 1, 80],
          ['G4', 0.5, 5, 84], ['F4', 0.5, 4, 82], ['D4', 0.5, 2, 80], ['B3', 0.5, 1, 78], ['C4', 2, 2, 82],
        ],
      },
      // 6 bars of 4/4 = 24 beats (authentic BWV 772 exposition contour)
      verse1: {
        label: 'Ekspozycja (C-dur)',
        style: 'alberti',
        chords: [
          ['C', 4],
          ['G', 4],
          ['C', 2], ['G', 2],
          ['C', 2], ['D7', 2],
          ['G', 4],
          ['C', 4],
        ],
        right: [
          [null, 0.5], ['C4', 0.5, 1, 80], ['D4', 0.5, 2, 82], ['E4', 0.5, 3, 84], ['F4', 0.5, 4, 86], ['D4', 0.5, 2, 82], ['E4', 0.5, 3, 84], ['C4', 0.5, 1, 82],
          ['G4', 1, 4, 86], ['C5', 1, 5, 90], ['B4', 0.5, 4, 86], ['A4', 0.5, 3, 84], ['G4', 0.5, 2, 82], ['B4', 0.5, 4, 86],
          ['C5', 0.5, 5, 88], ['G4', 0.5, 2, 84], ['E4', 0.5, 1, 82], ['G4', 0.5, 2, 84], ['D5', 0.5, 5, 90], ['B4', 0.5, 3, 86], ['G4', 0.5, 1, 82], ['B4', 0.5, 3, 86],
          ['E5', 0.5, 5, 90], ['C5', 0.5, 3, 86], ['G4', 0.5, 1, 82], ['C5', 0.5, 3, 86], ['D5', 0.5, 4, 88], ['A4', 0.5, 2, 84], ['F#4', 0.5, 1, 82], ['A4', 0.5, 2, 84],
          ['B4', 0.5, 3, 86], ['G4', 0.5, 1, 82], ['A4', 0.5, 2, 84], ['B4', 0.5, 3, 86], ['C5', 0.5, 4, 88], ['A4', 0.5, 2, 84], ['B4', 0.5, 3, 86], ['G4', 0.5, 1, 82],
          ['C5', 1, 4, 88], ['G4', 1, 2, 84], ['E4', 2, 1, 82],
        ],
      },
      // 6 bars of 4/4 = 24 beats (authentic imitative two-voice counterpoint!)
      chorus1: {
        label: 'Dialog w G-dur',
        preserveLeft: true,
        style: 'alberti',
        chords: [
          ['G', 4],
          ['D7', 4],
          ['G', 4],
          ['C', 2], ['Am', 2],
          ['D7', 4],
          ['G', 4],
        ],
        right: [
          ['D5', 1, 4, 86], ['B4', 1, 2, 84], ['G4', 0.5, 1, 82], ['A4', 0.5, 2, 84], ['B4', 0.5, 3, 86], ['C5', 0.5, 4, 88],
          ['D5', 0.5, 5, 90], ['B4', 0.5, 3, 86], ['C5', 0.5, 4, 88], ['A4', 0.5, 2, 84], ['D5', 1, 5, 90], ['F#4', 1, 1, 82],
          ['G4', 0.5, 1, 84], ['B4', 0.5, 2, 86], ['D5', 0.5, 4, 88], ['G5', 0.5, 5, 92], ['F#5', 0.5, 4, 90], ['E5', 0.5, 3, 88], ['D5', 0.5, 2, 86], ['C5', 0.5, 1, 84],
          ['E5', 1, 4, 90], ['C5', 1, 2, 86], ['A4', 0.5, 1, 84], ['B4', 0.5, 2, 86], ['C5', 0.5, 3, 88], ['D5', 0.5, 4, 90],
          ['C5', 0.5, 3, 88], ['B4', 0.5, 2, 86], ['A4', 0.5, 1, 84], ['G4', 0.5, 2, 84], ['F#4', 0.5, 1, 82], ['A4', 0.5, 2, 86], ['D5', 1, 5, 90],
          ['B4', 2, 3, 88], ['G4', 2, 1, 86],
        ],
        left: [
          ['G3', 0.5, 5, 76], ['A3', 0.5, 4, 78], ['B3', 0.5, 3, 80], ['C4', 0.5, 2, 82], ['A3', 0.5, 4, 78], ['B3', 0.5, 3, 80], ['G3', 1, 5, 78],
          ['F#3', 1, 4, 78], ['D3', 1, 5, 76], ['F#3', 0.5, 4, 78], ['G3', 0.5, 3, 80], ['A3', 0.5, 2, 82], ['F#3', 0.5, 4, 78],
          ['G3', 1, 3, 80], ['B3', 1, 1, 82], ['G3', 1, 3, 78], ['D3', 1, 5, 76],
          ['C3', 0.5, 5, 78], ['D3', 0.5, 4, 80], ['E3', 0.5, 3, 82], ['F3', 0.5, 2, 82], ['A3', 1, 1, 80], ['E3', 1, 3, 78],
          ['D3', 1, 4, 78], ['F#3', 1, 2, 80], ['A3', 1, 1, 82], ['D3', 1, 5, 78],
          ['G2', 2, 5, 80], ['G3', 2, 1, 78],
        ],
      },
      // 6 bars of 4/4 = 24 beats
      verse2: {
        label: 'Sekwencja (a-moll)',
        style: 'alberti',
        chords: [
          ['Am', 4],
          ['E7', 4],
          ['Am', 2], ['Dm', 2],
          ['G7', 2], ['C', 2],
          ['F', 2], ['E7', 2],
          ['Am', 4],
        ],
        right: [
          ['A4', 0.5, 1, 86], ['B4', 0.5, 2, 88], ['C5', 0.5, 3, 90], ['D5', 0.5, 4, 92], ['B4', 0.5, 2, 88], ['C5', 0.5, 3, 90], ['A4', 1, 1, 86],
          ['G#4', 0.5, 2, 86], ['A4', 0.5, 3, 88], ['B4', 0.5, 4, 90], ['E5', 0.5, 5, 94], ['D5', 0.5, 4, 90], ['C5', 0.5, 3, 88], ['B4', 1, 2, 86],
          ['C5', 0.5, 3, 90], ['A4', 0.5, 1, 86], ['E5', 1, 5, 94], ['F5', 0.5, 5, 94], ['D5', 0.5, 3, 90], ['A4', 1, 1, 86],
          ['B4', 0.5, 2, 88], ['D5', 0.5, 4, 92], ['F5', 1, 5, 94], ['E5', 0.5, 4, 92], ['C5', 0.5, 2, 88], ['G4', 1, 1, 84],
          ['A4', 0.5, 1, 86], ['C5', 0.5, 3, 90], ['F5', 1, 5, 94], ['E5', 0.5, 4, 92], ['D5', 0.5, 3, 88], ['B4', 0.5, 2, 86], ['G#4', 0.5, 1, 84],
          ['A4', 2, 2, 90], ['E5', 2, 5, 88],
        ],
      },
      // 6 bars of 4/4 = 24 beats (motif inversion in Dm!)
      bridge: {
        label: 'Epizod (d-moll / inwersja)',
        style: 'alberti',
        chords: [
          ['Dm', 4],
          ['A7', 4],
          ['Dm', 4],
          ['F', 4],
          ['Dm', 2], ['G7', 2],
          ['C', 4],
        ],
        right: [
          ['A5', 0.5, 5, 92], ['G5', 0.5, 4, 90], ['F5', 0.5, 3, 88], ['E5', 0.5, 2, 86], ['G5', 0.5, 4, 90], ['F5', 0.5, 3, 88], ['D5', 1, 1, 86],
          ['E5', 0.5, 3, 88], ['C#5', 0.5, 2, 86], ['A4', 0.5, 1, 84], ['E5', 0.5, 3, 88], ['G5', 1, 5, 94], ['E5', 1, 3, 88],
          ['F5', 0.5, 4, 92], ['E5', 0.5, 3, 90], ['D5', 0.5, 2, 88], ['C5', 0.5, 1, 86], ['D5', 1, 2, 88], ['A4', 1, 1, 84],
          ['C5', 0.5, 1, 86], ['D5', 0.5, 2, 88], ['E5', 0.5, 3, 90], ['F5', 0.5, 4, 94], ['D5', 0.5, 2, 88], ['E5', 0.5, 3, 90], ['C5', 1, 1, 86],
          ['D5', 0.5, 2, 88], ['F5', 0.5, 4, 92], ['A5', 1, 5, 96], ['G5', 0.5, 4, 94], ['F5', 0.5, 3, 90], ['D5', 0.5, 2, 88], ['B4', 0.5, 1, 86],
          ['C5', 2, 2, 92], ['G5', 2, 5, 90],
        ],
      },
      // 6 bars of 4/4 = 24 beats
      solo: {
        label: 'Stretto polifoniczne',
        style: 'alberti',
        chords: [
          ['C', 4],
          ['F', 4],
          ['G7', 4],
          ['Am', 4],
          ['Dm', 2], ['G7', 2],
          ['C', 4],
        ],
        right: [
          ['C5', 0.5, 1, 92], ['D5', 0.5, 2, 94], ['E5', 0.5, 3, 96], ['F5', 0.5, 4, 98], ['D5', 0.5, 2, 94], ['E5', 0.5, 3, 96], ['C5', 0.5, 1, 92], ['G5', 0.5, 5, 100],
          ['A5', 0.5, 5, 102], ['G5', 0.5, 4, 98], ['F5', 0.5, 3, 96], ['E5', 0.5, 2, 94], ['F5', 0.5, 3, 96], ['D5', 0.5, 1, 92], ['C5', 0.5, 1, 90], ['A5', 0.5, 5, 100],
          ['B5', 0.5, 5, 102], ['A5', 0.5, 4, 98], ['G5', 0.5, 3, 96], ['F5', 0.5, 2, 94], ['E5', 0.5, 1, 92], ['D5', 0.5, 2, 94], ['G5', 1, 5, 100],
          ['A5', 0.5, 5, 102], ['E5', 0.5, 2, 94], ['C5', 0.5, 1, 90], ['E5', 0.5, 2, 94], ['A5', 0.5, 5, 100], ['G5', 0.5, 4, 98], ['F5', 0.5, 3, 96], ['E5', 0.5, 2, 94],
          ['F5', 0.5, 3, 96], ['D5', 0.5, 2, 92], ['A4', 0.5, 1, 88], ['D5', 0.5, 2, 92], ['G5', 0.5, 4, 98], ['F5', 0.5, 3, 96], ['D5', 0.5, 2, 92], ['B4', 0.5, 1, 90],
          ['C5', 1, 2, 96], ['E5', 1, 3, 98], ['G5', 2, 5, 102],
        ],
      },
      // 6 bars of 4/4 = 24 beats
      chorusFinal: {
        label: 'Wielka repryza (koncert)',
        style: 'alberti',
        chords: [
          ['C', 4],
          ['F', 4],
          ['Dm', 2], ['G7', 2],
          ['C', 2], ['Am', 2],
          ['Dm', 2], ['G7', 2],
          ['C', 4],
        ],
        right: [
          ['C5', 0.5, 1, 96], ['D5', 0.5, 2, 98], ['E5', 0.5, 3, 100], ['F5', 0.5, 4, 102], ['D5', 0.5, 2, 98], ['E5', 0.5, 3, 100], ['C5', 1, 1, 96],
          ['A5', 0.5, 5, 104], ['G5', 0.5, 4, 100], ['F5', 0.5, 3, 98], ['E5', 0.5, 2, 96], ['F5', 1, 3, 98], ['C5', 1, 1, 94],
          ['D5', 0.5, 2, 96], ['E5', 0.5, 3, 98], ['F5', 0.5, 4, 100], ['D5', 0.5, 2, 96], ['G5', 0.5, 5, 102], ['F5', 0.5, 4, 100], ['D5', 1, 2, 96],
          ['E5', 0.5, 3, 100], ['G5', 0.5, 5, 104], ['C6', 1, 5, 106], ['A5', 1, 4, 102], ['E5', 1, 2, 96],
          ['F5', 0.5, 3, 100], ['D5', 0.5, 2, 96], ['B4', 0.5, 1, 94], ['D5', 0.5, 2, 96], ['G5', 1, 5, 104], ['B4', 1, 1, 94],
          ['C5', 4, 2, 104],
        ],
      },
      // 2 bars of 4/4 = 8 beats
      outro: {
        label: 'Kadencja barokowa',
        style: 'alberti',
        chords: [
          ['F', 2], ['G7', 2],
          ['C', 4],
        ],
        right: [
          ['A4', 0.5, 2, 86], ['C5', 0.5, 4, 90], ['F5', 1, 5, 92], ['D5', 0.5, 3, 88], ['B4', 0.5, 2, 86], ['G4', 1, 1, 84],
          ['C5', 4, 3, 92],
        ],
      },
    },
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 9. Ludwig van Beethoven — Sonata Patetyczna: II. Adagio cantabile (Ab-dur, 4/4)
  // ───────────────────────────────────────────────────────────────────────────
  'beethoven-patetyczna-adagio': {
    defaultTier: 2,
    style: 'ballad',
    tierBpms: { 1: 50, 2: 56, 3: 60, 4: 64, 5: 68 },
    tierDescriptions: {
      1: 'Śpiewny temat główny Adagio z Sonaty Patetycznej Beethovena w ciepłej tonacji As-dur.',
      2: 'Pełny temat cantabile z łagodnym, falującym akompaniamentem w lewej ręce.',
      3: 'Rozszerzony układ ze wstępem, drugą frazą oktawę wyżej, kodą i ciepłymi dwudźwiękami.',
      4: 'Pełne rondo Adagio z poruszającym epizodem w f-moll i powrotem tematu głównego.',
      5: 'Wersja koncertowa z ekspresyjnym interludium, bogatymi trójdźwiękami i oktawami.',
    },
    forms: makeStandardForms(
      {
        t1: 'Adagio cantabile (fragment)',
        intro: 'Wstęp (Cantabile)',
        intro5: 'Wstęp koncertowy',
        a: 'Temat główny A (As-dur)',
        b: 'Rozwinięcie A2 (oktawa wyżej)',
        a2: 'Wariacja liryczna',
        bridge: 'Epizod (f-moll)',
        solo: 'Interludium ekspresyjne',
        final: 'Powrót tematu A',
        final5: 'Wielki powrót (oktawy)',
        outro: 'Koda (Dolce)',
        outro5: 'Koda koncertowa',
      },
      16
    ),
    parts: {
      // 2 bars of 4/4 = 8 beats
      intro: {
        label: 'Wstęp (Cantabile)',
        style: 'ballad',
        chords: [
          ['Ab', 4],
          ['Eb7', 4],
        ],
        right: [
          ['Eb4', 1, 1, 70], ['Ab4', 1, 3, 74], ['C5', 2, 5, 78],
          ['Bb4', 1.5, 4, 76], ['Ab4', 0.5, 3, 72], ['G4', 2, 2, 72],
        ],
      },
      // 6 bars of 4/4 = 24 beats (iconic Pathetique II melody)
      verse1: {
        label: 'Temat główny A (As-dur)',
        style: 'ballad',
        chords: [
          ['Ab', 2], ['Eb7', 2],
          ['Ab', 2], ['Db', 2],
          ['Ab', 2], ['Eb7', 2],
          ['Fm', 2], ['Bbm', 2],
          ['Ab', 2], ['Eb7', 2],
          ['Ab', 4],
        ],
        right: [
          ['C5', 2, 3, 82], ['Bb4', 2, 2, 80],
          ['Eb5', 1.5, 5, 86], ['Db5', 0.5, 4, 82], ['C5', 1, 3, 80], ['F5', 1, 5, 88],
          ['G5', 1, 5, 88], ['Eb5', 1, 3, 84], ['Db5', 1.5, 2, 82], ['C5', 0.5, 1, 80],
          ['C5', 1, 2, 82], ['Ab4', 1, 1, 78], ['F5', 1.5, 5, 88], ['Db5', 0.5, 3, 84],
          ['C5', 1, 3, 84], ['Eb5', 1, 5, 86], ['Bb4', 1, 2, 82], ['G4', 1, 1, 78],
          ['Ab4', 4, 2, 82],
        ],
      },
      // 6 bars of 4/4 = 24 beats
      chorus1: {
        label: 'Rozwinięcie A2 (oktawa wyżej)',
        style: 'ballad',
        chords: [
          ['Ab', 2], ['Eb7', 2],
          ['Ab', 2], ['Db', 2],
          ['Eb', 2], ['Cm', 2],
          ['Fm', 2], ['Bbm', 2],
          ['Ab', 2], ['Eb7', 2],
          ['Ab', 4],
        ],
        right: [
          ['C5', 1.5, 2, 84], ['Eb5', 0.5, 4, 88], ['Db5', 1, 3, 86], ['Bb4', 1, 1, 82],
          ['Eb5', 1.5, 3, 88], ['Ab5', 0.5, 5, 92], ['F5', 1, 4, 88], ['Db5', 1, 2, 84],
          ['G5', 1.5, 5, 92], ['F5', 0.5, 4, 88], ['Eb5', 1, 3, 86], ['C5', 1, 1, 82],
          ['Ab5', 1.5, 5, 94], ['G5', 0.5, 4, 90], ['F5', 1, 3, 88], ['Db5', 1, 2, 84],
          ['C5', 1, 2, 86], ['Eb5', 1, 4, 90], ['Db5', 1, 3, 86], ['Bb4', 1, 1, 82],
          ['Ab4', 4, 2, 86],
        ],
      },
      // 6 bars of 4/4 = 24 beats
      verse2: {
        label: 'Wariacja liryczna',
        style: 'arpeggio',
        chords: [
          ['Ab', 4],
          ['Db', 4],
          ['Eb7', 4],
          ['Fm', 4],
          ['Bbm', 2], ['Eb7', 2],
          ['Ab', 4],
        ],
        right: [
          ['C5', 1, 2, 86], ['Eb5', 1, 4, 90], ['Ab5', 1.5, 5, 94], ['G5', 0.5, 4, 90],
          ['F5', 1.5, 4, 92], ['Eb5', 0.5, 3, 88], ['Db5', 1, 2, 86], ['F5', 1, 4, 90],
          ['Eb5', 1, 3, 90], ['G5', 1, 5, 94], ['F5', 1, 4, 90], ['Db5', 1, 2, 86],
          ['C5', 1.5, 2, 88], ['Eb5', 0.5, 4, 90], ['Ab5', 1, 5, 94], ['F5', 1, 3, 88],
          ['Db5', 1, 2, 88], ['F5', 1, 4, 92], ['Eb5', 1, 3, 90], ['G4', 1, 1, 84],
          ['Ab4', 2, 2, 88], ['C5', 2, 3, 86],
        ],
      },
      // 6 bars of 4/4 = 24 beats (F minor dramatic episode)
      bridge: {
        label: 'Epizod (f-moll)',
        style: 'ballad',
        chords: [
          ['Fm', 4],
          ['C7', 4],
          ['Fm', 4],
          ['Bbm', 4],
          ['Eb7', 4],
          ['Ab', 2], ['Eb7', 2],
        ],
        right: [
          ['C5', 1.5, 3, 88], ['Ab4', 0.5, 1, 84], ['F5', 1, 5, 92], ['Eb5', 1, 4, 88],
          ['E5', 1.5, 4, 92], ['G5', 0.5, 5, 96], ['E5', 1, 4, 90], ['C5', 1, 2, 86],
          ['F5', 1.5, 4, 94], ['Ab5', 0.5, 5, 98], ['G5', 1, 4, 92], ['F5', 1, 3, 88],
          ['Db5', 1.5, 2, 90], ['F5', 0.5, 4, 94], ['Bb5', 1, 5, 98], ['F5', 1, 3, 90],
          ['G5', 1.5, 5, 96], ['F5', 0.5, 4, 92], ['Eb5', 1, 3, 88], ['Db5', 1, 2, 86],
          ['C5', 2, 2, 90], ['Bb4', 2, 1, 86],
        ],
      },
      // 6 bars of 4/4 = 24 beats
      solo: {
        label: 'Interludium ekspresyjne',
        style: 'arpeggio',
        chords: [
          ['Ab', 4],
          ['Fm', 4],
          ['Db', 4],
          ['Bbm', 4],
          ['Eb7', 4],
          ['Ab', 4],
        ],
        right: [
          ['Eb5', 0.5, 2, 88], ['Ab5', 0.5, 4, 92], ['C6', 1, 5, 98], ['Bb5', 0.5, 4, 94], ['Ab5', 0.5, 3, 92], ['Eb5', 1, 2, 88],
          ['F5', 0.5, 2, 90], ['Ab5', 0.5, 4, 94], ['C6', 1, 5, 100], ['Ab5', 0.5, 4, 94], ['F5', 0.5, 2, 90], ['C5', 1, 1, 86],
          ['Db5', 0.5, 1, 88], ['F5', 0.5, 3, 92], ['Ab5', 0.5, 4, 96], ['Db6', 0.5, 5, 102], ['C6', 0.5, 4, 98], ['Bb5', 0.5, 3, 94], ['Ab5', 1, 2, 92],
          ['Bb5', 0.5, 5, 98], ['Ab5', 0.5, 4, 94], ['F5', 0.5, 3, 92], ['Db5', 0.5, 1, 88], ['F5', 1, 3, 92], ['Bb5', 1, 5, 98],
          ['G5', 0.5, 4, 96], ['Eb5', 0.5, 2, 92], ['Db5', 0.5, 1, 88], ['Eb5', 0.5, 2, 92], ['G5', 1, 4, 96], ['Bb5', 1, 5, 100],
          ['Ab5', 2, 4, 98], ['Eb5', 2, 2, 92],
        ],
      },
      // 6 bars of 4/4 = 24 beats
      chorusFinal: {
        label: 'Wielki powrót (oktawy)',
        style: 'ballad',
        chords: [
          ['Ab', 2], ['Eb7', 2],
          ['Ab', 2], ['Db', 2],
          ['Ab', 2], ['Eb7', 2],
          ['Fm', 2], ['Bbm', 2],
          ['Ab', 2], ['Eb7', 2],
          ['Ab', 4],
        ],
        right: [
          ['C6', 2, 5, 100], ['Bb5', 2, 4, 96],
          ['Eb5', 1.5, 2, 96], ['Ab5', 0.5, 4, 100], ['C6', 1, 5, 104], ['Ab5', 1, 4, 98],
          ['G5', 1, 3, 98], ['Eb5', 1, 2, 94], ['Db5', 1.5, 2, 94], ['C5', 0.5, 1, 90],
          ['C5', 1, 1, 92], ['Ab5', 1, 4, 100], ['F5', 1.5, 3, 98], ['Db5', 0.5, 2, 94],
          ['C5', 1, 2, 94], ['Eb5', 1, 4, 98], ['Db5', 1, 3, 96], ['Bb4', 1, 1, 92],
          ['Ab4', 4, 2, 98],
        ],
      },
      // 2 bars of 4/4 = 8 beats
      outro: {
        label: 'Koda (Dolce)',
        style: 'ballad',
        chords: [
          ['Db', 2], ['Eb7', 2],
          ['Ab', 4],
        ],
        right: [
          ['F4', 1, 2, 76], ['Ab4', 1, 4, 78], ['G4', 1, 3, 76], ['Eb4', 1, 1, 74],
          ['Ab4', 4, 3, 78],
        ],
      },
    },
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 10. Tradycyjna polska — Krakowiaczek jeden (C-dur, 4/4)
  // ───────────────────────────────────────────────────────────────────────────
  'krakowiaczek-jeden': {
    defaultTier: 1,
    style: 'pop',
    tierBpms: { 1: 96, 2: 108, 3: 116, 4: 122, 5: 130 },
    tierDescriptions: {
      1: 'Skoczna, radosna melodia „Krakowiaczek jeden” w C-dur na białych klawiszach z prostym basem.',
      2: 'Pełny krakowiak z charakterystyczną synkopą ludową i wesołym akompaniamentem.',
      3: 'Rozszerzona aranżacja ze wstępem ludowym, drugą zwrotką, kodą i pierwszymi dwudźwiękami.',
      4: 'Pełny taniec krakowski z kontrastowym mostkiem w a-moll i żywiołowym finałem.',
      5: 'Wersja koncertowa z wirtuozowskim solo kapeli ludowej, oktawami i basem stride.',
    },
    forms: makeStandardForms(
      {
        t1: 'Krakowiaczek (zwrotka 1)',
        intro: 'Wstęp krakowski',
        intro5: 'Wstęp koncertowy',
        a: 'Zwrotka (Krakowiaczek jeden)',
        b: 'Refren (Siedem koni miał)',
        a2: 'Wariacja taneczna',
        bridge: 'Mostek ludowy (a-moll)',
        solo: 'Solo kapeli krakowskiej',
        final: 'Finał krakowiaka',
        final5: 'Wielki finał (oktawy)',
        outro: 'Koda (Hej!)',
        outro5: 'Koda koncertowa',
      },
      16
    ),
    parts: {
      // 4 bars of 4/4 = 16 beats
      intro: {
        label: 'Wstęp krakowski',
        style: 'pop',
        chords: [
          ['C', 4],
          ['G7', 4],
          ['F', 2], ['G7', 2],
          ['C', 4],
        ],
        right: [
          ['G4', 0.5, 4, 82], ['E4', 1, 2, 84], ['C4', 0.5, 1, 80], ['G4', 1, 4, 86], ['G4', 1, 4, 86],
          ['F4', 0.5, 3, 82], ['D4', 1, 1, 80], ['B4', 0.5, 5, 86], ['G4', 2, 4, 86],
          ['A4', 0.5, 4, 84], ['F4', 1, 2, 84], ['A4', 0.5, 4, 84], ['G4', 1, 3, 84], ['B4', 1, 5, 88],
          ['C5', 2, 5, 90], ['G4', 2, 3, 84],
        ],
      },
      // 8 bars of 4/4 = 32 beats (classic Krakowiaczek syncopated rhythm!)
      verse1: {
        label: 'Zwrotka (Krakowiaczek jeden)',
        style: 'pop',
        chords: [
          ['C', 4],
          ['G7', 4],
          ['C', 4],
          ['G7', 2], ['C', 2],
          ['C', 4],
          ['G7', 4],
          ['F', 2], ['G7', 2],
          ['C', 4],
        ],
        right: [
          ['G4', 0.5, 5, 86], ['E4', 1, 3, 88], ['C4', 0.5, 1, 82], ['G4', 1, 5, 88], ['G4', 1, 5, 86],
          ['F4', 0.5, 4, 86], ['D4', 1, 2, 86], ['G4', 0.5, 5, 84], ['F4', 1, 4, 86], ['D4', 1, 2, 84],
          ['E4', 0.5, 3, 86], ['C4', 1, 1, 86], ['E4', 0.5, 3, 84], ['G4', 1, 5, 88], ['E4', 1, 3, 84],
          ['D4', 1, 2, 84], ['G4', 1, 5, 88], ['C4', 2, 1, 88],
          ['G4', 0.5, 5, 86], ['E4', 1, 3, 88], ['C4', 0.5, 1, 82], ['G4', 1, 5, 88], ['G4', 1, 5, 86],
          ['A4', 0.5, 5, 88], ['F4', 1, 3, 88], ['D4', 0.5, 1, 84], ['G4', 1, 4, 88], ['F4', 1, 3, 86],
          ['A4', 0.5, 5, 88], ['G4', 0.5, 4, 86], ['F4', 0.5, 3, 84], ['E4', 0.5, 2, 84], ['D4', 1, 1, 84], ['G4', 1, 4, 88],
          ['C4', 4, 1, 90],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      chorus1: {
        label: 'Refren (Siedem koni miał)',
        style: 'stride',
        chords: [
          ['F', 4],
          ['C', 4],
          ['G7', 4],
          ['C', 4],
          ['F', 4],
          ['C', 4],
          ['G7', 4],
          ['C', 4],
        ],
        right: [
          ['A4', 0.5, 3, 88], ['C5', 1, 5, 92], ['A4', 0.5, 3, 88], ['F4', 1, 1, 86], ['A4', 1, 3, 88],
          ['G4', 0.5, 2, 88], ['C5', 1, 5, 92], ['G4', 0.5, 2, 88], ['E4', 1, 1, 84], ['G4', 1, 3, 88],
          ['F4', 0.5, 2, 88], ['A4', 1, 4, 90], ['G4', 0.5, 3, 88], ['F4', 1, 2, 86], ['D4', 1, 1, 84],
          ['E4', 0.5, 2, 88], ['G4', 1, 4, 92], ['C5', 0.5, 5, 94], ['G4', 2, 3, 88],
          ['A4', 0.5, 3, 90], ['C5', 1, 5, 94], ['A4', 0.5, 3, 90], ['F4', 1, 1, 86], ['A4', 1, 3, 90],
          ['G4', 0.5, 2, 90], ['C5', 1, 5, 94], ['E5', 0.5, 5, 96], ['C5', 1, 3, 90], ['G4', 1, 1, 86],
          ['F4', 0.5, 2, 88], ['G4', 0.5, 3, 90], ['A4', 0.5, 4, 92], ['B4', 0.5, 5, 94], ['D5', 1, 5, 94], ['B4', 1, 3, 90],
          ['C5', 4, 4, 94],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      verse2: {
        label: 'Wariacja taneczna',
        style: 'stride',
        chords: [
          ['C', 4],
          ['Dm', 4],
          ['G7', 4],
          ['C', 4],
          ['Am', 4],
          ['F', 4],
          ['G7', 4],
          ['C', 4],
        ],
        right: [
          ['G4', 0.5, 2, 88], ['C5', 1, 4, 92], ['E5', 0.5, 5, 94], ['C5', 1, 4, 90], ['G4', 1, 2, 86],
          ['A4', 0.5, 2, 90], ['D5', 1, 4, 94], ['F5', 0.5, 5, 96], ['D5', 1, 4, 92], ['A4', 1, 2, 88],
          ['B4', 0.5, 2, 90], ['D5', 1, 4, 94], ['G5', 0.5, 5, 98], ['F5', 1, 4, 94], ['D5', 1, 2, 90],
          ['E5', 0.5, 3, 92], ['C5', 1, 1, 88], ['G5', 0.5, 5, 96], ['E5', 2, 3, 92],
          ['E5', 0.5, 4, 92], ['C5', 1, 2, 90], ['A4', 0.5, 1, 86], ['C5', 1, 2, 90], ['E5', 1, 4, 94],
          ['F5', 0.5, 5, 96], ['C5', 1, 2, 90], ['A4', 0.5, 1, 88], ['C5', 1, 2, 90], ['A4', 1, 1, 88],
          ['G4', 0.5, 1, 88], ['B4', 0.5, 2, 90], ['D5', 0.5, 3, 92], ['F5', 0.5, 5, 96], ['E5', 1, 4, 94], ['D5', 1, 3, 90],
          ['C5', 4, 2, 94],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      bridge: {
        label: 'Mostek ludowy (a-moll)',
        style: 'pop',
        chords: [
          ['Am', 4],
          ['Dm', 4],
          ['E7', 4],
          ['Am', 4],
          ['F', 4],
          ['C/G', 4],
          ['D7', 2], ['G7', 2],
          ['G7', 4],
        ],
        right: [
          ['E5', 0.5, 4, 90], ['C5', 1, 2, 88], ['A4', 0.5, 1, 84], ['E5', 1, 4, 92], ['C5', 1, 2, 88],
          ['F5', 0.5, 5, 94], ['D5', 1, 3, 90], ['A4', 0.5, 1, 86], ['D5', 1, 3, 90], ['F5', 1, 5, 94],
          ['E5', 0.5, 4, 92], ['B4', 1, 2, 88], ['G#4', 0.5, 1, 84], ['B4', 1, 2, 88], ['E5', 1, 4, 92],
          ['C5', 0.5, 2, 90], ['A4', 1, 1, 86], ['C5', 0.5, 2, 90], ['E5', 2, 4, 94],
          ['F5', 1, 5, 96], ['C5', 1, 2, 90], ['A4', 1, 1, 88], ['C5', 1, 2, 90],
          ['E5', 1, 4, 94], ['C5', 1, 2, 90], ['G4', 1, 1, 86], ['C5', 1, 2, 90],
          ['D5', 1, 3, 92], ['F#5', 1, 5, 96], ['G5', 1, 5, 98], ['F5', 1, 4, 94],
          ['D5', 2, 2, 92], ['G5', 2, 5, 96],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      solo: {
        label: 'Solo kapeli krakowskiej',
        style: 'stride',
        chords: [
          ['C', 4],
          ['G7', 4],
          ['C', 4],
          ['F', 4],
          ['C', 4],
          ['Dm', 4],
          ['G7', 4],
          ['C', 4],
        ],
        right: [
          ['G5', 0.5, 4, 96], ['E5', 0.5, 2, 92], ['C5', 0.5, 1, 88], ['E5', 0.5, 2, 92], ['G5', 0.5, 4, 96], ['C6', 0.5, 5, 102], ['G5', 1, 4, 96],
          ['F5', 0.5, 3, 94], ['D5', 0.5, 2, 90], ['B4', 0.5, 1, 88], ['D5', 0.5, 2, 90], ['F5', 0.5, 3, 94], ['G5', 0.5, 4, 98], ['B5', 1, 5, 102],
          ['C6', 0.5, 5, 102], ['G5', 0.5, 3, 96], ['E5', 0.5, 2, 92], ['G5', 0.5, 3, 96], ['C6', 1, 5, 104], ['E5', 1, 2, 94],
          ['F5', 0.5, 2, 94], ['A5', 0.5, 4, 98], ['C6', 0.5, 5, 104], ['A5', 0.5, 4, 98], ['F5', 0.5, 2, 94], ['C5', 0.5, 1, 90], ['F5', 1, 2, 94],
          ['E5', 0.5, 2, 94], ['G5', 0.5, 3, 96], ['C6', 0.5, 5, 104], ['G5', 0.5, 3, 96], ['E5', 0.5, 2, 92], ['C5', 0.5, 1, 88], ['E5', 1, 2, 94],
          ['D5', 0.5, 1, 92], ['F5', 0.5, 2, 94], ['A5', 0.5, 4, 98], ['F5', 0.5, 2, 94], ['D5', 1, 1, 90], ['A5', 1, 5, 100],
          ['G5', 0.5, 4, 98], ['F5', 0.5, 3, 94], ['E5', 0.5, 2, 92], ['D5', 0.5, 1, 90], ['G5', 0.5, 4, 98], ['F5', 0.5, 3, 94], ['D5', 1, 1, 92],
          ['C5', 2, 1, 98], ['C6', 2, 5, 104],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      chorusFinal: {
        label: 'Wielki finał (oktawy)',
        style: 'stride',
        chords: [
          ['C', 4],
          ['G7', 4],
          ['C', 4],
          ['F', 4],
          ['C', 4],
          ['G7', 4],
          ['F', 2], ['G7', 2],
          ['C', 4],
        ],
        right: [
          ['G5', 0.5, 4, 98], ['E5', 1, 2, 96], ['C5', 0.5, 1, 92], ['G5', 1, 4, 100], ['G5', 1, 4, 98],
          ['F5', 0.5, 3, 96], ['D5', 1, 1, 94], ['G5', 0.5, 4, 98], ['F5', 1, 3, 96], ['D5', 1, 1, 92],
          ['E5', 0.5, 2, 96], ['C5', 1, 1, 94], ['E5', 0.5, 2, 96], ['G5', 1, 4, 100], ['C6', 1, 5, 104],
          ['A5', 0.5, 4, 100], ['F5', 1, 2, 96], ['A5', 0.5, 4, 100], ['C6', 2, 5, 104],
          ['G5', 0.5, 3, 98], ['E5', 1, 2, 96], ['C5', 0.5, 1, 94], ['G5', 1, 3, 100], ['C6', 1, 5, 106],
          ['B5', 0.5, 5, 102], ['G5', 1, 3, 98], ['D5', 0.5, 1, 94], ['G5', 1, 3, 98], ['B5', 1, 5, 102],
          ['A5', 0.5, 4, 102], ['F5', 0.5, 2, 98], ['G5', 0.5, 3, 100], ['A5', 0.5, 4, 102], ['B5', 1, 5, 104], ['G5', 1, 3, 98],
          ['C6', 4, 5, 108],
        ],
      },
      // 4 bars of 4/4 = 16 beats
      outro: {
        label: 'Koda (Hej!)',
        style: 'pop',
        chords: [
          ['F', 4],
          ['C', 4],
          ['G7', 4],
          ['C', 4],
        ],
        right: [
          ['A4', 0.5, 3, 88], ['C5', 1, 5, 92], ['A4', 0.5, 3, 88], ['F4', 2, 1, 86],
          ['G4', 0.5, 2, 88], ['C5', 1, 5, 92], ['G4', 0.5, 2, 88], ['E4', 2, 1, 86],
          ['D4', 1, 1, 86], ['G4', 1, 3, 90], ['B4', 1, 4, 92], ['D5', 1, 5, 94],
          ['C5', 4, 4, 96],
        ],
      },
    },
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 11. Klawisz Originals (2026) — Etiuda Rockowa e-moll (Power Riff)
  // ───────────────────────────────────────────────────────────────────────────
  'original-metal-riff-study': {
    defaultTier: 2,
    style: 'rock',
    tierBpms: { 1: 96, 2: 110, 3: 120, 4: 128, 5: 138 },
    tierDescriptions: {
      1: 'Energetyczny power riff w e-moll z mocnym, prostym basem na początek taktu.',
      2: 'Pełny riff zwrotki i porywający refren hard-rockowy z pulsującą lewą ręką.',
      3: 'Rozszerzona etiuda rockowa ze wstępem, cięższą drugą zwrotką, kodą i power-dwudźwiękami.',
      4: 'Pełny utwór rockowo-metalowy z dramatycznym mostkiem frygijskim i finałem w e-moll.',
      5: 'Wersja koncertowa z szybkim solo pentatonicznym (138 BPM), oktawami i pełnymi power-chordami.',
    },
    forms: makeStandardForms(
      {
        t1: 'Power Riff (fragment)',
        intro: 'Intro gitarowe (e-moll)',
        intro5: 'Intro koncertowe',
        a: 'Riff główny (Zwrotka)',
        b: 'Refren (Anthem)',
        a2: 'Zwrotka 2 (Heavy Drive)',
        bridge: 'Mostek frygijski (Breakdown)',
        solo: 'Solo rockowe (Pentatonika)',
        final: 'Finał (Refren + Riff)',
        final5: 'Wielki finał (Oktawy)',
        outro: 'Outro (Power Chord)',
        outro5: 'Koda koncertowa',
      },
      16
    ),
    parts: {
      // 4 bars of 4/4 = 16 beats
      intro: {
        label: 'Intro gitarowe (e-moll)',
        style: 'rock',
        chords: [
          ['Em', 4],
          ['Em', 4],
          ['C', 2], ['D', 2],
          ['Em', 4],
        ],
        right: [
          ['E4', 0.5, 1, 86], ['E4', 0.5, 1, 84], ['G4', 0.5, 2, 88], ['E4', 0.5, 1, 84], ['A4', 0.5, 3, 90], ['G4', 0.5, 2, 88], ['E4', 1, 1, 86],
          ['E4', 0.5, 1, 86], ['E4', 0.5, 1, 84], ['B4', 0.5, 4, 92], ['A4', 0.5, 3, 90], ['G4', 0.5, 2, 88], ['F#4', 0.5, 2, 86], ['E4', 1, 1, 86],
          ['G4', 1, 2, 90], ['C5', 1, 5, 94], ['A4', 1, 3, 92], ['D5', 1, 5, 96],
          ['B4', 2, 4, 94], ['E4', 2, 1, 90],
        ],
      },
      // 8 bars of 4/4 = 32 beats (100% original driving rock riff)
      verse1: {
        label: 'Riff główny (Zwrotka)',
        style: 'rock',
        chords: [
          ['Em', 4],
          ['G', 2], ['D', 2],
          ['Em', 4],
          ['C', 2], ['B7', 2],
          ['Em', 4],
          ['G', 2], ['D', 2],
          ['C', 2], ['D', 2],
          ['Em', 4],
        ],
        right: [
          ['E4', 0.5, 1, 90], ['G4', 0.5, 2, 90], ['A4', 0.5, 3, 92], ['Bb4', 0.5, 4, 94], ['A4', 0.5, 3, 92], ['G4', 0.5, 2, 90], ['E4', 1, 1, 90],
          ['G4', 1, 2, 92], ['B4', 1, 4, 94], ['A4', 1, 3, 92], ['F#4', 1, 2, 88],
          ['E4', 0.5, 1, 90], ['G4', 0.5, 2, 90], ['A4', 0.5, 3, 92], ['B4', 0.5, 4, 94], ['A4', 0.5, 3, 92], ['G4', 0.5, 2, 90], ['E4', 1, 1, 90],
          ['C5', 1, 5, 94], ['G4', 1, 2, 90], ['B4', 1, 4, 94], ['F#4', 1, 2, 88],
          ['E4', 0.5, 1, 90], ['G4', 0.5, 2, 92], ['A4', 0.5, 3, 94], ['Bb4', 0.5, 4, 96], ['A4', 0.5, 3, 92], ['G4', 0.5, 2, 90], ['D4', 1, 1, 88],
          ['G4', 1, 2, 92], ['B4', 1, 4, 96], ['D5', 1, 5, 98], ['A4', 1, 3, 92],
          ['C5', 1, 4, 96], ['B4', 0.5, 3, 92], ['A4', 0.5, 2, 90], ['A4', 1, 2, 92], ['F#4', 1, 1, 88],
          ['E4', 4, 1, 94],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      chorus1: {
        label: 'Refren (Anthem)',
        style: 'rock',
        chords: [
          ['Em', 4],
          ['C', 4],
          ['G', 4],
          ['D', 4],
          ['Em', 4],
          ['C', 4],
          ['Am', 2], ['B7', 2],
          ['Em', 4],
        ],
        right: [
          ['B4', 1.5, 3, 94], ['E5', 0.5, 5, 98], ['D5', 1, 4, 96], ['B4', 1, 3, 92],
          ['C5', 1.5, 3, 94], ['E5', 0.5, 5, 98], ['G5', 1, 5, 100], ['E5', 1, 4, 96],
          ['D5', 1.5, 4, 96], ['B4', 0.5, 2, 92], ['G4', 1, 1, 90], ['B4', 1, 2, 92],
          ['A4', 1.5, 2, 92], ['D5', 0.5, 4, 96], ['F#5', 1, 5, 98], ['D5', 1, 4, 94],
          ['E5', 1.5, 4, 98], ['G5', 0.5, 5, 100], ['F#5', 1, 4, 96], ['E5', 1, 3, 94],
          ['E5', 1, 4, 96], ['C5', 1, 2, 92], ['G5', 1, 5, 100], ['E5', 1, 4, 96],
          ['C5', 1, 3, 94], ['A4', 1, 1, 90], ['B4', 1, 2, 94], ['D#5', 1, 4, 98],
          ['E5', 4, 5, 100],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      verse2: {
        label: 'Zwrotka 2 (Heavy Drive)',
        style: 'rock',
        chords: [
          ['Em', 4],
          ['D', 4],
          ['C', 4],
          ['B7', 4],
          ['Em', 4],
          ['G', 4],
          ['Am', 2], ['B7', 2],
          ['Em', 4],
        ],
        right: [
          ['E5', 0.5, 4, 96], ['E5', 0.5, 4, 94], ['D5', 0.5, 3, 92], ['B4', 0.5, 2, 90], ['G4', 0.5, 1, 88], ['A4', 0.5, 2, 90], ['B4', 1, 3, 94],
          ['D5', 0.5, 4, 96], ['D5', 0.5, 4, 94], ['C5', 0.5, 3, 92], ['A4', 0.5, 2, 90], ['F#4', 1, 1, 88], ['A4', 1, 2, 92],
          ['C5', 0.5, 3, 94], ['E5', 0.5, 5, 98], ['D5', 0.5, 4, 94], ['C5', 0.5, 3, 92], ['G4', 1, 1, 88], ['C5', 1, 3, 94],
          ['B4', 0.5, 2, 92], ['D#5', 0.5, 4, 96], ['F#5', 1, 5, 100], ['D#5', 1, 4, 96], ['B4', 1, 2, 92],
          ['E5', 0.5, 4, 96], ['G5', 0.5, 5, 100], ['E5', 0.5, 4, 96], ['D5', 0.5, 3, 94], ['B4', 1, 2, 92], ['E5', 1, 4, 96],
          ['G5', 0.5, 5, 100], ['F#5', 0.5, 4, 96], ['D5', 0.5, 2, 92], ['B4', 0.5, 1, 90], ['D5', 1, 2, 94], ['G5', 1, 5, 100],
          ['E5', 1, 4, 96], ['C5', 1, 2, 92], ['B4', 1, 1, 92], ['D#5', 1, 3, 96],
          ['E5', 4, 4, 98],
        ],
      },
      // 8 bars of 4/4 = 32 beats (Phrygian dark breakdown!)
      bridge: {
        label: 'Mostek frygijski (Breakdown)',
        style: 'rock',
        chords: [
          ['Em', 4],
          ['F', 4],
          ['Em', 4],
          ['F', 4],
          ['Am', 4],
          ['G', 4],
          ['F', 2], ['B7', 2],
          ['B7', 4],
        ],
        right: [
          ['E4', 1, 1, 94], ['G4', 0.5, 2, 94], ['F4', 0.5, 1, 92], ['E4', 1, 1, 94], ['B4', 1, 5, 98],
          ['F4', 1, 1, 94], ['A4', 0.5, 3, 96], ['G4', 0.5, 2, 94], ['F4', 1, 1, 94], ['C5', 1, 5, 98],
          ['E4', 1, 1, 94], ['B4', 0.5, 4, 98], ['A4', 0.5, 3, 96], ['G4', 1, 2, 94], ['E4', 1, 1, 92],
          ['F4', 1, 1, 94], ['C5', 0.5, 4, 98], ['B4', 0.5, 3, 96], ['A4', 1, 2, 94], ['F4', 1, 1, 92],
          ['C5', 1, 3, 96], ['E5', 1, 5, 100], ['D5', 1, 4, 96], ['C5', 1, 3, 94],
          ['B4', 1, 2, 96], ['D5', 1, 4, 100], ['G5', 2, 5, 102],
          ['F5', 1, 5, 100], ['C5', 1, 2, 96], ['B4', 1, 1, 96], ['D#5', 1, 3, 100],
          ['F#5', 2, 5, 104], ['B4', 2, 1, 98],
        ],
      },
      // 8 bars of 4/4 = 32 beats (shreddy E minor pentatonic solo!)
      solo: {
        label: 'Solo rockowe (Pentatonika)',
        style: 'rock',
        chords: [
          ['Em', 4],
          ['C', 4],
          ['G', 4],
          ['D', 4],
          ['Em', 4],
          ['C', 4],
          ['Am', 2], ['B7', 2],
          ['Em', 4],
        ],
        right: [
          ['E5', 0.5, 1, 98], ['G5', 0.5, 2, 100], ['A5', 0.5, 3, 102], ['B5', 0.5, 4, 104], ['D6', 0.5, 5, 106], ['B5', 0.5, 4, 102], ['A5', 0.5, 3, 100], ['G5', 0.5, 2, 98],
          ['E5', 0.5, 1, 98], ['G5', 0.5, 2, 100], ['C6', 0.5, 4, 104], ['E6', 0.5, 5, 108], ['C6', 0.5, 4, 104], ['G5', 0.5, 2, 100], ['E5', 1, 1, 96],
          ['D5', 0.5, 1, 96], ['G5', 0.5, 2, 100], ['B5', 0.5, 4, 104], ['D6', 0.5, 5, 108], ['B5', 0.5, 4, 104], ['A5', 0.5, 3, 100], ['G5', 1, 2, 98],
          ['F#5', 0.5, 2, 98], ['A5', 0.5, 4, 102], ['D6', 0.5, 5, 108], ['C6', 0.5, 4, 104], ['B5', 0.5, 3, 102], ['A5', 0.5, 2, 98], ['F#5', 1, 1, 96],
          ['E5', 0.5, 1, 98], ['B5', 0.5, 4, 104], ['A5', 0.5, 3, 102], ['G5', 0.5, 2, 98], ['Bb5', 0.5, 4, 106], ['A5', 0.5, 3, 102], ['G5', 0.5, 2, 98], ['E5', 0.5, 1, 96],
          ['G5', 0.5, 2, 100], ['C6', 0.5, 4, 104], ['B5', 0.5, 3, 102], ['G5', 0.5, 2, 98], ['E5', 0.5, 1, 96], ['G5', 0.5, 2, 100], ['C6', 1, 5, 106],
          ['A5', 0.5, 3, 102], ['C6', 0.5, 5, 106], ['A5', 1, 3, 100], ['B5', 0.5, 4, 104], ['D#6', 0.5, 5, 108], ['B5', 1, 4, 104],
          ['E6', 2, 5, 110], ['B5', 2, 3, 104],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      chorusFinal: {
        label: 'Wielki finał (Oktawy)',
        style: 'rock',
        chords: [
          ['Em', 4],
          ['C', 4],
          ['G', 4],
          ['D', 4],
          ['Em', 4],
          ['C', 4],
          ['B7', 4],
          ['Em', 4],
        ],
        right: [
          ['E5', 1.5, 3, 102], ['G5', 0.5, 5, 106], ['F#5', 1, 4, 104], ['E5', 1, 3, 100],
          ['E5', 1.5, 3, 102], ['G5', 0.5, 4, 106], ['C6', 1, 5, 110], ['G5', 1, 4, 104],
          ['B5', 1.5, 5, 108], ['A5', 0.5, 4, 104], ['G5', 1, 3, 102], ['D5', 1, 1, 98],
          ['F#5', 1.5, 3, 104], ['A5', 0.5, 4, 106], ['D6', 1, 5, 110], ['A5', 1, 4, 104],
          ['B5', 1.5, 4, 108], ['E6', 0.5, 5, 112], ['D6', 1, 4, 108], ['B5', 1, 3, 104],
          ['C6', 1, 4, 106], ['G5', 1, 2, 102], ['E6', 1, 5, 112], ['C6', 1, 4, 106],
          ['B5', 1, 3, 104], ['D#6', 1, 5, 110], ['F#6', 1, 5, 112], ['D#6', 1, 4, 106],
          ['E6', 4, 5, 112],
        ],
      },
      // 4 bars of 4/4 = 16 beats
      outro: {
        label: 'Outro (Power Chord)',
        style: 'rock',
        chords: [
          ['Em', 4],
          ['C', 2], ['D', 2],
          ['Em', 2], ['B7', 2],
          ['Em', 4],
        ],
        right: [
          ['E5', 0.5, 1, 96], ['G5', 0.5, 2, 98], ['A5', 0.5, 3, 100], ['Bb5', 0.5, 4, 102], ['A5', 0.5, 3, 100], ['G5', 0.5, 2, 96], ['E5', 1, 1, 96],
          ['G5', 1, 3, 98], ['E5', 1, 1, 96], ['A5', 1, 4, 100], ['F#5', 1, 2, 96],
          ['G5', 1, 3, 98], ['E5', 1, 1, 96], ['D#5', 1, 2, 96], ['B4', 1, 1, 94],
          ['E5', 4, 3, 104],
        ],
      },
    },
  },

  // ───────────────────────────────────────────────────────────────────────────
  // 12. Klawisz Originals (2026) — Spacer Jazzowy (Walking Bass)
  // ───────────────────────────────────────────────────────────────────────────
  'original-jazz-noir-walk': {
    defaultTier: 2,
    style: 'stride',
    tierBpms: { 1: 78, 2: 88, 3: 94, 4: 100, 5: 108 },
    tierDescriptions: {
      1: 'Klimatyczny motyw jazz noir w progresji ii–V–I (C-dur / d-moll) z prostym basem.',
      2: 'Pełny temat ze swingującą linią melodyczną i autentycznym pochodem walking bass.',
      3: 'Rozszerzona kompozycja ze wstępem, jazzową wariacją, kodą i ciepłymi dwudźwiękami.',
      4: 'Pełny standard klubowy z nocnym mostkiem w F-dur/f-moll i stylową repryzą.',
      5: 'Wersja koncertowa z improwizowanym solo jazz-bluesowym, bogatymi akordami septymowymi i oktawami.',
    },
    forms: makeStandardForms(
      {
        t1: 'Temat Noir (fragment)',
        intro: 'Intro klubowe (ii–V–I)',
        intro5: 'Intro koncertowe',
        a: 'Temat A (Walking Bass)',
        b: 'Temat B (Blue Notes)',
        a2: 'Wariacja swingowa',
        bridge: 'Mostek nocny (Fmaj7–Fm7)',
        solo: 'Solo jazzowe (Blues)',
        final: 'Repryza finałowa',
        final5: 'Wielki finał (Koncert)',
        outro: 'Koda (Turnaround)',
        outro5: 'Koda koncertowa',
      },
      16
    ),
    parts: {
      // 4 bars of 4/4 = 16 beats
      intro: {
        label: 'Intro klubowe (ii–V–I)',
        style: 'ballad',
        chords: [
          ['Dm7', 4],
          ['G7', 4],
          ['Cmaj7', 4],
          ['A7', 4],
        ],
        right: [
          ['A4', 1.5, 3, 78], ['C5', 0.5, 4, 80], ['F5', 1, 5, 84], ['E5', 1, 4, 80],
          ['D5', 1.5, 4, 82], ['B4', 0.5, 2, 78], ['F4', 1, 1, 76], ['A4', 1, 3, 80],
          ['G4', 1.5, 2, 80], ['B4', 0.5, 3, 82], ['E5', 2, 5, 86],
          ['G5', 1, 5, 86], ['E5', 1, 4, 82], ['C#5', 1, 2, 80], ['A4', 1, 1, 78],
        ],
      },
      // 8 bars of 4/4 = 32 beats (authentic walking bass in left hand!)
      verse1: {
        label: 'Temat A (Walking Bass)',
        style: 'stride',
        chords: [
          ['Dm7', 4],
          ['G7', 4],
          ['Cmaj7', 4],
          ['Am7', 4],
          ['Dm7', 4],
          ['G7', 4],
          ['Em7', 2], ['A7', 2],
          ['Dm7', 2], ['G7', 2],
        ],
        right: [
          ['F4', 1.5, 2, 84], ['Ab4', 0.5, 3, 86], ['G4', 1, 2, 84], ['E4', 1, 1, 80],
          ['F4', 1, 2, 84], ['A4', 1, 4, 88], ['B4', 1.5, 5, 90], ['G4', 0.5, 3, 84],
          ['E4', 2, 1, 84], ['G4', 1, 2, 86], ['B4', 1, 4, 88],
          ['C5', 1.5, 4, 90], ['B4', 0.5, 3, 86], ['A4', 1, 2, 84], ['G4', 1, 1, 82],
          ['F4', 1.5, 1, 84], ['A4', 0.5, 2, 86], ['C5', 1, 4, 90], ['E5', 1, 5, 92],
          ['D5', 1.5, 4, 90], ['C5', 0.5, 3, 86], ['B4', 1, 2, 84], ['G4', 1, 1, 82],
          ['B4', 1, 3, 86], ['D5', 1, 5, 90], ['C#5', 1, 4, 88], ['A4', 1, 2, 84],
          ['C5', 1.5, 4, 88], ['A4', 0.5, 2, 84], ['B4', 2, 3, 86],
        ],
        left: [
          // Smooth walking bass quarter notes (32 beats exact)
          ['D3', 1, 4, 76], ['F3', 1, 2, 74], ['A3', 1, 1, 74], ['Ab3', 1, 2, 74],
          ['G2', 1, 5, 78], ['B2', 1, 3, 74], ['D3', 1, 2, 74], ['F3', 1, 1, 74],
          ['C3', 1, 5, 78], ['E3', 1, 3, 74], ['G3', 1, 2, 74], ['B3', 1, 1, 74],
          ['A2', 1, 5, 76], ['C3', 1, 3, 74], ['E3', 1, 2, 74], ['Eb3', 1, 3, 74],
          ['D3', 1, 4, 76], ['E3', 1, 3, 74], ['F3', 1, 2, 74], ['F#3', 1, 2, 74],
          ['G2', 1, 5, 78], ['A2', 1, 4, 74], ['B2', 1, 3, 74], ['D3', 1, 2, 74],
          ['E2', 1, 5, 76], ['G2', 1, 3, 74], ['A2', 1, 4, 76], ['C#3', 1, 2, 74],
          ['D3', 1, 4, 76], ['F3', 1, 2, 74], ['G2', 1, 5, 78], ['B2', 1, 3, 74],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      chorus1: {
        label: 'Temat B (Blue Notes)',
        style: 'stride',
        chords: [
          ['Cmaj7', 4],
          ['A7', 4],
          ['Dm7', 4],
          ['G7', 4],
          ['Em7', 4],
          ['A7', 4],
          ['Dm7', 2], ['G7', 2],
          ['Cmaj7', 4],
        ],
        right: [
          ['E5', 1.5, 4, 90], ['Eb5', 0.5, 3, 88], ['D5', 1, 2, 86], ['C5', 1, 1, 84],
          ['E5', 1.5, 4, 92], ['G5', 0.5, 5, 94], ['E5', 1, 4, 90], ['C#5', 1, 2, 86],
          ['D5', 1.5, 3, 90], ['F5', 0.5, 5, 94], ['E5', 1, 4, 90], ['C5', 1, 2, 86],
          ['B4', 1.5, 2, 88], ['D5', 0.5, 4, 90], ['F5', 1, 5, 94], ['D5', 1, 3, 88],
          ['G5', 1.5, 5, 94], ['F#5', 0.5, 4, 90], ['E5', 1, 3, 88], ['B4', 1, 1, 84],
          ['C#5', 1, 2, 88], ['E5', 1, 4, 92], ['G5', 1, 5, 96], ['E5', 1, 3, 90],
          ['F5', 1, 4, 92], ['D5', 1, 2, 88], ['Eb5', 1, 3, 90], ['B4', 1, 1, 86],
          ['C5', 4, 2, 92],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      verse2: {
        label: 'Wariacja swingowa',
        style: 'stride',
        chords: [
          ['Dm7', 4],
          ['G7', 4],
          ['Cmaj7', 4],
          ['A7', 4],
          ['Dm7', 4],
          ['G7', 4],
          ['Em7', 2], ['A7', 2],
          ['Dm7', 2], ['G7', 2],
        ],
        right: [
          ['A4', 0.5, 1, 86], ['C5', 0.5, 2, 88], ['E5', 1, 4, 92], ['F5', 0.5, 5, 94], ['E5', 0.5, 4, 90], ['C5', 1, 2, 86],
          ['B4', 0.5, 1, 86], ['D5', 0.5, 2, 88], ['F5', 1, 4, 92], ['Ab5', 0.5, 5, 96], ['G5', 0.5, 4, 92], ['D5', 1, 2, 88],
          ['E5', 0.5, 3, 90], ['G5', 0.5, 5, 94], ['E5', 1, 3, 90], ['B4', 1, 1, 86], ['D5', 1, 2, 88],
          ['C#5', 0.5, 2, 88], ['E5', 0.5, 4, 92], ['G5', 1, 5, 96], ['F5', 0.5, 4, 92], ['E5', 0.5, 3, 90], ['C#5', 1, 2, 86],
          ['D5', 0.5, 2, 88], ['F5', 0.5, 4, 92], ['A5', 1, 5, 96], ['G5', 0.5, 4, 92], ['F5', 0.5, 3, 90], ['D5', 1, 2, 86],
          ['F5', 0.5, 4, 92], ['D5', 0.5, 2, 88], ['B4', 1, 1, 86], ['Eb5', 1, 3, 90], ['D5', 1, 2, 88],
          ['B4', 1, 2, 88], ['G5', 1, 5, 96], ['E5', 1, 3, 92], ['C#5', 1, 2, 88],
          ['D5', 1.5, 3, 90], ['F5', 0.5, 5, 94], ['G5', 2, 5, 94],
        ],
      },
      // 8 bars of 4/4 = 32 beats (smoky noir bridge Fmaj7 -> Fm7)
      bridge: {
        label: 'Mostek nocny (Fmaj7–Fm7)',
        style: 'ballad',
        chords: [
          ['Fmaj7', 4],
          ['Fm7', 4],
          ['Em7', 4],
          ['A7', 4],
          ['Dm7', 4],
          ['G7', 4],
          ['Cmaj7', 4],
          ['G7', 4],
        ],
        right: [
          ['A5', 1.5, 5, 94], ['G5', 0.5, 4, 90], ['E5', 1, 3, 88], ['C5', 1, 1, 84],
          ['Ab5', 1.5, 5, 96], ['G5', 0.5, 4, 92], ['Eb5', 1, 2, 88], ['C5', 1, 1, 84],
          ['G5', 1.5, 5, 94], ['F#5', 0.5, 4, 90], ['E5', 1, 3, 88], ['B4', 1, 1, 84],
          ['G5', 1, 5, 94], ['E5', 1, 3, 90], ['C#5', 1, 2, 88], ['A4', 1, 1, 84],
          ['F5', 1.5, 4, 94], ['E5', 0.5, 3, 90], ['D5', 1, 2, 88], ['A4', 1, 1, 84],
          ['B4', 1, 1, 86], ['D5', 1, 2, 90], ['F5', 1, 4, 94], ['Ab5', 1, 5, 98],
          ['G5', 2, 4, 96], ['E5', 2, 2, 92],
          ['F5', 1, 3, 92], ['D5', 1, 2, 88], ['B4', 1, 1, 86], ['G5', 1, 5, 96],
        ],
      },
      // 8 bars of 4/4 = 32 beats (jazz-blues improv solo!)
      solo: {
        label: 'Solo jazzowe (Blues)',
        style: 'stride',
        chords: [
          ['Dm7', 4],
          ['G7', 4],
          ['Cmaj7', 4],
          ['A7', 4],
          ['Dm7', 4],
          ['G7', 4],
          ['Cmaj7', 2], ['A7', 2],
          ['Dm7', 2], ['G7', 2],
        ],
        right: [
          ['D5', 0.5, 1, 92], ['F5', 0.5, 2, 94], ['Ab5', 0.5, 4, 98], ['A5', 0.5, 5, 100], ['G5', 0.5, 4, 96], ['F5', 0.5, 3, 94], ['E5', 0.5, 2, 92], ['C5', 0.5, 1, 88],
          ['B4', 0.5, 1, 90], ['D5', 0.5, 2, 94], ['F5', 0.5, 3, 96], ['Ab5', 0.5, 5, 100], ['G5', 0.5, 4, 96], ['F5', 0.5, 3, 94], ['D5', 1, 2, 92],
          ['E5', 0.5, 2, 94], ['G5', 0.5, 3, 96], ['B5', 0.5, 5, 102], ['A5', 0.5, 4, 98], ['G5', 0.5, 3, 96], ['E5', 0.5, 2, 92], ['Eb5', 0.5, 2, 92], ['D5', 0.5, 1, 90],
          ['C#5', 0.5, 1, 92], ['E5', 0.5, 2, 94], ['G5', 0.5, 4, 98], ['Bb5', 0.5, 5, 102], ['A5', 0.5, 4, 98], ['G5', 0.5, 3, 96], ['E5', 1, 2, 92],
          ['F5', 0.5, 2, 94], ['A5', 0.5, 4, 98], ['C6', 0.5, 5, 104], ['B5', 0.5, 4, 100], ['A5', 0.5, 3, 98], ['G5', 0.5, 2, 94], ['F5', 0.5, 1, 92], ['E5', 0.5, 1, 90],
          ['D5', 0.5, 1, 92], ['F5', 0.5, 2, 94], ['Ab5', 0.5, 4, 98], ['B5', 0.5, 5, 102], ['A5', 0.5, 4, 98], ['G5', 0.5, 3, 96], ['F5', 1, 2, 94],
          ['E5', 0.5, 2, 94], ['G5', 0.5, 4, 98], ['B5', 1, 5, 102], ['A5', 0.5, 4, 98], ['G5', 0.5, 3, 96], ['E5', 1, 2, 94],
          ['F5', 1, 3, 96], ['D5', 1, 2, 92], ['G5', 1, 4, 98], ['B5', 1, 5, 102],
        ],
      },
      // 8 bars of 4/4 = 32 beats
      chorusFinal: {
        label: 'Wielki finał (Koncert)',
        style: 'stride',
        chords: [
          ['Dm7', 4],
          ['G7', 4],
          ['Cmaj7', 4],
          ['A7', 4],
          ['Dm7', 4],
          ['G7', 4],
          ['Em7', 2], ['A7', 2],
          ['Dm7', 2], ['G7', 2],
        ],
        right: [
          ['F5', 1.5, 2, 98], ['Ab5', 0.5, 4, 102], ['G5', 1, 3, 98], ['E5', 1, 1, 94],
          ['F5', 1, 2, 98], ['A5', 1, 4, 102], ['B5', 1.5, 5, 106], ['G5', 0.5, 3, 98],
          ['E5', 1.5, 2, 98], ['G5', 0.5, 3, 100], ['B5', 1, 5, 106], ['C6', 1, 5, 108],
          ['B5', 1, 4, 104], ['A5', 1, 3, 100], ['G5', 1, 2, 98], ['E5', 1, 1, 94],
          ['F5', 1.5, 2, 98], ['A5', 0.5, 4, 102], ['C6', 1, 5, 108], ['E6', 1, 5, 110],
          ['D6', 1.5, 5, 108], ['C6', 0.5, 4, 104], ['B5', 1, 3, 102], ['G5', 1, 2, 98],
          ['B5', 1, 4, 102], ['D6', 1, 5, 106], ['C#6', 1, 4, 104], ['A5', 1, 2, 98],
          ['C6', 1, 4, 104], ['A5', 1, 2, 100], ['B5', 2, 3, 104],
        ],
      },
      // 4 bars of 4/4 = 16 beats
      outro: {
        label: 'Koda (Turnaround)',
        style: 'ballad',
        chords: [
          ['Dm7', 2], ['G7', 2],
          ['Em7', 2], ['A7', 2],
          ['Dm7', 2], ['G7', 2],
          ['Cmaj7', 4],
        ],
        right: [
          ['F5', 1, 4, 88], ['D5', 1, 2, 84], ['B4', 1, 1, 82], ['G5', 1, 5, 90],
          ['E5', 1, 3, 88], ['B4', 1, 1, 82], ['C#5', 1, 2, 84], ['G5', 1, 5, 90],
          ['F5', 1, 4, 88], ['D5', 1, 2, 84], ['Eb5', 1, 3, 86], ['B4', 1, 1, 82],
          ['C5', 4, 2, 88],
        ],
      },
    },
  },
};

// Register all 12 expanded blueprints immediately in the multi-tier arrangement engine
registerArrangementPack(PUBLIC_DOMAIN_EXPANDED_BLUEPRINTS);

// ═════════════════════════════════════════════════════════════════════════════
// 12 Curated Base Songs (built directly from each blueprint's canonical A + B)
// ═════════════════════════════════════════════════════════════════════════════

const EXPANDED_SONG_META = [
  {
    id: 'chopin-nocturne-op9-2',
    title: 'Nokturn Es-dur (Op. 9 Nr 2)',
    artist: 'Fryderyk Chopin',
    genre: 'Klasyka',
    year: 1832,
    difficulty: 3,
    bpm: 66,
    timeSignature: [3, 4],
    keySignature: 'Es-dur',
    description:
      'Najsłynniejszy romantyczny nokturn Fryderyka Chopina — śpiewna kantylena prawej ręki nad miękkim akompaniamentem w Es-dur.',
  },
  {
    id: 'debussy-clair-de-lune',
    title: 'Clair de Lune (Światło księżyca)',
    artist: 'Claude Debussy',
    genre: 'Klasyka',
    year: 1890,
    difficulty: 3,
    bpm: 58,
    timeSignature: [3, 4],
    keySignature: 'Des-dur',
    description:
      'Impresjonistyczne arcydzieło ze Suity bergamaskiej — kojące, opadające tercje i świetlista harmonia Des-dur.',
  },
  {
    id: 'mozart-eine-kleine',
    title: 'Eine kleine Nachtmusik (KV 525)',
    artist: 'Wolfgang Amadeus Mozart',
    genre: 'Klasyka',
    year: 1787,
    difficulty: 2,
    bpm: 108,
    timeSignature: [4, 4],
    keySignature: 'G-dur',
    description:
      'Jedna z najbardziej rozpoznawalnych serenad w historii muzyki — radosna fanfara w G-dur i klasyczny bas Albertiego.',
  },
  {
    id: 'vivaldi-wiosna',
    title: 'Cztery pory roku — Wiosna (Allegro)',
    artist: 'Antonio Vivaldi',
    genre: 'Klasyka',
    year: 1725,
    difficulty: 2,
    bpm: 100,
    timeSignature: [4, 4],
    keySignature: 'E-dur',
    description:
      'Barokowa energia i blask koncertu „Wiosna” Vivaldiego w pełnej aranżacji fortepianowej z epizodem śpiewu ptaków.',
  },
  {
    id: 'grieg-grota-krola-gor',
    title: 'W grocie Króla Gór (Peer Gynt)',
    artist: 'Edvard Grieg',
    genre: 'Klasyka',
    year: 1875,
    difficulty: 2,
    bpm: 108,
    timeSignature: [4, 4],
    keySignature: 'h-moll',
    description:
      'Ikoniczny, skradający się temat z suity Peer Gynt — doskonały trening artykulacji staccato i narastającego tempa.',
  },
  {
    id: 'joplin-maple-leaf-rag',
    title: 'Maple Leaf Rag (Ragtime)',
    artist: 'Scott Joplin',
    genre: 'Klasyka',
    year: 1899,
    difficulty: 3,
    bpm: 86,
    timeSignature: [4, 4],
    keySignature: 'As-dur',
    description:
      'Król amerykańskiego ragtime’u — pełne energii synkopy w prawej ręce i sprężysty bas stride.',
  },
  {
    id: 'schubert-ave-maria',
    title: 'Ave Maria (D. 839)',
    artist: 'Franz Schubert',
    genre: 'Klasyka',
    year: 1825,
    difficulty: 2,
    bpm: 60,
    timeSignature: [4, 4],
    keySignature: 'B-dur',
    description:
      'Niezwykle poruszająca, spokojna pieśń Franza Schuberta z płynnym akompaniamentem arpeggiowym i szerokim frazowaniem.',
  },
  {
    id: 'bach-inwencja-1',
    title: 'Inwencja nr 1 C-dur (BWV 772)',
    artist: 'Johann Sebastian Bach',
    genre: 'Klasyka',
    year: 1723,
    difficulty: 3,
    bpm: 76,
    timeSignature: [4, 4],
    keySignature: 'C-dur',
    description:
      'Słynna barokowa dwugłosowa inwencja Bacha — najlepsza szkoła niezależności rąk i polifonicznego dialogu.',
  },
  {
    id: 'beethoven-patetyczna-adagio',
    title: 'Sonata Patetyczna — Adagio cantabile',
    artist: 'Ludwig van Beethoven',
    genre: 'Klasyka',
    year: 1798,
    difficulty: 2,
    bpm: 56,
    timeSignature: [4, 4],
    keySignature: 'As-dur',
    description:
      'Najpiękniejsza śpiewna część II z Sonaty op. 13 Beethovena — uczy miękkiego legata i prowadzenia kantyleny.',
  },
  {
    id: 'krakowiaczek-jeden',
    title: 'Krakowiaczek jeden',
    artist: 'Tradycyjna polska',
    genre: 'Tradycyjne',
    year: null,
    difficulty: 1,
    bpm: 108,
    timeSignature: [4, 4],
    keySignature: 'C-dur',
    description:
      'Żywiołowy polski taniec ludowy w C-dur na samych białych klawiszach z charakterystyczną synkopą krakowiaka.',
  },
  {
    id: 'original-metal-riff-study',
    title: 'Etiuda Rockowa e-moll (Power Riff)',
    artist: 'Klawisz Originals',
    genre: 'Polski Rock',
    year: 2026,
    difficulty: 2,
    bpm: 110,
    timeSignature: [4, 4],
    keySignature: 'e-moll',
    description:
      'Autorska etiuda hard rock / metal w e-moll — energetyczny power riff, mroczny mostek frygijski i pentatoniczne solo pod gitarowe brzmienia.',
  },
  {
    id: 'original-jazz-noir-walk',
    title: 'Spacer Jazzowy (Walking Bass)',
    artist: 'Klawisz Originals',
    genre: 'Ballady',
    year: 2026,
    difficulty: 2,
    bpm: 88,
    timeSignature: [4, 4],
    keySignature: 'C-dur / d-moll',
    description:
      'Autorski utwór jazz noir ze swingującą melodią, bluesowymi nutami oraz klasycznym pochodem walking bass w progresji ii–V–I.',
  },
];

export const PUBLIC_DOMAIN_EXPANDED = EXPANDED_SONG_META.map((meta) =>
  buildBaseSongFromBlueprint(meta, PUBLIC_DOMAIN_EXPANDED_BLUEPRINTS[meta.id])
);
