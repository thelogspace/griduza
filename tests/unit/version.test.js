import { spawnSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { it, expect } from "vitest";
import { nextVersion } from "../../scripts/version.js";
import { version } from "../../package.json";
import changes from "../../src/releases.json";
it.each([
  ["1.5.10", "1.5.11"],
  ["1.5.29", "1.5.30"],
  ["1.5.98", "1.5.99"],
  ["1.5.99", "1.6.0"],
  ["1.8.99", "1.9.0"],
])("advances %s to %s", (from, to) => expect(nextVersion(from)).toBe(to));
it.each(["1.9.99", "1.5.100", "1.5.01", "01.5.1", "1.05.1", "1.10.0", "1.5"])(
  "refuses %s",
  (from) => expect(() => nextVersion(from)).toThrow(),
);
it("writes no file at the end of the first number", () => {
  const dir = mkdtempSync(join(tmpdir(), "surum-")),
    pkg = JSON.stringify({ version: "1.9.99" }),
    notes = JSON.stringify([{ version: "1.9.99" }]);
  mkdirSync(join(dir, "src"));
  writeFileSync(join(dir, "package.json"), pkg);
  writeFileSync(join(dir, "src/releases.json"), notes);
  const { status } = spawnSync(
    process.execPath,
    [resolve("scripts/version.js"), "Başlık", "Not"],
    { cwd: dir },
  );
  expect(status).not.toBe(0);
  expect(readFileSync(join(dir, "package.json"), "utf8")).toBe(pkg);
  expect(readFileSync(join(dir, "src/releases.json"), "utf8")).toBe(notes);
  rmSync(dir, { recursive: true });
});
it("keeps every playable release in order", () => {
  expect(changes.at(-1).version).toBe("0.0.1");
  expect(changes[0].version).toBe(version);
  // A number can be left out, but the notes never go back or name one twice.
  const rank = ({ version }) =>
    version.split(".").reduce((sum, part) => sum * 100 + Number(part), 0);
  for (let i = 1; i < changes.length; i++)
    expect(rank(changes[i])).toBeLessThan(rank(changes[i - 1]));
});
