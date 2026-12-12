/* Post-combat rewards: gold, a choose-1-of-3 card draft (or skip), potions,
   relics from elites and bosses, and treasure rooms. */
(function () {
  'use strict';
  function rollCardChoice(run, kind) {
    var choices = [], seen = {};
    while (choices.length < 3) {
      var rarity = run.rng.weighted(kind === 'boss' ? [['rare', 60], ['uncommon', 40]]
        : kind === 'elite' ? [['rare', 18], ['uncommon', 47], ['common', 35]]
        : [['rare', 7], ['uncommon', 35], ['common', 58]]);
      var id = run.rng.pick(CW.cardPool(rarity));
      if (seen[id]) continue;
      seen[id] = true;
      choices.push(CW.cardInst(id, run.rng.chance(0.12)));
    }
    return choices;
  }
  function rollRelic(run) {
    var pool = CW.relicPool(run.relics);
    if (!pool.length) return null;
    var id = run.rng.pick(pool);
    run.relics.push(id);
    if (id === 'potion-belt') run.potionSlots += 1;
    CW.log(run, '✨ Relic gained: ' + CW.RELICS[id].name);
    return id;
  }
  function rollPotion(run) {
    if (run.potions.length >= run.potionSlots) return null;
    var id = run.rng.pick(Object.keys(CW.POTIONS));
    run.potions.push(id);
    return id;
  }
  function combatReward(run, kind) {
    var gold = kind === 'boss' ? run.rng.int(90, 130)
      : kind === 'elite' ? run.rng.int(45, 70) : run.rng.int(14, 30);
    gold = CW.gainGold(run, gold);
    var reward = { gold: gold, cards: rollCardChoice(run, kind), relic: null, potion: null, kind: kind };
    if (kind === 'elite' || kind === 'boss') reward.relic = rollRelic(run);
    if (kind === 'elite' && run.relics.indexOf('golden-idol') >= 0) rollRelic(run);
    if (run.rng.chance(0.4)) reward.potion = rollPotion(run);
    if (kind === 'boss') {
      run.maxHp += 12;
      CW.heal(run, 30);
      reward.bossBonus = 'Max HP +12, healed 30';
    }
    return reward;
  }
  function treasureReward(run) {
    var gold = CW.gainGold(run, run.rng.int(40, 80));
    return { gold: gold, cards: [], relic: rollRelic(run), potion: rollPotion(run), kind: 'treasure' };
  }
  CW.rollCardChoice = rollCardChoice;
  CW.rollRelic = rollRelic;
  CW.rollPotion = rollPotion;
  CW.combatReward = combatReward;
  CW.treasureReward = treasureReward;
})();
