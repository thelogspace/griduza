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
    localStorage.setItem("griduza.intro", raw);
    localStorage.removeItem("griduza.intro.backup");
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
  await expect(page.locator("#stage")).toContainText("2/3", { timeout: 60000 });
  await page.reload();
  await ready(page);
  await act(page, "Devam et").tap();
  await expect(credits(page)).toHaveText("30");
  await expect(page.locator("#stage")).toContainText("2/3");
  await play(page);
  // With half of the crates gone the game stops once, so there is time to help.
  await expect(page.locator("#play")).toHaveText("Başlat", { timeout: 60000 });
  await expect(page.locator("#crates .lost")).toHaveCount(5);
  await expect(page.locator(".sign.cause")).toHaveCount(1);
  await play(page);
  // The clock waits at every new stage.
  await expect(page.locator("#stage")).toContainText("Son aşama", {
    timeout: 60000,
  });
  await expect(page.locator("#play")).toHaveText("Başlat");
  await play(page);
  await expect(act(page, "Sonraki")).toBeVisible({ timeout: 60000 });
  await act(page, "Sonraki").tap();
  await expect(page.locator("dialog")).toBeHidden();
  await expect(credits(page)).toHaveText("72");
  expect(errors).toEqual([]);
});
