# UI kit

The styling and Preact components that my website and project demos share.

`bun run dev` opens a page with every component in light and dark. `bun run check` runs all checks.

## Using it

Install a release by the address of its package file. The repository is public, so this needs no access token:

```json
"@vmigerjo/ui-kit": "https://github.com/VMIGERJO/ui-kit/releases/download/v0.3.0/vmigerjo-ui-kit-0.3.0.tgz"
```

To move to a newer release, run `bun remove @vmigerjo/ui-kit` before `bun add` with the new address. Bun 1.3.8 otherwise reports a dependency loop and keeps the old version.

- **Components:** import them from `@vmigerjo/ui-kit`, and `@vmigerjo/ui-kit/style.css` once.
- **Light and dark:** add `uiKit()` from `@vmigerjo/ui-kit/vite` to the Vite plugins, and `<script src="/theme.js"></script>` to the head. Pages that are plain HTML in the browser also call `startThemeSwitches()` from `@vmigerjo/ui-kit/switch`.
- **Accent colour:** `--mark` colours timeline bars and the edge of cards and tags. A site can set its own on `:root`, after the import.
- **System drawings:** put the SVG in an element with the class `drawing`. Its shapes and lines get their look from the classes in [drawing.css](src/css/drawing.css).
- **Only the CSS:** use `style.css`, or `tokens.css` for just the design values.

## Releasing

Raise the version in `package.json`, run `bun run check` and `bun pm pack`, then make a GitHub release with the `.tgz` file and `dist/style.css`. Never replace the file of an existing release: `bun.lock` keeps no checksum for it, so projects would get different code under the same version.
