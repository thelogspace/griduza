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
// The board uses plain standard and basic materials: no textures, shadows, fog, tones,
// bones or clipping. The shader text of those is only ever switched off, so it
// stays out of the bundle. A new material feature has to be taken off this list.
const unused =
  "transmission_(?:pars_)?fragment|shadow(?:map|mask)_\\w+|cube_uv_\\w+|iridescence_\\w+|envmap_\\w+|uv_(?:pars_)?(?:vertex|fragment)|clipping_planes_fragment|lights_(?:phong|lambert|toon)\\w+|gradientmap_\\w+|alphahash_pars_fragment|batching_pars_vertex|bumpmap_\\w+|normalmap_\\w+|normal_fragment_maps|morph\\w+|skin\\w+|aomap_fragment|clearcoat_\\w+|emissivemap_fragment|fog_(?:pars_)?fragment|map_particle_\\w+|dithering_pars_fragment|tonemapping_pars_fragment|packing";
// Only directional and hemisphere lights, and no physical material extensions.
// Match whole top-level blocks before indentation is removed. Keep alternatives.
function trimLights(source) {
  return JSON.stringify(
    JSON.parse(source)
      .replace(
        /^#if(?:def USE_(?:CLEARCOAT|ANISOTROPY|SHEEN|IRIDESCENCE)\b| defined\( USE_SHEEN \)| (?:\( )?NUM_(?:SPOT|POINT|RECT_AREA)_LIGHTS > 0).*\n[\s\S]*?^#endif\b/gm,
        (block) => (/^#el(?:se|if)\b/m.test(block) ? block : ""),
      )
      // Only the blocks for lights and materials that are never on call these.
      .replace(
        /^(?:float|vec[23]) (?:LTC_\w+|D_Charlie|V_Neubelt|BRDF_Sheen|IBLSheenBRDF)\([\s\S]*?^\}\n/gm,
        "",
      ),
  );
}
// The shaders of three.js keep their indents and empty lines as text.
const flatShaders = {
  name: "flat-shaders",
  apply: "build",
  transform: (code, id) =>
    id.includes("/three/build/")
      ? {
          code: code
            .replace(
              /^(var lights_(?:physical_(?:pars_)?fragment|fragment_begin|pars_begin) = )(".*");$/gm,
              (_, prefix, source) => prefix + trimLights(source) + ";",
            )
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
