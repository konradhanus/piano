"""Smart Piano Arranger tailored for the 61-key Casio LK-280 (C2=36 .. C7=96).

Takes raw polyphonic notes from neural transcription and produces clean,
ergonomically split (Left/Right hand), quantized, fingered arrangements
in three difficulty tiers: 'easy', 'medium', and 'full'.
"""

from __future__ import annotations

import math
from typing import Any


CASIO_MIN_MIDI = 36  # C2
CASIO_MAX_MIDI = 96  # C7


def fit_to_casio_61(pitch: int) -> int:
    """Octave-fold pitch into Casio LK-280 61-key range [36, 96]."""
    p = int(pitch)
    while p < CASIO_MIN_MIDI:
        p += 12
    while p > CASIO_MAX_MIDI:
        p -= 12
    return p


def estimate_bpm(notes: list[dict[str, Any]]) -> int:
    """Estimate musical tempo (BPM) from inter-onset intervals."""
    if len(notes) < 8:
        return 108

    onsets = sorted(float(n["start"]) for n in notes)
    # Cluster near-simultaneous chord onsets within 45ms
    unique_onsets: list[float] = []
    for t in onsets:
        if not unique_onsets or (t - unique_onsets[-1]) > 0.045:
            unique_onsets.append(t)

    if len(unique_onsets) < 6:
        return 108

    # Build histogram of IOIs folded into [64..156] BPM range
    scores = [0.0] * 165
    max_look = min(len(unique_onsets), 400)
    for i in range(max_look):
        t0 = unique_onsets[i]
        for j in range(i + 1, min(i + 8, max_look)):
            dt = unique_onsets[j] - t0
            if dt < 0.14 or dt > 2.2:
                continue
            bpm = 60.0 / dt
            while bpm < 68.0:
                bpm *= 2.0
            while bpm > 152.0:
                bpm /= 2.0
            b_idx = int(round(bpm))
            if 68 <= b_idx <= 152:
                # Slight perceptual prior around 90..130 BPM
                prior = 1.0 - abs(b_idx - 110) / 140.0
                weight = max(0.3, prior)
                scores[b_idx] += weight
                if b_idx > 68:
                    scores[b_idx - 1] += weight * 0.45
                if b_idx < 152:
                    scores[b_idx + 1] += weight * 0.45

    best_bpm = max(range(68, 153), key=lambda b: scores[b])
    if scores[best_bpm] <= 0.1:
        return 108
    return int(best_bpm)


def _clean_raw_notes(
    raw_notes: list[dict[str, Any]],
    fit_61: bool = True,
    min_duration: float = 0.06,
    min_velocity: int = 28,
) -> list[dict[str, Any]]:
    cleaned: list[dict[str, Any]] = []
    for n in raw_notes:
        start = max(0.0, float(n["start"]))
        end = float(n.get("end", start + float(n.get("duration", 0.25))))
        dur = end - start
        vel = int(n.get("velocity", 80))
        if dur < min_duration or vel < min_velocity:
            continue
        pitch = int(n["pitch"])
        if fit_61:
            pitch = fit_to_casio_61(pitch)
        else:
            pitch = max(21, min(108, pitch))
        cleaned.append(
            {
                "pitch": pitch,
                "start": start,
                "end": start + min(dur, 4.5),
                "velocity": max(38, min(118, vel)),
            }
        )

    cleaned.sort(key=lambda x: (x["start"], x["pitch"]))

    # Deduplicate same-pitch overlaps or rapid micro-retriggers (< 45ms)
    deduped: list[dict[str, Any]] = []
    last_by_pitch: dict[int, dict[str, Any]] = {}
    for n in cleaned:
        p = n["pitch"]
        prev = last_by_pitch.get(p)
        if prev is not None:
            if n["start"] - prev["start"] < 0.048:
                # Merge into stronger note
                prev["end"] = max(prev["end"], n["end"])
                prev["velocity"] = max(prev["velocity"], n["velocity"])
                continue
            if prev["end"] > n["start"] - 0.015:
                prev["end"] = max(prev["start"] + 0.05, n["start"] - 0.015)
        deduped.append(n)
        last_by_pitch[p] = n

    return deduped


def _group_chords(notes: list[dict[str, Any]], window: float = 0.055) -> list[list[dict[str, Any]]]:
    groups: list[list[dict[str, Any]]] = []
    for n in notes:
        if not groups or (n["start"] - groups[-1][0]["start"]) > window:
            groups.append([n])
        else:
            groups[-1].append(n)
    return groups


def _split_hands_smart(notes: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Assign 'left' or 'right' hand using pitch continuity and hand-span constraints."""
    groups = _group_chords(notes, window=0.055)
    rh_center = 69.0  # A4
    lh_center = 50.0  # D3

    for grp in groups:
        grp.sort(key=lambda x: x["pitch"])
        if len(grp) == 1:
            n = grp[0]
            p = n["pitch"]
            if p >= 63:
                hand = "right"
            elif p <= 54:
                hand = "left"
            else:
                # Middle zone (F#3..D#4): bias toward closer recent hand center
                hand = "right" if abs(p - rh_center) <= abs(p - lh_center) + 2.0 else "left"
            n["hand"] = hand
            if hand == "right":
                rh_center = 0.72 * rh_center + 0.28 * p
            else:
                lh_center = 0.72 * lh_center + 0.28 * p
        else:
            lowest = grp[0]["pitch"]
            highest = grp[-1]["pitch"]
            # If whole chord fits comfortably in one hand (<= 11 semitones)
            if (highest - lowest) <= 11:
                mid = 0.5 * (lowest + highest)
                hand = "right" if mid >= 59.5 else "left"
                for n in grp:
                    n["hand"] = hand
                if hand == "right":
                    rh_center = 0.75 * rh_center + 0.25 * mid
                else:
                    lh_center = 0.75 * lh_center + 0.25 * mid
            else:
                # Find widest pitch gap near C4 (60) to split chord naturally
                best_split = 1
                best_score = -1e9
                for idx in range(1, len(grp)):
                    low_part = grp[:idx]
                    high_part = grp[idx:]
                    gap = high_part[0]["pitch"] - low_part[-1]["pitch"]
                    lh_span = low_part[-1]["pitch"] - low_part[0]["pitch"]
                    rh_span = high_part[-1]["pitch"] - high_part[0]["pitch"]
                    split_mid = 0.5 * (low_part[-1]["pitch"] + high_part[0]["pitch"])
                    span_pen = max(0, lh_span - 12) * 3.0 + max(0, rh_span - 12) * 3.0
                    center_pen = abs(split_mid - 60.0) * 0.45
                    score = gap * 1.4 - span_pen - center_pen
                    if score > best_score:
                        best_score = score
                        best_split = idx
                for n in grp[:best_split]:
                    n["hand"] = "left"
                for n in grp[best_split:]:
                    n["hand"] = "right"
                lh_center = 0.75 * lh_center + 0.25 * grp[0]["pitch"]
                rh_center = 0.75 * rh_center + 0.25 * grp[-1]["pitch"]

    return notes


def _quantize_notes(notes: list[dict[str, Any]], bpm: float, subdiv: int = 4, strength: float = 0.65) -> list[dict[str, Any]]:
    """Softly pull note starts toward a musical beat grid (subdiv=4 -> 16th notes, 2 -> 8th notes)."""
    if not notes:
        return notes
    beat_sec = 60.0 / max(40.0, bpm)
    grid = beat_sec / subdiv
    first_t = notes[0]["start"]
    out: list[dict[str, Any]] = []
    for n in notes:
        rel = n["start"] - first_t
        snapped = round(rel / grid) * grid
        new_start = max(0.0, first_t + rel * (1.0 - strength) + snapped * strength)
        dur = max(0.08, n["end"] - n["start"])
        # Gently quantize duration too
        q_dur = max(grid * 0.7, round(dur / grid) * grid)
        final_dur = dur * (1.0 - strength * 0.5) + q_dur * (strength * 0.5)
        out.append(
            {
                **n,
                "start": round(new_start, 4),
                "end": round(new_start + final_dur, 4),
            }
        )
    out.sort(key=lambda x: (x["start"], x["pitch"]))
    return out


def _limit_polyphony(
    notes: list[dict[str, Any]],
    max_rh: int,
    max_lh: int,
    min_gap_lh: float = 0.0,
) -> list[dict[str, Any]]:
    """Keep top melody voices in RH and solid bass/harmony voices in LH."""
    groups = _group_chords(notes, window=0.06)
    result: list[dict[str, Any]] = []
    last_lh_start = -10.0

    for grp in groups:
        rh = sorted([n for n in grp if n["hand"] == "right"], key=lambda x: (x["pitch"], x["velocity"]), reverse=True)
        lh = sorted([n for n in grp if n["hand"] == "left"], key=lambda x: (x["pitch"], -x["velocity"]))

        # RH: always preserve top melody note(s)
        kept_rh: list[dict[str, Any]] = []
        for n in rh:
            if len(kept_rh) >= max_rh:
                break
            # Avoid cluttered minor-2nd clusters inside simplified modes
            if max_rh <= 2 and any(abs(n["pitch"] - k["pitch"]) <= 1 for k in kept_rh):
                continue
            kept_rh.append(n)

        # LH: preserve bass root first, plus fifth/third if allowed
        kept_lh: list[dict[str, Any]] = []
        if lh and (grp[0]["start"] - last_lh_start) >= min_gap_lh:
            for n in lh:
                if len(kept_lh) >= max_lh:
                    break
                if max_lh <= 2 and any(abs(n["pitch"] - k["pitch"]) <= 2 for k in kept_lh):
                    continue
                kept_lh.append(n)
            if kept_lh:
                last_lh_start = grp[0]["start"]

        result.extend(kept_lh)
        result.extend(kept_rh)

    result.sort(key=lambda x: (x["start"], x["pitch"]))
    return result


def _assign_fingerings(notes: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Compute ergonomic 1..5 finger suggestions independently per hand."""
    for hand in ("right", "left"):
        hand_notes = [n for n in notes if n["hand"] == hand]
        if not hand_notes:
            continue

        # Group simultaneous notes
        groups = _group_chords(hand_notes, window=0.05)
        prev_pitch = hand_notes[0]["pitch"]
        prev_finger = 3

        for grp in groups:
            grp.sort(key=lambda x: x["pitch"])
            if len(grp) == 1:
                n = grp[0]
                diff = n["pitch"] - prev_pitch
                if diff == 0:
                    finger = prev_finger
                elif hand == "right":
                    if diff > 0:
                        step = 1 if diff <= 2 else (2 if diff <= 4 else 3)
                        finger = prev_finger + step
                        if finger > 5:
                            finger = 1 if diff <= 4 else 5
                    else:
                        step = 1 if diff >= -2 else (2 if diff >= -4 else 3)
                        finger = prev_finger - step
                        if finger < 1:
                            finger = 3 if diff >= -4 else 1
                else:
                    # Left hand: thumb (1) is on the right (higher pitch), pinky (5) is lower
                    if diff > 0:
                        step = 1 if diff <= 2 else (2 if diff <= 4 else 3)
                        finger = prev_finger - step
                        if finger < 1:
                            finger = 3 if diff <= 4 else 1
                    else:
                        step = 1 if diff >= -2 else (2 if diff >= -4 else 3)
                        finger = prev_finger + step
                        if finger > 5:
                            finger = 1 if diff >= -4 else 5
                finger = max(1, min(5, finger))
                n["finger"] = finger
                prev_pitch = n["pitch"]
                prev_finger = finger
            else:
                # Chord fingering spread
                span = grp[-1]["pitch"] - grp[0]["pitch"]
                k = len(grp)
                if hand == "right":
                    templates = {
                        2: [1, 3] if span <= 4 else ([1, 4] if span <= 6 else [1, 5]),
                        3: [1, 3, 5] if span >= 6 else [1, 2, 4],
                        4: [1, 2, 3, 5],
                    }
                    fings = templates.get(k, [1, 2, 3, 4, 5][:k])
                else:
                    templates = {
                        2: [3, 1] if span <= 4 else ([4, 1] if span <= 6 else [5, 1]),
                        3: [5, 3, 1] if span >= 6 else [4, 2, 1],
                        4: [5, 3, 2, 1],
                    }
                    fings = templates.get(k, [5, 4, 3, 2, 1][:k])
                for n, f in zip(grp, fings):
                    n["finger"] = f
                prev_pitch = grp[-1]["pitch"] if hand == "right" else grp[0]["pitch"]
                prev_finger = fings[-1] if hand == "right" else fings[0]

    return notes


def arrange_for_casio_lk280(
    raw_notes: list[dict[str, Any]],
    difficulty: str = "medium",
    fit_61: bool = True,
    bpm_override: int | None = None,
) -> dict[str, Any]:
    """Build a complete, playable Casio LK-280 arrangement dict from raw transcribed notes."""
    diff = difficulty if difficulty in ("easy", "medium", "full") else "medium"
    min_dur = 0.11 if diff == "easy" else (0.075 if diff == "medium" else 0.055)
    min_vel = 42 if diff == "easy" else (34 if diff == "medium" else 26)

    notes = _clean_raw_notes(raw_notes, fit_61=fit_61, min_duration=min_dur, min_velocity=min_vel)
    if not notes:
        return {
            "bpm": bpm_override or 100,
            "duration": 0.0,
            "notes": [],
            "sections": [],
            "stats": {"totalNotes": 0, "rightNotes": 0, "leftNotes": 0, "minPitch": 60, "maxPitch": 60},
        }

    # Shift song so first note begins cleanly around 1.0s (breathing lead-in)
    first_start = min(n["start"] for n in notes)
    lead_offset = max(0.0, first_start - 0.8)
    if lead_offset > 0:
        for n in notes:
            n["start"] = round(n["start"] - lead_offset, 4)
            n["end"] = round(n["end"] - lead_offset, 4)

    bpm = bpm_override or estimate_bpm(notes)
    notes = _split_hands_smart(notes)

    if diff == "easy":
        notes = _quantize_notes(notes, bpm=bpm, subdiv=2, strength=0.72)
        beat_sec = 60.0 / bpm
        notes = _limit_polyphony(notes, max_rh=1, max_lh=1, min_gap_lh=beat_sec * 1.5)
    elif diff == "medium":
        notes = _quantize_notes(notes, bpm=bpm, subdiv=4, strength=0.55)
        notes = _limit_polyphony(notes, max_rh=2, max_lh=2, min_gap_lh=0.22)
    else:
        notes = _quantize_notes(notes, bpm=bpm, subdiv=4, strength=0.25)
        notes = _limit_polyphony(notes, max_rh=4, max_lh=4, min_gap_lh=0.0)

    # Re-ensure no overlapping same-pitch after quantization
    final_notes: list[dict[str, Any]] = []
    last_p: dict[int, dict[str, Any]] = {}
    for n in notes:
        p = n["pitch"]
        prev = last_p.get(p)
        if prev and prev["end"] > n["start"] - 0.015:
            prev["end"] = round(max(prev["start"] + 0.06, n["start"] - 0.015), 4)
        item = {
            "pitch": p,
            "start": round(float(n["start"]), 4),
            "duration": round(max(0.07, float(n["end"] - n["start"])), 4),
            "end": round(max(float(n["start"]) + 0.07, float(n["end"])), 4),
            "velocity": int(n["velocity"]),
            "hand": n["hand"],
            "finger": 3,
        }
        final_notes.append(item)
        last_p[p] = item

    final_notes = _assign_fingerings(final_notes)

    total_dur = max((n["end"] for n in final_notes), default=0.0)
    bar_sec = (60.0 / bpm) * 4.0
    section_step = bar_sec * 8.0
    sections: list[dict[str, Any]] = []
    if total_dur > 4.0:
        n_sec = max(1, min(12, int(math.ceil(total_dur / max(8.0, section_step)))))
        for idx in range(n_sec):
            t_sec = round(idx * section_step, 2)
            if t_sec < total_dur - 1.0:
                label = "Wstęp" if idx == 0 else (f"Finał" if idx == n_sec - 1 and n_sec > 2 else f"Część {idx + 1}")
                sections.append({"label": label, "time": t_sec})

    rh_cnt = sum(1 for n in final_notes if n["hand"] == "right")
    lh_cnt = len(final_notes) - rh_cnt
    pitches = [n["pitch"] for n in final_notes]

    return {
        "bpm": int(bpm),
        "duration": round(total_dur, 2),
        "notes": final_notes,
        "sections": sections,
        "stats": {
            "totalNotes": len(final_notes),
            "rightNotes": rh_cnt,
            "leftNotes": lh_cnt,
            "minPitch": min(pitches) if pitches else 60,
            "maxPitch": max(pitches) if pitches else 60,
        },
    }
