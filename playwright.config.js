// GitHub machines draw without a graphics card, so the game itself runs slower there.
const ci = !!process.env.CI;
export default {
  testDir: "tests/e2e",
  workers: ci ? 1 : undefined,
  retries: ci ? 1 : 0,
  reporter: ci ? [["list"], ["github"]] : "list",
  timeout: ci ? 60000 : 30000,
  expect: { timeout: ci ? 15000 : 5000 },
  webServer: {
    command: "pnpm dev --host 127.0.0.1 --port 5176 --strictPort",
    url: "http://127.0.0.1:5176",
  },
  use: {
    baseURL: "http://127.0.0.1:5176",
    channel: process.platform === "win32" ? "chrome" : undefined,
    launchOptions: {
      // Music may start by itself here, so the opening screen leaves without a tap.
      // tests/e2e/sound.spec.js plays with the rule that real browsers have.
      args: [
        "--use-angle=swiftshader",
        "--enable-unsafe-swiftshader",
        "--autoplay-policy=no-user-gesture-required",
      ],
    },
  },
};
