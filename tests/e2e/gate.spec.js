import { expect, test } from "@playwright/test";
// The mountain gate of level 19 with real touches.
test.use({
  viewport: { width: 360, height: 800 },
  hasTouch: true,
  isMobile: true,
});
const ready = (page) =>
  page.waitForFunction(() => window.__stats?.().calls > 0);
const spot = (page, id) =>
  page.evaluate((id) => window.__stats().spots[id], id);
test("the gate is paid once, after a question, and stays open without its line", async ({
  page,
}) => {
  test.setTimeout(150000);
  await page.goto("/icon.svg");
  await page.evaluate(async () => {
    const { openSave } = await import("/src/save.js"),
      { levels } = await import("/src/levels.js"),
      save = openSave();
    save.write(save.state);
    const data = JSON.parse(localStorage.getItem("griduza.2.kampanya"));
    data.best = { stars: 3, spent: 40 };
    for (const l of levels) {
      if (l.id === "mountain-road") break;
      if (l.id !== "intro")
        data.levels[l.id] = { state: null, best: { stars: 2, spent: 400 } };
    }
    data.levels["mountain-road"] = { state: null, best: null };
    data.active = "mountain-road";
    localStorage.setItem("griduza.2.kampanya", JSON.stringify(data));
  });
  await page.goto("/");
  await ready(page);
  await page.locator("#actions button").first().tap();
  const step = page.locator("#step"),
    credits = page.locator("#credits"),
    confirm = page.locator("#confirm");
  await expect(page.locator(".toll")).toHaveText("Geçit · 16");
  await page.waitForTimeout(2500);
  // A tap tells what it costs and that nobody has to.
  await page.touchscreen.tap(...(await spot(page, "tile10,7")));
  await expect(step).toHaveText("Dağ geçidi · kapalı");
  await expect(page.locator("#instruction")).toContainText("16 kredi");
  await expect(page.locator("#instruction")).toContainText("bedava");
  // Two taps offer the free way first.
  await page.touchscreen.tap(...(await spot(page, "p1")));
  await page.waitForTimeout(300);
  await page.touchscreen.tap(...(await spot(page, "c1")));
  await expect(confirm).toHaveText("Hat kur · 40 kredi");
  await page.locator("#other").tap();
  await expect(confirm).toHaveText("Geçidi aç · 48 kredi");
  await page.locator("#cancel").tap();
  // A stroke through the gate is not a purchase yet.
  const touch = await page.context().newCDPSession(page),
    send = (type, at) =>
      touch.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: at ? [{ x: at[0], y: at[1], id: 1 }] : [],
      }),
    points = [];
  for (const id of ["p1", "10,3", "10,8", "10,12", "8,12", "c1"])
    points.push(await spot(page, id.includes(",") ? "tile" + id : id));
  await send("touchStart", points[0]);
  for (let i = 1; i < points.length; i++)
    for (let j = 1; j <= 8; j++)
      await send(
        "touchMove",
        points[i - 1].map((v, k) => v + ((points[i][k] - v) * j) / 8),
      );
  await send("touchEnd");
  // The browser takes no click right after a stroke, and no hand is that quick.
  await page.waitForTimeout(500);
  await expect(confirm).toHaveText(/^Geçidi aç · \d+ kredi$/);
  await expect(credits).toHaveText("110");
  const price = Number((await confirm.textContent()).match(/\d+/)[0]);
  await confirm.tap();
  await expect(credits).toHaveText(String(110 - price));
  await expect(page.locator(".toll")).toHaveCount(0);
  // One step back shuts it again and pays everything back.
  await page.locator("#undo").tap();
  await expect(credits).toHaveText("110");
  await expect(page.locator(".toll")).toHaveCount(1);
  await page.touchscreen.tap(...(await spot(page, "p1")));
  await page.waitForTimeout(300);
  await page.touchscreen.tap(...(await spot(page, "c1")));
  if (!(await confirm.textContent()).startsWith("Geçidi"))
    await page.locator("#other").tap();
  await confirm.tap();
  await expect(credits).toHaveText("62");
  // Without the line only the line is paid back. The gate is open, also later.
  await page.locator("#remove").tap();
  await page.touchscreen.tap(...(await spot(page, "tile10,10")));
  await page
    .locator("dialog button")
    .getByText(/^Sil ·/)
    .tap();
  await expect(credits).toHaveText("86");
  await page.reload();
  await ready(page);
  await page.locator("#actions button").first().tap();
  await expect(credits).toHaveText("86");
  await expect(page.locator(".toll")).toHaveCount(0);
});
