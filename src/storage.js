// Every place the game keeps something in. Since 1.5.24 all of it starts anew: the rules
// of the network have changed, so nothing from before is read, only taken away once.
const own = (name) => "griduza.2." + name;
export const keys = {
  campaign: own("kampanya"),
  seasons: own("mevsim"),
  // The finished seasons, to lay them side by side.
  runs: own("mevsim.yol"),
  // Says that the seasons were really played after the campaign.
  last: own("son"),
  shifts: own("vardiya"),
  // Opens every level for trying them. Not part of a save, so no star comes from it.
  open: own("acik"),
};
export const spareOf = (key) => key + ".yedek";
const news = own("haber"),
  former = ["intro", "mevsim", "mevsim.yol", "son", "vardiya", "open"].flatMap(
    (name) => ["griduza." + name, "griduza." + name + ".backup"],
  );
// Before the first look at a save. The word about it is written first, so a start that
// is cut short goes on with the next one. An old tab may write its game again: that is
// taken away as well, without another word.
export function renew(storage) {
  try {
    storage ??= localStorage;
    const found = former.filter((key) => storage.getItem(key) !== null);
    if (found.length && storage.getItem(news) === null)
      storage.setItem(news, "yeni");
    for (const key of found) storage.removeItem(key);
  } catch {
    // Without storage there is nothing to take away.
  }
}
// True once, for a player who had a game from before.
export function renewed(storage) {
  try {
    storage ??= localStorage;
    if (storage.getItem(news) !== "yeni") return false;
    storage.setItem(news, "okundu");
    return true;
  } catch {
    return false;
  }
}
