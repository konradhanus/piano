# FastAPI YouTube & Audio Backend

> 81 nodes · cohesion 0.05

## Key Concepts

- **server.py** (46 connections) — `backend/server.py`
- **transcriber.py** (25 connections) — `backend/transcriber.py`
- **_run_upload_job()** (13 connections) — `backend/server.py`
- **Any** (12 connections)
- **_run_youtube_job()** (12 connections) — `backend/server.py`
- **transcribe_wav_file()** (10 connections) — `backend/transcriber.py`
- **download_youtube_audio()** (9 connections) — `backend/transcriber.py`
- **api_transcribe_upload()** (8 connections) — `backend/server.py`
- **api_transcribe_youtube()** (8 connections) — `backend/server.py`
- **_build_song_payload()** (8 connections) — `backend/server.py`
- **api_download_midi()** (7 connections) — `backend/server.py`
- **_load_library_record()** (7 connections) — `backend/server.py`
- **_set_job()** (7 connections) — `backend/server.py`
- **decode_to_22k_wav()** (7 connections) — `backend/transcriber.py`
- **Any** (7 connections)
- **get** (7 connections)
- **ensure_onnx_model()** (6 connections) — `backend/transcriber.py`
- **get_engine_capabilities()** (6 connections) — `backend/transcriber.py`
- **search_youtube()** (6 connections) — `backend/transcriber.py`
- **time** (6 connections)
- **api_get_library_song()** (5 connections) — `backend/server.py`
- **api_list_library()** (5 connections) — `backend/server.py`
- **_save_library_record()** (5 connections) — `backend/server.py`
- **_decode_basic_pitch_notes()** (5 connections) — `backend/transcriber.py`
- **_fallback_scipy_transcribe()** (5 connections) — `backend/transcriber.py`
- *... and 56 more nodes in this community*

## Relationships

- [Casio SMF MIDI File Writer](Casio_SMF_MIDI_File_Writer.md) (5 shared connections)
- [Casio 61-Key Smart Arranger](Casio_61-Key_Smart_Arranger.md) (3 shared connections)

## Source Files

- `backend/server.py`
- `backend/transcriber.py`

## Audit Trail

- EXTRACTED: 179 (97%)
- INFERRED: 5 (3%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*