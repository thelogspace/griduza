import { rules } from "./config.js";
import { hubsLeft, kindOf, opensNext, shortage } from "./game.js";
export function guidance(s, mode, selection, enabled, idle = false) {
  const { source, target, result, command } = selection;
  const linked = (id) => s.edges.some((e) => e.to === id);
  const intro = s.levelId === "intro";
  const name = (id) => nodeName(s, id);
  const free = (n) => s.edges.filter((e) => e.from === n.id).length < 2;
  const missing = s.nodes.find(
    (n) => n.active && n.type === "C" && !linked(n.id),
  );
  // Prefer a supplied hub with a spare port, then a producer.
  const fits = (n) =>
    n.active && free(n) && (!missing || kindOf(s, n) === kindOf(s, missing));
  const supplier =
    s.nodes.find((n) => n.type === "H" && linked(n.id) && fits(n)) ??
    s.nodes.find((n) => n.type === "P" && fits(n));
  const { endless } = s.level;
  const step = (title, text, next, tip) => ({
    title,
    text: enabled && idle && tip ? tip : text,
    next: enabled ? next : null,
  });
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
        (result.bridges ? " · " + result.bridges + " köprü" : ""),
      text: "Hattı kur veya başka hedef seç.",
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
    return step("İnceleme", "Ayrıntılar için bir binaya veya hatta dokun.");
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
  if (starved)
    return step(
      name(starved.id) + " küp almıyor",
      "Üretici’den bu merkeze hat kur.",
      s.nodes.find((n) => n.type === "P" && free(n))?.id,
    );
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
  if (!s.speed)
    return step(
      s.stage === 0 && !s.stageDelivered
        ? (intro ? "3 / 3 · " : "") + "Teslimata hazır"
        : "Akış durdu",
      "Küpleri göndermek için Başlat’a dokun.",
      "play",
    );
  const short = s.bottleneck && shortage(s);
  if (short) {
    const { cause, gives, needs, joined } = short;
    const amount = " · " + gives + "/" + needs + " küp";
    if (short.shared)
      return step(
        name(cause.id) + " · Akış eksik" + amount,
        name(short.shared.id) +
          " iki hattan besleniyor. Birini başka şehre yönlendir.",
        cause.id,
      );
    if (cause.type === "C")
      return step(
        name(cause.id) + " · Hat sınırı" + amount,
        endless
          ? "Hattı genişlet veya ikinci bir hat çek."
          : "Başka bir üreticiden veya merkezden ikinci hat çek.",
        cause.id,
      );
    if (cause.type === "P")
      return step(
        (joined.filter((n) => n.type === "P").length > 1
          ? "Üretim"
          : name(cause.id)) +
          " yetmiyor" +
          amount,
        "Şehirleri üreticiler arasında yeniden dağıt. Gerekirse eski hattı sil.",
        s.nodes.find((n) => n.type === "P" && free(n) && !joined.includes(n))
          ?.id,
      );
    if (cause.upgraded)
      return step(
        name(cause.id) + " dolu" + amount,
        "Bir şehri başka merkezden veya üreticiden besle.",
      );
    return {
      title: name(cause.id) + " dolu" + amount,
      text: "Merkezi yükselt veya üreticiden hat çek.",
      next: cause.id,
      upgrade: true,
    };
  }
  if (endless)
    return step("Ağ çalışıyor", "Sıradaki şehirler için yer ve kredi ayır.");
  const actual = s.ratio === null ? "—" : "%" + Math.floor(100 * s.ratio);
  return step(
    s.stageDelivered ? "Teslimat sürüyor" : "Küpler yolda",
    "Son 10 turda karşılanan talep " + actual,
  );
}
const kindNames = ["Sarı", "Mor"];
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
  funds: "Kredin yetmiyor. Daha kısa bir hat dene.",
  ports: "Bağlantı sınırı dolu.",
  blocked: "Hat başka bir hat veya yapıyla çakışıyor.",
  direction: "Bu yönde hat kurulamaz.",
  turns: "En fazla 6 dönüş yapabilirsin.",
  path: "Bu yol kapalı. Yolu kesen bir hattı silebilirsin.",
};
export const errorText = (k) => errors[k] ?? "Bu işlem yapılamıyor.";
