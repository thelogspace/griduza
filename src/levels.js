import intro from "./levels/intro.json";
import shortPath from "./levels/short-path.json";
import doubleDemand from "./levels/double-demand.json";
import tightNetwork from "./levels/tight-network.json";
import farPoint from "./levels/far-point.json";
import balanced from "./levels/balanced.json";
import rewire from "./levels/rewire.json";
import master from "./levels/master.json";
import { here, region } from "./region.js";
// Play order. Finishing a level opens the next one.
export const sections = [
  { title: "Öğrenme", maps: [intro, shortPath, doubleDemand] },
  { title: "Büyüme", maps: [tightNetwork, farPoint, balanced] },
  { title: "Yeniden tasarım", maps: [rewire, master] },
];
const campaign = sections.flatMap((section) => section.maps);
// The region has its own address, its own save and only one map.
export let levels;
export const chart = () => (levels = here() ? [region()] : campaign);
chart();
export const levelNumber = (id) => levels.findIndex((l) => l.id === id) + 1;
export const nextLevel = (id) => levels[levelNumber(id)];
