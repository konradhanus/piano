## Permanent Product Invariant — 10,000-Hour Pianist Countdown (NEVER REMOVE)

This is a **permanent, non-negotiable user requirement** for Piano Studio (`F:\Github\Piano`):

1. **Always Visible Large Countdown in Top-Right Corner:**
   - The persistent application topbar (`frontend/src/App.jsx`, `<header className="topbar">`) MUST ALWAYS render the **large 10,000-hour countdown timer** (`data-testid="mastery-countdown-topbar"`, formatted via `formatMasteryCountdown(mastery.remainingSeconds)`) in the **top-right corner** of the screen across ALL views (`Ćwicz`, `Odkrywaj`, `Repertuar`, `Kurs i Trener`, `Postęp`) and above modals/completion summaries.
   - **NEVER remove, hide, collapse, shrink into a tiny badge, or relocate this countdown exclusively into a sub-tab** during any future redesign, refactoring, or anti-AI-slop cleanup.

2. **Strictly Counts ONLY While Actively Playing:**
   - The timer MUST ONLY tick down while the user is actively playing piano keys (physical Casio LK-280 USB MIDI, on-screen piano keys, QWERTY piano keys, or Chord Trainer / Piano Storm).
   - The timer MUST NOT tick down when:
     - the user is idle / browsing menus / reading the summary screen,
     - playback is paused (`setPlaybackState(false)`) or a song just completed (`recordSongCompleted()`),
     - `Odsłuch` (`demo`) mode is playing without user playing,
     - `W rytmie` or `Czekaj` mode is running while the user has NOT touched any keys,
     - the browser tab is hidden (`document.visibilityState === 'hidden'`),
     - more than 5 seconds have elapsed since the user's last key press (7 seconds in Wait mode while actively playing a piece).
   - Visual state in the top-right corner MUST clearly distinguish active counting (`ODLICZA`) vs frozen (`PAUZA`).

3. **CI & Test Protection:**
   - Keep `frontend/tests/masteryCountdown.test.mjs` registered in `frontend/package.json` (`npm test`) and enforced in `.github/workflows/deploy-pages.yml`.
