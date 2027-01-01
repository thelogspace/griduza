import { readFileSync } from "node:fs";
// Keep the four recordings available in the standalone HTML without network requests.
const recordings = {
  name: "griduza-sound",
  transformIndexHtml() {
    return ["dock", "grove", "orchard", "menu"].map((id) => ({
      tag: "script",
      attrs: { type: "application/octet-stream", id: "audio-" + id },
      children: readFileSync("assets/audio/" + id + ".mp3").toString("base64"),
      injectTo: "body",
    }));
  },
};
import { shorten } from "./src/short.js";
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
// The maps in a shorter form, see src/short.js.
const shortMaps = {
  name: "short-maps",
  apply: "build",
  enforce: "pre",
  transform: (code, id) =>
    /\/src\/levels\/[\w-]+\.json$/.test(id)
      ? JSON.stringify(shorten(JSON.parse(code)))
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
// Whole parts of the renderer for headsets, reflections, shadows, textures, morphs and
// uniform buffers. The game has none of them, and the renderer still asks these for an
// answer. A new version of three.js that names them otherwise stops the build here.
const idle = {
  "class WebXRManager extends EventDispatcher":
    "{ enabled = false; isPresenting = false; setAnimationLoop() {} dispose() {} getEnvironmentBlendMode() {} }",
  "function WebGLCubeUVMaps( renderer )":
    "{ return { get: ( texture ) => texture, dispose() {} }; }",
  "function WebGLCubeMaps( renderer )":
    "{ return { get: ( texture ) => texture, dispose() {} }; }",
  "function WebGLShadowMap( renderer, objects, capabilities )":
    "{ this.enabled = false; this.render = () => {}; }",
  "function WebGLTextures( _gl, extensions, state, properties, capabilities, utils, info )":
    "{ this.resetTextureUnits = () => {}; }",
  "function WebGLUtils( gl, extensions )": "{ return { convert() {} }; }",
  "function WebGLMorphtargets( gl, capabilities, textures )":
    "{ return { update() {} }; }",
  "function WebGLUniformsGroups( gl, info, capabilities, state )":
    "{ return { bind() {}, update() {}, dispose() {} }; }",
};
// The game draws straight to the screen and moves things by itself. So nothing is read
// back or copied between pictures, and the animation player only waits for a call.
const readBack =
    /^\t\tthis\.(?:readRenderTargetPixels(?:Async)?|copy(?:Framebuffer|Texture)ToTexture|setRenderTarget(?:Textures|Framebuffer)|initRenderTarget|initTexture|compileAsync) = [\s\S]*?^\t\t\};\n/gm,
  player =
    /^(?:\w*KeyframeTrack|PropertyBinding)\.prototype\.\w+ = [\s\S]*?;\n/gm;
function dropIdle(code, id) {
  if (id.endsWith("/three.core.js")) return code.replace(player, "");
  if (!id.endsWith("/three.module.js")) return code;
  code = code.replace(readBack, "");
  for (const [head, body] of Object.entries(idle)) {
    const from = code.indexOf("\n" + head + " {\n"),
      to = code.indexOf("\n}", from);
    if (from < 0) throw Error("three.js has changed: " + head);
    code = code.slice(0, from) + "\n" + head + body + code.slice(to + 2);
  }
  return code;
}
// GLSL reads the same without the spaces around its signs. Lines with # keep theirs.
const shaderText = /^(?:(?:const|var) \w+|\s*\w+:) ?= ?"(?:[^"\\]|\\.)*";$/gm,
  tight = (code) =>
    code.replace(/"(.*)"/, (_, text) =>
      JSON.stringify(
        JSON.parse('"' + text + '"')
          .split("\n")
          .map((line) =>
            line[0] === "#"
              ? line
              : line.replace(/ *([=+\-*/<>(){},;?:&|!]+) */g, "$1"),
          )
          .join("\n"),
      ),
    );
// The shaders of three.js keep their indents and empty lines as text.
const flatShaders = {
  name: "flat-shaders",
  apply: "build",
  transform: (code, id) =>
    id.includes("/three/build/")
      ? {
          code: dropIdle(code, id)
            // Nothing in the game is written to or read from a scene file.
            .replace(/^\t(?:static )?(?:to|from)JSON\([\s\S]*?^\t\}\n/gm, "")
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
            .replace(/(\n|\\n)(?:\s|\\n|\\t)+/g, "$1")
            .replace(shaderText, tight),
          map: null,
        }
      : undefined,
};
export default {
  base: "./",
  plugins: [recordings, recentNotes, shortMaps, flatShaders],
  build: {
    target: "es2022",
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 700,
    // Only three.js writes to the console here, 8 KB of messages nobody reads.
    rolldownOptions: {
      output: { minify: { compress: { dropConsole: true } } },
    },
  },
};
