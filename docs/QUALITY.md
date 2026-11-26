# AI² Companion quality checks

Run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` for extension changes. The test command also runs a production build, then checks the generated Chrome manifest, packaged entrypoints, and permission boundary.

## P0 browser smoke check

1. Build and load `.output/chrome-mv3` as an unpacked extension using the [README](../README.md).
2. With a blank tab active, select **AI² Companion** from Chrome's Extensions menu or activate its pinned toolbar icon.
3. Check that the native side panel opens and displays the **AI² Companion** heading and the message that chat analysis is unavailable in this build.

Document the browser version and whether the check was manual or automated in [STATE.md](STATE.md).
