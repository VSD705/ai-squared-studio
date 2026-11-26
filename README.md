# AI² Companion

AI² Companion is a local-first Chrome extension. The initial shell opens a native side panel from the Chrome toolbar.

## Build and load in Chrome

Use Node.js 22.13+ on the Node 22 release line or Node.js 24+, and Chrome 114 or newer.

```sh
npm ci
npm run build
```

Open `chrome://extensions`, enable **Developer mode**, and select **Load unpacked**. Choose `.output/chrome-mv3`, then click **AI² Companion** in the Extensions menu or pin it and click its toolbar icon.

Run `npm run typecheck`, `npm run lint`, and `npm test` to verify changes. The test command builds the extension before checking the packaged files and permissions.

See [the Phase 1 task board](docs/PLAN.md) for current progress.
