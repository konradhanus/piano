# Casio 61-Key Smart Arranger

> 20 nodes · cohesion 0.19

## Key Concepts

- **arranger.py** (13 connections) — `backend/arranger.py`
- **arrange_for_casio_lk280()** (12 connections) — `backend/arranger.py`
- **Any** (8 connections)
- **_assign_fingerings()** (5 connections) — `backend/arranger.py`
- **_group_chords()** (5 connections) — `backend/arranger.py`
- **_limit_polyphony()** (5 connections) — `backend/arranger.py`
- **_split_hands_smart()** (5 connections) — `backend/arranger.py`
- **_clean_raw_notes()** (4 connections) — `backend/arranger.py`
- **estimate_bpm()** (4 connections) — `backend/arranger.py`
- **_quantize_notes()** (4 connections) — `backend/arranger.py`
- **fit_to_casio_61()** (3 connections) — `backend/arranger.py`
- **math** (2 connections)
- **Smart Piano Arranger tailored for the 61-key Casio LK-280 (C2=36 .. C7=96).…** (1 connections) — `backend/arranger.py`
- **Assign 'left' or 'right' hand using pitch continuity and hand-span constraints.** (1 connections) — `backend/arranger.py`
- **Octave-fold pitch into Casio LK-280 61-key range [36, 96].** (1 connections) — `backend/arranger.py`
- **Softly pull note starts toward a musical beat grid (subdiv=4 -> 16th notes, 2…** (1 connections) — `backend/arranger.py`
- **Keep top melody voices in RH and solid bass/harmony voices in LH.** (1 connections) — `backend/arranger.py`
- **Compute ergonomic 1..5 finger suggestions independently per hand.** (1 connections) — `backend/arranger.py`
- **Estimate musical tempo (BPM) from inter-onset intervals.** (1 connections) — `backend/arranger.py`
- **Build a complete, playable Casio LK-280 arrangement dict from raw transcribed…** (1 connections) — `backend/arranger.py`

## Relationships

- [FastAPI YouTube & Audio Backend](FastAPI_YouTube_&_Audio_Backend.md) (3 shared connections)
- [Casio SMF MIDI File Writer](Casio_SMF_MIDI_File_Writer.md) (1 shared connections)

## Source Files

- `backend/arranger.py`

## Audit Trail

- EXTRACTED: 41 (100%)
- INFERRED: 0 (0%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*