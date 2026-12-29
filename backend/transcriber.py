"""Audio & YouTube to Polyphonic Piano Transcription Engine.

Uses:
  - yt-dlp for YouTube audio downloading and search
  - ffmpeg for fast resampling to 22050 Hz mono PCM WAV
  - Spotify Basic Pitch neural network (nmp.onnx) via onnxruntime (CPU)
    with exact overlapping-window unwrapping and onset-guided polyphonic note decoding.
"""

from __future__ import annotations

import json
import os
import shutil
import subprocess
import sys
import urllib.request
from pathlib import Path
from typing import Any, Callable

import numpy as np
import soundfile as sf

try:
    import onnxruntime as ort
except Exception:  # pragma: no cover
    ort = None  # type: ignore


BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "models" / "nmp.onnx"
MODEL_URL = "https://raw.githubusercontent.com/spotify/basic-pitch/main/basic_pitch/saved_models/icassp_2022/nmp.onnx"

# Official Spotify Basic Pitch ICASSP 2022 audio constants
AUDIO_SAMPLE_RATE = 22050
FFT_HOP = 256
ANNOTATIONS_FPS = AUDIO_SAMPLE_RATE / FFT_HOP  # 86.1328125 Hz
AUDIO_N_SAMPLES = 43844
N_OVERLAP_FRAMES = 30
OVERLAP_LEN = N_OVERLAP_FRAMES * FFT_HOP  # 7680 samples
HOP_SIZE = AUDIO_N_SAMPLES - OVERLAP_LEN  # 36164 samples
MIDI_OFFSET = 21  # A0 = index 0 .. C8 = index 87

_ORT_SESSION: Any = None


def find_ffmpeg() -> str | None:
    """Locate ffmpeg executable on Windows/Linux/macOS."""
    in_path = shutil.which("ffmpeg")
    if in_path:
        return in_path
    candidates = [
        r"C:\ffmpeg\bin\ffmpeg.exe",
        r"C:\Program Files\ffmpeg\bin\ffmpeg.exe",
        r"C:\Program Files (x86)\YouTube Playlist Downloader\ffmpeg.exe",
    ]
    for c in candidates:
        if os.path.isfile(c):
            return c
    try:
        import imageio_ffmpeg  # type: ignore

        exe = imageio_ffmpeg.get_ffmpeg_exe()
        if exe and os.path.isfile(exe):
            return exe
    except Exception:
        pass
    return None


def find_yt_dlp_cmd() -> list[str] | None:
    """Return command prefix to run yt-dlp."""
    exe = shutil.which("yt-dlp")
    if exe:
        return [exe]
    try:
        import yt_dlp  # noqa: F401

        return [sys.executable, "-m", "yt_dlp"]
    except Exception:
        return None


def ensure_onnx_model() -> Path | None:
    """Ensure Basic Pitch nmp.onnx is downloaded and return its path."""
    if MODEL_PATH.is_file() and MODEL_PATH.stat().st_size > 100_000:
        return MODEL_PATH
    try:
        MODEL_PATH.parent.mkdir(parents=True, exist_ok=True)
        urllib.request.urlretrieve(MODEL_URL, str(MODEL_PATH))
        if MODEL_PATH.is_file() and MODEL_PATH.stat().st_size > 100_000:
            return MODEL_PATH
    except Exception:
        return None
    return None


def _get_ort_session() -> Any:
    global _ORT_SESSION
    if _ORT_SESSION is not None:
        return _ORT_SESSION
    if ort is None:
        return None
    path = ensure_onnx_model()
    if path is None:
        return None
    opts = ort.SessionOptions()
    opts.graph_optimization_level = ort.GraphOptimizationLevel.ORT_ENABLE_ALL
    _ORT_SESSION = ort.InferenceSession(str(path), sess_options=opts, providers=["CPUExecutionProvider"])
    return _ORT_SESSION


def get_engine_capabilities() -> dict[str, Any]:
    ffmpeg = find_ffmpeg()
    ytdlp = find_yt_dlp_cmd()
    model_ok = MODEL_PATH.is_file() and MODEL_PATH.stat().st_size > 100_000
    return {
        "ffmpeg": bool(ffmpeg),
        "ffmpegPath": ffmpeg,
        "ytDlp": bool(ytdlp),
        "onnxRuntime": ort is not None,
        "basicPitchModel": model_ok,
    }


def search_youtube(query: str, limit: int = 6) -> list[dict[str, Any]]:
    """Search YouTube videos via yt-dlp without requiring an API key."""
    cmd_base = find_yt_dlp_cmd()
    if not cmd_base:
        raise RuntimeError("Nie znaleziono narzędzia yt-dlp w środowisku Python.")
    q = query.strip()
    if not q:
        return []
    limit = max(1, min(10, int(limit)))
    cmd = [
        *cmd_base,
        "--flat-playlist",
        "--dump-single-json",
        "--no-warnings",
        f"ytsearch{limit}:{q}",
    ]
    proc = subprocess.run(cmd, capture_output=True, text=True, timeout=35, encoding="utf-8", errors="replace")
    if proc.returncode != 0:
        raise RuntimeError(f"Błąd wyszukiwania YouTube: {proc.stderr.strip()[:260]}")
    data = json.loads(proc.stdout or "{}")
    entries = data.get("entries") or []
    results: list[dict[str, Any]] = []
    for item in entries:
        if not item:
            continue
        vid = item.get("id") or ""
        url = item.get("webpage_url") or item.get("url") or (f"https://www.youtube.com/watch?v={vid}" if vid else "")
        if not url.startswith("http"):
            url = f"https://www.youtube.com/watch?v={vid}"
        thumbs = item.get("thumbnails") or []
        thumb = thumbs[-1].get("url") if thumbs else (f"https://i.ytimg.com/vi/{vid}/mqdefault.jpg" if vid else "")
        results.append(
            {
                "id": vid,
                "title": item.get("title") or "Bez tytułu",
                "channel": item.get("channel") or item.get("uploader") or "",
                "duration": int(item.get("duration") or 0),
                "url": url,
                "thumbnail": thumb,
            }
        )
    return results


def download_youtube_audio(
    url: str,
    work_dir: Path,
    start_sec: float = 0.0,
    end_sec: float | None = None,
    progress_cb: Callable[[float, str], None] | None = None,
) -> tuple[Path, dict[str, Any]]:
    """Download audio from a YouTube URL and return (wav_path_22k, metadata)."""
    cmd_base = find_yt_dlp_cmd()
    if not cmd_base:
        raise RuntimeError("Brak yt-dlp. Zainstaluj pakiet poleceniem: pip install yt-dlp")
    ffmpeg = find_ffmpeg()
    if not ffmpeg:
        raise RuntimeError("Brak ffmpeg. Zainstaluj ffmpeg i dodaj go do zmiennej PATH.")

    work_dir.mkdir(parents=True, exist_ok=True)
    if progress_cb:
        progress_cb(0.08, "Pobieranie informacji o filmie z YouTube…")

    # Fetch metadata first
    info_cmd = [
        *cmd_base,
        "--no-playlist",
        "--dump-single-json",
        "--no-warnings",
        url,
    ]
    info_proc = subprocess.run(info_cmd, capture_output=True, text=True, timeout=45, encoding="utf-8", errors="replace")
    if info_proc.returncode != 0:
        err = (info_proc.stderr or info_proc.stdout or "").strip()
        raise RuntimeError(f"Nie udało się odczytać linku YouTube: {err[:280]}")
    info = json.loads(info_proc.stdout)
    meta = {
        "title": info.get("title") or "Utwór z YouTube",
        "artist": info.get("artist") or info.get("channel") or info.get("uploader") or "YouTube",
        "sourceUrl": info.get("webpage_url") or url,
        "videoId": info.get("id") or "",
        "thumbnail": info.get("thumbnail") or "",
        "originalDuration": float(info.get("duration") or 0),
    }

    if progress_cb:
        progress_cb(0.22, f"Pobieranie ścieżki audio: {meta['title'][:46]}…")

    raw_template = str(work_dir / "source.%(ext)s")
    dl_cmd = [
        *cmd_base,
        "--no-playlist",
        "-f",
        "bestaudio[ext=m4a]/bestaudio/best",
        "--no-warnings",
        "--ffmpeg-location",
        str(Path(ffmpeg).parent),
        "-o",
        raw_template,
        url,
    ]
    dl_proc = subprocess.run(dl_cmd, capture_output=True, text=True, timeout=180, encoding="utf-8", errors="replace")
    if dl_proc.returncode != 0:
        raise RuntimeError(f"Błąd pobierania audio z YouTube: {dl_proc.stderr.strip()[:280]}")

    downloaded_files = [p for p in work_dir.glob("source.*") if p.is_file() and p.suffix.lower() != ".part"]
    if not downloaded_files:
        raise RuntimeError("Pobieranie zakończone, ale nie znaleziono pliku audio.")
    raw_audio = downloaded_files[0]

    if progress_cb:
        progress_cb(0.40, "Dekodowanie i normalizacja audio (ffmpeg 22 kHz)…")

    wav_path = decode_to_22k_wav(raw_audio, work_dir / "audio_22k.wav", start_sec=start_sec, end_sec=end_sec)
    return wav_path, meta


def decode_to_22k_wav(
    src_path: Path,
    dst_path: Path,
    start_sec: float = 0.0,
    end_sec: float | None = None,
    max_duration: float = 360.0,
) -> Path:
    """Convert any audio file into normalized 22050 Hz mono WAV for Basic Pitch."""
    ffmpeg = find_ffmpeg()
    if not ffmpeg:
        raise RuntimeError("Nie znaleziono ffmpeg.")

    start_sec = max(0.0, float(start_sec or 0.0))
    cmd = [ffmpeg, "-y", "-hide_banner", "-loglevel", "error"]
    if start_sec > 0.0:
        cmd.extend(["-ss", f"{start_sec:.3f}"])
    cmd.extend(["-i", str(src_path)])

    if end_sec is not None and float(end_sec) > start_sec + 1.0:
        dur = min(max_duration, float(end_sec) - start_sec)
        cmd.extend(["-t", f"{dur:.3f}"])
    else:
        cmd.extend(["-t", f"{max_duration:.3f}"])

    # Gentle loudness normalization + slight sub-bass highpass so piano/melody stands out cleanly
    cmd.extend(
        [
            "-ac",
            "1",
            "-ar",
            str(AUDIO_SAMPLE_RATE),
            "-af",
            "highpass=f=45,dynaudnorm=f=150:g=11",
            "-sample_fmt",
            "s16",
            str(dst_path),
        ]
    )
    proc = subprocess.run(cmd, capture_output=True, text=True, timeout=120, encoding="utf-8", errors="replace")
    if proc.returncode != 0 or not dst_path.is_file():
        raise RuntimeError(f"Błąd dekodowania audio (ffmpeg): {proc.stderr.strip()[:260]}")
    return dst_path


def _infer_basic_pitch_posteriors(
    audio: np.ndarray,
    progress_cb: Callable[[float, str], None] | None = None,
) -> tuple[np.ndarray, np.ndarray]:
    """Run Spotify Basic Pitch ONNX windowed inference and return (notes_matrix, onsets_matrix) of shape (T, 88)."""
    sess = _get_ort_session()
    if sess is None:
        raise RuntimeError("Model Basic Pitch ONNX niedostępny.")

    audio = np.asarray(audio, dtype=np.float32)
    if audio.ndim > 1:
        audio = audio.mean(axis=1)
    peak = float(np.max(np.abs(audio))) if audio.size else 0.0
    if peak > 1e-6:
        audio = audio / peak

    original_length = len(audio)
    # Pad front by half overlap just like Spotify's official Basic Pitch inference
    pad_front = OVERLAP_LEN // 2
    padded = np.concatenate([np.zeros(pad_front, dtype=np.float32), audio])

    # Build overlapping windows of exact size AUDIO_N_SAMPLES
    windows: list[np.ndarray] = []
    pos = 0
    while pos < len(padded):
        chunk = padded[pos : pos + AUDIO_N_SAMPLES]
        if len(chunk) < AUDIO_N_SAMPLES:
            chunk = np.pad(chunk, (0, AUDIO_N_SAMPLES - len(chunk)), mode="constant")
        windows.append(chunk)
        if pos + AUDIO_N_SAMPLES >= len(padded):
            break
        pos += HOP_SIZE

    input_name = sess.get_inputs()[0].name
    out_names = [o.name for o in sess.get_outputs()]
    # Verified tensor indices:
    # StatefulPartitionedCall:2 -> onset (T, 88)
    # StatefulPartitionedCall:1 -> note  (T, 88)
    onset_idx = next((i for i, n in enumerate(out_names) if n.endswith(":2")), 0)
    note_idx = next((i for i, n in enumerate(out_names) if n.endswith(":1")), 1)

    # Batch inference (4 windows per batch for smooth progress updates and low memory)
    batch_size = 4
    half_ov = N_OVERLAP_FRAMES // 2
    note_chunks: list[np.ndarray] = []
    onset_chunks: list[np.ndarray] = []

    total_w = max(1, len(windows))
    for i in range(0, len(windows), batch_size):
        batch = np.stack(windows[i : i + batch_size], axis=0)[:, :, np.newaxis]
        outs = sess.run(None, {input_name: batch})
        notes_b = outs[note_idx]    # (B, 172, 88)
        onsets_b = outs[onset_idx]  # (B, 172, 88)

        for j in range(notes_b.shape[0]):
            # Unwrap overlap exactly as Basic Pitch does: discard half_ov frames at both edges
            n_slice = notes_b[j, half_ov : notes_b.shape[1] - half_ov, :]
            o_slice = onsets_b[j, half_ov : onsets_b.shape[1] - half_ov, :]
            note_chunks.append(n_slice)
            onset_chunks.append(o_slice)

        if progress_cb:
            done = min(total_w, i + batch_size)
            frac = 0.45 + 0.42 * (done / total_w)
            progress_cb(frac, f"Analiza polifoniczna AI (Basic Pitch): {int(done * 100 / total_w)}%…")

    notes_full = np.concatenate(note_chunks, axis=0)
    onsets_full = np.concatenate(onset_chunks, axis=0)

    n_expected_frames = int(np.ceil(original_length / FFT_HOP))
    notes_full = notes_full[:n_expected_frames]
    onsets_full = onsets_full[:n_expected_frames]
    return notes_full, onsets_full


def _decode_basic_pitch_notes(
    frames: np.ndarray,
    onsets: np.ndarray,
    onset_thresh: float = 0.48,
    frame_thresh: float = 0.30,
    min_note_frames: int = 5,
    energy_tol: int = 11,
    melodia_trick: bool = True,
) -> list[dict[str, Any]]:
    """Decode Basic Pitch (frames, onsets) posteriorgrams into discrete MIDI note events.

    Follows Spotify Basic Pitch's official onset-guided backwards peak tracking algorithm.
    """
    n_frames, n_freqs = frames.shape
    if n_frames < 3:
        return []

    # 1. Local temporal maxima in onset matrix above onset_thresh
    prev_o = np.pad(onsets[:-1], ((1, 0), (0, 0)), mode="constant")
    next_o = np.pad(onsets[1:], ((0, 1), (0, 0)), mode="constant")
    is_peak = (onsets >= onset_thresh) & (onsets >= prev_o) & (onsets > next_o)

    remaining_energy = frames.copy()
    note_events: list[tuple[int, int, int, float]] = []  # (start_f, end_f, pitch_idx, amplitude)

    # Sort detected onsets from end to start (Spotify Basic Pitch trick: ensures clean termination on re-attacks)
    peak_times, peak_freqs = np.where(is_peak)
    order = np.argsort(-peak_times)

    for idx in order:
        t_start = int(peak_times[idx])
        freq_idx = int(peak_freqs[idx])
        if t_start >= n_frames - 1:
            continue

        # Trace forward while remaining energy stays active (with short dip tolerance)
        i = t_start
        k = 0
        while i < n_frames - 1 and k < energy_tol:
            if remaining_energy[i, freq_idx] < frame_thresh:
                k += 1
            else:
                k = 0
            i += 1
        i -= k  # Step back over trailing silence frames

        if i - t_start <= min_note_frames:
            continue

        # Zero out consumed energy (plus small bleed suppression on ±1 semitone)
        remaining_energy[t_start:i, freq_idx] = 0.0
        if freq_idx > 0:
            remaining_energy[t_start:i, freq_idx - 1] *= 0.35
        if freq_idx < n_freqs - 1:
            remaining_energy[t_start:i, freq_idx + 1] *= 0.35

        amp = float(np.mean(frames[t_start:i, freq_idx]))
        onset_val = float(onsets[t_start, freq_idx])
        vel_score = 0.55 * amp + 0.45 * onset_val
        note_events.append((t_start, i, freq_idx, vel_score))

    # 2. Melodia trick: pick up smooth legato / vocal / sustained piano notes with weak onsets
    if melodia_trick:
        rem = remaining_energy.copy()
        rem[rem < frame_thresh] = 0.0
        max_extra = 450
        extra_count = 0
        while extra_count < max_extra:
            flat_idx = int(np.argmax(rem))
            max_val = float(rem.flat[flat_idx])
            if max_val < max(frame_thresh + 0.14, 0.46):
                break
            t_peak, freq_idx = divmod(flat_idx, n_freqs)

            # Trace forward
            i_end = t_peak
            k = 0
            while i_end < n_frames - 1 and k < energy_tol:
                if rem[i_end, freq_idx] < frame_thresh:
                    k += 1
                else:
                    k = 0
                i_end += 1
            i_end -= k

            # Trace backward
            i_start = t_peak
            k = 0
            while i_start > 0 and k < energy_tol:
                if rem[i_start, freq_idx] < frame_thresh:
                    k += 1
                else:
                    k = 0
                i_start -= 1
            i_start += k

            rem[i_start : max(i_start + 1, i_end), freq_idx] = 0.0
            if freq_idx > 0:
                rem[i_start : max(i_start + 1, i_end), freq_idx - 1] = 0.0
            if freq_idx < n_freqs - 1:
                rem[i_start : max(i_start + 1, i_end), freq_idx + 1] = 0.0

            if i_end - i_start <= min_note_frames + 2:
                continue

            amp = float(np.mean(frames[i_start:i_end, freq_idx]))
            note_events.append((i_start, i_end, freq_idx, amp * 0.9))
            extra_count += 1

    # Convert frames to seconds and MIDI pitches
    notes_out: list[dict[str, Any]] = []
    for t_start, t_end, freq_idx, score in note_events:
        start_s = t_start / ANNOTATIONS_FPS
        end_s = t_end / ANNOTATIONS_FPS
        vel = int(round(36 + min(1.0, max(0.0, score)) * 84))
        notes_out.append(
            {
                "pitch": MIDI_OFFSET + freq_idx,
                "start": round(start_s, 4),
                "end": round(end_s, 4),
                "velocity": max(32, min(122, vel)),
            }
        )

    notes_out.sort(key=lambda x: (x["start"], x["pitch"]))
    return notes_out


def _fallback_scipy_transcribe(audio: np.ndarray) -> list[dict[str, Any]]:
    """Pure NumPy/SciPy STFT-to-MIDI harmonic fallback if ONNX is unavailable."""
    from scipy.signal import stft

    sr = AUDIO_SAMPLE_RATE
    f, t, Zxx = stft(audio, fs=sr, nperseg=4096, noverlap=3584)
    mag = np.abs(Zxx)  # (F, T)
    if mag.size == 0:
        return []
    mag /= np.max(mag) + 1e-8

    # Map frequencies to MIDI 36..96
    pitches = np.arange(36, 97)
    energy = np.zeros((len(pitches), mag.shape[1]), dtype=np.float32)
    for idx, midi in enumerate(pitches):
        hz = 440.0 * (2.0 ** ((midi - 69) / 12.0))
        b = int(np.argmin(np.abs(f - hz)))
        b2 = int(np.argmin(np.abs(f - hz * 2.0)))
        energy[idx] = mag[b] + 0.35 * mag[b2]

    thresh = float(np.percentile(energy, 94))
    notes: list[dict[str, Any]] = []
    dt = float(t[1] - t[0]) if len(t) > 1 else 0.023
    for idx, midi in enumerate(pitches):
        active = energy[idx] > max(0.12, thresh)
        in_note = False
        s_i = 0
        for ti, val in enumerate(active):
            if val and not in_note:
                in_note = True
                s_i = ti
            elif not val and in_note:
                in_note = False
                if (ti - s_i) * dt >= 0.09:
                    vel = int(min(115, max(45, np.max(energy[idx, s_i:ti]) * 120)))
                    notes.append(
                        {"pitch": int(midi), "start": round(float(t[s_i]), 4), "end": round(float(t[ti]), 4), "velocity": vel}
                    )
    notes.sort(key=lambda x: (x["start"], x["pitch"]))
    return notes


def transcribe_wav_file(
    wav_path: Path,
    progress_cb: Callable[[float, str], None] | None = None,
) -> tuple[list[dict[str, Any]], str]:
    """Transcribe a 22050 Hz mono WAV file into raw polyphonic MIDI notes.

    Returns (raw_notes, engine_name).
    """
    audio, sr = sf.read(str(wav_path), dtype="float32", always_2d=False)
    if audio.ndim > 1:
        audio = audio.mean(axis=1)
    if sr != AUDIO_SAMPLE_RATE and len(audio) > 0:
        from scipy.signal import resample_poly
        from math import gcd

        g = gcd(int(sr), AUDIO_SAMPLE_RATE)
        audio = resample_poly(audio, AUDIO_SAMPLE_RATE // g, int(sr) // g).astype(np.float32)

    try:
        frames, onsets = _infer_basic_pitch_posteriors(audio, progress_cb=progress_cb)
        if progress_cb:
            progress_cb(0.90, "Dekodowanie polifonii i akordów…")
        raw_notes = _decode_basic_pitch_notes(frames, onsets)
        return raw_notes, "basic-pitch-onnx"
    except Exception:
        if progress_cb:
            progress_cb(0.85, "Analiza spektralna (tryb zapasowy)…")
        return _fallback_scipy_transcribe(audio), "scipy-harmonic"
