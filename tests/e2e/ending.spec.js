import fs from "node:fs";
import { expect, test } from "@playwright/test";
// How a level ends: what is heard and seen, and the network after a win.
test.use({
  viewport: { width: 360, height: 800 },
  hasTouch: true,
  isMobile: true,
});
const nets = JSON.parse(
  fs.readFileSync(new URL("../unit/region4.json", import.meta.url)),
)["grand-network"];
const ready = (page) =>
  page.waitForFunction(() => window.__stats?.().calls > 0);
const act = (page, name) =>
  page.locator("dialog button").getByText(name, { exact: true });
const stored = (page) =>
  page.evaluate(() =>
    localStorage.getItem("griduza.2.kampanya").replace(/"savedAt":"[^"]*"/, ""),
  );
// The whole level is played by the rules up to this turn. The page plays the rest.
async function at(page, id, steps, turn) {
  // The deep note of the victory sound is used by no other sound.
  await page.addInitScript(() => {
    window.wins = window.parties = 0;
    const { setValueAtTime } = AudioParam.prototype;
    AudioParam.prototype.setValueAtTime = function (v, t) {
      if (v === 330) window.wins++;
      return setValueAtTime.call(this, v, t);
    };
    addEventListener(
      "DOMContentLoaded",
      () =>
        document.body &&
        new MutationObserver(() => {
          const on = document.body.classList.contains("celebrate");
          if (on && !window.party) window.parties++;
          window.party = on;
        }).observe(document.body, { attributeFilter: ["class"] }),
    );
  });
  await page.goto("/icon.svg");
  await page.evaluate(
    async ({ id, steps, turn }) => {
      const { openSave } = await import("/src/save.js"),
        { levels } = await import("/src/levels.js"),
        { advance, applyCommand, createState, route, tick } =
          await import("/src/game.js"),
        // The networks belong to the maps of 1.5.22.
        { published } = await import("/tests/unit/maps.js"),
        s = createState(published.find((l) => l.id === id)),
        first = openSave();
      first.write(first.state);
      const spot = (id) => {
        const { x, y } = s.nodes.find((n) => n.id === id);
        return [x, y];
      };
      const go = (t) => {
        s.warned = s.whole = true;
        while (s.level.timed ? s.tick < t : s.stage < t) {
          s.speed = 1;
          if (s.notice) advance(s, Math.min(100, s.notice));
          else tick(s);
        }
        s.speed = 0;
      };
      for (const [t, kind, a, b, bends] of steps) {
        go(t);
        const e = s.edges.find((e) => e.from === a && e.to === b);
        let c = {
          type: kind === "cut" ? "DELETE_EDGE" : "WIDEN_LINE",
          id: e?.id,
        };
        if (kind === "fit") c = { type: "FIT_HUB", id: a, part: b };
        if (kind === "raise") c = { type: "UPGRADE_HUB", id: a };
        if (kind === "depot")
          c = { type: "PLACE_HUB", store: true, x: a, y: b };
        if (kind === "line") {
          let path = [spot(a)];
          for (const [x, y] of [...(bends ?? []), spot(b)])
            while (String(path.at(-1)) !== String([x, y])) {
              const [u, v] = path.at(-1);
              path.push([u + Math.sign(x - u), v + Math.sign(y - v)]);
            }
          if (!bends) path = route(s, a, b);
          c = { type: "BUILD_EDGE", from: a, to: b, path };
        }
        if (!applyCommand(s, c).ok) throw Error([kind, a, b].join(" "));
      }
      go(turn);
      delete s.whole;
      const data = JSON.parse(localStorage.getItem("griduza.2.kampanya")),
        i = levels.findIndex((l) => l.id === id);
      data.best = { stars: 2, spent: 60 };
      for (const l of levels.slice(1, i))
        data.levels[l.id] = { state: null, best: { stars: 2, spent: 400 } };
      data.levels[id] = { state: { ...s, level: undefined }, best: null };
      data.active = id;
      localStorage.setItem("griduza.2.kampanya", JSON.stringify(data));
    },
    { id, steps, turn },
  );
  await page.goto("/");
  await ready(page);
  await page.locator("#actions button").first().tap();
}
// A game that was running goes on by itself after the welcome.
async function go(page) {
  await page.waitForTimeout(600);
  if ((await page.locator("#play").textContent()) !== "Duraklat")
    await page.locator("#play").tap();
}
test("a lost timed level is not celebrated", async ({ page }) => {
  test.setTimeout(150000);
  const title = page.locator("#title");
  await at(page, "grand-network", nets["bir kez taşı"].steps, 96);
  await go(page);
  await expect(page.locator("#goal")).toHaveText(/^Son saniyeler/);
  await expect(title).toHaveText(/ paketsiz kaldı$/, { timeout: 40000 });
  await expect(page.locator("#crates .lost")).toHaveCount(10);
  expect(await page.evaluate(() => [window.wins, window.parties])).toEqual([
    0, 0,
  ]);
});
test("a won timed level is celebrated once", async ({ page }) => {
  test.setTimeout(150000);
  const [won] = Object.values(nets).filter((n) => n.stars === 3 && n.got >= 95);
  await at(page, "grand-network", won.steps, 96);
  await go(page);
  await expect(page.locator("#title")).toHaveText("Kampanya tamamlandı!", {
    timeout: 40000,
  });
  expect(await page.evaluate(() => [window.wins, window.parties])).toEqual([
    1, 1,
  ]);
  // A free try of a timed level never ends, so nothing may wait for its end.
  const kept = await stored(page);
  await act(page, "Ağı izle").tap();
  await page.locator("#via").tap();
  await expect(page.locator("#goal")).toHaveText("Serbest deneme");
  await page.locator("#remove").tap();
  await page.touchscreen.tap(
    ...(await page.evaluate(() => window.__stats().spots.c1)),
  );
  const cut = page.locator("dialog button").getByText(/^Sil ·/);
  await expect(page.locator("dialog")).toContainText("sonraki 20 turda");
  await cut.tap();
  await expect(page.locator("#undo")).toBeEnabled();
  expect(await stored(page)).toBe(kept);
});
test("the won network can be watched and changed without touching the result", async ({
  page,
}) => {
  test.setTimeout(150000);
  await at(
    page,
    "short-path",
    [
      [0, "line", "p1", "h1"],
      [0, "line", "h1", "c1"],
      [1, "line", "h1", "c2"],
      [1, "raise", "h1"],
      [2, "line", "p1", "c3"],
    ],
    2,
  );
  await expect(page.locator("#stage")).toHaveText("Son sevkiyat");
  await page.locator("#speed").tap();
  await expect(page.locator("#goal")).toHaveText(/^Son \d+ paket$/, {
    timeout: 20000,
  });
  const title = page.locator("#title");
  await expect(title).toHaveText("Kısa Yol tamamlandı", { timeout: 20000 });
  await expect(page.locator("#actions button").first()).toContainText(
    "Sonraki: ",
  );
  await page.waitForTimeout(400);
  const before = await stored(page),
    words = await page.locator("#content").textContent();
  await act(page, "Ağı izle").tap();
  await expect(page.locator("#step")).toHaveText("Bitirdiğin harita");
  // The cubes go on, the count stands still.
  const total = await page.locator("#progress").textContent();
  await page.screenshot({ path: "test-results/watch.png" });
  await page.locator("#via").tap();
  await expect(page.locator("#goal")).toHaveText("Serbest deneme");
  const credits = page.locator("#credits"),
    left = Number(await credits.textContent());
  await page.locator("#play").tap();
  await page.waitForTimeout(4000);
  await expect(page.locator("dialog")).toBeHidden();
  await page.screenshot({ path: "test-results/free.png" });
  await page.locator("#play").tap();
  // Taking a line away pays back as ever, and only here.
  await page.locator("#remove").tap();
  const cell = await page.evaluate(async () => {
    const d = JSON.parse(localStorage.getItem("griduza.2.kampanya")),
      { path } = d.levels["short-path"].state.edges[3];
    return window.__stats().spots["tile" + path[path.length >> 1]];
  });
  await page.touchscreen.tap(...cell);
  await page
    .locator("dialog button")
    .getByText(/^Sil ·/)
    .first()
    .tap();
  await expect
    .poll(async () => Number(await credits.textContent()))
    .toBeGreaterThan(left);
  expect(await stored(page)).toBe(before);
  await page.locator("#leave").tap();
  await expect(title).toHaveText("Kısa Yol tamamlandı");
  expect(await page.locator("#content").textContent()).toBe(words);
  await expect(page.locator("#progress")).toHaveText(total);
  expect(await stored(page)).toBe(before);
  // Closing the page in the middle of it leaves the result as it was.
  await page.waitForTimeout(400);
  await act(page, "Ağı izle").tap();
  await page.locator("#via").tap();
  await expect(page.locator("#goal")).toHaveText("Serbest deneme");
  await page.reload();
  await ready(page);
  expect(await stored(page)).toBe(before);
});
test("a city that has just opened is not said to have been served", async ({
  page,
}) => {
  test.setTimeout(150000);
  await at(
    page,
    "harbour",
    [
      [0, "line", "p1", "h1"],
      [0, "line", "h1", "c1"],
    ],
    42,
  );
  await page.evaluate(() => {
    window.said = [];
    new MutationObserver((list) => {
      for (const { addedNodes } of list)
        for (const el of addedNodes) window.said.push(el.textContent);
    }).observe(document.body, { childList: true, subtree: true });
  });
  await go(page);
  await expect(page.locator("#step")).toHaveText("Antakya açıldı", {
    timeout: 40000,
  });
  await page.waitForTimeout(500);
  expect(
    await page.evaluate(() =>
      window.said.filter((t) => t?.includes("ilk paketini aldı")),
    ),
  ).toEqual([]);
});
