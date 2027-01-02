import "./style.css";
import {
  advance,
  applyCommand,
  bridgeCells,
  bridgesLeft,
  broken,
  hubsLeft,
  nextTurns,
  rateOf,
  failed,
  passed,
  tick as turn,
  labOf,
  validateCommand,
  node as nodeOf,
} from "./game.js";
import { rules } from "./config.js";
import { firstWay } from "./parcels.js";
import { createPainter, createView } from "./render.js";
import { bindInput } from "./input.js";
import { createUI } from "./ui.js";
import { narrows, nodeName, refusal } from "./guide.js";
import { worst } from "./loss.js";
import { lastCall } from "./timed.js";
import { openSave } from "./save.js";
import { createSound } from "./sound.js";
import { address, arrive, here, moved } from "./region.js";
import { keys, renew } from "./storage.js";
import { chart, completesCampaign } from "./levels.js";
const canvas = document.querySelector("canvas"),
  painter = createPainter(canvas),
  sound = createSound(),
  effect = sound.play;
// A finger allows sound only when it leaves the glass, a mouse as soon as it presses.
for (const type of ["pointerdown", "pointerup", "keydown", "change"])
  document.addEventListener(type, sound.wake);
document.addEventListener("click", (event) => {
  if (event.target.closest?.("dialog button, #menu, #play, #speed"))
    effect("tap");
});
// The page around the board as it was before any game wrote on it.
const blank = ["header", "footer", "#markers", "#help", "#fit", "dialog"].map(
  (place) => [place, document.querySelector(place).cloneNode(true)],
);
renew();
// The menu with its music goes on through all its windows, until a board is entered.
let inMenu = false;
let stop = play();
welcome();
// The opening screen stays until the menu music is heard. Most browsers wait for a tap
// before they play anything, so that tap is asked for here and not lost on a button.
function welcome() {
  const screen = document.querySelector("#opening"),
    dialog = document.querySelector("dialog.home[open]");
  if (!dialog || !sound.wanted() || !screen.showPopover) return screen.remove();
  const before = document.activeElement,
    leave = () => {
      if (screen.classList.contains("gone")) return;
      screen.classList.add("gone");
      setTimeout(() => screen.remove(), 260);
      before?.focus();
    };
  // Only what belongs to the open window can lie above it and still be tapped.
  dialog.append(screen);
  screen.popover = "manual";
  screen.showPopover();
  screen.disabled = false;
  screen.focus();
  screen.onclick = leave;
  sound.open().then((heard) => {
    screen.querySelector("span").textContent = "Başlamak için dokun";
    screen.classList.add("ready");
    const started = heard();
    if (started) started.then(leave, () => {});
    else leave();
  });
}
// Another game in the same page: another level, another map, or the seasons. The old
// picture stays until the new one is drawn, all in one step, so nothing flashes.
function travel(arrival) {
  const settings = stop();
  inMenu = !!arrival.home;
  if (arrival.way !== undefined) {
    const { pathname, search } = location;
    // Only the way in is a step the back button can take back.
    if (arrival.way) history.pushState(null, "", address);
    else history.replaceState(null, "", pathname + search);
  }
  arrive();
  chart();
  document.body.className = "";
  for (const [place, el] of blank) {
    const old = document.querySelector(place),
      fresh = el.cloneNode(true),
      logo = fresh.querySelector("img");
    // The same picture again, so the name of the game does not blink.
    logo?.replaceWith(old.querySelector("img"));
    old.replaceWith(fresh);
  }
  stop = play({ ...arrival, settings });
}
// The seasons have an address of their own, also for the back button.
window.addEventListener(
  "hashchange",
  () => moved() && travel({ home: here() }),
);
// The second tap of a fast pair belongs to the window the first one has closed, not to
// what stands behind it now.
let answer = { at: -Infinity };
for (const type of ["pointerdown", "click"])
  document.addEventListener(
    type,
    (e) => {
      const { clientX: x, clientY: y, timeStamp: at } = e;
      if (e.target.closest?.("dialog")) {
        if (type === "click") answer = { x, y, at };
      } else if (
        at - answer.at < 320 &&
        Math.hypot(x - answer.x, y - answer.y) < 24
      ) {
        e.preventDefault();
        e.stopPropagation();
      } else answer.at = -Infinity; // The player goes on with the game.
    },
    true,
  );
// One game from its first picture to the moment another one takes its place.
function play(arrival = {}) {
  const save = openSave(undefined, arrival.settings);
  const s = save.state;
  if (arrival.vow !== undefined) s.vow = arrival.vow || undefined;
  const controller = new AbortController(),
    { signal } = controller;
  const view = createView(painter, s, effect);
  let // A second line into a city that has not brought anything yet. Kept only
    // while the page is open, so loading a save never repeats the unloading.
    second = null,
    // A new line through the shore of level 5, or from another source in level 7,
    // whose first cube is still to come.
    pass = null,
    // The last step that was paid for: what the cities would have got without it in
    // ten turns, and what really came since. Never saved.
    invest = null,
    // A hub and lines that were just built and have not carried anything yet. Only
    // their first cube is shown, and only while the page is open.
    debut = null,
    maiden = new Set();
  // Cities that have had their first cubes, so a loaded game does not greet them again.
  const greeted = new Set(s.tick ? s.edges.map((e) => e.to) : []);
  const paid = [
    "BUILD_EDGE",
    "UPGRADE_HUB",
    "WIDEN_LINE",
    "REROUTE_EDGE",
    "FIT_HUB",
    "SET_LAB",
  ];
  sound.enter(save.settings);
  document.addEventListener(
    "input",
    (e) => {
      if (e.target.matches(".settings input[type=range]"))
        sound.volumes(save.settings);
    },
    { signal },
  );
  let onward = null;
  // One visual sequence for simultaneous openings, on both maps and weekly gifts.
  // The game has already moved on. Only the poses use the delay.
  function showGrowth(stage) {
    const previous = s.level.stages[stage];
    let delay = 0,
      heard = false;
    for (const n of s.nodes) {
      if (!n.active || n.type === "H") continue;
      const was = n.type === "C" ? previous.demand[n.id] : rateOf(previous, n);
      if (was && !view.grew(n, stage)) continue;
      view.play(
        n.id,
        n.type === "C" ? "grow" : was ? "upgrade" : "raise",
        undefined,
        delay,
      );
      // All of them are up within a third of a second.
      delay = Math.min(280, delay + 70);
      if (was && n.type === "C" && !s.level.endless)
        ui.float("Artık " + n.demand + " paket", [n.x, n.y], "grown");
      // One sound for the whole group, with the first building.
      if (!heard) effect("growth");
      heard = true;
    }
  }
  function send(c) {
    if (c.type === "SET_SPEED" && c.speed && s.notice && s.level.hold)
      return ui.pause();
    const edge = s.edges.find((e) => e.id === c.id),
      node = nodeOf(s, c.id),
      { credits, speed } = s,
      before =
        paid.includes(c.type) && validateCommand(s, c).ok ? nextTurns(s) : null;
    const result = applyCommand(s, c);
    if (!result.ok) {
      if (!s.completed) {
        ui.message(refusal(s, c, result.reasonKey));
        if (c.to) view.play(c.to, "invalid");
        effect("invalid");
      }
      return;
    }
    // Anything else that was done would mix with what is being counted.
    if (c.type !== "SET_SPEED") {
      invest =
        before &&
        // More racks only tell later, in the rush they were filled for.
        c.part !== "rack" &&
        nodeOf(s, c.to ?? c.id)?.type !== "J" &&
        (s.credits < credits || (c.to && edge))
          ? {
              type: c.type,
              id: c.to ?? edge?.to ?? c.id ?? labOf(s).id,
              before,
              got: {},
              turns: 0,
            }
          : null;
      ui.measured(null);
    }
    // In the first level the line to the city only holds what the first one began for
    // as long as it takes to undo it. A game the player paused stays paused.
    const go = speed || onward?.speed,
      built = c.type === "BUILD_EDGE";
    onward =
      s.levelId === "intro" && go && !s.total && (built || c.type === "UNDO")
        ? {
            undo: s.undo,
            speed: go,
            at: built ? performance.now() + 2500 : Infinity,
          }
        : null;
    ui.resuming = !!(onward && built && !s.speed);
    report(c, s.credits - credits, c.path ?? edge?.path, node);
    if (c.type !== "SET_SPEED") {
      // The map no longer shows what the player was following.
      view.trace();
      effect(
        ["UPGRADE_HUB", "WIDEN_LINE", "FIT_HUB"].includes(c.type)
          ? "upgrade"
          : ["PLACE_HUB", "MOVE_HUB", "PLACE_LAB", "ADD_RELAY"].includes(c.type)
            ? "growth"
            : built || c.type === "REROUTE_EDGE"
              ? "line"
              : "tap",
      );
    }
    if (c.type === "WIDEN_LINE") view.widen(c.id);
    if (c.type !== "SET_SPEED") view.flash(moved(c, edge, node));
    view.rebuild();
    if (c.type === "RESET_LEVEL")
      document.querySelectorAll(".bonus").forEach((el) => el.remove());
    if (c.type === "RESET_LEVEL" || c.type === "UNDO") view.reset();
    if (c.type === "UPGRADE_HUB") {
      view.play(c.id, "upgrade");
      // The exits open one after the other as the new floor settles.
      if (!still())
        s.edges
          .filter((e) => e.from === c.id)
          .forEach((e, i) =>
            setTimeout(
              () => {
                if (!still() && node.upgraded && s.edges.includes(e))
                  view.play("tile" + e.path[1], "glow");
              },
              560 + 220 * i,
            ),
          );
    }
    if (["PLACE_HUB", "PLACE_LAB"].includes(c.type))
      view.play(s.nodes.at(-1).id, "raise");
    if (["MOVE_HUB", "FIT_HUB", "ADD_RELAY", "SET_LAB"].includes(c.type))
      view.play(c.id, "upgrade");
    if (c.type === "REROUTE_EDGE") {
      const old = edge.path.map(String);
      for (const p of c.path.slice(1, -1))
        if (!old.includes(String(p))) view.play("tile" + p, "connect");
    }
    // The counter answers for credits, the building tool for a right to build.
    if (c.type === "CHOOSE_GIFT") {
      showGrowth(s.stage - 1);
      const el = document.querySelector(
        c.gift === "credits" ? ".cash" : "#build",
      );
      el.classList.add("gained");
      setTimeout(() => el.classList.remove("gained"), 1600);
      if (c.gift === "credits") celebrateCredit();
      else if (!still())
        el.animate([{}, { transform: "scale(1.15)" }, {}], 450);
    }
    if (["RESET_LEVEL", "UNDO"].includes(c.type)) pass = debut = null;
    if (c.type === "PLACE_HUB") debut = s.nodes.at(-1).id;
    // A line that goes to another city now is a new one there.
    const joins = built || (c.type === "REROUTE_EDGE" && c.to),
      // A line that only got another way is still the same one.
      line = s.edges.find((e) => e.id === c.id) ?? s.edges.at(-1);
    if (joins) maiden.add(line.id);
    if (c.type === "RESET_LEVEL") {
      second = null;
      greeted.clear();
    }
    if (["BUILD_EDGE", "REROUTE_EDGE"].includes(c.type)) {
      const shore = narrows(s).map(String),
        over = bridgeCells(
          { edges: s.edges.filter((e) => e !== line) },
          c.path,
        ),
        cells =
          s.levelId === "rewire" && c.type === "REROUTE_EDGE"
            ? c.path.slice(1, -1)
            : ui.led(c)
              ? // The way the player picked lights up with its first real cube.
                c.path.slice(1, -1)
              : s.level.endless
                ? over
                : c.path.filter((p) => shore.includes(String(p)));
      if (cells.length) pass = { id: line.id, cells, from: s.tick };
      if (over.length) view.raise(line.id);
    }
    if (joins) {
      if (!s.level.endless && nodeOf(s, c.to).type === "C") second = line.id;
      // The road comes up piece by piece towards its end.
      const cells = c.path.slice(1, -1),
        gap = Math.min(70, 560 / (cells.length || 1));
      cells.forEach((p, i) =>
        view.play("tile" + p, "connect", undefined, gap * i),
      );
      view.play(c.to, "connect", undefined, gap * cells.length);
      // The room an earlier choice left is really used now.
      const free = ui.corridor(c);
      if (free.length) {
        for (const p of free) view.play("tile" + p, "relief");
        ui.float("✓ Bıraktığın yol açık", free[free.length >> 1], "good");
      }
    }
    ui.guide();
    save.write(s);
    if (c.type !== "SET_SPEED") played();
  }
  // The menu goes on with the seasons only once something was really done there.
  function played() {
    try {
      if (here()) localStorage.setItem(keys.last, "mevsim");
      else localStorage.removeItem(keys.last);
    } catch {
      // Without room the menu offers the campaign.
    }
  }
  // The cells a line or a hub left, and those it took instead.
  function moved({ type, path, x, y }, edge, node) {
    if (type === "MOVE_HUB") return { hub: [x, y], free: [[node.x, node.y]] };
    if (type !== "REROUTE_EDGE") return null;
    const without = (a, b) => {
      const taken = b.map(String);
      return a.slice(1, -1).filter((p) => !taken.includes(String(p)));
    };
    return { own: without(path, edge.path), free: without(edge.path, path) };
  }
  // Shows a real change of the balance where it happened.
  function report(c, change, path, node) {
    const cell =
      c.type === "REROUTE_EDGE"
        ? null
        : path
          ? path[path.length >> 1]
          : node
            ? [node.x, node.y]
            : [c.x, c.y];
    // All of it comes back, unlike the part a deleted line returns.
    if (c.type === "UNDO")
      ui.float(
        "Geri alındı" +
          (change
            ? " · " + (change > 0 ? "+" : "−") + Math.abs(change) + " kredi"
            : ""),
      );
    else if (c.type === "CHOOSE_GIFT")
      ui.float(
        c.gift === "credits"
          ? "Ödül +" + change + " kredi"
          : c.gift === "hub"
            ? hubsLeft(s) - 1 + " → " + hubsLeft(s)
            : bridgesLeft(s) - 1 + " → " + bridgesLeft(s),
        null,
        "good" + (c.gift === "credits" ? "" : " right " + c.gift),
      );
    else if (c.type === "RESET_LEVEL") ui.float();
    // Not on the board, where it would hide one of the two marked places.
    else if (c.type === "MOVE_HUB") ui.float("Taşındı", null, "good");
    else if (c.type === "PLACE_HUB" && !change)
      ui.float(
        hubsLeft(s) ? hubsLeft(s) + " hakkın kaldı" : "Son merkezin kuruldu",
        // Not on the board, where the hub is being built.
        null,
        "good",
      );
    else if (change < 0)
      ui.float(
        "−" + -change + " kredi",
        // The price falls from the counter, so the new line stays in sight.
        null,
        "price",
      );
    else if (change > 0) {
      // Several lines taken away in a row are one sum, not a pile of notes.
      const again = performance.now() - returned.at < 1500;
      returned = {
        at: performance.now(),
        sum: change + (again ? returned.sum : 0),
      };
      if (again) ui.float();
      ui.float("Geri gelen +" + returned.sum + " kredi", cell, "good");
    }
  }
  let returned = { at: -Infinity };
  // The balance changes once in the simulation. This coin only celebrates it.
  function celebrateCredit() {
    if (still()) return;
    const counter = document.querySelector(".cash i"),
      to = counter.getBoundingClientRect(),
      // From the stage that was just finished, below the counter. The way stays clear
      // of the logo and of the goal.
      origin = document.getElementById("stage").getBoundingClientRect(),
      dx = origin.left + origin.width / 2 - to.left - to.width / 2,
      dy = origin.top + origin.height / 2 - to.top - to.height / 2;
    // One coin, because three of them read as an amount of three.
    document.querySelector(".bonus")?.remove();
    const coin = counter.cloneNode(false);
    coin.className = "bonus";
    coin.ariaHidden = "true";
    coin.style.left = to.left + "px";
    coin.style.top = to.top + "px";
    document.body.append(coin);
    coin.animate(
      [
        {
          transform: "translate(" + dx + "px," + dy + "px) scale(.55)",
          opacity: 0,
        },
        {
          transform: "translate(" + dx + "px," + (dy - 14) + "px) scale(1.5)",
          opacity: 1,
          offset: 0.25,
        },
        {
          transform:
            "translate(" + dx * 0.4 + "px," + dy * 0.4 + "px) scale(1.2)",
          opacity: 1,
          offset: 0.65,
        },
        { transform: "translate(0,0) scale(.78)", opacity: 1 },
      ],
      { duration: 640, easing: "ease-in-out" },
    ).onfinish = () => coin.remove();
    counter.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(1.4)", filter: "brightness(1.3)" },
        { transform: "scale(1)" },
      ],
      { delay: 490, duration: 440 },
    );
  }
  // Another state in the place of the open one: a lost week from its start, and the
  // finished game again afterwards. Everything that watched the old one lets go.
  function swap(state) {
    for (const key of Object.keys(s)) if (!(key in state)) delete s[key];
    Object.assign(s, state);
    invest = pass = second = onward = debut = null;
    ui.resuming = false;
    maiden.clear();
    document.querySelectorAll(".bonus").forEach((el) => el.remove());
    ui.measured(null);
    ui.float();
    view.trace();
    view.rebuild();
    view.reset();
  }
  const ui = createUI(s, view, send, signal, save, swap, travel);
  Object.assign(ui, bindInput(canvas, s, view, ui, signal));
  ui.grew = showGrowth;
  ui.welcome(arrival);
  // The last delivery, or the city that could wait no longer, stays in sight for a
  // moment before the result. One tap goes on at once.
  function close() {
    const wait = new AbortController(),
      on = { capture: true, signal: wait.signal },
      show = () => {
        if (wait.signal.aborted) return;
        wait.abort();
        document.body.classList.remove("closing");
        if (!s.completed) return;
        ui.finish();
        // A finger that was still busy on the board must not press a button here.
        const { style } = document.querySelector("dialog");
        style.pointerEvents = "none";
        setTimeout(() => (style.pointerEvents = ""), 350);
      },
      // The city that waited too long, or the one that went short the most.
      gap = !s.lost && failed(s) && worst(s),
      city = s.nodes.find((n) => n.id === (s.lost ?? (gap && gap.id)));
    signal.addEventListener("abort", () => wait.abort(), on);
    if (city) {
      document.body.classList.add("closing");
      view.play(city.id, "invalid");
      // Of a timed level the last crate that breaks says it.
      if (s.lost)
        ui.float(
          nodeName(s, city.id) + " artık bekleyemedi",
          [city.x, city.y],
          "lost",
        );
    }
    document.addEventListener(
      "pointerdown",
      (e) => {
        e.preventDefault();
        e.stopPropagation();
        show();
      },
      on,
    );
    document.addEventListener("keydown", show, on);
    // The first time the campaign ends, its buildings answer one after the other.
    // A tap goes on at once, and without motion there is nothing to wait for.
    const finale =
      s.completed &&
      !s.trial &&
      !save.best &&
      !still() &&
      passed(s) &&
      completesCampaign(s.levelId, save);
    // The last packages are in. The map is calm for a moment before the numbers come.
    if (!failed(s) && !s.trial) {
      const n = s.nodes.find((n) => n.demand && !n.unmet);
      if (n) ui.float("Son paketler ulaştı", [n.x, n.y], "grown");
    }
    if (finale)
      s.nodes.forEach((n, i) => view.play(n.id, "upgrade", undefined, 110 * i));
    // After any other win its cities answer, all within a third of a second.
    else if (!failed(s) && !still())
      s.nodes
        // Those that got all of the last turn, not one picked by chance.
        .filter((n) => n.demand && !n.unmet)
        .forEach((n, i) =>
          view.play(n.id, "city", undefined, Math.min(280, 70 * i)),
        );
    setTimeout(show, city ? 1300 : finale ? 1900 : still() ? 0 : 1100);
  }
  let last = performance.now(),
    time = 0,
    dirty = 0,
    checkpoint = 0;
  let called = false,
    lastPulse = -Infinity,
    chimed = 0;
  // The first cube that something new really moves. A hub that turns cubes around
  // says more than a factory that loads, so only the stronger one is shown.
  function begins(flows = (e) => e.flow) {
    const way = ({ path }, end) => {
        const [[a, b], [x, y]] = end ? path.slice(-2).reverse() : path;
        return [x - a, y - b];
      },
      first = s.edges.filter((e) => flows(e) && maiden.has(e.id)),
      into = debut && s.edges.find((e) => e.to === debut && e.flow),
      out = debut && s.edges.find((e) => e.from === debut && e.flow);
    for (const e of first) maiden.delete(e.id);
    if (into && out) {
      if (still()) {
        view.flash({ own: out.path.slice(1, -1) });
        view.rebuild();
      } else
        view.play(
          debut,
          "turn",
          Object.assign(way(into, true), { 2: way(out) }),
        );
      debut = null;
      return true;
    }
    const line = first.find((e) =>
      s.nodes.some((n) => n.id === e.from && n.rate),
    );
    if (!line || still()) return false;
    view.play(line.from, "load", way(line));
    return true;
  }
  // The very first box is seen on its whole way before it is counted. The turn that
  // delivers it waits for it once, and only where no clock runs.
  function rides(dt) {
    if (s.total || s.level.timed || s.level.endless || still())
      return (way = null);
    if (way?.key !== s.edges) {
      if (s.carry + dt * s.speed < rules.tickMs) return (way = null);
      const probe = structuredClone({ ...s, level: undefined });
      probe.level = s.level;
      turn(probe);
      if (!probe.total) return (way = null);
      way = { key: s.edges, ...firstWay(probe, time) };
      begins((e) => way.ahead.has(e.id));
    }
    return time < way.there;
  }
  let way = null;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const still = () => reduced.matches || save.settings.reduced;
  function frame(now) {
    const dt = Math.min(100, now - last);
    last = now;
    if (document.hidden) return;
    const shown = document.querySelector("dialog[open]");
    inMenu =
      !!shown?.matches(":not(.ending)") &&
      (inMenu || shown.classList.contains("home"));
    sound.scene(s, inMenu);
    if (
      onward &&
      now >= onward.at &&
      s.undo === onward.undo &&
      !document.querySelector("dialog[open]")
    )
      send({ type: "SET_SPEED", speed: onward.speed });
    const stage = s.stage,
      done = s.completed,
      notice = s.notice,
      choosing = s.choosing,
      delivered = s.total,
      { credits } = s;
    // The last cubes of a finished network keep moving while it is looked at.
    const watched = ui.watching() && !still();
    if (watched) time += dt;
    if (s.speed) {
      if (!(reduced.matches || save.settings.reduced)) time += dt * s.speed;
      const tick = s.tick,
        breaks = s.level.timed && broken(s);
      if (!rides(dt)) advance(s, dt);
      if ((!notice && s.notice) || (!choosing && s.choosing)) {
        invest = null;
        ui.measured(null);
      } else if (invest && tick !== s.tick) {
        for (const n of s.nodes)
          if (n.demand)
            invest.got[n.id] = (invest.got[n.id] ?? 0) + n.demand - n.unmet;
        invest.turns++;
        // A level that ends sooner is compared over the turns it really had.
        const over = invest.turns === 10 || s.completed;
        // After a loss only its reason is shown.
        if (
          over &&
          invest.turns > 4 &&
          invest.before[invest.turns] &&
          !(s.completed && failed(s))
        )
          ui.measured({ ...invest, before: invest.before[invest.turns] });
        if (over) invest = null;
      }
      if (tick !== s.tick && begins()) lastPulse = now;
      if (
        !(reduced.matches || save.settings.reduced) &&
        tick !== s.tick &&
        now - lastPulse >= 320
      ) {
        lastPulse = now;
        for (const n of s.nodes)
          if (n.rate && n.stock < n.cap) view.play(n.id, "produce");
          else if (
            n.type === "H" &&
            s.edges.some((e) => e.from === n.id && e.flow)
          )
            view.play(n.id, "transfer");
        // A city that got only a part, or a turn that broke a crate, has nothing to
        // be glad about.
        if (stage === s.stage && (!s.level.timed || broken(s) === breaks))
          // One after the other for the eye. The turn itself is already counted.
          s.nodes
            .filter((n) => n.demand && !n.unmet)
            .forEach((n, i) =>
              view.play(n.id, "delivery", undefined, Math.min(280, 70 * i)),
            );
      }
      if (stage !== s.stage) {
        ui.began();
        ui.cancel();
        ui.measured(null);
        view.trace();
        showGrowth(stage);
      }
      // One light along the line with the first cube that really takes this way.
      if (pass && !s.edges.some((e) => e.id === pass.id)) pass = null;
      else if (
        pass &&
        s.tick > pass.from &&
        s.edges.find((e) => e.id === pass.id).flow
      ) {
        const { cells, id } = pass;
        const edge = s.edges.find((e) => e.id === id);
        pass = null;
        if (still()) {
          view.flash({ own: cells });
          view.rebuild();
        } else
          cells.forEach((p, i) =>
            setTimeout(() => {
              if (!still() && s.edges.includes(edge))
                view.play("tile" + p, "glow", s.level.endless && 0.4);
            }, 110 * i),
          );
      }
      // The second line into a city really brought its first cubes. Says nothing
      // about the shortage, which the depot can still be hiding.
      const line = second && s.edges.find((e) => e.id === second);
      if (!line) second = null;
      else if (line.flow) {
        second = null;
        const [x, y] = line.path.at(-1),
          [a, b] = line.path.at(-2);
        if (!still()) view.play(line.to, "unload", [a - x, b - y]);
        if (s.edges.filter((e) => e.to === line.to).length > 1) {
          ui.float("İkinci hattan paket geldi", [x, y], "good delivery");
          ui.count(line.to);
        }
      }
      // A city that opened later gets its first cubes. Said once, and nothing stops.
      // In the turn that opens it, nothing has come there yet.
      for (const n of s.total > delivered && stage === s.stage ? s.nodes : []) {
        if (!(n.demand > n.unmet) || greeted.has(n.id)) continue;
        greeted.add(n.id);
        if (!delivered || s.level.endless) continue;
        view.play(n.id, "city");
        ui.float(
          nodeName(s, n.id) + " ilk paketini aldı",
          [n.x, n.y],
          "good delivery",
        );
      }
      if (!delivered && s.total) {
        const { id, x, y } = s.nodes.find((n) => n.demand > n.unmet);
        effect("delivery");
        chimed = now;
        view.play(id, "city");
        ui.float("+" + s.total + " teslimat", [x, y], "good delivery");
        // The counter and the hint tell the same delivery in the same moment.
        dirty = 0;
      }
      if (!notice && s.notice) {
        if (s.credits > credits) celebrateCredit();
        ui.float(
          "Aşama ödülü +" + (s.credits - credits) + " kredi",
          null,
          "good",
        );
        if (s.level.hold) {
          s.speed = 0;
          setTimeout(
            () =>
              s.notice &&
              !signal.aborted &&
              !document.querySelector("dialog[open]") &&
              ui.pause(),
            still() ? 300 : 1500,
          );
        }
      }
      const paid = !choosing && s.choosing;
      if (paid) {
        // The week is paid here, once. The window with the gift comes after it.
        ui.payday(still() ? 0 : 1100);
        view.rebuild();
        celebrateCredit();
        ui.float(
          "Hafta geliri +" + (s.credits - credits) + " kredi",
          null,
          "good",
        );
      }
      if (failed(s)) {
        // What was still being celebrated ends here as well.
        document.body.classList.remove("celebrate");
        document.querySelectorAll(".bonus").forEach((el) => el.remove());
        effect("loss");
      }
      // A week that was only tried has nothing to celebrate.
      else if (
        (!notice && s.notice) ||
        (s.completed && (!s.trial || s.trial.shift)) ||
        paid
      ) {
        effect(s.completed ? "win" : "credit");
        document.body.classList.remove("celebrate");
        requestAnimationFrame(() => document.body.classList.add("celebrate"));
      }
      // At normal speed a delivery is heard now and then, never each cube.
      if (
        !s.completed &&
        !s.notice &&
        !paid &&
        s.total > delivered &&
        s.speed === 1 &&
        now - chimed > 1800
      ) {
        effect("delivery");
        chimed = now;
      }
      // A reward stops or slows the updates, so the counter must be right at once.
      // The clock can stop by itself, and then no later turn would show that.
      if (
        now - dirty >= 200 ||
        !s.speed ||
        done !== s.completed ||
        credits !== s.credits
      ) {
        ui.update();
        dirty = now;
      }
      if (
        now - checkpoint >= 5000 ||
        stage !== s.stage ||
        !!notice !== !!s.notice ||
        paid ||
        s.completed
      ) {
        save.write(s);
        checkpoint = now;
      }
      if (!done && s.completed) close();
    }
    ui.position();
    // One short sign that the last seconds have begun, not one for each of them.
    const call = lastCall(s, s.speed || 1);
    if (call && !called && s.speed) effect("hub");
    called = call;
    view.draw(time, dt, still(), watched, way?.ahead);
  }
  document.addEventListener(
    "visibilitychange",
    () => {
      last = performance.now();
      if (document.hidden) sound.stop();
      else sound.wake();
      ui.leaveBoard();
      if (document.hidden && s.speed) send({ type: "SET_SPEED", speed: 0 });
    },
    { signal },
  );
  // The game is open in two tabs. The older one takes up the newer save as soon as the
  // player comes back to it, instead of writing over it.
  let behind = false;
  const catchUp = (e) => {
    if (!behind || document.hidden) return;
    e.stopPropagation();
    location.reload();
  };
  window.addEventListener(
    "storage",
    (e) => {
      behind ||= save.overtaken(e);
    },
    { signal },
  );
  for (const type of ["visibilitychange", "pointerdown", "keydown"])
    document.addEventListener(type, catchUp, { signal, capture: true });
  window.addEventListener(
    "pagehide",
    () => {
      if (s.tick || s.spent || s.vow) save.write(s);
    },
    { signal },
  );
  view.fit();
  frame(last);
  view.loop(frame);
  if (import.meta.env.DEV) window.__stats = view.stats;
  return () => {
    if (s.tick || s.spent || s.vow) save.write(s);
    save.close();
    controller.abort();
    view.dispose();
    return save.settings;
  };
}
