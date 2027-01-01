# UI kit

The styling and Preact components that my website and project demos share.

`bun run dev` opens a page with every component in light and dark. `bun run check` runs all checks.

## Using it

Install a release by the address of its package file. The repository is public, so this needs no access token:

```json
"@vmigerjo/ui-kit": "https://github.com/VMIGERJO/ui-kit/releases/download/v0.4.0/vmigerjo-ui-kit-0.4.0.tgz"
```

To move to a newer release, run `bun remove @vmigerjo/ui-kit` before `bun add` with the new address. Bun 1.3.8 otherwise reports a dependency loop and keeps the old version.

- **Components:** import them from `@vmigerjo/ui-kit`, and `@vmigerjo/ui-kit/style.css` once.
- **Light and dark:** add `uiKit()` from `@vmigerjo/ui-kit/vite` to the Vite plugins, and `<script src="/theme.js"></script>` to the head. Pages that are plain HTML in the browser also call `startThemeSwitches()` from `@vmigerjo/ui-kit/switch`.
- **Blue and orange:** `--blue` and `--orange` are for surfaces such as buttons and bars. `--data` and `--second` are the blue and orange for text and thin lines, where more contrast is needed. `--mark` colours timeline bars and the edge of cards and tags, and is blue unless a site changes it.
- **Project demos:** also import `@vmigerjo/ui-kit/demo.css`, for the layout where the drawing stays in view. Its components are in `@vmigerjo/ui-kit/demo`.
- **Apps to work in:** also import `@vmigerjo/ui-kit/app.css`, for lists, steps, icon buttons and a sign-in page. Its components are in `@vmigerjo/ui-kit/app`.
- **System drawings:** put the SVG in an element with the class `drawing`. Its shapes and lines get their look from the classes in [drawing.css](src/css/drawing.css).
- **Only the CSS:** use `style.css`, or `tokens.css` for just the design values.

## Releasing

Raise the version in `package.json`, run `bun run check` and `bun pm pack`, then make a GitHub release with the `.tgz` file and `dist/style.css`. Never replace the file of an existing release: `bun.lock` keeps no checksum for it, so projects would get different code under the same version.
