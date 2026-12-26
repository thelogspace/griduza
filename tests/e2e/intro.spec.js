import pkg from "../../package.json" with { type: "json" };
const { version } = pkg;
import { test, expect } from "@playwright/test";
import budget from "../../.logspace/budgets.json" with { type: "json" };
test.use({
  viewport: { width: 390, height: 844 },
  hasTouch: true,
  isMobile: true,
  deviceScaleFactor: 2,
});
async function load(page) {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (e) => {
    if (e.type() === "error") errors.push(e.text());
  });
  await page.goto("/");
  await page.waitForFunction(() => window.__stats?.().calls > 0);
  return errors;
}
test("touch preview, pause, undo, two connections and first delivery", async ({
  page,
}) => {
  const errors = await load(page);
  await page.screenshot({ path: "test-results/mobile.png" });
  const tap = async (id) => {
    const b = await page.locator("#label-" + id).boundingBox();
    await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
  };
  await tap("p");
  await tap("h");
  await expect(page.locator("#hint")).toContainText("6 kredi");
  await expect(page.locator("#credits")).toHaveText("120");
  await tap("h");
  await expect(page.locator("#credits")).toHaveText("114");
  await expect(page.locator("#play")).toHaveText("Duraklat");
  await tap("h");
  await tap("c1");
  await tap("c1");
  await expect(page.locator("#play")).toHaveText("Başlat");
  await page.locator("#undo").tap();
  await expect(page.locator("#credits")).toHaveText("114");
  await tap("h");
  await tap("c1");
  await tap("c1");
  await page.locator("#play").tap();
  await expect(page.locator("#progress")).not.toHaveText("0 / 40");
  await page.screenshot({ path: "test-results/flow.png" });
  const stats = await page.evaluate(() => window.__stats());
  console.log(stats.calls, stats.triangles);
  expect(stats.calls).toBeLessThanOrEqual(budget.drawCalls);
  expect(stats.triangles).toBeLessThanOrEqual(budget.triangles);
  expect(errors).toEqual([]);
});
test("pinch cancels construction and drag commits", async ({ page }) => {
  const errors = await load(page);
  const cdp = await page.context().newCDPSession(page);
  const touch = (type, ...touchPoints) =>
    cdp.send("Input.dispatchTouchEvent", { type, touchPoints });
  await touch("touchStart", { x: 149, y: 365, id: 1 });
  await touch(
    "touchStart",
    { x: 149, y: 365, id: 1 },
    { x: 195, y: 401, id: 2 },
  );
  await touch(
    "touchMove",
    { x: 120, y: 335, id: 1 },
    { x: 215, y: 450, id: 2 },
  );
  await touch("touchEnd");
  await expect(page.locator("#credits")).toHaveText("120");
  await page.locator("#fit").tap();
  await page.mouse.move(149, 365);
  await page.mouse.down();
  await page.mouse.move(195, 401, { steps: 6 });
  await page.mouse.up();
  await expect(page.locator("#credits")).toHaveText("114");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.screenshot({ path: "test-results/desktop.png" });
  expect(errors).toEqual([]);
});
test("complete intro with hub upgrade and replay", async ({ page }) => {
  test.setTimeout(100000);
  const errors = await load(page);
  const tap = async (id) => {
    const b = await page.locator("#label-" + id).boundingBox();
    await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
  };
  for (const id of ["p", "h", "h", "h", "c1", "c1"]) await tap(id);
  await page.locator("#speed").tap();
  await expect(page.locator("#stage")).toHaveText("Aşama 2/3", {
    timeout: 30000,
  });
  for (const id of ["h", "c2", "c2"]) await tap(id);
  await page.locator("#play").tap();
  await expect(page.locator("#hint")).toContainText("Merkez dolu", {
    timeout: 15000,
  });
  await page.screenshot({ path: "test-results/bottleneck.png" });
  await tap("h");
  await tap("h");
  await page.getByText(/Merkezi yükselt ·/).tap();
  await expect(page.locator("#credits")).toHaveText("92");
  await page.locator("#play").tap();
  await expect(page.locator("dialog")).toContainText("İlk Hat tamamlandı", {
    timeout: 45000,
  });
  await page.screenshot({ path: "test-results/finish.png" });
  await page.getByText("Tekrar oyna").tap();
  await expect(page.locator("#credits")).toHaveText("120");
  await expect(page.locator("#stage")).toHaveText("Aşama 1/3");
  expect(errors).toEqual([]);
});
test("onboarding leads to delivery, remembers settings and resumes", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page);
  await expect(page.locator("#goal")).toContainText("Şehre 40");
  await expect(page.locator("#label-p")).toHaveClass(/next/);
  await page.screenshot({ path: "test-results/small.png" });
  await page.locator("#skip").tap();
  await expect(page.locator("#label-p")).not.toHaveClass(/next/);
  await page.locator("#help").tap();
  await page.getByText("Rehberi aç", { exact: true }).tap();
  await page.locator("#menu").tap();
  await page.getByText("Sesi kapat", { exact: true }).tap();
  const next = async (id) => {
    const el = page.locator("#label-" + id);
    await expect(el).toHaveClass(/next/);
    const b = await el.boundingBox();
    await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
  };
  await next("p");
  await next("h");
  await expect(page.locator("#step")).toContainText("6 kredi");
  await page.screenshot({ path: "test-results/preview.png" });
  await page.locator("#confirm").tap();
  await next("h");
  await next("c1");
  await page.locator("#confirm").tap();
  await expect(page.locator("#play")).toHaveClass(/next/);
  await page.locator("#play").tap();
  await expect(page.locator("#progress")).not.toHaveText("0 / 40");
  await page.locator("#play").tap();
  const before = await page.locator("#progress").textContent();
  await page.reload();
  await expect(page.locator("dialog")).toContainText("Kaldığın yerden");
  await expect(page.locator("#credits")).toHaveText("106");
  await expect(page.locator("#progress")).toHaveText(before);
  await page.getByText("Devam et", { exact: true }).tap();
  await expect(page.locator("#progress")).not.toHaveText(before);
  await page.locator("#menu").tap();
  await expect(page.locator("dialog")).toContainText("Sesi aç");
  expect(errors).toEqual([]);
});

test("touch effects stay cosmetic and pause-safe; menu shows current release", async ({
  page,
}) => {
  const errors = await load(page);
  const canvas = page.locator("canvas");
  const box = await canvas.boundingBox();
  async function touch(id, type) {
    const [x, y] = await page.evaluate((id) => window.__stats().spots[id], id);
    await page.touchscreen.tap(box.x + x, box.y + y);
    await expect
      .poll(() => page.evaluate(() => window.__stats().lastEffect))
      .toBe(type);
  }
  await touch("tree0", "tree");
  await touch("tile3,8", "tile");
  await touch("rock0", "rock");
  await touch("c1", "city");
  await page.getByText("Kapat", { exact: true }).tap();
  await touch("h", "hub");
  await touch("tile3,8", "tile");
  await touch("p", "factory");
  await expect(page.locator("#credits")).toHaveText("120");
  await page.locator("#menu").tap();
  await page.getByText("Hakkında", { exact: true }).tap();
  await expect(page.locator("dialog")).toContainText("LogSpace");
  await expect
    .poll(() =>
      page.locator("dialog img").evaluate((icon) => icon.naturalWidth),
    )
    .toBeGreaterThan(0);
  await expect(page.locator("dialog")).toContainText(version);
  await page.getByText("Sürüm notları", { exact: true }).tap();
  await expect(page.locator("dialog")).toContainText("0.0.1");
  await expect(page.locator("dialog")).toContainText(version);
  await page.getByText("Menüye dön").tap();
  await page.getByText("Hareketi azalt").tap();
  await touch("tree0", "tree");
  await expect
    .poll(() => page.evaluate(() => window.__stats().moving))
    .toBe(false);
  await expect(page.locator("#credits")).toHaveText("120");
  expect(errors).toEqual([]);
});
