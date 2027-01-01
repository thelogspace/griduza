import { expect, test } from "@playwright/test";
test.use({
  viewport: { width: 320, height: 568 },
  hasTouch: true,
  isMobile: true,
});
const ready = (page) =>
  page.waitForFunction(() => window.__stats?.().calls > 0);
async function tap(page, id) {
  await page.waitForTimeout(350);
  let b, was;
  do {
    was = b;
    await page.waitForTimeout(60);
    b = await page.locator("#label-" + id).boundingBox();
  } while (b.x !== was?.x || b.y !== was.y);
  await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
}
// The last stage with the network of the second one, which cannot finish it.
async function last(page, index, stages) {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (e) => e.type() === "error" && errors.push(e.text()));
  await page.goto("/");
  await ready(page);
  await page.evaluate(
    async ({ index, stages }) => {
      const { openSave } = await import("/src/save.js");
      const { levels } = await import("/src/levels.js");
      const { applyCommand, advance, route, tick } =
        await import("/src/game.js");
      for (let i = 0; i < index; i++) {
        const save = openSave();
        save.best = { stars: 2, spent: 60 };
        if (!save.select(levels[i + 1].id, save.state)) throw Error("select");
      }
      const save = openSave(),
        s = save.state;
      for (const lines of stages) {
        for (const [from, to] of lines) {
          const path = route(s, from, to);
          if (!applyCommand(s, { type: "BUILD_EDGE", from, to, path }).ok)
            throw Error(from + to);
        }
        s.speed = 1;
        for (let i = 0; i < 400 && !s.notice; i++) tick(s);
        while (s.notice) advance(s, 100);
      }
      s.speed = 0;
      if (!save.write(s)) throw Error("write");
    },
    { index, stages },
  );
  await page.reload();
  await ready(page);
  await page.locator("#actions button").first().tap();
  return errors;
}
async function play(page) {
  if ((await page.locator("#play").textContent()) !== "Duraklat")
    await page.locator("#play").tap();
  if ((await page.locator("#speed").textContent()) === "1×")
    await page.locator("#speed").tap();
}
test("level 5 names the reason and ends with a second factory for the hub", async ({
  page,
}, info) => {
  test.setTimeout(120000);
  const errors = await last(page, 4, [
    [
      ["h1", "c1"],
      ["p2", "c3"],
      ["p1", "h1"],
    ],
    [
      ["h1", "c2"],
      ["p1", "c1"],
    ],
  ]);
  await play(page);
  await expect(page.locator("#step")).toContainText("Fabrika 1", {
    timeout: 60000,
  });
  await page.screenshot({ path: info.outputPath("5.png") });
  await page.locator("#play").tap();
  // The old line stands in the way of the new one, so it is sold first.
  await page.locator("#remove").tap();
  await page.waitForTimeout(400);
  const cell = await page.evaluate(async () => {
    const { openSave } = await import("/src/save.js");
    const { path } = openSave().state.edges.find((e) => e.to === "h1");
    return "tile" + path[Math.floor(path.length / 2)];
  });
  await page.touchscreen.tap(
    ...(await page.evaluate((id) => window.__stats().spots[id], cell)),
  );
  await page.waitForTimeout(400);
  await page.locator("#actions button").getByText("Sil ·").tap();
  await tap(page, "p2");
  await tap(page, "h1");
  await page.locator("#confirm").tap();
  await play(page);
  await expect(page.locator("dialog h2")).toBeVisible({ timeout: 60000 });
  await page.screenshot({ path: info.outputPath("5son.png") });
  expect(errors).toEqual([]);
});
test("level 6 names the full hub and ends with one upgrade", async ({
  page,
}, info) => {
  test.setTimeout(120000);
  const errors = await last(page, 5, [
    [
      ["h1", "c1"],
      ["h2", "c3"],
      ["p1", "h1"],
      ["p2", "h2"],
    ],
    [
      ["p2", "c2"],
      ["h2", "c4"],
    ],
  ]);
  await play(page);
  await expect(page.locator("#step")).toContainText("Merkez 2", {
    timeout: 60000,
  });
  await page.screenshot({ path: info.outputPath("6.png") });
  await page.locator("#play").tap();
  // The warning is about this hub, so one tap opens its card. A fast second one
  // must not pay for anything on it.
  const credits = await page.locator("#credits").textContent(),
    price = page.locator("dialog button").getByText("Yükselt").first();
  // Keep the two real touches inside the guard even on a slow browser worker.
  const now = Date.now();
  await page.clock.install({ time: new Date(now) });
  await page.clock.pauseAt(new Date(now + 1000));
  await tap(page, "h2");
  await page.clock.runFor(120);
  const b = await price.boundingBox();
  await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
  await page.clock.resume();
  await expect(price).toBeVisible();
  await expect(page.locator("#credits")).toHaveText(credits);
  await page.screenshot({ path: info.outputPath("6kart.png") });
  await page.locator("dialog button").getByText("Yükselt").first().tap();
  await play(page);
  await expect(page.locator("dialog h2")).toBeVisible({ timeout: 60000 });
  await page.screenshot({ path: info.outputPath("6son.png") });
  expect(errors).toEqual([]);
});
