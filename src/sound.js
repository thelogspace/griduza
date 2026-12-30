// Short effects made of a few notes each: [frequency, start, length, wave, level,
// where the pitch goes]. One sound belongs to one event of the player, never to a
// single cube.
const sounds = {
  tap: [[430, 0, 0.12]],
  line: [
    [392, 0, 0.09, "triangle"],
    [587, 0.08, 0.16, "triangle"],
  ],
  invalid: [[190, 0, 0.17, "square", 0.012, 0.6]],
  upgrade: [
    [523, 0, 0.12, "triangle"],
    [659, 0.09, 0.12, "triangle"],
    [784, 0.18, 0.26, "triangle"],
  ],
  growth: [[262, 0, 0.3, "triangle", 0.03, 1.5]],
  delivery: [
    [880, 0, 0.09, "sine", 0.022, 1],
    [1175, 0.07, 0.18, "sine", 0.022, 1],
  ],
  credit: [
    [988, 0, 0.08, "sine", 0.026, 1],
    [1319, 0.08, 0.3, "sine", 0.026, 1],
  ],
  win: [
    [523, 0, 0.14, "triangle"],
    [659, 0.13, 0.14, "triangle"],
    [784, 0.26, 0.14, "triangle"],
    [1047, 0.39, 0.5, "triangle"],
  ],
  loss: [
    [330, 0, 0.22, "triangle", 0.03, 0.94],
    [262, 0.2, 0.24, "triangle", 0.03, 0.94],
    [196, 0.42, 0.5, "triangle", 0.03, 0.9],
  ],
  // Two birds, or one wave on the shore, under everything else.
  land: [
    [2350, 0, 0.09, "sine", 0.005, 1.3],
    [2800, 0.16, 0.12, "sine", 0.005, 0.8],
  ],
};
export function createSound() {
  const sound = { settings: {}, wake, play, stop };
  let audio = null,
    hiss = null;
  // What is still sounding is given up with the context, so nothing piles up
  // while the game is out of sight.
  function stop() {
    audio?.close().catch(() => {});
    audio = null;
  }
  function wake() {
    if (!sound.settings.sound || !window.AudioContext) return;
    try {
      audio ??= new AudioContext();
      if (audio.state === "suspended") audio.resume().catch(() => {});
    } catch {
      audio = null;
    }
  }
  function out(at, length, level, swell) {
    const gain = audio.createGain();
    gain.gain.setValueAtTime(swell ? 0.0001 : level, at);
    if (swell) gain.gain.linearRampToValueAtTime(level, at + length * 0.4);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    gain.connect(audio.destination);
    return gain;
  }
  function wave() {
    const { sampleRate, currentTime: now } = audio;
    if (hiss?.sampleRate !== sampleRate) {
      hiss = audio.createBuffer(1, 2 * sampleRate, sampleRate);
      const data = hiss.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = 2 * Math.random() - 1;
    }
    const source = audio.createBufferSource(),
      filter = audio.createBiquadFilter();
    source.buffer = hiss;
    filter.type = "lowpass";
    filter.frequency.value = 620;
    source.connect(filter).connect(out(now, 1.9, 0.016, true));
    source.start(now);
    source.stop(now + 1.9);
  }
  function play(kind) {
    if (!audio) return;
    if (!sound.settings.sound) return stop();
    if (audio.state !== "running") return;
    if (kind === "coast") return wave();
    for (const [hz, wait, length, type, level, to] of sounds[kind]) {
      const at = audio.currentTime + wait,
        osc = audio.createOscillator();
      osc.type = type ?? "sine";
      osc.frequency.setValueAtTime(hz, at);
      osc.frequency.exponentialRampToValueAtTime(
        hz * (to ?? 1.02),
        at + length,
      );
      osc.connect(out(at, length, level ?? 0.035));
      osc.start(at);
      osc.stop(at + length);
    }
  }
  return sound;
}
