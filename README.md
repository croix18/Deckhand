# Deckhand

A single-file classroom OS for Mr. Shaffer's 7th-grade math room at Windy Hill Middle
School — clock, bell schedule, the settle-in moment at the bell, timers, agenda, picker, a
sketch pad with math backgrounds that reads handwritten math and works out the answers, a pen
over the slides that does the same (on both, a scribble over writing rubs it out), a probability kit (dice, coin, spinner, cards),
YouTube/slides embeds, lofi tape, a small sea, and seasonal touches (October first). Built for a Promethean IR-touch
panel driven by a managed Chromebox, opened either from Google Drive over `file://`
or from the hosted copy at **https://croix18.github.io/Deckhand/**.
Over the slides the pen and the other corner tools sit on the left edge or in a row in the
bottom-right corner: drag the pen's round button to the bottom of the screen or back to the left edge
(since 7.70; Settings → General → Drawing → Pen tools is the same choice). On the teacher website's
copy, the site's own Teacher button stays in that corner, and since 7.68 the right-hand row moves left
to make room for it. Since 7.70 the pen remembers Hide tools, comes out as the pen saved with ★, and
has a Pointer whose rainbow line fades by itself; the slides come up after the bell only when
⋮ → Slides after the bell is turned on; and a minimized Slides card comes back on the slide it was on.

## The one file that matters

**`Deckhand.html`** — the current release (v7.70.0; the name is version-free since 7.0, `Deckhand_v6.html` forwards to it). Everything — HTML, CSS, JS — lives
in this one file. No build step, no install, no accounts. That includes **Nib** (croix18/Nib, the handwriting-to-math
engine of the Board), which reads the Sketch Pad and the pen: `python3 tools/vendor_nib.py` puts in the engine the
Windmill kit carries (`../Windmill/nib/nib.js`), or the one at the path given.

Since v7.0 the board **saves itself on the device**: layout, bells, and class rosters
autosave to the browser (localStorage, key `deckhand.config`) and come back on the next
open, on the file and on the hosted URL alike. The config block baked into the file is
the seed for a new device and the target of *Settings → Use this file's settings*.
*Settings → Export a copy* still writes a complete Deckhand file with everything baked
in — a backup, or the way to carry a board to another machine.

Since v7.7 the board is one chrome bar: the date lives on the clock, the settle-in is a
moment of the clock (Settings → Bells), the teacher's buttons sit under the dock's ⋮,
and on a day the week rotation already decided, the landing page is skipped (Home / H
brings it back).

Since v7.63, on the website (mrshaffer.org/teacher/deckhand/) the board reads the course
calendars the site publishes (`/m7/schedule.json`, `/a7/schedule.json`). Croix: "While at
it, can you have deckhand have the relevant slides locked and loaded so I don't have to do
the whole html process every time." The Slides card's **Today's lesson** shows the site's
slides page for the class in the room (the next class's, before school and between classes),
and **Warm-up** (+ Add, the Cadence card, or W) puts Cadence's four-question warm-up on the
stage — Cadence is found in `../cadence/` and told what has been taught
(`cadence.pacing`). On `file://` none of this fetches anything; the cards work as before.

Since v7.66 the class does not have to be on the calendar's lesson. Croix: "I'm a little off. I need
to be able to select which lesson if not the current one." On the slides, **⋯ → Lesson** (or the
Slides card's ✎ row, or **Pick a lesson** on a card with no slides that day) opens the course's
lessons; a tap puts one up for the rest of the day for every class of that course, and **Stay 1 day
behind** keeps the plan shifted on the class days after, until today's line is tapped or the
calendar is re-dated. The choice is kept in the browser (`deckhand.lessonPick`), never in the board.

Since v7.67 the list is a lesson browser and opens in any period (HOWL Time, Lunch, 6th, after
school). Croix: "Can you fix deckhand so that I can pull up the unit and lessons I am looking for."
It switches between the two courses and jumps to a unit by its number, and it lists every lesson,
with "No slides" where none are built yet. A lesson from the other course, or one chosen with no class in
the room, is up **for now**. It ends at the next bell, and **Keep for today** in its toast makes
it that course's lesson for the day.

`docs/HANDOFF.md` is the project memory — every version's story, the design rules, the
known constraints (YouTube Error 153 over `file://`, the iframe drag shield,
reduced-motion panels). Read it before changing anything. `docs/SEA.md` is the sea's own
manual (the waves, the cast, the director); `tools/aquarium.html` is its review tank.

## Hard constraints (do not break)

1. Single self-contained HTML file; double-click over `file://` must work.
2. No external dependencies except Google Fonts. Runtime network is otherwise only what
   the teacher embeds (`youtube-nocookie.com`, `docs.google.com`).
3. No extensions, installs, or accounts on the school machine.
4. The visual alarm must always be dismissable.
5. Persistence is the device store + Export; nothing ever leaves the machine.

## Privacy — the public copy rule

This repo is public because GitHub Pages needs it to be. The config block in every
committed `.html` must carry **no rosters, no deck or station URLs, and no name beyond
"Mr. Shaffer"**. `tools/check.sh` enforces that and `tools/push.sh` refuses to push
otherwise; CI runs the same check. An exported copy carries student names inside it —
keep exports in Drive, never in this folder.

## Rosters

Settings → Class Rosters has one box per bell period. **Import from Seating Chart** pulls
first names straight from the Seating Chart tool's own device store when both tools run
on the same machine the same way (both as files, or both on the web); **Import a Seating
Chart backup…** takes its exported JSON anywhere. Apply to keep.

Since 7.68 the file button reads **Import a class list file…** and also takes the class lists file
Tally downloads (first names, or first and last). Each class goes into the box of the bell period
with the same number. A copy of the board at a new web address starts with no rosters, so the
name picker's "Add class rosters in Settings." has a button that opens Settings on Rosters.

## Tests

`tests/` — a Playwright suite (`@playwright/test`), 380 tests split by feature, each in
its own fresh browser context, run in parallel.

```sh
npm ci
npx playwright install chromium   # once
npm test                          # all projects: file, touch, http
npm run test:file                 # file:// only — the classroom path
npx playwright test tests/bells.spec.js --headed
```

Projects: **file** (over `file://`, mouse), **touch** (touch context, for the IR panel;
specs tagged `@touch`), **http** (served by `tools/serve.js` on a real origin like Pages;
specs tagged `@http`). Failures keep a trace and screenshot under `test-results/`.

A release ships only with the full suite green, a screenshot review, and a fresh
adversarial review with fixes and regression tests.

## Hosting (GitHub Pages)

Pages serves `main` from the repo root; `index.html` forwards to `Deckhand.html`.
**Every push to `main` deploys**, so `tools/push.sh` is the deploy: it runs the privacy
check, commits, pushes, and verifies the remote head. Serving from a real `https://`
origin is what fixes YouTube's embedded-playback refusal (Error 153 — embeds from
`file://` send no referrer).

A managed device may not reach the Pages copy; the file opened from Drive over
`file://` is the one that always works, and it saves on the device like any other.

`.github/workflows/test.yml` runs the privacy check and the suite on every push; it's a
signal, not a gate — Pages deploys from the branch regardless, so run the suite locally
before pushing.

## Layout

```
Deckhand.html        the release
index.html              Pages forwarder
tests/                  Playwright suite + helpers
tools/                  check.sh (privacy guard) · push.sh (deploy) · serve.js (local origin)
docs/                   HANDOFF.md (project memory) · reviews
archive/                historical versions (v5.x, v6.2 backup, embed probe, v5 suite)
screenshots/            release screenshot records
```
