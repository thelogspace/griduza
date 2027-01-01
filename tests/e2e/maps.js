import fs from "node:fs";
const json = (path) =>
  JSON.parse(fs.readFileSync(new URL(path, import.meta.url), "utf8"));
const published = json("../fixtures/maps.json");
// The waves of 1.5.23 with the buildings of today. What a card says is tested on
// networks that are known turn by turn, so new waves do not change these tests.
export async function knownMaps(page) {
  await page.route(/\/src\/levels\/[\w-]+\.json/, (route) => {
    const id = /([\w-]+)\.json/.exec(route.request().url())[1],
      { joints, store, relay, lab } = json(`../../src/levels/${id}.json`);
    return route.fulfill({
      contentType: "text/javascript",
      body:
        "export default " +
        JSON.stringify({ ...published[id], joints, store, relay, lab }),
    });
  });
}
