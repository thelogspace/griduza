import { expect, test } from "@playwright/test";
test.use({
  viewport: { width: 320, height: 568 },
  hasTouch: true,
  isMobile: true,
  deviceScaleFactor: 2,
});
// The maps of today, unlike levels.spec.js, and a new endless game in its calm week.
async function open(page, build) {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/icon.svg");
  await page.evaluate(build);
  await page.goto("/");
  await expect
    .poll(() => page.evaluate(() => window.__stats?.().calls ?? 0))
    .toBeGreaterThan(0);
  await page.locator("#actions button").first().tap();
  return errors;
}
const tap = async (page, id) => {
  const b = await page.locator("#label-" + id).boundingBox();
  await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
};
const free = async (page, id) => {
  const [name, bar] = await Promise.all(
    ["#label-" + id, "#hint"].map((o) => page.locator(o).boundingBox()),
  );
  expect(name.y + name.height, id).toBeLessThanOrEqual(bar.y);
};
test("the second level shows its passes, the later cities and no price at first", async ({
  page,
}) => {
  const errors = await open(page, async () => {
      const { openSave } = await import("/src/save.js"),
        save = openSave();
      save.settings.reduced = true;
      save.best = { stars: 1, spent: 40 };
      if (!save.select("short-path", save.state)) throw Error("select");
    }),
    purpose = page.locator("#purpose");
  await expect(page.locator("#label-c2")).toHaveText("Manisa · yakında");
  await expect(page.locator("#label-c3")).toHaveText("Aydın · sonra");
  for (const id of ["c2", "c3"]) await free(page, id);
  await expect(purpose).toHaveText(
    "Orta geçidi hangi şehrin hattına ayırırsın?",
  );
  await expect(page.locator("#label-p1")).toHaveText("Fabrika");
  // The price in stars is told with the price of the line, and gone with it.
  for (const id of ["p1", "c1"]) await tap(page, id);
  await expect(purpose).toContainText("★★★");
  await expect(page.locator("#confirm")).toContainText("Hat kur");
  await page.locator("#cancel").tap();
  await expect(purpose).not.toContainText("★");
  await expect(page.locator("#credits")).toHaveText("120");
  expect(errors).toEqual([]);
});
test("a calm week is told before it comes, shown in it and gone after", async ({
  page,
}) => {
  test.setTimeout(120000);
  const errors = await open(page, async () => {
      const { openSave } = await import("/src/save.js"),
        { applyCommand, createState, offers, route, tick } =
          await import("/src/game.js"),
        { makeEndless } = await import("/src/endless.js");
      let save = openSave();
      save.settings.reduced = true;
      save.best = { stars: 1, spent: 1 };
      for (const id of ["short-path", "double-demand", "tight-network"]) {
        save.select(id, save.state);
        save = openSave();
        save.best = { stars: 1, spent: 1 };
      }
      if (!save.select("endless", save.state)) throw Error("select");
      save = openSave();
      const s = createState(makeEndless(8919));
      s.credits += 900;
      s.earned += 900;
      // Every city gets the lines it needs, so the run comes to its ninth week.
      const cap = (id) =>
        s.edges.reduce((v, e) => v + (e.to === id ? e.cap : 0), 0);
      while (!(s.stage === 8 && s.choosing)) {
        if (s.choosing)
          applyCommand(s, { type: "CHOOSE_GIFT", gift: offers(s)[0] });
        s.speed = 0;
        for (const c of s.nodes.filter((n) => n.demand))
          for (const p of s.nodes.filter((n) => n.rate && n.kind === c.kind)) {
            const path = cap(c.id) < c.demand && route(s, p.id, c.id);
            if (path)
              applyCommand(s, {
                type: "BUILD_EDGE",
                from: p.id,
                to: c.id,
                path,
              });
          }
        s.speed = 1;
        for (const n of s.nodes) n.wait = 0;
        tick(s);
      }
      s.speed = 0;
      s.undo = null;
      if (!save.write(s)) throw Error("write");
    }),
    dialog = page.locator("dialog"),
    label = page.locator("#label-c1");
  await expect(dialog).toContainText("9. hafta bitti");
  await expect(dialog).toContainText(
    "Tokyo gelecek hafta daha az paket isteyecek. Sonra eski yoğunluğuna dönecek.",
  );
  await expect(label).toHaveText("Tokyo · sakin");
  await page.locator("#actions button").first().tap();
  await expect(dialog).toBeHidden();
  if ((await page.locator("#play").getAttribute("aria-label")) === "Duraklat")
    await page.locator("#play").tap();
  await expect(page.locator("#purpose")).toContainText(
    "Tokyo bu hafta daha az paket istiyor.",
  );
  await expect(label).toContainText("Tokyo · sakin");
  // After a reload the city asks for the same, not for one less again.
  const asked = () =>
    page.evaluate(async () => {
      const { openSave } = await import("/src/save.js");
      const { state } = openSave();
      return [
        state.stage,
        state.levelVersion,
        state.nodes.find((n) => n.id === "c1").demand,
      ];
    });
  await expect.poll(asked).toEqual([9, 1, 3]);
  await page.reload();
  await expect
    .poll(() => page.evaluate(() => window.__stats?.().calls ?? 0))
    .toBeGreaterThan(0);
  await page.locator("#actions button").first().tap();
  if ((await page.locator("#play").getAttribute("aria-label")) === "Duraklat")
    await page.locator("#play").tap();
  await tap(page, "c1");
  await expect(
    dialog.getByText("Önce 4, bu hafta 3, sonra yine 4"),
  ).toBeInViewport();
  expect(await asked()).toEqual([9, 1, 3]);
  expect(errors).toEqual([]);
});
test("a stroke that ends too early waits there, can be led on and costs nothing", async ({
  page,
}) => {
  const errors = await open(page, async () => {
      const { openSave } = await import("/src/save.js"),
        save = openSave();
      save.openAll();
      save.settings.reduced = true;
      if (!save.select("tight-network", save.state)) throw Error("select");
    }),
    at = (id) => page.evaluate((id) => window.__stats().spots[id], id),
    drag = async (from, to) => {
      await page.mouse.move(...(await at(from)));
      await page.mouse.down();
      await page.mouse.move(...(await at(to)), { steps: 12 });
      await page.mouse.up();
    },
    step = page.locator("#step"),
    words = page.locator("#instruction"),
    credits = page.locator("#credits");
  const before = await credits.textContent();
  await drag("p1", "tile4,6");
  await expect(step).toHaveText("Hat çiziliyor");
  await expect(words).toContainText("Taslak duruyor");
  await expect(page.locator("#cancel")).toBeVisible();
  // Led on from its end, and let go again beside every building.
  await drag("tile4,6", "tile8,5");
  await expect(words).toContainText("Taslak duruyor");
  await expect(credits).toHaveText(before);
  // The building it was meant for completes it. Only the button pays.
  await page.touchscreen.tap(...(await at("c2")));
  await expect(step).toContainText("Konya");
  await expect(words).toContainText("10 turda Konya 10 paket daha alır.");
  await expect(credits).toHaveText(before);
  await page.locator("#confirm").tap();
  await expect(credits).not.toHaveText(before);
  // The crooked stroke has too many bends, yet the line passes where the finger was.
  const path = await page.evaluate(
    () =>
      JSON.parse(localStorage.getItem("griduza.2.kampanya")).levels[
        "tight-network"
      ].state.edges[0].path,
  );
  expect(path.some(([, y]) => y === 6)).toBe(true);
  await page.locator("#undo").tap();
  await expect(credits).toHaveText(before);
  // Given up, nothing of a draft is left.
  await drag("p1", "tile4,6");
  await page.locator("#cancel").tap();
  await expect(words).not.toContainText("Taslak");
  expect(errors).toEqual([]);
});

test("a level opens with its reason and a sign, and ends with what came of it", async ({
  page,
}) => {
  const errors = await open(page, async () => {
      const { openSave } = await import("/src/save.js"),
        save = openSave();
      save.settings.reduced = true;
      save.openAll();
      if (!save.select("last-ferry", save.state)) throw Error("select");
    }),
    tale = page.locator(".arrival"),
    sign = page.locator(".sign");
  await expect(tale).toContainText("18. Son Vapur");
  await expect(tale).toContainText("Van ve Erciş paket bekliyor.");
  await expect(tale).toBeInViewport({ ratio: 1 });
  await expect(sign).toHaveText("Yakında burası da açılacak");
  await expect(sign).toBeInViewport({ ratio: 1 });
  await page.screenshot({ path: "test-results/tale.png" });
  // The first touch on the board puts the story away, the question stays.
  await tap(page, "p1");
  await expect(tale).toHaveCount(0);
  await expect(page.locator("#purpose")).toHaveText(
    "İlk paketler hangi yoldan gitsin?",
  );
  // The same level, won: the first result answers the same cities.
  await page.goto("/icon.svg");
  await page.evaluate(async () => {
    const { openSave } = await import("/src/save.js"),
      { createState } = await import("/src/game.js"),
      { play } = await import("/tests/unit/maps.js"),
      waves = await (await fetch("/tests/unit/waves.json")).json(),
      save = openSave(),
      s = play(
        createState(save.state.level),
        waves["last-ferry"]["depo"].steps,
      );
    s.speed = 0;
    save.write(s);
  });
  await page.goto("/");
  const dialog = page.locator("dialog");
  await page.locator("#actions button").first().tap();
  await expect(dialog).toContainText("Son Vapur tamamlandı");
  await expect(dialog).toContainText("Van da Erciş de paketini aldı.");
  await expect(dialog.locator(".net")).toContainText(
    "Senin yolun: Erciş karadan, Van vapurla.",
  );
  await expect(dialog.locator(".net svg")).toBeVisible();
  // A new try goes straight to the map.
  await page.getByRole("button", { name: "Baştan dene" }).tap();
  await expect(tale).toHaveCount(0);
  await expect(sign).toHaveText("Yakında burası da açılacak");
  // A level that was won tells its story as well when it is opened, and again in the
  // plan of its stages.
  await page.reload();
  await page.locator("#actions button").first().tap();
  await expect(tale).toContainText("Van ve Erciş paket bekliyor.");
  await page.locator("#stage").tap();
  await expect(dialog).toContainText("Van ve Erciş paket bekliyor.");
  expect(errors).toEqual([]);
});
test("the story goes on in the stage that changes the map", async ({
  page,
}) => {
  const errors = await open(page, async () => {
    const { openSave } = await import("/src/save.js"),
      { createState } = await import("/src/game.js"),
      { play } = await import("/tests/unit/maps.js"),
      waves = await (await fetch("/tests/unit/waves.json")).json();
    let save = openSave();
    save.settings.reduced = true;
    save.openAll();
    if (!save.select("rush-hour", save.state)) throw Error("select");
    save = openSave();
    const { level } = save.state,
      at = level.stages.slice(0, 3).reduce((v, a) => v + a.ticks, 0);
    const s = play(
      createState(level),
      waves["rush-hour"]["ikinci kol"].steps,
      at - 4,
    );
    s.speed = 0;
    save.write(s);
  });
  const text =
      "Turgutlu’da mesai bitti. Şimdi Salihli’nin siparişleri artıyor.",
    tale = page.locator(".arrival");
  await expect(tale).toHaveCount(0);
  const play = page.locator("#play");
  if ((await play.textContent()) !== "Duraklat") await play.tap();
  await expect(tale).toContainText(text);
  // The same words never stand there twice.
  await expect(page.locator("#purpose")).toBeHidden();
  await expect(tale).toHaveCount(0);
  await expect(page.locator("#purpose")).toHaveText(text);
  await page.locator("#stage").tap();
  await expect(page.locator("dialog")).toContainText(text);
  expect(errors).toEqual([]);
});
test("a changed research centre tells after ten turns what came of it", async ({
  page,
}) => {
  const errors = await open(page, async () => {
    const { openSave } = await import("/src/save.js"),
      { createState } = await import("/src/game.js"),
      { play } = await import("/tests/unit/maps.js"),
      waves = await (await fetch("/tests/unit/waves.json")).json();
    let save = openSave();
    save.openAll();
    if (!save.select("rush-hour", save.state)) throw Error("select");
    save = openSave();
    const s = play(
      createState(save.state.level),
      waves["rush-hour"]["araştırma şart"].steps,
      200,
    );
    s.speed = 0;
    save.write(s);
  });
  const play = page.locator("#play"),
    dialog = page.locator("dialog");
  if ((await play.textContent()) === "Duraklat") await play.tap();
  await page.touchscreen.tap(
    ...(await page.evaluate(() => window.__stats().spots.lab)),
  );
  await dialog.getByText("Dalgaya hazırla").tap();
  await dialog.getByRole("button", { name: "Değiştir · 4 kredi" }).tap();
  await expect(dialog).toBeHidden();
  if ((await play.textContent()) !== "Duraklat") await play.tap();
  await expect(page.locator(".float.measured")).toContainText(
    "Araştırma merkezi",
  );
  expect(errors).toEqual([]);
});
