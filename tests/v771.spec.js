/* v7.71 — Resiliency day and early dismissal (Croix, Dec 13 2026):
 *
 *   "There is early dismissal on Wednesday, Thursday and Friday this week. It's Wednesday schedule. And on Tuesday is
 *    resliency training. I've attached the schedule. Can you update both the website and deckhand. Add an option to
 *    the home of deckhand that has resiliency schedule as an option for future days."
 *
 *   · each week type has a third set of times, Resiliency (Settings → Schedules), in the seed for Teal and Black
 *   · dated "days on other times" (cfg.bell.specialDays, Settings → Bells): Dec 15 resiliency, Dec 16–18 wednesday,
 *     in the seed, and brought into a device copy saved by an older release
 *   · the Home page's TODAY row has a "Resiliency times" chip, like Wednesday times
 */
const { test, expect, ok } = require("./helpers");

test.describe("v7.71: Resiliency times and days on other times", () => {
  test("Dec 15 runs Resiliency times, Dec 16–18 Wednesday times, Dec 14 and Jan 7 their own", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-15T13:45");
    const at = x => page.evaluate(x => window.Deckhand.bellStatusAt(x), x);
    const res = await at("2026-12-15T13:45");
    ok(res.type === "in" && res.label === "Resiliency" && res.sched === "Black Week (Resiliency)", "Dec 15: " + JSON.stringify(res));
    const last = await at("2026-12-15T15:30");
    ok(last.type === "in" && last.label === "1st", "Dec 15 last class: " + JSON.stringify(last));
    for (const d of ["2026-12-16", "2026-12-17", "2026-12-18"]){
      const st = await at(d + "T14:30");
      ok(st.type === "in" && st.label === "1st" && st.sched === "Black Week (Wed)", d + ": " + JSON.stringify(st));
    }
    const mon = await at("2026-12-14T14:30");
    ok(mon.type === "in" && mon.label === "2nd" && mon.sched === "Black Week", "Dec 14: " + JSON.stringify(mon));
    // another week reads by its own week type (the status above reads the week picked when the board opened)
    const jan = await page.evaluate(() => { const B = window.Deckhand.bell, d = new Date(2027, 0, 7), i = B.dayBlocksFor(d, B.autoIndexFor(d));
      return i && { name: i.g.name, wed: i.usedWed, res: i.usedRes, n: i.blocks.length }; });
    ok(jan && jan.name === "Teal Week" && !jan.wed && !jan.res && jan.n === 8, "Jan 7: " + JSON.stringify(jan));
  });

  test("the TODAY row: Resiliency times (today) on Dec 15, a pick for any other day, Regular undoes it", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-15T10:30");
    await dh.home();
    const chip = page.locator('#todayChips [data-today="resiliency"]');
    await expect(chip).toBeVisible();
    await expect(chip).toHaveText("Resiliency times (today)");
    await expect(chip).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator('#todayChips [data-today="regular"]')).toHaveText("Regular times instead");

    await dh.openAt("#t=2027-01-07T10:30");                  // a Thursday, no special day
    await dh.home();
    await expect(chip).toHaveText("Resiliency times");
    await expect(page.locator('#todayChips [data-today="regular"]')).toHaveAttribute("aria-pressed", "true");
    await chip.click();
    await expect(chip).toHaveAttribute("aria-pressed", "true");
    await dh.launch();
    await expect(page.locator("#weekTag")).toContainText("(Resiliency)");
    const st = await page.evaluate(() => window.Deckhand.bellStatusAt("2027-01-07T13:45"));
    ok(st.type === "in" && st.label === "Resiliency", "picked Resiliency: " + JSON.stringify(st));
    const next = await page.evaluate(() => window.Deckhand.bellStatusAt("2027-01-08T13:45"));
    ok(next.label !== "Resiliency", "the pick leaked into tomorrow: " + JSON.stringify(next));
    await page.keyboard.press("h");
    await page.click('[data-today="regular"]');
    await dh.launch();
    await expect(page.locator("#weekTag")).not.toContainText("(Resiliency)");
  });

  test("a device copy saved by 7.70 takes the Resiliency times and the dates still to come", async ({ page, dh }) => {
    await dh.openAt("");
    await page.evaluate(() => {
      const o = JSON.parse(localStorage.getItem("deckhand.config"));
      o.fileVersion = "7.70.0";
      delete o.cfg.bell.specialDays;
      o.cfg.bell.groups.forEach(g => { delete g.resiliency; });
      localStorage.setItem("deckhand.config", JSON.stringify(o));
    });
    await dh.reopen("");
    const b = await page.evaluate(() => window.Deckhand.config.bell);
    ok(b.groups[0].resiliency.length === 9 && b.groups[1].resiliency.length === 9, "Resiliency times not taken: " + JSON.stringify(b.groups.map(g => g.resiliency)));
    ok(b.specialDays["2026-12-15"] === "resiliency" && b.specialDays["2026-12-17"] === "wednesday", "special days not taken: " + JSON.stringify(b.specialDays));
  });

  test("Settings: days on other times round-trip, a bad entry is refused; a Resiliency set needs regular times", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-14T10:30");
    await dh.launch();
    await page.click("#setBtn");
    await dh.tab("bells");
    await expect(page.locator("#sSpecialDays")).toHaveValue(/2026-12-15 resiliency/);
    await page.fill("#sSpecialDays", "2027-02-02 resiliency, 2027-02-03 wed");
    await page.click("#applyBtn");
    const sp = await page.evaluate(() => window.Deckhand.config.bell.specialDays);
    ok(JSON.stringify(sp) === '{"2027-02-02":"resiliency","2027-02-03":"wednesday"}', "saved: " + JSON.stringify(sp));
    await page.fill("#sSpecialDays", "Feb 2 resiliency");
    await page.click("#applyBtn");
    ok((await dh.text("#setErrors")).length > 0, "a bad date was taken");
    await page.fill("#sSpecialDays", "2027-02-02 resiliency, 2027-02-03 wed");
    await dh.openScheds();
    await page.fill("#taGrpRes3", "1st 9:20-10:03");
    await page.click("#applyBtn");
    ok((await dh.text("#setErrors")).includes("regular times too"), "err: " + await dh.text("#setErrors"));
  });
});
