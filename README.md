# UI kit

The styling and Preact components that my website and project demos share.

`bun run dev` opens a page with every component in light and dark. `bun run check` runs all checks.

## Using it

Each release is meant to carry a package file, installed by its address. No access token is needed:

```json
"@vmigerjo/ui-kit": "https://github.com/VMIGERJO/ui-kit/releases/download/v0.1.0/vmigerjo-ui-kit-0.1.0.tgz"
```

- **Components:** import them from `@vmigerjo/ui-kit`, and `@vmigerjo/ui-kit/style.css` once.
- **Light and dark:** add `uiKit()` from `@vmigerjo/ui-kit/vite` to the Vite plugins, and `<script src="/theme.js"></script>` to the head. Pages that are plain HTML in the browser also call `startThemeSwitches()` from `@vmigerjo/ui-kit/switch`.
- **Only the CSS:** use `style.css`, or `tokens.css` for just the design values.
