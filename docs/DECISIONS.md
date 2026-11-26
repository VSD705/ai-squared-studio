# AI² Companion decisions

## 2026-11-26 — Use Chrome's native side panel with minimal permissions

Use the existing WXT and React scaffold with strict TypeScript. Target Chrome Manifest V3 and use its native side panel so the extension can stay visible alongside a chat. The API sets a minimum of Chrome 114. Use WXT's side panel convention so the packaged manifest stays in sync with the entrypoint. [WXT entrypoints](https://wxt.dev/guide/essentials/entrypoints#side-panel) · [Chrome Side Panel API](https://developer.chrome.com/docs/extensions/reference/api/sidePanel)

Configure the toolbar on install and update through the service worker. Request only `sidePanel` for P0. Site access begins with the task that needs it, and the shell can be developed and tested on a blank tab.
