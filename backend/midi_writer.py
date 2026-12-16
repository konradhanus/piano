"""Pure-Python Standard MIDI File (SMF Format 1) writer with Casio LK-280 Navigate Channels.

Track 0: Tempo & time signature metadata
Track 1: Right Hand -> MIDI Channel 4 (0-indexed 3) [Casio LK-280 Right Hand Key Lighting]
Track 2: Left Hand  -> MIDI Channel 3 (0-indexed 2) [Casio LK-280 Left Hand Key Lighting]
"""

from __future__ import annotations

import struct
from typing import Iterable, Mapping, Any


def _encode_vlq(value: int) -> bytes:
    value = max(0, int(value))
    out = [value & 0x7F]
    value >>= 7
    while value:
        out.append((value & 0x7F) | 0x80)
        value >>= 7
    out.reverse()
    return bytes(out)


def _chunk(tag: bytes, payload: bytes) -> bytes:
    return tag + struct.pack(">I", len(payload)) + payload


def _build_track(events: list[tuple[int, bytes]]) -> bytes:
    # Sort by tick, ensuring Note Off precedes Note On at identical ticks
    def _sort_key(item: tuple[int, bytes]) -> tuple[int, int]:
        tick, data = item
        status = data[0] if data else 0
        if 0x80 <= status <= 0x8F:
            prio = 1
        elif status == 0xFF and len(data) > 1 and data[1] == 0x2F:
            prio = 99
        elif status == 0xFF:
            prio = 0
        elif 0xC0 <= status <= 0xCF or 0xB0 <= status <= 0xBF:
            prio = 2
        else:
            prio = 3
        return (tick, prio)

    events_sorted = sorted(events, key=_sort_key)
    buf = bytearray()
    last_tick = 0
    for tick, data in events_sorted:
        delta = max(0, tick - last_tick)
        last_tick = tick
        buf.extend(_encode_vlq(delta))
        buf.extend(data)
    # End of Track meta event
    buf.extend(b"\x00\xFF\x2F\x00")
    return _chunk(b"MTrk", bytes(buf))


def _meta_text(meta_type: int, text: str) -> bytes:
    raw = text.encode("ascii", errors="ignore")[:120]
    return bytes([0xFF, meta_type]) + _encode_vlq(len(raw)) + raw


def notes_to_casio_midi(
    notes: Iterable[Mapping[str, Any]],
    bpm: float = 110.0,
    title: str = "Piano Studio Arrangement",
    tpq: int = 480,
) -> bytes:
    """Convert song note dicts into a Casio LK-280 compatible Format 1 MIDI byte string."""
    bpm = max(30.0, min(240.0, float(bpm or 110.0)))
    us_per_quarter = int(round(60_000_000.0 / bpm))
    ticks_per_sec = (bpm / 60.0) * tpq

    # Track 0: Conductor track (title, tempo, 4/4 time signature)
    tempo_bytes = b"\xFF\x51\x03" + struct.pack(">I", us_per_quarter)[1:]
    timesig_bytes = b"\xFF\x58\x04\x04\x02\x18\x08"
    track0_events: list[tuple[int, bytes]] = [
        (0, _meta_text(0x03, title)),
        (0, tempo_bytes),
        (0, timesig_bytes),
    ]

    # Track 1: Right Hand on Channel 4 (0-indexed 3)
    # Track 2: Left Hand on Channel 3 (0-indexed 2)
    rh_ch = 3
    lh_ch = 2

    rh_events: list[tuple[int, bytes]] = [
        (0, _meta_text(0x03, "Right Hand (Casio Ch 4)")),
        (0, bytes([0xC0 | rh_ch, 0])),  # Acoustic Grand Piano
    ]
    lh_events: list[tuple[int, bytes]] = [
        (0, _meta_text(0x03, "Left Hand (Casio Ch 3)")),
        (0, bytes([0xC0 | lh_ch, 0])),
    ]

    for n in notes:
        pitch = max(21, min(108, int(n["pitch"])))
        vel = max(1, min(127, int(n.get("velocity", 84))))
        start_s = max(0.0, float(n["start"]))
        end_s = max(start_s + 0.05, float(n.get("end", start_s + float(n.get("duration", 0.3)))))
        t_on = int(round(start_s * ticks_per_sec))
        t_off = max(t_on + 12, int(round(end_s * ticks_per_sec)))

        if n.get("hand", "right") == "left":
            lh_events.append((t_on, bytes([0x90 | lh_ch, pitch, vel])))
            lh_events.append((t_off, bytes([0x80 | lh_ch, pitch, 0])))
        else:
            rh_events.append((t_on, bytes([0x90 | rh_ch, pitch, vel])))
            rh_events.append((t_off, bytes([0x80 | rh_ch, pitch, 0])))

    header = _chunk(b"MThd", struct.pack(">HHH", 1, 3, tpq))
    return header + _build_track(track0_events) + _build_track(rh_events) + _build_track(lh_events)
