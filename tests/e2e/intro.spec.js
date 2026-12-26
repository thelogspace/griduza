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
  console.log(stats);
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
