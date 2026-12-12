// Engine tests for Cinderward: loads the browser modules in a vm sandbox and
// simulates combat, maps, rewards, shop, rest, events and a full boss kill.
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const store = {};
const sandbox = {
  console, setTimeout, setInterval: () => 0, requestAnimationFrame: () => 0,
  localStorage: {
    getItem: (k) => (k in store ? store[k] : null),
    setItem: (k, v) => { store[k] = String(v); },
    removeItem: (k) => { delete store[k]; },
  },
  document: { addEventListener: () => {}, getElementById: () => null, createElement: () => ({ style: {} }) },
};
sandbox.window = sandbox;
sandbox.window.location = { search: '' };
vm.createContext(sandbox);
const order = ['rng', 'util', 'data-cards-attack', 'data-cards-skill', 'data-cards-power',
  'data-enemies', 'data-relics', 'data-potions', 'data-events', 'state', 'mapgen',
  'statuses', 'intents', 'combat', 'rewards', 'shop', 'rest', 'events', 'score', 'save'];
for (const name of order) {
  vm.runInContext(readFileSync(join(root, 'game/src', name + '.js'), 'utf8'), sandbox, { filename: name });
}
const CW = sandbox.CW;
CW.emit = () => {};
let passed = 0, failed = 0;
function check(name, cond) {
  if (cond) { passed++; console.log('ok -', name); }
  else { failed++; console.log('FAIL -', name); }
}

check('62+ distinct cards', Object.keys(CW.CARDS).length >= 62);
check('14 enemy types', Object.keys(CW.ENEMIES).length === 14);
check('3 bosses', Object.keys(CW.BOSSES).length === 3);
check('18 relics', Object.keys(CW.RELICS).length === 18);
check('every card has upgrade or is curse', Object.values(CW.CARDS).every((c) => c.up || c.rarity === 'curse'));

// Map connectivity: every node reaches the boss, for many seeds and acts.
let mapsOk = true;
for (let s = 0; s < 60; s++) {
  for (let act = 1; act <= 3; act++) {
    const map = CW.generateMap(CW.makeRng(s * 7 + act), act);
    const seen = new Set();
    const stack = map.floors[0].map((n) => n.id);
    while (stack.length) {
      const id = stack.pop();
      if (seen.has(id)) continue;
      seen.add(id);
      CW.nodeById(map, id).next.forEach((n) => stack.push(n));
    }
    if (!seen.has(map.bossId)) mapsOk = false;
    const kinds = new Set(map.floors.flat().map((n) => n.kind));
    if (!['combat', 'elite', 'shop', 'rest', 'event', 'treasure', 'boss'].every((k) => kinds.has(k) || k === 'elite' || k === 'shop')) mapsOk = false;
  }
}
check('maps connected to boss (180 maps)', mapsOk);

// Combat simulation: greedy bot plays until victory or defeat.
function simulate(seed, kind, deckBoost) {
  const run = CW.newRun(seed, 0);
  run.act = 1;
  if (deckBoost) for (let i = 0; i < deckBoost; i++) run.deck.push(CW.cardInst('lantern-nova', true));
  CW.startCombat(run, kind);
  let guard = 0;
  while (!run.combat.over && guard++ < 200) {
    let played = true;
    while (played && !run.combat.over) {
      played = false;
      for (const inst of run.combat.hand.slice()) {
        if (CW.canPlay(run, inst)) {
          const target = run.combat.enemies.find((e) => e.hp > 0);
          if (CW.playCard(run, inst, CW.needsTarget(inst) ? target : null)) { played = true; break; }
        }
      }
    }
    if (!run.combat.over) CW.endPlayerTurn(run);
  }
  return run;
}
const winRun = simulate('test-win', 'combat', 6);
check('bot wins boosted combat', winRun.combat.enemies.every((e) => e.hp <= 0));
check('energy never negative', winRun.combat.energy >= 0);
check('cards conserved in piles', (() => {
  const c = winRun.combat;
  return c.hand.length + c.drawPile.length + c.discardPile.length + c.exhaustPile.length + c.powers.length === winRun.deck.length;
})());

// Status arithmetic.
const atk = { status: CW.freshStatuses() };
const def = { status: CW.freshStatuses() };
def.status.vulnerable = 2;
check('vulnerable +50%', CW.attackDamage(10, atk, def) === 15);
atk.status.weak = 1; def.status.vulnerable = 0;
check('weak -25%', CW.attackDamage(10, atk, def) === 7);
atk.status.strength = 3; atk.status.weak = 0;
check('strength adds', CW.attackDamage(10, atk, def) === 13);
const tank = { hp: 30, block: 8, status: CW.freshStatuses() };
check('block absorbs', CW.applyDamage(tank, 11) === 3 && tank.hp === 27 && tank.block === 0);

// Intents are telegraphed and described.
const intentRun = CW.newRun('intent', 0);
CW.startCombat(intentRun, 'elite');
check('elite has intent badge', intentRun.combat.enemies.every((e) => CW.describeIntent(e.intent, e, intentRun.combat.hero).text.length > 3));

// Rewards / shop / rest / event flows.
const eco = CW.newRun('eco', 0);
eco.gold = 500;
const reward = CW.combatReward(eco, 'elite');
check('elite reward: gold+3 cards+relic', reward.gold > 0 && reward.cards.length === 3 && !!reward.relic);
eco.shopStock = CW.stockShop(eco);
const before = eco.deck.length;
const cardItem = eco.shopStock.items.find((i) => i.kind === 'card');
check('shop buy card', CW.buyItem(eco, cardItem) && eco.deck.length === before + 1);
check('shop removal', CW.removeCard(eco, eco.deck[0].uid) && eco.deck.length === before);
eco.hp = 20;
check('rest heal 30%', CW.restHeal(eco) === Math.round(eco.maxHp * 0.3));
const up = CW.upgradeableCards(eco)[0];
check('smith upgrade', CW.smithCard(eco, up.uid) && up.up === true);
const evBefore = eco.deck.length;
CW.applyEventChoice(eco, 'goldCurse');
check('event curse joins deck', eco.deck.length === evBefore + 1);

// Boss kill with a strong deck, and score/meta.
const bossRun = simulate('boss-kill', 'boss', 40);
check('bot kills act boss', bossRun.combat.enemies.every((e) => e.hp <= 0) && bossRun.stats.bossesSlain === 1);
check('score positive', CW.runScore(bossRun, true).total > 500);

// Save / load roundtrip.
const saveRun = CW.newRun('save-seed', 1);
saveRun.map = CW.generateMap(saveRun.rng, 1);
saveRun.gold = 321;
CW.saveRun(saveRun);
const loaded = CW.loadRun();
check('save/load roundtrip', loaded && loaded.gold === 321 && loaded.seedWord === 'save-seed');

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
