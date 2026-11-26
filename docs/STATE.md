# AI² Companion — Current Development State

- **Last updated** 2026-11-26
- **Milestone** P0 complete
- **Next task** P1 — side panel UI and states

## What exists now

- `entrypoints/sidepanel/` replaces the demo popup with a React shell that indicates chat analysis is unavailable in this build.
- `entrypoints/background.ts` configures the toolbar action on install and update. WXT generates the Manifest V3 side panel registration from the HTML entrypoint.
- `wxt.config.ts` declares Chrome 114+ and the toolbar action. P0 removed the starter Google content script and demo SVGs. The production extension requests only `sidePanel` and does not read, store, or transmit chat data.
- `package.json`, `package-lock.json`, `tsconfig.json`, `eslint.config.mjs`, and `tests/extension.test.mjs` provide strict type checking, lint, build, and package verification. `README.md` documents how to load the build.
- The root product brief, plan, and handoff moved to `docs/`. The product brief was preserved byte for byte.

## Verification

| Check | Result |
|---|---|
| `npm run typecheck` | Passed. |
| `npm run lint` | Passed. |
| `npm test` | Passed both tests on the packaged extension. The default Windows sandbox blocked Node's test subprocess, so the successful run used approved execution outside the sandbox. |
| `npm run build` | Passed. Unpacked output is `.output/chrome-mv3`. |
| Headless Chrome 158.0.8127.37 via DevTools | Passed. Installed the production extension in a fresh profile, checked the configured toolbar behavior, triggered the toolbar action on a blank tab, and verified the React heading and status text in the actual side panel. |

The Chrome check was automated. A headed visual inspection and a run on Chrome 114 remain unverified. P0 uses the existing starter icons. Live ChatGPT integration begins at P3.

## Next exact action

When P1 is assigned, start in `entrypoints/sidepanel/`. Add the responsive overview, Prompt Coach, Context Bridge, History, and Settings states using clearly labeled placeholders. Use the acceptance criteria in [PLAN.md](PLAN.md).
