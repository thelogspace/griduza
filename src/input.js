import {
  alternative,
  applyCommand,
  around,
  bridgeCells,
  bridgesLeft,
  cell,
  doors,
  forks,
  gated,
  opens,
  node,
  onward,
  route,
  sends,
  through,
  unhook,
  validateCommand,
} from "./game.js";
import { rules } from "./config.js";
import {
  compareLines,
  gate,
  needsBridge,
  nextLines,
  nextText,
  nodeName,
  sharedWay,
  supplied,
} from "./guide.js";
// Where the player can pick a cell for the line.
const passes = ["short-path", "far-point", "balanced", "rewire", "master"];
export function bindInput(canvas, s, view, ui, signal) {
  const fingers = new Map();
  // Levels 2 and 3 keep the first choice of a line while another one is looked at.
  const twice = ["short-path", "double-demand"].includes(s.levelId);
  let start,
    // The city a first line is started from. It waits for the building behind it.
    goal,
    drag,
    pinching = false,
    source,
    trail,
    proposal,
    // The offered lines and the building they lead to. Empty while dragging.
    offer,
    // An offer set aside while the plan is open.
    held,
    // The player has asked for the other line, so what comes later is drawn too.
    // Level 5 is about that, so there it is drawn from the start.
    comparing = s.levelId === "far-point",
    // The two lines shown last, and the cells that the chosen one left free for
    // a later city. Only kept while the page is open.
    seen,
    left,
    // Level 5: the later line on the board, the way the finger picked for it, and
    // the words that answer the last cell. Nothing of it is ever paid here.
    aimed = null,
    aside = null,
    word = "",
    // A stroke that ended on open ground. It waits there to be led on.
    draft = false;
  const pos = (e) => {
    const r = canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  // Names are tap shortcuts. A dragged line follows the board beneath them.
  // The reach stays short of the free cells behind a roof, so a line can pass.
  function drawTarget(p) {
    const tile = String(view.pick(...p));
    const onTile = s.nodes.find((n) => String(cell(n)) === tile);
    if (onTile) return onTile;
    let best,
      reach = Math.min(22, view.scale() * 0.6);
    for (const n of s.nodes) {
      const d = distance(p, view.project(n.x, n.y, 0.65));
      if (d < reach) {
        best = n;
        reach = d;
      }
    }
    return best ?? road(view.pick(...p));
  }
  // The place on a road where a line could begin or end. The one it has begun at stays
  // the same object, like a building.
  function road(q) {
    if (!forks(s, q)) return;
    const at = forks(s, q).type ? forks(s, q) : node(s, String(q));
    return at.id === source?.id ? source : at;
  }
  const forked = (c) =>
    [c.from, c.to].some((id) => id && node(s, id).type === "J");
  // The building whose name is under the finger. Names can overlap on small
  // screens, so the one centred nearest counts.
  // `nearer` keeps only a name whose middle is nearer to the finger than that.
  function named(p, nearer = Infinity) {
    const a = canvas.getBoundingClientRect(),
      q = [p[0] + a.left, p[1] + a.top];
    // While a line is measured, only the question for a city makes names count.
    const weighing = ui.asking();
    // A future city's label can cover a free hub site. The city itself
    // and the stage button remain selectable while moving the draft.
    if (weighing === false && ui.canPlace(view.pick(...p))) return;
    let label,
      near = nearer;
    for (const n of s.nodes) {
      const el = document.getElementById("label-" + n.id),
        r = el.getBoundingClientRect(),
        d = distance(q, [(r.left + r.right) / 2, (r.top + r.bottom) / 2]);
      if (
        ((weighing ?? (ui.mode !== "hub" || ui.thing === "relay")) ||
          el.classList.contains("ahead")) &&
        (n.active || !source) &&
        el.style.visibility !== "hidden" &&
        q[0] >= r.left &&
        q[0] <= r.right &&
        q[1] >= r.top &&
        q[1] <= r.bottom &&
        d < near
      ) {
        label = n;
        near = d;
      }
    }
    return label;
  }
  // Between a name and its building nothing else is meant, unless a line runs there.
  // Where hubs are placed, a tap means the cell behind and only a stroke the building.
  function below(p) {
    const tile = view.pick(...p);
    if (
      ui.mode !== "build" ||
      (!drag && (s.level.endless || s.level.hubs)) ||
      s.edges.some((e) => e.path.some((q) => String(q) === String(tile)))
    )
      return;
    // The nearer the camera, the taller the building between the two.
    const wide = Math.max(14, view.scale() * 0.9),
      high = Math.max(46, view.scale() * 3);
    return s.nodes.find((n) => {
      const [x, y] = view.project(n.x, n.y, 0.65);
      return (
        n.active && Math.abs(p[0] - x) < wide && y > p[1] && y - p[1] < high
      );
    });
  }
  // Which of two lines the finger means, where they run apart: that path, null on
  // cells that both use, and nothing beside them or on a building or its name.
  function pickWay(p, paths) {
    const tile = String(view.pick(...p));
    if (named(p) || s.nodes.some((n) => String(cell(n)) === tile)) return;
    const [a, b] = paths.map((path) => path.map(String));
    let best,
      reach = 22;
    for (const [i, path] of paths.entries())
      for (const q of path.slice(1, -1)) {
        const d = distance(p, view.project(...q, 0.2));
        if (d >= reach) continue;
        reach = d;
        best = (i ? a : b).includes(String(q)) ? null : path;
      }
    return best;
  }
  function hit(p) {
    const weighing = ui.asking(),
      label = named(p);
    const closest = s.nodes
      .map((n) => [n, distance(p, view.project(n.x, n.y, 0.65))])
      .sort((a, b) => a[1] - b[1])[0];
    // The name of a building that is not open yet must not cover one that is. Where
    // it stands right on that one, the nearer of the two is meant.
    if (
      label &&
      (label.active ||
        !closest[0].active ||
        closest[1] > 12 ||
        named(p, closest[1]) === label)
    )
      return label;
    const tile = String(view.pick(...p)),
      onTile = s.nodes.find((n) => String(cell(n)) === tile),
      onLine = s.edges.some((e) => e.path.some((q) => String(q) === tile));
    // Next to a building the wide finger tolerance would swallow a free hub cell, or
    // a line that is touched exactly and not right at its end.
    const reach =
      source || weighing || ui.thing === "relay"
        ? 22
        : ui.mode === "hub" || ui.canPlace(view.pick(...p))
          ? Math.max(s.level.endless ? 16 : 0, 0.6 * view.scale())
          : onLine
            ? Math.max(12, 1.3 * view.scale())
            : 22;
    // The upper floors of a tall city belong to it, not to the free cell behind
    // or to the finger room of a neighbour. A line there, or a hub that is being
    // placed, still gets the tap.
    const tower =
      !onTile &&
      closest[1] > 0.6 * view.scale() &&
      !["hub", "remove"].includes(ui.mode) &&
      !onLine &&
      s.nodes.find((n) => {
        if (n.type !== "C" || !n.active) return false;
        const [x, foot] = view.project(n.x, n.y, 0.65),
          roof = view.project(n.x, n.y, view.top(n))[1];
        return (
          Math.abs(p[0] - x) < view.scale() * 0.3 && p[1] > roof && p[1] < foot
        );
      });
    return tower || (closest[1] <= reach ? closest[0] : onTile);
  }
  // The exit socket of the picked building under the finger. The building itself
  // and its name still open the card.
  function door(p) {
    if (named(p)) return;
    const far = (d) => distance(p, view.project(...d.at, 0.4)),
      [near] = view.ports().sort((a, b) => far(a) - far(b));
    if (
      near &&
      far(near) < Math.min(22, 0.7 * view.scale()) &&
      far(near) < distance(p, view.project(...cell(source), 0.65))
    )
      return near;
  }
  function rest() {
    start = source = trail = proposal = offer = pass = goal = null;
    aimed = aside = null;
    drag = draft = false;
  }
  function clear() {
    rest();
    view.rebuild();
    ui.guide();
  }
  function preview(target, path) {
    const c = { type: "BUILD_EDGE", from: source.id, to: target?.id, path };
    const result = validateCommand(s, c);
    proposal = c;
    if (offer?.slots) offer.slots[offer.at] = { from: source.id, path, pass };
    const choice = !pass && offer?.paths[1] && offer.paths.indexOf(path) + 1;
    // The two lines can be one cell apart, so mark the cells only this one uses.
    // While the line has no end yet, the cell it would go on from.
    let own = target ? [] : path.slice(-1),
      other = [];
    const apart = (path, from) => {
      const taken = from.map(String);
      return path.filter((q) => !taken.includes(String(q)));
    };
    // The way the pin came from stays dotted while it is led on.
    if (start?.was) other = apart(start.was, path);
    if (offer?.rival) other = apart(offer.slots[1 - offer.at].path, path);
    if (choice) {
      own = apart(path, offer.paths[2 - choice]);
      other = apart(offer.paths[2 - choice], path);
    }
    // The pen stands at closed ground: its last cell and the free ones beside it.
    if (!target && start?.wall) {
      const [x, y] = path.at(-1);
      other = [
        [x + 1, y],
        [x - 1, y],
        [x, y + 1],
        [x, y - 1],
      ].filter(
        (q) =>
          inside(q) &&
          !closed(q) &&
          ![...path, ...s.nodes.map(cell), ...s.edges.flatMap((e) => e.path)]
            .map(String)
            .includes(String(q)),
      );
    }
    const plain = pass
        ? pass.later
        : comparing && choice
          ? offer.later[choice - 1]
          : undefined,
      // The cells both lines ask for. Then the picked way cannot be the later one.
      clash = aside
        ? path.slice(1).filter((q) => aside.path.slice(1).some(same(q)))
        : [],
      later =
        aside && !clash.length && (plain?.id ?? aside.id) === aside.id
          ? { ...plain, ...aside }
          : plain,
      cells = clash.length ? clash : later && !pass && offer ? offer.gate : [],
      // The stretch only this later line has, so the price is seen in the ground.
      twin = later && !pass ? offer.later[2 - choice] : undefined,
      // Level 3: the line this one still leaves for a city that waits for its first.
      next =
        !choice && !pass && target && result.ok
          ? freeFor(target, c)
          : undefined;
    aimed =
      s.levelId === "far-point" && target && result.ok && later?.path
        ? later
        : null;
    // Where a later line runs, its own marks are enough.
    if (later?.path && !pass) other = apart(other, later.path);
    view.rebuild({
      ok: !target || result.ok,
      shared: target && result.ok && forked(c) ? sharedWay(s, c) : null,
      forks: target || !ui.forking ? [] : crossroads(),
      path,
      own,
      other,
      later: (later ?? next)?.path,
      solid: !!(later ?? next),
      split:
        later?.path && twin?.path && later.cost !== twin.cost
          ? apart(later.path, twin.path)
          : [],
      gate: cells,
      via: pass?.free ? null : pass?.cell,
      bad: drag && start?.wall,
      spare: pass?.free ? pass.cell : null,
      shut:
        clash.length > 0 ||
        (cells.length > 0 &&
          offer.later[choice - 1].cost > offer.later[2 - choice].cost),
    });
    ui.guide(
      source,
      target,
      result,
      c,
      null,
      choice,
      word ||
        (clash.length
          ? "Ortak kare: " +
            nodeName(s, aside.id) +
            " için seçtiğin yol da buradan geçiyor."
          : pass
            ? (pass.text ??
              "Boş kareye dokunursan hat oradan geçer. Hattın bir karesine dokunursan orası boş kalır.")
            : (offer?.note ??
              (offer
                ? (comparing ? offer.traced : offer.after)[choice - 1]
                : draft
                  ? "Taslak duruyor. Ucundan sürükle ya da gideceği yere dokun."
                  : other.length && !target
                    ? "Bu kare kapalı. İşaretli karelerden sürdür."
                    : undefined))),
      later ?? (s.levelId === "far-point" ? next : undefined),
    );
    // The other pass carries both prices and answers a tap, like its cells do.
    if (later?.cost && twin?.cost && later.cost !== twin.cost) {
      const cells = apart(offer.paths[2 - choice], path),
        at = cells[Math.floor(cells.length / 3)],
        far = ([x, y]) => Math.abs(x - at[0]) + Math.abs(y - at[1]);
      ui.sign(
        "Diğer " + result.cost + " + " + twin.cost,
        at,
        // It stands on the side away from the shown line.
        path.reduce((a, b) => (far(b) < far(a) ? b : a)),
      );
    }
  }
  const same = (q) => (p) => String(p) === String(q);
  // The line this one still leaves for a later city. A finger that stays in its cell
  // asks again on every move, so the last answer is kept.
  let freed = {};
  function freeFor(target, c) {
    const shore = s.levelId === "far-point";
    if (shore ? target.type !== "C" : s.levelId !== "double-demand") return;
    const key = [s.nextId, s.stage, !!s.notice, c.from, c.path].join();
    if (freed.key !== key)
      freed = {
        key,
        line: nextLines(s, c).find(
          (l) =>
            l.path &&
            l.id !== target.id &&
            (shore || !s.edges.some((e) => e.to === l.id)),
        ),
      };
    return freed.line;
  }
  // The finger leads the dashed line of the later city through this cell, on a copy
  // where the line of today already stands.
  function leadLater(q) {
    const { id, path } = aside ?? aimed,
      from = s.nodes.find((n) => same(path[0])(cell(n))).id,
      today = nodeName(s, offer.target.id),
      later = nodeName(s, id);
    if (proposal.path.some(same(q)))
      word = "Ortak kare: " + today + " hattı da buradan geçiyor.";
    else {
      const run = structuredClone(s);
      run.credits = Infinity;
      applyCommand(run, proposal);
      run.nodes.find((n) => n.id === id).active = true;
      const way = through(run, from, id, q);
      if (way?.length) {
        const [now, then] = [proposal.path, way].map(
          (p) => rules.step * (p.length - 1),
        );
        aside = { id, path: way, cost: then };
        word =
          today +
          " " +
          now +
          " + " +
          later +
          " " +
          then +
          " = " +
          (now + then) +
          " kredi. Bugün " +
          now +
          " ödenir.";
      } else word = "Bu kareden " + later + " için yol çıkmıyor.";
    }
    preview(offer.target, proposal.path);
    word = "";
  }
  // One free cell the offered line has to pass, picked by the player in its own
  // mode. It lives only as long as the offer. What is paid is the usual command.
  let pass = null,
    // The last way that was picked on the board instead of an offered one.
    ownWay = null;
  const passing = () =>
    offer?.paths[0].length && passes.includes(s.levelId)
      ? { on: !!pass }
      : null;
  function togglePass() {
    if (!passing()) return;
    pass = pass ? null : {};
    preview(offer.target, pass ? proposal.path : offer.paths[0]);
  }
  function passBy(q, led) {
    const [auto] = offer.paths,
      from = source.id,
      to = offer.target.id,
      // A cell of the shown line is left free, any other one is passed through. The
      // cell that is free already goes back to the usual way.
      free = !led && proposal.path.some((p) => String(p) === String(q)),
      back = pass.free && String(pass.cell) === String(q),
      path = back
        ? auto
        : free
          ? around(s, from, to, q)
          : through(s, from, to, q);
    if (back) {
      pass = {};
      return preview(offer.target, auto);
    }
    if (!path?.length) {
      // What was shown before stays, only the reason is new.
      pass.text = free
        ? "Bu kareyi boş bırakan bir yol yok. Önceki yol seçili."
        : closed(q)
          ? "Bu kare kapalı. Önceki yol seçili."
          : s.edges.some((e) => e.path.some((o) => String(o) === String(q)))
            ? "Burada başka bir hat var. Önceki yol seçili."
            : "Bu kareden geçilemiyor. Önceki yol seçili.";
      view.play("tile" + q, "invalid");
      preview(offer.target, proposal.path);
      return false;
    }
    const [mine, other] = compareLines(
        s,
        [path, auto].map((path) => ({ type: "BUILD_EDGE", from, to, path })),
      ),
      more = rules.step * (path.length - auto.length),
      both =
        mine?.cost != null &&
        other?.cost != null &&
        mine.stage === other.stage &&
        mine.second === other.second;
    ownWay = String(path) === String(auto) ? null : String(path);
    // What this way leaves is remembered like the difference of two offered ones.
    if (both && mine.cost !== other.cost)
      seen = {
        paths: [path, auto],
        to: mine.id,
        later: [mine.path.length, other.path.length],
      };
    pass = {
      cell: q,
      free,
      later: mine,
      text:
        (free ? "İşaretli kare boş kaldı. " : "") +
        (String(path) === String(auto)
          ? "Otomatik yol buna uyuyor."
          : both && !more && mine.cost === other.cost
            ? "Aynı ücret."
            : both
              ? nodeName(s, mine.id) +
                (mine.second ? " için ikinci hat " : " hattı ") +
                other.cost +
                " → " +
                mine.cost +
                " kredi. İki hat birlikte " +
                (rules.step * (auto.length - 1) + other.cost) +
                " → " +
                (rules.step * (path.length - 1) + mine.cost) +
                "."
              : more
                ? "Otomatik yoldan " +
                  Math.abs(more) +
                  " kredi " +
                  (more > 0 ? "fazla. " : "az. ") +
                  (mine ? nextText(s, mine, other.cost) : "")
                : "Aynı ücret. " + (mine ? nextText(s, mine, other.cost) : "")),
    };
    preview(offer.target, path);
    return true;
  }
  // Remembers what a line left free, and tells which of those cells a later line
  // to that city really runs through.
  function corridor(c) {
    const same = (path) => String(path) === String(c.path);
    if (left && c.to === left.to) {
      // Only with the length that was shown. Any other choice since then would
      // make the old saving a claim.
      const used =
        c.path.length === left.length && stands(left)
          ? c.path.filter((p) => left.cells.includes(String(p)))
          : [];
      left = null;
      return used;
    }
    const mine = seen?.paths.find(same);
    if (mine)
      leave(
        seen.to,
        mine,
        seen.later[seen.paths.indexOf(mine)],
        seen.paths.find((path) => path !== mine),
      );
    return [];
  }
  const stands = ({ lines }) =>
    lines.every((line) => s.edges.some((e) => String(e.path) === line));
  // The cells of `old` that `path` keeps off, for the later line to that city. What
  // an earlier line left for the same city still counts while that line stands.
  function leave(to, path, length, old) {
    const held = left?.to === to && stands(left) ? left : null,
      taken = path.map(String);
    left = {
      to,
      length,
      lines: [...(held?.lines ?? []), String(path)],
      cells: [...(held?.cells ?? []), ...old.map(String)].filter(
        (p) => !taken.includes(p),
      ),
    };
  }
  // Another source for the same line of level 3, so both can be tried on the board.
  function rival(target) {
    if (s.levelId !== "double-demand" || target.type !== "C") return;
    return s.nodes
      .filter((n) => sends(n) && n !== source)
      .map((n) => ({ from: n.id, path: route(s, n.id, target.id) }))
      .find(
        (c) =>
          supplied(s).has(c.from) &&
          validateCommand(
            { ...s, credits: Infinity },
            { ...c, type: "BUILD_EDGE", to: target.id },
          ).ok,
      );
  }
  // `drawn` are two ways one stroke can mean.
  function suggest(target, short, kept, drawn = kept?.drawn) {
    pass = null;
    // Where other lines have closed every free way, only the gate is left.
    const free = drawn?.[0] ?? route(s, source.id, target.id, ui.bridging),
      first = free.length ? free : gated(s, source.id, target.id),
      other = !drawn && twice && rival(target),
      second =
        drawn?.[1] ??
        (!other &&
          !forked({ from: source.id, to: target.id }) &&
          alternative(s, source.id, target.id, first));
    offer = {
      drawn,
      rival: !!other,
      target,
      paths: second ? [first, second] : [first],
      after: [],
      // The words once the later line and its price stand on the board.
      traced: [],
      later: [],
      gate: [],
    };
    const toll = s.level.gate?.price,
      cost = (path) => rules.step * (path.length - 1);
    // Once for the offer, not on every frame.
    if (first.length && offer.paths.some((p) => opens(s, p)))
      offer.after = offer.traced = offer.paths.map((path, i) => {
        const other = offer.paths[1 - i];
        return opens(s, path)
          ? "Hat " +
              cost(path) +
              " + açma " +
              toll +
              " kredi. Geçit bu oyunda açık kalır." +
              (other ? " Bedava yol " + cost(other) + "." : "")
          : "Bedava yol. Geçidi açarsan " +
              cost(other) +
              " + " +
              toll +
              " = " +
              (cost(other) + toll) +
              " kredi.";
      });
    else if (drawn?.[1])
      offer.after = offer.traced = drawn.map(
        (_, i) =>
          "Çizimin iki yola da uyuyor. Diğeri " +
          rules.step * (drawn[1 - i].length - 1) +
          " kredi.",
      );
    else if (second && s.level.endless) {
      const used = bridgeCells(s, first).length,
        more = rules.step * (second.length - first.length),
        left = bridgesLeft(s),
        [over, round] = offer.paths.map((p) => p.length - 1 + " kare");
      offer.after = [
        over +
          ", köprü hakkın " +
          (left - used) +
          " kalır. Köprüsüz " +
          round +
          ", " +
          more +
          " kredi fazla.",
        round +
          ", köprü hakkın " +
          left +
          " kalır. Köprülü " +
          over +
          ", " +
          more +
          " kredi ucuz.",
      ];
      offer.traced = offer.after;
    } else if (
      second &&
      s.levelId === "seasons" &&
      String(first.find((p) => p[1] === 6)) !==
        String(second.find((p) => p[1] === 6))
    ) {
      // The button holds the price. The summer is not chosen yet, so nothing is
      // said about what either way will save.
      offer.after = offer.traced = offer.paths.map(
        (p) =>
          s.credits -
          rules.step * (p.length - 1) +
          " kredin kalır, dar geçit " +
          (p.some(([x, y]) => x === 6 && y === 6) ? "dolar." : "boş durur."),
      );
    } else if (second) {
      const ways = offer.paths.map((path) => ({
        type: "BUILD_EDGE",
        from: source.id,
        to: target.id,
        path,
      }));
      offer.later = compareLines(s, ways);
      offer.gate = gate(s, ways, offer.later);
      offer.after = offer.traced = offer.later.map((line, i) =>
        nextText(s, line, offer.gate.length ? offer.later[1 - i].cost : null),
      );
      // Level 2 asks for a look at both ways first. Then the board tells the
      // price, so the words only say which line is not paid today.
      const [one, two] = offer.later;
      if (s.levelId === "short-path" && one?.path && two?.path) {
        const city = nodeName(s, one.id);
        offer.after = [0, 1].map(() => city + " için diğer yolu da dene.");
        offer.traced = offer.later.map(
          (l) =>
            "Kesikli yol " +
            city +
            "’ın " +
            (l.second ? "ikinci " : "") +
            "hattı. Bugün ödenmez.",
        );
      }
      if (offer.later.length)
        seen = {
          paths: offer.paths,
          to: offer.later[0].id,
          later: offer.later.map((l) => l.path?.length),
        };
    } else if (bridgeCells(s, first).length)
      offer.note = "Bu şehre köprüsüz yol yok.";
    else if (ui.bridging)
      offer.note = "Burada köprü yolu kısaltmıyor. Köprü hakkın kalır.";
    if (short && !bridgeCells(s, first).length)
      offer.note = "Köprü hakkın yetmiyor. Bu yol köprüsüz.";
    if (twice && (other || second)) {
      offer.slots = kept?.slots ?? [
        null,
        other || { from: source.id, path: second },
      ];
      offer.at = kept?.at ?? 0;
    }
    if (kept) {
      const { path, pass: pin } = kept.slots[kept.at];
      pass = pin;
      return preview(
        target,
        offer.paths.find((p) => String(p) === String(path)) ?? path,
      );
    }
    // After a step back the way that was chosen last is still the shown one.
    const same = offer.paths.find(
      (path) => String(path) === picked.get(source.id + target.id),
    );
    preview(target, same ?? first);
  }
  const picked = new Map();
  // Show the other offered line. Only the preview changes.
  function swap() {
    if (offer?.slots) {
      const { slots, target } = offer,
        at = 1 - offer.at,
        { drawn } = offer;
      source = node(s, slots[at].from);
      comparing = true;
      picked.set(source.id + target.id, String(slots[at].path));
      suggest(target, false, { slots, at, drawn });
    } else if (offer?.paths[1])
      choose(offer.paths.find((path) => path !== proposal.path));
  }
  function choose(path) {
    if (offer.slots && path !== proposal.path) return swap();
    comparing = true;
    picked.set(source.id + offer.target.id, String(path));
    if (path !== proposal.path) preview(offer.target, path);
  }
  // `pick` is a cell that was picked for this line before it could be drawn.
  function startLine(n, target, way, pick) {
    source = n;
    trail = [cell(n)];
    if (target) {
      suggest(target);
      const same = offer.paths.find((path) => String(path) === String(way));
      if (same) preview(target, same);
      if (pick) {
        pass = {};
        passBy(pick.cell, !pick.free);
      }
    } else {
      view.rebuild({
        path: [],
        exits: n.id,
        ends: true,
        forks: ui.forking ? crossroads() : [],
      });
      ui.guide(source);
    }
  }
  // Every place where a road lets a new line in or out.
  const crossroads = () =>
    [...new Set(s.edges.flatMap((e) => e.path.slice(1).map(String)))]
      .map((p) => p.split(",").map(Number))
      .filter((p) => forks(s, p));
  // The places to begin a branch at, lit on the board.
  function startFork() {
    clear();
    view.rebuild({ path: [], forks: crossroads() });
  }
  function down(e) {
    if (e.button !== 0 || ui.calm()) return;
    canvas.setPointerCapture(e.pointerId);
    const p = pos(e);
    fingers.set(e.pointerId, p);
    if (fingers.size > 1) {
      pinching = true;
      // Moving the map keeps the hub that is being placed.
      if (start?.ghost && drag) ui.place(start.ghost);
      if (ui.placing()) rest();
      // A line led through a picked cell stays as well, so the cells can be made bigger.
      else if (pass && !start?.fresh) {
        start = null;
        drag = false;
        preview(offer.target, proposal.path);
      } else if (draft) {
        start = null;
        drag = false;
      } else clear();
      return;
    }
    // Between two weeks a tap only looks at the coming week.
    if (s.choosing) {
      start = { p, travel: 0 };
      return;
    }
    const back = ui.signAt(e);
    if (back) {
      start = { p, back, travel: 0 };
      return;
    }
    // The pale hub is taken along by the finger, a little above it. A tap there
    // stays a tap.
    const ghost = ui.ghost();
    if (ghost) {
      const at = view.project(...ghost, 0.4);
      if (
        distance(p, at) < Math.max(22, 0.8 * view.scale()) ||
        String(view.pick(...p)) === String(ghost)
      ) {
        const foot = view.project(...ghost);
        start = {
          p,
          travel: 0,
          ghost,
          hold: [
            foot[0] - p[0],
            foot[1] - p[1] - (e.pointerType === "mouse" ? 0 : 34),
          ],
        };
        return;
      }
    }
    // The pin of a picked cell can be held at its foot or its head and led on. A
    // tap there still means what lies under it.
    if (
      pass?.cell &&
      !pass.free &&
      [0, 1.4].some((h) => distance(p, view.project(...pass.cell, h)) < 18)
    ) {
      const foot = view.project(...pass.cell);
      start = {
        p,
        travel: 0,
        pin: pass.cell,
        hold: foot.map((v, i) => v - p[i]),
        was: proposal.path,
        kept: pass,
      };
      return;
    }
    // The dashed line of the later city can be led by the finger as well. A tap on
    // it still means what it always did.
    const under = view.pick(...p);
    if (
      aimed &&
      offer &&
      !named(p) &&
      aimed.path.slice(1, -1).some(same(under)) &&
      !proposal.path.some(same(under))
    ) {
      start = { p, n: hit(p), travel: 0, later: under };
      return;
    }
    // The end of a draft is taken up again, whatever stands beside it.
    if (
      draft &&
      distance(p, view.project(...trail.at(-1))) <
        Math.max(26, 0.9 * view.scale())
    ) {
      start = { p, travel: 0, fresh: true, resumed: true };
      return;
    }
    // A tap on the board answers the question what to build.
    if (ui.mode === "pick") ui.mode = "build";
    // Where a branch begins is asked for, so a road counts before what stands near it.
    const n =
      ui.forking && !source && road(view.pick(...p))
        ? undefined
        : (hit(p) ?? below(p));
    start = { p, n, travel: 0 };
    // A road can be drawn from as well. A tap on it means the road.
    if (!n && ui.mode === "build" && !ready())
      start.road = road(view.pick(...p));
    if (
      ui.mode === "build" &&
      !source &&
      n?.active &&
      sends(n) &&
      !ui.weighs(n)
    ) {
      start.fresh = true;
      start.high = distance(p, view.project(n.x, n.y, 0.65)) > 22;
      if (start.high) start.ways = [p];
      startLine(n);
    }
  }
  const inside = (q) => q.every((v) => v >= 0 && v < s.level.size);
  const closed = (q) => s.level.obstacles.some((o) => String(o) === String(q));
  // The closed cell the pen has already answered.
  let stuck;
  // Leads the line on to this cell.
  function draw(dest) {
    let [x, y] = trail.at(-1);
    while (x !== dest[0] || y !== dest[1]) {
      const across = [x + Math.sign(dest[0] - x), y],
        down = [x, y + Math.sign(dest[1] - y)],
        // Closed ground stops the pen. It slides along it, so the free cells beside
        // it go on with the same line.
        next = (
          Math.abs(x - dest[0]) >= Math.abs(y - dest[1])
            ? [across, down]
            : [down, across]
        ).find((q) => String(q) !== String([x, y]) && !closed(q));
      if (!next) {
        if (stuck !== String(dest)) view.play("tile" + [x, y], "invalid");
        stuck = String(dest);
        break;
      }
      [x, y] = next;
      // Coming back to a cell drops the loop, which could never be built.
      const seen = trail.findIndex((q) => String(q) === String([x, y]));
      if (seen < 0) trail.push([x, y]);
      else trail.length = seen + 1;
    }
  }
  // Draws the straight way between two places of the screen.
  function lead(from, to) {
    const steps = Math.ceil((2 * distance(from, to)) / view.scale());
    for (let i = 1; i < steps; i++)
      draw(view.pick(...from.map((v, k) => v + ((to[k] - v) * i) / steps)));
  }
  function move(e) {
    if (!fingers.has(e.pointerId)) return;
    const old = fingers.get(e.pointerId),
      p = pos(e);
    fingers.set(e.pointerId, p);
    if (pinching) {
      if (fingers.size === 2) {
        const other = [...fingers.entries()].find(
          ([id]) => id !== e.pointerId,
        )[1];
        view.move(
          (p[0] - old[0]) / 2,
          (p[1] - old[1]) / 2,
          distance(p, other) / Math.max(1, distance(old, other)),
          p.map((v, i) => (v + other[i]) / 2),
        );
      }
      return;
    }
    if (!start) return;
    start.travel += distance(old, p);
    if (!drag && distance(start.p, p) < 7) return;
    drag = true;
    if (start.ghost) {
      const q = view.pick(p[0] + start.hold[0], p[1] + start.hold[1]);
      if (String(q) === String(start.over)) return;
      start.over = q;
      start.missed = inside(q) && !ui.carry(q) ? q : null;
      if (inside(q) && !start.missed) start.ghost = q;
      if (start.missed) {
        ui.carry(start.ghost);
        view.cross(q);
      }
      return;
    }
    if (start.pin) {
      const q = view.pick(p[0] + start.hold[0], p[1] + start.hold[1]);
      // Looked for once in every cell, not on every move.
      if (String(q) !== String(start.pin))
        start.missed = !inside(q) || !passBy(q, true);
      start.pin = q;
      return;
    }
    if (start.later) {
      const q = view.pick(...p);
      if (!same(q)(start.later) && inside(q)) leadLater(q);
      start.later = q;
      return;
    }
    // A building that was already picked by a tap can be dragged from as well.
    if (source && start.n === source && !start.fresh) {
      start.fresh = true;
      trail = [cell(source)];
    }
    if (start.road && !start.fresh) {
      start.fresh = true;
      source = start.road;
      trail = [cell(source)];
    }
    if (!start.fresh) {
      if (!start.n) view.move(p[0] - old[0], p[1] - old[1]);
      return;
    }
    start.ways?.push(p);
    const target = drawTarget(p);
    const dest = target ? cell(target) : view.pick(...p);
    // Within one cell nothing changes, so nothing is measured again either.
    const here = [dest, target?.id].join();
    if (start.here === here) return;
    start.here = here;
    start.round = undefined;
    offer = pass = null;
    // The finger only passed over the last building. The line does not go into it.
    if (start.past) trail = start.past;
    start.wall = !target && inside(dest) && closed(dest) && dest;
    // Off the board the line waits at its last cell and leads nowhere.
    if (!inside(dest)) {
      preview(null, trail);
      return;
    }
    // The name of a building floats over other cells. A swipe that began there is
    // drawn from the ground of the building, and so is its first bend: the place
    // that led the finger farthest round.
    const straight =
      !start.resumed && start.travel <= distance(start.p, p) * 1.05 + 2;
    start.twin =
      straight && start.ways && target && target !== source
        ? twin(p, target)
        : null;
    if (start.high) {
      const from = view.project(source.x, source.y),
        to = target ? view.project(target.x, target.y) : p;
      trail = [cell(source)];
      if (straight) {
        lead(from, to);
      } else {
        bent(p, to);
        start.high = false;
      }
    }
    start.past = target && target !== source && [...trail];
    draw(dest);
    // Back at the start nothing is drawn, so there is nothing to refuse either.
    if (target === source) {
      preview(null, trail);
      return;
    }
    // A straight swipe has no bend to keep, only the steps of the grid. It means the
    // plain line of that length, if there is one. Bends of the player stay.
    if (target && straight) {
      const direct = route(s, source.id, target.id);
      if (
        direct.length ===
        1 + Math.abs(source.x - target.x) + Math.abs(source.y - target.y)
      ) {
        preview(target, direct);
        return;
      }
    }
    const path = target ? tidy(target) : trail;
    // The stroke runs over closed ground, yet the game knows an open way. That one is
    // shown instead of a refusal. It is not what was drawn, so the lift only asks.
    start.round = target && roundabout(target, path);
    preview(target, start.round || path);
  }
  function roundabout(target, path) {
    const c = { type: "BUILD_EDGE", from: source.id, to: target.id },
      { reasonKey } = validateCommand(s, { ...c, path });
    // A stroke over a line has an answer of its own, about the right to cross.
    if (
      !["blocked", "path", "turns"].includes(reasonKey) ||
      needsBridge(s, { ...c, path })
    )
      return;
    const open = (path) => path && validateCommand(s, { ...c, path }).ok,
      plain = route(s, source.id, target.id),
      own = meant(target);
    // The finger picks among ways of the same length, a longer one is not offered.
    return own?.length === plain?.length && open(own)
      ? own
      : open(plain) && plain;
  }
  // A crooked stroke that cannot be built still says where it wants to pass: at the
  // place that lies farthest off the plain way, or halfway where no place does.
  function meant(target) {
    const off = ([x, y]) =>
        Math.abs(x - source.x) +
        Math.abs(y - source.y) +
        Math.abs(x - target.x) +
        Math.abs(y - target.y),
      cells = trail.slice(1, -1).filter((q) => !closed(q)),
      most = Math.max(...cells.map(off)),
      far = cells.filter((q) => off(q) === most);
    return far.length && through(s, source.id, target.id, far[far.length >> 1]);
  }
  // The stroke from the ground of the building round its farthest place.
  function bent(p, to) {
    const round = (q) => distance(start.p, q) + distance(q, p),
      bend = start.ways.reduce((a, b) => (round(b) > round(a) ? b : a));
    lead(view.project(source.x, source.y), bend);
    draw(view.pick(...bend));
    lead(bend, to);
    return bend;
  }
  // A stroke from a name can look straight and still have a corner on the ground. If
  // it leads round one clean corner, that way is kept beside the plain one.
  function twin(p, target) {
    const kept = trail;
    trail = [cell(source)];
    const [u, v] = [p[0] - start.p[0], p[1] - start.p[1]],
      bend = bent(p, view.project(target.x, target.y)),
      off =
        Math.abs(u * (bend[1] - start.p[1]) - v * (bend[0] - start.p[0])) /
        Math.hypot(u, v);
    draw(cell(target));
    const path = tidy(target),
      runs = [0];
    for (const [i, [x, y]] of path.entries())
      if (i)
        if (i > 1 && path[i - 2][0] !== x && path[i - 2][1] !== y) runs.push(1);
        else runs[runs.length - 1]++;
    // Its two long legs, not the steps of a crooked hand.
    const [one, two = 0] = runs.sort((a, b) => b - a);
    trail = kept;
    return off > view.scale() * 0.4 && one + two > 0.6 * (path.length - 1)
      ? path
      : null;
  }
  // The drawn line without the small hooks at its two buildings, where that fits.
  function tidy(target) {
    const path = unhook(unhook(trail).toReversed()).toReversed(),
      line = { type: "BUILD_EDGE", from: source.id, to: target.id, path };
    return validateCommand({ ...s, credits: Infinity }, line).ok ? path : trail;
  }

  // Pick the nearest visible segment with a finger-sized tolerance.
  function nearestEdge(p, limit = 22) {
    let nearest;
    for (const edge of s.edges) {
      for (let i = 1; i < edge.path.length; i++) {
        const [x, z] = edge.path[i - 1],
          [u, v] = edge.path[i];
        const center = view.project((x + u) / 2, (z + v) / 2, 0.2);
        const d = distance(p, center);
        if (d < limit) {
          limit = d;
          nearest = edge;
        }
      }
    }
    return nearest;
  }
  function up(e) {
    if (!fingers.has(e.pointerId)) return;
    move(e);
    fingers.delete(e.pointerId);
    if (pinching) {
      pinching = fingers.size > 0;
      return;
    }
    if (!start) return;
    if (s.choosing) {
      const p = pos(e);
      if (!drag) ui.glance(hit(p), view.pick(...p));
      start = null;
      drag = false;
      return;
    }
    // The map was moved under a draft, or its end was only touched.
    if (draft && drag !== !!start.fresh) {
      start = null;
      drag = false;
      return;
    }
    if (start.ghost && drag) {
      const { ghost, missed } = start;
      rest();
      ui.place(ghost);
      // Let go over a taken cell, it stays at the last free one and says why.
      if (missed) ui.explainPlace(missed);
      return;
    }
    if (start.back && !drag) {
      if (offer) {
        start = null;
        swap();
        return;
      }
      if (typeof start.back === "function") start.back();
      else ui.place(start.back);
      rest();
      return;
    }
    if (drag && start.later) {
      start = null;
      drag = false;
      return;
    }
    // The map was moved or the pin was led on. What is offered stays, unpaid.
    if (drag && (pass || aside) && !start.fresh) {
      const { missed, kept, was } = start;
      start = null;
      drag = false;
      // Let go over closed ground, the pin goes back to where it was taken.
      if (missed) pass = { ...kept, text: pass.text };
      preview(offer.target, missed ? was : proposal.path);
      return;
    }
    const p = pos(e),
      loc = view.pick(...p),
      n =
        drag && start.fresh
          ? drawTarget(p)
          : ((ui.forking && !source ? road(loc) : undefined) ??
            hit(p) ??
            below(p) ??
            // A road answers as the end of a line, or as the start that was asked for.
            (!drag && ui.mode === "build" && (source || ui.forking)
              ? road(loc)
              : undefined));
    // Names float over other cells, so the line does not go into one. Let go on a
    // name, the building is meant all the same: its line is shown, unpaid.
    const end = drag && start.fresh && !n && (named(p) ?? below(p));
    if (end && end !== source && end.type !== "P") {
      start = null;
      drag = false;
      suggest(end);
      return;
    }
    // Only a free spot of the board answers. A building or a name acts as always,
    // but the two ends of the line do nothing: a slip there must not pay for it.
    if (pass && !drag) {
      const at =
        named(p) ?? s.nodes.find((o) => String(cell(o)) === String(loc));
      if (!at || at === source || at === offer.target) {
        if (!at && inside(loc)) passBy(loc);
        start = null;
        return;
      }
    }
    // A tap on one of the two offered lines shows it. Paying stays with the button.
    const way =
      !drag &&
      !start.fresh &&
      ui.mode === "build" &&
      (offer?.paths[1] || offer?.rival)
        ? pickWay(
            p,
            offer.rival ? offer.slots.map((slot) => slot.path) : offer.paths,
          )
        : undefined;
    if (way !== undefined) {
      if (way) choose(way);
      start = null;
      return;
    }
    const edge =
      ui.mode === "remove"
        ? // A name hides the line below it. Only a tap right on the line means it.
          // The pale name of a later city has nothing to delete and hides nothing.
          nearestEdge(p, named(p)?.active ? 8 : 22)
        : // On a bridge the upper line, which is the later one.
          (s.edges
            .filter((e) =>
              e.path.slice(1, -1).some((q) => String(q) === String(loc)),
            )
            .at(-1) ??
          (n || ui.canPlace(loc) ? undefined : nearestEdge(p, 14)));
    // The gate is small and stands between buildings, so it is asked for first.
    const { gate: portal } = s.level;
    if (
      portal &&
      !drag &&
      !source &&
      !edge &&
      ui.mode === "build" &&
      !named(p) &&
      portal.cells.some(([x, y]) => distance(p, view.project(x, y, 0.7)) < 20)
    ) {
      start = goal = null;
      clear();
      ui.explainPlace(portal.cells[0]);
      return;
    }
    // The first line may begin at the city: by a tap, or drawn back to its source.
    if (goal && !drag && n && sends(n)) {
      const city = goal;
      start = goal = null;
      view.tap(p, n, loc);
      startLine(n, city);
      return;
    }
    // Any city can be drawn back to its source, not only the first one.
    if (
      drag &&
      start.n &&
      n &&
      sends(n) &&
      (ui.stray(start.n) ||
        (ui.mode === "build" &&
          !start.fresh &&
          !source &&
          n.active &&
          start.n.active &&
          start.n.type === "C"))
    ) {
      const city = start.n;
      start = null;
      drag = false;
      startLine(n, city);
      return;
    }
    const stray = !drag && !source && ui.stray(n, edge);
    goal = stray && n ? n : null;
    if (!drag || (start.fresh && n)) view.tap(p, n, loc, edge);
    if (!n && !edge) view.trace();
    if (drag) {
      if (start.fresh && n && proposal?.to === n.id) {
        const c = proposal;
        // What touches a road is never paid by the stroke itself: a line may only have
        // passed there. It waits beside the place for its yes.
        if (forked(c)) {
          start = null;
          drag = false;
          suggest(n, false, null, [c.path]);
          return;
        }
        if (start.round) {
          start = null;
          drag = false;
          suggest(n, false, null, [c.path]);
          return;
        }
        // A stroke through the gate is never a purchase by itself. Both ways are shown.
        if (opens(s, c.path)) {
          const free = route(s, c.from, c.to);
          start = null;
          drag = false;
          suggest(
            n,
            false,
            null,
            [c.path, free].filter((p) => p.length),
          );
          return;
        }
        // Without a right to cross, the way round is shown at once. Nothing is paid.
        if (needsBridge(s, c) && route(s, c.from, c.to).length) {
          start = null;
          drag = false;
          suggest(n, true);
          return;
        }
        // The stroke fits two ways. Both are shown, and nothing is paid yet.
        const { twin } = start,
          fits = (path) => validateCommand(s, { ...c, path }).ok;
        if (twin && String(twin) !== String(c.path) && fits(twin)) {
          start = null;
          drag = false;
          suggest(n, false, null, [c.path, twin].filter(fits));
          return;
        }
        clear();
        ui.command(c);
      } else if (ui.placing()) rest();
      else if (start.fresh && !n && inside(loc) && trail.length > 2) {
        // Let go too early, the line so far stays. Nothing is paid.
        start = null;
        drag = false;
        draft = true;
        preview(null, trail);
      } else clear();
    } else if (ui.weigh(n)) {
      // It is measured from the shown hub, which stays where it is.
    } else if (stray) {
      // The factory answers instead of a card.
    } else if (ui.mode === "build" && source) {
      if (start.fresh && (ui.troubled(n) || n?.type === "C")) {
        clear();
        ui.inspect(n);
      } else if (!start.fresh) {
        if (n && source !== n) {
          // A refused line stays on screen, so the reason can be read.
          if (proposal?.to === n.id && n.type === "J") {
            // The yes of a road stands beside it.
          } else if (proposal?.to === n.id && validateCommand(s, proposal).ok) {
            const c = proposal;
            clear();
            ui.command(c);
          } else if (
            onward(s, source).length >= doors(source) ||
            ["direction", "duplicate"].includes(
              validateCommand(s, {
                type: "BUILD_EDGE",
                from: source.id,
                to: n.id,
              }).reasonKey,
            )
          ) {
            // No line can go there from here, so the tap means the other building.
            clear();
            if (n.type === "J") ui.inspect(null, edge);
            else if (n.type === "C" || !n.active || !sends(n)) ui.inspect(n);
            else startLine(n);
          } else if (draft) {
            // The building that the draft was meant for.
            draw(cell(n));
            const path = tidy(n),
              c = { type: "BUILD_EDGE", from: source.id, to: n.id };
            draft = false;
            const way = [path, meant(n)].find(
              (path) => path && validateCommand(s, { ...c, path }).ok,
            );
            suggest(n, false, null, way && [way]);
          } else suggest(n);
        } else {
          // An empty exit goes on with the line, a used one leads to its line.
          const exit = !offer && door(p);
          if (exit && !exit.edge) ui.guide(source);
          else {
            const at = source;
            clear();
            if (exit) ui.inspect(null, exit.edge);
            else if (n === at)
              if (n.type === "J") ui.inspect(null, onward(s, n)[0], loc);
              else ui.inspect(n);
          }
        }
      }
    } else if (ui.mode === "remove") {
      if (edge) ui.remove(edge);
      else if (n) {
        // A building is not a line. Its card leads to the lines it has.
        ui.mode = "build";
        clear();
        ui.inspect(n);
      } else ui.message("Silmek için hattın ortasına dokun.");
    } else if (ui.forking && n?.type === "J") startLine(n);
    else if (ui.mode !== "hub" && (n || edge)) ui.inspect(n, edge, loc);
    else if (n && ui.place(cell(n))) {
      // A terminal stands on a city.
    } else if (!s.completed && (n || !ui.place(loc))) {
      // The hub that is looked at stays, so one slip costs no plan.
      if (ui.asking() === undefined && !ui.placing()) clear();
      ui.explainPlace(n ? cell(n) : loc);
    }
    start = null;
    drag = false;
  }
  // A finished offer that could be built now, so the plan can try it.
  const ready = () =>
    !s.notice &&
    !s.completed &&
    !drag &&
    !!proposal?.to &&
    validateCommand(s, proposal).ok;
  // Keep that offer, but show and select nothing.
  function hold() {
    const keep = ready() && { source, offer, pass, command: proposal };
    cancel();
    held = keep;
  }
  const pending = () =>
    held && validateCommand(s, held.command).ok ? held.command : null;
  function restore() {
    const command = pending();
    if (!command) return false;
    ({ source, offer, pass } = held);
    held = null;
    preview(node(s, command.to), command.path);
    return true;
  }
  function cancel() {
    held = null;
    fingers.clear();
    pinching = false;
    clear();
  }
  for (const [event, fn] of Object.entries({
    pointerdown: down,
    pointermove: move,
    pointerup: up,
    pointercancel: cancel,
    // A tap can open a window. Its late click would press the button that
    // appeared under the finger, such as the one that confirms a deletion.
    touchend: (e) => e.cancelable && e.preventDefault(),
    wheel: (e) => {
      e.preventDefault();
      view.move(0, 0, Math.exp(-e.deltaY * 0.001), pos(e));
    },
  }))
    canvas.addEventListener(event, fn, { signal });
  // The same question from an open panel, where the page has the finger.
  const wayAt = ({ clientX, clientY }, paths) =>
    pickWay(pos({ clientX, clientY }), paths);
  // The bare cell there, for a way that has to pass it.
  const nodeAt = (e) => hit(pos(e));
  const cellAt = ({ clientX, clientY }) => {
    const p = pos({ clientX, clientY }),
      q = view.pick(...p);
    if (
      inside(q) &&
      !named(p) &&
      !s.nodes.some((n) => String(cell(n)) === String(q))
    )
      return q;
  };
  return {
    cancel,
    swap,
    passing,
    // Whether the line on the board has another choice beside it, and which is shown.
    turning: () => (offer?.slots ? offer.at + 1 : 0),
    // Two ways of one stroke cost what they cost, unlike the pair the game offers.
    drawn: () => !!offer?.drawn?.[1],
    togglePass,
    drafted: () => draft,
    wayAt,
    cellAt,
    nodeAt,
    corridor,
    leave,
    led: ({ path }) => String(path) === ownWay,
    startLine,
    startFork,
    // The line to this city begins with the next building that is tapped.
    aimAt: (city) => {
      clear();
      goal = city;
    },
    ready,
    hold,
    pending,
    restore,
  };
}
