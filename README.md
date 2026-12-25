# Saved Links Manager 2.0

[Open on GitHub Pages](https://tentypcic.github.io/saved-links-manager/) · [Sites](https://saved-links-manager.tentypcic.chatgpt.site) · [Report an issue](https://github.com/tentypcic/saved-links-manager/issues)

A browser-local bookmark library. Plain HTML, CSS and JavaScript with no build step.

- Search titles, notes, tags, categories and addresses with Ctrl/Cmd + K. Use the up/down arrows and Enter to open a result.
- Organize links with categories, tags, favorites and pins. Select multiple items to move, trash, restore or permanently delete them.
- Choose grid, list or compact mode. In Custom order, drag within a pin group or use the move buttons in the link menu.
- Choose Polish or English and light or dark mode. Google website icons are optional and off by default. Enabling them sends the hostname to Google.
- Use Settings for full JSON backups and Netscape bookmark HTML import/export. Nested bookmark folders are flattened to their immediate category. HTML omits trash, tags, notes and usage statistics. Only HTTP(S) addresses are supported.
- Merge skips matching URLs including those in trash. Replace requires confirmation and saves the previous library as a local recovery copy.

## Storage

Data stays in localStorage for the current browser profile and origin. There is no account, cloud sync or offline service worker. Clearing site data removes local copies. Keep a downloaded JSON backup, especially before importing a large library. The browser quota may be lower than the import limits of 10,000 links and 20 MB.

The old links key is read until the first successful v2 write. Its original content remains available in Settings. Earlier JSON arrays and version 1 backups are supported. Links without historical dates keep unknown dates. The new library key is saved-links-manager:v2. Old tabs should be refreshed before editing. Unreadable data can be downloaded from Settings before an explicit replacement.

## Development

Serve this directory with a static HTTP server. Run node --test tests/*.test.cjs with Node 22 or later. core.js implements validation, persistence and export. app.js handles interactions and bookmark HTML parsing.

## License

MIT

For the optional browser smoke test, install Python Playwright and its Chromium browser, serve the repository at http://127.0.0.1:8111 and run python tests/browser.py.
