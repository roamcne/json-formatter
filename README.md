# JSON Formatter

Open a JSON endpoint in Chrome and explore the response in the same tab. Fold nested objects, compare the formatted text with the original, and copy the full document. Everything runs locally.

[Install from source](#install-from-source) · [Privacy policy](https://roamcne.github.io/json-formatter/privacy.html) · [Report an issue](https://github.com/roamcne/json-formatter/issues) · [MIT license](LICENSE)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/preview-dark.png">
  <img src="docs/preview-light.png" alt="JSON Formatter showing a bookshop response with color-coded values, line numbers, and folded sections.">
</picture>

## Install from source

Use Chrome 120 or later and a supported version of Node.js (22.22.2+ on 22.x, 24.15+ on 24.x, or 26+).

```sh
git clone https://github.com/roamcne/json-formatter.git
cd json-formatter
npm ci
npm run build
```

1. Open `chrome://extensions` and enable **Developer mode**.
2. Click **Load unpacked** and select the generated **`dist/`** folder. Keep that folder in place.
3. Open a [sample JSON response](https://jsonplaceholder.typicode.com/users/1). The **Formatted** view opens automatically.

After rebuilding, click **Reload** on the extension card and refresh any open JSON tabs. If you have an older installation pointing at the project root, remove it before loading `dist/`.

## Explore a response

| Action | How it works |
| --- | --- |
| Read | **Formatted** uses two spaces per level, line numbers and syntax highlighting. The theme follows your system. |
| Fold | Click the arrow beside a line number, or focus it and press Enter or Space. Use **Collapse all** and **Expand all** for the whole tree. |
| Compare | **Raw** shows the original text from Chrome. Switching views preserves folded sections and the scroll position in each view. |
| Copy | **Copy** includes every section, even when folded. It uses the indentation of the current view. |
| Find | Use **⌘F** on macOS or **Ctrl+F** on Windows and Linux. Choose **Expand all** or **Raw** to search inside folded sections. |

### What stays intact

An ID such as `9007199254740993` can change when converted to a JavaScript number. JSON Formatter uses `JSON.parse` to validate syntax, then reads the original tokens with [jsonc-parser](https://github.com/microsoft/node-jsonc-parser). Formatting changes only whitespace between tokens. It preserves large integers, exponent notation, escape sequences, key order and duplicate keys.

## Site access and privacy

Chrome asks for access to HTTP and HTTPS sites because any URL can serve JSON. The extension checks the top-level document’s content type before reading the body. It accepts `application/json` and types ending in `+json`, including `application/problem+json`.

The viewer uses the response already in the tab. It makes no additional requests, stores no response history and sends no analytics. **Copy** writes to your clipboard only when you click it. The extension never reads your clipboard. See the [privacy policy](https://roamcne.github.io/json-formatter/privacy.html).

### Why a page might stay unchanged

- HTML, plain text, local files, embedded frames and invalid JSON keep their original view. A `.json` filename alone does not determine the content type.
- Chrome keeps its original view if the response exceeds 16,777,216 UTF-16 code units, 100,000 formatted lines or 512 nesting levels.
- Check site access in the extension’s settings. If another JSON viewer is active, disable it and reload the tab.

## Development

The extension uses Manifest V3, vanilla TypeScript, Vite and Vitest. Edit [the manifest](public/manifest.json) and [source files](src/) directly. Each build regenerates `dist/`.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Watch the source and rebuild on changes. Reload the extension in Chrome after each build. |
| `npm run typecheck` | Check the source, tests and Vite configuration with TypeScript. |
| `npm test` | Run the formatter and viewer tests once. |
| `npm run test:watch` | Rerun tests during development. |
| `npm run build` | Type-check and build the unpacked extension. |
| `npm run package` | Run tests and build a reproducible Chrome Web Store ZIP in `release/`. |

[format.ts](src/format.ts) validates the input and builds the lines and fold ranges. [viewer.ts](src/viewer.ts) renders the tree and handles navigation and copying. [viewer.css](src/viewer.css) defines the light and dark themes.

Before submitting an update, follow the [store checklist](store/README.md) and [manual checks](store/test-instructions.txt). When reporting a bug, share a small synthetic example and your Chrome version. Keep credentials, private URLs and real API responses out of public issues.

## License

JSON Formatter is released under the [MIT License](LICENSE). The bundled Microsoft jsonc-parser library has its own [MIT notice](public/jsonc-parser.LICENSE.md).
