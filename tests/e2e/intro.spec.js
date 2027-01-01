import notes from "../../src/releases.json" with { type: "json" };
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
  await expect(page.locator("#actions .primary")).toHaveText("Oyna");
  await page.locator("#actions .primary").tap();
  return errors;
}
test("a player who takes time for the second line still gets the first delivery", async ({
  page,
}) => {
  const errors = await load(page);
  const tap = async (id) => {
    const b = await page.locator("#label-" + id).boundingBox();
    await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
  };
  for (const id of ["p", "h", "h"]) await tap(id);
  await expect(page.locator("#play")).toHaveText("Duraklat");
  // The hub fills up meanwhile and the factory stops sending.
  await page.waitForTimeout(6000);
  for (const id of ["h", "c1", "c1"]) await tap(id);
  await expect(page.locator("#progress")).toHaveText(/^([5-9]|\d\d) \/ 40$/, {
    timeout: 20000,
  });
  expect(errors).toEqual([]);
});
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
  // Neither the hub nor the city is presented as the only way.
  await expect(page.locator("#hint")).toContainText(
    "Merkeze veya Edirne’ye dokun.",
  );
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
  await expect(page.locator("#hint")).toContainText("kendiliğinden");
  await page.locator("#undo").tap();
  await expect(page.locator("#credits")).toHaveText("114");
  await tap("h");
  await tap("c1");
  await tap("c1");
  // Nothing is pressed: the game goes on once the line was not undone.
  await expect(page.locator("#progress")).not.toHaveText("0 / 40");
  await page.screenshot({ path: "test-results/flow.png" });
  const stats = await page.evaluate(() => window.__stats());
  console.log(stats.calls, stats.triangles);
  expect(stats.calls).toBeLessThanOrEqual(budget.drawCalls);
  // A target, not a limit. See the rules in docs/README_AI.md.
  if (stats.triangles > budget.trianglesIdeal)
    console.warn("Triangles above the ideal:", stats.triangles);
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
  await page.waitForTimeout(300);
  const { p, h } = await page.evaluate(() => window.__stats().spots);
  await page.mouse.move(...p);
  await page.mouse.down();
  await page.mouse.move(...h, { steps: 6 });
  await page.mouse.up();
  await expect(page.locator("#credits")).toHaveText("114");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.screenshot({ path: "test-results/desktop.png" });
  expect(errors).toEqual([]);
});
test("complete intro with hub upgrade and replay", async ({ page }) => {
  test.setTimeout(240000);
  const errors = await load(page);
  const tap = async (id) => {
    const b = await page.locator("#label-" + id).boundingBox();
    await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
  };
  await page.evaluate(() => {
    window.coins = 0;
    new MutationObserver((records) => {
      for (const r of records)
        for (const n of r.addedNodes)
          if (n.classList?.contains("bonus")) window.coins++;
    }).observe(document.body, { childList: true });
  });
  for (const id of ["p", "h", "h", "h", "c1", "c1"]) await tap(id);
  // Paused by the page itself as the second stage opens. While a slow machine takes
  // its time, the stores fill and the third stage, with its higher demand, comes.
  await page.evaluate(() => {
    const stage = document.querySelector("#stage");
    new MutationObserver((_, observer) => {
      if (stage.textContent !== "Aşama 2/3") return;
      observer.disconnect();
      document.querySelector("#play").click();
    }).observe(stage, { childList: true, characterData: true, subtree: true });
  });
  await page.locator("#speed").tap();
  await expect(page.locator("#stage")).toHaveText("Aşama 2/3", {
    timeout: 90000,
  });
  await expect(page.locator("#play")).toHaveText("Başlat");
  expect(await page.evaluate(() => window.coins)).toBe(1);
  await expect(page.locator(".bonus")).toHaveCount(0);
  for (const id of ["h", "c2", "c2"]) await tap(id);
  await page.locator("#play").tap();
  await expect(page.locator("#hint")).toContainText("Merkez yetmiyor", {
    timeout: 45000,
  });
  await expect(page.locator("#label-h")).toHaveText("Merkez");
  await expect(page.locator("#label-h")).toHaveClass(/alert/);
  await page.screenshot({ path: "test-results/bottleneck.png" });
  // A single tap on a warning opens the pinned choices. A second tap
  // on the board outside them now dismisses the panel.
  await tap("h");
  await expect(page.locator("dialog.pinned")).toBeVisible();
  await page.getByText(/^Yükselt ·/).tap();
  await expect(page.locator("#credits")).toHaveText("92");
  await page.locator("#play").tap();
  await expect(page.locator("dialog")).toContainText("İlk Hat tamamlandı", {
    timeout: 90000,
  });
  await page.screenshot({ path: "test-results/finish.png" });
  await page.getByText("Baştan dene").tap();
  await expect(page.locator("#credits")).toHaveText("120");
  await expect(page.locator("#stage")).toHaveText("Aşama 1/3");
  expect(errors).toEqual([]);
});
test("the second city shows both ways and each step has its own answer", async ({
  page,
}) => {
  test.setTimeout(120000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page),
    dialog = page.locator("dialog"),
    credits = page.locator("#credits"),
    answer = (text) => dialog.getByRole("button", { name: text });
  const tap = async (id) => {
    const b = await page.locator("#label-" + id).boundingBox();
    await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
  };
  for (const id of ["p", "h", "h", "h", "c1", "c1"]) await tap(id);
  await page.locator("#speed").tap();
  await expect(page.locator("#stage")).toHaveText("Aşama 2/3", {
    timeout: 60000,
  });
  await page.locator("#play").tap();
  await expect(credits).toHaveText("126");
  // From the hint or from the city, the same card and nothing paid.
  await page.locator("#confirm").tap();
  await expect(dialog).toContainText("Toplam 34 kredi");
  await expect(answer("Fabrikayı gör")).toBeInViewport({ ratio: 1 });
  await answer("Fabrika").tap();
  await expect(dialog).toContainText("Fabrika → Tekirdağ 20 kredi");
  await expect(dialog).toBeInViewport({ ratio: 1 });
  await answer("Vazgeç").tap();
  await expect(credits).toHaveText("126");
  await tap("c2");
  await answer("İki yolu gör").tap();
  await answer("Hat kur").tap();
  await expect(credits).toHaveText("112");
  // The upgrade is another answer. Without it the line stays.
  await expect(answer("Yükselt")).toBeVisible();
  await answer("Kapat").tap();
  await expect(credits).toHaveText("112");
  await expect(dialog).toBeHidden();
  await page.locator("#undo").tap();
  await expect(credits).toHaveText("126");
  // The other way needs one answer only.
  await page.locator("#confirm").tap();
  await answer("Fabrika").tap();
  await answer("Hat kur").tap();
  await expect(credits).toHaveText("106");
  await expect(dialog).toBeHidden();
  await expect(page.locator("#play")).toHaveClass(/next/);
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

  await expect(page.getByRole("switch")).toHaveCount(0);
  await page.getByLabel("Ayarlar").tap();
  const sound = page.getByRole("switch", { name: "Ses" });
  const ambience = page.getByRole("slider", { name: "Ambiyans" });
  await expect(page.getByRole("slider")).toHaveCount(3);
  await ambience.fill("17");
  await expect(sound).toBeChecked();
  await sound.tap();
  await expect(sound).not.toBeChecked();
  await expect(ambience).toHaveValue("17");
  await page.screenshot({ path: "test-results/settings-small.png" });
  await page.locator("#actions").getByText("Geri").tap();
  await page.getByText("Devam et", { exact: true }).tap();

  const next = async (id) => {
    const el = page.locator("#label-" + id);
    await expect(el).toHaveClass(/next/);
    const b = await el.boundingBox();
    await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
  };
  // The finger shows the first line and leaves as soon as the player begins.
  await expect(page.locator("#finger")).toHaveCount(1);
  await next("p");
  await expect(page.locator("#finger")).toHaveCount(0);
  await next("h");
  await expect(page.locator("#confirm")).toHaveText("Hat kur · 6 kredi");
  await page.screenshot({ path: "test-results/preview.png" });
  await page.locator("#confirm").tap();
  await next("h");
  await next("c1");
  await page.locator("#confirm").tap();
  await expect(page.locator("#progress")).not.toHaveText("0 / 40");
  await page.locator("#play").tap();
  const before = await page.locator("#progress").textContent();
  await page.reload();
  await expect(page.locator("#actions .primary")).toContainText("1. İlk Hat");
  await expect(page.locator("#credits")).toHaveText("106");
  await expect(page.locator("#progress")).toHaveText(before);
  await page.getByText("Devam et", { exact: true }).tap();
  await expect(page.locator("#progress")).not.toHaveText(before);
  await page.locator("#menu").tap();

  await page.getByLabel("Ayarlar").tap();
  await expect(sound).not.toBeChecked();
  await expect(ambience).toHaveValue("17");
  await expect(
    page.getByRole("switch", { name: "Oyun rehberi" }),
  ).toBeChecked();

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
  // The nearer camera leaves the stones at the rim outside.
  const rock = await page.evaluate(() =>
    Object.entries(window.__stats().spots).find(
      ([id, [x]]) => id.startsWith("rock") && x > 20 && x < innerWidth - 20,
    ),
  );
  if (rock) await touch(rock[0], "rock");
  // A city cannot start a line: it answers with the first step, not a card.
  await touch("c1", "city");
  await expect(page.locator("#hint")).toContainText("Şimdi fabrikaya dokun");
  await expect(page.locator("dialog")).toBeHidden();
  await touch("h", "hub");
  await touch("tile3,8", "tile");
  await touch("p", "factory");
  await expect(page.locator("#credits")).toHaveText("120");
  await page.locator("#menu").tap();
  await page.getByLabel("Ayarlar").tap();
  await page.getByText("Hakkında", { exact: true }).tap();
  await expect(page.locator("dialog")).toContainText("LogSpace");
  await expect
    .poll(() =>
      page.locator("dialog img").evaluate((icon) => icon.naturalWidth),
    )
    .toBeGreaterThan(0);
  await expect(page.locator("dialog")).toContainText(version);
  await page.getByRole("tab", { name: "Nasıl oynanır?" }).tap();
  await expect(page.locator("dialog")).toContainText("Etiketlerdeki renk");
  await page.getByRole("tab", { name: "Sürüm notları" }).tap();
  await expect(page.locator(".releases article h3 span")).toHaveText(
    notes.slice(0, 5).map((n) => n.version),
  );
  await expect(page.locator("dialog")).toContainText(version);
  await page.locator("#actions").getByText("Geri").tap();

  await page.getByRole("switch", { name: "Hareketi azalt" }).tap();
  await page.locator("#actions").getByText("Geri").tap();
  await page.getByText("Devam et", { exact: true }).tap();

  await touch("tree0", "tree");
  await expect
    .poll(() => page.evaluate(() => window.__stats().moving))
    .toBe(false);
  await expect(page.locator("#credits")).toHaveText("120");
  expect(errors).toEqual([]);
});

test("settings pause the game and preserve speed; thin lines are selectable", async ({
  page,
}) => {
  const errors = await load(page);
  const canvas = await page.locator("canvas").boundingBox();
  const tap = async (id) => {
    const [x, y] = await page.evaluate((id) => window.__stats().spots[id], id);
    await page.touchscreen.tap(canvas.x + x, canvas.y + y);
  };
  await tap("p");
  await tap("h");
  await page.locator("#confirm").tap();
  await page.locator("#speed").tap();
  await page.locator("#menu").tap();
  await page.screenshot({ path: "test-results/menu.png" });
  await expect(page.locator("#play")).toHaveText("Başlat");
  await page.getByLabel("Ayarlar").tap();
  await expect(page.getByRole("switch")).toHaveCount(3);
  await page.getByRole("switch", { name: "Oyun rehberi" }).tap();
  await page.getByRole("switch", { name: "Ses" }).tap();
  await page.locator("#actions").getByText("Geri").tap();
  await page.getByText("Devam et", { exact: true }).tap();
  await expect(page.locator("#play")).toHaveText("Duraklat");
  await expect(page.locator("#speed")).toContainText("2×");
  await page.locator("#remove").tap();
  const [a, b] = await page.evaluate(() => {
    const { spots } = window.__stats();
    return [spots["tile3,5"], spots["tile4,5"]];
  });
  await page.touchscreen.tap(
    canvas.x + (a[0] + b[0]) / 2 - 10,
    canvas.y + (a[1] + b[1]) / 2 + 12,
  );
  await expect(page.locator("dialog")).toContainText("Hat silinsin mi?");
  await page.getByRole("button", { name: "Vazgeç" }).tap();
  await expect(page.locator("#credits")).toHaveText("114");
  expect(errors).toEqual([]);
});

test("a game paused before the second line stays paused in the first level", async ({
  page,
}) => {
  const errors = await load(page);
  const tap = async (id) => {
    const b = await page.locator("#label-" + id).boundingBox();
    await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
  };
  for (const id of ["p", "h", "h"]) await tap(id);
  await expect(page.locator("#play")).toHaveText("Duraklat");
  await page.locator("#play").tap();
  for (const id of ["h", "c1", "c1"]) await tap(id);
  await expect(page.locator("#credits")).toHaveText("106");
  await expect(page.locator("#play")).toHaveClass(/next/);
  await page.waitForTimeout(3500);
  await expect(page.locator("#play")).toHaveText("Başlat");
  expect(errors).toEqual([]);
});
test("a swipe beside the board stays in the game", async ({ page }) => {
  await page.goto("about:blank");
  await load(page);
  const touch = await page.context().newCDPSession(page),
    send = (type, touchPoints) =>
      touch.send("Input.dispatchTouchEvent", { type, touchPoints });
  await send("touchStart", [{ x: 60, y: 175 }]);
  for (let x = 80; x <= 360; x += 20) {
    await send("touchMove", [{ x, y: 175 }]);
    await page.waitForTimeout(16);
  }
  await send("touchEnd", []);
  await page.waitForTimeout(900);
  await expect(page.locator("#goal")).toBeVisible();
});
test("an older tab does not write over the newer one", async ({ page }) => {
  await load(page);
  const newer = await page.context().newPage();
  await newer.goto("/");
  await newer.evaluate(async () => {
    const { openSave } = await import("/src/save.js");
    const save = openSave();
    save.best = { stars: 3, spent: 50 };
    if (!save.select("short-path", save.state)) throw Error("select");
  });
  await page.bringToFront();
  await page.locator("#speed").tap();
  await expect(page.locator("dialog")).toContainText("2. Kısa Yol");
  const kept = await page.evaluate(async () => {
    const { openSave } = await import("/src/save.js");
    return openSave().bestOf("intro");
  });
  expect(kept).toMatchObject({ stars: 3, spent: 50 });
});
