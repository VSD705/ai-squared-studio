# AI² Companion decisions

## 2026-11-26 — Use Chrome's native side panel with minimal permissions

Use the existing WXT and React scaffold with strict TypeScript. Target Chrome Manifest V3 and use its native side panel so the extension can stay visible alongside a chat. The API sets a minimum of Chrome 114. Use WXT's side panel convention so the packaged manifest stays in sync with the entrypoint. [WXT entrypoints](https://wxt.dev/guide/essentials/entrypoints#side-panel) · [Chrome Side Panel API](https://developer.chrome.com/docs/extensions/reference/api/sidePanel)

Configure the toolbar on install and update through the service worker. Request only `sidePanel` for P0. Site access begins with the task that needs it, and the shell can be developed and tested on a blank tab.

## 2026-11-26 — Build the side panel from local styles and fixtures

Compile Tailwind CSS v4 with WXT's Vite configuration. Scope class discovery to the side panel and bundle the result with the extension. Use system fonts and browser appearance preferences. Target Chrome 114 in Vite to match the manifest minimum. [Tailwind browser compatibility](https://tailwindcss.com/docs/compatibility)

Use native links and URL fragments for five top-level views. This gives the panel keyboard navigation and browser history without a routing dependency. Keep fixed samples in a presentation fixture module and label every example metric. An Overview control previews the four alternate UI states independently of any future chat adapter.
