# Update JSON Formatter on the Chrome Web Store

Open the existing JSON Formatter item in the [Developer Dashboard](https://chrome.google.com/webstore/devconsole). Match its ID to the [public listing](https://chromewebstore.google.com/detail/json-formatter/bjaiefkekjbokhfdcehjgcllojjldoom) (`bjaiefkekjbokhfdcehjgcllojjldoom`). Creating a second item would leave existing users on the original release.

## Choose what to update

- **Repository documentation** — README and design notes live outside the extension package. Editing them needs no version bump or store upload.
- **Store listing or disclosures** — Update the relevant fields in the dashboard. Editing files under `store/` only changes the reference materials in this repository.
- **Extension code, manifest or bundled assets** — Build a new package with a higher version. Follow the [Chrome Web Store update guide](https://developer.chrome.com/docs/webstore/update).

## Build and test a package

1. Check the [development prerequisites](../README.md#development). Increase the version in [package.json](../package.json) and [public/manifest.json](../public/manifest.json). In [package-lock.json](../package-lock.json), match both `version` and `packages[""].version` to that release.
2. From the repository root run `npm ci`, then `npm run package`. This runs the tests, type-checks, builds and writes `release/json-formatter-<version>.zip`. The [packaging script](../scripts/package.mjs) includes the runtime files and both license notices.
3. Extract that ZIP into an empty folder. In a separate Chrome profile, enable **Developer mode** at `chrome://extensions` and use **Load unpacked** on the folder containing `manifest.json`. Check the version on the card.
4. Follow the [reviewer instructions](test-instructions.txt) with the unpacked copy as the only active JSON viewer. Check that `address` stays folded when you return from **Raw**, and that the viewer follows light and dark system themes.

## Review the draft

For a package update, choose **Package → Upload New Package** and upload the ZIP from `release/`. Check the version before saving the draft.

| Field | Source or expected value |
| --- | --- |
| Name and summary | [Manifest](../public/manifest.json) |
| Category and language | Developer Tools · English |
| Homepage | <https://github.com/roamcne/json-formatter> |
| Description | [Listing copy](description.txt) |
| Store icon | [128 × 128 PNG](../public/icons/128.png) |
| Screenshots in order | [Formatted](screenshots/01-formatted.png) · [Dark mode](screenshots/02-dark-mode.png) · [Folding](screenshots/03-folding.png) · [Raw](screenshots/04-raw.png) |
| Alt text | [Image descriptions](asset-notes.txt) |
| Promotional images | [Small](promos/small.png) · [Marquee](promos/marquee.png) |
| Distribution | Public · Free of charge · All regions · No in-app purchases |
| Test instructions | [Additional instructions](test-instructions.txt) · 500 characters maximum · No credentials |

### Privacy and permissions

- Compare the [single purpose](purpose.txt) and [site access justification](site-access.txt) with the actual permissions and behavior of the build.
- The viewer and jsonc-parser ship in the ZIP. The extension runs no remote code.
- The extension processes website content (JSON responses) locally. It sends no user data off the device. Check each disclosure against the current build, including questions about local processing.
- GitHub Pages serves [the policy](../docs/privacy.html) from `main` → `/docs`. Confirm that <https://roamcne.github.io/json-formatter/privacy.html> opens while signed out. Keep the policy, store disclosures and listing contact details consistent.

## Submit and verify

1. Check the preview, distribution and verified contact email. Confirm [two-step verification](https://developer.chrome.com/docs/webstore/program-policies/two-step-verification) and the [trader declaration](https://developer.chrome.com/docs/webstore/program-policies/trader-verification-faq) for the publisher account.
2. Save the draft and choose **Submit for review**. For a manual release, clear the automatic publishing checkbox. After approval, select **Publish** before the deadline shown in **Status**. If the deadline passes, the draft needs another review.
3. Confirm **Published** and **Public**. Open the [store listing](https://chromewebstore.google.com/detail/json-formatter/bjaiefkekjbokhfdcehjgcllojjldoom), check the version and try the [sample response](https://jsonplaceholder.typicode.com/users/1) with the store build enabled and the unpacked build disabled.

[Image requirements](https://developer.chrome.com/docs/webstore/images) · [Privacy fields](https://developer.chrome.com/docs/webstore/cws-dashboard-privacy) · [User data FAQ](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq) · [Distribution](https://developer.chrome.com/docs/webstore/cws-dashboard-distribution)
