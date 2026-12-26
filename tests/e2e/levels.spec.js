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
  await page.locator("#plan").tap();
  await expect(dialog).toContainText("Ada");
  await expect(
    dialog.locator("tr").filter({ hasText: "Ada" }).locator("td"),
  ).toHaveText(["—", "—", "1"]);
  await dialog.getByText("Kapat").tap();
  for (const id of ["p1", "h1", "h1"]) await tap(page, id);
  await page.locator("#plan").tap();
  await dialog.getByText("10 tur dene").tap();
  await expect(dialog.locator(".result")).toHaveCount(1);
  await dialog.getByText("Sonraki aşama").tap();
  await expect(dialog.locator(".result")).toHaveCount(2);
  await dialog.getByText("Sonraki aşama").tap();
  await expect(dialog.locator(".result")).toHaveCount(3);
  await dialog.getByText("Ağa dön").tap();
  await expect(page.locator("#undo")).toBeEnabled();
  await expect(page.locator("#progress")).toHaveText("0 / 40");
  await expect(page.locator("#credits")).toHaveText("106");
  await expect(page.locator("#play")).toHaveText("Başlat");
  await page.locator("#menu").tap();
  await page.getByText("Seviyeler", { exact: true }).tap();
  const rows = page.locator(".levels button");
  // Eight levels, then the endless mode, which is still locked here.
  await expect(rows).toHaveCount(9);
  await expect(rows.nth(8)).toContainText("Sonsuz Ağ");
  await expect(rows.nth(8)).toBeDisabled();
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
    if ([2, 4, 5, 6, 7].includes(i + 1)) {
      const [x, y] = stats.spots.landmark;
      await page.touchscreen.tap(x, y);
      await expect
        .poll(() => page.evaluate(() => window.__stats().lastEffect))
        .toBe("landmark");
      await expect(page.locator("#credits")).toHaveText("120");
      await expect(page.locator("#play")).toHaveText("Başlat");
    }
    // A target, not a limit. See the rules in docs/README_AI.md.
    if (stats.triangles > budget.trianglesIdeal)
      console.warn("Triangles above the ideal:", stats.triangles);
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
  await touch("tile10,2");
  await expect(page.locator("#confirm")).toHaveText("Merkez kur");
  await page.locator("#confirm").tap();
  await expect(page.locator("#label-b1")).toHaveText("Merkez");
  await page.locator("#undo").tap();
  await expect(page.locator("#label-b1")).toHaveCount(0);
  await touch("tile10,2");
  await page.locator("#confirm").tap();
  await touch("p1");
  await touch("b1");
  await page.locator("#confirm").tap();
  await expect(page.locator("#credits")).toHaveText("102");
  expect(errors).toEqual([]);
});
test("endless mode pays weekly, offers a gift and keeps the run", async ({
  page,
}) => {
  test.setTimeout(240000);
  const errors = await load(page, 3);
  await page.getByText("Seviyeler", { exact: true }).tap();
  await page.getByText("Sonsuz Ağ").tap();
  const dialog = page.locator("dialog");
  await expect(dialog).toContainText("kendi rengindeki şehri");
  await page.getByText("Başla", { exact: true }).tap();
  const touch = async (id) => {
    const [x, y] = await page.evaluate((id) => window.__stats().spots[id], id);
    await page.touchscreen.tap(x, y);
  };
  await touch("p1");
  await touch("c1");
  await page.locator("#confirm").tap();
  await page.locator("#speed").tap();
  await expect(dialog).toContainText("1. hafta bitti", { timeout: 90000 });
  // The gift must be chosen. Closing the window is not a way around it.
  await page.keyboard.press("Escape");
  await expect(dialog).toBeVisible();
  await page.locator("#actions button").first().tap();
  await expect(page.locator("#goal")).toHaveText("2. hafta");
  await page.reload();
  await expect(dialog).toContainText("2. hafta");
  expect(errors).toEqual([]);
});
test("only a long press erases everything", async ({ page }) => {
  const errors = await load(page, 2);
  await page.getByText("Başla", { exact: true }).tap();
  await page.locator("#menu").tap();
  await page.getByText("Ayarlar", { exact: true }).tap();
  const b = await page.locator(".erase").boundingBox();
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(400);
  await page.mouse.up();
  await page.waitForTimeout(1300);
  await expect(page.locator("dialog")).toContainText("Verileri sıfırla");
  await page.mouse.down();
  await expect(page.locator("dialog")).toContainText("hoş geldin");
  await page.mouse.up();
  await page.getByText("Başla", { exact: true }).tap();
  await page.locator("#menu").tap();
  await page.getByText("Seviyeler", { exact: true }).tap();
  await expect(page.locator(".levels button").nth(1)).toBeDisabled();
  expect(errors).toEqual([]);
});
test("a shortage names its producer until the lines change", async ({
  page,
}) => {
  const errors = await load(page, 3);
  // Level 4, second stage, with the lines of the first stage still in place.
  await page.evaluate(async () => {
    const { openSave } = await import("/src/save.js");
    const { advance, applyCommand, route, tick } = await import("/src/game.js");
    const save = openSave(),
      s = save.state;
    for (const [from, to] of [
      ["p1", "h1"],
      ["h1", "c1"],
      ["h1", "c2"],
      ["p2", "h2"],
      ["h2", "c3"],
    ]) {
      const path = route(s, from, to);
      if (!applyCommand(s, { type: "BUILD_EDGE", from, to, path }).ok)
        throw Error(from + to);
    }
    s.speed = 1;
    while (!s.notice) tick(s);
    while (s.notice) advance(s, 100);
    for (let i = 0; i < 70; i++) tick(s);
    if (!save.write(s)) throw Error("write");
  });
  await page.reload();
  await ready(page);
  await page.locator("#actions button").first().tap();
  const step = page.locator("#step"),
    label = page.locator("#label-p1"),
    dialog = page.locator("dialog");
  await expect(step).toHaveText("Üretici 1 yetmiyor · 2/3 küp");
  await expect(label).toHaveClass(/alert/);
  await expect(page.locator("#confirm")).toBeHidden();
  await page.screenshot({ path: "test-results/shortage.png" });
  // Leaving build mode turns a tap into an inspection.
  await page.locator("#build").tap();
  await tap(page, "p1");
  await expect(dialog).toContainText("Üretim bağlı şehirlere yetmiyor · 2/3");
  await page.getByText("Kapat", { exact: true }).tap();
  await tap(page, "h1");
  await expect(dialog).toContainText("Sorun üretimde");
  await expect(dialog).toContainText("Merkezi yükselt");
  await page.screenshot({ path: "test-results/shortage-hub.png" });
  await page.getByText("Kapat", { exact: true }).tap();
  await page.locator("#build").tap();
  await tap(page, "p2");
  await tap(page, "c2");
  await page.locator("#confirm").tap();
  await page.locator("#play").tap();
  await expect(label).not.toHaveClass(/alert/);
  await expect(step).not.toContainText("yetmiyor");
  expect(errors).toEqual([]);
});
