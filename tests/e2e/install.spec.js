import { expect, test } from "@playwright/test";
test.use({ viewport: { width: 390, height: 844 } });
test("shows the version and offers valid home screen icons", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("#version")).toHaveText(
    /^v\d+\.\d+\.\d+( · \d+)?$/,
  );
  const logo = await page.locator("header img").boundingBox();
  const label = await page.locator("#version").boundingBox();
  const panel = await page.locator("header section").boundingBox();
  expect(label.y).toBeGreaterThan(logo.y + logo.height * 0.8);
  expect(label.y + label.height).toBeLessThanOrEqual(panel.y);
  const sizes = await page.evaluate(async () => {
    const link = document.querySelector('link[rel="manifest"]').href;
    const manifest = await (await fetch(link)).json();
    const touch = document.querySelector('link[rel="apple-touch-icon"]').href;
    const urls = manifest.icons.map((i) => new URL(i.src, link).href);
    const load = async (src) => {
      const img = new Image();
      img.src = src;
      await img.decode();
      return img.naturalWidth + "x" + img.naturalHeight;
    };
    return {
      declared: manifest.icons.map((i) => i.sizes),
      actual: await Promise.all(urls.map(load)),
      touch: await load(touch),
    };
  });
  expect(sizes.declared).toEqual(["any", "any"]);
  expect(sizes.actual).toEqual(["512x512", "512x512"]);
  expect(sizes.touch).toBe("180x180");
});
