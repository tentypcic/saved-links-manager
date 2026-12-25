<h2 align="center">Saved Links Manager 2.0</h2>

<p align="center">
  <img src="docs/screenshots/overview.jpg" alt="Saved Links Manager showing nine bookmarks, pinned links, categories and tags in grid view" width="900">
</p>
<p align="center">
  Built with <strong>HTML, CSS and JavaScript</strong>.
  <br />
  <a href="https://tentypcic.github.io/saved-links-manager/">View demo</a>
  ·
  <a href="https://saved-links-manager.tentypcic.chatgpt.site">Open in Sites</a>
  ·
  <a href="https://github.com/tentypcic/saved-links-manager/issues">Report Bug</a>
</p>

## 🧠 About The Project

**Saved Links Manager** keeps your bookmarks, tags and notes in one searchable library. Pin the tools you use every day, group documentation by project and find a page even when you only remember part of its address.

The app runs in your browser without an account or a backend. The screenshot shows a sample collection. Your own library starts empty unless you already have links saved in this browser.

## 🛠 Features

- Organize links by category, add multiple tags and mark favorites.
- Switch between grid, list and compact views in English or Polish, with light and dark themes.
- Sort by title, date added, visit count or last visit. Choose **Custom order** to drag links within the pinned or unpinned group.
- Search titles, addresses, notes, categories and tags, including Polish words typed without accents.
- Move several links at once, send them to Trash or restore them later.
- Import browser bookmarks and export a complete JSON backup.

## 🚀 How To Use

1. [Open the app](https://tentypcic.github.io/saved-links-manager/) and choose **Add link**.
2. Paste a URL. Keep the suggested domain name or enter a title, then add a category, tags or a note.
3. Press **Ctrl + K** or **Cmd + K** to search. Use **↑** and **↓** to select a result and **Enter** to open it.

## 💾 Data and Recovery

Open **Settings** to import or export your library.

| Format | What it keeps |
| --- | --- |
| JSON | All links, categories, tags, notes, pins, favorites, usage history and Trash |
| Bookmarks HTML | Active links, titles and categories. Nested folders become individual categories. |

**Merge** skips matching URLs, including links in Trash. **Replace** asks for confirmation and saves the previous library as a local recovery copy. Older JSON arrays and version 1 backups are supported.

Your library stays in the current browser profile and site origin. GitHub Pages and Sites have separate libraries. Clearing site data removes local copies, so keep a downloaded JSON backup. Optional Google icons share website hostnames with Google and are disabled by default.

## 💻 Run Locally

```sh
git clone https://github.com/tentypcic/saved-links-manager.git
cd saved-links-manager
python -m http.server 8111
```

Open [localhost:8111](http://localhost:8111/). No build step is required.

<details>
<summary>Tests and storage details</summary>

Run `node --test tests/*.test.cjs` with Node.js 22 or later. For the browser smoke test, install Python Playwright and its Chromium browser, start the local server above and run `python tests/browser.py`.

Version 2 reads the original `links` key until the first successful write to `saved-links-manager:v2`. The original list remains available in Settings. Refresh older tabs before editing. If the library cannot be read, download the original data before replacing it.

Imports support HTTP and HTTPS addresses, up to 10,000 links and 20 MB per file. Browser storage limits may be lower.

</details>

## 🧑‍💻 Author

Created by [tentypcic](https://github.com/tentypcic). Licensed under the [MIT License](LICENSE).
