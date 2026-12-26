import { expect, test } from "@playwright/test";
import budget from "../../.logspace/budgets.json" with { type: "json" };
test.use({
  viewport: { width: 390, height: 844 },
  hasTouch: true,
  isMobile: true,
  deviceScaleFactor: 2,
});
// Mark the first `count` levels as finished and open the one after them.
async function load(page, count) {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (e) => {
    if (e.type() === "error") errors.push(e.text());
  });
  await page.goto("/");
  await ready(page);
  await page.evaluate(async (count) => {
    const { openSave } = await import("/src/save.js");
    const { levels } = await import("/src/levels.js");
    for (let i = 0; i < count; i++) {
      const save = openSave();
      save.best = { stars: 2, spent: 60 };
      if (!save.select(levels[i + 1].id, save.state)) throw Error("select");
    }
  }, count);
  if (count) {
    await page.reload();
    await ready(page);
  } else await page.getByText("Başla", { exact: true }).tap();
  return errors;
}
const ready = (page) =>
  page.waitForFunction(() => window.__stats?.().calls > 0);
async function tap(page, id) {
  const b = await page.locator("#label-" + id).boundingBox();
  await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
}
test("levels unlock in order and keep separate progress", async ({ page }) => {
  test.setTimeout(60000);
  const errors = await load(page, 1);
  const dialog = page.locator("dialog");
  await expect(dialog).toContainText("2. Kısa Yol");
  await page.getByText("Başla", { exact: true }).tap();
  for (const id of ["p1", "h1", "h1"]) await tap(page, id);
  await expect(page.locator("#credits")).toHaveText("106");
  await expect(page.locator("#play")).toHaveText("Başlat");
  await page.locator("#menu").tap();
  await page.getByText("Seviyeler", { exact: true }).tap();
  const rows = page.locator(".levels button");
  await expect(rows).toHaveCount(8);
  await expect(rows.nth(0)).toContainText("★★☆ · 60 kredi");
  await expect(rows.nth(1)).toContainText("Oynanıyor");
  await expect(rows.nth(2)).toBeDisabled();
  await page.screenshot({ path: "test-results/levels.png" });
  await rows.nth(0).tap();
  await expect(page.locator("#label-p")).toHaveText("Üretici");
  await expect(page.locator("#credits")).toHaveText("120");
  await page.locator("#menu").tap();
  await page.getByText("Seviyeler", { exact: true }).tap();
  await expect(rows.nth(1)).toContainText("Devam ediyor");
  await rows.nth(1).tap();
  await expect(dialog).toContainText("Kaldığın yerden");
  await expect(page.locator("#credits")).toHaveText("106");
  expect(errors).toEqual([]);
});
test("finishing a level offers the next one", async ({ page }) => {
  test.setTimeout(240000);
  const errors = await load(page, 0);
  for (const id of ["p", "h", "h", "h", "c1", "c1"]) await tap(page, id);
  await page.locator("#speed").tap();
  await expect(page.locator("#stage")).toHaveText("Aşama 2/3", {
    timeout: 90000,
  });
  for (const id of ["p", "c2", "c2"]) await tap(page, id);
  await page.locator("#play").tap();
  await expect(page.locator("dialog")).toContainText("İlk Hat tamamlandı", {
    timeout: 90000,
  });
  await page.getByText("Sonraki: Kısa Yol").tap();
  await expect(page.locator("dialog")).toContainText("2. Kısa Yol");
  await expect(page.locator("#credits")).toHaveText("120");
  expect(errors).toEqual([]);
});
for (let i = 1; i < 8; i++)
  test("level " + (i + 1) + " renders within budget", async ({ page }) => {
    const errors = await load(page, i);
    await page.getByText("Başla", { exact: true }).tap();
    const stats = await page.evaluate(() => window.__stats());
    expect(stats.calls).toBeLessThanOrEqual(budget.drawCalls);
    expect(stats.triangles).toBeLessThanOrEqual(budget.triangles);
    await page.waitForTimeout(300);
    await page.screenshot({ path: "test-results/level-" + (i + 1) + ".png" });
    expect(errors).toEqual([]);
  });
test("the player chooses where a hub stands", async ({ page }) => {
  const errors = await load(page, 7);
  await page.getByText("Başla", { exact: true }).tap();
  const touch = async (id) => {
    const [x, y] = await page.evaluate((id) => window.__stats().spots[id], id);
    await page.touchscreen.tap(x, y);
  };
  // This cell touches a city, so it also proves that the tap is precise enough.
  await touch("tile13,2");
  await expect(page.locator("#confirm")).toHaveText("Merkez kur");
  await page.locator("#confirm").tap();
  await expect(page.locator("#label-b1")).toHaveText("Merkez");
  await page.locator("#undo").tap();
  await expect(page.locator("#label-b1")).toHaveCount(0);
  await touch("tile13,2");
  await page.locator("#confirm").tap();
  await touch("p1");
  await touch("b1");
  await page.locator("#confirm").tap();
  await expect(page.locator("#credits")).toHaveText("96");
  expect(errors).toEqual([]);
});
