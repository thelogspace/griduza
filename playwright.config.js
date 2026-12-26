// GitHub machines draw without a graphics card, so the game itself runs slower there.
const ci = !!process.env.CI;
export default {
  testDir: "tests/e2e",
  workers: ci ? 1 : undefined,
  retries: ci ? 1 : 0,
  reporter: ci ? [["list"], ["github"]] : "list",
  expect: { timeout: ci ? 15000 : 5000 },
  webServer: {
    command: "pnpm dev --host 127.0.0.1 --port 5176 --strictPort",
    url: "http://127.0.0.1:5176",
  },
  use: {
    baseURL: "http://127.0.0.1:5176",
    channel: process.platform === "win32" ? "chrome" : undefined,
    launchOptions: {
      args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
    },
  },
};
