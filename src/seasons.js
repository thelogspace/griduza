// Aynı Şehir, Üç Mevsim. The region with its own save, one choice before
// summer and two finished networks that can be laid side by side.
import { createState } from "./game.js";
import { figures } from "./results.js";
import { region, fund, luggage, runsKey as key } from "./region.js";
const labels = { coast: "Kıyı", inland: "İç kesim" };
const part = (tag, text, className = "") => {
  const el = document.createElement(tag);
  el.textContent = text;
  el.className = className;
  return el;
};
// The region is a place of its own in the address, so its save and the one of the
// campaign never meet.
function pass(settings) {
  try {
    sessionStorage.setItem(luggage, JSON.stringify(settings));
  } catch {
    // Without it the other game keeps its own settings.
  }
}
// The new address opens the page again, see main.js.
export function enter(settings) {
  pass(settings);
  location.hash = "#mevsim";
}
function away(settings) {
  pass(settings);
  history.replaceState(null, "", location.pathname + location.search);
  location.reload();
}
const pack = (s) =>
  structuredClone({ ...s, level: undefined, undo: null, speed: 0 });
const unpack = (kept) => ({
  ...structuredClone(kept),
  level: region(kept.way),
  undo: null,
  speed: 0,
});
function read() {
  try {
    const kept = JSON.parse(localStorage.getItem(key));
    if (kept && Array.isArray(kept.runs)) return kept;
  } catch {
    // A note that does not read is only left out. The game has its own save.
  }
  return { summer: null, start: null, runs: [] };
}
const sum = (s, k) => Object.values(s.log).reduce((v, c) => v + c[k], 0);
// What a finished network is measured by: credits, served demand and the longest
// time that one city went short.
export function measure(s) {
  const [id, { worst }] = Object.entries(s.log).reduce((a, b) =>
    b[1].worst > a[1].worst ? b : a,
  );
  return {
    spent: s.spent,
    met: Math.floor((1000 * sum(s, "got")) / sum(s, "need")) / 10,
    worst,
    city: id,
  };
}
const percent = (v) => "%" + String(v).replace(".", ",");
export function createSeasons(o) {
  const { s, view, modal, swap, save, name, resume, guide, mark, update } = o;
  const kept = read(),
    leave = () => away(save.settings);
  const store = () => {
    try {
      localStorage.setItem(key, JSON.stringify(kept));
    } catch {
      // Without room the game goes on, only the way back is missing.
    }
  };
  const same = (a, b) =>
    a.spent === b.spent &&
    a.tick === b.tick &&
    JSON.stringify(a.log) === JSON.stringify(b.log);
  let looking = false;
  function put(state) {
    looking = false;
    swap(unpack(state));
    view.season(s.stage + Number(!!s.notice), true);
    update();
  }
  // Every season starts when the player is ready.
  function go(way) {
    const from = s.stage;
    o.next(way);
    kept.start = pack(s);
    store();
    save.write(s);
    view.season(s.stage);
    o.grew(from);
    guide();
  }
  function choice(way) {
    const [summer] = region(way).stages.slice(1),
      box = part("button", "", "way " + way),
      grows = Object.keys(summer.demand).filter(
        (id) => summer.demand[id] > (s.level.stages[0].demand[id] ?? 0),
      );
    box.append(
      part("b", labels[way]),
      part(
        "span",
        "Yaz: " +
          grows.map((id) => name(id) + " " + summer.demand[id]).join(", ") +
          " paket/tur",
      ),
      part(
        "small",
        way === "coast"
          ? "Sonbaharda Isparta katılır. Tek fabrika büyür."
          : "Sonbaharda Manavgat katılır. Kıyıda ikinci fabrika açılır.",
      ),
    );
    const before = kept.runs.at(-1)?.way;
    if (before === way) box.append(part("small", "Geçen sefer bunu seçtin."));
    box.onclick = () => o.follow(() => go(way));
    return box;
  }
  // The windows between the seasons.
  function pause() {
    if (s.stage === 0) {
      kept.summer = pack(s);
      store();
      const body = part("div", "", "ways");
      body.append(
        part(
          "p",
          "Önce hangi bölge büyüsün? İkisinde de yalnız bir kez +" +
            fund +
            " kredi gelir: " +
            s.credits +
            " → " +
            (s.credits + fund) +
            ".",
        ),
        choice("coast"),
        choice("inland"),
      );
      modal("Yaz geliyor", body, [["Önce haritaya bak", resume]], "season");
      return;
    }
    const stage = s.level.stages[2],
      { demand } = s.level.stages[1],
      news = Object.keys(stage.demand)
        .filter((id) => stage.demand[id] > demand[id])
        .map((id) =>
          demand[id]
            ? name(id) + " " + demand[id] + " → " + stage.demand[id]
            : name(id) + " " + stage.demand[id] + " (yeni)",
        ),
      body = part("div", "");
    body.append(
      part("p", "Ağın, paketlerin ve " + s.credits + " kredin sende kalıyor."),
      part("p", "Yeni talep: " + news.join(", ") + " paket/tur."),
      part(
        "p",
        s.way === "coast"
          ? "Isparta da aynı fabrikadan besleniyor. Merkezin bugün tur başına 2 paket dağıtıyor."
          : "Kıyıda yeni bir fabrika açılıyor. Isparta’nın tek hattı 2 paket taşır.",
      ),
    );
    modal(
      "Sonbahar geliyor",
      body,
      [
        ["Sonbahara geç", () => go()],
        ["Önce haritaya bak", resume],
      ],
      "season",
    );
  }
  function start() {
    const body = part("div", "");
    body.append(
      part(
        "p",
        "Antalya’ya hat çiz. Toroslar’daki dar geçit yalnız bir hat alır.",
      ),
      part(
        "p",
        "Dar geçitten gidersen 8 kredi daha az harcarsın. Batı yolunu seçersen yazın Manavgat’a kısa bir hat çekebilirsin.",
      ),
    );
    modal(
      "Aynı Şehir, Üç Mevsim",
      body,
      [
        ["Başla", () => guide()],
        ["Oyuna dön", leave],
      ],
      "season",
    );
  }
  const restart = () => {
    put(pack(createState(region())));
    save.write(s);
    guide();
  };
  // Back to the moment before the choice, with the same credits, lines and loads.
  function other() {
    put(kept.summer);
    save.write(s);
    pause();
  }
  function again() {
    put(kept.start ?? kept.summer);
    save.write(s);
    guide();
  }
  function table(runs) {
    const box = part("table", "", "plan runs"),
      values = runs.map(measure),
      row = (label, of) => {
        const tr = box.insertRow();
        tr.append(part("th", label));
        for (const v of of) tr.insertCell().textContent = v;
      };
    row(
      "",
      runs.map((_, i) => (i ? "Yeni ağım" : "İlk ağım")),
    );
    row(
      "Yaz seçimi",
      runs.map((r) => labels[r.way]),
    );
    row(
      "Harcanan kredi",
      values.map((v) => v.spent),
    );
    row(
      "Karşılanan talep",
      values.map((v) => percent(v.met)),
    );
    row(
      "En uzun eksik, tur",
      values.map((v) => v.worst),
    );
    return box;
  }
  // The city whose longest wait changed most, told only as it was counted.
  function change([a, b], here = "bu kez") {
    const [id, less] = Object.keys(a.log)
      .map((c) => [c, a.log[c].worst - (b.log[c]?.worst ?? a.log[c].worst)])
      .reduce((x, y) => (Math.abs(y[1]) > Math.abs(x[1]) ? y : x));
    return {
      id: less ? id : null,
      less,
      text: less
        ? name(id) +
          " " +
          here +
          " " +
          Math.abs(less) +
          " tur daha " +
          (less > 0 ? "az" : "uzun") +
          " eksik kaldı."
        : "En uzun eksik süresi iki ağda da aynı.",
    };
  }
  function finish() {
    const done = pack(s),
      { runs } = kept;
    if (!looking && !runs.some((r) => same(r, done))) {
      // The first result stays, the newest one stands beside it.
      runs[Math.min(runs.length, 1)] = done;
      store();
      save.write(s);
    }
    const now = looking ? null : measure(done),
      body = part("div", "");
    if (runs.length > 1) {
      const { text } = change(runs),
        [a, b] = runs.map((r) => r.spent);
      body.append(
        table(runs),
        part(
          "p",
          text +
            (a === b
              ? " İki ağ aynı krediyi harcadı."
              : " Yeni ağ " +
                Math.abs(a - b) +
                " kredi " +
                (b < a ? "ucuz." : "pahalı.")),
        ),
      );
    } else if (now)
      body.append(
        figures([
          ["Harcama", now.spent, "kredi"],
          ["Karşılanan talep", percent(now.met), "üç mevsim"],
          ["En uzun eksik", now.worst, "tur"],
        ]),
        part(
          "p",
          now.worst > 2
            ? "En çok zorlanan şehir " +
                name(now.city) +
                ". " +
                now.worst +
                " tur üst üste eksik paket aldı."
            : "Hiçbir şehir 2 turdan uzun eksik kalmadı.",
        ),
        part(
          "p",
          "Yazın önce " +
            (s.way === "coast" ? "kıyıyı" : "iç kesimi") +
            " büyüttün. Diğer yolda aynı ilkbahar ağından devam edersin.",
        ),
      );
    const back = kept.summer ? [["Diğer yolu dene", other]] : [];
    modal(
      "Üç mevsim tamam",
      body,
      [
        ...(runs.length > 1
          ? [["İki ağı haritada gör", () => show(1)], ...back]
          : [...back, ["Ağına bak", review]]),
        ["Baştan başla", sure],
        ["Oyuna dön", leave],
      ],
      "ending season",
    );
  }
  function review() {
    view.fit();
    guide();
  }
  const sure = () =>
    modal(
      "Bölge baştan başlasın mı?",
      "Yalnız bu bölgenin ağı silinir. Bitirdiğin ağlar kıyas için kalır.",
      [
        ["Vazgeç", () => (s.completed ? finish() : resume())],
        ["Baştan başla", restart],
      ],
    );
  // One map that shows the first or the new network. Lines that only this one has
  // stay bright, and the city that is better off carries its sign.
  function show(at) {
    const run = kept.runs[at],
      twin = kept.runs[1 - at],
      own = (r) => r.edges.map((e) => String(e.path)),
      others = own(twin),
      { spent, met, worst } = measure(run),
      { id, less, text } = change([twin, run], "bu ağda");
    put(run);
    looking = true;
    const fresh = s.edges.filter((e) => !others.includes(String(e.path))),
      body = part("div", "");
    body.append(
      figures([
        ["Harcama", spent, "kredi"],
        ["Karşılanan talep", percent(met), "üç mevsim"],
        ["En uzun eksik", worst, "tur"],
      ]),
      part(
        "p",
        text +
          (fresh.length
            ? " Parlak " + fresh.length + " hat yalnız bu ağda var."
            : " İki ağın yolları aynı."),
      ),
    );
    modal(
      (at ? "Yeni ağım" : "İlk ağım") + " · " + labels[run.way],
      body,
      [
        [at ? "İlk ağımı gör" : "Yeni ağımı gör", () => show(1 - at)],
        ["Sonuca dön", finish],
      ],
      "runs inspect pinned",
      true,
    );
    const better = id && less > 0 ? s.nodes.find((n) => n.id === id) : null;
    mark(
      [],
      s.nodes.filter((n) => n.demand),
      null,
      better ? [better] : [],
    );
    view.trace(fresh.map((e) => e.id));
    o.pin();
  }
  return {
    pause,
    start,
    finish,
    sure,
    menu: () =>
      modal(
        "Üç Mevsim",
        "Bu bölge ayrı saklanır. Bölümlerdeki ilerlemene dokunmaz.",
        [
          ["Devam et", resume],
          ...(kept.start && s.stage && !s.completed
            ? [["Bu mevsimi baştan al", again]]
            : []),
          ...(kept.summer && s.stage && !s.completed
            ? [["Yaz seçimine dön", other]]
            : []),
          ["Ayarlar", o.preferences],
          ["Bölgeyi baştan başlat", sure],
          ["Oyuna dön", leave],
        ],
        "menu",
      ),
    // Turns played in this season.
    since: () => s.tick - (s.stage ? (kept.start?.tick ?? 0) : 0),
    // A tap on the play button between two seasons opens the choice again.
    waits: () => !!s.notice,
  };
}
