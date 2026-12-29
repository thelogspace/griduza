// The game shows the last five notes, so the older ones stay out of the bundle.
const recentNotes = {
  name: "recent-notes",
  apply: "build",
  enforce: "pre",
  transform: (code, id) =>
    id.endsWith("/src/releases.json")
      ? JSON.stringify(JSON.parse(code).slice(0, 5))
      : undefined,
};
// The shaders of three.js keep their indents and empty lines as text.
const flatShaders = {
  name: "flat-shaders",
  apply: "build",
  transform: (code, id) =>
    id.includes("/three/build/")
      ? { code: code.replace(/(\n|\\n)(?:\s|\\n|\\t)+/g, "$1"), map: null }
      : undefined,
};
export default {
  base: "./",
  plugins: [recentNotes, flatShaders],
  build: { target: "es2022", assetsInlineLimit: 0, chunkSizeWarningLimit: 700 },
};
