import { rules } from "./config.js";
import {
  diagnosis,
  hubsLeft,
  kindOf,
  opensAt,
  opensNext,
  starsFor,
} from "./game.js";
// A producer of this colour that can start another line now.
const producer = (s, kind, skip = []) =>
  s.nodes.find(
    (n) => n.type === "P" && canSend(s, n, kind) && !skip.includes(n),
  );
export const buildName = (s) =>
  s.level.hubs || s.level.endless ? "İnşa et" : "Hat çiz";
const canSend = (s, n, kind) =>
  n.active &&
  s.edges.filter((e) => e.from === n.id).length < 2 &&
  kindOf(s, n) === kind;
export function guidance(s, mode, selection, enabled, idle = false) {
  const { source, target, result, command, focus, choice, tip } = selection;
  const linked = (id) => s.edges.some((e) => e.to === id);
  const intro = s.levelId === "intro";
  const name = (id) => nodeName(s, id);
  const missing = s.nodes.find(
    (n) => n.active && n.type === "C" && !linked(n.id),
  );
  // Prefer a supplied hub with a spare port, then a producer.
  const supplier =
    missing &&
    (s.nodes.find(
      (n) =>
        n.type === "H" && linked(n.id) && canSend(s, n, kindOf(s, missing)),
    ) ??
      producer(s, kindOf(s, missing)));
  const { endless } = s.level;
  const step = (title, text, next, tip) => ({
    title,
    text: enabled && idle && tip ? tip : text,
    next: enabled ? next : null,
  });
  // A city picked from the results of a trial. The player asked for this mark.
  if (focus) {
    const city = s.nodes.find((n) => n.id === focus.id);
    return {
      title: name(focus.id),
      text:
        focus.stage +
        1 +
        ". aşama denemesinde " +
        focus.delivered +
        "/" +
        focus.need +
        " küp aldı." +
        (city.active ? "" : " " + opensAt(s, city) + ". aşamada açılacak."),
      next: focus.id,
    };
  }
  const left = hubsLeft(s);
  if (command?.type === "PLACE_HUB")
    return {
      title:
        left > 0
          ? "Merkez · ücretsiz · " + left + " hakkın var"
          : "Ek merkez · " + rules.hubPrice + " kredi",
      text: "Buraya kur veya başka bir kareye dokun.",
      confirm: command,
    };
  if (command && target) {
    if (!result.ok) return step("Hat kurulamadı", errorText(result.reasonKey));
    return {
      title:
        name(source.id) +
        " → " +
        name(target.id) +
        " · " +
        result.cost +
        " kredi" +
        (result.bridges ? " · " + result.bridges + " köprü" : "") +
        (choice ? " · Yol " + choice + "/2" : ""),
      // Two actions need the room, so only the first pair is explained.
      text: tip
        ? "Fiyat aynı, bıraktığı geçit farklı."
        : choice
          ? ""
          : intro || endless || s.notice
            ? "Hattı kur veya başka hedef seç."
            : "Hattı kur veya önce yukarıda dene.",
      next: target.id,
      confirm: command,
    };
  }
  if (command)
    return step(
      "Hat çiziliyor",
      (command.path.length - 1) * rules.step + " kredi · Hedefte bırak.",
    );
  if (source) {
    if (
      intro &&
      source.type === "P" &&
      !linked("h") &&
      !linked("c1") &&
      enabled
    )
      return step(
        "1 / 3 · İlk hattı kur",
        "Şimdi turkuaz Merkez’e dokun.",
        "h",
        "Ortadaki turkuaz binaya dokun.",
      );
    if (intro && missing && enabled)
      return step(
        missing.id === "c1" ? "2 / 3 · Şehre bağla" : "Yeni şehre hat kur",
        missing.id === "c1" ? "Yeşil Şehir’e dokun." : "Yeni Şehir’e dokun.",
        missing.id,
      );
    return step(
      name(source.id) + " seçildi",
      "Hedefi seç veya ayrıntılar için tekrar dokun.",
    );
  }
  if (mode === "remove")
    return step("Hat sil", "Silmek istediğin hattın ortasına dokun.");
  if (mode === "inspect")
    return step(
      "İnceleme",
      "Bir binaya veya hatta dokun. Çizmek için " + buildName(s) + "’e dön.",
    );
  if (s.notice)
    return step(
      "Aşama tamamlandı · +20 kredi",
      (!intro
        ? growth(s)
        : s.stage
          ? "Yeni Şehir iki kat küp isteyecek"
          : "Yeni Şehir açılacak") +
        " · " +
        Math.ceil(s.notice / 1000) +
        " sn" +
        (!s.speed ? " · Başlat’a bas." : ""),
    );
  if (left > 0 && !endless && !s.edges.length)
    return step(
      "Merkezin yerini seç",
      "Boş bir kareye dokun. " + left + " merkez hakkın var.",
    );
  if (!s.edges.length && !endless)
    return enabled && intro
      ? step(
          "1 / 3 · İlk hattı kur",
          "Sarı Üretici’ye dokun.",
          "p",
          "Tahtadaki sarı bacalı binaya dokun.",
        )
      : step("Hat çiz", "Üreticiyi seç. İleriyi görmek için Plan’a dokun.");
  const starved = s.nodes.find(
    (n) =>
      n.type === "H" && !linked(n.id) && s.edges.some((e) => e.from === n.id),
  );
  if (starved) {
    const kind = kindOf(s, starved),
      from = producer(s, kind);
    return step(
      name(starved.id) + " küp almıyor",
      from
        ? (endless ? kindNames[kind] + " bir üreticiden" : "Üretici’den") +
            " bu merkeze hat kur."
        : "Boşta uygun üretici yok. Bir üreticinin eski hattını silebilirsin.",
      from?.id,
    );
  }
  if (intro && missing?.id === "c1" && linked("h"))
    return step(
      "2 / 3 · Küpler merkezde",
      "Şehre hat çekmek için Merkez’e dokun.",
      "h",
      "Turkuaz Merkez’e, sonra Şehir’e dokun.",
    );
  if (missing && endless)
    return step(
      name(missing.id) + " küp bekliyor",
      kindNames[kindOf(s, missing)] +
        " bir üreticiden veya merkezden hat çek." +
        (supplier ? "" : " Boş kareye merkez kurabilirsin."),
      supplier?.id,
    );
  if (missing)
    return step(
      intro && missing.id === "c2"
        ? "Yeni şehir küp bekliyor"
        : "Bağlantı eksik",
      name(missing.id) +
        " için Merkez’den veya Üretici’den hat çek." +
        (left > 0 ? " Boş kareye merkez de kurabilirsin." : ""),
      supplier?.id,
    );
  // Shown while paused too, so the player can stop and think about it.
  const short = diagnosis(s);
  if (short) {
    const { cause } = short,
      { title, text } = explain(s, short);
    if (cause.type === "H" && !cause.upgraded)
      return { ...step(title, text, cause.id), upgrade: cause.id };
    // The cause is marked at once. Another producer only after a long wait.
    if (cause.type === "P") {
      const after = spare(s, short)?.id;
      return { ...step(title, text, idle ? after : null), after };
    }
    return step(title, text, cause.type === "C" ? cause.id : null);
  }
  if (!s.speed)
    return step(
      s.stage === 0 && !s.stageDelivered
        ? (intro ? "3 / 3 · " : "") + "Teslimata hazır"
        : "Akış durdu",
      "Küpleri göndermek için Başlat’a dokun.",
      "play",
    );
  if (endless)
    return {
      ...step("Ağ çalışıyor", "Sıradaki şehirler için yer ve kredi ayır."),
      steady: true,
    };
  const actual = s.ratio === null ? "—" : "%" + Math.floor(100 * s.ratio);
  return {
    ...step(
      s.stageDelivered ? "Teslimat sürüyor" : "Küpler yolda",
      "Son 10 turda karşılanan talep " + actual,
    ),
    steady: true,
  };
}
// What was spent and which stars it still allows. With a cost, the total after
// that line is built. Deleting a line can lower it again, so nothing is final.
export function budget(s, cost = 0) {
  const spent = s.spent + cost,
    stars = starsFor(s.level, spent),
    text = (cost ? "Kurarsan toplam " : "Harcanan ") + spent + " kredi · ";
  if (stars < starsFor(s.level, s.spent))
    return text + "şimdilik " + "★".repeat(stars);
  return stars === 1
    ? text + "★"
    : text +
        "★".repeat(stars) +
        " için en çok " +
        (s.level.goldBudget - (stars === 3 ? 10 : 0));
}
export const kindNames = ["Sarı", "Mor"];
// Another producer that could take over a city from the short ones.
const spare = (s, { cause, joined }) => producer(s, kindOf(s, cause), joined);
// The same words for the hint and the inspection. Names the problem and leaves
// the solution to the player.
export function explain(s, short) {
  const { cause, gives, needs, joined, shared } = short,
    name = nodeName(s, cause.id),
    amount = " · " + gives + "/" + needs + " küp/tur";
  if (shared)
    return {
      title: name + " bekliyor" + amount,
      text:
        nodeName(s, shared.id) +
        " iki hattan besleniyor ve deposu dolu. Bir hattı yeterli olabilir.",
    };
  if (cause.type === "C") {
    const lines = s.edges.filter((e) => e.to === cause.id),
      ways = [
        s.level.endless && lines.some((e) => !e.wide) && "Hattı genişlet",
        lines.length < 2 &&
          "Başka bir üreticiden veya merkezden ikinci hat çek",
      ].filter(Boolean);
    return {
      title: name + " · Hat sınırı" + amount,
      text: ways.length
        ? ways.join(" veya ").replace("veya Başka", "veya başka") + "."
        : "Bu şehre daha fazla hat bağlanamaz.",
    };
  }
  if (cause.type === "P")
    return {
      title:
        (joined.filter((n) => n.type === "P").length > 1 ? "Üretim" : name) +
        " yetmiyor" +
        amount,
      text: spare(s, short)
        ? "Şehirleri üreticiler arasında yeniden dağıt. Gerekirse eski hattı sil."
        : "Bağlı şehirler üretimden fazla küp istiyor. Boşta uygun üretici yok.",
    };
  return {
    title: name + " dolu" + amount,
    text: cause.upgraded
      ? "Bir şehri başka merkezden veya üreticiden besle."
      : "Merkezi yükselt veya üreticiden hat çek.",
  };
}
// What the next week brings, one line for each change.
export function forecast(s) {
  const next = s.level.stages[s.stage + 1],
    lines = [];
  for (const n of s.nodes) {
    const colour = kindNames[n.kind]?.toLowerCase();
    if (opensNext(s, n))
      lines.push(
        n.type === "P"
          ? "Yeni " + colour + " üretici"
          : "Yeni " + colour + " şehir: " + nodeName(s, n.id),
      );
    else if (n.type === "C" && n.active && next.demand[n.id] > n.demand)
      lines.push(
        nodeName(s, n.id) + " büyüyor: " + n.demand + "→" + next.demand[n.id],
      );
  }
  return lines;
}
// Which cities will ask for more in the next stage, for example "Çınar (1→2)".
function growth(s) {
  const { demand } = s.level.stages[s.stage + 1];
  return s.nodes
    .filter((n) => n.type === "C" && demand[n.id] > n.demand)
    .map(
      (n) =>
        nodeName(s, n.id) +
        " " +
        (n.demand ? n.demand + "→" : "açılıyor · ") +
        demand[n.id],
    )
    .join(", ");
}
const introNames = { p: "Üretici", h: "Merkez", c1: "Şehir", c2: "Yeni Şehir" };
const typeNames = { P: "Üretici", H: "Merkez", C: "Şehir" };
export function nodeName(s, id) {
  if (s.levelId === "intro") return introNames[id];
  const own = s.level.nodes.find((n) => n.id === id)?.name;
  if (own) return own;
  const { type } = s.nodes.find((n) => n.id === id);
  const peers = s.nodes.filter((n) => n.type === type);
  return (
    typeNames[type] +
    (peers.length > 1 ? " " + (peers.findIndex((n) => n.id === id) + 1) : "")
  );
}
const errors = {
  kind: "Renkler farklı. Aynı renkteki üretici ve şehri bağla.",
  bridges: "Bu yol için köprün yetmiyor.",
  linked: "Önce bu merkeze bağlı hatları sil.",
  duplicate: "Bu hat zaten var.",
  funds: "Kredin yetmiyor. Daha kısa bir yol dene veya eski bir hattı sil.",
  ports: "Bağlantı sınırı dolu. Her binada en çok 2 giriş ve 2 çıkış olur.",
  blocked: "Yol bir engel, yapı veya başka bir hatla çakışıyor.",
  direction: "Hat üreticiden merkeze veya şehre, merkezden şehre gider.",
  turns: "En fazla 6 dönüş yapabilirsin.",
  path: "Bu yol kapalı. Yolu kesen bir hattı silebilirsin.",
};
export const errorText = (k) => errors[k] ?? "Bu işlem yapılamıyor.";
