import { rules } from "./config.js";
import {
  advance,
  alternative,
  applyCommand,
  around,
  bridgeCells,
  bridgesLeft,
  diagnosis,
  fair,
  hubsLeft,
  kindOf,
  network,
  node,
  offers,
  opensAt,
  opensNext,
  output,
  rateOf,
  route,
  trial,
  trialPay,
  shortageOf,
  starLimit,
  starsFor,
  through,
  tick,
  validateCommand,
} from "./game.js";
import { brings, timedTip } from "./timed.js";
// A producer of this colour that can start another line now.
const producer = (s, kind, skip = []) =>
  s.nodes.find(
    (n) => n.type === "P" && canSend(s, n, kind) && !skip.includes(n),
  );
// The building to draw the next line of this city from: a supplied hub with a
// spare exit first, then a producer.
export const supplier = (s, city) => {
  const kind = kindOf(s, city),
    linked = (from, to) => s.edges.some((e) => e.from === from && e.to === to),
    hubs = s.nodes.filter(
      (n) =>
        n.type === "H" &&
        s.edges.some((e) => e.to === n.id) &&
        canSend(s, n, kind) &&
        !linked(n.id, city.id),
    );
  return (
    // In level 2 the nearest hub can be full already.
    (s.levelId === "short-path"
      ? hubs.find((n) => room(s, n, city))
      : undefined) ??
    hubs[0] ??
    producer(
      s,
      kind,
      s.nodes.filter((n) => linked(n.id, city.id)),
    )
  );
};
// What the cities behind this hub ask for.
const asked = (s, hub) =>
  s.edges
    .filter((e) => e.from === hub.id)
    .reduce((sum, e) => sum + s.nodes.find((n) => n.id === e.to).demand, 0);
// A hub that can hand out what this city asks for beside the cities it has.
const room = (s, hub, city) => asked(s, hub) + city.demand <= output(hub);
export const buildName = (s) =>
  s.level.hubs || s.level.endless || s.level.timed ? "İnşa et" : "Hat çiz";
// The cities of the endless map that lose time, the nearest loss first. Every
// number is the city's own, over its last five turns: what came, and how many
// turns are left at that pace. The labels, the hint and the panel all read this.
export function waiting(s) {
  if (!s.level.endless) return [];
  const last = s.history.slice(-5),
    fed = supplied(s);
  return s.nodes
    .filter((n) => n.demand > 0)
    .map((n) => {
      const lines = s.edges.filter((e) => e.to === n.id),
        linked = fed.has(n.id),
        // An edit makes the last turns out of date for a city with a source.
        known = !linked || (last.length > 0 && !s.edited),
        came =
          linked && known
            ? lines.reduce(
                (sum, e) =>
                  last.reduce((v, h) => v + (h.flows[e.id] ?? 0), sum),
                0,
              ) / last.length
            : 0,
        none = known ? !came : n.unmet > 0 && n.unmet === n.demand,
        left = (rules.patience - n.wait) / (none ? 2 : 1);
      return {
        id: n.id,
        linked,
        lines: lines.length,
        calm: linked && (n.wait <= rules.patience / 20 || came >= n.demand),
        // Fewer turns left than one week lasts.
        critical: left <= rules.weekTicks,
        left,
        gives: known ? came : null,
      };
    })
    .filter((c) => !c.calm)
    .sort((a, b) => a.left - b.left || b.lines - a.lines);
}
// A partial supply is still a delivery, even for a city asking for one.
const flowNumber = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 1 });
export const flowRatio = (gives, demand) =>
  flowNumber.format(gives) + "/" + demand;
// The one to help first. After an edit a linked city waits for its next cubes.
export const mostUrgent = (s, queue = waiting(s)) =>
  queue.find((c) => !(c.linked && s.edited));
// The shortage to explain now: on the endless map the one of that same city.
export function shortNow(s, queue) {
  if (!s.level.endless) return diagnosis(s);
  const city = s.bottleneck && !s.edited && mostUrgent(s, queue);
  return city
    ? shortageOf(
        s,
        s.nodes.find((n) => n.id === city.id),
      )
    : undefined;
}
const canSend = (s, n, kind) =>
  n.active &&
  s.edges.filter((e) => e.from === n.id).length < 2 &&
  kindOf(s, n) === kind;
function placement(s, mode, selection, left) {
  const { command, result, weigh, moving, nth, both, aim } = selection,
    { endless } = s.level;

  if (command?.store)
    return {
      title: "Depo · " + rules.store.cap + " paket",
      text: "Hattın yolu değişmez. " + brings(s, command),
      confirm: command,
      cost: result.cost,
      hub: true,
    };
  if (mode === "hub" && s.level.timed)
    return {
      title: "Deponun yerini seç",
      text: "Kurulu bir hattın karesine dokun. Hattın yolu değişmez.",
      placing: true,
      hub: true,
    };
  if (command?.type === "PLACE_HUB" && weigh)
    return {
      ...weighed(s, weigh, nth, aim),
      confirm: command,
      cost: result.cost,
      hub: true,
      nth,
    };
  if (command?.type === "MOVE_HUB")
    return {
      title: nodeName(s, moving) + " taşınıyor",
      text: "Eski yeri boşalır. Hakkın ve kredin değişmez.",
      confirm: command,
      cost: 0,
      hub: true,
      move: true,
    };
  if (mode === "hub" && moving)
    return {
      title: nodeName(s, moving) + " nereye taşınsın?",
      text: "Boş bir kareye dokun.",
      placing: true,
      hub: true,
      move: true,
    };
  // Begun at a city that needs help. It stays the goal of whatever is placed.
  if (mode === "hub" && aim && !command && !nth)
    return {
      title: "Merkez nerede dursun?",
      text: nodeName(s, aim) + " için boş bir kareye dokun.",
      next: aim,
      placing: true,
      hub: true,
    };
  // One of two drafts. The other one stands beside it, and both rights are left.
  if (command?.type === "PLACE_HUB" && nth)
    return {
      ask: "Hatları dene",
      title: nth + ". taslak",
      text: "Boş kareye dokun, taşı. Öteki taslağa dokun, onu seç.",
      confirm: command,
      cost: 0,
      hub: true,
      nth,
    };
  if (command?.type === "PLACE_HUB")
    return {
      ask: "Maliyeti hesapla",
      title:
        "Dağıtım merkezi" +
        (endless ? "" : " " + (s.level.hubs - left + 1) + "/" + s.level.hubs),
      text: "Boş kareye dokun ya da merkezi sürükle.",
      confirm: command,
      cost: result.cost,
      hub: true,
    };
  if (mode === "pick")
    return {
      title: "Ne kurmak istiyorsun?",
      text: "",
      pick: true,
      hub: true,
    };
  if (mode === "hub")
    return {
      title: nth
        ? "2. taslak nereye?"
        : both
          ? "1. taslak nereye?"
          : "Dağıtım merkezi",
      text: nth
        ? "Boş bir kareye dokun. İlki yerinde kalır."
        : "Boş bir kareye dokun.",
      placing: true,
      hub: true,
    };
}
export function guidance(s, mode, selection, enabled, idle = false, queue) {
  const { source, target, result, command, focus, choice, tip, after } =
    selection;

  const linked = (id) => s.edges.some((e) => e.to === id);
  const intro = s.levelId === "intro";
  const name = (id) => nodeName(s, id);
  const { endless } = s.level,
    urgent = endless && mostUrgent(s, queue);
  const missing = endless
    ? urgent && !urgent.lines && s.nodes.find((n) => n.id === urgent.id)
    : s.nodes.find((n) => n.active && n.type === "C" && !linked(n.id));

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
        " paket aldı." +
        (city.active ? "" : " " + opensAt(s, city) + ". aşamada açılacak."),
      next: focus.id,
    };
  }
  const left = hubsLeft(s);
  const building = placement(s, mode, selection, left);
  if (building) return building;
  if (command && target) {
    if (!result.ok)
      return step("Hat kurulamadı", refusal(s, command, result.reasonKey));
    const blockedCity = lastExit(s, command),
      // Level 8 is planned by the exits of its hubs.
      exits =
        s.levelId === "master" && source.type === "H"
          ? s.edges.some((e) => e.from === source.id)
            ? "Merkezin son boş çıkışını kullanır."
            : "Merkezde 1 boş çıkış kalır."
          : "";
    return {
      blockedCity,
      title:
        name(source.id) +
        " → " +
        name(target.id) +
        (result.bridges && !choice ? " · " + result.bridges + " köprü" : "") +
        (choice ? " · Yol " + choice + "/2" : ""),
      // Two actions need the room, so only the first pair is explained.
      text: blockedCity
        ? name(blockedCity.id) + " için boş çıkış kalmayacak."
        : after
          ? (tip && s.levelId !== "seasons" ? "Maliyet aynı. " : "") + after
          : tip
            ? "Maliyet aynı, bıraktığı geçit farklı."
            : choice || exits
              ? exits
              : "Kurarsan " + (s.credits - result.cost) + " kredin kalır.",
      next: target.id,
      confirm: command,
      cost: result.cost,
    };
  }
  if (command)
    return step(
      "Hat çiziliyor",
      after ??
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
      return {
        ...step(
          "Fabrika seçildi",
          "Merkeze veya Edirne’ye dokun.",
          "h",
          "Ortadaki, çatısı açık turkuaz binaya dokun.",
        ),
        match: "c1",
      };
    if (intro && missing && enabled)
      return step(
        name(source.id) + " seçildi",
        missing.id === "c1"
          ? "Şimdi Edirne’ye dokun."
          : "Şimdi Tekirdağ’a dokun.",
        missing.id,
      );
    // Both exits in use: no target can be reached, only one of the two lines.
    if (s.edges.filter((e) => e.from === source.id).length >= 2)
      return step(
        name(source.id) + " · iki çıkış da dolu",
        "Hattını görmek için dolu bir çıkışa dokun.",
      );
    return step(
      name(source.id) + " seçildi",
      selection.movable
        ? "Hedefi seç. Taşımak için merkeze tekrar dokun."
        : "Hedefi seç veya ayrıntılar için tekrar dokun.",
    );
  }
  if (mode === "remove")
    return step(
      "Hat sil",
      s.levelId === "rewire"
        ? "Hattın ortasına dokun. Gri hazır hatların iadesi yok."
        : "Silmek istediğin hattın ortasına dokun.",
    );
  if (mode === "inspect")
    return step(
      "İnceleme",
      "Bir binaya veya hatta dokun. İnşaat için “" +
        buildName(s) +
        "” düğmesine bas.",
    );
  if (s.notice)
    return step(
      "Aşama tamam · Ödül +" + rules.reward + " kredi",
      outlook(s) +
        (s.speed
          ? " " + Math.ceil(s.notice / 1000) + " sn"
          : " Sürdürmek için Başlat’a dokun."),
    );
  if (s.level.timed) return timedTip(s);
  // One hub, or two that are drafted side by side first. A bare cell still does.
  if (left > 0 && !endless && !s.edges.length)
    return {
      title: "Dağıtım merkezinin yerini seç",
      text: "Boş bir kareye dokun. " + left + " hakkın var.",
      start: left > 1,
    };
  if (!s.edges.length && !endless)
    return enabled && intro
      ? step(
          "Edirne ilk paketlerini bekliyor",
          "Fabrikaya veya Edirne’ye dokunup hattı başlat.",
          "p",
          "Önce bacalı sarı fabrikaya, sonra turkuaz merkeze dokun.",
        )
      : step(
          "İlk hattını çiz",
          intro
            ? "Fabrikadan şehre uzanan bir yol kur."
            : "Bir fabrikaya dokun. İleriyi görmek için üstteki Aşama’ya dokun.",
        );
  // One tap from the hint to the city it is about, once the network has run.
  const look = s.tick ? urgent?.id : null;
  const starved = s.nodes.find(
    (n) =>
      n.type === "H" &&
      !linked(n.id) &&
      s.edges.some((e) => e.from === n.id && (!endless || e.to === urgent?.id)),
  );
  if (starved && !urgent?.linked) {
    const kind = kindOf(s, starved),
      from = producer(s, kind);
    return step(
      name(starved.id) + " paket almıyor",
      from
        ? (endless ? kindNames[kind] + " bir fabrikadan" : "Bir fabrikadan") +
            " bu merkeze hat çiz."
        : "Boşta uygun fabrika yok. Bir fabrikanın eski hattını silebilirsin.",
      from?.id,
    );
  }
  if (intro && missing?.id === "c1" && linked("h"))
    return step(
      "Paketler merkeze ulaşıyor",
      "Merkezden Edirne’ye hat çiz.",
      "h",
      "Önce turkuaz merkeze, sonra Edirne’ye dokun.",
    );
  const from = missing && supplier(s, missing);
  if (missing && endless)
    return {
      ...step(
        name(missing.id) + " paket bekliyor",
        from
          ? "Şehre dokun, " +
              kindNames[kindOf(s, missing)].toLowerCase() +
              " paketin yolunu gör."
          : "Boşta " +
              kindNames[kindOf(s, missing)].toLowerCase() +
              " çıkış yok. Merkez paket üretmez, önce bir hattı sil.",
        from?.id,
      ),
      // The city and its source carry the same mark.
      match: enabled && from ? missing.id : null,
      look,
    };
  // The first free choice: the city itself is marked, not one of its sources.
  if (intro && missing)
    return {
      ...step(
        name(missing.id) + " paket bekliyor",
        "Merkezden veya fabrikadan hat çiz.",
        missing.id,
      ),
      ways: missing.id,
    };
  const [one, two] = openPair(s);
  if (two && from)
    return {
      ...step(
        name(one.id) + " ve " + name(two.id) + " bekliyor",
        "İki hattın toplamına bak.",
      ),
      pair: one.id,
    };
  // The pass is taken by the line of another city, which has a road of its own.
  const taken =
    s.levelId === "seasons" &&
    missing?.id === "c2" &&
    !s.nodes.some((n) => n.id === "p2" && n.active) &&
    s.edges.find(
      (e) => e.to === "c1" && e.path.some(([x, y]) => x === 6 && y === 6),
    );
  if (taken)
    return step(
      "Dar geçit dolu",
      "Antalya hattını sil, batı yolundan yeniden çiz. Silince " +
        Math.floor(taken.cost * rules.refund) +
        " kredi geri gelir.",
    );
  // A full network is told apart from one that only waits for the next line.
  const block =
    missing && s.levelId === "double-demand" && blockade(s, missing);
  if (block)
    return {
      ...step(
        name(missing.id) +
          {
            ports: " için boş çıkış yok",
            path: " için yol kapalı",
            funds: " hattına kredi yetmiyor",
          }[block.key],
        block.key === "funds"
          ? block.lack + " kredi eksik."
          : "Değiştirebileceğin hattı gör.",
      ),
      look: missing.id,
    };
  // The last city of level 2: an earlier line may stand on its short way.
  if (missing && s.levelId === "short-path" && s.stage === 2)
    return {
      ...step(
        name(missing.id) + " paket bekliyor",
        "Hat çiz veya önce yolun bedelini incele.",
        from?.id,
      ),
      look: missing.id,
    };
  if (missing)
    return step(
      name(missing.id) + " paket bekliyor",
      "Merkezden veya fabrikadan hat çiz." +
        (left > 0 ? " Boş kareye merkez de kurabilirsin." : ""),
      from?.id,
    );
  // Shown while paused too, so the player can stop and think about it.
  const short = shortNow(s, queue);
  // Known from the line itself, long before the store of the city is empty.
  const narrow = narrowCity(s);
  if (narrow)
    return {
      ...step(
        name(narrow.id) + " " + narrow.demand + " paket istiyor",
        "Hattı en çok " + rules.branch + " taşır. İkinci kaynağı seç.",
      ),
      look: narrow.id,
    };
  if (urgent) {
    const { id, gives } = urgent,
      { demand } = s.nodes.find((n) => n.id === id),
      cause = short?.cause;
    return {
      ...step(
        name(id) +
          (gives ? " az paket alıyor · " : " paket alamıyor · ") +
          flowRatio(gives, demand),
        !cause
          ? "Şehre dokun, gelen paketi ve hattı gör."
          : cause.type === "C"
            ? explain(s, short).text
            : explain(s, short).title +
              "." +
              (cause.type === "P" && !spare(s, short)
                ? " Boşta uygun fabrika yok."
                : ""),
        cause?.type === "P" ? null : (cause?.id ?? id),
      ),
      look,
    };
  }
  if (short) {
    const { cause } = short,
      { title, text } = explain(s, short);
    if (cause.type === "H" && !cause.upgraded)
      return { ...step(title, text, cause.id), upgrade: cause.id };
    // The cause is marked at once. Another producer only after a long wait.
    if (cause.type === "P") {
      const after = spare(s, short)?.id,
        fed = doubleCity(s);
      if (fed && network(s, cause).includes(fed))
        return {
          ...step(title, name(fed.id) + " için başka bir kaynak seç."),
          look: (s.nodes.find((n) => n.unmet > 0) ?? fed).id,
        };
      // The city that went short of most is where the player can act.
      const lost = (n) => s.history.length * n.demand - arrived(s, n),
        [worst] = network(s, cause)
          .filter((n) => n.type === "C" && n.active && lost(n) > 0)
          .sort((a, b) => lost(b) - lost(a));
      return {
        ...step(title, text, idle ? after : null),
        after,
        look: worst?.id,
      };
    }
    return step(title, text, cause.type === "C" ? cause.id : null);
  }
  if (!s.speed)
    return step(
      s.stage === 0 && !s.stageDelivered ? "Teslimata hazır" : "Teslimat durdu",
      "Paketleri göndermek için Başlat’a dokun.",
      "play",
    );
  if (endless)
    return {
      ...step("Ağ çalışıyor", "Sıradaki şehirler için yer ve kredi ayır."),
      steady: true,
    };
  // Only for the first two turns that bring something. Then it leaves by itself.
  if (
    intro &&
    s.total &&
    s.total === s.stageDelivered &&
    s.history.filter((h) => h.delivered).length <= 2
  )
    return {
      ...step(
        name("c1") + " ilk paketini aldı!",
        "Şehre ulaşan her paket hedefe sayılır.",
      ),
      steady: true,
    };
  const actual = s.ratio === null ? "—" : "%" + Math.floor(100 * s.ratio),
    soon = 2 * s.stageDelivered >= s.level.stages[s.stage].target && outlook(s);
  return {
    ...step(
      s.stageDelivered ? "Teslimat sürüyor" : "Paketler yolda",
      soon || "Son 10 turda karşılanan talep " + actual,
    ),
    steady: true,
    // The names on the board count up to the next stage as well.
    preview: !!soon,
  };
}
// What was spent and which stars it still allows. With a cost, the total after
// that line is built. Deleting a line can lower it again, so nothing is final.
export function budget(s, cost = 0) {
  const spent = s.spent + cost,
    stars = starsFor(s.level, spent),
    text = (cost ? "Kurarsan toplam " : "Harcanan ") + spent + " kredi · ";
  if (s.level.hold)
    return (
      text.replace(" · ", "") + ". Kalan " + (s.credits - cost) + " kredi."
    );
  const limit = starLimit(s.level, Math.min(3, stars + 1));
  if (stars < 3)
    return (
      text +
      "★".repeat(stars) +
      " · " +
      "★".repeat(stars + 1) +
      " için " +
      (spent - limit) +
      " kredi fazla"
    );
  return (
    text +
    "★★★ için " +
    (limit === spent ? "tam sınırda" : limit - spent + " kredi pay var")
  );
}
export const kindNames = ["Sarı", "Mor"];
// Another producer with a free exit that could still reach a building behind the
// shortage. Without one, no line from a factory can be offered.
export function spare(s, { cause, joined }) {
  const open = network(s, cause).filter(
    (n) =>
      n !== cause &&
      n.active &&
      (n.type === "C" || (n.type === "H" && cause.type === "P")) &&
      s.edges.filter((e) => e.to === n.id).length < 2,
  );
  return s.nodes.find(
    (p) =>
      p.type === "P" &&
      canSend(s, p, kindOf(s, cause)) &&
      !joined?.includes(p) &&
      open.some((n) => !s.edges.some((e) => e.from === p.id && e.to === n.id)),
  );
}
// The narrow shore of level 5, between the lake and the stones: the two rows of
// free cells that Muş and Bitlis have to share.
export const narrows = (s) =>
  s.levelId === "far-point"
    ? [10, 11].flatMap((y) => [6, 7, 8, 9, 10].map((x) => [x, y]))
    : [];
// Which cities gain and which lose between two trials of the same stage. An
// unchanged total can hide a loss, so the cities are always compared.
export function swing(s, before, after) {
  const list = (sign, end) => {
    const names = after.cities
      .map((c, i) => [c.id, sign * (c.delivered - before.cities[i].delivered)])
      .filter(([, n]) => n > 0)
      .map(([id, n]) => nodeName(s, id) + " " + n);
    return names.length ? names.join(", ") + end : "";
  };
  const sum = (t) => t.cities.reduce((v, c) => v + c.delivered, 0),
    total = sum(after) - sum(before),
    parts = [list(1, " paket fazla"), list(-1, " paket az")].filter(Boolean);
  // A change for the worse names the city that pays for it first.
  if (total < 0) parts.reverse();
  return {
    total,
    text: parts.length ? parts.join(", ") + " alır." : "",
  };
}
// The same words for the hint and the inspection. Names the problem and leaves
// the solution to the player.
export function explain(s, short) {
  const { cause, gives, needs, joined, shared } = short,
    name = nodeName(s, cause.id),
    amount = " yetmiyor · " + gives + "/" + needs,
    lack = name + " için " + (needs - gives) + " paket eksik";
  if (shared)
    return {
      title: lack,
      text:
        nodeName(s, shared.id) +
        " iki hattan besleniyor ve deposu dolu. Bir hattı yeterli olabilir.",
    };
  if (cause.type === "C") {
    const lines = s.edges.filter((e) => e.to === cause.id),
      ways = [
        s.level.endless &&
          lines.some((e) => !e.wide) &&
          enoughMade(s, cause) &&
          "Hattı genişlet",
        lines.length < 2 &&
          "Başka bir fabrikadan veya merkezden ikinci hattı çiz",
      ].filter(Boolean);
    return {
      title: lack,
      text:
        "Hat sınırda. " +
        (ways.length
          ? ways.join(" veya ").replace("veya Başka", "veya başka") + "."
          : "Bu şehre daha fazla hat bağlanamaz."),
    };
  }
  if (cause.type === "P") {
    const hub = joined.some((n) => n.type === "H" && !n.upgraded);
    return {
      title:
        (joined.filter((n) => n.type === "P").length > 1
          ? "Toplam üretim"
          : name + " üretimi") + amount,
      text: spare(s, short)
        ? "Başka bir fabrikadan hat çiz. Gerekirse eski bir hattı sil."
        : "Boşta uygun fabrika yok." +
          (hub ? " Merkezi yükseltmek şu anda işe yaramaz." : ""),
    };
  }
  return {
    title: name + " dağıtımı" + amount,
    text: spare(s, short)
      ? cause.upgraded
        ? "Bir şehre doğrudan fabrikadan hat çiz."
        : "Merkezi yükselt veya fabrikadan yeni hat çiz."
      : cause.upgraded
        ? "Boşta uygun fabrika yok. Bir şehri başka merkeze bağlayabilirsin."
        : "Merkezi yükselt. Boşta uygun fabrika yok.",
  };
}
// What an open city will ask for next week, when that is more than now.
export function growsTo(s, n) {
  const next = s.level.stages[s.stage + 1]?.demand[n.id];
  return n.type === "C" && n.active && next > n.demand ? next : 0;
}
// A wider line only helps while the factories behind it can fill it.
function enoughMade(s, n) {
  const sum = (k) => network(s, n).reduce((v, o) => v + o[k], 0);
  return sum("rate") >= sum("demand");
}
// What the next week brings, one line for each change. A city that needs its
// first line comes before a new factory, and both before a city that grows.
export function forecast(s) {
  const lines = [],
    order = (n) => (growsTo(s, n) ? 2 : n.type === "P" ? 1 : 0);
  for (const n of [...s.nodes].sort((a, b) => order(a) - order(b))) {
    const colour = kindNames[n.kind]?.toLowerCase();
    if (opensNext(s, n))
      lines.push(
        n.type === "P"
          ? "Yeni " + colour + " fabrika: " + nodeName(s, n.id)
          : "Yeni " + colour + " şehir: " + nodeName(s, n.id),
      );
    else if (growsTo(s, n))
      lines.push(
        nodeName(s, n.id) + " büyüyor: " + n.demand + "→" + growsTo(s, n),
      );
  }
  return lines;
}
const roomOf = (s, id) =>
  s.edges.filter((e) => e.to === id).reduce((v, e) => v + e.cap, 0);
// The city of the next week to plan for: one that will ask for more than its lines
// carry, then one that opens, then one that only grows. More production is no need.
export function upcoming(s, id) {
  const next = s.level.stages[s.stage + 1]?.demand ?? {},
    cities = s.nodes.filter((n) => n.type === "C" && next[n.id] > 0),
    over = (n) =>
      growsTo(s, n) && roomOf(s, n.id) > 0 && roomOf(s, n.id) < next[n.id],
    city =
      cities.find((n) => n.id === id) ??
      cities.find(over) ??
      cities.find((n) => opensNext(s, n)) ??
      cities.find((n) => waiting(s).some((c) => c.critical && c.id === n.id)) ??
      cities.find((n) => growsTo(s, n));
  if (!city) return;
  const asks = next[city.id];
  return {
    id: city.id,
    title:
      nodeName(s, city.id) +
      (!city.active
        ? " açılıyor, " + asks + " paket isteyecek"
        : growsTo(s, city)
          ? " " + city.demand + " yerine " + asks + " paket isteyecek"
          : " tur başına " + asks + " paket istiyor"),
    limit: over(city)
      ? "Gelen hat en çok " + roomOf(s, city.id) + " taşır."
      : "",
  };
}
// At most two cities the coming week would really leave short: one that goes short
// already, then one that runs out of time, then the one that asks for the most more.
// Two alike keep their order on the map.
export function needs(s) {
  const next = structuredClone(s);
  if (!applyCommand(next, { type: "CHOOSE_GIFT", gift: offers(s)[0] }).ok)
    return [];
  const urgent = waiting(s).filter((c) => c.critical),
    rank = (n) => {
      const now = s.nodes.find((o) => o.id === n.id),
        late = urgent.findIndex((c) => c.id === n.id);
      return [
        now.active && !served(s, now) ? 0 : 1,
        late < 0 ? urgent.length : late,
        roomOf(s, n.id) - n.demand,
      ];
    };
  return next.nodes
    .filter((n) => n.demand > 0 && !served(next, n))
    .map((n) => ({ id: n.id, rank: rank(n) }))
    .sort((a, b) => {
      const i = a.rank.findIndex((v, i) => v !== b.rank[i]);
      return i < 0 ? 0 : a.rank[i] - b.rank[i];
    })
    .slice(0, 2)
    .map((n) => n.id);
}
export const served = (s, city) =>
  roomOf(s, city.id) >= city.demand && supplied(s).has(city.id);
// One more line, or a second lane where the source can fill it.
export function nextLine(s, id) {
  const city = s.nodes.find((n) => n.id === id);
  return (
    [
      feeder(s, id),
      ...s.edges
        .filter((e) => {
          const from = s.nodes.find((n) => n.id === e.from);
          return (
            e.to === id &&
            !e.wide &&
            enoughMade(s, city) &&
            (from.type === "P" || asked(s, from) <= output(from))
          );
        })
        .map((e) => ({
          line: { type: "WIDEN_LINE", id: e.id, path: e.path },
          cost: e.cost,
          rich: true,
        })),
    ]
      // A second line from a source without cubes to spare brings nothing.
      .filter((l) => l && (l.rich || !roomOf(s, id)))
      .sort((a, b) => b.rich - a.rich || a.cost - b.cost)[0]
  );
}
// The cities of the coming week that only this gift makes room for. A right to a hub
// needs a place first, so nothing is promised for it.
export function giftOpens(s, gift, ids) {
  if (gift === "hub") return [];
  const best = (keep) =>
      [ids, [...ids].reverse()]
        .map((order) => {
          const run = structuredClone(s);
          if (!applyCommand(run, { type: "CHOOSE_GIFT", gift }).ok) return [];
          if (!keep && gift === "credits") run.credits -= rules.gifts.credits;
          if (!keep && gift === "bridge") run.gifts.bridge -= 1;
          return order.filter((id) => {
            const next = nextLine(run, id);
            return (
              next &&
              applyCommand(run, next.line).ok &&
              served(
                run,
                run.nodes.find((n) => n.id === id),
              )
            );
          });
        })
        .sort((a, b) => b.length - a.length)[0],
    [was, now] = [best(false), best(true)];
  return now.length > was.length ? now : [];
}
// Whether one gift is enough for two cities. The plan of the first one is really
// carried out on a copy, so no right, exit, cell or credit counts twice. The line
// left for the second one comes with it, and a cell where its own way is shut now.
export function giftBoth(s, gift, { id: first, plan }, id) {
  const run = structuredClone(s),
    { step, hub } = plan,
    does = (c) => applyCommand(run, c).ok;
  if (!does({ type: "CHOOSE_GIFT", gift })) return;
  if (hub?.path) {
    const [x, y] = hub.cell;
    if (!does({ type: "PLACE_HUB", x, y })) return;
    const to = run.nodes.at(-1).id;
    if (
      !does({ type: "BUILD_EDGE", from: hub.factory, to, path: hub.entry }) ||
      !does({ type: "BUILD_EDGE", from: to, to: first, path: hub.path })
    )
      return;
  } else if (!step || !does(step)) return;
  const city = run.nodes.find((n) => n.id === id);
  if (served(run, city)) return;
  const alone = structuredClone(s);
  applyCommand(alone, { type: "CHOOSE_GIFT", gift });
  const was = nextLine(alone, id),
    now = nextLine(run, id);
  if (!was) return;
  const left = now && run.credits - now.cost,
    ok = left >= 0,
    name = nodeName(s, id),
    taken = new Set(
      run.edges.slice(alone.edges.length).flatMap((e) => e.path.map(String)),
    ),
    // The one in the middle, clear of both buildings for a finger.
    shut =
      now && now.cost <= was.cost
        ? []
        : (was.line.path ?? [])
            .slice(1, -1)
            .filter((p) => taken.has(String(p))),
    lock = shut[shut.length >> 1];
  if (ok) applyCommand(run, now.line);
  const lack = ok && city.demand - roomOf(run, id);
  return {
    ok,
    lock,
    cost: now?.cost,
    line: now?.line,
    text: !now
      ? name + " için yol kalmıyor."
      : name +
        (now.cost > was.cost ? " " + was.cost + " yerine " : " ") +
        now.cost +
        " kredi, " +
        (ok ? left + " kalır." : -left + " eksik.") +
        (lack > 0 ? " " + lack + " paket yine eksik." : ""),
  };
}
// What a gift changes for one city of the next week. The week is opened by the real
// command on a copy, so nothing here is paid, counted or saved. `step` is what the
// player can go on with, and there is none where no real one was found.
export function giftPlan(s, gift, id, cell, led) {
  const run = structuredClone(s);
  if (!applyCommand(run, { type: "CHOOSE_GIFT", gift }).ok) return;
  const city = run.nodes.find((n) => n.id === id),
    name = nodeName(s, id),
    enough = served(run, city);
  if (gift === "hub") return hubGift(s, run, city, cell, enough);
  if (enough)
    return {
      text:
        name +
        " için hat yeterli." +
        (gift === "bridge" ? " Köprü hakkın sonraya kalır." : ""),
    };
  const find = (state) => nextLine(state, id),
    withRight = (more) =>
      find({
        ...run,
        gifts: { ...run.gifts, bridge: run.gifts.bridge + more },
      }),
    best = find(run),
    crossed = (l) =>
      l?.line.type === "BUILD_EDGE" ? bridgeCells(run, l.line.path) : [];
  if (led && best?.line.type === "BUILD_EDGE") {
    const { from, to } = best.line,
      path = (led.free ? around : through)(run, from, to, led.cell),
      line = { type: "BUILD_EDGE", from, to, path: path ?? [] },
      { ok, cost } = validateCommand({ ...run, credits: Infinity }, line);
    if (!ok) return;
    Object.assign(best, { line, cost });
  }
  if (!best) {
    const far = gift === "bridge" && withRight(9);
    return {
      text: far
        ? "Yol " +
          crossed(far).length +
          " köprü ister, bu ödülle hakkın " +
          bridgesLeft(run) +
          " olur."
        : noLine(run, city) +
          (gift === "credits" ? " Kredi bunu çözmez." : " Köprü bunu çözmez."),
    };
  }
  const { line, cost } = best,
    what =
      line.type === "WIDEN_LINE"
        ? "Hattı genişletmek " + cost + " kredi. "
        : nodeName(s, line.from) + " → " + name + " " + cost + " kredi. ",
    left = run.credits - cost,
    plan = { step: { ...line, cost }, bridges: crossed(best), left };
  if (gift === "credits")
    return {
      ...plan,
      text:
        what +
        (s.credits >= cost
          ? "Kredin zaten yetiyor, ödülle " + left + " kalır."
          : left >= 0
            ? "Şimdi " +
              (cost - s.credits) +
              " eksik, ödülle " +
              left +
              " kalır."
            : "Ödülle bile " + -left + " eksik.") +
        (best.rich ? "" : " Bu çıkışta artan paket yok."),
    };
  const used = plan.bridges.length,
    plain = withRight(-1);
  return {
    ...plan,
    text:
      what +
      (!used
        ? "Köprü gerekmiyor, hakkın sonraya kalır."
        : used <= bridgesLeft(s)
          ? "Köprü hakkın zaten var, yenisi sonraya kalır."
          : plain
            ? "Bu hak olmadan " + plain.cost + " kredi."
            : "Bu hak olmadan yol yok.") +
      (left < 0 ? " " + -left + " kredi eksik." : ""),
  };
}
// Why no useful line leads to this city. Each reason needs another answer.
export function noLine(s, city) {
  const kind = kindOf(s, city),
    lines = s.edges.filter((e) => e.to === city.id),
    free = s.nodes.filter(
      (n) =>
        n.type !== "C" &&
        canSend(s, n, kind) &&
        !lines.some((e) => e.from === n.id),
    );
  return lines.length > 1
    ? nodeName(s, city.id) + " zaten iki hattan besleniyor."
    : !free.length
      ? "Boşta " + kindNames[kind].toLowerCase() + " çıkış yok."
      : lines.length && !free.some((n) => hasSpare(s, n))
        ? "Artan " + kindNames[kind].toLowerCase() + " paket yok."
        : "Şehre açık yol yok.";
}
// The gift of a hub on a cell the player picks, with both lines it would need. A hub
// makes nothing, so its factory has to have cubes to spare.
function hubGift(s, run, city, cell, enough) {
  const had = hubsLeft(s),
    [x, y] = cell ?? [],
    kind = kindOf(run, city),
    covered = nodeName(s, city.id) + " için hat yeterli.";
  if (!cell)
    return {
      text:
        (enough ? covered + " " : "") +
        "Merkezi denemek için boş bir kareye dokun. " +
        (had > 0
          ? "Zaten " + had + " hakkın var."
          : enough
            ? ""
            : "Hakkın yoksa merkez " + rules.hubPrice + " kredi."),
    };
  if (!validateCommand(run, { type: "PLACE_HUB", x, y }).ok)
    return {
      refused: true,
      text: "Bu kare dolu veya ayrılmış. Boş bir kare seç.",
    };
  if (enough)
    return { hub: { cell }, text: "Buraya merkez kurabilirsin. " + covered };
  const direct = feeder(run, city.id);
  const [best] = run.nodes
    .filter((n) => n.type === "P" && canSend(run, n, kind))
    .map((n) => ({
      factory: n.id,
      rich: hasSpare(run, n) || !roomOf(run, city.id),
      line: hubLine(run, cell, city.id, n.id),
    }))
    .filter((l) => l.line && l.rich)
    .sort((a, b) => a.line.cost - b.line.cost);
  if (!best)
    return {
      hub: { cell },
      text: noLine(run, city).replace("Şehre açık", "Bu kareden açık"),
    };
  const { entry, exit, cost, path } = best.line,
    left = run.credits - cost;
  return {
    hub: {
      cell,
      city: city.id,
      factory: best.factory,
      entry: entry.path,
      path,
    },
    left,
    text:
      "Merkez ücretsiz. Giriş " +
      entry.cost +
      ", çıkış " +
      exit.cost +
      " kredi." +
      (left < 0
        ? " " + -left + " eksik."
        : direct
          ? " Doğrudan hat " + direct.cost + "."
          : ""),
  };
}
// The room of the lines into a city, when the next stage asks for more of it.
export function narrowNext(s, n) {
  const room = s.edges
      .filter((e) => e.to === n.id)
      .reduce((v, e) => v + e.cap, 0),
    next = s.level.stages[s.stage + 1]?.demand[n.id];
  return !s.level.endless && room && next > room ? room : 0;
}
// What each factory makes in the next stage, in a level where one of them stands
// still while another grows. Nothing where they all do the same.
export function makesNext(s) {
  const next = s.level.stages[s.stage + 1],
    list = s.nodes
      .filter((n) => next && n.type === "P" && n.active)
      .map((n) => [n.id, rateOf(next, n), rateOf(next, n) > n.rate]);
  if (s.level.timed)
    return new Map(
      list.filter(
        ([id, rate]) => rate !== rateOf(s.level.stages[s.stage], node(s, id)),
      ),
    );
  return new Map(
    !s.level.endless && new Set(list.map(([, , grows]) => grows)).size > 1
      ? list.map(([id, rate]) => [id, rate])
      : [],
  );
}
// A factory that stands still and will not keep up with the cities it feeds alone.
export function strained(s) {
  const next = s.level.stages[s.stage + 1];
  for (const [id, rate] of makesNext(s)) {
    const factory = s.nodes.find((n) => n.id === id),
      joined = network(s, factory),
      asked = joined.reduce((v, n) => v + (next.demand[n.id] ?? 0), 0);
    if (
      rate === factory.rate &&
      asked > rate &&
      joined.filter((n) => n.type === "P").length === 1
    )
      return { id, rate, asked };
  }
}
// The next stage against the network that stands now: the limit it will meet, or
// only the new numbers. It names no solution.
function outlook(s) {
  const city = s.nodes.find((n) => n.type === "C" && narrowNext(s, n)),
    factory = strained(s);
  if (city)
    return (
      nodeName(s, city.id) +
      " gelecek aşamada " +
      s.level.stages[s.stage + 1].demand[city.id] +
      " paket isteyecek, hattı en çok " +
      narrowNext(s, city) +
      " taşır."
    );
  if (factory)
    return (
      nodeName(s, factory.id) +
      " gelecek aşamada " +
      factory.rate +
      " pakette kalacak, şehirleri " +
      factory.asked +
      " isteyecek."
    );
  return growth(s);
}
// What the cities will ask for in the next stage. Empty in the last one.
function growth(s) {
  if (s.level.hold && !s.stage)
    return "Yazın hangi bölgenin büyüyeceğini sen seçeceksin.";
  const next = s.level.stages[s.stage + 1]?.demand;
  if (!next) return "";
  return (
    "Gelecek aşamada tur başına " +
    s.nodes
      .filter((n) => n.type === "C" && next[n.id] > n.demand)
      .map((n) => nodeName(s, n.id) + " " + next[n.id])
      .join(", ") +
    " paket isteyecek."
  );
}
const introNames = { p: "Fabrika", h: "Merkez", c1: "Edirne", c2: "Tekirdağ" };
const typeNames = { P: "Fabrika", H: "Merkez", C: "Şehir" };
export function nodeName(s, id) {
  if (s.levelId === "intro") return introNames[id];
  const own = s.level.nodes.find((n) => n.id === id)?.name;
  if (own) return own;
  const { type, store } = s.nodes.find((n) => n.id === id);
  const peers = s.nodes.filter((n) => n.type === type && n.store === store);
  return (
    (store ? "Depo" : typeNames[type]) +
    (peers.length > 1 ? " " + (peers.findIndex((n) => n.id === id) + 1) : "")
  );
}
const errors = {
  kind: "Renkler farklı. Aynı renkteki fabrika ve şehri bağla.",
  bridges: "Köprü hakkın yetmiyor. Başka bir uç seç.",
  line: "Depo kurulu bir hattın üstüne kurulur. Hattın bir karesine dokun.",
  linked: "Önce bu merkeze bağlı hatları sil.",
  duplicate: "Bu hat zaten var. Başka bir hedef seç.",
  funds: "Kredin yetmiyor. Eski bir hattı silersen iade alırsın.",
  ports: "Bir binaya en çok 2 hat girer, 2 hat çıkar. Önce birini sil.",
  blocked: "Yol bir engelden, binadan veya hattan geçiyor. Çevresinden dolaş.",
  direction: "Hatlar fabrikadan merkeze veya şehre, merkezden şehre gider.",
  turns: "En çok 6 dönüş yapabilirsin. Daha düz bir yol çiz.",
  path: "Açık yol yok. Yolu kesen bir hattı silebilirsin.",
};
const errorText = (k) => errors[k] ?? "Bu işlem yapılamıyor.";
// The same refusal, with the building or the missing credits named.
export function refusal(s, command, key) {
  const [source, target] = [command.from, command.to].map((id) =>
    s.nodes.find((n) => n.id === id),
  );
  if (!source || !target) return errorText(key);
  if (!target.active)
    return (
      nodeName(s, target.id) +
      " henüz açılmadı. " +
      (s.levelId === "intro"
        ? "Açılınca bağlayabilirsin."
        : opensAt(s, target) +
          (s.level.endless ? ". haftada" : ". aşamada") +
          " bağlayabilirsin.")
    );
  if (key === "ports")
    return s.edges.filter((e) => e.from === source.id).length > 1
      ? nodeName(s, source.id) +
          " iki hat çıkarıyor, yer kalmadı. Birini sil veya başka yerden başla."
      : nodeName(s, target.id) +
          " iki hattan besleniyor, yer kalmadı. Önce birini sil.";
  const cost = (command.path?.length - 1) * rules.step;
  if (key === "funds" && cost > s.credits)
    return (
      cost +
      " kredi gerekiyor, " +
      (cost - s.credits) +
      " kredi eksik. " +
      // Advice that can be followed: this line may be the shortest already.
      (command.path.length > route(s, source.id, target.id).length
        ? "Daha kısa bir yol çiz."
        : "Daha yakın bir binadan başla.")
    );
  return errorText(needsBridge(s, command) ? "bridges" : key);
}
// True for a line that only fails because no right to cross is left.
export const needsBridge = (s, c) =>
  !!s.level.endless &&
  ["bridges", "blocked"].includes(validateCommand(s, c).reasonKey) &&
  bridgeCells(s, c.path).length > bridgesLeft(s);
// Every building that cubes can reach with these lines.
export function supplied(s, edges = s.edges) {
  const found = new Set(
    s.nodes.filter((n) => n.type === "P" && n.active).map((n) => n.id),
  );
  // From a factory to a hub, then from the hub to a city.
  for (let i = 0; i < 2; i++)
    for (const e of edges) if (found.has(e.from)) found.add(e.to);
  return found;
}
// What the lines after this one would cost: first to the open buildings that
// need more, then to those of the next stage. Each is the cheapest line of this
// plan and is built on the copy, because it takes room from the one after it.
// No cost means that this plan found no line, not that there is none: every exit
// may be taken, or an earlier line may be in the way.
export function nextLines(s, command, span = 2) {
  const run = structuredClone(s);
  run.credits = Infinity;
  if (![command].flat().every((c) => applyCommand(run, c).ok)) return [];
  const list = [],
    now = s.stage + Number(!!s.notice),
    lines = (key, id) => run.edges.filter((e) => e[key] === id),
    sum = (edges) => edges.reduce((total, e) => total + e.cap, 0);
  for (const [i, stage] of run.level.stages.slice(now, now + span).entries()) {
    // What a building needs in that stage. A hub needs what its lines take.
    const need = (n) => stage.demand[n.id] ?? load(n.id),
      // The second line to a building only carries what the first one leaves.
      load = (id) =>
        lines("from", id).reduce((total, e) => {
          const both = lines("to", e.to),
            rest =
              need(run.nodes.find((n) => n.id === e.to)) -
              sum(both.slice(0, both.indexOf(e)));
          return total + Math.max(0, Math.min(e.cap, rest));
        }, 0);
    // A hub without a line in delivers nothing, so that line comes first.
    const targets = [
      ...run.nodes.filter((n) => n.type === "H"),
      ...run.nodes.filter((n) => n.type === "C"),
    ];
    for (const target of targets) {
      const { id } = target,
        into = lines("to", id),
        missing = need(target) - sum(into);
      if (missing <= 0 || (target.type === "H" && into.length)) continue;
      target.active = true;
      const fed = supplied(run),
        free = run.nodes.filter(
          (n) =>
            (n.type === "P" || (n.type === "H" && target.type === "C")) &&
            fed.has(n.id) &&
            lines("from", n.id).length < 2 &&
            !into.some((e) => e.from === n.id),
        ),
        // A hub that is full already would need an upgrade as well.
        able = free.filter(
          (n) =>
            load(n.id) + Math.min(rules.branch, missing) <=
            (n.type === "P" ? rateOf(stage, n) : output(n)),
        ),
        cheapest = (sources) => {
          let best;
          for (const from of sources) {
            const c = {
                type: "BUILD_EDGE",
                from: from.id,
                to: id,
                path: route(run, from.id, id),
              },
              { ok, cost } = validateCommand(run, c);
            if (ok && !(best?.cost <= cost)) best = { ...c, cost };
          }
          return best;
        },
        best = cheapest(able) ?? cheapest(free),
        second = into.length > 0;
      if (best) applyCommand(run, best);
      if (!list.some((l) => l.id === id && l.second === second))
        list.push({
          id,
          cost: best?.cost ?? null,
          second,
          stage: now + i,
          // The very line behind the price, for a trace on the board.
          path: best?.path ?? null,
        });
    }
  }
  return list;
}
// The cheapest line to this building from one that has cubes to send. On the
// endless map a source that can keep up with one more line comes first.
function cheapestLine(
  s,
  to,
  skip,
  prefer = (n) => !s.level.endless || hasSpare(s, n),
) {
  const fed = supplied(s),
    kind = kindOf(
      s,
      s.nodes.find((n) => n.id === to),
    );
  let best;
  for (const n of s.nodes) {
    if (n.type === "C" || n.id === skip || n.id === to || !fed.has(n.id))
      continue;
    if (kind !== undefined && !canSend(s, n, kind)) continue;
    const line = {
        type: "BUILD_EDGE",
        from: n.id,
        to,
        path: route(s, n.id, to),
      },
      { ok, cost } = validateCommand(s, line),
      rich = prefer(n);
    if (
      ok &&
      (!best || rich > best.rich || (rich === best.rich && cost < best.cost))
    )
      best = { line, cost, rich };
  }
  return best;
}
// This building and all that send cubes to it, from the nearest to the factories.
export function upstream(s, id) {
  const found = new Set([s.nodes.find((n) => n.id === id)]);
  for (const n of found)
    for (const e of s.edges)
      if (e.to === n.id) found.add(s.nodes.find((o) => o.id === e.from));
  return [...found];
}
// What the city that grows next asks for first, once this plan stands: the plan is
// played to the next stage on a copy.
export function whenGrown(s, { command, lines }, id) {
  const run = structuredClone(s),
    steps = lines.map((l) => ({
      type: "BUILD_EDGE",
      from: l.from,
      to: l.id,
      path: l.path,
    }));
  if (command) steps.unshift(command);
  if (!steps.every((c) => applyCommand(run, c).ok)) return;
  run.speed = 1;
  for (let i = 0; i < 900 && !run.notice && !run.completed; i++) tick(run);
  while (run.notice) advance(run, 100);
  return sourcesFor(
    run,
    run.nodes.find((n) => n.id === id),
  )[0]?.steps;
}
// This building and all that its lines reach.
export function fedBy(s, id) {
  const found = new Set([s.nodes.find((n) => n.id === id)]);
  for (const n of found)
    for (const e of s.edges)
      if (e.from === n.id) found.add(s.nodes.find((o) => o.id === e.to));
  return found;
}
// More is made than asked for among the buildings joined to this one, and a hub
// still has room in its output.
function hasSpare(s, n) {
  const sum = (list, k) => list.reduce((v, n) => v + n[k], 0),
    joined = network(s, n),
    ends = s.edges
      .filter((e) => e.from === n.id)
      .map((e) => s.nodes.find((o) => o.id === e.to));
  return (
    sum(joined, "rate") > sum(joined, "demand") &&
    (n.type !== "H" || sum(ends, "demand") < output(n))
  );
}
// The line that helps this building, also when the credits do not reach yet.
export const feeder = (s, to) => cheapestLine({ ...s, credits: Infinity }, to);
// Level 3 has a fixed factory and hub. A fourth outgoing line leaves
// the next city without a connection until the player changes the network.
export function lastExit(s, line) {
  if (s.levelId !== "double-demand" || line.type !== "BUILD_EDGE") return;
  const city = s.nodes.find((n) => n.type === "C" && opensNext(s, n));
  if (!city) return;
  // A hub that gets no cubes helps only while a factory can still feed it.
  const fed = supplied(s),
    free = s.nodes.some(
      (n) =>
        (n.type === "P" ||
          (n.type === "H" && (fed.has(n.id) || line.to === n.id))) &&
        s.edges.filter((e) => e.from === n.id).length +
          Number(line.from === n.id) <
          2,
    );
  if (!free) return city;
}
// Why no line can be built to this open city now: every exit is taken, the way is
// shut, or the credits do not reach.
export function blockade(s, city) {
  const best = feeder(s, city.id);
  if (best) {
    const lack = best.cost - s.credits;
    return lack > 0 ? { key: "funds", lack } : undefined;
  }
  const fed = supplied(s),
    free = s.nodes.some(
      (n) =>
        n.type !== "C" &&
        fed.has(n.id) &&
        s.edges.filter((e) => e.from === n.id).length < 2,
    );
  return { key: free ? "path" : "ports" };
}
// The cities that this network leaves short in the next stage. One that opens then
// only counts when no line could reach it any more.
export function shortLater(s) {
  const stage = s.stage + Number(!!s.notice) + 1;
  if (!s.level.stages[stage]) return [];
  const open = structuredClone(s);
  open.credits = Infinity;
  for (const n of open.nodes) n.active ||= !!s.level.stages[stage].demand[n.id];
  return trial(s, stage, 40).cities.flatMap(({ id, delivered, need }) => {
    const linked = s.edges.some((e) => e.to === id);
    return delivered < need && (linked || !cheapestLine(open, id))
      ? [{ id, linked, lack: need - delivered }]
      : [];
  });
}
// Level 3 before the next stage: the city that opens then could be fed by the hub or
// by the factory. Each line is laid on a copy that is already there, and played until
// no store helps any more. `later` are the cities that it leaves short after that.
export function nextFeeds(s) {
  const stage = s.stage + Number(!!s.notice) + 1,
    due = s.level.stages[stage]?.demand;
  if (s.levelId !== "double-demand" || s.completed || !due) return [];
  const run = structuredClone(s),
    fed = supplied(s),
    city = run.nodes.find((n) => n.type === "C" && !n.active && due[n.id]);
  if (!city) return [];
  Object.assign(run, { credits: Infinity, notice: 0, stage });
  city.active = true;
  return s.nodes.flatMap(({ id: from, type }) => {
    if (type === "C" || !fed.has(from)) return [];
    const copy = structuredClone(run),
      line = {
        type: "BUILD_EDGE",
        from,
        to: city.id,
        path: route(run, from, city.id),
      },
      { ok, cost } = applyCommand(copy, line);
    return ok
      ? {
          ...line,
          cost,
          stage,
          cities: trial(copy, stage, 40).cities,
          later: shortLater(copy),
        }
      : [];
  });
}
// Level 4: every building that could feed this city, instead of its only line or as
// its first one. Each network starts from empty stores, so none lives on old cubes.
export function changeFeed(s, city, stage) {
  const [cut, more] = s.edges.filter((e) => e.to === city.id),
    fed = supplied(s);
  if (s.levelId !== "tight-network" || s.completed || !city.active || more)
    return [];
  const sale = cut ? [{ type: "DELETE_EDGE", id: cut.id }] : [],
    bare = structuredClone({ ...s, credits: Infinity });
  for (const c of sale) applyCommand(bare, c);
  return s.nodes.flatMap(({ id: from, type }) => {
    if (type === "C" || !fed.has(from)) return [];
    const stays = cut?.from === from,
      line = {
        type: "BUILD_EDGE",
        from,
        to: city.id,
        path: stays ? cut.path : route(bare, from, city.id),
      },
      net = fair(s, stays ? [] : [...sale, line], stage);
    return net ? [{ ...net, from, line, cut, stays }] : [];
  });
}
// Level 7: the line that came with the map stays, or it is cut for its exit. Either
// way the waiting city gets its cheapest line, and nothing is sold for credits that
// the rules do not give back.
export function cutPlans(s, edge) {
  const waits = s.nodes.find(
    (n) =>
      n.type === "C" &&
      n.active &&
      n.id !== edge.to &&
      !s.edges.some((e) => e.to === n.id),
  );
  if (s.levelId !== "rewire" || s.completed || edge.cost || !waits) return;
  const plans = [[], [{ type: "DELETE_EDGE", id: edge.id }]].map((first) => {
    const run = structuredClone({ ...s, credits: Infinity });
    for (const c of first) applyCommand(run, c);
    const next = feeder(run, waits.id),
      steps = [...first, ...(next ? [next.line] : [])],
      net = fair(s, steps);
    return {
      steps: net.steps,
      line: next && { ...next.line, cost: next.cost },
      cost: net.cost,
      gets: net.cities.find((c) => c.id === edge.to),
      later: nextLines(s, steps, 3).find(
        (l) => !s.nodes.find((n) => n.id === l.id).active,
      ),
    };
  });
  return plans.every((p) => p.line) ? { waits, plans } : undefined;
}
// What brings this short city more: a bigger hub on its way, a line from a free
// exit, or its line from another source. Every way is really built on a copy and
// played for ten turns from the game as it stands, so all of them start alike.
// The best of each kind, two at most, and none that brings the city nothing.
export function moves(s, city) {
  const stage = s.stage + Number(!!s.notice),
    now = trial(s, stage),
    into = s.edges.filter((e) => e.to === city.id),
    // What the city still gets once the stores are empty.
    lasting = (run) =>
      trial(run, stage, 40).cities.find((c) => c.id === city.id),
    { delivered: usual, need } = lasting(s),
    found = [],
    go = (kind, node, steps, cut) => {
      const run = structuredClone(s),
        paid = [];
      for (const c of steps) {
        const { ok, cost } = applyCommand(run, c);
        if (!ok) return;
        paid.push({ ...c, cost });
      }
      const changes = trial(run, stage)
          .cities.map((c, i) => ({
            id: c.id,
            change: c.delivered - now.cities[i].delivered,
          }))
          .filter((c) => c.change),
        gain = changes.find((c) => c.id === city.id)?.change ?? 0;
      if (gain <= 0) return;
      // Old cubes in another building are no reason to pay.
      if (usual < need && lasting(run).delivered <= usual) return;
      found.push({
        kind,
        node,
        steps: paid,
        cut,
        line: paid.find((c) => c.type === "BUILD_EDGE"),
        gain,
        // Another city can pay for it.
        lost: changes.reduce((sum, c) => sum + Math.min(0, c.change), 0),
        changes,
        credits: run.credits,
        later: shortLater(run),
      });
    },
    draw = (kind, state, cut) => {
      const fed = supplied(state);
      for (const { id: from, type } of state.nodes)
        if (type !== "C" && fed.has(from) && !into.some((e) => e.from === from))
          go(
            kind,
            from,
            [
              ...(cut ? [{ type: "DELETE_EDGE", id: cut.id }] : []),
              {
                type: "BUILD_EDGE",
                from,
                to: city.id,
                path: route(state, from, city.id),
              },
            ],
            cut,
          );
    };
  // With too little made, a bigger hub would only empty the stores for a while.
  const made = shortageOf(s, city)?.cause.type !== "P";
  for (const n of upstream(s, city.id))
    if (made && n.type === "H" && !n.upgraded)
      go("raise", n.id, [{ type: "UPGRADE_HUB", id: n.id }]);
  draw("line", s);
  for (const cut of into) {
    const run = structuredClone(s);
    if (applyCommand(run, { type: "DELETE_EDGE", id: cut.id }).ok)
      draw("swap", run, cut);
  }
  const worth = (a, b) =>
    b.gain + b.lost - a.gain - a.lost ||
    a.later.length - b.later.length ||
    b.credits - a.credits;
  return ["raise", "line", "swap"]
    .flatMap(
      (kind) => found.filter((m) => m.kind === kind).sort(worth)[0] ?? [],
    )
    .sort(worth)
    .slice(0, 2);
}
// Ways to bring an open city into a full network of level 3: at most one line
// sold, one hub upgraded and one line built, in this order and with the credits
// at hand. Every way is tried on a copy and only counts when all open cities
// then get what the stage asks for. The one that leaves most credits comes first.
export function rescue(s, city) {
  if (
    s.levelId !== "double-demand" ||
    s.completed ||
    !city.active ||
    s.edges.some((e) => e.to === city.id)
  )
    return [];
  const found = [],
    hubs = s.nodes.filter((n) => n.type === "H" && !n.upgraded);
  for (const cut of [null, ...s.edges])
    for (const hub of [null, ...hubs])
      for (const { id: from } of s.nodes.filter((n) => n.type !== "C")) {
        const run = structuredClone(s),
          steps = [],
          go = (c) => {
            const { ok, cost } = applyCommand(run, c);
            if (ok) steps.push({ ...c, cost });
            return ok;
          };
        if (cut && !go({ type: "DELETE_EDGE", id: cut.id })) continue;
        if (hub && !go({ type: "UPGRADE_HUB", id: hub.id })) continue;
        const path = route(run, from, city.id);
        if (!go({ type: "BUILD_EDGE", from, to: city.id, path })) continue;
        const fed = supplied(run);
        if (run.nodes.some((n) => n.demand > 0 && !fed.has(n.id))) continue;
        // Cubes in the cities would hide a flow that is too thin, and it takes
        // some turns until the new lines show what they really bring.
        const { credits, spent } = run;
        for (const n of run.nodes) if (n.type === "C") n.stock = 0;
        // Reaching the target must not end this copy.
        run.stageDelivered = -Infinity;
        run.speed = 1;
        for (let i = 0; i < 20; i++) tick(run);
        const { percent } = trial(run, s.stage);
        if (percent < s.level.stages[s.stage].min) continue;
        found.push({ cut, steps, line: steps.at(-1), credits, spent });
      }
  // Nothing is sold without need, and each sale is told once.
  const kept = found.some((p) => !p.cut) ? found.filter((p) => !p.cut) : found;
  return kept
    .sort((a, b) => b.credits - a.credits)
    .filter((p, i, all) => all.findIndex((o) => o.cut === p.cut) === i)
    .slice(0, 2);
}
// Level 6 opens two cities at once. Both of them, while neither has a line.
export function openPair(s) {
  if (s.levelId !== "balanced") return [];
  const open = s.nodes.filter(
    (n) => n.type === "C" && n.active && !s.edges.some((e) => e.to === n.id),
  );
  return open.length === 2 ? open : [];
}
// Lines are planned in the order of the buildings. Only the copy is sorted.
const before = (s, id) => ({
  ...s,
  nodes: [...s.nodes].sort((a, b) => (b.id === id) - (a.id === id)),
});
// The lines to both, the chosen city first. The second one is measured on a copy
// in which the first one stands, so no exit and no cell is counted twice.
export function pairPlan(s, first, source) {
  const ids = openPair(s).map((n) => n.id),
    plan = (id) =>
      nextLines(before(s, id), [], 1)
        .filter((l) => ids.includes(l.id) && !l.second)
        .map((l) => ({
          ...l,
          from: s.nodes.find((n) => String([n.x, n.y]) === String(l.path?.[0]))
            ?.id,
        })),
    price = (lines) => lines.reduce((sum, l) => sum + (l.cost ?? Infinity), 0);
  // The player has picked where the first line comes from. The other city takes the
  // cheapest line that this one leaves.
  if (source) {
    const line = {
        type: "BUILD_EDGE",
        from: source,
        to: first,
        path: route(s, source, first),
      },
      { ok, cost } = validateCommand({ ...s, credits: Infinity }, line),
      rest =
        ok &&
        nextLines(s, line, 1).find(
          (l) => ids.includes(l.id) && l.id !== first && !l.second,
        );
    if (rest?.cost) {
      const lines = [
          { id: first, cost, path: line.path, from: source },
          {
            ...rest,
            from: s.nodes.find(
              (n) => String([n.x, n.y]) === String(rest.path[0]),
            ).id,
          },
        ],
        total = cost + rest.cost;
      return { lines, total, left: s.credits - total, picked: true };
    }
    return;
  }
  const other = plan(ids.find((id) => id !== first)).reverse();
  // A near source for one city can leave only a dear one for the other. The
  // cheaper pair counts, and its lines can be built in either order.
  let lines = plan(first);
  if (price(other) < price(lines)) lines = other;
  const bare = lines.find((l) => l.cost === null);
  if (lines.length < 2 || !bare) {
    const total = lines.reduce((sum, l) => sum + l.cost, 0);
    return { lines, total, left: s.credits - total };
  }
  const run = structuredClone({ ...s, credits: Infinity });
  if (bare !== lines[0])
    applyCommand(run, {
      type: "BUILD_EDGE",
      from: lines[0].from,
      to: lines[0].id,
      path: lines[0].path,
    });
  return { lines, bare, why: blockade(run, bare)?.key };
}
// Can a hub take the smaller city and leave its factory a route to the growing one?
export function pairViaHub(s, plan) {
  if (plan.bare || plan.lines.length !== 2 || plan.left < 0) return;
  const grows = plan.lines.find(
    (l) =>
      growsTo(
        s,
        s.nodes.find((n) => n.id === l.id),
      ) > rules.branch,
  );
  if (!grows) return;
  const other = plan.lines.find((l) => l !== grows);
  for (const { from, to } of s.edges) {
    if (
      from !== other.from ||
      !s.nodes.some((n) => n.id === to && n.type === "H")
    )
      continue;
    const run = structuredClone(s),
      command = { type: "UPGRADE_HUB", id: to },
      { ok, cost } = applyCommand(run, command);
    if (!ok) continue;
    // Reserve the hub's last exit before planning the growing city's line.
    const alt = pairPlan(run, other.id);
    if (
      alt.left < 0 ||
      alt.bare ||
      !alt.lines.some((l) => l.id === other.id && l.from === to) ||
      !alt.lines.some((l) => l.id === grows.id && l.from === grows.from)
    )
      continue;
    if (
      !alt.lines.every(
        (l) =>
          applyCommand(run, {
            type: "BUILD_EDGE",
            from: l.from,
            to: l.id,
            path: l.path,
          }).ok,
      )
    )
      continue;
    const path = route(run, from, grows.id);
    if (
      !validateCommand(
        { ...run, credits: Infinity },
        { type: "BUILD_EDGE", from, to: grows.id, path },
      ).ok
    )
      continue;
    return {
      ...alt,
      total: alt.total + cost,
      command,
      cost,
      from,
      city: other.id,
    };
  }
}
// What the network of level 6 keeps up once no store helps any more: sixty turns
// on a copy, then the usual ten. Cubes in store hide a thin line for a while, and
// a city that fills its store takes more than it uses.
function steady(s, commands = []) {
  const run = structuredClone(s),
    steps = [];
  for (const c of commands) {
    const { ok, cost } = applyCommand(run, c);
    if (!ok) return;
    steps.push({ ...c, cost });
  }
  const { credits, spent } = run;
  run.speed = 1;
  // The stores of today may still carry the level over its end.
  const play = structuredClone(run);
  for (let i = 0; i < 90; i++) tick(play);
  run.stageDelivered = -Infinity;
  for (let i = 0; i < 60; i++) tick(run);
  return {
    ...trial(run, s.stage),
    run,
    steps,
    credits,
    spent,
    ends: play.completed,
  };
}
// Why this linked city of level 6 cannot get what it asks for in the long run:
// its line, a full hub or too little production. Nothing while it can.
export function strain(s, city) {
  if (
    s.levelId !== "balanced" ||
    s.completed ||
    s.notice ||
    !city.demand ||
    !s.edges.some((e) => e.to === city.id)
  )
    return;
  const { run, cities } = steady(s),
    { delivered, need } = cities.find((c) => c.id === city.id);
  if (delivered >= need) return;
  return shortageOf(
    run,
    run.nodes.find((n) => n.id === city.id),
  );
}
// The grown city of level 6 whose only line is too narrow for it.
export const narrowCity = (s) =>
  s.levelId === "balanced"
    ? s.nodes.find((n) => {
        const lines = s.edges.filter((e) => e.to === n.id);
        return lines.length === 1 && n.demand > lines[0].cap;
      })
    : undefined;
// The one with two lines, whose source could still be another one.
export const doubleCity = (s) =>
  s.levelId === "balanced"
    ? s.nodes.find(
        (n) =>
          n.demand > rules.branch &&
          s.edges.filter((e) => e.to === n.id).length === 2,
      )
    : undefined;
// The ways to give the grown city of level 6 its second line, one for each source
// with a free exit. A hub is upgraded first only where the line alone is not
// enough. With two lines already, one of them has to go. Every way is measured on
// a copy with the credits at hand. `ends` means that this network finishes the
// level, `percent` is what it keeps up without the cubes in store.
export function sourcesFor(s, city) {
  if (city !== narrowCity(s) && city !== doubleCity(s)) return [];
  if (s.completed || s.notice) return [];
  const lines = s.edges.filter((e) => e.to === city.id),
    before = steady(s),
    found = [];
  for (const cut of lines.length > 1 ? lines : [null])
    for (const { id: from, type, upgraded } of s.nodes) {
      if (type === "C" || lines.some((e) => e.from === from)) continue;
      let way;
      for (const up of type === "H" && !upgraded ? [false, true] : [false]) {
        const first = [
            ...(cut ? [{ type: "DELETE_EDGE", id: cut.id }] : []),
            ...(up ? [{ type: "UPGRADE_HUB", id: from }] : []),
          ],
          run = structuredClone(s);
        if (!first.every((c) => applyCommand(run, c).ok)) continue;
        if (!supplied(run).has(from)) continue;
        const path = route(run, from, city.id),
          tried = steady(s, [
            ...first,
            { type: "BUILD_EDGE", from, to: city.id, path },
          ]);
        if (!tried) continue;
        const { cities, percent, steps, credits, spent, ends } = tried;
        if (way && percent <= way.percent) continue;
        way = {
          id: [cut?.id ?? "", from].join(),
          from,
          cut,
          steps,
          line: steps.at(-1),
          credits,
          spent,
          was: before.percent,
          percent,
          ends,
          // Cubes in ten turns, for every city that gets more or less.
          changes: cities
            .map((c, i) => ({
              ...c,
              change: c.delivered - before.cities[i].delivered,
            }))
            .filter((c) => c.change),
        };
      }
      if (way) found.push(way);
    }
  // Selling is only worth a look where it leads to the end.
  return found
    .filter((w) => !w.cut || w.ends)
    .sort(
      (a, b) =>
        b.ends - a.ends || b.percent - a.percent || b.credits - a.credits,
    );
}
// One or two more lines into this city, each from a source the player picked and,
// where one was picked, led through a cell or around it. They are laid on a copy in
// this order, so no exit, cell or bridge counts twice. Highlighting sources
// needs only the routes, not a delivery simulation for each possible source.
export function feedRoutes(s, city, picks) {
  const run = structuredClone(s),
    steps = [];
  run.credits = Infinity;
  for (const { from, cell, free } of picks) {
    const path = cell
        ? (free ? around : through)(run, from, city.id, cell)
        : route(run, from, city.id),
      line = { type: "BUILD_EDGE", from, to: city.id, path: path ?? [] },
      { ok, cost, reasonKey } = validateCommand(run, line);
    if (!ok || !supplied(run).has(from))
      return { from, why: noFeed(run, line, ok ? "dry" : reasonKey) };
    steps.push({ ...line, cost, bridges: bridgeCells(run, line.path) });
    applyCommand(run, line);
  }
  return { run, steps };
}
export function feedPlan(s, city, picks) {
  const routes = feedRoutes(s, city, picks);
  if (!routes.steps) return routes;
  const { steps, run } = routes,
    total = steps.reduce((sum, l) => sum + l.cost, 0);
  return {
    steps,
    total,
    left: s.credits - total,
    run,
    // What stays when only the first of two is ever built.
    alone: steps.length > 1 && trialPay(s, steps.slice(0, 1)).then,
    ...trialPay(s, steps),
  };
}
// One short reason why this building sends nothing more to that city.
function noFeed(s, { from, to, path }, key) {
  const n = s.nodes.find((o) => o.id === from),
    name = nodeName(s, from);
  return !n.active
    ? name + " henüz açılmadı."
    : key === "kind"
      ? name + " başka renkte paket gönderiyor."
      : key === "duplicate"
        ? name + " bu şehri zaten besliyor."
        : key === "dry"
          ? name + " henüz paket almıyor."
          : key === "ports"
            ? s.edges.filter((e) => e.from === from).length > 1
              ? name + " çıkışlarının ikisi de dolu."
              : nodeName(s, to) + " iki hattan besleniyor, yer yok."
            : key === "path"
              ? name + " ile " + nodeName(s, to) + " arasında açık yol yok."
              : refusal(s, { from, to, path }, key);
}
// The lines behind a city, from its gate to the factory. Of two lines the fuller one
// comes first, because that is where a shortage starts.
export function chain(s, id) {
  const list = [],
    used = (e) => e.flow / e.cap;
  for (let at = id; ; at = list.at(-1).from) {
    const [e] = s.edges
      .filter((e) => e.to === at && !list.includes(e))
      .sort((a, b) => used(b) - used(a));
    if (!e) return list;
    list.push(e);
  }
}
// The source to begin with: the one the usual advice would take.
export function feedFrom(s, city, picks = []) {
  const run = picks.length ? feedRoutes(s, city, picks).run : s;
  return run && feeder(run, city.id)?.line.from;
}
// Lines straight from a factory to the short cities of this hub, one for each city
// and only those that could be built now. The very path that is offered later.
export function directLines(s, hub) {
  const kind = kindOf(s, hub),
    lacks = (n) =>
      n.unmet > 0 ||
      (countable(s) && arrived(s, n) < s.history.length * n.demand);
  return s.edges
    .filter((e) => e.from === hub.id)
    .map((e) => s.nodes.find((n) => n.id === e.to))
    .filter((n) => n.type === "C" && lacks(n))
    .flatMap(({ id }) => {
      const [best] = s.nodes
        .filter((p) => p.type === "P" && canSend(s, p, kind))
        .map((p) => {
          const path = route(s, p.id, id),
            line = { type: "BUILD_EDGE", from: p.id, to: id, path };
          return { id, line, ...validateCommand(s, line) };
        })
        .filter((l) => l.ok)
        .sort((a, b) => a.cost - b.cost);
      return best ? [best] : [];
    });
}
// Another way to supply the end of this line once it is gone. Everything happens
// on a copy.
export function reroute(s, edge) {
  const sale = { type: "DELETE_EDGE", id: edge.id },
    run = structuredClone(s);
  if (!applyCommand(run, sale).ok) return;
  // Cubes of another factory make a real difference, so such a source comes first.
  const makers = (id) =>
      upstream(s, id)
        .filter((n) => n.type === "P")
        .map((n) => n.id),
    old = makers(edge.from),
    best = cheapestLine(run, edge.to, edge.from, (n) =>
      makers(n.id).some((id) => !old.includes(id)),
    );
  return best && { ...best, sale, refund: run.credits - s.credits };
}
// Level 7 while an open city still waits for a line: the given line stays, or its
// source changes first. Both start from the same game and are really built on a
// copy. A plan is what is left to pay, so lines that stand cost nothing here.
// `picks` holds the cell the player picked for the waiting city's line in each plan,
// to lead through or to leave free. A cell without a way gives no plans.
export function twoPlans(s, edge, picks = []) {
  if (
    s.levelId !== "rewire" ||
    s.completed ||
    s.nodes.find((n) => n.id === edge.to).type !== "C"
  )
    return;
  const city = s.nodes.find(
      (n) => n.type === "C" && n.active && !s.edges.some((e) => e.to === n.id),
    ),
    // Credits are compared at the end, so a plan that is too dear says so.
    rich = { ...s, credits: 1e6 },
    other = city && reroute(rich, edge);
  if (!other) return;
  const { from, path } = other.line,
    plan = (steps, pick) => {
      const run = structuredClone(rich),
        first = steps.map((c) => applyCommand(run, c)),
        next = first.every((r) => r.ok) && feeder(run, city.id);
      if (!next) return;
      if (pick) {
        const { from, to } = next.line;
        next.line.path = (pick.free ? around : through)(
          run,
          from,
          to,
          pick.cell,
        );
        next.cost = rules.step * ((next.line.path?.length ?? 0) - 1);
      }
      if (!next.line.path?.length || !applyCommand(run, next.line).ok) return;
      const all = [...steps, next.line],
        total = first.reduce((sum, r) => sum + r.cost, next.cost);
      return {
        steps: all.map((c, i) => ({ ...c, cost: first[i]?.cost ?? next.cost })),
        total,
        left: s.credits - total,
        cities: steady(rich, all).cities,
      };
    },
    plans = [
      plan([], picks[0]),
      plan(
        [{ type: "REROUTE_EDGE", id: edge.id, from, to: edge.to, path }],
        picks[1],
      ),
    ];
  // Both have to feed the waiting city, not only reach it.
  if (
    !plans.every((p) => p?.cities.find((c) => c.id === city.id)?.delivered > 0)
  )
    return;
  // One difference at most: what a city gets in the long run, else the price of
  // the next line. Equal plans say nothing.
  const [a, b] = plans.map((p) => p.cities),
    gap = (c, i) => Math.abs(c.delivered - b[i].delivered),
    most = a.reduce((m, c, i) => (gap(c, i) > gap(a[m], m) ? i : m), 0);
  return {
    city: city.id,
    refund: other.refund,
    plans,
    gets: gap(a[most], most) ? [a[most], b[most]] : null,
    later: compareLines(
      rich,
      plans.map((p) => p.steps),
    ),
  };
}
// Level 1 once the second city opens: the factory or the hub could feed it. Each
// way carries the price of its line today and the upgrade it needs to keep every
// city supplied, or the one reason why it cannot be built. A hub that is upgraded
// already needs nothing more.
export function twoWays(s, city) {
  if (
    s.levelId !== "intro" ||
    s.completed ||
    !city?.active ||
    s.edges.some((e) => e.to === city.id)
  )
    return [];
  // Credits are compared at the end, so a way that is too dear says so.
  const rich = { ...s, credits: 1e6 };
  return ["H", "P"].map((type) => {
    const from = s.nodes.find((n) => n.type === type),
      line = {
        type: "BUILD_EDGE",
        from: from.id,
        to: city.id,
        path: route(s, from.id, city.id),
      },
      { ok, reasonKey, cost } = validateCommand(rich, line);
    if (!supplied(s).has(from.id)) return { from, why: "dry" };
    if (!ok) return { from, why: reasonKey };
    const upgrade =
      type === "H" &&
      !from.upgraded &&
      steady(rich, [line]).cities.some((c) => c.delivered < c.need)
        ? rules.upgrade
        : 0;
    return { from, line, cost, upgrade, total: cost + upgrade };
  });
}
// Level 2 in its last stage: an earlier line may stand on the short way to the
// city that waits now. Keeping it and drawing it again are both counted up to the
// line of that city, the refund included. Offered only when drawing again really
// costs less. Otherwise at most one reason: the line that is in the way.
export function redraw(s, city) {
  if (
    s.levelId !== "short-path" ||
    s.completed ||
    !city.active ||
    s.edges.some((e) => e.to === city.id)
  )
    return;
  const rich = { ...s, credits: 1e6 },
    // The cheapest line to that city, with the upgrade a full hub would need.
    reachIt = (state, commands = []) => {
      const line = nextLines(state, commands, 1).find(
        (l) => l.id === city.id && l.cost,
      );
      if (!line) return;
      const { path, cost } = line,
        from = s.nodes.find((n) => String([n.x, n.y]) === String(path[0])),
        full = from.type === "H" && !from.upgraded && !room(s, from, city);
      return [
        ...(full
          ? [{ type: "UPGRADE_HUB", id: from.id, cost: rules.upgrade }]
          : []),
        { type: "BUILD_EDGE", from: from.id, to: city.id, path, cost },
      ];
    },
    plan = (steps) => {
      const total = steps.reduce((sum, c) => sum + c.cost, 0);
      return { steps, total, left: s.credits - total };
    },
    now = reachIt(rich),
    keep = now && plan(now),
    // The cheapest other way of one line, with that city's line behind it.
    best = (state) => {
      let found;
      for (const { id, from, to, path: old, cost: paid } of state.edges) {
        if (!paid) continue;
        const rest = {
            ...state,
            edges: state.edges.filter((e) => e.id !== id),
          },
          first = route(rest, from, to);
        for (const path of [first, alternative(rest, from, to, first)]) {
          if (!path || String(path) === String(old)) continue;
          const c = { type: "REROUTE_EDGE", id, path },
            { ok, cost } = validateCommand(state, c),
            lines = ok && reachIt(state, c),
            all = lines && plan([{ ...c, from, to, cost }, ...lines]);
          if (all && all.total < ((found ?? keep)?.total ?? Infinity))
            found = { ...all, edge: s.edges.find((e) => e.id === id) };
        }
      }
      return found;
    },
    change = best(rich);
  if (change && keep)
    return {
      edge: change.edge,
      city: city.id,
      refund: Math.floor(change.edge.cost * rules.refund),
      plans: [keep, change],
      later: [],
    };
  if (change) return { why: "path", edge: change.edge };
  // Only another line of the player can be in the way of a cheaper one. It keeps
  // its load here, only its cells are free.
  for (const wall of s.edges) {
    const ends = [wall.path[0], wall.path.at(-1)],
      other = best({
        ...rich,
        edges: s.edges.map((e) => (e === wall ? { ...e, path: ends } : e)),
      }),
      taken = wall.path.slice(1, -1).map(String),
      // The new way of the line has to meet it, not the way to the city.
      [moved, ...rest] = (other?.steps ?? []).map((c) =>
        c.path?.some((p) => taken.includes(String(p))),
      );
    if (moved && !rest.some(Boolean) && other.edge !== wall)
      return { why: "cross", edge: other.edge, wall };
  }
  return keep ? undefined : { why: "none" };
}
// Another way between the same two buildings, for a line that stands already.
// Counts today's price apart from what a later line would cost then. Levels 2 and
// 5 have the choice worth making: which passage stays free for the last line. With
// a cell it is the way through that cell instead.
export const canRedraw = (s, edge) =>
  ["short-path", "far-point"].includes(s.levelId) &&
  edge.cost > 0 &&
  !s.completed;
export function detour(s, edge, cell) {
  if (!canRedraw(s, edge)) return;
  const { id, from, to } = edge,
    run = structuredClone(s);
  run.credits = Infinity;
  if (!applyCommand(run, { type: "DELETE_EDGE", id }).ok) return;
  const first = route(run, from, to),
    path = (
      cell
        ? [through(run, from, to, cell)]
        : [first, alternative(run, from, to, first)]
    ).find(
      (p) =>
        p &&
        String(p) !== String(edge.path) &&
        validateCommand(run, { type: "BUILD_EDGE", from, to, path: p }).ok,
    );
  if (!path) return;
  const command = { type: "REROUTE_EDGE", id, path },
    cost = (path.length - 1) * rules.step,
    refund = Math.floor(edge.cost * rules.refund),
    old = edge.path.map(String),
    now = nextLines(s, [], 3),
    net = cost - refund,
    twin = (l) => now.find((o) => o.id === l.id && o.second === l.second),
    later = nextLines(s, command, 3)
      .map((l) => ({ ...l, was: twin(l)?.cost }))
      .find((l) => l.was && l.was !== l.cost);
  return {
    command,
    cell,
    from,
    to,
    path,
    cost,
    refund,
    net,
    own: path.filter((p) => !old.includes(String(p))),
    free: edge.path.filter((p) => !path.map(String).includes(String(p))),
    // What both steps cost together, against leaving this line where it is.
    later: later && { ...later, total: net + later.cost - later.was },
    gate: later?.cost ? gate(s, [[], command], [twin(later), later]) : [],
    shut: later?.cost > later?.was,
  };
}
// The cells that decide between two ways. The dearer way stands on a cell of the
// cheap later line, and without that cell the later line loses its advantage.
// Counted once for an offer, never while drawing.
export function gate(s, commands, lines) {
  const [a, b] = lines;
  if (
    !["short-path", "far-point"].includes(s.levelId) ||
    !a?.cost ||
    !b?.cost ||
    a.cost === b.cost
  )
    return [];
  const cheap = Number(b.cost < a.cost),
    line = lines[cheap],
    limit = lines[1 - cheap].cost,
    run = structuredClone(s);
  run.credits = Infinity;
  for (const c of [commands[1 - cheap]].flat()) applyCommand(run, c);
  const taken = run.edges.flatMap((e) => e.path.slice(1, -1)).map(String),
    span = line.stage - s.stage - Number(!!s.notice) + 1;
  return line.path.slice(1, -1).filter((p) => {
    if (!taken.includes(String(p))) return false;
    const { level } = s,
      without = { ...level, obstacles: [...level.obstacles, p] },
      found = nextLines({ ...s, level: without }, commands[cheap], span).find(
        (l) => l.id === line.id && l.second === line.second,
      );
    return !found?.cost || found.cost >= limit;
  });
}
// Open cities whose first line gets another price after these commands.
export function pricesAfter(s, commands) {
  const now = nextLines(s, [], 1);
  return nextLines(s, commands, 1)
    .map((l) => ({
      ...l,
      was: now.find((o) => o.id === l.id && !o.second)?.cost,
    }))
    .filter((l) => !l.second && l.cost && l.was && l.was !== l.cost);
}
// The line to one city from a hub that is only being considered. A city that
// opens later can be measured too, because hubs are placed before it does.
// With a factory both lines are counted, the way in first. It is really built on
// the copy, so the way out never counts the same cells again.
// With two ways into the hub at one price, `side` takes the second one.
// Two drafted hubs share the map: the copy below has the first of them in it, with
// the lines it was measured with, so the second one is measured on what is left.
// What this many new hubs cost: the free ones first, every other one its price.
export const hubBill = (s, count) =>
  Math.max(0, count - hubsLeft(s)) * rules.hubPrice;
export function withHub(s, [x, y], line) {
  const run = structuredClone(s),
    { credits } = run;
  run.credits = Infinity;
  const { ok, cost } = applyCommand(run, { type: "PLACE_HUB", x, y });
  if (!ok) return run;
  const { id } = run.nodes.at(-1),
    lay = (from, to, path) => {
      run.nodes.find((n) => n.id === to).active = true;
      applyCommand(run, { type: "BUILD_EDGE", from, to, path });
    };
  if (line?.entry) {
    lay(line.factory, id, line.entry.path);
    lay(id, line.city, line.exit.path);
  }
  // What the first one takes is gone for the second. Lines are counted apart.
  run.credits = credits - cost;
  return run;
}
// The nearest factory and the nearest open city of a drafted hub, for a start. The
// ends of the other draft are left to it. The player can pick any others.
export function nearEnds(s, cell, taken = {}, only) {
  const lines = (key, n) => s.edges.filter((e) => e[key] === n.id).length,
    open = (type, key, most, used) =>
      s.nodes.filter(
        (n) =>
          n.type === type && n.active && n.id !== used && lines(key, n) < most,
      ),
    found = [];
  for (const { id: factory } of open("P", "from", 2, taken.factory))
    for (const { id: city } of open("C", "to", 1, taken.city)) {
      if (only && only !== city) continue;
      const [a, b] = [factory, city].map((id) =>
        kindOf(
          s,
          s.nodes.find((n) => n.id === id),
        ),
      );
      if (a !== b) continue;
      const line = hubLine(s, cell, city, factory);
      if (line) found.push({ city, factory, cost: line.cost });
    }
  const [best] = found.sort((a, b) => a.cost - b.cost);
  return best && { city: best.city, factory: best.factory };
}
export function hubLine(s, [x, y], city, factory, side = 0) {
  const run = structuredClone(s);
  run.credits = Infinity;
  if (!applyCommand(run, { type: "PLACE_HUB", x, y }).ok) return;
  const { id } = run.nodes.at(-1);
  run.nodes.find((n) => n.id === city).active = true;
  const lay = (from, to, way) => {
    const path = way ?? route(run, from, to),
      { ok, cost } = applyCommand(run, { type: "BUILD_EDGE", from, to, path });
    return ok ? { cost, path } : undefined;
  };
  const ways = factory ? [route(run, factory, id)] : [];
  if (ways[0]?.length)
    ways.push(alternative(run, factory, id, ways[0]) ?? ways[0]);
  const entry = factory && lay(factory, id, ways[side]);
  if (factory && !entry) return;
  const exit = lay(id, city);
  if (!exit) return;
  // What the exit that is still free would cost to every city that opens later.
  // Each is measured alone, because only one of them can have it.
  const ahead = s.nodes
    .filter(
      (n) =>
        n.type === "C" &&
        n.id !== city &&
        !n.active &&
        (!s.level.endless || opensNext(s, n)),
    )
    .map((n) => {
      const copy = {
          ...run,
          nodes: run.nodes.map((o) =>
            o.id === n.id ? { ...o, active: true } : o,
          ),
        },
        path = route(copy, id, n.id);
      const { ok, cost } = validateCommand(copy, {
        type: "BUILD_EDGE",
        from: id,
        to: n.id,
        path,
      });
      return {
        id: n.id,
        stage: opensAt(s, n) - 1,
        cost: ok ? cost : null,
        path: ok ? path : null,
      };
    });
  return entry
    ? {
        ...exit,
        cost: entry.cost + exit.cost,
        city,
        factory,
        entry,
        exit,
        ahead,
        // The cells only the other way in would take.
        other: ways[1 - side].filter(
          (p) =>
            ![...entry.path, ...exit.path].some((q) => String(q) === String(p)),
        ),
      }
    : { ...exit, ahead };
}
// The same two buildings with one line, or over the drafted hub. Both are played on
// copies from the same empty start, so neither has old stock to live on.
export function directOrHub(s, [x, y], { city, factory, entry, exit, ahead }) {
  let i = 1;
  while (s.nodes.some((n) => n.id === "b" + i)) i++;
  const hub = "b" + i,
    line = (from, to, path) => ({ type: "BUILD_EDGE", from, to, path }),
    ways = [
      [line(factory, city, route(s, factory, city))],
      [
        { type: "PLACE_HUB", x, y },
        line(factory, hub, entry.path),
        line(hub, city, exit.path),
      ],
    ],
    now = fair(s),
    given = (run, id) => run.cities.find((c) => c.id === id)?.delivered ?? 0,
    free = (run, id) => 2 - run.edges.filter((e) => e.from === id).length,
    near = [...ahead].sort((a, b) => (a.cost ?? 999) - (b.cost ?? 999))[0],
    reason = validateCommand({ ...s, credits: Infinity }, ways[0][0]).reasonKey;
  return {
    reason,
    next: near?.id,
    // Where no plain line fits, the hub stands next to the network of today.
    ways: ways.map((commands, k) => {
      const { run, steps, cost, cities, makers } =
          (k || !reason) && commands ? fair(s, commands) : now,
        played = { cities },
        // What the next city would pay on this board, from any exit left here.
        later =
          near &&
          [factory, ...(k ? [hub] : [])]
            .filter((id) => free(run, id) > 0)
            .map((from) => {
              const copy = {
                ...run,
                nodes: run.nodes.map((n) =>
                  n.id === near.id ? { ...n, active: true } : n,
                ),
              };
              return validateCommand(
                copy,
                line(from, near.id, route(copy, from, near.id)),
              );
            })
            .filter((r) => r.ok)
            .map((r) => r.cost)
            .sort((a, b) => a - b)[0];
      return {
        cost,
        parts: steps.map((c) => c.cost),
        got: given(played, city),
        need: cities.find((c) => c.id === city)?.need ?? 0,
        ...makers.find((m) => m.id === factory),
        stock: run.nodes
          .filter((n) => n.type !== "C")
          .reduce((sum, n) => sum + n.stock, 0),
        exits: free(run, factory) + (k ? free(run, hub) : 0),
        later,
        less: cities
          .map(({ id, delivered }) => [id, given(now, id) - delivered])
          .filter(([id, n]) => id !== city && n > 0),
      };
    }),
  };
}
// Of the cities that open later, the nearest one of the next and of the last
// stage. With another place to compare, that one counts as well. A city the player
// has picked stays, also where no line can reach it.
export function reach({ ahead }, other, goal) {
  const all = ahead.map((l) => ({
      ...l,
      was: other ? other.ahead.find((o) => o.id === l.id)?.cost : undefined,
    })),
    near = (l) => Math.min(l.cost ?? Infinity, l.was ?? Infinity),
    stages = [...new Set(all.map((l) => l.stage))].sort((a, b) => a - b);
  return [...new Set([stages[0], stages.at(-1)])]
    .filter((stage) => stage !== undefined)
    .map((stage) => {
      const list = all.filter((l) => l.stage === stage);
      return (
        list.find((l) => l.id === goal) ??
        list.sort((a, b) => (near(a) > near(b)) - (near(a) < near(b)))[0]
      );
    });
}
// Hubs and lines of two drafts apart from each other. A pair with a line missing
// has no sum, because it cannot be built like that.
export function draftSum(s, lines, shut) {
  const known = lines.filter(Boolean),
    hubs = hubBill(s, 2),
    total = known.reduce((sum, l) => sum + l.cost, 0),
    left = s.credits - total - hubs;
  return (
    (hubs
      ? "Merkezler " + hubs + " · Hatlar "
      : "Merkezler ücretsiz · Hatlar ") +
    (known.length < 2
      ? known.length
        ? total + " kredi"
        : "ölçülmedi"
      : known.map((l) => l.cost).join(" + ") + " = " + total + " kredi") +
    "\n" +
    (known.length < 2
      ? shut
        ? "Böyle kurarsan " + shut + ". taslağa yol kalmıyor."
        : "Öteki taslağın hatları bu toplamda yok."
      : left < 0
        ? -left + " kredi eksik."
        : "İkisini de kurarsan " + left + " kredin kalır.")
  );
}
// A whole plan, really built in its order on a copy of the board as it is: what it
// costs, what every city gets in the next ten turns and what the next stage meets.
// A draft is a place with its two measured lines, anything else is a command. The
// credits of the copy decide nothing, and a plan that cannot be built is none.
export function playPlan(s, steps) {
  const run = structuredClone(s),
    stage = s.stage + Number(!!s.notice);
  let total = 0,
    whole = true;
  const go = (c) => {
    const { ok, cost } = applyCommand(run, c);
    if (ok) total += cost;
    else whole = false;
  };
  run.credits = Infinity;
  for (const step of steps) {
    if (!step.cell) {
      go(step);
      continue;
    }
    const { cell, line } = step;
    go({ type: "PLACE_HUB", x: cell[0], y: cell[1] });
    if (!whole) return;
    const { id } = run.nodes.at(-1),
      build = (from, to, path) => go({ type: "BUILD_EDGE", from, to, path });
    build(line.factory, id, line.entry.path);
    build(id, line.city, line.exit.path);
  }
  if (!whole) return;
  run.credits = s.credits - total;
  const next = s.level.stages[stage + 1],
    load = (n) =>
      run.edges
        .filter((e) => e.from === n.id)
        .reduce((sum, e) => sum + Math.min(e.cap, next.demand[e.to] ?? 0), 0);
  return {
    total,
    left: run.credits,
    cities: trial(run, stage).cities,
    next: next && {
      // Also those that an open city still waits for.
      lines: nextLines(run, [], 2),
      short: shortLater(run).filter((c) => c.linked),
      full: run.nodes.filter((n) => n.type === "H" && load(n) > output(n)),
      run,
    },
  };
}
// Two plans in two lines, today or in the next stage. The one that is shown counts
// from the other one, and where nothing differs nothing is made up.
export function planText(s, plans, at, later) {
  const [mine, theirs] = [plans[at], plans[1 - at]],
    letter = (i) => "AB"[i],
    rest = ({ left }) => (left < 0 ? -left + " eksik" : left + " kalır");
  if (!mine || !theirs)
    return letter(mine ? 1 - at : at) + " planına bu hâliyle yol kalmıyor.";
  if (later && mine.next && theirs.next)
    return plans
      .map(({ next: { lines, short, full, run } }, i) => {
        const shut = lines.find((l) => l.cost === null),
          names = (list) => list.map((n) => nodeName(run, n.id)).join(", ");
        return (
          letter(i) +
          " · " +
          (shut
            ? nodeName(s, shut.id) + " için hat kalmaz"
            : "kalan hatlar " +
              lines.reduce((sum, l) => sum + l.cost, 0) +
              " kredi") +
          (short.length
            ? ", " + names(short) + " eksik"
            : full.length
              ? ", " + names(full) + " dolar"
              : "")
        );
      })
      .join("\n");
  const text = mine.cities
    .map((c, i) => [c.id, c.delivered - theirs.cities[i].delivered])
    .filter(([, n]) => n)
    .sort((a, b) => b[1] - a[1])
    .map(([id, n]) => nodeName(s, id) + (n > 0 ? " +" : " −") + Math.abs(n))
    .join(", ");
  return (
    plans.map((p, i) => letter(i) + " " + p.total).join(" · ") +
    " kredi · " +
    letter(at) +
    " ile " +
    rest(mine) +
    "\n" +
    (text
      ? "10 turda " + text + " paket."
      : "10 turda ikisi de aynı paketi verir.")
  );
}
// What is left after the measured lines, and what the free exit would cost to the
// cities that open later. Prices only, it never names the better cell.
export function afterHub(s, { line, first, moved, goal }) {
  const left = s.credits - line.cost - (hubsLeft(s) > 0 ? 0 : rules.hubPrice),
    rows = [];
  if (line.entry)
    rows.push(
      left < 0
        ? (hubsLeft(s) > 0 ? "" : "Merkez ve ") +
            (hubsLeft(s) > 0 ? "İki" : "iki") +
            " hat için " +
            -left +
            " kredi eksik."
        : "İki hattan sonra " + left + " kredin kalır.",
    );
  const reward = s.notice ? 0 : rules.reward,
    ways = reach(line, moved ? first : null, goal).map(
      ({ id, stage, cost, was }) => {
        const lack = cost - left - reward * (stage - s.stage);
        return (
          nodeName(s, id) +
          (cost === null
            ? " (bu planda yol yok)"
            : " " +
              (was !== undefined && was !== cost ? (was ?? "—") + " → " : "") +
              cost +
              (left >= 0 && lack > 0 ? " (" + lack + " eksik)" : ""))
        );
      },
    );
  if (ways.length)
    rows.push(
      "Boş çıkış: " +
        ways.join(" veya ") +
        (ways.at(-1).endsWith(")") ? "." : " kredi."),
    );
  return rows.join("\n");
}
// One price only. It never says that a cell is the best one for the network.
function weighed(s, { city, factory, asks, line, first, moved }, nth, aim) {
  if (asks === "city")
    return {
      title: "Hangi şehre?",
      text: "Şehre dokun, buradan hattın maliyetini gör.",
    };
  if (asks)
    return {
      title: "Hangi fabrikadan?",
      text: "Fabrikaya dokun, iki hattın toplamını gör.",
      next: city,
    };
  const n = s.nodes.find((n) => n.id === city),
    later = n.active ? "" : " Şehir " + opensAt(s, n) + ". aşamada açılır.";
  if (factory) {
    const ends = nodeName(s, factory) + " → " + nodeName(s, city),
      [made, wanted] = [factory, city].map((id) =>
        kindOf(
          s,
          s.nodes.find((n) => n.id === id),
        ),
      ),
      full = (side, id) => s.edges.filter((e) => e[side] === id).length > 1;
    return {
      title: line
        ? (nth ? nth + ". taslak · iki" : "İki") +
          " hat " +
          (moved && first.cost !== line.cost ? first.cost + " → " : "") +
          line.cost +
          " kredi" +
          (moved && first.cost === line.cost && !nth ? ", ilk yerle aynı" : "")
        : ends + " çizilemedi",
      // Only this order was tried, so it never says that there is no way at all.
      text: line
        ? "Merkeze " +
          line.entry.cost +
          " · Şehre " +
          line.exit.cost +
          "." +
          (line.other.length && !later && !nth
            ? " Aynı ücrete diğer giriş de var."
            : later)
        : made !== wanted
          ? nodeName(s, city) +
            " " +
            kindNames[wanted].toLowerCase() +
            " paket ister. O renkte bir fabrikaya dokun."
          : full("from", factory)
            ? nodeName(s, factory) +
              " iki hat çıkarıyor. Başka fabrikaya dokun."
            : full("to", city)
              ? nodeName(s, city) + " iki hattan besleniyor. Başka şehre dokun."
              : "Önce giriş, sonra çıkış denendi. Başka bir boş kareye bak.",
      next: city,
      match: factory,
      versus: aim && !nth && !!line && n.active,
      ask: aim && !nth && line && n.active ? "Direktle kıyasla" : "Yeniden seç",
    };
  }
  return {
    title:
      nodeName(s, city) +
      (line
        ? " hattı " + (moved ? first.cost + " → " : "") + line.cost + " kredi"
        : " için yol bulunamadı"),
    text: !line
      ? "Başka bir boş kare dene."
      : (moved
          ? "Fabrikadan merkeze hat hariç."
          : "Fabrikadan merkeze hat hariç. Başka kareyi de dene.") + later,
    next: city,
    ask: "Fabrika seç",
  };
}
// The lines of the nearest stage that needs any, and the credits left once this
// command and all of them are paid. A stage that is still ahead pays its reward
// first. Nothing is added up when the price of one of them is not known.
export function linePlan(s, command) {
  const near = (state) => {
      const all = nextLines(state, command);
      return all.filter((l) => l.stage === all[0].stage);
    },
    price = (list) => list.reduce((sum, l) => sum + (l.cost ?? Infinity), 0);
  let lines = near(s);
  // The two cities of level 6 again, as in the plan for both.
  if (s.levelId === "balanced" && lines.length === 2) {
    const other = near(before(s, lines[1].id)).reverse();
    if (price(other) < price(lines)) lines = other;
  }
  const now = s.stage + Number(!!s.notice),
    reward = lines.length ? rules.reward * (lines[0].stage - now) : 0,
    known = lines.length > 0 && lines.every((l) => l.cost !== null);
  if (!known) return { lines, left: null, text: "" };
  const left =
      s.credits +
      reward -
      validateCommand(s, command).cost -
      lines.reduce((sum, l) => sum + l.cost, 0),
    these =
      "bu " + (["", "iki ", "üç ", "dört "][lines.length - 1] ?? "") + "hat",
    text =
      (reward
        ? "+" + reward + (left < 0 ? " ödüle rağmen " : " ödülle ")
        : "") +
      these +
      (left < 0
        ? " için " + -left + " kredi eksik."
        : "tan sonra " + left + " kredi kalır.");
  return { lines, left, text: text[0].toUpperCase() + text.slice(1) };
}
// The same words in the hint, the plan and the panel of a hub.
export const lineText = (s, { id, cost, second }, word = " ") =>
  nodeName(s, id) +
  (cost !== null && !second ? word : " için ") +
  (second ? "ikinci " : "") +
  (cost === null ? "hat bulunamadı" : (second ? "hat " : "") + cost + " kredi");
export const nextText = (s, line, other = null) =>
  (other === null ? "Bu yolla " : "") +
  (line.stage > s.stage ? line.stage + 1 + ". aşamada " : "") +
  lineText(s, line, " hattı ") +
  (other === null ? "." : ", diğer yolla " + other + ".");
// Two lines at the same price can leave different room. Names the city whose
// next line differs most, for each of them. It never says which one to take.
// A line that is only needed later counts when the nearer ones cost the same,
// and only once every open city has its lines. Before that it is a wild guess.
export const compareNext = (s, commands) =>
  compareLines(s, commands).map((n) => nextText(s, n));
export function compareLines(s, commands, span = 2) {
  const [a, b] = commands.map((c) => nextLines(s, c, span)),
    twin = (city) =>
      b.find((o) => o.id === city.id && o.second === city.second),
    gap = (city) => {
      const other = twin(city)?.cost;
      if (other === undefined || other === city.cost) return 0;
      return Math.abs((city.cost ?? 999) - (other ?? 999));
    },
    [first] = [...a].sort((x, y) => gap(y) - gap(x));
  if (!first || !gap(first))
    return s.stage + span < s.level.stages.length &&
      !nextLines(s, commands[0], 1).length
      ? compareLines(s, commands, span + 1)
      : [];
  return [first, twin(first)];
}
// Optional replay goals depend only on the network at the finish. Before that,
// `now` says how it stands, with the buildings and the cells it is about.
export function mastery(s) {
  if (s.levelId === "balanced") {
    const hubs = s.nodes.filter((n) => n.type === "H"),
      up = hubs.find((n) => n.upgraded);
    return {
      goal: "Hiçbir merkezi yükseltmeden bitir.",
      success: "Merkezleri yükseltmeden bitirdin.",
      met: !up,
      now: up ? nodeName(s, up.id) + " yükseltildi" : "Yükseltilen merkez yok",
      nodes: hubs.filter((n) => !n.upgraded).map((n) => n.id),
      cells: [],
    };
  }
  if (s.levelId === "far-point") {
    const shore = narrows(s).map(String),
      used = s.edges.filter((e) =>
        e.path.some((p) => shore.includes(String(p))),
      );
    return {
      goal: "Göl kıyısındaki dar geçitten hat geçirmeden bitir.",
      success: "Göl kıyısındaki geçidi boş bırakarak bitirdin.",
      met: !used.length,
      now: used.length
        ? "Geçitten " +
          nodeName(s, used[0].from) +
          " → " +
          nodeName(s, used[0].to) +
          " hattı geçiyor"
        : "Geçit boş",
      nodes: used.length ? [used[0].from, used[0].to] : [],
      cells: used.length
        ? used[0].path.filter((p) => shore.includes(String(p)))
        : [],
    };
  }
  // One city that may only be fed by a factory, or only by a hub.
  const [city, to] =
    {
      "short-path": ["c1", "İzmir’e"],
      "double-demand": ["c1", "Adana’ya"],
      "tight-network": ["c2", "Konya’ya"],
      master: ["c1", "Paris’e"],
    }[s.levelId] ?? [];
  if (city) {
    const direct = s.levelId !== "tight-network",
      lines = s.edges.filter((e) => e.to === city),
      fed = supplied(s),
      type = direct ? "P" : "H",
      suits = (e) => s.nodes.some((n) => n.id === e.from && n.type === type),
      other = lines.find((e) => !suits(e)),
      dry = lines.find((e) => !fed.has(e.from));
    return {
      goal:
        to + " yalnızca " + (direct ? "fabrikadan" : "merkezden") + " hat çiz.",
      success:
        to +
        " yalnızca " +
        (direct ? "fabrikadan" : "merkezden") +
        " hat çizdin.",
      met: lines.length > 0 && !other && !dry,
      now: !lines.length
        ? nodeName(s, city) + " henüz bağlı değil"
        : other
          ? to + (direct ? " merkezden" : " fabrikadan") + " hat geliyor"
          : dry
            ? nodeName(s, dry.from) + " paket almıyor"
            : nodeName(s, city) +
              (direct ? " fabrikaya" : " merkeze") +
              " bağlı",
      nodes: [city, ...lines.map((e) => e.from)],
      cells: lines.filter(suits).flatMap((e) => e.path.slice(1, -1)),
    };
  }
}
// One decision of a finished network, taken the other way on a copy: a city gets
// another source or another way, a hub gets another way in. Which of them is what
// the level was about. Both networks start from empty stores and run as long as each
// other, so the finished game lends no cubes. The best of each kind, two at most.
const choices = {
  "short-path": ["C", "way", "source"],
  "double-demand": ["C", "source"],
  "tight-network": ["C", "source"],
  "far-point": ["C", "way", "source"],
  balanced: ["C", "source"],
  rewire: ["C", "source", "way"],
  master: ["H", "way", "source"],
};
// Where to begin: the city or the hub the level turned on, else the first that can.
const starts = {
  "short-path": "c1",
  "double-demand": "c1",
  "tight-network": "c2",
  "far-point": "c3",
  balanced: "c2",
  rewire: "c4",
};
export const firstTry = (s) =>
  [...s.nodes]
    .sort(
      (a, b) =>
        Number(b.id === starts[s.levelId]) - Number(a.id === starts[s.levelId]),
    )
    .find((n) => tries(s, n).length);
export const tried = (s, n) => n.type === choices[s.levelId]?.[0];
export function tries(s, node) {
  const [type, ...kinds] = choices[s.levelId] ?? [];
  if (!s.completed || node.type !== type) return [];
  const fed = supplied(s),
    now = fair(s).cities,
    sent = (cities) => cities.reduce((n, c) => n + c.delivered, 0),
    price = (path) => rules.step * (path.length - 1),
    bare = (olds) => {
      const run = structuredClone({
        ...s,
        completed: false,
        credits: Infinity,
      });
      for (const { id } of olds) applyCommand(run, { type: "DELETE_EDGE", id });
      return run;
    },
    found = [],
    // `olds` make room, and each of `ends` gets a line in this order.
    test = (kind, olds, ends, own) => {
      const run = bare(olds),
        steps = olds.map(({ id }) => ({ type: "DELETE_EDGE", id }));
      for (const [from, to] of ends) {
        const line = {
          type: "BUILD_EDGE",
          from,
          to,
          path: own ?? route(run, from, to),
        };
        if (!line.path?.length || !applyCommand(run, line).ok) return;
        steps.push(line);
      }
      const net = fair(s, steps);
      if (!net) return;
      const was = olds.reduce((n, e) => n + price(e.path), 0),
        lines = steps.slice(olds.length),
        cost = lines.reduce((n, l) => n + price(l.path), 0),
        more = sent(net.cities) - sent(now);
      // Another way for the same price that brings the same is only news for a hub.
      if (kind === "way" && cost === was && !more && type === "C") return;
      found.push({ kind, olds, lines, was, cost, now, then: net.cities, more });
    };
  for (const old of s.edges.filter((e) => e.to === node.id)) {
    const { from, to, path } = old;
    if (kinds.includes("way")) {
      const run = bare([old]),
        short = route(run, from, to);
      for (const way of [
        short,
        alternative(run, from, to, short),
        ...path.slice(1, -1).map((cell) => around(run, from, to, cell)),
      ])
        if (way?.length && String(way) !== String(path))
          test("way", [old], [[from, to]], way);
    }
    if (kinds.includes("source"))
      for (const { id, type } of s.nodes) {
        if (type === "C" || [from, to].includes(id) || !fed.has(id)) continue;
        const exits = s.edges.filter((e) => e.from === id);
        if (exits.length < 2) test("source", [old], [[id, to]]);
        // Both exits are taken, so one of its cities changes places with this one.
        else
          for (const e of exits)
            if (s.nodes.find((n) => n.id === e.to).type === "C" && e.to !== to)
              for (const ends of [
                [
                  [id, to],
                  [from, e.to],
                ],
                [
                  [from, e.to],
                  [id, to],
                ],
              ])
                test("source", [old, e], ends);
      }
  }
  return kinds.flatMap(
    (kind) =>
      found
        .filter((t) => t.kind === kind)
        .sort(
          (a, b) => b.more - a.more || a.cost - a.was - b.cost + b.was,
        )[0] ?? [],
  );
}
// What the first three levels were about, read from the network that finished them.
export function gain(s) {
  const fed = supplied(s),
    ends = (id) => s.nodes.find((n) => n.id === id),
    lines = s.edges.filter((e) => fed.has(e.from) && ends(e.to).type === "C"),
    direct = lines.filter((e) => ends(e.from).type === "P"),
    names = (list) =>
      [...new Set(list.map((e) => nodeName(s, e.to)))].join(" ve ");
  if (s.levelId === "intro")
    return direct.length
      ? names(direct) + " paketini doğrudan fabrikadan alıyor."
      : "Tek merkez iki şehri birden besliyor.";
  if (s.levelId === "short-path") {
    const last = lines.find((e) => e.to === "c3"),
      [a, b] = last ? [ends(last.from), ends(last.to)] : [];
    return last &&
      last.path.length - 1 === Math.abs(a.x - b.x) + Math.abs(a.y - b.y)
      ? "Aydın’ın en kısa yolunu boş bırakmıştın."
      : "Üç şehir de kendi yolunu buldu.";
  }
  if (s.levelId === "double-demand")
    return direct.length
      ? names(direct) + " paketini fabrikadan aldı, merkezde yer kaldı."
      : "Merkezin iki çıkışı bütün şehirlere yetti.";
}
// A finished level against the best result before it. Spending less is a record,
// never a payment, so the credits are always "daha az harcadın".
export function verdict(best, { stars, spent }) {
  if (!best) return "Bu bölümü ilk kez bitirdin!";
  const gap = Math.abs(best.spent - spent),
    row = (n) => "★".repeat(n);
  if (stars > best.stars || (stars === best.stars && spent < best.spent))
    return (
      (stars > best.stars
        ? row(best.stars) + " → " + row(stars) + ", önceki"
        : "Önceki") +
      " en iyi sonucundan " +
      gap +
      " kredi daha az harcadın."
    );
  return (
    "En iyi sonucun " +
    (gap ? "" : "da ") +
    best.spent +
    " kredi." +
    (spent > best.spent ? " Bu kez " + gap + " kredi fazla harcadın." : "")
  );
}
// The line with the most to gain from another way through the network that
// really stands, once a level is over. Only the price of building is compared.
export function longWay(s) {
  const [best] = s.edges
    .filter((e) => e.cost)
    .map((e) => {
      const { from, to } = e,
        rest = {
          ...s,
          completed: false,
          credits: Infinity,
          edges: s.edges.filter((o) => o !== e),
        },
        path = route(rest, from, to),
        { ok, cost } = validateCommand(rest, {
          type: "BUILD_EDGE",
          from,
          to,
          path,
        });
      return { e, less: ok ? e.cost - cost : 0 };
    })
    .sort((a, b) => b.less - a.less);
  return best?.less > 0
    ? "Tekrar oynarsan " +
        nodeName(s, best.e.from) +
        " → " +
        nodeName(s, best.e.to) +
        " hattını, diğer hatlar aynıyken " +
        best.less +
        " kredi daha ucuza kurabilirsin."
    : "";
}
// What was paid for something else than the lines that still stand.
export function spending(s) {
  const lines = s.edges.reduce((sum, e) => sum + e.cost, 0),
    upgrades = rules.upgrade * s.nodes.filter((n) => n.upgraded).length,
    depots = rules.store.price * s.nodes.filter((n) => n.store).length,
    parts = rules.part.price * s.nodes.filter((n) => n.part).length,
    lost = s.spent - lines - upgrades - depots - parts;
  return upgrades || lost || depots || parts
    ? "Hatlar " +
        lines +
        (depots ? " · depo " + depots : "") +
        (parts ? " · raf ve kapı " + parts : "") +
        (upgrades ? " · yükseltme " + upgrades : "") +
        (lost ? " · silinen hatlar " + lost : "") +
        " kredi"
    : "";
}
// Cubes that reached a city in the last ten ticks.
export const arrived = (
  s,
  city,
  lines = s.edges.filter((e) => e.to === city.id),
) =>
  lines.reduce(
    (sum, { id }) => s.history.reduce((v, h) => v + (h.flows?.[id] ?? 0), sum),
    0,
  );
// Why an endless run ended, only from what is known about the lost city.
// One suggestion at the end, taken from the same numbers.
export function lossReason(s) {
  const city = s.nodes.find((n) => n.id === s.lost),
    name = nodeName(s, city.id);
  if (!supplied(s).has(city.id))
    return (
      "Ağ durduğunda " +
      name +
      " bir fabrikaya bağlı değildi.\nBir dahaki sefere ona daha erken " +
      kindNames[city.kind].toLowerCase() +
      " bir fabrikadan hat çiz."
    );
  // Another network can be short as well. Only this city's own one counts.
  const short = shortageOf(s, city);
  return (
    name +
    (countable(s)
      ? " son " +
        s.history.length +
        " turda " +
        s.history.length * city.demand +
        " paket istedi, " +
        arrived(s, city) +
        " paket geldi."
      : " uzun süre yeterli paket alamadı.") +
    (!short
      ? ""
      : short.cause.id === city.id
        ? "\nGelen hatlar tur başına en çok " +
          short.gives +
          " paket taşıyordu."
        : "\n" + explain(s, short).title) +
    "\nBir dahaki sefere " +
    advice(s, city, short)
  );
}
// The same in one sentence without numbers, for a trial that has its own.
export function lossCause(s) {
  const city = s.nodes.find((n) => n.id === s.lost),
    name = nodeName(s, city.id);
  if (!supplied(s).has(city.id)) return name + " bir fabrikaya bağlı değildi.";
  const short = shortageOf(s, city);
  if (!short) return name + " uzun süre yeterli paket alamadı.";
  const { cause, joined } = short;
  if (cause.type === "C") return name + " için gelen hatlar yetmedi.";
  if (cause.type === "H") return nodeName(s, cause.id) + " dağıtımı yetmedi.";
  // Wider lines or a bigger hub are no way out of this one.
  return (
    (joined.filter((n) => n.type === "P").length > 1
      ? "Toplam üretim"
      : nodeName(s, cause.id) + " üretimi") +
    " yetmedi. " +
    name +
    " için başka bir fabrika gerekiyordu."
  );
}
function advice(s, city, short) {
  const name = (n) => nodeName(s, n.id),
    colour = kindNames[city.kind].toLowerCase();
  if (!short) return "bekleme yazısı çıkınca önce bu şehre bak.";
  const { cause } = short;
  if (cause.type === "H")
    return cause.upgraded
      ? "bir şehri başka merkeze bağla."
      : name(cause) + " için yükseltmeyi öne al.";
  if (cause.type === "P") {
    const other = spare(s, short);
    return other
      ? name(other) + " binasının boş çıkışını bu ağa bağla."
      : name(cause) + " binasına daha az şehir bağla.";
  }
  const lines = s.edges.filter((e) => e.to === city.id),
    narrow = lines.find((e) => !e.wide);
  if (narrow && enoughMade(s, city))
    return (
      nodeName(s, narrow.from) + " → " + name(city) + " hattını erken genişlet."
    );
  return lines.length < 2
    ? "buraya " + colour + " ikinci bir hat çiz."
    : name(city) + " büyümeden kredi ayır.";
}
// A line that is gone may have brought cubes too, so a sum would be wrong.
export const countable = (s) =>
  s.history.length > 0 &&
  s.history.every((h) =>
    Object.keys(h.flows ?? {}).every((id) =>
      s.edges.some((e) => String(e.id) === id),
    ),
  );
// Open cities that would be left without any line from a factory.
export function cutOff(s, edge) {
  const before = supplied(s),
    after = supplied(
      s,
      s.edges.filter((e) => e !== edge),
    );
  return s.nodes.filter(
    (n) => n.type === "C" && n.active && before.has(n.id) && !after.has(n.id),
  );
}
