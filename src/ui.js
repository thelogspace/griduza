import { validateCommand, output } from "./game.js";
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
const names = { p: "Üretici", h: "Merkez", c1: "Şehir", c2: "Şehir 2" };
const errors = {
  duplicate: "Bu hat zaten var.",
  funds: "Yetersiz kredi",
  ports: "Bağlantı sınırı dolu.",
  blocked: "Yol başka bir hat veya yapıyla çakışıyor.",
  direction: "Bu yönde bağlantı kurulamaz.",
  turns: "En fazla 6 dönüş yapabilirsin.",
  path: "Bu yol kapalı.",
};
export function createUI(s, view, send, signal) {
  const dialog = document.querySelector("dialog");
  for (const el of document.querySelectorAll("[data-icon]"))
    el.insertAdjacentHTML("afterbegin", svg(el.dataset.icon));
  const labels = s.nodes.map((n) => {
    const el = document.createElement("span");
    el.className = "label";
    el.id = "label-" + n.id;
    el.style.setProperty(
      "--color",
      { P: "#ffc321", H: "#00cfba", C: "#91d922" }[n.type],
    );
    get("markers").append(el);
    return el;
  });
  let focus = null,
    rate = 1,
    previous = 0,
    guideOn = true;
  function message(text) {
    if (get("hint").textContent !== text) get("hint").textContent = text;
  }
  const ui = {
    mode: "build",
    message,
    command: send,
    position,
    guide,
    update,
    inspect,
    remove,
    finish,
  };
  function position() {
    s.nodes.forEach((n, i) => {
      const el = labels[i],
        [x, y] = view.project(n.x, n.y, n.type === "H" ? 1.7 : 2.05);
      const offset = n.id === "p" ? -14 : n.id === "c1" ? 12 : 0;
      const transform =
        "translate(" +
        Math.round(x + offset) +
        "px," +
        Math.round(n.id === "c2" ? view.project(n.x, n.y)[1] + 22 : y - 11) +
        (n.id === "c2" ? "px) translateX(-50%)" : "px) translate(-50%,-100%)");
      if (el.style.transform !== transform) el.style.transform = transform;
    });
  }
  function guidance() {
    if (s.notice)
      return (
        "+20 kredi · Talep " + Math.ceil(s.notice / 1000) + " sn sonra artacak"
      );
    if (ui.mode === "remove") return "Silinecek hattı seç.";
    if (ui.mode === "inspect")
      return "İncelemek için bir yapıya veya hatta dokun.";
    if (!s.edges.length)
      return guideOn
        ? "İlk hattını çiz · Üretici → Merkez"
        : "Hattın başlangıcını seç.";
    if (!s.edges.some((e) => e.to === "c1"))
      return s.nodes[1].stock === 12
        ? "Merkez doldu · Şehre bağla."
        : "Merkezi şehre bağla.";
    if (!s.speed) return "Akışı başlatmak için ▶ düğmesine dokun.";
    if (s.stage && !s.edges.some((e) => e.to === "c2"))
      return "Yeni şehre bir hat kur.";
    const hub = s.nodes[1];
    if (
      s.edges.some((e) => e.from === "h") &&
      !s.edges.some((e) => e.to === "h")
    )
      return "Üreticiyi merkeze bağla.";
    if (
      s.stage &&
      s.edges.filter((e) => e.from === "h").length === 2 &&
      !hub.upgraded &&
      s.bottleneck
    )
      return (
        "Merkez dolu " +
        output(hub) +
        "/" +
        s.nodes.reduce((sum, n) => sum + n.demand, 0) +
        " · Merkeze iki kez dokun."
      );
    return (
      "Karşılanan talep · " +
      (s.ratio === null ? "—" : "%" + Math.floor(s.ratio * 100))
    );
  }
  function guide(source, target, result, c) {
    focus = source?.id ?? null;
    if (!source) message(guidance());
    else if (target)
      message(
        result.ok
          ? names[source.id] +
              " → " +
              names[target.id] +
              " · " +
              result.cost +
              " kredi · Tekrar dokun"
          : (errors[result.reasonKey] ?? "Geçersiz yol"),
      );
    else if (c)
      message("Hat uzunluğu · " + (c.path.length - 1) * rules.step + " kredi");
    else
      message(
        source.id === "h"
          ? "Hedefi seç veya merkeze tekrar dokun."
          : "Hedefi seç veya sürükle.",
      );
    update();
  }
  let displayed;
  function update() {
    const a = s.level.stages[s.stage];
    get("stage").textContent = "Aşama " + (s.stage + 1) + "/3";
    get("goal").textContent = a.target + " küp teslim et";
    get("progress").textContent = s.stageDelivered + " / " + a.target;
    get("credits").textContent = s.credits;
    get("fill").style.width =
      Math.min(100, (100 * s.stageDelivered) / a.target) + "%";
    get("undo").disabled = !s.undo || !!s.speed;
    get("build").classList.toggle("on", ui.mode === "build");
    get("remove").classList.toggle("on", ui.mode === "remove");
    get("speed").querySelector("span").textContent = rate + "×";
    if (displayed !== s.speed) {
      displayed = s.speed;
      const title = s.speed ? "Duraklat" : "Başlat";
      get("play").innerHTML = svg(s.speed ? "pause" : "play") + title;
      get("play").ariaLabel = title;
    }
    s.nodes.forEach((n, i) => {
      const el = labels[i];
      el.hidden = !n.active;
      el.style.display = n.active ? "flex" : "none";
      if (el.textContent !== names[n.id]) el.textContent = names[n.id];
      el.classList.toggle(
        "active",
        n.id ===
          (focus ??
            (guideOn && !s.edges.length && ui.mode === "build" ? "p" : null)),
      );
    });
    if (!focus) message(guidance());
  }
  function modal(title, body, actions) {
    previous = s.speed;
    send({ type: "SET_SPEED", speed: 0 });
    dialog.querySelector("h2").textContent = title;
    dialog.querySelector("p").textContent = body;
    get("actions").replaceChildren();
    for (const [text, action] of actions) {
      const btn = document.createElement("button");
      btn.textContent = text;
      if (!get("actions").children.length) btn.className = "primary";
      btn.onclick = () => {
        dialog.close();
        action();
      };
      get("actions").append(btn);
    }
    dialog.showModal();
  }
  function resume() {
    if (previous) send({ type: "SET_SPEED", speed: previous });
  }
  function reset() {
    rate = 1;
    ui.mode = "build";
    view.fit();
    send({ type: "RESET_LEVEL" });
  }
  function remove(e) {
    const c = { type: "DELETE_EDGE", id: e.id };
    modal("Hat silinsin mi?", names[e.from] + " → " + names[e.to], [
      ["Sil · +" + -validateCommand(s, c).cost + " kredi", () => send(c)],
      ["Vazgeç", resume],
    ]);
  }
  function inspect(n, e) {
    if (!n) {
      modal(
        names[e.from] + " → " + names[e.to],
        "Akış " + e.flow + " / " + e.cap + " küp/tick",
        [["Kapat", resume]],
      );
      return;
    }
    const actions = [];
    if (n.type === "H" && !n.upgraded)
      actions.push([
        "Merkezi yükselt · " + rules.upgrade + " kredi",
        () => send({ type: "UPGRADE_HUB", id: n.id }),
      ]);
    if (n.active && n.type !== "C")
      actions.push([
        "Hat çiz",
        () => {
          ui.mode = "build";
          resume();
          guide();
        },
      ]);
    actions.push(["Kapat", resume]);
    modal(
      names[n.id],
      n.active
        ? "Stok " +
            n.stock +
            " / " +
            n.cap +
            "\n" +
            { C: "Talep ", H: "Çıkış sınırı ", P: "Üretim " }[n.type] +
            (n.demand || output(n)) +
            " küp/tick"
        : "İkinci aşamada açılır.",
      actions,
    );
  }
  function finish() {
    const stars =
      s.spent <= s.level.goldBudget - 10
        ? 3
        : s.spent <= s.level.goldBudget
          ? 2
          : 1;
    modal(
      "İlk Hat tamamlandı",
      "★".repeat(stars) +
        "\n" +
        s.total +
        " küp teslim edildi · %" +
        Math.floor(100 * s.ratio) +
        "\n" +
        s.spent +
        " kredi harcandı · " +
        Math.ceil(s.elapsed / 1000) +
        " sn",
      [["Tekrar oyna", reset]],
    );
  }
  dialog.addEventListener(
    "cancel",
    (e) => {
      if (s.completed) e.preventDefault();
      else resume();
    },
    { signal },
  );
  const speed = (speed) => send({ type: "SET_SPEED", speed });
  const handlers = {
    play: () => speed(s.speed ? 0 : rate),
    speed: () => {
      rate = rate === 1 ? 2 : 1;
      speed(rate);
    },
    fit: () => view.fit(),
    undo: () => send({ type: "UNDO" }),
    menu: () =>
      modal(
        "İlk Hat",
        "Hat çizmek için kaynağı ve hedefi seç. Onaylamak için hedefe tekrar dokun. Yapıları incelemek ve yükseltmek için Hat çiz aracını kapat.",
        [
          ["Devam et", resume],
          [
            guideOn ? "Rehberi kapat" : "Rehberi aç",
            () => {
              guideOn = !guideOn;
              resume();
              guide();
            },
          ],
          ["Yeniden başlat", reset],
        ],
      ),
  };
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
export const errorText = (k) => errors[k] ?? "Bu işlem yapılamıyor.";
