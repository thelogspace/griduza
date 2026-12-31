import intro from "./levels/intro.json";
import shortPath from "./levels/short-path.json";
import doubleDemand from "./levels/double-demand.json";
import tightNetwork from "./levels/tight-network.json";
import farPoint from "./levels/far-point.json";
import balanced from "./levels/balanced.json";
import rewire from "./levels/rewire.json";
import master from "./levels/master.json";
import harvest from "./levels/harvest.json";
import plain from "./levels/plain.json";
import firstWave from "./levels/first-wave.json";
import nightShift from "./levels/night-shift.json";
import ford from "./levels/ford.json";
import secondChance from "./levels/second-chance.json";
import turningSeason from "./levels/turning-season.json";
import twoGates from "./levels/two-gates.json";
import firstFerry from "./levels/first-ferry.json";
import lastFerry from "./levels/last-ferry.json";
import mountainRoad from "./levels/mountain-road.json";
import rightOfWay from "./levels/right-of-way.json";
import mainArtery from "./levels/main-artery.json";
import rushHour from "./levels/rush-hour.json";
import harbour from "./levels/harbour.json";
import bosphorus from "./levels/bosphorus.json";
import twoMetros from "./levels/two-metros.json";
import nightHub from "./levels/night-hub.json";
import sharedFactory from "./levels/shared-factory.json";
import onePort from "./levels/one-port.json";
import monsoon from "./levels/monsoon.json";
import doublePeak from "./levels/double-peak.json";
import lastPrep from "./levels/last-prep.json";
import grandNetwork from "./levels/grand-network.json";
import { here, region } from "./region.js";
import { unfold } from "./short.js";
// Play order. Finishing a level opens the next one. The list shows one part at a time.
export const parts = [
  [
    { title: "Öğrenme", maps: [intro, shortPath, doubleDemand] },
    { title: "Büyüme", maps: [tightNetwork, farPoint, balanced] },
    { title: "Yeniden tasarım", maps: [rewire, master] },
  ],
  [
    { title: "Hazırlık ve depo", maps: [harvest, plain] },
    { title: "Önce hangi şehir?", maps: [firstWave, nightShift] },
    { title: "Geçitler", maps: [ford, secondChance] },
    { title: "Mevsim ve final", maps: [turningSeason, twoGates] },
  ],
  [
    { title: "Vapur ve köprü", maps: [firstFerry, lastFerry] },
    { title: "Dağ ve kestirme", maps: [mountainRoad, rightOfWay] },
    { title: "Daha çok paket", maps: [mainArtery, rushHour] },
    { title: "Liman ve final", maps: [harbour, bosphorus] },
  ],
  [
    { title: "İki metropol", maps: [twoMetros, nightHub] },
    { title: "Ortak üretim", maps: [sharedFactory, onePort] },
    { title: "Değişen istekler", maps: [monsoon, doublePeak] },
    { title: "Büyük final", maps: [lastPrep, grandNetwork] },
  ],
];
export const mapsOf = (part) => part.flatMap((section) => section.maps);
const campaign = parts.flatMap(mapsOf).map(unfold);
// Free selection lets the player finish the campaign on any map.
export const completesCampaign = (id, save) =>
  campaign.some((l) => l.id === id) &&
  campaign.every((l) => l.id === id || save.bestOf(l.id));
// The part a level belongs to.
export const partOf = (id) =>
  Math.max(
    0,
    parts.findIndex((part) => mapsOf(part).some((l) => l.id === id)),
  );
// Two regions and the endless mode open before the way leads there: this level has to
// be won, or only has to be open. Nothing in between counts as won by it.
export const doors = {
  harvest: { won: "double-demand" },
  "first-ferry": { open: "first-wave" },
  endless: { won: "double-demand" },
};
// What opens a closed level, in words.
export function keyTo(id) {
  const { won, open } = doors[id] ?? {},
    number = (id) => campaign.findIndex((l) => l.id === id) + 1;
  return open
    ? number(open) + ". bölüm açılınca"
    : (won ? number(won) : number(id) - 1) + ". bölümü bitir";
}
// The region has its own address, its own save and only one map.
export let levels;
export const chart = () => (levels = here() ? [region()] : campaign);
chart();
export const levelNumber = (id) => levels.findIndex((l) => l.id === id) + 1;
export const nextLevel = (id) => levels[levelNumber(id)];
