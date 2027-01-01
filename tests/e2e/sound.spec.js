import { expect, test } from "@playwright/test";
test.use({
  viewport: { width: 390, height: 844 },
  hasTouch: true,
  isMobile: true,
});
// Writes down every looping recording: the menu music is the one of 30 seconds.
const listen = (page) =>
  page.addInitScript(() => {
    window.loops = [];
    const { start, stop } = AudioBufferSourceNode.prototype;
    AudioBufferSourceNode.prototype.start = function (...a) {
      if (this.buffer.duration > 25 && this.loop)
        window.loops.push({ node: this, stopped: false });
      return start.apply(this, a);
    };
    AudioBufferSourceNode.prototype.stop = function (...a) {
      const own = window.loops.find((l) => l.node === this);
      if (own) own.stopped = true;
      return stop.apply(this, a);
    };
  });
// The rule of real phones: nothing is heard before a finger has left the glass. The
// test tool itself counts as a touch for the browser, so the rule is set up here.
const hush = (page) =>
  page.addInitScript(() => {
    let touched = false;
    const waiting = [],
      { resume } = AudioContext.prototype;
    window.addEventListener("pointerup", () => (touched = true), true);
    window.AudioContext = class extends AudioContext {
      constructor() {
        super();
        this.suspend();
      }
      async resume() {
        if (!touched) return new Promise((done) => waiting.push(done));
        await resume.call(this);
        for (const done of waiting.splice(0)) done();
      }
    };
  });
const music = (page) =>
  page.evaluate(() =>
    window.loops.map(
      (l) => l.node.context.state + (l.stopped ? " stopped" : " playing"),
    ),
  );
test("the menu opens without an extra tap when audio is unavailable", async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.AudioContext = undefined;
  });
  await page.goto("/");
  await expect(page.locator("dialog.home")).toBeVisible();
  await expect(page.locator("#opening")).toHaveCount(0);
});
test("the first tap starts the menu music, and only a board ends it", async ({
  page,
}) => {
  await listen(page);
  await hush(page);
  await page.goto("/");
  const opening = page.locator("#opening"),
    dialog = page.locator("dialog");
  await expect(opening).toContainText("Başlamak için dokun");
  await expect.poll(() => music(page)).toEqual(["suspended playing"]);
  await opening.tap();
  await expect(opening).toHaveCount(0);
  await expect.poll(() => music(page)).toEqual(["running playing"]);
  // The tap belonged to the opening screen alone.
  await expect(dialog).toHaveClass(/home/);
  const button = (name) => dialog.getByRole("button", { name });
  const goesOn = async () => {
    await page.waitForTimeout(500);
    expect(await music(page)).toEqual(["running playing"]);
  };
  await button("Ayarlar").tap();
  await goesOn();
  await button("Hakkında").tap();
  await goesOn();
  await button("Geri").tap();
  await button("Geri").tap();
  await button("Bölümler").tap();
  await goesOn();
  await button("Geri").tap();
  await button("Diğer modlar").tap();
  await goesOn();
  await button("Geri").tap();
  await button("Oyna").tap();
  await expect(dialog).toBeHidden();
  await expect.poll(() => music(page)).toEqual(["running stopped"]);
  // Settings that are opened over a board leave the sounds of the board alone.
  await page.getByRole("button", { name: "Menü" }).tap();
  await page.waitForTimeout(500);
  expect(await music(page)).toEqual(["running stopped"]);
});
test("without sound or music nothing waits for a tap", async ({ page }) => {
  await listen(page);
  await page.goto("/");
  const opening = page.locator("#opening"),
    dialog = page.locator("dialog");
  // This browser allows music at once, so the opening screen leaves by itself.
  await expect(opening).toHaveCount(0);
  await expect.poll(() => music(page)).toEqual(["running playing"]);
  await dialog.getByRole("button", { name: "Ayarlar" }).tap();
  await dialog.getByRole("switch", { name: "Ses" }).uncheck();
  await page.reload();
  await expect(dialog).toHaveClass(/home/);
  await expect(opening).toHaveCount(0);
  expect(await music(page)).toEqual([]);
});
