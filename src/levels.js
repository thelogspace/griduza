import intro from "./levels/intro.json";
import shortPath from "./levels/short-path.json";
import doubleDemand from "./levels/double-demand.json";
import tightNetwork from "./levels/tight-network.json";
import farPoint from "./levels/far-point.json";
import balanced from "./levels/balanced.json";
import rewire from "./levels/rewire.json";
import master from "./levels/master.json";
// Play order. Finishing a level opens the next one.
export const levels = [
  intro,
  shortPath,
  doubleDemand,
  tightNetwork,
  farPoint,
  balanced,
  rewire,
  master,
];
export const levelNumber = (id) => levels.findIndex((l) => l.id === id) + 1;
export const nextLevel = (id) => levels[levelNumber(id)];
