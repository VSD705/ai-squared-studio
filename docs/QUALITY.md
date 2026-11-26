# AI² Companion quality checks

Run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` for extension changes. The test command also runs a production build, then checks the generated Chrome manifest, packaged entrypoints and stylesheet, and permission boundary.

## P0 browser smoke check

1. Build and load `.output/chrome-mv3` as an unpacked extension using the [README](../README.md).
2. With a blank tab active, select **AI² Companion** from Chrome's Extensions menu or activate its pinned toolbar icon.
3. Check that the native side panel opens and displays **AI² Companion** and the **Overview** section.

## P1 side panel smoke check

1. Visit all five sections. Use Tab and Enter to activate a link, verify focus moves to the section heading, and check that back and forward restore the expected section.
2. Switch Overview among **Sample data**, **Loading**, **Empty**, **Unsupported platform**, and **Error**. Check that sample metrics are labeled and that each alternate state replaces the sample cards.
3. Try a narrow and a wide panel. Check for horizontal overflow, clipped controls, and readable navigation. In Prompt Coach, check that the comparison stacks in a narrow panel and sits side by side in a wide panel.
4. Check the panel in light and dark appearance and check that reduced motion disables the loading animation.

Document the browser version and whether the check was manual or automated in [STATE.md](STATE.md).
