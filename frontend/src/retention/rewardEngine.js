/**
 * Variable Ratio Reward Engine:
 *  - Exact Warcraft III / Dota 2 Pseudo-Random Distribution (PRD): P(N) = min(1, C * N)
 *  - Habitica-inspired neglect/difficulty drop boost & Daily Drop Cap (3/day)
 *  - Client-side Musical Unlockables: Web Audio Synth Voices, Canvas Stage Themes,
 *    Collectible Badges, and Streak Freeze tokens.
 *
 * References:
 *  - lxsmnsyc/PRD & Kangaroux/go-prd (https://github.com/lxsmnsyc/PRD)
 *  - HabitRPG/habitica randomDrop.js (https://github.com/HabitRPG/habitica)
 *  - slayedkaito/token-tower-gacha-simulator (soft/hard pity)
 */

export const DAILY_DROP_CAP = 3;
export const BASE_PRD_TARGET_PROB = 0.32;

export const SYNTH_VOICES = [
  {
    id: 'acoustic',
    name: 'Fortepian Akustyczny',
    desc: 'Ciepłe, klasyczne brzmienie studyjne z młoteczkowym atakiem.',
    unlockedByDefault: true,
    rarity: 'common',
  },
  {
    id: 'concert_grand',
    name: 'Koncertowy Steinway',
    desc: 'Głęboki bas, krystaliczne alikwoty i przestrzenny pogłos sali.',
    unlockedByDefault: false,
    rarity: 'rare',
  },
  {
    id: 'rhodes',
    name: 'Fender Rhodes E-Piano',
    desc: 'Kultowe elektryczne pianino z dzwonkowym atakiem i ciepłym tremolo.',
    unlockedByDefault: false,
    rarity: 'rare',
  },
  {
    id: 'harpsichord',
    name: 'Barokowy Klawesyn',
    desc: 'Wyrazisty, szarpany dźwięk idealny do Bacha, Mozarta i kolęd.',
    unlockedByDefault: false,
    rarity: 'rare',
  },
  {
    id: 'warm_pad',
    name: 'Syntezator Warm Pad',
    desc: 'Aksamitny, filmowy dywan harmoniczny do ballad i ambientu.',
    unlockedByDefault: false,
    rarity: 'epic',
  },
  {
    id: 'chiptune',
    name: 'Retro 8-bit Chiptune',
    desc: 'Nostalgiczny, konsolowy syntezator kwadratowy z epoki arcade.',
    unlockedByDefault: false,
    rarity: 'epic',
  },
];

export const STAGE_THEMES = [
  {
    id: 'ribbon',
    name: 'Ribbon Studio (Bursztyn)',
    desc: 'Domyślna ciemna scena studyjna z ciepłym bursztynem.',
    unlockedByDefault: true,
    rarity: 'common',
    palette: null, // uses CSS tokens directly
  },
  {
    id: 'steinway_gold',
    name: 'Sala Koncertowa Gold',
    desc: 'Głęboki obsydian ze złotem szampańskim i perłowym błękitem.',
    unlockedByDefault: false,
    rarity: 'rare',
    palette: {
      bgTop: '#08090d',
      bgBottom: '#141210',
      gridOctave: 'rgba(245, 214, 152, 0.16)',
      gridBlackLane: 'rgba(0, 0, 0, 0.45)',
      gridBeat: 'rgba(245, 214, 152, 0.06)',
      gridBar: 'rgba(245, 214, 152, 0.18)',
      strikeLine: 'rgba(255, 215, 128, 0.85)',
      rhFill: '#f2c76e',
      rhBorder: '#fff0c2',
      rhInk: '#1c1406',
      lhFill: '#8bb8d6',
      lhBorder: '#c9e4f5',
      lhInk: '#0c1922',
      hitOk: '#7de0a3',
      hitErr: '#e8736a',
      ledGlow: '#ffb347',
      whiteKeyTop: '#f5f1e6',
      whiteKeyBottom: '#dfd8c8',
      blackKeyTop: '#24211c',
      blackKeyBottom: '#11100d',
    },
  },
  {
    id: 'neon_synthwave',
    name: 'Neon Synthwave',
    desc: 'Nocny fiolet, neonowa magenta dla prawej ręki i elektryczny cyjan dla lewej.',
    unlockedByDefault: false,
    rarity: 'epic',
    palette: {
      bgTop: '#0d071c',
      bgBottom: '#1a0e33',
      gridOctave: 'rgba(218, 125, 255, 0.16)',
      gridBlackLane: 'rgba(6, 2, 16, 0.46)',
      gridBeat: 'rgba(130, 224, 255, 0.06)',
      gridBar: 'rgba(255, 110, 199, 0.17)',
      strikeLine: 'rgba(255, 92, 196, 0.85)',
      rhFill: '#ff6ec7',
      rhBorder: '#ffc2e8',
      rhInk: '#240519',
      lhFill: '#4de1ff',
      lhBorder: '#b5f3ff',
      lhInk: '#051e26',
      hitOk: '#5ef2a8',
      hitErr: '#ff5c77',
      ledGlow: '#ff4fd8',
      whiteKeyTop: '#ece9f5',
      whiteKeyBottom: '#d4cde6',
      blackKeyTop: '#281d42',
      blackKeyBottom: '#140e24',
    },
  },
  {
    id: 'winter_carol',
    name: 'Zimowe Kolędy',
    desc: 'Świerkowa noc, blask świec i mroźny błękit — idealne pod polskie kolędy.',
    unlockedByDefault: false,
    rarity: 'rare',
    palette: {
      bgTop: '#081512',
      bgBottom: '#0f231e',
      gridOctave: 'rgba(182, 232, 210, 0.14)',
      gridBlackLane: 'rgba(4, 12, 10, 0.44)',
      gridBeat: 'rgba(246, 206, 130, 0.06)',
      gridBar: 'rgba(246, 206, 130, 0.16)',
      strikeLine: 'rgba(246, 200, 112, 0.82)',
      rhFill: '#f0b865',
      rhBorder: '#fce0b0',
      rhInk: '#211504',
      lhFill: '#78c9d4',
      lhBorder: '#bcecf2',
      lhInk: '#072024',
      hitOk: '#7ae09c',
      hitErr: '#e66c65',
      ledGlow: '#f28b50',
      whiteKeyTop: '#eef3ef',
      whiteKeyBottom: '#d6e0d9',
      blackKeyTop: '#1c2b26',
      blackKeyBottom: '#0d1714',
    },
  },
  {
    id: 'ink_minimal',
    name: 'Minimalistyczny Atrament',
    desc: 'Krystaliczny kontrast grafitu i szmaragdu skupiający wzrok na rytmie.',
    unlockedByDefault: false,
    rarity: 'rare',
    palette: {
      bgTop: '#0b0e12',
      bgBottom: '#12161d',
      gridOctave: 'rgba(200, 210, 224, 0.12)',
      gridBlackLane: 'rgba(0, 0, 0, 0.36)',
      gridBeat: 'rgba(200, 210, 224, 0.05)',
      gridBar: 'rgba(200, 210, 224, 0.13)',
      strikeLine: 'rgba(120, 201, 150, 0.78)',
      rhFill: '#78c996',
      rhBorder: '#c2f0d2',
      rhInk: '#0a2114',
      lhFill: '#8ca6db',
      lhBorder: '#c6d6f5',
      lhInk: '#0e1729',
      hitOk: '#a3f0be',
      hitErr: '#e0746c',
      ledGlow: '#6ee7a8',
      whiteKeyTop: '#f0f2f5',
      whiteKeyBottom: '#dcdfe6',
      blackKeyTop: '#21262f',
      blackKeyBottom: '#11141a',
    },
  },
];

export const REWARD_BADGES = [
  { id: 'badge_first_pb', name: 'Pierwszy Rekord', desc: 'Pobito własny rekord ScoreV2 w utworze.' },
  { id: 'badge_fever_master', name: 'Gorączka Rytmu', desc: 'Aktywowano tryb FEVER (25+ nut bez błędu).' },
  { id: 'badge_full_combo', name: 'Czyste Złoto (FC)', desc: 'Ukończono utwór z Pełnym Combo bez pomyłki.' },
  { id: 'badge_fsrs_guardian', name: 'Strażnik Pamięci', desc: 'Odświeżono rdzewiejący utwór z algorytmu FSRS.' },
  { id: 'badge_streak_7', name: 'Tydzień przy Klawiszu', desc: 'Utrzymano 7-dniową serię codziennej gry.' },
  { id: 'badge_storm_15', name: 'Łowca Akordów', desc: 'Zdobyto 15+ trafień w trybie Burza Akordów.' },
  { id: 'badge_flow_ramp', name: 'W Kanale Flow', desc: 'Ukończono progresję Auto-Tempo w pętli A–B.' },
  { id: 'badge_collector', name: 'Kolekcjoner Brzmień', desc: 'Odblokowano co najmniej 3 brzmienia lub motywy.' },
];

/**
 * Compute exact Warcraft III / Dota 2 PRD constant C for a target average probability p.
 * Uses binary search over expected trigger length E[N] = 1/p.
 */
export function computePrdConstant(targetProb) {
  const p = Math.max(0.01, Math.min(0.99, targetProb));
  let lo = 0;
  let hi = p;
  for (let iter = 0; iter < 42; iter++) {
    const mid = (lo + hi) * 0.5;
    let probByN = 0;
    let sumN = 0;
    const maxN = Math.ceil(1 / Math.max(1e-6, mid));
    for (let n = 1; n <= maxN; n++) {
      const pN = Math.min(1, n * mid) * (1 - probByN);
      probByN += pN;
      sumN += n * pN;
    }
    const avgP = 1 / Math.max(1, sumN);
    if (avgP < p) lo = mid;
    else hi = mid;
  }
  return Number(((lo + hi) * 0.5).toFixed(5));
}

export const BASE_PRD_C = computePrdConstant(BASE_PRD_TARGET_PROB); // ~0.1277

export function createDefaultRewardsState(todayKey = '') {
  return {
    unlockedVoices: ['acoustic'],
    unlockedThemes: ['ribbon'],
    unlockedBadges: [],
    dryStreak: 0,
    dropsTodayKey: todayKey,
    dropsTodayCount: 0,
    totalDrops: 0,
    recentDrops: [], // [{ id, kind, name, rarity, at }]
  };
}

/**
 * Compute current PRD drop probability for UI display (pity meter) & rolling.
 */
export function getNextDropChance(rewardsState, context = {}) {
  const dryStreak = Math.max(0, rewardsState?.dryStreak || 0);
  const n = dryStreak + 1;
  let bonus = 0;
  if (context.wasRusting) bonus += 0.12;
  if (context.grade === 'SS' || context.grade === 'S') bonus += 0.10;
  if (context.isNewPb) bonus += 0.08;
  if ((context.difficulty || 1) >= 3) bonus += 0.05;
  if (context.guaranteed) return 1.0;

  // Hard pity guarantee on attempt #6
  if (n >= 6) return 1.0;
  return Math.min(1.0, BASE_PRD_C * n + bonus);
}

/**
 * Roll a PRD Variable Ratio Mystery Drop after completing a song, lesson, or Daily Quest.
 * Returns { state, dropped, item, chanceUsed, capped }.
 */
export function rollMysteryDrop(prevState, context = {}, rng = Math.random) {
  const todayKey = context.todayKey || new Date().toISOString().slice(0, 10);
  const base = { ...createDefaultRewardsState(todayKey), ...(prevState || {}) };
  const sameDay = base.dropsTodayKey === todayKey;
  const dropsTodayCount = sameDay ? base.dropsTodayCount || 0 : 0;

  const state = {
    ...base,
    unlockedVoices: Array.from(new Set(['acoustic', ...(base.unlockedVoices || [])])),
    unlockedThemes: Array.from(new Set(['ribbon', ...(base.unlockedThemes || [])])),
    unlockedBadges: Array.from(new Set(base.unlockedBadges || [])),
    dropsTodayKey: todayKey,
    dropsTodayCount,
    recentDrops: Array.isArray(base.recentDrops) ? [...base.recentDrops] : [],
  };

  // Auto-grant milestone badges unconditionally
  const newBadges = [];
  const grantBadge = (id) => {
    if (!state.unlockedBadges.includes(id)) {
      state.unlockedBadges.push(id);
      const b = REWARD_BADGES.find((x) => x.id === id);
      if (b) newBadges.push(b);
    }
  };
  if (context.isNewPb) grantBadge('badge_first_pb');
  if ((context.maxStreak || 0) >= 25) grantBadge('badge_fever_master');
  if (context.fullCombo) grantBadge('badge_full_combo');
  if (context.wasRusting) grantBadge('badge_fsrs_guardian');
  if ((context.currentStreakDays || 0) >= 7) grantBadge('badge_streak_7');
  if ((context.stormScore || 0) >= 15) grantBadge('badge_storm_15');
  if (context.flowRampCompleted) grantBadge('badge_flow_ramp');

  // Minimum quality threshold (no spam farming on 10% accuracy)
  if (!context.guaranteed && (context.accuracyPct ?? 100) < 70) {
    return { state, dropped: false, item: null, newBadges, chanceUsed: 0, capped: false };
  }

  // Daily Drop Cap (Habitica pattern) — keeps tomorrow exciting!
  if (!context.guaranteed && state.dropsTodayCount >= DAILY_DROP_CAP) {
    return { state, dropped: false, item: null, newBadges, chanceUsed: 0, capped: true };
  }

  const chance = getNextDropChance(state, context);
  const roll = rng();

  if (roll > chance) {
    state.dryStreak = (state.dryStreak || 0) + 1;
    return { state, dropped: false, item: null, newBadges, chanceUsed: chance, capped: false };
  }

  // Build eligible reward pool (unowned voices, unowned themes, or Streak Freeze token)
  const lockedVoices = SYNTH_VOICES.filter((v) => !state.unlockedVoices.includes(v.id));
  const lockedThemes = STAGE_THEMES.filter((t) => !state.unlockedThemes.includes(t.id));
  const pool = [];

  for (const v of lockedVoices) {
    pool.push({ kind: 'voice', id: v.id, name: v.name, desc: v.desc, rarity: v.rarity });
  }
  for (const t of lockedThemes) {
    pool.push({ kind: 'theme', id: t.id, name: t.name, desc: t.desc, rarity: t.rarity });
  }
  if ((context.currentFreezes ?? 1) < 3) {
    pool.push({
      kind: 'freeze',
      id: `freeze_${Date.now()}`,
      name: 'Zamrożenie Serii ❄️',
      desc: 'Automatycznie chroni Twój dzienny streak podczas 1 dnia przerwy.',
      rarity: 'rare',
    });
  }

  if (pool.length === 0) {
    // All cosmetics owned & freezes full: award Golden Bonus XP Pack
    const bonusItem = {
      kind: 'xp_chest',
      id: `xp_${Date.now()}`,
      name: 'Złota Skrzynia Wirtuoza (+150 XP)',
      desc: 'Masz już całą kolekcję! Otrzymujesz premię doświadczenia.',
      rarity: 'epic',
      xpBonus: 150,
    };
    state.dryStreak = 0;
    state.dropsTodayCount += 1;
    state.totalDrops += 1;
    state.recentDrops = [{ ...bonusItem, at: Date.now() }, ...state.recentDrops].slice(0, 12);
    return { state, dropped: true, item: bonusItem, newBadges, chanceUsed: chance, capped: false };
  }

  const pickIdx = Math.min(pool.length - 1, Math.floor(rng() * pool.length));
  const item = pool[pickIdx];

  if (item.kind === 'voice') state.unlockedVoices.push(item.id);
  if (item.kind === 'theme') state.unlockedThemes.push(item.id);

  if (state.unlockedVoices.length + state.unlockedThemes.length >= 5) {
    grantBadge('badge_collector');
  }

  state.dryStreak = 0;
  state.dropsTodayCount += 1;
  state.totalDrops += 1;
  state.recentDrops = [{ ...item, at: Date.now() }, ...state.recentDrops].slice(0, 12);

  return { state, dropped: true, item, newBadges, chanceUsed: chance, capped: false };
}

export function getStageThemePalette(themeId) {
  const found = STAGE_THEMES.find((t) => t.id === themeId);
  return found?.palette || null;
}
