import {
  aboutContent,
  helpText,
  welcomeContent,
  releaseContent,
  version,
  versionLabel,
} from "./about.js";
import {
  bridgesLeft,
  diagnosis,
  hubsLeft,
  kindOf,
  network,
  offers,
  opensAt,
  opensNext,
  output,
  rateOf,
  recovered,
  starsFor,
  started,
  trial,
  trialLine,
  trialUpgrade,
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
  fit: "M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5M9 12h6M12 9v6",
};
const svg = (k) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="' +
  (["play", "pause", "speed"].includes(k) ? "currentColor" : "none") +
  '"><path d="' +
  icons[k] +
  '"/></svg>';
const get = (id) => document.getElementById(id);
import {
  budget,
  buildName,
  explain,
  forecast,
  guidance,
  kindNames,
  nodeName,
} from "./guide.js";
import { levels, levelNumber, nextLevel } from "./levels.js";
const set = (id, text) => {
  if (get(id).textContent !== text) get(id).textContent = text;
};
export function createUI(s, view, send, signal, save) {
  const settings = save.settings;
  const name = (id) => nodeName(s, id);
  const intro = s.levelId === "intro",
    endless = !!s.level.endless;
  document.querySelector("canvas").ariaLabel = s.level.name + " oyun alanı";
  const dialog = document.querySelector("dialog");
  if (!intro && !endless) {
    const plan = document.createElement("button");
    plan.id = "plan";
    plan.onclick = () => {
      ui.hold();
      showPlan();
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
  const labels = new Map();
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
      labels.get(n.id).classList.toggle("below", covers(n));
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
    trouble = 0,
    praise = 0,
    // The note about two equal lines is for the first pair in the level that
    // teaches it. Every page load starts here, so later levels would repeat it.
    tip = save.bestOf("short-path") ? "done" : "new";
  const ui = {
    mode: "build",
    message,
    command: send,
    position,
    guide,
    update,
    inspect,
    canPlace: (cell) => canPlace(cell),
    place,
    explainPlace,
    leaveBoard() {
      // The plan and its trial must not offer a line that was just discarded.
      const refresh = dialog.open && ui.pending();
      ui.cancel();
      if (refresh) showPlan();
    },
    remove,
    finish,
    welcome,
  };
  function position() {
    for (const n of s.nodes) {
      const el = labels.get(n.id),
        below = el.classList.contains("below"),
        [x, y] = view.project(n.x, n.y, n.type === "H" ? 1.7 : 2.05);
      const offset = n.id === "p" ? -14 : n.id === "c1" ? 12 : 0;
      const transform =
        "translate(" +
        Math.round(x + offset) +
        "px," +
        Math.round(below ? view.project(n.x, n.y)[1] + 22 : y - 11) +
        (below ? "px) translateX(-50%)" : "px) translate(-50%,-100%)");
      if (el.style.transform !== transform) el.style.transform = transform;
    }
    if (s.choosing && !dialog.open) chooseGift();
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
  function message(text, title = "Hat kurulamadı") {
    feedback = text;
    refused = title;
    update();
  }
  function guide(source, target, result, command, focus, choice) {
    lastInput = performance.now();
    document.querySelector(".pulse")?.classList.remove("pulse");
    idle = pulsed = false;
    feedback = "";
    if (!choice && tip === "shown") tip = "done";
    else if (choice && settings.guide && tip === "new") tip = "shown";
    selection = { source, target, result, command, focus, choice };
    selection.tip = tip === "shown";
    update();
  }
  let firstDelivery = false;
  // Say once that a real shortage is over. An edit, a new shortage or the next
  // stage makes the message out of date.
  function recovery() {
    if (s.notice || s.completed || !s.tick) trouble = praise = 0;
    else if (s.edited) praise = 0;
    else if (diagnosis(s)) {
      trouble = 1;
      praise = 0;
    } else if (trouble && s.speed && recovered(s)) {
      trouble = 0;
      praise = s.tick + 15;
    }
    if (s.tick < praise && !recovered(s)) praise = 0;
    return !!s.speed && s.tick < praise;
  }
  function update() {
    const a = s.level.stages[s.stage];
    document.body.classList.toggle("reduced", settings.reduced);
    // The plan button says when it can try the offered line.
    const tryLine = !intro && !endless && !!ui.ready?.(),
      plan = get("plan");
    if (plan) {
      plan.classList.toggle("ready", tryLine);
      const label = tryLine
        ? "Planı aç ve bu hattı kurmadan dene"
        : "Ağ planını aç";
      if (plan.ariaLabel !== label) plan.ariaLabel = label;
    }
    set(
      "stage",
      (intro ? "Aşama " : tryLine ? "Hattı dene · " : "Plan ") +
        (s.stage + 1) +
        "/" +
        s.level.stages.length,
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
        ? a.target + " küp teslim et"
        : "Şehre " + a.target + " küp ulaştır",
    );
    set("progress", s.stageDelivered + " / " + a.target);
    set("credits", String(s.credits));
    get("fill").style.width =
      Math.min(100, (100 * s.stageDelivered) / a.target) + "%";
    if (needsRatio) {
      const percent = Math.floor(100 * s.ratio);
      set("goal", "Talebi karşıla");
      set("progress", "%" + percent + " / %" + a.min);
      get("fill").style.width = Math.min(100, (percent * 100) / a.min) + "%";
    }
    if (endless) {
      set("stage", "Bu hafta +" + weekIncome(s) + " kredi");
      set("goal", s.stage + 1 + ". hafta");
      set("progress", s.total.toLocaleString("tr-TR") + " küp");
      get("fill").style.width = (100 * s.stageTicks) / rules.weekTicks + "%";
    }
    get("undo").disabled = !s.undo || !!s.speed;
    for (const m of ["build", "remove"]) {
      const button = get(m),
        active = ui.mode === m;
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
    suggestion = guidance(s, ui.mode, selection, settings.guide, idle);
    if (recovery() && suggestion.steady) {
      suggestion.title = "Akış düzeldi";
      suggestion.text = "Bütün şehirler istediği küpü alıyor.";
    }
    const teaching =
      settings.guide && !s.stage && !s.total && ui.mode === "build";
    let purpose = teaching
      ? "Üreticiden şehre hat kur. Az kredi harca, daha çok yıldız kazan."
      : needsRatio
        ? "Teslimat tamam. Son 10 tur için gereken oran %" + a.min + "."
        : budget(s);
    // Before paying, show what this line does to the stars.
    if (selection.target && selection.result.ok && !endless && !intro)
      purpose = budget(s, selection.result.cost);
    if (teaching && intro && s.edges.some((e) => e.to === "h"))
      purpose =
        "Merkez küpleri depolar. Şehrin kullandığı her küp bir teslimattır.";
    if (endless)
      purpose = teaching
        ? "Aynı renkteki üretici ve şehri bağla. Hiçbir şehri uzun süre bekletme."
        : (hubsLeft(s) > 0
            ? hubsLeft(s) + " merkez, "
            : "Ek merkez " + rules.hubPrice + " kredi. ") +
          bridgesLeft(s) +
          " köprü hakkın var.";
    if (s.notice) purpose = "Hedefe ulaştın! Yeni aşamada stokların korunacak.";
    set("purpose", purpose);
    set(
      "step",
      feedback
        ? ui.mode === "remove"
          ? "Hat seçilmedi"
          : refused
        : suggestion.title,
    );
    set("instruction", feedback || suggestion.text);
    get("confirm").hidden =
      !!feedback || !(suggestion.confirm || suggestion.upgrade);
    set(
      "confirm",
      suggestion.upgrade
        ? "İncele"
        : suggestion.confirm?.type === "PLACE_HUB"
          ? "Merkez kur"
          : "Hat kur",
    );
    get("other").hidden = !!feedback || !selection.choice;
    get("hint").classList.toggle("choice", !get("other").hidden);
    get("skip").hidden = !teaching || !get("confirm").hidden;
    get("play").classList.toggle("next", suggestion.next === "play");
    const short = diagnosis(s);
    syncLabels();
    const manyHubs = s.nodes.filter((n) => n.built).length > 1;
    for (const n of s.nodes) {
      const el = labels.get(n.id),
        cause = !!short && short.cause === n,
        waiting = n.wait > rules.patience / 4;
      const text =
        name(n.id) +
        (waiting ? " " + patienceOf(n) + " sn" : "") +
        (cause ? " " + short.gives + "/" + short.needs : "") +
        (n.active
          ? ""
          : endless || intro
            ? " · yakında"
            : " · " + opensAt(s, n) + ".");
      if (el.textContent !== text) el.textContent = text;
      el.classList.toggle(
        "alert",
        cause || waiting || (!!short && n.unmet > 0),
      );
      el.classList.toggle(
        "hidden",
        // Leave room for city labels on busy maps.
        n.active
          ? (endless || (!!n.built && manyHubs)) &&
              n.type !== "C" &&
              !cause &&
              selection.source !== n &&
              n.id !== suggestion.next
          : !opensNext(s, n) && n.id !== suggestion.next,
      );
      el.classList.toggle("soon", !n.active);
      // The colour only matters where cities have different ones.
      el.classList.toggle("plain", !n.active && !endless);
      el.classList.toggle("active", selection.source === n);
      el.classList.toggle("next", n.id === suggestion.next);
    }
  }
  // Seconds left at normal speed before a waiting city ends the game.
  function patienceOf(n) {
    const pace = n.unmet < n.demand ? 1 : 2;
    return Math.ceil(((rules.patience - n.wait) / pace / 1000) * rules.tickMs);
  }
  let nested = false;
  function modal(title, body, actions, layout = "") {
    if (!dialog.open) {
      if (!nested) previous = s.speed;
      if (s.speed) send({ type: "SET_SPEED", speed: 0 });
    }
    set("title", title);

    dialog.className = layout;
    dialog.querySelector("#content").replaceChildren(body);

    get("actions").replaceChildren();
    for (const [text, action] of actions) {
      const btn = document.createElement("button");
      btn.textContent = text;
      if (!get("actions").children.length) btn.className = "primary";
      btn.onclick = () => {
        dialog.close();
        nested = true;
        try {
          action();
        } finally {
          nested = false;
        }
      };
      get("actions").append(btn);
    }
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  function resume() {
    if (previous) send({ type: "SET_SPEED", speed: previous });
    // Back from the plan, the line that was being considered is still there.
    if (!ui.restore()) guide();
  }
  function reset() {
    rate = 1;
    ui.mode = "build";
    view.fit();
    send({ type: "RESET_LEVEL" });
  }
  function remove(e) {
    const c = { type: "DELETE_EDGE", id: e.id };
    const text =
      name(e.from) +
      " → " +
      name(e.to) +
      (e.cost ? "" : "\nHazır hattın iadesi yok.");
    modal("Hat silinsin mi?", text, [
      // First, so the opening focus is never on the sale.
      ...(intro || endless
        ? []
        : [
            ["Silmeden dene", () => showTrial(s.stage + Number(!!s.notice), e)],
          ]),
      [
        e.cost ? "Sil · +" + -validateCommand(s, c).cost + " kredi" : "Sil",
        () => {
          ui.mode = "build";
          send(c);
        },
      ],
      ["Vazgeç", resume],
    ]);
  }
  function mean(edges) {
    return s.history.length
      ? (
          s.history.reduce(
            (total, h) =>
              total + edges.reduce((v, e) => v + (h.flows?.[e.id] ?? 0), 0),
            0,
          ) / s.history.length
        ).toLocaleString("tr-TR", { maximumFractionDigits: 1 })
      : "—";
  }
  // Why this building, or a line to it, is part of the current shortage.
  function reason(n, line) {
    const short = diagnosis(s);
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
    const why =
      n.type === "H" && joined
        ? "Merkeze gelen küp az. Sorun üretimde, çıkış sınırında değil."
        : text;
    return "! " + title + "\n" + why + "\n";
  }
  // What upgrading this hub would change over the next ten ticks.
  function forecastUpgrade(n) {
    const lack = rules.upgrade - s.credits,
      lines = [];
    if (!intro && !endless && s.edges.some((e) => e.from === n.id)) {
      const stage = s.stage + Number(!!s.notice),
        now = trial(s, stage).percent,
        then = trialUpgrade(s, n.id, stage).percent;
      lines.push(
        "Yükseltirsen 10 turda %" +
          now +
          " → %" +
          then +
          (now === then ? ", değişmez" : ""),
      );
    }
    if (lack > 0) lines.push("Yükseltmek için " + lack + " kredi eksik.");
    return lines;
  }
  function inspect(n, e) {
    if (!n) {
      const actions = [["Kapat", resume]],
        widen = { type: "WIDEN_LINE", id: e.id },
        lack = endless && !e.wide ? e.cost - s.credits : 0;
      if (endless && !e.wide && lack <= 0)
        actions.unshift([
          "Hattı genişlet · " + e.cost + " kredi",
          () => {
            ui.mode = "build";
            send(widen);
          },
        ]);
      modal(
        name(e.from) + " → " + name(e.to),
        reason(
          s.nodes.find((n) => n.id === e.to),
          true,
        ) +
          "Akış " +
          mean([e]) +
          " / " +
          e.cap +
          " küp/tur\nHat bedeli " +
          e.cost +
          " kredi" +
          (lack > 0 ? "\nGenişletmek için " + lack + " kredi eksik." : ""),
        actions,
        "inspect",
      );
      return;
    }
    const actions = [];
    if (n.type === "H" && !n.upgraded && s.credits >= rules.upgrade)
      actions.push([
        "Merkezi yükselt · " + rules.upgrade + " kredi",
        () => {
          ui.mode = "build";
          send({ type: "UPGRADE_HUB", id: n.id });
        },
      ]);
    if (n.built && validateCommand(s, { type: "REMOVE_HUB", id: n.id }).ok)
      actions.push([
        "Merkezi kaldır",
        () => send({ type: "REMOVE_HUB", id: n.id }),
      ]);
    if (n.active && n.type !== "C")
      actions.push([
        "Hat çiz",
        () => {
          ui.mode = "build";
          resume();
          ui.startLine(n);
        },
      ]);
    actions.push(["Kapat", resume]);
    const incoming = s.edges.filter((edge) => edge.to === n.id),
      outgoing = s.edges.filter((edge) => edge.from === n.id);
    const kind = kindNames[kindOf(s, n)];
    const role = {
      P: kind + " küpleri üretir.",
      H: n.upgraded
        ? "Küpleri şehirlere dağıtır."
        : "Yükseltince tur başına 2 yerine 4 küp dağıtır.",
      C: "Burada tüketilen küpler hedefe sayılır.",
    }[n.type];
    const lines = [
      reason(n) + role,
      ...(n.type === "H" && !n.upgraded ? forecastUpgrade(n) : []),
      ...(endless && n.type === "H"
        ? [kind ? kind + " küp taşır." : "Rengini ilk hattı belirler."]
        : []),
      ...(endless && n.type === "C" ? [kind + " küp bekler."] : []),
      "Stok " + n.stock + " / " + n.cap,
      { C: "Talep ", H: "Çıkış sınırı ", P: "Üretim " }[n.type] +
        (n.demand || output(n)) +
        " küp/tur",
    ];
    if (
      !intro &&
      !endless &&
      n.type !== "H" &&
      s.stage + 1 < s.level.stages.length
    ) {
      const next = s.level.stages[s.stage + 1];
      lines.push(
        "Gelecek aşama · " +
          (n.type === "P" ? rateOf(next, n) : next.demand[n.id]) +
          " küp/tur",
      );
    }
    if (n.type !== "P")
      lines.push(
        incoming.length
          ? "Ortalama giriş " + mean(incoming) + " küp/tur"
          : "Giriş hattı yok.",
      );
    if (n.type !== "C")
      lines.push(
        outgoing.length
          ? "Ortalama çıkış " + mean(outgoing) + " küp/tur"
          : "Çıkış hattı yok.",
      );
    modal(
      name(n.id),
      n.active
        ? lines.join("\n")
        : endless
          ? "Buraya ileride bir üretici veya şehir gelecek."
          : "Bu şehir " + opensAt(s, n) + ". aşamada açılır.",
      actions,
      "inspect",
    );
  }
  const canPlace = ([x, y]) =>
    ui.mode === "build" && validateCommand(s, { type: "PLACE_HUB", x, y }).ok;
  // Offer a hub on the tapped cell. Returns false where none can stand.
  function place([x, y]) {
    if (!canPlace([x, y])) return false;
    guide(null, null, null, { type: "PLACE_HUB", x, y });
    return true;
  }
  // Only for a cell where a hub could stand if there were enough credits.
  function explainPlace([x, y]) {
    if (
      ui.mode === "build" &&
      validateCommand(s, { type: "PLACE_HUB", x, y }).reasonKey === "funds"
    )
      message(
        "Ek merkez " +
          rules.hubPrice +
          " kredi. " +
          (rules.hubPrice - s.credits) +
          " kredi eksik.",
        "Merkez kurulamadı",
      );
  }
  function chooseGift() {
    const labels = {
      credits: "+" + rules.gifts.credits + " kredi",
      hub: "+1 merkez",
      bridge: "+" + rules.gifts.bridge + " köprü",
    };
    const news = forecast(s);
    modal(
      s.stage + 1 + ". hafta bitti · +" + weekIncome(s) + " kredi",
      "Gelecek hafta:\n" +
        (news.join("\n") || "Yeni bir şey yok, ağını güçlendir.") +
        "\n\nÖdülünü seç:",
      offers(s).map((gift) => [
        labels[gift],
        () => {
          send({ type: "CHOOSE_GIFT", gift });
          ui.cancel();
        },
      ]),
      "gift",
    );
  }
  function finishEndless() {
    const best = save.best,
      record = !best || s.total > best.total;
    if (record) {
      save.best = { stars: 0, spent: 0, total: s.total, week: s.stage + 1 };
      save.write(s);
    }
    const count = (n) => n.toLocaleString("tr-TR") + " küp";
    modal(
      s.lost ? name(s.lost) + " çok bekledi" : "Bütün haftaları tamamladın!",
      s.stage +
        1 +
        ". haftaya ulaştın\n" +
        count(s.total) +
        " teslim edildi\n" +
        (record ? "Yeni rekor!" : "Rekorun " + count(best.total) + "."),
      [
        ["Yeni harita", () => open("endless")],
        ["Aynı haritayı dene", reset],
        ["Seviyeler", chooseLevel],
      ],
    );
  }
  function finish() {
    if (endless) {
      finishEndless();
      return;
    }
    const stars = starsFor(s.level, s.spent);
    const best = save.best;
    const record =
      !best ||
      stars > best.stars ||
      (stars === best.stars && s.spent < best.spent);
    if (record) {
      save.best = { stars, spent: s.spent };
      save.write(s);
    }
    const next = nextLevel(s.levelId);
    const actions = [["Tekrar oyna", reset]];
    if (next && save.unlocked(next.id) && canSwitch())
      actions.unshift(["Sonraki: " + next.name, () => open(next.id)]);
    if (canSwitch()) actions.push(["Seviyeler", chooseLevel]);
    modal(
      s.level.name + " tamamlandı",
      "★".repeat(stars) +
        "\n" +
        s.total +
        " küp teslim edildi · %" +
        Math.floor(100 * s.ratio) +
        "\n" +
        s.spent +
        " kredi harcandı · " +
        Math.ceil(s.elapsed / 1000) +
        " sn\n" +
        (!best
          ? "İlk bitirişin!"
          : record
            ? "Yeni rekor! Öncekinden " + (best.spent - s.spent) + " kredi az."
            : "En iyi harcaman " + best.spent + " kredi.") +
        (next ? "" : "\nBütün seviyeleri tamamladın!"),
      actions,
    );
  }
  const canSwitch = () =>
    !["unavailable", "broken", "future"].includes(save.status);
  // A page load rebuilds the board, scene and listeners for the chosen level.
  function open(id) {
    if (save.select(id, s)) location.reload();
    else
      modal("Seviye açılamadı", "İlerlemen kaydedilemedi.", [["Kapat", back]]);
  }
  function back() {
    if (s.completed) finish();
    else resume();
  }
  function chooseLevel() {
    const list = document.createElement("div");
    list.className = "levels";
    for (const level of levels) {
      const btn = document.createElement("button"),
        title = document.createElement("b"),
        note = document.createElement("small"),
        best = save.bestOf(level.id),
        current = level.id === s.levelId;
      btn.disabled = !save.unlocked(level.id) || !canSwitch();
      btn.classList.toggle("current", current);
      title.textContent = levelNumber(level.id) + ". " + level.name;
      const status = current
        ? s.completed
          ? ""
          : "Oynanıyor"
        : save.started(level.id)
          ? "Devam ediyor"
          : "";
      note.textContent = !save.unlocked(level.id)
        ? "Kilitli"
        : [
            best &&
              "★".repeat(best.stars) +
                "☆".repeat(3 - best.stars) +
                " · " +
                best.spent +
                " kredi",
            status,
          ]
            .filter(Boolean)
            .join(" · ") || "Yeni";
      btn.append(title, note);
      btn.onclick = () => {
        dialog.close();
        if (!current) open(level.id);
        else if (s.completed) reset();
        else resume();
      };
      list.append(btn);
    }
    list.append(endlessButton());
    if (levels.some((l) => !save.unlocked(l.id)))
      list.append("Bir seviyeyi bitirince sıradaki açılır.");
    if (!canSwitch()) list.append("Kayıt kapalıyken seviye değiştirilemez.");
    modal("Seviyeler", list, [["Kapat", back]], "choose");
  }
  function endlessButton() {
    const btn = document.createElement("button"),
      title = document.createElement("b"),
      note = document.createElement("small"),
      best = save.bestOf("endless"),
      ready = save.unlocked("endless");
    btn.className = "endless";
    btn.disabled = !ready || !canSwitch();
    title.textContent = "Sonsuz Ağ";
    note.textContent = !ready
      ? "3. seviyeden sonra açılır"
      : best
        ? "Rekor " + best.total.toLocaleString("tr-TR") + " küp"
        : "Ne kadar dayanabilirsin?";
    btn.append(title, note);
    btn.onclick = () => {
      dialog.close();
      if (!endless) open("endless");
      else back();
    };
    return btn;
  }
  function toggle(k) {
    settings[k] = !settings[k];
    save.write(s);
    resume();
  }
  function showPlan() {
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
      "Tur başına küp sayısı. Yeşil sütun şu anki aşamayı, çizgi kapalı şehri gösterir.",
      table,
      "Şehir hattı 2 küp taşır. Merkez çıkışı 2, yükseltince 4 küptür.",
    );
    const stage = s.stage + Number(!!s.notice),
      line = !!ui.pending();
    modal(
      "Ağ planı · " + (s.stage + 1) + ". aşama",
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
      body.append(row);
    }
    const worse = cities.filter((c, i) => c.delivered < before(i));
    if (worse.length)
      body.append(
        (cut ? "Silinirse " : "Bu hatla ") +
          worse
            .map(
              (c) =>
                name(c.id) + " " + (before(cities.indexOf(c)) - c.delivered),
            )
            .join(", ") +
          " küp daha az " +
          (cut ? "alır. " : "alıyor. "),
      );
    else if (line && !changed)
      body.append(
        "Bu hat 10 turda sonucu değiştirmiyor. Bıraktığı geçit burada görünmez. ",
      );
    body.append(
      (!command && cities.some((c) => c.delivered < c.need)
        ? "Eksik şehre dokun, haritada gör. "
        : "") +
        (cut
          ? "Eldeki stokla 10 tur. Stok bitince sonuç değişebilir. Boşalan yolun değeri burada görünmez."
          : line
            ? "Eldeki stokla 10 tur. Harcama yok."
            : "Yalnızca 10 tur, eldeki stokla. Stok bitince sonuç değişebilir."),
    );
    const actions = [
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
  function help() {
    modal("Şehre küp taşı", helpText, [
      ["Anladım", resume],
      [settings.guide ? "Rehberi kapat" : "Rehberi aç", () => toggle("guide")],
    ]);
  }
  function welcome() {
    if (s.completed) {
      finish();
      return;
    }
    if (save.status === "broken") {
      modal(
        "Kayıt okunamadı",
        "Yedek de açılamadı. Yeni kayıt oluşturursan eski ilerleme silinecek.",
        [
          ["Kaydetmeden oyna", () => guide()],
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
    if (["future", "unavailable"].includes(save.status)) {
      modal(
        "Kayıt kapalı",
        save.status === "future"
          ? "Kayıt daha yeni bir sürüme ait. Üzerine yazılmayacak."
          : "Bu tarayıcıda ilerlemen saklanamıyor.",
        [["Kaydetmeden oyna", () => guide()]],
      );
      return;
    }
    if (save.status === "backup" || started(s))
      modal(
        save.status === "backup"
          ? "Yedekten kurtarıldı"
          : "Kaldığın yerden devam et",
        s.level.name +
          (endless
            ? " · " + (s.stage + 1) + ". hafta\n"
            : " · Aşama " + (s.stage + 1) + " / 3\n") +
          (endless ? s.total : s.stageDelivered) +
          " küp teslim edildi · " +
          s.credits +
          " kredi",
        [
          [
            "Devam et",
            () => {
              if (s.edges.length) send({ type: "SET_SPEED", speed: 1 });
              else guide();
            },
          ],
          ["Baştan oyna", confirmReset],
        ],
      );
    else if (intro && !save.best)
      modal("Griduza’ya hoş geldin", welcomeContent(), [
        ["Başla", () => guide()],
      ]);
    else if (s.level.brief)
      modal(
        (endless ? "" : levelNumber(s.levelId) + ". ") + s.level.name,
        s.level.brief +
          (endless
            ? ""
            : "\n\n★★★ için en çok " +
              (s.level.goldBudget - 10) +
              " kredi harca."),
        [
          ["Başla", () => guide()],
          ["Seviyeler", chooseLevel],
        ],
      );
  }
  function confirmReset() {
    modal("Baştan başla?", "Mevcut ağın silinir. En iyi sonucun korunur.", [
      ["Vazgeç", resume],
      ["Baştan başla", reset],
    ]);
  }
  dialog.addEventListener(
    "cancel",
    (e) => {
      if (s.completed || s.choosing) e.preventDefault();
      else resume();
    },
    { signal },
  );

  function about() {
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
      ["Nasıl oynanır?", () => document.createTextNode(helpText)],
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
    modal("Hakkında", body, [["Menüye dön", handlers.menu]], "info");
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
    const start = (input) => {
      if (held !== undefined) return stop();
      held = input;
      note.textContent = hint;
      btn.classList.add("holding");
      window.addEventListener("blur", stop);
      document.addEventListener("visibilitychange", stop);
      timer = setTimeout(() => {
        armed = true;
        note.textContent = "Bırakınca silinir. İptal için dışarı kaydır.";
      }, 1300);
    };
    const release = (input) => {
      const erase = armed && input === held;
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
    btn.onpointerdown = (e) => e.button === 0 && start(e.pointerId);
    btn.onpointermove = (e) => {
      if (held === e.pointerId && !inside(e)) stop();
    };
    btn.onpointerup = (e) => (inside(e) ? release(e.pointerId) : stop());
    btn.onpointerleave = btn.onpointercancel = btn.onblur = stop;
    btn.onkeydown = (e) =>
      !e.repeat && ["Enter", " "].includes(e.key) && start(e.key);
    btn.onkeyup = (e) => release(e.key);
    btn.oncontextmenu = (e) => e.preventDefault();
    return btn;
  }
  function preferences() {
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
    rows.append(eraseButton());
    modal("Ayarlar", rows, [["Menüye dön", handlers.menu]], "settings");
  }
  const handlers = {
    help,
    skip: () => toggle("guide"),
    play: () => send({ type: "SET_SPEED", speed: s.speed ? 0 : rate }),
    speed: () => {
      rate = rate === 1 ? 2 : 1;
      send({ type: "SET_SPEED", speed: rate });
    },
    fit: () => view.fit(),
    undo: () => send({ type: "UNDO" }),
    menu: () =>
      modal(
        s.level.name + " · " + version,
        ["unavailable", "broken", "future"].includes(save.status)
          ? "Kayıt kapalı"
          : "İlerlemen bu tarayıcıda saklanır.",
        [
          ["Devam et", resume],
          ["Seviyeler", chooseLevel],
          ["Ayarlar", preferences],
          ["Hakkında", about],
          ["Yeniden başlat", confirmReset],
        ],
        "menu",
      ),
  };
  get("confirm").addEventListener(
    "click",
    () => {
      const { confirm, upgrade } = suggestion;
      ui.cancel();
      if (confirm) send(confirm);
      else if (upgrade) inspect(s.nodes.find((n) => n.id === upgrade));
    },
    { signal },
  );
  get("other").addEventListener("click", () => ui.swap(), { signal });
  for (const mode of ["build", "remove"])
    handlers[mode] = () => {
      ui.mode = ui.mode === mode ? "inspect" : mode;
      guide();
    };
  for (const [id, f] of Object.entries(handlers))
    get(id).addEventListener(
      "click",
      () => {
        ui.cancel();
        f();
      },
      { signal },
    );
  guide();
  return ui;
}
