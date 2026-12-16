#!/usr/bin/env python3
"""Antigravity lifecycle hook for persistent Graphify conversation & feature memory.

Handles:
- SessionStart: refreshes graphify-out/reflections/LESSONS.md and injects concise
  project memory + graph guidance into the new session.
- Stop: extracts the completed turn (user request, assistant summary, referenced
  project files/symbols) from Antigravity's transcript JSONL, writes a structured
  Markdown note under graphify-out/memory/ (automatically scanned by graphify),
  and schedules a detached background `graphify update .` + `graphify reflect`.

Always fails open and outputs valid camelCase protojson on stdout.
"""
from __future__ import annotations

import json
import os
import re
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[2]
GRAPHIFY_OUT = PROJECT_ROOT / "graphify-out"
MEMORY_DIR = GRAPHIFY_OUT / "memory"
LESSONS_PATH = GRAPHIFY_OUT / "reflections" / "LESSONS.md"
STATE_PATH = GRAPHIFY_OUT / ".memory_hook_state.json"

_TAG_USER_REQ = re.compile(r"<USER_REQUEST>\s*(.*?)\s*</USER_REQUEST>", re.DOTALL)
_SECRET_RE = re.compile(
    r"(?i)(api[_-]?key|token|password|secret|bearer)\s*[:=]\s*['\"]?[A-Za-z0-9_\-\.!@#]{8,}['\"]?"
)


def _find_graphify_python() -> str | None:
    py_file = GRAPHIFY_OUT / ".graphify_python"
    if py_file.exists():
        cand = py_file.read_text(encoding="utf-8-sig").strip()
        if cand and Path(cand).exists():
            return cand
    uv_py = Path.home() / "AppData" / "Roaming" / "uv" / "tools" / "graphifyy" / "Scripts" / "python.exe"
    if uv_py.exists():
        return str(uv_py)
    return None


def _redact(text: str) -> str:
    return _SECRET_RE.sub(r"\1=[REDACTED]", text)


def _strip_user_request(raw: str) -> str:
    m = _TAG_USER_REQ.search(raw or "")
    text = m.group(1) if m else (raw or "")
    return _redact(text.strip())


def _load_state() -> dict:
    try:
        if STATE_PATH.exists():
            return json.loads(STATE_PATH.read_text(encoding="utf-8"))
    except Exception:
        pass
    return {}


def _save_state(state: dict) -> None:
    try:
        GRAPHIFY_OUT.mkdir(parents=True, exist_ok=True)
        STATE_PATH.write_text(json.dumps(state, indent=2, ensure_ascii=False), encoding="utf-8")
    except Exception:
        pass


def _to_repo_rel(raw_path: str) -> str | None:
    if not raw_path:
        return None
    cleaned = raw_path.strip().strip('"').strip("'")
    try:
        p = Path(cleaned)
        if not p.is_absolute():
            p = (PROJECT_ROOT / p).resolve()
        else:
            p = p.resolve()
        rel = p.relative_to(PROJECT_ROOT.resolve()).as_posix()
        if rel.startswith("graphify-out/") or rel.startswith(".git/"):
            return None
        return rel
    except Exception:
        return None


def _parse_transcript_turn(transcript_path: str, last_step_idx: int) -> tuple[int, str, str, list[str]]:
    """Return (max_step_idx, user_text, assistant_text, touched_repo_files)."""
    tp = Path(transcript_path)
    full_tp = tp.with_name("transcript_full.jsonl")
    src = full_tp if full_tp.exists() else tp
    if not src.exists():
        return last_step_idx, "", "", []

    entries: list[dict] = []
    try:
        with src.open("r", encoding="utf-8", errors="replace") as fh:
            for line in fh:
                line = line.strip()
                if not line:
                    continue
                try:
                    obj = json.loads(line)
                    if isinstance(obj, dict):
                        entries.append(obj)
                except Exception:
                    continue
    except Exception:
        return last_step_idx, "", "", []

    new_entries = [e for e in entries if int(e.get("step_index", -1)) > last_step_idx]
    if not new_entries:
        return last_step_idx, "", "", []

    max_idx = max(int(e.get("step_index", last_step_idx)) for e in new_entries)

    user_texts: list[str] = []
    assistant_texts: list[str] = []
    touched_files: list[str] = []
    seen_files: set[str] = set()

    for e in new_entries:
        etype = e.get("type")
        if etype == "USER_INPUT":
            ut = _strip_user_request(str(e.get("content", "")))
            if ut:
                user_texts.append(ut)
        elif etype == "PLANNER_RESPONSE":
            txt = str(e.get("content", "") or "").strip()
            if txt:
                assistant_texts.append(_redact(txt))
            for tc in e.get("tool_calls") or []:
                if not isinstance(tc, dict):
                    continue
                args = tc.get("args") or {}
                if isinstance(args, dict):
                    for key in ("Path", "path", "TargetFile"):
                        val = args.get(key)
                        if isinstance(val, str):
                            rel = _to_repo_rel(val)
                            if rel and rel not in seen_files:
                                seen_files.add(rel)
                                touched_files.append(rel)

    # Fall back to last USER_INPUT in entire transcript if this turn had none in delta
    if not user_texts:
        for e in reversed(entries):
            if e.get("type") == "USER_INPUT":
                ut = _strip_user_request(str(e.get("content", "")))
                if ut:
                    user_texts.append(ut)
                break

    user_summary = "\n\n".join(user_texts)[:1800]
    assistant_summary = (assistant_texts[-1] if assistant_texts else "")[:3200]
    return max_idx, user_summary, assistant_summary, touched_files[:30]


def _spawn_detached_update() -> None:
    py = _find_graphify_python()
    if not py or not (GRAPHIFY_OUT / "graph.json").exists():
        return
    code = (
        "import subprocess, sys; "
        "subprocess.run([sys.executable, '-m', 'graphify', 'update', '.'], "
        "cwd=r'" + str(PROJECT_ROOT) + "', stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); "
        "subprocess.run([sys.executable, '-m', 'graphify', 'reflect', '--if-stale'], "
        "cwd=r'" + str(PROJECT_ROOT) + "', stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)"
    )
    creationflags = 0
    if os.name == "nt":
        creationflags = (
            getattr(subprocess, "DETACHED_PROCESS", 0x00000008)
            | getattr(subprocess, "CREATE_NEW_PROCESS_GROUP", 0x00000200)
            | getattr(subprocess, "CREATE_NO_WINDOW", 0x08000000)
        )
    try:
        subprocess.Popen(
            [py, "-c", code],
            cwd=str(PROJECT_ROOT),
            stdin=subprocess.DEVNULL,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            creationflags=creationflags,
            close_fds=True,
        )
    except Exception:
        pass


def handle_session_start(payload: dict) -> dict:
    py = _find_graphify_python()
    if py and MEMORY_DIR.exists():
        try:
            subprocess.run(
                [py, "-m", "graphify", "reflect", "--if-stale"],
                cwd=str(PROJECT_ROOT),
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
                timeout=8,
            )
        except Exception:
            pass

    notes: list[str] = []
    if (GRAPHIFY_OUT / "graph.json").exists():
        notes.append(
            "Graphify knowledge graph is active at `graphify-out/graph.json`. "
            "Use the `piano-graphify` MCP tools or `graphify query` CLI in `F:\\Github\\Piano` "
            "(do NOT query the global `graphify` MCP server if it points to another repo)."
        )
    if LESSONS_PATH.exists():
        try:
            lessons = LESSONS_PATH.read_text(encoding="utf-8")[:1400].strip()
            if lessons:
                notes.append("Recent Graphify work-memory lessons (`graphify-out/reflections/LESSONS.md`):\n" + lessons)
        except Exception:
            pass
    if MEMORY_DIR.exists():
        recent = sorted(MEMORY_DIR.glob("*.md"), key=lambda p: p.stat().st_mtime, reverse=True)[:5]
        if recent:
            names = ", ".join(f"`graphify-out/memory/{p.name}`" for p in recent)
            notes.append(f"Recent saved conversation/Q&A memory notes: {names}")

    if not notes:
        return {}

    return {
        "injectSteps": [
            {
                "systemMessage": {
                    "systemMessage": "\n\n".join(notes),
                }
            }
        ]
    }


def handle_stop(payload: dict) -> dict:
    if payload.get("continuationActive"):
        return {}
    reason = str(payload.get("terminationReason", "") or "")
    if reason and reason not in ("NO_TOOL_CALL", "TERMINAL_STEP_TYPE"):
        return {}

    conv_id = str(payload.get("conversationId", "") or "session")
    transcript_path = str(payload.get("transcriptPath", "") or "")
    last_user_input = _strip_user_request(str(payload.get("lastUserInput", "") or ""))

    state = _load_state()
    conv_state = state.get(conv_id, {"last_step": -1, "turns": 0, "file": None})
    last_step = int(conv_state.get("last_step", -1))

    max_idx, user_text, assistant_text, touched_files = (
        _parse_transcript_turn(transcript_path, last_step)
        if transcript_path
        else (last_step, last_user_input, "", [])
    )

    if not user_text:
        user_text = last_user_input
    if not user_text and not assistant_text:
        return {}
    if max_idx == last_step and not assistant_text:
        return {}

    MEMORY_DIR.mkdir(parents=True, exist_ok=True)
    now = datetime.now(timezone.utc)
    turn_num = int(conv_state.get("turns", 0)) + 1
    filename = conv_state.get("file") or f"conv_{now.strftime('%Y%m%d')}_{conv_id[:8]}.md"
    out_file = MEMORY_DIR / filename

    topic_line = (user_text.splitlines()[0] if user_text else f"Turn {turn_num}")[:90].replace("#", "").strip()
    if not out_file.exists():
        header = [
            "---",
            'type: "conversation"',
            f'conversation_id: "{conv_id}"',
            f'date: "{now.isoformat()}"',
            'contributor: "antigravity-hook"',
            "---",
            "",
            f"# Conversation Memory ({now.strftime('%Y-%m-%d')} · {conv_id[:8]})",
            "",
        ]
        out_file.write_text("\n".join(header), encoding="utf-8")

    section: list[str] = [
        f"## Turn {turn_num}: {topic_line}",
        f"- Timestamp: `{now.strftime('%Y-%m-%d %H:%M UTC')}`",
        "",
        "### User Request",
        user_text or "(empty)",
        "",
    ]
    if assistant_text:
        section += [
            "### Outcome & Project Changes",
            assistant_text,
            "",
        ]
    if touched_files:
        section += [
            "### Referenced Project Files",
            *[f"- `{f}`" for f in touched_files],
            "",
        ]

    with out_file.open("a", encoding="utf-8") as fh:
        fh.write("\n".join(section) + "\n")

    state[conv_id] = {
        "last_step": max_idx,
        "turns": turn_num,
        "file": filename,
        "updated_at": now.isoformat(),
    }
    _save_state(state)
    _spawn_detached_update()
    return {}


def main() -> int:
    try:
        raw = sys.stdin.read()
        payload = json.loads(raw) if raw.strip() else {}
    except Exception:
        payload = {}

    event = payload.get("hookEventName") or (sys.argv[1] if len(sys.argv) > 1 else "")
    try:
        if event == "SessionStart":
            out = handle_session_start(payload)
        elif event == "Stop":
            out = handle_stop(payload)
        else:
            out = {}
    except Exception:
        out = {}

    sys.stdout.write(json.dumps(out, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
