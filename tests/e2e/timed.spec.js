import { expect, test } from "@playwright/test";
test.use({
  viewport: { width: 320, height: 568 },
  hasTouch: true,
  isMobile: true,
});
const ready = (page) =>
  page.waitForFunction(() => window.__stats?.().calls > 0);
const act = (page, name) => page.locator("dialog button").getByText(name);
const credits = (page) => page.locator("#credits");
// Spots move with the camera. A tap waits until this one stands still.
async function tap(page, id) {
  await page.waitForTimeout(350);
  let at, was;
  do {
    was = at;
    await page.waitForTimeout(60);
    at = await page.evaluate((id) => window.__stats().spots[id], id);
  } while (String(at) !== String(was));
  await page.touchscreen.tap(...at);
}
async function depot(page, at) {
  await page.locator("#build").tap();
  await page.locator("#kit-store").tap();
  await tap(page, at);
}
async function play(page) {
  if ((await page.locator("#play").textContent()) !== "Duraklat")
    await page.locator("#play").tap();
  if ((await page.locator("#speed").textContent()) === "1×")
    await page.locator("#speed").tap();
}
test("a save of eight levels opens level 9, keeps its depot half way and leads to level 10", async ({
  page,
}) => {
  test.setTimeout(150000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (e) => e.type() === "error" && errors.push(e.text()));
  await page.goto("/");
  await ready(page);
  // Exactly what a player of the first eight levels has stored.
  await page.evaluate(async () => {
    const { createState } = await import("/src/game.js");
    const { levels } = await import("/src/levels.js");
    const best = { stars: 2, spent: 60 };
    const raw = JSON.stringify({
      schemaVersion: 1,
      settings: { guide: true, sound: false, reduced: true },
      best,
      state: { ...createState(levels[0]), level: undefined, undo: null },
      active: "master",
      levels: Object.fromEntries(
        levels.slice(1, 8).map((l) => [l.id, { state: null, best }]),
      ),
    });
    // The page saves once more on its way out.
    addEventListener("pagehide", (e) => e.stopImmediatePropagation(), true);
    localStorage.setItem("griduza.2.kampanya", raw);
    localStorage.removeItem("griduza.2.kampanya.yedek");
  });
  await page.reload();
  await ready(page);
  await act(page, "Bölümler").tap();
  await act(page, "2. bölge").tap();
  await expect(
    page.locator(".levels button").filter({ hasText: "İki Dalga" }),
  ).toContainText("Kilitli");
  await act(page, "Hasat").tap();
  await expect(page.locator("dialog")).toBeHidden();
  await ready(page);
  await expect(credits(page)).toHaveText("60");
  // Cancel and undo give everything back.
  await depot(page, "tile9,5");
  await page.locator("#cancel").tap();
  await expect(credits(page)).toHaveText("60");
  await depot(page, "tile9,5");
  await page.locator("#confirm").tap();
  await expect(credits(page)).toHaveText("30");
  await page.locator("#undo").tap();
  await expect(credits(page)).toHaveText("60");
  await depot(page, "tile9,5");
  await page.locator("#confirm").tap();
  await expect(credits(page)).toHaveText("30");
  await play(page);
  await expect(page.locator("#stage")).toContainText("2/5", { timeout: 60000 });
  await page.reload();
  await ready(page);
  await act(page, "Devam et").tap();
  await expect(credits(page)).toHaveText("30");
  // The clock waits at every new stage.
  for (const stage of ["2/5", "3/5", "4/5", "Son aşama"]) {
    await expect(page.locator("#stage")).toContainText(stage, {
      timeout: 60000,
    });
    await expect(page.locator("#play")).toHaveText("Başlat");
    await play(page);
  }
  await expect(act(page, "Sonraki")).toBeVisible({ timeout: 60000 });
  await act(page, "Sonraki").tap();
  await expect(page.locator("dialog")).toBeHidden();
  await expect(credits(page)).toHaveText("72");
  expect(errors).toEqual([]);
});
test("the first trouble shows its reason, and the stop at half of the crates a way out", async ({
  page,
}) => {
  test.setTimeout(120000);
  await page.goto("/");
  await ready(page);
  await page.goto("/icon.svg");
  // One line to Tokyo, a little before Yokohama has gone short for long.
  await page.evaluate(async () => {
    const { openSave } = await import("/src/save.js"),
      { applyCommand, createState, route } = await import("/src/game.js"),
      { levels } = await import("/src/levels.js"),
      { play } = await import("/tests/unit/maps.js"),
      save = openSave(),
      s = createState(levels.find((l) => l.id === "two-metros"));
    save.write(save.state);
    applyCommand(s, {
      type: "BUILD_EDGE",
      from: "p3",
      to: "c1",
      path: route(s, "p3", "c1"),
    });
    play(s, [], 60);
    s.speed = 0;
    const data = JSON.parse(localStorage["griduza.2.kampanya"]);
    data.levels = Object.fromEntries(
      levels
        .slice(1, 24)
        .map((l) => [l.id, { state: null, best: { stars: 2, spent: 200 } }]),
    );
    data.best = { stars: 2, spent: 60 };
    data.levels[s.levelId] = { state: { ...s, level: undefined }, best: null };
    data.active = s.levelId;
    localStorage["griduza.2.kampanya"] = JSON.stringify(data);
  });
  await page.goto("/");
  await ready(page);
  await page.locator("#actions button").first().tap();
  const sign = page.locator(".sign.cause");
  await play(page);
  await expect(sign).toHaveAttribute("aria-label", "Yokohama neden bekliyor?");
  await expect(sign.locator(".help")).toHaveCount(0);
  await expect(page.locator("#play")).toHaveText("Başlat", { timeout: 60000 });
  await expect(page.locator("#crates .lost")).toHaveCount(5);
  await expect(sign.locator(".help")).toHaveCount(1);
  // It leads to a draft. Nothing is paid before the one button for it.
  const purse = await credits(page).textContent();
  await page.waitForTimeout(400);
  const b = await sign.boundingBox();
  await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
  await expect(page.locator("#confirm")).toBeVisible();
  await expect(credits(page)).toHaveText(purse);
  await page.locator("#confirm").tap();
  await expect(credits(page)).not.toHaveText(purse);
});
