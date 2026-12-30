import { journey, silhouette, tour } from "./journey.js";
import { clues, codeOf, known, outline, race } from "./maps.js";
import { mapOf, sameMap } from "./save.js";
import { randomSeed } from "./endless.js";
import {
  levelResult,
  endlessResult,
  figures,
  comparison,
  trialResult,
} from "./results.js";
import {
  aboutContent,
  helpContent,
  releaseContent,
  versionLabel,
  shape,
} from "./about.js";
import {
  applyCommand,
  bridgeCells,
  bridgesLeft,
  createState,
  diagnosis,
  fair,
  hubsLeft,
  kindOf,
  network,
  offers,
  opensAt,
  opensNext,
  output,
  passed,
  share as met,
  rateOf,
  recovered,
  route,
  shortageOf,
  starLimit,
  starsFor,
  started,
  trial,
  trialLine,
  trialUpgrade,
  trialPay,
  trialWiden,
  validateCommand,
  weekIncome,
} from "./game.js";
import { rules } from "./config.js";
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
const get = (id) => document.getElementById(id);
import { purposes } from "./region.js";
import {
  budget,
  changeFeed,
  cutPlans,
  buildName,
  countable,
  explain,
  feedFrom,
  firstTry,
  feedPlan,
  feedRoutes,
  feeder,
  fedBy,
  whenGrown,
  forecast,
  chain,
  giftBoth,
  giftOpens,
  giftPlan,
  needs,
  nextFeeds,
  nextLine,
  served,
  growsTo,
  guidance,
  makesNext,
  narrowNext,
  mostUrgent,
  moves,
  planText,
  playPlan,
  shortLater,
  shortNow,
  strained,
  verdict,
  mastery,
  detour,
  waiting,
  flowRatio,
  directOrHub,
  hubBill,
  hubLine,
  nearEnds,
  withHub,
  draftSum,
  reach,
  tried,
  tries,
  twoPlans,
  twoWays,
  redraw,
  canRedraw,
  directLines,
  lastExit,
  blockade,
  rescue,
  openPair,
  pairPlan,
  pairViaHub,
  strain,
  narrowCity,
  doubleCity,
  sourcesFor,
  afterHub,
  kindNames,
  arrived,
  lineText,
  linePlan,
  nextLines,
  nodeName,
  noLine,
  pricesAfter,
  refusal,
  reroute,
  spare,
  supplied,
  supplier,
  upcoming,
  upstream,
  swing,
  cutOff,
} from "./guide.js";
import { levels, levelNumber, nextLevel, partOf } from "./levels.js";
import {
  ahead as nextPeriod,
  shortfall,
  standing as periodText,
  timedCard,
} from "./timed.js";
import { fund, region } from "./region.js";
import { begin as beginSeason } from "./game.js";
import { createSeasons, peek } from "./seasons.js";
const set = (id, text) => {
  if (get(id).textContent !== text) get(id).textContent = text;
};
export function createUI(s, view, send, signal, save, swap, travel) {
  const settings = save.settings;
  const name = (id) => nodeName(s, id);
  const node = (id) => s.nodes.find((n) => n.id === id);
  let seasons = null;
  const intro = s.levelId === "intro",
    endless = !!s.level.endless;
  document.querySelector("canvas").ariaLabel = s.level.name + " oyun alanı";
  const dialog = document.querySelector("dialog");
  if (!intro && !endless) {
    const plan = document.createElement("button");
    plan.id = "plan";
    plan.onclick = () => {
      ui.hold();
      // With a line on the board the question is what it would bring.
      if (ui.pending()) showTrial(s.stage + Number(!!s.notice), true);
      else showPlan();
    };
    get("stage").before(plan);
    plan.append(get("stage"));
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
  const tied = (n) => ranks.has(n.id) || (effects.size > 0 && keep.includes(n));
  // Endless maps are large, so every place around a building is compared on the
  // screen: above or below it, and as far to the side as the arrow can follow.
  // The place a name already has is a little cheaper, so it stays while zooming.
  function freest(n, x, half, h, rows, taken, width, sideRow) {
    const last = places.get(n.id),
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
      // Numbered names have a ring around them.
      const ring = ranks.size ? 6 : -2;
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
      if (keep.includes(n) && !tied(n))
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
    const el = document.createElement("span");
    el.className = "label";
    el.id = "label-" + n.id;
    el.style.setProperty(
      "--color",
      endless && n.type !== "H"
        ? ["#ffc321", "#b48cff"][n.kind]
        : { P: "#ffc321", H: "#00cfba", C: "#91d922" }[n.type],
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
    trouble = null,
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
    inspect,
    glance,
    canPlace: (cell) => canPlace(cell),
    ghost: () =>
      isHub(selection.command) && !feedback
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
    placing: () => isHub(selection.command) || !!seen,
    signAt,
    calm: () => get("confirm").disabled,
    explainPlace,
    sign,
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
      last = null;
      if (!m || intro) return;
      const target = s.nodes.find((n) => n.id === m.id),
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
          name(m.id) + (m.type === "UPGRADE_HUB" ? " yükseltmesi" : " hattı"),
        turns =
          (target.type === "C" ? "" : "ağda ") +
          m.turns +
          " turda " +
          sum("got") +
          " paket",
        than = more ? "eski plana göre " + sign(more) : "eski planla aynı";
      last = {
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
      last.note +=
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
    // Before the first line a tap beside the factories only shows where to begin.
    // In the first level that is also so for a city, whose card says nothing yet.
    stray(n, edge) {
      if (
        ui.mode !== "build" ||
        endless ||
        s.level.hubs ||
        s.edges.length ||
        edge ||
        (n && !(intro && n.type === "C"))
      )
        return false;
      for (const p of s.nodes)
        if (p.type === "P" && p.active) view.play(p.id, "factory");
      if (n)
        message(
          "Paketi fabrika gönderir. Şimdi fabrikaya dokun.",
          name(n.id) + " seçildi",
        );
      return true;
    },
    // The building a warning is about. A tap on it opens the reasons at once.
    troubled: (n) => !!n && shortNow(s)?.cause === n,
  };
  // Short notes about something that really happened, at a cell or, without
  // one, under the credit counter. They only show, the game never reads them.
  const floats = [];
  function float(text, cell, tone = "") {
    // Without a text, only clear what an earlier game left behind.
    while (floats.length > (text ? 2 : 0)) unfloat(floats[0]);
    if (!text) return;
    const el = document.createElement("span"),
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
  let anchor,
    // The hub whose panel led to the line being drawn, so giving the line up
    // leads back to the same choice.
    asked = null,
    // Cities the open hub panel counts a line for, with the price of each.
    marks = new Map(),
    // Buildings an open panel must leave in sight, and whether that panel has
    // drawn something on the board.
    keep = [],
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
    // The hub that is looking for another cell.
    moving = null,
    // The player follows the optional goal of a finished level on the board.
    tracking = false,
    // The place of each city in a plan for two lines.
    ranks = new Map(),
    // The city for which the player began a way of several steps, so the rest of
    // it is offered next. It is worked out again after every change. In level 6
    // the source that was chosen stays, or the player is asked again.
    saving = null,
    chosen = null,
    // What an open panel would change for each city, shown on the names.
    effects = new Map(),
    // Cities that the shown move leaves short in the next stage, and the note
    // beside the building where the cubes get stuck.
    soon = new Set(),
    // Cubes in ten turns next to what is asked for, while a network is measured.
    takes = new Map(),
    because = null,
    // The two ways of a standing line that an open panel is about, and what a tap
    // on each of them does.
    routes = null,
    feeds = null,
    // A city whose new line has just begun to bring something, see count().
    counting = null,
    ways = {},
    // The other way the player looked at before deleting a line.
    onward = null,
    // The other city the free exit of a weighed hub could go to.
    ahead = null,
    // The one that is shown now, with its dashed way.
    aimed = null,
    // The city a new hub was asked for, while its place and factory are chosen.
    aiming = null,
    // How far the board has moved up to keep them in sight, and should.
    lift = 0,
    lifted = 0;
  // The city whose card shows the lines behind it.
  let follows = null;
  function mark(lines = [], nodes = [], preview = null, pair = []) {
    if (!lines.length && !nodes.length && !keep.length && !preview && !drawn)
      return;
    matched = pair;
    marks = new Map();
    effects = new Map();
    soon = new Set();
    takes = new Map();
    if (because) {
      because.el.remove();
      signs = signs.filter((o) => o !== because);
      because = null;
    }
    signs = signs.filter((o) => !o.gain || o.el.remove());
    routes = null;
    ranks = new Map(
      lines.filter((l) => l.rank).map(({ id, rank }) => [id, rank]),
    );
    keep = s.nodes.filter(
      (n) => nodes.includes(n) || lines.some((l) => l.id === n.id),
    );
    if (ranks.size)
      keep.sort((a, b) => Number(ranks.has(b.id)) - Number(ranks.has(a.id)));
    // Another card is about something else than the city that was followed.
    if (preview && !follows) view.trace();
    if (drawn || preview) view.rebuild(preview);
    drawn = !!preview;
    shown = preview?.path.slice(1, -1) ?? [];
    if (preview?.later) shown.push(...preview.later.slice(1, -1));
    feeds = null;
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
      if (follows && !dialog.querySelector(".headline.lack")) view.trace();
      follows = null;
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
  let lost = null,
    // The first city to help when it is out of sight, critical or not.
    away = null;
  function findLost(width, top, bottom) {
    const list =
        endless &&
        !dialog.open &&
        !s.choosing &&
        !selection.source &&
        !selection.command
          ? waiting(s)
          : [],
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
      ? "! " + name(lost.id) + " ≈" + patienceOf(low) + " sn"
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
      finger = document.createElement("i");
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
  function position() {
    if (dialog.open && (anchor || keep.length)) pin(anchor);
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
        keep.length && dialog.open && !beside()
          ? dialog.getBoundingClientRect().top
          : bottom;
    // The order of two cities is asked for over the board.
    if (looking && !get("via").hidden) {
      const r = get("via").getBoundingClientRect();
      for (const y of [r.top + 12, r.bottom - 12])
        taken.push([r.left + r.width / 2, y - top, r.width / 2]);
    }
    // Names make room for the signs of an offered bridge.
    for (const { el, cell, hub } of signs) {
      const half = el.offsetWidth / 2,
        h = el.offsetHeight,
        [middle, roof] = view.project(...cell, hub ? 0.4 : 1),
        x = hub ? clamp(middle, half + 5, width - half - 5) : middle;
      let y = roof - (hub ? 5 : 0);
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
    // Numbered cities have fewer positions than their sources near a corner.
    if (!get("swap").hidden) {
      const r = get("swap").getBoundingClientRect(),
        half = r.width / 2;
      taken.push([r.left + half, r.top + 8, half]);
    }
    // With two drafts the cities they feed choose their place before the factories.
    const early = (n) => (n.type === "C" ? 2 : 1) * Number(planned(n.id)),
      order = pair ? [...s.nodes].sort((a, b) => early(b) - early(a)) : s.nodes;
    for (const n of ranks.size ? keep : order) {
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
          keep.includes(n) || (marks.size > 0 && n.active && base < panelTop),
        limit = abovePanel
          ? Math.min(bottom, panelTop)
          : // A name that is part of the plan never slips under the bar.
            (selection.later?.id === n.id || planned(n.id)) &&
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
            s.levelId === "master") &&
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
      // The name of a later city gives way to the names and buildings of today.
      const gives =
        spot?.cost >= 4 &&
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
    for (const { el, cell } of floats)
      if (cell) {
        // Beside the building, which moves at the same time.
        const delivery = ["delivery", "grown"].some((c) =>
          el.classList.contains(c),
        );
        if (el.classList.contains("measured")) {
          besideBuilding(el, cell, taken, width);
          continue;
        }
        const [x, y] = view.project(...cell, 1.2);
        const offset = delivery
          ? (el.offsetWidth / 2 + view.scale() * 0.9) * (x > width / 2 ? -1 : 1)
          : 0;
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
      { x: hx, y: hy } = selection.command,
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
      lines = [weighing?.line, pair?.line].flatMap((l) =>
        [l?.entry?.path, l?.exit?.path, l?.other].flatMap((p) => p ?? []),
      ),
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
    if (!source) asked = null;
    // Choosing something else answers the offer after a changed line.
    if (onward?.turn && (source || command || focus)) onward = null;
    if (moving && (ui.mode !== "hub" || !movable(moving))) {
      if (ui.mode === "hub") ui.mode = "build";
      moving = null;
      view.away(null);
    }
    if (!isHub(command)) {
      if (weighing?.factory && !weighing.asks) dropped = weighing;
      weighing = null;
      // The hubs that were only shown go with their hint.
      if (isHub(selection.command) || (pair && !pairing)) view.rebuild();
      if (!pairing) pair = kept = null;
      if (ui.mode !== "hub") aiming = ui.store = null;
    }
    if (!choice && tip === "shown") tip = "done";
    else if (choice && settings.guide && tip === "new") tip = "shown";
    selection = { source, target, result, command, focus, choice, after };
    selection.later = later;
    selection.weigh = weighing;
    if (ui.mode !== "hub" || command) both = false;
    selection.both = both;
    selection.nth = pair && 3 - pair.nth;
    selection.moving = moving;
    selection.aim = aiming;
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
  }
  // The lines through a cell, the lower one first.
  const edgesAt = (cell) =>
    s.edges.filter((e) =>
      e.path.slice(1, -1).some((q) => String(q) === String(cell)),
    );
  // A sign of a place for a hub leads back to it, and stays off the shown one.
  function sign(text, cell, hub) {
    const el = document.createElement("span");
    el.className = "sign" + (hub ? " place" : "");
    el.textContent = text;
    get("markers").append(el);
    signs.push({ el, cell, hub });
    return signs.at(-1);
  }
  function signAt({ clientX: x, clientY: y }) {
    const found = signs.find(({ el, hub }) => {
      const r = el.getBoundingClientRect();
      return hub && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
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
  // What the offered second line into a city changes for every city, on copies.
  // Counted once for an offer. Nothing without a real difference.
  function shares() {
    const { target, result, command } = selection;
    if (
      endless ||
      dialog.open ||
      target?.type !== "C" ||
      !result?.ok ||
      !s.edges.some((e) => e.to === target.id)
    )
      return new Map();
    const key = [s.tick, s.nextId, s.stage, command.from, command.path].join();
    if (share.key !== key) {
      const stage = s.stage + Number(!!s.notice),
        now = trial(s, stage),
        then = trialLine(s, command, stage);
      share = {
        key,
        cities: new Map(
          then.cities
            .map((c, i) => [c.id, c.delivered - now.cities[i].delivered])
            .filter(([, change]) => change),
        ),
      };
    }
    return share.cities;
  }
  let share = {},
    left = {};
  // The cities that the offered line of level 3 leaves short in the next stage.
  function leaves() {
    const { target, result, command } = selection;
    if (soon.size || s.levelId !== "double-demand" || dialog.open) return soon;
    if (target?.type !== "C" || !result?.ok) return soon;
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
  let guarded = null,
    guard = {};
  function guardText() {
    const e = s.edges.find((e) => e.id === guarded),
      { target, result, command } = selection;
    if (!e) guarded = null;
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
      trouble = null;
      praise = 0;
    } else if (s.edited) praise = 0;
    else if (diagnosis(s)) {
      const { cause } = diagnosis(s);
      trouble = cause.type === "C" ? cause : s.nodes.find((n) => n.unmet > 0);
      praise = 0;
    } else if (
      !endless &&
      trouble &&
      s.speed &&
      // The first cube of the new line is told before it, not under it.
      !floats.some((f) => f.cell?.join() === [trouble.x, trouble.y].join()) &&
      recovered(s)
    ) {
      const { id, x, y } = trouble;
      float("✓ Talep karşılandı", [x, y], "good delivery");
      view.play(id, "relief");
      // The boat at the jetty answers once when İstanbul gets its cubes again.
      if (s.levelId === "rewire" && id === "c4") view.play("boat");
      trouble = null;
      praise = s.tick + 15;
    }
    if (endless) relief();
    if (s.tick < praise && !recovered(s)) praise = 0;
    return !!s.speed && s.tick < praise;
  }
  function update() {
    // Said once, and never on top of another message.
    if (last && !last.told && !floats.length && !dialog.open && !s.notice) {
      const { x, y, type } = s.nodes.find((n) => n.id === last.id);
      last.told = true;
      float(last.text, [x, y], "measured" + (last.more > 0 ? " good" : ""));
      if (last.more > 0 && type === "C") view.play(last.id, "city");
    }
    document.body.classList.toggle("reduced", settings.reduced);
    const needsRatio = updateProgress();
    const queue = waiting(s);
    updateAdvice(queue);
    const changes = effects.size ? effects : shares();
    const soon = leaves();
    const teaching =
      settings.guide && !s.stage && !s.total && ui.mode === "build";

    // Short, so the hint keeps its two lines on a phone.
    if (
      changes.size &&
      !effects.size &&
      !feedback &&
      !selection.after &&
      !suggestion.blockedCity
    )
      suggestion.text =
        s.credits - selection.result.cost + " kredin kalır. ▲▼ 10 turluk fark.";
    const goal = updatePurpose(teaching, needsRatio);
    const ghost = updateActions(teaching);
    updateLabels(queue, changes, soon, goal, ghost);
  }
  function updateProgress() {
    const a = s.level.stages[s.stage];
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
    set("progress", s.stageDelivered + " / " + a.target);
    set("credits", String(s.credits));
    get("fill").style.width =
      Math.min(100, (100 * s.stageDelivered) / a.target) + "%";
    if (needsRatio) {
      const percent = Math.floor(100 * s.ratio);
      set("goal", "Talebi karşıla");
      set("progress", "Şu an %" + percent + " · hedef %" + a.min);
      get("fill").style.width = Math.min(100, (percent * 100) / a.min) + "%";
    }
    if (endless) {
      // Told once, when it happens. A loaded game that is past it only has the mark.
      const beats =
        !s.completed && !s.trial && !!save.best && s.total > save.best.total;
      if (beats && beating === false && !s.choosing) topped = s.tick + 15;
      beating = beats;
      const remaining = Math.ceil(
        ((rules.weekTicks - s.stageTicks) * rules.tickMs - s.carry) /
          (1000 * (s.speed || rate)),
      );
      const trying = !!s.trial;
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
      document.body.classList.toggle("trying", trying);
      get("leave").hidden = !trying;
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
            : remaining + " sn kaldı · ") +
          (beating ? "★ " : "") +
          s.total.toLocaleString("tr-TR") +
          " paket",
      );
      get("fill").style.width = (100 * s.stageTicks) / rules.weekTicks + "%";
    }
    if (s.level.timed) {
      set("goal", s.level.stages[s.stage].name);
      set("stage", "Dönem " + (s.stage + 1) + "/" + s.level.stages.length);
      set("progress", periodText(s));
      get("fill").style.width =
        (100 * s.stageTicks) / s.level.stages[s.stage].ticks + "%";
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
    suggestion = guidance(s, ui.mode, selection, settings.guide, idle, queue);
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
      suggestion.title = "Akış düzeldi";
      suggestion.text = "Bütün şehirler istediği paketi alıyor.";
    }
    if (s.choosing)
      suggestion = looking
        ? { title: seen.title, text: seen.text, gift: seen.gift, next: seen.id }
        : {
            title: s.stage + 1 + ". hafta bitti",
            text: "Ödülün hazırlanıyor.",
          };
    if (s.completed)
      suggestion = {
        title: s.trial
          ? "Denemedeki ağın"
          : endless
            ? "Son ağın"
            : "Bitirdiğin ağ",
        text: "Bir binaya veya hatta dokun, son durumunu gör.",
        result: true,
        // Asked once, the finished network no longer changes.
        retry: !endless && (retry ??= firstTry(s) ?? false),
      };
    // Continue the measured pair only when its entry was actually built.
    if (onward?.city && onward.next !== s.nextId) {
      const entry = s.edges.at(-1);
      if (
        entry?.id === onward.next &&
        entry.from === onward.from &&
        entry.to === onward.to &&
        s.nodes.some((n) => n.id === onward.city && n.active)
      )
        onward = { from: entry.to, to: onward.city, next: s.nextId, entry };
    }
    if (
      onward &&
      (onward.next !== s.nextId ||
        // Any other command, also the undo, starts from another network.
        (onward.turn && (onward.turn !== s.undo || s.speed)) ||
        s.completed ||
        (onward.entry && !s.edges.includes(onward.entry)) ||
        !s.nodes.some((n) => n.id === onward.to) ||
        s.edges.some((e) => e.id === onward.id))
    )
      onward = null;
    if (
      waits &&
      (s.completed ||
        (hubsLeft(s) < 1 && (!endless || s.credits < rules.hubPrice)) ||
        !s.nodes.some((n) => n.id === waits.hub))
    )
      waits = null;
    if (
      waits &&
      !onward &&
      ui.mode === "build" &&
      !s.notice &&
      !feedback &&
      !selection.source &&
      !selection.command &&
      !selection.focus
    )
      suggestion = { ...waitingHub(), waits: true };
    if (onward && ui.mode === "build" && !s.notice && !feedback) {
      const { from, to, city, entry, later, open } = onward,
        stuck = entry && secondLine(onward);
      if (stuck && !selection.source && !selection.command && !selection.focus)
        suggestion = {
          title:
            name(to) +
            (stuck.lack ? " hattı " + stuck.cost + " kredi" : " yolu kapandı"),
          text:
            (stuck.lack ? stuck.lack + " kredi eksik. " : "") +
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
              ? later.was + " yerine " + later.cost + " kredi."
              : open
                ? later.cost +
                  " kredi. " +
                  (need
                    ? need + ".\u00a0aşamada gerekecek."
                    : "Güzergâhı incele.")
                : later.cost +
                  " kredi. " +
                  opensAt(
                    s,
                    s.nodes.find((n) => n.id === to),
                  ) +
                  ".\u00a0aşamada açılınca kurabilirsin.",
          next: open ? from : null,
          draw: open && s.nodes.find((n) => n.id === from),
          destination: s.nodes.find((n) => n.id === to),
        };
      } else if (!selection.source && !selection.command && !selection.focus)
        suggestion = {
          title: name(from) + " → " + name(to),
          text: city
            ? "Merkez hazır. İstersen ilk hattın yoluna bak."
            : entry
              ? "İlk hat hazır. Şehre giden hattı önizleyebilirsin."
              : "Alternatif hattı kurmadan önce inceleyebilirsin.",
          next: from,
          draw: s.nodes.find((n) => n.id === from),
          destination: s.nodes.find((n) => n.id === to),
        };
    }
    const queued = order && nextInOrder();
    if (queued) suggestion = queued;
    const next = saving && nextStep();
    if (next) suggestion = next;
    // Money that changed nothing leads to the city that still goes short.
    else if (
      last?.more <= 0 &&
      s.tick < last.until &&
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
          title: name(short.id) + " hâlâ eksik alıyor",
          text: last.what + " teslimatı artırmadı. Nedenine bak.",
          look: short.id,
        };
    }
  }
  function updatePurpose(teaching, needsRatio) {
    let purpose = teaching
      ? seasons
        ? purposes[s.way ?? "spring"][Math.max(0, s.stage - 1)]
        : "Az kredi harca, daha çok yıldız kazan."
      : needsRatio
        ? "Paketler tamam! Yüzde, son 10 turda karşılanan talebi gösterir."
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
      purpose = nextPeriod(s);
    // Before paying, show what this line does to the stars.
    if (selection.target && selection.result.ok && !endless && !intro)
      purpose = budget(s, selection.result.cost);
    if (teaching && intro && s.edges.some((e) => e.to === "h"))
      purpose =
        "Merkez paketleri depolar. Şehre ulaşan her paket hedefe sayılır.";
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
        : "Merkez hakkın " +
          hubsLeft(s) +
          " · Köprü hakkın " +
          bridgesLeft(s) +
          (hubsLeft(s) > 0 ? "" : "\nEk merkez " + rules.hubPrice + " kredi.");
    else if (suggestion.move)
      purpose = "Taşımak ücretsiz. Vazgeçersen merkez yerinde kalır.";
    else if (s.level.timed && suggestion.hub)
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
          : "Hedefe ulaştın! Depolardaki paketler sende kalacak.";
    // A level that was finished before opens with the result to beat.
    const goal = followed(),
      played = !endless && !started(s);
    if (save.best && played) purpose = standing();
    if (goal && !s.notice && !needsRatio)
      purpose =
        (selection.target && selection.result.ok
          ? purpose
          : played
            ? goal.goal
            : budget(s)) +
        (goal.met ? "\n✓ Ustalık sürüyor · " : "\n○ Ustalık · ") +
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
        ? s.trial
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
                          ? "Hattı önizle"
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
                              : "Hat kur · " + suggestion.cost + " kredi",
    );
    const placing = !!suggestion.hub && !suggestion.pick,
      ghost = isHub(suggestion.confirm) && suggestion.confirm,
      // While a building is asked for, no card may lie over one of them.
      held = !!ghost && !weighing?.asks;
    const canCancel =
      placing ||
      !!suggestion.bridge ||
      !!suggestion.waits ||
      (!!asked && !!selection.source) ||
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
    if (ghost)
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
    get("shape").hidden = !suggestion.hub || !!weighing?.city || s.level.timed;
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
          suggestion.gift ||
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
            ? giftWords()[otherGift()][2]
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
    const twin = !feedback && !goal2 && canPair();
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
    get("swap").hidden = !!feedback || dialog.open || !whole();
    get("skip").hidden = !teaching || canCancel || !get("confirm").hidden;
    get("play").classList.toggle("next", suggestion.next === "play");
    // Nothing can be built between two weeks or after the end.
    for (const id of ["build", "remove", "speed", "play"])
      get(id).disabled = s.choosing || s.completed;
    if (s.completed) get("undo").disabled = true;
    return ghost;
  }
  function updateLabels(queue, changes, soon, goal, ghost) {
    const short = shortNow(s, queue),
      urgent = new Map(queue.map((c) => [c.id, c])),
      first = mostUrgent(s, queue)?.id,
      // The numbers of the next stage stand on the names while it is announced.
      // A timed level tells them before it starts and just before they come.
      coming =
        s.choosing ||
        (!intro && (!!s.notice || !!suggestion.preview)) ||
        (s.level.timed &&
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
    const safeCity = s.edges.find((e) => e.id === guarded)?.to;
    // The cities behind the factory that is looked at.
    const near = dialog.open ? anchor : !selection.command && selection.source,
      feeds =
        !endless &&
        near?.type === "P" &&
        s.nodes.filter((n) => n.type === "P" && n.active).length > 1
          ? fedBy(s, near.id)
          : null;
    // Before the first turn factories that make different amounts say so.
    const makers = s.nodes.filter((n) => n.type === "P" && n.active),
      unequal =
        !endless && !s.tick && makers.some((n) => n.rate !== makers[0].rate);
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
          (opensNext(s, n) || growsTo(s, n) > 0),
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
        (news
          ? n.active
            ? " " +
              n.demand +
              "→" +
              growsTo(s, n) +
              (room ? " · hat " + room : "")
            : (n.type === "C" && s.choosing && looking
                ? " 0→" + s.level.stages[s.stage + 1].demand[n.id]
                : "") + " · yeni"
          : makes.has(n.id)
            ? " · " + n.rate + "→" + makes.get(n.id)
            : unequal && n.type === "P" && n.active
              ? " · " + n.rate + "/tur"
              : calmer
                ? " ↗"
                : low?.critical
                  ? " ≈" + patienceOf(low) + " sn"
                  : low && low.gives !== null
                    ? " " + flowRatio(low.gives, n.demand)
                    : "") +
        (takes.has(n.id)
          ? " · " + takes.get(n.id)
          : n.id === safeCity && !keep.length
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
                  : news || makes.has(n.id) || (endless && n.type === "C")
                    ? ""
                    : cause
                      ? " " + short.gives + "/" + short.needs
                      : "") +
        (planned && !ranks.has(n.id) && !planned.includes(null)
          ? " · " + planned.join("+") + " kredi"
          : laterCost
            ? " · " + laterCost + " kredi"
            : n.active || news || soon.has(n.id)
              ? ""
              : endless
                ? " · " + opensAt(s, n) + ". hf."
                : intro
                  ? " · yakında"
                  : seasons
                    ? s.way
                      ? " · güz"
                      : " · sonra"
                    : " · " + opensAt(s, n) + (ahead ? ". aşama" : "."));
      if (el.textContent !== text) el.textContent = text;

      el.classList.toggle(
        "alert",
        (!news || !!low?.critical) &&
          !change &&
          !actual &&
          (endless ? !!low?.critical : cause || (!!short && n.unmet > 0)),
      );
      // An early shortage stays calm: no red, only what comes and what is asked.
      el.classList.toggle(
        "low",
        !news && endless && (low ? !low.critical : cause),
      );
      el.classList.toggle("first", !news && n.id === first);
      el.classList.toggle("gain", change > 0);
      el.classList.toggle("lose", change < 0);
      el.classList.toggle("calmer", calmer && !cause);
      el.classList.toggle(
        "news",
        (news && !low?.critical) || makes.get(n.id) > n.rate,
      );
      el.classList.toggle("ahead", ahead);
      el.classList.toggle(
        "match",
        n.type === "C" && feeds?.has(n)
          ? true
          : keep.length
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
                  effects.size > 0 ||
                  (keep.length &&
                    dialog.open &&
                    dialog.classList.contains("plans"))) &&
                !keep.includes(n)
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
        keep.length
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
  // What can be built here, with its use and its price. A bridge is never sold
  // alone: that choice only leads to a line over another one.
  function showKit(open) {
    const kit = get("kit"),
      over = bridgesLeft(s),
      things = [
        ["line", "build", "Hat", "Paket taşır", rules.step + " kredi/kare"],
        s.level.timed
          ? [
              "store",
              "store",
              "Depo",
              rules.store.cap + " paket saklar",
              rules.store.price + " kredi",
            ]
          : ["hub", "hub", "Merkez", "2 şehre dağıtır", hubPrice()],
        ...(over > 0
          ? [["bridge", "bridge", "Köprülü hat", "Hattı aşar", over + " hak"]]
          : []),
      ];
    get("hint").classList.toggle("picking", open);
    kit.hidden = !open;
    const key = open ? String(things) : "";
    if (kit.dataset.key === key) return;
    kit.dataset.key = key;
    kit.replaceChildren(
      ...(open ? things : []).map(([id, icon, title, use, price]) => {
        const button = document.createElement("button");
        button.id = "kit-" + id;
        button.innerHTML = svg(icon) + "<b></b><span></span><small></small>";
        for (const [tag, text] of [
          ["b", title],
          ["span", use],
          ["small", price],
        ])
          button.querySelector(tag).textContent = text;
        button.onclick = () => choose(id);
        return button;
      }),
    );
  }
  function choose(id) {
    ui.cancel();
    ui.mode = "build";
    ui.store = id === "store";
    if (id === "hub" || ui.store) {
      if (lackOfHub() > 0) return poor();
      ui.mode = "hub";
    }
    ui.bridging = id === "bridge" && !!s.edges.length;
    guide();
    if (id === "bridge" && !ui.bridging)
      message(
        "Köprü kurulu bir hattın üstünden geçer. Hakkın duruyor.",
        "Önce bir hat kur",
      );
  }
  let nested = false,
    // Where a step back leads from the open window, when that is not the board.
    escape = null,
    // Nothing was played yet since this game was opened.
    untouched = true,
    // The finished network was opened from the list of levels, to go back there.
    browsing = false,
    // The building whose decision can be tried again in the finished network.
    retry,
    // What the finished game was compared with the best one before it.
    outcome = null,
    // The last paid step whose ten turns are over. Lives only in memory.
    last = null,
    // Whether this run has more cubes than the record, and until when it is said.
    beating,
    topped = 0;
  function modal(title, body, actions, layout = "") {
    if (!dialog.open) {
      if (!nested) previous = s.speed;
      if (s.speed) send({ type: "SET_SPEED", speed: 0 });
    }
    set("title", title);
    escape = null;
    dialog.querySelector(".gear")?.remove();
    // After the end a card only tells how things stood.
    if (s.completed && layout.startsWith("inspect"))
      actions = [["Kapat", resume]];
    anchor = null;
    mark();
    dialog.className = layout;
    dialog.querySelector("#content").replaceChildren(body);

    get("actions").replaceChildren();
    for (const [text, action, disabled] of actions) {
      const btn = document.createElement("button");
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
    saving = chosen = null;
    outcome = null;
    retry = undefined;
    looking = false;
    seen = order = null;
    relieved = false;
    beating = false;
    topped = 0;
    turns.clear();
    // Nothing that was drafted or measured in the last game is offered again.
    dropped = waits = onward = guarded = aiming = null;
    weighing = pair = kept = played = null;
    ui.mode = "build";
    view.fit();
  }
  function reset() {
    rate = 1;
    clear();
    send({ type: "RESET_LEVEL" });
    markWeek();
  }
  // The start of this week, before its gift is chosen. There is one, only in memory,
  // and never one for a week that was already running when the page opened.
  let weekStart = null,
    real = null;
  const copy = ({ level, ...state }) => ({
    ...structuredClone({ ...state, undo: null, speed: 0 }),
    level,
  });
  function markWeek() {
    weekStart = endless ? copy(s) : null;
  }
  const canRetry = () =>
    !!s.lost &&
    !!weekStart &&
    weekStart.stage + Number(weekStart.choosing) === s.stage;
  // The lost week once more with the usual rules. The finished game waits beside it.
  function retryWeek() {
    real ??= { state: { ...s }, outcome };
    const { state } = real;
    save.hold(state, s);
    clear();
    swap({
      ...copy(weekStart),
      trial: { at: state.stageTicks, id: state.lost },
    });
    guide();
  }
  function leaveTrial() {
    const { state, outcome: told } = real;
    real = null;
    clear();
    swap(state);
    save.hold(null, s);
    guide();
    outcome = told;
    finish();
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
            "Geri al · İade +" + e.cost + " kredi",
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
      cities = cutOff(s, e).map((n) => name(n.id));
    const text =
      name(e.from) +
      " → " +
      name(e.to) +
      (e.cost
        ? "\nMaliyeti " +
          e.cost +
          " kredi, silersen " +
          refund +
          " kredi döner."
        : "\nBu hat hazır geldi, iadesi yok.") +
      (cities.length ? "\nHiç paket alamayacak: " + cities.join(", ") : "");
    modal(
      "Hat silinsin mi?",
      text,
      [
        ...takeBack(e),
        // First, so the opening focus is never on the sale.
        ...(intro || endless
          ? []
          : [
              [
                "Silmeden dene",
                () => showTrial(s.stage + Number(!!s.notice), e),
              ],
            ]),
        [
          e.cost ? "Sil · İade +" + refund + " kredi" : "Sil",
          () => {
            ui.mode = "build";
            send(c);
            if (!other) return;
            if (other.saves) {
              saving = other.saves;
              chosen = other.from;
              update();
              return;
            }
            const { from, to } = other.line;
            onward = { from, to, id: e.id, next: s.nextId };
            update();
          },
        ],
        ["Vazgeç", resume],
      ],
      "inspect pinned sale",
    );
    onBoard(e);
  }
  // Only the ticks in which one of these lines already stood count, so a new line
  // does not look weaker than it is.
  const sample = (edges) =>
    s.history.filter((h) => edges.some((e) => h.flows?.[e.id] !== undefined));
  function mean(edges) {
    const ticks = sample(edges);
    return ticks.length
      ? (
          ticks.reduce(
            (total, h) =>
              total + edges.reduce((v, e) => v + (h.flows[e.id] ?? 0), 0),
            0,
          ) / ticks.length
        ).toLocaleString("tr-TR", { maximumFractionDigits: 1 })
      : "—";
  }
  // What an average below the numbers stands for.
  function span(body, text, edges) {
    const count = sample(edges).length,
      note = document.createElement("small");
    note.className = "span";
    note.textContent = count
      ? text + ": son " + count + " turun ortalaması"
      : "Akış başlayınca ölçülür.";
    body.append(note);
  }
  // Up to three short columns in each row, so two choices or two sides of the map
  // are read in the same order.
  function table(head, rows) {
    const el = document.createElement("div"),
      title = document.createElement("small");
    el.className = "choices";
    title.textContent = head;
    el.append(title);
    for (const [className, ...texts] of rows) {
      const row = document.createElement("div");
      row.className = className;
      for (const text of texts) {
        const cell = document.createElement("span");
        cell.textContent = text;
        row.append(cell, " ");
      }
      el.append(row);
    }
    return el;
  }
  // Why this building, or a line to it, is part of the current shortage.
  function reason(n, line, brief) {
    const short = shortNow(s);
    if (!short) return "";
    const { cause, joined, shared } = short,
      { title, text } = explain(s, short);
    const involved = line
      ? n.type === "C" && n === (shared ?? cause)
      : n === cause ||
        n === shared ||
        (n.type === "C"
          ? n.unmet > 0 && network(s, cause).includes(n)
          : joined?.includes(n));
    if (!involved) return "";
    let why =
      n.type === "H" && joined
        ? "Merkeze yeterince paket gelmiyor. Dağıtım kapasitesini artırmak şu anda işe yaramaz."
        : text;
    // The buttons below already offer the way out, so say what the numbers mean.
    if (n === cause && n.type !== "C" && (spare(s, short) || !n.upgraded))
      why =
        "Tur başına " +
        short.needs +
        " paket gerekiyor, " +
        short.gives +
        (n.type === "H" ? " dağıtabiliyor." : " üretiliyor.") +
        (spare(s, short) ? "" : " Boşta uygun fabrika yok.");
    return "! " + title + "\n" + (brief ? "" : why + "\n");
  }
  // A name stays on one line with its price on a narrow screen.
  const lineList = (lines) =>
    lines.map((l) => lineText(s, l).replaceAll(" ", "\u00a0")).join(", ");
  // What upgrading this hub changes, before anything is paid. The last value
  // tells whether more cubes arrive within the next ten ticks.
  // With a line from a factory as the other way out, both are tried on the same
  // network over the same ten ticks.
  function upgradeOffer(n, lines = []) {
    const { cost } = validateCommand(
        { ...s, credits: Infinity },
        { type: "UPGRADE_HUB", id: n.id },
      ),
      box = document.createElement("div"),
      details = document.createElement("details"),
      row = (label, value, parent = box) => {
        const line = document.createElement("div"),
          b = document.createElement("b");
        b.textContent = value;
        line.append(label + " ", b);
        parent.append(line);
      };
    const summary = document.createElement("summary");
    summary.textContent = "Depo ve bütçe";
    details.append(summary);
    row("Depoda", n.stock + " paket", details);
    row("Depo kapasitesi", n.cap + " → " + (n.cap + rules.upgradeCap), details);
    // Without a line out, a wider exit brings nothing yet.
    let helps = s.edges.some((e) => e.from === n.id),
      ways = [],
      plan = { lines: [] };
    box.className = "offer upgrade";
    const blockedCity = lines.length === 1 && lastExit(s, lines[0].line);
    if (endless && helps) {
      const { fullSample, now, then } = trialPay(s, {
        type: "UPGRADE_HUB",
        id: n.id,
      });
      if (fullSample) {
        const { total, text } = swing(s, now, then);
        helps = total > 0;
        box.classList.toggle("flat", !text);
        box.append(
          text
            ? "10 turda " + text
            : "Şimdi etkisi yok. Bu merkez daha fazla paket taşımayacak.",
        );
      }
    }
    // A bigger store without a line out only swallows cubes, so try that too.
    if (
      !intro &&
      !endless &&
      s.edges.some((e) => e.from === n.id || e.to === n.id)
    ) {
      const stage = s.stage + Number(!!s.notice),
        compare = (i) => {
          const now = trial(s, i),
            then = trialUpgrade(s, n.id, i);
          return { now, then, ...swing(s, now, then) };
        },
        { now, then, total, text } = compare(stage);
      // Sold for a new city: this upgrade is one step of that way.
      const city = saving && s.nodes.find((o) => o.id === saving),
        way = city && rescues(city).find((p) => !chosen || p.from === chosen),
        steps = way?.steps ?? [],
        part = steps[0]?.type === "UPGRADE_HUB" && steps[0].id === n.id;
      helps = part || total > 0;
      ways = lines.map((l) => {
        const after = trialLine(s, l.line, stage);
        return { ...l, after, ...swing(s, now, after) };
      });
      const change = (t) => "%" + now.percent + " → %" + t.percent;
      if (ways.length)
        box.append(
          table("10 turda karşılanan talep", [
            ["", "Yükselt", cost + " kredi", change(then)],
            ...ways.map((l) => [
              "",
              name(l.id) + " hattı",
              l.cost + " kredi",
              change(l.after),
            ]),
          ]),
        );
      else if (part)
        row(
          name(saving) +
            " hattıyla birlikte " +
            (chosen ? "sürekli teslimat" : "10 turda"),
          chosen
            ? "%" + way.was + " → %" + way.percent
            : change(trialLine(s, steps, stage)),
        );
      else if (now.percent !== then.percent)
        row("10 turda teslimat", change(then));
      box.classList.toggle(
        "loss",
        !part && total < 0 && !ways.some((l) => l.total > 0),
      );
      box.classList.toggle(
        "flat",
        !part && !total && !ways.some((l) => l.total > 0),
      );
      if (ways.length) {
        // Who gains or pays, once when both ways do the same.
        const same = ways.every((l) => l.text === text);
        for (const [who, what] of same
          ? [["", text]]
          : [
              ["Yükselt: ", text],
              ...ways.map((l) => [name(l.id) + " hattı: ", l.text]),
            ]) {
          const note = document.createElement("div");
          note.className = "wide";
          note.textContent = who + (what || "Teslimat değişmez.");
          (blockedCity && same ? details : box).append(note);
        }
      } else if (part);
      else if (text)
        box.append(
          (total < 0 ? "Yükseltirsen " : total ? "" : "Toplam aynı kalır. ") +
            text,
        );
      else
        box.append(
          "Şimdi etkisi yok. Bu merkez daha fazla paket taşımayacak." +
            (stage + 1 < s.level.stages.length && compare(stage + 1).total > 0
              ? " Gelecek aşamada işe yarar."
              : ""),
        );
    }
    if (cost > s.credits)
      box.append(
        cost + " kredi gerekiyor, " + (cost - s.credits) + " kredi eksik.",
      );
    else {
      row("Kredin", s.credits + " → " + (s.credits - cost), details);
      const stars = [s.spent, s.spent + cost].map((v) => starsFor(s.level, v));
      if (!endless && stars[0] !== stars[1])
        row("Yıldız", stars.map((v) => "★".repeat(v)).join(" → "));
      // The credits spent here are the ones these lines will need.
      if (!endless) plan = linePlan(s, { type: "UPGRADE_HUB", id: n.id });
      if (plan.lines.length) {
        row("Sonraki hatların tahmini maliyeti", lineList(plan.lines), details);
        if (plan.text) {
          const total = document.createElement("b");
          total.className = plan.left < 0 ? "lack" : "";
          total.textContent = plan.text;
          (plan.left < 0 ? box : details).append(total);
        }
      }
    }
    if (blockedCity) {
      const next = plan.lines.find((l) => l.id === blockedCity.id);
      const note = document.createElement("div");
      note.className = "outlet";
      note.textContent = name(lines[0].id) + " hattı son çıkışı kullanır.";
      if (next?.cost)
        note.append(
          " Yükseltirsen " + name(next.id) + " hattı " + next.cost + " kredi.",
        );
      box.append(note);
    }
    row(
      "Yükseltince",
      output(n) + " → " + 2 * output(n) + " paket/tur",
      ways.length ? details : box,
    );
    box.append(details);
    return { box, cost, helps, ways, lines: plan.lines };
  }
  // Leave the panel with a line already started from this building.
  const draw = (n, label = "Hat çiz", hub = null, target) => [
    label,
    () => {
      ui.mode = "build";
      resume();
      asked = hub;
      ui.startLine(n, target);
    },
  ];
  // The measured line opens as a preview. Nothing is paid, and giving it up leads
  // back to the panel it came from.
  const drawTo = ({ id, line, cost }, back, label = name(id) + " hattı") => {
    const [from, to] = [line.from, id].map((id) =>
      s.nodes.find((n) => n.id === id),
    );
    return draw(from, label + "\u00a0· " + cost + "\u00a0kredi", back, to);
  };
  // From a waiting city straight to the building that can help it: the full hub
  // behind the shortage, or one with a free exit. Too little production has no
  // upgrade to offer, only another factory.
  // The first step of a way that the credits do not reach.
  function unpaid(steps) {
    let { credits } = s;
    const step = steps.find((c) => (credits -= c.cost) < 0);
    return step.type === "UPGRADE_HUB"
      ? name(step.id) + " yükseltmesine"
      : name(step.to) + " hattına";
  }
  // The ways into a full network, or to a second source in level 6, counted again
  // only when the network changed.
  function rescues(city) {
    const key = [
      city.id,
      s.stage,
      s.credits,
      ...s.edges.map((e) => e.id),
      ...s.nodes.map((n) => Number(!!n.upgraded)),
    ].join();
    if (ways.key !== key)
      ways = {
        key,
        plans: [narrowCity(s), doubleCity(s)].includes(city)
          ? sourcesFor(s, city)
          : rescue(s, city),
      };
    return ways.plans;
  }
  // What is left of the way the player began. A line that was not sold, or was
  // taken back, leads to the city again, and a linked city ends it.
  function nextStep() {
    const city = s.nodes.find((n) => n.id === saving),
      lines = s.edges.filter((e) => e.to === saving).length;
    if (s.completed || lines > Number(!!chosen)) {
      // Say once on the board when the city really gets all it asks for.
      if (chosen && !s.completed) trouble = city;
      saving = chosen = null;
      return;
    }
    if (ui.mode !== "build" || s.notice || feedback) return;
    if (selection.source || selection.command || selection.focus) return;
    const plan = rescues(city).find((p) => !chosen || p.from === chosen),
      step = plan?.steps[0];
    if (chosen && !step)
      return {
        title: name(saving) + " için yeniden seç",
        text: name(chosen) + " artık uygun değil. Başka bir kaynağa bak.",
        look: saving,
      };
    if (step?.type === "UPGRADE_HUB")
      return {
        title: name(step.id) + " için yükseltme",
        text:
          step.cost +
          " kredi. Ardından " +
          name(saving) +
          " hattı " +
          plan.line.cost +
          " kredi.",
        next: step.id,
        upgrade: step.id,
      };
    if (step?.type === "BUILD_EDGE")
      return {
        title: name(step.from) + " → " + name(saving),
        text: step.cost + " kredi. Kurarsan " + plan.credits + " kredin kalır.",
        next: step.from,
        draw: s.nodes.find((n) => n.id === step.from),
        destination: city,
      };
  }
  // What a plan of several steps adds up to, side by side below its rows.
  function totals(box, rows) {
    const el = document.createElement("div");
    box.className = "offer";
    el.className = "totals";
    box.append(rows, el);
    return (label, value) => {
      const item = document.createElement("span"),
        b = document.createElement("b");
      b.textContent = value;
      item.append(label + " ", b);
      el.append(item);
    };
  }
  // Every step of a plan with its price, and what it leaves.
  function showSteps({ cut, steps, credits, spent }) {
    const rows = table(
        steps.length > 1 ? "Sırayla " + steps.length + " adım" : "Tek adım",
        steps.map((c) => [
          "",
          { DELETE_EDGE: "Sil", UPGRADE_HUB: "Yükselt" }[c.type] ?? "Hat çiz",
          c.type === "UPGRADE_HUB"
            ? name(c.id)
            : [c.type === "BUILD_EDGE" ? c : cut]
                .map((e) => name(e.from) + " → " + name(e.to))
                .join(),
          c.cost > 0 ? "−" + c.cost : "+" + -c.cost,
        ]),
      ),
      box = document.createElement("div"),
      row = totals(box, rows),
      stars = [s.spent, spent].map((v) => starsFor(s.level, v));
    row("Kredin", s.credits + " → " + credits);
    if (stars[0] !== stars[1])
      row("Yıldız", stars.map((v) => "★".repeat(v)).join(" → "));
    return { box, row };
  }
  // One way out of a full network: every step with its price, the old line pale
  // and the new one drawn on the board. Nothing is sold or built here.
  function showRescue(city, plans, at = 0) {
    const { cut, steps, line } = plans[at],
      body = document.createElement("div"),
      { box, row } = showSteps(plans[at]);
    row(
      "10 turda teslimat",
      "%" +
        trial(s, s.stage).percent +
        " → %" +
        trialLine(s, steps, s.stage).percent,
    );
    body.append(box);
    modal(
      name(city.id) + " için çıkış aç",
      body,
      [
        ["Silmeye geç", () => remove(cut, { saves: city.id })],
        ...(plans[1]
          ? [["Diğer çözüm", () => showRescue(city, plans, 1 - at)]]
          : []),
        ["Vazgeç", resume],
      ],
      "inspect pinned",
    );
    onBoard(cut, { ...line, ok: true, fade: cut.id });
  }
  // What the short city is waiting for and the moves that would really help, one at
  // a time on the board. The first building where the cubes get stuck has its reason
  // beside it, and the lines that feed the city are lit. Nothing is paid here.
  function movesFor(n) {
    if (
      intro ||
      endless ||
      n.type !== "C" ||
      !n.active ||
      !s.edges.some((e) => e.to === n.id) ||
      ["tight-network", "rewire"].includes(s.levelId) ||
      // The grown city of level 6 has a measure of its own.
      [narrowCity(s), doubleCity(s)].includes(n) ||
      !reason(n)
    )
      return [];
    return moves(s, n);
  }
  // The reason, in few words beside the building where the cubes get stuck.
  function tellWhy({ cause, shared, gives, needs }) {
    const { type, x, y } = shared ?? cause,
      // A narrow way is told on the line itself, not on the city behind it.
      way =
        !shared && type === "C" && s.edges.find((e) => e.to === cause.id)?.path;
    because = sign(
      shared
        ? "Depo dolu"
        : { H: "Çıkış dolu ", P: "Üretim yetmiyor ", C: "Hat dolu " }[type] +
            gives +
            "/" +
            needs,
      way ? way[way.length >> 1] : [x, y],
    );
  }
  function showMoves(city, list, at = 0) {
    const {
        kind,
        node: with_,
        steps,
        cut,
        line,
        changes,
        credits,
        later,
      } = list[at],
      other = list[1 - at],
      short = shortageOf(s, city) ?? shortNow(s),
      stuck = short.shared ?? short.cause,
      hub = kind === "raise" && node(with_),
      body = document.createElement("div"),
      box = document.createElement("div"),
      cost = s.credits - credits,
      say = (label, value) => {
        const el = document.createElement("div"),
          b = document.createElement("b");
        b.textContent = value;
        el.append(label + " ", b);
        box.append(el);
      },
      wide = (text) => {
        const el = document.createElement("div");
        el.className = "wide";
        el.textContent = text;
        box.append(el);
      },
      // The city that is looked at first, then who pays for it.
      told = [...changes].sort(
        (a, b) =>
          Number(b.id === city.id) - Number(a.id === city.id) ||
          b.change - a.change,
      );
    box.className = "offer";
    // The price stands on the button, and only a sale and a line make a sum here.
    if (hub) say(name(with_), "yükselir");
    else wide(name(line.from) + " → " + name(city.id));
    if (cut)
      wide(
        "Eski hat +" + -steps[0].cost + ", yeni hat −" + line.cost + " kredi.",
      );
    say("Kredin", s.credits + " → " + credits);
    wide(
      "10 turda " +
        told
          .map(
            (c) =>
              name(c.id) +
              " " +
              Math.abs(c.change) +
              " paket " +
              (c.change > 0 ? "fazla" : "az"),
          )
          .join(", ") +
        " alır.",
    );
    if (later.length) {
      // What the other move would not spare them either is told as such.
      const names = (linked) =>
          later
            .filter((c) => c.linked === linked)
            .map((c) => name(c.id))
            .join(", "),
        short = names(true),
        shut = names(false),
        still = other?.later.length === later.length ? " yine" : "";
      wide(
        "Sonraki aşamada " +
          [
            short && short + still + " eksik kalır",
            shut && shut + " için hat kalmaz",
          ]
            .filter(Boolean)
            .join(", ") +
          ".",
      );
    }
    box.classList.toggle(
      "loss",
      changes.reduce((sum, c) => sum + c.change, 0) < 0,
    );
    const more = document.createElement("details"),
      head = document.createElement("summary");
    head.textContent = "Ayrıntılar";
    more.append(head, explain(s, short).title, cityFigures(city));
    if (hub)
      more.append(
        "Çıkış " +
          output(hub) +
          " → " +
          2 * output(hub) +
          " paket/tur. Depo " +
          hub.cap +
          " → " +
          (hub.cap + rules.upgradeCap) +
          " paket.",
      );
    body.append(box, more);
    const go = () => showMoves(city, list, 1 - at);
    modal(
      name(city.id),
      body,
      [
        [
          { raise: "Yükselt · ", line: "Hat çek · ", swap: "Kaynağı değiştir" }[
            kind
          ] + (cut ? "" : cost + "\u00a0kredi"),
          () => {
            if (cut) return remove(cut, { line });
            ui.mode = "build";
            send(steps[0]);
          },
        ],
        ...(other
          ? [
              [
                {
                  raise: "Yükseltmeyi dene",
                  line: "Yeni hattı dene",
                  swap: "Başka kaynağı dene",
                }[other.kind],
                go,
              ],
            ]
          : []),
        ...(kind === "line"
          ? [draw(node(line.from), "Elle çiz", null, city)]
          : []),
        ["Kapat", resume],
      ],
      "inspect pinned moves",
    );
    const chain = upstream(s, city.id),
      own = s.edges
        .filter((e) => chain.some((n) => n.id === e.to))
        .flatMap((e) => e.path.slice(1, -1)),
      dotted = other?.line?.path;
    mark(
      [],
      s.nodes.filter(
        (n) =>
          n === city ||
          n === stuck ||
          [with_, other?.node].includes(n.id) ||
          [...changes, ...later].some((c) => c.id === n.id),
      ),
      hub
        ? { path: [], own, exits: hub.id, raise: hub.id, later: dotted }
        : { ...line, own, ok: true, solid: true, fade: cut?.id, later: dotted },
      [node(with_)],
    );
    effects = new Map(changes.map((c) => [c.id, c.change]));
    soon = new Set(later.map((c) => c.id));
    tellWhy(short);
    // The building of the other move answers on the board like its button.
    if (other && other.node !== with_)
      feeds = { makers: [node(other.node)], branch: () => follow(go) };
    update();
    pin();
  }
  // One source for the second line of the grown city in level 6, with every step,
  // its price and what each city gets in the long run. The other source is dashed
  // on the board. Only the first step is paid here.
  function showSources(city, plans, at = 0, miss = "") {
    const plan = plans[at],
      { cut, steps, line, from, changes, percent, ends } = plan,
      other = plans[(at + 1) % plans.length],
      body = document.createElement("div"),
      { box, row } = showSteps(plan),
      { min } = s.level.stages[s.stage],
      note = document.createElement("div"),
      // Who pays for it. The names on the board also show who gains.
      less = changes
        .filter((c) => c.id !== city.id && c.change < 0)
        .map((c) => name(c.id) + " " + -c.change)
        .join(", ");
    row("Sürekli teslimat", "%" + percent + " · hedef %" + min);
    note.className = "wide";
    note.textContent = [
      miss,
      less && "10 turda " + less + " paket az alır.",
      percent < min &&
        (ends
          ? "Depolar bölümü bitirmeye yeter."
          : "Bu hat tek başına bölümü bitirmez."),
    ]
      .filter(Boolean)
      .join(" ");
    if (note.textContent) box.append(note);
    box.classList.toggle("loss", !ends);
    const why = strain(s, city);
    body.append(box);
    const [first] = steps,
      pay = [
        first.type === "DELETE_EDGE"
          ? "Silmeye geç"
          : first.type === "UPGRADE_HUB"
            ? "Yükselt " + first.cost + "\u00a0kredi"
            : "Hat kur " + first.cost + "\u00a0kredi",
        () => {
          if (cut) {
            remove(cut, { saves: city.id, from });
            return;
          }
          ui.mode = "build";
          [saving, chosen] = [city.id, from];
          send(first);
        },
      ],
      next =
        plans.length > 1
          ? [
              [
                name(other.from).replace(" ", "\u00a0") + " ile dene",
                () => showSources(city, plans, (at + 1) % plans.length),
              ],
            ]
          : [];
    modal(
      name(city.id) + " · " + name(from),
      body,
      // A source that cannot finish the level is never the first answer.
      [...(ends ? [pay, ...next] : [...next, pay]), ["Vazgeç", resume]],
      "inspect pinned",
    );
    mark(
      [],
      s.nodes.filter(
        (n) =>
          n === city ||
          plans.some((p) => p.from === n.id) ||
          changes.some((c) => c.id === n.id),
      ),
      {
        ...line,
        own: [],
        ok: true,
        solid: true,
        fade: cut?.id,
        later: other === plan ? null : other.line.path,
      },
      s.nodes.filter((n) => n.id === from),
    );
    effects = new Map(changes.map((c) => [c.id, c.change]));
    if (why) tellWhy(why);
    // Every source answers on the board as well, also the one that cannot help.
    feeds = {
      makers: s.nodes.filter((n) => n.type !== "C"),
      branch: ({ id }) => {
        if (id === from) return;
        const i = plans.findIndex((p) => p.from === id);
        follow(() =>
          i < 0
            ? showSources(
                city,
                plans,
                at,
                (s.edges.filter((e) => e.to === city.id).length < 2 &&
                  feedRoutes(s, city, [{ from: id }]).why) ||
                  name(id) + " bu şehre yetecek bir yol vermiyor.",
              )
            : showSources(city, plans, i),
        );
      },
    };
    update();
    pin();
  }
  // Both cities of level 6 on one board: the first line drawn through, the next
  // one dashed. Only the first one is paid here.
  // The first city can be fed from another building as well: a tap on it moves the
  // first line, and what is left for the second one is counted again.
  function showPair(first, via = null, from = null, miss = "") {
    const plan = via ?? pairPlan(s, first, from),
      { lines, total, left, bare, why } = plan,
      [now, then] = lines;
    let alt;
    if (!then) {
      inspect(s.nodes.find((n) => n.id === first));
      return;
    }
    const body = document.createElement("div"),
      rows = table(
        via
          ? name(via.command.id) + " yükseltmesi · " + via.cost + " kredi"
          : "İki hat birlikte",
        lines.map((l, i) => [
          "",
          i + 1 + ". " + name(l.id),
          l.cost === null ? "—" : name(l.from),
          l.cost === null ? "yol yok" : l.cost + " kredi",
        ]),
      ),
      box = document.createElement("div"),
      row = totals(box, rows);
    const net =
      !bare &&
      !via &&
      fair(
        s,
        lines.map((l) => ({
          type: "BUILD_EDGE",
          from: l.from,
          to: l.id,
          path: l.path,
        })),
      );
    // A sum that cannot be built is never shown as one.
    if (bare) {
      const note = document.createElement("div");
      note.className = "wide";
      note.textContent =
        (bare === now ? "" : name(now.id) + " hattından sonra ") +
        name(bare.id) +
        (why === "ports" ? " için boş çıkış kalmıyor." : " için yol kalmıyor.");
      box.append(note);
    } else {
      row("Toplam", total + " kredi");
      row("Kredin", s.credits + (left < 0 ? "" : " → " + left));
      if (left < 0) row("Eksik", -left + " kredi");
      const thin = net ? net.cities.filter((c) => c.delivered < c.need) : [];
      if (thin.length || miss) {
        const note = document.createElement("div");
        note.className = "wide";
        note.textContent =
          miss +
          (thin.length
            ? "10 turda " +
              thin
                .map((c) => name(c.id) + " " + c.delivered + "/" + c.need)
                .join(", ") +
              " paket alır."
            : "");
        box.append(note);
      }
      // What today's lines leave for the city that grows next.
      const grows = lines.find((l) => growsTo(s, node(l.id)) > rules.branch);
      if (grows && left >= 0) {
        const note = document.createElement("div"),
          used = (n) =>
            s.edges.filter((e) => e.from === n.id).length +
            lines.filter((l) => l.from === n.id).length,
          free = s.nodes.some((n) => n.type === "P" && used(n) < 2);
        note.className = "wide";
        note.textContent = via
          ? name(via.from) + " çıkışı " + name(grows.id) + " için boş kalır."
          : name(grows.id) +
            " yakında tur başına " +
            growsTo(s, node(grows.id)) +
            " paket ister." +
            (free ? "" : " Fabrika çıkışları dolacak.");
        box.append(note);
        // What today's saving leads to, never as part of today's sum.
        const steps = whenGrown(s, plan, grows.id),
          more = steps?.reduce((sum, c) => sum + c.cost, 0),
          then =
            steps &&
            name(grows.id) +
              " için sonra " +
              (steps.length > 1
                ? "yükseltme ve hat "
                : name(steps[0].from) + " hattı ") +
              more +
              " kredi, sonunda " +
              (total + more) +
              ".";
        if (then)
          note.textContent = (via || free ? "" : "Çıkış kalmaz. ") + then;
        if (!via && !free) alt = pairViaHub(s, plan);
        // The same sum can still ask for more or less of it at once.
        const turned =
          !via && !alt && pairPlan(s, lines[1].id, from && lines[1].from);
        if (
          turned &&
          turned.total === total &&
          turned.lines[0].cost !== now.cost
        )
          row(
            "Önce ödenen",
            now.cost + ", öteki sırada " + turned.lines[0].cost,
          );
        if (alt) {
          rows.querySelector("small").remove();
          if (!then)
            note.textContent = name(grows.id) + " için fabrika çıkışı kalmaz.";
          const tryHub = document.createElement("button");
          tryHub.className = "diagnosis try-hub";
          tryHub.textContent = name(alt.city) + " için merkez planını gör";
          tryHub.onclick = () => showPair(first, alt);
          box.append(tryHub);
        }
      }
    }
    box.classList.toggle("loss", !!bare || left < 0);
    body.append(box);
    modal(
      name(now.id) + " ve " + name(then.id),
      body,
      [
        ...(via
          ? [
              [
                "Yükselt · " + via.cost + "\u00a0kredi",
                () => {
                  ui.mode = "build";
                  send(via.command);
                  showPair(via.city);
                },
              ],
            ]
          : now.cost === null
            ? []
            : [
                [
                  name(now.id) + " hattı " + now.cost + "\u00a0kredi",
                  () => {
                    const { from, id: to, path } = now;
                    ui.mode = "build";
                    send({ type: "BUILD_EDGE", from, to, path });
                    if (s.edges.at(-1)?.to !== to) return;
                    // The other city waits for its own answer.
                    const rest = nextLines(s, [], 1).find(
                      (l) => l.id === then.id && l.cost !== null,
                    );
                    if (!rest || rest.cost > s.credits) return;
                    ui.startLine(
                      s.nodes.find(
                        (n) => String([n.x, n.y]) === String(rest.path[0]),
                      ),
                      s.nodes.find((n) => n.id === then.id),
                    );
                  },
                  now.cost > s.credits,
                ],
              ]),
        via
          ? ["Geri", () => showPair(first)]
          : ["Önce " + name(then.id), () => showPair(then.id)],
        ["Kapat", resume],
      ],
      "inspect pinned",
    );
    const drawnLines = lines.filter((l) => l.path);
    mark(
      drawnLines.map((l) => ({ ...l, rank: lines.indexOf(l) + 1 })),
      s.nodes.filter(
        (n) =>
          [via?.from, alt?.command.id].includes(n.id) ||
          lines.some((l) => l.from === n.id),
      ),
      now.path && {
        path: now.path,
        own: [],
        ok: true,
        solid: true,
        later: then.path,
        also: [via?.from ?? then.from],
      },
    );
    if (net) {
      // The names keep their prices. Only a city that goes short says so.
      takes = shares10(net.cities.filter((c) => c.delivered < c.need));
      keep.push(...s.nodes.filter((n) => takes.has(n.id) && !keep.includes(n)));
      update();
    }
    pin();
    // The other source of that city answers on the board like the button does.
    const swap = node(via ? via.from : alt?.command.id),
      others = via
        ? []
        : s.nodes.filter(
            (n) =>
              n.type !== "C" && n !== swap && n.id !== now.from && n.active,
          );
    // Whoever answers keeps its name.
    keep.push(...others.filter((n) => !keep.includes(n)));
    update();
    if (swap || others.length)
      feeds = {
        makers: [swap, ...others].filter(Boolean),
        branch: (n) =>
          follow(() =>
            n === swap
              ? showPair(first, via ? null : alt)
              : pairPlan(s, now.id, n.id)
                ? showPair(now.id, null, n.id)
                : showPair(
                    first,
                    null,
                    from,
                    name(n.id) + " ile iki hatta birden yol çıkmıyor. ",
                  ),
          ),
      };
  }
  const bigger = (n) => {
    const next = s.level.stages[s.stage + Number(!!s.notice) + 1];
    return s.levelId === "tight-network" && next && !s.completed
      ? rateOf(next, n)
      : 0;
  };
  // What the cities take in a measured network, on their names.
  const shares10 = (cities) =>
    new Map(cities.map((c) => [c.id, c.delivered + "/" + c.need]));
  const perTurn = (v) => (v / 10).toLocaleString("tr-TR");
  // Level 4: one source of this city after the other on the same map, today or once
  // the factories have grown. A tap on a building asks for that one.
  function showSource(city, from, grown = false) {
    const stage = s.stage + Number(!!s.notice),
      last = stage + 1 >= s.level.stages.length,
      list = changeFeed(s, city, stage + Number(grown && !last)),
      net =
        list.find((c) => c.from === from) ??
        list.find((c) => !c.stays) ??
        list[0];
    if (!net) return inspect(city);
    const { line, cut, stays, cities, makers, run } = net,
      price = net.steps.at(-1)?.cost ?? 0,
      refund = net.cost - price,
      { body, row, note } = sheet(),
      again = (id, g) => () => showSource(city, id, g),
      // The factories this city really lives on.
      behind = upstream(run, city.id).filter((n) => n.type === "P");
    row(
      name(net.from) + " → " + name(city.id),
      stays ? "bugünkü hat" : price + " kredi",
    );
    if (refund) row("Eski hattın iadesi", "+" + -refund);
    for (const { id, made, sent } of makers.filter((m) =>
      behind.some((n) => n.id === m.id),
    ))
      row(name(id), "üretir " + perTurn(made) + " · yollar " + perTurn(sent));
    const pays = ([text]) => Number(/^(Kaynağı değiştir|Hat kur)/.test(text)),
      short = cities.filter((c) => c.delivered < c.need),
      open = cities.filter((c) => run.edges.some((e) => e.to === c.id)),
      thin = short.filter((c) => open.includes(c));
    note.textContent =
      (thin.length
        ? "10 turda eksik kalan: " +
          thin
            .map((c) => name(c.id) + " " + (c.need - c.delivered))
            .join(", ") +
          "."
        : "Hattı olan bütün şehirler istediğini alır.") +
      " Depodaki paketler sayılmadı.";
    modal(
      name(city.id) + (grown ? " · büyüdüğünde" : " · bugün"),
      body,
      // A line that leaves an open city short is never the first answer.
      [
        ...(stays
          ? []
          : [
              [
                cut
                  ? "Kaynağı değiştir"
                  : "Hat kur\u00a0· " + price + "\u00a0kredi",
                () => {
                  if (cut) return remove(cut, { line });
                  ui.mode = "build";
                  send(line);
                },
                !cut && price > s.credits,
              ],
            ]),
        ...(last
          ? []
          : [[grown ? "Bugünü gör" : "Büyüdüğünde", again(net.from, !grown)]]),
        ["Kapat", resume],
      ].sort((a, b) => (thin.length && !stays ? pays(a) - pays(b) : 0)),
      "inspect pinned detour swap",
    );
    mark(
      [],
      s.nodes.filter((n) => n.type !== "C" || n.demand || n === city),
      {
        path: stays ? [] : line.path,
        own: stays ? line.path.slice(1, -1) : [],
        ok: true,
        solid: true,
        fade: stays ? null : cut?.id,
        stage: run.stage,
      },
      [node(net.from)],
    );
    takes = shares10(cities);
    feeds = {
      makers: list.filter((c) => c !== net).map((c) => node(c.from)),
      branch: ({ id }) => follow(again(id, grown)),
    };
    update();
    pin();
  }
  // Level 4: what this factory can make and what its lines take, today and in the
  // next stage in turn. Which line to give up stays with the player.
  function showGrown(n, grown = true) {
    const stage = s.stage + Number(!!s.notice) + Number(grown),
      { cities, makers, run } = fair(s, [], stage),
      { made, sent } = makers.find((m) => m.id === n.id),
      own = s.edges.filter((e) => e.from === n.id),
      { body, row, note } = sheet();
    row("Üretir", perTurn(made) + " paket/tur");
    row("Yollar", perTurn(sent) + " paket/tur");
    note.textContent =
      (sent < made
        ? perTurn(made - sent) + " paket gidecek yol bulamıyor. "
        : "Ürettiğinin hepsi yola çıkıyor. ") +
      (own.length > 1
        ? "İki çıkışı da dolu: " + own.map((e) => name(e.to)).join(" ve ") + "."
        : own.length
          ? "Bir çıkışı boş."
          : "İki çıkışı da boş.");
    modal(
      name(n.id) + (grown ? " · büyüdüğünde" : " · bugün"),
      body,
      [
        [grown ? "Bugünü gör" : "Büyüdüğünde", () => showGrown(n, !grown)],
        ["Kapat", resume],
      ],
      "inspect pinned detour swap",
    );
    mark(
      [],
      s.nodes.filter((o) => o === n || o.type !== "P"),
      {
        path: [],
        own: own.flatMap((e) => e.path.slice(1, -1)),
        exits: n.id,
        stage: run.stage,
      },
      [n],
    );
    takes = shares10(cities);
    update();
    pin(n);
  }
  // Level 4 is about which factory feeds whom: one row for each side of the map,
  // what came and what was asked for, and the building that is at its limit.
  function supplyOf(n) {
    if (s.levelId !== "tight-network") return;
    const feeding = upstream(s, n.id).filter((o) => o !== n),
      incoming = s.edges.filter((e) => e.to === n.id);
    if (!incoming.length) return;
    const makers = feeding.filter((o) => o.type === "P"),
      cause = shortNow(s)?.cause,
      count = s.history.length,
      known = countable(s),
      nets = [];
    for (const p of s.nodes.filter((o) => o.type === "P" && o.active))
      if (!nets.some((net) => net.includes(p))) nets.push(network(s, p));
    const box = table(
      known
        ? "Son " + count + " turda gelen / gereken paket"
        : "Tur başına üretim / talep",
      nets.flatMap((net) => {
        const sum = (f) => net.reduce((v, o) => v + f(o), 0),
          [made, asked] = [sum((o) => o.rate), sum((o) => o.demand)],
          came = sum((o) => (o.demand ? arrived(s, o) : 0)),
          who = net
            .filter((o) => o.type === "P")
            .map((o) => name(o.id))
            .join(" ve "),
          lacks = known ? came < count * asked : made < asked;
        if (!asked) return [];
        return [
          [
            "side" + (lacks ? " lack" : ""),
            who + " ağı",
            known ? came + " / " + count * asked : made + " / " + asked,
            !lacks
              ? ""
              : made < asked
                ? "üretim sınırda"
                : cause?.type === "H" && net.includes(cause)
                  ? name(cause.id) + " sınırda"
                  : cause?.type === "C" && net.includes(cause)
                    ? "hat sınırda"
                    : "",
          ],
        ];
      }),
    );
    box.classList.add("offer", "supply");
    // A line can stand and still bring nothing. Only what came is marked.
    const runs = (e) => !known || arrived(s, node(e.to), [e]) > 0,
      joins = s.edges.filter((e) => [n, ...feeding].some((o) => o.id === e.to)),
      edges = joins.filter(runs),
      idle = joins.find((e) => !runs(e)),
      note = document.createElement("div");
    note.className = "wide";
    // With two factories behind a city, one of them can be looked at alone.
    let one = null;
    const branch = (p) => {
      one = p === one ? null : p;
      const fed = one && fedBy(s, one.id),
        mine = one
          ? joins.filter((e) => fed.has(node(e.from)) && fed.has(node(e.to)))
          : edges,
        sent = mine
          .filter((e) => e.from === one?.id)
          .reduce((v, e) => v + arrived(s, node(e.to), [e]), 0);
      note.textContent = one
        ? name(one.id) +
          (!known
            ? " bu ağa bağlı."
            : sent
              ? " son " + count + " turda bu ağa " + sent + " paket yolladı."
              : " bağlı ama son " + count + " turda paket yollamadı.")
        : idle
          ? name(idle.from) +
            " → " +
            name(idle.to) +
            " hattı bağlı ama paket gelmiyor."
          : makers.length > 1
            ? "Tek kaynağın hattını görmek için fabrikaya dokun."
            : "";
      note.hidden = !note.textContent;
      const has = (o) => mine.some((e) => e.from === o.id || e.to === o.id);
      mark(
        [],
        [n, ...feeding.filter((o) => !one || has(o))],
        { path: [], own: mine.flatMap((e) => e.path.slice(1, -1)) },
        one ? [one] : makers.filter(has),
      );
      pin(n);
      if (makers.length > 1) feeds = { makers, branch };
    };
    box.append(note);
    let other, cut;
    for (const e of incoming) if ((other ??= reroute(s, e))) cut ??= e;
    return { box, feeding, makers, branch, other, cut };
  }
  // The one step that answers the reason above: the full hub, or the source of the
  // city that has grown.
  function relieve(n, { cause }) {
    if (cause.type === "H") {
      const hub = s.nodes.find((o) => o.id === cause.id);
      return [[name(hub.id) + "\u00a0· İncele", () => inspect(hub)]];
    }
    // The stores have moved on since the last look.
    ways = {};
    const city = narrowCity(s) ?? doubleCity(s),
      plans = city ? rescues(city) : [];
    if (!plans.length) return [];
    return [
      [
        city !== n
          ? name(city.id) + " için kaynak seç"
          : city === narrowCity(s)
            ? "İkinci kaynağı seç"
            : "Başka kaynak seç",
        () => showSources(city, plans),
      ],
    ];
  }
  function sources(n) {
    const line = (from) => draw(from, name(from.id) + " ile hat çiz"),
      short = shortNow(s),
      linked = s.edges.filter((e) => e.to === n.id).length;
    if (!linked) return [supplier(s, n)].filter(Boolean).map(line);
    if (!short || !reason(n)) return [];
    const { cause } = short,
      from =
        cause.type !== "C"
          ? spare(s, short)
          : cause === n && !short.shared && linked < 2 && supplier(s, n),
      way =
        !endless &&
        cause.type === "H" &&
        directLines(s, cause).find((l) => l.id === n.id);
    return [
      ...(cause.type === "H"
        ? [[name(cause.id) + "\u00a0· İncele", () => inspect(cause)]]
        : []),
      ...(way ? [drawTo(way, n, "Hat çiz")] : from ? [line(from)] : []),
    ];
  }
  // What a wider line changes: its room, which is certain, and the deliveries,
  // which are tried on a copy. Only counted when the panel opens.
  function widenOffer(e) {
    const box = document.createElement("div"),
      row = (label, value) => {
        const el = document.createElement("div"),
          b = document.createElement("b");
        b.textContent = value;
        el.append(label + " ", b);
        box.append(el);
      },
      { fullSample, now, then } = trialWiden(s, e.id),
      { total, text } = swing(s, now, then),
      lack = e.cost - s.credits,
      // The hub at either end, over the very same turns. It is only named where it
      // would really bring something.
      hub = [e.from, e.to].map(node).find((n) => n.type === "H" && !n.upgraded),
      raised =
        hub && fullSample && trialPay(s, { type: "UPGRADE_HUB", id: hub.id }),
      more = raised?.fullSample ? swing(s, raised.now, raised.then) : null;
    box.className =
      "offer" + (!fullSample || total > 0 ? "" : total ? " loss" : " flat");
    row("Kapasite", e.cap + " → " + 2 * e.cap + " paket/tur");
    row(
      "Kredin",
      s.credits + (lack > 0 ? " · " + lack + " eksik" : " → " + -lack),
    );
    const note = document.createElement("div"),
      lacking = madeText(s.nodes.find((n) => n.id === e.to));
    note.append(
      !fullSample
        ? "10 turluk karşılaştırma tamamlanamadı. Teslimat artışı belirsiz."
        : text
          ? (total ? "" : "Toplam teslimat aynı kalır. ") + "10 turda " + text
          : "Teslimat şimdi değişmez. " +
            (lacking ||
              (e.flow < e.cap
                ? "Bu hatta zaten boş yer var."
                : "Sınır bu hatta değil.")),
    );
    box.append(note);
    const end = node(e.to),
      lacks =
        end.demand -
        e.cap -
        s.edges.reduce((v, l) => v + (l.to === e.to ? l.cap : 0), 0);
    if (end.type === "C" && lacks > 0)
      note.append(
        " Genişletsen de tur başına " + lacks + " paket eksik kalır.",
      );
    if (more?.total > 0) {
      const other = document.createElement("div");
      other.className = "wide";
      other.textContent =
        name(hub.id) + " yükseltmesi aynı 10 turda " + more.text;
      box.append(other);
    }
    return {
      box,
      helps: fullSample && total > 0,
      hub: more?.total > 0 ? hub : null,
    };
  }
  // What the city asks for, what its lines really brought in the last turn and what
  // its store added. Before a turn has run there is only the room of the lines.
  function flowText(n) {
    const into = s.edges.filter((e) => e.to === n.id),
      sum = (key) => into.reduce((v, e) => v + e[key], 0),
      came = sum("flow"),
      stored = n.demand - n.unmet - came;
    return (
      n.demand +
      " istiyor · " +
      (!into.length
        ? "hat yok"
        : !s.tick || s.edited
          ? "hat kapasitesi " + sum("cap")
          : came + " geliyor" + (stored > 0 ? " · " + stored + " depodan" : ""))
    );
  }
  // Whether a busy city could use one more line, now or in the coming week.
  function wantsLine(n) {
    const into = s.edges.filter((e) => e.to === n.id),
      asks = Math.max(n.demand, growsTo(s, n));
    return (
      endless &&
      n.active &&
      !s.completed &&
      into.length < 2 &&
      asks > rules.branch &&
      asks > into.reduce((v, e) => v + e.cap, 0)
    );
  }
  // One more line into a busy city, or both of its lines, drawn and measured before
  // anything is paid. A tap on a factory or a hub makes it the source of the line
  // that is being chosen, a tap on a cell leads that line through it or leaves the
  // cell free. The other line keeps still. Paying builds one line at a time.
  function showFeed(city, picks, at = picks.length - 1, miss = "", was) {
    const plan = feedPlan(s, city, picks),
      { steps, total, left, fullSample, now, then } = plan;
    if (!steps) return inspect(city);
    const [first] = steps,
      line = steps[at],
      other = steps[1 - at],
      into = s.edges.filter((e) => e.to === city.id),
      [e] = into,
      wide = e && !e.wide,
      { body, row, note } = sheet(),
      of = (t) => t.cities.find((c) => c.id === city.id)?.delivered ?? 0,
      less = then.cities
        .map((c, i) => [c.id, now.cities[i].delivered - c.delivered])
        .filter(([id, v]) => v > 0 && id !== city.id),
      gain = of(then) - of(now),
      again = (list, i, text) => () => showFeed(city, list, i, text),
      swap = (i, pick) => picks.map((p, k) => (k === i ? pick : p)),
      // A choice that cannot be laid keeps the line that was shown.
      choose = (pick, text) => {
        const list = swap(at, pick),
          { steps, why } = feedRoutes(s, city, list);
        again(steps ? list : picks, at, steps ? "" : (text ?? why))();
      };
    steps.forEach((l, i) =>
      row(
        (steps.length > 1 ? i + 1 + ". " : "") + name(l.from),
        l.cost + " kredi",
      ),
    );
    if (steps.length > 1) row("Toplam", total + " kredi");
    row(
      "Kredin",
      s.credits + (left < 0 ? " · " + -left + " eksik" : " → " + left),
    );
    if (fullSample) {
      const asks = " / " + 10 * city.demand;
      // Each line is paid on its own, so what the first one brings alone counts too.
      if (plan.alone) row("Yalnız ilki", of(plan.alone) + asks);
      row(
        plan.alone ? "İkisi birlikte" : "10 turda karşılanan",
        of(now) + " → " + of(then) + asks,
      );
    }
    // Stores can cover what the factories behind both lines do not make.
    const lacking = madeText(city, plan.run),
      // What the lines carry at most once these stand.
      room = into.reduce((v, l) => v + l.cap, 0) + steps.length * rules.branch;
    note.textContent = [
      miss,
      was !== undefined &&
        was !== first.cost &&
        "Fiyat " + was + " → " + first.cost + " oldu.",
      less.length
        ? "Tahmin: " +
          less.map(([id, v]) => name(id) + " " + v).join(", ") +
          " paket az alır."
        : fullSample && gain <= 0
          ? "Teslimat artmaz."
          : lacking && "Tahmin: depolar boşalınca azalır.",
      lacking,
      room < city.demand &&
        "Hatlar yine tur başına " + (city.demand - room) + " paket az taşır.",
      first.bridges.length > 0 && "Köprü hakkı kullanır.",
      !miss &&
        !picks[at].cell &&
        (other
          ? "Kesikli hatta dokun, onu değiştir."
          : "Kaynağı veya yolun karesini haritadan seç."),
    ]
      .filter(Boolean)
      .join(" ");
    const pay = [
      (steps.length > 1 ? "İlkini kur · " : "Kur · ") +
        first.cost +
        "\u00a0kredi",
      () => {
        const { type, from, to, path } = first;
        ui.mode = "build";
        send({ type, from, to, path });
        const { from: made, to: end } = s.edges.at(-1) ?? {};
        // The second line is checked again on the board as it is now, and waits
        // for its own answer.
        if (steps[1] && made === from && end === to)
          showFeed(node(city.id), [picks[1]], 0, "", steps[1].cost);
      },
      first.cost > s.credits,
    ];
    const rest = [
      ...(steps.length > 1 ? [["Tek hat", again([picks[0]], 0, "")]] : []),
      ...(wide && steps.length === 1
        ? [["Genişletme " + e.cost + "\u00a0kredi", () => inspectLine(e)]]
        : []),
    ];
    if (steps.length === 1 && !into.length) {
      const from = feedFrom(s, city, picks);
      if (from)
        rest.unshift(["İkinciyi de dene", again([...picks, { from }], 1, "")]);
    }
    modal(
      name(city.id) + " · " + (into.length + at + 1) + ". hat",
      body,
      // A line that brings nothing is never the highlighted choice.
      [
        ...(gain > 0 || !fullSample || !rest.length
          ? [pay, ...rest]
          : [rest[0], pay, ...rest.slice(1)]),
        ["Vazgeç", resume],
      ],
      "inspect pinned detour swap plans feed",
    );
    const makers = s.nodes.filter((n) => n.type !== "C"),
      able = makers.filter(
        (n) =>
          n.id !== other?.from &&
          feedRoutes(s, city, swap(at, { from: n.id })).steps,
      ),
      { cell, free } = picks[at];
    mark(
      [],
      s.nodes.filter(
        (n) =>
          n === city ||
          able.includes(n) ||
          steps.some((l) => l.from === n.id) ||
          less.some(([id]) => id === n.id),
      ),
      {
        path: line.path,
        own: [],
        ok: (at ? total : first.cost) <= s.credits,
        solid: true,
        later: other?.path,
        ...(cell && { [free ? "spare" : "via"]: cell }),
      },
      // Its sources keep their names, also the one of the line that stands still.
      makers.filter(
        (n) => able.includes(n) || steps.some((l) => l.from === n.id),
      ),
    );
    effects = new Map(
      then.cities
        .map((c, i) => [c.id, c.delivered - now.cities[i].delivered])
        .filter(([, v]) => v),
    );
    feeds = {
      makers,
      branch: (n) => {
        if (n.id !== line.from) follow(() => choose({ from: n.id }));
      },
    };
    routes = {
      paths: [[]],
      shown: line.path,
      by: (cell) => {
        const is = (q) => String(q) === String(cell),
          pick = picks[at],
          standing = into.find((l) => l.path.slice(1, -1).some(is));
        if (is([city.x, city.y])) return showFeed(city, picks, at, miss);
        // The other line of this plan is the one to change now.
        if (other?.path.slice(1, -1).some(is))
          return showFeed(city, picks, 1 - at);
        // The line that stands leads to its own card, where it can be widened.
        if (standing) return inspectLine(standing);
        if (pick.cell && is(pick.cell)) choose({ from: pick.from });
        else
          choose(
            { from: pick.from, cell, free: line.path.some(is) },
            "Bu kareyle yol çıkmıyor. Önceki yol seçili.",
          );
      },
    };
    update();
    pin();
  }
  // The card for one more line to this city, or nothing where no source has one.
  function feedAction(n) {
    if (!wantsLine(n)) return [];
    const from = feedFrom(s, n);
    if (!from) return [];
    const linked = s.edges.some((e) => e.to === n.id),
      second = !linked && feedFrom(s, n, [{ from }]);
    return [
      [
        linked ? "İkinci hattı dene" : second ? "İki hattı dene" : "Hattı dene",
        () => showFeed(n, [{ from }, ...(second ? [{ from: second }] : [])]),
      ],
    ];
  }
  // A full hub feeds two cities. The one that goes short and can still take another
  // line gets one from elsewhere, and the lines that stand are not touched.
  function shareAction(hub) {
    const fed = s.edges.filter((e) => e.from === hub.id).map((e) => node(e.to));
    if (fed.length < 2 || !fed.some((n) => n.unmet)) return [];
    const [best] = fed
      .filter((n) => n.type === "C")
      .sort((a, b) => b.unmet - a.unmet)
      .map((n) => ({ n, from: feedFrom(s, n) }))
      .filter((l) => l.from);
    return best
      ? [["Yükü paylaş", () => showFeed(best.n, [{ from: best.from }])]]
      : [];
  }
  // The way of the cubes, looked at line by line from the city to its factory. The
  // board stays where it is, and closing leads back to the city.
  function showChain(city, at = 0, view0 = view.place()) {
    const lines = chain(s, city.id),
      e = lines[at],
      from = node(e.from),
      { body, row, note } = sheet(),
      full = (l) => l.flow >= l.cap,
      box = get("markers").parentElement.getBoundingClientRect(),
      home = () => {
        view.back(view0);
        inspect(city);
      },
      go = (i) => () => showChain(city, i, view0);
    lines.forEach((l, i) =>
      row(
        (i === at ? "▸ " : "") + name(l.from) + " → " + name(l.to),
        l.flow + " / " + l.cap + (full(l) ? " dolu" : ""),
      ),
    );
    const hub = from.type === "H" && from,
      sent =
        hub &&
        s.edges.reduce((v, l) => v + (l.from === hub.id ? l.flow : 0), 0);
    note.textContent = hub
      ? name(hub.id) +
        " tur başına " +
        sent +
        " / " +
        output(hub) +
        " paket dağıtıyor" +
        (sent >= output(hub) ? ", çıkışı dolu." : ".")
      : from.type === "P"
        ? name(from.id) +
          " tur başına " +
          from.rate +
          " paket üretiyor, deposunda " +
          from.stock +
          " paket var."
        : name(from.id) + " fabrikaya bağlı değil.";
    const last = at === lines.length - 1;
    modal(
      name(city.id) + " · " + (at + 1) + "/" + lines.length,
      body,
      [
        last ? ["Şehre dön", home] : ["Kaynağa doğru", go(at + 1)],
        ...(at ? [["Şehre doğru", go(at - 1)]] : []),
        ...(last ? [] : [["Kapat", home]]),
      ],
      "inspect pinned swap feed",
    );
    mark(
      [],
      s.nodes.filter((n) => n === city || lines.some((l) => l.from === n.id)),
      {
        path: [],
        own: e.path.slice(1, -1),
        flow: lines.toReversed().flatMap((l) => l.path),
      },
      lines.map((l) => node(l.from)),
    );
    routes = {
      paths: [[]],
      shown: e.path,
      by: (cell) => {
        const i = lines.findIndex((l) =>
          l.path.some((q) => String(q) === String(cell)),
        );
        if (i >= 0) showChain(city, i, view0);
      },
    };
    update();
    pin();
    // Only where the source is out of sight, and only when the player asks.
    const [x, y] = view.project(from.x, from.y);
    if (x < 8 || x > box.width - 8 || y < box.top || y > box.bottom) {
      const b = document.createElement("button");
      b.className = "diagnosis";
      b.textContent = name(from.id) + " ↗ göster";
      b.onclick = () => {
        view.show([from.x, from.y]);
        pin();
      };
      body.append(b);
    }
  }
  // Too little production behind this building, or nothing.
  function madeText(n, on = s) {
    const start = on.nodes.find((o) => o.id === n.id),
      [made, asked] = ["rate", "demand"].map((k) =>
        network(on, start).reduce((v, o) => v + o[k], 0),
      );
    return made < asked
      ? "Fabrikalar tur başına " +
          made +
          " paket üretiyor, " +
          asked +
          " gerekiyor."
      : "";
  }
  // The same line along another way: what it costs today, and apart from that
  // what a later line would cost then. One answer changes it.
  function showDetour(e, way, miss = "") {
    // A bare cell answers with the way through it. A closed one keeps this way.
    const by = (cell) => {
      const own = detour(s, e, cell);
      showDetour(e, own ?? way, own ? "" : "Bu kareden geçilemiyor. ");
    };
    if (!way) {
      modal(
        name(e.to) + " · kareye dokun",
        miss + "Haritada boş bir kare seç, yeni yol oradan geçsin.",
        [["Vazgeç", resume]],
        "inspect pinned detour",
      );
      onBoard(e);
      routes = { paths: [e.path, []], shown: e.path, by };
      return;
    }
    const { command, cost, refund, net, later, own, free, gate, shut } = way,
      lack = net - s.credits,
      body = document.createElement("div"),
      box = document.createElement("div"),
      note = document.createElement("div"),
      row = (label, value) => {
        const el = document.createElement("div"),
          b = document.createElement("b");
        b.textContent = value;
        el.append(label + " ", b);
        box.append(el);
      };
    box.className = "offer";
    row("Yeni yol", "−" + cost);
    row("Eski yolun iadesi", "+" + refund);
    row("Bugünkü fark", net > 0 ? "−" + net : net < 0 ? "+" + -net : "0");
    row(
      "Kredin",
      s.credits + (lack > 0 ? " · " + lack + " eksik" : " → " + -lack),
    );
    const stars = [s.spent, s.spent + net].map((v) => starsFor(s.level, v));
    if (stars[0] !== stars[1])
      row("Yıldız", stars.map((v) => "★".repeat(v)).join(" → "));
    // The later saving is only real for a player who builds that line as well.
    note.textContent =
      miss +
      (!later
        ? "Sonraki hatların tahmini maliyeti aynı."
        : later.cost === null
          ? name(later.id) +
            (later.second ? " için ikinci hatta" : " hattına") +
            " yer kalmaz."
          : "Tahmin: " +
            (later.stage > s.stage ? later.stage + 1 + ". aşamada " : "") +
            name(later.id) +
            (later.second ? " için ikinci hat " : " hattı ") +
            later.was +
            " → " +
            later.cost +
            " kredi.\nOnu da kurarsan toplam " +
            (later.total
              ? Math.abs(later.total) +
                " kredi daha " +
                (later.total < 0 ? "ucuz." : "pahalı.")
              : "aynı."));
    body.append(box, note);
    modal(
      name(e.to) + " · kareye dokun",
      body,
      [
        [
          "Yolu değiştir · " +
            (net > 0 ? "−" + net : net < 0 ? "+" + -net : 0) +
            " kredi",
          () => {
            ui.mode = "build";
            send(command);
            if (later?.path) offerLater(command, later);
          },
          lack > 0,
        ],
        ...takeBack(e),
        ["Vazgeç", resume],
      ],
      "inspect pinned detour",
    );
    const { from, to, path } = way;
    onBoard(e, {
      from,
      to,
      path,
      own,
      free,
      gate,
      shut,
      ok: true,
      solid: true,
      fade: e.id,
      via: way.cell,
      later: later?.path,
    });
    routes = {
      paths: [e.path, path],
      shown: path,
      go: () => inspectLine(e),
      by,
    };
  }
  const apart = (path, from) => {
    const taken = from.map(String);
    return path.filter((p) => !taken.includes(String(p)));
  };
  // Level 1: the second city can be fed from the hub or straight from the factory.
  // Both ways carry their whole price, neither is called the right one, and only
  // the shown line is paid here. The upgrade is asked for apart from it.
  function showWays(city, at = 0) {
    const all = twoWays(s, city),
      ways = all.filter((w) => w.line);
    if (!ways.length) {
      inspect(city);
      return;
    }
    const { from, line, cost, upgrade, total } = ways[at],
      other = ways[1 - at],
      shut = all.find((w) => !w.line),
      left = s.credits - cost,
      hub = from.type === "H",
      { body, row, note } = sheet();
    row(name(from.id) + " → " + name(city.id), cost + " kredi");
    if (upgrade) {
      row("Merkezi yükselt", upgrade + " kredi");
      row("Toplam", total + " kredi");
    }
    row(
      "Kredin",
      s.credits +
        (left < 0 ? "" : " → " + (left < upgrade ? left : s.credits - total)),
    );
    if (left < 0) row("Eksik", -left + " kredi");
    note.textContent = [
      left >= 0 && left < upgrade
        ? "Yükseltme için " + (upgrade - left) + " kredi eksik kalır."
        : upgrade
          ? "Önce hattı kur. İki şehre de paket yetişmesi için merkezi yükselt."
          : hub
            ? "Merkezin dağıtımı iki şehre de yeter."
            : "Merkezin yükü artmaz, yükseltme gerekmez.",
      shut &&
        ({
          dry: "Merkeze henüz paket gelmiyor.",
          ports: name(shut.from.id) + " iki hat çıkarıyor, yer kalmadı.",
        }[shut.why] ??
          name(shut.from.id) +
            " ile " +
            name(city.id) +
            " arasında yol kapalı."),
    ]
      .filter(Boolean)
      .join(" ");
    modal(
      name(city.id) + " hattı",
      body,
      [
        [
          "Hat kur\u00a0· " + cost + "\u00a0kredi",
          () => {
            ui.mode = "build";
            send(line);
            // The upgrade gets its own answer. Closing it keeps the line.
            if (upgrade && s.edges.at(-1)?.to === city.id)
              inspect(node(from.id));
          },
          left < 0,
        ],
        ...(other
          ? [
              [
                (hub ? "Fabrikayı gör" : "Merkezi gör") +
                  " " +
                  other.total +
                  "\u00a0kredi",
                () => showWays(city, 1 - at),
              ],
            ]
          : []),
        ["Vazgeç", resume],
      ],
      "inspect pinned detour swap plans",
    );
    mark([], [city, ...ways.map((w) => w.from)], {
      path: line.path,
      ok: true,
      solid: true,
      own: [],
      other: other && apart(other.line.path, line.path),
    });
    pin();
    if (other)
      routes = {
        paths: ways.map((w) => w.line.path),
        shown: line.path,
        go: () => showWays(city, 1 - at),
      };
  }
  // The next demand of level 3 on the board, fed by the building that was picked or
  // by the other one. Only a look: that city cannot be connected yet.
  function showNext(from, plans = nextFeeds(s)) {
    const at = Math.max(
        0,
        plans.findIndex((p) => p.from === from),
      ),
      plan = plans[at],
      other = plans[1 - at],
      { to, path, cost, stage, cities, later } = plan,
      short = cities.filter((c) => c.delivered < c.need),
      shut = later.filter((c) => !c.linked),
      { body, row, note } = sheet(),
      go = () => showNext(other.from, plans);
    row(name(plan.from) + " → " + name(to), cost + " kredi");
    note.textContent =
      (short.length
        ? "10 turda " +
          short
            .map((c) => name(c.id) + " " + c.delivered + "/" + c.need)
            .join(", ") +
          " paket alır."
        : "Bütün şehirler istediğini alır.") +
      (shut.length
        ? " Sonra " +
          shut.map((c) => name(c.id)).join(", ") +
          " için hat kalmaz."
        : "") +
      " Bugün ödenmez.";
    modal(
      stage + 1 + ". aşama · " + name(to) + " açılınca",
      body,
      [
        ...(other ? [[name(other.from) + " ile dene", go]] : []),
        ["Kapat", resume],
      ],
      "inspect pinned detour swap",
    );
    mark(
      [],
      s.nodes.filter(
        (n) =>
          plans.some((p) => p.from === n.id) ||
          n.demand ||
          n.id === to ||
          shut.some((c) => c.id === n.id),
      ),
      { path, ok: true, solid: true, own: [], other: other?.path },
      [node(plan.from)],
    );
    effects = new Map(short.map((c) => [c.id, c.delivered - c.need]));
    soon = new Set(shut.map((c) => c.id));
    update();
    pin();
    if (other) feeds = { makers: [node(other.from)], branch: () => follow(go) };
  }
  // The rows and the note of a card that compares two ways.
  function sheet() {
    const body = document.createElement("div"),
      box = document.createElement("div"),
      note = document.createElement("div");
    box.className = "offer flat";
    body.append(box, note);
    return {
      body,
      note,
      row: (label, value) => {
        const el = document.createElement("div"),
          b = document.createElement("b");
        b.textContent = value;
        el.append(label + " ", b);
        box.append(el);
      },
    };
  }
  // Level 7: the given line stays or its source changes, both up to the first line
  // of the waiting city. Level 2: the earlier line stays or is drawn again. The chosen way is marked, the other one dotted, and that
  // city's line is dashed. Only the first step is paid, and none by looking.
  // On level 7 a free cell leads the waiting city's line of this plan through it, and
  // a cell of that line is left free. Both plans keep what was picked for them.
  function showPlans(e, two, at = 0, picks = [], miss = "") {
    const { city, plans, gets, later, refund } = two,
      { steps, total, left } = plans[at],
      other = plans[1 - at],
      [first] = steps,
      upgrade = steps.find((c) => c.type === "UPGRADE_HUB"),
      last = steps.at(-1),
      { body, row, note } = sheet(),
      again = first.type === "REROUTE_EDGE" && first.from === e.from,
      redrawn = plans[1].steps[0].from === e.from,
      mine = later[at],
      theirs = later[1 - at];
    // The board needs the room here, because its cells can be picked.
    const brief = s.levelId === "rewire" && steps.length > 1;
    for (const c of steps)
      if (brief) row(name(c.to), c.cost);
      else
        row(
          c.type === "UPGRADE_HUB"
            ? name(c.id) + " yükseltmesi"
            : name(c.to) + (again && c === first ? " yeni yolu" : " hattı"),
          (again && c === first ? c.cost + refund : c.cost) + " kredi",
        );
    if (at && refund)
      row(again ? "Eski yolun iadesi" : "İade düşüldü", "+" + refund);
    if (steps.length > 1) row("Toplam", total + " kredi");
    row("Kredin", s.credits + (left < 0 ? "" : " → " + left));
    if (left < 0) row("Eksik", -left + " kredi");
    const stars = [other, plans[at]].map((p) =>
      starsFor(s.level, s.spent + p.total),
    );
    if (redrawn && stars[0] !== stars[1]) row("Yıldız", "★".repeat(stars[1]));
    const pick = picks[at],
      by =
        s.levelId === "rewire" &&
        ((cell) => {
          const same = String(pick?.cell) === String(cell),
            free = last.path.some((p) => String(p) === String(cell)),
            wish = [...picks];
          wish[at] = same ? null : { cell, free };
          const then = twoPlans(s, e, wish);
          showPlans(
            e,
            then ?? two,
            at,
            then ? wish : picks,
            then ? "" : "Bu kareyle yol çıkmıyor. Önceki yol seçili. ",
          );
        });
    note.textContent = redrawn
      ? at
        ? "Bu plan " + (other.total - total) + " kredi daha ucuz."
        : "Kurduğun hatların hiçbiri değişmez."
      : gets
        ? "10 turda " +
          name(gets[at].id) +
          " " +
          gets[at].delivered +
          " paket alır, diğer planda " +
          gets[1 - at].delivered +
          "."
        : mine
          ? mine.stage +
            1 +
            ". aşamada " +
            lineText(s, mine, " hattı ") +
            (theirs.cost === null
              ? ", diğer planda yok."
              : ", diğer planda " + theirs.cost + ".")
          : "Teslimat ve sonraki hatlar aynı.";
    if (s.levelId === "rewire") {
      // The same ten turns as for two plans of hubs.
      const [mine, theirs] = [plans[at], plans[1 - at]].map((p) =>
          playPlan(s, p.steps),
        ),
        text = !gets && mine && theirs && swing(s, theirs, mine).text;
      if (text) note.append(" 10 turda " + text);
    }
    note.prepend(miss, brief && !refund ? "Eski hat iadesiz. " : "");
    const draw = () => ui.startLine(node(last.from), node(city), null, pick);
    const next = () => {
      if (!upgrade) return draw();
      modal(
        name(upgrade.id) + " kapasitesi",
        name(city) +
          " için önce merkezi yükselt. Hat için ayrıca " +
          last.cost +
          " kredi ödeyeceksin.",
        [
          [
            "Yükselt · " + upgrade.cost + "\u00a0kredi",
            () => {
              send(upgrade);
              if (node(upgrade.id).upgraded) draw();
            },
          ],
          ["Vazgeç", resume],
        ],
      );
    };
    modal(
      redrawn
        ? at
          ? "Yolu yeniden çiz"
          : "Yolu koru"
        : at
          ? "Kaynağı değiştir"
          : "Hattı koru",
      body,
      [
        [
          at
            ? "Değiştir" +
              "\u00a0· " +
              (first.cost < 0 ? "+" + -first.cost : first.cost) +
              "\u00a0kredi"
            : upgrade
              ? "Yükseltmeyi gör"
              : "Hattı gör · " + last.cost + "\u00a0kredi",
          () => {
            ui.mode = "build";
            if (at) {
              send(first);
              if (String(s.edges.at(-1)?.path) !== String(first.path)) return;
              if (mine?.cost < theirs?.cost)
                ui.leave(mine.id, first.path, mine.path.length, e.path);
            }
            // The waiting city gets its own answer and its own price.
            next();
          },
          left < 0,
        ],
        [
          (redrawn ? "Diğer planı gör " : "Diğer plan ") +
            other.total +
            "\u00a0kredi",
          () => showPlans(e, two, 1 - at, picks),
        ],
        ["Vazgeç", resume],
      ],
      "inspect pinned detour swap plans",
    );
    const way = plans[1].steps[0].path,
      paths = [e.path, way];
    // The ends of what may be built stay in sight, not the source of today.
    mark(
      [],
      s.nodes.filter((n) =>
        [city, e.to, last.from, plans[1].steps[0].from].includes(n.id),
      ),
      {
        ...(at
          ? { path: way, ok: true, solid: true, fade: e.id }
          : { path: [] }),
        own: apart(paths[at], paths[1 - at]),
        other: apart(paths[1 - at], paths[at]),
        later: last.path,
        ...(pick && { [pick.free ? "spare" : "via"]: pick.cell }),
      },
    );
    pin();
    routes = {
      paths,
      shown: paths[at],
      go: () => showPlans(e, two, 1 - at, picks),
      by,
    };
  }
  // Level 7: the line to İstanbul stays, or it is cut for its exit. The next line to
  // the waiting city, what İstanbul gets and what is left for İzmit change with it.
  // A tap on the old line goes from one to the other.
  function showCut(e, at = 0, both = cutPlans(s, e)) {
    const { waits, plans } = both,
      { line, cost, gets, later } = plans[at],
      other = plans[1 - at],
      { body, row, note } = sheet(),
      go = () => showCut(e, 1 - at, both),
      // The cut city may be fed from the other hub instead of losing its cubes.
      fed = at && reroute(s, e),
      left = s.credits - cost;
    row(name(line.from) + " → " + name(waits.id), line.cost + " kredi");
    if (at)
      row(
        "Hazır hattın iadesi",
        cost < line.cost ? "+" + (line.cost - cost) : "yok",
      );
    row(
      "Kredin",
      s.credits + (left < 0 ? " · " + -left + " eksik" : " → " + left),
    );
    note.textContent =
      name(e.to) +
      (gets.delivered < other.gets.delivered
        ? " 10 turda " +
          (other.gets.delivered - gets.delivered) +
          " paket kaybeder."
        : " 10 turda " +
          gets.delivered +
          "/" +
          gets.need +
          " paket almaya devam eder.") +
      (later
        ? " Sonra " +
          name(later.id) +
          (later.cost === null
            ? " için yol kalmaz."
            : " hattı " +
              later.cost +
              " kredi" +
              (other.later?.cost && other.later.cost !== later.cost
                ? ", diğerinde " + other.later.cost
                : "") +
              ".")
        : "");
    modal(
      at ? name(e.to) + " hattı kesilirse" : name(e.to) + " korunursa",
      body,
      [
        // What costs a city its cubes is never the first answer.
        ...(at ? [["Koruyarak dene", go]] : []),
        [
          at ? "Silmeye geç" : "Hattı gör · " + line.cost + "\u00a0kredi",
          () => {
            if (at) return remove(e, { line });
            ui.mode = "build";
            guarded = e.id;
            ui.startLine(node(line.from), waits);
          },
          left < 0,
        ],
        ...(at ? [] : [["Keserek dene", go]]),
        ...(fed ? [["Alternatifi gör", () => showOther(e, fed, s.stage)]] : []),
        ["Kapat", resume],
      ],
      "inspect pinned detour swap",
    );
    mark(
      [],
      s.nodes.filter(
        (n) => n.demand || n.id === line.from || n.id === later?.id,
      ),
      {
        path: line.path,
        ok: true,
        solid: true,
        own: at ? [] : e.path.slice(1, -1),
        fade: at ? e.id : null,
        later: later?.path,
      },
      [node(e.to)],
    );
    takes = new Map([[e.to, gets.delivered + "/" + gets.need]]);
    update();
    pin();
    routes = { paths: [e.path, line.path], shown: line.path, go };
  }
  // The line that was measured with the new way can be looked at next. A closed
  // city only gets the stage it opens in. Nothing is built by itself.
  function offerLater({ path }, later) {
    if (!later || !s.edges.some((e) => String(e.path) === String(path))) return;
    const { id, path: way } = later,
      from = s.nodes.find((n) => String([n.x, n.y]) === String(way[0])).id,
      open = s.nodes.find((n) => n.id === id).active,
      line = { type: "BUILD_EDGE", from, to: id, path: way },
      { ok, reasonKey } = validateCommand(s, line);
    if (
      open &&
      !(
        (ok || reasonKey === "funds") &&
        String(route(s, from, id)) === String(way)
      )
    )
      return;
    onward = { from, to: id, next: s.nextId, turn: s.undo, later, open };
    guide();
  }
  const without = (e) => s.edges.filter((o) => o !== e);
  function inspectLine(e) {
    const way = detour(s, e),
      two = twoPlans(s, e),
      cuts = cutPlans(s, e),
      actions = [
        ...(two ? [["İki planı gör", () => showPlans(e, two)]] : []),
        ...(cuts
          ? [["Keserek dene", () => showCut(e, 1, cuts)]]
          : intro || endless
            ? []
            : [
                [
                  "Silmeden dene",
                  () => showTrial(s.stage + Number(!!s.notice), e),
                ],
              ]),
        ...(canRedraw(s, e)
          ? [["Yolu değiştir", () => showDetour(e, way)]]
          : []),
        ...(s.levelId === "rewire" &&
        !e.cost &&
        !s.completed &&
        node(e.to).type === "C"
          ? [
              [
                guarded === e.id ? "Korumayı kaldır" : "Bu hattı koru",
                () => {
                  guarded = guarded === e.id ? null : e.id;
                  resume();
                },
              ],
            ]
          : []),
        ["Kapat", resume],
      ],
      body = document.createElement("div");
    const why = reason(
      s.nodes.find((n) => n.id === e.to),
      true,
      endless && !e.wide,
    );
    body.append(
      figures([
        ["Ortalama", mean([e]), "paket/tur"],
        ["Kapasite", e.cap, "paket/tur"],
        ["Maliyet", e.cost || "Hazır", e.cost ? "kredi" : "iadesiz"],
      ]),
    );
    span(body, "Ortalama", [e]);
    if (why) warning(body, why);
    body.append("Hat uzunluğu · " + (e.path.length - 1) + " adım");
    // A bridge has two lines. The one tapped first leads to the other one.
    const [cross] = endless ? bridgeCells({ edges: without(e) }, e.path) : [],
      twin = cross && edgesAt(cross).find((o) => o !== e);
    if (twin) {
      const under = s.edges.indexOf(twin) < s.edges.indexOf(e);
      body.append(" · Köprüde paketler karışmaz");
      actions.splice(-1, 0, [
        under ? "Alttaki hat" : "Üstteki hat",
        () => inspectLine(twin),
      ]);
    }
    if (endless && !e.wide) {
      const lack = e.cost - s.credits,
        { box, helps, hub } = widenOffer(e);
      if (hub)
        actions.splice(-1, 0, [
          name(hub.id) + "\u00a0· İncele",
          () => inspect(hub),
        ]);
      // What paying brings comes first, the state of the line after it.
      body.prepend(box);
      actions.splice(lack > 0 || !helps ? 1 : 0, 0, [
        "Hattı genişlet · " + e.cost + " kredi",
        () => {
          ui.mode = "build";
          send({ type: "WIDEN_LINE", id: e.id });
        },
        lack > 0,
      ]);
    }
    // The other way to bring more, first where a wider line would not help.
    const [feed] = feedAction(node(e.to));
    if (feed) {
      const at = actions.findIndex(([text]) => text === "Kapat"),
        [close] = actions.splice(at, 1);
      actions.splice(at && actions.length, 0, feed);
      actions.push(close);
    }
    modal(
      name(e.from) + " → " + name(e.to),
      body,
      actions,
      "inspect pinned" + (feed && actions.length < 4 ? " swap" : ""),
    );
    onBoard(e, {
      path: [],
      own: e.path.slice(1, -1),
      flow: e.path,
      other: way?.own ?? (two && apart(two.plans[1].steps[0].path, e.path)),
    });
    if (two)
      routes = {
        paths: [e.path, two.plans[1].steps[0].path],
        shown: e.path,
        go: () => showPlans(e, two, 1),
      };
    if (way)
      routes = {
        paths: [e.path, way.path],
        shown: e.path,
        go: () => showDetour(e, way),
      };
  }
  function future(n) {
    const week = opensAt(s, n),
      stage = s.level.stages[week - 1],
      factory = n.type === "P";
    return (
      kindNames[n.kind] +
      (factory ? " fabrika" : " şehir") +
      " " +
      week +
      ". haftada açılacak.\nTur başına " +
      (factory
        ? rateOf(stage, n) + " paket üretecek."
        : stage.demand[n.id] + " paket isteyecek.")
    );
  }
  // A city of the endless map: what came and what it asked for, and one step to
  // the line that is missing or too small.
  function inspectCity(n) {
    const incoming = s.edges.filter((e) => e.to === n.id),
      body = document.createElement("div"),
      actions = [];
    // A hub without cubes needs a line first, not the city behind it.
    const dry = !supplied(s).has(n.id) && incoming[0],
      target = dry ? dry.from : n.id,
      short = n.unmet > 0 && !s.edited && s.bottleneck && shortageOf(s, n),
      // Only a line whose second lane would really bring this city more.
      narrow =
        short &&
        short.cause === n &&
        incoming.find((e) => {
          if (e.wide) return false;
          const { fullSample, now, then } = trialWiden(s, e.id),
            of = (t) => t.cities.find((c) => c.id === n.id).delivered;
          return fullSample && of(then) > of(now);
        }),
      hub = short && short.cause.type === "H" && short.cause;
    let help =
      (dry || !incoming.length || (short && incoming.length < 2)) &&
      feeder(s, target);
    // Another line into a short network must come from one with cubes to spare.
    // One step at a time: a line that is worth widening comes first.
    if (help && ((short && !help.rich) || narrow)) help = null;
    const tag = document.createElement("small"),
      feed = feedAction(n);
    tag.className = "flowing";
    tag.textContent = flowText(n);
    body.append(headline(n), tag, cityFigures(n));
    const text = [];
    // With a line already, the next one is looked at before it is paid.
    if (feed.length && incoming.length) help = null;
    if (dry) text.push(name(target) + " fabrikaya bağlı değil.");
    else if (!incoming.length) text.push("Henüz bir hat gelmiyor.");
    else if (short && !hub)
      text.push(
        short.cause !== n
          ? explain(s, short).title + "."
          : madeText(n) ||
              (feed.length
                ? ""
                : "Gelen hatlar tur başına en çok " +
                  short.gives +
                  " paket taşıyor."),
      );
    else if (hub)
      text.push(
        name(hub.id) +
          " tur başına en çok " +
          output(hub) +
          " paket dağıtıyor.",
      );
    const low = waiting(s).find((c) => c.id === n.id);
    if (low?.critical)
      text.push(
        "Böyle sürerse yaklaşık " +
          patienceOf(low) +
          " sn dayanır. Paket geldikçe süre uzar.",
      );
    else if (!low && n.wait > rules.patience / 4)
      text.push("Bekleme azalıyor.");
    if (help) {
      const lack = help.cost - s.credits,
        cross = bridgeCells(s, help.line.path).length;
      text.push(
        name(help.line.from) +
          " → " +
          name(target) +
          " " +
          help.cost +
          " kredi." +
          (lack > 0
            ? " " + lack + " kredi eksik."
            : " Kurarsan " + -lack + " kredin kalır."),
      );
      actions.push([
        cross ? "Köprülü yolu gör" : "Hat kur · " + help.cost + " kredi",
        () => {
          ui.mode = "build";
          if (!cross) return send(help.line);
          resume();
          ui.startLine(
            s.nodes.find((o) => o.id === help.line.from),
            s.nodes.find((o) => o.id === target),
          );
        },
        lack > 0,
      ]);
    } else if (dry || !incoming.length)
      text.push(
        supplier(
          s,
          s.nodes.find((o) => o.id === target),
        )
          ? "Uygun hat bulunamadı. Fabrika çıkışlarını ve boş kareleri kontrol et."
          : "Boşta " +
              kindNames[n.kind].toLowerCase() +
              " çıkış yok. Merkez paket üretmez, önce bir hattı sil.",
      );
    if (hub && !hub.upgraded)
      actions.unshift([name(hub.id) + "\u00a0· İncele", () => inspect(hub)]);
    if (narrow) actions.unshift(["Hattı incele", () => inspectLine(narrow)]);
    if (last && (last.id === n.id || last.less.includes(n.id)))
      text.push(last.note);
    if (text[0] === "") text.shift();
    if (wantsLine(n) && incoming.length && !feed.length)
      text.push("İkinci hat kurulamıyor. " + noLine(s, n));
    // The lines behind it, one by one up to the factory.
    const walk = incoming.length && !dry && (() => showChain(n));
    if (walk && !text.length && feed.length) feed.push(["Kaynağa git", walk]);
    if (text.length)
      warning(body, text.shift(), n, !help && !narrow && short?.cause, walk);
    body.append(text.join("\n"));
    // A narrow line is widened first. A hub would not make it carry more.
    if (!narrow && (!incoming.length || n.unmet > 0 || wantsLine(n)))
      feed.push(...hubFor(n));
    actions.push(...feed, ["Kapat", resume]);
    modal(name(n.id), body, actions, "inspect pinned");
    anchor = n;
    const pair =
      help &&
      [target, help.line.from].map((id) => s.nodes.find((o) => o.id === id));
    if (narrow) onBoard(narrow);
    else if (pair)
      mark(
        [],
        [n, ...pair],
        { ...help.line, ok: help.cost <= s.credits },
        pair,
      );
    pin(n);
  }
  // With a cause elsewhere on the board, a tap marks it and the lines between.
  // The mark goes with the panel.
  function warning(body, text, n, cause, walk) {
    const note = document.createElement(cause ? "button" : "div");
    note.className = "diagnosis";
    note.textContent = text.trim();
    if (cause) {
      const hint = document.createElement("small");
      hint.textContent = "Haritada göster";
      note.append(hint);
      note.onclick = () => {
        if (walk) return follow(walk);
        const chain = [n, ...upstream(s, n.id)],
          has = (id) => chain.some((o) => o.id === id),
          own = s.edges
            .filter(
              (e) =>
                has(e.to) &&
                (cause === n ? e.to === n.id : e.from === cause.id),
            )
            .flatMap((e) => e.path.slice(1, -1));
        anchor = n;
        mark([], [n, cause], { path: [], own }, [cause]);
        view.play(cause.id);
        pin(n);
      };
    }
    body.append(note);
  }
  function cityFigures(n) {
    const count = s.history.length,
      known = countable(s);
    const row = figures([
      ["Talep", n.demand, "paket/tur"],
      [
        "Gelen",
        known ? arrived(s, n) + " / " + count * n.demand : "—",
        known ? "son " + count + " tur" : "ölçüm yok",
      ],
      ["Depo", n.stock + " / " + n.cap, "paket"],
    ]);
    // Cubes in store can cover a thin flow for a while. That is no shortage yet.
    const came = arrived(s, n) / count,
      thin = known && came < n.demand,
      covered = thin && !n.unmet && n.stock > 0;
    if (thin && !covered) row.classList.add("shortage");
    const box = document.createDocumentFragment();
    box.append(row);
    if (covered) {
      const note = document.createElement("small");
      note.className = "span";
      note.textContent =
        "Eksiği depo karşılıyor, yaklaşık " +
        Math.max(1, Math.floor(n.stock / (n.demand - came))) +
        " tur daha yeter.";
      box.append(note);
    }
    return box;
  }
  // The first line of a card: what is missing and which line it comes by, or
  // how full a hub is.
  function headline(n) {
    const into = s.edges.filter((e) => e.to === n.id),
      line = document.createElement("strong"),
      flows = s.tick && !s.edited,
      out = (id) =>
        s.edges.reduce((v, e) => v + (e.from === id ? e.flow : 0), 0),
      full = (o) => flows && o.type === "H" && out(o.id) >= output(o);
    line.className = "headline";
    if (n.type === "C") {
      // One good turn between two bad ones is no end of a shortage.
      const count = s.history.length,
        gone = countable(s) ? count * n.demand - arrived(s, n) : 0,
        many = gone > n.unmet && !n.stock,
        lack = many ? gone : s.tick ? n.unmet : into.length ? 0 : n.demand,
        [e] = into;
      // Only what the last turn proves. With two lines both are just named.
      const by = !e
        ? "hat yok"
        : lack && flows && into.length === 1
          ? full(node(e.from))
            ? name(e.from) + " dolu"
            : e.flow
              ? name(e.from) + " hattı " + e.flow + "\u00a0/\u00a0" + e.cap
              : name(e.from) + " paket göndermiyor"
          : into.map((o) => name(o.from)).join(" ve ") + " hattı";
      line.classList.toggle("lack", !!lack || !e);
      line.textContent =
        (lack
          ? (many ? count + " turda " : "") + lack + " paket eksik · "
          : !e
            ? "Şimdilik depodan · "
            : flows
              ? "Eksik yok · "
              : "") + by;
    } else {
      line.classList.toggle("lack", !!full(n));
      line.textContent =
        (full(n) ? "Dolu · " : "") +
        "tur başına " +
        (flows ? out(n.id) + "\u00a0/\u00a0" : "en çok ") +
        output(n) +
        " paket";
    }
    return line;
  }
  // A building of a timed level. Another choice opens the same card again.
  function showTimed(n, part) {
    const { box, action } = timedCard(
      s,
      n,
      (command, other) =>
        command ? (send(command), guide()) : follow(() => showTimed(n, other)),
      part,
    );
    modal(
      name(n.id),
      box,
      [
        ...(action ? [action] : []),
        [action ? "Vazgeç" : "Kapat", resume],
        ...(n.store
          ? [
              [
                "Kaldır",
                () => {
                  send({ type: "REMOVE_HUB", id: n.id });
                },
                !validateCommand(s, { type: "REMOVE_HUB", id: n.id }).ok,
              ],
            ]
          : []),
      ],
      "inspect pinned",
    );
    anchor = n;
  }
  function inspect(n, e) {
    if (!n) {
      inspectLine(e);
      return;
    }
    follows = null;
    if (n.active && n.type === "C" && !s.completed) {
      const behind = [n, ...upstream(s, n.id)];
      follows = n;
      view.trace(
        s.edges.filter((o) => behind.includes(node(o.to))).map((o) => o.id),
      );
    }
    if (s.level.timed) return showTimed(n);
    if (endless && n.type === "C" && n.active) {
      inspectCity(n);
      return;
    }
    const found = movesFor(n);
    if (found.length) return showMoves(n, found);
    if (
      n.active &&
      [narrowCity(s), doubleCity(s)].includes(n) &&
      strain(s, n)
    ) {
      // The stores have moved on since the last look.
      ways = {};
      const plans = rescues(n);
      if (plans.length) return showSources(n, plans);
    }
    const actions = [],
      short = shortNow(s),
      // Another way out of a full hub, only while it is the measured cause.
      direct =
        n.type === "H" && !endless && short?.cause === n
          ? directLines(s, n)
          : [],
      offer = n.type === "H" && !n.upgraded && upgradeOffer(n, direct);
    if (endless && n.type === "H") actions.push(...shareAction(n));
    const exits = 2 - s.edges.filter((e) => e.from === n.id).length;
    if (n.active && n.type === "C") actions.push(...sources(n));
    // A city that no line can reach yet says why, and what could be changed.
    const block =
        n.active &&
        n.type === "C" &&
        s.levelId === "double-demand" &&
        !s.edges.some((e) => e.to === n.id) &&
        blockade(s, n),
      plans = block ? rescues(n) : [],
      // Level 6: what the network keeps up, not what the store still covers.
      thin = n.active && n.type === "C" ? strain(s, n) : undefined;
    if (thin) actions.splice(0, actions.length, ...relieve(n, thin));
    // It gets enough itself, but another city pays for that.
    else if (short && n === doubleCity(s))
      actions.splice(0, actions.length, ...relieve(n, short));
    if (plans[0]?.cut)
      actions.unshift(["Hattı göster", () => showRescue(n, plans)]);
    if (twoWays(s, n).some((w) => w.line))
      actions.unshift(["İki yolu gör", () => showWays(n)]);
    // The last city of level 2, where an earlier line can be drawn again.
    const again = n.type === "C" ? redraw(s, n) : undefined;
    if (again?.plans)
      actions.unshift(["İki yolu gör", () => showPlans(again.edge, again)]);
    if (openPair(s).includes(n))
      actions.unshift(["İki hattı planla", () => showPair(n.id)]);
    const supply = n.active && n.type === "C" && supplyOf(n),
      feeding = s.edges.filter((e) => e.to === n.id);
    if (
      n.active &&
      n.type === "C" &&
      changeFeed(s, n, s.stage + Number(!!s.notice)).length > 1
    )
      actions.push([
        feeding.length ? "Başka kaynağı dene" : "Kaynağı haritada seç",
        () => showSource(n, supply?.other?.line.from),
      ]);
    else if (supply?.other)
      actions.push([
        "Başka kaynağı dene",
        () =>
          showOther(
            supply.cut,
            supply.other,
            s.stage + Number(!!s.notice),
            "geç",
          ),
      ]);
    if (n.type === "C" && (!feeding.length || n.unmet > 0))
      actions.push(...hubFor(n));
    if (n.active && n.type !== "C") {
      // A full hub is relieved by a factory, not by one more line of its own.
      const from = short?.cause === n && spare(s, short),
        hub = offer ? n : null;
      if (direct.length === 1) actions.push(drawTo(direct[0], n));
      else if (from)
        actions.push(draw(from, name(from.id) + " ile hat çiz", hub));
      else if (exits > 0) actions.push(draw(n, "Hat çiz", hub));
    }
    // Two ways that both bring something look alike. The player weighs them.
    const pair =
      actions.length > 0 &&
      offer &&
      offer.helps &&
      offer.cost <= s.credits &&
      short?.cause.type !== "P" &&
      !(offer.ways.length === 1 && offer.ways[0].total <= 0);
    if (offer) {
      const upgrade = [
        "Yükselt · " + offer.cost + " kredi",
        () => {
          ui.mode = "build";
          send({ type: "UPGRADE_HUB", id: n.id });
        },
        offer.cost > s.credits,
      ];
      // First only when it is affordable and brings something.
      if (upgrade[2] || !offer.helps || (short && short.cause.type === "P"))
        actions.push(upgrade);
      else actions.unshift(upgrade);
    }
    const ahead = n.active && n.type !== "C" ? nextFeeds(s) : [];
    if (ahead.some((p) => p.from === n.id))
      actions.push(["Sonraki talebi gör", () => showNext(n.id, ahead)]);
    if (n.active && n.type === "P" && bigger(n) > n.rate)
      actions.push(["Büyüdüğünde", () => showGrown(n)]);
    if (movable(n.id))
      actions.push([
        "Taşı",
        () => {
          ui.mode = "hub";
          moving = n.id;
          view.away(n.id);
          resume();
        },
      ]);
    if (n.built && validateCommand(s, { type: "REMOVE_HUB", id: n.id }).ok)
      actions.push([
        "Merkezi kaldır",
        () => send({ type: "REMOVE_HUB", id: n.id }),
      ]);
    actions.push(["Kapat", resume]);
    // An upgrade that brings nothing is never the highlighted choice.
    if (offer && !offer.helps && actions[0][0].startsWith("Yükselt"))
      actions.push(actions.shift());
    const incoming = s.edges.filter((edge) => edge.to === n.id),
      outgoing = s.edges.filter((edge) => edge.from === n.id),
      kind = kindNames[kindOf(s, n)],
      next = !intro && !endless && s.level.stages[s.stage + 1],
      lines = [];
    if (endless)
      lines.push(
        {
          P: kind + " şehirler için paket üretir.",
          H: kind ? kind + " paket dağıtır." : "Rengini ilk hattı belirler.",
          C: kind + " paket bekler.",
        }[n.type],
      );
    const count = s.history.length;
    const body = document.createElement("div");
    if (n.active) {
      if (n.type === "C") {
        body.append(headline(n), cityFigures(n));
        if (incoming.length > 1 && countable(s) && !supply)
          lines.push(
            incoming
              .map((e) => name(e.from) + " · " + arrived(s, n, [e]) + " paket")
              .join("   "),
          );
      } else {
        // The way out comes before the numbers behind it.
        if (n.type === "H") body.append(headline(n));
        if (offer) body.append(offer.box);
        body.append(
          figures([
            n.type === "P"
              ? ["Üretim sınırı", n.rate, "paket/tur"]
              : ["Gelen", mean(incoming), "paket/tur"],
            ["Giden", mean(outgoing), "paket/tur"],
            n.type === "P"
              ? ["Boş çıkış", exits + " / 2", "hat"]
              : ["Kapasite", output(n), "paket/tur"],
          ]),
        );
        if (incoming.length || outgoing.length)
          span(body, n.type === "P" ? "Giden" : "Gelen ve giden", [
            ...incoming,
            ...outgoing,
          ]);
      }
    }
    // The offer above already counts what the cities would gain.
    if (short?.cause === n && !offer)
      for (const city of network(s, n))
        if (city.unmet && arrived(s, city) < count * city.demand)
          lines.unshift(
            "Son " +
              count +
              " turda " +
              name(city.id) +
              " için gereken " +
              count * city.demand +
              " paketin " +
              arrived(s, city) +
              " tanesi geldi.",
          );
    if (last && (last.id === n.id || last.less.includes(n.id)))
      lines.push(last.note);
    // Which of its two exits gives less than its city asks for. A factory shows
    // the same, so a thin line is not taken for thin production.
    if (endless && n.type !== "C" && s.tick)
      for (const e of outgoing) {
        const to = node(e.to),
          lack = to.unmet;
        lines.push(
          name(to.id) +
            " çıkışı · " +
            e.flow +
            " / " +
            e.cap +
            (lack ? ", " + lack + " paket eksik" : ""),
        );
      }
    if (n.type !== "C" && !outgoing.length) lines.push("Çıkış hattı yok.");
    if (n.type !== "P" && !incoming.length && !block)
      lines.push(
        again?.why === "cross"
          ? name(again.edge.to) +
              " hattının ucuz yolu, " +
              name(again.wall.from) +
              " → " +
              name(again.wall.to) +
              " hattıyla kesişiyor."
          : again?.why === "path"
            ? "Açık yol yok. " +
              name(again.edge.to) +
              " hattının yolunu değiştirirsen açılır."
            : again?.why === "none"
              ? "Açık yol yok. Bir hattı silersen açılır."
              : "Giriş hattı yok.",
      );
    if (n.type !== "C" && !offer)
      lines.push(
        (n.type === "P" && n.stock >= n.cap ? "Depo dolu · " : "Depo · ") +
          n.stock +
          " / " +
          n.cap +
          " paket" +
          (n.type === "P" && n.stock >= n.cap ? ", üretim durdu" : ""),
      );
    if (n.type === "P" && s.tick && outgoing.length) {
      if (!n.stock) lines.push("Üretilen her paket hemen gidiyor.");
      else if (n.stock < n.cap && n.stock + n.rate > n.cap)
        lines.push("Yer azaldığı için üretim yavaşlıyor.");
    }
    if (next && n.type !== "H") {
      const then = n.type === "P" ? rateOf(next, n) : next.demand[n.id];
      if (then !== (n.demand || n.rate))
        lines.push("Gelecek aşamada tur başına " + then + " paket.");
    }
    const issue =
      n.active &&
      !thin &&
      reason(
        n,
        false,
        (n.type === "C" && actions.length > 1) || (offer && short?.cause === n),
      );
    const { cause, shared } = short ?? {};
    // A city shows where its trouble comes from. A hub or factory is the place.
    // On a short phone a comparison or a loss comes before the numbers behind it.
    const costs = offer && offer.box.classList.contains("loss");
    if (direct.length || supply || costs) body.className = "compare";
    if (block) {
      // How far the credits are from the cheapest way, when none is payable.
      const far =
        !plans.length && rescue({ ...s, credits: s.credits + 1000 }, n)[0];
      warning(
        body,
        {
          ports: "! Boş çıkış yok. ",
          path: "! Yol kapalı. ",
          funds: "! " + block.lack + " kredi eksik. ",
        }[block.key] +
          (plans.length
            ? "Bir hattı değiştirerek yer açabilirsin."
            : far && far.credits < 1000
              ? unpaid(far.steps) +
                " kredi yetmiyor. Toplam " +
                (1000 - far.credits) +
                " kredi gerekiyor."
              : "Tek bir hattı değiştirmek yetmiyor."),
      );
      // The reason comes before the numbers.
      body.prepend(body.lastChild);
    }
    if (thin) {
      const { cause, gives, needs } = thin;
      warning(
        body,
        "! " +
          (cause.type === "C"
            ? "Hat sınırda. Tur başına " +
              gives +
              " paket taşıyor, " +
              needs +
              " gerekiyor."
            : name(cause.id) +
              (cause.type === "H"
                ? " dolu. Tur başına " + gives + " paket dağıtıyor, "
                : " yetişemiyor. Tur başına " + gives + " paket üretiyor, ") +
              needs +
              " gerekiyor.") +
          (actions.length > 1
            ? ""
            : " Şu an uygun kaynak yok. Bir hattı silersen çıkış ve kredi açılır."),
        n,
        cause.type === "C" ? null : s.nodes.find((o) => o.id === cause.id),
      );
      body.prepend(body.lastChild);
    }
    if (issue)
      warning(body, issue, n, n.type === "C" && !supply && (shared ?? cause));
    if (offer && !n.active) body.append(offer.box);
    if (supply) body.append(supply.box);
    body.append(
      n.active
        ? lines.join("\n")
        : endless
          ? future(n)
          : seasons
            ? s.way
              ? "Sonbaharda açılacak. Tur başına " +
                (s.level.stages[2].demand[n.id] ||
                  s.level.stages[2].rate[n.id]) +
                " paket."
              : n.type === "P"
                ? "Yazın iç kesimi seçersen sonbaharda açılır."
                : "Yazın veya sonbaharda açılır. Sırasını sen seçeceksin."
            : "Bu şehir " +
              opensAt(s, n) +
              ". aşamada açılacak ve tur başına " +
              s.level.stages[opensAt(s, n) - 1].demand[n.id] +
              " paket isteyecek.",
    );
    modal(name(n.id), body, actions, "inspect pinned" + (pair ? " pair" : ""));
    if (offer) {
      const details = offer.box.querySelector("details");
      details.addEventListener("toggle", () => {
        // What was opened must not stay below the buttons.
        if (details.open)
          dialog.scrollTop +=
            details.getBoundingClientRect().top -
            dialog.getBoundingClientRect().top -
            8;
        more();
      });
      get("actions")
        .querySelector("button:not(:disabled)")
        .focus({ preventScroll: true });
    }
    anchor = n;
    if (supply) {
      supply.branch(null);
      for (const o of supply.feeding) view.play(o.id);
    }
    // Without a line the first question is where one could start.
    const start =
      n.type === "C" &&
      n.active &&
      !intro &&
      !incoming.length &&
      !block &&
      supplier(s, n);
    if (start) mark([], [n, start], { path: [], exits: start.id }, [start]);
    // The exits of this building, and what an upgrade would add to it.
    if (n.active && n.type !== "C")
      mark(offer ? offer.lines : [], [], {
        path: [],
        exits: n.id,
        raise: offer?.helps && n.id,
        later:
          offer && s.levelId === "double-demand"
            ? offer.lines.find(
                (l) => l.path && !s.edges.some((e) => e.to === l.id),
              )?.path
            : null,
      });
    // The one price buys two things, so the building shows them apart.
    if (offer)
      for (const [text, side] of [
        ["Depo " + n.cap + " → " + (n.cap + rules.upgradeCap), "left"],
        ["Kapı " + output(n) + " → " + 2 * output(n), "right"],
      ]) {
        const o = sign(text, [n.x, n.y]);
        o.gain = true;
        o.el.classList.add("grows", side);
      }
    pin(n);
  }
  // The cities a hub panel counts lines for stay in sight above it: the panel
  // goes to the bottom and the board moves up as far as that takes.
  // On a phone held sideways a plan drawn on the board stands beside it.
  const beside = () =>
    innerHeight <= 480 &&
    innerWidth > innerHeight &&
    (["plans", "gift"].some((c) => dialog.classList.contains(c)) ||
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
      rows = keep.map((n) => view.project(n.x, n.y)[1] + lifted);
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
    if (keep.length) {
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
      if (!(anchor || keep.length) || e.target !== dialog) return;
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
        const maker = feeds && ui.nodeAt(e);
        if (maker && feeds.makers.includes(maker)) return feeds.branch(maker);
        const two = routes,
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

  const isHub = (c) => ["PLACE_HUB", "MOVE_HUB"].includes(c?.type);
  // A new hub on this cell, or the one that is being moved.
  const settle = ([x, y]) =>
    moving
      ? { type: "MOVE_HUB", id: moving, x, y }
      : { type: "PLACE_HUB", x, y, ...(ui.store && { store: true }) };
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
    !moving &&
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
    pair = isHub(command)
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
      view.rebuild({ hub: cell, store: ui.store, path: [], second: pair });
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
      body = document.createElement("div"),
      box = document.createElement("div"),
      say = (text, className = "wide") => {
        const el = document.createElement("div");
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
            ? "Aralarında zaten direkt hat var. "
            : "Direkt hat çizilemiyor, açık yol yok. ") +
            (more > 0
              ? "Merkez " + more + " paket ekler."
              : "Merkez bugün fazladan paket getirmez.")
        : more > 0
          ? "Merkezle " + name(city) + " " + more + " paket fazla alır."
          : more < 0
            ? "Direkt hatla " + name(city) + " " + -more + " paket fazla alır."
            : "Bugün ikisi de aynı paketi getirir." +
              (direct.cost < over.cost
                ? " Direkt hat " + (over.cost - direct.cost) + " kredi ucuz."
                : ""),
      "verdict",
    );
    box.append(
      table("Aynı başlangıç, aynı 10 tur", [
        ["", "", reason ? "Bugün" : "Direkt", "Merkezle"],
        cells("Bedel", (w) => w.cost + " kredi"),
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
        (lack > 0 ? "\n" + lack + " kredi eksik." : ""),
    );
    for (const [i, w] of ways.entries())
      if (w.less.length)
        say(
          (i ? "Merkezle " : "Direkt hatla ") +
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
                "Direkt hattı gör",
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
    const old = moving && s.nodes.find((n) => n.id === moving),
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
      store: ui.store,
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
    Math.max(
      0,
      (ui.store ? rules.store.price : hubBill(s, pair ? 2 : 1)) - s.credits,
    );
  function poor() {
    message(
      (ui.store ? "Depo " + rules.store.price : "Ek merkez " + rules.hubPrice) +
        " kredi. " +
        lackOfHub() +
        " kredi eksik.",
      (ui.store ? "Depo" : "Merkez") + " kurulamadı",
    );
  }
  // Why no hub can stand on this cell. Outside hub placement only the price is
  // worth a message, because the player may have meant something else.
  function explainPlace([x, y]) {
    // The question for a building waits. A refused cell has no price to show.
    if (weighing?.asks && !aiming) return;
    const placing = ui.mode === "hub" || !!weighing,
      { reasonKey } = validateCommand(board(), settle([x, y]));
    if (reasonKey === "funds" && (placing || ui.mode === "build")) poor();
    else if (placing && reasonKey === "line")
      message(refusal(s, {}, "line"), "Buraya kurulamaz");
    else if (placing && reasonKey === "cell") {
      const at = (p) => String(p) === x + "," + y,
        n = s.nodes.find((n) => at([n.x, n.y]));
      view.play(n?.id ?? "tile" + [x, y], "invalid");
      if (n?.id !== moving) view.cross([x, y]);
      message(
        (n
          ? n.id === moving
            ? "Merkez zaten burada."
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
        moving ? "Buraya taşınamaz" : "Buraya kurulamaz",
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
      body = document.createElement("div"),
      add = (to, tag, text) => {
        const el = document.createElement(tag);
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
    const extraChanges = news.length - cities.length,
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
    if (extraChanges > 0 || critical)
      add(
        body,
        "small",
        [
          critical && name(critical.id) + " şu an paket bekliyor.",
          extraChanges > 0 && "Haritada " + extraChanges + " değişim daha var.",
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
        : s.stage + 1 + ". hafta bitti",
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
      better: !led && !!both && !both.ok && !!back?.ok,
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
      onward ||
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
          (left < 0 ? -left + " eksik." : left + " kalır."),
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
  function review(listed) {
    browsing = listed === true;
    ui.mode = "inspect";
    view.fit();
    guide();
  }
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
      "Yol bedeli",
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
              (more > 0 ? " paket fazla. " : " paket eksik. ")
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
                list[1 - at].kind === "way" ? "Başka yol" : "Başka kaynak",
                () => showTry(n, 1 - at, true, "", list),
              ],
            ]
          : []),
        ["Yeniden oyna", reset],
        ["Ağıma dön", resume],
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
    takes = shares10(cities);
    routes = {
      paths: [olds[0].path, mine],
      shown: fresh ? mine : olds[0].path,
      go: again(!fresh),
    };
    feeds = {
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
        ["Ağına bak", review],
      ],
      s.lost ? "ending loss" : "ending",
    );
  }
  function finishEndless() {
    if (s.trial) return finishTrial();
    const best = save.best,
      record = !best || s.total > best.total;
    const { last: prev } = save;
    outcome ??= {
      best,
      closed: false,
      last: last?.note,
      // After a reload the last run is this very one, so there is nothing to tell.
      prev:
        sameMap(prev, mapOf(s)) &&
        (prev.total !== s.total || prev.week !== s.stage + 1)
          ? prev
          : null,
    };
    if (record)
      save.best = { stars: 0, spent: 0, total: s.total, week: s.stage + 1 };
    save.file(s);
    save.write(s);
    outcome.closed = !canSwitch();
    const again = [
      ["Aynı haritada baştan", reset],
      ["Yeni harita", () => open("endless", false, freshMap())],
    ];
    modal(
      s.lost ? "Ağ durdu" : "Bütün haftaları tamamladın!",
      endlessResult(s, outcome, keepButton(mapOf(s))),
      [
        // The one decision comes before a whole new game, when it can be tried.
        ...(canRetry()
          ? [["Haftayı dene · " + (s.stage + 1) + ". hafta", retryWeek]]
          : []),
        // After a loss the advice above belongs to this very map.
        ...(s.lost ? again : again.reverse()),
        ["Ağına bak", review],
        ["Ana menü", home],
      ],
      s.lost ? "ending loss" : "ending",
    );
    get("actions").firstChild.focus({ preventScroll: true });
  }
  // An old record keeps its stars and gains one if a limit was raised later.
  const earned = (level, best) =>
    Math.max(best.stars, starsFor(level, best.spent));
  function finish() {
    browsing = false;
    if (seasons) return seasons.finish();
    if (endless) {
      finishEndless();
      return;
    }
    if (!passed(s))
      return modal(
        "Talep %" + met(s) + " · gereken %" + s.level.pass,
        shortfall(s),
        [
          ["Yeniden dene", reset],
          ["Ağına bak", review],
          ...(canSwitch() ? [["Bölümler", () => chooseLevel(finish)]] : []),
        ],
      );
    const stars = starsFor(s.level, s.spent);
    const best = save.best && {
      ...save.best,
      stars: earned(s.level, save.best),
    };
    const record =
      !best ||
      stars > best.stars ||
      (stars === best.stars && s.spent < best.spent);
    // Written once, so coming back to this window does not change the words.
    outcome ??= {
      text: verdict(best, { stars, spent: s.spent }),
      record: !!best && record,
      less: record && best ? best.spent - s.spent : 0,
      first: !best,
      had: best ? best.stars : 0,
      last: last?.note,
    };
    if (record) {
      save.best = { stars, spent: s.spent };
      save.write(s);
    }
    outcome.closed = !canSwitch();
    const next = nextLevel(s.levelId);
    // How far the region has come, once. After the last level the whole way.
    outcome.tour =
      (outcome.first || !next) &&
      (() =>
        tour(s.levelId, stop, (id) =>
          follow(() =>
            stop({ id }).done ? chooseLevel(finish, id) : enter(id),
          ),
        ));
    const actions = [
      ["Baştan dene", reset],
      ["Ağına bak", review],
    ];
    if (next && save.unlocked(next.id) && canSwitch())
      actions.unshift(["Sonraki: " + next.name, () => open(next.id)]);
    else if (!next && canSwitch())
      actions.unshift(["Sonsuz Ağ", () => open("endless")]);
    if (canSwitch()) actions.push(["Bölümler", () => chooseLevel(finish)]);
    modal(
      next || !outcome.first
        ? s.level.name + " tamamlandı"
        : "Tüm bölümleri tamamladın!",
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
    const { best } = save;
    const stars = earned(s.level, best);
    return (
      "En iyi sonucun " +
      "★".repeat(stars) +
      " · " +
      best.spent +
      " kredi." +
      (stars < 3
        ? " " +
          "★".repeat(stars + 1) +
          " için en çok " +
          starLimit(s.level, stars + 1) +
          " kredi."
        : "")
    );
  }
  // The optional goal the player chose to follow, until the level ends.
  const followed = () => (tracking && !s.completed ? mastery(s) : undefined);
  view.watch(() => followed()?.cells);
  const canSwitch = () =>
    !["unavailable", "broken", "future"].includes(save.status);
  // The next game takes the place of this one without a new page, see main.js. The
  // wish to look at a finished network goes along.
  function open(id, look, map) {
    if (save.select(id, s, look, map)) travel({ look, go: true });
    else
      modal(
        map ? "Harita açılamadı" : "Bölüm açılamadı",
        "Kaydedilemedi. Ağın olduğu gibi duruyor.",
        [["Kapat", back]],
      );
  }
  // Into the seasons or out of them. They have their own save, so this one has to be
  // safe before it is left.
  function cross(way) {
    if (!started(s) || save.write(s)) travel({ way, go: way, home: !way });
    else
      modal("Kaydedilemedi", "Ağın açık kalıyor. Çıkarsan kaybolur.", [
        ["Kapat", back],
      ]);
  }
  function back() {
    if (s.completed) finish();
    else resume();
  }
  // How a level stands, from the save and, for the open one, from the game itself.
  function stop({ id }) {
    const current = id === s.levelId,
      state = current ? s : save.stateOf(id),
      best = save.bestOf(id),
      half = !!state && !state.completed && started(state),
      open = save.unlocked(id),
      stars = best && earned(levels[levelNumber(id) - 1], best);
    return {
      best,
      half,
      state,
      open,
      stars,
      done: !!best && !half,
      shut: !open || (!current && !canSwitch()),
      kind:
        (current ? "current " : "") +
        (!open ? "shut" : half ? "half" : best ? "done" : "new"),
      // The way that this game has just opened.
      fresh: current && outcome?.first,
      notes: !open
        ? ["Kilitli"]
        : [
            best &&
              "★".repeat(stars) + "☆".repeat(3 - stars) + " " + best.spent,
            half
              ? (best ? "Tekrar " : "Yarım ") +
                (state.stage + 1) +
                "/" +
                state.level.stages.length
              : !best && "Yeni",
          ],
    };
  }
  // The open game first, unless it is an endless map nobody played yet, then any other that was left halfway, then the way on.
  function onwardLevel() {
    if (!s.completed && (started(s) || !endless)) return s.levelId;
    const next = (key) => levels.find((l) => stop(l)[key])?.id;
    return (
      next("half") ??
      levels.find((l) => stop(l).open && !stop(l).best)?.id ??
      "endless"
    );
  }
  function enter(id) {
    // Without a game to go on with, the player picks the map.
    if (id === "endless" && !running() && maps().length) chooseMap(modes);
    else if (id !== s.levelId) open(id);
    else if (s.completed) reset();
    else proceed();
  }
  // The endless game that can go on, open or saved, also between two weeks.
  function running() {
    const run = endless ? s : save.stateOf("endless");
    return run && !run.completed ? run : null;
  }
  const maps = () => known(running(), save.last, save.keep);
  // One new map for as long as the page is open, so a look never changes it.
  let newMap;
  const freshMap = () => (newMap ??= { seed: randomSeed(), version: 2 });
  // Only the map is kept. The game saves itself as always.
  function keepButton(map) {
    const btn = document.createElement("button"),
      title = document.createElement("span"),
      note = document.createElement("small"),
      tell = (failed) => {
        const on = sameMap(save.keep, map);
        btn.ariaPressed = String(on);
        title.textContent = on ? "★ Harita saklandı" : "☆ Haritayı sakla";
        note.textContent = failed
          ? "Saklanamadı, kayıt kapalı."
          : on
            ? "Kaldırmak için dokun. Ağın etkilenmez."
            : save.keep
              ? "Önceki saklanan haritanın yerine geçer."
              : "Sonra baştan oynayabilirsin.";
      };
    btn.className = "keep";
    btn.append(title, note);
    btn.onclick = () =>
      tell(!save.keepMap(sameMap(save.keep, map) ? undefined : map, s));
    tell();
    return btn;
  }
  let mapsFrom;
  function chooseMap(from = mapsFrom) {
    mapsFrom = from;
    const body = document.createElement("div");
    body.className = "maps";
    for (const item of [...maps(), { kind: "new", map: freshMap() }]) {
      const btn = document.createElement("button"),
        text = document.createElement("span"),
        title = document.createElement("b"),
        note = document.createElement("small");
      title.textContent = (item.kept ? "★ " : "") + mapTitle(item);
      note.textContent =
        item.kind === "last"
          ? item.week +
            ". haftada bitti · " +
            item.total.toLocaleString("tr-TR") +
            " paket"
          : clues(item.map)[0];
      btn.innerHTML = outline(item);
      text.append(title, note);
      btn.append(text);
      btn.onclick = () => follow(() => showMap(item));
      body.append(btn);
    }
    modal("Haritalar", body, [["Geri", from]], "choose");
    escape = from;
  }
  const mapTitle = ({ kind, week }) =>
    ({
      run: "Devam eden ağ · " + week + ". hafta",
      last: "Son oyunun",
      keep: "Sakladığın harita",
      new: "Yeni harita",
    })[kind];
  // Only a look. Nothing is written until the player asks for the game itself.
  function showMap(item) {
    const { kind, map } = item,
      body = document.createElement("div"),
      note = document.createElement("div"),
      code = document.createElement("small");
    body.className = "map";
    body.innerHTML = outline(item);
    note.textContent = clues(map).join(". ") + ".";
    code.textContent =
      "Harita " +
      codeOf(map) +
      (map.version === 1 ? " · Eski büyüme kuralı" : "");
    body.append(note, code);
    if (kind !== "new") body.append(keepButton(map));
    modal(
      mapTitle(item),
      body,
      [
        kind === "run"
          ? ["Devam et · " + item.week + ". hafta", () => enter("endless")]
          : ["Bu haritada başla", () => begin(map)],
        ["Geri", () => chooseMap()],
      ],
      "choose",
    );
    escape = () => chooseMap();
  }
  // Only a week that would really be lost asks once more.
  function begin(map) {
    const run = running(),
      go = () => open("endless", false, map);
    if (!run || !started(run)) return go();
    modal(
      run.stage + 1 + ". haftadaki ağın silinecek",
      "Devam eden oyunun biter ve seçtiğin harita baştan başlar. Rekorun kalır.",
      [
        ["Vazgeç", back],
        ["Yeni oyunu başlat", go],
      ],
    );
  }
  // The eight levels as one way. A new or half finished one opens at once. A finished
  // one is only marked, and the answers for it wait at the bottom, so nothing moves.
  function chooseLevel(from, picked, at = partOf(picked ?? s.levelId)) {
    const info = document.createElement("div"),
      pick = (id) => {
        if (!stop({ id }).done) return follow(() => enter(id));
        const level = levels[levelNumber(id) - 1],
          { state, notes } = stop(level),
          // A reason to come back, told from the saved network and never required.
          extra = mastery(state ?? createState(level)),
          title = document.createElement("b"),
          [again, look] = get("actions").querySelectorAll("button");
        title.textContent =
          levelNumber(id) + ". " + level.name + " · " + notes[0];
        info.replaceChildren(
          title,
          !extra
            ? ""
            : state?.completed && extra.met
              ? "✓ Ustalık · " + extra.success
              : "İsteğe bağlı · " + extra.goal,
        );
        route.querySelectorAll("[data-id]").forEach((el) => {
          el.ariaPressed = String(el.dataset.id === id);
        });
        again.onclick = () => follow(() => enter(id));
        again.disabled = false;
        look.onclick = () =>
          follow(() => (id === s.levelId ? review(true) : open(id, true)));
        look.disabled = !state?.completed;
      },
      route = journey(stop, pick, at, (n) =>
        follow(() => chooseLevel(from, undefined, n)),
      );
    info.className = "chosen";
    info.setAttribute("role", "status");
    info.append(
      canSwitch()
        ? route.querySelector("[data-id]:enabled")
          ? "Oynamak istediğin bölüme dokun."
          : "Önceki bölge bitince açılır."
        : "Kayıt kapalıyken bölüm değiştiremezsin.",
    );
    modal(
      "Bölümler",
      route,
      [
        ["Yeniden oyna", null, true],
        ["Ağı incele", null, true],
        ["Geri", from],
      ],
      "choose",
    );
    escape = from;
    get("actions").prepend(info);
    more();
    const here =
      route.querySelector(".current") ??
      route.querySelector("[aria-pressed=true]");
    here?.setAttribute("aria-current", "step");
    (here ?? dialog).focus();
    if (picked) pick(picked);
  }
  // A title with a second line under it, for a button or a card.
  function lines(title, ...notes) {
    const box = document.createElement("span"),
      head = document.createElement("b");
    head.textContent = title;
    box.append(
      head,
      ...notes.filter(Boolean).map((text) => {
        const note = document.createElement("small");
        note.textContent = text;
        return note;
      }),
    );
    return box;
  }
  // The settings stay in the same corner of every menu.
  function gear(from) {
    const btn = document.createElement("button");
    btn.className = "gear";
    btn.ariaLabel = "Ayarlar";
    btn.innerHTML = svg("gear");
    btn.onclick = () => follow(() => preferences(from));
    dialog.append(btn);
  }
  // Where the game would go on, in words.
  function whereabouts(id) {
    const state = id === s.levelId ? s : save.stateOf(id),
      half = state && !state.completed && started(state),
      level = levels[levelNumber(id) - 1];
    if (!level)
      return (
        "Sonsuz Ağ" +
        (half
          ? " · " +
            (state.stage + 1) +
            ". hafta · " +
            state.total.toLocaleString("tr-TR") +
            " paket"
          : "")
      );
    return (
      levelNumber(id) +
      ". " +
      level.name +
      (half
        ? level.timed
          ? " · " + level.stages[state.stage].name
          : " · Aşama " +
            (state.stage + 1) +
            "/3 · " +
            state.stageDelivered +
            "/" +
            level.stages[state.stage].target +
            " paket"
        : save.bestOf(id)
          ? ""
          : " · Yeni bölüm")
    );
  }
  // The one screen everything starts from, over the board that waits behind it.
  function home() {
    const away = peek(),
      id = onwardLevel(),
      done = levels.map((l) => stop(l)).filter((l) => l.best),
      clean = !done.length && !started(s) && !away,
      logo = document.querySelector(".brand img").cloneNode(),
      note = document.createElement("small"),
      body = document.createElement("div");
    logo.decoding = "sync";
    note.textContent =
      save.status === "backup" ? "Yedekten kurtarıldı" : versionLabel;
    body.append(logo, note);
    modal(
      "Griduza",
      body,
      [
        clean
          ? ["Oyna", proceed]
          : away?.last
            ? [lines("Devam et", "Üç Mevsim · " + away.text), () => cross(true)]
            : [lines("Devam et", whereabouts(id)), () => enter(id)],
        [
          lines(
            "Bölümler",
            done.length &&
              done.length +
                "/" +
                levels.length +
                " · " +
                done.reduce((n, l) => n + l.stars, 0) +
                " ★",
          ),
          () => chooseLevel(home),
        ],
        ["Diğer modlar", modes],
      ],
      "home",
    );
    gear(home);
    dialog.focus();
  }
  // The two games beside the campaign: what each is about and where it stands.
  function modes() {
    const body = document.createElement("div"),
      away = peek(),
      run = running(),
      best = save.bestOf("endless"),
      card = (picture, answer, go, ...text) => {
        const btn = document.createElement("button"),
          act = document.createElement("em");
        btn.innerHTML = picture;
        act.textContent = answer;
        btn.append(lines(...text), act);
        btn.disabled = !go;
        btn.onclick = () => follow(go);
        body.append(btn);
      };
    body.className = "modes";
    card(
      silhouette(region(away?.state.way), away?.state),
      away ? "Devam et" : "Oyna",
      () => cross(true),
      "Üç Mevsim",
      "Bir bölgeyi ilkbahardan sonbahara büyüt.",
      away && away.text,
    );
    const open = save.unlocked("endless");
    card(
      '<svg viewBox="0 0 48 24" aria-hidden="true"><path fill="none" stroke="#19ceb4" stroke-width="5" d="M24 12C16 0 6 3 6 12s10 12 18 0 18-9 18 0-10 12-18 0z"/></svg>',
      !open ? "Kilitli" : run && started(run) ? "Devam et" : "Oyna",
      open && (endless || canSwitch()) && (() => enter("endless")),
      "Sonsuz Ağ",
      "Her hafta büyüyen ağı ayakta tut.",
      !open
        ? "Açmak için 3. bölümü bitir: " + levels[2].name
        : [
            run && started(run) && run.stage + 1 + ". hafta",
            best && "Rekor " + best.total.toLocaleString("tr-TR"),
          ]
            .filter(Boolean)
            .join(" · "),
    );
    modal("Diğer modlar", body, [["Geri", home]], "choose");
    escape = home;
  }
  // The name of a map that has just opened. It never takes a tap.
  function arrive() {
    const box = lines(
      endless || seasons
        ? s.level.name
        : levelNumber(s.levelId) + ". " + s.level.name,
      endless
        ? "Her şehir kendi renginden paket ister"
        : seasons
          ? s.level.stages[0].name
          : s.level.place + " · ★★★ en çok " + starLimit(s.level, 3) + " kredi",
    );
    box.className = "arrival";
    get("markers").append(box);
    const gone = () => box.remove();
    document.addEventListener("pointerdown", gone, { signal, once: true });
    setTimeout(gone, 2800);
  }
  // Goes on with the open game. The first time after it was opened that starts the
  // flow, later it only comes back to the speed the player had.
  function proceed() {
    if (!untouched) return resume();
    untouched = false;
    if (started(s) && s.edges.length && !s.choosing && !s.completed)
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
        "İlkbahar: Antalya 1 paket/tur.\nYaz: Kıyıyı seçersen Antalya 2, Manavgat 2. İç kesimi seçersen Antalya 1, Isparta 2.\nSonbahar: Üç şehir de açık.",
        [["Kapat", resume]],
      );
    const table = document.createElement("table");
    table.className = "plan";
    const row = (label, values) => {
      const tr = table.insertRow();
      const th = document.createElement("th");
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
        type === "P" ? "Üretim" : "Talep",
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
    const body = document.createElement("div");
    body.append(
      "Tur başına paket sayısı. Yeşil sütun " +
        (s.level.timed ? "şu anki dönem" : "bu aşama") +
        ", çizgi henüz açılmamış şehir.",
      table,
    );
    const challenge = save.best && mastery(s);
    if (challenge) {
      const box = document.createElement("div"),
        btn = document.createElement("button");
      box.className = "mastery" + (challenge.met ? " met" : "");
      box.append(
        "İsteğe bağlı ustalık · " +
          challenge.goal +
          "\n" +
          (challenge.met ? "✓ Şu an uyuyor · " : "○ Henüz uymuyor · ") +
          challenge.now +
          ".",
        btn,
      );
      btn.textContent = tracking ? "Takibi bırak" : "Haritada takip et";
      btn.onclick = () => {
        tracking = !tracking;
        dialog.close();
        mark();
        view.rebuild();
        resume();
      };
      body.append(box);
    }
    if (s.level.timed)
      return modal("Dönemler", body, [["Kapat", resume]], "planning");
    body.append(
      "Bir şehir hattı tur başına 2 paket taşır. Merkez tur başına 2, yükseltilince 4 paket dağıtır.",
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
    const { x, y } = s.nodes.find((n) => n.id === focus.id),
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
    const body = document.createElement("div");
    const score = document.createElement("strong");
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
      rest = document.createElement("details");
    rest.innerHTML = "<summary>Diğer şehirler</summary>";
    for (const [i, { id, delivered, need }] of cities.entries()) {
      const lacks = delivered < need;
      const row = document.createElement(lacks ? "button" : "div");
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
      const meter = document.createElement("span");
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
      body.append(
        "\nSonraki hatların tahmini maliyeti: " + lineList(later) + ".\n",
      );
    body.append(
      "Mevcut stokla 10 turluk tahmin. " +
        (cut
          ? "Stok bitince sonuç değişebilir. Boşalan yolun değeri burada görünmez."
          : !command && cities.some((c) => c.delivered < c.need)
            ? "Eksik şehre dokun, haritada gör."
            : line
              ? "Kredi harcanmaz."
              : "Stok bitince sonuç değişebilir."),
    );
    const other = cut && reroute(s, cut);
    const actions = [
      ...(other
        ? [["Alternatifi gör", () => showOther(cut, other, stage)]]
        : []),
      cut
        ? ["Soruya dön", () => remove(cut)]
        : [ui.pending() ? "Hatta dön" : "Ağa dön", resume],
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
      body = document.createElement("div"),
      box = document.createElement("div"),
      row = (label, value) => {
        const el = document.createElement("div"),
          b = document.createElement("b");
        b.textContent = value;
        el.append(label + " ", b);
        box.append(el);
      };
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
        ".\u00a0aşama için 10 turluk tahmin.",
    );
    modal(
      name(line.from) + " → " + name(line.to),
      body,
      actions,
      "inspect pinned" + (direct ? " detour swap" : ""),
    );
    onBoard(cut, { ...line, ok: true, fade: cut.id });
    if (s.levelId === "tight-network" && worst[1] < 0) {
      keep.push(node(worst[0]));
      effects = new Map([worst]);
      update();
      pin();
    }
  }
  function help() {
    modal("Nasıl oynanır?", helpContent(s.level.tip), [
      ["Anladım", resume],
      [settings.guide ? "Rehberi kapat" : "Rehberi aç", () => toggle("guide")],
    ]);
  }
  function welcome({ look, go, home: menu }) {
    if (look) return review(true);
    if (save.status === "broken") {
      modal(
        "Kayıt okunamadı",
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
    if (!started(s)) arrive();
  }
  function confirmReset() {
    if (seasons) return seasons.sure();
    modal("Baştan başla?", "Mevcut ağın silinir. En iyi sonucun korunur.", [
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

  function about(from) {
    const body = document.createElement("div"),
      tabs = document.createElement("div"),
      panel = document.createElement("div");
    tabs.className = "tabs";
    tabs.setAttribute("role", "tablist");
    panel.setAttribute("role", "tabpanel");
    const show = (tab, content) => {
      for (const t of tabs.children) t.ariaSelected = String(t === tab);
      panel.replaceChildren(content());
      dialog.scrollTop = 0;
    };
    for (const [title, content] of [
      ["Oyun", aboutContent],
      ["Nasıl oynanır?", () => helpContent()],
      ["Sürüm notları", releaseContent],
    ]) {
      const tab = document.createElement("button");
      tab.setAttribute("role", "tab");
      tab.textContent = title;
      tab.onclick = () => show(tab, content);
      tabs.append(tab);
    }
    show(tabs.firstChild, aboutContent);
    body.append(tabs, panel);
    modal("Hakkında", body, [["Geri", from]], "info");
    escape = from;
  }

  // Erasing needs a long press, so a stray tap cannot lose progress.
  function eraseButton() {
    const btn = document.createElement("button"),
      title = document.createElement("span"),
      note = document.createElement("small");
    btn.className = "erase";
    title.textContent = "Verileri sıfırla";
    const hint = "Bütün ilerlemen silinir. Basılı tut.";
    note.textContent = hint;
    btn.append(title, note);
    let timer,
      held,
      since,
      armed = false;
    const stop = () => {
      clearTimeout(timer);
      armed = false;
      held = undefined;
      note.textContent = hint;
      btn.classList.remove("holding");
      window.removeEventListener("blur", stop);
      document.removeEventListener("visibilitychange", stop);
    };
    // Even a late slide off the button must be able to cancel the hold.
    const start = (input, at) => {
      if (held !== undefined) return stop();
      held = input;
      since = at;
      note.textContent = hint;
      btn.classList.add("holding");
      window.addEventListener("blur", stop);
      document.addEventListener("visibilitychange", stop);
      timer = setTimeout(() => {
        armed = true;
        note.textContent = "Bırakınca silinir. Kaydırırsan iptal.";
      }, 1300);
    };
    // The length counts by the finger, so a stalled page never makes a short
    // press long.
    const release = (input, at) => {
      const erase = armed && input === held && at - since >= 1300;
      stop();
      if (!erase || !btn.isConnected || !dialog.open) return;
      if (save.eraseAll()) location.reload();
      else note.textContent = "Silinemedi. Kayıt alanına ulaşılamıyor.";
    };
    const inside = (e) => {
      const r = btn.getBoundingClientRect();
      return (
        e.clientX >= r.left &&
        e.clientX < r.right &&
        e.clientY >= r.top &&
        e.clientY < r.bottom
      );
    };
    btn.onpointerdown = (e) =>
      e.button === 0 && start(e.pointerId, e.timeStamp);
    btn.onpointermove = (e) => {
      if (held === e.pointerId && !inside(e)) stop();
    };
    btn.onpointerup = (e) =>
      inside(e) ? release(e.pointerId, e.timeStamp) : stop();
    btn.onpointerleave = btn.onpointercancel = btn.onblur = stop;
    btn.onkeydown = (e) =>
      !e.repeat && ["Enter", " "].includes(e.key) && start(e.key, e.timeStamp);
    btn.onkeyup = (e) => release(e.key, e.timeStamp);
    btn.oncontextmenu = (e) => e.preventDefault();
    return btn;
  }
  function preferences(from) {
    const rows = document.createElement("div");
    for (const [key, name] of [
      ["sound", "Ses efektleri"],
      ["guide", "Oyun rehberi"],
      ["reduced", "Hareketi azalt"],
    ]) {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "checkbox";
      input.setAttribute("role", "switch");
      input.disabled =
        key === "reduced" &&
        matchMedia("(prefers-reduced-motion: reduce)").matches;
      input.checked = settings[key] || input.disabled;
      input.onchange = () => {
        settings[key] = input.checked;
        save.write(s);
        update();
      };
      label.append(name, input);
      rows.append(label);
      if (input.disabled) rows.append("Cihazın hareket azaltma ayarı açık.");
    }
    // Inside the region its own menu starts it over.
    if (!seasons) rows.append(eraseButton());
    modal(
      "Ayarlar",
      rows,
      [
        ["Geri", from],
        ["Hakkında", () => about(() => preferences(from))],
      ],
      "settings",
    );
    escape = from;
  }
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
      if (!lost) return view.fit();
      view.show([lost.x, lost.y]);
      view.play(lost.id);
    },
    undo: () => send({ type: "UNDO" }),
    menu: () => {
      const body = document.createElement("div"),
        { menu } = handlers;
      if (s.trial)
        modal(
          "Deneme",
          "Bu hafta kaydedilmez. Gerçek sonucun ve rekorun duruyor.",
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
                ? [["Bölümler", () => chooseLevel(menu)]]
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
      if (stepBack && performance.now() - onward.at < 700) return;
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
        ui.bridging = false;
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
        if (confirm.type === "MOVE_HUB") onward = null;
        send(confirm);
        const hub = s.nodes.at(-1);
        // Only the hub was paid for. Its first line waits for the player.
        if (factory && hub.x === confirm.x && hub.y === confirm.y) {
          onward = {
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
        onward = null;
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
        const way = onward?.city && onward.path;
        if (!onward?.city) onward = null;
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
    const hub = asked;
    if (suggestion.waits) waits = null;
    // A line of the plan that is put off makes room for the draft that waits.
    else if (waits && selection.command?.type === "BUILD_EDGE") onward = null;
    if (ui.mode !== "remove") ui.mode = "build";
    ui.bridging = false;
    ui.cancel();
    if (hub) inspect(hub);
  };
  get("shape").innerHTML = shape("H");
  get("cancel").addEventListener("click", drop, { signal });
  document.addEventListener(
    "keydown",
    (e) => e.key === "Escape" && !dialog.open && drop(),
    { signal },
  );
  get("other").addEventListener(
    "click",
    () => {
      if (feedback && isHub(selection.command)) {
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
    ui.bridging = false;
    ui.mode = ui.mode === "remove" ? "inspect" : "remove";
    guide();
  };
  handlers.build = () => {
    ui.bridging = false;
    // Where the player can place hubs, first ask what to build.
    const more = endless || s.level.timed || hubsLeft(s) > 0;
    if (ui.mode !== "pick" && more) ui.mode = "pick";
    else ui.mode = ui.mode === "build" ? "inspect" : "build";
    guide();
  };
  get("swap").addEventListener("click", swapCities, { signal });
  // It works on the offer that is shown, so nothing is dropped first.
  get("via").addEventListener(
    "click",
    () => {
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
