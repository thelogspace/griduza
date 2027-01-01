// The build writes the maps shorter than they are kept in the files: two letters for a
// closed cell, one word for a building, one letter for what a building asks or makes.
// Here they are read back. A map from the files passes through as it is.
const digits = (list) => list.map((v) => v.toString(36)).join("");
const small = (v) => Number.isInteger(v) && v >= 0 && v < 36;
const read = (c) => parseInt(c, 36);
const plain = /^[a-z]\d$/;
export function shorten(level) {
  const { obstacles, nodes, stages, old } = level,
    ids = (type) => nodes.filter((n) => n.type === type).map((n) => n.id),
    line = (of, list) =>
      of &&
      typeof of === "object" &&
      String(Object.keys(of)) === String(list) &&
      Object.values(of).every(small)
        ? digits(Object.values(of))
        : of;
  return {
    ...level,
    ...(obstacles && { obstacles: obstacles.map(digits).join("") }),
    ...(nodes?.every((n) => plain.test(n.id)) && {
      nodes: nodes.map(({ id, x, y, name, ...rest }) => {
        const word = id + digits([x, y]) + (name ?? "");
        // The first letter of the id says the type.
        delete rest.type;
        return Object.keys(rest).length ? [word, rest] : word;
      }),
      stages: stages.map((a) => ({
        ...a,
        rate: line(a.rate, ids("P")),
        demand: line(a.demand, ids("C")),
      })),
    }),
    ...(old && { old: shorten(old) }),
  };
}
export function unfold(level) {
  // Of an older map only what was different is kept, and below it may be one in short form.
  if (level.old) unfold(level.old);
  if (typeof level.obstacles !== "string") return level;
  level.obstacles = (level.obstacles.match(/../g) ?? []).map((p) =>
    [...p].map(read),
  );
  if (level.nodes && !level.nodes[0].id) {
    level.nodes = level.nodes.map((n) => {
      const [word, rest] = [n].flat(),
        name = word.slice(4);
      return {
        id: word.slice(0, 2),
        type: word[0].toUpperCase(),
        x: read(word[2]),
        y: read(word[3]),
        ...(name && { name }),
        ...rest,
      };
    });
    const full = (word, type) =>
      typeof word === "string"
        ? Object.fromEntries(
            level.nodes
              .filter((n) => n.type === type)
              .map((n, i) => [n.id, read(word[i])]),
          )
        : word;
    for (const a of level.stages) {
      a.rate = full(a.rate, "P");
      a.demand = full(a.demand, "C");
    }
  }
  return level;
}
// A map that was drawn again names in "old" what was different before, and that one may
// have an older one in turn. This is the map of that version. A result without a version
// is from before they were written down, so it belongs to the oldest.
export function former(level, version) {
  if (!level.old || level.version === version) return level;
  const { old, ...map } = level;
  return former({ ...map, ...old }, version);
}
