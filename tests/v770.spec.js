/* v7.70 — eight things from Croix (Dec 11 2026):
 *
 *   "Can you turn off the pop up slides after bell by default."
 *     The settle-in hands the room to the slides only when he turns it on (⋮ → Slides after the bell, or Settings →
 *     Bells → When it ends, bring up the slides). Off, the count ends on the board without a word; a deck that was up
 *     when the bell rang goes to its chip, and one tap on the chip puts it back on the stage, from its first slide.
 *
 *   "Also the pen is kindve a mess. At some point it switched to the bottom of the screen."
 *     The ⇄ beside Hide tools is gone; the pen's side is Settings → General → Drawing → Pen tools (cfg.ui.penSide).
 *     The old ui.inkSide is no longer read, so his pen is back on the left.
 *
 *   "I also got annoyed reopening to hide it every single slide I want to draw on."
 *     Hide tools is remembered. The pen comes out folded; its button brings the tools up for a pick, and they fold
 *     again once he writes (a stroke under way, 12 px — never a stray touch). Done sits by the pen's button meanwhile.
 *
 *   "Also I had two different pens in the canvas page on, one on the side and one on the bottom. Fix that."
 *     With a Sketch Pad on the stage the pen over the slides is not offered; the pad's own tools are the pen.
 *
 *   "Oh also if I minimize the slides, I don't want to have to start from the beginning again."
 *     A minimized deck stays loaded where it was, and comes back on that slide in the same class.
 *
 *   "Can I pick a favorite pen and save it?"
 *     ★ on the toolbar: "this is my pen". The pen in hand is saved (cfg.ui.pen) and comes out every time; lit, a tap
 *     forgets it.
 *
 *   "Also, can you make the pen icon movable so if I want to move it to the bottom, I just drag the icon to the bottom."
 *     The pen's button is dragged to its other home: the bottom strip → the bottom right, the left strip → the left
 *     edge. Two rings show where it can land; anywhere else, nothing changes.
 *
 *   "Also can I get a pointer button like I think Samsung notes has. I can write on the screen with the pointer and it'll
 *    glow with like rainbow effect for a few seconds then fade away."
 *     The Pointer: a glowing rainbow line on its own layer — never ink — that fades by itself. */
const { test, expect, ok, stageBtn, offered } = require("./helpers");
const fs = require("fs");
const path = require("path");

const st = page => page.evaluate(() => ({
  n: window.Deckhand.ink.count(), armed: window.Deckhand.ink.isArmed(), folded: window.Deckhand.ink.isFolded(),
  cls: document.body.className, tools: window.Deckhand.config.ui.penTools
}));
const box = (page, sel) => page.evaluate(s => {
  const e = document.querySelector(s); if (!e) return { shown: false };
  const r = e.getBoundingClientRect(), c = getComputedStyle(e);
  return { x: r.left, y: r.top, w: r.width, h: r.height, shown: c.display !== "none" && c.visibility !== "hidden" && !e.hidden && r.width > 0 };
}, sel);
async function stroke(page, x0, y0, x1, y1){
  await page.mouse.move(x0, y0); await page.mouse.down();
  await page.mouse.move((x0 + x1) / 2, y0 - 30, { steps: 4 });
  await page.mouse.move(x1, y1, { steps: 4 });
  await page.mouse.up();
}
const later = (page, min) => page.evaluate(m => window.Deckhand.shiftClock(m * 60000), min);
/* a deck that shows its slide number, turns on PageDown / ArrowRight, and counts its loads (its own key) */
const DECK = '<!DOCTYPE html><title>Deck</title><body style="margin:0;background:#fff"><h1 id="n" style="font:700 80px sans-serif;margin:40px">Slide 1</h1>' +
  '<script>var n=1;try{localStorage.setItem("v770.deckLoads",String(+(localStorage.getItem("v770.deckLoads")||0)+1));}catch(e){}' +
  'addEventListener("keydown",function(e){if(e.key==="PageDown"||e.key==="ArrowRight"){n++;document.getElementById("n").textContent="Slide "+n;}});</script>';
const loads = page => page.evaluate(() => +(localStorage.getItem("v770.deckLoads") || 0));
const slide = page => page.frameLocator(".w-embed .embFrame").locator("#n");
async function addDeck(page, dh){
  const deck = path.join(dh.fixtureDir, "tmp_v770_deck.html");
  fs.writeFileSync(deck, DECK);
  await dh.addW("addEmbedBtn"); await page.keyboard.press("Escape");
  await page.evaluate(u => {
    const w = window.Deckhand.config.scenes[0].widgets; w[w.length - 1].url = u; document.querySelector(".w-embed .embFrame").src = u;
  }, "file://" + deck);
  await expect(slide(page)).toHaveText("Slide 1");
}
async function stageDeck(page, dh){
  await addDeck(page, dh);
  await page.evaluate(() => document.querySelector(".w-embed .wFocus").click());
  await expect(page.locator("#focusBar")).toBeVisible();
  await expect.poll(() => page.evaluate(() => !!(document.activeElement && document.activeElement.classList.contains("embFrame"))), { timeout: 15000 }).toBe(true);   // the deck has the keys (after the stage's blob tips)
}
async function turn(page, n){
  for (let i = 0; i < n; i++){
    await page.keyboard.press("PageDown");
  }
}
const label = page => page.evaluate(() => document.getElementById("slidesBtn").textContent.replace(/\s+/g, " ").trim());
const staged = page => page.evaluate(() => ({ focus: document.body.classList.contains("focusMode"), deck: !!document.querySelector(".w-embed.wFull"),
  min: !!window.Deckhand.config.scenes[0].widgets.find(w => w.type === "embed").min }));
/* the bell at 10:16 on Teal Tuesday Sep 8 (2nd period), its count shortened */
async function bell(page){
  await page.evaluate(() => { window.Deckhand.config.bell.settle.seconds = 5; window.Deckhand.settle._doneMs(300); });
  await expect(page.locator("#clockWidget.stLive")).toHaveCount(1, { timeout: 30000 });
  await expect(page.locator("#clockWidget.stLive")).toHaveCount(0, { timeout: 15000 });
  await page.waitForTimeout(400);
}

test.describe("v7.70 slides after the bell: off unless he turns it on", () => {
  test("a fresh board: ⋮ says off; a Slides card on the board — the count ends on the clock, nothing staged, no toast", async ({ page, dh }) => {
    test.setTimeout(90000);
    await dh.openAt("#t=2026-09-08T10:15:40");
    await dh.launch();
    ok((await page.evaluate(() => window.Deckhand.config.ui.slidesBell)) === false, "the hand-off is on by default");
    await page.click("#moreBtn");
    ok((await label(page)) === "Slides after the bell off", "⋮: " + await label(page));
    await expect(page.locator("#slidesBtn")).toHaveAttribute("aria-pressed", "false");
    await page.click("#moreBtn");
    await addDeck(page, dh);
    await bell(page);
    const s = await staged(page);
    ok(!s.focus && !s.deck && !s.min, "the slides came up (or were put away): " + JSON.stringify(s));
    await expect(page.locator("#undoToast")).toBeHidden();
    await expect(page.locator("#clockWidget")).toBeVisible();
  });

  test("slides UP at the bell: the count ends on the board, the deck goes to its chip with no toast; ONE tap on the chip stages it, from the first slide", async ({ page, dh }) => {
    test.setTimeout(90000);
    await dh.openAt("#t=2026-09-08T10:15:40");
    await dh.launch();
    await stageDeck(page, dh);
    await turn(page, 2);
    await expect(slide(page)).toHaveText("Slide 3");
    const before = await loads(page);
    await bell(page);
    let s = await staged(page);
    ok(!s.focus && s.min, "at the end of the count: " + JSON.stringify(s));
    await expect(page.locator("#undoToast")).toBeHidden();
    await page.click("#shelf .minChip");
    s = await staged(page);
    ok(s.focus && s.deck && !s.min, "one tap did not stage the slides: " + JSON.stringify(s));
    await expect(slide(page)).toHaveText("Slide 1");                            // the last class's place is not kept
    ok((await loads(page)) === before + 1, "not loaded fresh: " + (await loads(page)) + " vs " + before);
  });

  test("⋮ → on: the hand-off stages the slides as before; kept across a reload and the next day; ⋮ again → off", async ({ page, dh }) => {
    test.setTimeout(90000);
    await dh.openAt("#t=2026-09-08T10:15:40");
    await dh.launch();
    await addDeck(page, dh);
    await page.click("#moreBtn");
    await page.click("#slidesBtn");
    ok((await page.evaluate(() => window.Deckhand.config.ui.slidesBell)) === true, "⋮ did not turn it on");
    await page.click("#moreBtn");
    ok((await label(page)) === "Slides after the bell on", "on: " + await label(page));
    await expect(page.locator("#slidesBtn")).toHaveAttribute("aria-pressed", "true");
    await page.click("#moreBtn");
    await bell(page);
    const s = await staged(page);
    ok(s.focus && s.deck, "the hand-off did not stage the slides: " + JSON.stringify(s));
    await expect(page.locator("#undoToast")).toBeHidden();
    await page.evaluate(() => window.Deckhand.flush());
    await dh.reopen("#t=2026-09-08T10:40");
    ok((await page.evaluate(() => window.Deckhand.config.ui.slidesBell)) === true, "not kept across a reload");
    await dh.reopen("#t=2026-09-09T10:40");
    await page.click("#moreBtn");
    ok((await label(page)) === "Slides after the bell on", "the next day: " + await label(page));
    await page.click("#slidesBtn");
    ok((await page.evaluate(() => window.Deckhand.config.ui.slidesBell)) === false, "⋮ did not turn it off");
    await page.click("#moreBtn");
    ok((await label(page)) === "Slides after the bell off", "off: " + await label(page));
  });

  test("Minimize from the stage offers Keep off today only while the slides come up at the bell; off for today reads 'off today'", async ({ page, dh }) => {
    await dh.openAt("#t=2026-09-08T10:30");
    await dh.launch();
    await stageDeck(page, dh);
    await stageBtn(page, "minStageBtn");                                        // off (the default): nothing offered
    await page.waitForTimeout(200);
    await expect(page.locator("#undoToast")).toBeHidden();
    await dh.slidesAfterBell(true);
    await page.click("#shelf .minChip");
    await page.evaluate(() => { if (!document.body.classList.contains("focusMode")) document.querySelector(".w-embed .wFocus").click(); });
    await expect(page.locator(".w-embed.wFull")).toHaveCount(1);
    await stageBtn(page, "minStageBtn");
    await expect(page.locator("#undoToast button")).toHaveText("Keep off today");
    await page.click("#undoToast button");
    await expect(page.locator("#undoToast")).toContainText("Slides are off for today");
    ok((await page.evaluate(() => [window.Deckhand.config.ui.slidesBell, window.Deckhand.config.ui.slidesOff].join())) === "true,2026-09-08", "Keep off today");
    await page.click("#moreBtn");
    ok((await label(page)) === "Slides after the bell off today", "⋮: " + await label(page));
    await expect(page.locator("#slidesBtn")).toHaveAttribute("aria-pressed", "false");
    await page.click("#slidesBtn");                                             // a tap from "off today" turns them on (the day cleared)
    ok((await page.evaluate(() => [window.Deckhand.config.ui.slidesBell, window.Deckhand.config.ui.slidesOff].join())) === "true,", "on again");
  });

  test("the stage's ⋯ offers After the bell only while the hand-off is on (off, there is no deck to choose)", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await stageDeck(page, dh);
    ok(!(await offered(page, "bellStageBtn")), "After the bell offered with the hand-off off");
    await dh.slidesAfterBell(true);
    await page.click("#stageMoreBtn");                                         // (the menu paints as it opens)
    await expect(page.locator("#bellStageBtn")).toBeVisible();
    await page.keyboard.press("Escape");
  });

  test("sanitize: slidesBell is a boolean, off by default, and a 7.69 board (slidesOff, no slidesBell) is off", async ({ page, dh }) => {
    await dh.openAt("");
    const r = await page.evaluate(() => {
      const s = window.Deckhand.sanitize;
      return [s({}).ui.slidesBell, s({ ui: { slidesBell: true } }).ui.slidesBell, s({ ui: { slidesBell: "yes" } }).ui.slidesBell,
              s({ ui: { slidesOff: "2026-12-08" } }).ui.slidesBell];
    });
    ok(JSON.stringify(r) === "[false,true,false,false]", "sanitize: " + JSON.stringify(r));
    /* a board saved by 7.69 comes up with the hand-off off */
    await page.evaluate(() => { const u = window.Deckhand.config.ui; delete u.slidesBell; u.slidesOff = "2026-09-25"; window.Deckhand.flush(); });
    ok(!("slidesBell" in (await dh.stored()).cfg.ui), "set-up: the stored board still has slidesBell");
    await dh.reopen("");
    ok((await page.evaluate(() => window.Deckhand.config.ui.slidesBell)) === false, "a 7.69 board came up with the slides on");
  });

  test("Settings → Bells: 'When it ends, bring up the slides' shows the switch and Apply changes it (⋮ follows)", async ({ page, dh }) => {
    await dh.openAt("#t=2026-09-08T10:30");
    await dh.launch();
    await page.click("#setBtn");
    await dh.tab("bells");
    await expect(page.locator("#sStSlides")).not.toBeChecked();
    await expect(page.locator("label.fCheck", { has: page.locator("#sStSlides") })).toContainText("When it ends, bring up the slides");
    await expect(page.locator("label.fCheck", { has: page.locator("#sStCard") })).toHaveText("A message at zero");
    await page.check("#sStSlides");
    await page.click("#applyBtn");
    ok((await page.evaluate(() => window.Deckhand.config.ui.slidesBell)) === true, "Apply did not turn it on");
    await page.click("#closeBtn");
    await page.click("#moreBtn");
    ok((await label(page)) === "Slides after the bell on", "⋮: " + await label(page));
    await page.click("#moreBtn");
    await page.click("#setBtn");
    await dh.tab("bells");
    await expect(page.locator("#sStSlides")).toBeChecked();
    await page.uncheck("#sStSlides");
    await page.click("#applyBtn");
    ok((await page.evaluate(() => window.Deckhand.config.ui.slidesBell)) === false, "Apply did not turn it off");
  });
});

test.describe("v7.70 the pen's side is a setting", () => {
  test("no ⇄ on the toolbar; the old inkSide is not read; a 7.69 board moved to the right opens with the pen on the left", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    ok((await page.locator("#inkSide").count()) === 0, "#inkSide is still in the page");
    const r = await page.evaluate(() => { const u = window.Deckhand.sanitize({ ui: { inkSide: "right" } }).ui; return { side: u.penSide, has: "inkSide" in u, right: window.Deckhand.sanitize({ ui: { penSide: "right" } }).ui.penSide }; });
    ok(r.side === "left" && !r.has && r.right === "right", "sanitize: " + JSON.stringify(r));
    await page.evaluate(() => { const u = window.Deckhand.config.ui; delete u.penSide; delete u.penTools; u.inkSide = "right"; window.Deckhand.flush(); });
    ok((await dh.stored()).cfg.ui.inkSide === "right", "set-up: the stored board is not a 7.69 one moved right");
    await dh.reopen("#t=2026-12-09T13:40");
    ok(await page.evaluate(() => document.body.classList.contains("inkLeft")), "the pen is not on the left");
  });

  test("Settings → General → Pen tools → Along the bottom right: the toolbar moves at once, and is kept", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await page.click("#setBtn");
    await dh.tab("general");
    await expect(page.locator("#sPenSide")).toHaveValue("left");
    await page.selectOption("#sPenSide", "right");
    await page.click("#applyBtn");
    await page.click("#closeBtn");
    ok(!(await page.evaluate(() => document.body.classList.contains("inkLeft"))), "still on the left");
    await page.click("#inkBtn");
    const g = await box(page, "#inkBar");
    ok(g.x + g.w > 1920 - 60 && g.y + g.h > 1080 - 60 && g.w > g.h, "not the bottom-right band: " + JSON.stringify(g));
    await page.click("#inkDone");
    await page.evaluate(() => window.Deckhand.flush());
    await dh.reopen("#t=2026-12-09T13:40");
    const kept = await page.evaluate(() => ({ side: window.Deckhand.config.ui.penSide, left: document.body.classList.contains("inkLeft"), src: window.Deckhand.configSource }));
    ok(kept.side === "right" && !kept.left, "not kept: " + JSON.stringify(kept));
  });

  for (const [w, h] of [[1920, 1080], [1600, 960], [1536, 864], [1366, 768]]){
    test("without ⇄ the toolbar fits a " + w + "×" + h + " screen on either side, Hide tools a full 44 px", async ({ page, dh }) => {
      await page.setViewportSize({ width: w, height: h });
      await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
      await page.click("#inkBtn");
      for (const sd of ["left", "right"]){
        await dh.penSide(sd);
        const m = await page.evaluate(() => {
          const e = document.getElementById("inkBar"), r = e.getBoundingClientRect(), f = document.getElementById("inkFold").getBoundingClientRect();
          return { top: r.top, bottom: r.bottom, left: r.left, right: r.right, sh: e.scrollHeight, ch: e.clientHeight, sw: e.scrollWidth, cw: e.clientWidth,
                   fw: f.width, fh: f.height, foldIn: f.top >= r.top && f.bottom <= r.bottom && f.left >= r.left && f.right <= r.right, vh: innerHeight, vw: innerWidth };
        });
        ok(m.sh <= m.ch && m.sw <= m.cw, sd + ": the toolbar scrolls: " + JSON.stringify(m));
        ok(m.top >= 0 && m.bottom <= m.vh && m.left >= 0 && m.right <= m.vw, sd + ": off the screen: " + JSON.stringify(m));
        ok(m.foldIn && m.fh >= 44 && m.fw >= 44, sd + ": Hide tools: " + JSON.stringify(m));
      }
    });
  }
});

test.describe("v7.70 Hide tools sticks", () => {
  test("Hide tools → Done → the pen comes out folded (lit button), remembered across a reload", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await page.click("#inkBtn");
    await expect(page.locator("#inkFold")).toHaveText("Hide tools");
    await page.click("#inkFold");
    ok((await st(page)).tools === "hidden", "not kept as hidden");
    await page.click("#inkDoneBlob");
    ok(!(await st(page)).armed, "Done by the button");
    await page.click("#inkBtn");
    let s = await st(page);
    ok(s.armed && s.folded, "the pen came out with its tools: " + JSON.stringify(s));
    await expect(page.locator("#inkBar")).toBeHidden();
    await expect(page.locator("#inkBlob")).toBeVisible();
    await expect(page.locator("#inkBlob")).toHaveAttribute("aria-pressed", "true");
    await page.click("#inkDoneBlob");
    await page.evaluate(() => window.Deckhand.flush());
    await dh.reopen("#t=2026-12-09T13:40");
    await page.click("#inkBtn");
    s = await st(page);
    ok(s.armed && s.folded && s.tools === "hidden", "after a reload: " + JSON.stringify(s));
  });

  test("folded: the pen's button brings the tools up for a pick (still Hide tools); a stroke folds them and is in the color picked; a dot does not", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await page.evaluate(() => { window.Deckhand.config.ui.penTools = "hidden"; });
    await page.click("#inkBtn");
    await page.click("#inkBlob");
    let s = await st(page);
    ok(s.armed && !s.folded && s.tools === "hidden", "the peek: " + JSON.stringify(s));
    /* v7.70 review: in a peek the button in Hide tools' place still says Hide tools (it used to say Keep tools up, and a
       tap meant to put the tools away kept them up for good) */
    await expect(page.locator("#inkFold")).toHaveText("Hide tools");
    await expect(page.locator("#inkFold")).toHaveAttribute("aria-label", "Hide the pen tools. The drawing stays and the pen keeps writing");
    await page.click('#inkBar [data-color="#D7263D"]');
    await page.mouse.click(1000, 300);                                         // a tap (a dot) leaves the tools up
    s = await st(page);
    ok(s.n === 1 && !s.folded, "a tap folded the tools: " + JSON.stringify(s));
    await stroke(page, 700, 500, 900, 520);
    s = await st(page);
    ok(s.n === 2 && s.folded, "a stroke did not fold the tools: " + JSON.stringify(s));
    ok((await page.evaluate(() => window.Deckhand.ink.items()[1].color)) === "#D7263D", "the stroke is not red");
    /* v7.70 review: Hide tools in a peek just folds them — the setting is untouched, and no toast */
    await page.click("#inkBlob");
    await expect(page.locator("#inkFold")).toHaveText("Hide tools");
    await page.click("#inkFold");
    s = await st(page);
    ok(s.armed && s.folded && s.tools === "hidden", "Hide tools in a peek: " + JSON.stringify(s));
    await expect(page.locator("#inkBar")).toBeHidden();
    await expect(page.locator("#undoToast")).toBeHidden();
    await page.click("#inkDoneBlob");
    await page.click("#inkBtn");
    s = await st(page);
    ok(s.armed && s.folded && s.tools === "hidden", "the next pen-out: " + JSON.stringify(s));
  });

  test("the first Hide tools says it sticks, in a toast whose Undo keeps the toolbar up and brings it back", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await page.click("#inkBtn");
    await stroke(page, 700, 500, 900, 520);
    await page.click("#inkFold");
    let s = await st(page);
    ok(s.folded && s.tools === "hidden", "Hide tools: " + JSON.stringify(s));
    await expect(page.locator("#undoToast")).toContainText("The pen's tools stay hidden from now on");
    await page.click("#undoToast button");
    s = await st(page);
    ok(s.armed && !s.folded && s.tools === "up" && s.n === 1, "Undo: " + JSON.stringify(s));
    await expect(page.locator("#inkBar")).toBeVisible();
    await stroke(page, 700, 600, 900, 620);
    ok(!(await st(page)).folded, "the tools folded after the Undo");
    await page.click("#inkDone");
    await page.click("#inkBtn");
    s = await st(page);
    ok(s.armed && !s.folded, "the next pen-out: " + JSON.stringify(s));
    /* Hide tools again, no Undo: it sticks */
    await page.click("#inkFold");
    await page.click("#inkDoneBlob");
    await page.click("#inkBtn");
    s = await st(page);
    ok(s.armed && s.folded && s.tools === "hidden", "kept hidden: " + JSON.stringify(s));
  });

  test("a lasso selection survives the tools folding by themselves, and is dragged", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await page.click("#inkBtn");
    await stroke(page, 700, 500, 900, 520);
    await page.click('#inkBar [data-tool="lasso"]');
    await page.mouse.move(650, 430); await page.mouse.down();
    for (const [x, y] of [[950, 430], [950, 580], [650, 580], [650, 434]]) await page.mouse.move(x, y, { steps: 6 });
    await page.mouse.up();
    const sel0 = await page.evaluate(() => window.Deckhand.ink.select());
    ok(sel0 !== null, "the lasso picked nothing");
    await page.evaluate(() => { window.Deckhand.config.ui.penTools = "hidden"; });   // (kept hidden, the tools up: a peek)
    await expect(page.locator("#inkFold")).toHaveText("Hide tools");
    const cx = sel0.x + sel0.w / 2, cy = sel0.y + sel0.h / 2;
    await page.mouse.move(cx, cy); await page.mouse.down();
    await page.mouse.move(cx + 40, cy + 30, { steps: 6 });
    await page.mouse.move(cx + 100, cy + 60, { steps: 6 });
    await page.mouse.up();
    const s = await st(page), sel1 = await page.evaluate(() => window.Deckhand.ink.select());
    ok(s.folded, "the drag did not fold the tools: " + JSON.stringify(s));
    ok(sel1 !== null && Math.abs(sel1.x - (sel0.x + 100)) < 2 && Math.abs(sel1.y - (sel0.y + 60)) < 2, "the selection: " + JSON.stringify([sel0, sel1]));
    ok(Math.abs((await page.evaluate(() => window.Deckhand.ink.items()[0].pts[0].x)) - 800) < 2, "the drawing did not move");
  });

  test("Done by the pen's button: only while folded; under the button on the left, beside it on the right; on staged slides one click clears (Undo), puts the pen away and the next PageDown turns the slide", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await stageDeck(page, dh);
    ok(!(await box(page, "#inkDoneBlob")).shown, "Done shows with the pen away");
    await page.click("#inkBlob");
    ok(!(await box(page, "#inkDoneBlob")).shown, "Done shows with the tools up");
    await stroke(page, 800, 400, 1000, 430);
    await page.click("#inkFold");
    const pen = await box(page, "#inkBlob"), done = await box(page, "#inkDoneBlob");
    const step = await page.evaluate(() => parseFloat(document.body.style.getPropertyValue("--rZoom")) - parseFloat(document.body.style.getPropertyValue("--rInk")));
    ok(done.shown && done.x === 12 && done.h >= 44 && Math.abs(done.y - (pen.y + step)) < 1, "Done on the left: " + JSON.stringify([pen, done, step]));
    await page.click("#inkDoneBlob");
    let s = await st(page);
    ok(s.n === 0 && !s.armed && !s.folded, "Done: " + JSON.stringify(s));
    await expect(page.locator("#undoToast")).toContainText("Drawing cleared");
    ok(!(await box(page, "#inkDoneBlob")).shown, "Done stayed up");
    await expect.poll(() => page.evaluate(() => !!(document.activeElement && document.activeElement.classList.contains("embFrame")))).toBe(true);
    await page.keyboard.press("PageDown");
    await expect(slide(page)).toHaveText("Slide 2");
    /* on the right: beside the pen's button, in the row */
    await dh.penSide("right");
    await page.click("#inkBlob");
    const p2 = await box(page, "#inkBlob"), d2 = await box(page, "#inkDoneBlob");
    ok(d2.shown && d2.h >= 44 && Math.abs(d2.y + d2.h - (p2.y + p2.h)) < 1 && d2.x + d2.w <= p2.x - 8 && d2.x + d2.w >= p2.x - 20, "Done on the right: " + JSON.stringify([p2, d2]));
  });

  test("@touch a finger: the pen comes out folded, the button brings the tools up, a line folds them, Done by the button clears and puts the pen away", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await page.tap("#inkBtn");
    await page.tap("#inkFold");
    await page.tap("#inkDoneBlob");
    await page.tap("#inkBtn");
    let s = await st(page);
    ok(s.armed && s.folded, "tap on Draw: " + JSON.stringify(s));
    await page.tap("#inkBlob");
    ok(!(await st(page)).folded, "tap on the pen's button");
    await page.tap('#inkBar [data-color="#2F6FE4"]');
    await stroke(page, 700, 500, 900, 520);
    s = await st(page);
    ok(s.n === 1 && s.folded, "a line: " + JSON.stringify(s));
    await page.tap("#inkDoneBlob");
    s = await st(page);
    ok(s.n === 0 && !s.armed, "tap on Done: " + JSON.stringify(s));
    await expect(page.locator("#undoToast")).toContainText("Drawing cleared");
  });

  test("the bell's New class Undo brings the pen back folded", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await page.evaluate(() => { const T = window.Deckhand.ink.T; T.rest = 150; T.steady = 0; T.undo = 4000; });
    await page.click("#inkBtn");
    await stroke(page, 700, 500, 900, 520);
    await page.click("#inkFold");
    await later(page, 35);
    await page.waitForTimeout(250);
    await page.evaluate(() => window.Deckhand.ink.classTick());
    await expect(page.locator("#undoToast")).toContainText("New class");
    await page.click("#undoToast button");
    const s = await st(page);
    ok(s.n === 1 && s.armed && s.folded, "Undo: " + JSON.stringify(s));
  });

  test("Settings → General → Drawing: 'Keep the pen tools hidden while I write' shows the switch and Apply changes it", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await page.click("#setBtn");
    await dh.tab("general");
    await expect(page.locator("#sPenHide")).not.toBeChecked();
    await page.check("#sPenHide");
    await page.click("#applyBtn");
    await page.click("#closeBtn");
    ok((await st(page)).tools === "hidden", "Apply");
    await page.click("#inkBtn");
    ok((await st(page)).folded, "the pen came out with its tools");
    await page.click("#inkBlob");
    await expect(page.locator("#inkFold")).toHaveText("Hide tools");             // (v7.70 review: a peek, and still Hide tools)
    await page.click("#inkFold");
    ok((await st(page)).tools === "hidden", "Hide tools in a peek changed the setting");
    await page.click("#inkDoneBlob");
    /* v7.70 review: the box is the way to turn it off */
    await page.click("#setBtn");
    await dh.tab("general");
    await expect(page.locator("#sPenHide")).toBeChecked();
    await page.uncheck("#sPenHide");
    await page.click("#applyBtn");
    await page.click("#closeBtn");
    ok((await st(page)).tools === "up", "unchecked");
    await page.click("#inkBtn");
    const s = await st(page);
    ok(s.armed && !s.folded, "the pen came out folded with the box unchecked: " + JSON.stringify(s));
    await expect(page.locator("#inkBar")).toBeVisible();
  });
});

test.describe("v7.70 one pen on the Sketch Pad", () => {
  test("a staged Sketch Pad: no pen button; D and Draw do not bring the pen out, the pad's own tools light up; a staged deck still has the pen", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await dh.addW("addDrawBtn");
    await page.evaluate(() => document.querySelector(".w-draw .wFocus").click());
    await expect(page.locator(".w-draw.wFull")).toHaveCount(1);
    ok(!(await box(page, "#inkBlob")).shown, "the pen's button is beside the pad");
    await page.keyboard.press("d");
    ok(!(await st(page)).armed, "D brought the pen out");
    await expect(page.locator(".w-draw .dwTools.dwNudge")).toHaveCount(1);
    await page.evaluate(() => window.Deckhand.ink.toggle());
    ok(!(await st(page)).armed, "Ink.toggle brought the pen out");
    await page.evaluate(() => document.getElementById("inkBtn").click());
    ok(!(await st(page)).armed, "Draw brought the pen out");
    await expect(page.locator(".w-draw .dwTools.dwNudge")).toHaveCount(0, { timeout: 3000 });
    /* a deck on the stage: the pen is there */
    await page.evaluate(() => window.Deckhand.canvas.unfocus());
    await stageDeck(page, dh);
    ok((await box(page, "#inkBlob")).shown, "no pen over the slides");
    await page.click("#inkBlob");                                              // (the deck has the keys: D would be the deck's)
    ok((await st(page)).armed, "the pen over the slides");
  });

  test("the pen out on the board with a drawing, then the Sketch Pad takes the stage: the pen is put away, with Drawing cleared and NO Undo (it would strand the ink over the pad)", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await dh.addW("addDrawBtn");
    await page.click("#inkBtn");
    await stroke(page, 700, 500, 900, 520);
    await page.evaluate(() => window.Deckhand.canvas.stage(document.querySelector(".w-draw")));
    const s = await st(page);
    ok(!s.armed && s.n === 0, "the pen over the pad: " + JSON.stringify(s));
    await expect(page.locator("#undoToast")).toContainText("Drawing cleared");
    await expect(page.locator("#undoToast button")).toBeHidden();               // v7.70 review: no Undo to bring the ink back over the pad
    /* the other ways out keep their Undo: the toolbar's Done, Done by the pen's button */
    await page.evaluate(() => window.Deckhand.canvas.unfocus());
    await page.click("#inkBtn");
    await stroke(page, 700, 500, 900, 520);
    await page.click("#inkDone");
    await expect(page.locator("#undoToast button")).toBeVisible();
    await page.click("#undoToast button");
    ok((await st(page)).n === 1, "the toolbar's Done: Undo did not bring the drawing back");
    await page.evaluate(() => { window.Deckhand.config.ui.penTools = "hidden"; });
    await page.click("#inkBtn");
    await page.click("#inkDoneBlob");
    await expect(page.locator("#undoToast")).toContainText("Drawing cleared");
    await expect(page.locator("#undoToast button")).toBeVisible();              // (a wired button's click is not noUndo)
  });
});

test.describe("v7.70 minimized slides keep their place", () => {
  test("Minimize on slide 3, back from the chip in the same class: still slide 3, not loaded again; in the next class: slide 1", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await stageDeck(page, dh);
    await turn(page, 2);
    await expect(slide(page)).toHaveText("Slide 3");
    const n0 = await loads(page);
    await stageBtn(page, "minStageBtn");
    ok((await staged(page)).min, "not minimized");
    ok(!!(await page.evaluate(() => document.querySelector(".w-embed .embFrame").getAttribute("src"))), "the deck unloaded");
    await page.waitForTimeout(300);
    await page.click("#shelf .minChip");
    await page.evaluate(() => { if (!document.body.classList.contains("focusMode")) document.querySelector(".w-embed .wFocus").click(); });
    await expect(page.locator(".w-embed.wFull")).toHaveCount(1);
    await expect(slide(page)).toHaveText("Slide 3");
    ok((await loads(page)) === n0, "the deck loaded again: " + (await loads(page)) + " vs " + n0);
    /* minimized, and the next class comes in */
    await stageBtn(page, "minStageBtn");
    await later(page, 35);                                                     // 2:15 — passing, 6th arriving
    await page.click("#shelf .minChip");
    await page.evaluate(() => { if (!document.body.classList.contains("focusMode")) document.querySelector(".w-embed .wFocus").click(); });
    await expect(slide(page)).toHaveText("Slide 1");
    ok((await loads(page)) === n0 + 1, "not loaded fresh for the next class");
  });

  test("a YouTube address in a Slides card still unloads on minimize; Home still unloads a deck", async ({ page, dh }) => {
    dh.ignoreErrors(/youtube|ERR_|net::/i);
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await addDeck(page, dh);
    await page.evaluate(() => document.querySelector(".w-embed .embFrame").setAttribute("src", "https://www.youtube-nocookie.com/embed/dAgfnK528RA"));
    await page.evaluate(() => window.Deckhand.canvas.minimize(document.querySelector(".w-embed")));
    ok((await page.evaluate(() => document.querySelector(".w-embed .embFrame").getAttribute("src"))) === null, "a minimized video kept its address");
    await page.evaluate(() => window.Deckhand.canvas.restore(document.querySelector(".w-embed")));
    await expect(slide(page)).toHaveText("Slide 1");
    await dh.home();
    ok((await page.evaluate(() => document.querySelector(".w-embed .embFrame").getAttribute("src"))) === null, "Home kept the deck loaded");
  });
});

const pen = page => page.evaluate(() => ({ saved: window.Deckhand.config.ui.pen, tool: window.Deckhand.ink.tool(),
  lit: document.getElementById("inkFav").getAttribute("aria-pressed") === "true", label: document.getElementById("inkFav").getAttribute("aria-label") }));
const lastItem = page => page.evaluate(() => { const it = window.Deckhand.ink.items(); const x = it[it.length - 1]; return { color: x.color, size: x.size, mode: x.mode }; });

test.describe("v7.70 a saved pen", () => {
  test("★ saves the pen in hand (toast, lit); another pen in hand → not lit; the pen comes out as the saved pen every time, kept across a reload; ★ lit forgets it, Undo brings it back", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await page.click("#inkBtn");
    let p = await pen(page);
    ok(p.saved === null && !p.lit && p.label === "Save this pen as mine. It is the pen that comes out", "a fresh board: " + JSON.stringify(p));
    await page.click('#inkBar [data-tool="marker"]');
    await page.click('#inkBar [data-color="#2E9E5B"]');
    await page.click('#inkBar [data-size="18"]');
    await page.click("#inkFav");
    await expect(page.locator("#undoToast")).toContainText("Saved as your pen: it comes out like this from now on");
    p = await pen(page);
    ok(JSON.stringify(p.saved) === '{"color":"#2E9E5B","mode":"marker","size":18}' && p.lit && p.label === "This is your saved pen. Tap to forget it", "saved: " + JSON.stringify(p));
    await page.click('#inkBar [data-color="#D7263D"]');
    ok(!(await pen(page)).lit, "another color, still lit");
    await page.click('#inkBar [data-tool="pen"]');
    await page.click('#inkBar [data-size="3"]');
    await page.click("#inkDone");
    await page.click("#inkBtn");
    p = await pen(page);
    ok(p.tool === "marker" && p.lit, "the pen did not come out as the saved pen: " + JSON.stringify(p));
    await stroke(page, 700, 500, 900, 520);
    let it = await lastItem(page);
    ok(it.color === "#2E9E5B" && it.size === 18 && it.mode === "marker", "the stroke: " + JSON.stringify(it));
    await page.click("#inkDone");
    await page.evaluate(() => window.Deckhand.flush());
    await dh.reopen("#t=2026-12-09T13:40");
    await page.click("#inkBtn");
    p = await pen(page);
    ok(p.tool === "marker" && p.lit && p.saved && p.saved.color === "#2E9E5B", "after a reload: " + JSON.stringify(p));
    await page.click("#inkFav");                                                // lit: forget it
    await expect(page.locator("#undoToast")).toContainText("No saved pen");
    ok((await pen(page)).saved === null && !(await pen(page)).lit, "not forgotten");
    await page.click("#undoToast button");
    p = await pen(page);
    ok(p.saved && p.saved.color === "#2E9E5B" && p.lit, "Undo did not bring it back: " + JSON.stringify(p));
  });

  test("★ with the eraser in hand saves the last pen color as a pen; a highlighter saves as hi; sanitize rejects junk", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await page.click("#inkBtn");
    await page.click('#inkBar [data-color="#2F6FE4"]');
    await page.click('#inkBar [data-size="6"]');
    await page.click("#inkEraser");
    await page.click("#inkFav");
    ok(JSON.stringify((await pen(page)).saved) === '{"color":"#2F6FE4","mode":"pen","size":6}', "the eraser: " + JSON.stringify((await pen(page)).saved));
    await page.click('#inkBar [data-color="#FFE45C"]');
    await page.click("#inkFav");
    ok(JSON.stringify((await pen(page)).saved) === '{"color":"#FFE45C","mode":"hi","size":6}', "the highlighter: " + JSON.stringify((await pen(page)).saved));
    const r = await page.evaluate(() => {
      const s = p => window.Deckhand.sanitize({ ui: { pen: p } }).ui.pen;
      return [s(undefined), s({ color: "red" }), s({ color: "#FFE45C", mode: "pen", size: 10 }), s({ color: "#D7263D", mode: "hi", size: 10 }),
              s({ color: "#D7263D", mode: "pen", size: 7 }), s("#D7263D"), s({ color: "#D7263D", mode: "marker", size: 10, x: 1 })];
    });
    ok(JSON.stringify(r) === '[null,null,null,null,null,null,{"color":"#D7263D","mode":"marker","size":10}]', "sanitize: " + JSON.stringify(r));
  });

  test("tools kept hidden: the pen comes out folded AND as the saved pen, its button wearing the saved color", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await page.evaluate(() => { const u = window.Deckhand.config.ui; u.pen = { color: "#D7263D", mode: "pen", size: 10 }; u.penTools = "hidden"; });
    await page.click("#inkBtn");
    const s = await st(page), p = await pen(page);
    ok(s.armed && s.folded && p.tool === "pen" && p.lit, "out: " + JSON.stringify([s, p]));
    const dot = await page.evaluate(() => getComputedStyle(document.getElementById("inkBlob"), "::after").backgroundColor);
    ok(dot === "rgb(215, 38, 61)", "the dot: " + dot);
    await stroke(page, 700, 500, 900, 520);
    ok((await lastItem(page)).color === "#D7263D", "the stroke");
  });

  test("the bell's New class Undo brings back the pen he had, not the saved one", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await page.evaluate(() => { const T = window.Deckhand.ink.T; T.rest = 150; T.steady = 0; T.undo = 4000; window.Deckhand.config.ui.pen = { color: "#D7263D", mode: "pen", size: 10 }; });
    await page.click("#inkBtn");
    await page.click('#inkBar [data-color="#2E9E5B"]');
    await stroke(page, 700, 500, 900, 520);
    await later(page, 35);
    await page.waitForTimeout(250);
    await page.evaluate(() => window.Deckhand.ink.classTick());
    await page.click("#undoToast button");
    ok((await st(page)).armed, "not re-armed");
    await stroke(page, 700, 600, 900, 620);
    ok((await lastItem(page)).color === "#2E9E5B", "the Undo switched pens");
  });
});

/* drag the pen's button from its centre to (x, y), in steps, the mouse down throughout */
async function drag(page, x, y, opts){
  const b = await box(page, "#inkBlob");
  await page.mouse.move(b.x + b.w / 2, b.y + b.h / 2); await page.mouse.down();
  await page.mouse.move(b.x + b.w / 2 + 30, b.y + b.h / 2 + 30, { steps: 4 });
  await page.mouse.move(x, y, { steps: 10 });
  if (opts && opts.during) await opts.during();
  await page.mouse.up();
}
const inline = page => page.evaluate(() => { const s = document.getElementById("inkBlob").style; return [s.left, s.top, s.right, s.bottom].join(""); });

test.describe("v7.70 drag the pen's button to move the pen", () => {
  test("staged deck: drag from the left rail into the bottom strip → the pen at the bottom right, with a toast whose Undo puts it back; the landing spots only while dragging", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await stageDeck(page, dh);
    const idle = await box(page, "#inkBlob");
    ok(idle.x === 12, "not on the left: " + JSON.stringify(idle));
    ok(!(await box(page, "#inkSpotL")).shown && !(await box(page, "#inkSpotR")).shown, "landing spots before a drag");
    await drag(page, 900, 1040, { during: async () => {
      const L = await box(page, "#inkSpotL"), R = await box(page, "#inkSpotR");
      ok(L.shown && R.shown, "no landing spots during the drag");
      ok(Math.abs(L.y + L.h / 2 - (idle.y + idle.h / 2)) < 1 && Math.abs(L.x + L.w / 2 - (idle.x + idle.w / 2)) < 1, "the left spot is not on the pen's slot: " + JSON.stringify([L, idle]));
      ok(Math.round(R.x + R.w / 2) === 1920 - 24 - 22 && Math.round(R.y + R.h / 2) === 1080 - 16 - 22, "the bottom spot: " + JSON.stringify(R));
      ok(await page.evaluate(() => document.getElementById("inkSpotR").classList.contains("lit") && !document.getElementById("inkSpotL").classList.contains("lit")), "the bottom spot is not lit");
      const b = await box(page, "#inkBlob");
      ok(Math.abs(b.x + b.w / 2 - 900) < 2 && Math.abs(b.y + b.h / 2 - 1040) < 2, "the button does not follow: " + JSON.stringify(b));
    } });
    ok((await page.evaluate(() => window.Deckhand.config.ui.penSide)) === "right" && !(await page.evaluate(() => document.body.classList.contains("inkLeft"))), "not moved");
    const b = await box(page, "#inkBlob");
    ok(Math.round(b.x + b.w) === 1920 - 24 && Math.round(b.y + b.h) === 1080 - 16, "not at the bottom right: " + JSON.stringify(b));
    ok((await inline(page)) === "", "inline position left behind");
    ok(!(await box(page, "#inkSpotL")).shown && !(await box(page, "#inkSpotR")).shown, "landing spots after the drop");
    ok(!(await st(page)).armed, "the drag opened the pen");
    await expect(page.locator("#undoToast")).toContainText("Pen moved to the bottom");
    await page.click("#undoToast button");
    ok((await page.evaluate(() => window.Deckhand.config.ui.penSide)) === "left" && (await box(page, "#inkBlob")).x === 12, "Undo did not put it back");
  });

  test("let go mid-screen: nothing changes and the button is back in its slot; a press that wobbles (under 24 px) still opens the pen, with no landing spots", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await stageDeck(page, dh);
    const idle = await box(page, "#inkBlob");
    await drag(page, 900, 500);
    ok((await page.evaluate(() => window.Deckhand.config.ui.penSide)) === "left", "moved");
    const b = await box(page, "#inkBlob");
    ok(b.x === idle.x && b.y === idle.y && (await inline(page)) === "", "not back in its slot: " + JSON.stringify([idle, b]));
    await expect(page.locator("#undoToast")).toBeHidden();
    ok(!(await st(page)).armed, "the drag opened the pen");
    await page.mouse.move(idle.x + 22, idle.y + 22); await page.mouse.down();
    await page.mouse.move(idle.x + 27, idle.y + 25, { steps: 3 });
    await page.mouse.up();
    ok((await st(page)).armed, "a small press did not open the pen");
    /* a finger on the infrared panel wobbles: 18 px of travel is still a tap (a drag starts at 24) */
    await page.keyboard.press("Escape");
    ok(!(await st(page)).armed, "Escape did not put the pen away");
    const again = await box(page, "#inkBlob");
    await page.mouse.move(again.x + 22, again.y + 22); await page.mouse.down();
    await page.mouse.move(again.x + 32, again.y + 30, { steps: 4 });
    ok(!(await page.evaluate(() => { const L = document.getElementById("inkSpotL"); return !!L && !L.hidden; })), "a wobble showed the landing spots");
    await page.mouse.up();
    ok((await st(page)).armed, "a wobbling press did not open the pen");
    ok((await inline(page)) === "" && (await page.evaluate(() => window.Deckhand.config.ui.penSide)) === "left", "a wobble moved the button");
  });

  test("lit (tools hidden): drag from the bottom row to the left strip → left; the pen stays out with its drawing, Done under the button; kept across a reload", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await stageDeck(page, dh);
    await dh.penSide("right");
    await page.click("#inkBlob");
    await stroke(page, 800, 400, 1000, 430);
    await page.click("#inkFold");
    await drag(page, 60, 500);
    let s = await st(page);
    ok(s.armed && s.folded && s.n === 1, "the drag put the pen away: " + JSON.stringify(s));
    ok((await page.evaluate(() => window.Deckhand.config.ui.penSide)) === "left", "not moved left");
    const p = await box(page, "#inkBlob"), d = await box(page, "#inkDoneBlob");
    ok(p.x === 12 && d.shown && d.x === 12 && d.y > p.y + p.h, "the button and Done: " + JSON.stringify([p, d]));
    /* and back: the bottom-left corner means the other dock */
    await drag(page, 100, 1040);
    ok((await page.evaluate(() => window.Deckhand.config.ui.penSide)) === "right", "the corner did not mean the other dock");
    const p2 = await box(page, "#inkBlob"), d2 = await box(page, "#inkDoneBlob");
    ok(d2.shown && d2.x + d2.w < p2.x && Math.abs(d2.y + d2.h - (p2.y + p2.h)) < 1, "Done beside the button: " + JSON.stringify([p2, d2]));
    s = await st(page);
    ok(s.armed && s.folded && s.n === 1, "after two drags: " + JSON.stringify(s));
    await page.evaluate(() => window.Deckhand.flush());
    await dh.reopen("#t=2026-12-09T13:40");
    ok(!(await page.evaluate(() => document.body.classList.contains("inkLeft"))), "not kept");
  });

  test("@touch a tap on the pen's button still opens the pen", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await stageDeck(page, dh);
    await page.tap("#inkBlob");
    ok((await st(page)).armed, "a tap did not open the pen");
  });
});

/* the Pointer's layer at a point: [r, g, b, a] */
const glowPx = (page, x, y) => page.evaluate(([x, y]) => Array.from(document.getElementById("inkGlow").getContext("2d").getImageData(x, y, 1, 1).data), [x, y]);
const hueOf = ([r, g, b]) => { r /= 255; g /= 255; b /= 255; const M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m; if (!d) return 0;
  let h = M === r ? ((g - b) / d) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return (h * 60 + 360) % 360; };
const glow = page => page.evaluate(() => window.Deckhand.ink.glow());
async function line(page, x0, y, x1, steps){
  await page.mouse.move(x0, y); await page.mouse.down();
  await page.mouse.move(x1, y, { steps: steps || 20 });
  await page.mouse.up();
}
const frames = page => page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r()))));
async function pointerOut(page, dh){
  await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
  await page.click("#inkBtn");
  await page.click("#inkLaser");
  ok((await page.evaluate(() => window.Deckhand.ink.tool())) === "laser", "the Pointer is not in hand");
}

test.describe("v7.70 the Pointer", () => {
  test("the Pointer is in the toolbar on both sides, and a second tap goes back to the pen", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await page.click("#inkBtn");
    for (const sd of ["left", "right"]){
      await dh.penSide(sd);
      const b = await box(page, "#inkLaser"), bar = await box(page, "#inkBar");
      ok(b.shown && b.w >= 44 && b.h >= 40 && b.x >= bar.x && b.x + b.w <= bar.x + bar.w && b.y + b.h <= bar.y + bar.h, sd + ": " + JSON.stringify([b, bar]));
    }
    await page.click("#inkLaser");
    await expect(page.locator("#inkLaser")).toHaveAttribute("aria-pressed", "true");
    await page.click("#inkLaser");
    ok((await page.evaluate(() => window.Deckhand.ink.tool())) === "pen", "a second tap did not go back to the pen");
  });

  test("a Pointer line is not ink: no item, no Undo step; it glows along its path with the hue changing along it; after the wait it is gone", async ({ page, dh }) => {
    await pointerOut(page, dh);
    await page.evaluate(() => { const G = window.Deckhand.ink.G; G.hold = 2500; G.fade = 200; });
    await line(page, 500, 500, 1100, 30);
    await frames(page);
    const g = await glow(page);
    ok(g.trails === 1 && g.pts > 5 && (g.phase === "hold"), "glow: " + JSON.stringify(g));
    ok((await page.evaluate(() => [window.Deckhand.ink.count(), window.Deckhand.ink.undoDepth()].join())) === "0,0", "the Pointer made ink");
    const a = await glowPx(page, 600, 500), b = await glowPx(page, 770, 500);
    ok(a[3] > 200 && b[3] > 200, "no glow on the line: " + JSON.stringify([a, b]));
    const dh1 = Math.abs(hueOf(a) - hueOf(b)), dHue = Math.min(dh1, 360 - dh1);
    ok(dHue > 60, "the hue does not run along the line: " + hueOf(a) + " vs " + hueOf(b));
    ok((await glowPx(page, 600, 700))[3] === 0, "glow far from the line");
    await page.waitForFunction(() => window.Deckhand.ink.glow().phase === "off", null, { timeout: 6000 });
    await frames(page);
    const g2 = await glow(page);
    ok(g2.trails === 0 && g2.phase === "off", "not gone: " + JSON.stringify(g2));
    ok((await glowPx(page, 600, 500))[3] === 0, "the layer is not clear");
  });

  test("two lines within the wait go together; a line in the fade brings them all back (motion on)", async ({ dh }) => {
    const pg = await dh.newPage({ reducedMotion: "no-preference" });
    await pg.goto(dh.url + "#t=2026-12-09T13:40");
    await pg.waitForFunction(() => !!window.Deckhand);
    if (await pg.evaluate(() => document.body.classList.contains("landing"))) await pg.click("#launchBtn");
    await pg.click("#inkBtn"); await pg.click("#inkLaser");
    await pg.evaluate(() => { const G = window.Deckhand.ink.G; G.hold = 900; G.fade = 1500; });
    await pg.evaluate(() => { window.Deckhand.ink.G.hold = 1500; });
    await line(pg, 400, 400, 900);
    await pg.evaluate(() => { window.__t1 = performance.now(); });
    await pg.waitForTimeout(400);
    await line(pg, 400, 600, 900);
    ok((await glow(pg)).trails === 2, "two lines");
    await pg.waitForFunction(() => performance.now() - window.__t1 > 1600);     // past the first line's own wait: it waits for the second
    ok((await glow(pg)).trails === 2 && (await glow(pg)).phase === "hold", "the first went alone: " + JSON.stringify(await glow(pg)));
    await pg.waitForFunction(() => window.Deckhand.ink.glow().phase === "fade", null, { timeout: 3000 });
    await pg.waitForTimeout(500);
    const dim = (await glowPx(pg, 600, 400))[3];
    await line(pg, 400, 800, 900);                                              // a new line in the fade
    await frames(pg);
    const g = await glow(pg), lit = (await glowPx(pg, 600, 400))[3];
    ok(g.trails === 3 && g.phase === "hold" && lit > dim, "not brought back: " + JSON.stringify([g, dim, lit]));
    await pg.waitForFunction(() => window.Deckhand.ink.glow().phase === "off", null, { timeout: 5000 });
    await pg.close();
  });

  test("the Pointer over ink rubs nothing out and leaves it as it was; Clear and Undo leave a lit line alone; Done with only Pointer lines says nothing", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await page.evaluate(() => { window.Deckhand.ink.G.hold = 60000; });
    await page.click("#inkBtn");
    await stroke(page, 600, 500, 1000, 520);
    const before = JSON.stringify(await page.evaluate(() => window.Deckhand.ink.items()));
    await page.click("#inkLaser");
    await page.mouse.move(600, 480); await page.mouse.down();                   // a zig-zag right over it
    for (let i = 0; i < 14; i++) await page.mouse.move(i % 2 ? 620 + i * 25 : 600 + i * 25, i % 2 ? 540 : 480, { steps: 3 });
    await page.mouse.up();
    ok(JSON.stringify(await page.evaluate(() => window.Deckhand.ink.items())) === before, "the Pointer changed the drawing");
    await page.click("#inkClear");
    ok((await glow(page)).trails === 1, "Clear took the Pointer's line");
    await page.click("#inkUndo");
    ok((await glow(page)).trails === 1 && (await page.evaluate(() => window.Deckhand.ink.count())) === 1, "Undo: " + JSON.stringify(await glow(page)));
    await page.click("#inkClear");
    await expect(page.locator("#undoToast")).toBeHidden();
    await line(page, 400, 700, 900);
    await page.click("#inkDone");
    ok((await glow(page)).trails === 0 && (await glowPx(page, 600, 700))[3] === 0, "Done left the Pointer's line");
    await page.waitForTimeout(200);
    await expect(page.locator("#undoToast")).toBeHidden();
  });

  test("the bell's new class takes the Pointer's lines with the drawing", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await page.evaluate(() => { const T = window.Deckhand.ink.T; T.rest = 150; T.steady = 0; window.Deckhand.ink.G.hold = 60000; });
    await page.click("#inkBtn");
    await stroke(page, 700, 500, 900, 520);
    await page.click("#inkLaser");
    await line(page, 400, 700, 900);
    await later(page, 35);
    await page.waitForTimeout(250);
    await page.evaluate(() => window.Deckhand.ink.classTick());
    ok((await glow(page)).trails === 0, "the Pointer's line stayed for the next class");
  });

  test("tools hidden: a Pointer line folds a peek, and the lit button wears a rainbow", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await page.click("#inkBtn");
    await page.click("#inkLaser");
    await page.click("#inkFold");
    const bg = await page.evaluate(() => getComputedStyle(document.getElementById("inkBlob"), "::after").backgroundImage);
    ok(/conic-gradient/.test(bg), "no rainbow dot: " + bg);
    await page.click("#inkBlob");
    ok(!(await st(page)).folded, "the peek");
    await line(page, 400, 600, 900);
    ok((await st(page)).folded && (await glow(page)).trails === 1, "the Pointer line did not fold the peek");
  });

  test("★ saves the Pointer, and the pen comes out as it; sanitize takes laser with a pen color only", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await page.click("#inkBtn");
    await page.click('#inkBar [data-color="#D7263D"]');
    await page.click('#inkBar [data-size="18"]');
    await page.click("#inkLaser");
    await page.click("#inkFav");
    ok(JSON.stringify((await pen(page)).saved) === '{"color":"#D7263D","mode":"laser","size":18}' && (await pen(page)).lit, "saved: " + JSON.stringify(await pen(page)));
    await page.click('#inkBar [data-tool="pen"]');
    await page.click("#inkDone");
    await page.click("#inkBtn");
    ok((await pen(page)).tool === "laser" && (await pen(page)).lit, "the pen did not come out as the Pointer");
    const r = await page.evaluate(() => { const s = p => window.Deckhand.sanitize({ ui: { pen: p } }).ui.pen;
      return [s({ color: "#2F6FE4", mode: "laser", size: 6 }), s({ color: "#FFE45C", mode: "laser", size: 6 })]; });
    ok(JSON.stringify(r) === '[{"color":"#2F6FE4","mode":"laser","size":6},null]', "sanitize: " + JSON.stringify(r));
  });

  for (const h of [1080, 1060, 1050, 1040, 1011, 1010, 960, 864, 768]){
    test("with the Pointer the left toolbar fits a 1920×" + h + " screen without scrolling", async ({ page, dh }) => {
      await page.setViewportSize({ width: 1920, height: h });
      await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
      await page.click("#inkBtn");
      const m = await page.evaluate(() => {
        const e = document.getElementById("inkBar"), r = e.getBoundingClientRect(), d = document.getElementById("inkDone").getBoundingClientRect(), l = document.getElementById("inkLaser").getBoundingClientRect();
        return { top: r.top, bottom: r.bottom, sh: e.scrollHeight, ch: e.clientHeight, vh: innerHeight, doneIn: d.bottom <= r.bottom, laser: l.height };
      });
      ok(m.sh <= m.ch && m.top >= 0 && m.bottom <= m.vh && m.doneIn && m.laser >= 40, "the column: " + JSON.stringify(m));
    });
  }
});

/* ---- v7.70 review fixes ---- */

/* the board's clock to a moment on a day of December 2026 (the page's own time zone) */
const at = (page, day, h, m) => page.evaluate(([d, h, m]) => {
  window.Deckhand.shiftClock(new Date(2026, 11, d, h, m).getTime() - window.Deckhand.now().getTime());
}, [day, h, m]);
const settleOff = page => page.evaluate(() => { window.Deckhand.config.bell.settle.on = false; });   // (no count taking the stage at a bell)
const seenBy = page => page.waitForTimeout(5600);   // the card's 5 s tick has seen the class in the room
async function putAway(page){
  await stageBtn(page, "minStageBtn");
  ok((await staged(page)).min, "not minimized");
}
async function bringBack(page){
  await page.click("#shelf .minChip");
  await page.evaluate(() => { if (!document.body.classList.contains("focusMode")) document.querySelector(".w-embed .wFocus").click(); });
  await expect(page.locator(".w-embed.wFull")).toHaveCount(1);
}

/* Teal Wednesday Dec 9: 1st 9:20–10:03 · 2nd 10:06 · HOWL 10:52 · 3rd 11:26–12:09 · Lunch 12:12–12:42 · 4th 12:45 ·
   5th 13:31–14:14 · 6th 14:17–15:00 (checked against the board's own bell below) */
test.describe("v7.70 review: a minimized deck's place belongs to the class that last saw it", () => {
  test("taught in 5th: put away in 5th → back in 5th on its slide; put away in PASSING → back in 6th from the first slide", async ({ page, dh }) => {
    test.setTimeout(60000);
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    const b = await page.evaluate(() => [[2026, 11, 9, 13, 40], [2026, 11, 9, 14, 15], [2026, 11, 9, 14, 20]].map(a => { const s = window.Deckhand.bellStatusAt(new Date(...a).getTime()); return s.type + ":" + (s.label || s.next); }));
    ok(b.join() === "in:5th,passing:6th,in:6th", "the bell is not as this test expects: " + b.join());
    await settleOff(page);
    await stageDeck(page, dh);
    await turn(page, 2);
    await expect(slide(page)).toHaveText("Slide 3");
    const n0 = await loads(page);
    await seenBy(page);
    await putAway(page);
    await bringBack(page);
    await expect(slide(page)).toHaveText("Slide 3");
    ok((await loads(page)) === n0, "loaded again in the same class");
    /* the bell: passing, 6th on its way in — he collapses the slides between classes */
    await at(page, 9, 14, 15);
    await putAway(page);
    await at(page, 9, 14, 20);
    await bringBack(page);
    await expect(slide(page)).toHaveText("Slide 1");                            // (it came back on 5th's slide 3)
    ok((await loads(page)) === n0 + 1, "not loaded fresh for 6th");
  });

  test("taught in the last period, put away after the last bell → the next morning from the first slide", async ({ page, dh }) => {
    test.setTimeout(60000);
    await dh.openAt("#t=2026-12-09T14:30"); await dh.launch();
    await settleOff(page);
    await stageDeck(page, dh);
    await turn(page, 2);
    await expect(slide(page)).toHaveText("Slide 3");
    const n0 = await loads(page);
    await seenBy(page);
    await at(page, 9, 15, 10);                                                 // after the last bell (6th ends 3:00)
    await putAway(page);
    await at(page, 10, 9, 0);                                                  // Thursday, 1st on its way in
    await bringBack(page);
    await expect(slide(page)).toHaveText("Slide 1");
    ok((await loads(page)) === n0 + 1, "not loaded fresh the next morning");
  });

  test("loaded before school and moved to slide 3, put away → back in 1st on slide 3; taught in 3rd, put away over Lunch → back in 4th from the first slide", async ({ page, dh }) => {
    test.setTimeout(60000);
    await dh.openAt("#t=2026-12-09T07:30"); await dh.launch();
    await settleOff(page);
    await stageDeck(page, dh);
    await turn(page, 2);
    await expect(slide(page)).toHaveText("Slide 3");
    const n0 = await loads(page);
    await putAway(page);                                                       // prep before school: it is 1st's
    await at(page, 9, 9, 25);
    await bringBack(page);
    await expect(slide(page)).toHaveText("Slide 3");
    ok((await loads(page)) === n0, "the morning's prep was not kept for 1st");
    /* 3rd, then Lunch */
    await at(page, 9, 11, 30);
    await seenBy(page);
    await at(page, 9, 12, 20);
    ok((await page.evaluate(() => window.Deckhand.bellStatusAt(window.Deckhand.now().getTime()).label)) === "Lunch", "not Lunch");
    await putAway(page);
    await at(page, 9, 12, 50);
    await bringBack(page);
    await expect(slide(page)).toHaveText("Slide 1");
    ok((await loads(page)) === n0 + 1, "3rd's place was kept for 4th");
  });

  test("no bell schedule: one class all day — a deck put away comes back on its slide, whenever", async ({ page, dh }) => {
    test.setTimeout(60000);
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await page.evaluate(() => { window.Deckhand.config.bell.groups = []; });
    ok((await page.evaluate(() => window.Deckhand.bellStatusAt(window.Deckhand.now().getTime()).type)) === "off", "the bells are still on");
    await stageDeck(page, dh);
    await turn(page, 2);
    const n0 = await loads(page);
    await seenBy(page);
    await putAway(page);
    await later(page, 60 * 26);
    await bringBack(page);
    await expect(slide(page)).toHaveText("Slide 3");
    ok((await loads(page)) === n0, "loaded again with no bells");
  });

  test("@http a deck of his own goes quiet all the way down: media paused in it and in a frame of its own inside it, a player from another site inside it unloaded — and back, in the same class, as it was", async ({ page, dh }) => {
    const T = path.join(__dirname);
    const files = {
      "tmp_fx_v770_deck.html": '<!DOCTYPE html><title>Deck</title><body><h1 id="n">Slide 1</h1><audio id="a"></audio>' +
        '<script>parent.__v770loads = (parent.__v770loads || 0) + 1; window.__paused = 0;' +
        'document.getElementById("a").pause = function(){ window.__paused++; };</script>' +
        '<iframe id="same" src="tmp_fx_v770_child.html"></iframe>' +
        '<iframe id="cross" src="http://127.0.0.1:4173/tests/tmp_fx_v770_inner.html"></iframe>',
      "tmp_fx_v770_child.html": '<!DOCTYPE html><body><video id="v"></video><script>window.__paused = 0; document.getElementById("v").pause = function(){ window.__paused++; };</script>',
      "tmp_fx_v770_inner.html": '<!DOCTYPE html><body>another site</body>'
    };
    try {
      for (const f in files) fs.writeFileSync(path.join(T, f), files[f]);
      await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
      await settleOff(page);
      await dh.addW("addEmbedBtn"); await page.keyboard.press("Escape");
      await page.evaluate(u => {
        const w = window.Deckhand.config.scenes[0].widgets; w[w.length - 1].url = u; document.querySelector(".w-embed .embFrame").src = u;
      }, "http://localhost:4173/tests/tmp_fx_v770_deck.html");
      await expect(page.frameLocator(".w-embed .embFrame").locator("#n")).toHaveText("Slide 1");
      await expect.poll(() => page.evaluate(() => { const d = document.querySelector(".w-embed .embFrame").contentDocument; const x = d.getElementById("cross");
        return !!(d.getElementById("same").contentWindow.__paused === 0 && x.contentWindow && x.contentDocument === null); }), { timeout: 10000 }).toBe(true);   // both frames are in
      await page.evaluate(() => { document.querySelector(".w-embed .embFrame").contentWindow.__mark = 1; });
      const n0 = await page.evaluate(() => window.__v770loads);
      await page.evaluate(() => window.Deckhand.canvas.minimize(document.querySelector(".w-embed")));
      const q = await page.evaluate(() => { const w = document.querySelector(".w-embed .embFrame").contentWindow, d = w.document;
        return { top: w.__paused, same: d.getElementById("same").contentWindow.__paused, cross: d.getElementById("cross").getAttribute("src") }; });
      ok(q.top >= 1 && q.same >= 1 && q.cross === null, "minimized: " + JSON.stringify(q));
      await page.evaluate(() => window.Deckhand.canvas.restore(document.querySelector(".w-embed")));
      const r = await page.evaluate(() => { const w = document.querySelector(".w-embed .embFrame").contentWindow, d = w.document;
        return { mark: w.__mark, cross: d.getElementById("cross").getAttribute("src"), loads: window.__v770loads }; });
      ok(r.mark === 1 && r.loads === n0, "the deck was loaded again: " + JSON.stringify([r, n0]));
      ok(r.cross === "http://127.0.0.1:4173/tests/tmp_fx_v770_inner.html", "the player inside did not get its address back: " + JSON.stringify(r));
    } finally {
      for (const f in files){ try { fs.unlinkSync(path.join(T, f)); } catch (e) {} }
    }
  });
});

test.describe("v7.70 review: the pen's Done clear of the zoom bar", () => {
  for (const [w, h] of [[1920, 1080], [1366, 768]]){
    for (const sd of ["left", "right"]){
      test("zoomed, the pen out with its tools hidden (" + sd + ", " + w + "×" + h + "): Done is its own, clear of the zoom bar; a tap puts the pen away and the zoom stays", async ({ page, dh }) => {
        await page.setViewportSize({ width: w, height: h });
        await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
        await dh.penSide(sd);
        await stageDeck(page, dh);
        await page.click("#zoomBlob");
        ok(await page.evaluate(() => document.body.classList.contains("zooming")), "not zoomed");
        await page.evaluate(() => { window.Deckhand.config.ui.penTools = "hidden"; });
        await page.click("#inkBlob");
        let s = await st(page);
        ok(s.armed && s.folded && /zooming/.test(s.cls), "the pen out, folded, zoomed: " + JSON.stringify(s));
        const d = await box(page, "#inkDoneBlob"), z = await box(page, "#zoomBar"), p = await box(page, "#inkBlob");
        ok(d.shown && z.shown && d.h >= 44, "Done and the zoom bar: " + JSON.stringify([d, z]));
        const cross = !(d.x + d.w <= z.x || z.x + z.w <= d.x || d.y + d.h <= z.y || z.y + z.h <= d.y);
        ok(!cross, "Done is under the zoom bar: " + JSON.stringify([d, z]));
        /* and not a hair from it: 8 px between the bar and this Done (two different Dones, one finger) */
        const gap = sd === "left" ? d.y - (z.y + z.h) : z.y - (d.y + d.h);
        ok(gap >= 8, "Done is " + gap + " px from the zoom bar: " + JSON.stringify([d, z]));
        const over = !(d.x + d.w <= p.x || p.x + p.w <= d.x || d.y + d.h <= p.y || p.y + p.h <= d.y);
        ok(!over, "Done is on the pen's button: " + JSON.stringify([d, p]));
        ok(await page.evaluate(() => { const r = document.getElementById("inkDoneBlob").getBoundingClientRect(); return document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) === document.getElementById("inkDoneBlob"); }), "something covers Done");
        await page.click("#inkDoneBlob");
        s = await st(page);
        ok(!s.armed && /zooming/.test(s.cls), "Done: " + JSON.stringify(s));
      });
    }
  }
});

test.describe("v7.70 review: the pen's button — a sloppy tap is a tap, an interrupted drag strands nothing", () => {
  test("a press that slides 30 px inside the button's own strip opens the pen (once), on either side; a long slide in the strip changes nothing", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await stageDeck(page, dh);
    for (const sd of ["left", "right"]){
      await dh.penSide(sd);
      const b = await box(page, "#inkBlob"), cx = b.x + b.w / 2, cy = b.y + b.h / 2;
      const dx = sd === "left" ? 4 : -30, dy = sd === "left" ? 30 : -12;
      await page.mouse.move(cx, cy); await page.mouse.down();
      await page.mouse.move(cx + dx, cy + dy, { steps: 6 });
      ok(await page.evaluate(() => document.getElementById("inkBlob").classList.contains("inkBlobDrag")), sd + ": the slide was not taken for a drag (the test moves too little)");
      await page.mouse.up();
      const s = await st(page);
      ok(s.armed, sd + ": the sloppy tap was lost: " + JSON.stringify(s));
      ok((await inline(page)) === "" && !(await box(page, "#inkSpotL")).shown && !(await box(page, "#inkSpotR")).shown, sd + ": the drag was left behind");
      ok((await page.evaluate(() => window.Deckhand.config.ui.penSide)) === sd, sd + ": the pen moved");
      await page.keyboard.press("Escape");
      ok(!(await st(page)).armed, sd + ": Escape");
      await page.waitForTimeout(450);
    }
    /* left: 200 px down the left strip is a drag that lands nowhere new — nothing happens */
    await dh.penSide("left");
    const b = await box(page, "#inkBlob");
    await page.mouse.move(b.x + 22, b.y + 22); await page.mouse.down();
    await page.mouse.move(b.x + 26, b.y + 222, { steps: 10 });
    await page.mouse.up();
    ok(!(await st(page)).armed && (await page.evaluate(() => window.Deckhand.config.ui.penSide)) === "left" && (await inline(page)) === "", "a long slide in the strip did something");
  });

  test("a drag that loses its pointer (lostpointercapture) is put back: in its slot, no inline place, no rings; the rest of the gesture does nothing; the next tap opens the pen", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await stageDeck(page, dh);
    const idle = await box(page, "#inkBlob");
    await page.evaluate(() => { document.getElementById("inkBlob").addEventListener("pointerdown", e => { window.__pid = e.pointerId; }); });
    await page.mouse.move(idle.x + 22, idle.y + 22); await page.mouse.down();
    await page.mouse.move(idle.x + 300, idle.y + 200, { steps: 8 });
    ok((await inline(page)) !== "" && (await box(page, "#inkSpotL")).shown, "not dragging");
    await page.evaluate(() => document.getElementById("inkBlob").dispatchEvent(new PointerEvent("lostpointercapture", { pointerId: window.__pid, bubbles: true })));
    const after = async () => ({ inline: await inline(page), L: (await box(page, "#inkSpotL")).shown, R: (await box(page, "#inkSpotR")).shown,
      drag: await page.evaluate(() => document.getElementById("inkBlob").classList.contains("inkBlobDrag")), b: await box(page, "#inkBlob") });
    let a = await after();
    ok(a.inline === "" && !a.L && !a.R && !a.drag && a.b.x === idle.x && a.b.y === idle.y, "stranded: " + JSON.stringify(a));
    await page.mouse.move(900, 1040, { steps: 4 });                             // the rest of the gesture, into the bottom strip
    await page.mouse.up();
    a = await after();
    ok(a.inline === "" && !a.L && !a.drag && (await page.evaluate(() => window.Deckhand.config.ui.penSide)) === "left" && !(await st(page)).armed, "the rest of the gesture: " + JSON.stringify(a));
    await page.waitForTimeout(450);
    await page.click("#inkBlob");
    ok((await st(page)).armed, "the next tap did not open the pen");
  });

  test("an ordinary drop is not undone by the lostpointercapture after it; a new press clears a stale drag", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await stageDeck(page, dh);
    await drag(page, 900, 1040);
    ok((await page.evaluate(() => window.Deckhand.config.ui.penSide)) === "right" && (await inline(page)) === "", "the drop");
    /* a stale drag (as an older build could leave it): the next press wipes it */
    await page.evaluate(() => { const b = document.getElementById("inkBlob"); b.classList.add("inkBlobDrag"); b.style.left = "500px"; b.style.top = "500px"; });
    await page.waitForTimeout(450);
    await page.click("#inkBlob", { force: true });
    ok((await inline(page)) === "" && !(await page.evaluate(() => document.getElementById("inkBlob").classList.contains("inkBlobDrag"))), "the stale drag survived a press");
  });
});

test.describe("v7.70 review: one long Pointer line is bounded", () => {
  test("past G.cap points its start goes (points and distances in step), its end still glows", async ({ page, dh }) => {
    await pointerOut(page, dh);
    await page.evaluate(() => { window.Deckhand.ink.G.cap = 100; window.Deckhand.ink.G.hold = 20000; });
    await line(page, 300, 500, 1800, 300);                                    // (clear of the toolbar on the left)
    await frames(page);
    const g = await glow(page);
    ok(g.trails === 1 && g.pts <= 100 && g.pts >= 50 && g.even, "the line: " + JSON.stringify(g));
    ok((await glowPx(page, 1780, 500))[3] > 200, "the end of the line is dark");
    ok((await glowPx(page, 320, 500))[3] === 0, "the start of the line still glows");
  });
});

test.describe("v7.70 review: the wrap-up ending at the bell puts the deck away the way the settle-in does", () => {
  test("settle-in off, the hand-off off: the deck up before the wrap-up goes to its chip, put away by the bell — one tap stages it, from the first slide", async ({ page, dh }) => {
    test.setTimeout(60000);
    await dh.openAt("#t=2026-09-29T11:05:30");                                // 5th ends 11:09
    await dh.launch();
    await page.evaluate(() => { window.Deckhand.config.bell.settle.on = false; window.Deckhand.config.bell.wrapup = { on: true, minutes: 3, prompt: "", steps: "Pack up", msg: "" }; });
    await stageDeck(page, dh);
    await turn(page, 2);
    await expect(slide(page)).toHaveText("Slide 3");
    const n0 = await loads(page);
    await page.evaluate(() => window.Deckhand.wrapup.start());
    await expect.poll(() => page.evaluate(() => window.Deckhand.wrapup.live())).toBe(true);
    await page.evaluate(() => window.Deckhand.shiftClock(220000));             // 11:09:10 — the bell
    await expect.poll(() => page.evaluate(() => window.Deckhand.wrapup.live())).toBe(false);
    await page.waitForTimeout(300);
    let s = await staged(page);
    ok(!s.focus && s.min, "the deck after the wrap-up: " + JSON.stringify(s));
    await expect(page.locator("#clockWidget")).toBeVisible();
    await page.click("#shelf .minChip");
    s = await staged(page);
    ok(s.focus && s.deck && !s.min, "one tap did not stage the slides: " + JSON.stringify(s));
    await expect(slide(page)).toHaveText("Slide 1");
    ok((await loads(page)) === n0 + 1, "not loaded fresh");
  });
});
