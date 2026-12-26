# The Mac app, and how it updates itself

The app is a window with the Mac's own web engine around `site/`, and an updater. It works without internet. The only thing it asks for on the network is whether there is a newer release here on GitHub, and it sends nothing about the person who uses it.

This app is made the same way as the one of the [poker school](https://github.com/cnbville/showdown-poker). `main.m`, `build.py`, `test.py`, `arrive.py`, their workflows and `site/js/update.js` are the same files, so a change to one of them belongs in every school.

| File | What it is |
| --- | --- |
| `school.json` | Everything that belongs to this school: name, id, address, repository, the menu "Go". And the level of the app, see below |
| `main.m` | The app |
| `build.py` | Builds the app, the .dmg, the .zip, `school.pack` and `update.json` |
| `test.py` | Tries the finished app on a real Mac, with a small server in the place of GitHub |
| `arrive.py` | Installs the release before the newest one and looks whether it takes the newest by itself, straight from GitHub. Only for GitHub's Macs |
| `painted.py` | Walks through every page in the app on a real Mac and looks whether each text is on the screen. The web engine can leave something out without an error. The pages, and what opens on a click, come from `tools/pages.js`. A second argument takes only some of them, like `1/1 '^lesson-start'` or `1/1 '^open-'` |
| `icon.html`, `icon.js`, `icon.png` | The icon. `node mac/icon.js` draws the page as the picture |
| `DS_Store`, `dsstore.py` | How the window of the disk image looks |
| `fonts/` | Archivo, so that the school looks right without internet. SIL Open Font License, see `fonts/OFL.txt` |

## How a change reaches everybody

1. A push to `main` starts `.github/workflows/release.yml`. It tests the site, builds the app on a Mac, tries it there (`test.py`) and makes a release with four files whose names never change: `Twenty-One-School.dmg`, `Twenty-One-School.zip`, `school.pack` and `update.json`. This takes a few minutes. A change that touches only .md files makes no release.
2. The installed apps read `https://github.com/cnbville/showdown-21/releases/latest/download/update.json` when they start, when somebody comes back to the window, and every 15 minutes. It holds the number of the newest version, and the size and SHA-256 of its files.
3. When that version is newer, the app fetches `school.pack`, the whole site in one compressed file. It checks size and SHA-256, keeps it in `~/Library/Application Support/school.twentyone.mac/` and shows it: at once when nobody has touched the page yet, otherwise with the next page or with the button "Update" in the top bar.
4. A version has 20 seconds to show its first page, counted from the moment it is in the window. If it does not, the app goes back to the last good one and leaves the bad one alone. When the web engine drops the new page on its way in, because the old one changed its address in the same moment, the app asks for it again.
5. Changes to the app itself are rare. Whoever downloads the .dmg from then on has them. The apps that are already installed only take them when "level" in `school.json` goes up by one, so raise it only when they need the change: then the app fetches the .zip as well, checks its signature and puts it in its own place. The new app runs from the next start on. Where that is not possible, for example when it was started from the disk image, the You page offers the download. An app that could not be put in its place is not tried again.

`VERSION` holds the first two numbers of the version. The third one counts up by itself with every release.

To try something without a release, push it to a branch called `try/...`. It goes through the same steps, and nobody's app changes.

## What must never change

Progress belongs to the `id` and the `address` in `school.json`. With another id or address everybody would start again from nothing. The web engine saves the progress, and the app keeps a second copy (`progress.json` in the folder above), because on macOS 15 the web engine can lose the last session when the app is quit and opened again right away.

New pages also run in an older app: the school has them within minutes, and the app around them perhaps only at the next start. So a page has to ask whether something in the app is there before it uses it.

There is no signing key. The apps trust what GitHub serves for this repository over https. A key would have to be kept in the same GitHub account, so it would add nothing. The app is signed "ad hoc", without an account at Apple, so the first start needs "Open Anyway".

## What the page and the app say to each other

| From the page | Meaning |
| --- | --- |
| `webkit.messageHandlers.update.postMessage("started")` | The first page is up, so this version works |
| `"look"`, `"use"`, `"download"` | Look for a new version, switch to the one that is ready, open the download in the browser |
| `"note …"` | A line for the log |
| `webkit.messageHandlers.keep.postMessage({ name, data })` | Save a file, with the data in base64. The app asks where, and answers `Paper.kept("kept")`, `"declined"` or `"no"` |

The app calls `Update.show({ version, date, ready, busy, looked, failed, skipped, app, updated })` whenever something changes.

## Look into a problem

`open -n --stderr /tmp/school.txt "/Applications/Twenty-One School.app"` writes down what the app does: which version it shows, what it finds on GitHub, and errors on the page.

`python3 mac/build.py && python3 mac/test.py` builds and tries everything on your own Mac (it needs Apple's command line tools). The test uses a copy with an id of its own and leaves your progress alone.

`.github/workflows/macs.yml` does the same on four kinds of Mac, older and Intel ones too, whenever something in this folder changes. `.github/workflows/arrives.yml` and `painted.yml` run `arrive.py` and `painted.py` after every release.

A Mac draws with the web engine of its own system, and an older one can have a fault that no newer Mac shows. So `painted.yml` does its walk twice, the second time with an engine from October 2024, like the one of macOS 15.2. On your own Mac: `npx playwright@1.48.2 install webkit`, then `ENGINE=~/Library/Caches/ms-playwright/webkit-2083 python3 mac/painted.py`. `test.py` takes `ENGINE` too. Some faults need the older macOS itself, so this does not show everything.

The pictures of the walk are in its log. `gh api repos/cnbville/showdown-21/actions/jobs/JOB/logs | python3 tools/pictures.py FOLDER` takes them out. Both engines get the same cards and questions, so `python3 tools/beside.py OUT OLDER OLDER OLDER -- NEWEST NEWEST NEWEST` can lay the pictures of the six parts side by side, the biggest differences in front.
