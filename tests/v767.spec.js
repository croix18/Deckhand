/* v7.67 — the lesson browser (Croix, Mon 30 Nov 2026, 11:25, in HOWL Time: "Can you fix deckhand so that I can pull up
 * the unit and lessons I am looking for"). The v7.66 list only existed for a class whose period has a course, so HOWL
 * Time, Lunch, 6th and after school had none; it showed that class's course only; and it was one long list by date.
 * Now: any course with slides can be browsed from any period; a switch between the courses; unit chips that jump and
 * follow the scroll; every lesson listed ("No slides" when its slides are not built); and a lesson from another
 * course, or with no class in the room, is a LOOK — up for now, memory only, gone at the bell — whose toast offers
 * "Keep for today" for that course.
 * Synthetic full-year calendars in the shape the site publishes (/m7/schedule.json, /a7/schedule.json): M7 units
 * 1–10 then 13 (13.01 on Mon Nov 30; 13.02+03 and 13.05 not built), A7 units 1–8 (8.01 on Nov 30; 8.03 and 8.05 not
 * built); Thanksgiving week off. The seed bell schedule, Mon Nov 30 (Black Week): 6th 9:20, 5th, HOWL Time 11:12–11:43,
 * 3rd 11:46, Lunch, 4th 1:15, 2nd, 1st. M7 periods [2,4,5], A7 [1,3]. Dates are written with a time, so the suite
 * reads the same in any time zone. */
const { test, expect, ok, stageBtn, offered } = require("./helpers");

function days(from, to, off){
  const out = []; let d = new Date(from + "T12:00:00Z"); const end = new Date(to + "T12:00:00Z");
  while (d <= end){ const k = d.toISOString().slice(0, 10), wd = d.getUTCDay(); if (wd > 0 && wd < 6) out.push({ k, off: off[k] || null }); d = new Date(d.getTime() + 864e5); }
  return out;
}
const OFF = { "2026-09-07": "No school — Labor Day", "2026-10-12": "No school — Teacher planning day", "2026-11-11": "No school — Veterans Day",
  "2026-11-23": "No school — Thanksgiving break", "2026-11-24": "No school — Thanksgiving break", "2026-11-25": "No school — Thanksgiving break",
  "2026-11-26": "No school — Thanksgiving break", "2026-11-27": "No school — Thanksgiving break" };
for (let d = 21; d <= 31; d++) OFF["2026-12-" + String(d).padStart(2, "0")] = "No school — Winter break";
OFF["2027-01-01"] = "No school — Winter break";
const pad = n => String(n).padStart(2, "0");
/* units: [{unit, name, lessons:[title…]}]; anchor: the day the anchor unit's first lesson falls on */
function build(meta, units, anchorUnit, anchorDay, unbuilt, lastBuilt){
  const all = days("2026-08-10", "2027-01-29", OFF);
  const cls = all.filter(x => !x.off).map(x => x.k);
  const before = units.slice(0, units.findIndex(u => u.unit === anchorUnit)).reduce((n, u) => n + u.lessons.length + 2, 0);
  let i = cls.indexOf(anchorDay) - before;
  if (i < 0) throw new Error("does not fit: " + i);
  const byDay = {};
  for (const u of units){
    let num = 1;
    u.lessons.forEach(t => {
      const code = Array.isArray(t) ? t[1] : u.unit + "." + pad(num), title = Array.isArray(t) ? t[0] : t;
      num = Array.isArray(t) ? +t[1].split("+").pop() + 1 : num + 1;
      const d = cls[i++];
      const o = { date: d, kind: "lesson", label: title, code, unit: u.unit };
      if (d <= lastBuilt && unbuilt.indexOf(code) === -1) o.slides = "slides/" + code.replace("+", "-") + "/";
      byDay[d] = o;
    });
    byDay[cls[i++]] = { date: cls[i - 1], kind: "review", label: "Unit " + u.unit + " review day", unit: u.unit };
    byDay[cls[i++]] = { date: cls[i - 1], kind: "test", label: "Unit " + u.unit + " Test", unit: u.unit };
    if (i >= cls.length) break;
  }
  const out = [];
  for (const x of all){
    if (x.off) out.push({ date: x.k, kind: "no-class", label: x.off, noSchool: true });
    else if (byDay[x.k]) out.push(byDay[x.k]);
  }
  return Object.assign({ v: 1, asOf: "2026-11-25" }, meta, { units: units.map(u => ({ unit: u.unit, name: u.name })), days: out });
}
const M7U = [
  { unit: 1, name: "Proportional Relationships", lessons: ["Ratios and Unit Rates", "Unit Rates With Fractions", "Identifying Proportional Relationships in Tables", "Proportional Relationships in Graphs", "The Constant of Proportionality", "Writing Equations for Proportional Relationships"] },
  { unit: 2, name: "Percent Problems", lessons: ["Percent of a Number", "Percent Increase and Decrease", "Markups and Markdowns", "Simple Interest", "Percent Error"] },
  { unit: 3, name: "Adding and Subtracting Rational Numbers", lessons: ["Rational Numbers on the Number Line", "Adding Integers", "Adding Rational Numbers", "Subtracting Integers", "Subtracting Rational Numbers", "Distance Between Two Points"] },
  { unit: 4, name: "Multiplying and Dividing Rational Numbers", lessons: ["Multiplying Integers", "Multiplying Rational Numbers", "Dividing Integers", "Dividing Rational Numbers", ["Terminating and Repeating Decimals", "4.05+06"]] },
  { unit: 5, name: "Order of Operations", lessons: ["Order of Operations With Rational Numbers", "Absolute Value in Expressions", "Exponents With Rational Bases", "Multi-Step Problems With Rational Numbers"] },
  { unit: 6, name: "Expressions", lessons: ["Writing Expressions", "Combining Like Terms", "The Distributive Property", "Factoring Linear Expressions", "Equivalent Expressions", "Rewriting Expressions in Context"] },
  { unit: 7, name: "Geometry: Scale Drawings", lessons: ["Scale Factor", "Scale Drawings", "Using a Scale to Find Lengths", "Redrawing at a Different Scale", "Scale and Area"] },
  { unit: 8, name: "Circles", lessons: ["Parts of a Circle", "Circumference", "Area of a Circle", "Composite Figures With Circles", "Circle Problems in Context"] },
  { unit: 9, name: "Probability", lessons: ["Likelihood and Probability", "Theoretical Probability", "Experimental Probability", "Comparing Theoretical and Experimental Probability", "Simulations"] },
  { unit: 10, name: "Equations and Inequalities", lessons: ["Solving One-Step Equations", "Solving Two-Step Equations", "Solving Equations Involving the Distributive Property", "Solving Real-World Problems With Two-Step Equations", ["Writing and Solving Two-Step Equations From Real-World Contexts", "10.05+06"]] },
  { unit: 13, name: "Numerical and Categorical Data", lessons: ["Effects of Outliers", ["Justifying and Choosing Measures of Center and Spread", "13.02+03"], "Comparing Two Populations", "Random Samples", "Making Inferences From Samples"] }
];
const A7U = [
  { unit: 1, name: "Rational Numbers", lessons: ["Rational and Irrational Numbers", "Repeating Decimals as Fractions", "Square and Cube Roots", "Estimating Irrational Numbers", "Comparing Real Numbers", "Operations With Rational Numbers", "Multi-Step Rational Number Problems"] },
  { unit: 2, name: "Exponents and Scientific Notation", lessons: ["Integer Exponents", "Properties of Exponents", "Zero and Negative Exponents", "Scientific Notation", "Operations in Scientific Notation", "Comparing Very Large and Very Small Numbers"] },
  { unit: 3, name: "Proportional Relationships and Percent", lessons: ["Constant of Proportionality", "Proportional Graphs", "Percent Change", "Markups, Discounts and Tax", "Simple and Compound Interest"] },
  { unit: 4, name: "Expressions and Equations", lessons: ["Equivalent Expressions", "Multi-Step Equations", "Equations With Variables on Both Sides", "Equations With No Solution or Infinitely Many", "Writing Equations From Contexts", "Linear Inequalities"] },
  { unit: 5, name: "Functions", lessons: ["What Is a Function?", "Representing Functions", "Comparing Functions", "Linear and Nonlinear Functions", "Describing Graphs"] },
  { unit: 6, name: "Relationships in Triangles", lessons: ["Angle Relationships", "Triangle Angle Sum", "Exterior Angles", "Similar Figures", "Coordinate-Plane Problems; Perimeter", ["Similar Triangles; Indirect Measurement", "6.06+07"]] },
  { unit: 7, name: "Slope and Linear Equations", lessons: ["Rate of Change", "Slope From a Graph", "Slope From Two Points", "Slope-Intercept Form", "Graphing Lines", "Writing Linear Equations"] },
  { unit: 8, name: "Systems of Linear Equations", lessons: ["Solutions of a System", "Solving Systems by Graphing", "Solving Systems by Substitution", "Systems in Context", "Systems With No or Infinitely Many Solutions"] }
];
const M7 = build({ course: "m7", code: "M7", name: "Grade 7 Math", periods: [2, 4, 5] }, M7U, 13, "2026-11-30", ["13.02+03", "13.05"], "2026-12-04");
const A7 = build({ course: "a7", code: "A7", name: "Grade 7 Accelerated", periods: [1, 3] }, A7U, 8, "2026-11-30", ["8.03"], "2026-12-03");
const on = (C, d) => C.days.find(x => x.date === d);
const DK = "2026-11-30";

const DECK = '<!DOCTYPE html><title>Slides stub</title><body><h1 id="where"></h1><p id="born"></p>' +
  '<script>document.getElementById("where").textContent = location.pathname; document.getElementById("born").textContent = String(Date.now()) + "-" + Math.random();</script>';
/* the board with one Slides card already on it (no deck of its own: Today's lesson is on) */
const seeded = (dh, extra) => {
  const m = /<script id="deckhand-config"[^>]*>([\s\S]*?)<\/script>/.exec(dh.SRC);
  const c = JSON.parse(m[1]);
  c.scenes[0].widgets = c.scenes[0].widgets.concat([Object.assign({ type: "embed", x: 50, y: 4, w: 48, h: 72, label: "Slides", url: "" }, extra || {})]);
  return dh.inject(dh.SRC, JSON.stringify(c));
};
const site = async (page, baseURL, cfgText, cal) => {
  const C = cal || { m7: M7, a7: A7 };
  await page.route("**/m7/schedule.json", r => r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(C.m7) }));
  await page.route("**/a7/schedule.json", r => r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(C.a7) }));
  await page.route(/\/(m7|a7)\/slides\//, r => r.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: DECK }));
  if (cfgText) await page.route(baseURL + "Deckhand.html", r => r.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: cfgText }));
};
const calendarsIn = (page, name) => expect.poll(() => page.evaluate(() => { try { return JSON.parse(localStorage.getItem("deckhand.lessons")).courses.on.name; } catch (e) { return null; } }), { timeout: 8000 }).toBe(name || "Grade 7 Math");
const boot = async (page, dh, hash, name) => {
  await dh.openAt(hash); await dh.launch();
  await calendarsIn(page, name);
  await page.evaluate(() => window.Deckhand.lessonPick.holdMs(0));      // (the double-tap guard has its own test, in v766)
};
const again = async (page, dh, hash) => {
  await dh.reopen(hash); await dh.launch();
  await calendarsIn(page);
  await page.evaluate(() => window.Deckhand.lessonPick.holdMs(0));
};
const embSrc = page => page.evaluate(() => { const f = document.querySelector(".w-embed .embFrame"); return f && !f.hidden ? f.getAttribute("src") : null; });
const staged = page => page.evaluate(() => { const f = window.Deckhand.canvas.focused(); return f ? (f._entry && f._entry.type) : null; });
const stageIt = async page => { await page.evaluate(() => document.querySelector(".w-embed .wFocus").click()); await expect.poll(() => staged(page)).toBe("embed"); };
const picked = page => page.evaluate(() => { try { return JSON.parse(localStorage.getItem("deckhand.lessonPick")); } catch (e) { return "unreadable"; } });
const noSlidesSaved = page => page.evaluate(() => JSON.stringify(window.Deckhand.config).indexOf("/slides/") === -1);
const row = (page, d) => page.locator('#lsPop .lsRow[data-d="' + d + '"]');
const toast = page => page.evaluate(() => { const t = document.getElementById("undoToast"); if (!t || t.hidden) return null; const b = t.querySelector("button"); return t.querySelector("span").textContent + (b.hidden ? "" : " [" + b.textContent + "]"); });
const dropToast = page => page.evaluate(() => { const t = document.getElementById("undoToast"); if (t) t.hidden = true; });   // (as if its time ran out)
const shown = (page, label, dk) => page.evaluate(([l, d]) => window.Deckhand.pacing.shownFor(l, d), [label, dk]);
const courses = page => page.evaluate(() => [...document.querySelectorAll("#lsPop .lsC")].map(b => b.textContent + (b.getAttribute("aria-pressed") === "true" ? "*" : "")));
const chips = page => page.evaluate(() => { const s = document.querySelector("#lsPop .lsUnits"); return s && !s.hidden ? [...s.querySelectorAll(".lsU")].map(b => b.textContent + (b.getAttribute("aria-pressed") === "true" ? "*" : "")) : null; });
const pressedChip = page => page.evaluate(() => { const b = document.querySelector('#lsPop .lsU[aria-pressed="true"]'); return b ? b.textContent : null; });
const course = (page, name) => page.locator("#lsPop .lsC", { hasText: name }).click();
/* the line is in the list's window, under the unit's stuck heading */
const inView = (page, d) => page.evaluate(d => {
  const b = document.querySelector("#lsPop .lsBody"), r = document.querySelector('#lsPop .lsRow[data-d="' + d + '"]');
  if (!b || !r) return "missing";
  const br = b.getBoundingClientRect(), rr = r.getBoundingClientRect();
  const stuck = [...b.querySelectorAll(".lsUnit")].map(h => h.getBoundingClientRect()).filter(h => Math.abs(h.top - br.top) < 2).reduce((m, h) => Math.max(m, h.bottom), br.top);
  return rr.top >= stuck - 1 && rr.bottom <= br.bottom + 1 ? true : JSON.stringify({ row: [rr.top, rr.bottom], stuck, body: [br.top, br.bottom] });
}, d);
const settleDown = async page => { await page.waitForTimeout(400); await page.evaluate(() => { window.Deckhand.settle.reset(); window.Deckhand.canvas.unfocus(); }); };

test.describe("v7.67 the lesson browser", () => {
  test("@http HOWL Time, 11:25: the card offers Pick a lesson and the stage offers Lesson; both courses and their units; a chip jumps to its unit; a lesson is up for now (never stored), Keep for today is offered, and Done with puts it away", async ({ page, dh, baseURL }) => {
    await site(page, baseURL, seeded(dh));
    await boot(page, dh, "#t=2026-11-30T11:25");
    ok((await page.evaluate(() => window.Deckhand.pacing.roomKey())) === "in:HOWL Time", "not HOWL Time");
    await expect(page.locator(".w-embed .embEmpty")).toBeVisible();
    await expect(page.locator(".w-embed .embPick")).toBeVisible();
    expect(await page.evaluate(() => window.Deckhand.pacing.courseList())).toEqual([{ course: "on", src: "m7", name: "Grade 7 Math" }, { course: "acc", src: "a7", name: "Grade 7 Accelerated" }]);
    await stageIt(page);
    ok(await offered(page, "lessonStageBtn"), "Lesson not offered on the stage in HOWL Time");
    await stageBtn(page, "lessonStageBtn");
    await expect(page.locator("#lsPop")).toBeVisible();
    await expect(page.locator("#lsPop .lsName")).toBeHidden();
    await expect(page.locator("#lsPop .lsCourses")).toBeVisible();
    expect(await courses(page)).toEqual(["Grade 7 Math*", "Grade 7 Accelerated"]);   // no class, no look: the first course
    expect((await chips(page)).map(c => c.replace("*", ""))).toEqual(["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "13"]);   // the calendar's order
    await expect(page.locator("#lsPop .lsBack")).toBeHidden();
    await expect(page.locator("#lsPop .lsFoot")).toBeHidden();
    // today's own line for the course is marked (only to say so); nothing is filled: nothing of it is up
    ok(await row(page, DK).locator(".lsNow").isVisible(), "the course's day is not marked Today");
    ok((await page.locator('#lsPop .lsRow[aria-pressed="true"]').count()) === 0, "a line is filled with nothing up");
    ok((await inView(page, DK)) === true, "the sheet did not open at today's line");
    // a chip jumps to its unit: the unit's first lesson right under its heading, and the chip pressed
    await page.click('#lsPop .lsU[data-unit="9"]');
    const first9 = M7.days.find(x => x.unit === 9).date;
    expect(await inView(page, first9)).toBe(true);
    expect(await page.evaluate(d => { const r = document.querySelector('#lsPop .lsRow[data-d="' + d + '"]'), b = document.querySelector("#lsPop .lsBody"); return Math.round(r.getBoundingClientRect().top - b.getBoundingClientRect().top); }, first9))
      .toBe(await page.evaluate(() => document.querySelectorAll("#lsPop .lsUnit")[1].offsetHeight));
    await page.waitForTimeout(450);
    expect(await pressedChip(page)).toBe("9");
    // a lesson of unit 10: up for now
    const l = on(M7, "2026-11-13");
    await page.click('#lsPop .lsU[data-unit="10"]');
    await row(page, l.date).click();
    await expect(page.locator("#lsPop")).toBeHidden();
    await expect.poll(() => embSrc(page)).toBe(baseURL + "m7/" + l.slides);
    await expect(page.frameLocator(".w-embed .embFrame").locator("#where")).toHaveText("/m7/" + l.slides);
    expect(await toast(page)).toBe(l.code + " up for now [Keep for today]");
    expect(await picked(page)).toBe(null);
    ok(await noSlidesSaved(page), "the look was written into the board's config");
    await dh.flush();
    ok(JSON.stringify(await dh.stored()).indexOf("/slides/") === -1, "the look reached the device copy of the board");
    expect(await page.evaluate(() => window.Deckhand.pacing.looking())).toEqual({ course: "on", src: "m7", d: l.date, tag: l.code, label: l.label, url: baseURL + "m7/" + l.slides });
    const s = await shown(page, "HOWL Time", DK);
    ok(s.how === "look" && s.tag === l.code && s.off === 0, "shownFor: " + JSON.stringify(s));
    expect((await shown(page, null, DK)).how).toBe("look");
    await page.click("#stageMoreBtn");
    await expect(page.locator("#lessonStageBtn .stageSub")).toHaveText(l.code + " · for now");
    await page.click("#lessonStageBtn");
    // the sheet again: Done with …, the line filled, the course the look's
    await expect(page.locator("#lsPop .lsBack")).toHaveText("Done with " + l.code);
    await expect(row(page, l.date)).toHaveAttribute("aria-pressed", "true");
    expect(await courses(page)).toEqual(["Grade 7 Math*", "Grade 7 Accelerated"]);
    ok((await inView(page, l.date)) === true, "the line that is up is not in view");
    await page.click("#lsPop .lsBack");
    await expect(page.locator("#lsPop")).toBeHidden();
    await expect.poll(() => embSrc(page)).toBe(null);
    await expect(page.locator(".w-embed .embEmpty")).toBeVisible();
    await expect(page.locator(".w-embed .embPick")).toBeVisible();
    expect(await page.evaluate(() => window.Deckhand.pacing.looking())).toBe(null);
    expect(await shown(page, "HOWL Time", DK)).toBe(null);
    expect(await picked(page)).toBe(null);
  });

  test("@http a look ends at the bell with nobody touching anything: HOWL Time → 3rd, the frame is 3rd period's own lesson", async ({ page, dh, baseURL }) => {
    await site(page, baseURL, seeded(dh));
    await boot(page, dh, "#t=2026-11-30T11:40");
    await page.click(".w-embed .embPick");
    await course(page, "Grade 7 Accelerated");
    expect(await courses(page)).toEqual(["Grade 7 Math", "Grade 7 Accelerated*"]);
    expect((await chips(page)).map(c => c.replace("*", ""))).toEqual(["1", "2", "3", "4", "5", "6", "7", "8"]);
    ok((await inView(page, DK)) === true, "a course switch does not place the list like a fresh open");
    const l = on(A7, "2026-12-01");
    await row(page, l.date).click();
    await expect.poll(() => embSrc(page)).toBe(baseURL + "a7/" + l.slides);
    expect(await toast(page)).toBe(l.code + " up for now [Keep for today]");
    await page.evaluate(() => window.Deckhand.shiftClock(7 * 60000));     // 11:47, 3rd period (accelerated)
    await settleDown(page);
    await expect.poll(() => embSrc(page), { timeout: 9000 }).toBe(baseURL + "a7/" + on(A7, DK).slides);
    expect(await page.evaluate(() => window.Deckhand.pacing.looking())).toBe(null);
    expect((await shown(page, "3rd", DK)).how).toBe("calendar");
    expect(await picked(page)).toBe(null);
  });

  test("@http in a Grade 7 Math class: Accelerated is a switch away and its lesson is a look; Grade 7 Math's own choice is untouched, and its line in effect ends the look", async ({ page, dh, baseURL }) => {
    await site(page, baseURL, seeded(dh));
    await boot(page, dh, "#t=2026-11-30T14:30");                         // 2nd period (on-level)
    const mine = on(M7, "2026-11-16");
    ok(await page.evaluate(d => !!window.Deckhand.pacing.pick("2nd", "2026-11-30", d), mine.date), "pick");
    const before = await picked(page);
    expect(before).toEqual({ v: 1, courses: { on: { d: DK, pick: mine.date, slides: mine.slides } } });
    await expect.poll(() => embSrc(page)).toBe(baseURL + "m7/" + mine.slides);
    await page.click(".w-embed .wEdit");
    await expect(page.locator(".w-embed .embLs")).toHaveText(mine.code + " ▾");
    await page.click(".w-embed .embLs");
    expect(await courses(page)).toEqual(["Grade 7 Math*", "Grade 7 Accelerated"]);   // the room's own course first
    await expect(row(page, mine.date)).toHaveAttribute("aria-pressed", "true");
    await course(page, "Grade 7 Accelerated");
    ok((await page.locator('#lsPop .lsRow[aria-pressed="true"]').count()) === 0, "a line of the other course is filled");
    await expect(page.locator("#lsPop .lsFoot")).toBeHidden();
    const l = on(A7, "2026-11-16");
    await row(page, l.date).click();
    await expect.poll(() => embSrc(page)).toBe(baseURL + "a7/" + l.slides);
    await expect(page.locator(".w-embed .embLs")).toHaveText(l.code + " ▾");
    expect(await toast(page)).toBe(l.code + " up for now [Keep for today]");
    expect(await picked(page)).toEqual(before);
    expect((await page.evaluate(() => window.Deckhand.pacing.browse("on", "2nd", "2026-11-30"))).rows.filter(r => r.cur).map(r => r.d)).toEqual([mine.date]);
    await dropToast(page);
    // the sheet again: the look's course; Grade 7 Math's line in effect is not filled (the look is up)
    await page.click(".w-embed .embLs");
    expect(await courses(page)).toEqual(["Grade 7 Math", "Grade 7 Accelerated*"]);
    await expect(page.locator("#lsPop .lsBack")).toHaveText("Done with " + l.code);
    await course(page, "Grade 7 Math");
    await expect(row(page, mine.date)).toHaveAttribute("aria-pressed", "false");
    await expect(page.locator("#lsPop .lsFoot")).toBeHidden();
    await row(page, mine.date).click();
    await expect(page.locator("#lsPop")).toBeHidden();
    await expect.poll(() => embSrc(page)).toBe(baseURL + "m7/" + mine.slides);
    expect(await toast(page)).toBe(null);
    expect(await picked(page)).toEqual(before);
    expect(await page.evaluate(() => window.Deckhand.pacing.looking())).toBe(null);
    // another line of the room's own course: a look ends and the pick flow is as it was
    await page.click(".w-embed .embLs");
    await course(page, "Grade 7 Accelerated");
    await row(page, l.date).click();
    await dropToast(page);
    await page.click(".w-embed .embLs");
    await course(page, "Grade 7 Math");
    const other = on(M7, "2026-11-17");
    await row(page, other.date).click();
    await expect.poll(() => embSrc(page)).toBe(baseURL + "m7/" + other.slides);
    expect(await toast(page)).toMatch(new RegExp("^" + other.code.replace(".", "\\.") + " for today \\[Stay \\d+ days behind\\]$"));   // (the v7.66 offer, unchanged)
    expect((await picked(page)).courses.on.pick).toBe(other.date);
    expect(await page.evaluate(() => window.Deckhand.pacing.looking())).toBe(null);
  });

  test("@http Keep for today stores the lesson for that course (Undo puts back what was there); its class later that day shows it; the course's own lesson for today offers no Keep", async ({ page, dh, baseURL }) => {
    await site(page, baseURL, seeded(dh));
    await boot(page, dh, "#t=2026-11-30T11:25");
    // the course's own lesson for today: nothing to keep
    await page.click(".w-embed .embPick");
    await course(page, "Grade 7 Accelerated");
    await row(page, DK).click();
    expect(await toast(page)).toBe(on(A7, DK).code + " up for now");
    await expect.poll(() => embSrc(page)).toBe(baseURL + "a7/" + on(A7, DK).slides);
    // another
    await page.click(".w-embed .wEdit");
    await page.click(".w-embed .embLs");
    expect(await courses(page)).toEqual(["Grade 7 Math", "Grade 7 Accelerated*"]);
    const l = on(A7, "2026-11-18");
    await row(page, l.date).click();
    expect(await toast(page)).toBe(l.code + " up for now [Keep for today]");
    await page.click("#undoToast button");
    expect(await toast(page)).toBe(l.code + " for Grade 7 Accelerated today [Undo]");
    expect(await picked(page)).toEqual({ v: 1, courses: { acc: { d: DK, pick: l.date, slides: l.slides } } });
    expect((await shown(page, "3rd", DK)).how).toBe("look");             // (the look is still up for now)
    await page.click("#undoToast button");
    expect(await picked(page)).toBe(null);
    // keep it, and a pick that was there before comes back on Undo
    const was = on(A7, "2026-11-12");
    await page.evaluate(d => window.Deckhand.pacing.pickCourse("acc", "2026-11-30", d), was.date);
    await page.click(".w-embed .embLs");
    await expect(row(page, l.date)).toHaveAttribute("aria-pressed", "true");   // (the look is still up: its line is the one that is up)
    await page.click("#lsPop .lsBack");
    await expect.poll(() => embSrc(page)).toBe(null);                    // HOWL Time: back to the empty card
    await page.click(".w-embed .embLs");
    await row(page, l.date).click();
    await page.click("#undoToast button");
    expect((await picked(page)).courses.acc.pick).toBe(l.date);
    await page.click("#undoToast button");
    expect(await picked(page)).toEqual({ v: 1, courses: { acc: { d: DK, pick: was.date, slides: was.slides } } });
    await page.click(".w-embed .embLs");
    await page.click("#lsPop .lsBack");
    await page.click(".w-embed .embLs");
    await row(page, l.date).click();
    await page.click("#undoToast button");
    expect(await picked(page)).toEqual({ v: 1, courses: { acc: { d: DK, pick: l.date, slides: l.slides } } });
    ok(await noSlidesSaved(page), "a kept lesson reached the board's config");
    // 3rd period, the same day (the look is memory: a reopened board has none; the kept lesson is the course's)
    await again(page, dh, "#t=2026-11-30T11:50");
    expect(await page.evaluate(() => window.Deckhand.pacing.looking())).toBe(null);
    await expect.poll(() => embSrc(page)).toBe(baseURL + "a7/" + l.slides);
    expect((await shown(page, "3rd", DK)).how).toBe("pick");
    expect((await shown(page, "4th", DK)).how).toBe("calendar");
  });

  test("@http a lesson with no slides is listed, dimmed, reads No slides and cannot be chosen — not by a tap, not by look() or pickCourse()", async ({ page, dh, baseURL }) => {
    await site(page, baseURL, seeded(dh));
    await boot(page, dh, "#t=2026-11-30T11:25");
    await page.click(".w-embed .embPick");
    const u = on(M7, "2026-12-01");
    ok(u.code === "13.02+03" && !u.slides, "the calendar");
    const r = row(page, u.date);
    await expect(r).toBeDisabled();
    await expect(r).toHaveClass(/lsNone/);
    await expect(r.locator(".lsNo")).toHaveText("No slides");
    await expect(r.locator(".lsTag")).toHaveText("13.02+03");
    ok((await r.locator(".lsDate").count()) === 0, "a date where it says No slides");
    expect(await page.evaluate(() => getComputedStyle(document.querySelector("#lsPop .lsRow.lsNone .lsLbl")).opacity)).toBe("0.55");
    await r.click({ force: true });
    await expect(page.locator("#lsPop")).toBeVisible();
    const L = await page.evaluate(() => window.Deckhand.pacing.browse("on", "HOWL Time", "2026-11-30"));
    expect(L.rows.find(x => x.d === "2026-12-01")).toEqual({ d: "2026-12-01", tag: "13.02+03", label: u.label, unit: 13, unitName: "Numerical and Categorical Data",
      lesson: false, built: false, today: false, cur: false, on: false });
    ok(L.mine === false && L.how === "calendar" && L.keep === false && L.canKeep === false && L.words === "" && L.look === null, "not the room's course: " + JSON.stringify(L).slice(0, 200));
    ok(L.rows.filter(x => x.kind === "review" || /review day|Test$/.test(x.label)).length === 0, "a review or a test day listed for another course");
    const res = await page.evaluate(() => { const P = window.Deckhand.pacing; return [P.look("on", "2026-12-01"), P.pickCourse("on", "2026-11-30", "2026-12-01"), P.look("on", "2026-12-07"), P.look("nope", "2026-11-30"), P.look("__proto__", "2026-11-30"), P.look("on", "2026-02-30"), P.pickCourse("acc", "2026-11-30", "2026-12-02"), P.looking(), localStorage.getItem("deckhand.lessonPick")]; });
    expect(res).toEqual([false, false, false, false, false, false, false, null, null]);
  });

  test("@http unit chips: one per unit in the calendar's order; the pressed chip follows a scroll by hand; a tapped chip stays pressed where its unit cannot reach the top", async ({ page, dh, baseURL }) => {
    await site(page, baseURL, seeded(dh));
    await boot(page, dh, "#t=2026-11-30T11:25");
    const L = await page.evaluate(() => window.Deckhand.pacing.browse("on", null, "2026-11-30"));
    expect(L.units.map(u => u.unit)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 13]);   // (not "1, 10, 13, 2…", not numbers by size: by the calendar)
    expect(L.units[10]).toEqual({ unit: 13, name: "Numerical and Categorical Data" });
    await page.click(".w-embed .embPick");
    await expect(page.locator('#lsPop .lsU[data-unit="13"]')).toHaveAttribute("aria-label", "Unit 13 · Numerical and Categorical Data");
    // every chip is a 44 px target and the strip stays inside the sheet
    const geo = await page.evaluate(() => { const p = document.getElementById("lsPop").getBoundingClientRect();
      return [...document.querySelectorAll("#lsPop .lsU")].map(b => { const r = b.getBoundingClientRect(); return r.width >= 44 && r.height >= 44 && r.left >= p.left && r.right <= p.right; }); });
    ok(geo.every(Boolean), "a chip is small or outside the sheet: " + JSON.stringify(geo));
    // by hand: the wheel over the list
    const box = await page.locator("#lsPop .lsBody").boundingBox();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.wheel(0, -100000);
    await expect.poll(() => pressedChip(page)).toBe("1");
    await page.mouse.wheel(0, 100000);
    await expect.poll(() => pressedChip(page)).not.toBe("1");
    const atBottom = await pressedChip(page);
    // the last unit cannot reach the top: its chip stays pressed after a tap
    await page.click('#lsPop .lsU[data-unit="13"]');
    await page.waitForTimeout(500);
    expect(await pressedChip(page)).toBe("13");
    await page.click('#lsPop .lsU[data-unit="4"]');
    await page.waitForTimeout(500);
    expect(await pressedChip(page)).toBe("4");
    ok((await inView(page, M7.days.find(x => x.unit === 4).date)) === true, "unit 4's first lesson is not in view");
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.wheel(0, 100000);
    await expect.poll(() => pressedChip(page)).toBe(atBottom);
    ok(atBottom !== null, "nothing pressed at the bottom");
  });

  test("@http one course with slides: its name, no switch; fewer than two units: no strip", async ({ page, dh, baseURL }) => {
    const m7 = JSON.parse(JSON.stringify(M7)), a7 = JSON.parse(JSON.stringify(A7));
    m7.days = m7.days.filter(x => x.unit === 13 || x.kind === "no-class");
    a7.days.forEach(x => { delete x.slides; });
    await site(page, baseURL, seeded(dh), { m7, a7 });
    await boot(page, dh, "#t=2026-11-30T11:25");
    expect(await page.evaluate(() => window.Deckhand.pacing.courseList())).toEqual([{ course: "on", src: "m7", name: "Grade 7 Math" }]);
    await page.click(".w-embed .embPick");
    await expect(page.locator("#lsPop .lsName")).toBeVisible();
    await expect(page.locator("#lsPop .lsName")).toHaveText("Grade 7 Math");
    await expect(page.locator("#lsPop .lsCourses")).toBeHidden();
    expect(await chips(page)).toBe(null);
    await page.click("#lsPop .lsX");
    // in an accelerated class (no slides for its course) the sheet is Grade 7 Math's, as a look
    await again(page, dh, "#t=2026-11-30T11:50");
    await page.click(".w-embed .embPick");
    await expect(page.locator("#lsPop .lsName")).toHaveText("Grade 7 Math");
    await row(page, DK).click();
    expect(await toast(page)).toBe("13.01 up for now");                  // Grade 7 Math's own lesson today: nothing to keep
    expect((await shown(page, "3rd", DK)).how).toBe("look");
  });

  test("@http a period with no course (6th), after school and a weekend all offer the list; a look set after school lasts the evening; the names come from the calendar or the folder", async ({ page, dh, baseURL }) => {
    const a7 = JSON.parse(JSON.stringify(A7)); delete a7.name;
    await site(page, baseURL, seeded(dh), { m7: M7, a7 });
    await boot(page, dh, "#t=2026-11-30T09:30");
    ok((await page.evaluate(() => window.Deckhand.pacing.roomKey())) === "in:6th", "not 6th");
    await expect(page.locator(".w-embed .embPick")).toBeVisible();
    expect((await page.evaluate(() => window.Deckhand.pacing.courseList())).map(c => c.name)).toEqual(["Grade 7 Math", "A7"]);
    await page.click(".w-embed .embPick");
    expect(await courses(page)).toEqual(["Grade 7 Math*", "A7"]);
    await page.click("#lsPop .lsX");
    // after school: the next class is tomorrow's 6th
    await again(page, dh, "#t=2026-11-30T16:30");
    ok((await page.evaluate(() => window.Deckhand.pacing.roomKey())) === "out:6th", "not after school");
    await expect(page.locator(".w-embed .embPick")).toBeVisible();
    await page.click(".w-embed .embPick");
    expect(await courses(page)).toEqual(["Grade 7 Math*", "A7"]);
    const l = on(M7, "2026-12-02");
    await row(page, l.date).click();
    await expect.poll(() => embSrc(page)).toBe(baseURL + "m7/" + l.slides);
    await page.evaluate(() => window.Deckhand.shiftClock(3 * 3600000));   // 7:30 in the evening: still today, still after school
    await page.waitForTimeout(5600);                                      // (a tick of the card)
    expect(await embSrc(page)).toBe(baseURL + "m7/" + l.slides);
    await page.evaluate(() => window.Deckhand.shiftClock(5 * 3600000));   // 12:30 at night: another day
    await expect.poll(() => embSrc(page), { timeout: 9000 }).toBe(null);
    expect(await page.evaluate(() => window.Deckhand.pacing.looking())).toBe(null);
    // a weekend: the next class is Monday's (accelerated): its course is the room's
    await again(page, dh, "#t=2026-12-05T12:00");
    await expect(page.locator(".w-embed .embPick")).toBeVisible();
    await page.click(".w-embed .embPick");
    expect(await courses(page)).toEqual(["Grade 7 Math", "A7*"]);
    ok((await page.locator("#lsPop .lsRow .lsLbl", { hasText: "No class today" }).count()) === 1, "the weekend's own line");
  });

  test("@http what is stored never makes a look, and junk never throws", async ({ page, dh, baseURL }) => {
    await site(page, baseURL, seeded(dh));
    await boot(page, dh, "#t=2026-11-30T11:25");
    const tries = ["not json", "{}", "null", "[]", JSON.stringify({ v: 1, courses: { on: { d: DK, pick: "2026-11-13", slides: on(M7, "2026-11-13").slides } } }),
      JSON.stringify({ v: 1, look: { course: "on", d: "2026-11-13" }, courses: {} }), '{"v":1,"courses":{"__proto__":{"d":"2026-11-30","pick":"2026-11-13"}}}'];
    for (const t of tries){
      const r = await page.evaluate(v => { localStorage.setItem("deckhand.lessonPick", v); const P = window.Deckhand.pacing;
        const L = P.browse("on", "HOWL Time", "2026-11-30");
        return [P.looking(), P.shownFor("HOWL Time", "2026-11-30"), L && L.look, L && L.rows.filter(x => x.on).length, P.canBrowse()]; }, t);
      expect(r).toEqual([null, null, null, 0, true]);
    }
    // nor does a broken copy of the calendars (the list is simply not there)
    const bad = ["not json", JSON.stringify({ v: 1, courses: { on: { src: "m7", periods: "x", days: "x" }, acc: 5 } }), JSON.stringify({ v: 1, courses: { on: { src: "m7", periods: [2], days: [null, 4, { d: "2026-11-30", kind: "lesson", slides: "../x/" }] } } })];
    for (const b of bad){
      const r = await page.evaluate(v => { localStorage.setItem("deckhand.lessons", v); const P = window.Deckhand.pacing;
        return [P.courseList(), P.canBrowse(), P.browse("on", "2nd", "2026-11-30"), P.look("on", "2026-11-30"), P.looking(), P.pickCourse("on", "2026-11-30", "2026-11-13")]; }, b);
      expect(r).toEqual([[], false, null, false, null, false]);
    }
  });

  test("file://: still nothing — no button, no Lesson on the stage, no courses, no look", async ({ page, dh }) => {
    await dh.openAt("#t=2026-11-30T11:25");
    await dh.launch();
    await dh.addW("addEmbedBtn"); await page.keyboard.press("Escape");
    await expect(page.locator(".w-embed .embPick")).toBeHidden();
    await page.click(".w-embed .wEdit");
    await expect(page.locator(".w-embed .embLs")).toBeHidden();
    await stageIt(page);
    ok(!(await offered(page, "lessonStageBtn")), "Lesson offered on file://");
    const r = await page.evaluate(() => { const P = window.Deckhand.pacing; return [P.courseList(), P.canBrowse(), P.browse("on", null, "2026-11-30"), P.look("on", "2026-11-30"), P.looking(), P.pickCourse("on", "2026-11-30", "2026-11-13"), localStorage.getItem("deckhand.lessonPick")]; });
    expect(r).toEqual([[], false, null, false, null, false, null]);
    await page.evaluate(() => document.querySelector(".w-embed")._entry.api.pickLesson());
    ok(!(await page.evaluate(() => window.Deckhand.lessonPick.isOpen())), "the sheet opened");
  });

  test("@http a course with no lesson today (its review day) opens on its most recent lesson, not back in August", async ({ page, dh, baseURL }) => {
    await site(page, baseURL, seeded(dh));
    await boot(page, dh, "#t=2026-11-19T11:25");                         // Thursday, HOWL Time: Grade 7 Math's Unit 10 review day
    expect(on(M7, "2026-11-19").kind).toBe("review");
    await page.click(".w-embed .embPick");
    await expect(page.locator("#lsPop")).toBeVisible();
    await course(page, "Grade 7 Math");
    expect(await pressedChip(page)).toBe("10");
    const last = M7.days.filter(x => x.kind === "lesson" && x.date <= "2026-11-19").pop();
    ok(last.unit === 10 && (await inView(page, last.date)) === true, "Unit 10's last lesson is not in view: " + JSON.stringify(last));
    ok((await inView(page, M7.days.find(x => x.kind === "lesson").date)) !== true, "the list opened at the start of the year");
  });
});
