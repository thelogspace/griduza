import { element } from "./dom.js";
import { journey, silhouette } from "./journey.js";
import { clues, codeOf, known, outline } from "./maps.js";
import { sameMap, volumeDefaults } from "./save.js";
import { newest, randomSeed } from "./endless.js";
import {
  aboutContent,
  helpContent,
  releaseContent,
  versionLabel,
} from "./about.js";
import { createState, paid, passed, starLimit, started } from "./game.js";
import {
  earned,
  mastery,
  missed,
  nearStar,
  nextGoal,
  priced,
} from "./review.js";
import {
  doors,
  keyTo,
  levels,
  levelNumber,
  mapsOf,
  partOf,
  parts,
} from "./levels.js";
import { region } from "./region.js";
import { peek } from "./seasons.js";
import { vowChoice, vowsOf } from "./vow.js";
import { shiftEntry } from "./shift.js";
export function createMenu(
  s,
  save,
  {
    travel,
    modal,
    finish,
    resume,
    reset,
    proceed,
    follow,
    more,
    review,
    svg,
    update,
    startShift,
    isFirst,
    onBack,
  },
) {
  const { settings } = save,
    endless = !!s.level.endless,
    dialog = document.querySelector("dialog");
  const canSwitch = () =>
    !["unavailable", "broken", "future"].includes(save.status);
  // The next game takes the place of this one without a new page, see main.js. The
  // wish to look at a finished network goes along.
  function open(id, look, map, vow, shift) {
    const anew = missed(save.stateOf(id));
    if (save.select(id, s, look, map))
      travel({ look, go: true, anew, vow, shift });
    else
      modal(
        map ? "Harita açılamadı" : "Bölüm açılamadı",
        "Kaydedilemedi. Ağın olduğu gibi duruyor.",
        [["Kapat", back]],
      );
  }
  // Into the seasons or out of them. They have their own save, so this one has to be
  // safe before it is left.
  function cross(way) {
    if (!started(s) || save.write(s)) travel({ way, go: way, home: !way });
    else
      modal("Kaydedilemedi", "Ağın açık kalıyor. Çıkarsan kaybolur.", [
        ["Kapat", back],
      ]);
  }
  function back() {
    if (s.completed) finish();
    else resume();
  }
  // How a level stands, from the save and, for the open one, from the game itself.
  function stop({ id }) {
    const current = id === s.levelId,
      state = current ? s : save.stateOf(id),
      best = save.bestOf(id),
      half = !!state && !state.completed && started(state),
      open = save.unlocked(id),
      level = levels[levelNumber(id) - 1],
      stars = best && earned(level, best);
    return {
      id,
      best,
      half,
      state,
      open,
      stars,
      done: !!best && !half,
      shut: !open || (!current && !canSwitch()),
      kind:
        (current ? "current " : "") +
        (!open ? "shut" : half ? "half" : best ? "done" : "new"),
      // The way that this game has just opened.
      fresh: current && isFirst(),
      notes: !open
        ? [doors[id] ? keyTo(id) : "Kilitli"]
        : [
            best &&
              "★".repeat(stars) +
                "☆".repeat(3 - stars) +
                (priced(level, best) ? " " + best.spent : ""),
            half
              ? (best ? "Tekrar " : "Yarım ") +
                (state.stage + 1) +
                "/" +
                state.level.stages.length
              : !best && "Yeni",
          ],
    };
  }
  // A game that ended and was closed before its result was seen. Its window comes back
  // over the last network. Only a win that was not kept yet is written, once.
  const unseen = () =>
    s.completed &&
    (endless
      ? s.total > (save.best?.total ?? -1)
      : !passed(s) ||
        !save.best ||
        !priced(s.level, save.best) ||
        paid(s) < save.best.spent);
  // The open game first, unless it is an endless map nobody played yet, then any other that was left halfway, then the way on.
  function onwardLevel(progress) {
    if (unseen()) return s.levelId;
    if (!s.completed && (started(s) || !endless)) return s.levelId;
    return (
      progress.find((l) => l.half)?.id ??
      progress.find((l) => l.open && !l.best)?.id ??
      "endless"
    );
  }
  // With a promise from its card the level starts with that one, "" is none. Without a
  // word about it, a game that goes on keeps the one it has.
  function enter(id, vow) {
    if (id === s.levelId && vow !== undefined) s.vow = vow || undefined;
    // Without a game to go on with, the player picks the map.
    if (id === "endless" && !running() && maps().length) chooseMap(modes);
    else if (id !== s.levelId) open(id, false, undefined, vow);
    else if (s.completed) reset();
    else proceed();
  }
  // The endless game that can go on, open or saved, also between two weeks.
  function running() {
    const run = endless ? s : save.stateOf("endless");
    return run && !run.completed ? run : null;
  }
  const maps = () => known(running(), save.last, save.keep);
  // One new map for as long as the page is open, so a look never changes it.
  let newMap;
  const freshMap = () => (newMap ??= { seed: randomSeed(), version: newest });
  // Only the map is kept. The game saves itself as always.
  function keepButton(map) {
    const btn = element("button"),
      title = element("span"),
      note = element("small"),
      tell = (failed) => {
        const on = sameMap(save.keep, map);
        btn.ariaPressed = String(on);
        title.textContent = on ? "★ Harita saklandı" : "☆ Haritayı sakla";
        note.textContent = failed
          ? "Saklanamadı, kayıt kapalı."
          : on
            ? "Kaldırmak için dokun. Ağın etkilenmez."
            : save.keep
              ? "Önceki saklanan haritanın yerine geçer."
              : "Sonra baştan oynayabilirsin.";
      };
    btn.className = "keep";
    btn.append(title, note);
    btn.onclick = () =>
      tell(!save.keepMap(sameMap(save.keep, map) ? undefined : map, s));
    tell();
    return btn;
  }
  let mapsFrom;
  function chooseMap(from = mapsFrom) {
    mapsFrom = from;
    const body = element("div");
    body.className = "maps";
    for (const item of [...maps(), { kind: "new", map: freshMap() }]) {
      const btn = element("button"),
        text = element("span"),
        title = element("b"),
        note = element("small");
      title.textContent = (item.kept ? "★ " : "") + mapTitle(item);
      note.textContent =
        item.kind === "last"
          ? item.week +
            ". haftada bitti · " +
            item.total.toLocaleString("tr-TR") +
            " paket"
          : clues(item.map)[0];
      btn.innerHTML = outline(item);
      text.append(title, note);
      btn.append(text);
      btn.onclick = () => follow(() => showMap(item));
      body.append(btn);
    }
    modal("Haritalar", body, [["Geri", from]], "choose");
    onBack(from);
  }
  const mapTitle = ({ kind, week }) =>
    ({
      run: "Devam eden ağ · " + week + ". hafta",
      last: "Son oyunun",
      keep: "Sakladığın harita",
      new: "Yeni harita",
    })[kind];
  // Only a look. Nothing is written until the player asks for the game itself.
  function showMap(item) {
    const { kind, map } = item,
      body = element("div"),
      note = element("div"),
      code = element("small");
    body.className = "map";
    body.innerHTML = outline(item);
    note.textContent = clues(map).join(". ") + ".";
    code.textContent =
      "Harita " +
      codeOf(map) +
      (map.version === 1 ? " · Eski büyüme kuralı" : "");
    body.append(note, code);
    if (kind !== "new") body.append(keepButton(map));
    modal(
      mapTitle(item),
      body,
      [
        kind === "run"
          ? ["Devam et · " + item.week + ". hafta", () => enter("endless")]
          : ["Bu haritada başla", () => begin(map)],
        ["Geri", () => chooseMap()],
      ],
      "choose",
    );
    onBack(() => chooseMap());
  }
  // Only a week that would really be lost asks once more.
  function begin(map) {
    const run = running(),
      go = () => open("endless", false, map);
    if (!run || !started(run)) return go();
    modal(
      run.stage + 1 + ". haftadaki ağın silinecek",
      "Devam eden oyunun biter ve seçtiğin harita baştan başlar. Rekorun kalır.",
      [
        ["Vazgeç", back],
        ["Yeni oyunu başlat", go],
      ],
    );
  }
  // The eight levels of a region as one way. A new or half finished one opens at once. A finished
  // one is only marked, and the answers for it wait at the bottom, so nothing moves.
  function chooseLevel(from, picked, at = partOf(picked ?? s.levelId)) {
    const info = element("div"),
      pick = (id) => {
        const picked = stop({ id });
        if (!picked.done) return follow(() => enter(id));
        const level = levels[levelNumber(id) - 1],
          { state, best, stars } = picked,
          // A reason to come back, told from the saved network and never required.
          extra = mastery(state ?? createState(level)),
          title = element("b"),
          [again, look] = document
            .getElementById("actions")
            .querySelectorAll(":scope > button");
        title.textContent =
          levelNumber(id) +
          ". " +
          level.name +
          " · " +
          (priced(level, best) ? best.spent + " kredi" : "Yeni harita") +
          (stars < 3
            ? " · ★★★\u00a0için\u00a0en\u00a0çok\u00a0" + starLimit(level)
            : "");
        info.replaceChildren(
          title,
          // Those levels have a choice of their own below.
          !extra || vowsOf(level)
            ? ""
            : state?.completed && extra.met
              ? "✓ Ek hedef · " + extra.success
              : "Ek hedef · " + extra.goal,
        );
        route.querySelectorAll("[data-id]").forEach((el) => {
          el.ariaPressed = String(el.dataset.id === id);
        });
        // Only a game that has not begun can already hold a promise.
        let own = vowsOf(level) && ((!state?.completed && state?.vow) || "");
        again.parentElement.querySelector(".vows")?.remove();
        if (own !== undefined) {
          const box = vowChoice(level, own, (to) => (own = to));
          box.addEventListener("toggle", more);
          info.after(box);
        }
        if (level.shift)
          info.after(
            shiftEntry(level, () =>
              follow(() =>
                id === s.levelId
                  ? startShift()
                  : open(id, true, undefined, undefined, true),
              ),
            ),
          );
        again.onclick = () => follow(() => enter(id, own));
        again.disabled = false;
        look.onclick = () =>
          follow(() => (id === s.levelId ? review(true) : open(id, true)));
        look.disabled = !state?.completed;
      },
      route = journey(stop, pick, at, (n) =>
        follow(() => chooseLevel(from, undefined, n)),
      );
    info.className = "chosen";
    info.setAttribute("role", "status");
    info.append(
      canSwitch()
        ? route.querySelector("[data-id]:enabled")
          ? "Oynamak istediğin bölüme dokun."
          : "Açmak için " + keyTo(mapsOf(parts[at])[0].id) + "."
        : "Kayıt kapalıyken bölüm değiştiremezsin.",
    );
    modal(
      "Bölümler",
      route,
      [
        ["Yeniden oyna", null, true],
        ["Haritaya bak", null, true],
        ["Geri", from],
      ],
      "choose",
    );
    onBack(from);
    document.getElementById("actions").prepend(info);
    more();
    const here =
      route.querySelector(".current") ??
      route.querySelector("[aria-pressed=true]");
    here?.setAttribute("aria-current", "step");
    here?.scrollIntoView({ block: "center" });
    (here ?? dialog).focus({ preventScroll: true });
    const show = (id) => {
      pick(id);
      route
        .querySelector(`[data-id="${id}"]`)
        .scrollIntoView({ block: "nearest" });
    };
    if (picked) return show(picked);
    // The nearest missing star, only as long as no level is picked.
    const near = canSwitch() && nearStar(levels, stop),
      // With every star earned, a map whose last network leaves its goal open.
      goal =
        canSwitch() && !near && levels.every((l) => save.bestOf(l.id))
          ? nextGoal(levels, stop)
          : -1,
      level = near?.level ?? levels[goal];
    if (!level) return;
    const btn = element("button"),
      { id } = level;
    btn.className = "near";
    btn.append(
      element("b", levelNumber(id) + " · " + level.name),
      near
        ? "Sonraki yıldız için " + near.less + " kredi az harca."
        : "Farklı bir çözüm · " + mastery(stop(level).state).goal,
    );
    btn.onclick = () => {
      if (partOf(id) !== at) return follow(() => chooseLevel(from, id));
      show(id);
    };
    info.replaceChildren(btn);
  }
  // A title with a second line under it, for a button or a card.
  function lines(title, ...notes) {
    const box = element("span"),
      head = element("b");
    head.textContent = title;
    box.append(
      head,
      ...notes.filter(Boolean).map((text) => {
        const note = element("small", text);
        return note;
      }),
    );
    return box;
  }
  // The settings stay in the same corner of every menu.
  function gear(from) {
    const btn = element("button");
    btn.className = "gear";
    btn.ariaLabel = "Ayarlar";
    btn.innerHTML = svg("gear");
    btn.onclick = () => follow(() => preferences(from));
    dialog.append(btn);
  }
  // Where the game would go on, in words.
  function whereabouts(id) {
    const state = id === s.levelId ? s : save.stateOf(id),
      half = state && !state.completed && started(state),
      level = levels[levelNumber(id) - 1];
    if (!level)
      return (
        "Sonsuz Ağ" +
        (half
          ? " · " +
            (state.stage + 1) +
            ". hafta · " +
            state.total.toLocaleString("tr-TR") +
            " paket"
          : "")
      );
    return (
      levelNumber(id) +
      ". " +
      level.name +
      (half
        ? level.timed
          ? " · " + level.stages[state.stage].name
          : " · Aşama " +
            (state.stage + 1) +
            "/3 · " +
            state.stageDelivered +
            "/" +
            level.stages[state.stage].target +
            " paket"
        : id === s.levelId && unseen()
          ? " · Sonuç"
          : save.bestOf(id)
            ? ""
            : " · Yeni bölüm")
    );
  }
  // Five quick taps on the name open every level, five more lock them again.
  function knock(el, from) {
    let taps = [];
    el.addEventListener("click", (e) => {
      taps = [...taps, e.timeStamp].slice(-5);
      if (taps.length < 5 || e.timeStamp - taps[0] > 2500) return;
      taps = [];
      const all = save.openAll();
      chooseLevel(from);
      document.querySelector(".chosen").textContent = all
        ? "Bütün bölümler açık. Logoya beş kez daha dokununca kapanır."
        : "Bölümler yine sırayla açılıyor.";
    });
  }
  if (!s.level.hold) knock(document.querySelector(".brand"), back);
  // The one screen everything starts from, over the board that waits behind it.
  function home() {
    const away = peek(),
      progress = levels.map(stop),
      id = onwardLevel(progress),
      done = progress.filter((l) => l.best),
      clean = !done.length && !started(s) && !away,
      logo = document.querySelector(".brand img").cloneNode(),
      note = element("small"),
      body = element("div");
    logo.decoding = "sync";
    knock(logo, home);
    note.textContent =
      save.status === "backup" ? "Yedekten kurtarıldı" : versionLabel;
    body.append(logo, note);
    modal(
      "Griduza",
      body,
      [
        clean
          ? ["Oyna", proceed]
          : away?.last
            ? [lines("Devam et", "Üç Mevsim · " + away.text), () => cross(true)]
            : unseen()
              ? [lines("Devam et", whereabouts(id)), finish]
              : [lines("Devam et", whereabouts(id)), () => enter(id)],
        [
          lines(
            "Bölümler",
            done.length &&
              done.length +
                "/" +
                levels.length +
                " · " +
                done.reduce((n, l) => n + l.stars, 0) +
                " ★",
          ),
          () => chooseLevel(home),
        ],
        ["Diğer modlar", modes],
      ],
      "home",
    );
    gear(home);
    dialog.focus();
  }
  // The two games beside the campaign: what each is about and where it stands.
  function modes() {
    const body = element("div"),
      away = peek(),
      run = running(),
      best = save.bestOf("endless"),
      card = (picture, answer, go, ...text) => {
        const btn = element("button"),
          act = element("em");
        btn.innerHTML = picture;
        act.textContent = answer;
        btn.append(lines(...text), act);
        btn.disabled = !go;
        btn.onclick = () => follow(go);
        body.append(btn);
      };
    body.className = "modes";
    card(
      silhouette(region(away?.state.way), away?.state),
      away ? "Devam et" : "Oyna",
      () => cross(true),
      "Üç Mevsim",
      "Bir bölgeyi ilkbahardan sonbahara büyüt.",
      away && away.text,
    );
    const open = save.unlocked("endless");
    card(
      '<svg viewBox="0 0 48 24" aria-hidden="true"><path fill="none" stroke="#19ceb4" stroke-width="5" d="M24 12C16 0 6 3 6 12s10 12 18 0 18-9 18 0-10 12-18 0z"/></svg>',
      !open ? "Kilitli" : run && started(run) ? "Devam et" : "Oyna",
      open && (endless || canSwitch()) && (() => enter("endless")),
      "Sonsuz Ağ",
      "Şehirler her hafta büyür. Hiçbirini çok bekletme.",
      !open
        ? "Açmak için " + keyTo("endless") + ": " + levels[2].name
        : [
            run && started(run) && run.stage + 1 + ". hafta",
            best && "Rekor " + best.total.toLocaleString("tr-TR"),
          ]
            .filter(Boolean)
            .join(" · "),
    );
    modal("Diğer modlar", body, [["Geri", home]], "choose");
    onBack(home);
  }
  function about(from) {
    const body = element("div"),
      tabs = element("div"),
      panel = element("div");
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
      ["Nasıl oynanır?", () => helpContent()],
      ["Sürüm notları", releaseContent],
    ]) {
      const tab = element("button");
      tab.setAttribute("role", "tab");
      tab.textContent = title;
      tab.onclick = () => show(tab, content);
      tabs.append(tab);
    }
    show(tabs.firstChild, aboutContent);
    body.append(tabs, panel);
    modal("Hakkında", body, [["Geri", from]], "info");
    onBack(from);
  }

  // Erasing needs a long press, so a stray tap cannot lose progress.
  function eraseButton() {
    const btn = element("button"),
      title = element("span"),
      note = element("small");
    btn.className = "erase";
    title.textContent = "Verileri sıfırla";
    const hint = "Bütün ilerlemen silinir. Basılı tut.";
    note.textContent = hint;
    btn.append(title, note);
    let timer,
      held,
      since,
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
    const start = (input, at) => {
      if (held !== undefined) return stop();
      held = input;
      since = at;
      note.textContent = hint;
      btn.classList.add("holding");
      window.addEventListener("blur", stop);
      document.addEventListener("visibilitychange", stop);
      timer = setTimeout(() => {
        armed = true;
        note.textContent = "Bırakınca silinir. Kaydırırsan iptal.";
      }, 1300);
    };
    // The length counts by the finger, so a stalled page never makes a short
    // press long.
    const release = (input, at) => {
      const erase = armed && input === held && at - since >= 1300;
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
    btn.onpointerdown = (e) =>
      e.button === 0 && start(e.pointerId, e.timeStamp);
    btn.onpointermove = (e) => {
      if (held === e.pointerId && !inside(e)) stop();
    };
    btn.onpointerup = (e) =>
      inside(e) ? release(e.pointerId, e.timeStamp) : stop();
    btn.onpointerleave = btn.onpointercancel = btn.onblur = stop;
    btn.onkeydown = (e) =>
      !e.repeat && ["Enter", " "].includes(e.key) && start(e.key, e.timeStamp);
    btn.onkeyup = (e) => release(e.key, e.timeStamp);
    btn.oncontextmenu = (e) => e.preventDefault();
    return btn;
  }
  function preferences(from) {
    const rows = element("div");
    for (const [key, name] of [
      ["sound", "Ses"],
      ["guide", "Oyun rehberi"],
      ["reduced", "Hareketi azalt"],
    ]) {
      const label = element("label");
      const input = element("input");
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
      if (key === "sound") {
        for (const [channel, title] of [
          ["effects", "Efektler"],
          ["ambience", "Ambiyans"],
          ["music", "Menü müziği"],
        ]) {
          const row = element("label"),
            slider = element("input"),
            value = element("span");
          slider.type = "range";
          slider.ariaLabel = title;
          slider.value = settings[channel] ?? volumeDefaults[channel];
          value.textContent = "%" + slider.value;
          slider.oninput = () => {
            settings[channel] = +slider.value;
            value.textContent = "%" + slider.value;
          };
          slider.onchange = () => save.write(s);
          row.append(title, slider, value);
          rows.append(row);
        }
      }
      if (input.disabled) rows.append("Cihazın hareket azaltma ayarı açık.");
    }
    // Inside the region its own menu starts it over.
    if (!s.level.hold) rows.append(eraseButton());
    modal(
      "Ayarlar",
      rows,
      [
        ["Geri", from],
        ["Hakkında", () => about(() => preferences(from))],
      ],
      "settings",
    );
    dialog.classList.toggle("home-settings", from === home);
    onBack(from);
  }
  return {
    canSwitch,
    keepButton,
    home,
    open,
    freshMap,
    chooseLevel,
    stop,
    enter,
    lines,
    cross,
    gear,
    maps,
    chooseMap,
  };
}
