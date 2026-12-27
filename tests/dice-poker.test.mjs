import test from "node:test";
import assert from "node:assert/strict";
import { evaluateHand as ev, compareHands, duelWinner, SOLO_REWARD, botChooseReroll, rerollDice } from "../js/dice-poker.js";

test("rozpoznawanie układów", () => {
  const c = { "1,1,2,3,4": "pair", "1,1,2,2,5": "twoPairs", "3,3,3,1,6": "three", "1,2,3,4,5": "smallStraight", "6,5,4,3,2": "bigStraight",
    "2,2,2,5,5": "full", "4,4,4,4,1": "four", "6,6,6,6,6": "poker", "1,2,3,4,6": "none", "1,3,4,5,6": "none", "1,2,3,5,6": "none" };
  for (const [k, id] of Object.entries(c)) assert.equal(ev(k.split(",").map(Number)).id, id, k);
});
test("hierarchia układów", () => {
  const order = [[1,1,2,3,4],[1,1,2,2,5],[3,3,3,1,6],[1,2,3,4,5],[2,3,4,5,6],[2,2,2,5,5],[4,4,4,4,1],[6,6,6,6,6]].map(ev);
  for (let i = 1; i < order.length; i++) assert.ok(compareHands(order[i], order[i - 1]) > 0);
});
test("remisy: wyższa wartość, potem pozostałe od najwyższej", () => {
  assert.ok(compareHands(ev([5,5,1,2,3]), ev([3,3,6,5,4])) > 0, "para piątek > para trójek");
  assert.ok(compareHands(ev([5,5,6,2,3]), ev([5,5,4,2,3])) > 0, "ta sama para, wyższa reszta");
  assert.ok(compareHands(ev([5,5,1,2,6]), ev([5,5,1,2,4])) > 0);
  assert.ok(compareHands(ev([6,6,1,1,2]), ev([5,5,4,4,6])) > 0, "dwie pary: wyższa para najpierw");
  assert.ok(compareHands(ev([5,5,2,2,6]), ev([5,5,2,2,3])) > 0, "dwie pary: kicker");
  assert.ok(compareHands(ev([3,3,3,2,2]), ev([2,2,2,6,6])) > 0, "full: najpierw trójka");
  assert.ok(compareHands(ev([3,3,3,6,6]), ev([3,3,3,2,2])) > 0, "full: potem para");
  assert.ok(compareHands(ev([2,3,4,5,6]), ev([1,2,3,4,5])) > 0);
  assert.ok(compareHands(ev([2,2,2,6,1]), ev([2,2,2,5,4])) > 0, "trójka: wyższa reszta");
  assert.ok(compareHands(ev([6,4,3,2,1]), ev([6,4,3,1,2])) === 0, "pełna równość");
  assert.ok(compareHands(ev([6,5,3,2,1]), ev([5,4,3,2,6])) < 0, "duży strit > brak układu");
  assert.ok(compareHands(ev([6,5,3,2,1]), ev([6,4,3,2,1])) > 0, "bez układu: od najwyższej");
  assert.ok(compareHands(ev([6,6,6,6,1]), ev([5,5,5,5,6])) > 0, "kareta wyższa");
  assert.ok(compareHands(ev([2,2,2,2,2]), ev([1,1,1,1,1])) > 0, "poker wyższy");
});
test("pełna równość → wygrywa aktywny", () => {
  assert.equal(duelWinner([1,1,2,3,4], [4,3,2,1,1]), "active");
  assert.equal(duelWinner([1,1,2,3,4], [1,1,2,3,5]), "inactive");
  assert.equal(duelWinner([2,2,3,3,4], [2,2,3,3,4]), "active");
});
test("nagrody solo", () => {
  assert.deepEqual(Object.values(SOLO_REWARD), [0,0,1,2,3,3,4,5,6]);
});
test("bot: zostawia gotowe układy, przerzuca śmieci", () => {
  assert.deepEqual(botChooseReroll([6,6,6,6,6]), [false,false,false,false,false]);
  assert.deepEqual(botChooseReroll([2,3,4,5,6]), [false,false,false,false,false]);
  assert.deepEqual(botChooseReroll([3,3,3,3,1]), [false,false,false,false,true]);
  const m = botChooseReroll([5,5,5,1,2]);
  assert.deepEqual(m, [false,false,false,true,true]);
  assert.ok(botChooseReroll([1,2,3,4,6]).some(Boolean), "brak układu → coś przerzuca");
});
test("przerzut zmienia tylko zaznaczone", () => {
  const out = rerollDice([1,2,3,4,5], [false,true,false,false,false], () => 0.99);
  assert.deepEqual(out, [1,6,3,4,5]);
});

import { handDetail, explainDuel, pipSum, ladderStep } from "../js/dice-poker.js";
test("opisy układów i uzasadnienie wygranej", () => {
  assert.equal(handDetail(ev([6,6,2,2,4])), "VI i II");
  assert.equal(handDetail(ev([3,3,3,2,2])), "III na II");
  assert.equal(handDetail(ev([5,5,1,2,3])), "V");
  assert.equal(handDetail(ev([1,2,3,4,6])), "najwyższa VI");
  assert.equal(pipSum([6,6,2,2,4]), 20);
  assert.equal(ladderStep(ev([6,6,6,6,6])), 8);
  assert.equal(ladderStep(ev([1,2,3,4,6])), 0);
  assert.match(explainDuel([6,6,2,2,4], [3,3,1,2,5]), /Dwie pary.*wyższym układem.*Para/);
  assert.match(explainDuel([5,5,1,2,3], [3,3,6,5,4]), /decyduje wyższa wartość układu: V przeciw III/);
  assert.match(explainDuel([5,5,6,2,3], [5,5,4,2,3]), /wyższa kość dodatkowa: VI przeciw IV/);
  assert.match(explainDuel([1,1,2,3,4], [4,3,2,1,1]), /wygrywa gracz aktywny/);
  assert.match(explainDuel([1,1,2,3,4], [6,6,2,3,4]), /Para|wyższa wartość/);
});
