# AI² Companion architecture

## P0 extension shell

- `wxt.config.ts` declares the Chrome action and minimum Chrome version. WXT generates the Manifest V3 `side_panel` entry and `sidePanel` permission from `entrypoints/sidepanel/index.html`.
- `entrypoints/background.ts` listens for installation and updates. It asks Chrome to open the native side panel when the user activates the toolbar action.
- `entrypoints/sidepanel/main.tsx` mounts React inside the packaged extension document. The panel can open on any tab and has no access to the page DOM.

## P1 side panel UI

- `App.tsx` maps URL fragments to the five views. Native links provide back and forward navigation, and section changes move focus to the new heading.
- `sections.tsx` contains view composition. `components.tsx` supplies shared headings, cards, sample labels, icons, and status presentation. `style.css` contains the Tailwind theme and appearance rules.
- `demo.ts` contains fixed sample values and preview choices. Overview selects preview states locally in React. Data capture, analysis, export, and persistence will be introduced by their own milestones.

## Phase 1 boundaries

ChatGPT will be the first platform adapter. Keep site selectors and visible DOM parsing inside that adapter, and treat captured text as untrusted data. Keep tokenization, reconciliation and analytics, prompt linting, context export, storage, and UI separate as their tasks introduce them.

Processing stays local. Persist aggregates where feasible and keep raw text out of storage by default. Export raw text only on explicit user action. Limit capture to visible data required for the feature and leave message editing and submission to the user.
