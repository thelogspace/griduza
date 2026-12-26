import { readFileSync, writeFileSync } from "node:fs";
const read = (file) => readFileSync(file, "utf8");
const asset = (name) => read("dist/assets/" + name);
const data = (name, mime) =>
  "data:" +
  mime +
  ";base64," +
  readFileSync("dist/assets/" + name).toString("base64");
const html = read("dist/index.html")
  .replace(
    /<script type="module"[^>]+src="\.\/assets\/([^"]+)"><\/script>/,
    (_, file) =>
      '<script type="module">' +
      asset(file).replace(/<\/script/gi, "<\\/script") +
      "</script>",
  )
  .replace(
    /<link rel="stylesheet"[^>]+href="\.\/assets\/([^"]+)">/,
    (_, file) =>
      "<style>" +
      asset(file).replace(
        /url\((?:\.\/)?([^()]+?\.(woff2?))\)/g,
        (_, name, type) => "url(" + data(name, "font/" + type) + ")",
      ) +
      "</style>",
  )
  .replace(/\.\/assets\/([\w-]+\.svg)/g, (_, file) =>
    data(file, "image/svg+xml"),
  );
const notices = ["three", "@fontsource/nunito"]
  .map((pkg) => read("node_modules/" + pkg + "/LICENSE"))
  .join("\n");
if (html.includes("./assets/") || html.includes("url(./"))
  throw Error("Unbundled asset");
writeFileSync(
  "dist/Griduza.html",
  html + "\n<!--\n" + notices.replaceAll("--", "- -") + "\n-->",
);
