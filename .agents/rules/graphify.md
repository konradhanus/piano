---
trigger: always_on
description: Consult and update the project's Graphify knowledge graph (code, features, specs, design system, and conversation memory) at graphify-out/.
---

## graphify (Piano Studio)

This project maintains a persistent Graphify knowledge graph at `graphify-out/` covering **all code, project functionalities, specifications, design system artifacts, and conversation memory**.

Rules:
- **Prefer project graph first**: When `graphify-out/graph.json` exists, query it BEFORE doing broad grep/file scans. Use the **`piano-graphify` MCP tools** (from `.agents/plugins/piano-graphify/`) or run CLI commands in `F:\Github\Piano`:
  - `graphify query "<question>"` — broad BFS context (or `--dfs` to trace a flow)
  - `graphify path "<A>" "<B>"` — shortest path between two concepts/modules
  - `graphify explain "<concept>"` — detailed explanation of a node and neighbors
  - `graphify section "<heading>"` — exact Markdown section text without opening full docs
  - Note: Do NOT call the global `graphify` MCP server if it points to another repository.
- **Session work-memory**: At the start of substantive work, read `graphify-out/reflections/LESSONS.md` (run `graphify reflect --if-stale` if needed) and check recent notes in `graphify-out/memory/`.
- **Wiki & report navigation**: If `graphify-out/wiki/index.md` exists, navigate it for module overviews; read `graphify-out/GRAPH_REPORT.md` only for broad architecture review or when targeted queries aren't sufficient.
- **Remember conversations & functionalities**:
  - Antigravity hooks in `.agents/hooks.json` automatically archive every completed turn into `graphify-out/memory/conv_*.md` (linking referenced project files) and trigger background `graphify update .` + `graphify reflect`.
  - For important architectural decisions, new features, UX decisions, or Q&A findings, ALSO save a structured entry explicitly:
    `graphify save-result --question "<topic/question>" --answer "<summary + file paths>" --type query --outcome useful --nodes "<Node1>" "<Node2>"`
- **Keep graph fresh**: After modifying code, specs, design files, or saving memory notes, run `graphify update .` (AST + Markdown extraction, zero API cost). Git hooks (`post-commit`, `post-checkout`, `post-merge`, `post-rewrite`) also auto-refresh the graph on commits.
