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
export default {
  base: "./",
  plugins: [recentNotes],
  build: { target: "es2022", assetsInlineLimit: 0, chunkSizeWarningLimit: 700 },
};
