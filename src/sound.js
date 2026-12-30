// Small physical sounds. The first impact and the resonances have independent
// envelopes. A shared noise buffer supplies paper, wind, surf and distant wheels.
export function createSound() {
  let settings,
    audio,
    limit,
    noise,
    mix,
    bed,
    next,
    call,
    traffic,
    quiet,
    last,
    previous;
  const random = Math.random;
  function stop() {
    audio?.close().catch(() => {});
    audio = limit = mix = bed = null;
  }
  // Change boards without losing the browser's audio unlock or replaying old sounds.
  function enter(options) {
    settings = options;
    if (!settings.sound) return stop();
    if (audio) {
      mix.disconnect();
      connect();
    }
  }
  function connect() {
    mix = audio.createGain();
    mix.gain.value = 2.1;
    mix.connect(limit);
    bed = audio.createGain();
    bed.gain.value = 1.15;
    bed.connect(mix);
    quiet = false;
    next = 0;
    call = audio.currentTime + 2;
    traffic = audio.currentTime + 4;
    last = -1;
    previous = "";
  }
  function wake() {
    if (!settings.sound || !window.AudioContext || document.hidden) return;
    try {
      if (!audio || audio.state === "closed") {
        audio = new AudioContext();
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
    const dest = ambient ? bed : mix;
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
  function play(kind) {
    if (!kind || !audio || !settings.sound || audio.state !== "running") return;
    const now = audio.currentTime;
    if (now - last < 0.07 && (kind === previous || kind === "tap")) return;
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
        knock(243 * pitch, 0, 0.036);
        break;
      case "locked":
      case "rock":
        voice(-680, 0, 0.12, 0.12, -380);
        knock(183 * pitch, 0, 0.045);
        break;
      case "factory":
        knock(191, 0, 0.07);
        voice(-2700, 0.026, 0.19, 0.04, -810);
        break;
      case "hub":
        knock(310, 0, 0.07);
        knock(460, 0.046, 0.048);
        break;
      case "city":
      case "landmark":
        ring(617 * pitch, 0, 0.04, 0.23);
        break;
      case "edge":
      case "tap":
        knock(395 * pitch, 0, 0.064);
        break;
      case "invalid":
        voice(-1250, 0, 0.21, 0.1, -410, 0.022);
        voice(267, 0, 0.26, 0.062, 146, 0.013);
        break;
      case "line":
        knock(281 * pitch, 0, 0.115);
        voice(-700, 0, 0.17, 0.09, -3400, 0.058);
        ring(662 * pitch, 0.063, 0.061, 0.32);
        break;
      case "delivery":
        knock(508 * pitch, 0, 0.04);
        ring(907 * pitch, 0.023, 0.029, 0.26);
        break;
      case "credit":
        for (let i = 0; i < 3; i++) {
          const at = i * 0.061;
          voice(-3600, at, 0.052, 0.054);
          ring([1321, 1780, 1583][i], at, 0.046, 0.43, i * 0.25 - 0.25);
        }
        break;
      case "growth":
      case "upgrade":
        voice(-380, 0, 0.48, 0.15, -2100, 0.14);
        knock(158, 0, 0.14);
        knock(302, 0.11, 0.1);
        ring(kind === "upgrade" ? 785 : 587, 0.21, 0.074, 0.68);
        break;
      case "win":
        voice(-440, 0, 1.2, 0.135, -4200, 0.29);
        ring(330, 0, 0.11, 1.25, -0.25);
        ring(495, 0.075, 0.088, 1.32, 0.25);
        ring(827, 0.24, 0.075, 1.48);
        ring(1320, 0.32, 0.047, 1.61, -0.2);
        break;
      case "loss":
        voice(-1100, 0, 0.9, 0.092, -250, 0.11);
        voice(368, 0, 0.73, 0.071, 284, 0.04);
        voice(231, 0.09, 1.1, 0.085, 164, 0.08);
    }
  }

  // Long overlapping swells do not restart with the game clock. Only the
  // soundscape is ducked for a pause, never the reward for the last action.
  function scene(s) {
    if (!audio) return;
    if (!settings.sound) return stop();
    if (audio.state !== "running") return;
    const now = audio.currentTime;
    if (quiet !== !s.speed) {
      quiet = !s.speed;
      bed.gain.setTargetAtTime(quiet ? 0.45 : 1.15, now, 0.22);
    }
    if (now < next) return;
    const coast = s.level.endless
      ? s.level.seed % 3 === 0
      : s.level.land
        ? s.level.land[5] === "beacon"
        : !["intro", "tight-network", "master"].includes(s.levelId);
    const pan = random() - 0.5,
      swell = 0.78 + random() * 0.44;
    // A broad bed, then the moving edge of foam or a gust in the canopy.
    voice(-265, 0, 7.6, 0.107, -420 * swell, 1.65, pan, true);
    voice(
      coast ? -820 : -560,
      0.32,
      4.8,
      coast ? 0.084 : 0.058,
      (coast ? -1380 : -980) * swell,
      1.4 * swell,
      -pan,
      true,
    );
    voice(
      coast ? -3600 : -2400,
      0.8,
      3.85,
      (coast ? 0.028 : 0.017) * swell,
      -1260,
      1.1 * swell,
      pan,
      true,
    );
    next = now + 2.22 + random() * 1.15;
    // Small bubbles after the crest, or the rustle at the end of a gust.
    if (swell > 1) {
      for (let i = 0; i < 4; i++) {
        const at = 1.7 + i * 0.12 + random() * 0.09;
        if (coast) {
          const hz = 510 + random() * 590;
          voice(hz, at, 0.09, 0.004, hz * 1.48, 0.008, pan, true);
        } else voice(-3100, at, 0.21, 0.013, -1380, 0.046, pan, true);
      }
    }
    if (now > call) {
      const hz = (coast ? 1150 : 2180) * (0.92 + random() * 0.16);
      voice(hz, 0, 0.29, 0.006, hz * 1.28, 0.065, pan, true);
      if (!coast)
        voice(hz * 0.93, 0.42, 0.12, 0.004, hz * 1.16, 0.022, pan, true);
      voice(
        hz * 1.2,
        0.2,
        coast ? 0.52 : 0.21,
        0.005,
        hz * 0.8,
        0.055,
        pan,
        true,
      );
      call = now + 8 + random() * 14;
    }
    if (s.speed && s.total && now > traffic) {
      voice(-460, 0, 3, 0.08, -240, 1.32, -0.6, true);
      voice(-720, 0.67, 2.8, 0.058, -370, 1, 0.6, true);
      voice(176, 0, 3.6, 0.013, 124, 1.5, 0, true);
      traffic = now + 7 + random() * 9;
    }
  }
  return { enter, wake, play, stop, scene };
}
