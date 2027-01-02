import fs from "node:fs";
import { expect, test } from "@playwright/test";
import { knownMaps } from "./maps.js";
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
  networks = { ...third, ...fourth },
  waves = JSON.parse(
    fs.readFileSync(new URL("../unit/waves.json", import.meta.url)),
  );
const ready = (page) =>
  page.waitForFunction(() => window.__stats?.().calls > 0);
const act = (page, name) => page.locator("dialog button").getByText(name);
// Every level before `id` is finished. `id` stands at this turn, built in these steps.
// They belong to the known waves. With `today` the level has those it has now.
async function at(
  page,
  id,
  steps = [],
  turn = 0,
  skip,
  { today, won, ...more } = {},
) {
  if (!today) await knownMaps(page);
  await page.goto("/");
  await ready(page);
  // No game runs behind this page, so none writes its own state on the way out.
  await page.goto("/icon.svg");
  await page.evaluate(
    async ({ id, steps, turn, skip, won, more }) => {
      const { openSave } = await import("/src/save.js"),
        { levels } = await import("/src/levels.js"),
        { applyCommand, createState, tick } = await import("/src/game.js"),
        { command } = await import("/tests/unit/maps.js");
      while (openSave().state.levelId !== (won ?? id)) {
        const save = openSave(),
          i = levels.findIndex((l) => l.id === save.state.levelId);
        if (save.state.levelId === skip) save.openAll();
        else save.best = { stars: 2, spent: 400 };
        if (!save.select(levels[i + 1].id, save.state)) throw Error("select");
      }
      // Back from a later level that is won as well.
      if (won) {
        const save = openSave();
        save.best = { stars: 2, spent: 400 };
        if (!save.select(id, save.state)) throw Error("select");
      }
      const save = openSave(),
        s = save.state,
        until = (t) => {
          // The pause and the end of a net that loses come after the page opens.
          s.warned = s.whole = true;
          while (s.tick < t) {
            s.speed = 1;
            tick(s);
          }
          s.speed = 0;
        };
      // A finished level starts again.
      if (s.completed) Object.assign(s, createState(s.level));
      for (const step of steps) {
        until(step[0]);
        if (!applyCommand(s, command(s, step)).ok) throw Error(step.join(" "));
      }
      until(turn);
      delete s.whole;
      Object.assign(s, more);
      if (!save.write(s)) throw Error("write");
    },
    { id, steps, turn, skip, won, more },
  );
  await page.goto("/");
  await ready(page);
  await page.locator("#actions button").first().tap();
}
// Plays to the end. The clock waits at every new stage, and on a slow computer
// the last turns may be over before the tap.
async function finish(page) {
  const play = page.locator("#play"),
    end = page.locator("dialog");
  while (!(await end.isVisible())) {
    if ((await play.textContent()) !== "Duraklat")
      await play.tap({ timeout: 2000 }).catch(() => {});
    await page.waitForTimeout(200);
  }
}
test("a boat says on the board when it sails and what waits for it", async ({
  page,
}) => {
  await at(page, "last-ferry", networks["last-ferry"]["17'nin ağı"].steps, 7);
  const sign = page.locator(".trip");
  await expect(sign).toHaveCount(1);
  if ((await page.locator("#play").textContent()) === "Duraklat")
    await page.locator("#play").tap();
  // A place for every package the boat takes, and the words for a screen reader.
  await expect(sign.locator("u")).toHaveCount(8);
  await expect(sign).toHaveAttribute("aria-label", /\d\/8 paket$/);
});
test("a line can be widened on a small screen with its gain in sight", async ({
  page,
}) => {
  await at(page, "rush-hour", networks["rush-hour"]["iki hat"].steps);
  const credits = page.locator("#credits"),
    before = Number(await credits.textContent());
  await page.waitForTimeout(500);
  // The middle of the line, away from every building.
  const spot = await page.evaluate(() => window.__stats().spots["tile5,11"]);
  await page.touchscreen.tap(...spot);
  const pay = act(page, "Hattı genişlet · 28 kredi"),
    offer = page.locator(".pick [aria-pressed=true] .more");
  await expect(offer).toHaveText("+37 paket");
  await expect(page.locator("#label-c1.gain")).toContainText("+37");
  await expect(credits).toHaveText(String(before));
  await expect(offer).toBeInViewport({ ratio: 1 });
  await pay.tap();
  await expect(page.locator("dialog")).toBeHidden();
  await expect(credits).toHaveText(String(before - 28));
});
test("a hub without a free way out opens its card at the first tap", async ({
  page,
}) => {
  await at(page, "one-port", networks["one-port"].geniş.steps, 20);
  const dialog = page.locator("dialog"),
    touch = async (id) => {
      await page.waitForTimeout(400);
      const b = await page.locator("#label-" + id).boundingBox();
      await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
    };
  if ((await page.locator("#play").textContent()) === "Duraklat")
    await page.locator("#play").tap();
  // A city opens its card, another factory is picked for its own line.
  await touch("h1");
  await expect(page.locator("#title")).toHaveText("Cenova Limanı");
  await act(page, "Vazgeç").tap();
  await touch("c1");
  await expect(dialog).toContainText("Milano");
  await act(page, "Kapat").tap();
  await touch("p3");
  await expect(page.locator("#hint")).toContainText("Parma fabrikası seçildi");
  await touch("p2");
  await expect(page.locator("#hint")).toContainText("Spezia fabrikası seçildi");
  // A building is no line to delete, so its card opens and the tool goes back.
  // The name of the harbour hides a line. It still means the harbour.
  for (const [id, name, leave] of [
    ["c2", "Torino", "Kapat"],
    ["h1", "Cenova Limanı", "Vazgeç"],
  ]) {
    await page.locator("#remove").tap();
    await expect(page.locator("#remove")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await touch(id);
    await expect(page.locator("#title")).toHaveText(name);
    await act(page, leave).tap();
    await expect(dialog).toBeHidden();
  }
  await expect(page.locator("#build")).toHaveAttribute("aria-pressed", "true");
});
test("the card of a city without a line leads to one", async ({ page }) => {
  await at(page, "one-port");
  const credits = page.locator("#credits"),
    before = await credits.textContent(),
    touch = async (id) => {
      await page.waitForTimeout(400);
      const b = await page.locator("#label-" + id).boundingBox();
      await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
    };
  await touch("c1");
  await expect(page.locator("dialog")).toContainText("hattı yok");
  await act(page, "Hat çiz").tap();
  await expect(page.locator("#hint")).toContainText("Milano seçildi");
  await touch("p3");
  await expect(page.locator("#step")).toContainText("Parma fabrikası → Milano");
  await expect(credits).toHaveText(before);
  await page.locator("#confirm").tap();
  await expect(credits).not.toHaveText(before);
});
test("a finger that passes over a city on its way does not draw into it", async ({
  page,
}) => {
  const net = networks["shared-factory"]["vapur ve kara"].steps;
  await at(page, "shared-factory", net.slice(0, 3));
  const credits = page.locator("#credits");
  await expect(credits).toHaveText("82");
  await page.waitForTimeout(500);
  // Along the row in front of Jondal, over its roof, to the city behind it.
  const way = await page.evaluate(
    (ids) => ids.map((id) => window.__stats().spots[id]),
    ["p2", "tile16,16", "tile13,16", "c3", "tile9,16", "tile5,16", "c2"],
  );
  await page.mouse.move(...way[0]);
  await page.mouse.down();
  for (const p of way.slice(1)) await page.mouse.move(...p, { steps: 6 });
  await page.mouse.up();
  await expect(credits).toHaveText("56");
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
  // The maps of the region lead to the list as well.
  await page.locator(".tour button").last().tap();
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
  await expect(page.locator("#purpose")).toContainText(/\S+ \S+/);
});
test("finishing region four with a skipped map leaves the campaign open", async ({
  page,
}) => {
  await at(
    page,
    "grand-network",
    networks["grand-network"]["vapur + geniş Bursa"].steps,
    108,
    "intro",
  );
  await finish(page);
  await expect(page.locator("#title")).toHaveText("Dördüncü bölge tamamlandı");
  await expect(page.locator(".finale b")).toContainText("31/32");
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
test("a loss shows its place on the map, and every short city its own", async ({
  page,
}) => {
  test.setTimeout(60000);
  await at(page, "one-port", networks["one-port"].geniş.steps, 81);
  const dialog = page.locator("dialog"),
    title = page.locator("#title"),
    saved = () =>
      page.evaluate(() => JSON.stringify(Object.entries(localStorage)));
  await finish(page);
  await expect(title).toHaveText("Milano paketsiz kaldı", { timeout: 30000 });
  // All crates are broken, and the sign stands at the port that held Milan back.
  await expect(page.locator("#crates .lost")).toHaveCount(10);
  await expect(page.locator(".sign.cause .exit")).toHaveCount(1);
  // Two places for what leaves the port, two red ones for what was missing.
  await expect(dialog.locator(".trouble")).toHaveAttribute(
    "aria-label",
    "Cenova Limanı her tur en fazla 2 paket gönderiyor. 4 gerekiyordu. Ek kapı kurmayı dene.",
  );
  await expect(dialog.locator(".trouble u")).toHaveCount(4);
  await expect(dialog.locator(".trouble u.lost")).toHaveCount(2);
  await expect(dialog.locator(".help")).toHaveText("Ek kapı");
  for (const text of ["Baştan dene", "Haritaya bak"])
    await expect(act(page, text)).toBeInViewport({ ratio: 1 });
  const credits = await page.locator("#credits").textContent(),
    before = await saved();
  // The port and the city stand above the card, with the lines between them.
  const top = (await dialog.boundingBox()).y;
  for (const id of ["h1", "c1"]) {
    const label = await page.locator("#label-" + id).boundingBox();
    expect(label.y + label.height).toBeLessThan(top);
  }
  await expect(page.locator("#label-h1")).toHaveClass(/match/);
  expect(await page.evaluate(() => window.__stats().traced)).toBe(2);
  // Looking built nothing and wrote nothing.
  expect(await saved()).toBe(before);
  await expect(page.locator("#credits")).toHaveText(credits);
  await page.waitForTimeout(400);
  await act(page, "Baştan dene").tap();
  await expect(dialog).toBeHidden();
  await expect(page.locator(".sign.cause")).toHaveCount(0);
  await expect(page.locator("#credits")).toHaveText("170");
});
test("a cell comes as near on the biggest map as on the smallest, up to its corners", async ({
  page,
}) => {
  const spots = () => page.evaluate(() => window.__stats().spots),
    cell = async () => {
      const at = await spots();
      return Math.hypot(
        at["tile6,5"][0] - at["tile5,5"][0],
        at["tile6,5"][1] - at["tile5,5"][1],
      );
    },
    nearer = async () => {
      for (let i = 0; i < 16; i++) await page.mouse.wheel(0, -200);
      await page.waitForTimeout(300);
    };
  await page.goto("/");
  await ready(page);
  await page.locator("#actions button").first().tap();
  await page.mouse.move(160, 300);
  await nearer();
  const small = await cell();
  await at(page, "grand-network");
  // The whole board is the smallest a cell gets.
  await page.locator("#fit").tap();
  await page.waitForTimeout(300);
  const far = await cell(),
    // What lies under the fingers stays there.
    [x, y] = (await spots())["tile5,5"];
  await page.mouse.move(x, y);
  await nearer();
  const near = await spots(),
    // The browser reports the pointer in whole pixels, so the zoom is around those.
    grown = (await cell()) / far,
    stays = (v) => Math.floor(v) + (v % 1) * grown;
  expect(await cell()).toBeCloseTo(small, 0);
  expect(small).toBeGreaterThan(far * 3);
  expect(
    Math.hypot(
      near["tile5,5"][0] - stays(x + 1e-6),
      near["tile5,5"][1] - stays(y + 1e-6),
    ),
  ).toBeLessThan(2);
  await page.screenshot({ path: "test-results/near-32.png" });
  for (let i = 0; i < 6; i++) {
    await page.mouse.move(160, 230);
    await page.mouse.down();
    await page.mouse.move(160, 400, { steps: 4 });
    await page.mouse.up();
  }
  const [u, v] = (await spots())["tile1,1"];
  expect(u).toBeGreaterThan(0);
  expect(u).toBeLessThan(320);
  expect(v).toBeGreaterThan(100);
  expect(v).toBeLessThan(440);
});
// Everything that is stored, without the moment it was written.
const stored = (page) =>
  page.evaluate(() =>
    JSON.stringify({
      ...JSON.parse(localStorage.getItem("griduza.2.kampanya")),
      savedAt: 0,
    }),
  );
// Plays the rest at double speed.
async function rush(page) {
  const speed = page.locator("#speed");
  if ((await speed.textContent()) !== "2×") await speed.tap();
  await finish(page);
}
test("a lost period is played again with one other decision", async ({
  page,
}) => {
  test.setTimeout(120000);
  // One turn before the fair begins, so its start is really seen by this page.
  await at(page, "one-port", networks["one-port"].geniş.steps, 29);
  const dialog = page.locator("dialog"),
    title = page.locator("#title"),
    credits = page.locator("#credits"),
    lost = "Milano paketsiz kaldı";
  await rush(page);
  await expect(title).toHaveText(lost, { timeout: 50000 });
  await page.waitForTimeout(400);
  const before = await stored(page),
    text = await dialog.textContent();
  await expect(act(page, "2. aşamadan dene")).toBeInViewport({ ratio: 1 });
  await act(page, "2. aşamadan dene").tap();
  await expect(dialog).toBeHidden();
  await expect(page.locator("#hint")).toContainText("Kaydın değişmez");
  // The crate that broke in the first stage stays broken.
  await expect(page.locator("#crates .lost")).toHaveCount(1);
  await expect(page.locator("#play")).toHaveText("Başlat");
  await expect(credits).toHaveText("54");
  await expect(page.locator("#undo")).toBeDisabled();
  await expect(page.locator("#leave")).toBeInViewport({ ratio: 1 });
  // The port gets its door for the usual price, and the week goes on.
  await page.waitForTimeout(400);
  const port = await page.locator("#label-h1").boundingBox();
  await page.touchscreen.tap(port.x + port.width / 2, port.y + port.height / 2);
  await page.waitForTimeout(400);
  await act(page, "Ek kapı").tap();
  await act(page, "Kur · 12 kredi").tap();
  await expect(credits).toHaveText("42");
  await rush(page);
  await expect(title).toHaveText("Bu kez daha uzağa gittin", {
    timeout: 50000,
  });
  // Both ways to the cup, one above the other.
  const ways = dialog.locator(".course .meter > div");
  await expect(ways).toHaveCount(2);
  const [was, now] = await ways.evaluateAll((all) =>
    all.map((el) => parseFloat(el.style.width)),
  );
  expect(now).toBeGreaterThan(was);
  for (const name of ["Yeni bir deneme", "Sonuca dön", "Haritaya bak"])
    await expect(act(page, name)).toBeInViewport({ ratio: 1 });
  expect(await stored(page)).toBe(before);
  // A second try begins with the same credits. The way back shows the same words.
  await page.waitForTimeout(400);
  await act(page, "Yeni bir deneme").tap();
  await expect(credits).toHaveText("54");
  await page.locator("#leave").tap();
  await expect(title).toHaveText(lost);
  expect(await dialog.textContent()).toBe(text);
  expect(await stored(page)).toBe(before);
  // A trial is gone with the page, and so are the starts it could begin from.
  await page.waitForTimeout(400);
  await act(page, "2. aşamadan dene").tap();
  await page.reload();
  await ready(page);
  expect(await stored(page)).toBe(before);
});
test("a trial that meets the last target gives no star and no finale", async ({
  page,
}) => {
  test.setTimeout(120000);
  const { steps } = networks["grand-network"]["bir kez taşı"];
  await at(page, "grand-network", steps, 89);
  const dialog = page.locator("dialog"),
    title = page.locator("#title");
  await rush(page);
  await expect(title).toHaveText(/ paketsiz kaldı$/, { timeout: 40000 });
  await page.waitForTimeout(400);
  const before = await stored(page);
  await act(page, "aşamadan dene").tap();
  await page.waitForTimeout(400);
  const line = await page.evaluate(() => window.__stats().spots["tile8,5"]);
  await page.touchscreen.tap(...line);
  await act(page, "Hattı genişlet").tap();
  await rush(page);
  await expect(title).toHaveText("Bu ağ kupaya ulaştı", { timeout: 40000 });
  await expect(dialog).toContainText("Kaydın değişmedi.");
  await expect(dialog.locator(".rating, .tour")).toHaveCount(0);
  await expect(act(page, "Baştan oyna")).toBeInViewport({ ratio: 1 });
  expect(await stored(page)).toBe(before);
  await page.waitForTimeout(400);
  await act(page, "Baştan oyna").tap();
  await expect(dialog).toBeHidden();
  await expect(page.locator("#credits")).toHaveText("200");
  await expect(page.locator("#leave")).toBeHidden();
  // From here on the game is stored again.
  await page.locator("#play").tap();
  await expect.poll(() => stored(page), { timeout: 15000 }).not.toBe(before);
});
test("a wider line that brings nothing names the store that holds it back", async ({
  page,
}) => {
  await at(page, "one-port", networks["one-port"].geniş.steps.slice(0, 4));
  const dialog = page.locator("dialog"),
    credits = page.locator("#credits"),
    before = Number(await credits.textContent());
  // The camera comes to rest first.
  let was, now;
  do {
    was = now;
    await page.waitForTimeout(500);
    now = await page.evaluate(() => String(window.__stats().spots.c1));
  } while (now !== was);
  // The cell of the line that lies farthest from every name. Where the names go is up
  // to the moment, and a tap on one of them picks the building.
  const spot = await page.evaluate(() => {
    const names = [...document.querySelectorAll("#markers > *")].map((el) =>
        el.getBoundingClientRect(),
      ),
      room = ([x, y]) =>
        Math.min(
          ...names.map((r) =>
            Math.hypot(
              Math.max(r.left - x, 0, x - r.right),
              Math.max(r.top - y, 0, y - r.bottom),
            ),
          ),
        );
    return [6, 7, 8, 9, 10, 11]
      .map((y) => window.__stats().spots["tile15," + y])
      .sort((a, b) => room(b) - room(a))[0];
  });
  await page.touchscreen.tap(...spot);
  await expect(dialog).toContainText("Cenova Limanı → Milano");
  await expect(dialog.locator(".held")).toContainText(
    /^Genişletmek boşa gider\. Sorun Cenova Limanı çıkışında\. Ek kapı bölüm sonuna dek \d+ paket getirir\.$/,
  );
  await expect(dialog.locator(".held")).toBeInViewport({ ratio: 1 });
  // It stays the player's money: the wider line can still be paid for.
  await expect(act(page, "Hattı genişlet · 28 kredi")).toBeEnabled();
  await act(page, "Cenova Limanı").tap();
  // The door, what it brings, its price and the port itself, all in sight.
  await expect(act(page, "Ek kapı")).toBeVisible();
  await expect(dialog.locator(".pick [aria-pressed=true]")).toContainText(
    "Ek kapı",
  );
  const pay = act(page, "Kur · 12 kredi");
  await expect(dialog.locator(".aim")).toContainText("Milano +");
  for (const el of [dialog.locator(".aim"), pay])
    await expect(el).toBeInViewport({ ratio: 1 });
  const label = await page.locator("#label-h1").boundingBox();
  expect(label.y + label.height).toBeLessThan((await dialog.boundingBox()).y);
  expect(await page.evaluate(() => window.__stats().traced)).toBe(2);
  // Nothing is paid by looking.
  await expect(credits).toHaveText(String(before));
  await page.waitForTimeout(400);
  await pay.tap();
  await expect(credits).toHaveText(String(before - 12));
  expect(await page.evaluate(() => window.__stats().traced)).toBe(0);
});
test("the card of a city leads to its line, and a sale tells what it costs", async ({
  page,
}) => {
  // One free cell lies between the depot and the city, too little for a finger.
  const { steps } = networks["double-peak"]["depo kuzey + yedek"];
  await at(page, "double-peak", [...steps.slice(0, 3), steps.at(-1)], 3);
  const dialog = page.locator("dialog"),
    credits = page.locator("#credits");
  if ((await page.locator("#play").textContent()) === "Duraklat")
    await page.locator("#play").tap();
  await page.waitForTimeout(400);
  const { x, y, width, height } = await page.locator("#label-c1").boundingBox();
  await page.touchscreen.tap(x + width / 2, y + height / 2);
  await page.waitForTimeout(400);
  await act(page, "← Depo").tap();
  await expect(page.locator("#title")).toHaveText("Depo → Toronto");
  await expect(act(page, "Hattı genişlet · 4 kredi")).toBeInViewport({
    ratio: 1,
  });
  const before = await credits.textContent();
  await page.waitForTimeout(400);
  await act(page, "Hattı sil").tap();
  await expect(dialog).toContainText(
    /Yerine hat çizmezsen bölüm sonuna kadar Toronto\s−\d+ paket\./,
  );
  await expect(act(page, "Silmeden dene")).toHaveCount(0);
  await act(page, "Vazgeç").tap();
  await expect(credits).toHaveText(before);
});
test("one choice at night saves a city, and the result names it", async ({
  page,
}) => {
  test.setTimeout(150000);
  await at(page, "night-hub", networks["night-hub"]["kapı"].steps, 39);
  const dialog = page.locator("dialog"),
    title = page.locator("#title");
  await rush(page);
  await expect(title).toHaveText(/paketsiz kaldı$/, { timeout: 50000 });
  await page.waitForTimeout(400);
  const before = await stored(page);
  await act(page, "2. aşamadan dene").tap();
  await page.waitForTimeout(500);
  // The line to İskenderiye goes first now. Its next parcel carries the choice.
  const spot = await page.evaluate(() => window.__stats().spots["tile14,7"]);
  await page.touchscreen.tap(...spot);
  await act(page, /^Önce İskenderiye\s· ücretsiz/).tap();
  await expect(page.locator(".prior")).toHaveCount(1);
  await rush(page);
  await expect(title).toHaveText("Bu ağ kupaya ulaştı", { timeout: 50000 });
  await expect(dialog.locator(".course")).toHaveCount(2);
  expect(await stored(page)).toBe(before);
});
test("a won night can be tried again and writes nothing", async ({ page }) => {
  test.setTimeout(150000);
  const net = networks["night-hub"]["kapı + ana depo"].steps;
  await at(page, "night-hub", net, 39);
  const dialog = page.locator("dialog"),
    title = page.locator("#title"),
    night = act(page, "Geceyi yeniden dene");
  await rush(page);
  await expect(title).toHaveText("Gece Merkezi tamamlandı", {
    timeout: 50000,
  });
  await expect(night).toBeInViewport({ ratio: 1 });
  await page.waitForTimeout(400);
  const before = await stored(page);
  await night.tap();
  await expect(dialog).toBeHidden();
  await expect(page.locator("#hint")).toContainText("Kaydın değişmez");
  await expect(page.locator("body")).toHaveClass(/after-dark/);
  // Without its line İskenderiye breaks the crates that are left.
  const cut = await page.evaluate(() => window.__stats().spots["tile14,7"]);
  await page.waitForTimeout(400);
  await page.touchscreen.tap(...cut);
  await act(page, "Hattı sil").tap();
  await dialog.getByRole("button", { name: /^Sil( ·|$)/ }).tap();
  await rush(page);
  await expect(title).toHaveText("Bu kez daha erken bitti", {
    timeout: 50000,
  });
  // The first result is the one that counts, so it leads.
  await expect(act(page, "Baştan oyna")).toHaveCount(0);
  expect(await stored(page)).toBe(before);
  await act(page, "Sonuca dön").tap();
  await expect(title).toHaveText("Gece Merkezi tamamlandı");
});
test("ten crates, the stage and the cup fit one narrow bar", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await at(page, "night-hub", networks["night-hub"]["kapı"].steps, 41);
  const crates = await page.locator("#crates u").evaluateAll((all) =>
      all.map((el) => {
        const { left, right, top, width, height } = el.getBoundingClientRect();
        return { left, right, top: Math.round(top), width, height };
      }),
    ),
    plan = page.locator("#plan"),
    box = await plan.boundingBox();
  expect(crates).toHaveLength(10);
  expect(new Set(crates.map((c) => c.top)).size).toBe(1);
  for (const c of crates) expect(c.width).toBeGreaterThan(13);
  expect(crates.at(-1).right).toBeLessThanOrEqual(box.x);
  await expect(plan).toHaveAttribute("data-now", "2/3");
  // The cup at the end is inside the panel and the screen.
  const meter = await page.locator("section .meter").boundingBox();
  expect(meter.x + meter.width + 14).toBeLessThanOrEqual(320);
  await plan.tap();
  await expect(page.locator("#title")).toHaveText("Aşamalar");
});
test("the card of a boat shows its load first and never leads to a sale", async ({
  page,
}) => {
  await at(page, "last-ferry", networks["last-ferry"]["17'nin ağı"].steps, 7);
  if ((await page.locator("#play").textContent()) === "Duraklat")
    await page.locator("#play").tap();
  await page.waitForTimeout(500);
  const wet = JSON.parse(
      fs.readFileSync(
        new URL("../../src/levels/last-ferry.json", import.meta.url),
      ),
    ).ferry.cells,
    spots = await page.evaluate(() => window.__stats().spots),
    card = page.locator(".berth");
  for (const q of wet) {
    await page.touchscreen.tap(...spots["tile" + q]);
    await page.waitForTimeout(300);
    if (await card.isVisible()) break;
  }
  await expect(card.locator("u")).toHaveCount(8);
  await expect(card).toHaveAttribute("aria-label", /\d\/8 paket bekliyor$/);
  await expect(page.locator("#actions .primary")).not.toHaveText("Hattı sil");
});
test("the nearest missing star is two taps from the level list", async ({
  page,
}) => {
  // Every finished level cost 400, so the highest limit is the nearest one.
  await at(page, "grand-network");
  await page.locator("#menu").tap();
  await act(page, "Bölümler").tap();
  const near = page.locator(".near"),
    again = act(page, "Yeniden oyna");
  await expect(near).toContainText(/^\d+ · .+Sonraki yıldız için \d+ kredi/);
  await expect(near).toBeInViewport({ ratio: 1 });
  const number = (await near.textContent()).split(" ")[0];
  await near.tap();
  const picked = page.locator(".levels [data-id][aria-pressed=true]");
  await expect(picked).toContainText(number);
  await expect(picked).toBeInViewport();
  await expect(near).toHaveCount(0);
  // Nothing has been started again yet.
  await expect(page.locator("dialog")).toBeVisible();
  await expect(again).toBeInViewport({ ratio: 1 });
  await page.waitForTimeout(400);
  await again.tap();
  await expect(page.locator("dialog")).toBeHidden();
});
for (const id of [
  "balanced",
  "harvest",
  "night-shift",
  "two-gates",
  "first-ferry",
  ...Object.keys(networks),
])
  test(id + " fits a small screen and asks one question", async ({ page }) => {
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await at(page, id, [], 0, null, { today: true });
    const goal = page.locator("#purpose");
    await expect(goal).toContainText(/\S+ \S+/);
    await expect(goal).toBeInViewport({ ratio: 1 });
    await page.waitForTimeout(600);
    for (const label of await page.locator("[id^=label-]:visible").all()) {
      const { x, width } = await label.boundingBox();
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x + width).toBeLessThanOrEqual(320);
    }
    expect(errors).toEqual([]);
  });
test("five taps on the name open every level, five more lock them", async ({
  page,
}) => {
  await page.goto("/");
  await ready(page);
  const five = async (logo) => {
      for (let i = 0; i < 5; i++) await logo.tap();
    },
    last = page.locator('[data-id="grand-network"]');
  await expect(page.locator("#opening")).toHaveCount(0);
  await five(page.locator("dialog img"));
  await expect(page.locator(".chosen")).toContainText("Bütün bölümler açık");
  await act(page, "Geri").tap();
  await page.reload();
  await ready(page);
  await page.waitForTimeout(400);
  await act(page, "Bölümler").tap();
  await page.locator("dialog button").getByText("4. bölge").tap();
  await expect(last).toContainText("Yeni");
  await last.tap();
  await expect(page.locator("#stage")).toHaveText("Aşama 1/11");
  // The same inside the game, where the open level stays open.
  await five(page.locator(".brand"));
  await expect(page.locator(".chosen")).toContainText("yine sırayla");
  await expect(page.locator('[data-id="last-prep"]')).toBeDisabled();
});
test("a swipe across closed ground is answered with the open way, unpaid", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await at(page, "harvest");
  await page.waitForTimeout(900);
  const { spots } = await page.evaluate(() => window.__stats()),
    credits = page.locator("#credits"),
    had = await credits.textContent();
  // Closed ground lies between the far mill and the hub.
  await page.mouse.move(...spots.p2);
  await page.mouse.down();
  await page.mouse.move(...spots.h1, { steps: 14 });
  await page.mouse.up();
  await expect(page.locator("#step")).toContainText("Uzak değirmen → Merkez");
  // Nothing is paid by the lift. One tap builds it, as after two taps.
  await expect(credits).toHaveText(had);
  await page.locator("#confirm").tap();
  await expect(credits).toHaveText(String(had - 50));
  expect(errors).toEqual([]);
});
test("a swipe may end on a name or begin at the city, and is offered unpaid", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 740 });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await at(page, "two-metros");
  await page.waitForTimeout(900);
  const credits = page.locator("#credits"),
    had = await credits.textContent(),
    name = async (id, down = 0) => {
      const b = await page.locator("#label-" + id).boundingBox();
      return [b.x + b.width / 2, b.y + b.height / 2 + down];
    },
    { spots } = await page.evaluate(() => window.__stats());
  // The strip between a name and its roof belongs to the building as well.
  for (const [from, to, line] of [
    [spots.p2, await name("c2"), "Yokosuka fabrikası → Yokohama"],
    [spots.p2, await name("c1", 17), "Yokosuka fabrikası → Tokyo"],
    [spots.c2, spots.p2, "Yokosuka fabrikası → Yokohama"],
  ]) {
    await page.mouse.move(...from);
    await page.mouse.down();
    await page.mouse.move(...to, { steps: 12 });
    await page.mouse.up();
    await expect(page.locator("#step")).toContainText(line);
    await expect(credits).toHaveText(had);
    await page.locator("#cancel").tap();
  }
  expect(errors).toEqual([]);
});
// Three stars on every level. The last network of this one was built in these steps.
async function crowned(page, id, steps, missing, today) {
  await at(page, id, steps, 0, undefined, { today });
  await page.goto("/icon.svg");
  await page.evaluate(
    async ({ id, missing }) => {
      const { openSave } = await import("/src/save.js"),
        { levels } = await import("/src/levels.js"),
        { tick } = await import("/src/game.js"),
        save = openSave(),
        s = save.state;
      while (id !== missing && !s.completed) {
        s.speed = 1;
        tick(s);
      }
      save.write(s);
      const data = JSON.parse(localStorage["griduza.2.kampanya"]);
      for (const l of levels) {
        const best = l.id === missing ? null : { stars: 3, spent: 30 };
        data.levels[l.id] = { state: null, ...data.levels[l.id], best };
      }
      localStorage["griduza.2.kampanya"] = JSON.stringify(data);
    },
    { id, missing },
  );
  await page.goto("/");
  await ready(page);
}
const kept = (page, id) =>
  page.evaluate((id) => {
    const { state, best } = JSON.parse(localStorage["griduza.2.kampanya"])
      .levels[id];
    return { best, lines: state.edges.length, tick: state.tick };
  }, id);
for (const [id, name, turns, title] of [
  ["last-ferry", "17'nin ağı", 109, "18. Son Vapur · Sonuç"],
  ["one-port", "geniş", 84, "28. Tek Liman · Sonuç"],
])
  test(
    "a loss is still there after the game was closed: " + id,
    async ({ page }) => {
      await at(page, id, networks[id][name].steps, turns);
      await finish(page);
      const heading = page.locator("#title"),
        content = page.locator("#content"),
        on = page.locator("#actions button").first();
      await expect(heading).toContainText("paketsiz kaldı");
      const told = await content.innerText(),
        first = await kept(page, id);
      // Twice, as a look at the result must not use it up.
      for (let i = 0; i < 2; i++) {
        await page.reload();
        await ready(page);
        await expect(on).toContainText(title);
        await on.tap();
        await expect(heading).toContainText("paketsiz kaldı");
        expect(await content.innerText()).toBe(told);
      }
      expect(await kept(page, id)).toEqual(first);
      expect(first.best).toBeNull();
      // The starts of the periods went with the page, so none is made up.
      await expect(act(page, "aşamadan dene")).toHaveCount(0);
      await act(page, "Bölümler").tap();
      const next = page.locator(".levels .shut");
      await expect(next.first()).toBeDisabled();
      await act(page, "Geri").tap();
      await act(page, "Baştan dene").tap();
      await expect(page.locator("dialog")).toBeHidden();
      await expect(page.locator("#crates .lost")).toHaveCount(0);
    },
  );
test("a win whose card was never seen is kept once", async ({ page }) => {
  await at(page, "last-ferry", networks["last-ferry"]["stok"].steps, 90);
  // Ends the level in the save alone, like a page closed at the last delivery.
  await page.goto("/icon.svg");
  await page.evaluate(async () => {
    const { openSave } = await import("/src/save.js"),
      { tick } = await import("/src/game.js"),
      save = openSave();
    while (!save.state.completed) {
      save.state.speed = 1;
      tick(save.state);
    }
    save.write(save.state);
  });
  await page.goto("/");
  await ready(page);
  expect((await kept(page, "last-ferry")).best).toBeNull();
  const on = page.locator("#actions button").first();
  await expect(on).toContainText("Son Vapur · Sonuç");
  await on.tap();
  await expect(page.locator("#title")).toHaveText("Son Vapur tamamlandı");
  expect((await kept(page, "last-ferry")).best).toEqual({
    stars: 3,
    spent: 92,
  });
  await page.reload();
  await ready(page);
  await expect(on).toContainText("19. Dağ Yolu");
});
test("with every star earned a map offers another way and follows it", async ({
  page,
}) => {
  await crowned(
    page,
    "last-ferry",
    waves["last-ferry"]["depo"].steps,
    undefined,
    true,
  );
  await act(page, "Bölümler").tap();
  const near = page.locator(".near"),
    chosen = page.locator(".chosen"),
    purpose = page.locator("#purpose");
  await expect(near).toContainText("18 · Son Vapur");
  await expect(near).toContainText("Van’a vapur kullanmadan ulaş.");
  await near.tap();
  await expect(chosen).toContainText("Ek hedef · Van’a vapur kullanmadan ulaş");
  await act(page, "Yeniden oyna").tap();
  await expect(purpose).toContainText("Van’a vapur kullanmadan ulaş.");
  await expect(purpose).toContainText("○ Ek hedef · Van hattı yok.");
  await expect(page.locator("#label-c1")).toHaveClass(/match/);
  await page.screenshot({ path: "test-results/other-way.png" });
  // It can be left, and stays left on the next try.
  await page.locator("#plan").tap();
  await page.getByText("Takibi bırak").tap();
  await expect(purpose).not.toContainText("Ek hedef");
  await expect(purpose).toContainText("En iyi sonucun ★★★");
});
test("the last win that was missing ends the campaign on level 4", async ({
  page,
}) => {
  await crowned(page, "tight-network", [], "tight-network");
  await page.goto("/icon.svg");
  // The known network of the level, played up to its last turn.
  await page.evaluate(async () => {
    const { openSave } = await import("/src/save.js"),
      { advance, applyCommand, createState, tick } =
        await import("/src/game.js"),
      steps = [
        [0, "p1", "h1"],
        [0, "h1", "c1", [5, 2]],
        [0, "p1", "c2", [1, 5]],
        [0, "p2", "h2"],
        [0, "h2", "c3"],
        [1, "-p1", "c2"],
        [1, "p2", "c2", [1, 5]],
        [2, "h2", "c4"],
        [2, "+h2"],
      ],
      save = openSave(),
      play = (s, turns) => {
        const left = [...steps];
        for (let i = 0; i < turns && !s.completed; i++) {
          while (left.length && s.stage === left[0][0] && !s.notice) {
            const [, a, b, corner] = left.shift(),
              at = (id) => s.nodes.find((n) => n.id === id),
              bare = a.replace(/^[-+]/, ""),
              path = [[at(bare).x, at(bare).y]];
            if (b)
              for (const [x, y] of [corner, [at(b).x, at(b).y]].filter(Boolean))
                while (String(path.at(-1)) !== String([x, y])) {
                  const [u, v] = path.at(-1);
                  path.push(
                    u !== x
                      ? [u + Math.sign(x - u), v]
                      : [u, v + Math.sign(y - v)],
                  );
                }
            const c = a.startsWith("+")
              ? { type: "UPGRADE_HUB", id: bare }
              : a.startsWith("-")
                ? {
                    type: "DELETE_EDGE",
                    id: s.edges.find((e) => e.from === bare && e.to === b).id,
                  }
                : { type: "BUILD_EDGE", from: a, to: b, path };
            s.speed = 0;
            const r = applyCommand(s, c);
            if (!r.ok) throw Error([a, b, r.reasonKey].join(" "));
          }
          s.speed = 1;
          if (s.notice) advance(s, 100);
          else tick(s);
          turnsPlayed = i + 1;
        }
        return s;
      };
    let turnsPlayed = 0;
    play(createState(save.state.level), 3000);
    const all = turnsPlayed;
    play(save.state, all - 1);
    if (save.state.completed || !save.write(save.state)) throw Error("play");
  });
  await page.goto("/");
  await ready(page);
  await page.locator("#actions button").first().tap();
  await finish(page);
  await expect(page.locator("#title")).toHaveText("Kampanya tamamlandı!");
  await expect(page.locator(".finale b")).toContainText("32/32 bölüm");
  await expect(act(page, "Sonraki")).toHaveCount(0);
});
test("all levels opened by taps and only the last one won is no campaign", async ({
  page,
}) => {
  const steps = networks["grand-network"]["iki kez taşı"].steps;
  await page.goto("/icon.svg");
  await page.evaluate(async () => {
    localStorage.clear();
    const { openSave } = await import("/src/save.js"),
      save = openSave();
    save.openAll();
    save.select("grand-network", save.state);
  });
  await at(page, "grand-network", steps, 108);
  await finish(page);
  await expect(page.locator("#title")).toHaveText("Büyük Ağ tamamlandı");
  await expect(page.locator(".finale")).toHaveCount(0);
  await act(page, "Bölümler").tap();
  await expect(page.locator("dialog")).toContainText("Büyük final · 1/2");
  // Without the five taps the one that was won stays open, the others do not.
  await page.evaluate(() => localStorage.removeItem("griduza.2.acik"));
  await page.reload();
  await ready(page);
  await act(page, "Bölümler").tap();
  await expect(page.locator("dialog")).toContainText("Büyük final · 1/2");
});
for (const city of ["c1", "c2"])
  test(`the priority sign for ${city} leaves the city names readable at night`, async ({
    page,
  }) => {
    await at(page, "night-shift", [[0, "first", "h1", city]], 0, undefined, {
      today: true,
    });
    const sign = page.locator(".prior");
    await expect(sign).toBeVisible();
    for (const [width, height] of [
      [320, 568],
      [360, 740],
      [390, 844],
    ]) {
      await page.setViewportSize({ width, height });
      await page.evaluate(() => document.fonts.ready);
      await expect
        .poll(
          () =>
            sign.evaluate((el) => {
              const a = el.getBoundingClientRect();
              return [...document.querySelectorAll("#markers .label")]
                .filter((n) => {
                  const b = n.getBoundingClientRect();
                  return (
                    b.width &&
                    getComputedStyle(n).visibility === "visible" &&
                    a.left < b.right &&
                    a.right > b.left &&
                    a.top < b.bottom &&
                    a.bottom > b.top
                  );
                })
                .map((n) => n.id);
            }),
          { timeout: 2500 },
        )
        .toEqual([]);
    }
  });
test("a line can be put first and taken back on its card", async ({ page }) => {
  await at(page, "first-wave", [
    [
      0,
      "line",
      "p1",
      "c2",
      [
        [6, 5],
        [6, 9],
      ],
    ],
  ]);
  const path = await page.evaluate(
    () =>
      JSON.parse(localStorage["griduza.2.kampanya"])
        .levels["first-wave"].state.edges.filter((e) => e.from === "p1")
        .at(-1).path,
  );
  const card = async () => {
    const [x, y] = await page.evaluate(
      (key) => window.__stats().spots[key],
      "tile" + path[path.length >> 1],
    );
    await page.touchscreen.tap(x, y);
  };
  await card();
  // The board shows the order before it is taken over.
  await expect(page.locator(".prior")).toHaveText("1");
  await act(page, /^Önce .*\s· ücretsiz/).tap();
  await expect(page.locator("dialog")).toBeHidden();
  await expect(page.locator(".prior")).toHaveText("1");
  await card();
  await act(page, /^Sırayla gönder\s· ücretsiz/).tap();
  await expect(page.locator(".prior")).toHaveCount(0);
});

for (const [width, height] of [
  [320, 640],
  [844, 390],
  [1280, 800],
])
  test(`a finished level offers a promise to one city at ${width}×${height}`, async ({
    page,
  }) => {
    test.setTimeout(120000);
    await page.setViewportSize({ width, height });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await at(page, "night-hub");
    const choice = page.locator(".vows"),
      pick = async (id) => {
        await page.locator("#menu").tap();
        await act(page, "Bölümler").tap();
        await page.locator(`[data-id="${id}"]`).tap();
      },
      mark = page.locator("#label-c1 .shield"),
      inside = async (el) => {
        const b = await el.boundingBox();
        expect(b.x).toBeGreaterThanOrEqual(0);
        expect(b.y).toBeGreaterThanOrEqual(0);
        expect(b.x + b.width).toBeLessThanOrEqual(width);
        expect(b.y + b.height).toBeLessThanOrEqual(height);
      };
    // Closed, and the way into the level is as short as without it.
    await pick("two-metros");
    await expect(choice).not.toHaveAttribute("open");
    await act(page, "Yeniden oyna").tap();
    await expect(page.locator("#label-c1")).toContainText("Tokyo");
    await expect(mark).toHaveCount(0);
    // The same level again, now with the keyboard and with a city.
    await pick("two-metros");
    await choice.locator("summary").press("Enter");
    const [tokyo, yokohama, none] = await choice.getByRole("button").all();
    for (const el of [tokyo, yokohama, none, act(page, "Yeniden oyna")])
      await inside(el);
    await expect(none).toHaveAttribute("aria-pressed", "true");
    await yokohama.press("Enter");
    await tokyo.press("Enter");
    await expect(tokyo).toHaveAttribute("aria-pressed", "true");
    await expect(yokohama).toHaveAttribute("aria-pressed", "false");
    await expect(choice.locator("small")).toHaveText(
      "Tokyo’ya eksiksiz teslim et · En fazla 76 kredi",
    );
    await act(page, "Yeniden oyna").tap();
    await expect(mark).toBeVisible();
    await expect(page.locator("#label-c2 .shield")).toHaveCount(0);
    // A line may be drawn right over the marked name.
    await page.waitForTimeout(900);
    const { spots } = await page.evaluate(() => window.__stats()),
      box = await page.locator("#label-c1").boundingBox();
    await page.mouse.move(...spots.p1);
    await page.mouse.down();
    await page.mouse.move(box.x + 12, box.y + box.height / 2, { steps: 12 });
    await page.mouse.up();
    await expect(page.locator("#step")).toContainText("Saitama");
    await expect(page.locator("#step")).toContainText("Tokyo");
    await expect(page.locator("#purpose")).toContainText(
      "Sözün için en fazla 76",
    );
    await page.locator("#confirm").tap();
    // It is still there after a break and after a new start.
    await page.goto("/");
    await ready(page);
    await page.locator("#actions button").first().tap();
    await expect(mark).toBeVisible();
    expect(errors).toEqual([]);
  });
test("a kept promise leads to the other city from the same result", async ({
  page,
}) => {
  const { steps } = networks["two-metros"]["taşı 24"],
    line = page.locator(".oath");
  await at(page, "two-metros", steps, 69, undefined, { vow: "c2" });
  await finish(page);
  await expect(line).toContainText("Yokohama’ya sözünü tuttun");
  await expect(page.locator(".mastery:visible")).toHaveCount(0);
  await act(page, "Tokyo’ya söz ver").tap();
  await expect(page.locator("#label-c1 .shield")).toBeVisible();
  await expect(page.locator("#credits")).toHaveText("150");
});
test("a lost promise costs no star and tells its one reason", async ({
  page,
}) => {
  const { steps } = networks["two-metros"]["taşı 24"];
  await at(page, "two-metros", steps, 69, undefined, { vow: "c1" });
  await expect(page.locator("#label-c1 .shield.split")).toBeVisible();
  await finish(page);
  await expect(page.locator(".oath")).toContainText(
    "Tokyo’ya 16 paket eksik gitti",
  );
  await expect(page.locator(".rating .earned")).toHaveCount(3);
});
test("the stop with half of the crates gone is shown at once", async ({
  page,
}) => {
  const { steps } = networks["two-metros"]["taşı 48"];
  await at(page, "two-metros", steps.slice(0, 3), 41, undefined, {
    warned: false,
  });
  const play = page.locator("#play");
  await expect(page.locator("#crates")).toHaveAttribute(
    "aria-label",
    "5 kasa kaldı",
  );
  await expect(play).toHaveText("Başlat");
  await expect(page.locator("#step")).toHaveText("Yokohama eksik paket alıyor");
});
test("a line goes to the other city in one step, after a look at both", async ({
  page,
}) => {
  const { steps } = networks["two-metros"]["taşı 48"];
  await at(page, "two-metros", steps.slice(0, 3), 26, undefined, { vow: "c1" });
  const dialog = page.locator("dialog"),
    credits = page.locator("#credits"),
    state = () =>
      page.evaluate(
        () =>
          JSON.parse(localStorage["griduza.2.kampanya"]).levels["two-metros"]
            .state,
      ),
    line = async (to) => {
      const { edges } = await state(),
        { path } = edges.find((e) => e.from === "p3" && e.to === to),
        at = await page.evaluate(
          (key) => window.__stats().spots[key],
          "tile" + path[path.length >> 1],
        );
      await page.touchscreen.tap(...at);
      await expect(dialog).toBeVisible();
    };
  if ((await page.locator("#play").textContent()) === "Duraklat")
    await page.locator("#play").tap();
  await page.waitForTimeout(500);
  const before = await credits.textContent();
  await line("c1");
  // Before the answer both cities say what they gain and lose, and nothing is paid.
  await act(page, "Yokohama için taşı").tap();
  await expect(dialog).toContainText(/Eski hat \+\d+, yeni hat −\d+/);
  await expect(page.locator("#label-c1.lose")).toBeVisible();
  await expect(page.locator("#label-c2.gain")).toBeVisible();
  await act(page, "Kapat").tap();
  await expect(credits).toHaveText(before);
  await expect(page.locator("#label-c1.lose")).toHaveCount(0);
  if ((await page.locator("#play").textContent()) === "Duraklat")
    await page.locator("#play").tap();
  await line("c1");
  await act(page, "Yokohama için taşı").tap();
  const pay = dialog.getByRole("button", { name: /^Hattı taşı · −\d+ kredi$/ }),
    cost = Number((await pay.textContent()).match(/\d+/)[0]);
  await pay.tap();
  await expect(dialog).toBeHidden();
  await expect(credits).toHaveText(String(before - cost));
  // The same after a new start, with the promise still in place.
  await page.goto("/");
  await ready(page);
  await page.locator("#actions button").first().tap();
  await expect(page.locator("#label-c1 .shield")).toBeVisible();
  const after = await state();
  expect(after.edges.filter((e) => e.from === "p3").map((e) => e.to)).toEqual([
    "c2",
  ]);
  await expect(page.locator("#label-p3")).toHaveText(
    "Kawasaki fabrikası → Yokohama",
  );
});
for (const width of [320, 390])
  test(`a line gets another way, for the cells that change, at ${width}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 780 });
    const { steps } = waves["last-prep"]["geniş"];
    await at(page, "last-prep", steps.slice(0, 2), 126, undefined, {
      today: true,
    });
    const dialog = page.locator("dialog"),
      credits = page.locator("#credits"),
      play = page.locator("#play"),
      spot = (p) => page.evaluate((k) => window.__stats().spots[k], "tile" + p),
      roads = () =>
        page.evaluate(
          () =>
            JSON.parse(localStorage["griduza.2.kampanya"]).levels["last-prep"]
              .state.edges,
        ),
      pause = async () => {
        if ((await play.textContent()) === "Duraklat") await play.tap();
      };
    await pause();
    await page.waitForTimeout(500);
    const before = Number(await credits.textContent()),
      old = (await roads()).find((e) => e.to === "c2"),
      look = async () => {
        await page.touchscreen.tap(...(await spot(old.path.at(-4))));
        await expect(dialog).toBeVisible();
        await act(page, "Yolu değiştir").tap();
        await expect(dialog).toContainText("Bırakılan");
      };
    // A look costs nothing and leaves the line where it is.
    await look();
    await act(page, "Vazgeç").tap();
    await expect(credits).toHaveText(String(before));
    await pause();
    await look();
    const pay = dialog.getByRole("button", { name: /^Yolu değiştir · / }),
      [sign, cost] = (await pay.textContent()).match(/([−+]?)(\d+)/).slice(1);
    await pay.tap();
    await expect(dialog).toBeHidden();
    await expect(credits).toHaveText(
      String(before + (sign === "+" ? +cost : -cost)),
    );
    await expect
      .poll(async () => {
        const e = (await roads()).find(({ id }) => id === old.id);
        return [e.from, e.to, String(e.path) !== String(old.path)];
      })
      .toEqual([old.from, old.to, true]);
    await page.locator("#undo").tap();
    await expect(credits).toHaveText(String(before));
    await expect
      .poll(async () => (await roads()).find(({ id }) => id === old.id).path)
      .toEqual(old.path);
  });
test("a card closed at once does not let the next one be paid by a second tap", async ({
  page,
}) => {
  await at(page, "one-port", networks["one-port"].geniş.steps.slice(0, 4));
  const dialog = page.locator("dialog"),
    credits = page.locator("#credits"),
    before = await credits.textContent(),
    port = async () => {
      const b = await page.locator("#label-h1").boundingBox();
      await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
      await page.clock.runFor(60);
    },
    now = Date.now();
  await page.waitForTimeout(700);
  await page.clock.install({ time: new Date(now) });
  await page.clock.pauseAt(new Date(now + 1000));
  await port();
  await expect(dialog).toBeVisible();
  await page.clock.runFor(300);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await port();
  await expect(dialog).toBeVisible();
  // The wait of the first card would be over by now, that of the second is not.
  await page.clock.runFor(250);
  const pay = dialog.getByRole("button", { name: /^Kur · / }),
    b = await pay.boundingBox(),
    tap = () => page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
  await tap();
  await expect(dialog).toBeVisible();
  await expect(credits).toHaveText(before);
  // One tap on purpose is enough.
  await page.clock.runFor(400);
  await tap();
  await page.clock.resume();
  await expect(dialog).toBeHidden();
  await expect(credits).toHaveText(String(before - 12));
});
// Two names, and the line that the game proposes between them.
async function name(page, id) {
  await page.waitForTimeout(400);
  const b = await page.locator("#label-" + id).boundingBox();
  await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
}
async function link(page, ...ends) {
  for (const id of ends) await name(page, id);
  await page.locator("#confirm").tap();
}
const shiftOn = (page) =>
  page.evaluate(() => JSON.parse(localStorage["griduza.2.vardiya"] ?? "null"));
test("a long shift is won with one investment and two moves, beside the record", async ({
  page,
}) => {
  test.setTimeout(300000);
  page.setDefaultTimeout(15000);
  await at(page, "one-port", waves["one-port"]["ek raf"].steps, 595, null, {
    today: true,
  });
  const dialog = page.locator("dialog"),
    title = page.locator("#title"),
    play = page.locator("#play");
  await finish(page);
  await act(page, "Uzun vardiya").tap();
  await expect(dialog).toBeHidden();
  const before = await stored(page);
  await expect(page.locator("#credits")).toHaveText("126");
  // The question of the shift, and what comes first on the cities with its direction.
  await expect(page.locator("#purpose")).toContainText("Parma hangi şehre");
  await expect(page.locator("#label-c1")).toHaveText("Milano ▲1→4");
  for (const ends of [
    ["p1", "h1"],
    ["p2", "h1"],
    ["h1", "c1"],
    ["h1", "c2"],
    ["p3", "c1"],
  ])
    await link(page, ...ends);
  await name(page, "h1");
  await page.locator(".pick button", { hasText: "Ek kapı" }).tap();
  await dialog.getByRole("button", { name: /^Kur · / }).tap();
  if (!(await page.locator("#speed").textContent()).includes("2"))
    await page.locator("#speed").tap();
  const moves = [
    ["4/7", "c1", "Torino için taşı"],
    ["6/7", "c2", "Milano için taşı"],
  ];
  while (!(await dialog.isVisible())) {
    const stage = await page.locator("#plan").getAttribute("data-now"),
      stands = (await play.textContent()) !== "Duraklat";
    if (stands && stage === moves[0]?.[0]) {
      const [, city, step] = moves.shift();
      await name(page, city);
      await dialog.getByRole("button", { name: /← Parma/ }).tap();
      await act(page, step).tap();
      await dialog.getByRole("button", { name: /^Hattı taşı · / }).tap();
      await expect(dialog).toBeHidden();
    } else if (stands) await play.tap({ timeout: 2000 }).catch(() => {});
    await page.waitForTimeout(200);
  }
  await expect(title).toHaveText("Uzun vardiya tamamlandı");
  // What is left comes first, in one row. The waves wait behind one tap.
  const rest = dialog.locator(".scene > .crates");
  expect((await rest.boundingBox()).height).toBeLessThan(30);
  await expect(rest.locator(".lost")).toHaveCount(0);
  await expect(dialog.locator(".invests .won")).toHaveText("Ek kapı");
  await expect(dialog.locator(".waves")).toBeHidden();
  for (const text of ["Başka yatırımla dene", "Ağıma dön"])
    await expect(act(page, text)).toBeInViewport({ ratio: 1 });
  await page.getByText("Dalgaları gör").tap();
  await expect(dialog.locator(".waves .door")).toHaveCount(1);
  await expect(dialog.locator(".waves .move")).toHaveCount(2);
  await dialog.getByRole("button", { name: /^4\. dalga/ }).tap();
  await expect(dialog.locator(".scene details")).toContainText(
    "Parma: Milano → Torino",
  );
  expect((await shiftOn(page))["one-port"].won).toEqual(["door"]);
  // The result of the level comes back, and nothing in the record has moved.
  await act(page, "Ağıma dön").tap();
  await expect(title).toHaveText("Tek Liman tamamlandı");
  expect(await stored(page)).toBe(before);
});
for (const [id, title, credits, ends] of [
  ["one-port", "Uzun vardiya", "126", ["p3", "c1"]],
  ["bosphorus", "Boğaz nöbeti", "130", ["p2", "c3"]],
  ["grand-network", "Marmara nöbeti", "170", ["p3", "c2"]],
])
  test(`a shift from the card of ${id} leaves the half finished level alone`, async ({
    page,
  }) => {
    test.setTimeout(150000);
    page.setDefaultTimeout(15000);
    await at(
      page,
      "monsoon",
      networks.monsoon["iki kez taşı"].steps.slice(0, 3),
      12,
      undefined,
      // The third shift came with the maps of today.
      id === "grand-network" ? { won: id, today: true } : {},
    );
    const dialog = page.locator("dialog"),
      purse = page.locator("#credits"),
      kept = () =>
        page.evaluate((id) => {
          const { levels } = JSON.parse(localStorage["griduza.2.kampanya"]);
          return [levels.monsoon.state.edges, levels[id].best];
        }, id);
    if ((await page.locator("#play").textContent()) === "Duraklat")
      await page.locator("#play").tap();
    const before = await kept(),
      own = await purse.textContent();
    expect(before[0]).toHaveLength(3);
    await page.evaluate((id) => {
      localStorage["griduza.2.vardiya"] = JSON.stringify({
        [id]: { left: 2, won: ["depot"] },
      });
    }, id);
    await page.locator("#menu").tap();
    await act(page, "Bölümler").tap();
    if (id === "bosphorus") await act(page, "3. bölge").tap();
    await page.locator(`[data-id="${id}"]`).tap();
    const entry = act(page, title);
    await expect(entry.locator("..")).toContainText("1/");
    await entry.tap();
    await expect(dialog).toBeHidden();
    await expect(purse).toHaveText(credits);
    // One line to one city breaks every crate.
    await link(page, ...ends);
    await finish(page);
    await expect(page.locator("#title")).toHaveText(/paketsiz kaldı$/);
    await act(page, "Ağıma dön").tap();
    await expect(purse).not.toHaveText(credits);
    expect(await kept()).toEqual(before);
    expect((await shiftOn(page))[id]).toEqual({
      left: 2,
      won: ["depot"],
    });
    await page.locator("#menu").tap();
    await act(page, "Bölümler").tap();
    if (id === "bosphorus") await act(page, "4. bölge").tap();
    await page.locator('[data-id="monsoon"]').tap();
    await expect(purse).toHaveText(own);
  });
test("the sign of a trouble opens the step that helps, and goes once it is taken", async ({
  page,
}) => {
  test.setTimeout(90000);
  page.setDefaultTimeout(15000);
  // Half of the crates are gone here. Before that the sign tells only the reason.
  await at(page, "night-shift", [], 104, undefined, { today: true });
  const dialog = page.locator("dialog"),
    credits = page.locator("#credits"),
    play = page.locator("#play"),
    sign = page.locator(".sign.cause");
  await expect(sign.locator(".help")).toHaveCount(1);
  if ((await play.textContent()) === "Duraklat") await play.tap();
  await page.waitForTimeout(500);
  await expect(sign).toHaveAttribute("aria-label", "Ek kapı seçeneğini gör");
  const before = await credits.textContent(),
    tap = async () => {
      const b = await sign.boundingBox();
      expect(Math.min(b.width, b.height)).toBeGreaterThan(36);
      await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
      await expect(dialog).toBeVisible();
    };
  await tap();
  await expect(page.locator("#title")).toHaveText("Merkez");
  await expect(
    dialog.locator('.pick button[aria-pressed="true"]'),
  ).toContainText("Ek kapı");
  await act(page, "Vazgeç").tap();
  await expect(credits).toHaveText(before);
  await expect(play).toHaveText("Başlat");
  await page.waitForTimeout(400);
  await tap();
  await dialog.getByRole("button", { name: /^Kur · / }).tap();
  await expect(credits).toHaveText(String(before - 12));
  await expect(page.locator('.sign[aria-label^="Ek kapı"]')).toHaveCount(0);
});
// The three new buildings of 1.5.24, each from the one menu and with real touches.
const spot = (page, place) =>
    page.evaluate((k) => window.__stats().spots[k], place),
  press = async (page, place) => {
    await page.waitForTimeout(350);
    await page.touchscreen.tap(...(await spot(page, place)));
  },
  saved = (page, id) =>
    page.evaluate(
      (id) => JSON.parse(localStorage["griduza.2.kampanya"]).levels[id].state,
      id,
    ),
  rest = async (page) => {
    const play = page.locator("#play");
    if ((await play.textContent()) === "Duraklat") await play.tap();
  },
  pick = async (page, thing) => {
    await page.locator("#build").tap();
    await page
      .locator("#kit button")
      .filter({ has: page.getByText(thing, { exact: true }) })
      .tap();
  };
test("a branch leaves a road that stands, and one step takes it back", async ({
  page,
}) => {
  const today = { today: true };
  await at(page, "night-shift", [], 0, undefined, today);
  const credits = page.locator("#credits"),
    title = page.locator("#step"),
    confirm = page.locator("#confirm"),
    before = Number(await credits.textContent());
  // The words stay in sight while it runs, for they say what to touch next.
  await page.locator("#play").tap();
  await pick(page, "Kavşak");
  await expect(title).toBeVisible();
  await expect(title).toHaveText("Dal nereden çıksın?");
  await press(page, "tile7,7");
  await expect(title).toHaveText("Merkez yolu seçildi");
  await press(page, "c2");
  await expect(title).toHaveText("Merkez yolu → Gaziantep");
  await expect(page.locator("#label-c2")).toContainText("▲");
  await expect(confirm).toContainText("Hat kur · 12 kredi");
  // Only the piece of road that is new has a price, and looking costs nothing.
  await expect(credits).toContainText(String(before));
  await confirm.tap();
  await expect(credits).toHaveText(String(before - 12));
  const net = async () => {
    const state = await saved(page, "night-shift");
    return [state.joints.length, state.edges.length];
  };
  expect(await net()).toEqual([1, 5]);
  await page.screenshot({ path: "test-results/junction.png" });
  // It is still there after the page was opened again.
  await page.reload();
  await ready(page);
  expect(await net()).toEqual([1, 5]);
  await page.locator("#actions button").first().tap();
  await rest(page);
  await expect(credits).toHaveText(String(before - 12));
});
test("the research centre is placed, asked another question and moved", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await at(
    page,
    "night-hub",
    [
      [
        0,
        "line",
        "p1",
        "c1",
        [
          [11, 9],
          [11, 10],
          [14, 10],
        ],
      ],
      [0, "depot", 8, 9],
    ],
    0,
    undefined,
    { today: true },
  );
  await rest(page);
  const credits = page.locator("#credits"),
    dialog = page.locator("dialog"),
    before = Number(await credits.textContent()),
    has = async (n) =>
      expect(credits).toHaveText(String(before + n), { timeout: 5000 });
  await pick(page, "Araştırma");
  await expect(page.locator("#step")).toHaveText("Araştırma merkezi nereye?");
  await press(page, "tile3,3");
  await expect(page.locator("#confirm")).toContainText("Kur · 12 kredi");
  await page.locator("#confirm").tap();
  await has(-12);
  // Its card says what it does now and what the other question would bring.
  await press(page, "tile3,3");
  await expect(dialog).toContainText("Eksiği kapat");
  await expect(dialog).toBeInViewport({ ratio: 1 });
  await act(page, "Dalgaya hazırla").tap();
  await act(page, "Değiştir · 4 kredi").tap();
  await has(-16);
  await press(page, "tile3,3");
  await act(page, "Taşı").tap();
  await press(page, "tile2,2");
  await expect(page.locator("#hint")).toContainText("Hakkın ve kredin");
  await page.locator("#confirm").tap();
  await has(-16);
  await expect
    .poll(async () => {
      const { nodes } = await saved(page, "night-hub");
      const { x, y, mode } = nodes.find((n) => n.id === "lab");
      return [x, y, mode];
    })
    .toEqual([2, 2, "wave"]);
  expect(errors).toEqual([]);
});
test("a terminal sends on what its city does not need", async ({ page }) => {
  // The second city has opened, and the road of the first one goes on to it.
  await at(
    page,
    "first-ferry",
    [
      [
        0,
        "line",
        "p1",
        "c1",
        [
          [8, 3],
          [8, 13],
        ],
      ],
    ],
    90,
    undefined,
    { today: true },
  );
  await rest(page);
  const credits = page.locator("#credits"),
    before = Number(await credits.textContent());
  await press(page, "c1");
  await act(page, "Terminal kur · 14 kredi").tap();
  await page.locator("#confirm").tap();
  await expect(credits).toHaveText(String(before - 14));
  await press(page, "c1");
  await expect(page.locator("dialog")).toContainText("Terminal önce şehrin");
  await act(page, "Başka şehre hat çiz").tap();
  await press(page, "c2");
  await expect(page.locator("#step")).toContainText("Karamürsel → Gölcük");
  await page.locator("#confirm").tap();
  await expect(credits).not.toHaveText(String(before - 14));
  // While a line leaves through it, it stands. Both steps can be taken back.
  await press(page, "c1");
  await expect(act(page, "Terminali kaldır")).toHaveCount(0);
  await act(page, "Kapat").tap();
  await page.locator("#undo").tap();
  await press(page, "c1");
  await act(page, "Terminali kaldır").tap();
  await expect(credits).toHaveText(String(before - 14 + 10));
});
