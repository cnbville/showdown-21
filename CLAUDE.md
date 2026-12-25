# Twenty-One School

A blackjack school as a plain static site, and a Mac app around the same files. Read `docs/source.md` before changing anything.

## Rules
- This repository is public. No names, e-mail addresses, private links or real people's data in files, commits or releases. `site/js/online.js` stays empty here: the online school has its own copy with its address.
- The look follows the Showtime design system. `site/showtime.css` is its stylesheet and stays unchanged. New screens use its tokens and components.
- Every number in the school is computed by the engine (`engine/bj.js`) or has a source in `docs/source.md`. Lessons never promise winnings.
- Write plainly and in short sentences, in the school and in the docs. The reader may never have seen a casino.
- `mac/README.md` explains the Mac app and how a push becomes an update. The app's address `school://app/` and its bundle id never change. People's progress is tied to them.
- Progress saved by an older version has to load in every newer one (`tools/t/more.js` checks it).

## Before a push
1. `node tools/build.js` after any change in `content/`.
2. `npm run check` (about ten minutes). A push to `main` reaches everybody's app within minutes, so it has to be all good. To try the way through GitHub first, push to a branch called `try/...`.
3. For something new that people should see, raise `VERSION` and put a card under that version at the top of `site/js/news.js`.
4. The title of a commit is a line in the release notes: say what changes for a person who uses the school.
