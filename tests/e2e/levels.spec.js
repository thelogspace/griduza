import { expect, test } from "@playwright/test";
import budget from "../../.logspace/budgets.json" with { type: "json" };
import { old } from "../fixtures/oldmaps.js";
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
  // The tests of levels 5 and 6 know the cells of the maps from before 1.2.1. The
  // maps of today are played in variety.spec.js.
  if ([4, 5].includes(count))
    for (const map of old)
      await page.route("**/levels/" + map.id + ".json*", (route) =>
        route.fulfill({
          contentType: "text/javascript",
          body: "export default " + JSON.stringify(map),
        }),
      );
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
  } else await page.locator("#actions .primary").tap();
  return errors;
}
const ready = (page) =>
  page.waitForFunction(() => window.__stats?.().calls > 0);
async function tap(page, id) {
  // Names go along with the board. A tap waits until this one stands still.
  let b, was;
  do {
    was = b;
    await page.waitForTimeout(50);
    b = await page.locator("#label-" + id).boundingBox();
  } while (b.x !== was?.x || b.y !== was.y);
  await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
}
test("levels unlock in order and keep separate progress", async ({ page }) => {
  test.setTimeout(60000);
  const errors = await load(page, 1);
  const dialog = page.locator("dialog");
  await expect(dialog).toContainText("2. Kısa Yol");
  await page.locator("#actions .primary").tap();
  await page.locator("#plan").tap();
  await expect(dialog).toContainText("Aydın");
  await expect(
    dialog.locator("tr").filter({ hasText: "Aydın" }).locator("td"),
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
  await page.getByText("Bölümler", { exact: true }).tap();
  const rows = page.locator(".levels button");
  await expect(rows).toHaveCount(8);
  await expect(rows.nth(0)).toContainText("★★☆ 60");
  await expect(rows.nth(1)).toHaveClass(/current/);
  await expect(rows.nth(1)).toContainText("Yarım 1/3");
  await expect(rows.nth(2)).toBeDisabled();
  await page.screenshot({ path: "test-results/levels.png" });
  // The old save knows the result of the first level, but no network to look at.
  await rows.nth(0).tap();
  await expect(page.getByText("Ağı incele")).toBeHidden();
  await page.getByText("Yeniden oyna", { exact: true }).tap();
  await expect(page.locator("#label-p")).toHaveText("Fabrika");
  await expect(page.locator("#credits")).toHaveText("120");
  await page.locator("#menu").tap();
  await page.getByText("Bölümler", { exact: true }).tap();
  await expect(rows.nth(1)).toContainText("Yarım 1/3");
  // A half finished level goes on with one tap.
  await rows.nth(1).tap();
  await expect(dialog).toBeHidden();
  await expect(page.locator("#credits")).toHaveText("106");
  await expect(page.locator("#play")).toHaveText("Duraklat");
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
  // The next level is there at once, without a window in between.
  await expect(page.locator("dialog")).toBeHidden();
  await expect(page.locator("#label-p1")).toHaveText("Fabrika");
  await expect(page.locator("#credits")).toHaveText("120");
  expect(errors).toEqual([]);
});
for (let i = 1; i < 8; i++)
  test("level " + (i + 1) + " renders within budget", async ({ page }) => {
    const errors = await load(page, i);
    await page.locator("#actions .primary").tap();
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
  await page.locator("#actions .primary").tap();
  const touch = async (id) => {
    const [x, y] = await page.evaluate((id) => window.__stats().spots[id], id);
    await page.touchscreen.tap(x, y);
  };
  await expect(page.locator("#build")).toHaveText("İnşa et");
  // This cell touches a city, so it also proves that the tap is precise enough.
  await touch("tile10,2");
  await expect(page.locator("#confirm")).toHaveText("Kur · 1 hak");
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
  await page.getByText("Diğer modlar", { exact: true }).tap();
  await page.getByText("Sonsuz Ağ", { exact: true }).tap();
  const dialog = page.locator("dialog");
  await expect(dialog).toBeHidden();
  await expect(page.locator("#progress")).toHaveText("30 sn kaldı · 0 paket");
  const touch = async (id) => {
    const [x, y] = await page.evaluate((id) => window.__stats().spots[id], id);
    await page.touchscreen.tap(x, y);
  };
  await expect(page.locator("#build")).toHaveText("İnşa et");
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
  await page.locator("#actions .primary").tap();
  await page.locator("#menu").tap();
  await page.getByLabel("Ayarlar").tap();
  const b = await page.locator(".erase").boundingBox();
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(400);
  await page.mouse.up();
  await page.waitForTimeout(1300);
  await expect(page.locator("dialog")).toContainText("Verileri sıfırla");
  const reload = page.waitForEvent(
    "framenavigated",
    (frame) => frame === page.mainFrame(),
  );
  await page.mouse.down();
  await expect(page.locator(".erase")).toContainText("Bırakınca");
  await page.mouse.up();
  await reload;
  await expect(page.locator("#actions .primary")).toHaveText("Oyna");
  await page.locator("#actions .primary").tap();
  await page.locator("#menu").tap();
  await page.getByText("Bölümler", { exact: true }).tap();
  await expect(page.locator(".levels button").nth(1)).toBeDisabled();
  expect(errors).toEqual([]);
});
// Save the second stage of a level, reached with the given lines, and open it.
// With `third`, the extra lines carry it on to the third.
async function openStage(
  page,
  lines,
  extra = [],
  ticks = 70,
  duringNotice = false,
  third = false,
) {
  const paths = await page.evaluate(
    async ([lines, extra, ticks, duringNotice, third]) => {
      const { openSave } = await import("/src/save.js");
      const { advance, alternative, applyCommand, route, tick } =
        await import("/src/game.js");
      const save = openSave(),
        s = save.state;
      const build = ([from, to, other]) => {
        if (other === "sell") {
          const { id } = s.edges.find((e) => e.from === from && e.to === to);
          applyCommand(s, { type: "DELETE_EDGE", id });
          return;
        }
        const first = route(s, from, to),
          path = other ? alternative(s, from, to, first) : first;
        if (!applyCommand(s, { type: "BUILD_EDGE", from, to, path }).ok)
          throw Error("Cannot build " + from + to);
      };
      lines.forEach(build);
      s.speed = 1;
      for (let i = 0; i < 500 && !s.notice; i++) tick(s);
      if (!s.notice)
        throw Error(
          "Stuck in stage " +
            s.stage +
            ", " +
            s.ratio +
            ", " +
            s.stageDelivered,
        );
      while (!duringNotice && s.notice) advance(s, 100);
      extra.forEach(build);
      s.speed = 1;
      for (let i = 0; third && i < 500 && !s.notice; i++) tick(s);
      while (third && s.notice) advance(s, 100);
      for (let i = 0; i < ticks; i++) tick(s);
      if (!save.write(s)) throw Error("write");
      return s.edges.map((e) => [e.from + e.to, e.path]);
    },
    [lines, extra, ticks, duringNotice, third],
  );
  await page.reload();
  await ready(page);
  // Continue the saved game, which also starts the flow.
  await page.locator("#actions button").first().tap();
  return Object.fromEntries(paths);
}
const tight = [
  ["p1", "h1"],
  ["h1", "c1"],
  ["h1", "c2"],
  ["p2", "h2"],
  ["h2", "c3"],
];
const close = (page) => page.getByText("Kapat", { exact: true }).tap();
test("level 4 leads from the first warning to the next stage", async ({
  page,
}) => {
  test.setTimeout(90000);
  const errors = await load(page, 3);
  const paths = await openStage(page, tight);
  const step = page.locator("#step"),
    label = page.locator("#label-p1"),
    dialog = page.locator("dialog");
  await expect(step).toHaveText("Fabrika 1 üretimi yetmiyor · 2/3");
  await expect(label).toHaveClass(/alert/);
  await expect(page.locator("#label-p2")).not.toHaveClass(/next/);
  // The warning opens the city that goes short, with a way to help it.
  await expect(page.locator("#confirm")).toHaveText("İncele");
  await page.locator("#confirm").tap();
  await expect(dialog).toContainText("! Fabrika 1 üretimi yetmiyor · 2/3");
  await expect(dialog.getByText("Başka kaynağı dene")).toBeVisible();
  await close(page);
  // Pausing keeps the diagnosis on the board and in the inspection.
  await page.locator("#play").tap();
  await expect(step).toHaveText("Fabrika 1 üretimi yetmiyor · 2/3");
  await page.locator("#build").tap();
  await tap(page, "c1");
  await expect(dialog).toContainText("! Fabrika 1 üretimi yetmiyor · 2/3");
  await close(page);
  await tap(page, "h1");
  await expect(dialog).toContainText("yeterince paket gelmiyor");
  await expect(dialog).toContainText("Şimdi etkisi yok");
  await expect(dialog).toContainText("Yükselt · 20 kredi");
  await close(page);
  await page.locator("#build").tap();
  await tap(page, "p2");
  await tap(page, "c2");
  await page.locator("#confirm").tap();
  await page.locator("#play").tap();
  // The first warning is gone, but Ankara still waits.
  await expect(step).toHaveText("Ankara için 1 paket eksik", {
    timeout: 20000,
  });
  await expect(page.locator("#instruction")).toContainText("Konya iki hattan");
  await page.locator("#remove").tap();
  const path = paths.h1c2,
    [x, y] = path[Math.floor(path.length / 2)];
  await page.touchscreen.tap(
    ...(await page.evaluate((k) => window.__stats().spots[k], "tile" + [x, y])),
  );
  await expect(dialog).toContainText("Merkez 1 → Konya");
  await dialog.getByText("Sil · ").tap();
  await page.locator("#plan").tap();
  await page.getByText("10 tur dene").tap();
  await expect(dialog).toContainText("%100 karşılandı");
  await page.getByText("Ağa dön").tap();
  await page.locator("#play").tap();
  await expect(page.locator("#stage")).toHaveText("Aşama 3/3", {
    timeout: 20000,
  });
  expect(errors).toEqual([]);
});
test("a trial leads to the short city and changes nothing", async ({
  page,
}) => {
  const errors = await load(page, 3);
  await openStage(page, tight);
  const dialog = page.locator("dialog"),
    step = page.locator("#step"),
    speed = page.locator("#play"),
    credits = await page.locator("#credits").textContent();
  await page.locator("#speed").tap();
  await expect(page.locator("#speed")).toHaveText("2×");
  await page.locator("#plan").tap();
  await page.getByText("10 tur dene").tap();
  await page.locator(".result.short").filter({ hasText: "Ankara" }).tap();
  await expect(dialog).toBeHidden();
  await expect(page.locator("#label-c1")).toHaveClass(/next/);
  await expect(step).toHaveText("Ankara");
  await expect(speed).toHaveText("Duraklat");
  await expect(page.locator("#speed")).toHaveText("2×");
  // A city that opens later shows its stage and cannot be built to.
  await speed.tap();
  await page.locator("#plan").tap();
  await page.getByText("10 tur dene").tap();
  await page.getByText("Sonraki aşama").tap();
  await page.locator(".result.short").filter({ hasText: "Kayseri" }).tap();
  await expect(speed).toHaveText("Başlat");
  await expect(page.locator("#instruction")).toContainText(
    "3. aşamada açılacak",
  );
  const closed = page.locator("#label-c4");
  await expect(closed).toHaveClass(/next/);
  await expect(page.locator("#confirm")).toBeHidden();
  await tap(page, "p2");
  await expect(closed).not.toHaveClass(/next/);
  await expect(page.locator("#credits")).toHaveText(credits);
  expect(errors).toEqual([]);
});
test("level 3 shows what an upgrade changes before it is paid", async ({
  page,
}) => {
  const errors = await load(page, 2);
  await openStage(
    page,
    [
      ["p1", "h1"],
      ["h1", "c1"],
    ],
    [["h1", "c2"]],
  );
  const credits = page.locator("#credits"),
    before = await credits.textContent();
  await expect(page.locator("#step")).toHaveText(
    "Merkez dağıtımı yetmiyor · 2/3",
  );
  await page.locator("#confirm").tap();
  // The upgrade and the straight line stand side by side, on the smallest phone too.
  const ways = page.locator("dialog .choices");
  await expect(ways).toContainText(/Yükselt\s*20 kredi\s*%66 → %100/);
  await expect(ways).toContainText(/Adana hattı\s*\d+ kredi\s*%66 → %100/);
  // One price, two marks on the hub: what it keeps and what it sends.
  await expect(page.locator(".sign.grows")).toHaveText([
    "Depo 12 → 20",
    "Kapı 2 → 4",
  ]);
  await page.setViewportSize({ width: 320, height: 568 });
  await expect(ways).toBeInViewport({ ratio: 1 });
  await expect(page.locator(".outlet")).toContainText("Hatay hattı 18 kredi");
  await expect(page.locator(".outlet")).toBeInViewport({ ratio: 1 });
  const notice = await page.locator(".outlet").boundingBox();
  const buttons = await page.locator("#actions").boundingBox();
  expect(notice.y + notice.height).toBeLessThanOrEqual(buttons.y - 16);
  await expect
    .poll(async () => {
      const hub = await page.locator("#label-h1").boundingBox();
      const city = await page.locator("#label-c2").boundingBox();
      const panel = await page.locator("dialog").boundingBox();
      return (
        city.y + city.height <= panel.y &&
        (hub.x + hub.width <= city.x ||
          city.x + city.width <= hub.x ||
          hub.y + hub.height <= city.y ||
          city.y + city.height <= hub.y)
      );
    })
    .toBe(true);
  await page.screenshot({ path: "test-results/upgrade.png" });
  // On the board the straight line fills the last exit of the factory.
  const exits = () => page.evaluate(() => window.__stats().exits);
  expect(await exits()).toBe("h1 2 0");
  await page.locator("#actions button", { hasText: "Adana hattı" }).tap();
  await expect.poll(exits).toBe("p1 2 0");
  await expect(page.locator(".sign.grows")).toHaveCount(0);
  await page.locator("#cancel").tap();
  await close(page);
  await tap(page, "p1");
  await expect.poll(exits).toBe("p1 1 1");
  await expect(credits).toHaveText(before);
  await expect(page.locator("#play")).toHaveText("Duraklat");
  expect(errors).toEqual([]);
});
test("a solved shortage is confirmed, a refused line keeps the selection", async ({
  page,
}) => {
  const errors = await load(page, 2);
  const lines = [
    ["p1", "h1"],
    ["h1", "c1"],
  ];
  await openStage(page, lines, [["h1", "c2"]], 25);
  const step = page.locator("#step");
  await page.locator("#confirm").tap();
  await page.getByRole("button", { name: "Yükselt" }).tap();
  await expect(step).not.toHaveText("Akış düzeldi");
  // The same line again is refused twice and the producer stays selected.
  await tap(page, "p1");
  for (let i = 0; i < 2; i++) {
    await tap(page, "h1");
    await expect(page.locator("#instruction")).toHaveText(
      "Bu hat zaten var. Başka bir hedef seç.",
    );
    await expect(page.locator("#label-p1")).toHaveClass(/active/);
  }
  await expect(page.locator("#undo")).toBeEnabled();
  await page.locator("#play").tap();
  await expect(step).toHaveText("Akış düzeldi");
  expect(errors).toEqual([]);
});
test("ten real turns after a paid step stand next to the old plan", async ({
  page,
}) => {
  const errors = await load(page, 2);
  // Leave room for ten measured turns and the pause before the stage reward.
  await openStage(page, firstHalf, [["h1", "c2"]], 10);
  const result = page.locator(".float.measured"),
    play = page.locator("#play"),
    credits = page.locator("#credits");
  await page.locator("#confirm").tap();
  await page.getByRole("button", { name: "Yükselt" }).tap();
  const left = await credits.textContent();
  // The real count comes first and only the second line compares. Said once.
  if ((await play.textContent()) === "Başlat") await play.tap();
  await expect(result).toHaveText(
    /^.+ yükseltmesi\nağda 10 turda \d+ paket\neski plana göre \+\d+$/,
  );
  await play.tap();
  await expect(result).toHaveCount(0);
  // Looking back pays nothing and gives nothing.
  await expect(credits).toHaveText(left);
  // The first tap picks the full hub, the second one opens its card.
  await tap(page, "h1");
  await tap(page, "h1");
  await expect(page.locator("dialog")).toContainText(
    /Son hamle · .+ yükseltmesi: ağda \d+ turda \d+ paket, eski plana göre \+\d+\./,
  );
  await close(page);
  // Another step takes the old result away, and a taken back one brings none.
  await page.evaluate(() => {
    window.said = 0;
    new MutationObserver((all) =>
      all.forEach((m) =>
        m.addedNodes.forEach(
          (n) => (window.said += +!!n.matches?.(".measured")),
        ),
      ),
    ).observe(document.body, { childList: true, subtree: true });
  });
  await tap(page, "p1");
  await tap(page, "c1");
  await page.locator("#confirm").tap();
  await page.locator("#undo").tap();
  if ((await play.textContent()) === "Başlat") await play.tap();
  await page.waitForTimeout(5000);
  expect(await page.evaluate(() => window.said)).toBe(0);
  expect(errors).toEqual([]);
});
test("credits that changed nothing lead to the city that goes short", async ({
  page,
}) => {
  const errors = await load(page, 2);
  await openStage(page, firstHalf, [], 25);
  const play = page.locator("#play"),
    step = page.locator("#step");
  await tap(page, "h1");
  if (!(await page.locator("dialog").isVisible())) await tap(page, "h1");
  await page.getByRole("button", { name: "Yükselt" }).tap();
  if ((await play.textContent()) === "Başlat") await play.tap();
  await expect(page.locator(".float.measured")).toContainText(
    "eski planla aynı",
  );
  await play.tap();
  await expect(step).toHaveText("Mersin hâlâ eksik alıyor");
  await expect(page.locator("#instruction")).toContainText(
    "yükseltmesi teslimatı artırmadı",
  );
  await page.locator("#confirm").tap();
  await expect(page.locator("dialog")).toContainText("Mersin");
  expect(errors).toEqual([]);
});
test("the end of a level keeps the result of the last paid step", async ({
  page,
}) => {
  test.setTimeout(90000);
  const errors = await load(page, 2);
  await openStage(page, firstHalf, [["p1", "c2"]], 0, false, true);
  await tap(page, "h1");
  await tap(page, "c3");
  await page.locator("#confirm").tap();
  // Hatay is linked, now the hub is too small for all of them.
  if ((await page.locator("#play").textContent()) === "Başlat")
    await page.locator("#play").tap();
  // Every turn of the last ten falls short, so ten good ones must follow.
  await expect(page.locator("#progress")).toHaveText("Şu an %80 · hedef %95", {
    timeout: 45000,
  });
  await expect(page.locator("#step")).toContainText("dağıtımı yetmiyor");
  await page.locator("#confirm").tap();
  await page.getByRole("button", { name: "Yükselt" }).tap();
  await page.locator("#speed").tap();
  if ((await page.locator("#play").textContent()) === "Başlat")
    await page.locator("#play").tap();
  const details = page.locator("dialog.ending details");
  await expect(details).toBeVisible({ timeout: 45000 });
  // Behind the details, so the stars and the next step keep the first look.
  await expect(details).not.toHaveAttribute("open");
  await details.locator("summary").tap();
  await expect(details).toContainText(
    /Son hamle · .+ yükseltmesi: ağda \d+ turda \d+ paket, eski plana göre \+\d+\./,
  );
  expect(errors).toEqual([]);
});
// The parts of the saved network that a trial must never touch.
const savedState = (page, id) =>
  page.evaluate(async (id) => {
    const { openSave } = await import("/src/save.js");
    window.dispatchEvent(new Event("pagehide"));
    const { state: s } = openSave();
    if (s.levelId !== id) throw Error(s.levelId);
    const { edges, credits, spent, nodes, undo, total, tick, stage } = s;
    return { edges, credits, spent, nodes, undo, total, tick, stage };
  }, id);
// The lines of the open level as they were saved after the last command. Before
// the first one there is no saved board.
const savedLines = (page, id) =>
  page.evaluate(
    (id) =>
      (
        JSON.parse(localStorage.getItem("griduza.intro")).levels[id].state
          ?.edges ?? []
      ).map((e) => [e.from + e.to, e.cost, String(e.path)]),
    id,
  );
const firstHalf = [
  ["p1", "h1"],
  ["h1", "c1"],
];
for (const [name, swap, total, stars, spent] of [
  ["the other line", true, 14, "★★★", 62],
  ["the first line", false, 26, "★", 74],
])
  test("level 2 can be finished with " + name, async ({ page }) => {
    test.setTimeout(120000);
    const errors = await load(page, 1);
    await openStage(page, firstHalf, [], 0);
    const other = page.locator("#other"),
      confirm = page.locator("#confirm"),
      credits = page.locator("#credits"),
      dialog = page.locator("dialog");
    await page.locator("#speed").tap();
    await page.locator("#play").tap();
    await tap(page, "p1");
    await tap(page, "h2");
    await expect(page.locator("#step")).toContainText("Merkez 2 · Yol 1/2");
    if (swap) await other.tap();
    await expect(page.locator("#step")).toContainText(
      swap ? "Yol 2/2" : "Yol 1/2",
    );
    await expect(credits).toHaveText("116");
    await confirm.tap();
    await expect(other).toBeHidden();
    await expect(credits).toHaveText("102");
    for (const id of ["h2", "c2", "c2"]) await tap(page, id);
    await expect(credits).toHaveText("92");
    await page.locator("#play").tap();
    await expect(page.locator("#stage")).toHaveText("Aşama 3/3", {
      timeout: 45000,
    });
    await tap(page, "h2");
    await tap(page, "c3");
    await expect(page.locator("#confirm")).toContainText(total + " kredi");
    await expect(page.locator("#purpose")).toContainText(
      "Kurarsan toplam " + spent + " kredi",
    );
    await expect(page.locator("#purpose")).toContainText(
      swap ? "★★★ için 4 kredi pay var" : "★★ için 2 kredi fazla",
    );
    await confirm.tap();
    await page.locator("#play").tap();
    await expect(dialog).toContainText("Kısa Yol tamamlandı", {
      timeout: 45000,
    });
    await expect(dialog.locator(".figures dd").last()).toHaveText(
      String(spent),
    );
    await expect(dialog.locator(".rating span")).toHaveCount(3);
    await expect(dialog.locator(".earned")).toHaveCount(stars.length);
    // Every way on fits on a small phone and on one held sideways.
    const upright = page.viewportSize();
    for (const [width, height] of [
      [320, 568],
      [780, 300],
    ]) {
      await page.setViewportSize({ width, height });
      await expect(dialog.locator("#actions button")).toHaveCount(4);
      for (const way of await dialog.locator("#actions button").all())
        await expect(way).toBeInViewport({ ratio: 1 });
      if (width === 320)
        await page.screenshot({
          path: "test-results/ending-" + spent + ".png",
        });
    }
    await page.setViewportSize(upright);
    // Only a missing star names the difference.
    const gap = dialog.getByText("İkinci yıldız için 2 kredi daha az harca");
    await expect(gap).toHaveCount(swap ? 0 : 1);
    await expect(dialog.getByText(/ilk kez bitirdin/)).toBeHidden();
    await dialog.locator("summary").tap();
    await expect(dialog.getByText(/ilk kez bitirdin/)).toBeVisible();
    // The other lines leave no shorter way here, so none is promised.
    await expect(dialog).not.toContainText("daha ucuza kurabilirsin");
    await expect(dialog).toContainText("ilk kez bitirdin");
    // Both networks lead İzmir through a hub, so this is only a suggestion.
    await expect(dialog.locator(".mastery")).toHaveText(
      "Ustalık hedefi · İzmir’e yalnızca fabrikadan hat çiz.",
    );
    // The finished network can be looked at. Nothing there can be paid or taken back.
    await page.getByText("Ağına bak").tap();
    await expect(dialog).toBeHidden();
    for (const id of ["build", "remove", "undo", "play"])
      await expect(page.locator("#" + id)).toBeDisabled();
    await tap(page, "c3");
    await expect(dialog).toContainText("Aydın");
    await expect(dialog.locator("#actions button")).toHaveText(["Kapat"]);
    await page.screenshot({ path: "test-results/review.png" });
    await close(page);
    await expect(page.locator("#confirm")).toHaveText("Sonuca dön");
    await page.locator("#confirm").tap();
    await expect(dialog).toContainText("Kısa Yol tamamlandı");
    await page.getByText("Baştan dene").tap();
    await expect(credits).toHaveText("120");
    await expect(other).toBeHidden();
    // The result to beat, and the next star only while there is one.
    const best = page.locator("#purpose");
    await expect(best).toContainText(
      "En iyi sonucun " + stars + " · " + spent + " kredi.",
    );
    if (swap) await expect(best).not.toContainText("için en çok");
    else await expect(best).toContainText("★★ için en çok 72 kredi");
    expect(errors).toEqual([]);
  });
test("comparing two lines spends nothing and never builds by surprise", async ({
  page,
}) => {
  test.setTimeout(60000);
  const errors = await load(page, 1);
  await openStage(page, firstHalf, [], 0);
  const other = page.locator("#other"),
    step = page.locator("#step"),
    credits = page.locator("#credits");
  await page.locator("#play").tap();
  const board = await page.locator("main").boundingBox();
  const compare = async () => {
    await tap(page, "p1");
    await tap(page, "h2");
    // Once looked at, the second way is the shown one the next time.
    await expect(step).toContainText(/Yol [12]\/2/);
    if ((await step.textContent()).includes("Yol 1/2")) await other.tap();
    await expect(step).toContainText("Yol 2/2");
  };
  await compare();
  await expect(page.locator("#instruction")).toHaveText(
    "Maliyet aynı. Kesikli yol Aydın’ın hattı. Bugün ödenmez.",
  );
  // The board must not move under the finger.
  expect(await page.locator("main").boundingBox()).toEqual(board);
  await page.screenshot({ path: "test-results/other-line.png" });
  // The same button goes back, also from the keyboard.
  await other.focus();
  await page.keyboard.press("Enter");
  await expect(step).toContainText("Yol 1/2");
  await expect(other).toBeFocused();
  await tap(page, "p1");
  await page.getByText("Kapat", { exact: true }).tap();
  // Every way out drops the offer.
  const spot = (id) => page.evaluate((id) => window.__stats().spots[id], id);
  const free = await spot("tile3,12");
  const home = () => page.locator("#label-p1").boundingBox();
  const place = await home();
  const cdp = await page.context().newCDPSession(page);
  const touch = (type, ...touchPoints) =>
    cdp.send("Input.dispatchTouchEvent", { type, touchPoints });
  for (const leave of [
    () => page.touchscreen.tap(...free),
    async () => {
      await touch("touchStart", { x: 150, y: 420, id: 1 });
      await touch(
        "touchStart",
        { x: 150, y: 420, id: 1 },
        { x: 220, y: 460, id: 2 },
      );
      await touch("touchEnd");
    },
    async () => {
      await touch("touchStart", { x: free[0], y: free[1], id: 1 });
      await touch("touchMove", { x: free[0] + 40, y: free[1] - 10, id: 1 });
      await touch("touchEnd");
      await page.locator("#fit").tap();
      await expect.poll(home).toEqual(place);
    },
    async () => {
      await page.locator("#menu").tap();
      await page.getByText("Devam et", { exact: true }).tap();
    },
    () =>
      page.evaluate(() =>
        document.dispatchEvent(new Event("visibilitychange")),
      ),
  ]) {
    await compare();
    // The explanation belongs to the first pair, the next price to every pair.
    await expect(page.locator("#instruction")).toHaveText(
      "Kesikli yol Aydın’ın hattı. Bugün ödenmez.",
    );
    await leave();
    await expect(other).toBeHidden();
    await expect(page.locator("#confirm")).toBeHidden();
    await expect(credits).toHaveText("116");
  }
  // Another target starts with its own first line.
  await compare();
  await tap(page, "c2");
  await expect(step).toContainText("Manisa");
  await expect(step).not.toContainText("Yol 2/2");
  await page.touchscreen.tap(...free);
  // The second tap on the target builds the line on screen, once.
  await compare();
  await tap(page, "h2");
  await expect(credits).toHaveText("102");
  await page.locator("#undo").tap();
  await expect(credits).toHaveText("116");
  await compare();
  const b = await page.locator("#confirm").boundingBox();
  for (let i = 0; i < 2; i++)
    await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
  await expect(credits).toHaveText("102");
  const lines = await savedLines(page, "short-path");
  expect(lines).toHaveLength(3);
  expect(lines[2]).toEqual(["p1h2", 14, "2,6,2,7,2,8,2,9,3,9,4,9,5,9,6,9"]);
  // A drawn line keeps its bends and gets no second offer.
  await page.locator("#undo").tap();
  const drawn = ["p1", "tile2,8", "tile4,8", "tile4,10", "tile6,10", "h2"];
  const points = [];
  for (const id of drawn) points.push(await spot(id));
  await page.mouse.move(...points[0]);
  await page.mouse.down();
  for (const [x, y] of points.slice(1)) {
    await page.mouse.move(x, y, { steps: 8 });
    await expect(other).toBeHidden();
  }
  await page.mouse.up();
  const own = (await savedLines(page, "short-path"))[2];
  expect(own[0]).toBe("p1h2");
  expect(own[2]).toContain("4,10");
  expect(errors).toEqual([]);
});
test("a line drawn to the roof of a city goes straight in", async ({
  page,
}) => {
  const errors = await load(page, 4);
  await page.locator("#actions .primary").tap();
  await tap(page, "p2");
  await page.keyboard.press("Escape");
  const points = await page.evaluate(() =>
    ["p2", "tile1,11", "c3"].map((id) => window.__stats().spots[id]),
  );
  await page.mouse.move(...points[0]);
  await page.mouse.down();
  for (const p of points.slice(1)) await page.mouse.move(...p, { steps: 30 });
  await page.mouse.up();
  const [line] = await savedLines(page, "far-point");
  expect(line[0]).toBe("p2c3");
  // One cell down and twelve along the shore, without a hook at either end.
  expect(line[1]).toBe(26);
  expect(errors).toEqual([]);
});
test("lines one cell apart are marked and need no second lesson", async ({
  page,
}) => {
  const errors = await load(page, 4);
  await page.locator("#actions .primary").tap();
  await tap(page, "p2");
  await tap(page, "c3");
  await expect(page.locator("#step")).toContainText("Yol 1/2");
  await expect(page.locator("#instruction")).toHaveText("");
  // The dashes do not reach this corner of a cell, only its mark does.
  const corners = () =>
    page.evaluate(() => {
      const { spots } = window.__stats();
      return [
        ["tile5,10", "tile5,9"],
        ["tile5,11", "tile5,12"],
      ].map(([cell, away]) =>
        spots[cell].map((v, i) => v + 0.36 * (spots[away][i] - v)),
      );
    });
  const marks = async () =>
    Promise.all(
      (await corners()).map(async ([x, y]) => {
        const clip = { x, y, width: 1, height: 1 };
        const shot = (await page.screenshot({ clip })).toString("base64");
        return page.evaluate(async (shot) => {
          const image = new Image();
          image.src = "data:image/png;base64," + shot;
          await image.decode();
          const draw = document.createElement("canvas").getContext("2d");
          draw.drawImage(image, 0, 0);
          const [red, green] = draw.getImageData(0, 0, 1, 1).data;
          return red > green;
        }, shot);
      }),
    );
  await expect.poll(marks).toEqual([true, false]);
  await page.locator("#other").tap();
  await expect(page.locator("#step")).toContainText("Yol 2/2");
  await expect.poll(marks).toEqual([false, true]);
  await page.locator("#confirm").tap();
  await expect(page.locator("#credits")).toHaveText("94");
  const [line] = await savedLines(page, "far-point");
  expect(line.slice(0, 2)).toEqual(["p2c3", 26]);
  expect(errors).toEqual([]);
});

test("drawing from inspection keeps the selected producer", async ({
  page,
}) => {
  const errors = await load(page, 1);
  await page.locator("#actions .primary").tap();
  const build = page.locator("#build");
  await expect(build).toHaveText("Hat çiz");
  await build.tap();
  await expect(build).toHaveAttribute("aria-pressed", "false");
  await tap(page, "p1");
  await page.locator("dialog").getByText("Hat çiz", { exact: true }).tap();
  await expect(page.locator("#label-p1")).toHaveClass(/active/);
  await expect(build).toHaveAttribute("aria-pressed", "true");
  await tap(page, "h1");
  await expect(page.locator("#confirm")).toContainText("Hat kur · ");
  await expect(page.locator("#credits")).toHaveText("120");
  await page.locator("#confirm").tap();
  await expect(page.locator("#credits")).toHaveText("106");
  expect(errors).toEqual([]);
});
test("the chosen line survives its trial and is built once", async ({
  page,
}) => {
  const errors = await load(page, 1);
  await openStage(page, firstHalf, [], 0);
  const dialog = page.locator("dialog"),
    step = page.locator("#step"),
    credits = page.locator("#credits");
  await page.locator("#play").tap();
  await tap(page, "p1");
  await tap(page, "h2");
  const stage = page.locator("#stage"),
    plan = page.locator("#plan");
  await expect(stage).toHaveText("Hattı dene");
  await page.locator("#other").tap();
  const before = await savedState(page, "short-path");
  // One tap answers what this line would bring. The plan is behind it.
  await page.locator("#plan").tap();
  await expect(dialog).toContainText("Fabrika → Merkez 2 · kurulmadı");
  await expect(dialog).toContainText("sonucu değiştirmiyor");
  await dialog.getByText("Sonraki aşama").tap();
  await expect(dialog).toContainText("Deneme · 3. aşama");
  await page.screenshot({ path: "test-results/line-trial.png" });
  await dialog.getByText("Hatta dön").tap();
  await expect(step).toContainText("Merkez 2 · Yol 2/2");
  await expect(page.locator("#label-h2")).toHaveClass(/next/);
  await expect(credits).toHaveText("116");
  // Trying it again and again leaves the whole network as it was.
  for (let i = 0; i < 2; i++) {
    await plan.tap();
    await dialog.getByText("Plana dön").tap();
    await dialog.getByText("Bu hatla dene").tap();
    await dialog.getByText("Plana dön").tap();
    await dialog.getByText("Hatsız dene").tap();
    await dialog.getByText("Hatta dön").tap();
  }
  expect(await savedState(page, "short-path")).toEqual(before);
  // The same way in and out without a finger.
  await expect(plan).toHaveAccessibleName("Bu hattı kurmadan dene");
  await plan.focus();
  await page.keyboard.press("Enter");
  await expect(dialog).toContainText("Deneme · 2. aşama");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(plan).toBeFocused();
  await expect(step).toContainText("Merkez 2 · Yol 2/2");
  expect(await savedLines(page, "short-path")).toHaveLength(2);
  await page.locator("#confirm").tap();
  await expect(credits).toHaveText("102");
  const lines = await savedLines(page, "short-path");
  expect(lines).toHaveLength(3);
  expect(lines[2]).toEqual(["p1h2", 14, "2,6,2,7,2,8,2,9,3,9,4,9,5,9,6,9"]);
  // Nothing is offered once the line stands.
  await expect(stage).toHaveText("Aşama 2/3");
  await expect(plan).toHaveAccessibleName("Aşama planını aç");
  await page.locator("#plan").tap();
  await expect(dialog.getByText("Bu hatla dene")).toHaveCount(0);
  expect(errors).toEqual([]);
});
test("a line that starves another city can be dropped after its trial", async ({
  page,
}) => {
  const errors = await load(page, 2);
  await openStage(page, firstHalf, [], 20);
  const dialog = page.locator("dialog"),
    confirm = page.locator("#confirm"),
    credits = page.locator("#credits"),
    before = await credits.textContent();
  await page.locator("#play").tap();
  const offer = async () => {
    await tap(page, "h1");
    await tap(page, "c2");
    await expect(confirm).toContainText("Hat kur · ");
    await page.locator("#plan").tap();
  };
  await offer();
  await expect(dialog.locator(".result").nth(0)).toContainText("20 → 18 / 20");
  await expect(dialog.locator(".result").nth(1)).toContainText("0 → 10 / 10");
  await expect(dialog.locator("strong")).toHaveText(
    "Hatsız %66 → Hatla %93 · hedef %90",
  );
  await expect(dialog).toContainText("Adana 2 paket az alır");
  // The network without the line stays one tap away.
  await dialog.getByText("Plana dön").tap();
  await dialog.getByText("Hatsız dene").tap();
  await expect(dialog.locator(".result").nth(0)).toContainText("20 / 20");
  await page.keyboard.press("Escape");
  await expect(confirm).toContainText("Hat kur · ");
  // Following a hungry city, or leaving the app, drops the line.
  await page.locator("#plan").tap();
  await dialog.getByText("Plana dön").tap();
  await dialog.getByText("Hatsız dene").tap();
  await dialog.locator("button.result").first().tap();
  await expect(confirm).toBeHidden();
  await expect(page.locator("#stage")).toHaveText("Aşama 2/3");
  await offer();
  await dialog.getByText("Plana dön").tap();
  await expect(dialog.getByText("Bu hatla dene")).toHaveCount(1);
  await page.evaluate(() =>
    document.dispatchEvent(new Event("visibilitychange")),
  );
  await expect(dialog.getByText("Bu hatla dene")).toHaveCount(0);
  await expect(dialog.getByText("10 tur dene")).toBeVisible();
  await dialog.getByText("Kapat").tap();
  await offer();
  await expect(dialog.getByText("Hatta dön")).toHaveCount(1);
  await page.evaluate(() =>
    document.dispatchEvent(new Event("visibilitychange")),
  );
  await expect(dialog.getByText("Hatta dön")).toHaveCount(0);
  await dialog.getByText("Kapat").tap();
  await expect(confirm).toBeHidden();
  await expect(credits).toHaveText(before);
  expect(await savedLines(page, "double-demand")).toHaveLength(2);
  expect(errors).toEqual([]);
});
test("endless mode names the price of one more hub", async ({ page }) => {
  const errors = await load(page, 3);
  const free = await page.evaluate(async () => {
    const { openSave } = await import("/src/save.js");
    const { applyCommand } = await import("/src/game.js");
    let save = openSave();
    if (!save.select("endless", save.state)) throw Error("select");
    save = openSave();
    const s = save.state,
      cells = [];
    for (let x = 0; x < s.level.size; x++)
      for (let y = 0; y < s.level.size; y++) cells.push([x, y]);
    // Use every free hub, then buy until the credits run out.
    const rest = cells.filter(
      ([x, y]) => !applyCommand(s, { type: "PLACE_HUB", x, y }).ok,
    );
    s.tick = 1;
    save.settings.guide = false;
    if (!save.write(s)) throw Error("write");
    const near = ([x, y]) =>
      s.nodes.every((n) => Math.hypot(n.x - x, n.y - y) > 2);
    const mid = (s.level.size - 1) / 2,
      far = ([x, y]) => Math.hypot(x - mid, y - mid);
    const wall = new Set(s.level.obstacles.map(String));
    return rest
      .filter((p) => near(p) && !wall.has(String(p)))
      .sort((a, b) => far(a) - far(b));
  });
  await page.reload();
  await ready(page);
  await page.locator("#actions button").first().tap();
  await expect(page.locator("#purpose")).toContainText("Ek merkez 50 kredi.");
  // On random maps a free tile can sit behind a tappable name.
  const spot = await page.evaluate((cells) => {
    const names = Array.from(
      document.querySelectorAll(".label:not(.hidden)"),
      (el) => el.getBoundingClientRect(),
    );
    const { spots } = window.__stats();
    const board = document.querySelector("main").getBoundingClientRect();
    return cells
      .map((p) => spots["tile" + p])
      .find(
        ([x, y]) =>
          x > 0 &&
          x < innerWidth &&
          y > board.top &&
          y < board.bottom &&
          names.every(
            (b) =>
              x < b.left - 1 ||
              x > b.right + 1 ||
              y < b.top - 1 ||
              y > b.bottom + 1,
          ),
      );
  }, free);
  expect(spot).toBeDefined();
  const credits = await page.locator("#credits").textContent();
  await page.touchscreen.tap(...spot);
  await expect(page.locator("#step")).toHaveText("Merkez kurulamadı");
  await expect(page.locator("#instruction")).toHaveText(
    "Ek merkez 50 kredi. " + (50 - credits) + " kredi eksik.",
  );
  await expect(page.locator("#confirm")).toBeHidden();
  await expect(page.locator("#credits")).toHaveText(credits);
  expect(errors).toEqual([]);
});
test("one tap opens the delete question and never answers it", async ({
  page,
}) => {
  const errors = await load(page, 4);
  await page.locator("#actions .primary").tap();
  await tap(page, "p2");
  await tap(page, "c3");
  await page.locator("#confirm").tap();
  const dialog = page.locator("dialog"),
    credits = page.locator("#credits");
  await expect(credits).toHaveText("94");
  await page.locator("#remove").tap();
  await page.touchscreen.tap(
    ...(await page.evaluate(() => window.__stats().spots["tile6,10"])),
  );
  await expect(dialog).toContainText("Hat silinsin mi?");
  // The panel stands clear of the finger, so the line stays in sight.
  const under = await page.evaluate(() => {
    const at = document.elementFromPoint(...window.__stats().spots["tile6,10"]);
    return at.tagName;
  });
  expect(under).toBe("DIALOG");
  await page.waitForTimeout(400);
  await expect(dialog).toBeVisible();
  await expect(credits).toHaveText("94");
  // All four answers fit on a phone turned sideways.
  const upright = page.viewportSize();
  await page.setViewportSize({ width: 780, height: 300 });
  const answers = dialog.locator("#actions button");
  await expect(answers).toHaveCount(4);
  for (const answer of await answers.all()) {
    await expect(answer).toBeInViewport({ ratio: 1 });
    expect((await answer.boundingBox()).height).toBeGreaterThanOrEqual(44);
  }
  await page.screenshot({ path: "test-results/deletion-sideways.png" });
  await page.setViewportSize(upright);
  await dialog.getByText("Sil · İade +19").tap();
  await expect(credits).toHaveText("113");
  expect(errors).toEqual([]);
});

test("a deletion can be tried, dropped, made and undone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 6);
  const { credits: start } = await page.evaluate(async () => {
    const { openSave } = await import("/src/save.js");
    const { applyCommand, route, tick } = await import("/src/game.js");
    const save = openSave(),
      s = save.state;
    applyCommand(s, {
      type: "BUILD_EDGE",
      from: "p2",
      to: "c3",
      path: route(s, "p2", "c3"),
    });
    s.speed = 1;
    // Far enough from the reward that a slow machine does not reach it.
    for (let i = 0; i < 12; i++) tick(s);
    s.stageDelivered = 0;
    if (!save.write(s)) throw Error("write");
    return { credits: s.credits };
  });
  await page.reload();
  await ready(page);
  await page.locator("#actions button").first().tap();
  const dialog = page.locator("dialog"),
    credits = page.locator("#credits"),
    speed = page.locator("#play"),
    lines = () => savedLines(page, "rewire");
  const ask = async (from, to) => {
    if ((await page.locator("#remove").getAttribute("aria-pressed")) !== "true")
      await page.locator("#remove").tap();
    const cell = await page.evaluate(
      ([from, to]) => {
        const { state } = JSON.parse(localStorage.getItem("griduza.intro"))
          .levels.rewire;
        const { path } = state.edges.find(
          (e) => e.from === from && e.to === to,
        );
        return window.__stats().spots["tile" + path[path.length >> 1]];
      },
      [from, to],
    );
    await page.touchscreen.tap(...cell);
    await expect(dialog).toContainText("Hat silinsin mi?");
  };
  // The clock stands while a slow machine loads, or the next stage could open.
  if ((await speed.textContent()) === "Duraklat") await speed.tap();
  await page.locator("#remove").tap();
  await speed.tap();
  // The line the level starts with. Trying and leaving keeps line and speed.
  await ask("h1", "c4");
  await expect(dialog).toContainText("Merkez 1 → İstanbul");
  await expect(dialog).toContainText("Bu hat hazır geldi, iadesi yok");
  await expect(dialog.getByText("Silmeden dene")).toBeFocused();
  const before = await lines();
  await dialog.getByText("Silmeden dene").tap();
  await expect(dialog).toContainText("Merkez 1 → İstanbul · silinmedi");
  await expect(dialog.locator("strong")).toContainText(
    /Hat varken %.+ → Silinirse %/,
  );
  const liman = dialog.locator(".result").filter({ hasText: "İstanbul" });
  await expect(liman).toContainText("10 → 0 / 10");
  await expect(dialog).toContainText(
    "Bu hattı silersen İstanbul 10 paket az alır",
  );
  await expect(dialog.getByText("Sil", { exact: true })).toHaveCount(0);
  for (const row of await dialog.locator(".result").all())
    await row.scrollIntoViewIfNeeded();
  await page.screenshot({ path: "test-results/deletion.png" });
  await dialog.getByText("Soruya dön").tap();
  await expect(dialog).toContainText("Merkez 1 → İstanbul");
  await dialog.getByText("Vazgeç").tap();
  await expect(speed).toHaveText("Duraklat");
  await expect(credits).toHaveText(String(start));
  await speed.tap();
  expect(await lines()).toEqual(before);
  // Escape in the result drops the question as well.
  await ask("h1", "c4");
  await dialog.getByText("Silmeden dene").tap();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  // A paid line. The hungry city leads back to the board, not to a sale.
  await ask("p2", "c3");
  const price = before.find(([id]) => id === "p2c3")[1],
    refund = Math.floor(price * 0.75);
  await dialog.getByText("Silmeden dene").tap();
  await dialog.locator("button.result").first().tap();
  await expect(dialog).toBeHidden();
  await ask("h1", "c4");
  await expect(dialog).toContainText("Merkez 1 → İstanbul");
  await expect(dialog.getByText("Sil", { exact: true })).toBeVisible();
  await dialog.getByText("Vazgeç").tap();
  await ask("p2", "c3");
  await dialog.getByText("Silmeden dene").tap();
  await dialog.getByText("Soruya dön").tap();
  await dialog.getByText("Sil · İade +" + refund + " kredi").tap();
  await expect(page.locator(".float")).toHaveText("İade +" + refund + " kredi");
  await expect(credits).toHaveText(String(start + refund));
  await expect(speed).toHaveText("Başlat");
  expect(await lines()).toEqual(before.filter(([id]) => id !== "p2c3"));
  await page.locator("#undo").tap();
  await expect(credits).toHaveText(String(start));
  expect(await lines()).toEqual(before);
  expect(errors).toEqual([]);
});
test("a stage transition offers only the next network trial", async ({
  page,
}) => {
  const errors = await load(page, 1);
  await openStage(page, firstHalf, [], 0, true);
  await page.locator("#play").tap();
  await tap(page, "p1");
  await tap(page, "c1");
  await expect(page.locator("#confirm")).toBeVisible();
  await expect(page.locator("#stage")).toHaveText("Aşama 1/3");
  await page.locator("#plan").tap();
  const dialog = page.locator("dialog");
  await expect(dialog.getByText("Bu hatla dene")).toHaveCount(0);
  await dialog.getByText("10 tur dene").tap();
  await expect(dialog).toContainText("Deneme · 2. aşama");
  await dialog.getByText("Ağa dön").tap();
  await expect(page.locator("#confirm")).toBeHidden();
  expect(errors).toEqual([]);
});
test("the plan offers a line trial only for a line that can be built", async ({
  page,
}) => {
  const errors = await load(page, 7);
  await page.locator("#actions .primary").tap();
  const stage = page.locator("#stage"),
    at = (id) => page.evaluate((id) => window.__stats().spots[id], id);
  // A hub is not a line.
  await page.touchscreen.tap(...(await at("tile10,2")));
  await expect(page.locator("#confirm")).toHaveText("Kur · 1 hak");
  await expect(stage).toHaveText("Aşama 1/3");
  await tap(page, "p1");
  await expect(stage).toHaveText("Aşama 1/3");
  // A producer takes no line, so this one is refused.
  await tap(page, "p3");
  await expect(page.locator("#step")).toHaveText("Hat kurulamadı");
  await expect(stage).toHaveText("Aşama 1/3");
  await tap(page, "c1");
  await expect(stage).toHaveText("Hattı dene");
  await page.locator("#build").tap();
  await expect(stage).toHaveText("Aşama 1/3");
  await page.locator("#build").tap();
  // Nor is a line that is still under the finger.
  await page.mouse.move(...(await at("p1")));
  await page.mouse.down();
  const to = await page.locator("#label-c1").boundingBox();
  await page.mouse.move(to.x + 10, to.y + 5, { steps: 8 });
  // Crossing the name leaves the pen on the board, not on Paris.
  await expect(page.locator("#step")).toHaveText("Hat çiziliyor");
  await page.mouse.move(...(await at("c1")), { steps: 4 });
  await expect(page.locator("#step")).toContainText("Fabrika 1 → Paris");
  await expect(stage).toHaveText("Aşama 1/3");
  // Off the board nothing is chosen. Back on it the same line goes on.
  await page.mouse.move(...(await at("tile10,0")), { steps: 4 });
  await page.mouse.move(380, 300, { steps: 4 });
  await expect(page.locator("#step")).toHaveText("Hat çiziliyor");
  await page.mouse.move(...(await at("c1")), { steps: 4 });
  await expect(page.locator("#step")).toContainText("Fabrika 1 → Paris");
  await page.mouse.move(380, 300, { steps: 4 });
  await expect(page.locator("#step")).toHaveText("Hat çiziliyor");
  // Coming back to a cell costs what it did before the way out.
  const price = page.locator("#instruction"),
    free = await at("tile4,8");
  await page.mouse.move(...(await at("p1")));
  await page.mouse.move(...free, { steps: 12 });
  const [before] = (await price.textContent()).split(" ");
  await page.mouse.move(3, 300, { steps: 6 });
  await page.mouse.move(...free);
  await expect(price).toHaveText(before + " kredi · Hedefte bırak.");
  // The free cells behind a roof belong to the line, not to the building.
  for (const id of ["tile10,2", "tile11,1", "tile10,1"]) {
    await page.mouse.move(...(await at(id)));
    await expect(page.locator("#step")).toHaveText("Hat çiziliyor");
  }
  // Dropped on a closed city, the line says when that city opens.
  await page.mouse.move(...(await at("c6")), { steps: 4 });
  await page.mouse.up();
  await expect(price).toHaveText(
    "Viyana henüz açılmadı. 3. aşamada bağlayabilirsin.",
  );
  await expect(page.locator("#credits")).toHaveText("120");
  expect(errors).toEqual([]);
});
test("overlapping labels select the one under the finger", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 7);
  await page.locator("#actions .primary").tap();
  await expect(page.locator("#purpose")).toContainText("iki yeri karşılaştır");
  const box = (id) => page.locator("#label-" + id).boundingBox();
  await tap(page, "p3");
  await expect(page.locator("#step")).toHaveText("Fabrika 3 seçildi");
  // Names keep clear of each other now, so push Prag onto Roma by hand.
  const [from, to] = [await box("c5"), await box("c3")];
  await page.locator("#label-c5").evaluate(
    (el, [x, y]) => {
      el.style.translate = x + "px " + y + "px";
    },
    [to.x + to.width / 2 + 8 - from.x - from.width / 2, to.y + 6 - from.y],
  );
  const [a, b] = [await box("c3"), await box("c5")];
  const x = b.x + b.width / 2,
    y = b.y + b.height / 2;
  // The middle of Prag's label lies inside Roma's label as well.
  expect(x).toBeGreaterThan(a.x);
  expect(y).toBeGreaterThan(a.y);
  await page.touchscreen.tap(x, y);
  await expect(page.locator("#step")).toContainText("Fabrika 3 → Prag");
  await page.touchscreen.tap(a.x + a.width / 2, a.y + a.height / 2);
  await expect(page.locator("#step")).toContainText("Fabrika 3 → Roma");
  expect(errors).toEqual([]);
});
test("names in level 8 stay readable on a sideways phone", async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 });
  const errors = await load(page, 7);
  await page.locator("#actions .primary").tap();
  await expect(page.locator("#label-c7")).toBeVisible();
  await page.waitForTimeout(300);
  const boxes = await page.evaluate(() =>
    [...document.querySelectorAll(".label:not(.hidden)")].map((el) => {
      const { x, y, width, height } = el.getBoundingClientRect();
      return { text: el.textContent, x, y, width, height };
    }),
  );
  expect(boxes).toHaveLength(10);
  const shared = (a, b, from, size) =>
    Math.min(a[from] + a[size], b[from] + b[size]) - Math.max(a[from], b[from]);
  // Rims may touch, a name must not cover another one.
  for (const [i, a] of boxes.entries())
    for (const b of boxes.slice(i + 1))
      expect(
        Math.min(shared(a, b, "x", "width"), shared(a, b, "y", "height")),
        a.text + " / " + b.text,
      ).toBeLessThan(6);
  expect(errors).toEqual([]);
});

test("sliding off reset cancels the touch even when the browser captures it", async ({
  page,
}) => {
  const errors = await load(page, 2);
  await page.locator("#actions .primary").tap();
  await page.locator("#menu").tap();
  await page.getByLabel("Ayarlar").tap();
  const reset = page.locator(".erase");
  const b = await reset.boundingBox();
  const cdp = await page.context().newCDPSession(page);
  const point = { x: b.x + b.width / 2, y: b.y + b.height / 2, id: 1 };
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [point],
  });
  await expect(reset).toHaveClass(/holding/);
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchMove",
    touchPoints: [{ ...point, y: b.y - 30 }],
  });
  await page.waitForTimeout(1450);
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await expect(reset).toBeVisible();
  // A late move must still cancel, even when the hold has completed.
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [point],
  });
  await expect(reset).toContainText("Bırakınca");
  // The edge must stay where it was, or a short slide would still be inside.
  expect((await reset.boundingBox()).height).toBeCloseTo(b.height, 1);
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchMove",
    touchPoints: [{ ...point, x: b.x - 5 }],
  });
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await expect(reset).toBeVisible();
  await reset.focus();
  await page.keyboard.down("Space");
  await expect(reset).toHaveClass(/holding/);
  await page.evaluate(() =>
    document.dispatchEvent(new Event("visibilitychange")),
  );
  await expect(reset).not.toHaveClass(/holding/);
  await page.keyboard.down("Space");
  await expect(reset).not.toHaveClass(/holding/);
  await page.keyboard.up("Space");
  expect(
    await page.evaluate(
      () => JSON.parse(localStorage.getItem("griduza.intro"))?.active,
    ),
  ).toBe("double-demand");
  expect(errors).toEqual([]);
});
test("placing a hub can be refused, moved and cancelled before it counts", async ({
  page,
}) => {
  const errors = await load(page, 7);
  await page.locator("#actions .primary").tap();
  const step = page.locator("#step"),
    confirm = page.locator("#confirm"),
    cell = async (id) =>
      page.touchscreen.tap(
        ...(await page.evaluate((id) => window.__stats().spots[id], id)),
      );
  const choose = async () => {
    await page.locator("#build").tap();
    await page.locator("#kit-hub").tap();
    await expect(confirm).toBeHidden();
  };
  await choose();
  // The building refuses a hub. The free ground under its name takes one.
  await cell("c1");
  await expect(step).toHaveText("Buraya kurulamaz");
  await expect(confirm).toBeHidden();
  await cell("c7");
  await expect(page.locator("#instruction")).toHaveText(
    "Londra için ayrıldı, 3. aşamada açılacak. Boş bir kare seç.",
  );
  await tap(page, "c2");
  await expect(confirm).toBeVisible();
  await expect(confirm).toHaveText("Kur · 1 hak");
  await expect(step).toHaveText("Dağıtım merkezi 1/2");
  await cell("tile10,2");
  await expect(confirm).toHaveText("Kur · 1 hak");
  await cell("tile9,9");
  // Dropped, the way to start is offered again.
  await page.locator("#cancel").tap();
  await expect(confirm).toHaveText("Bir merkez kur");
  await choose();
  await cell("tile9,9");
  await expect(confirm).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(confirm).toHaveText("Bir merkez kur");
  await expect(page.locator("#undo")).toBeDisabled();
  await expect(page.locator("#label-b1")).toHaveCount(0);
  await choose();
  await cell("tile9,9");
  // Two clicks in a row must not build two hubs.
  await confirm.evaluate((b) => {
    b.click();
    b.click();
  });
  await expect(page.locator("#label-b1")).toHaveCount(1);
  await expect(page.locator("#label-b2")).toHaveCount(0);
  await page.locator("#undo").tap();
  await expect(page.locator("#label-b1")).toHaveCount(0);
  expect(errors).toEqual([]);
});
test("the build panel leads to a hub that follows the finger and is paid once", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 7);
  await page.locator("#actions .primary").tap();
  const spot = (id) => page.evaluate((id) => window.__stats().spots[id], id),
    cell = async (id) => page.touchscreen.tap(...(await spot(id))),
    confirm = page.locator("#confirm"),
    card = page.locator("#card");
  await page.locator("#build").tap();
  // No bridge in this level, so nothing about one.
  await expect(page.locator("#kit button")).toHaveCount(2);
  await expect(page.locator("#kit-hub")).toContainText("1 hak");
  await page.locator("#kit-hub").tap();
  await cell("tile9,5");
  await expect(card).toContainText("1 hakkın kalır");
  for (const id of ["#cancel", "#confirm"]) {
    const box = await page.locator(id).boundingBox();
    expect(box.height).toBeGreaterThanOrEqual(44);
    await expect(page.locator(id)).toBeInViewport({ ratio: 1 });
  }
  // The model stands above the finger that carries it.
  const [x, y] = await spot("tile9,5"),
    [u, v] = await spot("tile9,9");
  await page.mouse.move(x, y);
  const finger = await page.context().newCDPSession(page),
    touch = (type, ...at) =>
      finger.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: at.length ? [{ x: at[0], y: at[1] }] : [],
      });
  await touch("touchStart", x, y);
  for (let i = 1; i <= 6; i++)
    await touch("touchMove", x + ((u - x) * i) / 6, y + ((v + 34 - y) * i) / 6);
  await expect(card).toBeHidden();
  await touch("touchEnd");
  await expect(confirm).toHaveText("Kur · 1 hak");
  // A taken cell says why, keeps the last place and can not be confirmed.
  await cell("block3");
  await expect(page.locator("#instruction")).toContainText("bir engel var");
  await expect(confirm).toBeHidden();
  await page.screenshot({ path: "test-results/hub-refused.png" });
  await page.locator("#other").tap();
  await confirm.evaluate((b) => {
    b.click();
    b.click();
  });
  await expect(page.locator("#label-b1")).toHaveCount(1);
  await expect(page.locator("#label-b2")).toHaveCount(0);
  await expect(page.locator("#credits")).toHaveText("120");
  const hub = await page.evaluate(() => {
    dispatchEvent(new Event("pagehide"));
    const { nodes } = JSON.parse(localStorage.getItem("griduza.intro")).levels
      .master.state;
    return nodes.filter((n) => n.built).map((n) => [n.x, n.y].join());
  });
  expect(hub).toEqual(["9,9"]);
  // The second one is looked at and given up. Both rights are as before.
  await page.locator("#build").tap();
  await page.locator("#kit-hub").tap();
  await cell("tile10,2");
  await expect(card).toContainText("0 hakkın kalır");
  await page.locator("#cancel").tap();
  await expect(card).toBeHidden();
  await page.locator("#undo").tap();
  await expect(page.locator("#label-b1")).toHaveCount(0);
  expect(errors).toEqual([]);
});
test("a city in need leads to a hub the player places, weighs and pays in steps", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 7);
  // Enough for the hub and its way in, one credit short for the way out.
  await page.evaluate(async () => {
    const { openSave } = await import("/src/save.js");
    const save = openSave(),
      s = save.state;
    Object.assign(s, { credits: 19, spent: 101 });
    if (!save.write(s)) throw Error("write");
  });
  await page.reload();
  await ready(page);
  await page.locator("#actions button").first().tap();
  const cell = async (id) =>
      page.touchscreen.tap(
        ...(await page.evaluate((id) => window.__stats().spots[id], id)),
      ),
    step = page.locator("#step"),
    confirm = page.locator("#confirm"),
    credits = page.locator("#credits"),
    dialog = page.locator("dialog"),
    begin = async () => {
      await tap(page, "c1");
      if (!(await dialog.isVisible())) await tap(page, "c1");
      await dialog.getByText("Yeni merkez dene", { exact: true }).tap();
      await expect(step).toHaveText("Merkez nerede dursun?");
      await cell("tile10,2");
      await expect(step).toHaveText("Hangi fabrikadan?");
      // Nothing lies over the factories, and nothing can be paid yet.
      await expect(page.locator("#card")).toBeHidden();
      await expect(confirm).toBeHidden();
      await cell("p1");
      await expect(step).toHaveText("İki hat 20 kredi");
    };
  await begin();
  await page.locator("#other").tap();
  await expect(dialog).toContainText("Bugün ikisi de aynı paketi getirir.");
  await expect(dialog).toContainText("Direkt");
  await expect(dialog).toContainText("Sonra Berlin");
  await expect(dialog).toContainText("1 kredi eksik");
  await page.screenshot({ path: "test-results/direct-or-hub.png" });
  await dialog.getByText("Merkeze dön", { exact: true }).tap();
  // The same city and factory from another cell, still without paying.
  await cell("tile9,5");
  await expect(step).toContainText("İki hat 20 → ");
  await page.locator("#cancel").tap();
  await expect(page.locator("#card")).toBeHidden();
  await expect(credits).toHaveText("19");
  await expect(page.locator("#undo")).toBeDisabled();
  await begin();
  await confirm.evaluate((b) => {
    b.click();
    b.click();
  });
  await expect(credits).toHaveText("19");
  // The way in has its own answer.
  await expect(step).toHaveText("Fabrika 1 → Merkez");
  // The offer to take it back stands under the same finger.
  await confirm.evaluate((b) => {
    b.click();
    b.click();
  });
  await expect(credits).toHaveText("1");
  await expect(step).toHaveText("Paris hattı 2 kredi");
  await expect(page.locator("#instruction")).toContainText("1 kredi eksik");
  await page.screenshot({ path: "test-results/second-line-short.png" });
  await page.waitForTimeout(700);
  await confirm.tap();
  await expect(credits).toHaveText("19");
  await expect(page.locator("#title")).toHaveText("Merkez");
  await expect(dialog.getByText("Taşı", { exact: true })).toBeVisible();
  expect(errors).toEqual([]);
});
test("only a real payment leaves a note on the board", async ({ page }) => {
  const errors = await load(page, 2);
  await page.locator("#actions .primary").tap();
  const note = page.locator(".float");
  // Every note that ever appears is kept, because each one fades quickly.
  await page.evaluate(() => {
    window.notes = [];
    new MutationObserver((list) => {
      for (const { addedNodes } of list)
        for (const n of addedNodes)
          if (n.className?.startsWith?.("float"))
            window.notes.push(n.textContent);
    }).observe(document.body, { childList: true, subtree: true });
  });
  const notes = () => page.evaluate(() => window.notes);
  await tap(page, "p1");
  await tap(page, "h1");
  await expect(page.locator("#confirm")).toContainText("Hat kur · ");
  expect(await notes()).toEqual([]);
  const price = (await page.locator("#confirm").textContent()).match(/\d+/)[0];
  await page.locator("#confirm").tap();
  await page.locator("#undo").tap();
  // Undo gives all of it back, a deleted line only a part.
  expect(await notes()).toEqual([
    "−" + price + " kredi",
    "Geri alındı · +" + price + " kredi",
  ]);
  await expect(note).toHaveCount(0);
  await expect(page.locator("#credits")).toHaveText("120");
  expect(errors).toEqual([]);
});
test("a warned hub explains on a tap and still draws on a drag", async ({
  page,
}) => {
  const errors = await load(page, 2);
  await openStage(
    page,
    [
      ["p1", "h1"],
      ["h1", "c1"],
    ],
    [["h1", "c2"]],
  );
  const step = page.locator("#step"),
    dialog = page.locator("dialog");
  await page.locator("#play").tap();
  await expect(page.locator("#label-h1")).toHaveClass(/alert/);
  const middle = async (id) => {
    const b = await page.locator("#label-" + id).boundingBox();
    return [b.x + b.width / 2, b.y + b.height / 2];
  };
  const credits = await page.locator("#credits").textContent();
  // A drag starts a line at once. Letting go over nothing costs nothing.
  await page.mouse.move(...(await middle("h1")));
  await page.mouse.down();
  await page.mouse.move(...(await middle("c1")), { steps: 6 });
  await expect(step).not.toContainText("yetmiyor");
  await page.mouse.move(5, 5);
  await page.mouse.up();
  await expect(dialog).toBeHidden();
  // The waiting city shows where the packages get stuck and what would help.
  await tap(page, "c1");
  const offer1 = dialog.locator(".offer"),
    sign = page.locator(".sign");
  await expect(sign).toHaveText("Çıkış dolu 2/3");
  await expect(offer1).toContainText("Kredin 100 → 80");
  await expect(offer1).toContainText("10 turda Adana 10 paket fazla alır");
  await expect(page.locator("#label-c1")).toHaveText("Adana ▲+10");
  await page.screenshot({ path: "test-results/move-raise.png" });
  // The cheaper move leaves the next city without a line. Nothing is paid.
  await dialog.getByText("Başka kaynağı dene").tap();
  await expect(offer1).toContainText("Kredin 100 → 88");
  await expect(offer1).toContainText("Hatay için hat kalmaz");
  await expect(page.locator("#label-c3")).toHaveText("Hatay · hat kalmaz");
  await page.screenshot({ path: "test-results/move-swap.png" });
  // The hub itself leads back to its own move, like the button.
  await tap(page, "h1");
  await expect(offer1).toContainText("Merkez yükselir");
  await expect(page.locator("#credits")).toHaveText(credits);
  await dialog.getByText("Kapat").tap();
  await expect(sign).toHaveCount(0);
  await tap(page, "h1");
  await expect(dialog).toContainText("Adana 10 paket fazla alır");
  // A line given up leads back to the same choice.
  const offer = page.locator("#actions").getByText(/^Adana hattı\s· \d+/),
    price = (await offer.textContent()).match(/\d+/)[0];
  await offer.tap();
  await expect(step).toContainText("Fabrika → Adana");
  await expect(page.locator("#confirm")).toHaveText(`Hat kur · ${price} kredi`);
  await expect(page.locator("#instruction")).toContainText(
    "Hatay için boş çıkış kalmayacak",
  );
  await page.locator("#cancel").tap();
  await expect(dialog).toContainText("Adana 10 paket fazla alır");
  await expect(page.locator("#credits")).toHaveText(credits);
  await offer.tap();
  await expect(step).toContainText("Fabrika → Adana");
  await expect(page.locator("#credits")).toHaveText(credits);
  // Exactly the price that was shown is paid, and only after the second tap.
  await page.locator("#confirm").tap();
  await expect(page.locator("#credits")).toHaveText(String(credits - price));
  expect(errors).toEqual([]);
});
test("endless names leave the factory behind them free to tap", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 3);
  // On this map two city names used to cover the second factory.
  await openWeek(page, 9, 15);
  const factory = await page.evaluate(() => window.__stats().spots.p2);
  await page.touchscreen.tap(...factory);
  await expect(page.locator("#step")).toHaveText("Fabrika 2 seçildi");
  await tap(page, "c10");
  await expect(page.locator("#step")).toHaveText("Fabrika 2 → Pekin");
  expect(errors).toEqual([]);
});

test("future buildings agree with the week and a loss explains the retry", async ({
  page,
}) => {
  const errors = await load(page, 3);
  await page.evaluate(async () => {
    const { openSave } = await import("/src/save.js");
    const { createState } = await import("/src/game.js");
    const { makeEndless } = await import("/src/endless.js");
    let save = openSave();
    if (!save.select("endless", save.state)) throw Error("select");
    save = openSave();
    const s = createState(makeEndless(9));
    s.nodes.find((n) => n.id === "c1").wait = 398;
    s.tick = 1;
    if (!save.write(s)) throw Error("write");
  });
  await page.reload();
  await ready(page);
  await page.locator("#actions button").first().tap();
  if ((await page.locator("#play").getAttribute("aria-label")) === "Duraklat")
    await page.locator("#play").tap();
  const dialog = page.locator("dialog");
  await expect(page.locator("#label-c2")).toContainText("2. hf.");
  await tap(page, "c2");
  await expect(dialog).toContainText("Sarı şehir 2. haftada açılacak");
  await page.touchscreen.tap(4, 4);
  await expect(dialog).toBeHidden();
  await page.locator("#play").tap();
  await expect(dialog).toContainText("Ağ durdu");
  await expect(dialog).toContainText("Tokyo");
  await expect(dialog.locator(".figures dd").first()).toHaveText("1");
  await expect(dialog).not.toContainText("Yeni rekor");
  await dialog.getByText("Aynı haritada baştan").tap();
  await expect(dialog).toBeHidden();
  expect(errors).toEqual([]);
});
// Open one level with these lines already drawn and some ticks played.
async function openWith(page, index, lines, ticks) {
  const errors = await load(page, index);
  await page.evaluate(
    async ({ lines, ticks }) => {
      const { openSave } = await import("/src/save.js");
      const { applyCommand, advance, route, tick } =
        await import("/src/game.js");
      const save = openSave(),
        s = save.state;
      for (const [from, to] of lines) {
        const path = route(s, from, to);
        if (!applyCommand(s, { type: "BUILD_EDGE", from, to, path }).ok)
          throw Error(from + to);
      }
      s.speed = 1;
      for (let i = 0; i < 500 && ticks && !s.notice; i++) tick(s);
      while (s.notice) advance(s, 100);
      for (let i = 0; i < ticks; i++) tick(s);
      s.speed = 0;
      if (!save.write(s)) throw Error("write");
    },
    { lines, ticks },
  );
  await page.reload();
  await ready(page);
  await page.locator("#actions button").first().tap();
  if ((await page.locator("#play").textContent()) === "Duraklat")
    await page.locator("#play").tap();
  return errors;
}
test("an upgrade that costs a city cubes says so first", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const lines = [
    ["p1", "c1"],
    ["p2", "h1"],
    ["p2", "c3"],
  ];
  const errors = await openWith(page, 4, lines, 8);
  await tap(page, "h1");
  if (!(await page.locator("dialog").evaluate((d) => d.open)))
    await tap(page, "h1");
  const offer = page.locator("dialog .offer.loss");
  await expect(offer).toContainText("Yükseltirsen Muş");
  await expect(offer).toContainText("paket az alır");
  await expect(page.locator("#actions .primary")).toHaveText("Hat çiz");
  // The warning is readable without scrolling, and the rest is announced.
  const box = await offer.boundingBox(),
    first = await page.locator("#actions .primary").boundingBox();
  expect(box.y + 40).toBeLessThan(first.y);
  await expect(page.locator("dialog")).toHaveClass(/more/);
  expect(errors).toEqual([]);
});
test("deleting names the city it cuts off and a new line is fully refunded", async ({
  page,
}) => {
  const errors = await openWith(page, 1, [["p1", "h1"]], 0);
  const credits = page.locator("#credits"),
    before = await credits.textContent();
  await tap(page, "h1");
  await tap(page, "c1");
  await page.locator("#confirm").tap();
  await expect(credits).not.toHaveText(before);
  await page.locator("#remove").tap();
  const spot = await page.evaluate(() => window.__stats().spots["tile9,3"]),
    board = await page.locator("canvas").boundingBox();
  await page.touchscreen.tap(board.x + spot[0], board.y + spot[1]);
  const dialog = page.locator("dialog");
  await expect(dialog).toContainText("Hiç paket alamayacak: İzmir");
  await dialog.getByText("Geri al · İade +10 kredi").tap();
  await expect(credits).toHaveText(before);
  expect(errors).toEqual([]);
});
for (const [seed, factory] of [
  [3, 4],
  [3, 5],
  [8, 6],
  [11, 1],
])
  test(
    "endless map " + seed + " keeps factory " + factory + " in reach",
    async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 568 });
      const errors = await load(page, 3);
      await openWeek(page, seed, 15);
      // Another city's name covered this factory before labels could move aside.
      const spot = await page.evaluate(
          (id) => window.__stats().spots["p" + id],
          factory,
        ),
        board = await page.locator("canvas").boundingBox();
      await page.touchscreen.tap(board.x + spot[0], board.y + spot[1]);
      await expect(page.locator("#step")).toHaveText(
        "Fabrika " + factory + " seçildi",
      );
      expect(errors).toEqual([]);
    },
  );
async function openWeek(page, seed, stage, lines = [], wait = 150) {
  await page.evaluate(
    async ([seed, stage, lines, wait]) => {
      const { openSave } = await import("/src/save.js");
      const { applyCommand, createState, route, tick } =
        await import("/src/game.js");
      const { makeEndless } = await import("/src/endless.js");
      let save = openSave();
      if (!save.select("endless", save.state)) throw Error("select");
      save = openSave();
      const s = createState(makeEndless(seed));
      s.stage = stage;
      const { rate, demand } = s.level.stages[stage];
      for (const n of s.nodes) {
        n.rate = (n.type === "P" && rate[n.id]) || 0;
        n.demand = demand[n.id] ?? 0;
        n.active = n.type === "H" || n.rate > 0 || n.demand > 0;
      }
      s.tick = 1;
      if (lines.length) {
        s.credits += 60;
        s.earned += 60;
        for (const [from, to] of lines) {
          const path = route(s, from, to);
          if (!applyCommand(s, { type: "BUILD_EDGE", from, to, path }).ok)
            throw Error(from + to);
        }
        for (let i = 0; i < 90; i++) {
          s.speed = 1;
          tick(s);
        }
        // A city that has been short for long.
        s.nodes.find((n) => n.id === "c1").wait = wait;
      }
      if (!save.write(s)) throw Error("write");
    },
    [seed, stage, lines, wait],
  );
  await page.reload();
  await ready(page);
  await page.locator("#actions button").first().tap();
}
test("the price of the next line follows the shown way, the plan stays in reach", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const lines = [
    ["p1", "h1"],
    ["h1", "c1"],
  ];
  const errors = await openWith(page, 1, lines, 1);
  const note = page.locator("#instruction"),
    credits = page.locator("#credits"),
    before = await credits.textContent();
  await tap(page, "p1");
  await tap(page, "h2");
  const first = await note.textContent();
  // One question first, the prices only on the board once both ways are seen.
  expect(first).toContain("Aydın için diğer yolu da dene.");
  expect(first).not.toMatch(/14|26/);
  await page.locator("#other").tap();
  await expect(note).toContainText("Bugün ödenmez.");
  await page.locator("#other").tap();
  await expect(note).toContainText("Bugün ödenmez.");
  await expect(credits).toHaveText(before);
  // An upgrade is paid at the counter. Its note must not cover the plan button.
  await page.locator("#cancel").evaluate((b) => b.click());
  await tap(page, "h1");
  if (!(await page.locator("dialog").evaluate((d) => d.open)))
    await tap(page, "h1");
  await page
    .locator("#actions")
    .getByText(/^Yükselt ·/)
    .tap();
  const paid = await page.locator(".cash .float").boundingBox(),
    plan = await page.locator("#plan").boundingBox();
  expect(paid.y + paid.height).toBeLessThanOrEqual(plan.y);
  expect(errors).toEqual([]);
});

test("level 3 leads out of a full network one paid step at a time", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 2),
    credits = page.locator("#credits"),
    dialog = page.locator("dialog"),
    confirm = page.locator("#confirm");
  await openStage(
    page,
    [
      ["p1", "h1"],
      ["h1", "c1"],
    ],
    [
      ["h1", "c2"],
      ["p1", "c1"],
    ],
    12,
    false,
    true,
  );
  if ((await page.locator("#play").textContent()) === "Duraklat")
    await page.locator("#play").tap();
  await expect(page.locator("#step")).toHaveText("Hatay için boş çıkış yok");
  await confirm.tap();
  await expect(dialog.locator(".diagnosis")).toContainText("Boş çıkış yok");
  await dialog.getByText("Hattı göster").tap();
  // Prices and the result are readable at once, and nothing is paid.
  const offer = dialog.locator(".offer");
  await expect(offer).toContainText(/Sil\s*Fabrika → Adana\s*\+18/);
  await expect(offer).toContainText(/Hat çiz\s*Fabrika → Hatay\s*−18/);
  await expect(offer).toContainText("Kredin 96 → 76");
  await expect(offer).toBeInViewport({ ratio: 1 });
  await dialog.getByText("Diğer çözüm").tap();
  await expect(offer).toContainText("Kredin 96 → 50");
  await dialog.getByText("Vazgeç").tap();
  await expect(credits).toHaveText("96");
  await confirm.tap();
  await dialog.getByText("Hattı göster").tap();
  await dialog.getByText("Silmeye geç").tap();
  await expect(credits).toHaveText("96");
  await dialog.getByText("Sil · İade +18 kredi").tap();
  await expect(credits).toHaveText("114");
  // Each step asks again, and taking one back leads to the first question. The button
  // stands where the window was, so a tap right after it would count as its second.
  await page.waitForTimeout(350);
  await page.locator("#undo").tap();
  await expect(page.locator("#step")).toHaveText("Hatay için boş çıkış yok");
  await confirm.tap();
  await dialog.getByText("Hattı göster").tap();
  await dialog.getByText("Silmeye geç").tap();
  await dialog.getByText("Sil · İade +18 kredi").tap();
  await expect(page.locator("#step")).toHaveText("Merkez için yükseltme");
  await confirm.tap();
  await page.locator("#actions .primary").tap();
  await expect(credits).toHaveText("94");
  await expect(page.locator("#step")).toHaveText("Fabrika → Hatay");
  await confirm.tap();
  await expect(confirm).toHaveText("Hat kur · 18 kredi");
  await expect(credits).toHaveText("94");
  await confirm.tap();
  await expect(credits).toHaveText("76");
  await expect(page.locator("#step")).not.toContainText("Hatay");
  expect(errors).toEqual([]);
});
test("an empty exit starts a line, a used one leads to its line", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await openWith(page, 2, [["p1", "h1"]], 0),
    credits = page.locator("#credits"),
    step = page.locator("#step"),
    before = await credits.textContent();
  const door = async (id) =>
    page.touchscreen.tap(
      ...(await page.evaluate((id) => window.__stats().spots[id], id)),
    );
  await tap(page, "p1");
  await door("tile1,7");
  await expect(step).toHaveText("Fabrika seçildi");
  await expect(page.locator("dialog")).toBeHidden();
  await tap(page, "c1");
  await expect(step).toHaveText("Fabrika → Adana");
  await page.locator("#confirm").tap();
  // Both exits are used now. The line opens, and only its own step deletes it.
  const paid = await credits.textContent();
  expect(paid).not.toBe(before);
  await tap(page, "p1");
  await expect(step).toHaveText("Fabrika · iki çıkış da dolu");
  await door("tile2,6");
  await expect(page.locator("dialog")).toContainText("Fabrika → Merkez");
  await expect(credits).toHaveText(paid);
  expect(errors).toEqual([]);
});
test("level 6 plans both new lines and pays them one by one", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 5),
    credits = page.locator("#credits"),
    dialog = page.locator("dialog"),
    confirm = page.locator("#confirm");
  await openStage(
    page,
    [
      ["p1", "h1"],
      ["h1", "c1"],
      ["p2", "h2"],
      ["h2", "c3"],
    ],
    [],
    2,
  );
  if ((await page.locator("#play").textContent()) === "Duraklat")
    await page.locator("#play").tap();
  await expect(page.locator("#step")).toHaveText("Ordu ve Rize bekliyor");
  await confirm.tap();
  const offer = dialog.locator(".offer"),
    pay = page.locator("#actions .primary");
  await expect(offer).toContainText("Toplam 56 kredi");
  await expect(offer).toContainText("Kredin 92 → 36");
  await expect(offer).toBeInViewport({ ratio: 1 });
  await expect(page.locator("#label-c2")).toHaveText("1. Ordu");
  await expect(page.locator("#label-c4")).toHaveText("2. Rize");
  await expect(pay).toHaveText(/^Ordu hattı 26\skredi$/);
  await expect(dialog.getByText("Rize için merkez planını gör")).toBeInViewport(
    { ratio: 1 },
  );
  // What Ordu asks for later is told apart from today's sum, and the free exit of
  // the second plan stands on the board.
  const exits = () => page.evaluate(() => window.__stats().exits);
  await expect(offer).toContainText("yükseltme ve hat 40 kredi");
  expect(await exits()).toBe("p1 2 0, p2 2 0");
  await expect(offer).toContainText("sonunda 96");
  // The source of Rize can be changed on the board, there and back.
  await tap(page, "h2");
  await expect(offer).toContainText("Toplam 66 kredi");
  await page.screenshot({ path: "test-results/source-hub.png" });
  await tap(page, "p2");
  await expect(offer).toContainText("Toplam 56 kredi");
  await page.screenshot({ path: "test-results/source-factory.png" });
  await dialog.getByText("Rize için merkez planını gör").tap();
  await expect(offer).toContainText("Toplam 66 kredi");
  await expect(offer).toContainText("Fabrika 2 hattı 30 kredi, sonunda 96.");
  expect(await exits()).toBe("h2 2 0, p2 1 1");
  await expect(offer).toContainText("Kredin 92 → 26");
  await expect(credits).toHaveText("92");
  await dialog.getByText("Geri", { exact: true }).tap();
  // The other order is a new plan. Closing it leaves no trace.
  await dialog.getByText("Önce Rize").tap();
  await expect(page.locator("#label-c4")).toHaveText("1. Rize");
  await expect(pay).toHaveText(/^Rize hattı 30\skredi$/);
  await page.setViewportSize({ width: 740, height: 360 });
  await expect(page.locator("#hint")).toBeHidden();
  await expect(dialog).toHaveClass(/beside/);
  await page.setViewportSize({ width: 320, height: 568 });
  await dialog.getByText("Kapat").tap();
  await expect(page.locator("#label-c4")).toHaveText("Rize");
  await expect(credits).toHaveText("92");
  await confirm.tap();
  await pay.tap();
  // Only the first line is paid. The second one waits as a preview.
  await expect(credits).toHaveText("66");
  await expect(page.locator("#step")).toContainText("Fabrika 2 → Rize");
  await expect(confirm).toHaveText("Hat kur · 30 kredi");
  await page.locator("#cancel").tap();
  await expect(credits).toHaveText("66");
  await expect(page.locator("#step")).toHaveText("Rize paket bekliyor");
  expect(await savedLines(page, "balanced")).toHaveLength(5);
  expect(errors).toEqual([]);
});
const firstLines = [
    ["p1", "h1"],
    ["h1", "c1"],
    ["p2", "h2"],
    ["h2", "c3"],
  ],
  nextPair = [
    ["p1", "c2"],
    ["p2", "c4"],
  ];
const pauseFlow = async (page) => {
  const play = page.locator("#play");
  if ((await play.textContent()) === "Duraklat") await play.tap();
};
test("level 6 weighs a picked cell of today's line against the later one", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 5),
    words = page.locator("#instruction"),
    credits = page.locator("#credits");
  await openStage(page, firstLines, [], 2);
  await pauseFlow(page);
  await tap(page, "p1");
  await tap(page, "c2");
  await page.getByText("Buradan geçir").tap();
  await page.touchscreen.tap(
    ...(await page.evaluate(() => window.__stats().spots["tile1,6"])),
  );
  await expect(words).toHaveText(
    "Ordu için ikinci hat 20 → 16 kredi. İki hat birlikte 46 → 42.",
  );
  await expect(page.locator("#confirm")).toHaveText("Hat kur · 26 kredi");
  await expect(credits).toHaveText("92");
  await page.locator("#confirm").tap();
  await expect(credits).toHaveText("66");
  expect((await savedLines(page, "balanced")).at(-1)[2]).toContain("1,6");
  expect(errors).toEqual([]);
});
test("level 6 reserves the factory exit with three separate payments", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 5),
    credits = page.locator("#credits"),
    pay = page.locator("#actions .primary"),
    confirm = page.locator("#confirm");
  await openStage(page, firstLines, [], 2);
  await pauseFlow(page);
  await confirm.tap();
  await page.getByText("Rize için merkez planını gör").tap();
  await pay.tap();
  await expect(credits).toHaveText("72");
  await expect(pay).toHaveText(/^Rize hattı 20\skredi$/);
  // Closing here keeps the cheap pair, and one undo gives the hub back.
  const dialog = page.locator("dialog"),
    offer = dialog.locator(".offer");
  await dialog.getByText("Kapat").tap();
  await confirm.tap();
  await expect(offer).toContainText("Toplam 46 kredi");
  await expect(offer).toContainText("Kredin 72 → 26");
  await dialog.getByText("Kapat").tap();
  await page.locator("#undo").tap();
  await expect(credits).toHaveText("92");
  await confirm.tap();
  await expect(offer).toContainText("Toplam 56 kredi");
  await page.getByText("Rize için merkez planını gör").tap();
  await page.setViewportSize({ width: 740, height: 360 });
  await expect(dialog).toHaveClass(/beside/);
  for (const el of await dialog.locator(".offer, #actions button").all())
    await expect(el).toBeInViewport({ ratio: 1 });
  await page.setViewportSize({ width: 320, height: 568 });
  await pay.tap();
  await expect(credits).toHaveText("72");
  await pay.tap();
  await expect(credits).toHaveText("52");
  await expect(page.locator("#step")).toContainText("Fabrika 1 → Ordu");
  await confirm.tap();
  await expect(credits).toHaveText("26");
  expect(errors).toEqual([]);
});
test("level 6 lets the player choose who feeds the grown city", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 5),
    credits = page.locator("#credits"),
    dialog = page.locator("dialog"),
    confirm = page.locator("#confirm"),
    step = page.locator("#step"),
    offer = dialog.locator(".offer"),
    actions = page.locator("#actions button"),
    label = (id) => page.locator("#label-" + id);
  await openStage(page, firstLines, nextPair, 2, false, true);
  await pauseFlow(page);
  await expect(step).toHaveText("Ordu 3 paket istiyor");
  const spot = () => page.evaluate(() => window.__stats().spots.c2),
    home = await spot();
  await confirm.tap();
  await expect(page.locator(".sign")).toHaveText("Hat dolu 2/3");
  await expect(offer).toContainText("Kredin 56 → 16");
  await expect(offer).toContainText("Trabzon 5 paket az alır");
  await expect(label("c3")).toHaveText("Trabzon ▼−5");
  await expect(label("c4")).toBeHidden();
  for (const [width, height] of [
    [740, 360],
    [320, 568],
  ]) {
    await page.setViewportSize({ width, height });
    await expect(offer).toBeInViewport({ ratio: 1 });
    for (const id of ["h1", "h2", "c2", "c3"])
      await expect(label(id)).toBeInViewport({ ratio: 1 });
    for (const i of [0, 1, 2])
      await expect(actions.nth(i)).toBeInViewport({ ratio: 1 });
  }
  // The source that takes from a neighbour is never the first answer.
  await actions.nth(1).tap();
  await expect(offer).toHaveClass(/loss/);
  await expect(label("c1")).toHaveText("Samsun ▼−10");
  await expect(actions.first()).toHaveText(/^Merkez\s2 ile dene$/);
  // Closing it leaves no line, no number and the view of before.
  await dialog.getByText("Vazgeç").tap();
  await expect(label("c1")).toHaveText("Samsun");
  await expect(label("c4")).toBeVisible();
  await expect(credits).toHaveText("56");
  await expect
    .poll(async () => (await spot()).map(Math.round))
    .toEqual(home.map(Math.round));
  // One payment at a time, and a step taken back keeps the chosen source.
  await confirm.tap();
  await actions.first().tap();
  await expect(credits).toHaveText("36");
  await expect(step).toHaveText("Merkez 2 → Ordu");
  await page.locator("#undo").tap();
  await expect(step).toHaveText("Merkez 2 için yükseltme");
  await confirm.tap();
  await expect(offer).toContainText("sürekli teslimat %87 → %93");
  await actions.first().tap();
  await confirm.tap();
  await expect(confirm).toHaveText("Hat kur · 20 kredi");
  await expect(credits).toHaveText("36");
  await confirm.tap();
  await expect(credits).toHaveText("16");
  await page.locator("#play").tap();
  await expect(page.locator(".float.delivery")).toHaveText(
    "İkinci hattan paket geldi",
  );
  await expect(page.locator(".float.delivery")).toHaveText(
    "✓ Talep karşılandı",
  );
  expect(errors).toEqual([]);
});
test("level 6 shows the way back from a source that starves a neighbour", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 5),
    credits = page.locator("#credits"),
    dialog = page.locator("dialog"),
    confirm = page.locator("#confirm"),
    step = page.locator("#step"),
    actions = page.locator("#actions button");
  await openStage(page, firstLines, nextPair, 2, false, true);
  await pauseFlow(page);
  await confirm.tap();
  await actions.nth(1).tap();
  await dialog.getByText(/^Hat kur 32\skredi$/).tap();
  await expect(credits).toHaveText("24");
  await page.locator("#play").tap();
  await expect(step).toHaveText("Fabrika 1 üretimi yetmiyor · 4/5", {
    timeout: 20000,
  });
  await confirm.tap();
  await expect(dialog.locator(".diagnosis")).toContainText(
    "Fabrika 1 yetişemiyor",
  );
  await dialog.getByText("Ordu için kaynak seç").tap();
  await expect(dialog.locator(".offer")).toContainText(
    /Sil\s*Merkez 1 → Ordu\s*\+24/,
  );
  await expect(dialog.locator(".offer")).toContainText("Kredin 24 → 8");
  await actions.first().tap();
  await expect(credits).toHaveText("24");
  await dialog.getByText("Sil · İade +24 kredi").tap();
  await expect(credits).toHaveText("48");
  await expect(step).toHaveText("Merkez 2 için yükseltme");
  // The last exit of the chosen source goes to another city, so the player is
  // asked again instead of being sent to a source that was never picked.
  await tap(page, "h2");
  await tap(page, "c1");
  await confirm.tap();
  await expect(credits).toHaveText("18");
  await expect(step).toHaveText("Ordu için yeniden seç");
  await confirm.tap();
  await expect(dialog.locator(".diagnosis")).toContainText(
    "Şu an uygun kaynak yok",
  );
  expect(errors).toEqual([]);
});
test("an upgrade in level 6 names the lines its credits are needed for", async ({
  page,
}) => {
  const errors = await load(page, 5);
  await page.locator("#actions .primary").tap();
  for (const line of ["p1 h1", "h1 c1", "p2 h2", "h2 c3"]) {
    for (const id of line.split(" ")) await tap(page, id);
    await page.locator("#confirm").tap();
  }
  const before = await page.locator("#credits").textContent();
  for (const id of ["h1", "h1"]) await tap(page, id);
  const offer = page.locator("dialog .offer");
  const details = offer.locator("details");
  await expect(details).not.toHaveAttribute("open", "");
  await details.locator("summary").tap();
  await expect(details).toHaveAttribute("open", "");
  await expect(details).toContainText("Depo kapasitesi");
  await expect(offer).toContainText(before + " → " + (before - 20));
  await expect(offer).toContainText(
    /Sonraki hatların tahmini maliyeti .*Ordu\s\d+\skredi/,
  );
  // The same prices stand on the map, above the panel, until it closes.
  await details.locator("summary").tap();
  await expect(details).not.toHaveAttribute("open", "");
  const price = page.locator("#label-c2.next");
  await expect(price).toHaveText(/^Ordu · \d+ kredi$/);
  await expect(page.locator("#label-c4.next")).toHaveText(/^Rize · \d+ kredi$/);
  await expect
    .poll(async () => {
      const badem = await page.locator("#label-c4").boundingBox(),
        panel = await page.locator("dialog").boundingBox();
      return badem.y + badem.height <= panel.y;
    })
    .toBe(true);
  await page.setViewportSize({ width: 320, height: 568 });
  await expect
    .poll(async () => {
      const hub = await page.locator("#label-h1").boundingBox(),
        tag = await price.boundingBox();
      return (
        !!hub &&
        !!tag &&
        (hub.x + hub.width <= tag.x ||
          tag.x + tag.width <= hub.x ||
          hub.y + hub.height <= tag.y ||
          tag.y + tag.height <= hub.y)
      );
    })
    .toBe(true);
  await page.locator("#actions").getByText("Kapat").tap();
  await expect(price).toHaveCount(0);
  await expect(page.locator("#credits")).toHaveText(before);
  expect(errors).toEqual([]);
});
test("drag across a city name without spending or bending the line", async ({
  page,
}) => {
  const errors = await load(page, 7);
  await page.locator("#actions .primary").tap();
  const at = (id) => page.evaluate((id) => window.__stats().spots[id], id);
  const start = await at("p1"),
    end = await at("c1");
  const tag = await page.locator("#label-c1").boundingBox();
  const stop = [tag.x + tag.width / 2, tag.y + tag.height / 2];
  await page.mouse.move(...start);
  await page.mouse.down();
  await page.mouse.move(...stop, { steps: 10 });
  await expect(page.locator("#step")).toHaveText("Hat çiziliyor");
  await page.mouse.up();
  await expect(page.locator("#credits")).toHaveText("120");
  // A label deliberately spanning the middle of the straight road must not pull its preview aside.
  const mx = (start[0] + end[0]) / 2,
    my = (start[1] + end[1]) / 2;
  await page.addStyleTag({
    content:
      "#label-c2{transform:translate(" +
      mx +
      "px," +
      my +
      "px) translate(-50%,-50%) !important}",
  });
  await expect(page.locator("#label-c2")).toBeVisible();
  await page.mouse.move(...start);
  await page.mouse.down();
  await page.mouse.move(mx, my, { steps: 6 });
  await expect(page.locator("#step")).toHaveText("Hat çiziliyor");
  await page.mouse.move(...end, { steps: 6 });
  await page.mouse.up();
  await expect(page.locator("#credits")).toHaveText("100");
  // The same swipe costs the same from the roof and from the name above it,
  // whether the screen sent many points of it or only the last one.
  const name = await page.locator("#label-p3").boundingBox(),
    roof = await at("p3"),
    goal = await at("c3");
  for (const [from, steps] of [
    [roof, 20],
    [[name.x + name.width / 2, name.y + name.height / 2], 20],
    [[name.x + name.width / 2, name.y + name.height / 2], 1],
  ]) {
    await page.mouse.move(...from);
    await page.mouse.down();
    await page.mouse.move(...goal, { steps });
    await page.mouse.up();
    await expect(page.locator("#credits")).toHaveText("72");
    await page.locator("#undo").tap();
    await expect(page.locator("#credits")).toHaveText("100");
  }
  expect(errors).toEqual([]);
});
test("level 7 shows another way before the long line is deleted", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await openWith(page, 6, [["p2", "h2"]], 0),
    dialog = page.locator("dialog"),
    credits = page.locator("#credits"),
    before = await credits.textContent(),
    lines = await savedLines(page, "rewire"),
    spot = () => page.evaluate(() => window.__stats().spots["tile9,5"]),
    place = await spot();
  await expect(page.locator("#purpose")).toContainText(
    "İstanbul’a giden uzun hatta dokun",
  );
  await page.touchscreen.tap(...place);
  await dialog.getByText("Keserek dene").tap();
  await dialog.getByText("Alternatifi gör").tap();
  await expect(page.locator("#title")).toHaveText("Merkez 2 → İstanbul");
  await expect(dialog).toContainText("Yalova hattı 36 → 20 kredi");
  // Both cities and both answers stay in sight on a small phone, also where the
  // letters of another system make the panel a little taller.
  const apart = async () => {
      const panel = await dialog.boundingBox(),
        names = await Promise.all(
          ["c3", "c4"].map((id) => page.locator("#label-" + id).boundingBox()),
        );
      const [a, b] = names;
      return (
        names.every((n) => n && n.y + n.height <= panel.y) &&
        (a.x + a.width <= b.x ||
          b.x + b.width <= a.x ||
          a.y + a.height <= b.y ||
          b.y + b.height <= a.y)
      );
    },
    taller = await page.addStyleTag({ content: " " });
  for (const room of [0, 12, 24]) {
    await taller.evaluate(
      (el, room) =>
        (el.textContent = "#content { padding-bottom: " + room + "px }"),
      room,
    );
    await expect.poll(apart).toBe(true);
  }
  await taller.evaluate((el) => el.remove());
  for (const answer of await dialog.locator("#actions button").all())
    await expect(answer).toBeInViewport({ ratio: 1 });
  await page.screenshot({ path: "test-results/other-way.png" });
  await dialog.getByText("Vazgeç").tap();
  await expect(dialog).toBeHidden();
  expect(await spot()).toEqual(place);
  await expect(credits).toHaveText(before);
  expect(await savedLines(page, "rewire")).toEqual(lines);
  // One answer changes the source, one undo brings the given line back.
  await page.touchscreen.tap(...place);
  await dialog.getByText("Keserek dene").tap();
  await dialog.getByText("Alternatifi gör").tap();
  await expect(dialog).toContainText("Eski hat Merkez 1 → İstanbul");
  await dialog.getByText("Değiştir · 22 kredi").tap();
  await expect(dialog).toBeHidden();
  await expect(credits).toHaveText(String(before - 22));
  await page.screenshot({ path: "test-results/other-source.png" });
  expect((await savedLines(page, "rewire")).at(-1)[0]).toBe("h2c4");
  await expect(page.locator("#step")).toHaveText("Yalova hattı");
  await expect(page.locator("#instruction")).toHaveText("36 yerine 20 kredi.");
  await expect(page.locator("#confirm")).toHaveText("Hattı önizle");
  await page.locator("#confirm").tap();
  await expect(page.locator("#confirm")).toHaveText("Hat kur · 20 kredi");
  await expect(credits).toHaveText(String(Number(before) - 22));
  await page.locator("#cancel").tap();
  await page.locator("#undo").tap();
  await expect(page.locator("#step")).not.toHaveText("Yalova hattı");
  await expect(credits).toHaveText(before);
  expect(await savedLines(page, "rewire")).toEqual(lines);
  // Deleting stays a decision of its own. The new line starts with one tap.
  await page.touchscreen.tap(...place);
  await dialog.getByText("Keserek dene").tap();
  await dialog.getByText("Alternatifi gör").tap();
  await dialog.getByText("Geri dön").tap();
  await dialog.getByText("Sil", { exact: true }).tap();
  await expect(credits).toHaveText(before);
  await expect(page.locator("#step")).toHaveText("Merkez 2 → İstanbul");
  await expect(page.locator("#purpose")).toContainText("İstanbul ve Yalova");
  await expect(page.locator("#confirm")).toHaveText("Hattı önizle");
  await page.locator("#confirm").tap();
  await expect(credits).toHaveText(before);
  await expect(page.locator("#confirm")).toHaveText("Hat kur · 22 kredi");
  await page.locator("#confirm").tap();
  await expect(credits).toHaveText(String(before - 22));
  expect(errors).toEqual([]);
});
test("level 7 compares two plans from the long line and pays step by step", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await openWith(page, 6, [["p2", "h2"]], 0),
    dialog = page.locator("dialog"),
    title = page.locator("#title"),
    credits = page.locator("#credits"),
    confirm = page.locator("#confirm"),
    step = page.locator("#step"),
    pay = page.locator("#actions .primary"),
    before = Number(await credits.textContent()),
    lines = await savedLines(page, "rewire"),
    spot = (id) => page.evaluate((id) => window.__stats().spots[id], id),
    touch = async (id) => {
      let was, now;
      do {
        was = now;
        await page.waitForTimeout(100);
        now = await spot(id);
      } while (String(was) !== String(now));
      await page.touchscreen.tap(...now);
    },
    plans = async () => {
      // Right after the screen has turned the board is still on its way.
      await expect(async () => {
        await touch("tile9,5");
        await dialog
          .getByText("İki planı gör")
          .waitFor({ state: "visible", timeout: 2000 });
      }).toPass();
      await dialog.getByText("İki planı gör").tap();
      await expect(title).toHaveText("Hattı koru");
    };
  await plans();
  await expect(dialog).toContainText(before + " → " + (before - 36));
  await expect(dialog).toContainText(
    "2. aşamada İzmit hattı 64 kredi, diğer planda 34.",
  );
  // The board and the button lead to the same plan. Shared cells to neither.
  await touch("tile11,12");
  await expect(title).toHaveText("Hattı koru");
  await touch("tile13,12");
  await expect(title).toHaveText("Kaynağı değiştir");
  await expect(dialog).toContainText("Toplam 42 kredi");
  await expect(dialog).toContainText(before + " → " + (before - 42));
  await dialog.getByText(/^Diğer plan/).tap();
  await expect(title).toHaveText("Hattı koru");
  for (const answer of await dialog.locator("#actions button").all())
    await expect(answer).toBeInViewport({ ratio: 1 });
  await expect(credits).toHaveText(String(before));
  // Keeping opens the line to Yalova. Giving it up leaves everything.
  await pay.tap();
  await expect(step).toContainText("Merkez 2 → Yalova");
  await expect(confirm).toHaveText("Hat kur · 36 kredi");
  await page.locator("#cancel").tap();
  await expect(credits).toHaveText(String(before));
  expect(await savedLines(page, "rewire")).toEqual(lines);
  // Changing pays its own step first. One undo brings the given line back.
  const change = async () => {
    await plans();
    await dialog.getByText(/^Diğer plan/).tap();
    await pay.tap();
    await expect(credits).toHaveText(String(before - 22));
    await expect(confirm).toHaveText("Hat kur · 20 kredi");
  };
  await change();
  await page.locator("#cancel").tap();
  await expect(credits).toHaveText(String(before - 22));
  await page.locator("#undo").tap();
  await expect(credits).toHaveText(String(before));
  expect(await savedLines(page, "rewire")).toEqual(lines);
  await page.setViewportSize({ width: 740, height: 360 });
  await plans();
  for (const el of await dialog.locator(".offer, #actions button").all())
    await expect(el).toBeInViewport({ ratio: 1 });
  await expect(dialog).not.toHaveClass(/more/);
  await dialog.getByText("Vazgeç").tap();
  await page.setViewportSize({ width: 320, height: 568 });
  await change();
  await confirm.tap();
  await expect(credits).toHaveText(String(before - 42));
  // The light runs once, with the first cube from the new source.
  await page.locator("#play").tap();
  await page.waitForFunction(
    () => window.__stats().lastEffect === "glow",
    null,
    { polling: "raf" },
  );
  expect(errors).toEqual([]);
});
test("level 7 keeps the way picked in a plan until it is paid", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await openWith(page, 6, [["p2", "h2"]], 0),
    dialog = page.locator("dialog"),
    title = page.locator("#title"),
    credits = page.locator("#credits"),
    confirm = page.locator("#confirm"),
    before = Number(await credits.textContent()),
    lines = await savedLines(page, "rewire"),
    touch = async (id) => {
      let was, now;
      do {
        was = now;
        await page.waitForTimeout(100);
        now = await page.evaluate((id) => window.__stats().spots[id], id);
      } while (String(was) !== String(now));
      await page.touchscreen.tap(...now);
    };
  await touch("tile9,5");
  await dialog.getByText("İki planı gör").tap();
  await dialog.getByText(/^Diğer plan/).tap();
  await expect(dialog).toContainText("Toplam 42 kredi");
  await expect(dialog).toContainText("Eski hat iadesiz");
  await touch("tile10,10");
  await expect(title).toHaveText("Kaynağı değiştir");
  await expect(dialog).toContainText("Toplam 46 kredi");
  await page.screenshot({ path: "test-results/plan-way.png" });
  // A cell of a building is no way, and the picked one stays, also behind the
  // other plan.
  await touch("p1");
  await expect(dialog).toContainText("Önceki yol seçili.");
  await expect(dialog).toContainText("Toplam 46 kredi");
  await dialog.getByText(/^Diğer plan/).tap();
  await expect(title).toHaveText("Hattı koru");
  await page.screenshot({ path: "test-results/plan-keep.png" });
  await dialog.getByText("Diğer plan 46").tap();
  await expect(dialog).toContainText("Toplam 46 kredi");
  await expect(credits).toHaveText(String(before));
  expect(await savedLines(page, "rewire")).toEqual(lines);
  // The source is paid once, then the line that was picked asks for its own price.
  await page.locator("#actions .primary").tap();
  await expect(credits).toHaveText(String(before - 22));
  await expect(confirm).toHaveText("Hat kur · 24 kredi");
  await page.screenshot({ path: "test-results/plan-paid.png" });
  await confirm.tap();
  await expect(credits).toHaveText(String(before - 46));
  expect((await savedLines(page, "rewire")).at(-1)[2]).toContain("10,10");
  await page.locator("#undo").tap();
  await expect(credits).toHaveText(String(before - 22));
  expect(errors).toEqual([]);
});
test("level 8 shows the last city two places at one price would reach", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 7);
  await page.locator("#actions .primary").tap();
  const step = page.locator("#step"),
    purpose = page.locator("#purpose"),
    ask = page.locator("#other"),
    ahead = page.locator(".label.ahead"),
    cell = async (id) =>
      page.touchscreen.tap(
        ...(await page.evaluate((id) => window.__stats().spots[id], id)),
      );
  await cell("tile10,2");
  await ask.tap();
  await tap(page, "c1");
  await ask.tap();
  await tap(page, "p1");
  await expect(step).toHaveText("İki hat 20 kredi");
  const first = await purpose.textContent();
  expect(first).toContain("Boş çıkış: Berlin 8 veya Viyana 16 kredi.");
  await expect(ahead).toHaveText("Viyana · 3. aşama");
  // One exit has two goals. The button shows them in turn and builds nothing.
  const goal = page.locator("#via");
  await goal.tap();
  await expect(ahead).toHaveText("Berlin · 2. aşama");
  await expect(goal).toHaveText("3. aşama · Viyana");
  await expect(goal).toBeInViewport({ ratio: 1 });
  await expect(purpose).toHaveText(first);
  await goal.tap();
  await expect(ahead).toHaveText("Viyana · 3. aşama");
  await expect(page.locator("#label-p2")).toBeHidden();
  await expect(page.locator("#label-c3")).toBeHidden();
  await cell("tile8,2");
  await expect(step).toHaveText("İki hat 20 kredi, ilk yerle aynı");
  await expect(purpose).toContainText("Berlin 8 → 12 veya Viyana 16 → 12");
  await expect(ask).toHaveText("Yeniden seç");
  await cell("tile9,6");
  await expect(page.locator("#skip")).toBeHidden();
  await expect(ask).toHaveText("Plana dön");
  await ask.tap();
  await expect(step).toHaveText("İki hat 20 kredi, ilk yerle aynı");
  await expect(page.locator("#credits")).toHaveText("120");
  await expect(page.locator("#hint")).toBeInViewport({ ratio: 1 });
  // Back on the first place everything of it is back at once.
  const sign = await page.locator(".sign.place").boundingBox();
  await page.touchscreen.tap(sign.x + sign.width / 2, sign.y + sign.height / 2);
  await expect(step).toHaveText("İki hat 20 kredi");
  await expect(purpose).toHaveText(first);
  await page.locator("#confirm").tap();
  await expect(page.locator("#label-b1")).toHaveCount(1);
  await expect(page.locator(".float")).toHaveText("1 hakkın kaldı");
  await expect(page.locator("#label-p2")).toBeVisible();
  await expect(ahead).toHaveCount(0);
  await expect(page.locator("#credits")).toHaveText("120");
  expect(errors).toEqual([]);
});
test("level 8 drafts two hubs at once and builds only the chosen one", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 7);
  await page.locator("#actions .primary").tap();
  const step = page.locator("#step"),
    words = page.locator("#instruction"),
    via = page.locator("#via"),
    confirm = page.locator("#confirm"),
    signs = page.locator(".sign"),
    credits = page.locator("#credits"),
    hubs = () =>
      page.evaluate(async () => {
        dispatchEvent(new Event("pagehide"));
        const { openSave } = await import("/src/save.js");
        return openSave()
          .state.nodes.filter((n) => n.built)
          .map((n) => [n.x, n.y].join());
      }),
    cell = async (id) =>
      page.touchscreen.tap(
        ...(await page.evaluate((id) => window.__stats().spots[id], id)),
      ),
    two = async () => {
      await cell("tile10,2");
      await expect(via).toHaveText("İkinci merkezi dene");
      await expect(via).toBeInViewport({ ratio: 1 });
      await via.tap();
      await expect(step).toHaveText("2. taslak nereye?");
    };
  await two();
  // The place of a later city refuses, and the first draft stays.
  await cell("tile11,5");
  await expect(words).toContainText("için ayrıldı");
  await expect(signs).toHaveText(["1. taslak"]);
  await cell("tile9,9");
  await expect(step).toHaveText("2. taslak");
  await expect(signs).toHaveText(["2. taslak", "1. taslak · seç"]);
  await expect(confirm).toHaveText("İkincisini kur");
  await page.screenshot({ path: "test-results/two-drafts.png" });
  // The first one is picked and moved. The second one keeps its place.
  await cell("tile10,2");
  await expect(step).toHaveText("1. taslak");
  await cell("tile8,2");
  await expect(signs).toHaveText(["1. taslak", "2. taslak · seç"]);
  await expect(credits).toHaveText("120");
  expect(await hubs()).toEqual([]);
  // Giving up takes both of them.
  await page.locator("#cancel").tap();
  await expect(signs).toHaveCount(0);
  await expect(via).toBeHidden();
  await two();
  await cell("tile9,9");
  await cell("tile10,2");
  await expect(confirm).toHaveText("İlkini kur");
  await confirm.tap();
  await expect(page.locator("#label-b1")).toHaveCount(1);
  expect(await hubs()).toEqual(["10,2"]);
  // The other one waits. A second quick tap shows it and builds nothing.
  await expect(step).toHaveText("2. taslak bekliyor");
  await expect(confirm).toHaveText("Taslağı gör");
  await confirm.tap();
  expect(await hubs()).toEqual(["10,2"]);
  await expect(step).toHaveText("Dağıtım merkezi 2/2");
  await expect(via).toBeHidden();
  await expect(page.locator("#label-b2")).toHaveCount(0);
  await confirm.tap();
  await expect(page.locator("#label-b2")).toHaveCount(1);
  expect(await hubs()).toEqual(["10,2", "9,9"]);
  await expect(credits).toHaveText("120");
  expect(errors).toEqual([]);
});
test("level 8 measures the lines of two drafted hubs together", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 7);
  await page.locator("#actions .primary").tap();
  const step = page.locator("#step"),
    purpose = page.locator("#purpose"),
    via = page.locator("#via"),
    signs = page.locator(".sign"),
    credits = page.locator("#credits"),
    cell = async (id) =>
      page.touchscreen.tap(
        ...(await page.evaluate((id) => window.__stats().spots[id], id)),
      );
  await cell("tile10,2");
  await via.tap();
  await cell("tile9,9");
  await page.locator("#other").tap();
  // Both start with their nearest ends, and hubs and lines stand apart.
  await expect(step).toHaveText("2. taslak · iki hat 20 kredi");
  await expect(purpose).toContainText("Hatlar 20 + 20 = 40 kredi");
  await expect(purpose).toContainText("80 kredin kalır");
  await expect(signs).toHaveText(["2. taslak", "1. taslak · 20 kredi"]);
  for (const id of ["p1", "c1", "p2", "c3"])
    await expect(page.locator("#label-" + id)).toBeVisible();
  await page.screenshot({ path: "test-results/two-lines.png" });
  // Another factory for this one takes cells the other one used, so both prices
  // change.
  await cell("tile10,2");
  await expect(step).toHaveText("1. taslak · iki hat 20 kredi");
  await cell("p2");
  await expect(purpose).toContainText("Hatlar 32 + 24 = 56 kredi");
  await page.screenshot({ path: "test-results/two-ends-moved.png" });
  await cell("p1");
  // A later city is shown on request and counts in no sum.
  await via.tap();
  await expect(via).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".label.ahead")).toHaveCount(1);
  await via.tap();
  await expect(purpose).toContainText("Hatlar 20 + 20 = 40 kredi");
  // Moved in the way of the other one, no old price is left.
  await cell("tile4,10");
  await expect(signs).toHaveText([
    "Diğer giriş",
    "1. taslak",
    "2. taslak · yol yok",
  ]);
  await expect(purpose).toContainText("2. taslağa yol kalmıyor");
  await expect(credits).toHaveText("120");
  expect(await savedLines(page, "master")).toEqual([]);
  expect(errors).toEqual([]);
});
test("level 8 gives two cities to the other hub and pays nothing for the look", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 7);
  await page.locator("#actions .primary").tap();
  const purpose = page.locator("#purpose"),
    swap = page.locator("#swap"),
    cell = async (id) =>
      page.touchscreen.tap(
        ...(await page.evaluate((id) => window.__stats().spots[id], id)),
      );
  await page.locator("#other").tap();
  await cell("tile10,2");
  await cell("tile9,9");
  await expect(swap).toBeHidden();
  await page.locator("#other").tap();
  await expect(purpose).toContainText("Hatlar 20 + 20 = 40 kredi");
  await expect(swap).toBeInViewport({ ratio: 1 });
  await swap.tap();
  // The old plan stays as A. The new one tells its price and who gets less today.
  await expect(purpose).toHaveText(
    /^A 40 · B \d+ kredi · B ile (\d+ kalır|\d+ eksik)\n10 turda /,
  );
  await page.screenshot({ path: "test-results/cities-swapped.png" });
  await page.locator("#other").tap();
  await expect(purpose).toContainText("A ile 80 kalır");
  await page.locator("#other").tap();
  await swap.tap();
  // Back again, B is the same plan as A.
  await expect(purpose).toContainText("A 40 · B 40 kredi");
  await page.locator("#cancel").tap();
  await expect(swap).toBeHidden();
  await expect(page.locator("#credits")).toHaveText("120");
  await expect(page.locator("#undo")).toBeDisabled();
  expect(errors).toEqual([]);
});
test("two hubs are planned in the endless network with the price of the second", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await openEndless(page, 7);
  await page.evaluate(async () => {
    const { openSave } = await import("/src/save.js"),
      { applyCommand, route, tick } = await import("/src/game.js"),
      save = openSave(),
      s = save.state,
      { rate, demand } = s.level.stages[5];
    s.stage = 5;
    s.credits += 60;
    s.earned += 60;
    for (const n of s.nodes) {
      n.rate = rate[n.id] ?? 0;
      n.demand = demand[n.id] ?? 0;
      n.active = n.rate + n.demand > 0;
    }
    for (const [from, to] of [
      ["p3", "c1"],
      ["p1", "c2"],
      ["p2", "c3"],
    ])
      applyCommand(s, {
        type: "BUILD_EDGE",
        from,
        to,
        path: route(s, from, to),
      });
    s.speed = 1;
    tick(s);
    s.speed = 0;
    if (!save.write(s)) throw Error("write");
  });
  await page.reload();
  await ready(page);
  await page.locator("#actions button").first().tap();
  if ((await page.locator("#play").textContent()) === "Duraklat")
    await page.locator("#play").tap();
  const purpose = page.locator("#purpose"),
    step = page.locator("#step"),
    via = page.locator("#via"),
    credits = await page.locator("#credits").textContent(),
    cell = async (id) =>
      page.touchscreen.tap(
        ...(await page.evaluate((id) => window.__stats().spots[id], id)),
      );
  await page.locator("#build").tap();
  await page.locator("#kit-hub").tap();
  await cell("tile14,4");
  await expect(via).toHaveText("İkinci merkezi dene");
  await via.tap();
  await cell("tile10,14");
  // One right is left, so the second hub is counted with its price.
  await page.locator("#other").tap();
  await expect(purpose).toContainText("Merkezler 50 · Hatlar ");
  await expect(purpose).toContainText(/kalır|eksik/);
  await page.locator("#swap").tap();
  await expect(step).toHaveText("Şehirler değişmedi");
  await expect(page.locator("#instruction")).toContainText("Renkleri farklı");
  await page.locator("#other").tap();
  await page.locator("#other").tap();
  // Only what is announced for the coming week, against the kept plan.
  await expect(via).toHaveText("Sonraki hafta");
  await via.tap();
  await expect(via).toHaveAttribute("aria-pressed", "true");
  await page.screenshot({ path: "test-results/endless-two-hubs.png" });
  await page.locator("#cancel").tap();
  await expect(page.locator("#credits")).toHaveText(credits);
  await expect(page.locator("#swap")).toBeHidden();
  expect(errors).toEqual([]);
});
test("level 8 counts a waiting draft again when the first hub moves", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 7);
  await page.locator("#actions .primary").tap();
  const step = page.locator("#step"),
    confirm = page.locator("#confirm"),
    cell = async (id) =>
      page.touchscreen.tap(
        ...(await page.evaluate((id) => window.__stats().spots[id], id)),
      );
  await page.locator("#other").tap();
  await cell("tile10,2");
  await cell("tile9,9");
  await cell("tile10,2");
  await confirm.tap();
  await expect(step).toHaveText("2. taslak bekliyor");
  // The hub that stands goes to the very cell the draft waits for.
  await tap(page, "b1");
  await tap(page, "b1");
  await page.locator("dialog").getByText("Taşı", { exact: true }).tap();
  await cell("tile9,9");
  await confirm.tap();
  await expect(step).toHaveText("Bu kare artık dolu");
  await expect(confirm).toHaveText("Yeni yer seç");
  await expect(page.locator("#credits")).toHaveText("120");
  // Taken back, the cell is free again and so is the draft.
  await page.locator("#undo").tap();
  await expect(step).toHaveText("2. taslak bekliyor");
  expect(errors).toEqual([]);
});
test("level 8 keeps one plan while another is made from it", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 7);
  await page.locator("#actions .primary").tap();
  const step = page.locator("#step"),
    purpose = page.locator("#purpose"),
    other = page.locator("#other"),
    via = page.locator("#via"),
    confirm = page.locator("#confirm"),
    signs = page.locator(".sign"),
    cell = async (id) =>
      page.touchscreen.tap(
        ...(await page.evaluate((id) => window.__stats().spots[id], id)),
      );
  await other.tap();
  await cell("tile10,2");
  await cell("tile9,9");
  await other.tap();
  await expect(other).toHaveText("Planı tut");
  await other.tap();
  // Two equal plans make up no difference.
  await expect(step).toHaveText("B · 2. taslak · iki hat 20 kredi");
  await expect(purpose).toContainText("aynı paketi verir");
  await cell("c5");
  await cell("tile9,12");
  await expect(purpose).toContainText(/A 40 · B \d\d kredi · B ile \d\d kalır/);
  await expect(purpose).toContainText(/Prag \+\d+, Roma −\d+ paket/);
  await expect(signs).toContainText(["A · 2", "2. taslak", "1. taslak"]);
  await page.screenshot({ path: "test-results/plan-b.png" });
  const mine = await purpose.textContent();
  await via.tap();
  await expect(purpose).toContainText(/A · kalan hatlar \d+ kredi/);
  await expect(purpose).toContainText(/B · kalan hatlar \d+ kredi/);
  await via.tap();
  // The kept plan did not change, and neither did this one.
  await other.tap();
  await expect(step).toHaveText("A · 2. taslak · iki hat 20 kredi");
  await expect(purpose).toContainText("Roma +");
  await other.tap();
  await expect(purpose).toHaveText(mine);
  await expect(page.locator("#credits")).toHaveText("120");
  expect(await savedLines(page, "master")).toEqual([]);
  // One tap builds one hub. The plan that was not chosen is gone.
  await expect(confirm).toHaveText("Bu planla kur");
  await confirm.tap();
  await expect(page.locator("#label-b1")).toHaveCount(1);
  await expect(page.locator("#label-b2")).toHaveCount(0);
  await expect(page.locator("#credits")).toHaveText("120");
  await page.locator("#undo").tap();
  await expect(page.locator("#label-b1")).toHaveCount(0);
  await expect(other).toHaveText("İki merkezi dene");
  expect(errors).toEqual([]);
});
test("level 8 builds a drafted pair step by step and may stop anywhere", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 7);
  await page.locator("#actions .primary").tap();
  const step = page.locator("#step"),
    words = page.locator("#instruction"),
    confirm = page.locator("#confirm"),
    credits = page.locator("#credits"),
    cell = async (id) =>
      page.touchscreen.tap(
        ...(await page.evaluate((id) => window.__stats().spots[id], id)),
      ),
    lines = async () => (await savedLines(page, "master")).map((l) => l[0]);
  // Both starts stand side by side, and two drafts need no other button.
  await expect(confirm).toHaveText("Bir merkez kur");
  await expect(page.locator("#other")).toHaveText("İki merkezi dene");
  for (const id of ["#confirm", "#other"])
    await expect(page.locator(id)).toBeInViewport({ ratio: 1 });
  await page.screenshot({ path: "test-results/two-starts.png" });
  await page.locator("#other").tap();
  await expect(step).toHaveText("1. taslak nereye?");
  await cell("tile10,2");
  await expect(step).toHaveText("2. taslak nereye?");
  await cell("tile9,9");
  await page.locator("#other").tap();
  await cell("tile10,2");
  await expect(confirm).toHaveText("İlkini kur");
  // Two quick taps build one hub and pay for no line.
  await confirm.dblclick();
  await expect(page.locator("#label-b1")).toHaveCount(1);
  await expect(page.locator("#label-b2")).toHaveCount(0);
  await expect(credits).toHaveText("120");
  if ((await confirm.textContent()) === "Hattı önizle") await confirm.tap();
  await expect(confirm).toHaveText("Hat kur · 18 kredi");
  await confirm.tap();
  await expect(credits).toHaveText("102");
  await expect(step).toHaveText("Merkez → Paris");
  await confirm.tap();
  await expect(confirm).toHaveText("Hat kur · 2 kredi");
  // The way out is put off. Only what was paid stays, and the other hub waits.
  await page.locator("#cancel").tap();
  await expect(credits).toHaveText("102");
  await expect(step).toHaveText("2. taslak bekliyor");
  await expect(words).toHaveText("İki hattı 20 kredi. İstersen sonra kur.");
  await page.screenshot({ path: "test-results/draft-waits.png" });
  expect(await lines()).toEqual(["p1b1"]);
  await confirm.tap();
  await expect(step).toHaveText("İki hat 20 kredi");
  await page.locator("#cancel").tap();
  await expect(page.locator("#label-b2")).toHaveCount(0);
  await expect(credits).toHaveText("102");
  // A saved game knows only what stands.
  await page.reload();
  await ready(page);
  await page.locator("#actions button").first().tap();
  await expect(page.locator("#label-b1")).toHaveCount(1);
  await expect(step).not.toHaveText("2. taslak bekliyor");
  expect(await lines()).toEqual(["p1b1"]);
  expect(errors).toEqual([]);
});
test("level 8 picks the way into a hub before it stands and keeps it", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 412, height: 915 });
  const errors = await load(page, 7);
  await page.locator("#actions .primary").tap();
  const step = page.locator("#step"),
    purpose = page.locator("#purpose"),
    confirm = page.locator("#confirm"),
    credits = page.locator("#credits"),
    cell = async (id) =>
      page.touchscreen.tap(
        ...(await page.evaluate((id) => window.__stats().spots[id], id)),
      );
  await expect(step).toHaveText("Dağıtım merkezinin yerini seç");
  await cell("tile4,9");
  await page.locator("#other").tap();
  await tap(page, "c3");
  await page.locator("#other").tap();
  await tap(page, "p1");
  await expect(step).toHaveText("İki hat 28 kredi");
  await expect(purpose).toContainText("Londra 26 kredi");
  // A dotted cell is still a place for the hub, and the first place stays known.
  await cell("tile1,6");
  await expect(page.locator(".sign", { hasText: "İlk yer" })).toHaveCount(1);
  await page.locator("#cancel").tap();
  await cell("tile4,9");
  await page.locator("#other").tap();
  await expect(step).toHaveText("İki hat 28 kredi");
  // The other way in costs the same today and leaves another way to Viyana.
  // It is put in its place with the next picture.
  const turn = page.locator(".sign", { hasText: "Diğer giriş" });
  await expect
    .poll(async () => (await turn.boundingBox()).y)
    .toBeGreaterThan(150);
  await turn.tap({ force: true });
  await expect(step).toHaveText("İki hat 28 kredi");
  await expect(purpose).toContainText("Viyana 10 kredi");
  await confirm.tap();
  await expect(page.locator("#label-b1")).toHaveCount(1);
  await expect(credits).toHaveText("120");
  expect(await savedLines(page, "master")).toEqual([]);
  await confirm.tap();
  await expect(confirm).toHaveText("Hat kur · 20 kredi");
  await confirm.tap();
  await expect(credits).toHaveText("100");
  expect((await savedLines(page, "master"))[0][2]).toContain("1,6,1,7");
  await expect(step).toHaveText("Merkez → Roma");
  expect(errors).toEqual([]);
});
test("a step back keeps the last choice, for a hub and for a line", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 412, height: 915 });
  const errors = await load(page, 7);
  await page.locator("#actions .primary").tap();
  const step = page.locator("#step"),
    ask = page.locator("#other"),
    cancel = page.locator("#cancel"),
    cell = async (id) =>
      page.touchscreen.tap(
        ...(await page.evaluate((id) => window.__stats().spots[id], id)),
      );
  await expect(step).toHaveText("Dağıtım merkezinin yerini seç");
  await cell("tile10,2");
  await ask.tap();
  await tap(page, "c1");
  await ask.tap();
  await tap(page, "p1");
  const both = await step.textContent();
  expect(both).toMatch(/^İki hat/);
  await cancel.tap();
  // The same two buildings are measured again, no question comes twice.
  await cell("tile10,2");
  await ask.tap();
  await expect(step).toHaveText(both);
  await cancel.tap();
  // Of two ways the one that was looked at last is shown again.
  await tap(page, "p1");
  await tap(page, "c3");
  await expect(step).toContainText("Yol 1/2");
  await ask.tap();
  await expect(step).toContainText("Yol 2/2");
  await cancel.tap();
  await tap(page, "p1");
  await tap(page, "c3");
  await expect(step).toContainText("Yol 2/2");
  await expect(page.locator("#credits")).toHaveText("120");
  expect(errors).toEqual([]);
});
test("level 8 keeps the picked city of the free exit and lets the hub go anywhere", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 7);
  await page.locator("#actions .primary").tap();
  const step = page.locator("#step"),
    ask = page.locator("#other"),
    ahead = page.locator(".label.ahead"),
    cell = async (id) =>
      page.touchscreen.tap(
        ...(await page.evaluate((id) => window.__stats().spots[id], id)),
      );
  await cell("tile10,2");
  await ask.tap();
  await tap(page, "c1");
  await ask.tap();
  await tap(page, "p1");
  await expect(ahead).toHaveText("Viyana · 3. aşama");
  // Tap the marked city itself. The two lines of today stay.
  await cell("tile5,5");
  await expect(ahead).toHaveText("Berlin · 2. aşama");
  await expect(step).toHaveText("İki hat 20 kredi");
  // The dashed way is only a plan, so its cells stay free for the hub.
  await cell("tile11,4");
  await expect(step).toContainText("İki hat 20 →");
  await cell("tile10,2");
  await expect(ahead).toHaveText("Berlin · 2. aşama");
  // Its visible label must not take the tap from the cell behind it.
  await expect(ahead).toBeVisible();
  await cell("tile8,2");
  await expect(step).toHaveText("İki hat 20 kredi, ilk yerle aynı");
  await expect(ahead).toHaveText("Berlin · 2. aşama");
  await expect(page.locator("#credits")).toHaveText("120");
  expect(errors).toEqual([]);
});
test("level 8 compares the line to one city from two cells", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 7);
  await page.locator("#actions .primary").tap();
  const step = page.locator("#step"),
    confirm = page.locator("#confirm"),
    ask = page.locator("#other"),
    cell = async (id) =>
      page.touchscreen.tap(
        ...(await page.evaluate((id) => window.__stats().spots[id], id)),
      );
  await cell("tile13,9");
  await ask.tap();
  await expect(step).toHaveText("Hangi şehre?");
  await tap(page, "c6");
  await expect(step).toHaveText("Viyana hattı 24 kredi");
  await cell("tile6,8");
  await expect(step).toHaveText("Viyana hattı 24 → 8 kredi");
  for (const id of ["#cancel", "#confirm", "#other"])
    await expect(page.locator(id)).toBeInViewport({ ratio: 1 });
  await page.screenshot({ path: "test-results/two-cells.png" });
  await page.locator("#cancel").tap();
  await expect(ask).toHaveText("İki merkezi dene");
  await expect(page.locator("#label-b1")).toHaveCount(0);
  // Only the hub is built, on the cell that was shown last.
  await cell("tile13,9");
  await ask.tap();
  await tap(page, "c6");
  await cell("tile6,8");
  await confirm.tap();
  await expect(page.locator("#label-b1")).toHaveCount(1);
  await expect(page.locator("#credits")).toHaveText("120");
  await expect(page.locator("#instruction")).toContainText("1 hakkın var");
  expect(await savedLines(page, "master")).toEqual([]);
  expect(errors).toEqual([]);
});

test("level 8 weighs both lines of a hub and pays for one thing at a time", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 7);
  await page.locator("#actions .primary").tap();
  const step = page.locator("#step"),
    confirm = page.locator("#confirm"),
    ask = page.locator("#other"),
    credits = page.locator("#credits"),
    cell = async (id) =>
      page.touchscreen.tap(
        ...(await page.evaluate((id) => window.__stats().spots[id], id)),
      );
  const both = async () => {
    await cell("tile13,9");
    await ask.tap();
    await tap(page, "c3");
    await expect(ask).toHaveText("Fabrika seç");
    await ask.tap();
    await expect(step).toHaveText("Hangi fabrikadan?");
    await tap(page, "p2");
    await expect(step).toHaveText(/^İki hat \d+ kredi$/);
  };
  await both();
  const first = (await step.textContent()).match(/\d+/)[0];
  await cell("tile10,10");
  await expect(step).toHaveText(
    new RegExp("^İki hat " + first + " → \\d+ kredi$"),
  );
  const [entry, exit] = (await page.locator("#instruction").textContent())
    .match(/\d+/g)
    .map(Number);
  await expect(step).toContainText("→ " + (entry + exit) + " kredi");
  for (const id of ["#cancel", "#confirm", "#other"])
    await expect(page.locator(id)).toBeInViewport({ ratio: 1 });
  await page.screenshot({ path: "test-results/two-ends.png" });
  // The first place stays marked, a refused cell shows no price, and one tap on
  // the mark brings the whole first plan back. Then the other one is marked.
  const mark = page.locator(".sign.place"),
    second = await step.textContent();
  await expect(mark).toHaveText("İlk yer · " + first);
  await cell("tile9,6");
  await expect(step).toHaveText("Buraya kurulamaz");
  await expect(confirm).toBeHidden();
  const sign = await mark.boundingBox();
  await page.touchscreen.tap(sign.x + sign.width / 2, sign.y + sign.height / 2);
  await expect(step).toHaveText("İki hat " + first + " kredi");
  await expect(mark).toHaveText(/^Diğer yer · \d+$/);
  await cell("tile10,10");
  await expect(step).toHaveText(second);
  await expect(page.locator("#purpose")).toContainText("Boş çıkış: Madrid");
  await expect(credits).toHaveText("120");
  // Another end starts a new comparison.
  await cell("c1");
  await expect(step).toHaveText(/^İki hat \d+ kredi$/);
  await expect(mark).toHaveCount(0);
  await page.locator("#cancel").tap();
  await expect(credits).toHaveText("120");
  await expect(page.locator("#label-b1")).toHaveCount(0);
  // The last two buildings are measured again, and one tap changes the city.
  await cell("tile13,9");
  await ask.tap();
  await expect(step).toHaveText(/^İki hat \d+ kredi$/);
  await cell("c3");
  await cell("tile10,10");
  await expect(step).toHaveText(second);
  await confirm.tap();
  await expect(page.locator("#label-b1")).toHaveCount(1);
  await expect(credits).toHaveText("120");
  expect(await savedLines(page, "master")).toEqual([]);
  // Then the two lines cost what was shown.
  await expect(step).toHaveText("Fabrika 2 → Merkez");
  await expect(confirm).toHaveText("Hattı önizle");
  await confirm.tap();
  await expect(confirm).toHaveText("Hat kur · " + entry + " kredi");
  await confirm.tap();
  await expect(credits).toHaveText(String(120 - entry));
  await expect(step).toHaveText(/^Merkez → /);
  await expect(confirm).toHaveText("Hattı önizle");
  await confirm.tap();
  await expect(credits).toHaveText(String(120 - entry));
  await expect(confirm).toHaveText("Hat kur · " + exit + " kredi");
  await confirm.tap();
  await expect(credits).toHaveText(String(120 - entry - exit));
  expect(errors).toEqual([]);
});
test("a finished level offers another goal and follows it on the board", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 1);
  await page.evaluate(async () => {
    const { openSave } = await import("/src/save.js");
    const save = openSave();
    save.best = { stars: 1, spent: 74 };
    if (!save.write()) throw Error("save");
  });
  await page.reload();
  await ready(page);
  const goal = "İzmir’e yalnızca fabrikadan hat çiz.",
    purpose = page.locator("#purpose"),
    dialog = page.locator("dialog");
  await page.getByText("Bölümler", { exact: true }).tap();
  await dialog.locator(".levels button").nth(1).tap();
  await expect(dialog.locator(".chosen")).toContainText("★☆☆ 74");
  await expect(dialog.locator(".chosen")).toContainText(goal);
  await expect(page.getByText("Yeniden oyna")).toBeInViewport({ ratio: 1 });
  await page.screenshot({ path: "test-results/goal-welcome.png" });
  await page.getByText("Yeniden oyna").tap();
  await expect(purpose).toContainText("En iyi sonucun");
  await expect(purpose).not.toContainText(goal);
  await page.screenshot({ path: "test-results/goal-start.png" });
  await page.locator("#plan").tap();
  await expect(dialog).toContainText("Henüz uymuyor");
  await page.getByText("Haritada takip et").scrollIntoViewIfNeeded();
  await page.screenshot({ path: "test-results/goal-plan.png" });
  await page.getByText("Haritada takip et").tap();
  await expect(purpose).toContainText("○ Ustalık · İzmir henüz bağlı değil.");
  await tap(page, "p1");
  await tap(page, "c1");
  await page.locator("#confirm").tap();
  await expect(purpose).toContainText("✓ Ustalık sürüyor · İzmir fabrikaya");
  await expect(page.locator("#label-c1")).toHaveClass(/match/);
  await page.screenshot({ path: "test-results/goal-follow.png" });
  await page.locator("#undo").tap();
  await expect(purpose).toContainText("○ Ustalık · İzmir henüz bağlı değil.");
  await page.locator("#plan").tap();
  await page.getByText("Takibi bırak").tap();
  await expect(purpose).not.toContainText("○ Ustalık");
  await expect(page.locator("#label-c1")).not.toHaveClass(/match/);
  expect(errors).toEqual([]);
});
test("a waiting city leads to its line, the wider line and the calm after it", async ({
  page,
}) => {
  test.setTimeout(90000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 3);
  await openWeek(page, 5, 4, [
    ["p1", "c1"],
    ["p1", "c2"],
    ["p2", "c3"],
    ["p2", "c4"],
  ]);
  const dialog = page.locator("dialog"),
    first = page.locator("#actions button").first();
  await page.locator("#play").tap();
  // Early it is only a number. The hint is about the same city, one tap away.
  await expect(page.locator("#label-c1")).toHaveText("Tokyo 2/3");
  await expect(page.locator("#label-c1")).toHaveClass(/low/);
  await expect(page.locator("#label-c1")).not.toHaveClass(/alert/);
  await expect(page.locator("#step")).toHaveText("Tokyo az paket alıyor · 2/3");
  await page.locator("#confirm").tap();
  await expect(dialog.locator(".figures dd").nth(1)).toHaveText("20 / 30");
  await first.tap();
  await expect(dialog).toContainText("Kapasite 2 → 4");
  await expect(dialog).toContainText("Tokyo 10 paket fazla");
  await expect(first).toHaveText("Hattı genişlet · 22 kredi");
  await first.tap();
  await page.locator("#play").tap();
  await expect(page.locator(".float.delivery")).toHaveText("Bekleme azalıyor", {
    timeout: 20000,
  });
  // The week ends: one payment, a look at the map, the same choice again.
  await expect(dialog).toContainText("5. hafta bitti", { timeout: 60000 });
  const credits = await page.locator("#credits").textContent();
  await dialog.getByText("Önce haritaya bak").tap();
  await expect(page.locator("#label-p3")).toContainText("yeni");
  await expect(page.locator("#play")).toBeDisabled();
  await page.locator("#cancel").tap();
  await expect(dialog).toContainText("5. hafta bitti");
  await page.reload();
  await ready(page);
  await first.tap();
  await expect(dialog).toContainText("5. hafta bitti");
  await expect(page.locator("#credits")).toHaveText(credits);
  // Each reward shows what it makes of the present number. Two fast taps take
  // one of them and touch nothing on the board.
  const [now, then] = (await first.locator("small").textContent()).split(" → ");
  expect(Number(then)).toBeGreaterThan(Number(now));
  for (const answer of await page.locator("#actions button").all())
    await expect(answer).toBeInViewport({ ratio: 1 });
  const pays = (await first.textContent()).includes("kredi"),
    box = await first.boundingBox(),
    middle = [box.x + box.width / 2, box.y + box.height / 2];
  await page.touchscreen.tap(...middle);
  await page.touchscreen.tap(...middle);
  await expect(page.locator("#goal")).toHaveText("6. hafta");
  await expect(page.locator("#credits")).toHaveText(pays ? then : credits);
  await expect(dialog).toBeHidden();
  await expect(page.locator("#cancel")).toBeHidden();
  expect(errors).toEqual([]);
});

test("a waiting city out of sight comes back with one tap late in a run", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 3);
  const lines = [
    ["p1", "c1"],
    ["p1", "c2"],
    ["p2", "c3"],
  ];
  await openWeek(page, 5, 22, lines, 290);
  const fit = page.locator("#fit"),
    first = page.locator("#label-c1");
  if ((await page.locator("#play").textContent()) === "Duraklat")
    await page.locator("#play").tap();
  await expect(first).toContainText("sn");
  await expect(fit).toHaveAccessibleName("Haritayı ortala");
  // The player looks closely at another corner.
  await page.mouse.move(160, 280);
  for (let i = 0; i < 12; i++) await page.mouse.wheel(0, -200);
  const [x, y] = await page.evaluate(() => window.__stats().spots.c1);
  await page.mouse.move(160, 280);
  await page.mouse.down();
  await page.mouse.move(x < 160 ? 40 : 280, y < 280 ? 180 : 400, { steps: 6 });
  await page.mouse.up();
  await page.screenshot({ path: "test-results/lost-far.png" });
  await expect(fit).toHaveAccessibleName("Tokyo bekliyor, haritada göster");
  await fit.tap();
  await expect(fit).toHaveAccessibleName("Haritayı ortala");
  await expect(first).toBeInViewport({ ratio: 1 });
  await page.screenshot({ path: "test-results/lost-near.png" });
  expect(errors).toEqual([]);
});
test("the hint leads to a waiting city out of sight before it is looked into", async ({
  page,
}) => {
  const errors = await openEndless(page, 3, 1),
    confirm = page.locator("#confirm"),
    city = page.locator("#label-c2");
  await page.locator("#actions button").first().tap();
  if ((await page.locator("#play").textContent()) === "Duraklat")
    await page.locator("#play").tap();
  await expect(confirm).toHaveText("İncele");
  const credits = await page.locator("#credits").textContent();
  await page.mouse.move(180, 330);
  for (let i = 0; i < 12; i++) await page.mouse.wheel(0, -200);
  const [x, y] = await page.evaluate(() => window.__stats().spots.c2);
  await page.mouse.down();
  await page.mouse.move(x < 180 ? 30 : 330, y < 330 ? 200 : 460, { steps: 6 });
  await page.mouse.up();
  await expect(confirm).toHaveText("Şehri göster");
  await confirm.tap();
  await expect(confirm).toHaveText("İncele");
  await expect(city).toBeInViewport({ ratio: 1 });
  await expect(page.locator("dialog")).toBeHidden();
  await expect(page.locator("#credits")).toHaveText(credits);
  expect(errors).toEqual([]);
});

// The end of a week, reached by a plain player: the cheapest line for every short
// city and the first gift each week.
async function openGift(page, seed, count, credits) {
  await page.evaluate(
    async ([seed, count, credits]) => {
      const { openSave } = await import("/src/save.js");
      const { applyCommand, createState, offers, tick } =
        await import("/src/game.js");
      const { feeder } = await import("/src/guide.js");
      const { makeEndless } = await import("/src/endless.js");
      let save = openSave();
      if (!save.select("endless", save.state)) throw Error("select");
      save = openSave();
      const s = createState(makeEndless(seed)),
        room = (n) =>
          s.edges.reduce((sum, e) => sum + (e.to === n.id ? e.cap : 0), 0);
      for (let week = 1; ; week++) {
        for (let i = 0; i < 4; i++) {
          const city = s.nodes.find(
              (n) => n.type === "C" && n.active && room(n) < n.demand,
            ),
            best = city && feeder(s, city.id);
          if (!best || !applyCommand(s, best.line).ok) break;
        }
        s.speed = 1;
        while (!s.choosing && !s.completed) tick(s);
        if (week === count) break;
        applyCommand(s, { type: "CHOOSE_GIFT", gift: offers(s)[0] });
      }
      if (credits !== undefined) {
        // Less money for the same week, still a sum that adds up.
        s.spent += s.credits - credits;
        s.credits = credits;
      }
      if (!save.write(s)) throw Error("write");
    },
    [seed, count, credits],
  );
  await page.reload();
  await ready(page);
  const dialog = page.locator("dialog");
  if (!(await dialog.textContent()).includes("hafta bitti"))
    await page.locator("#actions button").first().tap();
  await expect(dialog).toContainText(count + ". hafta bitti");
}
test("the map shows what a bridge brings and the new week goes on with it", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 3);
  await openGift(page, 5, 8);
  const dialog = page.locator("dialog"),
    note = page.locator("#instruction"),
    credits = page.locator("#credits"),
    answers = page.locator("#actions button");
  await expect(dialog).toContainText("Oslo 1 yerine 2 paket isteyecek.");
  await expect(dialog).toContainText("Ayrıca Dubai yeni hat bekleyecek.");
  // The city is in sight above its window, and so is every answer in it.
  await expect(page.locator("#label-c6")).toBeInViewport({ ratio: 1 });
  for (const answer of await answers.all())
    await expect(answer).toBeInViewport({ ratio: 1 });
  const before = await credits.textContent();
  await dialog.getByText("Önce haritaya bak").tap();
  await expect(note).toContainText("Merkezi denemek için");
  await page.locator("#other").tap();
  // The city that goes short already comes first, the other gets what is left.
  await expect(note).toContainText("Oslo 24 kredi.");
  await expect(page.locator("#label-c6")).toHaveText("1. Oslo 1→2");
  await expect(page.locator("#label-c3")).toHaveText("2. Dubai 2→3");
  await expect(page.locator(".sign")).toHaveText(["1", "2"]);
  await expect(page.locator("#purpose")).toContainText(
    "2. Dubai 14 yerine 34 kredi",
  );
  await expect(page.locator("#confirm")).toHaveText("Köprü hakkını al");
  // Both orders can be paid here, so neither is held out.
  await expect(page.locator("#via")).toHaveText("Önce Dubai");
  await expect(page.locator("#via")).toBeInViewport({ ratio: 1 });
  await page.screenshot({ path: "test-results/gift-both.png" });
  await page.locator("#via").tap();
  await expect(note).toContainText("Bu hak olmadan 34 kredi.");
  await expect(page.locator(".sign")).toHaveText(["1 · Köprü", "2"]);
  await expect(page.locator("#purpose")).toContainText(
    "2. Oslo 24 yerine 28 kredi",
  );
  await page.screenshot({ path: "test-results/gift-two.png" });
  // A look is free, is not saved, and the way back leads to the same two gifts.
  await expect(credits).toHaveText(before);
  await page.reload();
  await ready(page);
  if (!(await dialog.textContent()).includes("hafta bitti"))
    await answers.first().tap();
  await expect(answers.nth(1)).toContainText("köprü hakkı");
  await dialog.getByText("Önce haritaya bak").tap();
  await page.locator("#other").tap();
  await page.locator("#cancel").tap();
  await expect(dialog).toContainText("8. hafta bitti");
  await dialog.getByText("Önce haritaya bak").tap();
  // Where the first line shuts the way of the second one, a tap says so. The next
  // one leaves that cell free, and both prices are counted again.
  await page.locator("#via").tap();
  await expect(page.locator("#via")).toHaveText("Önce Oslo");
  const locked = await page.evaluate(() => window.__stats().spots["tile17,11"]);
  await page.touchscreen.tap(...locked);
  await expect(note).toContainText("1. yol burada Oslo yolunu kapatıyor.");
  await page.touchscreen.tap(...locked);
  await expect(note).toContainText("Dubai 18 kredi");
  await page.locator("#via").tap();
  await page.locator("#via").tap();
  await expect(note).toContainText("Dubai 14 kredi");
  // The gift that was looked at last is still shown. Two fast taps take it once.
  await expect(page.locator("#confirm")).toHaveText("Köprü hakkını al");
  const box = await page.locator("#confirm").boundingBox(),
    middle = [box.x + box.width / 2, box.y + box.height / 2];
  await page.touchscreen.tap(...middle);
  await page.touchscreen.tap(...middle);
  await expect(page.locator("#goal")).toHaveText("9. hafta");
  // The second tap finds the line under the finger and pays nothing either.
  await expect(credits).toHaveText(before);
  await expect(page.locator("#confirm")).toHaveText("Hat kur · 14 kredi");
  await expect(page.locator("#confirm")).toBeEnabled();
  await page.locator("#confirm").tap();
  await expect(credits).toHaveText(String(before - 14));
  // The second city keeps its number and its offer until its cubes come.
  await expect(page.locator("#step")).toHaveText("2. Oslo hattını bekliyor");
  await expect(page.locator("#label-c6")).toContainText("2. Oslo");
  await expect(page.locator("#confirm")).toHaveText("Hattı önizle");
  await page.reload();
  await ready(page);
  await expect(dialog).toContainText("9. hafta");
  await expect(credits).toHaveText(String(before - 14));
  expect(errors).toEqual([]);
});
test("the order that pays for both cities is held out before the other", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 3);
  await openGift(page, 5, 8, 45);
  const via = page.locator("#via");
  await page.locator("dialog").getByText("Önce haritaya bak").tap();
  // Oslo first leaves too little for Dubai, the other way round there is enough.
  if (!(await page.locator("#confirm").textContent()).includes("Köprü"))
    await page.locator("#other").tap();
  await expect(page.locator("#label-c6")).toContainText("1. Oslo");
  await expect(via).toHaveText("Önce Dubai · ikisine de yeter");
  await expect(via).toBeInViewport({ ratio: 1 });
  await page.screenshot({ path: "test-results/gift-order.png" });
  await via.tap();
  await expect(page.locator("#label-c3")).toContainText("1. Dubai");
  await expect(via).toHaveText("Önce Oslo");
  await expect(page.locator("#credits")).toHaveText("45");
  expect(errors).toEqual([]);
});
test("a gift that is not enough promises nothing on a phone held sideways", async ({
  page,
}) => {
  await page.setViewportSize({ width: 740, height: 360 });
  const errors = await load(page, 3);
  await openGift(page, 6, 2, 1);
  const dialog = page.locator("dialog"),
    note = page.locator("#instruction");
  await expect(page.locator("#hint")).toBeHidden();
  for (const answer of await page.locator("#actions button").all())
    await expect(answer).toBeInViewport({ ratio: 1 });
  await dialog.getByText("Önce haritaya bak").tap();
  await expect(note).toContainText("Ödülle bile 1 eksik.");
  for (const id of ["cancel", "other", "confirm"])
    await expect(page.locator("#" + id)).toBeInViewport({ ratio: 1 });
  await page.locator("#confirm").tap();
  await expect(page.locator("#credits")).toHaveText("41");
  // Nothing that cannot be paid is offered in the new week.
  await expect(page.locator("#goal")).toHaveText("3. hafta");
  await expect(page.locator("#confirm")).not.toContainText("Hat kur");
  expect(errors).toEqual([]);
});
test("level 2 draws what each line leaves for Aydın and pays for one line", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const lines = [
    ["p1", "h1"],
    ["h1", "c1"],
  ];
  const errors = await openWith(page, 1, lines, 0),
    credits = page.locator("#credits"),
    note = page.locator("#instruction"),
    ahead = page.locator(".label.ahead"),
    before = Number(await credits.textContent());
  await tap(page, "p1");
  await tap(page, "h2");
  await expect(ahead).toHaveCount(0);
  // The board carries the price, so the note does not say it again.
  const told = async () => {
    await expect(note).not.toContainText("kredi");
    await expect(ahead).toHaveText(/^Aydın · (14|26)\skredi$/);
    return ahead.textContent();
  };
  await page.locator("#other").tap();
  const second = await told();
  await page.locator("#other").tap();
  const first = await told();
  expect([first, second].map((t) => t.match(/\d+/)[0]).sort()).toEqual([
    "14",
    "26",
  ]);
  // The name stays above the hint on a small phone.
  const name = await ahead.boundingBox(),
    hint = await page.locator("#hint").boundingBox();
  expect(name.y + name.height).toBeLessThanOrEqual(hint.y);
  await tap(page, "p1");
  await expect(ahead).toHaveCount(0);
  await expect(credits).toHaveText(String(before));
  // Later offers show it at once, and only today's line is paid.
  await page.keyboard.press("Escape");
  await tap(page, "p1");
  await tap(page, "h2");
  await expect(ahead).toHaveCount(1);
  await page.locator("#confirm").tap();
  await expect(credits).toHaveText(String(before - 14));
  await expect(ahead).toHaveCount(0);
  expect(errors).toEqual([]);
});
test("level 2 lets an earlier line be drawn again for Aydın", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  // The first way of the game takes the short way of Aydın.
  const errors = await load(page, 1);
  await openStage(
    page,
    firstHalf,
    [
      ["p1", "h2"],
      ["h2", "c2"],
    ],
    2,
    false,
    true,
  );
  await page.locator("#play").tap();
  const credits = page.locator("#credits"),
    dialog = page.locator("dialog"),
    answer = (text) => dialog.getByRole("button", { name: text });
  const before = Number(await credits.textContent()),
    lines = await savedLines(page, "short-path");
  await tap(page, "c3");
  await answer("İki yolu gör").tap();
  await expect(dialog).toContainText("Yolu koru");
  await expect(dialog).toContainText("Aydın hattı 26 kredi");
  // Looking at both ways is free, and each says its whole price.
  await answer("Diğer planı gör").tap();
  await expect(dialog).toContainText("Eski yolun iadesi +10");
  await expect(dialog).toContainText("Bu plan 8 kredi daha ucuz.");
  await expect(credits).toHaveText(String(before));
  await expect(answer("Değiştir · 4 kredi")).toBeInViewport({ ratio: 1 });
  await expect(dialog).toContainText("Toplam 18 kredi");
  await expect(dialog).toBeInViewport({ ratio: 1 });
  await answer("Vazgeç").tap();
  await expect(credits).toHaveText(String(before));
  expect(await savedLines(page, "short-path")).toEqual(lines);
  await tap(page, "c3");
  await answer("İki yolu gör").tap();
  await answer("Diğer planı gör").tap();
  await answer("Değiştir · 4 kredi").tap();
  await expect(credits).toHaveText(String(before - 4));
  // Aydın waits for an answer of its own, and one undo brings the old way back.
  await expect(page.locator("#confirm")).toHaveText("Hat kur · 14 kredi");
  await page.locator("#cancel").tap();
  await page.locator("#undo").tap();
  await expect(credits).toHaveText(String(before));
  expect(await savedLines(page, "short-path")).toEqual(lines);
  expect(errors).toEqual([]);
});
test("level 2 asks for the upgrade of a full hub on its own", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 1);
  // Both hubs hand out all they can, so keeping the way needs an upgrade.
  await openStage(
    page,
    firstHalf,
    [
      ["h1", "c1", "sell"],
      ["p1", "h2", true],
      ["h1", "c2"],
      ["h2", "c1"],
    ],
    2,
    false,
    true,
  );
  await page.locator("#play").tap();
  const credits = page.locator("#credits"),
    dialog = page.locator("dialog"),
    answer = (text) => dialog.getByRole("button", { name: text }),
    before = Number(await credits.textContent());
  await tap(page, "c3");
  await answer("İki yolu gör").tap();
  await expect(dialog).toContainText("Toplam 34 kredi");
  await answer("Yükseltmeyi gör").tap();
  await expect(dialog).toContainText("Hat için ayrıca 14 kredi");
  await answer("Vazgeç").tap();
  await expect(credits).toHaveText(String(before));
  await tap(page, "c3");
  await answer("İki yolu gör").tap();
  await answer("Yükseltmeyi gör").tap();
  await answer("Yükselt · 20 kredi").tap();
  await expect(credits).toHaveText(String(before - 20));
  await expect(page.locator("#confirm")).toHaveText("Hat kur · 14 kredi");
  await page.locator("#confirm").tap();
  await expect(credits).toHaveText(String(before - 34));
  expect(errors).toEqual([]);
});
test("level 4 names the factory behind Konya and tries the other one", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 3);
  await openStage(page, tight, [], 25);
  if ((await page.locator("#play").textContent()) === "Duraklat")
    await page.locator("#play").tap();
  const dialog = page.locator("dialog"),
    credits = page.locator("#credits"),
    before = await credits.textContent(),
    lines = await savedLines(page, "tight-network");
  await tap(page, "c2");
  // Both networks are told in the same way and the short one says why.
  const supply = dialog.locator(".supply");
  await expect(supply).toBeInViewport({ ratio: 1 });
  await expect(supply).toContainText(
    /Fabrika 1 ağı\s*20 \/ 30\s*üretim sınırda/,
  );
  await expect(supply).toContainText(/Fabrika 2 ağı\s*20 \/ 20/);
  await expect(page.locator(".label.match")).toHaveText(/Fabrika 1/);
  await dialog.getByText("Başka kaynağı dene").tap();
  await expect(page.locator("#title")).toHaveText("Konya · bugün");
  await expect(dialog).toContainText("Merkez 2 → Konya");
  await expect(dialog).toContainText("Fabrika 2 üretir 3 · yollar 2");
  // One city wins what the other loses, so nothing is praised here.
  await expect(dialog.locator(".offer")).toHaveClass(/flat/);
  await expect(page.locator("#actions .primary")).toHaveText("Büyüdüğünde");
  // The name of the city that pays says so, and the factory itself is better.
  await expect(page.locator("#label-c3")).toHaveText("Niğde · 10/20");
  await expect(page.locator("#label-c1")).toHaveText("Ankara · 20/20");
  await tap(page, "p2");
  await expect(dialog).toContainText("Fabrika 2 → Konya");
  await expect(page.locator("#label-c3")).toHaveText("Niğde · 20/20");
  await dialog.getByText("Büyüdüğünde").tap();
  await expect(page.locator("#title")).toHaveText("Konya · büyüdüğünde");
  await expect(dialog).toContainText("Fabrika 2 üretir 5");
  await dialog.getByText("Bugünü gör").tap();
  await expect(page.locator("#title")).toHaveText("Konya · bugün");
  await close(page);
  await expect(dialog).toBeHidden();
  await expect(credits).toHaveText(before);
  expect(await savedLines(page, "tight-network")).toEqual(lines);
  // A factory shows the cities it feeds, a free cell ends that.
  await tap(page, "p1");
  await expect(page.locator(".label.match")).toHaveText([/Ankara/, /Konya/]);
  await close(page);
  await tap(page, "p2");
  await expect(page.locator(".label.match")).toHaveText(/Niğde/);
  await page.touchscreen.tap(
    ...(await page.evaluate(() => window.__stats().spots["tile8,12"])),
  );
  await expect(page.locator(".label.match")).toHaveCount(0);
  expect(errors).toEqual([]);
});
test("level 4 tells a line that brings nothing and looks at one source", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await openWith(
      page,
      3,
      [
        ["p1", "h1"],
        ["h1", "c1"],
        ["p2", "h1"],
        ["h1", "c2"],
      ],
      30,
    ),
    dialog = page.locator("dialog"),
    supply = dialog.locator(".supply"),
    marked = page.locator(".label.match"),
    before = await page.locator("#credits").textContent();
  await pauseFlow(page);
  await tap(page, "c1");
  await expect(supply).toContainText("hattı bağlı ama paket gelmiyor");
  await expect(marked).toHaveCount(1);
  // The board answers under the open card, a second tap shows both again.
  const all = await marked.textContent();
  await tap(page, "p2");
  await expect(supply).toContainText(/Fabrika 2 .*paket yolla/);
  await expect(marked).toHaveText(/Fabrika 2/);
  await tap(page, "p2");
  await expect(marked).toHaveText(all);
  await close(page);
  await expect(marked).toHaveCount(0);
  // Another card starts without the last choice.
  await tap(page, "c2");
  await expect(marked).toHaveText(all);
  await expect(page.locator("#credits")).toHaveText(before);
  expect(errors).toEqual([]);
});
test("level 3 shows once that Adana wants more", async ({ page }) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 2),
    grown = page.locator(".float.grown"),
    lines = [
      ["p1", "h1"],
      ["h1", "c1"],
    ];
  await openStage(page, lines, [], 0, true);
  await expect(grown).toHaveText("1 → 2 paket/tur", { timeout: 15000 });
  await expect(page.locator("#stage")).toHaveText("Aşama 2/3");
  await expect(grown).toHaveCount(0);
  // Loading the same stage builds nothing again.
  await page.reload();
  await ready(page);
  await page.locator("#actions button").first().tap();
  await expect(page.locator("#play")).toHaveText("Duraklat");
  await page.waitForTimeout(1200);
  await expect(grown).toHaveCount(0);
  // The full hub is one tap away from the city that waits.
  await page.locator("#play").tap();
  await tap(page, "h1");
  await tap(page, "c2");
  await page.locator("#confirm").tap();
  await page.locator("#play").tap();
  await expect(page.locator("#label-h1")).toContainText("2/3", {
    timeout: 15000,
  });
  await page.locator("#play").tap();
  await tap(page, "c1");
  await expect(page.locator("#actions")).toContainText("Yükselt · 20 kredi");
  expect(errors).toEqual([]);
});
test("level 5 marks who gains and who pays for a second line", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 4),
    lines = [
      ["p1", "h1"],
      ["h1", "c1"],
      ["p2", "c3"],
    ];
  await openStage(page, lines, [["p1", "c2"]], 40, false, true);
  if ((await page.locator("#play").textContent()) === "Duraklat")
    await page.locator("#play").tap();
  const credits = page.locator("#credits"),
    before = await credits.textContent(),
    saved = await savedLines(page, "far-point"),
    gain = page.locator(".label.gain"),
    lose = page.locator(".label.lose");
  await tap(page, "h1");
  await tap(page, "c2");
  await expect(gain).toHaveText(/^Bitlis ▲\+\d+$/);
  await expect(lose).toHaveText(/^Van ▼−\d+$/);
  await page.keyboard.press("Escape");
  await tap(page, "h1");
  await expect(gain.or(lose)).toHaveCount(0);
  await expect(credits).toHaveText(before);
  expect(await savedLines(page, "far-point")).toEqual(saved);
  // The factory has cubes to spare, so nobody loses and nobody is marked.
  await page.reload();
  await ready(page);
  await page.locator("#actions button").first().tap();
  if ((await page.locator("#play").textContent()) === "Duraklat")
    await page.locator("#play").tap();
  await tap(page, "p2");
  await tap(page, "c2");
  await expect(gain).toHaveText(/^Bitlis/);
  await expect(lose).toHaveCount(0);
  await page.locator("#confirm").tap();
  await expect(gain).toHaveCount(0);
  await page.locator("#play").tap();
  await expect(page.locator(".float.delivery")).toHaveText(
    "İkinci hattan paket geldi",
    { timeout: 15000 },
  );
  expect(errors).toEqual([]);
});
test("level 5 moves a standing line aside once and takes it back once", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await openWith(
      page,
      4,
      [
        ["p1", "h1"],
        ["h1", "c1"],
        ["p2", "c3"],
      ],
      0,
    ),
    dialog = page.locator("dialog"),
    credits = page.locator("#credits"),
    before = Number(await credits.textContent()),
    lines = await savedLines(page, "far-point"),
    look = async (id) => {
      await page.touchscreen.tap(
        ...(await page.evaluate((id) => window.__stats().spots[id], id)),
      );
      await dialog.getByText("Yolu değiştir").tap();
    };
  await look("tile6,10");
  await expect(dialog).toContainText(
    "3. aşamada Bitlis için ikinci hat 40 → 28",
  );
  await expect(dialog).toContainText("Bugünkü fark −7");
  await expect(dialog).toContainText(
    "Onu da kurarsan toplam 5 kredi daha ucuz",
  );
  await expect(dialog).toContainText(before + " → " + (before - 7));
  const change = dialog.getByText("Yolu değiştir · −7 kredi");
  for (const answer of await dialog.locator("#actions button").all())
    await expect(answer).toBeInViewport({ ratio: 1 });
  await page.screenshot({ path: "test-results/detour.png" });
  // A bare cell of the board leads the standing line through it, a closed one
  // keeps the way that is shown. The board is taken back in one step.
  const by = async (id) => {
    let was, now;
    do {
      was = now;
      await page.waitForTimeout(100);
      now = await page.evaluate((id) => window.__stats().spots[id], id);
    } while (String(was) !== String(now));
    await page.touchscreen.tap(...now);
  };
  await by("tile5,12");
  await expect(dialog).toContainText("Bugünkü fark −11");
  await expect(dialog).toContainText("40 → 32 kredi");
  await by("tile8,8");
  await expect(dialog).toContainText("Bu kareden geçilemiyor");
  await dialog.getByText("Yolu değiştir · −11 kredi").tap();
  await expect(credits).toHaveText(String(before - 11));
  expect((await savedLines(page, "far-point"))[2][2]).toContain("5,12");
  await page.locator("#undo").tap();
  await expect(credits).toHaveText(String(before));
  await look("tile6,10");
  // Looking and leaving is free.
  await dialog.getByText("Vazgeç").tap();
  await expect(credits).toHaveText(String(before));
  expect(await savedLines(page, "far-point")).toEqual(lines);
  await look("tile6,10");
  await change.tap();
  await expect(dialog).toBeHidden();
  await expect(credits).toHaveText(String(before - 7));
  const moved = await savedLines(page, "far-point");
  expect(moved.map((l) => l.slice(0, 2))).toEqual(
    lines.map((l) => l.slice(0, 2)),
  );
  expect(moved[2][2]).toContain("6,11");
  // Bitlis is closed, so only its stage is told and nothing can be built.
  await expect(page.locator("#step")).toHaveText("Bitlis · ikinci hat");
  await expect(page.locator("#instruction")).toContainText(
    "2. aşamada açılınca",
  );
  await expect(page.locator("#confirm")).toBeHidden();
  await page.screenshot({ path: "test-results/detour-done.png" });
  await page.locator("#undo").tap();
  await expect(credits).toHaveText(String(before));
  expect(await savedLines(page, "far-point")).toEqual(lines);
  expect(errors).toEqual([]);
});
test("level 5 lets a finger choose the way through the narrow shore", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await openWith(
      page,
      4,
      [
        ["p1", "h1"],
        ["h1", "c1"],
      ],
      0,
    ),
    dialog = page.locator("dialog"),
    credits = page.locator("#credits"),
    step = page.locator("#step"),
    bitlis = page.locator("#label-c2"),
    before = Number(await credits.textContent()),
    spot = (id) => page.evaluate((id) => window.__stats().spots[id], id),
    // The board glides up when a card opens. Aim once it stands still.
    still = async (id) => {
      let was, now;
      do {
        was = now;
        await page.waitForTimeout(100);
        now = await spot(id);
      } while (String(was) !== String(now));
      return now;
    },
    touch = async (id) => page.touchscreen.tap(...(await still(id)));
  await tap(page, "p2");
  await tap(page, "c3");
  await expect(step).toContainText("Yol 1/2");
  await expect(bitlis).toHaveText(/^Bitlis · 40\skredi$/);
  // The other pass carries both prices, and a tap on them takes it.
  const other = page.locator(".sign");
  await expect(other).toHaveText("Diğer 26 + 28");
  // Once the board stands still, or the sign would be read on its way.
  let mark, seen;
  do {
    seen = mark;
    await page.waitForTimeout(100);
    mark = await other.boundingBox();
  } while (mark.x !== seen?.x || mark.y !== seen.y);
  await page.touchscreen.tap(mark.x + mark.width / 2, mark.y + mark.height / 2);
  await expect(step).toContainText("Yol 2/2");
  await expect(other).toHaveText("Diğer 26 + 40");
  await expect(bitlis).toHaveText(/^Bitlis · 28\skredi$/);
  await expect(credits).toHaveText(String(before));
  await page.screenshot({ path: "test-results/shore-sign.png" });
  await page.locator("#other").tap();
  await expect(step).toContainText("Yol 1/2");
  await touch("tile8,11");
  await expect(step).toContainText("Yol 2/2");
  await expect(bitlis).toHaveText(/^Bitlis · 28\skredi$/);
  // The way that is shown already and the button of the panel stay as they are.
  await touch("tile8,11");
  await expect(step).toContainText("Yol 2/2");
  await page.locator("#other").tap();
  await expect(step).toContainText("Yol 1/2");
  // Moving the map over the other way chooses nothing and pays nothing.
  const [x, y] = await spot("tile8,11");
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 40, y - 30, { steps: 5 });
  await page.mouse.up();
  await expect(credits).toHaveText(String(before));
  expect(await savedLines(page, "far-point")).toHaveLength(2);
  await tap(page, "p2");
  await tap(page, "c3");
  await expect(step).toContainText("Yol 1/2");
  await page.locator("#confirm").tap();
  await expect(credits).toHaveText(String(before - 26));
  // The same touch on a standing line does what its button does.
  await touch("tile6,10");
  await expect(dialog).toContainText("Fabrika 2 → Muş");
  // The next card does not drop the board behind itself, not even for a moment.
  const [, high] = await still("tile8,10");
  await page.evaluate(() => {
    window.__low = 0;
    const watch = () => {
      window.__low = Math.max(
        window.__low,
        window.__stats().spots["tile8,10"][1],
      );
      requestAnimationFrame(watch);
    };
    watch();
  });
  await touch("tile8,11");
  await expect(dialog).toContainText("Bugünkü fark");
  await still("tile8,10");
  expect(await page.evaluate(() => window.__low)).toBeLessThan(high + 12);
  await expect(dialog).toContainText("40 → 28");
  await touch("tile8,10");
  await expect(dialog.getByText("Yolu değiştir")).toBeVisible();
  await expect(dialog).not.toContainText("Bugünkü fark");
  await touch("tile8,11");
  await dialog.getByText("Vazgeç").tap();
  await expect(credits).toHaveText(String(before - 26));
  expect((await savedLines(page, "far-point"))[2][2]).toContain("8,10");
  // One light with the first cube on the shore.
  await page.locator("#play").tap();
  await page.waitForFunction(
    () => window.__stats().lastEffect === "glow",
    null,
    {
      polling: "raf",
    },
  );
  expect(errors).toEqual([]);
});
test("level 5 offers the measured second line once and never builds it", async ({
  page,
}) => {
  test.setTimeout(90000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await openWith(
      page,
      4,
      [
        ["p1", "h1"],
        ["h1", "c1"],
        ["p2", "c3"],
      ],
      1,
    ),
    dialog = page.locator("dialog"),
    credits = page.locator("#credits"),
    step = page.locator("#step"),
    confirm = page.locator("#confirm");
  await tap(page, "h1");
  await tap(page, "c2");
  await confirm.tap();
  await expect(step).not.toContainText("Bitlis");
  const before = Number(await credits.textContent()),
    lines = await savedLines(page, "far-point"),
    change = async () => {
      await page.touchscreen.tap(
        ...(await page.evaluate(() => window.__stats().spots["tile6,10"])),
      );
      await dialog.getByText("Yolu değiştir").tap();
      await dialog.getByText("Yolu değiştir · −7 kredi").tap();
      await expect(step).toHaveText("Bitlis · ikinci hat");
      await expect(confirm).toHaveText("Hattı önizle");
    };
  await change();
  await page.screenshot({ path: "test-results/later-line.png" });
  // One undo takes the change and its offer back.
  await page.locator("#undo").tap();
  await expect(credits).toHaveText(String(before));
  await expect(step).not.toContainText("ikinci hat");
  expect(await savedLines(page, "far-point")).toEqual(lines);
  await change();
  await confirm.tap();
  await expect(step).toHaveText("Fabrika 2 → Bitlis");
  await expect(confirm).toHaveText("Hat kur · 28 kredi");
  await expect(credits).toHaveText(String(before - 7));
  // Leaving the preview answers the offer. The change itself stays.
  await page.locator("#build").tap();
  await expect(step).not.toContainText("ikinci hat");
  await expect(credits).toHaveText(String(before - 7));
  expect(await savedLines(page, "far-point")).toHaveLength(lines.length);
  await page.reload();
  await ready(page);
  await expect(credits).toHaveText(String(before - 7));
  await expect(page.locator("#purpose")).toContainText("Harcanan");
  expect(errors).toEqual([]);
});
test("level 8 moves an empty hub without spending the last right", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 7);
  await page.locator("#actions .primary").tap();
  const step = page.locator("#step"),
    confirm = page.locator("#confirm"),
    dialog = page.locator("dialog"),
    cell = async (id) =>
      page.touchscreen.tap(
        ...(await page.evaluate((id) => window.__stats().spots[id], id)),
      ),
    hubs = () =>
      page.evaluate(() => {
        dispatchEvent(new Event("pagehide"));
        return JSON.parse(
          localStorage.getItem("griduza.intro"),
        ).levels.master.state.nodes.flatMap((n) =>
          n.built ? [n.id + " " + n.x + "," + n.y] : [],
        );
      });
  // The first tap picks the hub for a line, the second one opens it.
  const start = async () => {
    await cell("b1");
    await cell("b1");
    await dialog.getByText("Taşı", { exact: true }).tap();
  };
  // The first one is measured to a city that is still closed.
  await cell("tile13,9");
  await page.locator("#other").tap();
  await tap(page, "c6");
  await page.locator("#other").tap();
  await tap(page, "p2");
  await expect(step).toHaveText(/^İki hat/);
  await confirm.tap();
  await expect(step).toHaveText("Fabrika 2 → Merkez");
  await cell("tile10,2");
  await confirm.tap();
  await expect(page.locator("#label-b2")).toHaveCount(1);
  // A hub that can be moved says so once it is picked.
  await cell("b1");
  await expect(page.locator("#instruction")).toContainText(
    "Taşımak için merkeze tekrar dokun",
  );
  await cell("b1");
  await dialog.getByText("Taşı", { exact: true }).tap();
  await expect(step).toHaveText("Merkez 1 nereye taşınsın?");
  await expect(page.locator("#cancel")).toBeInViewport({ ratio: 1 });
  await cell("b1");
  await expect(page.locator("#instruction")).toContainText("zaten burada");
  await cell("tile9,6");
  await expect(page.locator("#instruction")).toContainText("bir engel var");
  await cell("tile9,9");
  await expect(confirm).toHaveText("Taşı · Ücretsiz");
  for (const id of ["#cancel", "#confirm"])
    await expect(page.locator(id)).toBeInViewport({ ratio: 1 });
  await page.screenshot({ path: "test-results/move-hub.png" });
  await page.locator("#cancel").tap();
  // Still at its old place, so the line measured from there is offered again.
  await expect(step).toHaveText("Fabrika 2 → Merkez 1");
  await start();
  await cell("tile9,9");
  await confirm.tap();
  await expect(confirm).toBeHidden();
  await expect(page.locator("#credits")).toHaveText("120");
  await expect(step).not.toContainText("→");
  await page.locator("#undo").tap();
  await start();
  await cell("tile9,9");
  await confirm.tap();
  await page.screenshot({ path: "test-results/moved-hub.png" });
  await page.waitForTimeout(300);
  await page.reload();
  await ready(page);
  expect(await hubs()).toEqual(["b1 9,9", "b2 10,2"]);
  expect(errors).toEqual([]);
});
test("the upper floors of a tower belong to its city, the cell behind to a hub", async ({
  page,
}) => {
  const errors = await load(page, 7);
  await page.locator("#actions .primary").tap();
  // Straight above the foot of Paris, where the board has a free cell.
  const above = await page.evaluate(() => {
    const { spots } = window.__stats(),
      [a, b] = [spots["tile0,0"], spots["tile1,0"]],
      dx = Math.abs(b[0] - a[0]),
      dy = Math.abs(b[1] - a[1]);
    return [spots.c1[0], spots.c1[1] - Math.sqrt(2 * (dx * dx - dy * dy))];
  });
  await page.touchscreen.tap(...above);
  await expect(page.locator("dialog h2")).toHaveText("Paris");
  expect(errors).toEqual([]);
});

test("the pen stops at the lake of level 5 and names the way on", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await openWith(
      page,
      4,
      [
        ["p1", "h1"],
        ["h1", "c1"],
      ],
      2,
    ),
    words = page.locator("#instruction"),
    before = await page.locator("#credits").textContent(),
    at = (id) => page.evaluate((id) => window.__stats().spots[id], id);
  await page.mouse.move(...(await at("p2")));
  await page.mouse.down();
  await page.mouse.move(...(await at("tile5,10")), { steps: 6 });
  await page.mouse.move(...(await at("tile5,8")), { steps: 4 });
  await expect(words).toHaveText("12 kredi · Hedefte bırak.");
  await page.mouse.move(...(await at("tile8,8")), { steps: 6 });
  await expect(words).toHaveText("Bu kare kapalı. İşaretli karelerden sürdür.");
  await page.mouse.move(...(await at("tile6,9")), { steps: 4 });
  await expect(words).toContainText("Hedefte bırak.");
  await page.mouse.up();
  await expect(page.locator("#credits")).toHaveText(before);
  expect(errors).toEqual([]);
});
test("level 5 draws the line through the cell the player picks", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await openWith(
      page,
      4,
      [
        ["p1", "h1"],
        ["h1", "c1"],
      ],
      0,
    ),
    credits = page.locator("#credits"),
    step = page.locator("#step"),
    words = page.locator("#instruction"),
    confirm = page.locator("#confirm"),
    via = page.locator("#via"),
    before = Number(await credits.textContent()),
    lines = await savedLines(page, "far-point"),
    touch = async (id) =>
      page.touchscreen.tap(
        ...(await page.evaluate((id) => window.__stats().spots[id], id)),
      );
  await expect(via).toBeHidden();
  await tap(page, "p2");
  await tap(page, "c3");
  await expect(confirm).toHaveText("Hat kur · 26 kredi");
  await expect(via).toBeInViewport({ ratio: 1 });
  await via.tap();
  await expect(words).toContainText("Boş kareye dokunursan");
  // A cell of the shown line is left free. A second tap takes that wish back.
  await touch("tile2,10");
  await expect(words).toContainText("İşaretli kare boş kaldı.");
  await expect(words).toContainText("Bitlis için ikinci hat 40 → 28 kredi");
  await expect(confirm).toHaveText("Hat kur · 26 kredi");
  await page.screenshot({ path: "test-results/free-cell.png" });
  await touch("tile2,10");
  await expect(words).toContainText("Boş kareye dokunursan");
  await touch("tile5,12");
  await expect(confirm).toHaveText("Hat kur · 30 kredi");
  await expect(words).toContainText("Bitlis için ikinci hat 40 → 32 kredi");
  await expect(words).toContainText("İki hat birlikte 66 → 62");
  // Opening the network plan must not turn a custom route into an ordinary offer.
  await page.locator("#plan").tap();
  await page.getByText("Hatta dön", { exact: true }).tap();
  await expect(via).toHaveText("Otomatik yol");
  await expect(words).toContainText("İki hat birlikte 66 → 62");
  await expect(confirm).toHaveText("Hat kur · 30 kredi");
  await expect(credits).toHaveText(String(before));
  // Another cell takes the place of the first one, a closed one changes nothing.
  await touch("tile5,14");
  await expect(confirm).toHaveText("Hat kur · 38 kredi");
  // The pin can be held and led on. Let go over the lake it goes back, unpaid.
  const lead = async (from, to) => {
    const [a, b] = await page.evaluate(
      (ids) => ids.map((id) => window.__stats().spots[id]),
      [from, to],
    );
    await page.mouse.move(...a);
    await page.mouse.down();
    await page.mouse.move(...b, { steps: 4 });
    await page.mouse.up();
  };
  await lead("tile5,14", "tile5,12");
  await expect(confirm).toHaveText("Hat kur · 30 kredi");
  await lead("tile5,12", "tile8,7");
  await expect(words).toContainText("Bu kare kapalı");
  await expect(confirm).toHaveText("Hat kur · 30 kredi");
  // The board itself moves under the same finger and keeps the offer.
  await lead("tile2,5", "tile4,5");
  await expect(confirm).toHaveText("Hat kur · 30 kredi");
  await lead("tile4,5", "tile2,5");
  await lead("tile5,12", "tile5,14");
  await expect(confirm).toHaveText("Hat kur · 38 kredi");
  await expect(credits).toHaveText(String(before));
  await touch("tile8,8");
  await expect(words).toContainText("Bu kare kapalı");
  await expect(confirm).toHaveText("Hat kur · 38 kredi");
  await via.tap();
  await expect(step).toContainText("Yol 1/2");
  await expect(confirm).toHaveText("Hat kur · 26 kredi");
  await page.locator("#cancel").tap();
  await expect(via).toBeHidden();
  await expect(credits).toHaveText(String(before));
  // The path that was shown is the one that is paid, saved and taken back.
  await tap(page, "p2");
  await tap(page, "c3");
  await via.tap();
  // The cell that was free can carry the line again once another one is picked.
  await touch("tile2,10");
  await touch("tile5,12");
  await confirm.tap();
  await expect(credits).toHaveText(String(before - 30));
  await expect(via).toBeHidden();
  expect((await savedLines(page, "far-point"))[2][2]).toContain("5,12");
  if ((await page.locator("#play").textContent()) === "Duraklat")
    await page.locator("#play").tap();
  await page.locator("#undo").tap();
  await expect(credits).toHaveText(String(before));
  expect(await savedLines(page, "far-point")).toEqual(lines);
  expect(errors).toEqual([]);
});
test("level 7 leads a new line through a picked cell and keeps the given one", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await openWith(page, 6, [["p2", "h2"]], 0),
    credits = page.locator("#credits"),
    words = page.locator("#instruction"),
    confirm = page.locator("#confirm"),
    before = Number(await credits.textContent()),
    lines = await savedLines(page, "rewire"),
    touch = async (id) =>
      page.touchscreen.tap(
        ...(await page.evaluate((id) => window.__stats().spots[id], id)),
      );
  await tap(page, "h2");
  await tap(page, "c3");
  await expect(confirm).toHaveText("Hat kur · 36 kredi");
  await page.locator("#via").tap();
  await touch("tile8,11");
  await expect(confirm).toHaveText("Hat kur · 40 kredi");
  // A cell of the given line neither changes that line nor the shown one.
  // The name of the city pays for nothing while a cell is being picked.
  await tap(page, "c3");
  await expect(credits).toHaveText(String(before));
  await touch("tile11,6");
  await expect(words).toContainText("başka bir hat var");
  await expect(confirm).toHaveText("Hat kur · 40 kredi");
  await expect(page.locator("dialog")).toBeHidden();
  await confirm.tap();
  await expect(credits).toHaveText(String(before - 40));
  const now = await savedLines(page, "rewire");
  expect(now.slice(0, -1)).toEqual(lines);
  expect(now.at(-1)[2]).toContain("8,11");
  expect(errors).toEqual([]);
});
test("endless mode keeps the right to a bridge or spends it once", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 3);
  // The sixth week of a real map, with three lines and one right to cross.
  await page.evaluate(async () => {
    const { openSave } = await import("/src/save.js");
    const { applyCommand, createState, route, tick } =
      await import("/src/game.js");
    const { makeEndless } = await import("/src/endless.js");
    let save = openSave();
    if (!save.select("endless", save.state)) throw Error("select");
    save = openSave();
    const s = createState(makeEndless(7)),
      { rate, demand } = s.level.stages[5];
    s.stage = 5;
    s.credits += 60;
    s.earned += 60;
    for (const n of s.nodes) {
      n.rate = rate[n.id] ?? 0;
      n.demand = demand[n.id] ?? 0;
      n.active = n.rate + n.demand > 0;
    }
    for (const [from, to] of [
      ["p3", "c1"],
      ["p1", "c2"],
      ["p2", "c3"],
    ])
      applyCommand(s, {
        type: "BUILD_EDGE",
        from,
        to,
        path: route(s, from, to),
      });
    s.speed = 1;
    tick(s);
    s.speed = 0;
    if (!save.write(s)) throw Error("write");
  });
  await page.reload();
  await ready(page);
  await page.locator("#actions button").first().tap();
  if ((await page.locator("#play").textContent()) === "Duraklat")
    await page.locator("#play").tap();
  const credits = page.locator("#credits"),
    words = page.locator("#instruction"),
    confirm = page.locator("#confirm"),
    other = page.locator("#other"),
    rights = page.locator("#purpose"),
    before = Number(await credits.textContent()),
    spots = (ids) =>
      page.evaluate((ids) => ids.map((id) => window.__stats().spots[id]), ids);
  const [from, to] = await spots(["p1", "c1"]);
  // The choice of a bridge leads to a line. It costs nothing by itself.
  await page.locator("#build").tap();
  await expect(page.locator("#kit button")).toHaveCount(3);
  await page.screenshot({ path: "test-results/build-panel.png" });
  await page.locator("#kit-bridge").tap();
  await expect(page.locator("#step")).toHaveText("Köprülü hat");
  await expect(rights).toContainText("Köprü hakkın 1");
  await page.touchscreen.tap(...from);
  await page.touchscreen.tap(...to);
  await expect(confirm).toHaveText("Hat kur · 24 kredi");
  await expect(words).toContainText("köprü hakkın 0 kalır.");
  await expect(other).toHaveText("Hakkı sakla");
  // The sign names the line that stays below.
  const sign = await page.locator(".sign").textContent(),
    below = sign.match(/altta (\S+) · 0 kalır/)[1];
  const upper = await page.evaluate(async () => {
    dispatchEvent(new Event("pagehide"));
    const { openSave } = await import("/src/save.js");
    const { route } = await import("/src/game.js");
    return String(route(openSave().state, "p1", "c1")[4]);
  });
  await other.tap();
  await expect(confirm).toHaveText("Hat kur · 60 kredi");
  await expect(words).toContainText("köprü hakkın 1 kalır.");
  await expect(other).toHaveText("Köprülü yol");
  await expect(credits).toHaveText(String(before));
  await other.tap();
  await confirm.tap();
  await expect(credits).toHaveText(String(before - 24));
  await expect(rights).toContainText("Köprü hakkın 0");
  // A tap on the upper line leads to the one below the bridge, and back.
  const dialog = page.locator("dialog");
  await page.touchscreen.tap(...(await spots(["tile" + upper]))[0]);
  await expect(dialog).toContainText("Fabrika 1 → Tokyo");
  await dialog.getByText("Alttaki hat").tap();
  await expect(dialog).toContainText("→ " + below);
  await expect(dialog.getByText("Üstteki hat")).toBeVisible();
  await page.screenshot({ path: "test-results/bridge-lines.png" });
  await dialog.getByText("Kapat").tap();
  // A line drawn over another one now ends as the way round, still unpaid.
  const finger = await spots(["p3", "tile1,14", "tile12,14", "c2"]);
  await page.mouse.move(...finger[0]);
  await page.mouse.down();
  for (const [x, y] of finger.slice(1))
    await page.mouse.move(x, y, { steps: 8 });
  await page.mouse.up();
  await expect(words).toHaveText("Köprü hakkın yetmiyor. Bu yol köprüsüz.");
  await expect(confirm).toHaveText("Hat kur · 44 kredi");
  await expect(credits).toHaveText(String(before - 24));
  const lines = await savedLines(page, "endless");
  await page.reload();
  await ready(page);
  expect(await savedLines(page, "endless")).toEqual(lines);
  expect(lines).toHaveLength(4);
  expect(errors).toEqual([]);
});
// Week 8 of a plain run. Seul hangs on a hub that could feed Tokyo as well, and does
// so with `both`.
async function openBusy(page, both) {
  await page.evaluate(async (both) => {
    const { openSave } = await import("/src/save.js");
    const { applyCommand, createState, offers, route, tick } =
      await import("/src/game.js");
    const { feeder } = await import("/src/guide.js");
    const { makeEndless } = await import("/src/endless.js");
    let save = openSave();
    if (!save.select("endless", save.state)) throw Error("select");
    save = openSave();
    const s = createState(makeEndless(77)),
      send = (c) => {
        if (!applyCommand(s, c).ok) throw Error(JSON.stringify(c));
      },
      lay = (from, to) =>
        send({ type: "BUILD_EDGE", from, to, path: route(s, from, to) }),
      room = (n) =>
        s.edges.reduce((sum, e) => sum + (e.to === n.id ? e.cap : 0), 0);
    for (let week = 1; week < 8; week++) {
      for (let i = 0; i < 6; i++) {
        const city = s.nodes.find(
            (n) => n.type === "C" && n.active && room(n) < n.demand,
          ),
          best = city && feeder(s, city.id);
        if (best && applyCommand(s, best.line).ok) continue;
        const e = city && s.edges.find((e) => e.to === city.id && !e.wide);
        if (!e || !applyCommand(s, { type: "WIDEN_LINE", id: e.id }).ok) break;
      }
      s.speed = 1;
      while (!s.choosing) tick(s);
      send({ type: "CHOOSE_GIFT", gift: offers(s)[0] });
    }
    const old = s.edges.find((e) => e.to === "c2");
    send({ type: "DELETE_EDGE", id: old.id });
    send({ type: "PLACE_HUB", x: 8, y: 5 });
    lay(old.from, "b1");
    lay("b1", "c2");
    if (both) {
      send({
        type: "DELETE_EDGE",
        id: s.edges.find((e) => e.to === "c1").id,
      });
      lay("b1", "c1");
    }
    s.speed = 1;
    for (let i = 0; i < 60; i++) tick(s);
    s.speed = 0;
    if (!save.write(s)) throw Error("write");
  }, both);
  await page.reload();
  await ready(page);
  await page.locator("#actions button").first().tap();
  await page.locator("#play").tap();
}
test("a busy city gets a second line from the source the player picks", async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 7);
  await openBusy(page, false);
  const dialog = page.locator("dialog"),
    credits = page.locator("#credits"),
    answers = page.locator("#actions button"),
    answer = (text) => answers.filter({ hasText: text });
  await tap(page, "c1");
  await expect(dialog).toContainText("3 istiyor · 2 geliyor");
  await answer("İkinci hattı dene").tap();
  await expect(dialog).toContainText("Tokyo · 2. hat");
  await expect(page.locator("#label-c1")).toContainText("+10");
  const price = await answer("Kur").textContent();
  // The hub has the same cubes for two cities, and that is seen before paying.
  await tap(page, "b1");
  await expect(dialog).toContainText("Seul 10 paket az alır.");
  await expect(page.locator("#label-c2")).toContainText("−10");
  await page.screenshot({ path: "test-results/second-line.png" });
  for (const button of await answers.all())
    await expect(button).toBeInViewport({ ratio: 1 });
  // The wider line is one tap away and starts from the same credits.
  await answer("Genişletme").tap();
  await expect(dialog).toContainText("Hattı genişlet · 24 kredi");
  await answer("İkinci hattı dene").tap();
  await expect(answer("Kur")).toHaveText(price);
  await expect(credits).toHaveText("311");
  expect(await savedLines(page, "endless")).toHaveLength(6);
  // One line is paid once and taken back whole.
  await answer("Kur").tap();
  await expect(credits).toHaveText(String(311 - parseInt(price.slice(6))));
  expect(await savedLines(page, "endless")).toHaveLength(7);
  await page.locator("#undo").tap();
  await expect(credits).toHaveText("311");
  // With no line at all both are planned, one is built and the other is dropped.
  await page.getByText("Sil", { exact: true }).tap();
  await page.touchscreen.tap(
    ...(await page.evaluate(() => window.__stats().spots["tile13,8"])),
  );
  await answer("Sil · İade").tap();
  await expect(credits).toHaveText("329");
  const before = Number(await credits.textContent());
  await tap(page, "c1");
  await answer("İki hattı dene").tap();
  const offer = await dialog.locator(".offer").innerText(),
    [one, two, sum] = [
      ...offer.replaceAll("\n", " ").matchAll(/(\d+) kredi/g),
    ].map(([, n]) => Number(n));
  expect(one + two).toBe(sum);
  expect(offer).toContain(before + " → " + (before - sum));
  await page.screenshot({ path: "test-results/both-lines.png" });
  await answer("İlkini kur").tap();
  await expect(credits).toHaveText(String(before - one));
  // The second one waits for its own answer and leaves nothing behind.
  await expect(dialog).toContainText("Tokyo · 2. hat");
  await answer("Vazgeç").tap();
  await page.reload();
  await ready(page);
  await expect(credits).toHaveText(String(before - one));
  expect(await savedLines(page, "endless")).toHaveLength(6);
  expect(errors).toEqual([]);
});
test("a city that goes short keeps its own lines in sight until the board is tapped", async ({
  page,
}) => {
  const errors = await load(page, 3);
  await page.locator("#actions .primary").tap();
  for (const line of ["p1 h1", "h1 c1", "h1 c2", "p1 c3"]) {
    for (const id of line.split(" ")) await tap(page, id);
    await page.locator("#confirm").tap();
  }
  const traced = () => page.evaluate(() => window.__stats().traced),
    dialog = page.locator("dialog");
  await page.locator("#play").tap();
  await expect(page.locator("#label-p1")).toHaveClass(/alert/);
  const credits = await page.locator("#credits").textContent();
  await tap(page, "c1");
  // Factory, hub and city: two of the four lines, and what is missing comes first.
  await expect(dialog.locator(".headline")).toContainText(/paket eksik/);
  expect(await traced()).toBe(2);
  await dialog.getByText("Kapat").tap();
  await expect(dialog).toBeHidden();
  await expect.poll(traced).toBe(2);
  // Looking costs nothing. Undoing, building or an empty cell ends it.
  await expect(page.locator("#credits")).toHaveText(credits);
  const box = await page.locator("main").boundingBox();
  await page.touchscreen.tap(box.x + 24, box.y + 90);
  await expect.poll(traced).toBe(0);
  expect(errors).toEqual([]);
});
test("a full hub leads along its lines to another source for one city", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 7);
  await openBusy(page, true);
  const dialog = page.locator("dialog"),
    answer = (text) =>
      page.locator("#actions button").filter({ hasText: text });
  await tap(page, "c1");
  await expect(dialog).toContainText("3 istiyor · 1 geliyor");
  // From the gate to the factory, one line at a time, and back to the same city.
  await dialog.locator(".diagnosis").tap();
  await expect(dialog).toContainText("Tokyo · 1/2");
  await expect(dialog).toContainText("2 / 2 paket dağıtıyor, çıkışı dolu.");
  await expect(page.locator("#label-b1")).toBeInViewport({ ratio: 1 });
  await answer("Kaynağa doğru").tap();
  await expect(dialog).toContainText("Fabrika 1 tur başına 4 paket üretiyor");
  await answer("Şehre dön").tap();
  await expect(dialog).toContainText("3 istiyor · 1 geliyor");
  await answer("İncele").tap();
  await expect(dialog).toContainText("Tokyo çıkışı · 1 / 2, 2 paket eksik");
  await answer("Yükü paylaş").tap();
  await expect(dialog).toContainText("Tokyo · 2. hat");
  await expect(dialog).toContainText("10 turda karşılanan 10 → 30 / 30");
  const lines = await savedLines(page, "endless");
  await answer("Kur").tap();
  // The line from the hub stands as it was, and the real turns tell the result.
  expect((await savedLines(page, "endless")).slice(0, -1)).toEqual(lines);
  await page.locator("#play").tap();
  await expect(page.locator(".float.measured")).toHaveText(
    "Tokyo hattı\n10 turda 30 paket\neski plana göre +20",
  );
  await page.locator("#play").tap();
  await tap(page, "c1");
  await expect(dialog).toContainText("Açık 20 → 0 paket.");
  expect(errors).toEqual([]);
});
test("the route opens a finished network and brings a half level back", async ({
  page,
}) => {
  const errors = await load(page, 0);
  await page.evaluate(async () => {
    const { openSave } = await import("/src/save.js");
    const { advance, applyCommand, route, tick } = await import("/src/game.js");
    const save = openSave(),
      s = save.state,
      build = (s, from, to) => {
        const path = route(s, from, to);
        if (!applyCommand(s, { type: "BUILD_EDGE", from, to, path }).ok)
          throw Error("Cannot build " + from + to);
      };
    build(s, "p", "h");
    build(s, "h", "c1");
    s.speed = 1;
    for (let i = 0; i < 3000 && !s.completed; i++) {
      if (s.notice) {
        while (s.notice) advance(s, 100);
        if (s.stage === 1) build(s, "p", "c2");
        s.speed = 1;
      } else tick(s);
    }
    if (!s.completed) throw Error("Stuck in stage " + s.stage);
    save.best = { stars: 3, spent: s.spent };
    if (!save.select("short-path", s)) throw Error("select");
    const half = openSave();
    build(half.state, "p1", "h1");
    half.write(half.state);
  });
  await page.setViewportSize({ width: 320, height: 568 });
  await page.reload();
  await ready(page);
  const dialog = page.locator("dialog"),
    rows = page.locator(".levels button"),
    route = async () => {
      await page.locator("#menu").tap();
      await page.getByText("Bölümler", { exact: true }).tap();
    };
  await page.locator("#actions button").first().tap();
  await route();
  await expect(rows.nth(1)).toContainText("Yarım 1/3");
  expect(await dialog.evaluate((d) => d.scrollWidth - d.clientWidth)).toBe(0);
  await rows.nth(0).tap();
  await page.getByText("Ağı incele", { exact: true }).tap();
  await expect(page.locator("#step")).toHaveText("Bitirdiğin ağ");
  await expect(dialog).toBeHidden();
  // The step back leads to the list again, and the half level goes on from there.
  await expect(page.locator("#confirm")).toHaveText("Bölümlere dön");
  await page.locator("#confirm").tap();
  await rows.nth(1).tap();
  await expect(dialog).toBeHidden();
  await expect(page.locator("#credits")).toHaveText("106");
  expect(errors).toEqual([]);
});
test("level 1 can start at the city", async ({ page }) => {
  const errors = await load(page, 0);
  await tap(page, "c1");
  await expect(page.locator("#step")).toHaveText("Edirne seçildi");
  await expect(page.locator("#label-p")).toHaveClass(/next/);
  await tap(page, "p");
  await expect(page.locator("#step")).toContainText("Fabrika → Edirne");
  await page.locator("#confirm").tap();
  await expect(page.locator("#credits")).toHaveText("102");
  expect(errors).toEqual([]);
});
test("the other way of level 2 is tried and left without paying", async ({
  page,
}) => {
  const errors = await load(page, 1);
  await openStage(page, [
    ["p1", "h1"],
    ["h1", "c1"],
  ]);
  const step = page.locator("#step"),
    other = page.locator("#other"),
    credits = await page.locator("#credits").textContent();
  await tap(page, "p1");
  await tap(page, "h2");
  await expect(step).toContainText("Yol 1/2");
  await expect(other).toHaveText("Diğer yolu dene");
  await other.tap();
  await expect(step).toContainText("Yol 2/2");
  await expect(page.locator("#label-c3")).toContainText("kredi");
  await expect(other).toHaveText("İlk seçime dön");
  await other.tap();
  await expect(step).toContainText("Yol 1/2");
  await expect(page.locator("#credits")).toHaveText(credits);
  await expect(page.locator("#undo")).toBeDisabled();
  expect(errors).toEqual([]);
});
test("level 3 tries the same line from another source", async ({ page }) => {
  const errors = await load(page, 2);
  await openStage(page, [
    ["p1", "h1"],
    ["h1", "c1"],
  ]);
  const step = page.locator("#step"),
    credits = await page.locator("#credits").textContent();
  await tap(page, "h1");
  await tap(page, "c2");
  await expect(step).toHaveText("Merkez → Mersin");
  // This line takes from the city that has grown, the one of the factory does not.
  await expect(page.locator("#label-c1")).toContainText("sonra eksik");
  await page.locator("#other").tap();
  await expect(step).toHaveText("Fabrika → Mersin");
  await expect(page.locator("#label-c1")).not.toContainText("sonra eksik");
  await page.locator("#other").tap();
  await expect(step).toHaveText("Merkez → Mersin");
  await expect(page.locator("#credits")).toHaveText(credits);
  expect(errors).toEqual([]);
});
test("level 3 shows the next demand before it comes", async ({ page }) => {
  const errors = await load(page, 2);
  await page.locator("#actions button").first().tap();
  for (const id of ["p1", "h1", "h1", "h1", "c1", "c1"]) await tap(page, id);
  const dialog = page.locator("dialog"),
    credits = await page.locator("#credits").textContent();
  await tap(page, "h1");
  await tap(page, "h1");
  await dialog.getByText("Sonraki talebi gör").tap();
  await expect(dialog).toContainText("Merkez → Mersin");
  await dialog.getByText("Fabrika ile dene").tap();
  await expect(dialog).toContainText("Fabrika → Mersin");
  await expect(dialog).toContainText("Bugün ödenmez.");
  await close(page);
  await expect(page.locator("#credits")).toHaveText(credits);
  expect(errors).toEqual([]);
});
const saved = (page, id) =>
  page.evaluate(
    (id) =>
      JSON.stringify(
        JSON.parse(localStorage.getItem("griduza.intro")).levels[id].state
          .edges,
      ),
    id,
  );
const spotOf = (page, id) =>
  page.evaluate((id) => window.__stats().spots[id], id);
// The board glides when a card opens or closes. Aim once it stands still.
async function touchCell(page, id) {
  let was, now;
  do {
    was = now;
    await page.waitForTimeout(100);
    now = await spotOf(page, id);
  } while (String(was) !== String(now));
  await page.touchscreen.tap(...now);
}
test("level 4 tells what a factory makes and what it sends once it has grown", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await openWith(
      page,
      3,
      tight.slice(0, 2).concat(tight.slice(3)),
      0,
    ),
    dialog = page.locator("dialog");
  await tap(page, "p2");
  await tap(page, "p2");
  await dialog.getByText("Büyüdüğünde").tap();
  await expect(dialog).toContainText("Üretir 3 paket/tur");
  await expect(dialog).toContainText("Yollar 2 paket/tur");
  await expect(page.locator("#label-c2")).toHaveText("Konya · 0/10");
  await dialog.getByText("Bugünü gör").tap();
  await expect(dialog).toContainText("Üretir 1 paket/tur");
  await close(page);
  await expect(page.locator("#label-c2")).toHaveText("Konya");
  expect(errors).toEqual([]);
});
test("level 5 leads the later line to Bitlis with the finger", async ({
  page,
}) => {
  const errors = await openWith(
      page,
      4,
      [
        ["p1", "h1"],
        ["h1", "c1"],
      ],
      0,
    ),
    credits = page.locator("#credits"),
    text = page.locator("#instruction"),
    before = await credits.textContent();
  await tap(page, "p2");
  await tap(page, "c3");
  await expect(page.locator("#label-c2")).toHaveText(/^Bitlis · 40\skredi$/);
  const lines = await saved(page, "far-point"),
    [a, b, c] = [
      await spotOf(page, "tile10,11"),
      await spotOf(page, "tile10,13"),
      await spotOf(page, "tile10,10"),
    ];
  await page.mouse.move(...a);
  await page.mouse.down();
  await page.mouse.move(...b, { steps: 8 });
  await expect(text).toHaveText(
    "Muş 26 + Bitlis 44 = 70 kredi. Bugün 26 ödenir.",
  );
  // Without letting go the finger can turn back. A shared cell is named.
  await page.mouse.move(...c, { steps: 8 });
  await expect(text).toContainText("Ortak kare");
  await page.mouse.up();
  await expect(page.locator("#label-c2")).toHaveText(/^Bitlis · \d+\skredi$/);
  await expect(credits).toHaveText(before);
  expect(await saved(page, "far-point")).toBe(lines);
  await page.locator("#cancel").tap();
  await expect(page.locator("#label-c2")).toHaveText("Bitlis · 2.");
  expect(errors).toEqual([]);
});
test("level 6 changes the first source on the map and counts the second again", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 5);
  await openStage(page, [
    ["p1", "h1"],
    ["h1", "c1"],
    ["p2", "h2"],
    ["h2", "c3"],
  ]);
  if ((await page.locator("#play").textContent()) === "Duraklat")
    await page.locator("#play").tap();
  const dialog = page.locator("dialog"),
    credits = await page.locator("#credits").textContent();
  await tap(page, "c2");
  await dialog.getByText("İki hattı planla").tap();
  await expect(dialog).toContainText("Toplam 56 kredi");
  await tap(page, "h1");
  await expect(dialog).toContainText("Toplam 46 kredi");
  await expect(dialog).toContainText("10 turda Samsun 10/20 paket alır.");
  await expect(page.locator("#label-c1")).toHaveText("Samsun · 10/20");
  await dialog.getByText("Önce Rize").tap();
  await expect(dialog).toContainText("Toplam 56 kredi");
  await close(page);
  await expect(page.locator("#credits")).toHaveText(credits);
  expect(errors).toEqual([]);
});
test("level 7 keeps or cuts the line to İstanbul on a copy", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await openWith(page, 6, [["p2", "h2"]], 0),
    dialog = page.locator("dialog"),
    credits = await page.locator("#credits").textContent(),
    lines = await saved(page, "rewire"),
    istanbul = page.locator("#label-c4");
  await touchCell(page, "tile9,5");
  await dialog.getByText("Keserek dene").tap();
  await expect(dialog).toContainText("Hazır hattın iadesi yok");
  await expect(istanbul).toHaveText("İstanbul · 0/10");
  await expect(page.locator("#actions .primary")).toHaveText("Koruyarak dene");
  await dialog.getByText("Koruyarak dene").tap();
  await expect(istanbul).toHaveText("İstanbul · 10/10");
  await expect(dialog).toContainText("İzmit hattı 64 kredi, diğerinde 34");
  await dialog.getByText("Hattı gör").tap();
  await expect(page.locator("#instruction")).toHaveText(
    "İstanbul korunuyor. 10 turda 10/10 paket.",
  );
  await expect(istanbul).toHaveText("İstanbul · korunuyor");
  await page.locator("#cancel").tap();
  await touchCell(page, "tile9,5");
  await dialog.getByText("Korumayı kaldır").tap();
  await expect(istanbul).toHaveText("İstanbul");
  await expect(page.locator("#credits")).toHaveText(credits);
  expect(await saved(page, "rewire")).toBe(lines);
  await expect(page.locator("#undo")).toBeDisabled();
  expect(errors).toEqual([]);
});
test("level 8 turns the way in of one draft and leaves the other plan alone", async ({
  page,
}) => {
  test.setTimeout(60000);
  const errors = await load(page, 7);
  await page.locator("#actions .primary").tap();
  const other = page.locator("#other"),
    step = page.locator("#step"),
    turn = page.locator(".sign", { hasText: "Diğer giriş" }),
    second = page.locator(".sign", { hasText: "2. taslak" });
  await touchCell(page, "tile10,2");
  await page.locator("#via").tap();
  await touchCell(page, "tile9,9");
  await other.tap();
  await expect(step).toContainText("2. taslak · iki hat 20 kredi");
  // Moved, this hub takes a way from the other one, and one sign says which.
  await touchCell(page, "tile12,4");
  await expect(page.locator(".sign", { hasText: "yolu kapandı" })).toHaveCount(
    1,
  );
  await expect(turn).toHaveCount(1);
  await expect(second).toHaveCount(1);
  const before = await page.locator("#instruction").textContent();
  // Plan A keeps its way in while plan B turns its own.
  await other.tap();
  const plan = page.locator("#purpose"),
    kept = (await plan.textContent()).match(/A \d+/)[0];
  await expect
    .poll(async () => (await turn.boundingBox()).y)
    .toBeGreaterThan(150);
  const first = await page.locator("#instruction").textContent();
  await turn.tap({ force: true });
  await expect(page.locator("#instruction")).not.toHaveText(first);
  expect((await plan.textContent()).match(/A \d+/)[0]).toBe(kept);
  // Back at the other draft its two lines are still what they were.
  await other.tap();
  await expect(page.locator("#instruction")).toHaveText(before);
  await expect(page.locator("#credits")).toHaveText("120");
  expect(await savedLines(page, "master")).toEqual([]);
  expect(errors).toEqual([]);
});
test("level 8 leads from the first hub to its way in and out", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await load(page, 7);
  await page.locator("#actions .primary").tap();
  const step = page.locator("#step"),
    confirm = page.locator("#confirm");
  await touchCell(page, "tile10,2");
  await confirm.tap();
  // Nothing is paid by the hub. Each line is looked at and then built on its own.
  await expect(step).toHaveText("Fabrika 1 → Merkez");
  await expect(page.locator("#purpose")).not.toContainText("Boş bir kareye");
  await expect(page.locator("#credits")).toHaveText("120");
  await confirm.tap();
  await confirm.tap();
  await expect(step).toHaveText("Merkez → Paris");
  await confirm.tap();
  await confirm.tap();
  expect((await savedLines(page, "master")).map(([id]) => id)).toHaveLength(2);
  expect(errors).toEqual([]);
});
// A finished network, built with the usual commands and played to its real end.
async function finished(page, at, stages, first) {
  const errors = await load(page, at);
  await page.evaluate(
    async ([at, stages, first]) => {
      const { openSave } = await import("/src/save.js"),
        { levels } = await import("/src/levels.js"),
        { applyCommand, advance, route, starsFor, tick } =
          await import("/src/game.js"),
        save = openSave(),
        s = save.state;
      for (const list of stages) {
        // A line, the upgrade of a hub, or the place of a new one.
        for (const [from, to] of list) {
          const c = Number.isInteger(from)
            ? { type: "PLACE_HUB", x: from, y: to }
            : to
              ? { type: "BUILD_EDGE", from, to, path: route(s, from, to) }
              : { type: "UPGRADE_HUB", id: from };
          if (!applyCommand(s, c).ok) throw Error(from + to);
        }
        s.speed = 1;
        let left = 1500;
        if (first && list === stages.at(-1)) {
          // The last turns are played on the screen.
          const copy = structuredClone(s);
          for (left = -3; !copy.completed && left < 1500; left++) tick(copy);
        }
        for (; left > 0 && !s.notice && !s.completed; left--) tick(s);
        while (s.notice) advance(s, 100);
      }
      if (!s.completed && !first) throw Error("not finished");
      if (!first)
        save.best = { stars: starsFor(levels[at], s.spent), spent: s.spent };
      if (!save.select(s.levelId, s, true)) throw Error("select");
    },
    [at, stages, first],
  );
  await page.reload();
  await ready(page);
  return errors;
}
// Everything the game keeps, whatever the order it was written in.
const kept = (page) =>
  page.evaluate(() => {
    const sorted = (v) =>
        v && typeof v === "object"
          ? Array.isArray(v)
            ? v.map(sorted)
            : Object.fromEntries(
                Object.keys(v)
                  .sort()
                  .map((k) => [k, sorted(v[k])]),
              )
          : v,
      data = JSON.parse(localStorage.getItem("griduza.intro"));
    delete data.savedAt;
    return JSON.stringify(sorted(data));
  });
test("a finished network tries one decision and keeps its real result", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await finished(page, 2, [
      [
        ["p1", "h1"],
        ["h1", "c1"],
      ],
      [["p1", "c2"]],
      [["h1", "c3"], ["h1"]],
    ]),
    dialog = page.locator("dialog"),
    other = page.locator("#other"),
    spots = () => page.evaluate(() => JSON.stringify(window.__stats().spots));
  // A finished network is opened again from its card.
  await dialog.getByText("Bölümler", { exact: true }).tap();
  await dialog.locator(".levels button").nth(2).tap();
  await dialog.getByText("Ağı incele").tap();
  await expect(other).toHaveText("Başka çözüm dene");
  const credits = await page.locator("#credits").textContent(),
    save = await kept(page);
  await expect(async () => {
    const place = await spots();
    await page.waitForTimeout(200);
    expect(await spots()).toBe(place);
  }).toPass();
  const place = await spots();
  await other.tap();
  await expect(page.locator("#title")).toHaveText("Adana · deneme");
  await expect(dialog).toContainText("Fabrika → Adana");
  await expect(dialog).toContainText("Yol bedeli");
  await expect(dialog).toContainText("10 turda");
  await expect(page.locator("#label-c1")).toHaveText("Adana · 20/20");
  for (const answer of await dialog.locator("#actions button").all())
    await expect(answer).toBeInViewport({ ratio: 1 });
  await page.screenshot({ path: "test-results/second-solution.png" });
  await dialog.getByText("Eskisini gör").tap();
  await expect(page.locator("#title")).toHaveText("Adana · senin ağın");
  await expect(dialog).toContainText("Merkez → Adana");
  // Another city is tried from the map.
  await tap(page, "c3");
  await expect(page.locator("#title")).toHaveText("Hatay · deneme");
  await dialog.getByText("Ağıma dön").tap();
  await expect(dialog).toBeHidden();
  await expect(page.locator("#step")).toHaveText("Bitirdiğin ağ");
  await expect(page.locator("#credits")).toHaveText(credits);
  expect(await spots()).toBe(place);
  expect(await kept(page)).toBe(save);
  // After a reload the game goes on with the next level, and nothing was won twice.
  await page.reload();
  await ready(page);
  await expect(page.locator("#actions .primary")).toContainText(
    "4. Sıkışan Ağ",
  );
  await expect(page.locator(".rating .new")).toHaveCount(0);
  await expect(page.locator(".bonus")).toHaveCount(0);
  expect(await kept(page)).toBe(save);
  // The route map gives a reason to come back.
  await dialog.getByText("Bölümler", { exact: true }).tap();
  await dialog.locator(".levels button").nth(2).tap();
  await expect(dialog.locator(".chosen")).toContainText(
    "İsteğe bağlı · Adana’ya yalnızca fabrikadan hat çiz.",
  );
  // Playing again starts the real level from nothing and keeps the best result.
  await dialog.getByText("Yeniden oyna").tap();
  await expect(page.locator("#credits")).toHaveText("120");
  expect(errors).toEqual([]);
});
test("the end of the first region leads on to the second one", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await finished(
    page,
    7,
    [
      [
        [10, 2],
        [9, 9],
        ["p1", "b1"],
        ["b1", "c1"],
        ["p2", "b2"],
        ["b2", "c3"],
        ["p3", "c5"],
      ],
      [["b1", "c2"], ["b2", "c4"], ["b1"], ["b2"]],
      [
        ["p1", "c6"],
        ["p2", "c7"],
      ],
    ],
    true,
  );
  const dialog = page.locator("dialog"),
    stops = dialog.locator(".tour button");
  await page.locator("#actions .primary").tap();
  await expect(page.locator("#title")).toHaveText("Grid Ustası tamamlandı", {
    timeout: 45000,
  });
  await expect(stops).toHaveCount(8);
  await expect(dialog.locator(".tour b")).toHaveText("8 durak · 23/24 ★");
  await expect(stops.nth(0)).toHaveText("★★☆");
  await expect(stops.nth(7)).toHaveText("★★★");
  await expect(stops.nth(7)).toBeInViewport({ ratio: 1 });
  await expect(page.locator("#actions .primary")).toHaveText(
    "Sonraki: Hasat Ambarı",
  );
  await page.screenshot({ path: "test-results/finale.png" });
  await stops.nth(2).tap();
  await expect(dialog.locator(".chosen")).toContainText("3. Çift Talep");
  expect(errors).toEqual([]);
});
// Put an endless game into the save, played by a plain player for some weeks, and
// open it. `run` changes the state before it is written.
async function openEndless(page, seed, weeks = 0, more = {}) {
  const errors = await load(page, 3);
  await page.evaluate(
    async ({ seed, weeks, more }) => {
      const { openSave } = await import("/src/save.js");
      const { applyCommand, createState, offers, tick } =
        await import("/src/game.js");
      const { makeEndless } = await import("/src/endless.js");
      const { feeder } = await import("/src/guide.js");
      let save = openSave();
      if (!save.select("endless", save.state)) throw Error("select");
      save = openSave();
      const s = createState(makeEndless(seed, more.version));
      for (let week = 0; week < weeks; week++) {
        for (let i = 0; i < 4; i++) {
          const city = s.nodes.find(
              (n) =>
                n.type === "C" &&
                n.active &&
                s.edges
                  .filter((e) => e.to === n.id)
                  .reduce((sum, e) => sum + e.cap, 0) < n.demand,
            ),
            best = city && feeder(s, city.id);
          if (!best || !applyCommand(s, best.line).ok) break;
        }
        s.speed = 1;
        while (!s.choosing && !s.completed) {
          // Someone plays well enough to see the last week.
          if (more.turns) for (const n of s.nodes) n.wait = 0;
          tick(s);
        }
        if (!more.choosing || week < weeks - 1)
          applyCommand(s, { type: "CHOOSE_GIFT", gift: offers(s)[0] });
      }
      s.speed = 1;
      for (let i = 0; i < (more.turns ?? 0); i++) {
        for (const n of s.nodes) n.wait = 0;
        tick(s);
      }
      s.speed = 0;
      if (more.wait)
        s.nodes.find((n) => n.id === (more.city ?? "c1")).wait = more.wait;
      if (!save.write(s)) throw Error("write");
      // The finished run before this one, given by how far off it was each week.
      if (more.last || more.best) {
        const key = "griduza.intro",
          data = JSON.parse(localStorage.getItem(key)),
          { gaps, ...last } = more.last ?? {};
        if (more.last)
          data.levels.endless.last = {
            seed,
            version: s.levelVersion,
            week: gaps.length + 1,
            total: s.total + 500,
            weeks: gaps.map((v, i) => (s.weeks[i] ?? s.total) - v),
            ...last,
          };
        if (more.best)
          data.levels.endless.best = {
            stars: 0,
            spent: 0,
            total: s.total + more.best,
            week: 9,
          };
        localStorage.setItem(key, JSON.stringify(data));
      }
    },
    { seed, weeks, more },
  );
  await page.reload();
  await ready(page);
  return errors;
}
const endlessSave = (page) =>
  page.evaluate(() => {
    const data = JSON.parse(localStorage.getItem("griduza.intro")),
      { state, keep, last } = data.levels.endless;
    return {
      active: data.active,
      seed: state?.seed,
      version: state?.levelVersion,
      week: state && state.stage + 1,
      credits: state?.credits,
      tick: state?.tick,
      lines: state?.edges.length,
      gifts: state?.gifts,
      keep,
      last,
    };
  });
test("a kept map is looked at without losing the game and starts afresh when asked", async ({
  page,
}) => {
  test.setTimeout(120000);
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await openEndless(page, 7, 2),
    dialog = page.locator("dialog"),
    act = (name) => dialog.getByRole("button", { name }),
    maps = async () => {
      await page.locator("#menu").tap();
      await act("Haritalar").tap();
    };
  await page.locator("#actions button").first().tap();
  if ((await page.locator("#play").textContent()) === "Duraklat")
    await page.locator("#play").tap();
  const before = await endlessSave(page);
  // Kept from the running game: only the map, nothing of the network.
  await page.locator("#menu").tap();
  await act("Haritayı sakla").tap();
  await expect(act("Harita saklandı")).toHaveAttribute("aria-pressed", "true");
  await expect(act("Yeniden başlat")).toBeInViewport({ ratio: 1 });
  await page.screenshot({ path: "test-results/maps-menu.png" });
  await act("Devam et").tap();
  expect(await endlessSave(page)).toEqual({
    ...before,
    keep: { seed: 7, version: 2 },
  });
  // The running map is the kept one, so it stands there once beside the new one.
  await maps();
  await expect(dialog.locator(".maps button")).toHaveCount(2);
  await expect(dialog.locator(".maps button").first()).toContainText(
    "★ Devam eden ağ · 3. hafta",
  );
  await page.screenshot({ path: "test-results/maps-list.png" });
  // A look at the new map does not draw another one.
  await dialog.locator(".maps button").last().tap();
  const code = await dialog.locator(".map > small").textContent();
  await expect(act("Bu haritada başla")).toBeInViewport({ ratio: 1 });
  await page.screenshot({ path: "test-results/maps-new.png" });
  await act("Geri").tap();
  await dialog.locator(".maps button").last().tap();
  await expect(dialog.locator(".map > small")).toHaveText(code);
  // Only the start asks, and giving up leads back to the same week.
  await act("Bu haritada başla").tap();
  await expect(dialog).toContainText("3. haftadaki ağın silinecek");
  await act("Vazgeç").tap();
  await expect(dialog).toBeHidden();
  await expect(page.locator("#goal")).toHaveText("3. hafta");
  expect((await endlessSave(page)).seed).toBe(7);
  // Storage that refuses the new game leaves the old one where it is.
  await maps();
  await dialog.locator(".maps button").last().tap();
  await act("Bu haritada başla").tap();
  await page.evaluate(() => {
    const { setItem } = Storage.prototype;
    let left = 2;
    Storage.prototype.setItem = function (...a) {
      if (left-- <= 0) throw Error("full");
      return setItem.apply(this, a);
    };
    window.free = () => (Storage.prototype.setItem = setItem);
  });
  await act("Yeni oyunu başlat").tap();
  await expect(dialog).toContainText("Harita açılamadı");
  await act("Kapat").tap();
  await expect(page.locator("#goal")).toHaveText("3. hafta");
  await page.evaluate(() => window.free());
  expect((await endlessSave(page)).seed).toBe(7);
  await page.reload();
  await ready(page);
  await expect(dialog).toContainText("3. hafta");
  await act("Devam et").tap();
  if ((await page.locator("#play").textContent()) === "Duraklat")
    await page.locator("#play").tap();
  // The map that was looked at is the one that opens.
  await maps();
  await dialog.locator(".maps button").last().tap();
  const picked = await dialog.locator(".map > small").textContent();
  await act("Bu haritada başla").tap();
  await act("Yeni oyunu başlat").tap();
  await expect(dialog).toBeHidden();
  const fresh = await endlessSave(page);
  expect("Harita " + fresh.seed.toString(36).toUpperCase()).toBe(picked);
  expect(fresh).toMatchObject({
    active: "endless",
    week: 1,
    credits: 120,
    tick: 0,
    lines: 0,
    gifts: { hub: 0, bridge: 0 },
    keep: { seed: 7, version: 2 },
  });
  // The kept map waits there and begins again with its own seed.
  await page.locator("#menu").tap();
  await act("Haritalar").tap();
  await dialog.getByRole("button", { name: "Sakladığın harita" }).tap();
  await act("Bu haritada başla").tap();
  await expect(dialog).toBeHidden();
  expect(await endlessSave(page)).toMatchObject({ seed: 7, week: 1, tick: 0 });
  expect(errors).toEqual([]);
});
test("an ended map of the old rules can be kept and played again", async ({
  page,
}) => {
  const errors = await openEndless(page, 9, 0, { wait: 398, version: 1 }),
    dialog = page.locator("dialog"),
    act = (name) => dialog.getByRole("button", { name });
  await act("Diğer modlar").tap();
  await act("Sonsuz Ağ").tap();
  await page.locator("#play").tap();
  await expect(dialog).toContainText("Ağ durdu");
  await act("Haritayı sakla").tap();
  await expect(act("Harita saklandı")).toBeVisible();
  await page.screenshot({ path: "test-results/maps-loss.png" });
  await page.reload();
  await ready(page);
  // One card for a map that is both the last one and the kept one.
  await act("Diğer modlar").tap();
  await act("Sonsuz Ağ").tap();
  await expect(dialog.locator(".maps button")).toHaveCount(2);
  await dialog.locator(".maps button").first().tap();
  await expect(dialog).toContainText("Eski büyüme kuralı");
  await act("Bu haritada başla").tap();
  await expect(dialog).toBeHidden();
  expect(await endlessSave(page)).toMatchObject({
    seed: 9,
    version: 1,
    tick: 0,
    last: { seed: 9, version: 1, week: 1 },
  });
  expect(errors).toEqual([]);
});
test("the end of a week stands next to the last run on the same map only", async ({
  page,
}) => {
  test.setTimeout(120000);
  await page.setViewportSize({ width: 320, height: 568 });
  const dialog = page.locator("dialog"),
    line = dialog.locator(".versus"),
    show = async (more) => {
      // A page that closes stores its own game, so the next one starts without any.
      await page.route("**/favicon.ico", (route) => route.fulfill());
      await page.goto("/assets/branding/Griduza_Yazi_Logo.svg");
      await page.evaluate(() => localStorage.clear());
      const errors = await openEndless(page, 5, 4, { choosing: true, ...more });
      await dialog.locator("#actions button").first().tap();
      await expect(dialog).toContainText("4. hafta bitti");
      return errors;
    };
  const errors = await show({ last: { gaps: [0, -6, 4, 18, -30] } });
  await expect(line.locator("summary")).toHaveText(
    "Geçen denemenden 18 paket öndesin.",
  );
  const gifts = dialog.locator("#actions button"),
    credits = await page.locator("#credits").textContent();
  for (const gift of await gifts.all())
    await expect(gift).toBeInViewport({ ratio: 1 });
  await page.screenshot({ path: "test-results/race-card.png" });
  await line.locator("summary").tap();
  await expect(line).toContainText("4. hafta sonu · Geçen");
  await expect(line.getByRole("img")).toHaveAccessibleName(
    "Haftalara göre fark: ±0, −6, +4, +18",
  );
  await page.waitForTimeout(300);
  await page.screenshot({ path: "test-results/race-open.png" });
  // The week was paid once, whatever is looked at and however often it is loaded.
  await page.reload();
  await ready(page);
  await dialog.locator("#actions button").first().tap();
  await expect(line).toHaveCount(1);
  await expect(page.locator("#credits")).toHaveText(credits);
  // The other run ended in this very week, then nothing more is known about it.
  await show({ last: { gaps: [0, -6, 4] } });
  await expect(line).toHaveText(
    "Geçen denemen 4. haftada bitmişti, bu hafta onu geçtin.",
  );
  // Another map, other rules or a run without a history: nothing is made up.
  for (const last of [
    { gaps: [0, 1, 2, 3], seed: 6 },
    { gaps: [0, 1, 2, 3], version: 1 },
    { gaps: [0, 1, 2, 3], weeks: undefined },
  ]) {
    await show({ last });
    await expect(line).toHaveCount(0);
  }
  expect(errors).toEqual([]);
});
test("passing the record is said once and written only at the end", async ({
  page,
}) => {
  test.setTimeout(60000);
  const errors = await openEndless(page, 5, 1, { best: 3 }),
    step = page.locator("#step"),
    progress = page.locator("#progress"),
    record = () =>
      page.evaluate(
        () =>
          JSON.parse(localStorage.getItem("griduza.intro")).levels.endless.best
            .total,
      ),
    was = await record();
  await page.locator("#actions button").first().tap();
  if ((await page.locator("#play").textContent()) === "Başlat")
    await page.locator("#play").tap();
  await expect(progress).toContainText("★");
  await expect(page.locator(".bonus")).toHaveCount(0);
  await page.reload();
  await ready(page);
  await page.locator("#actions button").first().tap();
  await expect(progress).toContainText("★");
  for (let i = 0; i < 10; i++) {
    await expect(step).not.toContainText("Rekorunu geçtin", { timeout: 1 });
    await page.waitForTimeout(100);
  }
  expect(await record()).toBe(was);
  expect(errors).toEqual([]);
});
test("the thirtieth week ends with the record and offers no lost week", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = await openEndless(page, 5, 29, { turns: 147 }),
    dialog = page.locator("dialog"),
    act = (name) => dialog.getByRole("button", { name });
  // Going on starts the lines, and three turns later it is over.
  await act("Devam et").tap();
  await expect(dialog).toContainText("Bütün haftaları tamamladın!");
  await expect(dialog).toContainText("Yeni rekor!");
  await expect(dialog.locator(".figures dd").first()).toHaveText("30");
  await expect(act("Haftayı dene")).toHaveCount(0);
  await expect(dialog).not.toContainText("Bir dahaki sefere");
  await expect(act("Yeni harita")).toBeInViewport({ ratio: 1 });
  await page.screenshot({ path: "test-results/week-final.png" });
  expect(errors).toEqual([]);
});
test("a lost week is tried another way and the real result stays", async ({
  page,
}) => {
  test.setTimeout(150000);
  await page.setViewportSize({ width: 320, height: 568 });
  const more = { choosing: true, city: "c2", wait: 380 },
    errors = await openEndless(page, 5, 1, more),
    dialog = page.locator("dialog"),
    goal = page.locator("#goal"),
    act = (name) => dialog.getByRole("button", { name }),
    stored = () =>
      page.evaluate(() => {
        const data = JSON.parse(localStorage.getItem("griduza.intro"));
        return JSON.stringify({ ...data, savedAt: 0 });
      }),
    // Without a line the second city gives up ten turns into its first week.
    lose = async () => {
      await act("40 kredi").tap();
      await expect(dialog).toBeHidden();
      await page.locator("#play").tap();
    };
  await act("Devam et").tap();
  await lose();
  await expect(dialog).toContainText("Ağ durdu");
  await expect(act("Haftayı dene · 2. hafta")).toBeInViewport({ ratio: 1 });
  await expect(act("Aynı haritada baştan")).toBeInViewport({ ratio: 1 });
  await expect(act("Ana menü")).toBeInViewport({ ratio: 1 });
  await page.screenshot({ path: "test-results/week-loss.png" });
  const before = await stored();
  await act("Haftayı dene · 2. hafta").tap();
  // The same gifts and the same money, paid once before the week.
  await expect(dialog).toContainText("Deneme · 2. hafta");
  await expect(dialog).toContainText("Önceki haftadan");
  await expect(goal).toHaveText("Deneme · 2. hafta");
  await expect(act("Sonuca dön")).toBeInViewport({ ratio: 1 });
  await expect(dialog.locator(".versus")).toHaveCount(0);
  await page.screenshot({ path: "test-results/week-gift.png" });
  await lose();
  await expect(dialog).toContainText("Deneme · aynı turda durdu");
  await expect(dialog).toContainText("aynı sayıda paket aldı");
  await expect(dialog).toContainText("fabrikaya bağlı değildi");
  expect(await stored()).toBe(before);
  await act("Yeni bir deneme").tap();
  await act("40 kredi").tap();
  const credits = Number(await page.locator("#credits").textContent());
  // Right after a gift a tap is let go, so a double one buys nothing.
  await expect(page.locator("#confirm")).toBeEnabled();
  await tap(page, "p1");
  await tap(page, "c2");
  await page.locator("#confirm").tap();
  await expect
    .poll(async () => Number(await page.locator("#credits").textContent()))
    .toBeLessThan(credits);
  await page.screenshot({ path: "test-results/week-trial.png" });
  await page.setViewportSize({ width: 740, height: 360 });
  await expect(page.locator("#leave")).toBeInViewport({ ratio: 1 });
  await page.screenshot({ path: "test-results/week-side.png" });
  await page.setViewportSize({ width: 320, height: 568 });
  // Its menu offers nothing that belongs to the real game.
  await page.locator("#menu").tap();
  await expect(dialog).toContainText("Bu hafta kaydedilmez");
  await expect(act("Bölümler")).toHaveCount(0);
  await act("Devam et").tap();
  await page.locator("#speed").tap();
  await expect(dialog).toContainText("Deneme · 2. haftayı tamamladın", {
    timeout: 60000,
  });
  await expect(dialog).toContainText("paket daha fazla aldı");
  await expect(dialog).not.toContainText("rekor!");
  await page.screenshot({ path: "test-results/week-won.png" });
  await act("Ağına bak").tap();
  await expect(page.locator("#confirm")).toHaveText("Deneme sonucu");
  expect(await stored()).toBe(before);
  // One tap leads back to what really happened.
  await page.locator("#leave").tap();
  await expect(dialog).toContainText("Ağ durdu");
  await expect(goal).toHaveText("2. hafta");
  await expect(page.locator("#leave")).toBeHidden();
  expect(await stored()).toBe(before);
  // Closing the page in the middle of a trial does not carry it on.
  await act("Haftayı dene").tap();
  await act("40 kredi").tap();
  await page.locator("#play").tap();
  await page.reload();
  await ready(page);
  // The lost run is over, so the first screen offers the campaign.
  await expect(page.locator("#actions .primary")).toContainText(
    "4. Sıkışan Ağ",
  );
  expect(await stored()).toBe(before);
  expect(errors).toEqual([]);
});
