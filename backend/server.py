"""FastAPI Backend Server for Piano Studio.

Provides:
  - YouTube search via yt-dlp
  - YouTube URL -> Piano MIDI transcription (yt-dlp + ffmpeg + Basic Pitch ONNX + Casio LK-280 Arranger)
  - Local Audio upload (MP3/WAV/OGG/M4A/FLAC) -> Piano MIDI transcription
  - Persistent custom library storage + instant re-arrangement across Easy / Medium / Full tiers
  - Casio LK-280 compatible .mid export (Ch 3 Left / Ch 4 Right)
  - Serves built React frontend (frontend/dist) for 1-click local launch
"""

from __future__ import annotations

import json
import re
import shutil
import threading
import time
import uuid
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from typing import Any

from fastapi import FastAPI, File, Form, HTTPException, Query, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, Response
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from arranger import arrange_for_casio_lk280
from midi_writer import notes_to_casio_midi
from transcriber import (
    decode_to_22k_wav,
    download_youtube_audio,
    ensure_onnx_model,
    get_engine_capabilities,
    search_youtube,
    transcribe_wav_file,
)


ROOT_DIR = Path(__file__).resolve().parent.parent
BACKEND_DIR = Path(__file__).resolve().parent
DATA_DIR = BACKEND_DIR / "data"
LIBRARY_DIR = DATA_DIR / "library"
TMP_DIR = DATA_DIR / "tmp"
FRONTEND_DIST = ROOT_DIR / "frontend" / "dist"

LIBRARY_DIR.mkdir(parents=True, exist_ok=True)
TMP_DIR.mkdir(parents=True, exist_ok=True)

app = FastAPI(title="Piano Studio — Casio LK-280 & YouTube-to-Piano API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.middleware("http")
async def _private_network_access_middleware(request, call_next):
    """Allow HTTPS pages (e.g. konradhanus.github.io/piano) to talk to local 127.0.0.1:8765."""
    if request.method == "OPTIONS":
        resp = Response(status_code=204)
        resp.headers["Access-Control-Allow-Origin"] = request.headers.get("origin", "*")
        resp.headers["Access-Control-Allow-Methods"] = "GET, POST, DELETE, OPTIONS"
        resp.headers["Access-Control-Allow-Headers"] = request.headers.get("access-control-request-headers", "*")
        resp.headers["Access-Control-Allow-Private-Network"] = "true"
        return resp
    resp = await call_next(request)
    resp.headers["Access-Control-Allow-Private-Network"] = "true"
    return resp

_EXECUTOR = ThreadPoolExecutor(max_workers=2)
_JOBS_LOCK = threading.Lock()
_JOBS: dict[str, dict[str, Any]] = {}


class YouTubeRequest(BaseModel):
    url: str = Field(..., min_length=5)
    difficulty: str = Field(default="medium")
    start_sec: float = Field(default=0.0, ge=0.0)
    end_sec: float | None = Field(default=None)
    fit_61_keys: bool = Field(default=True)


def _set_job(job_id: str, **updates: Any) -> None:
    with _JOBS_LOCK:
        if job_id in _JOBS:
            _JOBS[job_id].update(updates)
            _JOBS[job_id]["updatedAt"] = time.time()


def _safe_filename(name: str) -> str:
    clean = re.sub(r"[^a-zA-Z0-9_\-\s]+", "", name or "piano_studio_utwor").strip()
    clean = re.sub(r"\s+", "_", clean)[:60]
    return clean or "piano_studio_utwor"


def _save_library_record(record: dict[str, Any]) -> None:
    path = LIBRARY_DIR / f"{record['id']}.json"
    path.write_text(json.dumps(record, ensure_ascii=False), encoding="utf-8")


def _load_library_record(song_id: str) -> dict[str, Any]:
    if not re.match(r"^[a-zA-Z0-9_\-]+$", song_id):
        raise HTTPException(status_code=400, detail="Nieprawidłowy identyfikator utworu.")
    path = LIBRARY_DIR / f"{song_id}.json"
    if not path.is_file():
        raise HTTPException(status_code=404, detail="Nie znaleziono utworu w bibliotece.")
    return json.loads(path.read_text(encoding="utf-8"))


def _build_song_payload(record: dict[str, Any], difficulty: str | None = None, fit_61: bool | None = None) -> dict[str, Any]:
    diff = difficulty or record.get("defaultDifficulty", "medium")
    fit = record.get("fit61", True) if fit_61 is None else fit_61
    arranged = arrange_for_casio_lk280(record.get("rawNotes", []), difficulty=diff, fit_61=fit)
    diff_level = 2 if diff == "easy" else (3 if diff == "medium" else 4)
    return {
        "id": record["id"],
        "title": record["title"],
        "artist": record.get("artist", "YouTube"),
        "category": "YouTube i własne",
        "source": record.get("source", "youtube"),
        "sourceUrl": record.get("sourceUrl", ""),
        "thumbnail": record.get("thumbnail", ""),
        "engine": record.get("engine", "basic-pitch-onnx"),
        "difficulty": diff_level,
        "arrangementPreset": diff,
        "fit61": fit,
        "bpm": arranged["bpm"],
        "duration": arranged["duration"],
        "timeSignature": [4, 4],
        "notes": arranged["notes"],
        "sections": arranged["sections"],
        "stats": arranged["stats"],
        "createdAt": record.get("createdAt", 0),
        "description": f"Transkrypcja AI ({record.get('engine', 'Basic Pitch')}) przystosowana do 61 klawiszy Casio LK-280.",
    }


def _run_youtube_job(job_id: str, req: YouTubeRequest) -> None:
    work_dir = TMP_DIR / job_id
    try:
        def cb(frac: float, msg: str) -> None:
            _set_job(job_id, status="running", progress=int(round(frac * 100)), message=msg)

        wav_path, meta = download_youtube_audio(
            req.url,
            work_dir,
            start_sec=req.start_sec,
            end_sec=req.end_sec,
            progress_cb=cb,
        )
        raw_notes, engine = transcribe_wav_file(wav_path, progress_cb=cb)
        if not raw_notes:
            raise RuntimeError("Nie wykryto wyraźnych dźwięków muzycznych w wybranym fragmencie audio.")

        cb(0.95, "Układanie aranżacji na 61 klawiszy Casio LK-280 (lewa i prawa ręka)…")
        song_id = f"yt_{uuid.uuid4().hex[:10]}"
        record = {
            "id": song_id,
            "title": meta["title"],
            "artist": meta["artist"],
            "source": "youtube",
            "sourceUrl": meta["sourceUrl"],
            "thumbnail": meta["thumbnail"],
            "engine": engine,
            "defaultDifficulty": req.difficulty,
            "fit61": req.fit_61_keys,
            "createdAt": time.time(),
            "rawNotes": raw_notes,
        }
        _save_library_record(record)
        song_payload = _build_song_payload(record, difficulty=req.difficulty, fit_61=req.fit_61_keys)
        _set_job(job_id, status="done", progress=100, message="Gotowe do gry na Casio LK-280.", song=song_payload)
    except Exception as exc:
        _set_job(job_id, status="error", progress=0, message=str(exc))
    finally:
        shutil.rmtree(work_dir, ignore_errors=True)


def _run_upload_job(
    job_id: str,
    src_path: Path,
    original_name: str,
    difficulty: str,
    start_sec: float,
    end_sec: float | None,
    fit_61_keys: bool,
) -> None:
    work_dir = src_path.parent
    try:
        def cb(frac: float, msg: str) -> None:
            _set_job(job_id, status="running", progress=int(round(frac * 100)), message=msg)

        cb(0.20, "Dekodowanie pliku audio (ffmpeg 22 kHz)…")
        wav_path = decode_to_22k_wav(src_path, work_dir / "audio_22k.wav", start_sec=start_sec, end_sec=end_sec)
        raw_notes, engine = transcribe_wav_file(wav_path, progress_cb=cb)
        if not raw_notes:
            raise RuntimeError("Nie wykryto wyraźnych nut w przesłanym pliku audio.")

        cb(0.95, "Układanie aranżacji na 61 klawiszy Casio LK-280…")
        song_id = f"up_{uuid.uuid4().hex[:10]}"
        clean_title = Path(original_name).stem.replace("_", " ").replace("-", " ").strip() or "Przesłany utwór"
        record = {
            "id": song_id,
            "title": clean_title,
            "artist": "Własny plik audio",
            "source": "upload",
            "sourceUrl": "",
            "thumbnail": "",
            "engine": engine,
            "defaultDifficulty": difficulty,
            "fit61": fit_61_keys,
            "createdAt": time.time(),
            "rawNotes": raw_notes,
        }
        _save_library_record(record)
        song_payload = _build_song_payload(record, difficulty=difficulty, fit_61=fit_61_keys)
        _set_job(job_id, status="done", progress=100, message="Gotowe do gry na Casio LK-280.", song=song_payload)
    except Exception as exc:
        _set_job(job_id, status="error", progress=0, message=str(exc))
    finally:
        shutil.rmtree(work_dir, ignore_errors=True)


@app.on_event("startup")
def _startup_warmup() -> None:
    # Ensure ONNX model exists without blocking startup if offline
    threading.Thread(target=ensure_onnx_model, daemon=True).start()


@app.get("/api/health")
def api_health() -> dict[str, Any]:
    caps = get_engine_capabilities()
    return {"ok": True, "service": "piano-studio-backend", "capabilities": caps}


@app.get("/api/youtube/search")
def api_youtube_search(q: str = Query(..., min_length=2), limit: int = Query(6, ge=1, le=10)) -> dict[str, Any]:
    try:
        items = search_youtube(q, limit=limit)
        return {"results": items}
    except Exception as exc:
        raise HTTPException(status_code=400, detail=str(exc))


@app.post("/api/transcribe/youtube")
def api_transcribe_youtube(req: YouTubeRequest) -> dict[str, Any]:
    url = req.url.strip()
    if not re.match(r"^https?://", url):
        raise HTTPException(status_code=400, detail="Podaj pełny link URL z YouTube (zaczynający się od https://).")
    job_id = uuid.uuid4().hex[:12]
    with _JOBS_LOCK:
        _JOBS[job_id] = {
            "id": job_id,
            "status": "queued",
            "progress": 4,
            "message": "Przygotowywanie zadania konwersji YouTube…",
            "createdAt": time.time(),
            "updatedAt": time.time(),
            "song": None,
        }
    _EXECUTOR.submit(_run_youtube_job, job_id, req)
    return {"jobId": job_id}


@app.post("/api/transcribe/upload")
async def api_transcribe_upload(
    file: UploadFile = File(...),
    difficulty: str = Form("medium"),
    start_sec: float = Form(0.0),
    end_sec: str = Form(""),
    fit_61_keys: bool = Form(True),
) -> dict[str, Any]:
    job_id = uuid.uuid4().hex[:12]
    work_dir = TMP_DIR / job_id
    work_dir.mkdir(parents=True, exist_ok=True)
    ext = Path(file.filename or "audio.mp3").suffix.lower() or ".mp3"
    if ext not in {".mp3", ".wav", ".ogg", ".m4a", ".flac", ".webm", ".aac", ".opus"}:
        shutil.rmtree(work_dir, ignore_errors=True)
        raise HTTPException(status_code=400, detail="Obsługiwane formaty audio: MP3, WAV, OGG, M4A, FLAC, WEBM.")
    src_path = work_dir / f"upload{ext}"
    content = await file.read()
    if len(content) > 60 * 1024 * 1024:
        shutil.rmtree(work_dir, ignore_errors=True)
        raise HTTPException(status_code=400, detail="Plik przekracza maksymalny rozmiar 60 MB.")
    src_path.write_bytes(content)

    parsed_end: float | None = None
    if end_sec.strip():
        try:
            parsed_end = float(end_sec)
        except ValueError:
            parsed_end = None

    with _JOBS_LOCK:
        _JOBS[job_id] = {
            "id": job_id,
            "status": "queued",
            "progress": 8,
            "message": "Przesłano plik audio, uruchamianie analizy…",
            "createdAt": time.time(),
            "updatedAt": time.time(),
            "song": None,
        }
    _EXECUTOR.submit(
        _run_upload_job,
        job_id,
        src_path,
        file.filename or "audio.mp3",
        difficulty,
        start_sec,
        parsed_end,
        fit_61_keys,
    )
    return {"jobId": job_id}


@app.get("/api/jobs/{job_id}")
def api_job_status(job_id: str) -> dict[str, Any]:
    with _JOBS_LOCK:
        job = _JOBS.get(job_id)
        if not job:
            raise HTTPException(status_code=404, detail="Nie znaleziono zadania konwersji.")
        return dict(job)


@app.get("/api/library")
def api_list_library() -> dict[str, Any]:
    items: list[dict[str, Any]] = []
    for f in sorted(LIBRARY_DIR.glob("*.json"), key=lambda p: p.stat().st_mtime, reverse=True):
        try:
            rec = json.loads(f.read_text(encoding="utf-8"))
            payload = _build_song_payload(rec)
            items.append(payload)
        except Exception:
            continue
    return {"songs": items}


@app.get("/api/library/{song_id}")
def api_get_library_song(
    song_id: str,
    difficulty: str | None = Query(None),
    fit_61: bool | None = Query(None),
) -> dict[str, Any]:
    rec = _load_library_record(song_id)
    return _build_song_payload(rec, difficulty=difficulty, fit_61=fit_61)


@app.delete("/api/library/{song_id}")
def api_delete_library_song(song_id: str) -> dict[str, Any]:
    _load_library_record(song_id)
    (LIBRARY_DIR / f"{song_id}.json").unlink(missing_ok=True)
    return {"deleted": song_id}


@app.get("/api/library/{song_id}/midi")
def api_download_midi(song_id: str, difficulty: str = Query("medium"), fit_61: bool = Query(True)) -> Response:
    rec = _load_library_record(song_id)
    payload = _build_song_payload(rec, difficulty=difficulty, fit_61=fit_61)
    midi_bytes = notes_to_casio_midi(payload["notes"], bpm=payload["bpm"], title=payload["title"])
    fname = f"{_safe_filename(payload['title'])}_{difficulty}_LK280.mid"
    return Response(
        content=midi_bytes,
        media_type="audio/midi",
        headers={"Content-Disposition": f'attachment; filename="{fname}"'},
    )


# Serve built Vite production bundle if present
if FRONTEND_DIST.is_dir():
    assets_dir = FRONTEND_DIST / "assets"
    if assets_dir.is_dir():
        app.mount("/assets", StaticFiles(directory=str(assets_dir)), name="assets")

    @app.get("/{full_path:path}")
    def serve_spa(full_path: str) -> FileResponse:
        candidate = FRONTEND_DIST / full_path
        if full_path and candidate.is_file():
            return FileResponse(str(candidate))
        return FileResponse(str(FRONTEND_DIST / "index.html"))


if __name__ == "__main__":
    import uvicorn

    print("Piano Studio działa pod adresem: http://localhost:8765")
    uvicorn.run("server:app", host="127.0.0.1", port=8765, reload=False)
