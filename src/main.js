import "./style.css";
import level from "./levels/intro.json";
import { advance, applyCommand } from "./game.js";
import { createView } from "./render.js";
import { bindInput } from "./input.js";
import { createUI } from "./ui.js";
import { errorText } from "./guide.js";
import { openSave } from "./save.js";
const save = openSave(level);
const s = save.state;
const canvas = document.querySelector("canvas");
const controller = new AbortController(),
  { signal } = controller;
const view = createView(canvas, s);
let audio;
document.addEventListener(
  "pointerdown",
  () => {
    if (!save.settings.sound || !window.AudioContext) return;
    try {
      audio ??= new AudioContext();
      if (audio.state === "suspended") audio.resume().catch(() => {});
    } catch {
      audio = null;
    }
  },
  { signal },
);
function effect(hz) {
  if (!save.settings.sound || !audio || audio.state !== "running") return;
  const osc = audio.createOscillator(),
    gain = audio.createGain(),
    now = audio.currentTime;
  osc.frequency.setValueAtTime(hz, now);
  osc.frequency.exponentialRampToValueAtTime(hz * 1.35, now + 0.085);
  gain.gain.setValueAtTime(0.035, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
  osc.connect(gain).connect(audio.destination);
  osc.start();
  osc.stop(now + 0.15);
}
function send(c) {
  const result = applyCommand(s, c);
  if (!result.ok) {
    if (!s.completed) {
      ui.message(errorText(result.reasonKey));
      if (c.to) view.play(c.to, "invalid");
      effect(145);
    }
    return;
  }
  if (c.type !== "SET_SPEED") effect(c.type === "UPGRADE_HUB" ? 760 : 430);
  view.rebuild();
  if (c.type === "RESET_LEVEL") view.reset();
  if (c.type === "UPGRADE_HUB") view.play(c.id, "upgrade");
  if (c.type === "BUILD_EDGE") {
    view.play(c.to, "connect");
    for (const p of c.path.slice(1, -1)) view.play("tile" + p, "connect");
  }
  ui.guide();
  save.write(s);
}
const ui = createUI(s, view, send, signal, save);
Object.assign(ui, bindInput(canvas, s, view, ui, signal));
ui.welcome();
let last = 0,
  time = 0,
  dirty = 0,
  checkpoint = 0;
let lastPulse = -Infinity;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
function frame(now) {
  const dt = Math.min(100, now - last);
  last = now;
  if (document.hidden) return;
  const stage = s.stage,
    done = s.completed,
    notice = s.notice,
    delivered = s.total;
  if (s.speed) {
    if (!(reduced.matches || save.settings.reduced)) time += dt * s.speed;
    const tick = s.tick;
    advance(s, dt);
    if (
      !(reduced.matches || save.settings.reduced) &&
      tick !== s.tick &&
      now - lastPulse >= 320
    ) {
      lastPulse = now;
      for (const n of s.nodes)
        if (n.rate && n.stock < n.cap) view.play(n.id, "produce");
      if (s.total > delivered)
        for (const n of s.nodes)
          if (n.demand > n.unmet) view.play(n.id, "delivery");
    }
    if (stage !== s.stage) {
      ui.cancel();
      for (const n of s.nodes)
        if (n.demand > s.level.stages[stage].demand[n.id])
          view.play(n.id, "city");
    }
    if (!delivered && s.total) effect(680);
    if ((!notice && s.notice) || s.completed) {
      effect(900);
      document.body.classList.remove("celebrate");
      requestAnimationFrame(() => document.body.classList.add("celebrate"));
    }
    if (now - dirty >= 200 || done !== s.completed) {
      ui.update();
      dirty = now;
    }
    if (
      now - checkpoint >= 5000 ||
      stage !== s.stage ||
      !!notice !== !!s.notice ||
      s.completed
    ) {
      save.write(s);
      checkpoint = now;
    }
    if (!done && s.completed) ui.finish();
  }
  ui.position();
  view.draw(time, dt, reduced.matches || save.settings.reduced);
}
document.addEventListener(
  "visibilitychange",
  () => {
    last = performance.now();
    ui.leaveBoard();
    if (document.hidden && s.speed) send({ type: "SET_SPEED", speed: 0 });
  },
  { signal },
);
window.addEventListener(
  "pagehide",
  () => {
    if (s.tick || s.spent) save.write(s);
  },
  { signal },
);
view.loop(frame);
if (import.meta.env.DEV) window.__stats = view.stats;
if (import.meta.hot)
  import.meta.hot.dispose(() => {
    controller.abort();
    audio?.close();
    view.dispose();
    document.querySelector("#markers").replaceChildren();
  });
