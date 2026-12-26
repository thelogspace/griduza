import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
export function nextVersion(version) {
  if (!/^\d+\.[0-9]\.([0-9]|[12][0-9])$/.test(version))
    throw Error("Geçersiz sürüm");
  let [major, minor, patch] = version.split(".").map(Number);
  if (++patch === 30) {
    patch = 0;
    if (++minor === 10) {
      minor = 0;
      major++;
    }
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
