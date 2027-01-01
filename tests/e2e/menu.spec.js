import { expect, test } from "@playwright/test";
test.use({
  viewport: { width: 320, height: 568 },
  hasTouch: true,
  isMobile: true,
  deviceScaleFactor: 2,
});
const ready = (page) =>
  page.waitForFunction(() => window.__stats?.().calls > 0);
// Two finished levels, the third one open and the first with a network to look at.
const progress = (page) =>
  page.evaluate(async () => {
    const { openSave } = await import("/src/save.js");
    const { advance, applyCommand, route } = await import("/src/game.js");
    let save = openSave();
    const s = save.state,
      build = (from, to) =>
        applyCommand(s, {
          type: "BUILD_EDGE",
          from,
          to,
          path: route(s, from, to),
        });
    build("p", "h");
    build("h", "c1");
    s.speed = 1;
    for (let i = 0; i < 9000 && !s.completed; i++) {
      advance(s, 100);
      if (s.stage === 1 && s.edges.length < 3) build("p", "c2");
      if (!s.notice) s.speed = 1;
    }
    if (!s.completed) throw Error("Stuck in stage " + s.stage);
    save.best = { stars: 3, spent: s.spent };
    save.select("short-path", s);
    save = openSave();
    save.best = { stars: 2, spent: 70 };
    save.select("double-demand", save.state);
  });
test("one screen leads everywhere and the levels change without a new page", async ({
  page,
}) => {
  test.setTimeout(120000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (e) => e.type() === "error" && errors.push(e.text()));
  const dialog = page.locator("dialog"),
    act = (name) => dialog.getByRole("button", { name }),
    main = page.locator("#actions .primary"),
    credits = page.locator("#credits"),
    rows = dialog.locator(".levels button"),
    stored = () =>
      page.evaluate(() => {
        const data = JSON.parse(localStorage.getItem("griduza.2.kampanya"));
        return JSON.stringify([data.active, data.state, data.levels]);
      }),
    place = () =>
      dialog.evaluate((d) => {
        const { top, height } = d.getBoundingClientRect();
        return [top, height, d.scrollTop].join();
      });
  await page.goto("/");
  await ready(page);
  // Nothing was played yet: one tap starts the first map.
  for (const name of ["Oyna", "Bölümler", "Diğer modlar", "Ayarlar"])
    await expect(act(name)).toBeInViewport({ ratio: 1 });
  await main.tap();
  await expect(dialog).toBeHidden();
  await expect(page.locator("#goal")).toHaveText("Şehre 40 paket ulaştır");
  await progress(page);
  await page.reload();
  await ready(page);
  await expect(main).toContainText("3. Çift Talep");
  await page.evaluate(() => {
    window.same = true;
    // What the player sees of a change, picture by picture.
    window.seen = [];
    const look = () => {
      window.seen.push(!!document.querySelector("dialog.home[open]"));
      if (window.seen.length < 60) requestAnimationFrame(look);
    };
    window.watch = () => {
      window.seen = [];
      requestAnimationFrame(look);
    };
  });
  // Looking at two finished levels moves nothing and writes nothing.
  await act("Bölümler").tap();
  await rows.nth(0).tap();
  const before = await place(),
    save = await stored();
  await expect(rows.nth(0)).toHaveAttribute("aria-pressed", "true");
  await expect(rows.nth(0)).toBeFocused();
  await expect(act("Haritaya bak")).toBeInViewport({ ratio: 1 });
  await rows.nth(1).tap();
  await expect(rows.nth(0)).toHaveAttribute("aria-pressed", "false");
  await expect(rows.nth(1)).toBeFocused();
  await expect(act("Haritaya bak")).toBeHidden();
  await expect(act("Yeniden oyna")).toBeInViewport({ ratio: 1 });
  expect(await place()).toBe(before);
  expect(await stored()).toBe(save);
  await expect(rows.nth(3)).toBeDisabled();
  // A look at the finished network and the step back into the list.
  await rows.nth(0).tap();
  await act("Haritaya bak").tap();
  await expect(page.locator("#step")).toHaveText("Bitirdiğin harita");
  await page.locator("#confirm").tap();
  await expect(rows.nth(0)).toBeVisible();
  // A new level opens with one tap. The menu is never seen in between.
  await page.evaluate(() => window.watch());
  await rows.nth(2).tap();
  await expect(dialog).toBeHidden();
  await expect(page.locator(".arrival")).toContainText("3. Çift Talep");
  await expect
    .poll(() => page.evaluate(() => window.seen.length))
    .toBeGreaterThan(40);
  expect(await page.evaluate(() => window.seen)).not.toContain(true);
  // The same change again and again leaves one game: one payment for one tap.
  for (let i = 0; i < 3; i++)
    for (const at of [1, 2]) {
      await page.locator("#menu").tap();
      await act("Bölümler").tap();
      await rows.nth(at).tap();
      if (at === 1) await act("Yeniden oyna").tap();
      await expect(dialog).toBeHidden();
    }
  await expect(credits).toHaveText("120");
  for (const id of ["p1", "h1"]) {
    let b, was;
    do {
      was = b;
      await page.waitForTimeout(60);
      b = await page.locator("#label-" + id).boundingBox();
    } while (b.x !== was?.x || b.y !== was.y);
    await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
  }
  const price = Number(
    (await page.locator("#confirm").textContent()).match(/\d+/)[0],
  );
  await page.locator("#confirm").tap();
  await expect(credits).toHaveText(String(120 - price));
  // The first screen goes on with this very network. Escape leads one step back.
  await page.locator("#menu").tap();
  await act("Ayarlar").tap();
  await page.keyboard.press("Escape");
  await act("Ana menü").tap();
  await expect(main).toContainText("3. Çift Talep · Aşama 1/3");
  // Time stands still behind a menu.
  const turn = await page.locator("#progress").textContent();
  await page.waitForTimeout(600);
  await expect(page.locator("#progress")).toHaveText(turn);
  await main.tap();
  await expect(credits).toHaveText(String(120 - price));
  // Storage that refuses to write leaves the open network where it is.
  await page.locator("#menu").tap();
  await act("Bölümler").tap();
  await rows.nth(0).tap();
  await page.evaluate(() => {
    const { setItem } = Storage.prototype;
    Storage.prototype.setItem = () => {
      throw Error("full");
    };
    window.free = () => (Storage.prototype.setItem = setItem);
  });
  await act("Haritaya bak").tap();
  await expect(dialog).toContainText("Bölüm açılamadı");
  await page.evaluate(() => window.free());
  await act("Kapat").tap();
  await expect(credits).toHaveText(String(120 - price));
  // Into the endless map and out again. It was not played, so it is not offered.
  await page.locator("#menu").tap();
  await act("Ana menü").tap();
  await act("Diğer modlar").tap();
  await expect(act("Sonsuz Ağ")).toBeDisabled();
  await expect(act("Sonsuz Ağ")).toContainText("3. bölümü bitir");
  await page.keyboard.press("Escape");
  await expect(main).toBeVisible();
  expect(await page.evaluate(() => window.same)).toBe(true);
  expect(errors).toEqual([]);
});
test("a second fast tap stays out of the game behind a window", async ({
  page,
}) => {
  await page.goto("/");
  await ready(page);
  await expect(page.locator("#opening")).toHaveCount(0);
  const b = await page.locator("#actions .primary").boundingBox(),
    at = [b.x + b.width / 2, b.y + b.height / 2];
  await page.touchscreen.tap(...at);
  await page.touchscreen.tap(...at);
  await expect(page.locator("dialog")).toBeHidden();
  await expect(page.locator("#hint")).toContainText(
    "Fabrikadan Edirne’ye sürükle",
  );
  await expect(page.locator("#play")).toHaveText("Başlat");
  await expect(page.locator("#kit")).toBeHidden();
  // A tap elsewhere shows that the player goes on, so the same place answers again.
  await page.locator("#menu").tap();
  const go = page.locator("#actions .primary"),
    c = await go.boundingBox(),
    spot = [c.x + c.width / 2, c.y + c.height / 2];
  await page.evaluate(() => {
    window.seen = 0;
    document.addEventListener("pointerdown", (e) => {
      window.seen += Number(!e.target.closest("dialog"));
    });
  });
  await page.touchscreen.tap(...spot);
  await page.touchscreen.tap(20, 200);
  await page.touchscreen.tap(...spot);
  expect(await page.evaluate(() => window.seen)).toBe(2);
});
test("a game from before is taken away once and the new one stays", async ({
  page,
}) => {
  await page.addInitScript(() => {
    if (sessionStorage.seen) return;
    sessionStorage.seen = 1;
    localStorage["griduza.intro"] = '{"schemaVersion":9,"best":{"stars":3}}';
    localStorage["griduza.intro.backup"] = "{}";
    localStorage["baska.uygulama"] = "dursun";
  });
  await page.goto("/");
  await ready(page);
  const dialog = page.locator("dialog"),
    news = dialog.locator(".news");
  await expect(news).toHaveText(
    "Ağ kuralları değişti. Bölümler, rekorlar ve ayarlar sıfırlandı.",
  );
  await expect(news).toBeInViewport({ ratio: 1 });
  await page.screenshot({ path: "test-results/renewed.png" });
  const store = () => page.evaluate(() => ({ ...localStorage }));
  const now = await store();
  expect(now["griduza.intro"]).toBeUndefined();
  expect(now["griduza.intro.backup"]).toBeUndefined();
  // Nothing of another app is touched.
  expect(now["baska.uygulama"]).toBe("dursun");
  await progress(page);
  await page.reload();
  await ready(page);
  // Said once. What is won from now on stays.
  await expect(dialog).toContainText("2/32");
  await expect(news).toHaveCount(0);
  await page.reload();
  await ready(page);
  await expect(dialog).toContainText("2/32");
});
