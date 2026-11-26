# AI² Companion — Phase 1 Task Board

**Scope:** Only implement the explicitly assigned task. **Statuses:** Ready / In Progress / Done / Partial / Blocked. A task is Done only after its acceptance criteria and applicable verification have passed.

| ID | Status | Work item | Acceptance evidence |
|---|---|---|---|
| P0 | Done | Repository scaffold and extension shell | Chrome smoke check opened the native side panel from the toolbar action. Typecheck, lint, two package tests, and production build passed. |
| P1 | Done | Side panel UI and states | Five sections, labeled sample data, and four alternate states verified in the native Chrome panel. Keyboard and responsive checks passed. |
| P2 | Ready | Tokenization core | Named tokenizer produces tested counts on empty, Unicode, code, and long text; no character/4 shortcut |
| P3 | Ready | ChatGPT adapter | Typed extraction of visible user/assistant messages; fixture coverage; unknown/partial state and live manual checklist |
| P4 | Ready | Live tracker and reconciliation | Streaming, edits, regeneration, navigation, and multi-tab updates do not create duplicate counts |
| P5 | Ready | Prompt Coach engine | At least five useful local rules, false-positive tests, safe replacement only where defensible |
| P6 | Ready | Prompt Coach UI | Optional draft analysis; unobtrusive suggestions; before/after token count; never auto-submit |
| P7 | Ready | Context Bridge | User-triggered Markdown/JSON export, guided handoff, partial-capture warning, tests |
| P8 | Ready | Local analytics/history | Per-chat aggregates survive restarts; deletion/export/settings; no raw text stored by default |
| P9 | Ready | QA and privacy hardening | Test suite, permissions review, long-chat performance checks, accessibility and manual verification report |
| P10 | Ready | Portfolio release | README, diagrams, limitations, CI pipeline, packaging instructions, demo checklist |

## Dependency guidance
P0 → P1 + P2 → P3 → P4. P5 can start after P2, with P6 after P5. P7 depends on P3. P8 follows P4. P9 and P10 come after the core features.

## Current active task
**None active.** Next ready task is **P2 — tokenization core**.

## P0 acceptance checklist

- [x] WXT packages a React and strict TypeScript Chrome extension that opens as a native side panel.
- [x] Typecheck, lint, tests, and production build commands are available and passed.
- [x] The production package requests only `sidePanel` and declares no content scripts or host access.

## P1 acceptance checklist

- [x] Overview, Prompt Coach, Context Bridge, History, and Settings render with a shared responsive layout.
- [x] Token usage and prompt comparisons are labeled as samples. Loading, empty, unsupported-platform, and error previews are accessible from Overview.
- [x] Chrome verified keyboard activation, heading focus, navigation history, and layout across narrow and wide panel widths.
- [x] Typecheck, lint, both package tests, and production build passed.

## Working protocol
- Before implementing: set selected task `In Progress`, state the precise acceptance criteria in the task response or `docs/STATE.md`.
- After implementing: mark `Done` only if verified; otherwise `Partial` or `Blocked` with a reason.
- Keep this task board compact; use Git history and `docs/STATE.md` for implementation-specific handoff.
- Add new tasks only when needed to meet an approved requirement; do not silently expand Phase 1.

## Task completion record (append concise entries only)
- **P0 · 2026-11-26** — Verified the unpacked side panel and completed the tooling checks.
- **P1 · 2026-11-26** — Verified the five-section panel, preview states, and responsive navigation in Chrome.
