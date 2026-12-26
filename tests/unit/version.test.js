import { it, expect } from "vitest";
import { nextVersion } from "../../scripts/version.js";
import { version } from "../../package.json";
import changes from "../../src/releases.json";
it.each([
  ["0.0.1", "0.0.2"],
  ["0.0.29", "0.1.0"],
  ["0.1.0", "0.1.1"],
  ["0.9.29", "1.0.0"],
  ["1.9.29", "2.0.0"],
])("advances %s to %s", (from, to) => expect(nextVersion(from)).toBe(to));
it("keeps every playable release in order", () => {
  expect(changes.at(-1).version).toBe("0.0.1");
  expect(changes[0].version).toBe(version);
  for (let i = 1; i < changes.length; i++)
    expect(nextVersion(changes[i].version)).toBe(changes[i - 1].version);
});
