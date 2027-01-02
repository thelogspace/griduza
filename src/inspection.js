import { element, get, offerRow } from "./dom.js";
import { figures } from "./results.js";
import {
  behind,
  bridgeCells,
  ends,
  fair,
  forks,
  kindOf,
  network,
  nextTrip,
  opened,
  opensAt,
  output,
  rateOf,
  route,
  sails,
  shortageOf,
  siblings,
  studies,
  rises,
  paid,
  starsFor,
  trial,
  trialLine,
  trialUpgrade,
  trialPay,
  trialWiden,
  validateCommand,
  widening,
} from "./game.js";
import { rules } from "./config.js";
import {
  changeFeed,
  cutPlans,
  countable,
  explain,
  feedFrom,
  feedPlan,
  feedRoutes,
  feeder,
  fedBy,
  chain,
  nextFeeds,
  growsTo,
  moves,
  playPlan,
  shortNow,
  detour,
  waiting,
  twoPlans,
  twoWays,
  redraw,
  canRedraw,
  receivers,
  spares,
  looksAhead,
  directLines,
  lastExit,
  blockade,
  rescue,
  openPair,
  pairPlan,
  strain,
  kindNames,
  arrived,
  lineText,
  linePlan,
  nextLines,
  noLine,
  reroute,
  spare,
  supplied,
  supplier,
  upstream,
  swing,
  needed,
} from "./guide.js";
import { vow, vowLine } from "./vow.js";
import { boatNow, ready, timetable } from "./ferry.js";
import { row as crateRow } from "./crates.js";
import { calmDetail, calmNow } from "./calm.js";
import {
  choices,
  decisive,
  effect,
  heldBy,
  labIdle,
  switches,
  timedCard,
} from "./timed.js";
export function createInspection(
  s,
  view,
  ui,
  panel,
  {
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
  },
) {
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
      note = element("small");
    note.className = "span";
    note.textContent = count
      ? text + ": son " + count + " turun ortalaması"
      : "Oyun başlayınca ölçülür.";
    body.append(note);
  }
  // Up to three short columns in each row, so two choices or two sides of the map
  // are read in the same order.
  function table(head, rows) {
    const el = element("div"),
      title = element("small");
    el.className = "choices";
    title.textContent = head;
    el.append(title);
    for (const [className, ...texts] of rows) {
      const row = element("div");
      row.className = className;
      for (const text of texts) {
        const cell = element("span", text);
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
      n.type === "H" && joined ? "Merkeze yeterince paket gelmiyor." : text;
    // The buttons below already offer the way out, so say what the numbers mean.
    if (n === cause && n.type !== "C" && (spare(s, short) || !n.upgraded))
      why =
        "Her tur " +
        short.needs +
        " paket gerekiyor, " +
        short.gives +
        (n.type === "H" ? " dağıtabiliyor." : " üretiliyor.") +
        (spare(s, short) ? "" : " Boş çıkışı olan fabrika yok.");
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
      box = element("div"),
      details = element("details"),
      row = offerRow(box);
    const summary = element("summary", "Depo ve kredi");
    details.append(summary);
    row("Depoda", n.stock + " paket", details);
    row("Depo yeri", n.cap + " → " + (n.cap + rules.upgradeCap), details);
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
            : "Yükseltmek şimdi işe yaramaz. Giden paket artmaz.",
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
      const city = panel.saving && node(panel.saving),
        way = city && rescues(city)[0],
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
          table("10 turda teslimat", [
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
          name(panel.saving) + " hattıyla birlikte 10 turda",
          change(trialLine(s, steps, stage)),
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
          const note = element(
            "div",
            who + (what || "Teslimat değişmez."),
            "wide",
          );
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
          "Yükseltmek şimdi işe yaramaz. Giden paket artmaz." +
            (stage + 1 < s.level.stages.length && compare(stage + 1).total > 0
              ? " Gelecek aşamada işe yarar."
              : ""),
        );
    }
    if (cost > s.credits)
      box.append(cost + " kredi tutuyor. " + needed(cost - s.credits));
    else {
      row("Kredin", s.credits + " → " + (s.credits - cost), details);
      const stars = [0, cost].map((v) => starsFor(s.level, paid(s, v)));
      if (!endless && stars[0] !== stars[1])
        row("Yıldız", stars.map((v) => "★".repeat(v)).join(" → "));
      // The credits spent here are the ones these lines will need.
      if (!endless) plan = linePlan(s, { type: "UPGRADE_HUB", id: n.id });
      if (plan.lines.length) {
        row("Sonraki hatlar yaklaşık", lineList(plan.lines), details);
        if (plan.text) {
          const total = element("b");
          total.className = plan.left < 0 ? "lack" : "";
          total.textContent = plan.text;
          (plan.left < 0 ? box : details).append(total);
        }
      }
    }
    if (blockedCity) {
      const next = plan.lines.find((l) => l.id === blockedCity.id);
      const note = element(
        "div",
        name(lines[0].id) + " hattı son çıkışı kullanır.",
        "outlet",
      );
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
      panel.asked = hub;
      ui.startLine(n, target);
    },
  ];
  // The measured line opens as a preview. Nothing is paid, and giving it up leads
  // back to the panel it came from.
  const drawTo = ({ id, line, cost }, back, label = name(id) + " hattı") => {
    const [from, to] = [line.from, id].map((id) => node(id));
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
  // The ways into a full network, counted again
  // only when the network changed.
  function rescues(city) {
    const key = [
      city.id,
      s.stage,
      s.credits,
      ...s.edges.map((e) => e.id),
      ...s.nodes.map((n) => Number(!!n.upgraded)),
    ].join();
    if (panel.ways.key !== key)
      panel.ways = {
        key,
        plans: rescue(s, city),
      };
    return panel.ways.plans;
  }
  // What is left of the way the player began. A line that was not sold, or was
  // taken back, leads to the city again, and a linked city ends it.
  function nextStep(selection, feedback) {
    const city = node(panel.saving),
      lines = s.edges.filter((e) => e.to === panel.saving).length;
    if (s.completed || lines) {
      panel.saving = null;
      return;
    }
    if (ui.mode !== "build" || s.notice || feedback) return;
    if (selection.source || selection.command || selection.focus) return;
    const plan = rescues(city)[0],
      step = plan?.steps[0];
    if (step?.type === "UPGRADE_HUB")
      return {
        title: name(step.id) + " için yükseltme",
        text:
          step.cost +
          " kredi. Ardından " +
          name(panel.saving) +
          " hattı " +
          plan.line.cost +
          " kredi.",
        next: step.id,
        upgrade: step.id,
      };
    if (step?.type === "BUILD_EDGE")
      return {
        title: name(step.from) + " → " + name(panel.saving),
        text: step.cost + " kredi. Kurarsan " + plan.credits + " kredin kalır.",
        next: step.from,
        draw: node(step.from),
        destination: city,
      };
  }
  // What a plan of several steps adds up to, side by side below its rows.
  function totals(box, rows) {
    const el = element("div");
    box.className = "offer";
    el.className = "totals";
    box.append(rows, el);
    return (label, value) => {
      const item = element("span"),
        b = element("b");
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
      box = element("div"),
      row = totals(box, rows),
      stars = [s.spent, spent].map((v) =>
        starsFor(s.level, Math.max(s.peak, v)),
      );
    row("Kredin", s.credits + " → " + credits);
    if (stars[0] !== stars[1])
      row("Yıldız", stars.map((v) => "★".repeat(v)).join(" → "));
    return { box, row };
  }
  // One way out of a full network: every step with its price, the old line pale
  // and the new one drawn on the board. Nothing is sold or built here.
  function showRescue(city, plans, at = 0) {
    const { cut, steps, line } = plans[at],
      body = element("div"),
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
      !reason(n)
    )
      return [];
    return moves(s, n);
  }
  // The reason, in few words beside the building where the cubes get stuck.
  function tellWhy({ cause, shared }) {
    const { type, x, y } = shared ?? cause,
      // A narrow way is told on the line itself, not on the city behind it.
      way =
        !shared && type === "C" && s.edges.find((e) => e.to === cause.id)?.path;
    panel.because = sign(
      shared
        ? "Depo dolu"
        : { H: "Çıkış dolu", P: "Üretim yetmiyor", C: "Hat dolu" }[type],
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
      body = element("div"),
      box = element("div"),
      cost = s.credits - credits,
      say = (label, value) => {
        const el = element("div"),
          b = element("b");
        b.textContent = value;
        el.append(label + " ", b);
        box.append(el);
      },
      wide = (text) => {
        const el = element("div", text, "wide");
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
              (c.change > 0 ? "daha" : "az"),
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
        "Gelecek aşamada " +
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
    const more = element("details"),
      head = element("summary");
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
          {
            raise: "Yükselt · ",
            line: "Hat çiz · ",
            swap: "Fabrikasını değiştir",
          }[kind] + (cut ? "" : cost + "\u00a0kredi"),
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
                  swap: "Başka fabrikayı dene",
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
    panel.effects = new Map(changes.map((c) => [c.id, c.change]));
    panel.soon = new Set(later.map((c) => c.id));
    tellWhy(short);
    // The building of the other move answers on the board like its button.
    if (other && other.node !== with_)
      panel.feeds = { makers: [node(other.node)], branch: () => follow(go) };
    update();
    pin();
  }
  // Both cities of level 6 on one board: the first line drawn through, the next
  // one dashed. Only the first one is paid here.
  // The first city can be fed from another building as well: a tap on it moves the
  // first line, and what is left for the second one is counted again.
  function showPair(first, from = null, miss = "") {
    const { lines, total, left, bare, why } = pairPlan(s, first, from),
      [now, then] = lines;
    if (!then) {
      inspect(node(first));
      return;
    }
    const body = element("div"),
      rows = table(
        "İki hat birlikte",
        lines.map((l, i) => [
          "",
          i + 1 + ". " + name(l.id),
          l.cost === null ? "—" : name(l.from),
          l.cost === null ? "yol yok" : l.cost + " kredi",
        ]),
      ),
      box = element("div"),
      row = totals(box, rows);
    const net =
      !bare &&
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
      const note = element("div");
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
        const note = element("div");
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
    }
    box.classList.toggle("loss", !!bare || left < 0);
    body.append(box);
    modal(
      name(now.id) + " ve " + name(then.id),
      body,
      [
        ...(now.cost === null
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
                    node(then.id),
                  );
                },
                now.cost > s.credits,
              ],
            ]),
        ["Önce " + name(then.id), () => showPair(then.id)],
        ["Kapat", resume],
      ],
      "inspect pinned",
    );
    const drawnLines = lines.filter((l) => l.path);
    mark(
      drawnLines.map((l) => ({ ...l, rank: lines.indexOf(l) + 1 })),
      s.nodes.filter((n) => lines.some((l) => l.from === n.id)),
      now.path && {
        path: now.path,
        own: [],
        ok: true,
        solid: true,
        later: then.path,
        also: [then.from],
      },
    );
    if (net) {
      // The names keep their prices. Only a city that goes short says so.
      panel.takes = shares10(net.cities.filter((c) => c.delivered < c.need));
      panel.keep.push(
        ...s.nodes.filter(
          (n) => panel.takes.has(n.id) && !panel.keep.includes(n),
        ),
      );
      update();
    }
    pin();
    // Another source of that city answers on the board. Whoever answers keeps its name.
    const makers = s.nodes.filter(
      (n) => n.type !== "C" && n.id !== now.from && n.active,
    );
    panel.keep.push(...makers.filter((n) => !panel.keep.includes(n)));
    update();
    if (makers.length)
      panel.feeds = {
        makers,
        branch: (n) =>
          follow(() =>
            pairPlan(s, now.id, n.id)
              ? showPair(now.id, n.id)
              : showPair(
                  first,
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
    if (refund) row("Eski hattan gelen", "+" + -refund);
    for (const { id, made, sent } of makers.filter((m) =>
      behind.some((n) => n.id === m.id),
    ))
      row(name(id), "üretir " + perTurn(made) + " · yollar " + perTurn(sent));
    const pays = ([text]) =>
        Number(/^(Fabrikasını değiştir|Hat kur)/.test(text)),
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
                  ? "Fabrikasını değiştir"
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
    panel.takes = shares10(cities);
    panel.feeds = {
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
    panel.takes = shares10(cities);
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
        : "Her tur üretilen / istenen",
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
      note = element("div");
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
            ? "Bir fabrikaya dokun, yalnız onun hatlarını gör."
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
      if (makers.length > 1) panel.feeds = { makers, branch };
    };
    box.append(note);
    let other, cut;
    for (const e of incoming) if ((other ??= reroute(s, e))) cut ??= e;
    return { box, feeding, makers, branch, other, cut };
  }
  // The one step that answers the reason above: the full hub, or the source of the
  // city that has grown.
  function relieve({ cause }) {
    if (cause.type === "H") {
      const hub = node(cause.id);
      return [[name(hub.id) + "\u00a0· İncele", () => inspect(hub)]];
    }
    return [];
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
    const box = element("div"),
      row = offerRow(box),
      { fullSample, now, then } = trialWiden(s, e.id),
      { total, text } = swing(s, now, then),
      lack = widening(e) - s.credits,
      // The hub at either end, over the very same turns. It is only named where it
      // would really bring something.
      hub = [e.from, e.to].map(node).find((n) => n.type === "H" && !n.upgraded),
      raised =
        hub && fullSample && trialPay(s, { type: "UPGRADE_HUB", id: hub.id }),
      more = raised?.fullSample ? swing(s, raised.now, raised.then) : null;
    box.className =
      "offer" + (!fullSample || total > 0 ? "" : total ? " loss" : " flat");
    row("Her tur taşıdığı", e.cap + " → " + 2 * e.cap + " paket");
    row(
      "Kredin",
      s.credits + (lack > 0 ? " · " + lack + " eksik" : " → " + -lack),
    );
    const note = element("div"),
      lacking = madeText(ends(s, node(e.to))[0]);
    note.append(
      !fullSample
        ? "Bu hattın ne kadar yarayacağı hesaplanamadı."
        : text
          ? (total ? "" : "Toplam teslimat aynı kalır. ") + "10 turda " + text
          : "Teslimat şimdi değişmez. " +
            (lacking ||
              (e.flow < e.cap
                ? "Bu hatta zaten boş yer var."
                : "Sorun bu hatta değil.")),
    );
    box.append(note);
    const end = node(e.to),
      lacks =
        end.demand -
        e.cap -
        s.edges.reduce((v, l) => v + (l.to === e.to ? l.cap : 0), 0);
    if (end.type === "C" && lacks > 0)
      note.append(" Genişletsen de her tur " + lacks + " paket eksik kalır.");
    if (more?.total > 0) {
      const other = element("div");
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
          ? "hat en fazla " + sum("cap")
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
        plan.alone ? "İkisi birlikte" : "10 turda gelen",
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
        "Hatlar yine her tur " + (city.demand - room) + " paket az taşır.",
      first.bridges.length > 0 && "Köprü hakkı kullanır.",
      !miss &&
        !picks[at].cell &&
        (other
          ? "Kesikli hatta dokun, onu değiştir."
          : "Haritada fabrikayı ya da yolun karesini seç."),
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
    panel.effects = new Map(
      then.cities
        .map((c, i) => [c.id, c.delivered - now.cities[i].delivered])
        .filter(([, v]) => v),
    );
    panel.feeds = {
      makers,
      branch: (n) => {
        if (n.id !== line.from) follow(() => choose({ from: n.id }));
      },
    };
    panel.routes = {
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
    const fed = behind(s, hub.id);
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
        " her tur " +
        sent +
        " / " +
        output(hub) +
        " paket dağıtıyor" +
        (sent >= output(hub) ? ", çıkışı dolu." : ".")
      : from.type === "P"
        ? name(from.id) +
          " her tur " +
          from.rate +
          " paket üretiyor, deposunda " +
          from.stock +
          " paket var."
        : from.type === "J"
          ? "Bu yolu birkaç hat birlikte kullanıyor."
          : name(from.id) + " fabrikaya bağlı değil.";
    const last = at === lines.length - 1;
    modal(
      name(city.id) + " · " + (at + 1) + "/" + lines.length,
      body,
      [
        last ? ["Şehre dön", home] : ["Fabrikaya doğru", go(at + 1)],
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
    panel.routes = {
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
      const b = element("button", name(from.id) + " ↗ göster", "diagnosis");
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
      ? "Fabrikalar her tur " +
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
      panel.routes = { paths: [e.path, []], shown: e.path, by };
      return;
    }
    const { command, cost, refund, toll, net, later, own, free, gate, shut } =
        way,
      // What the cities get is known where the level counts its packages.
      then = s.level.timed && effect(s, command),
      lack = net - s.credits,
      body = element("div"),
      box = element("div"),
      note = element("div"),
      row = offerRow(box);
    box.className = "offer";
    row("Yeni kareler", cost ? "−" + cost : "0");
    if (toll) row("Geçit", "−" + toll);
    row("Bırakılan", "+" + refund);
    row("Fark", net > 0 ? "−" + net : net < 0 ? "+" + -net : "0");
    row(
      "Kredin",
      s.credits + (lack > 0 ? " · " + lack + " eksik" : " → " + -lack),
    );
    const stars = [0, net].map((v) => starsFor(s.level, paid(s, v)));
    if (stars[0] !== stars[1])
      row("Yıldız", stars.map((v) => "★".repeat(v)).join(" → "));
    // The later saving is only real for a player who builds that line as well.
    note.textContent =
      miss +
      (then
        ? then.by.size
          ? then.text
          : "Aynı kareler yeniden ödenmez. Taşıdığı paket değişmez."
        : !later
          ? "Aynı kareler yeniden ödenmez."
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
    if (then) rehearse(then.by);
    panel.routes = {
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
        ? "Yükseltme için " + needed(upgrade - left)
        : upgrade
          ? "Önce hattı kur. İki şehre de paket yetişmesi için merkezi yükselt."
          : hub
            ? "Merkez iki şehre de yetişir."
            : "Merkezi yükseltmen gerekmez.",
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
      panel.routes = {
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
    panel.effects = new Map(short.map((c) => [c.id, c.delivered - c.need]));
    panel.soon = new Set(shut.map((c) => c.id));
    update();
    pin();
    if (other)
      panel.feeds = { makers: [node(other.from)], branch: () => follow(go) };
  }
  // The rows and the note of a card that compares two ways.
  function sheet() {
    const body = element("div"),
      box = element("div"),
      note = element("div");
    box.className = "offer flat";
    body.append(box, note);
    return {
      body,
      note,
      row: (label, value) => {
        const el = element("div"),
          b = element("b");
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
      row(again ? "Bırakılan" : "Eski hattan gelen", "+" + refund);
    if (steps.length > 1) row("Toplam", total + " kredi");
    row("Kredin", s.credits + (left < 0 ? "" : " → " + left));
    if (left < 0) row("Eksik", -left + " kredi");
    const stars = [other, plans[at]].map((p) =>
      starsFor(s.level, paid(s, p.total)),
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
    note.prepend(miss, brief && !refund ? "Eski hattan kredi gelmez. " : "");
    const draw = () => ui.startLine(node(last.from), node(city), null, pick);
    const next = () => {
      if (!upgrade) return draw();
      modal(
        name(upgrade.id) + " yetişmiyor",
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
          ? "Fabrikasını değiştir"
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
              if (!s.edges.some((e) => String(e.path) === String(first.path)))
                return;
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
    panel.routes = {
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
        "Hazır hattan gelen",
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
            panel.guarded = e.id;
            ui.startLine(node(line.from), waits);
          },
          left < 0,
        ],
        ...(at ? [] : [["Keserek dene", go]]),
        ...(fed ? [["Diğer yolu gör", () => showOther(e, fed, s.stage)]] : []),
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
    panel.takes = new Map([[e.to, gets.delivered + "/" + gets.need]]);
    update();
    pin();
    panel.routes = { paths: [e.path, line.path], shown: line.path, go };
  }
  // The line that was measured with the new way can be looked at next. A closed
  // city only gets the stage it opens in. Nothing is built by itself.
  function offerLater({ path }, later) {
    if (!later || !s.edges.some((e) => String(e.path) === String(path))) return;
    const { id, path: way } = later,
      from = s.nodes.find((n) => String([n.x, n.y]) === String(way[0])).id,
      open = node(id).active,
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
    panel.onward = { from, to: id, next: s.nextId, turn: s.undo, later, open };
    guide();
  }
  const without = (e) => s.edges.filter((o) => o !== e);
  const build = (c) => () => {
      ui.mode = "build";
      send(c);
    },
    brief = (id) => name(id).replace(" fabrikası", "");
  // A line of a timed level. Its steps stand side by side like the parts of a hub. The
  // pressed one shows on the board what it changes, and only the button pays.
  function timedLine(e, key, at) {
    const boat = sails(s.level, e.path),
      body = element("div", null, "timed"),
      own = e.path.slice(1, -1),
      back = -validateCommand(s, { type: "DELETE_EDGE", id: e.id }).cost,
      steps = [],
      put = (key, title, verb, c, picture) => {
        const { cost, toll = 0, ok } = validateCommand(s, c);
        steps.push({ key, title, verb, c, cost, toll, ok, picture });
      };
    if (!s.completed) {
      if (s.level.wide && !e.wide && !boat)
        put(
          "widen",
          "Genişlet",
          "Hattı genişlet",
          { type: "WIDEN_LINE", id: e.id },
          { path: [], own, wider: e.id },
        );
      // Lines out of one building take turns, unless one of them goes first.
      if (siblings(s, e).length) {
        const title = e.first ? "Sırayla gönder" : "Önce " + name(e.to);
        put("first", title, title, { type: "PUT_FIRST", id: e.id });
      }
      for (const c of switches(s, e))
        put("move" + c.to, name(c.to) + " için taşı", "Hattı taşı", c, {
          from: e.from,
          to: c.to,
          path: c.path,
          ok: true,
          solid: true,
          fade: e.id,
        });
    }
    for (const o of steps) Object.assign(o, effect(s, o.c));
    // What brings most and can be paid is shown first.
    const rank = ({ ok, more }) => (ok ? 1e6 : 0) + more,
      best = (list) =>
        list.reduce((a, o) => (a && rank(a) >= rank(o) ? a : o), undefined),
      picked = steps.find((o) => o.key === key) ?? best(steps),
      moves = steps.filter((o) => o.key.startsWith("move")),
      shown = steps.filter(
        (o) =>
          !moves.includes(o) ||
          o === (moves.includes(picked) ? picked : best(moves)),
      ),
      price = ({ cost, c }) =>
        !cost
          ? "ücretsiz"
          : (c.type !== "REROUTE_EDGE" ? "" : cost > 0 ? "−" : "+") +
            Math.abs(cost) +
            " kredi",
      go = (key) => () => follow(() => timedLine(e, key));
    if (boat) {
      // What waits at the pier as a picture, the timetable under it.
      const waits = crateRow(ready(s, e), s.level.ferry.load, "berth");
      waits.role = "img";
      waits.ariaLabel = boatNow(s, e);
      body.append(
        waits,
        element(
          "p",
          "Vapur " +
            timetable(s.level) +
            ". Sıradaki " +
            nextTrip(s) +
            " tur sonra." +
            (s.level.wide ? " Vapur hattı genişlemez." : ""),
        ),
      );
    } else
      body.append(
        element(
          "p",
          (e.flow >= e.cap && !s.edited
            ? "Yol dolu · " + e.flow + "/" + e.cap + ". "
            : "") +
            "Her tur " +
            (sample([e]).length ? "ortalama " + mean([e]) + ", " : "") +
            "en fazla " +
            e.cap +
            " paket.",
        ),
      );
    let held;
    if (picked) {
      // One step alone needs no choice. Its words and its button say it all.
      if (shown.length > 1)
        body.append(
          choices(
            shown.map((o) => ({ ...o, price: price(o), go: go(o.key) })),
            picked.key,
          ),
        );
      held = picked.key === "widen" && picked.more <= 0 && heldBy(s, e);
      const lack = picked.cost - s.credits,
        { cost, toll } = picked;
      body.append(
        element(
          "p",
          held
            ? "Genişletmek boşa gider. Sorun " +
                name(held.hub.id) +
                " çıkışında. Ek kapı bölüm sonuna dek " +
                held.more +
                " paket getirir."
            : picked.text +
                (moves.includes(picked)
                  ? " Eski hat +" +
                    back +
                    ", yeni hat −" +
                    (cost + back - toll) +
                    (toll ? ", geçit −" + toll : "") +
                    " kredi."
                  : "") +
                (lack > 0 ? " " + needed(lack) : ""),
          "aim" + (held ? " held" : picked.more < 0 ? " loss" : ""),
        ),
      );
    }
    const pay = picked && [
        picked.verb + "\u00a0· " + price(picked),
        build(picked.c),
        !picked.ok,
      ],
      close = ["Kapat", resume];
    modal(
      brief(e.from) + " → " + name(e.to),
      body,
      [
        // Never first what brings nothing.
        ...(!pay ? [close] : picked.more > 0 ? [pay, close] : [close, pay]),
        ...(held
          ? [
              [
                name(held.hub.id) + "\u00a0· İncele",
                () => showTimed(held.hub, "door"),
              ],
            ]
          : []),
        ...(moves.includes(picked)
          ? moves
              .filter((o) => o !== picked)
              .map((o) => [
                name(o.c.to) + " için gör",
                () => timedLine(e, o.key),
              ])
          : []),
        ...redrawing(e),
        ...branch(e, at),
        ...(s.completed ? [] : [["Hattı sil", () => remove(e)]]),
      ],
      "inspect pinned",
    );
    onBoard(e, picked?.picture ?? { path: [], own, flow: e.path });
    if (!picked) return;
    if (picked.key === "first")
      panel.first = { from: e.from, id: e.first ? null : e.id };
    rehearse(picked.by);
  }
  // Another way for this line. One that the map gave keeps the way it has.
  const redrawing = (e) =>
    canRedraw(s, e)
      ? [["Yolu değiştir", () => showDetour(e, detour(s, e))]]
      : [];
  // A new line out of this one, from the cell that was touched or the nearest that will do.
  function branch(e, [x, y] = e.path[e.path.length >> 1]) {
    const far = ([u, v]) => Math.abs(u - x) + Math.abs(v - y),
      [at] = s.completed
        ? []
        : e.path
            .slice(1, -1)
            .filter((p) => forks(s, p))
            .sort((a, b) => far(a) - far(b));
    return at
      ? [
          [
            "Dal çıkar",
            () => {
              ui.mode = "build";
              resume();
              ui.startLine(node(String(at)));
            },
          ],
        ]
      : [];
  }
  // What a city can get beside a line: a terminal, and what leaves through it.
  function terminal(n) {
    if (s.completed || !n.active || n.type !== "C") return [];
    const { now, later } = receivers(s, n);
    if (!n.relay)
      return opened(s, "relay") && now.length + later.length && spares(s, n)
        ? [
            [
              "Terminal kur · " + rules.relay.price + " kredi",
              () => {
                resume();
                ui.offer("relay", [n.x, n.y]);
              },
              rules.relay.price > s.credits,
            ],
          ]
        : [];
    const c = { type: "REMOVE_RELAY", id: n.id };
    return [
      [
        "Başka şehre hat çiz",
        () => {
          ui.mode = "build";
          resume();
          ui.startLine(n);
        },
        !now.length,
      ],
      ...(validateCommand(s, c).ok
        ? [["Terminali kaldır", () => send(c)]]
        : []),
    ];
  }
  // The research centre: the question it works on, with what the other one would change.
  function showLab(n, mode = n.mode) {
    const box = element("div", "", "timed"),
      swap = { type: "SET_LAB", mode },
      all = [
        ["need", "Eksiği kapat", "Paket açığı en büyük şehre öncelik verir."],
        [
          "wave",
          "Dalgaya hazırla",
          "Depo kapasitesini ikiye katlar ve fazla paketleri depoya yollar.",
        ],
      ]
        .filter(([key]) => key === n.mode || studies(s).includes(key))
        .map(([key, title, use]) => ({
          key,
          title,
          use,
          go: () => follow(() => showLab(n, key)),
          price: rules.lab.swap + " kredi",
          ...(s.level.timed && !s.completed && key !== n.mode
            ? effect(s, { type: "SET_LAB", mode: key })
            : { now: key === n.mode }),
        })),
      picked = all.find((o) => o.key === mode);
    box.append(
      element("p", "Yol ayrımlarında paketler nasıl dağıtılsın?"),
      choices(all, mode),
    );
    const vain = labIdle(s, mode);
    if (vain ?? picked.text)
      box.append(
        element("p", vain ?? picked.text, "aim" + (vain ? " held" : "")),
      );
    if (mode !== n.mode && s.credits < rules.lab.swap)
      box.append(element("p", needed(rules.lab.swap - s.credits)));
    if (all.length < 2 && !s.completed)
      box.append(
        element(
          "p",
          rises(s)
            ? "Dalgaya hazırlanmak için bir hattın üzerine depo kur."
            : "İleride daha çok paket isteyen şehir yok. Dalgaya hazırlık gerekmiyor.",
        ),
      );
    const c = { type: "REMOVE_HUB", id: n.id };
    modal(
      name(n.id),
      box,
      [
        ...(mode === n.mode
          ? []
          : [
              [
                "Değiştir · " + rules.lab.swap + " kredi",
                () => {
                  send(swap);
                  guide();
                },
                !validateCommand(s, swap).ok,
              ],
            ]),
        [mode === n.mode ? "Kapat" : "Vazgeç", resume],
        ...(s.completed
          ? []
          : [
              ["Taşı", () => relocate(n)],
              [
                "Kaldır · +" + -validateCommand(s, c).cost + " kredi",
                () => send(c),
              ],
            ]),
      ],
      "inspect pinned",
    );
    panel.anchor = n;
    pin(n);
    if (picked.by) rehearse(picked.by);
  }
  function relocate(n) {
    ui.mode = "hub";
    panel.moving = n.id;
    view.away(n.id);
    resume();
  }
  // The card of a step, with that step picked. A new line is only offered.
  function openStep(c) {
    const { type, id, part } = c;
    if (type === "FIT_HUB") return showTimed(node(id), part);
    if (type === "BUILD_EDGE") {
      ui.mode = "build";
      return ui.startLine(node(c.from), node(c.to));
    }
    timedLine(
      s.edges.find((e) => e.id === id),
      { WIDEN_LINE: "widen", PUT_FIRST: "first" }[type] ?? "move" + c.to,
    );
  }
  // On the names what the two cities it matters most to gain and lose until the end.
  function rehearse(by) {
    panel.effects = decisive(by);
    panel.keep.push(
      ...s.nodes.filter(
        (n) => panel.effects.has(n.id) && !panel.keep.includes(n),
      ),
    );
    update();
    // Where no city gets more or less, the card stays at its building.
    pin(panel.anchor);
  }
  function inspectLine(e, at) {
    if (s.level.timed) return timedLine(e, undefined, at);
    // A line that can still grow. The trial then stands in the question about
    // removing it, so what the wider line brings stays in sight above the buttons.
    const room = (endless || s.level.wide) && !e.wide && !s.completed,
      way = looksAhead(s) && detour(s, e),
      two = twoPlans(s, e),
      cuts = cutPlans(s, e),
      actions = [
        ...(two ? [["İki planı gör", () => showPlans(e, two)]] : []),
        ...(cuts
          ? [["Keserek dene", () => showCut(e, 1, cuts)]]
          : intro || endless || room
            ? []
            : [
                [
                  "Silmeden dene",
                  () => showTrial(s.stage + Number(!!s.notice), e),
                ],
              ]),
        ...redrawing(e),
        ...(s.levelId === "rewire" &&
        !e.cost &&
        !s.completed &&
        node(e.to).type === "C"
          ? [
              [
                panel.guarded === e.id ? "Korumayı kaldır" : "Bu hattı koru",
                () => {
                  panel.guarded = panel.guarded === e.id ? null : e.id;
                  resume();
                },
              ],
            ]
          : []),
        ...branch(e, at),
        ...(endless || intro || s.completed
          ? []
          : [["Hattı sil", () => remove(e)]]),
        ["Kapat", resume],
      ],
      body = element("div");
    const why = reason(ends(s, node(e.to))[0], true, endless && !e.wide);
    body.append(
      figures([
        ["Taşıdığı", mean([e]), "paket/tur"],
        ["En fazla", e.cap, "paket/tur"],
        ["Fiyatı", e.cost || "Hazır", e.cost ? "kredi" : "bedava"],
      ]),
    );
    span(body, "Taşıdığı", [e]);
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
    if (room) {
      const lack = widening(e) - s.credits,
        { box, helps, hub } = widenOffer(e);
      if (hub)
        actions.splice(-1, 0, [
          name(hub.id) + "\u00a0· İncele",
          () => inspect(hub),
        ]);
      // What paying brings comes first, the state of the line after it.
      body.prepend(box);
      // Never the sale first: where paying brings nothing, closing leads.
      if (!endless && (lack > 0 || !helps)) actions.unshift(actions.pop());
      actions.splice(lack > 0 || !helps ? 1 : 0, 0, [
        "Hattı genişlet · " + widening(e) + " kredi",
        () => {
          ui.mode = "build";
          send({ type: "WIDEN_LINE", id: e.id });
        },
        lack > 0,
      ]);
    }
    // The other way to bring more, first where a wider line would not help.
    const [feed] = feedAction(ends(s, node(e.to))[0]);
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
      panel.routes = {
        paths: [e.path, two.plans[1].steps[0].path],
        shown: e.path,
        go: () => showPlans(e, two, 1),
      };
    if (way)
      panel.routes = {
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
      ". haftada açılacak.\nHer tur " +
      (factory
        ? rateOf(stage, n) + " paket üretecek."
        : stage.demand[n.id] + " paket isteyecek.")
    );
  }
  // A city of the endless map: what came and what it asked for, and one step to
  // the line that is missing or too small.
  function inspectCity(n) {
    const incoming = s.edges.filter((e) => e.to === n.id),
      body = element("div"),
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
    const tag = element("small"),
      feed = feedAction(n);
    tag.className = "flowing";
    tag.textContent = flowText(n);
    body.append(headline(n), tag, cityFigures(n));
    const text = [],
      calm = calmNow(s);
    // Before the figures, so a small phone shows it without scrolling.
    if (calm?.id === n.id) tag.after(element("p", calmDetail(s, calm)));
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
                : "Gelen hatlar her tur en fazla " +
                  short.gives +
                  " paket taşıyor."),
      );
    else if (hub)
      text.push(
        name(hub.id) + " her tur en fazla " + output(hub) + " paket dağıtıyor.",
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
            ? " " + needed(lack)
            : " Kurarsan " + -lack + " kredin kalır."),
      );
      actions.push([
        cross ? "Köprülü yolu gör" : "Hat kur · " + help.cost + " kredi",
        () => {
          ui.mode = "build";
          if (!cross) return send(help.line);
          resume();
          ui.startLine(node(help.line.from), node(target));
        },
        lack > 0,
      ]);
    } else if (dry || !incoming.length)
      text.push(
        supplier(s, node(target))
          ? "Uygun hat bulunamadı. Fabrika çıkışlarını ve boş kareleri kontrol et."
          : kindNames[n.kind] +
              " binaların bütün çıkışları dolu. Önce bir hattı sil.",
      );
    if (hub && !hub.upgraded)
      actions.unshift([name(hub.id) + "\u00a0· İncele", () => inspect(hub)]);
    if (narrow) actions.unshift(["Hattı incele", () => inspectLine(narrow)]);
    if (
      panel.last &&
      (panel.last.id === n.id || panel.last.less.includes(n.id))
    )
      text.push(panel.last.note);
    if (text[0] === "") text.shift();
    if (wantsLine(n) && incoming.length && !feed.length)
      text.push("İkinci hat kurulamıyor. " + noLine(s, n));
    // The lines behind it, one by one up to the factory.
    const walk = incoming.length && !dry && (() => showChain(n));
    if (walk && !text.length && feed.length) feed.push(["Fabrikaya git", walk]);
    if (text.length)
      warning(body, text.shift(), n, !help && !narrow && short?.cause, walk);
    body.append(text.join("\n"));
    // A narrow line is widened first. A hub would not make it carry more.
    if (!narrow && (!incoming.length || n.unmet > 0 || wantsLine(n)))
      feed.push(...hubFor(n));
    actions.push(...feed, ...terminal(n), ["Kapat", resume]);
    modal(name(n.id), body, actions, "inspect pinned");
    panel.anchor = n;
    const pair = help && [target, help.line.from].map((id) => node(id));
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
    const note = element(cause ? "button" : "div");
    note.className = "diagnosis";
    note.textContent = text.trim();
    if (cause) {
      const hint = element("small", "Haritada göster");
      note.append(hint);
      note.onclick = () => {
        if (walk) return follow(walk);
        const chain = upstream(s, n.id),
          has = (id) => chain.some((o) => o.id === id),
          own = s.edges
            .filter(
              (e) =>
                has(e.to) &&
                (cause === n ? e.to === n.id : e.from === cause.id),
            )
            .flatMap((e) => e.path.slice(1, -1));
        panel.anchor = n;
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
      ["İstediği", n.demand, "paket/tur"],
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
      const note = element("small");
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
      line = element("strong"),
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
          ? (many
              ? "Son " + count + " turda "
              : s.tick
                ? "Bu tur "
                : "Her tur ") +
            lack +
            (many || s.tick ? " paket eksik kaldı · " : " paket bekliyor · ")
          : e && flows
            ? "Eksik yok · "
            : "") + (lack || e ? by : "Hat yok, şimdilik deposundan alıyor");
    } else {
      line.classList.toggle("lack", !!full(n));
      line.textContent =
        (full(n) ? "Dolu · her tur " : "Her tur ") +
        (flows ? out(n.id) + "\u00a0/\u00a0" : "en fazla ") +
        output(n) +
        (flows ? " paket gönderiyor" : " paket gönderir");
    }
    return line;
  }
  // A building of a timed level. Another choice opens the same card again.
  function showTimed(n, part) {
    const {
      box,
      action,
      by,
      vain,
      part: shown,
    } = timedCard(
      s,
      n,
      (command, other, line) =>
        command
          ? (send(command), guide())
          : follow(() => (line ? inspectLine(line) : showTimed(n, other))),
      part,
    );
    const own = vow(s);
    if (own?.id === n.id) box.append(vowLine(own));
    // The card of a city that waits for a line leads to one.
    const into = s.edges.filter((e) => e.to === n.id).length,
      draw = n.type === "C" &&
        n.active &&
        !s.completed &&
        into < 2 && [
          n.relay ? "Buraya hat çiz" : "Hat çiz",
          () => {
            ui.mode = "build";
            resume();
            ui.aimAt(n);
            message(
              "Şimdi paketin geleceği fabrikaya ya da merkeze dokun.",
              name(n.id) + " seçildi",
            );
          },
        ],
      short = draw && (!into || n.unmet > 0);
    modal(
      name(n.id),
      box,
      [
        ...(action && !vain ? [action] : short ? [draw] : []),
        [action && !vain ? "Vazgeç" : "Kapat", resume],
        ...(vain ? [action] : []),
        ...(draw && !short ? [draw] : []),
        ...terminal(n),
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
    // What the chosen part would add stands on the hub in pale colours, and a door
    // shows the lines that it opens for.
    if (action) {
      panel.follows = n;
      view.trace(
        shown === "door"
          ? s.edges.filter((e) => e.from === n.id).map((e) => e.id)
          : undefined,
      );
      mark([], [n], { path: [], fit: { id: n.id, part: shown } });
      return rehearse(by);
    }
    panel.anchor = n;
    pin(n);
  }
  function inspect(n, e, at) {
    show(n, e, at);
    // Whatever the card offers, the board says where the cubes of this city get stuck.
    const why =
      n?.unmet > 0 &&
      !s.edited &&
      !s.completed &&
      !panel.because &&
      shortageOf(s, n);
    if (!why) return;
    // The place stays in sight above the card.
    if (!panel.keep.length) {
      mark([], [n, why.shared ?? why.cause]);
      pin(n);
    }
    tellWhy(why);
  }
  function show(n, e, at) {
    if (!n) return inspectLine(e, at);
    if (n.type === "R") return showLab(n);
    panel.follows = null;
    if (n.active && n.type === "C" && !s.completed) {
      const behind = upstream(s, n.id);
      panel.follows = n;
      view.trace(
        s.edges.filter((o) => behind.includes(node(o.to))).map((o) => o.id),
      );
    }
    // What comes over the port and what leaves it, with one tap on it.
    else if (s.level.ferry && n.type === "H" && !s.completed)
      view.trace(
        s.edges
          .filter((o) => o.from === n.id || o.to === n.id)
          .map((o) => o.id),
      );
    if (s.level.timed) return showTimed(n);
    if (endless && n.type === "C" && n.active) {
      inspectCity(n);
      return;
    }
    const found = movesFor(n);
    if (found.length) return showMoves(n, found);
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
    if (thin) actions.splice(0, actions.length, ...relieve(thin));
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
        feeding.length ? "Başka fabrikayı dene" : "Fabrikayı haritada seç",
        () => showSource(n, supply?.other?.line.from),
      ]);
    else if (supply?.other)
      actions.push([
        "Başka fabrikayı dene",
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
      actions.push(["Sonra ne isteyecek?", () => showNext(n.id, ahead)]);
    if (n.active && n.type === "P" && bigger(n) > n.rate)
      actions.push(["Büyüdüğünde", () => showGrown(n)]);
    actions.push(...terminal(n));
    if (movable(n.id)) actions.push(["Taşı", () => relocate(n)]);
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
    const body = element("div");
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
              ? ["Ürettiği", n.rate, "paket/tur"]
              : ["Gelen", mean(incoming), "paket/tur"],
            ["Giden", mean(outgoing), "paket/tur"],
            n.type === "P"
              ? ["Boş çıkış", exits + " / 2", "hat"]
              : ["En fazla", output(n), "paket/tur"],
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
    if (
      panel.last &&
      (panel.last.id === n.id || panel.last.less.includes(n.id))
    )
      lines.push(panel.last.note);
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
        lines.push("Gelecek aşamada her tur " + then + " paket.");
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
          funds: "! " + needed(block.lack) + " ",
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
            ? "Hat dolu. Her tur " +
              gives +
              " paket taşıyor, " +
              needs +
              " gerekiyor."
            : name(cause.id) +
              (cause.type === "H"
                ? " dolu. Her tur " + gives + " paket dağıtıyor, "
                : " yetişemiyor. Her tur " + gives + " paket üretiyor, ") +
              needs +
              " gerekiyor.") +
          (actions.length > 1
            ? ""
            : " Şu an uygun fabrika yok. Bir hattı silersen çıkış ve kredi açılır."),
        n,
        cause.type === "C" ? null : node(cause.id),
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
          : s.level.hold
            ? s.way
              ? "Sonbaharda açılacak. Her tur " +
                (s.level.stages[2].demand[n.id] ||
                  s.level.stages[2].rate[n.id]) +
                " paket."
              : n.type === "P"
                ? "Yazın iç kesimi seçersen sonbaharda açılır."
                : "Yazın veya sonbaharda açılır. Sırasını sen seçeceksin."
            : "Bu şehir " +
              opensAt(s, n) +
              ". aşamada açılacak ve her tur " +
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
    panel.anchor = n;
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
  return {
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
  };
}
