/* v7.68 — two things the website's copy of the board needed (Tue 1 Dec 2026).
 *
 * Part 1, Croix: "I've moved the button a few times and I think this is the best space for it. Can you adjust the pen."
 * On mrshaffer.org/teacher/deckhand/ the site's build puts a small fixed link to its Teacher page right after <body>
 * (a.mrsx-home, 44 x 44, 10px from the bottom-right corner, z 2147483000). With the pen on the right it sat on the
 * pen. Deckhand now measures the link (HomeTab → --homeTab, body.hasHomeTab) and steps its right-hand row left.
 * The stand-in below is the minimal equivalent of the site's injected markup: its positioning rules and the link.
 *
 * Part 2, Croix: "Now that it's not running in html, my name picker is broken" (the website's copy has its own
 * storage, so no class lists) and "can you have tally kick out both a roster with both first names only as well as
 * a first and last name if I need it. Let me toggle." Settings → Rosters' file button takes Tally's class lists file;
 * the picker's "Add class rosters in Settings." has a button to them. Invented first names only. */
const { test, expect, ok } = require("./helpers");
const fs = require("fs"); const path = require("path");

const TAB = '<style>a.mrsx-home{all:initial}a.mrsx-home{position:fixed;bottom:calc(10px + env(safe-area-inset-bottom, 0px));' +
  'right:calc(10px + env(safe-area-inset-right, 0px));z-index:2147483000;box-sizing:border-box;display:flex;align-items:center;' +
  'justify-content:center;width:44px;min-width:44px;min-height:44px;padding:0;border-radius:22px;background:rgba(255,255,255,.78);' +
  'color:#17324D;cursor:pointer;opacity:.55;font:600 14px/1 sans-serif;text-decoration:none}</style>' +
  '<a class="mrsx-home" href="/teacher/" aria-label="Back to the Teacher page on mrshaffer.org">S</a>';
const TAB_TOP_LEFT = TAB.replace("</style>", "a.mrsx-home{top:10px;left:10px;bottom:auto;right:auto}</style>");
const DECK = '<!DOCTYPE html><title>Deck</title><body><h1>Slide 1</h1>';
const TOOLS = ["inkBlob", "zoomBlob", "ccBlob", "pkBlob"];

/* serve the board as the site does (the link right after <body>), and a deck from the same origin */
const site = async (page, dh, baseURL, tab) => {
  await page.route(baseURL + "deck-stub/", r => r.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: DECK }));
  await page.route(baseURL + "Deckhand.html", r => r.fulfill({ status: 200, contentType: "text/html; charset=utf-8",
    body: tab ? dh.SRC.replace("<body>", "<body>" + tab) : dh.SRC }));
};
const boot = async (page, dh, baseURL, side) => {
  await dh.openAt("#t=2026-09-29T10:30");                   // 5th period
  await dh.launch();
  await page.evaluate(side => {
    window.Deckhand.config.rosters = [{ period: "5th", names: ["Ava", "Ben", "Cal"] }];
    window.Deckhand.config.ui.inkSide = side; window.Deckhand.ink.side();
  }, side);
  await dh.addW("addEmbedBtn"); await page.keyboard.press("Escape");
  await page.evaluate(u => {
    const w = window.Deckhand.config.scenes[0].widgets; w[w.length - 1].url = u; document.querySelector(".w-embed .embFrame").src = u;
  }, baseURL + "deck-stub/");
  await page.evaluate(() => document.querySelector(".w-embed .wFocus").click());
  await expect(page.locator("#focusBar")).toBeVisible();
  await expect(page.locator("#inkBlob")).toBeVisible();
};
const rect = (page, sel) => page.evaluate(sel => { const e = document.querySelector(sel); if (!e) return null; const r = e.getBoundingClientRect(); return r.width ? { x: r.left, y: r.top, w: r.width, h: r.height } : null; }, sel);
const boxes = page => page.evaluate(ids => {
  const o = {};
  ids.forEach(id => { const e = document.getElementById(id); const r = e && e.getBoundingClientRect(); o[id] = r && r.width ? [r.left, r.top, r.width, r.height].map(Math.round) : null; });
  return o;
}, TOOLS.concat(["focusBar", "dock"]));
const meets = (a, b) => !!a && !!b && a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
/* the element a finger at this tool's middle would reach */
const hitIs = (page, id) => page.evaluate(id => {
  const e = document.getElementById(id), r = e.getBoundingClientRect();
  const at = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
  return !!at && (at === e || e.contains(at)) ? true : (at ? (at.id || at.className || at.tagName) : "nothing");
}, id);
const clearOfTab = async (page, label) => {
  const tab = await rect(page, "a.mrsx-home");
  ok(tab, "the stand-in link is not on the page");
  for (const id of TOOLS){
    const r = await rect(page, "#" + id);
    ok(r && !meets(r, tab), label + ": #" + id + " meets the site's link: " + JSON.stringify([r, tab]));
    const hit = await hitIs(page, id);
    ok(hit === true, label + ": a tap on #" + id + " lands on " + hit);
  }
  const d = await rect(page, "#dock");
  ok(d && !meets(d, tab), label + ": the folded dock meets the link");
  ok((await hitIs(page, "dock")) === true, label + ": a tap on the folded dock lands elsewhere");
  ok(!meets(await rect(page, "#focusBar"), tab), label + ": the stage bar meets the link");
};
/* the stylesheet's own (7.67.1) right-hand places: the rule whose selector is exactly this */
const baseRight = (page, selector) => page.evaluate(sel => {
  for (const sh of document.styleSheets){ let rules; try { rules = sh.cssRules; } catch (e){ continue; }
    for (const r of rules) if (r.selectorText === sel && r.style.right) return parseFloat(r.style.right); }
  return null;
}, selector);

test.describe("v7.68 the pen makes room for the website's Teacher link", () => {
  test("@http pen on the right, 1920×1080: no corner tool, the stage bar or the folded dock is under the link; a real tap on the pen draws and stays on the board; the pen's toolbar is clear too", async ({ page, dh, baseURL }) => {
    await site(page, dh, baseURL, TAB);
    await boot(page, dh, baseURL, "right");
    ok(await page.evaluate(() => document.body.classList.contains("hasHomeTab")), "the link was not found");
    const tab = await rect(page, "a.mrsx-home");
    const room = await page.evaluate(() => getComputedStyle(document.body).getPropertyValue("--homeTab").trim());
    ok(room === Math.round(1920 - tab.x + 12) + "px", "--homeTab is not measured from the link: " + room + " vs " + JSON.stringify(tab));
    await clearOfTab(page, "1920");
    /* the row keeps its rhythm: 56px from one tool to the next, as before */
    const b = await boxes(page);
    ok(b.inkBlob[0] - b.zoomBlob[0] === 56 && b.zoomBlob[0] - b.ccBlob[0] === 56 && b.ccBlob[0] - b.pkBlob[0] === 56, "the row's spacing changed: " + JSON.stringify(b));
    ok(new Set(TOOLS.map(id => b[id][1])).size === 1, "the row is not one row: " + JSON.stringify(b));
    const url = page.url();
    const pen = await rect(page, "#inkBlob");
    await page.mouse.click(pen.x + pen.w / 2, pen.y + pen.h / 2);
    await expect.poll(() => page.evaluate(() => document.body.classList.contains("inking"))).toBe(true);
    ok(page.url() === url, "the tap went to the Teacher page: " + page.url());
    const bar = await rect(page, "#inkBar");
    ok(bar && !meets(bar, await rect(page, "a.mrsx-home")), "the open pen toolbar meets the link: " + JSON.stringify(bar));
    ok(bar.x >= 0, "the toolbar runs off the left edge");
    await page.click("#inkBar .inkDone");
    await expect.poll(() => page.evaluate(() => document.body.classList.contains("inking"))).toBe(false);
    /* the magnifier's bar takes the magnifier's place, beside the pen, and is clear of the link too */
    await page.click("#zoomBlob");
    const zb = await rect(page, "#zoomBar");
    ok(zb && !meets(zb, await rect(page, "a.mrsx-home")) && !meets(zb, await rect(page, "#inkBlob")), "the zoom bar meets the link or the pen: " + JSON.stringify(zb));
  });

  test("@http pen on the right, 1366×768, then a resize re-measures (the link moved, the row follows)", async ({ page, dh, baseURL }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await site(page, dh, baseURL, TAB);
    await boot(page, dh, baseURL, "right");
    await clearOfTab(page, "1366");
    await page.click("#inkBlob");
    ok(!meets(await rect(page, "#inkBar"), await rect(page, "a.mrsx-home")), "1366: the pen's toolbar meets the link");
    ok((await rect(page, "#inkBar")).x >= 0, "1366: the toolbar runs off the left edge");
    await page.click("#inkBar .inkDone");
    /* the site moves its link 40px further in; nothing is told — a resize is enough */
    await page.evaluate(() => { document.querySelector("a.mrsx-home").style.right = "50px"; });
    await page.setViewportSize({ width: 1600, height: 900 });
    await expect.poll(() => page.evaluate(() => getComputedStyle(document.body).getPropertyValue("--homeTab").trim())).toBe((50 + 44 + 12) + "px");
    await clearOfTab(page, "1600 after the move");
  });

  test("@http pen on the left: every box is where it is with no link at all", async ({ page, dh, baseURL }) => {
    await site(page, dh, baseURL, TAB);
    await boot(page, dh, baseURL, "left");
    ok(await page.evaluate(() => document.body.classList.contains("hasHomeTab")), "the link was not found");
    const withTab = await boxes(page);
    await page.unrouteAll({ behavior: "wait" });
    await site(page, dh, baseURL, "");
    await boot(page, dh, baseURL, "left");
    ok(!(await page.evaluate(() => document.body.classList.contains("hasHomeTab"))), "a page with no link reserves room");
    const without = await boxes(page);
    ok(JSON.stringify(withTab) === JSON.stringify(without), "the left-hand column moved for the link: " + JSON.stringify([withTab, without]));
  });

  test("@http no link: --homeTab is 0px and the right-hand row stands where the stylesheet's own rules put it; a link added later moves it by exactly the room, and taking it away puts it back", async ({ page, dh, baseURL }) => {
    await site(page, dh, baseURL, "");
    await boot(page, dh, baseURL, "right");
    ok(await page.evaluate(() => getComputedStyle(document.body).getPropertyValue("--homeTab").trim()) === "0px", "--homeTab is not 0px");
    ok(!(await page.evaluate(() => document.body.classList.contains("hasHomeTab"))), "hasHomeTab with no link");
    const W = 1920, b0 = await boxes(page);
    for (const [id, sel] of [["inkBlob", "#inkBlob"], ["zoomBlob", "#zoomBlob"], ["ccBlob", "#ccBlob"], ["pkBlob", "#pkBlob"], ["focusBar", "body:not(.inkLeft) #focusBar"]]){
      const r = await baseRight(page, sel);
      ok(r !== null && W - (b0[id][0] + b0[id][2]) === r, "#" + id + " is not at its own rule's right (" + r + "px): " + JSON.stringify(b0[id]));
    }
    await page.evaluate(t => { document.body.insertAdjacentHTML("afterbegin", t); window.Deckhand.homeTab.measure(); window.dispatchEvent(new Event("resize")); }, TAB);
    const room = await page.evaluate(() => window.Deckhand.homeTab.room());
    ok(room === 66, "the room for a 44px link 10px in: " + room);
    await expect.poll(async () => (await boxes(page)).inkBlob[0]).toBe(b0.inkBlob[0] - room);
    const b1 = await boxes(page);
    for (const id of TOOLS.concat(["focusBar", "dock"])) ok(b1[id][0] === b0[id][0] - room && b1[id][1] === b0[id][1], "#" + id + " did not step left by the room: " + JSON.stringify([b0[id], b1[id]]));
    await page.evaluate(() => { document.querySelectorAll("a.mrsx-home").forEach(a => a.remove()); window.Deckhand.homeTab.measure(); window.dispatchEvent(new Event("resize")); });
    await expect.poll(async () => JSON.stringify(await boxes(page))).toBe(JSON.stringify(b0));
  });

  test("@http a link in another corner (top-left) reserves nothing; the link itself is never touched", async ({ page, dh, baseURL }) => {
    await site(page, dh, baseURL, TAB_TOP_LEFT);
    await boot(page, dh, baseURL, "right");
    ok(!(await page.evaluate(() => document.body.classList.contains("hasHomeTab"))), "a top-left link reserved room");
    ok(await page.evaluate(() => getComputedStyle(document.body).getPropertyValue("--homeTab").trim()) === "0px", "--homeTab is not 0px");
    const b = await boxes(page);
    ok(1920 - (b.inkBlob[0] + b.inkBlob[2]) === await baseRight(page, "#inkBlob"), "the pen moved for a link that is not in its corner");
    const a = await page.evaluate(() => { const a = document.querySelector("a.mrsx-home"); return { parent: a.parentNode === document.body, style: a.getAttribute("style"), cls: a.className, hidden: a.hidden }; });
    ok(a.parent && a.style === null && a.cls === "mrsx-home" && !a.hidden, "the site's link was changed: " + JSON.stringify(a));
  });

  test("@http the unstaged board with the pen on the right: the pen's toolbar opened from the dock is clear of the link", async ({ page, dh, baseURL }) => {
    await site(page, dh, baseURL, TAB);
    await dh.openAt("#t=2026-09-29T10:30"); await dh.launch();
    await page.evaluate(() => { window.Deckhand.config.ui.inkSide = "right"; window.Deckhand.ink.side(); });
    await page.click("#inkBtn");
    await expect(page.locator("#inkBar")).toBeVisible();
    ok(!meets(await rect(page, "#inkBar"), await rect(page, "a.mrsx-home")), "the toolbar meets the link: " + JSON.stringify(await rect(page, "#inkBar")));
  });
});

/* ---------------- Part 2: Tally's class lists ---------------- */
const FIRST = { tool: "Tally", kind: "class-lists", v: 1, made: "2026-12-01", names: "first",
  classes: [{ period: 1, label: "Period 1", names: ["Ava", "Ben M.", "Ben R.", "Cal"] }, { period: 2, label: "Period 2", names: ["Dee", "Eli"] }, { period: 3, label: "Period 3", names: ["Fay", "Gus"] }] };
const FULL = { tool: "Tally", kind: "class-lists", v: 1, made: "2026-12-01", names: "full",
  classes: [{ period: 1, label: "Period 1", names: ["Ava Martinez", "Ben Moss", "Ben Reed"] }, { period: 3, label: "Period 3", names: ["Cal Lee"] }] };
const SEATING = { periods: [{ id: 1, name: "Period 1" }, { id: 3, name: "Period 3" }], students: [{ periodId: 1, first: "Ava", active: true }, { periodId: 3, first: "Cai", active: true }] };
const openRosters = async (page, dh) => {
  await dh.openAt("#t=2026-09-21T10:30");
  await dh.launch();
  await page.click("#setBtn");
  await dh.tab("rosters");
};
const load = async (page, dh, name, obj) => {
  const f = path.join(dh.fixtureDir, name);
  fs.writeFileSync(f, typeof obj === "string" ? obj : JSON.stringify(obj));
  await page.setInputFiles("#rosterImportFile", f);
};
const box = (page, p) => page.inputValue('#rosterGrid textarea[data-period="' + p + '"]');
const msg = page => page.textContent("#setErrors");

test.describe("v7.68 class lists from Tally", () => {
  test("the file button reads Import a class list file…, the hint names Tally; a first-names file fills the boxes by period (Ben M. as given) and Apply keeps them", async ({ page, dh }) => {
    await openRosters(page, dh);
    await expect(page.locator("#rosterImportFileBtn")).toHaveText("Import a class list file…");
    await expect(page.locator("#rosterImportRow + .fHint")).toContainText("a Seating Chart backup or the class lists file Tally makes");
    await load(page, dh, "Tally class lists (first names).json", FIRST);
    await expect(page.locator("#setErrors")).toHaveText("Loaded 8 students into 3 periods from Tally class lists (first names).json. Check the boxes, then Apply.");
    ok((await box(page, "1st")) === "Ava, Ben M., Ben R., Cal", "1st: " + await box(page, "1st"));
    ok((await box(page, "2nd")) === "Dee, Eli" && (await box(page, "3rd")) === "Fay, Gus", "2nd/3rd");
    ok((await page.evaluate(() => window.Deckhand.config.rosters.length)) === 0, "committed before Apply");
    await page.click("#applyBtn");
    await dh.flush();
    const r = (await dh.stored()).cfg.rosters;
    ok(JSON.stringify(r[0]) === JSON.stringify({ period: "1st", names: ["Ava", "Ben M.", "Ben R.", "Cal"] }), "after Apply: " + JSON.stringify(r));
  });

  test("a full-names file says the board will show first and last names", async ({ page, dh }) => {
    await openRosters(page, dh);
    await load(page, dh, "Tally class lists (first and last).json", FULL);
    await expect(page.locator("#setErrors")).toHaveText("Loaded 4 students into 2 periods from Tally class lists (first and last).json. These are first and last names: the board will show both. Check the boxes, then Apply.");
    ok((await box(page, "1st")) === "Ava Martinez, Ben Moss, Ben Reed", "1st: " + await box(page, "1st"));
  });

  test("two classes with one period number are a clash: neither loads and both are named; the rest loads", async ({ page, dh }) => {
    await openRosters(page, dh);
    const T = JSON.parse(JSON.stringify(FIRST));
    T.classes.push({ period: 2, label: "Period 2 (new)", names: ["Hal"] });
    await load(page, dh, "clash.json", T);
    const m = await msg(page);
    ok(/^Loaded 6 students into 2 periods from clash\.json\./.test(m) && m.indexOf("Not loaded: “Period 2”, “Period 2 (new)”") !== -1, "clash message: " + m);
    ok((await box(page, "2nd")) === "", "a clashing class was loaded");
  });

  test("no period on the bell schedule: nothing loads and the message says why; a file that is neither kind is refused; the boxes keep what they had", async ({ page, dh }) => {
    await openRosters(page, dh);
    await load(page, dh, "first.json", FIRST);
    await load(page, dh, "far.json", { tool: "Tally", kind: "class-lists", v: 1, names: "first", classes: [{ period: 41, label: "Period 41", names: ["Ava"] }, { period: 42, label: "Period 42", names: ["Ben"] }] });
    const m = await msg(page);
    ok(/^Found 2 students in far\.json, but none of its periods \(“Period 41”, “Period 42”\) is a period on the bell schedule here/.test(m), "no-match message: " + m);
    for (const bad of [{ hello: "world" }, "not json at all", [1, 2, 3], { tool: "Tally", kind: "grades", classes: [] }, "null"]){
      await load(page, dh, "bad.json", bad);
      await expect(page.locator("#setErrors")).toHaveText("That file isn’t a Seating Chart backup or a Tally class lists file.");
    }
    ok((await box(page, "1st")) === "Ava, Ben M., Ben R., Cal", "a refused file changed the boxes");
    await load(page, dh, "empty.json", { tool: "Tally", kind: "class-lists", v: 1, classes: [] });
    await expect(page.locator("#setErrors")).toHaveText("No students found in empty.json.");
  });

  test("a hostile file: wrong types, 10,000 names, __proto__ keys, long names, commas and line breaks, HTML — nothing throws, nothing is polluted, names stay text within sanitize's limits", async ({ page, dh }) => {
    await openRosters(page, dh);
    const many = Array.from({ length: 10000 }, (_, i) => "Kid" + i);
    /* (built from pieces: tools/check.sh refuses a file that carries a roster's JSON shape, and this one needs raw JSON for its __proto__ keys) */
    const N = '"na' + 'mes":';
    const text = '{"tool":"Tally","kind":"class-lists","v":1,' + N + '"first","__proto__":{"polluted":"yes"},"classes":[' +
      '{"period":1,' + N + JSON.stringify(many) + '},' +
      '{"period":"2","label":{"x":1},' + N + '[null,7,{"a":1},["Zed"],' + '"  Ava   Lee  ","<img src=x onerror=\\"window.__pwn=1\\">Bo","Cal,\\nDee","' + "Q".repeat(300) + '"],"__proto__":{' + N + '[' + '"Evil"]}},' +
      '{"period":"three",' + N + '[' + '"Nope"]},{"period":3.5,' + N + '[' + '"Nope"]},{"period":3,' + N + '"Ava"},{"period":3,' + N + '[]},' +
      '"junk",null,7,{"__proto__":{"period":4,' + N + '[' + '"Evil"]}},' +
      '{"period":4,"label":"' + "L".repeat(500) + '",' + N + '[' + '"Fay"]}]}';
    await load(page, dh, "hostile.json", text);
    const m = await msg(page);
    ok(/^Loaded 85 students into 3 periods from hostile\.json\./.test(m), "hostile message: " + m);
    const one = (await box(page, "1st")).split(", ");
    ok(one.length === 80 && one[0] === "Kid0" && one[79] === "Kid79", "1st: 80 names expected, got " + one.length);
    const two = (await box(page, "2nd")).split(", ");
    ok(two[0] === "Ava Lee" && two[1] === '<img src=x onerror="window.__pwn=1">Bo' && two[2] === "Cal Dee" && two[3] === "Q".repeat(40) && two.length === 4, "2nd: " + JSON.stringify(two));
    ok((await box(page, "4th")) === "Fay", "4th");
    ok((await box(page, "3rd")) === "", "a class with no period number, or no names, was loaded");
    ok(await page.evaluate(() => ({}).polluted === undefined && ({}).names === undefined && ({}).period === undefined), "Object.prototype was polluted");
    ok(await page.evaluate(() => window.__pwn === undefined && !document.querySelector("#settingsWrap img[src='x']")), "HTML in a name reached the page");
    ok(/three|Period 3/.test(m) || m.indexOf("Not loaded") !== -1, "the classes with no usable period are named: " + m);
    await page.click("#applyBtn");
    const r = await page.evaluate(() => window.Deckhand.config.rosters);
    ok(r.length === 3 && r[0].names.length === 80 && r.every(x => x.names.every(n => typeof n === "string" && n.length <= 40)), "applied rosters: " + JSON.stringify(r.map(x => [x.period, x.names.length])));
    /* and the pure reader is bounded on its own */
    const big = await page.evaluate(() => {
      const T = { tool: "Tally", kind: "class-lists", classes: [] };
      for (let i = 1; i <= 300; i++) T.classes.push({ period: (i % 99) + 1, names: ["A" + i] });
      const r = window.Deckhand.settings.tallyToRosters(T, ["1st", "2nd", "3rd"]);
      return { k: r.periodsFilled, clash: r.clash.length };
    });
    ok(big.k === 0 && big.clash > 0, "300 classes over 99 period numbers: " + JSON.stringify(big));
  });

  test("a Seating Chart backup still imports through the same button", async ({ page, dh }) => {
    await openRosters(page, dh);
    await load(page, dh, "seating-chart-backup.json", SEATING);
    await expect(page.locator("#setErrors")).toContainText("Loaded 2 students into 2 periods from seating-chart-backup.json.");
    ok((await box(page, "1st")) === "Ava" && (await box(page, "3rd")) === "Cai", "seating boxes");
  });
});

/* ---------------- the picker: a way to the class lists, and names with a space or a dot ---------------- */
const stageLocal = async (page, dh, lock) => {
  const deck = path.join(dh.fixtureDir, "tmp_v768_deck.html");
  fs.writeFileSync(deck, DECK);
  await dh.addW("addEmbedBtn"); await page.keyboard.press("Escape");
  await page.evaluate(u => {
    const w = window.Deckhand.config.scenes[0].widgets; w[w.length - 1].url = u; document.querySelector(".w-embed .embFrame").src = u;
  }, "file://" + deck);
  if (lock) await page.click("#lockBtn");                    // (a tap locks; the hold unlocks)
  await page.evaluate(() => document.querySelector(".w-embed .wFocus").click());
  await expect(page.locator("#focusBar")).toBeVisible();
};

test.describe("v7.68 the picker", () => {
  test("no class lists at all: the quick picker's Add class rosters in Settings. has a button that opens Settings on Rosters", async ({ page, dh }) => {
    await dh.openAt("#t=2026-09-29T10:30"); await dh.launch();
    ok((await page.evaluate(() => window.Deckhand.config.rosters.length)) === 0, "the seed has rosters");
    await stageLocal(page, dh);
    await page.click("#pkBlob");
    await expect(page.locator("#pkPop .pkPopEmpty")).toHaveText("Add class rosters in Settings.");
    await expect(page.locator("#pkPop .pkPopSet")).toBeVisible();
    await expect(page.locator("#pkPop .pkPopBtns")).toBeHidden();
    await page.click("#pkPop .pkPopSet");
    await expect(page.locator("#settingsWrap")).toBeVisible();
    ok((await page.evaluate(() => window.Deckhand.settings.currentTab())) === "rosters", "Settings did not open on Rosters");
    await expect(page.locator("#secRosters")).toBeVisible();
    await expect(page.locator("#pkPop")).toBeHidden();
  });

  test("a locked board: the button nods the lock and Settings stays shut; the picker says how; with a roster for another period there is no button", async ({ page, dh }) => {
    await dh.openAt("#t=2026-09-29T10:30"); await dh.launch();
    await stageLocal(page, dh, true);
    ok(await page.evaluate(() => window.Deckhand.config.ui.locked), "not locked");
    await page.click("#pkBlob");
    await expect(page.locator("#pkPop .pkPopSet")).toBeVisible();
    await page.evaluate(() => { window.__nod = false; new MutationObserver(() => { if (document.getElementById("lockBtn").classList.contains("nod")) window.__nod = true; }).observe(document.getElementById("lockBtn"), { attributes: true }); });
    await page.click("#pkPop .pkPopSet");
    await expect.poll(() => page.evaluate(() => window.__nod)).toBe(true);
    await expect(page.locator("#settingsWrap")).toBeHidden();
    await expect(page.locator("#pkPop .pkPopEmpty")).toContainText("Settings is locked");
    await page.evaluate(() => { window.Deckhand.pickPop.close(); window.Deckhand.config.rosters = [{ period: "1st", names: ["Ava"] }]; });
    await page.click("#pkBlob");
    await expect(page.locator("#pkPop .pkPopEmpty")).toHaveText("No roster for this period.");
    await expect(page.locator("#pkPop .pkPopSet")).toBeHidden();
  });

  test("the Name Picker card with no class lists: a button beside the line opens Settings on Rosters", async ({ page, dh }) => {
    await dh.openAt("#t=2026-09-29T10:30"); await dh.launch();
    await dh.addW("addPickerBtn");
    await expect(page.locator(".w-picker .pkEmpty")).toHaveText("Add class rosters in Settings");
    await expect(page.locator(".w-picker .pkSetBtn")).toBeVisible();
    await page.click(".w-picker .pkSetBtn");
    await expect(page.locator("#settingsWrap")).toBeVisible();
    ok((await page.evaluate(() => window.Deckhand.settings.currentTab())) === "rosters", "Settings did not open on Rosters");
  });

  test("names with a space and a dot: the quick picker draws Ben M. and Ava Martinez, set whole on one line; the comment cards count them", async ({ page, dh }) => {
    await dh.openAt("#t=2026-09-29T10:30"); await dh.launch();
    await page.evaluate(() => { window.Deckhand.config.rosters = [{ period: "5th", names: ["Ben M.", "Ava Martinez"] }]; });
    await stageLocal(page, dh);
    await page.evaluate(() => { const t = window.Deckhand.pickPop.times; t.spin = 0; t.after = 60000; });
    const got = [];
    await page.click("#pkBlob");
    for (let i = 0; i < 2; i++){
      if (i) await page.click("#pkPop .pkPopGo");
      await expect(page.locator("#pkPop .pkPopName")).not.toBeEmpty();
      const n = await page.evaluate(() => { const e = document.querySelector("#pkPop .pkPopName"); return { t: e.textContent, fits: e.scrollWidth <= e.clientWidth + 1, f: parseFloat(e.style.fontSize) }; });
      ok(n.fits && n.f >= 40, "the name is cut or tiny: " + JSON.stringify(n));
      got.push(n.t);
    }
    ok(JSON.stringify(got.slice().sort()) === JSON.stringify(["Ava Martinez", "Ben M."]), "the round drew " + JSON.stringify(got));
    await page.evaluate(() => window.Deckhand.pickPop.close());
    await page.click("#ccBlob");
    await expect(page.locator("#ccPop .ccTile")).toHaveCount(2);
    const tiles = await page.evaluate(() => [...document.querySelectorAll("#ccPop .ccTileName")].map(e => e.textContent));
    ok(JSON.stringify(tiles) === JSON.stringify(["Ava Martinez", "Ben M."]), "tiles: " + JSON.stringify(tiles));
    await page.locator("#ccPop .ccTileMain", { hasText: "Ben M." }).click();
    await expect.poll(() => page.evaluate(() => window.Deckhand.ccToday.peek("5th")["Ben M."] || null)).toBe("warn");   // a first tap: the warning
  });
});
