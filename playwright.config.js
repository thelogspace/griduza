export default {
  testDir: "tests/e2e",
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
