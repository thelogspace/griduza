import { element, get, offerRow } from "./dom.js";
import { campaignTour, tour } from "./journey.js";
import { race } from "./maps.js";
import { bestMove, copy, keep, periodResult, startFor } from "./period.js";
import { mapOf, sameMap } from "./save.js";
import { counted } from "./endless.js";
import { calmNow, calmText } from "./calm.js";
import {
  levelResult,
  endlessResult,
  comparison,
  trialResult,
} from "./results.js";
import { helpContent, versionLabel, shape } from "./about.js";
import {
  allowed,
  nights,
  applyCommand,
  bridgeCells,
  bridgesLeft,
  broken,
  crates,
  createState,
  diagnosis,
  fair,
  hubsLeft,
  kindOf,
  labOf,
  shelves,
  node as nodeOf,
  opened,
  sold,
  offers,
  opensAt,
  opensNext,
  passed,
  rateOf,
  recovered,
  route,
  starLimit,
  paid,
  starsFor,
  started,
  trial,
  trialLine,
  validateCommand,
  weekIncome,
  begin as beginSeason,
  trialPay,
} from "./game.js";
import { rules } from "./config.js";
import { purposes, fund, region } from "./region.js";
import {
  receivers,
  budget,
  buildName,
  explain,
  fedBy,
  forecast,
  chain,
  giftBoth,
  giftOpens,
  giftPlan,
  needs,
  nextLine,
  served,
  fallsTo,
  growsTo,
  makesNext,
  narrowNext,
  mostUrgent,
  planText,
  playPlan,
  shortLater,
  shortNow,
  strained,
  waiting,
  flowRatio,
  directOrHub,
  hubBill,
  hubLine,
  nearEnds,
  withHub,
  draftSum,
  reach,
  afterHub,
  nextLines,
  needed,
  nodeName,
  noLine,
  pricesAfter,
  refusal,
  reroute,
  upcoming,
  supplier,
  swing,
  cutOff,
  lossCause,
  lossScene,
  supplied,
} from "./guide.js";
import { firstTry, verdict, mastery, missed, tried, tries } from "./review.js";
import { shield, vow, vowLine } from "./vow.js";
import { guidance } from "./hints.js";
import {
  completesCampaign,
  doors,
  levels,
  levelNumber,
  mapsOf,
  nextLevel,
  partOf,
  parts,
} from "./levels.js";
import {
  ahead as nextPeriod,
  decisive,
  effect,
  firstHelp,
  partNames,
  passing,
  secondsLeft,
  lastCall,
  standing as periodText,
  overrun,
} from "./timed.js";
import { boatSigns } from "./ferry.js";
import { cause, gaps, reason, worst } from "./loss.js";
import {
  brokenAt,
  course,
  createCrates,
  createCulprit,
  firstSigns,
  icon,
  placeOf,
  progress,
  row as crateRow,
  timeline,
} from "./crates.js";
import { createSeasons } from "./seasons.js";
import { keepShift, shiftOf, shiftResult, snapshot } from "./shift.js";
import { createMenu } from "./menu.js";
import { createInspection } from "./inspection.js";
const icons = {
  menu: "M4 6h16M4 12h16M4 18h16",
  build:
    "M7 18h6a4 4 0 0 0 4-4V9M7 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0M20 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  remove: "M3 6h18M9 5V3h6v2M5 7l1 14h12l1-14M10 10v7M14 10v7",
  undo: "M10 4 3 10l7 6M4 10h10a5 5 0 1 1 0 10h-3",
  speed: "m3 5 8 7-8 7zM13 5l8 7-8 7z",
  play: "M6 3v18l14-9z",
  pause: "M6 4h3v16H6zM15 4h3v16h-3z",
  credits: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 8v8",
  hub: "M3 10l9-6 9 6v10H3zM9 20v-6h6v6",
  store: "M3 11l9-6 9 6v9H3zM7 20v-6h10v6M7 17h10",
  joint: "M2 19h20M8 19c0-7 9-3 9-13M13 9l4-5 4 5",
  relay: "M3 20h18M5 20V9h8v11M16 13h6M19 10l3 3-3 3M8 13h2M8 16h2",
  lab: "M9 3h6M10 3v6L4.5 19a2 2 0 0 0 1.8 2h11.4a2 2 0 0 0 1.8-2L14 9V3M7.5 15h9",
  bridge: "M2 18h20M5 18V7M19 18V7M5 9q7 8 14 0",
  gear: "M10.1 5.0L10.3 2.1L13.7 2.1L13.9 5.0L15.6 5.6L17.8 3.8L20.2 6.2L18.4 8.4L19.0 10.1L21.9 10.3L21.9 13.7L19.0 13.9L18.4 15.6L20.2 17.8L17.8 20.2L15.6 18.4L13.9 19.0L13.7 21.9L10.3 21.9L10.1 19.0L8.4 18.4L6.2 20.2L3.8 17.8L5.6 15.6L5.0 13.9L2.1 13.7L2.1 10.3L5.0 10.1L5.6 8.4L3.8 6.2L6.2 3.8L8.4 5.6zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6",
  fit: "M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5M9 12h6M12 9v6",
};
const svg = (k) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="' +
  (["play", "pause", "speed"].includes(k) ? "currentColor" : "none") +
  '"><path d="' +
  icons[k] +
  '"/></svg>';

// What a new kind of building does, as a small moving picture beside its first words.
const ways = {
  joint: ["M2 27H42", "M16 27V9H42"],
  relay: ["M2 27H20", "M20 27V9H42"],
  lab: ["M2 18H18V8H42", "M2 18H18V29H42"],
  store: ["M2 26H42"],
};
const demo = (thing) =>
  '<svg viewBox="0 0 44 36" class="demo">' +
  ways[thing].map((d) => '<path d="' + d + '" class="road"/>').join("") +
  (thing === "joint"
    ? '<circle cx="16" cy="27" r="5"/>'
    : '<path d="' +
      {
        relay: "M13 20h14v13H13z",
        lab: "M12 11h12v14H12z",
        store: "M12 14l10-8 10 8v10H12z",
      }[thing] +
      '" class="house"/>') +
  (thing === "lab" ? [ways.lab[0], ways.lab[0], ways.lab[1]] : ways[thing])
    .map(
      (d, i) =>
        '<rect x="-3" y="-3" width="6" height="6" rx="1.5" class="box" style="offset-path:path(\'' +
        d +
        "');animation-delay:" +
        -0.8 * i +
        's"/>',
    )
    .join("") +
  "</svg>";

const set = (id, text) => {
  if (get(id).textContent !== text) get(id).textContent = text;
};
export function createUI(s, view, send, signal, save, swap, travel) {
  const settings = save.settings;
  const name = (id) => nodeName(s, id);
  const node = (id) => nodeOf(s, id);
  let seasons = null;
  const intro = s.levelId === "intro",
    endless = !!s.level.endless,
    showCrates = createCrates(
      s,
      view,
      () => settings.reduced || document.hidden || dialog.open,
    ),
    culprit = createCulprit(s);
  document.querySelector("canvas").ariaLabel = s.level.name + " oyun alanı";
  const dialog = document.querySelector("dialog");
  if (!intro && !endless) {
    const plan = element("button");
    plan.id = "plan";
    plan.onclick = () => {
      ui.hold();
      // With a line on the board the question is what it would bring.
      if (ui.pending()) showTrial(s.stage + Number(!!s.notice), true);
      else showPlan();
    };
    get("stage").before(plan);
    plan.append(get("stage"), element("i"));
  }
  set("version", versionLabel);
  set("build", buildName(s));
  for (const el of document.querySelectorAll("[data-icon]"))
    el.insertAdjacentHTML("afterbegin", svg(el.dataset.icon));
  // A city's label goes below it when it would cover a building standing behind.
  const covers = (n) =>
    s.level.nodes.find((o) => o.id === n.id)?.labelBelow ??
    (n.type === "C" &&
      s.nodes.some((o) => {
        const dx = n.x - o.x,
          dy = n.y - o.y;
        return (
          dx + dy > 0 &&
          dx + dy <= 4 &&
          Math.abs(dx - dy) <= (o.type === "C" ? 4 : 3)
        );
      }));
  const labels = new Map(),
    places = new Map();
  // The names of a plan on the board keep off the lines it shows.
  const tied = (n) =>
    ranks.has(n.id) || (panel.effects.size > 0 && panel.keep.includes(n));
  // Endless maps are large, so every place around a building is compared on the
  // screen: above or below it, and as far to the side as the arrow can follow.
  // The place a name already has is a little cheaper, so it stays while zooming.
  function freest(n, x, half, h, rows, taken, width, sideRow) {
    const last = places.get(n.id),
      red = labels.get(n.id).classList.contains("alert"),
      body = Math.max(6, view.scale() / 2),
      others = s.nodes
        .filter((o) => o !== n && o.active)
        .map((o) => {
          const [u, v] = view.project(o.x, o.y, 0.65);
          if (o.type !== "C") return [false, u, v, 0];
          // A tall city is seen up to its roof.
          const rise =
            (v - view.project(o.x, o.y, Math.max(0.9, view.top(o)) - 0.25)[1]) /
            2;
          return [true, u, v - rise, rise];
        });
    let best;
    function consider(left, row, cost, place, dir = 0) {
      if (place === last) cost -= 1;
      const hit = (u, v, w, z) =>
        Math.abs(u - left) < half + w && Math.abs(v - row - h / 2) < h / 2 + z;

      for (const [city, u, v, rise] of others) {
        // Keep the tap target free even if every option grazes a roof.
        if (!city && hit(u, v, 2, view.scale() * 0.2 + 1)) cost += 20;
        else if (hit(u, v, body, body + rise))
          cost += city && !hit(u, v + rise, 0, 0) ? 1.5 : 4;
      }
      // Numbered names have a ring around them, and so has a red one.
      const ring = ranks.size ? 6 : red ? 3 : -2;
      for (const [u, v, w] of taken)
        if (hit(u, v, w + ring, h / 2 + ring))
          cost += ranks.size || selection.later?.id === n.id ? 40 : 8;
      // A name moves aside for the line that is being compared.
      for (const p of shown) {
        const [u, v] = view.project(...p, 0.24);
        if (hit(u, v, 2, 2)) cost += 2;
      }
      if (!best || cost < best.cost) best = { cost, left, row, dir, place };
    }
    function sides(cost) {
      for (const dir of [-1, 1]) {
        const left = x + dir * (half + body + 10);
        if (left >= half + 5 && left <= width - half - 5)
          consider(left, sideRow, cost, "side" + dir, dir);
      }
    }
    // Keep both ends of the two routes visible, even on a small board.
    if (tied(n) && sideRow != null) sides(-2);
    for (const [i, row] of rows.entries()) {
      // Two cities above an open panel share one row on a short screen, so a
      // name may also stand right beside the one that took its place.
      if (panel.keep.includes(n) && !tied(n))
        for (const [j, [u, v, w]] of taken.entries())
          if (Math.abs(v - row - h / 2) < h)
            for (const dir of [-1, 1])
              consider(
                clamp(u + dir * (w + half + 4), half + 5, width - half - 5),
                row,
                i * 0.2 + 1,
                i + ":" + j + ":" + dir,
              );
      for (const side of [0, -0.5, 0.5, -1, 1]) {
        consider(
          clamp(x + side * (half - 10), half + 5, width - half - 5),
          row,
          i * 0.2 + Math.abs(side) * 0.4,
          i + ":" + side,
        );
        if (best.cost <= (last ? -1 : 0)) return best;
      }
    }
    if ((best.cost > 1 || last?.startsWith("side")) && sideRow != null)
      sides(1);
    return best;
  }
  function createLabel(n) {
    const el = element("span");
    el.className = "label";
    el.id = "label-" + n.id;
    el.dataset.type = n.type;
    el.style.setProperty(
      "--color",
      endless && n.type !== "H"
        ? ["#ffc321", "#b48cff"][n.kind]
        : { P: "#ffc321", H: "#00cfba", C: "#91d922", R: "#b48cff" }[n.type],
    );
    // Purple also gets a round mark, so the colour is not the only difference.
    el.classList.toggle("round", endless && n.kind === 1);
    get("markers").append(el);
    labels.set(n.id, el);
  }
  // Buildings can come and go in levels where the player places hubs.
  function syncLabels() {
    for (const [id, el] of labels)
      if (!s.nodes.some((n) => n.id === id)) {
        el.remove();
        labels.delete(id);
      }
    for (const n of s.nodes) {
      if (!labels.has(n.id)) createLabel(n);
    }
  }
  let rate = 1,
    previous = 0,
    selection = {},
    suggestion = {},
    displayed,
    feedback = "",
    refused = "",
    lastInput = performance.now(),
    idle = false,
    pulsed = false,
    praise = 0,
    // The note about two equal lines is for the first pair in the level that
    // teaches it. Every page load starts here, so later levels would repeat it.
    tip = save.bestOf("short-path") ? "done" : "new";
  const ui = {
    mode: "build",
    message,
    command: send,
    // Once for every picture. The window of the week opens here and nowhere else.
    position() {
      position();
      if (s.choosing && !looking && !dialog.open && performance.now() >= payday)
        chooseGift();
    },
    guide,
    update,
    glance,
    canPlace: (cell) => canPlace(cell),
    ghost: () =>
      stands(selection.command) &&
      selection.command.type !== "ADD_RELAY" &&
      !feedback
        ? [selection.command.x, selection.command.y]
        : null,
    carry,
    place,
    weigh,
    weighs,
    // True when the next tap on a building, or on its name, answers which one to
    // measure, false when that is known. Nothing when no line is being measured.
    asking: () => (weighing ? !!weighing.asks : pair ? false : undefined),
    // A hub is shown on the board but not built yet.
    placing: () => stands(selection.command) || !!seen,
    signAt,
    calm: () => get("confirm").disabled,
    explainPlace,
    sign,
    // A new period has begun and the player has not touched it yet.
    began() {
      if (shift()) s.trial.nets[s.stage - 1] = snapshot(s);
      if (s.level.timed && (!s.trial || shift())) starts = keep(starts, s);
      if (beat()) announce(s.stage + 1 + ". aşama", beat(), true);
    },
    leaveBoard() {
      // The plan and its trial must not offer a line that was just discarded.
      const refresh = dialog.open && ui.pending();
      ui.cancel();
      if (refresh) showPlan();
    },
    remove,
    finish,
    welcome,
    // The window with the gift waits this long for the coin of the week.
    payday(ms) {
      payday = performance.now() + ms;
      markWeek();
    },
    float,
    // Ten real turns after a paid step, next to what the same turns would have
    // brought without it. Whatever is done next takes it away.
    measured(m) {
      const visible = floats.find(({ el }) =>
        el.classList.contains("measured"),
      );
      if (visible) unfloat(visible);
      panel.last = null;
      if (!m || intro) return;
      const target = node(m.id),
        cities = s.nodes
          .filter((n) => n.demand)
          .map(({ id }) => ({
            id,
            got: m.got[id] ?? 0,
            more: (m.got[id] ?? 0) - (m.before[id] ?? 0),
          })),
        own = cities.filter((c) => target.type !== "C" || c.id === m.id),
        sum = (key) => own.reduce((v, c) => v + c[key], 0),
        more = sum("more"),
        less = cities.filter((c) => c.more < 0),
        sign = (v) => (v > 0 ? "+" : "−") + Math.abs(v),
        what =
          name(m.id) +
          ({
            UPGRADE_HUB: " yükseltmesi",
            FIT_HUB: " ek kapısı",
            SET_LAB: "",
          }[m.type] ?? " hattı"),
        turns =
          (target.type === "C" ? "" : "şehirlere ") +
          m.turns +
          " turda " +
          sum("got") +
          " paket",
        than = more ? "bu hamleyle " + sign(more) : "fark etmedi";
      panel.last = {
        id: m.id,
        what,
        more,
        less: less.map((c) => c.id),
        text: what + "\n" + turns + "\n" + than,
        note:
          "Son hamle · " +
          what +
          ": " +
          turns +
          ", " +
          than +
          "." +
          less
            .filter((c) => target.type !== "C" || c.id !== m.id)
            .map((c) => " " + name(c.id) + " " + sign(c.more) + " paket.")
            .join(""),
        until: s.tick + 40,
      };
      if (!endless) return;
      const others = cities.filter((c) => c.more > 0 && c.id !== m.id),
        asks = m.turns * target.demand,
        // What holds the network back now, by the same measure as every card.
        short = shortNow(s);
      panel.last.note +=
        others
          .map((c) => " " + name(c.id) + " " + sign(c.more) + " paket.")
          .join("") +
        (target.demand
          ? " Açık " +
            (asks - m.before[m.id]) +
            " → " +
            (asks - m.got[m.id]) +
            " paket."
          : "") +
        (short ? " Şimdi " + explain(s, short).title + "." : "");
      // From the factory to the gate, once in a run and only for a real relief.
      if (relieved || more <= 0 || target.demand <= rules.branch) return;
      relieved = true;
      const cells = chain(s, m.id)
        .reverse()
        .flatMap((e) => e.path.slice(1, -1));
      if (
        settings.reduced ||
        matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        view.flash({ own: cells });
        view.rebuild();
      } else
        cells.forEach((p, i) =>
          setTimeout(
            () => !signal.aborted && view.play("tile" + p, "glow", 0.4),
            70 * i,
          ),
        );
    },
    // From now on the name of this city shows what really arrives, for a while.
    count: (id) => (counting = { id, from: s.tick - 1 }),
    // Only an explicit city tap needs this hint. Empty ground never calls factories.
    stray(n, edge) {
      if (
        !intro ||
        n?.type !== "C" ||
        ui.mode !== "build" ||
        endless ||
        s.level.hubs ||
        s.edges.length ||
        edge
      )
        return false;
      message(
        "Paketi fabrika gönderir. Şimdi fabrikaya dokun.",
        name(n.id) + " seçildi",
      );
      return true;
    },
    // The building a warning is about. A tap on it opens the reasons at once.
    // A tap means the card where a city is held back, and in a level with a clock where
    // no line can start any more.
    troubled: (n) =>
      !!n &&
      (shortNow(s)?.cause === n ||
        (s.level.timed && s.edges.filter((e) => e.from === n.id).length > 1)),
  };
  // Short notes about something that really happened, at a cell or, without
  // one, under the credit counter. They only show, the game never reads them.
  const floats = [];
  function float(text, cell, tone = "") {
    // Without a text, only clear what an earlier game left behind.
    while (floats.length > (text ? 2 : 0)) unfloat(floats[0]);
    if (!text) return;
    const el = element("span"),
      note = { el, cell };
    el.className = "float " + tone;
    el.ariaHidden = "true";
    el.textContent = text;
    // A gift carries its own sign, as on its button.
    const [, gift] = tone.split("right ");
    if (gift) el.insertAdjacentHTML("afterbegin", svg(gift));
    // A right to build is shown on the tool that spends it.
    (cell
      ? get("markers")
      : tone.includes("right")
        ? get("build")
        : get("credits").parentElement
    ).append(el);
    note.timer = setTimeout(
      () => unfloat(note),
      tone.includes("measured") ? 3200 : 1600,
    );
    floats.push(note);
  }
  function unfloat(note) {
    clearTimeout(note.timer);
    note.el.remove();
    floats.splice(floats.indexOf(note), 1);
  }
  signal.addEventListener("abort", () =>
    floats.forEach((n) => clearTimeout(n.timer)),
  );
  const clamp = (value, min, max) => Math.max(min, Math.min(value, max));
  const panel = {
    anchor: null,
    trouble: null,
    // The hub whose panel led to the line being drawn, so giving the line up
    // leads back to the same choice.
    asked: null,
    // Buildings that must remain visible while the panel is open.
    keep: [],
    // The hub that is looking for another cell.
    moving: null,
    // The city for which the player began a way of several steps, so the rest of
    // it is offered next. It is worked out again after every change.
    saving: null,
    // What an open panel would change for each city, shown on the names.
    effects: new Map(),
    // The line that would go first out of its building, see firstSigns().
    first: null,
    // Cities that the shown move leaves short in the next stage, and the note
    // beside the building where the cubes get stuck.
    soon: new Set(),
    // Cubes in ten turns next to what is asked for, while a network is measured.
    takes: new Map(),
    because: null,
    // The two ways of a standing line that an open panel is about, and what a tap
    // on each of them does.
    routes: null,
    feeds: null,
    // The place a loss is explained at.
    stuck: null,
    ways: {},
    // The other way the player looked at before deleting a line.
    onward: null,
    // The city whose card shows the lines behind it.
    follows: null,
    guarded: null,
    // The last paid step whose ten turns are over. Lives only in memory.
    last: null,
  };
  // Cities the open hub panel counts a line for, with the price of each.
  let marks = new Map(),
    // Whether the panel has drawn anything on the board.
    drawn = false,
    // A waiting city and the building that could supply it.
    matched = [],
    // The cells of a line that such a panel compares.
    shown = [],
    // Between two weeks: the window waits for the coin, or for the player who
    // wants to look at the map first.
    payday = 0,
    looking = false,
    // The gift, the city and the cell the player looks at then, see glance().
    seen = null,
    // The two cities of that map in the week they were planned for. Not saved.
    order = null,
    // The first busy city that was really helped is told once along its lines.
    relieved = false,
    // The second tap of a fast pair would land on the board under the window.
    // How the waiting of each city turned last, see relief().
    turns = new Map(),
    // Signs on the cells where the offered line needs a bridge.
    signs = [],
    // The city, and the factory if the player wants both lines, that a hub which
    // is not built yet is measured to, with their first price.
    weighing = null,
    // A second hub that is only drawn, next to the one that is being looked at. It
    // is numbered, keeps its own ends and is gone with everything else that was
    // not paid. Neither of the two exists in the game.
    pair = null,
    pairing = false,
    // The plan of two drafts that is kept while another one is made from it, and
    // both of them played on copies. Gone with the drafts, and never saved.
    kept = null,
    played = null,
    // The player asked for two from the start, so the first place leads on.
    both = false,
    // The draft that was not built with the first one. It waits as long as that hub
    // stands and a right is left.
    waits = null,
    // The two buildings of the last one, to go on from after a step back.
    dropped = null,
    // The player follows the optional goal of a finished level on the board. Until
    // they decide, a map with three stars shows it when the last network missed it.
    tracking,
    anew = false,
    // The place of each city in a plan for two lines.
    ranks = new Map(),
    // A city whose new line has just begun to bring something, see count().
    counting = null,
    // The other city the free exit of a weighed hub could go to.
    ahead = null,
    // The one that is shown now, with its dashed way.
    aimed = null,
    // The city a new hub was asked for, while its place and factory are chosen.
    aiming = null,
    // How far the board has moved up to keep them in sight, and should.
    lift = 0,
    lifted = 0;

  function mark(lines = [], nodes = [], preview = null, pair = []) {
    if (
      !lines.length &&
      !nodes.length &&
      !panel.keep.length &&
      !preview &&
      !drawn
    )
      return;
    matched = pair;
    marks = new Map();
    panel.effects = new Map();
    panel.first = null;
    panel.soon = new Set();
    panel.takes = new Map();
    if (panel.because) {
      panel.because.el.remove();
      signs = signs.filter((o) => o !== panel.because);
      panel.because = null;
    }
    signs = signs.filter((o) => !o.gain || o.el.remove());
    panel.routes = panel.boats = null;
    ranks = new Map(
      lines.filter((l) => l.rank).map(({ id, rank }) => [id, rank]),
    );
    panel.keep = s.nodes.filter(
      (n) => nodes.includes(n) || lines.some((l) => l.id === n.id),
    );
    if (ranks.size)
      panel.keep.sort(
        (a, b) => Number(ranks.has(b.id)) - Number(ranks.has(a.id)),
      );
    // Another card is about something else than the city that was followed.
    if (preview && !panel.follows) view.trace();
    if (drawn || preview) view.rebuild(preview);
    drawn = !!preview;
    shown = preview?.path.slice(1, -1) ?? [];
    if (preview?.later) shown.push(...preview.later.slice(1, -1));
    panel.feeds = panel.stuck = null;
    // Back at once, so a tap right after closing meets the board where it is.
    const back = view.framePlan() || lifted !== 0;
    lift = lifted = 0;
    if (back) {
      view.lift(0);
      position();
    }
    for (const { id, cost } of lines)
      marks.set(id, [...(marks.get(id) ?? []), cost]);
    update();
  }
  // The lines of a city that is short stay in sight when its card is closed, until
  // the board is tapped or something changes.
  dialog.addEventListener(
    "close",
    () => {
      if (dialog.open) return;
      if (panel.follows && !dialog.querySelector(".headline.lack"))
        view.trace();
      panel.follows = null;
      mark();
    },
    { signal },
  );
  function roofHeight(n) {
    if (n.type === "H") return n.upgraded ? 2.4 : 1.7;
    // Only cities outgrow this. The names of the factories keep their places.
    return n.type === "C"
      ? Math.max(2.05, view.top(n) + 0.18 + view.above(n))
      : 2.05 + view.above(n);
  }
  // The city with the least time left, while the player has moved it out of sight.
  // Nothing moves by itself, and not at all while a line or a place is chosen.
  let before = null,
    lost = null,
    // The first city to help when it is out of sight, critical or not.
    away = null;
  function findLost(width, top, bottom) {
    const list =
        dialog.open || s.choosing || selection.source || selection.command
          ? []
          : endless
            ? waiting(s)
            : // In the campaign a city that goes short out of sight is named as well.
              s.nodes
                .filter((n) => n.unmet > 0 && s.tick > 5 && !s.completed)
                .map(({ id }) => ({ id, critical: true })),
      hidden = (c) => {
        const n = c && node(c.id),
          [x, y] = n ? view.project(n.x, n.y) : [];
        return n && (x < 8 || x > width - 8 || y < top || y > bottom)
          ? n
          : null;
      },
      low = list.find((c) => c.critical),
      far = hidden(list[0]);
    lost = hidden(low);
    if (far !== away) {
      away = far;
      update();
    }
    const text = lost
      ? "! " +
        name(lost.id) +
        (endless ? " ≈" + patienceOf(low) + " sn" : " eksik")
      : "";
    if (get("fit").dataset.city === text) return;
    get("fit").dataset.city = text;
    get("fit").ariaLabel = lost
      ? name(lost.id) + " bekliyor, haritada göster"
      : "Haritayı ortala";
  }
  // The very first line is shown on the map itself: a finger that goes from the
  // factory to the hub, until the player begins a line.
  let finger = null;
  function leadFinger() {
    const shown =
      intro &&
      settings.guide &&
      !s.edges.length &&
      !dialog.open &&
      !selection.source;
    if (!shown) {
      finger?.remove();
      finger = null;
      return;
    }
    if (!finger) {
      finger = element("i");
      finger.id = "finger";
      finger.ariaHidden = "true";
      get("markers").append(finger);
      update();
    }
    const [from, to] = ["p", "h"].map((id) => {
        const { x, y } = node(id);
        return view.project(x, y);
      }),
      t = settings.reduced ? 1 : Math.min(1, (performance.now() % 2200) / 1500);
    finger.style.transform =
      "translate(" +
      from.map((v, i) => v + (to[i] - v) * t + "px").join() +
      ")";
  }
  // The price over a shut gate. It never takes a tap, and goes when the gate opens.
  let toll = null;
  // The place the line over the only bridge goes to.
  function bridgeUser(cell) {
    const e = s.edges.find((e) =>
        e.path.some((p) => String(p) === String(cell)),
      ),
      to = e && node(e.to);
    return to ? name(to.id) : "boş";
  }
  function gateSign() {
    const { gate, passes } = s.level,
      cells = gate?.cells ?? passes[0],
      text = gate ? "Geçit · " + gate.price : "Köprü · " + bridgeUser(cells[0]);
    if (s.gate) {
      toll?.remove();
      toll = null;
      return [];
    }
    if (!toll) {
      toll = element("span", text, "trip toll");
      get("markers").append(toll);
    }
    if (toll.textContent !== text) toll.textContent = text;
    const [x, a] = cells[0],
      [w, b] = cells.at(-1),
      [u, v] = view.project((x + w) / 2, (a + b) / 2, gate ? 2.1 : 1);
    toll.style.transform =
      "translate(" +
      Math.round(u) +
      "px," +
      Math.round(v) +
      "px) translate(-50%,-100%)";
    return [[u, v - toll.offsetHeight / 2, toll.offsetWidth / 2]];
  }
  signal.addEventListener("abort", () => toll?.remove());
  function position() {
    if (dialog.open && (panel.anchor || panel.keep.length)) pin(panel.anchor);
    if (lifted !== lift) {
      const step = settings.reduced ? 0 : 0.55 * (lifted - lift);
      lifted = Math.abs(step) < 1 ? lift : lift + step;
      view.lift(lifted);
    }

    const { top, bottom, width } =
      get("markers").parentElement.getBoundingClientRect();
    findLost(width, top, bottom);
    leadFinger();
    const hint = get("hint").getBoundingClientRect(),
      taken = [],
      panelTop =
        panel.keep.length && dialog.open && !beside()
          ? dialog.getBoundingClientRect().top
          : bottom;
    firstSigns(s, view, get("markers"), panel.first, taken);
    if (s.level.ferry)
      taken.push(...boatSigns(s, view, get("markers"), panel.boats));
    if (s.level.gate || s.level.passes?.length === 1) taken.push(...gateSign());
    // The order of two cities is asked for over the board.
    if (looking && !get("via").hidden) {
      const r = get("via").getBoundingClientRect();
      for (const y of [r.top + 12, r.bottom - 12])
        taken.push([r.left + r.width / 2, y - top, r.width / 2]);
    }
    // Names make room for the signs of an offered bridge.
    for (const { el, cell, hub, side, below } of signs) {
      const half = el.offsetWidth / 2,
        h = el.offsetHeight,
        [middle, roof] = view.project(...cell, hub ? 0.4 : 1),
        // A reason stands beside its building, so the roof and the name stay free.
        x =
          hub || below
            ? clamp(middle, half + 5, width - half - 5)
            : middle + (side ? Math.min(view.scale() * 0.8, 30) : 0);
      let y = below
        ? view.project(...cell)[1] + view.scale() * 0.5 + h
        : side
          ? view.project(...cell)[1] + h * 0.45
          : roof - (hub ? 5 : 0);
      if (hub) {
        const [u, v] = view.project(...hub, 0.5);
        if (Math.abs(u - x) < half + 12 && v < y + 8 && v > y - h - 14)
          y = view.project(...cell)[1] + view.scale() * 0.5 + 5 + h;
      }
      el.style.transform =
        "translate(" +
        Math.round(x) +
        "px," +
        Math.round(y) +
        "px) translate(-50%,-100%)";
      taken.push([x, y - h / 2, half]);
      // Names leave both places of the pair in sight as well.
      if (hub)
        for (const c of [cell, hub]) {
          const [u, v] = view.project(...c, 0.3);
          taken.push([u, v, view.scale() * 0.6]);
        }
    }
    const planned = (id) =>
      looking && seen
        ? seen.nodes.includes(id)
        : [weighing, pair?.weighing].some((w) =>
            [w?.city, w?.factory].includes(id),
          );
    if (!get("card").hidden)
      placeCard(
        taken,
        top,
        (get("via").hidden ? hint : get("via").getBoundingClientRect()).top,
      );
    // The two round buttons over the board never hide a name.
    for (const id of ["help", "fit"]) {
      const r = get(id).getBoundingClientRect();
      for (const y of [r.top + 8, r.bottom - 8])
        taken.push([r.left + r.width / 2, y, r.width / 2]);
    }
    // Numbered cities have fewer positions than their sources near a corner.
    if (!get("swap").hidden) {
      const r = get("swap").getBoundingClientRect(),
        half = r.width / 2;
      taken.push([r.left + half, r.top + 8, half]);
    }
    // With two drafts the cities they feed choose their place before the factories.
    const early = (n) => (n.type === "C" ? 2 : 1) * Number(planned(n.id)),
      order = pair ? [...s.nodes].sort((a, b) => early(b) - early(a)) : s.nodes;
    for (const n of ranks.size ? panel.keep : order) {
      const el = labels.get(n.id);
      if (el.classList.contains("hidden")) continue;
      const [x, y] = view.project(n.x, n.y, roofHeight(n)),
        base = view.project(n.x, n.y)[1],
        h = el.offsetHeight,
        half = el.offsetWidth / 2,
        upper = y - 11 - h,
        lower = base + 22;
      // Keep price tags clear of earlier building names and the open panel.
      const price = marks.has(n.id),
        abovePanel =
          panel.keep.includes(n) ||
          (marks.size > 0 && n.active && base < panelTop),
        limit = abovePanel
          ? Math.min(bottom, panelTop)
          : // A name of the campaign or of the plan never slips under the bar.
            (!endless || selection.later?.id === n.id || planned(n.id)) &&
              hint.left < x + half &&
              hint.right > x - half
            ? Math.min(bottom, hint.top)
            : bottom,
        fits = lower + h <= limit - 5,
        rows = [upper, lower, upper + 9, lower - 10].filter(
          (y) => y >= top + 5 && y + h <= limit - 5,
        );
      // A short screen may leave no room directly above a roof. Still let
      // adjacent names spread out instead of clamping both to the same row.
      if (abovePanel && !rows.length && limit - top >= h + 10)
        rows.push(clamp(upper, top + 5, limit - h - 5));
      const sideRow = base - view.scale() / 2 - h / 2,
        spot =
          (price ||
            endless ||
            abovePanel ||
            shown.length > 0 ||
            levelNumber(s.levelId) > 7) &&
          rows.length &&
          freest(
            n,
            x,
            half,
            h,
            rows,
            taken,
            width,
            sideRow >= top + 5 && sideRow + h <= limit - 5 ? sideRow : null,
          );
      if (spot) places.set(n.id, spot.place);
      const below = spot
        ? spot.row > base
        : upper < top + 5 || (fits && covers(n));
      el.classList.toggle("below", below);
      el.classList.toggle("west", spot?.dir === -1);
      el.classList.toggle("east", spot?.dir === 1);
      const offset = n.id === "p" ? -14 : n.id === "c1" ? 12 : 0;
      const left = clamp(
          spot ? spot.left : x + offset,
          half + 5,
          width - half - 5,
        ),
        row = spot
          ? spot.row
          : clamp(below ? lower : upper, top + 5, limit - h - 5);
      // The name of a later city gives way to the names and buildings of today, but not
      // while a sign speaks about it.
      const gives =
        spot?.cost >= 4 &&
        !signs.some((o) => o.id === n.id) &&
        el.classList.contains("soon") &&
        selection.later?.id !== n.id &&
        !planned(n.id);
      el.style.visibility =
        gives ||
        x < 0 ||
        x > width ||
        base < top ||
        y > bottom ||
        bottom - top < h + 10
          ? "hidden"
          : "";
      el.style.setProperty(
        "--tip",
        Math.round(clamp(x - left, 10 - half, half - 10)) + "px",
      );
      if (!gives) taken.push([left, row + h / 2, half]);
      const transform =
        "translate(" +
        Math.round(left - half) +
        "px," +
        Math.round(row) +
        "px)";
      if (el.style.transform !== transform) el.style.transform = transform;
    }
    let above;
    for (const { el, cell } of floats)
      if (cell) {
        // Beside the building, which moves at the same time.
        if (/measured|grown|delivery/.test(el.className)) {
          besideBuilding(el, cell, taken, width);
          continue;
        }
        let [x, y] = view.project(...cell, 1.2);
        const half = el.offsetWidth / 2,
          // Never cut off at the side of the screen.
          offset = clamp(x, half + 5, width - half - 5) - x;
        // Two cities that grow at once are both read, one under the other.
        if (
          above &&
          Math.abs(x + offset - above.x) < el.offsetWidth &&
          Math.abs(y - above.y) < el.offsetHeight + 3
        )
          y = above.y + (y < above.y ? -1 : 1) * (el.offsetHeight + 3);
        above = { x: x + offset, y };
        el.style.transform =
          "translate(" +
          Math.round(x + offset) +
          "px," +
          Math.round(y) +
          "px) translate(-50%,-50%)";
      }
    if (!settings.guide || dialog.open) return;
    if (!suggestion.next && !suggestion.after) return;
    const elapsed = performance.now() - lastInput;
    if (!pulsed && elapsed >= 8000) {
      pulsed = true;
      document.querySelector(".next")?.classList.add("pulse");
    }
    if (!idle && elapsed >= 20000) {
      idle = true;
      update();
    }
  }
  // The yes and no of a drafted hub stand beside it, where they hide the fewest
  // buildings, ways and places. The side stays until another one is clearly better.
  function placeCard(taken, top, bottom) {
    const el = get("card"),
      // A line that touches a road is asked about at its end.
      {
        path,
        x: hx = path.at(-1)[0],
        y: hy = path.at(-1)[1],
      } = selection.command,
      { size } = s.level,
      [u, v] = view.project(hx, hy, 0.5),
      // The board is flat and seen from afar: two steps give every cell.
      [ox, oy] = view.project(0, 0, 0),
      [ex, ey] = view.project(1, 0, 0).map((n, i) => n - [ox, oy][i]),
      [fx, fy] = view.project(0, 1, 0).map((n, i) => n - [ox, oy][i]),
      width = innerWidth,
      w = el.offsetWidth / 2,
      h = el.offsetHeight / 2,
      gap = 0.9 * view.scale() + 8,
      lines = [weighing?.line, pair?.line]
        .flatMap((l) =>
          [l?.entry?.path, l?.exit?.path, l?.other].flatMap((p) => p ?? []),
        )
        .concat(path ?? []),
      weights = [
        ...s.nodes.map((n) => [n.x, n.y, n.active ? 12 : 4]),
        ...(pair ? [[...pair.cell, 12]] : []),
        ...lines.map((c) => [...c, 0.8]),
      ].map(([x, y, k]) => [...view.project(x, y, 0.4), k]),
      best = { cost: Infinity },
      // The round buttons over the board keep their places.
      fixed = ["help", "fit", "via"]
        .map((id) => get(id).getBoundingClientRect())
        .filter((r) => r.width);
    const low = top + h + 6,
      high = Math.max(low, bottom - h - 10),
      sides = [w + gap, 0, -w - gap].flatMap((dx) =>
        [0, h + gap, -1.2 * (h + gap)].map((dy) => [u + dx, v + dy]),
      ),
      rows = Array.from({ length: 9 }, (_, i) => low + ((high - low) * i) / 8);
    // Beside the hub if it can be. Any other bare part of the board after that.
    for (const [i, [x, y]] of [
      ...sides,
      ...rows.flatMap((y) => [0, width / 2, width].map((x) => [x, y])),
    ].entries()) {
      const a = clamp(x, w + 3, width - w - 3),
        b = clamp(y, low, high);
      let cost =
        i < 9
          ? (Math.abs(a - x) + Math.abs(b - y)) / 12
          : 4 + Math.hypot(a - u, b - v) / 25;
      // Never over the hub it belongs to.
      if (
        Math.abs(a - u) < w + 0.6 * view.scale() &&
        Math.abs(b - v) < h + view.scale()
      )
        cost += 30;
      // Over a building is worse than close to it, where a finger may still slip.
      for (const [p, q, k] of weights) {
        const off = Math.max(Math.abs(a - p) - w, Math.abs(b - q) - h);
        cost += k < 1 ? (off < 10) * k : (k * clamp(14 - off, 0, 28)) / 7;
      }
      if (String(i) === el.dataset.side) cost -= 2.5;
      // Some signs are buttons as well.
      for (const [p, q, half] of taken)
        if (Math.abs(a - p) < w + half && Math.abs(b - q) < h + 12) cost += 8;
      for (const r of fixed)
        if (
          a + w > r.left - 4 &&
          a - w < r.right + 4 &&
          b + h > r.top - 4 &&
          b - h < r.bottom + 4
        )
          cost += 60;
      // The next place is one of the cells around, so bare sky beats bare ground.
      for (let c = 0; c < size * size && cost < best.cost; c++) {
        const p = c % size,
          q = (c - p) / size;
        if (
          Math.abs(a - ox - p * ex - q * fx) < w + 4 &&
          Math.abs(b - oy - p * ey - q * fy) < h + 4
        )
          cost += Math.hypot(p - hx, q - hy) < 5 ? 1.5 : 0.8;
      }
      if (cost < best.cost) Object.assign(best, { cost, a, b, at: i });
    }
    el.dataset.side = best.at;
    el.style.transform =
      "translate(" +
      Math.round(best.a - w) +
      "px," +
      Math.round(best.b - h) +
      "px)";
    for (let r = best.b - h + 10; r < best.b + h; r += 22)
      taken.push([best.a, r, w]);
  }
  // Under, over or beside the building: the place that hides the fewest names.
  function besideBuilding(el, cell, taken, width) {
    const [x, y] = view.project(...cell, 0),
      w = el.offsetWidth / 2,
      h = el.offsetHeight / 2,
      gap = view.scale(),
      clash = ([a, b]) =>
        taken.filter(
          ([left, row, half]) =>
            Math.abs(left - a) < half + w && Math.abs(row - b) < h + 14,
        ).length,
      spots = [
        [x, y + h + 0.6 * gap],
        [x + w + gap, y],
        [x - w - gap, y],
        [x, y + 2.4 * h + 2 * gap],
        [x, y - h - 4 * gap],
      ].map(([a, b]) => [Math.max(w + 5, Math.min(width - w - 5, a)), b]);
    // Chosen once, so it follows the board without jumping about.
    const best = spots.map(clash),
      spot = spots[(el.dataset.spot ??= best.indexOf(Math.min(...best)))];
    // The next one keeps clear of this one.
    taken.push([...spot, w]);
    el.style.transform =
      "translate(" +
      Math.round(spot[0]) +
      "px," +
      Math.round(spot[1]) +
      "px) translate(-50%,-50%)";
  }
  function message(text, title = "Hat kurulamadı") {
    feedback = text;
    refused = title;
    update();
  }
  function guide(source, target, result, command, focus, choice, after, later) {
    // Between two weeks only the gift is weighed, whatever else ends.
    if (looking && s.choosing) return showGift();
    lastInput = performance.now();
    document.querySelector(".pulse")?.classList.remove("pulse");
    idle = pulsed = false;
    feedback = "";
    if (!source) panel.asked = null;
    // Choosing something else answers the offer after a changed line.
    if (panel.onward?.turn && (source || command || focus)) panel.onward = null;
    if (panel.moving && (ui.mode !== "hub" || !movable(panel.moving))) {
      if (ui.mode === "hub") ui.mode = "build";
      panel.moving = null;
      view.away(null);
    }
    if (!stands(command)) {
      if (weighing?.factory && !weighing.asks) dropped = weighing;
      weighing = null;
      // The hubs that were only shown go with their hint.
      if (stands(selection.command) || (pair && !pairing)) view.rebuild();
      if (!pairing) pair = kept = null;
      if (ui.mode !== "hub") aiming = ui.thing = null;
    }
    if (!choice && tip === "shown") tip = "done";
    else if (choice && settings.guide && tip === "new") tip = "shown";
    selection = { source, target, result, command, focus, choice, after };
    selection.later = later;
    selection.weigh = weighing;
    if (ui.mode !== "hub" || command) both = false;
    selection.both = both;
    selection.nth = pair && 3 - pair.nth;
    selection.moving = panel.moving;
    selection.aim = aiming;
    selection.thing = ui.thing;
    selection.forking = ui.forking;
    selection.movable = !!source && !target && movable(source.id);
    selection.tip = tip === "shown" && !endless && !ui.drawn?.();
    showSigns(target && result?.bridges ? command.path : []);
    update();
  }
  function showSigns(path) {
    for (const { el } of signs) el.remove();
    const cells = bridgeCells(s, path),
      left = bridgesLeft(s) - cells.length;
    signs = [];
    // Where the line passes over another one, and whose line stays below.
    cells.forEach((cell, i) =>
      sign(
        "Köprü · altta " +
          name(edgesAt(cell)[0].to) +
          (i ? "" : " · " + left + " kalır"),
        cell,
      ),
    );
    // What a new region brings, at its place on the map. Only until the first line of
    // the first game, and never as a window.
    if (
      s.level.news &&
      !started(s) &&
      !s.tick &&
      !selection.source &&
      !selection.command &&
      ui.mode !== "hub"
    ) {
      const [text, at] = s.level.news,
        n = node(at);
      Object.assign(sign(text, n ? [n.x, n.y] : at), {
        below: true,
        id: n?.id,
      });
    }
  }
  // The lines through a cell, the lower one first.
  const edgesAt = (cell) =>
    s.edges.filter((e) =>
      e.path.slice(1, -1).some((q) => String(q) === String(cell)),
    );
  // A sign of a place for a hub leads back to it, and stays off the shown one.
  // What holds a short city back, as a picture at the very place, while it lasts.
  // After a loss it stays on the map that is looked at.
  let stuck = null,
    fault = null;
  function showCulprit() {
    if (!s.completed) fault = null;
    const now =
      fault ??
      (!endless && !intro && !s.completed && !s.choosing
        ? (culprit() ?? unfed())
        : null);
    if (now && !fault) Object.assign(now, helpFor(now));
    markPlace(
      panel.stuck ??
        (dialog.open ||
        selection.source ||
        selection.command ||
        (ui.mode !== "build" && !fault)
          ? null
          : now),
    );
    // While it runs the board speaks for itself. The words are there when it rests.
    document.body.classList.toggle(
      "quiet",
      (!!s.level.timed || (!!suggestion.calm && !feedback)) &&
        (!!s.speed || s.completed) &&
        !s.trial?.free &&
        !selection.source &&
        !selection.command &&
        // A building that was picked says where it goes.
        !suggestion.bridge &&
        ui.mode === "build",
    );
  }
  // The step that helps first, counted again once something was built or paid and now
  // and then while it runs.
  let helped = {};
  // Two cities behind one hub are fed in turn. Both stay marked between their cubes, so
  // a name does not go on and off with every turn, nor where a slow phone skips some.
  const lacking = new Map();
  function lacks({ id, unmet }) {
    if (unmet > 0) lacking.set(id, s.tick);
    return Math.abs(s.tick - lacking.get(id)) < 5;
  }
  // A city that no line reaches, once the first one is drawn and before the clock runs:
  // nothing is missing yet, so it is a quiet sign.
  function unfed() {
    if (s.tick || !s.level.timed || !s.edges.some((e) => e.cost)) return null;
    const fed = supplied(s),
      n = s.nodes.find((n) => n.demand && !fed.has(n.id));
    return n
      ? { kind: "none", id: n.id, nodes: [n.id], lines: [], cell: [n.x, n.y] }
      : null;
  }
  // First the reason alone, the answer is the player's. The step that helps stands beside
  // it on the first two maps with a clock, once half of the crates are gone, and for
  // whoever lost here before.
  const ownMove = () =>
    !["harvest", "plain"].includes(s.levelId) &&
    2 * broken(s) < crates &&
    !beaten;
  let beaten = false;
  function helpFor({ id }) {
    if (!s.level.timed) return {};
    if (!s.tick) return { calm: true };
    const key = [
      id,
      s.stage,
      s.credits,
      ...s.nodes.map((n) => n.part),
      ...s.edges.flatMap((e) => [e.id, e.to, e.wide, e.first]),
    ].join();
    if (helped.key !== key || Math.abs(s.tick - helped.tick) >= 15)
      helped = {
        key,
        tick: s.tick,
        help: firstHelp(s, id)?.command,
        calm: passing(s, id),
      };
    const { help, calm } = helped;
    return { help: ownMove() ? undefined : help, calm };
  }
  function markPlace(link) {
    const help = link?.help,
      key = link ? JSON.stringify([link.kind, link.cell, link.calm, help]) : "";
    // The signs of a drawn line are taken away all together.
    if (stuck && !stuck.el.isConnected) stuck = null;
    if ((stuck?.key ?? "") === key) return;
    if (stuck) {
      stuck.el.remove();
      signs = signs.filter((o) => o !== stuck);
      stuck = null;
    }
    if (!link?.cell) return;
    stuck = sign("", link.cell);
    stuck.key = key;
    stuck.side = !["line", "boat"].includes(link.kind);
    stuck.el.classList.add("cause");
    stuck.el.classList.toggle("calm", !!link.calm);
    stuck.el.append(icon(link.kind));
    if (help) {
      const [kind, words] = {
          FIT_HUB: [help.part, partNames[help.part]],
          WIDEN_LINE: ["wide", "Hattı genişlet"],
          PUT_FIRST: ["first", "Önce bu hat"],
          REROUTE_EDGE: ["move", "Hattı taşı"],
          BUILD_EDGE: ["add", "Yeni hat"],
        }[help.type],
        way = icon(kind);
      way.classList.add("help");
      stuck.el.append(way);
      stuck.el.role = "button";
      stuck.el.ariaLabel = words + " seçeneğini gör";
      stuck.go = () => openStep(help);
    } else if (link.id) {
      // The reason by itself leads to the card of its place.
      const [e] = link.lines,
        line = ["line", "boat"].includes(link.kind) && e;
      stuck.el.role = "button";
      stuck.el.ariaLabel = name(link.id) + " neden bekliyor?";
      stuck.go = () =>
        line ? inspect(null, line) : inspect(node(link.nodes[0] ?? link.id));
    }
    position();
  }
  function sign(text, cell, hub) {
    const el = element("span");
    el.className = "sign" + (hub ? " place" : "");
    el.textContent = text;
    get("markers").append(el);
    signs.push({ el, cell, hub });
    return signs.at(-1);
  }
  function signAt({ clientX: x, clientY: y }) {
    const found = signs.find(({ el, hub, go }) => {
      const r = el.getBoundingClientRect(),
        // A little room around it for a thumb.
        more = typeof go === "function" ? 6 : 0;
      return (
        (hub || go) &&
        x >= r.left - more &&
        x <= r.right + more &&
        y >= r.top - more &&
        y <= r.bottom + more
      );
    });
    return found && (found.go ?? found.cell);
  }
  // Endless mode: say once that the waiting of a city is really going down. It
  // must fall clearly, and rise clearly again before the next time.
  function relief() {
    for (const n of s.nodes) {
      if (!n.demand) continue;
      const t = turns.get(n.id) ?? { at: n.wait, down: false };
      turns.set(n.id, t);
      if (t.down ? n.wait < t.at : n.wait > t.at) t.at = n.wait;
      if (t.down && n.wait >= t.at + 20)
        Object.assign(t, { at: n.wait, down: false });
      else if (!t.down && t.at >= 40 && n.wait <= t.at - 20) {
        Object.assign(t, { at: n.wait, down: true });
        // Not saved yet, only better than before.
        float("Bekleme azalıyor", [n.x, n.y], "good delivery");
        view.play(n.id, "relief");
        praise = s.tick + 15;
      }
    }
  }
  // What the offered line changes for every city, on copies that start alike. Counted
  // once for an offer. Nothing where no whole sample can be had: that is no zero.
  function shares() {
    const { target, result, command } = selection;
    if (intro || dialog.open || !target || !result?.ok) return new Map();
    const key = [s.tick, s.nextId, s.stage, command.from, command.path].join();
    if (share.key === key) return share.cities;
    // A line to a building that leads nowhere yet is only half of a way.
    const open = (by) =>
      by.size ||
      target.type === "C" ||
      s.edges.some((e) => e.from === target.id);
    if (s.level.timed) {
      // With a clock every step is measured the same way: until the end.
      const { by, text } = effect(s, command);
      share = { key, cities: decisive(by), text: open(by) ? text : "" };
      return share.cities;
    }
    const stage = s.stage + Number(!!s.notice),
      { now, then, fullSample } = endless
        ? trialPay(s, command)
        : {
            now: trial(s, stage),
            then: trialLine(s, command, stage),
            fullSample: true,
          },
      by = new Map(
        then.cities
          .map((c, i) => [c.id, c.delivered - now.cities[i].delivered])
          .filter(([, change]) => change),
      ),
      // The one that gains the most and the one that pays for it.
      told = [...by]
        .sort((a, b) => b[1] - a[1])
        .filter((_, i, all) => !i || i === all.length - 1)
        .map(
          ([id, more]) =>
            name(id) +
            " " +
            Math.abs(more) +
            " paket " +
            (more > 0 ? "daha" : "az"),
        )
        .join(", ");
    share = {
      key,
      cities: fullSample ? by : new Map(),
      text:
        !fullSample || !open(by)
          ? ""
          : "10 turda " + (told ? told + " alır." : "teslimat değişmez."),
    };
    return share.cities;
  }
  let share = {},
    left = {};
  // The cities that the offered line of level 3 leaves short in the next stage.
  function leaves() {
    const { target, result, command } = selection;
    if (panel.soon.size || s.levelId !== "double-demand" || dialog.open)
      return panel.soon;
    if (target?.type !== "C" || !result?.ok) return panel.soon;
    const key = [s.tick, s.nextId, s.stage, command.from, command.path].join();
    if (left.key !== key) {
      const run = structuredClone(s);
      applyCommand(run, command);
      left = { key, ids: new Set(shortLater(run).map((c) => c.id)) };
    }
    return left.ids;
  }
  // The line of level 7 the player wants to keep. Only a wish of this visit: it
  // changes no rule, no save and nothing that can be undone.

  let guard = {};
  function guardText() {
    const e = s.edges.find((e) => e.id === panel.guarded),
      { target, result, command } = selection;
    if (!e) panel.guarded = null;
    if (!e || !target || !result?.ok || dialog.open) return "";
    const key = [
      s.nextId,
      s.stage,
      !!s.notice,
      command.from,
      command.path,
    ].join();
    if (guard.key !== key) {
      const [now, then] = [[], [command]].map((list) =>
        fair(s, list)?.cities.find((c) => c.id === e.to),
      );
      guard = {
        key,
        text: !then
          ? ""
          : then.delivered < now.delivered
            ? name(e.to) +
              " 10 turda " +
              (now.delivered - then.delivered) +
              " paket az alır."
            : name(e.to) +
              " korunuyor. 10 turda " +
              then.delivered +
              "/" +
              then.need +
              " paket.",
      };
    }
    return guard.text;
  }
  let firstDelivery = false;
  // Say once that a real shortage is over. An edit, a new shortage or the next
  // stage makes the message out of date.
  function recovery() {
    if (s.notice || s.completed || !s.tick) {
      panel.trouble = null;
      praise = 0;
    } else if (s.edited) praise = 0;
    else if (diagnosis(s)) {
      const { cause } = diagnosis(s);
      panel.trouble =
        cause.type === "C" ? cause : s.nodes.find((n) => n.unmet > 0);
      praise = 0;
    } else if (
      !endless &&
      panel.trouble &&
      s.speed &&
      // The first cube of the new line is told before it, not under it.
      !floats.some(
        (f) => f.cell?.join() === [panel.trouble.x, panel.trouble.y].join(),
      ) &&
      recovered(s)
    ) {
      const { id, x, y } = panel.trouble;
      float("✓ İstediği kadar alıyor", [x, y], "good delivery");
      view.play(id, "relief");
      // The boat at the jetty answers once when İstanbul gets its cubes again.
      if (s.levelId === "rewire" && id === "c4") view.play("boat");
      panel.trouble = null;
      praise = s.tick + 15;
    }
    if (endless) relief();
    if (s.tick < praise && !recovered(s)) praise = 0;
    return !!s.speed && s.tick < praise;
  }
  function update() {
    // Said once, and never on top of another message.
    if (
      panel.last &&
      !panel.last.told &&
      !floats.length &&
      !dialog.open &&
      !s.notice
    ) {
      const { x, y, type } = node(panel.last.id);
      panel.last.told = true;
      float(
        panel.last.text,
        [x, y],
        "measured" + (panel.last.more > 0 ? " good" : ""),
      );
      if (panel.last.more > 0 && type === "C") view.play(panel.last.id, "city");
    }
    document.body.classList.toggle("reduced", settings.reduced);
    const needsRatio = updateProgress();
    const queue = waiting(s);
    updateAdvice(queue);
    const changes = panel.effects.size ? panel.effects : shares();
    const soon = leaves();
    const teaching =
      settings.guide && !s.stage && !s.total && ui.mode === "build";

    // What it brings is told before it is paid. What it takes away comes first.
    if (
      changes === share.cities &&
      share.text &&
      !feedback &&
      !selection.after &&
      !suggestion.blockedCity
    )
      suggestion.text = share.text;
    const goal = updatePurpose(teaching, needsRatio);
    const ghost = updateActions(teaching);
    updateLabels(queue, changes, soon, goal, ghost);
    showCulprit();
  }
  function updateProgress() {
    const a = s.level.stages[s.stage];
    // The last stage says so, and the bar shows where the last ten turns begin.
    const last =
        !endless &&
        !seasons &&
        s.stage === s.level.stages.length - 1 &&
        (!s.trial || shift()),
      wish = s.nodes.reduce((v, n) => v + n.demand, 0),
      left = a.target - s.stageDelivered,
      meter = get("fill").parentElement;
    meter.style.setProperty(
      "--mark",
      last && !s.level.timed ? 100 - (1000 * wish) / a.target + "%" : "-9px",
    );
    document.body.classList.toggle("lastcall", lastCall(s, s.speed || rate));
    // The plan button says when it can try the offered line.
    const tryLine = !intro && !endless && !!ui.ready?.(),
      plan = get("plan");
    if (plan) {
      plan.classList.toggle("ready", tryLine);
      const label = tryLine ? "Bu hattı kurmadan dene" : "Aşama planını aç";
      if (plan.ariaLabel !== label) plan.ariaLabel = label;
    }
    set(
      "stage",
      tryLine
        ? "Hattı dene"
        : last
          ? "Son sevkiyat"
          : "Aşama " + (s.stage + 1) + "/" + s.level.stages.length,
    );
    const needsRatio =
      !endless &&
      s.stageDelivered >= a.target &&
      s.ratio !== null &&
      !s.completed &&
      !s.notice;
    set(
      "goal",
      s.stage || !intro
        ? a.target + " paket teslim et"
        : "Şehre " + a.target + " paket ulaştır",
    );
    if (last && left > 0 && left <= 10 * wish && s.tick)
      set("goal", "Son " + left + " paket");
    set("progress", s.stageDelivered + " / " + a.target);
    set("credits", String(s.credits));
    get("fill").style.width =
      Math.min(100, (100 * s.stageDelivered) / a.target) + "%";
    // The packages are all there, only the steady part is still open.
    document.body.classList.toggle("packed", needsRatio);
    if (needsRatio) {
      const percent = Math.floor(100 * s.ratio);
      set("goal", "Teslimatı %" + a.min + " yap");
      const wait = s.nodes.find((n) => n.unmet > 0);
      set(
        "progress",
        (wait ? name(wait.id) + " eksik · " : "Şu an ") + "%" + percent,
      );
      get("fill").style.width = Math.min(100, (percent * 100) / a.min) + "%";
    }
    const trying = !!s.trial && !shift();
    document.body.classList.toggle("trying", trying);
    // The player's own network without the bars and buttons that have nothing to do.
    document.body.classList.toggle("watched", ui.watching());
    get("leave").hidden = !trying;
    if (endless) {
      // Told once, when it happens. A loaded game that is past it only has the mark.
      const beats =
        !s.completed && !s.trial && !!save.best && s.total > save.best.total;
      if (beats && beating === false && !s.choosing) topped = s.tick + 15;
      beating = beats;
      set(
        "stage",
        trying
          ? "Kaydedilmez"
          : s.choosing
            ? "+" + weekIncome(s) + " kredi alındı"
            : s.stage === s.level.stages.length - 1
              ? "Son hafta"
              : "Hafta sonu +" + weekIncome(s) + " kredi",
      );
      set(
        "goal",
        trying
          ? "Deneme · " + (s.stage + 1 + Number(s.choosing)) + ". hafta"
          : s.stage + 1 + ". hafta",
      );
      set(
        "progress",
        (s.choosing
          ? "Hafta bitti · "
          : s.completed
            ? ""
            : secondsLeft(s, rules.weekTicks, s.speed || rate) + " · ") +
          (beating ? "★ " : "") +
          s.total.toLocaleString("tr-TR") +
          " paket",
      );
      get("fill").style.width = (100 * s.stageTicks) / rules.weekTicks + "%";
    }
    if (s.level.timed) {
      set("goal", "Kasalar bitmeden kupaya ulaş");
      get("plan").dataset.now = s.stage + 1 + "/" + s.level.stages.length;
      set(
        "stage",
        trying
          ? "Deneme"
          : last
            ? "Son aşama"
            : "Aşama " + (s.stage + 1) + "/" + s.level.stages.length,
      );
      if (lastCall(s, s.speed || rate)) set("goal", "Son saniyeler!");
      // The bar is the way to the cup, the crates are what may still go missing.
      set("progress", periodText(s, s.speed || rate));
      get("fill").style.width = progress(s) + "%";
    }
    const counted = s.level.timed && !s.trial?.free,
      way = counted ? timeline(s.level) : "";
    document.body.classList.toggle("counted", !!counted);
    if (meter.dataset.way !== way) {
      meter.dataset.way = way;
      meter.style.background = way;
    }
    if (counted) showCrates();
    if (s.trial?.free) {
      const now = Math.floor(100 * (s.ratio ?? 0));
      set("goal", "Serbest deneme");
      set("stage", "Kaydedilmez");
      set("progress", "Son 10 turda teslimat %" + now);
      get("fill").style.width = now + "%";
    }
    get("undo").disabled = !s.undo || !!s.speed;
    for (const m of ["build", "remove"]) {
      const button = get(m),
        active =
          ui.mode === m || (m === "build" && ["pick", "hub"].includes(ui.mode));
      button.classList.toggle("on", active);
      if (button.ariaPressed !== String(active))
        button.ariaPressed = String(active);
    }
    get("speed").querySelector("span").textContent = rate + "×";
    if (displayed !== s.speed) {
      displayed = s.speed;
      const title = s.speed ? "Duraklat" : "Başlat";
      get("play").innerHTML = svg(s.speed ? "pause" : "play") + title;
      get("play").ariaLabel = title;
    }
    if (!!s.total !== firstDelivery) {
      firstDelivery = !!s.total;
      get("progress").classList.toggle("pop", firstDelivery);
    }
    return needsRatio;
  }
  function updateAdvice(queue) {
    suggestion = guidance(
      s,
      ui.mode,
      selection,
      settings.guide,
      idle,
      queue,
      ui.resuming,
    );
    if (
      ui.bridging &&
      ui.mode === "build" &&
      !selection.source &&
      !selection.command
    )
      suggestion = {
        title: "Köprülü hat",
        text: "Fabrikaya, sonra şehre dokun. Hakkın onaya kadar durur.",
        bridge: true,
      };
    if (ui.forking && !selection.source && !selection.command)
      suggestion = {
        title: "Dal nereden çıksın?",
        text: "Işıklı bir yol karesine dokun ya da oradan sürükle.",
        bridge: true,
      };
    const calm = recovery();
    // Long without credits or a way on: the way back is in the menu.
    if (
      s.level.hold &&
      seasons?.since() > 90 &&
      s.credits < 20 &&
      !s.notice &&
      !s.completed &&
      ui.mode === "build" &&
      !selection.source &&
      !selection.command
    )
      suggestion = {
        ...suggestion,
        title: "Takıldın mı?",
        text: s.stage
          ? "Menüden bu mevsimi baştan alabilirsin. Kredin ve ağın o ana döner."
          : "Menüden bölgeyi baştan başlatabilirsin.",
      };
    if (s.tick < topped && suggestion.steady) {
      suggestion.title = "★ Rekorunu geçtin";
      suggestion.text = "Yeni rekor oyunun sonunda yazılır.";
    } else if (calm && suggestion.steady) {
      suggestion.title = "Sorun çözüldü";
      suggestion.text = "Bütün şehirler istediği paketi alıyor.";
    }
    // The first words of a trial, until the player does something.
    if (
      !endless &&
      !shift() &&
      real?.start.tick === s.tick &&
      !s.undo &&
      !selection.source
    )
      suggestion = {
        next: suggestion.next,
        title: "Deneme · Kaydın değişmez",
        text: "Bir kararını değiştir, sonra başlat.",
      };
    if (s.choosing)
      suggestion = looking
        ? { title: seen.title, text: seen.text, gift: seen.gift, next: seen.id }
        : {
            title: s.stage + 1 + ". hafta bitti",
            text: "Ödülün hazırlanıyor.",
          };
    // The moment before the result. What is on the board is not yet over for the player.
    if (s.completed && !told)
      suggestion = {
        title:
          endless || seasons
            ? "Oyun bitti"
            : s.level.timed
              ? passed(s)
                ? "Kupaya ulaştın"
                : "Kasalar bitti"
              : "Bölüm bitti",
        text:
          endless || seasons
            ? "Sonucun hazırlanıyor."
            : passed(s)
              ? "Hedefe ulaştın!"
              : "Sonucun hazırlanıyor.",
      };
    else if (s.completed)
      suggestion = {
        title: trying()
          ? "Deneme haritan"
          : endless || !passed(s)
            ? "Son haritan"
            : "Bitirdiğin harita",
        text: "Bir binaya veya hatta dokun, son durumunu gör.",
        result: true,
        // Asked once, the finished network no longer changes.
        retry: !endless && !s.trial && (retry ??= firstTry(s) ?? false),
      };
    // Continue the measured pair only when its entry was actually built.
    if (panel.onward?.city && panel.onward.next !== s.nextId) {
      const entry = s.edges.at(-1);
      if (
        entry?.id === panel.onward.next &&
        entry.from === panel.onward.from &&
        entry.to === panel.onward.to &&
        s.nodes.some((n) => n.id === panel.onward.city && n.active)
      )
        panel.onward = {
          from: entry.to,
          to: panel.onward.city,
          next: s.nextId,
          entry,
        };
    }
    if (
      panel.onward &&
      (panel.onward.next !== s.nextId ||
        // Any other command, also the undo, starts from another network.
        (panel.onward.turn && (panel.onward.turn !== s.undo || s.speed)) ||
        s.completed ||
        (panel.onward.entry && !s.edges.includes(panel.onward.entry)) ||
        !s.nodes.some((n) => n.id === panel.onward.to) ||
        s.edges.some((e) => e.id === panel.onward.id))
    )
      panel.onward = null;
    if (
      waits &&
      (s.completed ||
        (hubsLeft(s) < 1 && (!endless || s.credits < rules.hubPrice)) ||
        !s.nodes.some((n) => n.id === waits.hub))
    )
      waits = null;
    if (
      waits &&
      !panel.onward &&
      ui.mode === "build" &&
      !s.notice &&
      !feedback &&
      !selection.source &&
      !selection.command &&
      !selection.focus
    )
      suggestion = { ...waitingHub(), waits: true };
    if (panel.onward && ui.mode === "build" && !s.notice && !feedback) {
      const { from, to, city, entry, later, open } = panel.onward,
        stuck = entry && secondLine(panel.onward);
      if (stuck && !selection.source && !selection.command && !selection.focus)
        suggestion = {
          title:
            name(to) +
            (stuck.lack ? " hattı " + stuck.cost + " kredi" : " yolu kapandı"),
          text:
            (stuck.lack ? needed(stuck.lack) + " " : "") +
            "İlk hattı geri al, " +
            (stuck.lack
              ? "başka fabrika seç."
              : "yerini ya da fabrikayı değiştir."),
          back: entry,
        };
      else if (stuck);
      else if (later) {
        const need = later.stage > s.stage ? later.stage + 1 : 0,
          line = later.second ? "ikinci hat" : "hat";
        suggestion = {
          title: later.second ? name(to) + " · " + line : name(to) + " hattı",
          text:
            open && !need && later.was > later.cost
              ? later.cost + " kredi. Önce " + later.was + " krediydi."
              : open
                ? later.cost +
                  " kredi. " +
                  (need ? need + ".\u00a0aşamada gerekecek." : "Yoluna bak.")
                : later.cost +
                  " kredi. " +
                  opensAt(s, node(to)) +
                  ".\u00a0aşamada açılınca kurabilirsin.",
          next: open ? from : null,
          draw: open && node(from),
          destination: node(to),
        };
      } else if (!selection.source && !selection.command && !selection.focus)
        suggestion = {
          title: name(from) + " → " + name(to),
          text: city
            ? "Merkez hazır. İstersen ilk hattın yoluna bak."
            : entry
              ? "İlk hat hazır. Şehre giden hatta da bakabilirsin."
              : "İstersen kurmadan önce diğer yola da bak.",
          next: from,
          draw: node(from),
          destination: node(to),
        };
    }
    const queued = order && nextInOrder();
    if (queued) suggestion = queued;
    const next = panel.saving && nextStep(selection, feedback);
    if (next) suggestion = next;
    // Money that changed nothing leads to the city that still goes short.
    else if (
      panel.last?.more <= 0 &&
      s.tick < panel.last.until &&
      !selection.source &&
      !selection.command &&
      !selection.focus &&
      !feedback &&
      !s.notice &&
      !s.choosing &&
      !s.completed
    ) {
      const short = s.nodes.find((n) => n.unmet);
      if (short)
        suggestion = {
          title: name(short.id) + " hâlâ eksik paket alıyor",
          text: panel.last.what + " işe yaramadı. Nedenini gör.",
          look: short.id,
        };
    }
  }
  // The first tries of the early levels are about the lines. The price of a star
  // waits for a followed goal, a second try or a line that is about to be paid.
  const quiet = () =>
    ["intro", "short-path", "double-demand", "tight-network"].includes(
      s.levelId,
    ) &&
    !save.best &&
    !followed();
  function updatePurpose(teaching, needsRatio) {
    let purpose = teaching
      ? seasons
        ? purposes[s.way ?? "spring"][Math.max(0, s.stage - 1)]
        : "Ne kadar az kredi harcarsan o kadar çok yıldız alırsın."
      : needsRatio
        ? "Paket sayısı tamam. Şimdi şehirler istedikleri paketleri düzenli almalı."
        : quiet() && !(selection.target && selection.result.ok)
          ? s.nodes.filter((n) => n.demand).length > 1
            ? "Bütün şehirlere düzenli paket ulaştır."
            : ""
          : budget(s);
    // Where to put a hub is no longer the question once one stands.
    if (teaching && !(s.levelId === "master" && s.nodes.some((n) => n.built)))
      purpose = s.level.decision ?? purpose;
    // The lines that stand here already deliver at once, so the reason for them
    // stays until both cities have a line.
    if (
      s.levelId === "rewire" &&
      settings.guide &&
      !s.stage &&
      ui.mode === "build" &&
      ["c3", "c4"].some((id) => !s.edges.some((e) => e.to === id))
    )
      purpose = s.edges.some((e) => e.to === "c4" && e.cost === 0)
        ? "İstanbul’a giden uzun hatta dokun. İki planı karşılaştır."
        : "İstanbul ve Yalova’ya paket ulaştır. Bursa’yı da unutma.";
    // With both hubs in place the next question is where the lines go.
    if (teaching && s.level.hubs && !hubsLeft(s))
      purpose =
        "Merkezleri fabrikalara bağla. Viyana ve Londra için de yol bırak.";
    // The first question stands until something was built or the time runs.
    if (s.level.timed && !(teaching && !s.spent && !s.tick))
      // A stage that has just begun is news enough. What follows it is told at the
      // next pause.
      purpose =
        s.completed || (s.stage > 0 && !s.stageTicks) ? beat() : nextPeriod(s);
    if (shift() && !s.tick && !s.spent) purpose = s.level.decision;
    // The very first line is shown on the map alone.
    if (intro && !s.edges.length) purpose = "";
    if (s.trial?.free)
      purpose = "Burada yaptıkların sonucunu ve yıldızını değiştirmez.";
    // Before paying, show what this line does to the stars.
    else if (selection.target && selection.result.ok && !endless && !intro)
      purpose = budget(s, selection.result.cost);
    if (teaching && intro && s.edges.some((e) => e.to === "h"))
      purpose =
        "Merkez paketleri toplar, şehirlere dağıtır. Şehre ulaşan her paket sayılır.";
    if (s.choosing && looking) {
      const [label, , , now] = giftWords()[seen.gift];
      purpose =
        label +
        " " +
        now +
        " → " +
        (now + rules.gifts[seen.gift]) +
        (seen.both
          ? "\n2. " +
            seen.both.text +
            (seen.same ? " Sıra sonucu değiştirmez." : "")
          : "");
    } else if (
      endless &&
      !(suggestion.hub && weighing?.line?.entry && !weighing.asks && !feedback)
    )
      purpose = teaching
        ? "Aynı renkteki fabrika ve şehri bağla. Hiçbir şehri uzun süre bekletme."
        : calmNow(s) && !s.choosing && !suggestion.hub
          ? calmText(s, calmNow(s))
          : "Merkez hakkın " +
            hubsLeft(s) +
            " · Köprü hakkın " +
            bridgesLeft(s) +
            (hubsLeft(s) > 0
              ? ""
              : "\nEk merkez " + rules.hubPrice + " kredi.");
    else if (suggestion.move)
      purpose = "Taşımak ücretsiz. Vazgeçersen yerinde kalır.";
    else if ((s.level.timed || ui.thing || !hubsLeft(s)) && suggestion.hub)
      purpose = suggestion.cost ? budget(s, suggestion.cost) : purpose;
    else if (suggestion.hub) {
      purpose = pair
        ? (hubBill(s, 2)
            ? "İkisi de taslak, merkezler " + hubBill(s, 2) + " kredi."
            : "İkisi de ücretsiz taslak.") + " Kurmadan hiçbir şey değişmez."
        : hubsLeft(s) + " ücretsiz merkez hakkın var.";
      if (weighing?.line && !weighing.asks && !feedback)
        purpose =
          kept && whole()
            ? versus()
            : pair && !pair.ahead
              ? draftSum(
                  s,
                  pair.nth === 1
                    ? [pair.line, weighing.line]
                    : [weighing.line, pair.line],
                  pair.line === undefined && pair.nth,
                )
              : afterHub(s, weighing) || purpose;
    }
    // What to build there is told once the city is in sight. Short, so the bar never
    // grows over the button that leads to the same city.
    if (suggestion.look && suggestion.look === away?.id)
      suggestion.text = "Şu an ekranın dışında.";
    // A kept line is watched while another one is tried.
    const watch = guardText();
    if (watch && !feedback) suggestion.text = watch;
    if (s.notice)
      purpose =
        s.levelId === "tight-network" && strained(s)
          ? "Konya’ya hangi fabrika paket göndersin?"
          : "Bu aşama tamam! Depolardaki paketler kalıyor.";
    // A level that was finished before opens with the result to beat.
    const goal = followed(),
      played = !endless && !started(s);
    const own = vow(s),
      drafted = selection.target && selection.result.ok;
    if (!s.trial && (own ? played && !drafted : save.best && played))
      purpose = own?.goal ?? standing();
    if (goal && !s.notice && !needsRatio)
      purpose =
        (selection.target && selection.result.ok
          ? purpose
          : played
            ? goal.goal
            : budget(s)) +
        (goal.met ? "\n✓ Ek hedef tamam · " : "\n○ Ek hedef · ") +
        goal.now +
        ".";
    set("purpose", purpose);
    return goal;
  }
  function updateActions(teaching) {
    // While a price is asked for, what stays stands right under what is there.
    const price =
      selection.target && selection.result.ok
        ? selection.result.cost
        : suggestion.confirm && suggestion.cost;
    get("credits").dataset.left =
      price > 0 && price <= s.credits ? "→ " + (s.credits - price) : "";
    set(
      "step",
      feedback
        ? ui.mode === "remove"
          ? "Hat seçilmedi"
          : refused
        : (kept ? "AB"[1 - kept.at] + " · " : "") + suggestion.title,
    );
    set("instruction", feedback || suggestion.text);
    get("confirm").hidden =
      !!feedback ||
      (!!aiming && !!weighing?.asks) ||
      !(
        suggestion.confirm ||
        suggestion.upgrade ||
        suggestion.look ||
        suggestion.result ||
        suggestion.gift ||
        suggestion.pair ||
        suggestion.ways ||
        suggestion.waits ||
        suggestion.start ||
        suggestion.back ||
        suggestion.draw
      );
    set(
      "confirm",
      suggestion.result
        ? trying()
          ? "Deneme sonucu"
          : browsing
            ? "Bölümlere dön"
            : "Sonuca dön"
        : suggestion.start
          ? "Bir merkez kur"
          : suggestion.back
            ? "Geri al"
            : suggestion.waits
              ? suggestion.taken
                ? "Yeni yer seç"
                : "Taslağı gör"
              : suggestion.wide
                ? "Genişlet"
                : suggestion.look && suggestion.look === away?.id
                  ? "Şehri göster"
                  : suggestion.upgrade || suggestion.look
                    ? "İncele"
                    : suggestion.gift
                      ? giftWords()[suggestion.gift][1]
                      : suggestion.pair || suggestion.ways
                        ? "İki yolu gör"
                        : suggestion.draw
                          ? "Hattı gör"
                          : suggestion.move
                            ? "Taşı · Ücretsiz"
                            : suggestion.hub
                              ? suggestion.nth
                                ? (kept
                                    ? "Bu planla"
                                    : ["İlkini", "İkincisini"][
                                        suggestion.nth - 1
                                      ]) + " kur"
                                : "Kur · " +
                                  (suggestion.cost
                                    ? suggestion.cost + " kredi"
                                    : hubPrice())
                              : (selection.result?.toll
                                  ? "Geçidi aç · "
                                  : "Hat kur · ") +
                                suggestion.cost +
                                " kredi",
    );
    const placing = !!suggestion.hub && !suggestion.pick,
      ghost = stands(suggestion.confirm) && suggestion.confirm,
      // While a building is asked for, no card may lie over one of them.
      fork = forked(suggestion.confirm) && !feedback,
      held = fork || (!!ghost && !weighing?.asks);
    const canCancel =
      placing ||
      !!suggestion.bridge ||
      !!suggestion.waits ||
      !!ui.drafted?.() ||
      (!!panel.asked && !!selection.source) ||
      !!suggestion.gift ||
      suggestion.confirm?.type === "BUILD_EDGE";
    get("cancel").hidden = !canCancel;
    get("confirm").classList.toggle("yes", !!suggestion.confirm && placing);
    // The same two buttons, next to the hub instead of in the bar. The card stays
    // small, because the cells around the hub are the next ones to try.
    const card = get("card"),
      home = held ? card : get("hint");
    if (get("confirm").parentElement !== home)
      for (const [id, next] of [
        ["confirm", "skip"],
        ["cancel", "other"],
      ])
        home.insertBefore(get(id), held ? get("rest") : get(next));
    card.hidden = !held;
    if (fork) set("rest", s.credits - suggestion.cost + " kredin kalır");
    else if (ghost)
      set(
        "rest",
        feedback
          ? "Yer değişmedi"
          : ghost.type === "MOVE_HUB"
            ? "Hakkın ve kredin değişmez."
            : suggestion.cost
              ? s.credits - suggestion.cost + " kredin kalır"
              : hubsLeft(s) - 1 + " hakkın kalır",
      );
    showKit(!!suggestion.pick);
    const look = ui.forking && !selection.command ? "joint" : ui.thing;
    get("shape").hidden =
      (!suggestion.hub || !!weighing?.city || s.level.timed) && !look;
    const scene = look ? demo(look) : shape("H");
    if (get("shape").dataset.of !== String(look)) {
      get("shape").dataset.of = look;
      get("shape").innerHTML = scene;
    }
    const returnToPlan = !!feedback && !!ghost,
      turning = selection.target && ui.turning?.();
    get("other").hidden =
      !returnToPlan &&
      (!!feedback ||
        !(
          selection.choice ||
          turning ||
          suggestion.start ||
          suggestion.ask ||
          (suggestion.gift && otherGift()) ||
          suggestion.retry
        ));
    set(
      "other",
      suggestion.retry
        ? "Başka çözüm dene"
        : returnToPlan
          ? weighing?.line
            ? "Plana dön"
            : "Önceki yere dön"
          : suggestion.gift
            ? giftWords()[otherGift() ?? seen.gift][2]
            : whole()
              ? kept
                ? "AB"[kept.at] + " planına bak"
                : "Planı tut"
              : suggestion.ask ||
                (suggestion.start
                  ? "İki merkezi dene"
                  : turning
                    ? turning > 1
                      ? "İlk seçime dön"
                      : "Diğer yolu dene"
                    : // Only one of the two offered lines in Endless needs a bridge.
                      !endless
                      ? "Diğer yol"
                      : selection.result?.bridges
                        ? "Hakkı sakla"
                        : "Köprülü yol"),
    );
    get("hint").classList.toggle(
      "ask",
      !!suggestion.ask && !get("other").hidden && !held,
    );
    get("hint").classList.toggle(
      "choice",
      !held && (!get("other").hidden || (canCancel && !get("confirm").hidden)),
    );
    const pass = !feedback && ui.passing?.(),
      goal2 = !feedback && !!weighing?.line && !weighing.asks && !pair && ahead,
      // A later city of the free exit, only on request while two hubs are drafted.
      beyond =
        !feedback &&
        !!pair &&
        !!weighing?.line?.entry &&
        !weighing.asks &&
        // The coming week can only be set against another plan.
        (!endless || !!kept) &&
        !!s.level.stages[s.stage + Number(!!s.notice) + 1];
    // While a city is asked for, nothing may lie over the names.
    const twin = !feedback && !goal2 && !weighing?.asks && canPair();
    const turns2 = looking && s.choosing && !!seen?.both && !seen.same;
    get("via").hidden =
      !(pass || goal2 || twin || beyond || turns2) || dialog.open;
    get("via").classList.toggle("better", turns2 && seen.better);
    get("via").classList.toggle(
      "aside",
      beyond ||
        (turns2 && !seen.better) ||
        (pass && s.levelId === "short-path"),
    );
    if (turns2) {
      set(
        "via",
        "Önce " +
          name(seen.second) +
          (seen.better ? " · ikisine de yeter" : ""),
      );
      get("via").ariaPressed = null;
    } else if (goal2) {
      set("via", goal2.stage + 1 + ". aşama · " + name(goal2.id));
      get("via").ariaPressed = null;
    } else if (beyond) {
      set(
        "via",
        endless ? "Sonraki hafta" : kept ? "Sonraki aşama" : "Sonraki şehir",
      );
      get("via").ariaPressed = String(!!pair.ahead);
    } else if (twin) {
      set("via", "İkinci merkezi dene");
      get("via").ariaPressed = null;
    } else if (pass) {
      set("via", pass.on ? "Otomatik yol" : "Buradan geçir");
      get("via").ariaPressed = String(pass.on);
    }
    if (canFree()) {
      get("via").hidden = false;
      get("via").classList.remove("better", "aside");
      set("via", "Serbest dene");
      get("via").ariaPressed = null;
    }
    get("swap").hidden = !!feedback || dialog.open || !whole();
    get("skip").hidden = !teaching || canCancel || !get("confirm").hidden;
    get("play").classList.toggle("next", suggestion.next === "play");
    // Nothing can be built between two weeks or after the end.
    for (const id of ["build", "remove", "speed", "play"])
      get(id).disabled = s.choosing || s.completed;
    if (s.completed) get("undo").disabled = true;
    return ghost;
  }
  // The mark of a promise. It answers once, in the moment the promise is lost, and says
  // nothing more after that. Another run, also a loaded one, starts with what it shows.
  const badge = shield();
  let sworn;
  function swear(own) {
    const first = sworn?.run !== s.tally;
    if (!first && own.lost && !sworn.lost) {
      const beat = (el) =>
        settings.reduced ||
        matchMedia("(prefers-reduced-motion: reduce)").matches ||
        el.animate(
          [
            {},
            { transform: "scale(1.7) rotate(-14deg)" },
            { transform: "scale(1.5) rotate(12deg)" },
            {},
          ],
          { duration: 620, easing: "ease-in-out" },
        );
      beat(badge);
      if (own.short) view.play(own.id, "invalid");
      else {
        beat(get("credits").parentElement);
        float("Söz sınırı " + own.limit, null, "lost");
      }
    }
    badge.classList.toggle("split", own.lost);
    sworn = { run: s.tally, lost: own.lost };
  }
  function updateLabels(queue, changes, soon, goal, ghost) {
    const short = shortNow(s, queue),
      urgent = new Map(queue.map((c) => [c.id, c])),
      first = mostUrgent(s, queue)?.id,
      // The numbers of the next stage stand on the names while it is announced.
      // A timed level tells them before it starts and just before they come.
      // Beside the gain and the loss of a move they would be one number too many.
      coming =
        s.choosing ||
        (!intro && (!!s.notice || !!suggestion.preview)) ||
        (s.level.timed &&
          !changes.size &&
          (!s.tick || s.level.stages[s.stage].ticks - s.stageTicks <= 15)),
      makes = coming ? makesNext(s) : new Map();
    syncLabels();
    const manyHubs = s.nodes.filter((n) => n.built).length > 1,
      comparing =
        s.levelId === "master" &&
        weighing?.factory &&
        !weighing.asks &&
        weighing.line;
    // The city at the end of the line that is kept.
    const safeCity = s.edges.find((e) => e.id === panel.guarded)?.to;
    // The cities behind the factory that is looked at.
    const near = dialog.open
        ? panel.anchor
        : !selection.command && selection.source,
      feeds =
        !endless &&
        near?.type === "P" &&
        s.nodes.filter((n) => n.type === "P" && n.active).length > 1
          ? fedBy(s, near.id)
          : null;
    const calm = calmNow(s),
      served = s.edges.filter((e) => e.from === s.level.serves);
    // With many closed cities on the map only the next ones are named.
    const few = s.nodes.filter((n) => !n.active).length < 4;
    const own = vow(s);
    if (own) swear(own);
    for (const n of s.nodes) {
      const el = labels.get(n.id),
        cause = !!short && short.cause === n,
        low = urgent.get(n.id),
        // The same city once cubes arrive again.
        calmer = !low && n.wait > rules.patience / 4 && !!turns.get(n.id)?.down,
        // The city a later line may lead to, while two lines are compared.
        ahead = !n.active && selection.later?.id === n.id,
        laterCost = selection.later?.id === n.id && selection.later.cost,
        news =
          coming &&
          !(s.level.hold && !s.stage) &&
          (opensNext(s, n) || growsTo(s, n) > 0 || fallsTo(s, n) > 0),
        falls = news && fallsTo(s, n),
        slows = makes.get(n.id) < n.rate,
        actual = !news && counting?.id === n.id && received(n),
        room = news && n.active ? narrowNext(s, n) : 0,
        change = changes.get(n.id),
        planned = marks.get(n.id);
      const rank =
        ranks.get(n.id) ??
        1 +
          (looking && s.choosing
            ? seen.both
              ? [seen.id, seen.second]
              : []
            : (order?.ids ?? [])
          ).indexOf(n.id);
      const text =
        (rank ? rank + ". " : "") +
        name(n.id) +
        (calm?.id === n.id ? " · sakin" : "") +
        // The factory that is moved from city to city says whom it serves now.
        (n.id === s.level.serves && served.length === 1
          ? " → " + name(served[0].to)
          : "") +
        (news
          ? n.active
            ? " " +
              (s.level.timed ? (falls ? "▼" : "▲") : "") +
              n.demand +
              "→" +
              (falls || growsTo(s, n)) +
              (room ? " · hat dar" : "")
            : (n.type === "C" && s.choosing && looking
                ? " 0→" + s.level.stages[s.stage + 1].demand[n.id]
                : "") + " · yakında"
          : makes.has(n.id)
            ? (!s.level.timed
                ? " · "
                : makes.get(n.id) < n.rate
                  ? " ▼"
                  : " ▲") +
              n.rate +
              "→" +
              makes.get(n.id)
            : calmer
              ? " ↗"
              : low?.critical
                ? " ≈" + patienceOf(low) + " sn"
                : low && low.gives !== null
                  ? " " + flowRatio(low.gives, n.demand)
                  : "") +
        (panel.takes.has(n.id)
          ? " · " + panel.takes.get(n.id)
          : n.id === safeCity && !panel.keep.length
            ? " · korunuyor"
            : actual
              ? " " + actual
              : change
                ? " " +
                  (change > 0 ? "▲+" : "▼−") +
                  Math.abs(change) +
                  (soon.has(n.id) ? " · sonra eksik" : "")
                : soon.has(n.id)
                  ? n.active
                    ? " · sonra eksik"
                    : " · hat kalmaz"
                  : "") +
        (planned && !ranks.has(n.id) && !planned.includes(null)
          ? " · " + planned.join("+") + " kredi"
          : laterCost
            ? " · " + laterCost + " kredi"
            : n.active || news || soon.has(n.id)
              ? ""
              : endless
                ? " · " + opensAt(s, n) + ". hafta"
                : intro
                  ? " · yakında"
                  : seasons && !s.way
                    ? " · sonra"
                    : !s.level.stages
                          .slice(s.stage + 1)
                          .some((a) => rateOf(a, n) || a.demand[n.id])
                      ? " · kapalı"
                      : seasons
                        ? " · güz"
                        : opensNext(s, n)
                          ? " · yakında"
                          : " · sonra");
      // The crates that broke because of this city.
      const lost =
        s.level.timed && n.type === "C" && !s.trial?.free
          ? brokenAt(s, n.id)
          : 0;
      const oath = own?.id === n.id ? String(own.lost) : "";
      if (
        el.textContent !== text ||
        Number(el.dataset.lost ?? 0) !== lost ||
        (el.dataset.oath ?? "") !== oath
      ) {
        // Its picture says that it is a factory, the word is for a screen reader. So no
        // name grows and pushes another one away from under a finger that draws.
        const [kind, serves] = text.match(/ fabrikası( → [^\d·≈▲▼↗]+)?/) ?? [];
        if (kind) {
          const [front, rest] = text.split(kind);
          el.replaceChildren(
            front,
            element("small", " fabrikası"),
            element("small", serves ?? "", "serves"),
            rest,
          );
        } else el.textContent = text;
        el.dataset.lost = lost;
        el.dataset.oath = oath;
        if (oath) el.prepend(badge);
        if (lost) {
          const mark = element("u", null, "lost");
          mark.role = "img";
          mark.ariaLabel = lost + " kasa kırıldı";
          mark.dataset.count = lost;
          el.append(mark);
        }
      }

      el.classList.toggle(
        "alert",
        (!news || !!low?.critical) &&
          !change &&
          !actual &&
          (endless ? !!low?.critical : cause || (!!short && lacks(n))),
      );
      // An early shortage stays calm: no red, only what comes and what is asked.
      el.classList.toggle(
        "low",
        !news && endless && (low ? !low.critical : cause),
      );
      el.classList.toggle("first", !news && n.id === first);
      // The ring of its patience, only while the loss is really near.
      el.classList.toggle("waits", !news && endless && !!low?.critical);
      if (low?.critical)
        el.style.setProperty(
          "--waits",
          Math.max(0, Math.round((100 * low.left) / rules.weekTicks)),
        );
      el.classList.toggle("gain", change > 0);
      el.classList.toggle("lose", change < 0);
      el.classList.toggle("calmer", calmer && !cause);
      // While a line is offered the names it does not touch step back from its way.
      el.classList.toggle(
        "aside",
        !!selection.target &&
          ["BUILD_EDGE", "REROUTE_EDGE"].includes(selection.command?.type) &&
          !s.choosing &&
          !change &&
          !cause &&
          ![selection.source?.id, selection.target?.id].includes(n.id) &&
          !selection.command.path?.some((p) => String(p) === n.x + "," + n.y),
      );
      el.classList.toggle("falls", !!falls || slows);
      el.classList.toggle(
        "news",
        (news && !low?.critical) || makes.get(n.id) > n.rate || slows,
      );
      el.classList.toggle("ahead", ahead);
      el.classList.toggle(
        "match",
        n.type === "C" && feeds?.has(n)
          ? true
          : panel.keep.length
            ? matched.includes(n)
            : (!!suggestion.match &&
                (n.id === suggestion.match || n.id === suggestion.next)) ||
              !!goal?.nodes.includes(n.id),
      );
      el.classList.toggle(
        "hidden",
        // Two planned lines need their own names only, and so does a source.
        s.choosing && looking
          ? !news && !low?.critical && !seen.nodes.includes(n.id)
          : comparing && !dialog.open
            ? !ahead &&
              ![weighing, pair?.weighing].some((w) =>
                [w?.city, w?.factory].includes(n.id),
              )
            : (ranks.size > 0 ||
                  panel.effects.size > 0 ||
                  (panel.keep.length &&
                    dialog.open &&
                    dialog.classList.contains("plans"))) &&
                !panel.keep.includes(n)
              ? true
              : // Leave room for city labels on busy maps.
                n.active
                ? (endless || (!!n.built && manyHubs)) &&
                  n.type !== "C" &&
                  !fresh(n) &&
                  !cause &&
                  selection.source !== n &&
                  !matched.includes(n) &&
                  n.id !== suggestion.next
                : !opensNext(s, n) &&
                  (endless || !few) &&
                  !planned &&
                  !ahead &&
                  n.id !== suggestion.next &&
                  // Hubs are placed for the whole map, so show every city first.
                  !(s.level.hubs && !endless && !s.edges.length),
      );
      el.classList.toggle(
        "soon",
        !n.active && !news && !planned && !ahead && weighing?.city !== n.id,
      );
      // Names around a hub that is being placed must not cover it.
      el.classList.toggle(
        "faint",
        !!ghost &&
          !ui.asking() &&
          !ahead &&
          ![weighing?.city, weighing?.factory].includes(n.id) &&
          Math.hypot(n.x - ghost.x, n.y - ghost.y) < 4,
      );
      // The colour only matters where cities have different ones.
      el.classList.toggle("plain", !n.active && !endless);
      el.classList.toggle("active", selection.source === n);
      el.classList.toggle(
        "next",
        panel.keep.length
          ? !!planned
          : n.id === suggestion.next || (finger && n.id === "c1"),
      );
    }
  }
  // What the lines of this city really bring per turn since the newest one started,
  // against what it asks for. Cubes from its store do not count.
  function received(n) {
    const last = s.history.slice(-Math.min(5, s.tick - counting.from));
    if (s.edited || !last.length || s.tick > counting.from + 25) {
      if (last.length) counting = null;
      return "";
    }
    const lines = s.edges.filter((e) => e.to === n.id),
      came = last.reduce(
        (sum, h) => sum + lines.reduce((v, e) => v + (h.flows[e.id] ?? 0), 0),
        0,
      );
    return flowRatio(Math.min(n.demand, came / last.length), n.demand);
  }
  // The week before announced this factory by name, so show it until it is used.
  // A hub placed in the campaign keeps its name until its first line as well.
  const fresh = (n) =>
    (n.type === "H"
      ? !endless && !s.edges.some((e) => e.to === n.id)
      : n.type === "P" &&
        s.stage > 0 &&
        !rateOf(s.level.stages[s.stage - 1], n)) &&
    !s.edges.some((e) => e.from === n.id);
  // About how long a waiting city holds out if nothing changes. Every cube that
  // arrives moves it, so it is rounded and never looks like a countdown.
  const patienceOf = ({ left }) =>
    5 * Math.ceil((left * rules.tickMs) / (5000 * (s.speed || rate)));
  const hubPrice = () =>
    hubsLeft(s) > 0 ? "1 hak" : rules.hubPrice + " kredi";
  // What can be built here, each with its use and its price. Only what this level
  // knows is listed. A bridge is never sold alone: that choice only leads to a line
  // over another one.
  const toBuild = () => {
    const paidFor = (id) => prices[id] + " kredi",
      each = rules.step + " kredi/kare",
      over = bridgesLeft(s);
    return [
      ["line", "build", "Hat", "Paket taşır", each],
      opened(s, "joints") && [
        "joint",
        "joint",
        "Kavşak",
        "Ortak kısım ücretsiz",
        each,
      ],
      (endless || hubsLeft(s) > 0) && [
        "hub",
        "hub",
        "Merkez",
        "2 şehre dağıtır",
        hubPrice(),
      ],
      opened(s, "store") && [
        "store",
        "store",
        "Depo",
        shelves(s) + " paket saklar",
        paidFor("store"),
      ],
      opened(s, "relay") && [
        "relay",
        "relay",
        "Terminal",
        "Şehirden şehre yollar",
        paidFor("relay"),
      ],
      opened(s, "lab") &&
        !labOf(s) && [
          "lab",
          "lab",
          "Araştırma",
          "Paketi eksiğe yollar",
          paidFor("lab"),
        ],
      over > 0 && ["bridge", "bridge", "Köprü", "Hattı aşar", over + " hak"],
    ].filter(Boolean);
  };
  // What needs a road that stands already.
  const onRoad = ["joint", "store", "bridge"];
  function showKit(open) {
    const kit = get("kit"),
      list = open ? toBuild() : [],
      lack = (id) =>
        id === "hub" && hubsLeft(s) > 0
          ? 0
          : (prices[id] ?? (id === "hub" ? rules.hubPrice : 0)) - s.credits,
      key = open ? [...list, s.credits, s.edges.length].join() : "";
    get("hint").classList.toggle("picking", open);
    kit.hidden = !open;
    if (kit.dataset.key === key) return;
    kit.dataset.key = key;
    kit.replaceChildren(
      ...list.map(([id, icon, title, use, price]) => {
        const button = element("button"),
          bare = onRoad.includes(id) && !s.edges.length,
          short = lack(id) > 0;
        button.id = "kit-" + id;
        button.innerHTML = svg(icon);
        button.append(
          element("b", title),
          element("span", bare ? "Önce hat çiz" : use),
          element("small", short ? lack(id) + " kredi daha gerek" : price),
        );
        button.classList.toggle("short", bare || short);
        button.onclick = () => choose(id);
        return button;
      }),
    );
  }
  function choose(id) {
    ui.cancel();
    ui.mode = "build";
    ui.thing = id in prices ? id : null;
    ui.bridging = ui.forking = false;
    if (onRoad.includes(id) && !s.edges.length) {
      guide();
      return message(
        {
          joint: "Kavşak kurulu bir hattan dal çıkarır.",
          store: "Depoyu bir hattın üstüne kur.",
          bridge: "Köprü kurulu bir hattın üstünden geçer. Hakkın duruyor.",
        }[id],
        "Önce bir hat kur",
      );
    }
    if (id === "hub" || ui.thing) {
      if (lackOfHub() > 0) return poor();
      ui.mode = "hub";
    }
    ui.bridging = id === "bridge";
    ui.forking = id === "joint";
    if (ui.forking) return ui.startFork();
    guide();
    if (ui.thing === "store")
      view.rebuild({
        path: [],
        forks: s.edges
          .flatMap((e) => e.path)
          .filter((p) => validateCommand(s, settle(p)).ok),
      });
  }
  // From a card: the same step as in the menu, with its place picked already.
  ui.offer = (thing, cell) => {
    choose(thing);
    if (ui.mode === "hub") place(cell);
  };
  let nested = false,
    // Where a step back leads from the open window, when that is not the board.
    escape = null,
    // Nothing was played yet since this game was opened.
    untouched = true,
    // The finished network was opened from the list of levels, to go back there.
    browsing = false,
    // The result of the finished game was shown.
    told = false,
    // The building whose decision can be tried again in the finished network.
    retry,
    // What the finished game was compared with the best one before it.
    outcome = null,
    // The player took the thirtieth week for the end.
    parted = false,
    // Whether this run has more cubes than the record, and until when it is said.
    beating,
    topped = 0;
  let settling;
  function modal(title, body, actions, layout = "") {
    if (!dialog.open) {
      if (!nested) {
        previous = s.speed;
        // The second tap on a building must not press a button of its new card. The
        // wait belongs to this card alone, not to the one that was closed before it.
        const { style } = dialog.querySelector("#actions");
        clearTimeout(settling);
        style.pointerEvents = layout.startsWith("inspect") ? "none" : "";
        settling = setTimeout(() => (style.pointerEvents = ""), 500);
      }
      if (s.speed) send({ type: "SET_SPEED", speed: 0 });
    }
    set("title", title);
    escape = null;
    dialog.querySelector(".gear")?.remove();
    // After the end a card only tells how things stood.
    if (s.completed && layout.startsWith("inspect"))
      actions = [["Kapat", resume]];
    panel.anchor = null;
    mark();
    dialog.className = layout;
    dialog.querySelector("#content").replaceChildren(body);

    get("actions").replaceChildren();
    for (const [text, action, disabled] of actions) {
      const btn = element("button");
      btn.append(text);
      btn.disabled = !!disabled;
      // The way back is never the loudest answer.
      if (!get("actions").children.length && text !== "Geri")
        btn.className = "primary";
      btn.onclick = () => follow(action);
      get("actions").append(btn);
    }
    dialog.showModal();
    dialog.scrollTop = 0;
    more();
  }
  // Leave this card for what comes next. When that is another card over the board,
  // the board stays where it is, so a quick second tap finds what it aims at.
  function follow(action) {
    const at = lifted;
    dialog.close();
    mark();
    nested = true;
    try {
      action();
    } finally {
      nested = false;
    }
    if (!dialog.open || !lift || !at) return;
    lifted = at;
    view.lift(at);
    position();
  }
  // Says that a panel goes on below its buttons.
  function more() {
    dialog.classList.toggle(
      "more",
      dialog.scrollHeight - dialog.clientHeight - dialog.scrollTop > 10,
    );
  }
  dialog.addEventListener("scroll", more, { signal });
  function resume() {
    if (previous) send({ type: "SET_SPEED", speed: previous });
    // Back from the plan, the line that was being considered is still there.
    if (!ui.restore()) guide();
  }
  // Forget what belongs to the network that is leaving the board.
  function clear() {
    panel.saving = null;
    outcome = null;
    told = false;
    before = null;
    retry = undefined;
    looking = false;
    seen = order = null;
    relieved = false;
    beating = false;
    topped = 0;
    turns.clear();
    // Nothing that was drafted or measured in the last game is offered again.
    dropped = waits = panel.onward = panel.guarded = aiming = null;
    weighing = pair = kept = played = null;
    ui.mode = "build";
    view.fit();
  }
  function reset() {
    if (shift()) return startShift();
    if (s.completed && !s.trial) anew = missed(s);
    rate = 1;
    clear();
    send({ type: "RESET_LEVEL" });
    starts = [];
    markWeek();
  }
  // The start of this week, before its gift is chosen. There is one, only in memory,
  // and never one for a week that was already running when the page opened.
  let weekStart = null,
    real = null,
    // The starts of the periods of this run of a timed level.
    starts = [],
    watcher;
  function markWeek() {
    weekStart = endless ? copy(s) : null;
  }
  const trying = () => !!s.trial && !shift();
  const canRetry = () =>
    !!s.lost &&
    !!weekStart &&
    weekStart.stage + Number(weekStart.choosing) === s.stage;
  // The lost week or period once more with the usual rules. The finished game waits
  // beside it.
  function again(start, how) {
    real ??= { state: { ...s }, outcome, start, starts };
    const { state } = real;
    save.hold(state, s);
    clear();
    swap({
      ...copy(start),
      trial: how ?? { at: state.stageTicks, id: state.lost },
    });
    // The back button of the phone closes a card or a draft first, then the trial.
    if (window.CloseWatcher) {
      watcher?.destroy();
      watcher = new CloseWatcher();
      watcher.oncancel = (e) => {
        const draft = !get("cancel").hidden;
        if (!draft && !shift()) return;
        e.preventDefault();
        if (draft) drop();
        else if (!dialog.open) handlers.menu();
      };
      watcher.onclose = leaveTrial;
    }
    guide();
  }
  const retryWeek = () => again(weekStart);
  // The longer run on this map. It is a try of its own, so the network that stands here
  // waits beside it and comes back afterwards.
  const shift = () => !!s.trial?.shift;
  function startShift() {
    const level = shiftOf(s.level) ?? s.level;
    again(createState(level), { shift: true, nets: [] });
    starts = [];
    rate = 1;
    announce(level.title, level.stages.length + " dalga · Ana ağın bekliyor");
  }
  // A won network goes on as a copy with its last demand and the credits that are left.
  const canFree = () =>
      !!suggestion?.result &&
      !endless &&
      !seasons &&
      !s.trial &&
      !dialog.open &&
      passed(s),
    playFree = () => {
      const place = view.place();
      // In a timed level the next twenty turns show what a change is worth.
      const stageTicks = s.level.timed
        ? s.level.stages[s.stage].ticks - 20
        : s.stageTicks;
      again({ ...s, completed: false, notice: 0, stageTicks }, { free: true });
      view.back(place);
    };
  function leaveTrial() {
    if (!real) return;
    const { state, outcome: told } = real;
    starts = real.starts;
    real = null;
    watcher?.destroy();
    dialog.close();
    clear();
    swap(state);
    save.hold(null, s);
    guide();
    outcome = told;
    if (s.completed) finish();
  }
  // A panel about one line stands below the board. The line is marked there, and
  // its ends and the cities without a line stay in sight.
  function onBoard(e, preview = { path: [], own: e.path.slice(1, -1) }) {
    const open = s.nodes.filter(
      (n) =>
        n.id === e.from ||
        n.id === e.to ||
        n.id === preview.from ||
        (!endless &&
          n.type === "C" &&
          n.active &&
          !s.edges.some((o) => o.to === n.id)),
    );
    mark([], open, preview);
    pin();
  }
  // The last thing built can still be taken back at its full price.
  const takeBack = (e) =>
    e.cost > 0 &&
    s.undo?.cost === e.cost &&
    !s.undo.edges.some((o) => o.id === e.id)
      ? [
          [
            "Geri al · +" + e.cost + " kredi",
            () => {
              ui.mode = "build";
              send({ type: "UNDO" });
            },
          ],
        ]
      : [];
  function remove(e, other) {
    const c = { type: "DELETE_EDGE", id: e.id },
      refund = -validateCommand(s, c).cost,
      cost = sold(s, e).reduce((v, o) => v + o.cost, 0),
      cut = cutOff(s, e),
      cities = cut.map((n) => name(n.id)),
      // Against the clock only what is left of the level counts.
      rest = s.level.timed && effect(s, c),
      loss = rest?.text ?? "",
      // The cities that go short say so on the board as well.
      by = rest?.by ?? new Map(cut.map((n) => [n.id, -n.demand]));
    const text =
      name(e.from) +
      " → " +
      name(e.to) +
      (cost
        ? "\n" +
          cost +
          " krediye kurdun, silince " +
          refund +
          " kredi geri gelir."
        : "\nBu hat hazır geldi, silince kredi gelmez.") +
      (cost && s.peak && !endless
        ? "\nGeri gelen kredi yıldızını değiştirmez."
        : "") +
      (cities.length && !rest?.by.size
        ? "\nHiç paket alamayacak: " + cities.join(", ")
        : "") +
      (loss
        ? loss.includes("hiçbir")
          ? "\nYerine hat çizmesen de sonuç aynı kalır."
          : "\nYerine hat çizmezsen " + loss[0].toLowerCase() + loss.slice(1)
        : "");
    modal(
      "Hat silinsin mi?",
      text,
      [
        ...takeBack(e),
        // First, so the opening focus is never on the sale.
        ...(intro || endless || loss
          ? []
          : [
              [
                "Silmeden dene",
                () => showTrial(s.stage + Number(!!s.notice), e),
              ],
            ]),
        [
          e.cost ? "Sil · +" + refund + " kredi" : "Sil",
          () => {
            ui.mode = "build";
            send(c);
            if (!other) return;
            if (other.saves) {
              panel.saving = other.saves;
              update();
              return;
            }
            const { from, to } = other.line;
            panel.onward = { from, to, id: e.id, next: s.nextId };
            update();
          },
        ],
        ["Vazgeç", resume],
      ],
      "inspect pinned sale",
    );
    onBoard(e);
    if (by.size) rehearse(by);
  }
  // The cities a hub panel counts lines for stay in sight above it: the panel
  // goes to the bottom and the board moves up as far as that takes.
  // On a phone held sideways a plan drawn on the board stands beside it.
  const beside = () =>
    innerHeight <= 480 &&
    innerWidth > innerHeight &&
    (["plans", "gift", "loss"].some((c) => dialog.classList.contains(c)) ||
      !!dialog.querySelector(".totals"));
  function dock() {
    dialog.classList.toggle("beside", beside());
    if (beside()) {
      lift = 0;
      view.framePlan(innerWidth - dialog.offsetWidth - 10);
      dialog.classList.add("dock");
      dialog.style.setProperty(
        "--x",
        innerWidth - dialog.offsetWidth - 10 + "px",
      );
      dialog.style.setProperty(
        "--y",
        Math.round((innerHeight - dialog.offsetHeight) / 2) + "px",
      );
      more();
      return;
    }
    const { top } = get("markers").parentElement.getBoundingClientRect(),
      rows = panel.keep.map((n) => view.project(n.x, n.y)[1] + lifted);
    dialog.style.setProperty(
      "--room",
      Math.round(innerHeight * (innerHeight > 690 ? 0.52 : 0.4)) + "px",
    );
    const edge = innerHeight - dialog.offsetHeight - 10;
    const plan =
      dialog.classList.contains("plans") || !!dialog.querySelector(".totals");
    if (plan) view.framePlan(0, edge);
    lift = plan
      ? 0
      : clamp(
          Math.max(...rows) + view.scale() * 0.5 + 42 - edge,
          0,
          Math.max(0, Math.min(...rows) - view.scale() * 2 - 34 - top),
        );
    dialog.classList.add("dock");
    dialog.style.setProperty(
      "--x",
      Math.round((innerWidth - dialog.offsetWidth) / 2) + "px",
    );
    dialog.style.setProperty("--y", Math.round(edge) + "px");
    more();
  }
  function pin(n) {
    if (panel.keep.length) {
      dock();
      return;
    }
    const [x, base] = view.project(n.x, n.y),
      roof = view.project(n.x, n.y, n.active ? roofHeight(n) : 0.2)[1],
      room = Math.max(roof - 26, innerHeight - base - view.scale() * 0.5 - 22);
    dialog.style.setProperty("--room", Math.round(room) + "px");
    const w = dialog.offsetWidth,
      h = dialog.offsetHeight,
      left = clamp(x - w / 2, 8, innerWidth - w - 8),
      below = base + view.scale() * 0.5 + 12,
      above = roof - 16 - h,
      up = below + h > innerHeight - 10 && above > innerHeight - below - h,
      top = clamp(up ? above : below, 10, innerHeight - h - 10);
    dialog.classList.toggle("up", up);
    dialog.style.setProperty("--x", Math.round(left) + "px");
    dialog.style.setProperty("--y", Math.round(top) + "px");
    dialog.style.setProperty(
      "--arrow",
      Math.round(clamp(x, left + 28, left + w - 28)) + "px",
    );
    dialog.style.setProperty("--edge", Math.round(up ? top + h : top) + "px");
    more();
  }
  dialog.addEventListener(
    "click",
    (e) => {
      if (!(panel.anchor || panel.keep.length) || e.target !== dialog) return;
      const b = dialog.getBoundingClientRect();
      if (
        e.clientX < b.left ||
        e.clientX > b.right ||
        e.clientY < b.top ||
        e.clientY > b.bottom
      ) {
        // A tap on the other way of a standing line shows it, like the button. On
        // the one that is shown already nothing changes, and nothing is paid.
        // One of the factories behind the city of the card: only its own lines.
        const maker = panel.feeds && ui.nodeAt(e);
        if (maker && panel.feeds.makers.includes(maker))
          return panel.feeds.branch(maker);
        const two = panel.routes,
          // Where a cell can be picked, only the cells of a way stand for it.
          cell = two?.by && ui.cellAt(e);
        if (cell && !two.paths.flat().some((q) => String(q) === String(cell))) {
          // The cell behind a building is not what the finger means there.
          const built = ui.nodeAt(e);
          return follow(() => two.by(built ? [built.x, built.y] : cell));
        }
        const way = two ? ui.wayAt(e, two.paths) : undefined;
        if (way === null || (way && way === two.shown)) return;
        follow(way ? two.go : s.choosing ? look : resume);
      }
    },
    { signal },
  );

  // Something that is set down on one cell.
  const stands = (c) =>
      ["PLACE_HUB", "MOVE_HUB", "PLACE_LAB", "ADD_RELAY"].includes(c?.type),
    // A line that begins or ends on another one.
    forked = (c) =>
      c?.type === "BUILD_EDGE" &&
      !!c.to &&
      [c.from, c.to].some((id) => node(id).type === "J"),
    prices = {
      store: rules.store.price,
      relay: rules.relay.price,
      lab: rules.lab.price,
    },
    things = { store: "Depo", relay: "Terminal", lab: "Araştırma merkezi" };
  // A new hub on this cell, or the one that is being moved.
  const settle = ([x, y]) =>
    panel.moving
      ? { type: "MOVE_HUB", id: panel.moving, x, y }
      : ui.thing === "lab"
        ? { type: "PLACE_LAB", x, y }
        : ui.thing === "relay"
          ? {
              type: "ADD_RELAY",
              id: s.nodes.find((n) => n.x === x && n.y === y)?.id,
              x,
              y,
            }
          : {
              type: "PLACE_HUB",
              x,
              y,
              ...(ui.thing === "store" && { store: true }),
            };
  // Every cell refuses for its own reason, so any other one means that it cannot.
  const movable = (id) =>
    validateCommand(s, { type: "MOVE_HUB", id }).reasonKey === "cell";
  // The game with the other drafted hub in it, so nothing may use its cell.
  const board = () => (pair ? withHub(s, pair.cell) : s);
  const drafted = (cell) => !!cell && String(pair?.cell) === String(cell);
  const canPlace = (cell) =>
    s.choosing
      ? seen?.gift === "hub" && !!cell && open_(cell)
      : ["build", "hub"].includes(ui.mode) &&
        (drafted(cell) || validateCommand(board(), settle(cell)).ok);
  // Both rights are still there, and one place is being looked at.
  const canPair = () =>
    !pair &&
    !panel.moving &&
    !(aiming && weighing?.asks) &&
    selection.command?.type === "PLACE_HUB" &&
    (endless ? s.credits >= hubBill(s, 2) : hubsLeft(s) > 1);
  // The place that is looked at stays where it is, and the next tap places another.
  function pairUp() {
    const { x, y } = selection.command;
    ui.mode = "hub";
    pair = { cell: [x, y], nth: 1, weighing };
    pairing = true;
    guide();
    pairing = false;
    view.rebuild({ path: [], second: pair });
    // Off the board, so nothing pushes the sign away from its hub.
    sign("1. taslak", pair.cell, [-9, -9]);
  }
  // What the draft that waits would cost on the board as it is now. The lines that
  // were really built may differ from the plan, so its price is counted again.
  function waitingHub() {
    const { cell, nth, was, weighing: ends } = waits,
      // A hub that was moved can take the cell as well.
      key = [
        ...s.nodes.map((n) => [n.id, n.x, n.y]),
        ...s.edges.map((e) => e.id),
      ].join();
    if (waits.key !== key) {
      const [x, y] = cell;
      waits.key = key;
      waits.free = validateCommand(s, { type: "PLACE_HUB", x, y }).ok;
      waits.now =
        waits.free && ends?.factory
          ? hubLine(
              s,
              cell,
              ends.city,
              ends.factory,
              ends.sides?.get(String(cell)),
            )
          : null;
    }
    const { free, now } = waits,
      right =
        hubsLeft(s) > 0
          ? "Hakkın duruyor."
          : "Merkez " + rules.hubPrice + " kredi.";
    if (!free)
      return {
        title: "Bu kare artık dolu",
        text: nth + ". taslak için yeni yer seç. " + right,
        taken: true,
      };
    return {
      title: nth + ". taslak bekliyor",
      text: !ends?.factory
        ? right + " İstersen sonra kur."
        : !now
          ? "Hatlarına bu hâliyle yol yok. Yerini değiştirebilirsin."
          : was && was !== now.cost
            ? "İki hattı " + was + " → " + now.cost + " kredi oldu."
            : "İki hattı " + now.cost + " kredi. İstersen sonra kur.",
    };
  }
  // The other draft is looked at now, and this one waits. Before a second one has
  // its place, there is only the first again.
  function turnTo() {
    const { cell, nth, weighing: ends } = pair,
      { command } = selection;
    pair = stands(command)
      ? {
          cell: [command.x, command.y],
          nth: 3 - nth,
          weighing,
          ahead: pair.ahead,
        }
      : null;
    weighing = ends;
    showHub(cell);
  }
  // Both drafts have both lines, so together they are a plan.
  const whole = () =>
    !!pair?.line?.entry && !!weighing?.line?.entry && !weighing.asks;
  // The two drafts as they are now, the one that is looked at first. Copied, so
  // changing one plan never touches the other.
  const drafts = () => {
    const { x, y } = selection.command,
      copy = (w) => w && { ...w, sides: new Map(w.sides) };
    return [
      { cell: [x, y], nth: 3 - pair.nth, weighing: copy(weighing) },
      { cell: pair.cell, nth: pair.nth, weighing: copy(pair.weighing) },
    ].map((d, i) => ({ ...d, line: [weighing, pair][i]?.line }));
  };
  // The first tap keeps this plan, later ones go from one to the other.
  function keepPlan() {
    const now = drafts();
    if (!kept) kept = { at: 0, drafts: now };
    else {
      const [here, there] = kept.drafts;
      kept = { at: 1 - kept.at, drafts: now };
      pair = { ...there, ahead: pair.ahead };
      weighing = here.weighing;
      showHub(here.cell);
      return;
    }
    showHub(now[0].cell);
  }
  // The same two cities the other way round. What stood before is kept as plan A, so
  // both prices, what comes today and who pays for it are told at once.
  function swapCities() {
    if (!whole()) return;
    const mine = weighing,
      theirs = pair.weighing,
      had = kept,
      { x, y } = selection.command,
      [a, b] = [mine, theirs].map((w) => kindOf(s, node(w.city))),
      take = (w, { city }) => ({ factory: w.factory, city, sides: new Map() });
    if (a !== b)
      return message(
        "Renkleri farklı. Her merkez tek renk taşır.",
        "Şehirler değişmedi",
      );
    kept ??= { at: 0, drafts: drafts() };
    weighing = take(mine, theirs);
    pair.weighing = take(theirs, mine);
    showHub([x, y]);
    if (whole()) return;
    kept = had;
    weighing = mine;
    pair.weighing = theirs;
    showHub([x, y]);
    message(
      "Bu yerlerde ikisine birden yol kalmıyor. Planın duruyor.",
      "Şehirler değişmedi",
    );
  }
  // Both plans from the same board at the same moment.
  function versus() {
    const now = drafts(),
      key = JSON.stringify([
        s.stage,
        !!s.notice,
        s.credits,
        s.nodes.map((n) => [n.stock, n.rr, n.upgraded]),
        s.edges.map((e) => e.id),
        [now, kept.drafts].map((list) =>
          list.map((d) => [d.cell, d.line?.entry?.path, d.line?.exit?.path]),
        ),
      ]);
    if (played?.key !== key) {
      const both = [playPlan(s, kept.drafts), playPlan(s, now)];
      played = { key, plans: kept.at ? both.reverse() : both };
    }
    return planText(s, played.plans, 1 - kept.at, !!pair.ahead);
  }
  // The other way into the hub that is looked at, at the same price. It has its own
  // sign, so its cells stay free for the hub. Nothing is paid.
  function turnEntry() {
    const { sides } = weighing,
      { x, y } = selection.command,
      key = String([x, y]),
      side = 1 - (sides.get(key) ?? 0);
    sides.set(key, side);
    showHub([x, y]);
    if (sides.get(key) !== side)
      message(
        "O girişle şehre yol kalmıyor. Önceki giriş seçili.",
        "Giriş değişmedi",
      );
    return true;
  }
  // The model follows a finger. Only its place is drawn, everything is measured
  // when it is let go.
  function carry(cell) {
    const free = !drafted(cell) && canPlace(cell);
    get("card").hidden = true;
    if (free)
      view.rebuild({ hub: cell, thing: ui.thing, path: [], second: pair });
    return free;
  }
  // Offer a hub on the tapped cell. Returns false where none can stand.
  function place(to) {
    if (to === "entry") return turnEntry();
    const [x, y] = to;
    if (!canPlace([x, y])) return false;
    if (drafted([x, y])) {
      turnTo();
      return true;
    }
    const lead = both;
    if (aiming && !weighing && !pair)
      weighing = { city: aiming, asks: "factory" };
    showHub([x, y]);
    if (lead && canPair()) pairUp();
    return true;
  }
  // From a city that needs help: the player puts the hub, then picks the factory.
  // Nothing is chosen for them, and nothing is paid before the last answer.
  function hubFor(n) {
    const kind = kindOf(s, n);
    if (
      s.completed ||
      !n.active ||
      (hubsLeft(s) < 1 && (!endless || s.credits < rules.hubPrice)) ||
      s.edges.filter((e) => e.to === n.id).length > 1 ||
      !s.nodes.some(
        (p) =>
          p.type === "P" &&
          p.active &&
          kindOf(s, p) === kind &&
          s.edges.filter((e) => e.from === p.id).length < 2,
      )
    )
      return [];
    return [
      [
        "Yeni merkez dene",
        () => {
          resume();
          ui.mode = "hub";
          aiming = n.id;
          guide();
        },
      ],
    ];
  }
  // The second line after a hub, once the first one stands. Says why it cannot be
  // built, or nothing. Counted once for this board, only the credits go on.
  function secondLine(on) {
    const { from, to } = on;
    // A second tap of the same finger pays or undoes nothing.
    on.at ??= performance.now();
    on.way ??= validateCommand(
      { ...s, credits: Infinity },
      { type: "BUILD_EDGE", from, to, path: route(s, from, to) },
    );
    const { ok, cost } = on.way,
      lack = Math.max(0, cost - s.credits);
    return ok && !lack ? null : { lack, cost };
  }
  // The drafted hub next to one plain line between the same two buildings.
  function weighDirect() {
    const { x, y } = selection.command,
      held = weighing,
      { city, factory, line } = held,
      { ways, reason, next } = directOrHub(s, [x, y], line),
      [direct, over] = ways,
      cells = (label, of) => ["", label, ...ways.map(of)],
      body = element("div"),
      box = element("div"),
      say = (text, className = "wide") => {
        const el = element("div");
        el.className = className;
        el.textContent = text;
        box.append(el);
      },
      more = over.got - direct.got,
      lack = over.cost - s.credits;
    box.className = "offer versus";
    say(
      reason
        ? (reason === "duplicate"
            ? "Aralarında zaten doğrudan hat var. "
            : "Doğrudan hat çizilemiyor, açık yol yok. ") +
            (more > 0
              ? "Merkez " + more + " paket ekler."
              : "Merkez bugün fazladan paket getirmez.")
        : more > 0
          ? "Merkezle " + name(city) + " " + more + " paket daha alır."
          : more < 0
            ? "Doğrudan hatla " + name(city) + " " + -more + " paket daha alır."
            : "Bugün ikisi de aynı paketi getirir." +
              (direct.cost < over.cost
                ? " Doğrudan hat " + (over.cost - direct.cost) + " kredi ucuz."
                : ""),
      "verdict",
    );
    box.append(
      table("Aynı başlangıç, aynı 10 tur", [
        ["", "", reason ? "Bugün" : "Merkezsiz", "Merkezle"],
        cells("Fiyat", (w) => w.cost + " kredi"),
        cells("Üretebilir", (w) => w.made + ""),
        cells("Yola çıkar", (w) => w.sent + ""),
        cells(name(city) + " alır", (w) => w.got + " / " + w.need),
        cells("Yolda biriken", (w) => w.stock + ""),
        cells("Boş çıkış", (w) => w.exits + ""),
        ...(next
          ? [
              cells("Sonra " + name(next), (w) =>
                w.later === undefined ? "yol yok" : w.later + " kredi",
              ),
            ]
          : []),
      ]),
    );
    const [hub, entry, exit] = over.parts;
    say(
      "Merkez " +
        (hub ? hub + " kredi" : "ücretsiz") +
        " · giriş " +
        entry +
        " · çıkış " +
        exit +
        (lack > 0 ? "\n" + needed(lack) : ""),
    );
    for (const [i, w] of ways.entries())
      if (w.less.length)
        say(
          (i ? "Merkezle " : "Doğrudan hatla ") +
            w.less.map(([id, n]) => name(id) + " −" + n).join(", ") +
            " paket.",
        );
    body.append(box);
    modal(
      name(factory) + " → " + name(city),
      body,
      [
        [
          "Merkeze dön",
          () => {
            const goal = aiming ?? city;
            resume();
            ui.mode = "hub";
            aiming = goal;
            weighing = held;
            showHub([x, y]);
          },
        ],
        ...(!reason
          ? [
              [
                "Doğrudan hattı gör",
                () => {
                  ui.mode = "build";
                  resume();
                  ui.startLine(node(factory), node(city));
                },
                direct.cost > s.credits,
              ],
            ]
          : []),
      ],
      "inspect",
    );
  }
  // The pale hub and, when a city is picked, the line it would need. The price is
  // worked out only when the cell or the city changes.
  function showHub(cell) {
    const command = settle(cell);
    if (weighing?.city) {
      const { city, factory } = weighing,
        // The way in that was picked for each cell.
        sides = (weighing.sides ??= new Map()),
        key = String(cell),
        side = sides.get(key) ?? 0,
        measure = (side) => hubLine(board(), cell, city, factory, side);
      let line = measure(side);
      // When it shuts the way out, the other way in is taken.
      if (!line && factory && (line = measure(1 - side)))
        sides.set(key, 1 - side);
      const here = line && { cell, cost: line.cost, ahead: line.ahead };
      weighing.line = line;
      weighing.moved = !!weighing.first && String(weighing.first.cell) !== key;
      if (here && !weighing.moved) weighing.first = here;
      if (here && weighing.moved) weighing.other = here;
    }
    // The hub that is looked at would be built first, so the other draft gets what
    // this one leaves. Its old price never stays.
    if (pair) {
      const ends = pair.weighing,
        // The later cities the other hub could still reach.
        open = (line) =>
          line?.ahead?.filter((l) => l.cost !== null).map((l) => l.id),
        was = open(pair.line);
      pair.line =
        ends?.factory && !ends.asks
          ? hubLine(
              withHub(s, cell, !weighing?.asks && weighing?.line),
              pair.cell,
              ends.city,
              ends.factory,
              ends.sides?.get(String(pair.cell)),
            )
          : null;
      // One short word on what this place does to the other hub.
      const now = open(pair.line),
        moved = String(pair.beside) !== String(cell);
      if (moved && pair.beside && was && now) {
        const lost = was.find((id) => !now.includes(id)),
          won = now.find((id) => !was.includes(id));
        pair.news = lost
          ? name(lost) + " yolu kapandı"
          : won
            ? name(won) + " yolu açıldı"
            : "";
      }
      pair.beside = cell;
    }
    // The other place of the pair, to compare with and to go back to.
    const back =
      weighing?.city && !weighing.asks && !pair
        ? weighing.moved
          ? weighing.first
          : weighing.other
        : null;
    const { path, entry } = weighing?.line ?? {},
      // The city of the next or of the last stage that the free exit could go to,
      // dashed and with its stage. One at a time, because only one can have it.
      goals =
        path && !weighing.asks && !endless && (!pair || pair.ahead)
          ? reach(
              weighing.line,
              weighing.moved ? weighing.first : null,
              weighing.goal,
            )
          : [],
      later = goals.find((l) => l.id === weighing.goal) ?? goals.at(-1);
    aimed = later ? { id: later.id, path: later.path ?? [] } : null;
    ahead = goals.length > 1 ? goals.find((l) => l !== later) : null;
    guide(
      null,
      null,
      // Whichever is built first takes the free right.
      {
        ...validateCommand(board(), command),
        cost: validateCommand(s, command).cost,
      },
      command,
      undefined,
      undefined,
      undefined,
      later && { id: later.id },
    );
    const old = panel.moving && node(panel.moving),
      // Only what the kept plan does otherwise: its cells and its places.
      cells = (list) =>
        list.flatMap(({ cell, line }) => [
          cell,
          ...[line?.entry, line?.exit].flatMap((l) => l?.path ?? []),
        ]),
      mine = kept && new Set(cells(drafts()).map(String)),
      apartFrom = (list) => list.filter((p) => !mine.has(String(p))),
      gone = kept ? kept.drafts.filter((d) => apartFrom([d.cell]).length) : [];
    // The other way in, dotted. With two drafts only its sign has room, and a turn
    // there changes this hub of this plan and nothing else.
    const turn = entry && !weighing.asks ? weighing.line.other : [];
    view.rebuild({
      hub: cell,
      thing: ui.thing,
      // Where the spare packages of this city could go.
      forks:
        ui.thing === "relay"
          ? receivers(s, node(command.id)).now.map((n) => [n.x, n.y])
          : [],
      free: old
        ? [[old.x, old.y]]
        : (pair ?? back)
          ? [(pair ?? back).cell, ...gone.map((d) => d.cell)]
          : [],
      path,
      entry: entry?.path,
      other: kept ? apartFrom(cells(kept.drafts)) : pair ? [] : turn,
      later: later?.path,
      second: pair,
    });
    for (const d of gone) sign("AB"[kept.at] + " · " + d.nth, d.cell);
    if (turn.length)
      sign("Diğer giriş", turn[turn.length >> 1], cell).go = "entry";
    if (pair) {
      sign(3 - pair.nth + ". taslak", cell);
      sign(
        pair.nth +
          ". taslak · " +
          (pair.line
            ? pair.line.cost + " kredi"
            : pair.line === undefined
              ? "yol yok"
              : "seç") +
          (pair.news ? " · " + pair.news : ""),
        pair.cell,
        cell,
      );
    }
    if (back)
      sign(
        (back === weighing.first ? "İlk yer · " : "Diğer yer · ") + back.cost,
        back.cell,
        cell,
      );
  }
  // A factory counts once the player has asked for both lines.
  function weighs(n) {
    if (!weighing || !n) return false;
    const both = weighing.factory || weighing.asks === "factory";
    return n.type === "C" || (n.type === "P" && n.active && !!both);
  }
  // Measure the shown hub to this building. False when nothing is measured. New
  // ends start a new comparison.
  function weigh(n) {
    if (!weighs(n)) return false;
    const { command } = selection,
      { city, factory, asks } = weighing;
    // One of the two cities the free exit could go to: only what is shown changes.
    // On the one that is shown already the other follows.
    if (
      factory &&
      !asks &&
      n.id !== city &&
      [ahead?.id, aimed?.id].includes(n.id)
    ) {
      weighing.goal = n.id === ahead?.id || !ahead ? n.id : ahead.id;
      showHub([command.x, command.y]);
      return true;
    }
    const end = n.type === "C" ? "city" : "factory";
    if (n.id === weighing[end]) weighing.asks = null;
    else
      weighing = {
        city,
        factory,
        // Another city does not answer which factory.
        asks: end === "city" && asks === "factory" ? asks : null,
        [end]: n.id,
      };
    showHub([command.x, command.y]);
    return true;
  }
  // First the city, then on request the factory, then both anew.
  function askEnd() {
    const { x, y } = selection.command;
    // Two drafts start with the nearest ends, the first one in number first.
    if (pair && !weighing && !pair.weighing) {
      const here = [x, y],
        first = nearEnds(board(), here);
      weighing = first ?? { asks: "city" };
      pair.weighing = first && nearEnds(withHub(s, here), pair.cell, first);
      showHub(here);
      return;
    }
    const lines = (key, id) => s.edges.filter((e) => e[key] === id).length,
      { city, factory, goal, sides } = dropped ?? {};
    if (weighing?.city && !weighing.factory) weighing.asks = "factory";
    else if (
      !weighing &&
      city &&
      !lines("to", city) &&
      lines("from", factory) < 2
    )
      weighing = { city, factory, goal, sides };
    else weighing = { asks: "city" };
    showHub([x, y]);
  }
  const lackOfHub = () =>
    Math.max(0, (prices[ui.thing] ?? hubBill(s, pair ? 2 : 1)) - s.credits);
  function poor() {
    message(
      (ui.thing
        ? things[ui.thing] + " " + prices[ui.thing]
        : "Ek merkez " + rules.hubPrice) +
        " kredi. " +
        needed(lackOfHub()),
      (things[ui.thing] ?? "Merkez") + " kurulamadı",
    );
  }
  // Why no hub can stand on this cell. Outside hub placement only the price is
  // worth a message, because the player may have meant something else.
  function explainPlace([x, y]) {
    // The question for a building waits. A refused cell has no price to show.
    if (weighing?.asks && !aiming) return;
    const { gate } = s.level;
    if (gate?.cells.some((p) => String(p) === x + "," + y)) {
      for (const p of gate.cells)
        view.play("tile" + p, "glow", undefined, 70 * gate.cells.indexOf(p));
      return message(
        s.gate
          ? "Bir hat geçebilir. Hattı silsen de geçit açık kalır."
          : "İki yamacı kısa yoldan bağlar. Açması " +
              gate.price +
              " kredi, bir kez ödenir. Uzun yollar bedava.",
        "Dağ geçidi · " + (s.gate ? "açık" : "kapalı"),
      );
    }
    const placing = ui.mode === "hub" || !!weighing,
      { reasonKey } = validateCommand(board(), settle([x, y]));
    if (reasonKey === "funds" && (placing || ui.mode === "build")) poor();
    else if (placing && reasonKey === "relay") {
      const n = s.nodes.find((n) => n.x === x && n.y === y && n.type === "C");
      message(
        n?.relay
          ? name(n.id) + " şehrinde terminal var."
          : n
            ? name(n.id) + " henüz açılmadı."
            : "Terminal bir şehre kurulur.",
        "Buraya kurulamaz",
      );
    } else if (placing && reasonKey === "line")
      message(refusal(s, {}, "line"), "Buraya kurulamaz");
    else if (placing && reasonKey === "cell") {
      const at = (p) => String(p) === x + "," + y,
        n = s.nodes.find((n) => at([n.x, n.y]));
      view.play(n?.id ?? "tile" + [x, y], "invalid");
      if (n?.id !== panel.moving) view.cross([x, y]);
      message(
        (n
          ? n.id === panel.moving
            ? "Zaten burada."
            : n.active
              ? "Burada bir bina var."
              : endless
                ? name(n.id) + " · " + future(n)
                : name(n.id) +
                  " için ayrıldı, " +
                  opensAt(s, n) +
                  ". aşamada açılacak."
          : s.edges.some((e) => e.path.some(at))
            ? "Buradan bir hat geçiyor."
            : s.level.obstacles.some(at)
              ? "Bu karede bir engel var."
              : "Haritanın dışındasın.") + " Boş bir kare seç.",
        panel.moving ? "Buraya taşınamaz" : "Buraya kurulamaz",
      );
    }
  }
  // Each gift: what it adds to, the answer that takes it, the one that shows it on
  // the map, and the number the player has now.
  const giftWords = () => ({
    credits: [
      "Kredin",
      "+" + rules.gifts.credits + " krediyi al",
      "Krediyi gör",
      s.credits,
    ],
    hub: ["Merkez hakkın", "Merkez hakkını al", "Merkezi gör", hubsLeft(s)],
    bridge: ["Köprü hakkın", "Köprü hakkını al", "Köprüyü gör", bridgesLeft(s)],
  });
  const giftNames = {
    credits: "kredi",
    hub: "merkez hakkı",
    bridge: "köprü hakkı",
  };
  const otherGift = () => offers(s).find((gift) => gift !== seen.gift);
  function chooseGift() {
    const gifts = offers(s),
      news = forecast(s),
      cities = needs(s),
      main = upcoming(s, seen?.id ?? cities[0]),
      critical = waiting(s).find((c) => c.critical && c.id !== main?.id),
      body = element("div"),
      add = (to, tag, text) => {
        const el = element(tag);
        el.textContent = text;
        to.append(el);
        return el;
      };
    // The income is in the credits already, so it is told as something that came.
    const box = add(body, "div", "");
    box.className = "offer";
    for (const [label, value] of [
      [s.trial ? "Önceki haftadan " : "Hafta geliri ", "+" + weekIncome(s)],
      ["Kredin ", s.credits],
    ])
      add(add(box, "div", label), "b", value);
    add(
      body,
      "div",
      main
        ? main.title + "." + (main.limit ? " " + main.limit : "")
        : (news[0] ?? "Gelecek hafta yeni bir şey yok."),
    );
    const calm = calmNow(s);
    if (calm) add(body, "div", calmText(s, calm));
    // The rest of the coming week by name, so the map holds no surprise.
    const others = forecast(s, [main?.id, ...cities]),
      // Which gift makes which of the two lines possible at all.
      opens = gifts
        .map((gift) => [gift, giftOpens(s, gift, cities)])
        .filter(([, ids]) => ids.length)
        .map(
          ([gift, ids]) =>
            (gift === "credits"
              ? rules.gifts[gift] + " krediyi"
              : "Köprü hakkını") +
            " alırsan " +
            (ids.length > 1
              ? "ikisine de hat kurabilirsin."
              : name(ids[0]) + " hattını kurabilirsin."),
        );
    if (cities[1])
      add(
        body,
        "div",
        "Ayrıca " +
          name(cities[1]) +
          " yeni hat bekleyecek. " +
          opens.join(" "),
      );
    else if (opens.length) add(body, "div", opens.join(" "));
    if ((main && others.length) || critical)
      add(
        body,
        "small",
        [
          critical && name(critical.id) + " şu an paket bekliyor.",
          main && others.length > 0 && others.join(". ") + ".",
        ]
          .filter(Boolean)
          .join(" "),
      );
    const past = !s.trial && race(s, save.last);
    if (past) {
      const line = comparison(past);
      body.append(line);
      // The window grows under the player's finger, so it is placed again.
      line.addEventListener("toggle", () => (main ? pin() : more()));
    }
    looking = false;
    modal(
      s.trial
        ? "Deneme · " + (s.stage + 2) + ". hafta"
        : s.stage + 1 + ". hafta bitti, ödülünü seç",
      body,
      [
        ...gifts.map((gift) => [
          "+" + rules.gifts[gift] + " " + giftNames[gift],
          () => takeGift(gift),
        ]),
        ...(main ? [["Önce haritaya bak", look]] : []),
        ...(s.trial ? [["Sonuca dön", leaveTrial]] : []),
      ],
      main ? "gift inspect pinned" : "gift",
    );
    // What the choice makes of the number the player has now.
    for (const [i, gift] of gifts.entries()) {
      const now = giftWords()[gift][3],
        button = get("actions").children[i],
        sum = add(button, "small", now + " → " + (now + rules.gifts[gift]));
      sum.insertAdjacentHTML("afterbegin", svg(gift));
    }
    // The gifts have the focus, not the line above them.
    if (past) get("actions").firstChild.focus({ preventScroll: true });
    // The city in question stays in sight above the window.
    if (main) {
      mark([], [node(main.id)]);
      pin();
    }
  }
  // Look at one gift on the map. The week does not go on meanwhile, and the player
  // can change the gift, the city and the place of a hub before taking anything.
  function look() {
    looking = true;
    const [id, second] = needs(s);
    seen ??= { gift: offers(s)[0], id: upcoming(s, id).id, second };
    ui.cancel();
  }
  // Worked out when the gift, the city or the cell changes, never while drawing.
  // `id` comes first and `second` gets what is left. False when the picked cell of
  // the first line leads nowhere, and then nothing has changed.
  function weighGift(change = {}) {
    const { gift, id, cell, second, led } = { ...seen, ...change },
      main = upcoming(s, id),
      plan = giftPlan(s, gift, id, cell, led);
    if (!plan) return false;
    const both = second && giftBoth(s, gift, { id, plan }, second),
      // The same two the other way round.
      turned = second && giftPlan(s, gift, second, cell),
      back = turned && giftBoth(s, gift, { id: second, plan: turned }, id),
      cost = (p) => p?.step?.cost ?? (p?.hub?.path && s.credits - p.left);
    seen = {
      gift,
      id,
      cell,
      plan,
      second,
      led,
      both,
      // Both orders lead to the same two prices, so there is nothing to choose.
      same:
        !led &&
        both?.ok &&
        back?.ok &&
        both.cost === cost(turned) &&
        back.cost === cost(plan),
      // Only the other order pays for both, so the way to it stands out.
      better: !!both && !both.ok && !!back?.ok,
      title: main.title,
      text: (main.limit ? main.limit + " " : "") + plan.text,
      nodes: [id, plan.step?.from, plan.hub?.factory, second, both?.line?.from],
    };
    return true;
  }
  const middle = (path) => path[path.length >> 1];
  function showGift() {
    if (!seen.plan) weighGift();
    const { step, hub, bridges = [] } = seen.plan;
    feedback = "";
    selection = {};
    lastInput = performance.now();
    showSigns([]);
    const { led, both } = seen,
      later = both?.line?.path,
      path = hub?.path ?? step?.path;
    view.rebuild(
      hub
        ? { hub: hub.cell, entry: hub.entry, path, later }
        : step?.type === "BUILD_EDGE"
          ? {
              path,
              ok: seen.plan.left >= 0,
              later,
              ...(led && { [led.free ? "spare" : "via"]: led.cell }),
            }
          : step
            ? { path: [], own: path.slice(1, -1), later }
            : later && { path: [], later },
    );
    bridges.forEach((cell, i) =>
      sign((later && !i ? "1 · " : "") + "Köprü", cell),
    );
    if (path && later) {
      if (!bridges.length) sign("1", middle(path));
      // As far from the first one as its line reaches, both may leave one factory.
      const [x, y] = bridges[0] ?? middle(path),
        far = ([u, v]) => Math.abs(u - x) + Math.abs(v - y);
      sign(
        "2",
        later.slice(1, -1).reduce((a, b) => (far(b) > far(a) ? b : a)),
      );
    }
    update();
  }
  // A tap on the map while the gift is weighed. Only the picture changes.
  function glance(n, cell) {
    if (!seen) return;
    if (n?.type === "C" && s.level.stages[s.stage + 1].demand[n.id]) {
      if (n.id !== seen.id) turnOrder(n.id);
      else {
        weighGift();
        showGift();
      }
    } else if (n) {
      weighGift();
      if (n.type !== "H" && (!n.active || opensNext(s, n))) {
        seen.title = name(n.id);
        seen.text = future(n);
      }
      showGift();
      seen.plan = null;
    } else if (seen.gift === "hub" && inside(cell)) {
      const free = open_(cell);
      if (free) weighGift({ cell });
      showGift();
      if (!free) {
        view.cross(cell);
        set("instruction", "Bu kare dolu veya ayrılmış. Boş bir kare seç.");
      }
    } else if (seen.plan?.step?.type === "BUILD_EDGE" && inside(cell)) {
      const is = (q) => String(q) === String(cell),
        { led, both, second, told } = seen,
        free = seen.plan.step.path.some(is);
      // The first line stands where the second one would go. Said once, then the
      // next tap leaves the cell free.
      if (both?.lock && is(both.lock) && !told) {
        seen.told = true;
        view.play("tile" + cell, "invalid");
        set(
          "instruction",
          "1. yol burada " +
            name(second) +
            " yolunu kapatıyor. Tekrar dokun, bu kareyi boş bırak.",
        );
        return;
      }
      const done = weighGift({
        led: led?.cell && is(led.cell) ? null : { cell, free },
      });
      showGift();
      if (!done) {
        view.cross(cell);
        set("instruction", "Bu kareyle yol çıkmıyor. Önceki yol duruyor.");
      }
    }
  }
  // The planned cities keep their numbers until enough really arrives. The first one
  // still short is offered again, priced on the board as it is now.
  function nextInOrder() {
    if (s.stage !== order.week || s.choosing || s.completed) {
      order = null;
      return;
    }
    for (const id of order.ids.filter(Boolean)) {
      const n = node(id),
        came = s.edges.reduce((v, e) => v + (e.to === id ? e.flow : 0), 0);
      if (served(s, n) && !n.unmet && came >= n.demand)
        order.ids = order.ids.map((o) => (o === id ? null : o));
    }
    const at = order.ids.findIndex((id) => id && !served(s, node(id))),
      id = order.ids[at],
      urgent = mostUrgent(s);
    if (
      !id ||
      panel.onward ||
      feedback ||
      ui.mode !== "build" ||
      selection.source ||
      selection.command ||
      selection.focus ||
      (urgent?.critical && !order.ids.includes(urgent.id))
    )
      return;
    const key = [s.nextId, s.credits, s.edges.length, id].join();
    if (order.key !== key) Object.assign(order, { key, best: nextLine(s, id) });
    const { best } = order,
      left = best && s.credits - best.cost,
      wide = best?.line.type === "WIDEN_LINE";
    return {
      title: at + 1 + ". " + name(id) + " hattını bekliyor",
      text: !best
        ? noLine(s, node(id))
        : (wide ? "Hattı genişletmek " : name(best.line.from) + " ile ") +
          best.cost +
          " kredi, " +
          (left < 0 ? needed(-left) : left + " kredin kalır."),
      next: best && !wide ? best.line.from : id,
      ...(best && !wide && left >= 0
        ? { draw: node(best.line.from), destination: node(id) }
        : wide && left >= 0
          ? { look: id, wide: best.line.id }
          : { look: id }),
    };
  }
  // This city first. The one that was first gets what is left.
  function turnOrder(id = seen.second) {
    weighGift({ id, second: seen.id, led: null });
    showGift();
  }
  const inside = (cell) => cell.every((v) => v >= 0 && v < s.level.size);
  // Whether the hub of this gift could stand here, also while nothing can be built.
  const open_ = ([x, y]) =>
    validateCommand({ ...s, choosing: false }, { type: "PLACE_HUB", x, y })
      .reasonKey !== "cell";
  // The only real step. What was shown on the map is offered next, checked again in
  // the new week, and still waits for its own answer.
  function takeGift(gift) {
    // A second tap must not answer for a week that has gone on.
    if (!s.choosing) return;
    const plan = seen?.gift === gift && seen.plan;
    // Counted from the picture of the new week, however long that takes to draw.
    const confirm = get("confirm");
    confirm.disabled = true;
    requestAnimationFrame(() =>
      requestAnimationFrame(() =>
        setTimeout(() => (confirm.disabled = false), 600),
      ),
    );
    const { id, second, led } = seen ?? {};
    looking = false;
    seen = null;
    send({ type: "CHOOSE_GIFT", gift });
    ui.cancel();
    if (!plan) return;
    order = second ? { ids: [id, second], week: s.stage } : null;
    const { step, hub } = plan;
    if (hub?.path) {
      const [x, y] = hub.cell;
      if (!validateCommand(s, { type: "PLACE_HUB", x, y }).ok) return;
      ui.mode = "hub";
      weighing = { city: hub.city, factory: hub.factory };
      showHub(hub.cell);
    } else if (step && validateCommand(s, step).ok) {
      if (step.type === "WIDEN_LINE")
        inspectLine(s.edges.find((e) => e.id === step.id));
      else ui.startLine(node(step.from), node(step.to), null, led);
    }
  }
  // The network as it stood at the end. The game refuses every command by now, so
  // a tap only tells about a building or a line, and one button leads back.
  function review(listed, calm) {
    browsing = listed === true;
    told = true;
    ui.mode = "inspect";
    if (!calm) view.fit();
    guide();
  }
  ui.watching = () => told && s.completed && !s.lost && !dialog.open;
  // A finished network with one decision taken the other way. Only a copy is counted:
  // the save, the credits, the stars and what stands on the board never change. A tap
  // on another city tries that one, a tap on a way shows that network.
  function showTry(n, at = 0, fresh = true, miss = "", list = tries(s, n)) {
    const { olds, lines, was, cost, now, then, more } = list[at],
      { body, row, note } = sheet(),
      cities = fresh ? then : now,
      again = (side) => () => showTry(n, at, side, "", list),
      source = (e) => name(e.from) + " → " + name(e.to),
      gap = cost - was,
      moved = then.filter((c, i) => c.delivered !== now[i].delivered);
    for (const e of fresh ? lines : olds)
      row(source(e), rules.step * (e.path.length - 1) + " kredi");
    row(
      "Yol fiyatı",
      was +
        " → " +
        cost +
        (gap ? " · " + Math.abs(gap) + (gap < 0 ? " ucuz" : " pahalı") : ""),
    );
    note.textContent =
      miss +
      (moved.length
        ? moved
            .map((c) => {
              const old = now.find((o) => o.id === c.id);
              return name(c.id) + " " + old.delivered + " → " + c.delivered;
            })
            .join(", ") +
          (more
            ? ". 10 turda " +
              Math.abs(more) +
              (more > 0 ? " paket daha. " : " paket az. ")
            : ". 10 turda toplam aynı. ")
        : "10 turda teslimat aynı. ") +
      (fresh
        ? "Yalnız deneme, sonucun değişmez."
        : "Başka " +
          (n.type === "H" ? "merkeze" : "şehre") +
          " dokun, onu da dene.");
    modal(
      name(n.id) + (fresh ? " · deneme" : " · senin ağın"),
      body,
      [
        [fresh ? "Eskisini gör" : "Denemeyi gör", again(!fresh)],
        ...(list.length > 1
          ? [
              [
                list[1 - at].kind === "way" ? "Başka yol" : "Başka fabrika",
                () => showTry(n, 1 - at, true, "", list),
              ],
            ]
          : []),
        ["Yeniden oyna", reset],
        ["Haritaya dön", resume],
      ],
      "tried inspect pinned detour swap",
    );
    const [mine, twin] = lines.map((l) => l.path),
      ends = [...olds, ...lines].flatMap((e) => [e.from, e.to]);
    mark(
      [],
      s.nodes.filter((o) => o.demand || ends.includes(o.id)),
      fresh
        ? {
            path: mine,
            twin,
            ok: true,
            solid: true,
            fade: olds.map((e) => e.id),
          }
        : { path: [], own: olds.flatMap((e) => e.path.slice(1, -1)) },
      [n],
    );
    panel.takes = shares10(cities);
    panel.routes = {
      paths: [olds[0].path, mine],
      shown: fresh ? mine : olds[0].path,
      go: again(!fresh),
    };
    panel.feeds = {
      makers: s.nodes.filter((o) => o !== n && tried(s, o)),
      branch: (o) =>
        follow(() => {
          const other = tries(s, o);
          if (other.length) showTry(o, 0, true, "", other);
          else
            showTry(
              n,
              at,
              fresh,
              name(o.id) + " için başka seçenek yok. ",
              list,
            );
        }),
    };
    update();
    pin();
  }
  function finishTrial() {
    const { title, body } = trialResult(s, real.state);
    modal(
      title,
      body,
      [
        ["Yeni bir deneme", retryWeek],
        ["Sonuca dön", leaveTrial],
        ["Haritaya bak", review],
      ],
      s.lost ? "ending loss" : "ending",
    );
  }
  function finishShift() {
    s.trial.nets[s.stage] = snapshot(s);
    s.trial.before ??= { best: keepShift(s) };
    modal(
      s.level.title + " tamamlandı",
      shiftResult(s, s.trial.before.best, name),
      [
        ["Başka yatırımla dene", startShift],
        ["Ağıma dön", leaveTrial],
        ["Haritaya bak", review],
      ],
      "ending campaign",
    );
    escape = leaveTrial;
  }
  function finishPeriod() {
    const { title, body } = periodResult(s, real.state, name),
      { start } = real;
    modal(title, body, [
      ...(passed(s) && !passed(real.state)
        ? [
            [
              "Baştan oyna",
              () => {
                leaveTrial();
                dialog.close();
                reset();
              },
            ],
          ]
        : []),
      ["Yeni bir deneme", () => again(start)],
      ["Sonuca dön", leaveTrial],
      ["Haritaya bak", review],
    ]);
    escape = leaveTrial;
  }
  // The thirtieth week ends like any other one: with its income and its gift.
  function goOn() {
    outcome = null;
    told = parted = false;
    send({ type: "GO_ON" });
    chooseGift();
  }
  function finishEndless() {
    if (s.trial) return finishTrial();
    const best = save.best,
      now = counted(s),
      record = !best || now.total > best.total,
      far = Math.max(best?.far ?? 0, s.stage + 1);
    const { last: prev } = save;
    outcome ??= {
      best,
      closed: false,
      last: panel.last?.note,
      // After a reload the last run is this very one, so there is nothing to tell.
      prev:
        sameMap(prev, mapOf(s)) &&
        (prev.total !== now.total || prev.week !== now.week)
          ? prev
          : null,
    };
    if (record || far > best.far)
      save.best = { stars: 0, spent: 0, ...(record ? now : best), far };
    save.file(s);
    save.write(s);
    outcome.closed = !canSwitch();
    const again = [
      ["Aynı haritada baştan", reset],
      ["Yeni harita", () => open("endless", false, freshMap())],
    ];
    const why = s.lost && lossScene(s),
      keep = keepButton(mapOf(s)),
      body = endlessResult(s, outcome, keep);
    if (why) {
      body.prepend(trouble(why, why.helps, lossCause(s)));
      view.fit();
    }
    // Thirty weeks are won. The same network can go on, with every thing in it.
    const choice = !s.lost && !parted;
    modal(
      s.lost ? "Oyun bitti: " + name(s.lost) : "30 haftayı tamamladın!",
      body,
      choice
        ? [
            ["Ağı sürdür", goOn],
            [
              "Burada bitir",
              () => {
                parted = true;
                finishEndless();
              },
            ],
            ["Haritaya bak", review],
          ]
        : [
            // The one decision comes before a whole new game, when it can be tried.
            ...(canRetry()
              ? [["Haftayı dene · " + (s.stage + 1) + ". hafta", retryWeek]]
              : []),
            // After a loss the advice above belongs to this very map.
            ...(s.lost ? again : again.reverse()),
            ["Haritaya bak", review],
            ["Ana menü", home],
          ],
      s.lost ? "gap inspect ending loss" : "ending",
    );
    get("actions").firstChild.focus({ preventScroll: true });
    if (!why) return;
    if (!outcome.closed) get("actions").append(keep);
    blame(why, node(s.lost));
  }
  // The reason as a picture: its sign, what came of what was asked for, what helps.
  function trouble({ kind, gives, needs }, helps, words) {
    const line = element("div", null, "trouble");
    line.role = "img";
    line.ariaLabel = words;
    line.append(icon(kind));
    if (needs) line.append(crateRow(Math.floor(gives), Math.ceil(needs)));
    if (helps.length) line.append(element("b", "→", "leads"));
    for (const [shape, label] of helps) {
      const way = icon(shape);
      way.classList.add("help");
      way.append(element("small", label));
      line.append(way);
    }
    return line;
  }
  // The city, its lines and the sign at the place that held it back.
  function blame({ kind, nodes, lines }, city, others = []) {
    const places = [city, ...nodes.map(node)];
    mark([], [...places, ...others], null, places);
    view.trace(lines.map((e) => e.id));
    panel.stuck = fault = { kind, cell: placeOf(s, { kind, nodes, lines }) };
    showCulprit();
  }
  // Why it ended, on the board itself: the city that went short, its way lit up and
  // the sign at the place that held it back. Under it the same as a picture: what
  // could pass there, what was asked for, and what helps. Nothing is built or stored.
  function showLoss(gap = worst(s)) {
    beaten = true;
    const link = cause(s, gap),
      { kind, can, need, nodes: at = [] } = link ?? {},
      start = startFor(starts, gap),
      body = element("div", null, "scene"),
      blamed = at.map(node),
      lines = link?.lines.length
        ? link.lines
        : s.edges.filter((e) => e.to === gap.id),
      words = reason(s, gap, link),
      // Every other city with broken crates tells its own reason when it is tapped.
      others = s.nodes.filter(
        (n) => n.id !== gap.id && n.type === "C" && brokenAt(s, n.id),
      );
    if (link)
      body.append(
        trouble(
          {
            kind,
            gives: kind === "none" ? 0 : can,
            needs: kind === "none" ? period(gap) : kind === "late" ? 0 : need,
          },
          remedies(link),
          words,
        ),
      );
    const own = vow(s);
    if (own?.lost) body.append(vowLine(own));
    // The packages a new line needs to get there are no gap yet, a whole crate is one.
    const all = gaps(s).sort((a, b) => a.stage - b.stage),
      first = all.find((g) => g.need - g.got >= allowed(s) / crates) ?? all[0];
    body.append(
      course(s, first.stage),
      element(
        "small",
        "İlk eksik · " + name(first.id) + ", " + (first.stage + 1) + ". aşama",
        "began",
      ),
      overrun(s),
    );
    view.fit();
    modal(
      name(gap.id) + " paketsiz kaldı",
      body,
      [
        ...(start
          ? [
              [
                start.stage + 1 + ". aşamadan dene",
                () => again(start, shift() ? copy(start).trial : undefined),
              ],
            ]
          : []),
        ["Baştan dene", reset],
        ...(shift()
          ? [["Ağıma dön", leaveTrial]]
          : canSwitch()
            ? [["Bölümler", () => chooseLevel(finish)]]
            : []),
        ["Haritaya bak", review],
      ],
      "gap inspect ending loss",
    );
    mark([], [node(gap.id), ...blamed, ...others], null, [
      node(gap.id),
      ...blamed,
    ]);
    if (kind === "boat") panel.boats = lines;
    panel.feeds = {
      makers: others,
      branch: (o) =>
        follow(() => showLoss(gaps(s).find((other) => other.id === o.id))),
    };
    view.trace(lines.map((e) => e.id));
    panel.stuck = fault = link && { kind, cell: placeOf(s, link) };
    showCulprit();
  }
  const period = ({ id, stage }) => s.level.stages[stage].demand[id];
  // What can still be done about it, as pictures. Every exit may be taken.
  function remedies({ kind, nodes: [id], lines }) {
    const at = node(id),
      more = at && supplier(s, at);
    return {
      none: () => [["second", "Hat çiz"]],
      late: () => [["late", "Daha erken"]],
      exit: () => [
        at.part || at.store
          ? ["second", "Fabrikadan hat"]
          : ["door", "Ek kapı"],
      ],
      made: () => [
        ["depot", "Önceden depo"],
        ["second", "Başka fabrika"],
      ],
      line: () => [
        ...(s.level.wide && lines.some((e) => !e.wide)
          ? [["wide", "Genişlet"]]
          : []),
        ...(more ? [["second", "İkinci hat"]] : []),
      ],
      boat: () => [
        more ? ["second", "Bir hat daha"] : ["depot", "Karşıya depo"],
      ],
    }[kind]();
  }
  function finish() {
    browsing = false;
    told = true;
    if (seasons) return seasons.finish();
    if (endless) {
      finishEndless();
      return;
    }
    if (shift()) return passed(s) ? finishShift() : showLoss();
    if (s.trial) return finishPeriod();
    if (!passed(s)) return showLoss();
    const spent = paid(s),
      stars = starsFor(s.level, spent);
    const { best } = save,
      record =
        !best ||
        stars > best.stars ||
        (stars === best.stars && spent < best.spent);
    // Written once, so coming back to this window does not change the words.
    outcome ??= {
      text: verdict(best, { stars, spent }),
      record: !!best && record,
      less: record && best ? best.spent - spent : 0,
      first: !best,
      had: best ? best.stars : 0,
      // Only a network this page has really seen can be called another one.
      anew,
      last: panel.last?.note,
      move: s.level.timed && bestMove(starts, s),
    };
    // What this first win opens beside the next level, told once.
    const shut = Object.keys(doors).filter((id) => !save.unlocked(id));
    if (record) {
      save.best = { stars, spent };
      save.write(s);
    }
    outcome.closed = !canSwitch();
    outcome.swear = (id) =>
      follow(() => {
        s.vow = id;
        reset();
      });
    outcome.opens ??= shut.filter(
      (id) => save.unlocked(id) && id !== nextLevel(s.levelId)?.id,
    );
    outcome.gate = outcome.opens[0] &&
      canSwitch() && {
        id: outcome.opens[0],
        go: () => follow(() => chooseLevel(finish, outcome.opens[0])),
      };
    const finale = outcome.first && completesCampaign(s.levelId, save),
      next = finale ? undefined : nextLevel(s.levelId),
      region = mapsOf(parts[partOf(s.levelId)]),
      closes =
        outcome.first &&
        region.at(-1).id === s.levelId &&
        region.every((l) => save.bestOf(l.id));
    // How far the region has come, once. The whole campaign with its last missing level,
    // or when the last region closes while a skipped map is still open.
    outcome.tour =
      outcome.first &&
      (() =>
        finale || (closes && !next)
          ? campaignTour(stop, (n) =>
              follow(() => chooseLevel(finish, undefined, n)),
            )
          : tour(s.levelId, stop, (id) =>
              follow(() =>
                stop({ id }).done ? chooseLevel(finish, id) : enter(id),
              ),
            ));
    const actions = [
      ["Baştan dene", reset],
      ["Ağı izle", () => review(false, true)],
    ];
    // Behind the very last map a part that was skipped comes first.
    const missing =
      !next &&
      !finale &&
      levels.find((l) => !save.bestOf(l.id) && save.unlocked(l.id));
    if (missing && canSwitch())
      actions.unshift(["Eksik bölüm: " + missing.name, () => open(missing.id)]);
    else if (next && save.unlocked(next.id) && canSwitch())
      actions.unshift(["Sonraki: " + next.name, () => open(next.id)]);
    else if (!next && canSwitch() && save.unlocked("endless"))
      actions.unshift(["Sonsuz Ağ", () => open("endless")]);
    // Behind the last level the other maps are the second way on.
    // A region that closes shows its maps above, and each of them opens the list.
    if (canSwitch() && !(closes && next))
      actions.splice(next ? actions.length : 1, 0, [
        "Bölümler",
        () => chooseLevel(finish),
      ]);
    // The same night with another decision. Nothing of it is written down.
    if (s.level.shift) actions.splice(1, 0, [s.level.shift.title, startShift]);
    const night =
      nights.includes(s.levelId) &&
      starts.find(({ stage, level }) => stage && !level.stages[stage].light);
    if (night) actions.push(["Geceyi yeniden dene", () => again(night)]);
    modal(
      // The last stop of a region closes the region, the very last one the campaign.
      finale
        ? "Kampanya tamamlandı!"
        : closes
          ? ["İlk", "İkinci", "Üçüncü", "Dördüncü"][partOf(s.levelId)] +
            " bölge tamamlandı"
          : s.level.name + " tamamlandı",
      levelResult(s, stars, outcome),
      actions,
      "ending campaign",
    );
    dialog.querySelector("details").addEventListener("toggle", more);
    // The way on has the focus, not the details above it.
    get("actions").firstChild.focus({ preventScroll: true });
  }
  // The best result so far and the next star, only while there is one to gain.
  function standing() {
    const { stars, spent } = save.best;
    return (
      "En iyi sonucun " +
      "★".repeat(stars) +
      " · " +
      spent +
      " kredi" +
      (stars < 3
        ? "\u00a0\u00a0 " +
          "★".repeat(stars + 1) +
          " için en fazla " +
          starLimit(s.level, stars + 1) +
          " kredi."
        : "")
    );
  }
  // The optional goal the player chose to follow, until the level ends.
  const follows = () => tracking ?? (anew && save.best?.stars === 3);
  const followed = () =>
    follows() && !s.completed && !s.trial && !vow(s) ? mastery(s) : undefined;
  view.watch(() => followed()?.cells);
  const {
    canSwitch,
    keepButton,
    home,
    open,
    freshMap,
    chooseLevel,
    stop,
    enter,
    lines,
    cross,
    gear,
    maps,
    chooseMap,
  } = createMenu(s, save, {
    travel,
    modal,
    finish,
    resume,
    reset,
    proceed,
    follow,
    more,
    review,
    svg,
    update,
    startShift,
    isFirst: () => outcome?.first,
    onBack: (action) => {
      escape = action;
    },
  });
  // The name of a map that has just opened. It never takes a tap.
  const arrive = () =>
    announce(
      endless || seasons
        ? s.level.name
        : levelNumber(s.levelId) + ". " + s.level.name,
      endless
        ? "Aynı renkteki fabrikayla şehri bağla"
        : seasons
          ? "İlkbahar"
          : // Who waits and why. A new try on the same map comes at once.
            (s.level.why ?? s.level.place),
      s.level.why,
    );
  // What has just changed for the cities, on the stage in which it really does. The
  // other waves of a night that is played again have no words of their own.
  const beat = () =>
    s.trial || s.completed ? "" : (s.level.turn?.[s.stage + 1] ?? "");
  function announce(title, text, tale) {
    document.querySelector(".arrival")?.remove();
    const box = lines(title, text),
      from = performance.now(),
      gone = () => box.remove();
    box.className = "arrival" + (tale ? " tale" : "");
    get("menu").parentElement.append(box);
    // The tap that only came a moment too late does not take it away unread.
    document.addEventListener(
      "pointerdown",
      () => performance.now() - from > 1200 && gone(),
      { signal },
    );
    // Long enough to read it once. Later it stands in the plan of the stages.
    setTimeout(gone, 2000 + 45 * (title + text).length);
  }
  // Goes on with the open game. The first time after it was opened that starts the
  // flow, later it only comes back to the speed the player had.
  function proceed() {
    if (!untouched) return resume();
    untouched = false;
    if (!started(s)) arrive();
    // A new period asks for a decision, also from whoever comes back to it.
    const asks = s.level.timed && s.stage && !s.stageTicks;
    if (started(s) && s.edges.length && !s.choosing && !s.completed && !asks)
      send({ type: "SET_SPEED", speed: 1 });
    else guide();
  }
  function toggle(k) {
    settings[k] = !settings[k];
    save.write(s);
    resume();
  }
  function showPlan() {
    if (seasons && !s.way)
      return modal(
        "Mevsimler",
        "Her turda istenen paket:\nİlkbahar: Antalya 1.\nYaz: Kıyıyı seçersen Antalya 2, Manavgat 2. İç kesimi seçersen Antalya 1, Isparta 2.\nSonbahar: Üç şehir de açık.",
        [["Kapat", resume]],
      );
    const table = element("table");
    table.className = "plan";
    const row = (label, values) => {
      const tr = table.insertRow();
      const th = element("th");
      th.scope = "row";
      th.textContent = label;
      tr.append(th);
      values.forEach((value, i) => {
        const td = tr.insertCell();
        td.textContent = value || "—";
        if (i === s.stage) td.className = "now";
      });
      return tr;
    };
    const stages = s.level.stages;
    for (const type of ["P", "C"]) {
      row(
        type === "P" ? "Üretilen" : "İstenen",
        stages.map((_, i) => i + 1 + "."),
      ).className = "heading";
      for (const n of s.nodes.filter((n) => n.type === type)) {
        const tr = row(
          name(n.id),
          stages.map((a) => (type === "P" ? rateOf(a, n) : a.demand[n.id])),
        );
        if (n.unmet) {
          tr.className = "short";
          tr.cells[0].textContent += " !";
        }
      }
    }
    const body = element("div");
    // The story can be read again here: why this map, and what has changed last.
    for (const text of [s.level.why, beat()])
      if (text) body.append(element("p", text, "story"));
    body.append(
      "Her turda kaç paket. Yeşil sütun: " +
        "şu anki aşama" +
        ". Çizgi: şehir henüz açılmadı.",
      table,
    );
    // One aim beside the level at a time.
    const own = vow(s),
      challenge = save.best && !own && !s.trial && mastery(s);
    if (own) {
      const line = vowLine(own);
      line.lastChild.textContent =
        own.goal + (own.now ? "\n" + own.now + "." : "");
      body.append(line);
    }
    if (challenge) {
      const box = element("div"),
        btn = element("button");
      box.className = "mastery" + (challenge.met ? " met" : "");
      box.append(
        "Ek hedef (istersen) · " +
          challenge.goal +
          "\n" +
          (challenge.met ? "✓ Şu an uyuyor · " : "○ Henüz uymuyor · ") +
          challenge.now +
          ".",
        btn,
      );
      btn.textContent = follows() ? "Takibi bırak" : "Haritada takip et";
      btn.onclick = () => {
        tracking = !follows();
        dialog.close();
        mark();
        view.rebuild();
        resume();
      };
      body.append(box);
    }
    if (s.level.timed)
      return modal("Aşamalar", body, [["Kapat", resume]], "planning");
    body.append(
      "Bir hat her tur 2 paket taşır. Merkez her tur 2 paket gönderir, yükseltilince 4.",
    );
    const stage = s.stage + Number(!!s.notice),
      line = !!ui.pending();
    modal(
      "Aşama planı · " + (s.stage + 1) + "/" + s.level.stages.length,
      body,
      [
        ...(line ? [["Bu hatla dene", () => showTrial(stage, true)]] : []),
        [line ? "Hatsız dene" : "10 tur dene", () => showTrial(stage)],
        ["Kapat", resume],
      ],
      "planning",
    );
  }
  // Mark a city on the board without selecting it for building.
  function show(focus) {
    ui.mode = "build";
    guide(null, null, null, null, focus);
    const { x, y } = node(focus.id),
      [left, top] = view.project(x, y),
      board = document.querySelector("main").getBoundingClientRect();
    if (
      left < board.left + 30 ||
      left > board.right - 30 ||
      top < board.top + 40 ||
      top > board.bottom - 20
    )
      view.fit();
  }
  // The same ten ticks run on the network as it is and with one change: the
  // offered line is built, or the given line is deleted.
  function showTrial(stage, change) {
    const cut = change?.id ? change : null,
      line = change === true && ui.pending(),
      command = cut ? { type: "DELETE_EDGE", id: cut.id } : line;
    const now = trial(s, stage),
      then = command ? trialLine(s, command, stage) : now;
    if (!then || (change && !command)) {
      if (cut) resume();
      else showPlan();
      return;
    }
    const { cities, percent } = then;
    const before = (i) => now.cities[i].delivered;
    const changed = cities.some((c, i) => c.delivered !== before(i));
    const minimum = s.level.stages[stage].min;
    const body = element("div");
    const score = element("strong");
    score.className = percent >= minimum ? "enough" : "short";
    score.textContent =
      (changed
        ? (cut ? "Hat varken %" : "Hatsız %") +
          now.percent +
          (cut ? " → Silinirse %" : " → Hatla %") +
          percent
        : (cut ? "İlk 10 turda fark yok · %" : "%") +
          percent +
          (cut ? "" : " karşılandı")) +
      " · hedef\u00a0%" +
      minimum;
    if (command) {
      const { from, to } = cut ?? line;
      body.append(
        name(from) + " → " + name(to) + (cut ? " · silinmedi" : " · kurulmadı"),
      );
    }
    body.append(score);
    // The two cities this changes most come first, the others on request.
    const shift = (i) => Math.abs(cities[i].delivered - before(i)),
      top = cities
        .map((_, i) => i)
        .sort((a, b) => shift(b) - shift(a))
        .slice(0, command && changed ? 2 : cities.length),
      rest = element("details");
    rest.innerHTML = "<summary>Diğer şehirler</summary>";
    for (const [i, { id, delivered, need }] of cities.entries()) {
      const lacks = delivered < need;
      const row = element(lacks ? "button" : "div");
      row.className = "result" + (lacks ? " short" : "");
      if (lacks) {
        row.setAttribute("aria-label", name(id) + " · haritada göster");
        row.onclick = () => {
          dialog.close();
          ui.cancel();
          resume();
          show({ id, stage, delivered, need });
        };
      }
      const meter = element("span");
      meter.style.setProperty("--filled", (100 * delivered) / need + "%");
      row.append(
        name(id),
        meter,
        (before(i) === delivered ? "" : before(i) + " → ") +
          delivered +
          " / " +
          need,
      );
      (top.includes(i) ? body : rest).append(row);
    }
    if (rest.childElementCount > 1) body.append(rest);
    const { text } = swing(s, now, then);
    if (text)
      body.append(
        (cut ? "Bu hattı silersen " : "Bu hattı kurarsan ") + text + " ",
      );
    else if (line) body.append("Bu hat 10 turda sonucu değiştirmiyor. ");
    const later = line ? nextLines(s, line) : [];
    if (later.length)
      body.append("\nSonraki hatlar yaklaşık: " + lineList(later) + ".\n");
    body.append(
      "Bu, sonraki 10 turun tahmini. " +
        (cut
          ? "Depo boşalınca sonuç değişebilir. Boşalan yol burada hesaba katılmadı."
          : !command && cities.some((c) => c.delivered < c.need)
            ? "Şehre dokun, haritada gör."
            : line
              ? "Kredi harcanmaz."
              : "Depo boşalınca sonuç değişebilir."),
    );
    const other = cut && reroute(s, cut);
    const actions = [
      ...(other
        ? [["Diğer yolu gör", () => showOther(cut, other, stage)]]
        : []),
      cut
        ? ["Soruya dön", () => remove(cut)]
        : [ui.pending() ? "Hatta dön" : "Haritaya dön", resume],
    ];
    if (stage + 1 < s.level.stages.length)
      actions.push(["Sonraki aşama", () => showTrial(stage + 1, change)]);
    actions.push(cut ? ["Vazgeç", resume] : ["Plana dön", showPlan]);
    modal(
      (cut ? "Silme denemesi · " : "Deneme · ") + (stage + 1) + ". aşama",
      body,
      actions,
      "trial",
    );
  }
  // The line that would replace this one, drawn on the board over the pale old
  // one. Nothing is sold or built here.
  function showOther(cut, other, stage, asked = "dön") {
    const { line, sale, cost, refund } = other,
      both = [sale, line],
      // Only level 7 allows it in one step. Everything else sells first.
      swap = {
        type: "REROUTE_EDGE",
        id: cut.id,
        from: line.from,
        path: line.path,
      },
      direct = validateCommand(s, swap).ok,
      body = element("div"),
      box = element("div"),
      row = offerRow(box);
    box.className = "offer";
    if (direct) row("Eski hat", name(cut.from) + " → " + name(cut.to));
    row("İade", (refund ? "+" : "") + refund);
    if (!direct || refund) row("Yeni hat", "−" + cost);
    row("Kredin", s.credits + " → " + (s.credits + refund - cost));
    const prices = pricesAfter(s, both);
    for (const l of prices)
      row(name(l.id) + " hattı", l.was + " → " + l.cost + " kredi");
    const change = (i) => {
      const [before, after] = [trial(s, i), trialLine(s, both, i)];
      return {
        ...swing(s, before, after),
        percent: [before.percent, after.percent],
        // The one city that pays most, for its name on the board.
        worst: after.cities
          .map((c, j) => [c.id, c.delivered - before.cities[j].delivered])
          .sort((a, b) => a[1] - b[1])[0],
        loses: after.cities.some(
          (c, j) => c.delivered < before.cities[j].delivered,
        ),
      };
    };
    let at = stage,
      { text, loses, total, percent, worst } = change(at);
    // The value of another source often shows only once the cities have grown.
    if (!text && at + 1 < s.level.stages.length) {
      const next = change(at + 1);
      if (next.text) {
        at++;
        ({ text, loses, total, percent, worst } = next);
      }
    }
    // Room on the short panel of level 7 is taken by the change itself.
    if (!direct) row("10 turda teslimat", "%" + percent.join(" → %"));
    box.classList.toggle("loss", total < 0);
    box.classList.toggle("flat", !total);
    const actions = [
      [
        asked === "dön" ? "Geri dön" : "Silme kararına " + asked,
        () => remove(cut, other),
      ],
      ["Vazgeç", resume],
    ];
    // Nothing better was found, so the way on is not the highlighted answer.
    if (asked === "geç" && total <= 0) actions.reverse();
    // Never the highlighted answer when a city pays for it.
    if (direct)
      actions.splice(loses ? 1 : 0, 0, [
        "Değiştir · " +
          (cost < refund ? "+" + (refund - cost) : cost - refund) +
          " kredi",
        () => {
          ui.mode = "build";
          send(swap);
          offerLater(
            swap,
            prices.find((l) => l.cost < l.was),
          );
        },
      ]);
    body.append(
      box,
      (at > stage ? "Şimdi teslimat değişmez. " : "") +
        (text || "Teslimat değişmez.") +
        " " +
        (at + 1) +
        ".\u00a0aşamanın ilk 10 turu için tahmin.",
    );
    modal(
      name(line.from) + " → " + name(line.to),
      body,
      actions,
      "inspect pinned" + (direct ? " detour swap" : ""),
    );
    onBoard(cut, { ...line, ok: true, fade: cut.id });
    if (s.levelId === "tight-network" && worst[1] < 0) {
      panel.keep.push(node(worst[0]));
      panel.effects = new Map([worst]);
      update();
      pin();
    }
  }
  function help() {
    modal("Nasıl oynanır?", helpContent(s.level), [
      ["Anladım", resume],
      [settings.guide ? "Rehberi kapat" : "Rehberi aç", () => toggle("guide")],
    ]);
  }
  function welcome({ look, go, home: menu, anew: was, shift: long }) {
    anew = !!was;
    if (long) return startShift();
    if (look) return review(true);
    if (save.status === "broken") {
      modal(
        "Kaydın açılamadı",
        "Yedek de açılamadı. Yeni kayıt oluşturursan eski ilerleme silinecek.",
        [
          ["Kaydetmeden oyna", proceed],
          [
            "Yeni kayıt oluştur",
            () => {
              save.discardBroken();
              reset();
            },
          ],
        ],
      );
      return;
    }
    if (!go && ["future", "unavailable"].includes(save.status)) {
      modal(
        "Kayıt kapalı",
        save.status === "future"
          ? "Kayıt daha yeni bir sürüme ait. Üzerine yazılmayacak."
          : "Bu tarayıcıda ilerlemen saklanamıyor.",
        [["Kaydetmeden oyna", proceed]],
      );
      return;
    }
    if (menu || !(go || seasons)) return home();
    if (s.completed) return finish();
    if (seasons && s.notice) return seasons.pause();
    if (!go && started(s)) return handlers.menu();
    proceed();
  }
  function confirmReset() {
    if (seasons) return seasons.sure();
    modal("Baştan başla?", "Kurduğun hatlar silinir. En iyi sonucun kalır.", [
      ["Vazgeç", resume],
      ["Baştan başla", reset],
    ]);
  }
  dialog.addEventListener(
    "cancel",
    (e) => {
      if (escape || s.completed || s.choosing) e.preventDefault();
      if (escape) follow(escape);
      else if (!s.completed && !s.choosing) resume();
    },
    { signal },
  );

  const {
    table,
    lineList,
    nextStep,
    showPair,
    shares10,
    showWays,
    sheet,
    offerLater,
    inspectLine,
    rehearse,
    openStep,
    future,
    inspect,
  } = createInspection(s, view, ui, panel, {
    send,
    name,
    node,
    intro,
    endless,
    dialog,
    mark,
    guide,
    edgesAt,
    sign,
    update,
    patienceOf,
    modal,
    follow,
    more,
    resume,
    onBoard,
    takeBack,
    remove,
    pin,
    movable,
    hubFor,
    showTrial,
    showOther,
    message,
  });
  ui.inspect = inspect;
  const leave = () => cross(false);
  const handlers = {
    help,
    leave: leaveTrial,
    skip: () => toggle("guide"),
    play: () => send({ type: "SET_SPEED", speed: s.speed ? 0 : rate }),
    speed: () => {
      rate = rate === 1 ? 2 : 1;
      send({ type: "SET_SPEED", speed: rate });
    },
    // A city about to be lost out of sight comes first, then the whole map.
    fit: () => {
      // The second tap goes back to where the player was looking before.
      if (!lost) {
        if (!before) return view.fit(true);
        view.back(before);
        before = null;
        return;
      }
      before = view.place();
      view.show([lost.x, lost.y]);
      view.play(lost.id);
    },
    undo: () => send({ type: "UNDO" }),
    menu: () => {
      const body = element("div"),
        { menu } = handlers;
      if (shift())
        modal(
          s.level.title,
          "Vardiya yarım kalırsa kaydedilmez. Ana ağın ve yıldızların duruyor.",
          [
            ["Devam et", resume],
            ["Baştan başla", startShift],
            ["Vardiyadan çık", leaveTrial],
          ],
          "menu",
        );
      else if (s.trial)
        modal(
          "Deneme",
          "Deneme kaydedilmez. Gerçek sonucun ve rekorun duruyor.",
          [
            ["Devam et", resume],
            ["Sonuca dön", leaveTrial],
          ],
          "menu",
        );
      else {
        if (!canSwitch()) body.append("Kayıt kapalı");
        else if (endless && s.tick) body.append(keepButton(mapOf(s)));
        modal(
          s.level.name,
          body,
          [
            ["Devam et", proceed],
            ...(seasons
              ? seasons.ways()
              : !endless
                ? [
                    ["Bölümler", () => chooseLevel(menu)],
                    ...(s.level.shift && (save.best || save.tester)
                      ? [[s.level.shift.title, startShift]]
                      : []),
                  ]
                : canSwitch() && maps().length
                  ? [["Haritalar", () => chooseMap(menu)]]
                  : []),
            ["Ana menü", seasons ? leave : home],
            ["Yeniden başlat", confirmReset],
          ],
          "menu",
        );
      }
      gear(menu);
    },
  };
  get("confirm").addEventListener(
    "click",
    () => {
      // What comes after a gift stands under the same finger.
      if (ui.calm()) return;
      const {
        confirm,
        upgrade,
        look: city,
        draw: from,
        destination,
        waits: waiting,
        start: first,
        back: stepBack,
      } = suggestion;
      if (suggestion.result) return browsing ? chooseLevel(home) : finish();
      if (stepBack && performance.now() - panel.onward.at < 700) return;
      // First the place, then the same button opens what can be done there.
      if (city && city === away?.id) {
        view.show([away.x, away.y]);
        view.play(city);
        return;
      }
      if (suggestion.gift) {
        takeGift(suggestion.gift);
        return;
      }
      if (suggestion.wide) {
        inspectLine(s.edges.find((e) => e.id === suggestion.wide));
        return;
      }
      if (suggestion.ways) {
        showWays(node(suggestion.ways));
        return;
      }
      if (suggestion.pair) {
        showPair(suggestion.pair);
        return;
      }
      if (confirm) {
        ui.mode = "build";
        ui.bridging = ui.forking = false;
      }
      const measured = !!confirm && !!weighing?.line?.entry,
        // The first hub leads on to its way in and out, measured by the player or not.
        ends = measured
          ? weighing
          : confirm?.type === "PLACE_HUB" &&
              !endless &&
              !s.edges.length &&
              !s.nodes.some((n) => n.built) &&
              !pair
            ? nearEnds(s, [confirm.x, confirm.y], {}, weighing?.city)
            : null,
        factory = ends?.factory,
        targetCity = factory && ends.city,
        entry =
          factory &&
          (measured
            ? weighing.line
            : hubLine(s, [confirm.x, confirm.y], targetCity, factory)
          ).entry.path,
        rest = confirm && pair;
      ui.cancel();
      if (confirm) {
        // A line that was measured from the old place is no longer offered.
        if (confirm.type === "MOVE_HUB") panel.onward = null;
        send(confirm);
        const hub = s.nodes.at(-1);
        // Only the hub was paid for. Its first line waits for the player.
        if (factory && hub.x === confirm.x && hub.y === confirm.y) {
          panel.onward = {
            from: factory,
            to: hub.id,
            path: entry,
            next: s.nextId,
            city: targetCity,
          };
          guide();
        }
        // The other draft asks for its own answer, never with the same tap.
        if (rest && hub.x === confirm.x && hub.y === confirm.y) {
          waits = { ...rest, hub: hub.id, was: rest.line?.cost };
          guide();
        }
      } else if (stepBack) {
        // The hub stands without a line again, where all its answers are.
        const hub = stepBack.to;
        panel.onward = null;
        if (validateCommand(s, { type: "UNDO" }).ok) {
          send({ type: "UNDO" });
          inspect(node(hub));
        } else inspectLine(stepBack);
      } else if (first) {
        ui.mode = "hub";
        guide();
      } else if (waiting) {
        // An ordinary place for the last right, with the ends it was measured to.
        const { cell, weighing: ends } = waits,
          [x, y] = cell;
        waits = null;
        ui.mode = "hub";
        if (validateCommand(s, { type: "PLACE_HUB", x, y }).ok) {
          weighing = ends;
          showHub(cell);
        } else guide();
      } else if (from) {
        // The way in that was picked with the place comes first.
        const way = panel.onward?.city && panel.onward.path;
        if (!panel.onward?.city) panel.onward = null;
        ui.startLine(from, destination, way);
      } else if (upgrade || city)
        inspect(s.nodes.find((n) => n.id === (upgrade || city)));
    },
    { signal },
  );
  const drop = () => {
    if (looking) {
      looking = false;
      ui.cancel();
      chooseGift();
      return;
    }
    const hub = panel.asked;
    if (suggestion.waits) waits = null;
    // A line of the plan that is put off makes room for the draft that waits.
    else if (waits && selection.command?.type === "BUILD_EDGE")
      panel.onward = null;
    if (ui.mode !== "remove") ui.mode = "build";
    ui.bridging = ui.forking = false;
    ui.cancel();
    if (hub) inspect(hub);
  };
  get("cancel").addEventListener("click", drop, { signal });
  document.addEventListener(
    "keydown",
    (e) => e.key === "Escape" && !dialog.open && drop(),
    { signal },
  );
  get("other").addEventListener(
    "click",
    () => {
      if (feedback && stands(selection.command)) {
        const { x, y } = selection.command;
        showHub([x, y]);
      } else if (suggestion.retry) showTry(suggestion.retry);
      else if (suggestion.gift) {
        weighGift({ gift: otherGift() });
        showGift();
      } else if (suggestion.start) {
        both = true;
        ui.mode = "hub";
        guide();
      } else if (whole() && !feedback) keepPlan();
      else if (suggestion.versus) weighDirect();
      else if (suggestion.ask) askEnd();
      else ui.swap();
    },
    { signal },
  );
  handlers.remove = () => {
    ui.bridging = ui.forking = false;
    const none = !s.edges.length;
    ui.mode = none || ui.mode === "remove" ? "build" : "remove";
    guide();
    if (none) message("Haritada henüz hat yok.", "Silinecek hat yok");
  };
  handlers.build = () => {
    ui.bridging = ui.forking = false;
    // Where there is more than a line, first ask what to build.
    const more = toBuild().length > 1;
    const again = ui.mode === "build" && !more;
    ui.mode = more && ui.mode !== "pick" ? "pick" : "build";
    guide();
    // It is on from the start, so the button says what to do with it.
    if (again)
      message(
        "Önce fabrikaya ya da merkeze, sonra gideceği yere dokun.",
        "Hat çiz",
      );
  };
  get("swap").addEventListener("click", swapCities, { signal });
  // It works on the offer that is shown, so nothing is dropped first.
  get("via").addEventListener(
    "click",
    () => {
      if (canFree()) return playFree();
      if (looking) return turnOrder();
      if (pair) {
        pair.ahead = !pair.ahead;
        const { x, y } = selection.command;
        return showHub([x, y]);
      }
      if (!get("via").ariaPressed && !ahead && canPair()) return pairUp();
      if (!weighing) return ui.togglePass();
      if (ahead) weighing.goal = ahead.id;
      const { x, y } = selection.command;
      showHub([x, y]);
    },
    { signal },
  );
  for (const [id, f] of Object.entries(handlers))
    get(id).addEventListener(
      "click",
      () => {
        ui.cancel();
        f();
      },
      { signal },
    );
  if (!s.completed && (s.choosing || !started(s))) markWeek();
  seasons =
    s.level.hold &&
    createSeasons({
      s,
      view,
      modal,
      swap: (state) => {
        clear();
        swap(state);
      },
      save,
      name,
      resume,
      guide,
      mark,
      update,
      follow,
      leave,
      pin: () => pin(),
      grew: (stage) => ui.grew(stage),
      next(way) {
        ui.cancel();
        if (way) {
          s.way = way;
          s.level = region(way);
          s.credits += fund;
          s.earned += fund;
        }
        Object.assign(s, {
          notice: 0,
          stage: s.stage + 1,
          undo: null,
          speed: 0,
          edited: false,
        });
        beginSeason(s);
        view.rebuild();
        update();
      },
    });
  if (seasons) ui.pause = seasons.pause;
  guide();
  return ui;
}
