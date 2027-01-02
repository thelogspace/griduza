// The build writes the maps shorter than they are kept in the files: two letters for a
// closed cell, one word for a building or a stage, one letter for what a building asks or
// makes. Here they are read back. A map from the files passes through as it is.
const digits = (list) => list.map((v) => v.toString(36)).join("");
const small = (v) => Number.isInteger(v) && v >= 0 && v < 36;
const read = (c) => parseInt(c, 36);
const plain = /^[a-z]\d$/;
export function shorten(level) {
  const { obstacles, nodes, stages, shift } = level,
    ids = (type) => nodes.filter((n) => n.type === type).map((n) => n.id),
    line = (of, list) =>
      of &&
      typeof of === "object" &&
      String(Object.keys(of)) === String(list) &&
      Object.values(of).every(small)
        ? digits(Object.values(of))
        : of,
    word = ({ name, ticks, ...a }) => {
      const rate = line(a.rate, ids("P")),
        demand = line(a.demand, ids("C"));
      return ticks && Object.keys(a).length === 2 && rate.at && demand.at
        ? [ticks, rate, demand, name].join(" ")
        : { ...a, name, ...(ticks && { ticks }), rate, demand };
    };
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
      stages: stages.map(word),
      ...(shift && { shift: { ...shift, stages: shift.stages.map(word) } }),
    }),
  };
}
export function unfold(level) {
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
          : word,
      stage = (a) => {
        if (a.at) {
          const [ticks, rate, demand, ...name] = a.split(" ");
          a = { name: name.join(" "), ticks: Number(ticks), rate, demand };
        }
        return { ...a, rate: full(a.rate, "P"), demand: full(a.demand, "C") };
      };
    for (const run of [level, level.shift].filter(Boolean))
      run.stages = run.stages.map(stage);
  }
  return level;
}
