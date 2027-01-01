// Aynı Şehir, Üç Mevsim. The region with its own save, one choice before
// summer and two finished networks that can be laid side by side.
import { createState, node } from "./game.js";
import { toNumber } from "./guide.js";
import { figures } from "./results.js";
import { region, fund } from "./region.js";
import { keys } from "./storage.js";
import { row as boxes } from "./crates.js";
import { shape } from "./about.js";
const labels = { coast: "Kıyı", inland: "İç kesim" };
const part = (tag, text, className = "") => {
  const el = document.createElement(tag);
  el.textContent = text;
  el.className = className;
  return el;
};
// How the seasons stand, for the menu of the other game. Only a look at their save.
export function peek() {
  try {
    const { state } = JSON.parse(localStorage.getItem(keys.seasons)).levels
        .seasons,
      { stage, notice, completed } = state;
    return (
      state.spent && {
        state,
        last: localStorage.getItem(keys.last) && !completed,
        text: completed
          ? "Üç mevsim tamam"
          : region(state.way).stages[stage].name +
            (notice ? " bitti" : " · " + (stage + 1) + "/3"),
      }
    );
  } catch {
    return null;
  }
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
    const kept = JSON.parse(localStorage.getItem(keys.runs));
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
    { leave } = o;
  const store = () => {
    try {
      localStorage.setItem(keys.runs, JSON.stringify(kept));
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
  // What a season changes, in the pictures of the board: the packages that a city asks
  // for now and then, and a factory that opens.
  function news(now, then) {
    const list = part("span", "", "news");
    for (const [id, n] of Object.entries(then.demand)) {
      if (n <= now.demand[id]) continue;
      const line = part("span", name(id) + " ");
      if (now.demand[id])
        line.append(boxes(now.demand[id], now.demand[id]), " → ");
      line.append(boxes(n, n));
      line.role = "img";
      line.ariaLabel =
        name(id) +
        (now.demand[id]
          ? ": talep tur başına " +
            now.demand[id] +
            " paketten " +
            toNumber(n) +
            " çıkacak"
          : " açılacak ve her tur " + n + " paket isteyecek");
      list.append(line);
    }
    for (const id in then.rate)
      if (then.rate[id] && !now.rate[id]) {
        const line = part("span", name(id) + " açılıyor");
        line.insertAdjacentHTML("afterbegin", shape("P"));
        list.append(line);
      }
    return list;
  }
  function choice(way) {
    const [spring, summer] = region(way).stages,
      box = part("button", "", "way " + way);
    box.append(
      part("b", labels[way]),
      news(spring, summer),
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
    const body = part("div", "");
    body.append(
      part("p", "Ağın, paketlerin ve " + s.credits + " kredin sende kalıyor."),
      news(s.level.stages[1], s.level.stages[2]),
      part(
        "p",
        s.way === "coast"
          ? "Isparta da aynı fabrikadan paket alıyor. Merkezin her tur 2 paket gönderiyor."
          : "Isparta’nın tek hattı 2 paket taşır.",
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
  // The one thing that sets two networks apart: the largest difference of the three.
  function decides([a, b]) {
    const less = change(kept.runs).less,
      apart = [
        ["spent", Math.abs(a.spent - b.spent) / a.spent],
        ["met", Math.abs(a.met - b.met) / 10],
        ["worst", Math.abs(less) / Math.max(8, a.worst, b.worst)],
      ].sort((x, y) => y[1] - x[1])[0];
    return apart[1] ? apart[0] : null;
  }
  function table(runs) {
    const box = part("table", "", "plan runs"),
      values = runs.map(measure),
      key = decides(values),
      row = (label, of, id) => {
        const tr = box.insertRow();
        if (id && id === key) tr.className = "key";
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
      "spent",
    );
    row(
      "Teslimat",
      values.map((v) => percent(v.met)),
      "met",
    );
    row(
      "En uzun eksik, tur",
      values.map((v) => v.worst),
      "worst",
    );
    return box;
  }
  // The city whose longest wait changed most, told only as it was counted.
  function change([a, b]) {
    const [id, less] = Object.keys(a.log)
      .map((c) => [c, a.log[c].worst - (b.log[c]?.worst ?? a.log[c].worst)])
      .reduce((x, y) => (Math.abs(y[1]) > Math.abs(x[1]) ? y : x));
    return {
      id: less ? id : null,
      less,
      text: less
        ? name(id) +
          " bu kez " +
          Math.abs(less) +
          " tur daha " +
          (less > 0 ? "kısa" : "uzun") +
          " süre paket bekledi."
        : "",
    };
  }
  // What sets the new network apart, in one sentence.
  function verdict() {
    const [a, b] = kept.runs.map(measure);
    return {
      spent:
        "Yeni ağda " +
        Math.abs(a.spent - b.spent) +
        " kredi daha " +
        (b.spent < a.spent ? "az" : "fazla") +
        " harcadın.",
      met:
        "Teslimat: önce " + percent(a.met) + ", şimdi " + percent(b.met) + ".",
      worst: change(kept.runs).text,
      [null]: "İki ağ aynı sonucu verdi.",
    }[decides([a, b])];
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
    if (runs.length > 1) body.append(table(runs), part("p", verdict()));
    else if (now)
      body.append(
        figures([
          ["Harcama", now.spent, "kredi"],
          ["Teslimat", percent(now.met), "üç mevsim"],
          ["En uzun eksik", now.worst, "tur"],
        ]),
        part(
          "p",
          now.worst > 2
            ? "En çok zorlanan şehir " +
                name(now.city) +
                ". " +
                now.worst +
                " tur boyunca paketi eksik kaldı."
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
          : [...back, ["Haritaya bak", review]]),
        ["Baştan başla", sure],
        ["Ana menü", leave],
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
      "Yalnız bu bölgenin ağı silinir. Bitirdiklerin karşılaştırma için kalır.",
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
      { id, less } = change([twin, run]),
      decided = decides([twin, run].map(measure));
    put(run);
    looking = true;
    const fresh = s.edges.filter((e) => !others.includes(String(e.path))),
      body = part("div", "");
    body.append(
      figures([
        ["Harcama", spent, "kredi"],
        ["Teslimat", percent(met), "üç mevsim"],
        ["En uzun eksik", worst, "tur"],
      ]),
      part(
        "p",
        verdict() +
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
    const better = decided === "worst" && less > 0 ? node(s, id) : null;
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
    finish,
    sure,
    // What its own menu has besides the usual answers.
    ways: () =>
      s.stage && !s.completed
        ? [
            ...(kept.start ? [["Bu mevsimi baştan al", again]] : []),
            ...(kept.summer ? [["Yaz seçimine dön", other]] : []),
          ]
        : [],
    // Turns played in this season.
    since: () => s.tick - (s.stage ? (kept.start?.tick ?? 0) : 0),
    // A tap on the play button between two seasons opens the choice again.
    waits: () => !!s.notice,
  };
}
