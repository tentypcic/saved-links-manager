# Saved Links Manager

<p align="center"><img src="docs/screenshots/overview.jpg" alt="Saved Links Manager interface preview" width="900"></p>
<p align="center"><a href="https://saved-links-manager.tentypcic.chatgpt.site">Open in Sites</a> · <a href="https://github.com/tentypcic/saved-links-manager/issues">Report Bug</a></p>

A lightweight, single-page bookmark manager built with plain HTML, CSS and JavaScript. No build step, account or runtime dependencies.

[Open the app](https://tentypcic.github.io/saved-links-manager/) · [Report an issue](https://github.com/tentypcic/saved-links-manager/issues)

## Features

- Add and edit links; search by description or address.
- Delete by stable identity, including filtered results, and undo the latest deletion during the current session.
- Duplicate-address detection when adding or editing links.
- Import legacy JSON arrays or versioned backups, with a preview and a choice of merge or replace.
- Validate the whole import before saving; merge skips repeated addresses.
- Download a dated JSON backup or the recovery copy saved before replacement.
- Responsive layout, labelled fields, keyboard-accessible controls and light/dark themes.
- Optional website icons from Google, disabled by default; only the hostname is sent, without paths or query parameters.
- Plain-text rendering and http/https URL validation.
- Protection against stale tabs overwriting a newer list, with cross-tab refresh.

## Data and recovery

Links stay in `localStorage` in the current browser and origin. They do **not** sync to other devices. Clearing site data can remove both the collection and its local recovery copy. Export backups regularly and store them separately.

Existing links under the original `links` key and the old `theme` preference remain supported. IDs are added in memory when reading an old list and persisted on its next successful modification. The original data is retained as a recovery copy before the first mutation; a later replacement import updates that copy to the pre-import data.

Invalid imports leave the current list untouched. If saved data is unreadable, the app preserves it and allows exporting the original text. A valid replacement import can recover the app, keeping the unreadable original as its recovery copy. Storage failures are reported without showing an unsaved mutation as successful.

The recovery copy is local and is not a substitute for a downloaded backup. Undo applies to the latest deletion in the current tab; a replacement, import or change in another tab clears that undo state.

## Run locally

Open `index.html`, or serve this directory with a static HTTP server. Browser storage behavior for `file://` URLs varies, so a static server is recommended. Core features have no external dependencies; website icons require a network connection when enabled. The hosted page is not an installable/offline-cached PWA.

## Tests

With Node.js 22 or newer:

```sh
node --test tests/*.test.cjs
```

The tests execute the JavaScript shipped in `index.html` using a minimal DOM/storage adapter. They cover filtered deletion, undo, editing, import validation, migration, unsafe URLs, text rendering, failed writes, corruption and stale-tab conflicts. They do not replace browser layout/accessibility checks. GitHub Actions runs them on pushes and pull requests.

Manual smoke check: add two links, filter to the second, edit/delete/undo it, reload, import a legacy backup in merge and replace modes, and check the layout on a narrow screen.

## License

MIT
