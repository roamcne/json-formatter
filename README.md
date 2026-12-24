# JSON Formatter

Open a JSON response in Chrome to read it as a collapsible tree. Switch to the original text or copy the entire document, including folded sections. The extension processes the response locally.

**[Install from the Chrome Web Store](https://chromewebstore.google.com/detail/json-formatter/bjaiefkekjbokhfdcehjgcllojjldoom)** · [Privacy policy](https://roamcne.github.io/json-formatter/privacy.html) · [Build from source](#development)

## Get started

1. In Chrome 120 or later, choose **Add to Chrome** on the store page.
2. Open the [sample user record](https://jsonplaceholder.typicode.com/users/1) in a tab. **Formatted** opens automatically. There is no toolbar popup.
3. Click the arrow next to `address`. Switch to **Raw** to see the full text, then back to **Formatted**. The address stays folded.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/preview-dark.png">
  <img src="docs/preview-light.png" alt="A bookshop response in Formatted view. The owner and location objects are folded, and the tags array is expanded.">
</picture>

## Read and copy JSON

| Action | What to expect |
| --- | --- |
| **Formatted** | Two spaces per level, line numbers and syntax highlighting. The theme follows your system. |
| **Raw** | The text Chrome provided, with its original spacing. Each view remembers its scroll position when you switch views. |
| Fold or expand | Click an arrow or focus it and press Enter or Space. **Collapse all** and **Expand all** appear for documents with non-empty objects or arrays. |
| Find | Use **⌘F** on macOS or **Ctrl+F** on Windows and Linux. Choose **Expand all** or **Raw** to include hidden content. |
| **Copy** | Copy the whole document with two-space indentation in **Formatted** or the original text in **Raw**. Folding only changes what you see. |

Formatting changes only whitespace between tokens. It preserves key order, duplicate keys, string escapes and numbers exactly as written, including `9007199254740993`, `-0` and `1.2300e+05`.

## Site access and privacy

Chrome asks for access to all websites because any HTTP or HTTPS URL can return JSON. The extension checks the top-level document’s content type before reading its text. It uses the response already in the tab. It never requests the URL again, records browsing history or sends analytics.

**Copy** writes to the system clipboard only when you activate it. The extension never reads the clipboard. Folded fields can contain secrets, so check the full response before sharing it.

For questions, use the developer email on the [store listing](https://chromewebstore.google.com/detail/json-formatter/bjaiefkekjbokhfdcehjgcllojjldoom). Include your Chrome and extension versions and a small example with invented data. Leave out private URLs, credentials and real response data.

## Troubleshooting

**The [sample](https://jsonplaceholder.typicode.com/users/1) stays unformatted.** Check the extension’s site access at `chrome://extensions` and reload the tab. Enable only one JSON viewer per profile, especially when switching from an unpacked build.

**The sample works, but my endpoint stays unformatted.** Check site access for that host and open the endpoint directly. HTML pages, embedded frames, background requests and local files stay unchanged. Check these three properties of the response.

| Property | What the viewer accepts |
| --- | --- |
| `Content-Type` | `application/json` or a type ending in `+json`, such as `application/problem+json`. A URL ending in `.json` can still return `text/plain`. |
| Syntax | One valid JSON value. Comments, trailing commas and multiple newline-delimited records are unsupported. |
| Size | Up to 16,777,216 UTF-16 code units, 100,000 formatted lines and 512 nesting levels. Larger documents stay intact in Chrome’s original view. |

**The Copy button shows “Failed”.** Chrome or the page may block clipboard writes. Switch to **Raw**, select the JSON text and use **⌘C** or **Ctrl+C**.

## Development

The extension uses Manifest V3, vanilla TypeScript, Vite and Vitest. To build it, use npm and a [supported Node.js version](package.json) (`^22.22.2 || ^24.15.0 || >=26.0.0`).

```sh
git clone https://github.com/roamcne/json-formatter.git
cd json-formatter
npm ci
npm run build
```

In a separate Chrome profile, open `chrome://extensions`, enable **Developer mode**, choose **Load unpacked** and select the generated **`dist/`** folder. Keep that folder in place. After a rebuild, click **Reload** on the extension card and refresh the JSON tab.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Watch the source and rebuild on changes. Reload the extension in Chrome to pick up each build. |
| `npm run typecheck` | Check the source, tests and Vite configuration. |
| `npm test` | Run the formatter and viewer tests once. |
| `npm run test:watch` | Rerun tests during development. |
| `npm run build` | Type-check and regenerate `dist/`. |
| `npm run package` | Run tests and build the extension and its store ZIP in `release/`. |

### How it works

- [The manifest](public/manifest.json) loads the [content script](src/main.ts) in the top frame. [The viewer](src/viewer.ts) checks the content type and reads Chrome’s `body > pre` if present.
- [The formatter](src/format.ts) uses `JSON.parse` for validation and [jsonc-parser](https://github.com/microsoft/node-jsonc-parser) to locate tokens in the original text. It builds [lines and fold ranges](src/types.ts) from those tokens.
- The viewer renders text nodes, tracks folds and handles copying. [The stylesheet](src/viewer.css) supplies the light and dark themes.

See the [store update checklist](store/README.md). Design notes in Korean cover [terminology](GLOSSARY.md), [preserving JSON text](docs/adr/0001-preserve-json-text.md) and [web responses](docs/adr/0002-web-json-only.md).

## License

JSON Formatter is released under the [MIT License](LICENSE). The bundled Microsoft jsonc-parser library has its own [MIT notice](public/jsonc-parser.LICENSE.md).
