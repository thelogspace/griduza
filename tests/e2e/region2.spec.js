import { expect, test } from "@playwright/test";
test.use({
  viewport: { width: 320, height: 568 },
  hasTouch: true,
  isMobile: true,
});
const ready = (page) =>
  page.waitForFunction(() => window.__stats?.().calls > 0);
const act = (page, name) => page.locator("dialog button").getByText(name);
// Every level before `id` is finished. `id` stands at this turn of this period, with
// the lines and the parts bought when their period began.
async function at(page, id, plan = [], stage = 0, turn = 0) {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (e) => e.type() === "error" && errors.push(e.text()));
  await page.goto("/");
  await ready(page);
  await page.evaluate(
    async ({ id, plan, stage, turn }) => {
      const { openSave } = await import("/src/save.js"),
        { levels } = await import("/src/levels.js"),
        { applyCommand, route, tick } = await import("/src/game.js");
      for (let i = 0; levels[i].id !== id; i++) {
        const save = openSave();
        save.best = { stars: 2, spent: 60 };
        if (!save.select(levels[i + 1].id, save.state)) throw Error("select");
      }
      const save = openSave(),
        s = save.state;
      let was = -1;
      while (was < stage || s.stageTicks < turn) {
        if (was !== s.stage)
          for (const [from, to] of plan[(was = s.stage)] ?? []) {
            const c = ["rack", "door"].includes(to)
              ? { type: "FIT_HUB", id: from, part: to }
              : { type: "BUILD_EDGE", from, to, path: route(s, from, to) };
            if (!applyCommand(s, c).ok) throw Error(from + to);
          }
        if (s.stage === stage && s.stageTicks >= turn) break;
        s.speed = 1;
        tick(s);
      }
      s.speed = 0;
      // The page saves once more on its way out.
      addEventListener("pagehide", (e) => e.stopImmediatePropagation(), true);
      if (!save.write(s)) throw Error("write");
    },
    { id, plan, stage, turn },
  );
  await page.reload();
  await ready(page);
  await page.locator("#actions button").first().tap();
  return errors;
}
async function play(page) {
  if ((await page.locator("#play").textContent()) !== "Duraklat")
    await page.locator("#play").tap();
}
async function look(page, id) {
  await page.waitForTimeout(500);
  const b = await page.locator("#label-" + id).boundingBox();
  await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
}
test("level 11 tells when a city grows, goes on from a save and leads to level 12", async ({
  page,
}) => {
  test.setTimeout(90000);
  const errors = await at(
      page,
      "first-wave",
      [
        [
          ["p1", "c2"],
          ["p2", "c2"],
        ],
      ],
      3,
      40,
    ),
    credits = page.locator("#credits"),
    spent = await credits.textContent();
  await look(page, "c2");
  await expect(page.locator("dialog .timed")).toContainText(
    "Her tur 2 paket istiyor",
  );
  await act(page, "Kapat").tap();
  await play(page);
  await expect(act(page, "Sonraki: Gece Vardiyası")).toBeVisible({
    timeout: 30000,
  });
  expect(await credits.textContent()).toBe(spent);
  await act(page, "Sonraki").tap();
  await expect(page.locator("dialog")).toBeHidden();
  await expect(credits).toHaveText("90");
  await look(page, "c1");
  await expect(page.locator("dialog .stages")).toContainText(
    "Şimdi 125 tur sonra 2",
  );
  expect(errors).toEqual([]);
});
test("the last level closes the second region, opens the third and its menu keeps the pairs together", async ({
  page,
}) => {
  test.setTimeout(90000);
  const errors = await at(
      page,
      "two-gates",
      [
        [],
        [
          ["h1", "c2"],
          ["h1", "door"],
        ],
        [["p2", "c3"]],
      ],
      3,
      25,
    ),
    title = page.locator("#title");
  await play(page);
  await expect(title).toHaveText("İkinci bölge tamamlandı", { timeout: 30000 });
  await expect(page.locator("#actions button").first()).toHaveText(
    "Sonraki: İlk Sefer",
  );
  await act(page, "Bölümler").tap();
  const rows = page.locator(".levels [data-id]");
  await expect(rows).toHaveCount(8);
  await expect(rows.last()).toBeInViewport({ ratio: 1 });
  // Two maps of one group stand in one row, the next group below them.
  const tops = await rows.evaluateAll((all) =>
    all.map((el) => el.getBoundingClientRect().top),
  );
  for (let i = 0; i < 8; i += 2) {
    expect(tops[i]).toBe(tops[i + 1]);
    if (i) expect(tops[i]).toBeGreaterThan(tops[i - 1]);
  }
  // Re-selecting this region must preserve the chosen replay and its card.
  await rows.first().tap();
  await expect(rows.first()).toHaveAttribute("aria-pressed", "true");
  await page.locator('.parts [aria-pressed="true"]').tap();
  await expect(rows.first()).toHaveAttribute("aria-pressed", "true");
  expect(errors).toEqual([]);
});
for (const id of ["ford", "second-chance", "turning-season"])
  test(
    id + " fits a small screen and says what to decide",
    async ({ page }) => {
      const errors = await at(page, id);
      const goal = page.locator("#purpose");
      await expect(page.locator("dialog")).toBeHidden();
      await expect(goal).toContainText(/\S+ \S+/);
      await expect(goal).toBeInViewport({ ratio: 1 });
      // Every building of today can be read and touched inside the screen.
      await page.waitForTimeout(600);
      for (const label of await page.locator("[id^=label-]:visible").all()) {
        const { x, width } = await label.boundingBox();
        expect(x).toBeGreaterThanOrEqual(0);
        expect(x + width).toBeLessThanOrEqual(320);
      }
      expect(errors).toEqual([]);
    },
  );
