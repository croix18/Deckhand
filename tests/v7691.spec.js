/* v7.69.1 — a PhET link that works. The Slides card says "YouTube, PhET, GeoGebra and Desmos links work too",
 * and PhET's website stopped allowing its pages inside another page (frame-ancestors: itself and openstax.org,
 * checked 9 Dec 2026): the link people copy, a simulation's own page, framed a blank card. The simulation's
 * file still frames, so a page link becomes that file. Found by a test whose made-up phet.colorado.edu
 * addresses began to fail on that refusal. No network here: what a link becomes is all that is checked. */
const { test, ok } = require("./helpers");

const SIM = "https://phet.colorado.edu/sims/html/";
test.describe("v7.69.1 PhET links", () => {
  test("a simulation's page becomes the simulation's own file; other pages and sim files are left alone", async ({ page, dh }) => {
    await dh.openAt(""); await dh.launch();
    const to = list => page.evaluate(l => l.map(u => window.Deckhand.embedURL(u)), list);
    const cases = [
      ["https://phet.colorado.edu/en/simulations/fractions-intro", SIM + "fractions-intro/latest/fractions-intro_en.html"],
      ["https://phet.colorado.edu/en/simulations/fractions-intro/about", SIM + "fractions-intro/latest/fractions-intro_en.html"],
      ["https://phet.colorado.edu/en/simulations/area-model-algebra/teaching-resources", SIM + "area-model-algebra/latest/area-model-algebra_en.html"],
      ["https://phet.colorado.edu/en/simulations/number-line-integers?x=1#top", SIM + "number-line-integers/latest/number-line-integers_en.html"],
      ["http://phet.colorado.edu/en/simulation/Equality-Explorer", SIM + "equality-explorer/latest/equality-explorer_en.html"],   // the old singular path, http, capitals
      ["https://phet.colorado.edu/es/simulations/fractions-intro", SIM + "fractions-intro/latest/fractions-intro_all.html?locale=es"],
      ["https://phet.colorado.edu/pt_BR/simulations/fractions-intro", SIM + "fractions-intro/latest/fractions-intro_all.html?locale=pt_BR"],
      // already the file: untouched
      [SIM + "fractions-intro/latest/fractions-intro_en.html", SIM + "fractions-intro/latest/fractions-intro_en.html"],
      [SIM + "fractions-intro/latest/fractions-intro_all.html?locale=es", SIM + "fractions-intro/latest/fractions-intro_all.html?locale=es"],
      // not a simulation's page: left as it is
      ["https://phet.colorado.edu/en/simulations/filter?subjects=math&type=html", "https://phet.colorado.edu/en/simulations/filter?subjects=math&type=html"],
      ["https://phet.colorado.edu/en/simulations/legacy/bending-light", "https://phet.colorado.edu/en/simulations/legacy/bending-light"],
      ["https://phet.colorado.edu/", "https://phet.colorado.edu/"],
      ["https://phet.colorado.edu/en/teaching-resources", "https://phet.colorado.edu/en/teaching-resources"],
      // another site with a path that looks the same is not PhET
      ["https://example.com/en/simulations/fractions-intro", "https://example.com/en/simulations/fractions-intro"],
      ["https://phet.colorado.edu.example.com/en/simulations/fractions-intro", "https://phet.colorado.edu.example.com/en/simulations/fractions-intro"]
    ];
    const got = await to(cases.map(c => c[0]));
    cases.forEach((c, i) => ok(got[i] === c[1], c[0] + " became " + got[i]));
    // the rest of the rules are as they were
    const same = await to(["https://docs.google.com/presentation/d/1XYZ/edit", "https://youtu.be/dQw4w9WgXcQ", "javascript:alert(1)", "https://www.desmos.com/calculator"]);
    ok(same.join("|") === "https://docs.google.com/presentation/d/1XYZ/embed?start=false&loop=false&delayms=60000|https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ||https://www.desmos.com/calculator", "the other rules moved: " + same.join("|"));
  });

  test("pasted into the Slides card, the page link is kept as the simulation's file", async ({ page, dh }) => {
    await dh.openAt(""); await dh.launch();
    await dh.addW("addEmbedBtn");
    /* the frame is kept off the network: only what the card stores is checked */
    await page.route(/phet\.colorado\.edu/, r => r.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>sim</title>" }));
    const url = await page.evaluate(() => {
      const w = window.Deckhand.config.scenes[0].widgets, wc = w[w.length - 1];
      const inp = document.querySelector(".w-embed .embIn");
      inp.value = "https://phet.colorado.edu/en/simulations/fractions-intro"; inp.dispatchEvent(new Event("blur"));
      return { kept: wc.url, src: document.querySelector(".w-embed .embFrame").getAttribute("src") };
    });
    ok(url.kept === SIM + "fractions-intro/latest/fractions-intro_en.html" && url.src === url.kept, "the card kept: " + JSON.stringify(url));
  });
});

/* The December lights took taps. Found in CI on 7.69.0: "file://: still nothing" (v7.67) could not click the
 * Slides card's pencil for a whole minute — a bulb's tap target (26 × 40, over every card) lay 0.8 px across the
 * pencil's middle on that machine and just short of it on others. On the board it was the same fault for a
 * finger: any control of a card under a bulb lost its tap to the bulb. */
test.describe("v7.69.1 the lights take no tap from a card", () => {
  const motionOn = page => page.evaluate(() => { window.Deckhand.config.ui.motion = "on"; document.body.classList.add("waveMotion"); });
  const bulbs = page => page.evaluate(() => [...document.querySelectorAll("#wnLights .wnBulb")].map((b, i) => {
    const r = b.querySelector(".wnHit").getBoundingClientRect(); return { i, x: r.left + r.width / 2, y: r.top + r.height / 2, l: r.left, t: r.top, w: r.width, h: r.height }; }));
  const swinging = page => page.evaluate(() => [...document.querySelectorAll("#wnLights .wnBulb")].map((b, i) => b.querySelector(".wnBulbSwing").classList.contains("swing") ? i : -1).filter(i => i >= 0));

  test("nothing of the string is ever the thing under a finger: at every point of every bulb's target, the tap lands on the board or a card", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    await dh.addW("addEmbedBtn"); await page.keyboard.press("Escape");
    const bs = await bulbs(page);
    ok(bs.length === 14, "bulbs: " + bs.length);
    const bad = await page.evaluate(list => {
      const out = [];
      for (const b of list) for (const fx of [0.02, 0.25, 0.5, 0.75, 0.98]) for (const fy of [0.02, 0.5, 0.98]){
        const el = document.elementFromPoint(b.l + b.w * fx, b.t + b.h * fy);
        if (el && el.closest("#wnLights")) out.push(b.i);
      }
      return out;
    }, bs);
    ok(!bad.length, "the string is under the finger at bulbs " + [...new Set(bad)].join());
  });

  test("a card's control under a bulb gets its tap: the Slides card's pencil with a bulb dead over it opens the row, and the bulb stays still", async ({ page, dh }) => {
    await dh.openAt("#t=2026-11-30T11:25"); await dh.launch();
    await motionOn(page);
    await dh.addW("addEmbedBtn"); await page.keyboard.press("Escape");
    /* slide the card until its pencil's middle is the middle of a bulb's target */
    const moved = await page.evaluate(() => {
      const card = document.querySelector(".w-embed"), pen = card.querySelector(".wEdit").getBoundingClientRect();
      const px = pen.left + pen.width / 2, py = pen.top + pen.height / 2;
      let best = null;
      document.querySelectorAll("#wnLights .wnBulb .wnHit").forEach((h, i) => { const r = h.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        if (!best || Math.abs(cx - px) < Math.abs(best.cx - px)) best = { i, cx, cy, top: r.top, bottom: r.bottom }; });
      card.style.left = (parseFloat(getComputedStyle(card).left) + (best.cx - px)) + "px";
      const p2 = card.querySelector(".wEdit").getBoundingClientRect();
      return { i: best.i, dx: Math.abs(p2.left + p2.width / 2 - best.cx), inY: py >= best.top && py <= best.bottom };
    });
    ok(moved.dx < 1 && moved.inY, "the bulb is not over the pencil: " + JSON.stringify(moved));
    const before = await page.locator(".w-embed .embRow").isVisible();
    await page.click(".w-embed .wEdit", { timeout: 5000 });
    ok((await page.locator(".w-embed .embRow").isVisible()) !== before, "the pencil under a bulb did nothing");
    ok(!(await swinging(page)).length, "the bulb swung at a tap that was the pencil's");
  });

  test("a tap on a bulb over the clock still swings it — that bulb and no other; under the pen, in a sheet or with motion off, none", async ({ page, dh }) => {
    await dh.openAt("#t=2026-12-09T13:40"); await dh.launch();
    const bs = await bulbs(page);
    const b = bs[2];
    await page.mouse.click(b.x, b.y);
    ok(!(await swinging(page)).length, "a bulb swung with motion off");
    await motionOn(page);
    await page.mouse.click(b.x, b.y);
    ok((await swinging(page)).join() === "2", "the tapped bulb did not swing (or another did): " + (await swinging(page)).join());
    await page.mouse.click(b.x + 200, 400);                                     // the clock's face, far from any bulb
    ok((await swinging(page)).join() === "2", "a tap away from the string swung a bulb");
    /* the pen out: the board's top is the pen's */
    await page.evaluate(() => document.querySelectorAll("#wnLights .wnBulbSwing.swing").forEach(e => e.classList.remove("swing")));
    await page.click("#inkBtn");
    await page.mouse.click(bs[4].x, bs[4].y);
    ok(!(await swinging(page)).length, "a pen dot swung a bulb");
    ok((await page.evaluate(() => window.Deckhand.ink.count())) === 1, "the pen did not write under the bulb");
  });
});
