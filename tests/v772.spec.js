/* v7.72 — Breathe (Croix, Dec 15 2026: "Google has this really cool animated breath taker and it's like kinda
 * dynamic like a lung. Can you recreate that feature in deckhand").
 *   · breathAt is pure: the word and the level from the clock alone, the last breath ends on its out
 *   · the card: start, pause on a tap, resume, reset, done; the choices are saved and hostile ones repaired
 *   · nothing runs while it is idle; the wobble is there with motion on and gone with it reduced
 */
const { test, expect, ok } = require("./helpers");
const CARD = ".w-breathe";
const st = page => page.evaluate(() => document.querySelector(".w-breathe")._entry.api.state());
const add = async (page, dh) => { await dh.openAt(""); await page.click("#addBtn"); await page.click("#addBreatheBtn"); await expect(page.locator(CARD)).toBeVisible(); };
/* move the board's clock on, as a slept tab or a long breath would */
const skip = (page, ms) => page.evaluate(ms => { const n = Date.now.bind(Date); Date.now = () => n() + ms; }, ms);

test.describe("v7.72: Breathe", () => {
  test("breathAt: every pattern rises, holds and falls without a jump, and ends on the out", async ({ page, dh }) => {
    await dh.openAt("");
    const r = await page.evaluate(() => window.Deckhand.breath.patterns.map(p => { const breathAt = window.Deckhand.breath.at;
      const words = []; let jump = 0, prev = null, min = 1, max = 0, t = 0, s;
      for (;; t += 20){ s = breathAt(p, 2, t); if (words[words.length - 1] !== s.what) words.push(s.what);
        if (prev !== null) jump = Math.max(jump, Math.abs(s.level - prev)); prev = s.level; min = Math.min(min, s.level); max = Math.max(max, s.level);
        if (s.done || t > 1e6) break; }
      return { id: p.id, words: words.join(" "), jump, min, max, end: t };
    }));
    const by = Object.fromEntries(r.map(x => [x.id, x]));
    ok(by.calm.words === "ready in out in out done", by.calm.words);
    ok(by.box.words === "ready in hold out hold in hold out done", "Box drops its last hold: " + by.box.words);
    ok(by.long.words === "ready in hold out in hold out done", by.long.words);
    ok(by.calm.end === 21800 && by.box.end === 29800 && by.long.end === 39800, JSON.stringify(r.map(x => x.end)));
    for (const x of r) ok(x.jump < 0.006 && x.min > 0.2 && x.max < 0.8, "no jump: " + JSON.stringify(x));
    ok(await page.evaluate(() => window.Deckhand.breath.at(window.Deckhand.breath.patterns[0], 0, 36e5).done === false), "no end never ends");
  });

  test("v7.72.1: the breath lingers at the top — no quick turn", async ({ page, dh }) => {
    await dh.openAt("");
    const near = await page.evaluate(() => { const B = window.Deckhand.breath; let ms = 0;
      for (let t = 1800; t < 11800; t += 10) if (B.at(B.patterns[0], 2, t).level > 0.76 - 0.52 * 0.03) ms += 10; return ms; });
    ok(near > 1400 && near < 1800, "within 3% of full for " + near + " ms");
  });

  test("start, pause with a tap, resume, reset, and done", async ({ page, dh }) => {
    await add(page, dh);
    await expect(page.locator(".brWord")).toHaveText("Breathe");
    await expect(page.locator(".brReset")).toBeHidden();
    await page.click(".brGo");
    await expect(page.locator(".brWord")).toHaveText("Get ready");
    await expect(page.locator(".brPanel")).toBeHidden();
    await expect(page.locator(".brWord")).toHaveText("Breathe in");
    await page.click(".brTap");
    const a = await st(page); await page.waitForTimeout(250); const b = await st(page);
    ok(a.phase === "paused" && a.ms === b.ms, "a pause stands still: " + JSON.stringify([a, b]));
    await expect(page.locator(".brGo")).toHaveText("Resume");
    await page.keyboard.press("Space");
    ok((await st(page)).phase === "run", "Space resumes");
    await skip(page, 4000);
    await expect(page.locator(".brWord")).toHaveText("Breathe out");
    await expect(page.locator(".brDots i.on")).toHaveCount(1);
    await skip(page, 60000);
    await expect(page.locator(".brWord")).toHaveText("Done");
    await expect(page.locator(".brGo")).toHaveText("Again");
    await page.keyboard.press("r");
    await expect(page.locator(".brWord")).toHaveText("Breathe");
    await expect.poll(async () => (await st(page)).looping).toBe(false);   // idle: no frame loop
  });

  test("the choices are kept, and a hostile file is repaired", async ({ page, dh }) => {
    await add(page, dh);
    await page.click('.brPats [data-p="box"]'); await page.click('.brLens [data-n="10"]');
    await dh.flush();
    await dh.reopen(); await dh.launch().catch(() => {});
    await expect(page.locator('.brPats [data-p="box"]')).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator('.brLens [data-n="10"]')).toHaveAttribute("aria-pressed", "true");
    const c = await page.evaluate(() => { const x = JSON.parse(JSON.stringify(window.Deckhand.config));
      x.scenes[0].widgets = [{ type: "breathe", x: 2, y: 2, w: 30, h: 60, pattern: "__proto__", breaths: 9e9 }];
      const w = window.Deckhand.sanitize(x).scenes[0].widgets[0]; return { p: w.pattern, b: w.breaths }; });
    ok(c.p === "calm" && c.b === 5, JSON.stringify(c));
  });

  test("the stage, and minimizing mid-breath", async ({ page, dh }) => {
    await add(page, dh);
    await page.click(CARD + " .wFocus");
    await page.click(".brGo");
    await expect(page.locator(CARD)).toHaveClass(/wFull/);
    const box = await page.locator(".brLung").boundingBox(), card = await page.locator(CARD).boundingBox();
    ok(box.x > card.x && box.x + box.width < card.x + card.width && box.y + box.height < card.y + card.height, "inside the stage");
    ok(await page.evaluate(() => window.Deckhand.canvas.timerRunning()), "a working room for the sea");
    await page.click("#stageMoreBtn"); await page.click("#minStageBtn");   // it lives under ⋯
    ok((await st(page)).phase === "paused", "minimized: it waits");
  });

  test("the seam tips with motion on and stays level with it reduced", async ({ browser, page, dh }) => {
    await add(page, dh);
    await page.click(".brGo"); await skip(page, 3300); await page.waitForTimeout(400);
    ok((await st(page)).tilt === 0, "reduced: level");
    const cx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, reducedMotion: "no-preference" });
    const p2 = await cx.newPage();
    await p2.goto(page.url()); await p2.waitForFunction(() => !!window.Deckhand);
    await p2.click("#addBtn"); await p2.click("#addBreatheBtn"); await p2.click(".brGo");
    await p2.waitForTimeout(3600);
    const a = await st(p2);
    ok(Math.abs(a.tilt) > 0.02, "it tips: " + JSON.stringify(a));
    await cx.close();
  });
});
