// Aynı Şehir, Üç Mevsim. One region, three seasons as the stages of one game.
// The choice before summer picks which summer and which autumn follow.
const wall = [];
for (let x = 0; x < 14; x++)
  for (const y of [6, 7]) if (x !== 0 && x !== 6) wall.push([x, y]);
const spring = {
  name: "İlkbahar",
  rate: { p1: 2, p2: 0 },
  demand: { c1: 1, c2: 0, c3: 0 },
  target: 30,
  min: 90,
};
export const ways = {
  // The coast fills first. The one factory grows, so the hub has to grow with it.
  coast: [
    {
      name: "Yaz",
      rate: { p1: 4, p2: 0 },
      demand: { c1: 2, c2: 2, c3: 0 },
      target: 130,
      min: 90,
    },
    {
      name: "Sonbahar",
      rate: { p1: 6, p2: 0 },
      demand: { c1: 2, c2: 2, c3: 2 },
      target: 220,
      min: 85,
    },
  ],
  // Inland first. By autumn a second factory opens on the coast.
  inland: [
    {
      name: "Yaz",
      rate: { p1: 4, p2: 0 },
      demand: { c1: 1, c2: 0, c3: 2 },
      target: 100,
      min: 90,
    },
    {
      name: "Sonbahar",
      rate: { p1: 5, p2: 3 },
      demand: { c1: 2, c2: 2, c3: 3 },
      target: 220,
      min: 85,
    },
  ],
};
const base = {
  id: "seasons",
  version: 1,
  name: "Üç Mevsim",
  brief: "Isparta’daki fabrika kıyıya iki yoldan iner. Dar geçit tek hat alır.",
  size: 14,
  goldBudget: 9999,
  hold: true,
  grant: 60,
  obstacles: wall,
  nodes: [
    { id: "p1", type: "P", x: 5, y: 3, name: "Isparta fabrikası" },
    { id: "p2", type: "P", x: 13, y: 12, name: "Kıyı fabrikası" },
    { id: "h1", type: "H", x: 8, y: 3 },
    { id: "c1", type: "C", x: 3, y: 11, name: "Antalya" },
    { id: "c2", type: "C", x: 10, y: 9, name: "Manavgat" },
    { id: "c3", type: "C", x: 11, y: 1, name: "Isparta" },
  ],
};
// Until the choice is made the later seasons are those of the coast, unseen.
export const region = (way = "coast") => ({
  ...base,
  stages: [spring, ...ways[way]],
});
export const fund = 20;
export const reward = 20;
// The address decides which of the two games is open. It is only read when a game
// starts: on the way out it has changed already while the old one still writes.
export const address = "#mevsim";
const asked = () =>
  typeof location !== "undefined" && location.hash === address;
let open = asked();
export const here = () => open;
export const moved = () => open !== asked();
export const arrive = () => (open = asked());
export const saveKey = "griduza.mevsim";
export const runsKey = saveKey + ".yol";
// Says that the seasons were really played after the campaign.
export const lastKey = "griduza.son";
// The one question of each season, over the board.
export const purposes = {
  spring: ["Dar geçidi bugün kullanacak mısın, yaza mı bırakacaksın?"],
  coast: [
    "Manavgat’a giden tek kısa yol dar geçitten geçiyor.",
    "Merkez tur başına 2 paket dağıtıyor. Isparta’yı nasıl beslersin?",
  ],
  inland: [
    "Isparta büyüyor. Kredini şimdi mi harcarsın, sonbahara mı saklarsın?",
    "Isparta 3 paket istiyor, tek hat 2 taşır. Kıyıda yeni fabrika var.",
  ],
};
