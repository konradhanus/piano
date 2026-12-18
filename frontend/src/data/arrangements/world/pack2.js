/**
 * Bespoke full-length, multi-tier (T1–T5) piano arrangement blueprints for World Pack 2:
 *  - williams-marsz-imperialny  (Marsz Imperialny / Star Wars — John Williams, g-moll, 4/4)
 *  - rota-ojciec-chrzestny      (Ojciec Chrzestny / Speak Softly Love — Nino Rota, a-moll, 4/4)
 *  - horner-titanic             (My Heart Will Go On / Titanic — James Horner, C-dur, 4/4)
 *  - yiruma-river-flows-in-you  (River Flows in You — Yiruma, A-dur, 4/4)
 *
 * All notes stay comfortably inside Casio LK-280 range (C2–C7, MIDI 36–96).
 * Existing compiled base sections (`base1`, `base2`) are reused automatically by
 * `arrangementEngine.js`, complemented here by original, genre-authentic `intro`,
 * `verse2`, `bridge`, `solo`, `chorusFinal`, and `outro` sections plus concert `forms`.
 */

export default {
  // ── 1. John Williams — Marsz Imperialny (Star Wars) ────────────────────────
  'williams-marsz-imperialny': {
    defaultTier: 2,
    style: 'rock',
    tierBpms: { 1: 88, 2: 96, 3: 100, 4: 104, 5: 108 },
    tierDescriptions: {
      1: 'Krótki fragment słynnego motywu Dartha Vadera z pojedynczym basem w spokojnym tempie marszowym.',
      2: 'Klasyczny dwuczęściowy układ: temat główny i kontrast w g-moll ze stabilnym akompaniamentem kwintowym.',
      3: 'Rozszerzona wersja ze wstępem marszowym, rozwiniętą fanfarą i kodą — pierwsze dwudźwięki w prawej ręce.',
      4: 'Pełny marsz symfoniczny z modulowanym mostkiem i wielkim finałem w oryginalnym tempie 104 BPM.',
      5: 'Wersja koncertowa z wirtuozowskim solem, potężnymi oktawami i pełnymi akordami w całym utworze.',
    },
    parts: {
      intro: {
        label: 'Wstęp: Marsz Imperium',
        style: 'rock',
        chords: [
          ['Gm', 4],
          ['Ebm', 4],
          ['Gm', 4],
          ['D7', 4],
        ],
        right: [
          // Bar 1 (Gm)
          ['G4', 1, 2], ['G4', 1, 2], ['G4', 0.75, 2], ['G4', 0.25, 2], ['Bb4', 1, 3],
          // Bar 2 (Ebm)
          ['Bb4', 1, 3], ['Bb4', 1, 3], ['Gb4', 0.75, 1], ['Bb4', 0.25, 3], ['Gb4', 1, 1],
          // Bar 3 (Gm)
          ['G4', 0.75, 1], ['G4', 0.25, 1], ['Bb4', 0.75, 2], ['Bb4', 0.25, 2], ['D5', 1, 4], ['Bb4', 0.75, 2], ['D5', 0.25, 4],
          // Bar 4 (D7)
          ['D5', 1, 5], ['C5', 0.75, 4], ['A4', 0.25, 2], ['D4', 1, 1], ['F#4', 1, 2],
        ],
      },
      verse2: {
        label: 'Rozwinięcie i fanfara',
        style: 'rock',
        chords: [
          ['Gm', 4],
          ['Eb', 2], ['Ebm', 2],
          ['Gm', 4],
          ['F#dim', 2], ['D7', 2],
          ['Gm', 4],
          ['Cm', 4],
          ['Ebm', 4],
          ['D7', 4],
        ],
        right: [
          // Bar 1 (Gm)
          ['G5', 1, 3], ['G5', 0.5, 3], ['D5', 0.5, 1], ['G5', 1, 3], ['Eb5', 0.75, 2], ['Bb5', 0.25, 5],
          // Bar 2 (Eb / Ebm)
          ['G5', 1, 4], ['Eb5', 0.75, 2], ['Bb5', 0.25, 5], ['Gb5', 1, 3], ['Bb5', 0.75, 5], ['Gb5', 0.25, 3],
          // Bar 3 (Gm)
          ['G5', 1.5, 4], ['D5', 0.5, 2], ['Bb4', 1, 1], ['D5', 0.75, 2], ['G5', 0.25, 4],
          // Bar 4 (F#dim / D7)
          ['A5', 1, 5], ['F#5', 0.75, 3], ['Eb5', 0.25, 2], ['D5', 1, 1], ['F#5', 0.75, 3], ['A5', 0.25, 5],
          // Bar 5 (Gm)
          ['Bb5', 1, 5], ['Bb5', 0.75, 5], ['A5', 0.25, 4], ['G5', 1, 3], ['D5', 0.75, 1], ['G5', 0.25, 3],
          // Bar 6 (Cm)
          ['G5', 0.75, 4], ['F5', 0.25, 3], ['Eb5', 1, 2], ['C5', 1, 1], ['Eb5', 0.75, 2], ['G5', 0.25, 4],
          // Bar 7 (Ebm)
          ['Gb5', 1, 4], ['Eb5', 0.75, 2], ['Bb4', 0.25, 1], ['Gb5', 1, 4], ['Eb5', 1, 2],
          // Bar 8 (D7)
          ['F#5', 1, 4], ['D5', 0.75, 2], ['C5', 0.25, 1], ['A4', 1, 2], ['D5', 1, 5],
        ],
      },
      bridge: {
        label: 'Mostek: Marsz w cieniu',
        style: 'tango',
        chords: [
          ['Eb', 4],
          ['Ab', 4],
          ['Fm', 4],
          ['Ebm', 4],
          ['Cm', 4],
          ['Ab', 4],
          ['Dsus4', 4],
          ['D7', 4],
        ],
        right: [
          // Bar 1 (Eb)
          ['Bb4', 1.5, 1], ['Eb5', 0.5, 3], ['G5', 1, 5], ['F5', 0.5, 4], ['Eb5', 0.5, 3],
          // Bar 2 (Ab)
          ['C5', 1.5, 1], ['Eb5', 0.5, 2], ['Ab5', 1, 5], ['G5', 0.5, 4], ['F5', 0.5, 3],
          // Bar 3 (Fm)
          ['F5', 1, 4], ['C5', 0.5, 1], ['F5', 0.5, 4], ['Ab5', 1, 5], ['G5', 0.5, 4], ['F5', 0.5, 3],
          // Bar 4 (Ebm)
          ['Gb5', 1.5, 4], ['Eb5', 0.5, 2], ['Bb4', 1, 1], ['Db5', 1, 2],
          // Bar 5 (Cm)
          ['C5', 1, 1], ['Eb5', 0.75, 2], ['G5', 0.25, 4], ['C6', 1, 5], ['Bb5', 0.5, 4], ['G5', 0.5, 2],
          // Bar 6 (Ab)
          ['Ab5', 1, 4], ['Eb5', 0.5, 1], ['Ab5', 0.5, 4], ['C6', 1, 5], ['Bb5', 0.5, 4], ['Ab5', 0.5, 3],
          // Bar 7 (Dsus4)
          ['G5', 1, 4], ['D5', 0.5, 1], ['G5', 0.5, 4], ['A5', 1, 5], ['G5', 0.5, 4], ['A5', 0.5, 5],
          // Bar 8 (D7)
          ['F#5', 0.75, 3], ['A5', 0.25, 4], ['C6', 1, 5], ['A5', 0.75, 4], ['F#5', 0.25, 2], ['D5', 1, 1],
        ],
      },
      solo: {
        label: 'Solo koncertowe: Atak eskadry',
        style: 'rock',
        chords: [
          ['Gm', 4],
          ['Ebm', 4],
          ['Cm', 4],
          ['D7', 4],
          ['Gm', 2], ['F', 2],
          ['Eb', 2], ['D/F#', 2],
          ['C#dim', 4],
          ['D7', 4],
        ],
        right: [
          // Bar 1 (Gm)
          ['G4', 0.5, 1], ['Bb4', 0.5, 2], ['D5', 0.5, 3], ['G5', 0.5, 5], ['F#5', 0.25, 4], ['G5', 0.25, 5], ['D5', 0.5, 3], ['Bb4', 0.5, 2], ['D5', 0.5, 3],
          // Bar 2 (Ebm)
          ['Eb5', 0.5, 2], ['Gb5', 0.5, 3], ['Bb5', 0.5, 5], ['Gb5', 0.5, 3], ['Eb5', 0.25, 2], ['F5', 0.25, 3], ['Gb5', 0.5, 4], ['Bb4', 0.5, 1], ['Eb5', 0.5, 2],
          // Bar 3 (Cm)
          ['C5', 0.5, 1], ['Eb5', 0.5, 2], ['G5', 0.5, 4], ['C6', 0.5, 5], ['Bb5', 0.25, 4], ['A5', 0.25, 3], ['G5', 0.5, 2], ['Eb5', 0.5, 1], ['G5', 0.5, 3],
          // Bar 4 (D7)
          ['F#5', 0.5, 2], ['A5', 0.5, 3], ['C6', 0.5, 5], ['A5', 0.5, 3], ['F#5', 0.25, 2], ['E5', 0.25, 1], ['D5', 0.25, 2], ['C5', 0.25, 1], ['A4', 0.5, 2], ['D5', 0.5, 4],
          // Bar 5 (Gm / F)
          ['G5', 0.5, 3], ['Bb5', 0.5, 4], ['D6', 0.5, 5], ['Bb5', 0.5, 4], ['A5', 0.5, 3], ['C6', 0.5, 5], ['F5', 0.5, 1], ['A5', 0.5, 3],
          // Bar 6 (Eb / D/F#)
          ['G5', 0.5, 3], ['Bb5', 0.5, 5], ['Eb5', 0.5, 1], ['G5', 0.5, 3], ['F#5', 0.5, 2], ['A5', 0.5, 4], ['D5', 0.5, 1], ['F#5', 0.5, 3],
          // Bar 7 (C#dim)
          ['E5', 0.5, 1], ['G5', 0.5, 2], ['Bb5', 0.5, 4], ['C#6', 0.5, 5], ['Bb5', 0.5, 4], ['G5', 0.5, 2], ['E5', 0.5, 1], ['G5', 0.5, 2],
          // Bar 8 (D7)
          ['F#5', 0.25, 1], ['G5', 0.25, 2], ['A5', 0.25, 3], ['Bb5', 0.25, 4], ['C6', 0.25, 1], ['D6', 0.25, 2], ['Eb6', 0.25, 3], ['F#6', 0.25, 5], ['D6', 1, 3], ['A5', 0.5, 2], ['F#5', 0.5, 1],
        ],
      },
      chorusFinal: {
        label: 'Wielki finał: Triumf Imperium',
        style: 'rock',
        chords: [
          ['Gm', 4],
          ['Eb', 2], ['Gm', 2],
          ['Gm', 4],
          ['Ebm', 2], ['Gm', 2],
          ['Gm', 4],
          ['Cm', 2], ['C#dim', 2],
          ['Ebm', 2], ['D7', 2],
          ['Gm', 4],
        ],
        right: [
          // Bar 1 (Gm)
          ['G5', 1, 3], ['G5', 1, 3], ['G5', 1, 3], ['Eb5', 0.75, 1], ['Bb5', 0.25, 5],
          // Bar 2 (Eb / Gm)
          ['G5', 1, 3], ['Eb5', 0.75, 1], ['Bb5', 0.25, 5], ['G5', 2, 3],
          // Bar 3 (Gm)
          ['D6', 1, 4], ['D6', 1, 4], ['D6', 1, 4], ['Eb6', 0.75, 5], ['Bb5', 0.25, 2],
          // Bar 4 (Ebm / Gm)
          ['Gb5', 1, 2], ['Eb5', 0.75, 1], ['Bb5', 0.25, 5], ['G5', 2, 3],
          // Bar 5 (Gm)
          ['G6', 1, 5], ['G5', 0.75, 1], ['G5', 0.25, 1], ['G6', 1, 5], ['F#6', 0.75, 4], ['F6', 0.25, 3],
          // Bar 6 (Cm / C#dim)
          ['Eb6', 1, 3], ['C6', 0.5, 1], ['G5', 0.5, 2], ['Bb5', 1, 3], ['C#6', 0.75, 4], ['E6', 0.25, 5],
          // Bar 7 (Ebm / D7)
          ['Gb6', 1, 5], ['Eb6', 0.75, 3], ['Bb5', 0.25, 1], ['D6', 1, 4], ['F#6', 0.75, 5], ['D6', 0.25, 3],
          // Bar 8 (Gm)
          ['G6', 1.5, 5], ['D6', 0.5, 3], ['Bb5', 0.5, 2], ['D6', 0.5, 3], ['G6', 1, 5],
        ],
      },
      outro: {
        label: 'Koda: Ciemna Strona',
        style: 'rock',
        chords: [
          ['Gm', 2], ['Ebm', 2],
          ['Gm', 2], ['Ebm', 2],
          ['Cm', 2], ['D7', 2],
          ['Gm', 4],
        ],
        right: [
          // Bar 1 (Gm / Ebm)
          ['G5', 1, 4], ['D5', 1, 2], ['Gb5', 1, 3], ['Bb4', 1, 1],
          // Bar 2 (Gm / Ebm)
          ['G5', 0.75, 4], ['D5', 0.25, 2], ['Bb4', 1, 1], ['Eb5', 0.75, 3], ['Bb4', 0.25, 1], ['Gb4', 1, 2],
          // Bar 3 (Cm / D7)
          ['G4', 1, 2], ['C5', 0.75, 4], ['Eb5', 0.25, 5], ['D5', 1, 4], ['F#4', 0.75, 1], ['A4', 0.25, 2],
          // Bar 4 (Gm)
          ['G4', 1, 1], ['G4', 1, 1], ['G5', 2, 5],
        ],
      },
    },
    forms: {
      1: [
        { part: 'base1', label: 'Temat główny (fragment)', intensity: 0 },
      ],
      2: [
        { part: 'base1', label: 'Temat główny', intensity: 1 },
        { part: 'base2', label: 'Kontrast (wysokie G5)', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp marszowy', intensity: 0 },
        { part: 'base1', label: 'Temat główny', intensity: 1 },
        { part: 'base2', label: 'Kontrast (wysokie G5)', intensity: 1 },
        { part: 'verse2', label: 'Rozwinięcie i fanfara', intensity: 2 },
        { part: 'outro', label: 'Koda', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp: Marsz Imperium', intensity: 0 },
        { part: 'base1', label: 'Temat główny I', intensity: 1 },
        { part: 'base2', label: 'Kontrast I', intensity: 2 },
        { part: 'verse2', label: 'Rozwinięcie i fanfara', intensity: 2 },
        { part: 'base2', label: 'Kontrast II', intensity: 2 },
        { part: 'bridge', label: 'Mostek: Marsz w cieniu', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał', intensity: 3 },
        { part: 'outro', label: 'Koda', intensity: 1 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Temat główny I', intensity: 1 },
        { part: 'base2', label: 'Kontrast I', intensity: 2 },
        { part: 'verse2', label: 'Rozwinięcie i fanfara', intensity: 2 },
        { part: 'base2', label: 'Kontrast II', intensity: 3 },
        { part: 'bridge', label: 'Mostek: Marsz w cieniu', intensity: 2 },
        { part: 'solo', label: 'Solo koncertowe', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 2 },
      ],
    },
  },

  // ── 2. Nino Rota — Ojciec Chrzestny (Speak Softly Love) ────────────────────
  'rota-ojciec-chrzestny': {
    defaultTier: 2,
    style: 'ballad',
    tierBpms: { 1: 72, 2: 78, 3: 82, 4: 84, 5: 88 },
    tierDescriptions: {
      1: 'Nastrojowy fragment głównego motywu sycylijskiego z prostym basem w spokojnym tempie.',
      2: 'Klasyczne zestawienie tematu A i refrenu „Speak Softly Love” z płynnym akompaniamentem balladowym.',
      3: 'Rozszerzony układ ze wstępem arpeggio, śpiewną wariacją tematu i wyciszonym zakończeniem.',
      4: 'Pełna ballada filmowa z lirycznym mostkiem w C-dur, barwą akordu neapolitańskiego i kulminacją.',
      5: 'Wersja koncertowa z romantyczną kadencją, pełnymi trójdźwiękami, oktawami i bogatym akompaniamentem.',
    },
    parts: {
      intro: {
        label: 'Wstęp: Sycylijska mandolina',
        style: 'arpeggio',
        chords: [
          ['Am', 4],
          ['Dm', 4],
          ['Fmaj7', 4],
          ['E7', 4],
        ],
        right: [
          // Bar 1 (Am)
          ['E5', 1.5, 5], ['C5', 0.5, 3], ['A4', 1, 1], ['B4', 0.5, 2], ['C5', 0.5, 3],
          // Bar 2 (Dm)
          ['D5', 1.5, 4], ['F5', 0.5, 5], ['E5', 0.5, 4], ['D5', 0.5, 3], ['A4', 1, 1],
          // Bar 3 (Fmaj7)
          ['C5', 1, 3], ['A4', 0.5, 1], ['C5', 0.5, 3], ['E5', 1, 5], ['D5', 0.5, 4], ['C5', 0.5, 3],
          // Bar 4 (E7)
          ['B4', 2, 4], ['G#4', 1, 2], ['E4', 1, 1],
        ],
      },
      verse2: {
        label: 'Temat A (wariacja śpiewna)',
        style: 'ballad',
        chords: [
          ['Am', 4],
          ['Am/G', 4],
          ['Dm', 4],
          ['E7', 4],
          ['Am', 4],
          ['A7', 4],
          ['Dm', 2], ['Bb', 2],
          ['E7', 2], ['Am', 2],
        ],
        right: [
          // Bar 1 (Am)
          ['E5', 0.5, 1], ['A5', 0.5, 3], ['C6', 1, 5], ['B5', 0.5, 4], ['A5', 0.5, 3], ['C6', 0.5, 5], ['A5', 0.5, 3],
          // Bar 2 (Am/G)
          ['B5', 0.5, 4], ['A5', 0.5, 3], ['G5', 1, 2], ['E5', 1, 1], ['G5', 0.5, 2], ['A5', 0.5, 3],
          // Bar 3 (Dm)
          ['F5', 1, 2], ['A5', 0.5, 4], ['D6', 0.5, 5], ['C6', 0.5, 4], ['B5', 0.5, 3], ['A5', 1, 2],
          // Bar 4 (E7)
          ['G#5', 1.5, 3], ['B5', 0.5, 5], ['E5', 1, 1], ['G#5', 0.5, 3], ['B5', 0.5, 5],
          // Bar 5 (Am)
          ['C6', 1, 5], ['B5', 0.5, 4], ['A5', 0.5, 3], ['E5', 1, 1], ['A5', 0.5, 3], ['C6', 0.5, 5],
          // Bar 6 (A7)
          ['C#6', 1, 4], ['E6', 0.5, 5], ['D6', 0.5, 4], ['C#6', 0.5, 3], ['B5', 0.5, 2], ['A5', 0.5, 1], ['G5', 0.5, 2],
          // Bar 7 (Dm / Bb)
          ['F5', 1, 2], ['A5', 0.5, 4], ['G5', 0.5, 3], ['Bb5', 1, 5], ['F5', 0.5, 2], ['D5', 0.5, 1],
          // Bar 8 (E7 / Am)
          ['E5', 0.5, 1], ['G#5', 0.5, 3], ['B5', 0.5, 5], ['G#5', 0.5, 3], ['A5', 2, 4],
        ],
      },
      bridge: {
        label: 'Mostek: Światło nad Palermo',
        style: 'arpeggio',
        chords: [
          ['G7', 4],
          ['C', 4],
          ['Fmaj7', 4],
          ['C/E', 4],
          ['Dm7', 4],
          ['Am', 4],
          ['Bb', 4],
          ['E7', 4],
        ],
        right: [
          // Bar 1 (G7)
          ['G5', 1.5, 4], ['F5', 0.5, 3], ['D5', 1, 1], ['F5', 0.5, 3], ['G5', 0.5, 4],
          // Bar 2 (C)
          ['E5', 1.5, 2], ['G5', 0.5, 4], ['C6', 1, 5], ['B5', 0.5, 4], ['G5', 0.5, 2],
          // Bar 3 (Fmaj7)
          ['A5', 1.5, 4], ['G5', 0.5, 3], ['F5', 0.5, 2], ['E5', 0.5, 1], ['A5', 1, 4],
          // Bar 4 (C/E)
          ['G5', 2, 3], ['E5', 1, 1], ['G5', 0.5, 3], ['A5', 0.5, 4],
          // Bar 5 (Dm7)
          ['F5', 1.5, 2], ['E5', 0.5, 1], ['D5', 1, 1], ['F5', 0.5, 2], ['A5', 0.5, 4],
          // Bar 6 (Am)
          ['E5', 1.5, 1], ['A5', 0.5, 3], ['C6', 1, 5], ['B5', 0.5, 4], ['A5', 0.5, 3],
          // Bar 7 (Bb)
          ['Bb5', 1.5, 5], ['A5', 0.5, 4], ['F5', 1, 2], ['D5', 0.5, 1], ['F5', 0.5, 2],
          // Bar 8 (E7)
          ['E5', 1, 1], ['G#5', 1, 2], ['B5', 1, 4], ['D6', 0.5, 5], ['B5', 0.5, 4],
        ],
      },
      solo: {
        label: 'Solo koncertowe: Kadencja włoska',
        style: 'arpeggio',
        chords: [
          ['Am', 4],
          ['Dm', 4],
          ['G7', 4],
          ['Cmaj7', 4],
          ['Fmaj7', 4],
          ['Bm7b5', 4],
          ['Esus4', 2], ['E7', 2],
          ['Am', 2], ['E7', 2],
        ],
        right: [
          // Bar 1 (Am)
          ['E5', 0.5, 1], ['A5', 0.5, 2], ['C6', 0.5, 4], ['B5', 0.25, 3], ['A5', 0.25, 2], ['C6', 0.5, 4], ['E6', 0.5, 5], ['C6', 0.5, 3], ['A5', 0.5, 2],
          // Bar 2 (Dm)
          ['F5', 0.5, 1], ['A5', 0.5, 2], ['D6', 0.5, 4], ['C6', 0.25, 3], ['B5', 0.25, 2], ['A5', 0.5, 1], ['D6', 0.5, 4], ['F6', 0.5, 5], ['D6', 0.5, 4],
          // Bar 3 (G7)
          ['B5', 0.5, 3], ['D6', 0.5, 5], ['F5', 0.5, 1], ['G5', 0.5, 2], ['B5', 0.5, 3], ['D6', 0.5, 5], ['B5', 0.5, 3], ['G5', 0.5, 1],
          // Bar 4 (Cmaj7)
          ['E5', 0.5, 1], ['G5', 0.5, 2], ['B5', 0.5, 3], ['E6', 0.5, 5], ['D6', 0.5, 4], ['C6', 0.5, 3], ['B5', 0.5, 2], ['G5', 0.5, 1],
          // Bar 5 (Fmaj7)
          ['A5', 0.5, 2], ['C6', 0.5, 4], ['E6', 0.5, 5], ['C6', 0.5, 4], ['A5', 0.25, 3], ['G5', 0.25, 2], ['F5', 0.25, 1], ['E5', 0.25, 2], ['F5', 0.5, 1], ['A5', 0.5, 3],
          // Bar 6 (Bm7b5)
          ['D5', 0.5, 1], ['F5', 0.5, 2], ['A5', 0.5, 3], ['B5', 0.5, 4], ['D6', 0.5, 5], ['B5', 0.5, 4], ['A5', 0.5, 3], ['F5', 0.5, 1],
          // Bar 7 (Esus4 / E7)
          ['E5', 0.25, 1], ['A5', 0.25, 2], ['B5', 0.25, 3], ['E6', 0.25, 5], ['D6', 0.5, 4], ['A5', 0.5, 2], ['G#5', 0.25, 1], ['B5', 0.25, 2], ['D6', 0.25, 3], ['F6', 0.25, 5], ['E6', 0.5, 4], ['B5', 0.5, 2],
          // Bar 8 (Am / E7)
          ['C6', 0.5, 4], ['A5', 0.5, 2], ['E5', 0.5, 1], ['A5', 0.5, 3], ['G#5', 0.5, 2], ['B5', 0.5, 4], ['E5', 1, 1],
        ],
      },
      chorusFinal: {
        label: 'Wielki finał: Speak Softly Love',
        style: 'ballad',
        chords: [
          ['Am', 4],
          ['Dm', 4],
          ['E7', 4],
          ['Am', 4],
          ['C7', 2], ['F', 2],
          ['Dm', 2], ['Bb', 2],
          ['E7', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (Am)
          ['E5', 0.5, 1], ['A5', 0.5, 2], ['C6', 1, 4], ['B5', 0.5, 3], ['A5', 0.5, 2], ['C6', 0.5, 4], ['B5', 0.5, 3],
          // Bar 2 (Dm)
          ['A5', 1, 2], ['F5', 0.5, 1], ['A5', 0.5, 2], ['D6', 1, 5], ['C6', 0.5, 4], ['B5', 0.5, 3],
          // Bar 3 (E7)
          ['D5', 0.5, 1], ['F5', 0.5, 2], ['G#5', 0.5, 3], ['B5', 1.5, 4], ['D6', 0.5, 5], ['B5', 0.5, 4],
          // Bar 4 (Am)
          ['E5', 0.5, 1], ['A5', 0.5, 2], ['C6', 0.5, 3], ['E6', 1.5, 5], ['D6', 0.5, 4], ['C6', 0.5, 3],
          // Bar 5 (C7 / F)
          ['Bb5', 1, 4], ['A5', 0.5, 3], ['G5', 0.5, 2], ['A5', 1, 3], ['C6', 0.5, 5], ['A5', 0.5, 3],
          // Bar 6 (Dm / Bb)
          ['F5', 1, 2], ['A5', 0.5, 4], ['D6', 0.5, 5], ['Bb5', 1, 4], ['A5', 0.5, 3], ['F5', 0.5, 2],
          // Bar 7 (E7)
          ['E5', 0.5, 1], ['G#5', 0.5, 2], ['B5', 1, 4], ['E6', 1, 5], ['D6', 0.5, 4], ['B5', 0.5, 3],
          // Bar 8 (Am)
          ['A5', 1, 2], ['C6', 1, 3], ['E6', 2, 5],
        ],
      },
      outro: {
        label: 'Koda: Zmierzch na Sycylii',
        style: 'arpeggio',
        chords: [
          ['Dm', 4],
          ['Bb', 2], ['E7', 2],
          ['Am', 4],
          ['Am', 4],
        ],
        right: [
          // Bar 1 (Dm)
          ['F5', 1, 3], ['D5', 1, 1], ['A5', 1, 5], ['F5', 1, 3],
          // Bar 2 (Bb / E7)
          ['D5', 1, 3], ['Bb4', 1, 1], ['B4', 1, 2], ['G#4', 1, 1],
          // Bar 3 (Am)
          ['A4', 1, 1], ['C5', 0.5, 3], ['B4', 0.5, 2], ['A4', 1, 1], ['E5', 1, 5],
          // Bar 4 (Am)
          ['C5', 1, 3], ['A4', 3, 1],
        ],
      },
    },
    forms: {
      1: [
        { part: 'base1', label: 'Temat A (fragment)', intensity: 0 },
      ],
      2: [
        { part: 'base1', label: 'Temat A', intensity: 1 },
        { part: 'base2', label: 'Refren (Speak Softly Love)', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp: Sycylijska mandolina', intensity: 0 },
        { part: 'base1', label: 'Temat A', intensity: 1 },
        { part: 'base2', label: 'Refren (Speak Softly Love)', intensity: 1 },
        { part: 'verse2', label: 'Temat A (wariacja śpiewna)', intensity: 2 },
        { part: 'outro', label: 'Koda', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp: Sycylijska mandolina', intensity: 0 },
        { part: 'base1', label: 'Temat A', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Temat A (wariacja śpiewna)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek: Światło nad Palermo', intensity: 2 },
        { part: 'chorusFinal', label: 'Refren finałowy', intensity: 3 },
        { part: 'outro', label: 'Koda', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Temat A', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Temat A (wariacja śpiewna)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek: Światło nad Palermo', intensity: 2 },
        { part: 'solo', label: 'Solo koncertowe', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
  },

  // ── 3. James Horner — My Heart Will Go On (Titanic) ────────────────────────
  'horner-titanic': {
    defaultTier: 2,
    style: 'ballad',
    tierBpms: { 1: 80, 2: 88, 3: 92, 4: 96, 5: 100 },
    tierDescriptions: {
      1: 'Delikatny fragment zwrotki w C-dur z pojedynczymi dźwiękami basu — idealny na start.',
      2: 'Rozpoznawalna zwrotka i refren z płynącym, łagodnym akompaniamentem ćwierćnutowym.',
      3: 'Rozszerzona ballada ze zwiewnym wstępem, drugą zwrotką w wyższym rejestrze i spokojną kodą.',
      4: 'Pełna aranżacja z emocjonalnym mostkiem, molową subdominantą i podniosłym refrenem finałowym.',
      5: 'Wersja koncertowa z kaskadowym solem, pełnymi akordami, szerokim arpeggio i oktawami w finale.',
    },
    parts: {
      intro: {
        label: 'Wstęp: Flet nad oceanem',
        style: 'arpeggio',
        chords: [
          ['C', 4],
          ['G/B', 4],
          ['Fmaj7', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1 (C)
          ['E5', 1.5, 3], ['G5', 0.5, 5], ['E5', 1, 3], ['C5', 0.5, 1], ['D5', 0.5, 2],
          // Bar 2 (G/B)
          ['D5', 1.5, 1], ['G5', 0.5, 3], ['B5', 1, 5], ['G5', 1, 3],
          // Bar 3 (Fmaj7)
          ['A5', 1.5, 5], ['G5', 0.5, 4], ['F5', 0.5, 3], ['E5', 0.5, 2], ['C5', 1, 1],
          // Bar 4 (G)
          ['D5', 1.5, 2], ['E5', 0.5, 3], ['F5', 1, 4], ['D5', 1, 2],
        ],
      },
      verse2: {
        label: 'Zwrotka 2 (rozwinięta)',
        style: 'ballad',
        chords: [
          ['C', 4],
          ['G/B', 4],
          ['F', 4],
          ['G', 4],
          ['Am', 4],
          ['G', 4],
          ['Fmaj7', 4],
          ['Gsus4', 2], ['G', 2],
        ],
        right: [
          // Bar 1 (C)
          ['E5', 1.5, 2], ['E5', 0.5, 2], ['E5', 0.5, 2], ['D5', 0.5, 1], ['E5', 0.5, 2], ['G5', 0.5, 4],
          // Bar 2 (G/B)
          ['D5', 1, 1], ['E5', 1, 2], ['G5', 1, 4], ['D5', 1, 1],
          // Bar 3 (F)
          ['E5', 0.5, 2], ['F5', 0.5, 3], ['G5', 1, 4], ['A5', 1, 5], ['F5', 1, 3],
          // Bar 4 (G)
          ['G5', 1.5, 4], ['F5', 0.5, 3], ['D5', 1, 1], ['G5', 1, 4],
          // Bar 5 (Am)
          ['E5', 1, 1], ['A5', 1, 3], ['C6', 1, 5], ['B5', 0.5, 4], ['A5', 0.5, 3],
          // Bar 6 (G)
          ['G5', 1.5, 2], ['A5', 0.5, 3], ['B5', 1, 4], ['G5', 1, 2],
          // Bar 7 (Fmaj7)
          ['A5', 1, 4], ['G5', 0.5, 3], ['F5', 0.5, 2], ['E5', 1, 1], ['F5', 0.5, 2], ['A5', 0.5, 4],
          // Bar 8 (Gsus4 / G)
          ['G5', 0.5, 2], ['C6', 1.5, 5], ['B5', 1, 4], ['G5', 1, 2],
        ],
      },
      bridge: {
        label: 'Mostek: Bez lęku',
        style: 'ballad',
        chords: [
          ['Am', 4],
          ['G/B', 4],
          ['Fmaj7', 4],
          ['C/E', 4],
          ['Dm7', 4],
          ['Fm', 4],
          ['Gsus4', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1 (Am)
          ['C6', 2, 5], ['B5', 1, 4], ['A5', 1, 3],
          // Bar 2 (G/B)
          ['G5', 1.5, 2], ['A5', 0.5, 3], ['B5', 1, 4], ['D6', 1, 5],
          // Bar 3 (Fmaj7)
          ['C6', 1.5, 4], ['A5', 0.5, 2], ['F5', 1, 1], ['A5', 0.5, 2], ['C6', 0.5, 4],
          // Bar 4 (C/E)
          ['G5', 2, 2], ['E5', 1, 1], ['G5', 0.5, 2], ['C6', 0.5, 5],
          // Bar 5 (Dm7)
          ['D6', 1.5, 5], ['C6', 0.5, 4], ['A5', 1, 2], ['F5', 0.5, 1], ['A5', 0.5, 2],
          // Bar 6 (Fm)
          ['Ab5', 1.5, 3], ['G5', 0.5, 2], ['F5', 1, 1], ['Ab5', 0.5, 3], ['C6', 0.5, 5],
          // Bar 7 (Gsus4)
          ['C6', 1.5, 4], ['D6', 0.5, 5], ['C6', 1, 4], ['G5', 1, 2],
          // Bar 8 (G)
          ['B5', 1, 2], ['C6', 0.5, 3], ['D6', 0.5, 4], ['E6', 1, 5], ['D6', 1, 4],
        ],
      },
      solo: {
        label: 'Solo koncertowe: Fala oceanu',
        style: 'arpeggio',
        chords: [
          ['Am', 4],
          ['G', 4],
          ['F', 4],
          ['G', 4],
          ['C', 4],
          ['G/B', 4],
          ['Dm7', 4],
          ['G', 4],
        ],
        right: [
          // Bar 1 (Am)
          ['E5', 0.5, 1], ['A5', 0.5, 2], ['C6', 0.5, 4], ['E6', 0.5, 5], ['D6', 0.5, 4], ['C6', 0.5, 3], ['A5', 0.5, 2], ['C6', 0.5, 4],
          // Bar 2 (G)
          ['B5', 0.5, 3], ['D6', 0.5, 5], ['G5', 0.5, 1], ['B5', 0.5, 2], ['D6', 0.5, 3], ['G6', 0.5, 5], ['D6', 0.5, 3], ['B5', 0.5, 2],
          // Bar 3 (F)
          ['A5', 0.5, 2], ['C6', 0.5, 3], ['F6', 0.5, 5], ['E6', 0.25, 4], ['D6', 0.25, 3], ['C6', 0.5, 2], ['A5', 0.5, 1], ['F5', 0.5, 2], ['A5', 0.5, 3],
          // Bar 4 (G)
          ['G5', 0.5, 1], ['B5', 0.5, 2], ['D6', 0.5, 4], ['C6', 0.25, 3], ['B5', 0.25, 2], ['A5', 0.5, 1], ['B5', 0.5, 2], ['D6', 0.5, 4], ['G5', 0.5, 1],
          // Bar 5 (C)
          ['C5', 0.5, 1], ['E5', 0.5, 2], ['G5', 0.5, 3], ['C6', 0.25, 1], ['D6', 0.25, 2], ['E6', 0.5, 3], ['G6', 0.5, 5], ['E6', 0.5, 4], ['C6', 0.5, 2],
          // Bar 6 (G/B)
          ['D6', 0.5, 4], ['B5', 0.5, 2], ['G5', 0.5, 1], ['B5', 0.5, 2], ['D6', 0.5, 3], ['F6', 0.5, 5], ['E6', 0.5, 4], ['D6', 0.5, 3],
          // Bar 7 (Dm7)
          ['C6', 0.5, 4], ['A5', 0.5, 2], ['F5', 0.5, 1], ['A5', 0.5, 2], ['C6', 0.5, 3], ['D6', 0.5, 4], ['F6', 0.5, 5], ['D6', 0.5, 4],
          // Bar 8 (G)
          ['G5', 0.25, 1], ['A5', 0.25, 2], ['B5', 0.25, 3], ['C6', 0.25, 1], ['D6', 0.25, 2], ['E6', 0.25, 3], ['F6', 0.25, 4], ['G6', 0.25, 5], ['D6', 1, 3], ['B5', 1, 2],
        ],
      },
      chorusFinal: {
        label: 'Wielki finał: Near, far',
        style: 'ballad',
        chords: [
          ['Am', 4],
          ['G', 4],
          ['F', 4],
          ['G', 4],
          ['Am', 4],
          ['G/B', 4],
          ['F', 4],
          ['C', 4],
        ],
        right: [
          // Bar 1 (Am)
          ['E5', 1.5, 1], ['G5', 0.5, 2], ['A5', 1, 3], ['C6', 1, 5],
          // Bar 2 (G)
          ['B5', 1.5, 3], ['G5', 0.5, 1], ['D6', 1, 5], ['B5', 1, 3],
          // Bar 3 (F)
          ['A5', 1, 4], ['G5', 0.5, 3], ['F5', 0.5, 2], ['E5', 0.5, 1], ['F5', 0.5, 2], ['A5', 1, 4],
          // Bar 4 (G)
          ['G5', 1.5, 2], ['F5', 0.5, 1], ['G5', 1, 2], ['D6', 1, 5],
          // Bar 5 (Am)
          ['E6', 2, 5], ['D6', 0.5, 4], ['C6', 0.5, 3], ['A5', 1, 2],
          // Bar 6 (G/B)
          ['D6', 1.5, 4], ['E6', 0.5, 5], ['D6', 1, 4], ['B5', 1, 2],
          // Bar 7 (F)
          ['C6', 1, 4], ['A5', 0.5, 2], ['C6', 0.5, 4], ['E6', 0.5, 5], ['D6', 0.5, 4], ['C6', 0.5, 3], ['A5', 0.5, 2],
          // Bar 8 (C)
          ['G5', 1, 1], ['E6', 1, 5], ['C6', 2, 3],
        ],
      },
      outro: {
        label: 'Koda: Na zawsze w sercu',
        style: 'arpeggio',
        chords: [
          ['Fmaj7', 4],
          ['C/E', 4],
          ['Gsus4', 2], ['G', 2],
          ['C', 4],
        ],
        right: [
          // Bar 1 (Fmaj7)
          ['A5', 1.5, 5], ['G5', 0.5, 4], ['F5', 1, 3], ['E5', 1, 2],
          // Bar 2 (C/E)
          ['G5', 1.5, 4], ['E5', 0.5, 2], ['C5', 1, 1], ['E5', 1, 2],
          // Bar 3 (Gsus4 / G)
          ['F5', 1, 4], ['E5', 1, 3], ['D5', 1, 2], ['G4', 1, 1],
          // Bar 4 (C)
          ['E5', 1, 4], ['C5', 3, 2],
        ],
      },
    },
    forms: {
      1: [
        { part: 'base1', label: 'Zwrotka (fragment)', intensity: 0 },
      ],
      2: [
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp: Flet nad oceanem', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2 (rozwinięta)', intensity: 2 },
        { part: 'outro', label: 'Koda', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp: Flet nad oceanem', intensity: 0 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (rozwinięta)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek: Bez lęku', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał', intensity: 3 },
        { part: 'outro', label: 'Koda', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Zwrotka 1', intensity: 1 },
        { part: 'base2', label: 'Refren 1', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (rozwinięta)', intensity: 2 },
        { part: 'base2', label: 'Refren 2', intensity: 2 },
        { part: 'bridge', label: 'Mostek: Bez lęku', intensity: 2 },
        { part: 'solo', label: 'Solo: Fala oceanu', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
  },

  // ── 4. Yiruma — River Flows in You ─────────────────────────────────────────
  'yiruma-river-flows-in-you': {
    defaultTier: 3,
    style: 'arpeggio',
    tierBpms: { 1: 62, 2: 66, 3: 70, 4: 72, 5: 74 },
    tierDescriptions: {
      1: 'Krystaliczny fragment otwierającego motywu w A-dur z prostym basem i wolnym tempem nauki.',
      2: 'Dwie główne sekcje utworu z czytelną melodią i równym, płynącym akompaniamentem.',
      3: 'Rozszerzona miniatura fortepianowa ze wstępem, ozdobną wariacją tematu i delikatną kodą.',
      4: 'Pełna kompozycja z falującym ósemkowym arpeggio w lewej ręce, refleksyjnym mostkiem i finałem.',
      5: 'Wersja koncertowa z kaskadą szesnastek, szeroką harmonią i świetlistymi oktawami w kulminacji.',
    },
    parts: {
      intro: {
        label: 'Wstęp: Pierwsze krople',
        style: 'arpeggio',
        chords: [
          ['F#m', 4],
          ['Dmaj7', 4],
          ['A', 4],
          ['E', 4],
        ],
        right: [
          // Bar 1 (F#m)
          ['A5', 0.5, 4], ['G#5', 0.5, 3], ['A5', 0.5, 4], ['E5', 0.5, 1], ['A5', 1, 3], ['C#6', 1, 5],
          // Bar 2 (Dmaj7)
          ['D5', 0.5, 1], ['A5', 0.5, 3], ['C#6', 1, 5], ['A5', 1, 3], ['F#5', 1, 2],
          // Bar 3 (A)
          ['E5', 0.5, 1], ['A5', 0.5, 3], ['B5', 0.5, 4], ['C#6', 0.5, 5], ['E5', 1, 1], ['A5', 1, 3],
          // Bar 4 (E)
          ['G#5', 1, 4], ['E5', 0.5, 2], ['B4', 0.5, 1], ['E5', 1, 2], ['G#5', 1, 4],
        ],
      },
      verse2: {
        label: 'Temat B: Rzeka płynie',
        style: 'arpeggio',
        chords: [
          ['F#m', 4],
          ['D', 4],
          ['A', 4],
          ['E', 4],
          ['F#m7', 4],
          ['Dmaj7', 4],
          ['A/C#', 4],
          ['E', 4],
        ],
        right: [
          // Bar 1 (F#m)
          ['A4', 0.5, 1], ['C#5', 0.5, 2], ['E5', 0.5, 3], ['A5', 0.5, 5], ['G#5', 0.25, 4], ['A5', 0.25, 5], ['E5', 0.5, 2], ['C#5', 1, 1],
          // Bar 2 (D)
          ['F#5', 0.5, 2], ['A5', 0.5, 3], ['D6', 0.5, 5], ['C#6', 0.25, 4], ['B5', 0.25, 3], ['A5', 0.5, 2], ['F#5', 0.5, 1], ['A5', 1, 3],
          // Bar 3 (A)
          ['E5', 0.5, 1], ['A5', 0.5, 3], ['C#6', 0.5, 5], ['B5', 0.5, 4], ['A5', 0.5, 3], ['E5', 0.5, 1], ['A5', 1, 3],
          // Bar 4 (E)
          ['G#5', 0.5, 3], ['B5', 0.5, 5], ['E5', 0.5, 1], ['G#5', 0.5, 3], ['B5', 1, 5], ['E5', 1, 1],
          // Bar 5 (F#m7)
          ['A5', 0.25, 4], ['G#5', 0.25, 3], ['A5', 0.5, 4], ['E5', 0.5, 1], ['A5', 0.25, 4], ['B5', 0.25, 5], ['A5', 0.5, 4], ['G#5', 0.5, 3], ['E5', 0.5, 1], ['F#5', 0.5, 2],
          // Bar 6 (Dmaj7)
          ['D5', 0.5, 1], ['F#5', 0.5, 2], ['A5', 0.25, 3], ['B5', 0.25, 4], ['C#6', 0.5, 5], ['A5', 0.5, 3], ['F#5', 0.5, 2], ['D5', 0.5, 1], ['E5', 0.5, 2],
          // Bar 7 (A/C#)
          ['E5', 0.5, 1], ['A5', 0.5, 3], ['B5', 0.25, 4], ['C#6', 0.25, 5], ['A5', 0.5, 3], ['E5', 0.5, 2], ['C#5', 0.5, 1], ['E5', 0.5, 2], ['A5', 0.5, 4],
          // Bar 8 (E)
          ['G#5', 0.5, 2], ['B5', 0.5, 3], ['E6', 1, 5], ['D6', 0.5, 4], ['C#6', 0.5, 3], ['B5', 1, 2],
        ],
      },
      bridge: {
        label: 'Mostek: Nurt i zaduma',
        style: 'arpeggio',
        chords: [
          ['Bm7', 4],
          ['C#m7', 4],
          ['Dmaj7', 4],
          ['E', 4],
          ['Bm7', 4],
          ['F#m/E', 4],
          ['Dm', 4],
          ['Esus4', 2], ['E', 2],
        ],
        right: [
          // Bar 1 (Bm7)
          ['D5', 1, 1], ['F#5', 0.5, 2], ['A5', 0.5, 4], ['B5', 1, 5], ['A5', 0.5, 4], ['F#5', 0.5, 2],
          // Bar 2 (C#m7)
          ['E5', 1, 1], ['G#5', 0.5, 2], ['B5', 0.5, 4], ['C#6', 1, 5], ['B5', 0.5, 4], ['G#5', 0.5, 2],
          // Bar 3 (Dmaj7)
          ['F#5', 1, 1], ['A5', 0.5, 2], ['C#6', 0.5, 4], ['D6', 1, 5], ['C#6', 0.5, 4], ['A5', 0.5, 2],
          // Bar 4 (E)
          ['G#5', 1.5, 3], ['A5', 0.5, 4], ['B5', 1, 5], ['E5', 1, 1],
          // Bar 5 (Bm7)
          ['F#5', 1, 1], ['B5', 0.5, 3], ['D6', 0.5, 5], ['C#6', 0.5, 4], ['B5', 0.5, 3], ['A5', 1, 2],
          // Bar 6 (F#m/E)
          ['A5', 1, 4], ['F#5', 0.5, 3], ['C#5', 0.5, 1], ['F#5', 1, 3], ['A5', 1, 4],
          // Bar 7 (Dm)
          ['F5', 1, 1], ['A5', 0.5, 2], ['D6', 0.5, 5], ['C6', 0.5, 4], ['A5', 0.5, 2], ['F5', 0.5, 1], ['A5', 0.5, 3],
          // Bar 8 (Esus4 / E)
          ['A5', 1, 4], ['E5', 1, 1], ['G#5', 1, 3], ['B5', 1, 5],
        ],
      },
      solo: {
        label: 'Solo koncertowe: Kaskada szesnastek',
        style: 'arpeggio',
        chords: [
          ['F#m', 4],
          ['D', 4],
          ['A', 4],
          ['E', 4],
          ['F#m7', 4],
          ['Dmaj7', 4],
          ['A', 4],
          ['E', 4],
        ],
        right: [
          // Bar 1 (F#m)
          ['A5', 0.25, 4], ['B5', 0.25, 5], ['A5', 0.25, 4], ['G#5', 0.25, 3], ['A5', 0.25, 4], ['E5', 0.25, 1], ['A5', 0.25, 2], ['C#6', 0.25, 3], ['E6', 0.5, 5], ['C#6', 0.5, 3], ['A5', 0.5, 2], ['E5', 0.5, 1],
          // Bar 2 (D)
          ['D5', 0.25, 1], ['F#5', 0.25, 2], ['A5', 0.25, 3], ['D6', 0.25, 5], ['C#6', 0.25, 4], ['A5', 0.25, 3], ['F#5', 0.25, 2], ['A5', 0.25, 3], ['D6', 0.5, 5], ['A5', 0.5, 3], ['F#5', 0.5, 2], ['D5', 0.5, 1],
          // Bar 3 (A)
          ['E5', 0.25, 1], ['A5', 0.25, 2], ['B5', 0.25, 3], ['C#6', 0.25, 4], ['E6', 0.25, 5], ['C#6', 0.25, 4], ['B5', 0.25, 3], ['A5', 0.25, 2], ['C#6', 0.5, 4], ['A5', 0.5, 2], ['E5', 0.5, 1], ['A5', 0.5, 3],
          // Bar 4 (E)
          ['G#5', 0.25, 2], ['B5', 0.25, 3], ['E6', 0.25, 5], ['B5', 0.25, 3], ['G#5', 0.25, 2], ['E5', 0.25, 1], ['G#5', 0.25, 2], ['B5', 0.25, 3], ['E6', 0.5, 5], ['D6', 0.5, 4], ['C#6', 0.5, 3], ['B5', 0.5, 2],
          // Bar 5 (F#m7)
          ['A5', 0.25, 3], ['G#5', 0.25, 2], ['F#5', 0.25, 1], ['A5', 0.25, 2], ['C#6', 0.25, 3], ['E6', 0.25, 4], ['F#6', 0.25, 5], ['E6', 0.25, 4], ['C#6', 0.5, 3], ['A5', 0.5, 2], ['E5', 0.5, 1], ['A5', 0.5, 3],
          // Bar 6 (Dmaj7)
          ['F#5', 0.25, 1], ['A5', 0.25, 2], ['C#6', 0.25, 3], ['F#6', 0.25, 5], ['E6', 0.25, 4], ['D6', 0.25, 3], ['C#6', 0.25, 2], ['A5', 0.25, 1], ['D6', 0.5, 4], ['C#6', 0.5, 3], ['A5', 0.5, 2], ['F#5', 0.5, 1],
          // Bar 7 (A)
          ['E5', 0.25, 1], ['A5', 0.25, 2], ['C#6', 0.25, 1], ['E6', 0.25, 2], ['A6', 0.5, 5], ['G#6', 0.5, 4], ['E6', 0.5, 3], ['C#6', 0.5, 2], ['A5', 0.5, 1], ['C#6', 0.5, 3],
          // Bar 8 (E)
          ['B5', 0.25, 2], ['E6', 0.25, 4], ['G#6', 0.5, 5], ['E6', 0.5, 4], ['B5', 0.5, 2], ['G#5', 0.5, 1], ['B5', 0.5, 2], ['E6', 0.5, 4], ['B5', 0.5, 2],
        ],
      },
      chorusFinal: {
        label: 'Wielki finał: W pełnym blasku',
        style: 'ballad',
        chords: [
          ['F#m', 4],
          ['D', 4],
          ['A', 4],
          ['E', 4],
          ['F#m', 4],
          ['Dmaj7', 4],
          ['E', 4],
          ['A', 4],
        ],
        right: [
          // Bar 1 (F#m)
          ['A5', 0.5, 4], ['G#5', 0.5, 3], ['A5', 0.5, 4], ['G#5', 0.5, 3], ['A5', 0.5, 3], ['E5', 0.5, 1], ['A5', 0.5, 3], ['C#6', 0.5, 5],
          // Bar 2 (D)
          ['D6', 1, 5], ['C#6', 0.5, 4], ['A5', 0.5, 2], ['F#5', 1, 1], ['A5', 1, 3],
          // Bar 3 (A)
          ['E6', 1.5, 5], ['C#6', 0.5, 3], ['A5', 1, 2], ['B5', 0.5, 3], ['C#6', 0.5, 4],
          // Bar 4 (E)
          ['B5', 1, 3], ['G#5', 0.5, 2], ['B5', 0.5, 3], ['E6', 1, 5], ['D6', 0.5, 4], ['B5', 0.5, 3],
          // Bar 5 (F#m)
          ['A5', 0.5, 1], ['C#6', 0.5, 2], ['E6', 1, 4], ['F#6', 1, 5], ['E6', 0.5, 4], ['C#6', 0.5, 2],
          // Bar 6 (Dmaj7)
          ['D6', 1, 4], ['F#6', 0.5, 5], ['E6', 0.5, 4], ['C#6', 1, 3], ['A5', 1, 1],
          // Bar 7 (E)
          ['B5', 0.5, 2], ['C#6', 0.5, 3], ['E6', 1, 4], ['G#6', 1, 5], ['E6', 0.5, 4], ['B5', 0.5, 2],
          // Bar 8 (A)
          ['A5', 1, 1], ['C#6', 1, 2], ['E6', 2, 5],
        ],
      },
      outro: {
        label: 'Koda: Cisza nad rzeką',
        style: 'arpeggio',
        chords: [
          ['F#m', 4],
          ['Dmaj7', 4],
          ['Esus4', 2], ['E', 2],
          ['A', 4],
        ],
        right: [
          // Bar 1 (F#m)
          ['A5', 0.5, 5], ['G#5', 0.5, 4], ['A5', 0.5, 5], ['E5', 0.5, 2], ['C#5', 2, 1],
          // Bar 2 (Dmaj7)
          ['D5', 1, 1], ['A5', 1, 5], ['F#5', 1, 3], ['C#5', 1, 1],
          // Bar 3 (Esus4 / E)
          ['E5', 1, 4], ['A4', 1, 1], ['G#4', 1, 2], ['B4', 1, 3],
          // Bar 4 (A)
          ['C#5', 1, 3], ['A4', 3, 1],
        ],
      },
    },
    forms: {
      1: [
        { part: 'base1', label: 'Wstęp i temat A (fragment)', intensity: 0 },
      ],
      2: [
        { part: 'base1', label: 'Wstęp i temat A', intensity: 1 },
        { part: 'base2', label: 'Kulminacja (szesnastki)', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp: Pierwsze krople', intensity: 0 },
        { part: 'base1', label: 'Temat A', intensity: 1 },
        { part: 'base2', label: 'Kulminacja (szesnastki)', intensity: 1 },
        { part: 'verse2', label: 'Temat B: Rzeka płynie', intensity: 2 },
        { part: 'outro', label: 'Koda', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp: Pierwsze krople', intensity: 0 },
        { part: 'base1', label: 'Temat A', intensity: 1 },
        { part: 'base2', label: 'Kulminacja I', intensity: 2 },
        { part: 'verse2', label: 'Temat B: Rzeka płynie', intensity: 2 },
        { part: 'bridge', label: 'Mostek: Nurt i zaduma', intensity: 2 },
        { part: 'chorusFinal', label: 'Finał: W pełnym blasku', intensity: 3 },
        { part: 'outro', label: 'Koda', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'base1', label: 'Temat A', intensity: 1 },
        { part: 'base2', label: 'Kulminacja I', intensity: 2 },
        { part: 'verse2', label: 'Temat B: Rzeka płynie', intensity: 2 },
        { part: 'bridge', label: 'Mostek: Nurt i zaduma', intensity: 2 },
        { part: 'solo', label: 'Solo: Kaskada szesnastek', intensity: 3 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
  },
};
