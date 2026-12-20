# Chrome Web Store submission

## Prepare the package

1. Check that the version matches in `package.json`, the root package in `package-lock.json` and [public/manifest.json](../public/manifest.json).
2. From the repository root, run `npm ci` and `npm run package`. Unzip the resulting `release/json-formatter-<version>.zip` in a clean directory and follow the [manual checks](test-instructions.txt) in a separate Chrome profile.
3. Confirm the publisher name, contact email, [two-step verification](https://developer.chrome.com/docs/webstore/program-policies/two-step-verification) and [trader declaration](https://developer.chrome.com/docs/webstore/program-policies/trader-verification-faq).
4. In the [developer dashboard](https://chrome.google.com/webstore/devconsole), use **Add new item** for the first upload. For updates, open the existing item. Upload the ZIP from `release/` and review the draft.

## Store listing

| Field | Value |
| --- | --- |
| Name and summary | From the [manifest](../public/manifest.json) |
| Category | Developer Tools |
| Language | English |
| Description | [Listing copy](description.txt) |
| Store icon | [128 × 128 PNG](../public/icons/128.png) |
| Screenshots | [Formatted](screenshots/01-formatted.png) · [Dark mode](screenshots/02-dark-mode.png) · [Folding](screenshots/03-folding.png) · [Raw](screenshots/04-raw.png) |
| Alt text | [Image descriptions](asset-notes.txt) |
| Promotional images | [Small](promos/small.png) · [Marquee](promos/marquee.png) |

## Privacy practices

- [Single purpose](purpose.txt) and [host permission justification](site-access.txt)
- Remote code — No. The viewer and jsonc-parser ship in the ZIP.
- Privacy policy URL — <https://roamcne.github.io/json-formatter/privacy.html>
- Data handling — The extension reads website content (the JSON response) locally in the current tab. It sends no user data off the device. Disclose local processing wherever the form asks about data use. Check the wording of each certification against the current build before accepting it.

GitHub Pages serves [the policy](../docs/privacy.html) from `main` → `/docs`. Keep the policy and store disclosures in sync, and verify that the public link works while signed out.

## Distribution and review

Select **Public** and **Free**, with no in-app purchases. Confirm the intended regions, check the store preview and include the [test instructions](test-instructions.txt). Packaging and uploading leave review submission to the publisher.

[Publishing guide](https://developer.chrome.com/docs/webstore/publish) · [Image requirements](https://developer.chrome.com/docs/webstore/images) · [Privacy fields](https://developer.chrome.com/docs/webstore/cws-dashboard-privacy) · [User data FAQ](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq) · [Distribution](https://developer.chrome.com/docs/webstore/cws-dashboard-distribution)
