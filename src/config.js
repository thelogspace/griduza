export const rules = {
  grant: 120,
  step: 2,
  refund: 0.75,
  upgrade: 20,
  upgradeCap: 8,
  reward: 20,
  storage: { P: 12, H: 12, C: 10 },
  hubOut: 2,
  trunk: 4,
  branch: 2,
  tickMs: 200,
  noticeMs: 5000,
  maxTurns: 6,
  // Endless mode: a week lasts 30 seconds, a city without cubes gives up after 40.
  weekTicks: 150,
  weekIncome: 10,
  cubesPerCredit: 400,
  patience: 400,
  hubPrice: 50,
  gifts: { credits: 25, hub: 1, bridge: 1 },
  // Timed levels: a depot on a standing line, and one of two fittings for a hub.
  store: { price: 30, cap: 20, out: 4 },
  part: { price: 12, rack: 8, door: 2 },
  // A terminal on a city passes on what the city itself does not need.
  relay: { price: 14, out: 2 },
  // The research centre, and what it costs to let it work on the other question.
  lab: { price: 12, swap: 4 },
};
