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
  // A number can be left out, but the notes never go back or name one twice.
  const rank = ({ version }) =>
    version.split(".").reduce((sum, part) => sum * 100 + Number(part), 0);
  for (let i = 1; i < changes.length; i++)
    expect(rank(changes[i])).toBeLessThan(rank(changes[i - 1]));
});
