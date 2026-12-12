/* v7.69 — two things from a day at the panel (Croix, Dec 9 2026):
 *
 *   "At the end of the period, my board switched yet all the ink stayed."
 *     A drawing belongs to the class it was made for. When the bell brings another class in, the
 *     drawing goes and the pen is put away, with Undo — once the pen has rested, never mid-line.
 *
 *   "Another thing that I'd like to be able to do is minimize the pen stuff. Right now if I click
 *    done to hide it, it takes all the ink away. I want to be able to utilize the space, collapse
 *    it out of my way while leaving my ink up."
 *     Hide tools folds the toolbar to the pen's own button. The drawing stays and the pen keeps
 *     writing; the button brings the tools back. Done is still the one way out (and clears). */
const { test, expect, ok } = require("./helpers");
const fs = require("fs");
const path = require("path");

const st = page => page.evaluate(() => ({
  n: window.Deckhand.ink.count(), armed: window.Deckhand.ink.isArmed(), folded: window.Deckhand.ink.isFolded(),
  cls: document.body.className, forWhom: window.Deckhand.ink.drawnFor()
}));
const box = (page, sel) => page.evaluate(s => {
  const e = document.querySelector(s), r = e.getBoundingClientRect(), c = getComputedStyle(e);
  return { x: r.left, y: r.top, w: r.width, h: r.height, shown: c.display !== "none" && c.visibility !== "hidden" && !e.hidden && r.width > 0 };
}, sel);
async function stroke(page, x0, y0, x1, y1){
  await page.mouse.move(x0, y0); await page.mouse.down();
  await page.mouse.move((x0 + x1) / 2, y0 - 30, { steps: 4 });
  await page.mouse.move(x1, y1, { steps: 4 });
  await page.mouse.up();
}
/* the board's own clock, moved on (the bell is read from it) */
const later = (page, min) => page.evaluate(m => window.Deckhand.shiftClock(m * 60000), min);
const meeting = page => page.evaluate(() => window.Deckhand.ink.classNow());             // "5th@2026-12-09"
const label = async page => String(await meeting(page)).split("@")[0];
const quick = page => page.evaluate(() => { const T = window.Deckhand.ink.T; T.rest = 150; T.steady = 0; T.undo = 4000; });
const tick = page => page.evaluate(() => window.Deckhand.ink.classTick());
async function penOut(page, dh, hash){
  await dh.openAt(hash || "#t=2026-12-09T13:40");            // a Teal Wednesday, 5th period (1:31–2:14)
  await dh.launch();
  await page.click("#inkBtn");
  await expect(page.locator("#inkBar")).toBeVisible();
}
const DECK = '<!DOCTYPE html><title>Deck</title><body style="margin:0;background:#fff"><h1 id="n" style="font:700 80px sans-serif;margin:40px">Slide 1</h1>' +
  '<script>var n=1;addEventListener("keydown",function(e){if(e.key==="PageDown"||e.key==="ArrowRight"){n++;document.getElementById("n").textContent="Slide "+n;}});</script>';
async function stageDeck(page, dh){
  const deck = path.join(dh.fixtureDir, "tmp_v769_deck.html");
  fs.writeFileSync(deck, DECK);
  await dh.addW("addEmbedBtn"); await page.keyboard.press("Escape");
  await page.evaluate(u => {
    const w = window.Deckhand.config.scenes[0].widgets; w[w.length - 1].url = u; document.querySelector(".w-embed .embFrame").src = u;
  }, "file://" + deck);
  await page.evaluate(() => document.querySelector(".w-embed .wFocus").click());
  await expect(page.locator("#focusBar")).toBeVisible();
}

test.describe("v7.69 Hide tools", () => {
  test("on the board: Hide tools puts the toolbar away, the drawing stays and the pen still writes, where the toolbar stood too; the pen's button brings the tools back", async ({ page, dh }) => {
    await penOut(page, dh);
    await stroke(page, 700, 500, 900, 520);
    const bar = await box(page, "#inkBar");
    ok(bar.shown && bar.x < 200, "the toolbar is not out on the left: " + JSON.stringify(bar));
    await expect(page.locator("#inkFold")).toHaveText("Hide tools");
    await page.click("#inkFold");
    let s = await st(page);
    ok(s.n === 1 && s.armed && s.folded, "after Hide tools: " + JSON.stringify(s));
    await expect(page.locator("#inkBar")).toBeHidden();
    await expect(page.locator("#inkBlob")).toBeVisible();
    await expect(page.locator("#inkBlob")).toHaveAttribute("aria-label", "Show the pen tools");
    await expect(page.locator("#inkBlob")).toHaveAttribute("aria-pressed", "true");
    /* the room the toolbar took is the pen's now: a line through the middle of where it stood */
    await stroke(page, bar.x + bar.w / 2, bar.y + 120, bar.x + bar.w / 2 + 60, bar.y + 260);
    s = await st(page);
    ok(s.n === 2 && s.armed && s.folded, "the pen did not write where the toolbar stood: " + JSON.stringify(s));
    const drawn = await page.evaluate(() => window.Deckhand.ink.items()[1].pts[0]);
    ok(Math.abs(drawn.x - (bar.x + bar.w / 2)) < 2, "the line is not where the pen went down");
    /* the button, lit, where the pen's button always is on this side */
    const blob = await box(page, "#inkBlob");
    ok(blob.shown && blob.x === 12 && blob.w === 44, "the pen's button: " + JSON.stringify(blob));
    ok((await page.evaluate(() => getComputedStyle(document.getElementById("inkBlob")).opacity)) === "1", "the lit button is not half there");
    await page.click("#inkBlob");
    s = await st(page);
    ok(s.n === 2 && s.armed && !s.folded, "the button did not bring the tools back with the drawing: " + JSON.stringify(s));
    await expect(page.locator("#inkBar")).toBeVisible();
    await expect(page.locator("#inkBlob")).toBeHidden();                      // (the board has Draw in the dock)
    await expect(page.locator("#inkBlob")).toHaveAttribute("aria-label", "Draw over the slides");
  });

  test("folded, Draw in the dock brings the tools back too (it does not clear); open, Draw and Done still leave and clear, with Undo", async ({ page, dh }) => {
    await penOut(page, dh);
    await stroke(page, 700, 500, 900, 520);
    await page.click("#inkFold");
    await page.click("#inkBtn");
    let s = await st(page);
    ok(s.n === 1 && s.armed && !s.folded, "Draw, folded: " + JSON.stringify(s));
    await expect(page.locator("#undoToast")).toBeHidden();
    await page.click("#inkBtn");                                                // open: Draw again is the way out
    s = await st(page);
    ok(s.n === 0 && !s.armed && !s.folded, "Draw, open: " + JSON.stringify(s));
    await expect(page.locator("#undoToast")).toContainText("Drawing cleared");
    await page.click("#undoToast button");
    ok((await st(page)).n === 1, "Undo did not bring the drawing back");
    /* v7.70: Hide tools is remembered — the pen comes out folded now (it used to always come out with its tools) */
    await page.click("#inkBtn");
    s = await st(page);
    ok(s.armed && s.folded, "the pen did not come out folded: " + JSON.stringify(s));
    await page.keyboard.press("d");                                             // D leaves, folded or not
    s = await st(page);
    ok(s.n === 0 && !s.armed && !s.folded && !/inkFold/.test(s.cls), "D, folded: " + JSON.stringify(s));
    await page.click("#inkBtn");
    s = await st(page);
    ok(s.armed && s.folded, "the pen came out with its tools");
    await expect(page.locator("#inkBar")).toBeHidden();
    await page.click("#inkDoneBlob");                                           // v7.70: Done, by the pen's button
    ok(!(await st(page)).armed, "Done");
  });

  test("on staged slides: the pen's button stays in its own place, lit, with the tools away; the other corner tools stay put away; Escape and the clicker leave as before", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await stageDeck(page, dh);
    const idle = await box(page, "#inkBlob");
    ok(idle.shown, "no pen on the stage");
    await page.click("#inkBlob");
    await expect(page.locator("#inkBar")).toBeVisible();
    await stroke(page, 800, 400, 1000, 430);
    await page.click("#inkFold");
    const lit = await box(page, "#inkBlob");
    ok(lit.shown && lit.x === idle.x && lit.y === idle.y, "the pen's button moved: " + JSON.stringify([idle, lit]));
    for (const sel of ["#zoomBlob", "#ccBlob", "#pkBlob", "#focusBar"]) ok(!(await box(page, sel)).shown, sel + " came out with the pen still writing");
    await stroke(page, 800, 600, 1000, 630);
    let s = await st(page);
    ok(s.n === 2 && s.armed && s.folded, "staged, folded: " + JSON.stringify(s));
    /* the clicker: one press puts the pen away (and the drawing, with Undo) — the tools were not in the way of it */
    await page.keyboard.press("PageDown");
    s = await st(page);
    ok(s.n === 0 && !s.armed && !s.folded, "the clicker, folded: " + JSON.stringify(s));
    await expect(page.locator("#undoToast")).toContainText("Drawing cleared");
    const back = await box(page, "#inkBlob");
    ok(back.shown && back.x === idle.x && back.y === idle.y, "the pen's button after: " + JSON.stringify(back));
    /* Escape, folded (v7.70: Hide tools was kept — the pen comes out folded) */
    await page.click("#inkBlob");
    await stroke(page, 800, 400, 1000, 430);
    ok((await st(page)).folded, "the pen came out with its tools after Hide tools");
    await page.keyboard.press("Escape");
    s = await st(page);
    ok(s.n === 0 && !s.armed, "Escape, folded: " + JSON.stringify(s));
  });

  test("the pen's button wears the color in hand; the eraser and the lasso wear none; a frame the lasso made is let go when the tools go", async ({ page, dh }) => {
    await penOut(page, dh);
    await page.click('#inkBar [data-color="#D7263D"]');
    await stroke(page, 700, 500, 900, 520);
    await page.click("#inkFold");
    const dot = () => page.evaluate(() => {
      const b = document.getElementById("inkBlob"), a = getComputedStyle(b, "::after");
      return { color: a.backgroundColor, shown: a.display !== "none" && a.content !== "none" };
    });
    let d = await dot();
    ok(d.shown && d.color === "rgb(215, 38, 61)", "the dot: " + JSON.stringify(d));
    await page.click("#inkBlob");                                               // (v7.70: Hide tools is kept — a peek)
    await page.click("#inkEraser");
    await page.click("#inkFold");                                               // (v7.70 review: in a peek it still says Hide tools, and folds)
    ok(!(await dot()).shown, "the eraser wears a pen's color");
    /* v7.70 review: Hide tools kept, the lasso's loop below would fold a peek by itself — the setting off (Settings →
       General → Drawing), so the tools stay up for this frame and Hide tools is the one that lets it go */
    await page.evaluate(() => { window.Deckhand.config.ui.penTools = "up"; });
    await page.click("#inkBlob");
    await page.click('#inkBar [data-tool="lasso"]');
    await page.mouse.move(650, 430); await page.mouse.down();
    for (const [x, y] of [[950, 430], [950, 580], [650, 580], [650, 434]]) await page.mouse.move(x, y, { steps: 6 });
    await page.mouse.up();
    ok((await page.evaluate(() => window.Deckhand.ink.select())) !== null, "the lasso picked nothing");
    await page.click("#inkFold");
    ok((await page.evaluate(() => window.Deckhand.ink.select())) === null, "a frame was left up with no tools to act on it");
    ok((await st(page)).n === 1, "the drawing went with the frame");
  });

  /* v7.70 (Croix: "At some point it switched to the bottom of the screen."): the side switch is gone from the toolbar */
  test("pen on the right: no side switch on the toolbar; Hide tools in its own group, Done last; the toolbar folds to the corner button and comes back", async ({ page, dh }) => {
    await penOut(page, dh);
    await dh.penSide("right");
    ok((await page.locator("#inkSide").count()) === 0, "the side switch is still on the toolbar");
    const fold = await box(page, "#inkFold"), done = await box(page, "#inkDone");
    ok(fold.shown && fold.h >= 44 && fold.w >= 44, "Hide tools: " + JSON.stringify(fold));
    ok(done.x > fold.x + fold.w, "Done is not last");
    await stroke(page, 700, 500, 900, 520);
    await page.click("#inkFold");
    const blob = await box(page, "#inkBlob");
    ok(blob.shown && Math.round(blob.x + blob.w) === 1920 - 24 && Math.round(blob.y + blob.h) === 1080 - 16, "the corner button: " + JSON.stringify(blob));
    await page.click("#inkBlob");
    const s = await st(page);
    ok(s.n === 1 && s.armed && !s.folded, "right side: " + JSON.stringify(s));
  });

  for (const [w, h] of [[1920, 1080], [1600, 960], [1536, 864], [1366, 768]]){
    test("the toolbar with Hide tools still fits a " + w + "×" + h + " screen, on either side, without scrolling", async ({ page, dh }) => {
      await page.setViewportSize({ width: w, height: h });
      await penOut(page, dh);
      for (const sd of ["left", "right"]){
        await dh.penSide(sd);                                                  // (v7.70: cfg.ui.penSide)
        const m = await page.evaluate(() => {
          const e = document.getElementById("inkBar"), r = e.getBoundingClientRect(), f = document.getElementById("inkFold").getBoundingClientRect(), d = document.getElementById("inkDone").getBoundingClientRect();
          return { top: r.top, bottom: r.bottom, left: r.left, right: r.right, sh: e.scrollHeight, ch: e.clientHeight, sw: e.scrollWidth, cw: e.clientWidth,
                   foldIn: f.top >= r.top && f.bottom <= r.bottom && f.left >= r.left && f.right <= r.right && f.width >= 44 && f.height >= 44,
                   doneIn: d.top >= r.top && d.bottom <= r.bottom, vh: innerHeight, vw: innerWidth };
        });
        ok(m.sh <= m.ch && m.sw <= m.cw, sd + ": the toolbar scrolls: " + JSON.stringify(m));
        ok(m.top >= 0 && m.bottom <= m.vh && m.left >= 0 && m.right <= m.vw, sd + ": the toolbar is off the screen: " + JSON.stringify(m));
        ok(m.foldIn && m.doneIn, sd + ": Hide tools or Done is cut off: " + JSON.stringify(m));
      }
    });
  }

  test("@touch a finger: Hide tools, a line, the button — the drawing is there throughout", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await page.tap("#inkBtn");
    await stroke(page, 700, 500, 900, 520);
    await page.tap("#inkFold");
    let s = await st(page);
    ok(s.n === 1 && s.armed && s.folded, "tap on Hide tools: " + JSON.stringify(s));
    await page.touchscreen.tap(800, 300);                                       // a dot is a mark
    await page.tap("#inkBlob");
    s = await st(page);
    ok(s.n >= 1 && s.armed && !s.folded, "tap on the pen's button: " + JSON.stringify(s));
    await expect(page.locator("#inkBar")).toBeVisible();
  });
});

test.describe("v7.69 the next class gets a clean board", () => {
  test("the bell ends the class: the drawing goes and the pen is put away, and Undo brings both back as they were — for good", async ({ page, dh }) => {
    await penOut(page, dh);
    await quick(page);
    ok((await label(page)) === "5th", "not 5th period: " + (await label(page)));
    await stroke(page, 700, 500, 900, 520);
    await stroke(page, 700, 600, 900, 620);
    await page.click("#inkFold");
    await tick(page);
    ok((await st(page)).n === 2, "cleared with the class still in the room");
    await later(page, 35);                                                      // 2:15 — passing: the 6th period class is arriving
    ok((await label(page)) === "6th", "not passing to 6th: " + (await label(page)));
    await page.waitForTimeout(250);                                             // the pen has rested
    await tick(page);
    let s = await st(page);
    ok(s.n === 0 && !s.armed && !s.folded && !/inking|inkFold/.test(s.cls), "the next class: " + JSON.stringify(s));
    await expect(page.locator("#undoToast")).toContainText("New class: the drawing was cleared");
    await expect(page.locator("#inkBar")).toBeHidden();
    await page.click("#undoToast button");
    s = await st(page);
    ok(s.n === 2 && s.armed && s.folded && s.forWhom === "6th@2026-12-09", "Undo: " + JSON.stringify(s));
    ok((await page.evaluate(() => window.Deckhand.ink.undoDepth())) === 2, "the drawing's own history did not come back");
    await page.waitForTimeout(250); await tick(page);
    ok((await st(page)).n === 2, "kept on purpose, it was cleared again");
    await later(page, 3);                                                       // 2:18 — the bell: 6th period begins, the same class
    await page.waitForTimeout(250); await tick(page);
    ok((await st(page)).n === 2, "the start bell cleared the arriving class's board");
  });

  test("never in the middle of a line: the pen down at the bell keeps its drawing until it has rested", async ({ page, dh }) => {
    await penOut(page, dh);
    await page.evaluate(() => { const T = window.Deckhand.ink.T; T.rest = 2500; T.steady = 0; });
    await stroke(page, 700, 500, 900, 520);
    await page.mouse.move(700, 650); await page.mouse.down();
    await page.mouse.move(800, 640, { steps: 4 });
    await later(page, 35);
    await tick(page);
    ok((await st(page)).n === 1 && (await st(page)).armed, "cleared with the pen down");
    await page.mouse.move(900, 660, { steps: 4 });
    await page.mouse.up();
    await tick(page);
    let s = await st(page);
    ok(s.n === 2 && s.armed, "cleared the moment the pen lifted: " + JSON.stringify(s));
    await page.click('#inkBar [data-color="#2F6FE4"]');                         // a tap on the tools is the pen in use
    await page.waitForTimeout(500); await tick(page);
    ok((await st(page)).n === 2, "cleared half a second after a tap on the tools (the rest is 2.5 s)");
    await page.waitForTimeout(2200); await tick(page);
    s = await st(page);
    ok(s.n === 0 && !s.armed, "rested, the drawing stayed: " + JSON.stringify(s));
  });

  test("the board's own clock does it by itself, within a couple of seconds of the pen resting", async ({ page, dh }) => {
    await penOut(page, dh);
    await page.evaluate(() => { window.Deckhand.ink.T.rest = 300; });
    await stroke(page, 700, 500, 900, 520);
    await later(page, 35);
    await page.waitForTimeout(900);
    ok((await st(page)).n === 1, "cleared before the bell had said so for two seconds");
    await page.waitForFunction(() => window.Deckhand.ink.count() === 0 && !window.Deckhand.ink.isArmed(), null, { timeout: 8000 });
    await expect(page.locator("#undoToast")).toContainText("New class");
  });

  test("a class named for a moment is not a class change: the bell must say so for two seconds", async ({ page, dh }) => {
    await penOut(page, dh);
    await page.evaluate(() => { const T = window.Deckhand.ink.T; T.rest = 100; });
    await stroke(page, 700, 500, 900, 520);
    await page.waitForTimeout(300);
    await later(page, 35); await tick(page);                                    // the schedule names another class…
    await later(page, -35); await tick(page);                                   // …and takes it back
    await page.waitForTimeout(2600); await tick(page);
    const s = await st(page);
    ok(s.n === 1 && s.armed, "a class named for a moment cleared the board: " + JSON.stringify(s));
  });

  test("a drawing made in passing is the arriving class's: the start bell leaves it; an empty board with the pen out is left alone at every bell", async ({ page, dh }) => {
    await penOut(page, dh, "#t=2026-12-09T14:15");                              // passing, 6th arriving
    await quick(page);
    ok((await label(page)) === "6th", "not passing to 6th");
    await stroke(page, 700, 500, 900, 520);
    ok((await st(page)).forWhom === "6th@2026-12-09", "whose drawing");
    await later(page, 5);                                                       // 2:20 — in class
    await page.waitForTimeout(250); await tick(page);
    let s = await st(page);
    ok(s.n === 1 && s.armed, "the start bell cleared it: " + JSON.stringify(s));
    await page.click("#inkClear");
    await later(page, 45);                                                      // 3:05 — the day is over
    await page.waitForTimeout(250); await tick(page);
    s = await st(page);
    ok(s.n === 0 && s.armed, "an empty board put the pen away: " + JSON.stringify(s));
    await expect(page.locator("#undoToast")).toBeHidden();
    /* and what is drawn now, after school, is nobody's until tomorrow's first class comes */
    await stroke(page, 700, 500, 900, 520);
    await page.waitForTimeout(250); await tick(page);
    ok((await st(page)).n === 1, "after school: cleared with no class change");
  });

  test("the last bell of the day clears too; a drawing left up with the pen away is cleared, and Undo leaves the pen away", async ({ page, dh }) => {
    await penOut(page, dh, "#t=2026-12-09T14:40");                              // 6th period (2:17–3:00)
    await quick(page);
    const was = await label(page);
    await stroke(page, 700, 500, 900, 520);
    await page.evaluate(() => window.Deckhand.ink.arm(false));                  // (put away without Done: the drawing stays up)
    let s = await st(page);
    ok(s.n === 1 && !s.armed, "set-up: " + JSON.stringify(s));
    await later(page, 25);                                                      // 3:05
    ok((await label(page)) !== was, "the day did not end: " + (await label(page)));
    await page.waitForTimeout(250); await tick(page);
    ok((await st(page)).n === 0, "the last bell left the drawing up");
    await page.click("#undoToast button");
    s = await st(page);
    ok(s.n === 1 && !s.armed, "Undo, pen away: " + JSON.stringify(s));
  });

  test("a board with no class change (a Saturday) keeps its drawing for hours; on Home the stale drawing goes without a word", async ({ page, dh }) => {
    await penOut(page, dh, dh.QUIET);
    await quick(page);
    await stroke(page, 700, 500, 900, 520);
    await later(page, 240);
    await page.waitForTimeout(250); await tick(page);
    ok((await st(page)).n === 1, "a Saturday afternoon cleared the board");
    /* Home, across a bell */
    await penOut(page, dh);
    await quick(page);
    await stroke(page, 700, 500, 900, 520);
    await dh.home();
    ok((await st(page)).n === 1 && !(await st(page)).armed, "Home: " + JSON.stringify(await st(page)));
    await later(page, 35);
    await page.waitForTimeout(250); await tick(page);
    ok((await st(page)).n === 0, "Home kept the last class's drawing");
    await expect(page.locator("#undoToast")).toBeHidden();
  });

  test("lunch is nobody's class: the class before it is cleared when it leaves, and what is written over lunch is there for the class that comes back", async ({ page, dh }) => {
    await penOut(page, dh, "#t=2026-12-09T12:00");                              // Wednesday, 3rd period (11:26–12:09)
    await quick(page);
    ok((await meeting(page)) === "3rd@2026-12-09", "not 3rd: " + (await meeting(page)));
    await stroke(page, 700, 500, 900, 520);
    await later(page, 10);                                                      // 12:10 — the class has gone to lunch
    ok((await label(page)) === "4th", "over lunch the board is not 4th period's: " + (await meeting(page)));
    await page.waitForTimeout(250); await tick(page);
    ok((await st(page)).n === 0, "3rd period's drawing stayed up through lunch");
    await later(page, 10);                                                      // 12:20 — lunch: the warm-up for 4th goes up
    await page.click("#inkBtn");
    await stroke(page, 700, 500, 900, 520);
    for (const min of [23, 3, 10]){                                             // 12:43 passing · 12:46 in class · 12:56
      await later(page, min);
      await page.waitForTimeout(250); await tick(page);
      ok((await st(page)).n === 1, "the warm-up written over lunch was cleared, " + min + " min on");
    }
    await later(page, 35);                                                      // 1:31 — 5th period
    await page.waitForTimeout(250); await tick(page);
    ok((await st(page)).n === 0, "4th period's board was left for 5th");
  });

  test("a class is one meeting: Friday's last class and Monday's first have the same name (6th), and Friday's drawing is not Monday's", async ({ page, dh }) => {
    await penOut(page, dh, "#t=2026-12-11T15:30");                              // Teal Friday, 6th period (3:07–4:00)
    await quick(page);
    ok((await meeting(page)) === "6th@2026-12-11", "not Friday's 6th: " + (await meeting(page)));
    await stroke(page, 700, 500, 900, 520);
    await later(page, 35);                                                      // 4:05 — the week is over
    ok((await meeting(page)) === "6th@2026-12-14", "the next class is not Monday's 6th: " + (await meeting(page)));
    await page.waitForTimeout(250); await tick(page);
    ok((await st(page)).n === 0, "Friday's drawing is waiting for Monday");
    /* and what is written now, for Monday, is still there on Monday morning */
    await page.click("#undoToast button");                                      // (kept: it is Monday's now)
    ok((await st(page)).n === 1 && (await st(page)).forWhom === "6th@2026-12-14", "kept for Monday: " + JSON.stringify(await st(page)));
    await page.evaluate(() => { window.Deckhand.ink.T.rest = 1e9; });           // (hold the bell while the test jumps a weekend in one step)
    await later(page, 60 * 65 + 20);                                            // Monday 9:25, in class
    await expect.poll(() => meeting(page), { timeout: 15000 }).toBe("6th@2026-12-14");   // (the board turns its own week over within a few seconds)
    await quick(page);
    await page.waitForTimeout(250); await tick(page);
    ok((await st(page)).n === 1, "Monday's own board was cleared at its bell");
  });

  test("the last class's drawing is not one Undo away: Clear, the bell, then the toolbar's Undo brings nothing back", async ({ page, dh }) => {
    await penOut(page, dh);
    await quick(page);
    await stroke(page, 700, 500, 900, 520);
    await page.click("#inkClear");
    ok((await page.evaluate(() => window.Deckhand.ink.undoDepth())) > 0, "set-up: Clear keeps its Undo");
    await later(page, 35);
    await tick(page);
    ok((await page.evaluate(() => window.Deckhand.ink.undoDepth())) === 0, "the last class's history is still there");
    await page.click("#inkUndo");
    ok((await st(page)).n === 0 && (await st(page)).armed, "Undo brought the last class's drawing back");
  });

  test("Undo after more was drawn keeps both: the drawing comes back under what was written since", async ({ page, dh }) => {
    await penOut(page, dh);
    await quick(page);
    await stroke(page, 700, 500, 900, 520);
    await stroke(page, 700, 600, 900, 620);
    await later(page, 35);
    await page.waitForTimeout(250); await tick(page);
    ok((await st(page)).n === 0, "not cleared");
    await page.click("#inkBtn");                                                // the new class: the pen out again, a line
    await stroke(page, 1000, 300, 1200, 320);
    await page.click("#undoToast button");
    let s = await st(page);
    ok(s.n === 3 && s.armed && !s.folded, "Undo dropped something: " + JSON.stringify(s));
    const xs = await page.evaluate(() => window.Deckhand.ink.items().map(it => it.pts[0].x));
    ok(xs[0] === 700 && xs[1] === 700 && xs[2] === 1000, "the order: " + xs);
    await page.click("#inkUndo");                                               // one step back: the drawing as it was cleared
    ok((await st(page)).n === 2, "the toolbar's Undo after the merge");
    /* the same for Done's own Undo */
    await page.click("#inkDone");
    await page.click("#inkBtn");
    await stroke(page, 1000, 700, 1200, 720);
    await page.click("#undoToast button");
    s = await st(page);
    ok(s.n === 3 && s.armed, "Done's Undo dropped what was drawn since: " + JSON.stringify(s));
  });

  test("the pen's button, folded, never floats over Settings or the day editor; tapping it is the pen in use (the bell waits)", async ({ page, dh }) => {
    await penOut(page, dh);
    await page.evaluate(() => { window.Deckhand.ink.T.rest = 1500; });
    await stroke(page, 700, 500, 900, 520);
    await page.click("#inkFold");
    const vis = () => page.evaluate(() => getComputedStyle(document.getElementById("inkBlob")).visibility);
    ok((await vis()) === "visible", "the folded button");
    for (const id of ["settingsWrap", "dayEditorWrap"]){
      await page.evaluate(i => { document.getElementById(i).hidden = false; }, id);
      ok((await vis()) === "hidden", "the button floats over " + id);
      await page.evaluate(i => { document.getElementById(i).hidden = true; }, id);
    }
    await page.evaluate(() => { const T = window.Deckhand.ink.T; T.rest = 600; T.steady = 0; });
    await page.waitForTimeout(800);                                             // rested…
    await page.evaluate(() => {                                                 // …the bell, and at once the tools are asked for
      window.Deckhand.shiftClock(35 * 60000);
      document.getElementById("inkBlob").click();
      window.Deckhand.ink.classTick();
    });
    const s = await st(page);
    ok(s.n === 1 && s.armed && !s.folded, "the bell took the board from under the tap: " + JSON.stringify(s));
  });

  test("staged slides at the bell: the drawing goes, the pen folds to its button and the slides have the keys again", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await stageDeck(page, dh);
    await quick(page);
    await page.click("#inkBlob");
    await stroke(page, 800, 400, 1000, 430);
    await later(page, 35);
    await page.waitForTimeout(250); await tick(page);
    const s = await st(page);
    ok(s.n === 0 && !s.armed, "staged: " + JSON.stringify(s));
    ok((await box(page, "#inkBlob")).shown, "the pen's button is not back");
    await expect(page.locator("#undoToast")).toContainText("New class");
    await expect.poll(() => page.evaluate(() => !!(document.activeElement && document.activeElement.classList.contains("embFrame")))).toBe(true);
    await page.keyboard.press("PageDown");                                      // the clicker turns the slide, first press
    const fr = page.frameLocator(".w-embed .embFrame");
    await expect(fr.locator("#n")).toHaveText("Slide 2");
  });
});
