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
// The board uses plain standard and basic materials: no textures, shadows, fog,
// bones or clipping. The shader text of those is only ever switched off, so it
// stays out of the bundle. A new material feature has to be taken off this list.
const unused =
  "transmission_(?:pars_)?fragment|shadow(?:map|mask)_\\w+|cube_uv_\\w+|iridescence_\\w+|envmap_\\w+|uv_(?:pars_)?(?:vertex|fragment)|clipping_planes_fragment|lights_(?:phong|lambert|toon)\\w+|gradientmap_\\w+|alphahash_pars_fragment|batching_pars_vertex|bumpmap_\\w+|normalmap_\\w+|normal_fragment_maps|morph\\w+|skin\\w+|aomap_fragment|clearcoat_\\w+|emissivemap_fragment|fog_(?:pars_)?fragment|map_particle_\\w+|dithering_pars_fragment";
// The shaders of three.js keep their indents and empty lines as text.
const flatShaders = {
  name: "flat-shaders",
  apply: "build",
  transform: (code, id) =>
    id.includes("/three/build/")
      ? {
          code: code
            // Drop unused whole programs by their stable ShaderChunk names.
            // StandardMaterial uses meshphysical, BasicMaterial uses meshbasic.
            .replace(
              /^(\s*(?:meshlambert|meshmatcap|meshnormal|meshphong|meshtoon|linedashed|points|sprite|shadow|distanceRGBA|depth|backgroundCube|background|cube|equirect)_(?:vert|frag): )\w+\$\w+/gm,
              '$1""',
            )
            .replace(
              new RegExp(
                "^((?:const|var) (?:" + unused + ') = ").*(";)$',
                "gm",
              ),
              "$1$2",
            )
            .replace(/(\n|\\n)(?:\s|\\n|\\t)+/g, "$1"),
          map: null,
        }
      : undefined,
};
export default {
  base: "./",
  plugins: [recentNotes, flatShaders],
  build: { target: "es2022", assetsInlineLimit: 0, chunkSizeWarningLimit: 700 },
};
