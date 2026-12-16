/**
 * Measure-aligned Bar Drill Engine for deliberate piano practice ("Trening taktów").
 *
 * Slices any song (4/4, 3/4 waltz, etc.) into clean musical bar blocks with [a, b] bounds,
 * tracks completed vs. remaining repetitions ("Zagrano 2 / 5 · zostało 3×"), and supports
 * seamless stepping to previous/next bar blocks or exiting back to full-song playback.
 */

export const DRILL_REP_TARGETS = [3, 5, 8, 10];
export const DRILL_BAR_SIZES = [1, 2, 4];

/**
 * Compute measure-aligned bar blocks for a given song.
 */
export function computeSongBarBlocks(song, barsPerBlock = 2) {
  if (!song || !song.duration) return [];
  const bpm = Math.max(40, Number(song.bpm) || 100);
  const beatsPerBar = Math.max(2, Number(song.timeSignature?.[0]) || 4);
  const barSec = (60 / bpm) * beatsPerBar;
  const blockSize = Math.max(1, Number(barsPerBlock) || 2);

  const notes = song.notes || [];
  const firstNoteStart = notes.length > 0 ? Math.max(0, notes[0].start) : 0.6;
  const originSec = firstNoteStart;
  const endSec = Math.max(originSec + barSec, Number(song.duration) || originSec + barSec);

  const totalBars = Math.max(1, Math.ceil((endSec - originSec - 0.05) / barSec));
  const blocks = [];

  for (let startBar = 1; startBar <= totalBars; startBar += blockSize) {
    const endBar = Math.min(totalBars, startBar + blockSize - 1);
    const rawA = originSec + (startBar - 1) * barSec;
    const rawB = Math.min(endSec + 0.15, originSec + endBar * barSec);
    // Tiny lead-in margin before downbeat so Wait/Rhythm captures beat 1 cleanly every loop
    const a = Number(Math.max(0, rawA - 0.08).toFixed(3));
    const b = Number(Math.max(a + 0.6, rawB).toFixed(3));
    const label =
      startBar === endBar
        ? `Takt ${startBar}`
        : `Takty ${startBar}–${endBar}`;

    blocks.push({
      index: blocks.length,
      startBar,
      endBar,
      totalBars,
      label,
      a,
      b,
    });
  }

  return blocks;
}

/**
 * Find the bar block index containing a given timestamp in seconds.
 */
export function findBarBlockIndex(blocks, timeSec = 0) {
  if (!blocks || blocks.length === 0) return 0;
  const t = Number(timeSec) || 0;
  for (let i = 0; i < blocks.length; i++) {
    if (t < blocks[i].b - 0.05) return i;
  }
  return blocks.length - 1;
}

/**
 * Compute repetition countdown summary for the Studio Bar-Drill HUD.
 */
export function getDrillCountdownState(passesDone = 0, targetPasses = 5) {
  const target = Math.max(1, Math.round(Number(targetPasses) || 5));
  const done = Math.max(0, Math.floor(Number(passesDone) || 0));
  const remaining = Math.max(0, target - done);
  const completed = done >= target;
  const progress = Math.min(1, done / target);

  return {
    done,
    target,
    remaining,
    completed,
    progress,
    statusText: completed
      ? `Zaliczono ${done}/${target} — możesz przejść dalej`
      : `Zagrano ${done}/${target} · zostało ${remaining}×`,
  };
}
