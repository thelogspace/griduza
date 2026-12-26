import "./style.css";
import level from "./levels/intro.json";
import { advance, applyCommand, createState } from "./game.js";
import { createView } from "./render.js";
import { bindInput } from "./input.js";
import { createUI, errorText } from "./ui.js";
const canvas = document.querySelector("canvas");
const s = createState(level);
const controller = new AbortController(),
  { signal } = controller;
const view = createView(canvas, s);
function send(c) {
  const result = applyCommand(s, c);
  if (!result.ok) {
    if (!s.completed) ui.message(errorText(result.reasonKey));
    return;
  }
  view.rebuild();
  ui.guide();
}
const ui = createUI(s, view, send, signal);
ui.cancel = bindInput(canvas, s, view, ui, signal);
let last = 0,
  time = 0,
  dirty = 0;
function frame(now) {
  const dt = Math.min(100, now - last);
  last = now;
  if (document.hidden) return;
  const stage = s.stage,
    done = s.completed;
  if (s.speed) {
    time += dt * s.speed;
    advance(s, dt);
    if (stage !== s.stage) ui.cancel();
    if (now - dirty >= 200 || done !== s.completed) {
      ui.update();
      dirty = now;
    }
    if (!done && s.completed) ui.finish();
  }
  ui.position();
  view.draw(time);
}
document.addEventListener(
  "visibilitychange",
  () => {
    last = performance.now();
    ui.cancel();
    if (document.hidden) send({ type: "SET_SPEED", speed: 0 });
  },
  { signal },
);
view.loop(frame);
if (import.meta.env.DEV) window.__stats = view.stats;
if (import.meta.hot)
  import.meta.hot.dispose(() => {
    controller.abort();
    view.dispose();
    document.querySelector("#markers").replaceChildren();
  });
