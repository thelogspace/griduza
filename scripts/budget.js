import { gzipSync } from "node:zlib";
import { readFileSync, readdirSync } from "node:fs";
import budget from "../.logspace/budgets.json" with { type: "json" };
const js = readdirSync("dist/assets")
  .filter((f) => f.endsWith(".js"))
  .map((f) => readFileSync("dist/assets/" + f));
const total = js.reduce((a, b) => a + b.length, 0);
const gzip = js.reduce((a, b) => a + gzipSync(b).length, 0);
console.log("JS bytes", total, "gzip", gzip);
if (!total || total > budget.initialJsKB * 1000 || gzip > budget.gzipKB * 1000)
  process.exitCode = 1;
