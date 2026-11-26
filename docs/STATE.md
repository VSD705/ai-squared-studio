# AI² Companion — Current Development State

- **Last updated** 2026-11-26
- **Milestone** P1 complete
- **Next task** P2 — tokenization core

## What exists now

- The native Chrome side panel has Overview, Prompt Coach, Context Bridge, History, and Settings. Overview displays visibly labeled fictional usage and a prompt comparison, plus a selector for loading, empty, unsupported-platform, and error previews. History and Settings show the build's actual availability and privacy status.
- `entrypoints/sidepanel/App.tsx` handles section navigation and focus. `sections.tsx` renders the five views using `components.tsx` and the static fixtures in `demo.ts`. `main.tsx` mounts the application. `style.css` defines the local Tailwind theme, responsive layout, and light and dark appearance.
- `wxt.config.ts`, `package.json`, and `package-lock.json` configure Tailwind at build time and target Chrome 114. `tests/extension.test.mjs` checks the packaged stylesheet as well as the existing extension entrypoints and permission boundary.
- Production still requests only `sidePanel`. Page access, token counting, draft analysis, export, remote processing, and storage remain outside the implemented UI.

## Verification

| Check | Result |
|---|---|
| P0 baseline | Reran typecheck, lint, and both package tests including the production build. The pre-change shell opened from the toolbar action in headless Chrome 158.0.8127.37. |
| `npm run typecheck` and `npm run lint` | Passed for P1. |
| `npm test` and `npm run build` | Both package tests passed after the production build in `pretest`. Tests used approved execution outside the Windows sandbox to allow Node's test subprocess. |
| P1 native Chrome smoke check | On Chrome 158.0.8127.37, opened from the toolbar and verified all five sections, the four preview states, keyboard activation and heading focus, back and forward navigation, and local-only resources. All five sections fit without horizontal overflow at 200, 280, 320, 420, 520, and 820 CSS pixels. Dark appearance and reduced motion passed. |
| Visual review | Inspected light and dark screenshots of the packaged Overview captured in headless Chrome. |

A headed manual interaction pass, screen-reader testing, and a run on Chrome 114 remain unverified.

## Next exact action

When P2 is assigned, choose and document a named tokenizer, then implement it in a UI-independent module with tests for empty text, Unicode, code, and long input. Follow the acceptance criteria in [PLAN.md](PLAN.md).
