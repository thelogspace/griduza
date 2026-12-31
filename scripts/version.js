import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
// Since 1.5.11 the last number runs to 99. A new first number is a decision of its own.
export function nextVersion(version) {
  if (!/^(0|[1-9]\d*)\.\d\.(\d|[1-9]\d)$/.test(version))
    throw Error("Geçersiz sürüm");
  let [major, minor, patch] = version.split(".").map(Number);
  if (++patch === 100) {
    patch = 0;
    if (++minor === 10)
      throw Error(major + 1 + ".0.0 için ayrı bir karar gerekiyor");
  }
  return [major, minor, patch].join(".");
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const [title, ...items] = process.argv.slice(2);
  if (!title || !items.length)
    throw Error("Sürüm başlığını ve en az bir değişikliği gir.");
  const read = (file) => JSON.parse(readFileSync(file, "utf8"));
  const pkg = read("package.json"),
    notes = read("src/releases.json");
  if (pkg.version !== notes[0].version)
    throw Error("Sürüm ve notlar uyuşmuyor");
  const version = nextVersion(pkg.version);
  pkg.version = version;
  notes.unshift({ version, title, items });
  for (const [path, data] of [
    ["package.json", pkg],
    ["src/releases.json", notes],
  ])
    writeFileSync(path, JSON.stringify(data, null, 2) + "\n");
  console.log(version);
}
