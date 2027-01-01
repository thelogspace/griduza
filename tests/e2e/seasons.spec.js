import { expect, test } from "@playwright/test";
test.use({
  viewport: { width: 390, height: 844 },
  hasTouch: true,
  isMobile: true,
  deviceScaleFactor: 2,
});
const ready = (page) =>
  page.waitForFunction(() => window.__stats?.().calls > 0);
const act = (page, name) =>
  page.locator("#actions").getByText(name, { exact: true });
const credits = async (page) =>
  Number(await page.locator("#credits").textContent());
async function open(page) {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (e) => e.type() === "error" && errors.push(e.text()));
  await page.goto("/");
  await ready(page);
  return errors;
}
async function go(page) {
  await act(page, "Diğer modlar").tap();
  await page.locator(".modes").getByText("Üç Mevsim").tap();
  await expect(page.locator("dialog")).toBeHidden();
  await ready(page);
  await expect(page.locator("#purpose")).toContainText(
    "dar geçitten tek hat geçer",
  );
  await expect(page.locator("#label-c2")).not.toContainText("2.");
}
// Names go along with the board. A tap waits until this one stands still.
async function tap(page, id) {
  // Right after a window the same spot answers nobody, as for a second fast tap.
  await page.waitForTimeout(350);
  let b, was;
  do {
    was = b;
    await page.waitForTimeout(50);
    b = await page.locator("#label-" + id).boundingBox();
  } while (b.x !== was?.x || b.y !== was.y);
  await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
}
async function build(page, from, to, other) {
  const was = await credits(page);
  await tap(page, from);
  await tap(page, to);
  if (other) await page.locator("#other").tap();
  await page.locator("#confirm").tap();
  await expect.poll(() => credits(page)).toBeLessThan(was);
}
// Plays until the window with this title opens by itself.
async function until(page, title) {
  if ((await page.locator("#play").textContent()) !== "Duraklat")
    await page.locator("#play").tap();
  if ((await page.locator("#speed").textContent()) === "1×")
    await page.locator("#speed").tap();
  await expect(page.locator("dialog h2")).toHaveText(title, {
    timeout: 90000,
  });
}
test("both ways through the seasons end and stand side by side", async ({
  page,
}) => {
  test.setTimeout(240000);
  const errors = await open(page),
    dialog = page.locator("dialog"),
    main = () =>
      page.evaluate(() => localStorage.getItem("griduza.2.kampanya"));
  // A game of the first level is under way and has to stay as it is.
  await act(page, "Oyna").tap();
  await tap(page, "p");
  await tap(page, "h");
  await page.locator("#confirm").tap();
  await expect(page.locator("#credits")).toHaveText("114");
  await page.locator("#menu").tap();
  await act(page, "Ana menü").tap();
  await go(page);
  const kept = await main();
  // The west road leaves the pass free for the coast.
  await tap(page, "p1");
  await tap(page, "c1");
  await expect(page.locator("#instruction")).toContainText(
    /\d+ kredin kalır, dar geçit dolar/,
  );
  await page.locator("#other").tap();
  await expect(page.locator("#instruction")).toContainText(
    /\d+ kredin kalır, dar geçit boş/,
  );
  await page.locator("#confirm").tap();
  await until(page, "Yaz geliyor");
  const before = await credits(page);
  await dialog.locator(".way.coast").tap();
  await expect.poll(() => credits(page)).toBe(before + 20);
  await build(page, "p1", "h1");
  await build(page, "h1", "c2");
  // Opened again in the middle of the summer: the same network, and no second fund.
  const summer = await credits(page);
  await page.reload();
  await ready(page);
  await act(page, "Devam et").tap();
  await expect(page.locator("#goal")).toContainText("130 paket");
  expect(await credits(page)).toBe(summer);
  await until(page, "Sonbahar geliyor");
  await act(page, "Sonbahara geç").tap();
  await build(page, "h1", "c3");
  await tap(page, "h1");
  if (!(await dialog.isVisible())) await tap(page, "h1");
  await dialog.getByRole("button", { name: "Yükselt" }).tap();
  await until(page, "Üç mevsim tamam");
  await expect(dialog).toContainText("92");
  // The result comes back after the page was closed, and it counts as one network.
  await page.reload();
  await ready(page);
  await expect(page.locator("dialog h2")).toHaveText("Üç mevsim tamam");
  await expect(dialog).toContainText("92");
  await expect(dialog.locator("table")).toHaveCount(0);
  // The same moment again: the same credits, and the fund is not paid twice.
  await act(page, "Diğer yolu dene").tap();
  await expect(page.locator("dialog h2")).toHaveText("Yaz geliyor");
  expect(await credits(page)).toBe(before);
  // In the middle of it the page is opened again.
  await page.reload();
  await ready(page);
  await dialog.locator(".way.inland").tap();
  await expect.poll(() => credits(page)).toBe(before + 20);
  await build(page, "p1", "c3");
  await until(page, "Sonbahar geliyor");
  await act(page, "Sonbahara geç").tap();
  // Isparta wants three now, and one line brings two. Its own factory has no way out
  // left, so the rest comes over the pass.
  await build(page, "p2", "c2");
  await build(page, "p2", "c3");
  await until(page, "Üç mevsim tamam");
  await expect(dialog.locator("tr").nth(1).locator("td")).toHaveText([
    "Kıyı",
    "İç kesim",
  ]);
  await act(page, "İki ağı haritada gör").tap();
  await expect(page.locator("dialog h2")).toHaveText("Yeni ağım · İç kesim");
  await act(page, "İlk ağımı gör").tap();
  await expect(page.locator("dialog h2")).toHaveText("İlk ağım · Kıyı");
  await act(page, "Sonuca dön").tap();
  expect(await main()).toBe(kept);
  await act(page, "Ana menü").tap();
  await expect(act(page, "Devam et")).toBeVisible();
  await expect(dialog).toContainText("1. İlk Hat · Aşama 1/3");
  await expect(page.locator("#credits")).toHaveText("114");
  expect(errors).toEqual([]);
});
test("the back button, the sound and a full reset fit both games", async ({
  page,
}) => {
  test.setTimeout(60000);
  const errors = await open(page),
    dialog = page.locator("dialog"),
    sound = dialog.locator("label").filter({ hasText: "Ses" }).locator("input"),
    keys = () => page.evaluate(() => Object.keys(localStorage).sort());
  await act(page, "Oyna").tap();
  await page.locator("#menu").tap();
  await page.getByLabel("Ayarlar").tap();
  await sound.uncheck();
  await act(page, "Geri").tap();
  await act(page, "Ana menü").tap();
  await go(page);
  await build(page, "p1", "c1");
  await page.locator("#menu").tap();
  await page.getByLabel("Ayarlar").tap();
  await expect(sound).not.toBeChecked();
  // Its own menu starts the region over, so nothing here can erase the levels.
  await expect(dialog).not.toContainText("Verileri sıfırla");
  // The way back leads to the first screen, which remembers what was played last.
  await page.goBack();
  await expect(dialog).toContainText("Üç Mevsim · İlkbahar · 1/3");
  await act(page, "Devam et").tap();
  await expect(page.locator("#credits")).toHaveText("36");
  await page.goBack();
  await expect(dialog).toContainText("Üç Mevsim · İlkbahar · 1/3");
  await ready(page);
  expect((await keys()).join()).toContain("griduza.2.mevsim");
  await page.evaluate(async () => {
    const { openSave } = await import("/src/save.js");
    openSave().eraseAll();
  });
  expect((await keys()).join()).not.toContain("griduza.2.mevsim");
  expect(errors).toEqual([]);
});
