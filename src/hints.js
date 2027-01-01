import { rules } from "./config.js";
import { boatOffer } from "./ferry.js";
import {
  doors,
  hubsLeft,
  kindOf,
  network,
  node,
  onward,
  opensAt,
  sails,
  shelves,
} from "./game.js";
import { brings, labIdle, swipe, timedTip } from "./timed.js";
import {
  producer,
  supplier,
  flowRatio,
  mostUrgent,
  shortNow,
  kindNames,
  spare,
  explain,
  outlook,
  nodeName,
  refusal,
  lastExit,
  blockade,
  openPair,
  receivers,
  spares,
  sharedWay,
  weighed,
  arrived,
  needed,
} from "./guide.js";
function placement(s, mode, selection, left) {
  const { command, result, weigh, moving, nth, both, aim, thing } = selection,
    { endless } = s.level;

  if (mode === "hub" && thing && !moving) {
    const worth =
        command && thing !== "relay" && s.level.timed ? brings(s, command) : "",
      aims = command && thing === "relay" && receivers(s, node(s, command.id)),
      names = (list) => list.map((n) => nodeName(s, n.id)).join(", "),
      // A terminal that could never send anything is not offered for sale.
      vain = aims && !aims.now.length && !aims.later.length,
      [title, text] = (
        command
          ? {
              store: () => [
                "Depo · " + shelves(s) + " paket",
                "Hattın yolu değişmez. " + worth,
              ],
              relay: () => [
                "Terminal · " + nodeName(s, command.id),
                !vain && !spares(s, node(s, command.id))
                  ? "Bu şehre kendi isteğinden fazla paket gelmiyor. Önce hattını güçlendir."
                  : aims.now.length
                    ? "Önce kendi paketini ayırır. Fazlası gidebilir: " +
                      names(aims.now) +
                      "."
                    : aims.later.length
                      ? "Şimdi yollayacak şehir yok. " +
                        names(aims.later) +
                        " açılınca işe yarar."
                      : "Buradan başka şehre yol çıkmıyor. Başka bir şehir seç.",
              ],
              lab: () => [
                "Araştırma merkezi",
                labIdle(s, "need") ||
                  worth ||
                  "Paketi en çok eksiği olan şehre yollar.",
              ],
            }
          : {
              store: () => [
                "Deponun yerini seç",
                "Kurulu bir hattın karesine dokun. Hattın yolu değişmez.",
              ],
              relay: () => [
                "Terminal hangi şehre?",
                "Paketi bol bir şehre dokun. Fazlasını başka şehre yollar.",
              ],
              lab: () => [
                "Araştırma merkezi nereye?",
                "Boş bir kareye dokun. Yol ayrımında paketi eksiği olana yollar.",
              ],
            }
      )[thing]();
    return {
      title,
      text,
      hub: true,
      ...(command && !vain
        ? { confirm: command, cost: result.cost }
        : { placing: true }),
    };
  }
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
        "Merkez" +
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
      title: nth ? "2. taslak nereye?" : both ? "1. taslak nereye?" : "Merkez",
      text: nth
        ? "Boş bir kareye dokun. İlki yerinde kalır."
        : "Boş bir kareye dokun.",
      placing: true,
      hub: true,
    };
}
export function guidance(
  s,
  mode,
  selection,
  enabled,
  idle = false,
  queue,
  resuming,
) {
  const { source, target, result, command, focus, choice, tip, after } =
    selection;

  const linked = (id) => s.edges.some((e) => e.to === id);
  const intro = s.levelId === "intro";
  const name = (id) => nodeName(s, id);
  const { endless } = s.level,
    urgent = endless && mostUrgent(s, queue);
  const missing = endless
    ? urgent && !urgent.lines && node(s, urgent.id)
    : s.nodes.find((n) => n.active && n.type === "C" && !linked(n.id));

  const step = (title, text, next, tip) => ({
    title,
    text: enabled && idle && tip ? tip : text,
    next: enabled ? next : null,
  });
  // A city picked from the results of a trial. The player asked for this mark.
  if (focus) {
    const city = node(s, focus.id);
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
      shared = sharedWay(s, command),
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
        : sails(s.level, command.path)
          ? boatOffer(s)
          : shared.tight
            ? "Ortak yol her tur en fazla " + shared.tight.cap + " paket taşır."
            : after
              ? (tip && s.levelId !== "seasons" ? "Maliyet aynı. " : "") + after
              : tip
                ? "İki yolun fiyatı aynı, geçtikleri yer farklı."
                : choice || exits
                  ? exits
                  : // The counter above already shows what is left.
                    "",
      next: target.id,
      confirm: command,
      cost: result.cost,
    };
  }
  if (command)
    return step(
      "Hat çiziliyor",
      after ??
        (command.path.length - 1) * rules.step +
          " kredi · " +
          (sails(s.level, command.path) ? "Vapurla geçer. " : "") +
          "Gideceği yerde bırak.",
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
    if (onward(s, source).length >= doors(source))
      return step(
        name(source.id) + " · iki çıkış da dolu",
        "Buradan başka hat çıkmaz. Ayrıntı için aynı binaya tekrar dokun.",
      );
    return step(
      name(source.id) + " seçildi",
      selection.movable
        ? "Hattın gideceği yere dokun. Taşımak için merkeze tekrar dokun."
        : "Şimdi hattın gideceği yere dokun.",
    );
  }
  if (mode === "remove")
    return step(
      "Hat sil",
      s.levelId === "rewire"
        ? "Hattın ortasına dokun. Gri hatlar hazır geldi, silince kredi gelmez."
        : "Silmek istediğin hattın ortasına dokun.",
    );
  if (s.notice)
    return step(
      "Aşama tamam · Ödül +" + rules.reward + " kredi",
      outlook(s) +
        (s.speed
          ? " " + Math.ceil(s.notice / 1000) + " sn"
          : " Sürdürmek için Başlat’a dokun."),
    );
  if (s.level.timed) return timedTip(s, idle);
  // One hub, or two that are drafted side by side first. A bare cell still does.
  if (left > 0 && !endless && !s.edges.length)
    return {
      title: "Merkezin yerini seç",
      text: "Boş bir kareye dokun. " + left + " hakkın var.",
      start: left > 1,
    };
  if (!s.edges.length && !endless)
    return enabled && intro
      ? step(
          "Edirne ilk paketlerini bekliyor",
          "Fabrikadan Edirne’ye sürükle ya da ikisine dokun.",
          "p",
          "Önce bacalı sarı fabrikaya, sonra turkuaz merkeze dokun.",
        )
      : step(
          "İlk hattını çiz",
          intro
            ? "Fabrikadan şehre uzanan bir yol kur."
            : s.levelId === "short-path"
              ? "Önce fabrikaya, sonra paket bekleyen şehre dokun."
              : swipe,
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
        : "Boş çıkışı olan fabrika yok. Bir fabrikanın eski hattını silebilirsin.",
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
          ? "Önce " +
              (from.type === "H"
                ? "merkeze"
                : kindNames[kindOf(s, missing)].toLowerCase() + " fabrikaya") +
              ", sonra bu şehre dokun. Hat çizilir."
          : kindNames[kindOf(s, missing)] +
              " binaların bütün çıkışları dolu. Önce bir hattı sil.",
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
          ? needed(block.lack)
          : "Değiştirebileceğin hattı gör.",
      ),
      look: missing.id,
    };
  // The last city of level 2: an earlier line may stand on its short way.
  if (missing && s.levelId === "short-path" && s.stage === 2)
    return {
      ...step(
        name(missing.id) + " paket bekliyor",
        "Hat çiz ya da önce fiyatına bak.",
        from?.id,
      ),
      look: missing.id,
    };
  if (missing)
    return step(
      name(missing.id) + " paket bekliyor",
      (s.nodes.some((n) => n.type === "H")
        ? "Merkezden veya fabrikadan hat çiz."
        : "Fabrikadan hat çiz.") +
        (left > 0 ? " Boş kareye merkez de kurabilirsin." : ""),
      from?.id,
    );
  // Shown while paused too, so the player can stop and think about it.
  const short = shortNow(s, queue);
  if (urgent) {
    const { id, gives } = urgent,
      { demand } = node(s, id),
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
                ? " Boş çıkışı olan fabrika yok."
                : ""),
        cause?.type === "P" ? null : (cause?.id ?? id),
      ),
      look,
    };
  }
  if (short) {
    // First what is wrong and where. What helps is told on request, in the card
    // of the building, or after a long wait.
    const { cause } = short,
      told = explain(s, short),
      title = told.title.split(" · ")[0],
      text = idle
        ? told.text
        : short.shared
          ? nodeName(s, short.shared.id) +
            " iki hattan paket alıyor ve deposu dolu."
          : cause.type === "C"
            ? "Şehre giden hat dolu."
            : cause.type === "H" && cause.stock
              ? "Paketler içeride birikiyor."
              : "Şehirler daha çok paket istiyor.";
    if (cause.type === "H" && !cause.upgraded)
      return { ...step(title, text, cause.id), upgrade: cause.id };
    // The cause is marked at once. Another producer only after a long wait.
    if (cause.type === "P") {
      const after = spare(s, short)?.id;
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
  if (resuming && !s.speed)
    return step("Hat kuruldu", "Teslimat birazdan kendiliğinden başlayacak.");
  if (!s.speed)
    return step(
      s.stage === 0 && !s.stageDelivered ? "Başlamaya hazır" : "Teslimat durdu",
      "Başlat’a dokun, paketler yola çıksın.",
      "play",
    );
  if (endless)
    return {
      ...step("Paketler gidiyor", "Açılacak şehirler için yer ve kredi bırak."),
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
  const actual = !s.ratio
      ? "Şehre varınca sayılırlar."
      : "Şehirler istediği paketin %" +
        Math.floor(100 * s.ratio) +
        " kadarını alıyor.",
    soon = 2 * s.stageDelivered >= s.level.stages[s.stage].target && outlook(s);
  return {
    ...step(
      s.stageDelivered ? "Teslimat sürüyor" : "Paketler yolda",
      soon || actual,
    ),
    steady: true,
    // The names on the board count up to the next stage as well.
    preview: !!soon,
    // Everything comes and nothing is about to change: the board can say that alone.
    calm: !soon && !!s.stageDelivered && !(s.ratio < 1),
  };
}
