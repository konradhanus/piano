/**
 * Bespoke full-length multi-tier piano arrangements — World Pack 7:
 *   - coldplay-clocks          (Coldplay — Clocks, Es-dur / Eb Mixolydian, 4/4)
 *   - coldplay-the-scientist   (Coldplay — The Scientist, F-dur, 4/4)
 *   - adele-someone-like-you   (Adele — Someone Like You, A-dur, 4/4)
 *   - legend-all-of-me         (John Legend — All of Me, f-moll / As-dur, 4/4)
 *
 * All pitches use international notation strictly within Casio LK-280 (C2–C7, MIDI 36–96).
 * Every part matches its exact chord-progression beat length and uses canonical LH_CHORDS names.
 */

const arpBar16 = (a, b, c, fa, fb, fc, tail = null) => {
  const cell = [
    [a, 0.25, fa],
    [b, 0.25, fb],
    [c, 0.25, fc],
    [b, 0.25, fb],
  ];
  return tail ? [...cell, ...cell, ...cell, ...tail] : [...cell, ...cell, ...cell, ...cell];
};

const pack = {
  // ── 1. Coldplay — Clocks (Es-dur / Eb Mixolydian, 4/4, ~130 BPM) ───────────
  'coldplay-clocks': {
    defaultTier: 2,
    style: 'pop',
    tierBpms: { 1: 96, 2: 110, 3: 120, 4: 130, 5: 134 },
    tierDescriptions: {
      1: 'Kultowy riff 3+3+2 z prostym basem i spokojnym tempem — idealny na pierwsze kroki.',
      2: 'Klasyczny riff fortepianowy i refren „Home, home” w stabilnym pulsie popowym.',
      3: 'Rozszerzona aranżacja ze wstępem, zwrotką 2 i hipnotycznym wyciszeniem.',
      4: 'Pełny utwór w oryginalnym tempie — obie zwrotki, dramatyczny mostek i finałowy refren.',
      5: 'Wersja koncertowa z interludium, wirtuozowskim solem 3+3+2 i oktawowym finałem.',
    },
    forms: {
      1: [{ part: 'base1', label: 'Riff 3+3+2 (fragment)', intensity: 0, maxBeats: 16 }],
      2: [
        { part: 'base1', label: 'Riff fortepianowy (3+3+2)', intensity: 1 },
        { part: 'base2', label: 'Refren (Home, home)', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp (riff 3+3+2)', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1 (riff główny)', intensity: 1 },
        { part: 'base2', label: 'Refren 1 (Home, home)', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2 (The lights go out)', intensity: 2 },
        { part: 'outro', label: 'Zakończenie (wyciszenie)', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp (riff 3+3+2)', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1 (riff główny)', intensity: 1 },
        { part: 'base2', label: 'Refren 1 (Home, home)', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (The lights go out)', intensity: 2 },
        { part: 'base2', label: 'Refren 2 (Home, home)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (And nothing else compares)', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Outro (wyciszenie)', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy (riff 3+3+2)', intensity: 1 },
        { part: 'base1', label: 'Zwrotka 1 (riff główny)', intensity: 1 },
        { part: 'base2', label: 'Refren 1 (Home, home)', intensity: 2 },
        { part: 'intro', label: 'Interludium fortepianowe', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (The lights go out)', intensity: 2 },
        { part: 'base2', label: 'Refren 2 (Home, home)', intensity: 3 },
        { part: 'bridge', label: 'Mostek (And nothing else compares)', intensity: 2 },
        { part: 'solo', label: 'Solo koncertowe', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      // 4 bars = 16 beats — shimmering upper-inversion 3+3+2 ostinato in authentic Eb Mixolydian
      intro: {
        label: 'Wstęp (riff 3+3+2)',
        style: 'pop',
        chords: [
          ['Eb', 4],
          ['Bbm', 4],
          ['Bbm', 4],
          ['Fm', 4],
        ],
        right: [
          ['G5', 0.5, 5], ['Eb5', 0.5, 3], ['Bb4', 0.5, 1], ['G5', 0.5, 5], ['Eb5', 0.5, 3], ['Bb4', 0.5, 1], ['G5', 0.5, 5], ['Eb5', 0.5, 3],
          ['F5', 0.5, 5], ['Db5', 0.5, 3], ['Bb4', 0.5, 1], ['F5', 0.5, 5], ['Db5', 0.5, 3], ['Bb4', 0.5, 1], ['F5', 0.5, 5], ['Db5', 0.5, 3],
          ['F5', 0.5, 5], ['Db5', 0.5, 3], ['Bb4', 0.5, 1], ['F5', 0.5, 5], ['Db5', 0.5, 3], ['Bb4', 0.5, 1], ['Eb5', 0.5, 4], ['Db5', 0.5, 3],
          ['F5', 0.5, 5], ['C5', 0.5, 3], ['Ab4', 0.5, 1], ['F5', 0.5, 5], ['C5', 0.5, 3], ['Ab4', 0.5, 1], ['Eb5', 0.5, 4], ['C5', 0.5, 2],
        ],
      },
      // 8 bars = 32 beats — syncopated lyrical second verse contour over Eb–Bbm–Bbm7–Fm
      verse2: {
        label: 'Zwrotka 2 (The lights go out)',
        style: 'pop',
        chords: [
          ['Eb', 4],
          ['Bbm', 4],
          ['Bbm7', 4],
          ['Fm', 4],
          ['Eb/G', 4],
          ['Bbm', 4],
          ['Bbm7', 4],
          ['Fm7', 4],
        ],
        right: [
          ['Bb4', 0.5, 2], ['G4', 0.5, 1], ['Bb4', 1, 2], ['Eb5', 1, 5], ['D5', 0.5, 4], ['Eb5', 0.5, 5],
          ['Db5', 1.5, 4], ['Bb4', 1, 2], ['F4', 0.5, 1], ['Bb4', 0.5, 2], ['Db5', 0.5, 4],
          ['C5', 1, 3], ['Db5', 0.5, 4], ['Bb4', 1, 2], ['Ab4', 0.5, 1], ['Bb4', 1, 2],
          ['C5', 1.5, 4], ['Ab4', 0.5, 2], ['F4', 1, 1], ['Ab4', 0.5, 2], ['Bb4', 0.5, 3],
          ['Bb4', 0.5, 2], ['Eb5', 1, 4], ['G5', 1, 5], ['F5', 0.5, 4], ['Eb5', 1, 3],
          ['F5', 1.5, 5], ['Db5', 0.5, 3], ['Bb4', 1, 2], ['Db5', 0.5, 3], ['Eb5', 0.5, 4],
          ['Db5', 1, 3], ['C5', 0.5, 2], ['Bb4', 1, 1], ['Ab4', 0.5, 2], ['Bb4', 0.5, 3], ['C5', 0.5, 4],
          ['Eb5', 1.5, 5], ['C5', 0.5, 3], ['Ab4', 1, 1], ['Bb4', 0.5, 2], ['C5', 0.5, 3],
        ],
      },
      // 8 bars = 32 beats — anthemic contrasting bridge on bIII–bVII–IV (Gb–Db–Ab)
      bridge: {
        label: 'Mostek (And nothing else compares)',
        style: 'rock',
        chords: [
          ['Gb', 4],
          ['Gb', 4],
          ['Db', 4],
          ['Ab', 4],
          ['Gb', 4],
          ['Gb', 4],
          ['Db', 4],
          ['Ab', 4],
        ],
        right: [
          ['Bb4', 0.5, 1], ['Db5', 0.5, 2], ['Gb5', 1.5, 5], ['F5', 0.5, 4], ['Db5', 1, 2],
          ['Gb5', 1, 5], ['F5', 0.5, 4], ['Db5', 1, 2], ['Bb4', 0.5, 1], ['Db5', 1, 2],
          ['F5', 1.5, 4], ['Ab5', 1, 5], ['F5', 0.5, 4], ['Db5', 1, 2],
          ['Eb5', 1.5, 3], ['C5', 0.5, 1], ['Eb5', 1, 3], ['F5', 0.5, 4], ['Eb5', 0.5, 3],
          ['Gb5', 1.5, 4], ['Bb5', 1, 5], ['Ab5', 0.5, 4], ['Gb5', 1, 3],
          ['F5', 1, 3], ['Gb5', 0.5, 4], ['Db5', 1.5, 2], ['Bb4', 0.5, 1], ['Db5', 0.5, 2],
          ['Ab5', 1.5, 5], ['F5', 0.5, 3], ['Db5', 1, 1], ['F5', 0.5, 3], ['Ab5', 0.5, 5],
          ['Ab5', 1, 5], ['F5', 0.5, 3], ['Eb5', 1, 2], ['C5', 0.5, 1], ['Eb5', 0.5, 2], ['F5', 0.5, 3],
        ],
      },
      // 8 bars = 32 beats — virtuosic concert piano variation with 3+3+2 cascades & 16th-note flourishes
      solo: {
        label: 'Solo koncertowe (wariacja 3+3+2)',
        style: 'pop',
        chords: [
          ['Eb', 4],
          ['Bbm', 4],
          ['Bbm', 4],
          ['Fm', 4],
          ['Eb', 4],
          ['Bbm', 4],
          ['Fm', 4],
          ['Ab', 2],
          ['Bb', 2],
        ],
        right: [
          ['G5', 0.5, 3], ['Bb5', 0.5, 5], ['Eb5', 0.5, 1], ['G5', 0.5, 3], ['Bb5', 0.5, 5], ['Eb5', 0.5, 1], ['G5', 0.5, 3], ['Bb5', 0.5, 5],
          ['Ab5', 0.5, 4], ['F5', 0.5, 2], ['Db5', 0.5, 1], ['Bb5', 0.5, 5], ['F5', 0.5, 2], ['Db5', 0.5, 1], ['Ab5', 0.5, 4], ['F5', 0.5, 2],
          ['Db5', 0.25, 1], ['Eb5', 0.25, 2], ['F5', 0.25, 3], ['Ab5', 0.25, 4], ['Bb5', 0.5, 5], ['Ab5', 0.5, 4], ['F5', 0.5, 2], ['Db5', 0.5, 1], ['F5', 0.5, 3], ['Ab5', 0.5, 5],
          ['C6', 0.5, 5], ['Ab5', 0.5, 3], ['F5', 0.5, 1], ['C6', 0.5, 5], ['Ab5', 0.5, 3], ['F5', 0.5, 1], ['G5', 0.5, 2], ['Ab5', 0.5, 3],
          ['Bb5', 0.5, 4], ['G5', 0.5, 2], ['Eb5', 0.5, 1], ['Eb6', 0.5, 5], ['Bb5', 0.5, 3], ['G5', 0.5, 1], ['Bb5', 0.25, 3], ['C6', 0.25, 4], ['Bb5', 0.25, 3], ['Ab5', 0.25, 2],
          ['F5', 0.5, 2], ['Bb5', 0.5, 4], ['Db6', 0.5, 5], ['Bb5', 0.5, 4], ['F5', 0.5, 2], ['Db5', 0.5, 1], ['F5', 0.5, 2], ['Bb5', 0.5, 4],
          ['C6', 0.5, 5], ['Ab5', 0.5, 3], ['F5', 0.5, 1], ['C5', 0.5, 1], ['F5', 0.5, 2], ['Ab5', 0.5, 3], ['C6', 0.5, 5], ['Ab5', 0.5, 3],
          ['Ab5', 0.5, 2], ['C6', 0.5, 4], ['Eb6', 0.5, 5], ['C6', 0.5, 3], ['D6', 0.5, 4], ['Bb5', 0.5, 2], ['C6', 0.5, 3], ['D6', 0.5, 4],
        ],
      },
      // 8 bars = 32 beats — triumphant final chorus ascending to Eb6/F6 peak
      chorusFinal: {
        label: 'Refren finałowy (Home, home)',
        style: 'pop',
        chords: [
          ['Eb', 4],
          ['Bbm', 4],
          ['Fm', 4],
          ['Eb', 4],
          ['Eb', 4],
          ['Bbm', 4],
          ['Ab', 2],
          ['Bb', 2],
          ['Eb', 4],
        ],
        right: [
          ['Eb5', 1.5, 2], ['G5', 0.5, 4], ['Bb5', 2, 5],
          ['Db6', 1.5, 5], ['C6', 0.5, 4], ['Bb5', 2, 3],
          ['C6', 1, 5], ['Bb5', 1, 4], ['Ab5', 1, 3], ['F5', 1, 1],
          ['G5', 2, 3], ['Bb5', 1, 4], ['C6', 0.5, 5], ['Bb5', 0.5, 4],
          ['Eb6', 1.5, 5], ['D6', 0.5, 4], ['Bb5', 1, 2], ['G5', 1, 1],
          ['Db6', 1.5, 5], ['C6', 0.5, 4], ['Bb5', 1, 3], ['F5', 1, 1],
          ['C6', 1, 3], ['Eb6', 1, 4], ['D6', 1, 3], ['F6', 0.5, 5], ['D6', 0.5, 3],
          ['Eb6', 2, 5], ['Bb5', 1, 3], ['G5', 1, 1],
        ],
      },
      // 8 bars = 32 beats — hypnotic 3+3+2 coda dissolving cleanly onto Eb tonic
      outro: {
        label: 'Outro (wyciszenie riffu 3+3+2)',
        style: 'ballad',
        chords: [
          ['Eb', 4],
          ['Bbm', 4],
          ['Bbm', 4],
          ['Fm', 4],
          ['Eb', 4],
          ['Bbm', 4],
          ['Fm', 4],
          ['Eb', 4],
        ],
        right: [
          ['Eb5', 0.5, 5], ['Bb4', 0.5, 3], ['G4', 0.5, 1], ['Eb5', 0.5, 5], ['Bb4', 0.5, 3], ['G4', 0.5, 1], ['Eb5', 0.5, 5], ['Bb4', 0.5, 3],
          ['Db5', 0.5, 5], ['Bb4', 0.5, 3], ['F4', 0.5, 1], ['Db5', 0.5, 5], ['Bb4', 0.5, 3], ['F4', 0.5, 1], ['Db5', 0.5, 5], ['Bb4', 0.5, 3],
          ['Db5', 0.5, 5], ['Bb4', 0.5, 3], ['F4', 0.5, 1], ['Db5', 0.5, 5], ['Bb4', 0.5, 3], ['F4', 0.5, 1], ['Db5', 1, 5],
          ['C5', 0.5, 5], ['Ab4', 0.5, 3], ['F4', 0.5, 1], ['C5', 0.5, 5], ['Ab4', 0.5, 3], ['F4', 0.5, 1], ['C5', 1, 5],
          ['Eb5', 1, 5], ['Bb4', 1, 3], ['G4', 1, 1], ['Bb4', 1, 3],
          ['Db5', 1, 5], ['Bb4', 1, 3], ['F4', 2, 1],
          ['C5', 1, 5], ['Ab4', 1, 3], ['F4', 1, 1], ['G4', 1, 2],
          ['Eb5', 4, 5],
        ],
      },
    },
  },

  // ── 2. Coldplay — The Scientist (F-dur, 4/4, ~74 BPM) ──────────────────────
  'coldplay-the-scientist': {
    defaultTier: 1,
    style: 'ballad',
    tierBpms: { 1: 60, 2: 66, 3: 70, 4: 74, 5: 78 },
    tierDescriptions: {
      1: 'Spokojna, śpiewna zwrotka z pojedynczym basem — doskonała do nauki frazowania.',
      2: 'Klasyczna zwrotka i refren „Nobody said it was easy” z miękkim akompaniamentem.',
      3: 'Rozszerzona ballada ze wstępem, rozwiniętą zwrotką 2 i subtelną kodą.',
      4: 'Pełny utwór w docelowym tempie — obie zwrotki, poruszający mostek i finałowy refren.',
      5: 'Wersja koncertowa z falującym solem fortepianowym, bogatą harmonią i oktawami.',
    },
    forms: {
      1: [{ part: 'base1', label: 'Zwrotka (fragment)', intensity: 0, maxBeats: 16 }],
      2: [
        { part: 'base1', label: 'Zwrotka (Come up to meet you)', intensity: 1 },
        { part: 'base2', label: 'Refren (Nobody said it was easy)', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2 (Tell me your secrets)', intensity: 2 },
        { part: 'outro', label: 'Zakończenie', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (Tell me your secrets)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Take me back to the start)', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Outro', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek i kulminacja', intensity: 2 },
        { part: 'solo', label: 'Solo fortepianowe (Oh-oo-oh)', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      // 4 bars = 16 beats — intimate pulsing ballad intro
      intro: {
        label: 'Wstęp (Dm7–Bbmaj7–F–Csus2)',
        style: 'ballad',
        chords: [
          ['Dm7', 4],
          ['Bbmaj7', 4],
          ['F', 4],
          ['Csus2', 4],
        ],
        right: [
          ['A4', 1, 3], ['F4', 1, 1], ['A4', 1, 3], ['C5', 1, 5],
          ['A4', 1, 3], ['F4', 1, 1], ['A4', 1, 3], ['Bb4', 1, 4],
          ['A4', 1.5, 3], ['G4', 0.5, 2], ['F4', 1, 1], ['A4', 1, 3],
          ['G4', 2, 2], ['C5', 1, 5], ['G4', 1, 2],
        ],
      },
      // 8 bars = 32 beats — developed lyrical second verse with descending bass & Csus4 lift
      verse2: {
        label: 'Zwrotka 2 (Tell me your secrets)',
        style: 'ballad',
        chords: [
          ['Dm7', 4],
          ['Bbmaj7', 4],
          ['Fmaj7', 4],
          ['Csus2', 4],
          ['Dm/C', 4],
          ['Bb', 4],
          ['F/A', 4],
          ['Csus4', 2],
          ['C', 2],
        ],
        right: [
          ['F4', 0.5, 1], ['A4', 0.5, 3], ['C5', 1, 5], ['A4', 0.5, 3], ['G4', 0.5, 2], ['F4', 1, 1],
          ['A4', 1, 3], ['Bb4', 0.5, 4], ['A4', 0.5, 3], ['F4', 1, 1], ['D4', 1, 1],
          ['E4', 0.5, 1], ['F4', 0.5, 2], ['A4', 1.5, 4], ['G4', 0.5, 3], ['F4', 1, 2],
          ['G4', 2, 3], ['A4', 1, 4], ['G4', 0.5, 3], ['F4', 0.5, 2],
          ['A4', 0.5, 2], ['C5', 0.5, 4], ['D5', 1, 5], ['C5', 0.5, 4], ['A4', 0.5, 2], ['F4', 1, 1],
          ['D5', 1.5, 5], ['C5', 0.5, 4], ['Bb4', 1, 3], ['A4', 0.5, 2], ['Bb4', 0.5, 3],
          ['C5', 1.5, 4], ['A4', 0.5, 2], ['F4', 1, 1], ['G4', 0.5, 2], ['A4', 0.5, 3],
          ['C5', 1.5, 4], ['Bb4', 0.5, 3], ['A4', 0.5, 2], ['G4', 1.5, 1],
        ],
      },
      // 8 bars = 32 beats — bittersweet pre-climax bridge built on ii7–IV–I–V and suspended dominant
      bridge: {
        label: 'Mostek (Take me back to the start)',
        style: 'ballad',
        chords: [
          ['Gm7', 4],
          ['Bb', 4],
          ['F', 4],
          ['C', 4],
          ['Gm7', 4],
          ['Bb/D', 4],
          ['Csus4', 4],
          ['C7', 4],
        ],
        right: [
          ['Bb4', 0.5, 1], ['D5', 0.5, 3], ['F5', 1.5, 5], ['D5', 0.5, 3], ['C5', 1, 2],
          ['D5', 1.5, 4], ['C5', 0.5, 3], ['Bb4', 1, 2], ['F4', 1, 1],
          ['A4', 0.5, 1], ['C5', 0.5, 2], ['F5', 1.5, 5], ['E5', 0.5, 4], ['C5', 1, 2],
          ['E5', 1.5, 4], ['D5', 0.5, 3], ['C5', 1, 2], ['G4', 1, 1],
          ['D5', 1, 2], ['F5', 1, 4], ['G5', 1.5, 5], ['F5', 0.5, 4],
          ['F5', 1.5, 4], ['D5', 0.5, 2], ['Bb4', 1, 1], ['D5', 0.5, 2], ['F5', 0.5, 4],
          ['F5', 1.5, 4], ['G5', 0.5, 5], ['F5', 1, 4], ['C5', 1, 1],
          ['E5', 1.5, 3], ['G5', 1, 5], ['F5', 0.5, 4], ['E5', 1, 3],
        ],
      },
      // 8 bars = 32 beats — flowing concert piano interlude echoing the wordless lament
      solo: {
        label: 'Solo fortepianowe (Oh-oo-oh)',
        style: 'arpeggio',
        chords: [
          ['Dm7', 4],
          ['Bbmaj7', 4],
          ['F', 4],
          ['C/E', 4],
          ['Dm7', 4],
          ['Bb', 4],
          ['F/C', 4],
          ['C', 4],
        ],
        right: [
          ['F5', 0.5, 3], ['A5', 0.5, 5], ['F5', 0.5, 3], ['D5', 0.5, 2], ['C5', 0.5, 1], ['D5', 0.5, 2], ['F5', 0.5, 3], ['A5', 0.5, 5],
          ['A5', 0.5, 5], ['F5', 0.5, 3], ['D5', 0.5, 2], ['Bb4', 0.5, 1], ['D5', 0.5, 2], ['F5', 0.5, 3], ['A5', 0.5, 5], ['G5', 0.5, 4],
          ['F5', 0.5, 3], ['C5', 0.5, 1], ['A5', 0.5, 4], ['C6', 0.5, 5], ['A5', 0.5, 4], ['F5', 0.5, 2], ['G5', 0.5, 3], ['A5', 0.5, 4],
          ['G5', 0.5, 3], ['E5', 0.5, 2], ['C5', 0.5, 1], ['E5', 0.5, 2], ['G5', 0.25, 3], ['A5', 0.25, 4], ['G5', 0.25, 3], ['F5', 0.25, 2], ['E5', 0.5, 1], ['G5', 0.5, 3],
          ['A5', 0.5, 4], ['D6', 0.5, 5], ['C6', 0.5, 4], ['A5', 0.5, 3], ['F5', 0.5, 2], ['D5', 0.5, 1], ['F5', 0.5, 2], ['A5', 0.5, 4],
          ['Bb5', 0.5, 4], ['D6', 0.5, 5], ['Bb5', 0.5, 4], ['F5', 0.5, 2], ['D5', 0.5, 1], ['F5', 0.5, 2], ['Bb5', 0.5, 4], ['A5', 0.5, 3],
          ['A5', 0.5, 4], ['F5', 0.5, 2], ['C5', 0.5, 1], ['F5', 0.5, 2], ['A5', 0.5, 4], ['C6', 0.5, 5], ['A5', 0.5, 4], ['F5', 0.5, 2],
          ['G5', 0.5, 3], ['C6', 0.5, 5], ['G5', 0.5, 3], ['E5', 0.5, 2], ['G5', 0.5, 3], ['A5', 0.5, 4], ['G5', 0.5, 3], ['E5', 0.5, 2],
        ],
      },
      // 8 bars = 32 beats — soaring final chorus rising to C6 climax
      chorusFinal: {
        label: 'Refren finałowy (Nobody said it was easy)',
        style: 'ballad',
        chords: [
          ['Bb', 4],
          ['F', 4],
          ['C', 4],
          ['Dm7', 4],
          ['Bb', 4],
          ['F/A', 4],
          ['C', 4],
          ['F', 4],
        ],
        right: [
          ['F5', 1, 4], ['F5', 1, 4], ['D5', 1, 2], ['Bb4', 1, 1],
          ['C5', 1, 2], ['F5', 1, 4], ['A5', 1.5, 5], ['G5', 0.5, 4],
          ['G5', 1, 4], ['F5', 0.5, 3], ['E5', 0.5, 2], ['G5', 1, 4], ['E5', 1, 2],
          ['F5', 1.5, 3], ['A5', 1, 5], ['G5', 0.5, 4], ['F5', 1, 3],
          ['Bb5', 1, 4], ['Bb5', 1, 4], ['A5', 1, 3], ['F5', 1, 1],
          ['A5', 1, 3], ['C6', 1.5, 5], ['A5', 0.5, 3], ['F5', 1, 1],
          ['G5', 1, 3], ['A5', 1, 4], ['G5', 1, 3], ['E5', 1, 1],
          ['F5', 4, 2],
        ],
      },
      // 4 bars = 16 beats — tender resolving coda returning to F tonic
      outro: {
        label: 'Outro (powrót do początku)',
        style: 'ballad',
        chords: [
          ['Dm7', 4],
          ['Bbmaj7', 4],
          ['C', 4],
          ['F', 4],
        ],
        right: [
          ['A4', 1, 3], ['F4', 1, 1], ['D5', 1, 5], ['C5', 1, 4],
          ['A4', 1, 3], ['F4', 1, 1], ['Bb4', 1.5, 4], ['A4', 0.5, 3],
          ['G4', 1.5, 2], ['A4', 0.5, 3], ['G4', 1, 2], ['E4', 1, 1],
          ['F4', 4, 2],
        ],
      },
    },
  },

  // ── 3. Adele — Someone Like You (A-dur, 4/4, ~68 BPM) ──────────────────────
  'adele-someone-like-you': {
    defaultTier: 2,
    style: 'arpeggio',
    tierBpms: { 1: 54, 2: 60, 3: 64, 4: 68, 5: 72 },
    tierDescriptions: {
      1: 'Liryczny motyw zwrotki z prostym basem i wolnym tempem — idealny na start.',
      2: 'Klasyczna zwrotka i refren z charakterystycznym, falującym akompaniamentem.',
      3: 'Rozszerzona wersja ze słynnym wstępem arpeggiowym, zwrotką 2 i cichym zakończeniem.',
      4: 'Pełna ballada — obie zwrotki, emocjonalny mostek i potężny refren finałowy.',
      5: 'Wersja koncertowa z wirtuozowskim solem arpeggiowym, pełną harmonią i oktawami.',
    },
    forms: {
      1: [{ part: 'base1', label: 'Zwrotka (fragment)', intensity: 0, maxBeats: 16 }],
      2: [
        { part: 'base1', label: 'Zwrotka', intensity: 1 },
        { part: 'base2', label: 'Refren (Never mind, I will find)', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp (arpeggio)', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2 (You know how the time flies)', intensity: 2 },
        { part: 'outro', label: 'Zakończenie', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp (arpeggio)', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (You know how the time flies)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Nothing compares)', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Outro', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy (arpeggio)', intensity: 1 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Nothing compares)', intensity: 2 },
        { part: 'solo', label: 'Solo koncertowe', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      // 4 bars = 16 beats — signature 16th-note rippling arpeggio over A–E/G#–F#m–D
      intro: {
        label: 'Wstęp (arpeggio A–E/G#–F#m–D)',
        style: 'arpeggio',
        chords: [
          ['A', 4],
          ['E/G#', 4],
          ['F#m', 4],
          ['D', 4],
        ],
        right: [
          ...arpBar16('A4', 'C#5', 'E5', 1, 3, 5),
          ...arpBar16('G#4', 'B4', 'E5', 1, 2, 5),
          ...arpBar16('A4', 'C#5', 'F#5', 1, 3, 5),
          ...arpBar16('A4', 'D5', 'F#5', 1, 3, 5, [
            ['A4', 0.25, 1],
            ['D5', 0.25, 3],
            ['E5', 0.25, 4],
            ['D5', 0.25, 3],
          ]),
        ],
      },
      // 8 bars = 32 beats — intimate storytelling second verse with expressive descending bass
      verse2: {
        label: 'Zwrotka 2 (You know how the time flies)',
        style: 'arpeggio',
        chords: [
          ['A', 4],
          ['E/G#', 4],
          ['F#m7', 4],
          ['Dmaj7', 4],
          ['A/C#', 4],
          ['E', 4],
          ['F#m', 4],
          ['D', 4],
        ],
        right: [
          ['E5', 0.5, 4], ['C#5', 0.5, 2], ['A4', 1, 1], ['B4', 0.5, 2], ['C#5', 1, 3], ['B4', 0.5, 2],
          ['E5', 1, 5], ['B4', 1, 2], ['G#4', 1, 1], ['B4', 0.5, 2], ['C#5', 0.5, 3],
          ['C#5', 1.5, 3], ['A4', 0.5, 1], ['C#5', 0.5, 3], ['E5', 1, 5], ['C#5', 0.5, 3],
          ['D5', 1, 4], ['C#5', 0.5, 3], ['A4', 1.5, 1], ['F#4', 1, 1],
          ['A4', 0.5, 1], ['C#5', 0.5, 2], ['E5', 1.5, 4], ['F#5', 0.5, 5], ['E5', 1, 4],
          ['E5', 1, 5], ['B4', 0.5, 2], ['G#4', 1, 1], ['B4', 0.5, 2], ['E5', 1, 5],
          ['F#5', 1.5, 5], ['E5', 0.5, 4], ['C#5', 1, 2], ['A4', 0.5, 1], ['C#5', 0.5, 2],
          ['D5', 1.5, 4], ['C#5', 0.5, 3], ['B4', 0.5, 2], ['A4', 1.5, 1],
        ],
      },
      // 8 bars = 32 beats — impassioned bridge on V–vi–IV resolving via Bm7–Esus4–E
      bridge: {
        label: 'Mostek (Nothing compares)',
        style: 'ballad',
        chords: [
          ['E', 4],
          ['F#m', 4],
          ['D', 4],
          ['Dmaj7', 4],
          ['E', 4],
          ['F#m7', 4],
          ['Bm7', 4],
          ['Esus4', 2],
          ['E', 2],
        ],
        right: [
          ['B4', 0.5, 1], ['E5', 0.5, 3], ['G#5', 1.5, 5], ['F#5', 0.5, 4], ['E5', 1, 3],
          ['F#5', 1.5, 4], ['E5', 0.5, 3], ['C#5', 1, 1], ['E5', 1, 3],
          ['F#5', 1.5, 5], ['D5', 0.5, 3], ['A4', 1, 1], ['D5', 0.5, 3], ['E5', 0.5, 4],
          ['F#5', 1, 5], ['E5', 0.5, 4], ['C#5', 1, 2], ['A4', 0.5, 1], ['B4', 1, 2],
          ['G#5', 1.5, 5], ['F#5', 0.5, 4], ['E5', 1, 3], ['B4', 0.5, 1], ['E5', 0.5, 3],
          ['A5', 1.5, 5], ['F#5', 0.5, 3], ['E5', 1, 2], ['C#5', 0.5, 1], ['E5', 0.5, 2],
          ['F#5', 1, 4], ['E5', 0.5, 3], ['D5', 1, 2], ['B4', 0.5, 1], ['D5', 0.5, 2], ['F#5', 0.5, 4],
          ['A5', 1, 5], ['E5', 0.5, 2], ['A5', 0.5, 5], ['G#5', 1.5, 4], ['E5', 0.5, 2],
        ],
      },
      // 8 bars = 32 beats — sweeping concert arpeggio & scale-run solo up to E6
      solo: {
        label: 'Solo koncertowe (wariacja arpeggiowa)',
        style: 'arpeggio',
        chords: [
          ['A', 4],
          ['E/G#', 4],
          ['F#m7', 4],
          ['D', 4],
          ['A/C#', 4],
          ['Bm7', 4],
          ['Dmaj7', 4],
          ['E', 4],
        ],
        right: [
          ['E5', 0.5, 2], ['A5', 0.5, 4], ['C#6', 0.5, 5], ['A5', 0.5, 4], ['E5', 0.25, 2], ['A5', 0.25, 3], ['B5', 0.25, 4], ['C#6', 0.25, 5], ['B5', 0.5, 4], ['A5', 0.5, 3],
          ['G#5', 0.5, 3], ['B5', 0.5, 5], ['G#5', 0.5, 3], ['E5', 0.5, 1], ['B4', 0.5, 1], ['E5', 0.5, 2], ['G#5', 0.5, 3], ['B5', 0.5, 5],
          ['A5', 0.5, 4], ['C#6', 0.5, 5], ['A5', 0.5, 4], ['F#5', 0.5, 2], ['E5', 0.5, 1], ['F#5', 0.5, 2], ['A5', 0.5, 4], ['G#5', 0.5, 3],
          ['F#5', 0.5, 3], ['A5', 0.5, 5], ['F#5', 0.5, 3], ['D5', 0.5, 1], ['A4', 0.25, 1], ['D5', 0.25, 2], ['F#5', 0.25, 3], ['A5', 0.25, 5], ['F#5', 0.5, 3], ['E5', 0.5, 2],
          ['E5', 0.5, 2], ['C#5', 0.5, 1], ['A5', 0.5, 4], ['E5', 0.5, 2], ['C#6', 0.5, 5], ['B5', 0.5, 4], ['A5', 0.5, 3], ['E5', 0.5, 1],
          ['D6', 0.5, 5], ['B5', 0.5, 4], ['F#5', 0.5, 2], ['D5', 0.5, 1], ['F#5', 0.5, 2], ['A5', 0.5, 3], ['B5', 0.5, 4], ['A5', 0.5, 3],
          ['A5', 0.5, 4], ['F#5', 0.5, 2], ['C#5', 0.5, 1], ['F#5', 0.5, 2], ['A5', 0.25, 3], ['B5', 0.25, 4], ['C#6', 0.25, 5], ['B5', 0.25, 4], ['A5', 0.5, 3], ['F#5', 0.5, 2],
          ['G#5', 0.5, 3], ['B5', 0.5, 4], ['E6', 0.5, 5], ['B5', 0.5, 4], ['G#5', 0.5, 3], ['E5', 0.5, 1], ['G#5', 0.5, 3], ['B5', 0.5, 4],
        ],
      },
      // 8 bars = 32 beats — soaring final chorus climax ascending to C#6
      chorusFinal: {
        label: 'Refren finałowy (Never mind, I will find)',
        style: 'arpeggio',
        chords: [
          ['A', 4],
          ['E/G#', 4],
          ['F#m', 4],
          ['D', 4],
          ['A', 4],
          ['E', 4],
          ['F#m', 2],
          ['D', 2],
          ['A', 4],
        ],
        right: [
          ['E5', 1, 2], ['A5', 1, 4], ['C#6', 1.5, 5], ['B5', 0.5, 4],
          ['B5', 1, 4], ['G#5', 1, 3], ['E5', 1, 1], ['G#5', 0.5, 3], ['A5', 0.5, 4],
          ['A5', 1.5, 4], ['F#5', 0.5, 2], ['C#5', 1, 1], ['F#5', 0.5, 2], ['G#5', 0.5, 3],
          ['A5', 1.5, 5], ['F#5', 0.5, 3], ['D5', 1, 1], ['F#5', 0.5, 3], ['A5', 0.5, 5],
          ['C#6', 1.5, 5], ['B5', 0.5, 4], ['A5', 1, 3], ['E5', 1, 1],
          ['B5', 1.5, 5], ['G#5', 0.5, 3], ['E5', 1, 1], ['G#5', 1, 3],
          ['A5', 1, 4], ['F#5', 1, 2], ['A5', 1, 4], ['B5', 1, 5],
          ['A5', 4, 5],
        ],
      },
      // 4 bars = 16 beats — delicate fading coda landing cleanly on A tonic
      outro: {
        label: 'Outro (ciche pożegnanie)',
        style: 'arpeggio',
        chords: [
          ['A', 4],
          ['E/G#', 4],
          ['Dmaj7', 2],
          ['E', 2],
          ['A', 4],
        ],
        right: [
          ['A4', 0.5, 1], ['C#5', 0.5, 2], ['E5', 0.5, 4], ['C#5', 0.5, 2], ['A5', 1, 5], ['E5', 1, 3],
          ['G#4', 0.5, 1], ['B4', 0.5, 2], ['E5', 0.5, 4], ['B4', 0.5, 2], ['G#5', 1, 5], ['E5', 1, 3],
          ['F#5', 1, 5], ['C#5', 1, 2], ['B4', 1, 2], ['G#4', 1, 1],
          ['A4', 4, 2],
        ],
      },
    },
  },

  // ── 4. John Legend — All of Me (f-moll / As-dur, 4/4, ~64 BPM) ─────────────
  'legend-all-of-me': {
    defaultTier: 2,
    style: 'ballad',
    tierBpms: { 1: 52, 2: 56, 3: 60, 4: 64, 5: 68 },
    tierDescriptions: {
      1: 'Spokojna linia melodyczna zwrotki z prostym basem — wygodna na początek.',
      2: 'Klasyczna zwrotka i śpiewny refren „Cause all of me” z łagodnym akompaniamentem.',
      3: 'Rozszerzona aranżacja z romantycznym wstępem, zwrotką 2 i ciepłym zakończeniem.',
      4: 'Pełna ballada — obie zwrotki, namiętny mostek i uroczysty refren finałowy.',
      5: 'Wersja koncertowa z ekspresyjnym solem soul-balladowym, pełną harmonią i oktawami.',
    },
    forms: {
      1: [{ part: 'base1', label: 'Zwrotka (fragment)', intensity: 0, maxBeats: 16 }],
      2: [
        { part: 'base1', label: 'Zwrotka', intensity: 1 },
        { part: 'base2', label: 'Refren (Cause all of me)', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2', intensity: 2 },
        { part: 'outro', label: 'Zakończenie', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Give me all of you)', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Outro', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Give me all of you)', intensity: 2 },
        { part: 'solo', label: 'Solo koncertowe', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      // 4 bars = 16 beats — soulful piano intro on Fm7–Db–Ab–Eb
      intro: {
        label: 'Wstęp (Fm7–Db–Ab–Eb)',
        style: 'ballad',
        chords: [
          ['Fm7', 4],
          ['Db', 4],
          ['Ab', 4],
          ['Eb', 4],
        ],
        right: [
          ['C5', 1, 4], ['Ab4', 0.5, 2], ['F4', 0.5, 1], ['Eb4', 0.5, 1], ['F4', 0.5, 2], ['Ab4', 1, 3],
          ['Ab4', 1, 3], ['F4', 0.5, 2], ['Db4', 0.5, 1], ['F4', 1, 2], ['Ab4', 0.5, 3], ['Bb4', 0.5, 4],
          ['C5', 1.5, 4], ['Bb4', 0.5, 3], ['Ab4', 1, 2], ['Eb4', 1, 1],
          ['G4', 1.5, 2], ['Ab4', 0.5, 3], ['Bb4', 1, 4], ['G4', 1, 2],
        ],
      },
      // 8 bars = 32 beats — warm R&B-ballad second verse with syncopated phrasing
      verse2: {
        label: 'Zwrotka 2 (How many times)',
        style: 'ballad',
        chords: [
          ['Fm7', 4],
          ['Db', 4],
          ['Abmaj7', 4],
          ['Eb', 4],
          ['Fm7', 4],
          ['Db', 4],
          ['Ab', 4],
          ['Eb/G', 4],
        ],
        right: [
          ['Ab4', 0.5, 2], ['C5', 0.5, 4], ['Eb5', 1, 5], ['C5', 0.5, 4], ['Bb4', 0.5, 3], ['Ab4', 1, 2],
          ['F4', 0.5, 1], ['Ab4', 0.5, 2], ['Db5', 1.5, 5], ['C5', 0.5, 4], ['Ab4', 1, 2],
          ['C5', 1, 4], ['Bb4', 0.5, 3], ['Ab4', 1, 2], ['G4', 0.5, 1], ['Ab4', 1, 2],
          ['Bb4', 1.5, 3], ['G4', 0.5, 1], ['Eb4', 1, 1], ['G4', 0.5, 2], ['Bb4', 0.5, 3],
          ['C5', 0.5, 3], ['Eb5', 0.5, 4], ['F5', 1.5, 5], ['Eb5', 0.5, 4], ['C5', 1, 2],
          ['Db5', 1.5, 4], ['C5', 0.5, 3], ['Ab4', 1, 1], ['Bb4', 0.5, 2], ['C5', 0.5, 3],
          ['Eb5', 1.5, 5], ['C5', 0.5, 3], ['Ab4', 1, 1], ['C5', 1, 3],
          ['Bb4', 1.5, 3], ['Ab4', 0.5, 2], ['G4', 1, 1], ['Bb4', 1, 3],
        ],
      },
      // 8 bars = 32 beats — passionate gospel-soul bridge climbing via Bbm7–Cm7–Db–Eb
      bridge: {
        label: 'Mostek (Give me all of you)',
        style: 'ballad',
        chords: [
          ['Bbm7', 4],
          ['Fm7', 4],
          ['Db', 4],
          ['Eb', 4],
          ['Bbm7', 4],
          ['Cm7', 4],
          ['Db', 4],
          ['Eb', 4],
        ],
        right: [
          ['Db5', 0.5, 2], ['F5', 0.5, 4], ['Ab5', 1.5, 5], ['F5', 0.5, 4], ['Db5', 1, 2],
          ['C5', 1, 2], ['Eb5', 1, 4], ['F5', 1.5, 5], ['Eb5', 0.5, 4],
          ['F5', 1.5, 5], ['Db5', 0.5, 3], ['Ab4', 1, 1], ['Db5', 0.5, 3], ['Eb5', 0.5, 4],
          ['Eb5', 1.5, 4], ['Bb4', 0.5, 2], ['G4', 1, 1], ['Bb4', 1, 2],
          ['F5', 1, 3], ['Ab5', 1, 5], ['F5', 0.5, 3], ['Eb5', 0.5, 2], ['Db5', 1, 1],
          ['G5', 1.5, 4], ['Bb5', 0.5, 5], ['G5', 1, 4], ['Eb5', 1, 2],
          ['Ab5', 1.5, 5], ['F5', 0.5, 3], ['Db5', 1, 1], ['F5', 0.5, 3], ['Ab5', 0.5, 5],
          ['G5', 1.5, 4], ['F5', 0.5, 3], ['Eb5', 1, 2], ['Bb4', 0.5, 1], ['Eb5', 0.5, 2],
        ],
      },
      // 8 bars = 32 beats — expressive soul-ballad concert solo with sweeping arpeggios & turns
      solo: {
        label: 'Solo koncertowe (liryka soul-balladowa)',
        style: 'arpeggio',
        chords: [
          ['Fm7', 4],
          ['Db', 4],
          ['Ab', 4],
          ['Eb/G', 4],
          ['Bbm7', 4],
          ['Fm7', 4],
          ['Db', 4],
          ['Eb7', 4],
        ],
        right: [
          ['C5', 0.5, 1], ['Eb5', 0.5, 2], ['Ab5', 0.5, 4], ['C6', 0.5, 5], ['Ab5', 0.5, 4], ['F5', 0.5, 2], ['Eb5', 0.5, 1], ['C5', 0.5, 1],
          ['Db5', 0.5, 1], ['F5', 0.5, 2], ['Ab5', 0.5, 4], ['Db6', 0.5, 5], ['C6', 0.5, 4], ['Ab5', 0.5, 3], ['F5', 0.5, 2], ['Ab5', 0.5, 3],
          ['Eb5', 0.5, 1], ['Ab5', 0.5, 3], ['C6', 0.5, 5], ['Ab5', 0.5, 3], ['Eb5', 0.25, 1], ['Ab5', 0.25, 2], ['Bb5', 0.25, 3], ['C6', 0.25, 5], ['Bb5', 0.5, 4], ['Ab5', 0.5, 3],
          ['G5', 0.5, 3], ['Bb5', 0.5, 5], ['G5', 0.5, 3], ['Eb5', 0.5, 1], ['Bb4', 0.5, 1], ['Eb5', 0.5, 2], ['G5', 0.5, 3], ['Bb5', 0.5, 5],
          ['Db5', 0.5, 1], ['F5', 0.5, 2], ['Bb5', 0.5, 4], ['Db6', 0.5, 5], ['Bb5', 0.5, 4], ['Ab5', 0.5, 3], ['F5', 0.5, 2], ['Db5', 0.5, 1],
          ['C5', 0.5, 1], ['F5', 0.5, 2], ['Ab5', 0.5, 4], ['C6', 0.5, 5], ['Ab5', 0.5, 4], ['F5', 0.5, 2], ['Eb5', 0.5, 1], ['F5', 0.5, 2],
          ['Ab5', 0.5, 3], ['F5', 0.5, 2], ['Db5', 0.5, 1], ['F5', 0.5, 2], ['Ab5', 0.25, 3], ['Bb5', 0.25, 4], ['C6', 0.25, 5], ['Bb5', 0.25, 4], ['Ab5', 0.5, 3], ['F5', 0.5, 2],
          ['G5', 0.5, 2], ['Bb5', 0.5, 3], ['Db6', 0.5, 5], ['Bb5', 0.5, 3], ['G5', 0.5, 2], ['Eb5', 0.5, 1], ['G5', 0.5, 2], ['Bb5', 0.5, 4],
        ],
      },
      // 8 bars = 32 beats — triumphant soaring final chorus peaking on Eb6
      chorusFinal: {
        label: 'Refren finałowy (Cause all of me)',
        style: 'ballad',
        chords: [
          ['Ab', 4],
          ['Fm7', 4],
          ['Bbm7', 4],
          ['Eb', 4],
          ['Ab', 4],
          ['Fm7', 4],
          ['Db', 2],
          ['Eb', 2],
          ['Ab', 4],
        ],
        right: [
          ['Eb5', 1.5, 2], ['C5', 0.5, 1], ['Eb5', 0.5, 2], ['Ab5', 1, 4], ['G5', 0.5, 3],
          ['Ab5', 1.5, 4], ['F5', 0.5, 2], ['C5', 1, 1], ['Eb5', 0.5, 2], ['F5', 0.5, 3],
          ['Ab5', 1.5, 4], ['F5', 0.5, 2], ['Db5', 1, 1], ['F5', 0.5, 2], ['Ab5', 0.5, 4],
          ['Bb5', 1.5, 5], ['G5', 0.5, 3], ['Eb5', 1, 1], ['G5', 0.5, 3], ['Bb5', 0.5, 5],
          ['C6', 1.5, 4], ['Eb6', 0.5, 5], ['C6', 1, 4], ['Ab5', 1, 2],
          ['C6', 1, 4], ['Bb5', 1, 3], ['Ab5', 1, 2], ['F5', 1, 1],
          ['Ab5', 1, 3], ['Bb5', 1, 4], ['C6', 1, 5], ['Bb5', 1, 4],
          ['Ab5', 4, 3],
        ],
      },
      // 4 bars = 16 beats — tender romantic coda resolving cleanly on Ab tonic
      outro: {
        label: 'Outro (ciche wyciszenie)',
        style: 'ballad',
        chords: [
          ['Fm7', 4],
          ['Db', 4],
          ['Eb', 4],
          ['Ab', 4],
        ],
        right: [
          ['C5', 1, 4], ['Ab4', 1, 2], ['Eb5', 1, 5], ['C5', 1, 4],
          ['Ab4', 1, 3], ['F4', 1, 1], ['Db5', 1.5, 5], ['C5', 0.5, 4],
          ['Bb4', 1.5, 4], ['Ab4', 0.5, 3], ['G4', 1, 2], ['Bb4', 1, 4],
          ['Ab4', 4, 3],
        ],
      },
    },
  },
};

export default pack;
