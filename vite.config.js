import { execSync } from "node:child_process";
// The commit count tells apart builds that share a version number.
try {
  process.env.VITE_BUILD ??= execSync("git rev-list --count HEAD", {
    stdio: ["ignore", "pipe", "ignore"],
  })
    .toString()
    .trim();
} catch {
  // Source archives have no Git history. The game then shows the version alone.
}
export default {
  base: "./",
  build: { target: "es2022", assetsInlineLimit: 0, chunkSizeWarningLimit: 700 },
};
