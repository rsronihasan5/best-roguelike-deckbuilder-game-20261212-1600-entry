/* Run state: one object describing the whole descent, plus new-run setup. */
(function () {
  'use strict';
  var uidCounter = 1;
  function cardInst(id, up) { return { uid: uidCounter++, id: id, up: !!up }; }
  function starterDeck() {
    var deck = [], i;
    for (i = 0; i < 5; i++) deck.push(cardInst('strike'));
    for (i = 0; i < 4; i++) deck.push(cardInst('defend'));
    deck.push(cardInst('ember-lash'));
    deck.push(cardInst('kindle'));
    return deck;
  }
  function newRun(seedWord, ascension) {
    var rng = CW.makeRng(CW.hashSeedWord(seedWord));
    return {
      seedWord: seedWord, rng: rng, ascension: ascension || 0,
      screen: 'map', act: 1, floor: 0,
      hp: 75, maxHp: 75, gold: 99,
      deck: starterDeck(), relics: ['brass-lantern'], potions: ['healing-draught'],
      potionSlots: 3, map: null, currentNode: null, visited: {},
      combat: null, pendingReward: null, shopStock: null, eventState: null,
      stats: { combatsWon: 0, elitesSlain: 0, bossesSlain: 0, cardsPlayed: 0,
               damageDealt: 0, damageTaken: 0, goldEarned: 0, turnsTaken: 0, potionsUsed: 0 },
      log: [], phoenixUsed: false, removalsBought: 0, startedAtFloor: 0
    };
  }
  function log(run, msg) {
    run.log.push(msg);
    if (run.log.length > 40) run.log.shift();
  }
  function heal(run, amount) {
    var before = run.hp;
    run.hp = CW.clamp(run.hp + amount, 0, run.maxHp);
    return run.hp - before;
  }
  function gainGold(run, amount) {
    if (run.relics.indexOf('lucky-coin') >= 0 && amount > 0) amount = Math.round(amount * 1.25);
    run.gold += amount;
    if (amount > 0) run.stats.goldEarned += amount;
    return amount;
  }
  CW.cardInst = cardInst;
  CW.newRun = newRun;
  CW.log = log;
  CW.heal = heal;
  CW.gainGold = gainGold;
  CW.run = null;
})();
