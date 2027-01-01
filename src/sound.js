// Griduza • İskele. One mono sound bank, decoded once per audio session.
export function createSound() {
  let settings,
    audio,
    limit,
    noise,
    mix,
    bed,
    fx,
    nature,
    music,
    background,
    inMenu = false,
    next,
    water,
    bank,
    delivery,
    traffic,
    quiet,
    last,
    previous;
  const random = Math.random;
  function stop() {
    water?.stop();
    background = water = bank = null;
    audio?.close().catch(() => {});
    audio = limit = mix = bed = null;
  }
  // The opening screen gets the music ready before the browser lets it play. What comes
  // back tells, once it is ready, when it is really heard.
  async function open() {
    inMenu = true;
    wake();
    const heard = audio?.resume();
    await track("menu");
    return () => heard;
  }
  // Change boards without losing the browser's audio unlock or replaying old sounds.
  function enter(options) {
    settings = options;
    if (!settings.sound) return stop();
    // The menu plays on while another game is laid out behind it.
    if (audio && !inMenu) {
      water?.stop();
      water = null;
      if (background?.buffer) background.stop();
      background = null;
      mix.disconnect();
      connect();
    }
  }
  function connect() {
    mix = audio.createGain();
    mix.gain.value = 2.1;
    mix.connect(limit);
    bed = audio.createGain();
    bed.gain.value = 0.57;
    fx = audio.createGain();
    nature = audio.createGain();
    music = audio.createGain();
    fx.connect(mix);
    nature.connect(mix);
    music.connect(mix);
    bed.connect(nature);
    volumes(settings);
    quiet = false;
    next = 0;
    delivery = -1;
    traffic = audio.currentTime + 4;
    last = -1;
    previous = "";
  }
  const wanted = () => settings.sound && settings.music !== 0;
  function wake() {
    if (!settings.sound || !window.AudioContext || document.hidden) return;
    try {
      if (!audio || audio.state === "closed") {
        audio = new AudioContext();
        const context = audio;
        const data = document.getElementById("audio-dock")?.textContent.trim();
        if (data)
          context
            .decodeAudioData(
              Uint8Array.from(atob(data), (c) => c.charCodeAt(0)).buffer,
            )
            .then((b) => {
              if (audio === context) {
                bank = b;
                next = 0;
              }
            })
            .catch(() => {});
        // Leave room for a building, a delivery and a reward on the same frame.
        limit = audio.createDynamicsCompressor();
        limit.threshold.value = -6;
        limit.knee.value = 5;
        limit.release.value = 0.15;
        limit.connect(audio.destination);
        connect();
      }
      if (audio.state !== "running") audio.resume().catch(() => {});
    } catch {
      stop();
    }
  }

  // Positive pitch for a struck body, negative for the cutoff of a noise layer.
  function voice(
    hz,
    delay,
    length,
    volume,
    end = hz,
    attack = 0.004,
    pan = 0,
    ambient = false,
  ) {
    const at = audio.currentTime + delay,
      until = at + length;
    const gain = audio.createGain(),
      amp = gain.gain;
    amp.setValueAtTime(0, at);
    amp.linearRampToValueAtTime(volume, at + attack);
    amp.exponentialRampToValueAtTime(volume * 0.025, until - 0.008);
    amp.linearRampToValueAtTime(0, until);
    const dest = ambient ? bed : fx;
    if (pan) {
      const side = audio.createStereoPanner();
      side.pan.value = pan;
      gain.connect(side).connect(dest);
    } else gain.connect(dest);
    const source =
      hz < 0 ? audio.createBufferSource() : audio.createOscillator();
    let filter = source;
    if (hz < 0) {
      if (noise?.sampleRate !== audio.sampleRate) {
        const rate = audio.sampleRate;
        noise = audio.createBuffer(1, rate * 3, rate);
        const data = noise.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = random() * 2 - 1;
      }
      source.buffer = noise;
      source.loop = true;
      filter = audio.createBiquadFilter();
      filter.type = "bandpass";
      filter.Q.value = 0.8;
      source.connect(filter);
    }
    filter.frequency.setValueAtTime(Math.abs(hz), at);
    filter.frequency.exponentialRampToValueAtTime(
      Math.abs(end),
      at + length * 0.65,
    );
    filter.connect(gain);
    if (hz < 0) source.start(at, random() * 3);
    else source.start(at);
    source.stop(until);
  }

  // A short wooden catch, with a hollow body and a dry edge.
  function knock(hz, at, level) {
    voice(hz * 1.28, at, 0.15, level, hz);
    voice(hz * 2.65, at, 0.065, level * 0.47, hz * 2.3, 0.002);
    voice(-2600, at, 0.044, level * 0.82, -840, 0.002);
  }
  function ring(hz, at, level, length, pan = 0) {
    voice(hz, at, length, level, hz, 0.006, pan);
    voice(hz * 2.014, at, length * 0.52, level * 0.38, hz * 2, 0.003, pan);
    voice(hz * 3.93, at, length * 0.22, level * 0.14, hz * 3.93, 0.002, pan);
  }

  // Encoder delay and decoder delay together are 1105 samples at 24 kHz.
  function sample(id, level, delay = 0, rate = 1, pan = 0) {
    if (!bank) return false;
    const source = audio.createBufferSource(),
      amp = audio.createGain(),
      side = audio.createStereoPanner();
    source.buffer = bank;
    source.playbackRate.value = rate;
    side.pan.value = pan;
    amp.gain.value = level;
    source
      .connect(amp)
      .connect(side)
      .connect(id === 10 ? bed : fx);
    const offset = 1105 / 24000 + id * 0.5;
    if (id === 10) {
      water = source;
      source.loop = true;
      source.loopStart = offset;
      source.loopEnd = offset + 8;
      amp.gain.setValueAtTime(0, audio.currentTime);
      amp.gain.linearRampToValueAtTime(level, audio.currentTime + 1.8);
      source.start(0, offset + random() * 7);
    } else source.start(audio.currentTime + delay, offset, 0.48);
    return true;
  }
  function play(kind) {
    if (!kind || !audio || !settings.sound || audio.state !== "running") return;
    const now = audio.currentTime;
    if (now - last < 0.07 && (kind === previous || kind === "tap")) return;
    if (kind === "delivery") {
      if (now - delivery < 0.42) return;
      delivery = now;
    }
    if (["win", "loss", "credit", "upgrade", "growth"].includes(kind)) {
      bed.gain.cancelScheduledValues(now);
      bed.gain.setTargetAtTime(0.09, now, 0.04);
      bed.gain.setTargetAtTime(quiet ? 0.15 : 0.57, now + 0.55, 0.35);
    }
    previous = kind;
    last = now;
    const pitch = 0.965 + random() * 0.07;
    switch (kind) {
      case "tree":
        for (let i = 0; i < 4; i++)
          voice(
            -1850 - random() * 1450,
            0.058 * i,
            0.15,
            0.045 / (1 + i * 0.4),
            -1060,
            0.026,
          );
        break;
      case "tile":
        if (!sample(5, 0.072, 0, pitch * 1.45)) knock(243 * pitch, 0, 0.036);
        break;
      case "locked":
      case "rock":
        voice(-680, 0, 0.12, 0.12, -380);
        knock(183 * pitch, 0, 0.045);
        break;
      case "factory":
        if (!sample(3, 0.14, 0, pitch * 0.78)) knock(191, 0, 0.07);
        break;
      case "hub":
        if (!sample(2, 0.13, 0, pitch)) knock(310, 0, 0.07);
        ring(440, 0.08, 0.023, 0.34);
        break;
      case "city":
      case "landmark":
        ring(617 * pitch, 0, 0.04, 0.23);
        break;
      case "edge":
      case "tap":
        if (!sample(4, 0.107, 0, pitch * 1.14)) knock(395 * pitch, 0, 0.052);
        break;
      case "invalid":
        voice(-1250, 0, 0.21, 0.1, -410, 0.022);
        voice(267, 0, 0.26, 0.062, 146, 0.013);
        break;
      case "line":
        if (!sample(1, 0.18, 0, pitch, -0.12)) knock(281, 0, 0.094);
        sample(5, 0.13, 0.095, pitch * 1.22, 0.12);
        ring(660, 0.14, 0.037, 0.38);
        break;
      case "delivery":
        if (!sample(random() < 0.5 ? 5 : 6, 0.102, 0, pitch * 1.18))
          knock(508, 0, 0.036);
        ring(880, 0.04, 0.019, 0.25);
        break;
      case "credit":
        sample(3, 0.085, 0, 1.32);
        ring(1318, 0.025, 0.032, 0.32, -0.16);
        ring(1760, 0.117, 0.027, 0.45, 0.16);
        break;
      case "growth":
        if (!sample(7, 0.18, 0, 0.82)) knock(160, 0, 0.093);
        sample(8, 0.094, 0.06, 0.94);
        ring(440, 0.23, 0.04, 0.55);
        break;
      case "upgrade":
        if (!sample(7, 0.18)) knock(196, 0, 0.1);
        sample(0, 0.135, 0.105, 1.05);
        sample(4, 0.11, 0.181, 1.21);
        ring(660, 0.24, 0.046, 0.58, -0.16);
        ring(990, 0.34, 0.036, 0.68, 0.16);
        break;
      case "win":
        sample(6, 0.16);
        voice(-440, 0, 1.2, 0.034, -4200, 0.29);
        ring(330, 0, 0.063, 1.25, -0.25);
        ring(495, 0.075, 0.048, 1.32, 0.25);
        ring(827, 0.24, 0.029, 1.48);
        ring(1320, 0.32, 0.014, 1.61, -0.2);
        break;
      case "loss":
        if (!sample(7, 0.14, 0, 0.74)) knock(174, 0, 0.082);
        ring(329, 0, 0.046, 0.65);
        ring(220, 0.18, 0.059, 1.04);
    }
  }
  function scene(s, home) {
    if (!audio) return;
    if (!settings.sound) return stop();
    if (audio.state !== "running") return;
    const now = audio.currentTime;
    if (home !== inMenu) {
      inMenu = home;
      const old = mix;
      old.gain.setTargetAtTime(0, now, 0.055);
      if (background?.buffer) background.stop(now + 0.32);
      water?.stop(now + 0.32);
      background = water = null;
      connect();
    }
    if (home) {
      if (!background) track("menu");
      return;
    }
    if (quiet !== !s.speed) {
      quiet = !s.speed;
      bed.gain.cancelScheduledValues(now);
      bed.gain.setTargetAtTime(quiet ? 0.15 : 0.57, now, 0.22);
    }
    if (now < next) return;
    const coast = s.level.endless
      ? s.level.seed % 3 === 0
      : s.level.land
        ? s.level.land[5] === "beacon"
        : ["far-point", "rewire"].includes(s.level.id);
    const night = ["night-hub", "night-shift"].includes(s.level.id);
    if (coast && !water) sample(10, night ? 0.032 : 0.043, 0, 0.94);
    const snow =
      s.level.land?.[5] === "snow" ||
      s.level.id === "master" ||
      (s.level.endless && s.level.seed % 3 === 2);
    if (!coast && !snow) track(night ? "orchard" : "grove");
    const pan = random() - 0.5;
    voice(-260, 0, 8, 0.033, -370, 1.86, pan, true);
    voice(
      coast ? -870 : -620,
      0.25,
      5,
      night ? 0.01 : 0.016,
      -1150,
      1.7,
      -pan,
      true,
    );
    next = now + 2.5 + random();
    if (night && coast) {
      for (let i = 0; i < 3; i++)
        voice(
          3400 + i * 34,
          0.55 + i * 0.099,
          0.081,
          0.0016,
          3480,
          0.018,
          pan,
          true,
        );
    } else if (!coast && random() < 0.45) sampleRustle();
    function sampleRustle() {
      for (let i = 0; i < 3; i++)
        voice(-2400, 0.18 * i, 0.41, 0.019, -1370, 0.058, pan, true);
    }
    if (s.speed && s.total && now > traffic) {
      voice(-460, 0, 3, 0.031, -240, 1.32, -0.55, true);
      voice(-720, 0.67, 2.8, 0.021, -370, 1, 0.55, true);
      traffic = now + 10 + random() * 12;
    }
  }

  function volumes(v) {
    if (!audio) return;
    for (const [node, key, base] of [
      [fx, "effects", 80],
      [nature, "ambience", 40],
      [music, "music", 45],
    ]) {
      const level = Math.max(0, Math.min(100, v[key] ?? base)) / base;
      if (audio.currentTime === 0) node.gain.value = level;
      else node.gain.setTargetAtTime(level, audio.currentTime, 0.024);
    }
  }
  async function track(id) {
    if (!audio || background) return;
    const data = document.getElementById("audio-" + id)?.textContent.trim();
    if (!data) return;
    const ctx = audio,
      src = ctx.createBufferSource();
    background = src;
    try {
      const b = await ctx.decodeAudioData(
        Uint8Array.from(atob(data), (c) => c.charCodeAt(0)).buffer,
      );
      if (ctx !== audio || background !== src) return;
      const gain = ctx.createGain(),
        at = ctx.currentTime;
      const menu = id === "menu";
      gain.gain.setValueAtTime(0, at);
      gain.gain.linearRampToValueAtTime(
        menu ? 0.103 : id === "grove" ? 0.052 : 0.033,
        at + (menu ? 0.45 : 1.8),
      );
      src.buffer = b;
      src.loop = true;
      src.loopStart = 1105 / 32000;
      src.loopEnd =
        src.loopStart + (menu ? 30.038 : id === "grove" ? 14.2 : 12.2);
      src.playbackRate.value = menu ? 1 : 0.9 + random() * 0.15;
      src.connect(gain).connect(menu ? music : bed);
      src.start(at, src.loopStart + (menu ? 0 : random() * 8));
    } catch {
      if (background === src) background = null;
    }
  }
  return { open, wanted, enter, wake, play, stop, scene, volumes };
}
