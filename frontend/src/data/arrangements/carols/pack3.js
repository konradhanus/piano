/**
 * Bespoke full-length, multi-tier (T1–T5) piano arrangement blueprints for Polish Carols Pack 3:
 *  - jezus-malusienki   (Tradycyjna polska kolęda — Jezus malusieńki, a-moll, 3/4)
 *  - w-zlobie-lezy      (Piotr Skarga / Tradycyjna — W żłobie leży, G-dur, 3/4)
 *  - gdy-sliczna-panna  (Tradycyjna polska kolęda — Gdy śliczna Panna, G-dur, 3/4)
 *
 * All notes are strictly inside the Casio LK-280 61-key range (C2–C7, MIDI 36–96).
 * Every section supplies explicit `chords` + `style` so `arrangementEngine.js` grades both
 * left-hand accompaniment and right-hand chord-tone voicings smoothly from Tier 1 to Tier 5.
 */

export default {
  // ═══════════════════════════════════════════════════════════════════════════
  // 1. Tradycyjna polska kolęda — Jezus malusieńki (a-moll, 3/4)
  // ═══════════════════════════════════════════════════════════════════════════
  'jezus-malusienki': {
    defaultTier: 1,
    style: 'waltz',
    tierBpms: { 1: 72, 2: 78, 3: 82, 4: 84, 5: 88 },
    tierDescriptions: {
      1: 'Delikatny fragment pierwszej części „Jezus malusieńki” w a-moll (3/4) z pojedynczym basem na raz.',
      2: 'Pełna tradycyjna kolęda „Jezus malusieńki” i „Płacze z zimna” z łagodnym akompaniamentem walcowym.',
      3: 'Rozszerzona aranżacja ze wstępem pastorałkowym, liryczną drugą zwrotką, kodą i ciepłymi dwudźwiękami.',
      4: 'Pełna pastorałka wigilijna z kontrastującym mostkiem w C-dur, wysokim finałem i bogatą harmonią.',
      5: 'Wersja koncertowa z nokturnowym interludium ósemkowym, oktawowym finałem i rozbudowaną lewą ręką.',
    },
    forms: {
      1: [
        { part: 'verse1', label: 'Jezus malusieńki (fragment)', intensity: 0 },
      ],
      2: [
        { part: 'verse1', label: 'Jezus malusieńki', intensity: 1 },
        { part: 'chorus1', label: 'Płacze z zimna', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp pastorałkowy', intensity: 0 },
        { part: 'verse1', label: 'Jezus malusieńki', intensity: 1 },
        { part: 'chorus1', label: 'Płacze z zimna', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'outro', label: 'Wyciszająca koda', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp pastorałkowy', intensity: 0 },
        { part: 'verse1', label: 'Jezus malusieńki', intensity: 1 },
        { part: 'chorus1', label: 'Płacze z zimna', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Ciche światło w stajence)', intensity: 2 },
        { part: 'chorusFinal', label: 'Finał: Płacze z zimna', intensity: 3 },
        { part: 'outro', label: 'Koda pastorałkowa', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'verse1', label: 'Jezus malusieńki', intensity: 1 },
        { part: 'chorus1', label: 'Płacze z zimna', intensity: 2 },
        { part: 'solo', label: 'Interludium nokturnowe', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Ciche światło w stajence)', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      // 4 bars of 3/4 = 12 beats
      intro: {
        label: 'Wstęp pastorałkowy',
        style: 'waltz',
        chords: [
          ['Am', 3],
          ['Fmaj7', 3],
          ['Dm7', 3],
          ['E7', 3],
        ],
        right: [
          ['E5', 1, 3, 72], ['C5', 1, 2, 70], ['A4', 1, 1, 68],
          ['A4', 1.5, 2, 72], ['B4', 0.5, 3, 74], ['C5', 1, 4, 76],
          ['D5', 1.5, 4, 76], ['C5', 0.5, 3, 72], ['A4', 1, 2, 70],
          ['B4', 1, 3, 74], ['G#4', 1, 2, 70], ['E4', 1, 1, 68],
        ],
      },

      // 6 bars of 3/4 = 18 beats (canonical base section 1)
      verse1: {
        label: 'Jezus malusieńki',
        style: 'waltz',
        chords: [
          ['Am', 3],
          ['E', 3],
          ['E7', 3],
          ['Am', 3],
          ['E', 3],
          ['E', 3],
        ],
        right: [
          ['C5', 1, 5], ['B4', 1, 4], ['A4', 1, 3],
          ['G#4', 1, 2], ['A4', 1, 3], ['B4', 1, 4],
          ['E4', 3, 1],
          ['C5', 1, 5], ['B4', 1, 4], ['A4', 1, 3],
          ['G#4', 1, 2], ['A4', 1, 3], ['B4', 1, 4],
          ['E4', 3, 1],
        ],
      },

      // 8 bars of 3/4 = 24 beats (canonical base section 2)
      chorus1: {
        label: 'Płacze z zimna',
        style: 'waltz',
        chords: [
          ['Dm', 3],
          ['Dm', 3],
          ['C', 3],
          ['C', 3],
          ['F', 3],
          ['Dm', 3],
          ['E7', 3],
          ['Am', 3],
        ],
        right: [
          ['D4', 1, 1], ['E4', 1, 2], ['F4', 1, 3],
          ['F4', 2, 3], ['E4', 1, 2],
          ['E4', 1, 2], ['F4', 1, 3], ['G4', 1, 4],
          ['G4', 2, 4], ['F4', 1, 3],
          ['A4', 1, 5], ['G4', 1, 4], ['F4', 1, 3],
          ['E4', 2, 2], ['D4', 1, 1],
          ['E4', 1, 2], ['F4', 1, 3], ['G#4', 1, 4],
          ['A4', 3, 5],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'waltz',
        chords: [
          ['Am', 3],
          ['E/G#', 3],
          ['Am/G', 3],
          ['Fmaj7', 3],
          ['Dm7', 3],
          ['Am/E', 3],
          ['E7', 3],
          ['Am', 3],
        ],
        right: [
          ['C5', 1, 4, 82], ['D5', 0.5, 5, 84], ['C5', 0.5, 4, 82], ['B4', 0.5, 3, 80], ['A4', 0.5, 2, 78],
          ['G#4', 1, 2, 78], ['A4', 0.5, 3, 80], ['B4', 0.5, 4, 84], ['E5', 1, 5, 88],
          ['C5', 1.5, 3, 84], ['B4', 0.5, 2, 80], ['A4', 1, 1, 78],
          ['A4', 1, 2, 80], ['C5', 1, 4, 84], ['E5', 1, 5, 88],
          ['F5', 1.5, 5, 90], ['E5', 0.5, 4, 86], ['D5', 1, 3, 84],
          ['C5', 1.5, 3, 84], ['B4', 0.5, 2, 80], ['A4', 1, 1, 78],
          ['B4', 1, 3, 82], ['G#4', 0.5, 2, 78], ['A4', 0.5, 3, 80], ['B4', 1, 4, 84],
          ['A4', 2, 2, 82], ['E4', 1, 1, 76],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      bridge: {
        label: 'Mostek (Ciche światło w stajence)',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['G/B', 3],
          ['Am', 3],
          ['Fmaj7', 3],
          ['Dm7', 3],
          ['Am/E', 3],
          ['B7', 3],
          ['E7', 3],
        ],
        right: [
          ['E5', 1.5, 3, 84], ['D5', 0.5, 2, 82], ['C5', 1, 1, 80],
          ['D5', 1.5, 3, 86], ['E5', 0.5, 4, 88], ['G5', 1, 5, 90],
          ['E5', 1, 3, 88], ['C5', 1, 2, 84], ['A4', 1, 1, 80],
          ['A4', 1, 2, 82], ['C5', 1, 3, 86], ['E5', 1, 5, 90],
          ['F5', 1.5, 5, 92], ['E5', 0.5, 4, 88], ['D5', 1, 3, 86],
          ['C5', 1.5, 3, 86], ['B4', 0.5, 2, 82], ['A4', 1, 1, 80],
          ['B4', 1, 2, 84], ['D#5', 1, 4, 88], ['F#5', 1, 5, 92],
          ['E5', 1.5, 4, 92], ['D5', 0.5, 3, 88], ['B4', 1, 2, 84],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      solo: {
        label: 'Interludium nokturnowe',
        style: 'waltz',
        chords: [
          ['Am', 3],
          ['Dm7', 3],
          ['G7', 3],
          ['Cmaj7', 3],
          ['Fmaj7', 3],
          ['Dm', 3],
          ['B7', 3],
          ['E7', 3],
        ],
        right: [
          ['E5', 0.5, 2, 84], ['A5', 0.5, 5, 90], ['G#5', 0.5, 4, 88], ['A5', 0.5, 5, 90], ['E5', 0.5, 2, 84], ['C5', 0.5, 1, 80],
          ['D5', 0.5, 2, 84], ['F5', 0.5, 4, 88], ['A5', 0.5, 5, 92], ['F5', 0.5, 4, 88], ['D5', 0.5, 2, 84], ['C5', 0.5, 1, 80],
          ['B4', 0.5, 1, 82], ['D5', 0.5, 2, 84], ['G5', 0.5, 5, 90], ['F5', 0.5, 4, 88], ['D5', 0.5, 2, 84], ['B4', 0.5, 1, 80],
          ['C5', 0.5, 1, 84], ['E5', 0.5, 2, 88], ['G5', 0.5, 4, 92], ['B5', 0.5, 5, 94], ['G5', 0.5, 4, 90], ['E5', 0.5, 2, 86],
          ['F5', 0.5, 3, 88], ['A5', 0.5, 5, 94], ['E5', 0.5, 2, 88], ['C5', 0.5, 1, 84], ['A4', 0.5, 1, 80], ['C5', 0.5, 2, 84],
          ['D5', 0.5, 2, 86], ['F5', 0.5, 4, 90], ['A5', 0.5, 5, 94], ['D5', 0.5, 2, 86], ['F5', 0.5, 3, 88], ['A5', 0.5, 5, 92],
          ['F#5', 0.5, 4, 90], ['D#5', 0.5, 2, 86], ['B4', 0.5, 1, 82], ['D#5', 0.5, 2, 86], ['F#5', 0.5, 4, 90], ['A5', 0.5, 5, 94],
          ['G#5', 1, 4, 94], ['E5', 0.5, 2, 88], ['D5', 0.5, 2, 86], ['B4', 0.5, 1, 82], ['G#4', 0.5, 1, 80],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      chorusFinal: {
        label: 'Wielki finał (oktawy)',
        style: 'waltz',
        chords: [
          ['Dm', 3],
          ['Dm7', 3],
          ['C', 3],
          ['C', 3],
          ['F', 3],
          ['Dm', 3],
          ['E7', 3],
          ['Am', 3],
        ],
        right: [
          ['D5', 1, 1, 90], ['E5', 1, 2, 92], ['F5', 1, 3, 94],
          ['F5', 2, 3, 96], ['E5', 1, 2, 92],
          ['E5', 1, 2, 92], ['F5', 1, 3, 94], ['G5', 1, 4, 96],
          ['G5', 2, 4, 98], ['F5', 1, 3, 94],
          ['A5', 1, 5, 100], ['G5', 1, 4, 96], ['F5', 1, 3, 94],
          ['E5', 2, 2, 94], ['D5', 1, 1, 90],
          ['E5', 1, 2, 92], ['F5', 1, 3, 94], ['G#5', 1, 4, 98],
          ['A5', 3, 5, 102],
        ],
      },

      // 4 bars of 3/4 = 12 beats
      outro: {
        label: 'Koda pastorałkowa',
        style: 'waltz',
        chords: [
          ['Dm', 3],
          ['Am/E', 3],
          ['E7', 3],
          ['Am', 3],
        ],
        right: [
          ['F5', 1, 4, 80], ['D5', 1, 2, 76], ['A4', 1, 1, 74],
          ['C5', 1.5, 3, 78], ['B4', 0.5, 2, 74], ['A4', 1, 1, 72],
          ['B4', 1, 3, 74], ['G#4', 1, 2, 70], ['E4', 1, 1, 68],
          ['A4', 3, 2, 72],
        ],
      },
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 2. Piotr Skarga / Tradycyjna — W żłobie leży (G-dur, 3/4)
  // ═══════════════════════════════════════════════════════════════════════════
  'w-zlobie-lezy': {
    defaultTier: 2,
    style: 'waltz',
    tierBpms: { 1: 92, 2: 100, 3: 106, 4: 110, 5: 114 },
    tierDescriptions: {
      1: 'Wyrazisty motyw pierwszej części „W żłobie leży” w G-dur (3/4) z prostym basem na raz.',
      2: 'Pełna kolęda w rytmie poloneza („W żłobie leży” i „Jezusowi Chrystusowi”) z akompaniamentem 3/4.',
      3: 'Rozszerzona aranżacja z fanfarowym wstępem, drugą zwrotką, kodą i pierwszymi dwudźwiękami.',
      4: 'Pełna wersja polonezowa z uroczystym mostkiem przez e-moll, wysokim finałem i bogatą harmonią.',
      5: 'Koncertowa aranżacja z wirtuozowskim interludium ósemkowym, oktawowym finałem i pełną fakturą.',
    },
    forms: {
      1: [
        { part: 'verse1', label: 'W żłobie leży (fragment)', intensity: 0 },
      ],
      2: [
        { part: 'verse1', label: 'W żłobie leży', intensity: 1 },
        { part: 'chorus1', label: 'Jezusowi Chrystusowi', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp polonezowy', intensity: 0 },
        { part: 'verse1', label: 'W żłobie leży', intensity: 1 },
        { part: 'chorus1', label: 'Jezusowi Chrystusowi', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'outro', label: 'Koda uroczysta', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp polonezowy', intensity: 0 },
        { part: 'verse1', label: 'W żłobie leży', intensity: 1 },
        { part: 'chorus1', label: 'Jezusowi Chrystusowi', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Anielskie granie)', intensity: 2 },
        { part: 'chorusFinal', label: 'Finał: Jezusowi Chrystusowi', intensity: 3 },
        { part: 'outro', label: 'Koda uroczysta', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Fanfara koncertowa', intensity: 1 },
        { part: 'verse1', label: 'W żłobie leży', intensity: 1 },
        { part: 'chorus1', label: 'Jezusowi Chrystusowi', intensity: 2 },
        { part: 'solo', label: 'Interludium polonezowe', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Anielskie granie)', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      // 4 bars of 3/4 = 12 beats
      intro: {
        label: 'Wstęp polonezowy',
        style: 'waltz',
        chords: [
          ['G', 3],
          ['C', 3],
          ['G/D', 3],
          ['D7', 3],
        ],
        right: [
          ['G4', 0.5, 1, 84], ['B4', 0.5, 2, 86], ['D5', 1, 4, 90], ['G5', 1, 5, 94],
          ['E5', 1, 4, 92], ['C5', 0.5, 2, 86], ['D5', 0.5, 3, 88], ['E5', 1, 4, 90],
          ['D5', 1, 3, 90], ['B4', 0.5, 2, 86], ['C5', 0.5, 3, 88], ['D5', 1, 4, 90],
          ['A4', 1, 2, 86], ['F#4', 1, 1, 82], ['D4', 1, 1, 80],
        ],
      },

      // 6 bars of 3/4 = 18 beats (canonical base section 1)
      verse1: {
        label: 'W żłobie leży',
        style: 'waltz',
        chords: [
          ['G', 3],
          ['G', 3],
          ['G', 3],
          ['C', 3],
          ['D7', 3],
          ['G', 3],
        ],
        right: [
          ['D4', 0.5, 1], ['D4', 0.5, 1], ['G4', 1, 2], ['A4', 1, 3],
          ['B4', 1, 4], ['A4', 0.5, 3], ['G4', 0.5, 2], ['A4', 1, 3],
          ['B4', 2, 4], ['G4', 1, 2],
          ['C5', 1, 4], ['A4', 1, 2], ['C5', 1, 4],
          ['D5', 1, 5], ['C5', 0.5, 4], ['B4', 0.5, 3], ['A4', 1, 2],
          ['G4', 3, 1],
        ],
      },

      // 8 bars of 3/4 = 24 beats (canonical base section 2)
      chorus1: {
        label: 'Jezusowi Chrystusowi',
        style: 'waltz',
        chords: [
          ['G', 3],
          ['Em', 3],
          ['C', 3],
          ['D7', 3],
          ['G', 3],
          ['G', 3],
          ['D7', 3],
          ['G', 3],
        ],
        right: [
          ['D5', 1, 4], ['B4', 1, 2], ['C5', 1, 3],
          ['B4', 1, 2], ['E5', 1, 5], ['D5', 1, 4],
          ['C5', 1, 3], ['B4', 1, 2], ['C5', 1, 3],
          ['A4', 3, 1],
          ['D4', 0.5, 1], ['D4', 0.5, 1], ['G4', 1, 2], ['A4', 1, 3],
          ['B4', 1, 4], ['A4', 0.5, 3], ['G4', 0.5, 2], ['A4', 1, 3],
          ['B4', 1, 4], ['A4', 1, 3], ['F#4', 1, 2],
          ['G4', 3, 3],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'waltz',
        chords: [
          ['G', 3],
          ['D/F#', 3],
          ['Em', 3],
          ['Bm', 3],
          ['C', 3],
          ['G/B', 3],
          ['D7', 3],
          ['G', 3],
        ],
        right: [
          ['D5', 0.5, 2, 88], ['D5', 0.5, 2, 88], ['G5', 1, 5, 94], ['D5', 0.5, 2, 88], ['B4', 0.5, 1, 84],
          ['A4', 1, 2, 86], ['D5', 0.5, 4, 90], ['C5', 0.5, 3, 88], ['A4', 1, 2, 86],
          ['B4', 1, 2, 88], ['E5', 1, 4, 92], ['G5', 1, 5, 96],
          ['F#5', 1.5, 5, 94], ['E5', 0.5, 4, 90], ['D5', 1, 3, 88],
          ['E5', 0.5, 3, 90], ['G5', 0.5, 5, 94], ['C5', 1, 1, 86], ['E5', 1, 3, 90],
          ['D5', 1, 3, 90], ['B4', 0.5, 2, 86], ['G4', 0.5, 1, 82], ['B4', 1, 2, 86],
          ['C5', 1, 3, 88], ['A4', 0.5, 2, 84], ['F#4', 0.5, 1, 82], ['A4', 1, 2, 86],
          ['G4', 2, 1, 88], ['D5', 1, 4, 90],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      bridge: {
        label: 'Mostek (Anielskie granie)',
        style: 'waltz',
        chords: [
          ['Em', 3],
          ['Bm', 3],
          ['C', 3],
          ['G', 3],
          ['Am7', 3],
          ['G/B', 3],
          ['A7', 3],
          ['D7', 3],
        ],
        right: [
          ['E5', 1.5, 4, 90], ['D5', 0.5, 3, 86], ['B4', 1, 1, 84],
          ['D5', 1.5, 3, 88], ['B4', 0.5, 2, 84], ['F#4', 1, 1, 80],
          ['G4', 1, 1, 84], ['C5', 1, 3, 88], ['E5', 1, 5, 92],
          ['D5', 2, 4, 92], ['B4', 1, 2, 86],
          ['C5', 1, 3, 88], ['E5', 1, 5, 92], ['A4', 1, 1, 84],
          ['B4', 1, 2, 86], ['D5', 1, 3, 90], ['G5', 1, 5, 94],
          ['E5', 1, 3, 92], ['C#5', 1, 2, 88], ['G5', 1, 5, 96],
          ['F#5', 2, 4, 96], ['D5', 1, 2, 90],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      solo: {
        label: 'Interludium polonezowe',
        style: 'waltz',
        chords: [
          ['G', 3],
          ['D/F#', 3],
          ['Em', 3],
          ['Bm', 3],
          ['C', 3],
          ['G/B', 3],
          ['Am7', 3],
          ['D7', 3],
        ],
        right: [
          ['G5', 0.5, 4, 94], ['D5', 0.5, 2, 88], ['B4', 0.5, 1, 84], ['D5', 0.5, 2, 88], ['G5', 0.5, 4, 94], ['B5', 0.5, 5, 98],
          ['A5', 0.5, 5, 96], ['F#5', 0.5, 3, 90], ['D5', 0.5, 1, 86], ['F#5', 0.5, 3, 90], ['A5', 0.5, 5, 96], ['D5', 0.5, 1, 86],
          ['G5', 0.5, 4, 94], ['E5', 0.5, 2, 88], ['B4', 0.5, 1, 84], ['E5', 0.5, 2, 88], ['G5', 0.5, 4, 94], ['B5', 0.5, 5, 98],
          ['F#5', 1, 4, 94], ['D5', 0.5, 2, 88], ['B4', 0.5, 1, 84], ['D5', 0.5, 2, 88], ['F#5', 0.5, 4, 92],
          ['E5', 0.5, 3, 90], ['G5', 0.5, 5, 96], ['C6', 0.5, 5, 100], ['G5', 0.5, 3, 92], ['E5', 0.5, 2, 88], ['C5', 0.5, 1, 84],
          ['D5', 0.5, 2, 88], ['G5', 0.5, 4, 94], ['B5', 0.5, 5, 98], ['G5', 0.5, 4, 94], ['D5', 0.5, 2, 88], ['B4', 0.5, 1, 84],
          ['C5', 0.5, 1, 86], ['E5', 0.5, 2, 90], ['G5', 0.5, 4, 94], ['A5', 0.5, 5, 98], ['G5', 0.5, 4, 94], ['E5', 0.5, 2, 88],
          ['F#5', 1, 4, 94], ['D5', 0.5, 2, 88], ['C5', 0.5, 1, 86], ['A4', 0.5, 1, 82], ['D5', 0.5, 3, 88],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      chorusFinal: {
        label: 'Wielki finał (oktawy)',
        style: 'waltz',
        chords: [
          ['G', 3],
          ['Em', 3],
          ['C', 3],
          ['D7', 3],
          ['G', 3],
          ['G', 3],
          ['D7', 3],
          ['G', 3],
        ],
        right: [
          ['D6', 1, 4, 100], ['B5', 1, 2, 96], ['C6', 1, 3, 98],
          ['B5', 1, 2, 96], ['E6', 1, 5, 102], ['D6', 1, 4, 98],
          ['C6', 1, 3, 98], ['B5', 1, 2, 94], ['C6', 1, 3, 98],
          ['A5', 2, 2, 96], ['D5', 1, 1, 90],
          ['D5', 0.5, 1, 92], ['D5', 0.5, 1, 92], ['G5', 1, 3, 96], ['A5', 1, 4, 98],
          ['B5', 1, 5, 100], ['A5', 0.5, 4, 96], ['G5', 0.5, 3, 94], ['A5', 1, 4, 96],
          ['B5', 1, 5, 100], ['A5', 1, 4, 96], ['F#5', 1, 3, 94],
          ['G5', 3, 4, 102],
        ],
      },

      // 4 bars of 3/4 = 12 beats
      outro: {
        label: 'Koda uroczysta',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['G/D', 3],
          ['D7', 3],
          ['G', 3],
        ],
        right: [
          ['E5', 1, 3, 86], ['G5', 1, 5, 90], ['C5', 1, 2, 82],
          ['D5', 1, 3, 86], ['B4', 1, 2, 82], ['G4', 1, 1, 78],
          ['A4', 1, 2, 80], ['C5', 1, 4, 84], ['F#4', 1, 1, 78],
          ['G4', 3, 2, 84],
        ],
      },
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 3. Tradycyjna polska kolęda — Gdy śliczna Panna (G-dur, 3/4)
  // ═══════════════════════════════════════════════════════════════════════════
  'gdy-sliczna-panna': {
    defaultTier: 1,
    style: 'waltz',
    tierBpms: { 1: 72, 2: 78, 3: 82, 4: 86, 5: 90 },
    tierDescriptions: {
      1: 'Łagodna melodia zwrotki „Gdy śliczna Panna” w G-dur (3/4) z pojedynczym basem do ćwiczenia legato.',
      2: 'Pełna kolęda ze zwrotką i kołysankowym refrenem „Li li li li laj” oraz klasycznym akompaniamentem 3/4.',
      3: 'Rozszerzona wersja ze wstępem kołysankowym, wariacją drugiej zwrotki, kodą i ciepłymi dwudźwiękami.',
      4: 'Pełna kolęda wigilijna z nastrojowym mostkiem w e-moll, wysokim refrenem finałowym i bogatą fakturą.',
      5: 'Wersja koncertowa z harfowym interludium ósemkowym, oktawowym finałem „Li li li li laj” i pełnymi akordami.',
    },
    forms: {
      1: [
        { part: 'verse1', label: 'Gdy śliczna Panna (fragment)', intensity: 0 },
      ],
      2: [
        { part: 'verse1', label: 'Gdy śliczna Panna', intensity: 1 },
        { part: 'chorus1', label: 'Li li li li laj', intensity: 1 },
      ],
      3: [
        { part: 'intro', label: 'Wstęp kołysankowy', intensity: 0 },
        { part: 'verse1', label: 'Gdy śliczna Panna', intensity: 1 },
        { part: 'chorus1', label: 'Li li li li laj', intensity: 1 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'outro', label: 'Koda kołysankowa', intensity: 0 },
      ],
      4: [
        { part: 'intro', label: 'Wstęp kołysankowy', intensity: 0 },
        { part: 'verse1', label: 'Gdy śliczna Panna', intensity: 1 },
        { part: 'chorus1', label: 'Li li li li laj', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Śpiewanie aniołów)', intensity: 2 },
        { part: 'chorusFinal', label: 'Finał: Li li li li laj', intensity: 3 },
        { part: 'outro', label: 'Koda kołysankowa', intensity: 0 },
      ],
      5: [
        { part: 'intro', label: 'Wstęp koncertowy', intensity: 1 },
        { part: 'verse1', label: 'Gdy śliczna Panna', intensity: 1 },
        { part: 'chorus1', label: 'Li li li li laj', intensity: 2 },
        { part: 'solo', label: 'Interludium harfowe', intensity: 2 },
        { part: 'verse2', label: 'Zwrotka 2 (wariacja)', intensity: 2 },
        { part: 'bridge', label: 'Mostek (Śpiewanie aniołów)', intensity: 2 },
        { part: 'chorusFinal', label: 'Wielki finał (oktawy)', intensity: 3 },
        { part: 'outro', label: 'Koda koncertowa', intensity: 0 },
      ],
    },
    parts: {
      // 4 bars of 3/4 = 12 beats
      intro: {
        label: 'Wstęp kołysankowy',
        style: 'waltz',
        chords: [
          ['G', 3],
          ['C', 3],
          ['Am7', 3],
          ['D7', 3],
        ],
        right: [
          ['B4', 1, 2, 72], ['D5', 1, 4, 76], ['G4', 1, 1, 70],
          ['C5', 1.5, 3, 76], ['B4', 0.5, 2, 72], ['A4', 1, 1, 70],
          ['A4', 1, 2, 72], ['C5', 1, 4, 76], ['E4', 1, 1, 68],
          ['F#4', 1.5, 2, 72], ['E4', 0.5, 1, 68], ['D4', 1, 1, 68],
        ],
      },

      // 8 bars of 3/4 = 24 beats (canonical base section 1)
      verse1: {
        label: 'Gdy śliczna Panna',
        style: 'waltz',
        chords: [
          ['D', 3],
          ['G', 3],
          ['C', 3],
          ['D7', 3],
          ['D', 3],
          ['G', 3],
          ['C', 3],
          ['D7', 3],
        ],
        right: [
          ['D4', 1, 1], ['E4', 1, 2], ['F#4', 1, 3],
          ['G4', 2, 1], ['G4', 1, 1],
          ['A4', 1, 2], ['C5', 1, 4], ['B4', 1, 3],
          ['A4', 2, 2], ['G4', 1, 1],
          ['D4', 1, 1], ['E4', 1, 2], ['F#4', 1, 3],
          ['G4', 2, 1], ['G4', 1, 1],
          ['A4', 1, 2], ['C5', 1, 4], ['B4', 1, 3],
          ['A4', 2, 2], ['G4', 1, 1],
        ],
      },

      // 8 bars of 3/4 = 24 beats (canonical base section 2)
      chorus1: {
        label: 'Li li li li laj',
        style: 'waltz',
        chords: [
          ['G', 3],
          ['G', 3],
          ['D', 3],
          ['D7', 3],
          ['G', 3],
          ['C', 3],
          ['D7', 3],
          ['G', 3],
        ],
        right: [
          ['B4', 1, 4], ['A4', 1, 3], ['B4', 1, 4],
          ['G4', 2, 2], ['A4', 1, 3],
          ['F#4', 1, 2], ['A4', 1, 4], ['G4', 1, 3],
          ['F#4', 1, 2], ['E4', 1, 1], ['D4', 1, 1],
          ['B4', 1, 4], ['A4', 1, 3], ['B4', 1, 4],
          ['C5', 2, 5], ['A4', 1, 3],
          ['G4', 1, 2], ['F#4', 1, 1], ['A4', 1, 3],
          ['G4', 3, 2],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      verse2: {
        label: 'Zwrotka 2 (wariacja)',
        style: 'waltz',
        chords: [
          ['D', 3],
          ['G', 3],
          ['C', 3],
          ['D7', 3],
          ['Em', 3],
          ['C', 3],
          ['D7', 3],
          ['G', 3],
        ],
        right: [
          ['D4', 1, 1, 78], ['F#4', 0.5, 2, 80], ['A4', 0.5, 3, 82], ['D5', 1, 5, 86],
          ['B4', 1.5, 3, 84], ['A4', 0.5, 2, 80], ['G4', 1, 1, 78],
          ['A4', 1, 2, 82], ['C5', 1, 4, 86], ['E5', 1, 5, 90],
          ['D5', 1.5, 4, 88], ['C5', 0.5, 3, 84], ['A4', 1, 2, 80],
          ['B4', 1, 3, 84], ['G4', 0.5, 1, 78], ['B4', 0.5, 3, 82], ['E5', 1, 5, 88],
          ['C5', 1.5, 3, 86], ['B4', 0.5, 2, 82], ['A4', 1, 1, 80],
          ['F#4', 1, 2, 80], ['A4', 1, 3, 84], ['C5', 1, 4, 86],
          ['B4', 2, 3, 86], ['G4', 1, 1, 80],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      bridge: {
        label: 'Mostek (Śpiewanie aniołów)',
        style: 'waltz',
        chords: [
          ['Em', 3],
          ['Bm', 3],
          ['C', 3],
          ['G/B', 3],
          ['Am7', 3],
          ['G/D', 3],
          ['A7', 3],
          ['D7', 3],
        ],
        right: [
          ['G4', 1, 1, 80], ['B4', 1, 3, 84], ['E5', 1, 5, 88],
          ['D5', 1.5, 4, 88], ['B4', 0.5, 2, 84], ['F#4', 1, 1, 80],
          ['G4', 1, 1, 82], ['C5', 1, 3, 86], ['E5', 1, 5, 90],
          ['D5', 1.5, 4, 88], ['B4', 0.5, 2, 84], ['G4', 1, 1, 80],
          ['C5', 1, 3, 86], ['E5', 1, 5, 90], ['G5', 1, 5, 92],
          ['D5', 1.5, 3, 88], ['B4', 0.5, 2, 84], ['G4', 1, 1, 80],
          ['A4', 1, 1, 82], ['C#5', 1, 3, 86], ['E5', 1, 5, 90],
          ['D5', 1.5, 4, 88], ['C5', 0.5, 3, 84], ['A4', 1, 2, 80],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      solo: {
        label: 'Interludium harfowe',
        style: 'waltz',
        chords: [
          ['G', 3],
          ['D/F#', 3],
          ['Em', 3],
          ['C', 3],
          ['G/B', 3],
          ['Am7', 3],
          ['D7', 3],
          ['G', 3],
        ],
        right: [
          ['B4', 0.5, 1, 82], ['D5', 0.5, 2, 84], ['G5', 0.5, 5, 90], ['D5', 0.5, 2, 84], ['B4', 0.5, 1, 82], ['D5', 0.5, 2, 84],
          ['A4', 0.5, 1, 82], ['D5', 0.5, 2, 84], ['F#5', 0.5, 4, 88], ['D5', 0.5, 2, 84], ['A4', 0.5, 1, 82], ['D5', 0.5, 2, 84],
          ['B4', 0.5, 1, 82], ['E5', 0.5, 3, 86], ['G5', 0.5, 5, 90], ['F#5', 0.5, 4, 88], ['E5', 0.5, 3, 86], ['B4', 0.5, 1, 82],
          ['C5', 0.5, 1, 84], ['E5', 0.5, 2, 88], ['G5', 0.5, 4, 92], ['A5', 0.5, 5, 94], ['G5', 0.5, 4, 90], ['E5', 0.5, 2, 86],
          ['D5', 0.5, 2, 86], ['G5', 0.5, 4, 92], ['B5', 0.5, 5, 96], ['G5', 0.5, 4, 90], ['D5', 0.5, 2, 86], ['B4', 0.5, 1, 82],
          ['C5', 0.5, 1, 84], ['E5', 0.5, 3, 88], ['G5', 0.5, 5, 92], ['E5', 0.5, 3, 88], ['C5', 0.5, 1, 84], ['A4', 0.5, 1, 80],
          ['D5', 0.5, 2, 84], ['F#5', 0.5, 4, 88], ['A5', 0.5, 5, 92], ['F#5', 0.5, 4, 88], ['D5', 0.5, 2, 84], ['C5', 0.5, 1, 82],
          ['B4', 1.5, 3, 88], ['A4', 0.5, 2, 84], ['G4', 1, 1, 80],
        ],
      },

      // 8 bars of 3/4 = 24 beats
      chorusFinal: {
        label: 'Wielki finał (oktawy)',
        style: 'waltz',
        chords: [
          ['G', 3],
          ['G', 3],
          ['D', 3],
          ['D7', 3],
          ['G', 3],
          ['C', 3],
          ['D7', 3],
          ['G', 3],
        ],
        right: [
          ['B5', 1, 4, 94], ['A5', 1, 3, 92], ['B5', 1, 4, 94],
          ['G5', 2, 2, 92], ['A5', 1, 3, 92],
          ['F#5', 1, 2, 90], ['A5', 1, 4, 94], ['G5', 1, 3, 92],
          ['F#5', 1, 2, 90], ['E5', 1, 1, 88], ['D5', 1, 1, 86],
          ['B5', 1, 4, 96], ['A5', 1, 3, 94], ['B5', 1, 4, 96],
          ['C6', 2, 5, 98], ['A5', 1, 3, 94],
          ['G5', 1, 2, 92], ['F#5', 1, 1, 90], ['A5', 1, 4, 94],
          ['G5', 3, 3, 96],
        ],
      },

      // 4 bars of 3/4 = 12 beats
      outro: {
        label: 'Koda kołysankowa',
        style: 'waltz',
        chords: [
          ['C', 3],
          ['G/D', 3],
          ['D7', 3],
          ['G', 3],
        ],
        right: [
          ['E5', 1.5, 4, 80], ['C5', 0.5, 2, 76], ['G4', 1, 1, 74],
          ['B4', 1.5, 3, 78], ['A4', 0.5, 2, 74], ['G4', 1, 1, 72],
          ['F#4', 1.5, 2, 74], ['E4', 0.5, 1, 70], ['D4', 1, 1, 68],
          ['G4', 3, 2, 74],
        ],
      },
    },
  },
};
