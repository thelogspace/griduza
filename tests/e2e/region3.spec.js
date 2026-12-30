import fs from "node:fs";
import { expect, test } from "@playwright/test";
test.use({
  viewport: { width: 320, height: 568 },
  hasTouch: true,
  isMobile: true,
});
// The levels of the third and the fourth region.
const [third, fourth] = [3, 4].map((n) =>
    JSON.parse(
      fs.readFileSync(new URL(`../unit/region${n}.json`, import.meta.url)),
    ),
  ),
  networks = { ...third, ...fourth };
const ready = (page) =>
  page.waitForFunction(() => window.__stats?.().calls > 0);
const act = (page, name) => page.locator("dialog button").getByText(name);
// Every level before `id` is finished. `id` stands at this turn, built in these steps.
async function at(page, id, steps = [], turn = 0) {
  await page.goto("/");
  await ready(page);
  // No game runs behind this page, so none writes its own state on the way out.
  await page.goto("/icon.svg");
  await page.evaluate(
    async ({ id, steps, turn }) => {
      const { openSave } = await import("/src/save.js"),
        { levels } = await import("/src/levels.js"),
        { applyCommand, createState, tick } = await import("/src/game.js");
      while (openSave().state.levelId !== id) {
        const save = openSave(),
          i = levels.findIndex((l) => l.id === save.state.levelId);
        save.best = { stars: 2, spent: 400 };
        if (!save.select(levels[i + 1].id, save.state)) throw Error("select");
      }
      const save = openSave(),
        s = save.state,
        until = (t) => {
          while (s.tick < t) {
            s.speed = 1;
            tick(s);
          }
          s.speed = 0;
        };
      // A finished level starts again.
      if (s.completed) Object.assign(s, createState(s.level));
      for (const [t, kind, a, b, bends] of steps) {
        until(t);
        const spot = (id) => {
            const { x, y } = s.nodes.find((n) => n.id === id);
            return [x, y];
          },
          e = s.edges.find((e) => e.from === a && e.to === b);
        let c = {
          type: kind === "cut" ? "DELETE_EDGE" : "WIDEN_LINE",
          id: e?.id,
        };
        if (kind === "fit") c = { type: "FIT_HUB", id: a, part: b };
        if (kind === "depot")
          c = { type: "PLACE_HUB", store: true, x: a, y: b };
        if (kind === "line") {
          const path = [spot(a)];
          for (const [x, y] of [...bends, spot(b)])
            while (String(path.at(-1)) !== String([x, y])) {
              const [u, v] = path.at(-1);
              path.push([u + Math.sign(x - u), v + Math.sign(y - v)]);
            }
          c = { type: "BUILD_EDGE", from: a, to: b, path };
        }
        if (!applyCommand(s, c).ok) throw Error([kind, a, b].join(" "));
      }
      until(turn);
      if (!save.write(s)) throw Error("write");
    },
    { id, steps, turn },
  );
  await page.goto("/");
  await ready(page);
  await page.locator("#actions button").first().tap();
}
// Lets the last turns pass. On a slow computer they may be over before the tap.
async function finish(page) {
  const play = page.locator("#play");
  if ((await play.textContent()) !== "Duraklat")
    await play.tap({ timeout: 2000 }).catch(() => {});
}
test("a boat says on the board when it sails and what waits for it", async ({
  page,
}) => {
  await at(page, "last-ferry", networks["last-ferry"]["17'nin ağı"].steps, 7);
  const sign = page.locator(".trip");
  await expect(sign).toHaveCount(1);
  if ((await page.locator("#play").textContent()) === "Duraklat")
    await page.locator("#play").tap();
  await expect(sign).toHaveText(/^\d tur sonra · \d\/8$/);
});
test("a line can be widened on a small screen with its gain in sight", async ({
  page,
}) => {
  await at(page, "rush-hour", networks["rush-hour"]["iki hat"].steps);
  const credits = page.locator("#credits"),
    before = Number(await credits.textContent());
  await page.waitForTimeout(500);
  // The middle of the line, away from every building.
  await page.touchscreen.tap(160, 270);
  const offer = page.locator("dialog .offer"),
    pay = act(page, "Hattı genişlet · 28 kredi");
  await expect(offer).toContainText("Turgutlu +37 paket");
  await expect(offer).toBeInViewport({ ratio: 1 });
  await pay.tap();
  await expect(page.locator("dialog")).toBeHidden();
  await expect(credits).toHaveText(String(before - 28));
});
test("the third region closes and leads on to the first level of the fourth", async ({
  page,
}) => {
  test.setTimeout(90000);
  await at(
    page,
    "bosphorus",
    networks.bosphorus["vapur doğu+ikinci"].steps,
    95,
  );
  await finish(page);
  await expect(page.locator("#title")).toHaveText("Üçüncü bölge tamamlandı", {
    timeout: 30000,
  });
  await expect(page.locator("#actions button").first()).toHaveText(
    "Sonraki: İki Metropol",
  );
  await act(page, "Bölümler").tap();
  const rows = page.locator(".levels [data-id]"),
    tabs = page.locator(".parts button");
  await expect(rows).toHaveCount(8);
  await expect(tabs).toHaveCount(4);
  // Four tabs in one row, none of them over the edge.
  const spots = await tabs.evaluateAll((all) =>
    all
      .map((el) => el.getBoundingClientRect())
      .map((r) => [r.top, r.left, r.right]),
  );
  for (const [top, left, right] of spots) {
    expect(top).toBe(spots[0][0]);
    expect(left).toBeGreaterThanOrEqual(0);
    expect(right).toBeLessThanOrEqual(320);
  }
  await expect(rows.last()).toBeInViewport({ ratio: 1 });
  await tabs.first().tap();
  await tabs.nth(2).tap();
  await expect(rows).toHaveCount(8);
  await expect(rows.last()).toHaveAttribute("aria-current", "step");
  // The region that has just opened: its first level and nothing behind it.
  await tabs.last().tap();
  await expect(page.locator(".levels [data-id]:enabled")).toHaveCount(1);
  await rows.first().tap();
  await expect(page.locator("dialog")).toBeHidden();
  await expect(page.locator("#purpose")).toContainText("?");
});
test("the campaign ends once with its real numbers, and a replay shows its own", async ({
  page,
}) => {
  test.setTimeout(120000);
  const { steps } = networks["grand-network"]["vapur + geniş Bursa"],
    title = page.locator("#title"),
    buttons = page.locator("#actions button"),
    run = async () => {
      await at(page, "grand-network", steps, 108);
      await finish(page);
    };
  await run();
  await expect(title).toHaveText("Kampanya tamamlandı!", { timeout: 30000 });
  // 31 levels with two stars each and this one with two.
  await expect(page.locator(".finale b")).toHaveText("32/32 bölüm · 64/96 ★");
  await expect(page.locator(".finale button")).toHaveCount(4);
  await expect(page.locator(".finale button").last()).toContainText("8/8");
  await expect(buttons.nth(0)).toHaveText("Sonsuz Ağ");
  await expect(buttons.nth(1)).toHaveText("Bölümler");
  await expect(buttons.nth(0)).toBeInViewport({ ratio: 1 });
  await expect(act(page, "Sonraki")).toHaveCount(0);
  await expect(page.locator(".mastery.met")).toHaveCount(1);
  await page.screenshot({ path: "test-results/finale.png" });
  // The same end again is a replay. It counts nothing twice.
  await run();
  await expect(title).toHaveText("Büyük Ağ tamamlandı", { timeout: 30000 });
  await expect(page.locator(".finale")).toHaveCount(0);
  await expect(buttons.nth(0)).toHaveText("Sonsuz Ağ");
  await expect(page.locator(".mastery.met")).toHaveCount(1);
});
test("the boat says why it does not grow where other lines do", async ({
  page,
}) => {
  await at(
    page,
    "grand-network",
    networks["grand-network"]["vapur + geniş Bursa"].steps.slice(0, 5),
    20,
  );
  await page.waitForTimeout(500);
  const sign = await page.locator(".trip").boundingBox();
  await page.touchscreen.tap(
    sign.x + sign.width / 2,
    sign.y + sign.height + 14,
  );
  await expect(page.locator("dialog")).toContainText("Vapur hattı genişlemez");
});
for (const id of Object.keys(networks))
  test(id + " fits a small screen and asks one question", async ({ page }) => {
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await at(page, id);
    const goal = page.locator("#purpose");
    await expect(goal).toContainText("?");
    await expect(goal).toBeInViewport({ ratio: 1 });
    await page.waitForTimeout(600);
    for (const label of await page.locator("[id^=label-]:visible").all()) {
      const { x, width } = await label.boundingBox();
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x + width).toBeLessThanOrEqual(320);
    }
    expect(errors).toEqual([]);
  });
